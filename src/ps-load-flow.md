# Load flow

Load flow (power flow) finds every bus voltage and angle for a given loading, in steady state. From those it gives every line flow, every loss and the power the slack generator must supply. It is the basic study behind planning, operation, contingency analysis and stability.

{{fig:lfsys|A three-bus system. The type of each bus decides which two quantities are given and which two are found.}}

## 1. Conventions and symbols

| Symbol | Meaning | Unit |
|---|---|---|
| $n$ | number of buses | none |
| $m$ | number of PV (generator) buses | none |
| $V_i=\lvert V_i\rvert\angle\delta_i$ | voltage of bus $i$ | pu, rad (or degrees) |
| $\delta_{ik}=\delta_i-\delta_k$ | angle difference between buses $i$ and $k$ | rad |
| $y_{ik}$ | admittance of the line joining buses $i$ and $k$, equal to $1/z_{ik}$ | pu |
| $y_{i0}$ | shunt admittance from bus $i$ to ground (half line charging, capacitor, reactor) | pu |
| $Y_{ik}=G_{ik}+jB_{ik}$ | element of the bus admittance matrix | pu |
| $I_i$ | current injected into the network at bus $i$ | pu |
| $S_i=P_i+jQ_i$ | net **injected** complex power at bus $i$, equal to generation minus load | pu |
| $\Delta P,\Delta Q$ | mismatch: specified power minus calculated power | pu |
| $J$ | Jacobian matrix | various |
| $Z_{bus}=Y_{bus}^{-1}$ | bus impedance matrix | pu |

Everything is a balanced three-phase system drawn as one phase, in per unit. A load has **negative** $P$ and $Q$ because injection is generation minus load.

## 2. The idea first

If every load were a fixed impedance, the network would obey $I=YV$, which is linear and easy. But a load is specified as **power**, and power is $P+jQ=VI^*$. That is a product of two unknowns, so the equations are non-linear. There is no direct formula.

So load flow works by **guessing and correcting**:

1. Build the network model ($Y_{bus}$).
2. Write what each bus must satisfy: the power leaving it into the network equals the power injected.
3. Guess all voltages (usually all 1∠0°, the "flat start").
4. Find how far the powers miss, correct the voltages, and repeat until the misses are tiny.
5. With the converged voltages, calculate line flows, losses and the slack power.

## 3. Bus admittance matrix $Y_{bus}$

{{fig:lfbus|Bus i joined to buses 1, 2, 3 and to ground. KCL at bus i gives one row of Y_bus.}}

:::derive Where $Y_{bus}$ comes from
1. Take bus $i$. A current $I_i$ is injected into it from outside (generator minus load).
2. This current leaves the bus through the shunt $y_{i0}$ and through each line to bus $k$.
3. Current in the shunt: $y_{i0}V_i$ (voltage across it is $V_i$, since the ground is 0 V).
4. Current in the line to bus $k$: $y_{ik}(V_i-V_k)$ (voltage across the line is the difference).
5. KCL at bus $i$: $I_i=y_{i0}V_i+\sum_{k\ne i}y_{ik}(V_i-V_k)$
6. Expand the sum: $I_i=\left(y_{i0}+\sum_{k\ne i}y_{ik}\right)V_i-\sum_{k\ne i}y_{ik}V_k$
7. Compare with the standard form $I_i=Y_{ii}V_i+\sum_{k\ne i}Y_{ik}V_k$
8. So $Y_{ii}=y_{i0}+\sum_{k\ne i}y_{ik}$ and $Y_{ik}=-y_{ik}$
9. Written for all buses together: $\mathbf I=Y_{bus}\mathbf V$
:::

**The rules (inspection method):**

- $Y_{ii}$ = sum of all admittances connected to bus $i$, including shunts and line charging.
- $Y_{ik}$ = minus the admittance directly between $i$ and $k$. It is zero if there is no direct line.
- $Y_{bus}$ is symmetric (unless there is a phase-shifting transformer) and mostly zeros (sparse) in large systems.
- If nothing is connected to ground, every row sums to zero and the matrix is singular, so it cannot be inverted.

{{fig:ybus|Worked example: line admittances in pu.}}

:::answer

**Reference equations** ($Y_{bus}$ by inspection):

- $Y_{ii}=\sum_ky_{ik}$ (sum of the admittances of all lines connected to bus $i$, including shunts) and $Y_{ik}=-y_{ik}$.
- **Why:** KCL at bus $i$ gives $I_i=\sum_ky_{ik}(V_i-V_k)=\left(\sum_ky_{ik}\right)V_i-\sum_ky_{ik}V_k$.

Data: lines 1–2 is $-j10$, 1–3 is $-j5$, 2–3 is $-j4$ (from the figure).

1. $Y_{11}=-j10-j5=\mathbf{-j15}$.
2. $Y_{22}=-j10-j4=\mathbf{-j14}$.
3. $Y_{33}=-j5-j4=\mathbf{-j9}$.
4. $Y_{12}=+j10$, $Y_{13}=+j5$, $Y_{23}=+j4$ (and $Y_{21}=Y_{12}$, and so on).
5. Check: every row sums to zero (no shunt elements): row 1 $=-j15+j10+j5=0$ ✓, row 2 $=j10-j14+j4=0$ ✓, row 3 $=j5+j4-j9=0$ ✓.
:::

{{fig:pstxfm|Circuit model of a tap-changing or phase-shifting transformer: an ideal transformer of ratio t : 1 in series with the line admittance y.}}

:::derive Phase-shifting (complex-ratio) transformer
1. Model: bus $p$, then an ideal transformer of complex ratio $t:1$, then series admittance $y$, then bus $s$.
2. The voltage on the far side of the ideal transformer is $V_x=V_p/t$.
3. Current from the transformer into bus $s$ through $y$: $I_x=y\,(V_p/t-V_s)$
4. Bus $s$ receives minus this: $I_s=-I_x=-\dfrac yt V_p+yV_s$. This is the second row.
5. An ideal transformer neither makes nor loses power: $V_pI_p^*=V_xI_x^*$
6. With $V_x=V_p/t$: $I_p^*=I_x^*/t$, so $I_p=I_x/t^*$
7. Put in $I_x$: $I_p=\dfrac{y}{t\,t^*}V_p-\dfrac y{t^*}V_s=\dfrac{y}{\lvert t\rvert^2}V_p-\dfrac y{t^*}V_s$. This is the first row.
:::

:::result
$$\begin{bmatrix}I_p\\I_s\end{bmatrix}=\begin{bmatrix}y/\lvert t\rvert^2&-y/t^*\\-y/t&y\end{bmatrix}\begin{bmatrix}V_p\\V_s\end{bmatrix}$$
The matrix is no longer symmetric when $t$ is complex (a phase shift), because $t\ne t^*$.
:::

## 4. Bus types and counting the equations

| Type | Also called | Known | Unknown | Why |
|---|---|---|---|---|
| Slack | swing, reference | $\lvert V\rvert,\ \delta$ | $P,\ Q$ | losses are unknown until the answer is found, so one generator must be free to supply the balance; it also fixes the angle reference |
| PV | generator | $P,\ \lvert V\rvert$ | $Q,\ \delta$ | the plant sets its power output and holds the voltage with excitation |
| PQ | load | $P,\ Q$ | $\lvert V\rvert,\ \delta$ | loads are specified as power |

{{fig:lfneq|Counting unknowns and equations for each bus type.}}

:::derive Number of equations
1. Total buses $N$: one slack, $M$ PQ buses, so $N-M-1$ PV buses.
2. Unknowns: an angle at every non-slack bus ($N-1$) and a magnitude at every PQ bus ($M$). Total $N+M-1$.
3. Equations: a $P$ equation at every non-slack bus ($N-1$) and a $Q$ equation at every PQ bus ($M$). Total $N+M-1$.
4. Equal, so the problem is exactly solvable.
:::

## 5. Power flow equations

{{fig:lfpqphasor|Two bus-voltage phasors and the angle difference δ_ik that appears in every power-flow term.}}

