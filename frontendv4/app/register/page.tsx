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
               <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white rotate-45"></div>
              </div>
              <span className="text-xl font-bold text-[#00a86b]">Mouchkilati</span>
            </Link>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Créer votre compte</h2>
           
          </div>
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
              className="w-full bg-[#00a86b] text-white py-2 rounded-xl font-semibold hover:bg-[#008f5b] transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#00a86b]/20"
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
             <p className="text-gray-600">
              Vous avez déjà un compte ?{" "}
              <Link href="/login" className="text-[#00a86b] hover:underline font-semibold">
                Connectez-vous
              </Link>
            </p>
          </form>

        
        </div>
      </div>
    </div>
  )
}