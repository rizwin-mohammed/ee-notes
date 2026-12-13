# Resonance, coupling and filters

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $\omega_0$ | resonant angular frequency (rad/s) |
| $Q$ | quality factor |
| $\omega_1,\omega_2$ | half-power angular frequencies |
| $BW$ | $\omega_2-\omega_1$ |
| $M$, $k$ | mutual inductance, coupling coefficient |

RMS phasors, sinusoidal steady state.

## The idea first

At resonance the inductor and capacitor hand the same energy back and forth, so the source only supplies the loss. $Q$ says how many times more energy sloshes than is lost. Coupled coils are inductors that share flux, so current in one induces voltage in the other.

## Resonance <span class="tag">GATE</span> <span class="tag">IES</span>

$$Q=2\pi\frac{\text{peak energy stored}}{\text{energy lost per cycle}},\qquad\omega_0=\frac1{\sqrt{LC}},\qquad BW=\frac{\omega_0}{Q},\qquad\omega_0=\sqrt{\omega_1\omega_2}$$

| | Series | Parallel (R, L, C) |
|---|---|---|
| Impedance at resonance | minimum, $R$ | maximum, $R$ |
| Current from source | maximum | minimum |
| Magnification | voltage: $\lvert V_L\rvert=\lvert V_C\rvert=QV$ | current: $\lvert I_L\rvert=\lvert I_C\rvert=QI$ |
| $Q$ | $\dfrac{\omega_0L}R=\dfrac1{\omega_0CR}=\dfrac1R\sqrt{\dfrac LC}$ | $\dfrac{R}{\omega_0L}=R\sqrt{\dfrac CL}$ |
| Bandwidth | $R/L$ | $1/RC$ |
| Below $\omega_0$ | capacitive (leading) | inductive (lagging) |
| Above $\omega_0$ | inductive (lagging) | capacitive (leading) |

:::derive Half-power frequencies (series)
1. $\lvert I\rvert=\lvert I_{max}\rvert/\sqrt2$ needs $\lvert X\rvert=R$
2. $\omega L-\dfrac1{\omega C}=\pm R$
3. Solve each quadratic, keep positive roots
4. $\omega_{2}-\omega_1=R/L$, $\omega_1\omega_2=1/LC$
:::

:::result
$$\omega_{1,2}=\omega_0\left[\sqrt{1+\frac1{4Q^2}}\mp\frac1{2Q}\right]$$
For $Q>10$, $\omega_{1,2}\approx\omega_0\mp BW/2$.
:::

{{fig:rescurve|Higher Q gives a sharper peak.}}

{{fig:resphasor|Series resonance phasors.}}

### Practical tank circuit

A coil $R+j\omega L$ in parallel with $C$.

:::derive
1. $Y=\dfrac{R-j\omega L}{R^2+\omega^2L^2}+j\omega C$
2. Resonance: imaginary part zero
3. $C=\dfrac{L}{R^2+\omega_0^2L^2}$
4. Then $Y=\dfrac{R}{R^2+\omega_0^2L^2}=\dfrac{CR}{L}$
:::

:::result
$$\omega_0=\sqrt{\frac1{LC}-\frac{R^2}{L^2}},\qquad Z_d=\frac{L}{CR}$$
No resonance exists if $R\ge\sqrt{L/C}$.
:::

:::trap Exam trigger: where each voltage peaks
In series RLC the **current** peaks at $\omega_0$, but $v_C$ peaks at $\omega_0\sqrt{1-1/2Q^2}$, slightly below, and $v_L$ at $\omega_0/\sqrt{1-1/2Q^2}$, slightly above.
:::

## Coupled circuits <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

$$v_1=L_1\frac{di_1}{dt}\pm M\frac{di_2}{dt},\qquad v_2=L_2\frac{di_2}{dt}\pm M\frac{di_1}{dt},\qquad M=k\sqrt{L_1L_2},\quad0\le k\le1$$

**Dot rule:** current entering one dot makes the other dotted terminal positive for $di/dt>0$.

{{fig:coupled|Dot convention.}}

:::derive Why k cannot exceed 1
1. $W=\tfrac12L_1i_1^2+\tfrac12L_2i_2^2\pm Mi_1i_2$
2. $W\ge0$ for every $i_1,i_2$
3. The quadratic form needs $L_1L_2-M^2\ge0$
:::

| Connection | $L_{eq}$ |
|---|---|
| series aiding | $L_1+L_2+2M$ |
| series opposing | $L_1+L_2-2M$ |
| parallel aiding | $\dfrac{L_1L_2-M^2}{L_1+L_2-2M}$ |
| parallel opposing | $\dfrac{L_1L_2-M^2}{L_1+L_2+2M}$ |

Measuring $M$: $M=(L_{aid}-L_{opp})/4$.

**T equivalent** (common terminal, dots at the same end): series arms $L_1-M$ and $L_2-M$, shunt arm $M$.

**Reflected impedance:** with secondary loop impedance $Z_2$ (including $j\omega L_2$), $Z_{in}=Z_1+\dfrac{(\omega M)^2}{Z_2}$, where $Z_1$ includes $j\omega L_1$. The sign of $M$ does not matter here.

**Ideal transformer** ($k=1$, infinite inductance, no loss): $v_1/v_2=N_1/N_2=a$, $i_1/i_2=1/a$, $Z_{in}=a^2Z_L$.

## Passive filters

