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

:::answer
**Reference equations:** per-phase voltage $V_{ph}=\dfrac{V_L}{\sqrt3}$ (balanced star); a wattmeter in a phase reads $W=V_{ph}I\cos\phi$; total power is the sum of the readings, equal to $\sqrt3V_LI\cos\phi$ for a balanced load.

**Balanced.** Data: $V_L=400$ V, $I=10$ A, pf $0.8$.

1. $V_{ph}=\dfrac{400}{\sqrt3}=230.9$ V.
2. Each meter reads $230.9\times10\times0.8=\mathbf{1847}$ W.
3. Total $=3\times1847=\mathbf{5543}$ W.
4. Check: $\sqrt3\times400\times10\times0.8=5543$ W ✓.

**Unbalanced 4-wire.** Data: $230$ V per phase; $5$ A at pf $1$, $8$ A at $0.8$, $10$ A at $0.6$.

1. Phase R: $230\times5\times1=\mathbf{1150}$ W.
2. Phase Y: $230\times8\times0.8=\mathbf{1472}$ W.
3. Phase B: $230\times10\times0.6=\mathbf{1380}$ W.
4. Total $=1150+1472+1380=\mathbf{4002}$ W.
5. Check: with a neutral wire each phase is independent, so the three readings are simply added; no formula with $\sqrt3$ applies to an unbalanced load ✓.
:::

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

:::answer
**Reference equations:** a voltmeter's resistance $R_V=S\times V_{range}$, where $S$ is the sensitivity in Ω/V; full-scale current $I_{fs}=\dfrac1S$. Meters in series carry the same current, so the string may carry at most the **smallest** full-scale current; the maximum total voltage is $I_{min}\sum R_V$.

Data: meter A: 100 V range, $S=10$ kΩ/V; meter B: 100 V range, $S=20$ kΩ/V.

1. $R_A=10\,000\times100=\mathbf{1}$ MΩ, $I_A=\dfrac1{10\,000}=100\ \mu$A.
2. $R_B=20\,000\times100=\mathbf2$ MΩ, $I_B=\dfrac1{20\,000}=50\ \mu$A.
3. The series current limit is the smaller one: $\mathbf{50}\ \mu$A.
4. Maximum voltage $=50\times10^{-6}\times(1+2)\times10^6=\mathbf{150}$ V.
5. Check: meter A then reads $50\times10^{-6}\times10^6=50$ V (half scale) and meter B reads $100$ V (full scale): $50+100=150$ V ✓.
:::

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
**Reference equations** (meter with full-scale current $I_m$ and resistance $R_m$):
$$\text{Ammeter shunt: }R_{sh}=\frac{I_mR_m}{I-I_m},\qquad\text{Voltmeter multiplier: }R_s=\frac{V}{I_m}-R_m$$
**Why.** The shunt carries the excess current $I-I_m$ at the same voltage $I_mR_m$ as the meter. The multiplier drops the excess voltage $V-I_mR_m$ at the current $I_m$.

**Ammeter (10 A).**

1. $I_mR_m=0.001\times100=0.1$ V across the meter.
2. $I_{sh}=10-0.001=9.999$ A.
3. $R_{sh}=\dfrac{0.1}{9.999}=$ **0.01 Ω** (≈ 100/9999).

**Voltmeter (100 V).**

4. $R_s=\dfrac{100}{0.001}-100=100\,000-100=$ **99.9 kΩ**.
:::

**2.** $P=I^2R$ with $I$ ±1% and $R$ ±2%. Limiting error?

:::answer
**Reference rule** (limiting error of a product $y=x_1^{a}x_2^{b}$): the percentage errors add, each multiplied by its power:
$$\frac{\delta y}{y}=\left\lvert a\right\rvert\frac{\delta x_1}{x_1}+\left\lvert b\right\rvert\frac{\delta x_2}{x_2}$$
**Why.** Take logs: $\ln P=2\ln I+\ln R$; differentiate, $\dfrac{dP}P=2\dfrac{dI}I+\dfrac{dR}R$, and in the worst case all the errors add in the same direction.

1. $\dfrac{\delta P}P=2\times1\%+1\times2\%=$ **±4 %**.
:::

**3.** A 0–150 V meter of 1% full-scale accuracy reads 50 V. Possible error?

:::answer
**Reference equation** (a full-scale accuracy class gives a fixed absolute error):
$$\delta=\pm\frac{\text{class}}{100}\times\text{full scale}$$
1. $\delta=\pm0.01\times150=\pm1.5$ V at every point of the scale.
2. At a reading of 50 V: $\dfrac{1.5}{50}\times100=$ **±3 %** of the reading.
3. Lesson: use the upper part of the scale; at 150 V the same error is only 1 %.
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
**Reference equations** (readings $x_i$, $n$ of them):
$$\bar x=\frac{\sum x_i}n,\quad d_i=x_i-\bar x,\quad\text{AD}=\frac{\sum\lvert d_i\rvert}{n},\quad s=\sqrt{\frac{\sum d_i^2}{n-1}},\quad\text{PE}=0.6745\,s$$
(PE: probable error, the deviation that is exceeded by half of the readings.)

1. $\sum x_i=4314$, $n=8$, so $\bar x=$ **539.25 V**.
2. Deviations: −7.25, +8.75, +3.75, −4.25, +6.75, −8.25, +3.75, −3.25.
3. $\sum\lvert d_i\rvert=46$, so AD $=\dfrac{46}{8}=$ **5.75 V**.
4. Squares: 52.56, 76.56, 14.06, 18.06, 45.56, 68.06, 14.06, 10.56; sum $=299.5$.
5. $s=\sqrt{299.5/7}=\sqrt{42.79}=$ **6.54 V**.
6. PE $=0.6745\times6.54=$ **4.41 V**.
:::

