/* Chaos Theory Steps — full lectures, part 4 (Module 7: oscillators and pendulums; Module 9: fractals).
   Note: course module numbers are set in course.js; Fractals is Module 9 after the new Module 8. */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m7l1 = R`
<h3>The most famous oscillator</h3>
<p>A pendulum is a weight (the bob) on a rod or string of length $L$, swinging under gravity. Let $\theta$ be the angle from straight down. Newton's law gives</p>
<p>$$\ddot\theta + \frac{g}{L}\sin\theta = 0$$</p>
<p>$\ddot\theta$ (two dots) is the angular acceleration. The equation says: the further the bob is from the bottom, the harder gravity pulls it back. The $\sin\theta$ makes the equation <b>nonlinear</b>.</p>

<h3>Small swings: simple harmonic motion</h3>
<p>For small angles (measured in radians), $\sin\theta \approx \theta$. For example $\sin(0.1) = 0.0998$. The equation becomes linear, $\ddot\theta + \frac{g}{L}\theta = 0$, whose solution is a sine wave with period</p>
<p>$$T = 2\pi\sqrt{\frac{L}{g}}$$</p>
<table class="tbl"><tr><th>Length $L$</th><th>Period $T$ ($g = 9.81$ m/s²)</th></tr>
<tr><td>0.25 m</td><td>$2\pi\sqrt{0.0255} = 1.00$ s</td></tr>
<tr><td>1 m</td><td>2.01 s</td></tr>
<tr><td>2.5 m</td><td>3.17 s</td></tr>
<tr><td>9.81 m</td><td>$2\pi = 6.28$ s</td></tr></table>
<p>Notice that the period does not depend on the mass or (for small swings) on the size of the swing. Galileo noticed this watching a lamp swing in Pisa cathedral, and it made pendulum clocks possible.</p>

<h3>Large swings</h3>
<p>For larger swings, $\sin\theta$ is smaller than $\theta$, so the restoring pull is weaker than the linear model says and the period grows:</p>
<table class="tbl"><tr><th>Amplitude</th><th>Period compared with small swings</th></tr>
<tr><td>10°</td><td>1.002 × (0.2% longer)</td></tr>
<tr><td>30°</td><td>1.017 ×</td></tr>
<tr><td>60°</td><td>1.073 ×</td></tr>
<tr><td>90°</td><td>1.180 ×</td></tr>
<tr><td>150°</td><td>1.762 ×</td></tr></table>
<p>As the amplitude approaches 180° (balanced upside down), the period grows without limit: the bob lingers near the top for longer and longer.</p>

<h3>Energy and the phase portrait</h3>
<p>Without friction, energy is conserved:</p>
<p>$$E = \tfrac12 m L^2 \omega^2 - m g L\cos\theta = \text{constant}$$</p>
<p>The first term is kinetic energy ($\omega = \dot\theta$), the second is potential energy (lowest at the bottom, $\theta = 0$). Each value of $E$ gives one curve in the $(\theta, \omega)$ phase plane:</p>
<ul><li><b>Low energy:</b> closed loops around $(0, 0)$, back-and-forth swinging.</li>
<li><b>High energy:</b> wavy lines above and below, the pendulum spinning over the top forever.</li>
<li><b>Exactly the energy to reach the top:</b> the <b>separatrix</b>, the curve that separates swinging from spinning.</li></ul>
<p><b>Example.</b> How fast must a 1 m pendulum move at the bottom to reach the top? Energy at the top (at rest, $\theta = \pi$) is $+mgL$. At the bottom it is $\frac12 mL^2\omega^2 - mgL$. Setting them equal: $\omega^2 = 4g/L$, so $\omega = 2\sqrt{9.81} \approx 6.26$ rad/s, a bob speed of 6.26 m/s.</p>
<p class="key">The simple pendulum is nonlinear but <b>not chaotic</b>: its phase space is two-dimensional and energy is conserved, so every orbit is a fixed curve. Chaos needs a push (next lesson) or a second pendulum (lesson 3).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Pendulum: $\ddot\theta + \frac{g}{L}\sin\theta = 0$, nonlinear because of $\sin\theta$.</li>
<li>Small swings: $T = 2\pi\sqrt{L/g}$, about 2 s for 1 m.</li>
<li>Large swings take longer; the period diverges near 180°.</li>
<li>Energy is conserved; the phase portrait has loops, rotations and a separatrix; no chaos.</li></ul></div>`;

