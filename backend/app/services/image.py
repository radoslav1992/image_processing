from sqlalchemy.orm import Session
from typing import List
import uuid

from app.db.base_class import CRUDBase
from app.models.image import Image
from app.schemas.image import ImageCreate, ImageUpdate

class CRUDImage(CRUDBase[Image, ImageCreate, ImageUpdate]):
    def create_with_owner(
        self, db: Session, *, obj_in: ImageCreate, owner_id: uuid.UUID
    ) -> Image:
        db_obj = Image(**obj_in.dict(), owner_id=owner_id)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj
        
    def get_multi_by_owner(
        self, db: Session, *, owner_id: uuid.UUID, skip: int = 0, limit: int = 100
    ) -> List[Image]:
        return (
            db.query(self.model)
            .filter(Image.owner_id == owner_id)
            .offset(skip)
            .limit(limit)
            .all()
        )

image = CRUDImage(Image)
