# Calculus and vector calculus

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $f'(x)$, $f_x$ | ordinary derivative; partial derivative with respect to $x$ |
| $\phi$ | scalar field |
| $\mathbf F=F_x\hat i+F_y\hat j+F_z\hat k$ | vector field |
| $\hat n$ | outward unit normal of a closed surface |
| $C$, $S$, $V$ | curve, surface, volume |

Cartesian coordinates and right-handed axes. Closed plane curves are traversed anticlockwise. Fields are assumed to have continuous first derivatives where a theorem is applied.

## The idea first

A derivative is the best straight-line description near a point; an integral adds up many small pieces. For fields, **gradient** points uphill, **divergence** measures how much flows out of a tiny box, and **curl** how much the field swirls round a tiny loop. The big theorems say: what happens inside can be read from the boundary.

## Limits, continuity and differentiability

- A limit exists only if the left and right limits agree.
- Continuous at $a$: $\lim_{x\to a}f=f(a)$.
- Differentiable ⇒ continuous, but not the reverse: $\lvert x\rvert$ is continuous at 0 with no derivative there.
- **L'Hôpital:** for $0/0$ or $\infty/\infty$, $\lim f/g=\lim f'/g'$ if the latter exists.
- Standard limits: $\lim_{x\to0}\dfrac{\sin x}x=1$, $\lim_{x\to\infty}\left(1+\dfrac kx\right)^x=e^k$.

## Mean value theorems <span class="tag">GATE</span>

For $f$ continuous on $[a,b]$ and differentiable on $(a,b)$:

| Theorem | Statement: some $c$ in $(a,b)$ has |
|---|---|
| Rolle (needs $f(a)=f(b)$) | $f'(c)=0$ |
| Lagrange | $f'(c)=\dfrac{f(b)-f(a)}{b-a}$ |
| Cauchy ($g'\ne0$) | $\dfrac{f'(c)}{g'(c)}=\dfrac{f(b)-f(a)}{g(b)-g(a)}$ |

:::derive Lagrange from Rolle
1. Subtract the chord: $h(x)=f(x)-f(a)-m(x-a)$
2. $m=\dfrac{f(b)-f(a)}{b-a}$
3. Then $h(a)=h(b)=0$
4. Rolle gives $h'(c)=0$
5. So $f'(c)=m$
:::

Integral mean value: for continuous $f$, $\int_a^bf\,dx=f(c)(b-a)$.

:::trap Exam trigger: check the conditions

- On $[-1,1]$, $f=\lvert x\rvert$ has $f(-1)=f(1)$ but no point with $f'=0$.
- Rolle does not apply: not differentiable at 0.
:::

## Taylor and Maclaurin series

:::derive Where the coefficients come from
1. Assume $f(x)=\sum c_n(x-a)^n$
2. Put $x=a$: $c_0=f(a)$
3. Differentiate $n$ times and put $x=a$
4. Only one term survives: $f^{(n)}(a)=n!\,c_n$
:::

:::result
$$f(x)=\sum_{n=0}^{N}\frac{f^{(n)}(a)}{n!}(x-a)^n+R_N,\qquad R_N=\frac{f^{(N+1)}(\xi)}{(N+1)!}(x-a)^{N+1}$$
with $\xi$ between $a$ and $x$.
:::

| Function | Maclaurin series | Valid for |
|---|---|---|
| $e^x$ | $1+x+x^2/2!+x^3/3!+\dots$ | all $x$ |
| $\sin x$ | $x-x^3/3!+x^5/5!-\dots$ | all $x$ (radians) |
| $\cos x$ | $1-x^2/2!+x^4/4!-\dots$ | all $x$ |
| $\ln(1+x)$ | $x-x^2/2+x^3/3-\dots$ | $-1<x\le1$ |
| $1/(1-x)$ | $1+x+x^2+\dots$ | $\lvert x\rvert<1$ |
| $(1+x)^p$ | $1+px+p(p-1)x^2/2!+\dots$ | $\lvert x\rvert<1$ |

## Maxima and minima

One variable: at $f'=0$, $f''>0$ is a minimum, $f''<0$ a maximum; if $f''=0$, go to the first non-zero derivative (even order: extremum; odd order: inflection). On a closed interval compare the end points too.

Two variables <span class="tag">GATE</span>: solve $f_x=f_y=0$, then $r=f_{xx}$, $s=f_{xy}$, $t=f_{yy}$.

:::derive Why the test is $rt-s^2$
1. Near the point, $\Delta f\approx\tfrac12(rh^2+2shk+tk^2)$
2. Complete the square ($r\ne0$): $\dfrac1{2r}\left[(rh+sk)^2+(rt-s^2)k^2\right]$
3. If $rt-s^2>0$ the bracket is positive for every $(h,k)\ne0$
4. So the sign of $\Delta f$ is the sign of $r$
5. If $rt-s^2<0$ the bracket changes sign: saddle
:::

| $rt-s^2$ | $r$ | Result |
|---|---|---|
| $>0$ | $>0$ | minimum |
| $>0$ | $<0$ | maximum |
| $<0$ | any | saddle |
| $=0$ | any | test fails |

**Constrained extremum (Lagrange multiplier):** to optimise $f$ with $g=0$, solve $\nabla f=\lambda\nabla g$ with $g=0$. Economic load dispatch is exactly this.

## Integrals often needed

- $\int_0^{\pi/2}\sin^nx\,dx=\dfrac{(n-1)(n-3)\cdots}{n(n-2)\cdots}\times\dfrac\pi2$ if $n$ is even; without the $\pi/2$ if $n$ is odd.
- $\int_{-a}^{a}f=0$ for odd $f$, and $2\int_0^af$ for even $f$.
- $\int_0^\infty x^{n}e^{-x}dx=n!$. $\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi$.
- Changing variables in a double integral needs the Jacobian: polar $dx\,dy=r\,dr\,d\theta$.

## Gradient, divergence and curl

$$\nabla\phi=\left(\phi_x,\phi_y,\phi_z\right),\qquad\nabla\cdot\mathbf F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z},\qquad\nabla\times\mathbf F=\begin{vmatrix}\hat i&\hat j&\hat k\\\partial_x&\partial_y&\partial_z\\F_x&F_y&F_z\end{vmatrix}$$

