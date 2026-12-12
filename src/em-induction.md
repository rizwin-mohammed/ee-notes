# Induction machines

## Rotating field and slip

Three windings spaced 120° with currents 120° apart give

:::result
$$F(\theta,t)=\tfrac32F_m\cos(\omega t-\theta),\qquad N_s=\frac{120f}{P},\qquad s=\frac{N_s-N}{N_s}$$
:::

Rotor frequency $=sf$, rotor emf $=sE_2$, rotor reactance $=sX_2$. Space harmonics: $5$th rotates backwards at $N_s/5$, $7$th forwards at $N_s/7$ (cause of **crawling**). Slot locking is **cogging**; skewed bars reduce both.

## Equivalent circuit and power flow

{{fig:imeq|Core-loss resistance omitted.}}

:::derive Splitting the rotor resistance
Rotor current $I_2=sE_2/(R_2+jsX_2)=E_2/(R_2/s+jX_2)$. And $\dfrac{R_2}{s}=R_2+R_2\dfrac{1-s}{s}$: copper loss plus mechanical power.
:::

:::result
$$P_{gap}:P_{cu,rotor}:P_{mech}=1:s:(1-s),\qquad T=\frac{P_{gap}}{\omega_s}$$
:::

Rotor efficiency is $1-s$ (neglecting friction); overall efficiency is always lower.

## Torque–slip

:::derive Derivation
Thevenin the stator side ($V_{th},R_{th},X_{th}$):
$$T=\frac{3}{\omega_s}\cdot\frac{V_{th}^2\,R_2/s}{(R_{th}+R_2/s)^2+(X_{th}+X_2)^2}$$
Set $dT/ds=0$.
:::

:::result
$$s_{mT}=\frac{R_2}{\sqrt{R_{th}^2+(X_{th}+X_2)^2}},\qquad T_{max}=\frac{3}{2\omega_s}\cdot\frac{V_{th}^2}{R_{th}+\sqrt{R_{th}^2+(X_{th}+X_2)^2}}$$
Neglecting stator impedance: $\dfrac{T}{T_{max}}=\dfrac{2}{s/s_m+s_m/s}$, $s_m=R_2/X_2$.
:::

{{fig:tslip|Stable operation is between no load and maximum torque.}}

- $T_{max}$ does not depend on $R_2$; the slip at which it occurs does.
- $T\propto V^2$.
- Maximum starting torque when $R_2=X_2$ (stator neglected).

## Tests

**No-load** gives core plus friction loss and magnetising reactance. **Blocked rotor** (reduced voltage) gives $R_1+R_2'$ and $X_1+X_2'$. The **circle diagram** is built from the two.

## Starting

$$\frac{T_{st}}{T_{fl}}=\left(\frac{I_{st}}{I_{fl}}\right)^2s_{fl}$$

| Method | Line current | Torque |
|---|---|---|
| Direct on line | $I_{sc}$ | $T_{sc}$ |
| Star–delta | $1/3$ | $1/3$ |
| Autotransformer, tap $x$ | $x^2$ | $x^2$ |
| Stator resistance, voltage $x$ | $x$ | $x^2$ |
| Rotor resistance (slip ring) | reduced | **increased** |

## Speed control and braking

$V/f$ control (constant flux, constant torque below base), field weakening above base, pole changing, rotor resistance, slip-power recovery (Kramer, Scherbius). Plugging reverses two phases: slip becomes $2-s$. **Induction generator:** $s<0$; needs reactive power from the grid or capacitors.

## Single-phase motors

A pulsating field equals two fields rotating oppositely (**double revolving field theory**), so starting torque is zero. Backward slip is $2-s$. Starting methods: split phase, capacitor start, capacitor run, shaded pole.

## Practice numericals

**1.** 4-pole 50 Hz motor runs at 1440 rpm with 10 kW air-gap power. Find slip, rotor copper loss and torque.

:::answer
$s=0.04$, loss $=400$ W, $T=10000/157.08=63.7$ N·m.
:::

**2.** $s_m=0.2$, $T_{max}=2\,T_{fl}$. Find full-load slip.

:::answer
$0.5=2/(s/0.2+0.2/s)$. With $u=s/0.2$: $u^2-4u+1=0$, $u=0.268$, $s=5.4\%$.
:::

**3.** DOL starting current is 6 times full load, $s_{fl}=4\%$. Find star–delta starting torque.

:::answer
DOL: $36\times0.04=1.44\,T_{fl}$. Star–delta: $0.48\,T_{fl}$.
:::

## Rotor-fed induction motor

Supply the rotor and short the stator. The rotor field turns at $N_s$ relative to the rotor, so the rotor turns **opposite** to its own field, at $N$. In space the field then moves at $N_s-N=sN_s$, opposite to the rotor's rotation. Stator currents have frequency $sf$, and both fields are still stationary relative to each other.

## Rotor current locus

:::derive Circle for the rotor current
$I_2=\dfrac{E_2}{\sqrt{(R_2/s)^2+x_2^2}}$ and $\sin\theta_2=\dfrac{x_2}{\sqrt{(R_2/s)^2+x_2^2}}$. Therefore $I_2=\dfrac{E_2}{x_2}\sin\theta_2$.
:::

:::result
The tip of $\bar I_2$ moves on a circle of diameter $E_2/x_2$.
:::

## Braking calculations

- **Regenerative:** speed above $N_s$, slip negative. Put $T<0$ in the torque equation and take the small-$\lvert s\rvert$ root (stable side).
- **Plugging:** two supply leads swapped, slip becomes $2-s$. Current is limited by added rotor resistance $R'$: $I=V/\lvert R_1+R'/(2-s)+jX\rvert$.

## Past exam questions (worked)

<span class="tag">IES 2014</span> A 4-pole, 50 Hz slip-ring motor is fed on the rotor side with the stator shorted, and runs at 1440 rpm. Find stator frequency and the field speeds.

:::answer
$s=0.04$, stator frequency 2 Hz. Stator field: 60 rpm w.r.t. stator, opposite to rotation; 1500 rpm w.r.t. rotor; zero w.r.t. rotor field.
:::

<span class="tag">IES 2013</span> 400 V, 6-pole, 50 Hz star motor, $R_1=R_2'=1$ Ω, $X_1=X_2'=2$ Ω, turns ratio 2.3. (a) Speed when regenerating 100 N·m. (b) Plugging from 950 rpm with current limited to 1.5 times full-load value: external resistance and braking torque.

:::answer
(a) With $a=R_2'/s$: $a^2+17.28a+17=0$, stable root $a=-16.23$, $s=-0.0616$, $N=1062$ rpm.
(b) $I_{fl}=230.9/\lvert21+j4\rvert=10.80$ A, limit 16.2 A. Plugging slip 1.95 gives $R'=24.7$ Ω, so external $=23.7$ Ω referred, $4.48$ Ω in the rotor. Torque $=95.4$ N·m.
:::

<span class="tag">IES 2016</span> A 12-pole, 50 Hz motor takes 250 A, 100 kW on short circuit; rotor resistance (referred) equals stator resistance. Find starting torque.

:::answer
Half the input crosses to rotor copper: $P_g=50$ kW. $\omega_s=52.36$ rad/s, so $T=955$ N·m (at the test voltage).
:::

## Interview questions

**Why can an induction motor never run at synchronous speed?**

:::answer
There would be no relative motion, so no rotor emf, current or torque.
:::