LECTURES.m7l2 = R`
<h3>Adding friction and a push</h3>
<p>Real pendulums lose energy to friction, and many oscillators are driven by a periodic force: a child pushed on a swing, a bridge shaken by marching soldiers, a circuit driven by an AC source. Adding both to the pendulum gives</p>
<p>$$\ddot\theta + \gamma\dot\theta + \omega_0^2\sin\theta = A\cos(\Omega t)$$</p>
<ul><li>$\gamma\dot\theta$ is damping: a force against the motion, stronger when moving faster.</li>
<li>$\omega_0 = \sqrt{g/L}$ is the natural frequency.</li>
<li>$A\cos(\Omega t)$ is the drive: amplitude $A$, frequency $\Omega$.</li></ul>

<h3>Why the drive makes chaos possible</h3>
<p>Without the drive, the state is $(\theta, \omega)$: two dimensions, no chaos. The drive depends on time, so to know the future we must also know the <b>phase of the drive</b> (where it is in its cycle). That is a third dimension. Three dimensions leave room for stretching and folding.</p>

<h3>What happens as the push grows</h3>
<p>A standard set of textbook values (Baker and Gollub) uses $\gamma = 0.5$, $\omega_0 = 1$ and $\Omega = 2/3$. As the drive amplitude $A$ increases:</p>
<table class="tbl"><tr><th>Drive $A$</th><th>Behaviour</th></tr>
<tr><td>0.9</td><td>Period 1: swings in step with the drive</td></tr>
<tr><td>1.07</td><td>Period 2: every other swing is bigger</td></tr>
<tr><td>1.15</td><td>Chaos: tumbles over the top at irregular times</td></tr>
<tr><td>1.35</td><td>Period 1 again (a periodic window)</td></tr>
<tr><td>1.45</td><td>Period 3</td></tr>
<tr><td>1.5</td><td>Chaos</td></tr></table>
<p>Just like the logistic map: period doubling, chaos, and windows of order, but now in a real mechanical device.</p>

<h3>The Duffing oscillator</h3>
<p>A steel beam clamped at the top, hanging between two magnets, can bend to the left magnet or the right one. Its motion is modelled by</p>
<p>$$\ddot x + \delta\dot x + \alpha x + \beta x^3 = \gamma\cos(\omega t)$$</p>
<p>With $\alpha &lt; 0$ and $\beta &gt; 0$, the potential energy has two valleys (a "double well") at $x = \pm\sqrt{-\alpha/\beta}$. With $\alpha = -1$, $\beta = 1$: valleys at $x = \pm 1$. A weak drive shakes the beam inside one valley. A stronger drive throws it over the hump between the valleys, and it hops left and right chaotically: you cannot predict which magnet it will be near after 50 drive cycles.</p>
<p>Duffing behaviour appears in MEMS sensors, ship rolling, and energy harvesters that collect power from vibrations.</p>

<h3>The electrical analogue</h3>
<table class="tbl"><tr><th>Mechanical</th><th>Electrical (series RLC)</th></tr>
<tr><td>Mass $m$</td><td>Inductance $L$</td></tr>
<tr><td>Damping</td><td>Resistance $R$</td></tr>
<tr><td>Spring stiffness</td><td>$1/C$ (or a nonlinear capacitor)</td></tr>
<tr><td>Driving force</td><td>AC voltage source</td></tr>
<tr><td>Displacement $x$</td><td>Charge $q$</td></tr></table>
<p>Replace the capacitor with a reverse-biased diode (a varactor, whose capacitance depends on voltage), drive it with a sine wave, and watch the voltage on an oscilloscope. As you raise the drive amplitude you see period 2, period 4 and chaos: a classic undergraduate experiment (Linsay, 1981).</p>
<p class="key">A periodic drive turns a 2D oscillator into a 3D system. Nonlinear driven oscillators (pendulums, Duffing beams, diode circuits) all show period doubling and chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Driven damped pendulum: $\ddot\theta + \gamma\dot\theta + \omega_0^2\sin\theta = A\cos\Omega t$.</li>
<li>The drive phase is a third dimension, so chaos becomes possible.</li>
<li>Increasing $A$ gives period doubling, chaos and periodic windows.</li>
<li>Duffing double-well oscillators and driven diode circuits behave the same way.</li></ul></div>`;

