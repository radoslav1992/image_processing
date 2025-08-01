from fastapi import APIRouter, Depends, Request, Header, HTTPException
from sqlalchemy.orm import Session
import stripe

from app import models, schemas, services
from app.api import deps
from app.core.config import settings

router = APIRouter()
stripe.api_key = settings.STRIPE_API_KEY

@router.post("/create-checkout-session")
def create_checkout_session(
    current_user: models.User = Depends(deps.get_current_active_user),
):
    try:
        checkout_session = stripe.checkout.Session.create(
            line_items=[
                {
                    "price": "YOUR_STRIPE_PRICE_ID",  # Replace with your Stripe Price ID
                    "quantity": 1,
                },
            ],
            mode="subscription",
            success_url=settings.FRONTEND_URL + "/dashboard?session_id={CHECKOUT_SESSION_ID}",
            cancel_url=settings.FRONTEND_URL + "/dashboard",
            customer_email=current_user.email,
        )
        return {"sessionId": checkout_session["id"]}
    except Exception as e:
        return {"error": str(e)}

@router.post("/webhook")
async def stripe_webhook(request: Request, stripe_signature: str = Header(None), db: Session = Depends(deps.get_db)):
    try:
        event = stripe.Webhook.construct_event(
            payload=await request.body(),
            sig_header=stripe_signature,
            secret=settings.STRIPE_WEBHOOK_SECRET,
        )
    except ValueError as e:
        # Invalid payload
        raise HTTPException(status_code=400, detail=str(e))
    except stripe.error.SignatureVerificationError as e:
        # Invalid signature
        raise HTTPException(status_code=400, detail=str(e))

    # Handle the event
    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        customer_email = session.get("customer_email")
        subscription_id = session.get("subscription")
        
        user = services.user.get_by_email(db, email=customer_email)
        if user:
            user.stripe_subscription_id = subscription_id
            user.subscription_tier = "paid"  # Or your tier name
            db.commit()

    return {"status": "success"}
