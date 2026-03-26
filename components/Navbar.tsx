import Link from "next/link";

// Composant de navigation reutilisable.
// Il reste tres simple pour etre facile a presenter pendant le TP.
export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="brand">
          Atlas Librairie
          <span>Mini bibliotheque numerique</span>
        </Link>

        <nav className="nav-links" aria-label="Navigation principale">
          <Link href="/">Accueil</Link>
          <Link href="/livres">Livres</Link>
          <Link href="/recherche">Recherche</Link>
          <Link href="/acquisitions">Acquisitions</Link>
          <Link href="/tableau-de-bord">Tableau de bord</Link>
          <Link href="/auteurs">Auteurs</Link>
        </nav>
      </div>
    </header>
  );
}
