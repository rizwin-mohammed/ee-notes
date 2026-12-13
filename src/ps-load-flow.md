# Load flow

Load flow finds every bus voltage and angle, and from them line flows and losses, for a given loading in steady state. It is non-linear because powers, not currents, are specified.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $Y_{ik}=G_{ik}+jB_{ik}$ | element of the bus admittance matrix |
| $V_i\angle\delta_i$ | bus voltage |
| $P_i,Q_i$ | net **injected** power (generation minus load) |
| $J$ | Jacobian |
| $Z_{bus}$ | inverse of $Y_{bus}$ |

Balanced three-phase network in per unit, one-phase representation.

## The idea first

Loads are given as powers, not impedances, so the network equations become non-linear. Load flow guesses the voltages, computes how far the powers miss, corrects and repeats.

## A worked Ybus

{{fig:ybus|Three buses with line admittances in pu.}}

## Bus admittance matrix

- $Y_{ii}$ = sum of all admittances connected to bus $i$ (including line charging and shunts).
- $Y_{ik}$ = −(admittance between $i$ and $k$).
- Symmetric, unless there is a phase-shifting transformer. Very sparse in large systems.

If no element goes to ground, every row sums to zero and $Y_{bus}$ is singular.

**Phase-shifting transformer** with complex ratio $t=V_p/V_s$ and admittance $y$ on the secondary side:

$$\begin{bmatrix}I_p\\I_s\end{bmatrix}=\begin{bmatrix}y/|t|^2&-y/t^*\\-y/t&y\end{bmatrix}\begin{bmatrix}V_p\\V_s\end{bmatrix}$$

## Bus types

| Type | Known | Unknown |
|---|---|---|
| Slack | $\lvert V\rvert,\ \delta$ | $P,\ Q$ |
| PV (generator) | $P,\ \lvert V\rvert$ | $Q,\ \delta$ |
| PQ (load) | $P,\ Q$ | $\lvert V\rvert,\ \delta$ |

The slack bus supplies the losses, which are unknown until the solution is found.

## Power flow equations

:::derive Derivation
1. $S_i^*=P_i-jQ_i=V_i^*I_i$
2. $I_i=\sum_kY_{ik}V_k$
3. So $P_i-jQ_i=V_i^*\sum_kY_{ik}V_k$
4. Write $Y_{ik}=G_{ik}+jB_{ik}$, $\delta_{ik}=\delta_i-\delta_k$
5. Separate real and imaginary parts
:::

:::result
$$P_i=\sum_k|V_i||V_k|(G_{ik}\cos\delta_{ik}+B_{ik}\sin\delta_{ik})$$
$$Q_i=\sum_k|V_i||V_k|(G_{ik}\sin\delta_{ik}-B_{ik}\cos\delta_{ik})$$
:::

## Gauss–Seidel

From $I_i=(P_i-jQ_i)/V_i^*=\sum_kY_{ik}V_k$, solve for $V_i$:

$$V_i^{(m+1)}=\frac1{Y_{ii}}\left[\frac{P_i-jQ_i}{V_i^{(m)*}}-\sum_{k<i}Y_{ik}V_k^{(m+1)}-\sum_{k>i}Y_{ik}V_k^{(m)}\right]$$

- Acceleration: $V_{acc}=V^{(m)}+\alpha(V^{(m+1)}-V^{(m)})$, $\alpha\approx1.4$–$1.6$.
- PV bus: first compute $Q_i=-\text{Im}\{V_i^*\sum Y_{ik}V_k\}$, check limits, then update and keep only the angle (reset $|V|$).
- Linear convergence; iterations grow with system size.

## Newton–Raphson

:::derive Idea
1. Take the mismatch at the present estimate
2. Expand in Taylor series
3. Keep first-order terms only
4. Solve the linear equations for the corrections
5. Update and repeat
:::

$$\begin{bmatrix}\Delta P\\\Delta Q\end{bmatrix}=\begin{bmatrix}J_1&J_2\\J_3&J_4\end{bmatrix}\begin{bmatrix}\Delta\delta\\\Delta|V|\end{bmatrix}$$

:::result Size of the Jacobian
With $n$ buses, one slack and $m$ PV buses: $(2n-2-m)\times(2n-2-m)$.
:::

Diagonal terms of $J_1$ and $J_4$:

