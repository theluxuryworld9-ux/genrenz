const mainPhoto = document.getElementById("gallery-main");
const thumbs = document.querySelectorAll(".gallery-thumb");

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    mainPhoto.src = thumb.dataset.src;
    mainPhoto.alt = thumb.dataset.alt;
    thumbs.forEach((t) => t.setAttribute("aria-pressed", String(t === thumb)));
  });
});


// Set this to your payment link (e.g. a Razorpay payment page) to enable checkout.
const CHECKOUT_URL = "";
const PRODUCT = { id: "acid-wash-oversized-tee", name: "Acid Wash Oversized Tee", price: 1299, image: "IMG_4710.jpeg" };
const money = (n) => "₹" + n.toLocaleString("en-IN");
let qty = 0;
try { qty = Math.max(0, parseInt(localStorage.getItem("genrenz-cart"), 10) || 0); } catch (e) {}

const drawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("cart-overlay");
const msg = document.getElementById("cart-msg");

function saveCart() { try { localStorage.setItem("genrenz-cart", qty); } catch (e) {} }
function renderCart() {
  document.getElementById("cart-count").textContent = qty;
  document.getElementById("cart-total").textContent = money(qty * PRODUCT.price);
  document.getElementById("checkout").disabled = qty === 0;
  document.getElementById("cart-body").innerHTML = qty === 0 ? '<p class="cart-empty">Your cart is empty.</p>' :
    `<div class="cart-item"><img src="${PRODUCT.image}" alt="${PRODUCT.name}"><div><h3>${PRODUCT.name}</h3><p>${money(PRODUCT.price)}</p><div class="qty"><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><span>${qty}</span><button type="button" data-q="1" aria-label="Increase quantity">+</button></div><button type="button" class="remove" data-q="remove">REMOVE</button></div></div>`;
}
function openCart() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; document.getElementById("cart-close").focus(); }
function closeCart() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; msg.textContent = ""; }
function addToCart() { qty = Math.min(qty + 1, 10); saveCart(); renderCart(); }

document.getElementById("add-to-cart").addEventListener("click", () => { addToCart(); openCart(); });
document.getElementById("buy-now").addEventListener("click", () => { if (qty === 0) addToCart(); openCart(); document.getElementById("checkout").focus(); });
document.getElementById("cart-open").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
document.getElementById("cart-body").addEventListener("click", (e) => {
  const q = e.target.dataset.q; if (!q) return;
  qty = q === "remove" ? 0 : Math.min(10, Math.max(0, qty + parseInt(q, 10)));
  saveCart(); renderCart();
});
document.getElementById("checkout").addEventListener("click", () => {
  if (CHECKOUT_URL) { window.location.href = CHECKOUT_URL; return; }
  msg.textContent = "Online payment is being set up. Please check back soon.";
});
renderCart();
