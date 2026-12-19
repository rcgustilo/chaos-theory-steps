/* Chaos Theory Steps — full lectures, part 3 (Module 5: sensitive dependence; Module 6: the Lorenz system). */
var LECTURES = window.LECTURES || {};
window.LECTURES = LECTURES;

LECTURES.m5l1 = R`
<h3>Two starts, one in a million apart</h3>
<p>Run the logistic map at $r = 4$ twice: once from $x_0 = 0.300000$ and once from $x_0 = 0.300001$. The starting points differ by one part in a million, far smaller than any real measurement could detect.</p>
<table class="tbl"><tr><th>Step $n$</th><th>Orbit A</th><th>Orbit B</th><th>Difference</th></tr>
<tr><td>1</td><td>0.840000</td><td>0.840002</td><td>0.0000016</td></tr>
<tr><td>5</td><td>0.087945</td><td>0.087926</td><td>0.00002</td></tr>
<tr><td>10</td><td>0.043422</td><td>0.042968</td><td>0.00045</td></tr>
<tr><td>15</td><td>0.176954</td><td>0.150514</td><td>0.026</td></tr>
<tr><td>20</td><td>0.941785</td><td>0.033125</td><td>0.91</td></tr></table>
<p>For about 10 steps the two orbits agree to three decimals. By step 20 they are completely unrelated: one is near the top of the interval, the other near the bottom. This is <b>sensitive dependence on initial conditions</b>, the butterfly effect.</p>

<h3>Exponential growth of errors</h3>
<p>The difference does not grow steadily; it grows by a roughly constant <b>factor</b> each step. That is exponential growth:</p>
<p>$$|\delta_n| \approx |\delta_0|\, e^{\lambda n}$$</p>
<ul><li>$\delta_0$ is the starting difference, $\delta_n$ the difference after $n$ steps.</li>
<li>$\lambda$ is the growth rate per step, called the <b>Lyapunov exponent</b> (next lesson).</li>
<li>$e \approx 2.718$; $e^{\lambda n}$ is the growth factor after $n$ steps.</li></ul>
<p>From the table: the difference went from $10^{-6}$ to about $4.5 \times 10^{-4}$ in 10 steps, a factor of 450. So $e^{10\lambda} \approx 450$, giving $\lambda \approx \frac{\ln 450}{10} \approx 0.61$. The exact value at $r = 4$ is $\ln 2 \approx 0.693$: the error roughly doubles each step.</p>

<h3>On a log scale, a straight line</h3>
<p>Plot $\log|\delta_n|$ against $n$. Taking logs of the formula gives $\ln|\delta_n| \approx \ln|\delta_0| + \lambda n$, a straight line with slope $\lambda$. The line rises until the difference is as big as the attractor itself (about 1 here), then it levels off and wobbles: the orbits cannot get further apart than the whole interval.</p>

<h3>Better measurement helps only a little</h3>
<p>How many steps until the difference reaches 0.1? Solve $\delta_0 e^{\lambda n} = 0.1$:</p>
<table class="tbl"><tr><th>Starting difference $\delta_0$</th><th>Steps until 0.1 (with $\lambda = \ln 2$)</th></tr>
<tr><td>$10^{-3}$</td><td>$\ln(100)/0.693 \approx 6.6$</td></tr>
<tr><td>$10^{-6}$</td><td>$\ln(10^5)/0.693 \approx 16.6$</td></tr>
<tr><td>$10^{-9}$</td><td>$\ln(10^8)/0.693 \approx 26.6$</td></tr></table>
<p>Making the measurement a thousand times more precise buys only 10 more steps. Each tenfold improvement adds just $\ln 10 / \ln 2 \approx 3.3$ steps. Prediction improves only <b>logarithmically</b> with precision.</p>
<p class="key">The butterfly effect is not about butterflies. It says that in a chaotic system, small uncertainties grow exponentially, so there is a horizon beyond which prediction is impossible in practice, however good the model.</p>
<p>Use the tool below: try smaller and smaller initial differences and watch how few extra steps of agreement each one buys.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Two orbits starting $10^{-6}$ apart separate completely in about 20 steps at $r = 4$.</li>
<li>Errors grow exponentially: $|\delta_n| \approx |\delta_0| e^{\lambda n}$.</li>
<li>On a log plot, error growth is a straight line, until it saturates.</li>
<li>Each tenfold gain in precision adds only a fixed number of steps.</li></ul></div>`;

