# Basics: complex power, per unit, load factors

## Instantaneous, real and reactive power

With $v=V_m\sin\omega t$ and $i=I_m\sin(\omega t-\phi)$, and $V,I$ rms:

:::derive Derivation
$$p=vi=\frac{V_mI_m}{2}\left[\cos\phi-\cos(2\omega t-\phi)\right]=VI\cos\phi\,(1-\cos2\omega t)-VI\sin\phi\,\sin2\omega t$$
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
Active power is unchanged. Before: $Q_1=P\tan\phi_1$. After: $Q_2=P\tan\phi_2$. The capacitor supplies the difference, and a capacitor on voltage $V$ gives $V^2\omega C$.
:::

:::result
$$Q_c=P(\tan\phi_1-\tan\phi_2),\qquad C_{ph}=\frac{Q_{c,ph}}{\omega V_{ph}^2}$$
:::

**Example.** 500 kW from 0.6 to 0.9 lagging: $Q_c=424.5$ kvar. Current falls to $0.6/0.9=67\%$, line loss to $44\%$, and demand from 833 to 556 kVA.

A delta bank needs one third of the capacitance of a star bank, because each capacitor sees line voltage and $Q\propto V^2C$. Its insulation must then withstand line voltage.

### Why not correct to unity?

The reactive current left is $I\sin\phi$; near unity, a large extra capacitor buys very little current reduction. Over-correction at light load gives a leading pf and a voltage rise. So there is an economic optimum.

:::derive Most economical power factor
Let the demand charge be Rs $A$ per kVA per year and capacitor cost Rs $B$ per kvar per year. Yearly cost $=AP\sec\phi_2+BP(\tan\phi_1-\tan\phi_2)$. Differentiate with respect to $\phi_2$: $A\sec\phi_2\tan\phi_2-B\sec^2\phi_2=0$.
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
The ohmic value is the same on any base: $Z_\Omega=Z_{old}\dfrac{V_{old}^2}{S_{old}}=Z_{new}\dfrac{V_{new}^2}{S_{new}}$.
:::

:::result Change of base
$$Z_{new}=Z_{old}\,\frac{S_{B,new}}{S_{B,old}}\left(\frac{V_{B,old}}{V_{B,new}}\right)^2$$
:::

**Why a transformer disappears.** Take base voltages in the turns ratio $n$. Then $Z_{B2}=Z_{B1}/n^2$ and the impedance itself refers as $Z_2=Z_1/n^2$, so $Z_2/Z_{B2}=Z_1/Z_{B1}$.

**Three-winding transformer** (all tests on one MVA base):

$$Z_p=\tfrac12(Z_{ps}+Z_{pt}-Z_{st}),\quad Z_s=\tfrac12(Z_{ps}+Z_{st}-Z_{pt}),\quad Z_t=\tfrac12(Z_{pt}+Z_{st}-Z_{ps})$$

One branch may come out slightly negative. That is only a feature of the star equivalent.

**Off-nominal tap** $a:1$ with series admittance $y$ (tap on side $p$) gives a π circuit: series $y/a$, shunt at $p$ side $y(1-a)/a^2$, shunt at the other side $y(a-1)/a$.

## Load curves and tariff factors

| Factor | Definition | Value |
|---|---|---|
| Load factor | average load / maximum demand | ≤ 1 |
| Demand factor | maximum demand / connected load | ≤ 1 |
| Diversity factor | sum of individual maxima / maximum of the group | ≥ 1 |
| Plant capacity factor | average load / installed capacity | ≤ 1 |
| Plant use factor | energy generated / (capacity × running hours) | ≤ 1 |

A high load factor and high diversity factor both lower the cost per unit.

**Load model (ZIP):** $\;P=P_0\left[a_1(V/V_0)^2+a_2(V/V_0)+a_3\right]$ with $a_1+a_2+a_3=1$ for constant impedance, current and power parts.

## Key points

- $S=VI^*$: lagging load gives $+Q$.
- Three-phase power $\sqrt3V_LI_L\cos\phi$ is constant in time when balanced.
- Two-wattmeter: $W_1+W_2=P$, $\tan\phi=\sqrt3(W_1-W_2)/(W_1+W_2)$. At pf 0.5 one reads zero; below 0.5 one is negative.
- Load models: constant Z ($P\propto V^2$), constant I ($\propto V$), constant power.
- Same length, power and loss, conductor volume $\propto1/(V^2\cos^2\phi)$.
- $Z_{pu}$ is proportional to MVA base and inversely to kV² base.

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
$S=V_{abc}^TI_{abc}^*$. With $V_{abc}=AV_{012}$: $S=V_{012}^TA^TA^*I_{012}^*$, and $A^TA^*=3U$.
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

## Interview questions

**Does reactive power do any work?**

:::answer
No net work over a cycle. It still causes current, so it causes $I^2R$ loss and voltage drop and uses up equipment rating.
:::

**Why is three-phase preferred?**

:::answer
Constant instantaneous power, a naturally rotating field, and less conductor material for the same power.
:::
