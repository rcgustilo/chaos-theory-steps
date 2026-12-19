/* Chaos Theory Steps — new Module 14 (symbolic dynamics, entropy and mode locking) and
   Module 15 (chaos in engineering and machine learning). Full lectures for a high school reader. */

MODULES.push({
  id: "y2", title: "Symbols, Entropy & Mode Locking", icon: "🔣",
  intro: "Chaos as coin flipping, the statistics of chaotic orbits, chaos as a source of information, and how rhythms lock together.",
  lessons: [
    { id: "y2l1", title: "The tent map and symbolic dynamics",
      body: R`
<h3>The simplest chaotic map</h3>
<p>The <b>tent map</b> is made of two straight lines forming a tent:</p>
<p>$$T(x) = \begin{cases} 2x &amp; \text{if } x &lt; \tfrac12 \\ 2(1 - x) &amp; \text{if } x \ge \tfrac12 \end{cases}$$</p>
<p>It stretches the interval [0, 1] to twice its length and folds it back over itself: stretch and fold in its purest form.</p>
<p>Because the slope is $\pm 2$ everywhere, every step doubles small errors, so the Lyapunov exponent is exactly</p>
<p>$$\lambda = \ln|T'(x)| = \ln 2 \approx 0.693$$</p>
<p>for every orbit, with no averaging needed.</p>

<h3>Coding orbits with L and R</h3>
<p>Record which half the orbit visits at each step: <b>L</b> (left, $x &lt; \frac12$) or <b>R</b> (right). This sequence is the orbit's <b>itinerary</b>.</p>
<p><b>Example.</b> Start at $x_0 = 1/\sqrt7 \approx 0.3780$:</p>
<table class="tbl"><tr><th>$n$</th><th>$x_n$</th><th>Symbol</th></tr>
<tr><td>0</td><td>0.3780</td><td>L</td></tr>
<tr><td>1</td><td>0.7559</td><td>R</td></tr>
<tr><td>2</td><td>0.4881</td><td>L</td></tr>
<tr><td>3</td><td>0.9763</td><td>R</td></tr>
<tr><td>4</td><td>0.0474</td><td>L</td></tr>
<tr><td>5</td><td>0.0949</td><td>L</td></tr>
<tr><td>6</td><td>0.1897</td><td>L</td></tr>
<tr><td>7</td><td>0.3795</td><td>L</td></tr></table>
<p>The itinerary LRLRLLLL… describes the orbit with only two letters. This is <b>symbolic dynamics</b>, the same idea as the 0s and 1s of Smale's horseshoe (Module 11).</p>

<h3>Why the symbols are enough</h3>
<p>The itinerary of the first $n$ steps pins the starting point down to an interval of width $2^{-n}$, because each step doubles the distances. So knowing the infinite itinerary means knowing $x_0$ exactly. Conversely, every possible sequence of L and R is the itinerary of exactly one starting point. Consequences:</p>
<ul><li><b>Periodic orbits:</b> a repeating itinerary gives a cycle. There are $2^n$ points whose itinerary repeats every $n$ steps (including the shorter cycles). Example: the itinerary RRR… is the fixed point $x = \frac23$ ($2(1 - \frac23) = \frac23$); LRLR… is the 2-cycle $\frac25 \to \frac45 \to \frac25$.</li>
<li><b>Chaotic orbits:</b> a non-repeating itinerary, such as one from fair coin flips, gives an orbit that never repeats.</li>
<li><b>Sensitivity:</b> two starts whose itineraries agree for 20 symbols stay within $2^{-20}$ of each other in their first steps, then split.</li></ul>

<h3>Rational starts repeat</h3>
<p>Every rational starting point (a fraction) eventually lands on a cycle. Example: $0.3 \to 0.6 \to 0.8 \to 0.4 \to 0.8 \to 0.4 \to \dots$ (the 2-cycle 0.4, 0.8). That is why computers, which store only finitely many digits, eventually show periodic behaviour even for chaotic maps (Module 15).</p>

<h3>The tent map and the logistic map are the same</h3>
<p>Substitute $x = \sin^2\big(\frac{\pi y}{2}\big)$. Then the logistic map at $r = 4$ becomes the tent map in $y$. The two are <b>conjugate</b>: they have the same itineraries, the same periodic orbits and the same Lyapunov exponent $\ln 2$. Whatever you learn about the simple tent map is true of the logistic map at $r = 4$.</p>
<p class="key">Symbolic dynamics turns chaotic orbits into sequences of letters. Because every sequence occurs, chaos contains periodic orbits of every period and orbits as unpredictable as coin flips.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Tent map: $2x$ on the left, $2(1 - x)$ on the right; $\lambda = \ln 2$ for every orbit.</li>
<li>An orbit's itinerary of L and R determines its starting point.</li>
<li>Every itinerary occurs: $2^n$ points of period dividing $n$, plus aperiodic orbits.</li>
<li>The tent map is conjugate to the logistic map at $r = 4$.</li></ul></div>`,
      formulas: [
        { name: "Tent map", tex: R`T(x) = \begin{cases} 2x & x < \tfrac12 \\ 2(1-x) & x \ge \tfrac12 \end{cases}` },
        { name: "Tent–logistic conjugacy", tex: R`x = \sin^2\!\Big(\frac{\pi y}{2}\Big)` },
        { name: "Number of periodic points", tex: R`\#\{x : T^n(x) = x\} = 2^n` }
      ],
      quiz: [
        { q: "What is the Lyapunov exponent of the tent map?", options: ["0", "ln 2 for every orbit", "Negative", "It depends strongly on the start"], a: 1, why: "The slope is ±2 everywhere, so |T'| = 2 and λ = ln 2 exactly." },
        { q: "Which point has the itinerary RRR… (a fixed point on the right)?", options: ["1/2", "2/3", "1/3", "1"], a: 1, why: "2(1 − 2/3) = 2/3, and 2/3 > 1/2." },
        { q: "How many points of the tent map satisfy Tⁿ(x) = x for n = 4?", options: ["4", "8", "16", "Infinitely many"], a: 2, why: "There are 2ⁿ = 16 such points, including the fixed points and the 2-cycle." }
      ] },

    { id: "y2l2", title: "Invariant density and ergodicity",
      widget: "nx_density", widgetOpts: {},
      body: R`
<h3>Unpredictable orbits, predictable statistics</h3>
<p>We cannot predict where a chaotic orbit will be after 100 steps. But we can predict <b>how often</b> it visits each region. Run the logistic map at $r = 4$ for a million steps and draw a histogram of the values: it always comes out the same shape, whatever the starting point. That shape is the <b>invariant density</b> $\rho(x)$.</p>

<h3>The logistic map at $r = 4$</h3>
<p>Using the conjugacy with the tent map (whose density is flat), one can show</p>
<p>$$\rho(x) = \frac{1}{\pi\sqrt{x(1 - x)}}$$</p>
<p>It is U-shaped: the orbit spends much more time near 0 and near 1 than in the middle. (Near the top of the parabola, $x = \frac12$, the map is flat, so it squeezes many points together just below 1; those then land near 0.)</p>
<p><b>How much time near the edges?</b> The fraction of time with $x &lt; 0.1$ is</p>
<p>$$\int_0^{0.1}\rho(x)\,dx = \frac{2}{\pi}\arcsin\sqrt{0.1} = \frac{2}{\pi} \times 0.3218 \approx 0.205$$</p>
<table class="tbl"><tr><th>Region</th><th>Share of the interval</th><th>Share of the time</th></tr>
<tr><td>0 to 0.1</td><td>10%</td><td>20.5%</td></tr>
<tr><td>0.45 to 0.55</td><td>10%</td><td>6.4%</td></tr>
<tr><td>0.9 to 1</td><td>10%</td><td>20.5%</td></tr></table>
<p>The tent map, in contrast, has the flat density $\rho(y) = 1$: every region of the same width gets the same share of time.</p>

<h3>Ergodicity: time averages equal space averages</h3>
<p>A system is <b>ergodic</b> if, for almost every starting point, the long-run average of any quantity along the orbit equals its average weighted by the invariant density:</p>
<p>$$\lim_{N\to\infty}\frac1N\sum_{n=0}^{N-1} g(x_n) = \int g(x)\,\rho(x)\,dx$$</p>
<p><b>Example 1.</b> The average value of $x$ at $r = 4$: by symmetry of $\rho$ around $\frac12$, $\langle x\rangle = \frac12$. Run the map and the average of $x_n$ approaches 0.5.</p>
<p><b>Example 2.</b> The Lyapunov exponent is a time average of $\ln|f'(x_n)|$. By ergodicity it equals $\int \ln|4(1 - 2x)|\,\rho(x)\,dx$, which works out to exactly $\ln 2$, the same value the doubling trick gave in Module 3.</p>
<p>Ergodicity is what makes chaos <b>statistically</b> predictable. It is why climate (long-run statistics) can be projected even though weather (the exact path) cannot.</p>

<h3>Why it matters for engineers</h3>
<ul><li><b>Random number generators</b> built from chaotic maps produce numbers with the invariant density, not a uniform one. The logistic map gives too many values near 0 and 1; a transformation (or using the tent map) fixes this (Module 15).</li>
<li><b>Signal design:</b> chaotic carriers in communication have a known amplitude distribution, which affects power and detection.</li>
<li><b>Monte Carlo estimates:</b> averages over long chaotic runs converge to the density-weighted averages.</li></ul>
<p class="key">Chaos destroys predictability of individual orbits but creates stable statistics. The invariant density tells how often each region is visited; ergodicity lets time averages be computed from it.</p>
<p>The tool below compares the histogram of a long orbit with the formula.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>The invariant density $\rho(x)$ is the long-run histogram of a chaotic orbit.</li>
<li>Logistic map at $r = 4$: $\rho(x) = 1/(\pi\sqrt{x(1 - x)})$, U-shaped. Tent map: flat.</li>
<li>Ergodicity: time averages equal density-weighted averages.</li>
<li>The Lyapunov exponent and $\langle x\rangle$ can be computed from $\rho$.</li></ul></div>`,
      formulas: [
        { name: "Logistic invariant density (r = 4)", tex: R`\rho(x) = \frac{1}{\pi\sqrt{x(1-x)}}` },
        { name: "Ergodic theorem", tex: R`\lim_{N\to\infty}\frac1N\sum_{n=0}^{N-1} g(x_n) = \int g(x)\,\rho(x)\,dx` }
      ],
      quiz: [
        { q: "At r = 4, where does the logistic orbit spend the most time?", options: ["Near 0.5", "Near 0 and near 1", "Evenly everywhere", "Only at 0.75"], a: 1, why: "The density 1/(π√(x(1−x))) is largest near the ends of the interval." },
        { q: "What does ergodicity allow you to do?", options: ["Predict exact future values", "Replace long-run time averages by averages weighted by the invariant density", "Remove chaos", "Find fixed points"], a: 1, why: "For an ergodic system, the time average along almost any orbit equals the space average with ρ." },
        { q: "What is the long-run average of x for the logistic map at r = 4?", options: ["0.25", "0.5", "0.75", "1"], a: 1, why: "The density is symmetric about 1/2, so the average is 1/2." }
      ] },

    { id: "y2l3", title: "Entropy: chaos as a source of information",
      widget: "nx_entropy", widgetOpts: {},
      body: R`
<h3>Every step reveals something new</h3>
<p>Watch a chaotic orbit symbol by symbol (L or R). Because tiny details of the start are stretched up to visible size, each new symbol tells you something about the starting point that you could not have predicted. A chaotic system <b>produces information</b> at a steady rate. Entropy measures this rate.</p>

<h3>Shannon entropy</h3>
<p>For a source that produces symbols with probabilities $p_1, p_2, \dots$, Claude Shannon (1948) defined the information per symbol as</p>
<p>$$H = -\sum_i p_i\log_2 p_i \quad \text{(bits)}$$</p>
<ul><li>A fair coin: $H = -(\frac12\log_2\frac12 + \frac12\log_2\frac12) = 1$ bit.</li>
<li>A coin that lands heads 90% of the time: $H = -(0.9\log_2 0.9 + 0.1\log_2 0.1) = 0.137 + 0.332 = 0.469$ bits. Less surprise, less information.</li>
<li>A coin that always lands heads: $H = 0$. No information.</li></ul>

<h3>Kolmogorov–Sinai entropy</h3>
<p>For a dynamical system, the <b>Kolmogorov–Sinai (KS) entropy</b> $h_{KS}$ is the rate at which its itineraries produce new information, per step. For the tent map and the logistic map at $r = 4$, every itinerary of L and R is equally likely in the long run, like fair coin flips, so</p>
<p>$$h_{KS} = \ln 2 \text{ nats} = 1 \text{ bit per step}$$</p>
<p>(1 nat = $1/\ln 2 \approx 1.44$ bits.) A periodic orbit produces no new information: $h_{KS} = 0$.</p>

<h3>Pesin's formula: entropy equals stretching</h3>
<p>Yakov Pesin (1977) proved that, for well-behaved chaotic systems, the entropy equals the sum of the <b>positive</b> Lyapunov exponents:</p>
<p>$$h_{KS} = \sum_{\lambda_i &gt; 0}\lambda_i$$</p>
<p>This makes sense: each positive exponent stretches tiny unknown details up to visible scale at rate $\lambda_i$, revealing $\lambda_i$ nats of new information per unit time.</p>
<table class="tbl"><tr><th>System</th><th>Positive exponents</th><th>$h_{KS}$</th></tr>
<tr><td>Logistic map, $r = 4$</td><td>0.693</td><td>0.693 nats = 1 bit per step</td></tr>
<tr><td>Hénon map</td><td>0.42</td><td>0.42 nats ≈ 0.61 bits per step</td></tr>
<tr><td>Lorenz system</td><td>0.906</td><td>0.906 nats ≈ 1.31 bits per time unit</td></tr>
<tr><td>Any stable cycle</td><td>none</td><td>0</td></tr></table>
<p>This links back to prediction: if the system creates 1.31 bits per time unit, and you know the state to 20 bits of precision, your knowledge runs out after about $20/1.31 \approx 15$ time units.</p>

<h3>Permutation entropy: a practical measure for data</h3>
<p>Computing $h_{KS}$ from data is hard. Christoph Bandt and Bernd Pompe (2002) proposed a simple, robust alternative. Look at short windows of $m$ consecutive values and record only their <b>order pattern</b> (which is smallest, middle, largest), then compute the Shannon entropy of the patterns.</p>
<p><b>Example</b> with $m = 3$, for the series 4, 7, 9, 10, 6, 11, 3:</p>
<table class="tbl"><tr><th>Window</th><th>Pattern</th></tr>
<tr><td>4, 7, 9</td><td>rising (A)</td></tr>
<tr><td>7, 9, 10</td><td>rising (A)</td></tr>
<tr><td>9, 10, 6</td><td>up then down below start (B)</td></tr>
<tr><td>10, 6, 11</td><td>down then up above start (C)</td></tr>
<tr><td>6, 11, 3</td><td>up then down below start (B)</td></tr></table>
<p>Probabilities: A 2/5, B 2/5, C 1/5. $H = -(0.4\log_2 0.4 \times 2 + 0.2\log_2 0.2) = 0.529 + 0.529 + 0.464 = 1.52$ bits. With $m = 3$ there are $3! = 6$ possible patterns, so the maximum is $\log_2 6 = 2.585$; the normalized permutation entropy is $1.52/2.585 \approx 0.59$.</p>
<ul><li>Regular signals: few patterns, low permutation entropy.</li>
<li>White noise: all patterns equally likely, normalized value near 1.</li>
<li>Chaos: in between, and some patterns never occur at all ("forbidden patterns"), a fingerprint of determinism. For the logistic map at $r = 4$, the strictly falling pattern (largest, middle, smallest) never appears.</li></ul>
<p>Permutation entropy is used on EEG (anaesthesia depth, seizures), machine vibration and financial data.</p>
<p class="key">Chaos is an information source. Its entropy rate equals the sum of positive Lyapunov exponents (Pesin). Permutation entropy estimates complexity from data quickly and robustly.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Shannon entropy $H = -\sum p_i\log_2 p_i$ measures information per symbol.</li>
<li>KS entropy is the rate a dynamical system creates information; logistic $r = 4$: 1 bit per step.</li>
<li>Pesin: $h_{KS} = \sum_{\lambda_i &gt; 0}\lambda_i$.</li>
<li>Permutation entropy uses order patterns; chaos shows forbidden patterns.</li></ul></div>`,
      formulas: [
        { name: "Shannon entropy", tex: R`H = -\sum_i p_i \log_2 p_i` },
        { name: "Pesin's formula", tex: R`h_{KS} = \sum_{\lambda_i > 0}\lambda_i` },
        { name: "Normalized permutation entropy", tex: R`h_P = \frac{-\sum_\pi p(\pi)\log_2 p(\pi)}{\log_2 m!}` }
      ],
      quiz: [
        { q: "A source produces three symbols with probabilities 1/2, 1/4, 1/4. What is its Shannon entropy?", options: ["1 bit", "1.5 bits", "2 bits", "0.5 bits"], a: 1, why: "H = ½·1 + ¼·2 + ¼·2 = 1.5 bits." },
        { q: "The Lorenz system's exponents are (0.906, 0, −14.57). What is its KS entropy by Pesin's formula?", options: ["0", "0.906 per time unit", "−13.67", "15.5"], a: 1, why: "Only positive exponents count: h = 0.906 nats per time unit." },
        { q: "What does a \"forbidden pattern\" in permutation entropy suggest?", options: ["White noise", "Determinism, such as chaos", "A broken sensor", "A linear system"], a: 1, why: "Random noise produces every order pattern eventually; a deterministic rule can make some patterns impossible." }
      ] },

    { id: "y2l4", title: "Circle maps, mode locking and Arnold tongues",
      widget: "nx_circle", widgetOpts: {},
      body: R`
<h3>When two rhythms meet</h3>
<p>Two pendulum clocks on the same wall end up swinging in step (Christiaan Huygens noticed this in 1665). A heart paced by an artificial pacemaker may beat once per pulse, or once every two pulses. A radio's oscillator locks onto the station's signal. When one rhythm drives or interacts with another, they often <b>lock</b> into a simple ratio. The <b>circle map</b> is the standard model of this.</p>

<h3>The circle map</h3>
<p>$$\theta_{n+1} = \theta_n + \Omega - \frac{K}{2\pi}\sin(2\pi\theta_n) \pmod 1$$</p>
<ul><li>$\theta_n$ is the phase of the oscillator at the $n$-th pulse of the drive, measured in cycles (0 to 1).</li>
<li>$\Omega$ is the ratio of the natural frequency to the drive frequency: how far the phase moves per pulse without coupling.</li>
<li>$K$ is the coupling strength: how much the drive nudges the phase.</li></ul>
<p>The key quantity is the <b>winding number</b>, the average phase advance per pulse:</p>
<p>$$W = \lim_{n\to\infty}\frac{\theta_n - \theta_0}{n} \quad \text{(without taking mod 1)}$$</p>
<p>$W = \frac{p}{q}$ means the oscillator completes $p$ cycles every $q$ pulses: <b>mode locking</b> at $p{:}q$.</p>

<h3>No coupling: $W = \Omega$</h3>
<p>With $K = 0$, each step adds exactly $\Omega$, so $W = \Omega$. If $\Omega$ is rational (like $\frac13$), the motion is periodic. If $\Omega$ is irrational (like $\frac{\sqrt5 - 1}{2} \approx 0.618$), the phase never repeats and fills the circle evenly: <b>quasi-periodic</b> motion.</p>

<h3>Coupling creates locking plateaus</h3>
<p>With $K &gt; 0$, a whole interval of $\Omega$ values locks to the same rational $W$. Plotting $W$ against $\Omega$ gives a staircase with flat steps at every fraction.</p>
<table class="tbl"><tr><th>Locking ratio</th><th>Width of the step at $K = 0.5$</th><th>At $K = 1$</th></tr>
<tr><td>0/1 (and 1/1)</td><td>$K/\pi \approx 0.16$ (from −0.08 to 0.08)</td><td>0.32</td></tr>
<tr><td>1/2</td><td>about 0.02</td><td>about 0.07</td></tr>
<tr><td>1/3</td><td>very thin</td><td>about 0.03</td></tr></table>
<p><b>Why the 0/1 step has width $K/\pi$:</b> locking at $W = 0$ needs a fixed point, $\Omega = \frac{K}{2\pi}\sin(2\pi\theta)$ for some $\theta$. That has a solution only if $|\Omega| \le \frac{K}{2\pi}$, an interval of width $K/\pi$.</p>
<p>In the plane of $(\Omega, K)$, each locked region widens from a point at $K = 0$ into a wedge called an <b>Arnold tongue</b> (after Vladimir Arnold).</p>

<h3>The devil's staircase</h3>
<p>At $K = 1$, the locked steps fill the entire $\Omega$ axis except for a set of zero total length (a Cantor-like set of fractal dimension about 0.87). The graph of $W$ against $\Omega$ climbs from 0 to 1 using only flat steps, one at every fraction, infinitely many, ever smaller: the <b>devil's staircase</b>. Between any two steps there is another. The step widths follow the <b>Farey</b> ordering: between the $\frac12$ and $\frac13$ steps, the largest is $\frac{1+1}{2+3} = \frac25$.</p>
<p>For $K &gt; 1$ the map can fold back on itself (it is no longer invertible), tongues overlap, and <b>chaos</b> becomes possible: the quasi-periodic route to chaos of Module 4.</p>

<h3>Where you meet mode locking</h3>
<table class="tbl"><tr><th>System</th><th>What locks</th></tr>
<tr><td>Phase-locked loops (PLL)</td><td>A voltage-controlled oscillator to a reference; the lock range is the Arnold tongue width</td></tr>
<tr><td>Injection locking</td><td>A laser or microwave oscillator to a weak injected signal</td></tr>
<tr><td>Cardiac pacing</td><td>Heartbeats to pacemaker pulses (1:1, 2:1, Wenckebach patterns)</td></tr>
<tr><td>Josephson junctions</td><td>Voltage steps (Shapiro steps), used as voltage standards</td></tr>
<tr><td>Orbital resonances</td><td>Moons and planets (Io, Europa, Ganymede in 1:2:4)</td></tr></table>
<p class="key">Coupled rhythms lock into simple ratios over whole ranges of frequency: Arnold tongues. At critical coupling the locked steps form a devil's staircase; beyond it, chaos.</p>
<p>The tool below draws the staircase for any coupling $K$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Circle map: $\theta_{n+1} = \theta_n + \Omega - \frac{K}{2\pi}\sin 2\pi\theta_n$.</li>
<li>Winding number $W$ = average phase advance per pulse; $W = p/q$ means $p{:}q$ locking.</li>
<li>Locked regions grow into Arnold tongues; the 0/1 tongue has width $K/\pi$.</li>
<li>At $K = 1$: devil's staircase. For $K &gt; 1$: chaos possible.</li></ul></div>`,
      formulas: [
        { name: "Circle map", tex: R`\theta_{n+1} = \theta_n + \Omega - \frac{K}{2\pi}\sin(2\pi\theta_n) \pmod 1` },
        { name: "Winding number", tex: R`W = \lim_{n\to\infty}\frac{\theta_n - \theta_0}{n}` },
        { name: "Width of the 0/1 tongue", tex: R`|\Omega| \le \frac{K}{2\pi}` }
      ],
      quiz: [
        { q: "With no coupling (K = 0), what is the winding number?", options: ["0", "Ω", "1/2", "K"], a: 1, why: "Each step adds exactly Ω, so the average advance is Ω." },
        { q: "With K = 0.6, which Ω values lock to W = 0?", options: ["|Ω| ≤ 0.6", "|Ω| ≤ 0.6/(2π) ≈ 0.095", "Only Ω = 0", "None"], a: 1, why: "A fixed point exists when |Ω| ≤ K/(2π)." },
        { q: "What is the devil's staircase?", options: ["A chaotic attractor", "The graph of W against Ω at K = 1, made entirely of flat locked steps", "A fractal coastline", "A bifurcation diagram of the logistic map"], a: 1, why: "At critical coupling, the locked plateaus fill the Ω axis except for a set of zero length." }
      ] }
  ]
});

