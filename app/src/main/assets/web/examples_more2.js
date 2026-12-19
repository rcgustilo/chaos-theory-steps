/* Chaos Theory Steps — second worked example for every lesson, part 2 (Modules 6–16). */
var EX2 = window.EX2 || {};
window.EX2 = EX2;

EX2.m6l1 = { t: "One Euler step from a point on the attractor", b: R`<p>At $(x, y, z) = (5, 5, 20)$ with classic values:</p>
<ul><li>$\dot x = 10(5 - 5) = 0$</li>
<li>$\dot y = 5(28 - 20) - 5 = 35$</li>
<li>$\dot z = 5 \times 5 - \frac83 \times 20 = 25 - 53.3 = -28.3$</li></ul>
<p>With a time step $dt = 0.01$: new state ≈ $(5,\ 5 + 0.35,\ 20 - 0.283) = (5,\ 5.35,\ 19.72)$. The temperature difference $y$ grows, which will soon speed up the rolling $x$ (since $\dot x = 10(y - x)$ becomes positive), while the profile distortion $z$ relaxes. Repeating this thousands of times traces the butterfly. Euler's method needs small steps; the simulator uses the more accurate Runge–Kutta method.</p>` };

EX2.m6l2 = { t: "How the Prandtl number moves the threshold", b: R`<p>The chaos threshold $\rho_H = \frac{\sigma(\sigma + \beta + 3)}{\sigma - \beta - 1}$ depends on $\sigma$ (with $\beta = 8/3$):</p>
<table class="tbl"><tr><th>$\sigma$</th><th>Numerator</th><th>Denominator</th><th>$\rho_H$</th></tr>
<tr><td>10</td><td>$10 \times 15.67 = 156.7$</td><td>6.33</td><td>24.74</td></tr>
<tr><td>16</td><td>$16 \times 21.67 = 346.7$</td><td>12.33</td><td>28.1</td></tr>
<tr><td>4</td><td>$4 \times 9.67 = 38.7$</td><td>0.33</td><td>116</td></tr></table>
<p>For $\sigma \le \beta + 1 \approx 3.67$ the denominator is zero or negative and the steady rolls never lose stability this way. And at $\rho = 15$ with $\sigma = 10$: $C_\pm = (\pm\sqrt{\frac83 \times 14}, \pm 6.11, 14) = (\pm 6.11, \pm 6.11, 14)$, stable rolls.</p>` };

EX2.m6l3 = { t: "Counting loops before each switch", b: R`<p>A simulation of the Lorenz system (classic values) counts how many loops the orbit makes around one wing before jumping to the other. One run gives:</p>
<p style="text-align:center"><b>2, 1, 4, 1, 3, 7, 11, 1, 1, 3, 4, 4, 2, 3, 4, 1, …</b></p>
<p>The sequence never repeats and shows no pattern, yet it is produced by three exact equations. Lorenz himself studied a related sequence, the successive maxima $z_n$ of the $z$ variable. Plotting $z_{n+1}$ against $z_n$ gives a sharp tent-shaped curve: a one-dimensional map with slope greater than 1 everywhere, which explains the unpredictable switching.</p>` };

EX2.m6l4 = { t: "From an ensemble to a probability", b: R`<p>A 20-member Lorenz ensemble is run from starts within 0.001 of each other. At time $t = 25$, members are on these wings:</p>
<table class="tbl"><tr><th>Wing</th><th>Members</th><th>Probability</th></tr>
<tr><td>Right ($x &gt; 0$)</td><td>14</td><td>14/20 = 70%</td></tr>
<tr><td>Left ($x &lt; 0$)</td><td>6</td><td>30%</td></tr></table>
<p>Instead of "the state will be on the right wing", the forecast says "70% chance of the right wing". Weather services do the same: if 35 of 51 members predict rain over Metro Manila tomorrow, the forecast is "about 70% chance of rain". The spread of the members is itself useful information.</p>` };

