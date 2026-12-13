# Network theory

## Basic laws and reductions

KCL (charge), KVL (energy). $n$ nodes and $b$ branches: $n-1$ independent KCL and $b-n+1$ independent KVL equations.

**Star–delta:**
$$R_a=\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}},\qquad R_{ab}=R_a+R_b+\frac{R_aR_b}{R_c}$$

## Network theorems

| Theorem | Statement | Valid for |
|---|---|---|
| Superposition | add responses of sources one at a time | linear |
| Thevenin / Norton | source plus series / parallel impedance | linear, bilateral or not |
| Reciprocity | swap source and response, ratio unchanged | linear bilateral, one source, no dependent sources |
| Millman | parallel sources $V=\sum V_iY_i/\sum Y_i$ | linear |
| Tellegen | $\sum v_kj_k=0$ | **any** lumped network |
| Compensation, substitution | replace a change or branch by a source | — |

{{fig:thevenin|Thevenin equivalent.}}

With dependent sources, find $Z_{th}=V_{oc}/I_{sc}$ or apply a test source; do not switch dependent sources off.

:::derive Maximum power transfer
1. Load power: $P=\dfrac{V^2R_L}{(R_{th}+R_L)^2}$
2. Set $dP/dR_L=0$
3. $(R_{th}+R_L)-2R_L=0$
4. So $R_L=R_{th}$
:::

:::result
$P_{max}=V_{th}^2/4R_{th}$ (efficiency 50%). Complex load: $Z_L=Z_{th}^*$. Resistive load only: $R_L=|Z_{th}|$.
:::

## Transients

:::derive First order
1. KVL: $V=RC\,\dfrac{dv}{dt}+v$
2. Separate: $\dfrac{dv}{V-v}=\dfrac{dt}{RC}$
3. Integrate with $v(0)=0$
4. $v=V(1-e^{-t/RC})$
:::

:::result
$$x(t)=x(\infty)+\left[x(0^+)-x(\infty)\right]e^{-t/\tau},\qquad\tau=R_{th}C\ \text{or}\ L/R_{th}$$
:::

Capacitor voltage and inductor current cannot jump. At $t=0^+$ an uncharged capacitor acts as a short, an unfluxed inductor as an open.

**Series RLC:** $s^2+\dfrac RLs+\dfrac1{LC}=0$, $\alpha=R/2L$, $\omega_0=1/\sqrt{LC}$, $\zeta=\dfrac R2\sqrt{C/L}$. Over, critically, under damped as $\zeta$ is above, equal to, below 1. **Parallel RLC:** $\alpha=1/2RC$.

Switching an RL circuit onto $V_m\sin(\omega t+\theta)$ gives no transient when $\theta=\phi=\tan^{-1}\omega L/R$.

## Resonance

| | Series | Parallel |
|---|---|---|
| Impedance at resonance | minimum, $R$ | maximum |
| $Q$ | $\dfrac{\omega_0L}R=\dfrac1R\sqrt{\dfrac LC}$ | $R\sqrt{C/L}$ |

$$\omega_0=\frac1{\sqrt{LC}},\qquad BW=\frac{\omega_0}{Q},\qquad\omega_0=\sqrt{\omega_1\omega_2}$$

In series resonance $V_L=V_C=QV$. A coil with resistance in parallel with C: $\omega_r=\sqrt{\dfrac1{LC}-\dfrac{R^2}{L^2}}$.

## Coupled circuits and three phase

$M=k\sqrt{L_1L_2}$; series aiding $L_1+L_2+2M$, opposing $-2M$.

Two-wattmeter: $P=W_1+W_2$, $\tan\phi=\sqrt3\dfrac{W_1-W_2}{W_1+W_2}$.

## Two-port networks

