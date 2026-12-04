/* Chaos Theory Steps — charts for the worked examples, each with a caption explaining how to read it. */
var VIZ = {};
(function () {
  function line(f, x0, x1, n) { var p = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; p.push([x, f(x)]); } return p; }
  function logi(r, x, n) { var p = [[0, x]]; for (var t = 1; t <= n; t++) { x = r * x * (1 - x); p.push([t, x]); } return p; }

  VIZ.m1l1 = { cap: "Periodic (blue) repeats exactly; chaotic (green, logistic map at r = 4) never repeats although it follows a rule; random (orange) has no rule at all. The chaotic and random series look alike: telling them apart is the subject of Module 11.", draw: function () {
    var seed = 3, rnd = []; for (var i = 0; i <= 30; i++) { seed = (seed * 16807) % 2147483647; rnd.push([i, seed / 2147483647]); }
    var per = []; for (i = 0; i <= 30; i++) per.push([i, 0.5 + 0.4 * Math.sin(i * Math.PI / 4)]);
    return W.lineChart({ xMin: 0, xMax: 30, yMin: 0, yMax: 1, xLabel: "step", yLabel: "value", series: [{ name: "periodic", pts: per, color: "var(--c1)", width: 1.6 }, { name: "chaotic", pts: logi(4, 0.3, 30), color: "var(--c3)", width: 1.6 }, { name: "random", pts: rnd, color: "var(--c2)", width: 1.2, dash: "4 3" }] }); } };

  VIZ.m1l2 = { cap: "The same savings described as a map (dots: once a year) and as a flow (line: every instant). They agree at every whole year.", draw: function () {
    var dots = []; for (var n = 0; n <= 10; n++) dots.push({ x: n, y: 10000 * Math.pow(1.05, n), color: "var(--c2)" });
    return W.lineChart({ xMin: 0, xMax: 10, yMin: 9000, yMax: 17000, xLabel: "years", yLabel: "balance (₱)", series: [{ name: "flow: continuous growth", pts: line(function (t) { return 10000 * Math.exp(0.04879 * t); }, 0, 10, 50), color: "var(--c1)" }, { name: "map: yearly steps", pts: [], color: "var(--c2)" }], dots: dots }); } };

  VIZ.m1l3 = { cap: "A pendulum in phase space. Without friction (blue) it goes round the same loop forever; with friction (orange) it spirals in to rest at the centre.", draw: function () {
    function run(g) { var th = 0.5, w = 0, p = [], dt = 0.05; for (var i = 0; i < 600; i++) { w += dt * (-Math.sin(th) - g * w); th += dt * w; if (i % 2 === 0) p.push([th, w]); } return p; }
    return W.lineChart({ xMin: -0.6, xMax: 0.6, yMin: -0.6, yMax: 0.6, xLabel: "angle θ (rad)", yLabel: "angular speed ω", series: [{ name: "no friction", pts: run(0), color: "var(--c1)", width: 1.5 }, { name: "with friction", pts: run(0.15), color: "var(--c2)", width: 1.5 }] }); } };

  VIZ.m2l1 = { cap: "The logistic curve for r = 2.5 and the diagonal y = x. They cross at the two fixed points, x = 0 and x = 0.6.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "x", yLabel: "f(x)", series: [{ name: "f(x) = 2.5x(1 − x)", pts: line(function (x) { return 2.5 * x * (1 - x); }, 0, 1, 60), color: "var(--c1)" }, { name: "diagonal y = x", pts: [[0, 0], [1, 1]], color: "var(--muted)", dash: "4 3" }], dots: [{ x: 0, y: 0, label: "0" }, { x: 0.6, y: 0.6, label: "0.6" }] }); } };

  VIZ.m2l2 = { cap: "An error of 0.01 near each fixed point. Near 0.6 (slope −0.5) it shrinks while flipping sign; near 0 (slope 2.5) it grows.", draw: function () {
    var a = [], b = []; for (var n = 0; n <= 6; n++) { a.push([n, 0.01 * Math.pow(-0.5, n)]); b.push([n, Math.min(0.1, 0.01 * Math.pow(2.5, n))]); }
    return W.lineChart({ xMin: 0, xMax: 6, yMin: -0.012, yMax: 0.1, xLabel: "step", yLabel: "error", series: [{ name: "near 0.6: stable", pts: a, color: "var(--c1)" }, { name: "near 0: unstable", pts: b, color: "var(--c2)" }], hlines: [{ y: 0 }] }); } };

  VIZ.m2l4 = { cap: "Coffee at 85 °C cools toward the room temperature of 25 °C, the stable fixed point. It never overshoots, because the slope −0.1 is negative and real.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 40, yMin: 20, yMax: 90, xLabel: "minutes", yLabel: "temperature (°C)", series: [{ name: "coffee", pts: line(function (t) { return 25 + 60 * Math.exp(-0.1 * t); }, 0, 40, 40), color: "var(--c2)" }], hlines: [{ y: 25 }], dots: [{ x: 10, y: 25 + 60 * Math.exp(-1), label: "≈ 47 °C" }] }); } };

  VIZ.m3l1 = { cap: "The rabbit population (r = 2.5) over 10 years from three different starts. All settle at 60% of capacity.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 10, yMin: 0, yMax: 1, xLabel: "year", yLabel: "population (share of capacity)", series: [{ name: "start 0.2", pts: logi(2.5, 0.2, 10), color: "var(--c1)" }, { name: "start 0.05", pts: logi(2.5, 0.05, 10), color: "var(--c2)" }, { name: "start 0.9", pts: logi(2.5, 0.9, 10), color: "var(--c3)" }], hlines: [{ y: 0.6 }] }); } };

  VIZ.m3l3 = { cap: "Applying the map twice (r = 3.2) gives this curve. It crosses the diagonal at 0.513 and 0.799 (the 2-cycle) and at 0.6875 (the old fixed point, now unstable).", draw: function () {
    var r = 3.2;
    return W.lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "x", yLabel: "f(f(x))", series: [{ name: "f(f(x))", pts: line(function (x) { var y = r * x * (1 - x); return r * y * (1 - y); }, 0, 1, 100), color: "var(--c2)" }, { name: "diagonal", pts: [[0, 0], [1, 1]], color: "var(--muted)", dash: "4 3" }], dots: [{ x: 0.513, y: 0.513 }, { x: 0.6875, y: 0.6875 }, { x: 0.7995, y: 0.7995 }] }); } };

  VIZ.m4l1 = { cap: "Fixed points of ẋ = r + x² for each r. The stable branch (blue, below) and unstable branch (orange, above) meet at r = 0 and vanish: a saddle-node bifurcation.", draw: function () {
    return W.lineChart({ xMin: -4, xMax: 1, yMin: -2.2, yMax: 2.2, xLabel: "parameter r", yLabel: "fixed point x*", series: [{ name: "stable: −√(−r)", pts: line(function (r) { return -Math.sqrt(-r); }, -4, 0, 60), color: "var(--c1)" }, { name: "unstable: +√(−r)", pts: line(function (r) { return Math.sqrt(-r); }, -4, 0, 60), color: "var(--c2)", dash: "5 4" }], vlines: [{ x: 0, label: "r = 0" }] }); } };

  VIZ.m4l3 = { cap: "Ratios of successive gaps between period doublings of the logistic map. They settle at Feigenbaum's δ ≈ 4.669 (dashed line).", draw: function () {
    return W.lineChart({ xMin: 1, xMax: 3, yMin: 4.5, yMax: 4.8, xLabel: "doubling number k", yLabel: "gap ratio", series: [{ name: "measured ratio", pts: [[1, 4.751], [2, 4.656], [3, 4.668]], color: "var(--c1)" }], hlines: [{ y: 4.669 }], dots: [{ x: 1, y: 4.751 }, { x: 2, y: 4.656 }, { x: 3, y: 4.668 }] }); } };

  VIZ.m5l1 = { cap: "How many decimal places the two orbits (r = 4, starting 10⁻⁶ apart) still share. About one place is lost every 3.3 steps, because errors double each step.", draw: function () {
    var a = 0.3, b = 0.300001, p = [[0, 6]];
    for (var n = 1; n <= 22; n++) { a = 4 * a * (1 - a); b = 4 * b * (1 - b); p.push([n, Math.max(0, -Math.log10(Math.abs(a - b) + 1e-16))]); }
    return W.lineChart({ xMin: 0, xMax: 22, yMin: 0, yMax: 7, xLabel: "step", yLabel: "shared decimal places", series: [{ name: "agreement", pts: p, color: "var(--c1)" }] }); } };

  VIZ.m5l2 = { cap: "Lyapunov exponents along the logistic route. Bars below zero mean regular behaviour; above zero mean chaos.", draw: function () {
    return W.barChart({ cats: ["2.8", "3.2", "3.83", "3.9", "4.0"], series: [{ name: "λ", values: [-0.22, -0.92, -0.37, 0.50, 0.69], color: "var(--c1)" }], fmt: function (v) { return v.toFixed(2); } }); } };

  VIZ.m5l3 = { cap: "Forecast horizon for the Lorenz system against the initial error (shown as decimal places of accuracy). Each extra decimal place adds only about 2.5 time units.", draw: function () {
    return W.barChart({ cats: ["1 place\n(0.1)", "3 places\n(0.001)", "5 places\n(10⁻⁵)"], series: [{ name: "Time units ahead", values: [2.5, 7.6, 12.7], color: "var(--c3)" }], yMax: 15, fmt: function (v) { return v.toFixed(1); } }); } };

  VIZ.m5l4 = { cap: "The three Lorenz Lyapunov exponents. One positive (stretching: chaos), one zero (along the flow) and one strongly negative (squeezing onto the attractor).", draw: function () {
    return W.barChart({ cats: ["λ₁", "λ₂", "λ₃"], series: [{ name: "exponent", values: [0.906, 0, -14.57], color: "var(--c1)" }], fmt: function (v) { return v.toFixed(2); } }); } };

  VIZ.m6l2 = { cap: "Position of the steady rolls (their x-coordinate ±√(β(ρ − 1))) as heating ρ grows. Past ρ ≈ 24.74 (dashed) these rolls are unstable and chaos takes over.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 40, yMin: -11, yMax: 11, xLabel: "heating ρ", yLabel: "x of the steady roll", series: [{ name: "C+", pts: line(function (r) { return r > 1 ? Math.sqrt(8 / 3 * (r - 1)) : 0; }, 0, 40, 80), color: "var(--c1)" }, { name: "C−", pts: line(function (r) { return r > 1 ? -Math.sqrt(8 / 3 * (r - 1)) : 0; }, 0, 40, 80), color: "var(--c2)" }], vlines: [{ x: 24.74, label: "24.74" }] }); } };

  VIZ.m6l3 = { cap: "Fraction of the starting volume left as time passes in the Lorenz flow. It shrinks like e^(−13.67t): almost nothing is left after one time unit.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 0.5, yMin: 0, yMax: 1, xLabel: "time", yLabel: "volume (fraction)", series: [{ name: "e^(−13.67 t)", pts: line(function (t) { return Math.exp(-13.67 * t); }, 0, 0.5, 50), color: "var(--c1)" }] }); } };

  VIZ.m7l1 = { cap: "Period of a pendulum for lengths up to 4 m. Four times the length gives twice the period.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 4, yMin: 0, yMax: 4.5, xLabel: "length L (m)", yLabel: "period T (s)", series: [{ name: "T = 2π√(L/g)", pts: line(function (L) { return 2 * Math.PI * Math.sqrt(L / 9.81); }, 0, 4, 60), color: "var(--c1)" }], dots: [{ x: 1, y: 2.006, label: "1 m: 2.0 s" }] }); } };

  VIZ.m8l1 = { cap: "Total length of the Koch curve at each construction step. It is multiplied by 4/3 every step and never stops growing.", draw: function () {
    var c = [], v = []; for (var k = 0; k <= 8; k++) { c.push(String(k)); v.push(Math.pow(4 / 3, k)); }
    return W.barChart({ cats: c, series: [{ name: "length", values: v, color: "var(--c1)" }], fmt: function (x) { return x.toFixed(1); } }); } };

  VIZ.m8l2 = { cap: "Fractal dimensions of four famous fractals. Each sits between ordinary dimensions: the Cantor set between a point and a line, the Menger sponge between a surface and a solid.", draw: function () {
    return W.barChart({ cats: ["Cantor", "Koch", "Sierpinski", "Menger"], series: [{ name: "dimension", values: [0.631, 1.262, 1.585, 2.727], color: "var(--c3)" }], yMax: 3, fmt: function (x) { return x.toFixed(2); } }); } };

  VIZ.m8l3 = { cap: "Box counting for the Sierpinski triangle: log N against log(1/ε). The points lie on a straight line whose slope, 1.585, is the dimension.", draw: function () {
    var pts = [], dots = []; for (var k = 1; k <= 4; k++) { var x = k * Math.log10(2), y = k * Math.log10(3); pts.push([x, y]); dots.push({ x: x, y: y }); }
    return W.lineChart({ xMin: 0, xMax: 1.3, yMin: 0, yMax: 2, xLabel: "log₁₀(1/ε)", yLabel: "log₁₀ N(ε)", series: [{ name: "slope 1.585", pts: [[0, 0]].concat(pts), color: "var(--c1)" }], dots: dots }); } };

  VIZ.m9l4 = { cap: "Each logistic growth rate r corresponds to one point c on the real axis of the Mandelbrot set: c = r/2 − r²/4. r from 1 to 4 covers c from 0.25 down to −2.", draw: function () {
    return W.lineChart({ xMin: 1, xMax: 4, yMin: -2.1, yMax: 0.4, xLabel: "logistic r", yLabel: "quadratic c", series: [{ name: "c = r/2 − r²/4", pts: line(function (r) { return r / 2 - r * r / 4; }, 1, 4, 60), color: "var(--c1)" }], dots: [{ x: 3, y: -0.75, label: "r = 3" }, { x: 3.5699, y: -1.401, label: "onset of chaos" }] }); } };

  VIZ.m11l3 = { cap: "Correlation sum against box size on log scales. A slope of 2 (ten times smaller ε → a hundred times fewer close pairs) means dimension 2.", draw: function () {
    return W.lineChart({ xMin: -3, xMax: 0, yMin: -6, yMax: 0, xLabel: "log₁₀ ε", yLabel: "log₁₀ C(ε)", series: [{ name: "slope = D₂ = 2", pts: [[-3, -6], [0, 0]], color: "var(--c1)" }], dots: [{ x: -1, y: -2, label: "ε = 0.1" }, { x: -2, y: -4, label: "ε = 0.01" }] }); } };

  VIZ.m11l4 = { cap: "Typical forecast error against horizon for chaotic data: exponential growth at first, then levelling off at the size of the attractor. This shape is itself a sign of chaos.", draw: function () {
    return W.lineChart({ xMin: 0, xMax: 12, yMin: 0, yMax: 1.1, xLabel: "forecast horizon (steps)", yLabel: "error", series: [{ name: "error", pts: line(function (k) { var e = 0.01 * Math.exp(0.6 * k); return e / (1 + e); }, 0, 12, 60), color: "var(--c2)" }] }); } };

  VIZ.m12l3 = { cap: "A cobweb price cycle: farmers plant according to last season's price, so prices alternate high and low. With a strong reaction (orange) the swings grow instead of shrinking.", draw: function () {
    function run(k) { var p = 1.2, out = [[0, p]]; for (var t = 1; t <= 12; t++) { p = 1 - k * (p - 1); out.push([t, p]); } return out; }
    return W.lineChart({ xMin: 0, xMax: 12, yMin: 0, yMax: 2, xLabel: "season", yLabel: "price (relative to normal)", series: [{ name: "mild reaction", pts: run(0.8), color: "var(--c1)" }, { name: "strong reaction", pts: run(1.15), color: "var(--c2)" }], hlines: [{ y: 1 }] }); } };

  VIZ.x1l1 = { cap: "Amplitude of the newborn oscillation after a Hopf bifurcation: zero before the threshold (μ < 0), then growing like √μ.", draw: function () {
    return W.lineChart({ xMin: -0.2, xMax: 0.4, yMin: 0, yMax: 0.7, xLabel: "μ (distance past threshold)", yLabel: "amplitude r*", series: [{ name: "r* = √μ", pts: line(function (m) { return m > 0 ? Math.sqrt(m) : 0; }, -0.2, 0.4, 120), color: "var(--c1)" }], dots: [{ x: 0.04, y: 0.2, label: "μ = 0.04" }, { x: 0.16, y: 0.4, label: "μ = 0.16" }] }); } };
})();
