/* Chaos Theory Steps — lesson content, part 1 (modules 1–6). */
var R = String.raw;
var APP_TITLE = "Chaos Theory Steps", APP_KEY = "ctSteps.v1", APP_LOGO = "χ";
var MODULES = [];

MODULES.push({
  id: "m1", title: "Foundations", icon: "🌀",
  intro: "What chaos is (and isn't), and the language of dynamical systems.",
  lessons: [
    { id: "m1l1", title: "What is chaos?",
      body: R`<p>In everyday speech, “chaos” means disorder. In science, <b>chaos</b> means something more precise and more surprising: behaviour that is</p>
<ul><li><b>Deterministic</b>: future states follow exactly from the present by a fixed rule, with no randomness.</li>
<li><b>Aperiodic</b>: it never settles into a repeating cycle.</li>
<li><b>Sensitive to initial conditions</b>: tiny differences in the starting point grow exponentially, so long-term prediction is impossible in practice.</li></ul>
<p>A working definition (Strogatz):</p>
<p class="tip">Chaos is aperiodic long-term behaviour in a deterministic system that exhibits sensitive dependence on initial conditions.</p>
<table class="tbl"><tr><th></th><th>Random</th><th>Periodic</th><th>Chaotic</th></tr>
<tr><td>Rule</td><td>Chance</td><td>Deterministic</td><td>Deterministic</td></tr>
<tr><td>Repeats?</td><td>No</td><td>Yes</td><td>No</td></tr>
<tr><td>Short-term prediction</td><td>Impossible</td><td>Easy</td><td>Possible</td></tr>
<tr><td>Long-term prediction</td><td>Impossible</td><td>Easy</td><td>Impossible</td></tr></table>
<p>Examples: weather, dripping taps, heart rhythms, population booms and busts, electronic circuits, and the double pendulum.</p>`,
      formulas: [{ name: "Deterministic rule (discrete time)", tex: R`x_{n+1} = f(x_n)` }],
      quiz: [
        { q: "Which property is NOT part of the definition of chaos?", options: ["Deterministic", "Aperiodic", "Sensitive to initial conditions", "Driven by random noise"], a: 3, why: "Chaos arises in deterministic systems: no randomness is needed." },
        { q: "Chaotic systems are predictable…", options: ["Never", "In the short term but not the long term", "Only in the long term", "Always"], a: 1, why: "Errors grow exponentially, so prediction works only over short horizons." }
      ] },
    { id: "m1l2", title: "Dynamical systems",
      body: R`<p>A <b>dynamical system</b> has a <b>state</b> (the numbers that describe it now) and a <b>rule</b> that says how the state changes with time.</p>
<p><b>Discrete time</b> (maps, iterations): the state jumps in steps.</p>
$$x_{n+1} = f(x_n)$$
<p><b>Continuous time</b> (flows, differential equations): the state changes smoothly.</p>
$$\frac{dx}{dt} = \dot x = f(x)$$
<table class="tbl"><tr><th>System</th><th>State</th><th>Type</th></tr>
<tr><td>Population of insects each year</td><td>Population size $x_n$</td><td>Map</td></tr>
<tr><td>Pendulum</td><td>Angle and angular velocity $(\theta,\omega)$</td><td>Flow</td></tr>
<tr><td>RLC circuit</td><td>Capacitor voltage and inductor current</td><td>Flow</td></tr>
<tr><td>Atmosphere (Lorenz model)</td><td>$(x,y,z)$</td><td>Flow</td></tr></table>
<p>The sequence of states $x_0, x_1, x_2, \dots$ starting from $x_0$ is called an <b>orbit</b> or <b>trajectory</b>.</p>`,
      formulas: [{ name: "Map (discrete time)", tex: R`x_{n+1}=f(x_n)` }, { name: "Flow (continuous time)", tex: R`\dot x = f(x)` }],
      quiz: [
        { q: "An insect population counted once a year is best modelled as a…", options: ["Map (discrete time)", "Flow (continuous time)", "Random walk", "Static equation"], a: 0, why: "Measurements arrive in yearly steps, so a map is natural." },
        { q: "The sequence x₀, x₁, x₂, … is called the…", options: ["Attractor", "Orbit (trajectory)", "Bifurcation", "Lyapunov exponent"], a: 1, why: "It is the orbit starting from x₀." }
      ] },
    { id: "m1l3", title: "Phase space",
      body: R`<p>The <b>phase space</b> (or state space) is the space of all possible states. Each point is one complete state; as time passes, the state traces a curve in phase space.</p>
<p>For a pendulum, phase space is the plane with axes $\theta$ (angle) and $\omega = \dot\theta$ (angular velocity). A frictionless pendulum traces closed loops; a damped one spirals into the rest point $(0,0)$.</p>
<p>The <b>dimension</b> of phase space is the number of variables needed to describe the state:</p>
<table class="tbl"><tr><th>System</th><th>Phase-space dimension</th><th>Can it be chaotic?</th></tr>
<tr><td>1D map $x_{n+1}=f(x_n)$</td><td>1</td><td>Yes (if $f$ is non-invertible, like the logistic map)</td></tr>
<tr><td>1D flow $\dot x = f(x)$</td><td>1</td><td>No</td></tr>
<tr><td>2D flow (pendulum)</td><td>2</td><td>No (Poincaré–Bendixson)</td></tr>
<tr><td>3D flow (Lorenz, Chua)</td><td>3</td><td>Yes</td></tr>
<tr><td>Driven pendulum</td><td>3 (θ, ω, time phase)</td><td>Yes</td></tr></table>
<p>Keep this table in mind: autonomous flows need at least <b>three</b> dimensions to be chaotic.</p>`,
      formulas: [{ name: "Pendulum in phase space", tex: R`\dot\theta=\omega,\quad \dot\omega=-\tfrac{g}{L}\sin\theta` }],
      quiz: [
        { q: "What are the axes of a pendulum's phase space?", options: ["Time and angle", "Angle and angular velocity", "Length and mass", "x and y position only"], a: 1, why: "Angle and angular velocity together fix the pendulum's state." },
        { q: "The minimum dimension for chaos in an autonomous continuous flow is…", options: ["1", "2", "3", "4"], a: 2, why: "Poincaré–Bendixson rules out chaos in 1D and 2D flows." }
      ] },
    { id: "m1l4", title: "A short history",
      body: R`<table class="tbl"><tr><th>Year</th><th>Who</th><th>Discovery</th></tr>
<tr><td>1890</td><td>Henri Poincaré</td><td>Found that the three-body problem has orbits too tangled to predict</td></tr>
<tr><td>1963</td><td>Edward Lorenz</td><td>Rounding 0.506127 to 0.506 in a weather model changed the forecast completely: the “butterfly effect”</td></tr>
<tr><td>1975</td><td>Li &amp; Yorke</td><td>Paper “Period three implies chaos” gave the field its name</td></tr>
<tr><td>1976</td><td>Robert May</td><td>Showed the simple logistic map can be chaotic, in ecology</td></tr>
<tr><td>1978</td><td>Mitchell Feigenbaum</td><td>Discovered the universal constant 4.669… in period doubling</td></tr>
<tr><td>1980</td><td>Benoît Mandelbrot</td><td>Computer images of the Mandelbrot set; fractal geometry</td></tr>
<tr><td>1983</td><td>Leon Chua</td><td>A simple electronic circuit that is chaotic</td></tr>
<tr><td>1990</td><td>Ott, Grebogi &amp; Yorke</td><td>Showed how to control chaos with tiny nudges</td></tr></table>
<p>Lorenz's famous talk title (1972) asked: “Does the flap of a butterfly's wings in Brazil set off a tornado in Texas?”</p>`,
      formulas: [],
      quiz: [
        { q: "Who discovered the butterfly effect while modelling weather?", options: ["Poincaré", "Lorenz", "Mandelbrot", "Feigenbaum"], a: 1, why: "Edward Lorenz, in 1963." },
        { q: "Which electronic circuit is a classic chaotic system?", options: ["RC low-pass filter", "Chua's circuit", "Voltage divider", "Full-wave rectifier"], a: 1, why: "Chua's circuit (1983) is the textbook chaotic circuit." }
      ] }
  ]
});

