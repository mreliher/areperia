const settings = {
  whatsappNumber: "18095551234",
  whatsappMessage: "Hola, quiero pedir una arepa de Areperia La Florida.",
  paymentUrl: "https://example.com/webpay"
};

const menuCards = document.querySelectorAll(".menu-card");
const selectedFlavorLabel = document.querySelector(".js-selected-flavor");
const orderName = document.querySelector(".js-order-name");
const orderPhone = document.querySelector(".js-order-phone");
const orderAddress = document.querySelector(".js-order-address");
const orderNotes = document.querySelector(".js-order-notes");
let selectedFlavor = "Reina Pepiada";

function buildWhatsappMessage() {
  const parts = [
    "Hola, quiero pedir una arepa de Areperia La Florida.",
    `Sabor: ${selectedFlavor}.`,
    "Precio: $2.500 CLP."
  ];

  if (orderName?.value.trim()) {
    parts.push(`Nombre: ${orderName.value.trim()}.`);
  }

  if (orderPhone?.value.trim()) {
    parts.push(`Telefono: ${orderPhone.value.trim()}.`);
  }

  if (orderAddress?.value.trim()) {
    parts.push(`Direccion: ${orderAddress.value.trim()}.`);
  }

  if (orderNotes?.value.trim()) {
    parts.push(`Notas: ${orderNotes.value.trim()}.`);
  }

  return parts.join(" ");
}

function updateLinks() {
  const message = buildWhatsappMessage();
  const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll(".js-whatsapp").forEach((link) => {
    link.href = whatsappUrl;
  });

  document.querySelectorAll(".js-pay-link").forEach((link) => {
    link.href = settings.paymentUrl;
  });

  if (selectedFlavorLabel) {
    selectedFlavorLabel.textContent = selectedFlavor;
  }
}

[orderName, orderPhone, orderAddress, orderNotes].forEach((field) => {
  field?.addEventListener("input", updateLinks);
});

function selectFlavor(card) {
  selectedFlavor = card.dataset.flavor || selectedFlavor;
  menuCards.forEach((item) => {
    const isSelected = item === card;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
  updateLinks();
}

menuCards.forEach((card) => {
  card.addEventListener("click", () => {
    selectFlavor(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectFlavor(card);
    }
  });
});

updateLinks();

const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
