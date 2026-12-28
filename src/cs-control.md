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

**Proof of the four time-response formulas.** Everything follows from the step response of the standard second-order system, so that is derived first. Each box has its own figure above it.

{{fig:cd_splane|The two poles lie on a circle of radius ωn; the angle from the negative real axis is θ = cos⁻¹ζ.}}

:::derive Step response of $\omega_n^2/(s^2+2\zeta\omega_ns+\omega_n^2)$ for $0<\zeta<1$
Symbols: $\omega_n$ natural frequency (rad/s); $\zeta$ damping ratio (no unit); $\omega_d=\omega_n\sqrt{1-\zeta^2}$ damped frequency (rad/s).

1. The unit step has $R(s)=\dfrac1s$.
2. So $C(s)=\dfrac{\omega_n^2}{s\,(s^2+2\zeta\omega_ns+\omega_n^2)}$.
3. Complete the square in the quadratic: $s^2+2\zeta\omega_ns+\omega_n^2=(s+\zeta\omega_n)^2+\omega_n^2(1-\zeta^2)$.
4. Since $\omega_d^2=\omega_n^2(1-\zeta^2)$, this is $(s+\zeta\omega_n)^2+\omega_d^2$.
5. Partial fractions: $C(s)=\dfrac{A}{s}+\dfrac{Bs+D}{(s+\zeta\omega_n)^2+\omega_d^2}$.
6. Multiply both sides by $s$ and put $s=0$: $A=\dfrac{\omega_n^2}{\zeta^2\omega_n^2+\omega_d^2}$.
7. The denominator is $\zeta^2\omega_n^2+\omega_n^2-\zeta^2\omega_n^2=\omega_n^2$, so $A=1$.
8. Clear fractions: $\omega_n^2=\big[(s+\zeta\omega_n)^2+\omega_d^2\big]+(Bs+D)s$.
9. Expand the bracket: $(s+\zeta\omega_n)^2+\omega_d^2=s^2+2\zeta\omega_ns+\omega_n^2$.
10. So $\omega_n^2=s^2+2\zeta\omega_ns+\omega_n^2+Bs^2+Ds$.
11. Compare the $s^2$ terms: $0=1+B$, so $B=-1$.
12. Compare the $s$ terms: $0=2\zeta\omega_n+D$, so $D=-2\zeta\omega_n$.
13. Therefore $C(s)=\dfrac1s-\dfrac{s+2\zeta\omega_n}{(s+\zeta\omega_n)^2+\omega_d^2}$.
14. Split the numerator: $s+2\zeta\omega_n=(s+\zeta\omega_n)+\zeta\omega_n$.
15. Then $C(s)=\dfrac1s-\dfrac{s+\zeta\omega_n}{(s+\zeta\omega_n)^2+\omega_d^2}-\dfrac{\zeta\omega_n}{(s+\zeta\omega_n)^2+\omega_d^2}$.
16. Use $\mathcal L^{-1}\dfrac{s+a}{(s+a)^2+\omega^2}=e^{-at}\cos\omega t$ and $\mathcal L^{-1}\dfrac{\omega}{(s+a)^2+\omega^2}=e^{-at}\sin\omega t$, with $a=\zeta\omega_n$, $\omega=\omega_d$.
17. The last term needs $\omega_d$ in its numerator: $\dfrac{\zeta\omega_n}{(\dots)}=\dfrac{\zeta\omega_n}{\omega_d}\cdot\dfrac{\omega_d}{(\dots)}$.
18. So $c(t)=1-e^{-\zeta\omega_nt}\cos\omega_dt-\dfrac{\zeta\omega_n}{\omega_d}e^{-\zeta\omega_nt}\sin\omega_dt$.
19. Note $\dfrac{\zeta\omega_n}{\omega_d}=\dfrac{\zeta}{\sqrt{1-\zeta^2}}$.
20. Factor: $c(t)=1-\dfrac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}\left[\sqrt{1-\zeta^2}\cos\omega_dt+\zeta\sin\omega_dt\right]$.
21. Define $\theta$ by $\cos\theta=\zeta$; then $\sin\theta=\sqrt{1-\zeta^2}$.
22. The bracket is $\sin\theta\cos\omega_dt+\cos\theta\sin\omega_dt=\sin(\omega_dt+\theta)$.
23. Result: $c(t)=1-\dfrac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}\sin(\omega_dt+\theta)$, $\theta=\cos^{-1}\zeta$.
:::

{{fig:cd_step2|Rise time, peak time, overshoot and the 2 % band for ζ = 0.4, ωn = 1.}}

:::derive Rise time, peak time, overshoot and settling time
1. **Rise time $t_r$** (0 to 100 %): the first time $c(t)=1$.
2. Put $c=1$ in the result above: $\dfrac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}\sin(\omega_dt+\theta)=0$.
3. The exponential never reaches zero, so $\sin(\omega_dt+\theta)=0$.
4. The first positive solution is $\omega_dt_r+\theta=\pi$.
5. Solve: $t_r=\dfrac{\pi-\theta}{\omega_d}=\dfrac{\pi-\cos^{-1}\zeta}{\omega_d}$.
6. **Peak time $t_p$**: maxima and minima occur where $\dfrac{dc}{dt}=0$.
7. Differentiate: $\dfrac{dc}{dt}=-\dfrac1{\sqrt{1-\zeta^2}}\Big[-\zeta\omega_ne^{-\zeta\omega_nt}\sin(\omega_dt+\theta)+\omega_de^{-\zeta\omega_nt}\cos(\omega_dt+\theta)\Big]$.
8. Factor out $e^{-\zeta\omega_nt}$: the bracket is $\omega_n\big[-\zeta\sin(\omega_dt+\theta)+\sqrt{1-\zeta^2}\cos(\omega_dt+\theta)\big]$.
9. Substitute $\zeta=\cos\theta$, $\sqrt{1-\zeta^2}=\sin\theta$: $-\cos\theta\sin(\omega_dt+\theta)+\sin\theta\cos(\omega_dt+\theta)=-\sin(\omega_dt)$.
10. So $\dfrac{dc}{dt}=\dfrac{\omega_n}{\sqrt{1-\zeta^2}}e^{-\zeta\omega_nt}\sin\omega_dt$.
11. This is zero when $\omega_dt=\pi,2\pi,\dots$; the first is the overshoot peak: $t_p=\dfrac\pi{\omega_d}$.
12. **Overshoot**: evaluate $c$ at $t_p$: $\sin(\pi+\theta)=-\sin\theta=-\sqrt{1-\zeta^2}$.
13. $c(t_p)=1+\dfrac{e^{-\zeta\omega_n\pi/\omega_d}}{\sqrt{1-\zeta^2}}\sqrt{1-\zeta^2}=1+e^{-\zeta\omega_n\pi/\omega_d}$.
14. Since $\dfrac{\zeta\omega_n}{\omega_d}=\dfrac\zeta{\sqrt{1-\zeta^2}}$: $M_p=c(t_p)-1=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$.
15. **Settling time $t_s$**: the output stays within a band $\delta$ of 1 when the envelope $\dfrac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}\le\delta$ (the sine is at most 1).
16. For $\delta=0.02$ and moderate $\zeta$, $\sqrt{1-\zeta^2}\approx1$, so $e^{-\zeta\omega_nt_s}=0.02$.
17. Take logs: $\zeta\omega_nt_s=-\ln0.02=3.91\approx4$.
18. So $t_s=\dfrac4{\zeta\omega_n}$ (2 %).
19. For $\delta=0.05$: $-\ln0.05=3.00$, so $t_s=\dfrac3{\zeta\omega_n}$ (5 %).
:::

## Steady-state error (unity feedback, stable)

| Input | Type 0 | Type 1 | Type 2 |
|---|---|---|---|
| step | $1/(1+K_p)$ | 0 | 0 |
| ramp | ∞ | $1/K_v$ | 0 |
| parabola | ∞ | ∞ | $1/K_a$ |

$K_p=\lim G$, $K_v=\lim sG$, $K_a=\lim s^2G$ as $s\to0$.

{{fig:pf_ramp|A type-1 system following a ramp: the error settles at the constant 1/Kv.}}

:::derive Why the error table has these entries
Symbols: $G(s)$ open-loop transfer function; $R(s)$ input; $E(s)$ error; $e_{ss}$ steady-state error; type $N$ = number of poles of $G$ at $s=0$.

1. Unity feedback: $E=R-C$ and $C=GE$.
2. So $E=R-GE$, i.e. $E(1+G)=R$.
3. Hence $E(s)=\dfrac{R(s)}{1+G(s)}$.
4. The final value theorem needs $sE(s)$ to have no poles on or right of the imaginary axis (stable loop). Then $e_{ss}=\lim_{s\to0}sE(s)=\lim_{s\to0}\dfrac{sR(s)}{1+G(s)}$.
5. Write $G(s)=\dfrac{K\,(\dots)}{s^N(\dots)}$, with the brackets tending to 1 as $s\to0$. So $G(s)\to\dfrac K{s^N}$.
6. **Step**, $R=\dfrac1s$: $e_{ss}=\lim\dfrac{1}{1+G}=\dfrac1{1+G(0)}$.
7. Type 0: $G(0)=K_p$ finite, so $e_{ss}=\dfrac1{1+K_p}$.
8. Type 1 or 2: $G(0)=\infty$, so $e_{ss}=0$.
9. **Ramp**, $R=\dfrac1{s^2}$: $e_{ss}=\lim\dfrac{s\cdot\frac1{s^2}}{1+G}=\lim\dfrac{1}{s+sG}=\lim\dfrac1{s+sG(s)}$.
10. As $s\to0$ the term $s\to0$, so $e_{ss}=\dfrac1{\lim sG}=\dfrac1{K_v}$.
11. Type 0: $sG\to0$, so $K_v=0$ and $e_{ss}=\infty$.
12. Type 1: $sG\to K$, so $e_{ss}=\dfrac1K$.
13. Type 2: $sG\to\infty$, so $e_{ss}=0$.
14. **Parabola**, $R=\dfrac1{s^3}$: $e_{ss}=\lim\dfrac{s\cdot\frac1{s^3}}{1+G}=\lim\dfrac1{s^2+s^2G}=\dfrac1{K_a}$ with $K_a=\lim s^2G$.
15. Types 0, 1: $s^2G\to0$, so $e_{ss}=\infty$. Type 2: $s^2G\to K$, so $e_{ss}=\dfrac1K$.
:::

## Stability

**Routh–Hurwitz:** number of sign changes in the first column = number of right half-plane roots. A zero row means roots symmetric about the origin; use the auxiliary equation.

**Root locus** ($1+KG H=0$, $P$ poles, $Z$ zeros):

- branches $=P$; start at poles, end at zeros or infinity;
- on the real axis where the number of poles and zeros to the right is odd;
- asymptote angles $(2q+1)180^\circ/(P-Z)$; centroid $(\sum p-\sum z)/(P-Z)$;
- breakaway where $dK/ds=0$.

**Nyquist:** $Z=N+P$, with $N$ clockwise encirclements of $-1$ and $P$ open-loop RHP poles; stable when $Z=0$.

**Bode:** gain margin $=-|GH|_{dB}$ at phase crossover; phase margin $=180^\circ+\angle GH$ at gain crossover. Both positive for a stable minimum-phase system. Second order: $PM\approx100\zeta$ degrees; resonant peak $M_r=\dfrac1{2\zeta\sqrt{1-\zeta^2}}$ at $\omega_r=\omega_n\sqrt{1-2\zeta^2}$ ($\zeta<0.707$).

**Proofs of the stability rules above.** Each proof has its own figure above it.

{{fig:cd_stabpoles|Pole locations in the s-plane and the behaviour each gives.}}

:::derive Necessary condition: all coefficients present and of one sign
Symbols: $P(s)=a_ns^n+\dots+a_0$ the characteristic polynomial; $r_i$ its roots.

1. A real polynomial factors into real linear factors $(s+a)$ and real quadratic factors $(s^2+bs+c)$.
2. A root in the left half plane at $s=-a$, $a>0$, gives the factor $(s+a)$ with positive coefficients.
3. A left-half-plane pair $-\alpha\pm j\beta$, $\alpha>0$, gives $(s+\alpha)^2+\beta^2=s^2+2\alpha s+\alpha^2+\beta^2$: all three coefficients positive.
4. Multiply polynomials whose coefficients are all positive: every coefficient of the product is a sum of products of positive numbers, so it is positive.
5. So a stable system has all coefficients positive (taking $a_n>0$).
6. The converse is false. Example: $s^3+s^2+2s+8=(s+2)(s^2-s+4)$ has all coefficients positive but roots $-2$ and $0.5\pm j1.94$.
:::

