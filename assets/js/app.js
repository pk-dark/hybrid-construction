// Hybrid Constructions — interactions
document.addEventListener("DOMContentLoaded", () => {
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);
  const header = document.querySelector(".header");
  const updateScrollProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  const revealTargets = document.querySelectorAll(
    ".stats, .section-head, .service-card, .feature-content, .project-card, .nri-inner, .steps > div, .cta-strip"
  );
  revealTargets.forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
  });
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: .12, rootMargin: "0px 0px -45px" });
    revealTargets.forEach(element => revealObserver.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("is-visible"));
  }

  const hero = document.querySelector(".hero");
  if (hero && window.matchMedia("(pointer:fine)").matches) {
    hero.addEventListener("pointermove", event => {
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
      hero.style.setProperty("--my", `${event.clientY - bounds.top}px`);
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) menuButton.addEventListener("click", () => nav.classList.toggle("open"));

  const heroVideo = document.querySelector(".hero-video");
  document.getElementById("heroPause")?.addEventListener("click", () => heroVideo?.pause());
  document.getElementById("heroPlay")?.addEventListener("click", () => heroVideo?.play());

  // Portfolio filters
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach(card => { card.hidden = filter !== "all" && card.dataset.category !== filter; });
  }));

  // Project image lightbox
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lightboxImage = lightbox.querySelector("img");
    document.querySelectorAll(".portfolio-grid .project-card img").forEach(img => {
      img.addEventListener("click", () => { lightboxImage.src = img.src; lightbox.classList.add("open"); });
    });
    lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.classList.remove("open"));
    lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.classList.remove("open"); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") lightbox.classList.remove("open"); });
  }

  // Indicative construction estimator — update these illustrative rates after company approval.
  const areaInput = document.getElementById("area");
  if (areaInput) {
    const floors = document.getElementById("floors");
    const location = document.getElementById("location");
    const amount = document.getElementById("estimateAmount");
    const summary = document.getElementById("estimateSummary");
    const whatsapp = document.getElementById("quoteWhatsapp");
    const formatLakhs = value => `₹${(value / 100000).toFixed(1)}L`;
    const updateEstimate = () => {
      const area = Math.max(0, Number(areaInput.value) || 0);
      const floorFactor = Number(floors.value);
      const rate = Number(document.querySelector('input[name="tier"]:checked').value);
      const base = area * rate * floorFactor;
      const low = base * 0.9, high = base * 1.08;
      amount.textContent = `${formatLakhs(low)} – ${formatLakhs(high)}`;
      summary.textContent = `${area.toLocaleString("en-IN")} sq. ft. · ${floors.options[floors.selectedIndex].text} · ${document.querySelector('input[name="tier"]:checked').parentElement.querySelector("b").textContent} finish · ${location.value}`;
      const message = `Hello Hybrid Constructions, I used your website estimator. Please share a detailed quotation.\nBuilt-up area: ${area} sq. ft.\nFloors: ${floors.options[floors.selectedIndex].text}\nLocation: ${location.value}\nFinish: ${document.querySelector('input[name="tier"]:checked').parentElement.querySelector("b").textContent}\nIndicative range: ${formatLakhs(low)} – ${formatLakhs(high)}\nPlease arrange a consultation.`;
      whatsapp.href = `https://wa.me/918056661866?text=${encodeURIComponent(message)}`;
    };
    [areaInput, floors, location, ...document.querySelectorAll('input[name="tier"]')].forEach(el => el.addEventListener("input", updateEstimate));
    updateEstimate();
  }

  // Contact form builds a WhatsApp enquiry; no backend/database is implied.
  const contactForm = document.getElementById("contactForm");
  if (contactForm) contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const message = `New website enquiry\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email") || "Not provided"}\nService: ${data.get("service")}\nDetails: ${data.get("message") || "Not provided"}`;
    window.open(`https://wa.me/918056661866?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});