LECTURES.m5l2 = R`
<h3>One number for "how chaotic"</h3>
<p>The <b>Lyapunov exponent</b> $\lambda$ (named after Aleksandr Lyapunov, 1892) measures the average rate at which nearby orbits separate. If $\lambda &gt; 0$, small errors grow exponentially: chaos. If $\lambda &lt; 0$, they shrink: the motion is stable.</p>

<h3>Deriving the formula for maps</h3>
<p>Near a point $x_i$, the map stretches a tiny error by the slope: $\delta_{i+1} \approx f'(x_i)\,\delta_i$. After $n$ steps,</p>
<p>$$|\delta_n| \approx |f'(x_0)|\,|f'(x_1)| \cdots |f'(x_{n-1})|\;|\delta_0|$$</p>
<p>The total stretch is a product of many factors. Taking logarithms turns the product into a sum, and dividing by $n$ gives the average stretch per step:</p>
<p>$$\lambda = \lim_{n\to\infty} \frac{1}{n} \sum_{i=0}^{n-1} \ln\left|f'(x_i)\right|$$</p>
<p>Each term $\ln|f'(x_i)|$ is positive where the map stretches ($|f'| &gt; 1$) and negative where it squeezes ($|f'| &lt; 1$). Chaos means stretching wins on average.</p>
<table class="tbl"><tr><th>Value of $\lambda$</th><th>Meaning</th></tr>
<tr><td>$\lambda &lt; 0$</td><td>Nearby orbits converge: a stable fixed point or cycle</td></tr>
<tr><td>$\lambda = 0$</td><td>At a bifurcation point, or neutral (quasi-periodic) motion</td></tr>
<tr><td>$\lambda &gt; 0$</td><td><b>Chaos</b>: exponential separation</td></tr></table>

<h3>Worked examples with the logistic map</h3>
<p>The slope is $f'(x) = r(1 - 2x)$.</p>
<ul><li><b>$r = 2.5$:</b> every orbit settles at $x^* = 0.6$, where $|f'| = 0.5$. So $\lambda = \ln 0.5 = -0.693$.</li>
<li><b>$r = 3.2$:</b> the orbit alternates between 0.7995 and 0.5130 with slopes −1.917 and −0.083. Average: $\lambda = \frac12[\ln 1.917 + \ln 0.083] = \frac12[0.651 - 2.489] \approx -0.92$.</li>
<li><b>$r = 4$:</b> by the doubling trick (Module 3), $\lambda = \ln 2 \approx 0.693$.</li></ul>
<table class="tbl"><tr><th>$r$</th><th>Behaviour</th><th>$\lambda$ (computed)</th></tr>
<tr><td>2.5</td><td>Fixed point</td><td>−0.69</td></tr>
<tr><td>2.8</td><td>Fixed point</td><td>−0.22</td></tr>
<tr><td>3.2</td><td>Period 2</td><td>−0.92</td></tr>
<tr><td>3.5</td><td>Period 4</td><td>−0.87</td></tr>
<tr><td>3.7</td><td>Chaos</td><td>+0.35</td></tr>
<tr><td>3.83</td><td>Period-3 window</td><td>−0.37</td></tr>
<tr><td>3.9</td><td>Chaos</td><td>+0.50</td></tr>
<tr><td>4.0</td><td>Full chaos</td><td>+0.69</td></tr></table>

<h3>Reading the λ chart</h3>
<p>The chart below plots $\lambda$ against $r$. Notice:</p>
<ul><li>It touches 0 at each bifurcation ($r = 3$, 3.449, …), where the orbit is about to change.</li>
<li>It dives toward $-\infty$ at <b>superstable</b> cycles, which pass through $x = \frac12$, where $f' = 0$ (for example $r = 1 + \sqrt5 \approx 3.236$).</li>
<li>Beyond 3.57 it is mostly positive, with sharp negative dips at the periodic windows.</li></ul>
<p class="key">A positive Lyapunov exponent is the standard test for chaos. Doubling time: errors double every $\ln 2 / \lambda$ steps. At $r = 3.9$ ($\lambda = 0.50$), that is about 1.4 steps.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>$\lambda$ = average logarithmic stretching rate along an orbit.</li>
<li>For 1D maps: $\lambda = \lim \frac1n \sum \ln|f'(x_i)|$.</li>
<li>$\lambda &lt; 0$ stable, $\lambda = 0$ at bifurcations, $\lambda &gt; 0$ chaos.</li>
<li>Logistic map at $r = 4$: $\lambda = \ln 2$.</li></ul></div>`;

