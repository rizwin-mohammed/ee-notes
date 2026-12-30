# Numerical methods

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $x_n$ | $n$th iterate |
| $e_n$ | error $x_n-\alpha$, with $\alpha$ the true root |
| $h$ | step size |
| $y_n$ | approximation to $y(x_n)$ |
| $k_1\dots k_4$ | Runge–Kutta slopes |
| $O(h^p)$ | error that shrinks like $h^p$ |

## The idea first

When an exact formula does not exist, replace the hard function by an easy one (a line or a parabola) over a small region, solve that, and repeat. The order of a method says how fast the error falls as the steps get finer. Load flow and transient stability are solved exactly this way.

## Roots of an equation <span class="tag">GATE</span>

**Bisection:** if $f(a)f(b)<0$ and $f$ is continuous, halve the interval and keep the half with the sign change. Always converges; after $n$ steps the interval is $(b-a)/2^n$.

**Newton–Raphson:**

:::derive The formula and its speed
1. Tangent at $x_n$: $0=f(x_n)+f'(x_n)(x_{n+1}-x_n)$
2. So $x_{n+1}=x_n-f(x_n)/f'(x_n)$
3. Expand $f(\alpha)=0$ about $x_n$ to second order
4. $0=f(x_n)-f'(x_n)e_n+\tfrac12f''e_n^2$
5. Divide by $f'$ and use step 2
6. $e_{n+1}\approx\dfrac{f''(\alpha)}{2f'(\alpha)}e_n^2$
:::

:::result
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$
Quadratic convergence near a **simple** root.
:::

:::trap Exam trigger: when Newton fails
$f'(x_n)=0$; a poor starting value (divergence or cycling); a repeated root, where convergence becomes only linear (use $x_{n+1}=x_n-mf/f'$ for multiplicity $m$).
:::

Special forms: $\sqrt N$: $x_{n+1}=\tfrac12(x_n+N/x_n)$. $1/N$: $x_{n+1}=x_n(2-Nx_n)$.

**Secant:** replace $f'$ by $\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$. **Regula falsi:** the same line, but keep a sign change. **Fixed point** $x=g(x)$: converges near a root if $\lvert g'\rvert<1$.

## Linear equations

- **Gauss elimination** costs about $n^3/3$ multiplications; pivoting avoids dividing by small numbers.
- **LU decomposition** factorises once, then solves many right-hand sides.
- **Jacobi** uses all old values; **Gauss–Seidel** uses new values at once. Both converge if the matrix is strictly diagonally dominant (sufficient, not necessary).

## Numerical integration <span class="tag">GATE</span>

Divide $[a,b]$ into $n$ strips of width $h=(b-a)/n$.

:::derive Trapezoidal rule
1. Join neighbouring points by straight lines
2. One strip: $\dfrac h2(y_i+y_{i+1})$
3. Add the strips: inner ordinates appear twice
:::

:::derive Simpson's 1/3 rule
1. Fit $y=a+bx+cx^2$ through $x=-h,0,h$
2. $\int_{-h}^{h}=2ah+\tfrac23ch^3$
3. $y_0=a$ and $y_{-h}+y_h=2a+2ch^2$
4. So the area is $\dfrac h3(y_{-h}+4y_0+y_h)$
5. Add pairs of strips
:::

:::result
$$T=\frac h2\left[y_0+y_n+2\sum y_{inner}\right],\qquad S_{1/3}=\frac h3\left[y_0+y_n+4\sum y_{odd}+2\sum y_{even}\right]$$
$$S_{3/8}=\frac{3h}8\left[y_0+y_n+3\sum y_{i\ne 3k}+2\sum y_{i=3k}\right]$$
:::

| Rule | Strips | Global error | Exact for polynomials up to |
|---|---|---|---|
| Trapezoidal | any | $-\dfrac{(b-a)h^2}{12}f''(\xi)$ | degree 1 |
| Simpson 1/3 | even | $-\dfrac{(b-a)h^4}{180}f^{(4)}(\xi)$ | degree 3 |
| Simpson 3/8 | multiple of 3 | $-\dfrac{(b-a)h^4}{80}f^{(4)}(\xi)$ | degree 3 |

