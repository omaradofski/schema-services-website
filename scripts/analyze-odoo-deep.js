const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Configuration
const ODOO_URL = 'https://www.schemaservices.fr';
const OUTPUT_DIR = path.join(__dirname, '../data/odoo-export');
const PAGES_FILE = path.join(OUTPUT_DIR, 'pages.json');
const URLS_FILE = path.join(OUTPUT_DIR, 'urls-list.txt');
const REDIRECTS_FILE = path.join(OUTPUT_DIR, 'redirects-mapping.txt');

// Créer le dossier de sortie
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// URLs déjà visitées
const visitedUrls = new Set();
const pagesData = [];

// Fonction pour récupérer le HTML
function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    
    client.get(url, { 
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return resolve(fetchHTML(res.headers.location));
      }
      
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

// Fonction pour extraire les URLs d'une page
function extractURLs(html, baseUrl) {
  const urls = new Set();
  
  // Liens href
  const hrefRegex = /href=["']([^"']+)["']/g;
  let match;
  
  while ((match = hrefRegex.exec(html)) !== null) {
    let url = match[1];
    
    // Nettoyer l'URL
    if (url.startsWith('/')) {
      url = baseUrl + url;
    } else if (!url.startsWith('http')) {
      continue;
    }
    
    // Filtrer seulement les URLs du même domaine
    if (url.includes('schemaservices.fr') && !url.includes('#')) {
      url = url.split('?')[0]; // Retirer les query params
      if (url.startsWith(baseUrl)) {
        urls.add(url);
      }
    }
  }
  
  return Array.from(urls);
}

// Fonction pour extraire les données d'une page
function extractPageData(html, url) {
  const data = {
    url: url,
    path: url.replace(ODOO_URL, '') || '/',
    title: null,
    description: null,
    h1: null,
    h2: [],
    content: null,
    images: [],
    links: []
  };
  
  // Title
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (titleMatch) {
    data.title = titleMatch[1].trim().replace(/\s+/g, ' ');
  }
  
  // Meta description
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
  if (descMatch) {
    data.description = descMatch[1].trim();
  }
  
  // H1
  const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  if (h1Match) {
    data.h1 = h1Match[1].trim().replace(/\s+/g, ' ');
  }
  
  // H2
  const h2Matches = html.matchAll(/<h2[^>]*>([^<]+)<\/h2>/gi);
  for (const h2Match of h2Matches) {
    data.h2.push(h2Match[1].trim().replace(/\s+/g, ' '));
  }
  
  // Images
  const imgMatches = html.matchAll(/<img[^>]*src=["']([^"']+)["']/gi);
  for (const imgMatch of imgMatches) {
    let imgUrl = imgMatch[1];
    if (imgUrl.startsWith('/')) {
      imgUrl = ODOO_URL + imgUrl;
    }
    if (imgUrl.includes('schemaservices.fr')) {
      data.images.push(imgUrl);
    }
  }
  
  // Extraire le contenu principal (simplifié)
  const bodyMatch = html.match(/<body[^>]*>([\s\S]+)<\/body>/i);
  if (bodyMatch) {
    // Extraire le texte (simplifié)
    const textContent = bodyMatch[1]
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    // Prendre les 500 premiers caractères
    data.content = textContent.substring(0, 500);
  }
  
  return data;
}

// Fonction pour analyser une page
async function analyzePage(url, depth = 0, maxDepth = 3) {
  if (visitedUrls.has(url) || depth > maxDepth) {
    return;
  }
  
  visitedUrls.add(url);
  
  try {
    console.log(`📄 Analyse: ${url} (profondeur ${depth})`);
    
    const html = await fetchHTML(url);
    const pageData = extractPageData(html, url);
    const links = extractURLs(html, ODOO_URL);
    
    pageData.links = links.map(link => link.replace(ODOO_URL, '') || '/');
    pagesData.push(pageData);
    
    // Analyser les pages liées (limité à la profondeur)
    if (depth < maxDepth) {
      for (const link of links.slice(0, 10)) { // Limiter à 10 liens par page
        if (!visitedUrls.has(link) && link.startsWith(ODOO_URL)) {
          await new Promise(resolve => setTimeout(resolve, 500)); // Délai pour éviter la surcharge
          await analyzePage(link, depth + 1, maxDepth);
        }
      }
    }
    
  } catch (error) {
    console.error(`❌ Erreur sur ${url}:`, error.message);
  }
}

// Fonction pour générer le mapping des redirections
function generateRedirectsMapping() {
  const redirects = [];
  
  pagesData.forEach(page => {
    const oldPath = page.path;
    let newPath = oldPath;
    
    // Mapping des URLs (à adapter selon la stratégie)
    if (oldPath === '/about-us') {
      newPath = '/a-propos';
    } else if (oldPath === '/cgv') {
      newPath = '/conditions-generales';
    } else if (oldPath === '/privacy') {
      newPath = '/confidentialite';
    } else if (oldPath === '/cookie-policy') {
      newPath = '/politique-cookies';
    } else if (oldPath === '/help') {
      newPath = '/aide';
    } else if (oldPath.startsWith('/shop/')) {
      // Simplifier les URLs produits
      newPath = oldPath
        .replace('/shop/schemas-moins-de-100-m2-6', '/produits/schemas-moins-de-100-m2')
        .replace('/shop/schemas-100-200-m2-8', '/produits/schemas-100-200-m2')
        .replace('/shop/schemas-200-a-350-m2-9', '/produits/schemas-200-a-350-m2')
        .replace('/shop/cart', '/panier');
    }
    
    // Ne créer une redirection que si le chemin change
    if (oldPath !== newPath && !oldPath.startsWith('/web/')) {
      redirects.push({
        old: oldPath,
        new: newPath,
        title: page.title || 'Sans titre'
      });
    }
  });
  
  return redirects;
}

// Fonction principale
async function main() {
  console.log('🚀 Démarrage de l\'analyse Odoo...\n');
  console.log(`📡 URL de base: ${ODOO_URL}\n`);
  
  try {
    // Commencer par la page d'accueil
    await analyzePage(ODOO_URL);
    
    // Analyser quelques pages importantes directement
    const importantPages = [
      '/about-us',
      '/blog',
      '/cgv',
      '/privacy',
      '/rgpd',
      '/contact',
      '/shop/schemas-moins-de-100-m2-6',
      '/shop/schemas-100-200-m2-8',
      '/shop/schemas-200-a-350-m2-9'
    ];
    
    for (const pagePath of importantPages) {
      const fullUrl = ODOO_URL + pagePath;
      if (!visitedUrls.has(fullUrl)) {
        await analyzePage(fullUrl, 1, 2);
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    // Sauvegarder les données
    console.log('\n💾 Sauvegarde des données...\n');
    
    // Sauvegarder toutes les pages
    fs.writeFileSync(PAGES_FILE, JSON.stringify(pagesData, null, 2), 'utf-8');
    console.log(`✅ Pages sauvegardées: ${PAGES_FILE} (${pagesData.length} pages)`);
    
    // Sauvegarder la liste des URLs
    const urlsList = pagesData.map(p => p.url).sort();
    fs.writeFileSync(URLS_FILE, urlsList.join('\n'), 'utf-8');
    console.log(`✅ URLs sauvegardées: ${URLS_FILE} (${urlsList.length} URLs)`);
    
    // Générer le mapping des redirections
    const redirects = generateRedirectsMapping();
    const redirectsText = redirects.map(r => `${r.old}|${r.new}|${r.title}`).join('\n');
    fs.writeFileSync(REDIRECTS_FILE, redirectsText, 'utf-8');
    console.log(`✅ Redirections générées: ${REDIRECTS_FILE} (${redirects.length} redirections)`);
    
    // Résumé
    console.log('\n📊 Résumé de l\'analyse:');
    console.log(`   - Pages analysées: ${pagesData.length}`);
    console.log(`   - URLs uniques: ${urlsList.length}`);
    console.log(`   - Redirections à créer: ${redirects.length}`);
    console.log(`   - Images trouvées: ${pagesData.reduce((sum, p) => sum + p.images.length, 0)}`);
    
    console.log('\n✅ Analyse terminée avec succès!\n');
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'analyse:', error);
    process.exit(1);
  }
}

// Exécuter
main();


