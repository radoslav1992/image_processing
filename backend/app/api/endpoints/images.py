from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
import shutil
from pathlib import Path
from typing import List, Any

from app import models, schemas, services
from app.api import deps
from app.services.celery_worker import process_image_task

router = APIRouter()

UPLOAD_DIR = Path("uploads")
PROCESSED_DIR = Path("processed")

@router.post("/upload", response_model=schemas.Image)
def upload_image(
    file: UploadFile = File(...),
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
):
    """
    Upload an image for processing.
    """
    if current_user.upload_count >= 3 and current_user.subscription_tier == "free":
        raise HTTPException(status_code=403, detail="Free tier limit reached. Please upgrade.")
    
    UPLOAD_DIR.mkdir(exist_ok=True)
    
    filename = Path(file.filename)
    filepath = UPLOAD_DIR / f"{current_user.id}_{filename}"
    
    with filepath.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    image_in = schemas.ImageCreate(original_filename=str(filename))
    image = services.image.create_with_owner(db=db, obj_in=image_in, owner_id=current_user.id)
    
    # Start background task
    process_image_task.delay(image_id=str(image.id), original_path=str(filepath))
    
    # Update user upload count
    current_user.upload_count += 1
    db.commit()

    return image

@router.get("/", response_model=List[schemas.Image])
def read_images(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Retrieve user's images.
    """
    images = services.image.get_multi_by_owner(
        db, owner_id=current_user.id, skip=skip, limit=limit
    )
    return images
