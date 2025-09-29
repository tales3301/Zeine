from sqlalchemy import Column, Integer, String, Float, DateTime, Text, ForeignKey, DECIMAL
from sqlalchemy.orm import relationship
from database import Base

class Category(Base):
    __tablename__ = "categories"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False)
    icon = Column(String(50), nullable=False)
    color = Column(String(20), nullable=False)
    created_at = Column(DateTime, nullable=True)
    
    # Relacionamento com médicos
    doctors = relationship("Doctor", back_populates="category_rel")

class Doctor(Base):
    __tablename__ = "doctors"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    specialty = Column(String(100), nullable=False)
    rating = Column(DECIMAL(2,1), nullable=False)  # Usar DECIMAL para rating
    category = Column(String(50), nullable=False)  # Coluna obrigatória no banco
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)  # Pode ser NULL inicialmente
    bg_color = Column(String(20), nullable=False)
    image = Column(Text, nullable=False)  # Obrigatória no banco
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=True)
    updated_at = Column(DateTime, nullable=True)
    
    # Relacionamento com categoria
    category_rel = relationship("Category", back_populates="doctors")
    
    # Relacionamento com agendamentos
    appointments = relationship("Appointment", back_populates="doctor")

class Appointment(Base):
    __tablename__ = "appointments"
    
    id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=False)
    patient_name = Column(String(100), nullable=False)
    patient_email = Column(String(100), nullable=False)
    patient_phone = Column(String(20), nullable=False)
    date = Column(String(10), nullable=False)  # Formato: YYYY-MM-DD
    time = Column(String(5), nullable=False)   # Formato: HH:MM
    status = Column(String(20), default="scheduled")  # scheduled, completed, cancelled
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, nullable=True)
    
    # Relacionamento com médico
    doctor = relationship("Doctor", back_populates="appointments")
