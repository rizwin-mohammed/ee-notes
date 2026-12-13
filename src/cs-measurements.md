# Measurements and instrumentation

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $A_m$, $A_t$ | measured and true values |
| FSD | full-scale deflection |
| GAC | guaranteed accuracy class (% of FSD) |
| $T_d$, $T_c$ | deflecting and controlling torques |
| $\sigma$ | standard deviation |

## The idea first

An instrument must disturb the quantity as little as possible and turn it into something readable. Three torques act on a pointer: deflecting, controlling and damping. Bridges avoid reading a deflection at all: they compare and wait for zero.

## Errors and statistics

Gross, systematic and random errors. **Accuracy** is closeness to truth; **precision** is repeatability.

$$\text{Limiting error: }\frac{\delta X}{X}=\pm\sum|n_i|\frac{\delta x_i}{x_i}\quad\text{for }X=\prod x_i^{n_i}$$

Standard deviation of a sum of independent errors adds in quadrature. Probable error $=0.6745\sigma$.

## Indicating instruments

Need deflecting, controlling and damping torques.

| Type | Torque / scale | Measures |
|---|---|---|
| PMMC | $T=BINA$, uniform | DC (average) |
| Moving iron | $\tfrac12I^2\,dL/d\theta$, non-uniform | AC and DC (rms) |
| Electrodynamometer | $I_1I_2\,dM/d\theta$ | wattmeter, transfer standard |
| Electrostatic | $\tfrac12V^2\,dC/d\theta$ | high voltage, no power on DC |
| Induction | AC only | energy meter |
| Rectifier | reads $1.11\times$ average | rms of sine only |

**Range extension:** shunt $R_{sh}=\dfrac{R_m}{m-1}$; multiplier $R_s=(m-1)R_m$. Voltmeter sensitivity $=1/I_{fsd}$ Ω/V.

## Power and energy

Wattmeter errors: pressure-coil inductance makes it read high on lagging loads, factor $\approx(1+\tan\phi\tan\beta)$; compensated connections handle coil power. **Low-pf wattmeter** adds a compensating coil and capacitor.

**Energy meter:** disc speed ∝ power when flux of pressure coil lags voltage by exactly 90° (lag adjustment). Brake magnet sets speed; **creeping** is stopped by two holes in the disc.

## Three-wattmeter method

Used for a **three-phase four-wire** system, or any unbalanced load where the neutral carries current.

{{fig:threewatt|Each current coil is in a line; each pressure coil goes from its line to a common point o.}}

- Each wattmeter reads (pressure-coil voltage) × (current-coil current) × cosine of the angle between them.
- With o on the **neutral**, each meter reads the true power of its own phase.
- Total $P=W_1+W_2+W_3$, balanced or not.

:::derive Why the sum is the total power, wherever o is (3-wire)
1. Instantaneous readings: $w_1=(v_a-v_o)i_a$, $w_2=(v_b-v_o)i_b$, $w_3=(v_c-v_o)i_c$
2. Add: $\sum w=v_ai_a+v_bi_b+v_ci_c-v_o(i_a+i_b+i_c)$
3. Three-wire system: $i_a+i_b+i_c=0$
4. The last term vanishes, whatever $v_o$ is
5. So $\sum w$ = instantaneous total power
6. Average over a cycle: $P=W_1+W_2+W_3$
7. Four-wire: the currents need not add to zero, so o **must** be the neutral
:::

**Blondel's theorem:** $N$ wires need $N-1$ wattmeters; with $N$ pressure coils to a floating common point, $N$ meters also work.

| System | Wattmeters |
|---|---|
| 3-phase, 4-wire, unbalanced | 3 |
| 3-phase, 3-wire | 2 |
| 3-phase, balanced, neutral available | 1, then × 3 |

**Example, balanced:** 400 V line, 10 A, pf 0.8. Each meter: $230.9\times10\times0.8=1847$ W. Total 5543 W.

**Example, unbalanced 4-wire:** 230 V per phase; 5 A at pf 1, 8 A at 0.8, 10 A at 0.6. Readings 1150, 1472, 1380 W. Total 4002 W.

### From three meters to two

Join o to line b. Meter 2 then has zero voltage and reads nothing, so it is removed.

