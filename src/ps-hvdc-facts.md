# HVDC, FACTS, power quality and renewables

## Why HVDC

No charging current or stability limit on distance, two conductors, asynchronous interconnection, fast power control. Costs: converters, harmonic filters, reactive supply. Break-even roughly **500–800 km** overhead, **30–80 km** cable (books differ; 50 km is often quoted).

Links: monopolar, bipolar, homopolar, back-to-back.

## Six-pulse converter

:::derive Average DC voltage
1. Output follows $\sqrt2V_L\cos\theta$
2. From $-30^\circ+\alpha$ to $30^\circ+\alpha$, six times a cycle
3. $V_d=\dfrac3\pi\displaystyle\int_{-\pi/6+\alpha}^{\pi/6+\alpha}\sqrt2V_L\cos\theta\,d\theta$
4. $=\dfrac{3\sqrt2}{\pi}V_L\cos\alpha$
:::

With source reactance $X_c$, commutation takes an **overlap angle** $\mu$ and reduces voltage:

:::result
$$V_{dr}=1.35V_L\cos\alpha-\frac{3X_c}{\pi}I_d,\qquad V_{di}=1.35V_L\cos\gamma-\frac{3X_c}{\pi}I_d$$
$$I_d=\frac{V_{dr}-V_{di}}{R_{line}}$$
$$\cos\phi\approx\tfrac12[\cos\alpha+\cos(\alpha+\mu)]$$
:::

Rectifier $\alpha<90^\circ$; inverter $\alpha>90^\circ$, extinction angle $\gamma=180^\circ-\alpha-\mu$. Characteristic harmonics: AC side $6k\pm1$, DC side $6k$; twelve-pulse: $12k\pm1$ and $12k$.

## HVDC control

{{fig:hvdcvi|Converter characteristics and operating point.}}

Normally the rectifier holds current and the inverter holds minimum extinction angle. If rectifier AC voltage falls, the inverter takes over current control at $I_{order}-\Delta I$ (margin about 10%). **VDCOL** lowers the current order when voltage is low. **Commutation failure** occurs at the inverter if $\gamma$ is too small (voltage dip, current rise).

**Weak AC system:** short-circuit ratio SCR = SC MVA / DC MW; below about 3 is weak.

| | LCC | VSC |
|---|---|---|
| Device | thyristor | IGBT |
| Reactive power | always absorbs | independent control |
| Black start, weak grid | no | yes |
| Power reversal | voltage polarity | current direction |
| Rating and loss | very high, low loss | lower, higher loss |

## FACTS

$P=\dfrac{V_1V_2}{X}\sin\delta$: a controller changes $V$, $X$ or $\delta$.

| Device | Connection | Acts on |
|---|---|---|
| SVC (TCR + TSC) | shunt | voltage, by variable susceptance |
| STATCOM | shunt | voltage, as a current source |
| TCSC, SSSC | series | $X$ / series voltage |
| Phase shifter | series | δ |
| UPFC | series + shunt | V, X and δ |

:::derive TCR susceptance
1. Voltage $v=V_m\sin\theta$, firing angle $\alpha$
2. While conducting: $i=\dfrac{V_m}{X_L}(\cos\alpha-\cos\theta)$
3. Take the fundamental of this current
4. $I_1=\dfrac{V}{\pi X_L}[2(\pi-\alpha)+\sin2\alpha]$
5. Divide by $V$: $B(\alpha)$
:::

SVC reactive output falls as $V^2$ at its limit; STATCOM current stays constant, so output falls only as $V$.

## Power quality

| Disturbance | Magnitude, duration |
|---|---|
| Sag (dip) | 0.1–0.9 pu, 0.5 cycle to 1 min |
| Swell | 1.1–1.8 pu, same range |
| Interruption | below 0.1 pu |
| Flicker | repeated small voltage fluctuation |
| Transient | impulsive or oscillatory |

$$\text{THD}=\frac{\sqrt{\sum_{h\ge2}V_h^2}}{V_1},\qquad\text{TDD}=\frac{\sqrt{\sum I_h^2}}{I_{L,max}},\qquad\text{pf}_{true}=\frac{I_1}{I_{rms}}\cos\phi_1$$

Triplen harmonics are zero sequence and add in the neutral. Order $3k+1$ is positive, $3k-1$ negative. **Tuned filter:** $h=\sqrt{X_C/X_L}$. Custom power: DVR (series, sags), DSTATCOM (shunt), UPQC.

## Wind and solar

$$P_{wind}=\tfrac12\rho Av^3C_p,\qquad C_{p,max}=16/27\approx0.593\ \text{(Betz)}$$

| Wind type | Generator |
|---|---|
| 1 | squirrel cage, fixed speed |
| 2 | wound rotor, variable resistance |
| 3 | DFIG, converter about 30% rating |
| 4 | full converter |

DFIG rotor power $\approx -sP_s$: it feeds the grid above synchronous speed and draws below it.

**PV:** $I=I_{ph}-I_0\left(e^{q(V+IR_s)/nkT}-1\right)-\dfrac{V+IR_s}{R_{sh}}$. Fill factor $=V_{mp}I_{mp}/V_{oc}I_{sc}$. **MPPT:** perturb and observe, or incremental conductance ($dI/dV=-I/V$ at the peak).

**Grid-following** inverters lock to the grid with a PLL and inject current. **Grid-forming** inverters set voltage and frequency and can give inertia-like support.

## Key points

- DC advantages: no reactive power or skin effect in the line, asynchronous link, fast control, fewer conductors. Costs: converters, harmonics, reactive demand at terminals, DC breakers.
- Break-even distance: roughly 500–800 km overhead, 30–80 km cable (books differ).
- Links: monopolar (earth or sea return), bipolar, homopolar, back-to-back.
- 6-pulse bridge: $V_d=1.35V_{LL}\cos\alpha-3X_cI_d/\pi$. AC harmonics $6k\pm1$, DC $6k$. 12-pulse: $12k\pm1$ and $12k$.
- Rectifier $\alpha<90^\circ$; inverter $\alpha>90^\circ$.
- Normal control: rectifier holds current, inverter holds extinction angle.
- TCSC, SSSC: series. SVC, STATCOM: shunt. UPFC: both (controls $P$, $Q$ and $V$).
- STATCOM current holds at low voltage; SVC output falls as $V^2$.

## Practice numericals

**1.** A six-pulse rectifier has $V_L=200$ kV, $\alpha=15^\circ$, $X_c=10$ Ω, $I_d=1$ kA. Find $V_d$.

:::answer
$1.35\times200\times0.966=260.8$ kV; drop $=3\times10\times1/\pi=9.5$ kV. $V_d=251.3$ kV.
:::

**2.** Fundamental 10 A, fifth 2 A, seventh 1 A. Find THD.

:::answer
$\sqrt{5}/10=22.4\%$.
:::

## Interview questions

**Why does an LCC converter always absorb reactive power?**

:::answer
Firing delay and overlap make the AC current lag the voltage, at both rectifier and inverter.
:::
