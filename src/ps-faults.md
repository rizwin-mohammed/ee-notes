# Fault analysis

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $a=1\angle120^\circ$ | rotation operator |
| $V_0,V_1,V_2$; $I_0,I_1,I_2$ | sequence components of phase a |
| $Z_0,Z_1,Z_2$; $Z_n$, $Z_f$ | sequence, neutral and fault impedances |
| $E$ | pre-fault phase EMF |
| SCC | short-circuit capacity (MVA) |

Per unit; phase a is the reference; bolted fault unless $Z_f$ is stated.

## The idea first

An unbalanced set of three phasors splits into three balanced sets, each of which sees a simple per-phase network. The type of fault only decides how those three networks are joined.

{{fig:seqnet|The three sequence networks of a generator. The neutral impedance appears as 3Zn in the zero sequence only.}}

## Three-phase short circuit of a generator

Flux linkage in closed windings cannot change instantly, so induced currents in the damper and field windings oppose the armature flux. The effective reactance is small at first and grows as these currents die.

| Period | Reactance | Lasts about | RMS current |
|---|---|---|---|
| Subtransient | $X_d''$ | few cycles | $E/X_d''$ |
| Transient | $X_d'$ | up to seconds | $E/X_d'$ |
| Steady state | $X_d$ | — | $E/X_d$ |

$X_d''<X_d'<X_d$. There is also a decaying **DC offset**, largest when the fault occurs at voltage zero in a reactive circuit. The first peak can reach about $1.8\sqrt2I''$.

Use $X_d''$ for momentary duty, $X_d'$ for stability.

:::derive
1. Pre-fault voltage 1 pu
2. $I_f=1/X_{th}$ pu
3. Fault MVA pu $=VI=1/X_{th}$
4. Multiply by $S_{base}$
5. Amperes: divide by $\sqrt3V$
:::

:::result Short-circuit level
$$\text{SC MVA}=\frac{S_{base}}{X_{th,pu}},\qquad I_f=\frac{\text{SC MVA}}{\sqrt3V_{kV}}\ \text{kA}$$
A current-limiting reactor raises $X_{th}$ and lowers the breaker duty.
:::

## Symmetrical components

**Fortescue's theorem:** any unbalanced set = positive + negative + zero sequence sets. With $a=1\angle120^\circ$, $1+a+a^2=0$:

$$\begin{bmatrix}V_a\\V_b\\V_c\end{bmatrix}=\begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix}\begin{bmatrix}V_0\\V_1\\V_2\end{bmatrix},\qquad\begin{bmatrix}V_0\\V_1\\V_2\end{bmatrix}=\frac13\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}\begin{bmatrix}V_a\\V_b\\V_c\end{bmatrix}$$

- Power: $S=3(V_0I_0^*+V_1I_1^*+V_2I_2^*)$.
- Neutral current $I_n=3I_0$. No neutral path means $I_0=0$.
- Line-to-line voltages never contain zero sequence.

### What A is, and why $A^TA^*=3U$

$A$ is the **transformation matrix** that builds phase quantities from sequence quantities: $V_{abc}=AV_{012}$.

$$A=\begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix},\qquad a=1\angle120^\circ$$

$U$ is the **identity (unit) matrix**, not a voltage.

:::derive A transpose times A conjugate, line by line
1. Operator facts: $a^2=1\angle240^\circ$, $a^3=1$, $1+a+a^2=0$
2. $A$ is symmetric, so $A^T=A$
3. Conjugating swaps the operators: $a^*=a^2$ and $(a^2)^*=a$
4. So $A^*=\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}$
5. Row 1 × column 1: $1+1+1=3$
6. Row 2 $(1,a^2,a)$ × column 2 $(1,a,a^2)$: $1+a^3+a^3=3$
7. Row 3 × column 3: $1+a^3+a^3=3$
8. Row 1 × column 2: $1+a+a^2=0$
9. Row 2 × column 1: $1+a^2+a=0$
10. Row 2 × column 3 $(1,a^2,a)$: $1+a^4+a^2=1+a+a^2=0$
11. All diagonal terms are 3, all others 0: the product is $3U$
12. Hence also $A^{-1}=\tfrac13A^*$
:::