$$W_1=V_{ab}I_a\cos(30^\circ+\phi),\qquad W_2=V_{cb}I_c\cos(30^\circ-\phi)$$

:::derive Power factor from two readings (balanced, lagging)
1. $W_1=V_LI_L\cos(30^\circ+\phi)$
2. $W_2=V_LI_L\cos(30^\circ-\phi)$
3. Sum: $W_1+W_2=\sqrt3V_LI_L\cos\phi=P$
4. Difference: $W_2-W_1=V_LI_L\sin\phi$
5. Reactive power: $Q=\sqrt3\,(W_2-W_1)$
6. $\tan\phi=Q/P=\sqrt3\dfrac{W_2-W_1}{W_2+W_1}$
:::

Here $W_2$ is the **larger** reading for a lagging load.

| pf | $\phi$ | Readings |
|---|---|---|
| 1 | 0° | equal |
| 0.866 | 30° | one is double the other |
| 0.5 | 60° | one is zero |
| below 0.5 | above 60° | one is negative: reverse its pressure coil and subtract |
| 0 | 90° | equal and opposite |

**Single-phase, without a wattmeter** (for comparison): three-voltmeter method uses a series resistor R, $P=(V_3^2-V_1^2-V_2^2)/2R$; three-ammeter method uses a parallel resistor, $P=R\,(I_3^2-I_1^2-I_2^2)/2$.

## Bridges

{{fig:bridge|AC bridge; D is the detector.}}

:::derive
1. No detector current, so $Z_1$ and $Z_3$ carry $I_1$
2. $Z_2$ and $Z_4$ carry $I_2$
3. Upper drops equal: $I_1Z_1=I_2Z_2$
4. Lower drops equal: $I_1Z_3=I_2Z_4$
5. Divide: $Z_1/Z_3=Z_2/Z_4$
:::

:::result Balance
$$Z_1Z_4=Z_2Z_3\quad(\text{magnitudes and angles both})$$
:::

| Bridge | Measures |
|---|---|
| Wheatstone | medium R |
| Kelvin double | low R |
| Loss of charge, megger | high R |
| Maxwell L–C | L of medium Q (1–10) |
| Hay | L of high Q (>10) |
| Anderson | L, accurate, wide range |
| Owen | L over wide range |
| Schering | C and tan δ, high voltage |
| De Sauty | C |
| Wien | frequency |

## CRO and digital instruments

Deflection $d=\dfrac{lLV_d}{2dV_a}$ (plate length $l$, separation $d$, screen distance $L$). **Lissajous:** $f_y/f_x=$ horizontal tangencies / vertical tangencies; phase $\sin\phi=Y_{intercept}/Y_{max}$. An $N$-digit DVM has resolution $10^{-N}$; a ½ digit can show only 0 or 1.

## Transducers

Strain gauge factor $G=\dfrac{\Delta R/R}{\epsilon}=1+2\nu+\dfrac{\Delta\rho/\rho}{\epsilon}$. LVDT: displacement. Thermocouple (Seebeck), RTD (linear, platinum), thermistor (sensitive, non-linear, negative coefficient). Piezoelectric: dynamic force only. Hall effect: flux and contactless current.

## Thermal instruments

| Type | Principle | Features |
|---|---|---|
| hot wire | heated wire sags | true RMS, sluggish, zero drift |
| thermocouple | heater plus junction driving a PMMC | true RMS up to radio frequencies, poor overload |

Scale is square law. They read the same on DC and AC of any waveform.

## Phantom loading

To test a high-current meter, the pressure coil is fed from rated voltage and the current coil from a separate low-voltage high-current source. The meter sees full "load" while the power drawn is only the losses.

## Potentiometers

{{fig:potentiometer|A null method: at balance no current is drawn from the unknown.}}

| Type | Use |
|---|---|
| DC (Crompton) | calibrate voltmeters, ammeters (with standard resistor), wattmeters; measure resistance |
| AC polar (Drysdale) | magnitude and phase, using a phase shifter |
| AC coordinate (Gall–Tinsley) | in-phase and quadrature components |

Standardise first against a standard cell; then $E_x=E_s\,l_x/l_s$.

## Time, frequency and phase measurement

