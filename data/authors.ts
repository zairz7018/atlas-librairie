// Ce fichier centralise les donnees locales des auteurs.
// Les donnees locales sont pratiques pour un TP car elles evitent toute complexite externe.
export type Author = {
  slug: string;
  name: string;
  specialty: string;
  bio: string;
  featuredBook: string;
};

export const authors: Author[] = [
  {
    slug: "amina-bennani",
    name: "Amina Bennani",
    specialty: "Litterature maghrebine",
    bio: "Amina Bennani ecrit des romans centres sur la memoire, la ville et la transmission culturelle.",
    featuredBook: "Les rues de Casablanca",
  },
  {
    slug: "youssef-el-mansouri",
    name: "Youssef El Mansouri",
    specialty: "Histoire des sciences",
    bio: "Youssef El Mansouri vulgarise l'histoire des savants et des grandes decouvertes scientifiques.",
    featuredBook: "Voyage dans les sciences arabes",
  },
  {
    slug: "salma-idadi",
    name: "Salma Idadi",
    specialty: "Developpement web",
    bio: "Salma Idadi publie des ouvrages pedagogiques pour apprendre les bases du web moderne.",
    featuredBook: "Comprendre Next.js simplement",
  },
];
