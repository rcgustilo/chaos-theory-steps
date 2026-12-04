/* Chaos Theory Steps — plain-language summaries, worked examples and discussion questions (modules 1–6). */
var EXTRAS = {};

EXTRAS.m1l1 = {
  plain: "Chaos is behaviour that follows exact rules, never repeats, and is so sensitive to tiny differences that long-term prediction is impossible.",
  ex: [{ t: "Random, periodic or chaotic?", b: R`<table class="tbl"><tr><th>Example</th><th>Rule?</th><th>Repeats?</th><th>Tiny change in the start grows?</th><th>Verdict</th></tr>
<tr><td>Rolling a die</td><td>No (chance)</td><td>No</td><td>–</td><td>Random</td></tr>
<tr><td>A clock pendulum</td><td>Yes</td><td>Yes</td><td>No</td><td>Periodic</td></tr>
<tr><td>Logistic map, r = 4</td><td>Yes: $x \to 4x(1-x)$</td><td>No</td><td>Yes: doubles each step</td><td>Chaotic</td></tr>
<tr><td>Weather</td><td>Yes (physics)</td><td>No</td><td>Yes</td><td>Chaotic (plus some randomness)</td></tr></table>
<p>Chaos needs all three: a rule, no repetition, and sensitivity.</p>` }],
  disc: [
    { q: "If chaos follows exact rules, why can't we predict it far ahead?", a: "Because we never know the starting point exactly. Every measurement has some error, and in chaos that error grows exponentially until it swamps the prediction." },
    { q: "Name something in your daily life that might be chaotic, and say why.", a: "Traffic jams, a dripping tap, the stock market, a double pendulum toy, weather. Good answers point to a rule-based system that never repeats and is hard to forecast far ahead." }
  ]
};

EXTRAS.m1l2 = {
  plain: "A dynamical system is a state plus a rule for how the state changes, either in steps (maps) or smoothly (flows).",
  ex: [{ t: "One system, two ways of describing it", b: R`<p>A bank account with 5% yearly interest:</p>
<table class="tbl"><tr><th></th><th>Map (interest paid once a year)</th><th>Flow (interest added continuously)</th></tr>
<tr><td>Rule</td><td>$x_{n+1} = 1.05\,x_n$</td><td>$\dot x = 0.0488\,x$</td></tr>
<tr><td>Start</td><td>₱10,000</td><td>₱10,000</td></tr>
<tr><td>After 1 year</td><td>₱10,500</td><td>₱10,500 (since $e^{0.0488} \approx 1.05$)</td></tr>
<tr><td>After 10 years</td><td>$10{,}000 \times 1.05^{10} \approx ₱16{,}289$</td><td>Same</td></tr></table>
<p>Both describe the same growth; the map jumps once a year, the flow changes every instant.</p>` }],
  disc: [
    { q: "Is a yearly population census better described as a map or a flow?", a: "A map: we see the state once per year, and many animals breed in yearly seasons. A flow suits populations that change continuously, like bacteria." },
    { q: "Why does chaos theory use both maps and flows?", a: "Maps are simpler and already show chaos in one dimension; flows describe most physical systems. A Poincaré section (Module 7) turns a flow into a map, linking the two." }
  ]
};

EXTRAS.m1l3 = {
  plain: "Phase space is a map of all possible states; as time passes, the system traces a path through it.",
  ex: [{ t: "A swinging pendulum in phase space", b: R`<p>The state of a pendulum is (angle θ, angular speed ω).</p>
<table class="tbl"><tr><th>Moment</th><th>θ</th><th>ω</th><th>Point in phase space</th></tr>
<tr><td>Released at 30° to the right</td><td>+30°</td><td>0</td><td>Far right, middle height</td></tr>
<tr><td>Passing the bottom, moving left</td><td>0°</td><td>Largest, negative</td><td>Centre, bottom</td></tr>
<tr><td>At 30° to the left</td><td>−30°</td><td>0</td><td>Far left, middle</td></tr>
<tr><td>Passing the bottom, moving right</td><td>0°</td><td>Largest, positive</td><td>Centre, top</td></tr></table>
<p>The four points join into a closed loop: periodic motion is a loop in phase space. With friction the loop becomes a spiral into the centre.</p>` }],
  disc: [
    { q: "Why can't two trajectories of a flow cross in phase space?", a: "Each point is a complete state, and the rule gives only one future from each state. If two paths crossed, the crossing point would have two different futures." },
    { q: "What would a chaotic system look like in phase space?", a: "A path that never closes into a loop and never settles at a point, but stays in a bounded region, weaving back and forth: a strange attractor." }
  ]
};

