# Basics: complex power, per unit, load factors

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $S=P+jQ=VI^*$ | complex power; $Q>0$ for lagging load |
| $V$, $I$ | RMS phasors |
| pu, $S_b$, $V_b$, $Z_b$ | per unit and its bases |
| MD, LF, DF, PCF | maximum demand, load, diversity, plant capacity factors |

Three-phase bases are three-phase MVA and line-to-line kV.

## The idea first

Real power does useful work; reactive power only shuttles energy to and from magnetic and electric fields, yet it loads every conductor. Per unit removes turns ratios so a whole network with many voltage levels solves like one circuit.

## Instantaneous, real and reactive power

With $v=V_m\sin\omega t$ and $i=I_m\sin(\omega t-\phi)$, and $V,I$ rms:

:::derive Derivation
1. $v=V_m\sin\omega t$, $i=I_m\sin(\omega t-\phi)$
2. $p=vi=\dfrac{V_mI_m}{2}[\cos\phi-\cos(2\omega t-\phi)]$
3. Expand $\cos(2\omega t-\phi)$
4. $p=VI\cos\phi(1-\cos2\omega t)-VI\sin\phi\sin2\omega t$
:::

:::result
$$p(t)=P(1-\cos2\omega t)-Q\sin2\omega t,\qquad P=VI\cos\phi,\quad Q=VI\sin\phi$$
:::

$P$ is the average energy flow. $Q$ is the amplitude of the part that swings back and forth to build up fields.

{{fig:ptriangle|The power triangle for a lagging load.}}

$$S=VI^*=P+jQ,\qquad |S|=\sqrt{P^2+Q^2},\qquad\text{pf}=P/|S|$$

The conjugate makes the angle $\theta_v-\theta_i$, which does not depend on the time reference. An inductor **absorbs** $+Q$; a capacitor **supplies** $Q$.

Balanced three phase: $S=3V_{ph}I_{ph}^*$, $P=\sqrt3V_LI_L\cos\phi$. The total instantaneous power is constant, so motor torque has no double-frequency ripple.

## Power-factor correction: why, how, how far

A motor or transformer needs reactive power to set up its magnetic field. If that $Q$ comes from the power station, it travels through every alternator, transformer and line on the way, using up current capacity while doing no useful work. A capacitor beside the load supplies it locally: the field energy shuttles between capacitor and motor instead of along the line.

