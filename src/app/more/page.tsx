'use client'

import { useState } from 'react'
import { ArrowLeft, Calendar, FileText, Shield, HelpCircle, Star, Settings, LogOut, Bell, CreditCard, MapPin, Phone, Home, MessageCircle, User, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function MorePage() {
  const router = useRouter()

  const menuItems = [
    {
      icon: Calendar,
      title: 'Minhas Consultas',
      subtitle: 'Ver histórico de consultas',
      action: () => router.push('/appointments')
    },
    {
      icon: FileText,
      title: 'Documentos',
      subtitle: 'Exames e receitas',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: CreditCard,
      title: 'Pagamentos',
      subtitle: 'Histórico de pagamentos',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: Bell,
      title: 'Notificações',
      subtitle: 'Configurar notificações',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: Shield,
      title: 'Privacidade',
      subtitle: 'Controle de dados',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: MapPin,
      title: 'Localização',
      subtitle: 'Clínicas próximas',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: Phone,
      title: 'Suporte',
      subtitle: 'Fale conosco',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: HelpCircle,
      title: 'Ajuda',
      subtitle: 'FAQ e tutoriais',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: Star,
      title: 'Avaliar App',
      subtitle: 'Deixe sua avaliação',
      action: () => alert('Funcionalidade em desenvolvimento')
    },
    {
      icon: Settings,
      title: 'Configurações',
      subtitle: 'Preferências gerais',
      action: () => alert('Funcionalidade em desenvolvimento')
    }
  ]

  const handleLogout = () => {
    if (confirm('Tem certeza que deseja sair?')) {
      alert('Logout realizado com sucesso!')
      router.push('/')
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
        <h1 className="text-lg font-bold text-gray-900">Mais Opções</h1>
      </div>

      {/* User Info */}
      <div className="px-6 py-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
              TS
            </div>
            <div>
              <h2 className="text-xl font-bold">Thalysson Santos</h2>
              <p className="text-blue-100">Paciente Premium</p>
              <p className="text-blue-100 text-sm">Membro desde 2023</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Calendar className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <p className="text-lg font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-500">Consultas</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
            <p className="text-lg font-bold text-gray-900">4.8</p>
            <p className="text-xs text-gray-500">Avaliação</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <FileText className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <p className="text-lg font-bold text-gray-900">8</p>
            <p className="text-xs text-gray-500">Documentos</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {menuItems.map((item, index) => {
            const IconComponent = item.icon
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full flex items-center p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                  <IconComponent className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.subtitle}</p>
                </div>
                <div className="text-gray-400">→</div>
              </button>
            )
          })}
        </div>

        {/* App Info */}
        <div className="mt-6 bg-gray-50 rounded-2xl p-4">
          <div className="text-center">
            <h3 className="font-medium text-gray-900 mb-2">Zeine Medical</h3>
            <p className="text-sm text-gray-500 mb-3">Versão 1.0.0</p>
            <div className="flex justify-center space-x-4 text-xs text-gray-400">
              <button className="hover:text-gray-600">Termos de Uso</button>
              <button className="hover:text-gray-600">Política de Privacidade</button>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-4 flex items-center justify-center p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100"
        >
          <LogOut className="w-5 h-5 mr-2" />
          <span className="font-medium">Sair da Conta</span>
        </button>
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
          <button 
            onClick={() => router.push('/profile')}
            className="flex flex-col items-center space-y-1"
          >
            <User className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Perfil</span>
          </button>
          <button className="flex flex-col items-center space-y-1">
            <Plus className="w-6 h-6 text-blue-500" />
            <span className="text-xs text-blue-500 font-medium">Mais</span>
          </button>
        </div>
      </div>
    </div>
  )
}
