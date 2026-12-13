# Utilisation, earthing and safety rules

This chapter is mainly for <span class="tag">PSC / KSEB</span> and <span class="tag">IES</span> papers.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $\Phi$, $I$, $E$ | luminous flux (lm), intensity (cd), illuminance (lux) |
| UF, MF | utilisation and maintenance factors |
| $V_m$, $\alpha_a$, $\beta_r$ | crest speed, acceleration, retardation (traction) |
| $R_e$, $\rho_s$ | earth electrode resistance, soil resistivity |

## The idea first

Utilisation turns electricity into light, heat, joints and motion. Each has a simple geometric or energy law; safety (earthing and wiring rules) keeps the fault path predictable.

{{fig:lumen|Inverse square and cosine laws.}}

{{fig:speedtime|Speed–time curve of a suburban service.}}

## Light: terms and laws

| Quantity | Meaning | Unit |
|---|---|---|
| Luminous flux $\Phi$ | total light given out per second | lumen (lm) |
| Luminous intensity $I=\Phi/\omega$ | flux per unit solid angle in a direction | candela (cd) |
| Illuminance $E=\Phi/A$ | flux landing on unit area | lux (lm/m²) |

A **steradian** is the solid angle that cuts an area $r^2$ on a sphere of radius $r$. A full sphere is $4\pi$ sr.

:::derive Inverse square and cosine laws
1. A point source of intensity $I$ sends $I\omega$ lumens into solid angle $\omega$
2. A small area $A$ at distance $d$, tilted by $\theta$, subtends $\omega=A\cos\theta/d^2$
3. $E=I\omega/A=\dfrac{I}{d^2}\cos\theta$
4. For a lamp at height $h$: $d=h/\cos\theta$
5. So $E=\dfrac{I}{h^2}\cos^3\theta$
:::

:::result
$$E=\frac{I}{d^2}\cos\theta=\frac{I}{h^2}\cos^3\theta$$
:::

## Lighting design

$$N=\frac{E\,A}{\Phi_{lamp}\times UF\times MF}$$

- **Utilisation factor** UF (about 0.4–0.6): share of lamp light reaching the working plane.
- **Maintenance factor** MF (about 0.6–0.8): allowance for ageing and dirt. **Depreciation factor** $=1/MF>1$.
- Space-to-mounting-height ratio is usually 1 to 1.5.
- **Sodium vapour** lamps give nearly monochromatic yellow light (about 589 nm); the low-pressure type has the highest luminous efficacy of the discharge lamps.

## Electric heating

| Method | Material heated | Key relation |
|---|---|---|
| Dielectric | insulators | $P=2\pi fCV^2\tan\delta$, with $C=\varepsilon_0\varepsilon_rA/d$; high frequency (tens of MHz) |
| Induction | conductors | eddy power rises with $f^2B^2$; depth of penetration $\propto1/\sqrt f$ |

:::why Why the frequency is chosen by depth
1. Induced current crowds into a skin of depth $\delta\propto1/\sqrt f$
2. **Surface hardening** wants heat only at the surface: high $f$
3. **Melting** wants heat deep inside: low $f$
:::

## Welding

- **Resistance welding:** $H=I^2Rt$; very large current at low AC voltage.
- **Arc welding:** needs a **drooping** V–I characteristic, so current stays nearly steady when arc length changes.
- DC gives a smoother arc. AC avoids magnetic **arc blow**.

## Electric traction

- Indian main lines: **25 kV, 50 Hz, single-phase AC**, overhead catenary.
- **DC series motor** (classic): $T\propto I^2$ when unsaturated, high starting torque, and speed falls as load rises, which limits the power drawn.
- Modern locomotives: **three-phase induction motors** fed by VVVF IGBT inverters.
- **Specific energy consumption** (Wh per tonne-km) is lower for main-line service (long runs, much coasting) than for urban or suburban service (frequent stops).

### Speed–time curve

A trapezoidal curve has acceleration ($t_1$), free running ($t_2$) and braking ($t_3$), total $T$ seconds, with crest speed $V_m$ in km/h. (A quadrilateral curve adds coasting at a small retardation before braking.)

