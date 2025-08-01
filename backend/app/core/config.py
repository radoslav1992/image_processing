import os
from pydantic import AnyHttpUrl, BaseSettings
from typing import List, Union

class Settings(BaseSettings):
    PROJECT_NAME: str = "Image Print Processing"
    API_V1_STR: str = "/api/v1"
    
    # Frontend URL
    FRONTEND_URL: str = "http://localhost:3000"
    
    # Backend CORS origins
    BACKEND_CORS_ORIGINS: List[AnyHttpUrl] = []

    # Database
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str
    POSTGRES_SERVER: str
    DATABASE_URL: str

    # JWT
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # Stripe
    STRIPE_API_KEY: str
    STRIPE_WEBHOOK_SECRET: str

    # Celery
    CELERY_BROKER_URL: str
    CELERY_RESULT_BACKEND: str

    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings() 