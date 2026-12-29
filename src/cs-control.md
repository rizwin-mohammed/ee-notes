# Control systems

One complete note: textbook explanation first in each part, then the shorter quick notes and extra proofs, then practice, past questions and a large set of worked examples case by case (Part 10). Every derivation has its own figure; every worked answer gives the equations first, then numbered steps, then a check.

**Parts:** 1 Block diagrams and Mason · 2 Time response · 3 Steady-state error · 4 Stability and Routh–Hurwitz · 5 Root locus · 6 Frequency response, Bode, Nyquist, margins · 7 State space · 8 Compensators and controllers · 9 Practice, past questions, interview · 10 Case-by-case worked examples.

### Conventions and symbols

| Symbol | Meaning |
|---|---|
| $G(s)$, $H(s)$ | forward and feedback transfer functions |
| $T(s)=G/(1+GH)$ | closed loop (negative feedback) |
| $\zeta$, $\omega_n$, $\omega_d$ | damping ratio, natural and damped frequencies |
| $K$ | loop gain |
| $A,B,C,D$ | state-space matrices |
| GM, PM | gain and phase margins |

Linear time-invariant, single input single output unless stated; unit negative feedback where $H$ is not given.

### The idea first

Feedback measures the result and corrects the difference. It makes a system accurate and tolerant of changes in itself, but the correction arrives with a delay; push too hard and the correction reinforces the error, which is instability.

## Part 1. Block diagrams, MIMO systems and signal-flow graphs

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

Every row is derived in the box *Why each block-diagram move needs the block it needs* on the quick-notes sections of this page (later in the same part). The two moves in short:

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

### Part 1: quick notes and extra proofs

The sections below are the shorter notes for this part, each with its own proofs.

### Transfer functions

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

### Block diagram rules and gear trains <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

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

### Mason's gain formula

$$T=\frac{\sum_kP_k\Delta_k}{\Delta},\qquad\Delta=1-\sum L_i+\sum L_iL_j-\dots$$
(products only of **non-touching** loops; $\Delta_k$ drops loops touching path $k$).


## Part 2. Time response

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

**Two definitions of rise time exist, so always read which one a question uses.**

| Definition | Used for | Formula for the standard second-order system |
|---|---|---|
| 0 to 100 % (first time $c=1$) | underdamped, $\zeta<1$ (Ogata, Nagrath–Gopal; the usual GATE formula) | $t_r=\dfrac{\pi-\cos^{-1}\zeta}{\omega_d}$ |
| 10 % to 90 % | overdamped and critically damped (they never reach 100 % in finite time); also widely used for any system, and in many instruments and textbooks | no closed form for $\zeta<1$: solve $c(t_{10})=0.1$ and $c(t_{90})=0.9$ numerically; first order: $2.2T$ |

For $\omega_n=1$ the 10–90 % rise time is (divide by $\omega_n$ for other values): $\zeta=0.4$: 1.46 s; $0.5$: 1.64 s; $0.6$: 1.85 s; $0.7$: 2.13 s; $0.8$: 2.47 s. The 0–100 % formula gives larger values (2.16, 2.42, 2.77, 3.29, 4.16 s) because the last part of the climb to 100 % is slow. So the two numbers differ for the same system; a question that says only "rise time" of an underdamped system and gives the $\omega_d$ and $\theta$ data expects the 0–100 % formula.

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

### Part 2: quick notes and extra proofs

The sections below are the shorter notes for this part, each with its own proofs.

### Time response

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
1. **Rise time $t_r$** (0 to 100 %, the definition used for an underdamped system; the 10–90 % version is in the table above): the first time $c(t)=1$.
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

### Scaling and proportionality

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

## Part 3. Steady-state error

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

### Part 3: quick notes and extra proofs

The sections below are the shorter notes for this part, each with its own proofs.

### Steady-state error (unity feedback, stable)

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

### Dynamic error coefficients <span class="tag">IES</span>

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

### Sensitivity and time-response extras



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

## Part 4. Stability and the Routh–Hurwitz test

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

### Part 4: quick notes and extra proofs

The sections below are the shorter notes for this part, each with its own proofs.

### Stability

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

### Routh and root locus: the remaining rules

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

## Part 5. Root locus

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

Every row of this table is proved on the quick-notes sections of this page (later in the same part) (see the proofs under *Stability* and *Routh and root locus: the remaining rules*). The one row not proved there is the crossing of the imaginary axis:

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

## Part 6. Frequency response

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

### Part 6: quick notes and extra proofs

The sections below are the shorter notes for this part, each with its own proofs.

### Frequency-response plots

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

### Frequency response and compensator forms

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

### Non-minimum phase and transport lag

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

### Closed-loop frequency response of the second-order system <span class="tag">GATE</span> <span class="tag">IES</span>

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

### M circles, N circles and Nichols chart <span class="tag">IES</span>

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

## Part 7. State-space analysis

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

### Part 7: quick notes and extra proofs

The sections below are the shorter notes for this part, each with its own proofs.

### State space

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

### Canonical state-space forms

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

### State transition matrix properties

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

### Pole placement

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

## Part 8. Controllers and compensators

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
Full proofs are on the quick-notes sections of this page (later in the same part) (box *PID: the three terms*). The phase entries follow from $G_I=\dfrac{K_i}s$, with angle $-90^\circ$, and $G_D=K_ds$, with angle $+90^\circ$ at every frequency.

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

### Part 8: quick notes and extra proofs

The sections below are the shorter notes for this part, each with its own proofs.

### Compensators and PID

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

### Compensators at a glance

| | Zero and pole | Gives | Costs |
|---|---|---|---|
| lead $\dfrac{1+sT}{1+\alpha sT}$, $\alpha<1$ | zero nearer origin | phase, bandwidth, speed | high-frequency noise |
| lag $\dfrac{1+sT}{1+\beta sT}$, $\beta>1$ | pole nearer origin | low-frequency gain, accuracy | slower |
| lag–lead | both | both | two sections |

Maximum lead $\sin\phi_m=\dfrac{1-\alpha}{1+\alpha}$ at $\omega_m=\dfrac1{T\sqrt\alpha}$.

**Lag–lead.** Cascading a lag section with a lead section multiplies the transfer functions, so decibels and degrees add. The lag part ($\beta>1$) raises the low-frequency gain (accuracy); the lead part ($\alpha<1$) adds phase near the crossover. This is the two-section cost in the last row of the table. The lead and lag rows are proved in the *Compensators and PID* proofs above.

### Derivative (rate) feedback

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

### Mechanical analogies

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

### Sample-and-hold transfer functions <span class="tag">PSC / KSEB</span>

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

## Part 9. Practice, past questions and interview questions

### Key points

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

### Practice numericals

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

### More worked numericals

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

### Past exam questions (worked)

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

### Interview questions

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
