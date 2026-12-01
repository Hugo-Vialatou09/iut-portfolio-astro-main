# Portfolio - base de départ (Astro + Tailwind)

## Installation

```sh
npm install
npm run dev
```

Le site est alors disponible sur http://localhost:4321

## Structure

```text
src/
├── database/
│   └── projects.json        # Les données de vos projets
├── layouts/
│   └── Layout.astro         # Structure commune (head, nav, footer)
├── pages/
│   ├── index.astro          # Page d'accueil            → /
│   └── projets/
│       ├── index.astro      # Liste des projets         → /projets
│       └── [slug].astro     # Page d'un projet          → /projets/projet-1
└── styles/
    └── global.css           # Import de Tailwind
```

## Ajouter un projet

Ajoutez un objet dans `src/database/projects.json`. Le champ `slug` sert à construire
l'URL de la page du projet : il doit être unique, en minuscules, sans espaces ni accents.

```json
{
    "slug": "mon-nouveau-projet",
    "name": "Mon nouveau projet",
    "description": "Description du projet.",
    "image": "https://placehold.co/600x400",
    "technologies": ["Astro", "Tailwind"]
}
```

La page `/projets/mon-nouveau-projet` est générée automatiquement.

## Commandes

| Commande          | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm run dev`     | Lance le serveur de développement         |
| `npm run build`   | Génère le site final dans `./dist/`       |
| `npm run preview` | Prévisualise le site généré               |

## Déploiement sur le FTP

Le workflow **Déploiement FTP** s’exécute après chaque push sur `main` et
peut aussi être lancé depuis l’onglet **Actions**. Il utilise la version de
Node.js indiquée dans `.node-version`, puis exécute `npm ci` et `npm run build`.

Dans **Settings → Secrets and variables → Actions**, configurez les secrets
`FTP_SERVER`, `FTP_USERNAME` et `FTP_PASSWORD`, puis la variable
`FTP_REMOTE_DIR`. Le serveur peut être un nom d’hôte ou une URL FTP/FTPS
fournie par l’hébergeur. La variable doit pointer vers le dossier qui sert la
racine du domaine, par exemple `www/` ou `/public_html`.

Le transfert place le contenu de `dist/` directement dans ce dossier.
Les fichiers distants supplémentaires sont conservés. Le serveur web doit
servir les fichiers `index.html` des répertoires, notamment pour `/projets/`.

## Documentation

- Astro : https://docs.astro.build
- Tailwind CSS : https://tailwindcss.com/docs
