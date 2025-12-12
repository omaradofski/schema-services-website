// Mapping des redirections 301
// Format : { source: '/ancienne-url', destination: '/nouvelle-url', permanent: true }

export interface Redirect {
  source: string;
  destination: string;
  permanent?: boolean;
}

export const redirects: Redirect[] = [
  // Les redirections sont maintenant gérées directement dans next.config.js
  // Ce fichier est conservé pour référence
];

// Fonction pour générer les redirections dynamiques si nécessaire
export function generateRedirects(): Redirect[] {
  return redirects.map(redirect => ({
    source: redirect.source,
    destination: redirect.destination,
    permanent: redirect.permanent ?? true,
  }));
}

