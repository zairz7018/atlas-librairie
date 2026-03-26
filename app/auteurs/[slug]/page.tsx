import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllAuthors, getAuthorBySlug } from "@/lib/authors";
import { getBooksByAuthor } from "@/lib/books";

type AuthorDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// On reutilise la meme logique simple que pour les livres :
// les pages auteurs sont pre-generees a partir des donnees locales.
export function generateStaticParams() {
  return getAllAuthors().map((author) => ({
    slug: author.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: AuthorDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    return { title: "Auteur introuvable" };
  }

  return {
    title: author.name,
    description: author.bio,
  };
}

export default async function AuteurDetailPage({
  params,
}: AuthorDetailPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const books = getBooksByAuthor(author.slug);

  return (
    <article className="stack-lg">
      <Link href="/auteurs" className="back-link">
        Retour vers la liste des auteurs
      </Link>

      <section className="panel">
        <p className="eyebrow">{author.specialty}</p>
        <h1>{author.name}</h1>
        <p>{author.bio}</p>
      </section>

      <section className="panel">
        <h2>Livres associes</h2>
        <ul className="simple-list">
          {books.map((book) => (
            <li key={book.slug}>
              <Link href={`/livres/${book.slug}`}>{book.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