LECTURES.m7l3 = R`
<h3>A toy that is truly unpredictable</h3>
<p>Hang a second pendulum from the bob of the first. This <b>double pendulum</b> is one of the simplest mechanical systems that is chaotic. Its state needs four numbers: the two angles $\theta_1$, $\theta_2$ and the two angular velocities $\omega_1$, $\omega_2$. So its phase space is four-dimensional, more than enough room for chaos.</p>

<h3>Energy is still conserved</h3>
<p>With equal masses $m$ and equal lengths $L$, and no friction, the total energy</p>
<p>$$E = mL^2\left(\omega_1^2 + \tfrac12\omega_2^2 + \omega_1\omega_2\cos(\theta_1 - \theta_2)\right) - mgL\,(2\cos\theta_1 + \cos\theta_2)$$</p>
<p>never changes. The first bracket is kinetic energy; the last term is potential energy (the factor 2 appears because the upper rod's angle affects the height of both bobs).</p>
<p><b>Example.</b> Hold both arms horizontal ($\theta_1 = \theta_2 = 90°$) and release from rest. Then $\cos 90° = 0$ and $\omega = 0$, so $E = 0$. When both arms point straight down ($\cos 0 = 1$), the potential energy is $-3mgL$, so the kinetic energy must be $3mgL$: the bobs move fast. Since $E = 0$ is more than the energy of the upright position of the lower arm, the lower arm can flip over the top, and it does, at unpredictable moments.</p>
<p>Energy conservation limits <b>where</b> the motion can go, but not <b>which way</b> it goes there. Conserved energy and chaos live together happily.</p>

<h3>Small swings versus large swings</h3>
<table class="tbl"><tr><th>Starting angles</th><th>Motion</th></tr>
<tr><td>A few degrees</td><td>Regular: a combination of two "normal modes" (arms swinging together, or opposite)</td></tr>
<tr><td>About 30–60°</td><td>Mostly regular, with occasional irregular episodes</td></tr>
<tr><td>Large (90° or more)</td><td>Chaotic: the lower arm flips at irregular times</td></tr></table>
<p>For small swings, $\sin\theta \approx \theta$ and the system is nearly linear. The normal mode frequencies for equal masses and lengths are $\omega = \sqrt{(2 \mp \sqrt2)\,g/L}$: for $L = 1$ m that is about 2.40 and 5.79 rad/s. Two frequencies, no chaos. Large swings make the nonlinearity matter.</p>

<h3>Two pendulums 0.06° apart</h3>
<p>The simulator below starts two double pendulums whose lower arms differ by just 0.001 radian (0.06°), a difference you could never see or set by hand. They move together for a few seconds, then suddenly go their separate ways. Measured double pendulums have Lyapunov exponents of a few per second, so a 0.001 rad difference grows to a whole radian in roughly $\ln(1000)/2 \approx 3.5$ seconds if $\lambda \approx 2$ per second.</p>
<p class="key">The double pendulum shows that chaos needs neither friction, nor noise, nor complicated equations: just nonlinearity and enough dimensions. That is why its motion is a favourite demonstration of chaos in science museums.</p>
<p>Start with small angles to see regular motion, then large angles for chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The double pendulum has a 4D phase space $(\theta_1, \theta_2, \omega_1, \omega_2)$.</li>
<li>Its energy is conserved, yet the motion is chaotic for large swings.</li>
<li>Small swings: two normal modes, regular motion.</li>
<li>A 0.06° difference in starting angle leads to completely different motion within seconds.</li></ul></div>`;

