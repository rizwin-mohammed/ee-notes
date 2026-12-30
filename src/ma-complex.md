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

- $f=\bar z$ and $f=\lvert z\rvert^2$ are not analytic.
- $\lvert z\rvert^2$ satisfies Cauchy–Riemann only at $z=0$, so it is differentiable there but analytic nowhere.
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
**Reference conditions:**

- Harmonic: $\nabla^2u=u_{xx}+u_{yy}=0$.
- $f=u+jv$ is analytic if the **Cauchy–Riemann equations** hold: $u_x=v_y$ and $u_y=-v_x$. The imaginary part $v$ is then the harmonic conjugate of $u$.

1. $u_x=2x$, $u_{xx}=2$; $u_y=-2y$, $u_{yy}=-2$. $u_{xx}+u_{yy}=2-2=0$: **harmonic** ✓.
2. $v_y=u_x=2x\Rightarrow v=2xy+g(x)$ (integrating in $y$).
3. $v_x=2y+g'(x)$ must equal $-u_y=2y$, so $g'=0$ and $g=c$.
4. $v=2xy+c$.
5. $f=u+jv=x^2-y^2+j2xy+jc=(x+jy)^2+jc=$ **$z^2+jc$**.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). $\oint_{\lvert z\rvert=2}\dfrac{e^z}{z-1}dz$.

:::answer
**Reference theorem** (Cauchy's integral formula): for $f$ analytic inside and on $C$ and $a$ inside $C$,
$$\oint_C\frac{f(z)}{z-a}dz=2\pi j\,f(a)$$
1. $f(z)=e^z$, $a=1$; the circle $\lvert z\rvert=2$ encloses $z=1$ (since $1<2$).
2. $\oint=2\pi j\,e^1=2\pi j\times2.71828=$ **$j17.08$**.
:::

**3.** <span class="tag">GATE</span> Practice. $\oint_{\lvert z\rvert=3}\dfrac{z+1}{z(z-2)}dz$.

:::answer
**Reference theorem** (residue theorem): $\oint_Cf\,dz=2\pi j\sum\text{Res}$ (poles inside $C$). For a simple pole at $a$: $\text{Res}=\lim_{z\to a}(z-a)f(z)$.

1. Poles of $\dfrac{z+1}{z(z-2)}$: $z=0$ and $z=2$; both are inside $\lvert z\rvert=3$.
2. $\text{Res}_{z=0}=\dfrac{z+1}{z-2}\Big|_0=\dfrac{1}{-2}=-\dfrac12$.
3. $\text{Res}_{z=2}=\dfrac{z+1}{z}\Big|_2=\dfrac32$.
4. Sum $=-\dfrac12+\dfrac32=1$.
5. $\oint=$ **$2\pi j$**.
:::

**4.** <span class="tag">GATE</span> Practice. The same integrand round $\lvert z\rvert=1$.

:::answer
**Reference theorem:** only poles **inside** the contour count.

1. $\lvert z\rvert=1$ encloses $z=0$ ($0<1$), but not $z=2$ ($2>1$).
2. $\text{Res}_{z=0}=-\dfrac12$ (question 3).
3. $\oint=2\pi j\times\left(-\dfrac12\right)=$ **$-\pi j$**.
:::

**5.** <span class="tag">IES</span> Practice. Residue of $\dfrac{e^{2z}}{(z-1)^3}$ at $z=1$.

:::answer
**Reference formula** (residue at a pole of order $m$):
$$\text{Res}_{z=a}f=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf(z)\right]$$
1. Order $m=3$: $(z-1)^3f=e^{2z}$.
2. $\dfrac{d^2}{dz^2}e^{2z}=4e^{2z}$.
3. $\text{Res}=\dfrac1{2!}\times4e^{2}=$ **$2e^2=14.78$**.
:::

**6.** <span class="tag">GATE</span> Practice (NAT). $\int_0^{2\pi}\dfrac{d\theta}{5+4\cos\theta}$.

:::answer
**Reference method** (trigonometric integrals over $0$ to $2\pi$): put $z=e^{j\theta}$ so that $\cos\theta=\dfrac12\left(z+\dfrac1z\right)$ and $d\theta=\dfrac{dz}{jz}$; the integral becomes a contour integral round $\lvert z\rvert=1$.

1. $5+4\cos\theta=5+2z+\dfrac2z=\dfrac{2z^2+5z+2}z$.
2. $I=\oint\dfrac{z}{2z^2+5z+2}\cdot\dfrac{dz}{jz}=\dfrac1j\oint\dfrac{dz}{2z^2+5z+2}$.
3. Roots: $2z^2+5z+2=(2z+1)(z+2)$, so $z=-\dfrac12$ (inside) and $z=-2$ (outside).
4. $\text{Res}_{z=-1/2}=\dfrac1{2(z+2)}\Big|_{-1/2}=\dfrac1{2\times1.5}=\dfrac13$.
5. $I=\dfrac1j\times2\pi j\times\dfrac13=\dfrac{2\pi}3=$ **2.094**.
6. Check with the standard result $\int_0^{2\pi}\dfrac{d\theta}{a+b\cos\theta}=\dfrac{2\pi}{\sqrt{a^2-b^2}}=\dfrac{2\pi}{3}$ ✓.
:::

**7.** <span class="tag">ISRO</span> Practice. $\int_{-\infty}^{\infty}\dfrac{dx}{x^2+4}$.

