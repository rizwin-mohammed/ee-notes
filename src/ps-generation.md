# Power generation

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $Q_w$, $H_w$, $\eta$ | water discharge (m³/s), head (m), efficiency |
| $N_s$ | specific speed |
| CV | calorific value |
| heat rate | fuel heat per kWh generated |

## The idea first

Nearly every station spins a turbine; they differ in what pushes it and how quickly the push can be changed. Cheap-to-run, slow plants carry the base load; flexible ones carry the peaks.

## Comparing the main plant types

| | Hydro | Thermal (coal) | Nuclear | Gas turbine |
|---|---|---|---|---|
| Energy source | stored water (renewable) | coal | fission | natural gas or liquid fuel |
| Capital cost per kW | high (civil works) | moderate | very high | low |
| Running cost | very low | high | low | highest fuel cost |
| Start-up | minutes | hours | days | minutes |
| Usual duty | peak or base | base | base | peak |
| Site | where head and water exist | near coal, water, rail | away from dense population, near cooling water | near fuel supply and load |

## Hydroelectric plants

{{fig:hydro|Main parts of a hydro station.}}

Hydro stations are usually far from load centres, in hill regions. Water is not consumed as a fuel, the plant has a very long physical life, and reservoirs also serve irrigation and flood control. Output is seasonal. Hydro supplied about 14% of the world's electricity in 2025 (Ember), a share that has been falling as other sources grow.

:::derive Water power
1. Mass flow $=\rho Q$
2. It falls through head $H$
3. Power $=\rho QgH$ watts
4. Multiply by efficiency $\eta$
:::

:::result
$$P=\eta\,\rho gQH\ \text{W}=9.81\,\eta QH\ \text{kW}\quad(Q\text{ in m³/s, }H\text{ in m})$$
:::

**Dams**

| Type | How it holds water |
|---|---|
| Gravity | its own weight |
| Buttress | a thin face supported on the downstream side by buttresses |
| Arch | curved in plan, convex towards the water; transfers load to the valley walls |
| Earth or rock fill | embankment with an impervious core; base very wide compared with height |

**Water passage parts**

- **Boom and trash rack:** keep out ice, timber and debris.
- **Penstock:** steel or reinforced-concrete pressure pipe to the turbine.
- **Surge tank:** absorbs water hammer when load changes suddenly.
- **Draft tube:** expanding outlet of a reaction turbine. It converts exit kinetic energy back into pressure head and so lets the turbine use the head down to the tail race.
- **Cavitation:** where local pressure falls too low (near vapour pressure), bubbles form and collapse on the blades, pitting them. Runner outlets and draft tube inlets are the sensitive places.

**Turbines**

| Turbine | Type | Head | Flow | Specific speed |
|---|---|---|---|---|
| Pelton | impulse, runner in air at atmospheric pressure | high (above about 250 m) | low | low |
| Francis | reaction, runner submerged | medium (about 30–450 m) | medium | medium |
| Kaplan / propeller | reaction, submerged; Kaplan has movable blades | low (below about 60 m) | high | high |

Head ranges overlap and differ between books. Specific speed: $N_s=N\sqrt P/H^{5/4}$.

**Pumped storage** pumps water up at night and generates at the peak.

## Thermal (steam) plants

{{fig:thermal|Coal-fired Rankine cycle.}}

**Where the heat goes.** By far the largest loss is the **condenser**, around half of the fuel energy: the cycle must reject heat. Boiler and stack losses are roughly 10–15%; alternator losses are only about 1–2%.

**Efficiency.** Old sub-critical units run near 30%; modern supercritical and ultra-supercritical units reach the low to mid 40s. (Figures near 50% apply to the best advanced designs or to combined cycles.)

- Raising steam **temperature** improves efficiency steadily; raising **pressure** also helps but with diminishing returns. Both cost more in materials.
- Lowering **condenser pressure** (to about 0.1 kg/cm² absolute) helps.
- **Supercritical:** above 221 bar (22.1 MPa) and 374 °C water turns to steam without boiling; no drum is needed. Steam at about 540–600 °C. Better efficiency means less coal and CO₂ per unit.
- **Reheat:** steam returns to the boiler between turbine stages, reducing moisture in the last blades.
- **Regeneration:** bled steam heats feed water.

**Auxiliaries**

