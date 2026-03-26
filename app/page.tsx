import Link from "next/link";
import { books } from "@/data/books";
import { authors } from "@/data/authors";

// La page d'accueil est un Server Component par defaut.
// C'est le choix le plus simple ici car on affiche uniquement du contenu statique
// et quelques statistiques calculees a partir des donnees locales.
export default function HomePage() {
  return (
    <section className="stack-lg">
      <section className="hero">
        <p className="eyebrow">TP Next.js App Router</p>
        <h1>Bienvenue dans Atlas Librairie</h1>
        <p className="hero-text">
          Cette mini bibliotheque numerique presente les notions importantes de
          Next.js : layouts, pages, navigation, routes dynamiques, metadata,
          Route Handlers et plusieurs strategies de rendu.
        </p>
        <div className="hero-actions">
          <Link href="/livres" className="button-primary">
            Explorer les livres
          </Link>
          <Link href="/recherche" className="button-secondary">
            Tester la recherche
          </Link>
        </div>
      </section>

      <section className="grid grid-3">
        <article className="info-card">
          <h2>{books.length} livres</h2>
          <p>Une liste locale simple pour expliquer un rendu statique.</p>
        </article>
        <article className="info-card">
          <h2>{authors.length} auteurs</h2>
          <p>Des fiches auteurs accessibles via une route dynamique.</p>
        </article>
        <article className="info-card">
          <h2>4 rendus</h2>
          <p>Statique, CSR, ISR et rendu dynamique serveur dans un meme projet.</p>
        </article>
      </section>

      <section className="panel">
        <h2>Pages du TP</h2>
        <div className="grid grid-2">
          <Link href="/livres" className="nav-card">
            <strong>/livres</strong>
            <span>Liste statique des livres</span>
          </Link>
          <Link href="/recherche" className="nav-card">
            <strong>/recherche</strong>
            <span>Recherche cote client avec un composant Client</span>
          </Link>
          <Link href="/acquisitions" className="nav-card">
            <strong>/acquisitions</strong>
            <span>Nouveautes avec regeneration periodique</span>
          </Link>
          <Link href="/tableau-de-bord" className="nav-card">
            <strong>/tableau-de-bord</strong>
            <span>Exemple de rendu dynamique serveur</span>
          </Link>
          <Link href="/auteurs" className="nav-card">
            <strong>/auteurs</strong>
            <span>Liste des auteurs et pages detaillees</span>
          </Link>
        </div>
      </section>
    </section>
  );
}