MODULES.push({
  id: "m2", title: "Fixed Points & Stability", icon: "🎯",
  intro: "Where systems settle, and whether they stay there when nudged.",
  lessons: [
    { id: "m2l1", title: "Fixed points of maps",
      body: R`<p>A <b>fixed point</b> $x^*$ of a map is a state that does not change:</p>
$$f(x^*) = x^*$$
<p>Graphically, fixed points are where the curve $y=f(x)$ crosses the diagonal $y=x$.</p>
<p><b>Example:</b> the logistic map $f(x)=r x(1-x)$. Solve $r x(1-x)=x$:</p>
$$x^* = 0 \qquad\text{or}\qquad x^* = 1 - \frac{1}{r}$$
<p>With $r=2.5$: $x^* = 1 - 0.4 = 0.6$. Check: $2.5 \times 0.6 \times 0.4 = 0.6$ ✓.</p>
<p>A <b>periodic point</b> of period $k$ satisfies $f^k(x^*) = x^*$ (apply $f$ $k$ times and come back), with $k$ the smallest such number.</p>`,
      formulas: [{ name: "Fixed point", tex: R`f(x^*)=x^*` }, { name: "Logistic fixed points", tex: R`x^*=0,\ \ x^*=1-\tfrac1r` }, { name: "Period-k point", tex: R`f^{k}(x^*)=x^*` }],
      quiz: [
        { q: "Graphically, fixed points are where y = f(x) meets…", options: ["The x-axis", "The line y = x", "The y-axis", "Its maximum"], a: 1, why: "f(x*) = x* means the point lies on the diagonal." },
        { q: "For the logistic map with r = 4, the non-zero fixed point is…", options: ["0.25", "0.5", "0.75", "1"], a: 2, why: "1 − 1/4 = 0.75." }
      ] },
    { id: "m2l2", title: "Stability of fixed points",
      body: R`<p>A fixed point is <b>stable</b> if nearby orbits move toward it, and <b>unstable</b> if they move away. Linearize: write $x_n = x^* + \varepsilon_n$. Then</p>
$$\varepsilon_{n+1} \approx f'(x^*)\,\varepsilon_n$$
<p>so the error is multiplied by $f'(x^*)$ every step:</p>
$$|f'(x^*)| < 1 \Rightarrow \text{stable},\qquad |f'(x^*)| > 1 \Rightarrow \text{unstable}$$
<p>If $f'(x^*)<0$, orbits approach (or leave) by <b>oscillating</b> from side to side.</p>
<p><b>Logistic map:</b> $f'(x) = r(1-2x)$.</p>
<table class="tbl"><tr><th>Fixed point</th><th>$f'(x^*)$</th><th>Stable when</th></tr>
<tr><td>$x^*=0$</td><td>$r$</td><td>$0 \le r < 1$</td></tr>
<tr><td>$x^*=1-1/r$</td><td>$2-r$</td><td>$1 < r < 3$</td></tr></table>
<p>At $r=3$, $f'(x^*) = -1$: the fixed point loses stability, and something new is born (Module 3).</p>`,
      formulas: [{ name: "Linearized error", tex: R`\varepsilon_{n+1}\approx f'(x^*)\,\varepsilon_n` }, { name: "Stability test (maps)", tex: R`|f'(x^*)|<1` }, { name: "Logistic derivative", tex: R`f'(x)=r(1-2x)` }],
      quiz: [
        { q: "For a map, a fixed point is stable if…", options: ["f'(x*) > 0", "|f'(x*)| < 1", "|f'(x*)| > 1", "f(x*) = 0"], a: 1, why: "Errors shrink when multiplied by a number of size below 1." },
        { q: "For r = 2.5, is the logistic fixed point 0.6 stable?", options: ["Yes, f' = −0.5", "No, f' = 2.5", "No, f' = −1.5", "Cannot tell"], a: 0, why: "f'(0.6) = 2.5(1 − 1.2) = −0.5, and |−0.5| < 1." }
      ] },
    { id: "m2l3", title: "Cobweb diagrams",
      body: R`<p>A <b>cobweb diagram</b> shows iteration graphically:</p>
<ol><li>Start at $x_0$ on the horizontal axis; go up to the curve to find $f(x_0)=x_1$.</li>
<li>Go across to the diagonal $y=x$ (this moves $x_1$ back to the horizontal axis).</li>
<li>Go up or down to the curve again for $x_2$, and repeat.</li></ol>
<p>Converging spirals or staircases show a stable fixed point; boxes that repeat show a cycle; a tangled web that never closes shows chaos.</p>
<p>Try $r = 2.8$ (spiral in), $r = 3.2$ (a period-2 box), $r = 3.5$ (period 4) and $r = 3.9$ (chaos).</p>`,
      widget: "cobweb", widgetOpts: { r: 2.8 },
      formulas: [{ name: "Cobweb step", tex: R`(x_n, x_n)\to(x_n, f(x_n))\to(x_{n+1}, x_{n+1})` }],
      quiz: [
        { q: "In a cobweb diagram, moving horizontally to the diagonal…", options: ["Computes f(x)", "Turns the output x_{n+1} into the next input", "Finds the derivative", "Resets to x₀"], a: 1, why: "The diagonal y = x copies the output onto the input axis." },
        { q: "A cobweb that spirals into a point shows…", options: ["Chaos", "A stable fixed point approached with oscillation", "Period 2", "An unstable fixed point"], a: 1, why: "Spiralling in means f'(x*) is between −1 and 0." }
      ] },
    { id: "m2l4", title: "Stability in continuous time",
      body: R`<p>For a flow $\dot x = f(x)$, fixed points (equilibria) satisfy $f(x^*)=0$. Linearizing gives $\dot\varepsilon = f'(x^*)\,\varepsilon$, so $\varepsilon(t) = \varepsilon_0 e^{f'(x^*)t}$:</p>
$$f'(x^*) < 0 \Rightarrow \text{stable},\qquad f'(x^*) > 0 \Rightarrow \text{unstable}$$
<p>Note the difference: for <b>maps</b> compare $|f'|$ with 1; for <b>flows</b> compare $f'$ with 0.</p>
<p>In two or more dimensions, use the <b>Jacobian matrix</b> $J$ of partial derivatives and its eigenvalues $\lambda_i$:</p>
$$J_{ij} = \frac{\partial f_i}{\partial x_j}\Big|_{x^*},\qquad \text{stable if } \operatorname{Re}(\lambda_i) < 0\ \ \forall i$$
<p>For a 2×2 system, with $\tau = \operatorname{tr}J$ and $\Delta = \det J$: stable if $\tau < 0$ and $\Delta > 0$; a spiral if $\tau^2 < 4\Delta$; a saddle if $\Delta<0$.</p>
<table class="tbl"><tr><th>Eigenvalues</th><th>Type</th></tr>
<tr><td>Both real, negative</td><td>Stable node</td></tr>
<tr><td>Complex, negative real part</td><td>Stable spiral (damped oscillation)</td></tr>
<tr><td>Real, opposite signs</td><td>Saddle</td></tr>
<tr><td>Purely imaginary</td><td>Centre (closed orbits)</td></tr></table>`,
      formulas: [{ name: "Stability test (flows, 1D)", tex: R`f'(x^*)<0` }, { name: "Jacobian", tex: R`J_{ij}=\partial f_i/\partial x_j` }, { name: "2D stability", tex: R`\operatorname{tr}J<0,\ \ \det J>0` }],
      quiz: [
        { q: R`For $\dot x = x(1-x)$, is the fixed point $x^*=1$ stable?`, options: ["Yes, f'(1) = −1 < 0", "No, f'(1) = 1", "No, it is not a fixed point", "Only for maps"], a: 0, why: R`$f'(x) = 1-2x$, so $f'(1) = -1 < 0$.` },
        { q: "A 2D equilibrium with eigenvalues −1 ± 2i is a…", options: ["Saddle", "Stable spiral", "Unstable node", "Centre"], a: 1, why: "Complex eigenvalues with negative real part give a decaying oscillation." }
      ] }
  ]
});

