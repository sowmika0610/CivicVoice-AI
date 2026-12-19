
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from app.database.db import get_db
from app.database.models import Complaint
from app.routes.auth import get_current_user

router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"]
)


class ComplaintCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    description: str = Field(min_length=5)
    category: str
    location: str


@router.post("/")
def register_complaint(
    request: ComplaintCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    complaint = Complaint(
        title=request.title,
        description=request.description,
        category=request.category,
        location=request.location,
        user_id=current_user.id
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
def get_complaints(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return db.query(Complaint).filter(
        Complaint.user_id == current_user.id
    ).all()


@router.get("/{complaint_id}")
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    complaint = db.query(Complaint).filter(
        Complaint.id == complaint_id,
        Complaint.user_id == current_user.id
    ).first()

    if not complaint:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return complaint
@router.patch("/{complaint_id}/status")
def update_complaint_status(
    complaint_id: int,
    status: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Allowed status values
    allowed_statuses = ["Pending", "In Progress", "Resolved"]

    if status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Invalid status"
        )

    complaint = db.query(Complaint).filter(
        Complaint.id == complaint_id
    ).first()

    if not complaint:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    complaint.status = status
    db.commit()
    db.refresh(complaint)

    return {
        "status": "success",
        "message": "Complaint status updated successfully",
        "complaint_id": complaint.id,
        "new_status": complaint.status
    }