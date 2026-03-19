const header = document.getElementById("siteHeader");
const menuOverlay = document.getElementById("menuOverlay");
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
let lastFocused = null;

const contactDrawer = document.getElementById("contactDrawer");
const contactToggle = document.getElementById("contactToggle");
let lastFocusedContact = null;

const subscribeDrawer = document.getElementById("subscribeDrawer");
const subscribeToggle = document.getElementById("subscribeToggle");
const subscribeUrl = document.getElementById("subscribeUrl");
let lastFocusedSubscribe = null;

function setHeaderState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

function setMenuOpen(isOpen) {
  if (!menuOverlay || !menuToggle) return;

  if (isOpen) {
    setContactOpen(false);
    setSubscribeOpen(false);
  }
  document.body.classList.toggle("menu-open", isOpen);
  menuOverlay.setAttribute("aria-hidden", String(!isOpen));
  menuToggle.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTarget =
      menuOverlay.querySelector("[data-menu-close]") ||
      menuOverlay.querySelector("a,button,[tabindex]:not([tabindex='-1'])");
    if (focusTarget instanceof HTMLElement) focusTarget.focus();
  } else {
    if (lastFocused) lastFocused.focus();
    lastFocused = null;
  }
}

function setContactOpen(isOpen) {
  if (!contactDrawer || !contactToggle) return;

  if (isOpen) {
    setMenuOpen(false);
    setSubscribeOpen(false);
  }
  document.body.classList.toggle("contact-open", isOpen);
  contactDrawer.setAttribute("aria-hidden", String(!isOpen));
  contactToggle.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    lastFocusedContact = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTarget =
      contactDrawer.querySelector("[data-contact-close]") ||
      contactDrawer.querySelector("input,select,textarea,button,a,[tabindex]:not([tabindex='-1'])");
    if (focusTarget instanceof HTMLElement) focusTarget.focus();
  } else {
    if (lastFocusedContact) lastFocusedContact.focus();
    lastFocusedContact = null;
  }
}

function setSubscribeOpen(isOpen) {
  if (!subscribeDrawer || !subscribeToggle) return;

  if (isOpen) {
    setMenuOpen(false);
    setContactOpen(false);
  }

  document.body.classList.toggle("subscribe-open", isOpen);
  subscribeDrawer.setAttribute("aria-hidden", String(!isOpen));
  subscribeToggle.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    lastFocusedSubscribe = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (subscribeUrl) subscribeUrl.textContent = window.location.href;
    const focusTarget =
      subscribeDrawer.querySelector(".subscribe-input") ||
      subscribeDrawer.querySelector("[data-subscribe-close]") ||
      subscribeDrawer.querySelector("input,button,a,[tabindex]:not([tabindex='-1'])");
    if (focusTarget instanceof HTMLElement) focusTarget.focus();
  } else {
    if (lastFocusedSubscribe) lastFocusedSubscribe.focus();
    lastFocusedSubscribe = null;
  }
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle?.addEventListener("click", () => setMenuOpen(true));
menuClose?.addEventListener("click", () => setMenuOpen(false));

menuOverlay?.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  if (target.matches("[data-menu-close]")) setMenuOpen(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setMenuOpen(false);
    setContactOpen(false);
    setSubscribeOpen(false);
    setProjectsPopupOpen(false);
  }
});

contactToggle?.addEventListener("click", () => setContactOpen(true));
contactDrawer?.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  if (target.matches("[data-contact-close]")) setContactOpen(false);
});

subscribeToggle?.addEventListener("click", () => setSubscribeOpen(true));
subscribeDrawer?.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  if (target.matches("[data-subscribe-close]")) setSubscribeOpen(false);
});

// Our Projects popup
const projectsPopup = document.getElementById("projectsPopup");
const exploreProjectsBtn = document.getElementById("exploreProjectsBtn");
const projectsPopupProgressFill = document.getElementById("projectsPopupProgressFill");
const projectsPopupMain = projectsPopup?.querySelector(".projects-popup-main");

function setProjectsPopupOpen(isOpen) {
  if (!projectsPopup) return;
  projectsPopup.classList.toggle("is-open", isOpen);
  projectsPopup.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("projects-popup-open", isOpen);
  if (isOpen) {
    updateProjectsPopupProgress();
    const firstFocus = projectsPopup.querySelector(".projects-popup-close, [data-close-popup], a, button");
    if (firstFocus instanceof HTMLElement) firstFocus.focus();
  }
}

function updateProjectsPopupProgress() {
  if (!projectsPopupMain || !projectsPopupProgressFill) return;
  const el = projectsPopupMain;
  const max = el.scrollHeight - el.clientHeight;
  if (max <= 0) {
    projectsPopupProgressFill.style.height = "100%";
    return;
  }
  const pct = (el.scrollTop / max) * 100;
  projectsPopupProgressFill.style.height = pct + "%";
  projectsPopup?.querySelector(".projects-popup-progress")?.setAttribute("aria-valuenow", String(Math.round(pct)));
}

exploreProjectsBtn?.addEventListener("click", () => setProjectsPopupOpen(true));
projectsPopup?.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  if (target.matches("[data-close-popup]") || target.closest("[data-close-popup]")) setProjectsPopupOpen(false);
});
projectsPopupMain?.addEventListener("scroll", updateProjectsPopupProgress, { passive: true });

const elements = document.querySelectorAll(".fade-in");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          io.unobserve(entry.target);
        }
      });
    },
    { root: null, threshold: 0.15 }
  );

  elements.forEach((el) => io.observe(el));
} else {
  // Fallback
  function revealOnScroll() {
    elements.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) el.classList.add("active");
    });
  }
  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll, { passive: true });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Projects slider