LECTURES.m5l3 = R`
<h3>How far ahead can we see?</h3>
<p>Suppose today's state is known with error $\delta_0$, and a forecast is useful as long as its error stays below some tolerance $\Delta$. Since errors grow like $\delta_0 e^{\lambda t}$, the forecast fails when $\delta_0 e^{\lambda t} = \Delta$. Solving for $t$:</p>
<p>$$t_{\text{pred}} \approx \frac{1}{\lambda}\,\ln\frac{\Delta}{\delta_0}$$</p>
<p>This is the <b>prediction horizon</b>. Two facts stand out:</p>
<ul><li>It is inversely proportional to $\lambda$: more chaotic systems are predictable for shorter times.</li>
<li>It grows only with the <b>logarithm</b> of the precision $\Delta/\delta_0$.</li></ul>
<p>A related number is the <b>doubling time</b>, how long it takes an error to double:</p>
<p>$$t_2 = \frac{\ln 2}{\lambda}$$</p>

<h3>The weather</h3>
<p>For the atmosphere, small-scale errors roughly double every 2 days, so $\lambda \approx \frac{\ln 2}{2} \approx 0.35$ per day. If today's error is $10^{-4}$ of the tolerance:</p>
<p>$$t \approx \frac{\ln(10^4)}{0.35} = \frac{9.2}{0.35} \approx 26 \text{ days}$$</p>
<table class="tbl"><tr><th>Initial error (fraction of tolerance)</th><th>Horizon ($\lambda = 0.35$/day)</th></tr>
<tr><td>$10^{-2}$</td><td>$4.6/0.35 \approx 13$ days</td></tr>
<tr><td>$10^{-4}$</td><td>26 days</td></tr>
<tr><td>$10^{-6}$</td><td>40 days</td></tr></table>
<p>Improving measurements tenfold adds only $\ln 10 / 0.35 \approx 6.6$ days. Real forecasts lose useful skill after about 10–14 days, because errors in the smallest scales grow even faster than this simple estimate suggests, and spread to larger scales.</p>

<h3>Different systems, different horizons</h3>
<table class="tbl"><tr><th>System</th><th>Approximate horizon</th></tr>
<tr><td>Weather</td><td>1–2 weeks</td></tr>
<tr><td>Ocean temperatures (El Niño)</td><td>Several months</td></tr>
<tr><td>Solar system planets</td><td>About 5 million years (Laskar)</td></tr>
<tr><td>Chaotic circuit at kHz frequencies</td><td>Milliseconds</td></tr>
<tr><td>Double pendulum</td><td>A few seconds</td></tr></table>
<p>Chaos is relative to the time scale. The planets are chaotic, but their doubling time is millions of years, so eclipses can still be predicted for centuries.</p>

<h3>What forecasters do about it</h3>
<ul><li>Run <b>ensembles</b> of forecasts from slightly different starts and report probabilities (Module 6, lesson 4).</li>
<li>Assimilate fresh data constantly, restarting the clock on error growth.</li>
<li>Forecast averages and statistics (climate) instead of exact states (weather): these can be predictable even when the details are not.</li></ul>
<p class="key">The prediction horizon is a property of the system, not of the computer. Faster computers and better data push it out only slowly, because of the logarithm.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Prediction horizon: $t_{\text{pred}} \approx \frac{1}{\lambda}\ln\frac{\Delta}{\delta_0}$.</li>
<li>Doubling time: $t_2 = \ln 2/\lambda$.</li>
<li>Weather: errors double in about 2 days; useful forecasts last 1–2 weeks.</li>
<li>Better precision helps only logarithmically; ensembles and probabilities are the practical answer.</li></ul></div>`;

