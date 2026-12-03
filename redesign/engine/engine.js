/* Engine: registry filters, copy buttons, family glyphs, three SVG charts drawn from published numbers. */
(function () {
  "use strict";
  Lab.menu(document.getElementById("bar"));

  document.querySelectorAll("[data-glyph]").forEach(function (c) {
    var col = getComputedStyle(c.closest(".fam")).getPropertyValue("--c").trim();
    Lab.glyph(c, c.dataset.glyph, { ink: "#0b0e14", faint: "rgba(11,14,20,.12)", accent: col });
  });

  var btns = document.querySelectorAll(".filters button"), rows = document.querySelectorAll(".reg tbody tr");
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.fam !== b.dataset.f; });
    });
  });

  function copy(text, el) {
    var done = function () { var t = el.textContent; el.textContent = "Copied"; setTimeout(function () { el.textContent = t; }, 1200); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {}); else done();
  }
  document.querySelectorAll(".cp").forEach(function (b) { b.addEventListener("click", function () { copy(b.dataset.copy, b); }); });
  document.querySelectorAll(".copy").forEach(function (b) { b.addEventListener("click", function () { copy(document.getElementById(b.dataset.copyTarget).innerText, b); }); });

  var F = "font-family=\"Geist Mono, monospace\" font-size=\"11\"";
  function bars(svg, data, opt) {
    var W = 480, H = 260, L = 44, B = 32, T = 12, R = 10, n = data.length, lo = opt.lo, hi = opt.hi;
    var y = function (v) { return T + (H - T - B) * (1 - (v - lo) / (hi - lo)); }, bw = (W - L - R) / n, out = "";
    opt.ticks.forEach(function (t) { out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t) + '" y2="' + y(t) + '" stroke="#e2e5ea"/><text x="' + (L - 6) + '" y="' + (y(t) + 4) + '" text-anchor="end" fill="#6b7280" ' + F + ">" + opt.fmt(t) + "</text>"; });
    data.forEach(function (d, i) {
      var x = L + i * bw, groups = d.v.length, gw = (bw - 14) / groups;
      d.v.forEach(function (v, k) {
        var y0 = y(Math.max(lo, Math.min(v, opt.base == null ? lo : opt.base))), y1 = y(v);
        var top = Math.min(y0, y1), h = Math.max(1, Math.abs(y1 - y0));
        out += '<rect x="' + (x + 7 + k * gw) + '" y="' + top + '" width="' + (gw - 3) + '" height="' + h + '" rx="2" fill="' + (opt.colors[k] || opt.colors[0]) + '"/>';
      });
      out += '<text x="' + (x + bw / 2) + '" y="' + (H - 12) + '" text-anchor="middle" fill="#3d4350" ' + F + ">" + d.k + "</text>";
    });
    if (opt.ref != null) out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(opt.ref) + '" y2="' + y(opt.ref) + '" stroke="#eb6834" stroke-dasharray="5 4" stroke-width="1.5"/><text x="' + (W - R) + '" y="' + (y(opt.ref) - 6) + '" text-anchor="end" fill="#b5491c" ' + F + ">" + opt.refLabel + "</text>";
    svg.innerHTML = out;
  }
  var q = function (k) { return document.querySelector('[data-chart="' + k + '"]'); };
  bars(q("oracle"), [{ k: "Lyra", v: [-0.24938] }, { k: "Vega", v: [-0.23291] }, { k: "Aquila", v: [-0.26338] }, { k: "Altair", v: [-0.23034] }, { k: "Cygnus", v: [-0.25811] }, { k: "Deneb", v: [-0.26787] }],
    { lo: -0.28, hi: -0.2, base: -0.28, ticks: [-0.28, -0.26, -0.24, -0.22, -0.2], fmt: function (t) { return t.toFixed(2); }, colors: ["#d98a1c"], ref: -0.21697, refLabel: "prior-only −0.21697" });
  bars(q("signet"), [{ k: "2B", v: [79.6, 86.3] }, { k: "4B", v: [98.5, 98.1] }, { k: "9B", v: [97.8, 97.9] }],
    { lo: 0, hi: 100, ticks: [0, 25, 50, 75, 100], fmt: function (t) { return t + "%"; }, colors: ["#16a37f", "#0b0e14"] });
  bars(q("tarot"), [{ k: "1.7B", v: [0.1803] }, { k: "4B", v: [0.1684] }, { k: "8B", v: [0.1674] }],
    { lo: 0.16, hi: 0.185, ticks: [0.16, 0.165, 0.17, 0.175, 0.18, 0.185], fmt: function (t) { return t.toFixed(3); }, colors: ["#6a58f0"] });
})();
