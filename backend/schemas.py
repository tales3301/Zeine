from pydantic import BaseModel
from typing import Optional, List

class CategoryResponse(BaseModel):
    id: int
    name: str
    icon: str
    color: str
    
    class Config:
        from_attributes = True

class DoctorResponse(BaseModel):
    id: int
    name: str
    specialty: str
    rating: float
    category_id: Optional[int] = None
    bg_color: str
    image: Optional[str]
    description: Optional[str]
    
    class Config:
        from_attributes = True

class AppointmentCreate(BaseModel):
    doctor_id: int
    patient_name: str
    patient_email: str
    patient_phone: str
    date: str
    time: str
    notes: Optional[str] = None

class AppointmentResponse(BaseModel):
    id: int
    doctor_id: int
    patient_name: str
    patient_email: str
    patient_phone: str
    date: str
    time: str
    status: str
    notes: Optional[str]
    doctor: Optional[DoctorResponse]
    
    class Config:
        from_attributes = True
