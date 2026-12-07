/* Fig. 1: one cutoff slider updates the three venue bars together. The 50% state is in the HTML. */
(function () {
  "use strict";

  var fig = document.getElementById("fig-cutoff");
  if (!fig || !window.fetch) return;
  var control = fig.querySelector("[data-fc-control]");
  var range = fig.querySelector("#fc-cutoff");
  var out = fig.querySelector("[data-fc-cutoff-out]");
  var reading = fig.querySelector("[data-fc-reading]");
  var rows = fig.querySelectorAll("[data-cohort]");
  var SCALE = 0.3;
  var fmt = new Intl.NumberFormat("en-US");

  fetch("/research/forecast-changes/data/forecast-changes.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var byKey = {};
      data.disagreement_by_cutoff.forEach(function (c) { byKey[c.key] = c; });

      function render() {
        var t = parseInt(range.value, 10);
        out.textContent = t + "%";
        range.setAttribute("aria-valuetext", t + "%");
        range.style.setProperty("--p", t + "%");
        Array.prototype.forEach.call(rows, function (row) {
          var c = byKey[row.getAttribute("data-cohort")];
          var k = c.counts_by_threshold_percent[t];
          var share = k / c.n;
          row.querySelector("[data-fc-pct]").textContent = (share * 100).toFixed(1) + "%";
          row.querySelector("[data-fc-count]").textContent = fmt.format(k);
          row.querySelector(".fc-fill").style.setProperty("--v", (share / SCALE).toFixed(4));
        });
        reading.innerHTML = t === 50
          ? "At the <strong>50%</strong> cutoff, opposite sides means the two models favored opposite outcomes."
          : "At a <strong>" + t + "%</strong> cutoff, both models can favor the same outcome and still sit on opposite sides of the cutoff.";
      }

      range.addEventListener("input", render);
      control.hidden = false;
      render();
    })
    .catch(function () { /* keep the static 50% state */ });
})();
