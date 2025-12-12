import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Schémas 100 – 200 m²',
  description: 'Schémas électriques réglementaires pour logements de 100 à 200 m²',
};

export default function Produit100200Page() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">Schema Services</Link>
            <div className="hidden md:flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">Accueil</Link>
              <Link href="/produits" className="text-gray-700 hover:text-gray-900 font-medium">Produits</Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Schémas 100 – 200 m²</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 mb-6">
            Schémas électriques réglementaires conformes pour logements de 100 à 200 m².
          </p>
          <p className="text-gray-600 mb-6">
            Nos schémas sont garantis conformes et acceptés par Consuel. 
            Livraison numérique sous 48 heures avec révisions gratuites incluses.
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Commander maintenant
          </Link>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; {new Date().getFullYear()} Schema Services. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}


