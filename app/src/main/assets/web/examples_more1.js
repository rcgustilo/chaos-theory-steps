/* Chaos Theory Steps — second worked example for every lesson, part 1 (Modules 1–5). */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EX2.m1l1 = { t: "A deterministic rule that looks random", b: R`<p>Use the rule $x_{n+1} = 4x_n(1 - x_n)$ to make "coin flips": write H if $x_n &gt; 0.5$, T otherwise. From $x_0 = 0.1$:</p>
<table class="tbl"><tr><th>$n$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr>
<tr><td>$x_n$</td><td>0.36</td><td>0.922</td><td>0.289</td><td>0.822</td><td>0.585</td><td>0.971</td><td>0.113</td><td>0.402</td></tr>
<tr><td>Flip</td><td>T</td><td>H</td><td>T</td><td>H</td><td>H</td><td>H</td><td>T</td><td>T</td></tr></table>
<p>The sequence TH THHH TT looks like coin tossing, and in a long run there are about as many H as T. Yet anyone who knows the rule and the start can reproduce it exactly. That is the difference between chaos (determinism that looks random) and true randomness.</p>` };

EX2.m1l2 = { t: "Turning a recipe into a map", b: R`<p>A tank holds 100 L of water with 2 kg of salt. Every minute, 10 L of the mixture is drained and replaced with 10 L of fresh water. Let $s_n$ be the salt after $n$ minutes.</p>
<p>Each minute keeps 90% of the salt: $s_{n+1} = 0.9\,s_n$. This is a map with fixed point $s^* = 0$.</p>
<table class="tbl"><tr><th>$n$</th><th>0</th><th>1</th><th>2</th><th>5</th><th>10</th><th>22</th></tr>
<tr><td>$s_n$ (kg)</td><td>2</td><td>1.8</td><td>1.62</td><td>1.18</td><td>0.70</td><td>0.20</td></tr></table>
<p>If the water flowed continuously at 10 L/min instead, the flow version would be $\dot s = -0.1\,s$, with solution $s(t) = 2e^{-0.1t}$: after 10 minutes, $2e^{-1} = 0.74$ kg, slightly more than the map's 0.70 kg. Same physics, two descriptions.</p>` };

EX2.m1l3 = { t: "A damped pendulum spirals in", b: R`<p>Add friction to the pendulum: $\dot\theta = \omega$, $\dot\omega = -\sin\theta - 0.5\,\omega$ (with $g/L = 1$). Release from $\theta = 1$ rad, $\omega = 0$.</p>
<table class="tbl"><tr><th>Time (approx.)</th><th>$\theta$</th><th>$\omega$</th><th>Where in phase space</th></tr>
<tr><td>0</td><td>1.00</td><td>0</td><td>Right side, on the axis</td></tr>
<tr><td>2.0</td><td>0</td><td>about −0.59</td><td>Below the centre</td></tr>
<tr><td>3.4</td><td>about −0.42</td><td>0</td><td>Left side, closer in</td></tr>
<tr><td>5.3</td><td>0</td><td>about +0.26</td><td>Above the centre, closer in</td></tr></table>
<p>Each half swing is smaller, so the phase-space path is a spiral winding into $(0, 0)$, the rest point. The amplitude shrinks roughly like $e^{-0.25t}$, half the friction coefficient. Without friction the path would be a closed loop.</p>` };

EX2.m1l4 = { t: "How long until Lorenz's error mattered?", b: R`<p>Lorenz's rounding error was 0.000127 in a variable of size about 0.5. Suppose errors in his model doubled every 4 simulated days. How long until the error was as large as the variable itself?</p>
<p>The error must grow by a factor $0.5/0.000127 \approx 3{,}900$. Since $2^{12} = 4{,}096$, that takes about 12 doublings: $12 \times 4 = 48$ days, roughly two months of simulated weather.</p>
<p>Had he typed six decimals (an error of $10^{-6}$), it would take $\log_2(500{,}000) \approx 19$ doublings, or 76 days. A thousand times more precision bought less than a month. This is the logarithmic law you will meet again in Module 5.</p>` };

