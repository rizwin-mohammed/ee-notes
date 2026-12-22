# Power electronics

> See also the textbook-style page [Power electronics: devices and thyristors](el-power-devices.html) (losses, diode recovery, SCR ratings, protection, strings, firing circuits) and [controlled rectifiers](el-power-rectifiers.html) (all variants, overlap, dual converter), [DC choppers](el-power-choppers.html) and [inverters](el-power-inverters.html), with derivations and figures.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $\alpha$, $\beta_a=\pi-\alpha$, $\mu$ | firing, advance and overlap angles |
| $D$, $T$, $f$ | duty ratio, switching period and frequency |
| $V_m$, $V_{ml}$ | peak phase and peak line voltage |
| $I_L$, $I_H$ | latching and holding currents (context gives load current) |
| CCM, DCM | continuous and discontinuous conduction |

Ideal switches unless stated.

## The idea first

A switch that is fully on or fully off wastes almost nothing. Power electronics shapes voltage and current by choosing **when** switches conduct, then filters the result.

{{fig:scrvi|Thyristor V–I characteristic.}}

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
1. Output follows $V_m\sin\theta$ from $\alpha$ to $\pi+\alpha$
2. $V_{dc}=\dfrac1\pi\displaystyle\int_\alpha^{\pi+\alpha}V_m\sin\theta\,d\theta$
3. $=\dfrac{V_m}{\pi}[\cos\alpha-\cos(\pi+\alpha)]$
4. $=\dfrac{2V_m}{\pi}\cos\alpha$
:::

**1-phase full converter, constant load current $I$:** fundamental rms $I_{s1}=2\sqrt2I/\pi=0.9I$, displacement factor $\cos\alpha$, current distortion factor $0.9$, pf $=0.9\cos\alpha$, THD $=48.4\%$.

**Overlap** due to source inductance $L_s$ lowers $V_{dc}$ by $4fL_sI$ in the 1-phase full converter and $6fL_sI$ in the 3-phase bridge.

## DC–DC choppers

{{fig:converters|The three basic converters.}}

:::derive Volt-second balance
1. Steady state: average inductor voltage is zero
2. Boost, switch ON: $v_L=V_s$ for $DT$
3. Switch OFF: $v_L=V_s-V_o$ for $(1-D)T$
4. Sum: $V_sDT+(V_s-V_o)(1-D)T=0$
5. So $V_o=V_s/(1-D)$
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

:::derive
1. $V_{rms}^2=\dfrac1\pi\displaystyle\int_\alpha^{\pi}V_m^2\sin^2\theta\,d\theta$
2. Use $\sin^2\theta=(1-\cos2\theta)/2$
3. $=\dfrac{V_m^2}{2\pi}\left(\pi-\alpha+\dfrac{\sin2\alpha}{2}\right)$
4. Put $V_m=\sqrt2V_s$ and take the root
:::

:::result 1-phase AC voltage controller, R load
$$V_o=V_s\sqrt{\frac1\pi\left(\pi-\alpha+\frac{\sin2\alpha}{2}\right)}$$
:::

With RL load, control exists only for $\alpha>\phi=\tan^{-1}\omega L/R$. A **cycloconverter** converts AC to lower-frequency AC directly (typically below $f/3$). DC drives: armature control by rectifier or chopper. AC drives: V/f, **vector control** (separate flux and torque currents), direct torque control.

## Waveforms

{{fig:rectwave|Full converter output voltage.}}

{{fig:spwm|Sinusoidal PWM.}}

## Turn-off (commutation) classes

| Class | Name | How current is forced to zero |
|---|---|---|
| A | load | resonant load, under damped |
| B | resonant pulse | LC across the thyristor |
| C | complementary | firing a second load thyristor |
| D | auxiliary (impulse) | auxiliary thyristor switches a charged capacitor |
| E | external pulse | separate source |
| F | line | AC supply reverses |

## Cuk, resonant and current-source converters

**Cuk:** $V_o=-\dfrac{D}{1-D}V_s$, energy transferred by a capacitor, continuous input and output current. $V_{C1}=V_s/(1-D)$.

**Resonant and soft switching:** an LC tank makes voltage or current pass through zero, so switching at that instant (ZVS or ZCS) removes most switching loss and allows higher frequency, at the price of higher peak stress.

