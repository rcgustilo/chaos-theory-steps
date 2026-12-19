/* Chaos Theory Steps — summaries, worked examples, discussion questions and formula explanations for the
   new Modules 8 (phase portraits and tipping points), 14 (symbols, entropy, mode locking) and
   15 (chaos in engineering and AI). Loaded after formulas_explained.js so it can add to FX. */
var EXTRAS = window.EXTRAS || {};
var EX2 = window.EX2 || {};
window.EX2 = EX2;

/* ---------------- Module 8 ---------------- */
EXTRAS.y1l1 = {
  plain: "Near any resting point, a two-variable system behaves like a linear one, and two numbers (trace and determinant) tell you whether it is a saddle, node, spiral or centre.",
  ex: [{ t: "Classifying four systems", b: R`<table class="tbl"><tr><th>Matrix $A$</th><th>$\tau$</th><th>$\Delta$</th><th>$\tau^2 - 4\Delta$</th><th>Type</th></tr>
<tr><td>$\begin{pmatrix} -3 &amp; 0 \\ 0 &amp; -1 \end{pmatrix}$</td><td>−4</td><td>3</td><td>4</td><td>Stable node (eigenvalues −3, −1)</td></tr>
<tr><td>$\begin{pmatrix} -1 &amp; -4 \\ 4 &amp; -1 \end{pmatrix}$</td><td>−2</td><td>17</td><td>−64</td><td>Stable spiral ($-1 \pm 4i$)</td></tr>
<tr><td>$\begin{pmatrix} 0 &amp; 1 \\ -9 &amp; 0 \end{pmatrix}$</td><td>0</td><td>9</td><td>−36</td><td>Centre ($\pm 3i$)</td></tr>
<tr><td>$\begin{pmatrix} 2 &amp; 3 \\ 1 &amp; 0 \end{pmatrix}$</td><td>2</td><td>−3</td><td>16</td><td>Saddle (3 and −1)</td></tr></table>
<p>Only two numbers are needed for the type. The eigenvectors then give the directions of the straight-line orbits.</p>` }],
  disc: [
    { q: "Give an example of a physical system that behaves like a stable spiral and one that behaves like a saddle.", a: "Stable spiral: a car's suspension after a bump, a ringing RLC circuit. Saddle: a pencil balanced on its tip, an inverted pendulum, a ball on a mountain pass." },
    { q: "Why do engineers often want a stable node rather than a stable spiral?", a: "A spiral overshoots and rings before settling; a node approaches without overshoot. For example, a door closer or a positioning servo should not swing past its target." }
  ]
};
EX2.y1l1 = { t: "Solving a node exactly", b: R`<p>$\dot x = -2x$, $\dot y = -x - y$. Matrix $\begin{pmatrix} -2 &amp; 0 \\ -1 &amp; -1 \end{pmatrix}$: $\tau = -3$, $\Delta = 2$, eigenvalues −2 and −1.</p>
<ul><li>For $\lambda = -1$: $(A + I)\mathbf v = 0$ gives $-v_x = 0$, so $\mathbf v_1 = (0, 1)$.</li>
<li>For $\lambda = -2$: $(A + 2I)\mathbf v = 0$ gives $-v_x + v_y = 0$, so $\mathbf v_2 = (1, 1)$.</li></ul>
<p>Solution: $\mathbf x(t) = c_1 e^{-t}(0, 1) + c_2 e^{-2t}(1, 1)$. From $(1, 0)$: $c_2 = 1$ and $c_1 = -1$, so $x(t) = e^{-2t}$, $y(t) = e^{-2t} - e^{-t}$. At $t = 1$: $x = 0.135$, $y = 0.135 - 0.368 = -0.233$. The fast direction $(1, 1)$ dies first, so orbits arrive along the slow direction $(0, 1)$: they come in tangent to the $y$-axis.</p>` };

