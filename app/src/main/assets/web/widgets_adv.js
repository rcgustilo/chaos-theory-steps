/* Chaos Theory Steps — simulators for "Beyond the basics": Van der Pol, Kuramoto, standard map, coupled map lattice. */
var W4 = (function () {
  "use strict";
  var h = W.h, fmt = W.fmt;
  function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim() || "#888"; }
  function slider(label, min, max, step, val, onInput) {
    var wrap = h("label", { class: "sl" }), top = h("div", { class: "sl-top" }), out = h("b", null, fmt(val, 3));
    top.appendChild(h("span", null, label)); top.appendChild(out);
    var inp = h("input", { type: "range", min: min, max: max, step: step, value: val });
    inp.addEventListener("input", function () { out.textContent = fmt(+inp.value, 3); onInput(+inp.value); });
    wrap.appendChild(top); wrap.appendChild(inp); return wrap;
  }
  function put(box, node) { box.innerHTML = ""; box.appendChild(node); }
  function whyBox(html) {
    var d = h("details", { class: "numsrc" });
    d.appendChild(h("summary", null, "ⓘ Where do the default numbers come from?"));
    d.appendChild(h("div", { class: "whybody" }, html)); return d;
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function canvas(wd, ht) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), cv = h("canvas", { class: "cv" });
    cv.width = Math.round(wd * dpr); cv.height = Math.round(ht * dpr); cv.style.width = "100%"; cv.style.height = "auto";
    var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr); return { cv: cv, ctx: ctx, W: wd, H: ht };
  }

  // ---------- Van der Pol ----------
  function vdp(el) {
    var mu = 1;
    el.appendChild(h("div", { class: "wtitle" }, "ẍ − μ(1 − x²)ẋ + x = 0, started near rest (x = 0.1) and far out (x = 4)"));
    el.appendChild(slider("Nonlinearity μ", 0.05, 6, 0.05, mu, function (v) { mu = v; draw(); }));
    var c1 = h("div"), c2 = h("div"), inf = h("div", { class: "winfo" });
    el.appendChild(c1); el.appendChild(c2); el.appendChild(inf);
    function run(x, v) {
      var dt = 0.01, T = 40, ts = [], ph = [], amp = 0;
      function f(s) { return [s[1], mu * (1 - s[0] * s[0]) * s[1] - s[0]]; }
      var s = [x, v];
      for (var i = 0; i <= T / dt; i++) {
        if (i % 5 === 0) { ts.push([i * dt, s[0]]); ph.push([s[0], s[1]]); }
        if (i * dt > T / 2) amp = Math.max(amp, Math.abs(s[0]));
        var k1 = f(s), k2 = f([s[0] + dt / 2 * k1[0], s[1] + dt / 2 * k1[1]]), k3 = f([s[0] + dt / 2 * k2[0], s[1] + dt / 2 * k2[1]]), k4 = f([s[0] + dt * k3[0], s[1] + dt * k3[1]]);
        s = [s[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), s[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
      }
      return { ts: ts, ph: ph, amp: amp };
    }
    function draw() {
      var a = run(0.1, 0), b = run(4, 0), vmax = Math.max.apply(null, a.ph.concat(b.ph).map(function (p) { return Math.abs(p[1]); })) * 1.05;
      put(c1, W.lineChart({ xMin: 0, xMax: 40, yMin: -4.2, yMax: 4.2, xLabel: "time", yLabel: "x(t)", series: [{ name: "start x = 0.1", pts: a.ts, color: "var(--c1)", width: 1.5 }, { name: "start x = 4", pts: b.ts, color: "var(--c2)", width: 1.2, dash: "4 3" }] }));
      put(c2, W.lineChart({ xMin: -4.2, xMax: 4.2, yMin: -vmax, yMax: vmax, xLabel: "x", yLabel: "velocity ẋ", series: [{ name: "from inside", pts: a.ph, color: "var(--c1)", width: 1.2 }, { name: "from outside", pts: b.ph, color: "var(--c2)", width: 1.2 }] }));
      inf.innerHTML = "Both starts end on the same closed loop: the limit cycle. Its amplitude is about <b>" + fmt(a.amp, 2) + "</b> (close to 2 for every μ). " + (mu < 0.5 ? "Small μ: almost a circle, a smooth sine-like wave." : mu > 3 ? "Large μ: slow drifts and sudden jumps, a relaxation oscillation." : "Medium μ: a distorted loop.");
    }
    draw();
    el.appendChild(whyBox("μ = 1 is the textbook middle case between a sine wave (small μ) and relaxation oscillations (large μ). The two starts, x = 0.1 (near the unstable equilibrium) and x = 4 (outside the cycle), both at rest, show that the cycle attracts from inside and outside. RK4 with time step 0.01 for 40 time units."));
  }

  // ---------- Kuramoto ----------
  function kuramoto(el) {
    var K = 2, N = 100;
    el.appendChild(h("div", { class: "wtitle" }, "100 oscillators with natural frequencies spread like a bell curve (standard deviation 1)"));
    el.appendChild(slider("Coupling strength K", 0, 4, 0.05, K, function (v) { K = v; draw(); }));
    var c1 = h("div"), c2 = h("div"), inf = h("div", { class: "winfo" });
    el.appendChild(c1); el.appendChild(c2); el.appendChild(inf);
    var R = rng(12345), om = [], th0 = [];
    for (var i = 0; i < N; i++) { var u = R(), v = R(); om.push(Math.sqrt(-2 * Math.log(u + 1e-12)) * Math.cos(2 * Math.PI * v)); th0.push(2 * Math.PI * R()); }
    function sim(Kv, T) {
      var th = th0.slice(), dt = 0.05, out = [], last = 0, cnt = 0;
      for (var t = 0; t <= T / dt; t++) {
        var sx = 0, sy = 0; for (var j = 0; j < N; j++) { sx += Math.cos(th[j]); sy += Math.sin(th[j]); }
        var r = Math.hypot(sx, sy) / N, psi = Math.atan2(sy, sx);
        if (t % 4 === 0) out.push([t * dt, r]);
        if (t * dt > T / 2) { last += r; cnt++; }
        for (j = 0; j < N; j++) th[j] += dt * (om[j] + Kv * r * Math.sin(psi - th[j]));
      }
      return { pts: out, rbar: last / cnt, th: th };
    }
    function draw() {
      var s = sim(K, 60);
      put(c1, W.lineChart({ xMin: 0, xMax: 60, yMin: 0, yMax: 1, xLabel: "time", yLabel: "order parameter r", series: [{ name: "synchrony r(t)", pts: s.pts, color: "var(--c1)" }] }));
      var cats = [], vals = [];
      for (var k = 0; k <= 8; k++) { var kv = k * 0.5; cats.push(String(kv)); vals.push(sim(kv, 40).rbar); }
      put(c2, W.barChart({ cats: cats, series: [{ name: "long-run r for each K", values: vals, color: "var(--c3)" }], yMax: 1, height: 180, fmt: function (v) { return v.toFixed(2); } }));
      inf.innerHTML = "Long-run synchrony at K = " + fmt(K, 2) + ": <b>r ≈ " + fmt(s.rbar, 2) + "</b>. Theory for infinitely many oscillators: K_c ≈ 1.60. " + (K < 1.4 ? "Below the threshold, r only flickers around a small value (about 1/√N = 0.1 from chance)." : K < 1.9 ? "Near the threshold: a synchronized group is just forming." : "Above the threshold: a large group moves together.");
    }
    draw();
    el.appendChild(whyBox("The natural frequencies are drawn once (fixed random seed) from a normal distribution with mean 0 and standard deviation 1, the standard textbook choice, which gives K_c = 2√(2/π) ≈ 1.60. Starting phases are spread at random around the circle. Euler steps of 0.05 for 60 time units; the long-run r averages the second half. With only 100 oscillators, r never drops exactly to 0."));
  }

  // ---------- standard map ----------
  function standard(el) {
    var K = 0.9;
    el.appendChild(h("div", { class: "wtitle" }, "Each colour is one starting point iterated 400 times (θ across, p up, both from 0 to 2π)"));
    el.appendChild(slider("Kick strength K", 0, 3, 0.01, K, function (v) { K = v; draw(); }));
    var box = h("div"), inf = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(inf);
    var TWO = 2 * Math.PI;
    function draw() {
      var c = canvas(340, 340), ctx = c.ctx, cols = ["--c1", "--c2", "--c3", "--c4", "--c5", "--c6", "--c7"].map(css);
      ctx.fillStyle = css("--card"); ctx.fillRect(0, 0, c.W, c.H);
      var R = rng(99), n0 = 60;
      for (var k = 0; k < n0; k++) {
        var th = TWO * R(), p = TWO * (k + 0.5) / n0;
        ctx.fillStyle = cols[k % cols.length];
        for (var i = 0; i < 400; i++) {
          p = ((p + K * Math.sin(th)) % TWO + TWO) % TWO; th = ((th + p) % TWO + TWO) % TWO;
          ctx.fillRect(th / TWO * c.W, c.H - p / TWO * c.H, 1.2, 1.2);
        }
      }
      put(box, c.cv);
      inf.innerHTML = K < 0.6 ? "Small K: most orbits trace smooth wavy curves (KAM tori) across the whole picture." : K < 0.97 ? "Near Greene's value K ≈ 0.97: curves spanning the picture are about to break; chaotic layers widen." : K < 2 ? "Above about 0.97: no curve spans the picture, so orbits can wander up and down; chaotic regions surround regular islands." : "Large K: a chaotic sea with small regular islands.";
    }
    draw();
    el.appendChild(whyBox("K = 0.9 is just below Greene's critical value (about 0.9716), so you see both intact curves and growing chaotic layers. 60 starting points spread evenly in p with random θ (fixed seed), 400 iterations each: enough to trace curves without long waits on a phone."));
  }

  // ---------- coupled map lattice ----------
  function cml(el) {
    var eps = 0.3, r = 3.9, N = 120, T = 160;
    el.appendChild(h("div", { class: "wtitle" }, "Row of 120 logistic maps; time runs downward, colour shows x (dark = 0, bright = 1)"));
    el.appendChild(slider("Coupling ε", 0, 1, 0.01, eps, function (v) { eps = v; draw(); }));
    el.appendChild(slider("Growth rate r", 3.4, 4, 0.01, r, function (v) { r = v; draw(); }));
    var box = h("div"), inf = h("div", { class: "winfo" });
    el.appendChild(box); el.appendChild(inf);
    function draw() {
      var R = rng(4242), x = [], i, t, c = canvas(N * 3, T * 2), ctx = c.ctx;
      for (i = 0; i < N; i++) x.push(R());
      function f(v) { return r * v * (1 - v); }
      for (t = 0; t < 300; t++) step();
      function step() { var fx = x.map(f), nx = []; for (var j = 0; j < N; j++) nx.push((1 - eps) * fx[j] + eps / 2 * (fx[(j + N - 1) % N] + fx[(j + 1) % N])); x = nx; }
      var spread = 0;
      for (t = 0; t < T; t++) {
        for (i = 0; i < N; i++) { var v = Math.max(0, Math.min(1, x[i])); ctx.fillStyle = "hsl(" + (230 - 200 * v) + ",70%," + (18 + 55 * v) + "%)"; ctx.fillRect(i * 3, t * 2, 3, 2); }
        step();
      }
      var m = x.reduce(function (a, b) { return a + b; }, 0) / N; spread = Math.sqrt(x.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / N);
      put(box, c.cv);
      inf.innerHTML = "Spread of x across the lattice at the end: <b>" + fmt(spread, 3) + "</b> (0 means all sites identical). " + (eps < 0.05 ? "Almost no coupling: every site is independently chaotic." : spread < 0.01 ? "Strong coupling has pulled the sites into step." : "Coupling creates structures: patches, domains and moving defects.");
    }
    draw();
    el.appendChild(whyBox("r = 3.9 makes each isolated site chaotic. ε = 0.3 is a moderate coupling where patterns are clearly visible. The 120 sites start at random values (fixed seed) and the first 300 steps are skipped so the picture shows settled behaviour; the ends wrap around into a ring."));
  }

  var REG = { vdp: vdp, kuramoto: kuramoto, standard: standard, cml: cml };
  return { mount: function (name, el, opts) { if (!REG[name]) return; try { REG[name](el, opts || {}); } catch (e) { el.innerHTML = "<p class='bad'>This interactive part could not load: " + e.message + "</p>"; } } };
})();
