/* Concept II — Ephemeris. Real J2000 positions for the Summer Triangle region (stereographic,
   east to the left as seen from the ground). Background stars and the Milky Way are illustrative. */
(function () {
  "use strict";
  var L = window.Lab, reduced = L.reduced, bar = document.getElementById("bar");
  L.menu(bar);
  var onScroll = function () { bar.classList.toggle("solid", scrollY > 40); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // name, RA (h), Dec (deg), mag, Bayer, constellation
  var S = [
    ["Vega", 18.6156, 38.7837, 0.03, "α Lyr", "Lyra"], ["Sheliak", 18.8347, 33.3627, 3.5, "β Lyr", "Lyra"],
    ["Sulafat", 18.9824, 32.6896, 3.25, "γ Lyr", "Lyra"], ["δ² Lyr", 18.9084, 36.8986, 4.3, "δ² Lyr", "Lyra"],
    ["ζ¹ Lyr", 18.7461, 37.6051, 4.4, "ζ¹ Lyr", "Lyra"], ["ε Lyr", 18.7392, 39.67, 4.7, "ε Lyr", "Lyra"],
    ["Altair", 19.8464, 8.8683, 0.77, "α Aql", "Aquila"], ["Tarazed", 19.771, 10.6133, 2.7, "γ Aql", "Aquila"],
    ["Alshain", 19.9219, 6.4068, 3.7, "β Aql", "Aquila"], ["δ Aql", 19.4249, 3.1148, 3.4, "δ Aql", "Aquila"],
    ["ζ Aql", 19.0902, 13.8635, 3.0, "ζ Aql", "Aquila"], ["θ Aql", 20.1884, -0.8215, 3.2, "θ Aql", "Aquila"],
    ["η Aql", 19.8745, 1.0057, 3.9, "η Aql", "Aquila"], ["λ Aql", 19.1042, -4.8826, 3.4, "λ Aql", "Aquila"],
    ["ε Aql", 18.9937, 15.0683, 4.0, "ε Aql", "Aquila"],
    ["Deneb", 20.6905, 45.2803, 1.25, "α Cyg", "Cygnus"], ["Sadr", 20.3705, 40.2567, 2.2, "γ Cyg", "Cygnus"],
    ["Aljanah", 20.7702, 33.9703, 2.5, "ε Cyg", "Cygnus"], ["δ Cyg", 19.7496, 45.1308, 2.9, "δ Cyg", "Cygnus"],
    ["Albireo", 19.512, 27.9597, 3.1, "β Cyg", "Cygnus"], ["ζ Cyg", 21.2156, 30.2269, 3.2, "ζ Cyg", "Cygnus"],
    ["η Cyg", 19.9384, 35.0834, 3.9, "η Cyg", "Cygnus"], ["ι Cyg", 19.4951, 51.7298, 3.8, "ι Cyg", "Cygnus"],
    ["κ Cyg", 19.285, 53.3685, 3.8, "κ Cyg", "Cygnus"]
  ];
  var idx = {}; S.forEach(function (s, i) { idx[s[0]] = i; });
  var LINES = [["Vega", "ζ¹ Lyr"], ["Vega", "ε Lyr"], ["ζ¹ Lyr", "δ² Lyr"], ["ζ¹ Lyr", "Sheliak"], ["Sheliak", "Sulafat"], ["Sulafat", "δ² Lyr"],
    ["Tarazed", "Altair"], ["Altair", "Alshain"], ["Altair", "δ Aql"], ["δ Aql", "λ Aql"], ["δ Aql", "ζ Aql"], ["ζ Aql", "ε Aql"], ["Altair", "η Aql"], ["η Aql", "θ Aql"],
    ["Deneb", "Sadr"], ["Sadr", "η Cyg"], ["η Cyg", "Albireo"], ["Sadr", "δ Cyg"], ["δ Cyg", "ι Cyg"], ["ι Cyg", "κ Cyg"], ["Sadr", "Aljanah"], ["Aljanah", "ζ Cyg"]];
  var TRI = ["Vega", "Deneb", "Altair"], ORACLE = { Vega: 1, Altair: 1, Deneb: 1 };
  var RAD = Math.PI / 180;

  function projector(ra0h, dec0) {
    var ra0 = ra0h * 15 * RAD, d0 = dec0 * RAD, sd0 = Math.sin(d0), cd0 = Math.cos(d0);
    return function (rah, dec) {
      var a = rah * 15 * RAD - ra0, d = dec * RAD, cd = Math.cos(d), sd = Math.sin(d), ca = Math.cos(a);
      var k = 2 / (1 + sd0 * sd + cd0 * cd * ca);
      return [-k * cd * Math.sin(a), k * (cd0 * sd - sd0 * cd * ca)];
    };
  }
  function fmtRA(h) { var hh = Math.floor(h), m = (h - hh) * 60, mm = Math.floor(m), ss = Math.round((m - mm) * 60); return hh + "h " + mm + "m " + ss + "s"; }
  function fmtDec(d) { var s = d < 0 ? "−" : "+", a = Math.abs(d), dd = Math.floor(a), mm = Math.round((a - dd) * 60); return s + dd + "° " + mm + "′"; }

  // Layout: fit the projected figure into box (cx, cy, w, h); returns screen points
  function layout(proj, cx, cy, bw, bh) {
    var pts = S.map(function (s) { return proj(s[1], s[2]); });
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var mx = (Math.min.apply(0, xs) + Math.max.apply(0, xs)) / 2, my = (Math.min.apply(0, ys) + Math.max.apply(0, ys)) / 2;
    var sc = Math.min(bw / (Math.max.apply(0, xs) - Math.min.apply(0, xs)), bh / (Math.max.apply(0, ys) - Math.min.apply(0, ys)));
    return { sc: sc, map: function (p) { return [cx + (p[0] - mx) * sc, cy - (p[1] - my) * sc]; }, pts: pts };
  }
  function starR(mag, d) { return Math.max(0.8, (4.6 - mag) * 0.95) * d; }

  /* ---------- Hero sky ---------- */
  var cv = document.getElementById("sky");
  if (cv) {
    var ctx = cv.getContext("2d"), bg = document.createElement("canvas"), bgKey = "", hover = null, par = [0, 0], parT = [0, 0];
    var proj = projector(19.83, 28);
    function geom(W, H, d) {
      var mob = W < 860 * d;
      return mob ? layout(proj, W * 0.5, H * 0.27, W * 0.86, H * 0.4) : layout(proj, W * 0.66, H * 0.5, W * 0.52, H * 0.74);
    }
    function paintBg(W, H, d, G) {
      bg.width = W; bg.height = H;
      var g = bg.getContext("2d"), rnd = L.rng(1749);
      var grd = g.createRadialGradient(W * 0.66, H * 0.45, 0, W * 0.66, H * 0.45, Math.max(W, H) * 0.8);
      grd.addColorStop(0, "#0a1230"); grd.addColorStop(0.6, "#05081a"); grd.addColorStop(1, "#04060f");
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      // Milky Way: band through Cygnus and Aquila
      var a = G.map(proj(20.6, 44)), b = G.map(proj(19.05, -4));
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
      g.globalCompositeOperation = "lighter";
      for (var i = 0; i < 1400; i++) {
        var u = rnd() * 1.8 - 0.4, v = (rnd() + rnd() + rnd() - 1.5) * 0.16 * len * (1 - 0.3 * Math.abs(u - 0.5));
        var rift = Math.abs(v) < 0.02 * len && u > 0.1 && u < 0.7 ? 0.35 : 1;
        var x = a[0] + dx * u + nx * v, y = a[1] + dy * u + ny * v, r = (8 + rnd() * 36) * d;
        var rg = g.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, "rgba(150,170,230," + 0.026 * rift + ")"); rg.addColorStop(1, "rgba(150,170,230,0)");
        g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (var j = 0; j < 2600; j++) {
        var band = j < 1500, x2, y2;
        if (band) { var u2 = rnd() * 1.8 - 0.4, v2 = (rnd() + rnd() - 1) * 0.14 * len; x2 = a[0] + dx * u2 + nx * v2; y2 = a[1] + dy * u2 + ny * v2; }
        else { x2 = rnd() * W; y2 = rnd() * H; }
        var m = Math.pow(rnd(), 5);
        g.fillStyle = "rgba(225,230,255," + (0.25 + m * 0.6) + ")";
        var rr = (0.35 + m * 1.2) * d; g.fillRect(x2 - rr, y2 - rr, rr * 2, rr * 2);
      }
      g.globalCompositeOperation = "source-over";
    }
    cv.parentElement.addEventListener("pointermove", function (e) {
      var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      hover = [(e.clientX - r.left) * d, (e.clientY - r.top) * d];
      parT = [(e.clientX / r.width - 0.5) * -14, (e.clientY / r.height - 0.5) * -10];
    }, { passive: true });
    cv.parentElement.addEventListener("pointerleave", function () { hover = null; parT = [0, 0]; });

    L.loop(cv, function (t) {
      var f = L.fit(cv, 2), W = f.w, H = f.h, d = f.dpr, G = geom(W, H, d);
      if (bgKey !== W + "x" + H) { paintBg(W, H, d, G); bgKey = W + "x" + H; }
      par[0] += (parT[0] - par[0]) * 0.05; par[1] += (parT[1] - par[1]) * 0.05;
      ctx.drawImage(bg, par[0] * 0.4 * d, par[1] * 0.4 * d);
      var P = G.pts.map(function (p) { var q = G.map(p); return [q[0] + par[0] * d, q[1] + par[1] * d]; });
      var pl = Math.min(1, Math.max(0, (t - 0.3) / 2.2)), pt = Math.min(1, Math.max(0, (t - 2.2) / 1.6));
      // constellation lines
      ctx.lineWidth = d; ctx.strokeStyle = "rgba(170,185,230,.38)";
      LINES.forEach(function (l, i) {
        var lp = Math.min(1, Math.max(0, pl * LINES.length * 0.5 - i * 0.5 + 0.5));
        if (lp <= 0) return;
        var A = P[idx[l[0]]], B = P[idx[l[1]]];
        ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0] + (B[0] - A[0]) * lp, A[1] + (B[1] - A[1]) * lp); ctx.stroke();
      });
      // triangle
      if (pt > 0) {
        ctx.strokeStyle = "rgba(243,194,107,.85)"; ctx.lineWidth = 1.3 * d; ctx.setLineDash([6 * d, 5 * d]);
        ctx.beginPath();
        for (var k = 0; k < 3; k++) {
          var A = P[idx[TRI[k]]], B = P[idx[TRI[(k + 1) % 3]]], seg = Math.min(1, Math.max(0, pt * 3 - k));
          if (seg <= 0) break;
          ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0] + (B[0] - A[0]) * seg, A[1] + (B[1] - A[1]) * seg);
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      // stars
      var near = null, nd = 22 * d * 22 * d;
      S.forEach(function (s, i) {
        var p = P[i], r = starR(s[3], d), tw = reduced ? 1 : 0.82 + 0.18 * Math.sin(t * (1.3 + i * 0.37) + i);
        var gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 5);
        var col = ORACLE[s[0]] ? "255,226,170" : "220,228,255";
        gr.addColorStop(0, "rgba(" + col + "," + 0.5 * tw + ")"); gr.addColorStop(1, "rgba(" + col + ",0)");
        ctx.fillStyle = gr; ctx.fillRect(p[0] - r * 5, p[1] - r * 5, r * 10, r * 10);
        ctx.fillStyle = "rgba(255,255,255," + tw + ")"; ctx.beginPath(); ctx.arc(p[0], p[1], r * 0.6, 0, 7); ctx.fill();
        if (hover) { var dd = (p[0] - hover[0]) * (p[0] - hover[0]) + (p[1] - hover[1]) * (p[1] - hover[1]); if (dd < nd) { nd = dd; near = i; } }
      });
      // labels
      ctx.font = 10.5 * d + "px 'Geist Mono', monospace"; ctx.textBaseline = "middle";
      var la = Math.min(1, Math.max(0, (t - 3.2) / 1));
      TRI.forEach(function (n) {
        var p = P[idx[n]]; ctx.fillStyle = "rgba(243,194,107," + la + ")";
        ctx.fillText(n.toUpperCase(), p[0] + 14 * d, p[1] - 12 * d);
      });
      ctx.font = 300 + " " + 11 * d + "px Inter, sans-serif";
      [["LYRA", 18.92, 41.5], ["AQUILA", 19.45, 7], ["CYGNUS", 20.25, 49.5]].forEach(function (c) {
        var q = G.map(proj(c[1], c[2])); ctx.fillStyle = "rgba(170,185,230," + 0.75 * la + ")";
        var txt = c[0].split("").join(String.fromCharCode(8202, 8202)); ctx.fillText(txt, q[0] + par[0] * d, q[1] + par[1] * d);
      });
      if (near !== null) {
        var s = S[near], p = P[near], lines = [s[0] + " · " + s[4], "RA " + fmtRA(s[1]) + "  Dec " + fmtDec(s[2]), "mag " + s[3].toFixed(2) + (ORACLE[s[0]] ? "  ·  also Oracle-" + s[0] : "  ·  in " + s[5] + " (also Oracle-" + s[5] + ")")];
        ctx.strokeStyle = "rgba(243,194,107,.9)"; ctx.lineWidth = d; ctx.beginPath(); ctx.arc(p[0], p[1], 12 * d, 0, 7); ctx.stroke();
        ctx.font = 10.5 * d + "px 'Geist Mono', monospace";
        var tx = p[0] + 20 * d, ty = p[1] + 22 * d, w = 0;
        lines.forEach(function (l) { w = Math.max(w, ctx.measureText(l).width); });
        if (tx + w > W - 10 * d) tx = p[0] - 20 * d - w;
        ctx.fillStyle = "rgba(4,6,15,.82)"; ctx.fillRect(tx - 8 * d, ty - 12 * d, w + 16 * d, 52 * d);
        ctx.fillStyle = "#efe9dc"; lines.forEach(function (l, i) { ctx.fillText(l, tx, ty + i * 15 * d); });
      }
    });
  }

  /* ---------- Horizon chart ---------- */
  var hz = document.getElementById("hz");
  if (hz) {
    var NS = "http://www.w3.org/2000/svg", base = -0.21697;
    var M = [["Altair", -0.23034], ["Vega", -0.23291], ["Lyra", -0.24938], ["Cygnus", -0.25811], ["Aquila", -0.26338], ["Deneb", -0.26787]];
    var top = -0.205, bot = -0.275, Y = function (v) { return 40 + (top - v) / (top - bot) * 380; };
    var el = function (tag, a, parent) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); (parent || hz).appendChild(e); return e; };
    var defs = el("defs", {});
    var lg = el("linearGradient", { id: "gnd", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
    el("stop", { offset: "0", "stop-color": "#0b1640", "stop-opacity": ".9" }, lg); el("stop", { offset: "1", "stop-color": "#04060f", "stop-opacity": "0" }, lg);
    var rg = el("radialGradient", { id: "glow" }, defs);
    el("stop", { offset: "0", "stop-color": "#ffe2aa", "stop-opacity": ".8" }, rg); el("stop", { offset: "1", "stop-color": "#ffe2aa", "stop-opacity": "0" }, rg);
    var hy = Y(base);
    el("rect", { x: 0, y: hy, width: 1200, height: 460 - hy, fill: "url(#gnd)" });
    el("line", { x1: 0, x2: 1200, y1: hy, y2: hy, stroke: "#f3c26b", "stroke-width": 1.5 });
    var t1 = el("text", { x: 0, y: hy - 12, fill: "#f3c26b", "font-family": "Geist Mono, monospace", "font-size": 13 }); t1.textContent = "HORIZON · PRIOR-ONLY BASELINE −0.21697";
    M.forEach(function (m, i) {
      var x = 150 + i * 180, y = Y(m[1]), g = el("g", { class: "hz-star", style: "--i:" + i });
      el("line", { x1: x, x2: x, y1: hy, y2: y - 14, stroke: "rgba(243,194,107,.45)", "stroke-dasharray": "3 4" }, g);
      el("circle", { cx: x, cy: y, r: 30, fill: "url(#glow)" }, g);
      var r = 9 - i * 0.6;
      el("path", { d: "M" + x + " " + (y - r * 1.8) + " Q" + x + " " + y + " " + (x + r * 1.8) + " " + y + " Q" + x + " " + y + " " + x + " " + (y + r * 1.8) + " Q" + x + " " + y + " " + (x - r * 1.8) + " " + y + " Q" + x + " " + y + " " + x + " " + (y - r * 1.8) + "Z", fill: "#fff6e4" }, g);
      var n = el("text", { x: x, y: y + 38, fill: "#efe9dc", "text-anchor": "middle", "font-family": "Inter, sans-serif", "font-size": 17, "font-weight": 300 }, g); n.textContent = m[0];
      var v = el("text", { x: x, y: y + 58, fill: "#8b91a7", "text-anchor": "middle", "font-family": "Geist Mono, monospace", "font-size": 12 }, g); v.textContent = m[1].toFixed(5).replace("-", "−");
      var dl = el("text", { x: x + 8, y: (hy + y) / 2, fill: "rgba(243,194,107,.8)", "font-family": "Geist Mono, monospace", "font-size": 11 }, g); dl.textContent = "−" + (base - m[1]).toFixed(5);
    });
    var st = document.createElement("style");
    st.textContent = ".hz-star{transition:transform 1.4s cubic-bezier(.2,.7,.1,1) calc(var(--i)*90ms),opacity 1.2s calc(var(--i)*90ms)}#hz:not(.in) .hz-star{transform:translateY(60px);opacity:0}";
    document.head.appendChild(st);
    if (reduced || !("IntersectionObserver" in window)) hz.classList.add("in");
    else new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { hz.classList.add("in"); o.disconnect(); } }, { threshold: 0.3 }).observe(hz);
  }

  /* ---------- Orrery ---------- */
  var oc = document.getElementById("orrery");
  if (oc) {
    var octx = oc.getContext("2d");
    var B = [["ORACLE", "#f3c26b", 0.2, 0.9], ["SIGNET", "#9fd3ff", 0.31, 0.62], ["CONVICTION", "#ff8a5c", 0.42, 0.45], ["TAROT-DRAW", "#c7b8ff", 0.5, 0.33]];
    var mark = new Path2D("M1000 432L1699 1567.5L1044.4 1375.5L1267.8 1170.9L301 1567.5Z");
    L.loop(oc, function (t) {
      var f = L.fit(oc, 2), W = f.w, d = f.dpr, c = W / 2;
      octx.clearRect(0, 0, W, W);
      octx.save(); octx.translate(c, c); octx.scale(W / 4200, W / 4200); octx.translate(-1000, -1000);
      octx.fillStyle = "#f3c26b"; octx.fill(mark); octx.restore();
      var g = octx.createRadialGradient(c, c, 0, c, c, W * 0.12); g.addColorStop(0, "rgba(243,194,107,.25)"); g.addColorStop(1, "rgba(243,194,107,0)");
      octx.fillStyle = g; octx.fillRect(0, 0, W, W);
      octx.font = 10 * d + "px 'Geist Mono', monospace"; octx.textBaseline = "middle";
      B.forEach(function (b, i) {
        var rx = W * b[2] * 0.98, ry = rx * 0.5, a = t * b[3] * 0.35 + i * 1.7;
        octx.strokeStyle = "rgba(160,175,220,.22)"; octx.lineWidth = d;
        octx.beginPath(); octx.ellipse(c, c, rx, ry, -0.35, 0, 7); octx.stroke();
        octx.strokeStyle = b[1]; octx.globalAlpha = 0.6; octx.lineWidth = 1.6 * d;
        octx.beginPath(); octx.ellipse(c, c, rx, ry, -0.35, a - 0.7, a); octx.stroke(); octx.globalAlpha = 1;
        var cs = Math.cos(-0.35), sn = Math.sin(-0.35), ex = Math.cos(a) * rx, ey = Math.sin(a) * ry;
        var x = c + ex * cs - ey * sn, y = c + ex * sn + ey * cs;
        var gg = octx.createRadialGradient(x, y, 0, x, y, 16 * d); gg.addColorStop(0, b[1]); gg.addColorStop(1, "rgba(0,0,0,0)");
        octx.globalAlpha = 0.5; octx.fillStyle = gg; octx.fillRect(x - 16 * d, y - 16 * d, 32 * d, 32 * d); octx.globalAlpha = 1;
        octx.fillStyle = b[1]; octx.beginPath(); octx.arc(x, y, 4.5 * d, 0, 7); octx.fill();
        octx.fillStyle = "rgba(239,233,220,.85)"; octx.fillText(b[0], x + 10 * d, y - 10 * d);
      });
    });
  }

  /* ---------- Sunrise ---------- */
  var range = document.getElementById("days");
  if (range) {
    var MAXN = 1826213, LN = Math.log(MAXN + 1), n = 0, dawn = document.getElementById("dawn"), dctx = dawn.getContext("2d");
    var outN = document.querySelector("[data-n]"), outP = document.querySelector("[data-p]"), outO = document.querySelector("[data-odds]"), note = document.querySelector("[data-note]");
    var noteBase = note.innerHTML;
    var toN = function (v) { return Math.round(Math.expm1(v / 1000 * LN)); }, toV = function (k) { return Math.round(Math.log1p(k) / LN * 1000); };
    function pfmt(k) {
      var p = (k + 1) / (k + 2), dec = Math.min(8, Math.max(0, Math.floor(Math.log10(k + 2)) - 1));
      var s = (p * 100).toFixed(dec);
      if (dec > 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
      return s + "%";
    }
    function paintDawn() {
      var f = L.fit(dawn, 1.5), W = f.w, H = f.h, k = Math.log1p(n) / LN;
      var g = dctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#04060f"); g.addColorStop(0.55, "rgb(" + Math.round(6 + 20 * k) + "," + Math.round(9 + 22 * k) + "," + Math.round(26 + 40 * k) + ")");
      g.addColorStop(1, "rgb(" + Math.round(10 + 150 * k) + "," + Math.round(12 + 70 * k) + "," + Math.round(30 + 10 * k) + ")");
      dctx.fillStyle = g; dctx.fillRect(0, 0, W, H);
      var hy = H * 0.86, sx = W * 0.78, sy = hy + H * 0.22 - H * 0.24 * k, r = H * 0.09;
      var sg = dctx.createRadialGradient(sx, sy, 0, sx, sy, r * 6);
      sg.addColorStop(0, "rgba(255,200,120," + (0.15 + 0.5 * k) + ")"); sg.addColorStop(1, "rgba(255,200,120,0)");
      dctx.fillStyle = sg; dctx.fillRect(0, 0, W, H);
      dctx.fillStyle = "rgba(255,226,170," + (0.25 + 0.75 * k) + ")"; dctx.beginPath(); dctx.arc(sx, sy, r, 0, 7); dctx.fill();
      dctx.fillStyle = "#04060f"; dctx.fillRect(0, hy, W, H - hy);
      dctx.strokeStyle = "rgba(243,194,107,.6)"; dctx.lineWidth = 1; dctx.beginPath(); dctx.moveTo(0, hy); dctx.lineTo(W, hy); dctx.stroke();
    }
    function render(msg) {
      outN.textContent = n.toLocaleString("en-US");
      outP.textContent = pfmt(n);
      outO.textContent = "Odds " + (n + 1).toLocaleString("en-US") + " to 1";
      note.innerHTML = msg || noteBase;
      paintDawn();
    }
    range.addEventListener("input", function () { n = toN(+range.value); render(); });
    document.querySelectorAll("[data-days]").forEach(function (b) {
      b.addEventListener("click", function () { n = +b.getAttribute("data-days"); range.value = toV(n); render(); });
    });
    document.querySelector("[data-copy]").addEventListener("click", function () {
      render("You counted a copy of the record. It is not another morning, so <i>n</i> stays at " + n.toLocaleString("en-US") + " and the chance does not move.");
    });
    addEventListener("resize", paintDawn);
    render();
  }

  /* ---------- Footer mini chart ---------- */
  var mini = document.querySelector("[data-minisky]");
  if (mini) {
    var mf = L.fit(mini, 2), mctx = mini.getContext("2d"), G2 = layout(projector(19.83, 28), mf.w / 2, mf.h / 2, mf.w * 0.9, mf.h * 0.9);
    var MP = G2.pts.map(G2.map);
    mctx.strokeStyle = "rgba(170,185,230,.35)"; mctx.lineWidth = mf.dpr * 0.8;
    LINES.forEach(function (l) { var A = MP[idx[l[0]]], B2 = MP[idx[l[1]]]; mctx.beginPath(); mctx.moveTo(A[0], A[1]); mctx.lineTo(B2[0], B2[1]); mctx.stroke(); });
    mctx.strokeStyle = "#f3c26b"; mctx.setLineDash([3 * mf.dpr, 3 * mf.dpr]); mctx.beginPath();
    TRI.forEach(function (n2, i) { var p = MP[idx[n2]]; i ? mctx.lineTo(p[0], p[1]) : mctx.moveTo(p[0], p[1]); }); mctx.closePath(); mctx.stroke();
    S.forEach(function (s, i) { mctx.fillStyle = ORACLE[s[0]] ? "#ffe2aa" : "#dfe5ff"; mctx.beginPath(); mctx.arc(MP[i][0], MP[i][1], starR(s[3], mf.dpr) * 0.45, 0, 7); mctx.fill(); });
  }
})();