LECTURES.m7l4 = R`
<h3>Too many dimensions to see</h3>
<p>A driven pendulum lives in three dimensions, a double pendulum in four. Drawing such orbits is messy: lines pile on top of each other. Henri Poincaré found a brilliant simplification: <b>don't record the whole orbit; record it only at special moments.</b></p>

<h3>The Poincaré section</h3>
<p>Choose a surface in phase space (for example, "all states with $x = 0$ and $x$ increasing"). Each time the orbit pierces the surface, mark a dot. The sequence of dots is a <b>Poincaré section</b>.</p>
<p>For a driven system, there is a natural choice: record the state once every drive period, like a strobe light flashing in time with the drive. This is called a <b>stroboscopic map</b>:</p>
<p>$$P: \mathbf{x}(t_k) \mapsto \mathbf{x}(t_{k+1}), \qquad t_{k+1} = t_k + \frac{2\pi}{\Omega}$$</p>
<p>The rule $P$ takes one dot to the next. A continuous flow has become a <b>map</b>, one dimension smaller.</p>
<p><b>Example.</b> A pendulum driven at $\Omega = 2/3$ rad/s has drive period $2\pi/(2/3) = 3\pi \approx 9.42$ s. So we record $(\theta, \omega)$ at $t = 0$, 9.42, 18.85, 28.27 s, …</p>

<h3>What the dots tell you</h3>
<table class="tbl"><tr><th>Motion</th><th>Poincaré section</th></tr>
<tr><td>Period-1 cycle (in step with the drive)</td><td>One dot, the same every time</td></tr>
<tr><td>Period-$k$ cycle</td><td>$k$ dots, visited in turn</td></tr>
<tr><td>Quasi-periodic (two unrelated frequencies)</td><td>A closed curve that slowly fills in</td></tr>
<tr><td>Chaos</td><td>A fractal cloud of dots with fine layered structure</td></tr></table>
<p>The difference between the last two is easy to see in a section, but hard to see in a time series or a 3D plot.</p>

<h3>Why maps matter so much</h3>
<p>The Poincaré section explains why this course spends so long on maps such as the logistic map and the Hénon map (Module 11). A section of a chaotic flow often looks like the attractor of a simple map. The Hénon map was invented precisely to mimic the section of the Lorenz attractor. Studying the map captures the essence of the flow with far less computation.</p>
<p>The section also reduces dimensions by one: a 3D flow gives a 2D map; a flow on a 3D attractor of dimension 2.06 gives a section of dimension 1.06.</p>

<h3>Return maps from experiments</h3>
<p>Lorenz himself used a related trick: he recorded each successive maximum $z_n$ of the $z$ variable and plotted $z_{n+1}$ against $z_n$. The dots fell on a thin tent-shaped curve: a one-dimensional map hidden in a three-dimensional flow. Engineers do the same with an oscilloscope: record the peaks of a measured voltage and plot each against the next. A clean curve means low-dimensional chaos (Module 12).</p>
<p class="key">Poincaré sections turn flows into maps: one dot per crossing or per drive period. One dot = periodic, a closed curve = quasi-periodic, a fractal cloud = chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A Poincaré section records the state each time the orbit crosses a surface.</li>
<li>For driven systems, record once per drive period: the stroboscopic map.</li>
<li>Sections reveal period, quasi-periodicity and chaos clearly.</li>
<li>Sections reduce flows to maps, which is why maps capture the essence of chaos.</li></ul></div>`;

