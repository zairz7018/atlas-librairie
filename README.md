# Atlas Librairie

Projet Next.js realise pour un TP universitaire sur l'App Router.

## 1. Commandes exactes pour creer le projet

```powershell
cd "C:\Users\ZAKARYA SBA3\Desktop\React Practice"
npx create-next-app@latest atlas-librairie --typescript --app --eslint --use-npm --import-alias "@/*" --no-tailwind
cd atlas-librairie
code .
```

## 2. Commandes pour lancer le projet

```powershell
cd "C:\Users\ZAKARYA SBA3\Desktop\React Practice\atlas-librairie"
npm install
npm run dev
```

Puis ouvrir :

```text
http://localhost:3000
```

## 3. Arborescence principale

```text
app/
  api/
    auteurs/route.ts
    search/route.ts
  acquisitions/page.tsx
  auteurs/
    [slug]/page.tsx
    page.tsx
  livres/
    [slug]/page.tsx
    page.tsx
  recherche/page.tsx
  tableau-de-bord/page.tsx
  globals.css
  layout.tsx
  not-found.tsx
  page.tsx
components/
  AuthorCard.tsx
  BookCard.tsx
  Footer.tsx
  Navbar.tsx
  SearchClient.tsx
data/
  authors.ts
  books.ts
  dashboard.ts
lib/
  authors.ts
  books.ts
  dashboard.ts
```

## 4. Role des dossiers

- `app/` : contient les pages, les layouts, les routes dynamiques et les routes API.
- `components/` : contient les composants reutilisables de l'interface.
- `data/` : contient les donnees locales du TP.
- `lib/` : contient les fonctions utilitaires pour lire et manipuler les donnees.

## 5. Correspondance avec le TP

- `/` : page d'accueil
- `/livres` : liste statique des livres
- `/livres/[slug]` : detail d'un livre avec `generateStaticParams()` et `generateMetadata()`
- `/recherche` : page avec composant client `SearchClient`
- `/acquisitions` : page en ISR avec `revalidate = 60`
- `/tableau-de-bord` : page dynamique serveur avec `dynamic = "force-dynamic"`
- `/auteurs` : page statique avec metadata simple
- `/auteurs/[slug]` : detail d'un auteur
- `/api/search` : recherche JSON sur les livres
- `/api/auteurs` : liste JSON des auteurs

## 6. Strategies de rendu

- `/livres` : statique
- `/recherche` : CSR via `SearchClient`
- `/acquisitions` : ISR
- `/tableau-de-bord` : dynamique serveur
- `/auteurs` : statique, car les donnees locales changent peu et sont simples a prerendre

## 7. Verification

Le projet a ete verifie avec :

```powershell
npm run lint
npm run build
```

Les deux commandes passent correctement.
