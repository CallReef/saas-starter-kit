from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Dict, Any
import stripe
from ..core.database import get_db
from ..core.config import settings
from ..models.user import User
from ..models.subscription import Subscription, SubscriptionStatus
from ..api.dependencies import get_admin_user

router = APIRouter(prefix="/admin", tags=["admin"])

# Configure Stripe
stripe.api_key = settings.stripe_secret_key


@router.get("/stats")
def get_admin_stats(
    current_user: User = Depends(get_admin_user),
    db: Session = Depends(get_db)
):
    """Get admin dashboard statistics"""
    # User statistics
    total_users = db.query(User).count()
    active_users = db.query(User).filter(User.is_active == True).count()
    verified_users = db.query(User).filter(User.is_verified == True).count()
    
    # Subscription statistics
    total_subscriptions = db.query(Subscription).count()
    active_subscriptions = db.query(Subscription).filter(
        Subscription.status == SubscriptionStatus.ACTIVE
    ).count()
    trialing_subscriptions = db.query(Subscription).filter(
        Subscription.status == SubscriptionStatus.TRIALING
    ).count()
    
    # Monthly recurring revenue (simplified)
    mrr = 0
    active_subs = db.query(Subscription).filter(
        Subscription.status == SubscriptionStatus.ACTIVE
    ).all()
    
    for sub in active_subs:
        try:
            price = stripe.Price.retrieve(sub.stripe_price_id)
            mrr += price.unit_amount / 100  # Convert from cents
        except:
            pass  # Skip if price not found
    
    return {
        "users": {
            "total": total_users,
            "active": active_users,
            "verified": verified_users
        },
        "subscriptions": {
            "total": total_subscriptions,
            "active": active_subscriptions,
            "trialing": trialing_subscriptions
        },
        "revenue": {
            "mrr": mrr
        }
    }


@router.get("/users")
def get_all_users(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_admin_user),
    db: Session = Depends(get_db)
):
    """Get all users (admin only)"""
    users = db.query(User).offset(skip).limit(limit).all()
    return users


@router.get("/subscriptions")
def get_all_subscriptions(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_admin_user),
    db: Session = Depends(get_db)
):
    """Get all subscriptions (admin only)"""
    subscriptions = db.query(Subscription).offset(skip).limit(limit).all()
    return subscriptions
