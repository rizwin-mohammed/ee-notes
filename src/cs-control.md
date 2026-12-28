# Control systems

> Step-by-step derivations with figures: [textbook detail page](cs-control-detail.html).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $G(s)$, $H(s)$ | forward and feedback transfer functions |
| $T(s)=G/(1+GH)$ | closed loop (negative feedback) |
| $\zeta$, $\omega_n$, $\omega_d$ | damping ratio, natural and damped frequencies |
| $K$ | loop gain |
| $A,B,C,D$ | state-space matrices |
| GM, PM | gain and phase margins |

Linear time-invariant, single input single output unless stated; unit negative feedback where $H$ is not given.

## The idea first

Feedback measures the result and corrects the difference. It makes a system accurate and tolerant of changes in itself, but the correction arrives with a delay; push too hard and the correction reinforces the error, which is instability.

## Transfer functions

{{fig:blockfb|Negative feedback loop.}}

:::derive Closed loop
1. Summing point: $E=R-HC$
2. Forward path: $C=GE$
3. Substitute $E$: $C=G(R-HC)$
4. Collect $C$: $C(1+GH)=GR$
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

**Kalman tests.** Controllable if rank $[B\ AB\ \dots\ A^{n-1}B]=n$. Observable if rank of $[C;CA;\dots;CA^{n-1}]=n$. Poles are eigenvalues of $A$.

## Frequency-response plots

{{fig:bode|Bode plot: slopes add, −20 dB/decade per pole and +20 per zero.}}

{{fig:nyquist|Nyquist (polar) plots for two gains.}}

{{fig:rootlocus|Root locus of the same loop.}}

**Polar plot start and end** (minimum phase, type $k$, $n$ poles, $m$ zeros): starts at angle $-90k^\circ$, ends at $-90(n-m)^\circ$ going to the origin. **Nyquist:** $N=P-Z_{cl}$ counts anticlockwise encirclements of $-1$, with $P$ open-loop right-half-plane poles; stability needs $Z_{cl}=0$, so $N=P$.

## Non-minimum phase and transport lag

A zero or pole in the right half plane makes a system **non-minimum phase**: the same magnitude curve comes with extra phase lag, and the step response may first go the wrong way.

Transport lag $e^{-sT}$: magnitude 1, phase $-\omega T$ radians. It leaves the gain crossover unchanged and cuts the phase margin by $\omega_{gc}T$.

:::result
$$T_{max}=\frac{PM\ \text{(rad)}}{\omega_{gc}}$$
:::

Padé approximation: $e^{-sT}\approx\dfrac{1-sT/2}{1+sT/2}$, itself non-minimum phase.

## Canonical state-space forms

For $G=\dfrac{b_2s^2+b_1s+b_0}{s^3+a_2s^2+a_1s+a_0}$:

| Form | $A$ | $B$, $C$ |
|---|---|---|
| controllable | $\begin{bmatrix}0&1&0\\0&0&1\\-a_0&-a_1&-a_2\end{bmatrix}$ | $B=[0,0,1]^T$, $C=[b_0,b_1,b_2]$ |
| observable | transpose of the above | $B=[b_0,b_1,b_2]^T$, $C=[0,0,1]$ |
| diagonal (distinct poles) | $\mathrm{diag}(p_i)$ | residues split between $B$ and $C$ |
| Jordan | blocks for repeated poles | |

Controllable iff $\mathrm{rank}[B\;AB\;\dots\;A^{n-1}B]=n$; observable iff $\mathrm{rank}[C;CA;\dots;CA^{n-1}]=n$. $G(s)=C(sI-A)^{-1}B+D$.

## Pole placement

:::derive State feedback $u=r-Kx$
1. Closed loop: $\dot x=(A-BK)x+Br$
2. Write $\lvert sI-A+BK\rvert$ with unknown $K$
3. Set it equal to the desired polynomial
4. Match coefficients
5. Possible for any poles iff $(A,B)$ is controllable
:::

In controllable form $k_i=\alpha_i-a_i$, where $\alpha_i$ are the desired coefficients. **Ackermann:** $K=[0\dots0\,1]\,M_c^{-1}\,\phi_d(A)$. An **observer** estimates unmeasured states; its poles are placed by the dual design, usually faster than the controller's.

## Compensators at a glance

