# Control systems: textbook detail

A step-by-step rebuild of the whole control chapter: block diagrams and signal-flow graphs, first- and second-order time response, steady-state error, stability (Routh), root locus, frequency response (Bode and Nyquist), state space, compensators and controllers. It adds the derivations, figures and fully worked solutions that the shorter [Control systems](cs-control.html) page assumes. Every worked solution gives the equations first, then numbered steps, then a check.

## 1. Block diagrams, MIMO systems and signal-flow graphs

### 1.1 Transfer function, and why initial conditions must be zero

For a linear time-invariant (LTI) system with input $x(t)$ and output $y(t)$, the **transfer function** is $H(s)=\dfrac{Y(s)}{X(s)}$ **with all initial conditions zero**. Take $RC\dot y+y=x$. Its Laplace transform with $y(0)\ne0$ is $RC[sY-y(0)]+Y=X$, so
$$Y(s)=\frac{1}{RCs+1}X(s)+\frac{RC\,y(0)}{RCs+1}.$$
The first term is the zero-state response (it uses the transfer function). The second is the zero-input response (it uses the initial condition). The transfer function describes only the first, so the output can be found from $H(s)X(s)$ alone only when the initial conditions are zero.

{{fig:cd_mimo|A system with two inputs and two outputs: each output is the sum of the contributions of every input taken alone.}}

:::derive MIMO systems: why there is no single transfer function
1. For an LTI system, superposition holds. With inputs $R_1(s),R_2(s)$ the output $C_1(s)$ is the sum of the response to $R_1$ alone and the response to $R_2$ alone.
2. Define $H_{11}=\dfrac{C_1}{R_1}\Big|_{R_2=0}$ and $H_{12}=\dfrac{C_1}{R_2}\Big|_{R_1=0}$. Each is a transfer function between **one** input and **one** output, with all other inputs set to zero.
3. Then $C_1=H_{11}R_1+H_{12}R_2$, and similarly $C_2=H_{21}R_1+H_{22}R_2$. In matrix form $\mathbf C=\mathbf H\mathbf R$, with $\mathbf H$ the transfer-function matrix.
4. A "transfer function" $C_1/R_1$ without saying that $R_2=0$ has no meaning: the ratio depends on what $R_2$ is doing.
:::

### 1.2 Block-diagram rules

| Arrangement | Equivalent |
|---|---|
| Cascade $G_1$ then $G_2$ | $G_1G_2$ |
| Parallel (same input, outputs added) | $G_1\pm G_2$ |
| Negative feedback loop | $\dfrac{G}{1+GH}$ |
| Positive feedback loop | $\dfrac{G}{1-GH}$ |
| Move a take-off point past a block $G$ | add a block $G$ in the branch that now follows it |
| Move a summing point past a block $G$ | add a block $1/G$ in the branch that is moved |

Every row is derived in the box *Why each block-diagram move needs the block it needs* on the [main Control page](cs-control.html). The two moves in short:

{{fig:pf_moves|Moving a summing point or a take-off point past a block G.}}

:::derive The moves in two lines each
1. Take-off before $G$ moved after $G$: the old tap carried $R$; after $G$ the signal is $GR$, so $\dfrac1G$ is needed to restore $R$.
2. Summing point after $G$ moved before $G$: $C=GR\pm X=G\left(R\pm\dfrac XG\right)$, so the moved input needs $\dfrac1G$.
:::

{{fig:cd_loop|The standard negative-feedback loop.}}

:::derive The feedback formula
1. In the loop, the error signal is $E=R-HC$ (negative feedback; $H$ is the feedback block).
2. The forward path gives $C=GE$.
3. Substitute $E$: $C=G(R-HC)=GR-GHC$.
4. Collect $C$: $C(1+GH)=GR$, so $\dfrac CR=\dfrac{G}{1+GH}$.
5. For positive feedback $E=R+HC$ and the same steps give $\dfrac{G}{1-GH}$.
:::

**Reduction hints.** (i) Remove a loop that shares a node by first moving take-off or summing points so that the loops are parallel or nested. (ii) Split a three-input summer into two two-input summers. (iii) Bring two summers side by side so that they can be merged.

### 1.3 Signal-flow graphs and Mason's gain formula

An SFG replaces blocks by **branches** (with a gain), and signals by **nodes**. A node is the sum of the signals entering it, and passes that sum along every branch leaving it.

| Term | Meaning |
|---|---|
| Input (source) node | Only outgoing branches |
| Output (sink) node | Only incoming branches |
| Forward path | A path from input to output that meets no node twice |
| Loop | A closed path that starts and ends at one node and meets no other node twice |
| Self-loop | A loop through one node only |
| Non-touching loops | Loops with no common node |

{{fig:cd_mason|An SFG with one forward path and three loops (all of which touch each other).}}