:::derive Distance for the trapezoidal curve
1. Distance = area under the speed–time graph
2. $D=\dfrac{V_m}{3600}\left(\dfrac{t_1}{2}+t_2+\dfrac{t_3}{2}\right)$ km
3. Put $t_2=T-t_1-t_3$
4. $D=\dfrac{V_m}{7200}(2T-t_1-t_3)$
:::

:::result
$$D=\frac{V_m}{7200}(2T-t_1-t_3)\ \text{km}$$
:::

## Earthing

| Type | Usual figures |
|---|---|
| Pipe earthing (most common) | GI pipe 38 mm diameter, about 2.5 m deep, surrounded by alternate layers of charcoal and salt |
| Plate earthing | 60 cm × 60 cm plate: copper 3.15 mm or GI 6.3 mm |

Commonly quoted targets for earth resistance: major substations ≤ 1 Ω, small substations ≤ 2 Ω, domestic about 5–8 Ω.

See also <a class="xref" href="ps-cables-corona.html#neutral-earthing">neutral earthing</a>.

## Wiring limits (IS 732)

| Sub-circuit | Limit |
|---|---|
| Lighting and fans | 10 points or 800 W (5 A) |
| Power | 2 points or 3000 W (15 A) |

Minimum insulation resistance of an installation: $50/(\text{number of outlets})$ MΩ.

## Indian Electricity Rules, 1956

:::trap Old rules, still asked
The 1956 Rules were replaced by the CEA safety regulations of 2010, which were in turn superseded by the **CEA (Measures relating to Safety and Electric Supply) Regulations, 2023**. Question papers still quote the old rule numbers. The figures below are the 1956 ones; check the 2023 text when a question names it.
:::

| Rule 54: voltage at the consumer | Allowed variation |
|---|---|
| Low and medium voltage | ±6% |
| High voltage | +6%, −9% |
| Extra high voltage | +10%, −12.5% |

**Rule 55:** frequency within ±3% of 50 Hz. The grid code operating band is much tighter, 49.90–50.05 Hz.

| Rule 77: lowest conductor above ground | Low and medium voltage | High voltage |
|---|---|---|
| across a street | 5.8 m | 6.1 m |
| along a street | 5.5 m | 5.8 m |

**Extra high voltage:** 5.2 m plus 0.3 m for every 33 kV (or part) above 33 kV, but not less than 6.1 m along or across a street.

## Mat (grid) earthing

A substation uses a buried mesh of conductors with rods, bonding all metalwork. It lowers grid resistance and, more important, evens the surface potential so that **step** and **touch** voltages stay safe. Approximate grid resistance (Sverak or Laurent): $R_g\approx\dfrac{\rho_s}{4}\sqrt{\dfrac\pi A}+\dfrac{\rho_s}{L_T}$, with area $A$ and total buried length $L_T$.

| Electrode | Typical use |
|---|---|
| pipe | general installations |
| plate | where soil is moist and space is small |
| mat | substations and power stations |

## Key points

- Lux = lumen/m². $E=(I/h^2)\cos^3\theta$.
- MF is below 1; depreciation factor is its reciprocal.
- Dielectric heating for insulators, induction heating for conductors.
- Arc welding needs a drooping characteristic.
- Traction supply in India: 25 kV, 50 Hz, single phase.
- Pipe earthing is the most common.

## Electric shock and its effects <span class="tag">PSC / KSEB</span>

Damage depends on the **current through the body**, its path, duration and frequency, not on voltage alone. Power frequency AC is more dangerous than DC of the same value.

| AC current, 50 Hz (approximate, adult) | Effect |
|---|---|
| about 0.5 mA | threshold of perception |
| a few mA | startle, involuntary reaction |
| about 10 mA | let-go limit: above it the muscles may not release the conductor |
| about 30 mA | risk to breathing; the trip value chosen for personal-protection RCDs |
| 75–100 mA and above for about a second | ventricular fibrillation likely |

IEC 60479-1 gives the limits as time–current zones, so textbook values differ a little. Body resistance falls sharply when the skin is wet: $I=V/R_{body}$, so 230 V across 1000 Ω drives 230 mA.

**Step voltage** is between the two feet on the ground near a fault; **touch voltage** is between a hand on faulty metal and the feet. **Equipotential bonding** joins all exposed and extraneous metal to the earth terminal, so that no dangerous difference can appear between two things touched together.

**First aid order:** switch off or separate with a dry insulator, call for help, check breathing, give CPR, treat burns.