EXTRAS.m1l4 = {
  plain: "Chaos was discovered step by step over a century, from Poincaré's planets to Lorenz's weather model and May's populations.",
  ex: [{ t: "Lorenz's rounding error", b: R`<p>In 1961, Edward Lorenz restarted a weather simulation halfway through by typing a number from a printout.</p>
<table class="tbl"><tr><th></th><th>Value</th></tr>
<tr><td>Number stored in the computer</td><td>0.506127</td></tr>
<tr><td>Number on the printout (typed back in)</td><td>0.506</td></tr>
<tr><td>Difference</td><td>0.000127, about 0.025%</td></tr></table>
<p>After about two simulated months, the new run had nothing in common with the original. A difference smaller than any weather instrument could measure had completely changed the forecast. That was the moment the “butterfly effect” was born.</p>` }],
  disc: [
    { q: "Why did computers matter so much for the discovery of chaos?", a: "Chaotic systems cannot be solved with formulas; you must iterate them many times. Computers made it possible to see the long-run behaviour and the sensitivity." },
    { q: "Which discovery in the history table surprises you most, and why?", a: "Any reasoned answer works: for example May's finding that a one-line population model can be chaotic, or Feigenbaum's discovery that the same constant appears in very different systems." }
  ]
};

EXTRAS.m2l1 = {
  plain: "A fixed point is a state the rule leaves unchanged; on a graph it is where the curve crosses the diagonal.",
  ex: [{ t: "Fixed points of the logistic map at r = 2.5", b: R`<p>Solve $x = 2.5x(1 - x)$. Either $x = 0$, or divide by $x$: $1 = 2.5(1 - x)$, so $x = 1 - 1/2.5 = 0.6$.</p>
<table class="tbl"><tr><th>Candidate</th><th>Check: $2.5x(1-x)$</th><th>Fixed?</th></tr>
<tr><td>0</td><td>0</td><td>Yes</td></tr>
<tr><td>0.6</td><td>2.5 × 0.6 × 0.4 = 0.6</td><td>Yes</td></tr>
<tr><td>0.5</td><td>2.5 × 0.5 × 0.5 = 0.625</td><td>No</td></tr></table>` }],
  disc: [
    { q: "A population model has a fixed point at 0. What does it mean in real life?", a: "Extinction: if there are no animals, there will be none next year either. Whether small populations die out or grow depends on whether that fixed point is stable." },
    { q: "Can a fixed point exist but never be reached?", a: "Yes, if it is unstable: any tiny deviation grows, so the system moves away from it. A pencil balanced on its tip is a fixed point that you will never see in practice." }
  ]
};

EXTRAS.m2l2 = {
  plain: "A fixed point is stable if small nudges die out; for maps this happens when the slope there is between −1 and 1.",
  ex: [{ t: "Which fixed points are stable at r = 2.5?", b: R`<p>The slope is $f'(x) = r(1 - 2x) = 2.5(1 - 2x)$.</p>
<table class="tbl"><tr><th>Fixed point</th><th>Slope</th><th>|slope| &lt; 1?</th><th>What happens to an error of 0.01</th></tr>
<tr><td>0</td><td>2.5</td><td>No</td><td>0.025, 0.0625, … grows: unstable</td></tr>
<tr><td>0.6</td><td>2.5 × (−0.2) = −0.5</td><td>Yes</td><td>−0.005, 0.0025, … shrinks, flipping sign: stable</td></tr></table>
<p>So a small population grows away from extinction and settles at 60% of capacity.</p>` }],
  disc: [
    { q: "What does a negative slope at a stable fixed point look like in a time series?", a: "The values overshoot: above, below, above, below, getting closer each time, like a damped zigzag." },
    { q: "Why is the boundary at slope −1 (and +1) so important?", a: "At those values, small errors stop shrinking. Crossing them is exactly where the behaviour changes: a bifurcation." }
  ]
};

