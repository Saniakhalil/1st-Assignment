
// Select HTML elements
var loading = document.getElementById("loading");
var error = document.getElementById("error");
var productList = document.getElementById("product-list");

// Fetch products from JSON file
fetch("product.json")

    .then(function(response) {

        // Check if file exists
        if (!response.ok) {
            throw new Error("Products file not found!");
        }

        // Convert response into JSON
        return response.json();

    })

    .then(function(products) {

        // Hide loading message
        loading.style.display = "none";

        // Display products
        products.forEach(function(product) {

            var card = document.createElement("article");

            card.className = "product-card";

           card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">

    <h3>${product.name}</h3>

    <div class="quantity">
        <button type="button" onclick="minus(this)">-</button>

        <span class="totalproducts">1</span>

        <button type="button" onclick="add(this)">+</button>
    </div>

    <p>Price: €${product.price.toFixed(2)} / ${product.unit}</p>

    <button type="button" onclick="addtocart(this)">
        Add to Cart
    </button>
`;

            productList.appendChild(card);

        });

    })

    .catch(function(err) {

        // Hide loading message
        loading.style.display = "none";

        // Show error message
        error.innerText = "Error loading products: " + err.message;

    });