LECTURES.m5l4 = R`
<h3>Stretching in several directions</h3>
<p>In one dimension there is only one direction, so one exponent. In $n$ dimensions, imagine a tiny ball of starting points. As it moves, it is stretched in some directions and squeezed in others, turning into an ellipse (an ellipsoid in 3D). Each axis of the ellipsoid grows or shrinks at its own average exponential rate. These rates form the <b>Lyapunov spectrum</b>:</p>
<p>$$\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n$$</p>

<h3>Three rules about the spectrum</h3>
<ul><li><b>Chaos</b> means the largest exponent is positive: $\lambda_1 &gt; 0$.</li>
<li><b>Flows</b> always have one exponent equal to 0: the direction along the trajectory. Two points on the same orbit, one slightly ahead, stay the same distance apart on average.</li>
<li><b>Dissipative systems</b> (with friction) shrink volumes, so the exponents add to a negative number:</li></ul>
<p>$$\sum_i \lambda_i = \langle \nabla\cdot f \rangle &lt; 0$$</p>
<p>Here $\nabla\cdot f$ (the divergence) is the rate at which the flow expands volumes; the angle brackets mean its average along the orbit.</p>

<h3>The Lorenz spectrum</h3>
<p>For the Lorenz system with $\sigma = 10$, $\rho = 28$, $\beta = 8/3$:</p>
<p>$$(\lambda_1, \lambda_2, \lambda_3) \approx (0.906,\ 0,\ -14.57)$$</p>
<table class="tbl"><tr><th>Exponent</th><th>Meaning</th></tr>
<tr><td>$\lambda_1 = 0.906$</td><td>Stretching: errors grow by $e^{0.906} \approx 2.5$ per time unit. Chaos.</td></tr>
<tr><td>$\lambda_2 = 0$</td><td>Along the flow.</td></tr>
<tr><td>$\lambda_3 = -14.57$</td><td>Strong squeezing onto the thin attractor.</td></tr></table>
<p>Sum: $0.906 + 0 - 14.57 = -13.66$. The divergence of the Lorenz flow is exactly $-(\sigma + 1 + \beta) = -(10 + 1 + 2.667) = -13.67$. ✓ The two numbers agree, as they must.</p>

<h3>From exponents to a dimension</h3>
<p>Kaplan and Yorke (1979) found a way to estimate the fractal dimension of the attractor from the spectrum. Add exponents from the largest down, as long as the running total stays at or above zero. Let $k$ be the number added. Then</p>
<p>$$D_{KY} = k + \frac{\sum_{i=1}^{k}\lambda_i}{|\lambda_{k+1}|}$$</p>
<p><b>Lorenz:</b> $\lambda_1 = 0.906 \ge 0$; $\lambda_1 + \lambda_2 = 0.906 \ge 0$; adding $\lambda_3$ makes it negative. So $k = 2$ and</p>
<p>$$D_{KY} = 2 + \frac{0.906}{14.57} \approx 2.06$$</p>
<p>The Lorenz attractor is "a little more than a surface": a surface folded into infinitely many very thin layers.</p>
<p><b>Hénon map</b> ($\lambda_1 = 0.42$, $\lambda_2 = -1.62$): $k = 1$, so $D_{KY} = 1 + \frac{0.42}{1.62} \approx 1.26$, matching the measured dimension of the Hénon attractor.</p>
<p class="key">The spectrum tells you three things at once: whether the motion is chaotic ($\lambda_1 &gt; 0$), how fast it loses information ($\lambda_1$), and how complicated the attractor is ($D_{KY}$).</p>
<div class="derive"><h4>Key points</h4>
<ul><li>An $n$-dimensional system has $n$ Lyapunov exponents.</li>
<li>Chaos: $\lambda_1 &gt; 0$. Flows have one zero exponent. Dissipation: the sum is negative.</li>
<li>Lorenz: (0.906, 0, −14.57), sum = −13.67 = the divergence.</li>
<li>Kaplan–Yorke dimension: $D_{KY} = k + \sum_{i \le k}\lambda_i / |\lambda_{k+1}|$; Lorenz ≈ 2.06.</li></ul></div>`;

