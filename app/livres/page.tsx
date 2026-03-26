import { BookCard } from "@/components/BookCard";
import { getAllBooks } from "@/lib/books";

// Cette page reste statique.
// Elle lit des donnees locales et n'a pas besoin d'interactivite cote client.
// Next.js peut donc la prerendre tres facilement.
export const metadata = {
  title: "Livres",
  description: "Liste statique des livres disponibles dans Atlas Librairie.",
};

export default function LivresPage() {
  const allBooks = getAllBooks();

  return (
    <section className="stack-lg">
      <div className="section-heading">
        <p className="eyebrow">Rendu statique</p>
        <h1>Catalogue des livres</h1>
        <p>
          Cette page illustre une strategie simple : les livres viennent de
          donnees locales, donc la page peut etre generee statiquement.
        </p>
      </div>

      <div className="grid grid-2">
        {allBooks.map((book) => (
          <BookCard key={book.slug} book={book} />
        ))}
      </div>
    </section>
  );
}