EXTRAS.y1l2 = {
  plain: "Draw the curves where each variable stops changing; their crossings are the resting points, and predator–prey systems circle around theirs.",
  ex: [{ t: "One cycle of fish and sharks", b: R`<p>With $\alpha = 1$, $\beta = 0.5$, $\delta = 0.2$, $\gamma = 0.6$ (equilibrium (3, 2)), start at 4 prey and 2 predators.</p>
<ul><li>At (4, 2): $\dot x = 4 - 0.5 \times 4 \times 2 = 0$ and $\dot y = 0.2 \times 4 \times 2 - 0.6 \times 2 = 0.4$. Predators grow.</li>
<li>Later, at (3, 3): $\dot x = 3 - 4.5 = -1.5$ (prey falling), $\dot y = 1.8 - 1.8 = 0$ (predators at their peak).</li>
<li>At (2, 2): $\dot x = 2 - 2 = 0$ (prey at their lowest), $\dot y = 0.8 - 1.2 = -0.4$ (predators falling).</li>
<li>At (3, 1.3): $\dot x = 3 - 1.95 = 1.05$ (prey recovering), $\dot y = 0.78 - 0.78 = 0$ (predators at their lowest).</li></ul>
<p>The orbit goes anticlockwise around (3, 2) in the (prey, predator) plane, with predator peaks lagging prey peaks by about a quarter cycle (about 2 time units of the 8.1-unit period).</p>` }],
  disc: [
    { q: "Why might a fisheries manager care whether a predator–prey system is a centre, a stable spiral or a limit cycle?", a: "A centre means the size of the swings depends on history and any disturbance changes them; a spiral means swings fade; a limit cycle means swings persist at a fixed size. Each calls for a different harvesting strategy." },
    { q: "Name a predator–prey or similar feedback pair in business or society.", a: "Examples: buyers and sellers in a market, a product and its competitors, demand and inventory in a supply chain, an epidemic and public caution." }
  ]
};
EX2.y1l2 = { t: "Volterra's wartime puzzle", b: R`<p>Fishing removes both prey and predators at rate $\varepsilon$. The equations become $\dot x = (\alpha - \varepsilon)x - \beta xy$ and $\dot y = \delta xy - (\gamma + \varepsilon)y$. The new equilibrium is</p>
<p>$$x^* = \frac{\gamma + \varepsilon}{\delta}, \qquad y^* = \frac{\alpha - \varepsilon}{\beta}$$</p>
<p>With $\alpha = 1$, $\beta = 0.5$, $\delta = 0.2$, $\gamma = 0.6$ and $\varepsilon = 0.2$: $x^* = 4$, $y^* = 1.6$. Without fishing ($\varepsilon = 0$): $x^* = 3$, $y^* = 2$.</p>
<p>So stopping fishing <b>raises</b> the average number of predators (from 1.6 to 2) and <b>lowers</b> the prey (from 4 to 3). That is exactly what the Adriatic fish markets showed during World War I, when fishing almost stopped: the share of sharks went up.</p>` };

EXTRAS.y1l3 = {
  plain: "In a flat two-variable flow, orbits cannot cross, so they can only settle to a point or a loop; chaos needs more room.",
  ex: [{ t: "Proving a cycle exists", b: R`<p>$\dot x = x - y - x(x^2 + y^2)$, $\dot y = x + y - y(x^2 + y^2)$. In polar coordinates this is $\dot r = r - r^3$, $\dot\theta = 1$.</p>
<ul><li>On the circle $r = 0.5$: $\dot r = 0.5 - 0.125 = 0.375 &gt; 0$. Orbits cross outward.</li>
<li>On $r = 1.5$: $\dot r = 1.5 - 3.375 = -1.875 &lt; 0$. Orbits cross inward.</li>
<li>The only equilibrium is the origin, outside the ring.</li></ul>
<p>By Poincaré–Bendixson there is a closed orbit in the ring $0.5 \le r \le 1.5$. Here it is the unit circle, traversed once every $2\pi$ time units.</p>` }],
  disc: [
    { q: "Why can a map like the logistic map be chaotic in one dimension, when flows cannot be chaotic even in two?", a: "Maps jump, so orbits can pass over each other; flows move continuously and orbits can never cross, which in 1D or 2D leaves no room for stretching and folding." },
    { q: "If a measured system with only two variables looks chaotic, what might be going on?", a: "There may be hidden variables, periodic forcing, time delays, noise, or the data may be sampled (making it a map). The Poincaré–Bendixson theorem says a true 2D autonomous flow cannot be chaotic." }
  ]
};
EX2.y1l3 = { t: "Ruling out oscillations in a chemical reactor model", b: R`<p>A simple reactor model is $\dot x = 1 - x - xy^2$, $\dot y = xy^2 - 2y$. Compute the divergence:</p>
<p>$$\frac{\partial \dot x}{\partial x} + \frac{\partial \dot y}{\partial y} = (-1 - y^2) + (2xy - 2)$$</p>
<p>This can change sign, so Bendixson's test is inconclusive. Try multiplying the vector field by a weight $B(x, y) = 1/y$ (Dulac's extension): the new divergence is $\frac{\partial}{\partial x}\frac{1 - x - xy^2}{y} + \frac{\partial}{\partial y}(xy - 2) = \frac{-1 - y^2}{y} + x$. In the region $y &gt; 0$ and $x &lt; 1/y + y$ it is negative, so no closed orbit lies entirely there. Choosing a clever weight is often the key step in such proofs.</p>` };

