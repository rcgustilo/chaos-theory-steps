/* Chaos Theory Steps — full lectures, part 1 (Module 1: Foundations; Module 2: Fixed points and stability).
   Each lecture replaces the short lesson text (see course.js). Written for a high school reader:
   simple words, every symbol explained, every formula worked out with numbers. */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m1l1 = R`
<h3>Disorder, or something stranger?</h3>
<p>In everyday speech, "chaos" means a mess: a traffic jam, a crowded market, a messy room. In science, <b>chaos</b> means something more precise and much more surprising. It describes behaviour that looks random but actually follows a fixed rule.</p>
<p>A chaotic system has three properties at the same time:</p>
<ul><li><b>Deterministic:</b> the future follows exactly from the present by a fixed rule. There is no dice-rolling and no randomness in the rule.</li>
<li><b>Aperiodic:</b> it never settles into a repeating cycle. It does not repeat itself exactly, no matter how long you wait.</li>
<li><b>Sensitive to initial conditions:</b> two starting points that differ by a tiny amount end up far apart. The difference grows exponentially (it roughly doubles, triples or more, again and again).</li></ul>
<p class="tip">Working definition (Strogatz): chaos is aperiodic long-term behaviour in a deterministic system that shows sensitive dependence on initial conditions.</p>

<h3>A rule with no randomness</h3>
<p>We write a rule for a system that changes in steps as</p>
<p>$$x_{n+1} = f(x_n)$$</p>
<p>Read it as: "the next state $x_{n+1}$ is a function $f$ of the current state $x_n$". The small number $n$ counts the steps (days, years, seconds).</p>
<p><b>Example.</b> Take the rule $f(x) = 4x(1-x)$ and start at $x_0 = 0.3$.</p>
<table class="tbl"><tr><th>Step $n$</th><th>Working</th><th>$x_n$</th></tr>
<tr><td>0</td><td>start</td><td>0.3</td></tr>
<tr><td>1</td><td>$4 \times 0.3 \times 0.7$</td><td>0.84</td></tr>
<tr><td>2</td><td>$4 \times 0.84 \times 0.16$</td><td>0.5376</td></tr>
<tr><td>3</td><td>$4 \times 0.5376 \times 0.4624$</td><td>0.9943</td></tr>
<tr><td>4</td><td>$4 \times 0.9943 \times 0.0057$</td><td>0.0225</td></tr></table>
<p>Anyone with a calculator gets exactly the same numbers. Yet the sequence jumps around with no pattern, and it never repeats. That is chaos: complete determinism, but behaviour that looks random.</p>

<h3>Random, periodic and chaotic side by side</h3>
<table class="tbl"><tr><th></th><th>Random</th><th>Periodic</th><th>Chaotic</th></tr>
<tr><td>Rule</td><td>Chance</td><td>Deterministic</td><td>Deterministic</td></tr>
<tr><td>Repeats?</td><td>No</td><td>Yes</td><td>No</td></tr>
<tr><td>Short-term prediction</td><td>Impossible</td><td>Easy</td><td>Possible</td></tr>
<tr><td>Long-term prediction</td><td>Impossible</td><td>Easy</td><td>Impossible in practice</td></tr></table>
<p>The last row is the key. A chaotic system can be predicted a little way ahead, because there is a rule. But since we never know the starting point perfectly, small errors grow until the prediction is useless. Weather is the famous example: forecasts are good for a few days, poor after two weeks.</p>

<h3>Where chaos appears</h3>
<ul><li>Weather and climate models.</li>
<li>A dripping tap: drops can fall at irregular intervals even when the flow is steady.</li>
<li>Heart rhythms and brain waves.</li>
<li>Insect and fish populations that boom and crash.</li>
<li>Electronic circuits, lasers and power converters.</li>
<li>The double pendulum, a toy you can build in an afternoon.</li></ul>
<p class="key">Chaos is not the absence of order. It is order so complicated that it looks like disorder. The rest of this course shows how simple rules produce it, how to measure it, and how engineers use it.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chaos = deterministic + aperiodic + sensitive to initial conditions.</li>
<li>A rule $x_{n+1} = f(x_n)$ can produce behaviour that looks random.</li>
<li>Chaotic systems allow short-term but not long-term prediction.</li>
<li>Chaos appears in weather, biology, circuits and mechanics.</li></ul></div>`;