EX2.m2l1 = { t: "Fixed points of a cubic map", b: R`<p>Find the fixed points of $f(x) = x^3$.</p>
<p>Solve $x^3 = x$: $x^3 - x = 0$, so $x(x^2 - 1) = 0$, giving $x^* = 0$, $1$ and $-1$.</p>
<table class="tbl"><tr><th>Start</th><th>Orbit</th><th>Goes to</th></tr>
<tr><td>0.5</td><td>0.125, 0.002, …</td><td>0</td></tr>
<tr><td>1.1</td><td>1.331, 2.358, 13.1, …</td><td>Infinity</td></tr>
<tr><td>−0.9</td><td>−0.729, −0.387, −0.058, …</td><td>0</td></tr></table>
<p>All three fixed points exist, but only 0 attracts nearby orbits; 1 and −1 repel. Finding fixed points is only half the job: the next lesson tests which ones are stable.</p>` };

EX2.m2l2 = { t: "Square roots by iteration: a very stable fixed point", b: R`<p>To compute $\sqrt2$, iterate Newton's rule $f(x) = \frac12\left(x + \frac{2}{x}\right)$. Its fixed point satisfies $x = \frac12(x + 2/x)$, so $x^2 = 2$: $x^* = \sqrt2 \approx 1.41421$.</p>
<p>Slope: $f'(x) = \frac12\left(1 - \frac{2}{x^2}\right)$, which is exactly 0 at $x^* = \sqrt2$. A slope of 0 means errors shrink extremely fast (they are squared each step, not just multiplied).</p>
<table class="tbl"><tr><th>$n$</th><th>$x_n$</th><th>Error</th></tr>
<tr><td>0</td><td>1</td><td>0.41</td></tr>
<tr><td>1</td><td>1.5</td><td>0.086</td></tr>
<tr><td>2</td><td>1.41667</td><td>0.0025</td></tr>
<tr><td>3</td><td>1.414216</td><td>0.000002</td></tr></table>
<p>This is why calculators can find square roots in a few steps: a fixed point with slope 0 is "superstable".</p>` };

EX2.m2l3 = { t: "A cobweb that escapes: r = 3.3", b: R`<p>At $r = 3.3$ the fixed point is $1 - 1/3.3 = 0.697$ and its slope is $2 - 3.3 = -1.3$. Start just next to it at $x_0 = 0.70$.</p>
<table class="tbl"><tr><th>Step</th><th>$x$</th><th>Distance from 0.697</th></tr>
<tr><td>0</td><td>0.700</td><td>+0.003</td></tr>
<tr><td>1</td><td>0.693</td><td>−0.004</td></tr>
<tr><td>2</td><td>0.702</td><td>+0.005</td></tr>
<tr><td>5</td><td>about 0.69</td><td>growing</td></tr>
<tr><td>30</td><td>alternates 0.479, 0.824</td><td>a box</td></tr></table>
<p>On the cobweb, the spiral winds <b>outward</b> from the crossing point and settles onto a square box: the 2-cycle 0.479 ↔ 0.824. The box's corners sit on the curve at those two values.</p>` };

EX2.m2l4 = { t: "Finding and classifying equilibria of a 2D system", b: R`<p>$\dot x = x - y$, $\dot y = x^2 - 4$. Equilibria: $x = y$ and $x^2 = 4$, so $(2, 2)$ and $(-2, -2)$.</p>
<p>Jacobian: $J = \begin{pmatrix} 1 &amp; -1 \\ 2x &amp; 0 \end{pmatrix}$.</p>
<ul><li>At $(2, 2)$: $J = \begin{pmatrix} 1 &amp; -1 \\ 4 &amp; 0 \end{pmatrix}$, $\tau = 1$, $\Delta = 4$. Since $\tau &gt; 0$ and $\tau^2 = 1 &lt; 16$: an <b>unstable spiral</b>.</li>
<li>At $(-2, -2)$: $J = \begin{pmatrix} 1 &amp; -1 \\ -4 &amp; 0 \end{pmatrix}$, $\Delta = -4 &lt; 0$: a <b>saddle</b>.</li></ul>
<p>Neither equilibrium is stable, so orbits near them move away. The trace and determinant were all we needed.</p>` };