| | Zero and pole | Gives | Costs |
|---|---|---|---|
| lead $\dfrac{1+sT}{1+\alpha sT}$, $\alpha<1$ | zero nearer origin | phase, bandwidth, speed | high-frequency noise |
| lag $\dfrac{1+sT}{1+\beta sT}$, $\beta>1$ | pole nearer origin | low-frequency gain, accuracy | slower |
| lag–lead | both | both | two sections |

Maximum lead $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$ at $\omega_m=\dfrac1{T\sqrt\alpha}$.

## Key points

- Type = poles at origin. Step error $1/(1+K_p)$, ramp $1/K_v$, parabola $1/K_a$.
- $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$; $t_p=\pi/\omega_d$; $t_s=4/\zeta\omega_n$ (2%).
- Routh: sign changes = right-half-plane roots; a zero row means symmetrically placed roots.
- Root locus: branches = poles (if poles ≥ zeros); asymptotes $(2k+1)180^\circ/(P-Z)$.
- Adding a pole pushes the locus right; adding a zero pulls it left.
- Nyquist: $Z=N+P$ ($N$ clockwise encirclements of −1); stable if $Z=0$.
- Bode slope 20 dB/dec per pole or zero. Minimum phase: no right-half-plane zeros or poles.
- Lead: more bandwidth, faster, more noise. Lag: reduces steady error, slower. PI raises type; PD adds damping.
- Controllable if $[B\ AB\ldots]$ has full rank; observable if $[C;CA;\ldots]$ has.

## Sensitivity and time-response extras

$$S^T_G=\frac{\partial T/T}{\partial G/G}=\frac1{1+GH},\qquad S^T_H=-\frac{GH}{1+GH}\approx-1$$

Feedback cuts sensitivity to the forward path, but errors in the **sensor** $H$ pass almost directly to the output.

Damped frequency $\omega_d=\omega_n\sqrt{1-\zeta^2}$, pole angle $\theta=\cos^{-1}\zeta$, rise time (0 to 100%) $(\pi-\theta)/\omega_d$. Overshoot depends on $\zeta$ only; $\omega_n$ sets the speed.

## Routh and root locus: the remaining rules

- **Necessary** for stability: every coefficient present and of the same sign. **Sufficient:** no sign change in the first Routh column.
- Zero row: form the auxiliary equation $A(s)$ from the row above, and replace the zero row by the coefficients of $dA/ds$.
- Number of branches $=\max(P,Z)$. A real-axis point is on the locus if the number of real poles plus zeros **to its right** is odd.
- Breakaway or break-in: roots of $dK/ds=0$ that lie on the locus.
- **Angle of departure** from a complex pole $p$: $180^\circ-\sum\angle(p-\text{other poles})+\sum\angle(p-\text{zeros})$. For the **angle of arrival** at a complex zero $z$: $180^\circ-\sum\angle(z-\text{other zeros})+\sum\angle(z-\text{poles})$.

## Frequency response and compensator forms

- Each pole at the origin gives $-20$ dB/dec and $-90^\circ$. A simple pole or zero bends the slope by $-20$ or $+20$ dB/dec at its corner.
- Stable minimum-phase system: GM $>0$ dB, PM $>0$, $\omega_{gc}<\omega_{pc}$.
- Nyquist, counter-clockwise count: $N_{ccw}=P-Z$, so stability needs $N_{ccw}=P$.

| | Form | Note |
|---|---|---|
| Lead | $\dfrac{1+sT}{1+\alpha sT}$, $\alpha<1$ | $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$ at $\omega_m=\dfrac{1}{T\sqrt\alpha}$ |
| Lag | $\dfrac{1+sT}{1+\beta sT}$, $\beta>1$ | pole nearer the origin; raises low-frequency gain |

PI adds a pole at the origin (removes steady error, less margin). PD adds damping but amplifies high-frequency noise.

## State transition matrix properties

$\Phi(t)=e^{At}$: $\;\Phi(0)=I$, $\;\Phi^{-1}(t)=\Phi(-t)$, $\;\Phi(t_1+t_2)=\Phi(t_1)\Phi(t_2)$. Characteristic equation $\lvert sI-A\rvert=0$.

Observability matrix in the other usual form: $Q_o=[C^T\ A^TC^T\ \dots\ (A^T)^{n-1}C^T]$, rank $n$.

## Sample-and-hold transfer functions <span class="tag">PSC / KSEB</span>

A sampled signal is rebuilt by a hold circuit, sampling period $T$.

:::derive Zero-order hold
1. An impulse gives a pulse of height 1 and width $T$: $h(t)=u(t)-u(t-T)$
2. $G_{h0}(s)=\dfrac{1-e^{-Ts}}s$
:::