LECTURES.m1l2 = R`
<h3>State and rule</h3>
<p>A <b>dynamical system</b> is anything that changes over time according to a rule. It has two parts:</p>
<ul><li>a <b>state</b>: the numbers that describe the system right now;</li>
<li>a <b>rule</b>: how the state changes as time passes.</li></ul>
<p>For a bank account, the state is the balance. For a pendulum, it is the angle and the speed. For the weather, it is temperature, pressure, wind and humidity at every place: millions of numbers.</p>

<h3>Two kinds of time</h3>
<p><b>Discrete time (maps).</b> The state jumps in steps: once a year, once a day, once per clock tick. The rule is called a <b>map</b> or an <b>iteration</b>:</p>
<p>$$x_{n+1} = f(x_n)$$</p>
<p><b>Continuous time (flows).</b> The state changes smoothly, like a ball rolling. The rule gives the <b>rate of change</b> and is called a <b>flow</b> or a differential equation:</p>
<p>$$\frac{dx}{dt} = \dot x = f(x)$$</p>
<p>The dot over $x$ means "rate of change with time". If $\dot x = 3$, then $x$ grows by 3 units per second.</p>
<table class="tbl"><tr><th>System</th><th>State</th><th>Type</th></tr>
<tr><td>Insect population counted each year</td><td>Population size $x_n$</td><td>Map</td></tr>
<tr><td>Pendulum</td><td>Angle and angular velocity $(\theta, \omega)$</td><td>Flow</td></tr>
<tr><td>RLC circuit</td><td>Capacitor voltage and inductor current</td><td>Flow</td></tr>
<tr><td>Digital filter in a phone</td><td>Stored samples</td><td>Map</td></tr>
<tr><td>Atmosphere (Lorenz model)</td><td>$(x, y, z)$</td><td>Flow</td></tr></table>

<h3>Orbits</h3>
<p>Start at $x_0$ and apply the rule again and again: $x_1 = f(x_0)$, $x_2 = f(x_1)$, and so on. The list $x_0, x_1, x_2, \dots$ is called an <b>orbit</b> or <b>trajectory</b>.</p>
<p><b>Example (map).</b> $f(x) = 0.5x + 2$, starting at $x_0 = 0$:</p>
<table class="tbl"><tr><th>$n$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>$x_n$</td><td>0</td><td>2</td><td>3</td><td>3.5</td><td>3.75</td><td>3.875</td></tr></table>
<p>The orbit creeps toward 4. At $x = 4$ the rule gives $0.5 \times 4 + 2 = 4$: the state no longer changes. Such a point is called a <b>fixed point</b> (Module 2).</p>
<p><b>Example (flow).</b> $\dot x = -0.5(x - 4)$ says: "move toward 4, at a speed proportional to the distance". Its solution from $x(0) = 0$ is $x(t) = 4 - 4e^{-0.5t}$. At $t = 2$: $x = 4 - 4e^{-1} \approx 2.53$. Again the orbit approaches 4, smoothly instead of in jumps.</p>

<h3>Why both kinds matter</h3>
<ul><li>Maps are easy to compute (one line of arithmetic per step) and already show chaos in one dimension.</li>
<li>Flows describe most physical systems (circuits, pendulums, fluids). They need at least three dimensions for chaos (Module 1, lesson 3).</li>
<li>The two are linked: sampling a flow at regular moments turns it into a map (the Poincaré section, Module 7).</li></ul>
<div class="derive"><h4>Key points</h4>
<ul><li>A dynamical system = a state + a rule for how it changes.</li>
<li>Maps: $x_{n+1} = f(x_n)$ (steps). Flows: $\dot x = f(x)$ (smooth change).</li>
<li>The sequence of states is the orbit or trajectory.</li>
<li>A point the rule leaves unchanged is a fixed point.</li></ul></div>`;