:::derive Why the gradient is the steepest direction
1. $d\phi=\nabla\phi\cdot d\mathbf r$
2. Along a unit vector $\hat u$: $d\phi/ds=\nabla\phi\cdot\hat u$
3. $=\lvert\nabla\phi\rvert\cos\theta$
4. Largest at $\theta=0$: along $\nabla\phi$
5. Zero along a level surface, so $\nabla\phi$ is normal to it
:::

Identities: $\nabla\times\nabla\phi=0$; $\nabla\cdot(\nabla\times\mathbf F)=0$; $\nabla\times\nabla\times\mathbf F=\nabla(\nabla\cdot\mathbf F)-\nabla^2\mathbf F$. With $\mathbf r=x\hat i+y\hat j+z\hat k$: $\nabla\cdot\mathbf r=3$, $\nabla\times\mathbf r=0$, $\nabla r=\hat r$.

**Solenoidal:** $\nabla\cdot\mathbf F=0$ (magnetic $\mathbf B$). **Irrotational:** $\nabla\times\mathbf F=0$; in a simply connected region this gives $\mathbf F=\nabla\phi$ and path-independent line integrals.

## Integral theorems <span class="tag">GATE</span> <span class="tag">IES</span>

:::result
| Theorem | Statement | Connects |
|---|---|---|
| Green | $\oint_C(M\,dx+N\,dy)=\iint_R\left(\dfrac{\partial N}{\partial x}-\dfrac{\partial M}{\partial y}\right)dx\,dy$ | curve ↔ plane region |
| Stokes | $\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\hat n\,dS$ | curve ↔ surface |
| Gauss divergence | $\oiint_S\mathbf F\cdot\hat n\,dS=\iiint_V\nabla\cdot\mathbf F\,dV$ | closed surface ↔ volume |
:::

