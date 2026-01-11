let cart = [];

function addToCart(name, price, img, productId) {
    // Get the quantity from the input field
    const qtyInput = document.getElementById(`qty-${productId}`);
    const qty = parseInt(qtyInput.value) || 1;
    
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ name, price, img, qty: qty });
    }
    
    // Reset the quantity input to 1 after adding to cart
    qtyInput.value = 1;
    
    renderCart();
    // Alert dihapus dari sini sesuai permintaan
}


function toggleCart() {
    const sheet = document.getElementById('cartSheet');
    const overlay = document.getElementById('overlay');
    sheet.classList.toggle('active');
    overlay.style.display = sheet.classList.contains('active') ? 'block' : 'none';
}

function updateCartNotification() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartBadge = document.getElementById('cartBadge');
    
    if (cartBadge) {
        if (totalItems > 0) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = 'block';
        } else {
            cartBadge.style.display = 'none';
        }
    }
}

function renderCart() {
    const container = document.getElementById('cartItems');
    let total = 0;
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center py-10 text-gray-500 font-bold">Keranjang masih kosong nih!</p>';
    }

    cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        container.innerHTML += `
            <div class="flex justify-between items-center bg-white/50 p-3 rounded-2xl">
                <div class="flex items-center gap-4">
                    <img src="${item.img}" class="w-16 h-16 object-contain">
                    <div>
                        <p class="font-bold text-lg">${item.name}</p>
                        <p class="text-sm font-bold opacity-60">Rp. ${item.price.toLocaleString()}</p>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="decreaseQty(${index})" class="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center font-bold hover:bg-yellow-300 transition qty-btn">-</button>
                    <input type="number" value="${item.qty}" min="1" onchange="updateQty(${index}, this.value)" class="w-12 h-8 text-center bg-yellow-400 rounded-lg border-0 qty-input">
                    <button onclick="increaseQty(${index})" class="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center font-bold hover:bg-yellow-300 transition qty-btn">+</button>
                </div>
                <div class="text-right">
                    <p class="text-[10px] uppercase font-bold text-gray-500">Total</p>
                    <p class="font-black text-lg text-black">Rp. ${subtotal.toLocaleString()}</p>
                </div>
                <button onclick="removeFromCart(${index})" class="ml-4 text-red-500 hover:text-red-700 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        `;
    });

    document.getElementById('grandTotal').innerText = `Rp. ${total.toLocaleString()}`;
    
    // Update cart notification after rendering cart
    updateCartNotification();
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }
    
    // Prepare the order message for WhatsApp
    let orderMessage = "*Pesanan Baru!%0A%0A*";
    
    cart.forEach(item => {
        orderMessage += `${item.qty}x ${item.name}%0A`;
    });
    
    // Calculate total price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    orderMessage += "%0A*Total: Rp. " + totalPrice.toLocaleString() + "*";
    
    // WhatsApp API URL - Changed from 0851-9817-5661 to international format
    const whatsappUrl = `https://wa.me/6285198175661?text=${orderMessage}`;
    
    // Open WhatsApp with the order message
    window.open(whatsappUrl, "_blank");
    
    // Clear the cart after sending the message
    cart = [];
    renderCart();
    toggleCart();
}

function showPopup() {
    const popupModal = document.getElementById('popupModal');
    popupModal.classList.add('active');
    
    // Close popup after 5 seconds
    setTimeout(() => {
        popupModal.classList.remove('active');
    }, 5000);
}

// Functions to handle cart item quantity changes and removal
function updateQty(index, value) {
    const newQty = parseInt(value);
    if (newQty > 0) {
        cart[index].qty = newQty;
        renderCart();
    } else {
        cart[index].qty = 1; // Set to minimum 1 if invalid value
        renderCart();
    }
}

function increaseQty(index) {
    cart[index].qty++;
    renderCart();
}

function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
        renderCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

// Close popup when clicking outside the image
window.addEventListener('click', function(event) {
    const popupModal = document.getElementById('popupModal');
    if (event.target === popupModal) {
        popupModal.classList.remove('active');
    }
});