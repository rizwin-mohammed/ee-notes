# Circuit laws and theorems

Network theory continues in [Transients](cs-transients.html), [Resonance, coupling and filters](cs-resonance.html), [Two-port networks](cs-twoport.html) and [Three-phase circuits](cs-threephase.html).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $v$, $i$ | instantaneous voltage and current |
| $V$, $I$ | DC value or RMS phasor |
| $R,G$; $Z,Y$ | resistance, conductance; impedance, admittance |
| $n$, $b$ | number of nodes and branches |
| $V_{th},Z_{th}$; $I_N$ | Thevenin voltage and impedance; Norton current |

**Passive sign convention:** current enters the + terminal; then $p=vi>0$ means power absorbed. Lumped circuit: physical size is much smaller than the wavelength.

## The idea first

A circuit is bookkeeping of two conserved things. Charge cannot pile up at a junction, and energy gained round a loop must equal energy lost. The elements then say how voltage and current are tied in each branch. Theorems are shortcuts that hide the part of the circuit you do not care about.

## Where each law applies

- **KCL** is conservation of charge and **KVL** of energy. Both hold for any **lumped** circuit: linear or not, active or passive, time-varying or not, planar or not.
- **Ohm's law** depends on the nature of the element. Its point form $J=\sigma E$ also holds in distributed media, but it does not describe sources.
- $n$ nodes and $b$ branches give $n-1$ independent KCL and $b-n+1$ independent KVL equations.

## Classifying elements

| Property | Test on the v–i characteristic |
|---|---|
| Linear | a straight line **through the origin** (homogeneity and additivity) |
| Passive | never delivers net energy; a resistor with positive slope |
| Active | can deliver energy; negative-resistance region, sources |
| Bilateral | same behaviour for reversed current: characteristic symmetric about the origin |
| Unilateral | direction matters, e.g. a diode |

A straight line that misses the origin is not linear.

### Conduction, briefly

$J=\sigma E$; power density is $\sigma E^2$ W/m³. Electrons drift slowly because they keep colliding with the lattice, which is the origin of voltage drop. $\sigma$ depends on material and temperature. Silver is the best conductor, then copper. Electron charge $1.6\times10^{-19}$ C.

## Sources and star–delta

A voltage source $V_s$ in series with $R$ equals a current source $V_s/R$ in parallel with $R$, as seen from outside only. An ideal voltage source has zero internal resistance, an ideal current source infinite.

:::derive Delta to star
1. Resistance between a and b must match with c open
2. $R_a+R_b=R_{ab}\parallel(R_{bc}+R_{ca})$
3. Write the same for bc and ca
4. Add all three and halve: $R_a+R_b+R_c$
5. Subtract each equation from this
:::

:::result
$$R_a=\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}},\qquad R_{ab}=R_a+R_b+\frac{R_aR_b}{R_c}$$
:::

Equal resistors: $R_Y=R_\Delta/3$. For capacitors the rule applies to the impedances $1/sC$, so $C_Y=3C_\Delta$.

## Node and mesh analysis

| | Node analysis | Mesh analysis |
|---|---|---|
| Unknowns | $n-1$ node voltages | $b-n+1$ mesh currents |
| Law written | KCL | KVL |
| Matrix | $YV=I$ | $ZI=V$ |
| Diagonal term | sum of admittances at the node | sum of impedances round the mesh |
| Off-diagonal | minus the admittance between two nodes | minus the shared impedance (all meshes clockwise) |
| Special case | supernode: a voltage source between two non-reference nodes | supermesh: a current source shared by two meshes |
| Works for | any circuit | planar circuits only |

Without dependent sources both matrices are symmetric. Choose the method with fewer unknowns.

## Superposition, reciprocity, Millman, substitution

| Theorem | Statement | Valid for |
|---|---|---|
| Superposition | add the responses to the sources one at a time | linear |
| Reciprocity | swap source and response positions, the ratio is unchanged | linear, bilateral, passive, one independent source, no dependent sources |
| Millman | $E_{eq}=\dfrac{\sum E_k/R_k}{\sum1/R_k}$, $R_{eq}=R_1\parallel R_2\parallel\dots$ | linear parallel branches |
| Substitution | a branch may be replaced by anything keeping its $v$ and $i$ | unique solution |
| Tellegen | $\sum v_kj_k=0$ | **any** lumped network |

- **Superposition** adds currents and voltages, never powers. Dead voltage source = short; dead current source = open; dependent sources stay.
- **Homogeneity** (scale every response with the source) applies to a linear network with a single independent source.
- **Substitution example:** a 4 Ω branch carrying 4 A (16 V) can be replaced by a 16 V source, a 4 A source, or 3 Ω in series with 4 V.

