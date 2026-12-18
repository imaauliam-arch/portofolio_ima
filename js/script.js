const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("ima-theme");
if (savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;

function updateThemeIcon() {
  const isLight = root.dataset.theme === "light";
  themeIcon.textContent = isLight ? "☾" : "☀";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
}
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("ima-theme", root.dataset.theme);
  updateThemeIcon();
});

const header = document.getElementById("header");
function handleHeader() {
  header.classList.toggle("scrolled", window.scrollY > 20);
}
window.addEventListener("scroll", handleHeader, { passive: true });
handleHeader();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", open);
  document.body.classList.toggle("menu-open", open);
});

document.querySelectorAll(".nav-links > a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

/* Scroll reveal — with a fallback so effects still work in browsers
   where IntersectionObserver behaves unexpectedly. */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -8% 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));
} else {
  revealElements.forEach(el => el.classList.add("visible"));
}

/* Make sure anything already in the first viewport appears immediately. */
requestAnimationFrame(() => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * .92) {
      el.classList.add("visible");
    }
  });
});


/* =====================================
   PROJECT DETAIL DATA
===================================== */



/* =====================================
   OPEN PROJECT DETAIL MODAL
===================================== */

const projectModal = document.getElementById("projectModal");

const openProjectButtons = document.querySelectorAll(".open-project");

const closeProjectButton = document.getElementById("closeProjectModal");

const projectOverlay = document.getElementById("projectModalOverlay");


function openProjectDetail(projectKey) {
  const project = projectDetails[projectKey];

  if (!project || !projectModal) return;

  document.getElementById("modalCategory").textContent = project.category;
  document.getElementById("modalYear").textContent = project.year;
  document.getElementById("modalVisualText").textContent = project.visual;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.description;
  document.getElementById("modalAbout").textContent = project.about;
  document.getElementById("modalRole").textContent = project.role;

  // FEATURES
  const featureContainer = document.getElementById("modalFeatures");
  featureContainer.innerHTML = "";

  project.features.forEach(feature => {
    const li = document.createElement("li");
    li.textContent = feature;
    featureContainer.appendChild(li);
  });

  // TOOLS
  const toolContainer = document.getElementById("modalTools");
  toolContainer.innerHTML = "";

  project.tools.forEach(tool => {
    const span = document.createElement("span");
    span.textContent = tool;
    toolContainer.appendChild(span);
  });

  projectModal.classList.add("active");
  document.body.style.overflow = "hidden";
}


function closeProjectDetail() {
  if (!projectModal) return;

  projectModal.classList.remove("active");
  document.body.style.overflow = "";
}


// OPEN BUTTONS
openProjectButtons.forEach(button => {
  button.addEventListener("click", () => {
    const projectKey = button.dataset.project;
    openProjectDetail(projectKey);
  });
});


// CLOSE BUTTON
if (closeProjectButton) {
  closeProjectButton.addEventListener("click", closeProjectDetail);
}


// CLOSE WHEN CLICKING OUTSIDE
if (projectOverlay) {
  projectOverlay.addEventListener("click", closeProjectDetail);
}


// CLOSE WITH ESCAPE
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProjectDetail();
  }
});


/* =====================================
   SEE MORE PROJECTS
===================================== */


const modal = document.getElementById("projectModal");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const modalGithub = document.getElementById("modalGithub");
const modalDemo = document.getElementById("modalDemo");


function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll(".close-modal").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