| Quantity | Method |
|---|---|
| frequency (digital) | count input cycles during a fixed gate time; error ±1 count |
| period | count clock pulses during one input cycle; better at low frequency |
| phase | Lissajous pattern, or time between zero crossings $360\,\Delta t/T$ |

{{fig:dualslope|Dual-slope conversion: the result depends on a ratio of times.}}

## Key points

- PMMC: DC, average, uniform scale. Moving iron: AC and DC, rms, cramped scale. Dynamometer: transfer instrument, wattmeter. Induction: AC only, energy meter.
- Controlling torque by spring or gravity; damping by air, fluid or eddy current.
- Shunt $R_{sh}=R_m/(m-1)$; multiplier $R_s=(m-1)R_m$. Swamping resistor is manganin.
- Voltmeter sensitivity (Ω/V) $=1/I_{fsd}$.
- Bridges: Wheatstone (medium R), Kelvin (low), loss of charge and megger (high); Maxwell (L, medium Q), Hay (high Q), Anderson (L), Owen; Schering (C, loss angle); Wien (frequency).
- Lissajous $f_y/f_x$ = horizontal tangencies/vertical tangencies.
- LVDT: displacement; strain gauge factor $1+2\nu+$ piezoresistive term; thermocouple: active; RTD (Pt): positive coefficient; thermistor: negative.
- Energy meter creeping stopped by holes in the disc.

## Errors, meters and damping: exam details

**Combining limiting errors:** for $Y=X_1\pm X_2$ the **absolute** errors add; for $Y=X_1^aX_2^b/X_3^c$ the **percentage** errors add as $\lvert a\rvert\varepsilon_1+\lvert b\rvert\varepsilon_2+\lvert c\rvert\varepsilon_3$.

**Full-scale accuracy trap:** $\pm x\%$ of FSD means an error of $\pm x\times\text{FSD}/M$ per cent at reading $M$. At quarter scale it is 4 times $x$.

| Instrument | Scale | Damping |
|---|---|---|
| PMMC | uniform | eddy current |
| Moving iron | $\theta\propto I^2$ | air |
| Electrodynamometer | square law for V, I; uniform for power | air |
| Electrostatic | $\theta\propto V^2$ | air or fluid |
| Induction energy meter | counts energy | brake magnet (eddy) |

Shunts are made of **manganin** (near-zero temperature coefficient).

**Wattmeter pressure coil:** error angle $\tan\beta=\omega L_p/R_p$; reads **high** on lagging and **low** on leading loads.

**Energy meter creeping** comes from over-compensating friction; two diametrically opposite holes in the disc stop it.

## Bridge conditions and ranges

| Bridge | Detail |
|---|---|
| Wheatstone | about 1 Ω to 100 kΩ; balance: products of opposite arms equal |
| Kelvin double | below 1 Ω; removes lead and contact resistance |
| Megger | insulation resistance; hand or motor driven DC generator, 500–2500 V |
| Maxwell L–C | balance independent of frequency |
| Hay | series R–C arm; balance depends slightly on frequency |
| Anderson | good for low-Q coils; modified Maxwell with a fixed capacitor |
| Schering | loss angle $\tan\delta=\omega C_4R_4$ |
| Wien | $f=1/2\pi RC$ for equal arms; frequency sensitive |

## Instrument transformer errors

$n$ = turns ratio, $I_m$ magnetising and $I_c$ core-loss components, $\delta$ = angle of the secondary burden.

$$R\approx n+\frac{I_c\cos\delta+I_m\sin\delta}{I_s},\qquad\theta\approx\frac{180}{\pi}\cdot\frac{I_m\cos\delta-I_c\sin\delta}{nI_s}\ \text{degrees}$$

With an open secondary the **whole** primary MMF magnetises the core: very high peak voltage and overheating.

## Lissajous shapes, Q-meter and dual-slope DVM

| Equal frequencies and amplitudes, phase | Figure |
|---|---|
| $0^\circ$, $360^\circ$ | straight line, 1st and 3rd quadrants |
| $90^\circ$, $270^\circ$ | circle |
| $180^\circ$ | straight line, 2nd and 4th quadrants |
| other | tilted ellipse, $\sin\phi=y_1/y_2$ (axis crossing / maximum) |

