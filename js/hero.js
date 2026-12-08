/* From a line on paper to a skyline: on a blueprint, the towers' outlines draw themselves as you scroll,
   then the drawing turns into a city at dusk: glass fills in and the windows light up. */
(() => {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  window.HERO = {
    update(p) {
      const draw = clamp(p / 0.42);
      const build = ease(clamp((p - 0.42) / 0.24));
      const lit = clamp((p - 0.55) / 0.2);
      hero.style.setProperty("--draw", draw.toFixed(4));
      hero.style.setProperty("--build", build.toFixed(4));
      hero.style.setProperty("--lit", lit.toFixed(4));
      hero.classList.toggle("is-done", p >= 0.72);
    },
  };
  window.HERO.update(0);
})();
