from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from typing import List
import stripe
from ..core.database import get_db
from ..core.config import settings
from ..models.user import User
from ..models.subscription import Subscription, SubscriptionStatus
from ..schemas.subscription import SubscriptionResponse
from ..api.dependencies import get_current_active_user

router = APIRouter(prefix="/billing", tags=["billing"])

# Configure Stripe
stripe.api_key = settings.stripe_secret_key


@router.post("/checkout")
def create_checkout_session(
    price_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create Stripe checkout session"""
    try:
        checkout_session = stripe.checkout.Session.create(
            payment_method_types=['card'],
            line_items=[
                {
                    'price': price_id,
                    'quantity': 1,
                }
            ],
            mode='subscription',
            success_url=f"{settings.cors_origins[0]}/dashboard?success=true",
            cancel_url=f"{settings.cors_origins[0]}/pricing?canceled=true",
            customer_email=current_user.email,
            metadata={
                'user_id': str(current_user.id),
            }
        )
        return {"checkout_url": checkout_session.url}
    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.post("/webhook")
async def stripe_webhook(request: Request, db: Session = Depends(get_db)):
    """Handle Stripe webhook events"""
    payload = await request.body()
    sig_header = request.headers.get('stripe-signature')
    
    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, settings.stripe_webhook_secret
        )
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid payload"
        )
    except stripe.error.SignatureVerificationError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid signature"
        )
    
    # Handle the event
    if event['type'] == 'customer.subscription.created':
        subscription = event['data']['object']
        await handle_subscription_created(subscription, db)
    elif event['type'] == 'customer.subscription.updated':
        subscription = event['data']['object']
        await handle_subscription_updated(subscription, db)
    elif event['type'] == 'customer.subscription.deleted':
        subscription = event['data']['object']
        await handle_subscription_deleted(subscription, db)
    
    return {"status": "success"}


async def handle_subscription_created(subscription_data, db: Session):
    """Handle subscription created event"""
    user_id = subscription_data['metadata'].get('user_id')
    if not user_id:
        return
    
    db_subscription = Subscription(
        stripe_subscription_id=subscription_data['id'],
        stripe_customer_id=subscription_data['customer'],
        stripe_price_id=subscription_data['items']['data'][0]['price']['id'],
        status=SubscriptionStatus(subscription_data['status']),
        current_period_start=subscription_data['current_period_start'],
        current_period_end=subscription_data['current_period_end'],
        trial_start=subscription_data.get('trial_start'),
        trial_end=subscription_data.get('trial_end'),
        user_id=int(user_id)
    )
    db.add(db_subscription)
    db.commit()


async def handle_subscription_updated(subscription_data, db: Session):
    """Handle subscription updated event"""
    db_subscription = db.query(Subscription).filter(
        Subscription.stripe_subscription_id == subscription_data['id']
    ).first()
    
    if db_subscription:
        db_subscription.status = SubscriptionStatus(subscription_data['status'])
        db_subscription.current_period_start = subscription_data['current_period_start']
        db_subscription.current_period_end = subscription_data['current_period_end']
        db_subscription.cancel_at_period_end = subscription_data['cancel_at_period_end']
        db.commit()


async def handle_subscription_deleted(subscription_data, db: Session):
    """Handle subscription deleted event"""
    db_subscription = db.query(Subscription).filter(
        Subscription.stripe_subscription_id == subscription_data['id']
    ).first()
    
    if db_subscription:
        db_subscription.status = SubscriptionStatus.CANCELED
        db_subscription.canceled_at = subscription_data['canceled_at']
        db.commit()


@router.get("/subscriptions", response_model=List[SubscriptionResponse])
def get_user_subscriptions(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's subscriptions"""
    subscriptions = db.query(Subscription).filter(
        Subscription.user_id == current_user.id
    ).all()
    return subscriptions


@router.post("/cancel-subscription/{subscription_id}")
def cancel_subscription(
    subscription_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Cancel user's subscription"""
    subscription = db.query(Subscription).filter(
        Subscription.id == subscription_id,
        Subscription.user_id == current_user.id
    ).first()
    
    if not subscription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Subscription not found"
        )
    
    try:
        stripe.Subscription.modify(
            subscription.stripe_subscription_id,
            cancel_at_period_end=True
        )
        subscription.cancel_at_period_end = True
        db.commit()
        return {"message": "Subscription will be canceled at the end of the current period"}
    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