EXTRAS.m2l3 = {
  plain: "A cobweb diagram shows iteration on the graph: go up to the curve, across to the diagonal, and repeat.",
  ex: [{ t: "Cobweb by hand at r = 2.8", b: R`<table class="tbl"><tr><th>Step</th><th>Go up to the curve: $f(x)$</th><th>Go across to the diagonal: new x</th></tr>
<tr><td>Start</td><td>x = 0.2</td><td></td></tr>
<tr><td>1</td><td>2.8 × 0.2 × 0.8 = 0.448</td><td>0.448</td></tr>
<tr><td>2</td><td>2.8 × 0.448 × 0.552 = 0.692</td><td>0.692</td></tr>
<tr><td>3</td><td>0.596</td><td>0.596</td></tr>
<tr><td>4</td><td>0.674</td><td>0.674</td></tr></table>
<p>The steps alternate above and below 0.643 and close in on it: a cobweb spiralling into the fixed point, because the slope there is −0.8.</p>` }],
  disc: [
    { q: "How can you tell from a cobweb whether a fixed point is stable?", a: "If the cobweb spirals or staircases toward the crossing point, it is stable; if it moves away, unstable. A square that repeats means a 2-cycle." },
    { q: "Why is the diagonal line needed?", a: "It turns the output of one step into the input of the next: moving across to y = x copies the value f(x) onto the horizontal axis." }
  ]
};

EXTRAS.m2l4 = {
  plain: "For flows, a fixed point is stable when the rate of change pushes nearby states back toward it.",
  ex: [{ t: "A cup of coffee cooling", b: R`<p>Newton's cooling law: $\dot T = -0.1\,(T - 25)$, with temperature T in °C and time in minutes; the room is 25 °C.</p>
<table class="tbl"><tr><th>Question</th><th>Working</th><th>Answer</th></tr>
<tr><td>Fixed point</td><td>$-0.1(T - 25) = 0$</td><td>T* = 25 °C</td></tr>
<tr><td>Slope of the rate</td><td>$f'(T) = -0.1$</td><td>Negative → stable</td></tr>
<tr><td>Coffee at 85 °C after 10 min</td><td>$25 + 60e^{-1}$</td><td>about 47 °C</td></tr></table>` }],
  disc: [
    { q: "What would a positive slope at the fixed point mean for the coffee?", a: "Any small difference from room temperature would grow: hot coffee getting hotter. That is unphysical here, which is why the law has a negative slope." },
    { q: "Why do 2-D flows need two numbers (trace and determinant) to judge stability?", a: "There are two directions in which a small push can grow or shrink. The trace and determinant summarize both eigenvalues: both must point inward." }
  ]
};

EXTRAS.m3l1 = {
  plain: "The logistic map models a population with limited food: growth when small, crowding when large.",
  ex: [{ t: "A rabbit population with r = 2.5", b: R`<p>Population as a share of the maximum the island can hold, starting at 20%:</p>
<table class="tbl"><tr><th>Year</th><th>Working</th><th>Population</th></tr>
<tr><td>0</td><td></td><td>0.20</td></tr>
<tr><td>1</td><td>2.5 × 0.2 × 0.8</td><td>0.40</td></tr>
<tr><td>2</td><td>2.5 × 0.4 × 0.6</td><td>0.60</td></tr>
<tr><td>3</td><td>2.5 × 0.6 × 0.4</td><td>0.60</td></tr></table>
<p>The population settles at 60% of capacity. The factor $r x$ is breeding; $(1 - x)$ shrinks it as food runs short.</p>` }],
  disc: [
    { q: "What does r represent biologically, and why can it not exceed 4 in this model?", a: "r is the breeding rate when food is plentiful. Above 4, the map can send x above 1, then below 0: a negative population, which makes no sense." },
    { q: "Why was Robert May's message important for scientists in many fields?", a: "It showed that complicated, even chaotic, behaviour can come from a very simple rule, so erratic data do not necessarily mean a complicated system or outside noise." }
  ]
};

