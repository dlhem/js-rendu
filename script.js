const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  products.forEach(product => {
  
  const produit = {
    image: "data/smartphones/media/iphone-5s/thumbnail.webp",
    nom:"Iphone 5s",
    description:"L’iPhone 5s est un smartphone classique, réputé pour son format compact et ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une expérience utilisateur fiable."
  };
  
  
  const proImage = document.createElement("img");
    proImage.src = product.image;
    proImage.alt = product.nom;

  const proTitle = document.createElement("h3");
    proTitle.textContent = product.nom



  });






});

