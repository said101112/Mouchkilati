"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, MapPin, User, Phone, IdCard } from "lucide-react"

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cin: "",
    commune: "",
    region: "",
    password: "",
  })

  const regions = [
    "Casablanca-Settat",
    "Rabat-Salé-Kénitra",
    "Tanger-Tétouan-Al Hoceïma",
    "Fès-Meknès",
    "Marrakech-Safi",
    "Oriental",
    "Béni Mellal-Khénifra",
    "Souss-Massa",
    "Drâa-Tafilalet",
    "Laâyoune-Sakia El Hamra",
    "Dakhla-Oued Ed-Dahab",
    "Guelmim-Oued Noun"
  ]

  const communes = [
    "Casablanca",
    "Rabat",
    "Salé",
    "Tanger",
    "Fès",
    "Marrakech",
    "Meknès",
    "Agadir",
    "Oujda",
    "Kénitra",
    "Tétouan",
    "Safi",
    "Mohammedia",
    "Khouribga",
    "El Jadida",
    "Béni Mellal",
    "Nador",
    "Taza",
    "Settat",
    "Larache"
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        // Redirection ou message de succès
        console.log("Inscription réussie")
      } else {
        const error = await response.json()
        console.error("Erreur d'inscription:", error)
      }
    } catch (error) {
      console.error("Erreur réseau:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Section Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#00a86b] to-[#008f5d] items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.1] bg-[size:20px_20px]"></div>
        <div className="relative z-10 max-w-lg text-center">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Ppm7S-FeKUbkCGP6SkxP0vbYGmlWXpj3i9l2.png"
            alt="Community Illustration"
            className="w-full h-auto mb-8 rounded-2xl shadow-2xl"
          />
          <h2 className="text-3xl font-bold text-white mb-4">
            Rejoignez notre communauté
          </h2>
          <p className="text-white/90 text-lg">
            Ensemble, transformons notre ville en signalant et résolvant les problèmes civiques
          </p>
        </div>
      </div>

      {/* Section Formulaire */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white rotate-45"></div>
              </div>
              <span className="text-xl font-bold text-[#00a86b]">Mouchkilati</span>
            </Link>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Créer votre compte</h2>
            <p className="text-gray-600">
              Vous avez déjà un compte ?{" "}
              <Link href="/login" className="text-[#00a86b] hover:underline font-semibold">
                Connectez-vous
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informations personnelles */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="group">
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-900 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Prénom *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300"
                  required
                />
              </div>

              <div className="group">
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-900 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Nom *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300"
                  required
                />
              </div>
            </div>

            {/* Email et Téléphone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="group">
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300"
                  required
                />
              </div>

              <div className="group">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+212 6 XX XX XX XX"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300"
                />
              </div>
            </div>

            {/* CIN */}
            <div className="group">
              <label htmlFor="cin" className="block text-sm font-medium text-gray-900 mb-2">
                <IdCard className="w-4 h-4 inline mr-2" />
                CIN (Carte d'identité nationale)
              </label>
              <input
                type="text"
                id="cin"
                name="cin"
                value={formData.cin}
                onChange={handleChange}
                placeholder="AB123456"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300 uppercase"
              />
            </div>

            {/* Localisation */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="group">
                <label htmlFor="region" className="block text-sm font-medium text-gray-900 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Région
                </label>
                <select
                  id="region"
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300 bg-white"
                >
                  <option value="">Sélectionnez votre région</option>
                  {regions.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>

              <div className="group">
                <label htmlFor="commune" className="block text-sm font-medium text-gray-900 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Commune
                </label>
                <select
                  id="commune"
                  name="commune"
                  value={formData.commune}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300 bg-white"
                >
                  <option value="">Sélectionnez votre commune</option>
                  {communes.map(commune => (
                    <option key={commune} value={commune}>{commune}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mot de passe */}
            <div className="group">
              <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                Mot de passe *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Créez un mot de passe sécurisé"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#00a86b] focus:ring-0 outline-none transition-all duration-300 group-hover:border-gray-300 pr-12"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Minimum 6 caractères - Utilisez des lettres, chiffres et symboles pour plus de sécurité
              </p>
            </div>

            {/* Conditions */}
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 w-4 h-4 text-[#00a86b] bg-gray-100 border-gray-300 rounded focus:ring-[#00a86b] focus:ring-2"
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                J'accepte les{" "}
                <Link href="/terms" className="text-[#00a86b] hover:underline font-medium">
                  Conditions d'utilisation
                </Link>{" "}
                et la{" "}
                <Link href="/privacy" className="text-[#00a86b] hover:underline font-medium">
                  Politique de confidentialité
                </Link>
              </label>
            </div>

            {/* Bouton d'inscription */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#00a86b] text-white py-4 rounded-xl font-semibold hover:bg-[#008f5b] transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#00a86b]/20"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Création du compte...
                </div>
              ) : (
                "Créer mon compte"
              )}
            </button>
          </form>

          {/* Séparateur */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Ou continuer avec</span>
              </div>
            </div>

            {/* Boutons de connexion sociale */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <button 
                type="button"
                className="flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-[1.02] group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span className="font-medium text-gray-700">Facebook</span>
              </button>
              <button 
                type="button"
                className="flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-[1.02] group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="font-medium text-gray-700">Google</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}