:::derive Why Mason's formula has the form $T=\sum P_k\Delta_k/\Delta$
1. For a single loop with gain $L$ and a forward path $P$ that touches it, the loop gives $C=\dfrac{P}{1-L}R$: the series $P(1+L+L^2+\dots)$ of one trip plus repeated circuits of the loop (which is the same as the feedback formula, since $L=-GH$).
2. For two loops $L_1,L_2$ that touch, the circuits of one prevent the other, so the denominator is $1-L_1-L_2$.
3. If the loops do **not** touch, they act independently: the denominator is the product $(1-L_1)(1-L_2)=1-L_1-L_2+L_1L_2$. The product term $+L_1L_2$ is why non-touching loops enter the formula with a plus sign.
4. Generalising: $\Delta=1-\sum L_i+\sum L_iL_j-\sum L_iL_jL_k+\cdots$ (products of **non-touching** loops only).
5. $\Delta_k$ is $\Delta$ with every loop that touches forward path $k$ removed (those loops are already accounted for in the path's trip).
6. $T=\dfrac{1}{\Delta}\sum_kP_k\Delta_k$.
:::

:::answer
**Reference formula** (Mason): $T=\dfrac{P_1\Delta_1}{\Delta}$, $\Delta=1-(L_1+L_2+L_3)$ for the figure above, because all three loops touch. Gains: $G_1=1$, $G_2=1$, $G_3=2$, $G_4=3$, $G_5=1$, $H_1=1$, $H_2=1$, $H_3=0.5$.

1. Forward path (one): $P_1=G_1G_2G_3G_4G_5=1\cdot1\cdot2\cdot3\cdot1=6$.
2. Loops: $L_1=-G_3H_1=-2$; $L_2=-G_3G_4H_2=-6$; $L_3=-G_2G_3G_4G_5H_3=-(1\cdot2\cdot3\cdot1)(0.5)=-3$.
3. $L_1$ and $L_2$ share the branch $x_2\to x_3$; $L_3$ passes through all of them: no non-touching pairs.
4. $\Delta=1-(-2-6-3)=12$.
5. Every loop touches the path, so $\Delta_1=1$.
6. $T=\dfrac{6\times1}{12}=$ **0.5**.
:::

### 1.4 Mason's gain formula explained in detail

$$T=\frac{C}{R}=\frac{1}{\Delta}\sum_{k}P_k\,\Delta_k,\qquad\Delta=1-\sum L_i+\sum L_iL_j-\sum L_iL_jL_k+\cdots$$

Read this one symbol at a time. Nothing is left undefined.

| Symbol | Name | Meaning | Unit |
|---|---|---|---|
| $T$ | overall gain | output node divided by input node, with every other input set to zero | same as the branch gains (dimensionless for ratios of like quantities) |
| $k$ | path index | counts the forward paths: $k=1,2,3,\dots$ | none |
| $P_k$ | forward-path gain | **product of the branch gains** along the $k$th forward path from the input node to the output node. A forward path never visits a node twice | as the branches |
| $L_i$ | loop gain | product of the branch gains around the $i$th closed path (it starts and ends at the same node and never visits another node twice) | as the branches |
| $\sum L_i$ | sum of all single-loop gains | add the gain of **every** loop in the graph | |
| $\sum L_iL_j$ | sum of products of pairs | for every pair of loops that **share no node** (non-touching), multiply their two gains, then add all such products | |
| $\sum L_iL_jL_k$ | sum of products of triples | the same for every group of three loops that are mutually non-touching | |
| $\Delta$ | graph determinant | the whole expression $1-\sum L_i+\sum L_iL_j-\cdots$; it depends only on the loops, not on the input or output you choose | |
| $\Delta_k$ | path cofactor | the same expression as $\Delta$ **after deleting every loop that touches path $k$** (loops with at least one node in common with the path). If no loop is left, $\Delta_k=1$ | |

**Touching** means *sharing a node* (not merely being near each other in the drawing). Two loops that cross at a node touch; two loops that only share a branch also share its nodes, so they touch.

**Why the signs alternate.** With the signs of the loop gains included ($L=-GH$ for negative feedback), the series $1-\sum L+\sum LL-\cdots$ is the expansion of a product of factors $(1-L_i)$ for independent loops. One loop contributes $(1-L_1)$; two independent loops contribute $(1-L_1)(1-L_2)=1-L_1-L_2+L_1L_2$; three contribute $1-L_1-L_2-L_3+L_1L_2+L_1L_3+L_2L_3-L_1L_2L_3$. Loops that touch cannot be independent, so their products are left out.

#### The procedure, in six steps

1. Number every node and write the gain on every branch.
2. List all forward paths from the input node to the output node. Write $P_1,P_2,\dots$ as products of the branch gains.
3. List all loops. Write $L_1,L_2,\dots$ as products around each loop.
4. List every group of loops that do not touch each other: pairs first, then triples, and so on.
5. Compute $\Delta=1-\sum L_i+\sum L_iL_j-\cdots$.
6. For each forward path $k$ cross out the loops that touch it, recompute the same expression to get $\Delta_k$, and finish with $T=\dfrac{\sum P_k\Delta_k}{\Delta}$.

#### Example 1: one loop (it is the feedback formula)

{{fig:cd_mas1|One loop and one forward path. The loop touches the path at both x₁ and x₂.}}

:::answer
**Reference equations:** $T=\dfrac{P_1\Delta_1}{\Delta}$, $\Delta=1-L_1$ (one loop only, so no products), $\Delta_1$ equals $\Delta$ with the loops touching path 1 removed. Branch gains: $R\to x_1$ is $1$, $x_1\to x_2$ is $G$, $x_2\to C$ is $1$, and the feedback branch $x_2\to x_1$ is $-H$. Numbers: $G=4$, $H=0.5$.

1. **Forward paths.** Only one: $R\to x_1\to x_2\to C$. $P_1=1\times G\times1=G=4$.
2. **Loops.** One loop, $x_1\to x_2\to x_1$. $L_1=G\times(-H)=-GH=-4\times0.5=-2$.
3. **Non-touching groups.** There is only one loop, so there are no pairs.
4. $\Delta=1-L_1=1-(-2)=3$.
5. **Cofactor.** The loop uses the nodes $x_1,x_2$, and path 1 also uses them, so the loop touches the path and is deleted. Nothing is left: $\Delta_1=1$.
6. $T=\dfrac{P_1\Delta_1}{\Delta}=\dfrac{4\times1}{3}=\mathbf{1.333}$.
7. **Check by solving the node equations.** $x_1=R-Hx_2$, $x_2=Gx_1$, $C=x_2$. Substitute $x_1$: $x_2=G(R-Hx_2)=GR-GHx_2$. Collect: $x_2(1+GH)=GR$. So $\dfrac CR=\dfrac{G}{1+GH}=\dfrac{4}{1+2}=1.333$ ✓.
:::

#### Example 2: two loops that do not touch (why the product term appears)

{{fig:cd_mas2|Two loops on different pairs of nodes: they share no node.}}

:::answer
**Reference equations:** $\Delta=1-(L_1+L_2)+L_1L_2$ because $L_1$ and $L_2$ do not touch; $T=\dfrac{P_1\Delta_1}{\Delta}$. Gains: $G_1=2$, $G_2=3$, $G_3=4$, $H_1=0.5$, $H_2=0.25$; the first and last branches have gain $1$.

1. **Forward path.** $R\to x_1\to x_2\to x_3\to x_4\to C$: $P_1=1\times G_1\times G_2\times G_3\times1=2\times3\times4=24$.
2. **Loops.**
   - $L_1$ goes $x_1\to x_2\to x_1$: $L_1=G_1\times(-H_1)=2\times(-0.5)=-1$.
   - $L_2$ goes $x_3\to x_4\to x_3$: $L_2=G_3\times(-H_2)=4\times(-0.25)=-1$.
3. **Touching test.** $L_1$ uses the nodes $\{x_1,x_2\}$. $L_2$ uses $\{x_3,x_4\}$. No node is common: they are **non-touching**, so $L_1L_2=(-1)(-1)=+1$ enters $\Delta$.
4. $\Delta=1-(L_1+L_2)+L_1L_2=1-(-1-1)+1=1+2+1=4$.
5. **Cofactor.** Both loops touch the path (each shares nodes with it), so both are deleted and $\Delta_1=1$.
6. $T=\dfrac{24\times1}{4}=\mathbf{6}$.
7. **Check by the product form.** Independent loops give $\Delta=(1-L_1)(1-L_2)=(1+1)(1+1)=4$ ✓, which is the whole reason for the $+L_1L_2$ term. Solving the four node equations directly also gives $C/R=6$ ✓.
8. **Meaning.** Each loop alone would divide the gain by $(1+G_1H_1)=2$ and $(1+G_3H_2)=2$ respectively. Because the loops act independently the two reductions multiply: $\dfrac{24}{2\times2}=6$.
:::

#### Example 3: two forward paths, one loop touches only one of them

{{fig:cd_mas3|Two forward paths. L₁ touches both. The self-loop L₂ at x₂ touches P₁ but not P₂.}}

:::answer
**Reference equations:** $T=\dfrac{P_1\Delta_1+P_2\Delta_2}{\Delta}$; $\Delta_k$ is $\Delta$ with every loop touching path $k$ removed. Gains: $R\to x_1$ is $1$; $G_1=1$ ($x_1\to x_2$); $G_2=2$ ($x_2\to x_3$); $G_3=1$ ($x_3\to C$); $G_4=3$ ($x_1\to x_3$); feedback $x_2\to x_1$ is $-H_1=-1$; self-loop at $x_2$ has gain $-0.5$.

1. **Forward paths** (there are two).
   - $P_1$: $R\to x_1\to x_2\to x_3\to C$. $P_1=1\times G_1\times G_2\times G_3=1\times1\times2\times1=2$.
   - $P_2$: $R\to x_1\to x_3\to C$. $P_2=1\times G_4\times G_3=3\times1=3$.
2. **Loops.**
   - $L_1$: $x_1\to x_2\to x_1$. $L_1=G_1\times(-H_1)=1\times(-1)=-1$.
   - $L_2$: the self-loop at $x_2$. $L_2=-0.5$.
3. **Touching test between the loops.** $L_1$ uses $\{x_1,x_2\}$ and $L_2$ uses $\{x_2\}$. They share $x_2$, so they touch: there is no product term.
4. $\Delta=1-(L_1+L_2)=1-(-1-0.5)=2.5$.
5. **Cofactor of path 1.** Path 1 uses the nodes $x_1,x_2,x_3$. $L_1$ shares $x_1,x_2$ with it and $L_2$ shares $x_2$. Both loops are deleted: $\Delta_1=1$.
6. **Cofactor of path 2.** Path 2 uses the nodes $x_1,x_3$.
   - $L_1$ contains $x_1$, so it touches path 2: delete it.
   - $L_2$ is at $x_2$ only. Path 2 does not visit $x_2$, so $L_2$ does **not** touch path 2: keep it.
   - $\Delta_2=1-L_2=1-(-0.5)=1.5$.
7. $T=\dfrac{P_1\Delta_1+P_2\Delta_2}{\Delta}=\dfrac{2\times1+3\times1.5}{2.5}=\dfrac{2+4.5}{2.5}=\dfrac{6.5}{2.5}=\mathbf{2.6}$.
8. **Check by node equations.** $x_1=R-x_2$; $x_2=x_1-0.5x_2$, so $1.5x_2=x_1$ and $x_2=\dfrac{x_1}{1.5}$; $x_3=2x_2+3x_1$; $C=x_3$. Put $x_2=\dfrac{x_1}{1.5}$ into the first: $x_1=R-\dfrac{x_1}{1.5}$, so $x_1\left(1+\dfrac1{1.5}\right)=R$ and $x_1=\dfrac{R}{1.6667}=0.6R$. Then $x_2=0.4R$, $x_3=2(0.4R)+3(0.6R)=0.8R+1.8R=2.6R$ ✓.
:::

#### Example 4: three loops, one pair does not touch

{{fig:cd_mas4|Neighbouring loops touch; the two outer loops L₁ and L₃ do not touch each other.}}

:::answer
**Reference equations:** $\Delta=1-(L_1+L_2+L_3)+(\text{non-touching pairs})$, $T=\dfrac{P_1\Delta_1}{\Delta}$. Gains: $G_1=1$, $G_2=2$, $G_3=3$, $G_4=1$, $H_1=1$, $H_2=0.5$, $H_3=\tfrac13$; the first branch is $1$.

1. **Forward path.** $P_1=1\times G_1G_2G_3G_4=1\times1\times2\times3\times1=6$.
2. **Loops.**
   - $L_1=-G_1H_1=-1\times1=-1$ (nodes $x_1,x_2$).
   - $L_2=-G_2H_2=-2\times0.5=-1$ (nodes $x_2,x_3$).
   - $L_3=-G_3H_3=-3\times\tfrac13=-1$ (nodes $x_3,x_4$).
3. **Touching test, pair by pair.**
   - $L_1,L_2$ share $x_2$: touch.
   - $L_2,L_3$ share $x_3$: touch.
   - $L_1,L_3$: $\{x_1,x_2\}$ and $\{x_3,x_4\}$ share nothing: **non-touching**. $L_1L_3=(-1)(-1)=+1$.
4. **Triples.** All three would need to be mutually non-touching, but $L_2$ touches the others: no triple.
5. $\Delta=1-(L_1+L_2+L_3)+L_1L_3=1-(-3)+1=5$.
6. $\Delta_1=1$, because every loop touches the path.
7. $T=\dfrac{6\times1}{5}=\mathbf{1.2}$.
8. **Check.** Solving the four node equations gives $C/R=1.2$ ✓. If you forgot the non-touching term you would get $\dfrac{6}{4}=1.5$: a wrong answer, which is why step 3 must be done pair by pair.
:::

#### Example 5: the six-node graph used earlier (all loops touch)

This is the graph of the earlier figure in this section: every loop touches every other loop and the path, so $\Delta=1-(L_1+L_2+L_3)$ and $\Delta_1=1$. The full numbers are in the answer above ($T=0.5$).

#### Example 6: choosing a different output node

Mason's formula works for **any** node as the output, as long as the input is the source node. In Example 4 take the output at $x_2$ instead of $C$.

:::answer
**Reference equations:** same $\Delta$ (it depends only on the loops); the forward path now ends at $x_2$; the loop cofactor is recomputed for the new path. Use the gains of Example 4.

1. **Forward path to $x_2$.** $R\to x_1\to x_2$: $P_1=1\times G_1=1$.
2. $\Delta=5$ (unchanged, as it comes only from the loops).
3. **Cofactor.** The path uses $x_1,x_2$ (and $R$).
   - $L_1$ (nodes $x_1,x_2$) touches it: delete.
   - $L_2$ (nodes $x_2,x_3$) shares $x_2$: delete.
   - $L_3$ (nodes $x_3,x_4$) shares no node with the path: **keep**.
   - $\Delta_1=1-L_3=1-(-1)=2$.
4. $\dfrac{x_2}{R}=\dfrac{P_1\Delta_1}{\Delta}=\dfrac{1\times2}{5}=\mathbf{0.4}$.
5. **Check.** Solving the four node equations of Example 4 directly gives $x_2=0.4R$ ✓.
:::

#### Common mistakes

- **Forgetting the sign of a loop.** Negative feedback makes $L=-GH$ (a negative number), so $-\sum L$ becomes a **plus** in $\Delta$. Use the actual signed gain.
- **Calling loops "non-touching" because they look separate.** Test by node lists, not by the drawing.
- **Using $\Delta$ instead of $\Delta_k$.** The loops that touch the path are removed only in $\Delta_k$, never in $\Delta$.
- **Using a path that visits a node twice.** That is not a forward path.
- **Skipping the bypass paths.** Every extra path from input to output adds its own $P_k\Delta_k$.
- **A self-loop is a loop.** Its node list is the one node.

**Quick self-check.** Put every branch gain equal to a simple number and solve the node equations once; the answer must equal Mason's. It must also reduce to the feedback formula $\dfrac{G}{1+GH}$ for one loop.

**Rules and limitations.** Mason's formula gives the gain between an input node and any node (including a middle node), but not between two middle nodes. A self-loop of gain 1 at a middle node makes the nodal equation inconsistent ($x=x+\dots$), so it is not used. A self-loop at the **first** node can be ignored.

## 2. Time response

### 2.1 Poles, zeros, type and order

For $T(s)=\dfrac{N(s)}{D(s)}$: the roots of $D$ are poles (they set the modes $e^{pt}$), the roots of $N$ are zeros. The **order** is the highest power of $D(s)$ after cancelling common factors. The **type** of a closed-loop system is the number of poles of the open-loop transfer function $G(s)H(s)$ at the origin.

### 2.2 First-order system

{{fig:cd_first|Step response of a first-order system and its standard times.}}

:::derive Step response and the standard times
1. $G(s)=\dfrac1{Ts+1}$ and a unit step $R=\dfrac1s$: $C(s)=\dfrac{1}{s(Ts+1)}=\dfrac1s-\dfrac{T}{Ts+1}=\dfrac1s-\dfrac1{s+1/T}$.
2. Inverse transform: $c(t)=1-e^{-t/T}$.
3. Initial slope: $\dot c(0)=\dfrac1T$. The tangent at the origin reaches the final value at $t=T$.
4. At $t=T$: $c=1-e^{-1}=0.632$.
5. 50 %: $e^{-t/T}=0.5\Rightarrow t_d=T\ln2=0.693T$ (delay time).
6. 10 %: $e^{-t_1/T}=0.9\Rightarrow t_1=0.105T$. 90 %: $e^{-t_2/T}=0.1\Rightarrow t_2=2.303T$. Rise time $t_r=t_2-t_1=2.2T$.
7. Settling: 2 % band: $e^{-t_s/T}=0.02\Rightarrow t_s=3.91T\approx4T$; 5 % band: $t_s=3T$.
8. For $G(s)=\dfrac{K}{Ts+1}$ the final value is $K$ (dc gain) and the shape is the same. The 3 dB bandwidth is $\omega_b=\dfrac1T$.
:::

**Transient and steady-state parts.** For $c(t)=1-e^{-t/T}$: $c_{ss}=1$ (stays as $t\to\infty$) and $c_{tr}=-e^{-t/T}$ (dies out). The part that comes from the initial condition alone is the *zero-input* response; the part from the input alone is the *zero-state* response. If the input is delayed by $t_0$ then the response is the same shape delayed by $t_0$: replace $t$ by $t-t_0$ everywhere.

### 2.3 Second-order system

Standard form (unity feedback, open loop $G=\dfrac{\omega_n^2}{s(s+2\zeta\omega_n)}$):
$$T(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2},$$
with the damping ratio $\zeta$ (dimensionless: how fast oscillations decay), undamped natural frequency $\omega_n$ (rad/s: oscillation frequency with no damping), and damped frequency $\omega_d=\omega_n\sqrt{1-\zeta^2}$.

{{fig:cd_splane|Poles of the standard second-order system, and the loci of constant ζ, ω_n, σ and ω_d.}}

The poles are $s=-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2-1}$.

| Range of $\zeta$ | Poles | Response |
|---|---|---|
| $\zeta=0$ | $\pm j\omega_n$ | undamped: constant-amplitude oscillation (marginally stable) |
| $0<\zeta<1$ | $-\zeta\omega_n\pm j\omega_d$ | underdamped: decaying oscillation |
| $\zeta=1$ | $-\omega_n$, double | critically damped: fastest without overshoot |
| $\zeta>1$ | two real, $-\omega_n(\zeta\mp\sqrt{\zeta^2-1})$ | overdamped: no overshoot, slower |
| $-1<\zeta<0$ | right half-plane, complex | growing oscillation (unstable) |
| $\zeta\le-1$ | right half-plane, real | growing exponential (unstable) |

{{fig:cd_zetas|Step responses for the same ω_n and different damping ratios.}}

