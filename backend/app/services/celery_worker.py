from celery import Celery
from app.core.config import settings
from app.db.session import SessionLocal
from app.services import image as image_service
from app.schemas import ImageUpdate
from PIL import Image
from rembg import remove
from pathlib import Path

celery_app = Celery(
    "worker",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND
)

@celery_app.task(acks_late=True)
def process_image_task(image_id: str, original_path: str):
    db = SessionLocal()
    try:
        image = image_service.get(db, id=image_id)
        if not image:
            return

        original_path = Path(original_path)
        processed_filename = f"processed_{original_path.name}"
        processed_path = original_path.parent / processed_filename
        
        input_image = Image.open(original_path)
        
        # 1. Remove background
        output_image = remove(input_image)
        
        # 2. Upscale
        width, height = output_image.size
        new_size = (width * 4, height * 4)
        upscaled_image = output_image.resize(new_size, Image.LANCZOS)
        
        upscaled_image.save(processed_path, "PNG")
        
        # Update image status in DB
        image_update = ImageUpdate(status="completed", processed_filename=processed_filename)
        image_service.update(db, db_obj=image, obj_in=image_update)
        
    except Exception as e:
        image_update = ImageUpdate(status="failed")
        image_service.update(db, db_obj=image, obj_in=image_update)
    finally:
        db.close() 