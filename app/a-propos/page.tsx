import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'À propos',
  description: 'À propos de Schema Services - Schémas électriques réglementaires',
};

export default function AboutPage() {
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
              <Link href="/a-propos" className="text-gray-700 hover:text-gray-900 font-medium">À propos</Link>
              <Link href="/produits" className="text-gray-700 hover:text-gray-900 font-medium">Produits</Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 font-medium">Contact</Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">À propos de nous</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 mb-6">
            Schema Services est spécialisé dans la réalisation de schémas électriques réglementaires 
            conformes aux normes en vigueur. Nous garantissons la conformité de nos schémas avec 
            les exigences de Consuel.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
            Des expériences uniques pour stimuler l'engagement
          </h2>
          <p className="text-gray-600 mb-6">
            Notre équipe d'experts en électricité travaille avec précision pour vous fournir 
            des schémas conformes, livrés en 48 heures. Nous nous engageons à respecter 
            les délais et à garantir la qualité de nos prestations.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
            Notre mission
          </h2>
          <p className="text-gray-600 mb-6">
            Faciliter l'obtention de vos schémas électriques réglementaires en vous offrant 
            un service rapide, fiable et conforme. Nous mettons notre expertise à votre 
            service pour vous faire gagner du temps et vous assurer la conformité de vos dossiers.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
            Nos garanties
          </h2>
          <ul className="list-disc pl-6 text-gray-600 space-y-2">
            <li>Garantie "Consuel accepté" - Nos schémas sont garantis conformes</li>
            <li>Révisions gratuites - Modifications incluses sans frais</li>
            <li>Livraison numérique 48h - Recevez vos schémas rapidement par email</li>
            <li>Conformité réglementaire - Respect des normes en vigueur</li>
          </ul>
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Nous contacter
          </Link>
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