EXTRAS.y1l4 = {
  plain: "A slowly changing condition can push a system past a point where it suddenly jumps to a different state, and getting back requires going much further back than where the jump happened.",
  ex: [{ t: "Following the hysteresis loop", b: R`<p>For $\dot x = r + x - x^3$, sweep $r$ slowly:</p>
<table class="tbl"><tr><th>Step</th><th>$r$</th><th>State</th></tr>
<tr><td>Start</td><td>−0.5</td><td>Lower branch, $x \approx -1.19$</td></tr>
<tr><td>Increase</td><td>0</td><td>Still lower, $x = -1$</td></tr>
<tr><td>Increase</td><td>0.385</td><td>Lower branch ends at $x = -0.577$: <b>jump up</b></td></tr>
<tr><td>Jump</td><td>0.385</td><td>Upper branch, $x \approx 1.155$</td></tr>
<tr><td>Decrease</td><td>0</td><td>Still upper, $x = 1$</td></tr>
<tr><td>Decrease</td><td>−0.385</td><td>Upper branch ends at $x = 0.577$: <b>jump down</b></td></tr></table>
<p>At $r = 0$, the state is −1 on the way up and +1 on the way down: the same condition, two different states, depending on history.</p>` }],
  disc: [
    { q: "Name a tipping point in your field or community. What is the slowly changing condition, and what is the sudden change?", a: "Examples: rising load on a power grid leading to voltage collapse; growing fishing pressure leading to stock collapse; declining student engagement leading to dropout; rising costs leading a business to close." },
    { q: "Why can early warning signals fail?", a: "Noise can hide the slowing down; a large shock can push the system over before the fold is reached; and some transitions (for example, sudden external events) are not folds at all." }
  ]
};
EX2.y1l4 = { t: "Measuring slowing down from data", b: R`<p>A sensor samples a system every second. Fitting each record as $x_{n+1} - \bar x = \phi(x_n - \bar x) + \text{noise}$ gives the lag-1 autocorrelation $\phi$, and the recovery rate is $k = -\ln\phi$ per second.</p>
<table class="tbl"><tr><th>Month</th><th>$\phi$</th><th>$k = -\ln\phi$</th><th>Recovery time $1/k$</th></tr>
<tr><td>1</td><td>0.30</td><td>1.20</td><td>0.8 s</td></tr>
<tr><td>2</td><td>0.50</td><td>0.69</td><td>1.4 s</td></tr>
<tr><td>3</td><td>0.75</td><td>0.29</td><td>3.5 s</td></tr>
<tr><td>4</td><td>0.90</td><td>0.11</td><td>9.5 s</td></tr></table>
<p>The recovery time has grown more than tenfold. If the system's variance also rises (for white noise of fixed strength, variance is proportional to $1/(1 - \phi^2)$: from 1.10 to 2.29 to 5.26 here), a fold may be approaching. This is the warning sign; it says nothing about the exact date of the tipping.</p>` };

/* ---------------- Module 14 ---------------- */
EXTRAS.y2l1 = {
  plain: "Describe a chaotic orbit by which half it visits at each step; every possible left–right sequence happens, so chaos is as rich as coin tossing.",
  ex: [{ t: "Finding a 3-cycle from its itinerary", b: R`<p>Look for the tent-map cycle with itinerary LRR repeating. Let the points be $a$ (L), $b$ (R), $c$ (R):</p>
<ul><li>$b = 2a$ (left branch), $c = 2(1 - b)$, $a = 2(1 - c)$.</li>
<li>Substitute: $c = 2 - 4a$, so $a = 2(1 - 2 + 4a) = -2 + 8a$, giving $a = 2/7$.</li>
<li>Then $b = 4/7$ and $c = 2(1 - 4/7) = 6/7$.</li></ul>
<p>Check: $2/7 \to 4/7 \to 6/7 \to 2(1/7) = 2/7$ ✓. Symbols: $2/7 &lt; 0.5$ (L), $4/7 &gt; 0.5$ (R), $6/7$ (R). Any repeating itinerary can be solved this way.</p>` }],
  disc: [
    { q: "Why does a computer simulation of the tent map with ordinary floating-point numbers quickly reach 0 and stay there?", a: "Doubling a binary number shifts its bits left. A floating-point number has about 53 bits, so after about 53 steps all bits have been shifted out and the value becomes exactly 0. This is a striking example of finite precision destroying chaos." },
    { q: "How is the L/R itinerary like a digital code of the starting point?", a: "Each symbol halves the interval of possible starting points, so n symbols carry n bits of information about the start, like binary digits." }
  ]
};
EX2.y2l1 = { t: "Counting cycles of each period", b: R`<p>The tent map has $2^n$ points with $T^n(x) = x$. To count cycles of <b>exact</b> period $n$, subtract points of shorter periods that divide $n$:</p>
<table class="tbl"><tr><th>$n$</th><th>$2^n$</th><th>Points of exact period $n$</th><th>Number of $n$-cycles</th></tr>
<tr><td>1</td><td>2</td><td>2 (0 and 2/3)</td><td>2</td></tr>
<tr><td>2</td><td>4</td><td>$4 - 2 = 2$</td><td>1 (2/5, 4/5)</td></tr>
<tr><td>3</td><td>8</td><td>$8 - 2 = 6$</td><td>2 (2/7, 4/7, 6/7 and 2/9, 4/9, 8/9)</td></tr>
<tr><td>4</td><td>16</td><td>$16 - 4 = 12$</td><td>3</td></tr>
<tr><td>5</td><td>32</td><td>$32 - 2 = 30$</td><td>6</td></tr></table>
<p>The number of cycles grows roughly like $2^n/n$: exponentially. The growth rate, $\ln 2$ per step, is the map's topological entropy.</p>` };