:::derive Tellegen in three lines
1. Branch voltages are differences of node voltages: $v=A^Te$
2. KCL: $Aj=0$
3. So $v^Tj=e^TAj=0$
:::

Only KVL and KCL were used, so it holds for non-linear and time-varying elements too.

## Compensation theorem

When the impedance $Z$ of a branch carrying $I$ changes to $Z+\Delta Z$, every **change** in current equals the current produced by one source $I\,\Delta Z$ placed in series with the new branch, opposing the original current, with all other independent sources dead.

:::derive
1. Before: the branch drops $IZ$
2. After: it drops $(I+\Delta I)(Z+\Delta Z)$
3. Put a source $V_c=I\,\Delta Z$ aiding $I$ in the new branch
4. It cancels the extra drop at the old current, so currents return to the old values
5. By superposition the change is undone by $+V_c$
6. So the change itself is produced by $V_c$ reversed
:::

{{fig:compensation|A change of branch impedance acts like a small source in that branch.}}

It is used for bridge sensitivity and for the effect of a tolerance or a switched element.

## Thevenin and Norton: three cases

A linear network seen from two terminals is a source $V_{th}$ in series with $Z_{th}$, or $I_N=V_{th}/Z_{th}$ in parallel with $Z_{th}$. Bilateral elements are not required.

{{fig:thevenin|Thevenin equivalent.}}

| Sources inside | What to find |
|---|---|
| independent only | $V_{th}$; $R_{th}$ with sources killed |
| independent and dependent | $V_{oc}$ and $I_{sc}$; $R_{th}=V_{oc}/I_{sc}$ |
| dependent only | $V_{th}=0$, $I_{sc}=0$; apply a test source (1 V, measure $I$: $R_{th}=1/I$). Both equivalents are the same single resistance |

:::trap Exam trigger: dependent sources
Never switch a dependent source off. $Z_{th}$ can come out **negative**, which means the network can deliver power.
:::

## Maximum power transfer, all cases

:::derive
1. Load power: $P=\dfrac{V^2R_L}{(R_{th}+R_L)^2}$
2. Set $dP/dR_L=0$
3. $(R_{th}+R_L)-2R_L=0$
4. So $R_L=R_{th}$
:::

Source $V_s$ (RMS) with $R_s+jX_s$, load $R_L+jX_L$:

| What can vary | Choose |
|---|---|
| $R_L$ and $X_L$ | $Z_L=Z_s^*$, $P=V_s^2/4R_s$ |
| $R_L$ only, $X_L$ fixed | $R_L=\sqrt{R_s^2+(X_s+X_L)^2}$ |
| purely resistive load | $R_L=\lvert Z_s\rvert$ |
| $X_L$ only | $X_L=-X_s$ |

At conjugate match the efficiency is 50%. With a resistive source and matched load the load voltage is $V_{th}/2$. Power systems work far from this point, for efficiency.

## Duality

| | |
|---|---|
| $R\leftrightarrow G$ | $L\leftrightarrow C$ |
| $Z\leftrightarrow Y$ | $v\leftrightarrow i$ |
| node ↔ mesh | series ↔ parallel |
| open ↔ short | Thevenin ↔ Norton |
| star ↔ delta | $L\,di/dt\leftrightarrow C\,dv/dt$ |

Only planar networks have a dual.

## Graph theory

A **graph** keeps only nodes and branches. A **tree** connects all nodes with no loop: $n-1$ **twigs**. The remaining $b-n+1$ branches are **links** (the co-tree).

{{fig:graphtree|A graph and one of its trees.}}

| Matrix | Rows | Entry | Gives |
|---|---|---|---|
| Incidence $A_a$ | all $n$ nodes | +1 leaves, −1 enters, 0 not connected | each column sums to 0; rank $n-1$ |
| Reduced incidence $A$ | $n-1$ nodes | same | KCL $Ai=0$; KVL $v=A^Te$ |
| Fundamental tie-set $B$ | one loop per link, oriented like the link | ±1 if in the loop | KVL $Bv=0$; $i=B^Ti_{links}$ |
| Fundamental cut-set $Q$ | one cut per twig, oriented like the twig | ±1 if in the cut | KCL $Qi=0$; $v=Q^Tv_{twigs}$ |