EXTRAS.m3l2 = {
  plain: "As r increases, the logistic map goes from extinction to a steady state, then to cycles of 2, 4, 8, … and finally to chaos.",
  ex: [{ t: "What happens at each r (start 0.2, after a long run)", b: R`<table class="tbl"><tr><th>r</th><th>Long-run values</th><th>Behaviour</th></tr>
<tr><td>0.8</td><td>0</td><td>Extinction</td></tr>
<tr><td>2.8</td><td>0.643</td><td>Steady state</td></tr>
<tr><td>3.2</td><td>0.513, 0.799</td><td>Period 2</td></tr>
<tr><td>3.5</td><td>0.383, 0.827, 0.501, 0.875</td><td>Period 4</td></tr>
<tr><td>3.83</td><td>0.156, 0.505, 0.957</td><td>Period 3 window</td></tr>
<tr><td>3.9</td><td>Never repeats</td><td>Chaos</td></tr></table>` }],
  disc: [
    { q: "Why is the period-3 window surprising?", a: "It appears inside the chaotic range: a tiny change of r turns chaos back into a simple 3-cycle. Order and chaos are interwoven." },
    { q: "If you observed a population alternating high and low each year, what r range would you suspect?", a: "Between about 3 and 3.45, where the logistic map has a stable 2-cycle." }
  ]
};

EXTRAS.m3l3 = {
  plain: "At r = 3 the steady state becomes unstable and the population starts alternating between two values.",
  ex: [{ t: "Checking the 2-cycle at r = 3.2", b: R`<p>The formula gives $p, q = \frac{4.2 \pm \sqrt{0.2 \times 4.2}}{6.4} = \frac{4.2 \pm 0.917}{6.4}$.</p>
<table class="tbl"><tr><th>Check</th><th>Working</th><th>Result</th></tr>
<tr><td>p</td><td>5.117 / 6.4</td><td>0.7995</td></tr>
<tr><td>q</td><td>3.283 / 6.4</td><td>0.5130</td></tr>
<tr><td>f(p)</td><td>3.2 × 0.7995 × 0.2005</td><td>0.5130 = q ✓</td></tr>
<tr><td>Stability</td><td>slopes −1.92 and −0.08; product ≈ 0.16</td><td>|0.16| &lt; 1: stable ✓</td></tr></table>` }],
  disc: [
    { q: "Why is the stability of a cycle judged by the product of the slopes?", a: "An error passes through each point of the cycle in turn, being multiplied by the slope at each. After one full cycle it has been multiplied by the product." },
    { q: "What would a 2-cycle look like in real data?", a: "A see-saw: high year, low year, high year. Some insect populations and fisheries show such alternation." }
  ]
};

EXTRAS.m3l4 = {
  plain: "At r = 4 the logistic map is fully chaotic, and a clever change of variables shows it is just doubling an angle.",
  ex: [{ t: "Following the angle-doubling trick", b: R`<p>Start at $x_0 = 0.6545$, which corresponds to $\theta_0 = 0.3$ because $\sin^2(0.3\pi) \approx 0.6545$.</p>
<table class="tbl"><tr><th>n</th><th>θ (doubled, keep the fraction)</th><th>$\sin^2(\pi\theta)$</th><th>Logistic map directly</th></tr>
<tr><td>0</td><td>0.3</td><td>0.6545</td><td>0.6545</td></tr>
<tr><td>1</td><td>0.6</td><td>0.9045</td><td>4 × 0.6545 × 0.3455 = 0.9045 ✓</td></tr>
<tr><td>2</td><td>0.2</td><td>0.3455</td><td>0.3455 ✓</td></tr>
<tr><td>3</td><td>0.4</td><td>0.9045</td><td>0.9045 ✓</td></tr></table>
<p>Doubling an angle doubles any error in it, which is why the Lyapunov exponent at r = 4 is exactly ln 2.</p>` }],
  disc: [
    { q: "If we have an exact formula at r = 4, why is the system still unpredictable?", a: "The formula contains 2ⁿ times the starting angle: each step uses one more binary digit of the start. Predicting far ahead needs impossibly many digits of the initial value." },
    { q: "Why is the doubling map a good picture of chaos in general?", a: "It shows stretching (doubling) and folding (keeping only the fraction) in the simplest possible form. All chaotic systems stretch and fold." }
  ]
};