| | Voltage source inverter | Current source inverter |
|---|---|---|
| DC link | capacitor | large inductor |
| Output set | voltage square wave | current square wave |
| Switches | need antiparallel diodes | need reverse blocking |
| Short circuit | dangerous | inherently limited |

## Multiple-pulse PWM

With $N$ equal pulses per half cycle, $N=f_c/2f_o$. Harmonics move towards higher order and are easier to filter, but switching loss rises.

## Key points: devices

- SCR: latching current > holding current. Turn-on by gate, $dv/dt$, temperature, light, forward breakover.
- Snubber limits $dv/dt$; series inductor limits $di/dt$.
- MOSFET: voltage driven, fastest, majority carrier. IGBT: voltage driven, lower drop at high voltage. GTO: gate turn-off. TRIAC: bidirectional.
- Circuit turn-off time must exceed device turn-off time $t_q$.

## Key points: converters

| Rectifier | $V_{dc}$ |
|---|---|
| 1-φ half wave, R | $\frac{V_m}{2\pi}(1+\cos\alpha)$ |
| 1-φ full, continuous | $\frac{2V_m}{\pi}\cos\alpha$ |
| 1-φ semi | $\frac{V_m}{\pi}(1+\cos\alpha)$ |
| 3-φ half wave | $\frac{3\sqrt3V_m}{2\pi}\cos\alpha$ (α<30°) |
| 3-φ full | $\frac{3V_{mL}}{\pi}\cos\alpha$ |

- Full converter, level load: displacement factor $\cos\alpha$; 1-φ pf $0.9\cos\alpha$; 3-φ $0.955\cos\alpha$.
- Source inductance drop: 1-φ full $2\omega L_sI/\pi$; 3-φ full $3\omega L_sI/\pi$.
- Chopper: buck $D V$, boost $V/(1-D)$, buck-boost $DV/(1-D)$.
- Square-wave inverter: no triplens in 3-φ output. 180° mode: three devices conduct; 120° mode: two.
- PWM moves harmonics to high frequency. SPWM fundamental peak $=m V_{dc}/2$ per leg.

## Device ratings compared

| Device | Gate drive | Blocks | Switching frequency (typical) | Trait |
|---|---|---|---|---|
| SCR | current pulse | both polarities (common type) | below about 1 kHz | highest V and I; needs commutation |
| Power MOSFET | voltage | one polarity | above 100 kHz | $R_{DS(on)}$ has positive temperature coefficient: easy paralleling |
| IGBT | voltage | mainly one polarity | 5–50 kHz | MOS input with low BJT-like on-state drop |
| GTO, IGCT | current on and off | depends on type: many are asymmetric or reverse conducting | hundreds of Hz to low kHz | GTO turn-off gain only about 3–5 |

SCR latching current is about 2 to 3 times the holding current.

## Rectifiers: ripple frequency, inversion, overlap and power factor

| Converter | Ripple frequency | Power factor, level load current |
|---|---|---|
| 1-φ half wave | $f$ | — |
| 1-φ semiconverter | $2f$ | displacement factor $\cos(\alpha/2)$; total pf $\dfrac{\sqrt2(1+\cos\alpha)}{\sqrt{\pi(\pi-\alpha)}}$ |
| 1-φ full converter | $2f$ | $\dfrac{2\sqrt2}{\pi}\cos\alpha=0.9\cos\alpha$ |
| 3-φ half wave | $3f$ | — |
| 3-φ bridge | $6f$ | $\dfrac3\pi\cos\alpha=0.955\cos\alpha$ |

- **Inversion:** a full converter returns power to the source for $90^\circ<\alpha<180^\circ$, if the DC side has a source of reversed polarity.
- **Overlap drop:** 1-φ full converter $\Delta V=\dfrac{2\omega L_s}{\pi}I_d$; 3-φ bridge $\Delta V=\dfrac{3\omega L_s}{\pi}I_d$.
- Input pf = distortion factor ($I_{s1}/I_s$) × displacement factor ($\cos\phi_1$).
- 6-pulse bridge line current harmonics are $6k\pm1$ (5, 7, 11, 13), of size $I_1/n$.