:::derive Where the damping-ratio table comes from
1. Poles: roots of $s^2+2\zeta\omega_ns+\omega_n^2=0$. Quadratic formula: $s=\dfrac{-2\zeta\omega_n\pm\sqrt{4\zeta^2\omega_n^2-4\omega_n^2}}2$.
2. Simplify: $s=-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2-1}$.
3. $\zeta=0$: $\sqrt{-1}=j$, so $s=\pm j\omega_n$: purely imaginary, an undamped oscillation.
4. $0<\zeta<1$: $\zeta^2-1<0$, so $\sqrt{\zeta^2-1}=j\sqrt{1-\zeta^2}$: $s=-\zeta\omega_n\pm j\omega_d$, complex with negative real part: a decaying oscillation.
5. $\zeta=1$: the root is zero, so $s=-\omega_n$ twice: critically damped, the quickest response with no overshoot.
6. $\zeta>1$: the root is real and less than $\zeta$, so both poles are real and negative: $-\omega_n(\zeta\mp\sqrt{\zeta^2-1})$, slower than critical.
7. $-1<\zeta<0$: the real part $-\zeta\omega_n>0$ with complex roots: a growing oscillation.
8. $\zeta\le-1$: both real roots have $-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2-1}>0$: a growing exponential.
:::

{{fig:cd_step2|Underdamped step response with its peak, rise time and settling band marked.}}

:::derive Step response of the underdamped system
1. $C(s)=\dfrac{\omega_n^2}{s(s^2+2\zeta\omega_ns+\omega_n^2)}$. Partial fractions: $C(s)=\dfrac1s-\dfrac{s+2\zeta\omega_n}{(s+\zeta\omega_n)^2+\omega_d^2}$.
2. Write the numerator as $(s+\zeta\omega_n)+\dfrac{\zeta\omega_n}{\omega_d}\,\omega_d$: $C(s)=\dfrac1s-\dfrac{s+\zeta\omega_n}{(s+\zeta\omega_n)^2+\omega_d^2}-\dfrac{\zeta\omega_n}{\omega_d}\dfrac{\omega_d}{(s+\zeta\omega_n)^2+\omega_d^2}$.
3. Inverse transform: $c(t)=1-e^{-\zeta\omega_nt}\left[\cos\omega_dt+\dfrac{\zeta}{\sqrt{1-\zeta^2}}\sin\omega_dt\right]$.
4. Combine the bracket as one sine: with $\cos\theta=\zeta$, $\sin\theta=\sqrt{1-\zeta^2}$ the bracket equals $\dfrac1{\sqrt{1-\zeta^2}}\sin(\omega_dt+\theta)$. So
$$c(t)=1-\frac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}\sin(\omega_dt+\theta),\qquad\theta=\cos^{-1}\zeta.$$
5. The error $e=1-c$ is the decaying term, with envelope $\dfrac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}$ and time constant $T=\dfrac{1}{\zeta\omega_n}$.
:::

:::derive Rise time, peak time, overshoot and settling time
1. **Rise time** (first time $c=1$): $\sin(\omega_dt_r+\theta)=0\Rightarrow\omega_dt_r+\theta=\pi$, so $t_r=\dfrac{\pi-\theta}{\omega_d}=\dfrac{\pi-\cos^{-1}\zeta}{\omega_n\sqrt{1-\zeta^2}}$.
2. **Peak time**: set $\dfrac{dc}{dt}=0$. Differentiating step 4 above gives $\dfrac{dc}{dt}=\dfrac{\omega_n}{\sqrt{1-\zeta^2}}e^{-\zeta\omega_nt}\sin\omega_dt$. It is zero when $\sin\omega_dt=0$: $\omega_dt=\pi,2\pi,3\pi,\dots$
3. The first (overshoot) peak is $t_p=\dfrac{\pi}{\omega_d}$; the first undershoot is at $\dfrac{2\pi}{\omega_d}$; in general overshoots occur at $\dfrac{(2k-1)\pi}{\omega_d}$ and undershoots at $\dfrac{2k\pi}{\omega_d}$.
4. **Overshoot**: at $t_p$, $\sin(\pi+\theta)=-\sin\theta=-\sqrt{1-\zeta^2}$, so $c(t_p)=1+e^{-\zeta\omega_n\pi/\omega_d}=1+e^{-\pi\zeta/\sqrt{1-\zeta^2}}$.
5. $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ (fraction of the final value). The $k$th overshoot is $e^{-(2k-1)\pi\zeta/\sqrt{1-\zeta^2}}$ and the $k$th undershoot $e^{-2k\pi\zeta/\sqrt{1-\zeta^2}}$.
6. **Decay ratio** (second overshoot to first): $\dfrac{M_{p2}}{M_{p1}}=e^{-2\pi\zeta/\sqrt{1-\zeta^2}}$ — which is also (first undershoot)/(first overshoot) squared-step; equivalently the ratio of any two successive overshoots.
7. **$\zeta$ from the overshoot**: take logs of step 5: $\ln M_p=-\dfrac{\pi\zeta}{\sqrt{1-\zeta^2}}$. Square: $\ln^2M_p(1-\zeta^2)=\pi^2\zeta^2\Rightarrow\zeta=\dfrac{-\ln M_p}{\sqrt{\pi^2+\ln^2M_p}}$.
8. **Settling time**: the envelope $\dfrac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}$ must fall below the band. For 2 % the standard result is $t_s=\dfrac{4}{\zeta\omega_n}=4T$ (and $\dfrac3{\zeta\omega_n}$ for 5 %), using $e^{-4}=0.018$ and ignoring the slow variation of $\sqrt{1-\zeta^2}$.
9. **Number of oscillations** before they die out: $\dfrac{t_s}{T_d}=\dfrac{t_s\omega_d}{2\pi}$, where $T_d=2\pi/\omega_d$ is the damped period.
:::

**Input-dependent and system-dependent quantities.** For an input of height $A$ (step $Au(t)$): the times $t_r,t_p,t_s$, the damping $\zeta$, the percentage overshoot $\%M_p$ and the decay ratio do **not** change; the values $c(t_p)$, $c_{max}$, the height of overshoot and undershoot scale with $A$ (and with the dc gain $K$ if present).

:::answer
**Reference equations** (underdamped second order, step input):
$$\omega_d=\omega_n\sqrt{1-\zeta^2},\ t_r=\frac{\pi-\cos^{-1}\zeta}{\omega_d},\ t_p=\frac\pi{\omega_d},\ M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}},\ t_s=\frac4{\zeta\omega_n}$$
Take $\zeta=0.4$, $\omega_n=1$ rad/s (the figure above).

1. $\omega_d=\sqrt{1-0.16}=0.9165$ rad/s.
2. $\cos^{-1}0.4=1.1593$ rad, so $t_r=\dfrac{3.1416-1.1593}{0.9165}=$ **2.16 s**.
3. $t_p=\dfrac{3.1416}{0.9165}=$ **3.43 s**.
4. $M_p=e^{-3.1416\times0.4/0.9165}=e^{-1.371}=0.254=$ **25.4 %**.
5. $t_s=\dfrac{4}{0.4\times1}=$ **10 s** (2 % band).
6. Decay ratio $=M_p^2=0.0644$ (each successive overshoot is 6.4 % of the previous one).
:::

:::answer
**Reference equations:** $\zeta=\dfrac{-\ln M_p}{\sqrt{\pi^2+\ln^2M_p}}$, $t_s=\dfrac4{\zeta\omega_n}$, and for a unity-feedback $G=\dfrac K{s(s+a)}$: $\omega_n^2=K$, $2\zeta\omega_n=a$.

**Problem.** Design $K$ and $a$ so that the overshoot is 10 % and the 2 % settling time is 2 s.

1. $\ln0.1=-2.3026$; $\zeta=\dfrac{2.3026}{\sqrt{9.8696+5.3019}}=\dfrac{2.3026}{3.8950}=0.591$.
2. $\omega_n=\dfrac{4}{\zeta t_s}=\dfrac4{0.591\times2}=3.38$ rad/s.
3. $K=\omega_n^2=$ **11.45**.
4. $a=2\zeta\omega_n=2\times0.591\times3.383=$ **4.00**.
5. Check: $t_p=\dfrac\pi{\omega_n\sqrt{1-\zeta^2}}=\dfrac{3.1416}{3.383\times0.8066}=1.15$ s, and $M_p=e^{-\pi\times0.591/0.8066}=e^{-2.302}=0.100$ ✓.
:::

### 2.4 The other damping cases, and the impulse response

For a unit step input and $K=1$:

- **Undamped** ($\zeta=0$): $c(t)=1-\cos\omega_nt$. Overshoot 100 %, $t_r=\dfrac\pi{2\omega_n}$, $t_p=\dfrac\pi{\omega_n}$, oscillates for ever.
- **Critically damped** ($\zeta=1$): $C(s)=\dfrac{\omega_n^2}{s(s+\omega_n)^2}$, $c(t)=1-e^{-\omega_nt}(1+\omega_nt)$.
- **Overdamped** ($\zeta>1$): $c(t)=1-\dfrac{p_2e^{-p_1t}-p_1e^{-p_2t}}{p_2-p_1}$, with $p_{1,2}=\omega_n(\zeta\mp\sqrt{\zeta^2-1})$. If $p_2\ge5p_1$ the far pole can be neglected (dominant-pole rule below).
- **Impulse response** (the derivative of the step response, $\zeta<1$): $c(t)=\dfrac{\omega_n}{\sqrt{1-\zeta^2}}e^{-\zeta\omega_nt}\sin\omega_dt$; for $\zeta=1$: $\omega_n^2te^{-\omega_nt}$.

For the underdamped system the "rise time" is taken from 0 to 100 %; for critically damped and overdamped systems (which never overshoot) it is taken from 10 % to 90 %.

### 2.5 Dominant poles and cascaded systems

{{fig:cd_dom|The response with and without a far pole.}}

:::derive The dominant-pole rule
1. Take $T(s)=\dfrac{p_1p_2}{(s+p_1)(s+p_2)}$ with $p_2\gg p_1$ (unit dc gain).
2. For $s$ near the slow dynamics, $|s|\ll p_2$, so $s+p_2\approx p_2$, and $T(s)\approx\dfrac{p_1p_2}{(s+p_1)p_2}=\dfrac{p_1}{s+p_1}$.
3. Therefore the far pole can be dropped provided the dc gain is kept. Its effect is only a small extra delay of about $1/p_2$.
4. In practice, a real pole at least five times as far from the imaginary axis as the dominant poles is ignored.
5. The dominant poles are those closest to the imaginary axis, since they decay slowest.
:::

**Cascading a first-order lag with a second-order system.** $\dfrac1{Ts+1}\cdot\dfrac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$ is third order. If $1/T\gg\zeta\omega_n$ the lag is fast and the system behaves as the second-order one; if $1/T\ll\zeta\omega_n$ the lag dominates. A third-order function cannot be compared with the standard form term by term except in the special case where the numerator and denominator match the standard form.

## 3. Steady-state error

{{fig:cd_nonunity|Three different "errors" in a system with non-unity feedback.}}

### 3.1 Error constants for unity feedback

:::derive Steady-state error and the error constants
1. Unity feedback: $E(s)=R(s)-C(s)=\dfrac{R(s)}{1+G(s)}$.
2. The final-value theorem, valid only if every pole of $sE(s)$ is in the left half-plane: $e_{ss}=\lim_{s\to0}\dfrac{sR(s)}{1+G(s)}$.
3. **Step** $R=\dfrac A s$: $e_{ss}=\dfrac{A}{1+\lim_{s\to0}G(s)}=\dfrac{A}{1+K_p}$ with $K_p=\lim_{s\to0}G(s)$ (position constant).
4. **Ramp** $R=\dfrac{A}{s^2}$: $e_{ss}=\lim_{s\to0}\dfrac{A}{s+sG(s)}=\dfrac{A}{K_v}$, with $K_v=\lim_{s\to0}sG(s)$ (velocity constant).
5. **Parabola** $R=\dfrac{A}{s^3}$: $e_{ss}=\lim_{s\to0}\dfrac{A}{s^2+s^2G(s)}=\dfrac A{K_a}$, with $K_a=\lim_{s\to0}s^2G(s)$ (acceleration constant).
6. For $G(s)=\dfrac{K(\dots)}{s^N(\dots)}$ (type $N$) the limits give the table below.
:::

