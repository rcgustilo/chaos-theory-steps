/* Chaos Theory Steps — full lectures, part 2 (Module 3: the logistic map; Module 4: bifurcations). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m3l1 = R`
<h3>Growth with a limit</h3>
<p>Imagine rabbits on an island. When there are few, they breed quickly. When there are many, food runs short and the population stops growing, or crashes. Robert May (1976) studied a one-line model of this situation, the <b>logistic map</b>:</p>
<p>$$x_{n+1} = r\,x_n\,(1 - x_n), \qquad 0 \le x_n \le 1, \quad 0 \le r \le 4$$</p>
<ul><li>$x_n$ is the population in year $n$, as a fraction of the most the island can hold (0 = none, 1 = full).</li>
<li>$r$ is the growth rate: how many young each animal produces when there is plenty of food.</li>
<li>$r x_n$ is the growth part: more animals, more babies.</li>
<li>$(1 - x_n)$ is the crowding part: it shrinks to 0 as the island fills, slowing growth.</li></ul>
<p>Why must $r$ stay between 0 and 4? The largest value of $x(1 - x)$ is $\frac14$ (at $x = \frac12$). So $x_{n+1}$ is at most $\frac{r}{4}$, which stays at or below 1 only if $r \le 4$.</p>

<h3>Working through one population</h3>
<p>Take $r = 2.5$ and start at 20% of capacity.</p>
<table class="tbl"><tr><th>Year</th><th>Working</th><th>Population</th></tr>
<tr><td>0</td><td>start</td><td>0.200</td></tr>
<tr><td>1</td><td>$2.5 \times 0.2 \times 0.8$</td><td>0.400</td></tr>
<tr><td>2</td><td>$2.5 \times 0.4 \times 0.6$</td><td>0.600</td></tr>
<tr><td>3</td><td>$2.5 \times 0.6 \times 0.4$</td><td>0.600</td></tr></table>
<p>It settles at 60%, exactly the fixed point $1 - 1/r = 1 - 0.4 = 0.6$ from Module 2.</p>
<p>Now try $r = 3.9$ from the same start: 0.200, 0.624, 0.915, 0.303, 0.824, 0.566, 0.958, … The population booms and crashes with no pattern, even though the rule is the same simple formula with a larger growth rate.</p>

<h3>"Simple models with very complicated dynamics"</h3>
<p>That was the title of May's 1976 paper in <i>Nature</i>. His message to biologists, economists and engineers was that wild fluctuations in data need not come from outside shocks or randomness. A simple feedback (growth slowed by crowding) can generate them by itself.</p>
<table class="tbl"><tr><th>Field</th><th>What $x_n$ could be</th><th>What $r$ could be</th></tr>
<tr><td>Ecology</td><td>Insect or fish population</td><td>Breeding rate</td></tr>
<tr><td>Economics</td><td>Market share or price (scaled)</td><td>Strength of feedback</td></tr>
<tr><td>Engineering</td><td>Signal in a nonlinear feedback loop</td><td>Loop gain</td></tr>
<tr><td>Epidemiology</td><td>Fraction infected</td><td>Infection rate</td></tr></table>
<p>Use the explorer below. Change $r$ and watch the time series. Try $r = 2.5$, 3.2, 3.5, 3.83 and 3.9. Each one behaves differently: the next lessons explain why.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Logistic map: $x_{n+1} = r x_n (1 - x_n)$, growth times crowding.</li>
<li>$x$ is the population as a share of capacity; $r$ is the growth rate, between 0 and 4.</li>
<li>Small $r$ gives a steady population; larger $r$ gives oscillations and chaos.</li>
<li>Simple feedback can produce complicated behaviour without any randomness.</li></ul></div>`;

LECTURES.m3l2 = R`
<h3>One rule, many personalities</h3>
<p>The logistic map has only one knob, the growth rate $r$. As you turn it up, the long-term behaviour passes through a sequence of very different regimes. "Long-term" means: wait until the start-up effects (the <b>transient</b>) have died away, then look at what the orbit keeps doing.</p>
<table class="tbl"><tr><th>Range of $r$</th><th>Long-term behaviour</th><th>Example</th></tr>
<tr><td>$0 &lt; r &lt; 1$</td><td>Extinction: $x_n \to 0$</td><td>$r = 0.8$: each year 80% or less of the last</td></tr>
<tr><td>$1 &lt; r &lt; 3$</td><td>Settles to $x^* = 1 - 1/r$</td><td>$r = 2.8$: settles at 0.643</td></tr>
<tr><td>$3 &lt; r &lt; 3.449$</td><td>Period 2: alternates between two values</td><td>$r = 3.2$: 0.513, 0.799, 0.513, …</td></tr>
<tr><td>$3.449 &lt; r &lt; 3.544$</td><td>Period 4</td><td>$r = 3.5$: 0.383, 0.827, 0.501, 0.875</td></tr>
<tr><td>$3.544 &lt; r &lt; 3.5699$</td><td>Period 8, 16, 32, … (faster and faster)</td><td>$r = 3.56$: period 8</td></tr>
<tr><td>$r &gt; 3.5699$</td><td>Mostly chaos, with periodic windows</td><td>$r = 3.9$: never repeats</td></tr>
<tr><td>$r \approx 3.828$ to 3.857</td><td>Period-3 window</td><td>$r = 3.83$: 0.156, 0.505, 0.957</td></tr>
<tr><td>$r = 4$</td><td>Fully developed chaos on all of [0, 1]</td><td>Lesson 4</td></tr></table>

<h3>Why extinction below 1?</h3>
<p>If $r &lt; 1$, then $x_{n+1} = r x_n (1 - x_n) \le r x_n &lt; x_n$. The population shrinks every year. With $r = 0.8$ and $x_0 = 0.5$: 0.5, 0.2, 0.128, 0.089, … heading to 0.</p>

<h3>The onset of chaos</h3>
<p>The period doublings come closer and closer together and pile up at</p>
<p>$$r_\infty \approx 3.5699456$$</p>
<p>This is the <b>onset of chaos</b>. Beyond it, most values of $r$ give chaos. But not all: there are intervals called <b>periodic windows</b> where order returns. The largest is the period-3 window, which opens exactly at</p>
<p>$$r = 1 + \sqrt{8} \approx 3.8284$$</p>
<p>Inside a window, the cycle itself period-doubles (3 → 6 → 12 → …) and chaos returns at the window's end.</p>

<h3>Transients matter in practice</h3>
<p>Near a bifurcation, orbits approach their final behaviour slowly. At $r = 2.99$, the slope at the fixed point is $2 - 2.99 = -0.99$, so an error shrinks by only 1% per step: it takes about 230 steps to fall to a tenth. An experiment run for too short a time can be fooled into thinking the system is oscillating. Always discard enough early points.</p>
<p class="key">The order "steady → period 2 → period 4 → … → chaos with windows" is not special to rabbits. It appears in dripping taps, lasers, heart cells and circuits: the period-doubling route to chaos (Module 4).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>As $r$ increases: extinction, steady state, period 2, 4, 8, …, then chaos.</li>
<li>Period doubling accumulates at $r_\infty \approx 3.5699$, the onset of chaos.</li>
<li>Chaotic regions contain periodic windows; period 3 opens at $1 + \sqrt8$.</li>
<li>Throw away the transient before judging long-term behaviour.</li></ul></div>`;

LECTURES.m3l3 = R`
<h3>When steady becomes unsteady</h3>
<p>At $r = 3$ the fixed point $x^* = 1 - 1/r$ has slope $f'(x^*) = 2 - r = -1$. For $r$ a little above 3, the slope is below −1, so errors grow while flipping sides. The population overshoots, then undershoots, by more each time, until it settles into a pattern of two alternating values: a <b>2-cycle</b>.</p>
<p>A 2-cycle is a pair of points $p$ and $q$ with</p>
<p>$$f(p) = q, \qquad f(q) = p$$</p>
<p>so each is a fixed point of the twice-applied map: $f(f(p)) = p$.</p>

<h3>Finding the 2-cycle</h3>
<p>Solving $f(f(x)) = x$ gives a polynomial of degree 4. Two of its roots are the old fixed points (0 and $1 - 1/r$), which also satisfy $f(f(x)) = x$. Dividing them out leaves a quadratic, whose roots are</p>
<p>$$p, q = \frac{r + 1 \pm \sqrt{(r - 3)(r + 1)}}{2r}$$</p>
<p>The square root is real only when $r \ge 3$: the cycle exists only past the bifurcation.</p>
<p><b>Example, $r = 3.2$:</b> $\sqrt{(0.2)(4.2)} = \sqrt{0.84} = 0.9165$. So $p = \frac{4.2 + 0.9165}{6.4} = 0.7995$ and $q = \frac{4.2 - 0.9165}{6.4} = 0.5130$.</p>
<p>Check: $3.2 \times 0.7995 \times 0.2005 = 0.5130$ ✓ and $3.2 \times 0.5130 \times 0.4870 = 0.7995$ ✓.</p>

<h3>Is the cycle stable?</h3>
<p>Going once around the cycle multiplies a small error by $f'(p)$ and then by $f'(q)$. So the cycle is stable when</p>
<p>$$\left|f'(p)\,f'(q)\right| &lt; 1$$</p>
<p>In general, a $k$-cycle $x_1, \dots, x_k$ is stable when $\left|\prod_{i=1}^{k} f'(x_i)\right| &lt; 1$ (the symbol $\prod$ means "multiply together").</p>
<p>At $r = 3.2$: $f'(0.7995) = 3.2(1 - 1.599) = -1.917$ and $f'(0.5130) = 3.2(1 - 1.026) = -0.083$. Product: $0.159$. Since $0.159 &lt; 1$, the cycle is stable, even though one slope alone is bigger than 1.</p>
<p>Working out the product in general gives $f'(p)f'(q) = -r^2 + 2r + 4$. It equals −1 when $r^2 - 2r - 5 = 0$, so</p>
<p>$$3 &lt; r &lt; 1 + \sqrt{6} \approx 3.449$$</p>
<p>At $r = 1 + \sqrt6$ the product reaches −1 and the 2-cycle itself doubles into a 4-cycle.</p>
<table class="tbl"><tr><th>$r$</th><th>$p$</th><th>$q$</th><th>$f'(p) f'(q)$</th><th>Stable?</th></tr>
<tr><td>3.1</td><td>0.7646</td><td>0.5580</td><td>0.59</td><td>Yes</td></tr>
<tr><td>3.2</td><td>0.7995</td><td>0.5130</td><td>0.16</td><td>Yes</td></tr>
<tr><td>3.236 ($1 + \sqrt5$)</td><td>0.8090</td><td>0.5000</td><td>0</td><td>Yes ("superstable")</td></tr>
<tr><td>3.5</td><td>0.8571</td><td>0.4286</td><td>−1.25</td><td>No: period 4 takes over</td></tr></table>
<p class="key">This is a <b>period-doubling (flip) bifurcation</b>: the derivative passes through −1, the old orbit becomes unstable, and a new orbit with twice the period appears. It happens again and again on the way to chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>At $r = 3$ the slope at the fixed point reaches −1 and a 2-cycle is born.</li>
<li>2-cycle: $p, q = \frac{r + 1 \pm \sqrt{(r-3)(r+1)}}{2r}$.</li>
<li>A cycle is stable if the product of slopes around it has size below 1.</li>
<li>The 2-cycle is stable for $3 &lt; r &lt; 1 + \sqrt6 \approx 3.449$, then doubles again.</li></ul></div>`;

LECTURES.m3l4 = R`
<h3>The wildest case can be solved exactly</h3>
<p>At $r = 4$ the logistic map is chaotic over the whole interval from 0 to 1. Surprisingly, this is the one case where we can write down the exact solution, and the solution shows exactly <b>why</b> it is chaotic.</p>

<h3>The angle trick</h3>
<p>Write the state as $x_n = \sin^2(\pi\theta_n)$, where $\theta_n$ is an "angle" between 0 and 1. Using the identity $\sin(2A) = 2\sin A\cos A$:</p>
<p>$$x_{n+1} = 4x_n(1 - x_n) = 4\sin^2(\pi\theta_n)\cos^2(\pi\theta_n) = \sin^2(2\pi\theta_n)$$</p>
<p>So the new angle is just double the old one:</p>
<p>$$\theta_{n+1} = 2\theta_n \pmod 1$$</p>
<p>"mod 1" means: keep only the part after the decimal point (2 × 0.7 = 1.4 → 0.4). This is called the <b>doubling map</b>. The logistic map at $r = 4$ is the doubling map in disguise. Mathematicians call two systems related like this <b>conjugate</b>.</p>
<p>The exact solution follows: since each step doubles the angle,</p>
<p>$$x_n = \sin^2\!\big(2^n \arcsin\sqrt{x_0}\big)$$</p>

<h3>Checking with numbers</h3>
<p>Start at $\theta_0 = 0.3$, so $x_0 = \sin^2(0.3\pi) \approx 0.6545$.</p>
<table class="tbl"><tr><th>$n$</th><th>$\theta_n$</th><th>$\sin^2(\pi\theta_n)$</th><th>Logistic map directly</th></tr>
<tr><td>0</td><td>0.3</td><td>0.6545</td><td>0.6545</td></tr>
<tr><td>1</td><td>0.6</td><td>0.9045</td><td>$4 \times 0.6545 \times 0.3455 = 0.9045$ ✓</td></tr>
<tr><td>2</td><td>0.2</td><td>0.3455</td><td>0.3455 ✓</td></tr>
<tr><td>3</td><td>0.4</td><td>0.9045</td><td>0.9045 ✓</td></tr></table>

<h3>Why doubling means chaos</h3>
<p>Write $\theta$ in binary (base 2): for example $\theta = 0.b_1 b_2 b_3 \ldots$ where each $b$ is 0 or 1. Doubling a binary number shifts every digit one place to the left, and "mod 1" throws away the digit that crosses the point:</p>
<p>$$0.b_1 b_2 b_3 b_4 \ldots \ \to\ 0.b_2 b_3 b_4 \ldots$$</p>
<ul><li><b>Sensitivity:</b> an error in the 50th binary digit reaches the first digit after 50 steps. Each step doubles the error, so the Lyapunov exponent (Module 5) is $\ln 2 \approx 0.693$.</li>
<li><b>Aperiodicity:</b> if the digits of $\theta_0$ never repeat (an irrational number), the orbit never repeats.</li>
<li><b>Periodic orbits everywhere:</b> if the digits repeat, for example $0.\overline{011}$, the orbit has period 3. Every repeating pattern gives a cycle, so there are cycles of every period, all unstable.</li>
<li><b>Randomness from determinism:</b> the digits of a typical number look like coin flips. Following the orbit just reads them off one by one.</li></ul>
<p class="key">Chaos at $r = 4$ is "reading out the digits of the starting point". Since we only ever know finitely many digits, our knowledge runs out after a fixed number of steps: about 3.3 steps per decimal digit of accuracy.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>At $r = 4$: $x_n = \sin^2(\pi\theta_n)$ with $\theta_{n+1} = 2\theta_n \bmod 1$.</li>
<li>Exact solution: $x_n = \sin^2(2^n \arcsin\sqrt{x_0})$.</li>
<li>Doubling shifts binary digits left: errors double each step, $\lambda = \ln 2$.</li>
<li>Repeating digits give unstable cycles of every period.</li></ul></div>`;

LECTURES.m4l1 = R`
<h3>Sudden change from smooth causes</h3>
<p>Slowly add weight to the top of a thin ruler standing upright. For a while nothing happens. Then, at a certain load, it suddenly bends sideways. The load changed smoothly, but the behaviour changed suddenly. This is a <b>bifurcation</b>: a qualitative change in behaviour as a parameter crosses a critical value.</p>
<p>At a bifurcation, fixed points may appear, disappear or change stability, or an oscillation may be born. Engineering examples:</p>
<ul><li>A beam that buckles under increasing load.</li>
<li>A circuit that starts to oscillate when the amplifier gain passes a threshold.</li>
<li>A laser that begins to emit light above a threshold current.</li>
<li>An aircraft wing that starts to flutter above a critical speed.</li></ul>

<h3>The four basic bifurcations</h3>
<p>Near a bifurcation, very different systems behave like a few simple equations called <b>normal forms</b>. In each, $r$ is the parameter and the bifurcation happens at $r = 0$.</p>
<table class="tbl"><tr><th>Type</th><th>Normal form</th><th>What happens as $r$ increases through 0</th></tr>
<tr><td>Saddle-node</td><td>$\dot x = r + x^2$</td><td>Two fixed points collide and vanish</td></tr>
<tr><td>Transcritical</td><td>$\dot x = rx - x^2$</td><td>Two fixed points pass through each other and swap stability</td></tr>
<tr><td>Pitchfork (supercritical)</td><td>$\dot x = rx - x^3$</td><td>One stable point splits into two stable points</td></tr>
<tr><td>Hopf (2D)</td><td>$\dot z = (\mu + i\omega)z - |z|^2 z$</td><td>A stable point gives birth to a limit cycle (oscillation)</td></tr></table>

<h3>Working each one out</h3>
<p><b>Saddle-node, $\dot x = r + x^2$.</b> Fixed points: $x^* = \pm\sqrt{-r}$, which exist only if $r \le 0$. The slope is $f'(x) = 2x$, so $-\sqrt{-r}$ is stable and $+\sqrt{-r}$ is unstable. At $r = -4$: $x^* = -2$ (stable) and $+2$ (unstable). As $r$ rises to 0 they merge at 0; for $r &gt; 0$ there is no fixed point and $x$ runs away. The resting state simply disappears.</p>
<p><b>Transcritical, $\dot x = rx - x^2 = x(r - x)$.</b> Fixed points $x^* = 0$ and $x^* = r$. Slope $f'(x) = r - 2x$: at 0 it is $r$, at $r$ it is $-r$. For $r &lt; 0$, 0 is stable; for $r &gt; 0$, the point $x = r$ is stable. Example: a laser below threshold emits nothing ($x = 0$); above threshold the output grows in proportion to $r$.</p>
<p><b>Pitchfork, $\dot x = rx - x^3 = x(r - x^2)$.</b> Fixed points $0$ and, for $r &gt; 0$, $\pm\sqrt{r}$. Slope $f'(x) = r - 3x^2$: at 0 it is $r$ (unstable once $r &gt; 0$); at $\pm\sqrt r$ it is $r - 3r = -2r$ (stable). At $r = 4$ the system settles at $+2$ or $-2$, like the buckled ruler bending left or right. Which side it picks depends on the tiniest imperfection.</p>
<p><b>Hopf.</b> Written for the amplitude $\rho = |z|$, it becomes $\dot\rho = \mu\rho - \rho^3$, a pitchfork for the amplitude. For $\mu &gt; 0$ the system oscillates with amplitude $\sqrt\mu$ and frequency $\omega$ (Module 13).</p>

<h3>Maps have their own version</h3>
<p>For maps, stability changes when the slope passes +1 (saddle-node, transcritical, pitchfork) or <b>−1</b>. The −1 case has no flow equivalent: it is the <b>period-doubling</b> (flip) bifurcation you met at $r = 3$ in the logistic map.</p>
<p class="key">Bifurcations explain "tipping points": a system can look stable while a parameter drifts, then change suddenly. Knowing the bifurcation type tells you whether the change is gentle (supercritical pitchfork, Hopf) or abrupt (saddle-node).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A bifurcation is a qualitative change as a parameter crosses a critical value.</li>
<li>Saddle-node: fixed points vanish. Transcritical: they swap stability. Pitchfork: one splits into two.</li>
<li>Hopf: an equilibrium turns into an oscillation.</li>
<li>Maps also have period doubling, when the slope passes −1.</li></ul></div>`;

LECTURES.m4l2 = R`
<h3>The whole story in one picture</h3>
<p>Instead of running the logistic map for one value of $r$ at a time, we can show every value at once. A <b>bifurcation diagram</b> works like this:</p>
<ol><li>Choose a value of $r$.</li>
<li>Iterate from some starting point for many steps (say 500) and throw them away: this removes the transient.</li>
<li>Iterate a few hundred more steps and plot each value $x_n$ as a dot above that $r$.</li>
<li>Move to the next $r$ and repeat.</li></ol>
<p>$$\text{plot } \{x_n : n &gt; N_{\text{transient}}\} \ \text{ against } r$$</p>

<h3>Reading the diagram</h3>
<table class="tbl"><tr><th>What you see above an $r$</th><th>Meaning</th></tr>
<tr><td>One dot</td><td>A stable fixed point (all long-run values are the same)</td></tr>
<tr><td>Two dots</td><td>A 2-cycle</td></tr>
<tr><td>Four dots</td><td>A 4-cycle</td></tr>
<tr><td>A dense vertical smear</td><td>Chaos: the orbit visits a whole range of values</td></tr>
<tr><td>A white gap with a few thin lines inside the smear</td><td>A periodic window</td></tr></table>
<table class="tbl"><tr><th>Region of $r$</th><th>Picture</th><th>Meaning</th></tr>
<tr><td>1 to 3</td><td>One curve rising</td><td>Steady state $1 - 1/r$</td></tr>
<tr><td>3 to 3.449</td><td>The curve splits in two</td><td>Period 2</td></tr>
<tr><td>3.449 to 3.544</td><td>Each branch splits again</td><td>Period 4</td></tr>
<tr><td>3.57 to 4</td><td>Grey smear with white gaps</td><td>Chaos with windows</td></tr>
<tr><td>Around 3.83</td><td>Three thin curves in a clear gap</td><td>Period-3 window</td></tr></table>

<h3>Self-similarity</h3>
<p>Zoom into a small piece of the diagram, for example one branch near $r = 3.55$, and stretch it to fill the screen. The same splitting pattern appears again: one curve splitting into two, then four, then a smear. Zoom into one of the three branches of the period-3 window, and you find a tiny copy of the whole diagram. The diagram is <b>self-similar</b>: made of smaller copies of itself. This is an early sign of fractals (Module 9) and of the universal constants of the next lesson.</p>

<h3>Things to notice</h3>
<ul><li>The edges of the chaotic band are sharp, and faint darker curves run through the band. These are the images of the map's maximum at $x = \frac12$, where orbits gather more often.</li>
<li>At the end of the period-3 window the band suddenly widens: a <b>crisis</b> (lesson 4).</li>
<li>At $r = 4$ the band fills the whole interval [0, 1].</li></ul>
<p>Use the sliders to zoom into a smaller range of $r$ and see the self-similarity for yourself.</p>
<p class="tip">Engineers draw the same kind of diagram from experiments: slowly change a setting (a voltage, a flow rate) and record the peaks of the measured signal at each setting. The diagram of a real circuit or dripping tap looks strikingly like the logistic one.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A bifurcation diagram plots long-run values of $x$ against the parameter $r$.</li>
<li>One branch = fixed point; $2^k$ branches = cycle; smear = chaos; gaps = windows.</li>
<li>Discard the transient before plotting.</li>
<li>The diagram is self-similar: zooming in reveals copies of the whole.</li></ul></div>`;

LECTURES.m4l3 = R`
<h3>A number that appears everywhere</h3>
<p>In 1975, Mitchell Feigenbaum was computing the period doublings of the logistic map on a pocket calculator. He noticed that the gaps between doublings shrink by almost the same factor each time. Let $r_k$ be the value of $r$ where the period becomes $2^k$:</p>
<table class="tbl"><tr><th>$k$</th><th>Period born</th><th>$r_k$</th><th>Gap to next</th><th>Ratio of gaps</th></tr>
<tr><td>1</td><td>2</td><td>3.000000</td><td>0.449490</td><td></td></tr>
<tr><td>2</td><td>4</td><td>3.449490</td><td>0.094600</td><td>$0.449490 / 0.094600 = 4.75$</td></tr>
<tr><td>3</td><td>8</td><td>3.544090</td><td>0.020317</td><td>4.66</td></tr>
<tr><td>4</td><td>16</td><td>3.564407</td><td>0.004352</td><td>4.67</td></tr>
<tr><td>5</td><td>32</td><td>3.568759</td><td></td><td></td></tr>
<tr><td>∞</td><td>chaos</td><td>3.569946</td><td></td><td></td></tr></table>
<p>The ratios close in on</p>
<p>$$\delta = \lim_{k\to\infty} \frac{r_k - r_{k-1}}{r_{k+1} - r_k} = 4.669201\ldots$$</p>

<h3>Predicting the onset of chaos</h3>
<p>If each gap is about $1/\delta$ of the one before, the gaps form a geometric series. After the doubling at $r_4 = 3.564407$, the remaining gaps add up to about</p>
<p>$$0.004352\left(1 + \frac1\delta + \frac1{\delta^2} + \dots\right) = 0.004352 \times \frac{\delta}{\delta - 1} \approx 0.004352 \times 1.2725 \approx 0.005538$$</p>
<p>So the onset of chaos is near $3.564407 + 0.005538 = 3.569945$, matching the true value 3.569946. Feigenbaum's constant lets you predict where chaos begins from just a few doublings.</p>

<h3>Universality</h3>
<p>Feigenbaum then tried a completely different map, $x_{n+1} = r\sin(\pi x_n)$. The $r_k$ values were different, but the ratio was again 4.669… This is <b>universality</b>: the same $\delta$ appears for <b>every</b> smooth map with a single rounded hump (a quadratic maximum). It does not depend on the details.</p>
<p>Even more striking, experiments confirmed it:</p>
<table class="tbl"><tr><th>Experiment</th><th>Measured δ</th></tr>
<tr><td>Convection in liquid helium (Libchaber, 1982)</td><td>about 4.4</td></tr>
<tr><td>Driven nonlinear diode circuit</td><td>about 4.3–4.7</td></tr>
<tr><td>Dripping tap, lasers, acoustic systems</td><td>close to 4.7</td></tr></table>
<p>Measuring only a few doublings is hard, so experimental values have errors, but they cluster around 4.67.</p>
<p>A second universal constant, $\alpha \approx 2.5029$, describes the sizes: each new pair of branches in the bifurcation diagram is about $1/\alpha$ as wide as the previous pair (and flipped upside down).</p>
<p class="key">Universality means that a fluid, a circuit and a population can share the same numbers on the way to chaos. Only the type of hump matters, not the physics. Feigenbaum explained it using renormalization, an idea borrowed from the physics of phase transitions.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The gaps between period doublings shrink by a factor $\delta \approx 4.669$.</li>
<li>Knowing $\delta$, you can predict the onset of chaos from a few doublings.</li>
<li>Universality: the same $\delta$ (and $\alpha \approx 2.503$) for every smooth one-hump map.</li>
<li>Experiments in fluids, circuits and lasers confirm it.</li></ul></div>`;

LECTURES.m4l4 = R`
<h3>Several roads lead to chaos</h3>
<p>Period doubling is not the only way a system becomes chaotic. Experiments show a few standard <b>routes</b>, and each leaves fingerprints you can recognise in measured data. Knowing them helps an engineer diagnose what is happening when a circuit, a motor or a fluid starts misbehaving.</p>
<table class="tbl"><tr><th>Route</th><th>What you see</th><th>Example</th></tr>
<tr><td>Period doubling (Feigenbaum)</td><td>Period 1 → 2 → 4 → 8 → … → chaos</td><td>Logistic map, dripping tap, driven pendulum</td></tr>
<tr><td>Intermittency (Pomeau–Manneville)</td><td>Long calm periodic phases interrupted by chaotic bursts</td><td>Just before the period-3 window; onset of turbulence</td></tr>
<tr><td>Quasi-periodicity (Ruelle–Takens)</td><td>One frequency, then two unrelated frequencies, then chaos</td><td>Convection in fluids</td></tr>
<tr><td>Crisis</td><td>A chaotic attractor suddenly grows, shrinks or vanishes</td><td>End of the period-3 window; the logistic map at $r = 4$</td></tr></table>

<h3>1. Period doubling</h3>
<p>You met it already: each cycle doubles its period, faster and faster, with gaps shrinking by $\delta \approx 4.669$. In a power spectrum (a graph of which frequencies are present), new peaks appear at half the previous frequency: $f$, then $f/2$, then $f/4$, …</p>

<h3>2. Intermittency</h3>
<p>Just below $r_c = 1 + \sqrt8 \approx 3.8284$, where the period-3 window opens, the logistic map behaves almost periodically with period 3 for long stretches ("laminar phases"), then bursts into chaos, then calms down again. At $r_c$ a saddle-node bifurcation creates the 3-cycle; just before it, the orbit passes slowly through the narrow gap where the 3-cycle is about to be born. The average laminar length grows as</p>
<p>$$\langle \ell \rangle \propto (r_c - r)^{-1/2}$$</p>
<p><b>Example.</b> If moving $r$ four times closer to $r_c$ (say from $r_c - 0.004$ to $r_c - 0.001$), the laminar phases become $\sqrt4 = 2$ times longer. Measuring how laminar length depends on the parameter is a test for this route.</p>

<h3>3. Quasi-periodicity</h3>
<p>A system first oscillates at one frequency $f_1$. A second, unrelated frequency $f_2$ appears (their ratio is irrational, so the combined motion never exactly repeats; in phase space it winds around a doughnut called a torus). Ruelle and Takens (1971) argued that a third frequency usually destroys the torus and produces a strange attractor. The spectrum shows sharp peaks at $f_1$, $f_2$ and their combinations, then turns broad.</p>

<h3>4. Crisis</h3>
<p>A chaotic attractor collides with an unstable orbit. It may suddenly <b>expand</b> (at the end of the period-3 window, the three thin bands merge into one wide band), or <b>disappear</b> (beyond $r = 4$, orbits escape to infinity). Just after a crisis, orbits linger near the old attractor for a long time before switching: another source of bursts.</p>
<table class="tbl"><tr><th>Fingerprint in data</th><th>Likely route</th></tr>
<tr><td>Spectrum peaks at $f$, $f/2$, $f/4$, …</td><td>Period doubling</td></tr>
<tr><td>Regular stretches with random-looking bursts, bursts more frequent as a setting changes</td><td>Intermittency</td></tr>
<tr><td>Two unrelated spectral peaks, then broadband noise</td><td>Quasi-periodicity</td></tr>
<tr><td>Sudden jump in the size of the irregular motion</td><td>Crisis</td></tr></table>
<p>Try $r = 3.8282$ in the explorer to see intermittency: long nearly period-3 stretches broken by bursts.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Main routes: period doubling, intermittency, quasi-periodicity, crisis.</li>
<li>Intermittency: laminar phases of mean length $\propto (r_c - r)^{-1/2}$.</li>
<li>Quasi-periodicity: two incommensurate frequencies on a torus, then chaos.</li>
<li>Each route has a recognisable signature in time series and spectra.</li></ul></div>`;
