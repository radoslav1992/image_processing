import os
import time
from datetime import datetime, timedelta
from pathlib import Path
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.services import image as image_service
from app.models.image import Image

PROCESSED_DIR = Path("processed")
UPLOAD_DIR = Path("uploads")

def cleanup_old_images():
    db: Session = SessionLocal()
    try:
        thirty_days_ago = datetime.utcnow() - timedelta(days=30)
        images_to_delete = db.query(Image).filter(Image.created_at < thirty_days_ago).all()

        for image in images_to_delete:
            if image.processed_filename:
                processed_path = PROCESSED_DIR / image.processed_filename
                if processed_path.exists():
                    os.remove(processed_path)
            
            original_path = UPLOAD_DIR / f"{image.owner_id}_{image.original_filename}"
            if original_path.exists():
                os.remove(original_path)

            db.delete(image)
        
        db.commit()
    finally:
        db.close()

if __name__ == "__main__":
    print("Running cleanup job...")
    cleanup_old_images()
    print("Cleanup job finished.") 