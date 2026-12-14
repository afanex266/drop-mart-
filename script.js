// DROP MART SHOPPING SYSTEM

let cart = JSON.parse(localStorage.getItem("dropMartCart")) || [];

function saveCart() {
    localStorage.setItem("dropMartCart", JSON.stringify(cart));
}

function addToCart(button) {
    const card = button.closest(".product-card");

    const name = card.querySelector("h3").textContent;
    const price = card.querySelector("p").textContent;
    const image = card.querySelector("img").src;

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name,
            price,
            image,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    alert(name + " added to your cart!");
}

function updateCart() {
    let total = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    let cartButton = document.getElementById("cartButton");

    if (cartButton) {
        cartButton.textContent = "🛒 Cart (" + total + ")";
    }
}

function showCart() {
    let content = cart.map((item, index) => `
        <div style="padding:12px;border-bottom:1px solid #ddd">
            <b>${item.name}</b>
            <p>${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <button onclick="changeQuantity(${index}, -1)">−</button>
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="removeItem(${index})">Remove</button>
        </div>
    `).join("");

    document.getElementById("cartContent").innerHTML =
        content || "<p>Your cart is empty.</p>";

    document.getElementById("cartModal").style.display = "block";
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCart();
    showCart();
}

function removeItem(index) {
    cart.splice(index, 1);

    saveCart();
    updateCart();
    showCart();
}

function searchProducts() {
    const input = document.getElementById("searchInput")
        .value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(card => {
        const name = card.querySelector("h3")
            .textContent.toLowerCase();

        card.style.display = name.includes(input)
            ? "block"
            : "none";
    });
}

function showLogin() {
    alert("Login system coming next!");
}

// CREATE CART WINDOW

document.body.insertAdjacentHTML("beforeend", `
    <div id="cartModal" style="
        display:none;
        position:fixed;
        inset:0;
        background:white;
        z-index:9999;
        padding:25px;
        overflow:auto;
    ">
        <button onclick="document.getElementById('cartModal').style.display='none'">
            Close ✕
        </button>

        <h2>Your Shopping Cart</h2>

        <div id="cartContent"></div>
    </div>
`);

// CONNECT BUTTONS

document.querySelectorAll(".product-card button")
.forEach(button => {
    button.onclick = () => addToCart(button);
});

document.querySelector(".sell-btn").onclick = () => {
    alert("Seller registration coming next!");
};

document.getElementById("searchInput")
.addEventListener("input", searchProducts);

// ADD CART BUTTON

document.querySelector(".header-actions")
.insertAdjacentHTML(
    "beforeend",
    '<button id="cartButton" onclick="showCart()">🛒 Cart (0)</button>'
);

updateCart();

console.log("DROP MART is running!");