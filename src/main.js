// Le point d'entrée de l'application : il relie les données (api, metier) et l'affichage (ui).
// Chaque membre du groupe complète la partie de sa user story.
// Conseil : faites un « git pull » avant de modifier ce fichier, pour limiter les conflits.

import "./style.css";

// Décommentez les imports au fur et à mesure des user stories :
// Vérification US-03
import { API, obtenirJSON } from "./api/client.js";

obtenirJSON(`${API}/plats`)
  .then((plats) => console.log("Carte :", plats))
  .catch((erreur) => console.error("Erreur :", erreur));
// import { API, obtenirJSON, envoyerJSON, ErreurHttp } from "./api/client.js";
// import { listerCategories, filtrerParCategorie, trierPlats } from "./metier/carte.js";
// import { creerPanier } from "./metier/panier.js";
// import { sauvegarderPanier, chargerPanier } from "./metier/stockage.js";
// import * as uiCarte from "./ui/carte.js";
// import * as uiPanier from "./ui/panier.js";

// ---------------------------------------------------------------------------
// L'état de l'application
// ---------------------------------------------------------------------------
// let plats = [];              // la carte complète, telle que reçue du serveur
// let stocks = new Map();      // id → quantité (US-08)
// const panier = creerPanier(); // US-11 ; US-13 : creerPanier(chargerPanier())

// ---------------------------------------------------------------------------
// US-04 et US-05 : charger la carte
// Le point d'entrée de l'application : il relie les données (api, metier) et l'affichage (ui).
import "./style.css";
import {
  afficherChargement,
  afficherErreur,
  afficherPlats,
  effacerEtat,
  zoneEtat,
} from "./ui/carte.js";

let plats = [];

async function chargerCarte() {
  afficherChargement();

  try {
    plats = await obtenirJSON(`${API}/plats`);
    afficherPlats(plats);
  } catch (erreur) {
    const message =
      erreur?.message ?? "Impossible de charger la carte pour le moment.";
    afficherErreur(message, chargerCarte);
  } finally {
    if (zoneEtat.textContent.startsWith("Chargement")) {
      effacerEtat();
    }
  }
}

chargerCarte();
// ---------------------------------------------------------------------------
// async function chargerCarte() {
//   afficher « Chargement… »
//   try {
//     plats = await obtenirJSON(`${API}/plats`);
//     afficher les plats            (US-06 : remplir aussi la liste des catégories)
//     chargerStocks();              (US-08 : sans await, la carte s'affiche tout de suite)
//   } catch (erreur) {
//     afficher l'erreur avec un bouton « Réessayer » qui rappelle chargerCarte
//   } finally {
//     …
//   }
// }

// ---------------------------------------------------------------------------
// US-06 et US-07 : réafficher selon le filtre et le tri choisis
// ---------------------------------------------------------------------------
// function rafraichirCarte() {
//   const categorie = uiCarte.selectCategorie.value;
//   const critere = uiCarte.selectTri.value;
//   …filtrer, puis trier, puis afficher
// }
// uiCarte.selectCategorie.addEventListener("change", rafraichirCarte);
// uiCarte.selectTri.addEventListener("change", rafraichirCarte);

// ---------------------------------------------------------------------------
// US-08 : charger les stocks de tous les plats en même temps
// ---------------------------------------------------------------------------
// async function chargerStocks() {
//   const resultats = await Promise.allSettled(plats.map((p) => obtenirJSON(`${API}/stock/${p.id}`)));
//   …remplir stocks avec les résultats "fulfilled", puis rafraichirCarte()
// }

// ---------------------------------------------------------------------------
// US-09 et US-10 : la recherche
// ---------------------------------------------------------------------------
// let controleur = null;
// uiCarte.champRecherche.addEventListener("input", async () => { … });

// ---------------------------------------------------------------------------
// US-11 : le bouton « Ajouter » de chaque plat
//   Un seul écouteur sur la liste (délégation) : on retrouve le bouton cliqué avec
//   evenement.target.closest("button[data-id]")
// ---------------------------------------------------------------------------
// uiCarte.liste.addEventListener("click", (evenement) => { … });

// ---------------------------------------------------------------------------
// US-12 : les boutons + / − / ✕ du panier (délégation, avec data-action)
// US-13 : sauvegarder après chaque changement
// ---------------------------------------------------------------------------
// function rafraichirPanier() { … }
// uiPanier.listeLignes.addEventListener("click", (evenement) => { … });

// ---------------------------------------------------------------------------
// US-14 et US-15 : envoyer la commande
// ---------------------------------------------------------------------------
// uiPanier.formulaire.addEventListener("submit", async (evenement) => {
//   evenement.preventDefault();
//   …
// });

// ---------------------------------------------------------------------------
// Démarrage
// ---------------------------------------------------------------------------
// chargerCarte();
// rafraichirPanier();