from pydantic import BaseModel
from typing import Optional
import uuid
from datetime import datetime
from app.models.image import ImageStatus

class ImageBase(BaseModel):
    original_filename: str

class ImageCreate(ImageBase):
    pass

class ImageUpdate(BaseModel):
    status: Optional[ImageStatus] = None
    processed_filename: Optional[str] = None

class ImageInDBBase(ImageBase):
    id: uuid.UUID
    status: ImageStatus
    created_at: datetime
    owner_id: uuid.UUID

    class Config:
        orm_mode = True

class Image(ImageInDBBase):
    processed_filename: Optional[str] = None

class ImageInDB(ImageInDBBase):
    pass
