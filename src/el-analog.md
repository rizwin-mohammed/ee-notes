# Analog electronics

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $V_T=kT/q$ | thermal voltage, about 26 mV at 300 K (not a threshold) |
| $V_{th}$ | MOSFET threshold voltage |
| $I_{CQ}$, $V_{CEQ}$ | operating point |
| $g_m,r_\pi,r_e,r_o$ | small-signal parameters |
| $\beta$, $\alpha$ | BJT current gains |

Capital subscripts for DC, small letters for signal. Coupling capacitors are shorts at mid-band.

## The idea first

A transistor is a valve: a small control signal shapes a large current drawn from the supply. Bias chooses the resting point; the signal then swings around it, and the straight-line approximation there gives the small-signal model.

{{fig:diodevi|Diode characteristic and its temperature shift.}}

## Diodes

$$I=I_s\left(e^{V/\eta V_T}-1\right),\qquad V_T=\frac{kT}q\approx26\ \text{mV},\qquad r_d=\frac{\eta V_T}{I}$$

$I_s$ roughly doubles every 10 °C; forward voltage falls about 2 mV/°C.

| Rectifier | $V_{dc}$ | Ripple factor | Efficiency | PIV |
|---|---|---|---|---|
| Half wave | $V_m/\pi$ | 1.21 | 40.6% | $V_m$ |
| Centre tap | $2V_m/\pi$ | 0.482 | 81.2% | $2V_m$ |
| Bridge | $2V_m/\pi$ | 0.482 | 81.2% | $V_m$ |

Capacitor filter ripple (peak to peak) $\approx I/fC$, with $f$ the ripple frequency. **Clippers** limit amplitude; **clampers** shift DC level. **Zener** regulator: keep $I_z$ between minimum and maximum.

## BJT

$$I_E=I_B+I_C,\qquad I_C=\beta I_B+(\beta+1)I_{CBO},\qquad\alpha=\frac{\beta}{\beta+1}$$

Active: EB forward, CB reverse. Saturation: both forward. Cut-off: both reverse.

{{fig:bjtbias|Voltage-divider bias, the most stable common scheme.}}

:::derive Operating point
1. Thevenin voltage: $V_{th}=V_{CC}R_2/(R_1+R_2)$
2. Thevenin resistance: $R_{th}=R_1\parallel R_2$
3. Emitter current: $I_E=(\beta+1)I_B$
4. KVL: $V_{th}=I_BR_{th}+V_{BE}+(\beta+1)I_BR_E$
5. Solve for $I_B$, then $I_C=\beta I_B$
:::

:::result
$$I_C=\frac{\beta(V_{th}-V_{BE})}{R_{th}+(\beta+1)R_E}$$
Stable against β when $(\beta+1)R_E\gg R_{th}$. Stability factor $S=\dfrac{(1+\beta)(1+R_{th}/R_E)}{1+\beta+R_{th}/R_E}$.
:::

**Small signal:** $g_m=I_C/V_T$, $r_\pi=\beta/g_m$.

| Stage | Voltage gain | Input R | Output R | Use |
|---|---|---|---|---|
| CE | $-g_mR_C$ (high) | medium | high | amplification |
| CB | $+g_mR_C$ | low | high | high frequency |
| CC | ≈ 1 | high | low | buffer |

With unbypassed $R_E$: $A_v\approx-\dfrac{R_C}{r_e+R_E}$.

## MOSFET

$$\text{Saturation: }I_D=\tfrac12k_n(V_{GS}-V_t)^2,\qquad g_m=k_n(V_{GS}-V_t)=\sqrt{2k_nI_D}$$
Saturation needs $V_{DS}\ge V_{GS}-V_t$; below that it is the triode region.

## Feedback and oscillators

$$A_f=\frac{A}{1+A\beta}$$

Negative feedback lowers gain but improves stability and bandwidth and lowers distortion.

| Topology (mixing–sampling) | $R_{in}$ | $R_{out}$ |
|---|---|---|
| series–shunt (voltage amp) | up | down |
| series–series (transconductance) | up | up |
| shunt–shunt (transresistance) | down | down |
| shunt–series (current amp) | down | up |

