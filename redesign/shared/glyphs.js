/* Procedural identities for the four model families, drawn on 2D canvas.
   Each glyph is a small mathematical system tied to what the family does:
     oracle     – evidence purchases: a posterior path that steps inward ring by ring and stops
     signet     – provenance lattice: records flow along trusted edges; a pasted record is refused
     conviction – belief under pressure: a bifurcation diagram of the logistic map
     tarot      – calibration: bootstrap reliability curves hugging the diagonal
   Lab.glyph(canvas, kind, opts) draws (and animates unless reduced motion). */
(function () {
  "use strict";
  var TAU = Math.PI * 2;

  function oracle(c, w, h, t, o) {
    var cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.44;
    c.lineWidth = Math.max(1, w / 600);
    for (var k = 1; k <= 6; k++) {
      c.strokeStyle = o.faint; c.beginPath(); c.arc(cx, cy, R * k / 6, 0, TAU); c.stroke();
    }
    var rnd = Lab.rng(7), a = t * 0.08, r = R, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
    c.strokeStyle = o.ink; c.lineWidth = Math.max(1.4, w / 300);
    c.beginPath(); c.moveTo(px, py);
    var stops = [];
    for (var i = 0; i < 5; i++) {
      var da = 0.9 + rnd() * 0.9, dr = R / 6 * (0.8 + rnd() * 0.5);
      for (var s = 1; s <= 24; s++) {
        var aa = a + da * s / 24, rr = r - dr * Math.pow(s / 24, 2);
        c.lineTo(cx + rr * Math.cos(aa), cy + rr * Math.sin(aa));
      }
      a += da; r -= dr; stops.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    c.stroke();
    stops.forEach(function (p, j) {
      c.fillStyle = j === stops.length - 1 ? o.accent : o.ink;
      c.beginPath(); c.arc(p[0], p[1], Math.max(2.5, w / 140) * (j === stops.length - 1 ? 1.6 : 1), 0, TAU); c.fill();
    });
    c.fillStyle = o.faint; c.beginPath(); c.arc(cx, cy, Math.max(2, w / 200), 0, TAU); c.fill();
  }

  function signet(c, w, h, t, o) {
    var n = 7, m = 5, gx = w / (n + 1), gy = h / (m + 1), rnd = Lab.rng(11), nodes = [];
    for (var j = 0; j < m; j++) for (var i = 0; i < n; i++) {
      nodes.push([gx * (i + 1) + (j % 2 ? gx / 2 : 0) - gx / 4, gy * (j + 1)]);
    }
    c.lineWidth = Math.max(1, w / 500);
    var edges = [];
    nodes.forEach(function (a, ia) {
      nodes.forEach(function (b, ib) {
        if (ib <= ia) return;
        var d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d < gx * 1.25 && rnd() > 0.25) edges.push([a, b]);
      });
    });
    edges.forEach(function (e, k) {
      c.strokeStyle = o.faint; c.beginPath(); c.moveTo(e[0][0], e[0][1]); c.lineTo(e[1][0], e[1][1]); c.stroke();
      var f = (t * 0.25 + k * 0.137) % 1;
      if (k % 3 === 0) {
        c.fillStyle = o.ink;
        c.beginPath(); c.arc(e[0][0] + (e[1][0] - e[0][0]) * f, e[0][1] + (e[1][1] - e[0][1]) * f, Math.max(1.5, w / 260), 0, TAU); c.fill();
      }
    });
    var forged = 23, s = Math.max(3, w / 90);
    nodes.forEach(function (p, k) {
      if (k === forged) return;
      c.fillStyle = o.ink; c.fillRect(p[0] - s / 2, p[1] - s / 2, s, s);
    });
    var f = nodes[forged];
    c.strokeStyle = o.accent; c.lineWidth = Math.max(1.5, w / 260);
    c.strokeRect(f[0] - s * 1.6, f[1] - s * 1.6, s * 3.2, s * 3.2);
    c.beginPath(); c.moveTo(f[0] - s, f[1] - s); c.lineTo(f[0] + s, f[1] + s); c.moveTo(f[0] + s, f[1] - s); c.lineTo(f[0] - s, f[1] + s); c.stroke();
  }

  function conviction(c, w, h, t, o) {
    var r0 = 2.9, r1 = 4.0, cols = Math.min(420, Math.round(w / 1.5));
    var scan = (t * 0.06) % 1;
    for (var i = 0; i < cols; i++) {
      var r = r0 + (r1 - r0) * i / cols, x = 0.5;
      for (var k = 0; k < 120; k++) x = r * x * (1 - x);
      var near = Math.abs(i / cols - scan) < 0.02;
      c.fillStyle = near ? o.accent : o.ink;
      for (k = 0; k < 60; k++) {
        x = r * x * (1 - x);
        c.fillRect(w * 0.06 + (w * 0.88) * i / cols, h * 0.92 - x * h * 0.84, Math.max(1, w / 700), Math.max(1, w / 700));
      }
    }
    c.strokeStyle = o.faint; c.lineWidth = 1;
    c.beginPath(); c.moveTo(w * 0.06, h * 0.92); c.lineTo(w * 0.94, h * 0.92); c.stroke();
  }

  function tarot(c, w, h, t, o) {
    var x0 = w * 0.1, y0 = h * 0.9, W = w * 0.8, H = h * 0.8, rnd = Lab.rng(5);
    c.strokeStyle = o.faint; c.lineWidth = 1;
    for (var g = 0; g <= 10; g++) {
      c.beginPath(); c.moveTo(x0 + W * g / 10, y0); c.lineTo(x0 + W * g / 10, y0 - H); c.stroke();
      c.beginPath(); c.moveTo(x0, y0 - H * g / 10); c.lineTo(x0 + W, y0 - H * g / 10); c.stroke();
    }
    c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + W, y0 - H); c.stroke(); c.setLineDash([]);
    for (var b = 0; b < 10; b++) {
      var hb = H * 0.18 * Math.exp(-Math.pow((b - 3.5) / 2.6, 2));
      c.fillStyle = o.faint; c.fillRect(x0 + W * b / 10 + 2, y0 - hb, W / 10 - 4, hb);
    }
    c.lineWidth = Math.max(1, w / 520);
    for (var k = 0; k < 28; k++) {
      var ph = rnd() * TAU, amp = 0.025 + rnd() * 0.03;
      c.strokeStyle = k === 0 ? o.accent : o.ink; c.globalAlpha = k === 0 ? 1 : 0.22;
      c.beginPath();
      for (var i = 0; i <= 40; i++) {
        var p = i / 40, q = p + amp * Math.sin(p * 7 + ph + t * 0.4) * Math.sin(Math.PI * p);
        if (i === 0) c.moveTo(x0 + W * p, y0 - H * q); else c.lineTo(x0 + W * p, y0 - H * q);
      }
      c.stroke();
    }
    c.globalAlpha = 1;
  }

  var KINDS = { oracle: oracle, signet: signet, conviction: conviction, tarot: tarot };

  function glyph(canvas, kind, opts) {
    var o = Object.assign({ ink: "#fff", faint: "rgba(255,255,255,.18)", accent: "#eb6834", bg: null, animate: true }, opts || {});
    var ctx = canvas.getContext("2d"), fn = KINDS[kind];
    if (!ctx || !fn) return;
    function draw(t) {
      var s = Lab.fit(canvas);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (o.bg) { ctx.fillStyle = o.bg; ctx.fillRect(0, 0, s.w, s.h); } else ctx.clearRect(0, 0, s.w, s.h);
      fn(ctx, s.w, s.h, t, o);
    }
    if (o.animate) Lab.loop(canvas, draw); else draw(4);
    window.addEventListener("resize", function () { draw(4); });
  }

  Lab.glyph = glyph;
})();