MODULES.push({
  id: "y3", title: "Chaos in Engineering & AI", icon: "⚙️",
  intro: "Chaos in power converters, secure communication with chaotic signals, chaotic random numbers, and machine learning that forecasts chaos.",
  lessons: [
    { id: "y3l1", title: "Chaos in power electronics",
      widget: "nx_converter", widgetOpts: {},
      body: R`
<h3>Switching circuits are nonlinear maps</h3>
<p>DC–DC converters (buck, boost, buck–boost) are in every phone charger, laptop and solar inverter. A transistor switch turns on and off thousands to millions of times per second, and a controller decides when. Between switching events the circuit is linear, but the switching decision makes the whole system a <b>nonlinear, piecewise-smooth map</b>. Since the late 1980s (Hamill, Deane and Jefferies), engineers have observed period doubling, border-collision bifurcations and chaos in converters. Understanding them prevents mysterious audible noise, current ripple and failures.</p>

<h3>Peak current-mode control</h3>
<p>A common controller works like this, once per clock period $T$:</p>
<ol><li>At the clock tick, the switch turns <b>on</b>. The inductor current rises with slope $m_1$.</li>
<li>When the current reaches a reference $I_{\text{ref}}$, the switch turns <b>off</b>. The current falls with slope $m_2$ until the next tick.</li></ol>
<p>For a boost converter, $m_1 = V_{in}/L$ and $m_2 = (V_{out} - V_{in})/L$. Following one period gives a map from the current at one tick, $i_n$, to the next:</p>
<p>$$i_{n+1} = I_{\text{ref}} - m_2 T + \frac{m_2}{m_1}\big(I_{\text{ref}} - i_n\big)$$</p>
<p>Its slope is $-\frac{m_2}{m_1}$. By Module 2, the steady operation is stable only if $\frac{m_2}{m_1} &lt; 1$. In steady state $m_2/m_1 = D/(1 - D)$, where $D$ is the duty cycle (fraction of time on), so the condition is $D &lt; 0.5$.</p>

<h3>Worked example</h3>
<p>A boost converter from $V_{in} = 5$ V to $V_{out} = 12$ V with $L = 100$ µH and $T = 10$ µs: $m_1 = 5/100 = 0.05$ A/µs and $m_2 = 7/100 = 0.07$ A/µs. The ratio $m_2/m_1 = 1.4 &gt; 1$: <b>unstable</b>. Duty cycle $D = 1 - 5/12 = 0.583 &gt; 0.5$.</p>
<p>With $I_{\text{ref}} = 1$ A: $i_{n+1} = 1 - 0.7 + 1.4(1 - i_n) = 1.7 - 1.4i_n$. The fixed point is $i^* = 1.7/2.4 = 0.708$ A, but a 0.01 A error becomes −0.014, then 0.0196, … growing by 40% per cycle. The current settles into a period-2 pattern (alternating long and short pulses), and with larger ratios, chaos. This is the famous <b>subharmonic instability</b> of current-mode control.</p>

<h3>The cure: slope compensation</h3>
<p>Add an artificial downward ramp of slope $m_c$ to the reference. The map's slope becomes</p>
<p>$$-\frac{m_2 - m_c}{m_1 + m_c}$$</p>
<p>Stability needs $|m_2 - m_c| &lt; m_1 + m_c$, i.e. $m_c &gt; \frac{m_2 - m_1}{2} = 0.01$ A/µs. A common design rule uses $m_c = m_2/2 = 0.035$ A/µs, giving slope $-\frac{0.035}{0.085} = -0.41$: errors now shrink by 59% each cycle. Every current-mode controller chip includes slope compensation for exactly this reason.</p>

<h3>Border collisions</h3>
<p>Converter maps are made of smooth pieces joined at "borders" (for example, whether the switch turned off before the clock tick or stayed on all period). When a fixed point hits a border, its slope jumps. This produces <b>border-collision bifurcations</b>: a stable cycle can turn directly into chaos, with no period-doubling cascade, or the period can jump from 1 to 3. The theory (Nusse and Yorke, Banerjee and Grebogi) is special to piecewise-smooth systems such as converters, relays and impacting machines.</p>

<h3>Chaos as a tool</h3>
<p>Converters radiate electromagnetic interference (EMI) at the switching frequency and its harmonics. Modulating the clock with a chaotic signal spreads the energy over a band, lowering the peaks by several decibels, which helps pass EMI regulations without extra filters.</p>
<p class="key">Switching converters are piecewise-smooth maps. Peak current-mode control becomes unstable when $m_2 &gt; m_1$ ($D &gt; 0.5$), leading to period doubling and chaos; slope compensation fixes it.</p>
<p>The tool below draws the bifurcation diagram of the inductor current as you lower the input voltage.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Converters are piecewise-smooth maps from one switching period to the next.</li>
<li>Current-mode map slope $-m_2/m_1$: stable only if $m_2 &lt; m_1$ ($D &lt; 0.5$).</li>
<li>Slope compensation $m_c &gt; (m_2 - m_1)/2$ restores stability.</li>
<li>Border collisions can turn a cycle straight into chaos; chaotic clocks reduce EMI.</li></ul></div>`,
      formulas: [
        { name: "Current-mode converter map", tex: R`i_{n+1} = I_{\text{ref}} - m_2T + \frac{m_2}{m_1}\big(I_{\text{ref}} - i_n\big)` },
        { name: "Slope compensation condition", tex: R`m_c > \frac{m_2 - m_1}{2}` }
      ],
      quiz: [
        { q: "In peak current-mode control without compensation, the operation is stable when…", options: ["m₂ > m₁", "m₂ < m₁ (duty cycle below 0.5)", "Always", "Never"], a: 1, why: "The map's slope is −m₂/m₁; its size must be below 1." },
        { q: "With m₁ = 0.04 A/µs and m₂ = 0.08 A/µs, what is the smallest slope compensation that stabilizes the loop?", options: ["0.01 A/µs", "0.02 A/µs", "0.04 A/µs", "0.08 A/µs"], a: 1, why: "m_c > (m₂ − m₁)/2 = 0.02 A/µs." },
        { q: "What is special about a border-collision bifurcation?", options: ["It only happens in smooth systems", "It occurs when a fixed point hits a switching border, and can lead straight to chaos", "It is the same as a Hopf bifurcation", "It never happens in converters"], a: 1, why: "In piecewise-smooth systems the slope jumps at a border, allowing sudden transitions." }
      ] },

    { id: "y3l2", title: "Communicating with chaos",
      widget: "nx_dcsk", widgetOpts: {},
      body: R`
<h3>Why use a chaotic carrier?</h3>
<p>Radio usually sends information on a pure sine wave. A chaotic signal is broadband and noise-like, which offers some appealing features:</p>
<ul><li>It spreads energy over a wide band (like spread-spectrum systems), resisting narrowband jamming and fading.</li>
<li>It looks like noise to an outsider, offering some privacy.</li>
<li>Chaotic oscillators are simple and cheap to build.</li></ul>
<p>Three main schemes have been studied since 1990.</p>

<h3>1. Chaotic masking</h3>
<p>Add a small message $m(t)$ to a large chaotic signal $x(t)$ and transmit $s(t) = x(t) + m(t)$. The receiver contains a copy of the chaotic system that <b>synchronizes</b> to the transmitter (Pecora–Carroll, Module 16), producing $x_r(t) \approx x(t)$, and subtracts it:</p>
<p>$$\hat m(t) = s(t) - x_r(t)$$</p>
<p>Weaknesses: the message disturbs synchronization, so it must be very small; channel noise ruins the recovery; and an eavesdropper can often reconstruct the chaotic system from the transmitted signal (Short, 1994). Masking is a good classroom demonstration but not secure.</p>

<h3>2. Chaos shift keying (CSK)</h3>
<p>Use two different chaotic signals: one means bit 1, the other bit 0. The receiver decides which one it received, for example by checking which of two synchronized copies matches. Synchronization is fragile in real noisy channels, which led to non-coherent schemes.</p>

<h3>3. Differential chaos shift keying (DCSK)</h3>
<p>Kolumbán, Vizvári, Schwarz and Abel (1996) proposed a scheme that needs no synchronization. Each bit takes two time slots:</p>
<ul><li>First slot: send a stretch of chaotic samples $x_1, \dots, x_N$ (the <b>reference</b>).</li>
<li>Second slot: send the same samples again for bit 1, or their negatives for bit 0.</li></ul>
<p>The receiver multiplies the two halves sample by sample and adds:</p>
<p>$$z = \sum_{k=1}^{N} r_k\, r_{k+N}$$</p>
<p>and decides bit 1 if $z &gt; 0$, bit 0 if $z &lt; 0$.</p>
<p><b>Example</b> with $N = 4$. Reference $(0.3, -0.8, 0.5, 0.9)$. For bit 0 the transmitter sends $(0.3, -0.8, 0.5, 0.9, -0.3, 0.8, -0.5, -0.9)$. Noise adds small errors; the receiver gets $(0.4, -0.7, 0.6, 0.8, -0.2, 0.9, -0.4, -1.0)$. Then</p>
<p>$$z = 0.4(-0.2) + (-0.7)(0.9) + 0.6(-0.4) + 0.8(-1.0) = -0.08 - 0.63 - 0.24 - 0.80 = -1.75$$</p>
<p>Negative, so bit 0. ✓ Without noise, $z$ would be $-(0.09 + 0.64 + 0.25 + 0.81) = -1.79$, minus the energy of the reference.</p>
<p>The price: half the energy and time go into the reference, so DCSK needs about 3 dB more signal than an ideal coherent system. More samples per bit ($N$) average out noise better but also multiply the noise-times-noise terms; there is a best $N$ for each noise level. Many variants (correlation delay shift keying, multi-carrier DCSK) improve the efficiency, and DCSK has been proposed for ultra-wideband and power-line communication.</p>

<h3>A note on security</h3>
<p>Chaos-based encryption papers are very common, but many proposed schemes have been broken. Alvarez and Li (2006) listed basic requirements: the key space must be large and well defined, the system must resist known-plaintext attacks, and its security must not depend on keeping the algorithm secret (Kerckhoffs's principle). Standard cryptography (AES, elliptic curves) remains the benchmark; chaos is best treated as a physical-layer tool, not a replacement.</p>
<p class="key">Chaotic signals can carry data: masking and CSK use synchronization; DCSK sends its own reference and needs none. Their strengths are robustness and spreading, not cryptographic security.</p>
<p>The simulator sends random bits with DCSK through a noisy channel and counts errors.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chaotic carriers are broadband and noise-like.</li>
<li>Masking: $s = x + m$, $\hat m = s - x_r$; fragile and insecure.</li>
<li>DCSK: reference then ± copy; decide by the sign of $z = \sum r_k r_{k+N}$.</li>
<li>Chaos-based "encryption" must meet standard cryptographic tests.</li></ul></div>`,
      formulas: [
        { name: "Chaotic masking", tex: R`s(t) = x(t) + m(t),\qquad \hat m(t) = s(t) - x_r(t)` },
        { name: "DCSK correlator", tex: R`z = \sum_{k=1}^{N} r_k\, r_{k+N},\qquad \hat b = \begin{cases} 1 & z > 0 \\ 0 & z < 0 \end{cases}` }
      ],
      quiz: [
        { q: "What is the main advantage of DCSK over chaotic masking?", options: ["It is perfectly secure", "It needs no synchronization between transmitter and receiver", "It uses no energy", "It sends two bits per sample"], a: 1, why: "The reference is sent in the first slot, so the receiver only needs to correlate the two halves." },
        { q: "A DCSK receiver computes z = −2.3 for a bit. Which bit does it decide?", options: ["1", "0", "Cannot tell", "Both"], a: 1, why: "A negative correlation means the second half was the negative of the reference: bit 0." },
        { q: "Why is chaotic masking considered insecure?", options: ["Chaos is too slow", "An eavesdropper can often reconstruct the chaotic system from the transmitted signal", "It uses sine waves", "It is illegal"], a: 1, why: "Attacks based on return maps and system identification can separate the message from the carrier." }
      ] },

    { id: "y3l3", title: "Chaotic random numbers and their pitfalls",
      widget: "nx_rng", widgetOpts: {},
      body: R`
<h3>Randomness from determinism?</h3>
<p>Computers need random numbers for simulations, games, cryptographic keys and sampling. Chaos looks random, so it is tempting to use chaotic maps or circuits as random number generators. There are two very different cases.</p>

<h3>Physical chaos: true random number generators</h3>
<p>A chaotic circuit or laser amplifies tiny physical noise (thermal noise, quantum fluctuations) up to measurable size, exactly as sensitive dependence amplifies small errors. Sampling such a signal gives bits that are truly unpredictable, because their source is physical noise.</p>
<ul><li>Chaotic semiconductor lasers have produced random bits at gigabit-per-second rates (Uchida et al., 2008), and later designs went beyond 10 Gbit/s.</li>
<li>Chaotic oscillator circuits are used in hardware random number generators inside chips.</li></ul>
<p>The raw bits are usually slightly biased or correlated, so they are post-processed (for example by combining bits or hashing) and checked with statistical test suites such as NIST SP 800-22.</p>

<h3>Digital chaos: pseudo-random, with traps</h3>
<p>Iterating a chaotic map on a computer is deterministic and finite-precision. That leads to three classic pitfalls.</p>
<p><b>Pitfall 1: the distribution is not uniform.</b> The logistic map at $r = 4$ has the U-shaped density $\rho(x) = 1/(\pi\sqrt{x(1-x)})$ (Module 14). Using $x_n$ directly as a "uniform" number gives too many values near 0 and 1. Fix: transform with $u = \frac{2}{\pi}\arcsin\sqrt{x}$, which turns the logistic orbit into a tent-map orbit with a flat density.</p>
<p><b>Pitfall 2: the wrong parameter gives bias.</b> Extracting bits by "1 if $x &gt; 0.5$" is perfectly balanced at $r = 4$ (50.1% ones in a long run). At $r = 3.9$, the same rule gives about 57% ones: a strong bias, because the attractor no longer covers the interval evenly. Inside a periodic window, it produces a repeating pattern.</p>
<p><b>Pitfall 3: finite precision makes everything periodic.</b> A computer can store only finitely many numbers, so every orbit must eventually repeat. Keeping only a few digits makes this obvious. Iterating $x \mapsto 4x(1 - x)$ from 0.3, rounding to $d$ decimal places each step:</p>
<table class="tbl"><tr><th>Digits kept</th><th>Steps before repeating starts</th><th>Length of the final cycle</th></tr>
<tr><td>2</td><td>8</td><td>1 (stuck at a fixed point)</td></tr>
<tr><td>3</td><td>23</td><td>1</td></tr>
<tr><td>4</td><td>26</td><td>103</td></tr>
<tr><td>5</td><td>180</td><td>227</td></tr>
<tr><td>6</td><td>384</td><td>155</td></tr></table>
<p>Cycle lengths grow roughly like the square root of the number of possible values, far shorter than the number of values itself. With 64-bit floating point the cycles are long but unpredictable in length, and some starting points fall into short cycles or exactly onto 0. Good pseudo-random generators (such as the Mersenne Twister or PCG) have guaranteed, astronomically long periods; naive chaotic maps do not.</p>

<h3>Checking a generator</h3>
<table class="tbl"><tr><th>Test</th><th>What it checks</th><th>Logistic, $r = 4$, bits from $x &gt; 0.5$</th></tr>
<tr><td>Frequency</td><td>Half the bits are 1</td><td>Pass (≈ 50%)</td></tr>
<tr><td>Runs</td><td>Adjacent bits are independent</td><td>Pass (≈ 50% repeats)</td></tr>
<tr><td>Distribution of $x$ itself</td><td>Uniform values</td><td>Fail without the arcsine transform</td></tr>
<tr><td>Period</td><td>No short cycles</td><td>Risky at low precision</td></tr></table>
<p class="key">Physical chaos amplifies real noise into true random bits. Digital chaotic maps are only pseudo-random and suffer from non-uniform densities, bias at the wrong parameters and finite-precision cycles. Always test with standard suites.</p>
<p>The tool below shows the bit balance, the histogram and the cycle length at low precision.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Chaotic lasers and circuits make fast true random bits by amplifying physical noise.</li>
<li>Logistic values are not uniform; use $u = \frac{2}{\pi}\arcsin\sqrt x$.</li>
<li>Bit extraction is unbiased at $r = 4$ but biased at other $r$.</li>
<li>Finite precision forces cycles, often short; test generators with NIST-style suites.</li></ul></div>`,
      formulas: [
        { name: "Arcsine (uniformizing) transform", tex: R`u = \frac{2}{\pi}\arcsin\sqrt{x}` },
        { name: "Bit extraction", tex: R`b_n = \begin{cases} 1 & x_n > \tfrac12 \\ 0 & x_n \le \tfrac12 \end{cases}` }
      ],
      quiz: [
        { q: "Why do chaotic lasers make good true random number generators?", options: ["They are periodic", "They amplify tiny physical noise to measurable size", "They store random tables", "They use the logistic map"], a: 1, why: "Sensitive dependence magnifies microscopic noise, so the output is genuinely unpredictable." },
        { q: "Why must a computer orbit of a chaotic map eventually repeat?", options: ["Computers are random", "Only finitely many numbers can be stored, so some value must recur", "Chaos is periodic", "It never repeats"], a: 1, why: "With finitely many possible states, an orbit must revisit a state and then cycle." },
        { q: "What does the transform u = (2/π) arcsin √x do for the logistic map at r = 4?", options: ["Makes the values uniformly distributed", "Removes chaos", "Doubles the period", "Makes the values all zero"], a: 0, why: "It converts the U-shaped density into the flat density of the tent map." }
      ] },

    { id: "y3l4", title: "Machine learning that forecasts chaos",
      widget: "nx_esn", labName: "Reservoir computing lab", widgetOpts: {},
      body: R`
<h3>Learning the rule from data</h3>
<p>Module 12 forecast chaotic data by finding past analogues. Machine learning offers a more powerful approach: train a model on measured data so that it learns to imitate the hidden rule, then run the model forward to forecast. One method has been especially successful for chaos: <b>reservoir computing</b>.</p>

<h3>The echo state network</h3>
<p>Herbert Jaeger (2001) and Wolfgang Maass (2002) independently proposed it. Take a large, fixed, randomly connected network of $N$ simple units (the <b>reservoir</b>), with state vector $\mathbf r$. Feed in the measured signal $\mathbf u(t)$:</p>
<p>$$\mathbf r(t+1) = \tanh\big(W\mathbf r(t) + W_{in}\mathbf u(t)\big)$$</p>
<ul><li>$W$ ($N \times N$) and $W_{in}$ are random and are <b>never trained</b>.</li>
<li>$\tanh$ squashes each unit's input into the range −1 to 1, making the reservoir nonlinear.</li>
<li>The reservoir acts like an echo chamber: its state holds a rich, nonlinear memory of recent inputs.</li></ul>
<p>Only the output is trained, a simple linear readout:</p>
<p>$$\hat{\mathbf u}(t+1) = W_{out}\,\mathbf r(t)$$</p>
<p>$W_{out}$ is found by <b>ridge regression</b>, a least-squares fit with a small penalty $\beta$ to avoid overfitting:</p>
<p>$$W_{out} = Y R^{\mathsf T}\big(RR^{\mathsf T} + \beta I\big)^{-1}$$</p>
<p>where the columns of $R$ are the reservoir states and the columns of $Y$ the targets (the next values). Training is a single linear solve, fast enough to run on a phone.</p>

<h3>Forecasting: closing the loop</h3>
<p>After training, feed the network's own prediction back as its next input. The reservoir now runs by itself as an imitation of the real system. Pathak, Hunt, Girvan, Lu and Ott (2018) used this to forecast the chaotic Kuramoto–Sivashinsky equation (a model of flame fronts) accurately for about 8 <b>Lyapunov times</b>, and the trained reservoir even reproduced the system's Lyapunov exponents.</p>
<p>The <b>Lyapunov time</b> $1/\lambda_1$ is the natural unit for chaotic forecasts. For the Lorenz system, $1/0.906 \approx 1.1$ time units, so forecasting 8 Lyapunov times means about 8.8 time units, a long time for a chaotic system. In the lab below, a reservoir of 150 units trained on the Lorenz $x, y, z$ signals typically stays accurate for about 4–7 Lyapunov times before diverging.</p>

<h3>Design choices</h3>
<table class="tbl"><tr><th>Setting</th><th>Typical choice</th><th>Why</th></tr>
<tr><td>Reservoir size $N$</td><td>100 – 5,000</td><td>More units capture more complex dynamics</td></tr>
<tr><td>Spectral radius of $W$ (largest eigenvalue size)</td><td>Around 0.8 – 1.2</td><td>Below 1: inputs fade ("echo state property"); near 1: long memory</td></tr>
<tr><td>Ridge penalty $\beta$</td><td>$10^{-8}$ to $10^{-4}$</td><td>Prevents wild weights that blow up in closed loop</td></tr>
<tr><td>Training length</td><td>Thousands of steps</td><td>Enough to visit the whole attractor</td></tr></table>
<p>The "edge of chaos" idea says networks work best when their own internal dynamics are just on the border between stable and chaotic: memory is long, but signals do not explode.</p>

<h3>Limits and connections</h3>
<ul><li><b>No escape from the horizon:</b> even a perfect model fails after a few Lyapunov times, because the initial state is never known exactly (Module 5).</li>
<li><b>Climate, not just weather:</b> after the forecast diverges, a good reservoir still produces orbits with the right statistics (the right attractor), useful for long-term behaviour.</li>
<li><b>Other methods:</b> long short-term memory networks (LSTMs), neural ODEs, and SINDy (sparse identification, which finds the actual equations from data) are also used. Modern AI weather models such as GraphCast learn from decades of data and now rival physics-based forecasts for up to about 10 days.</li>
<li><b>Hybrid models</b> that combine a physics model with a learned correction often do best.</li></ul>
<p class="key">Reservoir computing trains only a linear readout on top of a random recurrent network, yet it can learn chaotic dynamics and forecast for several Lyapunov times. No method beats the Lyapunov horizon, but good models reproduce the attractor's statistics.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Echo state network: $\mathbf r(t+1) = \tanh(W\mathbf r + W_{in}\mathbf u)$; only $W_{out}$ is trained.</li>
<li>Ridge regression: $W_{out} = YR^{\mathsf T}(RR^{\mathsf T} + \beta I)^{-1}$.</li>
<li>Forecast skill is measured in Lyapunov times $1/\lambda_1$; reservoirs reach several.</li>
<li>Spectral radius near 1 ("edge of chaos") and a small ridge penalty work best.</li></ul></div>`,
      formulas: [
        { name: "Reservoir update", tex: R`\mathbf r(t+1) = \tanh\big(W\mathbf r(t) + W_{in}\mathbf u(t)\big)` },
        { name: "Ridge-regression readout", tex: R`W_{out} = YR^{\mathsf T}\big(RR^{\mathsf T} + \beta I\big)^{-1}` },
        { name: "Lyapunov time", tex: R`t_L = \frac{1}{\lambda_1}` }
      ],
      quiz: [
        { q: "In an echo state network, which part is trained?", options: ["The random reservoir weights W", "The input weights W_in", "Only the linear output weights W_out", "All weights by backpropagation"], a: 2, why: "Reservoir computing keeps W and W_in fixed and fits W_out by linear regression." },
        { q: "The Lorenz system has λ₁ ≈ 0.906. About how long is one Lyapunov time?", options: ["0.906", "1.1", "9.06", "13.7"], a: 1, why: "t_L = 1/λ₁ = 1/0.906 ≈ 1.1 time units." },
        { q: "Why can no model forecast a chaotic system forever?", options: ["Models are too small", "Errors in the initial state grow exponentially at rate λ₁", "Computers are slow", "Chaos is random"], a: 1, why: "Sensitive dependence limits any forecast to a few Lyapunov times, however good the model." }
      ] }
  ]
});