**Barkhausen:** loop gain magnitude 1 and phase 0°. RC phase shift $f=\dfrac1{2\pi\sqrt6RC}$, gain 29. Wien bridge $f=\dfrac1{2\pi RC}$, gain 3. Colpitts (tapped C), Hartley (tapped L), crystal (very stable).

## Op-amps

{{fig:opamps|The two basic amplifiers.}}

Ideal: infinite gain and input resistance, zero output resistance. With negative feedback: $V_+=V_-$ and no input current.

| Circuit | Output |
|---|---|
| Inverting | $-\dfrac{R_f}{R_1}V_{in}$ |
| Non-inverting | $\left(1+\dfrac{R_f}{R_1}\right)V_{in}$ |
| Integrator | $-\dfrac1{RC}\int V_{in}dt$ |
| Differentiator | $-RC\,dV_{in}/dt$ |
| Difference (matched) | $\dfrac{R_2}{R_1}(V_2-V_1)$ |
| Instrumentation | $\left(1+\dfrac{2R}{R_g}\right)\dfrac{R_2}{R_1}(V_2-V_1)$ |

$$\text{CMRR}=\frac{A_d}{A_c},\qquad GBW=A_{CL}\times BW,\qquad f_{max}=\frac{SR}{2\pi V_p}$$

**Schmitt trigger** (positive feedback) has two thresholds, $\pm\beta V_{sat}$; hysteresis rejects noise. **555 astable:** $T=0.693(R_A+2R_B)C$; **monostable:** $T=1.1RC$. Active filters: $f_c=1/2\pi RC$ per section.

**Power amplifiers:** class A max 25% (50% transformer coupled), class B 78.5% with crossover distortion, class AB removes it, class C for tuned RF.

## Semiconductor basics

- Intrinsic materials: silicon (energy gap 1.1 eV, cut-in about 0.7 V) and germanium (0.67 eV, about 0.3 V).
- **n-type:** pentavalent donors (P, As, Sb, Bi). **p-type:** trivalent acceptors (B, Al, Ga, In).
- Mobility in cm²/V·s at 300 K: silicon electrons about 1350, holes about 480; germanium about 3900 and 1900. Electrons are faster, so n-channel devices and npn transistors are preferred.
- Mass action: $np=n_i^2$.

## Diode equation and temperature

$$I=I_0\left(e^{V/\eta V_T}-1\right),\quad V_T=\frac{T(\text K)}{11600},\quad I_0(T_2)=I_0(T_1)\,2^{(T_2-T_1)/10}$$

$\eta\approx1$ for Ge and 2 for Si (at low current). $V_T\approx26$ mV at room temperature. For a fixed current the forward voltage falls about 2 to 2.5 mV per °C. Dynamic resistance $r_d=\eta V_T/I$.

## Clippers, clampers, attenuators

- A **clipper** removes part of a waveform. With ideal diodes and only shunt branches, the transfer characteristic usually passes through the origin; a source in series with the signal path shifts it away.
- An **attenuating clipper** is two independent level clippers about zero that limit the output to less than the input swing.
- A **clamper** adds a DC level; needs $RC\gg$ period of the input.

## Rectifiers: form and ripple factor

$$FF=\frac{V_{rms}}{V_{avg}},\qquad RF=\frac{V_{ripple,rms}}{V_{avg}}=\sqrt{FF^2-1}$$

| | Half wave | Centre-tap full wave | Bridge |
|---|---|---|---|
| Form factor | $\pi/2=1.57$ | 1.11 | 1.11 |
| Ripple factor | 1.21 | 0.482 | 0.482 |
| PIV | $V_m$ | $2V_m$ | $V_m$ |

**Capacitor filter.** The ripple is nearly a sawtooth of height $V_{dc}T/RC$, whose rms is height$/2\sqrt3$:

:::derive
1. Capacitor feeds the load for about one ripple period $T$
2. Charge lost $=I_{dc}T$
3. Ripple peak to peak: $V_{pp}=I_{dc}T/C=V_{dc}T/RC$
4. Sawtooth rms $=V_{pp}/2\sqrt3$
5. Divide by $V_{dc}$: $RF=T/2\sqrt3RC$
:::

