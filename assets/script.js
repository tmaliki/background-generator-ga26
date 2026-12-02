// Les objets globaux
console.log(window); // le super objet JS
// console.log(window.document);
console.log(document); // l'objet représentant le document HTML

// Sélection de l'element body par son nom
let elementBody = document.querySelector("body");
console.log(elementBody);

// Sélection du 1er l'element input par son id
let firstElementInput = document.getElementById("firstColor");
console.log(firstElementInput);

// Sélection du 2ème l'element input par son id
let secondElementInput = document.querySelector("#secondColor");
console.log(secondElementInput);

// Phase d'événement

// Evenement du premier input avec une fonction flèchée
firstElementInput.addEventListener("input", (evt) => {
    // console.log(evt);

    elementBody.style = `background: linear-gradient(to right, ${firstElementInput.value}, ${secondElementInput.value})`;

    document.querySelector("p").innerText = elementBody.style.background;
})

// Evenement du deuxième input avec une fonction  anonyme
secondElementInput.addEventListener("input", function(evt) {
    // console.log("Bonjour tout le monde");

    elementBody.style = `background: linear-gradient(to right, ${firstElementInput.value}, ${secondElementInput.value})`;

    document.querySelector("p").innerText = elementBody.style.background;
})