| Set | Equations | Symmetry | Reciprocity | Best for |
|---|---|---|---|---|
| Z | $V=ZI$ | $Z_{11}=Z_{22}$ | $Z_{12}=Z_{21}$ | series–series |
| Y | $I=YV$ | $Y_{11}=Y_{22}$ | $Y_{12}=Y_{21}$ | parallel–parallel |
| h | $V_1,I_2$ from $I_1,V_2$ | $\Delta h=1$ | $h_{12}=-h_{21}$ | transistors |
| ABCD | $V_1,I_1$ from $V_2,-I_2$ | $A=D$ | $AD-BC=1$ | cascade |

## Graph theory

Tree: $n-1$ twigs, $b-n+1$ links. Number of trees $=\det(A_rA_r^T)$. Each link defines one fundamental loop; each twig one fundamental cut-set.

## Conduction, briefly

$J=\sigma E$ is Ohm's law in point form; power density is $\sigma E^2$ W/m³. Electrons drift slowly because they keep colliding with the lattice, which is the origin of voltage drop. $\sigma$ depends on material and temperature. Silver is the best conductor, then copper. Electron charge $1.6\times10^{-19}$ C.

## Classifying elements

| Property | Test on the v–i characteristic |
|---|---|
| Linear | a straight line **through the origin** (homogeneity and additivity) |
| Passive | never delivers net energy; a resistor with positive slope |
| Active | can deliver energy; negative-resistance region, sources |
| Bilateral | same behaviour for reversed current: characteristic symmetric about the origin |
| Unilateral | direction matters, e.g. a diode |

A straight line that misses the origin is not linear.

## Where each law applies

- **KCL** is conservation of charge and **KVL** of energy. Both hold for any **lumped** circuit: linear or not, active or passive, time-varying or not, planar or not.
- **Ohm's law** depends on the nature of the element. Its point form also holds in distributed media, but it does not describe sources.
- **Tellegen:** $\sum v_kj_k=0$ at every instant for any lumped network, whatever the elements.
- **Homogeneity** (scale every response with the source) is directly usable in a linear network with a single independent source.

## Thevenin and Norton: three cases

| Sources inside | What to find |
|---|---|
| independent only | $V_{th}$; $R_{th}$ with sources killed |
| independent and dependent | $V_{oc}$ and $I_{sc}$; $R_{th}=V_{oc}/I_{sc}$ |
| dependent only | $V_{th}=0$, $I_{sc}=0$; apply a test source to get $R_{th}$. Thevenin and Norton equivalents are the same single resistance |

## Maximum power transfer, all cases

Source $V_s$ with $R_s+jX_s$, load $R_L+jX_L$:

| What can vary | Choose |
|---|---|
| $R_L$ and $X_L$ | $Z_L=Z_s^*$, $P=V_s^2/4R_s$ |
| $R_L$ only, $X_L$ fixed | $R_L=\sqrt{R_s^2+(X_s+X_L)^2}$ |
| purely resistive load | $R_L=\lvert Z_s\rvert$ |
| $X_L$ only | $X_L=-X_s$ |

In the resistive matched case the load voltage is $V_{th}/2$ and efficiency 50%. The theorem applies to linear networks with dependent sources too.

## Other theorems

- **Reciprocity:** ratio of response to excitation is unchanged when their positions are swapped. Needs a linear, bilateral, passive network with one independent source and no dependent sources.
- **Substitution:** a branch may be replaced by any element or source that keeps its voltage and current. A 4 Ω branch carrying 4 A (16 V) can be replaced by a 16 V source, a 4 A source, or 3 Ω in series with 4 V. It requires only that the network solution is unique.
- **Millman:** $E_{eq}=\dfrac{\sum E_k/R_k}{\sum1/R_k}$, $R_{eq}=R_1\parallel R_2\parallel\dots$
- **Superposition** adds currents and voltages, never powers.

## Duality

| | |
|---|---|
| $R\leftrightarrow G$ | $L\leftrightarrow C$ |
| $Z\leftrightarrow Y$ | $v\leftrightarrow i$ |
| node ↔ mesh | series ↔ parallel |
| open ↔ short | Thevenin ↔ Norton |
| star ↔ delta | $L\,di/dt\leftrightarrow C\,dv/dt$ |