MODULES.push({
  id: "m3", title: "The Logistic Map", icon: "🐇",
  intro: "One line of algebra that contains the whole route from order to chaos.",
  lessons: [
    { id: "m3l1", title: "A simple population model",
      body: R`<p>Robert May (1976) studied the <b>logistic map</b>, a model of a population with limited resources:</p>
$$x_{n+1} = r\,x_n\,(1 - x_n),\qquad 0 \le x_n \le 1,\ \ 0 \le r \le 4$$
<p>Here $x_n$ is the population as a fraction of the maximum, and $r$ is the growth rate. The factor $r x_n$ is growth; $(1-x_n)$ is crowding, which slows growth as the population fills its space.</p>
<p>May's message to scientists: “Simple mathematical models with very complicated dynamics.” Even this one-line rule can be chaotic.</p>
<p>Use the explorer below. Change $r$ and watch the time series. Try $r = 2.5$, $3.2$, $3.5$, $3.83$ and $3.9$.</p>`,
      widget: "timeseries", widgetOpts: { r: 2.5 },
      formulas: [{ name: "Logistic map", tex: R`x_{n+1}=r\,x_n(1-x_n)` }],
      quiz: [
        { q: R`In the logistic map, the factor $(1-x_n)$ represents…`, options: ["Random shocks", "Crowding / limited resources", "Births only", "Time delay"], a: 1, why: "It reduces growth as the population approaches its maximum." },
        { q: "With r = 2, x₀ = 0.5, what is x₁?", options: ["0.25", "0.5", "1", "0.75"], a: 1, why: "2 × 0.5 × 0.5 = 0.5: it is already the fixed point 1 − 1/2." }
      ] },
    { id: "m3l2", title: "Regimes of behaviour",
      body: R`<p>As $r$ increases, the long-term behaviour changes:</p>
<table class="tbl"><tr><th>Range of r</th><th>Long-term behaviour</th></tr>
<tr><td>$0 < r < 1$</td><td>Extinction: $x_n \to 0$</td></tr>
<tr><td>$1 < r < 3$</td><td>Settles to $x^* = 1-1/r$</td></tr>
<tr><td>$3 < r < 3.449$</td><td>Period 2: alternates between two values</td></tr>
<tr><td>$3.449 < r < 3.544$</td><td>Period 4</td></tr>
<tr><td>$3.544 < r < 3.5699$</td><td>Period 8, 16, 32, … (faster and faster)</td></tr>
<tr><td>$r > 3.5699$</td><td>Mostly chaos, with periodic windows</td></tr>
<tr><td>$r \approx 3.828$</td><td>Period-3 window (starts at $1+\sqrt8$)</td></tr>
<tr><td>$r = 4$</td><td>Fully developed chaos on [0, 1]</td></tr></table>
<p>The point $r_\infty \approx 3.5699456$ where period doubling accumulates is the <b>onset of chaos</b>.</p>`,
      widget: "timeseries", widgetOpts: { r: 3.5 },
      formulas: [{ name: "Onset of chaos", tex: R`r_\infty\approx 3.5699456` }, { name: "Period-3 window starts", tex: R`r=1+\sqrt8\approx 3.8284` }],
      quiz: [
        { q: "For r = 3.2, the logistic map settles into…", options: ["A fixed point", "A period-2 cycle", "Chaos", "Extinction"], a: 1, why: "3 < 3.2 < 3.449 gives period 2." },
        { q: "The onset of chaos in the logistic map is at about…", options: ["r = 3", "r = 3.449", "r = 3.5699", "r = 4"], a: 2, why: "Period doubling accumulates at r∞ ≈ 3.5699." }
      ] },
    { id: "m3l3", title: "Period 2 born at r = 3",
      body: R`<p>At $r = 3$ the fixed point has $f'(x^*) = 2 - r = -1$. Just past this, it becomes unstable and a stable <b>2-cycle</b> appears: two points $p, q$ with $f(p) = q$ and $f(q) = p$.</p>
<p>Solving $f(f(x)) = x$ and removing the fixed points gives:</p>
$$p,q = \frac{r+1 \pm \sqrt{(r-3)(r+1)}}{2r}$$
<p>The cycle is stable while the product of slopes along it has size below 1:</p>
$$\left|f'(p)\,f'(q)\right| < 1 \iff 3 < r < 1+\sqrt6 \approx 3.449$$
<p><b>Example:</b> $r = 3.2$: $\sqrt{(0.2)(4.2)} = 0.9165$, so $p = (4.2 + 0.9165)/6.4 \approx 0.7995$ and $q \approx 0.5130$.</p>
<p>This is a <b>period-doubling (flip) bifurcation</b>: the derivative passes through −1 and the period doubles.</p>`,
      widget: "cobweb", widgetOpts: { r: 3.2 },
      formulas: [{ name: "2-cycle of the logistic map", tex: R`p,q=\dfrac{r+1\pm\sqrt{(r-3)(r+1)}}{2r}` }, { name: "Cycle stability", tex: R`\left|\prod_{i=1}^{k} f'(x_i)\right|<1` }],
      quiz: [
        { q: "At a period-doubling bifurcation, the derivative at the fixed point passes through…", options: ["0", "+1", "−1", "∞"], a: 2, why: "f'(x*) = −1 marks a flip (period-doubling) bifurcation." },
        { q: "The 2-cycle is stable until r = 1 + √6 ≈ …", options: ["3.0", "3.449", "3.57", "3.83"], a: 1, why: "1 + √6 ≈ 3.449, where period 4 appears." }
      ] },
    { id: "m3l4", title: "Chaos at r = 4",
      body: R`<p>At $r=4$ the logistic map is fully chaotic, and it can be solved exactly. Substitute $x_n = \sin^2(\pi \theta_n)$:</p>
$$x_{n+1} = 4\sin^2(\pi\theta_n)\cos^2(\pi\theta_n) = \sin^2(2\pi\theta_n) \ \Rightarrow\ \theta_{n+1} = 2\theta_n \pmod 1$$
<p>So the logistic map at $r=4$ is the <b>doubling map</b> in disguise. Doubling shifts the binary digits of $\theta$ left by one place each step:</p>
$$\theta = 0.b_1b_2b_3\ldots_2 \ \to\ 0.b_2b_3b_4\ldots_2$$
<p>An error in the 50th binary digit reaches the first digit after 50 steps. That is sensitive dependence in its purest form: each step <b>doubles</b> the error, so the Lyapunov exponent (Module 5) is $\ln 2$.</p>`,
      widget: "timeseries", widgetOpts: { r: 4 },
      formulas: [{ name: "Conjugacy at r = 4", tex: R`x_n=\sin^2(\pi\theta_n),\ \ \theta_{n+1}=2\theta_n \bmod 1` }, { name: "Exact solution", tex: R`x_n=\sin^2\!\big(2^n \arcsin\sqrt{x_0}\big)` }],
      quiz: [
        { q: "At r = 4, the logistic map is equivalent to…", options: ["A fixed point", "The doubling map θ → 2θ mod 1", "A random number generator", "A period-3 cycle"], a: 1, why: R`The substitution $x=\sin^2(\pi\theta)$ turns it into doubling.` },
        { q: "In the doubling map, an initial error…", options: ["Halves each step", "Doubles each step", "Stays the same", "Disappears"], a: 1, why: "Each step multiplies differences by 2." }
      ] }
  ]
});

