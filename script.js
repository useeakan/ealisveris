// 1. Sabitler ve Elemanlar
const SHIPPING_FEE = 69; // Kargo ücreti (TL)

const cartBtn = document.getElementById("cart-btn");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");
const cartCount = document.getElementById("cart-count");
const cartItemsList = document.getElementById("cart-items-list");

// 2. Sepeti Yükle
let cart = JSON.parse(localStorage.getItem("patikCart")) || [];

// 3. Sepet Aç / Kapat
cartBtn.addEventListener("click", () => cartSidebar.classList.add("open"));
closeCart.addEventListener("click", () => cartSidebar.classList.remove("open"));

// 4. Ürün Ekleme
document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".product-card");
        const title = card.querySelector(".product-title").innerText;
        const price = parseInt(card.querySelector(".price").innerText);

        const existingItem = cart.find(item => item.title === title);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ title, price, quantity: 1 });
        }

        updateCart();
    });
});

// 5. Sepeti Güncelle
function updateCart() {
    cartItemsList.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `<p class="empty-msg">Sepetiniz boş.</p>`;
        cartCount.innerText = 0;
        localStorage.setItem("patikCart", JSON.stringify(cart));
        return;
    }

    cart.forEach((item, index) => {
        subtotal += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div>
                <strong>${item.title}</strong><br>
                <small>${item.price} TL x ${item.quantity}</small>
            </div>
            <div class="qty-btns">
                <button onclick="changeQty(${index}, -1)">−</button>
                <button onclick="changeQty(${index}, 1)">+</button>
                <button class="remove-btn" onclick="removeItem(${index})">❌</button>
            </div>
        `;
        cartItemsList.appendChild(div);
    });

    const shipping = subtotal > 0 ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;

    // Toplam Alanı
    const footerDiv = document.createElement("div");
    footerDiv.className = "cart-total";
    footerDiv.innerHTML = `
        <hr>
        <p>Ürünler: <strong>${subtotal} TL</strong></p>
        <p>Kargo: <strong>${shipping} TL</strong></p>
        <hr>
        <strong>Toplam: ${total} TL</strong>
        <button id="complete-order-btn" class="checkout-btn" style="width:100%; margin-top:10px;">
            Siparişi Tamamla
        </button>
    `;
    cartItemsList.appendChild(footerDiv);

    // Siparişi Tamamla
    document.getElementById("complete-order-btn").addEventListener("click", () => {
        localStorage.setItem("patikCart", JSON.stringify(cart));
        window.location.href = "siparis.html";
    });

    cartCount.innerText = cart.reduce((sum, i) => sum + i.quantity, 0);
    localStorage.setItem("patikCart", JSON.stringify(cart));
}

// 6. Miktar Değiştir / Sil
window.changeQty = (index, delta) => {
    if (cart[index].quantity + delta > 0) {
        cart[index].quantity += delta;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
};

window.removeItem = (index) => {
    cart.splice(index, 1);
    updateCart();
};

// 7. İlk Yükleme
updateCart();