EXTRAS.y2l2 = {
  plain: "You cannot say where a chaotic orbit will be, but you can say how often it visits each region, and long-run averages follow from that.",
  ex: [{ t: "Time average versus space average", b: R`<p>Estimate the average of $x^2$ for the logistic map at $r = 4$.</p>
<ul><li><b>Space average:</b> $\int_0^1 x^2 \rho(x)\,dx$ with $\rho(x) = \frac{1}{\pi\sqrt{x(1-x)}}$. Substituting $x = \sin^2\phi$ gives $\frac{2}{\pi}\int_0^{\pi/2}\sin^4\phi\,d\phi = \frac{2}{\pi} \times \frac{3\pi}{16} = \frac38 = 0.375$.</li>
<li><b>Time average:</b> iterate from almost any start and average $x_n^2$ over a million steps: about 0.375.</li></ul>
<p>The two agree, as ergodicity promises. (For a uniform density the answer would be $\frac13$; the U-shape puts more weight near 1.)</p>` }],
  disc: [
    { q: "Explain in your own words why climate can be projected even though weather cannot be predicted beyond two weeks.", a: "Weather is the exact path on the attractor, which chaos makes unpredictable. Climate is the statistics of the attractor (averages, variability), which are stable and depend on conditions like greenhouse gases, so they can be projected." },
    { q: "Why does the logistic map at r = 4 spend more time near 0 and 1?", a: "Points near x = 1/2 are mapped close to 1, where the map is flat at the top, bunching them together; and values near 1 are mapped near 0. The slow passage through these regions piles up the density at the ends." }
  ]
};
EX2.y2l2 = { t: "The tent map's flat density", b: R`<p>For the tent map, each small interval of width $w$ has two pre-images (one on each side), each of width $w/2$. If the density is flat ($\rho = 1$), the probability of landing in the interval is $\frac{w}{2} + \frac{w}{2} = w$: the same as before. So the flat density is invariant.</p>
<p>Check with an orbit: 10,000 steps of the tent map (in exact arithmetic, or with a little noise to avoid finite-precision collapse) put close to 1,000 points in each tenth of [0, 1]. Using the conjugacy $x = \sin^2(\pi y/2)$, a flat density in $y$ becomes the U-shaped density in $x$: $\rho(x) = \frac{dy}{dx} = \frac{1}{\pi\sqrt{x(1-x)}}$.</p>` };

EXTRAS.y2l3 = {
  plain: "A chaotic system keeps revealing new details of its starting point, so it produces information at a steady rate equal to its positive Lyapunov exponents.",
  ex: [{ t: "Bits per step and the prediction horizon", b: R`<p>The logistic map at $r = 4$ produces $h = 1$ bit per step. A double-precision number holds about 53 bits.</p>
<p>So after about 53 steps, every bit of the initial value has been "used up" and the computed orbit no longer follows the true orbit from that start. This matches the Lyapunov view: an error of $2^{-53} \approx 10^{-16}$ doubles each step and reaches order 1 after 53 steps.</p>
<p>For the Lorenz system, $h \approx 1.31$ bits per time unit: a state known to 30 bits (about 9 decimal digits) can be followed for about $30/1.31 \approx 23$ time units.</p>` }],
  disc: [
    { q: "Why is permutation entropy robust to noise and amplitude changes?", a: "It only uses the order of values in each window, not their sizes, so scaling the signal or adding small noise rarely changes the patterns." },
    { q: "Where could permutation entropy be useful in your own field?", a: "Examples: monitoring machine vibration for faults, detecting changes in network traffic, comparing the complexity of student performance series, or analysing tourism arrivals for regime changes." }
  ]
};
EX2.y2l3 = { t: "Shannon entropy of a biased tent-like source", b: R`<p>A skewed tent map sends the left part $[0, a)$ and the right part $[a, 1]$ each onto the whole interval. It visits the left part with probability $a$ in the long run. Its entropy equals the Shannon entropy of the L/R symbols:</p>
<p>$$h = -a\log_2 a - (1 - a)\log_2(1 - a)$$</p>
<table class="tbl"><tr><th>$a$</th><th>$h$ (bits per step)</th><th>Lyapunov exponent $-a\ln a - (1-a)\ln(1-a)$ (nats)</th></tr>
<tr><td>0.5</td><td>1.000</td><td>0.693</td></tr>
<tr><td>0.3</td><td>0.881</td><td>0.611</td></tr>
<tr><td>0.1</td><td>0.469</td><td>0.325</td></tr></table>
<p>In each row, $h$ in bits times $\ln 2$ equals $\lambda$ in nats: Pesin's formula holds exactly. The more lopsided the map, the less information each step produces.</p>` };

