// L'affichage du panier et de la commande.
import { formaterPrix } from "../metier/carte.js";

// Les éléments de la page (voir index.html). (Fournis.)
export const listeLignes = document.querySelector("#lignes-panier");
export const zoneTotal = document.querySelector("#total-panier");
export const compteur = document.querySelector("#compteur-panier");
export const formulaire = document.querySelector("#form-commande");
export const boutonCommander = document.querySelector("#bouton-commander");
export const zoneMessage = document.querySelector("#message-commande");

// ---------------------------------------------------------------------------
// US-12 : afficherPanier(lignes, total, nombreArticles)
//   - Vide listeLignes, puis ajoute un <li> par ligne, sur ce modèle :
//
//       <li class="ligne">
//         <span class="ligne__nom">Garba</span>
//         <button class="bouton-secondaire" data-action="moins" data-id="P01">−</button>
//         <span class="ligne__quantite">2</span>
//         <button class="bouton-secondaire" data-action="plus" data-id="P01">+</button>
//         <button class="bouton-secondaire" data-action="supprimer" data-id="P01">✕</button>
//       </li>
//
//   - Écrit le total dans zoneTotal (formaterPrix) et nombreArticles dans compteur.
//
export function afficherPanier(lignes, total, nombreArticles) {
    listeLignes.innerHTML = "";

    if (lignes.length === 0) {
        listeLignes.innerHTML = "<li>Votre panier est vide.</li>";
    }

    for (const ligne of lignes) {
        const { id, nom, quantite } = ligne;

        const li = document.createElement("li");
        li.className = "ligne";

        li.innerHTML = `
            <span class="ligne__nom">${nom}</span>
            <button type="button" class="bouton-secondaire" data-action="moins" data-id="${id}">−</button>
            <span class="ligne__quantite">${quantite}</span>
            <button type="button" class="bouton-secondaire" data-action="plus" data-id="${id}">+</button>
            <button type="button" class="bouton-secondaire" data-action="supprimer" data-id="${id}">×</button>
        `;

        listeLignes.append(li);
    }

    zoneTotal.textContent = formaterPrix(total);
    compteur.textContent = nombreArticles;
}

// ---------------------------------------------------------------------------
// US-14 et US-15 : afficherMessage(texte, type, details = [])
//   - type vaut "succes" ou "erreur" : ajoutez la classe "message--succes" ou "message--erreur" ;
//   - si details n'est pas vide, affichez-les dans une liste <ul> (US-15).
//
// export function afficherMessage(texte, type, details = []) { … }

export function afficherMessage(texte, type, details = []) {
  zoneMessage.innerHTML = "";
  zoneMessage.className = `message--${type}`;

  const paragraphe = document.createElement("p");
  paragraphe.textContent = texte;
  zoneMessage.append(paragraphe);

  if (details.length > 0) {
    const liste = document.createElement("ul");
    for (const detail of details) {
      const li = document.createElement("li");
      li.textContent = detail;
      liste.append(li);
    }
    zoneMessage.append(liste);
  }
}

export function effacerMessage() {
  zoneMessage.innerHTML = "";
  zoneMessage.className = "";
}