:::result
$$G_{h0}=\frac{1-e^{-Ts}}{s},\qquad G_{h1}=\left(\frac{1-e^{-Ts}}s\right)^2\frac{1+Ts}{T}$$
The zero-order hold has $\lvert G\rvert=T\,\lvert\mathrm{sinc}(\omega T/2)\rvert$ and phase $-\omega T/2$: a delay of half a sample.
:::

The zero-order hold keeps the last value (staircase); the first-order hold extends the last slope. ZOH is the usual choice: simpler and with less phase lag.

## Block diagram rules and gear trains <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

| Move | What to insert to keep signals the same |
|---|---|
| summing point from before $G$ to after $G$ | $G$ in the moved input |
| summing point from after $G$ to before $G$ | $1/G$ in the moved input |
| take-off point from before $G$ to after $G$ | $1/G$ in the tapped branch |
| take-off point from after $G$ to before $G$ | $G$ in the tapped branch |
| blocks in cascade, in parallel | product, sum |
| feedback loop | $\dfrac{G}{1\pm GH}$ ($+$ for negative feedback) |

Adjacent summing points may be swapped; a summing point and a take-off point may not be swapped without correction.

**Gears** (the mechanical transformer), $N$ = number of teeth:

$$\frac{N_1}{N_2}=\frac{r_1}{r_2}=\frac{T_1}{T_2}=\frac{\theta_2}{\theta_1}=\frac{\omega_2}{\omega_1}$$

Inertia and friction move across with the square of the ratio: $J_{eq}=J_1+J_2(N_1/N_2)^2$, $B_{eq}=B_1+B_2(N_1/N_2)^2$. Gear ratio for maximum load acceleration: $n=\sqrt{J_L/J_m}$.

## Closed-loop frequency response of the second-order system <span class="tag">GATE</span> <span class="tag">IES</span>

:::result
$$M_r=\frac1{2\zeta\sqrt{1-\zeta^2}},\quad\omega_r=\omega_n\sqrt{1-2\zeta^2}\qquad(\zeta<0.707)$$
$$\omega_b=\omega_n\sqrt{1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}}$$
$$\omega_{gc}=\omega_n\sqrt{\sqrt{4\zeta^4+1}-2\zeta^2},\qquad PM=\tan^{-1}\frac{2\zeta}{\sqrt{\sqrt{4\zeta^4+1}-2\zeta^2}}$$
The last two are for unity feedback with $G=\omega_n^2/s(s+2\zeta\omega_n)$; $PM\approx100\zeta$ degrees below about $\zeta=0.6$.
:::

For $\zeta\ge0.707$ there is no resonant peak: the magnitude only falls.

## M circles, N circles and Nichols chart <span class="tag">IES</span>

For unity feedback put $G(j\omega)=x+jy$.

:::derive Constant-magnitude loci
1. $M=\dfrac{\lvert x+jy\rvert}{\lvert1+x+jy\rvert}$
2. $M^2[(1+x)^2+y^2]=x^2+y^2$
3. Complete the square
:::

:::result
**M circle:** centre $\left(\dfrac{M^2}{1-M^2},0\right)$, radius $\left|\dfrac{M}{1-M^2}\right|$; $M=1$ is the line $x=-\tfrac12$.
**N circle** ($N=\tan\alpha$, closed-loop phase): centre $\left(-\tfrac12,\dfrac1{2N}\right)$, radius $\sqrt{\tfrac14+\dfrac1{4N^2}}$; all pass through $0$ and $-1$.
:::

The circle tangent to the polar plot gives $M_r$. The **Nichols chart** is the same loci redrawn on open-loop dB against phase, so a gain change just slides the curve up or down.

## Dynamic error coefficients <span class="tag">IES</span>

Static constants give the error only for step, ramp or parabola. For a general input, expand $\dfrac{E(s)}{R(s)}=\dfrac1{1+G(s)}=k_0+k_1s+\dfrac{k_2}{2!}s^2+\dots$, so
$$e_{ss}(t)=k_0r(t)+k_1\dot r(t)+\frac{k_2}{2!}\ddot r(t)+\dots$$

**Relative stability by shifting the axis:** to test whether every pole lies left of $s=-a$, put $s=z-a$ and apply Routh to the polynomial in $z$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| $K$ up (type 1) | ramp error $\times1/K$, usually less damping |
| $\omega_n$ doubled, $\zeta$ fixed | all times halved, overshoot same |
| time constant halved | bandwidth doubled |
| all poles moved left | faster decay |