{{fig:pfcflow|The capacitor does not reduce the load's Q. It shortens the path Q travels.}}

{{fig:pfcphasor|The capacitor current cancels part of the lagging current; the useful component I cos φ is unchanged.}}

### What low power factor costs, and why

$$I=\frac{P}{\sqrt3\,V\cos\phi}$$

For the same useful power, current rises as pf falls, and everything that depends on current suffers:

| Effect | Relation | Reason |
|---|---|---|
| Copper loss | $\propto I^2\propto1/\cos^2\phi$ | heating depends on total current |
| Equipment rating | $S=P/\cos\phi$ | insulation fixes V, heating fixes I, so machines are rated in kVA |
| Voltage drop | $I(R\cos\phi+X\sin\phi)$ | in lines $X$ is large, so the lagging part drops the most voltage |
| Conductor size | larger | must carry the extra current |
| Tariff | kVA demand charge or penalty | the supplier passes the cost on |

:::derive Capacitor size
1. Active power $P$ is unchanged
2. Before: $Q_1=P\tan\phi_1$
3. After: $Q_2=P\tan\phi_2$
4. Capacitor supplies $Q_c=Q_1-Q_2$
5. Also $Q_c=V^2\omega C$, which gives $C$
:::

:::result
$$Q_c=P(\tan\phi_1-\tan\phi_2),\qquad C_{ph}=\frac{Q_{c,ph}}{\omega V_{ph}^2}$$
:::

**Example.** 500 kW from 0.6 to 0.9 lagging: $Q_c=424.5$ kvar. Current falls to $0.6/0.9=67\%$, line loss to $44\%$, and demand from 833 to 556 kVA.

A delta bank needs one third of the capacitance of a star bank, because each capacitor sees line voltage and $Q\propto V^2C$. Its insulation must then withstand line voltage.

### Why not correct to unity?

The reactive current left is $I\sin\phi$; near unity, a large extra capacitor buys very little current reduction. Over-correction at light load gives a leading pf and a voltage rise. So there is an economic optimum.

:::derive Most economical power factor
1. Demand charge: $A$ per kVA per year
2. Capacitor cost: $B$ per kvar per year
3. Cost $=AP\sec\phi_2+BP(\tan\phi_1-\tan\phi_2)$
4. Differentiate: $A\sec\phi_2\tan\phi_2-B\sec^2\phi_2=0$
5. So $\sin\phi_2=B/A$
:::

:::result
$$\sin\phi_2=\frac BA$$
It does not depend on the original power factor.
:::

### Ways of doing it

| Method | Note |
|---|---|
| Static capacitors | cheap, little loss; output falls as $V^2$; switched in steps |
| Synchronous condenser | over-excited motor on no load; smooth control, costly |
| Phase advancer | supplies exciting current to the rotor of an induction motor |
| SVC / STATCOM | fast, for fluctuating loads |

A capacitor switched with a motor should be smaller than the motor's no-load vars, or the motor can self-excite after switch-off.

## Per-unit system

Choose $S_B$ (three-phase) and $V_B$ (line-to-line):

$$I_B=\frac{S_B}{\sqrt3V_B},\qquad Z_B=\frac{V_B^2}{S_B}\ \ (\text{kV}^2/\text{MVA}=\Omega)$$

:::derive
1. Ohmic value is the same on any base
2. $Z_\Omega=Z_{pu,old}\dfrac{V_{old}^2}{S_{old}}$
3. Also $Z_\Omega=Z_{pu,new}\dfrac{V_{new}^2}{S_{new}}$
4. Equate and solve for $Z_{pu,new}$
:::

:::result Change of base
$$Z_{new}=Z_{old}\,\frac{S_{B,new}}{S_{B,old}}\left(\frac{V_{B,old}}{V_{B,new}}\right)^2$$
:::

**Why a transformer disappears.** Take base voltages in the turns ratio $n$. Then $Z_{B2}=Z_{B1}/n^2$ and the impedance itself refers as $Z_2=Z_1/n^2$, so $Z_2/Z_{B2}=Z_1/Z_{B1}$.

## Three-winding transformer

Primary P, secondary S and tertiary T on one core. Each pair has its own leakage impedance, so it is drawn as a **star of three impedances**.

{{fig:threew|Three windings and their per-unit equivalent.}}

**Three short-circuit tests**, all converted to one common MVA base:

| Test | Short | Open | Measures |
|---|---|---|---|
| 1 | S | T | $Z_{ps}=Z_p+Z_s$ |
| 2 | T | S | $Z_{pt}=Z_p+Z_t$ |
| 3 | T | P | $Z_{st}=Z_s+Z_t$ |

:::derive How the three branch impedances are found
1. Add all three tests: $Z_{ps}+Z_{pt}+Z_{st}=2(Z_p+Z_s+Z_t)$
2. Halve: $Z_p+Z_s+Z_t=\tfrac12(Z_{ps}+Z_{pt}+Z_{st})$
3. Subtract test 3 ($Z_s+Z_t$): this leaves $Z_p$
4. Subtract test 2 ($Z_p+Z_t$): this leaves $Z_s$
5. Subtract test 1 ($Z_p+Z_s$): this leaves $Z_t$
:::

:::result
$$Z_p=\tfrac12(Z_{ps}+Z_{pt}-Z_{st}),\quad Z_s=\tfrac12(Z_{ps}+Z_{st}-Z_{pt}),\quad Z_t=\tfrac12(Z_{pt}+Z_{st}-Z_{ps})$$
:::

**Memory rule:** add the two tests that contain the winding, subtract the one that does not, halve.

**Example.** $Z_{ps}=0.10$, $Z_{pt}=0.14$, $Z_{st}=0.06$ pu gives $Z_p=0.09$, $Z_s=0.01$, $Z_t=0.05$. Check: $Z_p+Z_s=0.10$.

- One branch may come out slightly negative. It is a feature of the equivalent, not a real negative reactance.
- Change of base first: ratings of the three windings usually differ.
- Uses of the tertiary (delta): path for third-harmonic current, supplying auxiliaries, connecting capacitors or a synchronous condenser.

## Off-nominal tap changing transformer

**Nominal** ratio is the one already absorbed by the base voltages. A tap away from it leaves an extra ratio $a:1$ that must stay in the circuit.

{{fig:offtap|Ideal tap with series admittance, and the π circuit that replaces it.}}

:::derive π equivalent (tap on side p)
1. Voltage after the ideal tap: $V_x=V_p/a$
2. Current into q: $I_q=y\,(V_q-V_p/a)$
3. Current through y from the tap side: $-I_q=y\,(V_p/a-V_q)$
4. An ideal transformer keeps power, so $I_p=-I_q/a$
5. $I_p=\dfrac{y}{a^2}V_p-\dfrac{y}{a}V_q$
6. $I_q=-\dfrac{y}{a}V_p+y\,V_q$
7. Series element = minus the off-diagonal term: $y/a$
8. Shunt at p $=Y_{pp}-y/a=y(1-a)/a^2$
9. Shunt at q $=Y_{qq}-y/a=y(a-1)/a$
:::

:::result
$$Y_{pp}=\frac{y}{a^2},\quad Y_{qq}=y,\quad Y_{pq}=Y_{qp}=-\frac ya$$
:::

- $a=1$: both shunts vanish and only $y$ remains.
- The two shunts have opposite signs: one acts like a capacitor, the other like a reactor.
- In $Y_{bus}$ only the entries for buses p and q change.
- Tap changing moves **reactive power** and voltage magnitude. A phase-shifting transformer moves real power and makes $Y_{bus}$ unsymmetrical.

**Example.** $y=-j10$, $a=1.05$: series $-j9.52$, shunt at p $+j0.454$, shunt at q $-j0.476$.

## Load curves and tariff factors

| Factor | Definition | Value |
|---|---|---|
| Load factor | average load / maximum demand | ≤ 1 |
| Demand factor | maximum demand / connected load | ≤ 1 |
| Diversity factor | sum of individual maxima / maximum of the group | ≥ 1 |
| Plant capacity factor | energy generated / (capacity × **all** hours of the period) | ≤ 1 |
| Plant use factor | energy generated / (capacity × hours the plant **actually ran**) | ≤ 1 |

A high load factor and high diversity factor both lower the cost per unit.

### Diversity factor, explained

Consumers do not reach their own maximum at the same moment.

| Consumer | Own maximum | Time |
|---|---|---|
| Workshop | 40 kW | 10 am |
| Office | 60 kW | 2 pm |
| Homes | 50 kW | 8 pm |

- Sum of individual maxima $=150$ kW.
- But the station never sees all three peaks together. Suppose its highest load is 100 kW.
- Diversity factor $=150/100=1.5$.
- The station needs only about 100 kW of plant, not 150 kW. So a **higher** diversity factor means cheaper supply.
- It can never be below 1. It equals 1 only if all peaks coincide.
- Coincidence factor $=1/$diversity factor.

### Capacity factor and use factor are not the same

A 100 MW plant runs **6000 h** in a year (idle for 2760 h) and generates 360,000 MWh.

| | Calculation | Value |
|---|---|---|
| Capacity factor | $360000/(100\times8760)$ | 0.41 |
| Use factor | $360000/(100\times6000)$ | 0.60 |

- Capacity factor asks: how much of the plant's whole-year ability was used?
- Use factor asks: while it was running, how heavily was it loaded?
- They are equal only if the plant runs all 8760 h.

## ZIP load model

Real loads change their power when voltage changes. ZIP splits a load into three parts:

| Part | Meaning | Power varies as | Examples |
|---|---|---|---|
| **Z** | constant impedance | $V^2$ | heaters, incandescent lamps |
| **I** | constant current | $V$ | some discharge lighting (approximately) |
| **P** | constant power | does not vary | motor drives, electronic supplies |

:::result
$$P=P_0\left[a_1\left(\frac{V}{V_0}\right)^2+a_2\left(\frac{V}{V_0}\right)+a_3\right],\qquad a_1+a_2+a_3=1$$
:::

:::why The coefficients add up to 1
1. $P_0$ is the power at rated voltage $V_0$
2. At $V=V_0$ every voltage ratio equals 1
3. The bracket becomes $a_1+a_2+a_3$
4. The model must give $P=P_0$ there
5. So the sum is exactly 1: the coefficients are **shares** of the rated load
6. A sum of 0.9 or 1.1 would predict the wrong power at rated voltage
:::

**Example.** 50% Z, 20% I, 30% P at $V=0.95$ pu: $P/P_0=0.5(0.9025)+0.2(0.95)+0.3=0.941$.

Reactive power has the same form with its own three coefficients.

## Key points

- $S=VI^*$: lagging load gives $+Q$.
- Three-phase power $\sqrt3V_LI_L\cos\phi$ is constant in time when balanced.
- Two-wattmeter: $W_1+W_2=P$, $\tan\phi=\sqrt3(W_1-W_2)/(W_1+W_2)$. At pf 0.5 one reads zero; below 0.5 one is negative.
- Load models: constant Z ($P\propto V^2$), constant I ($\propto V$), constant power.
- Same length, power and loss, conductor volume $\propto1/(V^2\cos^2\phi)$.
- $Z_{pu}$ is proportional to MVA base and inversely to kV² base.

## Scaling and proportionality

| Change | Effect |
|---|---|
| pf from $\cos\phi_1$ to $\cos\phi_2$ at same $P$ | line loss $\times(\cos\phi_1/\cos\phi_2)^2$ |
| new base MVA | $Z_{pu}\times S_{new}/S_{old}$ |
| new base kV | $Z_{pu}\times(V_{old}/V_{new})^2$ |

## Practice numericals

**1.** Base impedance for 100 MVA, 11 kV?

:::answer
$11^2/100=1.21$ Ω.
:::

**2.** A generator reactance is 0.2 pu on 50 MVA, 11 kV. Find it on 100 MVA, 10 kV.

:::answer
$0.2\times(100/50)\times(11/10)^2=0.484$ pu.
:::

**3.** A 500 kW load at 0.6 lag is to be raised to 0.9 lag. Find the capacitor rating.

:::answer
$Q_c=500(\tan53.13^\circ-\tan25.84^\circ)=500(1.3333-0.4843)=424.5$ kvar.
:::

**4.** A station of 60 MW installed capacity has 40 MW maximum demand and generates 175,200 MWh a year. Find load factor and capacity factor.

:::answer
Average load $=175200/8760=20$ MW. Load factor $=0.5$, capacity factor $=0.333$.
:::

## Symmetrical component power

:::derive Three-phase power from sequence quantities
1. $S=V_{abc}^T\,I_{abc}^*$
2. Put $V_{abc}=AV_{012}$ and $I_{abc}=AI_{012}$
3. Transpose rule: $(AV)^T=V^TA^T$
4. $S=V_{012}^T\,(A^TA^*)\,I_{012}^*$
5. $A^TA^*=3U$, where $U$ is the identity matrix
6. So $S=3(V_0I_0^*+V_1I_1^*+V_2I_2^*)$
:::

:::result
$$S_{3\phi}=3\,(V_0I_0^*+V_1I_1^*+V_2I_2^*)$$
:::

## Choosing bases across transformers

Pick $S_B$ once for the whole system and one $V_B$ in one zone. Every other zone's $V_B$ follows from transformer **rated** voltage ratios, not from the equipment rating there. Then convert every reactance with the change-of-base formula. A line in ohms becomes $X_{pu}=X_\Omega S_B/V_B^2$.

## Past exam questions (worked)

<span class="tag">IES 2015</span> A plant takes 100 kVA at 0.6 lagging. A 10 kW synchronous motor running at 0.5 leading is added. Find the overall pf. What motor pf would raise it to 0.9 lagging?

:::answer
Plant: $60+j80$. Motor: $10-j17.32$. Total $70+j62.68$, pf $=0.745$ lag.
For 0.9 lag: $Q=70\tan25.84^\circ=33.9$, so the motor supplies $46.1$ kvar. Motor pf $=10/\sqrt{10^2+46.1^2}=0.212$ leading.
:::

<span class="tag">GATE 2010 · EE</span> Two buses with voltages $100\angle30^\circ$ V and $100\angle0^\circ$ V are joined by $j5$ Ω. Find P and Q supplied by bus 1.

:::answer
$P=\dfrac{100\times100}{5}\sin30^\circ=1000$ W. $Q=\dfrac{100^2}{5}-\dfrac{100^2}{5}\cos30^\circ=268$ var.
:::

<span class="tag">IES 2013</span> A 400 V, three-phase star motor takes 20 A at 0.8 lagging (50 Hz). Find the capacitance per phase of a delta bank for unity pf, and the new line current.

:::answer
$Q=\sqrt3(400)(20)(0.6)=8314$ var, $2771$ var per delta phase. $C=2771/(314.16\times400^2)=55.1$ µF. New current $=20\times0.8=16$ A.
:::

## Further numericals

**P.** <span class="tag">PSC / KSEB</span> Practice. A load of 100 kW at 0.8 lagging. kVA and kvar?

:::answer
125 kVA, 75 kvar.
:::

## Interview questions

**Does reactive power do any work?**

:::answer
No net work over a cycle. It still causes current, so it causes $I^2R$ loss and voltage drop and uses up equipment rating.
:::

**Why is three-phase preferred?**

:::answer
Constant instantaneous power, a naturally rotating field, and less conductor material for the same power.
:::

**Why do utilities penalise low power factor?**

:::answer
The same kW needs more current, so more kVA of plant, more loss and more voltage drop.
:::

**Why is diversity factor never below 1?**

:::answer
The system peak cannot exceed the sum of individual peaks, which equals it only if all peak together.
:::

**Why does per unit remove the transformer from the diagram?**

:::answer
With bases in the turns ratio, the referred impedance has the same pu value on both sides.
:::
