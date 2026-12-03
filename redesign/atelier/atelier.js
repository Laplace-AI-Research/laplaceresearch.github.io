/* Atelier: live de Jong attractor hero, specimen plates, rule-of-succession experiment, paired bars. */
(function () {
  "use strict";
  var bar = document.getElementById("bar");
  Lab.menu(bar);

  document.querySelectorAll("[data-glyph]").forEach(function (c) {
    var col = getComputedStyle(c.closest(".spec-plate")).getPropertyValue("--c").trim();
    Lab.glyph(c, c.dataset.glyph, { ink: "rgba(241,239,232,.88)", faint: "rgba(241,239,232,.13)", accent: col });
  });

  // ---- hero: de Jong attractor, accumulated into a density buffer and tone-mapped
  var cv = document.getElementById("attractor"), ctx = cv && cv.getContext("2d");
  var label = document.querySelector("[data-params]");
  if (ctx) {
    var W, H, dens, img, x = 0.1, y = 0.1, base = [-2.24, 0.43, -0.65, -2.43], par = base.slice(), tgt = [0, 0];
    var ramp = [[7, 10, 22], [35, 52, 140], [111, 141, 255], [143, 227, 255], [255, 210, 160], [255, 255, 255]];
    function color(v) {
      var t = Math.min(0.9999, v) * (ramp.length - 1), i = Math.floor(t), f = t - i, a = ramp[i], b = ramp[i + 1];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    }
    function setup() {
      var s = Lab.fit(cv, 1); W = Math.max(1, Math.round(s.w / 2)); H = Math.max(1, Math.round(s.h / 2));
      cv.width = W; cv.height = H; dens = new Float32Array(W * H); img = ctx.createImageData(W, H);
    }
    function iterate(n) {
      var a = par[0], b = par[1], c = par[2], d = par[3], sc = Math.min(W, H) * 0.23, cx = W * 0.64, cy = H * 0.42;
      for (var i = 0; i < n; i++) {
        var nx = Math.sin(a * y) - Math.cos(b * x), ny = Math.sin(c * x) - Math.cos(d * y);
        x = nx; y = ny;
        var px = (cx + x * sc) | 0, py = (cy + y * sc) | 0;
        if (px >= 0 && py >= 0 && px < W && py < H) dens[py * W + px] += 1;
      }
    }
    function paint() {
      var max = 0, i, p = img.data;
      for (i = 0; i < dens.length; i++) if (dens[i] > max) max = dens[i];
      var lm = Math.log(1 + max);
      for (i = 0; i < dens.length; i++) {
        var v = dens[i] ? Math.pow(Math.log(1 + dens[i]) / lm, 0.8) : 0, col = color(v), k = i * 4;
        p[k] = col[0]; p[k + 1] = col[1]; p[k + 2] = col[2]; p[k + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    }
    function fmt(v) { return (v < 0 ? "−" : "") + Math.abs(v).toFixed(2); }
    setup();
    window.addEventListener("resize", function () { setup(); });
    window.addEventListener("pointermove", function (e) {
      tgt[0] = (e.clientX / innerWidth - 0.5) * 0.18; tgt[1] = (e.clientY / innerHeight - 0.5) * 0.18;
    }, { passive: true });
    if (Lab.reduced) { iterate(2000000); paint(); }
    else Lab.loop(cv, function (t) {
      par[0] = base[0] + 0.12 * Math.sin(t * 0.07) + tgt[0];
      par[3] = base[3] + 0.10 * Math.cos(t * 0.05) + tgt[1];
      for (var i = 0; i < dens.length; i++) dens[i] *= 0.965;
      iterate(160000); paint();
      if (label) label.textContent = "a = " + fmt(par[0]) + ", b = " + fmt(par[1]) + ", c = " + fmt(par[2]) + ", d = " + fmt(par[3]);
    });
  }

  // ---- rule of succession
  var root = document.querySelector("[data-succession]");
  if (root) {
    var obs = [], q = function (s) { return root.querySelector(s); };
    var curve = q("[data-curve]"), cc = curve.getContext("2d");
    function counted() { return obs.filter(function (o) { return !o.copy; }); }
    function lnB(a, b) { return lgamma(a) + lgamma(b) - lgamma(a + b); }
    function lgamma(z) { // Lanczos
      var g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61503916999185, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
      if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
      z -= 1; var x = c[0]; for (var i = 1; i < g + 2; i++) x += c[i] / (z + i);
      var t = z + g + 0.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
    }
    function draw() {
      var s = Lab.fit(curve), w = s.w, h = s.h, c = counted(), su = c.filter(function (o) { return o.v; }).length, n = c.length;
      var A = su + 1, B = n - su + 1, pts = [], max = 0;
      for (var i = 1; i < 200; i++) { var p = i / 200, d = Math.exp((A - 1) * Math.log(p) + (B - 1) * Math.log(1 - p) - lnB(A, B)); pts.push([p, d]); if (d > max) max = d; }
      cc.clearRect(0, 0, w, h);
      var x0 = w * 0.06, y0 = h * 0.88, W2 = w * 0.88, H2 = h * 0.74;
      cc.strokeStyle = "rgba(241,239,232,.12)"; cc.lineWidth = 1;
      for (var g = 0; g <= 10; g++) { cc.beginPath(); cc.moveTo(x0 + W2 * g / 10, y0); cc.lineTo(x0 + W2 * g / 10, y0 - H2); cc.stroke(); }
      cc.fillStyle = "rgba(241,239,232,.5)"; cc.font = (11 * s.dpr) + "px 'Geist Mono', monospace";
      ["0", "0.5", "1"].forEach(function (t, k) { cc.fillText(t, x0 + W2 * k / 2 - 6 * s.dpr, y0 + 18 * s.dpr); });
      var grad = cc.createLinearGradient(x0, 0, x0 + W2, 0); grad.addColorStop(0, "#6f8dff"); grad.addColorStop(0.6, "#8fe3ff"); grad.addColorStop(1, "#ffd2a0");
      cc.beginPath(); cc.moveTo(x0, y0);
      var top = Math.max(max, 2.2);
      pts.forEach(function (q2) { cc.lineTo(x0 + W2 * q2[0], y0 - H2 * q2[1] / top); });
      cc.lineTo(x0 + W2, y0); cc.closePath();
      cc.globalAlpha = 0.22; cc.fillStyle = grad; cc.fill(); cc.globalAlpha = 1;
      cc.beginPath(); pts.forEach(function (q2, k) { var X = x0 + W2 * q2[0], Y = y0 - H2 * q2[1] / top; if (k) cc.lineTo(X, Y); else cc.moveTo(X, Y); });
      cc.strokeStyle = grad; cc.lineWidth = 2 * s.dpr; cc.stroke();
      var mean = A / (A + B); cc.strokeStyle = "#ffb36b"; cc.setLineDash([4 * s.dpr, 4 * s.dpr]);
      cc.beginPath(); cc.moveTo(x0 + W2 * mean, y0); cc.lineTo(x0 + W2 * mean, y0 - H2); cc.stroke(); cc.setLineDash([]);
      q("[data-p]").textContent = (Math.round(mean * 1000) / 10).toFixed(1).replace(/\.0$/, "") + "%";
      q("[data-dist]").textContent = "Beta(" + A + ", " + B + ")";
    }
    function render(msg) {
      var tape = q("[data-tape]");
      tape.innerHTML = obs.map(function (o) { return '<li class="' + (o.copy ? "copy" : o.v ? "s" : "f") + '" aria-label="' + (o.copy ? "copy, not counted" : o.v ? "success" : "failure") + '">' + (o.copy ? "c" : o.v ? "1" : "0") + "</li>"; }).join("");
      q("[data-copy]").disabled = !obs.length;
      var c = counted();
      q("[data-note]").textContent = msg || (c.length ? c.filter(function (o) { return o.v; }).length + " successes in " + c.length + " independent observations." : "No observations yet: every rate is equally plausible.");
      draw();
    }
    root.querySelectorAll("[data-obs]").forEach(function (b) { b.addEventListener("click", function () { if (obs.length < 40) obs.push({ v: b.dataset.obs === "1" }); render(); }); });
    q("[data-copy]").addEventListener("click", function () {
      var last = obs[obs.length - 1]; if (!last || obs.length >= 40) return;
      obs.push({ v: last.v, copy: true });
      render("A copy repeats an observation without adding evidence, so the belief stays where it was. Counting it would be overconfidence.");
    });
    q("[data-reset]").addEventListener("click", function () { obs = []; render(); });
    window.addEventListener("resize", draw);
    render();
  }

  // ---- paired bars
  var g = document.querySelector("[data-pairs]");
  if (g) {
    var rows = [["Signet-4B · forged-record resistance", 12.8, 98.1], ["Signet-4B · held-out accuracy", 60.6, 98.5], ["Conviction Vector · held-out accuracy", 42.4, 64.4], ["Conviction Meridian · forged-record resistance", 34.0, 57.8]];
    var out = "", X0 = 360, WW = 600;
    [0, 25, 50, 75, 100].forEach(function (t) { out += '<line x1="' + (X0 + WW * t / 100) + '" y1="20" x2="' + (X0 + WW * t / 100) + '" y2="400" stroke="rgba(241,239,232,.1)"/><text x="' + (X0 + WW * t / 100) + '" y="416" fill="rgba(241,239,232,.45)" font-size="12" font-family="Geist Mono, monospace" text-anchor="middle">' + t + "%</text>"; });
    rows.forEach(function (r, i) {
      var y = 60 + i * 90, a = X0 + WW * r[1] / 100, b = X0 + WW * r[2] / 100;
      out += '<text x="0" y="' + (y + 5) + '" fill="#f1efe8" font-size="17" font-family="Inter, sans-serif">' + r[0] + "</text>";
      out += '<line x1="' + a + '" y1="' + y + '" x2="' + b + '" y2="' + y + '" stroke="url(#pg)" stroke-width="3"/>';
      out += '<circle cx="' + a + '" cy="' + y + '" r="6" fill="#070a16" stroke="rgba(241,239,232,.6)" stroke-width="1.5"/>';
      out += '<circle cx="' + b + '" cy="' + y + '" r="7" fill="#8fe3ff"/>';
      out += '<text x="' + (a - 12) + '" y="' + (y - 14) + '" fill="rgba(241,239,232,.55)" font-size="13" font-family="Geist Mono, monospace" text-anchor="end">' + r[1].toFixed(1) + "</text>";
      out += '<text x="' + (b + 12) + '" y="' + (y - 14) + '" fill="#8fe3ff" font-size="13" font-family="Geist Mono, monospace">' + r[2].toFixed(1) + "</text>";
    });
    g.innerHTML = '<defs><linearGradient id="pg"><stop offset="0" stop-color="#6f8dff"/><stop offset="1" stop-color="#8fe3ff"/></linearGradient></defs>' + out;
  }
})();
