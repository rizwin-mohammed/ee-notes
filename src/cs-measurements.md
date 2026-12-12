# Measurements and instrumentation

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

## Bridges

{{fig:bridge|AC bridge; D is the detector.}}

:::derive
No detector current means $Z_1$ and $Z_3$ carry the same current $I_1$, $Z_2$ and $Z_4$ the same $I_2$, and both detector ends are at equal potential: $I_1Z_1=I_2Z_2$ and $I_1Z_3=I_2Z_4$. Divide one by the other.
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

## Key points

- PMMC: DC, average, uniform scale. Moving iron: AC and DC, rms, cramped scale. Dynamometer: transfer instrument, wattmeter. Induction: AC only, energy meter.
- Controlling torque by spring or gravity; damping by air, fluid or eddy current.
- Shunt $R_{sh}=R_m/(m-1)$; multiplier $R_s=(m-1)R_m$. Swamping resistor is manganin.
- Voltmeter sensitivity (Ω/V) $=1/I_{fsd}$.
- Bridges: Wheatstone (medium R), Kelvin (low), loss of charge and megger (high); Maxwell (L, medium Q), Hay (high Q), Anderson (L), Owen; Schering (C, loss angle); Wien (frequency).
- Lissajous $f_y/f_x$ = horizontal tangencies/vertical tangencies.
- LVDT: displacement; strain gauge factor $1+2\nu+$ piezoresistive term; thermocouple: active; RTD (Pt): positive coefficient; thermistor: negative.
- Energy meter creeping stopped by holes in the disc.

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
For a current $I$, a small movement $d\theta$ changes inductance by $dL$. Electrical input $I^2dL$ = increase in stored energy $\tfrac12I^2dL$ + work $T_d\,d\theta$.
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

## Interview questions

**Why is a moving-coil meter useless on AC?**

:::answer
The torque reverses every half cycle and its average is zero.
:::
