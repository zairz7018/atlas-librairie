import Link from "next/link";
import type { Author } from "@/data/authors";

type AuthorCardProps = {
  author: Author;
};

// Carte auteur reutilisable.
// Elle aide a separer la presentation de la logique des pages.
export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <article className="author-card">
      <p className="eyebrow">{author.specialty}</p>
      <h2>{author.name}</h2>
      <p>{author.bio}</p>
      <p className="card-meta">Livre mis en avant : {author.featuredBook}</p>
      <Link href={`/auteurs/${author.slug}`} className="card-link">
        Voir la fiche auteur
      </Link>
    </article>
  );
}
