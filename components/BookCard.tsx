import Link from "next/link";
import type { Book } from "@/data/books";

type BookCardProps = {
  book: Book;
};

// Ce composant affiche une carte livre reutilisable.
// Il est volontairement sobre pour garder une interface claire.
export function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <p className="eyebrow">{book.category}</p>
      <h2>{book.title}</h2>
      <p className="card-meta">
        {book.authorName} · {book.year}
      </p>
      <p>{book.summary}</p>
      <Link href={`/livres/${book.slug}`} className="card-link">
        Voir le detail
      </Link>
    </article>
  );
}
