/* Chaos Theory Steps — new Module 8: phase portraits and tipping points. Full lectures for a high school reader. */

MODULES.push({
  id: "y1", title: "Phase Portraits & Tipping Points", icon: "🧭",
  intro: "Drawing the whole behaviour of two-variable systems, why the plane cannot be chaotic, and how systems tip suddenly.",
  lessons: [
    { id: "y1l1", title: "Linear systems in the plane",
      widget: "nx_linear", widgetOpts: {},
      body: R`
<h3>The building block of all 2D dynamics</h3>
<p>Near any equilibrium, a smooth two-variable system behaves like a <b>linear system</b> (Module 2). So understanding linear systems in the plane tells you what every equilibrium can look like. A linear system is</p>
<p>$$\dot x = ax + by, \qquad \dot y = cx + dy \qquad\text{or}\qquad \dot{\mathbf x} = A\mathbf x, \quad A = \begin{pmatrix} a &amp; b \\ c &amp; d \end{pmatrix}$$</p>

<h3>Eigenvalues and eigenvectors</h3>
<p>An <b>eigenvector</b> $\mathbf v$ of $A$ is a direction that $A$ does not turn: $A\mathbf v = \lambda\mathbf v$. The number $\lambda$ is its <b>eigenvalue</b>. If you start on such a direction, you stay on it, and the distance changes like $e^{\lambda t}$. The general solution is a mix of the two eigen-directions:</p>
<p>$$\mathbf x(t) = c_1 e^{\lambda_1 t}\mathbf v_1 + c_2 e^{\lambda_2 t}\mathbf v_2$$</p>
<p>The eigenvalues come from $\lambda^2 - \tau\lambda + \Delta = 0$, where $\tau = a + d$ (the trace) and $\Delta = ad - bc$ (the determinant):</p>
<p>$$\lambda_{1,2} = \frac{\tau \pm \sqrt{\tau^2 - 4\Delta}}{2}$$</p>

<h3>Worked example: a saddle</h3>
<p>$A = \begin{pmatrix} 1 &amp; 1 \\ 4 &amp; 1 \end{pmatrix}$: $\tau = 2$, $\Delta = 1 - 4 = -3$. So $\lambda = \frac{2 \pm \sqrt{4 + 12}}{2} = \frac{2 \pm 4}{2}$: $\lambda_1 = 3$, $\lambda_2 = -1$.</p>
<ul><li>For $\lambda_1 = 3$: solve $(A - 3I)\mathbf v = 0$, i.e. $-2v_x + v_y = 0$, so $\mathbf v_1 = (1, 2)$.</li>
<li>For $\lambda_2 = -1$: $2v_x + v_y = 0$, so $\mathbf v_2 = (1, -2)$.</li></ul>
<p>Orbits come in along the direction $(1, -2)$ (shrinking like $e^{-t}$) and leave along $(1, 2)$ (growing like $e^{3t}$). That is a <b>saddle</b>: unstable, like a ball balanced on a mountain pass.</p>

<h3>The trace–determinant map</h3>
<p>Every linear system is one point $(\tau, \Delta)$ on a plane. Where it sits decides the picture:</p>
<table class="tbl"><tr><th>Region</th><th>Eigenvalues</th><th>Type</th></tr>
<tr><td>$\Delta &lt; 0$</td><td>Real, opposite signs</td><td>Saddle</td></tr>
<tr><td>$\Delta &gt; 0$, $\tau^2 &gt; 4\Delta$, $\tau &lt; 0$</td><td>Real, both negative</td><td>Stable node</td></tr>
<tr><td>$\Delta &gt; 0$, $\tau^2 &lt; 4\Delta$, $\tau &lt; 0$</td><td>Complex, negative real part</td><td>Stable spiral</td></tr>
<tr><td>$\Delta &gt; 0$, $\tau = 0$</td><td>Purely imaginary</td><td>Centre</td></tr>
<tr><td>$\Delta &gt; 0$, $\tau &gt; 0$</td><td>Positive real parts</td><td>Unstable node or spiral</td></tr></table>
<p>The parabola $\Delta = \tau^2/4$ separates nodes (straight approach) from spirals (oscillating approach).</p>

<h3>An engineering example: the RLC circuit</h3>
<p>A series RLC circuit obeys $L\ddot q + R\dot q + q/C = 0$. With $x = q$ and $y = \dot q$: $\dot x = y$, $\dot y = -\frac{1}{LC}x - \frac{R}{L}y$. So $\tau = -R/L$ and $\Delta = 1/(LC)$.</p>
<p>Take $L = 10$ mH, $C = 1$ µF, $R = 50$ Ω. Then $\tau = -5000$ s⁻¹ and $\Delta = 10^8$ s⁻². Since $\tau^2 = 2.5 \times 10^7 &lt; 4\Delta = 4 \times 10^8$, it is a <b>stable spiral</b>: the current rings and decays. The decay rate is $|\tau|/2 = 2500$ s⁻¹ and the ringing frequency is $\sqrt{\Delta - \tau^2/4} = \sqrt{10^8 - 6.25 \times 10^6} \approx 9{,}680$ rad/s (about 1.54 kHz). Raising $R$ above $2\sqrt{L/C} = 200$ Ω makes $\tau^2 &gt; 4\Delta$: a node, with no ringing (overdamped).</p>
<p class="key">Two numbers, the trace and the determinant, decide the whole phase portrait of a linear system: saddle, node, spiral or centre.</p>
<p>Use the tool below: set the four entries of $A$, see where $(\tau, \Delta)$ lands, and watch the trajectories.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Linear system $\dot{\mathbf x} = A\mathbf x$; solution $c_1e^{\lambda_1t}\mathbf v_1 + c_2e^{\lambda_2t}\mathbf v_2$.</li>
<li>Eigenvalues $\lambda = \frac{\tau \pm \sqrt{\tau^2 - 4\Delta}}{2}$ with $\tau = a + d$, $\Delta = ad - bc$.</li>
<li>$\Delta &lt; 0$ saddle; $\tau &lt; 0 &lt; \Delta$ stable; $\tau^2 &lt; 4\Delta$ spiral.</li>
<li>RLC circuits ring when $R &lt; 2\sqrt{L/C}$.</li></ul></div>`,
      formulas: [
        { name: "Eigenvalues of a 2×2 system", tex: R`\lambda_{1,2} = \frac{\tau \pm \sqrt{\tau^2 - 4\Delta}}{2},\quad \tau = a + d,\ \Delta = ad - bc` },
        { name: "General linear solution", tex: R`\mathbf x(t) = c_1 e^{\lambda_1 t}\mathbf v_1 + c_2 e^{\lambda_2 t}\mathbf v_2` }
      ],
      quiz: [
        { q: "A 2×2 system has trace −3 and determinant 2. What type of equilibrium is it?", options: ["Saddle", "Stable node", "Stable spiral", "Centre"], a: 1, why: "Δ > 0 and τ < 0 make it stable; τ² = 9 > 4Δ = 8, so the eigenvalues are real (−1 and −2): a stable node." },
        { q: "What does a negative determinant always mean?", options: ["A stable spiral", "A saddle", "A centre", "An unstable node"], a: 1, why: "Δ = λ₁λ₂ < 0 means one positive and one negative eigenvalue: a saddle." },
        { q: "A series RLC circuit has L = 1 mH and C = 1 µF. Above what resistance does it stop ringing?", options: ["20 Ω", "63 Ω", "200 Ω", "1 kΩ"], a: 1, why: "R > 2√(L/C) = 2√(1000) ≈ 63 Ω gives τ² > 4Δ: an overdamped node." }
      ] },

    { id: "y1l2", title: "Nullclines and predator–prey cycles",
      widget: "nx_predprey", widgetOpts: {},
      body: R`
<h3>Sketching nonlinear systems by hand</h3>
<p>For a nonlinear system $\dot x = f(x, y)$, $\dot y = g(x, y)$, we usually cannot solve the equations. But we can sketch the phase portrait with a few simple steps:</p>
<ol><li>Draw the <b>$x$-nullcline</b>, where $\dot x = 0$: orbits cross it moving straight up or down.</li>
<li>Draw the <b>$y$-nullcline</b>, where $\dot y = 0$: orbits cross it moving straight left or right.</li>
<li>Where the nullclines cross, both rates are zero: those are the <b>equilibria</b>.</li>
<li>Check the direction of motion in each region between the nullclines, and the type of each equilibrium (using the Jacobian, Module 2).</li></ol>

<h3>The Lotka–Volterra model</h3>
<p>Alfred Lotka (1925) and Vito Volterra (1926) modelled prey (say, fish $x$) and predators (sharks $y$):</p>
<p>$$\dot x = \alpha x - \beta xy, \qquad \dot y = \delta xy - \gamma y$$</p>
<ul><li>$\alpha x$: prey breed. $-\beta xy$: prey are eaten when they meet predators.</li>
<li>$\delta xy$: predators grow by eating prey. $-\gamma y$: predators die without food.</li></ul>
<p>Volterra built it to explain why the fraction of sharks in Adriatic fish markets rose during World War I, when fishing stopped.</p>

<h3>Working it out</h3>
<p>Take $\alpha = 1$, $\beta = 0.5$, $\delta = 0.2$, $\gamma = 0.6$.</p>
<ul><li>$x$-nullclines: $x(\alpha - \beta y) = 0$, so $x = 0$ or $y = \alpha/\beta = 2$.</li>
<li>$y$-nullclines: $y(\delta x - \gamma) = 0$, so $y = 0$ or $x = \gamma/\delta = 3$.</li>
<li>Equilibria: $(0, 0)$ and $(x^*, y^*) = (3, 2)$.</li></ul>
<p>Jacobian at $(3, 2)$: $\begin{pmatrix} \alpha - \beta y^* &amp; -\beta x^* \\ \delta y^* &amp; \delta x^* - \gamma \end{pmatrix} = \begin{pmatrix} 0 &amp; -1.5 \\ 0.4 &amp; 0 \end{pmatrix}$. Trace 0, determinant $0.6$. Eigenvalues $\pm i\sqrt{0.6} = \pm 0.775i$: a <b>centre</b>. Orbits circle the equilibrium in closed loops with period about $2\pi/0.775 \approx 8.1$ time units.</p>
<p>The cycle in words: many prey → predators thrive → prey get eaten → predators starve → prey recover → and round again. Predator peaks come about a quarter cycle after prey peaks. The Hudson's Bay Company fur records of lynx and snowshoe hares (about a 10-year cycle) are the classic example.</p>
<p>The loops are closed because the model conserves a quantity: $V = \delta x - \gamma\ln x + \beta y - \alpha\ln y$ stays constant along every orbit, like energy for a frictionless pendulum.</p>

<h3>A more realistic version</h3>
<p>Real prey cannot grow forever. Add crowding with a carrying capacity $K$:</p>
<p>$$\dot x = \alpha x\Big(1 - \frac{x}{K}\Big) - \beta xy, \qquad \dot y = \delta xy - \gamma y$$</p>
<p>Now the coexistence equilibrium becomes a <b>stable spiral</b>: oscillations die away and the populations settle at $x^* = \gamma/\delta = 3$, $y^* = \frac{\alpha}{\beta}(1 - x^*/K)$. With $K = 10$: $y^* = 2 \times 0.7 = 1.4$. Adding more realistic predator behaviour (predators that get full, the "Holling type II" response) can instead produce a <b>limit cycle</b> through a Hopf bifurcation, the "paradox of enrichment": feeding the prey more ($K$ larger) destabilizes the system.</p>
<p class="key">Nullclines and equilibria let you sketch a 2D phase portrait without solving the equations. Predator–prey systems naturally oscillate; small modelling changes decide whether the oscillations last, fade or form a limit cycle.</p>
<p>Use the simulator to compare the classic model with the version that has a carrying capacity.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Nullclines: curves where $\dot x = 0$ or $\dot y = 0$; equilibria where they cross.</li>
<li>Lotka–Volterra: $\dot x = \alpha x - \beta xy$, $\dot y = \delta xy - \gamma y$; equilibrium $(\gamma/\delta, \alpha/\beta)$.</li>
<li>The classic model has a centre: closed cycles of prey and predators.</li>
<li>Prey crowding turns the centre into a stable spiral; other changes can give limit cycles.</li></ul></div>`,
      formulas: [
        { name: "Lotka–Volterra model", tex: R`\dot x = \alpha x - \beta xy,\qquad \dot y = \delta xy - \gamma y` },
        { name: "Predator–prey equilibrium", tex: R`(x^*, y^*) = \Big(\frac{\gamma}{\delta},\ \frac{\alpha}{\beta}\Big)` }
      ],
      quiz: [
        { q: "With α = 2, β = 1, δ = 0.5, γ = 1, where is the coexistence equilibrium?", options: ["(2, 2)", "(1, 2)", "(2, 1)", "(0.5, 2)"], a: 0, why: "x* = γ/δ = 1/0.5 = 2 and y* = α/β = 2/1 = 2." },
        { q: "Orbits cross an x-nullcline moving…", options: ["Horizontally", "Vertically (straight up or down)", "Not at all", "Diagonally"], a: 1, why: "On the x-nullcline ẋ = 0, so only y changes: the motion is vertical." },
        { q: "What happens to the classic Lotka–Volterra cycles when the prey get a carrying capacity?", options: ["They grow without limit", "They become a stable spiral and die away", "They become chaotic", "Nothing changes"], a: 1, why: "Crowding adds damping: the centre becomes a stable spiral and the populations settle." }
      ] },

    { id: "y1l3", title: "Why the plane cannot be chaotic",
      body: R`
<h3>The rule that forbids chaos</h3>
<p>You have met the claim several times: flows in two dimensions cannot be chaotic. Here is the theorem behind it and the tools that come with it.</p>
<p class="tip"><b>Poincaré–Bendixson theorem.</b> Suppose an orbit of a smooth flow in the plane stays forever inside a closed, bounded region $R$ that contains no equilibrium. Then the orbit is, or approaches, a closed orbit (a periodic cycle) inside $R$.</p>
<p>So in the plane, a bounded orbit can only approach an equilibrium, a closed orbit, or a chain of equilibria joined by orbits. Nothing else is possible: no strange attractors, no chaos.</p>

<h3>Why it is true (the idea)</h3>
<p>Trajectories of a flow can never cross (two different futures from one state are impossible). In the plane, an orbit that winds around acts like a fence that later parts of the orbit cannot cross. Think of a single lane road drawn in sand that you can never step over: in a flat yard, you soon either stop or go round in a loop. In three dimensions, the road can pass over and under itself, so stretching and folding become possible.</p>

<h3>Using the theorem to prove cycles exist</h3>
<p>The theorem is also a tool: find a <b>trapping region</b>, a ring-shaped region where orbits enter but never leave, with no equilibrium inside. Then a limit cycle must exist inside.</p>
<p><b>Example.</b> In polar coordinates, $\dot r = r(1 - r^2)$, $\dot\theta = 1$. On the circle $r = 0.5$: $\dot r = 0.5 \times 0.75 = 0.375 &gt; 0$ (orbits move outward). On $r = 2$: $\dot r = 2 \times (1 - 4) = -6 &lt; 0$ (orbits move inward). The ring $0.5 \le r \le 2$ traps orbits and contains no equilibrium (the only one is at the origin). So a cycle exists in the ring: here it is the circle $r = 1$, where $\dot r = 0$.</p>
<p>The same argument proves that the Van der Pol oscillator (Module 13) has a limit cycle.</p>

<h3>Ruling cycles out: the Bendixson–Dulac test</h3>
<p>Sometimes you want to prove there is <b>no</b> cycle. Compute the divergence $\nabla\cdot\mathbf f = \frac{\partial f}{\partial x} + \frac{\partial g}{\partial y}$. If it keeps the same sign (never zero) throughout a region with no holes, there is no closed orbit in that region.</p>
<p><b>Example.</b> $\dot x = y$, $\dot y = -x - y + x^2$. The divergence is $0 + (-1) = -1$ everywhere. So this system has no periodic orbits anywhere: every bounded orbit settles to an equilibrium. The reason is intuitive: a closed orbit would enclose an area that the flow keeps shrinking, which is impossible if the orbit returns to itself.</p>

<h3>Index theory</h3>
<p>One more fact: a closed orbit must surround at least one equilibrium, and the equilibria it surrounds must have total "index" +1 (nodes, spirals and centres count +1; saddles count −1). So a closed orbit cannot surround only a saddle, and a region with no equilibria at all has no cycles.</p>

<h3>Ways around the rule</h3>
<table class="tbl"><tr><th>How to get chaos anyway</th><th>Example</th></tr>
<tr><td>Add a third variable</td><td>Lorenz, Rössler, Chua (Modules 6, 11, 16)</td></tr>
<tr><td>Add periodic forcing (time becomes a third dimension)</td><td>Driven pendulum, Duffing (Module 7)</td></tr>
<tr><td>Use a map instead of a flow</td><td>Logistic map (1D), Hénon map (2D)</td></tr>
<tr><td>Add a time delay (infinitely many dimensions)</td><td>Mackey–Glass blood-cell model</td></tr></table>
<p class="key">In planar flows, orbits can only settle to equilibria or cycles (Poincaré–Bendixson). Trapping regions prove cycles exist; constant-sign divergence proves they do not. Chaos needs a third dimension, forcing, a map, or delay.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Poincaré–Bendixson: bounded planar orbits approach equilibria or closed orbits.</li>
<li>A trapping region with no equilibrium contains a limit cycle.</li>
<li>Bendixson–Dulac: divergence of one sign in a hole-free region rules out cycles.</li>
<li>Chaos requires 3D, forcing, maps or delays.</li></ul></div>`,
      formulas: [
        { name: "Bendixson–Dulac test", tex: R`\nabla\cdot\mathbf f = \frac{\partial f}{\partial x} + \frac{\partial g}{\partial y} \ \text{of one sign} \Rightarrow \text{no closed orbits}` },
        { name: "Trapping-region example", tex: R`\dot r = r(1 - r^2),\quad \dot\theta = 1 \ \Rightarrow\ \text{cycle at } r = 1` }
      ],
      quiz: [
        { q: "According to Poincaré–Bendixson, a bounded orbit of a planar flow with no equilibria in its region must approach…", options: ["A strange attractor", "A closed orbit", "Infinity", "A fractal"], a: 1, why: "In the plane, the only possibility left is a periodic orbit." },
        { q: "The system ẋ = −x + y², ẏ = −2y has divergence −3 everywhere. What can you conclude?", options: ["It is chaotic", "It has no closed orbits", "It has a limit cycle", "It has a centre"], a: 1, why: "Bendixson–Dulac: a divergence that never changes sign rules out periodic orbits." },
        { q: "Which of these can be chaotic?", options: ["An autonomous 2D flow", "A periodically forced 2D oscillator", "A 1D flow", "A linear 2D system"], a: 1, why: "Forcing adds time as a third dimension, so stretching and folding become possible." }
      ] },

    { id: "y1l4", title: "Tipping points, hysteresis and early warnings",
      widget: "nx_hysteresis", widgetOpts: {},
      body: R`
<h3>Sudden change, and no easy way back</h3>
<p>A clear lake slowly receives more fertilizer runoff. For years nothing changes; then, within a season, it turns green and murky. Cutting the runoff back to where it was does not bring the clear water back: you must cut it much further. This is a <b>tipping point</b> with <b>hysteresis</b>. Similar patterns appear in ice sheets, coral reefs, power grids (voltage collapse), financial markets and even social opinions.</p>

<h3>A simple model</h3>
<p>$$\dot x = r + x - x^3$$</p>
<p>Here $x$ is the state (lake murkiness, say) and $r$ a slowly changing condition (the nutrient load). Equilibria satisfy $x^3 - x = r$.</p>
<table class="tbl"><tr><th>$r$</th><th>Equilibria</th><th>Stable ones (slope $1 - 3x^2 &lt; 0$)</th></tr>
<tr><td>−0.4</td><td>$x \approx -1.16$ only</td><td>Lower branch</td></tr>
<tr><td>0</td><td>−1, 0, +1</td><td>−1 and +1 (0 is unstable)</td></tr>
<tr><td>0.3</td><td>−0.79, −0.34, 1.13</td><td>−0.79 and 1.13</td></tr>
<tr><td>0.4</td><td>$x \approx 1.16$ only</td><td>Upper branch</td></tr></table>
<p>For $r$ between $-0.385$ and $+0.385$ there are two stable states (<b>bistability</b>), separated by an unstable one. At the edges, a stable state collides with the unstable one and both disappear: a <b>saddle-node (fold) bifurcation</b> (Module 4). The fold points are at</p>
<p>$$r_c = \pm\frac{2}{3\sqrt3} \approx \pm 0.385$$</p>
<p>(From $\frac{d}{dx}(x^3 - x) = 3x^2 - 1 = 0$: $x = \pm\frac{1}{\sqrt3}$, giving $r = \mp\frac{2}{3\sqrt3}$.)</p>

<h3>The hysteresis loop</h3>
<ol><li>Start at $r = -0.5$ on the lower branch ($x \approx -1.2$). Increase $r$ slowly: $x$ rises smoothly along the lower branch.</li>
<li>At $r = +0.385$ the lower branch ends. The system <b>jumps</b> to the upper branch ($x \approx 1.15$).</li>
<li>Now decrease $r$. The system stays on the upper branch, even below $r = 0.385$, until $r = -0.385$, where it jumps back down.</li></ol>
<p>The path up and the path down differ: that is hysteresis. Reversing the cause is not enough to reverse the effect; you must overshoot.</p>

<h3>Early warning signals</h3>
<p>Can we see a tipping point coming? Near a fold, the stable state becomes <b>weakly</b> stable: the slope $f'(x^*)$ approaches 0, so the system recovers from small disturbances more and more slowly. This is <b>critical slowing down</b>. Follow the upper branch as $r$ decreases toward $-0.385$:</p>
<table class="tbl"><tr><th>$r$ (on the upper branch, decreasing)</th><th>$x^*$</th><th>Recovery rate $|f'(x^*)|$</th><th>Recovery time $1/|f'|$</th></tr>
<tr><td>0</td><td>1.00</td><td>2.00</td><td>0.5</td></tr>
<tr><td>−0.2</td><td>0.88</td><td>1.32</td><td>0.76</td></tr>
<tr><td>−0.3</td><td>0.79</td><td>0.86</td><td>1.2</td></tr>
<tr><td>−0.35</td><td>0.71</td><td>0.53</td><td>1.9</td></tr>
<tr><td>−0.38</td><td>0.63</td><td>0.19</td><td>5.3</td></tr></table>
<p>In noisy real data, slower recovery shows up as:</p>
<ul><li><b>rising autocorrelation:</b> each value looks more like the one before;</li>
<li><b>rising variance:</b> fluctuations grow, because disturbances fade slowly;</li>
<li><b>flickering</b> between the two states just before the switch.</li></ul>
<p>For a recovery rate $k$ and sampling interval $\Delta t$, the lag-1 autocorrelation is about $e^{-k\Delta t}$, which approaches 1 as $k \to 0$. Marten Scheffer and colleagues (2009) showed such signals before lake shifts, ancient climate changes and epileptic seizures. Power engineers watch similar signs before voltage collapse.</p>
<p class="key">Folds create tipping points; bistability creates hysteresis. Critical slowing down (rising autocorrelation and variance) can warn that a tipping point is near, though not always in time.</p>
<p>Use the tool to sweep $r$ up and down and see the hysteresis loop and the slowing recovery.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$\dot x = r + x - x^3$ has two stable states for $|r| &lt; 0.385$.</li>
<li>At the fold points $r_c = \pm 2/(3\sqrt3)$ the system jumps: a tipping point.</li>
<li>Hysteresis: the way back requires overshooting the original condition.</li>
<li>Early warnings: slower recovery, rising autocorrelation and variance.</li></ul></div>`,
      formulas: [
        { name: "Fold (cusp) model", tex: R`\dot x = r + x - x^3` },
        { name: "Fold points", tex: R`r_c = \pm\frac{2}{3\sqrt3} \approx \pm 0.385` },
        { name: "Critical slowing down", tex: R`\text{recovery time} \approx \frac{1}{|f'(x^*)|}\ \to\ \infty \ \text{at a fold}` }
      ],
      quiz: [
        { q: "In ẋ = r + x − x³, how many stable equilibria are there at r = 0.1?", options: ["0", "1", "2", "3"], a: 2, why: "For |r| < 0.385 there are three equilibria: two stable, one unstable in between." },
        { q: "What is hysteresis?", options: ["A fast oscillation", "The path back differs from the path forward, so reversing the cause is not enough", "A kind of chaos", "A stable equilibrium"], a: 1, why: "In a bistable system, the switch up and the switch down happen at different parameter values." },
        { q: "Which signal warns that a fold tipping point is approaching?", options: ["Falling variance", "Rising autocorrelation (slower recovery)", "Faster recovery", "Constant behaviour"], a: 1, why: "Critical slowing down makes disturbances fade slowly, raising autocorrelation and variance." }
      ] }
  ]
});