## Practice numericals

**1.** $G=25/(s(s+6))$, unity feedback. Find $\zeta$, $\omega_n$, overshoot.

:::answer
**Reference equations** (standard second-order system, unity feedback, $G=\dfrac{\omega_n^2}{s(s+2\zeta\omega_n)}$):
$$\text{closed loop: }s^2+2\zeta\omega_ns+\omega_n^2=0,\qquad M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}\times100\%$$
1. Closed-loop characteristic equation: $s(s+6)+25=s^2+6s+25=0$.
2. Compare coefficients: $\omega_n^2=25\Rightarrow\omega_n=$ **5 rad/s**. $2\zeta\omega_n=6\Rightarrow\zeta=\dfrac{6}{10}=$ **0.6**.
3. $\dfrac{\pi\zeta}{\sqrt{1-\zeta^2}}=\dfrac{\pi\times0.6}{0.8}=2.356$.
4. $M_p=e^{-2.356}=0.0948=$ **9.5 %**.
:::

**2.** For what $K$ is $s^3+6s^2+8s+K=0$ stable?

:::answer
**Reference method** (Routh–Hurwitz): for $a_3s^3+a_2s^2+a_1s+a_0$, stable iff all coefficients are positive and $a_2a_1>a_3a_0$.

| Row | | |
|---|---|---|
| $s^3$ | 1 | 8 |
| $s^2$ | 6 | $K$ |
| $s^1$ | $\dfrac{6\times8-K}{6}=\dfrac{48-K}{6}$ | 0 |
| $s^0$ | $K$ | |

1. First column all positive: $K>0$ and $\dfrac{48-K}6>0\Rightarrow K<48$.
2. So $0<K<$ **48**.
3. At $K=48$ the $s^1$ row is zero: the auxiliary equation $6s^2+48=0$ gives $s=\pm j\sqrt8=\pm j2.83$ rad/s: sustained oscillation at $\sqrt8$ rad/s.
:::

**3.** Unity feedback $G=K/[s(s+2)(s^2+2s+2)]$. $K$ for marginal stability? *(GATE 2014 Paper 2, reworded)*

:::answer
**Reference method:** the closed-loop characteristic equation is $1+G(s)=0$. Marginal stability: the first element of the $s^1$ row of the Routh array becomes zero.

1. $s(s+2)(s^2+2s+2)=(s^2+2s)(s^2+2s+2)=s^4+2s^3+2s^2+2s^3+4s^2+4s=s^4+4s^3+6s^2+4s$.
2. Characteristic equation: $s^4+4s^3+6s^2+4s+K=0$.
3. Routh array:
   - $s^4$: 1, 6, $K$
   - $s^3$: 4, 4
   - $s^2$: $\dfrac{4\times6-1\times4}{4}=5$, $K$
   - $s^1$: $\dfrac{5\times4-4K}{5}=\dfrac{20-4K}{5}$
   - $s^0$: $K$
4. Marginal stability: $20-4K=0\Rightarrow K=$ **5**.
5. The oscillation frequency from the $s^2$ row: $5s^2+5=0\Rightarrow s=\pm j1$ rad/s.
:::

## Derivative (rate) feedback

For $G=\dfrac{K}{s(s+a)}$ with inner feedback $sd$:
:::derive
1. Inner loop: $\dfrac{K/s(s+a)}{1+sdK/s(s+a)}$
2. Simplify: $\dfrac{K}{s(s+a+Kd)}$
3. Close unity loop: $T=\dfrac{K}{s^2+(a+Kd)s+K}$
4. Compare with $s^2+2\zeta\omega_ns+\omega_n^2$
5. So $\omega_n=\sqrt K$ and $2\zeta\omega_n=a+Kd$
6. Ramp constant: $K_v=\lim sG=K/(a+Kd)$
:::

:::result
$$T=\frac{K}{s^2+(a+Kd)s+K},\qquad\zeta=\frac{a+Kd}{2\sqrt K},\qquad e_{ss,ramp}=\frac{a+Kd}{K}$$
:::
Damping rises but ramp error rises too; raising $K$ as well restores the error.

## Mason's gain formula

$$T=\frac{\sum_kP_k\Delta_k}{\Delta},\qquad\Delta=1-\sum L_i+\sum L_iL_j-\dots$$
(products only of **non-touching** loops; $\Delta_k$ drops loops touching path $k$).