EXTRAS.m4l1 = {
  plain: "A bifurcation is a sudden change in behaviour when a setting passes a critical value: fixed points appear, disappear or swap stability.",
  ex: [{ t: "A saddle-node bifurcation: $\dot x = r + x^2$", b: R`<table class="tbl"><tr><th>r</th><th>Fixed points (solve $r + x^2 = 0$)</th><th>Stability (slope $2x$)</th></tr>
<tr><td>−4</td><td>x = −2 and x = +2</td><td>−2 stable (slope −4); +2 unstable (slope +4)</td></tr>
<tr><td>−1</td><td>x = −1 and x = +1</td><td>Same pattern, closer together</td></tr>
<tr><td>0</td><td>x = 0 only</td><td>Half-stable: the two have merged</td></tr>
<tr><td>+1</td><td>None</td><td>x keeps increasing</td></tr></table>
<p>As r rises past 0, the resting state vanishes and the system suddenly starts to run away: a tipping point.</p>` }],
  disc: [
    { q: "Give a real example of a tipping point that behaves like a saddle-node bifurcation.", a: "A lake suddenly turning murky as fertilizer runoff increases, a bridge buckling under load, a market crash when confidence passes a threshold." },
    { q: "Why are bifurcations important for engineers?", a: "They mark where a design stops working as intended: a stable controller starts oscillating, a structure buckles. Knowing where they are gives safety margins." }
  ]
};

EXTRAS.m4l2 = {
  plain: "A bifurcation diagram shows, for every setting, where the system ends up; it is a map of all behaviours at once.",
  ex: [{ t: "Reading the logistic bifurcation diagram", b: R`<table class="tbl"><tr><th>Region of r</th><th>Picture</th><th>Meaning</th></tr>
<tr><td>1 to 3</td><td>One curve rising</td><td>Steady state 1 − 1/r</td></tr>
<tr><td>3 to 3.449</td><td>Two curves</td><td>Period 2</td></tr>
<tr><td>3.449 to 3.544</td><td>Four curves</td><td>Period 4</td></tr>
<tr><td>3.57 to 4</td><td>Grey smear with white gaps</td><td>Chaos with periodic windows</td></tr>
<tr><td>Around 3.83</td><td>Three thin curves in a clear gap</td><td>Period-3 window</td></tr></table>` }],
  disc: [
    { q: "Why do we throw away the first few hundred steps before plotting?", a: "Those steps depend on where we started. We want to show where the system settles, not how it got there." },
    { q: "How could you make a bifurcation diagram from an experiment instead of a formula?", a: "Change the setting step by step (for example a drive voltage), wait for transients to die out at each step, and record many measured peaks or values. Plot them against the setting." }
  ]
};

EXTRAS.m4l3 = {
  plain: "The gaps between period doublings shrink by the same factor, about 4.669, in many different systems: a universal number.",
  ex: [{ t: "Computing Feigenbaum's ratio from the logistic map", b: R`<table class="tbl"><tr><th>Doubling to period</th><th>r where it happens</th><th>Gap to the next</th><th>Ratio of gaps</th></tr>
<tr><td>2</td><td>3.000000</td><td>0.449490</td><td></td></tr>
<tr><td>4</td><td>3.449490</td><td>0.094600</td><td>0.449490 / 0.094600 ≈ 4.75</td></tr>
<tr><td>8</td><td>3.544090</td><td>0.020317</td><td>4.66</td></tr>
<tr><td>16</td><td>3.564407</td><td>0.004352</td><td>4.67</td></tr>
<tr><td>32</td><td>3.568759</td><td></td><td></td></tr></table>
<p>The ratios settle near 4.669. Experiments with dripping taps, electronic circuits and heated fluids give the same number.</p>` }],
  disc: [
    { q: "Why is it remarkable that the same constant appears in fluids and circuits?", a: "It means the details of the system do not matter: any system with a smooth one-hump return map follows the same route to chaos. This is called universality." },
    { q: "How could you use δ to predict where chaos starts from the first few doublings?", a: "Each new gap is about 1/4.669 of the last, so the remaining gaps form a geometric series. Adding it up from the first two or three doublings estimates where they pile up." }
  ]
};