:::derive Why the single-phase overlap drop is 2ωLₛI/π
1. During overlap all devices conduct and the output is zero
2. Source current must change from $-I_d$ to $+I_d$, a change of $2I_d$
3. Volt-seconds lost: $L_s\times2I_d$
4. This happens once per half cycle, $\pi/\omega$ seconds
5. Average drop $=2L_sI_d\,\omega/\pi$
:::

**Boost and buck-boost output ripple:** $\Delta V_C=\dfrac{DI_o}{f_sC}$.

## Three-phase inverter values and PWM

| Mode | Devices on | Line voltage rms | Fundamental line rms |
|---|---|---|---|
| 180° | 3 | $\sqrt{2/3}\,V_{dc}=0.816V_{dc}$ | $\dfrac{\sqrt6}{\pi}V_{dc}=0.78V_{dc}$ |
| 120° | 2 | $V_{dc}/\sqrt2=0.707V_{dc}$ | $\dfrac{3}{\sqrt2\pi}V_{dc}=0.675V_{dc}$ |

The 120° mode leaves a gap between the two switches of a leg, so there is no shoot-through risk. Full-bridge square wave: $V_{rms}=V_{dc}$.

**Single-pulse PWM**, pulse width $2d$:

$$V_{on}=\frac{4V_{dc}}{\sqrt2\,n\pi}\sin nd\quad(\text{magnitude, odd }n)$$

Harmonic $n$ vanishes when $nd=\pi$, that is $2d=360^\circ/n$. For the third, $2d=120^\circ$.

**Space vector PWM** uses 6 active and 2 zero vectors. Its largest linear fundamental is $V_{dc}/\sqrt2=0.707V_{dc}$ (line rms), against $0.612V_{dc}$ for sine PWM: $2/\sqrt3$, that is 15.5% more, with lower distortion.

## Two-transistor model and snubber design

:::derive Anode current
1. Treat the SCR as a pnp ($\alpha_1$) and an npn ($\alpha_2$) feeding each other
2. $I_A=\alpha_1I_A+I_{CBO1}+\alpha_2I_K+I_{CBO2}$
3. $I_K=I_A+I_G$
4. Solve for $I_A$
:::

:::result
$$I_A=\frac{\alpha_2I_G+I_{CBO1}+I_{CBO2}}{1-(\alpha_1+\alpha_2)}$$
Turn-on as $\alpha_1+\alpha_2\to1$; gate current raises $\alpha_2$.
:::

**$dv/dt$ turn-on:** the middle junction is a capacitor, so $i=C_j\,dv/dt$ acts like gate current. **Snubber:** $C_s$ across the device limits $dv/dt$; $R_s$ limits the discharge current when the SCR next turns on; a diode across $R_s$ gives a faster charging path.

:::derive Choosing the values (step voltage $V_s$, load resistance $R$)
1. At the instant of the step $C_s$ is uncharged: it behaves as a short, the diode bypasses $R_s$
2. $\dfrac{dv}{dt}\Big|_{max}=\dfrac{V_s}{\tau}=\dfrac{V_s}{RC_s}$, so $C_s=\dfrac{V_s}{R\,(dv/dt)}$
3. At turn-on $C_s$ discharges through $R_s$: peak $V_s/R_s$, added to the load current $V_s/R$
4. $R_s\ge V_s/(I_{pk}-V_s/R)$
:::

Example: 400 V, $R=10$ Ω, $dv/dt=200$ V/µs, $I_{pk}=100$ A: $C_s=0.2$ µF and $R_s=400/60=6.7$ Ω. Loss in $R_s=\tfrac12C_sV_s^2f$.

With series inductance $L$: $di/dt_{max}=V_s/L$.

**Switching loss** (linear change of $v$ and $i$ over $t_{sw}$, inductive load): $P=\tfrac12VI\,t_{sw}f$ per transition.

## Diode recovery and thyristor switching times <span class="tag">GATE</span> <span class="tag">IES</span>

A diode that has been conducting keeps passing **reverse** current for $t_{rr}$ while stored charge $Q_{rr}$ is removed.

:::derive Triangular recovery, fall of current at $di/dt$, recovery mostly in the first part
1. $I_{RM}\approx t_{rr}\,\dfrac{di}{dt}$
2. $Q_{rr}=\tfrac12I_{RM}t_{rr}$
3. Eliminate one of the two
:::