LECTURES.m6l1 = R`
<h3>A weather model on a small computer</h3>
<p>In the early 1960s, Edward Lorenz, a meteorologist at MIT, wanted to understand why weather is so hard to predict. He took a model of <b>convection</b> (a fluid layer heated from below: warm fluid rises, cool fluid sinks, forming rolling cells) and simplified it to just three variables:</p>
<p>$$\dot x = \sigma(y - x), \qquad \dot y = x(\rho - z) - y, \qquad \dot z = xy - \beta z$$</p>
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th><th>Classic value</th></tr>
<tr><td>$x$</td><td>Speed of the convective rolling (sign = direction)</td><td></td></tr>
<tr><td>$y$</td><td>Temperature difference between rising and sinking fluid</td><td></td></tr>
<tr><td>$z$</td><td>How far the vertical temperature profile is from a straight line</td><td></td></tr>
<tr><td>$\sigma$</td><td>Prandtl number (how sticky the fluid is compared with how it conducts heat)</td><td>10</td></tr>
<tr><td>$\rho$</td><td>Rayleigh number (how strongly it is heated)</td><td>28</td></tr>
<tr><td>$\beta$</td><td>A geometry factor (the shape of the cells)</td><td>8/3</td></tr></table>

<h3>Reading the equations</h3>
<ul><li>$\dot x = \sigma(y - x)$: the rolling speed $x$ catches up with the temperature difference $y$; a larger $\sigma$ means it catches up faster.</li>
<li>$\dot y = x(\rho - z) - y$: rolling ($x$) creates temperature differences, more strongly when heating ($\rho$) is strong; the $-y$ term means differences fade by themselves.</li>
<li>$\dot z = xy - \beta z$: rolling that carries warm fluid up ($xy$) distorts the temperature profile; the $-\beta z$ term relaxes it.</li></ul>
<p>Only two terms are nonlinear: $xz$ (inside $x(\rho - z)$) and $xy$. Everything else is simple and linear. Yet these three equations never settle and never repeat.</p>

<h3>Evaluating the equations at a point</h3>
<p>At the state $(x, y, z) = (1, 1, 1)$ with classic values:</p>
<table class="tbl"><tr><th>Rate</th><th>Working</th><th>Value</th></tr>
<tr><td>$\dot x$</td><td>$10(1 - 1)$</td><td>0</td></tr>
<tr><td>$\dot y$</td><td>$1 \times (28 - 1) - 1$</td><td>26</td></tr>
<tr><td>$\dot z$</td><td>$1 \times 1 - \frac83 \times 1$</td><td>−1.67</td></tr></table>
<p>So at this moment $y$ grows quickly, $z$ falls slowly and $x$ is momentarily steady. A computer takes small time steps (for example $dt = 0.01$): new $y \approx 1 + 26 \times 0.01 = 1.26$, new $z \approx 1 - 0.0167 = 0.983$, and repeats millions of times. This simple scheme is Euler's method; better methods such as Runge–Kutta are used in practice.</p>

<h3>Lorenz's printout</h3>
<p>Lorenz's computer printed values with three decimals. When he restarted a run from a printed value, 0.506 instead of the stored 0.506127, the new solution matched the old one for a while and then went its own way. He realised that this was not a computer fault but a property of the equations: sensitive dependence on initial conditions.</p>
<p class="key">The Lorenz system is the most famous chaotic flow: three variables, two simple nonlinear terms, and a strange attractor shaped like a butterfly. Its title paper, "Deterministic Nonperiodic Flow" (1963), founded modern chaos theory.</p>
<p>Use the simulator below to watch an orbit trace the attractor.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Lorenz system: $\dot x = \sigma(y - x)$, $\dot y = x(\rho - z) - y$, $\dot z = xy - \beta z$.</li>
<li>Classic values: $\sigma = 10$, $\rho = 28$, $\beta = 8/3$.</li>
<li>It models convection; $\rho$ measures the heating.</li>
<li>Only two nonlinear terms, yet the solution never repeats.</li></ul></div>`;