| Part | Job |
|---|---|
| Economiser | flue gas heats feed water (used on high-pressure, high-load-factor plants; tubes need regular cleaning) |
| Air preheater | flue gas heats combustion air |
| Superheater | dries and superheats steam |
| Electrostatic precipitator | removes fly ash |
| Condenser | creates vacuum and recovers condensate |
| Deaerator | removes dissolved oxygen |

**Boilers.** *Fire-tube:* hot gas inside tubes, small capacity and pressure. *Water-tube:* water inside tubes, higher pressure and capacity, faster steaming, safer. *Once-through:* supercritical. Furnaces are lined with refractories (fire clay, silica, kaolin) that keep shape and strength when hot.

### Steam turbines, condensers and coal sums <span class="tag">PSC / KSEB</span>

| | Impulse turbine | Reaction turbine |
|---|---|---|
| pressure drop | only in the fixed nozzles | in fixed and moving blades |
| pressure across a moving row | constant | falls |
| blade shape | symmetrical | aerofoil |
| speed of steam | very high | moderate |

**Condenser:** turns exhaust steam back into feed water and keeps the back pressure low. In a *surface* condenser steam and cooling water do not mix (condensate is re-used); in a *jet* condenser they do.

**Coal ranks**, rising in carbon and calorific value: peat, lignite, sub-bituminous, bituminous, anthracite.

:::derive Coal burnt per year
1. Electrical energy $E$ (kWh) $=$ maximum demand $\times$ load factor $\times 8760$
2. Heat needed $=860E/\eta_{overall}$ kcal
3. Coal mass $=\text{heat}/\text{calorific value}$
:::

:::answer

**Reference equations:**

- Annual energy $E=P_{max}\times LF\times8760$ (kWh), where $P_{max}$ is the maximum demand (kW) and $LF$ the load factor (average/maximum).
- Heat required $=\dfrac{E\times860}{\eta}$ kcal, because $1$ kWh $=860$ kcal and $\eta$ is the overall efficiency.
- Coal $=\dfrac{\text{heat}}{\text{calorific value}}$.

Data: $P_{max}=100$ MW, $LF=0.5$, $\eta=0.30$, CV $=5000$ kcal/kg.

1. $E=100\times10^3\times0.5\times8760=4.38\times10^8$ kWh.
2. Heat $=\dfrac{4.38\times10^8\times860}{0.3}=1.256\times10^{12}$ kcal.
3. Coal $=\dfrac{1.256\times10^{12}}{5000}=2.51\times10^8$ kg $=\mathbf{251\,000}$ tonnes per year.
4. Check: about $0.57$ kg of coal per kWh: $\dfrac{2.51\times10^8}{4.38\times10^8}=0.573$ kg/kWh, typical for a $30\%$ plant with 5000 kcal/kg coal ✓.
:::

## Nuclear plants

{{fig:nuclear|Indirect cycle: the reactor heats a coolant, which raises steam in a heat exchanger.}}

A heavy nucleus absorbs a neutron and splits, releasing about 200 MeV and two or three neutrons. A **critical mass** keeps the chain going: for a bare sphere roughly 50 kg of U-235 or 10 kg of Pu-239, much less with a reflector.

- **Fissile** (splits with slow neutrons): U-233, U-235, Pu-239. Only U-235 occurs naturally (0.7% of uranium).
- **Fertile** (becomes fissile after capturing a neutron): U-238 → Pu-239, Th-232 → U-233.

| Component | Role | Materials |
|---|---|---|
| Fuel | fission | natural or enriched uranium |
| Moderator | slows neutrons to thermal speed | light water, heavy water, graphite, beryllium |
| Control rods | absorb neutrons | boron, cadmium, hafnium |
| Coolant | removes heat | water, heavy water, CO₂, helium, liquid sodium |
| Reflector | returns escaping neutrons | graphite, beryllium, water |
| Shield | stops radiation | concrete, steel, lead |

A good coolant is non-toxic, non-corrosive, stable under radiation and heat, and transfers heat well.

**Reactor classifications**

- By neutron energy: *thermal* (moderated, easy to control, long neutron lifetime, large core, low power density) or *fast* (no moderator, compact, hard to cool, can **breed**).
- By purpose: power, production (fertile → fissile), research.
- By fuel arrangement: *homogeneous* (fuel and moderator a fluid mixture, can be refuelled and reprocessed while running) or *heterogeneous*; *one-region* (fissile and fertile mixed) or *two-region*.
- By cooling: *direct* cycle (BWR: steam raised in the core) or *indirect* (PWR, PHWR).
- India's three-stage programme: PHWR (natural uranium) → fast breeder (plutonium) → thorium.

