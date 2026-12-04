/* Chaos Theory Steps — lesson content, part 2 (modules 7–12). */

MODULES.push({
  id: "m7", title: "Oscillators & Pendulums", icon: "⏱️",
  intro: "From the clockwork pendulum to the wild double pendulum and driven oscillators.",
  lessons: [
    { id: "m7l1", title: "The simple pendulum",
      body: R`<p>A pendulum of length $L$ obeys</p>
$$\ddot\theta + \frac{g}{L}\sin\theta = 0$$
<p>For small swings, $\sin\theta \approx \theta$, giving simple harmonic motion with period</p>
$$T = 2\pi\sqrt{\frac{L}{g}}$$
<p>(For $L = 1$ m: $T \approx 2.01$ s.) For large swings the period grows, and at the top ($\theta = \pi$) the motion becomes infinitely slow.</p>
<p>The simple pendulum is <b>not chaotic</b>: its phase space is 2D (θ, ω), and energy is conserved. Each orbit is a closed loop (oscillation) or a wavy line (full rotations), separated by the <b>separatrix</b> through the upright position.</p>
$$E = \tfrac12 m L^2 \omega^2 - m g L\cos\theta = \text{constant}$$`,
      formulas: [{ name: "Pendulum equation", tex: R`\ddot\theta+\tfrac gL\sin\theta=0` }, { name: "Small-angle period", tex: R`T=2\pi\sqrt{L/g}` }, { name: "Energy", tex: R`E=\tfrac12 mL^2\omega^2-mgL\cos\theta` }],
      quiz: [
        { q: "What is the small-angle period of a 0.25 m pendulum (g = 9.81)?", options: ["≈ 0.5 s", "≈ 1.0 s", "≈ 2.0 s", "≈ 4.0 s"], a: 1, why: R`$2\pi\sqrt{0.25/9.81} \approx 1.00$ s.` },
        { q: "Why can't the simple pendulum be chaotic?", options: ["It is too slow", "Its phase space is only 2D (and energy is conserved)", "It is linear", "It has friction"], a: 1, why: "Chaos in autonomous flows needs at least 3 dimensions." }
      ] },
    { id: "m7l2", title: "Damped and driven oscillators",
      body: R`<p>Add friction (damping $\gamma$) and a periodic push (amplitude $A$, frequency $\Omega$):</p>
$$\ddot\theta + \gamma\dot\theta + \omega_0^2\sin\theta = A\cos(\Omega t)$$
<p>The driving force adds a third phase-space dimension (the phase of the drive), so chaos becomes possible. As $A$ increases, a driven pendulum typically goes through period doubling to chaos.</p>
<p>The <b>Duffing oscillator</b> models a stiff spring or a beam between two magnets:</p>
$$\ddot x + \delta \dot x + \alpha x + \beta x^3 = \gamma\cos(\omega t)$$
<p>With $\alpha < 0$, $\beta > 0$ the beam has two stable positions, and a strong enough drive makes it jump chaotically between them.</p>
<table class="tbl"><tr><th>Electrical analogue</th><th>Mechanical</th></tr>
<tr><td>Inductance L</td><td>Mass</td></tr><tr><td>Resistance R</td><td>Damping</td></tr>
<tr><td>1/C (or a nonlinear capacitor)</td><td>Spring stiffness</td></tr><tr><td>AC source</td><td>Driving force</td></tr></table>
<p>A series RLC circuit with a nonlinear element (a varactor diode) driven by a sine wave shows period doubling and chaos on an oscilloscope: a classic lab experiment.</p>`,
      formulas: [{ name: "Driven damped pendulum", tex: R`\ddot\theta+\gamma\dot\theta+\omega_0^2\sin\theta=A\cos\Omega t` }, { name: "Duffing oscillator", tex: R`\ddot x+\delta\dot x+\alpha x+\beta x^3=\gamma\cos\omega t` }],
      quiz: [
        { q: "Why does a periodic drive make chaos possible in a pendulum?", options: ["It adds energy only", "It adds a third phase-space dimension", "It removes friction", "It makes the system linear"], a: 1, why: "The drive's phase becomes an extra state variable." },
        { q: "In the electrical analogy, inductance corresponds to…", options: ["Mass", "Damping", "Spring", "Force"], a: 0, why: "L resists changes in current like mass resists changes in velocity." }
      ] },
    { id: "m7l3", title: "The double pendulum",
      body: R`<p>Hang a second pendulum from the end of the first. This is 4-dimensional ($\theta_1,\theta_2,\omega_1,\omega_2$), and for large swings it is <b>chaotic</b>.</p>
<p>The simulator below starts <b>two</b> double pendulums whose second arms differ by just 0.001 radians (0.06°). Watch them move together, then suddenly go their separate ways.</p>
<p>With equal masses $m$ and lengths $L$, the energy</p>
$$E = mL^2\left(\omega_1^2 + \tfrac12\omega_2^2 + \omega_1\omega_2\cos(\theta_1-\theta_2)\right) - mgL(2\cos\theta_1 + \cos\theta_2)$$
<p>is conserved (no friction), yet the motion is unpredictable. This is a good reminder that chaos does not need friction, noise or complicated equations, just nonlinearity and enough dimensions.</p>
<p>Start with small angles to see regular motion, then large angles for chaos.</p>`,
      widget: "pendulum", widgetOpts: {},
      formulas: [{ name: "Double pendulum energy (equal m, L)", tex: R`E=mL^2(\omega_1^2+\tfrac12\omega_2^2+\omega_1\omega_2\cos\Delta)-mgL(2\cos\theta_1+\cos\theta_2)` }],
      quiz: [
        { q: "How many phase-space dimensions does the double pendulum have?", options: ["2", "3", "4", "6"], a: 2, why: "Two angles and two angular velocities." },
        { q: "With small starting angles, the double pendulum is…", options: ["Strongly chaotic", "Nearly regular (quasi-periodic)", "Stationary", "Random"], a: 1, why: "Near the bottom it behaves like coupled linear oscillators." }
      ] },
    { id: "m7l4", title: "Poincaré sections",
      body: R`<p>A 3D (or higher) trajectory is hard to see. Poincaré's trick: record the state only when the orbit crosses a chosen surface, or for a driven system, once per drive period (a <b>stroboscopic map</b>).</p>
$$P: \ \mathbf{x}(t_k) \mapsto \mathbf{x}(t_{k+1}),\qquad t_{k+1} = t_k + \frac{2\pi}{\Omega}$$
<table class="tbl"><tr><th>Motion</th><th>Poincaré section shows</th></tr>
<tr><td>Period-1 cycle</td><td>1 point</td></tr>
<tr><td>Period-k cycle</td><td>k points</td></tr>
<tr><td>Quasi-periodic (two frequencies)</td><td>A closed curve</td></tr>
<tr><td>Chaos</td><td>A fractal cloud of points with fine structure</td></tr></table>
<p>The Poincaré section turns a flow into a <b>map</b>, which is why maps like the logistic and Hénon maps are so useful: they capture the essence of chaotic flows in a simpler form.</p>`,
      formulas: [{ name: "Stroboscopic (Poincaré) map", tex: R`\mathbf x_{k+1}=P(\mathbf x_k),\ \ t_{k+1}=t_k+2\pi/\Omega` }],
      quiz: [
        { q: "A Poincaré section of a period-3 motion shows…", options: ["1 point", "3 points", "A closed curve", "A fractal cloud"], a: 1, why: "The orbit returns to 3 distinct points." },
        { q: "A Poincaré section converts a flow into a…", options: ["Map", "Fractal", "Fourier series", "Bifurcation"], a: 0, why: "Sampled states form a discrete-time map." }
      ] }
  ]
});