LECTURES.m6l2 = R`
<h3>Where can the system rest?</h3>
<p>Set all three rates to zero:</p>
<ul><li>$\sigma(y - x) = 0$ gives $y = x$.</li>
<li>$xy - \beta z = 0$ with $y = x$ gives $z = x^2/\beta$.</li>
<li>$x(\rho - z) - y = 0$ with $y = x$ gives $x(\rho - z - 1) = 0$: so $x = 0$, or $z = \rho - 1$.</li></ul>
<p>The origin $(0, 0, 0)$ is always a fixed point: no motion, heat simply conducted upward. If $\rho &gt; 1$, then $z = \rho - 1$ and $x^2 = \beta(\rho - 1)$, giving two more fixed points:</p>
<p>$$C_\pm = \left(\pm\sqrt{\beta(\rho - 1)},\ \pm\sqrt{\beta(\rho - 1)},\ \rho - 1\right)$$</p>
<p>These are steady convection rolls turning clockwise ($C_+$) or anticlockwise ($C_-$).</p>
<table class="tbl"><tr><th>$\rho$</th><th>$\sqrt{\beta(\rho - 1)}$</th><th>$C_\pm$</th></tr>
<tr><td>10</td><td>$\sqrt{\frac83 \times 9} = \sqrt{24} = 4.90$</td><td>$(\pm 4.90, \pm 4.90, 9)$</td></tr>
<tr><td>28</td><td>$\sqrt{\frac83 \times 27} = \sqrt{72} = 8.49$</td><td>$(\pm 8.49, \pm 8.49, 27)$</td></tr></table>

<h3>What happens as heating increases</h3>
<table class="tbl"><tr><th>Range of $\rho$</th><th>Behaviour</th></tr>
<tr><td>$\rho &lt; 1$</td><td>Origin stable: heat is conducted, no motion</td></tr>
<tr><td>$\rho = 1$</td><td>Pitchfork bifurcation: $C_\pm$ are born</td></tr>
<tr><td>$1 &lt; \rho &lt; 24.74$</td><td>Steady convection at $C_+$ or $C_-$ (orbits spiral in)</td></tr>
<tr><td>$\rho &gt; 24.74$</td><td>$C_\pm$ unstable: chaos on the strange attractor</td></tr></table>
<p>At $\rho = 1$ the origin's stability changes: this is a <b>pitchfork bifurcation</b> (Module 4), with the two new branches $C_\pm$. Gentle heating produces steady rolls, like the regular cells you can sometimes see in a pan of heated oil.</p>

<h3>The threshold for chaos</h3>
<p>The rolls lose stability at a <b>subcritical Hopf bifurcation</b>:</p>
<p>$$\rho_H = \frac{\sigma(\sigma + \beta + 3)}{\sigma - \beta - 1}$$</p>
<p>With $\sigma = 10$, $\beta = 8/3$: numerator $10 \times (10 + 2.667 + 3) = 156.67$; denominator $10 - 2.667 - 1 = 6.333$. So $\rho_H \approx 24.74$.</p>
<p>"Subcritical" means no small stable oscillation appears to take over. When the rolls become unstable, the orbit has nowhere nearby to go, and it jumps onto the strange attractor. In fact, between $\rho \approx 24.06$ and 24.74 the steady rolls and the chaotic attractor both exist: which one you see depends on where you start (bistability).</p>
<p>Try $\rho = 15$ (spirals into a roll), $\rho = 24$ (long chaotic transients that may settle) and $\rho = 28$ (chaos) in the simulator.</p>
<p class="key">The road to chaos in Lorenz is: rest → steady rolls (pitchfork at $\rho = 1$) → chaos (subcritical Hopf at $\rho \approx 24.74$). The fixed points still matter in the chaotic regime: the two wings of the butterfly wrap around $C_+$ and $C_-$.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Fixed points: the origin, and $C_\pm = (\pm\sqrt{\beta(\rho-1)}, \pm\sqrt{\beta(\rho-1)}, \rho-1)$ for $\rho &gt; 1$.</li>
<li>Classic values give $C_\pm \approx (\pm 8.49, \pm 8.49, 27)$.</li>
<li>Pitchfork at $\rho = 1$; subcritical Hopf at $\rho_H \approx 24.74$.</li>
<li>Above $\rho_H$ the orbit lives on the strange attractor around $C_\pm$.</li></ul></div>`;