- Number of trees $=\det(AA^T)$. A complete graph of $n$ nodes has $n^{n-2}$ trees.
- Ordering branches as links then twigs: $B=[I\;\;B_t]$, $Q=[Q_l\;\;I]$ with $Q_l=-B_t^T$. Hence $BQ^T=0$.

## Comparison table

| Method | Best when | Watch for |
|---|---|---|
| Node | many parallel branches, current sources | supernode |
| Mesh | few loops, voltage sources | planar only |
| Thevenin | one load changes | dependent sources |
| Superposition | sources of different frequencies or DC with AC | powers do not add (except different frequencies, on average) |
| Millman | several parallel source branches | resistance must accompany each source |

## Scaling table

| Change (linear resistive circuit) | Effect |
|---|---|
| all independent sources $\times k$ | every $v,i$ $\times k$; every power $\times k^2$ |
| all resistances $\times k$, voltage sources fixed | currents and powers $\times1/k$; voltages unchanged |
| all resistances $\times k$, current sources fixed | voltages and powers $\times k$ |
| delta resistors rearranged in star on the same line voltage | power $\times1/3$ |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). 3 A enters node 1. Node 1 has 2 Ω to ground and 4 Ω to node 2; node 2 has 4 Ω to ground. Find the node voltages.

:::answer

**Reference equations** (nodal analysis):

- KCL at each node, with branch current $=\dfrac{V_{node}-V_{other}}{R}$ and all currents leaving the node summing to the injected current.
$$\sum\frac{V_k-V_j}{R_{kj}}=I_{injected,k}$$
1. **Node 2** (no source): current into node 2 from node 1 equals current to ground: $\dfrac{V_1-V_2}{4}=\dfrac{V_2}{4}\Rightarrow V_1=2V_2$, i.e. $V_2=\dfrac{V_1}2$.
2. **Node 1:** $\dfrac{V_1}{2}+\dfrac{V_1-V_2}{4}=3$.
3. Substitute $V_2=\dfrac{V_1}2$: $\dfrac{V_1}2+\dfrac{V_1}{8}=3\Rightarrow\dfrac{5V_1}{8}=3\Rightarrow V_1=$ **4.8 V**.
4. $V_2=\dfrac{4.8}{2}=$ **2.4 V**.
5. Check: $\dfrac{4.8}{2}+\dfrac{4.8-2.4}{4}=2.4+0.6=3$ A ✓.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. Two meshes: $6I_1-4I_2=10$, $-4I_1+10I_2=-5$. Find the currents.