{{fig:pf_cubic|The stable region of the cubic s3+3s2+a1s+a0.}}

:::derive Second and third order: the exact conditions
1. **Second order** $a_2s^2+a_1s+a_0$, $a_2>0$. Roots $s=\dfrac{-a_1\pm\sqrt{a_1^2-4a_2a_0}}{2a_2}$.
2. If $a_1^2<4a_2a_0$ the roots are complex with real part $-\dfrac{a_1}{2a_2}$: negative iff $a_1>0$.
3. If $a_1^2\ge4a_2a_0$ the roots are real; $\sqrt{a_1^2-4a_2a_0}<a_1$ when $a_0>0$, so both numerators are negative iff $a_1>0$, $a_0>0$.
4. So the quadratic is stable iff all coefficients are positive.
5. **Third order** $s^3+a_2s^2+a_1s+a_0$ with all $a_i>0$. For $s\ge0$ every term is positive, so there is no non-negative real root; the real root is negative, $-p$ with $p>0$.
6. Factor: $(s+p)(s^2+bs+c)=s^3+(p+b)s^2+(c+pb)s+pc$.
7. Match: $a_2=p+b$, $a_1=c+pb$, $a_0=pc$. Since $a_0,p>0$: $c>0$.
8. Compute $a_2a_1-a_0=(p+b)(c+pb)-pc$.
9. Expand: $pc+p^2b+bc+pb^2-pc=b\,(p^2+pb+c)$.
10. Rewrite the bracket: $p^2+pb+c=p(p+b)+c=pa_2+c>0$.
11. So $a_2a_1-a_0=b\,(pa_2+c)$ has the sign of $b$.
12. The quadratic factor $s^2+bs+c$ is stable iff $b>0$ (step 4 above, with $c>0$).
13. Hence the cubic is stable iff $a_2,a_1,a_0>0$ and $a_2a_1>a_0$.
:::

{{fig:pf_routh|The Routh array: each row is built from the two rows above.}}

:::derive Where the Routh array comes from
1. Write $P(s)=a_0s^n+a_1s^{n-1}+a_2s^{n-2}+\dots$. Row 1 holds $a_0,a_2,a_4,\dots$ and row 2 holds $a_1,a_3,a_5,\dots$.
2. Eliminate the leading term using row 2: $P_1(s)=P(s)-\dfrac{a_0}{a_1}\,s\,\big(a_1s^{n-1}+a_3s^{n-3}+\dots\big)$.
3. The $s^n$ term cancels. The $s^{n-2}$ coefficient becomes $a_2-\dfrac{a_0a_3}{a_1}$.
4. So the new row has $b_1=\dfrac{a_1a_2-a_0a_3}{a_1}$, $b_2=\dfrac{a_1a_4-a_0a_5}{a_1}$, and so on: each entry is $-\dfrac1{\text{pivot}}\begin{vmatrix}\text{two rows above, first column}\\\text{and the next column}\end{vmatrix}$.
5. Repeating this elimination with the last two rows gives every further row; the pivots are the first-column entries.
6. **Check with the cubic** $a_0s^3+a_1s^2+a_2s+a_3$: $b_1=\dfrac{a_1a_2-a_0a_3}{a_1}$, and the first column is $a_0,a_1,b_1,a_3$.
7. All positive iff $a_1a_2>a_0a_3$: the same condition proved in the previous box.
8. **Counting theorem.** For a general order the number of sign changes in this column equals the number of roots in the right half plane. The proof uses the Sturm/Cauchy-index argument on the even and odd parts of $P(j\omega)$ and is long; it is proved fully above only for orders 2 and 3, and the general statement is the standard theorem (Routh 1877, Hurwitz 1895).
:::

{{fig:cd_rl_asym|Asymptotes: straight lines at equal angles from one point on the real axis.}}

:::derive Root-locus rules: branches, ends, asymptotes, centroid
Symbols: $G(s)H(s)=\dfrac{N(s)}{D(s)}$, $D$ of degree $P$ (poles), $N$ of degree $Z$ (zeros); $K>0$.

1. The closed-loop poles satisfy $1+KGH=0$, i.e. $D(s)+KN(s)=0$.
2. This polynomial has degree $\max(P,Z)$, so it has that many roots: **the number of branches is $P$** when $P\ge Z$.
3. At $K=0$: $D(s)=0$, so the branches **start at the open-loop poles**.
4. As $K\to\infty$: divide by $K$: $N(s)+\dfrac1KD(s)=0\to N(s)=0$. $Z$ branches **end at the zeros**.
5. The other $P-Z$ branches cannot stop at a finite point, so they go to infinity.
6. **Angle condition.** $KGH=-1$ means $\angle GH=(2q+1)180^\circ$ and $K|GH|=1$.
7. For large $|s|$: $GH\approx\dfrac1{s^{P-Z}}$.
8. Put $s=\rho e^{j\phi}$: $\angle GH=-(P-Z)\phi=(2q+1)180^\circ$ (mod $360^\circ$).
9. So $\phi=\dfrac{(2q+1)180^\circ}{P-Z}$: the **asymptote angles**.
10. **Centroid.** Write $D=s^P+d_1s^{P-1}+\dots$ with $d_1=-\sum p_i$, and $N=s^Z+n_1s^{Z-1}+\dots$ with $n_1=-\sum z_i$.
11. For large $s$: $\dfrac ND=\dfrac{s^Z(1+n_1/s+\dots)}{s^P(1+d_1/s+\dots)}\approx s^{-m}\left[1+\dfrac{n_1-d_1}{s}\right]$, with $m=P-Z$ (using $\dfrac1{1+d_1/s}\approx1-\dfrac{d_1}s$).
12. The asymptotes radiate from one point $\sigma_A$, so far away the locus behaves like $(s-\sigma_A)^{-m}$ with $m=P-Z$: $(s-\sigma_A)^{-m}=s^{-m}\left(1-\dfrac{\sigma_A}s\right)^{-m}\approx s^{-m}\left(1+\dfrac{m\sigma_A}s\right)$.
13. Match the coefficients of $\dfrac1s$: $m\sigma_A=n_1-d_1$.
14. Substitute $n_1=-\sum z_i$, $d_1=-\sum p_i$: $\sigma_A=\dfrac{-\sum z_i+\sum p_i}{P-Z}$.
15. Centroid $\sigma_A=\dfrac{\sum p_i-\sum z_i}{P-Z}$. ✓
:::

{{fig:pf_realaxis|A test point on the real axis: the angles of complex pairs cancel; each real pole or zero to its right contributes 180.}}

:::derive The real-axis rule
1. Take a test point $s_0$ on the real axis. The angle condition needs $\sum\angle(s_0-z_i)-\sum\angle(s_0-p_i)=(2q+1)180^\circ$.
2. A complex pole or zero comes with its conjugate. Their vectors to $s_0$ have angles $+\phi$ and $-\phi$, which add to zero.
3. A real pole or zero **to the left** of $s_0$: the vector $s_0-p$ points along $+\sigma$, angle $0^\circ$.
4. A real pole or zero **to the right**: the vector points along $-\sigma$, angle $180^\circ$.
5. So the sum is $180^\circ\times(\text{zeros to the right})-180^\circ\times(\text{poles to the right})$.
6. This is an odd multiple of $180^\circ$ iff (zeros + poles to the right) is odd.
7. Therefore $s_0$ lies on the locus iff the count of real poles plus zeros to its right is odd. ✓
:::

{{fig:cd_rl_break|A break-away point: two branches meet and leave the axis.}}

:::derive Break-away points satisfy $dK/ds=0$
1. On the locus $K=-\dfrac{D(s)}{N(s)}$.
2. A break-away point is a repeated root of $F(s)=D+KN$ for that $K$.
3. A repeated root satisfies both $F=0$ and $\dfrac{dF}{ds}=0$: $D'+KN'=0$.
4. Substitute $K=-\dfrac DN$: $D'-\dfrac{DN'}{N}=0$, i.e. $D'N-DN'=0$.
5. Now differentiate $K=-\dfrac DN$: $\dfrac{dK}{ds}=-\dfrac{D'N-DN'}{N^2}$.
6. So step 4 is exactly $\dfrac{dK}{ds}=0$. ✓
7. Not every root is a break-away point: keep only those on the locus (the real-axis rule) with $K>0$.
:::

{{fig:cd_rlcircle|Root loci of a loop with the same poles, with and without an added pole and zero.}}

:::derive Adding a pole pushes the locus right; adding a zero pulls it left
1. Asymptote angles are $\dfrac{(2q+1)180^\circ}{P-Z}$. Adding a pole raises $P-Z$ by one: the angle falls (for example from $\pm90^\circ$ to $\pm60^\circ$), so the branches lean toward the right half plane.
2. Adding a zero lowers $P-Z$: the angle rises (for example from $\pm60^\circ$ to $\pm90^\circ$), leaning toward the left.
3. **Example, extra pole.** $\dfrac K{s(s+1)}$: characteristic polynomial $s^2+s+K$, stable for all $K>0$.
4. Add a pole at $-2$: $s(s+1)(s+2)+K=s^3+3s^2+2s+K$. Condition $a_2a_1>a_0$: $3\times2>K$, so stable only for $K<6$.
5. At $K=6$ the roots are on the imaginary axis: $s^2=-2$ gives $\pm j1.414$.
6. **Example, extra zero.** $\dfrac{K(s+3)}{s(s+1)}$: $s^2+s+Ks+3K=s^2+(1+K)s+3K$: all coefficients positive for all $K>0$, stable for all $K$.
:::

{{fig:cd_nyqcont|The Nyquist contour: the imaginary axis closed by a large semicircle in the right half plane.}}

:::derive The Nyquist criterion $Z=N+P$
Symbols: $F(s)=1+G(s)H(s)$; $Z$ zeros of $F$ in the right half plane (= closed-loop poles there); $P$ poles of $F$ in the right half plane (= open-loop poles there); $N$ clockwise encirclements.

1. Argument principle: as $s$ goes once clockwise round a closed contour, $F(s)$ encircles the origin clockwise $N_F=Z-P$ times, where $Z$ and $P$ are the zeros and poles of $F$ inside the contour.
2. Take the contour as the whole imaginary axis closed by a semicircle of infinite radius: it encloses the entire right half plane.
3. The poles of $F=1+GH$ are the poles of $GH$, so $P$ is the number of open-loop right-half-plane poles.
4. The zeros of $F$ are the roots of $1+GH=0$: the closed-loop poles. So $Z$ is the number of closed-loop right-half-plane poles.
5. $F$ encircling the origin is the same as $GH=F-1$ encircling the point $-1$.
6. So $N$ (clockwise encirclements of $-1$ by $GH$) $=Z-P$.
7. Hence $Z=N+P$. Stability needs $Z=0$, i.e. $N=-P$: $P$ anticlockwise encirclements.
:::

{{fig:cd_gmpm|Gain margin and phase margin on the Nyquist and Bode plots.}}

:::derive Why positive GM and PM mean stability (minimum-phase loop)
Symbols: $\omega_{pc}$ phase-crossover frequency ($\angle GH=-180^\circ$); $\omega_{gc}$ gain-crossover frequency ($|GH|=1$).

1. A minimum-phase loop has $P=0$, so stability needs $N=0$: the plot must not encircle $-1$.
2. At $\omega_{pc}$ the plot crosses the negative real axis at the point $-|GH(j\omega_{pc})|$.
3. If $|GH|<1$ there, the crossing is between $0$ and $-1$: no encirclement. In dB this is $-|GH|_{dB}>0$: $GM>0$.
4. If $|GH|>1$ there, the crossing is to the left of $-1$: the plot encircles $-1$, unstable. $GM<0$.
5. At $\omega_{gc}$ the plot is on the unit circle at angle $\angle GH=-180^\circ+PM$.
6. $PM>0$ puts that point just short of the negative real axis (below it), so the unit-circle crossing is before the plot reaches $-1$.
7. Together the two conditions say the plot passes the negative axis inside the unit circle: stable.
:::