MODULES.push({
  id: "m8", title: "Fractals", icon: "❄️",
  intro: "Shapes with detail at every scale, and how to measure their dimension.",
  lessons: [
    { id: "m8l1", title: "Self-similarity",
      body: R`<p>A <b>fractal</b> is a shape with structure at every scale. Zoom in and you find more detail, often copies of the whole. This is <b>self-similarity</b>.</p>
<p><b>The Cantor set:</b> start with the interval [0, 1], remove the middle third, then remove the middle third of each remaining piece, forever. What remains has total length</p>
$$L = \left(\tfrac23\right)^n \to 0$$
<p>yet it contains uncountably many points. The Cantor set appears inside many strange attractors.</p>
<p><b>The Koch curve:</b> replace the middle third of each segment with two sides of an equilateral triangle. Each step multiplies the length by 4/3, so the length grows without limit:</p>
$$L_n = \left(\tfrac43\right)^n L_0 \to \infty$$
<p>while the curve stays inside a bounded region. In nature: coastlines, ferns, river networks, blood vessels, lightning and broccoli are all approximately fractal.</p>`,
      widget: "fractal", widgetOpts: { mode: "koch" },
      formulas: [{ name: "Cantor set length", tex: R`L_n=(2/3)^n` }, { name: "Koch curve length", tex: R`L_n=(4/3)^nL_0` }],
      quiz: [
        { q: "After 2 steps, what fraction of the Cantor interval remains?", options: ["1/3", "4/9", "2/3", "1/9"], a: 1, why: R`$(2/3)^2 = 4/9$.` },
        { q: "The length of the Koch curve as steps → ∞ is…", options: ["0", "1", "4/3", "Infinite"], a: 3, why: R`$(4/3)^n$ grows without bound.` }
      ] },
    { id: "m8l2", title: "Fractal dimension",
      body: R`<p>If a shape is made of $N$ copies of itself, each scaled down by factor $s$, its <b>similarity dimension</b> is</p>
$$D = \frac{\log N}{\log(1/s)}$$
<table class="tbl"><tr><th>Shape</th><th>N</th><th>s</th><th>D</th></tr>
<tr><td>Line segment</td><td>2</td><td>1/2</td><td>1</td></tr>
<tr><td>Square</td><td>4</td><td>1/2</td><td>2</td></tr>
<tr><td>Cantor set</td><td>2</td><td>1/3</td><td>log 2 / log 3 ≈ 0.631</td></tr>
<tr><td>Koch curve</td><td>4</td><td>1/3</td><td>log 4 / log 3 ≈ 1.262</td></tr>
<tr><td>Sierpinski triangle</td><td>3</td><td>1/2</td><td>log 3 / log 2 ≈ 1.585</td></tr></table>
<p>A non-integer dimension says the shape is “more than a line but less than a surface”. The coastline of Britain has D ≈ 1.25, so measured length keeps growing as your ruler gets shorter.</p>
<p>The Sierpinski triangle below is drawn by the <b>chaos game</b>: pick a random corner, jump halfway toward it, plot the point, and repeat. A random process produces a perfectly ordered fractal.</p>`,
      widget: "fractal", widgetOpts: { mode: "sierpinski" },
      formulas: [{ name: "Similarity dimension", tex: R`D=\dfrac{\log N}{\log(1/s)}` }],
      quiz: [
        { q: "A shape made of 9 copies each scaled by 1/3 has dimension…", options: ["1", "1.5", "2", "3"], a: 2, why: R`$\log 9/\log 3 = 2$ (it is a filled square).` },
        { q: "The Sierpinski triangle's dimension is about…", options: ["0.631", "1.262", "1.585", "2"], a: 2, why: R`$\log 3/\log 2 \approx 1.585$.` }
      ] },
    { id: "m8l3", title: "Box-counting dimension",
      body: R`<p>For shapes that are not exactly self-similar (coastlines, attractors, data), cover the shape with boxes of size $\varepsilon$ and count how many boxes $N(\varepsilon)$ contain part of it. For a fractal, $N(\varepsilon) \propto \varepsilon^{-D}$, so</p>
$$D_{box} = \lim_{\varepsilon \to 0} \frac{\log N(\varepsilon)}{\log(1/\varepsilon)}$$
<p>In practice: plot $\log N(\varepsilon)$ against $\log(1/\varepsilon)$ for several box sizes. The <b>slope</b> of the straight-line part is the dimension.</p>
<table class="tbl"><tr><th>ε</th><th>N(ε) for Sierpinski</th></tr>
<tr><td>1/2</td><td>3</td></tr><tr><td>1/4</td><td>9</td></tr><tr><td>1/8</td><td>27</td></tr><tr><td>1/16</td><td>81</td></tr></table>
<p>Each halving of ε triples N, so the slope is $\log 3/\log 2 \approx 1.585$, as expected.</p>
<p>Engineers use box counting to characterise surface roughness, crack patterns, antenna shapes (fractal antennas pack long wires into small spaces) and signal complexity.</p>`,
      formulas: [{ name: "Box-counting dimension", tex: R`D_{box}=\lim_{\varepsilon\to0}\dfrac{\log N(\varepsilon)}{\log(1/\varepsilon)}` }, { name: "Scaling law", tex: R`N(\varepsilon)\propto\varepsilon^{-D}` }],
      quiz: [
        { q: "In box counting, the dimension is the slope of…", options: ["N vs ε", "log N vs log(1/ε)", "ε vs time", "log ε vs N"], a: 1, why: "A power law becomes a straight line on log–log axes." },
        { q: "If halving the box size doubles the count N, then D ≈ …", options: ["0.5", "1", "1.585", "2"], a: 1, why: R`$\log 2/\log 2 = 1$: a smooth curve.` }
      ] },
    { id: "m8l4", title: "Fractals and chaos",
      body: R`<p>Why do fractals and chaos belong together?</p>
<ul><li><b>Strange attractors are fractals.</b> Stretching and folding create infinitely many layers, so a cross-section of the Lorenz attractor looks like a Cantor set.</li>
<li><b>Basin boundaries can be fractal.</b> When a system has two possible end states (a magnetic pendulum over three magnets, for instance), the boundary between starting points that go to each can be infinitely intricate. Near such a boundary, outcome prediction is impossible even if the final behaviour is simple.</li>
<li><b>Bifurcation diagrams are self-similar.</b> Zooming into the logistic map's period-doubling cascade reveals scaled copies, governed by Feigenbaum's α ≈ 2.503.</li></ul>
<p>The fraction of uncertain predictions near a fractal basin boundary scales as</p>
$$f(\varepsilon) \propto \varepsilon^{\,d - D_b}$$
<p>where $d$ is the phase-space dimension and $D_b$ the boundary's dimension. The closer $D_b$ is to $d$, the less improved measurements help.</p>`,
      formulas: [{ name: "Uncertainty exponent", tex: R`f(\varepsilon)\propto\varepsilon^{\,d-D_b}` }],
      quiz: [
        { q: "A cross-section of a strange attractor typically looks like…", options: ["A single point", "A Cantor set", "A circle", "A filled square"], a: 1, why: "Repeated folding creates Cantor-like layers." },
        { q: "Near a fractal basin boundary, predicting the final state is…", options: ["Easy", "Very hard", "Always possible", "Irrelevant"], a: 1, why: "Tiny changes switch which basin the orbit falls into." }
      ] }
  ]
});