EXTRAS.y2l4 = {
  plain: "When one rhythm pushes another, they tend to lock into a simple ratio like 1:1 or 1:2 over a whole range of frequencies, and the stronger the push, the wider the range.",
  ex: [{ t: "Is this oscillator locked?", b: R`<p>Circle map with $K = 0.5$ and $\Omega = 0.05$. The 0/1 tongue requires $|\Omega| \le \frac{K}{2\pi} = 0.0796$. Since $0.05 &lt; 0.0796$, the oscillator locks: a fixed point exists where $\sin(2\pi\theta^*) = \frac{2\pi \times 0.05}{0.5} = 0.628$, so $\theta^* = \frac{\arcsin 0.628}{2\pi} \approx 0.108$.</p>
<p>Check its stability: the slope is $1 - K\cos(2\pi\theta^*) = 1 - 0.5 \times 0.778 = 0.611 &lt; 1$. Stable: the phase settles at 0.108 cycles after each pulse, and the winding number is 0. With $\Omega = 0.1$, outside the tongue, the phase slips and $W &gt; 0$.</p>` }],
  disc: [
    { q: "Why does a phase-locked loop have a limited lock range?", a: "The loop can only correct a limited frequency difference, like the coupling K in the circle map. Outside the Arnold tongue, the phase slips continually." },
    { q: "Give an example of mode locking in everyday life.", a: "Clapping audiences falling into rhythm, walking in step with someone, fireflies, pendulum clocks on one wall, or a child on a swing pushed once every second swing." }
  ]
};
EX2.y2l4 = { t: "Iterating the circle map by hand", b: R`<p>$K = 0.9$, $\Omega = 0.5$, start $\theta_0 = 0.1$. Keep the integer part to count turns.</p>
<table class="tbl"><tr><th>$n$</th><th>$\theta_n$</th><th>Correction $-\frac{K}{2\pi}\sin 2\pi\theta_n$</th><th>$\theta_{n+1}$</th></tr>
<tr><td>0</td><td>0.100</td><td>$-0.143 \times 0.588 = -0.084$</td><td>0.516</td></tr>
<tr><td>1</td><td>0.516</td><td>$-0.143 \times (-0.100) = +0.014$</td><td>1.030</td></tr>
<tr><td>2</td><td>1.030</td><td>$-0.143 \times 0.187 = -0.027$</td><td>1.503</td></tr>
<tr><td>3</td><td>1.503</td><td>$-0.143 \times (-0.019) = +0.003$</td><td>2.006</td></tr></table>
<p>The phase advances about 0.5 per step and approaches the pattern 0, 0.5, 1, 1.5, 2, …: locked at $W = 1/2$ (one cycle every two pulses).</p>` };

/* ---------------- Module 15 ---------------- */
EXTRAS.y3l1 = {
  plain: "A switching power converter is really a map from one clock period to the next; if the current falls faster than it rises, small errors grow and the converter can oscillate or become chaotic.",
  ex: [{ t: "Is this buck converter stable?", b: R`<p>A buck converter from 12 V to 3.3 V with $L = 10$ µH under peak current-mode control. On-slope $m_1 = (V_{in} - V_{out})/L = 8.7/10 = 0.87$ A/µs; off-slope $m_2 = V_{out}/L = 0.33$ A/µs.</p>
<p>Ratio $m_2/m_1 = 0.38 &lt; 1$: stable without compensation (duty cycle $D = 3.3/12 = 0.275 &lt; 0.5$).</p>
<p>Now run it from 5 V to 3.3 V: $m_1 = 0.17$ A/µs, $m_2 = 0.33$ A/µs, ratio 1.94: unstable ($D = 0.66$). Slope compensation must exceed $(0.33 - 0.17)/2 = 0.08$ A/µs. The same controller can be stable at one input voltage and chaotic at another.</p>` }],
  disc: [
    { q: "How might an engineer notice subharmonic instability in a real converter?", a: "Alternating long and short switching pulses on an oscilloscope, a ripple at half the switching frequency, audible noise, or extra heating." },
    { q: "Why are piecewise-smooth systems common in engineering?", a: "Anything with switches, relays, impacts, friction that sticks and slips, or saturation is piecewise smooth: power electronics, digital control, gears, brakes and walking robots." }
  ]
};
EX2.y3l1 = { t: "Iterating the converter map", b: R`<p>Use $i_{n+1} = 1.7 - 1.4\,i_n$ (from the lesson) starting at $i_0 = 0.72$ A, close to $i^* = 0.708$ A.</p>
<table class="tbl"><tr><th>$n$</th><th>$i_n$ (A)</th><th>Error from 0.708</th></tr>
<tr><td>0</td><td>0.720</td><td>+0.012</td></tr>
<tr><td>1</td><td>0.692</td><td>−0.016</td></tr>
<tr><td>2</td><td>0.731</td><td>+0.023</td></tr>
<tr><td>3</td><td>0.677</td><td>−0.031</td></tr>
<tr><td>4</td><td>0.752</td><td>+0.044</td></tr></table>
<p>The error flips sign and grows by 1.4 each period. In a real converter it stops growing when the current hits a limit (for example, the switch staying on all period, a border in the map), leaving a period-2 or chaotic pattern. With compensation (slope −0.41) the same start gives errors +0.012, −0.005, +0.002, …: settled within a few periods.</p>` };