## Compensators and PID

| | Lead | Lag |
|---|---|---|
| Zero and pole | zero nearer origin | pole nearer origin |
| Effect | more bandwidth, faster, more PM | less steady-state error, slower |
| Like | PD, high pass | PI, low pass |

Lead $G_c=\dfrac{1+aTs}{1+Ts}$, $a>1$: $\sin\phi_m=\dfrac{a-1}{a+1}$ at $\omega_m=\dfrac1{T\sqrt a}$.

**PID:** P speeds up, I removes offset, D adds damping. Ziegler–Nichols from ultimate gain $K_u$, period $T_u$: $K_p=0.6K_u$, $T_i=T_u/2$, $T_d=T_u/8$.

**Proofs for the compensator table and the PID line.**

{{fig:cd_leadnet|A passive lead network: R1 in parallel with C1, in series with R2 across the output.}}

:::derive Lead network and its transfer function
Symbols: $R_1,R_2$ resistances ($\Omega$); $C_1$ capacitance (F); $T=R_1C_1$ (s); $\alpha=\dfrac{R_2}{R_1+R_2}<1$.

1. The series arm is $Z_1=\dfrac{R_1}{1+sR_1C_1}$ ($R_1$ in parallel with $1/sC_1$).
2. Voltage divider: $\dfrac{V_o}{V_i}=\dfrac{R_2}{R_2+Z_1}$.
3. Substitute $Z_1$: $\dfrac{R_2}{R_2+\dfrac{R_1}{1+sR_1C_1}}$.
4. Multiply numerator and denominator by $(1+sR_1C_1)$: $\dfrac{R_2(1+sR_1C_1)}{R_2(1+sR_1C_1)+R_1}$.
5. Denominator: $R_2+sR_1R_2C_1+R_1=(R_1+R_2)+sR_1R_2C_1$.
6. Divide through by $(R_1+R_2)$: $\dfrac{V_o}{V_i}=\dfrac{R_2}{R_1+R_2}\cdot\dfrac{1+sR_1C_1}{1+s\dfrac{R_1R_2}{R_1+R_2}C_1}$.
7. With $T=R_1C_1$ and $\alpha T=\dfrac{R_2}{R_1+R_2}R_1C_1=\dfrac{R_1R_2C_1}{R_1+R_2}$ ✓: $\dfrac{V_o}{V_i}=\alpha\,\dfrac{1+sT}{1+\alpha sT}$.
8. The factor $\alpha$ is a loss that an amplifier of gain $1/\alpha$ restores; the compensator is $\dfrac{1+sT}{1+\alpha sT}$.
:::

{{fig:cd_lead|Phase and magnitude of the lead network: the phase peaks at the geometric mean of the corners.}}

:::derive Maximum phase lead $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$ at $\omega_m=\dfrac1{T\sqrt\alpha}$
1. $G_c(j\omega)=\dfrac{1+j\omega T}{1+j\alpha\omega T}$.
2. Phase: $\phi=\tan^{-1}(\omega T)-\tan^{-1}(\alpha\omega T)$.
3. Use $\tan(A-B)=\dfrac{\tan A-\tan B}{1+\tan A\tan B}$: $\tan\phi=\dfrac{\omega T-\alpha\omega T}{1+\alpha\omega^2T^2}=\dfrac{(1-\alpha)x}{1+\alpha x^2}$, with $x=\omega T$.
4. Maximise $f(x)=\dfrac{(1-\alpha)x}{1+\alpha x^2}$: $f'(x)=(1-\alpha)\dfrac{(1+\alpha x^2)-x(2\alpha x)}{(1+\alpha x^2)^2}$.
5. The numerator: $1+\alpha x^2-2\alpha x^2=1-\alpha x^2$. Set to zero: $x_m=\dfrac1{\sqrt\alpha}$.
6. So $\omega_m=\dfrac1{T\sqrt\alpha}$: the geometric mean of the corner frequencies $\dfrac1T$ and $\dfrac1{\alpha T}$, since $\sqrt{\dfrac1T\cdot\dfrac1{\alpha T}}=\dfrac1{T\sqrt\alpha}$.
7. Value: $\tan\phi_m=\dfrac{(1-\alpha)/\sqrt\alpha}{1+1}=\dfrac{1-\alpha}{2\sqrt\alpha}$.
8. $\sin\phi_m=\dfrac{\tan\phi_m}{\sqrt{1+\tan^2\phi_m}}$, and $1+\dfrac{(1-\alpha)^2}{4\alpha}=\dfrac{4\alpha+1-2\alpha+\alpha^2}{4\alpha}=\dfrac{(1+\alpha)^2}{4\alpha}$.
9. So $\sin\phi_m=\dfrac{(1-\alpha)/(2\sqrt\alpha)}{(1+\alpha)/(2\sqrt\alpha)}=\dfrac{1-\alpha}{1+\alpha}$. ✓
10. In the page's other form $\dfrac{1+aTs}{1+Ts}$, $a>1$, put $\alpha=\dfrac1a$: $\sin\phi_m=\dfrac{a-1}{a+1}$ and $\omega_m=\dfrac1{T\sqrt a}$.
11. Magnitude at $\omega_m$: $\sqrt{\dfrac{1+x_m^2}{1+\alpha^2x_m^2}}=\sqrt{\dfrac{1+1/\alpha}{1+\alpha}}=\dfrac1{\sqrt\alpha}$ (a gain of $\dfrac1{\sqrt\alpha}$ is added at the crossover).
:::

:::answer
**Reference equations:** $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$, $\omega_m=\dfrac1{T\sqrt\alpha}$.

**Problem.** A lead network must add $45^\circ$ at $\omega_m=10$ rad/s. Find $\alpha$ and $T$.

1. $\sin45^\circ=0.7071=\dfrac{1-\alpha}{1+\alpha}$.
2. $0.7071(1+\alpha)=1-\alpha$.
3. $0.7071+0.7071\alpha=1-\alpha$.
4. $1.7071\alpha=0.2929$.
5. $\alpha=$ **0.1716**.
6. $T=\dfrac1{\omega_m\sqrt\alpha}=\dfrac1{10\times0.4142}=$ **0.2414 s**.
7. Check: corners $\dfrac1T=4.14$ and $\dfrac1{\alpha T}=24.1$ rad/s; $\sqrt{4.14\times24.1}=10.0$ ✓.
:::

{{fig:cd_lagphase|Phase and magnitude of the lag network.}}

:::derive Lag network: why it cuts steady-state error
Symbols: $R_1,R_2,C$; $T=R_2C$; $\beta=\dfrac{R_1+R_2}{R_2}>1$.

1. The network: $R_1$ in series, then $R_2$ in series with $C$ across the output.
2. Divider: $\dfrac{V_o}{V_i}=\dfrac{R_2+\frac1{sC}}{R_1+R_2+\frac1{sC}}$.
3. Multiply numerator and denominator by $sC$: $\dfrac{1+sR_2C}{1+s(R_1+R_2)C}$.
4. With $T=R_2C$ and $\beta T=(R_1+R_2)C$: $G_c=\dfrac{1+sT}{1+\beta sT}$.
5. DC gain: $G_c(0)=1$. High-frequency gain: $\dfrac{T}{\beta T}=\dfrac1\beta$.
6. Phase: $\tan^{-1}\omega T-\tan^{-1}\beta\omega T<0$; the same steps as the lead give $\sin\phi=\dfrac{1-\beta}{1+\beta}$ at $\omega=\dfrac1{T\sqrt\beta}$ (lag).
7. **Accuracy.** Put the lag in a type-1 loop with an amplifier $K_c=\beta$ (so the high-frequency gain stays 1 and the crossover is unchanged).
8. At low frequency the loop gain is multiplied by $K_cG_c(0)=\beta$, so $K_v^{new}=\beta K_v$.
9. $e_{ss}=\dfrac1{K_v}$ is divided by $\beta$.
10. Placing the corners well below $\omega_{gc}$ keeps the phase lag at the crossover small, so the transient is little changed.
:::

{{fig:cd_pid|The three terms of a PID controller acting on the error.}}

:::derive PID: the three terms and what each does
Symbols: $e$ error; $K_p$ proportional gain; $T_i$ integral time (s); $T_d$ derivative time (s).

1. $u(t)=K_pe+\dfrac{K_p}{T_i}\int e\,dt+K_pT_d\dfrac{de}{dt}$.
2. Laplace transform with zero initial conditions: $G_c(s)=K_p\left(1+\dfrac1{T_is}+T_ds\right)$.
3. **P:** raising $K_p$ raises the loop gain, so $\omega_{gc}$ increases: a faster response, but less margin.
4. **I:** in steady state with constant $u$, $\dfrac{du}{dt}=0$, so $\dfrac{K_p}{T_i}e=0$ (the proportional and derivative terms give no change): $e=0$. The integral term removes the offset.
5. The integrator adds a pole at the origin: the loop type rises by one.
6. **D:** for a plant $\dfrac1{Js^2}$ with $G_c=K_p+K_ds$: $Js^2+K_ds+K_p=0$.
7. Compare with $s^2+2\zeta\omega_ns+\omega_n^2$: $\omega_n^2=\dfrac{K_p}J$ and $2\zeta\omega_n=\dfrac{K_d}{J}$. The derivative gain alone sets the damping.
8. At high frequency $|1+jT_d\omega|$ grows with $\omega$, so D amplifies measurement noise.
:::

{{fig:pf_zn|The Ziegler–Nichols experiment: raise K until the loop oscillates steadily.}}

:::derive Ziegler–Nichols: what is and is not derivable
1. These settings are **empirical**: Ziegler and Nichols (1942) fitted them to many process loops so that the response decays by about one quarter per cycle. They cannot be derived from the loop equations alone.
2. What can be derived is the experiment itself: at the ultimate gain $K_u$ the loop has a pair of poles on the imaginary axis at $\pm j\omega_u$, with period $T_u=\dfrac{2\pi}{\omega_u}$.
3. Then the table is applied: $K_p=0.6K_u$, $T_i=\dfrac{T_u}2$, $T_d=\dfrac{T_u}8$.
:::

:::answer
**Reference equations:** Routh cubic condition (derived above), $\omega_u$ from the auxiliary equation, $T_u=\dfrac{2\pi}{\omega_u}$, $K_p=0.6K_u$, $T_i=\dfrac{T_u}{2}$, $T_d=\dfrac{T_u}{8}$.

**Problem.** Tune a PID for the plant $G=\dfrac{K}{s(s+1)(s+5)}$.

1. Characteristic equation: $s(s+1)(s+5)+K=s^3+6s^2+5s+K=0$.
2. Stability limit: $a_2a_1=a_0$, so $6\times5=K_u$, $K_u=30$.
3. Auxiliary equation from the $s^2$ row: $6s^2+30=0$, so $s^2=-5$ and $\omega_u=\sqrt5=2.236$ rad/s.
4. $T_u=\dfrac{2\pi}{2.236}=2.810$ s.
5. $K_p=0.6\times30=$ **18**.
6. $T_i=\dfrac{2.810}{2}=$ **1.405 s**.
7. $T_d=\dfrac{2.810}{8}=$ **0.351 s**.
8. Check: at $K=30$ the polynomial $s^3+6s^2+5s+30=(s+6)(s^2+5)$, roots $-6,\pm j\sqrt5$ ✓.
:::

## State space

$$\dot x=Ax+Bu,\ y=Cx+Du,\qquad G(s)=C(sI-A)^{-1}B+D,\qquad\phi(t)=e^{At}=\mathcal L^{-1}(sI-A)^{-1}$$

**Kalman tests.** Controllable if rank $[B\ AB\ \dots\ A^{n-1}B]=n$. Observable if rank of $[C;CA;\dots;CA^{n-1}]=n$. Poles are eigenvalues of $A$.

{{fig:cd_ss|The block diagram of ẋ = Ax + Bu, y = Cx + Du.}}