EX2.m7l1 = { t: "Adjusting a pendulum clock", b: R`<p>A pendulum clock with a 1 m pendulum ($T = 2.006$ s) runs slow. How much does lengthening the pendulum by 1 mm change the timekeeping?</p>
<p>Since $T = 2\pi\sqrt{L/g}$, a small relative change in $L$ gives half that relative change in $T$: $\frac{\Delta T}{T} = \frac{\Delta L}{2L} = \frac{0.001}{2} = 0.0005$.</p>
<p>Over one day (86,400 s), the clock loses $86{,}400 \times 0.0005 = 43$ s. So clockmakers adjust the bob by fractions of a millimetre. Temperature matters too: a brass rod expands about 0.02 mm per metre per °C, enough to change the clock by about 0.8 s per day per °C.</p>` };

EX2.m7l2 = { t: "How big is the hump in the Duffing double well?", b: R`<p>With $\alpha = -1$ and $\beta = 1$, the Duffing beam's potential energy is $V(x) = \frac{\alpha}{2}x^2 + \frac{\beta}{4}x^4 = -\frac{x^2}{2} + \frac{x^4}{4}$.</p>
<ul><li>Valleys: $V'(x) = -x + x^3 = 0$ gives $x = \pm 1$, where $V = -\frac12 + \frac14 = -0.25$.</li>
<li>Hump: at $x = 0$, $V = 0$.</li></ul>
<p>The hump is 0.25 energy units high. A beam vibrating in one valley needs at least 0.25 units of energy to cross. Weak driving keeps it inside one valley (regular, small oscillations); driving strong enough to push it over the hump again and again produces chaotic hopping, and energy harvesters use exactly this to collect more power from random vibrations.</p>` };

EX2.m7l3 = { t: "Can the lower arm flip over?", b: R`<p>Equal masses and lengths, released from rest. The energy is $E = -mgL(2\cos\theta_1 + \cos\theta_2)$ at the start. For the lower arm to point straight up ($\theta_2 = 180°$) with the upper arm hanging down ($\theta_1 = 0$), the potential energy is $-mgL(2 - 1) = -mgL$, so we need $E \ge -mgL$.</p>
<table class="tbl"><tr><th>Release angles $(\theta_1, \theta_2)$</th><th>$2\cos\theta_1 + \cos\theta_2$</th><th>$E/(mgL)$</th><th>Flip possible?</th></tr>
<tr><td>(10°, 10°)</td><td>2.954</td><td>−2.95</td><td>No: regular swinging</td></tr>
<tr><td>(60°, 60°)</td><td>1.5</td><td>−1.5</td><td>No</td></tr>
<tr><td>(90°, 90°)</td><td>0</td><td>0</td><td>Yes: chaotic flips</td></tr>
<tr><td>(120°, 0°)</td><td>0</td><td>0</td><td>Yes</td></tr></table>
<p>Energy conservation sets which motions are possible; within them, the motion is chaotic.</p>` };

EX2.m7l4 = { t: "A quasi-periodic Poincaré section", b: R`<p>An oscillator $x(t) = \cos(\sqrt2\,t)$ is sampled once per drive period $2\pi$. The phase at each sample is $2\pi\sqrt2\,k$ (mod 360°):</p>
<table class="tbl"><tr><th>Sample $k$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>Phase</td><td>149°</td><td>298°</td><td>87°</td><td>236°</td><td>26°</td><td>175°</td></tr></table>
<p>Because $\sqrt2$ is irrational, the phase never repeats. Plotted on a circle (position and velocity), the dots never land twice in the same place and slowly fill the whole circle evenly: a closed curve in the section. If the frequency ratio were $\frac32$ instead, the dots would cycle through just 2 points.</p>` };

