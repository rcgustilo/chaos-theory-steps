/* Chaos Theory Steps — course assembly: order of modules, levels, full lectures (lectures*.js), and the
   plain-language summaries, worked examples, discussion questions and extra quiz questions. */
var LEVELS = [
  { n: 1, name: "Beginner", about: "What chaos is, fixed points and stability, and the logistic map: one line of algebra that contains the whole story." },
  { n: 2, name: "Intermediate", about: "Bifurcations, the butterfly effect and Lyapunov exponents, the Lorenz system, pendulums, phase portraits and tipping points." },
  { n: 3, name: "Advanced", about: "Fractals, the Mandelbrot set, strange attractors, chaos in data, limit cycles, synchronization, Hamiltonian and spatiotemporal chaos, symbolic dynamics, entropy and mode locking." },
  { n: 4, name: "Applications", about: "Chaos in power electronics, communication, random numbers and machine learning; Chua's circuit, control, ecology and economics; and a review of the whole course." }
];
(function () {
  var ORDER = [["m1", 1], ["m2", 1], ["m3", 1], ["m4", 2], ["m5", 2], ["m6", 2], ["m7", 2], ["y1", 2],
    ["m8", 3], ["m9", 3], ["m10", 3], ["m11", 3], ["x1", 3], ["y2", 3], ["y3", 4], ["m12", 4]];
  var byId = {}; MODULES.forEach(function (m) { byId[m.id] = m; });
  var out = [];
  ORDER.forEach(function (o) { var m = byId[o[0]]; if (!m) return; m.level = o[1]; out.push(m); });
  MODULES.length = 0; out.forEach(function (m) { MODULES.push(m); });

  // Full lectures replace the short lesson text.
  var L = window.LECTURES || {};
  MODULES.forEach(function (m) { m.lessons.forEach(function (l) { if (L[l.id]) l.body = L[l.id]; }); });

  // Summaries, first worked example and discussion questions.
  var X = window.EXTRAS || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      var e = X[l.id]; if (!e) return;
      if (e.plain) l.plain = e.plain;
      if (e.ex) l.examples = e.ex;
      if (e.disc) l.discuss = e.disc;
    });
  });

  // A second worked example for every lesson, and an extra quiz question where available.
  var X2 = window.EX2 || {}, Q = window.QX || {};
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      if (X2[l.id]) l.examples = (l.examples || []).concat([X2[l.id]]);
      if (Q[l.id]) l.quiz = (l.quiz || []).concat([Q[l.id]]);
    });
  });
})();
