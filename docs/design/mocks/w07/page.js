import { press, stagger, reduced } from "./motion-kit.js";

document
  .querySelectorAll(".pill, .detail-toggle, .hero-project")
  .forEach((element) => press(element));
document
  .querySelectorAll(".cert-award a, .image-link")
  .forEach((element) => press(element, { scale: 0.985 }));

let hasEntered = false;
try {
  hasEntered = sessionStorage.getItem("portfolio-w07-entered") === "yes";
  sessionStorage.setItem("portfolio-w07-entered", "yes");
} catch {
  // The page remains usable when browser storage is unavailable.
}
if (!hasEntered && !reduced()) {
  stagger(document.querySelectorAll(".hero-step"), {
    gap: 60,
    distance: 10,
    feel: "flow",
  });
}

document.querySelectorAll(".detail-toggle").forEach((button) => {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    panel.inert = !open;
    panel.classList.toggle("is-open", open);
  });
});

const hero = document.querySelector(".hero");
const art = document.querySelector(".hero-art");
const project = document.querySelector(".hero-project");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let pendingFrame = false;
function updateHero() {
  pendingFrame = false;
  const progress = Math.min(
    1,
    Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight),
  );
  art.style.translate = motionPreference.matches
    ? "none"
    : `0 ${progress * 28}px`;
  project.style.translate = motionPreference.matches
    ? "none"
    : `0 ${progress * -14}px`;
}
function scheduleUpdate() {
  if (!pendingFrame) {
    pendingFrame = true;
    requestAnimationFrame(updateHero);
  }
}
window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
motionPreference.addEventListener("change", scheduleUpdate);
updateHero();

// One-shot reveals. The hidden start state is set in CSS under `html.js`, so
// nothing flashes before this script runs; a block that is already on screen
// when the page opens plays too.
function revealOnce(target, threshold, onReveal) {
  if (!target) return;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      onReveal();
    },
    { threshold },
  );
  observer.observe(target);
}

// The red underline under the Resident Portal headline draws itself in.
const residentTitle = document.querySelector(".resident-copy h2");
revealOnce(residentTitle, 0.9, () => {
  residentTitle.dataset.reveal = "done";
});

// The red rule beside the AI News Daily role list draws from the top.
const contribution = document.querySelector(".contribution");
revealOnce(contribution, 0.6, () => {
  contribution.dataset.reveal = "done";
});

// Credential cards rise in, then their status dots light up.
const certs = document.querySelector(".certs");
revealOnce(certs, 0.25, () => {
  certs.dataset.reveal = "done";
});