MODULES.push({
  id: "m4", title: "Bifurcations", icon: "🌿",
  intro: "How the character of a system changes suddenly as a parameter is turned.",
  lessons: [
    { id: "m4l1", title: "What is a bifurcation?",
      body: R`<p>A <b>bifurcation</b> is a qualitative change in a system's behaviour as a parameter crosses a critical value: fixed points appear, disappear, or change stability, or cycles are born.</p>
<p>Engineering examples: a beam that suddenly buckles under increasing load; a circuit that starts to oscillate when gain passes a threshold; a laser that begins lasing above a threshold current.</p>
<p>The basic one-dimensional bifurcations of flows have simple <b>normal forms</b>:</p>
<table class="tbl"><tr><th>Type</th><th>Normal form</th><th>What happens as r increases through 0</th></tr>
<tr><td>Saddle-node</td><td>$\dot x = r + x^2$</td><td>Two fixed points collide and vanish</td></tr>
<tr><td>Transcritical</td><td>$\dot x = r x - x^2$</td><td>Two fixed points exchange stability</td></tr>
<tr><td>Pitchfork (supercritical)</td><td>$\dot x = r x - x^3$</td><td>One stable point splits into two stable points</td></tr>
<tr><td>Hopf (2D)</td><td>$\dot z = (\mu + i\omega) z - |z|^2 z$</td><td>A stable point gives birth to a limit cycle (oscillation)</td></tr></table>`,
      formulas: [{ name: "Saddle-node", tex: R`\dot x=r+x^2` }, { name: "Transcritical", tex: R`\dot x=rx-x^2` }, { name: "Pitchfork", tex: R`\dot x=rx-x^3` }],
      quiz: [
        { q: "In a saddle-node bifurcation, fixed points…", options: ["Exchange stability", "Collide and disappear", "Split into three", "Become chaotic"], a: 1, why: "Two fixed points merge and vanish." },
        { q: "A circuit beginning to oscillate as gain increases is typically a…", options: ["Hopf bifurcation", "Saddle-node", "Transcritical", "No bifurcation"], a: 0, why: "A Hopf bifurcation creates a limit cycle (oscillation)." }
      ] },
    { id: "m4l2", title: "The bifurcation diagram",
      body: R`<p>A <b>bifurcation diagram</b> plots the long-term values of $x$ (after transients die out) against the parameter $r$.</p>
<ul><li>One branch: a stable fixed point.</li>
<li>Two branches: a 2-cycle. Four branches: a 4-cycle, and so on.</li>
<li>A dense band: chaos.</li>
<li>Clear gaps inside the bands: <b>periodic windows</b> (the largest is period 3 near $r = 3.83$).</li></ul>
<p>Use the sliders to zoom into a smaller range of $r$. The same branching pattern reappears at smaller and smaller scales: the diagram is <b>self-similar</b>, an early hint of fractals.</p>`,
      widget: "bifurcation", widgetOpts: {},
      formulas: [{ name: "What is plotted", tex: R`\{x_n : n > N_{\text{transient}}\}\ \text{vs.}\ r` }],
      quiz: [
        { q: "In a bifurcation diagram, four branches at a value of r mean…", options: ["Four fixed points", "A period-4 cycle", "Chaos", "Four parameters"], a: 1, why: "The orbit visits four values in turn." },
        { q: "A periodic window is…", options: ["A range of r inside chaos where the orbit is periodic", "The start of the diagram", "A rounding error", "Where x = 0"], a: 0, why: "Windows like period 3 appear inside the chaotic region." }
      ] },
    { id: "m4l3", title: "Feigenbaum's universal constant",
      body: R`<p>Let $r_k$ be the parameter value where the period doubles to $2^k$. The gaps between doublings shrink geometrically:</p>
$$\delta = \lim_{k\to\infty} \frac{r_k - r_{k-1}}{r_{k+1} - r_k} = 4.669201\ldots$$
<table class="tbl"><tr><th>k</th><th>Period born</th><th>$r_k$</th></tr>
<tr><td>1</td><td>2</td><td>3.000000</td></tr><tr><td>2</td><td>4</td><td>3.449490</td></tr>
<tr><td>3</td><td>8</td><td>3.544090</td></tr><tr><td>4</td><td>16</td><td>3.564407</td></tr>
<tr><td>5</td><td>32</td><td>3.568759</td></tr><tr><td>∞</td><td>chaos</td><td>3.569946</td></tr></table>
<p>Check: $(3.449490-3)/(3.544090-3.449490) \approx 4.75$, and $(3.544090-3.449490)/(3.564407-3.544090) \approx 4.66$. The ratio is closing in on 4.669.</p>
<p>The amazing part is <b>universality</b>: the same δ appears for <b>any</b> smooth map with a single hump, and in real experiments with fluids, lasers and electronic circuits. A second constant, $\alpha \approx 2.5029$, describes how the branch widths shrink.</p>`,
      formulas: [{ name: "Feigenbaum δ", tex: R`\delta=\lim\frac{r_k-r_{k-1}}{r_{k+1}-r_k}\approx 4.6692` }, { name: "Feigenbaum α", tex: R`\alpha\approx 2.5029` }],
      quiz: [
        { q: "Feigenbaum's δ is approximately…", options: ["2.718", "3.1416", "4.669", "1.618"], a: 2, why: "δ ≈ 4.669201." },
        { q: "Universality means δ…", options: ["Only applies to the logistic map", "Is the same for a wide class of systems", "Changes with r", "Is random"], a: 1, why: "It appears in many maps and physical experiments." }
      ] },
    { id: "m4l4", title: "Routes to chaos",
      body: R`<p>Systems reach chaos along a few standard <b>routes</b>, and each leaves fingerprints you can recognise in experiments:</p>
<table class="tbl"><tr><th>Route</th><th>What you see</th><th>Example</th></tr>
<tr><td>Period doubling (Feigenbaum)</td><td>Period 1 → 2 → 4 → 8 → … → chaos</td><td>Logistic map, dripping tap, driven pendulum</td></tr>
<tr><td>Intermittency (Pomeau–Manneville)</td><td>Long calm periodic phases interrupted by chaotic bursts</td><td>Near the edge of the period-3 window; turbulence onset</td></tr>
<tr><td>Quasi-periodicity (Ruelle–Takens)</td><td>One frequency, then two incommensurate frequencies, then chaos</td><td>Convection in fluids</td></tr>
<tr><td>Crisis</td><td>A chaotic attractor suddenly grows, shrinks or vanishes</td><td>Logistic map at r = 4</td></tr></table>
<p>Near a period-3 window, the time series stays nearly periodic for long stretches (“laminar” phases) and then bursts. The average laminar length grows as</p>
$$\langle \ell \rangle \propto (r_c - r)^{-1/2}$$
<p>as $r$ approaches the window's start $r_c$.</p>`,
      widget: "timeseries", widgetOpts: { r: 3.8282, n: 200 },
      formulas: [{ name: "Intermittency scaling", tex: R`\langle \ell\rangle \propto (r_c-r)^{-1/2}` }],
      quiz: [
        { q: "Long calm phases interrupted by bursts describe which route?", options: ["Period doubling", "Intermittency", "Quasi-periodicity", "Saddle-node only"], a: 1, why: "That is intermittency." },
        { q: "The period-doubling route goes…", options: ["1 → 3 → 9", "1 → 2 → 4 → 8 → chaos", "chaos → 1", "1 → 2 → 3 → 4"], a: 1, why: "Each bifurcation doubles the period." }
      ] }
  ]
});