:::derive Transfer function, state transition matrix and poles from the state equations
1. $\dot x=Ax+Bu$, $y=Cx+Du$. Laplace transform with $x(0)=0$: $sX=AX+BU$.
2. Collect $X$: $(sI-A)X=BU$.
3. $X=(sI-A)^{-1}BU$.
4. $Y=CX+DU=\left[C(sI-A)^{-1}B+D\right]U$.
5. So $G(s)=C(sI-A)^{-1}B+D$. ✓
6. Use $(sI-A)^{-1}=\dfrac{\mathrm{adj}(sI-A)}{\lvert sI-A\rvert}$: the denominator of $G$ is $\lvert sI-A\rvert$, so the poles are the eigenvalues of $A$ (unless cancelled by zeros).
7. **State transition matrix.** With $U=0$ and $x(0)\ne0$: $sX-x(0)=AX$, so $X=(sI-A)^{-1}x(0)$.
8. Hence $x(t)=\mathcal L^{-1}\left[(sI-A)^{-1}\right]x(0)=e^{At}x(0)$ and $\Phi(t)=e^{At}$. ✓
:::

{{fig:pf_kalman|Reachable directions: with independent B and AB every state can be reached.}}

:::derive The Kalman rank tests
1. Solution: $x(t)=e^{At}x_0+\int_0^te^{A(t-\tau)}Bu(\tau)\,d\tau$.
2. Cayley–Hamilton: $A$ satisfies its own characteristic equation, so $A^n$ is a combination of $I,A,\dots,A^{n-1}$; so is every higher power.
3. Therefore $e^{A\tau}=\sum_{k=0}^{n-1}\alpha_k(\tau)A^k$ with scalar functions $\alpha_k$.
4. The input part: $\int_0^te^{A(t-\tau)}Bu\,d\tau=\sum_{k=0}^{n-1}A^kB\,\beta_k$, with $\beta_k=\int_0^t\alpha_k(t-\tau)u(\tau)d\tau$.
5. So every reachable state is a combination of the columns of $[B\ AB\ \dots\ A^{n-1}B]$.
6. All states are reachable iff these columns span $n$-dimensional space: rank $n$. ✓ (controllability)
7. **Observability.** With $u=0$: $y(t)=Ce^{At}x_0=\sum_k\alpha_k(t)\,CA^k\,x_0$.
8. The initial state is determined by $y(t)$ iff the only $x_0$ with $CA^kx_0=0$ for all $k<n$ is $x_0=0$.
9. That says the stacked matrix $[C;CA;\dots;CA^{n-1}]$ has zero null space: rank $n$. ✓
10. The transposed form $[C^T\ A^TC^T\ \dots]$ has the same rank, since a matrix and its transpose have equal rank.
:::

## Frequency-response plots

{{fig:bode|Bode plot: slopes add, −20 dB/decade per pole and +20 per zero.}}

{{fig:nyquist|Nyquist (polar) plots for two gains.}}

{{fig:rootlocus|Root locus of the same loop.}}

**Polar plot start and end** (minimum phase, type $k$, $n$ poles, $m$ zeros): starts at angle $-90k^\circ$, ends at $-90(n-m)^\circ$ going to the origin. **Nyquist:** $N=P-Z_{cl}$ counts anticlockwise encirclements of $-1$, with $P$ open-loop right-half-plane poles; stability needs $Z_{cl}=0$, so $N=P$.

{{fig:cd_polar1|Polar plot of 1/(1+j T): a semicircle from 10 to the origin at -90.}}

:::derive Polar plot start and end angles
Symbols: type $k$ = number of poles at the origin; $n$ poles, $m$ zeros ($n>m$).