EX2.m8l1 = { t: "Is 1/4 in the Cantor set?", b: R`<p>The Cantor set contains exactly the numbers whose base-3 expansion uses only the digits 0 and 2.</p>
<p>Convert $\frac14$ to base 3: multiply by 3 repeatedly and record the whole part.</p>
<table class="tbl"><tr><th>Step</th><th>Times 3</th><th>Digit</th><th>Remainder</th></tr>
<tr><td>1</td><td>$\frac34$</td><td>0</td><td>$\frac34$</td></tr>
<tr><td>2</td><td>$\frac94 = 2\frac14$</td><td>2</td><td>$\frac14$</td></tr>
<tr><td>3</td><td>$\frac34$</td><td>0</td><td>$\frac34$</td></tr></table>
<p>So $\frac14 = 0.020202\ldots_3$, using only 0s and 2s: <b>yes</b>, it is in the Cantor set, even though it is never an endpoint of any removed interval. By contrast, $\frac12 = 0.1111\ldots_3$ contains 1s: it was removed in the first step.</p>` };

EX2.m8l2 = { t: "Dimension of the Vicsek fractal", b: R`<p>Divide a square into a 3 × 3 grid and keep only the centre and the four corners (5 squares). Repeat on each kept square.</p>
<p>$N = 5$ copies, each scaled by $s = \frac13$:</p>
<p>$$D = \frac{\log 5}{\log 3} = \frac{0.699}{0.477} \approx 1.465$$</p>
<table class="tbl"><tr><th>Step</th><th>Squares kept</th><th>Side of each</th><th>Total area</th></tr>
<tr><td>1</td><td>5</td><td>1/3</td><td>5/9 = 0.56</td></tr>
<tr><td>2</td><td>25</td><td>1/9</td><td>25/81 = 0.31</td></tr>
<tr><td>5</td><td>3,125</td><td>1/243</td><td>0.053</td></tr></table>
<p>The area shrinks to zero, but the shape is far more than a line: its dimension, 1.465, sits between the Koch curve (1.26) and the Sierpinski triangle (1.58). The Vicsek pattern is used in fractal antenna designs.</p>` };

EX2.m8l3 = { t: "Box counting the Koch curve", b: R`<p>Cover a Koch curve of width 1 with boxes of size $3^{-k}$. Each refinement step multiplies the number of segments by 4 and divides their length by 3, so the box counts are roughly:</p>
<table class="tbl"><tr><th>$\varepsilon$</th><th>$N(\varepsilon)$</th><th>$\log_3(1/\varepsilon)$</th><th>$\log_3 N$</th></tr>
<tr><td>1/3</td><td>4</td><td>1</td><td>1.262</td></tr>
<tr><td>1/9</td><td>16</td><td>2</td><td>2.524</td></tr>
<tr><td>1/27</td><td>64</td><td>3</td><td>3.786</td></tr></table>
<p>The slope is $\frac{3.786 - 1.262}{3 - 1} = 1.262 = \log 4/\log 3$. Box counting agrees with the similarity dimension, but it also works on curves that are only roughly self-similar, such as a scanned coastline.</p>` };

EX2.m8l4 = { t: "How much does better accuracy help near a fractal boundary?", b: R`<p>Suppose 20% of starting points are "uncertain" (could go to either basin) when the starting point is known to $\varepsilon = 0.01$. The uncertain fraction scales as $\varepsilon^{d - D_b}$. With $d = 2$:</p>
<table class="tbl"><tr><th>Accuracy $\varepsilon$</th><th>Smooth boundary ($D_b = 1$)</th><th>Fractal boundary ($D_b = 1.7$)</th></tr>
<tr><td>0.01</td><td>20%</td><td>20%</td></tr>
<tr><td>0.001</td><td>2%</td><td>$20\% \times 10^{-0.3} = 10\%$</td></tr>
<tr><td>0.0001</td><td>0.2%</td><td>5%</td></tr></table>
<p>With a smooth boundary, each tenfold improvement cuts the uncertainty tenfold. With the fractal boundary, a hundredfold improvement only cuts it from 20% to 5%. Near fractal boundaries, the final outcome stays uncertain even with excellent measurements.</p>` };

