'use client'

import { useState } from 'react'
import { ArrowLeft, Search, Send, Phone, Video, Home, Calendar, User, Plus, MessageCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface Message {
  id: number
  sender: 'user' | 'doctor'
  content: string
  timestamp: string
  isRead: boolean
}

interface Chat {
  id: number
  doctor_name: string
  doctor_specialty: string
  last_message: string
  timestamp: string
  unread_count: number
  messages: Message[]
}

export default function MessagesPage() {
  const router = useRouter()
  const [selectedChat, setSelectedChat] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Dados mockados de conversas
  const mockChats: Chat[] = [
    {
      id: 1,
      doctor_name: 'Dr. Maria Silva',
      doctor_specialty: 'Cardiologista',
      last_message: 'Olá! Como posso ajudar você hoje?',
      timestamp: '10:30',
      unread_count: 2,
      messages: [
        {
          id: 1,
          sender: 'doctor',
          content: 'Olá! Como posso ajudar você hoje?',
          timestamp: '10:30',
          isRead: false
        },
        {
          id: 2,
          sender: 'user',
          content: 'Olá Dr. Maria, gostaria de agendar uma consulta.',
          timestamp: '10:32',
          isRead: true
        },
        {
          id: 3,
          sender: 'doctor',
          content: 'Claro! Que dia seria melhor para você?',
          timestamp: '10:35',
          isRead: false
        }
      ]
    },
    {
      id: 2,
      doctor_name: 'Dr. Gabriel Silva',
      doctor_specialty: 'Neurologista',
      last_message: 'Os resultados do seu exame chegaram.',
      timestamp: '09:15',
      unread_count: 1,
      messages: [
        {
          id: 1,
          sender: 'doctor',
          content: 'Os resultados do seu exame chegaram.',
          timestamp: '09:15',
          isRead: false
        }
      ]
    },
    {
      id: 3,
      doctor_name: 'Dra. Ana Costa',
      doctor_specialty: 'Farmacêutica',
      last_message: 'O medicamento está disponível na farmácia.',
      timestamp: 'Ontem',
      unread_count: 0,
      messages: [
        {
          id: 1,
          sender: 'doctor',
          content: 'O medicamento está disponível na farmácia.',
          timestamp: 'Ontem',
          isRead: true
        }
      ]
    }
  ]

  const [messageInput, setMessageInput] = useState('')
  const [currentChat, setCurrentChat] = useState<Chat | null>(null)

  const handleChatSelect = (chatId: number) => {
    const chat = mockChats.find(c => c.id === chatId)
    if (chat) {
      setSelectedChat(chatId)
      setCurrentChat(chat)
    }
  }

  const handleSendMessage = () => {
    if (messageInput.trim() && currentChat) {
      const newMessage: Message = {
        id: Date.now(),
        sender: 'user',
        content: messageInput,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        isRead: true
      }
      
      setCurrentChat({
        ...currentChat,
        messages: [...currentChat.messages, newMessage]
      })
      setMessageInput('')
    }
  }

  const filteredChats = mockChats.filter(chat =>
    chat.doctor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.doctor_specialty.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (selectedChat && currentChat) {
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
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-blue-500 text-white">
          <div className="flex items-center">
            <button 
              onClick={() => setSelectedChat(null)}
              className="mr-4 p-2 hover:bg-blue-600 rounded-full"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg font-bold">{currentChat.doctor_name}</h1>
              <p className="text-blue-100 text-sm">{currentChat.doctor_specialty}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="p-2 hover:bg-blue-600 rounded-full">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-blue-600 rounded-full">
              <Video className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-4 pb-20">
          {currentChat.messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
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
        <h1 className="text-lg font-bold text-gray-900">Mensagens</h1>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar conversas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Chats List */}
      <div className="px-4 pb-20">
        {filteredChats.length > 0 ? (
          <div className="space-y-2">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => handleChatSelect(chat.id)}
                className="flex items-center p-3 bg-white rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer"
              >
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-3">
                  {chat.doctor_name.split(' ')[1].charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {chat.doctor_name}
                    </h3>
                    <span className="text-xs text-gray-500">{chat.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{chat.doctor_specialty}</p>
                  <p className="text-sm text-gray-600 truncate">{chat.last_message}</p>
                </div>
                {chat.unread_count > 0 && (
                  <div className="ml-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {chat.unread_count}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma conversa encontrada</h3>
            <p className="text-gray-500 text-sm">
              {searchTerm ? 'Tente uma busca diferente' : 'Suas conversas com médicos aparecerão aqui'}
            </p>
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
          <button 
            onClick={() => router.push('/appointments')}
            className="flex flex-col items-center space-y-1"
          >
            <Calendar className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Consultas</span>
          </button>
          <button className="flex flex-col items-center space-y-1">
            <MessageCircle className="w-6 h-6 text-blue-500" />
            <span className="text-xs text-blue-500 font-medium">Mensagens</span>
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