LECTURES.m1l3 = R`
<h3>A map of all possible states</h3>
<p>The <b>phase space</b> (also called state space) is an imaginary space whose points are all the possible states of a system. One point = one complete description of the system at one moment. As time passes, the point moves and traces a curve, the system's orbit.</p>
<p>Why is this useful? Instead of looking at many graphs of each variable against time, we see the whole behaviour as one shape. Rest states become points, repeating behaviour becomes loops, and chaos becomes a tangled but structured shape called a strange attractor.</p>

<h3>The pendulum in phase space</h3>
<p>A pendulum's state is its angle $\theta$ and its angular velocity $\omega = \dot\theta$. So its phase space is a plane with $\theta$ across and $\omega$ up. The rule is</p>
<p>$$\dot\theta = \omega, \qquad \dot\omega = -\frac{g}{L}\sin\theta$$</p>
<ul><li>The first equation says: the angle changes at the rate $\omega$ (that is what velocity means).</li>
<li>The second says: gravity pulls the bob back toward the bottom, harder when the angle is larger ($g$ is gravity, 9.81 m/s², and $L$ is the length).</li></ul>
<p><b>Following one swing.</b> Release the pendulum at 30° to the right:</p>
<table class="tbl"><tr><th>Moment</th><th>$\theta$</th><th>$\omega$</th><th>Point in phase space</th></tr>
<tr><td>Released</td><td>+30°</td><td>0</td><td>Far right, on the axis</td></tr>
<tr><td>Passing the bottom, moving left</td><td>0°</td><td>Most negative</td><td>Bottom centre</td></tr>
<tr><td>At the left end</td><td>−30°</td><td>0</td><td>Far left, on the axis</td></tr>
<tr><td>Passing the bottom, moving right</td><td>0°</td><td>Most positive</td><td>Top centre</td></tr></table>
<p>The point travels around a closed loop. Without friction it goes round the same loop forever. With friction, it spirals inward to the rest point $(0, 0)$.</p>

<h3>Dimension: how many numbers describe the state</h3>
<table class="tbl"><tr><th>System</th><th>Phase-space dimension</th><th>Can it be chaotic?</th></tr>
<tr><td>1D map $x_{n+1} = f(x_n)$</td><td>1</td><td>Yes, if $f$ folds (like the logistic map)</td></tr>
<tr><td>1D flow $\dot x = f(x)$</td><td>1</td><td>No: it can only move steadily up or down a line</td></tr>
<tr><td>2D flow (pendulum)</td><td>2</td><td>No (Poincaré–Bendixson theorem)</td></tr>
<tr><td>3D flow (Lorenz, Chua)</td><td>3</td><td>Yes</td></tr>
<tr><td>Driven pendulum</td><td>3 (θ, ω and the phase of the push)</td><td>Yes</td></tr></table>
<p><b>Why do flows need three dimensions?</b> Two trajectories of a flow can never cross: at a crossing point there would be two different futures from the same state, which the rule does not allow. In a line or a plane, this "no crossing" rule traps orbits: they can only settle to a point or go round a loop. In three dimensions, orbits can pass over and under each other, which leaves room to stretch and fold. Maps are different: they jump, so even one dimension is enough.</p>
<p class="key">Remember: autonomous flows need at least <b>three</b> dimensions to be chaotic; maps need only one (if they are non-invertible) or two (if invertible).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Phase space = the space of all possible states; an orbit is a curve in it.</li>
<li>Pendulum phase space: angle $\theta$ and angular velocity $\omega$.</li>
<li>Rest = a point; repeating motion = a closed loop; chaos = a strange attractor.</li>
<li>Flows need at least 3 dimensions for chaos, because trajectories cannot cross.</li></ul></div>`;

