'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Star, Calendar, Clock, User, Mail, Phone, FileText, CheckCircle } from 'lucide-react'
import { useAppointments } from '../../../context/AppointmentContext'

interface Doctor {
  id: number
  name: string
  specialty: string
  rating: number
  category_id: number
  bg_color: string
  image?: string
  description?: string
  category?: {
    id: number
    name: string
    icon: string
    color: string
  }
}

interface AppointmentForm {
  patient_name: string
  patient_email: string
  patient_phone: string
  date: string
  time: string
  notes: string
}

export default function DoctorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState('')
  const [availableTimes, setAvailableTimes] = useState<string[]>([])
  const [selectedTime, setSelectedTime] = useState('')
  const [showAppointmentForm, setShowAppointmentForm] = useState(false)
  const [appointmentForm, setAppointmentForm] = useState<AppointmentForm>({
    patient_name: '',
    patient_email: '',
    patient_phone: '',
    date: '',
    time: '',
    notes: ''
  })
  const [loadingTimes, setLoadingTimes] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const router = useRouter()
  const { addAppointment } = useAppointments()



  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true)
        
        // Buscar dados do arquivo JSON
        const response = await fetch('/doctors_data.json')
        if (response.ok) {
          const doctorsData = await response.json()
          const doctorData = doctorsData.find((d: Doctor) => d.id === parseInt(resolvedParams.id))
          
          if (doctorData) {
            setDoctor(doctorData)
          } else {
            setDoctor(null)
          }
        } else {
          setDoctor(null)
        }
        setLoading(false)
      } catch (error) {
        console.error('Erro ao buscar médico:', error)
        setDoctor(null)
        setLoading(false)
      }
    }
    
    fetchDoctor()
  }, [resolvedParams.id])

  useEffect(() => {
    if (selectedDate) {
      // Simular horários disponíveis
      setLoadingTimes(true)
      setTimeout(() => {
        setAvailableTimes(['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'])
        setLoadingTimes(false)
      }, 300)
    }
  }, [selectedDate])

  const generateDates = () => {
    const dates = []
    const today = new Date()
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      
      const day = date.getDate()
      const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
      const dayName = dayNames[date.getDay()]
      
      dates.push({
        date: date.toISOString().split('T')[0],
        day: day,
        dayName: dayName,
        label: `${day} ${dayName}`
      })
    }
    
    return dates
  }

  const handleBookAppointment = async () => {
    try {
      if (!doctor || !selectedDate || !selectedTime) return

      // Criar agendamento real
      const newAppointment = {
        doctor_id: doctor.id,
        doctor_name: doctor.name,
        doctor_specialty: doctor.specialty,
        patient_name: appointmentForm.patient_name || 'Thalysson Santos',
        patient_phone: appointmentForm.patient_phone || '(11) 99999-9999',
        patient_email: appointmentForm.patient_email || 'thalysson@email.com',
        appointment_date: selectedDate,
        appointment_time: selectedTime,
        status: 'scheduled' as const,
        notes: appointmentForm.notes
      }

      // Adicionar ao contexto
      addAppointment(newAppointment)
      
      // Mostrar confirmação
      setShowSuccess(true)
      setShowAppointmentForm(false)
      
      // Resetar formulário
      setAppointmentForm({
        patient_name: '',
        patient_email: '',
        patient_phone: '',
        date: '',
        time: '',
        notes: ''
      })
      setSelectedDate(null)
      setSelectedTime(null)
      
      // Redirecionar após 2 segundos
      setTimeout(() => {
        router.push('/appointments')
      }, 2000)
      
    } catch (error) {
      console.error('Erro ao agendar:', error)
      alert('Erro ao realizar agendamento')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando médico...</p>
        </div>
      </div>
    )
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Médico não encontrado</p>
          <button 
            onClick={() => router.push('/')}
            className="text-blue-500 underline"
          >
            Voltar ao início
          </button>
        </div>
      </div>
    )
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center p-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Consulta Agendada!</h1>
          <p className="text-gray-600 mb-6">
            Sua consulta com {doctor.name} foi agendada com sucesso para {selectedDate} às {selectedTime}.
          </p>
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              Você será redirecionado para suas consultas em alguns segundos...
            </p>
          </div>
          <button 
            onClick={() => router.push('/appointments')}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg"
          >
            Ver Minhas Consultas
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Status Bar */}
      <div className="bg-white px-4 py-2 flex justify-between items-center text-sm">
        <span className="text-black font-medium">9:41</span>
        <div className="flex items-center space-x-1">
          <div className="flex items-end space-x-0.5">
            <div className="w-1 h-2 bg-black rounded-sm"></div>
            <div className="w-1 h-3 bg-black rounded-sm"></div>
            <div className="w-1 h-4 bg-black rounded-sm"></div>
            <div className="w-1 h-5 bg-black rounded-sm"></div>
          </div>
          <div className="w-4 h-3 flex items-center justify-center">
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
              <path d="M6 0C3.5 0 1.5 1.5 0 3.5L1.5 5C2.5 4 4 3 6 3C8 3 9.5 4 10.5 5L12 3.5C10.5 1.5 8.5 0 6 0Z" fill="black"/>
              <path d="M6 4C4.5 4 3.5 5 2.5 6L4 7.5C4.5 7 5.5 6.5 6 6.5C6.5 6.5 7.5 7 8 7.5L9.5 6C8.5 5 7.5 4 6 4Z" fill="black"/>
              <circle cx="6" cy="8" r="1" fill="black"/>
            </svg>
          </div>
          <div className="w-6 h-3 border border-black rounded-sm relative">
            <div className="absolute right-0 top-0.5 w-0.5 h-2 bg-black rounded-r-sm"></div>
            <div className="absolute left-0.5 top-0.5 w-4 h-2 bg-black rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-gray-200">
        <button 
          onClick={() => router.back()}
          className="mr-4 p-2 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Detalhes do Médico</h1>
      </div>

      <div className="px-6 py-6">
        {/* Doctor Profile */}
        <div className="text-center mb-8">
          <div className={`w-24 h-24 rounded-full ${doctor.bg_color} flex items-center justify-center mx-auto mb-4 overflow-hidden`}>
            {doctor.image ? (
              <img 
                src={doctor.image} 
                alt={doctor.name}
                className="w-24 h-24 rounded-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                  ((e.currentTarget as HTMLImageElement).nextElementSibling as HTMLElement).style.display = 'flex';
                }}
              />
            ) : null}
            <div className={`w-24 h-24 ${doctor.image ? 'hidden' : 'flex'} items-center justify-center`}>
              <User className="w-12 h-12 text-gray-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{doctor.name}</h2>
          <p className="text-gray-600 mb-2">{doctor.specialty}</p>
          <div className="flex items-center justify-center">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="text-gray-700 ml-1 font-medium">{doctor.rating}</span>
          </div>
        </div>

        {/* Biography */}
        {doctor.description && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Biografia</h3>
            <p className="text-gray-600 leading-relaxed">{doctor.description}</p>
          </div>
        )}

        {/* Specialties */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Especialidades</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              {doctor.specialty}
            </span>
            {doctor.category && (
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                {doctor.category.name}
              </span>
            )}
          </div>
        </div>

        {/* Calendar */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Calendário</h3>
          <div className="grid grid-cols-4 gap-2">
            {generateDates().map((dateInfo) => (
              <button
                key={dateInfo.date}
                onClick={() => {
                  setSelectedDate(dateInfo.date)
                  setSelectedTime('')
                }}
                className={`p-3 rounded-lg border text-center ${
                  selectedDate === dateInfo.date
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="text-xs text-gray-500">{dateInfo.dayName}</div>
                <div className="font-bold">{dateInfo.day}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        {selectedDate && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Horários Disponíveis</h3>
            {loadingTimes ? (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500 mx-auto"></div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => {
                      setSelectedTime(time)
                      setAppointmentForm(prev => ({ ...prev, date: selectedDate, time }))
                      setShowAppointmentForm(true)
                    }}
                    className={`p-3 rounded-lg border text-center ${
                      selectedTime === time
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-white border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Appointment Form Modal */}
        {showAppointmentForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <h3 className="text-xl font-bold mb-4">Agendar Consulta</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={appointmentForm.patient_name}
                    onChange={(e) => setAppointmentForm(prev => ({ ...prev, patient_name: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={appointmentForm.patient_email}
                    onChange={(e) => setAppointmentForm(prev => ({ ...prev, patient_email: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={appointmentForm.patient_phone}
                    onChange={(e) => setAppointmentForm(prev => ({ ...prev, patient_phone: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Observações (opcional)
                  </label>
                  <textarea
                    value={appointmentForm.notes}
                    onChange={(e) => setAppointmentForm(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Alguma observação sobre sua consulta..."
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowAppointmentForm(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleBookAppointment}
                  className="flex-1 py-3 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Confirmar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
