# Control systems

## Transfer functions

{{fig:blockfb|Negative feedback loop.}}

:::derive Closed loop
$E=R-HC$ and $C=GE$, so $C(1+GH)=GR$.
:::

:::result
$$\frac CR=\frac{G}{1+GH},\qquad S^T_G=\frac1{1+GH}$$
:::

**Mason:** $T=\dfrac{\sum P_k\Delta_k}{\Delta}$, $\Delta=1-\sum L_i+\sum L_iL_j-\dots$ (non-touching loops).

## Time response

$$\frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2},\qquad s=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$$

{{fig:step2|Under-damped step response.}}

| Measure | Formula |
|---|---|
| Rise time | $(\pi-\cos^{-1}\zeta)/\omega_d$ |
| Peak time | $\pi/\omega_d$ |
| Overshoot | $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ |
| Settling (2%, 5%) | $4/\zeta\omega_n$, $3/\zeta\omega_n$ |

## Steady-state error (unity feedback, stable)

| Input | Type 0 | Type 1 | Type 2 |
|---|---|---|---|
| step | $1/(1+K_p)$ | 0 | 0 |
| ramp | ∞ | $1/K_v$ | 0 |
| parabola | ∞ | ∞ | $1/K_a$ |

$K_p=\lim G$, $K_v=\lim sG$, $K_a=\lim s^2G$ as $s\to0$.

## Stability

**Routh–Hurwitz:** number of sign changes in the first column = number of right half-plane roots. A zero row means roots symmetric about the origin; use the auxiliary equation.

**Root locus** ($1+KG H=0$, $P$ poles, $Z$ zeros):

- branches $=P$; start at poles, end at zeros or infinity;
- on the real axis where the number of poles and zeros to the right is odd;
- asymptote angles $(2q+1)180^\circ/(P-Z)$; centroid $(\sum p-\sum z)/(P-Z)$;
- breakaway where $dK/ds=0$.

**Nyquist:** $Z=N+P$, with $N$ clockwise encirclements of $-1$ and $P$ open-loop RHP poles; stable when $Z=0$.

**Bode:** gain margin $=-|GH|_{dB}$ at phase crossover; phase margin $=180^\circ+\angle GH$ at gain crossover. Both positive for a stable minimum-phase system. Second order: $PM\approx100\zeta$ degrees; resonant peak $M_r=\dfrac1{2\zeta\sqrt{1-\zeta^2}}$ at $\omega_r=\omega_n\sqrt{1-2\zeta^2}$ ($\zeta<0.707$).

## Compensators and PID

| | Lead | Lag |
|---|---|---|
| Zero and pole | zero nearer origin | pole nearer origin |
| Effect | more bandwidth, faster, more PM | less steady-state error, slower |
| Like | PD, high pass | PI, low pass |

Lead $G_c=\dfrac{1+aTs}{1+Ts}$, $a>1$: $\sin\phi_m=\dfrac{a-1}{a+1}$ at $\omega_m=\dfrac1{T\sqrt a}$.

**PID:** P speeds up, I removes offset, D adds damping. Ziegler–Nichols from ultimate gain $K_u$, period $T_u$: $K_p=0.6K_u$, $T_i=T_u/2$, $T_d=T_u/8$.

## State space

$$\dot x=Ax+Bu,\ y=Cx+Du,\qquad G(s)=C(sI-A)^{-1}B+D,\qquad\phi(t)=e^{At}=\mathcal L^{-1}(sI-A)^{-1}$$

Controllable if rank $[B\ AB\ \dots\ A^{n-1}B]=n$. Observable if rank of $[C;CA;\dots;CA^{n-1}]=n$. Poles are eigenvalues of $A$.

## Practice numericals

**1.** $G=25/(s(s+6))$, unity feedback. Find $\zeta$, $\omega_n$, overshoot.

:::answer
$\omega_n=5$, $\zeta=0.6$, $M_p=9.5\%$.
:::

**2.** For what $K$ is $s^3+6s^2+8s+K=0$ stable?

:::answer
$0<K<48$. At 48 it oscillates at $\sqrt8$ rad/s.
:::

**3.** Unity feedback $G=K/[s(s+2)(s^2+2s+2)]$. $K$ for marginal stability? *(GATE 2014 Paper 2, reworded)*

:::answer
$s^4+4s^3+6s^2+4s+K$. Routh: third row $5,\ K$; next $(20-4K)/5=0$, so $K=5$.
:::

## Interview questions

**What does a pole in the right half plane mean?**

:::answer
A term growing with time: the system is unstable.
:::