EX2.m9l1 = { t: "Escape times near and far from the boundary", b: R`<p>Iterate $z \mapsto z^2 + c$ from 0 and count the steps until $|z| &gt; 2$:</p>
<table class="tbl"><tr><th>$c$</th><th>Escape step</th><th>Comment</th></tr>
<tr><td>1</td><td>3 (0, 1, 2, 5)</td><td>Far outside: escapes fast</td></tr>
<tr><td>$-0.1 + 0.65i$</td><td>75</td><td>Just outside the boundary: escapes slowly</td></tr>
<tr><td>$-0.75 + 0.1i$</td><td>33</td><td>Near the "neck" between the cardioid and the disc</td></tr>
<tr><td>$-0.5 + 0.5i$</td><td>Never (in 500 steps)</td><td>Inside</td></tr></table>
<p>Points just outside the set can take very many steps to escape, so pictures need a high maximum iteration count near the boundary. That is why zoomed-in images take longer to compute.</p>` };

EX2.m9l2 = { t: "Is c = −0.75 + 0.1i in the Mandelbrot set?", b: R`<p>The point $c = -0.75$ is the junction of the main cardioid and the period-2 disc. Move up by $0.1i$ and iterate:</p>
<ul><li>$z_1 = -0.75 + 0.1i$, $|z_1| = 0.76$.</li>
<li>$z_2 = (-0.75 + 0.1i)^2 + c = (0.5625 - 0.01 - 0.15i) - 0.75 + 0.1i = -0.1975 - 0.05i$.</li>
<li>The orbit circles slowly for many steps, then $|z|$ passes 2 at step 33.</li></ul>
<p>So $-0.75 + 0.1i$ is <b>outside</b> $M$: the "neck" at $-0.75$ is very thin. The slow escape (33 steps) shows it lies close to the boundary. A curious fact: near $c = -0.75 + \varepsilon i$, the escape time is about $\pi/\varepsilon$, so $\pi$ appears in the Mandelbrot set (Boll, 1991). Here $\pi/0.1 \approx 31$, close to 33.</p>` };

EX2.m9l3 = { t: "Which starts stay bounded for c = −1?", b: R`<p>Iterate $z \mapsto z^2 - 1$ from real starting points:</p>
<table class="tbl"><tr><th>$z_0$</th><th>Orbit</th><th>Bounded?</th></tr>
<tr><td>0.5</td><td>−0.75, −0.44, −0.81, −0.35, … (heads to the 2-cycle 0, −1)</td><td>Yes</td></tr>
<tr><td>1.5</td><td>1.25, 0.56, −0.68, −0.53, … (falls inside)</td><td>Yes</td></tr>
<tr><td>1.6</td><td>1.56, 1.43, 1.05, 0.11, … (just inside)</td><td>Yes</td></tr>
<tr><td>1.62</td><td>1.62, 1.64, 1.69, 1.84, 2.39 (escapes at step 5)</td><td>No</td></tr></table>
<p>The boundary on the real axis is at $z = \frac{1 + \sqrt5}{2} \approx 1.618$, the golden ratio. It is a repelling fixed point: $z^2 - 1 = z$ there. Points just inside fall back; points just outside escape. That fixed point is part of the basilica Julia set.</p>` };

EX2.m9l4 = { t: "Placing logistic orbits in the Mandelbrot set", b: R`<p>Translate two logistic parameters into $c$ values:</p>
<ul><li>$r = 3.2$ (period 2): $c = 1.6 - 2.56 = -0.96$. Distance from −1 is 0.04, inside the period-2 disc (radius 0.25) ✓.</li>
<li>$r = 3.5$ (period 4): $c = 1.75 - 3.0625 = -1.3125$. The period-4 bulb on the real axis is centred near −1.311 ✓.</li></ul>
<p>Going the other way, $c = -1.75$ (the period-3 mini-Mandelbrot) solves $\frac r2 - \frac{r^2}{4} = -1.75$, i.e. $r^2 - 2r - 7 = 0$, so $r = 1 + \sqrt8 \approx 3.828$: exactly the start of the logistic period-3 window.</p>` };

