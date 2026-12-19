const mainPhoto = document.getElementById("gallery-main");
const thumbs = document.querySelectorAll(".gallery-thumb");
const FRONT = { "Black": "front-black.jpg", "Navy Blue": "front-navy-blue.jpg", "Bottle Green": "front-bottle-green.jpg", "Maroon": "front-maroon.jpg", "Olive Green": "front-olive-green.jpg" };
function showColour(name) {
  const f = document.getElementById("thumb-front");
  f.dataset.src = FRONT[name];
  f.dataset.alt = "GENRENZ Acid Wash Oversized Tee in " + name + ", front view";
  document.getElementById("thumb-front-img").src = FRONT[name];
  f.click();
}

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    mainPhoto.src = thumb.dataset.src;
    mainPhoto.alt = thumb.dataset.alt;
    thumbs.forEach((t) => t.setAttribute("aria-pressed", String(t === thumb)));
  });
});


// Set this to your payment link (e.g. a Razorpay payment page) to enable checkout.
const CHECKOUT_URL = "";
const PRODUCT = { name: "Acid Wash Oversized Tee", price: 1299, image: "front-olive-green.jpg" };
const money = (n) => "₹" + n.toLocaleString("en-IN");
let lines = [];
try { const s = JSON.parse(localStorage.getItem("genrenz-cart-v2")); if (Array.isArray(s)) lines = s.filter((l) => l && l.c && l.s && l.q > 0); } catch (e) {}
let colour = "", size = "";

const drawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("cart-overlay");
const msg = document.getElementById("cart-msg");
const pickMsg = document.getElementById("pick-msg");

function saveCart() { try { localStorage.setItem("genrenz-cart-v2", JSON.stringify(lines)); } catch (e) {} }
function count() { return lines.reduce((n, l) => n + l.q, 0); }
function renderCart() {
  document.getElementById("cart-count").textContent = count();
  document.getElementById("cart-total").textContent = money(count() * PRODUCT.price);
  document.getElementById("checkout").disabled = lines.length === 0;
  document.getElementById("cart-body").innerHTML = lines.length === 0 ? '<p class="cart-empty">Your cart is empty.</p>' :
    lines.map((l, i) => `<div class="cart-item"><img src="${FRONT[l.c] || PRODUCT.image}" alt="${PRODUCT.name} in ${l.c}"><div><h3>${PRODUCT.name}</h3><p>${l.c} · ${l.s}<br>${money(PRODUCT.price)}</p><div class="qty"><button type="button" data-i="${i}" data-q="-1" aria-label="Decrease quantity">−</button><span>${l.q}</span><button type="button" data-i="${i}" data-q="1" aria-label="Increase quantity">+</button></div><button type="button" class="remove" data-i="${i}" data-q="remove">REMOVE</button></div></div>`).join("");
}
function openCart() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; document.getElementById("cart-close").focus(); }
function closeCart() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; msg.textContent = ""; }
function addToCart() {
  if (!colour || !size) { pickMsg.textContent = "Please choose a " + (!colour ? "colour" : "size") + "."; return false; }
  pickMsg.textContent = "";
  const line = lines.find((l) => l.c === colour && l.s === size);
  if (line) line.q = Math.min(line.q + 1, 10); else lines.push({ c: colour, s: size, q: 1 });
  saveCart(); renderCart(); return true;
}
function pick(groupId, attr, setter, labelId) {
  document.getElementById(groupId).addEventListener("click", (e) => {
    const b = e.target.closest("button[data-" + attr + "]"); if (!b) return;
    setter(b.dataset[attr]); pickMsg.textContent = "";
    document.querySelectorAll("#" + groupId + " button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    document.getElementById(labelId).textContent = b.dataset[attr];
  });
}
pick("colour-opts", "colour", (v) => { colour = v; showColour(v); }, "colour-picked");
pick("size-opts", "size", (v) => (size = v), "size-picked");

document.getElementById("add-to-cart").addEventListener("click", () => { if (addToCart()) openCart(); });
document.getElementById("buy-now").addEventListener("click", () => { if (addToCart()) { openCart(); document.getElementById("checkout").focus(); } });
document.getElementById("cart-open").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
document.getElementById("cart-body").addEventListener("click", (e) => {
  const q = e.target.dataset.q; if (!q) return;
  const i = parseInt(e.target.dataset.i, 10); const l = lines[i]; if (!l) return;
  if (q === "remove") lines.splice(i, 1);
  else { l.q = Math.min(10, l.q + parseInt(q, 10)); if (l.q <= 0) lines.splice(i, 1); }
  saveCart(); renderCart();
});
document.getElementById("checkout").addEventListener("click", () => {
  if (CHECKOUT_URL) { window.location.href = CHECKOUT_URL; return; }
  msg.textContent = "Online payment is being set up. Please check back soon.";
});
renderCart();