EXTRAS.m4l4 = {
  plain: "Systems reach chaos along a few standard routes, and each route leaves recognizable fingerprints in data.",
  ex: [{ t: "Matching observations to routes", b: R`<table class="tbl"><tr><th>What you observe as a setting is turned up</th><th>Likely route</th></tr>
<tr><td>Period 1, then 2, 4, 8, … then irregular</td><td>Period doubling</td></tr>
<tr><td>Regular stretches interrupted by short random-looking bursts, bursts more frequent as you go</td><td>Intermittency</td></tr>
<tr><td>One frequency, then a second unrelated one, then broadband noise</td><td>Quasi-periodicity (Ruelle–Takens)</td></tr></table>
<p>Just below the period-3 window (r slightly under 3.8284), the logistic map shows intermittency: long near-periodic stretches broken by bursts.</p>` }],
  disc: [
    { q: "Why is it useful to know which route a system follows?", a: "It tells you what to expect as conditions change, and gives early-warning signs: for example growing burst frequency before intermittent chaos." },
    { q: "Which route would you expect in a dripping tap as the flow increases?", a: "Experiments show period doubling: drips at even intervals, then alternating long-short intervals, then irregular drips." }
  ]
};

EXTRAS.m5l1 = {
  plain: "In chaos, a difference of one in a million grows step by step until the two futures have nothing in common.",
  ex: [{ t: "Two orbits at r = 4", b: R`<table class="tbl"><tr><th>Step</th><th>Start 0.300000</th><th>Start 0.300001</th><th>Gap</th></tr>
<tr><td>5</td><td>0.0879</td><td>0.0879</td><td>0.00002</td></tr>
<tr><td>10</td><td>0.0434</td><td>0.0430</td><td>0.0005</td></tr>
<tr><td>15</td><td>0.1770</td><td>0.1505</td><td>0.03</td></tr>
<tr><td>18</td><td>0.1061</td><td>0.0021</td><td>0.10</td></tr></table>
<p>After 18 steps the gap passes 0.1. Doubling each step, $10^{-6} \times 2^{18} \approx 0.26$, roughly as expected.</p>` }],
  disc: [
    { q: "Why is it called the “butterfly effect”?", a: "Lorenz asked whether a butterfly flapping its wings in Brazil could set off a tornado in Texas. A tiny disturbance can change the large-scale future of a chaotic system." },
    { q: "Does the butterfly effect mean small actions always have huge effects?", a: "No. It means tiny differences can change the details of a chaotic system's future unpredictably. Averages and statistics (like climate) can still be stable and predictable." }
  ]
};

EXTRAS.m5l2 = {
  plain: "The Lyapunov exponent is the average rate at which small differences grow: positive means chaos, negative means settling.",
  ex: [{ t: "Lyapunov exponents along the logistic route", b: R`<table class="tbl"><tr><th>r</th><th>λ</th><th>Factor per step $e^\lambda$</th><th>Behaviour</th></tr>
<tr><td>2.8</td><td>−0.22</td><td>0.80</td><td>Steady state</td></tr>
<tr><td>3.2</td><td>−0.92</td><td>0.40</td><td>2-cycle</td></tr>
<tr><td>3.83</td><td>−0.37</td><td>0.69</td><td>3-cycle window</td></tr>
<tr><td>3.9</td><td>+0.50</td><td>1.65</td><td>Chaos</td></tr>
<tr><td>4.0</td><td>+0.69</td><td>2.00</td><td>Strongest chaos</td></tr></table>` }],
  disc: [
    { q: "What does λ = 0 indicate?", a: "Small differences neither grow nor shrink on average: typical exactly at a bifurcation point or for quasi-periodic motion." },
    { q: "Why must λ be averaged over a long orbit?", a: "Because the stretching varies from point to point. Some steps shrink errors and some grow them; only the average reveals the overall trend." }
  ]
};

