/* Chaos Theory Steps — interactive tools for Modules 8, 14 and 15: linear phase portraits, predator–prey,
   hysteresis, invariant density, permutation entropy, circle map, power converter, DCSK, chaotic random
   numbers and reservoir computing. Mounted with the prefix "nx_". */
var W5 = (function () {
  "use strict";
  var h = W.h, fmt = W.fmt;
  function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim() || "#888"; }
  function slider(label, min, max, step, val, onInput, dig) {
    var d = dig == null ? 2 : dig;
    var wrap = h("label", { class: "sl" }), top = h("div", { class: "sl-top" }), out = h("b", null, fmt(val, d));
    top.appendChild(h("span", null, label)); top.appendChild(out);
    var inp = h("input", { type: "range", min: min, max: max, step: step, value: val });
    inp.addEventListener("input", function () { out.textContent = fmt(+inp.value, d); onInput(+inp.value); });
    wrap.appendChild(top); wrap.appendChild(inp);
    wrap.set = function (v) { inp.value = v; out.textContent = fmt(v, d); };
    return wrap;
  }
  function buttons(list) {
    var row = h("div", { class: "btnrow" });
    list.forEach(function (b) { var x = h("button", { class: "btn ghost" }, b[0]); x.onclick = b[1]; row.appendChild(x); });
    return row;
  }
  function seg(options, cur, onPick) {
    var row = h("div", { class: "seg", style: "margin:6px 0;flex-wrap:wrap" }), btns = [];
    options.forEach(function (o, i) {
      var b = h("button", { class: i === cur ? "on" : "" }, o);
      b.onclick = function () { btns.forEach(function (x) { x.className = ""; }); b.className = "on"; onPick(i); };
      btns.push(b); row.appendChild(b);
    });
    return row;
  }
  function pill(kind, t) { return "<span class='pill " + kind + "'>" + t + "</span>"; }
  function put(box, node) { box.innerHTML = ""; box.appendChild(node); }
  function whyBox(html) {
    var d = h("details", { class: "numsrc" });
    d.appendChild(h("summary", null, "ⓘ Where do the default numbers come from?"));
    d.appendChild(h("div", { class: "whybody" }, html)); return d;
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function gauss(R) { var u = Math.max(1e-12, R()), v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  // canvas phase plane with axes
  function plane(xMin, xMax, yMin, yMax, xl, yl) {
    var Wd = 360, Ht = 300, L = 36, B = 30, T = 8, Rm = 8, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cv = h("canvas", { class: "cv" }); cv.width = Wd * dpr; cv.height = Ht * dpr; cv.style.width = "100%"; cv.style.height = "auto";
    var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    function X(x) { return L + (x - xMin) / (xMax - xMin) * (Wd - L - Rm); }
    function Y(y) { return T + (1 - (y - yMin) / (yMax - yMin)) * (Ht - T - B); }
    ctx.strokeStyle = css("--line"); ctx.fillStyle = css("--muted"); ctx.lineWidth = 1; ctx.font = "10px system-ui, sans-serif";
    for (var i = 0; i <= 4; i++) {
      var xv = xMin + (xMax - xMin) * i / 4, yv = yMin + (yMax - yMin) * i / 4;
      ctx.beginPath(); ctx.moveTo(X(xv), T); ctx.lineTo(X(xv), Ht - B); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(L, Y(yv)); ctx.lineTo(Wd - Rm, Y(yv)); ctx.stroke();
      ctx.textAlign = "center"; ctx.fillText(fmt(xv, 2), X(xv), Ht - B + 12);
      ctx.textAlign = "right"; ctx.fillText(fmt(yv, 2), L - 3, Y(yv) + 3);
    }
    ctx.textAlign = "center"; ctx.font = "11px system-ui, sans-serif";
    if (xl) ctx.fillText(xl, (L + Wd) / 2, Ht - 3);
    if (yl) { ctx.save(); ctx.translate(10, (T + Ht - B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yl, 0, 0); ctx.restore(); }
    var wrap = h("div", { class: "chartwrap" }); wrap.appendChild(cv);
    return { wrap: wrap, ctx: ctx, X: X, Y: Y, inside: function (x, y) { return x >= xMin && x <= xMax && y >= yMin && y <= yMax; } };
  }
  function path(P, pts, color, w) {
    var c = P.ctx; c.strokeStyle = color; c.lineWidth = w || 1.5; c.beginPath(); var pen = false;
    pts.forEach(function (p) { if (!isFinite(p[0]) || !isFinite(p[1]) || Math.abs(p[0]) > 1e6) { pen = false; return; } if (!pen) { c.moveTo(P.X(p[0]), P.Y(p[1])); pen = true; } else c.lineTo(P.X(p[0]), P.Y(p[1])); });
    c.stroke();
  }
  function rk4(f, s, dt) {
    var k1 = f(s), a = [s[0] + dt / 2 * k1[0], s[1] + dt / 2 * k1[1]], k2 = f(a), b = [s[0] + dt / 2 * k2[0], s[1] + dt / 2 * k2[1]], k3 = f(b), c = [s[0] + dt * k3[0], s[1] + dt * k3[1]], k4 = f(c);
    return [s[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), s[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
  }

  // ---------- 1. linear systems ----------
  function linear(el) {
    var A = [-1, -4, 4, -1];
    el.appendChild(h("div", { class: "wtitle" }, "ẋ = a·x + b·y,  ẏ = c·x + d·y"));
    var names = ["a", "b", "c", "d"], sls = [];
    names.forEach(function (n, i) { var s = slider(n, -5, 5, 0.1, A[i], function (v) { A[i] = v; draw(); }, 1); sls.push(s); el.appendChild(s); });
    function set(v) { v.forEach(function (x, i) { A[i] = x; sls[i].set(x); }); draw(); }
    el.appendChild(buttons([["Saddle", function () { set([1, 1, 4, 1]); }], ["Stable node", function () { set([-3, 0, 0, -1]); }], ["Stable spiral", function () { set([-1, -4, 4, -1]); }], ["Centre", function () { set([0, 1, -9, 0]); }], ["Unstable spiral", function () { set([0.5, -3, 3, 0.5]); }]]));
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function draw() {
      var P = plane(-3, 3, -3, 3, "x", "y"), f = function (s) { return [A[0] * s[0] + A[1] * s[1], A[2] * s[0] + A[3] * s[1]]; };
      for (var k = 0; k < 16; k++) {
        var ang = 2 * Math.PI * k / 16, s = [2.8 * Math.cos(ang), 2.8 * Math.sin(ang)], pts = [s];
        for (var t = 0; t < 400; t++) { s = rk4(f, s, 0.02); if (Math.abs(s[0]) > 6 || Math.abs(s[1]) > 6) break; pts.push(s); }
        path(P, pts, css("--c" + (1 + k % 5)), 1.3);
        var s2 = [0.15 * Math.cos(ang), 0.15 * Math.sin(ang)], p2 = [s2];
        for (t = 0; t < 400; t++) { s2 = rk4(f, s2, 0.02); if (Math.abs(s2[0]) > 6 || Math.abs(s2[1]) > 6) break; p2.push(s2); }
        path(P, p2, css("--c" + (1 + k % 5)), 1);
      }
      P.ctx.fillStyle = css("--ink"); P.ctx.beginPath(); P.ctx.arc(P.X(0), P.Y(0), 3.5, 0, 7); P.ctx.fill();
      put(box, P.wrap);
      var tr = A[0] + A[3], det = A[0] * A[3] - A[1] * A[2], disc = tr * tr - 4 * det, type, ev;
      if (disc >= 0) { var s1 = Math.sqrt(disc); ev = fmt((tr + s1) / 2, 2) + " and " + fmt((tr - s1) / 2, 2); }
      else ev = fmt(tr / 2, 2) + " ± " + fmt(Math.sqrt(-disc) / 2, 2) + "i";
      if (det < -1e-9) type = pill("bad", "saddle");
      else if (Math.abs(det) < 1e-9) type = pill("mid", "degenerate (a line of equilibria)");
      else if (Math.abs(tr) < 1e-9) type = pill("mid", "centre");
      else if (disc < 0) type = tr < 0 ? pill("good", "stable spiral") : pill("bad", "unstable spiral");
      else type = tr < 0 ? pill("good", "stable node") : pill("bad", "unstable node");
      out.innerHTML = "Trace τ = <b>" + fmt(tr, 2) + "</b>, determinant Δ = <b>" + fmt(det, 2) + "</b>, τ² − 4Δ = " + fmt(disc, 2) + ". Eigenvalues: <b>" + ev + "</b>.<br>Type: " + type;
    }
    draw();
    el.appendChild(whyBox("Each coloured curve starts on a circle of radius 2.8 or 0.15 around the origin and follows the flow for 8 time units. The default matrix (−1, −4; 4, −1) has eigenvalues −1 ± 4i: a stable spiral."));
  }

  // ---------- 2. predator–prey ----------
  function predprey(el) {
    var K = 1000, al = 1, be = 0.5, de = 0.2, ga = 0.6;
    el.appendChild(h("div", { class: "wtitle" }, "ẋ = αx(1 − x/K) − βxy,  ẏ = δxy − γy  (α = 1, β = 0.5, δ = 0.2, γ = 0.6)"));
    var mode = 0;
    el.appendChild(seg(["Phase plane", "Over time"], 0, function (i) { mode = i; draw(); }));
    var sk = slider("Prey carrying capacity K (1000 = no limit)", 4, 1000, 1, K, function (v) { K = v; draw(); }, 0);
    el.appendChild(sk);
    el.appendChild(buttons([["Classic (no limit)", function () { K = 1000; sk.set(K); draw(); }], ["K = 10", function () { K = 10; sk.set(K); draw(); }], ["K = 5", function () { K = 5; sk.set(K); draw(); }]]));
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function f(s) { return [al * s[0] * (1 - s[0] / K) - be * s[0] * s[1], de * s[0] * s[1] - ga * s[1]]; }
    function draw() {
      var s = [4, 2], pts = [s], t, T = 60, dt = 0.02;
      for (t = 0; t < T / dt; t++) { s = rk4(f, s, dt); pts.push(s); }
      var xs = ga / de, ys = al / be * (1 - xs / K);
      if (mode === 0) {
        var P = plane(0, 8, 0, 5, "prey x", "predators y");
        P.ctx.setLineDash([4, 3]); P.ctx.strokeStyle = css("--muted");
        P.ctx.beginPath(); P.ctx.moveTo(P.X(xs), P.Y(0)); P.ctx.lineTo(P.X(xs), P.Y(5)); P.ctx.stroke();
        P.ctx.beginPath(); for (var x = 0; x <= 8; x += 0.1) { var y = al / be * (1 - x / K); if (x === 0) P.ctx.moveTo(P.X(x), P.Y(y)); else P.ctx.lineTo(P.X(x), P.Y(y)); } P.ctx.stroke(); P.ctx.setLineDash([]);
        path(P, pts, css("--c1"), 1.6);
        P.ctx.fillStyle = css("--c2"); P.ctx.beginPath(); P.ctx.arc(P.X(xs), P.Y(ys), 4, 0, 7); P.ctx.fill();
        put(box, P.wrap);
      } else {
        var a = [], b = [];
        pts.forEach(function (p, i) { if (i % 5 === 0) { a.push([i * dt, p[0]]); b.push([i * dt, p[1]]); } });
        put(box, W.lineChart({ xMin: 0, xMax: T, yMin: 0, xLabel: "time", yLabel: "population", series: [{ name: "prey", pts: a, color: "var(--c1)" }, { name: "predators", pts: b, color: "var(--c2)", dash: "5 3" }] }));
      }
      var kind = K >= 1000 ? pill("mid", "centre: cycles that never fade") : (ys > 0 ? pill("good", "stable spiral: cycles fade") : pill("bad", "predators die out"));
      out.innerHTML = "Equilibrium (dashed nullclines cross): prey <b>" + fmt(xs, 2) + "</b>, predators <b>" + fmt(Math.max(0, ys), 2) + "</b>. " + kind + (mode === 0 ? "<br><span class='muted'>Dashed lines are the nullclines: vertical x = γ/δ (predators steady) and the prey nullcline y = (α/β)(1 − x/K).</span>" : "");
    }
    draw();
    el.appendChild(whyBox("The parameters α = 1, β = 0.5, δ = 0.2, γ = 0.6 are the lesson's example, with coexistence at (3, 2) in the classic model. K = 1000 is so large that crowding has almost no effect, which reproduces the classic Lotka–Volterra cycles; the orbit starts at 4 prey and 2 predators."));
  }

  // ---------- 3. hysteresis ----------
  function hysteresis(el) {
    var rmax = 0.6;
    el.appendChild(h("div", { class: "wtitle" }, "ẋ = r + x − x³: sweep r slowly up, then down"));
    el.appendChild(slider("Sweep range ±r", 0.2, 1, 0.01, rmax, function (v) { rmax = v; draw(); }));
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function draw() {
      var x = -1.3, up = [], dn = [], dt = 0.02, steps = 3000, i, r, k;
      for (i = 0; i <= steps; i++) { r = -rmax + 2 * rmax * i / steps; for (k = 0; k < 10; k++) x += dt * (r + x - x * x * x); up.push([r, x]); }
      for (i = 0; i <= steps; i++) { r = rmax - 2 * rmax * i / steps; for (k = 0; k < 10; k++) x += dt * (r + x - x * x * x); dn.push([r, x]); }
      var eq = []; for (var xx = -1.6; xx <= 1.6; xx += 0.02) eq.push([xx * xx * xx - xx, xx]);
      var rc = 2 / (3 * Math.sqrt(3));
      put(box, W.lineChart({ xMin: -1, xMax: 1, yMin: -1.7, yMax: 1.7, xLabel: "condition r", yLabel: "state x",
        series: [{ name: "all equilibria", pts: eq, color: "var(--muted)", width: 1, dash: "3 3" }, { name: "sweeping up", pts: up, color: "var(--c1)" }, { name: "sweeping down", pts: dn, color: "var(--c2)", dash: "5 3" }],
        vlines: [{ x: rc, label: "+0.385" }, { x: -rc, label: "−0.385" }] }));
      out.innerHTML = rmax > rc ? "The state jumps up at <b>r ≈ +0.385</b> and back down only at <b>r ≈ −0.385</b>: a hysteresis loop. Between them, the state depends on its history." + "<br>" + pill("mid", "near each jump, recovery from small kicks slows down: an early warning") : "The sweep stays inside the bistable range, so no jump happens. " + pill("good", "widen the sweep past ±0.385");
    }
    draw();
    el.appendChild(whyBox("The model is the standard fold (cusp) normal form. The dashed curve shows every equilibrium, r = x³ − x; its outer parts are stable and the middle part unstable. The solid curves are what a slowly swept system actually does."));
  }

  // ---------- 4. invariant density ----------
  function density(el) {
    var r = 4, which = 0;
    el.appendChild(h("div", { class: "wtitle" }, "Histogram of a long orbit (200,000 steps)"));
    el.appendChild(seg(["Logistic map", "Tent map"], 0, function (i) { which = i; draw(); }));
    var sr = slider("Logistic r", 3.5, 4, 0.001, r, function (v) { r = v; draw(); }, 3);
    el.appendChild(sr);
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function draw() {
      var bins = 50, H = new Array(bins).fill(0), N = 200000, x = 0.2345, R = rng(11), sum = 0, i;
      for (i = 0; i < 1000; i++) x = which ? (x < 0.5 ? 2 * x : 2 * (1 - x)) : r * x * (1 - x);
      for (i = 0; i < N; i++) {
        if (which) { x = x < 0.5 ? 2 * x : 2 * (1 - x); x = Math.min(1 - 1e-12, Math.max(1e-12, x + (R() - 0.5) * 1e-12)); }
        else x = r * x * (1 - x);
        H[Math.min(bins - 1, Math.floor(x * bins))]++; sum += x;
      }
      var hist = H.map(function (c, k) { return [(k + 0.5) / bins, c / N * bins]; }), th = [];
      for (i = 1; i < 200; i++) { var xx = i / 200; th.push([xx, which ? 1 : 1 / (Math.PI * Math.sqrt(xx * (1 - xx)))]); }
      var series = [{ name: "orbit histogram", pts: hist, color: "var(--c1)" }];
      if (which || Math.abs(r - 4) < 1e-6) series.push({ name: which ? "theory: flat density 1" : "theory: 1/(π√(x(1−x)))", pts: th, color: "var(--c2)", dash: "5 3" });
      put(box, W.lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 5, xLabel: "x", yLabel: "density", series: series }));
      out.innerHTML = "Time average of x: <b>" + fmt(sum / N, 4) + "</b>" + (which || Math.abs(r - 4) < 1e-6 ? " (theory: 0.5)." : ".") +
        (which ? " The tent map visits every region equally." : (Math.abs(r - 4) < 1e-6 ? " The orbit spends most time near 0 and 1." : " For r below 4 the density has sharp spikes and gaps; inside a periodic window it collapses to a few points."));
    }
    draw();
    el.appendChild(whyBox("The tent map is simulated with a tiny random nudge (10⁻¹²) each step; without it, finite-precision arithmetic would collapse the orbit to 0 within about 50 steps (Module 14, lesson 1)."));
  }

  // ---------- 5. permutation entropy ----------
  function entropy(el) {
    var m = 3;
    el.appendChild(h("div", { class: "wtitle" }, "Normalized permutation entropy of the logistic map against r, compared with random noise"));
    el.appendChild(slider("Pattern length m", 3, 6, 1, m, function (v) { m = v; draw(); }, 0));
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function pe(series, m) {
      var counts = {}, n = 0, fact = 1, i, k;
      for (k = 2; k <= m; k++) fact *= k;
      for (i = 0; i + m <= series.length; i++) {
        var idx = []; for (k = 0; k < m; k++) idx.push(k);
        var w = series.slice(i, i + m); idx.sort(function (a, b) { return w[a] - w[b]; });
        var key = idx.join(""); counts[key] = (counts[key] || 0) + 1; n++;
      }
      var H = 0, used = 0; for (var kk in counts) { var p = counts[kk] / n; H -= p * Math.log(p); used++; }
      return { h: H / Math.log(fact), used: used, total: fact };
    }
    function draw() {
      var pts = [], R = rng(5), noise = [], i, r;
      for (r = 3.4; r <= 4.0001; r += 0.005) {
        var x = 0.3, s = []; for (i = 0; i < 500; i++) x = r * x * (1 - x);
        for (i = 0; i < 2500; i++) { x = r * x * (1 - x); s.push(x); }
        pts.push([r, pe(s, m).h]);
      }
      for (i = 0; i < 5000; i++) noise.push(R());
      var pn = pe(noise, m), x4 = 0.3, s4 = []; for (i = 0; i < 5000; i++) { x4 = 4 * x4 * (1 - x4); s4.push(x4); }
      var p4 = pe(s4, m);
      put(box, W.lineChart({ xMin: 3.4, xMax: 4, yMin: 0, yMax: 1.05, xLabel: "logistic r", yLabel: "normalized PE", series: [{ name: "logistic map", pts: pts, color: "var(--c1)" }], hlines: [{ y: pn.h }] }));
      out.innerHTML = "Random noise (dashed line): PE = <b>" + fmt(pn.h, 3) + "</b>, using " + pn.used + " of " + pn.total + " possible patterns." +
        "<br>Logistic map at r = 4: PE = <b>" + fmt(p4.h, 3) + "</b>, using only <b>" + p4.used + " of " + p4.total + "</b> patterns. " + pill("mid", (p4.total - p4.used) + " forbidden patterns: a sign of determinism") +
        "<br><span class='muted'>Periodic windows show as sharp dips; chaotic bands rise toward, but stay below, the noise level.</span>";
    }
    draw();
    el.appendChild(whyBox("Permutation entropy (Bandt and Pompe, 2002) counts the order patterns of m consecutive values and divides their Shannon entropy by log(m!), so 1 means all patterns equally likely. Each point uses 2,500 values after a 500-step transient."));
  }

  // ---------- 6. circle map ----------
  function circle(el) {
    var K = 1;
    el.appendChild(h("div", { class: "wtitle" }, "Winding number W against Ω for the circle map θ → θ + Ω − (K/2π) sin 2πθ"));
    var sk = slider("Coupling K", 0, 1, 0.01, K, function (v) { K = v; draw(); });
    el.appendChild(sk);
    el.appendChild(buttons([["K = 0 (no locking)", function () { K = 0; sk.set(0); draw(); }], ["K = 0.5", function () { K = 0.5; sk.set(0.5); draw(); }], ["K = 1 (devil's staircase)", function () { K = 1; sk.set(1); draw(); }]]));
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function wind(Om) { var th = 0, i, c = K / (2 * Math.PI); for (i = 0; i < 300; i++) th = th + Om - c * Math.sin(2 * Math.PI * th); var t0 = th; for (i = 0; i < 700; i++) th = th + Om - c * Math.sin(2 * Math.PI * th); return (th - t0) / 700; }
    function draw() {
      var pts = [], n = 400, locked = 0;
      for (var i = 0; i <= n; i++) {
        var Om = i / n, w = wind(Om); pts.push([Om, w]);
        for (var q = 1; q <= 8; q++) { var p = Math.round(w * q); if (Math.abs(w - p / q) < 2e-4) { locked++; break; } }
      }
      put(box, W.lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "frequency ratio Ω", yLabel: "winding number W", series: [{ name: "W(Ω)", pts: pts, color: "var(--c1)", width: 2 }] }));
      out.innerHTML = "About <b>" + Math.round(100 * locked / (n + 1)) + "%</b> of the Ω values lock to a ratio with denominator ≤ 8. " +
        "Width of the 0/1 plateau: K/π = <b>" + fmt(K / Math.PI, 3) + "</b>." +
        (K > 0.99 ? "<br>" + pill("mid", "at K = 1 the steps fill almost everything: the devil's staircase") : K < 0.01 ? "<br>" + pill("good", "no coupling: W = Ω, a straight line") : "");
    }
    draw();
    el.appendChild(whyBox("Each point iterates the circle map 1,000 times from θ = 0 (discarding the first 300) and measures the average advance per step. Flat steps are mode-locked regions; their widths grow with K and form Arnold tongues."));
  }

  // ---------- 7. converter ----------
  function converter(el) {
    var Vout = 12, L = 100, T = 10, Iref = 1, mc = 0;
    el.appendChild(h("div", { class: "wtitle" }, "Boost converter, peak current-mode control: inductor current at each clock tick"));
    var smc = slider("Slope compensation m_c (A/µs)", 0, 0.05, 0.001, mc, function (v) { mc = v; draw(); }, 3);
    el.appendChild(smc);
    el.appendChild(buttons([["No compensation", function () { mc = 0; smc.set(0); draw(); }], ["m_c = 0.01", function () { mc = 0.01; smc.set(0.01); draw(); }], ["m_c = m₂/2 at 5 V", function () { mc = 0.035; smc.set(0.035); draw(); }]]));
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function step(i, Vin) {
      var m1 = Vin / L, m2 = (Vout - Vin) / L, ton;
      // compensated reference: Iref - mc*t; switch on until i + m1 t = Iref - mc t
      ton = (Iref - i) / (m1 + mc);
      if (ton >= T) return i + m1 * T;          // stays on all period (border)
      if (ton < 0) ton = 0;
      var ip = i + m1 * ton;                      // peak
      var inext = ip - m2 * (T - ton);
      return Math.max(0, inext);
    }
    function draw() {
      var pts = [];
      for (var Vin = 3; Vin <= 9; Vin += 0.02) {
        var i = 0.5, k; for (k = 0; k < 400; k++) i = step(i, Vin);
        for (k = 0; k < 40; k++) { i = step(i, Vin); pts.push([Vin, i]); }
      }
      put(box, (function () {
        var P = plane(3, 9, 0, 1.05, "input voltage Vin (V)", "current at clock tick (A)");
        P.ctx.fillStyle = css("--c1");
        pts.forEach(function (p) { if (P.inside(p[0], p[1])) P.ctx.fillRect(P.X(p[0]) - 0.6, P.Y(p[1]) - 0.6, 1.3, 1.3); });
        return P.wrap;
      })());
      var m1 = 5 / L, m2 = 7 / L, slope = -(m2 - mc) / (m1 + mc);
      // |slope| = 1 where (Vout - Vin)/L - mc = Vin/L + mc, i.e. Vin = (Vout - 2 mc L)/2
      var Vc = (Vout - 2 * mc * L) / 2;
      out.innerHTML = "At Vin = 5 V: m₁ = 0.05, m₂ = 0.07 A/µs, map slope = <b>" + fmt(slope, 2) + "</b> " + (Math.abs(slope) < 1 ? pill("good", "stable") : pill("bad", "unstable: period 2 or chaos")) +
        "<br>Steady operation is stable for Vin above about <b>" + fmt(Math.max(0, Vc), 2) + " V</b> (where |slope| = 1). Below it, the current alternates between two values and soon turns chaotic: a border-collision route, typical of piecewise-linear switching maps.";
    }
    draw();
    el.appendChild(whyBox("Vout = 12 V, L = 100 µH, clock period T = 10 µs and peak current I_ref = 1 A, as in the lesson. For each input voltage the current map is iterated 400 times, then 40 values are plotted. With no compensation, instability begins where Vin = Vout/2 = 6 V (duty cycle 0.5)."));
  }

  // ---------- 8. DCSK ----------
  function dcsk(el) {
    var N = 32, snr = 10;
    el.appendChild(h("div", { class: "wtitle" }, "Differential chaos shift keying over a noisy channel"));
    el.appendChild(slider("Chips per half-bit N", 4, 128, 4, N, function (v) { N = v; draw(); }, 0));
    el.appendChild(slider("Signal-to-noise ratio per bit Eb/N0 (dB)", 0, 18, 0.5, snr, function (v) { snr = v; draw(); }, 1));
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function ber(N, snrdb, bits, seed) {
      var R = rng(seed), x = 0.37, errs = 0, EbN0 = Math.pow(10, snrdb / 10);
      for (var b = 0; b < bits; b++) {
        var bit = R() < 0.5 ? 1 : 0, ref = [], Eb = 0, k;
        for (k = 0; k < N; k++) { x = 4 * x * (1 - x); var c = 2 * x - 1; ref.push(c); Eb += 2 * c * c; }
        var sigma = Math.sqrt(Eb / EbN0 / 2), z = 0;
        for (k = 0; k < N; k++) { var r1 = ref[k] + sigma * gauss(R), r2 = (bit ? ref[k] : -ref[k]) + sigma * gauss(R); z += r1 * r2; }
        if ((z > 0 ? 1 : 0) !== bit) errs++;
      }
      return errs / bits;
    }
    function draw() {
      var pts = [], cur = ber(N, snr, 4000, 3);
      for (var s = 0; s <= 18; s += 1.5) { var e = ber(N, s, 1500, 7); pts.push([s, Math.log10(Math.max(e, 1e-4))]); }
      put(box, W.lineChart({ xMin: 0, xMax: 18, yMin: -4, yMax: 0, xLabel: "Eb/N0 (dB)", yLabel: "log₁₀ bit error rate", series: [{ name: "DCSK, N = " + N, pts: pts, color: "var(--c1)" }], vlines: [{ x: snr }] }));
      out.innerHTML = "At " + fmt(snr, 1) + " dB with N = " + N + ": about <b>" + (cur === 0 ? "fewer than 1 in 4,000" : fmt(cur * 100, 2) + "%") + "</b> of bits are wrong." +
        "<br><span class='muted'>Try N = 4 and N = 128 at 10 dB: very short and very long chip sequences both do worse than a middle value.</span>";
    }
    draw();
    el.appendChild(whyBox("The chaotic chips come from the logistic map at r = 4, shifted to the range −1 to 1. Each bit sends N reference chips followed by N data chips (the same or inverted), with Gaussian noise added to every chip. Eb is the energy of both halves. Each point simulates 1,500 bits, so very small error rates are shown at the floor of 10⁻⁴."));
  }

  // ---------- 9. random numbers ----------
  function rngw(el) {
    var r = 4, digits = 16;
    el.appendChild(h("div", { class: "wtitle" }, "Bits from the logistic map: b = 1 if x > 0.5"));
    var sr = slider("r", 3.8, 4, 0.001, r, function (v) { r = v; draw(); }, 3);
    var sd = slider("Decimal digits kept each step (16 = normal computer)", 2, 16, 1, digits, function (v) { digits = v; draw(); }, 0);
    el.appendChild(sr); el.appendChild(sd);
    var box = h("div"), out = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(out);
    function rd(x) { if (digits >= 16) return x; var f = Math.pow(10, digits); return Math.round(x * f) / f; }
    function draw() {
      var x = 0.3, N = 20000, ones = 0, same = 0, prev = -1, bins = new Array(10).fill(0), seen = {}, cycle = null, i;
      for (i = 0; i < N; i++) {
        x = rd(r * x * (1 - x));
        if (digits < 9 && cycle === null) { var key = x.toFixed(digits); if (seen[key] !== undefined) cycle = [seen[key], i - seen[key]]; else seen[key] = i; }
        var b = x > 0.5 ? 1 : 0; ones += b; if (prev >= 0 && b === prev) same++; prev = b;
        bins[Math.min(9, Math.floor(x * 10))]++;
      }
      put(box, W.barChart({ cats: ["0", ".1", ".2", ".3", ".4", ".5", ".6", ".7", ".8", ".9"], series: [{ name: "share of values in each tenth (%)", values: bins.map(function (c) { return 100 * c / N; }), color: "var(--c1)" }], legend: true, fmt: function (v) { return fmt(v, 0); } }));
      out.innerHTML = "Ones: <b>" + fmt(100 * ones / N, 1) + "%</b> " + (Math.abs(ones / N - 0.5) < 0.01 ? pill("good", "balanced") : pill("bad", "biased")) +
        " · Next bit equals previous: <b>" + fmt(100 * same / (N - 1), 1) + "%</b> (ideal 50%)." +
        (digits < 9 ? "<br>With " + digits + " digits the orbit starts repeating after " + (cycle ? "<b>" + cycle[0] + "</b> steps, in a cycle of length <b>" + cycle[1] + "</b>" : "more than 20,000 steps") + "." : "") +
        "<br><span class='muted'>Note the U-shaped histogram: the values are not uniform even when the bits are balanced.</span>";
    }
    draw();
    el.appendChild(whyBox("20,000 iterations from x₀ = 0.3. With fewer digits kept, rounding after each step makes the orbit fall into a cycle, as in the lesson's table (for example 103 steps long with 4 digits)."));
  }

  // ---------- 10. reservoir computing ----------
  function esn(el) {
    var N = 150, rho = 1.0, seed = 1;
    el.appendChild(h("div", { class: "wtitle" }, "An echo state network learns the Lorenz system, then forecasts on its own"));
    el.appendChild(slider("Reservoir size N", 50, 250, 10, N, function (v) { N = v; }, 0));
    el.appendChild(slider("Spectral radius", 0.4, 1.4, 0.05, rho, function (v) { rho = v; }, 2));
    var row = buttons([["Train and forecast", function () { run(); }], ["New random reservoir", function () { seed++; run(); }]]);
    el.appendChild(row);
    var box = h("div"), out = h("div", { class: "winfo" }, "Press <b>Train and forecast</b>. Training takes a second or two.");
    el.appendChild(box); el.appendChild(out);
    function lorenz(n, dt) {
      var s = [1, 1, 1], res = [], i, k;
      function f(s) { return [10 * (s[1] - s[0]), s[0] * (28 - s[2]) - s[1], s[0] * s[1] - 8 / 3 * s[2]]; }
      for (i = 0; i < n + 500; i++) {
        for (k = 0; k < 4; k++) {
          var h1 = dt / 4, k1 = f(s), a = [s[0] + h1 / 2 * k1[0], s[1] + h1 / 2 * k1[1], s[2] + h1 / 2 * k1[2]], k2 = f(a),
            b = [s[0] + h1 / 2 * k2[0], s[1] + h1 / 2 * k2[1], s[2] + h1 / 2 * k2[2]], k3 = f(b), c = [s[0] + h1 * k3[0], s[1] + h1 * k3[1], s[2] + h1 * k3[2]], k4 = f(c);
          s = [s[0] + h1 / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), s[1] + h1 / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]), s[2] + h1 / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])];
        }
        if (i >= 500) res.push(s.slice());
      }
      return res;
    }
    function run() {
      out.innerHTML = "Training…";
      setTimeout(function () {
        try {
          var dt = 0.02, ntr = 3000, npr = 600, data = lorenz(ntr + npr + 1, dt), u = data.map(function (s) { return [s[0] / 20, s[1] / 20, s[2] / 40]; });
          var R = rng(seed * 7919 + 13), Wm = [], i, j, k, d;
          for (i = 0; i < N; i++) { var row = []; for (j = 0; j < N; j++) row.push(R() < 0.05 ? R() * 2 - 1 : 0); Wm.push(row); }
          var v = []; for (i = 0; i < N; i++) v.push(1); var lam = 1;
          for (k = 0; k < 60; k++) { var w = new Array(N).fill(0); for (i = 0; i < N; i++) for (j = 0; j < N; j++) if (Wm[i][j]) w[i] += Wm[i][j] * v[j]; var nw = Math.sqrt(w.reduce(function (a, b) { return a + b * b; }, 0)), nv = Math.sqrt(v.reduce(function (a, b) { return a + b * b; }, 0)); lam = nw / nv; v = w.map(function (x) { return x / nw; }); }
          for (i = 0; i < N; i++) for (j = 0; j < N; j++) Wm[i][j] *= rho / lam;
          var Win = []; for (i = 0; i < N; i++) Win.push([0.5 * (R() * 2 - 1), 0.5 * (R() * 2 - 1), 0.5 * (R() * 2 - 1)]);
          function stepR(r, x) { var nr = new Array(N); for (var a = 0; a < N; a++) { var s = Win[a][0] * x[0] + Win[a][1] * x[1] + Win[a][2] * x[2], ra = Wm[a]; for (var b = 0; b < N; b++) if (ra[b]) s += ra[b] * r[b]; nr[a] = Math.tanh(s); } return nr; }
          function feat(r) { return r.map(function (x, a) { return a % 2 ? x * x : x; }); }
          var r = new Array(N).fill(0), A = [], B = [];
          for (i = 0; i < N; i++) { A.push(new Array(N).fill(0)); B.push([0, 0, 0]); }
          for (var t = 0; t < ntr; t++) {
            r = stepR(r, u[t]); if (t < 100) continue; var s = feat(r), y = u[t + 1];
            for (i = 0; i < N; i++) { var si = s[i]; if (!si) continue; var Ai = A[i]; for (j = 0; j < N; j++) Ai[j] += si * s[j]; B[i][0] += si * y[0]; B[i][1] += si * y[1]; B[i][2] += si * y[2]; }
          }
          for (i = 0; i < N; i++) A[i][i] += 1e-6;
          for (i = 0; i < N; i++) { var p = i; for (k = i + 1; k < N; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; var tA = A[i]; A[i] = A[p]; A[p] = tA; var tB = B[i]; B[i] = B[p]; B[p] = tB;
            for (k = i + 1; k < N; k++) { var fct = A[k][i] / A[i][i]; if (!fct) continue; for (j = i; j < N; j++) A[k][j] -= fct * A[i][j]; for (d = 0; d < 3; d++) B[k][d] -= fct * B[i][d]; } }
          var X = new Array(N);
          for (i = N - 1; i >= 0; i--) { X[i] = [0, 0, 0]; for (d = 0; d < 3; d++) { var s2 = B[i][d]; for (j = i + 1; j < N; j++) s2 -= A[i][j] * X[j][d]; X[i][d] = s2 / A[i][i]; } }
          var x = u[ntr], pred = [], truth = [], valid = null;
          for (t = 0; t < npr; t++) {
            r = stepR(r, x); var f3 = feat(r);
            x = [0, 1, 2].map(function (dd) { var z = 0; for (var a = 0; a < N; a++) z += X[a][dd] * f3[a]; return z; });
            var tx = u[ntr + 1 + t][0] * 20, px = x[0] * 20;
            pred.push([(t + 1) * dt * 0.906, px]); truth.push([(t + 1) * dt * 0.906, tx]);
            if (valid === null && Math.abs(px - tx) > 5) valid = (t + 1) * dt;
          }
          if (valid === null) valid = npr * dt;
          put(box, W.lineChart({ xMin: 0, xMax: npr * dt * 0.906, yMin: -25, yMax: 25, xLabel: "Lyapunov times after the forecast starts", yLabel: "x(t)",
            series: [{ name: "true Lorenz x", pts: truth, color: "var(--c1)" }, { name: "reservoir forecast", pts: pred, color: "var(--c2)", dash: "5 3" }], vlines: [{ x: valid * 0.906, label: "error > 5" }] }));
          out.innerHTML = "Forecast stays within 5 units for <b>" + fmt(valid, 2) + "</b> time units = <b>" + fmt(valid * 0.906, 1) + " Lyapunov times</b>. " +
            (valid * 0.906 > 3 ? pill("good", "a long chaotic forecast") : pill("mid", "try another reservoir or a spectral radius near 1")) +
            "<br><span class='muted'>After the forecast fails, a good reservoir keeps producing Lorenz-like motion: it has learned the attractor, not just the path.</span>";
        } catch (e) { out.innerHTML = "Could not run: " + e.message; }
      }, 30);
    }
    el.appendChild(whyBox("Training uses 3,000 steps of the Lorenz system (time step 0.02, classic parameters), scaled to about −1…1. The reservoir has 5% random connections; every second unit's state is squared before the readout, a common trick that helps reservoirs learn the Lorenz symmetry. The readout is fitted by ridge regression with β = 10⁻⁶. One Lyapunov time is 1/0.906 ≈ 1.1 time units."));
  }

  var REG = { linear: linear, predprey: predprey, hysteresis: hysteresis, density: density, entropy: entropy, circle: circle, converter: converter, dcsk: dcsk, rng: rngw, esn: esn };
  return { mount: function (name, el, opts) { if (!REG[name]) return; try { REG[name](el, opts || {}); } catch (e) { el.innerHTML = "<p class='bad'>This interactive part could not load: " + e.message + "</p>"; } } };
})();