EX2.m3l1 = { t: "Same rule, three growth rates", b: R`<p>Start each population at 0.5 and apply $x_{n+1} = r x_n(1 - x_n)$ for five years:</p>
<table class="tbl"><tr><th>Year</th><th>$r = 1.5$</th><th>$r = 3.2$</th><th>$r = 3.9$</th></tr>
<tr><td>0</td><td>0.500</td><td>0.500</td><td>0.500</td></tr>
<tr><td>1</td><td>0.375</td><td>0.800</td><td>0.975</td></tr>
<tr><td>2</td><td>0.352</td><td>0.512</td><td>0.095</td></tr>
<tr><td>3</td><td>0.342</td><td>0.800</td><td>0.335</td></tr>
<tr><td>4</td><td>0.338</td><td>0.513</td><td>0.869</td></tr>
<tr><td>5</td><td>0.335</td><td>0.799</td><td>0.443</td></tr></table>
<p>At $r = 1.5$ the population settles near $1 - 1/1.5 = 0.333$. At $r = 3.2$ it alternates between two values. At $r = 3.9$ it jumps irregularly: from 97.5% of capacity to 9.5% in one year. A modest change in the growth rate changes the whole character of the dynamics.</p>` };

EX2.m3l2 = { t: "Reading a period-4 orbit", b: R`<p>At $r = 3.5$, after the transient, the orbit cycles through four values. Check that they return: start at 0.3828.</p>
<table class="tbl"><tr><th>Step</th><th>Working</th><th>Value</th></tr>
<tr><td>1</td><td>$3.5 \times 0.3828 \times 0.6172$</td><td>0.8269</td></tr>
<tr><td>2</td><td>$3.5 \times 0.8269 \times 0.1731$</td><td>0.5009</td></tr>
<tr><td>3</td><td>$3.5 \times 0.5009 \times 0.4991$</td><td>0.8750</td></tr>
<tr><td>4</td><td>$3.5 \times 0.8750 \times 0.1250$</td><td>0.3828</td></tr></table>
<p>After four steps we are back at 0.3828: period 4. In a time-series plot, it looks like a repeating pattern of low, high, middle, high. The two "highs" (0.827 and 0.875) are close: this is a period-2 orbit that has split in two.</p>` };

EX2.m3l3 = { t: "When the 2-cycle is superstable", b: R`<p>A cycle is superstable when it passes through $x = \frac12$, where $f'(x) = 0$, so the product of slopes is 0. For the 2-cycle, set $q = \frac12$ in the formula $q = \frac{r + 1 - \sqrt{(r-3)(r+1)}}{2r}$:</p>
<p>$r + 1 - \sqrt{(r-3)(r+1)} = r$, so $\sqrt{(r-3)(r+1)} = 1$, giving $r^2 - 2r - 3 = 1$, i.e. $r^2 - 2r - 4 = 0$ and $r = 1 + \sqrt5 \approx 3.236$.</p>
<p>Check: $f(0.5) = 3.236 \times 0.25 = 0.809$ and $f(0.809) = 3.236 \times 0.809 \times 0.191 = 0.500$ ✓. At this $r$, errors near the cycle vanish extremely quickly, so the bifurcation diagram shows its sharpest two branches here.</p>` };

EX2.m3l4 = { t: "Exact long-range prediction at r = 4 (in theory)", b: R`<p>Use the exact solution $x_n = \sin^2(2^n \arcsin\sqrt{x_0})$ with $x_0 = 0.3$: $\arcsin\sqrt{0.3} = \arcsin(0.5477) = 0.5796$ rad.</p>
<ul><li>$n = 3$: $x_3 = \sin^2(8 \times 0.5796) = \sin^2(4.637) = (-0.9971)^2 = 0.9943$, matching direct iteration (0.9943).</li>
<li>$n = 50$: we need $2^{50} \times 0.5796 \approx 6.5 \times 10^{14}$ radians, reduced modulo $\pi$. To get even one correct digit of $x_{50}$, we must know $\arcsin\sqrt{x_0}$ to about 15 digits beyond the decimal point.</li></ul>
<p>The formula is exact, but using it far ahead needs impossible precision in $x_0$. Having a formula does not defeat chaos.</p>` };