LECTURES.m6l3 = R`
<h3>Attractors: where orbits end up</h3>
<p>An <b>attractor</b> is a set in phase space that nearby orbits approach and then stay on. You already know two kinds:</p>
<ul><li>a <b>fixed point</b> (a damped pendulum comes to rest);</li>
<li>a <b>limit cycle</b> (a heartbeat or an oscillator circuit repeats the same loop).</li></ul>
<p>A <b>strange attractor</b> is a third kind: the motion on it is chaotic, and its shape is a fractal. The Lorenz attractor is the most famous example.</p>

<h3>The butterfly</h3>
<p>Plotted in three dimensions, the Lorenz orbit traces two "wings". It loops around one wing (circling $C_+$), then switches unpredictably to the other (circling $C_-$), then back. The number of loops before each switch looks random: for example 3, 1, 7, 2, 2, 5, … This is how chaos shows itself: the rule is fixed, but the pattern of switches never repeats.</p>

<h3>How can orbits separate yet stay bounded?</h3>
<p>Chaos needs nearby orbits to separate exponentially. But the attractor is a bounded region. How can points keep moving apart without flying away? The answer is <b>stretching and folding</b>, like a baker kneading dough:</p>
<ol><li><b>Stretch:</b> nearby points are pulled apart (this gives sensitivity).</li>
<li><b>Fold:</b> the stretched layer is folded back into the same region (this keeps it bounded).</li>
<li><b>Repeat</b> forever.</li></ol>
<p>After one fold there are 2 layers, after two folds 4, after ten folds 1,024. Repeating forever creates infinitely many thin layers: a fractal. A cut through the Lorenz attractor shows a Cantor-like set of lines (Module 9).</p>

<h3>Volumes shrink to zero</h3>
<p>The divergence of the Lorenz flow, the rate at which it expands volumes, is the sum of the "self" terms:</p>
<p>$$\nabla\cdot f = \frac{\partial \dot x}{\partial x} + \frac{\partial \dot y}{\partial y} + \frac{\partial \dot z}{\partial z} = -\sigma - 1 - \beta = -(\sigma + 1 + \beta)$$</p>
<p>With classic values, this is $-13.67$, the same everywhere. So any blob of starting points shrinks in volume as</p>
<p>$$V(t) = V(0)\,e^{-(\sigma + 1 + \beta)t}$$</p>
<table class="tbl"><tr><th>Time</th><th>Volume factor $e^{-13.67t}$</th></tr>
<tr><td>0.1</td><td>0.25</td></tr>
<tr><td>0.5</td><td>0.0011</td></tr>
<tr><td>1</td><td>$1.2 \times 10^{-6}$</td></tr></table>
<p>After one time unit, a blob keeps only about one millionth of its volume. The attractor therefore has <b>zero volume</b>, yet it is more than a surface: its dimension is about 2.06 (Module 5).</p>

<h3>Is the attractor real?</h3>
<p>For decades, nobody could prove that the butterfly seen on computer screens was a true strange attractor and not an artefact of rounding. In 1999, Warwick Tucker proved it with a computer-assisted proof, solving one of Stephen Smale's list of problems for the 21st century.</p>
<p class="key">Strange attractor = chaotic motion + fractal shape + zero volume. Stretching creates sensitivity, folding keeps the motion bounded, and repeating both creates the fractal.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Attractors: fixed points, limit cycles, and strange (chaotic, fractal) attractors.</li>
<li>The Lorenz orbit switches unpredictably between two wings around $C_\pm$.</li>
<li>Stretching and folding make orbits separate while staying bounded.</li>
<li>Divergence $-(\sigma + 1 + \beta) = -13.67$: volumes shrink by $e^{-13.67}$ per time unit.</li></ul></div>`;

