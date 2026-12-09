// Le point d'entrée de l'application : il relie les données (api, metier) et l'affichage (ui).
// Chaque membre du groupe complète la partie de sa user story.
// Conseil : faites un « git pull » avant de modifier ce fichier, pour limiter les conflits.

import "./style.css";

// Décommentez les imports au fur et à mesure des user stories :
import { API, obtenirJSON } from "./api/client.js";
import { envoyerJSON } from "./api/client.js";
import { listerCategories, filtrerParCategorie } from "./metier/carte.js";
import { trierPlats } from "./metier/carte.js";
import { creerPanier } from "./metier/panier.js";
import { sauvegarderPanier, chargerPanier } from "./metier/stockage.js";
import {
  afficherChargement,
  afficherErreur,
  afficherPlats,
  effacerEtat,
  remplirCategories,
  selectCategorie,
  selectTri,
  champRecherche,
  liste,
  zoneEtat,
} from "./ui/carte.js";
// import * as uiCarte from "./ui/carte.js";
import * as uiPanier from "./ui/panier.js";

// ---------------------------------------------------------------------------
// L'état de l'application
// ---------------------------------------------------------------------------
let plats = []; // la carte complète, telle que reçue du serveur
const stocks = new Map(); // id → quantité (US-08)
const panier = creerPanier(chargerPanier()); // US-11 ; US-13

// ---------------------------------------------------------------------------
// US-04 et US-05 : charger la carte
// ---------------------------------------------------------------------------
async function chargerCarte() {
  afficherChargement();

  try {
    plats = await obtenirJSON(`${API}/plats`);
    remplirCategories(listerCategories(plats));
    afficherPlats(plats);
    chargerStocks();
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
// US-06 et US-07 : réafficher selon le filtre et le tri choisis
// ---------------------------------------------------------------------------
function rafraichirCarte() {
  const categorie = selectCategorie.value;
  const critere = selectTri.value;
  const platsFiltres = filtrerParCategorie(plats, categorie);
  const platsTries = trierPlats(platsFiltres, critere);
  afficherPlats(platsTries, stocks);
}

selectCategorie.addEventListener("change", rafraichirCarte);
selectTri.addEventListener("change", rafraichirCarte);

// ---------------------------------------------------------------------------
// US-08 : charger les stocks de tous les plats en même temps
// ---------------------------------------------------------------------------
async function chargerStocks() {
  const resultats = await Promise.allSettled(
    plats.map((p) => obtenirJSON(`${API}/stock/${p.id}`)),
  );

  for (const [index, resultat] of resultats.entries()) {
    if (resultat.status === "fulfilled") {
      const { platId, quantite } = resultat.value;
      stocks.set(platId, quantite);
    } else {
      stocks.set(plats[index].id, undefined);
    }
  }

  rafraichirCarte();
}

// ---------------------------------------------------------------------------
// US-09 et US-10 : la recherche
// ---------------------------------------------------------------------------
let controleur = null;
champRecherche.addEventListener("input", async () => {
  const texte = champRecherche.value.trim();
  if (controleur) {
    controleur.abort();
  }

  if (texte.length < 2) {
    rafraichirCarte();
    return;
  }

  controleur = new AbortController();

  try {
    const { resultats } = await obtenirJSON(
      `${API}/recherche?q=${encodeURIComponent(texte)}`,
      { signal: controleur.signal },
    );

    const ids = new Set(resultats.map((p) => p.id));
    const platsTrouves = plats.filter((p) => ids.has(p.id));

    afficherPlats(platsTrouves, stocks);
  } catch (erreur) {
    if (erreur.name !== "AbortError") {
      afficherErreur(erreur.message);
    }
  }
});

// ---------------------------------------------------------------------------
// US-11 : le bouton « Ajouter » de chaque plat
//   Un seul écouteur sur la liste (délégation) : on retrouve le bouton cliqué avec
//   evenement.target.closest("button[data-id]")
// ---------------------------------------------------------------------------
liste.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-id]");

  if (!bouton) return;

  const id = bouton.dataset.id;
  const plat = plats.find((p) => p.id === id);

  if (plat) {
    panier.ajouter(plat);
    rafraichirPanier();
  }
});

// ---------------------------------------------------------------------------
// US-12 : les boutons + / − / ✕ du panier (délégation, avec data-action)
// US-13 : sauvegarder après chaque changement
// ---------------------------------------------------------------------------
function rafraichirPanier() {
   sauvegarderPanier(panier.lignes());
  uiPanier.afficherPanier(
    panier.lignes(),
    panier.total(),
    panier.nombreArticles(),
  );
}
uiPanier.listeLignes.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-action]");

  if (!bouton) return;

  const { id, action } = bouton.dataset;

  if (action === "plus") {
    panier.changerQuantite(id, 1);
  } else if (action === "moins") {
    panier.changerQuantite(id, -1);
  } else if (action === "supprimer") {
    panier.retirer(id);
  }

  rafraichirPanier();
});



// ---------------------------------------------------------------------------
// US-14 et US-15 : envoyer la commande et afficher les erreurs
// ---------------------------------------------------------------------------

// Création d'une zone pour afficher les messages
const zoneErreursCommande = document.createElement("div");
zoneErreursCommande.setAttribute("role", "alert");
zoneErreursCommande.setAttribute("aria-live", "polite");

uiPanier.formulaire.insertAdjacentElement(
  "afterend",
  zoneErreursCommande,
);

uiPanier.formulaire.addEventListener("submit", async (evenement) => {
  evenement.preventDefault();

  // Récupérer le nom du client
  const client = new FormData(uiPanier.formulaire)
    .get("client")
    ?.trim();

  // Récupérer les lignes du panier
  const lignes = panier.lignes().map(({ id, quantite }) => ({
    platId: id,
    quantite,
  }));

  // Récupérer le bouton Commander
  const bouton = uiPanier.formulaire.querySelector(
    'button[type="submit"]',
  );

  // Effacer les anciennes erreurs
  zoneErreursCommande.replaceChildren();

  // Désactiver le bouton pendant l'envoi
  bouton.disabled = true;

  try {
    // Envoyer la commande au serveur
    const commande = await envoyerJSON(`${API}/commandes`, {
      client,
      lignes,
    });

    // Afficher le succès
    const message = document.createElement("p");
    message.textContent = `Commande n° ${commande.id} enregistrée`;

    zoneErreursCommande.append(message);

    // Vider le panier
    panier.vider();
    rafraichirPanier();

  } catch (erreur) {

    // CAS 1 : le serveur répond avec une erreur 400
    if (erreur.statut === 400) {

      const listeErreurs = document.createElement("ul");

      erreur.details.forEach((detail) => {
        const element = document.createElement("li");
        element.textContent = detail;
        listeErreurs.append(element);
      });

      zoneErreursCommande.append(listeErreurs);

    } else {

      // CAS 2 : erreur réseau ou autre erreur HTTP
      const message = document.createElement("p");

      message.textContent =
        "Le restaurant ne répond pas, réessayez plus tard.";

      zoneErreursCommande.append(message);
    }

  } finally {

    // Toujours réactiver le bouton
    bouton.disabled = false;
  }
});

// Afficher le panier au démarrage
rafraichirPanier();
