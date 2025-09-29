'use client'

import { useState } from 'react'
import { ArrowLeft, Calendar, Clock, User, MapPin, Phone, Mail, Home, MessageCircle, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useAppointments } from '../../context/AppointmentContext'

interface Appointment {
  id: number
  doctor_id: number
  doctor_name: string
  doctor_specialty: string
  appointment_date: string
  appointment_time: string
  status: 'scheduled' | 'completed' | 'cancelled'
  patient_name: string
  patient_phone: string
  patient_email: string
  notes?: string
  created_at: string
}

export default function AppointmentsPage() {
  const router = useRouter()
  const [selectedTab, setSelectedTab] = useState<'upcoming' | 'history'>('upcoming')
  const { appointments } = useAppointments()

  const upcomingAppointments = appointments.filter(apt => apt.status === 'scheduled')
  const historyAppointments = appointments.filter(apt => apt.status === 'completed')

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'Agendado'
      case 'completed':
        return 'Concluído'
      case 'cancelled':
        return 'Cancelado'
      default:
        return status
    }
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
        <h1 className="text-lg font-bold text-gray-900">Minhas Consultas</h1>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setSelectedTab('upcoming')}
          className={`flex-1 py-3 text-center font-medium ${
            selectedTab === 'upcoming'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
        >
          Próximas ({upcomingAppointments.length})
        </button>
        <button
          onClick={() => setSelectedTab('history')}
          className={`flex-1 py-3 text-center font-medium ${
            selectedTab === 'history'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
        >
          Histórico ({historyAppointments.length})
        </button>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {selectedTab === 'upcoming' ? (
          <div className="space-y-4">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{appointment.doctor_name}</h3>
                      <p className="text-gray-500 text-sm">{appointment.doctor_specialty}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {getStatusText(appointment.status)}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{formatDate(appointment.appointment_date)}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{appointment.appointment_time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <User className="w-4 h-4 mr-2" />
                      <span className="text-sm">{appointment.patient_name}</span>
                    </div>
                  </div>

                  {appointment.notes && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-3">
                      <p className="text-gray-600 text-sm">
                        <strong>Observações:</strong> {appointment.notes}
                      </p>
                    </div>
                  )}

                  <div className="flex space-x-2">
                    <button className="flex-1 py-2 px-4 bg-blue-500 text-white rounded-lg text-sm font-medium">
                      Ver Detalhes
                    </button>
                    <button className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium">
                      Cancelar
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma consulta agendada</h3>
                <p className="text-gray-500 text-sm mb-4">Você ainda não tem consultas agendadas</p>
                <button 
                  onClick={() => router.push('/')}
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium"
                >
                  Agendar Consulta
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {historyAppointments.length > 0 ? (
              historyAppointments.map((appointment) => (
                <div key={appointment.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{appointment.doctor_name}</h3>
                      <p className="text-gray-500 text-sm">{appointment.doctor_specialty}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {getStatusText(appointment.status)}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{formatDate(appointment.appointment_date)}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{appointment.appointment_time}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 py-2 px-4 bg-blue-500 text-white rounded-lg text-sm font-medium">
                      Ver Detalhes
                    </button>
                    <button className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium">
                      Avaliar
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma consulta no histórico</h3>
                <p className="text-gray-500 text-sm">Suas consultas concluídas aparecerão aqui</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex justify-around items-center">
          <button 
            onClick={() => router.push('/')}
            className="flex flex-col items-center space-y-1"
          >
            <Home className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Início</span>
          </button>
          <button className="flex flex-col items-center space-y-1">
            <Calendar className="w-6 h-6 text-blue-500" />
            <span className="text-xs text-blue-500 font-medium">Consultas</span>
          </button>
          <button 
            onClick={() => router.push('/messages')}
            className="flex flex-col items-center space-y-1"
          >
            <MessageCircle className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Mensagens</span>
          </button>
          <button 
            onClick={() => router.push('/profile')}
            className="flex flex-col items-center space-y-1"
          >
            <User className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Perfil</span>
          </button>
          <button 
            onClick={() => router.push('/more')}
            className="flex flex-col items-center space-y-1"
          >
            <Plus className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Mais</span>
          </button>
        </div>
      </div>
    </div>
  )
}