:::result
$$RF\approx\frac{T}{2\sqrt3\,RC}$$
with $T$ the **ripple** period: 10 ms full wave, 20 ms half wave at 50 Hz.
:::

## Zener diode

Forward biased it behaves as an ordinary diode. Reverse biased below $V_Z$ it is nearly open. Beyond breakdown it holds $V_Z$, a voltage source, between $I_{Z,min}$ and $I_{Z,max}$. Main use: voltage regulator. Check first whether the Zener is on: open it, find the voltage across it, and compare with $V_Z$.

## Practical integrator

A feedback resistor $R_f$ across $C_f$ stops offset voltage from saturating the output. It behaves as a low-pass filter (a lag, one pole).

$$f_a=\frac1{2\pi R_fC_f},\qquad f_b=\frac1{2\pi R_1C_f}$$

DC gain $R_f/R_1$; good integration from about $10f_a$ upwards, gain falling to one at $f_b$.

## Practical differentiator

The ideal circuit's gain rises with frequency, amplifying noise and risking oscillation. Add $R_1$ in series with the input capacitor and $C_f$ across $R_f$.

$$f_a=\frac1{2\pi R_fC_1},\qquad f_b=\frac1{2\pi R_1C_1}=\frac1{2\pi R_fC_f}$$

It differentiates for signal frequencies up to about $f_a$.

## Frequency response of real op-amps

Internal compensation gives a single dominant pole, so gain × bandwidth is constant and equals the unity-gain frequency (1 MHz for the 741). Splitting a gain over $n$ identical stages:

$$f_H'=f_H\sqrt{2^{1/n}-1}$$

## Non-ideal DC behaviour

- **Input offset voltage** $V_{io}$: the input needed to make the output zero; nulled with a potentiometer on the offset pins; drifts with temperature.
- **Bias current** $I_B=(I_B^++I_B^-)/2$; **offset current** $I_{os}=\lvert I_B^+-I_B^-\rvert$.
- Output error without compensation $\approx V_{io}(1+R_f/R_1)+I_B^-R_f$. With $R_1\parallel R_f$ in the non-inverting lead the bias term becomes $I_{os}R_f$.

**CMRR** $=A_d/A_{cm}$; for a simple differential pair it is about $g_mR_E$ (times 1 or 2 depending on how $A_d$ is taken). **Slew rate:** $SR\ge2\pi fV_m$; $f_{max}=SR/2\pi V_m$ is the power bandwidth. A fast comparator needs wide bandwidth and high slew rate.

## Schmitt triggers

| | Upper threshold | Lower threshold |
|---|---|---|
| Inverting ($R_1$ to ground or $V_{ref}$, $R_2$ to output) | $\dfrac{V_HR_1+V_{ref}R_2}{R_1+R_2}$ | $\dfrac{V_LR_1+V_{ref}R_2}{R_1+R_2}$ |
| Non-inverting ($R_1$ input, $R_2$ feedback, $V_{ref}$ at inverting pin) | $V_{ref}\left(1+\dfrac{R_1}{R_2}\right)-V_L\dfrac{R_1}{R_2}$ | $V_{ref}\left(1+\dfrac{R_1}{R_2}\right)-V_H\dfrac{R_1}{R_2}$ |

Here $V_L$ is the negative saturation level. Virtual short holds only with **negative** feedback, so never apply it to a Schmitt trigger.

## Thermal runaway

Collector heating raises $I_{CO}$ and lowers $V_{BE}$, which raises $I_C$ and heats further. Stability factor $S=\partial I_C/\partial I_{CO}$: fixed bias $1+\beta$; voltage divider $\dfrac{(1+\beta)(R_{th}+R_E)}{R_{th}+(1+\beta)R_E}$. Condition for safety: $\partial P_C/\partial T_j<1/\theta_{ja}$, met if $V_{CE}<V_{CC}/2$.

## BJT frequency response

