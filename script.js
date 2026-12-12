console.log("Welcome to VoltEdge Electronics!");

// PRODUCT DATA
const products = [
    {
        name: "HP EliteBook 840 G3",
        category: "Laptops",
        price: 250000,
        image:"images/LAPTOP.jpg"
    },
    {
        name: "Samsung Galaxy A15",
        category: "Smartphones",
        price: 185000,
        image:"images/phone.webp"
    },
    {
        name: "Oraimo FreePods",
        category: "Accessories",
        price: 35000,
        image:"images/airpods.webp"
    },
    {
        name: "Dell Latitude 7490",
        category: "Laptops",
        price: 320000,
        image:"images/dell laptop.webp"
    },
    {
        name: "Anker Power Bank",
        category: "Accessories",
        price: 45000,
        image:"images/powerbank.webp"
    },
    {
        name: "iPhone 13",
        category: "Smartphones",
        price: 650000,
        image:"images/iphone.jpg"
    }
];


const productGrid = document.querySelector("#productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.querySelector("#searchInput");

let selectedCategory = "All";

// DISPLAY PRODUCTS
function displayProducts() {

    const searchTerm = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    filteredProducts.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        
productCard.innerHTML = `
    <img src="${product.image}" alt="${product.name}">

    <p class="category">${product.category}</p>

    <h3>${product.name}</h3>

    <p class="price">₦${product.price.toLocaleString("en-NG")}</p>

    <button class="view-details-btn" type="button">
        View Details
    </button>

    <div class="product-details">
        <p><strong>Product:</strong> ${product.name}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Price:</strong> ₦${product.price.toLocaleString("en-NG")}</p>
        <p><strong>Status:</strong> Demo product</p>
    </div>
`;

const detailsButton = productCard.querySelector(".view-details-btn");
const productDetails = productCard.querySelector(".product-details");

detailsButton.addEventListener("click", function() {
    productDetails.classList.toggle("show");

    if (productDetails.classList.contains("show")) {
        detailsButton.textContent = "Hide Details";
    } else {
        detailsButton.textContent = "View Details";
    }
});

        productGrid.appendChild(productCard);
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
    }
}

// CATEGORY FILTERS
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts();
    });
});

// SEARCH INPUT
searchInput.addEventListener("input", displayProducts);

// INITIAL DISPLAY
displayProducts();

// UPDATE FOOTER YEAR
const footer = document.querySelector("footer p");

footer.innerHTML = `&copy; ${new Date().getFullYear()} VoltEdge Electronics. Portfolio project.`;


// MOBILE NAVIGATION
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// CLOSE MENU AFTER CLICKING A LINK
navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});
