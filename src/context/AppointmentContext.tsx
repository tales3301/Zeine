'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface Appointment {
  id: number
  doctor_id: number
  doctor_name: string
  doctor_specialty: string
  patient_name: string
  patient_phone: string
  patient_email: string
  appointment_date: string
  appointment_time: string
  status: 'scheduled' | 'completed' | 'cancelled'
  notes?: string
  created_at: string
}

interface AppointmentContextType {
  appointments: Appointment[]
  addAppointment: (appointment: Omit<Appointment, 'id' | 'created_at'>) => void
  updateAppointment: (id: number, updates: Partial<Appointment>) => void
  deleteAppointment: (id: number) => void
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined)

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      doctor_id: 1,
      doctor_name: 'Dr. Maria Silva',
      doctor_specialty: 'Cardiologista',
      patient_name: 'Thalysson Santos',
      patient_phone: '(11) 99999-9999',
      patient_email: 'thalysson@email.com',
      appointment_date: '2024-01-20',
      appointment_time: '09:00',
      status: 'scheduled',
      notes: 'Primeira consulta para check-up cardíaco',
      created_at: '2024-01-15T10:00:00Z'
    },
    {
      id: 2,
      doctor_id: 7,
      doctor_name: 'Dr. Gabriel Silva',
      doctor_specialty: 'Neurologista',
      patient_name: 'Thalysson Santos',
      patient_phone: '(11) 99999-9999',
      patient_email: 'thalysson@email.com',
      appointment_date: '2024-01-18',
      appointment_time: '14:00',
      status: 'scheduled',
      notes: 'Consulta de retorno',
      created_at: '2024-01-15T10:00:00Z'
    },
    {
      id: 3,
      doctor_id: 3,
      doctor_name: 'Dra. Ana Costa',
      doctor_specialty: 'Farmacêutica',
      patient_name: 'Thalysson Santos',
      patient_phone: '(11) 99999-9999',
      patient_email: 'thalysson@email.com',
      appointment_date: '2024-01-15',
      appointment_time: '10:00',
      status: 'completed',
      notes: 'Consulta sobre medicamentos',
      created_at: '2024-01-10T10:00:00Z'
    }
  ])

  const addAppointment = (appointment: Omit<Appointment, 'id' | 'created_at'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: Date.now(), // Simular ID único
      created_at: new Date().toISOString()
    }
    setAppointments(prev => [...prev, newAppointment])
  }

  const updateAppointment = (id: number, updates: Partial<Appointment>) => {
    setAppointments(prev => 
      prev.map(appointment => 
        appointment.id === id ? { ...appointment, ...updates } : appointment
      )
    )
  }

  const deleteAppointment = (id: number) => {
    setAppointments(prev => prev.filter(appointment => appointment.id !== id))
  }

  return (
    <AppointmentContext.Provider value={{
      appointments,
      addAppointment,
      updateAppointment,
      deleteAppointment
    }}>
      {children}
    </AppointmentContext.Provider>
  )
}

export function useAppointments() {
  const context = useContext(AppointmentContext)
  if (context === undefined) {
    throw new Error('useAppointments must be used within an AppointmentProvider')
  }
  return context
}






