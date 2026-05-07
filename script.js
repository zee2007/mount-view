let cart = [];

function loadCart() {
    try {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            cart = JSON.parse(savedCart);
        } else {
            cart = [];
        }
    } catch (e) {
        console.error("Error loading cart:", e);
        cart = [];
    }
    updateCartDisplay();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
}

function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showNotification(`${name} quantity increased to ${existingItem.quantity}`);
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
        showNotification(`${name} added to cart!`);
    }
    
    saveCart();
    openCart();
}

function updateQuantity(index, change) {
    if (!cart[index]) return;
    
    const newQuantity = cart[index].quantity + change;
    
    if (newQuantity <= 0) {
        cart.splice(index, 1);
        showNotification(`Item removed from cart`);
    } else {
        cart[index].quantity = newQuantity;
    }
    
    saveCart();
}

function removeItem(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    saveCart();
    showNotification(`${itemName} removed from cart`);
}

function clearCart() {
    if (cart.length === 0) {
        showNotification("Cart is already empty");
        return;
    }
    
    if (confirm("Are you sure you want to clear your entire cart?")) {
        cart = [];
        saveCart();
        showNotification("Cart cleared successfully");
    }
}

function updateCartDisplay() {
    updateCartCount();
    renderSidebarCart();
    renderCartPage();
    renderCheckoutSummary();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll("#cart-count");
    
    cartCountElements.forEach(element => {
        if (element) {
            element.textContent = totalItems;
        }
    });
}

function renderSidebarCart() {
    const sidebarContainer = document.getElementById("cart-items");
    const sidebarTotal = document.getElementById("total");
    
    if (!sidebarContainer) return;
    
    if (cart.length === 0) {
        sidebarContainer.innerHTML = `
            <div style="text-align: center; padding: 40px 20px;">
                <div style="font-size: 48px; margin-bottom: 10px;">🛒</div>
                <p style="color: #777;">Your cart is empty</p>
                <small style="color: #999;">Add some delicious items from the menu</small>
            </div>
        `;
        if (sidebarTotal) sidebarTotal.textContent = "Total: M0";
        return;
    }
    
    sidebarContainer.innerHTML = "";
    let total = 0;
    
    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        
        const cartItemDiv = document.createElement("div");
        cartItemDiv.className = "cart-item";
        cartItemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/70'">
            <div class="cart-details">
                <h4>${item.name}</h4>
                <p>M${item.price} × ${item.quantity} = <b>M${subtotal}</b></p>
                <div class="cart-controls">
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <button onclick="removeItem(${index})">Remove</button>
                </div>
            </div>
        `;
        sidebarContainer.appendChild(cartItemDiv);
    });
    
    if (sidebarTotal) {
        sidebarTotal.textContent = `Total: M${total}`;
    }
}

function renderCartPage() {
    const cartPageContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    
    if (!cartPageContainer) return;
    
    if (cart.length === 0) {
        cartPageContainer.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <div style="font-size: 64px; margin-bottom: 20px;">🛒</div>
                <h2>Your cart is empty</h2>
                <p style="color: #777; margin: 10px 0 20px;">Looks like you haven't added any items yet</p>
                <a href="shop.html" style="display: inline-block; background: #00c853; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px;">Browse Menu</a>
            </div>
        `;
        if (totalElement) totalElement.textContent = "Total: M0";
        return;
    }
    
    cartPageContainer.innerHTML = "";
    let total = 0;
    
    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        
        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";
        itemDiv.style.display = "flex";
        itemDiv.style.gap = "20px";
        itemDiv.style.padding = "20px";
        itemDiv.style.marginBottom = "15px";
        itemDiv.style.background = "white";
        itemDiv.style.borderRadius = "12px";
        itemDiv.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;" onerror="this.src='https://via.placeholder.com/100'">
            <div style="flex: 1;">
                <h3 style="margin: 0 0 8px 0;">${item.name}</h3>
                <p style="color: #00c853; font-size: 18px; margin: 0 0 10px 0;">M${item.price}</p>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <button onclick="updateQuantity(${index}, -1)" style="padding: 8px 15px; background: #f0f0f0; border: none; border-radius: 8px; cursor: pointer;">-</button>
                    <span style="font-size: 18px; font-weight: bold; min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)" style="padding: 8px 15px; background: #f0f0f0; border: none; border-radius: 8px; cursor: pointer;">+</button>
                    <button onclick="removeItem(${index})" style="padding: 8px 20px; background: #f44336; color: white; border: none; border-radius: 8px; cursor: pointer; margin-left: 10px;">Remove</button>
                </div>
            </div>
            <div style="text-align: right;">
                <h3 style="color: #00c853;">M${subtotal}</h3>
            </div>
        `;
        cartPageContainer.appendChild(itemDiv);
    });
    
    if (totalElement) {
        totalElement.textContent = `Total: M${total}`;
    }
}

function renderCheckoutSummary() {
    const checkoutContainer = document.getElementById("checkout-items");
    const totalElement = document.getElementById("checkout-total");
    
    if (!checkoutContainer) return;
    
    if (cart.length === 0) {
        checkoutContainer.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <p>Your cart is empty</p>
                <a href="shop.html" style="color: #00c853;">Add items to cart</a>
            </div>
        `;
        if (totalElement) totalElement.textContent = "Total: M0";
        return;
    }
    
    checkoutContainer.innerHTML = "";
    let total = 0;
    
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        
        const itemDiv = document.createElement("div");
        itemDiv.className = "checkout-item";
        itemDiv.style.display = "flex";
        itemDiv.style.justifyContent = "space-between";
        itemDiv.style.padding = "10px 0";
        itemDiv.style.borderBottom = "1px solid #eee";
        
        itemDiv.innerHTML = `
            <span><strong>${item.quantity}x</strong> ${item.name}</span>
            <span>M${subtotal}</span>
        `;
        checkoutContainer.appendChild(itemDiv);
    });
    
    if (totalElement) {
        totalElement.textContent = `Total: M${total}`;
    }
}

