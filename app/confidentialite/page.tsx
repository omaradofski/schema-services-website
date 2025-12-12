import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité Schema Services',
};

export default function ConfidentialitePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">Schema Services</Link>
            <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">Retour à l'accueil</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Politique de confidentialité</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Schema Services s'engage à protéger la confidentialité de vos données personnelles 
            conformément au Règlement Général sur la Protection des Données (RGPD).
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Collecte des données</h2>
          <p className="text-gray-600 mb-6">
            Nous collectons uniquement les données nécessaires à la réalisation de nos prestations 
            et à la gestion de votre commande.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Utilisation des données</h2>
          <p className="text-gray-600 mb-6">
            Vos données sont utilisées exclusivement pour traiter votre commande et vous fournir 
            nos services. Elles ne sont jamais partagées avec des tiers sans votre consentement.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Vos droits</h2>
          <p className="text-gray-600 mb-6">
            Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression 
            et de portabilité de vos données personnelles.
          </p>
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


