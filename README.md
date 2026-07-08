# KoroDev — Portfolio & site vitrine

Site officiel de **KoroDev** : [https://www.korodev.com](https://www.korodev.com)

## Développement

```bash
npm install
npm run dev
```

## Build & déploiement (Vercel)

1. Variable d'environnement obligatoire sur Vercel :
   - `VITE_SITE_URL=https://www.korodev.com`
2. Commande de build : `npm run build`
3. Dossier de sortie : `dist`

Le build génère automatiquement `robots.txt` et `sitemap.xml` avec la bonne URL canonique.

## SEO — après déploiement

1. [Google Search Console](https://search.google.com/search-console) : ajouter la propriété `https://www.korodev.com`
2. Soumettre le sitemap : `https://www.korodev.com/sitemap.xml`
3. Demander l'indexation de la page d'accueil
