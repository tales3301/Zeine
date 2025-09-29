from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from dotenv import load_dotenv
from database import get_db, engine, test_connection
from models import Base, Doctor, Category, Appointment
from schemas import DoctorResponse, CategoryResponse, AppointmentCreate, AppointmentResponse

load_dotenv()

if not test_connection():
    print("❌ Falha na conexão com banco de dados. Verifique as configurações.")
    exit(1)

try:
    Base.metadata.create_all(bind=engine)
    print("✅ Tabelas do banco de dados verificadas/criadas com sucesso!")
except Exception as e:
    print(f"⚠️ Aviso ao criar tabelas: {e}")
    print("As tabelas podem já existir no banco de dados.")

app = FastAPI(title="Doctor Appointment API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Zeine Medical API", "status": "running"}

@app.get("/categories", response_model=List[CategoryResponse])
async def get_categories(db: Session = Depends(get_db)):
    categories = db.query(Category).all()
    return categories

@app.get("/doctors")
async def get_doctors(db: Session = Depends(get_db)):
    """Buscar médicos"""
    try:
        doctors = db.query(Doctor).all()
        
        # Converter Decimal para float e criar dicionário
        doctors_data = []
        for doctor in doctors:
            doctor_dict = {
                "id": doctor.id,
                "name": doctor.name,
                "specialty": doctor.specialty,
                "rating": float(doctor.rating) if doctor.rating is not None else 0.0,
                "category_id": doctor.category_id,
                "bg_color": doctor.bg_color,
                "image": doctor.image,
                "description": doctor.description
            }
            doctors_data.append(doctor_dict)
        
        return doctors_data
    except Exception as e:
        print(f"Erro ao buscar médicos: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/doctors/{doctor_id}", response_model=DoctorResponse)
async def get_doctor(doctor_id: int, db: Session = Depends(get_db)):
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Médico não encontrado")
    
    if hasattr(doctor, 'rating') and doctor.rating is not None:
        doctor.rating = float(doctor.rating)
    
    return doctor

@app.get("/appointments", response_model=List[AppointmentResponse])
async def get_appointments(db: Session = Depends(get_db)):
    appointments = db.query(Appointment).all()
    return appointments

@app.post("/appointments", response_model=AppointmentResponse)
async def create_appointment(appointment: AppointmentCreate, db: Session = Depends(get_db)):
    doctor = db.query(Doctor).filter(Doctor.id == appointment.doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Médico não encontrado")
    
    existing = db.query(Appointment).filter(
        Appointment.doctor_id == appointment.doctor_id,
        Appointment.date == appointment.date,
        Appointment.time == appointment.time
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Horário já ocupado")
    
    db_appointment = Appointment(**appointment.dict())
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@app.get("/appointments/{appointment_id}", response_model=AppointmentResponse)
async def get_appointment(appointment_id: int, db: Session = Depends(get_db)):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Agendamento não encontrado")
    return appointment

@app.get("/doctors/{doctor_id}/available-times")
async def get_available_times(doctor_id: int, date: str, db: Session = Depends(get_db)):
    available_times = [
        "08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"
    ]
    
    existing_appointments = db.query(Appointment).filter(
        Appointment.doctor_id == doctor_id,
        Appointment.date == date
    ).all()
    
    occupied_times = [apt.time for apt in existing_appointments]
    available_times = [time for time in available_times if time not in occupied_times]
    
    return {"available_times": available_times}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
