/* Chaos Theory Steps — course assembly: order of modules, levels, and the plain-language summaries,
   worked examples and discussion questions (extras*.js). */
var LEVELS = [
  { n: 1, name: "Beginner", about: "What chaos is, fixed points and stability, and the logistic map: one line of algebra that contains the whole story." },
  { n: 2, name: "Intermediate", about: "Bifurcations, the butterfly effect and Lyapunov exponents, the Lorenz system, and pendulums." },
  { n: 3, name: "Advanced", about: "Fractals, the Mandelbrot set, strange attractors, chaos in real data, limit cycles, synchronization, Hamiltonian and spatiotemporal chaos." },
  { n: 4, name: "Applications", about: "Chaos in circuits, control, communication, ecology and economics, and a review of the whole course." }
];
(function () {
  var ORDER = [["m1", 1], ["m2", 1], ["m3", 1], ["m4", 2], ["m5", 2], ["m6", 2], ["m7", 2], ["m8", 3], ["m9", 3], ["m10", 3], ["m11", 3], ["x1", 3], ["m12", 4]];
  var byId = {}; MODULES.forEach(function (m) { byId[m.id] = m; });
  var out = [];
  ORDER.forEach(function (o) { var m = byId[o[0]]; if (!m) return; m.level = o[1]; out.push(m); });
  MODULES.length = 0; out.forEach(function (m) { MODULES.push(m); });
  var X = window.EXTRAS || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      var e = X[l.id]; if (!e) return;
      if (e.plain) l.plain = e.plain;
      if (e.ex) l.examples = e.ex;
      if (e.disc) l.discuss = e.disc;
    });
  });
})();