## Sequence impedances

| Element | Positive | Negative | Zero |
|---|---|---|---|
| Generator | $X_1$, has the EMF | $\approx(X_d''+X_q'')/2$ | small $X_0$, plus $3Z_n$ |
| Line | $Z_1$ | $Z_1$ | about $2$–$3.5\,Z_1$ |
| Transformer | $X$ | $X$ | depends on connection |

Line zero-sequence is high because all three currents return through earth: $Z_0=Z_s+2Z_m$, $Z_1=Z_s-Z_m$.

| Transformer connection | Zero-sequence path |
|---|---|
| Yg–Yg | passes through |
| Yg–Δ | path to ground on the Yg side only; none into the Δ-side line |
| Yg–Y, Y–Δ, Y–Y, Δ–Δ | open |

Y–Δ (standard): positive sequence on the HV side leads LV by 30°; negative sequence lags by 30°.

## Unsymmetrical faults

### Line to ground (a–g)

Conditions: $I_b=I_c=0$, $V_a=Z_fI_a$.

:::derive Derivation
1. LG fault on phase a: $I_b=I_c=0$
2. Inverse transform: $I_0=I_1=I_2=I_a/3$
3. Equal currents: networks in series
4. Voltage: $V_a=V_0+V_1+V_2=Z_fI_a$
5. So $V_0+V_1+V_2=3Z_fI_1$
:::

{{fig:seqlg|LG fault: series connection.}}

$$I_f=\frac{3E}{Z_1+Z_2+Z_0+3Z_f+3Z_n}$$

### Line to line (b–c)

$I_a=0$, $I_b=-I_c$, $V_b-V_c=Z_fI_b$, giving $I_0=0$, $I_1=-I_2$.

{{fig:seqll|LL fault: positive and negative in parallel.}}

$$I_f=\frac{\sqrt3\,E}{Z_1+Z_2+Z_f}\quad(\text{magnitude})$$

### Double line to ground (b–c–g)

All three networks in **parallel**:

$$I_1=\frac{E}{Z_1+Z_2\parallel(Z_0+3Z_f)},\qquad I_0=-I_1\frac{Z_2}{Z_2+Z_0+3Z_f},\qquad I_f=3I_0$$

:::derive
1. $I_{3\phi}=E/Z_1$
2. $I_{LL}=\sqrt3E/(Z_1+Z_2)=\dfrac{\sqrt3}{2}I_{3\phi}$ when $Z_1=Z_2$
3. $I_{LG}=3E/(2Z_1+Z_0)$
4. LG exceeds 3-phase when $3Z_1>2Z_1+Z_0$
5. That is, when $Z_0<Z_1$
:::

:::result Which fault is worst?
With $Z_1=Z_2$: $\;I_{LL}=\dfrac{\sqrt3}{2}I_{3\phi}$, and $I_{LG}>I_{3\phi}$ when $Z_0<Z_1$ (near a solidly earthed generator or Δ–Yg transformer).
:::

Frequency of occurrence: LG most common, three-phase rarest but usually the severest away from generators.

## Z-bus method

For a solid or impedance fault at bus $k$, ignoring load current:

$$I_f=\frac{V_k(0)}{Z_{kk}+Z_f},\qquad V_i=V_i(0)-Z_{ik}I_f$$

**Building Z-bus**

| Add branch $z$ | Result |
|---|---|
| new bus to reference | new row and column of zeros, diagonal $z$ |
| new bus to old bus $k$ | copy row and column $k$, diagonal $Z_{kk}+z$ |
| old bus to reference | $Z-\dfrac{Z_{:k}Z_{k:}}{Z_{kk}+z}$ |
| between old buses $j,k$ | $Z-\dfrac{(Z_{:j}-Z_{:k})(Z_{j:}-Z_{k:})}{Z_{jj}+Z_{kk}-2Z_{jk}+z}$ |