:::derive Real and reactive power at a bus
1. Complex power injected: $S_i=V_iI_i^*$. Take the conjugate: $S_i^*=P_i-jQ_i=V_i^*I_i$
2. Current from the network equation: $I_i=\sum_kY_{ik}V_k$ (sum includes $k=i$)
3. So $P_i-jQ_i=V_i^*\sum_kY_{ik}V_k$
4. Write the voltages in polar form: $V_i^*=\lvert V_i\rvert e^{-j\delta_i}$ and $V_k=\lvert V_k\rvert e^{j\delta_k}$
5. Their product is $\lvert V_i\rvert\lvert V_k\rvert e^{j(\delta_k-\delta_i)}=\lvert V_i\rvert\lvert V_k\rvert(\cos\delta_{ik}-j\sin\delta_{ik})$, because $\delta_k-\delta_i=-\delta_{ik}$
6. Write $Y_{ik}=G_{ik}+jB_{ik}$ and multiply: $(G+jB)(\cos\delta_{ik}-j\sin\delta_{ik})=(G\cos\delta_{ik}+B\sin\delta_{ik})+j(B\cos\delta_{ik}-G\sin\delta_{ik})$
7. So $P_i-jQ_i=\sum_k\lvert V_i\rvert\lvert V_k\rvert\big[(G_{ik}\cos\delta_{ik}+B_{ik}\sin\delta_{ik})+j(B_{ik}\cos\delta_{ik}-G_{ik}\sin\delta_{ik})\big]$
8. Equate real parts: $P_i$ is the real sum.
9. Equate imaginary parts: $-Q_i=\sum(B\cos\delta_{ik}-G\sin\delta_{ik})$, so $Q_i=\sum(G\sin\delta_{ik}-B\cos\delta_{ik})$
:::

:::result
$$P_i=\sum_k\lvert V_i\rvert\lvert V_k\rvert(G_{ik}\cos\delta_{ik}+B_{ik}\sin\delta_{ik})$$
$$Q_i=\sum_k\lvert V_i\rvert\lvert V_k\rvert(G_{ik}\sin\delta_{ik}-B_{ik}\cos\delta_{ik})$$
These are non-linear in $\lvert V\rvert$ and $\delta$ (products and trigonometric functions).
:::

**Line flow and loss.** Once voltages are known, the power sent from bus $i$ into the line to bus $k$ is $S_{ik}=V_iI_{ik}^*$ with $I_{ik}=y_{ik}(V_i-V_k)+y_{ik0}V_i$ (the last term is the shunt at the sending end). The loss in the line is $S_{ik}+S_{ki}$.

## 6. A two-bus example used for every method

Bus 1 is the slack, $V_1=1\angle0^\circ$. Bus 2 is a PQ bus with a load of $0.5+j0.2$ pu. The line has $z=j0.2$ pu, so $y=-j5$ pu.

- $Y_{22}=-j5$ and $Y_{21}=+j5$.
- Injection at bus 2 is $S_2=-(0.5+j0.2)$, so $P_2=-0.5$ and $Q_2=-0.2$.
- Unknowns: $\lvert V_2\rvert$ and $\delta_2$.

The answer, found later by both methods, is $V_2=0.9472-j0.1000=0.9525\angle-6.03^\circ$ pu.

**Check with the line flow formulas:**

- $I_{12}=y(V_1-V_2)=-j5\,(0.0528+j0.1)=0.5-j0.264$ pu
- $S_{12}=V_1I_{12}^*=0.5+j0.264$ pu leaves bus 1 (so the slack supplies 0.5 pu real power and 0.264 pu reactive power)
- $S_{21}=V_2I_{21}^*=-0.5-j0.200$ pu, which is the load delivered
- Loss $=S_{12}+S_{21}=j0.064$ pu. The line is a pure reactance, so there is **no real loss** and only reactive loss $I^2X=0.3197\times0.2=0.064$.

## 7. Gauss–Seidel

{{fig:lfgs|Gauss–Seidel flow chart. The key point: every new V_i is used at once for the next bus.}}

:::derive The Gauss–Seidel formula
1. Start from $P_i-jQ_i=V_i^*\sum_kY_{ik}V_k$ and divide by $V_i^*$: $\sum_kY_{ik}V_k=\dfrac{P_i-jQ_i}{V_i^*}$
2. Split off the term $k=i$: $Y_{ii}V_i+\sum_{k\ne i}Y_{ik}V_k=\dfrac{P_i-jQ_i}{V_i^*}$
3. Solve for $V_i$: $V_i=\dfrac1{Y_{ii}}\left[\dfrac{P_i-jQ_i}{V_i^*}-\sum_{k\ne i}Y_{ik}V_k\right]$
4. Use it as an iteration. In the sum, use the **newest** value of each $V_k$. Buses already updated in this sweep ($k<i$) have new values; the rest ($k>i$) still have the old ones.
:::

:::result
$$V_i^{(m+1)}=\frac1{Y_{ii}}\left[\frac{P_i-jQ_i}{V_i^{(m)*}}-\sum_{k<i}Y_{ik}V_k^{(m+1)}-\sum_{k>i}Y_{ik}V_k^{(m)}\right]$$
:::

- **Acceleration:** $V_{acc}=V^{(m)}+\alpha\,(V^{(m+1)}-V^{(m)})$ with $\alpha\approx1.4$ to $1.6$. The correction is usually going in the right direction but is too short, so it is stretched.
- **PV bus:** the formula needs $Q_i$, which is unknown. First compute $Q_i=-\text{Im}\{V_i^*\sum_kY_{ik}V_k\}$. If it is within the generator limits, calculate the new $V_i$ and keep only its **angle**, resetting the magnitude to the specified value. If $Q_i$ breaks a limit, fix $Q_i$ at the limit and treat the bus as PQ.
- Convergence is **linear**: each iteration gains about the same number of digits. The number of iterations grows with the size of the system.

:::answer
**Reference equation** (Gauss–Seidel for the load bus of the two-bus system, derived above): $V_2^{(m+1)}=\dfrac1{Y_{22}}\left[\dfrac{P_2-jQ_2}{V_2^{(m)*}}-Y_{21}V_1\right]$ with $Y_{22}=-j5$, $Y_{21}=+j5$, $V_1=1\angle0^\circ$ (slack).

Data: load bus injection $P_2-jQ_2=-0.5+j0.2$ (a $0.5+j0.2$ pu load); start $V_2=1+j0$, acceleration $\alpha=1$.

1. $\dfrac{P_2-jQ_2}{V_2^*}$ with $V_2=1$: $-0.5+j0.2$.
2. Iteration 1: $V_2=\dfrac{(-0.5+j0.2)/1.0-(j5)(1)}{-j5}=\dfrac{-0.5-j4.8}{-j5}=\mathbf{0.9600-j0.1000}$.
3. Iteration 2: $V_2=\dfrac{(-0.5+j0.2)/(0.96+j0.10)-j5}{-j5}=\mathbf{0.9480-j0.0988}$.
4. Iteration 3: $V_2=\mathbf{0.9474-j0.1000}$.
5. Iteration 4: $V_2=\mathbf{0.9472-j0.1000}$, converged to four places.
6. Check: the error $|V^{(m+1)}-V^{(m)}|$ goes $0.054\to0.012\to0.0007\to0.0002$, a steady (linear) reduction as expected of Gauss–Seidel ✓.
:::

## 8. Newton–Raphson

### 8.1 The idea in one variable

