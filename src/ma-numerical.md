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
$x_1=1.5$, $x_2=1.41667$.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). One Newton step for $x^3-x-2=0$ from $x_0=1.5$.

:::answer
$f=-0.125$, $f'=5.75$, $x_1=1.5217$.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. How many bisection steps bring $[1,2]$ to width below $0.001$?

:::answer
$2^n>1000$, $n=10$.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). $\int_0^1dx/(1+x^2)$ with $h=0.25$ by both rules.

:::answer
Ordinates 1, 0.94118, 0.8, 0.64, 0.5. Trapezoidal $=0.78279$; Simpson $=0.78539$; exact $\pi/4=0.78540$.
:::

**5.** <span class="tag">GATE</span> Practice. Euler with $h=0.1$ for $y'=x+y$, $y(0)=1$, up to $x=0.2$.

:::answer
$y_1=1.1$, $y_2=1.1+0.1(0.1+1.1)=1.22$.
:::

**6.** <span class="tag">IES</span> Practice. One RK4 step of $h=0.1$ for $y'=y$, $y(0)=1$.

:::answer
$k_1=1$, $k_2=1.05$, $k_3=1.0525$, $k_4=1.10525$. $y_1=1.1051708$; exact $e^{0.1}=1.1051709$.
:::

**7.** <span class="tag">GATE</span> Practice (NAT). Largest stable forward-Euler step for $y'=-50y$.

:::answer
$h<2/50=0.04$.
:::

**8.** <span class="tag">ISRO</span> Practice. One Gauss–Seidel sweep for $4x+y=9$, $x+3y=5$ from zero.

:::answer
$x=9/4=2.25$, $y=(5-2.25)/3=0.9167$.
:::

**9.** <span class="tag">GATE</span> Practice (NAT). Interpolate at $x=2$ from $(0,1),(1,3),(3,13)$.

:::answer
The points fit $x^2+x+1$, so $P(2)=7$.
:::

## Concept questions

**Why is Simpson's rule exact for cubics though it fits a parabola?**

:::answer
The cubic term is odd about the middle of the pair of strips, so its error cancels.
:::

**Why does load flow prefer Newton–Raphson?**

:::answer
Its quadratic convergence needs only a few iterations whatever the system size, at the price of rebuilding the Jacobian.
:::

**Why are implicit methods used for stiff systems?**

:::answer
Explicit methods are stable only if $h$ is small compared with the fastest time constant, even after that mode has died.
:::

**Why can making $h$ extremely small increase the error?**

:::answer
Round-off accumulates with the number of steps, while truncation error is already negligible.
:::
