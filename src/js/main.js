import { animate, inView, stagger } from "motion";
import { renderCollectionCards } from "./components/collections.js";
import { renderConnectivityCards } from "./components/connectivity.js";
import { renderReminders } from "./components/health.js";
import { renderCheckoutModal } from "./components/checkout.js";

document.addEventListener("DOMContentLoaded", () => {
  // Inicializa componentes no DOM
  const modalRoot = document.getElementById("modal-root");
  if (modalRoot) {
    modalRoot.innerHTML = renderCheckoutModal();
  }

  const collectionContainer = document.getElementById("collection-cards-container");
  if (collectionContainer) {
    collectionContainer.innerHTML = renderCollectionCards();
  }

  const connectivityContainer = document.getElementById("connectivity-cards-container");
  if (connectivityContainer) {
    connectivityContainer.innerHTML = renderConnectivityCards();
  }

  const remindersContainer = document.getElementById("reminders-container");
  if (remindersContainer) {
    remindersContainer.innerHTML = renderReminders();
  }

  // Lógica do Modal de Checkout
  const buyButtons = document.querySelectorAll('button[aria-label*="Comprar"], button[aria-label*="Buy Now"]');
  const modal = document.getElementById("checkout-modal");
  const backdrop = document.getElementById("modal-backdrop");
  const content = document.getElementById("modal-content");
  const closeBtn = document.getElementById("close-checkout");

  function openModal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    
    animate(backdrop, { opacity: [0, 1] }, { duration: 0.4 });
    animate(content, { opacity: [0, 1], scale: [0.9, 1], y: [20, 0] }, { duration: 0.5, easing: "ease-out" });
  }

  function closeModal() {
    animate(backdrop, { opacity: 0 }, { duration: 0.3 });
    animate(content, { opacity: 0, scale: 0.9, y: 20 }, { duration: 0.3 }).finished.then(() => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
  }

  buyButtons.forEach(btn => btn.addEventListener("click", openModal));
  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", closeModal);

  // PIX Key Copy Logic
  const copyBtn = document.getElementById("copy-pix-key");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const pixKey = "00020126360014BR.GOV.BCB.PIX0114+55119999999995204000053039865405187.005802BR5920AERO_PRO_SMARTWATCH6009SAO_PAULO62070503***6304ABCD";
      navigator.clipboard.writeText(pixKey).then(() => {
        animate(copyStatus, { opacity: [0, 1] }, { duration: 0.3 });
        setTimeout(() => animate(copyStatus, { opacity: 0 }, { duration: 0.3 }), 2000);
      });
    });
  }

  // Configura animações baseadas no Motion (Vanilla)
  
  // 1. Hero Section Fade In
  const heroContent = document.querySelectorAll(".hero-animate");
  if (heroContent.length) {
    animate(
      heroContent,
      { opacity: [0, 1], y: [30, 0] },
      { duration: 0.8, delay: stagger(0.1), easing: "ease-out" }
    );
  }

  // 2. Imagem Hero
  const heroImage = document.querySelector(".hero-image-animate");
  if (heroImage) {
    animate(
      heroImage,
      { opacity: [0, 1], scale: [0.95, 1] },
      { duration: 1.2, delay: 0.3, easing: "ease-out" }
    );
  }

  // 3. Stagger em Coleções ao dar scroll
  inView("#collection-cards-container", (info) => {
    animate(
      ".motion-stagger-item",
      { opacity: [0, 1], y: [30, 0] },
      { duration: 0.6, delay: stagger(0.15), easing: "ease-out" }
    );
  }, { margin: "-100px" });

  // 4. Stagger em Conectividade ao dar scroll
  inView("#connectivity-cards-container", (info) => {
    animate(
      ".motion-stagger-item-conn",
      { opacity: [0, 1], y: [30, 0] },
      { duration: 0.6, delay: stagger(0.15), easing: "ease-out" }
    );
  }, { margin: "-100px" });

  // 5. Fade In genérico para outras seções (Saúde, Tech Specs)
  inView(".fade-in-section", (info) => {
    animate(
      info.target,
      { opacity: [0, 1], y: [40, 0] },
      { duration: 0.8, easing: "ease-out" }
    );
  }, { margin: "-100px" });
});
