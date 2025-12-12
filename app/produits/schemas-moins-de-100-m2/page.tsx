import { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components/HeaderFooter';

export const metadata: Metadata = {
  title: 'Schémas Moins de 100 m² - Schema Services',
  description: 'Schémas électriques réglementaires pour logements de moins de 100 m². Conformes Consuel, livraison 48h.',
};

export default function ProduitMoins100Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-indigo-600">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/produits" className="hover:text-indigo-600">Produits</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Schémas Moins de 100 m²</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-2xl mb-6">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">Schémas Moins de 100 m²</h1>
              <p className="text-xl text-gray-700 mb-6">
                Parfait pour les studios et petits appartements
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center text-green-600">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">Garantie Consuel accepté</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Caractéristiques</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-indigo-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Schéma électrique complet conforme NF C 15-100</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-indigo-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Tableau de répartition détaillé</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-indigo-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Plan de masse et de liaison équipotentielle</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-indigo-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Notice descriptive complète</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-indigo-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">Livraison PDF haute qualité en 48h</span>
              </li>
            </ul>
            
            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Livraison</span>
                <span className="font-semibold text-gray-900">48h</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Révisions</span>
                <span className="font-semibold text-green-600">Gratuites</span>
              </div>
              <Link
                href="/contact"
                className="w-full block text-center px-6 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all shadow-lg transform hover:scale-105"
              >
                Commander maintenant
              </Link>
            </div>
          </div>
        </div>

        {/* Section détaillée */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Détails du produit</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              Ce schéma électrique est spécialement conçu pour les logements de moins de 100 m². 
              Il respecte toutes les normes en vigueur (NF C 15-100) et est garanti conforme aux exigences de Consuel.
            </p>
            <p className="text-gray-700 mb-4">
              Le dossier comprend un schéma complet de l'installation électrique, le tableau de répartition 
              avec tous les circuits, le plan de masse, et une notice descriptive détaillée.
            </p>
            <p className="text-gray-700">
              Nos experts en électricité réalisent votre schéma avec précision, en tenant compte de toutes 
              les spécificités de votre logement. Vous recevrez un document professionnel, prêt à être 
              soumis à Consuel pour validation.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-lg"
          >
            Demander un devis gratuit
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
