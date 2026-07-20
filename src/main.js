import "./styles.css";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;

if (!contactEmail) {
  throw new Error("VITE_CONTACT_EMAIL is required. Add it to your .env file.");
}

const emailLink = document.querySelector("[data-email-link]");
const emailText = document.querySelector("[data-email-text]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const header = document.querySelector("[data-header]");

emailLink.href = `mailto:${contactEmail}`;
emailText.textContent = contactEmail;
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

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

let previousScrollY = window.scrollY;

window.addEventListener(
  "scroll",
  () => {
    const currentScrollY = window.scrollY;
    header.classList.toggle("is-scrolled", currentScrollY > 20);
    header.classList.toggle(
      "is-hidden",
      currentScrollY > previousScrollY && currentScrollY > 180 && !nav.classList.contains("is-open"),
    );
    previousScrollY = currentScrollY;
  },
  { passive: true },
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const resumeModal = document.querySelector("[data-resume-modal]");
const resumeModalOpen = document.querySelector("[data-resume-modal-open]");
const resumeModalCloseButtons = resumeModal.querySelectorAll("[data-resume-modal-close]");

const closeResumeModal = () => {
  resumeModal.close();
};

resumeModalOpen.addEventListener("click", () => {
  resumeModal.showModal();
  document.body.classList.add("resume-modal-open");
});

resumeModalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeResumeModal);
});

resumeModal.addEventListener("click", (event) => {
  if (event.target === resumeModal) closeResumeModal();
});

resumeModal.addEventListener("close", () => {
  document.body.classList.remove("resume-modal-open");
  resumeModalOpen.focus();
});

document.querySelector("[data-placeholder-link]")?.addEventListener("click", (event) => {
  event.preventDefault();
  window.alert("Add your LinkedIn profile URL in index.html before publishing.");
});
