import { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import { Header, Footer } from '@/components/HeaderFooter';

export const metadata: Metadata = {
  title: 'Accueil - Schémas Électriques Réglementaires en 48h',
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section - Amélioré */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
              ⚡ Livraison en 48h garantie
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Schémas Électriques<br />
              <span className="text-yellow-300">Réglementaires en 48h</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 font-semibold text-blue-100">
              Dossiers Consuel 100 % Conformes
            </p>
            <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto text-blue-50">
              Garantie "Consuel accepté", révisions gratuites, livraison numérique 48h. 
              Faites confiance à nos experts pour vos schémas électriques réglementaires.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/produits"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 text-lg font-bold rounded-lg hover:bg-gray-100 transition-all shadow-xl transform hover:scale-105"
              >
                Voir nos produits
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/offre-caneco"
                className="inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-gray-900 text-lg font-bold rounded-lg hover:bg-yellow-300 transition-all shadow-xl transform hover:scale-105"
              >
                Offre spéciale Caneco
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Garanties - Amélioré */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir Schema Services ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des garanties solides pour votre tranquillité d'esprit
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-2 border-green-100">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                Garantie "Consuel accepté"
              </h3>
              <p className="text-gray-700 text-center leading-relaxed">
                Nos schémas sont garantis conformes et acceptés par Consuel. 
                En cas de problème, nous effectuons les révisions gratuitement jusqu'à acceptation.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-2 border-blue-100">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                Révisions gratuites
              </h3>
              <p className="text-gray-700 text-center leading-relaxed">
                Modifications et corrections incluses sans frais supplémentaires. 
                Nous nous engageons à vous satisfaire jusqu'à l'acceptation finale.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border-2 border-purple-100">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                Livraison numérique 48h
              </h3>
              <p className="text-gray-700 text-center leading-relaxed">
                Recevez vos schémas par email sous 48 heures ouvrées. 
                Format PDF haute qualité, prêt pour Consuel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Processus - Amélioré */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-xl text-gray-600">
              Un processus simple en 3 étapes
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Ligne de connexion */}
            <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-1 bg-indigo-200 -z-10"></div>
            
            <div className="bg-white p-8 rounded-2xl shadow-xl relative z-10 hover:shadow-2xl transition-all">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center mb-6 mx-auto text-white text-3xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                Commande en ligne
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Choisissez votre produit selon la superficie de votre logement. 
                Remplissez le formulaire avec vos informations et passez commande en quelques minutes.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-xl relative z-10 hover:shadow-2xl transition-all">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center mb-6 mx-auto text-white text-3xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                Traitement par nos experts
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Nos experts en électricité réalisent vos schémas conformes aux normes en vigueur. 
                Nous respectons scrupuleusement les exigences de Consuel.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-xl relative z-10 hover:shadow-2xl transition-all">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center mb-6 mx-auto text-white text-3xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                Livraison par email
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Recevez vos schémas par email sous 48h au format PDF haute qualité. 
                Prêts à être soumis à Consuel pour validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Produits - Nouvelle section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Produits
            </h2>
            <p className="text-xl text-gray-600">
              Choisissez le schéma adapté à votre logement
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { slug: 'schemas-moins-de-100-m2', title: 'Moins de 100 m²', desc: 'Parfait pour les studios et petits appartements' },
              { slug: 'schemas-100-200-m2', title: '100 à 200 m²', desc: 'Idéal pour les appartements et maisons moyennes' },
              { slug: 'schemas-200-a-350-m2', title: '200 à 350 m²', desc: 'Pour les grandes maisons et villas' },
            ].map((produit) => (
              <Link
                key={produit.slug}
                href={`/produits/${produit.slug}`}
                className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-gray-200 hover:border-indigo-500"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-indigo-500 transition-colors">
                    <svg className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-indigo-600 transition-colors">
                    Schémas {produit.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {produit.desc}
                  </p>
                  <span className="inline-flex items-center text-indigo-600 font-semibold group-hover:text-indigo-700">
                    Voir les détails
                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/produits"
              className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-lg"
            >
              Voir tous nos produits
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ - Amélioré */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Questions fréquentes
            </h2>
            <p className="text-xl text-gray-600">
              Tout ce que vous devez savoir
            </p>
          </div>
          <div className="space-y-6">
            {[
              {
                q: 'Combien de temps pour recevoir mes schémas ?',
                r: 'Nous livrons vos schémas conformes sous 48 heures ouvrées par email, au format PDF haute qualité. Le délai commence à compter de la validation de votre commande et de la réception de toutes les informations nécessaires.'
              },
              {
                q: 'Les schémas sont-ils garantis conformes ?',
                r: 'Oui, nous garantissons que nos schémas sont acceptés par Consuel. En cas de problème ou de demande de modification de la part de Consuel, nous effectuons les révisions gratuitement jusqu\'à acceptation finale.'
              },
              {
                q: 'Puis-je demander des modifications ?',
                r: 'Absolument ! Les révisions sont gratuites et incluses dans tous nos produits. Si vous avez besoin de modifications ou si Consuel demande des ajustements, nous les effectuons sans frais supplémentaires.'
              },
              {
                q: 'Quels formats de fichiers recevrai-je ?',
                r: 'Vous recevrez vos schémas au format PDF haute qualité, prêt à être imprimé et soumis à Consuel. Les fichiers sont optimisés pour l\'impression et la consultation numérique.'
              },
              {
                q: 'Que faire si Consuel refuse mes schémas ?',
                r: 'C\'est très rare, mais si cela arrivait, nous effectuerions immédiatement les corrections nécessaires gratuitement. Notre garantie "Consuel accepté" couvre toutes les révisions jusqu\'à acceptation.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {faq.q}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {faq.r}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final - Amélioré */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à recevoir vos schémas conformes ?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-blue-100">
            Commandez maintenant et recevez vos schémas en 48h
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/produits"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 text-lg font-bold rounded-lg hover:bg-gray-100 transition-all shadow-xl transform hover:scale-105"
            >
              Voir nos produits
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-gray-900 text-lg font-bold rounded-lg hover:bg-yellow-300 transition-all shadow-xl transform hover:scale-105"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
