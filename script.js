const folderName = "smartphones";
let products;
const cardList = document.querySelector("#productsContainer");

 function createProductCard(product) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const imageContainer = document.createElement("div");
  imageContainer.classList.add("product-image");

  const favoriteButtonWrapper = document.createElement("div");
favoriteButtonWrapper.classList.add("favorite-button-wrapper", "hidden");
imageContainer.appendChild(favoriteButtonWrapper);

const favoriteButton = document.createElement("button");
favoriteButton.classList.add("favorite-button");
favoriteButton.type = "button";
favoriteButton.setAttribute("aria-label", `Ajouter ${product.title} aux favoris`);

// On crée les deux icônes de coeur (vide et plein) pour le bouton favoris
const heartRegular = document.createElement("i");
heartRegular.classList.add("fa-regular", "fa-heart");
heartRegular.setAttribute("aria-hidden", "true");

const heartSolid = document.createElement("i");
heartSolid.classList.add("fa-solid", "fa-heart", "hidden");
heartSolid.setAttribute("aria-hidden", "true");

// On ajoute les icônes au bouton favoris
favoriteButton.appendChild(heartRegular);
favoriteButton.appendChild(heartSolid);

// On ajoute le bouton favoris à la carte produit
favoriteButtonWrapper.appendChild(favoriteButton);
imageContainer.appendChild(favoriteButtonWrapper);
  
  const image = document.createElement("img");
  image.src = product.thumbnail;
  image.alt = product.title;

  const infoContainer = document.createElement("div");
  infoContainer.classList.add("product-info");

  const title = document.createElement("h3");
  title.textContent = product.title;

  const description = document.createElement("p");
  description.classList.add("product-description");
  description.textContent = product.description;

  imageContainer.appendChild(image);
  infoContainer.appendChild(title);
  infoContainer.appendChild(description);
  card.appendChild(imageContainer);
  card.appendChild(infoContainer);

  return card;

}

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  products = data.products;

  products.forEach((product) => {
  const card = createProductCard(product);

  cardList.appendChild(card);
  
  });
});
 


  