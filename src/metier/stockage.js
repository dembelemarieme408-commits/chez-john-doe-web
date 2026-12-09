// La sauvegarde du panier dans le navigateur (localStorage).

const CLE = "chez-john-doe-panier";

export function sauvegarderPanier(lignes) {
  localStorage.setItem(CLE, JSON.stringify(lignes));
}

export function chargerPanier() {
  try {
    const brut = localStorage.getItem(CLE);
    if (brut === null) return [];
    const donnees = JSON.parse(brut);
    return Array.isArray(donnees) ? donnees : [];
  } catch {
    return [];
  }
}



// ---------------------------------------------------------------------------
// US-13 : sauvegarderPanier(lignes)
//   Enregistre le tableau des lignes : localStorage.setItem(CLE, JSON.stringify(lignes)).
//
// export function sauvegarderPanier(lignes) { … }

// US-13 : chargerPanier()
//   Relit les lignes enregistrées et les renvoie.
//   S'il n'y a rien, ou si le contenu est illisible (JSON.parse lève une erreur),
//   renvoie un tableau vide : utilisez try / catch et ??.
//
// export function chargerPanier() { … }

// (Cette ligne évite l'avertissement « CLE est inutilisée » tant que l'US-13 n'est pas faite :
//  supprimez-la quand vous écrivez les fonctions.)
export { CLE };
