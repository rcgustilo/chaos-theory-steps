/* Chaos Theory Steps — interactive widgets: payoff matrices, charts, simulators.
   Charts are plain SVG so the app works offline with no libraries. */
var W = (function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  // ---------- small helpers ----------
  function h(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    if (html != null) e.innerHTML = html;
    return e;
  }
  function s(tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  function fmt(x, d) {
    if (!isFinite(x)) return "–";
    d = d == null ? 2 : d;
    var r = Number(x.toFixed(d));
    return String(r);
  }
  function frac(x) {
    // show simple fractions where exact
    for (var den = 1; den <= 12; den++) {
      var num = Math.round(x * den);
      if (Math.abs(num / den - x) < 1e-9) return den === 1 ? String(num) : num + "/" + den;
    }
    return fmt(x, 3);
  }
  function slider(label, min, max, step, val, onInput, unit) {
    var wrap = h("label", { class: "sl" });
    var top = h("div", { class: "sl-top" });
    var name = h("span", null, label);
    var out = h("b", null, fmt(val, 2) + (unit || ""));
    top.appendChild(name); top.appendChild(out);
    var inp = h("input", { type: "range", min: min, max: max, step: step, value: val });
    inp.addEventListener("input", function () {
      out.textContent = fmt(+inp.value, 2) + (unit || "");
      onInput(+inp.value);
    });
    wrap.appendChild(top); wrap.appendChild(inp);
    wrap.set = function (v) { inp.value = v; out.textContent = fmt(v, 2) + (unit || ""); };
    return wrap;
  }
  function numInput(val, onChange) {
    var i = h("input", { type: "number", step: "any", value: val, class: "num", inputmode: "decimal" });
    i.addEventListener("input", function () { var v = parseFloat(i.value); if (isFinite(v)) onChange(v); });
    return i;
  }
  var PAL = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)", "var(--c7)"];

  // ---------- line chart ----------
  function niceTicks(min, max, n) {
    var span = max - min || 1, step = Math.pow(10, Math.floor(Math.log10(span / n)));
    var err = span / n / step;
    if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
    var t = [], v = Math.ceil(min / step) * step;
    for (; v <= max + step * 1e-6; v += step) t.push(Number(v.toFixed(10)));
    return t;
  }
  /* opts: {xMin,xMax,yMin,yMax,xLabel,yLabel,series:[{name,color,pts,dash,width}],
            dots:[{x,y,color,label}], vlines:[{x,label,color}], hlines:[{y,label,color}], area:{pts,color}} */
  function lineChart(opts) {
    var Wd = 360, Ht = 230, L = 44, Rm = 12, T = 12, B = 40;
    var svg = s("svg", { viewBox: "0 0 " + Wd + " " + Ht, class: "chart", role: "img" });
    var x0 = opts.xMin, x1 = opts.xMax, y0 = opts.yMin, y1 = opts.yMax;
    if (y0 === undefined || y1 === undefined) {
      var ys = [];
      opts.series.forEach(function (se) { se.pts.forEach(function (p) { if (isFinite(p[1])) ys.push(p[1]); }); });
      (opts.dots || []).forEach(function (d) { ys.push(d.y); });
      y0 = y0 !== undefined ? y0 : Math.min.apply(null, ys);
      y1 = y1 !== undefined ? y1 : Math.max.apply(null, ys);
      var pad = (y1 - y0) * 0.08 || 1; if (opts.yMin === undefined) y0 -= pad; if (opts.yMax === undefined) y1 += pad;
    }
    function X(x) { return L + (x - x0) / (x1 - x0) * (Wd - L - Rm); }
    function Y(y) { return T + (1 - (y - y0) / (y1 - y0)) * (Ht - T - B); }
    var g = s("g", {});
    niceTicks(y0, y1, 5).forEach(function (t) {
      g.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(t), y2: Y(t), class: "grid" }));
      g.appendChild(s("text", { x: L - 5, y: Y(t) + 3, class: "tick", "text-anchor": "end" }, fmt(t, 2)));
    });
    niceTicks(x0, x1, 6).forEach(function (t) {
      g.appendChild(s("line", { x1: X(t), x2: X(t), y1: T, y2: Ht - B, class: "grid" }));
      g.appendChild(s("text", { x: X(t), y: Ht - B + 13, class: "tick", "text-anchor": "middle" }, fmt(t, 2)));
    });
    g.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Ht - B, y2: Ht - B, class: "axis" }));
    g.appendChild(s("line", { x1: L, x2: L, y1: T, y2: Ht - B, class: "axis" }));
    if (opts.xLabel) g.appendChild(s("text", { x: (L + Wd - Rm) / 2, y: Ht - 6, class: "alabel", "text-anchor": "middle" }, opts.xLabel));
    if (opts.yLabel) g.appendChild(s("text", { x: 11, y: (T + Ht - B) / 2, class: "alabel", "text-anchor": "middle", transform: "rotate(-90 11 " + ((T + Ht - B) / 2) + ")" }, opts.yLabel));
    svg.appendChild(g);
    var clipId = "c" + Math.random().toString(36).slice(2);
    var defs = s("defs", {}); var cp = s("clipPath", { id: clipId });
    cp.appendChild(s("rect", { x: L, y: T, width: Wd - L - Rm, height: Ht - T - B })); defs.appendChild(cp); svg.appendChild(defs);
    var plot = s("g", { "clip-path": "url(#" + clipId + ")" });
    if (opts.area) {
      var d = opts.area.pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join("");
      d += "L" + X(opts.area.pts[opts.area.pts.length - 1][0]) + "," + Y(y0) + "L" + X(opts.area.pts[0][0]) + "," + Y(y0) + "Z";
      plot.appendChild(s("path", { d: d, fill: opts.area.color, opacity: 0.15 }));
    }
    (opts.vlines || []).forEach(function (v) {
      plot.appendChild(s("line", { x1: X(v.x), x2: X(v.x), y1: T, y2: Ht - B, stroke: v.color || "var(--muted)", "stroke-dasharray": "4 3", "stroke-width": 1.5 }));
    });
    (opts.hlines || []).forEach(function (v) {
      plot.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(v.y), y2: Y(v.y), stroke: v.color || "var(--muted)", "stroke-dasharray": "4 3", "stroke-width": 1.5 }));
    });
    opts.series.forEach(function (se, i) {
      var d = "", pen = false;
      se.pts.forEach(function (p) {
        if (!isFinite(p[1])) { pen = false; return; }
        d += (pen ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); pen = true;
      });
      plot.appendChild(s("path", { d: d, fill: "none", stroke: se.color || PAL[i], "stroke-width": se.width || 2.5, "stroke-dasharray": se.dash || "", "stroke-linejoin": "round" }));
    });
    (opts.dots || []).forEach(function (dt) {
      plot.appendChild(s("circle", { cx: X(dt.x), cy: Y(dt.y), r: 5, fill: dt.color || "var(--accent)", stroke: "var(--card)", "stroke-width": 2 }));
    });
    svg.appendChild(plot);
    (opts.vlines || []).forEach(function (v) { if (v.label) svg.appendChild(s("text", { x: X(v.x) + 4, y: T + 11, class: "vlabel" }, v.label)); });
    (opts.dots || []).forEach(function (dt) { if (dt.label) svg.appendChild(s("text", { x: X(dt.x) + 8, y: Y(dt.y) - 7, class: "vlabel" }, dt.label)); });
    var wrap = h("div", { class: "chartwrap" });
    wrap.appendChild(svg);
    var named = opts.series.filter(function (se) { return se.name; });
    if (named.length) {
      var lg = h("div", { class: "legend" });
      named.forEach(function (se) {
        var i = opts.series.indexOf(se);
        lg.appendChild(h("span", null, '<i style="background:' + (se.color || PAL[i]) + '"></i>' + se.name));
      });
      wrap.appendChild(lg);
    }
    return wrap;
  }

  // ---------- bar chart ----------
  /* opts: {cats:[], series:[{name,color,values}], yLabel, yMax, horizontal, fmt} */
  function barChart(opts) {
    var n = opts.cats.length, m = opts.series.length;
    var Wd = 360, Ht = opts.height || 230, L = 44, Rm = 10, T = 14, B = 46;
    var svg = s("svg", { viewBox: "0 0 " + Wd + " " + Ht, class: "chart" });
    var all = []; opts.series.forEach(function (se) { all = all.concat(se.values); });
    var y0 = Math.min(0, Math.min.apply(null, all)), y1 = opts.yMax || Math.max.apply(null, all) * 1.12 || 1;
    function Y(y) { return T + (1 - (y - y0) / (y1 - y0)) * (Ht - T - B); }
    niceTicks(y0, y1, 5).forEach(function (t) {
      svg.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(t), y2: Y(t), class: "grid" }));
      svg.appendChild(s("text", { x: L - 5, y: Y(t) + 3, class: "tick", "text-anchor": "end" }, fmt(t, 2)));
    });
    svg.appendChild(s("line", { x1: L, x2: Wd - Rm, y1: Y(0), y2: Y(0), class: "axis" }));
    var gw = (Wd - L - Rm) / n, bw = Math.min(34, gw * 0.8 / m);
    opts.cats.forEach(function (c, i) {
      var gx = L + gw * i + (gw - bw * m) / 2;
      opts.series.forEach(function (se, j) {
        var v = se.values[i], yy = Y(Math.max(v, 0)), hh = Math.abs(Y(v) - Y(0));
        svg.appendChild(s("rect", { x: gx + j * bw, y: yy, width: bw - 2, height: Math.max(hh, 0.5), rx: 3, fill: se.color || PAL[j] }));
        if (opts.labels !== false) svg.appendChild(s("text", { x: gx + j * bw + (bw - 2) / 2, y: (v >= 0 ? yy - 3 : yy + hh + 10), class: "blabel", "text-anchor": "middle" }, opts.fmt ? opts.fmt(v) : fmt(v, 1)));
      });
      var lines = String(c).split("\n");
      lines.forEach(function (ln, k) {
        svg.appendChild(s("text", { x: L + gw * i + gw / 2, y: Ht - B + 14 + k * 12, class: "tick", "text-anchor": "middle" }, ln));
      });
    });
    if (opts.yLabel) svg.appendChild(s("text", { x: 11, y: (T + Ht - B) / 2, class: "alabel", "text-anchor": "middle", transform: "rotate(-90 11 " + ((T + Ht - B) / 2) + ")" }, opts.yLabel));
    var wrap = h("div", { class: "chartwrap" });
    wrap.appendChild(svg);
    if (m > 1 || opts.legend) {
      var lg = h("div", { class: "legend" });
      opts.series.forEach(function (se, j) { lg.appendChild(h("span", null, '<i style="background:' + (se.color || PAL[j]) + '"></i>' + se.name)); });
      wrap.appendChild(lg);
    }
    return wrap;
  }

  // ================= chaos widgets =================
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#888"; }
  function logistic(r, x) { return r * x * (1 - x); }

  /* Canvas plot with axes. Returns {wrap, ctx, X, Y, clear} */
  function canvasPlot(o) {
    var Wd = o.w || 360, Ht = o.h || 260, L = o.noAxes ? 0 : 40, B = o.noAxes ? 0 : 34, T = o.noAxes ? 0 : 8, Rm = o.noAxes ? 0 : 8;
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    var cv = h("canvas", { class: "cv" });
    cv.width = Wd * dpr; cv.height = Ht * dpr;
    var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    var x0 = o.xMin, x1 = o.xMax, y0 = o.yMin, y1 = o.yMax;
    function X(x) { return L + (x - x0) / (x1 - x0) * (Wd - L - Rm); }
    function Y(y) { return T + (1 - (y - y0) / (y1 - y0)) * (Ht - T - B); }
    function clear() {
      ctx.clearRect(0, 0, Wd, Ht);
      if (o.noAxes) return;
      ctx.strokeStyle = css("--line"); ctx.fillStyle = css("--muted"); ctx.lineWidth = 1; ctx.font = "10px system-ui, sans-serif";
      ctx.textAlign = "right";
      niceTicks(y0, y1, 5).forEach(function (t) { ctx.beginPath(); ctx.moveTo(L, Y(t)); ctx.lineTo(Wd - Rm, Y(t)); ctx.stroke(); ctx.fillText(fmt(t, 3), L - 4, Y(t) + 3); });
      ctx.textAlign = "center";
      niceTicks(x0, x1, 6).forEach(function (t) { ctx.beginPath(); ctx.moveTo(X(t), T); ctx.lineTo(X(t), Ht - B); ctx.stroke(); ctx.fillText(fmt(t, 3), X(t), Ht - B + 12); });
      ctx.font = "11px system-ui, sans-serif";
      if (o.xLabel) ctx.fillText(o.xLabel, (L + Wd) / 2, Ht - 4);
      if (o.yLabel) { ctx.save(); ctx.translate(10, (T + Ht - B) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.yLabel, 0, 0); ctx.restore(); }
    }
    clear();
    var wrap = h("div", { class: "chartwrap" }); wrap.appendChild(cv);
    return { wrap: wrap, ctx: ctx, X: X, Y: Y, clear: clear, canvas: cv, W: Wd, H: Ht, L: L, T: T, B: B, Rm: Rm };
  }

  function rk4(f, s, dt) {
    var n = s.length, k1 = f(s), a = new Array(n), i;
    for (i = 0; i < n; i++) a[i] = s[i] + dt / 2 * k1[i];
    var k2 = f(a); for (i = 0; i < n; i++) a[i] = s[i] + dt / 2 * k2[i];
    var k3 = f(a); for (i = 0; i < n; i++) a[i] = s[i] + dt * k3[i];
    var k4 = f(a), out = new Array(n);
    for (i = 0; i < n; i++) out[i] = s[i] + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    return out;
  }

  // ---------- cobweb ----------
  function cobweb(el, o) {
    var r = o.r || 2.8, x0 = 0.2, n = 40;
    var box = h("div"), info = h("div", { class: "winfo" });
    var sr = slider("Growth rate r", 0, 4, 0.01, r, function (v) { r = v; draw(); });
    var sx = slider("Starting value x₀", 0.01, 0.99, 0.01, x0, function (v) { x0 = v; draw(); });
    var sn = slider("Number of steps", 5, 200, 1, n, function (v) { n = v; draw(); });
    el.appendChild(box); el.appendChild(sr); el.appendChild(sx); el.appendChild(sn); el.appendChild(info);
    function draw() {
      var curve = []; for (var k = 0; k <= 100; k++) { var x = k / 100; curve.push([x, logistic(r, x)]); }
      var web = [[x0, 0]], x = x0;
      for (var i = 0; i < n; i++) { var y = logistic(r, x); web.push([x, y]); web.push([y, y]); x = y; }
      var fp = r > 1 ? 1 - 1 / r : 0, d = r * (1 - 2 * fp);
      box.innerHTML = "";
      box.appendChild(lineChart({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "xₙ", yLabel: "xₙ₊₁",
        series: [{ name: "f(x) = r x(1−x)", pts: curve, color: "var(--c1)" }, { name: "y = x", pts: [[0, 0], [1, 1]], color: "var(--muted)", width: 1.2 }, { name: "Cobweb", pts: web, color: "var(--c2)", width: 1.3 }],
        dots: r > 1 ? [{ x: fp, y: fp, color: "var(--c3)" }] : [] }));
      var stab = Math.abs(d) < 1 ? "<b class='good'>stable</b>" : "<b class='bad'>unstable</b>";
      info.innerHTML = (r > 1 ? "Fixed point x* = 1 − 1/r = <b>" + fmt(fp, 4) + "</b>, f'(x*) = 2 − r = " + fmt(d, 3) + " → " + stab + "." : "Only fixed point is x* = 0 (stable for r &lt; 1): the population dies out.") +
        "<br>Last values: " + lastVals(r, x0, 4);
    }
    draw();
  }
  function lastVals(r, x0, k) {
    var x = x0; for (var i = 0; i < 1000; i++) x = logistic(r, x);
    var out = []; for (i = 0; i < k; i++) { out.push(fmt(x, 4)); x = logistic(r, x); }
    return out.join(", ") + " …";
  }
  function classify(r, x0) {
    var x = x0; for (var i = 0; i < 4000; i++) x = logistic(r, x);
    var seq = []; for (i = 0; i < 130; i++) { seq.push(x); x = logistic(r, x); }
    if (x < 1e-6 && seq[0] < 1e-6) return "extinction (x → 0)";
    for (var p = 1; p <= 64; p++) {
      var ok = true; for (i = 0; i + p < seq.length; i++) if (Math.abs(seq[i] - seq[i + p]) > 1e-6) { ok = false; break; }
      if (ok) return p === 1 ? "fixed point" : "period " + p + " cycle";
    }
    return "chaotic (no period ≤ 64)";
  }

  // ---------- time series ----------
  function timeseries(el, o) {
    var r = o.r || 2.5, x0 = 0.2, n = o.n || 60;
    var box = h("div"), info = h("div", { class: "winfo" });
    var sr = slider("Growth rate r", 0, 4, 0.0001, r, function (v) { r = v; draw(); });
    var sx = slider("Starting value x₀", 0.01, 0.99, 0.01, x0, function (v) { x0 = v; draw(); });
    var row = h("div", { class: "wrow" });
    [2.5, 3.2, 3.5, 3.56, 3.7, 3.83, 4].forEach(function (v) { var b = h("button", { class: "btn small ghost" }, "r = " + v); b.onclick = function () { r = v; sr.set(v); draw(); }; row.appendChild(b); });
    el.appendChild(box); el.appendChild(sr); el.appendChild(sx); el.appendChild(row); el.appendChild(info);
    function draw() {
      var pts = [], x = x0; for (var i = 0; i <= n; i++) { pts.push([i, x]); x = logistic(r, x); }
      box.innerHTML = "";
      box.appendChild(lineChart({ xMin: 0, xMax: n, yMin: 0, yMax: 1, xLabel: "Step n", yLabel: "xₙ", series: [{ name: "xₙ (r = " + fmt(r, 4) + ")", pts: pts, color: "var(--c1)", width: 1.8 }] }));
      info.innerHTML = "Long-term behaviour: <b>" + classify(r, x0) + "</b>.";
    }
    draw();
  }

  // ---------- bifurcation diagram ----------
  function bifurcation(el, o) {
    var rMin = o.rMin || 2.5, rMax = o.rMax || 4;
    var holder = h("div"), info = h("div", { class: "winfo" });
    var s1 = slider("r from", 0, 3.99, 0.001, rMin, function (v) { rMin = Math.min(v, rMax - 0.001); draw(); });
    var s2 = slider("r to", 0.01, 4, 0.001, rMax, function (v) { rMax = Math.max(v, rMin + 0.001); draw(); });
    var row = h("div", { class: "wrow" });
    [["Full view", 2.5, 4], ["Doublings", 2.9, 3.6], ["Period-3 window", 3.8, 3.87], ["Zoom copy", 3.84, 3.857]].forEach(function (z) {
      var b = h("button", { class: "btn small ghost" }, z[0]); b.onclick = function () { rMin = z[1]; rMax = z[2]; s1.set(rMin); s2.set(rMax); draw(); }; row.appendChild(b);
    });
    el.appendChild(holder); el.appendChild(row); el.appendChild(s1); el.appendChild(s2); el.appendChild(info);
    function draw() {
      var p = canvasPlot({ xMin: rMin, xMax: rMax, yMin: 0, yMax: 1, xLabel: "r", yLabel: "long-term x", h: 280 });
      var ctx = p.ctx, cols = 360 - p.L - p.Rm;
      ctx.fillStyle = css("--c1"); ctx.globalAlpha = 0.5;
      for (var c = 0; c <= cols * 1.5; c++) {
        var r = rMin + (rMax - rMin) * c / (cols * 1.5), x = 0.5;
        for (var i = 0; i < 400; i++) x = logistic(r, x);
        for (i = 0; i < 160; i++) { x = logistic(r, x); ctx.fillRect(p.X(r), p.Y(x), 0.8, 0.8); }
      }
      ctx.globalAlpha = 1;
      holder.innerHTML = ""; holder.appendChild(p.wrap);
      info.innerHTML = "Showing r from " + fmt(rMin, 4) + " to " + fmt(rMax, 4) + ". Each column plots 160 values after 400 transient steps.";
    }
    draw();
  }

  // ---------- divergence of two orbits ----------
  function divergence(el) {
    var r = 4, e = -6, x0 = 0.3;
    var b1 = h("div"), b2 = h("div"), info = h("div", { class: "winfo" });
    var sr = slider("Growth rate r", 3.5, 4, 0.001, r, function (v) { r = v; draw(); });
    var se = slider("Initial difference (10^k), k", -14, -1, 1, e, function (v) { e = v; draw(); });
    el.appendChild(b1); el.appendChild(b2); el.appendChild(sr); el.appendChild(se); el.appendChild(info);
    function draw() {
      var n = 60, a = x0, b = x0 + Math.pow(10, e), A = [], Bv = [], D = [], split = -1;
      for (var i = 0; i <= n; i++) {
        A.push([i, a]); Bv.push([i, b]); var d = Math.abs(a - b); D.push([i, Math.log10(Math.max(d, 1e-16))]);
        if (split < 0 && d > 0.1) split = i;
        a = logistic(r, a); b = logistic(r, b);
      }
      b1.innerHTML = ""; b2.innerHTML = "";
      b1.appendChild(lineChart({ xMin: 0, xMax: n, yMin: 0, yMax: 1, xLabel: "Step n", yLabel: "xₙ", series: [{ name: "x₀ = 0.3", pts: A, color: "var(--c1)", width: 1.8 }, { name: "x₀ = 0.3 + 10^" + e, pts: Bv, color: "var(--c2)", width: 1.8, dash: "4 3" }] }));
      b2.appendChild(lineChart({ xMin: 0, xMax: n, yMin: -16, yMax: 0.5, xLabel: "Step n", yLabel: "log₁₀ |difference|", series: [{ name: "log₁₀ of the gap", pts: D, color: "var(--c4)" }] }));
      info.innerHTML = split >= 0 ? "The orbits differ by more than 0.1 after <b>" + split + " steps</b>. Make the initial difference 10× smaller and see how few steps you gain." : "The orbits stay together: at this r the motion is not chaotic.";
    }
    draw();
  }

  // ---------- Lyapunov exponent vs r ----------
  function lyapunov(el) {
    var r = 3.7;
    var box = h("div"), info = h("div", { class: "winfo" });
    function lam(r) {
      var x = 0.4, s = 0, i;
      for (i = 0; i < 300; i++) x = logistic(r, x);
      for (i = 0; i < 1000; i++) { x = logistic(r, x); s += Math.log(Math.max(Math.abs(r * (1 - 2 * x)), 1e-12)); }
      return s / 1000;
    }
    var curve = []; for (var k = 0; k <= 600; k++) { var rr = 2.5 + 1.5 * k / 600; curve.push([rr, Math.max(lam(rr), -3)]); }
    var sr = slider("Growth rate r", 2.5, 4, 0.001, r, function (v) { r = v; draw(); });
    el.appendChild(box); el.appendChild(sr); el.appendChild(info);
    function draw() {
      var l = lam(r);
      box.innerHTML = "";
      box.appendChild(lineChart({ xMin: 2.5, xMax: 4, yMin: -3, yMax: 1, xLabel: "r", yLabel: "Lyapunov exponent λ", series: [{ name: "λ(r)", pts: curve, color: "var(--c1)", width: 1.4 }, { pts: [[2.5, 0], [4, 0]], color: "var(--muted)", width: 1 }],
        dots: [{ x: r, y: Math.max(l, -3), color: l > 0 ? "var(--c2)" : "var(--c3)" }] }));
      info.innerHTML = "At r = " + fmt(r, 3) + ": λ ≈ <b>" + fmt(l, 3) + "</b> → " + (l > 0.005 ? "<b class='bad'>chaos</b> (errors grow by e^λ ≈ " + fmt(Math.exp(l), 3) + "× per step)" : "<b class='good'>regular</b> (nearby orbits converge)") + ".";
    }
    draw();
  }

  // ---------- Lorenz / Rössler / Chua ----------
  var SYS = {
    lorenz: { p: { σ: 10, ρ: 28, β: 8 / 3 }, f: function (p) { return function (s) { return [p.σ * (s[1] - s[0]), s[0] * (p.ρ - s[2]) - s[1], s[0] * s[1] - p.β * s[2]]; }; }, s0: [1, 1, 1], dt: 0.01, ax: [0, 2], lab: ["x", "z"], T: 50 },
    rossler: { p: { a: 0.2, b: 0.2, c: 5.7 }, f: function (p) { return function (s) { return [-s[1] - s[2], s[0] + p.a * s[1], p.b + s[2] * (s[0] - p.c)]; }; }, s0: [1, 1, 0], dt: 0.02, ax: [0, 1], lab: ["x", "y"], T: 300 },
    chua: { p: { α: 15.6, β: 28 }, f: function (p) { var m0 = -1.143, m1 = -0.714; return function (s) { var hx = m1 * s[0] + 0.5 * (m0 - m1) * (Math.abs(s[0] + 1) - Math.abs(s[0] - 1)); return [p.α * (s[1] - s[0] - hx), s[0] - s[1] + s[2], -p.β * s[1]]; }; }, s0: [0.7, 0, 0], dt: 0.01, ax: [0, 1], lab: ["x (V_C1)", "y (V_C2)"], T: 200 }
  };
  var RANGES = { "σ": [1, 20, 0.5], "ρ": [0.5, 50, 0.5], "β": [0.5, 5, 0.05], "a": [0.05, 0.4, 0.01], "b": [0.05, 2, 0.05], "c": [2, 10, 0.1], "α": [6, 18, 0.1] };
  function flow(el, o) {
    var mode = o.mode || "attractor", key = mode === "rossler" ? "rossler" : mode === "chua" ? "chua" : "lorenz";
    var S = SYS[key], p = JSON.parse(JSON.stringify(S.p));
    if (o.rho) p["ρ"] = o.rho;
    var box = h("div"), box2 = h("div"), info = h("div", { class: "winfo" }), sliders = h("div");
    var ens = false;
    el.appendChild(box); el.appendChild(box2); el.appendChild(sliders);
    if (mode === "twin") {
      var bt = h("button", { class: "btn small" }, "Show ensemble (20 members)");
      bt.onclick = function () { ens = !ens; bt.textContent = ens ? "Show two forecasts" : "Show ensemble (20 members)"; draw(); };
      el.appendChild(bt);
    }
    el.appendChild(info);
    Object.keys(p).forEach(function (k) {
      var rg = RANGES[k];
      sliders.appendChild(slider(k, rg[0], rg[1], rg[2], p[k], function (v) { p[k] = v; draw(); }));
    });
    function integrate(s0, T, dt, f) {
      var s = s0.slice(), out = [s], n = Math.round(T / dt);
      for (var i = 0; i < n; i++) { s = rk4(f, s, dt); if (!isFinite(s[0]) || Math.abs(s[0]) > 1e6) break; out.push(s); }
      return out;
    }
    function bounds(trajs, a, b) {
      var mx = [1e9, -1e9, 1e9, -1e9];
      trajs.forEach(function (tr) { tr.forEach(function (s, i) { if (i < 20) return; mx[0] = Math.min(mx[0], s[a]); mx[1] = Math.max(mx[1], s[a]); mx[2] = Math.min(mx[2], s[b]); mx[3] = Math.max(mx[3], s[b]); }); });
      var px = (mx[1] - mx[0]) * 0.06 || 1, py = (mx[3] - mx[2]) * 0.06 || 1;
      return [mx[0] - px, mx[1] + px, mx[2] - py, mx[3] + py];
    }
    function drawPath(pl, tr, a, b, color, skip, width) {
      var ctx = pl.ctx; ctx.strokeStyle = color; ctx.lineWidth = width || 0.8; ctx.beginPath();
      for (var i = skip || 0; i < tr.length; i++) { var X = pl.X(tr[i][a]), Y = pl.Y(tr[i][b]); if (i === (skip || 0)) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
      ctx.stroke();
    }
    function draw() {
      var f = S.f(p), a = S.ax[0], b = S.ax[1];
      box.innerHTML = ""; box2.innerHTML = "";
      if (mode === "twin") {
        var trajs = [], M = ens ? 20 : 2, T = 40;
        for (var m = 0; m < M; m++) trajs.push(integrate([1 + (ens ? (m - M / 2) * 1e-4 : m * 1e-5), 1, 1], T, 0.01, f));
        var series = trajs.map(function (tr, m) { return { name: !ens ? (m ? "x₀ = 1.00001" : "x₀ = 1") : (m ? "" : "20 members, x₀ within ±0.001"), pts: tr.filter(function (s, i) { return i % 5 === 0; }).map(function (s, i) { return [i * 0.05, s[0]]; }), color: ens ? "var(--c" + (1 + m % 7) + ")" : (m ? "var(--c2)" : "var(--c1)"), width: ens ? 1 : 1.6, dash: (!ens && m) ? "4 3" : "" }; });
        box.appendChild(lineChart({ xMin: 0, xMax: T, xLabel: "Time t", yLabel: "x(t)", series: series }));
        var sep = -1; for (var i = 0; i < trajs[0].length && i < trajs[1].length; i++) if (Math.abs(trajs[0][i][0] - trajs[M - 1][i][0]) > 2) { sep = i * 0.01; break; }
        info.innerHTML = (ens ? "The 20 forecasts agree until about " : "The two forecasts agree until about ") + "<b>t ≈ " + (sep < 0 ? "> 40" : fmt(sep, 1)) + "</b>, then fan out. Same equations, almost the same start, different futures.";
        return;
      }
      var tr = integrate(S.s0, S.T, S.dt, f), bd = bounds([tr], a, b);
      var pl = canvasPlot({ xMin: bd[0], xMax: bd[1], yMin: bd[2], yMax: bd[3], xLabel: S.lab[0], yLabel: S.lab[1], h: 300 });
      drawPath(pl, tr, a, b, css("--c1"), Math.min(200, tr.length - 1), 0.7);
      box.appendChild(pl.wrap);
      var ts = tr.filter(function (s, i) { return i % 4 === 0; }).map(function (s, i) { return [i * 4 * S.dt, s[0]]; });
      var tmax = Math.min(ts[ts.length - 1][0], key === "lorenz" ? 30 : 100);
      box2.appendChild(lineChart({ xMin: 0, xMax: tmax, xLabel: "Time t", yLabel: S.lab[0], series: [{ name: S.lab[0] + "(t)", pts: ts.filter(function (q) { return q[0] <= tmax; }), color: "var(--c2)", width: 1.2 }] }));
      if (key === "lorenz") {
        var rho = p["ρ"], beta = p["β"], sg = p["σ"], c = rho > 1 ? Math.sqrt(beta * (rho - 1)) : 0, rh = sg * (sg + beta + 3) / (sg - beta - 1);
        info.innerHTML = "Projection onto the x–z plane. " + (rho > 1 ? "Fixed points C± = (±" + fmt(c, 2) + ", ±" + fmt(c, 2) + ", " + fmt(rho - 1, 2) + "). " : "Only the origin is a fixed point. ") +
          (sg > beta + 1 ? "Chaos threshold ρ_H ≈ " + fmt(rh, 2) + " → " + (rho > rh ? "<b class='bad'>chaotic attractor expected</b>" : "<b class='good'>settles to steady convection</b>") : "") + ".";
      } else if (key === "rossler") info.innerHTML = "Projection onto the x–y plane: outward spiral, lift, fold back. Try c = 2.5, 3.5, 4 and 5.7.";
      else info.innerHTML = "Double-scroll attractor in the (V_C1, V_C2) plane, as on an oscilloscope in X–Y mode. Lower α (try 8.5, 9, 10, 12) to see single-scroll and periodic orbits.";
    }
    draw();
  }

  // ---------- double pendulum ----------
  function pendulum(el) {
    var t1 = 120, t2 = 120, g = 9.81, Lp = 1, raf = null;
    var cvBox = h("div"), chartBox = h("div"), info = h("div", { class: "winfo" });
    var s1 = slider("Starting angle θ₁ (degrees)", 0, 179, 1, t1, function (v) { t1 = v; restart(); });
    var s2 = slider("Starting angle θ₂ (degrees)", 0, 179, 1, t2, function (v) { t2 = v; restart(); });
    var btn = h("button", { class: "btn small" }, "Restart"); btn.onclick = restart;
    el.appendChild(cvBox); el.appendChild(btn); el.appendChild(s1); el.appendChild(s2); el.appendChild(chartBox); el.appendChild(info);
    function deriv(s) {
      var a1 = s[0], a2 = s[1], w1 = s[2], w2 = s[3], d = a1 - a2, den = 3 - Math.cos(2 * d);
      var dw1 = (-3 * g * Math.sin(a1) - g * Math.sin(a1 - 2 * a2) - 2 * Math.sin(d) * (w2 * w2 * Lp + w1 * w1 * Lp * Math.cos(d))) / (Lp * den);
      var dw2 = (2 * Math.sin(d) * (2 * w1 * w1 * Lp + 2 * g * Math.cos(a1) + w2 * w2 * Lp * Math.cos(d))) / (Lp * den);
      return [w1, w2, dw1, dw2];
    }
    var A, Bt, dt = 0.004, T = 20;
    function simulate() {
      var sa = [t1 * Math.PI / 180, t2 * Math.PI / 180, 0, 0], sb = [sa[0], sa[1] + 0.001, 0, 0];
      A = [sa]; Bt = [sb];
      for (var i = 0; i < T / dt; i++) { sa = rk4(deriv, sa, dt); sb = rk4(deriv, sb, dt); A.push(sa); Bt.push(sb); }
      var pa = [], pb = [], split = -1;
      for (i = 0; i < A.length; i += 10) {
        pa.push([i * dt, A[i][1] * 180 / Math.PI]); pb.push([i * dt, Bt[i][1] * 180 / Math.PI]);
        if (split < 0 && Math.abs(A[i][1] - Bt[i][1]) > 0.35) split = i * dt;
      }
      chartBox.innerHTML = "";
      chartBox.appendChild(lineChart({ xMin: 0, xMax: T, xLabel: "Time (s)", yLabel: "θ₂ (degrees)", series: [{ name: "Pendulum A", pts: pa, color: "var(--c1)", width: 1.4 }, { name: "Pendulum B (θ₂ + 0.001 rad)", pts: pb, color: "var(--c2)", width: 1.4, dash: "4 3" }] }));
      info.innerHTML = split >= 0 ? "The two pendulums visibly separate after about <b>" + fmt(split, 1) + " s</b>." : "The two pendulums stay together for the full 20 s: regular motion at these angles.";
    }
    var p = canvasPlot({ xMin: -2.3, xMax: 2.3, yMin: -2.3, yMax: 1.2, noAxes: true, h: 220 });
    cvBox.appendChild(p.wrap);
    var frame = 0;
    function drawFrame() {
      if (!el.isConnected) { cancelAnimationFrame(raf); return; }
      var ctx = p.ctx; p.clear();
      var i = Math.min(frame, A.length - 1);
      [[Bt[i], css("--c2")], [A[i], css("--c1")]].forEach(function (q) {
        var s = q[0], x1 = Math.sin(s[0]), y1 = -Math.cos(s[0]), x2 = x1 + Math.sin(s[1]), y2 = y1 - Math.cos(s[1]);
        ctx.strokeStyle = q[1]; ctx.fillStyle = q[1]; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(p.X(0), p.Y(0)); ctx.lineTo(p.X(x1), p.Y(y1)); ctx.lineTo(p.X(x2), p.Y(y2)); ctx.stroke();
        ctx.beginPath(); ctx.arc(p.X(x1), p.Y(y1), 6, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(p.X(x2), p.Y(y2), 7, 0, 7); ctx.fill();
      });
      ctx.fillStyle = css("--muted"); ctx.beginPath(); ctx.arc(p.X(0), p.Y(0), 4, 0, 7); ctx.fill();
      ctx.font = "11px system-ui"; ctx.fillText("t = " + fmt(i * dt, 1) + " s", 8, 14);
      frame += 4; if (frame >= A.length) frame = 0;
      raf = requestAnimationFrame(drawFrame);
    }
    function restart() { if (raf) cancelAnimationFrame(raf); simulate(); frame = 0; drawFrame(); }
    restart();
  }

  // ---------- fractals ----------
  function fractal(el, o) {
    var mode = o.mode || "koch";
    var box = h("div"), info = h("div", { class: "winfo" }), ctrl = h("div");
    el.appendChild(box); el.appendChild(ctrl); el.appendChild(info);
    if (mode === "koch") {
      var lvl = 3;
      ctrl.appendChild(slider("Iteration level", 0, 6, 1, lvl, function (v) { lvl = v; koch(); }));
      koch();
    } else {
      var npts = 5000, pts = [], cx = 0.5, cy = 0.5;
      var p = canvasPlot({ xMin: 0, xMax: 1, yMin: 0, yMax: 0.9, noAxes: true, h: 300 });
      box.appendChild(p.wrap);
      var b1 = h("button", { class: "btn small" }, "+ 5,000 points"), b2 = h("button", { class: "btn small ghost" }, "Restart");
      b1.onclick = function () { add(5000); }; b2.onclick = function () { p.clear(); npts = 0; add(200); };
      ctrl.appendChild(b1); ctrl.appendChild(b2);
      var V = [[0.02, 0.02], [0.98, 0.02], [0.5, 0.85]];
      var total = 0;
      function add(k) {
        var ctx = p.ctx; ctx.fillStyle = css("--c4");
        for (var i = 0; i < k; i++) { var v = V[Math.floor(Math.random() * 3)]; cx = (cx + v[0]) / 2; cy = (cy + v[1]) / 2; if (i > 10 || total > 10) ctx.fillRect(p.X(cx), p.Y(cy), 1, 1); }
        total = (npts += k);
        info.innerHTML = "<b>" + total.toLocaleString() + "</b> points. Rule: pick one of 3 corners at random, move halfway there, plot. Dimension = log 3 / log 2 ≈ <b>1.585</b>.";
      }
      npts = 0; add(5000);
    }
    function koch() {
      var segs = [[[0, 0], [1, 0]]];
      for (var k = 0; k < lvl; k++) {
        var nx = [];
        segs.forEach(function (s) {
          var a = s[0], b = s[1], dx = (b[0] - a[0]) / 3, dy = (b[1] - a[1]) / 3;
          var p1 = [a[0] + dx, a[1] + dy], p3 = [a[0] + 2 * dx, a[1] + 2 * dy];
          var p2 = [p1[0] + dx * 0.5 - dy * Math.sqrt(3) / 2, p1[1] + dy * 0.5 + dx * Math.sqrt(3) / 2];
          nx.push([a, p1], [p1, p2], [p2, p3], [p3, b]);
        });
        segs = nx;
      }
      var pl = canvasPlot({ xMin: -0.02, xMax: 1.02, yMin: -0.05, yMax: 0.35, noAxes: true, h: 150 });
      var ctx = pl.ctx; ctx.strokeStyle = css("--c1"); ctx.lineWidth = 1.5; ctx.beginPath();
      segs.forEach(function (s, i) { if (i === 0) ctx.moveTo(pl.X(s[0][0]), pl.Y(s[0][1])); ctx.lineTo(pl.X(s[1][0]), pl.Y(s[1][1])); });
      ctx.stroke();
      box.innerHTML = ""; box.appendChild(pl.wrap);
      var cats = [], vals = []; for (var j = 0; j <= 6; j++) { cats.push("n=" + j); vals.push(Math.pow(4 / 3, j)); }
      box.appendChild(barChart({ cats: cats, series: [{ name: "Length (4/3)ⁿ", values: vals, color: "var(--c3)" }], height: 170, legend: true, fmt: function (v) { return fmt(v, 2); } }));
      info.innerHTML = "Level " + lvl + ": " + segs.length.toLocaleString() + " segments, each 1/" + Math.pow(3, lvl) + " long → total length (4/3)^" + lvl + " = <b>" + fmt(Math.pow(4 / 3, lvl), 3) + "</b>. Dimension log 4 / log 3 ≈ <b>1.262</b>.";
    }
  }

  // ---------- Mandelbrot and Julia ----------
  function escapePalette(n, max) {
    if (n >= max) return [0, 0, 0];
    var t = Math.sqrt(n / max);
    return [Math.round(255 * Math.min(1, 1.6 * t)), Math.round(255 * Math.min(1, Math.max(0, 1.8 * t - 0.25))), Math.round(255 * (0.35 + 0.65 * (1 - t)))];
  }
  function renderSet(cv, view, max, julia) {
    var ctx = cv.getContext("2d"), w = cv.width, hh = cv.height, img = ctx.createImageData(w, hh), d = img.data;
    var sc = view.span / w;
    for (var py = 0; py < hh; py++) {
      for (var px = 0; px < w; px++) {
        var cr = view.cx + (px - w / 2) * sc, ci = view.cy - (py - hh / 2) * sc, zr, zi, n = 0;
        if (julia) { zr = cr; zi = ci; cr = julia[0]; ci = julia[1]; } else { zr = 0; zi = 0; }
        while (n < max) { var zr2 = zr * zr, zi2 = zi * zi; if (zr2 + zi2 > 4) break; zi = 2 * zr * zi + ci; zr = zr2 - zi2 + cr; n++; }
        var c = escapePalette(n, max), k = (py * w + px) * 4;
        d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  function mandelbrot(el) {
    var view = { cx: -0.6, cy: 0, span: 3.2 }, max = 150;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cv = h("canvas", { class: "cv tap" }); cv.width = Math.round(360 * dpr); cv.height = Math.round(240 * dpr);
    var info = h("div", { class: "winfo" });
    var row = h("div", { class: "wrow" });
    var bz = h("button", { class: "btn small ghost" }, "Zoom out"), br = h("button", { class: "btn small ghost" }, "Reset"), b3 = h("button", { class: "btn small ghost" }, "Go to period-3 copy (c ≈ −1.75)");
    bz.onclick = function () { view.span *= 3; draw(); }; br.onclick = function () { view = { cx: -0.6, cy: 0, span: 3.2 }; draw(); };
    b3.onclick = function () { view = { cx: -1.7548, cy: 0, span: 0.06 }; draw(); };
    row.appendChild(bz); row.appendChild(br); row.appendChild(b3);
    var si = slider("Max iterations", 50, 1000, 10, max, function (v) { max = v; draw(); });
    el.appendChild(cv); el.appendChild(row); el.appendChild(si); el.appendChild(info);
    cv.addEventListener("click", function (e) {
      var rc = cv.getBoundingClientRect(), fx = (e.clientX - rc.left) / rc.width, fy = (e.clientY - rc.top) / rc.height;
      view.cx += (fx - 0.5) * view.span; view.cy -= (fy - 0.5) * view.span * cv.height / cv.width; view.span /= 4; draw();
    });
    function draw() {
      info.innerHTML = "Rendering…";
      setTimeout(function () {
        renderSet(cv, view, max, null);
        info.innerHTML = "Centre c = " + fmt(view.cx, 6) + (view.cy >= 0 ? " + " : " − ") + fmt(Math.abs(view.cy), 6) + "i, width " + view.span.toExponential(2) + " (zoom ×" + fmt(3.2 / view.span, 0) + "). <b>Tap the image to zoom ×4.</b> Increase iterations when zoomed deep.";
      }, 20);
    }
    draw();
  }
  function julia(el) {
    var presets = [["Basilica  c = −1", -1, 0], ["Douady's rabbit  c = −0.123 + 0.745i", -0.123, 0.745], ["Dendrite  c = i", 0, 1], ["Spirals  c = −0.8 + 0.156i", -0.8, 0.156], ["Dust (c outside M)  c = 0.3 + 0.5i", 0.3, 0.5], ["Siegel disk  c = −0.391 − 0.587i", -0.391, -0.587]];
    var c = [presets[0][1], presets[0][2]], max = 200;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cv = h("canvas", { class: "cv" }); cv.width = Math.round(360 * dpr); cv.height = Math.round(240 * dpr);
    var sel = h("select", { class: "sel" });
    presets.forEach(function (p, i) { sel.appendChild(h("option", { value: i }, p[0])); });
    sel.onchange = function () { var p = presets[+sel.value]; c = [p[1], p[2]]; sr.set(c[0]); sim.set(c[1]); draw(); };
    var sr = slider("Re(c)", -2, 1, 0.001, c[0], function (v) { c[0] = v; draw(); });
    var sim = slider("Im(c)", -1.2, 1.2, 0.001, c[1], function (v) { c[1] = v; draw(); });
    var info = h("div", { class: "winfo" });
    el.appendChild(sel); el.appendChild(cv); el.appendChild(sr); el.appendChild(sim); el.appendChild(info);
    var pending = null;
    function draw() {
      if (pending) clearTimeout(pending);
      pending = setTimeout(function () {
        renderSet(cv, { cx: 0, cy: 0, span: 3.6 }, max, c);
        var zr = 0, zi = 0, n = 0; while (n < 500 && zr * zr + zi * zi <= 4) { var t = zr * zr - zi * zi + c[0]; zi = 2 * zr * zi + c[1]; zr = t; n++; }
        info.innerHTML = "c = " + fmt(c[0], 3) + (c[1] >= 0 ? " + " : " − ") + fmt(Math.abs(c[1]), 3) + "i is " + (n >= 500 ? "<b class='good'>inside</b> the Mandelbrot set → Julia set is connected." : "<b class='bad'>outside</b> the Mandelbrot set → Julia set is disconnected dust.");
      }, 60);
    }
    draw();
  }

  // ---------- Hénon map ----------
  function henon(el) {
    var a = 1.4, b = 0.3;
    var box = h("div"), info = h("div", { class: "winfo" });
    var sa = slider("a", 0.2, 1.45, 0.005, a, function (v) { a = v; draw(); });
    var sb = slider("b", -0.4, 0.4, 0.005, b, function (v) { b = v; draw(); });
    el.appendChild(box); el.appendChild(sa); el.appendChild(sb); el.appendChild(info);
    function draw() {
      var x = 0.1, y = 0.1, pts = [], esc = false;
      for (var i = 0; i < 30000; i++) {
        var xn = 1 - a * x * x + y; y = b * x; x = xn;
        if (!isFinite(x) || Math.abs(x) > 1e4) { esc = true; break; }
        if (i > 100) pts.push([x, y]);
      }
      var pl = canvasPlot({ xMin: -1.5, xMax: 1.5, yMin: -0.45, yMax: 0.45, xLabel: "x", yLabel: "y", h: 280 });
      var ctx = pl.ctx; ctx.fillStyle = css("--c1");
      pts.forEach(function (q) { ctx.fillRect(pl.X(q[0]), pl.Y(q[1]), 1, 1); });
      box.innerHTML = ""; box.appendChild(pl.wrap);
      var uniq = {}; pts.slice(-400).forEach(function (q) { uniq[q[0].toFixed(5) + "," + q[1].toFixed(5)] = 1; });
      var k = Object.keys(uniq).length;
      info.innerHTML = esc ? "<b class='bad'>The orbit escapes to infinity</b> for these parameters." : (k <= 64 ? "Orbit settles on a <b class='good'>period-" + k + " cycle</b>." : "<b>Strange attractor</b>: " + pts.length.toLocaleString() + " points plotted. Area shrinks by |b| = " + fmt(Math.abs(b), 3) + " each step.");
    }
    draw();
  }

  // ---------- chaos vs noise / delay embedding ----------
  function embedding(el, o) {
    var box = h("div", { class: "two" }), info = h("div", { class: "winfo" });
    el.appendChild(box);
    if ((o.mode || "logistic") === "logistic") {
      el.appendChild(info);
      var lg = [], nz = [], x = 0.3;
      for (var i = 0; i < 1500; i++) { x = logistic(4, x); lg.push(x); nz.push(Math.random()); }
      var ts = canvasPlot({ xMin: 0, xMax: 80, yMin: 0, yMax: 1, xLabel: "n", yLabel: "value", h: 170 });
      ts.ctx.lineWidth = 1.2;
      [[lg, css("--c1")], [nz, css("--c2")]].forEach(function (q) { ts.ctx.strokeStyle = q[1]; ts.ctx.beginPath(); for (var i = 0; i <= 80; i++) { if (i) ts.ctx.lineTo(ts.X(i), ts.Y(q[0][i])); else ts.ctx.moveTo(ts.X(i), ts.Y(q[0][i])); } ts.ctx.stroke(); });
      var top = h("div"); top.appendChild(ts.wrap); top.appendChild(h("div", { class: "legend" }, '<span><i style="background:var(--c1)"></i>Chaos (logistic, r = 4)</span><span><i style="background:var(--c2)"></i>Random noise</span>'));
      el.insertBefore(top, box);
      [[lg, "Chaos: return map", "--c1"], [nz, "Noise: return map", "--c2"]].forEach(function (q) {
        var pl = canvasPlot({ xMin: 0, xMax: 1, yMin: 0, yMax: 1, xLabel: "xₙ", yLabel: "xₙ₊₁", w: 220, h: 220 });
        pl.ctx.fillStyle = css(q[2]);
        for (var i = 0; i + 1 < q[0].length; i++) pl.ctx.fillRect(pl.X(q[0][i]) - 1, pl.Y(q[0][i + 1]) - 1, 2, 2);
        var d = h("div"); d.appendChild(h("div", { class: "wtitle small" }, q[1])); d.appendChild(pl.wrap); box.appendChild(d);
      });
      info.innerHTML = "Both time series look random, but the return map exposes the hidden rule: the chaotic data fall exactly on the parabola x<sub>n+1</sub> = 4x<sub>n</sub>(1 − x<sub>n</sub>).";
      return;
    }
    var tau = 15;
    var st = slider("Delay τ (steps of 0.01)", 1, 60, 1, tau, function (v) { tau = v; draw(); });
    el.appendChild(st); el.appendChild(info);
    var f = SYS.lorenz.f(SYS.lorenz.p), s = [1, 1, 1], xs = [];
    for (var k = 0; k < 6000; k++) { s = rk4(f, s, 0.01); if (k > 500) xs.push(s[0]); }
    function draw() {
      box.innerHTML = "";
      var a = canvasPlot({ xMin: 0, xMax: 20, yMin: -22, yMax: 22, xLabel: "t", yLabel: "x(t) (measured)", w: 220, h: 220 });
      a.ctx.strokeStyle = css("--c2"); a.ctx.lineWidth = 1; a.ctx.beginPath();
      for (var i = 0; i < 2000; i++) { if (i) a.ctx.lineTo(a.X(i * 0.01), a.Y(xs[i])); else a.ctx.moveTo(a.X(0), a.Y(xs[0])); } a.ctx.stroke();
      var b = canvasPlot({ xMin: -22, xMax: 22, yMin: -22, yMax: 22, xLabel: "x(t)", yLabel: "x(t − τ)", w: 220, h: 220 });
      b.ctx.strokeStyle = css("--c1"); b.ctx.lineWidth = 0.7; b.ctx.beginPath();
      for (i = tau; i < xs.length; i++) { if (i > tau) b.ctx.lineTo(b.X(xs[i]), b.Y(xs[i - tau])); else b.ctx.moveTo(b.X(xs[i]), b.Y(xs[i - tau])); } b.ctx.stroke();
      [["One measured variable", a], ["Reconstructed attractor", b]].forEach(function (q) { var d = h("div"); d.appendChild(h("div", { class: "wtitle small" }, q[0])); d.appendChild(q[1].wrap); box.appendChild(d); });
      info.innerHTML = "Using only x(t), the plot of x(t) against x(t − τ) recovers the two-winged Lorenz shape. τ = " + fmt(tau * 0.01, 2) + ". Very small τ squashes it onto the diagonal; very large τ tangles it.";
    }
    draw();
  }

  // Where the default numbers of each simulator come from (shown under it).
  var WHY = {
    cobweb: function (o) { return "<b>r</b> is the growth rate of the logistic map; this lesson starts at r = " + (o.r || 2.8) + " so you see the behaviour the lesson discusses. The start <b>x₀ = 0.2</b> is an arbitrary share of the maximum population (20%); any start between 0 and 1 except 0 and 1 gives the same long-run behaviour. <b>40 steps</b> are enough to see where the orbit settles. The “last values” are printed after 1,000 warm-up steps, so they show the long run, not the start."; },
    timeseries: function (o) { return "The lesson's value <b>r = " + (o.r || 2.5) + "</b> was chosen to show the regime discussed in the text. The start <b>x₀ = 0.2</b> means 20% of the maximum population. The behaviour label is found by running 4,000 warm-up steps and then checking whether the values repeat with period 1, 2, 4, …; if they never repeat, the orbit is called chaotic."; },
    bifurcation: function (o) { return "Each column is one value of r. The map is run for <b>400 steps</b> to forget the start (transient), then the next <b>160 values</b> are plotted as dots. The default range " + (o.rMin || 2.5) + " to " + (o.rMax || 4) + " covers " + (o.rMin ? "the period-3 window" : "the whole route from a single fixed point to chaos") + "."; },
    divergence: function () { return "<b>r = 4</b> is the most chaotic logistic map. The two runs start at <b>0.3</b> and 0.3 + 10⁻⁶: a difference of one in a million, like a rounding error in the sixth decimal place. The lower chart shows log₁₀ of the gap, so a straight rising line means exponential growth."; },
    lyapunov: function () { return "<b>r = 3.7</b> is in the chaotic range, so λ is positive. Each λ is computed by running 300 warm-up steps from x = 0.4, then averaging ln|r(1 − 2x)| (the log of the map's slope) over 1,000 steps. Longer averages give smoother curves but the same picture."; },
    lorenz: function (o) {
      if (o.mode === "rossler") return "<b>a = b = 0.2, c = 5.7</b> are the values Otto Rössler used in 1976; they give his classic single-scroll chaotic attractor. Start (1, 1, 0); RK4 step 0.02 for 300 time units.";
      if (o.mode === "chua") return "<b>α = 15.6, β = 28</b> and the diode slopes <b>m₀ = −1.143, m₁ = −0.714</b> are the standard dimensionless values for Chua's double-scroll attractor. Start (0.7, 0, 0); RK4 step 0.01 for 200 time units.";
      if (o.mode === "twin") return "Lorenz's classic values σ = 10, ρ = 28, β = 8/3. The twin forecasts start at x₀ = 1 and x₀ = 1.00001 (a 0.001% difference); the ensemble has 20 members spread within ±0.001 of x₀ = 1. RK4 step 0.01.";
      return "<b>σ = 10, ρ = " + (o.rho || 28) + ", β = 8/3</b>. σ = 10 and β = 8/3 are the values Lorenz used in 1963; ρ = 28 is his chaotic case" + (o.rho ? ", and this lesson uses ρ = " + o.rho + " to show steady convection" : "") + ". The start (1, 1, 1) is arbitrary; RK4 with time step 0.01 for 50 time units.";
    },
    pendulum: function () { return "Both arms are <b>1 m</b> long with equal masses, and gravity is <b>9.81 m/s²</b>. Both start at <b>120°</b> from vertical (a large swing, where chaos appears); the second copy starts θ₂ just 0.001 rad (about 0.06°) higher. The time step 0.004 s with RK4 keeps the energy almost constant over the 20 s shown."; },
    fractal: function (o) { return o.mode === "sierpinski" ? "The three corners are the vertices of a triangle. Each step moves <b>halfway</b> toward a randomly chosen corner; the first few points are skipped so stray points from the start do not show. The dimension log 3 / log 2 ≈ 1.585 comes from 3 copies, each half the size." : "Level 3 is the default because it is the first level where the snowflake detail is clearly visible. Each level replaces every segment with 4 segments one-third as long, so the length grows by 4/3 per level."; },
    mandelbrot: function () { return "The default view is centred at <b>c = −0.6</b> with width <b>3.2</b>, which frames the whole set. A point is coloured by how many iterations it takes to escape beyond |z| = 2 (once past 2, it is guaranteed to escape); <b>150 iterations</b> are enough at this zoom. Zooming in needs more iterations to resolve the edge."; },
    julia: function () { return "The presets are well-known shapes: c = −1 (Basilica), c = −0.123 + 0.745i (Douady's rabbit), c = i (dendrite), c = −0.8 + 0.156i (spirals). The escape radius 2 and 200 iterations work the same way as for the Mandelbrot set."; },
    henon: function () { return "<b>a = 1.4, b = 0.3</b> are the values Michel Hénon used in 1976; they give the famous banana-shaped strange attractor. The start (0.1, 0.1) is arbitrary; the first 100 points are skipped as transient and 30,000 points are plotted. |b| is the area shrink factor per step."; },
    embedding: function (o) { return (o.mode || "logistic") === "logistic" ? "The chaotic series is the logistic map at <b>r = 4</b> from x = 0.3; the noise is a random number between 0 and 1 each step. Both are 1,500 values long, and the top chart shows the first 80." : "x(t) comes from the Lorenz system (σ = 10, ρ = 28, β = 8/3), sampled every 0.01 time units after 500 warm-up steps. The default delay <b>τ = 0.15</b> (15 steps) is a typical choice for the Lorenz system: common rules of thumb, such as the first minimum of the mutual information, give values of roughly 0.1 to 0.2."; }
  };
  function whyBox(html) {
    var d = h("details", { class: "numsrc" });
    d.appendChild(h("summary", null, "ⓘ Where do the default numbers come from?"));
    d.appendChild(h("div", { class: "whybody" }, html));
    return d;
  }

  var REG = { cobweb: cobweb, timeseries: timeseries, bifurcation: bifurcation, divergence: divergence, lyapunov: lyapunov, lorenz: flow,
    pendulum: pendulum, fractal: fractal, mandelbrot: mandelbrot, julia: julia, henon: henon, embedding: embedding };

  return {
    mount: function (name, el, opts) {
      if (name.slice(0, 4) === "adv_" && window.W4) return W4.mount(name.slice(4), el, opts);
      if (name.slice(0, 3) === "nx_" && window.W5) return W5.mount(name.slice(3), el, opts);
      if (!REG[name]) return;
      try {
        REG[name](el, opts || {});
        if (WHY[name]) el.appendChild(whyBox(WHY[name](opts || {})));
      } catch (e) { el.innerHTML = "<p class='bad'>This interactive part could not load: " + e.message + "</p>"; }
    },
    lineChart: lineChart, barChart: barChart, h: h, fmt: fmt
  };
})();