LECTURES.m1l4 = R`
<h3>From clockwork to chaos</h3>
<p>For two centuries after Isaac Newton, scientists believed that a universe ruled by exact laws must be predictable. Pierre-Simon Laplace (1814) imagined an intellect that knew every position and velocity: "nothing would be uncertain, and the future, like the past, would be present to its eyes." Chaos theory shows why that dream fails in practice, even when the laws are exact.</p>

<h3>The key discoveries</h3>
<table class="tbl"><tr><th>Year</th><th>Who</th><th>Discovery</th></tr>
<tr><td>1890</td><td>Henri Poincaré</td><td>While studying three bodies pulled by gravity (Sun, Earth, Moon), found orbits so tangled that they cannot be predicted. He wrote that small differences in initial conditions can produce very great ones in the final result.</td></tr>
<tr><td>1963</td><td>Edward Lorenz</td><td>Rounding 0.506127 to 0.506 in a weather model changed the forecast completely: the "butterfly effect".</td></tr>
<tr><td>1964</td><td>Oleksandr Sharkovskii</td><td>An ordering of periods for maps of an interval (Module 11).</td></tr>
<tr><td>1971</td><td>Ruelle and Takens</td><td>Proposed "strange attractors" as the explanation of turbulence.</td></tr>
<tr><td>1975</td><td>Li and Yorke</td><td>Paper "Period three implies chaos" gave the field its name.</td></tr>
<tr><td>1976</td><td>Robert May</td><td>Showed that the simple logistic map can be chaotic, in ecology.</td></tr>
<tr><td>1978</td><td>Mitchell Feigenbaum</td><td>Discovered the universal constant 4.669… in period doubling.</td></tr>
<tr><td>1980</td><td>Benoît Mandelbrot</td><td>Computer images of the Mandelbrot set; fractal geometry.</td></tr>
<tr><td>1981</td><td>Floris Takens</td><td>Showed how to rebuild an attractor from one measured signal.</td></tr>
<tr><td>1983</td><td>Leon Chua</td><td>A simple electronic circuit that is chaotic.</td></tr>
<tr><td>1990</td><td>Ott, Grebogi and Yorke; Pecora and Carroll</td><td>How to control chaos with tiny nudges; how to synchronize two chaotic circuits.</td></tr></table>

<h3>Why the computer mattered</h3>
<p>Poincaré saw chaos in 1890 but could only reason about it with pencil and paper. The field took off in the 1960s and 1970s because computers could iterate a rule millions of times and draw the result. Lorenz's discovery itself came from a computer: a Royal McBee LGP-30 that printed numbers with three decimals but stored six.</p>
<p><b>The rounding story in numbers.</b> The stored value 0.506127 and the typed value 0.506 differ by 0.000127, about 0.025%. If such an error doubles every 4 days of simulated weather, after 60 days it has been multiplied by $2^{15} \approx 33{,}000$, so an error of 0.000127 becomes about 4, larger than the variable itself. The two forecasts no longer have anything in common.</p>

<h3>The famous question</h3>
<p>Lorenz's 1972 talk was titled: "Predictability: Does the flap of a butterfly's wings in Brazil set off a tornado in Texas?" His answer was subtle: not that butterflies cause tornadoes, but that a system so sensitive cannot be predicted far ahead, because we can never measure every butterfly.</p>
<p class="key">The lesson of history: exact laws do not guarantee predictability. Chaos sets a practical limit on prediction that better computers cannot remove, only push back a little.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Poincaré (1890) first saw chaos in the three-body problem.</li>
<li>Lorenz (1963) rediscovered it in a weather model: the butterfly effect.</li>
<li>The 1970s brought the name "chaos", universality (Feigenbaum) and fractals (Mandelbrot).</li>
<li>Computers made chaos visible; deterministic laws do not guarantee predictability.</li></ul></div>`;

