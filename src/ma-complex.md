# Complex variables

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $z=x+jy$ | complex variable ($j^2=-1$) |
| $f(z)=u(x,y)+jv(x,y)$ | complex function with real parts $u,v$ |
| $C$ | simple closed contour, anticlockwise |
| $a$ | the point being studied |
| Res | residue |

## The idea first

Asking a function of a complex variable to have a derivative is far stricter than for real functions: the slope must be the same from every direction. Such functions are so rigid that their values on a closed loop fix their values inside. That is why a loop integral can be read off from a few special points.

## Basics

$$z=re^{j\theta},\qquad r=\lvert z\rvert,\qquad z^n=r^ne^{jn\theta}$$

The $n$ distinct $n$th roots are $r^{1/n}e^{j(\theta+2\pi k)/n}$, $k=0,\dots,n-1$. $\ln z=\ln r+j(\theta+2\pi k)$ is many-valued.

## Analytic functions and Cauchy–Riemann <span class="tag">GATE</span>

$f$ is **analytic** at a point if it is differentiable there and in a neighbourhood of it. **Entire** means analytic everywhere.

:::derive Cauchy–Riemann equations
1. $f'=\lim\Delta f/\Delta z$ must not depend on direction
2. Approach along $x$: $f'=u_x+jv_x$
3. Approach along $y$ ($\Delta z=j\Delta y$): $f'=v_y-ju_y$
4. Equate real and imaginary parts
:::

:::result
$$u_x=v_y,\qquad u_y=-v_x$$
With continuous partial derivatives these are also sufficient. Polar form: $u_r=v_\theta/r$, $v_r=-u_\theta/r$.
:::

:::derive u and v are harmonic
1. Differentiate $u_x=v_y$ by $x$: $u_{xx}=v_{yx}$
2. Differentiate $u_y=-v_x$ by $y$: $u_{yy}=-v_{xy}$
3. Add: $u_{xx}+u_{yy}=0$
4. The same for $v$
:::

Curves $u=$ const and $v=$ const cross at right angles where $f'\ne0$: field lines and equipotentials.

**Finding the harmonic conjugate:** integrate $v_y=u_x$ with respect to $y$, then fix the leftover function of $x$ with $v_x=-u_y$.

**Milne–Thomson:** $f'(z)=u_x(z,0)-ju_y(z,0)$, then integrate.

:::trap Exam trigger
$f=\bar z$ and $f=\lvert z\rvert^2$ are not analytic. $\lvert z\rvert^2$ satisfies Cauchy–Riemann only at $z=0$, so it is differentiable there but analytic nowhere.
:::

## Cauchy's theorem and integral formula <span class="tag">GATE</span>

:::derive Cauchy's theorem
1. $\oint f\,dz=\oint(u\,dx-v\,dy)+j\oint(v\,dx+u\,dy)$
2. Green: first $=\iint(-v_x-u_y)\,dA$
3. Second $=\iint(u_x-v_y)\,dA$
4. Both integrands vanish by Cauchy–Riemann
:::

:::result
If $f$ is analytic on and inside $C$: $\oint_Cf\,dz=0$, and for $a$ inside $C$
$$f(a)=\frac1{2\pi j}\oint_C\frac{f(z)}{z-a}dz,\qquad f^{(n)}(a)=\frac{n!}{2\pi j}\oint_C\frac{f(z)}{(z-a)^{n+1}}dz$$
:::

So an analytic function has derivatives of every order. The basic integral: $\oint(z-a)^{n}dz=2\pi j$ if $n=-1$ and the point $a$ is inside, and $0$ for every other integer $n$.

## Taylor and Laurent series

**Taylor:** if $f$ is analytic in $\lvert z-a\rvert<R$, then $f=\sum_{n\ge0}\dfrac{f^{(n)}(a)}{n!}(z-a)^n$. The radius of convergence is the distance to the nearest singularity.

**Laurent:** in a ring $r<\lvert z-a\rvert<R$,

$$f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,\qquad c_n=\frac1{2\pi j}\oint\frac{f(z)}{(z-a)^{n+1}}dz$$

Different rings about the same point give **different** series. This is the same fact as different ROCs of a Z-transform.

| Singularity at $a$ | Negative powers | Example at 0 |
|---|---|---|
| removable | none | $\sin z/z$ |
| pole of order $m$ | finite, lowest $(z-a)^{-m}$ | $1/z^3$ |
| essential | infinitely many | $e^{1/z}$ |

## Residue theorem <span class="tag">GATE</span>

The **residue** is $c_{-1}$, the coefficient of $1/(z-a)$.

:::derive
1. Surround each singularity inside $C$ by a small circle
2. $\oint_C$ = sum of the small-circle integrals
3. Expand $f$ in a Laurent series on each circle
4. Only the $(z-a)^{-1}$ term integrates to non-zero
5. It gives $2\pi j\,c_{-1}$
:::