MODULES.push({
  id: "m5", title: "Sensitive Dependence", icon: "🦋",
  intro: "The butterfly effect, measured: Lyapunov exponents and the limits of prediction.",
  lessons: [
    { id: "m5l1", title: "The butterfly effect",
      body: R`<p>Start two orbits of the logistic map at $r=4$ from $x_0 = 0.300000$ and $x_0 = 0.300001$: a difference of one in a million. For a few steps they agree perfectly; then the difference grows until the orbits are completely unrelated.</p>
<p>The difference grows roughly exponentially:</p>
$$|\delta_n| \approx |\delta_0|\, e^{\lambda n}$$
<p>On a log scale, exponential growth is a straight line, which levels off once the difference is as large as the attractor itself.</p>
<p>Try smaller initial differences. Each 10× reduction buys only a few extra steps of agreement. Better measurement helps, but only <b>logarithmically</b>.</p>`,
      widget: "divergence", widgetOpts: {},
      formulas: [{ name: "Exponential divergence", tex: R`|\delta_n|\approx|\delta_0|\,e^{\lambda n}` }],
      quiz: [
        { q: "On a logarithmic plot, exponentially growing error looks like…", options: ["A parabola", "A straight line rising", "A circle", "A flat line"], a: 1, why: R`$\ln|\delta_n| \approx \ln|\delta_0| + \lambda n$ is linear in $n$.` },
        { q: "Making the initial error 1000× smaller extends prediction by…", options: ["1000× longer", "A fixed number of extra steps (logarithmic gain)", "Forever", "Nothing"], a: 1, why: R`The horizon grows like $\ln(1/\delta_0)$.` }
      ] },
    { id: "m5l2", title: "The Lyapunov exponent",
      body: R`<p>The <b>Lyapunov exponent</b> λ measures the average exponential rate at which nearby orbits separate. For a 1D map, each step multiplies a small error by $|f'(x_n)|$, so</p>
$$\lambda = \lim_{n\to\infty} \frac{1}{n} \sum_{i=0}^{n-1} \ln\left|f'(x_i)\right|$$
<table class="tbl"><tr><th>Value of λ</th><th>Meaning</th></tr>
<tr><td>$\lambda < 0$</td><td>Nearby orbits converge: stable fixed point or cycle</td></tr>
<tr><td>$\lambda = 0$</td><td>At a bifurcation point (or neutral, quasi-periodic)</td></tr>
<tr><td>$\lambda > 0$</td><td><b>Chaos</b>: exponential separation</td></tr></table>
<p>At $r=4$, $\lambda = \ln 2 \approx 0.693$, so errors double on average every step.</p>
<p>The chart plots λ against $r$. It dips toward $-\infty$ at superstable cycles and touches 0 at each bifurcation. It is positive across most of the chaotic region, with negative dips at the periodic windows.</p>`,
      widget: "lyapunov", widgetOpts: {},
      formulas: [{ name: "Lyapunov exponent (1D map)", tex: R`\lambda=\lim_{n\to\infty}\frac1n\sum_{i=0}^{n-1}\ln|f'(x_i)|` }, { name: "Logistic map at r = 4", tex: R`\lambda=\ln 2\approx 0.693` }],
      quiz: [
        { q: "A positive Lyapunov exponent indicates…", options: ["A stable cycle", "Chaos", "A fixed point", "Nothing"], a: 1, why: "Nearby orbits separate exponentially." },
        { q: "If λ = ln 2 per step, an error of 0.001 becomes about … after 5 steps.", options: ["0.005", "0.032", "0.01", "0.0005"], a: 1, why: R`$0.001 \times 2^5 = 0.032$.` }
      ] },
    { id: "m5l3", title: "The prediction horizon",
      body: R`<p>If the initial error is $\delta_0$ and we can tolerate an error up to $\Delta$, prediction fails after about</p>
$$t_{\text{pred}} \approx \frac{1}{\lambda}\,\ln\frac{\Delta}{\delta_0}$$
<p><b>Example:</b> for the atmosphere, small-scale errors roughly double every 2 days, so $\lambda \approx \ln 2 / 2 \approx 0.35$ per day. If today's error is $10^{-4}$ of the tolerance:</p>
$$t \approx \frac{\ln(10^4)}{0.35} \approx \frac{9.2}{0.35} \approx 26 \text{ days}$$
<p>Improving the measurements 10× only adds $\ln 10 / 0.35 \approx 6.6$ days. That is why detailed weather forecasts lose skill after about 1–2 weeks, no matter how good the computers are.</p>
<table class="tbl"><tr><th>Initial error</th><th>Horizon (λ = 0.35/day, Δ = 1)</th></tr>
<tr><td>$10^{-2}$</td><td>13 days</td></tr><tr><td>$10^{-4}$</td><td>26 days</td></tr><tr><td>$10^{-6}$</td><td>40 days</td></tr></table>`,
      formulas: [{ name: "Prediction horizon", tex: R`t_{\text{pred}}\approx\frac1\lambda\ln\frac{\Delta}{\delta_0}` }, { name: "Doubling time", tex: R`t_2=\frac{\ln 2}{\lambda}` }],
      quiz: [
        { q: "If λ = 0.5 per day, the error doubling time is about…", options: ["0.5 days", "1.4 days", "2 days", "5 days"], a: 1, why: R`$\ln 2/0.5 \approx 1.39$ days.` },
        { q: "Reducing the initial error 100× extends the horizon by…", options: ["100×", "ln(100)/λ", "Nothing", "Forever"], a: 1, why: "The horizon grows only logarithmically in the accuracy." }
      ] },
    { id: "m5l4", title: "Lyapunov spectrum in higher dimensions",
      body: R`<p>An $n$-dimensional system has $n$ Lyapunov exponents $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n$, one for each direction a small ball of initial conditions is stretched or squeezed.</p>
<ul><li><b>Chaos</b>: $\lambda_1 > 0$.</li>
<li>A flow always has one exponent equal to 0 (the direction along the trajectory).</li>
<li><b>Dissipative</b> systems (with friction) shrink volume: $\sum_i \lambda_i < 0$.</li></ul>
<p>For the Lorenz system (σ=10, ρ=28, β=8/3):</p>
$$(\lambda_1,\lambda_2,\lambda_3) \approx (0.906,\ 0,\ -14.57),\qquad \sum \lambda_i = -(\sigma+1+\beta) \approx -13.67$$
<p>The <b>Kaplan–Yorke dimension</b> estimates the fractal dimension of the attractor from the spectrum:</p>
$$D_{KY} = k + \frac{\sum_{i=1}^{k}\lambda_i}{|\lambda_{k+1}|} \approx 2 + \frac{0.906}{14.57} \approx 2.06$$
<p>where $k$ is the largest index with $\sum_{i\le k}\lambda_i \ge 0$.</p>`,
      formulas: [{ name: "Volume contraction", tex: R`\textstyle\sum_i\lambda_i=\langle\nabla\cdot f\rangle<0` }, { name: "Kaplan–Yorke dimension", tex: R`D_{KY}=k+\dfrac{\sum_{i\le k}\lambda_i}{|\lambda_{k+1}|}` }],
      quiz: [
        { q: "A continuous flow (not at a fixed point) always has one Lyapunov exponent equal to…", options: ["1", "0", "−1", "ln 2"], a: 1, why: "Perturbations along the trajectory neither grow nor shrink on average." },
        { q: "The Lorenz attractor's dimension is about…", options: ["1", "2.06", "3", "1.26"], a: 1, why: "D_KY ≈ 2.06: slightly more than a surface." }
      ] }
  ]
});