> Every symbol, the six-step procedure and six fully worked examples with figures: [Mason's gain formula in detail](cs-control-detail.html).

## Mechanical analogies

| Mechanical | Force–voltage | Force–current |
|---|---|---|
| force | voltage | current |
| mass M | L | C |
| damper B | R | 1/R |
| spring K | 1/C | 1/L |
| velocity | current | voltage |

## Past exam questions (worked)

<span class="tag">IES 2012</span> Find the range of K for stability: $s(s-1)(s^2+4s+20)+K(s+1)=0$.

:::answer
**Reference method:** expand the characteristic equation $1+G(s)=0$ and apply the Routh test.

1. $s(s-1)(s^2+4s+20)=(s^2-s)(s^2+4s+20)=s^4+4s^3+20s^2-s^3-4s^2-20s=s^4+3s^3+16s^2-20s$.
2. Add $K(s+1)$: $s^4+3s^3+16s^2+(K-20)s+K=0$.
3. Routh array:
   - $s^4$: 1, 16, $K$
   - $s^3$: 3, $K-20$
   - $s^2$: $\dfrac{3\times16-(K-20)}{3}=\dfrac{68-K}{3}$, $K$
   - $s^1$: $\dfrac{\frac{68-K}3(K-20)-3K}{\frac{68-K}3}=\dfrac{(68-K)(K-20)-9K}{68-K}$
   - $s^0$: $K$
4. Conditions: $K>0$; $68-K>0$; and the $s^1$ element $>0$: numerator $(68-K)(K-20)-9K=-K^2+79K-1360>0$.
5. Roots of $K^2-79K+1360=0$: $K=\dfrac{79\pm\sqrt{6241-5440}}{2}=\dfrac{79\pm28.3}{2}$, so $25.35$ and $53.65$.
6. The quadratic is positive between the roots: **25.35 < K < 53.65**. The system is **conditionally stable** (unstable for small and for large $K$), because the open loop has a right-half-plane pole at $s=1$.
:::

<span class="tag">IES 2012 · style</span> Take $G=10/s(s+2)$. Find $\zeta$ and ramp error; then derivative feedback for ζ = 0.8; then the gain that restores the error.

:::answer
**Reference equations:**
$$\omega_n^2=\text{loop gain constant},\quad2\zeta\omega_n=\text{damping term},\quad K_v=\lim_{s\to0}sG(s),\quad e_{ss,ramp}=\frac1{K_v}$$
Derivative (tachometer) feedback adds $ds$ to the feedback path, changing the characteristic equation to $s^2+(2+10d)s+10=0$.

**(i) Original system.**

1. $s^2+2s+10=0$: $\omega_n=\sqrt{10}=3.162$, $2\zeta\omega_n=2\Rightarrow\zeta=\dfrac{2}{2\times3.162}=$ **0.316**.
2. $K_v=\lim sG=\dfrac{10}{2}=5$, so $e_{ss}=\dfrac15=$ **0.2**.

**(ii) Derivative feedback for $\zeta=0.8$.**

3. $2\zeta\omega_n=2\times0.8\times3.162=5.06=2+10d\Rightarrow d=$ **0.306**.
4. $K_v=\dfrac{10}{2+10d}=\dfrac{10}{5.06}$, so $e_{ss}=\dfrac{2+10d}{10}=$ **0.506** (the error rises, the cost of damping).

**(iii) Raise the forward gain to restore $e_{ss}=0.2$ with $\zeta=0.8$.** Let the forward gain constant be $K$ (it was 10): $\omega_n=\sqrt K$, $e_{ss}=\dfrac{2\zeta}{\omega_n}$.

5. $0.2=\dfrac{2\times0.8}{\omega_n}\Rightarrow\omega_n=8$, so $K=\omega_n^2=$ **64** (6.4 times the original 10).
6. $2\zeta\omega_n=12.8=2+Kd\Rightarrow d=\dfrac{10.8}{64}=$ **0.169**.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). $G=1/s(s+1)$ with unity feedback has delay $e^{-sT}$ added. Largest $T$ for stability.

:::answer
**Reference method** (a delay $e^{-sT}$ has $\lvert\cdot\rvert=1$ and phase $-\omega T$; it reduces the phase margin by $\omega_{gc}T$). Stability limit: $PM=\omega_{gc}T$.

