// Le panier du client.
// Règle : ce fichier ne touche PAS au DOM.

// ---------------------------------------------------------------------------
// US-11 : creerPanier(lignesInitiales = [])
//   Une fabrique à closure : le contenu du panier est une variable privée,
//   inaccessible depuis l'extérieur.
//
//   Le contenu est une Map : id du plat → { id, nom, prix, quantite }
//   (lignesInitiales servira à l'US-13 pour reprendre un panier sauvegardé).
//
//   Elle renvoie un objet avec les méthodes :
//     ajouter(plat)               ajoute le plat, ou augmente sa quantité de 1 s'il y est déjà  (US-11)
//     lignes()                    renvoie un TABLEAU (copie) des lignes : [...contenu.values()]   (US-11)
//     changerQuantite(id, ecart)  ajoute ecart (+1 ou -1) ; à 0, la ligne est supprimée        (US-12)
//     retirer(id)                 supprime la ligne                                            (US-12)
//     total()                     somme des prix × quantités, avec reduce                      (US-12)
//     nombreArticles()            somme des quantités                                          (US-12)
//     vider()                     vide le panier                                               (US-14)
//
//   Immutabilité : ne modifiez pas un objet ligne existant ; remplacez-le par une copie :
//     contenu.set(id, { ...ligne, quantite: ligne.quantite + 1 });
//
export function creerPanier(lignesInitiales = []) {
  const contenu = new Map(lignesInitiales.map((ligne) => [ligne.id, ligne]));

  return {
    ajouter(plat) {
      const { id, nom, prix } = plat;
      const ligne = contenu.get(id);

      if (ligne) {
        contenu.set(id, {
          ...ligne,
          quantite: ligne.quantite + 1,
        });
      } else {
        contenu.set(id, { id, nom, prix, quantite: 1 });
      }
    },

    lignes() {
      return [...contenu.values()];
    },
    changerQuantite(id, ecart) {
      const ligne = contenu.get(id);

      if (!ligne) return;

      const nouvelleQuantite = ligne.quantite + ecart;

      if (nouvelleQuantite <= 0) {
        contenu.delete(id);
      } else {
        contenu.set(id, {
          ...ligne,
          quantite: nouvelleQuantite,
        });
      }
    },

    retirer(id) {
      contenu.delete(id);
    },

        vider() {
      contenu.clear();
    },

    total() {
      return [...contenu.values()].reduce(
        (somme, ligne) => somme + ligne.prix * ligne.quantite,
        0,
      );
    },

    nombreArticles() {
      return [...contenu.values()].reduce(
        (somme, ligne) => somme + ligne.quantite,
        0,
      );
    },
  };
}