EXTRAS.m5l3 = {
  plain: "The prediction horizon is how long a forecast stays useful; better measurements extend it only slowly.",
  ex: [{ t: "Forecasting the Lorenz system", b: R`<p>λ ≈ 0.906 per time unit. We can tolerate an error of 1.</p>
<table class="tbl"><tr><th>Initial error</th><th>Horizon $\frac{1}{0.906}\ln\frac{1}{\delta_0}$</th></tr>
<tr><td>0.1</td><td>2.5 time units</td></tr>
<tr><td>0.001</td><td>7.6</td></tr>
<tr><td>0.00001</td><td>12.7</td></tr></table>
<p>A thousand times better measurement gives only about 5 more time units. The error doubling time is $\ln 2 / 0.906 \approx 0.77$ time units.</p>` }],
  disc: [
    { q: "Why do weather forecasts rarely go beyond about two weeks?", a: "The atmosphere is chaotic, with errors doubling every day or two. Even very accurate measurements leave errors that grow too large within a couple of weeks." },
    { q: "How can forecasters still give useful long-range information?", a: "By predicting probabilities and averages using ensembles of forecasts, rather than a single exact prediction (see Module 6)." }
  ]
};

EXTRAS.m5l4 = {
  plain: "In several dimensions there is one Lyapunov exponent per direction; chaos needs at least one positive, and friction makes their sum negative.",
  ex: [{ t: "Reading the Lorenz spectrum", b: R`<table class="tbl"><tr><th>Exponent</th><th>Value</th><th>Meaning</th></tr>
<tr><td>λ₁</td><td>+0.906</td><td>Stretching along the attractor: chaos</td></tr>
<tr><td>λ₂</td><td>0</td><td>Along the flow direction</td></tr>
<tr><td>λ₃</td><td>−14.57</td><td>Strong squeezing onto the attractor</td></tr>
<tr><td>Sum</td><td>−13.67</td><td>Equals −(σ + 1 + β): volumes shrink</td></tr>
<tr><td>Kaplan–Yorke dimension</td><td>2 + 0.906/14.57 ≈ 2.06</td><td>Slightly more than a surface</td></tr></table>` }],
  disc: [
    { q: "Why does every flow have one Lyapunov exponent equal to 0?", a: "Two points on the same trajectory, one slightly ahead, stay the same distance apart on average: they follow the same path, just shifted in time." },
    { q: "What does a dimension of 2.06 mean for the Lorenz attractor?", a: "It is a little more than a flat sheet: a surface folded infinitely many times, with fractal layers." }
  ]
};

EXTRAS.m6l1 = {
  plain: "Lorenz's three equations describe a heated fluid that rolls; for some settings the rolling flips direction unpredictably.",
  ex: [{ t: "Evaluating the Lorenz equations at one point", b: R`<p>With σ = 10, ρ = 28, β = 8/3, at the state (x, y, z) = (1, 1, 1):</p>
<table class="tbl"><tr><th>Equation</th><th>Working</th><th>Rate</th></tr>
<tr><td>$\dot x = \sigma(y - x)$</td><td>10 × (1 − 1)</td><td>0</td></tr>
<tr><td>$\dot y = x(\rho - z) - y$</td><td>1 × (28 − 1) − 1</td><td>26</td></tr>
<tr><td>$\dot z = xy - \beta z$</td><td>1 × 1 − 8/3</td><td>−1.67</td></tr></table>
<p>So from (1, 1, 1) the state moves mainly in the +y direction: y increases fast, which then drives x up, and the orbit starts its first loop around one wing.</p>` }],
  disc: [
    { q: "What do x, y and z represent physically?", a: "x is the speed of the convection roll (its sign is the direction of rotation), y the temperature difference between rising and falling fluid, and z how far the vertical temperature profile is from straight-line." },
    { q: "Why did such a simplified model matter so much?", a: "It showed that even a drastically simplified weather model is unpredictable in the long run, so the real atmosphere must be at least as hard to forecast." }
  ]
};

