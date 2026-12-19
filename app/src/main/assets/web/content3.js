/* Chaos Theory Steps — advanced module: limit cycles, synchronization, Hamiltonian and spatiotemporal chaos. */
MODULES.push({
  id: "x1", title: "Beyond the basics", icon: "🌐",
  intro: "Self-sustained oscillations, synchronization, chaos without friction, and chaos spread out in space.",
  lessons: [
    { id: "x1l1", title: "Limit cycles and the Hopf bifurcation",
      body: R`<p>A heartbeat, a cricket's chirp and an electronic oscillator all repeat the same rhythm, and if disturbed they <b>return to it</b>. In phase space this rhythm is a <b>limit cycle</b>: an isolated closed orbit that nearby orbits spiral toward.</p>
<p><b>The Van der Pol oscillator</b> (1920s, vacuum-tube circuits):</p>
$$\ddot x - \mu\,(1 - x^2)\,\dot x + x = 0$$
<p>When $|x| &lt; 1$ the middle term pumps energy in (negative damping); when $|x| &gt; 1$ it takes energy out. The balance is a limit cycle with amplitude close to 2 for any $\mu &gt; 0$. Small $\mu$ gives a smooth, sine-like wave; large $\mu$ gives sudden jumps called <b>relaxation oscillations</b>, the shape of a heartbeat.</p>
<p><b>How limit cycles are born: the Hopf bifurcation.</b> A stable equilibrium whose eigenvalues are a complex pair $a \pm i\omega$ loses stability when $a$ crosses zero. In the simplest (normal) form, written for the amplitude $r$:</p>
$$\dot r = \mu r - r^3$$
<p>For $\mu &lt; 0$ the amplitude dies away; for $\mu &gt; 0$ it grows to $r^* = \sqrt{\mu}$, a small oscillation whose size grows like the square root of how far past the threshold you are.</p>
<p class="key"><b>Why two dimensions are not enough for chaos.</b> The Poincaré–Bendixson theorem says a bounded orbit of a flow in the plane can only approach a fixed point or a closed orbit. Trajectories cannot cross, so there is no room to stretch and fold. That is why the Lorenz system needs three variables.</p>`,
      widget: "adv_vdp", labName: "Van der Pol oscillator: limit cycles",
      formulas: [{ name: "Van der Pol oscillator", tex: R`\ddot x-\mu(1-x^2)\dot x+x=0` }, { name: "Hopf normal form", tex: R`\dot r=\mu r-r^3,\qquad r^*=\sqrt{\mu}` }],
      quiz: [
        { q: "What is a limit cycle?", options: ["Any closed orbit", "An isolated closed orbit that nearby orbits approach (or leave)", "A fixed point", "A chaotic attractor"], a: 1, why: "Unlike the many closed orbits of a frictionless pendulum, a limit cycle is isolated and attracts (or repels) its neighbours." },
        { q: "Why can't a two-dimensional flow be chaotic?", options: ["It has too few parameters", "Orbits cannot cross, so a bounded orbit must approach a fixed point or a closed orbit (Poincaré–Bendixson)", "It has no fixed points", "It is always linear"], a: 1, why: "Stretching and folding needs a third dimension for orbits to pass over each other." },
        { q: R`In $\dot r = \mu r - r^3$ with $\mu = 0.04$, what is the oscillation amplitude?`, options: ["0.04", "0.2", "2", "0"], a: 1, why: R`$r^* = \sqrt{0.04} = 0.2$.` }
      ] },
    { id: "x1l2", title: "Synchronization: fireflies and the Kuramoto model",
      body: R`<p>In parts of Southeast Asia, including the Philippines, thousands of fireflies in a tree flash in unison. Nobody conducts them: each firefly slightly adjusts its rhythm toward its neighbours. The same thing happens with heart pacemaker cells, applause in a theatre, power generators on a grid and metronomes on a shared table.</p>
<p><b>The Kuramoto model</b> (1975): $N$ oscillators, each with its own natural frequency $\omega_i$, each nudged toward the others:</p>
$$\dot\theta_i = \omega_i + \frac{K}{N}\sum_{j=1}^{N}\sin(\theta_j - \theta_i)$$
<p>The <b>order parameter</b> measures how synchronized they are:</p>
$$r = \Big|\frac1N\sum_{j=1}^{N} e^{i\theta_j}\Big|$$
<p>Think of each oscillator as a dot on a circle: $r = 0$ when the dots are spread all round, $r = 1$ when they all sit together.</p>
<p><b>The surprise:</b> nothing happens until the coupling $K$ passes a critical value, then synchronization appears suddenly, like a phase transition. For natural frequencies spread as a bell curve with standard deviation 1, the threshold is</p>
$$K_c = \frac{2}{\pi g(0)} = 2\sqrt{\frac{2}{\pi}} \approx 1.60$$
<p>where $g(0) = 1/\sqrt{2\pi}$ is the height of the frequency distribution at its centre. The simulator lets you cross the threshold yourself.</p>
<p class="tip">Chaotic systems can synchronize too: this is how the chaotic secure communication of Modules 15 and 16 works.</p>`,
      widget: "adv_kuramoto", labName: "Kuramoto model: synchronization",
      formulas: [{ name: "Kuramoto model", tex: R`\dot\theta_i=\omega_i+\frac KN\sum_{j=1}^{N}\sin(\theta_j-\theta_i)` }, { name: "Order parameter", tex: R`r=\Big|\frac1N\sum_{j=1}^{N}e^{i\theta_j}\Big|` }, { name: "Critical coupling", tex: R`K_c=\frac{2}{\pi g(0)}` }],
      quiz: [
        { q: "What does the order parameter r = 1 mean?", options: ["No synchronization", "All oscillators have the same phase", "Half are synchronized", "The system is chaotic"], a: 1, why: "All the dots on the circle sit at one point, so the average has length 1." },
        { q: "What happens as the coupling K increases past K_c?", options: ["Nothing changes", "Synchronization appears suddenly and grows", "All oscillators stop", "The frequencies become equal before coupling"], a: 1, why: "Below K_c, r stays near 0 (apart from small random fluctuations); above it, a synchronized group forms." }
      ] },
    { id: "x1l3", title: "Hamiltonian chaos: the standard map",
      body: R`<p>Everything so far had friction, which shrinks volumes and creates attractors. Planets, particle beams in accelerators and ideal pendulums have (almost) <b>no friction</b>. Their dynamics are <b>Hamiltonian</b>: phase-space area is preserved, so there are no attractors. Chaos still appears, but it looks different.</p>
<p><b>The standard (Chirikov) map</b> models a rotor kicked once per period:</p>
$$p_{n+1} = p_n + K\sin\theta_n,\qquad \theta_{n+1} = \theta_n + p_{n+1}\quad(\bmod 2\pi)$$
<p>$\theta$ is the angle, $p$ the angular momentum and $K$ the strength of the kicks.</p>
<table class="tbl"><tr><th>K</th><th>Phase portrait</th></tr>
<tr><td>0</td><td>Every orbit is a horizontal line: p never changes</td></tr>
<tr><td>Small (about 0.5)</td><td>Most lines survive as wavy curves (<b>KAM tori</b>), with thin chaotic layers and island chains between them</td></tr>
<tr><td>Near 0.97</td><td>The last curve that spans the whole picture breaks (Greene's value ≈ 0.9716)</td></tr>
<tr><td>Large (above about 2)</td><td>A chaotic sea fills most of the picture, with small regular islands</td></tr></table>
<p class="key">The <b>KAM theorem</b> (Kolmogorov, Arnold, Moser) says that for small enough perturbations most regular orbits survive, deformed. Chaos creeps in from thin layers and spreads as the perturbation grows. This mixed picture of islands in a chaotic sea is the fingerprint of Hamiltonian chaos.</p>`,
      widget: "adv_standard", labName: "Standard map: islands in a chaotic sea",
      formulas: [{ name: "Standard (Chirikov) map", tex: R`p_{n+1}=p_n+K\sin\theta_n,\quad \theta_{n+1}=\theta_n+p_{n+1}\ (\bmod 2\pi)` }, { name: "Area preservation", tex: R`\det J = 1` }],
      quiz: [
        { q: "Why do Hamiltonian systems have no attractors?", options: ["They have no fixed points", "They preserve phase-space area, so orbits cannot all crowd onto a smaller set", "They are linear", "They are random"], a: 1, why: "An attractor needs volumes to shrink; area preservation forbids that." },
        { q: "What does the KAM theorem say?", options: ["Every perturbation causes chaos", "For small perturbations most regular orbits survive, slightly deformed", "Chaos is impossible without friction", "All orbits become periodic"], a: 1, why: "Regular tori persist under small perturbations; chaos starts in thin layers." }
      ] },
    { id: "x1l4", title: "Spatiotemporal chaos: coupled map lattices",
      body: R`<p>Turbulence, flame fronts, heart arrhythmias and traffic waves are chaotic in <b>time and space</b> at once. A simple model (Kaneko 1984) is a row of logistic maps, each one nudged by its two neighbours:</p>
$$x_i(t+1) = (1-\varepsilon)\,f\big(x_i(t)\big) + \frac{\varepsilon}{2}\Big[f\big(x_{i-1}(t)\big) + f\big(x_{i+1}(t)\big)\Big]$$
<p>Here $f(x) = r x(1-x)$, $i$ numbers the sites (the ends wrap around into a ring) and $\varepsilon$ is the coupling strength between neighbours.</p>
<table class="tbl"><tr><th>Coupling ε</th><th>What the space–time picture shows</th></tr>
<tr><td>0</td><td>Independent chaotic sites: salt-and-pepper noise</td></tr>
<tr><td>Small</td><td>Patches that stay ordered for a while, separated by chaotic defects</td></tr>
<tr><td>Medium</td><td>Frozen domains, travelling waves or spatiotemporal intermittency (order and chaos side by side)</td></tr>
<tr><td>Large, near 1</td><td>Neighbours pull each other together; large regions move in step</td></tr></table>
<p>The simulator draws one row per time step: time runs downward, space runs across, and the colour is the value of $x$.</p>
<p class="tip">Coupled map lattices are a gateway to pattern formation, turbulence models and networks of chaotic units, an active research area.</p>`,
      widget: "adv_cml", labName: "Coupled map lattice: space–time chaos",
      formulas: [{ name: "Coupled map lattice", tex: R`x_i(t+1)=(1-\varepsilon)f(x_i)+\tfrac{\varepsilon}{2}\big[f(x_{i-1})+f(x_{i+1})\big]` }],
      quiz: [
        { q: "In a coupled map lattice, what does ε control?", options: ["The growth rate", "How strongly each site is pulled by its neighbours", "The number of sites", "The time step"], a: 1, why: "ε is the coupling strength between neighbouring sites." },
        { q: "What does a space–time diagram show?", options: ["Only the final state", "The whole row of sites at every time step, stacked as rows", "A Poincaré section", "The Lyapunov spectrum"], a: 1, why: "Each row is the lattice at one time; stacking rows shows how patterns move and change." }
      ] }
  ]
});