EX2.m10l1 = { t: "The Hénon fixed points and why the attractor is not a point", b: R`<p>Fixed points satisfy $x = 1 - ax^2 + bx$ (since $y = bx$): $ax^2 + (1 - b)x - 1 = 0$, i.e. $1.4x^2 + 0.7x - 1 = 0$.</p>
<p>$$x = \frac{-0.7 \pm \sqrt{0.49 + 5.6}}{2.8} = \frac{-0.7 \pm 2.468}{2.8}: \quad x = 0.631 \text{ or } -1.131$$</p>
<table class="tbl"><tr><th>Fixed point</th><th>Eigenvalues of $J$</th><th>Type</th></tr>
<tr><td>(0.631, 0.189)</td><td>0.156 and −1.924</td><td>Saddle (one direction stretches by 1.92)</td></tr>
<tr><td>(−1.131, −0.339)</td><td>3.26 and −0.092</td><td>Saddle</td></tr></table>
<p>Both fixed points are unstable, so orbits cannot rest there. The first one sits inside the attractor; its stretching direction lies along the attractor's arcs.</p>` };

EX2.m10l2 = { t: "Reading the Rössler return map", b: R`<p>Record the successive maxima $x_1, x_2, \dots$ of $x(t)$ on the Rössler attractor ($c = 5.7$) and plot $x_{n+1}$ against $x_n$. The points lie on a single hump:</p>
<ul><li>Small maxima are followed by larger ones (the spiral grows outward).</li>
<li>The largest maxima are followed by small ones (the fold sends the orbit back to the centre).</li></ul>
<p>Since the hump's slope is steeper than 1 in size on most of the curve, small differences grow each loop, just as in the logistic map. At $c = 3.5$ the same plot shows just 2 points (period 2), and at $c = 4$ just 4. A 3D flow has been reduced to a 1D map you can analyse with the tools of Modules 2–5.</p>` };

EX2.m10l3 = { t: "Counting horseshoe strips", b: R`<p>Each application of the horseshoe keeps the parts of the square that land in its two legs. If each leg is $\frac13$ as wide as the square:</p>
<table class="tbl"><tr><th>Steps</th><th>Vertical strips that stay</th><th>Width of each</th><th>Total width</th></tr>
<tr><td>1</td><td>2</td><td>1/3</td><td>2/3</td></tr>
<tr><td>2</td><td>4</td><td>1/9</td><td>4/9</td></tr>
<tr><td>3</td><td>8</td><td>1/27</td><td>8/27 ≈ 0.30</td></tr>
<tr><td>$n$</td><td>$2^n$</td><td>$3^{-n}$</td><td>$(2/3)^n \to 0$</td></tr></table>
<p>After 3 steps, the 8 strips correspond one-to-one to the 8 possible three-letter itineraries (LLL, LLR, …, RRR). Each infinite itinerary picks out one infinitely thin line: a Cantor set of lines.</p>` };

EX2.m10l4 = { t: "What does a period-5 window guarantee?", b: R`<p>The logistic map has a period-5 window near $r = 3.739$. By Sharkovskii's ordering $3 \rhd 5 \rhd 7 \rhd \cdots$, period 5 forces every period that comes after it: 7, 9, 11, …, all $2 \times$odd, all $4 \times$odd, …, and all powers of 2. Only period 3 is not guaranteed.</p>
<p>Is period 3 present at $r = 3.739$? The period-3 window opens only at $r = 3.828$, so the map at 3.739 has no 3-cycle at all, consistent with the theorem. Above 3.828 it has both.</p>
<table class="tbl"><tr><th>Found</th><th>Guaranteed</th><th>Not guaranteed</th></tr>
<tr><td>5</td><td>everything except 3</td><td>3</td></tr>
<tr><td>12 ($4 \times 3$)</td><td>20, 28, …, 24, …, 16, 8, 4, 2, 1</td><td>odd numbers, 6, 10, …</td></tr></table>` };

