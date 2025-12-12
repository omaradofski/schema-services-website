import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Blog Schema Services - Actualités et conseils',
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">Schema Services</Link>
            <div className="hidden md:flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">Accueil</Link>
              <Link href="/blog" className="text-gray-700 hover:text-gray-900 font-medium">Blog</Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Blog</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Découvrez nos articles sur les schémas électriques réglementaires, 
            la conformité Consuel et nos actualités.
          </p>
        </div>

        <div className="mt-12 text-center text-gray-500">
          <p>Articles à venir...</p>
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


