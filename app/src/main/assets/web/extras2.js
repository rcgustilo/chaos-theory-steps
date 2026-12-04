/* Chaos Theory Steps — plain-language summaries, worked examples and discussion questions (modules 7–13). */

EXTRAS.m7l1 = {
  plain: "A simple pendulum is the classic regular oscillator: its period depends on its length, and it is never chaotic on its own.",
  ex: [{ t: "Pendulum periods", b: R`<p>For small swings, $T = 2\pi\sqrt{L/g}$ with $g = 9.81$ m/s².</p>
<table class="tbl"><tr><th>Length L</th><th>Working</th><th>Period T</th></tr>
<tr><td>0.25 m</td><td>$2\pi\sqrt{0.0255}$</td><td>1.00 s</td></tr>
<tr><td>1 m</td><td>$2\pi\sqrt{0.102}$</td><td>2.01 s</td></tr>
<tr><td>4 m</td><td>$2\pi\sqrt{0.408}$</td><td>4.01 s</td></tr></table>
<p>Four times the length doubles the period. A grandfather clock uses a pendulum of about 1 m so that each swing (half a period) takes one second.</p>` }],
  disc: [
    { q: "Why can a single frictionless pendulum not be chaotic?", a: "Its phase space is two-dimensional (angle and speed), and energy is conserved, so each orbit is a fixed closed curve. Chaos needs more room." },
    { q: "Why does the small-angle formula fail for large swings?", a: "It replaces sin θ by θ, which is accurate only for small angles. For large swings the restoring force is weaker than θ suggests, so the true period is longer." }
  ]
};

EXTRAS.m7l2 = {
  plain: "Adding friction and a periodic push to a pendulum gives it a third dimension (time of the push), and then it can become chaotic.",
  ex: [{ t: "What the driven pendulum does as the push grows", b: R`<p>Typical textbook settings: damping γ = 0.5, natural frequency ω₀ = 1, drive frequency Ω = 2/3.</p>
<table class="tbl"><tr><th>Push strength A</th><th>Behaviour</th></tr>
<tr><td>Small (e.g. 0.5)</td><td>Swings in step with the push</td></tr>
<tr><td>Larger</td><td>Period doubling: every other swing is bigger</td></tr>
<tr><td>Around 1.5</td><td>Chaos: tumbling over the top at irregular times</td></tr></table>
<p>The push adds time as a third variable, which is why chaos becomes possible.</p>` }],
  disc: [
    { q: "Where do driven, damped oscillators appear in real life?", a: "Bridges in wind, buildings in earthquakes, electronic oscillators, ship rolling in waves, the human gait. Engineers must check they stay away from chaotic or resonant regimes." },
    { q: "What does the Duffing oscillator model that a simple spring does not?", a: "A spring whose stiffness changes as it stretches (the cubic term), such as a thin beam or a stiffening suspension. This nonlinearity allows jumps and chaos." }
  ]
};

EXTRAS.m7l3 = {
  plain: "Hang one pendulum from another and the motion becomes chaotic for large swings: two almost identical starts soon look completely different.",
  ex: [{ t: "Two double pendulums started 0.06° apart", b: R`<p>In the simulator both arms start at 120°, and the second copy's lower arm starts 0.001 radians (about 0.06°) higher.</p>
<table class="tbl"><tr><th>Time</th><th>What you see</th></tr>
<tr><td>0–2 s</td><td>The two pendulums move as one</td></tr>
<tr><td>2–5 s</td><td>Small visible differences appear</td></tr>
<tr><td>Later</td><td>One flips over the top while the other swings back: unrelated motions</td></tr></table>
<p>Start both at 10° instead and they stay together much longer: small swings are nearly regular.</p>` }],
  disc: [
    { q: "Why is the double pendulum a popular demonstration of chaos?", a: "It is simple to build, obeys known physics, and its unpredictable flips are easy to see. It shows that chaos is real, not just a property of equations on a computer." },
    { q: "Why are small swings regular but large ones chaotic?", a: "For small swings the equations are nearly linear, and linear systems cannot be chaotic. Large swings make the nonlinear terms important." }
  ]
};

