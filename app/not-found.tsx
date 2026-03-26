import Link from "next/link";

// Cette page apparait lorsqu'un slug dynamique ne correspond a aucune donnee.
export default function NotFound() {
  return (
    <section className="panel stack-md">
      <h1>Page introuvable</h1>
      <p>Le contenu demande n&apos;existe pas dans cette mini bibliotheque.</p>
      <Link href="/" className="button-primary">
        Revenir a l&apos;accueil
      </Link>
    </section>
  );
}