EXTRAS.y3l2 = {
  plain: "Chaotic signals can carry data; the most practical scheme sends a chaotic reference and then a copy or inverted copy of it, so the receiver just compares the two.",
  ex: [{ t: "Why more chips per bit help, up to a point", b: R`<p>In DCSK with $N$ chips per bit, the useful part of $z$ grows like $N$ (signal energy), while noise terms grow like $\sqrt N$ (signal × noise) and $\sqrt N$ (noise × noise).</p>
<ul><li>With $N = 4$ and strong noise, a single unlucky noise sample can flip the sign of $z$.</li>
<li>With $N = 64$, the sum averages over many samples and the sign is far more reliable.</li></ul>
<p>But for a fixed energy per bit, larger $N$ spreads that energy thinner, so each noise × noise product contributes relatively more. Simulations show a best $N$ for each signal-to-noise ratio, typically tens of chips. The lab lets you try this.</p>` }],
  disc: [
    { q: "What does DCSK give up in exchange for not needing synchronization?", a: "Half of the energy and time per bit goes into the reference, and noise appears in both halves, so it needs more signal power than an ideal coherent system for the same error rate." },
    { q: "Why is Kerckhoffs's principle important for chaos-based security schemes?", a: "A system should remain secure even if the attacker knows the algorithm; only the key should be secret. Many chaos schemes rely on the attacker not knowing the equations, which is weak." }
  ]
};
EX2.y3l2 = { t: "Recovering a masked message", b: R`<p>A transmitter's chaotic signal at four instants is $x = (3.20, -1.75, 0.48, 2.91)$. The message is $m = (0.05, 0.05, -0.05, 0.05)$ (bits 1, 1, 0, 1 as ±0.05). The channel carries $s = x + m = (3.25, -1.70, 0.43, 2.96)$.</p>
<p>A perfectly synchronized receiver has $x_r = x$, so $\hat m = s - x_r = (0.05, 0.05, -0.05, 0.05)$ ✓.</p>
<p>Now add channel noise of ±0.1: $s = (3.31, -1.62, 0.38, 2.88)$, giving $\hat m = (0.11, 0.13, -0.10, -0.03)$. The last bit is now wrong. Because the message must be much smaller than the chaos to keep synchronization, even modest noise destroys it: masking's main practical weakness.</p>` };

EXTRAS.y3l3 = {
  plain: "Real chaotic circuits and lasers can make truly random bits by amplifying physical noise, but chaotic formulas on a computer are only pseudo-random and have hidden traps.",
  ex: [{ t: "Fixing the distribution", b: R`<p>Three logistic values at $r = 4$: 0.0225, 0.5376, 0.9943. As "uniform random numbers" they cluster at the ends. Apply $u = \frac{2}{\pi}\arcsin\sqrt x$:</p>
<table class="tbl"><tr><th>$x$</th><th>$\sqrt x$</th><th>$u$</th></tr>
<tr><td>0.0225</td><td>0.150</td><td>0.096</td></tr>
<tr><td>0.5376</td><td>0.733</td><td>0.524</td></tr>
<tr><td>0.9943</td><td>0.997</td><td>0.952</td></tr></table>
<p>Taken in order 0.5376 → 0.9943 → 0.0225 (three consecutive logistic steps), the transformed values 0.524 → 0.952 → 0.096 follow the tent map exactly: $2(1 - 0.524) = 0.952$ and $2(1 - 0.952) = 0.096$. Over a long run, the $u$ values fill [0, 1] evenly.</p>` }],
  disc: [
    { q: "Why should a scientist not use a homemade chaotic map as the random number generator for a large simulation?", a: "Its period and statistical quality are not guaranteed; finite precision can create short cycles or bias, which can quietly ruin the results. Tested generators are safer." },
    { q: "What is the difference between a true random number generator and a pseudo-random one?", a: "A true RNG gets its unpredictability from a physical process; a pseudo-random one computes numbers from a seed by a fixed rule, so anyone with the seed and rule can reproduce them." }
  ]
};
EX2.y3l3 = { t: "A short cycle at low precision", b: R`<p>Iterate $x \mapsto 4x(1 - x)$ from 0.3, keeping 2 decimal places each step:</p>
<p>0.30 → 0.84 → 0.54 → 0.99 → 0.04 → 0.15 → 0.51 → 1.00 → 0.00 → 0.00 → …</p>
<p>Check one step: $4 \times 0.54 \times 0.46 = 0.9936$, rounded to 0.99. After 7 steps the orbit hits exactly 1.00; at step 8 it reaches 0 and stays there forever. With 2 decimals there are only 101 possible values, so collapse comes fast. Real computers have about $10^{16}$ values in [0, 1], so cycles are much longer, but they still exist, and their length cannot be predicted in advance.</p>` };