Fuel weight is tiny, so transport cost is small and the plant needs little land; it is run as a base-load station. Cost is dominated by capital. Modern design lives are 40–60 years.

## Gas turbine and combined cycle

{{fig:gasturbine|Open-cycle gas turbine (Brayton cycle).}}

Quick to erect and to start, no boiler or condenser, little water. The **compressor absorbs about two thirds** of the turbine's output, so simple-cycle efficiency is modest.

- **Regeneration:** exhaust heats compressed air before the combustor, saving fuel.
- **Intercooling:** cooling between compressor stages reduces compression work.
- **Reheating:** more work from a second turbine stage.
- **Closed cycle:** the working fluid (air, helium, hydrogen) is heated through a heat exchanger and stays clean, so solid fuel can be used.
- **Combined cycle:** exhaust raises steam for a second turbine; efficiency about 55–60%.

## Water data curves and nuclear chain reaction <span class="tag">PSC / KSEB</span> <span class="tag">IES</span>

| Curve | Axes | Read from it |
|---|---|---|
| **hydrograph** | river flow against time (in time order) | maximum, minimum and mean flow |
| **flow duration curve** | flow against percentage of time it is equalled or exceeded | dependable flow and firm power; area = total water |
| **mass curve** | cumulative volume against time | required storage: the largest vertical gap between the curve and a line of uniform demand |

The slope of the mass curve at any point is the flow rate. **Spillway** passes flood water safely over or around the dam.

**Multiplication factor** $k$ = neutrons in one generation ÷ neutrons in the preceding one. $k<1$ subcritical (dies out), $k=1$ **critical** (steady power), $k>1$ supercritical (rising power, only while raising output). The **critical mass** is the least fissile mass that can keep $k=1$.

## Economics

:::derive
1. Fixed part: land, top staff
2. Demand part: follows installed size (kW)
3. Energy part: fuel (kWh)
4. Divide total by units generated
5. Higher load factor: lower cost per unit
:::

:::result
$$\text{Annual cost}=\underbrace{a}_{\text{fixed}}+\underbrace{b\cdot\text{kW}}_{\text{semi-fixed (demand)}}+\underbrace{c\cdot\text{kWh}}_{\text{running}}$$
:::

*Fixed:* interest, depreciation, taxes, insurance, senior salaries. *Running:* fuel, maintenance, operating staff, waste disposal. A higher load factor spreads fixed cost over more units.

**Depreciation:** straight line, $(\text{cost}-\text{salvage})/\text{life}$ per year; sinking fund, $A=(P-S)\dfrac{r}{(1+r)^n-1}$.

**Load duration curve** orders the load from highest to lowest over a period; its area is the energy. Base plants fill the bottom, peak plants the top.

## Key points

- Load factor = average/maximum demand. Demand factor = maximum demand/connected load (≤1). Diversity factor = sum of individual maxima/system maximum (≥1).
- Plant capacity factor = average/installed capacity. Plant use factor = energy/(capacity × hours run). Reserve = capacity − maximum demand.
- Base load: nuclear, large thermal, run-of-river. Peak load: hydro with storage, pumped storage, gas turbine.
- Hydro power $P=9.81\,\eta QH$ kW. Turbines: Pelton (high head), Francis (medium), Kaplan (low). Specific speed rises in that order.
- Thermal cycle: Rankine; gas turbine: Brayton. Economiser heats feed water; air preheater heats air; superheater dries steam.
- Nuclear: fuel, moderator (slows neutrons), control rods (cadmium, boron absorb them), coolant.

## Scaling and proportionality

| Change | Effect |
|---|---|
| head doubled, same discharge | power $\times2$ |
| wind speed doubled | power $\times8$ |
| rotor diameter doubled | power $\times4$ |

## Practice numericals

**1.** Head 100 m, flow 50 m³/s, overall efficiency 85%. Find output.

:::answer
**Reference equation** (hydro power):
$$P=\rho g\,Q\,H\,\eta\quad(\text{W})$$

- $\rho=1000$ kg/m³ water density, $g=9.81$ m/s², $Q$ flow (m³/s), $H$ net head (m), $\eta$ overall efficiency.
- **Why:** water of mass flow $\rho Q$ falling through $H$ loses potential energy at the rate $\rho QgH$; only the fraction $\eta$ becomes electrical power.