MODULES.push({
  id: "m9", title: "Mandelbrot & Julia Sets", icon: "🔮",
  intro: "Iterating a simple complex formula creates the most famous images in mathematics.",
  lessons: [
    { id: "m9l1", title: "Iterating in the complex plane",
      body: R`<p>Complex numbers $z = a + bi$ can be drawn as points in a plane. Iterate the quadratic map</p>
$$z_{n+1} = z_n^2 + c$$
<p>starting from $z_0 = 0$, for a fixed complex number $c$. Either the orbit stays bounded, or it escapes to infinity. A useful fact: once $|z_n| > 2$, the orbit is guaranteed to escape.</p>
<p><b>Example</b> $c = -1$: $0 \to -1 \to 0 \to -1 \to \dots$ (a bounded 2-cycle).<br>
<b>Example</b> $c = 1$: $0 \to 1 \to 2 \to 5 \to 26 \to \dots$ (escapes).<br>
<b>Example</b> $c = i$: $0 \to i \to -1+i \to -i \to -1+i \to \dots$ (bounded, eventually a 2-cycle).</p>
<p>Squaring a complex number squares its size and doubles its angle:</p>
$$z = re^{i\phi} \ \Rightarrow\ z^2 = r^2 e^{2i\phi}$$`,
      formulas: [{ name: "Quadratic map", tex: R`z_{n+1}=z_n^2+c` }, { name: "Escape criterion", tex: R`|z_n|>2 \Rightarrow z_n\to\infty` }],
      quiz: [
        { q: "For c = 1, starting at z₀ = 0, what is z₃?", options: ["2", "5", "26", "1"], a: 1, why: "0 → 1 → 2 → 5." },
        { q: "Once |zₙ| exceeds … the orbit is sure to escape.", options: ["1", "2", "4", "10"], a: 1, why: "For the Mandelbrot iteration, |z| > 2 guarantees escape." }
      ] },
    { id: "m9l2", title: "The Mandelbrot set",
      body: R`<p>The <b>Mandelbrot set</b> $M$ is the set of all $c$ for which the orbit of 0 stays bounded:</p>
$$M = \{c \in \mathbb{C} : |z_n| \le 2 \ \ \forall n,\ \ z_0 = 0\}$$
<p>Points in black belong to $M$. Coloured points escape; the colour shows how fast (the <b>escape time</b>).</p>
<ul><li>The big heart-shaped region (main cardioid) contains the $c$ values with a stable fixed point.</li>
<li>The disc to its left (centred at −1) contains the stable 2-cycles.</li>
<li>Each smaller bulb corresponds to a different period, and tiny copies of the whole set appear everywhere along the boundary.</li></ul>
<p><b>Tap the image to zoom in</b> at that point. The boundary has infinite detail; its fractal dimension is exactly 2.</p>`,
      widget: "mandelbrot", widgetOpts: {},
      formulas: [{ name: "Mandelbrot set", tex: R`M=\{c: \sup_n |z_n|<\infty,\ z_0=0,\ z_{n+1}=z_n^2+c\}` }, { name: "Main cardioid", tex: R`c=\tfrac{e^{i t}}{2}-\tfrac{e^{2it}}{4}` }],
      quiz: [
        { q: "Is c = −1 in the Mandelbrot set?", options: ["Yes: its orbit is a bounded 2-cycle", "No: it escapes", "Only sometimes", "Cannot tell"], a: 0, why: "0 → −1 → 0 → −1 … stays bounded." },
        { q: "In escape-time images, the colour outside the set shows…", options: ["How fast the orbit escapes", "The period", "The real part of c", "Random noise"], a: 0, why: "Colours encode the number of iterations before |z| > 2." }
      ] },
    { id: "m9l3", title: "Julia sets",
      body: R`<p>Fix $c$ and ask instead which <b>starting points</b> $z_0$ stay bounded. The boundary of that set is the <b>Julia set</b> $J_c$ (Gaston Julia, 1918).</p>
<p>The Mandelbrot set is a map of all Julia sets:</p>
<table class="tbl"><tr><th>Where c is</th><th>Julia set</th></tr>
<tr><td>Inside M</td><td>Connected (one piece)</td></tr>
<tr><td>Outside M</td><td>Cantor dust (infinitely many separate points)</td></tr></table>
<p>Famous examples: $c = -1$ (the “basilica”), $c = -0.123 + 0.745i$ (Douady's rabbit), $c = i$ (a dendrite), $c = -0.8 + 0.156i$ (spirals).</p>
<p>On the Julia set itself the dynamics are <b>chaotic</b>: nearby points separate exponentially, and periodic points are dense.</p>`,
      widget: "julia", widgetOpts: {},
      formulas: [{ name: "Filled Julia set", tex: R`K_c=\{z_0: |z_n|\not\to\infty\},\ \ J_c=\partial K_c` }],
      quiz: [
        { q: "If c lies outside the Mandelbrot set, its Julia set is…", options: ["Connected", "Cantor dust (disconnected)", "A circle", "Empty"], a: 1, why: "Fatou and Julia: J_c is connected exactly when c ∈ M." },
        { q: "For a Julia set, what is held fixed?", options: ["The start z₀", "The parameter c", "Both", "Neither"], a: 1, why: R`$c$ is fixed and the starting point $z_0$ varies.` }
      ] },
    { id: "m9l4", title: "The logistic map hides in the Mandelbrot set",
      body: R`<p>The logistic map and the quadratic map are the same system in different coordinates. With</p>
$$z = r\left(\tfrac12 - x\right),\qquad c = \frac{r}{2} - \frac{r^2}{4}$$
<p>the logistic map $x \mapsto rx(1-x)$ becomes $z \mapsto z^2 + c$.</p>
<table class="tbl"><tr><th>Logistic r</th><th>c on the real axis</th><th>Feature of M</th></tr>
<tr><td>1</td><td>0.25</td><td>Cusp of the main cardioid</td></tr>
<tr><td>3</td><td>−0.75</td><td>Junction of cardioid and period-2 disc</td></tr>
<tr><td>3.449</td><td>−1.25</td><td>Start of the period-4 disc</td></tr>
<tr><td>3.5699</td><td>−1.401</td><td>Feigenbaum point</td></tr>
<tr><td>3.8284</td><td>−1.75</td><td>Period-3 mini-Mandelbrot</td></tr>
<tr><td>4</td><td>−2</td><td>Tip of the needle</td></tr></table>
<p>So the bifurcation diagram of the logistic map is the real-axis slice of the Mandelbrot set. Zoom into the Mandelbrot widget near $c = -1.75$ to find the period-3 mini-copy.</p>`,
      formulas: [{ name: "Logistic ↔ quadratic", tex: R`c=\dfrac r2-\dfrac{r^2}{4},\ \ z=r(\tfrac12-x)` }],
      quiz: [
        { q: "Which c corresponds to logistic r = 4?", options: ["0", "−1", "−2", "2"], a: 2, why: R`$4/2 - 16/4 = 2 - 4 = -2$.` },
        { q: "The logistic bifurcation diagram corresponds to which part of M?", options: ["The imaginary axis", "The real-axis slice", "The boundary circle", "Nothing"], a: 1, why: "Real r maps to real c." }
      ] }
  ]
});

