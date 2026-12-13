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
12 V, 200 Ah, 2.4 kWh.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. Eight cells, 1.5 V and 0.25 Ω each, in series feed 10 Ω. Current.

:::answer
$12/(10+2)=1$ A.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. 30 Ah battery discharged at $0.5C$. Current and ideal time.

:::answer
15 A, 2 h.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). Charged at 10 A for 12 h at 14 V, discharged at 8 A for 12 h at 12 V. Both efficiencies.

:::answer
$\eta_{Ah}=96/120=80\%$; $\eta_{Wh}=1152/1680=68.6\%$.
:::

**5.** <span class="tag">IES</span> Practice. 24 cells (2 V, 0.02 Ω) are arranged to give maximum current into 0.12 Ω. Arrangement?

:::answer
$R=n_sr/n_p$ with $n_sn_p=24$: $n_s/n_p=6$, so $n_s=12$, $n_p=2$. $I=24/0.24=100$ A.
:::

**6.** <span class="tag">ISRO</span> Practice. A 48 V, 100 Ah bank at 80% DoD and 90% inverter efficiency supplies 600 W. Backup time.

:::answer
$48\times100\times0.8\times0.9/600=5.76$ h.
:::

**7.** <span class="tag">PSC / KSEB</span> Practice. A cell reads 1.5 V open and 1.2 V with 2 A. Internal resistance.

:::answer
0.15 Ω.
:::

**8.** <span class="tag">GATE</span> Practice. How many 2 V lead–acid cells for a 220 V station battery, allowing discharge to 1.8 V per cell with at least 198 V at the end?

:::answer
$198/1.8=110$ cells.
:::

## Concept questions

**Why does specific gravity show the state of a lead–acid cell but not of a Ni–Cd cell?**

:::answer
Lead–acid consumes acid on discharge; the Ni–Cd electrolyte takes no net part.
:::

**Why is the watt-hour efficiency lower than the ampere-hour efficiency?**

:::answer
Charging voltage is above discharging voltage because of the drop in internal resistance and polarisation.
:::

**Why is a battery used for substation tripping supply?**

:::answer
Breakers must operate exactly when the AC supply may have collapsed.
:::

**Why should unlike cells not be paralleled?**

:::answer
The stronger drives a circulating current into the weaker.
:::
