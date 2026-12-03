/* Concept III — The Present Line. Scroll is time: the orange line is now.
   Above it the path has happened; below it a fan of futures. Text below the line is drawn uncertain. */
(function () {
  "use strict";
  var L = window.Lab, reduced = L.reduced;
  L.menu(document.getElementById("bar"));
  var nowEl = document.querySelector(".now"), clock = document.querySelector("[data-clock]");
  function nowY() { return nowEl.getBoundingClientRect().top; }

  /* clock */
  if (clock) {
    var tick = function () {
      var d = new Date();
      clock.textContent = d.toISOString().slice(0, 10) + " " + d.toTimeString().slice(0, 8);
    };
    tick(); setInterval(tick, 1000);
  }

  /* uncertainty on text below the line */
  var els = [].slice.call(document.querySelectorAll("[data-u] h2, [data-u] h3, [data-u] .sec-sub, [data-u] li, [data-u] figure, [data-u] .ctas, [data-u] p:not(.idx)"))
    .filter(function (e) { return !e.closest(".gm") && !e.parentElement.closest("li, figure"); });
  els.forEach(function (e) { e.classList.add("u"); });
  var fcs = [].slice.call(document.querySelectorAll("[data-fc]"));
  fcs.forEach(function (e) { var s = document.createElement("span"); s.setAttribute("data-fs", ""); e.appendChild(s); });

  /* fan */
  var cv = document.getElementById("fan"), ctx = cv.getContext("2d");
  function pathX(yAbs, W) {
    return W * 0.06 * Math.sin(yAbs / 310) + W * 0.035 * Math.sin(yAbs / 97 + 1.3) + W * 0.018 * Math.sin(yAbs / 41 + 0.4);
  }
  var Z = [1.96, 1.2816, 0.674], ALPHA = [0.07, 0.09, 0.13];
  function draw() {
    var f = L.fit(cv, 2), W = f.w, H = f.h, d = f.dpr, mob = W < 860 * d;
    var cx = W * (mob ? 0.8 : 0.76), ny = nowY() * d, sy = scrollY * d;
    ctx.clearRect(0, 0, W, H);
    var xAt = function (y) { return cx + pathX((sy + y) / d, mob ? W * 1.4 : W); };
    // realized path
    ctx.strokeStyle = "#0b0b0b"; ctx.lineWidth = 1.8 * d; ctx.beginPath();
    for (var y = 0; y <= ny; y += 3 * d) { var x = xAt(y); y ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    // fan
    var x0 = xAt(ny), slope = (xAt(ny) - xAt(ny - 30 * d)) / (30 * d), span = H - ny;
    var k = (mob ? W * 0.14 : W * 0.085) / Math.sqrt(span);
    var mean = function (s) { return x0 + slope * s * Math.exp(-s / (span * 0.6)) * 0.8; };
    Z.forEach(function (z, i) {
      ctx.fillStyle = "rgba(255,79,0," + ALPHA[i] + ")"; ctx.beginPath();
      for (var s = 0; s <= span; s += 4 * d) ctx.lineTo(mean(s) - z * k * Math.sqrt(s), ny + s);
      for (var s2 = span; s2 >= 0; s2 -= 4 * d) ctx.lineTo(mean(s2) + z * k * Math.sqrt(s2), ny + s2);
      ctx.fill();
    });
    var rnd = L.rng(1749), step = 6 * d;
    ctx.lineWidth = 0.8 * d; ctx.strokeStyle = "rgba(11,11,11,.16)";
    for (var p = 0; p < 22; p++) {
      var x = x0, s = 0; ctx.beginPath(); ctx.moveTo(x, ny);
      while (s < span) { s += step; x += slope * step * Math.exp(-s / (span * 0.6)) * 0.8 + (rnd() + rnd() + rnd() - 1.5) * 2 * k * Math.sqrt(step); ctx.lineTo(x, ny + s); }
      ctx.stroke();
    }
    ctx.fillStyle = "#ff4f00"; ctx.beginPath(); ctx.arc(x0, ny, 5 * d, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,79,0,.35)"; ctx.lineWidth = d; ctx.beginPath(); ctx.arc(x0, ny, 11 * d, 0, 7); ctx.stroke();
    // band labels
    ctx.font = 10 * d + "px 'Geist Mono', monospace"; ctx.fillStyle = "rgba(255,79,0,.9)";
    var lyS = span * 0.7;
    ["95%", "80%", "50%"].forEach(function (t, i) { ctx.fillText(t, mean(lyS) + Z[i] * k * Math.sqrt(lyS) + 6 * d, ny + lyS - i * 14 * d); });

    // text uncertainty + forecast tags
    var line = nowY(), below = Math.max(1, innerHeight - line);
    if (!reduced) els.forEach(function (e) {
      var r = e.getBoundingClientRect(), u = Math.pow(Math.min(1, Math.max(0, (r.top + Math.min(r.height, 60) * 0.5 - line) / below)), 0.7);
      e.style.setProperty("--u", u.toFixed(3));
    });
    fcs.forEach(function (e) {
      var past = e.getBoundingClientRect().top < line, s = e.lastChild;
      s.textContent = past ? "  ·  resolved: you got here" : "  ·  forecast p = " + e.getAttribute("data-fc");
    });
  }
  var queued = false;
  var req = function () { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; draw(); }); } };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(req);

  /* calibration game */
  var g = document.querySelector("[data-game]");
  if (g) {
    var die = function () { return 1 + Math.floor(Math.random() * 6); };
    var Q = [
      { q: "A fair die is rolled. Will it show a 6?", p: 1 / 6, run: function () { var r = die(); return [r === 6, "Rolled " + r]; } },
      { q: "A fair coin is tossed. Will it land heads?", p: 1 / 2, run: function () { var h = Math.random() < 0.5; return [h, h ? "Heads" : "Tails"]; } },
      { q: "Two dice are rolled. Will they sum to 8 or more?", p: 15 / 36, run: function () { var a = die(), b = die(); return [a + b >= 8, "Rolled " + a + " + " + b]; } },
      { q: "Four dice are rolled. Will at least one show a 6? (The Chevalier de Méré’s bet.)", p: 671 / 1296, run: function () { var r = [die(), die(), die(), die()]; return [r.indexOf(6) >= 0, "Rolled " + r.join(", ")]; } },
      { q: "A card is drawn from a full deck. Will it be an ace or a face card?", p: 16 / 52, run: function () { var c = Math.floor(Math.random() * 52), rk = c % 13, names = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"], su = ["♠", "♥", "♦", "♣"][Math.floor(c / 13)]; return [rk === 0 || rk >= 10, "Drew " + names[rk] + su]; } }
    ];
    var i = 0, scores = [], q = function (s) { return g.querySelector(s); };
    var range = q("#gp"), pv = q("[data-pv]"), commit = q("[data-commit]"), log = q("[data-glog]"), sum = q("[data-gsum]");
    var pc = function (x) { return (Math.round(x * 1000) / 10).toFixed(1).replace(/\.0$/, "") + "%"; };
    function show() {
      var done = i >= Q.length;
      q("[data-step]").textContent = done ? "Resolved" : "Question " + (i + 1) + " of " + Q.length;
      q("[data-q]").textContent = done ? "All five questions have resolved." : Q[i].q;
      range.disabled = commit.disabled = done;
      if (done) {
        var mine = scores.reduce(function (a, b) { return a + b; }, 0) / scores.length;
        var ideal = Q.reduce(function (a, x) { return a + x.p * (1 - x.p); }, 0) / Q.length;
        sum.innerHTML = "Your mean Brier score: <strong>" + mine.toFixed(3) + "</strong>. Always 50%: 0.250. A forecaster who knew the exact odds would expect " + ideal.toFixed(3) + ". Five questions is mostly luck; Tarot-Draw is scored on 3,000.";
      } else sum.textContent = "";
    }
    range.addEventListener("input", function () { pv.textContent = range.value + "%"; });
    commit.addEventListener("click", function () {
      var p = range.value / 100, r = Q[i].run(), o = r[0] ? 1 : 0, b = (p - o) * (p - o);
      scores.push(b);
      var li = document.createElement("li");
      li.innerHTML = "<b>" + (i + 1) + ".</b> " + r[1] + " → <b>" + (o ? "Yes" : "No") + "</b>. You said " + pc(p) + ", Brier " + b.toFixed(3) + ". Exact odds: " + pc(Q[i].p) + ".";
      log.appendChild(li);
      i++; range.value = 50; pv.textContent = "50%"; show();
      if (i < Q.length) range.focus();
    });
    q("[data-restart]").addEventListener("click", function () { i = 0; scores = []; log.innerHTML = ""; range.value = 50; pv.textContent = "50%"; show(); range.focus(); });
    show();
  }
})();
