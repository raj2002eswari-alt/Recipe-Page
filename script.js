let recipeObj = {
    title: "Tomato Pasta",
    imgSrc: "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/recipe-img.png",
    ingredients: ["Pasta", "Oil", "Onions", "Salt", "Tomato Pasta Sauce", "Cheese"]
};

// title//
let recipeTitleEl = document.getElementById("recipeTitle");
recipeTitleEl.textContent = recipeObj.title;


// image // 
let imgEl = document.getElementById("img");
imgEl.setAttribute("src", recipeObj.imgSrc);
imgEl.classList.add("image-info");

let imgContainer = document.querySelector(".col-12.col-md-6");
imgContainer.appendChild(imgEl);

// ingredients list dynamically //
let ingredientListContainer = document.getElementById("ingredientListContainer");

for (let ingredients of recipeObj.ingredients) {
    let ingredientElement = document.createElement("li");
    ingredientElement.textContent = ingredients;
    ingredientElement.classList.add("ingredient");
    ingredientListContainer.appendChild(ingredientElement);
}