LECTURES.m2l1 = R`
<h3>States that do not change</h3>
<p>Before studying wild behaviour, we look for the simplest kind: states that stay put. A <b>fixed point</b> $x^*$ of a map is a state that the rule sends back to itself:</p>
<p>$$f(x^*) = x^*$$</p>
<p>If the system starts exactly at $x^*$, it stays there forever. A population at its fixed point neither grows nor shrinks; a thermostat at its fixed point holds the room temperature steady.</p>

<h3>Finding fixed points on a graph</h3>
<p>Draw the curve $y = f(x)$ and the diagonal line $y = x$. Where they cross, the output equals the input: that is a fixed point. A curve may cross the diagonal once, several times, or not at all.</p>

<h3>Finding fixed points with algebra</h3>
<p>Solve the equation $f(x) = x$. For the <b>logistic map</b> $f(x) = rx(1 - x)$, where $r$ is a growth parameter:</p>
<p>$$rx(1 - x) = x$$</p>
<ol><li>Move everything to one side: $rx(1 - x) - x = 0$.</li>
<li>Factor out $x$: $x\,[\,r(1 - x) - 1\,] = 0$.</li>
<li>So either $x = 0$, or $r(1 - x) = 1$, which gives $1 - x = \frac1r$.</li></ol>
<p>$$x^* = 0 \qquad\text{or}\qquad x^* = 1 - \frac{1}{r}$$</p>
<table class="tbl"><tr><th>$r$</th><th>$x^* = 1 - 1/r$</th><th>Check: $r x^*(1 - x^*)$</th></tr>
<tr><td>2</td><td>0.5</td><td>$2 \times 0.5 \times 0.5 = 0.5$ ✓</td></tr>
<tr><td>2.5</td><td>0.6</td><td>$2.5 \times 0.6 \times 0.4 = 0.6$ ✓</td></tr>
<tr><td>3.2</td><td>0.6875</td><td>$3.2 \times 0.6875 \times 0.3125 = 0.6875$ ✓</td></tr>
<tr><td>4</td><td>0.75</td><td>$4 \times 0.75 \times 0.25 = 0.75$ ✓</td></tr></table>
<p>For $r &lt; 1$, the second fixed point is negative, which makes no sense for a population, so only $x^* = 0$ (extinction) remains.</p>

<h3>Periodic points</h3>
<p>Sometimes a system does not stay put but returns to the same state after a few steps. A <b>periodic point</b> of period $k$ satisfies</p>
<p>$$f^{k}(x^*) = x^*$$</p>
<p>where $f^k$ means "apply $f$ $k$ times" (not "$f$ to the power $k$"), and $k$ is the smallest number that works. A period-2 point bounces between two values: $p \to q \to p \to q \dots$</p>
<p><b>Example.</b> For $f(x) = 1 - x$ (a simple flip), $f(0.2) = 0.8$ and $f(0.8) = 0.2$. So 0.2 and 0.8 form a period-2 orbit. The fixed point is $x^* = 0.5$, since $1 - 0.5 = 0.5$.</p>
<p class="key">Fixed points and periodic orbits are the "skeleton" of a dynamical system. Chaos, it turns out, is built from infinitely many periodic orbits that are all unstable.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A fixed point satisfies $f(x^*) = x^*$: on a graph, where $y = f(x)$ meets $y = x$.</li>
<li>Logistic map fixed points: $x^* = 0$ and $x^* = 1 - 1/r$.</li>
<li>A period-$k$ point satisfies $f^k(x^*) = x^*$ with $k$ smallest.</li>
<li>Always check a fixed point by putting it back into the rule.</li></ul></div>`;