| Type of system | Step | Ramp | Parabola |
|---|---|---|---|
| 0 | $\dfrac A{1+K_p}$ (finite) | $\infty$ | $\infty$ |
| 1 | 0 | $\dfrac A{K_v}$ | $\infty$ |
| 2 | 0 | 0 | $\dfrac A{K_a}$ |
| 3 | 0 | 0 | 0 |

The error depends on the **shape** of the input, not on a shift of it in time. If $e_{ss}$ is infinite the final-value theorem still applies only if the closed loop is stable; an unstable loop has no steady state at all. "Infinite error" with a stable closed loop means the output follows the input with an error that grows without limit.

:::answer
**Reference equations:** $K_p=\lim G$, $K_v=\lim sG$, $K_a=\lim s^2G$ and $e_{ss}$ for an input of several parts is the **sum** of the errors for each part (superposition). $G(s)=\dfrac{20(s+2)}{s^2(s+4)}$ with unity feedback, $r(t)=1+4t+2t^2$.

1. The system is type 2: $K_p=\infty$, $K_v=\lim sG=\infty$, $K_a=\lim s^2G=\dfrac{20\times2}{4}=10$.
2. Step part (1): $e=0$. Ramp part ($4t$): $e=0$.
3. The parabolic part $2t^2=\dfrac{A t^2}{2}$ with $A=4$: $e=\dfrac{4}{K_a}=\dfrac4{10}=$ **0.4**.
4. Total $e_{ss}=0+0+0.4=$ **0.4**. (The closed loop $s^3+4s^2+20s+40$ is stable: Routh $s^1$: $(4\cdot20-40)/4=10>0$, so the theorem applies.)
:::

### 3.2 Non-unity feedback: three different errors

With $H(s)\ne1$ there are three common definitions:

- $e_1=r-b$ (the actuating signal at the summing junction, shown on the diagram), $E_1=\dfrac{R}{1+GH}$.
- $e_2=r-c$ (the true difference between the wanted and the actual output).
- $e_3=r_f-c$, where $r_f$ is the reference **output**: the value of $c$ that would make $e_1=0$. With $H$ having dc gain $K_H$, $r_f=r/K_H$.

:::derive The error with the reference signal $r_f=r/K_H$
1. At balance $e_1=0$, so $r=b=Hc$. In the steady state $b=K_Hc$ (where $K_H=H(0)$ for a type-0 feedback path). Hence the output that corresponds to zero actuating signal is $c=r/K_H$.
2. The error is then $e_3=\dfrac{r}{K_H}-c$.
3. With $C=TR$, $T=\dfrac{G}{1+GH}$: $E_3=R\left(\dfrac1{K_H}-T\right)=\dfrac R{K_H}\left(1-K_HT\right)$.
4. $e_{ss}=\lim_{s\to0}\dfrac{sR(s)}{K_H}\left[1-K_HT(s)\right]$ (all poles of $sE_3$ in the left half-plane).
5. If $H(s)=\dfrac{N_F(s)}{s^M}\cdots$ has integrators, the same derivation uses the dc gain of $s^MH$ in place of $K_H$.
:::

:::answer
**Reference equations:** $T=\dfrac{G}{1+GH}$; $e_1=\dfrac{r}{1+GH}$, $e_2=r-c$, $e_3=\dfrac r{K_H}-c$. $G=\dfrac{20}{s+2}$, $H=0.5$, unit step $r=1$.

1. $GH(0)=\dfrac{20}{2}\times0.5=5$.
2. $T(0)=\dfrac{G(0)}{1+GH(0)}=\dfrac{10}{6}=1.667$, so the output settles at $c=1.667$.
3. $e_1=\dfrac1{1+5}=$ **0.167** (equal to $r-Hc=1-0.5\times1.667=0.167$ ✓).
4. $e_2=r-c=1-1.667=$ **−0.667** (the output is **above** the input; the amplitude of the output is not designed to equal the input since $H\ne1$).
5. $e_3=\dfrac r{K_H}-c=\dfrac1{0.5}-1.667=$ **0.333**.
:::

### 3.3 Disturbances

{{fig:cd_dist|A loop with an input R and a disturbance D entering between the two forward blocks.}}

:::derive Response to a disturbance, and how to reject it
1. By superposition: set $D=0$ and get $\dfrac{G_1G_2}{1+G_1G_2H}R$; set $R=0$ and treat $D$ as the input: $C_D=\dfrac{G_2}{1+G_1G_2H}D$.
2. $C=\dfrac{G_1G_2}{1+G_1G_2H}R+\dfrac{G_2}{1+G_1G_2H}D$. The error at the summer is $E=R-HC$.
3. The part of the error caused by $D$ is $E_D=-\dfrac{G_2H}{1+G_1G_2H}D$.
4. If $|G_1G_2H|\gg1$: $E_D\approx-\dfrac{D}{G_1}$ and $C_D\approx\dfrac{D}{G_1H}$. So the disturbance effect is cut by a **large $G_1$** (the gain before the point where the disturbance enters).
5. A large $G_2$ does not help: it amplifies $D$ at the same time as the loop gain. A pole (integrator) in $G_1$ makes the steady error due to a step $D$ zero.
:::

:::answer
**Reference equation:** $E_D=-\dfrac{G_2H}{1+G_1G_2H}D$, steady value from the final-value theorem. $G_2=\dfrac1{s+2}$, $H=1$, $R=0$, step disturbance $D=\dfrac1s$. Compare $G_1=K$ with $G_1=\dfrac Ks$.

1. **Case $G_1=K$.** $E_D=-\dfrac{1/(s+2)}{1+K/(s+2)}\cdot\dfrac1s=-\dfrac{1}{(s+2+K)\,s}$.
2. $e_{ss}=\lim_{s\to0}sE_D=-\dfrac1{2+K}$. For $K=10$: $-0.083$. The error is reduced by raising $K$ but never reaches zero.
3. **Case $G_1=\dfrac Ks$.** $1+G_1G_2=\dfrac{s(s+2)+K}{s(s+2)}$, so $E_D=-\dfrac{1}{s+2}\cdot\dfrac{s(s+2)}{s(s+2)+K}\cdot\dfrac1s=-\dfrac{1}{s^2+2s+K}$.
4. $e_{ss}=\lim_{s\to0}sE_D=\mathbf{0}$. The integrator **in $G_1$** (before the point where $D$ enters) removes the steady error due to a step disturbance.
5. Check: the loop $s^2+2s+K$ is stable for $K>0$ (all coefficients positive), so the theorem applies.
:::

### 3.4 Sensitivity

{{fig:cd_loop|Standard loop: T = G/(1+GH) and the sensitivity of T to G.}}

:::derive Sensitivity of the closed-loop gain to a parameter
1. The sensitivity of a quantity $T$ to a parameter $G$ is $S_G^T=\dfrac{dT/T}{dG/G}=\dfrac GT\dfrac{dT}{dG}$.
2. For $T=\dfrac{G}{1+GH}$: $\dfrac{dT}{dG}=\dfrac{(1+GH)-GH}{(1+GH)^2}=\dfrac1{(1+GH)^2}$.
3. $S_G^T=\dfrac GT\cdot\dfrac{1}{(1+GH)^2}=\dfrac{1+GH}{1}\cdot\dfrac1{(1+GH)^2}=\dfrac1{1+GH}$.
4. For the feedback element: $S_H^T=-\dfrac{GH}{1+GH}\approx-1$ for large $GH$: the closed-loop gain is only as accurate as the feedback path.
5. The sensitivity is small (good) when the loop gain $|GH|$ is large. Frequency-wise this holds at low frequency, where $|GH|$ is large.
:::

**Bounded input, bounded output (BIBO) stability.** An LTI system is BIBO stable if every bounded input gives a bounded output; this happens iff the impulse response is absolutely integrable, $\int_{-\infty}^{\infty}|h(t)|dt<\infty$, i.e. iff the region of convergence of $H(s)$ includes the $j\omega$ axis. For a causal system, this means all poles lie strictly in the left half-plane.

## 4. Stability and the Routh–Hurwitz test

{{fig:cd_stabpoles|Where the poles lie decides what each mode does.}}

A pole at $s=a+jb$ contributes a mode $e^{at}\cos(bt+\phi)$ to the response. If $a<0$ the mode dies out; if $a>0$ it grows; if $a=0$ it neither grows nor decays. Therefore the system is

| Condition on the closed-loop poles | Verdict |
|---|---|
| All in the open left half-plane | Stable (BIBO and asymptotically) |
| Any in the right half-plane, or a repeated pole on the $j\omega$ axis | Unstable |
| Simple (non-repeated) poles on the $j\omega$ axis, the rest in the left half-plane | Marginally stable |

{{fig:cd_stabpoles|Pole positions and the mode each one gives.}}

:::derive Why the stability table reads this way
1. A simple pole at $a+jb$ gives, by partial fractions and inverse transform, a mode $e^{at}\cos(bt+\phi)$.
2. $a<0$: $e^{at}\to0$, the mode dies out.
3. $a>0$: $e^{at}\to\infty$, the mode grows.
4. $a=0$ and simple: $\cos(bt+\phi)$ neither grows nor decays: bounded, marginal.
5. A **repeated** pole at $s=-a$ gives terms $t^ke^{-at}$ (the transform of $t^ke^{-at}$ is $\dfrac{k!}{(s+a)^{k+1}}$).
6. On the axis, $a=0$ and a double pole at $\pm jb$ gives $\dfrac{2bs}{(s^2+b^2)^2}\leftrightarrow t\sin bt$ (using $\mathcal L[t\sin bt]=\dfrac{2bs}{(s^2+b^2)^2}$): the amplitude grows linearly, so the system is unstable.
7. So: all poles in the open left half plane is stable; a simple pole pair on the axis gives marginal stability; any right-half-plane pole or a repeated axis pole is unstable. ✓
:::

### 4.1 The necessary condition, and the cubic

:::derive Why a cubic needs $a_2a_1>a_0$
1. Take $D(s)=s^3+a_2s^2+a_1s+a_0$. A necessary condition for all roots in the left half-plane is that every coefficient is positive (a missing or negative coefficient means a root in the right half-plane or on the axis).
2. The boundary of stability is a root on the $j\omega$ axis. Put $s=j\omega$: $-j\omega^3-a_2\omega^2+ja_1\omega+a_0=0$.
3. Real part: $a_0-a_2\omega^2=0$. Imaginary part: $\omega(a_1-\omega^2)=0$, so $\omega^2=a_1$.
4. Substituting: $a_0=a_2a_1$. This is the marginal condition.
5. For $a_2a_1>a_0$ the system is stable (check: $a_0\to0$ gives roots near $0$ and $-a_2,\dots$, with the small root negative).
:::

### 4.2 The Routh array

For $D(s)=a_ns^n+a_{n-1}s^{n-1}+\cdots+a_0$ the first two rows are the alternate coefficients; each later entry is a negative determinant divided by the entry above:
$$b_1=\frac{a_{n-1}a_{n-2}-a_na_{n-3}}{a_{n-1}},\qquad c_1=\frac{b_1a_{n-3}-a_{n-1}b_2}{b_1},\ \dots$$
**The number of sign changes in the first column equals the number of roots in the right half-plane.** Only the sign matters, so a whole row may be multiplied by a positive number.

:::answer
**Reference equations:** Routh array; first-column sign changes = RHP roots. $D(s)=s^3+6s^2+8s+K$ — the closed loop of $G=\dfrac K{s(s+2)(s+4)}$ with unity feedback.

1. Rows: $s^3$: $1,\ 8$; $s^2$: $6,\ K$.
2. $s^1$: $\dfrac{6\cdot8-1\cdot K}{6}=\dfrac{48-K}{6}$. $s^0$: $K$.
3. Stable needs every first-column entry $>0$: $K>0$ and $48-K>0$, so **$0<K<48$**.
4. At $K=48$ the $s^1$ row is zero. The auxiliary equation from the row above is $6s^2+48=0\Rightarrow s=\pm j\sqrt8=\pm j2.83$ rad/s: the sustained oscillation frequency.
5. Check by the cubic condition: $a_2a_1=6\times8=48>K$ ✓ (same limit).
:::

### 4.3 Special cases

{{fig:cd_routhshift|Shifting the imaginary axis to the left to test a stability margin.}}

