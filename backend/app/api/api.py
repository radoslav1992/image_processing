from fastapi import APIRouter

from app.api.endpoints import users, images, stripe

api_router = APIRouter()
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(images.router, prefix="/images", tags=["images"])
api_router.include_router(stripe.router, prefix="/stripe", tags=["stripe"]) 