
// ==========================================
// ANGÉLICA REGINA - CONFIGURAÇÕES
// ==========================================

const WHATSAPP_NUMBER = "554688162865";

const DEFAULT_MESSAGE =
  "Olá! Acessei o site da Angélica Regina e gostaria de consultar o cardápio e fazer um pedido para delivery.";

// ==========================================
// WHATSAPP
// ==========================================

const whatsappUrl =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = whatsappUrl;
});

// ==========================================
// MENU MOBILE
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });
}

// ==========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
