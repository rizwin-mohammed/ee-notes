# Batteries and energy storage

Asked in recent Kerala PSC papers: series and parallel ratings, C-rate, hydrometer, primary against secondary cells.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $E$, $r$ | EMF and internal resistance of one cell |
| $n_s$, $n_p$ | cells in series, strings in parallel |
| $C$ (Ah) | capacity; a current of $1C$ equals capacity in ampere-hours per hour |
| SoC, DoD | state of charge, depth of discharge |
| $\eta_{Ah}$, $\eta_{Wh}$ | ampere-hour and watt-hour efficiencies |

## The idea first

A cell turns chemical energy into electrical energy through two half reactions held apart, so the electrons must travel through the circuit. In a **primary** cell the reaction cannot be usefully reversed; in a **secondary** cell charging restores the materials.

{{fig:discharge|Typical discharge: flat for most of the capacity, then a sharp knee.}}

## Cell types

| Cell | Kind | Nominal V | Anode / cathode, electrolyte | Typical use |
|---|---|---|---|---|
| Leclanché (zinc–carbon) | primary | 1.5 | Zn / MnO₂, NH₄Cl | torches |
| alkaline | primary | 1.5 | Zn / MnO₂, KOH | higher drain |
| mercury, silver oxide | primary | 1.35, 1.55 | Zn / oxide, KOH | watches, references |
| lithium primary | primary | 3.0 | Li / MnO₂ | long shelf life |
| lead–acid | secondary | 2.0 | Pb / PbO₂, H₂SO₄ | UPS, substation DC, vehicles |
| nickel–iron (Edison) | secondary | 1.2 | Fe / NiOOH, KOH | rugged, low efficiency |
| nickel–cadmium | secondary | 1.2 | Cd / NiOOH, KOH | wide temperature |
| Ni–MH | secondary | 1.2 | metal hydride / NiOOH | portable |
| lithium ion | secondary | about 3.6–3.7 | graphite / metal oxide, organic | electronics, EVs |
| LiFePO₄ (LFP) | secondary | about 3.2 | graphite / LiFePO₄ | solar storage, buses |

## The lead–acid cell

:::result
$$\mathrm{PbO_2+Pb+2H_2SO_4\;\rightleftharpoons\;2PbSO_4+2H_2O}$$
Left to right on discharge.
:::

| | Discharge | Charge |
|---|---|---|
| both plates | turn to lead sulphate | positive back to PbO₂ (brown), negative to spongy Pb (grey) |
| acid | diluted: specific gravity falls | concentrated: specific gravity rises |
| EMF per cell | falls; stop near 1.75–1.8 V | rises; about 2.6–2.7 V at end of charge |
| specific gravity (typical) | about 1.15–1.18 when discharged | about 1.25–1.28 when fully charged |

A **hydrometer** measures specific gravity and so shows the state of charge. **Sulphation** (hard sulphate from standing discharged) and shedding of active material shorten life. Gassing at the end of charge releases hydrogen: ventilate.

## Capacity, efficiency and C-rate

$$\eta_{Ah}=\frac{I_dt_d}{I_ct_c},\qquad\eta_{Wh}=\eta_{Ah}\times\frac{\bar V_d}{\bar V_c}$$

$\eta_{Wh}$ is always the smaller. Capacity falls at high discharge current (**Peukert**: $I^kt=$ constant, $k>1$) and at low temperature.

A 20 Ah cell at $2C$ delivers 40 A for about half an hour.

## Series and parallel grouping

:::derive Current from a mixed group
1. A string of $n_s$ cells: EMF $n_sE$, resistance $n_sr$
2. $n_p$ equal strings in parallel: EMF unchanged, resistance $n_sr/n_p$
3. Add the load $R$
:::

:::result
$$I=\frac{n_sE}{R+n_sr/n_p},\qquad\text{capacity}=n_p\,C,\qquad\text{voltage}=n_sE$$
Maximum current for a fixed number of cells when $R=n_sr/n_p$.
:::

## Charging methods

| Method | Behaviour | Note |
|---|---|---|
| constant current | steady current, rising voltage | can overcharge and gas |
| constant voltage | current tapers | large initial current |
| CC–CV | current until the voltage limit, then voltage | standard for lithium |
| trickle / float | small current or held voltage | keeps a standby battery full |
| boost | high current briefly | recovery after deep discharge |
| equalising | periodic mild overcharge | levels the cells of a string |

A DC charger must supply $V_c=n_s E_{end}+I R_{total}$.

## Other storage

