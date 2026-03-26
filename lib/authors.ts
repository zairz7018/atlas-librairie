import { authors } from "@/data/authors";

// Les fonctions utilitaires de lib/ permettent d'eviter de melanger
// les traitements de donnees directement dans les pages.
export function getAllAuthors() {
  return authors;
}

export function getAuthorBySlug(slug: string) {
  return authors.find((author) => author.slug === slug);
}
