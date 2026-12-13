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
Node 2: $V_2=V_1/2$. Node 1: $V_1/2+(V_1-V_2)/4=3$, so $V_1=4.8$ V, $V_2=2.4$ V.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. Two meshes: $6I_1-4I_2=10$, $-4I_1+10I_2=-5$. Find the currents.

:::answer
Determinant 44. $I_1=1.818$ A, $I_2=0.227$ A.
:::

**3.** <span class="tag">GATE</span> Practice. A 12 V source with 4 Ω feeds a node with 12 Ω to ground. Find the Thevenin equivalent and the maximum load power.

:::answer
$V_{th}=9$ V, $R_{th}=3$ Ω, $P_{max}=81/12=6.75$ W.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). A port has 10 Ω to ground in parallel with a dependent current source $0.05v$ drawing current from the port ($v$ = port voltage). Find $R_{th}$.

:::answer
Apply $v$: $i=v/10+0.05v=0.15v$. $R_{th}=6.67$ Ω.
:::

**5.** <span class="tag">ISRO</span> Practice. Two sources separately drive 2 A and 3 A in the same direction through 5 Ω. Total power?

:::answer
$(2+3)^2\times5=125$ W (not $20+45=65$ W).
:::

**6.** <span class="tag">IES</span> Practice. 10 V feeds 4 Ω and 6 Ω in series. The 6 Ω becomes 11 Ω. Find the change in current by compensation.

:::answer
$I=1$ A, $\Delta Z=5$, $V_c=5$ V. $\Delta I=-5/15=-0.333$ A. Check: $10/15=0.667$ A.
:::

**7.** <span class="tag">GATE</span> Practice (NAT). A 100 V source with $6+j8$ Ω. Maximum power for a conjugate load, and for a pure resistor?

:::answer
$10^4/24=416.7$ W. Resistor $R=10$ Ω: $P=10^4\times10/(16^2+8^2)=312.5$ W.
:::

**8.** <span class="tag">PSC / KSEB</span> Practice. Delta $R_{ab}=30$, $R_{bc}=60$, $R_{ca}=90$ Ω. Equivalent star?

:::answer
$R_a=15$, $R_b=10$, $R_c=30$ Ω.
:::

**9.** <span class="tag">GATE</span> Practice. A complete graph has 4 nodes. Twigs, links, trees?

:::answer
3 twigs, 3 links, $4^2=16$ trees.
:::

**10.** <span class="tag">PSC / KSEB</span> Practice. Branches (12 V, 4 Ω), (6 V, 2 Ω) and (4 Ω alone) are in parallel. Node voltage?

:::answer
$(3+3+0)/(0.25+0.5+0.25)=6$ V.
:::

## Concept questions

**Why does KVL fail round a loop linked by changing flux?**

:::answer
The induced field is not conservative. In circuit models the effect is put into a lumped inductance or source, after which KVL holds again.
:::

**Why can dependent sources not be switched off in finding $R_{th}$?**

:::answer
They respond to circuit quantities and are part of how the network opposes a test current.
:::

**Why is efficiency only 50% at maximum power?**

:::answer
Matched resistances carry the same current, so the source loses as much as the load receives.
:::

**Why does superposition fail for power?**

:::answer
Power is quadratic in current, so it has a cross term $2i_1i_2R$.
:::