EXTRAS.y3l4 = {
  plain: "Feed measured data into a big random network, train only its output layer to predict the next value, then let it run on its own predictions to forecast.",
  ex: [{ t: "Ridge regression in one dimension", b: R`<p>Suppose the reservoir had just one unit, with states $r = (0.2, 0.5, 0.9)$ and targets $y = (0.3, 0.8, 1.4)$. The ridge solution for a single weight is $w = \frac{\sum r_t y_t}{\sum r_t^2 + \beta}$.</p>
<ul><li>$\sum r_t y_t = 0.06 + 0.40 + 1.26 = 1.72$.</li>
<li>$\sum r_t^2 = 0.04 + 0.25 + 0.81 = 1.10$.</li></ul>
<p>With $\beta = 0$: $w = 1.72/1.10 = 1.564$. With $\beta = 0.1$: $w = 1.72/1.20 = 1.433$. The penalty pulls the weight toward 0, trading a little accuracy on the training data for more stable behaviour when the network runs on its own predictions. With $N$ units, the same idea uses matrices.</p>` }],
  disc: [
    { q: "Why is it useful to measure forecast skill in Lyapunov times rather than seconds or days?", a: "It makes results comparable across systems: a forecast of 5 Lyapunov times is equally impressive for weather or for a circuit, because it tells how many e-foldings of error growth the model survived." },
    { q: "How could reservoir computing help with a time series from your own research?", a: "For example, short-term forecasting of tourist arrivals or power demand, detecting changes in machine vibration, or testing whether a series has learnable deterministic structure." }
  ]
};
EX2.y3l4 = { t: "From valid time to Lyapunov times", b: R`<p>A reservoir trained on Lorenz data stays within an error of 5 units of the true $x(t)$ for 6.3 time units after the forecast starts.</p>
<p>Lyapunov time: $t_L = 1/0.906 = 1.10$. Valid time in Lyapunov units: $6.3/1.10 \approx 5.7$ Lyapunov times.</p>
<p>Compare: a persistence forecast ("tomorrow equals today") fails within about 0.3 time units (0.3 Lyapunov times), and the method of analogues with a few thousand points typically manages 1–3 Lyapunov times. If the initial state were measured 10 times more precisely, a perfect model would gain only $\ln 10 \approx 2.3$ Lyapunov times.</p>` };

