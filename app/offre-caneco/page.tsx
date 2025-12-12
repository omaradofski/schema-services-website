import { Metadata } from 'next';
import { siteConfig, canecoOffer } from '@/lib/config';
import { Header, Footer } from '@/components/HeaderFooter';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CalendlyButton } from '@/components/CalendlyButton';

export const metadata: Metadata = {
  title: canecoOffer.title,
  description: canecoOffer.description,
  openGraph: {
    title: canecoOffer.title,
    description: canecoOffer.description,
  },
};

export default function OffreCanecoPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section - Amélioré */}
      <section className="relative bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center">
            <div className="inline-block bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full text-lg font-bold mb-6 text-white shadow-lg">
              🔥 Offre Limitée - Ne manquez pas cette opportunité
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {canecoOffer.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-semibold">
              {canecoOffer.description || 'Profitez d\'une offre exceptionnelle pour vos schémas électriques réglementaires'}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#devis"
                className="inline-flex items-center px-10 py-5 bg-white text-orange-600 text-xl font-bold rounded-lg hover:bg-gray-100 transition-all shadow-2xl transform hover:scale-105"
              >
                {canecoOffer.cta.primary}
                <svg className="ml-2 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <CalendlyButton className="text-xl px-10 py-5">
                {canecoOffer.cta.secondary}
              </CalendlyButton>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Avantages Section - Amélioré */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Pourquoi choisir cette offre ?
          </h2>
          <p className="text-xl text-gray-600">
            Des avantages exclusifs pour votre projet
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Prix avantageux',
              description: 'Bénéficiez d\'un tarif préférentiel pour vos schémas électriques. Une offre limitée dans le temps.',
              icon: '💰',
              color: 'from-green-500 to-emerald-500'
            },
            {
              title: 'Livraison express',
              description: 'Recevez vos schémas en 24h au lieu de 48h. Priorité absolue sur votre commande.',
              icon: '⚡',
              color: 'from-yellow-500 to-orange-500'
            },
            {
              title: 'Support prioritaire',
              description: 'Accès à notre équipe en priorité. Révisions encore plus rapides et accompagnement personnalisé.',
              icon: '🎯',
              color: 'from-blue-500 to-indigo-500'
            },
          ].map((avantage, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${avantage.color} rounded-full flex items-center justify-center mb-6 mx-auto text-4xl shadow-lg`}>
                {avantage.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                {avantage.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {avantage.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Formulaire de devis - Amélioré */}
      <section id="devis" className="bg-gray-50 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-10">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Demandez votre devis gratuit
              </h2>
              <p className="text-xl text-gray-600">
                Remplissez le formulaire et recevez votre devis personnalisé sous 24h
              </p>
            </div>
            <form
              action="/api/contact"
              method="POST"
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    placeholder="jean.dupont@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  placeholder="06 12 34 56 78"
                />
              </div>
              <div>
                <label htmlFor="surface" className="block text-sm font-semibold text-gray-700 mb-2">
                  Superficie du logement *
                </label>
                <select
                  id="surface"
                  name="surface"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                >
                  <option value="">Sélectionnez une superficie</option>
                  <option value="moins-100">Moins de 100 m²</option>
                  <option value="100-200">100 à 200 m²</option>
                  <option value="200-350">200 à 350 m²</option>
                  <option value="plus-350">Plus de 350 m²</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message / Besoins *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  placeholder="Décrivez votre projet, vos besoins spécifiques..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 px-6 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-xl transform hover:scale-105"
              >
                Envoyer la demande de devis
              </button>
              <p className="text-sm text-gray-500 text-center">
                * Champs obligatoires. Vos données sont protégées et ne seront jamais partagées.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Contact rapide - Amélioré */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl shadow-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Besoin d'une réponse immédiate ?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Contactez-nous directement via WhatsApp ou prenez rendez-vous pour un échange personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppButton className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-4" />
            <CalendlyButton className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 text-lg px-8 py-4" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
