# Power electronics

## Devices

| Device | Control | Turn-off | Notes |
|---|---|---|---|
| Diode | none | current reversal | reverse recovery $Q_{rr}$ |
| SCR | current pulse on | only by current falling below holding value | highest ratings |
| GTO | gate on and off | negative gate pulse | large off pulse |
| TRIAC | both directions | natural | AC voltage control |
| BJT | base current | remove drive | second breakdown |
| MOSFET | gate voltage | remove gate | fastest, low power, positive temperature coefficient |
| IGBT | gate voltage | remove gate | MOSFET input, BJT conduction |

SCR: **latching current** (to stay on just after triggering) > **holding current** (to stay on). Unwanted turn-on by high $dv/dt$ (use snubber); damage by high $di/dt$ (use series inductor). Turn-off needs circuit turn-off time $t_c>t_q$.

**Series and parallel strings:** string efficiency $=\dfrac{\text{string rating}}{n\times\text{device rating}}$, derating $=1-\eta$.

## Controlled rectifiers

Average output, continuous current, source peak $V_m$ (phase) or $V_{ml}$ (line):

| Converter | $V_{dc}$ |
|---|---|
| 1-phase half wave, R load | $\dfrac{V_m}{2\pi}(1+\cos\alpha)$ |
| 1-phase full converter | $\dfrac{2V_m}{\pi}\cos\alpha$ |
| 1-phase semiconverter | $\dfrac{V_m}{\pi}(1+\cos\alpha)$ |
| 3-phase half wave | $\dfrac{3V_{ml}}{2\pi}\cos\alpha$ |
| 3-phase full converter | $\dfrac{3V_{ml}}{\pi}\cos\alpha$ |

:::derive Full converter
$$V_{dc}=\frac1\pi\int_\alpha^{\pi+\alpha}V_m\sin\theta\,d\theta=\frac{2V_m}{\pi}\cos\alpha$$
:::

**1-phase full converter, constant load current $I$:** fundamental rms $I_{s1}=2\sqrt2I/\pi=0.9I$, displacement factor $\cos\alpha$, current distortion factor $0.9$, pf $=0.9\cos\alpha$, THD $=48.4\%$.

**Overlap** due to source inductance $L_s$ lowers $V_{dc}$ by $4fL_sI$ in the 1-phase full converter and $6fL_sI$ in the 3-phase bridge.

## DC–DC choppers

{{fig:converters|The three basic converters.}}

:::derive Volt-second balance
In steady state the average inductor voltage is zero. Boost: $V_sDT+(V_s-V_o)(1-D)T=0$.
:::

| | $V_o/V_s$ | Inductor ripple $\Delta i$ | Critical L |
|---|---|---|---|
| Buck | $D$ | $\dfrac{V_sD(1-D)}{fL}$ | $\dfrac{(1-D)R}{2f}$ |
| Boost | $\dfrac1{1-D}$ | $\dfrac{V_sD}{fL}$ | $\dfrac{D(1-D)^2R}{2f}$ |
| Buck-boost | $\dfrac{-D}{1-D}$ | $\dfrac{V_sD}{fL}$ | $\dfrac{(1-D)^2R}{2f}$ |

Buck output ripple: $\Delta V_o=\dfrac{\Delta i}{8fC}$.

## Inverters

| Output | rms of fundamental |
|---|---|
| Half bridge square wave | $\sqrt2V_{dc}/\pi=0.45V_{dc}$ |
| Full bridge square wave | $2\sqrt2V_{dc}/\pi=0.9V_{dc}$ |
| Full bridge SPWM, $m_a\le1$ | $m_aV_{dc}/\sqrt2$ |
| 3-phase 180° mode, line | $\sqrt6V_{dc}/\pi=0.78V_{dc}$ |
| 3-phase SPWM, line | $0.612\,m_aV_{dc}$ |
| Space vector PWM, line (max) | $V_{dc}/\sqrt2$, 15.5% above SPWM |

Square wave harmonics are odd with amplitude $1/n$; THD 48.3%. Single pulse width $2d$ removes harmonic $n$ when $nd=\pi$. SPWM pushes harmonics near the multiples of the carrier frequency.

180° mode: three switches on; phase voltage is a six-step wave. 120° mode: two on.

## AC controllers, cycloconverters, drives

:::result 1-phase AC voltage controller, R load
$$V_o=V_s\sqrt{\frac1\pi\left(\pi-\alpha+\frac{\sin2\alpha}{2}\right)}$$
:::

With RL load, control exists only for $\alpha>\phi=\tan^{-1}\omega L/R$. A **cycloconverter** converts AC to lower-frequency AC directly (typically below $f/3$). DC drives: armature control by rectifier or chopper. AC drives: V/f, **vector control** (separate flux and torque currents), direct torque control.

## Practice numericals

**1.** 230 V, 50 Hz full converter, $\alpha=60^\circ$, constant current 10 A. Find $V_{dc}$, power and pf.

:::answer
$V_{dc}=2(325.3)(0.5)/\pi=103.5$ V, $P=1035$ W, pf $=0.45$ lag.
:::

**2.** Boost, 12 V to 48 V, 100 kHz, $R=50$ Ω. Find $D$ and critical L.

:::answer
$D=0.75$. $L=0.75(0.0625)(50)/(2\times10^5)=11.7$ µH.
:::

**3.** Three-phase full converter on 400 V line, $\alpha=30^\circ$. Find $V_{dc}$.

:::answer
$1.35\times400\times0.866=467.8$ V.
:::

## Interview questions

**Why does a semiconverter give better power factor than a full converter?**

:::answer
Freewheeling keeps the source current zero during part of the cycle and shifts its fundamental closer to the voltage (displacement angle $\alpha/2$).
:::
