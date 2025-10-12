"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setError("")
  setIsLoading(true)

  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email, 
        password
      })
    })

    const result = await res.json()

    if (res.ok && result.success) {
      console.log("Connexion Réussie !", result)
      
      // Stocker le token dans le localStorage
      localStorage.setItem('token', result.data.token)
      
      // Stocker les informations utilisateur
      localStorage.setItem('user', JSON.stringify(result.data.user))
      
      console.log("Token stocké:", result.data.token)
      console.log("Utilisateur stocké:", result.data.user)
      
      // Redirection automatique basée sur le rôle
      if (result.data.redirectTo) {
        console.log("Redirection vers:", result.data.redirectTo)
        window.location.href = result.data.redirectTo
      } else {
        // Fallback si redirectTo n'est pas fourni
        const userRole = result.data.user.role
        let redirectPath = '4' // Par défaut
        
        if (userRole === 'admin' || userRole === 'superadmin') {
          redirectPath = '/admin/dashboard'
        } else if (userRole === 'superadmin') {
          redirectPath = '/super-admin/dashboard'
        }
        
        console.log("Redirection fallback vers:", redirectPath)
        window.location.href = redirectPath
      }
      
    } else {
      // Gestion des erreurs
      const errorMessage = result.message || "Email ou mot de passe incorrect"
      setError(errorMessage)
      console.error("Erreur de connexion:", errorMessage)
    }
  } catch (error) {
    console.error("Erreur réseau:", error)
    setError("Erreur de connexion. Veuillez réessayer.")
  } finally {
    setIsLoading(false)
  }
}

  return (
    <div className="min-h-screen flex">
      <div className="w-full lg:w-1/2 bg-gray-50 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo matching design exactly */}
          <div className="flex items-center gap-3 mb-12">
            <img src="mouchkilati-logo-removebg-preview.png" width={100} height={35} alt="" />
            <h1 className="text-3xl font-bold text-[#00a86b]">Mouchkilati</h1>
          </div>

          {/* Form title */}
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Se connecter</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email field with bottom border only */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                Adresse email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-0 py-3 border-0 border-b-2 border-gray-300 bg-transparent focus:border-[#00a86b] focus:ring-0 outline-none transition-colors text-gray-600 placeholder:text-gray-400"
                required
              />
            </div>

            {/* Password field with eye icon */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                Mot de Passe
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-0 py-3 border-0 border-b-2 border-gray-300 bg-transparent focus:border-[#00a86b] focus:ring-0 outline-none transition-colors pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember me and forgot password on same line */}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-red-500 border-red-500 rounded focus:ring-red-500"
                />
                <span className="text-sm text-red-500">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-red-500 hover:underline">
                Mot de passe oublié ?
              </Link>
            </div>

            {/* Green rounded button */}
            <button
              type="submit"
              className="w-full bg-[#00a86b] text-white py-4 rounded-full font-semibold hover:bg-[#008f5b] transition-colors mt-8"
            >
              Log In
            </button>
          </form>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 bg-white items-center justify-center p-12">
        <div className="max-w-lg">
          <img
            src="login.jpg"
            alt="Login Illustration"
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  )
}