{{fig:filters|Ideal shapes of the four basic responses.}}

| Filter | Simple circuit | Key frequency |
|---|---|---|
| Low pass | series R, shunt C | $f_c=1/2\pi RC$ |
| High pass | series C, shunt R | $f_c=1/2\pi RC$ |
| Band pass | series L and C, output across R | $f_0=1/2\pi\sqrt{LC}$ |
| Band stop | series R, output across a series LC branch | $f_0=1/2\pi\sqrt{LC}$ |

At cut-off the output is $0.707$ of the pass-band value ($-3$ dB). **Constant-k** sections use $Z_1Z_2=R_0^2$ (a constant), $R_0=\sqrt{L/C}$; low pass $f_c=1/\pi\sqrt{LC}$, high pass $f_c=1/4\pi\sqrt{LC}$. The **m-derived** section sharpens the cut-off.

## Network synthesis

A driving-point impedance must be a **positive real** function. For two-element networks the poles and zeros are simple and **alternate**:

| Type | Where | At the origin | Forms |
|---|---|---|---|
| LC | $j\omega$ axis | pole or zero; $X(\omega)$ always rising | Foster, Cauer |
| RC impedance | negative real axis | nearest critical frequency is a **pole** | Foster, Cauer |
| RL impedance | negative real axis | nearest critical frequency is a **zero** | Foster, Cauer |

- **Foster I:** partial fractions of $Z(s)$ → series chain. **Foster II:** of $Y(s)$ → parallel branches.
- **Cauer I:** continued fraction about $s=\infty$. **Cauer II:** about $s=0$.

## Comparison table

| Application | Which resonance | Typical $Q$ (order of magnitude) |
|---|---|---|
| Harmonic filter in a substation | series, tuned near a harmonic | tens |
| Radio tuned circuit | parallel | about 100 |
| Quartz crystal | both, very close together | $10^4$ to $10^6$ |

## Scaling table

| Change (series RLC) | $\omega_0$ | $Q$ | $BW$ |
|---|---|---|---|
| $R\times2$ | same | halved | doubled |
| $L\times4$ | halved | doubled | quartered |
| $C\times4$ | halved | halved | same |
| $L\times2$, $C\times\tfrac12$ | same | doubled | halved |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). Series RLC: 10 Ω, 0.1 H, 10 µF. $\omega_0$, $Q$, bandwidth?

:::answer
1000 rad/s, 10, 100 rad/s.
:::

**2.** <span class="tag">GATE</span> Practice. Half-power frequencies of circuit 1?

:::answer
$1000(\sqrt{1.0025}\mp0.05)$: 951.2 and 1051.2 rad/s.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. Coil 10 Ω, 0.1 H in parallel with 10 µF. $\omega_0$ and dynamic impedance?

:::answer
$\sqrt{10^6-10^4}=995$ rad/s; $Z_d=0.1/(10^{-5}\times10)=1000$ Ω.
:::

**4.** <span class="tag">ISRO</span> Practice. Parallel RLC: 1 kΩ, 10 mH, 1 µF. $Q$ and bandwidth?

:::answer
$\omega_0=10^4$, $Q=1000\sqrt{10^{-6}/10^{-2}}=10$, BW 1000 rad/s.
:::

**5.** <span class="tag">IES 2012</span> Series RLC on 8.5 V: coil $Q=50$, $C=320$ pF, resonance 175 kHz. Find $L$, the current and the capacitor voltage.

:::answer
$L=1/\omega^2C=2.58$ mH, $R=\omega L/Q=56.8$ Ω, $I=0.15$ A, $V_C=QV=425$ V.
:::

**6.** <span class="tag">GATE</span> Practice (NAT). $L_1=4$ H, $L_2=9$ H, $k=0.5$. All four combinations?

:::answer
$M=3$ H. Series 19 and 7 H; parallel $27/7=3.86$ and $27/19=1.42$ H.
:::

**7.** <span class="tag">PSC / KSEB</span> Practice. Two coils read 100 mH aiding and 60 mH opposing. $M$?

:::answer
10 mH.
:::

**8.** <span class="tag">GATE</span> Practice. $\omega=1000$, $L_1=0.1$ H, $L_2=0.4$ H, $M=0.1$ H, secondary loaded with 400 Ω. Input impedance?

:::answer
$Z_2=400+j400$; reflected $10^4/Z_2=12.5-j12.5$; $Z_{in}=12.5+j87.5$ Ω.
:::

**9.** <span class="tag">IES 2014 · style</span> Realise $Z(s)=\dfrac{(s^2+4)(s^2+9)}{s(s^2+6)}$ in Foster I form.

:::answer
Poles and zeros alternate, so it is LC. $Z=s+\dfrac6s+\dfrac{s}{s^2+6}$: 1 H, a $\tfrac16$ F capacitor, and a parallel tank (1 F, $\tfrac16$ H), all in series.
:::

## Concept questions

**Why can a capacitor voltage exceed the supply?**

:::answer
$V_L$ and $V_C$ cancel each other in the loop, so each may be large while their sum is zero.
:::

**Why is parallel resonance used to reject a frequency in a series path?**

:::answer
The tank has very high impedance there and blocks that current.
:::

**Why does a high-Q circuit ring for long?**

:::answer
It loses a small fraction of its energy each cycle.
:::

**Why are both dots needed to fix the sign of M?**

:::answer
The sign depends on the winding directions, which the circuit symbol alone does not show.
:::