| Band | Limited by |
|---|---|
| low | coupling and bypass capacitors (emitter bypass usually dominates) |
| mid | resistive, flat gain |
| high | $C_\pi$, $C_\mu$ (Miller) |

:::result
$$C_{in}=C_\pi+C_\mu(1+g_mR_L'),\qquad f_\beta=\frac1{2\pi r_\pi(C_\pi+C_\mu)},\qquad f_T=\frac{g_m}{2\pi(C_\pi+C_\mu)}\approx\beta f_\beta$$
:::

## MOSFET stages

{{fig:mosfet|Output characteristics; the boundary is VDS = VGS − Vth.}}

$I_D=\dfrac{k_n}2(V_{GS}-V_{th})^2(1+\lambda_c V_{DS})$, $g_m=\sqrt{2k_nI_D}=2I_D/V_{ov}$, $r_o=1/\lambda_cI_D$.

| Stage | Gain | Input R | Output R | Use |
|---|---|---|---|---|
| CS | $-g_m(R_D\parallel r_o)$ | very high | $R_D\parallel r_o$ | voltage gain |
| CS with $R_S$ | $\approx-R_D/(R_S+1/g_m)$ | very high | higher | linearity |
| CG | $+g_mR_D$ | $1/g_m$ | $R_D$ | high frequency |
| CD (follower) | $\dfrac{g_mR_S}{1+g_mR_S}$ | very high | $1/g_m\parallel R_S$ | buffer |

## Current mirrors

| Mirror | Output current | Output resistance |
|---|---|---|
| simple BJT | $\dfrac{I_{ref}}{1+2/\beta}$ | $r_o$ |
| Wilson | error about $2/\beta^2$ | about $\beta r_o/2$ |
| Widlar | small currents: $V_T\ln(I_{ref}/I_o)=I_oR_E$ | raised by $R_E$ |
| MOSFET | $(W/L)$ ratio times $I_{ref}$ | $r_o$ |

## Precision rectifier

An op-amp with the diode inside the feedback loop behaves as an ideal diode: the knee is divided by the open-loop gain, so millivolt signals are rectified. Full wave: a half-wave stage followed by a summer weighting it by 2 gives $\lvert v_i\rvert$.

## Key points

- Si drop 0.7 V, Ge 0.3 V; drop falls about 2.5 mV/°C; reverse current doubles per 10 °C.
- Half wave: PIV $V_m$, ripple 1.21. Centre tap: PIV $2V_m$. Bridge: $V_m$. Full-wave ripple 0.482.
- BJT: $\beta=\alpha/(1-\alpha)$; $I_C=\beta I_B+(\beta+1)I_{CO}$. Active: BE forward, BC reverse.
- CE: high gain, inverts. CB: current gain <1, good at high frequency. CC: voltage gain ≈1, high $Z_{in}$, low $Z_{out}$.
- $r_e=25\text{ mV}/I_E$, $g_m=I_C/V_T$.
- Negative feedback: gain, noise, distortion divided by $1+A\beta$; bandwidth multiplied. Series mixing raises $R_{in}$; voltage sampling lowers $R_{out}$.
- $n$ identical stages: $f_H'=f_H\sqrt{2^{1/n}-1}$.
- Ideal op-amp: infinite gain, $R_{in}$, bandwidth; zero $R_{out}$. Slew: $f_{max}=SR/(2\pi V_m)$.
- Oscillation: loop gain 1, phase 0°. RC phase shift needs gain 29; Wien needs 3.
- Class A 25% (50% transformer), B 78.5%; AB removes crossover distortion.

## Device and circuit formulas often asked

**Zener regulator:** $I_Z=\dfrac{V_{in}-V_Z}{R_s}-I_L$, and it must stay between $I_{Z,min}$ and $I_{Z,max}$.

**Hybrid-π:** $g_m=I_C/V_T$, $r_\pi=\beta/g_m$, $r_o=V_A/I_C$. The **CB** stage has the best high-frequency response because it has no Miller effect.

| n-MOSFET region | Condition | $I_D$ |
|---|---|---|
| Cut-off | $V_{GS}<V_t$ | 0 |
| Triode | $V_{GS}>V_t$, $V_{DS}<V_{GS}-V_t$ | $k_n\left[(V_{GS}-V_t)V_{DS}-\tfrac12V_{DS}^2\right]$ |
| Saturation | $V_{DS}\ge V_{GS}-V_t$ | $\tfrac12k_n(V_{GS}-V_t)^2(1+\lambda V_{DS})$ |

**LC oscillators:**

$$\text{Hartley: }f_0=\frac1{2\pi\sqrt{(L_1+L_2+2M)C}},\qquad\text{Colpitts: }f_0=\frac1{2\pi\sqrt{L\,\dfrac{C_1C_2}{C_1+C_2}}}$$

**Op-amp input resistance:** inverting $R_{in}=R_1$; non-inverting ideally infinite. **Schmitt trigger** hysteresis $V_H=V_{UT}-V_{LT}$.

**555 astable:**

$$T_{high}=0.693(R_A+R_B)C,\quad T_{low}=0.693R_BC,\quad f=\frac{1.44}{(R_A+2R_B)C},\quad D=\frac{R_A+R_B}{R_A+2R_B}$$

The duty cycle is above 50% unless a diode bypasses $R_B$ during charging.

## Junction physics, special diodes <span class="tag">GATE</span> <span class="tag">IES</span> <span class="tag">ISRO</span>

:::result
**Mass action:** $np=n_i^2$ (in equilibrium, any doping). **Einstein:** $\dfrac{D_n}{\mu_n}=\dfrac{D_p}{\mu_p}=V_T=\dfrac{kT}q\approx\dfrac{T}{11600}$ V
**Built-in potential:** $V_0=V_T\ln\dfrac{N_AN_D}{n_i^2}$ **Charge balance:** $N_Ax_p=N_Dx_n$
**Depletion width:** $W=\sqrt{\dfrac{2\varepsilon(V_0+V_R)}{q}\left(\dfrac1{N_A}+\dfrac1{N_D}\right)}$, capacitance $C_j=\varepsilon A/W$
**Diode resistance:** static $V/I$; dynamic $r_d=\eta V_T/I$
:::

- The depletion layer spreads mostly into the **lightly doped** side (charge balance).
- **Mobility against field:** constant at low field ($v\propto E$), falls about as $E^{-1/2}$ in the middle range and as $1/E$ at high field, where velocity saturates near $10^7$ cm/s.

| Diode | Key idea | Use |
|---|---|---|
| Schottky | metal–semiconductor, majority carriers, no storage time, low drop (about 0.3 V) | fast switching, TTL, high frequency |
| tunnel | both sides very heavily doped; negative resistance region; $I_P/I_V$ large | microwave oscillator, fast switch |
| varactor | reverse-biased capacitance controlled by voltage | tuning |
| photodiode | reverse biased, current proportional to light | detection |
| LED | forward biased, direct band gap; colour set by $E_g$ | indication, lighting |

## Transistor small-signal formulas <span class="tag">GATE</span> <span class="tag">IES</span>

**h-parameter model** (any configuration, load $R_L$):

:::result
$$A_I=\frac{-h_f}{1+h_oR_L},\qquad Z_i=h_i+h_rA_IR_L,\qquad A_V=\frac{A_IR_L}{Z_i},\qquad Y_o=h_o-\frac{h_fh_r}{h_i+R_S}$$
:::

With the source resistance included, $A_{VS}=A_V\dfrac{Z_i}{Z_i+R_S}$.

| (approximate) | CE | CB | CC |
|---|---|---|---|
| input resistance | medium, $r_\pi$ | very low, $r_e$ | high, $r_\pi+(1+\beta)R_E$ |
| output resistance | high | very high | very low, $(r_\pi+R_S)/(1+\beta)$ |
| voltage gain | high, inverting | high, non-inverting | just under 1 |
| current gain | $\beta$ | $\alpha<1$ | $1+\beta$ |
| phase shift | $180^\circ$ | $0^\circ$ | $0^\circ$ |
| Miller effect | strong, limits bandwidth | none, good at high frequency | small |

$g_m=I_C/V_T$, $r_\pi=\beta/g_m$, $r_e=V_T/I_E$. **Early voltage:** $I_C=I_Se^{V_{BE}/V_T}(1+V_{CE}/V_A)$. Thermal resistance $\theta=(T_J-T_A)/P_D$; thermally stable if $\partial P_C/\partial T_J<1/\theta$.

## Identifying the feedback topology <span class="tag">GATE</span>

1. **Output side:** make $v_o=0$. If the feedback signal vanishes, voltage was sampled (shunt); otherwise current (series).
2. **Input side:** feedback returned to the **same** node as the signal is shunt mixing; to a different terminal in the loop (the other input, the emitter or source) is series mixing.

| Circuit | Feedback |
|---|---|
| op-amp non-inverting, emitter follower | voltage series |
| op-amp inverting, collector-to-base resistor | voltage shunt |
| unbypassed emitter or source resistor (CE, CS) | current series |

## All-pass filter <span class="tag">GATE</span>

Op-amp with equal resistors at the inverting side, and $R$–$C$ to the non-inverting input:

:::result
$$\frac{V_o}{V_i}=\frac{1-j\omega RC}{1+j\omega RC},\qquad\lvert A\rvert=1,\qquad\phi=-2\tan^{-1}\omega RC$$
:::

Gain is 1 at every frequency; only the phase moves ($0$ to $-180^\circ$, lagging). Interchange $R$ and $C$ for leading phase.

## Scaling and proportionality

| Change | Effect |
|---|---|
| $I_C$ doubled | $g_m\times2$, $r_\pi$, $r_e$ halved |
| MOSFET $I_D\times4$ | $g_m\times2$ |
| feedback factor $1+A\beta$ | gain ÷, bandwidth × by it |
| temperature +1 °C | $V_{BE}$ about −2 mV |

## Practice numericals

**1.** $V_{CC}=12$ V, $R_1=40$ k, $R_2=10$ k, $R_E=1$ k, $\beta=100$, $V_{BE}=0.7$. Find $I_C$.

:::answer
**Reference equations** (voltage-divider bias, Thevenin equivalent seen by the base):
$$V_{th}=V_{CC}\frac{R_2}{R_1+R_2},\quad R_{th}=R_1\parallel R_2,\quad I_B=\frac{V_{th}-V_{BE}}{R_{th}+(\beta+1)R_E},\quad I_C=\beta I_B$$
**Why.** KVL on the base loop: $V_{th}=I_BR_{th}+V_{BE}+I_ER_E$ with $I_E=(\beta+1)I_B$.

1. $V_{th}=12\times\dfrac{10}{40+10}=2.4$ V.
2. $R_{th}=\dfrac{40\times10}{50}=8$ kΩ.
3. $I_B=\dfrac{2.4-0.7}{8+101\times1}\ \text{mA}=\dfrac{1.7}{109}=15.6\ \mu$A.
4. $I_C=100\times15.6\ \mu\text{A}=$ **1.56 mA**.
:::

**2.** Op-amp slew rate 0.5 V/µs, output peak 10 V. Full-power bandwidth?

:::answer
**Reference equation** (full-power bandwidth, the highest frequency at which the output can swing to its peak $V_p$ without slew-rate distortion):
$$f_{FP}=\frac{SR}{2\pi V_p}$$
**Why.** For $v=V_p\sin\omega t$ the maximum slope is $V_p\omega$; this must not exceed the slew rate.

1. $SR=0.5$ V/µs $=0.5\times10^6$ V/s.
2. $f_{FP}=\dfrac{0.5\times10^6}{2\pi\times10}=\dfrac{0.5\times10^6}{62.83}=$ **7.96 kHz**.
:::

**3.** $A=1000$, $\beta=0.099$. Find $A_f$.

:::answer
**Reference equation** (negative feedback, open-loop gain $A$, feedback factor $\beta$):
$$A_f=\frac{A}{1+A\beta}$$
1. Loop gain $A\beta=1000\times0.099=99$.
2. $A_f=\dfrac{1000}{1+99}=$ **10**.
3. This is nearly $\dfrac1\beta=10.1$: the closed-loop gain is set by the feedback network.
:::

## Rectifier efficiency

:::derive Full wave with diode resistance $r_f$
1. DC current: $I_{dc}=2I_m/\pi$
2. RMS current: $I_{rms}=I_m/\sqrt2$
3. Output: $P_{dc}=I_{dc}^2R_L$
4. Input: $P_{ac}=I_{rms}^2(r_f+R_L)$
5. Divide: $\eta=\dfrac{8/\pi^2}{1+r_f/R_L}$
:::

:::result
$$\eta=\frac{81.2\%}{1+r_f/R_L}\quad(\text{half wave: }40.6\%)$$
:::

## CE amplifier: design for maximum swing

1. DC load line: $V_{CE}=V_{CC}-I_C(R_C+R_E)$.
2. AC load line slope $-1/R_{ac}$, with $R_{ac}=R_C\parallel R_L$ (emitter bypassed).
3. Largest symmetrical swing when $V_{CEQ}=I_{CQ}R_{ac}$, giving $I_{CQ}=\dfrac{V_{CC}}{R_{dc}+R_{ac}}$.
4. For bias stability take $V_E\approx V_{CC}/10$ and $R_{Th}\le0.1\beta R_E$.

## Op-amp limits and special circuits

- **Slew rate** $=\max dv_o/dt$; full-power bandwidth $f=SR/2\pi V_m$. It is a large-signal limit; bandwidth and rise time ($t_r\approx0.35/BW$) are small-signal ones.
- **PSRR:** change in input offset voltage per volt change of supply.
- **Early effect:** higher $V_{CB}$ narrows the base, so $I_C$ rises ($r_o=V_A/I_C$).
- **Simulated inductor** (single op-amp, $R_2\gg R_1$): $Z_{in}=R_1\dfrac{1+j\omega CR_2}{1+j\omega CR_1}\approx R_1+j\omega CR_1R_2$ in the useful range. Q is largest at $\omega=1/(C\sqrt{R_1R_2})$; adding a capacitor across the port gives a tuned circuit.
- **Relaxation oscillator:** with thresholds $\pm\beta V_{sat}$, $T=2RC\ln\dfrac{1+\beta}{1-\beta}$. If the thresholds or saturation levels differ, add the two exponential times separately: $t=RC\ln\dfrac{V_{final}-V_{start}}{V_{final}-V_{end}}$.

## Power amplifiers and distortion

Transformer-coupled class A: $\eta_{max}=50\%$; class B: $78.5\%$. Total harmonic distortion $D=\sqrt{D_2^2+D_3^2+\dots}$, and total power $=P_1(1+D^2)$.

## Past exam questions (worked)

<span class="tag">IES 2010</span> A microphone (15 mV open circuit, 100 kΩ) feeds an amplifier of input resistance 50 kΩ that must deliver 2 W into 8 Ω. Find the voltage gain.

:::answer
**Reference equations:**

- Source loading (voltage divider): $V_{in}=V_s\dfrac{R_{in}}{R_s+R_{in}}$.
- Load power: $P=\dfrac{V_o^2}{R_L}$ (rms), so $V_o=\sqrt{PR_L}$.
- Gain $A_v=V_o/V_{in}$.

1. $V_{in}=15\times\dfrac{50}{100+50}=15\times\dfrac13=5$ mV.
2. $V_o=\sqrt{2\times8}=4$ V.
3. $A_v=\dfrac{4}{5\times10^{-3}}=$ **800** (58 dB).
:::

<span class="tag">IES 2015 · style</span> A FET with $g_m=4$ mS and $r_d=30$ kΩ drives $R_D=10$ kΩ (source bypassed). Find the voltage gain.

:::answer
**Reference equation** (small-signal common-source stage, source bypassed): the drain current source $g_mv_{gs}$ flows through $r_d$ in parallel with $R_D$:
$$A_v=-g_m\,(r_d\parallel R_D)$$
1. $r_d\parallel R_D=\dfrac{30\times10}{40}=7.5$ kΩ.
2. $A_v=-4\times10^{-3}\times7.5\times10^3=$ **−30** (inverting).
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). $I_C=1.3$ mA, $\beta=100$, $R_C=2$ kΩ, $C_\mu=2$ pF. $g_m$ and Miller capacitance.