:::answer
**Reference equation** (Cramer's rule for $\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}I_1\\I_2\end{bmatrix}=\begin{bmatrix}e\\f\end{bmatrix}$):
$$I_1=\frac{ed-bf}{ad-bc},\qquad I_2=\frac{af-ec}{ad-bc}$$
1. $a=6$, $b=-4$, $c=-4$, $d=10$, $e=10$, $f=-5$.
2. $\Delta=ad-bc=60-16=44$.
3. $I_1=\dfrac{10\times10-(-4)(-5)}{44}=\dfrac{100-20}{44}=$ **1.818 A**.
4. $I_2=\dfrac{6\times(-5)-10\times(-4)}{44}=\dfrac{-30+40}{44}=$ **0.227 A**.
5. Check: $6(1.818)-4(0.227)=10.91-0.91=10$ ✓.
:::

**3.** <span class="tag">GATE</span> Practice. A 12 V source with 4 Ω feeds a node with 12 Ω to ground. Find the Thevenin equivalent and the maximum load power.

:::answer
**Reference equations** (Thevenin's theorem; maximum power transfer):
$$V_{th}=V_{oc},\qquad R_{th}=\frac{V_{oc}}{I_{sc}}\ (\text{or with sources killed}),\qquad P_{max}=\frac{V_{th}^2}{4R_{th}}\ \text{when }R_L=R_{th}$$
1. **$V_{th}$:** open-circuit voltage at the node: a divider, $12\times\dfrac{12}{4+12}=$ **9 V**.
2. **$R_{th}$:** set the source to 0 (short): 4 Ω in parallel with 12 Ω $=\dfrac{4\times12}{16}=$ **3 Ω**.
3. $P_{max}=\dfrac{9^2}{4\times3}=\dfrac{81}{12}=$ **6.75 W**, delivered to a 3 Ω load.
4. Check: current $=\dfrac{9}{6}=1.5$ A; $P=1.5^2\times3=6.75$ W ✓.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). A port has 10 Ω to ground in parallel with a dependent current source $0.05v$ drawing current from the port ($v$ = port voltage). Find $R_{th}$.

:::answer
**Reference equation** (a circuit with dependent sources): do not switch off the dependent source. Apply a test voltage $v$, measure the current $i$ that enters the port, and use
$$R_{th}=\frac{v}{i}$$
1. The 10 Ω resistor takes $\dfrac{v}{10}$.
2. The dependent source draws a further $0.05v$ from the port.
3. Total current into the port: $i=\dfrac v{10}+0.05v=0.1v+0.05v=0.15v$.
4. $R_{th}=\dfrac vi=\dfrac{1}{0.15}=$ **6.67 Ω**.
5. The dependent source behaves like an extra conductance of 0.05 S in parallel with the 0.1 S of the resistor.
:::

**5.** <span class="tag">ISRO</span> Practice. Two sources separately drive 2 A and 3 A in the same direction through 5 Ω. Total power?

:::answer
**Reference reasoning.** Superposition applies to linear quantities, **voltage and current**, but not to power. $P=I^2R$ is quadratic.

1. The total current is the sum: $I=2+3=5$ A (the sources act in the same direction).
2. $P=I^2R=5^2\times5=$ **125 W**.
3. The wrong method is to add the individual powers: $2^2\times5+3^2\times5=20+45=65$ W.
4. The difference, $60$ W, is the cross term $2I_1I_2R=2\times2\times3\times5=60$ W.
:::

**6.** <span class="tag">IES</span> Practice. 10 V feeds 4 Ω and 6 Ω in series. The 6 Ω becomes 11 Ω. Find the change in current by compensation.

:::answer
**Reference equation** (compensation theorem). A change $\Delta Z$ in a branch carrying current $I$ has the same effect as inserting a source $V_c=I\Delta Z$ in series with that branch (opposing the original current when $\Delta Z>0$), with all other sources removed:
$$\Delta I=\frac{-V_c}{Z_{loop,new}}=\frac{-I\,\Delta Z}{Z_{loop}+\Delta Z}$$
1. Original: $I=\dfrac{10}{4+6}=1$ A.
2. $\Delta Z=11-6=5$ Ω, so $V_c=1\times5=5$ V.
3. The loop resistance with the new value (sources removed): $4+11=15$ Ω.
4. $\Delta I=-\dfrac{5}{15}=$ **−0.333 A**.
5. New current $=1-0.333=0.667$ A. Check directly: $\dfrac{10}{15}=0.667$ A ✓.
:::

**7.** <span class="tag">GATE</span> Practice (NAT). A 100 V source with $6+j8$ Ω. Maximum power for a conjugate load, and for a pure resistor?

:::answer
**Reference equations** (source $V$ with internal impedance $Z_s=R_s+jX_s$):

- Conjugate match ($Z_L=Z_s^*$): $P_{max}=\dfrac{V^2}{4R_s}$.
- Load restricted to a pure resistor: the best value is $R_L=\lvert Z_s\rvert=\sqrt{R_s^2+X_s^2}$, and $P=\dfrac{V^2R_L}{(R_s+R_L)^2+X_s^2}$. (Maximise by setting $\dfrac{dP}{dR_L}=0$.)

1. Conjugate: $P_{max}=\dfrac{100^2}{4\times6}=\dfrac{10\,000}{24}=$ **416.7 W** (with $Z_L=6-j8$).
2. Resistor only: $R_L=\sqrt{6^2+8^2}=10$ Ω.
3. $P=\dfrac{10^4\times10}{(6+10)^2+8^2}=\dfrac{10^5}{256+64}=\dfrac{10^5}{320}=$ **312.5 W**.
4. The conjugate match delivers more, because it also cancels the reactance.
:::

**8.** <span class="tag">PSC / KSEB</span> Practice. Delta $R_{ab}=30$, $R_{bc}=60$, $R_{ca}=90$ Ω. Equivalent star?

:::answer

**Reference equations** (delta to star):

- Each star resistor $=\dfrac{\text{product of the two delta resistors meeting at that node}}{\text{sum of the three delta resistors}}$.
$$R_a=\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}},\quad R_b=\frac{R_{ab}R_{bc}}{\Sigma},\quad R_c=\frac{R_{bc}R_{ca}}{\Sigma}$$
1. $\Sigma=30+60+90=180$ Ω.
2. $R_a=\dfrac{30\times90}{180}=$ **15 Ω**.
3. $R_b=\dfrac{30\times60}{180}=$ **10 Ω**.
4. $R_c=\dfrac{60\times90}{180}=$ **30 Ω**.
5. Check, e.g. between $a$ and $b$ in the star: $R_a+R_b=25$ Ω. In the delta: $R_{ab}\parallel(R_{bc}+R_{ca})=30\parallel150=\dfrac{30\times150}{180}=25$ Ω ✓.
:::

