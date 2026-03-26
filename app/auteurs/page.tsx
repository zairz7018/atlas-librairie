import { AuthorCard } from "@/components/AuthorCard";
import { getAllAuthors } from "@/lib/authors";

// Metadata simple demandee pour la page /auteurs.
export const metadata = {
  title: "Auteurs",
  description: "Liste des auteurs disponibles dans Atlas Librairie.",
};

// Strategie choisie pour /auteurs : rendu statique.
// Explication pedagogique :
// les auteurs proviennent de donnees locales, changent peu souvent
// et n'ont pas besoin d'interactivite immediate.
// Le rendu statique est donc la solution la plus simple et la plus pertinente.
export default function AuteursPage() {
  const allAuthors = getAllAuthors();

  return (
    <section className="stack-lg">
      <div className="section-heading">
        <p className="eyebrow">Rendu statique conseille</p>
        <h1>Nos auteurs</h1>
        <p>
          Cette page reste volontairement simple pour illustrer un affichage
          clair de cartes auteurs.
        </p>
      </div>

      <div className="grid grid-2">
        {allAuthors.map((author) => (
          <AuthorCard key={author.slug} author={author} />
        ))}
      </div>
    </section>
  );
}