EX2.m4l1 = { t: "A transcritical bifurcation in an epidemic", b: R`<p>A simple epidemic model: the infected fraction $i$ obeys $\dot i = (\beta - \gamma)\,i - \beta i^2$, where $\beta$ is the infection rate and $\gamma$ the recovery rate.</p>
<p>Equilibria: $i = 0$ and $i^* = 1 - \gamma/\beta$. Slope at 0: $\beta - \gamma$.</p>
<table class="tbl"><tr><th>$R_0 = \beta/\gamma$</th><th>Stable state</th></tr>
<tr><td>0.8</td><td>$i = 0$: the disease dies out</td></tr>
<tr><td>1</td><td>Bifurcation point</td></tr>
<tr><td>1.25</td><td>$i^* = 1 - 0.8 = 0.2$: 20% infected long-term</td></tr>
<tr><td>2</td><td>$i^* = 0.5$</td></tr></table>
<p>At $R_0 = 1$ the two equilibria cross and swap stability: a transcritical bifurcation. This is why public health aims to push the reproduction number below 1.</p>` };

EX2.m4l2 = { t: "Locating the first branchings on the diagram", b: R`<p>Predict where the logistic bifurcation diagram splits, and the heights of the branches:</p>
<table class="tbl"><tr><th>$r$</th><th>Branches</th><th>Heights</th></tr>
<tr><td>2.9</td><td>1</td><td>$1 - 1/2.9 = 0.655$</td></tr>
<tr><td>3.0</td><td>Splitting point</td><td>0.667</td></tr>
<tr><td>3.2</td><td>2</td><td>0.513 and 0.799</td></tr>
<tr><td>3.449</td><td>Splitting again</td><td>0.433 and 0.847 (each about to split)</td></tr>
<tr><td>3.5</td><td>4</td><td>0.383, 0.501, 0.827, 0.875</td></tr></table>
<p>Drawn on paper, these points trace the first "pitchforks" of the diagram. Notice the branches open faster and faster: the splitting at 3.449 comes only 0.449 after the one at 3, and the next only 0.095 later.</p>` };

EX2.m4l3 = { t: "Feigenbaum's constant in a sine map", b: R`<p>For the map $x_{n+1} = r\sin(\pi x_n)$, period doubling happens at</p>
<table class="tbl"><tr><th>Period born</th><th>$r_k$</th><th>Gap</th><th>Ratio</th></tr>
<tr><td>2</td><td>0.7198</td><td>0.1134</td><td></td></tr>
<tr><td>4</td><td>0.8332</td><td>0.0254</td><td>4.47</td></tr>
<tr><td>8</td><td>0.8586</td><td>0.0055</td><td>4.62</td></tr>
<tr><td>16</td><td>0.8641</td><td></td><td></td></tr></table>
<p>The $r$ values are completely different from the logistic map's, yet the ratios of gaps head toward the same 4.669. (Values rounded; with more doublings the ratio settles at 4.669.) That is universality.</p>` };

EX2.m4l4 = { t: "Measuring intermittency", b: R`<p>Just below the period-3 window ($r_c = 3.8284$), count how many steps the logistic orbit stays nearly periodic between bursts. Simulated averages (a step counts as laminar when it repeats the value three steps earlier to within 0.01):</p>
<table class="tbl"><tr><th>$r_c - r$</th><th>Average laminar length</th></tr>
<tr><td>0.001</td><td>about 18 steps</td></tr>
<tr><td>0.00025</td><td>about 38 steps</td></tr>
<tr><td>0.0000625</td><td>about 79 steps</td></tr></table>
<p>Each time the distance to $r_c$ is divided by 4, the laminar phases double in length: $\langle\ell\rangle \propto (r_c - r)^{-1/2}$. Plot $\log\langle\ell\rangle$ against $\log(r_c - r)$ and the slope is −0.5, a fingerprint of type-I (saddle-node) intermittency.</p>` };