Pumped hydro, flywheel, supercapacitor (high power, little energy), fuel cell (fed continuously with fuel; not a storage cell by itself) and superconducting magnetic storage.

## Comparison table

| | Lead–acid | Ni–Cd | Li-ion |
|---|---|---|---|
| energy per kg | low | medium-low | high |
| cycle life | low to moderate | high | high |
| cost | lowest | high | medium to high |
| care | avoid deep discharge | memory effect | needs a battery management system |

## Scaling table

| Change | Voltage | Capacity (Ah) | Energy | Internal resistance |
|---|---|---|---|---|
| two in series | $\times2$ | same | $\times2$ | $\times2$ |
| two in parallel | same | $\times2$ | $\times2$ | $\times\tfrac12$ |
| 2S2P | $\times2$ | $\times2$ | $\times4$ | same |

## Worked numericals

**1.** <span class="tag">PSC / KSEB</span> Practice. Twelve cells of 2 V, 100 Ah: two parallel strings of six. Rating and energy.

:::answer
**Reference rules** (cells of emf $E$ and capacity $Q$ in a battery of $n_s$ in series and $n_p$ parallel strings):
$$V=n_sE,\qquad Q_{batt}=n_pQ,\qquad\text{Energy}=V\times Q_{batt}$$
**Why.** Series cells add voltage with the same current; parallel strings add current capacity at the same voltage.

1. Two parallel strings of six: $n_s=6$, $n_p=2$ ($6\times2=12$ cells ✓).
2. $V=6\times2=$ **12 V**; $Q=2\times100=$ **200 Ah**.
3. Energy $=12\times200=2400$ Wh $=$ **2.4 kWh**.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. Eight cells, 1.5 V and 0.25 Ω each, in series feed 10 Ω. Current.

:::answer
**Reference equation** (series cells, load $R$):
$$I=\frac{n\,E}{R+n\,r}$$
1. Total emf $=8\times1.5=12$ V; total internal resistance $=8\times0.25=2$ Ω.
2. $I=\dfrac{12}{10+2}=$ **1 A**.
3. Check: terminal voltage $=10\times1=10$ V (internal drop 2 V) ✓.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. 30 Ah battery discharged at $0.5C$. Current and ideal time.

:::answer
**Reference definitions** ($C$-rate: a discharge at $1C$ is the current that empties the rated capacity in one hour):
$$I=x\,C_{Ah}\ \text{(A)},\qquad t=\frac{C_{Ah}}{I}=\frac1x\ \text{(h)}$$
1. $I=0.5\times30=$ **15 A**.
2. $t=\dfrac{30}{15}=$ **2 h** (ideal; real batteries deliver less at a higher current, the Peukert effect).
:::

**4.** <span class="tag">GATE</span> Practice (NAT). Charged at 10 A for 12 h at 14 V, discharged at 8 A for 12 h at 12 V. Both efficiencies.

:::answer
**Reference equations:**
$$\eta_{Ah}=\frac{Ah_{out}}{Ah_{in}},\qquad\eta_{Wh}=\frac{V_{dis}\,Ah_{out}}{V_{ch}\,Ah_{in}}$$
1. $Ah_{in}=10\times12=120$ Ah; $Ah_{out}=8\times12=96$ Ah.
2. $\eta_{Ah}=\dfrac{96}{120}=$ **80 %**.
3. $Wh_{in}=120\times14=1680$ Wh; $Wh_{out}=96\times12=1152$ Wh.
4. $\eta_{Wh}=\dfrac{1152}{1680}=$ **68.6 %**.
:::

**5.** <span class="tag">IES</span> Practice. 24 cells (2 V, 0.02 Ω) are arranged to give maximum current into 0.12 Ω. Arrangement?

:::answer

**Reference equations** (series–parallel group with $n_s$ cells per string and $n_p$ strings):

- Total emf $=n_sE$
- Total internal resistance $=\dfrac{n_sr}{n_p}$.
- For maximum current into a fixed load, the load takes the maximum power when $R=\dfrac{n_sr}{n_p}$ (internal resistance equal to the load resistance).

1. $n_sn_p=24$ and $\dfrac{n_s\times0.02}{n_p}=0.12\Rightarrow\dfrac{n_s}{n_p}=6$.
2. $n_s=6n_p$ and $6n_p^2=24\Rightarrow n_p=2$, $n_s=$ **12**.
3. Arrangement: **2 parallel strings of 12 cells**.
4. $E_{tot}=12\times2=24$ V, $R_{int}=\dfrac{12\times0.02}{2}=0.12$ Ω.
5. $I=\dfrac{24}{0.12+0.12}=$ **100 A**.
:::

