import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'RGPD',
  description: 'Règlement Général sur la Protection des Données - Schema Services',
};

export default function RGPDFPage() {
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
        <h1 className="text-4xl font-bold mb-8 text-gray-900">RGPD</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Schema Services respecte le Règlement Général sur la Protection des Données (RGPD) 
            et s'engage à protéger vos données personnelles.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Responsable du traitement</h2>
          <p className="text-gray-600 mb-6">
            Schema Services est responsable du traitement de vos données personnelles.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Données collectées</h2>
          <p className="text-gray-600 mb-6">
            Nous collectons les données nécessaires à la réalisation de nos prestations : 
            nom, prénom, adresse email, adresse postale, informations sur votre projet.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Vos droits</h2>
          <p className="text-gray-600 mb-6">
            Conformément au RGPD, vous disposez des droits suivants :
          </p>
          <ul className="list-disc pl-6 text-gray-600 space-y-2">
            <li>Droit d'accès à vos données</li>
            <li>Droit de rectification</li>
            <li>Droit à l'effacement</li>
            <li>Droit à la portabilité</li>
            <li>Droit d'opposition</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Contact</h2>
          <p className="text-gray-600 mb-6">
            Pour exercer vos droits, contactez-nous via notre <Link href="/contact" className="text-indigo-600 hover:underline">page de contact</Link>.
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