MODULES.push({
  id: "m6", title: "The Lorenz System", icon: "🌪️",
  intro: "Three equations from a weather model that produced the first strange attractor.",
  lessons: [
    { id: "m6l1", title: "Lorenz's equations",
      body: R`<p>In 1963 Edward Lorenz simplified a model of convection (warm air rising, cool air sinking) to three equations:</p>
$$\dot x = \sigma(y - x),\qquad \dot y = x(\rho - z) - y,\qquad \dot z = xy - \beta z$$
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Classic value</th></tr>
<tr><td>$x$</td><td>Rate of convective overturning</td><td></td></tr>
<tr><td>$y$</td><td>Horizontal temperature difference</td><td></td></tr>
<tr><td>$z$</td><td>Vertical temperature profile distortion</td><td></td></tr>
<tr><td>$\sigma$</td><td>Prandtl number</td><td>10</td></tr>
<tr><td>$\rho$</td><td>Rayleigh number (heating)</td><td>28</td></tr>
<tr><td>$\beta$</td><td>Geometry factor</td><td>8/3</td></tr></table>
<p>The equations are <b>deterministic</b> and only mildly nonlinear (the terms $xz$ and $xy$), yet the solution never repeats.</p>`,
      widget: "lorenz", widgetOpts: { mode: "attractor" },
      formulas: [{ name: "Lorenz system", tex: R`\dot x=\sigma(y-x),\ \ \dot y=x(\rho-z)-y,\ \ \dot z=xy-\beta z` }],
      quiz: [
        { q: "The classic chaotic parameters are…", options: ["σ=1, ρ=1, β=1", "σ=10, ρ=28, β=8/3", "σ=28, ρ=10, β=3", "σ=0, ρ=0, β=0"], a: 1, why: "Lorenz used σ = 10, ρ = 28, β = 8/3." },
        { q: "Which terms make the Lorenz system nonlinear?", options: ["σ(y − x)", "xz and xy", "−βz", "−y"], a: 1, why: "Products of variables are the nonlinear terms." }
      ] },
    { id: "m6l2", title: "Fixed points and the onset of chaos",
      body: R`<p>Set all derivatives to zero. The origin $(0,0,0)$ is always a fixed point (no convection). For $\rho > 1$, two more appear (steady clockwise or anticlockwise rolls):</p>
$$C_\pm = \left(\pm\sqrt{\beta(\rho-1)},\ \pm\sqrt{\beta(\rho-1)},\ \rho-1\right)$$
<p>With classic values: $C_\pm \approx (\pm 8.49,\ \pm 8.49,\ 27)$.</p>
<table class="tbl"><tr><th>Range of ρ</th><th>Behaviour</th></tr>
<tr><td>$\rho < 1$</td><td>Origin stable: heat is conducted, no motion</td></tr>
<tr><td>$1 < \rho < 24.74$</td><td>Steady convection at $C_+$ or $C_-$ (stable spirals)</td></tr>
<tr><td>$\rho > 24.74$</td><td>$C_\pm$ unstable (subcritical Hopf): chaos on the strange attractor</td></tr></table>
<p>The critical value is $\rho_H = \sigma(\sigma+\beta+3)/(\sigma-\beta-1) \approx 24.74$. Try ρ = 15, 24 and 28 in the simulator.</p>`,
      widget: "lorenz", widgetOpts: { mode: "attractor", rho: 15 },
      formulas: [{ name: "Lorenz fixed points", tex: R`C_\pm=(\pm\sqrt{\beta(\rho-1)},\pm\sqrt{\beta(\rho-1)},\rho-1)` }, { name: "Hopf threshold", tex: R`\rho_H=\dfrac{\sigma(\sigma+\beta+3)}{\sigma-\beta-1}\approx 24.74` }],
      quiz: [
        { q: "For ρ = 28 (classic), C± are at z = …", options: ["0", "8.49", "27", "28"], a: 2, why: "z = ρ − 1 = 27." },
        { q: "Below ρ ≈ 24.74, the Lorenz system settles to…", options: ["Chaos", "Steady convection at C+ or C−", "Infinity", "A period-3 cycle"], a: 1, why: "C± are stable spirals for 1 < ρ < 24.74." }
      ] },
    { id: "m6l3", title: "The strange attractor",
      body: R`<p>An <b>attractor</b> is a set that nearby orbits approach and stay on. A fixed point and a limit cycle are ordinary attractors. A <b>strange attractor</b> is chaotic and has <b>fractal</b> structure.</p>
<p>The Lorenz attractor looks like a butterfly's wings: the orbit loops around one wing (near $C_+$), then unpredictably switches to the other. The number of loops before each switch looks random.</p>
<p>How can orbits stay in a bounded region and still separate exponentially? By <b>stretching and folding</b>, like kneading dough: nearby points are pulled apart (stretching gives sensitivity), and the layer is folded back into the bounded region (folding keeps it bounded). Repeating this forever creates infinitely many thin layers: a fractal.</p>
<p>Volume shrinks fast: the divergence of the Lorenz flow is constant,</p>
$$\nabla\cdot f = -(\sigma + 1 + \beta) \approx -13.67$$
<p>so any blob of initial conditions shrinks in volume by a factor $e^{-13.67}$ each time unit, onto an attractor of zero volume.</p>`,
      widget: "lorenz", widgetOpts: { mode: "attractor" },
      formulas: [{ name: "Lorenz divergence", tex: R`\nabla\cdot f=-(\sigma+1+\beta)` }, { name: "Volume contraction", tex: R`V(t)=V(0)\,e^{-(\sigma+1+\beta)t}` }],
      quiz: [
        { q: "What two processes create a strange attractor?", options: ["Adding and subtracting", "Stretching and folding", "Heating and cooling", "Rounding and truncating"], a: 1, why: "Stretching gives sensitivity; folding keeps orbits bounded." },
        { q: "A strange attractor is different from a limit cycle because it…", options: ["Has fractal structure and chaotic motion", "Is a single point", "Repeats exactly", "Is unstable"], a: 0, why: "Strange attractors are fractal sets with chaotic dynamics." }
      ] },
    { id: "m6l4", title: "Two forecasts that drift apart",
      body: R`<p>Run two copies of the Lorenz system that start a tiny distance apart, for example $x_0 = 1$ and $x_0 = 1.00001$. Their $x(t)$ curves overlap at first, then separate completely after about 20–30 time units.</p>
<p>Weather centres use this effect deliberately: an <b>ensemble forecast</b> runs the model dozens of times from slightly different starting states. When the members stay together, the forecast is reliable; when they fan out, forecasters know uncertainty is high and give probabilities instead.</p>
$$\text{forecast spread}(t) = \sqrt{\frac{1}{M}\sum_{m=1}^{M}\big(x_m(t)-\bar x(t)\big)^2}$$
<p>Switch the simulator to <b>Ensemble</b> to see 20 members starting within 0.001 of each other.</p>`,
      widget: "lorenz", widgetOpts: { mode: "twin" },
      formulas: [{ name: "Ensemble spread", tex: R`s(t)=\sqrt{\tfrac1M\sum_m (x_m(t)-\bar x(t))^2}` }],
      quiz: [
        { q: "Why do weather services run ensemble forecasts?", options: ["To use more computers", "To measure how uncertain the forecast is", "To make the weather chaotic", "To remove the butterfly effect"], a: 1, why: "The spread of the ensemble shows forecast reliability." },
        { q: "When ensemble members fan out widely, the forecast is…", options: ["Very reliable", "Highly uncertain", "Exact", "Periodic"], a: 1, why: "Large spread means the outcome is sensitive to small errors." }
      ] }
  ]
});
