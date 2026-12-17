// Replace this number with your WhatsApp number in international format, without + or spaces.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    if (WHATSAPP_NUMBER.includes("X")) {
      alert("Before launch, add your WhatsApp number in script.js. Product: " + product);
      return;
    }
    const message = encodeURIComponent(`Hi GENRENZ! I'm interested in the ${product}. Please share availability, sizes and price.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener");
  });
});

const mainPhoto = document.getElementById("gallery-main");
const thumbs = document.querySelectorAll(".gallery-thumb");

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    mainPhoto.src = thumb.dataset.src;
    mainPhoto.alt = thumb.dataset.alt;
    thumbs.forEach((t) => t.setAttribute("aria-pressed", String(t === thumb)));
  });
});
