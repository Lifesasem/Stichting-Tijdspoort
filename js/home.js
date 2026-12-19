// Homepage-script van Tijdspoort. Subpagina's gebruiken js/main.js; dit
// bestand hoort alleen bij index.html.
document.documentElement.classList.add("js");

const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Menu sluiten" : "Menu openen");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Menu openen");
    });
  });
}

document.querySelectorAll('a[aria-disabled="true"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

// Ambient rook en gloed in de hero: draait alleen in beeld, stopt onder
// reduced motion en is met de knop te pauzeren (WCAG 2.2.2).
document.querySelectorAll("[data-loop]").forEach((el) => {
  const btn = el.querySelector("[data-loop-toggle]");
  const state = {
    seen: false,
    held: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };

  const sync = () => {
    el.classList.toggle("is-running", state.seen && !state.held);
    if (btn) {
      btn.textContent = state.held ? "Speel rook af" : "Pauzeer rook";
      btn.setAttribute("aria-pressed", String(state.held));
    }
  };

  if (btn) {
    btn.addEventListener("click", () => {
      state.held = !state.held;
      sync();
    });
  }

  new IntersectionObserver(([entry]) => {
    state.seen = entry.isIntersecting;
    sync();
  }).observe(el);

  sync();
});

// Route-index: de vaste fotolijst volgt de rij waar de bezoeker op staat.
const routeRows = document.querySelectorAll("[data-route-row]");
const frameImages = document.querySelectorAll("[data-route-image]");

if (routeRows.length && frameImages.length) {
  const show = (index) => {
    frameImages.forEach((img, i) => img.classList.toggle("is-active", i === index));
    routeRows.forEach((row, i) => row.classList.toggle("is-current", i === index));
  };

  show(0);

  routeRows.forEach((row, index) => {
    row.addEventListener("pointerenter", () => show(index));
    row.addEventListener("focusin", () => show(index));
  });
}

// Eén onthulling per pagina: de routerijen komen gestaffeld binnen.
const revealTargets = document.querySelectorAll("[data-reveal]");
if (revealTargets.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }),
    { rootMargin: "0px 0px -10% 0px" }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-in"));
}