LECTURES.m8l1 = R`
<h3>Shapes with detail at every scale</h3>
<p>Zoom in on a circle and it soon looks like a straight line. Zoom in on a coastline, a fern or a head of broccoli, and new detail keeps appearing: bays within bays, leaflets within leaflets. A <b>fractal</b> is a shape with structure at every scale. When the small parts look like copies of the whole, we call it <b>self-similar</b>.</p>

<h3>The Cantor set: removing middles</h3>
<p>Start with the interval from 0 to 1. Remove the open middle third, $(\frac13, \frac23)$. Two pieces remain, each of length $\frac13$. Remove the middle third of each. Repeat forever.</p>
<table class="tbl"><tr><th>Step $n$</th><th>Number of pieces</th><th>Length of each</th><th>Total length $L_n$</th></tr>
<tr><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>2</td><td>1/3</td><td>2/3 ≈ 0.667</td></tr>
<tr><td>2</td><td>4</td><td>1/9</td><td>4/9 ≈ 0.444</td></tr>
<tr><td>3</td><td>8</td><td>1/27</td><td>8/27 ≈ 0.296</td></tr>
<tr><td>10</td><td>1,024</td><td>$1/59{,}049$</td><td>0.017</td></tr></table>
<p>$$L_n = \left(\tfrac23\right)^n \to 0$$</p>
<p>The total length shrinks to zero, yet infinitely many points remain: 0, 1, $\frac13$, $\frac23$, $\frac19$, $\frac14$, … In fact uncountably many: write numbers in base 3, and the Cantor set is exactly the numbers that can be written using only the digits 0 and 2. That is as many as all the binary sequences, as many as all the points of the original line.</p>
<p>The Cantor set matters here because it appears inside strange attractors: a cross-section of the Lorenz or Hénon attractor looks like a Cantor set of lines.</p>

<h3>The Koch curve: adding bumps</h3>
<p>Start with a line segment. Replace its middle third with two sides of an equilateral triangle (a bump). Now there are 4 segments, each $\frac13$ as long. Repeat on every segment, forever.</p>
<p>$$L_n = \left(\tfrac43\right)^n L_0 \to \infty$$</p>
<table class="tbl"><tr><th>Step</th><th>Segments</th><th>Length (starting at 1 m)</th></tr>
<tr><td>0</td><td>1</td><td>1 m</td></tr>
<tr><td>1</td><td>4</td><td>1.33 m</td></tr>
<tr><td>5</td><td>1,024</td><td>4.21 m</td></tr>
<tr><td>20</td><td>about $10^{12}$</td><td>315 m</td></tr></table>
<p>The curve stays inside a small region, but its length grows without limit. Three Koch curves around a triangle make the <b>Koch snowflake</b>: infinite perimeter enclosing a finite area (exactly $\frac85$ of the starting triangle's area).</p>

<h3>Fractals in nature and engineering</h3>
<ul><li>Coastlines, river networks, mountain profiles, clouds and lightning.</li>
<li>Ferns, trees, broccoli, lungs and blood vessels (branching that fills space efficiently).</li>
<li>Fractal antennas in phones, which fit a long wire into a small space and work over several frequency bands.</li>
<li>Rough surfaces and crack patterns in materials.</li></ul>
<p class="key">Fractals break our usual idea of size: a Cantor set has zero length but infinitely many points; a Koch curve has infinite length in a finite space. We need a new measure, the fractal dimension (next lesson).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A fractal has structure at every scale; self-similar fractals contain copies of themselves.</li>
<li>Cantor set: remove middle thirds; length $(2/3)^n \to 0$, yet uncountably many points remain.</li>
<li>Koch curve: add bumps; length $(4/3)^n \to \infty$ in a bounded region.</li>
<li>Strange attractors contain Cantor-like structure.</li></ul></div>`;

