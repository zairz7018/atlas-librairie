import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBooks, getBookBySlug } from "@/lib/books";

type BookDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// On demande a Next.js de pre-generer toutes les pages /livres/[slug]
// au moment du build. C'est pedagogique et tres simple a expliquer.
export function generateStaticParams() {
  return getAllBooks().map((book) => ({
    slug: book.slug,
  }));
}

// On desactive les slugs inconnus pour garder un comportement simple :
// seuls les livres definis dans data/books.ts sont accessibles.
export const dynamicParams = false;

// Les metadata sont calculees en fonction du livre affiche.
// Cela permet d'avoir un titre de page dynamique et plus pertinent pour le SEO.
export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    return {
      title: "Livre introuvable",
    };
  }

  return {
    title: book.title,
    description: book.summary,
  };
}

export default async function BookDetailPage({
  params,
}: BookDetailPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  return (
    <article className="stack-lg">
      <Link href="/livres" className="back-link">
        Retour vers la liste des livres
      </Link>

      <header className="panel">
        <p className="eyebrow">{book.category}</p>
        <h1>{book.title}</h1>
        <p className="detail-meta">
          {book.authorName} · {book.year} · ISBN {book.isbn}
        </p>
        <p>{book.summary}</p>
      </header>

      <section className="panel">
        <h2>Description detaillee</h2>
        <p>{book.description}</p>
      </section>

      <section className="panel">
        <h2>Ce que montre cette page</h2>
        <ul className="simple-list">
          <li>Une route dynamique : /livres/[slug]</li>
          <li>Une pre-generation avec generateStaticParams()</li>
          <li>Des metadata dynamiques avec generateMetadata()</li>
        </ul>
      </section>
    </article>
  );
}