MODULES.push({
  id: "m10", title: "Strange Attractors & Maps", icon: "✨",
  intro: "Two-dimensional maps and other attractors, seen point by point.",
  lessons: [
    { id: "m10l1", title: "The Hénon map",
      body: R`<p>Michel Hénon (1976) built a 2D map that mimics a Poincaré section of the Lorenz flow:</p>
$$x_{n+1} = 1 - a x_n^2 + y_n,\qquad y_{n+1} = b\,x_n$$
<p>With $a = 1.4$, $b = 0.3$, the orbit traces a curved, layered <b>strange attractor</b>. Zooming in on any arc reveals that it is actually many parallel arcs: a Cantor-like structure across the layers.</p>
<p>Each step changes area by the Jacobian determinant:</p>
$$\det J = \begin{vmatrix} -2a x & 1 \\ b & 0 \end{vmatrix} = -b$$
<p>so areas shrink by $|b| = 0.3$ every step (dissipation), while the attractor's dimension is about 1.26. Lyapunov exponents: $\lambda_1 \approx 0.42$, $\lambda_2 \approx -1.62$, which sum to $\ln 0.3 \approx -1.20$.</p>
<p>Change $a$ and $b$. Small $a$ gives periodic orbits; $a$ near 1.4 gives chaos; larger $a$ sends orbits to infinity.</p>`,
      widget: "henon", widgetOpts: {},
      formulas: [{ name: "Hénon map", tex: R`x_{n+1}=1-ax_n^2+y_n,\ \ y_{n+1}=bx_n` }, { name: "Area contraction", tex: R`|\det J|=|b|` }, { name: "Exponent sum", tex: R`\lambda_1+\lambda_2=\ln|b|` }],
      quiz: [
        { q: "In the Hénon map, each step multiplies areas by…", options: ["a", "|b|", "1", "2"], a: 1, why: R`$|\det J| = |b|$.` },
        { q: "The classic chaotic Hénon parameters are…", options: ["a = 1.4, b = 0.3", "a = 4, b = 1", "a = 0.3, b = 1.4", "a = 28, b = 10"], a: 0, why: "Hénon used a = 1.4, b = 0.3." }
      ] },
    { id: "m10l2", title: "The Rössler attractor",
      body: R`<p>Otto Rössler (1976) designed an even simpler chaotic flow, with just one nonlinear term:</p>
$$\dot x = -y - z,\qquad \dot y = x + a y,\qquad \dot z = b + z(x - c)$$
<p>With $a = b = 0.2$, $c = 5.7$, the orbit spirals outward in the x–y plane, then is lifted up in $z$ and folded back to the centre. It is the clearest picture of the <b>stretch-and-fold</b> mechanism.</p>
<p>Increasing $c$ takes the Rössler system through a period-doubling cascade:</p>
<table class="tbl"><tr><th>c</th><th>Behaviour</th></tr>
<tr><td>2.5</td><td>Period 1</td></tr><tr><td>3.5</td><td>Period 2</td></tr>
<tr><td>4.0</td><td>Period 4</td></tr><tr><td>5.7</td><td>Chaos</td></tr></table>`,
      widget: "lorenz", widgetOpts: { mode: "rossler" },
      formulas: [{ name: "Rössler system", tex: R`\dot x=-y-z,\ \ \dot y=x+ay,\ \ \dot z=b+z(x-c)` }],
      quiz: [
        { q: "How many nonlinear terms does the Rössler system have?", options: ["0", "1", "2", "3"], a: 1, why: R`Only $zx$ in the $\dot z$ equation.` },
        { q: "As c increases in the Rössler system, the route to chaos is…", options: ["Intermittency", "Period doubling", "Crisis only", "None"], a: 1, why: "Period 1 → 2 → 4 → … → chaos." }
      ] },
    { id: "m10l3", title: "Stretching and folding: the horseshoe",
      body: R`<p>Stephen Smale's <b>horseshoe map</b> is the geometric heart of chaos:</p>
<ol><li><b>Stretch</b> a square to be long and thin.</li>
<li><b>Fold</b> it into a horseshoe shape.</li>
<li><b>Place</b> it back over the original square.</li></ol>
<p>Points that stay in the square forever form a Cantor set (a product of two Cantor sets). On it, the dynamics are equivalent to <b>shifting a sequence of 0s and 1s</b>: which leg of the horseshoe the point visits at each step. This is <b>symbolic dynamics</b>.</p>
$$\ldots s_{-2}s_{-1}.s_0 s_1 s_2\ldots \ \xrightarrow{\ \sigma\ }\ \ldots s_{-1}s_0.s_1 s_2\ldots$$
<p>Because every sequence of 0s and 1s is allowed, there are periodic orbits of every period, plus orbits that wander forever without repeating. Whenever a system contains a horseshoe (for example near a homoclinic tangle), it contains chaos.</p>`,
      formulas: [{ name: "Shift map", tex: R`\sigma(\ldots s_{-1}.s_0s_1\ldots)=\ldots s_{-1}s_0.s_1\ldots` }],
      quiz: [
        { q: "What three steps define Smale's horseshoe?", options: ["Stretch, fold, place back", "Heat, cool, mix", "Add, multiply, divide", "Rotate, reflect, translate"], a: 0, why: "Stretching and folding inside the square." },
        { q: "Symbolic dynamics describes orbits as…", options: ["Real numbers only", "Sequences of symbols such as 0s and 1s", "Fourier coefficients", "Matrices"], a: 1, why: "Each symbol records which region the orbit visits." }
      ] },
    { id: "m10l4", title: "Period three implies chaos",
      body: R`<p>Li and Yorke (1975) proved a striking theorem for continuous maps of an interval:</p>
<p class="tip">If $f$ has a point of period 3, then it has points of every period, and an uncountable set of points that wander chaotically.</p>
<p>It is a special case of <b>Sharkovskii's theorem</b> (1964), which orders all positive integers:</p>
$$3 \rhd 5 \rhd 7 \rhd \dots \rhd 2\cdot3 \rhd 2\cdot5 \rhd \dots \rhd 2^2\cdot3 \rhd \dots \rhd 2^3 \rhd 2^2 \rhd 2 \rhd 1$$
<p>If $f$ has a cycle of period $p$, it has cycles of every period that comes after $p$ in this order. Period 3 comes first, so it forces everything.</p>
<p>In the logistic map, the period-3 window opens at $r = 1+\sqrt8 \approx 3.8284$. Look at the bifurcation diagram there and you'll see three clean branches emerge from the chaos.</p>`,
      widget: "bifurcation", widgetOpts: { rMin: 3.8, rMax: 3.87 },
      formulas: [{ name: "Sharkovskii order (start)", tex: R`3\rhd5\rhd7\rhd\cdots\rhd 2^2\rhd2\rhd1` }],
      quiz: [
        { q: "According to Li–Yorke, a map with a period-3 point has…", options: ["Only period 3", "Periods of every length", "No other periods", "Only even periods"], a: 1, why: "Period three implies all periods (and chaos)." },
        { q: "In Sharkovskii's order, which period appears last (forced by all others)?", options: ["1", "2", "3", "7"], a: 0, why: "Period 1 (a fixed point) is forced by any cycle." }
      ] }
  ]
});