<span class="tag">IES 2014 · style</span> A moving-iron ammeter has $L=10+3\theta-\theta^2/4$ µH and spring constant $25\times10^{-6}$ N·m/rad. Find the deflection at 5 A.

:::answer
**Reference equations** (moving-iron instrument, energy method):
$$T_d=\frac12I^2\frac{dL}{d\theta},\qquad T_c=K\theta,\qquad\text{at rest }T_d=T_c$$
**Why.** The magnetic energy is $\tfrac12LI^2$. A small rotation $d\theta$ at constant current gives a mechanical work $T_d\,d\theta=\tfrac12I^2dL$.

1. $\dfrac{dL}{d\theta}=\left(3-\dfrac\theta2\right)\mu$H/rad $=(3-0.5\theta)\times10^{-6}$ H/rad.
2. $T_d=\dfrac12\times5^2\times(3-0.5\theta)\times10^{-6}=\dfrac{25}2(3-0.5\theta)\times10^{-6}$.
3. $T_c=25\times10^{-6}\theta$.
4. Equate: $\tfrac12(3-0.5\theta)=\theta\Rightarrow1.5-0.25\theta=\theta\Rightarrow\theta=\dfrac{1.5}{1.25}=$ **1.2 rad** ($68.8^\circ$).
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). A 100 µA, 1 kΩ movement is made into a 10 V voltmeter and a 10 mA ammeter. Resistances?

:::answer
**Reference equations** (same as question 1):
$$R_s=\frac{V}{I_m}-R_m,\qquad R_{sh}=\frac{I_mR_m}{I-I_m}$$
**Voltmeter, 10 V.**

1. $R_s=\dfrac{10}{100\times10^{-6}}-1000=100\,000-1000=$ **99 kΩ**.

**Ammeter, 10 mA.**

2. $V_m=100\times10^{-6}\times1000=0.1$ V.
3. $I_{sh}=10-0.1=9.9$ mA.
4. $R_{sh}=\dfrac{0.1}{9.9\times10^{-3}}=\dfrac{1000}{99}=$ **10.1 Ω**.
:::

**B.** <span class="tag">PSC / KSEB</span> Practice. A counter reads with 1 s gate at 50 Hz. Worst error, and using period mode with a 1 MHz clock?

:::answer
**Reference equations** (digital counter, the count is an integer, so the end error is ±1 count):
$$\text{Frequency mode: }N=f\,T_{gate},\qquad\text{Period mode: }N=\frac{T_x}{T_{clk}}$$
$$\text{relative error}=\frac{\pm1}{N}$$
1. **Frequency mode:** $N=50\times1=50$ counts, so error $=\dfrac1{50}=$ **±2 %**.
2. **Period mode:** $T_x=\dfrac1{50}=20$ ms, clock $T_{clk}=1\ \mu$s, so $N=\dfrac{20\times10^{-3}}{10^{-6}}=20\,000$.
3. Error $=\dfrac1{20\,000}=$ **±0.005 %**.
4. Rule: use period mode for low frequencies and frequency mode for high ones.
:::

**C.** <span class="tag">ISRO</span> Practice. Slide-wire balances the 1.0186 V cell at 101.86 cm and an unknown at 76.0 cm.

:::answer
**Reference equation** (potentiometer: the voltage across a slide wire is proportional to its length, so $E\propto l$, as no current flows from the cells at balance):
$$\frac{E_x}{E_s}=\frac{l_x}{l_s}$$
1. $E_x=1.0186\times\dfrac{76.0}{101.86}=1.0186\times0.74612=$ **0.760 V**.
2. Because balance means zero current from the source, the result does not depend on its internal resistance.
:::

## Interview questions

**Why is a moving-coil meter useless on AC?**

:::answer
**Reasoning with the torque.** In a moving-coil meter $T_d=BNAI$: it is proportional to the **instantaneous** current.

1. On AC, $i=I_m\sin\omega t$, so the torque reverses every half cycle.
2. The moving system is too slow to follow at 50 Hz, so it responds to the average torque, $\dfrac1T\int_0^Tk\,i\,dt=0$ for a sine wave.
3. The pointer just trembles about zero. A rectifier (for average-responding AC meters) or a dynamometer or moving-iron type (torque $\propto i^2$, which never reverses) is used for AC.
:::

**Why is a null method more accurate than a deflection method?**

:::answer
**Reasoning.**

1. A deflection method reads the value from the pointer position, so the result depends on the calibration of the whole scale, spring, friction and on the meter drawing current (which disturbs the circuit: a loading error).
2. In a null method (bridge, potentiometer), the unknown is compared with a known standard and the detector is only used to show **zero**. At balance, no current flows through the detector, so there is no loading.
3. Accuracy depends only on the standards (resistors, standard cell) and the sensitivity of the detector, not on its calibration.
:::

**Why does a dual-slope DVM reject mains hum?**

:::answer
**Reasoning.** A dual-slope converter integrates the input for a fixed time $T_1$, then discharges at a fixed reference rate.

1. Integration of a sinusoidal interference of frequency $f_n$ over a time $T_1$ gives $\int_0^{T_1}A\sin(2\pi f_nt)dt=0$ when $T_1$ is a whole number of periods.
2. Choose $T_1=\dfrac{k}{f_{mains}}$ ($k$ an integer: 100 ms for 50 Hz).
3. So the mains hum (and its harmonics) integrates to zero: the series-mode rejection is very high (60 dB or more) at the mains frequency. The result is a slower conversion.
:::