1. Gain crossover: $\lvert G(j\omega)\rvert=\dfrac1{\omega\sqrt{\omega^2+1}}=1\Rightarrow\omega^2(\omega^2+1)=1$, i.e. $\omega^4+\omega^2-1=0$.
2. $\omega^2=\dfrac{-1+\sqrt5}{2}=0.618$, so $\omega_{gc}=$ **0.786 rad/s**.
3. Phase of $G$ at $\omega_{gc}$: $-90^\circ-\tan^{-1}0.786=-90^\circ-38.17^\circ=-128.17^\circ$. Phase margin $=180-128.17=51.83^\circ=0.9046$ rad.
4. The delay adds $-\omega_{gc}T$ rad: stable while $\omega_{gc}T<0.9046$.
5. $T_{max}=\dfrac{0.9046}{0.786}=$ **1.15 s**.
:::

**B.** <span class="tag">GATE</span> Practice. $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=[0,1]^T$. Find $K$ to place poles at $-4,-5$.

:::answer
**Reference equations** (state feedback $u=-Kx$, with $K=[k_1,\ k_2]$): the closed-loop matrix is $A-BK$, and its characteristic polynomial must equal the desired one.

1. $A-BK=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}-\begin{bmatrix}0\\1\end{bmatrix}[k_1\ k_2]=\begin{bmatrix}0&1\\-2-k_1&-3-k_2\end{bmatrix}$.
2. $\det(sI-(A-BK))=s^2+(3+k_2)s+(2+k_1)$.
3. Desired poles $-4,-5$: $(s+4)(s+5)=s^2+9s+20$.
4. $3+k_2=9\Rightarrow k_2=6$. $2+k_1=20\Rightarrow k_1=18$.
5. $K=$ **[18, 6]**. (The system is controllable, which is why any poles can be placed.)
:::

**C.** <span class="tag">IES</span> Practice. Maximum phase of $(1+s)/(1+0.2s)$.

:::answer
**Reference equations** (lead network $\dfrac{1+sT}{1+\alpha sT}$, $\alpha<1$):
$$\sin\phi_m=\frac{1-\alpha}{1+\alpha},\qquad\omega_m=\frac{1}{T\sqrt\alpha}$$
**Why.** $\phi(\omega)=\tan^{-1}\omega T-\tan^{-1}\alpha\omega T$. Setting $\dfrac{d\phi}{d\omega}=0$ gives $\omega_m^2=\dfrac1{\alpha T^2}$.

1. $T=1$, $\alpha=0.2$.
2. $\sin\phi_m=\dfrac{1-0.2}{1+0.2}=\dfrac{0.8}{1.2}=0.667$, so $\phi_m=$ **41.8°**.
3. $\omega_m=\dfrac1{1\times\sqrt{0.2}}=\dfrac1{0.4472}=$ **2.24 rad/s**.
:::

## Interview questions

**What does a pole in the right half plane mean?**

:::answer
**Reasoning with the time response.** A pole at $s=p$ contributes a term $e^{pt}$ to the response.

1. A pole in the right half plane has $\operatorname{Re}(p)>0$, so the term $e^{pt}$ **grows** without limit (or oscillates with growing amplitude for a complex pair).
2. Any disturbance, however small, excites it: so the system is **unstable**.
3. Stability needs all poles in the open left half plane; poles on the $j\omega$ axis are marginally stable (sustained oscillation).
:::

**Why is derivative action never used alone?**

:::answer
**Reasoning with the transfer function.** Pure derivative action is $u=K_d\dfrac{de}{dt}$, with transfer function $K_ds$.

1. For a constant error $e=E$ the derivative is zero, so the controller produces no output however large the steady error is: it can not remove an offset.
2. $\lvert K_dj\omega\rvert=K_d\omega$ increases with frequency: high-frequency measurement noise is amplified without limit.
3. So derivative action is added to proportional (and integral) action (PD, PID) to anticipate the trend, usually with a filter, $\dfrac{K_ds}{1+sT_f}$, to limit the noise gain.
:::

**Why can a right-half-plane zero not be cancelled?**

:::answer
**Reasoning.** A cancellation in the product $C(s)G(s)$ removes a factor from the transfer function, but not from the system itself.

1. To cancel a right-half-plane zero at $s=z>0$, the controller would need a pole at the same place: itself an unstable pole $e^{zt}$.
2. In the transfer function from reference to output the factor cancels, but the internal state still has the growing mode. Any small mismatch of parameters, or any disturbance entering elsewhere, excites it, and the signal inside the loop diverges.
3. Only cancellations of left-half-plane poles and zeros are safe. A right-half-plane zero (non-minimum phase) places a fundamental limit on bandwidth, and the response first moves in the wrong direction.
:::