MODULES.push({
  id: "m11", title: "Chaos in Data", icon: "📊",
  intro: "Real measurements are noisy time series. How can we tell chaos from randomness?",
  lessons: [
    { id: "m11l1", title: "Chaos or noise?",
      body: R`<p>A chaotic time series and random noise can look equally messy. One simple test is the <b>return map</b>: plot each value against the next, $(x_n, x_{n+1})$.</p>
<ul><li><b>Random noise</b>: a shapeless cloud.</li>
<li><b>Deterministic chaos</b>: a clean curve or structured shape, since $x_{n+1}$ is a function of $x_n$.</li></ul>
<p>Compare the two below. The logistic data trace the parabola $x_{n+1} = 4x_n(1-x_n)$, revealing the hidden rule.</p>
<p>The <b>power spectrum</b> helps too: periodic signals give sharp peaks, while chaos and noise both give broad spectra. So a broad spectrum alone does not prove chaos.</p>
<table class="tbl"><tr><th>Test</th><th>Periodic</th><th>Chaotic</th><th>Noise</th></tr>
<tr><td>Return map</td><td>Few points</td><td>Structured curve</td><td>Cloud</td></tr>
<tr><td>Spectrum</td><td>Sharp peaks</td><td>Broadband</td><td>Broadband</td></tr>
<tr><td>Largest Lyapunov exponent</td><td>&lt; 0</td><td>&gt; 0</td><td>Ill-defined</td></tr>
<tr><td>Short-term prediction</td><td>Excellent</td><td>Good, then fails</td><td>Poor</td></tr></table>`,
      widget: "embedding", widgetOpts: {},
      formulas: [{ name: "Return map", tex: R`(x_n,\ x_{n+1})` }],
      quiz: [
        { q: "A return map of random noise looks like…", options: ["A clean curve", "A shapeless cloud", "A single point", "A straight line"], a: 1, why: "Successive values of noise are unrelated." },
        { q: "Why is a broad power spectrum NOT proof of chaos?", options: ["Noise also has a broad spectrum", "Chaos has sharp peaks", "Spectra are always flat", "It is proof"], a: 0, why: "Both chaos and noise are broadband." }
      ] },
    { id: "m11l2", title: "Reconstructing attractors: Takens' theorem",
      body: R`<p>Usually we measure only <b>one</b> variable, such as a voltage or a temperature. Remarkably, the full attractor can be rebuilt from a single time series using <b>delay coordinates</b>:</p>
$$\mathbf{y}_n = \big(x_n,\ x_{n-\tau},\ x_{n-2\tau},\ \dots,\ x_{n-(m-1)\tau}\big)$$
<p><b>Takens' theorem</b> (1981): if the embedding dimension satisfies</p>
$$m \ge 2d + 1$$
<p>(where $d$ is the attractor's dimension), the reconstructed attractor is a faithful copy of the original: same dimension, same Lyapunov exponents.</p>
<p><b>Choosing τ:</b> too small and all coordinates are nearly equal; too large and they become unrelated. A common choice is the first minimum of the <b>mutual information</b>, or where the autocorrelation drops to $1/e$.</p>
<p><b>Choosing m:</b> increase m until “false nearest neighbours” (points that were close only because of projection) disappear.</p>`,
      widget: "embedding", widgetOpts: { mode: "lorenz" },
      formulas: [{ name: "Delay vector", tex: R`\mathbf y_n=(x_n,x_{n-\tau},\dots,x_{n-(m-1)\tau})` }, { name: "Takens' condition", tex: R`m\ge 2d+1` }],
      quiz: [
        { q: "To embed an attractor of dimension 2.06, Takens' theorem guarantees success with m ≥ …", options: ["2", "3", "5.12, so m = 6", "10"], a: 2, why: R`$2(2.06)+1 = 5.12$, so $m = 6$ is guaranteed (often 3 works in practice).` },
        { q: "Delay embedding lets us reconstruct an attractor from…", options: ["All variables", "A single measured time series", "Only the equations", "A photograph"], a: 1, why: "That is the power of Takens' theorem." }
      ] },
    { id: "m11l3", title: "Correlation dimension",
      body: R`<p>Grassberger and Procaccia (1983) estimated attractor dimension directly from data with the <b>correlation sum</b>, the fraction of pairs of points closer than $\varepsilon$:</p>
$$C(\varepsilon) = \frac{2}{N(N-1)}\sum_{i<j}\Theta\big(\varepsilon - \|\mathbf y_i - \mathbf y_j\|\big)$$
<p>where $\Theta$ is the step function. For small $\varepsilon$, $C(\varepsilon) \propto \varepsilon^{D_2}$, so</p>
$$D_2 = \lim_{\varepsilon\to 0}\frac{\log C(\varepsilon)}{\log \varepsilon}$$
<p><b>Procedure:</b> compute $C(\varepsilon)$ for embedding dimensions $m = 1,2,3,\dots$ and read the slope.</p>
<ul><li>For <b>chaos</b>, the slope saturates at a finite value (e.g. ≈ 2.05 for Lorenz) as m grows.</li>
<li>For <b>noise</b>, the slope keeps increasing with m (noise fills every dimension).</li></ul>
<p class="tip">Caution: short or noisy datasets give misleadingly low dimensions. Rule of thumb: you need at least about $10^{D_2/2}$ to $10^{D_2}$ points, and surrogate-data tests to rule out linear noise.</p>`,
      formulas: [{ name: "Correlation sum", tex: R`C(\varepsilon)=\dfrac{2}{N(N-1)}\sum_{i<j}\Theta(\varepsilon-\|\mathbf y_i-\mathbf y_j\|)` }, { name: "Correlation dimension", tex: R`D_2=\lim_{\varepsilon\to0}\dfrac{\log C(\varepsilon)}{\log\varepsilon}` }],
      quiz: [
        { q: "For noise, as the embedding dimension m increases, the estimated D₂…", options: ["Saturates", "Keeps increasing", "Drops to zero", "Equals 2.05"], a: 1, why: "Noise fills every dimension you give it." },
        { q: "C(ε) is the fraction of point pairs…", options: ["Farther than ε", "Closer than ε", "Exactly ε apart", "On the attractor"], a: 1, why: "It counts close pairs." }
      ] },
    { id: "m11l4", title: "Forecasting chaotic data",
      body: R`<p>Chaos is the enemy of long-term prediction but the friend of short-term prediction: because there is a deterministic rule, the near future can be forecast better than with linear statistical models.</p>
<p><b>Method of analogues</b> (Lorenz): find past states in the reconstructed phase space that are closest to today's state and see what happened next.</p>
$$\hat x_{n+k} = \frac{1}{K}\sum_{j \in \mathcal N_K(n)} x_{j+k}$$
<p>where $\mathcal N_K(n)$ are the $K$ nearest neighbours of $\mathbf y_n$.</p>
<p>Forecast error grows roughly as $e^{\lambda_1 k}$ with the horizon $k$. A plot of error against horizon that rises exponentially, then saturates, is itself evidence of chaos (Sugihara and May, 1990).</p>
<table class="tbl"><tr><th>Field</th><th>Typical use</th></tr>
<tr><td>Power engineering</td><td>Short-term load forecasting</td></tr>
<tr><td>Hydrology</td><td>River flow, rainfall</td></tr>
<tr><td>Finance / tourism</td><td>Testing demand or price series for nonlinear structure</td></tr>
<tr><td>Medicine</td><td>Heart-rate variability, EEG seizure prediction</td></tr></table>`,
      formulas: [{ name: "Analogue forecast", tex: R`\hat x_{n+k}=\dfrac1K\sum_{j\in\mathcal N_K(n)}x_{j+k}` }, { name: "Error growth", tex: R`E(k)\approx E_0\,e^{\lambda_1 k}` }],
      quiz: [
        { q: "The method of analogues forecasts by…", options: ["Fitting a straight line", "Using what followed the most similar past states", "Random guessing", "Averaging all data"], a: 1, why: "Nearest neighbours in phase space give the forecast." },
        { q: "Forecast error that grows exponentially with horizon suggests…", options: ["Pure noise", "Deterministic chaos", "A periodic signal", "Measurement bias"], a: 1, why: "Exponential growth reflects a positive Lyapunov exponent." }
      ] }
  ]
});

