"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SearchResult = {
  slug: string;
  title: string;
  authorName: string;
  summary: string;
};

// "use client" indique que ce composant est execute dans le navigateur.
// On en a besoin ici car useState et useEffect sont des hooks React cote client.
// C'est donc le bon endroit pour l'interactivite de la recherche.
export function SearchClient() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (trimmedQuery === "") {
      setResults([]);
      setIsLoading(false);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsLoading(true);

      try {
        const response = await fetch(
          `/api/search?query=${encodeURIComponent(trimmedQuery)}`,
        );
        const data = await response.json();
        setResults(data.results);
      } catch (error) {
        console.error("Erreur pendant la recherche :", error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    // On annule le timer si l'utilisateur continue a taper.
    // C'est une petite forme de debounce tres simple a expliquer.
    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <section className="search-card">
      <label htmlFor="search-input">
        Recherche par titre, categorie ou auteur
      </label>
      <input
        id="search-input"
        type="text"
        className="search-input"
        placeholder="Exemple : architecture"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {query.trim() === "" ? (
        <p className="muted">
          Saisis un mot-cle pour lancer une recherche cote client.
        </p>
      ) : null}

      {isLoading ? <p className="muted">Recherche en cours...</p> : null}

      {!isLoading && query.trim() !== "" && (
        <div className="search-results">
          {results.length > 0 ? (
            results.map((book) => (
              <article key={book.slug} className="result-item">
                <h2>{book.title}</h2>
                <p className="card-meta">{book.authorName}</p>
                <p>{book.summary}</p>
                <Link href={`/livres/${book.slug}`} className="card-link">
                  Ouvrir la fiche
                </Link>
              </article>
            ))
          ) : (
            <p className="muted">Aucun resultat pour cette recherche.</p>
          )}
        </div>
      )}
    </section>
  );
}