## Earth electrodes and house wiring <span class="tag">PSC / KSEB</span>

**Pipe earthing:** a galvanised iron pipe, commonly 38–40 mm diameter and about 2.5 m long, set vertically in a pit filled with alternate layers of **charcoal and salt**. Charcoal holds moisture; salt provides ions; both lower the soil resistivity near the electrode. Plate earthing uses a buried copper or GI plate.

:::derive Resistance of a driven pipe or rod
1. $R=\dfrac{\rho_s}{2\pi l}\ln\dfrac{4l}{d}$
2. $\rho_s=100$ Ω·m, $l=2.5$ m, $d=0.04$ m: $\ln250=5.52$
3. $R=100\times5.52/15.71=35$ Ω
4. Parallel electrodes spaced at least their length apart reduce it nearly in proportion
:::

So length matters much more than diameter. Desired values usually quoted: large power station about 0.5 Ω, substation 1 Ω, small substation 2 Ω, other cases 5 to 8 Ω.

| Wiring system | Idea | Remarks |
|---|---|---|
| cleat | insulated wires held in porcelain cleats | temporary work |
| wooden casing and capping | wires in grooves, covered; wood varnished against moisture | old system, fire risk |
| batten (CTS/TRS) | sheathed cable clipped on teak batten | cheap, indoor |
| metal-sheathed (lead) | lead sheath, earthed | moisture resistant |
| conduit (surface or concealed) | wires in steel or PVC pipe | best mechanical and fire protection; longest life |

**Sub-circuit limits (IS 732):** lighting and fan sub-circuit 800 W or 10 points; power sub-circuit 3000 W or 2 points. Switches go in the **phase** wire; fuses and single-pole breakers never in the neutral. A circuit breaker in a hot enclosure carries less than its rating (**derating**).

## Scaling and proportionality

| Change | Effect |
|---|---|
| lamp height doubled (below it) | illuminance $\times\tfrac14$ |
| resistance furnace voltage down 10% | power down 19% |
| crest speed up on short runs | energy per tonne-km rises |
| grid area $\times4$ | first term of $R_g$ halved |

## Practice numericals

**1.** A 500 cd lamp hangs 4 m above a floor. Find the illuminance directly below and 3 m away horizontally.

:::answer
Below: $500/16=31.25$ lux. At 3 m: $\cos\theta=4/5$, $E=31.25\times0.512=16$ lux.
:::

**2.** A 10 m × 8 m hall needs 200 lux. Each lamp gives 3000 lm; UF = 0.5, MF = 0.8. Number of lamps?

:::answer
$200\times80/(3000\times0.5\times0.8)=13.3$, so use 14.
:::

**3.** Trapezoidal run of 120 s, $t_1=30$ s, $t_3=20$ s, crest speed 72 km/h. Distance?

:::answer
$72(240-50)/7200=1.9$ km.
:::

**Why does a discharge lamp need a ballast?**

:::answer
Its arc has a falling voltage–current characteristic and would run away without a series impedance.
:::

**Why is DC or low-frequency AC used in traction motors historically?**

:::answer
Series commutator motors commutate badly at 50 Hz.
:::

## More worked numericals

**4.** <span class="tag">GATE</span> Practice (NAT). A lamp gives 1256 lm uniformly in all directions. Intensity?

:::answer
$1256/4\pi=100$ cd.
:::

**5.** <span class="tag">PSC / KSEB</span> Practice. Resistance oven: 15 kW at 400 V. Power at 360 V.

:::answer
$15(0.9)^2=12.15$ kW.
:::

**6.** <span class="tag">IES</span> Practice. Run of 1.5 km in 150 s with no halt included. Average speed. With a 30 s stop, schedule speed?

:::answer
36 km/h; 30 km/h.
:::

**7.** <span class="tag">ISRO</span> Practice. A 200 t train accelerates at 2 km/h/s with 10% rotational inertia, level track, no resistance. Tractive effort.

:::answer
$277.8\times200\times1.1\times2=122.2$ kN.
:::

**8.** <span class="tag">GATE</span> Practice. Energy to heat 100 kg of water from 20 to 80 °C at 90% efficiency.

:::answer
$100\times4.187\times60/0.9=27.9$ MJ $=7.75$ kWh.
:::
