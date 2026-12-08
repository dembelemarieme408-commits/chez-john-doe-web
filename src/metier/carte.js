// Les traitements sur la carte.
// Règle : ce fichier ne touche PAS au DOM (pas de document.…).
// Ses fonctions reçoivent des données et renvoient des données, sans modifier ce qu'elles reçoivent.

// Formate un prix : 3500 → "3 500 FCFA". (Fournie.)
export function formaterPrix(prix) {
  return `${prix.toLocaleString("fr-FR")} FCFA`;
}

// ---------------------------------------------------------------------------
// US-06 : listerCategories(plats)
//   Renvoie le tableau des catégories, sans doublon : ["plat", "entree", "boisson", "dessert"].
//   Utilisez un Set.
//
// export function listerCategories(plats) { … }

// US-06 : filtrerParCategorie(plats, categorie)
//   Renvoie tous les plats si categorie vaut "toutes", sinon seulement ceux de cette catégorie.
//   Utilisez filter.
//
// export function filtrerParCategorie(plats, categorie) { … }

// ---------------------------------------------------------------------------
// US-07 : trierPlats(plats, critere)
//   critere vaut "prix-croissant", "prix-decroissant", "nom" ou "" (pas de tri).
//   Renvoie un NOUVEAU tableau : copiez avant de trier ([...plats] ou toSorted).
//   Pour les noms : a.nom.localeCompare(b.nom).
//
// export function trierPlats(plats, critere) { … }
