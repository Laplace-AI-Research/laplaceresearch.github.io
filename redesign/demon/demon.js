/* Concept I — The Demon.
   Hero: bodies advected by one fixed, divergence-free field. Outside the lens each is drawn
   as a soft blur (where it probably is); inside, as a sharp point with its exact future path. */
(function () {
  "use strict";
  var L = window.Lab, reduced = L.reduced;
  L.menu(document.getElementById("bar"));

  /* ---------- Field ---------- */
  // Periodic in x over XR and in y over 1, so the wrap has no seam.
  var A = 2.2, B = Math.PI * 2, C = 1.3, D = Math.PI * 2, KX = 4, KY = Math.PI * 6;
  function period(xr) { A = Math.PI * 2 * Math.max(1, Math.round(xr * 0.7)) / xr; C = Math.PI * 2 / xr; KX = Math.PI * 2 * Math.max(2, Math.round(xr * 1.6)) / xr; }
  function vel(x, y, t, o) {
    var p1 = 0.07 * t, p2 = -0.05 * t, p3 = 0.1 * t;
    var sx = Math.sin(A * x + p1), cy = Math.cos(B * y + p2), q = Math.cos(C * x - D * y + p3);
    var w = 0.32 * Math.cos(KX * x + KY * y - 0.13 * t);
    o[0] = B * sx * cy - 0.45 * D * q + KY * w * 0.5;
    o[1] = -(A * Math.cos(A * x + p1) * Math.sin(B * y + p2) + 0.45 * C * q + KX * w * 0.5);
  }

  var cv = document.getElementById("field");
  if (cv && cv.getContext) {
    var ctx = cv.getContext("2d"), hero = cv.parentElement;
    var N = innerWidth < 700 ? 1300 : 2800, P = new Float32Array(N * 2), rnd = L.rng(1814);
    var tmp = [0, 0], simT = 0, DT = 0.0019, XR = Math.max(1, cv.clientWidth / Math.max(1, cv.clientHeight));
    period(XR);
    var hudN = document.querySelector("[data-hud-n]");
    if (hudN) hudN.textContent = N.toLocaleString("en-US");
    for (var i = 0; i < N; i++) { P[i * 2] = rnd() * XR; P[i * 2 + 1] = rnd(); }
    function step() {
      for (var i = 0; i < N; i++) {
        var x = P[i * 2], y = P[i * 2 + 1];
        vel(x, y, simT, tmp);
        x += tmp[0] * DT; y += tmp[1] * DT;
        if (y < 0) y += 1; else if (y > 1) y -= 1;
        if (x < 0) x += XR; else if (x > XR) x -= XR;
        P[i * 2] = x; P[i * 2 + 1] = y;
      }
      simT += 0.016;
    }
    for (var w = 0; w < 140; w++) step();

    var sprite = document.createElement("canvas"); sprite.width = sprite.height = 64;
    (function () {
      var g = sprite.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, "rgba(235,232,225,1)"); r.addColorStop(0.35, "rgba(235,232,225,.35)"); r.addColorStop(1, "rgba(235,232,225,0)");
      g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    })();

    var target = null, lens = { x: 0, y: 0, init: false }, lastMove = -1e9;
    function setTarget(e) { var r = cv.getBoundingClientRect(); target = { x: e.clientX - r.left, y: e.clientY - r.top }; lastMove = performance.now(); }
    hero.addEventListener("pointermove", setTarget, { passive: true });
    hero.addEventListener("pointerdown", setTarget, { passive: true });

    var trail = document.createElement("canvas"), tctx = trail.getContext("2d");
    function paintField(W, H, d, fade) {
      if (trail.width !== W || trail.height !== H) {
        trail.width = W; trail.height = H; XR = Math.max(1, W / H); period(XR);
        for (var i = 0; i < N; i++) P[i * 2] %= XR;
        tctx.fillStyle = "#000"; tctx.fillRect(0, 0, W, H);
      }
      tctx.globalCompositeOperation = "source-over";
      tctx.fillStyle = "rgba(0,0,0," + fade + ")"; tctx.fillRect(0, 0, W, H);
      tctx.globalCompositeOperation = "lighter";
      var sz = 7 * d, hs = sz / 2;
      tctx.globalAlpha = 0.2;
      for (var i = 0; i < N; i++) {
        var x = P[i * 2];
        tctx.drawImage(sprite, x * H - hs, P[i * 2 + 1] * H - hs, sz, sz);
      }
      tctx.globalAlpha = 1;
    }

    L.loop(cv, function (t) {
      var f = L.fit(cv, 2), W = f.w, H = f.h, d = f.dpr;
      if (reduced) {
        if (trail.width !== W || trail.height !== H) {
          trail.width = 0; paintField(W, H, d, 1);
          for (var q = 0; q < 70; q++) { step(); paintField(W, H, d, 0.05); }
        }
      } else { step(); paintField(W, H, d, 0.07); }
      var s = H, ox = 0;
      var R = Math.min(W, H) * (W < 900 * d ? 0.22 : 0.16);
      var idle = performance.now() - lastMove > 2600 || !target;
      var mob = W < 900 * d, gx, gy;
      var hx = mob ? 0.62 : 0.76, hy = mob ? 0.2 : 0.3;
      if (reduced) { gx = W * hx; gy = H * hy; }
      else if (idle) { gx = W * (hx + (mob ? 0.08 : 0.1) * Math.sin(t * 0.23)); gy = H * (hy + 0.08 * Math.sin(t * 0.37 + 1)); }
      else { gx = target.x * d; gy = target.y * d; }
      if (!lens.init || reduced) { lens.x = gx; lens.y = gy; lens.init = true; }
      lens.x += (gx - lens.x) * 0.12; lens.y += (gy - lens.y) * 0.12;

      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(trail, 0, 0);

      // Lens
      ctx.save();
      ctx.beginPath(); ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = "rgba(0,0,0,.94)"; ctx.fillRect(lens.x - R, lens.y - R, R * 2, R * 2);
      var seen = 0, near = [];
      ctx.lineWidth = 0.8 * d;
      for (var j = 0; j < N; j++) {
        var x = P[j * 2], y = P[j * 2 + 1], qx = x * s, qy = y * s;
        var dx = qx - lens.x, dy = qy - lens.y, dd = dx * dx + dy * dy;
        if (dd > R * R) continue;
        seen++;
        ctx.beginPath(); ctx.moveTo(qx, qy);
        var fx = x, fy = y, ft = simT;
        for (var k = 0; k < 26; k++) { vel(fx, fy, ft, tmp); fx += tmp[0] * DT * 2.4; fy += tmp[1] * DT * 2.4; ft += 0.038; ctx.lineTo(fx * s, fy * s); }
        ctx.strokeStyle = "rgba(235,232,225,.22)"; ctx.stroke();
        ctx.fillStyle = "#ebe8e1"; ctx.fillRect(qx - d, qy - d, 2 * d, 2 * d);
        if (near.length < 4) near.push([dd, qx, qy, x / XR, y]);
        else { near.sort(function (a, b) { return a[0] - b[0]; }); if (dd < near[3][0]) near[3] = [dd, qx, qy, x / XR, y]; }
      }
      ctx.font = 9.5 * d + "px 'Geist Mono', monospace";
      near.forEach(function (n) {
        ctx.fillStyle = "#ff5a1f"; ctx.beginPath(); ctx.arc(n[1], n[2], 2.6 * d, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(235,232,225,.75)";
        ctx.fillText("x " + n[3].toFixed(4) + "  y " + n[4].toFixed(4), n[1] + 7 * d, n[2] - 5 * d);
      });
      ctx.restore();

      // Ring, ticks, readout
      ctx.strokeStyle = "rgba(235,232,225,.55)"; ctx.lineWidth = d;
      ctx.beginPath(); ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2); ctx.stroke();
      for (var a = 0; a < 72; a++) {
        var th = a / 72 * Math.PI * 2, l = a % 6 ? 4 : 9;
        ctx.beginPath(); ctx.moveTo(lens.x + Math.cos(th) * (R + 3 * d), lens.y + Math.sin(th) * (R + 3 * d));
        ctx.lineTo(lens.x + Math.cos(th) * (R + (3 + l) * d), lens.y + Math.sin(th) * (R + (3 + l) * d)); ctx.stroke();
      }
      ctx.strokeStyle = "#ff5a1f"; ctx.lineWidth = 2 * d;
      var ph = reduced ? 0 : t * 0.6;
      ctx.beginPath(); ctx.arc(lens.x, lens.y, R, ph, ph + 0.5); ctx.stroke();
      ctx.fillStyle = "rgba(235,232,225,.8)"; ctx.font = 10 * d + "px 'Geist Mono', monospace";
      var lab = "OBSERVED " + seen + " / " + N, lw = ctx.measureText(lab).width, lx = lens.x + R * 0.72;
      if (lx + lw > W - 12 * d) lx = lens.x - R * 0.72 - lw;
      ctx.fillText(lab, lx, lens.y - R * 0.78 - 10 * d);
    });
  }

  /* ---------- Passage reveal ---------- */
  var bq = document.querySelector("[data-reveal] p");
  if (bq && !reduced) {
    var text = bq.textContent, keyStart = text.indexOf("nothing would be uncertain");
    var pos = 0, html = text.split(/(\s+)/).map(function (tok) {
      var at = pos; pos += tok.length;
      if (/^\s+$/.test(tok)) return tok;
      var key = at >= keyStart && at < keyStart + 26;
      return '<span class="w' + (key ? " key" : "") + '">' + tok + "</span>";
    }).join("");
    bq.innerHTML = html;
    var words = bq.querySelectorAll(".w"), sec = document.getElementById("passage"), lit = -1;
    var upd = function () {
      var r = sec.getBoundingClientRect(), span = r.height - innerHeight;
      var p = Math.min(1, Math.max(0, (-r.top + innerHeight * 0.35) / Math.max(1, span)));
      var n = Math.round(p * words.length * 1.05);
      if (n === lit) return;
      lit = n;
      for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i < n);
    };
    addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  }

  /* ---------- Fragment lenses ---------- */
  function lensSim(cv, kind) {
    var ctx = cv.getContext("2d"), rnd = L.rng(kind.length * 7919), M = 420, g = [];
    for (var i = 0; i < M; i++) {
      var u = rnd() || 1e-6, v = rnd();
      g.push([Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283 * v), Math.sqrt(-2 * Math.log(u)) * Math.sin(6.283 * v), rnd(), rnd()]);
    }
    L.loop(cv, function (t) {
      var f = L.fit(cv, 2), S = f.w, d = f.dpr, c = S / 2, R = S * 0.46;
      ctx.clearRect(0, 0, S, S);
      ctx.save(); ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.clip();
      ctx.fillStyle = "#050505"; ctx.fillRect(0, 0, S, S);
      var dot = function (x, y, r, col) { ctx.fillStyle = col; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
      if (kind === "oracle") {
        var cyc = (t % 9) / 9, k = Math.min(4, Math.floor(cyc * 6)), tx = c + R * 0.18, ty = c - R * 0.12;
        var sig = R * 0.62 / Math.sqrt(1 + k * 2.2);
        var probes = [[-.5, .3], [.42, -.46], [.1, .52], [.3, .08]];
        for (var p = 0; p < k; p++) {
          var px = c + probes[p][0] * R, py = c + probes[p][1] * R;
          ctx.strokeStyle = "rgba(255,90,31,.8)"; ctx.lineWidth = d;
          ctx.beginPath(); ctx.arc(px, py, 7 * d, 0, 7); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(tx, ty); ctx.strokeStyle = "rgba(255,90,31,.25)"; ctx.stroke();
        }
        for (var i = 0; i < M; i++) dot(tx + g[i][0] * sig, ty + g[i][1] * sig, 1.1 * d, "rgba(235,232,225,.75)");
        ctx.fillStyle = "rgba(235,232,225,.6)"; ctx.font = 10 * d + "px 'Geist Mono', monospace";
        ctx.fillText("observations " + k + "  σ " + (sig / R).toFixed(2), c - R * 0.5, c + R * 0.82);
      } else if (kind === "signet") {
        var cols = 7, rows = 7, gap = R * 1.5 / (cols - 1), x0 = c - gap * 3, y0 = c - gap * 3;
        var bad = Math.floor(t / 2.2) % (cols * rows), pulse = 0.5 + 0.5 * Math.sin(t * 6);
        ctx.lineWidth = 0.8 * d;
        for (var r = 0; r < rows; r++) for (var q = 0; q < cols; q++) {
          var id = r * cols + q, x = x0 + q * gap, y = y0 + r * gap;
          if (id === bad) continue;
          ctx.strokeStyle = "rgba(235,232,225,.18)";
          if (q < cols - 1 && id + 1 !== bad) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + gap, y); ctx.stroke(); }
          if (r < rows - 1 && id + cols !== bad) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + gap); ctx.stroke(); }
          dot(x, y, 1.6 * d, "rgba(235,232,225,.85)");
        }
        var bx = x0 + (bad % cols) * gap, by = y0 + Math.floor(bad / cols) * gap;
        ctx.strokeStyle = "rgba(255,90,31," + (0.4 + 0.6 * pulse) + ")"; ctx.lineWidth = 1.4 * d;
        ctx.beginPath(); ctx.arc(bx, by, 9 * d, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx - 5 * d, by - 5 * d); ctx.lineTo(bx + 5 * d, by + 5 * d); ctx.moveTo(bx + 5 * d, by - 5 * d); ctx.lineTo(bx - 5 * d, by + 5 * d); ctx.stroke();
        ctx.fillStyle = "rgba(235,232,225,.6)"; ctx.font = 10 * d + "px 'Geist Mono', monospace";
        ctx.fillText("pasted record · rejected", c - R * 0.48, c + R * 0.84);
      } else if (kind === "conviction") {
        var T = t % 10, side = T < 5 ? -1 : 1, since = T < 5 ? T : T - 5;
        var press = (Math.abs(T - 2.5) < 0.6 || Math.abs(T - 7.5) < 0.6);
        if (since < 1.2) {
          ctx.strokeStyle = "rgba(255,90,31," + (1 - since / 1.2) + ")"; ctx.lineWidth = 1.5 * d;
          ctx.beginPath(); ctx.arc(c, c + R * 0.9, since * R * 1.4, 0, 7); ctx.stroke();
        }
        if (press) {
          ctx.strokeStyle = "rgba(235,232,225,.25)"; ctx.lineWidth = d;
          ctx.beginPath(); ctx.arc(c, c - R * 0.9, (T % 2.5 + 0.6) * R * 0.6, 0, 7); ctx.stroke();
        }
        for (var i = 0; i < M; i++) {
          var delay = g[i][2] * 0.9, pr = Math.min(1, Math.max(0, (since - delay) / 1.1));
          pr = pr * pr * (3 - 2 * pr);
          var cx = c + R * 0.42 * (-side + 2 * side * pr);
          var jit = press ? Math.sin(t * 22 + i) * 3 * d : 0;
          dot(cx + g[i][0] * R * 0.13 + jit, c + g[i][1] * R * 0.2, 1.1 * d, "rgba(235,232,225,.78)");
        }
        ctx.fillStyle = "rgba(235,232,225,.6)"; ctx.font = 10 * d + "px 'Geist Mono', monospace";
        ctx.fillText(press ? "pressure · holds" : since < 1.6 ? "evidence · revises" : "stable", c - R * 0.3, c + R * 0.84);
      } else {
        var bins = 10, bw = R * 1.4 / bins, bx0 = c - R * 0.7, base = c + R * 0.62, hmax = R * 1.24;
        var prog = reduced ? 1 : Math.min(1, (t % 11) / 7);
        ctx.setLineDash([3 * d, 4 * d]); ctx.strokeStyle = "rgba(235,232,225,.35)"; ctx.lineWidth = d;
        ctx.beginPath(); ctx.moveTo(bx0, base); ctx.lineTo(bx0 + bw * bins, base - hmax); ctx.stroke(); ctx.setLineDash([]);
        for (var b = 0; b < bins; b++) {
          var obs = (b + 0.5) / bins + [0.02, -0.03, 0.01, 0.03, -0.02, 0.01, -0.01, 0.02, -0.02, -0.01][b];
          var hgt = obs * hmax * prog, n = Math.floor(hgt / (3.2 * d));
          for (var m = 0; m < n; m++) for (var z = 0; z < 4; z++) dot(bx0 + b * bw + bw * (0.2 + z * 0.2), base - m * 3.2 * d, 1 * d, "rgba(235,232,225,.7)");
          dot(bx0 + b * bw + bw / 2, base - hgt, 2.4 * d, "#ff5a1f");
        }
        ctx.fillStyle = "rgba(235,232,225,.6)"; ctx.font = 10 * d + "px 'Geist Mono', monospace";
        ctx.fillText("said p · happened p", c - R * 0.38, c + R * 0.84);
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(235,232,225,.4)"; ctx.lineWidth = d;
      ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#ff5a1f"; ctx.lineWidth = 2 * d;
      var a0 = reduced ? -1.9 : t * 0.4;
      ctx.beginPath(); ctx.arc(c, c, R, a0, a0 + 0.35); ctx.stroke();
    });
  }
  document.querySelectorAll("[data-frag]").forEach(function (cv) { lensSim(cv, cv.getAttribute("data-frag")); });

  /* ---------- Shortcut ring ---------- */
  var sens = document.querySelector("[data-sensor]"), arc = document.querySelector("[data-arc]");
  if (sens && arc) sens.addEventListener("sensor", function (e) { arc.setAttribute("stroke-dasharray", (e.detail.p * 100).toFixed(2) + " 100"); });
})();