1. $P=1000\times9.81\times50\times100\times0.85$.
2. $=4.17\times10^7$ W $=$ **41.7 MW**.
:::

**2.** A plant with 40 MW maximum demand and 60% load factor: annual energy?

:::answer
**Reference equation:**
$$\text{Load factor}=\frac{\text{energy in a period}}{\text{max demand}\times\text{hours}}\ \Rightarrow\ E=\text{MD}\times\text{LF}\times\text{hours}$$
1. $E=40\ \text{MW}\times0.6\times8760\ \text{h}=210\,240$ MWh.
2. That is **210 GWh** per year (average load $=24$ MW).
:::

## More worked numericals

**A.** <span class="tag">PSC / KSEB</span> Practice. $Q_w=10$ m³/s, head 100 m, efficiency 0.85. Power.

:::answer
**Reference equation:** $P=\rho gQH\eta$ (in kW: $P=9.81\,Q\,H\,\eta$ with $Q$ in m³/s and $H$ in m, since $\rho g=9.81$ kN/m³).

1. $P=9.81\times10\times100\times0.85$.
2. $=$ **8338 kW** $\approx$ 8.34 MW.
:::

**B.** <span class="tag">GATE</span> Practice (NAT). A station of 100 MW peak, load factor 0.6. Energy in a year.

:::answer
**Reference equation:** annual energy $=$ peak demand × load factor × 8760 h.

1. Average load $=100\times0.6=60$ MW.
2. $E=60\times8760=$ **525 600 MWh** (525.6 GWh).
:::

**C.** <span class="tag">IES</span> Practice. Overall efficiency 30%, coal of 20 MJ/kg. Coal per kWh.

:::answer
**Reference equations:**
$$1\ \text{kWh}=3.6\ \text{MJ},\qquad\eta=\frac{\text{electrical energy out}}{\text{heat energy in}}$$
1. Heat needed for 1 kWh: $\dfrac{3.6}{0.30}=12$ MJ.
2. Coal $=\dfrac{12\ \text{MJ}}{20\ \text{MJ/kg}}=$ **0.6 kg per kWh**.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. Maximum demand 80 MW, average 48 MW, installed 100 MW. Load and capacity factors?

:::answer
**Reference equations:**
$$\text{LF}=\frac{\text{average demand}}{\text{maximum demand}},\qquad\text{CF}=\frac{\text{average demand}}{\text{installed capacity}}$$
1. LF $=\dfrac{48}{80}=$ **0.6**.
2. CF $=\dfrac{48}{100}=$ **0.48**.
:::

**Q.** <span class="tag">PSC / KSEB</span> Practice. Wind turbine, rotor diameter 40 m, wind 10 m/s, air 1.2 kg/m³, $C_p=0.4$. Power?

:::answer
**Reference equations** (wind power):
$$P=\tfrac12\rho Av^3C_p,\qquad A=\frac{\pi D^2}4$$

- **Why.** Kinetic energy of the air mass $m=\rho Av\,t$ passing in time $t$ is $\tfrac12mv^2$; per second that is $\tfrac12\rho Av^3$.
- The rotor can extract only the fraction $C_p$ (the Betz limit is $16/27=0.593$).

1. $A=\dfrac{\pi\times40^2}{4}=1256.6$ m².
2. $v^3=10^3=1000$.
3. $P=0.5\times1.2\times1256.6\times1000\times0.4=301\,593$ W $=$ **301.6 kW**.
:::

**R.** <span class="tag">IES</span> Practice. Specific speed $N\sqrt P/H^{5/4}$ with $N=300$ rpm, $P=8100$ kW, $H=81$ m?

:::answer
**Reference equation** (specific speed of a turbine, with $N$ in rpm, $P$ in kW, $H$ in m):
$$N_s=\frac{N\sqrt P}{H^{5/4}}$$
It is the speed of a geometrically similar turbine that gives 1 kW at 1 m head, and so classifies the turbine type.

1. $\sqrt P=\sqrt{8100}=90$.
2. $H^{5/4}=81^{1.25}=81\times81^{0.25}=81\times3=243$.
3. $N_s=\dfrac{300\times90}{243}=$ **111**.
4. Ranges: Pelton about 10 to 60, Francis about 60 to 300, Kaplan about 300 to 1000. So 111 is a **Francis** turbine.
:::