## Operator identities

$$1-a=\sqrt3\angle-30^\circ,\quad1-a^2=\sqrt3\angle30^\circ,\quad a-1=\sqrt3\angle150^\circ,\quad a-a^2=\sqrt3\angle90^\circ,\quad a^2-a=\sqrt3\angle-90^\circ$$

## What each sequence tells us

- **Positive:** the normal working set; relays compare it before and during a disturbance.
- **Negative:** its field turns backwards at $N_s$, so it cuts the rotor at twice speed and **heats** it with double-frequency current.
- **Zero:** three in-phase currents give no rotating field; they flow only where there is a path to earth.

## Which fault matters for what

Line-to-ground is by far the most common and is used to set earth-fault relays. The three-phase fault is usually the most severe and sizes circuit breakers, although an LG fault can exceed it close to a solidly earthed generator or transformer.

On an LG fault in an unearthed or resonant-earthed system, healthy phases can rise towards line voltage ($\sqrt3V_{ph}$), and insulation must allow for it.

## During a three-phase fault

The generator behaves like a switched R–L circuit with a slowly changing inductance. The symmetrical part depends on the reactances; the **DC offset in each phase depends on the instantaneous voltage at the moment of the fault**. The subtransient stage lasts a few cycles, the transient stage some tens of cycles, then the steady state, where $X_d\gg X_d'>X_d''$.

## Transformer zero-sequence equivalents

| Connection | Zero-sequence path |
|---|---|
| Yg–Yg | through from one side to the other |
| Yg–Y, Y–Y, Y–Δ | open |
| Yg–Δ | from the star-side line to reference; open to the delta-side line |
| Δ–Δ | open to both lines (current only circulates) |

## Where the sequence reactances of a line come from <span class="tag">GATE</span> <span class="tag">IES</span>

A transposed line: self reactance $X_s$ per phase, mutual $X_m$ between any two.

:::derive
1. $V_a=j(X_sI_a+X_mI_b+X_mI_c)$
2. Zero sequence, $I_a=I_b=I_c$: $V_a=j(X_s+2X_m)I_a$
3. Positive or negative sequence, $I_b+I_c=-I_a$: $V_a=j(X_s-X_m)I_a$
:::

:::result
$$X_0=X_s+2X_m,\quad X_1=X_2=X_s-X_m,\qquad X_s=\frac{X_0+2X_1}3,\quad X_m=\frac{X_0-X_1}3$$
The sequence matrix is diagonal, so the three networks do not couple.
:::

Example: $X_s=0.6$, $X_m=0.1$ Ω/km gives $X_1=0.5$, $X_0=0.8$ Ω/km.

## Neutral reactor to limit the earth fault <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

A solidly earthed alternator with small $X_0$ gives a **larger** current for a line-to-ground fault than for a three-phase fault. A neutral reactor $X_n$ makes them equal.

:::derive
1. $I_{3\phi}=E/X_1$
2. $I_{LG}=3E/(X_1+X_2+X_0+3X_n)$
3. Set equal: $X_1+X_2+X_0+3X_n=3X_1$
:::

:::result
$$X_n=\frac{2X_1-X_2-X_0}{3}\ \ \xrightarrow{X_1=X_2}\ \ X_n=\frac{X_1-X_0}{3}$$
:::

Example: $X_1=X_2=0.1$, $X_0=0.05$ pu: $X_n=0.0167$ pu.

## Fault on a loaded system <span class="tag">GATE</span>

Load current before the fault can be included in either of two equivalent ways.