EX2.m11l1 = { t: "When a return map is not enough", b: R`<p>Hénon-map data: $x_n$ = 1.000, −0.400, 1.076, −0.741, 0.554, … Plot $(x_n, x_{n+1})$: the points do <b>not</b> fall on a single curve, because $x_{n+1} = 1 - ax_n^2 + bx_{n-1}$ depends on two previous values.</p>
<p>Plot $(x_{n-1}, x_n, x_{n+1})$ in 3D instead, or equivalently $(x_n, x_{n+1})$ coloured by $x_{n-1}$: now the points lie on a thin surface. Check one: $1 - 1.4(1.076)^2 + 0.3(-0.4) = 1 - 1.621 - 0.120 = -0.741$ ✓.</p>
<p>Lesson: if a 2D return map looks like a fuzzy band, try one more delay before concluding "noise". This leads directly to delay embedding (next lesson).</p>` };

EX2.m11l2 = { t: "False nearest neighbours in action", b: R`<p>A researcher embeds a measured signal in dimensions $m = 1$ to 5 and checks, for each point, whether its nearest neighbour stays near when one more coordinate is added.</p>
<table class="tbl"><tr><th>$m$</th><th>False neighbours</th></tr>
<tr><td>1</td><td>62%</td></tr>
<tr><td>2</td><td>21%</td></tr>
<tr><td>3</td><td>1.5%</td></tr>
<tr><td>4</td><td>0.9%</td></tr>
<tr><td>5</td><td>0.8%</td></tr></table>
<p>The fraction drops sharply up to $m = 3$, then levels off at a small value (caused by measurement noise). So $m = 3$ is enough to unfold the attractor, consistent with a dimension near 2 (Lorenz-like). Pure noise would show a large fraction at every $m$.</p>` };

EX2.m11l3 = { t: "How much data do you need?", b: R`<p>Eckmann and Ruelle (1992) showed that with $N$ data points, a correlation-dimension estimate cannot exceed about $2\log_{10}N$, whatever the true dimension.</p>
<table class="tbl"><tr><th>Data points $N$</th><th>Largest dimension you can measure</th></tr>
<tr><td>100</td><td>4</td></tr>
<tr><td>1,000</td><td>6</td></tr>
<tr><td>10,000</td><td>8</td></tr></table>
<p>So if 500 daily values (almost 1.5 years) give $D_2 \approx 5$, the result is near the limit $2\log_{10}500 = 5.4$ and cannot be trusted: noise would give a similar number. Claims of low-dimensional chaos from short economic or tourism series should be checked against this limit and against surrogate data.</p>` };

EX2.m11l4 = { t: "A local linear forecast", b: R`<p>Today's delay vector is (0.62, 0.48). The three nearest past vectors and what followed them:</p>
<table class="tbl"><tr><th>Past vector</th><th>Next value</th></tr>
<tr><td>(0.60, 0.47)</td><td>0.70</td></tr>
<tr><td>(0.63, 0.50)</td><td>0.72</td></tr>
<tr><td>(0.64, 0.46)</td><td>0.75</td></tr></table>
<p>The simple average gives 0.723. A local linear fit notices that the next value rises with the first coordinate: from (0.60 → 0.70) to (0.64 → 0.75), about 1.25 per unit of the first coordinate. Today's first coordinate 0.62 is between, so it predicts about $0.70 + 1.25 \times 0.02 = 0.725$ (adjusted slightly for the second coordinate). Local linear models usually beat simple averages when neighbours are spread out.</p>` };