**Q-meter:** series resonance. The coil's self-capacitance $C_d$ makes it read low: $Q_{true}=Q_{meas}(1+C_d/C)$.

**Dual-slope DVM:** integrating over a mains period rejects 50 Hz hum, and the result does not depend on the clock frequency or on R and C drift.

## Voltmeter sensitivity and loading <span class="tag">PSC / KSEB</span>

:::result
$$S=\frac1{I_{fs}}\ \ (\Omega/\mathrm V),\qquad R_v=S\times\text{range}$$
:::

A 50 µA movement gives 20 kΩ/V; on the 10 V range $R_v=200$ kΩ. Voltmeters in series carry the same current, so the one with the **smallest** $I_{fs}$ (highest Ω/V) limits the total: $V_{max}=I_{lim}(R_1+R_2)$.

:::derive Loading error
1. Source seen at the points: $V_{th}$, $R_{th}$
2. Reading $V_m=V_{th}\dfrac{R_v}{R_v+R_{th}}$
3. Error $=-\dfrac{R_{th}}{R_v+R_{th}}$
:::

Example: 100 V, 10 kΩ/V and 100 V, 20 kΩ/V in series: resistances 1 MΩ and 2 MΩ, current limit 50 µA, so at most 150 V.

## Wattmeter and energy meter theory <span class="tag">GATE</span> <span class="tag">IES</span> <span class="tag">PSC / KSEB</span>

:::derive Wattmeter error from pressure-coil inductance
1. Pressure-coil current lags $V$ by $\beta=\tan^{-1}(\omega L_p/R_p)$ and is smaller by $\cos\beta$
2. Reading $\propto VI\cos\beta\cos(\phi-\beta)$
3. True value $\propto VI\cos\phi$
4. Correction factor $=\dfrac{\cos\phi}{\cos\beta\cos(\phi-\beta)}\approx\dfrac1{1+\tan\phi\tan\beta}$
:::

Error $\approx+\tan\phi\tan\beta$: zero at unity pf, large at low pf.

**Connection error.** The coil loss that gets included is either $I^2R_{cc}$ (pressure coil on the supply side of the current coil: use when the load current is small) or $V^2/R_p$ (pressure coil on the load side: use when the current is large).

**Induction energy meter.**

:::derive Speed proportional to power
1. Series magnet flux $\Phi_c\propto I$, in phase with $I$
2. Shunt magnet flux $\Phi_p\propto V$, made to lag $V$ by $\Delta=90^\circ$ with copper shading bands
3. Driving torque $T_d\propto\Phi_p\Phi_c\sin(\Delta-\phi)$ (times frequency over disc impedance) $\propto VI\cos\phi$
4. Brake magnet: $T_b\propto\Phi_m^2N\,d$
5. $T_d=T_b$, so $N\propto VI\cos\phi$, and revolutions count energy
:::

| Adjustment | Cures |
|---|---|
| brake magnet position (radius $d$) | wrong speed at full load: farther from the centre gives more braking, slower disc |
| lag adjustment | error at low power factor |
| light-load (friction) compensation | slow running at small load |
| holes in the disc | creeping |
| overload compensation (magnetic shunt on brake) | self-braking by the current flux at heavy load |
| saturable shunt | voltage variation |

## Ohmmeters, high resistance and the CRO tube

| Ohmmeter | Meter | Zero ohms reads | Scale |
|---|---|---|---|
| series | in series with the unknown | full scale | reversed, crowded at high $R$ |
| shunt | across the unknown | zero | from left, for low $R$ |

Half-scale reading of a series ohmmeter occurs when the unknown equals the meter's internal resistance.

:::derive Loss of charge method
1. A charged capacitor $C$ discharges through the unknown $R$: $v=Ve^{-t/RC}$
2. Solve for $R$
:::

:::result
$$R=\frac{t}{C\ln(V/v)}=\frac{0.4343\,t}{C\log_{10}(V/v)}$$
:::

Three-terminal high resistances use a **guard** terminal so that surface leakage bypasses the meter. In the ammeter–voltmeter method put the voltmeter directly across $R$ when $R\ll R_v$ (error $\approx-R/R_v$), and before the ammeter when $R\gg R_a$ (error $+R_a/R$).

**Cathode-ray tube.** Electron gun, pre-accelerating and focusing anodes, deflection plates, post-acceleration (high-frequency tubes), phosphor screen.

