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

Rotor efficiency is less than $1-s$.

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

## Interview questions

**Why can an induction motor never run at synchronous speed?**

:::answer
There would be no relative motion, so no rotor emf, current or torque.
:::