EX2.x1l1 = { t: "Why the Van der Pol amplitude is 2", b: R`<p>For small $\mu$, the oscillation is nearly $x = A\cos t$, $\dot x = -A\sin t$. Over one cycle, the damping term adds energy at the rate $\mu(1 - x^2)\dot x^2$. Average it over a cycle:</p>
<p>$$\langle(1 - A^2\cos^2 t)A^2\sin^2 t\rangle = A^2\Big(\frac12 - \frac{A^2}{8}\Big)$$</p>
<p>(using $\langle\sin^2 t\rangle = \frac12$ and $\langle\sin^2 t\cos^2 t\rangle = \frac18$). The amplitude stays steady when the energy added equals the energy removed, so $\frac12 - \frac{A^2}{8} = 0$, giving $A^2 = 4$ and $A = 2$.</p>
<p>If $A &lt; 2$ the average is positive and the swing grows; if $A &gt; 2$ it is negative and the swing shrinks. That is what makes the cycle attracting.</p>` };

EX2.x1l2 = { t: "When do two fireflies lock?", b: R`<p>For two Kuramoto oscillators with coupling $K$ (so each feels $\frac K2\sin$ of the difference), the phase difference $\phi = \theta_1 - \theta_2$ obeys $\dot\phi = \Delta\omega - K\sin\phi$, where $\Delta\omega$ is the difference in natural frequencies.</p>
<ul><li>Locking needs a steady $\phi$: $\sin\phi = \Delta\omega/K$, possible only if $|\Delta\omega| \le K$.</li>
<li>Two fireflies with natural flash rates differing by $\Delta\omega = 0.1$ rad/s and coupling $K = 0.15$ rad/s lock, with a steady phase lag of $\arcsin(0.1/0.15) = 41.8°$.</li>
<li>With $K = 0.08$ they cannot lock: the faster one keeps lapping the slower one.</li></ul>
<p>This is the same locking condition as the 0/1 Arnold tongue of the circle map (Module 14).</p>` };

EX2.x1l3 = { t: "Weak and strong kicks", b: R`<p>Start the standard map at $\theta_0 = 1$, $p_0 = 0.5$ and take three steps for two kick strengths (angles mod $2\pi$):</p>
<table class="tbl"><tr><th>Step</th><th>$K = 0.2$: $(\theta, p)$</th><th>$K = 2$: $(\theta, p)$</th></tr>
<tr><td>1</td><td>(1.668, 0.668)</td><td>(3.183, 2.183)</td></tr>
<tr><td>2</td><td>(2.536, 0.867)</td><td>(5.283, 2.100)</td></tr>
<tr><td>3</td><td>(3.517, 0.981)</td><td>(5.701, 0.417)</td></tr></table>
<p>With weak kicks, $p$ changes only a little each step and follows a smooth wavy curve (a KAM torus). With strong kicks, $p$ jumps by large amounts (from 2.10 to 0.42 in one step), and over many steps it wanders like a random walk. Check step 1 for $K = 2$: $p_1 = 0.5 + 2\sin 1 = 2.183$, $\theta_1 = 1 + 2.183 = 3.183$.</p>` };

EX2.x1l4 = { t: "Do two coupled sites synchronize?", b: R`<p>Two logistic sites at $r = 4$, coupled symmetrically: $x' = (1 - \varepsilon)f(x) + \varepsilon f(y)$ and $y' = (1 - \varepsilon)f(y) + \varepsilon f(x)$. The difference $d = x - y$ evolves as $d' \approx (1 - 2\varepsilon)f'\,d$.</p>
<p>On average $|f'|$ stretches by $e^{\ln 2} = 2$ per step, so synchrony is stable when $2|1 - 2\varepsilon| &lt; 1$, i.e. $0.25 &lt; \varepsilon &lt; 0.75$.</p>
<table class="tbl"><tr><th>$\varepsilon$</th><th>$2|1 - 2\varepsilon|$</th><th>Synchronize?</th></tr>
<tr><td>0.1</td><td>1.6</td><td>No: independent chaos</td></tr>
<tr><td>0.3</td><td>0.8</td><td>Yes: both follow the same chaotic orbit</td></tr>
<tr><td>0.5</td><td>0</td><td>Yes, instantly (each takes the average)</td></tr>
<tr><td>0.9</td><td>1.6</td><td>No: they swap too strongly</td></tr></table>
<p>Two chaotic units can move in perfect step while each remains chaotic: the idea behind chaotic synchronization.</p>` };