LECTURES.m8l2 = R`
<h3>What does "dimension" mean?</h3>
<p>Take a line segment and cut it into pieces half as long: you get 2 pieces. A square cut into pieces with half the side gives 4. A cube gives 8. Notice: $2 = 2^1$, $4 = 2^2$, $8 = 2^3$. The exponent is the dimension. In general, if a shape is made of $N$ copies of itself, each scaled down by a factor $s$, then $N = (1/s)^D$. Solving for $D$:</p>
<p>$$D = \frac{\log N}{\log(1/s)}$$</p>
<p>This is the <b>similarity dimension</b>. Any base of logarithm works, as long as you use the same one on top and bottom.</p>

<h3>Applying it</h3>
<table class="tbl"><tr><th>Shape</th><th>$N$ copies</th><th>Scale $s$</th><th>$D$</th></tr>
<tr><td>Line segment</td><td>2</td><td>1/2</td><td>$\log 2/\log 2 = 1$</td></tr>
<tr><td>Square</td><td>4</td><td>1/2</td><td>$\log 4/\log 2 = 2$</td></tr>
<tr><td>Cube</td><td>8</td><td>1/2</td><td>3</td></tr>
<tr><td>Cantor set</td><td>2</td><td>1/3</td><td>$\log 2/\log 3 \approx 0.631$</td></tr>
<tr><td>Koch curve</td><td>4</td><td>1/3</td><td>$\log 4/\log 3 \approx 1.262$</td></tr>
<tr><td>Sierpinski triangle</td><td>3</td><td>1/2</td><td>$\log 3/\log 2 \approx 1.585$</td></tr>
<tr><td>Sierpinski carpet</td><td>8</td><td>1/3</td><td>$\log 8/\log 3 \approx 1.893$</td></tr></table>
<p><b>Working one out:</b> for the Koch curve, $\log 4 = 0.602$ and $\log 3 = 0.477$ (base 10), so $D = 0.602/0.477 = 1.262$.</p>
<p>A dimension between 1 and 2 says the shape is "more than a line but less than a surface". The Cantor set, with $D \approx 0.63$, is "more than a collection of points but less than a line": consistent with zero length but uncountably many points.</p>

<h3>Coastlines and rulers</h3>
<p>Lewis Fry Richardson measured coastlines with rulers of different sizes and found that the measured length kept growing as the ruler got shorter, following $L(\varepsilon) \propto \varepsilon^{1-D}$. For the west coast of Britain, $D \approx 1.25$. Mandelbrot's 1967 paper "How long is the coast of Britain?" made this famous: the question has no single answer, because the coastline is a fractal.</p>
<p><b>Example.</b> With $D = 1.25$, halving the ruler multiplies the measured length by $2^{0.25} \approx 1.19$, a 19% increase each time.</p>

<h3>The chaos game</h3>
<p>Mark three corners of a triangle. Start anywhere. Repeat: pick a corner at random, jump halfway toward it, and plot a dot. After a few thousand dots, the <b>Sierpinski triangle</b> appears, perfectly ordered. Why? Each jump shrinks the picture by $\frac12$ toward one of 3 corners: exactly the rule "3 copies at scale $\frac12$". Randomness only decides the order in which the fractal is filled in. The simulator below plays this game.</p>
<p class="key">Fractal dimension measures how completely a shape fills space as you zoom in. Non-integer values are the hallmark of fractals, including strange attractors (Lorenz ≈ 2.06, Hénon ≈ 1.26).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Similarity dimension: $D = \log N / \log(1/s)$.</li>
<li>Cantor 0.631, Koch 1.262, Sierpinski triangle 1.585.</li>
<li>Coastlines have $D \approx 1.1$–$1.5$; measured length grows as the ruler shrinks.</li>
<li>The random chaos game produces the ordered Sierpinski triangle.</li></ul></div>`;

