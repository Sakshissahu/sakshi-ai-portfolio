import "./styles.css";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "sakshisahu3315@gmail.com";
const emailLink = document.querySelector("[data-email-link]");
const emailText = document.querySelector("[data-email-text]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const header = document.querySelector("[data-header]");

if (emailLink) emailLink.href = `mailto:${contactEmail}`;
if (emailText) emailText.textContent = contactEmail;
document.querySelector("[data-year]").textContent = new Date().getFullYear();

const closeNavigation = () => {
  navToggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("is-open");
  document.body.classList.remove("nav-open");
};

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("nav-open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

let previousScrollY = window.scrollY;
window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  header.classList.toggle("is-scrolled", currentScrollY > 20);
  header.classList.toggle("is-hidden", currentScrollY > previousScrollY && currentScrollY > 180 && !nav.classList.contains("is-open"));
  previousScrollY = currentScrollY;
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

let lastFocusedElement = null;
const dialogs = [...document.querySelectorAll("dialog.portfolio-modal")];

const openModal = (dialog) => {
  if (!dialog || dialog.open) return;
  lastFocusedElement = document.activeElement;
  dialog.showModal();
  document.body.classList.add("modal-open");
  dialog.querySelector("[data-modal-close]")?.focus();
};

const closeModal = (dialog) => {
  if (!dialog?.open) return;
  dialog.close();
};

document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => openModal(document.getElementById(trigger.dataset.modalOpen)));
});

dialogs.forEach((dialog) => {
  dialog.querySelectorAll("[data-modal-close]").forEach((button) => button.addEventListener("click", () => closeModal(dialog)));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeModal(dialog);
  });
  dialog.addEventListener("close", () => {
    if (!dialogs.some((item) => item.open)) document.body.classList.remove("modal-open");
    lastFocusedElement?.focus();
  });
});