Only planar networks have a dual.

## Resonance explained

**Series** (voltage magnification): $V_R=V$, $V_L=QV\angle90^\circ$, $V_C=QV\angle-90^\circ$. Below $\omega_0$ the circuit is capacitive (leading), above it inductive (lagging). Current is maximum at $\omega_0$; half-power frequencies where $I=I_{max}/\sqrt2$ give $BW=f_H-f_L=f_0/Q$ and $f_0=\sqrt{f_Lf_H}$. Higher Q: sharper, more selective.

**Parallel** (current magnification): $Y=\dfrac1R+j\left(\omega C-\dfrac1{\omega L}\right)$, so at $\omega_0$ admittance is minimum, current drawn is minimum, and $I_L=I_C=QI$ with $Q=R\sqrt{C/L}$. Here the sense reverses: lagging below $\omega_0$, leading above.

**Critical damping** (boundary between ringing and not, $Q=\tfrac12$): series $R=2\sqrt{L/C}$; parallel $R=\tfrac12\sqrt{L/C}$.

By the usual convention an inductor absorbs lagging vars (delivers leading) and a capacitor delivers lagging vars (absorbs leading).

## Image parameters

The image impedances $Z_{i1},Z_{i2}$ are the pair such that port 1 sees $Z_{i1}$ when port 2 is terminated in $Z_{i2}$, and the reverse.

:::derive
1. Terminate port 2 in $Z_{i2}$: $Z_{i1}=\dfrac{AZ_{i2}+B}{CZ_{i2}+D}$
2. Terminate port 1 in $Z_{i1}$: $Z_{i2}=\dfrac{DZ_{i1}+B}{CZ_{i1}+A}$
3. Solve the pair
4. $Z_{i1}^2=AB/CD$
5. $Z_{i2}^2=BD/AC$
:::

:::result
$$Z_{i1}=\sqrt{\frac{AB}{CD}}=\sqrt{Z_{1o}Z_{1s}},\quad Z_{i2}=\sqrt{\frac{BD}{AC}}=\sqrt{Z_{2o}Z_{2s}},\quad\theta=\ln\left(\sqrt{AD}+\sqrt{BC}\right)=\tanh^{-1}\sqrt{\frac{BC}{AD}}$$
:::

For a symmetrical network such as a line, the image impedance is the characteristic impedance and $\theta$ is the propagation constant $\gamma l$.

## Passive filters

{{fig:filters|Ideal shapes of the four basic responses.}}

| Filter | Simple circuit | Key frequency |
|---|---|---|
| Low pass | series R, shunt C | $f_c=1/2\pi RC$ |
| High pass | series C, shunt R | $f_c=1/2\pi RC$ |
| Band pass | series L and C, output across R | $f_0=1/2\pi\sqrt{LC}$ |
| Band stop | series parallel-LC and shunt series-LC | output zero at each tank's resonance |

At cut-off the output is $0.707$ of the pass-band value ($-3$ dB). **Constant-k** sections use $Z_1Z_2=k^2$ (a constant), with design resistance $R_0=\sqrt{L/C}$; low pass $f_c=1/\pi\sqrt{LC}$, high pass $f_c=1/4\pi\sqrt{LC}$. The **m-derived** section sharpens the cut-off.

## Three-phase facts

- Same impedances on the same supply: $P_\Delta=3P_Y$.
- One phase of a star (no neutral) opens: power falls to half. One phase of a delta opens: two thirds.
- Wattmeters needed: **two** for any three-wire load, balanced or not; three for an unbalanced four-wire load; one suffices for a balanced load with a neutral or artificial star point.
- Two-wattmeter readings: $W_1=V_LI_L\cos(30^\circ+\phi)$, $W_2=V_LI_L\cos(30^\circ-\phi)$. At pf 0.5 one reads zero; below 0.5 one reads negative; at unity they are equal.

## Key points

