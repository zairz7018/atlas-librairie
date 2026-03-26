import { getDashboardStats } from "@/lib/dashboard";

// Cette option force un rendu dynamique serveur.
// A chaque requete, Next.js recalculera la page sur le serveur.
// C'est utile pour des informations qui changent souvent.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tableau de bord",
  description: "Donnees simulees avec rendu dynamique serveur.",
};

export default async function TableauDeBordPage() {
  const stats = await getDashboardStats();

  return (
    <section className="stack-lg">
      <div className="section-heading">
        <p className="eyebrow">Rendu dynamique serveur</p>
        <h1>Tableau de bord</h1>
        <p>
          Cette page est generee a chaque requete pour simuler des statistiques
          qui evoluent regulierement.
        </p>
      </div>

      <div className="grid grid-3">
        <article className="info-card">
          <h2>{stats.visitsToday}</h2>
          <p>Visites aujourd&apos;hui</p>
        </article>
        <article className="info-card">
          <h2>{stats.borrowRequests}</h2>
          <p>Demandes de pret</p>
        </article>
        <article className="info-card">
          <h2>{stats.newMessages}</h2>
          <p>Nouveaux messages</p>
        </article>
      </div>

      <section className="panel">
        <h2>Pourquoi cette strategie ?</h2>
        <p>
          Un tableau de bord affiche souvent des chiffres actualises. Le rendu
          dynamique serveur est donc le plus simple a justifier ici.
        </p>
        <p className="detail-meta">
          Heure du serveur : {stats.generatedAt}
        </p>
      </section>
    </section>
  );
}