EXTRAS.m7l4 = {
  plain: "A Poincaré section records the system only at regular moments (or when it crosses a surface), turning a tangled curve into a set of dots that are easier to read.",
  ex: [{ t: "Reading Poincaré sections", b: R`<table class="tbl"><tr><th>Dots you see in the section</th><th>Motion</th></tr>
<tr><td>1 dot, always the same</td><td>Period 1: in step with the push</td></tr>
<tr><td>2 dots, alternating</td><td>Period 2</td></tr>
<tr><td>A closed curve filling in slowly</td><td>Quasi-periodic: two unrelated rhythms</td></tr>
<tr><td>A fractal cloud with fine layers</td><td>Chaos (strange attractor)</td></tr></table>
<p>Like a strobe light at a disco, the section freezes the motion once per period so patterns become visible.</p>` }],
  disc: [
    { q: "Why does a Poincaré section turn a flow into a map?", a: "Each dot is determined by the previous one: the state at one flash fixes the state at the next. That rule is a map, often simpler to study than the full flow." },
    { q: "How would you take a Poincaré section in an experiment?", a: "Measure the state (for example angle and speed) once per drive cycle, triggered by the driving signal, and plot the recorded pairs." }
  ]
};

EXTRAS.m8l1 = {
  plain: "A fractal has detail at every scale: zoom in and you keep finding more structure, often smaller copies of the whole.",
  ex: [{ t: "Building the Koch curve", b: R`<table class="tbl"><tr><th>Step</th><th>Segments</th><th>Length of each</th><th>Total length</th></tr>
<tr><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>4</td><td>1/3</td><td>4/3 ≈ 1.33</td></tr>
<tr><td>2</td><td>16</td><td>1/9</td><td>16/9 ≈ 1.78</td></tr>
<tr><td>3</td><td>64</td><td>1/27</td><td>64/27 ≈ 2.37</td></tr>
<tr><td>10</td><td>1,048,576</td><td>1/59,049</td><td>≈ 17.8</td></tr></table>
<p>The curve stays inside a small box, but its length grows without limit.</p>` }],
  disc: [
    { q: "Name three fractal-like shapes in nature.", a: "Coastlines, ferns, broccoli (romanesco), lightning, river networks, blood vessels, clouds. Each shows similar structure at several scales." },
    { q: "How can a curve have infinite length inside a finite box?", a: "Each step adds more, smaller wiggles; the total length is multiplied by 4/3 every time, without limit, while the wiggles stay inside the same region." }
  ]
};

EXTRAS.m8l2 = {
  plain: "Fractal dimension measures how a shape fills space: between a line (1) and a plane (2) for curves like the Koch curve.",
  ex: [{ t: "Dimensions of famous fractals", b: R`<table class="tbl"><tr><th>Shape</th><th>Copies N</th><th>Scale s</th><th>$D = \log N / \log(1/s)$</th></tr>
<tr><td>Cantor set</td><td>2</td><td>1/3</td><td>log 2/log 3 ≈ 0.631</td></tr>
<tr><td>Koch curve</td><td>4</td><td>1/3</td><td>log 4/log 3 ≈ 1.262</td></tr>
<tr><td>Sierpinski triangle</td><td>3</td><td>1/2</td><td>log 3/log 2 ≈ 1.585</td></tr>
<tr><td>Menger sponge</td><td>20</td><td>1/3</td><td>log 20/log 3 ≈ 2.727</td></tr></table>` }],
  disc: [
    { q: "What does a dimension of 1.585 mean intuitively?", a: "The Sierpinski triangle is more than a line (it has area-like spread) but less than a filled triangle (its area is zero). It fills space in between." },
    { q: "Why does an ordinary square have dimension 2 by this formula?", a: "A square is made of 4 copies at scale 1/2, and log 4 / log 2 = 2. The formula agrees with ordinary dimension for ordinary shapes." }
  ]
};

EXTRAS.m8l3 = {
  plain: "Box counting measures dimension for real shapes: cover the shape with boxes, shrink the boxes, and see how fast the count grows.",
  ex: [{ t: "How long is a coastline?", b: R`<p>Measuring with a shorter ruler gives a longer coastline, because more small bays are followed. Box counting turns this into a number:</p>
<table class="tbl"><tr><th>Coastline</th><th>Reported fractal dimension</th></tr>
<tr><td>A straight beach</td><td>1.0</td></tr>
<tr><td>West coast of Britain</td><td>about 1.25</td></tr>
<tr><td>Norway (many fjords)</td><td>about 1.5</td></tr></table>
<p>If box size halves and the count rises by $2^{1.25} \approx 2.4$ times, the dimension is 1.25.</p>` }],
  disc: [
    { q: "Why do engineers measure fractal dimension of surfaces or cracks?", a: "It quantifies roughness and complexity in one number, which relates to friction, wear, strength and how fluids flow over a surface." },
    { q: "Why must you use a range of box sizes rather than just one?", a: "Dimension is the slope of log N against log(1/ε). One box size gives one point, not a slope, and real data are fractal only over a limited range of scales." }
  ]
};