LECTURES.m2l2 = R`
<h3>Balanced, but for how long?</h3>
<p>A pencil balanced on its tip is at a fixed point, and so is a pencil lying flat. The difference is what happens after a small nudge: the flat pencil stays, the balanced one falls. We say the first is <b>stable</b> and the second <b>unstable</b>. Only stable fixed points are seen in practice, because real systems are always being nudged.</p>

<h3>Zooming in: the linear approximation</h3>
<p>Start a tiny distance $\varepsilon_n$ away from a fixed point: $x_n = x^* + \varepsilon_n$. Near $x^*$, the curve $f$ looks like a straight line with slope $f'(x^*)$ (the derivative). So</p>
<p>$$x_{n+1} = f(x^* + \varepsilon_n) \approx f(x^*) + f'(x^*)\,\varepsilon_n = x^* + f'(x^*)\,\varepsilon_n$$</p>
<p>Comparing with $x_{n+1} = x^* + \varepsilon_{n+1}$ gives</p>
<p>$$\varepsilon_{n+1} \approx f'(x^*)\,\varepsilon_n$$</p>
<p>Each step <b>multiplies the error</b> by the same number, $f'(x^*)$. After $n$ steps, $\varepsilon_n \approx (f'(x^*))^n\,\varepsilon_0$.</p>
<p>$$|f'(x^*)| &lt; 1 \Rightarrow \text{stable}, \qquad |f'(x^*)| &gt; 1 \Rightarrow \text{unstable}$$</p>
<table class="tbl"><tr><th>Slope $f'(x^*)$</th><th>Error sequence from 0.01</th><th>Behaviour</th></tr>
<tr><td>0.5</td><td>0.01, 0.005, 0.0025, …</td><td>Stable, approaches from one side</td></tr>
<tr><td>−0.5</td><td>0.01, −0.005, 0.0025, …</td><td>Stable, flips side to side</td></tr>
<tr><td>2</td><td>0.01, 0.02, 0.04, …</td><td>Unstable, leaves steadily</td></tr>
<tr><td>−2</td><td>0.01, −0.02, 0.04, …</td><td>Unstable, leaves with growing swings</td></tr></table>
<p>A negative slope means the orbit jumps over the fixed point each step, so it oscillates. The size of the slope decides whether the jumps shrink or grow.</p>

<h3>The logistic map</h3>
<p>For $f(x) = rx(1 - x) = rx - rx^2$, the derivative is</p>
<p>$$f'(x) = r(1 - 2x)$$</p>
<table class="tbl"><tr><th>Fixed point</th><th>$f'(x^*)$</th><th>Stable when</th></tr>
<tr><td>$x^* = 0$</td><td>$r(1 - 0) = r$</td><td>$0 \le r &lt; 1$</td></tr>
<tr><td>$x^* = 1 - 1/r$</td><td>$r\big(1 - 2 + \frac2r\big) = 2 - r$</td><td>$|2 - r| &lt; 1$, so $1 &lt; r &lt; 3$</td></tr></table>
<p><b>Check at $r = 2.5$:</b> $f'(0.6) = 2.5 \times (1 - 1.2) = -0.5$. The size is below 1, so 0.6 is stable, and errors shrink by half each step while flipping sides.</p>
<p><b>At $r = 3.2$:</b> $f'(0.6875) = 2 - 3.2 = -1.2$. Errors grow by 20% per step: the fixed point is unstable, and the population can no longer settle.</p>
<p class="key">At $r = 3$ the slope is exactly −1. The fixed point is on the edge of stability, and just past it a new behaviour is born: a 2-cycle (Module 3). This "derivative passing through −1" is the signature of period doubling.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Near a fixed point, errors are multiplied by $f'(x^*)$ every step.</li>
<li>Maps: stable if $|f'(x^*)| &lt; 1$, unstable if $|f'(x^*)| &gt; 1$.</li>
<li>A negative slope gives side-to-side oscillation.</li>
<li>Logistic map: $x^* = 1 - 1/r$ is stable for $1 &lt; r &lt; 3$.</li></ul></div>`;

