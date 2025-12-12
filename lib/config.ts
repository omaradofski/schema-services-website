// Configuration SEO globale
export const siteConfig = {
  name: 'Schema Services',
  title: 'Schema Services - Schémas Électriques Réglementaires en 48h',
  description: 'Schémas Électriques Réglementaires en 48h – Dossiers Consuel 100 % Conformes. Garantie "Consuel accepté", révisions gratuites, livraison numérique.',
  url: 'https://www.schemaservices.fr',
  ogImage: '/og-image.jpg',
  links: {
    twitter: '',
    github: '',
  },
  keywords: [
    'schémas électriques',
    'schéma électrique réglementaire',
    'dossier consuel',
    'conformité électrique',
    'schéma électrique 48h',
    'schema services',
    'consuel accepté'
  ],
};

// Configuration Google Analytics
export const gaConfig = {
  measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '', // À configurer
};

// Configuration des formulaires
export const formConfig = {
  contactEmail: process.env.CONTACT_EMAIL || 'contact@schemaservices.fr',
  whatsappNumber: process.env.WHATSAPP_NUMBER || '', // Format: +33123456789
  calendlyUrl: process.env.CALENDLY_URL || '', // URL Calendly
};

// Configuration de l'offre Caneco
export const canecoOffer = {
  title: 'Offre Spéciale Caneco',
  description: 'Description de l\'offre - À compléter',
  price: '', // À compléter
  cta: {
    primary: 'Demander un devis',
    secondary: 'Prendre rendez-vous',
  },
};

