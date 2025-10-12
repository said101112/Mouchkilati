import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Award, TrendingUp, MapPin, Bell, Shield, Sparkles, Target, Zap } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-background/90 backdrop-blur-xl border-b border-border/40 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="w-8 h-8 bg-[#00a86b] rounded-xl flex items-center justify-center shadow-lg shadow-[#00a86b]/30 transition-transform duration-300 group-hover:scale-110">
                <div className="w-5 h-5 border-2 border-white rotate-45"></div>
              </div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#00a86b] to-[#00a86b]/80 bg-clip-text text-transparent">
              Mouchkilati
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-foreground/80 hover:text-[#00a86b] transition-all duration-300 hover:scale-105 relative group">
              Fonctionnalités
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00a86b] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium text-foreground/80 hover:text-[#00a86b] transition-all duration-300 hover:scale-105 relative group">
              Comment ça marche
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00a86b] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#community" className="text-sm font-medium text-foreground/80 hover:text-[#00a86b] transition-all duration-300 hover:scale-105 relative group">
              Communauté
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00a86b] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>
          
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-sm font-medium hover:bg-[#00a86b]/10 hover:text-[#00a86b] transition-all duration-300 rounded-xl">
                Se connecter
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-[#00a86b] hover:bg-[#008f5d] text-white text-sm font-medium shadow-lg shadow-[#00a86b]/30 hover:shadow-[#008f5d]/40 transition-all duration-300 hover:scale-105 rounded-xl">
                Commencer
                <Zap className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-20 md:py-32">
        <div className="absolute inset-0 bg-dot-slate-300 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] -z-10"></div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-[#00a86b]/20 text-[#00a86b] px-6 py-3 rounded-2xl text-sm font-medium mb-8 shadow-lg shadow-[#00a86b]/10">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00a86b] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00a86b]"></span>
              </div>
              <Sparkles className="h-4 w-4" />
              Rejoignez des milliers de citoyens engagés
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 text-balance">
              Transformez votre ville,{" "}
              <span className="bg-gradient-to-r from-[#00a86b] to-[#00a86b]/70 bg-clip-text text-transparent">
                un signalement à la fois
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
              Signalez les problèmes civiques, suivez leur résolution, gagnez des récompenses et construisez une communauté plus forte ensemble.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/register">
                <Button size="lg" className="bg-[#00a86b] hover:bg-[#008f5d] text-white text-base h-14 px-10 rounded-2xl shadow-xl shadow-[#00a86b]/30 hover:shadow-[#008f5d]/40 transition-all duration-300 hover:scale-105 group font-medium">
                  Créer un compte gratuitement
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="text-base h-14 px-10 rounded-2xl border-2 bg-transparent hover:bg-[#00a86b]/10 hover:border-[#00a86b]/30 transition-all duration-300 font-medium">
                  Voir la démo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-[#00a86b] mb-3 group-hover:scale-110 transition-transform duration-300">15K+</div>
              <div className="text-sm text-muted-foreground font-medium">Signalements résolus</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-3 group-hover:scale-110 transition-transform duration-300">8K+</div>
              <div className="text-sm text-muted-foreground font-medium">Citoyens actifs</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-300">95%</div>
              <div className="text-sm text-muted-foreground font-medium">Taux de satisfaction</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-red-600 mb-3 group-hover:scale-110 transition-transform duration-300">48h</div>
              <div className="text-sm text-muted-foreground font-medium">Temps de réponse moyen</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Une plateforme complète pour l'engagement civique
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tout ce dont vous avez besoin pour signaler, suivre et résoudre les problèmes de votre communauté
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group">
              <div className="bg-card border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:border-[#00a86b]/20 transition-all duration-500 hover:-translate-y-2 h-full">
                <div className="w-14 h-14 bg-[#00a86b]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="h-7 w-7 text-[#00a86b]" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Signalement géolocalisé</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Signalez les problèmes avec précision grâce à la géolocalisation et aux photos
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-card border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:border-blue-500/20 transition-all duration-500 hover:-translate-y-2 h-full">
                <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Suivi en temps réel</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Suivez l'évolution de vos signalements et recevez des notifications de mise à jour
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-card border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:border-orange-500/20 transition-all duration-500 hover:-translate-y-2 h-full">
                <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-7 w-7 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Système de récompenses</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Gagnez des points et des badges pour votre engagement civique actif
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-card border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:border-purple-500/20 transition-all duration-500 hover:-translate-y-2 h-full">
                <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-7 w-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Communauté engagée</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Rejoignez une communauté de citoyens qui veulent améliorer leur ville
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-card border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:border-red-500/20 transition-all duration-500 hover:-translate-y-2 h-full">
                <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Bell className="h-7 w-7 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Notifications intelligentes</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Restez informé des problèmes dans votre quartier et de leur résolution
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-card border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:border-[#00a86b]/20 transition-all duration-500 hover:-translate-y-2 h-full">
                <div className="w-14 h-14 bg-[#00a86b]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-7 w-7 text-[#00a86b]" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">Sécurisé et transparent</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Vos données sont protégées et tous les signalements sont publics et vérifiables
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-32 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Comment ça marche
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Trois étapes simples pour faire la différence dans votre communauté
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-[#00a86b] text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                  1
                  <div className="absolute inset-0 bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Signalez</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Prenez une photo du problème, ajoutez une description et la localisation
              </p>
            </div>
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                  2
                  <div className="absolute inset-0 bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Suivez</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Recevez des mises à jour en temps réel sur l'avancement de votre signalement
              </p>
            </div>
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-orange-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                  3
                  <div className="absolute inset-0 bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Gagnez</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Accumulez des points et des badges pour votre contribution à la communauté
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="bg-gradient-to-br from-[#00a86b] to-[#008f5d] rounded-3xl p-12 md:p-16 text-white shadow-2xl shadow-[#00a86b]/30 overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.1] bg-[size:20px_20px]"></div>
              <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  Prêt à faire la différence ?
                </h2>
                <p className="text-xl mb-10 opacity-95 leading-relaxed">
                  Rejoignez des milliers de citoyens qui transforment leur ville chaque jour
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/register">
                    <Button size="lg" className="bg-white text-[#00a86b] hover:bg-gray-100 text-base h-14 px-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-medium">
                      Créer un compte gratuitement
                      <ArrowRight className="ml-3 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-base h-14 px-10 rounded-2xl border-2 border-white text-white hover:bg-white/10 hover:border-white/80 bg-transparent transition-all duration-300 font-medium"
                    >
                      Se connecter
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/10 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-[#00a86b] rounded-xl flex items-center justify-center shadow-lg shadow-[#00a86b]/20">
                  <div className="w-5 h-5 border-2 border-white rotate-45"></div>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-[#00a86b] to-[#00a86b]/80 bg-clip-text text-transparent">
                  Mouchkilati
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Une plateforme d'engagement civique qui connecte les citoyens avec leurs autorités locales pour construire des communautés plus fortes.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-foreground">Liens rapides</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/dashboard" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Créer un signalement
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Mes signalements
                  </Link>
                </li>
                <li>
                  <Link href="/leaderboard" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Classement
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Récompenses
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-foreground">Support</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Centre d'aide
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Nous contacter
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-[#00a86b] transition-colors duration-300">
                    Conditions d'utilisation
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-foreground">Suivez-nous</h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-12 h-12 bg-muted/50 rounded-xl flex items-center justify-center hover:bg-[#00a86b] hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-muted/50 rounded-xl flex items-center justify-center hover:bg-[#00a86b] hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-muted/50 rounded-xl flex items-center justify-center hover:bg-[#00a86b] hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0C5.282 16.736 5.017 15.622 5 12c.017-3.629.285-4.736 2.558-4.892 2.099-.144 6.782-.144 8.883 0C18.718 7.264 18.982 8.378 19 12c-.018 3.629-.285 4.736-2.559 4.892zM10 9.658l4.917 2.338L10 14.342V9.658z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border/40 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Mouchkilati. Tous droits réservés. Construit avec passion pour des communautés meilleures.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}