EXTRAS.m8l4 = {
  plain: "Chaos and fractals go together: strange attractors are fractals, and the borders between different outcomes are often fractal too.",
  ex: [{ t: "Why fractal boundaries make prediction harder", b: R`<p>Suppose a ball can end up in basin A or basin B, and the boundary between them has dimension $D_b$ in a plane ($d = 2$). The fraction of uncertain starts shrinks like $\varepsilon^{d - D_b}$.</p>
<table class="tbl"><tr><th>Boundary</th><th>d − D_b</th><th>10× better accuracy cuts uncertainty by</th></tr>
<tr><td>Smooth line (D_b = 1)</td><td>1</td><td>10×</td></tr>
<tr><td>Fractal (D_b = 1.8)</td><td>0.2</td><td>only 1.6×</td></tr></table>` }],
  disc: [
    { q: "Give an example of a system with two possible outcomes and a complicated boundary between them.", a: "A magnetic pendulum over three magnets, a coin toss, a ball rolling down a bumpy hill into one of several valleys. Tiny changes in the start can switch the final outcome." },
    { q: "Why are strange attractors fractals?", a: "Repeated stretching and folding creates layers within layers, so any cross-section looks like a Cantor set." }
  ]
};

EXTRAS.m9l1 = {
  plain: "Repeating z → z² + c on complex numbers either stays bounded or runs off to infinity, depending on c.",
  ex: [{ t: "Three values of c", b: R`<table class="tbl"><tr><th>c</th><th>Orbit of 0</th><th>Bounded?</th></tr>
<tr><td>−1</td><td>0 → −1 → 0 → −1 …</td><td>Yes (period 2)</td></tr>
<tr><td>i</td><td>0 → i → −1 + i → −i → −1 + i → …</td><td>Yes (cycles)</td></tr>
<tr><td>1</td><td>0 → 1 → 2 → 5 → 26 …</td><td>No: passed 2, escapes</td></tr></table>
<p>Check one step: $(-1 + i)^2 + i = (1 - 2i - 1) + i = -i$.</p>` }],
  disc: [
    { q: "Why is |z| > 2 a guarantee of escape?", a: "Once |z| > 2 (and at least |c|), squaring makes |z| grow faster than adding c can pull it back, so it grows without limit." },
    { q: "What is a complex number, in plain words?", a: "A point in a plane: a real part (left–right) and an imaginary part (up–down). Squaring doubles its angle and squares its distance from 0." }
  ]
};

EXTRAS.m9l2 = {
  plain: "The Mandelbrot set is the collection of all c for which the orbit of 0 stays bounded; its edge is infinitely detailed.",
  ex: [{ t: "Is c in the Mandelbrot set?", b: R`<table class="tbl"><tr><th>c</th><th>First iterates</th><th>In the set?</th></tr>
<tr><td>0.25</td><td>0, 0.25, 0.3125, 0.348, … slowly approaching 0.5</td><td>Yes (on the edge: the cusp)</td></tr>
<tr><td>0.26</td><td>creeps up slowly, then passes 2 after a few dozen steps</td><td>No</td></tr>
<tr><td>−1.76</td><td>settles on a 3-cycle</td><td>Yes (period-3 copy)</td></tr>
<tr><td>−2</td><td>0, −2, 2, 2, 2 …</td><td>Yes (the tip)</td></tr></table>
<p>Points just outside the edge take many steps to escape, which is why zooming in needs more iterations.</p>` }],
  disc: [
    { q: "Why do colours outside the Mandelbrot set show bands?", a: "Points are coloured by how many steps they take to escape. Points with the same count form bands that follow the set's edge." },
    { q: "Why are small copies of the whole set found inside it?", a: "Near certain c values the map behaves like a rescaled version of the whole family, so the whole picture repeats at small scale." }
  ]
};

EXTRAS.m9l3 = {
  plain: "For a fixed c, the Julia set is the boundary between starting points that stay bounded and those that escape.",
  ex: [{ t: "Mandelbrot tells you the Julia shape", b: R`<table class="tbl"><tr><th>c</th><th>c in the Mandelbrot set?</th><th>Julia set</th></tr>
<tr><td>0</td><td>Yes</td><td>The unit circle</td></tr>
<tr><td>−1</td><td>Yes</td><td>Connected “Basilica”</td></tr>
<tr><td>−0.123 + 0.745i</td><td>Yes</td><td>Connected “rabbit”</td></tr>
<tr><td>0.4</td><td>No</td><td>Disconnected dust (a Cantor set)</td></tr></table>
<p>Rule: the Julia set is connected exactly when c is in the Mandelbrot set.</p>` }],
  disc: [
    { q: "What is the difference between the Mandelbrot set and a Julia set?", a: "The Mandelbrot set varies c with the start fixed at 0. A Julia set fixes c and varies the starting point." },
    { q: "Why is the Julia set for c = 0 a circle?", a: "Squaring a number with |z| < 1 makes it smaller (toward 0); with |z| > 1 it grows. The boundary is |z| = 1." }
  ]
};