- Maximum power: $R_L=R_{th}$; AC $Z_L=Z_{th}^*$; resistive load only, $R_L=\lvert Z_{th}\rvert$. Efficiency 50%.
- Superposition: linear only; not for power. Reciprocity: one source, linear bilateral. Tellegen: any lumped network.
- Capacitor voltage and inductor current cannot jump (without impulses).
- $\tau=RC$ or $L/R$; $R$ is Thevenin resistance seen by the element.
- Series resonance: $Q=\omega_0L/R$; parallel RLC $Q=R/\omega_0L$. $\omega_0=\sqrt{\omega_1\omega_2}$.
- Two-port: reciprocal if $z_{12}=z_{21}$, $h_{12}=-h_{21}$, $AD-BC=1$; symmetric if $z_{11}=z_{22}$, $A=D$.
- Connections: series adds Z; parallel adds Y; cascade multiplies ABCD.
- Independent loops $b-n+1$; twigs $n-1$.
- Delta to star: product of adjacent/sum. Equal resistors: $R_Y=R_\Delta/3$.

## Storage elements, switching and graph matrices

| Element | Law | Stored energy |
|---|---|---|
| Inductor | $v=L\,di/dt$ | $\tfrac12Li^2$ |
| Capacitor | $i=C\,dv/dt$ | $\tfrac12Cv^2$ |

**When the "no jump" rule breaks:** an impulse of voltage can jump $i_L$; an impulse of current can jump $v_C$, as when one capacitor is switched directly across another. Then use **charge conservation**: $\sum C_kv_k(0^-)=\sum C_kv_k(0^+)$. (The general flux form for inductors is $\sum L_ki_k$ unchanged around a loop.)

**Graph matrices** (connected graph, $n$ nodes, $b$ branches): the reduced incidence matrix $A$ has rank $n-1$. Fundamental cut-sets give the $n-1$ independent KCL equations; fundamental loops (tie-sets) give the $b-n+1$ KVL equations. Loop matrix $B$ and cut-set matrix $Q$ satisfy $BQ^T=0$.

**Test source:** with only dependent sources, apply 1 V and measure the current drawn: $R_{th}=1/I_{test}$. **Tellegen** holds even for non-linear and time-varying networks.

## Damping and AC switching

| | Series RLC | Parallel RLC |
|---|---|---|
| $\omega_0$ | $1/\sqrt{LC}$ | $1/\sqrt{LC}$ |
| $\alpha$ | $R/2L$ | $1/2RC$ |
| $\zeta=\alpha/\omega_0$ | $\dfrac R2\sqrt{C/L}$ | $\dfrac1{2R}\sqrt{L/C}$ |

Under damped ($\zeta<1$) rings at $\omega_d=\omega_0\sqrt{1-\zeta^2}$.

**AC switched onto RL**, $v=V_m\sin(\omega t+\theta)$, $\phi=\tan^{-1}(\omega L/R)$: no DC transient if $\theta=\phi$; the **largest** DC offset ("doubling") if $\theta-\phi=\pm90^\circ$.

## Resonance and coupled coils: extra formulas

Series: $Q_0=\dfrac{\omega_0L}{R}=\dfrac1{\omega_0CR}=\dfrac1R\sqrt{\dfrac LC}$, bandwidth $=R/L$, $|V_L|=|V_C|=Q_0V_s$.

$$\omega_{1,2}=\omega_0\left[\sqrt{1+\frac1{4Q_0^2}}\mp\frac1{2Q_0}\right]$$

**Tank** (coil $R+j\omega L$ in parallel with C): $\omega_0=\sqrt{\dfrac1{LC}-\dfrac{R^2}{L^2}}$, and the impedance at resonance is resistive, the **dynamic impedance** $Z_d=\dfrac{L}{CR}$.

| Coupled coils ($M=k\sqrt{L_1L_2}$, $0\le k\le1$) | $L_{eq}$ |
|---|---|
| series aiding | $L_1+L_2+2M$ |
| series opposing | $L_1+L_2-2M$ |
| parallel aiding | $\dfrac{L_1L_2-M^2}{L_1+L_2-2M}$ |
| parallel opposing | $\dfrac{L_1L_2-M^2}{L_1+L_2+2M}$ |

