const https = require('https');
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://www.schemaservices.fr';
const OUTPUT_FILE = path.join(__dirname, '../docs/ANALYSE_SITE_ODOO.md');

// Fonction pour récupérer le HTML d'une page
function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve(data);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Fonction pour extraire Google Analytics
function extractGoogleAnalytics(html) {
  const analytics = {
    ga4: null,
    universal: null,
    gtag: null,
    other: []
  };

  // Recherche GA4 (gtag)
  const gtagMatch = html.match(/gtag\(['"]config['"],\s*['"](G-[A-Z0-9]+)['"]/);
  if (gtagMatch) {
    analytics.ga4 = gtagMatch[1];
  }

  // Recherche Universal Analytics
  const uaMatch = html.match(/['"]UA-\d{4,10}-\d{1,4}['"]/);
  if (uaMatch) {
    analytics.universal = uaMatch[0].replace(/['"]/g, '');
  }

  // Recherche gtag dans les scripts
  const scriptMatch = html.match(/googletagmanager\.com\/gtag\/js\?id=(G-[A-Z0-9]+)/);
  if (scriptMatch) {
    analytics.gtag = scriptMatch[1];
  }

  // Recherche analytics.js
  const analyticsMatch = html.match(/analytics\.js/);
  if (analyticsMatch) {
    analytics.other.push('Universal Analytics (analytics.js détecté)');
  }

  // Recherche Facebook Pixel
  const fbPixelMatch = html.match(/facebook\.net\/en_US\/fbevents\.js/);
  if (fbPixelMatch) {
    analytics.other.push('Facebook Pixel détecté');
  }

  return analytics;
}

// Fonction pour extraire les URLs
function extractURLs(html, baseUrl) {
  const urls = new Set();
  const urlRegex = /href=["']([^"']+)["']/g;
  let match;

  while ((match = urlRegex.exec(html)) !== null) {
    let url = match[1];
    
    // Nettoyer l'URL
    if (url.startsWith('/')) {
      url = baseUrl + url;
    } else if (url.startsWith('http') && url.includes('schemaservices.fr')) {
      // URL absolue du même domaine
    } else {
      continue; // Ignorer les URLs externes
    }

    // Ignorer les ancres, fragments, etc.
    url = url.split('#')[0].split('?')[0];
    
    if (url.startsWith(baseUrl)) {
      urls.add(url);
    }
  }

  return Array.from(urls).sort();
}

// Fonction pour extraire les meta tags
function extractMetaTags(html) {
  const meta = {
    title: null,
    description: null,
    keywords: null,
    og: {}
  };

  // Title
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (titleMatch) {
    meta.title = titleMatch[1].trim();
  }

  // Description
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
  if (descMatch) {
    meta.description = descMatch[1].trim();
  }

  // Keywords
  const keywordsMatch = html.match(/<meta[^>]*name=["']keywords["'][^>]*content=["']([^"']+)["']/i);
  if (keywordsMatch) {
    meta.keywords = keywordsMatch[1].trim();
  }

  // Open Graph
  const ogMatches = html.matchAll(/<meta[^>]*property=["']og:(\w+)["'][^>]*content=["']([^"']+)["']/gi);
  for (const match of ogMatches) {
    meta.og[match[1]] = match[2];
  }

  return meta;
}

// Fonction principale
async function analyzeSite() {
  console.log('🔍 Analyse du site schemaservices.fr...\n');

  try {
    // Récupérer la page d'accueil
    console.log('📄 Récupération de la page d\'accueil...');
    const html = await fetchHTML(SITE_URL);

    // Extraire Google Analytics
    console.log('📊 Analyse de Google Analytics...');
    const analytics = extractGoogleAnalytics(html);

    // Extraire les URLs
    console.log('🔗 Extraction des URLs...');
    const urls = extractURLs(html, SITE_URL);

    // Extraire les meta tags
    console.log('🏷️  Extraction des meta tags...');
    const meta = extractMetaTags(html);

    // Générer le rapport
    const report = `# Analyse du site Odoo - schemaservices.fr

**Date d'analyse :** ${new Date().toLocaleString('fr-FR')}
**URL analysée :** ${SITE_URL}

---

## 📊 Google Analytics

### Résultats de l'analyse :

${analytics.ga4 ? `✅ **GA4 détecté :** \`${analytics.ga4}\`` : '❌ **GA4 :** Non détecté'}
${analytics.gtag ? `✅ **Gtag ID :** \`${analytics.gtag}\`` : ''}
${analytics.universal ? `✅ **Universal Analytics :** \`${analytics.universal}\`` : '❌ **Universal Analytics :** Non détecté'}
${analytics.other.length > 0 ? `\n**Autres trackers détectés :**\n${analytics.other.map(t => `- ${t}`).join('\n')}` : ''}

### Recommandation :
${analytics.ga4 ? `✅ Utiliser l'ID GA4 existant : \`${analytics.ga4}\`` : analytics.gtag ? `✅ Utiliser l'ID Gtag détecté : \`${analytics.gtag}\`` : '⚠️ Aucun Google Analytics détecté. Il faudra en créer un nouveau.'}

---

## 🔗 URLs détectées

**Total :** ${urls.length} URLs

\`\`\`
${urls.map(url => url.replace(SITE_URL, '') || '/').join('\n')}
\`\`\`

> **Note :** Cette liste est basée sur les liens trouvés sur la page d'accueil. Une analyse plus approfondie nécessiterait de crawler toutes les pages.

---

## 🏷️ Meta Tags (Page d'accueil)

- **Title :** ${meta.title || 'Non trouvé'}
- **Description :** ${meta.description || 'Non trouvée'}
- **Keywords :** ${meta.keywords || 'Non trouvés'}

${Object.keys(meta.og).length > 0 ? `\n### Open Graph :\n${Object.entries(meta.og).map(([key, value]) => `- **og:${key} :** ${value}`).join('\n')}` : ''}

---

## 📝 Prochaines étapes

1. ${analytics.ga4 || analytics.gtag ? '✅ Google Analytics identifié - à configurer dans `.env.local`' : '⚠️ Créer un nouveau compte Google Analytics 4'}
2. Analyser toutes les pages pour extraire toutes les URLs
3. Créer le mapping complet des redirections 301
4. Exporter les contenus depuis Odoo

---

## 🔍 Analyse approfondie recommandée

Pour une analyse complète, il est recommandé d'utiliser :
- **Screaming Frog SEO Spider** (outil de crawling)
- **Google Search Console** (pour les URLs indexées)
- **Accès admin Odoo** (pour exporter tous les contenus)

`;

    // Écrire le rapport
    fs.writeFileSync(OUTPUT_FILE, report, 'utf-8');
    console.log(`\n✅ Rapport généré : ${OUTPUT_FILE}\n`);

    // Afficher un résumé
    console.log('📋 Résumé :');
    console.log(`   - GA4 : ${analytics.ga4 || analytics.gtag || 'Non détecté'}`);
    console.log(`   - URLs trouvées : ${urls.length}`);
    console.log(`   - Title : ${meta.title || 'Non trouvé'}`);

  } catch (error) {
    console.error('❌ Erreur lors de l\'analyse :', error.message);
    process.exit(1);
  }
}

// Exécuter l'analyse
analyzeSite();