1. **A zero in the first column with other entries non-zero in that row:** replace the zero by a small $\varepsilon>0$, continue, then let $\varepsilon\to0$ and read the signs.
2. **A whole row of zeros:** the row above gave an even polynomial, the auxiliary polynomial $A(s)$; its roots are symmetric about the origin (pairs $\pm\sigma$ or $\pm j\omega$) and are also roots of $D(s)$. Replace the zero row by the coefficients of $\dfrac{dA}{ds}$ and continue.
3. **Relative stability** (all roots to the left of $s=-\sigma_0$): substitute $s=z-\sigma_0$ and apply Routh to the polynomial in $z$.

:::answer
**Reference equations:** Routh array with the auxiliary polynomial. $D(s)=s^5+2s^4+24s^3+48s^2-25s-50$.

1. Rows: $s^5$: $1,\ 24,\ -25$; $s^4$: $2,\ 48,\ -50$.
2. $s^3$: $\dfrac{2\cdot24-1\cdot48}{2}=0$ and $\dfrac{2(-25)-1(-50)}{2}=0$. The whole row is zero.
3. Auxiliary polynomial (from the $s^4$ row): $A(s)=2s^4+48s^2-50$. Its derivative is $8s^3+96s$, so the $s^3$ row becomes $8,\ 96$.
4. $s^2$: $\dfrac{8\cdot48-2\cdot96}{8}=24$ and $\dfrac{8(-50)-0}{8}=-50$. $s^1$: $\dfrac{24\cdot96-8(-50)}{24}=112.7$. $s^0$: $-50$.
5. First column: $1,\ 2,\ 8,\ 24,\ 112.7,\ -50$ gives **one sign change: one RHP root**.
6. Roots of $A(s)=0$: $s^4+24s^2-25=(s^2-1)(s^2+25)$, so $s=\pm1,\ \pm j5$. These are roots of $D(s)$ also.
7. Check: $D(s)=(s^2-1)(s^2+25)(s+2)$, whose roots are $+1$ (RHP), $-1$, $-2$ and $\pm j5$: one in the RHP and two on the $j\omega$ axis ✓.
:::

:::answer
**Reference equations:** substitute $s=z-\sigma_0$, then Routh in $z$. Question: can the loop $D(s)=s^3+6s^2+8s+K$ have all poles to the left of $s=-1$?

1. $s=z-1$: $(z-1)^3+6(z-1)^2+8(z-1)+K=z^3-3z^2+3z-1+6z^2-12z+6+8z-8+K$.
2. $D(z)=z^3+3z^2-z+(K-3)$.
3. A coefficient of $-1$ is negative: the necessary condition fails for every $K$.
4. **No value of $K>0$ puts all poles left of $-1$.** The real-axis break-away point of this locus is at $-0.845$, to the right of $-1$, so one pole is always to the right of $-1$ for small $K$.
5. Check: at $K=3$ the roots of $s^3+6s^2+8s+3$ are $-0.70,\ -1,\ -4.30$, and $-0.70>-1$ ✓.
:::

### 4.4 Transport delay

A pure delay $e^{-sT_d}$ is not rational, so Routh cannot be applied directly. Approximate with the Padé form $e^{-sT_d}\approx\dfrac{1-sT_d/2}{1+sT_d/2}$ (a right-half-plane zero, which adds phase lag without changing the magnitude), then apply Routh. The delay has $|e^{-j\omega T_d}|=1$ and phase $-\omega T_d$ rad, so on a Bode plot it only lowers the phase margin.

## 5. Root locus

The **root locus** is the path of the closed-loop poles as one gain $K$ varies from $0$ to $\infty$, for $1+KG(s)H(s)=0$ (open-loop poles and zeros fixed).

:::derive The two conditions: angle and magnitude
1. The closed-loop poles satisfy $1+KG(s)H(s)=0$, i.e. $KG(s)H(s)=-1$.
2. A complex equation is two real equations. Take the magnitude: $|KG(s)H(s)|=1$ (magnitude condition), which gives $K=\dfrac{1}{|G(s)H(s)|}$ at a point $s$ already on the locus.
3. Take the angle: $\angle G(s)H(s)=\pm180^\circ(2q+1)$, $q=0,1,2,\dots$ (angle condition). For $K>0$ this decides **whether a point $s$ is on the locus**; $K$ is then found from the magnitude.
4. For $K<0$ (the complementary root locus) the angle condition becomes $\angle GH=\pm360^\circ q$ (that is $0^\circ$): the real-axis rule flips, the asymptote angles are $\dfrac{360^\circ q}{P-Z}$.
:::

### 5.1 Rules

| Rule | Statement |
|---|---|
| Number of branches | $\max(P,Z)$, where $P$ = open-loop poles, $Z$ = open-loop zeros |
| Start and end | Branches start at open-loop poles ($K=0$) and end at open-loop zeros ($K=\infty$); the $P-Z$ unmatched branches end at infinity |
| Real axis | A point is on the locus ($K>0$) if the number of open-loop poles **plus** zeros to its right is **odd** |
| Symmetry | About the real axis |
| Asymptote angles | $\theta_q=\dfrac{(2q+1)180^\circ}{P-Z}$, $q=0,\dots,P-Z-1$ |
| Centroid | $\sigma_c=\dfrac{\sum\text{poles}-\sum\text{zeros}}{P-Z}$ |
| Break-away / break-in | Solutions of $\dfrac{dK}{ds}=0$ that lie on the locus |
| Imaginary-axis crossing | From Routh (zero row) or $s=j\omega$ in $1+KGH=0$ |
| Angle of departure / arrival | $\phi_d=180^\circ-\sum\angle(\text{from other poles})+\sum\angle(\text{from zeros})$ |

Every row of this table is proved on the [main Control page](cs-control.html) (see the proofs under *Stability* and *Routh and root locus: the remaining rules*). The one row not proved there is the crossing of the imaginary axis:

{{fig:rootlocus|A root locus crossing the imaginary axis at the stability limit.}}

:::derive Imaginary-axis crossing by $s=j\omega$
1. At the stability limit two closed-loop poles are on the imaginary axis: put $s=j\omega$ in $1+KG(s)H(s)=0$.
2. Take $G=\dfrac K{s(s+1)(s+5)}$: $s^3+6s^2+5s+K=0$.
3. $(j\omega)^3=-j\omega^3$ and $(j\omega)^2=-\omega^2$: $-j\omega^3-6\omega^2+5j\omega+K=0$.
4. Real part: $K-6\omega^2=0$, so $K=6\omega^2$.
5. Imaginary part: $\omega(5-\omega^2)=0$, so $\omega^2=5$ (the root $\omega=0$ is the trivial one).
6. $\omega=2.236$ rad/s and $K=6\times5=30$.
7. Same result from Routh: the $s^1$ row $\dfrac{6\times5-K}6=0$ gives $K=30$, and the $s^2$ row's auxiliary equation $6s^2+30=0$ gives $s=\pm j\sqrt5$ ✓.
:::

:::derive Centroid and asymptote angles
1. Write $1+KG(s)H(s)=0$ as $s^P+a_{P-1}s^{P-1}+\cdots+K(s^Z+b_{Z-1}s^{Z-1}+\cdots)=0$, where $a_{P-1}=-\sum p_i$ and $b_{Z-1}=-\sum z_i$ (sums of poles and zeros).
2. Divide the polynomials: for large $|s|$, $\dfrac{N(s)}{D(s)}\approx\dfrac{1}{s^{P-Z}+(a_{P-1}-b_{Z-1})s^{P-Z-1}}$, because the two highest terms dominate.
3. Compare with $(s+\sigma)^{P-Z}\approx s^{P-Z}+(P-Z)\sigma s^{P-Z-1}$: the two agree when $(P-Z)\sigma=a_{P-1}-b_{Z-1}$. Hence $\sigma=\dfrac{a_{P-1}-b_{Z-1}}{P-Z}$, and the asymptotes meet at $-\sigma=\dfrac{\sum p_i-\sum z_i}{P-Z}$ on the real axis (the centroid).
4. Far away the characteristic equation is $(s+\sigma)^{P-Z}=-K$. Writing $s+\sigma=re^{j\theta}$: $r^{P-Z}e^{j(P-Z)\theta}=Ke^{j180^\circ(2q+1)}$, so $\theta=\dfrac{180^\circ(2q+1)}{P-Z}$.
:::

{{fig:cd_rl_asym|Root locus of K/[s(s+2)(s+4)] with its asymptotes, centroid and the jω crossing.}}

{{fig:cd_rl_break|K as a function of the position on the real axis: the maximum is the break-away point.}}

:::derive Why break-away points satisfy $dK/ds=0$
1. On the real axis between two poles the locus starts at one pole ($K=0$) and finishes at the next ($K=0$ again). So $K$ goes up from $0$ to a maximum and back to $0$.
2. At the maximum two branches meet (a double root of the characteristic equation) and then leave the axis. A double root means $D(s)+KN(s)=0$ and its derivative vanish together; eliminating $K$ gives $\dfrac{dK}{ds}=0$ with $K=-\dfrac{D(s)}{N(s)}$.
3. Therefore solve $\dfrac{d}{ds}\left[\dfrac{D(s)}{N(s)}\right]=0$, equivalently $\sum\dfrac1{s-p_i}=\sum\dfrac1{s-z_i}$.
4. Keep only roots that lie on the locus (odd count rule) with $K>0$. A maximum of $K$ between two poles is a **break-away**; a minimum between two zeros is a **break-in**.
:::

:::answer
**Reference equations:** $P=3,\ Z=0$. Centroid $\sigma_c=\dfrac{\sum p-\sum z}{P-Z}$; asymptote angles $\dfrac{180^\circ(2q+1)}{P-Z}$; $K=-s(s+2)(s+4)$ on the real axis; Routh for the axis crossing. $G(s)H(s)=\dfrac{K}{s(s+2)(s+4)}$.

1. Poles at $0,\ -2,\ -4$; no zeros; three branches.
2. Real-axis segments: odd count to the right gives $[-2,0]$ and $(-\infty,-4]$.
3. Centroid: $\dfrac{0-2-4}{3}=-2$. Angles: $60^\circ,\ 180^\circ,\ 300^\circ$.
4. Break-away: $K=-(s^3+6s^2+8s)$, $\dfrac{dK}{ds}=-(3s^2+12s+8)=0\Rightarrow s=\dfrac{-12\pm\sqrt{48}}{6}=-0.845$ or $-3.155$.
5. $-3.155$ lies in $[-4,-2]$, which is **not** on the locus (two poles to its right: even). So the break-away point is **$s=-0.845$**, with $K=0.845\times1.155\times3.155=3.08$.
6. Axis crossing: from the previous Routh problem, $K=48$, $s=\pm j2.83$.
7. Check: at $K=48$ the three roots are $-6$ and $\pm j2.83$; sum $=-6$ equals $-(0+2+4)=-6$ ✓ (the sum of the closed-loop poles is constant).
:::

{{fig:cd_departure|Angle of departure from a complex pole.}}

:::derive Angle of departure
1. Take a test point $s_1$ very close to a complex open-loop pole $p_1$, at a small distance and angle $\phi_d$.
2. The angle condition says that the angles from the zeros minus the angles from all poles add to $180^\circ(2q+1)$.
3. As $s_1\to p_1$, the vectors from the other poles and zeros to $s_1$ become the vectors to $p_1$ itself, so their angles are fixed numbers. Only the angle of the vector from $p_1$ to $s_1$ is unknown: it is the departure angle $\phi_d$.
4. Writing the angle condition $\sum\angle z-\sum_{i\ne1}\angle p_i-\phi_d=180^\circ$ and solving: $\phi_d=\sum\angle z-\sum_{i\ne1}\angle p_i-180^\circ\equiv180^\circ+\sum\angle z-\sum_{i\ne1}\angle p_i$ (mod $360^\circ$). For a complex zero, the angle of arrival is $180^\circ-\sum\angle(\text{other zeros})+\sum\angle(\text{poles})$.
:::

:::answer
**Reference equation:** $\phi_d=180^\circ+\sum\angle z-\sum_{i\ne1}\angle p_i$. $G(s)H(s)=\dfrac{K}{s(s+4)(s^2+4s+20)}$, poles $0,\ -4,\ -2\pm j4$; take $p_1=-2+j4$.

1. Vector from the pole at $0$ to $p_1$: $(-2,\ 4)$ so the angle is $180^\circ-\tan^{-1}\frac42=116.6^\circ$.
2. Vector from $-4$ to $p_1$: $(2,\ 4)$, angle $63.4^\circ$.
3. Vector from $-2-j4$ to $p_1$: $(0,\ 8)$, angle $90^\circ$.
4. $\phi_d=180^\circ-(116.6^\circ+63.4^\circ+90^\circ)=180^\circ-270^\circ=\mathbf{-90^\circ}$.
5. Check: the lower conjugate pole departs at $+90^\circ$ (mirror image). The locus leaves each complex pole vertically downward/upward toward the real axis ✓ (figure).
:::

