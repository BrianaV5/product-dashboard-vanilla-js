"use strict";

const apiURL = "https://www.course-api.com/javascript-store-products"

function handleError(error) {
    console.log("An error occurred: "+ error.message);
}
function fetchProductsThen() {
    fetch(apiURL)
    .then(function(response) {
        return response.json();
    })
    .then(function(products){
        products.forEach(function(product) {
            console.log(product.fields.name);
        });
    })
    .catch(function(error){
        console.log(error);
    });

}

    async function fetchProductsAsync() {
        try {
            const response = await fetch(apiURL);
            const products = await response.json();
            displayProducts(products);
        }
        catch(error) {
            handleError(error);
        }
    }
    function displayProducts(products) {
        const productContainer = document.getElementById("product-container");
        for (let i = 0; i < 5; i++) {
            const product = products[i];
            const card = document.createElement("div");
            card.className = "product-card";
            const name = document.createElement("h2");
            name.innerText = product.fields.name;
            const image = document.createElement("img");
            image.src = product.fields.image[0].url;
            image.alt = product.fields.name;

            const price = document.createElement("p");
            price.innerText = "$" + (product.fields.price / 100);

            card.appendChild(image);
            card.appendChild(name);
            card.appendChild(price);

            productContainer.appendChild(card);
        }
    }
    
    fetchProductsThen();
    fetchProductsAsync();