LECTURES.m8l3 = R`
<h3>Dimension for messy shapes</h3>
<p>The similarity dimension works only for shapes made of exact copies. Coastlines, clouds, strange attractors and measured data are not exactly self-similar. For them we use <b>box counting</b>.</p>

<h3>The method</h3>
<ol><li>Cover the shape with a grid of square boxes of side $\varepsilon$.</li>
<li>Count the boxes that contain at least part of the shape: $N(\varepsilon)$.</li>
<li>Repeat with smaller boxes.</li></ol>
<p>For an ordinary curve, halving $\varepsilon$ doubles the count; for a filled area, it multiplies the count by 4. For a fractal, the count grows like</p>
<p>$$N(\varepsilon) \propto \varepsilon^{-D}$$</p>
<p>Taking logs: $\log N(\varepsilon) = D\log(1/\varepsilon) + \text{constant}$. So</p>
<p>$$D_{\text{box}} = \lim_{\varepsilon\to 0}\frac{\log N(\varepsilon)}{\log(1/\varepsilon)}$$</p>
<p>In practice: plot $\log N$ against $\log(1/\varepsilon)$ for several box sizes and measure the <b>slope</b> of the straight part.</p>

<h3>Worked example: the Sierpinski triangle</h3>
<table class="tbl"><tr><th>Box size $\varepsilon$</th><th>Boxes $N(\varepsilon)$</th><th>$\log_2(1/\varepsilon)$</th><th>$\log_2 N$</th></tr>
<tr><td>1/2</td><td>3</td><td>1</td><td>1.585</td></tr>
<tr><td>1/4</td><td>9</td><td>2</td><td>3.170</td></tr>
<tr><td>1/8</td><td>27</td><td>3</td><td>4.755</td></tr>
<tr><td>1/16</td><td>81</td><td>4</td><td>6.340</td></tr></table>
<p>Each halving of $\varepsilon$ triples $N$. The slope is $\frac{6.340 - 1.585}{4 - 1} = 1.585$, matching $\log 3/\log 2$ from the previous lesson.</p>

<h3>Practical tips</h3>
<ul><li><b>Use the middle range:</b> boxes as large as the whole shape give $N = 1$; boxes smaller than your data's resolution just count individual points. Only the middle part of the log–log plot is a straight line.</li>
<li><b>Use enough points:</b> a fractal of dimension $D$ needs many data points to fill the small boxes.</li>
<li><b>Check the fit:</b> report the range of $\varepsilon$ used and how straight the line is.</li></ul>
<p><b>Example from a photo.</b> A coastline image gives 120 boxes of 8 km and 290 boxes of 4 km. Slope $= \frac{\log(290/120)}{\log 2} = \frac{\log 2.42}{\log 2} \approx 1.27$. The coastline's dimension is about 1.27.</p>

<h3>Where engineers use it</h3>
<table class="tbl"><tr><th>Field</th><th>What is measured</th></tr>
<tr><td>Materials</td><td>Surface roughness, crack patterns, fracture surfaces</td></tr>
<tr><td>Antennas</td><td>Fractal antennas pack long wires into small spaces and work at several frequencies</td></tr>
<tr><td>Signals</td><td>Complexity of EEG, ECG and vibration signals (curve dimension)</td></tr>
<tr><td>Image analysis</td><td>Texture of medical images, cloud and terrain classification</td></tr>
<tr><td>Chaos</td><td>Dimension of reconstructed attractors (Module 12)</td></tr></table>
<p class="key">Box counting gives a dimension for any shape or data set: count boxes at several sizes, plot on log–log axes, and read the slope.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Box counting: $N(\varepsilon) \propto \varepsilon^{-D}$.</li>
<li>$D_{\text{box}}$ is the slope of $\log N$ against $\log(1/\varepsilon)$.</li>
<li>Sierpinski: each halving triples the count, so $D = 1.585$.</li>
<li>Use only the straight middle part of the plot.</li></ul></div>`;

