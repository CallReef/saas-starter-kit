from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from ..models.subscription import SubscriptionStatus


class SubscriptionBase(BaseModel):
    stripe_subscription_id: str
    stripe_customer_id: str
    stripe_price_id: str
    status: SubscriptionStatus


class SubscriptionResponse(SubscriptionBase):
    id: int
    current_period_start: Optional[datetime] = None
    current_period_end: Optional[datetime] = None
    cancel_at_period_end: bool
    canceled_at: Optional[datetime] = None
    trial_start: Optional[datetime] = None
    trial_end: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    user_id: int
    team_id: Optional[int] = None

    class Config:
        from_attributes = True


class Subscription(SubscriptionResponse):
    pass
