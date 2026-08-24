document.addEventListener("DOMContentLoaded", () => {
    const shippingCost = 500; 
	
    function buildAndCalculateCart() {
        let cart = JSON.parse(localStorage.getItem("skinSecretCart")) || [];
        const tableBody = document.querySelector(".order-table tbody");
        
        if (!tableBody) return;
        tableBody.innerHTML = ""; 

        let subtotal = 0;

        if (cart.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:30px; color:#8C8275;">Your cart is empty. Go back to Products to add items!</td></tr>`;
        }

        cart.forEach((item, index) => {
            const lineTotal = item.price * item.quantity;
            subtotal += lineTotal;

            const row = document.createElement("tr");
            row.classList.add("cart-row");
            row.innerHTML = `
                <td>
                    <div class="cart-item-flex">
                        <!-- NEW: This image tag now pulls the unique image url variable stored in your database row! -->
                        <img src="${item.image}" alt="${item.title}" class="cart-thumb" style="width:50px; height:50px; object-fit:cover; border-radius:4px; vertical-align:middle; margin-right:10px; border:1px solid #EAE1D4;">
                        <div style="display:inline-block; vertical-align:middle;">
                            <strong>${item.title}</strong>
                        </div>
                    </div>
                </td>
                <td class="text-center">
                    <input type="number" class="cart-qty-input" value="${item.quantity}" min="1" data-index="${index}">
                </td>
                <td class="text-right line-total">XAF ${lineTotal.toLocaleString()}</td>
                <td class="text-center">
                    <button type="button" class="remove-item-btn" data-index="${index}" title="Remove item">&times;</button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        const finalShipping = subtotal > 0 ? shippingCost : 0;
        const grandTotal = subtotal + finalShipping;

        const subtotalEl = document.getElementById("cart-subtotal");
        const shippingEl = document.getElementById("cart-shipping");
        const totalEl = document.getElementById("cart-total");
        const submitBtn = document.querySelector(".place-order-btn");

        if (subtotalEl) subtotalEl.textContent = `XAF ${subtotal.toLocaleString()}`;
        if (shippingEl) shippingEl.textContent = `XAF ${finalShipping.toLocaleString()}`;
        if (totalEl) totalEl.textContent = `XAF ${grandTotal.toLocaleString()}`;
        if (submitBtn) submitBtn.textContent = `Authorize & Place Order (XAF ${grandTotal.toLocaleString()})`;
    }

    document.body.addEventListener("input", (e) => {
        if (e.target.classList.contains("cart-qty-input")) {
            let cart = JSON.parse(localStorage.getItem("skinSecretCart")) || [];
            const index = e.target.getAttribute("data-index");
            let val = parseInt(e.target.value);
            if (val < 1 || !val) val = 1;
            
            cart[index].quantity = val;
            localStorage.setItem("skinSecretCart", JSON.stringify(cart));
            buildAndCalculateCart();
        }
    });

    document.body.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-item-btn")) {
            let cart = JSON.parse(localStorage.getItem("skinSecretCart")) || [];
            const index = e.target.getAttribute("data-index");
            
            cart.splice(index, 1); 
            localStorage.setItem("skinSecretCart", JSON.stringify(cart));
            buildAndCalculateCart();
        }
    });
    buildAndCalculateCart();
// === CALCULATION ADDITION FOR YOUR NAV BAR BADGE ===
    const badgeEl = document.getElementById("cart-badge");
    if (badgeEl) {
        // Add up all product quantities currently inside your cart array
        const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
        
        if (totalItemsCount > 0) {
            badgeEl.textContent = totalItemsCount;
            badgeEl.classList.remove("hidden-badge");
        } else {
            badgeEl.classList.add("hidden-badge"); // Instantly hides circle if empty
        }
    } });

// === MTN MOMO DUAL FIELD TOGGLE ENGINE ===
document.addEventListener("DOMContentLoaded", () => {
    const paymentSelect = document.getElementById("payment-method");
    const cardGroup = document.getElementById("card-fields-group");
    const momoGroup = document.getElementById("momo-fields-group");
    const fileInput = document.getElementById("momo-screenshot");
    const filePreview = document.getElementById("file-chosen-preview");

    if (paymentSelect && cardGroup && momoGroup) {
        paymentSelect.addEventListener("change", (e) => {
            if (e.target.value === "momo") {
                // Instantly swap visibility tags
                cardGroup.style.display = "none";
                momoGroup.style.display = "block";
                
                // Clear out requirements from card inputs so the form submits smoothly
                document.getElementById("card-name")?.removeAttribute("required");
                document.getElementById("card-num")?.removeAttribute("required");
            } else {
                cardGroup.style.display = "block";
                momoGroup.style.display = "none";
                
                // Re-add requirements if they switch back to card payment channel
                document.getElementById("card-name")?.setAttribute("required", "");
                document.getElementById("card-num")?.setAttribute("required", "");
            }
        });
    }

    // Dynamic file upload text helper listener
    if (fileInput && filePreview) {
        fileInput.addEventListener("change", (e) => {
            if (e.target.files.length > 0) {
                filePreview.textContent = `Selected File: ${e.target.files[0].name} (Ready)`;
                filePreview.style.color = "#D37286";
            } else {
                filePreview.textContent = "No file selected";
                filePreview.style.color = "#8C8275";
            }
        });
    }
});