const projectsSlider = document.getElementById("projects-slider");
const sliderTrack = document.getElementById("sliderTrack");
const sliderPrev = document.getElementById("sliderPrev");
const sliderNext = document.getElementById("sliderNext");
const sliderProgressFill = document.getElementById("sliderProgressFill");

if (projectsSlider && "IntersectionObserver" in window) {
  const sliderIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.12 }
  );
  sliderIo.observe(projectsSlider);
}

function updateSliderProgress() {
  if (!sliderTrack || !sliderProgressFill) return;
  const max = sliderTrack.scrollWidth - sliderTrack.clientWidth;
  if (max <= 0) {
    sliderProgressFill.style.width = "100%";
    return;
  }
  const pct = Math.round((sliderTrack.scrollLeft / max) * 100);
  sliderProgressFill.style.width = pct + "%";
  sliderTrack.closest(".projects-slider")?.querySelector("[role='progressbar']")?.setAttribute("aria-valuenow", String(pct));
}

function sliderGo(direction) {
  if (!sliderTrack) return;
  const card = sliderTrack.querySelector(".slider-item");
  const step = card ? card.offsetWidth + 40 : 620;
  const next = direction === "next" ? sliderTrack.scrollLeft + step : sliderTrack.scrollLeft - step;
  sliderTrack.scrollTo({ left: Math.max(0, next), behavior: "smooth" });
}

if (sliderTrack) {
  sliderTrack.addEventListener("scroll", updateSliderProgress, { passive: true });
  updateSliderProgress();
}
sliderPrev?.addEventListener("click", () => sliderGo("prev"));
sliderNext?.addEventListener("click", () => sliderGo("next"));

// Testimonials slider
const testimonialsSection = document.getElementById("testimonials");
const testimonialsTrack = document.getElementById("testimonialsTrack");
const testimonialsPrev = document.getElementById("testimonialsPrev");
const testimonialsNext = document.getElementById("testimonialsNext");
const testimonialsProgressFill = document.getElementById("testimonialsProgressFill");

if (testimonialsSection && "IntersectionObserver" in window) {
  const testimonialsIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.12 }
  );
  testimonialsIo.observe(testimonialsSection);
}

function updateTestimonialsProgress() {
  if (!testimonialsTrack || !testimonialsProgressFill) return;
  const max = testimonialsTrack.scrollWidth - testimonialsTrack.clientWidth;
  if (max <= 0) {
    testimonialsProgressFill.style.width = "100%";
    return;
  }
  const pct = Math.round((testimonialsTrack.scrollLeft / max) * 100);
  testimonialsProgressFill.style.width = pct + "%";
  testimonialsTrack
    .closest(".testimonials")
    ?.querySelector(".testimonials-progress")
    ?.setAttribute("aria-valuenow", String(pct));
}

function testimonialsGo(direction) {
  if (!testimonialsTrack) return;
  const card = testimonialsTrack.querySelector(".testimonial-card");
  const step = card ? card.offsetWidth + 32 : 520;
  const next = direction === "next" ? testimonialsTrack.scrollLeft + step : testimonialsTrack.scrollLeft - step;
  testimonialsTrack.scrollTo({ left: Math.max(0, next), behavior: "smooth" });
}

if (testimonialsTrack) {
  testimonialsTrack.addEventListener("scroll", updateTestimonialsProgress, { passive: true });
  updateTestimonialsProgress();
}
testimonialsPrev?.addEventListener("click", () => testimonialsGo("prev"));
testimonialsNext?.addEventListener("click", () => testimonialsGo("next"));

// Featured project: peek carousel (left/center/right) + content over image
const featuredContents = document.querySelectorAll(".featured-slide-content");
const featuredPeekLeft = document.getElementById("featuredPeekLeft");
const featuredPeekCenter = document.getElementById("featuredPeekCenter");
const featuredPeekRight = document.getElementById("featuredPeekRight");
const featuredCurrentEl = document.getElementById("featuredCurrent");
const featuredTotalEl = document.getElementById("featuredTotal");
const featuredPrev = document.getElementById("featuredPrev");
const featuredNext = document.getElementById("featuredNext");

let featuredIndex = 0;
const featuredTotal = featuredContents?.length ?? 0;

function setFeaturedSlide(index) {
  if (featuredTotal <= 0) return;
  featuredIndex = (index % featuredTotal + featuredTotal) % featuredTotal;

  featuredContents?.forEach((el, i) => {
    el.classList.toggle("active", i === featuredIndex);
  });

  const prevSlide = (featuredIndex - 1 + featuredTotal) % featuredTotal;
  const nextSlide = (featuredIndex + 1) % featuredTotal;
  [featuredPeekLeft, featuredPeekCenter, featuredPeekRight].forEach((el, i) => {
    if (!el) return;
    el.classList.remove("slide-0", "slide-1", "slide-2", "slide-3");
    const slide = i === 0 ? prevSlide : i === 1 ? featuredIndex : nextSlide;
    el.classList.add("slide-" + slide);
  });

  if (featuredCurrentEl) featuredCurrentEl.textContent = String(featuredIndex + 1);
  if (featuredTotalEl) featuredTotalEl.textContent = String(featuredTotal);
}

if (featuredTotal > 0) {
  setFeaturedSlide(0);
  featuredPrev?.addEventListener("click", () => setFeaturedSlide(featuredIndex - 1));
  featuredNext?.addEventListener("click", () => setFeaturedSlide(featuredIndex + 1));
}
