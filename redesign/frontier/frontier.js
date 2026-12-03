/* Frontier: WebGL "branching futures" hero, solid bar on scroll, system glyphs. */
(function () {
  "use strict";
  var bar = document.getElementById("bar");
  Lab.menu(bar);
  var onScroll = function () { bar.classList.toggle("solid", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  document.querySelectorAll("[data-glyph]").forEach(function (c) {
    var col = getComputedStyle(c.closest(".system")).getPropertyValue("--sys").trim();
    Lab.glyph(c, c.dataset.glyph, { ink: "rgba(235,231,223,.9)", faint: "rgba(235,231,223,.12)", accent: col });
  });

  var canvas = document.getElementById("futures");
  var PATHS = 520, STEPS = 140, T0 = 0.38;
  var VS = [
    "attribute vec2 a; uniform float u_time; uniform float u_aspect; uniform vec2 u_mouse; varying float v_a; varying float v_t;",
    "float h(float n){ return fract(sin(n * 127.1) * 43758.5453); }",
    "void main(){",
    "  float id = a.x, t = a.y, d = t - " + T0.toFixed(2) + ";",
    "  float spread = d > 0.0 ? pow(d / " + (1 - T0).toFixed(2) + ", 1.15) : pow(-d / " + T0.toFixed(2) + ", 1.4) * 0.5;",
    "  float s1 = h(id * 13.1 + 0.3), s2 = h(id * 7.7 + 1.1), s3 = h(id * 3.3 + 2.7);",
    "  float g = ((s1 + s2 + s3) / 3.0 * 2.0 - 1.0) * 1.8;",
    "  float y = g * spread * 0.58;",
    "  y += spread * 0.07 * sin(t * 9.0 + s2 * 6.283 + u_time * 0.35) + spread * 0.035 * sin(t * 23.0 + s3 * 6.283 - u_time * 0.5);",
    "  y += u_mouse.y * spread * 0.12 * (d > 0.0 ? 1.0 : 0.0);",
    "  float x = mix(-1.05, 1.05, t);",
    "  gl_Position = vec4(x, y * min(1.0, 1.6 / u_aspect + 0.35) * 0.8 + 0.5, 0.0, 1.0);",
    "  v_a = exp(-g * g * 1.3); v_t = t;",
    "}"
  ].join("\n");
  var FS = [
    "precision mediump float; varying float v_a; varying float v_t;",
    "void main(){",
    "  float fade = smoothstep(0.0, 0.12, v_t) * smoothstep(1.0, 0.82, v_t);",
    "  vec3 cool = vec3(0.42, 0.50, 0.70), warm = vec3(1.0, 0.93, 0.84), sig = vec3(0.92, 0.41, 0.20);",
    "  vec3 c = mix(cool, warm, v_a); c = mix(c, sig, smoothstep(0.93, 1.0, v_a) * 0.6);",
    "  gl_FragColor = vec4(c, (0.035 + 0.30 * v_a) * fade);",
    "}"
  ].join("\n");

  function webgl() {
    var gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: false });
    if (!gl) return false;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return false;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    var data = new Float32Array(PATHS * STEPS * 4), k = 0;
    for (var p = 0; p < PATHS; p++) for (var s = 0; s < STEPS; s++) {
      data[k++] = p / PATHS; data[k++] = s / STEPS; data[k++] = p / PATHS; data[k++] = (s + 1) / STEPS;
    }
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.useProgram(pr);
    var loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uT = gl.getUniformLocation(pr, "u_time"), uA = gl.getUniformLocation(pr, "u_aspect"), uM = gl.getUniformLocation(pr, "u_mouse");
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    var mouse = [0, 0], target = [0, 0];
    window.addEventListener("pointermove", function (e) { target[1] = -(e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
    Lab.loop(canvas, function (t) {
      var s = Lab.fit(canvas, 1.5);
      mouse[1] += (target[1] - mouse[1]) * 0.04;
      gl.viewport(0, 0, s.w, s.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uT, t); gl.uniform1f(uA, s.w / s.h); gl.uniform2f(uM, mouse[0], mouse[1]);
      gl.drawArrays(gl.LINES, 0, PATHS * STEPS * 2);
    });
    return true;
  }

  // Same geometry in 2D canvas, drawn once: the fallback when WebGL is unavailable.
  function fallback() {
    var c = canvas.getContext("2d"); if (!c) return;
    var s = Lab.fit(canvas, 1), w = s.w, h = s.h, hash = function (n) { var x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    c.globalCompositeOperation = "lighter";
    for (var p = 0; p < 220; p++) {
      var id = p / 220, g = ((hash(id * 13.1 + .3) + hash(id * 7.7 + 1.1) + hash(id * 3.3 + 2.7)) / 3 * 2 - 1) * 1.8, va = Math.exp(-g * g * 1.3);
      c.strokeStyle = "rgba(" + Math.round(107 + 148 * va) + "," + Math.round(128 + 109 * va) + "," + Math.round(179 + 35 * va) + "," + (0.05 + 0.3 * va) + ")";
      c.beginPath();
      for (var i = 0; i <= 80; i++) {
        var t = i / 80, d = t - T0, sp = d > 0 ? Math.pow(d / (1 - T0), 1.15) : Math.pow(-d / T0, 1.4) * 0.5;
        var y = g * sp * 0.58 + sp * 0.07 * Math.sin(t * 9 + hash(id * 7.7 + 1.1) * 6.283);
        var X = (t * 2.1 - 1.05 + 1) / 2 * w, Y = (1 - (y * 0.8 + 0.5 + 1) / 2) * h;
        if (i) c.lineTo(X, Y); else c.moveTo(X, Y);
      }
      c.stroke();
    }
  }
  if (canvas && !webgl()) fallback();
})();
