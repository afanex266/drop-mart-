// DROP MART FUNCTIONALITY

let cart = [];

// ADD TO CART
document.querySelectorAll(".product-card button").forEach(button => {
    button.addEventListener("click", function() {

        const product = this.parentElement.querySelector("h3").textContent;
        const price = this.parentElement.querySelector("p").textContent;

        cart.push({ product, price });

        this.textContent = "Added ✓";

        alert(product + " added to your cart!");

    });
});

// SEARCH PRODUCTS
function searchProducts() {

    const input = document.getElementById("searchInput")
        .value.toLowerCase();

    const products = document.querySelectorAll(".product-card");

    products.forEach(product => {

        const name = product.querySelector("h3")
            .textContent.toLowerCase();

        product.style.display = name.includes(input)
            ? "block"
            : "none";

    });

}

// LOGIN
function showLogin() {
    alert("Drop Mart login is coming soon!");
}

console.log("Welcome to Drop Mart!");