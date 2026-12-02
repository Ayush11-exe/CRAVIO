// ===================================
// CRAVIO - CART SYSTEM
// ===================================

let cart = JSON.parse(localStorage.getItem("cravioCart")) || [];


// CREATE CART BUTTON
const cartButton = document.createElement("button");
cartButton.className = "cravio-cart-button";
cartButton.innerHTML = `🛒 Cart <span id="cart-count">0</span>`;

document.body.appendChild(cartButton);


// CREATE CART PANEL
const cartPanel = document.createElement("div");
cartPanel.className = "cravio-cart-panel";

cartPanel.innerHTML = `
    <div class="cart-header">
        <h2>Your Cart 🛒</h2>
        <button id="close-cart">✕</button>
    </div>

    <div id="cart-items"></div>

    <div class="cart-footer">
    <h3>Total: ₹<span id="cart-total">0</span></h3>

    <button id="checkout-btn">Proceed to Checkout →</button>
    <button id="clear-cart">Clear Cart</button>
</div>
`;

document.body.appendChild(cartPanel);


// CREATE SIZE SELECTION MODAL
const sizeModal = document.createElement("div");
sizeModal.className = "cravio-size-modal";

sizeModal.innerHTML = `
    <div class="size-modal-content">
        <button id="close-size-modal">✕</button>
        <h2 id="size-item-name">Choose Your Size</h2>
        <div id="size-options"></div>
    </div>
`;

document.body.appendChild(sizeModal);


// CART STYLES
const cartStyles = document.createElement("style");

cartStyles.textContent = `
    .cravio-cart-button {
        position: fixed;
        right: 25px;
        bottom: 25px;
        z-index: 1000;
        background: #FF4D4D;
        color: white;
        border: none;
        padding: 14px 22px;
        border-radius: 30px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 5px 20px #0002;
    }

    .cravio-cart-panel {
        position: fixed;
        top: 0;
        right: -420px;
        width: 350px;
        max-width: 90%;
        height: 100%;
        background: white;
        z-index: 1100;
        padding: 25px;
        box-sizing: border-box;
        box-shadow: -5px 0 20px #0002;
        transition: right 0.3s ease;
        overflow-y: auto;
        color: #252525;
    }

    .cravio-cart-panel.active {
        right: 0;
    }

    .cart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #eee;
        padding-bottom: 15px;
    }

    .cart-header button,
    #close-size-modal {
        border: none;
        background: none;
        font-size: 22px;
        cursor: pointer;
    }

    .cart-item {
        padding: 15px 0;
        border-bottom: 1px solid #eee;
    }

    .cart-item h4 {
        margin: 0 0 5px;
    }

    .cart-item button {
        background: #FF4D4D;
        color: white;
        border: none;
        padding: 5px 10px;
        border-radius: 5px;
        cursor: pointer;
        margin-top: 8px;
    }

    .cart-footer {
        margin-top: 25px;
    }

    #clear-cart {
        width: 100%;
        padding: 12px;
        background: #252525;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
    }

    .cravio-size-modal {
        display: none;
        position: fixed;
        inset: 0;
        background: #0009;
        z-index: 1200;
        justify-content: center;
        align-items: center;
    }

    .cravio-size-modal.active {
        display: flex;
    }

    .size-modal-content {
        background: white;
        color: #252525;
        padding: 30px;
        border-radius: 15px;
        width: 350px;
        max-width: 85%;
    }

    .size-modal-content button {
        cursor: pointer;
    }

    #size-options {
        display: grid;
        gap: 12px;
        margin-top: 20px;
    }

    .size-option {
        display: flex;
        justify-content: space-between;
        padding: 14px;
        border: 1px solid #ddd;
        border-radius: 8px;
        background: white;
        font-weight: 600;
        cursor: pointer;
    }

    .size-option:hover {
        border-color: #FF4D4D;
        color: #FF4D4D;
    }

    .cart-empty {
        text-align: center;
        padding: 40px 10px;
        color: #777;
    }
        .quantity-controls {
    display: flex;
    align-items: center;
    gap: 15px;
    margin: 12px 0;
}

.quantity-controls button {
    width: 30px;
    height: 30px;
    border: none;
    border-radius: 6px;
    background: #FF4D4D;
    color: white;
    font-size: 18px;
    cursor: pointer;
}

.quantity-controls span {
    font-weight: 600;
    font-size: 16px;
}
    #checkout-btn {
    width: 100%;
    padding: 13px;
    margin: 12px 0;
    background: #FF4D4D;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
}

#checkout-btn:hover {
    background: #e63e3e;
}
`;

document.head.appendChild(cartStyles);


// UPDATE CART DISPLAY
function updateCart() {

    localStorage.setItem("cravioCart", JSON.stringify(cart));

    document.getElementById("cart-count").textContent =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            `<p class="cart-empty">Your cart is empty 🛒</p>`;
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
    <div class="cart-item">
        <h4>${item.name}</h4>
        <p>${item.size}</p>

        <strong>₹${item.price * item.quantity}</strong>

        <div class="quantity-controls">
            <button onclick="changeQuantity(${index}, -1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
        </div>

        <button onclick="removeItem(${index})">Remove</button>
    </div>
`;
    });

    document.getElementById("cart-total").textContent = total;
}


// ADD ITEM TO CART
function addToCart(name, size, price) {

    const existingItem = cart.find(item =>
        item.name === name &&
        item.size === size
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name,
            size,
            price,
            quantity: 1
        });
    }

    updateCart();

    cartPanel.classList.add("active");
}


// REMOVE ITEM
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}


// CART EVENTS
cartButton.addEventListener("click", () => {
    cartPanel.classList.add("active");
});

document.getElementById("close-cart").addEventListener("click", () => {
    cartPanel.classList.remove("active");
});

document.getElementById("clear-cart").addEventListener("click", () => {
    cart = [];
    updateCart();
});
document.getElementById("checkout-btn").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";

});


// SIZE MODAL EVENTS
document.getElementById("close-size-modal").addEventListener("click", () => {
    sizeModal.classList.remove("active");
});


// MENU BUTTON EVENTS
document.querySelectorAll(".pizza-card .add-btn").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".pizza-card");
        const name = card.querySelector("h3").textContent;

        const sizeElements = card.querySelectorAll(".pizza-sizes > div");

        const options = [];

        sizeElements.forEach(element => {

            const priceText = element.querySelector("strong")?.textContent || element.textContent;
            const price = Number(priceText.replace(/[^\d]/g, ""));

            if (price > 0) {
                options.push({
                    size: element.textContent.replace(priceText, "").trim() || "Regular",
                    price
                });
            }
        });

        if (options.length === 0) {
            alert("Price information not found!");
            return;
        }

        // ONE SIZE: ADD DIRECTLY
        if (options.length === 1) {

            addToCart(name, options[0].size, options[0].price);

        } else {

            // MULTIPLE SIZES: SHOW SELECTION
            document.getElementById("size-item-name").textContent = name;

            const sizeOptions = document.getElementById("size-options");

            sizeOptions.innerHTML = "";

            options.forEach(option => {

                const optionButton = document.createElement("button");

                optionButton.className = "size-option";

                optionButton.innerHTML = `
                    <span>${option.size}</span>
                    <span>₹${option.price}</span>
                `;

                optionButton.addEventListener("click", () => {

                    addToCart(name, option.size, option.price);

                    sizeModal.classList.remove("active");

                });

                sizeOptions.appendChild(optionButton);

            });

            sizeModal.classList.add("active");
        }

    });

});


// INITIALIZE
updateCart();