| Method | Steps |
|---|---|
| **internal EMFs** | find each machine's EMF behind its subtransient (or transient) reactance from the load current: $E_g''=V_t+jI_LX_d''$, motor $E_m''=V_t-jI_LX_d''$; then solve the faulted network with these EMFs |
| **superposition (Thevenin)** | pure fault current $=V_f/Z_{th}$ with $V_f$ the pre-fault voltage at the fault point; add the pre-fault load current to get each branch current |

The load current changes the **branch** currents; the current **in the fault** itself equals $V_f/Z_{th}$ either way.

## Series (open-conductor) faults <span class="tag">GATE</span>

A **shunt** fault (short circuit) joins phases to each other or to earth: current rises, voltage at the fault falls. A **series** fault is a break in a conductor (a broken wire, a blown fuse in one phase, a single-pole breaker failure): current in the open phase falls to zero, voltage across the break rises, and the system is left unbalanced. In frequency of occurrence among shunt faults: line-to-ground about 70 %, line-to-line about 15 %, double line-to-ground about 10 %, three-phase about 5 %, and the three-phase fault is the most severe.

{{fig:openseq|Sequence-network connections for open conductors: one open means parallel (like L-L-G), two open means series (like L-G).}}

:::derive One conductor open (phase a)
1. At the break: $I_a=0$ and the voltages across the break in the other two phases are zero, $V_{bb'}=V_{cc'}=0$.
2. $I_a=0$ gives $I_{a0}+I_{a1}+I_{a2}=0$.
3. $V_{bb'}=V_{cc'}=0$ gives (as for a double line-to-ground fault, with voltages across the break in place of voltages to earth) $V_{a0}=V_{a1}=V_{a2}$ across the break.
4. Equal voltages and currents that add to zero mean the three sequence networks are in **parallel** across the break.
5. $I_{a1}=\dfrac{E}{Z_1+\dfrac{Z_2Z_0}{Z_2+Z_0}}$ with $Z_1,Z_2,Z_0$ the Thevenin sequence impedances seen across the break.
:::