LECTURES.m2l3 = R`
<h3>Iteration you can see</h3>
<p>Calculating $x_1, x_2, x_3, \dots$ in a table works, but a picture shows the pattern at once. A <b>cobweb diagram</b> draws iteration on the graph of $y = f(x)$ together with the diagonal $y = x$.</p>
<ol><li>Start at $x_0$ on the horizontal axis. Go straight <b>up</b> (or down) to the curve. The height you reach is $f(x_0) = x_1$.</li>
<li>Go <b>across</b> to the diagonal. On the diagonal, height equals position, so you are now standing above $x_1$ on the horizontal axis.</li>
<li>Go up or down to the curve again to find $x_2$, then across to the diagonal, and repeat.</li></ol>
<p>The path of vertical and horizontal segments looks like a staircase or a spider's web, hence the name.</p>
<p>$$(x_n, x_n) \to (x_n, f(x_n)) \to (x_{n+1}, x_{n+1})$$</p>

<h3>Worked example at $r = 2.8$</h3>
<p>$f(x) = 2.8x(1 - x)$, start at $x_0 = 0.2$. The fixed point is $1 - 1/2.8 \approx 0.643$.</p>
<table class="tbl"><tr><th>Step</th><th>Up to the curve: $f(x)$</th><th>Across to the diagonal: new $x$</th></tr>
<tr><td>1</td><td>$2.8 \times 0.2 \times 0.8 = 0.448$</td><td>0.448</td></tr>
<tr><td>2</td><td>$2.8 \times 0.448 \times 0.552 = 0.692$</td><td>0.692</td></tr>
<tr><td>3</td><td>$2.8 \times 0.692 \times 0.308 = 0.597$</td><td>0.597</td></tr>
<tr><td>4</td><td>$2.8 \times 0.597 \times 0.403 = 0.674$</td><td>0.674</td></tr></table>
<p>The values jump above and below 0.643, closer each time. On the graph, the web winds inward like a spiral around the crossing point. The slope there is $2 - 2.8 = -0.8$: negative (so it spirals) and smaller than 1 in size (so it closes in).</p>

<h3>Reading cobwebs</h3>
<table class="tbl"><tr><th>Picture</th><th>Slope at the fixed point</th><th>Meaning</th></tr>
<tr><td>Staircase climbing into the crossing</td><td>Between 0 and 1</td><td>Stable, approached from one side</td></tr>
<tr><td>Spiral winding inward</td><td>Between −1 and 0</td><td>Stable, oscillating approach</td></tr>
<tr><td>Spiral winding outward to a box</td><td>Below −1</td><td>Unstable; orbit settles on a cycle</td></tr>
<tr><td>A box traced again and again</td><td>—</td><td>Period-2 (or longer) cycle</td></tr>
<tr><td>A tangled web that never closes</td><td>—</td><td>Chaos</td></tr></table>
<p>Try the explorer below with $r = 2.8$ (spiral in), $r = 3.2$ (a period-2 box), $r = 3.5$ (period 4, a double box) and $r = 3.9$ (chaos, a web that fills a region).</p>
<p class="tip">Cobwebs work for any map of one variable, not just the logistic map. Engineers use them to study iterative algorithms, for example to see whether a numerical method will converge.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Cobweb: up to the curve, across to the diagonal, repeat.</li>
<li>Fixed points are where the curve crosses the diagonal.</li>
<li>Staircases and inward spirals show stability; boxes show cycles; tangles show chaos.</li>
<li>The shape near a fixed point is set by the slope there.</li></ul></div>`;

