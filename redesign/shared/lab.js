/* Shared helpers for the redesign prototypes.
   - Lab.reduced: true when the visitor prefers reduced motion.
   - Lab.menu(header): mobile menu toggle with Escape and focus return.
   - Lab.sensor: exact Bayesian posterior for the Playground's two-display case.
   - Lab.loop(draw): rAF loop that pauses off-screen and when the tab is hidden. */
(function () {
  "use strict";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function menu(header) {
    if (!header) return;
    var btn = header.querySelector("[data-menu]");
    if (!btn) return;
    var close = function () { header.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.addEventListener("click", function (e) { if (e.target.closest("nav a")) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("open")) { close(); btn.focus(); }
    });
  }

  // Prior 50%. Each sensor reads positive with p=0.8 when the signal is on, 0.2 when off.
  // "same" wiring: display B copies sensor A, so a second positive adds no evidence.
  function posterior(readings, wiring) {
    var prior = 0.5, hit = 0.8, fa = 0.2;
    var used = wiring === "same" ? readings.slice(0, 1) : readings;
    var on = prior, off = 1 - prior;
    used.forEach(function (r) { on *= r ? hit : 1 - hit; off *= r ? fa : 1 - fa; });
    return on / (on + off);
  }

  function loop(canvas, draw) {
    var visible = true, raf = 0, t0 = performance.now(), last = reduced ? 6 : 0, rt = 0;
    function frame(now) { raf = 0; last = Math.max(0, (now - t0) / 1000); draw(last); schedule(); }
    function schedule() { if (!reduced && visible && !document.hidden && !raf) raf = requestAnimationFrame(frame); }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; schedule(); }).observe(canvas);
    }
    document.addEventListener("visibilitychange", schedule);
    // Resizing clears a canvas; repaint the current frame when no animation will do it.
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { if (!raf) draw(last); }, 100);
    });
    draw(last);
    schedule();
  }

  function fit(canvas, scale) {
    var dpr = Math.min(window.devicePixelRatio || 1, scale || 2);
    var r = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    return { w: w, h: h, dpr: dpr };
  }

  // Small deterministic PRNG so every render of a figure is identical.
  function rng(seed) {
    var s = seed >>> 0 || 1;
    return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1e9) / 1e9; };
  }

  window.Lab = { reduced: reduced, menu: menu, sensor: { posterior: posterior }, loop: loop, fit: fit, rng: rng };
})();