:::derive Green's theorem on a rectangle
1. Region $a\le x\le b$, $c\le y\le d$
2. $\iint\dfrac{\partial N}{\partial x}=\int_c^d[N(b,y)-N(a,y)]\,dy$: the right and left sides
3. $-\iint\dfrac{\partial M}{\partial y}=-\int_a^b[M(x,d)-M(x,c)]\,dx$: the bottom and top
4. Together these are the four sides taken anticlockwise
5. Tile any region with small rectangles: inner edges cancel
:::

:::trap Exam trigger: open or closed

- Gauss needs a **closed** surface.
- Stokes needs a surface **bounded by** the curve; any such surface gives the same answer.
- A field with a singularity inside (such as $\hat r/r^2$) breaks the simple form.
:::

## Diagrams

{{fig:mvt|Lagrange's theorem: somewhere the tangent is parallel to the chord.}}

{{fig:divcurl|Pure divergence and pure curl.}}

{{fig:stationary|Contour lines near the two kinds of stationary point.}}

## Comparison table

| Operator | Acts on | Gives | Electrical example |
|---|---|---|---|
| gradient | scalar | vector | $\mathbf E=-\nabla V$ |
| divergence | vector | scalar | $\nabla\cdot\mathbf D=\rho_v$ |
| curl | vector | vector | $\nabla\times\mathbf H=\mathbf J$ (static) |
| Laplacian | scalar | scalar | $\nabla^2V=0$ |

## Scaling table

For a field built from powers of distance, scaling all coordinates by $k$:

| Quantity | Scales as |
|---|---|
| length of a curve, area, volume | $k$, $k^2$, $k^3$ |
| flux of $\mathbf F=\mathbf r$ through a sphere | $k^3$ |
| flux of $\mathbf F=\hat r/r^2$ through a sphere | unchanged ($4\pi$) |
| $\nabla$ of the same field | $1/k$ per derivative |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). Find $c$ of Lagrange's theorem for $f=x^3$ on $[0,3]$.

:::answer
**Reference theorem** (Lagrange's mean value theorem): if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there is a $c$ with
$$f'(c)=\frac{f(b)-f(a)}{b-a}$$
1. $f(3)=27$, $f(0)=0$: average slope $=\dfrac{27}{3}=9$.
2. $f'(x)=3x^2$, so $3c^2=9\Rightarrow c^2=3$.
3. $c=\sqrt3=$ **1.732**, which lies inside $(0,3)$ ✓ (the root $-\sqrt3$ is outside).
:::

**2.** <span class="tag">GATE</span> Practice. Classify the stationary points of $f=x^3+y^3-3xy$.

:::answer
**Reference test** (stationary point of $f(x,y)$: $f_x=f_y=0$). With $r=f_{xx}$, $s=f_{xy}$, $t=f_{yy}$:

- $rt-s^2>0$ and $r>0$: minimum; $r<0$: maximum.
- $rt-s^2<0$: saddle point.
- $rt-s^2=0$: test fails.

1. $f_x=3x^2-3y=0$ and $f_y=3y^2-3x=0$: $y=x^2$ and $x=y^2\Rightarrow x=x^4\Rightarrow x(x^3-1)=0$, so $x=0$ or $1$. The points are $(0,0)$ and $(1,1)$.
2. $r=6x$, $s=-3$, $t=6y$.
3. At $(0,0)$: $rt-s^2=0-9=-9<0$: **saddle point**.
4. At $(1,1)$: $rt-s^2=36-9=27>0$ and $r=6>0$: **minimum**, $f=1+1-3=-1$.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. Evaluate $\lim_{x\to0}(1-\cos x)/x^2$.

:::answer
**Reference series:** $\cos x=1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\dots$

1. $1-\cos x=\dfrac{x^2}2-\dfrac{x^4}{24}+\dots$
2. Divide by $x^2$: $\dfrac12-\dfrac{x^2}{24}+\dots$
3. Let $x\to0$: the limit is **$\tfrac12$**. (L'Hôpital twice gives the same: $\dfrac{\sin x}{2x}\to\dfrac12$.)
:::

**4.** <span class="tag">GATE</span> Practice (NAT). Directional derivative of $\phi=x^2y+z$ at $(1,2,0)$ towards $(2,2,1)$ (as a direction vector).

:::answer
**Reference equation** (directional derivative along a unit vector $\hat u$):
$$D_{\hat u}\phi=\nabla\phi\cdot\hat u,\qquad\nabla\phi=\left(\frac{\partial\phi}{\partial x},\frac{\partial\phi}{\partial y},\frac{\partial\phi}{\partial z}\right)$$
1. $\nabla\phi=(2xy,\ x^2,\ 1)$; at $(1,2,0)$: $(4,\ 1,\ 1)$.
2. Direction $(2,2,1)$ has magnitude $\sqrt{4+4+1}=3$, so $\hat u=\dfrac13(2,2,1)$.
3. $D_{\hat u}\phi=\dfrac{4\times2+1\times2+1\times1}{3}=\dfrac{11}3=$ **3.667**.
:::

**5.** <span class="tag">GATE</span> Practice (NAT). Flux of $\mathbf F=x\hat i+2y\hat j+3z\hat k$ out of a sphere of radius 2.

:::answer
**Reference theorem** (Gauss's divergence theorem): $\displaystyle\oiint\mathbf F\cdot d\mathbf S=\iiint\nabla\cdot\mathbf F\,dV$.

1. $\nabla\cdot\mathbf F=\dfrac{\partial x}{\partial x}+\dfrac{\partial(2y)}{\partial y}+\dfrac{\partial(3z)}{\partial z}=1+2+3=6$ (constant).
2. Volume of the sphere: $\dfrac43\pi r^3=\dfrac43\pi\times8=33.51$ m³.
3. Flux $=6\times33.51=$ **64π $=201.06$**.
:::

**6.** <span class="tag">GATE</span> Practice (NAT). $\oint(-y\,dx+x\,dy)$ round the circle $x^2+y^2=9$.

:::answer
**Reference theorem** (Green's theorem): $\displaystyle\oint(P\,dx+Q\,dy)=\iint\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$, the loop being anticlockwise.

1. $P=-y$, $Q=x$: $\dfrac{\partial Q}{\partial x}=1$, $\dfrac{\partial P}{\partial y}=-1$, so the integrand is $1-(-1)=2$.
2. Area of the circle $=\pi\times3^2=9\pi$.
3. $\oint=2\times9\pi=$ **18π $=56.55$**. (Direct check: $x=3\cos t$, $y=3\sin t$ gives $\int_0^{2\pi}9\,dt=18\pi$ ✓.)
:::

**7.** <span class="tag">IES</span> Practice. Is $\mathbf F=(2xy,\;x^2+2yz,\;y^2)$ conservative? Find the work from $(0,0,0)$ to $(1,1,1)$.

:::answer
**Reference tests:** a field is conservative if $\nabla\times\mathbf F=0$ (in a simply connected region); then $\mathbf F=\nabla\phi$ and the work $\int\mathbf F\cdot d\mathbf r=\phi(B)-\phi(A)$.

1. $\nabla\times\mathbf F$ components: $x$: $\dfrac{\partial F_z}{\partial y}-\dfrac{\partial F_y}{\partial z}=2y-2y=0$; $y$: $\dfrac{\partial F_x}{\partial z}-\dfrac{\partial F_z}{\partial x}=0-0=0$; $z$: $\dfrac{\partial F_y}{\partial x}-\dfrac{\partial F_x}{\partial y}=2x-2x=0$. So **conservative**.
2. Find $\phi$: $\dfrac{\partial\phi}{\partial x}=2xy\Rightarrow\phi=x^2y+g(y,z)$; $\dfrac{\partial\phi}{\partial y}=x^2+2yz\Rightarrow g=y^2z+h(z)$; $\dfrac{\partial\phi}{\partial z}=y^2\Rightarrow h'=0$.
3. $\phi=x^2y+y^2z$.
4. Work $=\phi(1,1,1)-\phi(0,0,0)=2-0=$ **2**.
:::

**8.** <span class="tag">ISRO</span> Practice. Evaluate $\int_0^\infty x^3e^{-2x}dx$.

:::answer
**Reference integral** (Gamma function): $\displaystyle\int_0^\infty x^{n}e^{-ax}dx=\frac{n!}{a^{n+1}}$.

**Derivation by substitution** (as in the printed solution): $u=2x$, $x=u/2$, $dx=du/2$:

1. $\int_0^\infty\left(\frac u2\right)^3e^{-u}\frac{du}2=\frac1{16}\int_0^\infty u^3e^{-u}du=\frac{\Gamma(4)}{16}=\frac{3!}{16}$.
2. $=\dfrac6{16}=$ **0.375**.
3. Check with the formula: $\dfrac{3!}{2^4}=\dfrac6{16}$ ✓.
:::

**9.** <span class="tag">GATE</span> Practice (NAT). Minimise $x^2+y^2$ on the line $x+2y=5$.

:::answer
**Reference method** (Lagrange multipliers: minimise $f$ subject to $g=0$): solve $\nabla f=\lambda\nabla g$ together with $g=0$.

1. $f=x^2+y^2$, $g=x+2y-5$: $\nabla f=(2x,2y)$, $\nabla g=(1,2)$.
2. $2x=\lambda$, $2y=2\lambda\Rightarrow y=2x$.
3. Constraint: $x+2(2x)=5\Rightarrow5x=5\Rightarrow x=1$, $y=2$.
4. $f_{min}=1+4=$ **5**. (Check: the squared distance from the origin to the line is $\dfrac{5^2}{1^2+2^2}=5$ ✓.)
:::

## Concept questions

**Why is the flux of a curl through any closed surface zero?**

:::answer
**Reasoning with the divergence theorem.**
$$\oiint(\nabla\times\mathbf F)\cdot d\mathbf S=\iiint\nabla\cdot(\nabla\times\mathbf F)\,dV$$
1. The identity $\nabla\cdot(\nabla\times\mathbf F)=\dfrac{\partial}{\partial x}\left(\dfrac{\partial F_z}{\partial y}-\dfrac{\partial F_y}{\partial z}\right)+\dots=0$ holds because the mixed second partial derivatives cancel in pairs.
2. So the integral is zero for every closed surface. ∎
3. Physically, a curl field has closed loops (like $\mathbf B=\nabla\times\mathbf A$): what flows into a closed surface flows out.
:::

**Why is a static electric field conservative but an induced one not?**

:::answer
**Reasoning with Faraday's law** (differential form: $\nabla\times\mathbf E=-\dfrac{\partial\mathbf B}{\partial t}$).

1. Static charges: $\partial\mathbf B/\partial t=0$, so $\nabla\times\mathbf E=0$. By Stokes' theorem, $\oint\mathbf E\cdot d\mathbf l=0$: the work round any loop is zero and $\mathbf E=-\nabla V$ exists.
2. With a changing flux, $\oint\mathbf E\cdot d\mathbf l=-\dfrac{d\Phi}{dt}\ne0$. A charge taken round a loop gains energy (as in a transformer or generator), so no single-valued potential exists.
3. Kirchhoff's voltage law holds only for circuits where the flux through the loop is not changing.
:::

**Why can a Taylor series fail although every derivative exists?**

:::answer
**Reasoning with the remainder.** The Taylor series converges to $f$ only if the remainder $R_n(x)\to0$ as $n\to\infty$.

1. Take $f(x)=e^{-1/x^2}$ for $x\ne0$, $f(0)=0$. Every derivative at 0 exists and equals 0 (because $e^{-1/x^2}$ tends to zero faster than any power of $x$).
2. So the Taylor series about 0 is $0+0\cdot x+0\cdot x^2+\dots=0$.
3. But $f(x)>0$ for all $x\ne0$. The series converges, to the wrong function. Functions for which it does work are called analytic (e.g. $e^x$, $\sin x$).
:::

**Why does Lagrange's method set the gradients parallel?**

:::answer
**Reasoning with the geometry of contours.**

1. On the constraint curve $g=0$, move along a tangent $d\mathbf r$: $\nabla g\cdot d\mathbf r=0$ (so $\nabla g$ is normal to the curve).
2. At the optimum the first-order change of $f$ along the curve must vanish: $\nabla f\cdot d\mathbf r=0$ for all tangent moves. So $\nabla f$ is also normal to the curve.
3. Two vectors both normal to the same curve are parallel: $\nabla f=\lambda\nabla g$. Geometrically, a level curve of $f$ just touches the constraint curve (tangent).
:::