**Gauss two-point:** $\int_{-1}^1f\approx f(-1/\sqrt3)+f(1/\sqrt3)$, exact to degree 3.

## Ordinary differential equations <span class="tag">GATE</span> <span class="tag">IES</span>

For $y'=f(x,y)$:

| Method | Step | Global order |
|---|---|---|
| Euler (forward) | $y_{n+1}=y_n+hf(x_n,y_n)$ | 1 |
| Backward Euler | $y_{n+1}=y_n+hf(x_{n+1},y_{n+1})$ | 1, implicit |
| Heun (modified Euler, RK2) | predict by Euler, then average the two slopes | 2 |
| RK4 | four slopes, weights 1-2-2-1 | 4 |

:::result Classical fourth-order Runge–Kutta
$$k_1=f(x_n,y_n),\quad k_2=f\!\left(x_n+\tfrac h2,\,y_n+\tfrac h2k_1\right),\quad k_3=f\!\left(x_n+\tfrac h2,\,y_n+\tfrac h2k_2\right),\quad k_4=f(x_n+h,\,y_n+hk_3)$$
$$y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)$$
:::

The local error per step is one order higher than the global error.

:::derive Stability of Euler's method
1. Test equation $y'=-ay$, $a>0$
2. Forward: $y_{n+1}=(1-ah)y_n$
3. Decays only if $\lvert1-ah\rvert<1$, that is $h<2/a$
4. Backward: $y_{n+1}=y_n/(1+ah)$
5. Decays for every $h>0$
:::

## Interpolation

Through $n+1$ points passes one polynomial of degree at most $n$. **Lagrange:** $P(x)=\sum_iy_i\prod_{j\ne i}\dfrac{x-x_j}{x_i-x_j}$. **Newton's divided differences** adds points without recomputing.

## Diagrams

{{fig:newton|Newton–Raphson: each step follows the tangent.}}

{{fig:quadrature|Straight chords against fitted parabolas.}}

## Comparison table

| Root method | Needs | Convergence order | Guaranteed? |
|---|---|---|---|
| Bisection | sign change | 1 (halves each time) | yes |
| Regula falsi | sign change | usually 1 | yes |
| Secant | two starts | about 1.618 | no |
| Newton–Raphson | $f'$ | 2 | no |
| Fixed point | $\lvert g'\rvert<1$ | 1 | near the root |

## Scaling table

| Halve $h$ (or one more step) | Error becomes about |
|---|---|
| Euler | 1/2 |
| Trapezoidal, Heun | 1/4 |
| Simpson, RK4 | 1/16 |
| Bisection, one more step | 1/2 |
| Newton near a simple root, one more step | proportional to the square of the old error |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). Two Newton steps for $\sqrt2$ from $x_0=1$.

:::answer
**Reference formula** (Newton–Raphson): $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. For $\sqrt2$, $f=x^2-2$ and $f'=2x$, so
$$x_{n+1}=\frac12\left(x_n+\frac2{x_n}\right)$$
1. $x_1=\dfrac12\left(1+\dfrac21\right)=$ **1.5**.
2. $x_2=\dfrac12\left(1.5+\dfrac2{1.5}\right)=\dfrac12(1.5+1.33333)=$ **1.41667**.
3. True $\sqrt2=1.41421$: the number of correct digits doubles (quadratic convergence).
:::

**2.** <span class="tag">GATE</span> Practice (NAT). One Newton step for $x^3-x-2=0$ from $x_0=1.5$.

:::answer
**Reference formula:** $x_1=x_0-\dfrac{f(x_0)}{f'(x_0)}$.

1. $f=x^3-x-2$, $f'=3x^2-1$.
2. $f(1.5)=3.375-1.5-2=-0.125$; $f'(1.5)=3\times2.25-1=5.75$.
3. $x_1=1.5-\dfrac{-0.125}{5.75}=1.5+0.02174=$ **1.5217**.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. How many bisection steps bring $[1,2]$ to width below $0.001$?

:::answer
**Reference equation** (each bisection halves the interval): after $n$ steps the width is $\dfrac{b-a}{2^n}$.

1. Need $\dfrac{1}{2^n}<0.001\Rightarrow2^n>1000$.
2. $2^9=512<1000$, $2^{10}=1024>1000$.
3. $n=$ **10** steps.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). $\int_0^1dx/(1+x^2)$ with $h=0.25$ by both rules.