**6.** <span class="tag">ISRO</span> Practice. A 48 V, 100 Ah bank at 80% DoD and 90% inverter efficiency supplies 600 W. Backup time.

:::answer
**Reference equation** (usable energy and runtime):
$$t=\frac{V\,Q\,\text{DoD}\,\eta_{inv}}{P_{load}}$$
**Why.** Stored energy $=VQ$ (Wh), only the fraction DoD may be used, only $\eta_{inv}$ of it reaches the load.

1. $VQ=48\times100=4800$ Wh.
2. Usable at load: $4800\times0.8\times0.9=3456$ Wh.
3. $t=\dfrac{3456}{600}=$ **5.76 h**.
:::

**7.** <span class="tag">PSC / KSEB</span> Practice. A cell reads 1.5 V open and 1.2 V with 2 A. Internal resistance.

:::answer
**Reference equation** (cell on load):
$$V_t=E-I\,r\ \Rightarrow\ r=\frac{E-V_t}{I}$$
1. $r=\dfrac{1.5-1.2}{2}=$ **0.15 Ω**.
:::

**8.** <span class="tag">GATE</span> Practice. How many 2 V lead–acid cells for a 220 V station battery, allowing discharge to 1.8 V per cell with at least 198 V at the end?

:::answer
**Reference reasoning.** The battery voltage at the end of discharge must stay above the minimum the loads accept (198 V = 90 % of 220 V). With $n$ cells, each falling to 1.8 V: $n\times1.8\ge198$.

1. $n=\dfrac{198}{1.8}=$ **110 cells**.
2. At float (2.25 V per cell) $110\times2.25=247.5$ V, which is above 220 V, so in practice end-cells or a drop-diode string are used to hold the voltage within limits.
:::

## Concept questions

**Why does specific gravity show the state of a lead–acid cell but not of a Ni–Cd cell?**

:::answer
**Reasoning with the cell reactions.**

- Lead–acid: $\text{Pb}+\text{PbO}_2+2\text{H}_2\text{SO}_4\rightleftharpoons2\text{PbSO}_4+2\text{H}_2\text{O}$. The discharge **uses up sulphuric acid** and produces water, so the density (specific gravity, about 1.28 charged to 1.12 discharged) falls in proportion to the charge removed.
- Ni–Cd (KOH electrolyte): $\text{Cd}+2\text{NiOOH}+2\text{H}_2\text{O}\rightleftharpoons\text{Cd(OH)}_2+2\text{Ni(OH)}_2$. The KOH only carries ions, with no net consumption, so its density stays almost constant, and it can not indicate the state of charge.
:::

**Why is the watt-hour efficiency lower than the ampere-hour efficiency?**

:::answer
**Reasoning with the definitions.** Charge (Ah) in and out are almost the same apart from the small loss (about 80 to 90 %); energy is charge × voltage.

1. During charging the terminal voltage is $V_{ch}=E+Ir$ (above the emf): higher, about 2.3 to 2.7 V per cell.
2. During discharge $V_{dis}=E-Ir$: lower, about 1.8 to 2.0 V per cell.
3. So $\eta_{Wh}=\eta_{Ah}\times\dfrac{V_{dis}}{V_{ch}}<\eta_{Ah}$ (question 4: $0.8\times\dfrac{12}{14}=0.686$ ✓).
:::

**Why is a battery used for substation tripping supply?**

:::answer
**Reasoning.** A breaker trips by energising a trip coil from a supply.

1. A fault brings down the AC voltage, perhaps to zero, at the exact moment the breaker must clear it. An AC supply for the trip coil would therefore fail when it is needed.
2. A battery on float charge is independent of the AC system, and always ready (also for closing coils, protection relays and emergency lighting).
3. It is designed for a low internal resistance for the high short-duration current (tens of amperes) of the coil. The standard voltages are 110 V and 220 V DC for stations, 30 V or 48 V for small ones.
:::

**Why should unlike cells not be paralleled?**

:::answer
**Reasoning with the circulating current.** Connect cells of emf $E_1>E_2$ and resistances $r_1,r_2$ in parallel with no load.

1. A loop current flows: $I_c=\dfrac{E_1-E_2}{r_1+r_2}$ (from the stronger cell into the weaker one).
2. With, for example, $E_1-E_2=0.1$ V and $r_1+r_2=0.02$ Ω, $I_c=5$ A even with no load: the energy is wasted as heat and the stronger cell is discharged, the weaker overcharged.
3. Cells of the same type, age and state of charge are therefore used in parallel strings.
:::