LECTURES.m6l4 = R`
<h3>Two copies of the same atmosphere</h3>
<p>Run two copies of the Lorenz system from almost the same start, for example $x_0 = 1$ and $x_0 = 1.00001$ (the other variables equal). Plot $x(t)$ for both. At first the two curves overlap exactly. Around $t \approx 20$–$30$ they begin to differ, and soon after they have nothing in common: one is on the left wing while the other is on the right.</p>
<p><b>Why around 25?</b> The largest Lyapunov exponent is $\lambda_1 \approx 0.906$. The difference grows from $10^{-5}$ to the size of the attractor (about 10) in a time</p>
<p>$$t \approx \frac{1}{0.906}\ln\frac{10}{10^{-5}} = \frac{\ln 10^6}{0.906} = \frac{13.8}{0.906} \approx 15$$</p>
<p>The real separation takes a bit longer because errors grow unevenly around the attractor, but the estimate shows the right size.</p>

<h3>Ensemble forecasting</h3>
<p>Weather centres turn this problem into a tool. Instead of one forecast, they run an <b>ensemble</b>: the same model started from dozens of slightly different initial states, all consistent with the measurements. The European Centre (ECMWF) runs 51 members; PAGASA and other national services use such global ensembles too.</p>
<ul><li>If the members stay close together, the forecast is reliable.</li>
<li>If they fan out, uncertainty is high, and the forecast is given as probabilities ("60% chance of rain").</li></ul>
<p>The size of the fan is measured by the <b>spread</b>, the standard deviation of the members around their average:</p>
<p>$$s(t) = \sqrt{\frac{1}{M}\sum_{m=1}^{M}\big(x_m(t) - \bar x(t)\big)^2}$$</p>
<ul><li>$M$ is the number of members, $x_m(t)$ is member $m$'s value, and $\bar x(t)$ is the average of all members.</li></ul>
<p><b>Example.</b> Five members forecast tomorrow's temperature as 30, 31, 29, 30 and 30 °C. Average 30. Deviations 0, 1, −1, 0, 0; squares 0, 1, 1, 0, 0; mean square $2/5 = 0.4$; spread $\sqrt{0.4} \approx 0.63$ °C: a confident forecast. Five days later the members say 26, 33, 29, 35, 27: average 30, spread $\sqrt{(16 + 9 + 1 + 25 + 9)/5} = \sqrt{12} \approx 3.5$ °C: much less certain.</p>

<h3>Not all forecasts are equally hard</h3>
<p>On the Lorenz attractor, some regions stretch errors much more than others. Starting near the "middle", where the orbit decides which wing to visit next, errors explode quickly. Starting in the outer part of a wing, they may even shrink for a while. Ensembles reveal this "flow-dependent" predictability: some days the weather is predictable a week ahead, other days only two days ahead.</p>
<p class="key">Chaos turns forecasting from "what will happen" into "what might happen, and how likely". Ensembles measure their own uncertainty.</p>
<p>Switch the simulator to Ensemble to watch 20 members that start within 0.001 of each other spread over the attractor.</p>
<div class="derive"><h4>Key points</h4>
<ul><li>Two Lorenz runs $10^{-5}$ apart separate completely after about 20–30 time units.</li>
<li>Separation time $\approx \frac{1}{\lambda_1}\ln(\text{attractor size}/\text{initial error})$.</li>
<li>Ensemble forecasts run many slightly different starts; spread measures uncertainty.</li>
<li>Predictability depends on where you start on the attractor.</li></ul></div>`;
