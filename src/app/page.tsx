'use client'

import { Search, Bell, Heart, Pill, Stethoscope, Activity, Star, Home, Calendar, MessageCircle, User, Plus, Eye } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Doctor {
  id: number
  name: string
  specialty: string
  rating: number
  category_id: number
  bg_color: string
  image?: string
  description?: string
}

interface Category {
  id: number
  name: string
  icon: string
  color: string
}

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const API_BASE = 'http://localhost:8000'

  const mockCategories = [
    { id: 2, name: 'Cardiologia', icon: 'Heart', color: 'bg-red-500' },
    { id: 3, name: 'Farmácia', icon: 'Pill', color: 'bg-yellow-500' },
    { id: 4, name: 'Dentista', icon: 'Stethoscope', color: 'bg-blue-400' },
    { id: 5, name: 'Geral', icon: 'Activity', color: 'bg-pink-400' }
  ]

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Usar categorias mockadas (mais limpo)
        setCategories(mockCategories)
        
        // Usar dados reais do banco de dados
        const loadDoctors = async () => {
          try {
            const response = await fetch('/doctors_data.json')
            if (response.ok) {
              const doctorsData = await response.json()
              console.log('Dados carregados:', doctorsData.length, 'médicos')
              setDoctors(doctorsData)
            } else {
              throw new Error('Falha ao carregar dados')
            }
          } catch (error) {
            console.error('Erro ao carregar dados:', error)
            // Dados mockados como fallback
            const mockDoctors = [
              {
                id: 79,
                name: "Dr. João Santos",
                specialty: "Cardiologista",
                rating: 4.7,
                category_id: 2,
                bg_color: "bg-blue-200",
                image: "https://static.wixstatic.com/media/11062b_f5225aa2240440bcae6fab444e1a4509~mv2.jpg/v1/fill/w_980,h_654,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/11062b_f5225aa2240440bcae6fab444e1a4509~mv2.jpg",
                description: "Cardiologista clínico, especialista em arritmias e insuficiência cardíaca."
              },
              {
                id: 80,
                name: "Dr. Rafael Mendes",
                specialty: "Cardiologista",
                rating: 4.9,
                category_id: 2,
                bg_color: "bg-red-300",
                image: "https://wallpapers.com/images/hd/imagensde-medicos-6yd6x343ny1eabcz.jpg",
                description: "Cardiologista especialista em cirurgias cardíacas complexas."
              }
            ]
            setDoctors(mockDoctors)
          }
        }
        
        await loadDoctors()
        
        setLoading(false)
      } catch (error) {
        console.error('Erro ao carregar dados:', error)
        setLoading(false)
      }
    }
    
    fetchData()
  }, [])

  // Filtrar médicos baseado na categoria e termo de busca
  const filteredDoctors = doctors.filter(doctor => {
    const matchesCategory = selectedCategory === null || doctor.category_id === selectedCategory
    const matchesSearch = !searchTerm || 
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleDoctorClick = (doctorId: number) => {
    router.push(`/doctor/${doctorId}`)
  }

  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: any } = {
      'Activity': Activity,
      'Heart': Heart,
      'Pill': Pill,
      'Stethoscope': Stethoscope
    }
    return icons[iconName] || Activity
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-400 to-blue-600">
        <div className="px-4 py-2 flex justify-between items-center text-sm">
          <span className="text-white font-medium">9:41</span>
        <div className="flex items-center space-x-1">
          <div className="flex items-end space-x-0.5">
              <div className="w-1 h-2 bg-white rounded-sm"></div>
              <div className="w-1 h-3 bg-white rounded-sm"></div>
              <div className="w-1 h-4 bg-white rounded-sm"></div>
              <div className="w-1 h-5 bg-white rounded-sm"></div>
          </div>
          <div className="w-4 h-3 flex items-center justify-center">
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                <path d="M6 0C3.5 0 1.5 1.5 0 3.5L1.5 5C2.5 4 4 3 6 3C8 3 9.5 4 10.5 5L12 3.5C10.5 1.5 8.5 0 6 0Z" fill="white"/>
                <path d="M6 4C4.5 4 3.5 5 2.5 6L4 7.5C4.5 7 5.5 6.5 6 6.5C6.5 6.5 7.5 7 8 7.5L9.5 6C8.5 5 7.5 4 6 4Z" fill="white"/>
                <circle cx="6" cy="8" r="1" fill="white"/>
            </svg>
          </div>
            <div className="w-6 h-3 border border-white rounded-sm relative">
              <div className="absolute right-0 top-0.5 w-0.5 h-2 bg-white rounded-r-sm"></div>
              <div className="absolute left-0.5 top-0.5 w-4 h-2 bg-white rounded-sm"></div>
            </div>
        </div>
      </div>

        <div className="px-6 pt-4 pb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
              <p className="text-blue-100 text-sm mb-1">Olá, Thalysson</p>
              <h1 className="text-white text-2xl font-bold">Vamos encontrar seu médico ideal!</h1>
          </div>
          <div className="relative">
              <div className="w-8 h-8 bg-blue-300 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </div>
        </div>

        <div className="relative">
          <div className="bg-white rounded-full px-4 py-3 flex items-center">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
                placeholder="Search here..."
              className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 bg-white">
        <div className="mb-8">
          <h2 className="text-black text-lg font-bold mb-4">Categorias</h2>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`flex flex-col items-center space-y-2 min-w-[70px] ${
                selectedCategory === null 
                  ? 'bg-blue-50 rounded-lg p-2' 
                  : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-full bg-gray-500 flex items-center justify-center`}>
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className={`text-xs text-center ${selectedCategory === null ? 'text-blue-600 font-medium' : 'text-gray-600'}`}>
                Todos
              </span>
            </button>
            {categories.map((category) => {
              const IconComponent = getIconComponent(category.icon)
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex flex-col items-center space-y-2 min-w-[70px] ${
                    selectedCategory === category.id 
                      ? 'bg-blue-50 rounded-lg p-2' 
                      : ''
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-xs text-center ${selectedCategory === category.id ? 'text-blue-600 font-medium' : 'text-gray-600'}`}>
                    {category.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>


        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando médicos...</p>
            </div>
          ) : filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div 
                key={doctor.id} 
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleDoctorClick(doctor.id)}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-full ${doctor.bg_color} flex items-center justify-center overflow-hidden`}>
                    {doctor.image ? (
                      <img 
                        src={doctor.image} 
                        alt={doctor.name}
                        className="w-16 h-16 rounded-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = 'none';
                          ((e.currentTarget as HTMLImageElement).nextElementSibling as HTMLElement).style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className={`w-16 h-16 ${doctor.image ? 'hidden' : 'flex'} items-center justify-center`}>
                      <User className="w-8 h-8 text-gray-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-black font-bold text-lg">{doctor.name}</h3>
                    <p className="text-gray-500 text-sm">{doctor.specialty}</p>
                    {doctor.description && (
                      <p className="text-gray-400 text-xs mt-1 line-clamp-2">{doctor.description}</p>
                    )}
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-gray-700 text-sm ml-1">{doctor.rating}</span>
                    </div>
                  </div>
                  <Eye className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-400 text-lg mb-2">😷</div>
              <p className="text-gray-500 text-sm">Nenhum médico encontrado</p>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex justify-around items-center">
          <button className="flex flex-col items-center space-y-1">
            <Home className="w-6 h-6 text-blue-500" />
            <span className="text-xs text-blue-500 font-medium">Início</span>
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