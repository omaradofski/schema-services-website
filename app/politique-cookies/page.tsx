import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique des cookies',
  description: 'Politique des cookies Schema Services',
};

export default function CookiesPage() {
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
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Politique des cookies</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Ce site utilise des cookies pour améliorer votre expérience de navigation et analyser 
            le trafic du site.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Qu'est-ce qu'un cookie ?</h2>
          <p className="text-gray-600 mb-6">
            Un cookie est un petit fichier texte stocké sur votre appareil lorsque vous visitez 
            un site web. Il permet au site de mémoriser vos préférences et d'améliorer votre expérience.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Cookies utilisés</h2>
          <p className="text-gray-600 mb-6">
            Nous utilisons Google Analytics pour analyser le trafic de notre site. 
            Ces cookies nous aident à comprendre comment les visiteurs utilisent notre site.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">Gestion des cookies</h2>
          <p className="text-gray-600 mb-6">
            Vous pouvez désactiver les cookies dans les paramètres de votre navigateur. 
            Cependant, cela peut affecter certaines fonctionnalités du site.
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