:::result Electrostatic deflection
$$D=\frac{L\,l_d\,V_d}{2\,d\,V_a},\qquad\text{sensitivity }S=\frac D{V_d},\qquad\text{deflection factor }=\frac1S$$
$L$: plate centre to screen; $l_d$: plate length; $d$: plate spacing; $V_a$: accelerating voltage.
:::

**Rise time and bandwidth:** $t_r\times BW=0.35$. A measured rise time is $\sqrt{t_{signal}^2+t_{scope}^2}$.

## Scaling and proportionality

| Instrument | Deflection |
|---|---|
| PMMC | $\propto I$ (average) |
| moving iron | $\propto I^2\,dL/d\theta$ |
| electrodynamometer wattmeter | $\propto VI\cos\phi$ |
| voltmeter range $\times m$ | series resistance $(m-1)R_m$ |
| ammeter range $\times m$ | shunt $R_m/(m-1)$ |

## Practice numericals

**1.** A 1 mA, 100 Ω meter is to read 10 A and, separately, 100 V.

:::answer
Shunt $=100/9999=0.01$ Ω. Multiplier $=100/0.001-100=99.9$ kΩ.
:::

**2.** $P=I^2R$ with $I$ ±1% and $R$ ±2%. Limiting error?

:::answer
±4%.
:::

**3.** A 0–150 V meter of 1% full-scale accuracy reads 50 V. Possible error?

:::answer
±1.5 V, that is ±3% of reading.
:::

## Moving iron torque

:::derive Energy balance
1. Current $I$, small movement $d\theta$, inductance change $dL$
2. Electrical input $=I^2\,dL$
3. Rise in stored energy $=\tfrac12I^2\,dL$
4. Balance: $I^2dL=\tfrac12I^2dL+T_d\,d\theta$
5. So $T_d=\tfrac12I^2\,dL/d\theta$
:::

:::result
$$T_d=\frac12I^2\frac{dL}{d\theta},\qquad\theta=\frac{I^2}{2K}\frac{dL}{d\theta}$$
:::

It reads true rms on AC and DC; the scale is crowded at the low end.

## Reactive power with one wattmeter

Current coil in line a, pressure coil across b–c. The meter reads $V_{bc}I_a\cos(90^\circ-\phi)=\sqrt3V_{ph}I\sin\phi$, so $Q_{3\phi}=\sqrt3\times$ reading (balanced load).

## Past exam questions (worked)

<span class="tag">IES 2015</span> Voltage readings: 532, 548, 543, 535, 546, 531, 543, 536 V. Find the average deviation, standard deviation and probable error of one reading.

:::answer
Mean 539.25 V, average deviation 5.75 V, $s=6.54$ V, probable error $0.6745s=4.41$ V.
:::

<span class="tag">IES 2014 · style</span> A moving-iron ammeter has $L=10+3\theta-\theta^2/4$ µH and spring constant $25\times10^{-6}$ N·m/rad. Find the deflection at 5 A.

:::answer
$\tfrac12(25)(3-\theta/2)=25\theta$, so $\theta=1.2$ rad.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). A 100 µA, 1 kΩ movement is made into a 10 V voltmeter and a 10 mA ammeter. Resistances?

:::answer
Series $99$ kΩ; shunt $1000/99=10.1$ Ω.
:::

**B.** <span class="tag">PSC / KSEB</span> Practice. A counter reads with 1 s gate at 50 Hz. Worst error, and using period mode with a 1 MHz clock?

:::answer
±1 count in 50: 2%. Period mode: ±1 in 20 000: 0.005%.
:::

**C.** <span class="tag">ISRO</span> Practice. Slide-wire balances the 1.0186 V cell at 101.86 cm and an unknown at 76.0 cm.

:::answer
0.760 V.
:::

## Interview questions

**Why is a moving-coil meter useless on AC?**

:::answer
The torque reverses every half cycle and its average is zero.
:::

**Why is a null method more accurate than a deflection method?**

:::answer
It does not depend on the detector's calibration and draws no current at balance.
:::

**Why does a dual-slope DVM reject mains hum?**

:::answer
Integrating over a whole number of mains periods averages it to zero.
:::
