# CREAFLOW — Portfolio Next.js

Site portfolio professionnel d'Exaucé Attinganme, construit avec Next.js, TypeScript et CSS responsive, prêt pour Vercel.

## Démarrer en local

1. Installer Node.js 20 ou plus récent.
2. Dans le dossier du projet :
   ```bash
   npm install
   npm run dev
   ```
3. Ouvrir http://localhost:3000.

## Déploiement sur Vercel

1. Créer un dépôt GitHub et y envoyer le contenu de ce dossier.
2. Dans Vercel, choisir **Add New → Project** et importer le dépôt.
3. Framework preset : Next.js ; Build command : `npm run build`.
4. Déployer. Aucun secret ou service externe n'est requis pour afficher le site.

## Personnalisation

- Contenus, projets, offres et options : `app/page.tsx`.
- Styles et responsive : `app/globals.css`.
- Métadonnées SEO : `app/layout.tsx`.

## Points à confirmer avant publication

- Confirmer l'adresse e-mail et le numéro affichés dans le CV le plus récent.
- Ajouter le vrai CV PDF dans `public/cv-exauce-attinganme.pdf` et activer un lien de consultation/téléchargement si souhaité.
- Ajouter les liens sociaux exacts après validation.
- Ajouter les visuels réels des projets après validation.
- Valider les périmètres exacts Starter et Premium, ainsi que les tarifs des options à partir de / sur étude.

## Transparence

Les témoignages fictifs et logos de clients de la maquette Designo ont été retirés. Les projets sont accompagnés de leur statut (réalisé, version testée, en conception, en développement ou en évolution). Les visuels actuels des cartes sont des illustrations CSS de présentation, pas des captures de projets clients.
