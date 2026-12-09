// Les traitements sur la carte.
// Règle : ce fichier ne touche PAS au DOM (pas de document.…).
// Ses fonctions reçoivent des données et renvoient des données, sans modifier ce qu'elles reçoivent.

// Formate un prix : 3500 → "3 500 FCFA". (Fournie.)
export function formaterPrix(prix) {
  return `${prix.toLocaleString("fr-FR")} FCFA`;
}

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// US-06 : listerCategories(plats)
export function listerCategories(plats) {
  return [...new Set(plats.map((plat) => plat.categorie).filter(Boolean))];
}

// US-06 : filtrerParCategorie(plats, categorie)
export function filtrerParCategorie(plats, categorie) {
  if (!categorie || categorie === "toutes") {
    return plats;
  }
  return plats.filter((plat) => plat.categorie === categorie);
}
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// US-07 : trierPlats(plats, critere)
//   critere vaut "prix-croissant", "prix-decroissant", "nom" ou "" (pas de tri).
//   Renvoie un NOUVEAU tableau : copiez avant de trier ([...plats] ou toSorted).
//   Pour les noms : a.nom.localeCompare(b.nom).
//
export function trierPlats(plats, critere) {
    const copie = [...plats];

    if (critere === "prix-croissant") {
        copie.sort((a, b) => a.prix - b.prix);
    } else if (critere === "prix-decroissant") {
        copie.sort((a, b) => b.prix - a.prix);
    } else if (critere === "nom") {
        copie.sort((a, b) => a.nom.localeCompare(b.nom));
    }

    return copie;
}
