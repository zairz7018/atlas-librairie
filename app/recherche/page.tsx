import { SearchClient } from "@/components/SearchClient";

// Cette page sert surtout de conteneur.
// La logique interactive se trouve dans SearchClient, qui est un Client Component.
// On garde la page elle-meme simple pour bien separer les responsabilites.
export const metadata = {
  title: "Recherche",
  description: "Recherche de livres cote client avec un composant interactif.",
};

export default function RecherchePage() {
  return (
    <section className="stack-lg">
      <div className="section-heading">
        <p className="eyebrow">CSR avec Client Component</p>
        <h1>Recherche de livres</h1>
        <p>
          Tape un mot-cle pour lancer une recherche via la route API{" "}
          <code>/api/search</code>.
        </p>
      </div>

      <SearchClient />
    </section>
  );
}