EXTRAS.m9l4 = {
  plain: "The logistic map and z² + c are the same system in disguise, so the logistic bifurcation diagram sits along the real axis of the Mandelbrot set.",
  ex: [{ t: "Translating r into c", b: R`<p>Use $c = r/2 - r^2/4$.</p>
<table class="tbl"><tr><th>r (logistic)</th><th>c (quadratic)</th><th>Where in the Mandelbrot set</th></tr>
<tr><td>2</td><td>1 − 1 = 0</td><td>Centre of the main cardioid</td></tr>
<tr><td>3</td><td>1.5 − 2.25 = −0.75</td><td>Where the cardioid meets the period-2 disc</td></tr>
<tr><td>3.2</td><td>1.6 − 2.56 = −0.96</td><td>Inside the period-2 disc</td></tr>
<tr><td>3.5699</td><td>≈ −1.4012</td><td>The Feigenbaum point: onset of chaos</td></tr>
<tr><td>4</td><td>2 − 4 = −2</td><td>The left tip</td></tr></table>` }],
  disc: [
    { q: "Why is it useful that two different-looking systems are “the same”?", a: "Anything learned about one immediately applies to the other: the logistic bifurcation diagram explains the Mandelbrot set's real axis, and vice versa." },
    { q: "Which part of the Mandelbrot set corresponds to logistic chaos?", a: "The thin “antenna” on the real axis between about −1.401 and −2." }
  ]
};

EXTRAS.m10l1 = {
  plain: "The Hénon map stretches, folds and squeezes the plane each step, producing a strange attractor shaped like a banana with fine layers.",
  ex: [{ t: "First steps of the Hénon map (a = 1.4, b = 0.3)", b: R`<table class="tbl"><tr><th>Step</th><th>x</th><th>y</th><th>Working for x</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td></td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>1 − 1.4 × 0² + 0</td></tr>
<tr><td>2</td><td>−0.4</td><td>0.3</td><td>1 − 1.4 × 1² + 0</td></tr>
<tr><td>3</td><td>1.076</td><td>−0.12</td><td>1 − 1.4 × 0.16 + 0.3</td></tr></table>
<p>Each step multiplies areas by |b| = 0.3, so a blob of starts shrinks onto the thin attractor while stretching along it.</p>` }],
  disc: [
    { q: "Why did Hénon design a 2-D map instead of studying the Lorenz flow directly?", a: "The map imitates a Poincaré section of a Lorenz-like flow but is much faster to compute, so fine fractal structure can be seen with millions of points." },
    { q: "What would happen with b = 0?", a: "y would always be 0, and x would follow a 1-D quadratic map. b controls how much the second dimension matters." }
  ]
};

EXTRAS.m10l2 = {
  plain: "The Rössler system is an even simpler chaotic flow: orbits spiral outward, get lifted and folded back, again and again.",
  ex: [{ t: "One loop of the Rössler attractor", b: R`<table class="tbl"><tr><th>Phase</th><th>What happens</th><th>Which term does it</th></tr>
<tr><td>Spiral</td><td>x and y circle and slowly grow</td><td>$\dot x = -y - z$, $\dot y = x + ay$ with $a = 0.2$</td></tr>
<tr><td>Lift</td><td>When x exceeds c = 5.7, z shoots up</td><td>$\dot z = b + z(x - c)$</td></tr>
<tr><td>Fold</td><td>Large z pulls x back toward the centre</td><td>The $-z$ in $\dot x$</td></tr></table>
<p>This single stretch-and-fold cycle repeats, each time slightly differently.</p>` }],
  disc: [
    { q: "Why did Rössler want a simpler system than Lorenz's?", a: "To find the minimal ingredients of chaos: one nonlinear term turned out to be enough, which makes the mechanism easier to see and analyse." },
    { q: "Where is the stretching and where is the folding in the Rössler attractor?", a: "Stretching happens in the outward spiral; folding when z lifts the orbit and reinserts it near the centre." }
  ]
};

