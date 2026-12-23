// All GSAP lives here. Markup declares intent: data-reveal, data-reveal-group,
// data-count (+ data-suffix), data-parallax, data-ring.
(function () {
  const root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger || !root.classList.contains('js-motion')) return;

  gsap.registerPlugin(ScrollTrigger);

  const trigger = (el) => ({ trigger: el, start: 'top 90%', once: true });

  // Single elements fade up.
  // Keep the final inline transform: clearing it would bring back the start
  // offset from input.css and drop the element down when the tween ends.
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: trigger(el) });
  });

  // Groups: children stagger in.
  gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
    gsap.to(group.children, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12,
      scrollTrigger: trigger(group),
    });
  });

  // Stat counters.
  gsap.utils.toArray('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const state = { v: 0 };
    el.textContent = '0' + suffix;
    gsap.to(state, {
      v: end, duration: 1.6, ease: 'power2.out',
      onUpdate: () => { el.textContent = Math.round(state.v) + suffix; },
      scrollTrigger: trigger(el),
    });
  });

  // Hand-drawn ring around the highlighted word.
  gsap.utils.toArray('[data-ring] path').forEach((p) => {
    gsap.to(p, { strokeDashoffset: 0, duration: 1.2, delay: 0.6, ease: 'power2.inOut' });
  });

  // Gentle parallax on the hero photo (image is pre-scaled in CSS).
  gsap.utils.toArray('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -4 }, {
      yPercent: 4, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
})();
