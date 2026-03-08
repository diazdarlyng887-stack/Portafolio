const cursorGlow = document.querySelector(".cursor-glow");
const heroSection = document.getElementById("hero");
const parallaxOrbs = document.querySelectorAll(".hero__orb");
const tiltElements = document.querySelectorAll("[data-tilt]");
const observedElements = document.querySelectorAll("[data-observe]");
const counterElements = document.querySelectorAll("[data-counter]");
const yearSpan = document.getElementById("year");
const heroCta = document.getElementById("hero-cta");
const heroSecondary = document.getElementById("hero-secondary");

if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

window.addEventListener("pointermove", (event) => {
  if (!cursorGlow) return;
  const { clientX, clientY } = event;
  cursorGlow.style.opacity = "1";
  cursorGlow.style.transform = `translate(${clientX}px, ${clientY}px)`;
});

window.addEventListener("pointerleave", () => {
  if (!cursorGlow) return;
  cursorGlow.style.opacity = "0";
});

if (heroSection && parallaxOrbs.length) {
  heroSection.addEventListener("pointermove", (event) => {
    const rect = heroSection.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    parallaxOrbs.forEach((orb, index) => {
      const depth = (index + 1) * 20;
      const translateX = -x * depth;
      const translateY = -y * depth;
      orb.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;
    });
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  observedElements.forEach((el) => observer.observe(el));
} else {
  observedElements.forEach((el) => el.classList.add("is-visible"));
}

function animateCounter(el) {
  const target = Number(el.getAttribute("data-counter") || "0");
  if (!target || Number.isNaN(target)) return;

  let start = 0;
  const duration = 1200;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = String(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (!el.dataset.animated) {
            animateCounter(el);
            el.dataset.animated = "true";
          }
          counterObserver.unobserve(el);
        }
      });
    },
    {
      threshold: 0.4,
    }
  );

  counterElements.forEach((el) => counterObserver.observe(el));
} else {
  counterElements.forEach((el) => animateCounter(el));
}

tiltElements.forEach((el) => {
  const maxTilt = 10;
  const maxTranslate = 10;

  function handlePointerMove(event) {
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateX = y * -maxTilt;
    const rotateY = x * maxTilt;
    const translateX = x * maxTranslate;
    const translateY = y * maxTranslate;

    el.style.transform = `
      perspective(900px)
      translate3d(${translateX}px, ${translateY}px, 0)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
    `;
  }

  function resetTilt() {
    el.style.transform = "perspective(900px) translate3d(0, 0, 0) rotateX(0) rotateY(0)";
  }

  el.addEventListener("pointermove", handlePointerMove);
  el.addEventListener("pointerleave", resetTilt);
});

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  const headerOffset = 80;
  const rect = section.getBoundingClientRect();
  const offsetTop = rect.top + window.scrollY - headerOffset;

  window.scrollTo({
    top: offsetTop,
    behavior: "smooth",
  });
}

if (heroCta) {
  heroCta.addEventListener("click", () => scrollToSection("projects"));
}

if (heroSecondary) {
  heroSecondary.addEventListener("click", () => scrollToSection("about"));
}

const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 80}ms`;
  card.dataset.observe = "";
});