EXTRAS.m10l3 = {
  plain: "The horseshoe map shows the geometric heart of chaos: stretch, fold, put back, repeat. Its orbits can be described by sequences of 0s and 1s.",
  ex: [{ t: "Orbits as coin-flip sequences", b: R`<p>Label the two legs of the horseshoe 0 and 1. A point's future is the list of legs it visits.</p>
<table class="tbl"><tr><th>Sequence</th><th>Orbit</th></tr>
<tr><td>000000…</td><td>A fixed point (always in leg 0)</td></tr>
<tr><td>010101…</td><td>A 2-cycle</td></tr>
<tr><td>001001…</td><td>A 3-cycle</td></tr>
<tr><td>The digits of a random coin-toss record</td><td>A chaotic orbit that never repeats</td></tr></table>
<p>Because every sequence is allowed, there are cycles of every period and orbits as unpredictable as coin tosses.</p>` }],
  disc: [
    { q: "Why is “stretch and fold” the key to chaos?", a: "Stretching separates nearby points (sensitivity); folding keeps everything bounded. Together they mix states thoroughly, like kneading dough." },
    { q: "What does symbolic dynamics let mathematicians prove?", a: "That a system has infinitely many periodic orbits and chaotic orbits, by counting possible symbol sequences, without solving any equations." }
  ]
};

EXTRAS.m10l4 = {
  plain: "If a smooth map of an interval has a cycle of period 3, it has cycles of every period: period three implies chaos.",
  ex: [{ t: "Spotting the period-3 window", b: R`<p>At r = 3.83 the logistic map settles on the 3-cycle 0.156 → 0.505 → 0.957 → 0.156. Check: $3.83 \times 0.957 \times 0.043 \approx 0.158$, close to 0.156 (the small difference comes from rounding).</p>
<table class="tbl"><tr><th>What Li and Yorke's theorem guarantees at this r</th></tr>
<tr><td>Cycles of every period 1, 2, 4, 5, 6, … exist (though unstable)</td></tr>
<tr><td>Uncountably many orbits that never become periodic</td></tr></table>
<p>The stable 3-cycle is what you see; the infinitely many unstable cycles are hidden but present.</p>` }],
  disc: [
    { q: "If all those other cycles exist, why do we only see period 3 at r = 3.83?", a: "They are unstable: any tiny error pushes the orbit away from them. Only the stable 3-cycle attracts orbits, so it is what we observe." },
    { q: "Why was the title “Period three implies chaos” so influential?", a: "It gave chaos its name in mathematics and showed that a simple observable fact (a 3-cycle) forces enormously complicated behaviour." }
  ]
};

EXTRAS.m11l1 = {
  plain: "Chaotic data and random noise can look alike; plotting each value against the next often reveals the hidden rule behind chaos.",
  ex: [{ t: "Return maps for three series", b: R`<table class="tbl"><tr><th>Series</th><th>Time series looks</th><th>Return map $(x_n, x_{n+1})$ looks</th></tr>
<tr><td>Logistic map, r = 4</td><td>Random</td><td>A clean parabola</td></tr>
<tr><td>Coin-toss-like random numbers</td><td>Random</td><td>A cloud filling the square</td></tr>
<tr><td>Logistic data plus a little noise</td><td>Random</td><td>A fuzzy parabola</td></tr></table>
<p>The fuzzy parabola is the common real-world case: structure plus noise.</p>` }],
  disc: [
    { q: "Why does a return map work for the logistic data?", a: "Each value is an exact function of the previous one, so plotting one against the other traces that function." },
    { q: "When might a return map fail to reveal chaos?", a: "When the system has several variables and you measure only one, or when noise is large. Then delay embedding (next lesson) is needed." }
  ]
};

EXTRAS.m11l2 = {
  plain: "From a single measured signal, stacking delayed copies rebuilds a faithful picture of the hidden attractor (Takens' theorem).",
  ex: [{ t: "Building delay vectors by hand", b: R`<p>Measured series: 3, 5, 4, 7, 6, 8, … Take m = 3 and τ = 1.</p>
<table class="tbl"><tr><th>n</th><th>Delay vector $(x_n, x_{n-1}, x_{n-2})$</th></tr>
<tr><td>3</td><td>(4, 5, 3)</td></tr>
<tr><td>4</td><td>(7, 4, 5)</td></tr>
<tr><td>5</td><td>(6, 7, 4)</td></tr>
<tr><td>6</td><td>(8, 6, 7)</td></tr></table>
<p>Each vector is one reconstructed point. Plotted in 3-D, enough of them trace the shape of the attractor.</p>` }],
  disc: [
    { q: "How do you choose the delay τ?", a: "Large enough that the copies carry new information (not almost identical), small enough that they are still related. Rules of thumb: the first zero of the autocorrelation or the first minimum of the mutual information." },
    { q: "Why is Takens' theorem so useful for experimental scientists?", a: "Usually only one quantity can be measured (a voltage, a temperature). Takens shows that one signal is enough to recover the system's geometry and dynamics." }
  ]
};

