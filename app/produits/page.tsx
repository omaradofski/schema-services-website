import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Produits - Schémas électriques',
  description: 'Découvrez nos produits de schémas électriques réglementaires',
};

export default function ProduitsPage() {
  const produits = [
    {
      slug: 'schemas-moins-de-100-m2',
      title: 'Schémas Moins de 100 m²',
      description: 'Schémas électriques réglementaires pour logements de moins de 100 m²',
      url: '/produits/schemas-moins-de-100-m2',
    },
    {
      slug: 'schemas-100-200-m2',
      title: 'Schémas 100 – 200 m²',
      description: 'Schémas électriques réglementaires pour logements de 100 à 200 m²',
      url: '/produits/schemas-100-200-m2',
    },
    {
      slug: 'schemas-200-a-350-m2',
      title: 'Schémas 200 à 350 m²',
      description: 'Schémas électriques réglementaires pour logements de 200 à 350 m²',
      url: '/produits/schemas-200-a-350-m2',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              Schema Services
            </Link>
            <div className="hidden md:flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">Accueil</Link>
              <Link href="/produits" className="text-gray-700 hover:text-gray-900 font-medium">Produits</Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 font-medium">Contact</Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">Nos Produits</h1>
        <p className="text-xl text-gray-600 mb-12">
          Choisissez le schéma électrique adapté à votre logement
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {produits.map((produit) => (
            <Link
              key={produit.slug}
              href={produit.url}
              className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-600 hover:shadow-lg transition-all"
            >
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">
                {produit.title}
              </h2>
              <p className="text-gray-600 mb-4">
                {produit.description}
              </p>
              <span className="text-indigo-600 font-semibold">
                Voir les détails →
              </span>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; {new Date().getFullYear()} Schema Services. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}