/* ---------------- formula explanations ---------------- */
(function () {
  var add = {
    "Eigenvalues of a 2×2 system": { m: "The two growth rates of a linear system, found from its trace and determinant.", s: "$\\tau = a + d$ the trace; $\\Delta = ad - bc$ the determinant; $\\lambda$ the eigenvalues.", e: "$\\tau = 2$, $\\Delta = -3$: $\\lambda = (2 \\pm 4)/2 = 3$ and $-1$ (a saddle)." },
    "General linear solution": { m: "Any solution is a mix of motions along the two eigen-directions, each growing or shrinking at its own rate.", s: "$\\mathbf v_1, \\mathbf v_2$ eigenvectors; $\\lambda_1, \\lambda_2$ eigenvalues; $c_1, c_2$ set by the starting point.", e: "Eigenvalues −2, −1 with $\\mathbf v = (1,1), (0,1)$: the $(1,1)$ part dies first." },
    "Lotka–Volterra model": { m: "Prey grow and are eaten; predators grow by eating and die without food.", s: "$x$ prey; $y$ predators; $\\alpha$ prey growth; $\\beta$ predation rate; $\\delta$ conversion to predators; $\\gamma$ predator death rate.", e: "$\\alpha = 1$, $\\beta = 0.5$, $\\delta = 0.2$, $\\gamma = 0.6$ give cycles around (3, 2)." },
    "Predator–prey equilibrium": { m: "The populations at which both stop changing.", s: "$x^* = \\gamma/\\delta$ prey; $y^* = \\alpha/\\beta$ predators.", e: "$\\gamma/\\delta = 0.6/0.2 = 3$, $\\alpha/\\beta = 1/0.5 = 2$." },
    "Bendixson–Dulac test": { m: "If the flow always shrinks (or always expands) areas in a region without holes, no orbit there can close on itself.", s: "$\\nabla\\cdot\\mathbf f$ the divergence; $f, g$ the rates of $x$ and $y$.", e: "$\\dot x = y$, $\\dot y = -x - y + x^2$: divergence −1 everywhere, so no cycles." },
    "Trapping-region example": { m: "A ring where orbits enter but cannot leave, with no equilibrium inside, must contain a cycle.", s: "$r$ distance from the origin; $\\theta$ angle.", e: "On $r = 0.5$ orbits move out, on $r = 2$ they move in: the cycle is $r = 1$." },
    "Fold (cusp) model": { m: "The simplest model with two stable states and sudden jumps between them.", s: "$x$ the state; $r$ the slowly changing condition.", e: "$r = 0$: stable states at $x = \\pm 1$, unstable at 0." },
    "Fold points": { m: "The values of the condition where one stable state disappears and the system must jump.", s: "$r_c$ the critical condition.", e: "$2/(3\\sqrt3) = 2/5.196 \\approx 0.385$." },
    "Critical slowing down": { m: "Near a tipping point, the system takes longer and longer to recover from small disturbances.", s: "$f'(x^*)$ the slope of the rate at the equilibrium; its size is the recovery rate.", e: "Slope −2 gives recovery time 0.5; slope −0.19 gives 5.3." },
    "Tent map": { m: "Stretch the interval to double length and fold it back: the simplest chaotic map.", s: "$x$ between 0 and 1; left half doubled, right half doubled and flipped.", e: "$T(0.3) = 0.6$; $T(0.8) = 0.4$." },
    "Tent–logistic conjugacy": { m: "A change of variable that turns the tent map into the logistic map at $r = 4$.", s: "$y$ the tent-map variable; $x$ the logistic variable.", e: "$y = 0.5$ gives $x = \\sin^2(\\pi/4) = 0.5$." },
    "Number of periodic points": { m: "The tent map has $2^n$ points that return after $n$ steps.", s: "$T^n$ means $T$ applied $n$ times.", e: "$n = 2$: four points, 0, 2/3, 2/5, 4/5." },
    "Logistic invariant density (r = 4)": { m: "How often the chaotic logistic orbit visits each value, in the long run.", s: "$\\rho(x)$ the density; its area over an interval is the share of time spent there.", e: "Share of time with $x &lt; 0.1$: about 20%." },
    "Ergodic theorem": { m: "For an ergodic system, the long-run average along almost any orbit equals the average weighted by the invariant density.", s: "$g$ any quantity; $N$ number of steps; $\\rho$ the invariant density.", e: "The average of $x$ at $r = 4$ is $\\int x\\rho\\,dx = 0.5$." },
    "Shannon entropy": { m: "The average information (surprise) per symbol, in bits.", s: "$p_i$ the probability of symbol $i$; $\\log_2$ log base 2.", e: "Fair coin: 1 bit. Probabilities 0.9/0.1: 0.47 bits." },
    "Pesin's formula": { m: "The rate a chaotic system creates information equals the sum of its positive Lyapunov exponents.", s: "$h_{KS}$ the Kolmogorov–Sinai entropy; $\\lambda_i$ Lyapunov exponents.", e: "Lorenz: $h = 0.906$ nats ≈ 1.31 bits per time unit." },
    "Normalized permutation entropy": { m: "The entropy of order patterns in windows of $m$ values, divided by its maximum so it lies between 0 and 1.", s: "$\\pi$ an order pattern; $p(\\pi)$ its frequency; $m!$ the number of possible patterns.", e: "Patterns 0.4, 0.4, 0.2 with $m = 3$: $1.52/2.585 \\approx 0.59$." },
    "Circle map": { m: "The phase of an oscillator at each pulse of a periodic drive.", s: "$\\theta$ the phase in cycles; $\\Omega$ the frequency ratio; $K$ the coupling.", e: "$K = 0$: $\\theta$ advances by exactly $\\Omega$ each pulse." },
    "Winding number": { m: "The average number of oscillator cycles per drive pulse.", s: "$\\theta_n$ counted without removing whole turns; $n$ number of pulses.", e: "$W = 1/2$: one cycle every two pulses." },
    "Width of the 0/1 tongue": { m: "The range of frequency mismatch over which the oscillator locks 1:1 to the drive.", s: "$\\Omega$ the mismatch; $K$ the coupling.", e: "$K = 0.5$: locks if $|\\Omega| \\le 0.08$." },
    "Current-mode converter map": { m: "The inductor current at one clock tick as a function of the current at the previous tick.", s: "$I_{\\text{ref}}$ the current limit; $m_1, m_2$ the rising and falling slopes; $T$ the clock period.", e: "$m_2/m_1 = 1.4$: the slope −1.4 makes the steady state unstable." },
    "Slope compensation condition": { m: "The minimum artificial ramp that makes peak current-mode control stable at any duty cycle.", s: "$m_c$ the compensation slope; $m_1, m_2$ the inductor current slopes.", e: "$m_1 = 0.05$, $m_2 = 0.07$ A/µs: need $m_c &gt; 0.01$ A/µs." },
    "Chaotic masking": { m: "Hide a small message in a large chaotic signal; a synchronized receiver subtracts the chaos.", s: "$x$ the chaotic carrier; $m$ the message; $s$ the transmitted signal; $x_r$ the receiver's copy.", e: "$s = 3.25$, $x_r = 3.20$: $\\hat m = 0.05$." },
    "DCSK correlator": { m: "Multiply the reference half and the data half of a bit sample by sample and add; the sign gives the bit.", s: "$r_k$ received samples; $N$ chips per half; $\\hat b$ the decided bit.", e: "$z = -1.75 &lt; 0$: bit 0." },
    "Arcsine (uniformizing) transform": { m: "Turns logistic-map values (crowded near 0 and 1) into evenly spread values.", s: "$x$ the logistic value; $u$ the transformed value between 0 and 1.", e: "$x = 0.5376$: $u = \\frac{2}{\\pi}\\arcsin(0.733) \\approx 0.524$." },
    "Bit extraction": { m: "Turn each chaotic value into a bit by checking which half of the interval it is in.", s: "$x_n$ the value at step $n$; $b_n$ the bit.", e: "$x = 0.84$ gives 1; $x = 0.02$ gives 0." },
    "Reservoir update": { m: "The reservoir's new state mixes its old state and the input through fixed random weights and a squashing function.", s: "$\\mathbf r$ the reservoir state; $W$ internal weights; $W_{in}$ input weights; $\\mathbf u$ the input.", e: "Each unit's state stays between −1 and 1 because of $\\tanh$." },
    "Ridge-regression readout": { m: "The best linear output weights, with a small penalty that keeps them from becoming too large.", s: "$R$ reservoir states; $Y$ targets; $\\beta$ the penalty; $I$ the identity matrix.", e: "One unit: $w = 1.72/(1.10 + \\beta)$." },
    "Lyapunov time": { m: "The time for errors to grow by a factor $e \\approx 2.7$; the natural unit for chaotic forecasts.", s: "$\\lambda_1$ the largest Lyapunov exponent.", e: "Lorenz: $1/0.906 \\approx 1.1$ time units." }
  };
  if (window.FX) { for (var k in add) FX[k] = add[k]; }
})();