EX2.m12l1 = { t: "Where are the double-scroll's two centres?", b: R`<p>Equilibria of Chua's circuit: $\dot z = -\beta y = 0$ gives $y = 0$; $\dot y = x - y + z = 0$ gives $z = -x$; $\dot x = \alpha(y - x - h(x)) = 0$ gives $h(x) = -x$.</p>
<ul><li>Inner piece ($|x| &lt; 1$): $m_0 x = -x$ only at $x = 0$: the origin.</li>
<li>Outer piece ($x &gt; 1$): $h(x) = m_1 x + (m_0 - m_1)$, so $m_1 x + m_0 - m_1 = -x$, giving $x = \frac{m_1 - m_0}{1 + m_1} = \frac{-0.714 + 1.143}{0.286} = 1.5$.</li></ul>
<p>So the equilibria are $(0, 0, 0)$ and $(\pm 1.5, 0, \mp 1.5)$. The two outer ones are unstable spirals: the orbit spirals around one of them (one scroll), escapes, and spirals around the other.</p>` };

EX2.m12l2 = { t: "How fast does Pecora–Carroll synchronization happen?", b: R`<p>Drive a receiver copy of the Lorenz $(y, z)$ equations with the transmitter's $x(t)$. The receiver's errors $e_y, e_z$ shrink at rates given by the "conditional Lyapunov exponents", about $-1.81$ and $-1.86$ for classic values.</p>
<p>An initial error of 10 shrinks like $10e^{-1.81t}$:</p>
<table class="tbl"><tr><th>Time</th><th>Error</th></tr>
<tr><td>0</td><td>10</td></tr>
<tr><td>1</td><td>1.6</td></tr>
<tr><td>2.5</td><td>0.11</td></tr>
<tr><td>5</td><td>0.001</td></tr></table>
<p>Within about 5 time units, the receiver tracks the transmitter to 0.01%, even though both are chaotic. If instead we drove with $z$, the conditional exponents include a positive one and synchronization fails: which variable you send matters.</p>` };

EX2.m12l3 = { t: "Estimating a growth rate from data", b: R`<p>An insect population, counted as a share of the maximum, rises from 0.010 to 0.028 in one generation when it is still small. At low density, $x_{n+1} \approx r x_n$, so $r \approx 0.028/0.010 = 2.8$.</p>
<p>The logistic map then predicts a steady population at $1 - 1/2.8 = 0.643$, approached with damped oscillations (slope $2 - 2.8 = -0.8$). Field studies of many insect species (Hassell, Lawton and May, 1976) found most growth rates in the stable range; only a few laboratory or outbreak populations reached the oscillating or chaotic range. Chaos is possible in ecology but not the rule.</p>` };

EX2.m12l4 = { t: "Choose the tool: new situations", b: R`<table class="tbl"><tr><th>Situation</th><th>Tool</th><th>Module</th></tr>
<tr><td>Will this feedback controller settle?</td><td>Fixed point stability, eigenvalues</td><td>2, 8</td></tr>
<tr><td>A power converter makes noise at half its switching frequency</td><td>Period doubling, slope compensation</td><td>4, 15</td></tr>
<tr><td>How far ahead can I forecast this signal?</td><td>Lyapunov exponent, prediction horizon</td><td>5</td></tr>
<tr><td>Is this irregular data chaos or noise?</td><td>Return map, embedding, $D_2$, surrogates</td><td>12</td></tr>
<tr><td>Will these oscillators lock together?</td><td>Kuramoto, circle map, Arnold tongues</td><td>13, 14</td></tr>
<tr><td>Could this system tip suddenly?</td><td>Folds, hysteresis, early warnings</td><td>8</td></tr>
<tr><td>Forecast a chaotic process from data</td><td>Analogues, reservoir computing</td><td>12, 15</td></tr></table>
<p>The habit to build: name the type of behaviour first (stable, periodic, chaotic, bistable, synchronized), then pick the tool.</p>` };