EXTRAS.m11l3 = {
  plain: "The correlation dimension estimates an attractor's dimension from data by counting how many pairs of points are close together.",
  ex: [{ t: "From correlation sums to a dimension", b: R`<p>Suppose a reconstructed attractor gives:</p>
<table class="tbl"><tr><th>ε</th><th>C(ε) (fraction of close pairs)</th></tr>
<tr><td>0.1</td><td>0.0100</td></tr>
<tr><td>0.01</td><td>0.0001</td></tr></table>
<p>Making ε ten times smaller made C a hundred times smaller, so $D_2 = \log(100)/\log(10) = 2$. For the Lorenz attractor, careful estimates give about 2.05.</p>` }],
  disc: [
    { q: "How does the slope behave for noise as the embedding dimension grows?", a: "It keeps growing with the embedding dimension, because noise fills every dimension. For low-dimensional chaos it levels off at a finite value." },
    { q: "Why are short or noisy data sets dangerous here?", a: "They can make the slope level off falsely, suggesting low-dimensional chaos where there is none. Surrogate-data tests and long records help." }
  ]
};

EXTRAS.m11l4 = {
  plain: "Chaos limits long-term forecasts but allows good short-term ones: look for past situations similar to now and see what happened next.",
  ex: [{ t: "A forecast by analogues", b: R`<p>Today's reconstructed state is closest to three past states. What followed each of them 1 day later:</p>
<table class="tbl"><tr><th>Neighbour</th><th>Value 1 day later</th></tr>
<tr><td>Day 112</td><td>24.1</td></tr>
<tr><td>Day 305</td><td>23.7</td></tr>
<tr><td>Day 418</td><td>24.4</td></tr>
<tr><td><b>Forecast (average)</b></td><td><b>24.07</b></td></tr></table>
<p>Repeating for 2, 3, … days ahead, the error grows roughly exponentially and then levels off: that pattern itself is evidence of chaos.</p>` }],
  disc: [
    { q: "Why can analogue forecasting beat linear statistical methods for chaotic data?", a: "Linear methods assume the future is a weighted sum of past values. Analogues use the actual nonlinear rule hidden in the data, which is much better for short horizons." },
    { q: "What limits the forecast horizon of the analogue method?", a: "The Lyapunov exponent (errors grow exponentially) and the amount of data (with few past states, the nearest neighbours are not very close)." }
  ]
};

EXTRAS.m12l1 = {
  plain: "Chua's circuit is a simple electronic circuit, built from a few common parts, that behaves chaotically: chaos you can see on an oscilloscope.",
  ex: [{ t: "A practical build", b: R`<p>A widely used design (Kennedy, 1992):</p>
<table class="tbl"><tr><th>Part</th><th>Value</th><th>Role</th></tr>
<tr><td>C₁</td><td>10 nF</td><td>Fast capacitor voltage (x)</td></tr>
<tr><td>C₂</td><td>100 nF</td><td>Slow capacitor voltage (y)</td></tr>
<tr><td>L</td><td>18 mH</td><td>Inductor current (z)</td></tr>
<tr><td>R</td><td>about 1.7–2 kΩ (potentiometer)</td><td>The knob that moves the circuit toward chaos</td></tr>
<tr><td>Chua diode</td><td>Two op-amps and six resistors</td><td>The nonlinear resistor h(x)</td></tr></table>
<p>Turning R slowly, an oscilloscope in X–Y mode shows a loop, then period doubling, then the double-scroll attractor.</p>` }],
  disc: [
    { q: "Why is Chua's circuit important for engineers?", a: "It proves chaos happens in real hardware, gives a cheap laboratory for experiments, and is used to study synchronization and chaotic communication." },
    { q: "What does the double scroll look like, and why two scrolls?", a: "Two spiral regions joined together: the orbit circles one, then jumps irregularly to the other. The diode's symmetric characteristic gives two unstable equilibria, one inside each scroll." }
  ]
};

