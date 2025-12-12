import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Conditions générales de vente',
  description: 'CGV - Conditions générales de vente Schema Services',
};

export default function CGVPage() {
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
        <h1 className="text-4xl font-bold mb-8 text-gray-900">
          Conditions générales de vente (CGV)
        </h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance en l'économie numérique, 
            les présentes conditions générales de vente régissent les prestations de services proposées 
            par Schema Services.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">1. Objet</h2>
          <p className="text-gray-600 mb-6">
            Les présentes CGV ont pour objet de définir les conditions de vente des prestations 
            de réalisation de schémas électriques réglementaires proposées par Schema Services.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">2. Prestations</h2>
          <p className="text-gray-600 mb-6">
            Schema Services propose la réalisation de schémas électriques réglementaires conformes 
            aux normes en vigueur, avec garantie de conformité Consuel. Les schémas sont livrés 
            sous format numérique dans un délai de 48 heures.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">3. Garanties</h2>
          <p className="text-gray-600 mb-6">
            Nous garantissons la conformité de nos schémas avec les exigences de Consuel. 
            En cas de non-conformité, les révisions sont effectuées gratuitement.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">4. Délais</h2>
          <p className="text-gray-600 mb-6">
            Les schémas sont livrés par email sous 48 heures ouvrées à compter de la validation 
            de la commande et de la réception des informations nécessaires.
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