EX2.m5l1 = { t: "How many extra steps does precision buy?", b: R`<p>At $r = 4$, errors double each step. Starting with error $\delta_0$, the orbits disagree by 0.1 after $n = \log_2(0.1/\delta_0)$ steps.</p>
<table class="tbl"><tr><th>Measuring instrument</th><th>$\delta_0$</th><th>Steps of agreement</th></tr>
<tr><td>Ruler</td><td>$10^{-3}$</td><td>$\log_2 100 \approx 6.6$</td></tr>
<tr><td>Good lab meter</td><td>$10^{-6}$</td><td>$\log_2 10^5 \approx 16.6$</td></tr>
<tr><td>Double-precision computer</td><td>$10^{-16}$</td><td>$\log_2 10^{15} \approx 50$</td></tr></table>
<p>Going from a ruler to the best computer, ten trillion times more precise, gains only about 43 steps. In a chaotic system, precision pays off only logarithmically.</p>` };

EX2.m5l2 = { t: "Computing λ by hand for a short orbit", b: R`<p>At $r = 3.9$, follow five steps from $x_0 = 0.5$ and average $\ln|f'(x)|$ with $f'(x) = 3.9(1 - 2x)$:</p>
<table class="tbl"><tr><th>$x_i$</th><th>$|f'(x_i)|$</th><th>$\ln|f'|$</th></tr>
<tr><td>0.500</td><td>0.00</td><td>$-\infty$ (skip: the start is special)</td></tr>
<tr><td>0.975</td><td>3.705</td><td>1.310</td></tr>
<tr><td>0.095</td><td>3.159</td><td>1.150</td></tr>
<tr><td>0.336</td><td>1.282</td><td>0.248</td></tr>
<tr><td>0.870</td><td>2.883</td><td>1.059</td></tr>
<tr><td>0.442</td><td>0.450</td><td>−0.798</td></tr></table>
<p>Average of the last five: $(1.310 + 1.150 + 0.248 + 1.059 - 0.798)/5 = 0.59$. A long run gives 0.50. Short orbits give rough estimates; the formula needs many steps to converge.</p>` };

EX2.m5l3 = { t: "Prediction horizon for a chaotic circuit", b: R`<p>A chaotic oscillator has $\lambda = 2000$ s⁻¹ (errors grow by $e$ every 0.5 ms). An analogue-to-digital converter measures its voltage with error $10^{-3}$ V, and a forecast is useful while the error stays below 0.5 V.</p>
<p>$$t_{\text{pred}} = \frac{1}{2000}\ln\frac{0.5}{0.001} = \frac{\ln 500}{2000} = \frac{6.21}{2000} \approx 3.1 \text{ ms}$$</p>
<p>Doubling time: $\ln 2/2000 = 0.35$ ms. A 16-bit converter (error about $10^{-5}$ V) would extend the horizon only to $\ln(50{,}000)/2000 \approx 5.4$ ms. In circuits, chaos limits prediction to milliseconds.</p>` };

EX2.m5l4 = { t: "Kaplan–Yorke dimension of the Rössler attractor", b: R`<p>The Rössler system ($a = b = 0.2$, $c = 5.7$) has exponents about $(0.071,\ 0,\ -5.39)$.</p>
<ul><li>Chaos: $\lambda_1 = 0.071 &gt; 0$, but small: errors grow slowly (doubling time $\ln 2/0.071 \approx 10$ time units, about one and a half loops).</li>
<li>Sum: $0.071 - 5.39 = -5.32$: strongly dissipative.</li>
<li>$k = 2$ (the first two add to 0.071 ≥ 0), so $D_{KY} = 2 + \frac{0.071}{5.39} \approx 2.013$.</li></ul>
<p>The Rössler attractor is almost a flat surface (dimension just over 2), folded once per loop, consistent with its thin band appearance.</p>` };
