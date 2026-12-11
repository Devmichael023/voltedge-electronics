
console.log("Welcome to VoltEdge Electronics!");

// PRODUCT DATA
const products = [
    {
        name: "HP EliteBook 840 G3",
        category: "Laptops",
        price: 250000
    },
    {
        name: "Samsung Galaxy A15",
        category: "Smartphones",
        price: 185000
    },
    {
        name: "Oraimo FreePods",
        category: "Accessories",
        price: 35000
    },
    {
        name: "Dell Latitude 7490",
        category: "Laptops",
        price: 320000
    },
    {
        name: "Anker Power Bank",
        category: "Accessories",
        price: 45000
    },
    {
        name: "iPhone 13",
        category: "Smartphones",
        price: 650000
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

    <p class="price">
        ₦${product.price.toLocaleString("en-NG")}
    </p>

    <a href="https://wa.me/2348012345678" target="_blank">
        Enquire Now
    </a>
`;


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