:::result
$$\oint_Cf(z)\,dz=2\pi j\sum_{\text{inside }C}\text{Res}$$
| Pole | Residue |
|---|---|
| simple | $\lim_{z\to a}(z-a)f(z)$ |
| $f=P/Q$, $Q(a)=0$, $Q'(a)\ne0$ | $P(a)/Q'(a)$ |
| order $m$ | $\dfrac1{(m-1)!}\lim_{z\to a}\dfrac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf\right]$ |
:::

### Real integrals by residues

- $\int_0^{2\pi}F(\cos\theta,\sin\theta)\,d\theta$: put $z=e^{j\theta}$, $d\theta=dz/jz$, $\cos\theta=(z+1/z)/2$.
- $\int_{-\infty}^{\infty}P/Q\,dx$ with degree $Q\ge$ degree $P+2$ and no real poles: $2\pi j\times$ residues in the upper half plane.

**Argument principle:** $\dfrac1{2\pi j}\oint\dfrac{f'}{f}dz=Z-P$ (zeros minus poles inside, with multiplicity). The Nyquist criterion is this theorem.

## Diagrams

{{fig:contour|Only the singularities inside the contour count.}}

{{fig:laurent|The ring of convergence of a Laurent series.}}

## Comparison table

| | Taylor | Laurent |
|---|---|---|
| Region | disc | ring (or punctured disc) |
| Powers | $n\ge0$ | all integers |
| Coefficients | derivatives at $a$ | contour integrals; usually found by algebra |
| Used for | behaviour near a regular point | behaviour near singularities, residues, inverse Z-transform |

## Scaling table

| Change | Effect |
|---|---|
| $z\to kz$ in $1/z$ | residue at 0 divides by $k$: $1/kz$ |
| radius of a circle doubled, same poles inside | $\oint f\,dz$ unchanged |
| radius grows to take in another pole | integral jumps by $2\pi j\times$ its residue |
| direction reversed | integral changes sign |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice. Is $u=x^2-y^2$ harmonic? Find $v$ and $f(z)$.

:::answer
$u_{xx}+u_{yy}=2-2=0$. $v_y=2x$ gives $v=2xy+g(x)$; $v_x=2y=-u_y$ gives $g$ constant. $f=z^2+jc$.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). $\oint_{\lvert z\rvert=2}\dfrac{e^z}{z-1}dz$.

:::answer
$2\pi j\,e=j17.08$.
:::

**3.** <span class="tag">GATE</span> Practice. $\oint_{\lvert z\rvert=3}\dfrac{z+1}{z(z-2)}dz$.

:::answer
Residues: at 0, $-\tfrac12$; at 2, $\tfrac32$. Integral $=2\pi j$.
:::

**4.** <span class="tag">GATE</span> Practice. The same integrand round $\lvert z\rvert=1$.

:::answer
Only $z=0$ is inside: $-\pi j$.
:::

**5.** <span class="tag">IES</span> Practice. Residue of $\dfrac{e^{2z}}{(z-1)^3}$ at $z=1$.

:::answer
$\tfrac12\dfrac{d^2}{dz^2}e^{2z}$ at 1 $=2e^2=14.78$.
:::

**6.** <span class="tag">GATE</span> Practice (NAT). $\int_0^{2\pi}\dfrac{d\theta}{5+4\cos\theta}$.

:::answer
Gives $\oint\dfrac{dz}{j(2z^2+5z+2)}$. Pole inside: $z=-\tfrac12$, residue of $\dfrac1{2z^2+5z+2}$ is $\tfrac13$. Value $=2\pi/3=2.094$.
:::

**7.** <span class="tag">ISRO</span> Practice. $\int_{-\infty}^{\infty}\dfrac{dx}{x^2+4}$.

:::answer
Pole $2j$, residue $1/4j$. $2\pi j/4j=\pi/2$.
:::

**8.** <span class="tag">GATE</span> Practice. Expand $f=\dfrac1{(z-1)(z-2)}$ in $1<\lvert z\rvert<2$.

:::answer
$f=\dfrac1{z-2}-\dfrac1{z-1}=-\sum_{n\ge0}\dfrac{z^n}{2^{n+1}}-\sum_{n\ge1}\dfrac1{z^n}$.
:::

**9.** <span class="tag">PSC / KSEB</span> Practice. Find all cube roots of $-8$.

:::answer
$-2$ and $1\pm j\sqrt3$.
:::

## Concept questions

**Why can the contour be deformed freely?**

:::answer
Between the old and new paths the function is analytic, so Cauchy's theorem gives zero for the difference.
:::

**Why is only the $1/(z-a)$ term left after integration?**

:::answer
Every other power has a single-valued antiderivative, which returns to its start after a full loop. $1/z$ integrates to $\ln z$, which gains $2\pi j$.
:::

**Why do harmonic functions have no maximum inside a region?**

:::answer
The value at a point is the average over any circle round it, so it cannot exceed all its neighbours.
:::

**What link does this have with system stability?**

:::answer
Poles of the transfer function are its singularities; their positions give the exponentials in the response.
:::