**9.** <span class="tag">GATE</span> Practice. A complete graph has 4 nodes. Twigs, links, trees?

:::answer
**Reference equations** (graph theory; $n$ nodes, $b$ branches):
$$\text{twigs}=n-1,\qquad\text{links}=b-n+1,\qquad\text{number of trees (complete graph)}=n^{\,n-2}\ \text{(Cayley)}$$
1. A complete graph on $n$ nodes has $b=\dfrac{n(n-1)}{2}=\dfrac{4\times3}{2}=6$ branches.
2. Twigs $=4-1=$ **3**.
3. Links $=6-4+1=$ **3**.
4. Trees $=4^{4-2}=4^2=$ **16**.
:::

**10.** <span class="tag">PSC / KSEB</span> Practice. Branches (12 V, 4 Ω), (6 V, 2 Ω) and (4 Ω alone) are in parallel. Node voltage?

:::answer
**Reference equation** (Millman's theorem for parallel branches, each with a source $E_k$ and series resistance $R_k$, all sources oriented the same way):
$$V=\frac{\sum E_k/R_k}{\sum1/R_k}$$
**Why.** KCL at the node: $\sum\dfrac{E_k-V}{R_k}=0$.

1. Numerator: $\dfrac{12}{4}+\dfrac{6}{2}+\dfrac{0}{4}=3+3+0=6$.
2. Denominator: $\dfrac14+\dfrac12+\dfrac14=1$ S.
3. $V=\dfrac61=$ **6 V**.
4. Check by KCL: $\dfrac{12-6}{4}+\dfrac{6-6}{2}+\dfrac{0-6}{4}=1.5+0-1.5=0$ ✓.
:::

## Concept questions

**Why does KVL fail round a loop linked by changing flux?**

:::answer
**Reasoning.**

1. KVL says $\oint\vec E\cdot d\vec l=0$, true only when the electric field is conservative.
2. Faraday's law: $\oint\vec E\cdot d\vec l=-\dfrac{d\Phi}{dt}$. If a changing flux links the loop, the line integral is not zero.
3. In circuit theory the flux inside the inductor is represented by the voltage $L\dfrac{di}{dt}$ (a lumped element) and the loop integral is taken outside it. Then the sum of the voltages round the loop, including the inductor term, is zero again. So KVL holds for lumped circuits but not around a loop that is stray-linked by an external changing flux.
:::

**Why can dependent sources not be switched off in finding $R_{th}$?**

:::answer
**Reasoning.**

1. An independent source is set to zero to find the network's own resistance. A dependent source $kv_x$ or $ki_x$ is controlled by a voltage or current inside the network: it is part of the network, not an external source.
2. When a test current flows, the controlling quantity changes, and the dependent source responds (adds or subtracts voltage), so the network's resistance changes.
3. So we keep it, apply a test source $v_t$ (or $i_t$) at the port, and find $R_{th}=\dfrac{v_t}{i_t}$. The result can be negative or even zero (for a dependent source that over-compensates).
:::

**Why is efficiency only 50% at maximum power?**

:::answer
**Reasoning with the equation.** At the matching condition $R_L=R_{th}$ the current is $I=\dfrac{V_{th}}{2R_{th}}$.

1. Power to the load $=I^2R_L=I^2R_{th}$.
2. Power lost in the source's internal resistance $=I^2R_{th}$ (the same current through an equal resistance).
3. Efficiency $=\dfrac{P_L}{P_L+P_{loss}}=\dfrac{I^2R_{th}}{2I^2R_{th}}=$ **50 %**.
4. Maximum **power** transfer is therefore not maximum **efficiency**. Power systems use high efficiency (a load resistance much larger than the source's), and communications use matching (low power, so the loss is acceptable).
:::

**Why does superposition fail for power?**

:::answer
**Reasoning with the algebra.** If the currents due to two sources are $i_1$ and $i_2$, the total is $i=i_1+i_2$ (linear), and the power in a resistor is

$$P=Ri^2=R(i_1+i_2)^2=Ri_1^2+Ri_2^2+2Ri_1i_2$$

1. The first two terms are the powers of the separate sources, but there is a **cross term** $2Ri_1i_2$.
2. Therefore $P\neq P_1+P_2$ in general (the cross term vanishes only for orthogonal quantities such as sinusoids of different frequencies, which average to zero).
3. So find the total current or voltage by superposition and then calculate the power from the total.
:::
