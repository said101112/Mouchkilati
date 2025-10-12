"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // 🔹 Charger l’email si “remember me” est activé
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberEmail")
    if (savedEmail) {
      setEmail(savedEmail)
      setRememberMe(true)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const result = await res.json()

      if (res.ok && result.success) {
        console.log("Connexion réussie ✅", result)

        // ✅ Stocker les infos dans le localStorage
        localStorage.setItem("token", result.data.token)
        localStorage.setItem("user", JSON.stringify(result.data.user))

        // ✅ Remember Me (sauvegarde email)
        if (rememberMe) {
          localStorage.setItem("rememberEmail", email)
        } else {
          localStorage.removeItem("rememberEmail")
        }

        // ✅ Redirection en fonction du rôle
        const userRole = result.data.user.role
        let redirectPath = "/"

        if (userRole === "admin") {
          redirectPath = "/admin/dashboard"
        } else if (userRole === "superadmin") {
          redirectPath = "/super-admin/dashboard"
        } else if (userRole === "user") {
          redirectPath = "/citoyen/dashboard"
        }

        console.log("Redirection vers :", redirectPath)
        router.push(redirectPath)
      } else {
        const errorMessage = result.message || "Email ou mot de passe incorrect"
        setError(errorMessage)
        console.error("Erreur de connexion :", errorMessage)
      }
    } catch (error) {
      console.error("Erreur réseau :", error)
      setError("Erreur de connexion. Veuillez réessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* 🩵 Partie gauche : Formulaire */}
      <div className="w-full lg:w-1/2 bg-gray-50 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <img
              src="mouchkilati-logo-removebg-preview.png"
              width={100}
              height={35}
              alt="Mouchkilati logo"
            />
            <h1 className="text-3xl font-bold text-[#00a86b]">Mouchkilati</h1>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-8">Se connecter</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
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

            {/* Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                Mot de passe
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

            {/* Remember me */}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#00a86b] border-[#00a86b] rounded focus:ring-[#00a86b]"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-[#00a86b] hover:underline">
                Mot de passe oublié ?
              </Link>
            </div>

            {/* Bouton Login */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#00a86b] text-white py-4 rounded-full font-semibold hover:bg-[#008f5b] transition-colors mt-8 disabled:opacity-70"
            >
              {isLoading ? "Connexion..." : "Se connecter"}
            </button>

            {/* Message d'erreur */}
            {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}
          </form>
        </div>
      </div>

      {/* 🩵 Partie droite : Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-white items-center justify-center p-12">
        <div className="max-w-lg">
          <img src="login.jpg" alt="Login Illustration" className="w-full h-auto" />
        </div>
      </div>
    </div>
  )
}
