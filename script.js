const folderName = "smartphones";
let products;
const listedeCarte = document.querySelector("#productsContainer");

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

<<<<<<< HEAD
  const heartRegular = document.createElement("i");
  heartRegular.classList.add("fa-regular", "fa-heart");
  heartRegular.setAttribute("aria-hidden", "true");
=======
const heartRegular = document.createElement("i");
heartRegular.classList.add("fa-regular", "fa-heart");
heartRegular.setAttribute("aria-hidden", "true");
>>>>>>> f06e48716d017a18756bf24b031bdd104ededa94

  const heartSolid = document.createElement("i");
  heartSolid.classList.add("fa-solid", "fa-heart", "hidden");
  heartSolid.setAttribute("aria-hidden", "true");

<<<<<<< HEAD

  favoriteButton.appendChild(heartRegular);
  favoriteButton.appendChild(heartSolid);


  favoriteButtonWrapper.appendChild(favoriteButton);
  favoriteButton.addEventListener("click", () => {
    card.classList.toggle("is-favorite");
  });

  imageContainer.appendChild(favoriteButtonWrapper);
  imageContainer.appendChild(favoriteButtonWrapper);

=======
favoriteButton.appendChild(heartRegular);
favoriteButton.appendChild(heartSolid);

favoriteButtonWrapper.appendChild(favoriteButton);
imageContainer.appendChild(favoriteButtonWrapper);
  
>>>>>>> f06e48716d017a18756bf24b031bdd104ededa94
  const image = document.createElement("img");
  image.src = product.thumbnail;
  image.alt = product.title;

  const infoContainer = document.createElement("div");
  infoContainer.classList.add("product-info");

  const title = document.createElement("h3");
  title.textContent = product.title

  const marque = document.createElement("p");
  marque.classList.add("product-brand");
  marque.textContent = product.brand;

  const description = document.createElement("p");
  description.classList.add("product-description");
  description.textContent = product.description;

  const note = document.createElement("div");
  note.classList.add("product-note", "flex", "align-center", "space-between");

  const rating = document.createElement("span");
  rating.classList.add("product-rating");

  const star = document.createElement("i");
  star.classList.add("fa-solid", "fa-star");

  rating.appendChild(star);
  rating.append(`${product.rating}`);

  const stock = document.createElement("span");
  stock.classList.add("product-stock");
  stock.textContent = `${product.stock} en stock`;

  const price = document.createElement("p");
  price.classList.add("product-price");
  price.textContent = `${product.price.toFixed(2).replace(".", ",")} € `



  note.appendChild(rating);
  note.appendChild(stock);

  imageContainer.appendChild(image);
  infoContainer.appendChild(marque);
  infoContainer.appendChild(title);
  infoContainer.appendChild(description);
  infoContainer.appendChild(note);
  infoContainer.appendChild(price);



  card.appendChild(imageContainer);
  card.appendChild(infoContainer);



  return card;
}

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  products = data.products;

  products.forEach((product) => {
    const card = createProductCard(product);
    listedeCarte.appendChild(card);
  });

})