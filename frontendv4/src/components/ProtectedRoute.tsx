import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom' // ← Changez ceci

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles: string[]
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate() // ← Utilisez useNavigate au lieu de useRouter

  useEffect(() => {
    const checkAuth = () => {
      try {
        const token = localStorage.getItem('token')
        const userData = localStorage.getItem('user')
        
        if (!token || !userData) {
          navigate('/login')
          return
        }

        const user = JSON.parse(userData)
        
        if (!allowedRoles.includes(user.role)) {
          if (user.role === 'user') {
            navigate('/citoyen/dashboard')
          } else if (user.role === 'admin') {
            navigate('/admin/dashboard')
          } else if (user.role === 'superadmin') {
            navigate('/super-admin/dashboard')
          }
          return
        }

        setIsAuthorized(true)
      } catch (error) {
        console.error('Erreur de vérification d\'authentification:', error)
        navigate('/login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [allowedRoles, navigate])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-[#00a86b] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600">Vérification des autorisations...</p>
        </div>
      </div>
    )
  }

  return isAuthorized ? <>{children}</> : null
}