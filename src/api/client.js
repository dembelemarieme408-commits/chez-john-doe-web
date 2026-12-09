// Les appels au serveur d'entraînement.
// Toutes les requêtes de l'application passent par ce fichier.

// L'adresse de l'API. Grâce au proxy de Vite (US-03), "/api" suffit.
// US-16 : remplacer par import.meta.env.VITE_API_URL ?? "/api"
export const API = import.meta.env.VITE_API_URL ?? "/api";

// Une erreur HTTP (404, 400, 500…) : on garde le statut et les détails envoyés par le serveur.
// (Fournie : c'est celle du sous-module 2.)
export class ErreurHttp extends Error {
  constructor(statut, message, details = []) {
    super(message);
    this.name = "ErreurHttp";
    this.statut = statut;
    this.details = details;
  }
}

// ---------------------------------------------------------------------------
// US-03 : obtenirJSON(url, options)
//   - appelle fetch(url, options) ;
//   - si la réponse n'est pas « ok », lève une ErreurHttp
//     (statut = reponse.status, message = corps.erreur, details = corps.details) ;
//   - sinon renvoie le JSON de la réponse.
//   Rappel (séance 3) : fetch ne lève PAS d'erreur sur un 404 ou un 500 !
//
 export async function obtenirJSON(url, options = {}) {
  const reponse = await fetch(url, options);

  if (!reponse.ok) {
    const corps = await reponse.json().catch(() => null);
    
    throw new ErreurHttp(
      reponse.status,
      corps?.erreur ?? `Erreur ${reponse.status}`,
      corps?.details ?? [],
    );
  }

  return reponse.json();
}

// ---------------------------------------------------------------------------
// US-14 : envoyerJSON(url, donnees, options)
//   - envoie donnees en POST, au format JSON ;
//   - réutilise obtenirJSON pour la gestion des erreurs.
// ---------------------------------------------------------------------------
export function envoyerJSON(url, donnees, options = {}) {
  return obtenirJSON(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(donnees),
    ...options,
  });
}
