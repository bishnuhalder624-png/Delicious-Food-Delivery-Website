// 1. Select HTML Elements
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

const cartBtn = document.querySelector(".cart-btn");
const cartModal = document.querySelector(".cart-modal");
const closeCart = document.querySelector(".close-cart");

const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const totalPrice = document.querySelector(".total-price");

const searchInput = document.querySelector(".search-input");
const foodCards = document.querySelectorAll(".food-card");


// 2. Cart Array
let cart = [];


// 3. Mobile Menu
if (menuBtn) {
    menuBtn.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}


// 4. Add to Cart
const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const card = button.closest(".food-card");

        const foodName = card.querySelector("h3").innerText;
        const foodPrice = Number(
            card.querySelector(".price").innerText.replace("₹", "")
        );

        const existingItem = cart.find(function (item) {
            return item.name === foodName;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: foodName,
                price: foodPrice,
                quantity: 1
            });
        }

        updateCart();

        alert(foodName + " added to cart!");
    });

});


// 5. Update Cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function (item, index) {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.innerHTML = `
            <p>
                ${item.name} -
                ₹${item.price} × ${item.quantity}
            </p>

            <button onclick="removeItem(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(div);

    });

    cartCount.innerText = count;
    totalPrice.innerText = "₹" + total;
}


// 6. Remove Item
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// 7. Open Cart
if (cartBtn) {
    cartBtn.addEventListener("click", function () {
        cartModal.classList.add("active");
    });
}


// 8. Close Cart
if (closeCart) {
    closeCart.addEventListener("click", function () {
        cartModal.classList.remove("active");
    });
}


// 9. Search Food
if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase();

        foodCards.forEach(function (card) {

            const foodName = card.querySelector("h3")
                .innerText.toLowerCase();

            if (foodName.includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}


// 10. Food Category Filter
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.getAttribute("data-category");

        foodCards.forEach(function (card) {

            const foodCategory = card.getAttribute("data-category");

            if (category === "all" || category === foodCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// 11. Checkout Button
const checkoutBtn = document.querySelector(".checkout-btn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Your cart is empty!");
        } else {
            alert("Thank you! Your order has been placed.");
            cart = [];
            updateCart();
            cartModal.classList.remove("active");
        }

    });

}


// 12. View All Food
const viewAllBtn = document.querySelector(".view-all");

if (viewAllBtn) {

    viewAllBtn.addEventListener("click", function () {

        foodCards.forEach(function (card) {
            card.style.display = "block";
        });

    });

}