:::answer
**Reference equations** (BJT small-signal):
$$g_m=\frac{I_C}{V_T},\ V_T\approx26\ \text{mV};\qquad C_M=C_\mu(1+g_mR_C)$$
1. $g_m=\dfrac{1.3\ \text{mA}}{26\ \text{mV}}=$ **50 mS**.
2. Stage gain magnitude $g_mR_C=50\times10^{-3}\times2000=100$.
3. $C_M=2\times(1+100)=$ **202 pF** (the Miller effect, see below).
:::

**B.** <span class="tag">GATE</span> Practice. $k_n=2$ mA/V², $I_D=1$ mA, $R_D=5$ kΩ, $r_o$ large. CS gain.

:::answer
**Reference equations** (MOSFET in saturation, $I_D=\tfrac12k_nV_{ov}^2$):
$$g_m=k_nV_{ov}=\sqrt{2k_nI_D},\qquad A_v=-g_m(R_D\parallel r_o)\approx-g_mR_D$$
1. $g_m=\sqrt{2\times2\ \text{mA/V}^2\times1\ \text{mA}}=\sqrt4=2$ mS.
2. $A_v=-2\times10^{-3}\times5\times10^3=$ **−10**.
:::

**C.** <span class="tag">IES</span> Practice. Simple mirror, $\beta=50$, $I_{ref}=1.04$ mA.