$$\frac{\partial P_i}{\partial\delta_i}=-Q_i-B_{ii}|V_i|^2,\qquad\frac{\partial Q_i}{\partial|V_i|}=\frac{Q_i}{|V_i|}-B_{ii}|V_i|$$

Quadratic convergence, 3–5 iterations almost regardless of size, but each iteration refactorises the Jacobian. If a PV bus hits a $Q$ limit it becomes PQ and the Jacobian grows by one.

## Decoupled and DC load flow

For transmission lines $X\gg R$, so $P$ depends on angles and $Q$ on magnitudes: $J_2\approx0$, $J_3\approx0$.

:::derive
1. Assume $\cos\delta_{ik}\approx1$
2. $G_{ik}\sin\delta_{ik}\ll B_{ik}$ and $Q_i\ll B_{ii}V_i^2$
3. Then $J_2,J_3\approx0$: P and Q decouple
4. $J_1\approx-V_iB_{ik}V_k$, $J_4\approx-V_iB_{ik}$
5. Divide by $V_i$ and put remaining $V_k=1$
6. Matrices become constant
:::

:::result Fast decoupled load flow
$$\frac{\Delta P}{|V|}=-B'\Delta\delta,\qquad\frac{\Delta Q}{|V|}=-B''\Delta|V|$$
$B'$ and $B''$ are constant, so they are factorised once.
:::

**DC load flow:** $|V|=1$, $R=0$, $\sin\delta\approx\delta$, giving a single linear solve with $P_{ik}=(\delta_i-\delta_k)/X_{ik}$. No $Q$, no losses.

| Method | Memory | Time per iteration | Convergence |
|---|---|---|---|
| Gauss–Seidel | least | small | slow, linear |
| Newton–Raphson | most | large | quadratic, reliable |
| Fast decoupled | moderate | small | fast; poor if $R/X$ high |

For radial distribution networks use backward/forward sweep.

## State estimation

Measurements $z=h(x)+e$ are noisy and redundant. Weighted least squares minimises $J=(z-h(x))^TR^{-1}(z-h(x))$.

:::derive Normal equations
1. Minimise the weighted error $(z-h)^TR^{-1}(z-h)$
2. Set the gradient to zero: $H^TR^{-1}(z-h(x))=0$
3. Linearise $h$ with Jacobian $H$
4. $(H^TR^{-1}H)\Delta x=H^TR^{-1}(z-h(x))$
:::

Bad data is detected by a chi-square test on $J$ (degrees of freedom = measurements − states) and located with the largest normalised residual.

## Counting equations

With $N$ buses, one slack and $M$ PQ buses, there are $N-M-1$ PV buses. Unknowns: angles at all $N-1$ non-slack buses and magnitudes at the $M$ PQ buses, so the number of simultaneous equations is $N+M-1$.

## Z-bus building

| Modification | New $Z_{bus}$ |
|---|---|
| new bus to reference through $z_b$ | add a row and column of zeros with diagonal $z_b$ |
| new bus from old bus $k$ through $z_b$ | copy row and column $k$; diagonal $Z_{kk}+z_b$ |
| old bus $k$ to reference | add as above, then eliminate the new row (Kron) |
| between old buses $j,k$ | $Z-\dfrac{(Z_{col\,j}-Z_{col\,k})(Z_{row\,j}-Z_{row\,k})}{Z_{jj}+Z_{kk}-2Z_{jk}+z_b}$ |

$Y_{bus}$ is sparse; $Z_{bus}$ is full. Load flow uses the first, fault studies the second.

## Network graph and building $Y_{bus}$ from matrices <span class="tag">IES</span> <span class="tag">GATE</span>

Draw each element as a line (**edge**) and each bus as a **node**.

| Term | Meaning (connected graph, $n$ nodes, $e$ edges) |
|---|---|
| tree | $n-1$ edges joining all nodes without a loop; its edges are **twigs** |
| co-tree | the remaining $e-n+1$ edges, the **links** |
| basic loop | one link plus twigs: there are $e-n+1$ |
| basic cut set | one twig plus links: there are $n-1$ |
| bus incidence matrix $A$ | $e\times(n-1)$ (reference node left out); entry $+1$, $-1$ or $0$ by direction |

:::derive Singular transformation
1. Element voltages from bus voltages: $v=AV_{bus}$
2. Element currents: $i=[y]\,v$ (primitive admittance matrix)
3. Current injections: $I_{bus}=A^Ti$
4. So $I_{bus}=A^T[y]AV_{bus}$
:::