:::result
$$t_{rr}=\sqrt{\frac{2Q_{rr}}{di/dt}},\qquad I_{RM}=\sqrt{2Q_{rr}\,\frac{di}{dt}}$$
:::

Diode types: general purpose (slow, line frequency), fast recovery (choppers, inverters), Schottky (majority carriers, very small recovery, low drop, low voltage).

| Thyristor interval | What happens |
|---|---|
| delay time | anode current 0 to 10% |
| rise time | 10% to 90%; depends on the load |
| spread time | conduction spreads over the whole junction |
| reverse recovery $t_{rr}$ | charge leaves the outer junctions |
| gate recovery $t_{gr}$ | charge recombines at the middle junction |
| device turn-off time $t_q=t_{rr}+t_{gr}$ | far longer than turn-on |

The **circuit** turn-off time $t_c$ (time the device is reverse biased) must exceed $t_q$. Converter-grade SCRs: $t_q$ about 50–100 µs; inverter-grade: a few to 50 µs.

**Minimum gate pulse width:** the gate must stay until the anode current reaches the latching current $I_L$. Pure L load: $t=LI_L/V$. RL load: $t=-\tau\ln(1-I_LR/V)$. Example: 100 V, $L=0.1$ H, $I_L=100$ mA gives 100 µs.

**Surge and $I^2t$ ratings.** For the same heating, $I_{1/n}^2\dfrac{T}{2n}=I_1^2\dfrac T2$, so a surge lasting $1/n$ of a half cycle may be $\sqrt n$ times the one-half-cycle value $I_1$. The fuse $I^2t$ must be below the device $I^2t=I_1^2T/4$ (peak half-sine $I_1$).

**Heat sink.** Thermal resistances add: $P=\dfrac{T_j-T_A}{\theta_{jc}+\theta_{cs}+\theta_{sa}}$. Better cooling or lower ambient raises the current rating.

## Firing circuits, GTO, TRIAC and DIAC <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

| Firing circuit | Range of $\alpha$ | Note |
|---|---|---|
| resistance | 0 to $90^\circ$ | gate voltage in phase with supply, so it cannot fire after the peak |
| RC | 0 to nearly $180^\circ$ | capacitor voltage lags |
| UJT relaxation oscillator | wide, stable | sharp pulses, synchronised by the supply |
| pulse transformer or optocoupler | | isolate the control circuit from power |

:::derive UJT oscillator frequency
1. The capacitor charges through $R$ towards $V_{BB}$
2. It fires when $v_C=V_P=\eta V_{BB}+V_D\approx\eta V_{BB}$
3. $\eta V_{BB}=V_{BB}(1-e^{-T/RC})$
:::

:::result
$$T=RC\ln\frac1{1-\eta},\qquad f=\frac1T$$
$\eta$ is the intrinsic stand-off ratio.
:::

- **GTO:** turned off by a large negative gate current (turn-off gain about 3 to 5).
- **TRIAC:** bidirectional, gate triggered by either polarity; most sensitive in the first quadrant ($MT_2$ and gate positive). Poor for strongly inductive loads and high frequency because of its low $dv/dt$ capability.
- **DIAC:** no gate; breaks over in either direction near 30 V; used to trigger TRIACs.

## Dual converters and quadrants <span class="tag">GATE</span>

| Quadrant | $V$, $I$ | DC machine |
|---|---|---|
| I | +, + | forward motoring |
| II | +, − | forward braking |
| III | −, − | reverse motoring |
| IV | −, + | reverse braking |

A full converter gives $\pm V$ with current one way (two quadrants); a semiconverter only one quadrant. A **dual converter** is two full converters back to back, giving all four, with $\alpha_1+\alpha_2=180^\circ$ so that their average voltages are equal.

| | Non-circulating current | Circulating current |
|---|---|---|
| operation | one converter at a time | both together |
| reactor between them | none | needed |
| changeover | dead time, slower | immediate and smooth |
| losses, rating | lower | higher |

| Chopper class | Quadrants |
|---|---|
| A | I |
| B | II (regeneration) |
| C | I and II |
| D | I and IV |
| E | all four |

**Chopper-controlled rotor resistance:** a diode bridge on the rotor, a smoothing reactor, and a chopper across resistance $R$ give $R_{eff}=R(1-D)$.

