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

**Ideal transformer** ($k=1$, infinite inductance, no loss): $v_2/v_1=N_2/N_1=a$, $i_2/i_1=1/a$, and a load $Z_L$ on the secondary looks like $Z_{in}=Z_L/a^2$ from the primary.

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
**Reference equations** (series RLC):
$$\omega_0=\frac1{\sqrt{LC}},\qquad Q=\frac{\omega_0L}{R}=\frac1{\omega_0CR}=\frac1R\sqrt{\frac LC},\qquad BW=\frac{\omega_0}{Q}=\frac RL$$
1. $\omega_0=\dfrac{1}{\sqrt{0.1\times10\times10^{-6}}}=\dfrac1{\sqrt{10^{-6}}}=$ **1000 rad/s**.
2. $Q=\dfrac{1000\times0.1}{10}=$ **10**.
3. $BW=\dfrac{\omega_0}{Q}=\dfrac{1000}{10}=$ **100 rad/s** (also $\dfrac RL=\dfrac{10}{0.1}=100$ ✓).
:::

**2.** <span class="tag">GATE</span> Practice. Half-power frequencies of circuit 1?

:::answer
**Reference equations** (series RLC, half-power frequencies where the current falls to $\dfrac1{\sqrt2}$ of its peak):
$$\omega_{1,2}=\omega_0\left[\sqrt{1+\frac1{4Q^2}}\mp\frac1{2Q}\right],\qquad\omega_2-\omega_1=\frac{\omega_0}{Q}$$

- **Why.** The magnitude of the impedance is $\sqrt2R$ when $\omega L-\dfrac1{\omega C}=\pm R$.
- Solving the quadratic gives these roots, whose product is $\omega_0^2$.

1. $\dfrac1{4Q^2}=\dfrac1{400}=0.0025$ and $\dfrac1{2Q}=0.05$.
2. $\sqrt{1.0025}=1.00125$.
3. $\omega_1=1000(1.00125-0.05)=$ **951.2 rad/s**.
4. $\omega_2=1000(1.00125+0.05)=$ **1051.2 rad/s**.
5. Check: $\omega_2-\omega_1=100$ ✓ and $\sqrt{\omega_1\omega_2}=1000$ ✓.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. Coil 10 Ω, 0.1 H in parallel with 10 µF. $\omega_0$ and dynamic impedance?

:::answer
**Reference equations** (a coil $R$–$L$ in parallel with $C$, "tank"):
$$\omega_0=\sqrt{\frac1{LC}-\frac{R^2}{L^2}},\qquad Z_d=\frac{L}{CR}\ \ (\text{for }Q\gg1)$$

- **Why.** The admittance is $Y=j\omega C+\dfrac1{R+j\omega L}=j\omega C+\dfrac{R-j\omega L}{R^2+\omega^2L^2}$.
- Setting the imaginary part to zero: $\omega C=\dfrac{\omega L}{R^2+\omega^2L^2}$, which gives $\omega_0$.
- At resonance $Y=\dfrac{R}{R^2+\omega_0^2L^2}\approx\dfrac{CR}{L}$.

1. $\dfrac1{LC}=\dfrac{1}{0.1\times10\times10^{-6}}=10^6$ and $\dfrac{R^2}{L^2}=\dfrac{100}{0.01}=10^4$.
2. $\omega_0=\sqrt{10^6-10^4}=\sqrt{990\,000}=$ **995 rad/s**.
3. $Z_d=\dfrac{L}{CR}=\dfrac{0.1}{10\times10^{-6}\times10}=\dfrac{0.1}{10^{-4}}=$ **1000 Ω**.
4. Compare with the coil's own $R=10$ Ω: the tank has $Q=\dfrac{\omega_0L}{R}\approx10$ times (that is, $Z_d=Q^2R=1000$ Ω ✓).
:::

**4.** <span class="tag">ISRO</span> Practice. Parallel RLC: 1 kΩ, 10 mH, 1 µF. $Q$ and bandwidth?

:::answer
**Reference equations** (parallel RLC, driven by a current source):
$$\omega_0=\frac1{\sqrt{LC}},\qquad Q=\frac{R}{\omega_0L}=R\sqrt{\frac CL},\qquad BW=\frac{\omega_0}{Q}=\frac1{RC}$$
1. $\omega_0=\dfrac1{\sqrt{10\times10^{-3}\times10^{-6}}}=\dfrac1{\sqrt{10^{-8}}}=10^4$ rad/s.
2. $Q=1000\times\sqrt{\dfrac{10^{-6}}{10^{-2}}}=1000\times0.01=$ **10**.
3. $BW=\dfrac{10^4}{10}=$ **1000 rad/s** (also $\dfrac{1}{RC}=\dfrac1{1000\times10^{-6}}=1000$ ✓).
:::