{{fig:cd_rlcircle|A pole–zero pair on the real axis gives a circular locus.}}

:::derive The locus of $K(s+3)/[s(s+2)]$ is a circle
1. The characteristic equation is $s(s+2)+K(s+3)=0$, so $K=-\dfrac{s^2+2s}{s+3}$ must be real.
2. Let $s=\sigma+j\omega$. Multiply top and bottom by the conjugate $(\sigma+3)-j\omega$. The imaginary part of the numerator must vanish: $(\sigma^2-\omega^2+2\sigma)(-\omega)+(2\sigma\omega+2\omega)(\sigma+3)=0$.
3. Expand and factor $\omega$: $\omega\left[-\sigma^2+\omega^2-2\sigma+2\sigma^2+6\sigma+2\sigma+6\right]=\omega\left[\sigma^2+\omega^2+6\sigma+6\right]=0$.
4. $\omega=0$ is the real axis. Otherwise $\sigma^2+6\sigma+\omega^2+6=0\Rightarrow(\sigma+3)^2+\omega^2=3$: a circle with centre $-3$ (the zero) and radius $\sqrt3$.
5. It cuts the real axis at $-3\pm\sqrt3=-1.27$ and $-4.73$: these are the break-away and break-in points, found also from $\dfrac{dK}{ds}=0\Rightarrow s^2+6s+6=0$.
:::

**Rules for stability from the locus.** Poles are stable while the locus is in the left half-plane. The range of $K$ is read by applying the magnitude condition at the crossing. Adding a **pole** to $GH$ pushes the locus to the right (less stable); adding a **zero** pulls it to the left (more stable and faster).

## 6. Frequency response

For a stable system with input $A\sin\omega t$ the steady output is $A|G(j\omega)|\sin\left(\omega t+\angle G(j\omega)\right)$. The curves of $|G(j\omega)|$ and $\angle G(j\omega)$ against $\omega$ are the frequency response.

### 6.1 Resonance of the second-order system

:::derive $M_r$, $\omega_r$ and bandwidth of the standard second-order system
1. $T(j\omega)=\dfrac{1}{1-u^2+j2\zeta u}$ with $u=\dfrac\omega{\omega_n}$. So $|T|^2=\dfrac1{(1-u^2)^2+4\zeta^2u^2}$.
2. The peak of $|T|$ is the minimum of the denominator. Put $v=u^2$: $f(v)=(1-v)^2+4\zeta^2v$, $\dfrac{df}{dv}=-2(1-v)+4\zeta^2=0\Rightarrow v=1-2\zeta^2$.
3. This is real and positive only for $\zeta<\dfrac1{\sqrt2}=0.707$. So $\omega_r=\omega_n\sqrt{1-2\zeta^2}$.
4. At the minimum: $f=(2\zeta^2)^2+4\zeta^2(1-2\zeta^2)=4\zeta^2-4\zeta^4=4\zeta^2(1-\zeta^2)$. So $M_r=\dfrac{1}{2\zeta\sqrt{1-\zeta^2}}$.
5. **Bandwidth** (the frequency where $|T|^2=\frac12$): $(1-v)^2+4\zeta^2v=2\Rightarrow v^2+(4\zeta^2-2)v-1=0$, with the positive root $v=1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}$. So $\omega_b=\omega_n\sqrt{1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}}$; for $\zeta=0.707$, $\omega_b=\omega_n$.
6. The phase at $\omega=\omega_n$ is $-90^\circ$ whatever $\zeta$ is, and $|T(j\omega_n)|=\dfrac1{2\zeta}$.
:::

{{fig:cd_bode2|Magnitude and phase of the standard second-order system for several ζ.}}

:::answer
**Reference equations:** $M_r=\dfrac1{2\zeta\sqrt{1-\zeta^2}}$, $\omega_r=\omega_n\sqrt{1-2\zeta^2}$, $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$. Take $\zeta=0.4$, $\omega_n=10$ rad/s.

1. $1-\zeta^2=0.84$, so $\sqrt{0.84}=0.9165$.
2. $M_r=\dfrac{1}{2\times0.4\times0.9165}=1.364$ (that is $2.7$ dB).
3. $\omega_r=10\sqrt{1-2(0.16)}=10\sqrt{0.68}=8.25$ rad/s.
4. Bandwidth: $4\zeta^4-4\zeta^2+2=0.1024-0.64+2=1.4624$; $\sqrt{}=1.2093$; $v=0.68+1.2093=1.889$; $\omega_b=10\sqrt{1.889}=13.7$ rad/s.
5. Check: time-domain overshoot of the same system is 25.4 %, consistent with a peak ratio $M_r>1$; for $\zeta=0.707$ both vanish together.
:::

### 6.2 First-order system, Bode construction

{{fig:cd_bode1|Bode plot of a first-order lag with the straight-line approximation.}}

For $G=\dfrac1{1+j\omega/\omega_c}$: $20\log|G|=-10\log\left(1+\dfrac{\omega^2}{\omega_c^2}\right)$. For $\omega\ll\omega_c$ it is $0$ dB; for $\omega\gg\omega_c$ it is $-20\log\dfrac{\omega}{\omega_c}$, i.e. $-20$ dB per decade ($-6$ dB per octave). At the corner it is exactly $-3.01$ dB and the phase is $-45^\circ$. Each factor contributes:

| Factor | Magnitude slope after the corner | Phase |
|---|---|---|
| $K$ | flat at $20\log K$ | $0$ ($-180^\circ$ if $K<0$) |
| $\dfrac1{s^N}$ | $-20N$ dB/dec through $\omega=1$ at $-20N\log\omega$ | $-90^\circ N$ |
| $\dfrac1{1+sT}$ | $-20$ at $\omega=1/T$ | $0\to-90^\circ$ |
| $1+sT$ | $+20$ at $\omega=1/T$ | $0\to+90^\circ$ |
| Second-order $\dfrac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$ | $-40$ at $\omega_n$ | $0\to-180^\circ$ |

{{fig:cd_bode1|A single pole as an example of the corner construction.}}

:::derive Slopes and phases in the Bode factor table
1. **$K$:** $20\log\lvert K\rvert$ is a constant; the phase is 0, or $-180^\circ$ if $K<0$ (angle of a negative number).
2. **$\dfrac1{s^N}$:** $\left\lvert\dfrac1{(j\omega)^N}\right\rvert=\omega^{-N}$, so $20\log=-20N\log\omega$: slope $-20N$ dB/dec, and it equals $0$ dB at $\omega=1$. Phase $=-90^\circ N$ (each $\dfrac1j$ has angle $-90^\circ$).
3. **$\dfrac1{1+sT}$:** $\omega\ll\dfrac1T$ gives $0$ dB; $\omega\gg\dfrac1T$ gives $-20\log\omega T$: slope $-20$ after the corner. Phase $-\tan^{-1}\omega T$: $0\to-90^\circ$.
4. **$1+sT$:** the reciprocal of step 3, so the slope is $+20$ and the phase $0\to+90^\circ$.
5. **Second order:** $G(j\omega)=\dfrac1{1-u^2+j2\zeta u}$ with $u=\dfrac\omega{\omega_n}$.
6. For $u\ll1$: $G\to1$, $0$ dB, phase $0$.
7. For $u\gg1$: $G\to\dfrac1{-u^2}$, $\lvert G\rvert=u^{-2}$, $20\log=-40\log u$: slope $-40$ dB/dec, phase $-180^\circ$.
8. At $u=1$: $G=\dfrac1{j2\zeta}$, phase $-90^\circ$, magnitude $\dfrac1{2\zeta}$ (the resonant bump for small $\zeta$).
:::

**Construction steps.** (i) Write $G$ in time-constant form. (ii) Mark the corner frequencies. (iii) Start at low frequency with slope $-20N$ passing through $20\log K$ at $\omega=1$ rad/s (extended if needed). (iv) Add the slope change at each corner. (v) Add phases.

:::answer
**Reference equations:** a straight line of slope $m$ dB/decade changes by $m\log_{10}(\omega_2/\omega_1)$ dB; $20\log_{10}(\omega_2/\omega_1)$ per decade per integrator. $G(s)=\dfrac{100(s+1)}{s(s+10)(s+100)}$.

1. Time-constant form: $G=\dfrac{100\cdot1}{10\cdot100}\cdot\dfrac{(1+s)}{s(1+s/10)(1+s/100)}=\dfrac{0.1(1+s)}{s(1+0.1s)(1+0.01s)}$. So $K=0.1$ (that is $-20$ dB), one integrator.
2. Corners: $1$ (zero), $10$ (pole), $100$ (pole).
3. Low frequency: slope $-20$ dB/dec through $20\log0.1=-20$ dB at $\omega=1$.
4. After $\omega=1$ (zero): slope $0$. After $10$: $-20$. After $100$: $-40$.
5. Magnitude at corners: at $\omega=1$: $-20$ dB; flat to $\omega=10$: $-20$ dB; then $-20$ dB/dec to $100$: $-40$ dB; then $-40$ dB/dec.
6. Phase: starts at $-90^\circ$; the zero lifts to $0^\circ$ over $0.1$–$10$, the poles pull to $-180^\circ$ in the end.
:::

### 6.3 Nyquist: the argument principle

{{fig:cd_argprin|A contour that encloses Z zeros and P poles of Q(s) maps to a curve that encircles the origin Z−P times.}}

:::derive Argument principle and the Nyquist criterion
1. Let $Q(s)=\dfrac{\prod(s-z_i)}{\prod(s-p_i)}$. Each factor $(s-a)$ changes angle by $-360^\circ$ (one clockwise turn) when the point $s$ goes once clockwise around a contour that encloses $a$, and by $0$ if $a$ lies outside.
2. So the angle of $Q$ changes by $360^\circ(P_C-Z_C)$ counter-clockwise, where $Z_C$ and $P_C$ are the numbers of zeros and poles of $Q$ inside the contour: the plot of $Q(s)$ encircles the origin $N=Z_C-P_C$ times **clockwise**.
3. Take $Q(s)=1+G(s)H(s)$, whose zeros are the closed-loop poles and whose poles are the open-loop poles.
4. Let the contour enclose the whole right half-plane (the Nyquist contour: the $j\omega$ axis from $-j\infty$ to $+j\infty$ closed by a clockwise arc of infinite radius). Then $Z_C=Z$ (closed-loop poles in the RHP) and $P_C=P$ (open-loop RHP poles).
5. So $N=Z-P$, and $Z=N+P$. **The system is stable iff $Z=0$**, that is, the plot of $GH$ encircles $-1$ counter-clockwise exactly $P$ times (since the plot of $1+GH$ around $0$ is the plot of $GH$ around $-1$).
:::

{{fig:cd_nyqcont|The Nyquist contour and its indentations around poles on the imaginary axis.}}

**Closing the plot.** A pole of $GH$ at the origin makes the contour indent around it with a small semicircle, $s=\varepsilon e^{j\theta}$ ($\theta$ from $-90^\circ$ to $+90^\circ$ with the contour going the way shown). For $G\approx\dfrac{K}{s^n}$ this maps to $\dfrac{K}{\varepsilon^n}e^{-jn\theta}$: an arc of **infinite radius** turning $n\times180^\circ$ **clockwise**. For a type-1 system, the plot closes with a half-turn clockwise through the right half-plane.

{{fig:cd_nyqclose|G = 2/[s(1+s)]: the plot for ω from 0⁺ to ∞, its mirror image, and the large closing arc.}}

:::answer
**Reference equations:** $Z=N+P$ (with $N$ counted positive clockwise); at the origin each pole adds a clockwise half-turn of infinite radius. $G(s)H(s)=\dfrac{2}{s(1+s)}$, unity feedback.

