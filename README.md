# Chez John Doe — kit de départ du projet front-end (B2 DEV)

Sous-module 3 du module JavaScript avancé : la **commande en ligne** du restaurant Chez John Doe.
Le sujet complet (les 17 user stories) est dans la fiche étudiants « Projet front-end ».

## Contenu du kit

```
chez-john-doe-web/
├── a-copier/            les fichiers à copier dans votre projet Vite (US-01)
│   ├── index.html       la page : structure HTML déjà écrite
│   └── src/
│       ├── main.js           le point d'entrée : il relie tout (à compléter)
│       ├── style.css         la feuille de style (fournie, rien à faire)
│       ├── api/client.js     les appels au serveur (US-03, US-14)
│       ├── metier/carte.js   filtrer, trier la carte (US-06, US-07)
│       ├── metier/panier.js  le panier (US-11, US-12)
│       ├── metier/stockage.js  la sauvegarde du panier (US-13)
│       ├── ui/carte.js       l'affichage de la carte (US-04, US-05, US-08)
│       └── ui/panier.js      l'affichage du panier (US-12)
├── serveur/serveur.js   le serveur d'entraînement (le même qu'au sous-module 2)
└── donnees/menu.js      les données du restaurant
```

Chaque fichier indique, en commentaire, **les fonctions à écrire** et **la user story** concernée.

## Démarrer (US-01)

1. Créez le projet Vite **à côté** de ce dossier, puis installez les dépendances :

   ```bash
   npm create vite@latest chez-john-doe-web-groupeX -- --template vanilla
   cd chez-john-doe-web-groupeX
   npm install
   ```

2. Supprimez les fichiers d'exemple de Vite : `src/counter.js`, `src/assets/`, et le contenu de `src/`.
3. Copiez **le contenu** du dossier `a-copier/` dans votre projet (acceptez de remplacer `index.html`).
4. Copiez aussi les dossiers `serveur/` et `donnees/` à la racine de votre projet.
5. `npm run dev`, puis ouvrez l'adresse affichée : la page « Chez John Doe » apparaît, encore vide.

## Lancer le serveur d'entraînement

Dans un **deuxième terminal** de VS Code, à laisser ouvert :

```bash
node serveur/serveur.js
```

Il répond sur <http://localhost:3000/api>. Chaque requête s'affiche dans son terminal ;
une requête annulée apparaît avec ⛔.

| Route | Réponse |
| --- | --- |
| `GET /api/plats` | La carte : `[{ id, nom, categorie, prix, disponible, epice }]` |
| `GET /api/stock/:id` | `{ platId, quantite }` (≈ 0,8 s) ; 0 si le plat n'est pas disponible |
| `GET /api/recherche?q=…` | `{ q, resultats: [{ id, nom, prix }] }` ; plus `q` est court, plus c'est lent |
| `POST /api/commandes` | Corps `{ client, lignes: [{ platId, quantite }] }` → 201 et la commande créée (avec son `id`), ou 400 avec `{ erreur, details: [...] }` |
| `GET /api/instable?echecs=2` | Échoue (503) les 2 premières fois, puis réussit (bonus B-1) |
| `GET /api/lent?ms=6000` | Répond après 6 s (bonus B-2) |

Les prix sont en **francs CFA**.

## Lancer le projet

Après avoir installé les dépendances avec `npm install`, lancez le serveur de développement :

```bash
npm run dev
```

Ouvrez ensuite l'adresse locale affichée dans le terminal pour accéder à l'application.

## Construire la version de production (US-16)

Pour générer la version de production du projet, exécutez :

```bash
npm run build
```

Cette commande crée le dossier `dist/`, qui contient les fichiers optimisés de l'application.

## Prévisualiser la version de production

Pour vérifier le résultat de la compilation, exécutez :

```bash
npm run preview
```

Ouvrez l'adresse locale affichée dans le terminal pour consulter la version de production.

## Répartition des User Stories

Le travail a été réparti entre les trois membres du groupe de la manière suivante :

| User Stories  | Responsable              |
|---------------|--------------------------|
| US-01 à US-05 | Dembélé Marième          |
| US-06 à US-12 | Khalil Rim               |
| US-13 à US-17 | Cissé Zakaria Souleymane |

### Compatibilité avec les anciens navigateurs

Un transpileur est un outil qui transforme du code JavaScript récent en une version plus ancienne, comprise par davantage de navigateurs. Le plugin `@vitejs/plugin-legacy` permet à Vite de générer des fichiers JavaScript compatibles avec les anciens navigateurs, en complément des fichiers modernes.