:::result
$$Y_{bus}=A^T[y]\,A$$
With no mutual coupling $[y]$ is diagonal and the result is the familiar inspection rule.
:::

## Key points

| Bus | Known | Unknown |
|---|---|---|
| Slack | $\lvert V\rvert,\delta$ | $P,Q$ |
| PV | $P,\lvert V\rvert$ | $Q,\delta$ |
| PQ | $P,Q$ | $\lvert V\rvert,\delta$ |

- Jacobian size for $n$ buses with $m$ PV buses (one slack): $2n-2-m$.
- $Y_{bus}$: diagonal = sum of admittances at the bus; off-diagonal = negative of branch admittance. It is symmetric (without phase shifters) and sparse.
- Sparsity % = zero elements/$n^2$.
- Gauss-Seidel: linear convergence, iterations grow with size. Newton-Raphson: quadratic, iterations nearly independent of size. FDLF: constant matrices, fastest per iteration.
- PV bus hitting a Q limit is treated as PQ.
- Acceleration factor about 1.6.

## Scaling and proportionality

| Change | Effect |
|---|---|
| number of buses up | Newton iterations about same; Gauss–Seidel iterations grow |
| all line impedances $\times k$ | $Y_{bus}\times1/k$, $Z_{bus}\times k$ |
| DC load flow: injections $\times k$ | angles and flows $\times k$ |

## Practice numericals

**1.** A system has 100 buses, 1 slack and 20 PV buses. Jacobian size?

:::answer
$2(100)-2-20=178$, so $178\times178$.
:::

**2.** Three buses, each pair joined by a line of reactance 0.1 pu. Find $Y_{bus}$ elements.

:::answer
Each branch admittance is $-j10$. $Y_{ii}=-j20$, $Y_{ik}=+j10$.
:::

**3.** Two buses, $X=0.2$ pu, both at 1 pu. Bus 2 draws 1 pu. Find its angle by exact and DC methods.

:::answer
Exact: $\sin\delta=PX=0.2$, $\delta=11.54^\circ$ behind bus 1. DC: $\delta=0.2$ rad $=11.46^\circ$.
:::

**4.** One Gauss–Seidel step: bus 2 with $y_{12}=-j5$, $V_1=1.0$, load $P=0.5,\ Q=0.2$, start $V_2=1.0$.

:::answer
$Y_{22}=-j5$, $Y_{21}=j5$. Injection is $-0.5-j0.2$, so $(P-jQ)/V_2^*=-0.5+j0.2$.
$V_2=(-0.5+j0.2-j5)/(-j5)=0.96-j0.10$ pu.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice. For the three-bus figure find $Y_{22}$ and $Y_{33}$.

:::answer
$Y_{22}=-j14$, $Y_{33}=-j9$.
:::

**B.** <span class="tag">GATE</span> Practice (NAT). Two buses, $X=0.1$ pu, both 1.0 pu, bus 2 load $P=1$ pu (DC load flow). Angle of bus 2.

:::answer
$\delta_2=-0.1$ rad $=-5.73^\circ$.
:::

**C.** <span class="tag">IES</span> Practice. A 100-bus system has 1 slack and 20 PV buses. Size of the Newton Jacobian.

:::answer
$99+79=178$ square.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. A 4-bus system has one slack, one PV and two PQ buses. Unknowns in Newton–Raphson?

:::answer
Three angles and two magnitudes: 5.
:::

## Interview questions

**Why do we need a slack bus?**

:::answer
Total generation must equal load plus losses, and losses are unknown beforehand. One bus must be free to supply the balance, and it also sets the angle reference.
:::

**Why does fast decoupled load flow struggle in distribution systems?**

:::answer
$R/X$ is high, so $P$ and $Q$ are strongly coupled to both magnitude and angle.
:::

**Why is a slack bus needed?**

:::answer
Losses are unknown before solving, so one generator must be left free to balance them; it also sets the angle reference.
:::

**Why can P–Q be decoupled?**

:::answer
In high-voltage lines $X\gg R$, so $P$ follows angle and $Q$ follows voltage magnitude.
:::

**Why is Gauss–Seidel accelerated?**

:::answer
Information moves one bus per iteration, so over-relaxing by about 1.6 speeds it up.
:::
