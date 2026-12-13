# Differential equations

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $y'$, $y''$ | $dy/dx$, $d^2y/dx^2$ |
| $D$ | the operator $d/dx$ |
| $y_h$, $y_p$ | complementary (homogeneous) solution; particular integral |
| $m$ | root of the auxiliary equation |
| $W$ | Wronskian |
| $u(x,t)$ | unknown of a partial differential equation |

**Order** is the highest derivative; **degree** is the power of that derivative after removing radicals. An equation is **linear** if $y$ and its derivatives appear only to the first power and are not multiplied together.

## The idea first

A differential equation states a rule for change; solving it gives the history that obeys the rule. A linear system's response is its own natural behaviour (set by the system) plus a forced part (set by the input). Energy-storing elements set the order: one inductor or capacitor gives first order, two independent ones give second order.

## First-order equations <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

| Type | Form | Method |
|---|---|---|
| Separable | $y'=f(x)g(y)$ | $\int dy/g=\int f\,dx$ |
| Homogeneous | $y'=F(y/x)$ | put $y=vx$ |
| Linear | $y'+P(x)y=Q(x)$ | integrating factor |
| Bernoulli | $y'+Py=Qy^n$, $n\ne0,1$ | put $z=y^{1-n}$ |
| Exact | $M\,dx+N\,dy=0$ with $M_y=N_x$ | find $\phi$ with $\phi_x=M$, $\phi_y=N$ |

:::derive The integrating factor
1. Seek $\mu$ so that $\mu y'+\mu Py=(\mu y)'$
2. $(\mu y)'=\mu y'+\mu'y$
3. So $\mu'=\mu P$
4. $\mu=e^{\int P\,dx}$
5. Then $(\mu y)'=\mu Q$; integrate
:::

:::result
$$y\,e^{\int Pdx}=\int Q\,e^{\int Pdx}dx+c$$
:::

**Not exact?** If $(M_y-N_x)/N$ depends on $x$ only, multiply by $e^{\int(M_y-N_x)/N\,dx}$. If $(N_x-M_y)/M$ depends on $y$ only, use $e^{\int(N_x-M_y)/M\,dy}$.

**Existence and uniqueness:** if $f$ and $\partial f/\partial y$ are continuous near the initial point, $y'=f(x,y)$ has exactly one solution there. $y'=y^{1/3}$, $y(0)=0$ has more than one.

## Linear equations with constant coefficients <span class="tag">GATE</span>

For $ay''+by'+cy=f(x)$ the general solution is $y=y_h+y_p$.

:::derive Why exponentials
1. Try $y=e^{mx}$ in the homogeneous equation
2. Each derivative brings down $m$
3. $(am^2+bm+c)e^{mx}=0$
4. So $am^2+bm+c=0$, the auxiliary equation
5. Linearity lets the two solutions be added
:::

| Roots | $y_h$ |
|---|---|
| real, $m_1\ne m_2$ | $c_1e^{m_1x}+c_2e^{m_2x}$ |
| repeated $m$ | $(c_1+c_2x)e^{mx}$ |
| $\alpha\pm j\beta$ | $e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)$ |

:::derive Why a repeated root gives $xe^{mx}$
1. Take roots $m$ and $m+\epsilon$
2. $\dfrac{e^{(m+\epsilon)x}-e^{mx}}{\epsilon}$ is also a solution
3. Let $\epsilon\to0$
4. The limit is $\partial e^{mx}/\partial m=xe^{mx}$
:::

### Particular integral by undetermined coefficients

| Forcing $f(x)$ | Try |
|---|---|
| $ke^{px}$ | $Ae^{px}$ |
| $k\cos qx$ or $k\sin qx$ | $A\cos qx+B\sin qx$ |
| polynomial of degree $n$ | full polynomial of degree $n$ |
| $e^{px}\cos qx$ | $e^{px}(A\cos qx+B\sin qx)$ |

:::trap Exam trigger: resonance
If the trial term already solves the homogeneous equation, multiply it by $x$ (by $x^2$ if it is a double root). For $y''+y=\cos x$ the answer is $y_p=\tfrac x2\sin x$: the amplitude grows without bound.
:::

Operator shortcut: for $f=e^{px}$, $y_p=e^{px}/\Phi(p)$ where $\Phi(D)y=f$, valid if $\Phi(p)\ne0$.

## Variation of parameters <span class="tag">IES</span> <span class="tag">GATE</span>

For $y''+P(x)y'+Q(x)y=R(x)$ with two independent homogeneous solutions $y_1,y_2$. It works for **any** $R$.

:::derive
1. Try $y_p=u_1y_1+u_2y_2$ with $u_1,u_2$ functions of $x$
2. Impose $u_1'y_1+u_2'y_2=0$
3. Then $y_p'=u_1y_1'+u_2y_2'$
4. Substituting in the equation leaves $u_1'y_1'+u_2'y_2'=R$
5. Solve steps 2 and 4 by Cramer's rule
:::

:::result
$$W=y_1y_2'-y_2y_1',\qquad y_p=-y_1\int\frac{y_2R}{W}dx+y_2\int\frac{y_1R}{W}dx$$
:::

The coefficient of $y''$ must be 1 before reading off $R$. $W\ne0$ means the solutions are independent. Abel: $W=c\,e^{-\int Pdx}$.

## Cauchy–Euler equation

$x^2y''+axy'+by=f(x)$, for $x>0$.

