localStorage.removeItem("cart");
let allProducts = [];

async function loadProducts() {
    try {
        const response = await fetch("products.json");
        allProducts = await response.json();
        displayProducts(allProducts);
    } catch (error) {
        console.log("Error loading products:", error);
    }
}

function displayProducts(products) {
    const productGrid = document.querySelector(".product-grid");

    productGrid.innerHTML = "";

    products.forEach(product => {

        productGrid.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <p class="description">${product.description}</p>
            <p class="rating">${product.rating}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
        `;

    });
}

loadProducts();


const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const searchText = this.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchText)||

        product.category.toLowerCase().includes(searchText)||

        product.description.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);

});


const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

searchInput.addEventListener("keyup", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("change", applyFilters);

function applyFilters() {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value.toLowerCase();
    const selectedPrice = priceFilter.value;

    const filteredProducts = allProducts.filter(product => {

        const searchMatch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        const categoryMatch =
            selectedCategory === "all" ||
            product.category.toLowerCase() === selectedCategory;

        let priceMatch = true;
        if (selectedPrice === "0-500") {
            priceMatch = product.price <= 500;
        }
        else if (selectedPrice === "501-1000") {
            priceMatch = product.price >= 501 && product.price <= 1000;
        }
        else if (selectedPrice === "1001-2000") {
            priceMatch = product.price >= 1001 && product.price <= 2000;
        }
        else if (selectedPrice === "2001") {
            priceMatch = product.price > 2000;
        }
        return searchMatch && categoryMatch && priceMatch;
    });
    
    displayProducts(filteredProducts);
};


let cart=JSON.parse(localStorage.getItem("cart"))||[];
function addToCart(id) {
    console.log("ID received:", id);
    console.log("allProducts:", allProducts);

    const product = allProducts.find(product => product.id == id);

    console.log("Product found:", product);

    if (!product) {
        alert("Product not found!");
        return;
    }

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    document.querySelector(".cart").innerHTML =
    `<i class="fa-solid fa-cart-shopping"></i> Cart(${cart.length})`;

    alert(product.name + " added to cart!");
}