LECTURES.m8l4 = R`
<h3>Two ideas, one source</h3>
<p>Chaos is about motion; fractals are about shape. Yet they appear together again and again. The reason is stretching and folding: the same process that makes orbits separate (chaos) creates layers within layers (fractals). Here are three meeting points.</p>

<h3>1. Strange attractors are fractals</h3>
<p>Each stretch-and-fold doubles the number of layers. After infinitely many, a cross-section of the attractor is a Cantor-like set of thin lines. The Lorenz attractor has dimension about 2.06, the Hénon attractor about 1.26, the Rössler attractor about 2.01. Non-integer dimension is a fingerprint of a strange attractor.</p>

<h3>2. Basin boundaries can be fractal</h3>
<p>Many systems have more than one possible final state. A pendulum-shaped magnet swinging over three magnets on a table ends up over one of them. The set of starting points that lead to magnet A is called A's <b>basin of attraction</b>. The final motion is simple (the bob comes to rest), but the boundary between basins can be infinitely intricate: near it, red, green and blue regions interleave at every scale.</p>
<p>Near a fractal boundary, predicting the <b>outcome</b> is very hard, even though the long-run behaviour is not chaotic. Suppose we know the starting point within $\varepsilon$. The fraction of starting points whose outcome is uncertain scales as</p>
<p>$$f(\varepsilon) \propto \varepsilon^{\,d - D_b}$$</p>
<ul><li>$d$ is the dimension of the phase space (2 for a plane).</li>
<li>$D_b$ is the dimension of the boundary.</li>
<li>$d - D_b$ is the <b>uncertainty exponent</b>.</li></ul>
<table class="tbl"><tr><th>Boundary</th><th>$d - D_b$</th><th>Effect of 10× better accuracy</th></tr>
<tr><td>Smooth line ($D_b = 1$)</td><td>1</td><td>Uncertain fraction falls 10×</td></tr>
<tr><td>Fractal ($D_b = 1.5$)</td><td>0.5</td><td>Falls only $10^{0.5} \approx 3.2$×</td></tr>
<tr><td>Fractal ($D_b = 1.8$)</td><td>0.2</td><td>Falls only $10^{0.2} \approx 1.6$×</td></tr></table>
<p>When $D_b$ is close to $d$, buying a ten times better instrument barely helps.</p>
<p><b>Engineering example.</b> A power grid after a fault can return to synchronous operation or lose synchronism. The set of fault conditions leading to each outcome can have a fractal boundary, which makes stability assessment near the boundary unreliable.</p>

<h3>3. Bifurcation diagrams are self-similar</h3>
<p>Zoom into the logistic map's period-doubling cascade and you find scaled copies, each about $\frac{1}{4.669}$ as long in $r$ and $\frac{1}{2.503}$ as tall in $x$ (Feigenbaum's constants). The Mandelbrot set (Module 10) contains infinitely many tiny copies of itself, and its real axis is exactly the logistic bifurcation diagram.</p>

<h3>Summary</h3>
<table class="tbl"><tr><th>Where</th><th>Fractal object</th><th>Typical dimension</th></tr>
<tr><td>Strange attractor (Lorenz)</td><td>The attractor itself</td><td>2.06</td></tr>
<tr><td>Hénon map</td><td>The attractor</td><td>1.26</td></tr>
<tr><td>Magnetic pendulum</td><td>Basin boundaries</td><td>between 1 and 2</td></tr>
<tr><td>Logistic map</td><td>The bifurcation diagram at $r_\infty$ (Feigenbaum attractor)</td><td>0.538</td></tr>
<tr><td>Mandelbrot set</td><td>Its boundary</td><td>2</td></tr></table>
<p class="key">Stretching and folding produce both sensitive dependence and fractal structure. Fractal basin boundaries add a second kind of unpredictability: of the final outcome, not just of the path.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Strange attractors are fractals created by stretching and folding.</li>
<li>Basin boundaries can be fractal, making outcomes hard to predict.</li>
<li>Uncertain fraction $\propto \varepsilon^{d - D_b}$: fractal boundaries weaken the benefit of precision.</li>
<li>Bifurcation diagrams and the Mandelbrot set are self-similar.</li></ul></div>`;