:::derive Two conductors open (phases b and c)
1. At the break: $I_b=I_c=0$ and the voltage across the break in phase $a$ is zero, $V_{aa'}=0$.
2. $I_b=I_c=0$ gives $I_{a0}=I_{a1}=I_{a2}$ (as for a line-to-ground fault).
3. $V_{aa'}=0$ gives $V_{a0}+V_{a1}+V_{a2}=0$.
4. Equal currents and voltages that add to zero mean the three sequence networks are in **series**: $I_{a1}=\dfrac{E}{Z_1+Z_2+Z_0}$.
:::

## Key points

| Fault | Sequence networks | Sequences present |
|---|---|---|
| Three-phase | positive only | 1 |
| Line-line | positive ∥ negative | 1, 2 |
| Line-ground | all three in series | 1, 2, 0 |
| Double line-ground | positive, then negative ∥ zero | 1, 2, 0 |

- Frequency of occurrence: LG most (about 70%+), three-phase least but usually most severe.
- Neutral impedance appears as $3Z_n$ in the zero sequence.
- Zero-sequence current needs a ground path: star-grounded passes; delta circulates but blocks the line; ungrounded star is open.
- Transposed line: $Z_1=Z_2$, $Z_0>Z_1$ (about 3 times). Transformer $Z_1=Z_2$. Generator $X_0<X_2$ usually.
- $I_n=3I_{a0}$.
- Order: $X''<X'<X_s$. Sub-transient for breaker making current; transient for stability.
- Current-limiting reactors reduce fault level.

## Scaling and proportionality

| Change | Effect |
|---|---|
| source and line reactance halved | fault current doubled |
| two equal infeeds in parallel | fault MVA doubled |
| $Z_n$ added | only ground-fault current falls |

## Practice numericals

**1.** A 100 MVA, 25 kV generator, solidly earthed, has $X_1=X_2=0.2$, $X_0=0.05$ pu. Find the LG fault current. *(GATE 2014 Paper 2, reworded)*

:::answer
$I_f=3/0.45=6.667$ pu. $I_B=100/(\sqrt3\times25)=2.309$ kA. $I_f=15.4$ kA.
:::

**2.** For the same machine find the three-phase and LL fault currents.

:::answer
$3\phi$: $1/0.2=5$ pu $=11.55$ kA. LL: $\sqrt3/0.4=4.33$ pu $=10.0$ kA.
:::

**3.** $Z_{12}=j0.061$, $Z_{22}=j0.093$ pu. Fault at bus 2 through $j0.007$. Find bus 1 voltage.

:::answer
$I_f=1/j0.1=-j10$. $V_1=1-(j0.061)(-j10)=0.39$ pu.
:::

**4.** Phase currents are $10\angle0^\circ$ A, $10\angle180^\circ$ A, 0. Find sequence components of phase a.

:::answer
$I_0=0$. $I_1=(10+a\cdot(-10))/3=5.77\angle-30^\circ$ A, $I_2=5.77\angle30^\circ$ A.
:::

## Short-circuit kVA method

1. Choose one MVA base and convert all reactances (percent) to it.
2. Reduce to a single $\%X$ between source and fault.
3. Fault MVA $=\dfrac{100}{\%X}\times$ base MVA.

Lines given in ohms: $\%X=X_\Omega\,\text{MVA}_B\times100/\text{kV}^2$. Keep $R$ and combine as $|R+jX|$ when it is significant.

**Motors as sources:** synchronous and large induction motors feed subtransient current into a fault, so include their $X''$ in parallel with the supply. The breaker current is the total fault current minus the contribution of the motor behind that breaker.

## Past exam questions (worked)

<span class="tag">IES 2016</span> Two 10 MVA alternators (15%) and one 5 MVA (10%) feed a 33 kV line through a 3 MVA, 5% transformer. The line is $6+j21$ Ω. Find fault MVA at the transformer HV terminals and at the line end.

:::answer
Base 10 MVA: generators $15\%,15\%,20\%$ in parallel $=5.45\%$; transformer $16.67\%$. At HV terminals $22.12\%$, so **45.2 MVA**.
Line in pu on $108.9$ Ω: $0.055+j0.193$. Total $|0.055+j0.414|=0.418$, so **23.9 MVA**.
:::

<span class="tag">GATE 2012 · EE</span> Sequence currents at a fault are $I_1=j1.5$, $I_2=-j0.5$, $I_0=-j1$ pu. What fault is it?

:::answer
All three present and they sum to zero (healthy phase current is zero): **double line to ground**.
:::

<span class="tag">GATE 2010 · EE</span> What is the symmetrical breaking current of a 33 kV, 2000 MVA breaker?

:::answer
$2000/(\sqrt3\times33)=35$ kA.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. $Z_1=Z_2=j0.2$, $Z_0=j0.1$ pu, $E=1$ pu. LG fault current?

:::answer
$3/0.5=6$ pu.
:::

## Interview questions

**Why is $3Z_n$ used in the zero-sequence network?**

:::answer
The neutral carries $3I_0$, so its drop is $3I_0Z_n$. Per phase this looks like $3Z_n$ carrying $I_0$.
:::

**Which sequence current heats a generator rotor?**

:::answer
Negative sequence. Its field rotates backwards, inducing double-frequency current in the rotor. The limit is stated as $I_2^2t=K$.
:::

**Why does $3Z_n$ appear?**

:::answer
The neutral carries $3I_0$, so its drop is $3I_0Z_n$ seen by each zero-sequence phase.
:::

**Why can a line-to-ground fault exceed a three-phase fault?**

:::answer
At a solidly earthed generator $Z_0<Z_1$, so $3E/(Z_1+Z_2+Z_0)>E/Z_1$.
:::

**Why is there no zero sequence in a line-to-line fault?**

:::answer
No current leaves by the ground.
:::
