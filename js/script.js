/* ==========================================================
   PORTFOLIO INTERACTIONS
   One modal, one mobile menu, guarded optional elements.
========================================================== */
const root = document.documentElement;
const body = document.body;

/* THEME */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");
try {
  const savedTheme = localStorage.getItem("ima-theme");
  if (savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;
} catch (_) { /* Storage may be unavailable in private browsing. */ }

function updateThemeIcon() {
  if (!themeToggle || !themeIcon) return;
  const isLight = root.dataset.theme !== "dark";
  themeIcon.textContent = isLight ? "☾" : "☀";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
}
updateThemeIcon();
themeToggle?.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("ima-theme", root.dataset.theme); } catch (_) {}
  updateThemeIcon();
});

/* HEADER + MOBILE NAV */
const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
function handleHeader() {
  header?.classList.toggle("scrolled", window.scrollY > 20);
}
window.addEventListener("scroll", handleHeader, { passive: true });
handleHeader();

function closeMenu() {
  navLinks?.classList.remove("open");
  menuToggle?.classList.remove("active");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open menu");
  body.classList.remove("menu-open");
}
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("open") ?? false;
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  body.classList.toggle("menu-open", isOpen);
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 720) closeMenu();
}, { passive: true });

/* SCROLL REVEAL */
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -5% 0px" });
  revealElements.forEach(el => revealObserver.observe(el));
} else {
  revealElements.forEach(el => el.classList.add("visible"));
}
requestAnimationFrame(() => {
  revealElements.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("visible");
  });
});

/* PROJECT DETAIL MODAL — uses the single detailed modal in index.html */
const projectModal = document.getElementById("projectModal");
const closeProjectButton = document.getElementById("closeProjectModal");
const projectOverlay = document.getElementById("projectModalOverlay");
const previousFocus = { element: null };

function fillText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value ?? "";
}
function openProjectDetail(projectKey) {
  const project = typeof projectDetails !== "undefined" ? projectDetails[projectKey] : null;
  if (!project || !projectModal) return;

  fillText("modalCategory", project.category);
  fillText("modalYear", project.year);
  fillText("modalVisualText", project.visual);
  fillText("modalTitle", project.title);
  fillText("modalDescription", project.description);
  fillText("modalAbout", project.about);
  fillText("modalRole", project.role);

  const featureContainer = document.getElementById("modalFeatures");
  if (featureContainer) {
    featureContainer.replaceChildren(...(project.features || []).map(feature => {
      const li = document.createElement("li");
      li.textContent = feature;
      return li;
    }));
  }
  const toolContainer = document.getElementById("modalTools");
  if (toolContainer) {
    toolContainer.replaceChildren(...(project.tools || []).map(tool => {
      const span = document.createElement("span");
      span.textContent = tool;
      return span;
    }));
  }

  previousFocus.element = document.activeElement;
  projectModal.classList.add("active");
  projectModal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  closeProjectButton?.focus();
}
function closeProjectDetail() {
  if (!projectModal) return;
  projectModal.classList.remove("active");
  projectModal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
  previousFocus.element?.focus?.();
}
document.querySelectorAll(".open-project").forEach(button => {
  button.addEventListener("click", () => openProjectDetail(button.dataset.project));
});
closeProjectButton?.addEventListener("click", closeProjectDetail);
projectOverlay?.addEventListener("click", closeProjectDetail);
projectModal?.querySelector(".project-modal-content")?.addEventListener("click", event => event.stopPropagation());

/* TOAST + OPTIONAL PLACEHOLDER LINKS */
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}
document.querySelectorAll('a[href="#"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showToast("This link has not been added yet.");
  });
});

/* FOOTER YEAR */
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

/* CONTACT SHORTCUTS */
const contactEmailDisplay = document.getElementById("contact-email");
document.querySelectorAll(".contact-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    document.querySelectorAll(".contact-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    const value = link.dataset.value || link.textContent.trim();
    const destination = link.dataset.link || link.getAttribute("href");
    if (!contactEmailDisplay || !destination) return;
    contactEmailDisplay.replaceChildren(document.createTextNode(value + " "));
    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    contactEmailDisplay.appendChild(arrow);
    contactEmailDisplay.href = destination;
    contactEmailDisplay.target = destination.startsWith("mailto:") ? "_self" : "_blank";
    if (contactEmailDisplay.target === "_blank") contactEmailDisplay.rel = "noopener noreferrer";
  });
});

/* SMOOTH IN-PAGE NAVIGATION */
document.querySelectorAll('.nav-links > a, .brand, .hero-actions a[href^="#"], .footer a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    const offset = header?.offsetHeight || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
});

/* KEYBOARD SUPPORT */
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProjectDetail();
    closeMenu();
  }
});
