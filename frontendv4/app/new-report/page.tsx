"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import {
  Lightbulb,
  Droplet,
  Trash2,
  Construction,
  ShieldAlert,
  Trees,
  Upload,
  X,
  MapPin,
  ChevronLeft,
  Info,
} from "lucide-react"

const categories = [
  { id: "eclairage", name: "Éclairage Public", icon: Lightbulb, color: "bg-[#00a86b]", textColor: "text-[#00a86b]" },
  { id: "eau", name: "Eau", icon: Droplet, color: "bg-blue-600", textColor: "text-blue-600" },
  {
    id: "dechets",
    name: "Déchets et Propreté",
    icon: Trash2,
    color: "bg-gray-600",
    textColor: "text-gray-600",
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    icon: Construction,
    color: "bg-purple-600",
    textColor: "text-purple-600",
  },
  {
    id: "securite",
    name: "Sécurité Publique",
    icon: ShieldAlert,
    color: "bg-red-600",
    textColor: "text-red-600",
  },
  { id: "espaces", name: "Espaces Verts", icon: Trees, color: "bg-green-600", textColor: "text-green-600" },
]

export default function NewReportPage() {
  const [selectedCategory, setSelectedCategory] = useState("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [location, setLocation] = useState("")
  const [photos, setPhotos] = useState<File[]>([])
  const [urgency, setUrgency] = useState("normal")
  const [communityConfirm, setcommunityConfirm] = useState("")
  const [agreed, setAgreed] = useState(false)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newPhotos = Array.from(e.target.files).slice(0, 4 - photos.length)
      setPhotos([...photos, ...newPhotos])
    }
  }

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <ChevronLeft size={20} />
              <span className="font-medium">Retour au Dashboard</span>
            </Link>
            <div className="flex items-center gap-3">
              <img src="/placeholder.svg?height=32&width=32" alt="Logo" className="w-8 h-8" />
              <h1 className="text-xl font-bold text-[#00a86b]">Mouchkilati</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Créer un Signalement</h1>
          <p className="text-gray-600">Partagez un problème civique dans votre communauté</p>
        </div>

        {/* Info Banner */}
        <div className="bg-[#00a86b]/10 border border-[#00a86b]/20 rounded-lg p-4 mb-8 flex items-start gap-3">
          <Info className="text-[#00a86b] flex-shrink-0 mt-0.5" size={20} />
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Il faut 2-3 minutes en tout</span> — Aidez d'améliorer votre ville
          </p>
        </div>

        <form className="space-y-8">
          {/* Step 1: Category Selection */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <h2 className="text-xl font-bold text-gray-900">Catégorie du Problème</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedCategory === category.id
                        ? `border-${category.color} bg-${category.color}/5`
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mx-auto mb-3`}
                    >
                      <Icon className="text-white" size={24} />
                    </div>
                    <p
                      className={`text-sm font-semibold ${selectedCategory === category.id ? category.textColor : "text-gray-700"}`}
                    >
                      {category.name}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 2: Problem Details */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <h2 className="text-xl font-bold text-gray-900">Détails du Problème</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Titre du signalement</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Panne d'éclairage au Boulevard Mohammed V"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00a86b] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description du détails</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder="Décrivez le problème en détail..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00a86b] focus:border-transparent resize-none"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Location */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <h2 className="text-xl font-bold text-gray-900">Localisation</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adresse ou localisation</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Boulevard Mohammed V, Casablanca"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00a86b] focus:border-transparent"
                />
              </div>
              <button
                type="button"
                className="text-[#00a86b] text-sm font-medium hover:underline flex items-center gap-2"
              >
                <MapPin size={16} />
                Utiliser ma position actuelle
              </button>
              <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="text-gray-400 mx-auto mb-2" size={32} />
                  <p className="text-sm text-gray-500">Carte interactive</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: Community Confirmation */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <h2 className="text-xl font-bold text-gray-900">Confirmation Communautaire</h2>
            </div>
            <p className="text-sm text-gray-600 mb-4">Ce problème est-il déjà connu communautaire ou est-il ?</p>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="community"
                  value="new"
                  checked={communityConfirm === "new"}
                  onChange={(e) => setcommunityConfirm(e.target.value)}
                  className="w-4 h-4 text-[#00a86b]"
                />
                <span className="text-sm text-gray-700">Oui, c'est une communauté</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="community"
                  value="existing"
                  checked={communityConfirm === "existing"}
                  onChange={(e) => setcommunityConfirm(e.target.value)}
                  className="w-4 h-4 text-[#00a86b]"
                />
                <span className="text-sm text-gray-700">Non, déjà vu dans la communauté</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="community"
                  value="unsure"
                  checked={communityConfirm === "unsure"}
                  onChange={(e) => setcommunityConfirm(e.target.value)}
                  className="w-4 h-4 text-[#00a86b]"
                />
                <span className="text-sm text-gray-700">Incertain (Nous, Casablanca)</span>
              </label>
            </div>
          </div>

          {/* Step 5: Urgency Level */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] text-white rounded-full flex items-center justify-center font-bold">
                5
              </div>
              <h2 className="text-xl font-bold text-gray-900">Niveau d'Urgence</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setUrgency("normal")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  urgency === "normal" ? "border-[#00a86b] bg-[#00a86b]/5" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-[#00a86b] rounded-full"></div>
                  <span className="font-semibold text-gray-900">Normal</span>
                </div>
                <p className="text-xs text-gray-500">Situation non-urgente</p>
              </button>
              <button
                type="button"
                onClick={() => setUrgency("urgent")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  urgency === "urgent" ? "border-red-500 bg-red-50" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">Urgent</span>
                </div>
                <p className="text-xs text-gray-500">Nécessite une attention immédiate</p>
              </button>
            </div>
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
              <Info className="text-yellow-600 flex-shrink-0 mt-0.5" size={16} />
              <p className="text-xs text-yellow-800">
                Les signalements jugés non-fiables ou faux seront retirés et des points seront déduits.
              </p>
            </div>
          </div>

          {/* Step 6: Photos */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] text-white rounded-full flex items-center justify-center font-bold">
                6
              </div>
              <h2 className="text-xl font-bold text-gray-900">Photos du Problème</h2>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-[#00a86b]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="text-[#00a86b]" size={32} />
              </div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Ajoutez jusqu'à 4 photos</p>
              <p className="text-xs text-gray-500 mb-4">Glissez-déposez vos images ou cliquez pour parcourir</p>
              <label className="inline-block">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  disabled={photos.length >= 4}
                />
                <span className="px-6 py-2 bg-[#00a86b] text-white rounded-lg font-medium cursor-pointer hover:bg-[#008f5d] transition-colors inline-block">
                  Choisir des fichiers
                </span>
              </label>
            </div>

            {photos.length > 0 && (
              <div className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {photos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={URL.createObjectURL(photo) || "/placeholder.svg"}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#00a86b] h-2 rounded-full transition-all"
                      style={{ width: `${(photos.length / 4) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 font-medium">Photo téléchargée : {photos.length}/4</span>
                </div>
              </div>
            )}
          </div>

          {/* Step 7: Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#00a86b] text-white rounded-full flex items-center justify-center font-bold">
                7
              </div>
              <h2 className="text-xl font-bold text-gray-900">Résumé du Signalement</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Catégorie</p>
                <p className="text-sm font-semibold text-gray-900">
                  {categories.find((c) => c.id === selectedCategory)?.name || "Non sélectionné"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Localisation</p>
                <p className="text-sm font-semibold text-gray-900">{location || "Non spécifié"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Titre</p>
                <p className="text-sm font-semibold text-gray-900">{title || "Non spécifié"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Photos</p>
                <p className="text-sm font-semibold text-gray-900">{photos.length} photo(s) ajoutée(s)</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Gravité</p>
                <p className="text-sm font-semibold text-gray-900 capitalize">{urgency}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Points à gagner</p>
                <p className="text-sm font-semibold text-[#00a86b]">+15 points civiques</p>
              </div>
            </div>

            <label className="flex items-start gap-3 mt-6 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 w-4 h-4 text-[#00a86b] rounded"
              />
              <span className="text-sm text-gray-600">
                Je certifie que les informations fournies sont exactes et que ce signalement concerne un problème réel
                nécessitant l'intervention des autorités locales.
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={!agreed}
              className="px-8 py-4 bg-[#00a86b] text-white rounded-xl font-semibold hover:bg-[#008f5d] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Soumettre le Signalement
            </button>
            <p className="text-xs text-gray-500 mt-4">
              En soumettant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité
            </p>
          </div>
        </form>
      </main>
    </div>
  )
}
