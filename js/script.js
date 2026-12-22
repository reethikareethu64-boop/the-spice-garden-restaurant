
// ===================================
// RESTAURANT WEBSITE - JAVASCRIPT
// ===================================

// 1. Mobile Navigation Menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// 2. Food Menu Data
const foodItems = [
    { name: "Chicken Biryani", category: "Biryani", price: 220, image: "images/biryani.jpg" },
    { name: "Veg Biryani", category: "Biryani", price: 160, image: "images/veg-biryani.jpg" },
    { name: "Chicken Burger", category: "Fast Food", price: 150, image: "images/burger.jpg" },
    { name: "Pizza", category: "Fast Food", price: 250, image: "images/pizza.jpg" },
    { name: "Paneer Tikka", category: "Starters", price: 180, image: "images/paneer.jpg" },
    { name: "Chicken Tikka", category: "Starters", price: 200, image: "images/tikka.jpg" }
];

// 3. Display Food Items
const foodContainer = document.querySelector("#food-container");

function displayFoods(items) {
    if (!foodContainer) return;

    foodContainer.innerHTML = "";

    items.forEach((food, index) => {
        foodContainer.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button onclick="addToCart(${index})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

displayFoods(foodItems);

// 4. Food Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        if (category === "All") {
            displayFoods(foodItems);
        } else {
            const filteredFoods = foodItems.filter(
                food => food.category === category
            );
            displayFoods(filteredFoods);
        }
    });
});

// 5. Food Search
const searchInput = document.querySelector("#search-food");

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const searchValue = searchInput.value.toLowerCase();

        const results = foodItems.filter(food =>
            food.name.toLowerCase().includes(searchValue)
        );

        displayFoods(results);
    });
}

// 6. Shopping Cart
let cart = [];

function addToCart(index) {
    const food = foodItems[index];

    const existingItem = cart.find(item => item.name === food.name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
    alert(food.name + " added to cart!");
}

// 7. Update Cart Details
function updateCart() {
    const cartCount = document.querySelector("#cart-count");
    const cartTotal = document.querySelector("#cart-total");
    const cartItems = document.querySelector("#cart-items");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cartCount) cartCount.textContent = totalQuantity;
    if (cartTotal) cartTotal.textContent = "₹" + totalPrice;

    if (cartItems) {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `).join("");
    }
}

// 8. Remove Items from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// 9. Contact Form Validation
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill all the fields!");
            return;
        }

        alert("Thank you " + name + "! Your message is received.");
        contactForm.reset();
    });
}

// 10. Scroll to Top Button
const topButton = document.querySelector("#scroll-top");

if (topButton) {
    window.addEventListener("scroll", () => {
        topButton.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// 11. Current Year in Footer
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Restaurant Website JavaScript Loaded Successfully!");