LECTURES.m2l4 = R`
<h3>From steps to smooth change</h3>
<p>For a flow $\dot x = f(x)$, a fixed point (or <b>equilibrium</b>) is a state where the rate of change is zero:</p>
<p>$$f(x^*) = 0$$</p>
<p>Notice the difference from maps: there we solved $f(x) = x$; here we solve $f(x) = 0$.</p>

<h3>Stability in one dimension</h3>
<p>Let $\varepsilon$ be a small distance from $x^*$. Then $\dot\varepsilon \approx f'(x^*)\,\varepsilon$, whose solution is</p>
<p>$$\varepsilon(t) = \varepsilon_0\, e^{f'(x^*)\,t}$$</p>
<p>$$f'(x^*) &lt; 0 \Rightarrow \text{stable}, \qquad f'(x^*) &gt; 0 \Rightarrow \text{unstable}$$</p>
<p class="key">For <b>maps</b>, compare $|f'|$ with 1. For <b>flows</b>, compare $f'$ with 0. This is the most common mix-up in the subject.</p>
<p><b>Example: logistic growth.</b> $\dot x = x(1 - x)$. Fixed points: $x = 0$ and $x = 1$. The derivative is $f'(x) = 1 - 2x$: at 0 it is $+1$ (unstable), at 1 it is $-1$ (stable). A small population grows and levels off at 1.</p>

<h3>Two or more variables: the Jacobian</h3>
<p>With several variables $\dot x_i = f_i(x_1, \dots, x_n)$, the slope becomes a table of slopes, the <b>Jacobian matrix</b>:</p>
<p>$$J_{ij} = \frac{\partial f_i}{\partial x_j}\Big|_{x^*}$$</p>
<p>The symbol $\partial f_i / \partial x_j$ (a partial derivative) means "how fast $f_i$ changes when only $x_j$ changes". Small errors evolve like $e^{\lambda t}$, where the numbers $\lambda$ are the <b>eigenvalues</b> of $J$. The fixed point is stable if every eigenvalue has a negative real part.</p>
<p><b>The 2×2 shortcut.</b> For $J = \begin{pmatrix} a &amp; b \\ c &amp; d \end{pmatrix}$, let $\tau = a + d$ (the trace) and $\Delta = ad - bc$ (the determinant). The eigenvalues are $\lambda = \frac{\tau \pm \sqrt{\tau^2 - 4\Delta}}{2}$.</p>
<ul><li>Stable if $\tau &lt; 0$ and $\Delta &gt; 0$.</li>
<li>A spiral (oscillating) if $\tau^2 &lt; 4\Delta$.</li>
<li>A saddle if $\Delta &lt; 0$.</li></ul>
<table class="tbl"><tr><th>Eigenvalues</th><th>Type</th><th>Picture</th></tr>
<tr><td>Both real, negative</td><td>Stable node</td><td>Orbits flow straight in</td></tr>
<tr><td>Complex, negative real part</td><td>Stable spiral</td><td>Damped oscillation</td></tr>
<tr><td>Real, opposite signs</td><td>Saddle</td><td>In along one direction, out along another</td></tr>
<tr><td>Purely imaginary</td><td>Centre</td><td>Closed loops (no damping)</td></tr></table>

<h3>Worked example: a damped spring</h3>
<p>$\ddot x + 2\dot x + 5x = 0$. Write $v = \dot x$: then $\dot x = v$ and $\dot v = -5x - 2v$. The Jacobian is $\begin{pmatrix} 0 &amp; 1 \\ -5 &amp; -2 \end{pmatrix}$, so $\tau = -2$ and $\Delta = 0 \times (-2) - 1 \times (-5) = 5$.</p>
<p>Eigenvalues: $\lambda = \frac{-2 \pm \sqrt{4 - 20}}{2} = -1 \pm 2i$. The real part −1 means the motion dies away like $e^{-t}$; the imaginary part 2 means it oscillates with angular frequency 2 (period $\pi \approx 3.14$ s). A <b>stable spiral</b>: the spring bounces a few times and stops.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Equilibria of flows satisfy $f(x^*) = 0$.</li>
<li>1D flows: stable if $f'(x^*) &lt; 0$.</li>
<li>Higher dimensions: stable if all eigenvalues of the Jacobian have negative real parts.</li>
<li>2×2 test: stable if trace &lt; 0 and determinant &gt; 0; spiral if $\tau^2 &lt; 4\Delta$; saddle if $\Delta &lt; 0$.</li></ul></div>`;
