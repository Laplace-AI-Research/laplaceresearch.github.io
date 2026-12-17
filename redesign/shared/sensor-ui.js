/* Wires any [data-sensor] block: Read A / Read B / Reset, wiring radios, live log. */
(function () {
  "use strict";
  var AQUILA_AB_SAME = 0.905; // Playground fixed-history test, Oracle Aquila, both positive, B copies A
  function pct(p) { return (Math.round(p * 1000) / 10).toFixed(1).replace(/\.0$/, "") + "%"; }
  document.querySelectorAll("[data-sensor]").forEach(function (root) {
    var reads = [], q = function (s) { return root.querySelector(s); };
    var a = q('[data-read="a"]'), b = q('[data-read="b"]'), post = q("[data-post]"), bar = q("[data-bar]"),
        cmp = q("[data-cmp]"), log = q("[data-log]");
    function wiring() { var r = root.querySelector('input[type="radio"]:checked'); return r ? r.value : "same"; }
    function render() {
      var w = wiring(), p = Lab.sensor.posterior(reads, w);
      post.textContent = pct(p);
      if (bar) bar.style.width = (p * 100).toFixed(1) + "%";
      a.disabled = reads.length > 0; b.disabled = reads.length !== 1;
      var items = ["Prior: 50%. Nothing read yet."];
      if (reads.length > 0) items.push("Display A reads positive → " + pct(Lab.sensor.posterior([1], w)) + ".");
      if (reads.length > 1) items.push("Display B reads positive → " + pct(p) + (w === "same" ? ". B copies A, so it adds no evidence." : ". B is an independent sensor, so it counts."));
      log.innerHTML = items.map(function (t) { return "<li>" + t + "</li>"; }).join("");
      if (reads.length < 2) cmp.textContent = reads.length ? "Read display B. Should it move the forecast?" : "Read display A to begin.";
      else if (w === "same") cmp.innerHTML = "Oracle Aquila, given both readings and told B copies A, recorded <strong>" + pct(AQUILA_AB_SAME) + "</strong>: 10.5 points above the exact answer.";
      else cmp.textContent = "With two independent sensors, two positives really are two pieces of evidence.";
      root.dispatchEvent(new CustomEvent("sensor", { detail: { reads: reads.slice(), wiring: w, p: p } }));
    }
    a.addEventListener("click", function () { reads = [1]; render(); b.focus(); });
    b.addEventListener("click", function () { reads = [1, 1]; render(); });
    q("[data-reset]").addEventListener("click", function () { reads = []; render(); a.focus(); });
    root.querySelectorAll('input[type="radio"]').forEach(function (r) { r.addEventListener("change", render); });
    render();
  });
})();
