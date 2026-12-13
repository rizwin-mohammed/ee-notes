# Transducers and sensors

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $G_f$ | gauge factor $(\Delta R/R)/\varepsilon_s$ |
| $\varepsilon_s$ | mechanical strain |
| $\alpha_T$ | temperature coefficient of resistance |
| $K_H$, $R_H$ | Hall sensitivity, Hall coefficient |
| $d$, $g$ | piezoelectric charge and voltage constants |

## The idea first

A transducer turns a physical quantity into an electrical one. An **active** transducer generates its own signal; a **passive** one changes R, L or C and needs excitation.

| Active (self-generating) | Passive (needs supply) |
|---|---|
| thermocouple, piezoelectric, photovoltaic, tachogenerator | RTD, thermistor, strain gauge, LVDT, capacitive, potentiometer, Hall element |

**Primary** senses the quantity (a diaphragm); **secondary** converts that into an electrical signal (an LVDT moved by it). An **inverse** transducer turns electrical into physical.

## Performance terms

Sensitivity (output per input), linearity, resolution (smallest detectable change), hysteresis, repeatability, range, threshold, drift, dead zone.

## LVDT <span class="tag">PSC / KSEB</span> <span class="tag">GATE</span>

{{fig:lvdt|One primary, two secondaries in series opposition, a movable core.}}

A movable soft-iron core changes the coupling to two secondaries connected in **series opposition**. Output $=e_{s1}-e_{s2}$: zero at the null, growing with displacement, with a $180^\circ$ phase change across the null (needs a phase-sensitive detector for direction).

- Contactless, no friction on the core, very high resolution, rugged.
- Small residual voltage at null (harmonics, stray capacitance).
- Sensitivity is quoted per volt of excitation: output scales with the primary voltage.
- RVDT is the rotary version, linear over about $\pm40^\circ$.

## Resistive transducers

**Potentiometer:** $V_o=V_s\,x/L$; loading by the meter causes non-linearity.

:::derive Gauge factor
1. $R=\rho l/A$
2. $\Delta R/R=\Delta\rho/\rho+\Delta l/l-\Delta A/A$
3. $\Delta A/A=-2\nu\,\Delta l/l$ ($\nu$: Poisson ratio)
4. $G_f=1+2\nu+\dfrac{\Delta\rho/\rho}{\varepsilon_s}$
:::

Metal gauges: $G_f\approx2$. Semiconductor: 100 or more, but temperature sensitive. A dummy gauge in the adjacent bridge arm cancels temperature.

| Bridge | Active gauges | Output $V_o/V_s$ (approx.) |
|---|---|---|
| quarter | 1 | $G_f\varepsilon_s/4$ |
| half | 2 (tension and compression) | $G_f\varepsilon_s/2$ |
| full | 4 | $G_f\varepsilon_s$ |

## Temperature sensors

| | RTD | Thermistor | Thermocouple | IC sensor |
|---|---|---|---|---|
| Law | $R=R_0(1+\alpha_Tt)$ | $R=R_0e^{\beta_T(1/T-1/T_0)}$ | Seebeck EMF | linear V or I |
| Sensitivity | low | very high | very low | high |
| Linearity | good | poor | fair | best |
| Range | about −200 to 650 °C (Pt) | narrow | widest | narrow |
| Needs | bridge; three-wire for lead error | bridge | cold-junction compensation | supply |

Pt100 means 100 Ω at 0 °C. NTC thermistors fall in resistance with temperature. Thermocouple types: J (iron–constantan), K (chromel–alumel), T (copper–constantan), R and S (platinum–rhodium).

## Hall effect

:::result
$$V_H=\frac{R_HBI}{t},\qquad R_H=\frac1{nq}$$
:::

$V_H\propto B\times I$, so a Hall element multiplies: it measures flux density, current without contact, power, speed and position. The sign of $V_H$ tells n-type from p-type.

## Capacitive and piezoelectric

Capacitive: $C=\varepsilon A/d$. Changing $d$ is very sensitive but non-linear; changing area is linear. Piezoelectric: charge $Q=dF$, for **dynamic** forces only, since charge leaks away.

## Other sensors

| Quantity | Sensors |
|---|---|
| speed | tachogenerator, magnetic pick-up ($n=f/$teeth), stroboscope, encoder |
| pressure | Bourdon tube, diaphragm with strain gauge |
| flow | venturi, electromagnetic (conducting liquids), hot wire |
| light | LDR (passive), photodiode, photovoltaic cell (active) |
| angle | potentiometer, synchro, resolver |

## Comparison table

| | LVDT | Potentiometer | Capacitive |
|---|---|---|---|
| contact | none on core | wiper | none |
| excitation | AC | DC or AC | AC |
| resolution | very high | limited by wire turns | very high |
| cost | medium | low | medium |

## Scaling table

| Change | Effect |
|---|---|
| LVDT excitation doubled | output doubled |
| quarter to full bridge | output $\times4$ |
| Hall plate thinner | $V_H$ larger |
| capacitive gap halved | $C$ doubled, sensitivity $\times4$ |

## Worked numericals

**1.** <span class="tag">PSC / KSEB</span> Practice. LVDT sensitivity 30 mV/mm, amplifier gain 4, core moved 5 mm.

:::answer
$30\times5\times4=600$ mV.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). $G_f=2$, $R=120$ Ω, strain 500 µε. $\Delta R$.

:::answer
$2\times500\times10^{-6}\times120=0.12$ Ω.
:::

**3.** <span class="tag">GATE</span> Practice. Same gauge, quarter bridge on 10 V.

:::answer
$10\times10^{-3}/4=2.5$ mV.
:::

**4.** <span class="tag">PSC / KSEB</span> Practice. Pt100 with $\alpha_T=0.00385$ reads 138.5 Ω. Temperature.

:::answer
100 °C.
:::

**5.** <span class="tag">ISRO</span> Practice. Hall output 20 mV at 0.4 T, 2 A. At 0.6 T, 3 A?

:::answer
$20\times1.5\times1.5=45$ mV.
:::

**6.** <span class="tag">IES</span> Practice. A 300° potentiometer on 12 V gives 5 V. Angle.

:::answer
$300\times5/12=125^\circ$.
:::

**7.** <span class="tag">GATE</span> Practice. Speed pick-up with a 60-tooth wheel reads 1500 Hz.

:::answer
25 rev/s $=1500$ rpm.
:::

**8.** <span class="tag">PSC / KSEB</span> Practice. Piezo crystal $d=2$ pC/N, force 100 N, total capacitance 1 nF. Voltage.

:::answer
$200$ pC$/1$ nF $=0.2$ V.
:::

## Concept questions

**Why a three-wire RTD connection?**

:::answer
It puts equal lead resistances in adjacent bridge arms so that they cancel.
:::

**Why cannot a piezo sensor read a steady force?**

:::answer
The charge leaks through the finite insulation and input resistance.
:::

**Why is a phase-sensitive detector needed with an LVDT?**

:::answer
The magnitude is the same either side of null; only the phase gives direction.
:::

**Why must a thermocouple have a reference junction?**

:::answer
It responds to the difference of junction temperatures, not to one temperature.
:::
