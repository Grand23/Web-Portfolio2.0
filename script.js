const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
    }
  });
}

if (themeToggle) {
  const themeLabel = themeToggle.querySelector(".theme-toggle-label");
  const themeSymbol = themeToggle.querySelector(".theme-symbol");

  function applyTheme(theme, persist = false) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isDark ? "#1b211c" : "#f3f0e8";

    if (themeLabel) themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    if (themeSymbol) themeSymbol.textContent = isDark ? "☀" : "☾";

    if (persist) {
      try {
        localStorage.setItem("theme", theme);
      } catch (error) {
        console.warn("Could not save the theme preference.", error);
      }
    }

    if (menuButton && navLinks) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
    }
  }

  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme, true);
  });
}

const copyEmailButton = document.querySelector(".copy-email");
const copyToast = document.querySelector(".copy-toast");
let copyToastTimer = 0;

if (copyEmailButton && copyToast) {
  copyEmailButton.addEventListener("click", async () => {
    const email = copyEmailButton.dataset.email;
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyToast.textContent = "Copied!";
    } catch (error) {
      console.error("Could not copy the email address.", error);
      copyToast.textContent = "Copy failed. Select the email address to copy it.";
    }

    copyToast.classList.add("is-visible");
    window.clearTimeout(copyToastTimer);
    copyToastTimer = window.setTimeout(() => {
      copyToast.classList.remove("is-visible");
    }, 2400);
  });
}

const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')]
  .filter((link) => ["about", "work", "journey"].includes(link.hash.slice(1)));
const observedSections = sectionLinks
  .map((link) => document.getElementById(link.hash.slice(1)))
  .filter((section) => section);

if (observedSections.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const activeEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!activeEntry) return;

    sectionLinks.forEach((link) => {
      const isActive = link.hash === `#${activeEntry.target.id}`;
      if (isActive) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "location");
      } else {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      }
    });
  }, { rootMargin: "-15% 0px -70% 0px" });

  observedSections.forEach((section) => sectionObserver.observe(section));
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealGroups = [
  [".hero-copy > *", 75],
  [".hero-portrait", 0],
  [".intro-grid > *", 90],
  [".section-heading", 0],
  [".project-card", 110],
  [".skills-grid > *", 100],
  [".journey-column", 130],
  [".contact-inner > *:not(.contact-orbit)", 80],
];

if (!reducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

  document.documentElement.classList.add("has-scroll-reveal");
  revealGroups.forEach(([selector, stagger]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${index * stagger}ms`);
      const spiralDirection = index % 2 === 0 ? -1 : 1;
      element.style.setProperty("--spiral-x", `${spiralDirection * (24 + (index % 3) * 8)}px`);
      element.style.setProperty("--spiral-turn", `${spiralDirection * (6 + (index % 3) * 2)}deg`);
      revealObserver.observe(element);
    });
  });
}

if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".hero-portrait, .project-card").forEach((surface) => {
    const visualSurface = surface.matches(".project-card")
      ? surface.querySelector(".project-visual")
      : surface.querySelector(".portrait-frame");
    if (!visualSurface) return;

    const glare = document.createElement("span");
    glare.className = "tilt-glare";
    glare.setAttribute("aria-hidden", "true");
    visualSurface.append(glare);
    surface.classList.add("three-d-surface");

    surface.addEventListener("pointermove", (event) => {
      const bounds = surface.getBoundingClientRect();
      const visualBounds = visualSurface.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const tiltX = (0.5 - y) * 9;
      const tiltY = (x - 0.5) * 11;
      const pointerX = (event.clientX - visualBounds.left) / visualBounds.width;
      const pointerY = (event.clientY - visualBounds.top) / visualBounds.height;

      surface.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      surface.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      visualSurface.style.setProperty("--pointer-x", `${(pointerX * 100).toFixed(1)}%`);
      visualSurface.style.setProperty("--pointer-y", `${(pointerY * 100).toFixed(1)}%`);
      surface.classList.add("is-tilting");
      visualSurface.classList.add("is-tilting");
    });

    surface.addEventListener("pointerleave", () => {
      surface.style.setProperty("--tilt-x", "0deg");
      surface.style.setProperty("--tilt-y", "0deg");
      visualSurface.classList.remove("is-tilting");
      surface.classList.remove("is-tilting");
    });
  });
}

const progressBar = document.querySelector(".scroll-progress span");
let progressFrame = 0;

function updateScrollProgress() {
  if (!progressBar || progressFrame) return;

  progressFrame = window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    const boundedProgress = Math.min(1, Math.max(0, progress));
    progressBar.style.transform = `scaleX(${boundedProgress})`;
    progressFrame = 0;
  });
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
