// L'affichage de la carte : ce fichier construit le HTML des plats.
import { formaterPrix } from "../metier/carte.js";
// Les éléments de la page (voir index.html). (Fournis.)
export const liste = document.querySelector("#liste-plats");
export const zoneEtat = document.querySelector("#etat-carte");
export const champRecherche = document.querySelector("#recherche");
export const selectCategorie = document.querySelector("#filtre-categorie");
export const selectTri = document.querySelector("#tri");

// ---------------------------------------------------------------------------
// US-04 : afficherPlats(plats, stocks = new Map())
export function afficherPlats(plats, stocks = new Map()) {
  liste.innerHTML = "";

  if (!plats || plats.length === 0) {
    const itemVide = document.createElement("li");
    itemVide.className = "plat plat--vide";
    itemVide.textContent = "Aucun plat trouvé";
    liste.append(itemVide);
    return;
  }

  for (const plat of plats) {
    const { id, nom, categorie, prix } = plat;

    const li = document.createElement("li");
    li.className = "plat";

    const h3 = document.createElement("h3");
    h3.className = "plat__nom";
    h3.textContent = nom;

    const spanCategorie = document.createElement("span");
    spanCategorie.className = "plat__categorie";
    spanCategorie.textContent = categorie;

    const spanPrix = document.createElement("span");
    spanPrix.className = "plat__prix";
    spanPrix.textContent = formaterPrix(prix);

    const spanStock = document.createElement("span");
    spanStock.className = "plat__stock";

    const quantite = stocks.get(id);

    if (quantite === 0) {
      spanStock.textContent = "Épuisé";
      li.classList.add("plat--epuise");
    } else if (!stocks.has(id)) {
      spanStock.textContent = "";
    } else if (quantite === undefined) {
      spanStock.textContent = "Stock inconnu";
    } else {
      spanStock.textContent = `${quantite} disponibles`;
    }

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.dataset.id = id;
    bouton.textContent = "Ajouter";
    bouton.disabled = quantite === 0;

    li.append(h3, spanCategorie, spanPrix, spanStock, bouton);
    liste.append(li);
  }
}
//
//     <li class="plat">
//       <h3 class="plat__nom">Garba</h3>
//       <span class="plat__categorie">plat</span>
//       <span class="plat__prix">1 000 FCFA</span>
//       <span class="plat__stock">…</span>                          (US-08)
//       <button data-id="P01">Ajouter</button>                     (US-11)
//     </li>
//
//   - Lisez chaque plat par destructuration : const { id, nom, categorie, prix } = plat;
//   - Utilisez formaterPrix (metier/carte.js).
//   - Si plats est vide : affichez « Aucun plat trouvé » (US-09).
//
//   US-08 : stocks est une Map id → quantite (ou undefined si le stock n'a pas pu être chargé).
//     quantite === 0     → texte « Épuisé », classe "plat--epuise" sur le <li>, bouton disabled
//     quantite inconnue  → texte « Stock inconnu »   (pensez à ??)
//     sinon              → texte « 12 disponibles »
//
// export function afficherPlats(plats, stocks = new Map()) { … }

// ---------------------------------------------------------------------------
// US-05 : afficherChargement() / afficherErreur(message, reessayer) / effacerEtat()

export function afficherChargement() {
  effacerEtat();
  zoneEtat.textContent = "Chargement…";
}

export function afficherErreur(message, reessayer) {
  effacerEtat();
  zoneEtat.classList.add("etat--erreur");

  const texte = document.createElement("p");
  texte.textContent = message;

  const boutonReessayer = document.createElement("button");
  boutonReessayer.type = "button";
  boutonReessayer.textContent = "Réessayer";
  boutonReessayer.addEventListener("click", () => {
    if (typeof reessayer === "function") {
      reessayer();
    }
  });

  zoneEtat.append(texte, boutonReessayer);
}

export function effacerEtat() {
  zoneEtat.textContent = "";
  zoneEtat.classList.remove("etat--erreur");
}

// ---------------------------------------------------------------------------
// US-06 : remplirCategories(categories)

export function remplirCategories(categories) {
  if (!selectCategorie) return;

  selectCategorie.innerHTML =
    '<option value="toutes">Toutes les catégories</option>';

  for (const categorie of categories) {
    const option = document.createElement("option");
    option.value = categorie;
    option.textContent = categorie;
    selectCategorie.append(option);
  }
}
