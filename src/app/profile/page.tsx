'use client'

import { useState } from 'react'
import { ArrowLeft, Edit, Phone, Mail, MapPin, Calendar, Star, Settings, Bell, Shield, HelpCircle, Home, MessageCircle, User, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function ProfilePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'personal' | 'medical' | 'settings'>('personal')

  // Dados mockados do usuário
  const userData = {
    name: 'Thalysson Santos',
    email: 'thalysson@email.com',
    phone: '(11) 99999-9999',
    birthDate: '15/03/1990',
    cpf: '123.456.789-00',
    address: 'Rua das Flores, 123 - São Paulo, SP',
    emergencyContact: 'Maria Santos - (11) 88888-8888',
    bloodType: 'O+',
    allergies: 'Nenhuma alergia conhecida',
    medications: 'Vitamina D, Omega 3',
    medicalHistory: 'Hipertensão controlada'
  }

  const appointments = [
    { doctor: 'Dr. Maria Silva', specialty: 'Cardiologista', date: '20/01/2024', status: 'Agendado' },
    { doctor: 'Dr. Gabriel Silva', specialty: 'Neurologista', date: '18/01/2024', status: 'Agendado' },
    { doctor: 'Dra. Ana Costa', specialty: 'Farmacêutica', date: '15/01/2024', status: 'Concluído' }
  ]

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Informações Pessoais</h3>
          <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg">
            <Edit className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
              TS
            </div>
            <div>
              <h4 className="font-medium text-gray-900">{userData.name}</h4>
              <p className="text-sm text-gray-500">Paciente desde 2023</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-600">{userData.email}</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-600">{userData.phone}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-600">{userData.birthDate}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-600">{userData.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Contato de Emergência</h3>
        <div className="flex items-center">
          <Phone className="w-5 h-5 text-gray-400 mr-3" />
          <span className="text-gray-600">{userData.emergencyContact}</span>
        </div>
      </div>
    </div>
  )

  const renderMedicalInfo = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Informações Médicas</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo Sanguíneo</label>
            <p className="text-gray-600">{userData.bloodType}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alergias</label>
            <p className="text-gray-600">{userData.allergies}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Medicamentos em Uso</label>
            <p className="text-gray-600">{userData.medications}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Histórico Médico</label>
            <p className="text-gray-600">{userData.medicalHistory}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Consultas Recentes</h3>
        <div className="space-y-3">
          {appointments.map((appointment, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{appointment.doctor}</p>
                <p className="text-sm text-gray-500">{appointment.specialty}</p>
                <p className="text-xs text-gray-400">{appointment.date}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                appointment.status === 'Agendado' 
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-green-100 text-green-800'
              }`}>
                {appointment.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Configurações</h3>
        
        <div className="space-y-4">
          <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Bell className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Notificações</span>
            </div>
            <span className="text-gray-400">→</span>
          </button>
          
          <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Shield className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Privacidade</span>
            </div>
            <span className="text-gray-400">→</span>
          </button>
          
          <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <HelpCircle className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Ajuda e Suporte</span>
            </div>
            <span className="text-gray-400">→</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Estatísticas</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-600">12</p>
            <p className="text-sm text-gray-600">Consultas</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Star className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-600">4.8</p>
            <p className="text-sm text-gray-600">Avaliação</p>
          </div>
        </div>
      </div>
    </div>
  )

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
        <h1 className="text-lg font-bold text-gray-900">Meu Perfil</h1>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('personal')}
          className={`flex-1 py-3 text-center font-medium ${
            activeTab === 'personal'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
        >
          Pessoal
        </button>
        <button
          onClick={() => setActiveTab('medical')}
          className={`flex-1 py-3 text-center font-medium ${
            activeTab === 'medical'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
        >
          Médico
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-3 text-center font-medium ${
            activeTab === 'settings'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
        >
          Configurações
        </button>
      </div>

      {/* Content */}
      <div className="px-6 py-6 pb-20">
        {activeTab === 'personal' && renderPersonalInfo()}
        {activeTab === 'medical' && renderMedicalInfo()}
        {activeTab === 'settings' && renderSettings()}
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
          <button 
            onClick={() => router.push('/appointments')}
            className="flex flex-col items-center space-y-1"
          >
            <Calendar className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Consultas</span>
          </button>
          <button 
            onClick={() => router.push('/messages')}
            className="flex flex-col items-center space-y-1"
          >
            <MessageCircle className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Mensagens</span>
          </button>
          <button className="flex flex-col items-center space-y-1">
            <User className="w-6 h-6 text-blue-500" />
            <span className="text-xs text-blue-500 font-medium">Perfil</span>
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