EXTRAS.m6l2 = {
  plain: "The Lorenz system has steady rolls for gentle heating; above about ρ = 24.74 they become unstable and chaos can take over.",
  ex: [{ t: "Fixed points for two heating levels", b: R`<table class="tbl"><tr><th>ρ</th><th>$\sqrt{\beta(\rho - 1)}$</th><th>Steady rolls C±</th><th>Behaviour</th></tr>
<tr><td>15</td><td>$\sqrt{8/3 \times 14} \approx 6.11$</td><td>(±6.11, ±6.11, 14)</td><td>Settles to a steady roll</td></tr>
<tr><td>28</td><td>$\sqrt{8/3 \times 27} \approx 8.49$</td><td>(±8.49, ±8.49, 27)</td><td>Rolls unstable: chaos (above 24.74)</td></tr></table>` }],
  disc: [
    { q: "Why does increasing the heating (ρ) eventually destabilize steady convection?", a: "Stronger heating makes the rolls spin faster and overshoot. Past the Hopf threshold, small oscillations around each roll grow instead of dying out." },
    { q: "Between ρ ≈ 24.06 and 24.74 both chaos and steady rolls can exist. What does that mean in practice?", a: "The outcome depends on where you start: some initial states settle to a roll, others wander chaotically. Such multistability makes behaviour depend on history." }
  ]
};

EXTRAS.m6l3 = {
  plain: "A strange attractor is where chaotic orbits end up: it attracts nearby states, but on it motion never repeats, and it has fractal layers.",
  ex: [{ t: "How fast the Lorenz flow squeezes volumes", b: R`<p>The divergence is $-(\sigma + 1 + \beta) = -(10 + 1 + 2.667) = -13.67$, so a small blob of starting states shrinks in volume by $e^{-13.67 t}$.</p>
<table class="tbl"><tr><th>Time</th><th>Volume left (fraction)</th></tr>
<tr><td>0.1</td><td>$e^{-1.37} \approx 0.25$</td></tr>
<tr><td>0.5</td><td>$e^{-6.8} \approx 0.001$</td></tr>
<tr><td>1</td><td>$e^{-13.7} \approx 0.000001$</td></tr></table>
<p>The blob's volume vanishes, yet it keeps stretching in one direction: it becomes an ever-thinner sheet folded onto the attractor.</p>` }],
  disc: [
    { q: "How can an attractor have zero volume but be infinitely long?", a: "Stretching and folding make orbits trace thinner and thinner layers, like puff pastry: the total volume goes to zero while the surface keeps folding." },
    { q: "Why is it called “strange”?", a: "Ordinary attractors are points or loops. This one is a fractal set on which motion is chaotic." }
  ]
};

EXTRAS.m6l4 = {
  plain: "Two forecasts from almost the same start agree at first and then drift apart; running many forecasts (an ensemble) tells you how reliable a forecast is.",
  ex: [{ t: "Twin forecasts and ensembles", b: R`<p>Two Lorenz runs starting at x₀ = 1 and x₀ = 1.00001 (the app's simulator) stay within 1 unit of each other until about t ≈ 24, then become unrelated.</p>
<table class="tbl"><tr><th>Ensemble spread</th><th>What a forecaster says</th></tr>
<tr><td>Small: all members close</td><td>“High confidence: rain on Tuesday”</td></tr>
<tr><td>Growing</td><td>“Rain likely, timing uncertain”</td></tr>
<tr><td>Large: members everywhere</td><td>“Only climate averages are useful now”</td></tr></table>
<p>How long the members stay together depends on where on the attractor they start: some regions are much more predictable than others.</p>` }],
  disc: [
    { q: "Why do weather services run 20 to 50 forecasts instead of one?", a: "To measure uncertainty. If the forecasts agree, confidence is high; if they spread out, the forecast is unreliable, and probabilities are more honest than a single answer." },
    { q: "Where else could ensemble forecasting help?", a: "Hurricane tracks, epidemic projections, energy demand, financial risk. Any forecast of a sensitive system benefits from showing a range." }
  ]
};
