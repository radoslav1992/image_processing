from sqlalchemy import Column, String, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
from app.db.base import Base
import enum

class ImageStatus(str, enum.Enum):
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"

class Image(Base):
    original_filename = Column(String, nullable=False)
    processed_filename = Column(String, nullable=True)
    status = Column(Enum(ImageStatus), default=ImageStatus.PROCESSING)
    owner_id = Column(UUID(as_uuid=True), ForeignKey("user.id"), nullable=False)

    owner = relationship("User", back_populates="images") 