document.querySelectorAll(".cert-view").forEach(button => {
  button.addEventListener("click", () => showToast(`${button.dataset.cert}: replace the placeholder certificate image/details.`));
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

document.querySelectorAll('a[href="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    showToast("Replace this placeholder link with your real URL.");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

/* Contact selector — keeps the original portfolio styling unchanged. */
const contactEmailDisplay = document.getElementById("contact-email");
const contactLinks = document.querySelectorAll(".contact-link");

contactLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    contactLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");

    const value = link.dataset.value;
    const destination = link.dataset.link;

    contactEmailDisplay.innerHTML = `${value} <span>↗</span>`;
    contactEmailDisplay.href = destination;
    contactEmailDisplay.target = destination.startsWith("mailto:")
      ? "_self"
      : "_blank";
  });
});


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */
document.querySelectorAll('.nav-links > a, .brand, .hero-actions a[href^="#"], .footer a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();

    const headerOffset = header ? header.offsetHeight : 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset + 1;

    window.scrollTo({
      top: targetTop,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  });
});

/* =========================================================
   MANUAL CERTIFICATE DRAG / SWIPE
   No autoplay — user controls the movement.
========================================================= */
const certificateCarousel = document.getElementById("certificateCarousel");

if (certificateCarousel) {
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  certificateCarousel.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    isDragging = true;
    moved = false;
    startX = event.clientX;
    startScrollLeft = certificateCarousel.scrollLeft;
    certificateCarousel.setPointerCapture?.(event.pointerId);
    certificateCarousel.classList.add("is-dragging");
  });

  certificateCarousel.addEventListener("pointermove", event => {
    if (!isDragging) return;

    const distance = event.clientX - startX;

    if (Math.abs(distance) > 5) {
      moved = true;
      certificateCarousel.scrollLeft = startScrollLeft - distance;
    }
  });

  const stopDragging = event => {
    if (!isDragging) return;

    isDragging = false;
    certificateCarousel.classList.remove("is-dragging");

    if (event.pointerId !== undefined) {
      certificateCarousel.releasePointerCapture?.(event.pointerId);
    }
  };

  certificateCarousel.addEventListener("pointerup", stopDragging);
  certificateCarousel.addEventListener("pointercancel", stopDragging);
  certificateCarousel.addEventListener("mouseleave", event => {
    if (isDragging && event.buttons === 0) stopDragging(event);
  });

  /* Prevent accidental clicks after a drag. */
  certificateCarousel.addEventListener("click", event => {
    if (moved) {
      event.preventDefault();
      event.stopPropagation();
      moved = false;
    }
  }, true);
}


/* =========================================================
   SCROLL PROGRESS + BACKGROUND PARALLAX
========================================================= */
const scrollProgress = document.getElementById("scrollProgress");
const ambientBlobs = document.querySelectorAll(".ambient-blob");

let scrollTicking = false;

function updateScrollEffects() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

  if (scrollProgress) {
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  /* Tiny parallax movement — enough to make scrolling feel alive. */
  ambientBlobs.forEach((blob, index) => {
    const speed = [0.035, -0.025, 0.018][index] || 0.02;
    const offset = window.scrollY * speed;
    blob.style.marginTop = `${offset}px`;
  });

  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    requestAnimationFrame(updateScrollEffects);
    scrollTicking = true;
  }
}, { passive: true });

updateScrollEffects();

/* Desktop wheel over certificates becomes horizontal only when there is
   horizontal room to scroll. */
if (certificateCarousel) {
  certificateCarousel.addEventListener("wheel", event => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

    const canScrollLeft = certificateCarousel.scrollLeft > 0;
    const canScrollRight =
      certificateCarousel.scrollLeft + certificateCarousel.clientWidth <
      certificateCarousel.scrollWidth - 1;

    if ((event.deltaY < 0 && canScrollLeft) || (event.deltaY > 0 && canScrollRight)) {
      event.preventDefault();
      certificateCarousel.scrollLeft += event.deltaY;
    }
  }, { passive: false });
}

/* Keep navigation visible at all scroll positions. */
const fixedHeader = document.querySelector(".site-header");
if (fixedHeader) {
  fixedHeader.style.position = "fixed";
  fixedHeader.style.top = "0";
  fixedHeader.style.left = "0";
  fixedHeader.style.right = "0";
  fixedHeader.style.zIndex = "2000";
}
