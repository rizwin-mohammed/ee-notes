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
**Reference equation** (LVDT output is proportional to the core displacement from null):
$$V_{out}=S\,x\times G$$
1. $S=30$ mV/mm, $x=5$ mm: LVDT voltage $=30\times5=150$ mV.
2. Amplifier gain 4: $150\times4=$ **600 mV**.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). $G_f=2$, $R=120$ Ω, strain 500 µε. $\Delta R$.

:::answer
**Reference equation** (strain gauge, with gauge factor $G_f$):
$$G_f=\frac{\Delta R/R}{\varepsilon}\ \Rightarrow\ \Delta R=G_f\,\varepsilon\,R$$
1. $\varepsilon=500\ \mu\varepsilon=500\times10^{-6}$.
2. $\dfrac{\Delta R}{R}=2\times500\times10^{-6}=10^{-3}$.
3. $\Delta R=10^{-3}\times120=$ **0.12 Ω**.
:::

**3.** <span class="tag">GATE</span> Practice. Same gauge, quarter bridge on 10 V.

:::answer
**Reference equation** (quarter bridge, one active gauge, small $\Delta R$):
$$V_o=V_s\left(\frac{R+\Delta R}{2R+\Delta R}-\frac12\right)\approx\frac{V_s}{4}\frac{\Delta R}R$$
1. $\dfrac{\Delta R}{R}=10^{-3}$ (question 2).
2. $V_o=\dfrac{10}{4}\times10^{-3}=2.5\times10^{-3}$ V $=$ **2.5 mV**.
3. Check: with 4 active gauges the output is $V_s\dfrac{\Delta R}R=10$ mV, four times larger.
:::

**4.** <span class="tag">PSC / KSEB</span> Practice. Pt100 with $\alpha_T=0.00385$ reads 138.5 Ω. Temperature.

:::answer
**Reference equation** (RTD, linear model):
$$R_T=R_0\,(1+\alpha_T\,\Delta T)\ \Rightarrow\ \Delta T=\frac{R_T/R_0-1}{\alpha_T}$$
1. Pt100: $R_0=100$ Ω at 0 °C.
2. $\dfrac{138.5}{100}-1=0.385$.
3. $\Delta T=\dfrac{0.385}{0.00385}=$ **100 °C**.
:::

**5.** <span class="tag">ISRO</span> Practice. Hall output 20 mV at 0.4 T, 2 A. At 0.6 T, 3 A?

:::answer
**Reference equation** (Hall voltage):
$$V_H=\frac{BI}{nqt}\ \Rightarrow\ V_H\propto BI$$
($n$ carrier density, $q$ charge, $t$ thickness: constants for a given sensor.)

1. $\dfrac{V_2}{V_1}=\dfrac{B_2I_2}{B_1I_1}=\dfrac{0.6}{0.4}\times\dfrac32=1.5\times1.5=2.25$.
2. $V_2=20\times2.25=$ **45 mV**.
:::

**6.** <span class="tag">IES</span> Practice. A 300° potentiometer on 12 V gives 5 V. Angle.

:::answer
**Reference equation** (potentiometer divider: the output voltage is proportional to the wiper position):
$$\theta=\theta_{max}\frac{V_o}{V_s}$$
1. $\theta=300\times\dfrac5{12}=$ **125°**.
:::

**7.** <span class="tag">GATE</span> Practice. Speed pick-up with a 60-tooth wheel reads 1500 Hz.

:::answer
**Reference equations** (toothed-wheel pick-up gives one pulse per tooth):
$$f=\frac{N\,n}{60}\ (n\text{ in rpm}),\qquad n_{rps}=\frac fN$$
1. $n_{rps}=\dfrac{1500}{60}=$ **25 rev/s**.
2. $n=25\times60=$ **1500 rpm**.
:::

**8.** <span class="tag">PSC / KSEB</span> Practice. Piezo crystal $d=2$ pC/N, force 100 N, total capacitance 1 nF. Voltage.

:::answer
**Reference equations** (piezo-electric crystal acts as a charge source $Q=dF$ in parallel with its capacitance):
$$Q=dF,\qquad V=\frac QC$$
1. $Q=2\times10^{-12}\times100=200\times10^{-12}$ C $=200$ pC.
2. $V=\dfrac{200\times10^{-12}}{1\times10^{-9}}=$ **0.2 V**.
:::

## Concept questions

**Why a three-wire RTD connection?**

:::answer
**Reasoning with the bridge.** A two-wire RTD adds the lead resistance $R_L$ to the sensor, giving an error: the bridge measures $R_T+2R_L$.

1. In the three-wire connection the two sensor leads go into **adjacent** arms of the bridge: one in series with the RTD, the other in series with the neighbouring arm.
2. The bridge balance condition $\dfrac{R_1}{R_2}=\dfrac{R_T+R_L}{R_3+R_L}$ shows that the equal lead resistances affect both arms, so the effect cancels (exactly when $R_1=R_2$).
3. The third wire is only a sense lead and carries negligible current.
:::

**Why cannot a piezo sensor read a steady force?**

:::answer
**Reasoning with the equivalent circuit.** The sensor is a charge source $Q$ in parallel with $C$ and the leakage resistance $R$ (insulation plus amplifier input).

1. After a step of force the charge leaks away with time constant $\tau=RC$: $Q(t)=Q_0e^{-t/\tau}$.
2. The voltage therefore falls to zero. The low-frequency cut-off is $f_L=\dfrac1{2\pi RC}$.
3. So it can measure dynamic forces (vibration, impact) but not a static one. A very high input resistance (charge amplifier) lowers $f_L$ but never to zero.
:::

**Why is a phase-sensitive detector needed with an LVDT?**

:::answer
**Reasoning.** An LVDT output is $V_o\propto x$, with a phase of $0^\circ$ on one side of null and $180^\circ$ on the other.

1. A plain rectifier or an RMS reading gives only $\lvert V_o\rvert$: a displacement of +2 mm and −2 mm gives identical readings.
2. A phase-sensitive demodulator multiplies the output by the reference (the primary excitation) and filters it, giving a signed DC voltage: positive for one direction, negative for the other.
3. It also rejects noise not locked in phase with the excitation, and the residual quadrature null voltage.
:::

**Why must a thermocouple have a reference junction?**

:::answer
**Reasoning with the Seebeck effect.** The emf is
$$E=\alpha\,(T_{hot}-T_{ref})$$
1. The emf depends on the **difference** of the temperatures of the measuring and reference junctions. Connecting the wires to the meter forms a second junction, which also generates an emf.
2. So the reading is only an absolute temperature if $T_{ref}$ is known: an ice bath (0 °C) or an electronic cold-junction compensation (a thermistor at the terminals adds the correction).
3. Without it, the room temperature changes would appear as errors in the measured one.
:::