## Isolated DC–DC converters <span class="tag">IES</span>

$n=N_2/N_1$, continuous conduction, ideal.

| Converter | $V_o$ | Note |
|---|---|---|
| flyback | $nV_s\dfrac{D}{1-D}$ | transformer stores the energy; low power |
| forward | $nV_sD$ | needs core reset winding; $D<0.5$ with equal reset turns |
| push-pull (centre-tapped output) | $2nV_sD$ | $D<0.5$ per switch |
| half bridge | $nV_sD$ | switches see $V_s$ |
| full bridge | $2nV_sD$ | highest power |

**Critical capacitance** (boundary at which the capacitor voltage just reaches zero) in a buck converter: $C_c=\dfrac{1-D}{16Lf^2}$; critical inductance $L_c=\dfrac{(1-D)R}{2f}$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| switching frequency doubled | ripple of L and C halved, switching loss doubled |
| $D$ up (boost) | $V_o=V_s/(1-D)$ rises |
| SPWM $m_a$ from 0 to 1 | fundamental linear, $m_aV_{dc}$ (full bridge peak) |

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

## Series and parallel thyristor strings

:::derive
1. Off state: least-leakage device takes the most voltage $V_D$
2. Other $n-1$ resistors carry $\Delta I_b$ more
3. $V_s=nV_D-(n-1)R\,\Delta I_b$, which gives $R$
4. Turn off: least stored charge recovers first
5. It takes extra voltage shared through $C$
6. $V_D=\dfrac1n\left(V_s+\dfrac{(n-1)\Delta Q}{C}\right)$, which gives $C$
:::

:::result String efficiency and equalising network
$$\eta=\frac{\text{string rating}}{n\times\text{device rating}},\quad R=\frac{nV_D-V_s}{(n-1)\,\Delta I_b},\quad C=\frac{(n-1)\,\Delta Q_{max}}{nV_D-V_s}$$
:::

$R$ gives static (off-state) voltage sharing; $C$ (with a small series resistor) gives dynamic sharing during turn-off.

## Charging a battery through a rectifier

:::derive Average current, half wave through R
1. Device conducts only while $v>E$
2. Starts at $\theta_1=\sin^{-1}(E/V_m)$
3. Stops at $\pi-\theta_1$
4. Average $(v-E)/R$ over a full period
:::

:::result
$$I_{av}=\frac{2V_m\cos\theta_1-E(\pi-2\theta_1)}{2\pi R}$$
:::

With a **series inductor** instead of R (bridge rectifier), $L\,di/dt=v-E$ gives, from $\omega t=\theta_1$,
$$i=\frac{V_m(\cos\theta_1-\cos\omega t)-E(\omega t-\theta_1)}{\omega L}$$
The peak is at $\omega t=\pi-\theta_1$, and the pulse ends where $i$ returns to zero.

## Freewheeling diode: effects

Load voltage cannot go negative, so average output rises; load current is smoother and less likely to be discontinuous; source current flows for less time, so input pf improves and reactive demand falls. Inversion is then impossible.

## Voltage-commutated chopper

:::derive
1. Capacitor charged to $V_s$ is switched across the SCR
2. It discharges at constant load current $I_0$
3. SCR stays reverse biased until $v_C=0$
4. So $t_c=CV_s/I_0$
5. Next turn on: capacitor reverses through $L$ in $\pi\sqrt{LC}$
6. Output = sum of these intervals $\times f$
:::

:::result
$$t_c=\frac{CV_s}{I_0},\qquad t_{on,min}=\pi\sqrt{LC},\qquad V_{o,min}=V_sf\,(t_{on,min}+2t_c)$$
:::

The $2t_c$ term is there because the output ramps from $2V_s$ to zero while the capacitor recharges.

## Harmonics of shaped inverter outputs

- Quasi-square (pulse width $\delta$): $b_n=\dfrac{4V}{n\pi}\sin\dfrac{n\pi}{2}\sin\dfrac{n\delta}{2}$. $\delta=120^\circ$ removes triplens.
- Bipolar PWM with quarter-wave symmetry and notches at $\alpha_1,\alpha_2,\alpha_3$ (**selective harmonic elimination**: set $b_1$ to the wanted value and $b_3=b_5=0$):

