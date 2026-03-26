import { books } from "@/data/books";

export function getAllBooks() {
  return books;
}

export function getBookBySlug(slug: string) {
  return books.find((book) => book.slug === slug);
}

export function getBooksByAuthor(authorSlug: string) {
  return books.filter((book) => book.authorSlug === authorSlug);
}

export function getNewBooks() {
  return books.filter((book) => book.isNew);
}

export function searchBooks(query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === "") {
    return books;
  }

  return books.filter((book) => {
    return (
      book.title.toLowerCase().includes(normalizedQuery) ||
      book.authorName.toLowerCase().includes(normalizedQuery) ||
      book.category.toLowerCase().includes(normalizedQuery)
    );
  });
}