1. $P=0$ (open-loop poles at $0$ and $-1$: none in the RHP).
2. At $\omega\to0^+$: $G\to\dfrac{2}{j\omega}$, magnitude $\infty$ at angle $-90^\circ$ with real part $\to-2$ (from $G=\dfrac{2}{j\omega(1+j\omega)}=\dfrac{-2-j\,2/\omega}{1+\omega^2}$, real part $=\dfrac{-2}{1+\omega^2}\to-2$).
3. At $\omega\to\infty$: $G\to0$ at $-180^\circ$.
4. $\mathrm{Re}\,G=\dfrac{-2}{1+\omega^2}$ lies between $-2$ and $0$, and $\mathrm{Im}\,G=\dfrac{-2}{\omega(1+\omega^2)}<0$ for every $\omega>0$: the plot never crosses the negative real axis. The closing arc is on the right (clockwise through the right half-plane). A ray from $-1$ along the negative real axis meets no part of the contour, so $-1$ is **not enclosed**.
5. So $N=0$, $Z=0+0=0$: stable. Check: $s^2+s+2$ has roots $-0.5\pm j1.32$ (left half-plane) ✓.
:::

{{fig:cd_nyqrhp|G = K/(s−1) has an open-loop pole in the RHP: the Nyquist plot must encircle −1 once counter-clockwise.}}

:::answer
**Reference equation:** $Z=N+P$. $G(s)=\dfrac{K}{s-1}$, unity feedback, $K=2$ and $K=0.5$.

1. $P=1$ (the pole $s=1$).
2. $G(j\omega)=\dfrac{K}{j\omega-1}=\dfrac{-K(1+j\omega)}{1+\omega^2}$: at $\omega=0$ it is $-K$; at $\omega=\infty$ it is $0$. The plot is a circle with centre $-K/2$ and radius $K/2$ (shown above).
3. $K=2$: the circle (centre $-1$) encircles $-1$ once, counter-clockwise: $N=-1$, $Z=-1+1=0$ stable.
4. $K=0.5$: the circle (centre $-0.25$, radius $0.25$) does not enclose $-1$: $N=0$, $Z=1$ unstable.
5. Check by direct algebra: closed loop $1+G=0\Rightarrow s-1+K=0\Rightarrow s=1-K$: $s=-1$ for $K=2$ and $s=+0.5$ for $K=0.5$ ✓. In general stable iff $K>1$.
:::

### 6.4 Gain margin and phase margin

{{fig:cd_gmpm|Gain margin and phase margin on the Nyquist plot and the Bode plot.}}

- **Phase crossover frequency** $\omega_{pc}$: where $\angle G(j\omega)=-180^\circ$. **Gain margin** $GM=\dfrac{1}{|G(j\omega_{pc})|}$ (or $-20\log|G|$ dB).
- **Gain crossover frequency** $\omega_{gc}$: where $|G(j\omega)|=1$. **Phase margin** $PM=180^\circ+\angle G(j\omega_{gc})$.
- For a stable closed loop both margins are positive (for a minimum-phase, simple system). A rough link to damping: $\zeta\approx\dfrac{PM}{100^\circ}$ for $PM\le60^\circ$.

:::answer
**Reference equations:** $GM=\dfrac1{|G(j\omega_{pc})|}$; $PM=180^\circ+\angle G(j\omega_{gc})$. $G(s)=\dfrac{2}{s(s+1)(s+2)}$, unity feedback.

1. Phase: $\angle G=-90^\circ-\tan^{-1}\omega-\tan^{-1}\dfrac\omega2$. Set $=-180^\circ$: $\tan^{-1}\omega+\tan^{-1}\dfrac\omega2=90^\circ$, so $\omega\cdot\dfrac\omega2=1$, $\omega_{pc}=\sqrt2=1.414$ rad/s.
2. $|G(j\sqrt2)|=\dfrac{2}{\sqrt2\cdot\sqrt{1+2}\cdot\sqrt{2+4}}=\dfrac2{\sqrt{36}}=\dfrac13$. $GM=\mathbf3$ ($9.54$ dB).
3. $|G|=1$: $\omega^2(\omega^2+1)(\omega^2+4)=4$. With $u=\omega^2$: $u(u+1)(u+4)=4$, $u=0.5616$, $\omega_{gc}=0.749$ rad/s.
4. $\angle G(j0.749)=-90^\circ-36.8^\circ-20.5^\circ=-147.3^\circ$. $PM=180^\circ-147.3^\circ=\mathbf{32.7^\circ}$.
5. Check by Routh on $s^3+3s^2+2s+2$: $3\times2=6>2$, stable, and the marginal gain is $K=6=3\times2$ ✓ ($GM=6/2=3$).
:::

## 7. State-space analysis

{{fig:cd_ss|The block diagram of ẋ = Ax + Bu, y = Cx + Du.}}

{{fig:cd_rcstate|A series RC circuit: choose the capacitor voltage as the state.}}

The **state** is the smallest set of variables $x_1,\dots,x_n$ such that their values at $t_0$ and the input for $t\ge t_0$ fix the output for all $t\ge t_0$ (its number is the system order). For energy storage elements, the states are the capacitor voltages and inductor currents.

:::derive State equations of the RC circuit, and the transfer function from them
1. Series loop: $u=Ri+v_c$ with $i=C\dot v_c$. Choose $x=v_c$: $RC\dot x+x=u$.
2. So $\dot x=-\dfrac1{RC}x+\dfrac1{RC}u$, $y=x$: $A=-\dfrac1{RC}$, $B=\dfrac1{RC}$, $C=1$, $D=0$.
3. In general, Laplace transform with $x(0)=0$: $sX=AX+BU\Rightarrow X=(sI-A)^{-1}BU$, and $Y=CX+DU$.
4. Thus $\dfrac{Y}{U}=C(sI-A)^{-1}B+D$. The poles of the transfer function are the eigenvalues of $A$ (the roots of $|sI-A|=0$).
5. For the RC circuit: $\dfrac{1}{s+1/RC}\cdot\dfrac1{RC}=\dfrac{1}{1+RCs}$ ✓.
:::

### 7.1 Canonical forms

For $\dfrac{Y}{U}=\dfrac{b_ms^m+\cdots+b_0}{s^n+a_{n-1}s^{n-1}+\cdots+a_0}$, the **controllable canonical form** is
$$A=\begin{bmatrix}0&1&\cdots&0\\\vdots&&\ddots&\\0&0&\cdots&1\\-a_0&-a_1&\cdots&-a_{n-1}\end{bmatrix},\quad B=\begin{bmatrix}0\\\vdots\\0\\1\end{bmatrix},\quad C=\begin{bmatrix}b_0&b_1&\cdots\end{bmatrix}.$$
The **observable** form is its transpose duality ($A^T,\ C^T,\ B^T$). The **diagonal** (Jordan) form has the eigenvalues on the diagonal.

:::answer
**Reference equations:** controllable canonical form; $\Phi(t)=\mathcal L^{-1}\{(sI-A)^{-1}\}$. $\dfrac YU=\dfrac{s+3}{s^2+3s+2}$.

1. Denominator $s^2+3s+2$: $a_1=3,\ a_0=2$. Numerator $s+3$: $b_1=1,\ b_0=3$.
2. $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=\begin{bmatrix}3&1\end{bmatrix}$, $D=0$.
3. $(sI-A)^{-1}=\dfrac{1}{s^2+3s+2}\begin{bmatrix}s+3&1\\-2&s\end{bmatrix}$. Then $(sI-A)^{-1}B=\dfrac{1}{s^2+3s+2}\begin{bmatrix}1\\s\end{bmatrix}$ and $C(\cdot)=\dfrac{3+s}{s^2+3s+2}$ ✓.
4. Partial fractions of each entry (poles $-1,\ -2$): $\Phi(t)=\begin{bmatrix}2e^{-t}-e^{-2t}&e^{-t}-e^{-2t}\\-2e^{-t}+2e^{-2t}&-e^{-t}+2e^{-2t}\end{bmatrix}$.
5. Check: $\Phi(0)=I$ ✓ and $\dot\Phi(0)=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}=A$ ✓.
6. Unit-step output with zero initial state: $Y=\dfrac{s+3}{s(s+1)(s+2)}=\dfrac{1.5}s-\dfrac2{s+1}+\dfrac{0.5}{s+2}$, so $y(t)=1.5-2e^{-t}+0.5e^{-2t}$; $y(0)=0$ ✓, $y(\infty)=1.5=G(0)$ ✓.
:::

### 7.2 State transition matrix

The solution of $\dot x=Ax+Bu$ is
$$x(t)=\Phi(t)x(0)+\int_0^t\Phi(t-\tau)Bu(\tau)\,d\tau,\qquad\Phi(t)=e^{At}.$$
**Properties.** $\Phi(0)=I$; $\Phi^{-1}(t)=\Phi(-t)$; $\Phi(t_1+t_2)=\Phi(t_1)\Phi(t_2)$; $\Phi^n(t)=\Phi(nt)$; $\dot\Phi=A\Phi$.

### 7.3 Controllability and observability

- **Controllable:** every state can be moved to any other in finite time by $u(t)$. **Kalman test:** $\mathcal C=\begin{bmatrix}B&AB&\cdots&A^{n-1}B\end{bmatrix}$ has rank $n$.
- **Observable:** the initial state can be found from the output. **Kalman test:** $\mathcal O=\begin{bmatrix}C\\CA\\\vdots\\CA^{n-1}\end{bmatrix}$ has rank $n$.
- A transfer function with a **pole–zero cancellation** loses controllability or observability. The transfer function shows only the part that is both controllable and observable.