:::answer
**Reference formulas** (strips of width $h$, ordinates $y_0\dots y_n$, $n$ even for Simpson):
$$T=\frac h2\left[y_0+y_n+2\sum y_{mid}\right],\qquad S=\frac h3\left[y_0+y_n+4\sum y_{odd}+2\sum y_{even}\right]$$
1. $y=\dfrac1{1+x^2}$: $y_0=1$, $y_1=\dfrac1{1.0625}=0.94118$, $y_2=0.8$, $y_3=\dfrac1{1.5625}=0.64$, $y_4=0.5$.
2. Trapezoidal: $\dfrac{0.25}2\left[1+0.5+2(0.94118+0.8+0.64)\right]=0.125\times6.26236=$ **0.78279**.
3. Simpson: $\dfrac{0.25}3\left[1.5+4(0.94118+0.64)+2(0.8)\right]=0.083333\times9.42472=$ **0.78539**.
4. Exact: $\tan^{-1}1=\dfrac\pi4=0.785398$. Simpson's error is $\sim10^{-5}$, the trapezoidal $\sim2\times10^{-4}$.
:::

**5.** <span class="tag">GATE</span> Practice. Euler with $h=0.1$ for $y'=x+y$, $y(0)=1$, up to $x=0.2$.

:::answer
**Reference formula** (Euler's method): $y_{n+1}=y_n+h\,f(x_n,y_n)$.

1. $f=x+y$, $h=0.1$, $x_0=0$, $y_0=1$: $f_0=0+1=1$.
2. $y_1=1+0.1\times1=$ **1.1** (at $x=0.1$).
3. $f_1=0.1+1.1=1.2$.
4. $y_2=1.1+0.1\times1.2=$ **1.22** (at $x=0.2$).
5. (The exact solution $y=2e^x-x-1$ gives $1.2428$: Euler underestimates this convex curve.)
:::

**6.** <span class="tag">IES</span> Practice. One RK4 step of $h=0.1$ for $y'=y$, $y(0)=1$.

:::answer
**Reference formulas** (RK4, $y'=f(x,y)$):
$$k_1=f(x,y),\ k_2=f\!\left(x+\tfrac h2,y+\tfrac h2k_1\right),\ k_3=f\!\left(x+\tfrac h2,y+\tfrac h2k_2\right),\ k_4=f(x+h,y+hk_3)$$
$$y_1=y_0+\frac h6(k_1+2k_2+2k_3+k_4)$$
1. $f=y$: $k_1=1$.
2. $k_2=1+0.05\times1=1.05$.
3. $k_3=1+0.05\times1.05=1.0525$.
4. $k_4=1+0.1\times1.0525=1.10525$.
5. $y_1=1+\dfrac{0.1}6(1+2.1+2.105+1.10525)=1+0.0166667\times6.31025=$ **1.1051708**.
6. Exact $e^{0.1}=1.1051709$ (error about $10^{-7}$).
:::

**7.** <span class="tag">GATE</span> Practice (NAT). Largest stable forward-Euler step for $y'=-50y$.

:::answer
**Reference reasoning** (stability of forward Euler on $y'=\lambda y$): $y_{n+1}=(1+h\lambda)y_n$; stable if $\lvert1+h\lambda\rvert<1$.

1. $\lambda=-50$: $\lvert1-50h\rvert<1\Rightarrow-1<1-50h<1\Rightarrow0<h<\dfrac{2}{50}$.
2. $h<$ **0.04**.
3. Above this the numerical solution oscillates with growing amplitude although the true solution decays.
:::

**8.** <span class="tag">ISRO</span> Practice. One Gauss–Seidel sweep for $4x+y=9$, $x+3y=5$ from zero.

:::answer
**Reference method** (Gauss–Seidel: solve each equation for its own unknown, using the newest values immediately):

$$x=\frac{9-y}4,\qquad y=\frac{5-x}3$$
(converges because the matrix is diagonally dominant.)

1. Start $x=y=0$.
2. $x=\dfrac{9-0}4=$ **2.25**.
3. $y=\dfrac{5-2.25}3=$ **0.9167** (uses the new $x$).
4. (The exact solution is $x=\dfrac{22}{11}=2$, $y=1$; the next sweep gives $x=2.0208$, $y=0.9931$.)
:::

**9.** <span class="tag">GATE</span> Practice (NAT). Interpolate at $x=2$ from $(0,1),(1,3),(3,13)$.

:::answer
**Reference method** (Newton divided differences / fitting the polynomial through three points):

1. First differences: $\dfrac{3-1}{1-0}=2$; $\dfrac{13-3}{3-1}=5$. Second difference: $\dfrac{5-2}{3-0}=1$.
2. $P(x)=1+2(x-0)+1\cdot(x-0)(x-1)=1+2x+x^2-x=x^2+x+1$.
3. Check at 3: $9+3+1=13$ ✓.
4. $P(2)=4+2+1=$ **7**.
:::

## Concept questions

**Why is Simpson's rule exact for cubics though it fits a parabola?**

:::answer

- **Reasoning with the error term.** Simpson's rule integrates a parabola through three points exactly.
- Its error is $-\dfrac{h^5}{90}f^{(4)}(\xi)$ per pair of strips.

1. For a cubic, the fourth derivative is zero, so the error is zero.
2. Directly: write $f=p(x)+c(x-x_1)^3$ about the middle point $x_1$. The cubic term is odd about $x_1$, so $\int_{x_0}^{x_2}c(x-x_1)^3dx=0$, and the rule's weights, which are symmetric, also give zero for it.
3. So the rule is exact for polynomials up to degree 3, one degree better than expected.
:::

**Why does load flow prefer Newton–Raphson?**

:::answer
**Reasoning with the convergence.** Newton–Raphson: $\mathbf x^{(k+1)}=\mathbf x^{(k)}-J^{-1}\mathbf f$; near the solution the error satisfies $e_{k+1}\approx Ce_k^2$.

1. The number of correct digits doubles each iteration, so 3 to 5 iterations give $10^{-6}$ for any size of network (Gauss–Seidel needs hundreds of iterations, and more as the system grows).
2. Each iteration needs the Jacobian, which is sparse; sparse factorisation makes it affordable. The fast-decoupled method keeps it constant to save effort.
3. It also converges for heavily loaded systems where Gauss–Seidel fails.
:::

**Why are implicit methods used for stiff systems?**

:::answer
**Reasoning with the stability limit.** For $y'=\lambda y$ with $\lambda=-1/\tau$, forward Euler needs $h<2\tau$.

1. A stiff system has widely different time constants, e.g. $\tau_1=1\ \mu$s and $\tau_2=1$ s. The fast mode dies in microseconds, yet the explicit step still has to stay below $2\tau_1$ for the whole second.
2. An implicit method (backward Euler) $y_{n+1}=y_n+hf(x_{n+1},y_{n+1})$ gives $y_{n+1}=\dfrac{y_n}{1-h\lambda}$, with $\lvert\cdot\rvert<1$ for **any** $h>0$ when $\operatorname{Re}\lambda<0$.
3. The step can follow the slow mode only, at the cost of solving an equation at each step. Power-system transients (fast electrical and slow mechanical) are stiff.
:::

**Why can making $h$ extremely small increase the error?**

:::answer
**Reasoning with the two error sources.**
$$E_{total}\approx\underbrace{c_1h^p}_{\text{truncation}}+\underbrace{\frac{c_2\,\varepsilon}{h}}_{\text{round-off}}$$
1. Truncation error falls as $h^p$ ($p=1$ Euler, $p=4$ RK4).
2. The number of steps $\propto1/h$, each adding a round-off error $\varepsilon$ (about $10^{-16}$ in double precision), so the accumulated round-off grows as $1/h$. Subtracting nearly equal numbers $f(x+h)-f(x)$ makes it worse.
3. The sum has a minimum at an optimum $h$; below it, a smaller step makes the answer worse.
:::