{{fig:lfnr|Newton's method for f(x) = x² − 2. Replace the curve by its tangent, find where the tangent crosses zero, repeat.}}

:::derive Newton's step
1. We want $x$ with $f(x)=0$. We have a guess $x_0$.
2. Taylor series about $x_0$: $f(x_0+\Delta x)=f(x_0)+f'(x_0)\Delta x+\dots$
3. Keep only the first-order terms. This replaces the curve by its tangent line.
4. Set the tangent to zero: $f(x_0)+f'(x_0)\Delta x=0$
5. Solve: $\Delta x=-\dfrac{f(x_0)}{f'(x_0)}$
6. New guess $x_1=x_0+\Delta x$. Repeat.
:::

:::answer
**Reference equation** (Newton's iteration): $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$ (derived above).

Data: $f(x)=x^2-2$, so $f'(x)=2x$; start $x_0=3$.

1. **First iteration, $x_0=3$.**
   - $f(3)=3^2-2=9-2=7$.
   - $f'(3)=2\times3=6$.
   - $x_1=3-\dfrac{7}{6}=3-1.1667=\mathbf{1.8333}$.
2. **Second iteration, $x_1=1.8333$.**
   - $f(1.8333)=1.8333^2-2=3.3611-2=1.3611$.
   - $f'(1.8333)=2\times1.8333=3.6667$.
   - $\dfrac{f}{f'}=\dfrac{1.3611}{3.6667}=0.3712$.
   - $x_2=1.8333-0.3712=\mathbf{1.4621}$.
3. **Third iteration, $x_2=1.4621$.**
   - $f(1.4621)=1.4621^2-2=2.1378-2=0.1378$.
   - $f'(1.4621)=2\times1.4621=2.9242$.
   - $\dfrac{f}{f'}=\dfrac{0.1378}{2.9242}=0.0471$.
   - $x_3=1.4621-0.0471=\mathbf{1.4150}$.
4. Check: $\sqrt2=1.4142$, and the error falls $0.419\to0.048\to0.0008$: it roughly squares each time (quadratic convergence) ✓.
:::

### 8.2 Applied to load flow

:::derive The load-flow equations as one matrix equation
1. The unknowns are the angles $\delta$ (all non-slack buses) and the magnitudes $\lvert V\rvert$ (PQ buses).
2. For every non-slack bus, mismatch: $\Delta P_i=P_i^{spec}-P_i^{calc}(\delta,\lvert V\rvert)$
3. For every PQ bus, mismatch: $\Delta Q_i=Q_i^{spec}-Q_i^{calc}(\delta,\lvert V\rvert)$
4. We want all mismatches to be zero. Taylor series in several variables, first order: $\Delta P\approx\dfrac{\partial P}{\partial\delta}\Delta\delta+\dfrac{\partial P}{\partial\lvert V\rvert}\Delta\lvert V\rvert$ and the same for $\Delta Q$.
5. Write this as one matrix equation.
:::

{{fig:lfjac|Jacobian blocks and their sizes.}}

$$\begin{bmatrix}\Delta P\\\Delta Q\end{bmatrix}=\begin{bmatrix}J_1&J_2\\J_3&J_4\end{bmatrix}\begin{bmatrix}\Delta\delta\\\Delta\lvert V\rvert\end{bmatrix}$$

:::why Where does $2n$ come from, if there are only $n$ buses?
It is not the number of buses. It is the number of **numbers** that describe the network state. Every bus has **two** numbers, $\lvert V_i\rvert$ and $\delta_i$, so $n$ buses carry $2n$ numbers in total. The load flow does not solve for all of them, because some are already given. We subtract the given ones:

| Bus type | $\lvert V\rvert$ | $\delta$ | Unknowns | Equations we write |
|---|---|---|---|---|
| Slack (1 bus) | given | given | 0 | none |
| PV (m buses) | given | **unknown** | 1 ($\delta$) | 1 ($\Delta P$) |
| PQ ($n-1-m$ buses) | **unknown** | **unknown** | 2 | 2 ($\Delta P$, $\Delta Q$) |

1. Start with $2n$ numbers.
2. The slack bus fixes two of them ($\lvert V\rvert$ and $\delta$): $2n-2$ left.
3. Each PV bus fixes one more ($\lvert V\rvert$): $2n-2-m$ left.
4. Count the equations the same way: $\Delta P$ at the $n-1$ non-slack buses, plus $\Delta Q$ at the $n-1-m$ PQ buses, which is $(n-1)+(n-1-m)=2n-2-m$.
5. Unknowns = equations = $2n-2-m$, so the Jacobian is square. (A PV bus has no $\Delta Q$ equation because its $Q$ is free to take whatever value is needed to hold $\lvert V\rvert$.)
:::

:::answer

**Reference equations:**

- Number of Newton–Raphson unknowns $=2n-2-m$, where $n$ is the number of buses and $m$ the number of PV buses.
- **Why:** the slack bus has no unknown (its $|V|$ and $\delta$ are fixed), every PV bus fixes $|V|$ and so has only its angle unknown ($n-1$ angles), and only the PQ buses ($n-1-m$) have unknown magnitudes.

Data: 5 buses, bus 1 slack, buses 2 and 3 PV ($m=2$), buses 4 and 5 PQ.

1. Angles unknown at all non-slack buses: $\delta_2,\delta_3,\delta_4,\delta_5$ (4).
2. Magnitudes unknown at the PQ buses only: $|V_4|,|V_5|$ (2).
3. Total $=4+2=6=2\times5-2-2$ ✓.
4. Equations: $\Delta P_2,\Delta P_3,\Delta P_4,\Delta P_5$ (real power at every non-slack bus) and $\Delta Q_4,\Delta Q_5$ (reactive power at PQ buses only): 6 equations for 6 unknowns. The matrix equation is

$$\begin{bmatrix}\Delta P_2\\\Delta P_3\\\Delta P_4\\\Delta P_5\\\Delta Q_4\\\Delta Q_5\end{bmatrix}=\underbrace{\begin{bmatrix}J_1\ (4\times4)&J_2\ (4\times2)\\J_3\ (2\times4)&J_4\ (2\times2)\end{bmatrix}}_{6\times6}\begin{bmatrix}\Delta\delta_2\\\Delta\delta_3\\\Delta\delta_4\\\Delta\delta_5\\\Delta\lvert V_4\rvert\\\Delta\lvert V_5\rvert\end{bmatrix}$$
:::

- $J_1$ has a row and a column for every non-slack bus, so it is $(n-1)\times(n-1)=4\times4$.
- $J_2$ has a row for every non-slack bus but a column only for PQ buses: $(n-1)\times(n-1-m)=4\times2$. The PV buses (2, 3) have **no column** because their $\lvert V\rvert$ is not a variable, though their $P$ rows still appear.
- $J_3$ has rows only for PQ buses: $(n-1-m)\times(n-1)=2\times4$.
- $J_4$ is PQ buses only: $2\times2$.
- The slack bus (1) never appears in any row or column. Its voltage is a fixed number that enters the formulas for the other buses' $P$ and $Q$.

:::result Size of the Jacobian

- There are $n-1$ angle unknowns and $n-1-m$ magnitude unknowns (PQ buses only), so the matrix is $(2n-2-m)\times(2n-2-m)$.
- With no PV buses ($m=0$) it is $(2n-2)\times(2n-2)$; with every non-slack bus PV ($m=n-1$) it shrinks to $(n-1)\times(n-1)$, just $J_1$.
:::

### 8.3 The Jacobian elements, derived

Write $P_i=\sum_k\lvert V_i\rvert\lvert V_k\rvert(G_{ik}c_{ik}+B_{ik}s_{ik})$ and $Q_i=\sum_k\lvert V_i\rvert\lvert V_k\rvert(G_{ik}s_{ik}-B_{ik}c_{ik})$ with $c_{ik}=\cos\delta_{ik}$ and $s_{ik}=\sin\delta_{ik}$. Note that $\delta_{ik}=\delta_i-\delta_k$, so $\partial c_{ik}/\partial\delta_k=+s_{ik}$ and $\partial s_{ik}/\partial\delta_k=-c_{ik}$.

{{fig:lfjacfig|The power between two buses depends only on δ_ik, so its slope with respect to δ_i is minus its slope with respect to δ_k.}}

:::derive $J_1=\partial P/\partial\delta$
1. Off-diagonal, $k\ne i$: only the term with $k$ depends on $\delta_k$.
2. $\dfrac{\partial P_i}{\partial\delta_k}=\lvert V_i\rvert\lvert V_k\rvert(G_{ik}s_{ik}-B_{ik}c_{ik})$
3. Diagonal: $\delta_i$ appears in every term with $k\ne i$, with the opposite sign: $\dfrac{\partial P_i}{\partial\delta_i}=-\sum_{k\ne i}\lvert V_i\rvert\lvert V_k\rvert(G_{ik}s_{ik}-B_{ik}c_{ik})$
4. Compare with $Q_i$. It has the same sum plus the $k=i$ term, which is $-B_{ii}\lvert V_i\rvert^2$ (since $\delta_{ii}=0$). So the sum over $k\ne i$ equals $Q_i+B_{ii}\lvert V_i\rvert^2$.
5. Result: $\dfrac{\partial P_i}{\partial\delta_i}=-Q_i-B_{ii}\lvert V_i\rvert^2$
:::

:::derive $J_2=\partial P/\partial\lvert V\rvert$
1. Off-diagonal: $\dfrac{\partial P_i}{\partial\lvert V_k\rvert}=\lvert V_i\rvert(G_{ik}c_{ik}+B_{ik}s_{ik})$
2. Diagonal: $P_i=G_{ii}\lvert V_i\rvert^2+\sum_{k\ne i}\lvert V_i\rvert\lvert V_k\rvert(\dots)$. Differentiate the first term: $2G_{ii}\lvert V_i\rvert$. The sum is $P_i-G_{ii}\lvert V_i\rvert^2$ and is proportional to $\lvert V_i\rvert$, so its derivative is that sum divided by $\lvert V_i\rvert$.
3. Add: $\dfrac{\partial P_i}{\partial\lvert V_i\rvert}=2G_{ii}\lvert V_i\rvert+\dfrac{P_i-G_{ii}\lvert V_i\rvert^2}{\lvert V_i\rvert}=\dfrac{P_i}{\lvert V_i\rvert}+G_{ii}\lvert V_i\rvert$
:::

:::derive $J_3=\partial Q/\partial\delta$ and $J_4=\partial Q/\partial\lvert V\rvert$
1. Off-diagonal: $\dfrac{\partial Q_i}{\partial\delta_k}=\lvert V_i\rvert\lvert V_k\rvert(-G_{ik}c_{ik}-B_{ik}s_{ik})$
2. Diagonal: $\dfrac{\partial Q_i}{\partial\delta_i}=\sum_{k\ne i}\lvert V_i\rvert\lvert V_k\rvert(G_{ik}c_{ik}+B_{ik}s_{ik})$. The same sum in $P_i$ without its $k=i$ term, which is $G_{ii}\lvert V_i\rvert^2$, so it equals $P_i-G_{ii}\lvert V_i\rvert^2$.
3. $J_4$ off-diagonal: $\dfrac{\partial Q_i}{\partial\lvert V_k\rvert}=\lvert V_i\rvert(G_{ik}s_{ik}-B_{ik}c_{ik})$
4. $J_4$ diagonal: $Q_i=-B_{ii}\lvert V_i\rvert^2+\sum_{k\ne i}(\dots)$. The first term gives $-2B_{ii}\lvert V_i\rvert$. The sum is $Q_i+B_{ii}\lvert V_i\rvert^2$ and is proportional to $\lvert V_i\rvert$, giving that divided by $\lvert V_i\rvert$.
5. Add: $\dfrac{\partial Q_i}{\partial\lvert V_i\rvert}=-2B_{ii}\lvert V_i\rvert+\dfrac{Q_i}{\lvert V_i\rvert}+B_{ii}\lvert V_i\rvert=\dfrac{Q_i}{\lvert V_i\rvert}-B_{ii}\lvert V_i\rvert$
:::

| Block | Off-diagonal ($k\ne i$) | Diagonal |
|---|---|---|
| $J_1=\partial P_i/\partial\delta$ | $\lvert V_i\rvert\lvert V_k\rvert(G_{ik}s_{ik}-B_{ik}c_{ik})$ | $-Q_i-B_{ii}\lvert V_i\rvert^2$ |
| $J_2=\partial P_i/\partial\lvert V\rvert$ | $\lvert V_i\rvert(G_{ik}c_{ik}+B_{ik}s_{ik})$ | $P_i/\lvert V_i\rvert+G_{ii}\lvert V_i\rvert$ |
| $J_3=\partial Q_i/\partial\delta$ | $-\lvert V_i\rvert\lvert V_k\rvert(G_{ik}c_{ik}+B_{ik}s_{ik})$ | $P_i-G_{ii}\lvert V_i\rvert^2$ |
| $J_4=\partial Q_i/\partial\lvert V\rvert$ | $\lvert V_i\rvert(G_{ik}s_{ik}-B_{ik}c_{ik})$ | $Q_i/\lvert V_i\rvert-B_{ii}\lvert V_i\rvert$ |

### 8.4 The two-bus example by Newton–Raphson

For the example, $G=0$, $B_{22}=-5$, $B_{21}=5$, and $\lvert V_1\rvert=1$, $\delta_1=0$. So $P_2=5\lvert V_2\rvert\sin\delta_2$ and $Q_2=5\lvert V_2\rvert^2-5\lvert V_2\rvert\cos\delta_2$.

| Iteration | $\lvert V_2\rvert$, $\delta_2$ at start | $\Delta P,\Delta Q$ | Jacobian | Corrections |
|---|---|---|---|---|
| 1 | 1.000, 0 | $-0.5,\ -0.2$ | $\text{diag}(5,\,5)$ | $\Delta\delta=-0.1$, $\Delta\lvert V\rvert=-0.04$ |
| 2 | 0.960, $-0.1000$ rad | $-0.0208,\ -0.0320$ | $\begin{bmatrix}4.776&-0.499\\-0.479&4.625\end{bmatrix}$ | $-0.00513$, $-0.00745$ |
| 3 | 0.9526, $-0.1051$ rad | $-0.0002,\ -0.0003$ | | $-0.00005$, $-0.00008$ |

It converges to $\lvert V_2\rvert=0.9525$, $\delta_2=-6.03^\circ$. To bring the mismatch below $10^{-6}$ Newton–Raphson needs 3 iterations and Gauss–Seidel needs 7.

{{fig:lfconv|Mismatch against iteration for the same example. Newton–Raphson squares the error each time (quadratic); Gauss–Seidel multiplies it by a constant (linear).}}

**Newton–Raphson in practice:** 3 to 5 iterations for almost any system size, but each iteration builds and solves with a new Jacobian. If a PV bus breaks its $Q$ limit it becomes a PQ bus and the Jacobian grows by one row and column.

## 9. Fast decoupled and DC load flow

{{fig:lfdecfig|Why decoupling works: the off-diagonal Jacobian blocks are tiny when X is much larger than R.}}

:::derive Decoupling
1. In transmission lines the reactance is much larger than the resistance: $X\gg R$. So $G_{ik}$ is small compared with $B_{ik}$.
2. Angle differences between neighbouring buses are small: $\cos\delta_{ik}\approx1$ and $\sin\delta_{ik}\approx\delta_{ik}$ is small.
3. In $J_2=\lvert V_i\rvert(G\cos\delta+B\sin\delta)$: $G$ is small and $\sin\delta$ is small, so $J_2\approx0$.
4. In $J_3=-\lvert V_i\rvert\lvert V_k\rvert(G\cos\delta+B\sin\delta)$: the same, so $J_3\approx0$.
5. So the matrix equation splits into two small ones: $\Delta P=J_1\Delta\delta$ and $\Delta Q=J_4\Delta\lvert V\rvert$.
6. In $J_1$ and $J_4$ put $\cos\delta_{ik}=1$, $G\sin\delta\ll B$ and $Q_i\ll B_{ii}\lvert V_i\rvert^2$: $J_1\approx-\lvert V_i\rvert B_{ik}\lvert V_k\rvert$ and $J_4\approx-\lvert V_i\rvert B_{ik}$.
7. Divide each row by $\lvert V_i\rvert$ and set the remaining $\lvert V_k\rvert=1$. The matrices no longer depend on the voltages, so they are constant.
:::

:::result Fast decoupled load flow
$$\frac{\Delta P}{\lvert V\rvert}=-B'\Delta\delta,\qquad\frac{\Delta Q}{\lvert V\rvert}=-B''\Delta\lvert V\rvert$$

- $B'$ and $B''$ are constant and are factorised **once**.
- $B'$ is built from the series reactances only (shunts, taps and resistances left out).
- $B''$ is built from the full susceptance matrix.
:::

:::derive DC load flow
1. Assume: every $\lvert V\rvert=1$ pu, $R=0$ (so $G=0$), and angles small so $\sin\delta\approx\delta$.
2. Real power from bus $i$ to bus $k$ over a line of reactance $X_{ik}$: $P_{ik}=\dfrac{\lvert V_i\rvert\lvert V_k\rvert}{X_{ik}}\sin\delta_{ik}$
3. Put in the assumptions: $P_{ik}=\dfrac{\delta_i-\delta_k}{X_{ik}}$
4. At bus $i$, the injection is the sum of flows leaving: $P_i=\sum_k\dfrac{\delta_i-\delta_k}{X_{ik}}$
5. In matrix form: $\mathbf P=B'\boldsymbol\delta$, with $B'_{ii}=\sum_k1/X_{ik}$ and $B'_{ik}=-1/X_{ik}$.
6. $B'$ is singular (nothing to ground). Remove the slack row and column, set $\delta_1=0$, and solve the linear equations once.
:::

**The electric-circuit analogy:** angle $\delta$ plays the part of voltage, real power $P$ the part of current, and $1/X$ the part of conductance. Kirchhoff's current law becomes "powers into a bus add to zero", and the flow in a line is "angle difference over reactance", exactly Ohm's law.

{{fig:lfdc|DC load flow on the three-bus network. Slack at bus 1; loads 0.8 pu at bus 2 and 0.5 pu at bus 3.}}

:::answer

**Reference equations** (DC load flow):

- $\mathbf P=B'\boldsymbol\delta$ with $B'_{ii}=\sum_k\dfrac1{X_{ik}}$, $B'_{ik}=-\dfrac1{X_{ik}}$ for the non-slack buses
- Flows $P_{ik}=\dfrac{\delta_i-\delta_k}{X_{ik}}$.
- **Why:** assuming $|V|=1$, small angle differences and no resistance, $P_{ik}=\dfrac{\sin(\delta_i-\delta_k)}{X_{ik}}\approx\dfrac{\delta_i-\delta_k}{X_{ik}}$
- Summing the flows out of a bus gives $P_i$.

- Data: $X_{12}=0.1$, $X_{13}=0.2$, $X_{23}=0.25$, so $1/X=10,\ 5,\ 4$.
- Bus 1 is the slack ($\delta_1=0$).
- Injections $P_2=-0.8$, $P_3=-0.5$ pu.

1. Reduced matrix (buses 2 and 3): $B'=\begin{bmatrix}10+4&-4\\-4&5+4\end{bmatrix}=\begin{bmatrix}14&-4\\-4&9\end{bmatrix}$.
2. Determinant $=14\times9-16=110$, so $B'^{-1}=\dfrac1{110}\begin{bmatrix}9&4\\4&14\end{bmatrix}$.
3. **Angles** $\boldsymbol\delta=B'^{-1}\mathbf P$.
   - $\delta_2=\dfrac{1}{110}\,[9\times(-0.8)+4\times(-0.5)]=\dfrac{-7.2-2.0}{110}=\dfrac{-9.2}{110}=\mathbf{-0.0836}$ rad.
   - $\delta_3=\dfrac{1}{110}\,[4\times(-0.8)+14\times(-0.5)]=\dfrac{-3.2-7.0}{110}=\dfrac{-10.2}{110}=\mathbf{-0.0927}$ rad.
4. **Flows** $P_{ik}=\dfrac{\delta_i-\delta_k}{X_{ik}}$.
   - $P_{12}=\dfrac{0-(-0.0836)}{0.1}=\dfrac{0.0836}{0.1}=0.836$ pu.
   - $P_{13}=\dfrac{0-(-0.0927)}{0.2}=\dfrac{0.0927}{0.2}=0.464$ pu.
   - $P_{23}=\dfrac{-0.0836-(-0.0927)}{0.25}=\dfrac{0.0091}{0.25}=0.036$ pu.
5. Check: bus 2 receives $0.836$ and sends $0.036$, so delivers $0.800$ ✓. Bus 3 receives $0.464+0.036=0.500$ ✓. The slack supplies $0.836+0.464=1.300$, the total load, since DC load flow has no losses.
:::

| Method | Memory | Time per iteration | Convergence |
|---|---|---|---|
| Gauss–Seidel | least | small | slow, linear |
| Newton–Raphson | most | large | quadratic, reliable |
| Fast decoupled | moderate | small | fast; poor if $R/X$ is high |
| DC | least | one linear solve | none needed; no $Q$, no losses |

## 10. Radial distribution feeders: backward/forward sweep

Distribution feeders have high $R/X$ and a tree shape, so the decoupling assumptions fail and Gauss–Seidel or fast decoupled converge badly. A method that uses the tree shape is used instead.

{{fig:lfbfs|Backward sweep sums currents towards the source. Forward sweep subtracts the voltage drops away from the source.}}

:::derive Backward and forward sweep
1. Guess all bus voltages (1∠0°).
2. Load currents from the guess: $I_i=(S_i/V_i)^*$
3. **Backward sweep**, from the far end towards the source: the current in each branch is the load current at its receiving bus plus the currents in all branches beyond it.
4. **Forward sweep**, from the source outwards: the voltage at each receiving bus is the sending-end voltage minus $Z\times$ branch current. The source voltage stays fixed.
5. Compare the new voltages with the old. Repeat until the change is below a tolerance.
:::

:::answer

**Reference equations** (backward/forward sweep, derived above):

- Load current $I_i=\left(\dfrac{S_i}{V_i}\right)^*$
- Backward: $I_{12}=I_2$, $I_{01}=I_1+I_{12}$
- Forward: $V_1=V_0-Z_{01}I_{01}$, $V_2=V_1-Z_{12}I_{12}$.
- Repeat until the voltages change by less than the tolerance.

Data: $V_0=1\angle0^\circ$; $Z_{01}=0.02+j0.06$, $Z_{12}=0.03+j0.08$; loads $S_1=0.5+j0.3$, $S_2=0.4+j0.2$ pu.

1. **Iteration 1** (start with every $V=1$).
   - $I_1=\left(\dfrac{S_1}{V_1}\right)^*=(0.5+j0.3)^*=0.5-j0.3$.
   - $I_2=(0.4+j0.2)^*=0.4-j0.2$.
   - Backward sweep: $I_{12}=I_2=0.400-j0.200$.
   - $I_{01}=I_1+I_{12}=(0.5+0.4)+j(-0.3-0.2)=0.900-j0.500$.
2. **Forward sweep.**
   - $Z_{01}I_{01}=(0.02+j0.06)(0.9-j0.5)=0.018-j0.010+j0.054+0.030=0.048+j0.044$.
   - $V_1=1-(0.048+j0.044)=0.952-j0.044$, magnitude $\sqrt{0.952^2+0.044^2}=0.9530$.
   - $Z_{12}I_{12}=(0.03+j0.08)(0.4-j0.2)=0.012-j0.006+j0.032+0.016=0.028+j0.026$.
   - $V_2=V_1-(0.028+j0.026)=0.924-j0.070$, magnitude $0.9266$.
3. Recompute the load currents with the new voltages and repeat:

| Iteration | $I_{12}$ | $I_{01}$ | $\lvert V_1\rvert$ | $\lvert V_2\rvert$ |
|---|---|---|---|---|
| 1 | $0.400-j0.200$ | $0.900-j0.500$ | 0.9530 | 0.9266 |
| 2 | $0.414-j0.248$ | $0.924-j0.587$ | 0.9473 | 0.9167 |
| 3 | $0.419-j0.251$ | $0.931-j0.591$ | 0.9469 | 0.9160 |
| converged | $0.419-j0.251$ | $0.932-j0.592$ | 0.9469 | 0.9159 |

4. Source power $=V_0I_{01}^*=0.932+j0.592$ pu. Loads total $0.9+j0.5$, so the feeder loss is $0.032+j0.092$ pu.
5. Check: loss $=|I_{01}|^2Z_{01}+|I_{12}|^2Z_{12}$ with $|I_{01}|^2=0.932^2+0.592^2=1.219$ and $|I_{12}|^2=0.419^2+0.251^2=0.239$: real $=1.219\times0.02+0.239\times0.03=0.0315$, reactive $=1.219\times0.06+0.239\times0.08=0.0922$ ✓ (equals $0.032+j0.092$).
:::

## 11. $Z_{bus}$ and its construction

$Z_{bus}=Y_{bus}^{-1}$ gives $\mathbf V=Z_{bus}\mathbf I$. **Meaning of the elements:** if $1$ pu of current is injected at bus $k$ and nowhere else, then $Z_{kk}$ is the voltage at bus $k$ (the Thevenin impedance seen from bus $k$) and $Z_{ik}$ is the voltage at bus $i$. This is why fault studies use $Z_{bus}$, while load flow uses $Y_{bus}$, which is sparse; $Z_{bus}$ is full.

{{fig:lfzbus|The four ways of adding an element when building Z_bus.}}

:::derive Type 2: new bus p from existing bus k through $z_b$
1. Inject current $I_p$ at the new bus. It flows through $z_b$ into bus $k$, so bus $k$ sees an extra injection $I_p$.
2. Old buses: $V_i=\sum_jZ_{ij}I_j+Z_{ik}I_p$ for every old bus $i$.
3. So the new column is a copy of column $k$.
4. New bus: $V_p=V_k+z_bI_p=\sum_jZ_{kj}I_j+(Z_{kk}+z_b)I_p$
5. So the new row is a copy of row $k$, and the new diagonal is $Z_{kk}+z_b$.
:::

:::derive Type 1: new bus p to the reference through $z_b$
1. Current injected at the new bus flows only through $z_b$ to the reference, so it does not disturb any old bus.
2. The new row and column are zero except the diagonal, which is $z_b$.
:::

:::derive Types 3 and 4: an element between two old buses, or from an old bus to the reference
1. Let the new element, impedance $z_b$, join old buses $j$ and $k$. Let $I_b$ be the current in it from $j$ to $k$.
2. It acts as an injection of $-I_b$ at $j$ and $+I_b$ at $k$. Old voltages before the element: $\mathbf V^0=Z\mathbf I$.
3. New voltages: $\mathbf V=\mathbf V^0-Z\,(\mathbf e_j-\mathbf e_k)\,I_b$, where $\mathbf e_j$ is a vector of zeros with 1 in place $j$.
4. Voltage across the element: $V_j-V_k=(V^0_j-V^0_k)-(Z_{jj}+Z_{kk}-2Z_{jk})I_b$
5. Ohm's law for the element: $V_j-V_k=z_bI_b$
6. Solve: $I_b=\dfrac{V^0_j-V^0_k}{Z_{jj}+Z_{kk}-2Z_{jk}+z_b}$
7. Put into step 3 and use $\mathbf V^0=Z\mathbf I$: the new $Z$ is $Z-\dfrac{(Z_{\cdot j}-Z_{\cdot k})(Z_{j\cdot}-Z_{k\cdot})}{Z_{jj}+Z_{kk}-2Z_{jk}+z_b}$
8. For an element from old bus $k$ to the reference, treat the reference as bus $j$ with all of its row and column equal to zero: $Z-\dfrac{Z_{\cdot k}Z_{k\cdot}}{Z_{kk}+z_b}$
:::

| Modification | New $Z_{bus}$ |
|---|---|
| new bus to reference through $z_b$ | add a zero row and column, with $z_b$ on the new diagonal |
| new bus from old bus $k$ through $z_b$ | copy row and column $k$; new diagonal $Z_{kk}+z_b$ |
| old bus $k$ to reference through $z_b$ | $Z-\dfrac{Z_{\cdot k}Z_{k\cdot}}{Z_{kk}+z_b}$ |
| between old buses $j,k$ through $z_b$ | $Z-\dfrac{(Z_{\cdot j}-Z_{\cdot k})(Z_{j\cdot}-Z_{k\cdot})}{Z_{jj}+Z_{kk}-2Z_{jk}+z_b}$ |

:::answer

**Reference equations** ($Z_{bus}$ building):

- Type 2 (new bus $p$ from existing bus $k$ through $z_b$): new row and column equal row/column $k$, with $Z_{pp}=Z_{kk}+z_b$.
- Type 3 (existing bus $k$ to the reference through $z_b$): $Z_{ij}^{new}=Z_{ij}-\dfrac{Z_{ik}Z_{kj}}{Z_{kk}+z_b}$ (derived above).

Data (reactances in pu): bus 1 to the reference $j0.25$; bus 2 from bus 1 through $j0.15$; bus 2 to the reference $j0.4$.

1. Start: $Z=[\,j0.25\,]$.
2. Add bus 2 from bus 1 (type 2): $Z_{22}=0.25+0.15=0.40$, so $Z=j\begin{bmatrix}0.25&0.25\\0.25&0.40\end{bmatrix}$.
3. **Add the link from bus 2 to the reference through $j0.4$** (type 3, $k=2$).
   - $Z_{22}+z_b=0.40+0.40=0.80$.
   - Column 2 of $Z$ is $[0.25,\ 0.40]^T$.
   - Outer product of the column with itself: $\begin{bmatrix}0.25^2&0.25\times0.4\\0.4\times0.25&0.4^2\end{bmatrix}=\begin{bmatrix}0.0625&0.1\\0.1&0.16\end{bmatrix}$.
   - Divide by $0.8$: $\begin{bmatrix}0.0781&0.125\\0.125&0.2\end{bmatrix}$ (this is the correction matrix).
4. Subtract: $Z_{bus}=j\begin{bmatrix}0.25-0.0781&0.25-0.125\\0.25-0.125&0.40-0.20\end{bmatrix}=j\begin{bmatrix}\mathbf{0.1719}&\mathbf{0.1250}\\\mathbf{0.1250}&\mathbf{0.2000}\end{bmatrix}$.
5. Check: $Z_{22}$ is $0.4$ in parallel with $(0.15+0.25)=0.4$, which is $0.2$ ✓; and $Z_{11}$ is $0.25$ in parallel with $(0.15+0.4)=0.55$: $\dfrac{0.25\times0.55}{0.8}=0.1719$ ✓.
:::

### Eliminating a node (Kron reduction) and star–mesh conversion

An internal bus with **no injected current** (a junction, or a generator bus whose current is already known) can be removed from $Y_{bus}$ without changing the answers at the other buses.

{{fig:kron|Removing the star node o gives a mesh between its neighbours. y_ij = y_i y_j / Σy.}}

:::derive Kron reduction in $Y_{bus}$ form
1. Partition the equations: $\begin{bmatrix}Y_{aa}&Y_{ab}\\Y_{ba}&Y_{bb}\end{bmatrix}\begin{bmatrix}V_a\\V_b\end{bmatrix}=\begin{bmatrix}I_a\\0\end{bmatrix}$, where $b$ is the node to remove (its injection is zero).
2. Second row: $Y_{ba}V_a+Y_{bb}V_b=0$, so $V_b=-Y_{bb}^{-1}Y_{ba}V_a$.
3. First row: $Y_{aa}V_a+Y_{ab}V_b=I_a$, so $\big(Y_{aa}-Y_{ab}Y_{bb}^{-1}Y_{ba}\big)V_a=I_a$.
4. The reduced matrix is $Y_{red}=Y_{aa}-Y_{ab}Y_{bb}^{-1}Y_{ba}$. For one node $b$ this is $Y_{ij}'=Y_{ij}-\dfrac{Y_{ib}Y_{bj}}{Y_{bb}}$.
:::

:::derive Star–mesh (a special case)
1. Node o joined to nodes 1, 2, 3 by admittances $y_1,y_2,y_3$ has zero injection: $\sum y_k(V_k-V_o)=0$, so $V_o=\dfrac{\sum y_kV_k}{\sum y_k}$.
2. Current leaving node $i$: $I_i=y_i(V_i-V_o)=y_iV_i-\dfrac{y_i\sum y_kV_k}{\sum y_k}$.
3. Coefficient of $V_j$ ($j\ne i$): $-\dfrac{y_iy_j}{\sum y_k}$, so the equivalent branch between $i$ and $j$ is $y_{ij}=\dfrac{y_iy_j}{y_1+y_2+y_3}$.
:::

In $Z_{bus}$ form, if bus $n{+}1$ is shorted to the reference (voltage zero), $0=\sum_jZ_{n+1,j}I_j+Z_{n+1,n+1}I_{n+1}$ gives $I_{n+1}$; substituting into the other rows gives $Z'_{ij}=Z_{ij}-\dfrac{Z_{i,n+1}Z_{n+1,j}}{Z_{n+1,n+1}}$. This is the step used to add an element to the reference (type 3 or 4 above).

## 12. Network graphs and $Y_{bus}=A^T[y]A$ <span class="tag">IES</span> <span class="tag">GATE</span>

Draw each element as a line (**edge**) and each bus as a **node**.

{{fig:lfgraph|A graph of 4 nodes and 6 edges. Blue edges form a tree (twigs); the red dashed edges are the links.}}

| Term | Meaning (connected graph, $n$ nodes, $e$ edges) |
|---|---|
| tree | $n-1$ edges that join all nodes with no loop; its edges are **twigs** |
| co-tree | the other $e-n+1$ edges, the **links** |
| basic loop | one link plus twigs; there are $e-n+1$ of them |
| basic cut set | one twig plus links; there are $n-1$ of them |
| bus incidence matrix $A$ | $e\times(n-1)$ (reference column removed); $+1$ if the edge leaves the node, $-1$ if it enters, $0$ otherwise |

:::derive Singular transformation
1. Every element voltage is the difference of its two end-bus voltages: $\mathbf v=A\mathbf V_{bus}$
2. Element currents from element voltages: $\mathbf i=[y]\mathbf v$, where $[y]$ is the primitive admittance matrix (diagonal if no mutual coupling).
3. Total power is the same whether counted over elements or over buses: $\mathbf v^T\mathbf i^*=\mathbf V_{bus}^T\mathbf I_{bus}^*$
4. Put in step 1: $\mathbf V_{bus}^TA^T\mathbf i^*=\mathbf V_{bus}^T\mathbf I_{bus}^*$. This holds for any $\mathbf V_{bus}$, so $\mathbf I_{bus}=A^T\mathbf i$.
5. Substitute steps 2 and 1: $\mathbf I_{bus}=A^T[y]A\,\mathbf V_{bus}$
:::

:::result
$$Y_{bus}=A^T[y]\,A$$
With no mutual coupling $[y]$ is diagonal, and the result is the same as the inspection rule.
:::

:::answer

**Reference equations:**

- $Y_{bus}=A^T[y]A$, where $A$ is the branch–bus incidence matrix (one row per edge, columns for the non-reference buses
- $-1$ at the sending bus, $+1$ at the receiving bus
- The reference bus column is dropped) and $[y]$ the diagonal matrix of edge admittances.
- **Why:** the edge currents are $\mathbf i=[y]A\mathbf V$ and the bus injections are $A^T\mathbf i$ by KCL, so $\mathbf I=A^T[y]A\,\mathbf V$.

- Data: edge $e$ has $y_e=e$ ($e=1\ldots6$).
- Edges: 1 is 0→1, 2 is 0→2, 3 is 1→3, 4 is 2→3, 5 is 1→2, 6 is 0→3 (bus 0 is the reference).

$$A=\begin{bmatrix}-1&0&0\\0&-1&0\\1&0&-1\\0&1&-1\\1&-1&0\\0&0&-1\end{bmatrix},\qquad Y_{bus}=A^T[y]A=\begin{bmatrix}9&-5&-3\\-5&11&-4\\-3&-4&13\end{bmatrix}$$

1. Diagonal $Y_{kk}$ is the sum of the admittances of the edges touching bus $k$: $Y_{11}=y_1+y_3+y_5=1+3+5=9$; $Y_{22}=y_2+y_4+y_5=2+4+5=11$; $Y_{33}=y_3+y_4+y_6=3+4+6=13$.
2. Off-diagonals are minus the admittance joining the two buses: $Y_{12}=-y_5=-5$; $Y_{13}=-y_3=-3$; $Y_{23}=-y_4=-4$.
3. Check: for the reference-bus form every row sum equals the admittance to the reference: row 1 sum $=9-5-3=1=y_1$ ✓, row 2 $=-5+11-4=2=y_2$ ✓, row 3 $=-3-4+13=6=y_6$ ✓.
:::

## 13. State estimation

Measurements $\mathbf z=h(\mathbf x)+\mathbf e$ are noisy and more numerous than the unknowns. Weighted least squares finds the state that fits them best.

{{fig:lfse|Two meters measure the same voltage. The best estimate is nearer the more accurate meter.}}

:::derive Normal equations
1. Minimise the weighted sum of squared errors: $J(\mathbf x)=(\mathbf z-h(\mathbf x))^TR^{-1}(\mathbf z-h(\mathbf x))$. $R$ is the matrix of measurement variances, so accurate meters count more.
2. Linearise: $h(\mathbf x+\Delta\mathbf x)\approx h(\mathbf x)+H\Delta\mathbf x$, with $H=\partial h/\partial\mathbf x$.
3. Then $J=(\mathbf z-h-H\Delta\mathbf x)^TR^{-1}(\mathbf z-h-H\Delta\mathbf x)$
4. Set $\partial J/\partial\Delta\mathbf x=0$: $-2H^TR^{-1}(\mathbf z-h-H\Delta\mathbf x)=0$
5. Rearrange: $\big(H^TR^{-1}H\big)\Delta\mathbf x=H^TR^{-1}(\mathbf z-h(\mathbf x))$
6. Update $\mathbf x$ and repeat.
:::

:::answer

**Reference equations** (weighted least squares, one state):

- $\hat x=\dfrac{\sum z_i/\sigma_i^2}{\sum1/\sigma_i^2}$ (the normal equation $H^TR^{-1}H\,\hat x=H^TR^{-1}z$ with $h(x)=x$, $H=[1,1]^T$, $R=\mathrm{diag}(\sigma_1^2,\sigma_2^2)$)
- Objective $J=\sum\left(\dfrac{z_i-\hat x}{\sigma_i}\right)^2$.
- $\sigma_i$ is the standard deviation of meter $i$ (pu)
- A smaller $\sigma$ means a more trusted meter.

Data: $z_1=1.02$ ($\sigma_1=0.01$), $z_2=0.98$ ($\sigma_2=0.02$).

1. Weights: $\dfrac1{\sigma_1^2}=10\,000$, $\dfrac1{\sigma_2^2}=2500$; sum $=12\,500$.
2. $\hat x=\dfrac{1.02\times10\,000+0.98\times2500}{12\,500}=\dfrac{10\,200+2450}{12\,500}=\mathbf{1.012}$ pu.
3. It lies nearer the better meter ($1.012$ is $0.008$ from $z_1$ and $0.032$ from $z_2$).
4. $J(\hat x)=\left(\dfrac{0.008}{0.01}\right)^2+\left(\dfrac{0.032}{0.02}\right)^2=0.64+2.56=\mathbf{3.2}$.
5. Check: $J$ with $x=1.00$ (the plain mean) is $\left(\dfrac{0.02}{0.01}\right)^2+\left(\dfrac{0.02}{0.02}\right)^2=5.0>3.2$, so $1.012$ is the minimum ✓.
:::

Bad data is detected by a chi-square test on $J$ (degrees of freedom = number of measurements minus number of states) and located with the largest normalised residual.

## 14. Scaling and proportionality

| Change | Effect |
|---|---|
| number of buses up | Newton iterations stay about the same; Gauss–Seidel iterations grow |
| all line impedances $\times k$ | $Y_{bus}\times1/k$, $Z_{bus}\times k$ |
| DC load flow: all injections $\times k$ | angles and flows $\times k$ |
| load doubled in the two-bus example | angle roughly doubles; $\lvert V_2\rvert$ falls further |

## 15. Key points

- Jacobian size for $n$ buses with $m$ PV buses and one slack: $2n-2-m$.
- $Y_{bus}$: diagonal = sum of admittances at the bus; off-diagonal = minus the branch admittance. Symmetric without phase shifters; sparse.
- Sparsity (%) = zero elements $/\,n^2\times100$.
- Gauss–Seidel: linear convergence, iterations grow with size; acceleration factor about 1.6. Newton–Raphson: quadratic, 3 to 5 iterations regardless of size. Fast decoupled: constant matrices, fastest per iteration.
- A PV bus that hits a $Q$ limit is treated as a PQ bus.
- Decoupling needs $X\gg R$; for distribution use backward/forward sweep.

## 16. Practice numericals

**1.** A system has 100 buses, 1 slack and 20 PV buses. Jacobian size?

:::answer

**Reference equations** (Newton–Raphson Jacobian):

- Unknowns: the angle $\delta$ at every bus except the slack ($n-1$ of them) and $\lvert V\rvert$ at every PQ bus ($n-1-m$ of them, where $m$ is the number of PV buses).
- So
$$\text{size}=(n-1)+(n-1-m)=2n-2-m$$
1. $n=100$, $m=20$.
2. Angles: $99$. Voltage magnitudes at PQ buses: $100-1-20=79$.
3. Size $=99+79=178$, so the Jacobian is **178 × 178**.
:::

**2.** Three buses, each pair joined by a line of reactance 0.1 pu. Find the $Y_{bus}$ elements.

:::answer
**Reference equations** (building $Y_{bus}$ by inspection):
$$Y_{ii}=\sum_k y_{ik}\ (\text{all branch admittances at bus }i),\qquad Y_{ik}=-y_{ik}$$
1. Branch admittance: $y=\dfrac{1}{jX}=\dfrac{1}{j0.1}=-j10$ pu.
2. Each bus has two branches: $Y_{ii}=-j10-j10=$ **−j20**.
3. Off-diagonal: $Y_{ik}=-(-j10)=$ **+j10**.
4. $$Y_{bus}=\begin{bmatrix}-j20&j10&j10\\j10&-j20&j10\\j10&j10&-j20\end{bmatrix}$$ Check: every row sums to zero (no shunts).
:::

**3.** Two buses, $X=0.2$ pu, both at 1 pu. Bus 2 draws 1 pu. Find its angle by the exact and DC methods.

:::answer
**Reference equations** (lossless line of reactance $X$):

- Exact: $P=\dfrac{V_1V_2}{X}\sin\delta$.
- DC (small-angle) approximation: $P\approx\dfrac{\delta}{X}$, i.e. $\delta=PX$ (taking $V=1$).

1. $P=1$ pu delivered to bus 2, so $1=\dfrac{1\times1}{0.2}\sin\delta$ and $\sin\delta=0.2$.
2. **Exact:** $\delta=\sin^{-1}0.2=$ **11.54°** (bus 2 lags bus 1).
3. **DC:**
   - $\delta=PX=1\times0.2=0.2$ rad.
   - In degrees: $0.2\times\dfrac{180}{\pi}=$ **11.46°**.
4. The error is only 0.08° because the angle is small, so $\sin\delta\approx\delta$.
:::

**4.** One Gauss–Seidel step: bus 2 with $y_{12}=-j5$, $V_1=1.0$, load $P=0.5$, $Q=0.2$, start $V_2=1.0$.

:::answer
**Reference equation** (Gauss–Seidel for bus $i$; $S_i=P_i+jQ_i$ is the **net injection**, positive for generation and negative for load):
$$V_i^{new}=\frac1{Y_{ii}}\left[\frac{P_i-jQ_i}{V_i^{*}}-\sum_{k\ne i}Y_{ik}V_k\right]$$

- **Why.** The current injected at bus $i$ is $I_i=\left(\dfrac{S_i}{V_i}\right)^*=\sum_kY_{ik}V_k$.
- Solve this for the $V_i$ in the $k=i$ term.

1. Admittance: with a single line $y_{12}=-j5$, $Y_{22}=-j5$ and $Y_{21}=-y_{12}=+j5$.
2. The bus is a load: $P_2=-0.5$, $Q_2=-0.2$. So $\dfrac{P_2-jQ_2}{V_2^*}=\dfrac{-0.5+j0.2}{1}=-0.5+j0.2$.
3. $Y_{21}V_1=j5\times1=j5$.
4. Bracket: $-0.5+j0.2-j5=-0.5-j4.8$.
5. **Result of iteration 1.**
   - $V_2=\dfrac{-0.5-j4.8}{-j5}$.
   - Multiply top and bottom by $j$: denominator $-j5\times j=5$; numerator $(-0.5-j4.8)\times j=-j0.5+4.8$.
   - $V_2=\dfrac{4.8-j0.5}{5}=$ **0.96 − j0.10 pu**.
:::

**5.** For the three-bus figure find $Y_{22}$ and $Y_{33}$.

:::answer
**Reference equation:** $Y_{ii}=\sum_k y_{ik}$ with $y=\dfrac1{jX}$. The three-bus network has $X_{12}=0.1$, $X_{13}=0.2$, $X_{23}=0.25$ pu, so $y_{12}=-j10$, $y_{13}=-j5$, $y_{23}=-j4$.

1. Bus 2 is joined to buses 1 and 3: $Y_{22}=y_{12}+y_{23}=-j10-j4=$ **−j14**.
2. Bus 3 is joined to buses 1 and 2: $Y_{33}=y_{13}+y_{23}=-j5-j4=$ **−j9**.
:::

**6.** Two buses, $X=0.1$ pu, both at 1.0 pu, bus 2 load 1 pu (DC load flow). Angle of bus 2?

:::answer
**Reference equation** (DC load flow): $P_{i}=\sum_k B_{ik}(\delta_i-\delta_k)$ with $B=\dfrac1X$. For two buses with the slack at bus 1 ($\delta_1=0$):
$$P_2=\frac{\delta_2-\delta_1}{X}\ \Rightarrow\ \delta_2=P_2X$$
1. Bus 2 is a load of 1 pu, so its net injection is $P_2=-1$.
2. $\delta_2=-1\times0.1=-0.1$ rad.
3. In degrees: $-0.1\times\dfrac{180}{\pi}=$ **−5.73°** (lags the slack, as a load bus should).
:::

**7.** A 4-bus system has one slack, one PV and two PQ buses. How many unknowns in Newton–Raphson?

:::answer
**Reference equations.** Unknowns by bus type:

- Slack: none (voltage magnitude and angle both fixed).
- PV: angle $\delta$ only ($P$ and $\lvert V\rvert$ given).
- PQ: angle $\delta$ and magnitude $\lvert V\rvert$ ($P$ and $Q$ given).

1. Angles: 1 PV + 2 PQ $=3$.
2. Magnitudes: 2 PQ $=2$.
3. Total $=$ **5** unknowns (also $2n-2-m=8-2-1=5$ ✓).
:::

**8.** In the radial example of section 10, what is the voltage drop to bus 2 and the feeder loss?

:::answer
**Reference equations** (backward–forward sweep, source $V_0=1\angle0^\circ$):

- Load current: $I_i=\left(\dfrac{S_i}{V_i}\right)^*$.
- Backward sweep: $I_{12}=I_2$, $I_{01}=I_1+I_{12}$.
- Forward sweep: $V_1=V_0-Z_{01}I_{01}$, $V_2=V_1-Z_{12}I_{12}$.
- Loss $=\sum\lvert I\rvert^2R$ (real) and $\sum\lvert I\rvert^2X$ (reactive), or source power minus load power.

At convergence (table in section 10): $I_{12}=0.419-j0.251$, $I_{01}=0.932-j0.592$, $\lvert V_1\rvert=0.9469$, $\lvert V_2\rvert=0.9159$.

1. Voltage drop to the far bus: $1-0.9159=$ **0.0841 pu** (8.4 %).
2. Source power $=V_0I_{01}^*=1\times(0.932+j0.592)$ pu.
3. Load power $=S_1+S_2=0.9+j0.5$ pu.
4. Feeder loss $=(0.932-0.9)+j(0.592-0.5)=$ **0.032 + j0.092 pu**.
:::

## 17. Interview questions

**Why do we need a slack bus?**

:::answer
**Reasoning with the power balance.**

1. Total generation must equal total load plus line losses: $\sum P_G=\sum P_L+P_{loss}$.
2. The loss $P_{loss}=\sum I^2R$ depends on all the bus voltages and currents, which are what we are solving for. It cannot be known in advance.
3. So at every bus but one we specify $P$, and one bus (the **slack**) is left free to supply the unknown balance at the end of the calculation.
4. The same bus is also the **angle reference**: only angle *differences* matter in the flow equations, so one angle (zero) must be fixed.
:::

**Why does fast decoupled load flow struggle in distribution systems?**

:::answer

- **Reasoning with the equations.** Fast decoupled load flow replaces the Jacobian blocks $J_2=\partial P/\partial\lvert V\rvert$ and $J_3=\partial Q/\partial\delta$ by zero, giving two separate equations $\Delta P/V=B'\Delta\delta$ and $\Delta Q/V=B''\Delta V$.
- This needs $X\gg R$.

1. In distribution lines $R/X$ is about 1 or higher (e.g. 3 to 5 for small cables).
2. For a line, $P\approx\dfrac{V\,\Delta V\,R+V^2\delta X}{R^2+X^2}$: with $R$ comparable to $X$, real power depends on *both* $\delta$ and $\Delta V$, and reactive power too.
3. So $J_2$ and $J_3$ are no longer small, and the decoupled iterations converge slowly or fail. That is why the backward/forward sweep is used for radial feeders.
:::

**Why can $P$–$\delta$ and $Q$–$\lvert V\rvert$ be decoupled?**

:::answer
**Reasoning with the line equations.** For a line $Z=R+jX$ with small $\delta$, between buses of voltages $V_1\angle\delta$ and $V_2$:
$$P\approx\frac{V_1V_2}{X}\,\delta,\qquad Q\approx\frac{V_1(V_1-V_2)}{X}$$
(for $R\ll X$, $\sin\delta\approx\delta$, $\cos\delta\approx1$.)

1. $P$ depends on the angle $\delta$ only, and the voltage magnitude difference gives almost no $P$.
2. $Q$ depends on the voltage magnitude difference only, and the angle gives almost no $Q$.
3. So the $P$–$\delta$ and $Q$–$\lvert V\rvert$ problems can be solved separately: the cross-coupling blocks of the Jacobian are small. In high-voltage lines $X/R\approx5$ to 20, so the approximation is very good.
:::

**Why is Gauss–Seidel accelerated?**

:::answer
**Reasoning.**

1. A Gauss–Seidel update for bus $i$ uses only its neighbours' latest values, so a change at one bus spreads by one bus per iteration. Large systems need hundreds of iterations.
2. The corrections usually move in a consistent direction but fall short of the final value. The **acceleration factor** $\alpha$ stretches the correction: $V_i^{acc}=V_i^{old}+\alpha(V_i^{new}-V_i^{old})$.
3. A value of $\alpha\approx1.4$ to $1.6$ is typical. $\alpha=1$ is plain Gauss–Seidel; $\alpha>2$ makes it diverge.
:::

**Why does Newton–Raphson need few iterations?**

:::answer
**Reasoning.** Newton–Raphson linearises $f(x)=0$ about the present point: $x^{new}=x-\dfrac{f(x)}{f'(x)}$.

1. Let the error be $e=x-x^*$. Taylor expansion about the root gives $e^{new}\approx\dfrac{f''(x^*)}{2f'(x^*)}\,e^2$.
2. The new error is proportional to the **square** of the old one: **quadratic convergence**. If the error is $10^{-2}$, the next is about $10^{-4}$, then $10^{-8}$.
3. So 3 to 5 iterations are enough for any size of system, while Gauss–Seidel needs a number that grows with the system. The price is that every iteration forms and factorises the Jacobian.
:::