{{fig:cd_gilbert|Gilbert's test: with A diagonal, a zero in B (or C) isolates a mode.}}

:::derive Gilbert's test from the Kalman test
1. Take $A=\mathrm{diag}(p_1,p_2)$ with distinct $p_1\ne p_2$ and $B=\begin{bmatrix}b_1\\b_2\end{bmatrix}$.
2. $AB=\begin{bmatrix}p_1b_1\\p_2b_2\end{bmatrix}$, so $\mathcal C=\begin{bmatrix}b_1&p_1b_1\\b_2&p_2b_2\end{bmatrix}$ with determinant $b_1b_2(p_2-p_1)$.
3. Since $p_1\ne p_2$ this is zero iff $b_1b_2=0$.
4. So a diagonal system with distinct eigenvalues is controllable iff **no row of $B$ is zero**, and observable iff **no column of $C$ is zero** (the same steps with $\mathcal O$). A repeated eigenvalue needs the full Kalman test.
:::

:::answer
**Reference equations:** $\mathcal C=[B\ \ AB]$, $\mathcal O=\begin{bmatrix}C\\CA\end{bmatrix}$, full rank $=2$. (a) $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=[3\ \ 1]$. (b) $A=\mathrm{diag}(-1,-2)$, $B=\begin{bmatrix}1\\0\end{bmatrix}$, $C=[1\ \ 1]$.

1. (a) $AB=\begin{bmatrix}1\\-3\end{bmatrix}$; $\mathcal C=\begin{bmatrix}0&1\\1&-3\end{bmatrix}$, $\det=-1\ne0$: **controllable**.
2. (a) $CA=[3\ \ 1]\begin{bmatrix}0&1\\-2&-3\end{bmatrix}=[-2\ \ 0]$; $\mathcal O=\begin{bmatrix}3&1\\-2&0\end{bmatrix}$, $\det=2\ne0$: **observable**.
3. (b) $AB=\begin{bmatrix}-1\\0\end{bmatrix}$; $\mathcal C=\begin{bmatrix}1&-1\\0&0\end{bmatrix}$, rank $1<2$: **not controllable** (the mode at $-2$ is unreachable; $b_2=0$ ✓ Gilbert).
4. (b) $CA=[-1\ \ -2]$; $\mathcal O=\begin{bmatrix}1&1\\-1&-2\end{bmatrix}$, $\det=-1\ne0$: observable.
5. Check (b): $G=C(sI-A)^{-1}B=\dfrac1{s+1}$: the pole at $-2$ is hidden (order 2 system, transfer function of order 1) ✓.
:::

## 8. Controllers and compensators

### 8.1 Lead compensator

{{fig:cd_leadnet|A passive lead network: R₁ in parallel with C₁, in series with R₂ across the output.}}

{{fig:cd_lead|Phase and magnitude of the lead network.}}

:::derive Maximum phase lead and where it occurs
1. $G_c(s)=\dfrac{1+Ts}{1+\alpha Ts}$ with $0<\alpha<1$. Phase: $\phi(\omega)=\tan^{-1}(\omega T)-\tan^{-1}(\alpha\omega T)$.
2. Let $x=\omega T$. $\tan\phi=\dfrac{x-\alpha x}{1+\alpha x^2}=\dfrac{(1-\alpha)x}{1+\alpha x^2}$.
3. Maximise: $\dfrac{d}{dx}\dfrac{x}{1+\alpha x^2}=\dfrac{(1+\alpha x^2)-2\alpha x^2}{(\cdot)^2}=0\Rightarrow x=\dfrac1{\sqrt\alpha}$, i.e. $\omega_m=\dfrac{1}{T\sqrt\alpha}$ (the geometric mean of the corners $\frac1T$ and $\frac1{\alpha T}$).
4. At that point $\tan\phi_m=\dfrac{(1-\alpha)/\sqrt\alpha}{2}=\dfrac{1-\alpha}{2\sqrt\alpha}$. Then $1+\tan^2\phi_m=\dfrac{(1+\alpha)^2}{4\alpha}$, so $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$ and $\alpha=\dfrac{1-\sin\phi_m}{1+\sin\phi_m}$.
5. Magnitude at $\omega_m$: $|G_c|=\dfrac{\sqrt{1+x^2}}{\sqrt{1+\alpha^2x^2}}$ with $x=\dfrac1{\sqrt\alpha}$ gives $\dfrac{\sqrt{1+1/\alpha}}{\sqrt{1+\alpha}}=\dfrac{\sqrt{(\alpha+1)/\alpha}}{\sqrt{1+\alpha}}=\dfrac1{\sqrt\alpha}$. The dc gain is $1$ and the high-frequency gain is $\dfrac1\alpha$, so the gain at $\omega_m$ is $10\log\dfrac1\alpha$ dB.
6. The lead raises the phase margin and bandwidth (speed), and amplifies high-frequency noise. For $\alpha=0.1$: $\sin\phi_m=\dfrac{0.9}{1.1}$, $\phi_m=54.9^\circ$.
:::

:::answer
**Reference equations:** $\alpha=\dfrac{1-\sin\phi_m}{1+\sin\phi_m}$; at $\omega_m$ the compensator gain is $\dfrac1{\sqrt\alpha}$, so the new gain crossover is where $|G|=\sqrt\alpha$; $\omega_m=\dfrac1{T\sqrt\alpha}$. $G(s)=\dfrac{10}{s(s+1)}$; want $PM\ge45^\circ$ with $K_v=10$ kept.

1. Uncompensated crossover: $\dfrac{10}{\omega\sqrt{1+\omega^2}}=1\Rightarrow\omega^4+\omega^2-100=0$, $\omega^2=9.51$, $\omega_{gc}=3.08$ rad/s. $PM=90^\circ-\tan^{-1}3.08=18.0^\circ$.
2. Lead needed: $45^\circ-18^\circ=27^\circ$, plus $5^\circ$ for the crossover shift: $\phi_m=32^\circ$.
3. $\alpha=\dfrac{1-\sin32^\circ}{1+\sin32^\circ}=\dfrac{1-0.5299}{1.5299}=0.307$.
4. Place $\omega_m$ at the new crossover, where $|G(j\omega)|=\sqrt\alpha=0.554$: $\dfrac{10}{\omega\sqrt{1+\omega^2}}=0.554\Rightarrow\omega^2(\omega^2+1)=325.5\Rightarrow\omega^2=17.55$, $\omega_m=4.19$ rad/s.
5. $T=\dfrac1{\omega_m\sqrt\alpha}=\dfrac1{4.19\times0.554}=0.431$ s. Zero at $\dfrac1T=2.32$ rad/s; pole at $\dfrac1{\alpha T}=7.56$ rad/s.
6. Check: $\angle=-90^\circ-\tan^{-1}4.19+\tan^{-1}(4.19\times0.431)-\tan^{-1}(0.307\times4.19\times0.431)=-90-76.6+61.0-29.0=-134.6^\circ$; $PM=45.4^\circ$ ✓. $K_v=10$ unchanged (the lead has dc gain 1).
:::

### 8.2 Lag compensator

{{fig:cd_lagphase|Phase and magnitude of the lag network.}}

:::derive Lag network, and why it improves accuracy
1. $G_c(s)=\dfrac{1+Ts}{1+\beta Ts}$ with $\beta>1$. The dc gain is $1$ and the high-frequency gain is $\dfrac1\beta$.
2. Its phase is negative: $\phi=\tan^{-1}(\omega T)-\tan^{-1}(\beta\omega T)$. By the same steps as the lead, the extreme occurs at $\omega=\dfrac1{T\sqrt\beta}$ with $\sin\phi=\dfrac{1-\beta}{1+\beta}$ (a lag).
3. Idea of use: raise the low-frequency loop gain by $\beta$ (so $K_v$ is multiplied by $\beta$ if the compensator is written with dc gain $\beta$), while the **high-frequency** gain stays unchanged. In the usual design, the system gain is first set for the wanted $K_v$, and then the lag lowers the gain **at the crossover** by $\beta$.
4. The corners are placed a decade below the new crossover, so the phase lag at the crossover is small (about $5^\circ$).
5. Result: better steady-state accuracy for the same transient behaviour, at the price of a slower response (the new pole $\frac1{\beta T}$ is near the origin).
:::

:::answer
**Reference equations:** $|G(j\omega_c)|=\beta$ at the new crossover $\omega_c$; zero at $\dfrac{\omega_c}{10}$ so $T=\dfrac{10}{\omega_c}$; pole at $\dfrac1{\beta T}$. $G(s)=\dfrac{K}{s(1+s)(1+0.5s)}$ with $K_v=K=5$; want $PM\ge40^\circ$.

1. With $K=5$ the crossover is $\omega=1.80$ rad/s and $PM=90^\circ-\tan^{-1}1.80-\tan^{-1}0.90=-13^\circ$ (unstable).
2. Pick the new crossover where the phase of $G$ is $-180^\circ+40^\circ+5^\circ=-135^\circ$: $\tan^{-1}\omega+\tan^{-1}\dfrac\omega2=45^\circ\Rightarrow\dfrac{1.5\omega}{1-0.5\omega^2}=1\Rightarrow0.5\omega^2+1.5\omega-1=0$, $\omega_c=0.562$ rad/s.
3. $|G(j0.562)|=\dfrac{5}{0.562\times\sqrt{1.316}\times\sqrt{1.079}}=\dfrac5{0.669}=7.47$. So $\beta=7.47$.
4. $T=\dfrac{10}{0.562}=17.8$ s. Zero at $0.0562$ rad/s, pole at $\dfrac1{7.47\times17.8}=0.0075$ rad/s.
5. Check the phase at $\omega_c$: lag $=\tan^{-1}(0.562\times17.8)-\tan^{-1}(0.562\times133)=84.3^\circ-89.2^\circ=-5.0^\circ$. Total $=-135^\circ-5^\circ=-140^\circ$, $PM=40.0^\circ$ ✓. $K_v=5$ kept.
:::

**Lag-lead:** use both: the lag section sets the accuracy and the lead section the speed and margin, with $\beta\ne\dfrac1\alpha$ allowed; if both are chosen with $\beta=\dfrac1\alpha$ the network is $\dfrac{(1+T_1s)(1+T_2s)}{(1+\alpha T_1s)(1+\beta T_2s)}$ with $\alpha\beta=1$.

### 8.3 P, I, D controllers

{{fig:cd_pid|The three terms of a PID controller acting on the error.}}

$u(t)=K_pe+K_i\displaystyle\int e\,dt+K_d\dfrac{de}{dt}$, so $G_c(s)=K_p+\dfrac{K_i}s+K_ds$.

| Action | Effect | Side effect |
|---|---|---|
| P | Reduces rise time and the steady error (does not remove it) | Raising $K_p$ increases overshoot |
| I | Raises the **type** by one: removes steady error for a step | Adds $-90^\circ$ phase, can destabilise; slower |
| D | Anticipates the error: adds damping and phase lead ($+90^\circ$) | Amplifies noise; no effect on the steady error |
| PI | Zero steady error for a step; PI is a lag compensator | Slows the response |
| PD | Increases $\zeta$, reduces overshoot; a lead compensator | Noise |

{{fig:cd_pid|The three PID terms.}}

:::derive Why each PID row holds
Full proofs are on the [main Control page](cs-control.html) (box *PID: the three terms*). The phase entries follow from $G_I=\dfrac{K_i}s$, with angle $-90^\circ$, and $G_D=K_ds$, with angle $+90^\circ$ at every frequency.

1. PI: $K_p\left(1+\dfrac1{T_is}\right)=K_p\dfrac{1+T_is}{T_is}$, a pole at the origin and a zero at $-\dfrac1{T_i}$. Its phase is $-\tan^{-1}\dfrac1{\omega T_i}$, a lag at all frequencies: this is why PI is called a lag compensator.
2. PD: $K_p(1+T_ds)$ has phase $+\tan^{-1}\omega T_d$, a lead: the same form as a lead network at frequencies below its pole.
3. Steady error: PI gives type $+1$, so the step error of a type-0 plant is $\dfrac1{1+K_p}\to0$ (derived with the error constants).
4. D does not change the steady error because at $s\to0$ the term $K_ds\to0$, so $K_p$, $K_v$, $K_a$ are unchanged (example above: $K_v=8$ with and without D).
:::

:::answer
**Reference equations:** characteristic equation $1+G_cG=0$; $2\zeta\omega_n$ is the coefficient of $s$. Plant $G=\dfrac1{s(s+2)}$, unity feedback. (a) $G_c=K_p$; (b) PD: $G_c=K_p(1+T_ds)$ with $K_p=16$ and $T_d=0.25$ s.

1. (a) Closed loop $s^2+2s+K_p=0$, with $\omega_n^2=K_p=16$ and $\zeta=\dfrac{2}{2\times4}=0.25$.
2. $M_p=e^{-\pi(0.25)/\sqrt{1-0.0625}}=e^{-0.811}=0.444$ (44 %).
3. (b) $s^2+2s+16(1+0.25s)=s^2+6s+16$: $\omega_n=4$ (unchanged), $2\zeta\omega_n=6\Rightarrow\zeta=0.75$.
4. $M_p=e^{-\pi(0.75)/\sqrt{1-0.5625}}=e^{-3.562}=0.028$ (2.8 %).
5. $K_v$ for both $=\lim sG_cG=\dfrac{16}{2}=8$: the same, so the ramp error is unchanged; PD changed only the damping ✓.
:::

### 8.4 Mechanical–electrical analogies

{{fig:cd_analogy|Mass–spring–damper and its electrical analogues.}}

:::derive Force–voltage and force–current analogies
1. Mass–spring–damper: $M\ddot x+B\dot x+Kx=F$, with $v=\dot x$.
2. Series RLC: $L\dfrac{di}{dt}+Ri+\dfrac1C\int i\,dt=V$, with $i=\dot q$, i.e. $L\ddot q+R\dot q+\dfrac1Cq=V$.
3. Compare term by term: $F\leftrightarrow V$, $M\leftrightarrow L$, $B\leftrightarrow R$, $K\leftrightarrow\dfrac1C$, $x\leftrightarrow q$, $v\leftrightarrow i$ (**force–voltage** analogy).
4. Parallel RLC: $C\dfrac{dv}{dt}+\dfrac vR+\dfrac1L\int v\,dt=I$. Compare with the mechanical equation in velocity: $M\dot v+Bv+K\int v\,dt=F$.
5. Then $F\leftrightarrow I$, $M\leftrightarrow C$, $B\leftrightarrow\dfrac1R$, $K\leftrightarrow\dfrac1L$, $v\leftrightarrow v$ (voltage) (**force–current** analogy).
6. In a force–voltage analogy series elements correspond to series mechanical elements; in the force–current analogy, parallel electrical elements correspond to series mechanical ones (elements sharing the same velocity).
:::

:::answer
**Reference equations:** natural frequency $\omega_n=\sqrt{K/M}\leftrightarrow\dfrac1{\sqrt{LC}}$; $\zeta=\dfrac{B}{2\sqrt{KM}}\leftrightarrow\dfrac R2\sqrt{\dfrac CL}$. A mass $M=2$ kg, damper $B=4$ N·s/m, spring $K=8$ N/m.

1. $\omega_n=\sqrt{8/2}=2$ rad/s; $\zeta=\dfrac{4}{2\sqrt{8\times2}}=\dfrac4{8}=0.5$.
2. Force–voltage analogue: $L=2$ H, $R=4$ Ω, $C=\dfrac1K=0.125$ F.
3. Check: $\omega_n=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{0.25}}=2$ ✓; $\zeta=\dfrac R2\sqrt{\dfrac CL}=2\sqrt{0.0625}=0.5$ ✓.
:::
