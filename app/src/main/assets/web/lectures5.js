/* Chaos Theory Steps — full lectures, part 5 (Mandelbrot and Julia sets; strange attractors and maps). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m9l1 = R`
<h3>Numbers as points in a plane</h3>
<p>A <b>complex number</b> $z = a + bi$ has a real part $a$ and an imaginary part $b$, where $i^2 = -1$. We draw it as the point $(a, b)$ in a plane: real part across, imaginary part up. Its size, or <b>modulus</b>, is its distance from the origin: $|z| = \sqrt{a^2 + b^2}$.</p>
<p>Arithmetic works as usual, remembering $i^2 = -1$. For example $(1 + 2i)^2 = 1 + 4i + 4i^2 = 1 + 4i - 4 = -3 + 4i$.</p>

<h3>The quadratic map</h3>
<p>Choose a fixed complex number $c$ and iterate</p>
<p>$$z_{n+1} = z_n^2 + c, \qquad z_0 = 0$$</p>
<p>This is the complex cousin of the logistic map. For each $c$, one of two things happens: the orbit stays <b>bounded</b> forever, or it <b>escapes</b> to infinity.</p>

<h3>Worked examples</h3>
<table class="tbl"><tr><th>$c$</th><th>Orbit of 0</th><th>Result</th></tr>
<tr><td>0</td><td>0, 0, 0, …</td><td>Bounded (fixed point)</td></tr>
<tr><td>−1</td><td>0, −1, 0, −1, …</td><td>Bounded (2-cycle)</td></tr>
<tr><td>1</td><td>0, 1, 2, 5, 26, 677, …</td><td>Escapes</td></tr>
<tr><td>−0.5</td><td>0, −0.5, −0.25, −0.4375, −0.309, −0.405, …</td><td>Bounded (settles near −0.366)</td></tr>
<tr><td>$i$</td><td>0, $i$, $-1 + i$, $-i$, $-1 + i$, $-i$, …</td><td>Bounded (eventually a 2-cycle)</td></tr>
<tr><td>0.3</td><td>0, 0.3, 0.39, 0.452, 0.504, …, 1.04, 1.38, 2.19</td><td>Escapes (slowly)</td></tr></table>
<p><b>Working the $c = i$ case:</b> $z_1 = 0^2 + i = i$. $z_2 = i^2 + i = -1 + i$. $z_3 = (-1 + i)^2 + i = (1 - 2i + i^2) + i = (1 - 2i - 1) + i = -i$. $z_4 = (-i)^2 + i = -1 + i$. From here it alternates between $-1 + i$ and $-i$.</p>

<h3>The escape rule</h3>
<p>A very useful fact: once $|z_n| &gt; 2$, the orbit is certain to escape. (If $|z| &gt; 2$ and $|z| \ge |c|$, then $|z^2 + c| \ge |z|^2 - |c| &gt; |z|$, and the size keeps growing faster and faster.) So a computer does not need to iterate forever: it iterates until $|z_n| &gt; 2$ (escaped) or until a maximum number of steps (probably bounded).</p>
<p>$$|z_n| &gt; 2 \ \Rightarrow\ z_n \to \infty$$</p>

<h3>What squaring does geometrically</h3>
<p>Write $z$ by its size $r$ and angle $\phi$: $z = re^{i\phi}$. Then</p>
<p>$$z^2 = r^2 e^{2i\phi}$$</p>
<p>Squaring <b>squares the size and doubles the angle</b>. Points inside the unit circle shrink toward 0, points outside fly away, and every point rotates. Adding $c$ then shifts everything. The doubling of angles is the same doubling that made the logistic map chaotic at $r = 4$ (Module 3).</p>
<p><b>Example.</b> $z = 1.5e^{i \cdot 30°}$ squares to $2.25e^{i \cdot 60°}$: further out and turned.</p>
<p class="key">Iterating $z \mapsto z^2 + c$ sorts every complex number $c$ into two groups: those for which the orbit of 0 stays bounded, and those for which it escapes. The bounded group is the Mandelbrot set (next lesson).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Complex numbers are points in a plane; $|z|$ is the distance from 0.</li>
<li>Quadratic map: $z_{n+1} = z_n^2 + c$, starting from $z_0 = 0$.</li>
<li>If $|z_n| &gt; 2$ the orbit escapes to infinity.</li>
<li>Squaring squares the size and doubles the angle.</li></ul></div>`;

LECTURES.m9l2 = R`
<h3>The most famous picture in mathematics</h3>
<p>The <b>Mandelbrot set</b> $M$ is the set of all complex numbers $c$ for which the orbit of 0 under $z \mapsto z^2 + c$ stays bounded:</p>
<p>$$M = \{c \in \mathbb{C} : |z_n| \le 2 \text{ for all } n, \ z_0 = 0, \ z_{n+1} = z_n^2 + c\}$$</p>
<p>Benoît Mandelbrot made the first computer pictures of it in 1980 at IBM. Today you can draw it on a phone.</p>

<h3>How the picture is made</h3>
<ol><li>Each pixel stands for one value of $c$ (its position in the plane).</li>
<li>Iterate from $z_0 = 0$ up to a maximum, say 200 steps.</li>
<li>If $|z_n|$ never exceeds 2, colour the pixel black: $c$ is (probably) in $M$.</li>
<li>Otherwise colour it by the <b>escape time</b>: the step $n$ at which $|z_n|$ first passed 2.</li></ol>
<p><b>Testing points on the real line:</b></p>
<table class="tbl"><tr><th>$c$</th><th>Orbit</th><th>In $M$?</th></tr>
<tr><td>0.25</td><td>Creeps up toward 0.5 and stops</td><td>Yes (the rightmost point of $M$)</td></tr>
<tr><td>0.3</td><td>0.3, 0.39, …, passes 2 at step 12</td><td>No (escape time 12)</td></tr>
<tr><td>−1.2</td><td>Alternates near −1.17 and 0.17</td><td>Yes</td></tr>
<tr><td>−1.8</td><td>Wanders irregularly between −1.8 and 1.44</td><td>Yes (chaotic orbit, but bounded)</td></tr>
<tr><td>−2</td><td>0, −2, 2, 2, 2, …</td><td>Yes (the leftmost point)</td></tr>
<tr><td>−2.1</td><td>Passes 2 at step 1</td><td>No</td></tr></table>
<p>So along the real line, $M$ runs from −2 to 0.25.</p>

<h3>The anatomy of $M$</h3>
<ul><li><b>Main cardioid</b> (the big heart shape): values of $c$ for which the map has a stable fixed point. Its boundary is traced by $c = \frac{e^{it}}{2} - \frac{e^{2it}}{4}$ as the angle $t$ goes from 0 to $2\pi$. At $t = 0$: $c = \frac12 - \frac14 = 0.25$, the cusp. At $t = \pi$: $c = -\frac12 - \frac14 = -0.75$.</li>
<li><b>Period-2 disc</b>: a circle of radius $\frac14$ centred at −1, where the map has a stable 2-cycle.</li>
<li><b>Bulbs</b>: smaller discs around the cardioid, each with its own period. Count the "antennae" on top of a bulb and you get its period.</li>
<li><b>Mini-Mandelbrots</b>: tiny copies of the whole set, scattered along the filaments, for example near $c = -1.75$.</li></ul>

<h3>Infinite detail</h3>
<p>Tap the picture to zoom. However far you go, new spirals, seahorse tails and miniature copies appear. Mitsuhiro Shishikura proved (1998) that the boundary of $M$ has fractal dimension exactly 2, as wiggly as a curve can possibly be. The area of $M$ is finite, about 1.506, but its boundary is infinitely long.</p>
<p>And yet $M$ is connected: it is one piece, with every apparent island linked to the main body by thin filaments (Douady and Hubbard, 1982).</p>
<p class="key">One line of arithmetic, $z^2 + c$, repeated, produces a shape of infinite complexity. The Mandelbrot set is a map of all possible behaviours of the quadratic family: fixed points, cycles of every period, and chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$M$ = all $c$ for which the orbit of 0 under $z^2 + c$ stays bounded.</li>
<li>Pixels outside are coloured by escape time.</li>
<li>Main cardioid: stable fixed points. Disc at −1: stable 2-cycles. Bulbs: other periods.</li>
<li>Its boundary has dimension 2 and contains infinitely many mini-copies.</li></ul></div>`;

LECTURES.m9l3 = R`
<h3>Changing the question</h3>
<p>For the Mandelbrot set, we fixed the start $z_0 = 0$ and varied $c$. Now do the opposite: <b>fix $c$</b> and ask which starting points $z_0$ stay bounded. The set of bounded starting points is the <b>filled Julia set</b> $K_c$, and its boundary is the <b>Julia set</b> $J_c$:</p>
<p>$$K_c = \{z_0 : |z_n| \not\to \infty\}, \qquad J_c = \partial K_c$$</p>
<p>The symbol $\partial$ means "boundary of". Gaston Julia and Pierre Fatou studied these sets around 1918, long before computers could draw them.</p>

<h3>The simplest case</h3>
<p>For $c = 0$, the map is $z \mapsto z^2$. A starting point with $|z_0| &lt; 1$ shrinks to 0; with $|z_0| &gt; 1$ it escapes; with $|z_0| = 1$ it stays on the unit circle, with its angle doubling each step (chaotic, like the doubling map). So $K_0$ is the unit disc and $J_0$ is the unit circle: a smooth curve, not yet a fractal. For any other $c$, the Julia set becomes fractal.</p>

<h3>The Mandelbrot set is a catalogue of Julia sets</h3>
<table class="tbl"><tr><th>Where $c$ is</th><th>Julia set</th></tr>
<tr><td>Inside $M$</td><td>Connected: one piece</td></tr>
<tr><td>Outside $M$</td><td>Cantor dust: infinitely many separate points</td></tr>
<tr><td>On the boundary of $M$</td><td>Often thin, branching dendrites</td></tr></table>
<p>This is the deep reason the Mandelbrot set matters: by checking one orbit (of 0), you learn the shape of a whole Julia set.</p>

<h3>Famous Julia sets</h3>
<table class="tbl"><tr><th>$c$</th><th>Name</th><th>Behaviour inside</th></tr>
<tr><td>−1</td><td>Basilica</td><td>Points settle on the 2-cycle 0, −1</td></tr>
<tr><td>$-0.123 + 0.745i$</td><td>Douady's rabbit</td><td>Points settle on a 3-cycle (three "ears" at each junction)</td></tr>
<tr><td>$i$</td><td>Dendrite</td><td>No interior; a branching tree</td></tr>
<tr><td>$-0.8 + 0.156i$</td><td>Spirals</td><td>Near the edge of $M$</td></tr>
<tr><td>0.3</td><td>Cantor dust</td><td>$c$ is outside $M$</td></tr></table>
<p><b>Checking the rabbit.</b> Iterate 0 with $c = -0.123 + 0.745i$: $z_1 = -0.123 + 0.745i$ ($|z| = 0.755$); $z_2 \approx -0.663 + 0.562i$ ($|z| = 0.869$); $z_3 \approx 0.001 + 0.000i$, almost back to 0. So 0 lies (almost exactly) on a 3-cycle, and $c$ is in the period-3 bulb of $M$. The rabbit's three ears reflect this period.</p>

<h3>Chaos on the Julia set</h3>
<p>On $J_c$ itself, the dynamics are chaotic: nearby points separate exponentially, periodic points are dense (every small piece of $J_c$ contains a periodic point), and an orbit can come arbitrarily close to any point of $J_c$. Inside $K_c$, the motion is tame; outside, everything escapes; the chaos lives exactly on the boundary between them.</p>
<p class="tip">Computers draw Julia sets the same way as the Mandelbrot set, with each pixel now standing for a starting point $z_0$. Use the explorer below to compare $c$ values inside and outside $M$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Fix $c$, vary $z_0$: the bounded starts form the filled Julia set $K_c$; its boundary is $J_c$.</li>
<li>$c$ inside $M$: connected Julia set. $c$ outside $M$: Cantor dust.</li>
<li>The dynamics on $J_c$ are chaotic, with dense periodic points.</li>
<li>The Mandelbrot set is a catalogue of all Julia sets.</li></ul></div>`;

LECTURES.m9l4 = R`
<h3>Two famous systems are one</h3>
<p>The logistic map $x \mapsto rx(1 - x)$ (Module 3) and the quadratic map $z \mapsto z^2 + c$ look different, but they are the same system written in different coordinates. Substitute</p>
<p>$$z = r\left(\tfrac12 - x\right), \qquad c = \frac{r}{2} - \frac{r^2}{4}$$</p>
<p><b>Checking it.</b> Start from $z_{n+1} = z_n^2 + c$ and replace each $z$ using $z = r(\frac12 - x)$:</p>
<ul><li>Left side: $r(\frac12 - x_{n+1})$.</li>
<li>Right side: $r^2(\frac12 - x_n)^2 + \frac{r}{2} - \frac{r^2}{4} = r^2(\frac14 - x_n + x_n^2) + \frac r2 - \frac{r^2}{4} = -r^2 x_n + r^2 x_n^2 + \frac r2$.</li>
<li>Divide both sides by $r$: $\frac12 - x_{n+1} = -r x_n + r x_n^2 + \frac12$, so $x_{n+1} = r x_n - r x_n^2 = r x_n(1 - x_n)$. ✓</li></ul>
<p>Every orbit of one system corresponds to an orbit of the other. So every feature of the logistic map must appear somewhere in the Mandelbrot set, on the real axis.</p>

<h3>The dictionary</h3>
<table class="tbl"><tr><th>Logistic $r$</th><th>$c = \frac r2 - \frac{r^2}{4}$</th><th>Feature of $M$</th></tr>
<tr><td>1</td><td>$0.5 - 0.25 = 0.25$</td><td>Cusp of the main cardioid</td></tr>
<tr><td>2</td><td>$1 - 1 = 0$</td><td>Centre of the cardioid (superstable fixed point)</td></tr>
<tr><td>3</td><td>$1.5 - 2.25 = -0.75$</td><td>Junction of the cardioid and the period-2 disc</td></tr>
<tr><td>$1 + \sqrt6 \approx 3.449$</td><td>−1.25</td><td>Junction of the period-2 and period-4 discs</td></tr>
<tr><td>3.5699</td><td>−1.401</td><td>Feigenbaum point: end of the doubling cascade</td></tr>
<tr><td>$1 + \sqrt8 \approx 3.828$</td><td>−1.75</td><td>The period-3 mini-Mandelbrot</td></tr>
<tr><td>4</td><td>$2 - 4 = -2$</td><td>Tip of the needle (leftmost point of $M$)</td></tr></table>
<p>As $r$ goes from 1 to 4, $c$ moves left along the real axis from 0.25 to −2. The logistic map's bifurcation diagram is the <b>real-axis slice</b> of the Mandelbrot set.</p>

<h3>What this explains</h3>
<ul><li><b>The cardioid and the disc:</b> $r$ from 1 to 3 (stable fixed point) maps to $c$ from 0.25 to −0.75, the real stretch of the main cardioid; $r$ from 3 to 3.449 (period 2) maps to −0.75 to −1.25, the real diameter of the disc centred at −1.</li>
<li><b>Feigenbaum scaling:</b> the bulbs along the real axis shrink by $\delta \approx 4.669$, just as the doubling gaps do.</li>
<li><b>Windows as mini-Mandelbrots:</b> each periodic window of the logistic map is the real slice through a small copy of $M$. The period-3 window is the copy at $c = -1.75$.</li>
<li><b>Chaos at $r = 4$:</b> $c = -2$ is the very tip of $M$; there the Julia set is the line segment from −2 to 2, and the dynamics on it are the doubling map in disguise.</li></ul>
<p>Zoom into the Mandelbrot explorer near $c = -1.75$ to find the period-3 mini-copy.</p>
<p class="key">The logistic map and the Mandelbrot set are one object seen two ways: the bifurcation diagram is the real line through $M$, and $M$ shows what the logistic family looks like when $r$ is allowed to be complex.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$z = r(\frac12 - x)$ and $c = \frac r2 - \frac{r^2}{4}$ turn the logistic map into $z^2 + c$.</li>
<li>$r = 1 \to c = 0.25$; $r = 3 \to -0.75$; $r = 4 \to -2$.</li>
<li>The logistic bifurcation diagram is the real-axis slice of $M$.</li>
<li>Periodic windows are slices through mini-Mandelbrots.</li></ul></div>`;

LECTURES.m10l1 = R`
<h3>A strange attractor you can compute by hand</h3>
<p>The Lorenz attractor needs differential equations. In 1976 the French astronomer Michel Hénon wanted something simpler that still had a strange attractor. He designed a two-dimensional map that mimics a Poincaré section of the Lorenz flow:</p>
<p>$$x_{n+1} = 1 - a x_n^2 + y_n, \qquad y_{n+1} = b\,x_n$$</p>
<p>With the classic values $a = 1.4$ and $b = 0.3$, orbits settle onto a curved, layered strange attractor.</p>
<ul><li>$1 - a x_n^2$ is a hump (like the logistic map): it stretches and folds.</li>
<li>$y_n$ and $y_{n+1} = b x_n$ carry memory of the previous step and squeeze the picture vertically.</li></ul>

<h3>First steps</h3>
<p>Start at $(0, 0)$:</p>
<table class="tbl"><tr><th>$n$</th><th>$x_n$</th><th>$y_n$</th><th>Working for the next $x$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>$1 - 0 + 0 = 1$</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>$1 - 1.4 \times 1 + 0 = -0.4$</td></tr>
<tr><td>2</td><td>−0.4</td><td>0.3</td><td>$1 - 1.4 \times 0.16 + 0.3 = 1.076$</td></tr>
<tr><td>3</td><td>1.076</td><td>−0.12</td><td>$1 - 1.4 \times 1.158 - 0.12 = -0.741$</td></tr>
<tr><td>4</td><td>−0.741</td><td>0.323</td><td>$1 - 1.4 \times 0.549 + 0.323 = 0.554$</td></tr></table>
<p>After a few dozen steps, the points lie on the attractor and never leave it.</p>

<h3>Shrinking areas</h3>
<p>How much does one step change areas? The Jacobian matrix of the map is</p>
<p>$$J = \begin{pmatrix} -2ax &amp; 1 \\ b &amp; 0 \end{pmatrix}, \qquad \det J = (-2ax)(0) - (1)(b) = -b$$</p>
<p>The determinant is the same everywhere: every step multiplies areas by $|b| = 0.3$. After 10 steps, a patch keeps $0.3^{10} \approx 6 \times 10^{-6}$ of its area. So the attractor has zero area, even though it is more than a curve.</p>

<h3>Layers within layers</h3>
<p>From a distance the attractor looks like a few curved arcs. Zoom in on one arc and it splits into several parallel arcs; zoom again and each of those splits again. Across the layers, the structure is like a Cantor set. The fractal dimension is about 1.26.</p>
<p>The Lyapunov exponents are $\lambda_1 \approx 0.42$ (stretching along the arcs) and $\lambda_2 \approx -1.62$ (squeezing across them). Their sum must equal the log of the area factor:</p>
<p>$$\lambda_1 + \lambda_2 = \ln|b| = \ln 0.3 \approx -1.20$$</p>
<p>Check: $0.42 - 1.62 = -1.20$ ✓. And the Kaplan–Yorke dimension is $1 + \frac{0.42}{1.62} \approx 1.26$ (Module 5).</p>

<h3>Changing the parameters</h3>
<table class="tbl"><tr><th>$a$ (with $b = 0.3$)</th><th>Behaviour</th></tr>
<tr><td>0.2</td><td>A stable fixed point</td></tr>
<tr><td>0.9</td><td>A period-2 or period-4 cycle</td></tr>
<tr><td>1.06</td><td>Period doubling cascade nearly complete</td></tr>
<tr><td>1.4</td><td>Chaos: the classic strange attractor</td></tr>
<tr><td>1.5</td><td>Orbits escape to infinity</td></tr></table>
<p>Change $a$ and $b$ in the explorer below and watch the attractor appear, break into pieces or fly away.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Hénon map: $x_{n+1} = 1 - ax_n^2 + y_n$, $y_{n+1} = bx_n$; classic $a = 1.4$, $b = 0.3$.</li>
<li>Every step multiplies areas by $|\det J| = |b| = 0.3$.</li>
<li>The attractor has Cantor-like layers and dimension about 1.26.</li>
<li>$\lambda_1 + \lambda_2 = \ln|b|$: $0.42 - 1.62 = -1.20$.</li></ul></div>`;

LECTURES.m10l2 = R`
<h3>An even simpler chaotic flow</h3>
<p>The Lorenz system has two nonlinear terms. In 1976 the German biochemist Otto Rössler asked: what is the simplest flow that is chaotic? He found one with just a single nonlinear term:</p>
<p>$$\dot x = -y - z, \qquad \dot y = x + ay, \qquad \dot z = b + z(x - c)$$</p>
<p>The classic values are $a = 0.2$, $b = 0.2$, $c = 5.7$. The only nonlinear term is $zx$.</p>

<h3>How the motion works</h3>
<ol><li><b>Spiral out.</b> When $z$ is small, the first two equations are $\dot x \approx -y$, $\dot y = x + 0.2y$. This is an unstable spiral: $x$ and $y$ circle around the origin with slowly growing radius (the $+0.2y$ term feeds energy in). One loop takes about $2\pi \approx 6.3$ time units.</li>
<li><b>Lift.</b> When $x$ grows larger than $c = 5.7$, the term $z(x - c)$ becomes positive and $z$ grows rapidly: the orbit shoots upward.</li>
<li><b>Fold back.</b> A large $z$ makes $\dot x = -y - z$ strongly negative, throwing the orbit back toward the middle, where $z$ collapses and the spiral starts again, but from a slightly different place.</li></ol>
<p>This is the clearest picture of <b>stretch and fold</b>: the spiralling stretches nearby orbits apart; the lift-and-return folds the outer part of the spiral back over the inner part. A strip of orbits is turned into a band folded over itself, like a Möbius-style twist.</p>

<h3>Fixed points</h3>
<p>Setting the rates to zero gives $y = -z$, $x = -ay$ (so $x = az$), and $b + z(az - c) = 0$. That is the quadratic $az^2 - cz + b = 0$, with roots</p>
<p>$$z = \frac{c \pm \sqrt{c^2 - 4ab}}{2a}$$</p>
<p>With classic values: $\sqrt{32.49 - 0.16} = 5.686$, so $z \approx 0.035$ or $28.5$. The first fixed point, near the origin at about $(0.007, -0.035, 0.035)$, is the centre of the spiral. The second is far away and plays the role of the "lift".</p>

<h3>The road to chaos as $c$ increases</h3>
<table class="tbl"><tr><th>$c$</th><th>Behaviour</th><th>Return map of successive peaks</th></tr>
<tr><td>2.5</td><td>Period 1: one loop</td><td>1 point</td></tr>
<tr><td>3.5</td><td>Period 2: a small loop, then a big loop</td><td>2 points</td></tr>
<tr><td>4.0</td><td>Period 4</td><td>4 points</td></tr>
<tr><td>4.2</td><td>Chaos begins</td><td>A thin curve starts to fill</td></tr>
<tr><td>5.7</td><td>Fully developed chaos</td><td>A thin one-hump curve, like the logistic map</td></tr></table>
<p>Plot each maximum of $x$ against the next maximum, and the points lie on a single smooth hump: the Rössler flow hides a one-dimensional map with a quadratic maximum. That is why it shows Feigenbaum's period doubling, with the same constant $\delta \approx 4.669$.</p>
<p class="key">Rössler showed that one nonlinear term is enough for chaos. The attractor has dimension about 2.01: almost a flat band, folded once on each loop.</p>
<p>Switch the simulator to the Rössler system and watch the spiral, lift and fold.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Rössler: $\dot x = -y - z$, $\dot y = x + ay$, $\dot z = b + z(x - c)$; one nonlinear term.</li>
<li>Classic $a = b = 0.2$, $c = 5.7$.</li>
<li>Motion: spiral out, lift when $x &gt; c$, fold back to the middle.</li>
<li>Increasing $c$ gives period doubling to chaos; the peak-to-peak map is a single hump.</li></ul></div>`;

LECTURES.m10l3 = R`
<h3>The geometry at the heart of chaos</h3>
<p>In 1960, Stephen Smale (Fields Medal, 1966) was studying a driven oscillator and found a simple geometric picture that explains chaos completely. It is called the <b>horseshoe map</b>.</p>
<ol><li>Take a square of putty.</li>
<li><b>Stretch</b> it into a long thin strip: three times as long, a third as tall.</li>
<li><b>Fold</b> the strip into a horseshoe shape.</li>
<li>Lay the horseshoe back over the original square.</li></ol>
<p>Only the two legs of the horseshoe overlap the square; the bend sticks out. Points that land in the bend leave the square.</p>

<h3>Who stays forever?</h3>
<p>Apply the map again and again. After one step, the points still inside lie in 2 vertical strips. After two steps, in 4 strips; after $n$ steps, $2^n$ strips, each $3^{-n}$ wide. The same happens backward in time with horizontal strips. The points that stay inside <b>forever</b>, in both directions, form the product of two Cantor sets: a "Cantor dust" of points.</p>
<p>The number of strips doubles each step while each shrinks by 3: exactly the construction of the Cantor set (Module 9), with dimension $\log 2/\log 3 \approx 0.63$ in each direction.</p>

<h3>Coding orbits with 0s and 1s</h3>
<p>Label the left leg 0 and the right leg 1. For a point that stays forever, write down which leg it is in at each time step, in the past and future:</p>
<p>$$\ldots s_{-2}\, s_{-1} \,.\, s_0\, s_1\, s_2 \ldots$$</p>
<p>The dot marks the present. Applying the horseshoe map moves the point one step forward, which simply <b>shifts the dot one place to the right</b>:</p>
<p>$$\sigma(\ldots s_{-1}.\,s_0 s_1 s_2 \ldots) = \ldots s_{-1} s_0.\,s_1 s_2 \ldots$$</p>
<p>This is <b>symbolic dynamics</b>: the complicated motion of points becomes the simple motion of a sequence. Smale proved that <b>every</b> sequence of 0s and 1s corresponds to exactly one point that stays forever. Consequences:</p>
<table class="tbl"><tr><th>Sequence</th><th>Orbit</th></tr>
<tr><td>…0000.0000…</td><td>A fixed point in the left leg</td></tr>
<tr><td>…1111.1111…</td><td>A fixed point in the right leg</td></tr>
<tr><td>…0101.0101…</td><td>A period-2 orbit (left, right, left, right)</td></tr>
<tr><td>…001001.001…</td><td>A period-3 orbit</td></tr>
<tr><td>A random-looking sequence (coin flips)</td><td>An orbit that wanders forever without repeating</td></tr></table>
<p>So the horseshoe contains periodic orbits of every period (there are $2^n$ points of period dividing $n$), orbits that never repeat, and orbits that come arbitrarily close to any other. Two points whose sequences agree for the next 20 symbols stay close for 20 steps, then separate: sensitive dependence.</p>

<h3>Where horseshoes hide</h3>
<p>Whenever the stable and unstable directions of a saddle point cross each other (a <b>homoclinic tangle</b>, which Poincaré discovered in 1890), a horseshoe is created nearby. This is a standard way mathematicians <b>prove</b> that a system is chaotic: find a horseshoe. Horseshoes are present in the driven pendulum, the Hénon map, the Duffing oscillator and the three-body problem.</p>
<p class="key">Stretch + fold + return = horseshoe. Its points are described by sequences of 0s and 1s, and the dynamics is just a shift of the sequence. Every possible sequence occurs, which makes the motion as rich as coin tossing.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Smale's horseshoe: stretch a square, fold it, lay it back.</li>
<li>Points that stay forever form a Cantor dust.</li>
<li>Each such point is coded by a sequence of 0s and 1s; the map shifts the sequence.</li>
<li>Every sequence occurs: cycles of all periods plus aperiodic chaotic orbits.</li></ul></div>`;

LECTURES.m10l4 = R`
<h3>A three-page paper that named a field</h3>
<p>In 1975, Tien-Yien Li and James Yorke published "Period three implies chaos" in the <i>American Mathematical Monthly</i>. Their title gave the field its name. The theorem is about continuous maps of an interval (like the logistic map on [0, 1]):</p>
<p class="tip">If a continuous map of an interval has a point of period 3, then it has points of every period $1, 2, 3, 4, \ldots$, and an uncountable set of points whose orbits are chaotic (they never settle into any cycle).</p>
<p>A single cycle of period 3 forces infinitely many cycles of every length. That is remarkable: one simple observation guarantees enormous complexity.</p>

<h3>Why period 3 is so powerful (the idea)</h3>
<p>Suppose $a \to b \to c \to a$ with $a &lt; b &lt; c$. Call $I = [a, b]$ and $J = [b, c]$. Because $f$ is continuous:</p>
<ul><li>$f(I)$ covers $J$ (it must stretch from $f(a) = b$ to $f(b) = c$).</li>
<li>$f(J)$ covers $I \cup J$ (it must stretch from $f(b) = c$ to $f(c) = a$).</li></ul>
<p>So $J$ maps over itself and over $I$, and $I$ maps over $J$. With these "covering" relations, you can build any itinerary you like, for example J, J, J, I, J, J, J, I, … and the intermediate value theorem guarantees a point that follows it. Choosing itineraries of length $n$ that repeat gives cycles of period $n$. This is a small horseshoe in one dimension.</p>

<h3>Sharkovskii's ordering</h3>
<p>In fact, a Ukrainian mathematician, Oleksandr Sharkovskii, had proved a more complete result in 1964. He ordered all positive integers like this:</p>
<p>$$3 \rhd 5 \rhd 7 \rhd 9 \rhd \cdots \rhd 2\cdot 3 \rhd 2\cdot 5 \rhd \cdots \rhd 2^2\cdot 3 \rhd 2^2 \cdot 5 \rhd \cdots \rhd 2^3 \rhd 2^2 \rhd 2 \rhd 1$$</p>
<ul><li>First all odd numbers from 3 up.</li>
<li>Then 2 times the odd numbers, then 4 times them, then 8 times them, and so on.</li>
<li>Finally the powers of 2, in decreasing order, ending with 1.</li></ul>
<p><b>Sharkovskii's theorem:</b> if $f$ has a cycle of period $p$, it has cycles of every period that comes <b>after</b> $p$ in this order.</p>
<table class="tbl"><tr><th>If you find period…</th><th>You are guaranteed periods…</th></tr>
<tr><td>3</td><td>Everything</td></tr>
<tr><td>5</td><td>Every number except 3</td></tr>
<tr><td>6 ($= 2 \cdot 3$)</td><td>All even numbers of the form $2 \times$odd and $4 \times$odd, …, and all powers of 2; but not necessarily 3, 5, 7, …</td></tr>
<tr><td>8</td><td>4, 2, 1 only</td></tr>
<tr><td>2</td><td>1 only</td></tr></table>
<p>This also explains the period-doubling cascade: a map whose periods are only powers of 2 (1, 2, 4, 8, …) sits at the very end of the ordering, before chaos sets in.</p>

<h3>Seeing it in the logistic map</h3>
<p>The period-3 window opens at $r = 1 + \sqrt8 \approx 3.8284$, where a saddle-node bifurcation creates a pair of 3-cycles (one stable, one unstable). At $r = 3.83$ the stable cycle is about 0.156, 0.505, 0.957. By the theorem, cycles of every period exist there too, but they are all unstable, so you only see the 3-cycle in a simulation. Look at the bifurcation diagram near 3.83: three clean branches emerge from the chaos.</p>
<p class="key">Period 3 implies chaos: one observed 3-cycle in a continuous map of an interval guarantees cycles of every period and chaotic orbits. Sharkovskii's ordering tells exactly which periods force which.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Li–Yorke (1975): period 3 ⇒ all periods and chaotic orbits.</li>
<li>Sharkovskii (1964): $3 \rhd 5 \rhd 7 \rhd \cdots \rhd 2^2 \rhd 2 \rhd 1$; period $p$ forces all later periods.</li>
<li>The covering argument is a one-dimensional horseshoe.</li>
<li>The logistic period-3 window opens at $r = 1 + \sqrt8$.</li></ul></div>`;
