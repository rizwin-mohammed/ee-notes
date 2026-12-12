# Analog electronics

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
Thevenin the divider: $V_{th}=V_{CC}R_2/(R_1+R_2)$, $R_{th}=R_1\parallel R_2$. KVL: $V_{th}=I_BR_{th}+V_{BE}+(\beta+1)I_BR_E$.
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

## Practice numericals

**1.** $V_{CC}=12$ V, $R_1=40$ k, $R_2=10$ k, $R_E=1$ k, $\beta=100$, $V_{BE}=0.7$. Find $I_C$.

:::answer
$V_{th}=2.4$ V, $R_{th}=8$ k. $I_C=100(1.7)/(8+101)$ mA $=1.56$ mA.
:::

**2.** Op-amp slew rate 0.5 V/µs, output peak 10 V. Full-power bandwidth?

:::answer
$0.5\times10^6/(2\pi\times10)=7.96$ kHz.
:::

**3.** $A=1000$, $\beta=0.099$. Find $A_f$.

:::answer
$1000/100=10$.
:::

## Rectifier efficiency

:::derive Full wave with diode resistance $r_f$
$I_{dc}=2I_m/\pi$, $I_{rms}=I_m/\sqrt2$, $P_{dc}=I_{dc}^2R_L$, $P_{ac}=I_{rms}^2(r_f+R_L)$.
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
$V_{in}=15\times\frac{50}{150}=5$ mV. $V_o=\sqrt{2\times8}=4$ V. Gain $=800$.
:::

<span class="tag">IES 2015 · style</span> A FET with $g_m=4$ mS and $r_d=30$ kΩ drives $R_D=10$ kΩ (source bypassed). Find the voltage gain.

:::answer
$A_v=-g_m(r_d\parallel R_D)=-4\times7.5=-30$.
:::

## Interview questions

**What is the Miller effect?**

:::answer
A capacitance $C$ between input and output of an inverting stage of gain $-A$ appears at the input as $C(1+A)$, cutting the bandwidth.
:::