:::answer
**Reference equation** (BJT mirror: the two base currents are drawn from the reference current):
$$I_O=\frac{I_{ref}}{1+2/\beta}$$
**Why.** $I_{ref}=I_C+2I_B=I_C(1+2/\beta)$, and $I_O=I_C$ for the matched transistors.

1. $1+\dfrac2{50}=1.04$.
2. $I_O=\dfrac{1.04}{1.04}=$ **1.00 mA**.
:::

## Interview questions

**What is the Miller effect?**

:::answer
**Derivation of the Miller capacitance.** Let the capacitor $C$ join the input to the output of an inverting stage of gain $-A$.

1. $v_o=-Av_i$. The voltage across $C$ is $v_i-v_o=v_i(1+A)$.
2. The current drawn from the input is $i=sC\,v_i(1+A)$.
3. This is the current of a capacitor $C(1+A)$ from the input to ground, so $C_{in}=C(1+A)$.
4. With a source resistance $R_s$, the input pole $f=\dfrac1{2\pi R_sC(1+A)}$ falls, so the bandwidth is cut. Cascodes avoid this by making the gain of the first stage about 1.
:::

**Why does the emitter resistor stabilise the bias?**

:::answer
**Reasoning with the bias loop.**

1. Suppose $I_C$ rises (temperature increase or a higher $\beta$).
2. $I_E\approx I_C$ rises, so $V_E=I_ER_E$ rises.
3. With the base voltage held by the divider, $V_{BE}=V_B-V_E$ falls, and since $I_C\propto e^{V_{BE}/V_T}$ the current falls back.
4. This is negative feedback by $R_E$. Stability factor $S\approx1+\dfrac{R_{th}}{R_E}$: the smaller $R_{th}/R_E$, the better the stability (the bias is more independent of $\beta$).
:::

**Why is the CC stage used as a buffer?**

:::answer
**Reasoning with the impedances** (common-collector, emitter-follower):
$$R_{in}\approx(\beta+1)(r_e+R_E\parallel R_L),\qquad R_{out}\approx r_e+\frac{R_s'}{\beta+1},\qquad A_v\approx1$$
1. The input resistance is high (the load is multiplied by $\beta+1$), so it takes little current from the source.
2. The output resistance is low (the source resistance is divided by $\beta+1$), so it can drive a heavy load with little drop in voltage.
3. The voltage gain is just under 1, but the current gain is large. It "buffers" between a high-impedance source and a low-impedance load.
:::