function showNotification(message, type = "success") {
    const notification = document.createElement("div");
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        background: ${type === "success" ? "#00c853" : "#f44336"};
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        font-weight: 500;
    `;
    
    if (!document.querySelector("#notification-styles")) {
        const style = document.createElement("style");
        style.id = "notification-styles";
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = "slideOutRight 0.3s ease";
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 2000);
}

function toggleCart() {
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("overlay");
    
    if (sidebar) {
        sidebar.classList.toggle("active");
    }
    if (overlay) {
        overlay.classList.toggle("active");
    }
}

function openCart() {
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("overlay");
    
    if (sidebar) {
        sidebar.classList.add("active");
    }
    if (overlay) {
        overlay.classList.add("active");
    }
}

function closeCart() {
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("overlay");
    
    if (sidebar) {
        sidebar.classList.remove("active");
    }
    if (overlay) {
        overlay.classList.remove("active");
    }
}

function placeOrder(event) {
    if (event) {
        event.preventDefault();
    }
    
    if (cart.length === 0) {
        showNotification("Your cart is empty! Add some items first.", "error");
        alert("Your cart is empty! Please add items before checking out.");
        return false;
    }
    
    const fullName = document.querySelector('.checkout-form input[placeholder="Full Name"]')?.value;
    const address = document.querySelector('.checkout-form input[placeholder="Address"]')?.value;
    const address2 = document.querySelector('.checkout-form input[placeholder="Delivery Address"]')?.value;
    const finalAddress = address || address2;
    
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    const mobileNumber = document.getElementById("mobileNumber")?.value;
    
    if (!fullName) {
        alert("Please enter your full name.");
        return false;
    }
    
    if (!finalAddress) {
        alert("Please enter your delivery address.");
        return false;
    }
    
    if (!paymentMethod) {
        alert("Please select a payment method.");
        return false;
    }
    
    if (paymentMethod === "Mobile Money" && !mobileNumber) {
        alert("Please enter your mobile number for Mobile Money payment.");
        return false;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const order = {
        orderId: "ORD" + Date.now(),
        orderDate: new Date().toLocaleString(),
        customerName: fullName,
        deliveryAddress: finalAddress,
        items: JSON.parse(JSON.stringify(cart)),
        paymentMethod: paymentMethod,
        mobileNumber: mobileNumber || null,
        subtotal: total,
        deliveryFee: 0,
        total: total,
        status: "Pending"
    };
    
    localStorage.setItem("lastOrder", JSON.stringify(order));
    
    alert(`Order placed successfully!\n\nOrder ID: ${order.orderId}\nCustomer: ${fullName}\nTotal: M${total}\nPayment: ${paymentMethod}\n\nThank you for ordering from Mountain View!`);
    
    cart = [];
    saveCart();
    
    window.location.href = "receipt.html";
    
    return false;
}

function toggleMobileNumberField() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    const mobileField = document.getElementById("mobileNumberField");
    
    if (mobileField) {
        mobileField.style.display = paymentMethod === "Mobile Money" ? "block" : "none";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    loadCart();
    
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    paymentRadios.forEach(radio => {
        radio.addEventListener("change", toggleMobileNumberField);
    });
    
    const overlay = document.getElementById("overlay");
    if (overlay) {
        overlay.addEventListener("click", closeCart);
    }
    
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") {
            closeCart();
        }
    });
});

window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeItem = removeItem;
window.clearCart = clearCart;
window.toggleCart = toggleCart;
window.openCart = openCart;
window.closeCart = closeCart;
window.placeOrder = placeOrder;
window.toggleMobileNumberField = toggleMobileNumberField;