$$b_n=\frac{4V}{n\pi}\left(1-2\cos n\alpha_1+2\cos n\alpha_2-2\cos n\alpha_3\right)$$

## Past exam questions (worked)

<span class="tag">IES 2013</span> An 11 kV, 4 kA string uses 1.7 kV, 1 kA thyristors with 90% string efficiency. $\Delta I_b=15$ mA, $\Delta Q=24$ µC. Find the numbers, R and C.

:::answer
Series $11/(1.7\times0.9)=7.2\to8$; parallel $4/0.9=4.4\to5$. $R=(13600-11000)/(7\times0.015)=24.8$ kΩ. $C=7\times24/2600=0.065$ µF.
:::

<span class="tag">IES 2014</span> A 500 V battery feeds 5 kW into a 440 V, 50 Hz three-phase supply through a line-commutated converter; choke resistance 12.4 Ω. Find α, input pf, fundamental current and efficiency.

:::answer
$(500-12.4I)I=5000$ gives $I=18.36$ A, $V_d=272.4$ V. $\cos\alpha=-272.4/(1.35\times440)$, $\alpha=117.3^\circ$. pf $=0.955\lvert\cos\alpha\rvert=0.44$. $I_1=0.78I=14.3$ A. Efficiency $=5000/(500I)=54.5\%$. The largest usable α is $180^\circ-(\mu+\gamma)$.
:::

<span class="tag">IES 2014</span> A 120 V AC regulator feeds 15 Ω. Find α for 500 W, then source current, pf and THD.

:::answer
$V_o=\sqrt{500\times15}=86.6$ V. Solving $V_o=V\sqrt{(\pi-\alpha+\sin2\alpha/2)/\pi}$: $\alpha=88.1^\circ$. $I=5.77$ A, pf $=0.72$, fundamental 73.2 V, THD $=63\%$.
:::

<span class="tag">IES 2015</span> A 220 V, 50 Hz AC regulator with 100 Ω heater at α = 90°. Find current, power and pf.

:::answer
$V_o=220/\sqrt2=155.6$ V, $I=1.556$ A, $P=242$ W, pf $=0.707$.
:::

<span class="tag">IES 2014</span> Voltage-commutated chopper: 250 V, 20 A, 250 Hz, L = 1.25 mH, C = 8 µF. Find the minimum average output and circuit turn-off time.

:::answer
$t_c=8\times250/20=100$ µs; $t_{on,min}=314$ µs. $V_{o,min}=250\times250\times514\times10^{-6}=32.1$ V.
:::

<span class="tag">IES 2015</span> A first-quadrant chopper: 110 V, 500 Hz, load 10 Ω + 15 mH. Take duty 0.5 and find current limits.

:::answer
$\tau=1.5$ ms, $T=2$ ms. $I_{max}=11\dfrac{1-e^{-1/1.5}}{1-e^{-2/1.5}}=7.27$ A, $I_{min}=I_{max}e^{-1/1.5}=3.73$ A. Ripple 3.54 A, average 5.5 A.
:::

<span class="tag">IES 2015</span> A single-phase full converter on 220 V, 50 Hz at α = 90° feeds a motor with back EMF 180 V through 50 mH. Neglect resistance. Find the peak current.

:::answer
Current starts at 90° and peaks where $v=E$, at $180^\circ-35.3^\circ=144.7^\circ$. $i=\dfrac{311(0-\cos144.7^\circ)-180(0.954)}{15.71}=5.2$ A.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). Cuk converter, $V_s=12$ V, $D=0.6$. $V_o$ and capacitor voltage.

:::answer
$-18$ V; 30 V.
:::

**B.** <span class="tag">GATE</span> Practice. Boost, $V_s=24$ V, $V_o=60$ V. $D$.

:::answer
0.6.
:::

## Interview questions

**Why does a semiconverter give better power factor than a full converter?**

:::answer
Freewheeling keeps the source current zero during part of the cycle and shifts its fundamental closer to the voltage (displacement angle $\alpha/2$).
:::

**Why is a snubber needed?**

:::answer
It limits $dv/dt$ that could turn a thyristor on by capacitive current.
:::

**Why does a thyristor need line or forced commutation?**

:::answer
The gate loses control after turn-on; only reducing current below holding turns it off.
:::