EXTRAS.m12l2 = {
  plain: "Chaos can be controlled with tiny, well-timed nudges, and two chaotic systems can be made to move in step, which allows secure communication.",
  ex: [{ t: "Hiding a message in chaos", b: R`<table class="tbl"><tr><th>Step</th><th>Transmitter</th><th>Receiver</th></tr>
<tr><td>1</td><td>Chaotic signal x = 3.214</td><td>Synchronized copy x_r = 3.214</td></tr>
<tr><td>2</td><td>Adds a tiny message m = 0.010</td><td></td></tr>
<tr><td>3</td><td>Sends s = 3.224</td><td>Receives s = 3.224</td></tr>
<tr><td>4</td><td></td><td>Recovers m = s − x_r = 0.010</td></tr></table>
<p>An eavesdropper without a synchronized copy sees only a chaotic-looking signal.</p>` }],
  disc: [
    { q: "Why does OGY control need only tiny nudges?", a: "A chaotic attractor contains many unstable periodic orbits, and the orbit visits each one sooner or later. A small push, applied when the orbit is already close to the target, is enough to keep it there." },
    { q: "What is a weakness of chaotic masking for security?", a: "Clever attackers can sometimes reconstruct the chaotic system from the transmitted signal. Practical schemes add more layers; chaos alone is not modern-grade encryption." }
  ]
};

EXTRAS.m12l3 = {
  plain: "Chaos appears in populations, markets and society: booms and busts can come from the system's own feedback, not only from outside shocks.",
  ex: [{ t: "The pig (hog) cycle: a cobweb in a market", b: R`<table class="tbl"><tr><th>Season</th><th>Price</th><th>Farmers' reaction</th></tr>
<tr><td>1</td><td>High</td><td>Raise many pigs</td></tr>
<tr><td>2</td><td>Low (too many pigs)</td><td>Raise few pigs</td></tr>
<tr><td>3</td><td>High (shortage)</td><td>Raise many again</td></tr></table>
<p>Because production takes time, farmers respond to last season's price. If they react strongly, the cobweb spirals outward or becomes irregular, like the logistic map. Similar cycles have been seen in onions, rice and other crops.</p>` }],
  disc: [
    { q: "How could a government or cooperative calm such a cycle?", a: "Futures contracts or price guarantees (so farmers plan on expected, not past, prices), buffer stocks, and better market information." },
    { q: "Why must we be careful before calling an economic time series chaotic?", a: "Economic data are short, noisy and full of outside shocks. Tests often cannot distinguish low-dimensional chaos from noise; claims need strong evidence." }
  ]
};

EXTRAS.m12l4 = {
  plain: "A one-page review of the whole course, and ideas for what to do next.",
  ex: [{ t: "A five-step project to try", b: R`<table class="tbl"><tr><th>Step</th><th>What to do</th><th>Module</th></tr>
<tr><td>1</td><td>Pick a time series you care about (temperature, sales, traffic)</td><td>11</td></tr>
<tr><td>2</td><td>Plot its return map and a delay embedding</td><td>11</td></tr>
<tr><td>3</td><td>Estimate the largest Lyapunov exponent</td><td>5</td></tr>
<tr><td>4</td><td>Compare with shuffled (surrogate) data</td><td>11</td></tr>
<tr><td>5</td><td>Write up what is and is not evidence of chaos</td><td>All</td></tr></table>` }],
  disc: [
    { q: "Which idea from the course would you explain first to a friend, and how?", a: "Any idea with a clear everyday example works, for instance the butterfly effect with two orbits starting a millionth apart, or fractals with a coastline measured with smaller and smaller rulers." },
    { q: "What is the most common misunderstanding about chaos, in your view?", a: "Often that chaos means randomness or total disorder. In fact it is deterministic, structured (strange attractors, fractals) and predictable in the short term." }
  ]
};

EXTRAS.x1l1 = {
  plain: "Many rhythms in nature settle onto one fixed loop (a limit cycle), and new rhythms are born when a steady state becomes unstable (a Hopf bifurcation).",
  ex: [{ t: "Amplitude after a Hopf bifurcation", b: R`<p>In the normal form $\dot r = \mu r - r^3$, the amplitude settles at $r^* = \sqrt{\mu}$ for $\mu &gt; 0$.</p>
<table class="tbl"><tr><th>μ (distance past threshold)</th><th>Amplitude r*</th></tr>
<tr><td>−0.1</td><td>0 (oscillation dies out)</td></tr>
<tr><td>0.01</td><td>0.1</td></tr>
<tr><td>0.04</td><td>0.2</td></tr>
<tr><td>0.16</td><td>0.4</td></tr></table>
<p>Four times further past the threshold only doubles the amplitude: newborn oscillations grow gently.</p>` }],
  disc: [
    { q: "Give three real examples of limit cycles.", a: "A heartbeat, breathing, a cricket's chirp, a guitar string driven by a bow, an electronic oscillator, predator–prey population cycles." },
    { q: "Why does the Poincaré–Bendixson theorem matter for chaos?", a: "It proves chaos is impossible in 2-D flows, so any chaotic flow needs at least three variables, like Lorenz's." }
  ]
};

