import { Link } from "react-router-dom"
import { ArrowRight, Users, Award, TrendingUp, MapPin, Camera, Bell } from "lucide-react"

export default function Accueil() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-2xl font-bold text-[#00a86b]">Mouchkilati</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#fonctionnalites" className="text-gray-600 hover:text-gray-900">
                Fonctionnalités
              </a>
              <a href="#comment-ca-marche" className="text-gray-600 hover:text-gray-900">
                Comment ça marche
              </a>
              <a href="#a-propos" className="text-gray-600 hover:text-gray-900">
                À propos
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <Link to="/connexion" className="text-gray-600 hover:text-gray-900">
                Se connecter
              </Link>
              <Link
                to="/inscription"
                className="bg-[#00a86b] text-white px-6 py-2 rounded-lg hover:bg-[#008c5a] transition-colors"
              >
                Commencer
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Transformez votre ville avec <span className="text-[#00a86b]">Mouchkilati</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Signalez les problèmes civiques, suivez leur résolution et gagnez des récompenses pour améliorer votre
              communauté
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/inscription"
                className="bg-[#00a86b] text-white px-8 py-4 rounded-lg hover:bg-[#008c5a] transition-colors text-lg font-semibold flex items-center justify-center gap-2"
              >
                Créer un compte
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/connexion"
                className="bg-white text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors text-lg font-semibold border-2 border-gray-200"
              >
                Se connecter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#00a86b] mb-2">15,000+</div>
              <div className="text-gray-600">Signalements résolus</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#00a86b] mb-2">8,500+</div>
              <div className="text-gray-600">Citoyens actifs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#00a86b] mb-2">95%</div>
              <div className="text-gray-600">Taux de satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fonctionnalites" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Fonctionnalités principales</h2>
            <p className="text-xl text-gray-600">Tout ce dont vous avez besoin pour améliorer votre communauté</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Camera className="w-6 h-6 text-[#00a86b]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Signalement facile</h3>
              <p className="text-gray-600">Signalez les problèmes en quelques clics avec photos et localisation</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Suivi en temps réel</h3>
              <p className="text-gray-600">Suivez l'avancement de vos signalements et recevez des notifications</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Système de récompenses</h3>
              <p className="text-gray-600">Gagnez des points et débloquez des badges pour votre engagement</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Classement communautaire</h3>
              <p className="text-gray-600">Comparez votre impact avec d'autres citoyens engagés</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Carte interactive</h3>
              <p className="text-gray-600">Visualisez tous les signalements sur une carte de votre ville</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <Bell className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Notifications instantanées</h3>
              <p className="text-gray-600">Restez informé des mises à jour importantes dans votre quartier</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="comment-ca-marche" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comment ça marche</h2>
            <p className="text-xl text-gray-600">Trois étapes simples pour faire la différence</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#00a86b] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Signalez</h3>
              <p className="text-gray-600">
                Prenez une photo du problème et ajoutez une description avec votre localisation
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#00a86b] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Suivez</h3>
              <p className="text-gray-600">
                Les autorités locales reçoivent votre signalement et vous tiennent informé de l'avancement
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#00a86b] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Gagnez</h3>
              <p className="text-gray-600">
                Recevez des points civiques et des badges pour votre contribution à la communauté
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#00a86b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Prêt à améliorer votre ville ?</h2>
          <p className="text-xl text-green-50 mb-8">
            Rejoignez des milliers de citoyens engagés qui font la différence chaque jour
          </p>
          <Link
            to="/inscription"
            className="inline-flex items-center gap-2 bg-white text-[#00a86b] px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors text-lg font-semibold"
          >
            Commencer gratuitement
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-green-600 rounded-lg"></div>
                <span className="text-xl font-bold text-white">Mouchkilati</span>
              </div>
              <p className="text-sm">
                Une plateforme d'engagement civique qui connecte les citoyens avec leurs autorités locales.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Liens rapides</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Créer un signalement
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Mes signalements
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Carte communautaire
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Classement
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Centre d'aide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Nous contacter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Politique de confidentialité
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Conditions d'utilisation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Suivez-nous</h3>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white">
                  Facebook
                </a>
                <a href="#" className="hover:text-white">
                  Twitter
                </a>
                <a href="#" className="hover:text-white">
                  Instagram
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-sm text-center">
            © 2025 Mouchkilati. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  )
}
