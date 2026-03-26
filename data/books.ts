// Ce fichier contient les donnees locales des livres.
// Chaque livre possede un slug pour alimenter la route dynamique /livres/[slug].
export type Book = {
  slug: string;
  title: string;
  authorSlug: string;
  authorName: string;
  year: number;
  category: string;
  summary: string;
  description: string;
  isbn: string;
  isNew: boolean;
};

export const books: Book[] = [
  {
    slug: "les-rues-de-casablanca",
    title: "Les rues de Casablanca",
    authorSlug: "amina-bennani",
    authorName: "Amina Bennani",
    year: 2021,
    category: "Roman",
    summary:
      "Un roman sur la memoire urbaine et les histoires cachees d'un quartier ancien.",
    description:
      "Ce livre suit plusieurs personnages dont les trajectoires se croisent dans Casablanca. Il parle de transmission, de patrimoine et de changements sociaux.",
    isbn: "978-9920-1001-11",
    isNew: false,
  },
  {
    slug: "voyage-dans-les-sciences-arabes",
    title: "Voyage dans les sciences arabes",
    authorSlug: "youssef-el-mansouri",
    authorName: "Youssef El Mansouri",
    year: 2023,
    category: "Histoire",
    summary:
      "Une introduction claire aux contributions scientifiques du monde arabe.",
    description:
      "L'ouvrage presente plusieurs savants, leurs methodes et leur impact sur l'histoire des mathematiques, de l'astronomie et de la medecine.",
    isbn: "978-9920-1001-22",
    isNew: true,
  },
  {
    slug: "comprendre-nextjs-simplement",
    title: "Comprendre Next.js simplement",
    authorSlug: "salma-idadi",
    authorName: "Salma Idadi",
    year: 2024,
    category: "Informatique",
    summary:
      "Un guide accessible pour debuter avec App Router, pages et composants.",
    description:
      "Ce livre explique pas a pas les bases de Next.js, avec des exemples concrets sur le routage, les layouts, les composants client et serveur.",
    isbn: "978-9920-1001-33",
    isNew: true,
  },
  {
    slug: "initiation-a-l-architecture-web",
    title: "Initiation a l'architecture web",
    authorSlug: "salma-idadi",
    authorName: "Salma Idadi",
    year: 2022,
    category: "Informatique",
    summary:
      "Les fondations pour comprendre le fonctionnement d'une application web moderne.",
    description:
      "Le livre presente le role du client, du serveur, des API, du rendu et de l'organisation d'un projet web de maniere progressive.",
    isbn: "978-9920-1001-44",
    isNew: false,
  },
];
