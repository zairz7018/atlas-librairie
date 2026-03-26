import { BookCard } from "@/components/BookCard";
import { getNewBooks } from "@/lib/books";

// Cette configuration active l'ISR (Incremental Static Regeneration).
// Concretement, Next.js peut reutiliser la page statique puis la regenerer
// apres 60 secondes lorsque le contenu doit etre rafraichi.
export const revalidate = 60;

async function getLatestAcquisitions() {
  // Cette petite fonction est asynchrone pour symboliser une source de donnees.
  // Dans un vrai projet, on pourrait faire un fetch vers une API ou une base.
  // Pour ce TP, on garde des donnees locales afin que tout soit simple a expliquer.
  return Promise.resolve(getNewBooks());
}

export const metadata = {
  title: "Acquisitions",
  description: "Nouveautes de la bibliotheque avec regeneration periodique.",
};

export default async function AcquisitionsPage() {
  const newBooks = await getLatestAcquisitions();

  return (
    <section className="stack-lg">
      <div className="section-heading">
        <p className="eyebrow">ISR</p>
        <h1>Nouvelles acquisitions</h1>
        <p>
          Cette page est un bon exemple d&apos;ISR : le contenu peut rester
          stable pendant un court moment, puis etre regenere automatiquement.
        </p>
      </div>

      <div className="grid grid-2">
        {newBooks.map((book) => (
          <BookCard key={book.slug} book={book} />
        ))}
      </div>
    </section>
  );
}