**5.** <span class="tag">IES 2012</span> Series RLC on 8.5 V: coil $Q=50$, $C=320$ pF, resonance 175 kHz. Find $L$, the current and the capacitor voltage.

:::answer
**Reference equations** (series resonance; the coil's $Q$ is $Q=\dfrac{\omega_0L}{R}$):
$$\omega_0=\frac1{\sqrt{LC}}\Rightarrow L=\frac1{\omega_0^2C},\qquad R=\frac{\omega_0L}{Q},\qquad I_0=\frac VR,\qquad V_C=I_0X_C=QV$$
1. $\omega_0=2\pi\times175\times10^3=1.0996\times10^6$ rad/s.
2. $L=\dfrac{1}{(1.0996\times10^6)^2\times320\times10^{-12}}=\dfrac{1}{1.209\times10^{12}\times3.2\times10^{-10}}=\dfrac1{386.9}=$ **2.58 mH**.
3. $R=\dfrac{\omega_0L}{Q}=\dfrac{1.0996\times10^6\times2.585\times10^{-3}}{50}=56.9$ Ω.
4. $I=\dfrac{8.5}{56.9}=$ **0.149 A** (≈ 0.15 A).
5. $V_C=QV=50\times8.5=$ **425 V** (check: $I\times\dfrac1{\omega_0C}=0.149\times2842=424$ V ✓).
:::

**6.** <span class="tag">GATE</span> Practice (NAT). $L_1=4$ H, $L_2=9$ H, $k=0.5$. All four combinations?

:::answer
**Reference equations** (coupled coils):
$$M=k\sqrt{L_1L_2},\quad L_{series}=L_1+L_2\pm2M,\quad L_{parallel}=\frac{L_1L_2-M^2}{L_1+L_2\mp2M}$$

- (upper sign: aiding; lower: opposing).
- **Why:** in series aiding, the flux of each coil adds to the other's, giving $+2M$.
- In parallel aiding the currents share the same direction at the dots; the algebra of the two loop equations yields the $\mp$ in the denominator.

1. $M=0.5\sqrt{4\times9}=0.5\times6=$ **3 H**.
2. Series aiding: $4+9+6=$ **19 H**. Series opposing: $4+9-6=$ **7 H**.
3. Numerator: $L_1L_2-M^2=36-9=27$.
4. Parallel aiding: $\dfrac{27}{13-6}=\dfrac{27}{7}=$ **3.86 H**.
5. Parallel opposing: $\dfrac{27}{13+6}=\dfrac{27}{19}=$ **1.42 H**.
:::

**7.** <span class="tag">PSC / KSEB</span> Practice. Two coils read 100 mH aiding and 60 mH opposing. $M$?

:::answer
**Reference equations:**
$$L_{aid}=L_1+L_2+2M,\qquad L_{opp}=L_1+L_2-2M\ \Rightarrow\ M=\frac{L_{aid}-L_{opp}}{4}$$
1. Subtract: $L_{aid}-L_{opp}=4M=100-60=40$ mH.
2. $M=\dfrac{40}{4}=$ **10 mH**.
3. (Also $L_1+L_2=80$ mH.)
:::

**8.** <span class="tag">GATE</span> Practice. $\omega=1000$, $L_1=0.1$ H, $L_2=0.4$ H, $M=0.1$ H, secondary loaded with 400 Ω. Input impedance?

:::answer
**Reference equation** (primary of a coupled pair with a loaded secondary; $R_1$ is neglected):
$$Z_{in}=j\omega L_1+\frac{(\omega M)^2}{Z_{22}},\qquad Z_{22}=R_L+j\omega L_2$$
**Why.** KVL: $V_1=j\omega L_1I_1-j\omega MI_2$ and $0=j\omega MI_1-(R_L+j\omega L_2)I_2$... giving $I_2=\dfrac{j\omega MI_1}{Z_{22}}$; substituting into the primary gives $V_1/I_1=j\omega L_1+\dfrac{\omega^2M^2}{Z_{22}}$.

1. $\omega L_1=100$ Ω, $\omega L_2=400$ Ω, $\omega M=100$ Ω.
2. $Z_{22}=400+j400$ Ω.
3. Reflected impedance $=\dfrac{100^2}{400+j400}=\dfrac{10^4(400-j400)}{400^2+400^2}=\dfrac{10^4(400-j400)}{320\,000}=12.5-j12.5$ Ω.
4. $Z_{in}=j100+12.5-j12.5=$ **12.5 + j87.5 Ω**.
:::

**9.** <span class="tag">IES 2014 · style</span> Realise $Z(s)=\dfrac{(s^2+4)(s^2+9)}{s(s^2+6)}$ in Foster I form.

:::answer
**Reference equations** (Foster I form: express $Z(s)$ as a sum of terms $\dfrac{k_0}{s}$, $k_\infty s$, $\dfrac{2k_is}{s^2+\omega_i^2}$, i.e. series elements and tanks).

- An LC driving-point function has poles and zeros that alternate on the $j\omega$ axis.
- Here they are at $0,\ \sqrt6\ (\text{pole}),\ 2,\ 3\ (\text{zeros}),\ \infty$: ordering $0$ (pole), 2 (zero), $\sqrt6=2.449$ (pole), 3 (zero), $\infty$ (pole) alternate ✓.

1. Divide, since the numerator's degree (4) exceeds the denominator's (3): $s^4+13s^2+36=s\,(s^3+6s)+7s^2+36$. So $Z=s+\dfrac{7s^2+36}{s(s^2+6)}$.
2. Partial fractions: $\dfrac{7s^2+36}{s(s^2+6)}=\dfrac{A}{s}+\dfrac{Bs}{s^2+6}$. At $s\to0$: $A=\dfrac{36}{6}=6$. Then $7s^2+36=6(s^2+6)+Bs^2\Rightarrow B=1$.
3. $Z(s)=s+\dfrac6s+\dfrac{s}{s^2+6}$.
4. Realisation (all in series):
   - $s$: an inductor $L=$ **1 H**.
   - $\dfrac6s=\dfrac1{sC}$: a capacitor $C=\dfrac16$ **F**.
   - $\dfrac{s}{s^2+6}=\dfrac{1}{s+6/s}$: the impedance of a parallel $L$–$C$ with $C=1$ F and $\dfrac1{LC}=6$, so $L=\dfrac16$ **H**.
:::

## Concept questions

**Why can a capacitor voltage exceed the supply?**

:::answer

- **Reasoning with the phasors.** In series resonance $X_L=X_C$, so the voltages $V_L=jIX_L$ and $V_C=-jIX_C$ are equal and opposite and cancel in the loop.
- The supply voltage appears across $R$ only: $I=\dfrac VR$.

1. $V_C=\dfrac{I}{\omega_0C}=\dfrac{V}{R\omega_0C}=QV$.
2. If $Q=50$ and $V=8.5$ V, then $V_C=425$ V: a large voltage that is not "created" by the source: it is energy exchanged between $L$ and $C$ and supplied by the source only to cover $I^2R$ loss.
3. This voltage magnification is used in radio tuning, but it also means that a capacitor in a high-$Q$ circuit must be rated for $QV$.
:::

**Why is parallel resonance used to reject a frequency in a series path?**

:::answer
**Reasoning with the impedance.** At the resonant frequency a parallel $LC$ tank has impedance $Z_d=\dfrac{L}{CR}$ (large, ideally infinite), while it has low impedance at other frequencies.

1. Placed **in series** with a signal path, the tank blocks currents at its resonant frequency (impedance high) and passes others. This is a **wave trap** (band-stop).
2. Placed **in parallel** (shunt) it does the opposite: it shorts every other frequency and lets only $\omega_0$ develop a voltage (a band-pass: the tuned amplifier).
:::

**Why does a high-Q circuit ring for long?**

:::answer
**Reasoning with the definition.**
$$Q=2\pi\frac{\text{energy stored}}{\text{energy dissipated per cycle}}$$
1. A high $Q$ means only $\dfrac{2\pi}{Q}$ of the stored energy is lost per cycle.
2. The amplitude after $n$ cycles falls as $e^{-\pi n/Q}$ (envelope $e^{-\omega_0t/2Q}$), so the number of cycles to decay to $1/e$ is about $Q/\pi$.
3. So a circuit with $Q=100$ rings for about 30 cycles, but one with $Q=2$ dies in less than one: the time constant $\tau=\dfrac{2Q}{\omega_0}=\dfrac{2L}{R}$ grows with $Q$.
:::

**Why are both dots needed to fix the sign of M?**

:::answer

- **Reasoning with the equations.** The mutual voltage is $v_2=\pm M\dfrac{di_1}{dt}$.
- The sign depends on whether the current entering coil 1 and the voltage across coil 2 produce flux that **adds** or **opposes**.

1. The direction of the flux depends on how each coil is wound (clockwise or anticlockwise), which the circuit symbol (two inductors) does not show.
2. The **dot** marks the terminals that are positive at the same time: a current entering the dotted terminal of one coil induces a voltage that is positive at the dotted terminal of the other.
3. So the dots give the sign of $M$ in the circuit equations, and the sign changes the result (series aiding $L_1+L_2+2M$ against opposing $L_1+L_2-2M$).
:::
