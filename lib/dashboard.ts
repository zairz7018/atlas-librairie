import { dashboardBase } from "@/data/dashboard";

// Cette fonction simule des donnees qui peuvent varier dans le temps.
// Elle est appelee depuis une page en rendu dynamique serveur.
export async function getDashboardStats() {
  const minute = new Date().getMinutes();

  return {
    visitsToday: dashboardBase.visitsToday + minute,
    borrowRequests: dashboardBase.borrowRequests + (minute % 5),
    newMessages: dashboardBase.newMessages + (minute % 3),
    generatedAt: new Date().toLocaleString("fr-FR"),
  };
}