:::derive
1. Put $x=e^t$
2. $xy'=\dot y$
3. $x^2y''=\ddot y-\dot y$
4. So $\ddot y+(a-1)\dot y+by=f(e^t)$
5. Constant coefficients: solve in $t$, then put $t=\ln x$
:::

## Laplace method for initial-value problems

$$\mathcal L\{y'\}=sY-y(0),\qquad\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$$

Transform, solve for $Y$ algebraically, split into partial fractions and invert. Initial conditions enter automatically.

## Partial differential equations <span class="tag">IES</span> <span class="tag">GATE</span>

Second order, $Au_{xx}+Bu_{xy}+Cu_{yy}+(\text{lower terms})=0$:

| $B^2-4AC$ | Class | Standard example | Behaviour |
|---|---|---|---|
| $<0$ | elliptic | Laplace $u_{xx}+u_{yy}=0$ | steady state; set by the whole boundary |
| $=0$ | parabolic | heat $u_t=k\,u_{xx}$ | diffusion, smoothing |
| $>0$ | hyperbolic | wave $u_{tt}=c^2u_{xx}$ | travelling disturbances |

:::derive Separation of variables: the heat equation
1. Try $u=X(x)T(t)$, with $u=0$ at $x=0,L$
2. $\dfrac{T'}{kT}=\dfrac{X''}{X}=-p^2$, a constant
3. $X=\sin px$, and $u(L)=0$ forces $p=n\pi/L$
4. $T=e^{-kp^2t}$
5. Superpose and fit the initial shape by Fourier series
:::

:::result
$$u(x,t)=\sum_{n=1}^{\infty}b_n\sin\frac{n\pi x}{L}\,e^{-k(n\pi/L)^2t}$$
:::

**D'Alembert** (wave equation): $u=f(x-ct)+g(x+ct)$, two waves moving in opposite directions. This is the travelling-wave picture of a lossless line.

## Diagrams

{{fig:slopefield|A first-order equation fixes a slope at every point; a solution follows the slopes.}}

{{fig:damping|Unit step responses of a second-order system with the same natural frequency.}}

## Comparison table

| Method | Use when | Limitation |
|---|---|---|
| Undetermined coefficients | constant coefficients; forcing is exponential, sine, polynomial or their products | not for $\tan x$, $\sec x$, $1/x$ |
| Variation of parameters | any forcing | needs $y_1,y_2$ and doable integrals |
| Laplace | initial-value problems, steps and impulses | linear, constant coefficients |
| Separation of variables | linear PDE on a simple region | homogeneous boundary conditions |

## Scaling table

| Change | Effect |
|---|---|
| RC or $L/R$ doubled | first-order response takes twice as long |
| initial condition and input both doubled (linear) | solution doubles |
| rod length $L$ doubled in heat conduction | each mode decays 4 times more slowly |
| wave speed $c$ doubled | the same shape travels twice as fast |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). $y'+2y=4$, $y(0)=0$. Find $y(1)$.

:::answer
$y=2(1-e^{-2x})$, $y(1)=1.729$.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. Solve $(2xy+3)\,dx+(x^2+4y)\,dy=0$.

:::answer
$M_y=2x=N_x$, exact. $\phi=x^2y+3x+2y^2=c$.
:::

**3.** <span class="tag">GATE</span> Practice. $y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$.

:::answer
$m=-1,-2$. $y=2e^{-x}-e^{-2x}$.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). Find $y_p$ at $x=0$ for $y''+4y=8x^2$.

:::answer
Try $Ax^2+Bx+C$: $4A=8$, $B=0$, $2A+4C=0$. $y_p=2x^2-1$, so $-1$.
:::

**5.** <span class="tag">IES</span> Practice. Solve $y''+y=\sec x$ for $\lvert x\rvert<\pi/2$.

:::answer
$y_1=\cos x$, $y_2=\sin x$, $W=1$. $y_p=\cos x\ln(\cos x)+x\sin x$.
:::

**6.** <span class="tag">GATE</span> Practice. Solve $x^2y''-2y=0$.

:::answer
$m(m-1)-2=0$, $m=2,-1$. $y=c_1x^2+c_2/x$.
:::

**7.** <span class="tag">ISRO</span> Practice. Classify $u_{xx}+4u_{xy}+4u_{yy}=0$.

:::answer
$B^2-4AC=16-16=0$: parabolic.
:::

**8.** <span class="tag">GATE</span> Practice (NAT). Series RC, $R=10$ kΩ, $C=100$ µF, 10 V step, capacitor initially uncharged. Time to reach 8 V?

:::answer
$\tau=1$ s. $8=10(1-e^{-t})$, $t=\ln5=1.609$ s.
:::

**9.** <span class="tag">IES</span> Practice. Solve $y'+y/x=y^2$, $x>0$.

:::answer
Bernoulli: $z=1/y$ gives $z'-z/x=-1$. So $z=x(c-\ln x)$ and $y=1/[x(c-\ln x)]$.
:::

## Concept questions

**Why does a second-order circuit oscillate but a first-order one never does?**

:::answer
Oscillation needs energy to pass back and forth between two kinds of store. One store has nowhere to send it.
:::

**Why do complex roots come in pairs?**

:::answer
The coefficients are real, so the conjugate of a root is also a root; together they give a real response.
:::

**Why is the particular integral not affected by initial conditions?**

:::answer
It is fixed by the input. Initial conditions only choose the constants in $y_h$.
:::

**Why is heat flow irreversible in the equation but a lossless wave is not?**

:::answer
The heat equation has a first time derivative, so reversing time changes it. The wave equation has a second derivative and does not change.
:::