Stored energy $W=\tfrac12L_1i_1^2+\tfrac12L_2i_2^2\pm Mi_1i_2$.

## Balanced three-phase relations

| | Star | Delta |
|---|---|---|
| Voltage | $V_L=\sqrt3V_{ph}$; $V_{L}$ leads by $30^\circ$ (RYB) | $V_L=V_{ph}$ |
| Current | $I_L=I_{ph}$ | $I_L=\sqrt3I_{ph}$; $I_L$ lags by $30^\circ$ (RYB) |

$$P=\sqrt3V_LI_L\cos\phi,\qquad Q=\sqrt3V_LI_L\sin\phi,\qquad S=\sqrt3V_LI_L$$

Balanced impedances: $Z_Y=Z_\Delta/3$. The same three impedances draw 3 times the power in delta.

## Practice numericals

**1.** A 12 V source with 4 Ω feeds a node with 12 Ω to ground. Find Thevenin equivalent and maximum load power.

:::answer
$V_{th}=9$ V, $R_{th}=3$ Ω, $P_{max}=81/12=6.75$ W.
:::

**2.** Series RLC: 10 Ω, 0.1 H, 10 µF. Find $\omega_0$, $Q$, bandwidth.

:::answer
$\omega_0=1000$ rad/s, $Q=10$, BW $=100$ rad/s.
:::

**3.** $W_1=8$ kW, $W_2=4$ kW. Power factor?

:::answer
$\tan\phi=\sqrt3/3$, $\phi=30^\circ$, pf $=0.866$.
:::

## Network synthesis

A driving-point impedance must be a **positive real** function. For two-element networks the poles and zeros are simple and **alternate**:

| Type | Where | At the origin | Forms |
|---|---|---|---|
| LC | $j\omega$ axis | pole or zero; $X(\omega)$ always rising | Foster, Cauer |
| RC impedance | negative real axis | nearest critical frequency is a **pole** | |
| RL impedance | negative real axis | nearest critical frequency is a **zero** | |

- **Foster I:** partial fractions of $Z(s)$ → series chain. **Foster II:** of $Y(s)$ → parallel branches.
- **Cauer I:** continued fraction about $s=\infty$. **Cauer II:** about $s=0$.

## Capacitor with initial voltage

In the s domain it is $1/sC$ in series with a source $V_0/s$. Charging through R from $V$:
$$i=\frac{V-V_0}{R}e^{-t/RC},\qquad v_C=V-(V-V_0)e^{-t/RC}$$

## Past exam questions (worked)

<span class="tag">IES 2012</span> A 440 V motor at 0.8 pf takes 25 kW, measured by two wattmeters. Find the readings.

:::answer
$W_1+W_2=25$, $W_1-W_2=25\tan36.87^\circ/\sqrt3=10.83$. So $17.9$ kW and $7.1$ kW.
:::

<span class="tag">IES 2012</span> Series RLC on 8.5 V: coil Q = 50, C = 320 pF, resonance 175 kHz. Find L, the current and the capacitor voltage.

:::answer
$L=1/\omega^2C=2.58$ mH, $R=\omega L/Q=56.8$ Ω, $I=0.15$ A, $V_C=QV=425$ V.
:::

<span class="tag">IES 2014 · style</span> Realise $Z(s)=\dfrac{(s^2+4)(s^2+9)}{s(s^2+6)}$ in Foster I form.

:::answer
Poles and zeros alternate, so it is LC. $Z=s+\dfrac6s+\dfrac{s}{s^2+6}$: 1 H, a $\tfrac16$ F capacitor, and a parallel tank (1 F, $\tfrac16$ H), all in series.
:::

## Interview questions

**Why can't a capacitor's voltage change instantly?**

:::answer
It would need infinite current, since $i=C\,dv/dt$.
:::