1. $G(j\omega)=\dfrac{K\prod(1+j\omega T_z)}{(j\omega)^k\prod(1+j\omega T_p)}$.
2. As $\omega\to0$ every bracket $\to1$: $G\to\dfrac K{(j\omega)^k}$.
3. $(j\omega)^k$ has angle $+90k^\circ$, so $G$ has angle $-90k^\circ$.
4. The magnitude $\dfrac K{\omega^k}\to\infty$ for $k>0$ (the plot starts at infinity along that direction), or $K$ for $k=0$.
5. As $\omega\to\infty$ each bracket $1+j\omega T\approx j\omega T$: $G\to\dfrac{K'}{(j\omega)^{n-m}}$ with $n-m$ counting the origin poles too.
6. The angle is $-90(n-m)^\circ$ and the magnitude $\propto\omega^{-(n-m)}\to0$: the plot enters the origin along that angle. ✓
:::

## Non-minimum phase and transport lag

A zero or pole in the right half plane makes a system **non-minimum phase**: the same magnitude curve comes with extra phase lag, and the step response may first go the wrong way.

Transport lag $e^{-sT}$: magnitude 1, phase $-\omega T$ radians. It leaves the gain crossover unchanged and cuts the phase margin by $\omega_{gc}T$.

:::result
$$T_{max}=\frac{PM\ \text{(rad)}}{\omega_{gc}}$$
:::

Padé approximation: $e^{-sT}\approx\dfrac{1-sT/2}{1+sT/2}$, itself non-minimum phase.

{{fig:pf_delay|Phase of a pure delay and of its first-order Padé form.}}

:::derive Transport lag: magnitude, phase, delay margin and Padé form
Symbols: $T$ delay (s); $\omega_{gc}$ gain-crossover frequency (rad/s); $PM$ in radians.

1. $e^{-j\omega T}=\cos\omega T-j\sin\omega T$.
2. Magnitude: $\sqrt{\cos^2\omega T+\sin^2\omega T}=1$. Phase: $-\omega T$ radians.
3. The magnitude is 1, so the gain curve and $\omega_{gc}$ do not change.
4. At $\omega_{gc}$ the phase falls by $\omega_{gc}T$: $PM_{new}=PM-\omega_{gc}T$.
5. The loop is on the edge of instability when $PM_{new}=0$: $T_{max}=\dfrac{PM}{\omega_{gc}}$. ✓
6. **Padé.** Write $e^{-sT}=\dfrac{e^{-sT/2}}{e^{sT/2}}$.
7. Keep two terms of each series: $e^{-sT/2}\approx1-\dfrac{sT}2$ and $e^{sT/2}\approx1+\dfrac{sT}2$.
8. So $e^{-sT}\approx\dfrac{1-sT/2}{1+sT/2}$. ✓
9. On the imaginary axis the numerator and denominator have equal magnitude: $\lvert\cdot\rvert=1$, and the phase is $-2\tan^{-1}\dfrac{\omega T}2=-\omega T+\dfrac{(\omega T)^3}{12}-\dots$, close to $-\omega T$ for small $\omega T$.
10. The zero at $s=+\dfrac2T$ is in the right half plane: the approximation is non-minimum phase, like the delay itself.
:::

:::answer
**Reference equations:** $PM=180^\circ+\angle G(j\omega_{gc})$; $T_{max}=\dfrac{PM\ (\text{rad})}{\omega_{gc}}$.

**Problem.** $G=\dfrac{2}{s(s+1)}$ in a unity loop. Find the largest delay that keeps the loop stable.

1. Gain crossover: $\lvert G\rvert^2=\dfrac4{\omega^2(\omega^2+1)}=1$, so $\omega^4+\omega^2-4=0$.
2. $\omega^2=\dfrac{-1+\sqrt{17}}2=1.5616$, $\omega_{gc}=1.2496$ rad/s.
3. $\angle G=-90^\circ-\tan^{-1}1.2496=-90^\circ-51.33^\circ=-141.33^\circ$.
4. $PM=180^\circ-141.33^\circ=38.67^\circ=0.6749$ rad.
5. $T_{max}=\dfrac{0.6749}{1.2496}=$ **0.540 s**.
:::

## Canonical state-space forms

For $G=\dfrac{b_2s^2+b_1s+b_0}{s^3+a_2s^2+a_1s+a_0}$:

| Form | $A$ | $B$, $C$ |
|---|---|---|
| controllable | $\begin{bmatrix}0&1&0\\0&0&1\\-a_0&-a_1&-a_2\end{bmatrix}$ | $B=[0,0,1]^T$, $C=[b_0,b_1,b_2]$ |
| observable | transpose of the above | $B=[b_0,b_1,b_2]^T$, $C=[0,0,1]$ |
| diagonal (distinct poles) | $\mathrm{diag}(p_i)$ | residues split between $B$ and $C$ |
| Jordan | blocks for repeated poles | |

Controllable iff $\mathrm{rank}[B\;AB\;\dots\;A^{n-1}B]=n$; observable iff $\mathrm{rank}[C;CA;\dots;CA^{n-1}]=n$. $G(s)=C(sI-A)^{-1}B+D$.

**Proof of each row of the table.**

{{fig:pf_canon|Controllable canonical form: a chain of integrators with -ai fed back and bi taken off.}}

:::derive Controllable canonical form
1. $G=\dfrac{Y}{U}=\dfrac{b_2s^2+b_1s+b_0}{s^3+a_2s^2+a_1s+a_0}$.
2. Introduce an intermediate variable $X$ with $U=(s^3+a_2s^2+a_1s+a_0)X$, so $Y=(b_2s^2+b_1s+b_0)X$.
3. Back in the time domain: $\dddot x+a_2\ddot x+a_1\dot x+a_0x=u$ and $y=b_2\ddot x+b_1\dot x+b_0x$.
4. Choose states $x_1=x$, $x_2=\dot x$, $x_3=\ddot x$.
5. Then $\dot x_1=x_2$ and $\dot x_2=x_3$.
6. $\dot x_3=-a_0x_1-a_1x_2-a_2x_3+u$.
7. In matrices: $A=\begin{bmatrix}0&1&0\\0&0&1\\-a_0&-a_1&-a_2\end{bmatrix}$, $B=\begin{bmatrix}0\\0\\1\end{bmatrix}$.
8. $y=b_0x_1+b_1x_2+b_2x_3$: $C=[b_0\ b_1\ b_2]$. ✓
9. **Check** with $G=\dfrac{s+3}{s^2+3s+2}$: $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=[3\ 1]$.
10. $sI-A=\begin{bmatrix}s&-1\\2&s+3\end{bmatrix}$, $\lvert sI-A\rvert=s(s+3)+2=s^2+3s+2$.
11. $(sI-A)^{-1}=\dfrac1{s^2+3s+2}\begin{bmatrix}s+3&1\\-2&s\end{bmatrix}$.
12. $(sI-A)^{-1}B=\dfrac1{s^2+3s+2}\begin{bmatrix}1\\s\end{bmatrix}$.
13. $C(sI-A)^{-1}B=\dfrac{3\cdot1+1\cdot s}{s^2+3s+2}=\dfrac{s+3}{s^2+3s+2}$ ✓.
:::

{{fig:pf_obs|Observable canonical form: the transpose structure.}}

:::derive Observable canonical form
1. $G$ is a scalar, so it equals its own transpose: $G=G^T=\left[C(sI-A)^{-1}B\right]^T=B^T(sI-A^T)^{-1}C^T$.
2. So a second realisation is $A_o=A^T$, $B_o=C^T$, $C_o=B^T$.
3. Transpose the controllable $A$: $A_o=\begin{bmatrix}0&0&-a_0\\1&0&-a_1\\0&1&-a_2\end{bmatrix}$.
4. $B_o=\begin{bmatrix}b_0\\b_1\\b_2\end{bmatrix}$, $C_o=[0\ 0\ 1]$. ✓
5. Equations: $\dot x_1=-a_0x_3+b_0u$, $\dot x_2=x_1-a_1x_3+b_1u$, $\dot x_3=x_2-a_2x_3+b_2u$, $y=x_3$.
6. Each state is observable from $y$ because $y=x_3$ and $\dot x_3$ contains $x_2$, and $\ddot x_3$ contains $x_1$.
:::

{{fig:pf_diag|Diagonal form: n independent first-order branches.}}

:::derive Diagonal and Jordan forms
1. Distinct poles: partial fractions $G(s)=\sum_{i=1}^n\dfrac{k_i}{s-p_i}$ (the $k_i$ are the residues).
2. Each term is a first-order system: $x_i=\dfrac{U}{s-p_i}$ means $\dot x_i=p_ix_i+u$.
3. The output adds the branches: $y=\sum k_ix_i$.
4. So $A=\mathrm{diag}(p_1,\dots,p_n)$, $B=[1\dots1]^T$, $C=[k_1\dots k_n]$. The residue can also be split between $B$ and $C$: any $\beta_i\gamma_i=k_i$.
5. **Jordan block.** A repeated pole gives a term $\dfrac1{(s-p)^2}$.
6. Realise it as two cascaded first-order sections: $x_2=\dfrac U{s-p}$, $x_1=\dfrac{x_2}{s-p}=\dfrac U{(s-p)^2}$.
7. So $\dot x_2=px_2+u$ and $\dot x_1=px_1+x_2$.
8. $A=\begin{bmatrix}p&1\\0&p\end{bmatrix}$: the 1 above the diagonal is the coupling between the two sections. ✓
:::

## Pole placement

{{fig:pf_pplace|State feedback u=r-Kx around the plant.}}

:::derive State feedback $u=r-Kx$
1. Closed loop: $\dot x=(A-BK)x+Br$
2. Write $\lvert sI-A+BK\rvert$ with unknown $K$
3. Set it equal to the desired polynomial
4. Match coefficients
5. Possible for any poles iff $(A,B)$ is controllable
:::

In controllable form $k_i=\alpha_i-a_i$, where $\alpha_i$ are the desired coefficients. **Ackermann:** $K=[0\dots0\,1]\,M_c^{-1}\,\phi_d(A)$. An **observer** estimates unmeasured states; its poles are placed by the dual design, usually faster than the controller's.

{{fig:pf_canon|The companion (controllable) form to which Ackermann's proof reduces the plant.}}

:::derive Pole placement, Ackermann's formula, and why controllability is needed
Symbols: $K$ feedback gain row; $\alpha_i$ coefficients of the desired polynomial $\phi_d(s)=s^n+\alpha_{n-1}s^{n-1}+\dots+\alpha_0$; $M_c=[B\ AB\ \dots\ A^{n-1}B]$.

1. $u=r-Kx$: $\dot x=Ax+B(r-Kx)=(A-BK)x+Br$.
2. The closed-loop poles are the roots of $\lvert sI-A+BK\rvert=0$.
3. **Controllable form, $n=3$:** $BK=\begin{bmatrix}0\\0\\1\end{bmatrix}[k_1\ k_2\ k_3]$ has only a last row.
4. So $A-BK$ keeps the two upper rows and its last row becomes $[-(a_0+k_1)\ \ -(a_1+k_2)\ \ -(a_2+k_3)]$.
5. It is again a companion matrix, so its characteristic polynomial is $s^3+(a_2+k_3)s^2+(a_1+k_2)s+(a_0+k_1)$.
6. Match $\phi_d$: $k_1=\alpha_0-a_0$, $k_2=\alpha_1-a_1$, $k_3=\alpha_2-a_2$. ✓
7. **Ackermann (any controllable $A,B$).** Let $q=[0\dots0\ 1]M_c^{-1}$. Then $qA^kB=0$ for $k<n-1$ and $qA^{n-1}B=1$ (because $qM_c=[0\dots0\ 1]$).
8. Form $T=[q;\ qA;\ \dots;\ qA^{n-1}]$. Then $TB=[0\dots0\ 1]^T$.
9. Rows of $TA$: row $k$ is $qA^{k+1}$, which is row $k+1$ of $T$; the last row is $qA^n=-\sum a_kqA^k$ by Cayley–Hamilton. So $TAT^{-1}$ is the companion matrix: $T$ converts the system to controllable form.
10. There $\tilde K=[\alpha_0-a_0\ \dots\ \alpha_{n-1}-a_{n-1}]$, and in the original states $K=\tilde KT=\sum_k(\alpha_k-a_k)\,qA^k$.
11. Cayley–Hamilton: $\chi_A(A)=A^n+\sum a_kA^k=0$. And $\phi_d(A)=A^n+\sum\alpha_kA^k$.
12. Subtract: $\phi_d(A)=\sum(\alpha_k-a_k)A^k$. So $K=q\,\phi_d(A)=[0\dots0\ 1]\,M_c^{-1}\,\phi_d(A)$. ✓
13. **Why controllability is needed.** If $(A,B)$ is not controllable there is a left eigenvector $w^T$ with $w^TA=\lambda w^T$ and $w^TB=0$.
14. Then $w^T(A-BK)=\lambda w^T-0=\lambda w^T$: the eigenvalue $\lambda$ stays whatever $K$ is. It cannot be moved.
15. **Observer.** $\dot{\hat x}=A\hat x+Bu+L(y-C\hat x)$. The error $e=x-\hat x$ obeys $\dot e=(A-LC)e$.
16. Its poles are those of $A-LC$, whose transpose is $A^T-C^TL^T$: the same problem as state feedback for $(A^T,C^T)$, solvable iff the system is observable.
:::

:::answer
**Reference equations:** $\lvert sI-A+BK\rvert=\phi_d(s)$; Ackermann $K=[0\ 1]M_c^{-1}\phi_d(A)$.

**Problem.** Plant $\dfrac1{s(s+2)}$: $A=\begin{bmatrix}0&1\\0&-2\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$. Place the poles at $-3\pm j4$.

1. Desired polynomial: $(s+3)^2+16=s^2+6s+25$.
2. $A-BK=\begin{bmatrix}0&1\\-k_1&-2-k_2\end{bmatrix}$.
3. $\lvert sI-A+BK\rvert=s(s+2+k_2)+k_1=s^2+(2+k_2)s+k_1$.
4. Match: $2+k_2=6\Rightarrow k_2=4$; $k_1=25$. **$K=[25\ 4]$**.
5. **Check by Ackermann.** $M_c=[B\ AB]=\begin{bmatrix}0&1\\1&-2\end{bmatrix}$, $M_c^{-1}=\begin{bmatrix}2&1\\1&0\end{bmatrix}$.
6. $[0\ 1]M_c^{-1}=[1\ 0]$.
7. $A^2=\begin{bmatrix}0&-2\\0&4\end{bmatrix}$; $\phi_d(A)=A^2+6A+25I=\begin{bmatrix}25&4\\0&17\end{bmatrix}$.
8. $[1\ 0]\phi_d(A)=[25\ 4]$ ✓.
:::

## Compensators at a glance

| | Zero and pole | Gives | Costs |
|---|---|---|---|
| lead $\dfrac{1+sT}{1+\alpha sT}$, $\alpha<1$ | zero nearer origin | phase, bandwidth, speed | high-frequency noise |
| lag $\dfrac{1+sT}{1+\beta sT}$, $\beta>1$ | pole nearer origin | low-frequency gain, accuracy | slower |
| lag–lead | both | both | two sections |

Maximum lead $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$ at $\omega_m=\dfrac1{T\sqrt\alpha}$.

**Lag–lead.** Cascading a lag section with a lead section multiplies the transfer functions, so decibels and degrees add. The lag part ($\beta>1$) raises the low-frequency gain (accuracy); the lead part ($\alpha<1$) adds phase near the crossover. This is the two-section cost in the last row of the table. The lead and lag rows are proved in the *Compensators and PID* proofs above.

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

**Where each point above is proved:** type, error constants → *Steady-state error* proof; $M_p,t_p,t_s$ → *Time-response* proof; Routh → the stability proofs above; root-locus pole/zero effect → *Adding a pole…*; Nyquist and Bode → the proofs above; lead, lag, PI, PD → *Compensators* proofs below; controllability and observability → *State space* proofs below.

## Sensitivity and time-response extras



$$S^T_G=\frac{\partial T/T}{\partial G/G}=\frac1{1+GH},\qquad S^T_H=-\frac{GH}{1+GH}\approx-1$$

Feedback cuts sensitivity to the forward path, but errors in the **sensor** $H$ pass almost directly to the output.

{{fig:cd_dist|The loop used to find how sensitive T is to G and H.}}

:::derive Sensitivity of the closed-loop gain
Symbols: $T=\dfrac G{1+GH}$ closed-loop gain; $S^T_x=\dfrac{\partial T/T}{\partial x/x}$ the sensitivity to a parameter $x$.

1. Definition: $S^T_G=\dfrac GT\dfrac{\partial T}{\partial G}$.
2. Differentiate $T=\dfrac G{1+GH}$ with the quotient rule: $\dfrac{\partial T}{\partial G}=\dfrac{(1+GH)\cdot1-G\cdot H}{(1+GH)^2}$.
3. Simplify the numerator: $1+GH-GH=1$, so $\dfrac{\partial T}{\partial G}=\dfrac1{(1+GH)^2}$.
4. Multiply by $\dfrac GT=\dfrac{G(1+GH)}{G}=1+GH$.
5. $S^T_G=(1+GH)\cdot\dfrac1{(1+GH)^2}=\dfrac1{1+GH}$.
6. For $H$: $\dfrac{\partial T}{\partial H}=\dfrac{-G\cdot G}{(1+GH)^2}=\dfrac{-G^2}{(1+GH)^2}$.
7. Multiply by $\dfrac HT=\dfrac{H(1+GH)}G$.
8. $S^T_H=\dfrac{H(1+GH)}{G}\cdot\dfrac{-G^2}{(1+GH)^2}=-\dfrac{GH}{1+GH}$.
9. When $|GH|\gg1$: $S^T_G\to0$ (good) and $S^T_H\to-1$ (a 1 % sensor error gives about a 1 % output error).
:::

Damped frequency $\omega_d=\omega_n\sqrt{1-\zeta^2}$, pole angle $\theta=\cos^{-1}\zeta$, rise time (0 to 100%) $(\pi-\theta)/\omega_d$. Overshoot depends on $\zeta$ only; $\omega_n$ sets the speed.

## Routh and root locus: the remaining rules

- **Necessary** for stability: every coefficient present and of the same sign. **Sufficient:** no sign change in the first Routh column.
- Zero row: form the auxiliary equation $A(s)$ from the row above, and replace the zero row by the coefficients of $dA/ds$.
- Number of branches $=\max(P,Z)$. A real-axis point is on the locus if the number of real poles plus zeros **to its right** is odd.
- Breakaway or break-in: roots of $dK/ds=0$ that lie on the locus.
- **Angle of departure** from a complex pole $p$: $180^\circ-\sum\angle(p-\text{other poles})+\sum\angle(p-\text{zeros})$. For the **angle of arrival** at a complex zero $z$: $180^\circ-\sum\angle(z-\text{other zeros})+\sum\angle(z-\text{poles})$.

{{fig:cd_departure|The angle of departure from a complex pole p, found from a test point very near p.}}

:::derive Angle of departure and arrival; the zero-row rule
1. Take a test point $s$ very close to a complex pole $p_k$, at angle $\varphi$ from it. The angle condition: $\sum\angle(s-z_i)-\sum\angle(s-p_i)=(2q+1)180^\circ$.
2. As $s\to p_k$ every other vector $s-z_i$, $s-p_i$ ($i\ne k$) becomes $p_k-z_i$, $p_k-p_i$. The vector $s-p_k$ has angle $\varphi$.
3. So $\sum\angle(p_k-z_i)-\sum_{i\ne k}\angle(p_k-p_i)-\varphi=180^\circ$ (mod $360^\circ$).
4. Solve: $\varphi_{dep}=180^\circ-\sum_{i\ne k}\angle(p_k-p_i)+\sum\angle(p_k-z_i)$. ✓
5. For a zero $z_k$ the vector $s-z_k$ is in the numerator: $\varphi+\sum_{i\ne k}\angle(z_k-z_i)-\sum\angle(z_k-p_i)=180^\circ$.
6. So $\varphi_{arr}=180^\circ-\sum_{i\ne k}\angle(z_k-z_i)+\sum\angle(z_k-p_i)$. ✓
7. **Zero row in the Routh array.** A whole row of zeros means the polynomial has a factor $A(s)$ built from the row above (it contains only alternate powers, so $A$ is even).
8. If $A(s_0)=0$ then $A(-s_0)=A(s_0)=0$: the roots of $A$ come in pairs $\pm s_0$, symmetric about the origin.
9. $A(s)$ is also a factor of $P(s)$, so these roots are roots of $P$.
10. To continue the array, replace the zero row by the coefficients of $\dfrac{dA}{ds}$ ($A$ is even, so $A'$ is odd and the elimination can proceed on the pair $A,A'$).
11. Roots on the imaginary axis or symmetric pairs: any sign changes below the zero row count the right-half-plane roots, and the symmetric partners are in the left half plane.
:::

## Frequency response and compensator forms

- Each pole at the origin gives $-20$ dB/dec and $-90^\circ$. A simple pole or zero bends the slope by $-20$ or $+20$ dB/dec at its corner.
- Stable minimum-phase system: GM $>0$ dB, PM $>0$, $\omega_{gc}<\omega_{pc}$.
- Nyquist, counter-clockwise count: $N_{ccw}=P-Z$, so stability needs $N_{ccw}=P$.

{{fig:cd_bode1|A simple pole bends the magnitude slope by -20 dB/dec at its corner.}}

:::derive Bode slopes of poles, zeros and the origin
1. **Pole at the origin:** $G=\dfrac1{j\omega}$, $|G|=\dfrac1\omega$, $20\log|G|=-20\log\omega$ dB.
2. Each decade ($\omega\to10\omega$) subtracts $20$ dB: slope $-20$ dB/dec. The angle of $\dfrac1j$ is $-90^\circ$.
3. **Simple pole** $G=\dfrac1{1+j\omega/\omega_c}$: $|G|=\dfrac1{\sqrt{1+(\omega/\omega_c)^2}}$.
4. For $\omega\ll\omega_c$: $|G|\to1$, $0$ dB (flat).
5. For $\omega\gg\omega_c$: $|G|\to\dfrac{\omega_c}\omega$, $-20\log\dfrac\omega{\omega_c}$: slope $-20$ dB/dec.
6. The two asymptotes meet at $\omega=\omega_c$ (the corner). There the true value is $-20\log\sqrt2=-3.01$ dB.
7. Phase $=-\tan^{-1}\dfrac\omega{\omega_c}$: $0^\circ$ at low frequency, $-45^\circ$ at the corner, $-90^\circ$ at high frequency.
8. A simple zero is the reciprocal: the signs of slope and phase flip ($+20$ dB/dec, $+90^\circ$).
9. Cascaded factors multiply, so decibels and degrees **add**: slopes accumulate at each corner.
10. **Gain–phase link:** for a minimum-phase system a slope of $-20n$ dB/dec over a range goes with a phase near $-90n^\circ$; this is why $-20$ dB/dec through the gain crossover leaves a good phase margin.
:::

| | Form | Note |
|---|---|---|
| Lead | $\dfrac{1+sT}{1+\alpha sT}$, $\alpha<1$ | $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$ at $\omega_m=\dfrac{1}{T\sqrt\alpha}$ |
| Lag | $\dfrac{1+sT}{1+\beta sT}$, $\beta>1$ | pole nearer the origin; raises low-frequency gain |

PI adds a pole at the origin (removes steady error, less margin). PD adds damping but amplifies high-frequency noise.

{{fig:pf_pipd|Phase of PI and PD controllers against frequency.}}

:::derive PI and PD effects
1. $PI=K_p\left(1+\dfrac1{T_is}\right)=K_p\dfrac{1+T_is}{T_is}$: a pole at $s=0$ and a zero at $-\dfrac1{T_i}$.
2. The pole at the origin raises the type by one, so the error constant of the next kind of input becomes infinite and the steady error for that input is zero (see the error-table proof).
3. Phase: $\angle PI=-90^\circ+\tan^{-1}\omega T_i=-\tan^{-1}\dfrac1{\omega T_i}\le0$: a lag at every frequency, so the phase margin falls.
4. $PD=K_p(1+T_ds)$: phase $+\tan^{-1}\omega T_d>0$: adds phase lead and damping.
5. Magnitude $K_p\sqrt{1+\omega^2T_d^2}$ rises without limit with $\omega$: noise at high frequency is amplified.
:::

## State transition matrix properties

$\Phi(t)=e^{At}$: $\;\Phi(0)=I$, $\;\Phi^{-1}(t)=\Phi(-t)$, $\;\Phi(t_1+t_2)=\Phi(t_1)\Phi(t_2)$. Characteristic equation $\lvert sI-A\rvert=0$.

Observability matrix in the other usual form: $Q_o=[C^T\ A^TC^T\ \dots\ (A^T)^{n-1}C^T]$, rank $n$.

{{fig:pf_stm|The state moves from 0 to t1, then to t1+t2.}}

:::derive Properties of $\Phi(t)=e^{At}$
1. Definition: $\Phi(t)=I+At+\dfrac{A^2t^2}{2!}+\dfrac{A^3t^3}{3!}+\dots$
2. $\Phi(0)=I$: put $t=0$: every term after $I$ vanishes.
3. Differentiate the series: $\dot\Phi=A+A^2t+\dfrac{A^3t^2}{2!}+\dots=A\Phi$.
4. **Composition.** $x(t_1)=\Phi(t_1)x(0)$ and starting again from $x(t_1)$, $x(t_1+t_2)=\Phi(t_2)x(t_1)=\Phi(t_2)\Phi(t_1)x(0)$.
5. Also $x(t_1+t_2)=\Phi(t_1+t_2)x(0)$ for every $x(0)$, so $\Phi(t_1+t_2)=\Phi(t_2)\Phi(t_1)$. ($\Phi$ and $A$ commute, so the order is immaterial.)
6. **Inverse.** Put $t_1=t$, $t_2=-t$: $\Phi(t)\Phi(-t)=\Phi(0)=I$, so $\Phi^{-1}(t)=\Phi(-t)$.
7. **Characteristic equation.** For an eigenpair $Av=\lambda v$: $\Phi(t)v=\sum\dfrac{(\lambda t)^k}{k!}v=e^{\lambda t}v$. Each mode behaves as $e^{\lambda t}$ with $\lambda$ a root of $\lvert\lambda I-A\rvert=0$.
8. The other form of the observability matrix has the same rank as $[C;CA;\dots]$, because a matrix and its transpose have the same rank.
:::

## Sample-and-hold transfer functions <span class="tag">PSC / KSEB</span>

A sampled signal is rebuilt by a hold circuit, sampling period $T$.

{{fig:pf_zoh|A zero-order hold turns samples into a staircase.}}

:::derive Zero-order hold and first-order hold
Symbols: $T$ sampling period (s); $x(kT)$ the samples; $h(t)$ the hold's impulse response.

1. The sampler gives an impulse train $x^*(t)=\sum_kx(kT)\,\delta(t-kT)$.
2. The zero-order hold keeps each sample until the next: $x_h(t)=x(kT)$ for $kT\le t<(k+1)T$.
3. This equals passing every impulse through a filter whose output is a rectangle of height 1 and width $T$: $h(t)=u(t)-u(t-T)$.
4. $\mathcal L[u(t)]=\dfrac1s$ and $\mathcal L[u(t-T)]=\dfrac{e^{-Ts}}s$.
5. So $G_{h0}(s)=\dfrac{1-e^{-Ts}}{s}$. ✓
6. **Frequency response.** Put $s=j\omega$: $\dfrac{1-e^{-j\omega T}}{j\omega}$.
7. Factor out $e^{-j\omega T/2}$: $1-e^{-j\omega T}=e^{-j\omega T/2}\left(e^{j\omega T/2}-e^{-j\omega T/2}\right)$.
8. Euler: $e^{jx}-e^{-jx}=2j\sin x$, so the bracket is $2j\sin\dfrac{\omega T}2$.
9. $G_{h0}(j\omega)=e^{-j\omega T/2}\dfrac{2j\sin(\omega T/2)}{j\omega}=e^{-j\omega T/2}\,T\,\dfrac{\sin(\omega T/2)}{\omega T/2}$.
10. So $\lvert G_{h0}\rvert=T\left\lvert\dfrac{\sin(\omega T/2)}{\omega T/2}\right\rvert$ and the phase is $-\dfrac{\omega T}2$ (a delay of half a sample).
11. **First-order hold** (extends the last slope). For a unit impulse at $t=0$ (sample 1, all others 0): on $0\le t<T$ the output is $1+\dfrac tT$; on $T\le t<2T$ it is $0+\dfrac{(0-1)(t-T)}{T}=-\dfrac{t-T}T$; then 0.
12. Express it with steps and ramps: slope $+\dfrac1T$ from $t=0$ (value jumps to 1); at $t=T$ the value jumps by $-2$ and the slope changes by $-\dfrac2T$; at $t=2T$ the value jumps by $+1$ and the slope changes by $+\dfrac1T$.
13. $h(t)=u(t)+\dfrac tTu(t)-2u(t-T)-\dfrac{2(t-T)}Tu(t-T)+u(t-2T)+\dfrac{t-2T}Tu(t-2T)$.
14. Transform: $\dfrac1s+\dfrac1{Ts^2}-\dfrac{2e^{-Ts}}s-\dfrac{2e^{-Ts}}{Ts^2}+\dfrac{e^{-2Ts}}s+\dfrac{e^{-2Ts}}{Ts^2}$.
15. Group: $\dfrac{1-2e^{-Ts}+e^{-2Ts}}{s}+\dfrac{1-2e^{-Ts}+e^{-2Ts}}{Ts^2}=(1-e^{-Ts})^2\left[\dfrac1s+\dfrac1{Ts^2}\right]$.
16. $G_{h1}=\left(\dfrac{1-e^{-Ts}}s\right)^2\dfrac{1+Ts}{T}$. ✓
:::

:::answer
**Reference equations:** $\lvert G_{h0}\rvert=T\left\lvert\dfrac{\sin(\omega T/2)}{\omega T/2}\right\rvert$, $\angle G_{h0}=-\dfrac{\omega T}{2}$.

**Problem.** $T=0.1$ s. Find the gain and phase of the ZOH at half the sampling frequency.

1. $\omega_s=\dfrac{2\pi}T=62.83$ rad/s; half is $\omega=31.42$ rad/s.
2. $\dfrac{\omega T}2=\dfrac{31.42\times0.1}{2}=1.5708=\dfrac\pi2$.
3. $\dfrac{\sin(\pi/2)}{\pi/2}=\dfrac{1}{1.5708}=0.6366$.
4. $\lvert G_{h0}\rvert=0.1\times0.6366=$ **0.0637**, i.e. $0.6366$ of the DC gain $T$ ($-3.92$ dB).
5. Phase $=-1.5708$ rad $=$ **$-90^\circ$**.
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

{{fig:pf_moves|(a) a summing point moved past G; (b) a take-off point moved past G.}}

:::derive Why each block-diagram move needs the block it needs
Symbols: $R$ main input; $X$ second input; $C$ output; $G,G_1,G_2,H$ blocks.

1. **Summing point, before $G$ to after $G$.** Original: $C=G(R\pm X)=GR\pm GX$.
2. After the move the main path gives $GR$; to add $\pm GX$ the $X$ branch must pass through a block $G$. ✓
3. **Summing point, after $G$ to before $G$.** Original: $C=GR\pm X=G\left(R\pm\dfrac XG\right)$.
4. So the $X$ branch must pass through $\dfrac1G$ before it joins the signal that goes into $G$. ✓
5. **Take-off point, before $G$ to after $G$.** Original tap carries $R$. The moved tap is after $G$, where the signal is $C=GR$.
6. To recover $R$: $\dfrac CG=R$, so the tapped branch needs a block $\dfrac1G$. ✓
7. **Take-off point, after $G$ to before $G$.** Original tap carries $C=GR$. The moved tap sees $R$; to recover $GR$ the branch needs a block $G$. ✓
8. **Cascade.** $C=G_2(G_1R)=G_1G_2R$: blocks in series multiply.
9. **Parallel.** $C=G_1R+G_2R=(G_1+G_2)R$: blocks in parallel (joined at a summing point) add.
10. **Negative feedback loop.** $E=R-HC$ and $C=GE$, so $C=G(R-HC)$ and $C(1+GH)=GR$: $\dfrac CR=\dfrac G{1+GH}$.
11. **Positive feedback.** $E=R+HC$, so $C=G(R+HC)$, $C(1-GH)=GR$: $\dfrac CR=\dfrac G{1-GH}$. Hence $\dfrac G{1\pm GH}$ with $+$ for negative feedback. ✓
12. **Two summing points swap.** $R_1+R_2-R_3$ is the same sum in any order, so adjacent summing points may be exchanged.
13. **Summing point and take-off point do not swap freely.** A take-off just after a sum carries $R-X$. Moved before the sum it would carry only $R$, so a correction ($-X$) would have to be added to the tapped branch.
:::

**Gears** (the mechanical transformer), $N$ = number of teeth:

$$\frac{N_1}{N_2}=\frac{r_1}{r_2}=\frac{T_1}{T_2}=\frac{\theta_2}{\theta_1}=\frac{\omega_2}{\omega_1}$$

Inertia and friction move across with the square of the ratio: $J_{eq}=J_1+J_2(N_1/N_2)^2$, $B_{eq}=B_1+B_2(N_1/N_2)^2$. Gear ratio for maximum load acceleration: $n=\sqrt{J_L/J_m}$.

{{fig:pf_gear|Two meshing gears: rim speeds equal, power conserved.}}

:::derive Gear ratios, equivalent inertia and friction, optimum ratio
Symbols: $N_1,N_2$ teeth; $r_1,r_2$ pitch radii (m); $\theta,\omega$ shaft angle (rad) and speed (rad/s); $T$ torque (N m); $J$ inertia (kg m$^2$); $B$ friction (N m s/rad).

1. Teeth have the same pitch (spacing) on both gears, so the number of teeth is proportional to the circumference: $\dfrac{N_1}{N_2}=\dfrac{r_1}{r_2}$.
2. Meshing without slip: the arc lengths moved at the rim are equal, $r_1\theta_1=r_2\theta_2$.
3. So $\dfrac{\theta_2}{\theta_1}=\dfrac{r_1}{r_2}=\dfrac{N_1}{N_2}$, and differentiating, $\dfrac{\omega_2}{\omega_1}=\dfrac{N_1}{N_2}$.
4. Ideal (lossless) gears conserve power: $T_1\omega_1=T_2\omega_2$.
5. So $\dfrac{T_1}{T_2}=\dfrac{\omega_2}{\omega_1}=\dfrac{N_1}{N_2}$. ✓ (the whole chain in the page)
6. **Referring the load to shaft 1.** Load torque: $T_2=J_2\ddot\theta_2+B_2\dot\theta_2$.
7. Torque seen on shaft 1: $T_1=\dfrac{N_1}{N_2}T_2$. Put $\theta_2=\dfrac{N_1}{N_2}\theta_1$ in step 6: $T_1=\dfrac{N_1}{N_2}\left(\dfrac{N_1}{N_2}\right)\left(J_2\ddot\theta_1+B_2\dot\theta_1\right)$.
8. $T_1=\left(\dfrac{N_1}{N_2}\right)^2\left(J_2\ddot\theta_1+B_2\dot\theta_1\right)$.
9. Add shaft 1's own terms: $T=\left[J_1+J_2\left(\dfrac{N_1}{N_2}\right)^2\right]\ddot\theta_1+\left[B_1+B_2\left(\dfrac{N_1}{N_2}\right)^2\right]\dot\theta_1$. ✓
10. **Optimum ratio.** Motor $J_m$ on the shaft with $N_1$, load $J_L$ on the shaft with $N_2$; let $n=\dfrac{N_2}{N_1}$ so $\theta_L=\dfrac{\theta_m}{n}$.
11. Motor torque: $T_m=\left(J_m+\dfrac{J_L}{n^2}\right)\ddot\theta_m$ (step 9 with $\dfrac{N_1}{N_2}=\dfrac1n$).
12. Load acceleration: $\ddot\theta_L=\dfrac{\ddot\theta_m}n=\dfrac{T_m}{nJ_m+J_L/n}$.
13. For the largest $\ddot\theta_L$ (fixed $T_m$) minimise $f(n)=nJ_m+\dfrac{J_L}n$.
14. $f'(n)=J_m-\dfrac{J_L}{n^2}=0\Rightarrow n=\sqrt{\dfrac{J_L}{J_m}}$. ✓ At this ratio the motor inertia equals the load inertia seen at the motor ($J_m=J_L/n^2$): impedance matching.
:::

:::answer
**Reference equations:** $f(n)=nJ_m+\dfrac{J_L}{n}$; $n_{opt}=\sqrt{J_L/J_m}$; $\ddot\theta_L=\dfrac{T_m}{f(n)}$.

**Problem.** $J_m=0.01$ kg m$^2$, $J_L=1$ kg m$^2$. Find the best ratio and compare with $n=5$ and $n=20$.

1. $n_{opt}=\sqrt{\dfrac{1}{0.01}}=$ **10**.
2. $f(10)=10\times0.01+\dfrac1{10}=0.1+0.1=0.2$.
3. $f(5)=0.05+0.2=0.25$.
4. $f(20)=0.2+0.05=0.25$.
5. The load acceleration per unit torque is $\dfrac1f$: $5.0$ at $n=10$, against $4.0$ at $n=5$ and $n=20$ ✓ (10 is the best).
:::

## Closed-loop frequency response of the second-order system <span class="tag">GATE</span> <span class="tag">IES</span>

:::result
$$M_r=\frac1{2\zeta\sqrt{1-\zeta^2}},\quad\omega_r=\omega_n\sqrt{1-2\zeta^2}\qquad(\zeta<0.707)$$
$$\omega_b=\omega_n\sqrt{1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}}$$
$$\omega_{gc}=\omega_n\sqrt{\sqrt{4\zeta^4+1}-2\zeta^2},\qquad PM=\tan^{-1}\frac{2\zeta}{\sqrt{\sqrt{4\zeta^4+1}-2\zeta^2}}$$
The last two are for unity feedback with $G=\omega_n^2/s(s+2\zeta\omega_n)$; $PM\approx100\zeta$ degrees below about $\zeta=0.6$.
:::

For $\zeta\ge0.707$ there is no resonant peak: the magnitude only falls.

{{fig:pf_mr|Closed-loop magnitude of the standard second-order system for three damping ratios.}}

:::derive $M_r$, $\omega_r$, bandwidth, gain crossover and phase margin
Symbols: $u=\omega/\omega_n$ (no unit); $M_r$ resonant peak; $\omega_r$ resonant frequency; $\omega_b$ bandwidth (where $|T|=1/\sqrt2$); $\omega_{gc}$ gain-crossover frequency; PM phase margin.

1. Closed loop: $T(j\omega)=\dfrac{\omega_n^2}{\omega_n^2-\omega^2+j2\zeta\omega_n\omega}=\dfrac1{1-u^2+j2\zeta u}$.
2. Magnitude squared: $|T|^2=\dfrac1{(1-u^2)^2+4\zeta^2u^2}$.
3. The peak of $|T|$ is the minimum of the denominator $f$. Put $v=u^2$: $f(v)=(1-v)^2+4\zeta^2v$.
4. Differentiate: $\dfrac{df}{dv}=-2(1-v)+4\zeta^2$.
5. Set to zero: $-2+2v+4\zeta^2=0$, so $v=1-2\zeta^2$.
6. This is positive only for $\zeta<\dfrac1{\sqrt2}=0.707$. Then $\omega_r=\omega_n\sqrt{1-2\zeta^2}$.
7. Value of $f$ there: $(2\zeta^2)^2+4\zeta^2(1-2\zeta^2)=4\zeta^4+4\zeta^2-8\zeta^4=4\zeta^2-4\zeta^4$.
8. $f_{min}=4\zeta^2(1-\zeta^2)$, so $M_r=\dfrac1{\sqrt{f_{min}}}=\dfrac1{2\zeta\sqrt{1-\zeta^2}}$.
9. **Bandwidth**: set $|T|^2=\tfrac12$, i.e. $f=2$: $(1-v)^2+4\zeta^2v=2$.
10. Expand: $1-2v+v^2+4\zeta^2v-2=0$.
11. Collect: $v^2+(4\zeta^2-2)v-1=0$.
12. Quadratic formula: $v=\dfrac{(2-4\zeta^2)+\sqrt{(4\zeta^2-2)^2+4}}2=1-2\zeta^2+\sqrt{(2\zeta^2-1)^2+1}$.
13. Expand the root: $(2\zeta^2-1)^2+1=4\zeta^4-4\zeta^2+2$.
14. $\omega_b=\omega_n\sqrt{1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}}$.
15. **Gain crossover** for unity feedback with $G=\dfrac{\omega_n^2}{s(s+2\zeta\omega_n)}$: $|G(j\omega)|^2=\dfrac{\omega_n^4}{\omega^2(\omega^2+4\zeta^2\omega_n^2)}$.
16. Set $=1$ and divide by $\omega_n^4$: $v(v+4\zeta^2)=1$, with $v=\omega^2/\omega_n^2$.
17. So $v^2+4\zeta^2v-1=0$.
18. Positive root: $v=-2\zeta^2+\sqrt{4\zeta^4+1}$, so $\omega_{gc}=\omega_n\sqrt{\sqrt{4\zeta^4+1}-2\zeta^2}$.
19. **Phase margin**: $\angle G=-90^\circ-\tan^{-1}\dfrac{\omega}{2\zeta\omega_n}$.
20. $PM=180^\circ+\angle G=90^\circ-\tan^{-1}\dfrac{u_{gc}}{2\zeta}=\tan^{-1}\dfrac{2\zeta}{u_{gc}}$.
21. So $PM=\tan^{-1}\dfrac{2\zeta}{\sqrt{\sqrt{4\zeta^4+1}-2\zeta^2}}$.
:::

{{fig:pf_pmz|Exact phase margin against ζ, with the line PM = 100ζ.}}

:::derive Why $PM\approx100\zeta$ degrees
1. Take $\zeta=0.1$: $4\zeta^4=0.0004$, $\sqrt{1.0004}=1.0002$, $u_{gc}^2=1.0002-0.02=0.9802$, $u_{gc}=0.990$.
2. $PM=\tan^{-1}\dfrac{0.2}{0.990}=\tan^{-1}0.2020=11.4^\circ$ (rule: $10^\circ$).
3. Take $\zeta=0.5$: $4\zeta^4=0.25$, $\sqrt{1.25}=1.1180$, $u_{gc}^2=1.1180-0.5=0.6180$, $u_{gc}=0.786$.
4. $PM=\tan^{-1}\dfrac{1.0}{0.786}=\tan^{-1}1.272=51.8^\circ$ (rule: $50^\circ$).
5. Take $\zeta=0.6$: $4\zeta^4=0.5184$, $\sqrt{1.5184}=1.2322$, $u_{gc}^2=1.2322-0.72=0.5122$, $u_{gc}=0.7157$.
6. $PM=\tan^{-1}\dfrac{1.2}{0.7157}=\tan^{-1}1.677=59.2^\circ$ (rule: $60^\circ$).
7. The straight line is a fit to this curve, good to about $2^\circ$ up to $\zeta=0.6$. It is a rule of thumb, not an identity.
:::

## M circles, N circles and Nichols chart <span class="tag">IES</span>

For unity feedback put $G(j\omega)=x+jy$.

{{fig:pf_mn|M circles (green) and N circles (red) in the G(jω) plane.}}

:::derive M circles and N circles
Symbols: $G(j\omega)=x+jy$; $M=\lvert T\rvert$ closed-loop magnitude; $N=\tan\alpha$ with $\alpha=\angle T$ the closed-loop phase.

1. Unity feedback: $T=\dfrac G{1+G}$, so $M=\dfrac{\lvert x+jy\rvert}{\lvert1+x+jy\rvert}$.
2. Square: $M^2=\dfrac{x^2+y^2}{(1+x)^2+y^2}$.
3. Cross-multiply: $M^2\left[(1+x)^2+y^2\right]=x^2+y^2$.
4. Expand: $M^2(1+2x+x^2+y^2)=x^2+y^2$.
5. Collect terms: $(M^2-1)(x^2+y^2)+2M^2x+M^2=0$.
6. For $M\ne1$ divide by $(M^2-1)$: $x^2+y^2+\dfrac{2M^2}{M^2-1}x+\dfrac{M^2}{M^2-1}=0$.
7. Complete the square in $x$: $\left(x+\dfrac{M^2}{M^2-1}\right)^2+y^2=\dfrac{M^4}{(M^2-1)^2}-\dfrac{M^2}{M^2-1}$.
8. Right side: $\dfrac{M^4-M^2(M^2-1)}{(M^2-1)^2}=\dfrac{M^2}{(M^2-1)^2}$.
9. A circle with centre $\left(\dfrac{M^2}{1-M^2},0\right)$ and radius $\left\lvert\dfrac M{1-M^2}\right\rvert$. ✓
10. For $M=1$ step 5 becomes $2x+1=0$: the line $x=-\tfrac12$.
11. **N circles.** $\alpha=\angle(x+jy)-\angle(1+x+jy)$, with $\tan\angle(x+jy)=\dfrac yx$ and $\tan\angle(1+x+jy)=\dfrac y{1+x}$.
12. $\tan(A-B)=\dfrac{\tan A-\tan B}{1+\tan A\tan B}$ gives $N=\dfrac{\dfrac yx-\dfrac y{1+x}}{1+\dfrac{y^2}{x(1+x)}}$.
13. Numerator: $\dfrac{y(1+x)-yx}{x(1+x)}=\dfrac y{x(1+x)}$. Denominator: $\dfrac{x(1+x)+y^2}{x(1+x)}$.
14. $N=\dfrac y{x^2+x+y^2}$.
15. Rearrange: $x^2+x+y^2-\dfrac yN=0$.
16. Complete both squares: $\left(x+\dfrac12\right)^2+\left(y-\dfrac1{2N}\right)^2=\dfrac14+\dfrac1{4N^2}$. ✓ Centre $\left(-\tfrac12,\dfrac1{2N}\right)$.
17. Putting $x=0,y=0$ and $x=-1,y=0$ in step 15 gives $0=0$: every N circle passes through $0$ and $-1$.
18. **Nichols chart.** Plot $20\log\lvert G\rvert$ against $\angle G$. Multiplying $G$ by $K$ adds $20\log K$ to every point: the curve slides up or down without changing shape, which is why gain adjustment is easy to read there.
:::

:::answer
**Reference equations:** M-circle centre $\dfrac{M^2}{1-M^2}$, radius $\left\lvert\dfrac{M}{1-M^2}\right\rvert$.

**Problem.** Draw the $M=2$ circle.

1. Centre: $\dfrac{4}{1-4}=-1.3333$.
2. Radius: $\left\lvert\dfrac{2}{1-4}\right\rvert=0.6667$.
3. Real-axis crossings: $-1.3333\pm0.6667=-2.0$ and $-0.6667$.
4. Check by the definition $M=\left\lvert\dfrac x{1+x}\right\rvert$: $x=-2$: $\dfrac{2}{1}=2$ ✓; $x=-0.6667$: $\dfrac{0.6667}{0.3333}=2$ ✓.
:::

:::result
**M circle:** centre $\left(\dfrac{M^2}{1-M^2},0\right)$, radius $\left|\dfrac{M}{1-M^2}\right|$; $M=1$ is the line $x=-\tfrac12$.
**N circle** ($N=\tan\alpha$, closed-loop phase): centre $\left(-\tfrac12,\dfrac1{2N}\right)$, radius $\sqrt{\tfrac14+\dfrac1{4N^2}}$; all pass through $0$ and $-1$.
:::

The circle tangent to the polar plot gives $M_r$. The **Nichols chart** is the same loci redrawn on open-loop dB against phase, so a gain change just slides the curve up or down.

## Dynamic error coefficients <span class="tag">IES</span>

Static constants give the error only for step, ramp or parabola. For a general input, expand $\dfrac{E(s)}{R(s)}=\dfrac1{1+G(s)}=k_0+k_1s+\dfrac{k_2}{2!}s^2+\dots$, so
$$e_{ss}(t)=k_0r(t)+k_1\dot r(t)+\frac{k_2}{2!}\ddot r(t)+\dots$$

{{fig:pf_dyn|The error transfer function E/R=1/(1+G) expanded as a power series in s.}}

:::derive Dynamic error coefficients
1. $E(s)=\dfrac{R(s)}{1+G(s)}$ (derived under the error-constant table above).
2. Expand $\dfrac1{1+G(s)}$ in a Taylor series about $s=0$: $k_0+k_1s+\dfrac{k_2}{2!}s^2+\dots$, where $k_n=\dfrac{d^n}{ds^n}\dfrac1{1+G}\Big|_{s=0}$.
3. Multiply by $R(s)$: $E(s)=k_0R+k_1sR+\dfrac{k_2}{2!}s^2R+\dots$.
4. With zero initial conditions $\mathcal L[\dot r]=sR$ and $\mathcal L[\ddot r]=s^2R$.
5. Take the inverse transform term by term: $e(t)=k_0r+k_1\dot r+\dfrac{k_2}{2!}\ddot r+\dots$ (valid once the transient has died).
6. Link to static constants: $k_0=\dfrac1{1+K_p}$; for type 1, $k_0=0$ and $k_1=\dfrac1{K_v}$.
:::

:::answer
**Reference equations:** $\dfrac ER=\dfrac1{1+G}$; expansion $k_0+k_1s+\dfrac{k_2}{2!}s^2$; $e(t)=k_0r+k_1\dot r+\dfrac{k_2}{2!}\ddot r$.

**Problem.** $G=\dfrac{10}{s(s+2)}$. Find $k_0,k_1,k_2$ and the error for $r=t$.

1. $\dfrac ER=\dfrac1{1+\frac{10}{s(s+2)}}=\dfrac{s(s+2)}{s^2+2s+10}$.
2. Divide numerator and denominator by 10: $\dfrac{(2s+s^2)/10}{1+(2s+s^2)/10}$.
3. Let $x=\dfrac{2s+s^2}{10}=0.2s+0.1s^2$. Then $\dfrac x{1+x}=x-x^2+\dots$.
4. $x^2=0.04s^2+\dots$ (higher powers dropped).
5. $\dfrac ER=0.2s+0.1s^2-0.04s^2=0.2s+0.06s^2$.
6. So $k_0=0$, $k_1=0.2$, $\dfrac{k_2}{2!}=0.06$, $k_2=0.12$.
7. Check: $K_v=\lim sG=\dfrac{10}2=5$, and $\dfrac1{K_v}=0.2=k_1$ ✓.
8. Ramp $r=t$: $\dot r=1$, $\ddot r=0$, so $e_{ss}=0\cdot t+0.2\cdot1=$ **0.2**.
:::

**Relative stability by shifting the axis:** to test whether every pole lies left of $s=-a$, put $s=z-a$ and apply Routh to the polynomial in $z$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| $K$ up (type 1) | ramp error $\times1/K$, usually less damping |
| $\omega_n$ doubled, $\zeta$ fixed | all times halved, overshoot same |
| time constant halved | bandwidth doubled |
| all poles moved left | faster decay |

**Proof of each row.**

{{fig:pf_scale|Same ζ, with ωn = 1 and ωn = 2.}}

:::derive The scaling rules
1. **$\omega_n$ doubled at fixed $\zeta$.** The step response is $c(t)=f(\omega_nt)$: from the derivation above, every $t$ appears only as $\omega_nt$ (in $e^{-\zeta\omega_nt}$ and $\sin(\omega_nt\sqrt{1-\zeta^2}+\theta)$).
2. Replace $\omega_n$ by $2\omega_n$: $c_2(t)=f(2\omega_nt)=c_1(2t)$.
3. The curve reaches each value in half the time: $t_r,t_p,t_s$ halve. $M_p$ depends on $\zeta$ only, so it is unchanged.
4. **$K$ up on $G=\dfrac K{s(s+a)}$, type 1.** $K_v=\lim sG=\dfrac Ka$, so $e_{ss}=\dfrac aK$ falls as $1/K$.
5. Closed loop: $s^2+as+K=0$, so $\omega_n=\sqrt K$ and $2\zeta\omega_n=a$.
6. $\zeta=\dfrac a{2\sqrt K}$: larger $K$ means smaller $\zeta$, so more overshoot.
7. **Time constant halved.** $\dfrac1{1+sT}$ has $|G|=\dfrac1{\sqrt{1+\omega^2T^2}}=\dfrac1{\sqrt2}$ at $\omega=\dfrac1T$, so $\omega_b=\dfrac1T$.
8. Halving $T$ doubles $\omega_b$.
9. **Poles moved left.** A pole at $s=p$ gives a term $e^{pt}$; with $\mathrm{Re}(p)$ more negative it decays faster ($e^{-4t}$ against $e^{-t}$, say).
:::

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

{{fig:pf_rate|Position loop with an inner rate (derivative) feedback sd.}}

:::derive Rate feedback: new damping and ramp error
Symbols: $K$ forward gain; $a$ plant pole (1/s); $d$ rate-feedback gain (s); $T$ closed-loop transfer function.

1. Inner loop: forward path $G=\dfrac K{s(s+a)}$, feedback $sd$ (negative). Using the closed-loop formula $\dfrac G{1+GH}$: $G_i=\dfrac G{1+sdG}$.
2. Substitute $G$: $G_i=\dfrac{\dfrac K{s(s+a)}}{1+\dfrac{sdK}{s(s+a)}}$.
3. Multiply numerator and denominator by $s(s+a)$: $G_i=\dfrac K{s(s+a)+sdK}$.
4. Factor $s$ from the denominator: $G_i=\dfrac K{s\,(s+a+Kd)}$.
5. Outer unity-feedback loop: $T=\dfrac{G_i}{1+G_i}$.
6. Substitute: $T=\dfrac{K}{s(s+a+Kd)+K}$.
7. Expand the denominator: $T=\dfrac K{s^2+(a+Kd)s+K}$.
8. Compare with $s^2+2\zeta\omega_ns+\omega_n^2$: $\omega_n^2=K$, so $\omega_n=\sqrt K$.
9. And $2\zeta\omega_n=a+Kd$, so $\zeta=\dfrac{a+Kd}{2\sqrt K}$: rate feedback raises the damping without changing $\omega_n$.
10. The loop is type 1, so $K_v=\lim_{s\to0}sG_i=\dfrac K{a+Kd}$.
11. $e_{ss,ramp}=\dfrac1{K_v}=\dfrac{a+Kd}K$.
12. The numerator of $T$ is the constant $K$: unlike a PD controller in the forward path, rate feedback adds no zero, so no extra overshoot comes from one.
:::

:::answer
**Reference equations:** $\zeta=\dfrac{a+Kd}{2\sqrt K}$, $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, $e_{ramp}=\dfrac{a+Kd}K$.

**Problem.** $K=16$, $a=2$. Compare $d=0$ and $d=0.25$.

1. $\omega_n=\sqrt{16}=4$ rad/s.
2. $d=0$: $\zeta=\dfrac{2}{2\times4}=0.25$. $M_p=e^{-\pi\times0.25/\sqrt{1-0.0625}}=e^{-0.811}=$ **44.4 %**.
3. $e_{ramp}=\dfrac{2}{16}=$ **0.125**.
4. $d=0.25$: $a+Kd=2+16\times0.25=6$.
5. $\zeta=\dfrac{6}{2\times4}=0.75$. $M_p=e^{-\pi\times0.75/\sqrt{1-0.5625}}=e^{-3.562}=$ **2.8 %**.
6. $e_{ramp}=\dfrac{6}{16}=$ **0.375**: the ramp error is three times larger.
7. Check: $K_v=\dfrac{16}6=2.667$, $\dfrac1{K_v}=0.375$ ✓.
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

{{fig:cd_analogy|Mass–spring–damper and its electrical analogues.}}

:::derive Where the analogy table comes from
Symbols: $M$ mass, $B$ damper, $K$ spring; $x$ displacement; $f$ force; $L,R,C$ inductance, resistance, capacitance; $q$ charge; $\psi$ flux linkage.

1. **Mechanical system:** $M\ddot x+B\dot x+Kx=f(t)$ (forces on the mass add to zero).
2. **Series RLC driven by a voltage $v$:** $L\dfrac{di}{dt}+Ri+\dfrac1C\int i\,dt=v$.
3. Put $i=\dfrac{dq}{dt}$: $L\ddot q+R\dot q+\dfrac1Cq=v$.
4. Compare with step 1 term by term: $x\leftrightarrow q$, $f\leftrightarrow v$, $M\leftrightarrow L$, $B\leftrightarrow R$, $K\leftrightarrow\dfrac1C$, velocity $\dot x\leftrightarrow i$. This is the **force–voltage** analogy. ✓
5. **Parallel RLC driven by a current source $i_s$** (node equation): $C\dfrac{dv}{dt}+\dfrac vR+\dfrac1L\int v\,dt=i_s$.
6. Put $v=\dfrac{d\psi}{dt}$: $C\ddot\psi+\dfrac1R\dot\psi+\dfrac1L\psi=i_s$.
7. Compare with step 1: $x\leftrightarrow\psi$, $f\leftrightarrow i_s$, $M\leftrightarrow C$, $B\leftrightarrow\dfrac1R$, $K\leftrightarrow\dfrac1L$, velocity $\dot x\leftrightarrow v$. This is the **force–current** analogy. ✓
8. The two are duals: voltage and current, series and parallel, $L$ and $C$ exchange roles.
:::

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