MODULES.push({
  id: "m12", title: "Applications", icon: "⚡",
  intro: "Chaos in circuits, control, communications, ecology, economics and beyond.",
  lessons: [
    { id: "m12l1", title: "Chua's circuit",
      body: R`<p>Leon Chua's circuit (1983) is the simplest electronic circuit proven to be chaotic. It has two capacitors, one inductor, one resistor and one nonlinear resistor (the <b>Chua diode</b>, built from op-amps), with a piecewise-linear current–voltage curve.</p>
<p>In dimensionless form:</p>
$$\dot x = \alpha\big(y - x - h(x)\big),\qquad \dot y = x - y + z,\qquad \dot z = -\beta y$$
$$h(x) = m_1 x + \tfrac12(m_0 - m_1)\big(|x+1| - |x-1|\big)$$
<p>Here $x, y$ are the two capacitor voltages and $z$ is the inductor current. With $\alpha = 15.6$, $\beta = 28$, $m_0 = -1.143$, $m_1 = -0.714$, the circuit produces the famous <b>double-scroll</b> attractor, visible on an oscilloscope in X–Y mode.</p>
<p>Lower α and the circuit goes through period doubling to a single scroll, then the double scroll. It is a perfect lab exercise for engineering students.</p>`,
      widget: "lorenz", widgetOpts: { mode: "chua" },
      formulas: [{ name: "Chua's circuit", tex: R`\dot x=\alpha(y-x-h(x)),\ \ \dot y=x-y+z,\ \ \dot z=-\beta y` }, { name: "Chua diode", tex: R`h(x)=m_1x+\tfrac12(m_0-m_1)(|x+1|-|x-1|)` }],
      quiz: [
        { q: "Which component makes Chua's circuit nonlinear?", options: ["The inductor", "The capacitors", "The Chua diode (piecewise-linear resistor)", "The linear resistor"], a: 2, why: "Its piecewise-linear I–V curve provides the nonlinearity." },
        { q: "How do you see the double scroll in the lab?", options: ["Oscilloscope in X–Y mode on the two capacitor voltages", "A multimeter", "A spectrum analyser only", "An ohmmeter"], a: 0, why: "Plot V_C1 against V_C2." }
      ] },
    { id: "m12l2", title: "Controlling and synchronizing chaos",
      body: R`<p><b>Control (OGY method).</b> Ott, Grebogi and Yorke (1990) noticed that a chaotic attractor contains infinitely many <b>unstable periodic orbits</b>. Since chaos visits each one eventually, a tiny, well-timed adjustment of a parameter $p$ can keep the system on a chosen orbit:</p>
$$\delta p_n = -\,\frac{\lambda_u}{\lambda_u - 1}\,\frac{\mathbf f_u\cdot(\mathbf x_n - \mathbf x^*)}{\mathbf f_u\cdot \mathbf g}$$
<p>Small control effort, big effect. It has been used to stabilise lasers, mechanical systems, heart tissue and power converters.</p>
<p><b>Synchronization.</b> Pecora and Carroll (1990) showed two chaotic circuits can lock together if one drives the other. This enables <b>chaotic secure communication</b>: hide a message in a chaotic carrier; only a synchronized receiver can subtract the chaos and recover it.</p>
$$s(t) = x(t) + m(t),\qquad \hat m(t) = s(t) - x_r(t)$$
<p>Power electronics also meets chaos: DC–DC converters (buck, boost) can show period doubling and chaos as gain or load changes. Chaos-based <b>spread-spectrum clocking</b> can even reduce electromagnetic interference.</p>`,
      formulas: [{ name: "Chaotic masking", tex: R`s=x+m,\ \ \hat m=s-x_r` }, { name: "OGY idea", tex: R`\delta p_n \propto -\,(\mathbf x_n-\mathbf x^*)\ \text{(small, near the target orbit)}` }],
      quiz: [
        { q: "The OGY method controls chaos by…", options: ["Adding large forces", "Small parameter nudges to stabilise an unstable periodic orbit", "Removing nonlinearity", "Adding noise"], a: 1, why: "It exploits orbits already embedded in the attractor." },
        { q: "In chaotic communication, the receiver recovers the message by…", options: ["Synchronizing to the chaos and subtracting it", "Filtering low frequencies", "Amplifying the signal", "Ignoring the carrier"], a: 0, why: "Synchronized chaos cancels the carrier." }
      ] },
    { id: "m12l3", title: "Ecology, economics and society",
      body: R`<p><b>Ecology.</b> May's logistic map came from insect populations. Lab populations of flour beetles (Costantino et al., 1997) followed the period-doubling and chaotic patterns predicted by a model, a rare clean confirmation outside physics.</p>
<p><b>Economics: the cobweb model.</b> Farmers plant based on last season's price; supply then sets this season's price:</p>
$$p_{t+1} = D^{-1}\big(S(p_t^{e})\big),\qquad p_t^{e} = p_{t-1}$$
<p>With linear curves, prices either converge or oscillate. With nonlinear supply or expectations, they can be <b>chaotic</b>, producing boom–bust cycles with no outside shocks.</p>
<p><b>Tourism and services.</b> Visitor arrivals, hotel occupancy and prices are shaped by seasonality, word-of-mouth feedback and capacity limits. Researchers test such series for nonlinear determinism (return maps, Lyapunov exponents, BDS tests) before choosing forecasting models. Chaos theory also motivates scenario planning and resilience over single-point forecasts.</p>
<p><b>Education and organisations.</b> Complexity thinking views classrooms and institutions as nonlinear systems: small interventions can have large effects, and outcomes depend on history (path dependence).</p>`,
      widget: "cobweb", widgetOpts: { r: 3.7 },
      formulas: [{ name: "Cobweb price model", tex: R`p_{t+1}=D^{-1}(S(p_t))` }],
      quiz: [
        { q: "In the cobweb model, why can prices oscillate?", options: ["Supply reacts to last period's price", "Demand is fixed", "Prices are set randomly", "There is no supply"], a: 0, why: "The lag between price and production creates feedback." },
        { q: "Before forecasting a tourism series with a nonlinear model, researchers often…", options: ["Assume it is linear", "Test for nonlinear determinism or chaos", "Remove all data", "Use only the mean"], a: 1, why: "Tests like return maps or BDS check for nonlinear structure." }
      ] },
    { id: "m12l4", title: "Review: the big picture",
      body: R`<p>Congratulations on completing the course! Here is chaos theory on one page:</p>
<table class="tbl"><tr><th>Idea</th><th>Key formula or fact</th><th>Module</th></tr>
<tr><td>Dynamical system</td><td>$x_{n+1}=f(x_n)$, $\dot x=f(x)$</td><td>1</td></tr>
<tr><td>Stability</td><td>Maps: $|f'(x^*)|<1$; flows: $f'(x^*)<0$</td><td>2</td></tr>
<tr><td>Logistic map</td><td>$x_{n+1}=rx_n(1-x_n)$</td><td>3</td></tr>
<tr><td>Universality</td><td>Feigenbaum $\delta\approx4.669$</td><td>4</td></tr>
<tr><td>Sensitivity</td><td>$\lambda=\frac1n\sum\ln|f'(x_i)|>0$</td><td>5</td></tr>
<tr><td>Strange attractor</td><td>Lorenz: σ = 10, ρ = 28, β = 8/3</td><td>6</td></tr>
<tr><td>Minimum dimension</td><td>Flows need ≥ 3 dimensions</td><td>7</td></tr>
<tr><td>Fractal dimension</td><td>$D=\log N/\log(1/s)$</td><td>8</td></tr>
<tr><td>Mandelbrot set</td><td>$z\mapsto z^2+c$, bounded orbit of 0</td><td>9</td></tr>
<tr><td>Stretch and fold</td><td>Hénon, Rössler, horseshoe</td><td>10</td></tr>
<tr><td>Chaos in data</td><td>Takens: $m\ge2d+1$</td><td>11</td></tr>
<tr><td>Limit cycles, synchronization, Hamiltonian and spatiotemporal chaos</td><td>Hopf: $r^*=\sqrt\mu$; Kuramoto $K_c$; KAM; coupled maps</td><td>12</td></tr>
<tr><td>Applications</td><td>Chua's circuit, control, synchronization</td><td>13</td></tr></table>
<p><b>Next steps:</b> review the lessons in the “Worth reviewing” list, keep the Formulas tab as your study sheet, and try a hands-on project: build Chua's circuit, or test a real time series from your field with a return map.</p>
<p class="tip">Suggested reading: James Gleick, <i>Chaos: Making a New Science</i> (popular); Steven Strogatz, <i>Nonlinear Dynamics and Chaos</i> (textbook); Kathleen Alligood, Tim Sauer &amp; James Yorke, <i>Chaos: An Introduction to Dynamical Systems</i>.</p>`,
      formulas: [],
      quiz: [
        { q: "Which quantity best tells you whether a system is chaotic?", options: ["The largest Lyapunov exponent's sign", "The number of variables", "The mean value", "The sampling rate"], a: 0, why: "A positive largest Lyapunov exponent signals chaos." },
        { q: "Which pair of tools reconstructs and measures an attractor from one time series?", options: ["Delay embedding and correlation dimension", "Ohm's law and KCL", "Mean and variance", "Shapley and Nash"], a: 0, why: "Takens embedding followed by Grassberger–Procaccia." },
        { q: "A 2D autonomous flow can be chaotic.", options: ["True", "False"], a: 1, why: "Poincaré–Bendixson rules it out; at least 3 dimensions are needed." }
      ] }
  ]
});