## Interview questions

**Why can a thermal plant not reach 100% efficiency even with no friction?**

:::answer

- **Reasoning with the equation.** The second law says a heat engine taking heat $Q_h$ at $T_h$ must reject some heat $Q_c$ at $T_c$ to a cold sink.
- The best possible (Carnot) efficiency is
$$\eta_{max}=1-\frac{T_c}{T_h}$$
1. Example: steam at 540 °C ($T_h=813$ K) and condenser at 35 °C ($T_c=308$ K): $\eta_{max}=1-\dfrac{308}{813}=62\%$.
2. $\eta=100\%$ would need $T_c=0$ K or $T_h=\infty$, both impossible. Real plants reach about 40 % because of this limit plus friction, boiler and other losses.
:::

**Why is a Pelton runner not submerged?**

:::answer
**Reasoning.**

1. In an impulse turbine, the nozzle converts the whole available head into kinetic energy of a free jet at **atmospheric pressure** ($v=C_v\sqrt{2gH}$). The jet strikes the buckets, which turn at constant pressure.
2. If the runner were submerged, water around it would act as a viscous fluid: the buckets would have to push water against drag, the free jet would be quenched and the energy transfer would no longer be by momentum change of a free jet.
3. So the runner is kept in air, above the tail-race level, with the casing only guarding against splash. (A reaction turbine, such as Francis or Kaplan, runs full of water because the pressure drop occurs in the runner.)
:::

**Why is nuclear plant run at base load?**

:::answer
**Reasoning.**

1. **Cost structure.** A nuclear station has very high capital cost (fixed, paid regardless of output) and a very low fuel cost per kWh. To spread the capital cost, it must generate as many kWh as possible, so it is run flat out as base load.
2. **Xenon poisoning.** After a power decrease, xenon-135 (a strong neutron absorber) builds up for several hours because iodine-135 keeps decaying, and reactivity falls. Fast changes in power are therefore hard to follow.
3. **Slow response and thermal stress.** Fuel and the steam system limit the rate of change in power.
4. So fast-changing load is left to hydro, gas and pumped storage.
:::

**Why is a surge tank used?**

:::answer
**Reasoning.**

1. A long penstock holds a large mass of moving water. If the turbine gates close quickly, the water's momentum is stopped suddenly, and a pressure wave (**water hammer**) travels up the pipe. The pressure rise is $\Delta p=\rho a\Delta v$ ($a$ = wave speed, about 1000 m/s).
2. A surge tank is an open tank connected at the end of the tunnel, near the turbine. It gives a free surface near the turbine, so the pressure wave reflects there and the long tunnel only sees slow level oscillations (a few minutes' period).
3. On a sudden load increase it **supplies** water to the turbine while the long tunnel accelerates; on load rejection it **absorbs** the surplus.
:::

**Why does combined cycle raise efficiency?**

:::answer

- **Reasoning with the equation.** A gas turbine (Brayton cycle, efficiency $\eta_g$) exhausts gas at 500 to 600 °C, much heat that would be wasted.
- A heat-recovery boiler uses it to raise steam for a steam turbine (Rankine, $\eta_s$ on the recovered heat).
- The overall efficiency is
$$\eta_{cc}=\eta_g+(1-\eta_g)\,\eta_s$$
1. Example: $\eta_g=0.38$, $\eta_s=0.30$: $\eta_{cc}=0.38+0.62\times0.30=0.57$.
2. Both cycles run across a wide temperature range (high $T_h$ of the gas turbine, low $T_c$ of the steam condenser), so the combined plant approaches the Carnot limit more closely than either one alone. Real plants reach 55 to 60 %.
:::

**Why is a pumped-storage station useful though it loses energy?**

:::answer
**Reasoning with an example.**

1. At night the system has surplus cheap base-load energy. The station pumps water uphill; at the peak it releases the water through the turbines.
2. Round-trip efficiency is about 70 to 80 %, so for 1 kWh bought, 0.75 kWh is sold.
3. Example: buying at 3 per kWh off-peak and selling at 8 per kWh at the peak gives $0.75\times8-3=3$ per kWh bought: a profit even after losses.
4. Further benefits: thermal and nuclear plants can run steadily at high efficiency, the station starts in seconds, and it helps with frequency regulation and black start.
:::