EXTRAS.x1l2 = {
  plain: "Oscillators with slightly different natural rhythms can lock together if they influence each other strongly enough; synchrony appears suddenly past a critical coupling.",
  ex: [{ t: "Reading the order parameter", b: R`<p>Imagine five oscillators as arrows on a circle (angles in degrees):</p>
<table class="tbl"><tr><th>Phases</th><th>Average arrow length r</th><th>Meaning</th></tr>
<tr><td>0, 72, 144, 216, 288</td><td>0</td><td>Spread evenly: no synchrony</td></tr>
<tr><td>0, 10, 20, 30, 40</td><td>about 0.97</td><td>Nearly together</td></tr>
<tr><td>0, 0, 0, 0, 0</td><td>1</td><td>Perfect synchrony</td></tr></table>
<p>For the middle row, $r = \frac15\big|\sum e^{i\theta_j}\big|$ with the angles 0° to 40° gives about 0.97.</p>` }],
  disc: [
    { q: "Why do audiences sometimes fall into rhythmic clapping after a concert?", a: "Each person adjusts their clapping slightly toward the sound around them, like Kuramoto coupling. Once coupling (attention) is strong enough, a synchronized group forms." },
    { q: "Why is synchronization important for power grids?", a: "All generators must turn at the same frequency. If coupling is too weak or a disturbance is too strong, generators fall out of step, which can cause blackouts." }
  ]
};

EXTRAS.x1l3 = {
  plain: "Without friction there are no attractors; regular orbits and chaotic seas coexist, and chaos spreads as the disturbance grows.",
  ex: [{ t: "One step of the standard map", b: R`<p>Start at θ = 1.0, p = 0.5 with K = 0.9.</p>
<table class="tbl"><tr><th>Step</th><th>Working</th><th>Result</th></tr>
<tr><td>New momentum</td><td>0.5 + 0.9 × sin(1.0) = 0.5 + 0.9 × 0.841</td><td>p = 1.257</td></tr>
<tr><td>New angle</td><td>1.0 + 1.257</td><td>θ = 2.257</td></tr></table>
<p>The momentum changes first, then the angle moves by the new momentum. The Jacobian of this step has determinant exactly 1: areas are preserved.</p>` }],
  disc: [
    { q: "Why does the solar system stay stable for so long if planets are a chaotic Hamiltonian system?", a: "The perturbations between planets are small, so by the KAM theorem most orbits stay close to regular. Chaos acts slowly, over millions of years." },
    { q: "Where does Hamiltonian chaos matter in engineering?", a: "Particle accelerators (beams must stay on regular orbits), plasma confinement in fusion reactors, and mixing in fluids." }
  ]
};

EXTRAS.x1l4 = {
  plain: "When many chaotic units are connected in a row, chaos spreads in space and time, creating patches, waves and turbulence-like patterns.",
  ex: [{ t: "One update of a tiny lattice", b: R`<p>Three sites in a ring with r = 3.9 and ε = 0.3. Current values: 0.2, 0.5, 0.9.</p>
<table class="tbl"><tr><th>Site</th><th>f(x) = 3.9x(1 − x)</th><th>New value: 0.7 f(own) + 0.15 [f(left) + f(right)]</th></tr>
<tr><td>1 (0.2)</td><td>0.624</td><td>0.7(0.624) + 0.15(0.351 + 0.975) = 0.636</td></tr>
<tr><td>2 (0.5)</td><td>0.975</td><td>0.7(0.975) + 0.15(0.624 + 0.351) = 0.829</td></tr>
<tr><td>3 (0.9)</td><td>0.351</td><td>0.7(0.351) + 0.15(0.975 + 0.624) = 0.486</td></tr></table>` }],
  disc: [
    { q: "What real phenomena look like spatiotemporal chaos?", a: "Turbulent fluids, flickering flame fronts, cardiac arrhythmias (spiral waves in heart tissue), traffic stop-and-go waves, patterns in chemical reactions." },
    { q: "Why does strong coupling tend to remove the chaos between sites?", a: "Each site is pulled strongly toward its neighbours, so differences between sites shrink: the lattice moves in step, even if each site's motion in time is still chaotic." }
  ]
};
