/* Chaos Theory Steps — full lectures, part 6 (chaos in data; beyond the basics; applications). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m11l1 = R`
<h3>Two messy signals</h3>
<p>Suppose you measure a voltage, a river level or daily hotel bookings, and the record looks irregular. Is it random noise, or deterministic chaos hiding a simple rule? The answer matters: chaos can be predicted a short way ahead and sometimes controlled; noise cannot. But plotted against time, the two can look identical.</p>

<h3>Test 1: the return map</h3>
<p>Plot each value against the next one: the points $(x_n, x_{n+1})$.</p>
<ul><li><b>Random noise:</b> the next value has nothing to do with the current one, so the points form a shapeless cloud.</li>
<li><b>Deterministic chaos:</b> the next value is a function of the current one, so the points fall on a clean curve.</li></ul>
<p><b>Example.</b> A series begins 0.3000, 0.8400, 0.5376, 0.9943, 0.0225, 0.0879, … The return-map points are (0.30, 0.84), (0.84, 0.54), (0.54, 0.99), (0.99, 0.02), (0.02, 0.09). Check one: $4 \times 0.84 \times 0.16 = 0.5376$. All points lie on the parabola $x_{n+1} = 4x_n(1 - x_n)$. The return map has revealed the hidden rule.</p>
<p>If the dynamics need two previous values (like the Hénon map), plot $(x_n, x_{n+1}, x_{n+2})$ in 3D, or use the delay embedding of the next lesson.</p>

<h3>Test 2: the power spectrum</h3>
<p>A spectrum shows how much of each frequency a signal contains. Periodic signals give sharp peaks. Chaos and noise both give broad, continuous spectra. So a broad spectrum does <b>not</b> prove chaos; it only rules out simple periodicity.</p>

<h3>Test 3: the largest Lyapunov exponent</h3>
<p>Find pairs of nearby points in the data and track how their distance grows. Exponential growth with a clear rate means $\lambda_1 &gt; 0$: chaos. For noise, distances jump to large values immediately and no steady rate exists.</p>

<h3>Summary of the tests</h3>
<table class="tbl"><tr><th>Test</th><th>Periodic</th><th>Chaotic</th><th>Noise</th></tr>
<tr><td>Return map</td><td>A few points</td><td>Structured curve</td><td>Cloud</td></tr>
<tr><td>Spectrum</td><td>Sharp peaks</td><td>Broadband</td><td>Broadband</td></tr>
<tr><td>Largest Lyapunov exponent</td><td>&lt; 0</td><td>&gt; 0</td><td>Ill-defined</td></tr>
<tr><td>Correlation dimension (lesson 3)</td><td>1</td><td>Finite, non-integer</td><td>Keeps growing</td></tr>
<tr><td>Short-term prediction</td><td>Excellent</td><td>Good, then fails</td><td>Poor</td></tr></table>

<h3>Cautions</h3>
<ul><li><b>Measurement noise</b> blurs the return map's curve into a band. Mild blurring is normal.</li>
<li><b>Coloured noise</b> (noise with memory) can create apparent structure. Use <b>surrogate data</b>: shuffle the phases of the data's spectrum to make random series with the same spectrum, and check that your test gives a clearly different answer for the real data.</li>
<li>Real systems usually mix chaos and noise; the question is often "how much determinism is there?"</li></ul>
<p class="key">A return map is the quickest test for chaos: plot $x_{n+1}$ against $x_n$. A curve means a deterministic rule; a cloud means noise.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chaos and noise can look alike in time series and spectra.</li>
<li>Return map $(x_n, x_{n+1})$: curve for chaos, cloud for noise.</li>
<li>Broadband spectra occur in both; positive $\lambda_1$ points to chaos.</li>
<li>Use surrogate data to guard against being fooled.</li></ul></div>`;

LECTURES.m11l2 = R`
<h3>Seeing the whole from one part</h3>
<p>In most experiments you measure only one variable: one voltage in a circuit, the temperature at one place, one stock price. The system's true state may have three, ten or more variables. Can you still see its attractor? Surprisingly, yes.</p>

<h3>Delay coordinates</h3>
<p>Build vectors from the single series using values at a fixed time lag $\tau$:</p>
<p>$$\mathbf{y}_n = \big(x_n,\ x_{n-\tau},\ x_{n-2\tau},\ \dots,\ x_{n-(m-1)\tau}\big)$$</p>
<ul><li>$m$ is the <b>embedding dimension</b>: how many numbers each vector has.</li>
<li>$\tau$ is the <b>delay</b>: how many steps back each extra coordinate looks.</li></ul>
<p><b>By hand</b>, with the series 2, 5, 3, 8, 6, 9, 4 and $m = 3$, $\tau = 1$:</p>
<table class="tbl"><tr><th>$n$</th><th>$\mathbf y_n = (x_n, x_{n-1}, x_{n-2})$</th></tr>
<tr><td>3</td><td>(3, 5, 2)</td></tr>
<tr><td>4</td><td>(8, 3, 5)</td></tr>
<tr><td>5</td><td>(6, 8, 3)</td></tr>
<tr><td>6</td><td>(9, 6, 8)</td></tr>
<tr><td>7</td><td>(4, 9, 6)</td></tr></table>
<p>Each vector is one point in a 3D "reconstructed" phase space. Plotting them all traces a shape.</p>

<h3>Takens' theorem</h3>
<p>Why should this work? Because in a deterministic system, the past values of one variable carry information about the others: today's temperature depends on yesterday's wind. Floris Takens proved in 1981 that, for almost any choice of measured variable and delay, the reconstructed attractor is a faithful copy of the original (same dimension, same Lyapunov exponents) as long as</p>
<p>$$m \ge 2d + 1$$</p>
<p>where $d$ is the dimension of the original attractor. For the Lorenz attractor ($d \approx 2.06$), $m = 6$ is guaranteed to work; in practice $m = 3$ often looks right already. Sauer, Yorke and Casdagli (1991) showed that $m &gt; 2D$, where $D$ is the attractor's box-counting dimension, is enough for typical cases.</p>
<p>Try it in the tool below: from only the $x$ values of the Lorenz system, plotting $(x(t), x(t - \tau))$ reproduces the two-winged butterfly.</p>

<h3>Choosing the delay $\tau$</h3>
<ul><li><b>Too small:</b> $x_n$ and $x_{n-\tau}$ are almost equal, so all points lie near the diagonal line.</li>
<li><b>Too large:</b> the coordinates become unrelated (chaos destroys the connection), and the picture becomes a cloud.</li>
<li><b>Common choices:</b> the first minimum of the <b>mutual information</b> between $x_n$ and $x_{n-\tau}$, or the lag where the autocorrelation drops to $1/e \approx 0.37$.</li></ul>
<p><b>Example.</b> If a signal's autocorrelation is 0.9 at lag 1, 0.6 at lag 3, 0.37 at lag 5 and 0.1 at lag 8, choose $\tau = 5$.</p>

<h3>Choosing the dimension $m$</h3>
<p>Use <b>false nearest neighbours</b> (Kennel, Brown and Abarbanel, 1992). In too few dimensions, the attractor is squashed and points that are far apart in reality appear close (like two cars at different heights on a bridge seen from above). Increase $m$ by one; if many neighbours suddenly move far apart, they were false. Keep increasing $m$ until the fraction of false neighbours drops to nearly zero.</p>
<p class="key">From one measured signal you can rebuild the attractor with delay vectors. This turns chaos theory into a practical data-analysis tool for engineers, doctors and economists.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Delay vector: $\mathbf y_n = (x_n, x_{n-\tau}, \dots, x_{n-(m-1)\tau})$.</li>
<li>Takens: $m \ge 2d + 1$ gives a faithful copy of the attractor.</li>
<li>Choose $\tau$ by mutual information or autocorrelation $1/e$.</li>
<li>Choose $m$ by false nearest neighbours.</li></ul></div>`;

LECTURES.m11l3 = R`
<h3>Measuring dimension from data</h3>
<p>Box counting (Module 9) needs many points to fill tiny boxes, which real data rarely has. In 1983 Peter Grassberger and Itamar Procaccia found a more efficient method based on pairs of points.</p>

<h3>The correlation sum</h3>
<p>Take $N$ reconstructed points $\mathbf y_i$. For a distance $\varepsilon$, count the fraction of pairs closer than $\varepsilon$:</p>
<p>$$C(\varepsilon) = \frac{2}{N(N-1)}\sum_{i&lt;j}\Theta\big(\varepsilon - \|\mathbf y_i - \mathbf y_j\|\big)$$</p>
<ul><li>$\|\mathbf y_i - \mathbf y_j\|$ is the distance between two points.</li>
<li>$\Theta$ is the step function: 1 if its argument is positive (the pair is closer than $\varepsilon$), 0 otherwise.</li>
<li>$N(N-1)/2$ is the total number of pairs, so $C$ is a fraction between 0 and 1.</li></ul>
<p>For small $\varepsilon$, the fraction scales as a power: $C(\varepsilon) \propto \varepsilon^{D_2}$. On a line (dimension 1), halving $\varepsilon$ halves the count; in a plane (dimension 2), it divides it by 4. So</p>
<p>$$D_2 = \lim_{\varepsilon\to 0}\frac{\log C(\varepsilon)}{\log\varepsilon}$$</p>
<p>$D_2$ is called the <b>correlation dimension</b>.</p>

<h3>Worked example</h3>
<p>From a reconstructed attractor, suppose:</p>
<table class="tbl"><tr><th>$\varepsilon$</th><th>$C(\varepsilon)$</th><th>$\log_{10}\varepsilon$</th><th>$\log_{10}C$</th></tr>
<tr><td>0.1</td><td>0.0200</td><td>−1</td><td>−1.70</td></tr>
<tr><td>0.05</td><td>0.0048</td><td>−1.30</td><td>−2.32</td></tr>
<tr><td>0.025</td><td>0.00116</td><td>−1.60</td><td>−2.94</td></tr></table>
<p>Slope: $\frac{-2.94 - (-1.70)}{-1.60 - (-1)} = \frac{-1.24}{-0.60} \approx 2.07$. Each halving of $\varepsilon$ divides $C$ by about $2^{2.07} \approx 4.2$. The attractor's correlation dimension is about 2.07, close to the Lorenz value of 2.05.</p>

<h3>The procedure</h3>
<ol><li>Reconstruct the attractor with delay vectors for $m = 1, 2, 3, \dots$</li>
<li>For each $m$, compute $C(\varepsilon)$ for many $\varepsilon$ and find the slope of $\log C$ against $\log\varepsilon$.</li>
<li>Plot the slope against $m$.</li></ol>
<table class="tbl"><tr><th>$m$</th><th>Slope for chaotic data</th><th>Slope for noise</th></tr>
<tr><td>1</td><td>0.98</td><td>1.0</td></tr>
<tr><td>2</td><td>1.85</td><td>2.0</td></tr>
<tr><td>3</td><td>2.04</td><td>3.0</td></tr>
<tr><td>4</td><td>2.06</td><td>3.9</td></tr>
<tr><td>5</td><td>2.05</td><td>4.8</td></tr></table>
<p>For <b>chaos</b>, the slope <b>saturates</b>: once $m$ is large enough, adding dimensions does not change it. For <b>noise</b>, the slope keeps rising with $m$, because noise fills every dimension you give it.</p>

<h3>Cautions</h3>
<ul><li><b>Data length:</b> you need roughly $10^{D_2/2}$ to $10^{D_2}$ points or more. Short records give falsely low dimensions. Many early claims of "low-dimensional chaos" in economics and climate data did not survive this check.</li>
<li><b>Temporal neighbours:</b> points close in time are close in space for trivial reasons; exclude pairs within a short time window (the Theiler window).</li>
<li><b>Surrogates:</b> compare with phase-randomized surrogate data (lesson 1).</li></ul>
<p class="key">The correlation dimension measures attractor complexity from data. Saturation of the slope as $m$ grows is the signature of low-dimensional chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Correlation sum: fraction of pairs closer than $\varepsilon$.</li>
<li>$C(\varepsilon) \propto \varepsilon^{D_2}$; $D_2$ is the slope on log–log axes.</li>
<li>Chaos: the slope saturates as $m$ grows. Noise: it keeps rising.</li>
<li>Use enough data, a Theiler window and surrogate tests.</li></ul></div>`;

LECTURES.m11l4 = R`
<h3>The good side of determinism</h3>
<p>Chaos is the enemy of long-term prediction but the friend of short-term prediction. Because there is a deterministic rule, what happened after similar situations in the past is a good guide to what will happen next, at least for a while. Linear statistical models, which assume the next value is a weighted sum of past values plus noise, often miss this.</p>

<h3>The method of analogues</h3>
<p>Edward Lorenz suggested it in 1969: to forecast today, find the past days most similar to today and see what happened next.</p>
<ol><li>Reconstruct the state with delay vectors $\mathbf y_n$ (lesson 2).</li>
<li>Find the $K$ past vectors closest to today's $\mathbf y_n$: the nearest neighbours $\mathcal N_K(n)$.</li>
<li>Average what came $k$ steps after each of them:</li></ol>
<p>$$\hat x_{n+k} = \frac{1}{K}\sum_{j \in \mathcal N_K(n)} x_{j+k}$$</p>
<p><b>Example.</b> Today's state is (0.62, 0.48). The three most similar past states were followed one step later by 0.71, 0.69 and 0.74. Forecast: $\frac{0.71 + 0.69 + 0.74}{3} = 0.713$.</p>
<p>Improvements: weight closer neighbours more, or fit a small local linear model through the neighbours instead of averaging.</p>

<h3>How forecast error grows</h3>
<p>The error of a chaotic forecast grows roughly exponentially with the horizon $k$, at a rate set by the largest Lyapunov exponent, until it saturates at the size of the attractor:</p>
<p>$$E(k) \approx E_0\, e^{\lambda_1 k}$$</p>
<p><b>Example.</b> With $E_0 = 0.01$ and $\lambda_1 = 0.5$ per step: $E(2) = 0.027$, $E(4) = 0.074$, $E(6) = 0.20$. If an error above 0.2 is useless, the horizon is about 6 steps.</p>
<p>George Sugihara and Robert May (1990) turned this into a test: plot forecast skill against horizon.</p>
<table class="tbl"><tr><th>Data</th><th>Forecast skill as horizon grows</th></tr>
<tr><td>Chaotic</td><td>High at first, then falls steadily</td></tr>
<tr><td>Random (linear noise)</td><td>Low from the start, stays flat</td></tr>
<tr><td>Periodic</td><td>High at all horizons</td></tr></table>
<p>A skill that starts high and decays is itself evidence of chaos.</p>

<h3>Uses</h3>
<table class="tbl"><tr><th>Field</th><th>Typical use</th></tr>
<tr><td>Power engineering</td><td>Short-term electricity load forecasting</td></tr>
<tr><td>Hydrology</td><td>River flow, rainfall, flood warning</td></tr>
<tr><td>Finance and tourism</td><td>Testing demand or price series for nonlinear structure</td></tr>
<tr><td>Medicine</td><td>Heart-rate variability, EEG seizure prediction</td></tr>
<tr><td>Ecology</td><td>Fish and plankton populations (empirical dynamic modelling)</td></tr></table>
<p>Modern machine learning, such as reservoir computing and neural networks (Module 15), extends this idea, but the same limit applies: no method beats the Lyapunov horizon in the long run.</p>
<p class="key">Chaotic data can be forecast well in the short term by finding past analogues of the present. The way forecast error grows with horizon both measures and reveals chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Analogue forecast: average what followed the $K$ nearest past states.</li>
<li>Error grows like $E_0 e^{\lambda_1 k}$, then saturates.</li>
<li>Skill that starts high and decays with horizon indicates chaos (Sugihara–May).</li>
<li>Used for load, river, medical and ecological forecasting.</li></ul></div>`;

LECTURES.x1l1 = R`
<h3>Rhythms that come back</h3>
<p>A heartbeat, a cricket's chirp, the hum of an electronic oscillator: all repeat the same rhythm, and if you disturb them slightly, they return to that same rhythm. In phase space, such a rhythm is a <b>limit cycle</b>: an isolated closed orbit that nearby orbits spiral toward. It is an attractor, like a stable fixed point, but it moves.</p>
<p>A frictionless pendulum also moves in closed loops, but it is different: push it and it settles on a new, slightly bigger loop. A limit cycle has a preferred size: push it and it returns to the same loop.</p>

<h3>The Van der Pol oscillator</h3>
<p>In the 1920s, the Dutch engineer Balthasar van der Pol studied vacuum-tube circuits and wrote</p>
<p>$$\ddot x - \mu(1 - x^2)\dot x + x = 0$$</p>
<ul><li>When $|x| &lt; 1$, the damping term $-\mu(1 - x^2)\dot x$ is <b>negative damping</b>: it pumps energy in, so small oscillations grow.</li>
<li>When $|x| &gt; 1$, it becomes ordinary damping: it takes energy out, so large oscillations shrink.</li></ul>
<p>The balance is a limit cycle with amplitude close to 2, for any $\mu &gt; 0$.</p>
<table class="tbl"><tr><th>$\mu$</th><th>Wave shape</th><th>Period (approx.)</th></tr>
<tr><td>0.1</td><td>Smooth, almost a sine wave</td><td>$2\pi \approx 6.3$</td></tr>
<tr><td>1</td><td>Slightly distorted</td><td>6.7</td></tr>
<tr><td>10</td><td>Slow build-up, sudden jump (relaxation oscillation)</td><td>about 19 (for very large $\mu$, close to $(3 - 2\ln 2)\mu \approx 1.61\mu$)</td></tr></table>
<p>Large $\mu$ gives relaxation oscillations: long slow phases with sudden jumps, the shape of a heartbeat or a neuron firing. Van der Pol and van der Mark (1928) even built an electrical model of the heart this way.</p>

<h3>How limit cycles are born: the Hopf bifurcation</h3>
<p>A stable equilibrium whose Jacobian has a complex pair of eigenvalues $a \pm i\omega$ spirals inward while $a &lt; 0$. As a parameter changes and $a$ crosses zero, the spiral turns outward, and in the simplest (supercritical) case a small limit cycle appears. Written for the amplitude $r$:</p>
<p>$$\dot r = \mu r - r^3, \qquad r^* = \sqrt{\mu}$$</p>
<table class="tbl"><tr><th>$\mu$</th><th>Amplitude $r^* = \sqrt\mu$</th></tr>
<tr><td>−0.1</td><td>0 (oscillations die away)</td></tr>
<tr><td>0.01</td><td>0.1</td></tr>
<tr><td>0.04</td><td>0.2</td></tr>
<tr><td>0.25</td><td>0.5</td></tr></table>
<p>Quadrupling the distance past the threshold doubles the amplitude: the square-root law, which experiments use to identify a supercritical Hopf bifurcation. The frequency at birth is $\omega$, the imaginary part of the eigenvalues.</p>
<p><b>Subcritical Hopf</b> ($\dot r = \mu r + r^3 - r^5$): the oscillation jumps to a large amplitude at once, and it persists if you lower $\mu$ back a little (hysteresis). This is dangerous in engineering: wing flutter and some power-system oscillations behave like this.</p>

<h3>Why the plane cannot be chaotic</h3>
<p>The <b>Poincaré–Bendixson theorem</b>: a bounded orbit of a flow in the plane, that does not approach a fixed point, must approach a closed orbit. Trajectories cannot cross, so in two dimensions there is no room to stretch and fold. The only long-term possibilities are fixed points and limit cycles (and loops connecting saddles). That is why the Lorenz system needs a third variable, and why driving a 2D oscillator (adding a third dimension) can produce chaos (Module 7). Module 8 looks at this theorem more closely.</p>
<p class="key">Limit cycles are self-sustained oscillations with a fixed size. They are born in Hopf bifurcations, with amplitude growing like the square root of the distance past the threshold.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>A limit cycle is an isolated closed orbit that attracts nearby orbits.</li>
<li>Van der Pol: $\ddot x - \mu(1 - x^2)\dot x + x = 0$, amplitude ≈ 2; relaxation oscillations for large $\mu$.</li>
<li>Supercritical Hopf: $\dot r = \mu r - r^3$, amplitude $\sqrt\mu$.</li>
<li>Poincaré–Bendixson: no chaos in 2D flows.</li></ul></div>`;

LECTURES.x1l2 = R`
<h3>Order without a conductor</h3>
<p>In mangrove trees along Philippine and Malaysian rivers, thousands of fireflies flash in unison. Nobody conducts them: each firefly slightly speeds up or slows down its flashing toward its neighbours. The same happens with pacemaker cells in the heart, crickets chirping, an audience clapping, metronomes on a shared table and generators on a power grid. This spontaneous falling into step is called <b>synchronization</b>.</p>

<h3>The Kuramoto model</h3>
<p>In 1975 Yoshiki Kuramoto wrote a simple model. Each of $N$ oscillators has a phase $\theta_i$ (its position around its cycle, an angle) and its own natural frequency $\omega_i$. Each is nudged toward all the others:</p>
<p>$$\dot\theta_i = \omega_i + \frac{K}{N}\sum_{j=1}^{N}\sin(\theta_j - \theta_i)$$</p>
<ul><li>$\omega_i$: how fast oscillator $i$ would run alone.</li>
<li>$K$: coupling strength.</li>
<li>$\sin(\theta_j - \theta_i)$: positive if $j$ is slightly ahead of $i$ (so $i$ speeds up), negative if behind (so $i$ slows down).</li></ul>

<h3>Measuring synchrony</h3>
<p>Think of each oscillator as a dot on a circle at angle $\theta_j$. The <b>order parameter</b> is the length of the average of these dots:</p>
<p>$$r = \Big|\frac1N\sum_{j=1}^{N}e^{i\theta_j}\Big|$$</p>
<ul><li>Dots spread evenly around the circle: they cancel out, $r \approx 0$.</li>
<li>All dots at the same place: $r = 1$.</li></ul>
<p><b>Example.</b> Four oscillators at 0°, 10°, 20° and 30°. Their average points at 15°, with length $\frac14(\cos 15° + \cos 5° + \cos 5° + \cos 15°) = \frac14(0.966 + 0.996 + 0.996 + 0.966) = 0.98$: well synchronized. At 0°, 90°, 180°, 270° they cancel exactly: $r = 0$.</p>

<h3>A sudden transition</h3>
<p>Kuramoto's surprise: as $K$ increases from 0, nothing happens at first; then, at a critical coupling $K_c$, synchronization appears suddenly and grows, like water freezing. For natural frequencies spread as a bell curve (normal distribution) with standard deviation 1, the threshold is</p>
<p>$$K_c = \frac{2}{\pi g(0)}$$</p>
<p>where $g(0) = \frac{1}{\sqrt{2\pi}} \approx 0.399$ is the height of the frequency distribution at its centre. So $K_c = \frac{2}{\pi \times 0.399} = 2\sqrt{\frac{2}{\pi}} \approx 1.60$.</p>
<p>The wider the spread of natural frequencies (the smaller $g(0)$), the stronger the coupling must be. Just above $K_c$, the order parameter grows like $\sqrt{K - K_c}$: another square-root law, as in the Hopf bifurcation.</p>
<table class="tbl"><tr><th>Coupling $K$</th><th>Typical $r$ (large $N$)</th><th>Picture</th></tr>
<tr><td>0.5</td><td>≈ 0</td><td>Everyone at their own pace</td></tr>
<tr><td>1.7</td><td>About 0.43</td><td>A cluster forms and grows quickly</td></tr>
<tr><td>2.5</td><td>About 0.87</td><td>Most oscillators locked together</td></tr>
<tr><td>5</td><td>About 0.98</td><td>Almost total synchrony</td></tr></table>

<h3>Engineering connections</h3>
<ul><li><b>Power grids:</b> generators must stay synchronized at 60 Hz; the swing equations behave like a Kuramoto model with inertia, and losing synchrony causes blackouts.</li>
<li><b>Phase-locked loops</b> in radios and phones lock a local oscillator to an incoming signal.</li>
<li><b>Chaotic synchronization:</b> even chaotic systems can synchronize, which is the basis of chaos-based secure communication (Module 15).</li></ul>
<p>The simulator lets you cross the threshold yourself.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Kuramoto: $\dot\theta_i = \omega_i + \frac KN\sum\sin(\theta_j - \theta_i)$.</li>
<li>Order parameter $r$ from 0 (disorder) to 1 (perfect sync).</li>
<li>Synchrony appears suddenly at $K_c = 2/(\pi g(0)) \approx 1.60$ for a standard bell curve.</li>
<li>Applications: power grids, PLLs, biology, chaotic communication.</li></ul></div>`;

LECTURES.x1l3 = R`
<h3>Chaos without friction</h3>
<p>Every chaotic system so far had friction (dissipation): volumes in phase space shrank onto an attractor. Planets, particle beams in accelerators and ideal pendulums have almost no friction. Their dynamics are <b>Hamiltonian</b>: energy is conserved and phase-space area (or volume) is preserved exactly (Liouville's theorem). With no shrinking, there are no attractors. Chaos still appears, but it looks different.</p>

<h3>The standard map</h3>
<p>Boris Chirikov's <b>standard map</b> models a rotor (a stick that can spin freely) that receives a short kick once per period:</p>
<p>$$p_{n+1} = p_n + K\sin\theta_n, \qquad \theta_{n+1} = \theta_n + p_{n+1} \pmod{2\pi}$$</p>
<ul><li>$\theta$ is the angle; $p$ is the angular momentum (how fast it spins).</li>
<li>Each kick changes $p$ by $K\sin\theta$, depending on the angle at the moment of the kick.</li>
<li>Between kicks, the rotor turns by $p$.</li></ul>
<p><b>One step by hand</b>, with $K = 1$, $\theta_0 = 1$, $p_0 = 0.5$: $p_1 = 0.5 + \sin 1 = 0.5 + 0.841 = 1.341$; $\theta_1 = 1 + 1.341 = 2.341$.</p>

<h3>Area is preserved</h3>
<p>The Jacobian of one step has determinant exactly 1 (work it out: $\det J = 1 \times (1 + K\cos\theta) - K\cos\theta \times 1 = 1$). So a patch of initial conditions may be stretched and twisted, but its area never changes. That is the mark of a Hamiltonian system. Compare the Hénon map, where $|\det J| = 0.3$ shrank areas every step.</p>

<h3>From order to chaos as $K$ grows</h3>
<table class="tbl"><tr><th>$K$</th><th>Phase portrait</th></tr>
<tr><td>0</td><td>Every orbit is a horizontal line: $p$ never changes</td></tr>
<tr><td>About 0.5</td><td>Most lines survive as wavy curves (KAM tori); thin chaotic layers and chains of islands appear between them</td></tr>
<tr><td>0.9716 (Greene)</td><td>The last curve spanning the whole picture breaks</td></tr>
<tr><td>Above about 2</td><td>A chaotic sea fills most of the picture, with small regular islands</td></tr></table>
<p>Once the last spanning curve breaks, $p$ can wander up or down without limit: the rotor's energy diffuses, growing on average like a random walk. For large $K$, the momentum spreads as $\langle (p_n - p_0)^2 \rangle \approx \frac{K^2}{2} n$.</p>

<h3>The KAM theorem</h3>
<p>Kolmogorov (1954), Arnold (1963) and Moser (1962) proved that for small enough perturbations, <b>most</b> regular orbits survive, slightly deformed. Chaos creeps in through thin layers around the destroyed orbits (especially near "resonances", where frequencies form simple ratios) and spreads as the perturbation grows. The resulting picture, <b>islands of order in a chaotic sea</b>, is the fingerprint of Hamiltonian chaos.</p>

<h3>Where it matters</h3>
<ul><li><b>Solar system:</b> the Kirkwood gaps in the asteroid belt lie where asteroid periods resonate with Jupiter's (3:1, 5:2, 7:3); chaotic orbits there are cleared out.</li>
<li><b>Particle accelerators:</b> beams must stay inside the regular region; "dynamic aperture" studies map where chaos would lose particles.</li>
<li><b>Fusion plasmas:</b> magnetic field lines in tokamaks follow area-preserving maps; chaotic field lines let heat escape.</li></ul>
<p class="key">Hamiltonian chaos has no attractors: phase-space area is conserved. As the perturbation grows, regular KAM curves break, and a chaotic sea with regular islands takes over.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Hamiltonian systems conserve energy and phase-space area; no attractors.</li>
<li>Standard map: $p_{n+1} = p_n + K\sin\theta_n$, $\theta_{n+1} = \theta_n + p_{n+1}$; $\det J = 1$.</li>
<li>KAM: most regular orbits survive small perturbations.</li>
<li>Above $K \approx 0.97$, the last spanning curve breaks and momentum can diffuse.</li></ul></div>`;

LECTURES.x1l4 = R`
<h3>Chaos in time and space</h3>
<p>Turbulent water, flickering flame fronts, waves of electrical activity in a fibrillating heart and stop-and-go traffic are chaotic in time <b>and</b> in space: different places do different things, yet neighbours influence each other. Modelling every point of a fluid is hard. Kunihiko Kaneko (1984) proposed a simple model: a row of logistic maps, each nudged by its two neighbours. It is called a <b>coupled map lattice</b> (CML).</p>

<h3>The model</h3>
<p>$$x_i(t+1) = (1 - \varepsilon)\,f\big(x_i(t)\big) + \frac{\varepsilon}{2}\Big[f\big(x_{i-1}(t)\big) + f\big(x_{i+1}(t)\big)\Big]$$</p>
<ul><li>$i$ numbers the sites along a line; the ends wrap around into a ring.</li>
<li>$f(x) = rx(1 - x)$ is the logistic map, applied at every site.</li>
<li>$\varepsilon$ (between 0 and 1) is the coupling: each site keeps a share $1 - \varepsilon$ of its own new value and takes $\varepsilon/2$ from each neighbour.</li></ul>
<p><b>One update by hand.</b> Three sites in a ring with values 0.2, 0.5, 0.9, and $r = 4$, $\varepsilon = 0.3$. First apply $f$: $f(0.2) = 0.64$, $f(0.5) = 1.00$, $f(0.9) = 0.36$. Then mix:</p>
<table class="tbl"><tr><th>Site</th><th>Working</th><th>New value</th></tr>
<tr><td>1</td><td>$0.7 \times 0.64 + 0.15 \times (0.36 + 1.00)$</td><td>0.652</td></tr>
<tr><td>2</td><td>$0.7 \times 1.00 + 0.15 \times (0.64 + 0.36)$</td><td>0.850</td></tr>
<tr><td>3</td><td>$0.7 \times 0.36 + 0.15 \times (1.00 + 0.64)$</td><td>0.498</td></tr></table>
<p>Coupling pulls each value toward its neighbours' values: it smooths in space, while $f$ stretches in time.</p>

<h3>What the space–time picture shows</h3>
<table class="tbl"><tr><th>Coupling $\varepsilon$</th><th>Pattern (with chaotic sites, $r$ near 4)</th></tr>
<tr><td>0</td><td>Independent chaotic sites: salt-and-pepper noise</td></tr>
<tr><td>Small</td><td>Patches that stay ordered for a while, separated by chaotic defects</td></tr>
<tr><td>Medium</td><td>Frozen domains, travelling waves, or spatiotemporal intermittency (calm and turbulent patches side by side)</td></tr>
<tr><td>Large, near 1</td><td>Neighbours pull each other together; large regions move in step</td></tr></table>
<p>The simulator draws one row per time step: time runs downward, space runs across, colour shows the value of $x$. Patterns appear that no single site could make: domains, defects and waves.</p>

<h3>Synchrony in a lattice</h3>
<p>If all sites have the same value, the coupling has no effect, and every site follows the logistic map together. Is this synchronized state stable? A small difference between neighbours is multiplied each step by roughly $|f'|$ (stretching) times a factor less than 1 from the smoothing. For a ring of $N$ sites, the hardest pattern to smooth out is the longest wave (one rise and fall around the whole ring), and synchrony is stable when</p>
<p>$$e^{\lambda}\,\big|1 - \varepsilon\,(1 - \cos(2\pi/N))\big| &lt; 1$$</p>
<p>where $\lambda$ is the Lyapunov exponent of $f$. With $\lambda = \ln 2$ ($r = 4$), the factor $1 - \varepsilon(1 - \cos(2\pi/N))$ must be below $\frac12$. For a ring of 3 sites, $1 - \cos 120° = 1.5$, so $\varepsilon &gt; \frac13$ is needed; longer rings need stronger coupling, and very long rings cannot synchronize at all. Size matters.</p>

<h3>Why it matters</h3>
<ul><li>CMLs are a gateway to models of turbulence, pattern formation and crystal growth.</li>
<li>Networks of coupled chaotic units model neurons, power grids and arrays of lasers.</li>
<li>Engineers study arrays of coupled oscillators for antennas and sensor networks, where synchrony is desirable, and power systems, where unwanted patterns can be dangerous.</li></ul>
<p class="key">Coupled map lattices combine chaos in time with smoothing in space. Depending on the coupling, they produce noise-like disorder, domains, waves, intermittency or synchrony.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>CML: each site applies the logistic map, then mixes with its neighbours.</li>
<li>$f$ stretches in time; coupling smooths in space.</li>
<li>Patterns range from disorder to domains, waves and synchrony as $\varepsilon$ grows.</li>
<li>Synchrony of long lattices needs strong coupling; very long rings may never synchronize.</li></ul></div>`;

LECTURES.m12l1 = R`
<h3>Chaos on a breadboard</h3>
<p>In 1983 Leon Chua (University of California, Berkeley) asked: what is the simplest electronic circuit that is chaotic? An autonomous circuit (no AC source) needs at least three energy-storing elements for three state variables, plus one nonlinear element. His answer uses</p>
<ul><li>two capacitors, $C_1$ and $C_2$;</li>
<li>one inductor, $L$;</li>
<li>one linear resistor, $R$;</li>
<li>one nonlinear resistor, the <b>Chua diode</b>, built from two op-amps and six resistors, with a piecewise-linear current–voltage curve that has negative slope in the middle.</li></ul>
<p>It became the first physical system proven mathematically to be chaotic (Chua, Komuro and Matsumoto, 1986).</p>

<h3>The equations</h3>
<p>In dimensionless form, with $x$ and $y$ the two capacitor voltages and $z$ the inductor current:</p>
<p>$$\dot x = \alpha\big(y - x - h(x)\big), \qquad \dot y = x - y + z, \qquad \dot z = -\beta y$$</p>
<p>$$h(x) = m_1 x + \tfrac12(m_0 - m_1)\big(|x + 1| - |x - 1|\big)$$</p>
<p>The function $h$ is made of three straight pieces: slope $m_0$ for $|x| &lt; 1$ and slope $m_1$ outside.</p>
<p><b>Checking the pieces</b> with $m_0 = -1.143$, $m_1 = -0.714$:</p>
<ul><li>At $x = 0.5$: $h = -0.714(0.5) + \frac12(-0.429)(1.5 - 0.5) = -0.357 - 0.2145 = -0.572$, which equals $m_0 \times 0.5$. ✓ (inner slope)</li>
<li>At $x = 2$: $h = -0.714(2) + \frac12(-0.429)(3 - 1) = -1.428 - 0.429 = -1.857$.</li></ul>
<p>Negative slope means negative resistance: the diode supplies energy, like the negative damping of the Van der Pol oscillator.</p>

<h3>The double scroll</h3>
<p>With $\alpha = 15.6$, $\beta = 28$ and these slopes, the circuit produces the famous <b>double-scroll attractor</b>: the orbit spirals around one of two outer equilibria (at $x \approx \pm 1.5$), then jumps unpredictably to the other, much like the two wings of Lorenz. Connect $v_{C1}$ and $v_{C2}$ to the X and Y inputs of an oscilloscope and the double scroll appears on the screen.</p>
<table class="tbl"><tr><th>$\alpha$ (with $\beta = 28$)</th><th>Behaviour</th></tr>
<tr><td>8</td><td>Steady state</td></tr>
<tr><td>8.8</td><td>Limit cycle (Hopf bifurcation)</td></tr>
<tr><td>About 9–9.5</td><td>Period doubling</td></tr>
<tr><td>About 9.5–10</td><td>Single scroll (Rössler-like chaos)</td></tr>
<tr><td>15.6</td><td>Double scroll</td></tr></table>
<p>(Exact boundaries depend on the component values.)</p>

<h3>A practical build</h3>
<p>A typical lab version uses $C_1 = 10$ nF, $C_2 = 100$ nF, $L = 18$ mH, a variable resistor $R$ of about 1.5–2 kΩ, and a TL082 dual op-amp for the diode, powered by ±9 V. Turning $R$ down slowly walks the circuit through the whole sequence above, which you can see on the oscilloscope and hear through a speaker. The circuit's frequencies are a few kHz.</p>
<p class="key">Chua's circuit shows that chaos is not a computer artefact: a few cheap components produce a strange attractor you can see and measure. It is the standard teaching circuit for chaos in electrical engineering.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chua's circuit: 2 capacitors, 1 inductor, 1 resistor, 1 nonlinear (Chua) diode.</li>
<li>$\dot x = \alpha(y - x - h(x))$, $\dot y = x - y + z$, $\dot z = -\beta y$.</li>
<li>The diode's piecewise-linear $h(x)$ has negative slopes $m_0, m_1$.</li>
<li>$\alpha = 15.6$, $\beta = 28$ give the double scroll; lowering $\alpha$ shows period doubling.</li></ul></div>`;

LECTURES.m12l2 = R`
<h3>Taming chaos with tiny nudges</h3>
<p>For years chaos was seen as something to avoid in engineering. In 1990 Edward Ott, Celso Grebogi and James Yorke (OGY) turned this around: chaos can be <b>controlled</b> with very small effort.</p>
<p>The key idea: a chaotic attractor contains infinitely many <b>unstable periodic orbits</b> (remember the horseshoe, Module 11). The chaotic orbit visits the neighbourhood of each of them again and again. So wait until the orbit comes close to the orbit you want, then make a tiny, well-timed change to a parameter that pushes it onto the stable direction of that orbit. Repeat each time it starts to drift.</p>

<h3>OGY in one dimension</h3>
<p>Take the logistic map at $r = 3.9$ (chaos). Its fixed point $x^* = 1 - 1/3.9 = 0.7436$ is unstable, since $f'(x^*) = 2 - 3.9 = -1.9$. We are allowed small changes $\delta r$ of the parameter. Near $x^*$:</p>
<p>$$x_{n+1} - x^* \approx f'(x^*)(x_n - x^*) + \frac{\partial f}{\partial r}\,\delta r_n$$</p>
<p>with $\frac{\partial f}{\partial r} = x^*(1 - x^*) = 0.1907$. To land exactly on $x^*$, choose</p>
<p>$$\delta r_n = -\frac{f'(x^*)}{\partial f/\partial r}(x_n - x^*) = \frac{1.9}{0.1907}(x_n - x^*) \approx 9.97\,(x_n - x^*)$$</p>
<p>Apply it only when the orbit is within 0.01 of $x^*$ (so that $|\delta r| &lt; 0.1$). Starting from $x_0 = 0.3$, a simulation captures the orbit after 17 steps and holds it at 0.7436 forever, with parameter changes never larger than about 0.09 (just over 2% of $r$).</p>
<p><b>One control step:</b> if $x_n = 0.746$, then $\delta r = 9.97 \times 0.0024 = 0.024$, and $x_{n+1} = 3.924 \times 0.746 \times 0.254 = 0.7435$: right back on target.</p>
<p>The general formula, for a multi-dimensional system with unstable eigenvalue $\lambda_u$ and directions $\mathbf f_u$ and $\mathbf g$, is</p>
<p>$$\delta p_n = -\frac{\lambda_u}{\lambda_u - 1}\,\frac{\mathbf f_u \cdot(\mathbf x_n - \mathbf x^*)}{\mathbf f_u \cdot \mathbf g}$$</p>
<p>OGY control has stabilized lasers, mechanical ribbons, chemical reactions, heart tissue (Garfinkel et al., 1992) and DC–DC converters.</p>

<h3>Delayed feedback (Pyragas)</h3>
<p>Kęstutis Pyragas (1992) found an even simpler method that needs no model. To stabilize an orbit of period $T$, feed back the difference between the signal now and one period ago:</p>
<p>$$u(t) = K\big[x(t - T) - x(t)\big]$$</p>
<p>On the target orbit, $x(t - T) = x(t)$, so the control is zero: it costs no energy once the orbit is reached. It only acts when the system drifts. In circuits, the delay can be a delay line or a digital buffer.</p>

<h3>Synchronizing chaos</h3>
<p>Louis Pecora and Thomas Carroll (1990) showed that two chaotic circuits can lock together if one drives the other. Split the receiver into a copy of part of the transmitter, and feed it the transmitter's signal. If the receiver's subsystem is stable (its conditional Lyapunov exponents are negative), its state converges to the transmitter's, even though both are chaotic.</p>
<p>This enables chaotic secure communication: hide a small message $m(t)$ in a large chaotic carrier $x(t)$, send $s(t) = x(t) + m(t)$, and let a synchronized receiver subtract its own copy:</p>
<p>$$s(t) = x(t) + m(t), \qquad \hat m(t) = s(t) - x_r(t)$$</p>
<p>Module 15 develops this, with its weaknesses and better schemes.</p>

<h3>Chaos as a resource</h3>
<ul><li><b>Spread-spectrum clocking:</b> chaotically modulating a switching converter's clock spreads its electromagnetic emissions over many frequencies, reducing interference peaks.</li>
<li><b>Mixing:</b> chaotic stirring mixes fluids quickly in chemical reactors and microfluidic chips.</li>
<li><b>Flexibility:</b> because a chaotic system contains many orbits, small controls can switch it between different behaviours quickly.</li></ul>
<p class="key">Chaos can be controlled with tiny parameter nudges (OGY) or delayed feedback (Pyragas), and chaotic systems can synchronize (Pecora–Carroll). Engineers now use chaos, not just avoid it.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chaotic attractors contain infinitely many unstable periodic orbits.</li>
<li>OGY: when near the target, apply a small parameter change proportional to the error.</li>
<li>Pyragas: $u = K[x(t - T) - x(t)]$, zero on the target orbit.</li>
<li>Pecora–Carroll synchronization enables chaotic communication.</li></ul></div>`;

LECTURES.m12l3 = R`
<h3>Chaos outside physics</h3>
<p>The logistic map came from ecology, and chaos ideas have spread to economics, management and the social sciences. Here they must be used with care: data are short and noisy, and people learn and adapt. But the core lessons, feedback, nonlinearity and limited predictability, apply widely.</p>

<h3>Ecology</h3>
<p>May's logistic map was a model of insect populations. Do real populations follow it? In a famous experiment, Costantino, Desharnais, Cushing and Dennis (1997) grew flour beetles in jars and controlled the adult death rate. As predicted by their three-stage model, the populations moved from a steady state through cycles to chaos as the death rate changed: one of the cleanest confirmations of chaos outside physics. Fish stocks and plankton communities also show signs of chaotic dynamics in long records.</p>

<h3>Economics: the cobweb model</h3>
<p>Farmers decide how much to plant based on last season's price, but the price this season depends on how much was actually harvested. With expected price $p_t^e = p_{t-1}$:</p>
<p>$$p_{t+1} = D^{-1}\big(S(p_t^e)\big)$$</p>
<p>where $S$ is supply (how much is planted at a given expected price) and $D^{-1}$ is the inverse of demand (the price at which that quantity sells).</p>
<p><b>Linear example.</b> Demand $Q = 100 - 2p$, supply $Q = 10 + p_{t-1}$. Equilibrium: $100 - 2p = 10 + p$, so $p^* = 30$. Price rule: $p_t = \frac{100 - (10 + p_{t-1})}{2} = 45 - 0.5p_{t-1}$. From $p_0 = 40$: 25, 32.5, 28.75, 30.6, … oscillating and converging, because the slope $-0.5$ has size below 1 (Module 2). If supply responded more strongly than demand (slope size above 1), the oscillations would grow.</p>
<p>With nonlinear supply (farmers cannot plant more than their land allows, and less than zero) or adaptive expectations, the cobweb model becomes a one-hump map and can be <b>chaotic</b>: boom–bust cycles with no outside shocks at all (Chiarella 1988; Hommes 1994). The classic "pig cycle" in hog prices is the textbook example.</p>

<h3>Tourism and services</h3>
<p>Visitor arrivals, hotel occupancy and prices are shaped by seasonality, word-of-mouth feedback, capacity limits and price responses. Researchers test such series for nonlinear determinism (return maps, Lyapunov exponents, the BDS test for independence) before choosing forecasting models. When determinism is weak, scenario planning and resilience strategies are more useful than single-point forecasts. A sudden collapse after a shock (a destination closure, a pandemic) and slow recovery can be understood with tipping points and hysteresis (Module 8).</p>

<h3>Organizations and education</h3>
<p>Complexity thinking treats classrooms, companies and institutions as nonlinear systems with feedback:</p>
<ul><li>Small interventions can have large effects, and large efforts small effects.</li>
<li>Outcomes depend on history (path dependence): the same policy works differently in different places.</li>
<li>Long-range detailed plans are fragile; adaptive management with frequent feedback is more robust.</li></ul>
<p>These are analogies, not proofs: a classroom is not a logistic map. But the vocabulary helps to think about feedback, thresholds and the limits of prediction.</p>

<h3>Using chaos responsibly in research</h3>
<ul><li>Claiming "chaos" requires long, clean data and tests against surrogate noise (Module 12).</li>
<li>Many early claims of chaos in stock prices did not hold up; markets show nonlinearity but mostly noise.</li>
<li>A model that produces chaos is a hypothesis about mechanisms, to be checked against data, not a conclusion.</li></ul>
<p class="key">In ecology and economics, feedback and nonlinearity can create cycles and chaos without outside shocks. Use the tools carefully: test for determinism before claiming chaos.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Flour beetle experiments confirmed predicted cycles and chaos.</li>
<li>Cobweb model: $p_{t+1} = D^{-1}(S(p_t^e))$; linear versions converge or oscillate, nonlinear ones can be chaotic.</li>
<li>Tourism and service series should be tested for nonlinear structure before forecasting.</li>
<li>Complexity ideas guide thinking in organizations, but claims of chaos need strong evidence.</li></ul></div>`;

LECTURES.m12l4 = R`
<h3>Congratulations!</h3>
<p>You have reached the last lesson. Here is chaos theory on one page. When you meet a new system, find the row that fits and you will know which tool to use.</p>
<table class="tbl"><tr><th>Idea</th><th>Key formula or fact</th><th>Module</th></tr>
<tr><td>Dynamical system</td><td>$x_{n+1} = f(x_n)$, $\dot x = f(x)$</td><td>1</td></tr>
<tr><td>Stability</td><td>Maps: $|f'(x^*)| &lt; 1$; flows: $\operatorname{Re}\lambda &lt; 0$</td><td>2</td></tr>
<tr><td>Logistic map</td><td>$x_{n+1} = rx_n(1 - x_n)$; chaos from $r \approx 3.57$</td><td>3</td></tr>
<tr><td>Bifurcations and universality</td><td>Saddle-node, pitchfork, Hopf; Feigenbaum $\delta \approx 4.669$</td><td>4</td></tr>
<tr><td>Sensitivity</td><td>$\lambda = \frac1n\sum\ln|f'(x_i)| &gt; 0$; horizon $\frac1\lambda\ln\frac{\Delta}{\delta_0}$</td><td>5</td></tr>
<tr><td>Strange attractor</td><td>Lorenz: $\sigma = 10$, $\rho = 28$, $\beta = 8/3$</td><td>6</td></tr>
<tr><td>Driven oscillators, Poincaré sections</td><td>Flows need ≥ 3 dimensions</td><td>7</td></tr>
<tr><td>Phase portraits and tipping points</td><td>Trace–determinant plane; hysteresis; early warnings</td><td>8</td></tr>
<tr><td>Fractal dimension</td><td>$D = \log N/\log(1/s)$; box counting</td><td>9</td></tr>
<tr><td>Mandelbrot set</td><td>$z \mapsto z^2 + c$, bounded orbit of 0</td><td>10</td></tr>
<tr><td>Stretch and fold</td><td>Hénon, Rössler, horseshoe, period 3</td><td>11</td></tr>
<tr><td>Chaos in data</td><td>Return maps; Takens $m \ge 2d + 1$; $D_2$; analogues</td><td>12</td></tr>
<tr><td>Limit cycles, synchronization, Hamiltonian and spatiotemporal chaos</td><td>Hopf $r^* = \sqrt\mu$; Kuramoto $K_c$; KAM; coupled maps</td><td>13</td></tr>
<tr><td>Symbolic dynamics, entropy, mode locking</td><td>Tent map; invariant density; $h_{KS} = \sum\lambda_i^+$; Arnold tongues</td><td>14</td></tr>
<tr><td>Chaos in engineering and machine learning</td><td>Converters, secure communication, random numbers, reservoir computing</td><td>15</td></tr>
<tr><td>Applications</td><td>Chua's circuit, control (OGY), ecology and economics</td><td>16</td></tr></table>

<h3>Ten formulas to remember</h3>
<table class="tbl small"><tr><th>Idea</th><th>Formula</th></tr>
<tr><td>Logistic map</td><td>$x_{n+1} = rx_n(1 - x_n)$</td></tr>
<tr><td>Fixed point stability (map)</td><td>$|f'(x^*)| &lt; 1$</td></tr>
<tr><td>2D flow stability</td><td>$\operatorname{tr}J &lt; 0$, $\det J &gt; 0$</td></tr>
<tr><td>Feigenbaum</td><td>$\delta = \lim\frac{r_k - r_{k-1}}{r_{k+1} - r_k} \approx 4.669$</td></tr>
<tr><td>Lyapunov exponent</td><td>$\lambda = \lim\frac1n\sum\ln|f'(x_i)|$</td></tr>
<tr><td>Prediction horizon</td><td>$t \approx \frac1\lambda\ln\frac{\Delta}{\delta_0}$</td></tr>
<tr><td>Lorenz</td><td>$\dot x = \sigma(y - x)$, $\dot y = x(\rho - z) - y$, $\dot z = xy - \beta z$</td></tr>
<tr><td>Fractal dimension</td><td>$D = \frac{\log N}{\log(1/s)}$</td></tr>
<tr><td>Kaplan–Yorke</td><td>$D_{KY} = k + \sum_{i \le k}\lambda_i/|\lambda_{k+1}|$</td></tr>
<tr><td>Takens</td><td>$m \ge 2d + 1$</td></tr></table>

<h3>Common mistakes to avoid</h3>
<ul><li><b>Mixing up the stability tests:</b> maps compare $|f'|$ with 1; flows compare $f'$ (or eigenvalue real parts) with 0.</li>
<li><b>Forgetting transients:</b> always discard early iterations before judging long-run behaviour.</li>
<li><b>Calling any irregular signal "chaos":</b> chaos needs determinism; test against surrogate noise.</li>
<li><b>Expecting chaos in 2D flows:</b> Poincaré–Bendixson forbids it.</li>
<li><b>Trusting long-range forecasts:</b> beyond the Lyapunov horizon, give probabilities.</li>
<li><b>Too little data:</b> dimension and Lyapunov estimates need long, clean records.</li></ul>

<h3>Next steps</h3>
<p>Review the lessons in the "Worth reviewing" list, keep the Formulas tab as your study sheet, and try a hands-on project: build Chua's circuit, or test a real time series from your field with a return map and a correlation dimension. To see how chaos appears when players in a game learn and adapt, continue with the companion app <b>Strategic Chaos Steps</b>; for the game theory itself, see <b>Game Theory Steps</b>.</p>
<p class="tip">Suggested reading: James Gleick, <i>Chaos: Making a New Science</i> (popular); Steven Strogatz, <i>Nonlinear Dynamics and Chaos</i> (textbook); Kathleen Alligood, Tim Sauer and James Yorke, <i>Chaos: An Introduction to Dynamical Systems</i>; Edward Ott, <i>Chaos in Dynamical Systems</i>; Holger Kantz and Thomas Schreiber, <i>Nonlinear Time Series Analysis</i>.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Identify the type of system first, then choose the matching tool.</li>
<li>Keep the one-page formula table as a study sheet.</li>
<li>Avoid the common mistakes listed above.</li>
<li>Practise on a real circuit or data set from your own work.</li></ul></div>`;
