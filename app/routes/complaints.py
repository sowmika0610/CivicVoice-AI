from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from app.database.db import get_db
from app.database.models import Complaint

router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"]
)


class ComplaintCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    description: str = Field(min_length=5)
    category: str
    location: str
    user_id: int


@router.post("/")
def register_complaint(
    request: ComplaintCreate,
    db: Session = Depends(get_db)
):
    complaint = Complaint(
        title=request.title,
        description=request.description,
        category=request.category,
        location=request.location,
        user_id=request.user_id
    )

    db.add(complaint)
    db.commit()
    db.refresh(complaint)

    return {
        "status": "success",
        "message": "Complaint registered successfully",
        "complaint_id": complaint.id
    }


@router.get("/")
def get_complaints(db: Session = Depends(get_db)):
    return db.query(Complaint).all()


@router.get("/{complaint_id}")
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):
    complaint = db.query(Complaint).filter(
        Complaint.id == complaint_id
    ).first()

    if not complaint:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return complaint
