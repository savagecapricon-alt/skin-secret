

document.addEventListener("DOMContentLoaded", () => {
    let cart = JSON.parse(localStorage.getItem("skinSecretCart")) || [];

    const cards = document.querySelectorAll(".premium-product-card");
    cards.forEach((card) => {
        const productTitle = card.querySelector(".premium-product-title").textContent;
        const basePrice = card.querySelector(".premium-price-tag").textContent.replace("XAF ", "").replace(",", "");
        
        // NEW: Grab the source path of the image inside this specific product card
        const imgElement = card.querySelector(".premium-hero-img");
        const imageSrc = imgElement ? imgElement.src : "https://placehold.co";
        
        const btn = card.querySelector(".premium-cart-action-btn");

        if (cart.some(item => item.title === productTitle)) {
            btn.classList.remove("add-state");
            btn.classList.add("remove-state");
            btn.textContent = "Remove";
        }

        btn.addEventListener("click", () => {
            cart = JSON.parse(localStorage.getItem("skinSecretCart")) || [];

            if (btn.classList.contains("add-state")) {
                // NEW: We now add the unique 'image' path to the saved database object
                cart.push({
                    title: productTitle,
                    price: parseFloat(basePrice),
                    image: imageSrc, 
                    quantity: 1
                });
                btn.classList.remove("add-state");
                btn.classList.add("remove-state");
                btn.textContent = "Remove";
            } else {
                cart = cart.filter(item => item.title !== productTitle);
                btn.classList.remove("remove-state");
                btn.classList.add("add-state");
                btn.textContent = "Add to Cart";
            }

            localStorage.setItem("skinSecretCart", JSON.stringify(cart));
        });
    });
});
// Paste this at the absolute bottom of product.js to power your live badge counter
function updateNavbarBadge() {
    const cart = JSON.parse(localStorage.getItem("skinSecretCart")) || [];
    const badgeEl = document.getElementById("cart-badge");
    if (badgeEl) {
        const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
        if (totalItemsCount > 0) {
            badgeEl.textContent = totalItemsCount;
            badgeEl.classList.remove("hidden-badge");
        } else {
            badgeEl.classList.add("hidden-badge");
        }
    }
}

// === UNIFIED CART RECALCULATION & SHORTCUT BAR CONTROL ===

function updateNavbarBadge() {
    const cart = JSON.parse(localStorage.getItem("skinSecretCart")) || [];
    const badgeEl = document.getElementById("cart-badge");
    const checkoutBarEl = document.getElementById("product-page-checkout-bar");
    const checkoutCountTextEl = document.getElementById("checkout-bar-count-text");
    
    // Add up total quantities inside your array memory string
    const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // 1. UPDATE NAV BAR BADGE OBJECT
    if (badgeEl) {
        if (totalItemsCount > 0) {
            badgeEl.textContent = totalItemsCount;
            badgeEl.classList.remove("hidden-badge");
        } else {
            badgeEl.classList.add("hidden-badge");
        }
    }
    
    // 2. UPDATE FLOATING CHECKOUT BAR OBJECT REACTION
    if (checkoutBarEl && checkoutCountTextEl) {
        if (totalItemsCount > 0) {
            checkoutCountTextEl.textContent = `${totalItemsCount} item${totalItemsCount > 1 ? 's' : ''} added to bag`;
            checkoutBarEl.classList.remove("hidden-checkout-bar"); // Reveals the bar elegantly
        } else {
            checkoutBarEl.classList.add("hidden-checkout-bar");    // Hides it completely if cart empties
        }
    }
}

// Automatically recalculates when the page first loads up
document.addEventListener("DOMContentLoaded", updateNavbarBadge);

// Listen to any click on the page and recalculate instantly if a cart button is pressed
document.addEventListener("click", (event) => {
    if (event.target.classList.contains("premium-cart-action-btn")) {
        // Adds a micro-second pause to let the click logic save the data first, then updates numbers
        setTimeout(updateNavbarBadge, 10);
    }
});