:::answer
**Reference method** (real integral by closing the contour in the upper half-plane; the arc contributes zero because the integrand falls faster than $1/\lvert z\rvert$):
$$\int_{-\infty}^\infty f(x)dx=2\pi j\sum\text{Res (upper half-plane)}$$
1. $x^2+4=(x-2j)(x+2j)$. The upper half-plane pole is $z=2j$.
2. $\text{Res}=\dfrac1{z+2j}\Big|_{2j}=\dfrac1{4j}$.
3. $I=2\pi j\times\dfrac1{4j}=$ **$\dfrac\pi2$**.
4. Check: $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+a^2}=\frac\pi a$ with $a=2$ ✓.
:::

**8.** <span class="tag">GATE</span> Practice. Expand $f=\dfrac1{(z-1)(z-2)}$ in $1<\lvert z\rvert<2$.

:::answer
**Reference method** (Laurent series in an annulus: expand each term so that its series converges there; $\lvert z\rvert<2$ means $\lvert z/2\rvert<1$, and $\lvert z\rvert>1$ means $\lvert1/z\rvert<1$).

1. Partial fractions: $\dfrac1{(z-1)(z-2)}=\dfrac1{z-2}-\dfrac1{z-1}$ (check: $\dfrac{(z-1)-(z-2)}{(z-1)(z-2)}=\dfrac1{(z-1)(z-2)}$ ✓).
2. $\dfrac1{z-2}=-\dfrac12\cdot\dfrac1{1-z/2}=-\dfrac12\sum_{n\ge0}\left(\dfrac z2\right)^n=-\sum_{n\ge0}\dfrac{z^n}{2^{n+1}}$ (valid for $\lvert z\rvert<2$).
3. $-\dfrac1{z-1}=-\dfrac1z\cdot\dfrac1{1-1/z}=-\sum_{n\ge0}z^{-n-1}=-\sum_{n\ge1}\dfrac1{z^n}$ (valid for $\lvert z\rvert>1$).
4. $f=-\displaystyle\sum_{n\ge0}\dfrac{z^n}{2^{n+1}}-\sum_{n\ge1}\dfrac1{z^n}$.
:::

**9.** <span class="tag">PSC / KSEB</span> Practice. Find all cube roots of $-8$.

:::answer
**Reference formula** (De Moivre): the $n$ roots of $w$ are $\lvert w\rvert^{1/n}\exp\left[j\dfrac{\arg w+2\pi k}{n}\right]$, $k=0,\dots,n-1$.

1. $-8=8e^{j\pi}$, so $\lvert w\rvert^{1/3}=2$.
2. $k=0$: $2e^{j\pi/3}=2\left(\tfrac12+j\tfrac{\sqrt3}2\right)=1+j\sqrt3$.
3. $k=1$: $2e^{j\pi}=-2$.
4. $k=2$: $2e^{j5\pi/3}=1-j\sqrt3$.
5. The roots are **$-2$ and $1\pm j\sqrt3$**. (Check: $(-2)^3=-8$ ✓.)
:::

## Concept questions

**Why can the contour be deformed freely?**

:::answer
**Reasoning with Cauchy's theorem.** For $f$ analytic in a simply connected region, $\oint f\,dz=0$ round any closed loop.

1. Take two paths $C_1$ and $C_2$ with the same end points. $C_1$ followed by the reverse of $C_2$ is a closed loop.
2. If $f$ is analytic everywhere between them, the loop integral is 0, so $\int_{C_1}f\,dz=\int_{C_2}f\,dz$.
3. So the contour can be moved freely, **as long as no singularity is crossed**; this is what lets us choose a convenient path (e.g. a big semicircle).
:::

**Why is only the $1/(z-a)$ term left after integration?**

:::answer
**Reasoning with the antiderivatives.** For a small circle $z-a=\rho e^{j\theta}$, $dz=j\rho e^{j\theta}d\theta$.

1. $\oint(z-a)^n\,dz=j\rho^{n+1}\int_0^{2\pi}e^{j(n+1)\theta}d\theta=0$ for $n\ne-1$ (a whole number of cycles integrates to zero).
2. For $n=-1$: $\oint\dfrac{dz}{z-a}=j\int_0^{2\pi}d\theta=2\pi j$.
3. So in a Laurent series $\sum a_n(z-a)^n$ only the $a_{-1}$ term (the residue) survives, giving $\oint f\,dz=2\pi j\,a_{-1}$.
:::

**Why do harmonic functions have no maximum inside a region?**

:::answer
**Reasoning with the mean-value property.** For a harmonic function $u$ in a region,
$$u(x_0,y_0)=\frac1{2\pi}\int_0^{2\pi}u(x_0+r\cos\theta,\ y_0+r\sin\theta)\,d\theta$$
1. The value at the centre is the average over every circle round it.
2. An average can not exceed all the values being averaged, so some neighbour is at least as large: no strict maximum (or minimum) can lie inside.
3. The extremes are on the boundary (the maximum principle). Physically, a steady-state temperature or electrostatic potential has no local hot spot inside a source-free region.
:::

**What link does this have with system stability?**

:::answer
**Reasoning with the response.** The poles of a transfer function $H(s)$ are the points where $H\to\infty$ (singularities).

1. A simple pole at $s=p$ contributes a residue term $\dfrac{R}{s-p}$, which inverts to $Re^{pt}u(t)$ (the inverse Laplace integral is evaluated by residues).
2. $\text{Re}(p)<0$ decays, $\text{Re}(p)>0$ grows (unstable), and a pair $\sigma\pm j\omega$ gives $e^{\sigma t}\cos\omega t$.
3. So stability = all poles in the left half plane. The Nyquist criterion uses the argument principle, a complex-analysis result, to count the poles enclosed.
:::
