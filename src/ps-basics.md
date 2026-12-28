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

:::answer
**Reference equations:** capacitor needed $Q_c=P(\tan\phi_1-\tan\phi_2)$ with $\phi=\cos^{-1}(\text{pf})$; apparent power $S=\dfrac P{\cos\phi}$; line current $I\propto\dfrac1{\cos\phi}$ at fixed $P$ and $V$; line loss $\propto I^2$.

Data: $P=500$ kW, pf from $0.6$ to $0.9$ lagging.

1. $\tan\phi_1=\dfrac{\sqrt{1-0.36}}{0.6}=\dfrac{0.8}{0.6}=1.3333$; $\tan\phi_2=\dfrac{\sqrt{1-0.81}}{0.9}=\dfrac{0.4359}{0.9}=0.4843$.
2. $Q_c=500(1.3333-0.4843)=\mathbf{424.5}$ kvar.
3. Current ratio $=\dfrac{0.6}{0.9}=0.667$ (falls to **67 %**).
4. Loss ratio $=0.667^2=0.444$ (falls to **44 %**).
5. Demand: $\dfrac{500}{0.6}=833$ kVA falls to $\dfrac{500}{0.9}=556$ kVA.
6. Check: $S_1\sin\phi_1-S_2\sin\phi_2=833\times0.8-556\times0.4359=666.7-242.3=424.4$ kvar ✓.
:::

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

:::answer
**Reference equations** (star equivalent of a three-winding transformer, impedances on one base): $Z_p=\dfrac{Z_{ps}+Z_{pt}-Z_{st}}2$, $Z_s=\dfrac{Z_{ps}+Z_{st}-Z_{pt}}2$, $Z_t=\dfrac{Z_{pt}+Z_{st}-Z_{ps}}2$. Why: $Z_{ps}=Z_p+Z_s$, $Z_{pt}=Z_p+Z_t$, $Z_{st}=Z_s+Z_t$ (short-circuit one pair of windings with the third open); solving the three equations gives the formulas.

Data: $Z_{ps}=0.10$, $Z_{pt}=0.14$, $Z_{st}=0.06$ pu.

1. $Z_p=\dfrac{0.10+0.14-0.06}2=\dfrac{0.18}{2}=\mathbf{0.09}$ pu.
2. $Z_s=\dfrac{0.10+0.06-0.14}2=\dfrac{0.02}2=\mathbf{0.01}$ pu.
3. $Z_t=\dfrac{0.14+0.06-0.10}2=\dfrac{0.10}2=\mathbf{0.05}$ pu.
4. Check: $Z_p+Z_s=0.10=Z_{ps}$ ✓, $Z_p+Z_t=0.14=Z_{pt}$ ✓, $Z_s+Z_t=0.06=Z_{st}$ ✓.
:::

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

:::answer
**Reference equations** (off-nominal tap $a$ on the p side, branch admittance $y$): series branch $\dfrac ya$; shunt at p $=y\dfrac{1-a}{a^2}$; shunt at q $=y\dfrac{a-1}{a}$ (derived above).

Data: $y=-j10$, $a=1.05$.

1. Series: $\dfrac{-j10}{1.05}=\mathbf{-j9.524}$.
2. Shunt at p: $-j10\times\dfrac{1-1.05}{1.05^2}=-j10\times\dfrac{-0.05}{1.1025}=\mathbf{+j0.454}$.
3. Shunt at q: $-j10\times\dfrac{1.05-1}{1.05}=-j10\times0.04762=\mathbf{-j0.476}$.
4. Check: the two shunts have opposite signs (one capacitive, one inductive) ✓, and with $a=1$ both are zero ✓.
:::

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

:::answer
**Reference equation** (ZIP load): $\dfrac{P}{P_0}=a_Z\left(\dfrac V{V_0}\right)^2+a_I\dfrac V{V_0}+a_P$, with $a_Z+a_I+a_P=1$. Why: constant-impedance power goes as $V^2/Z$, constant-current as $VI$, constant-power does not change.

Data: $a_Z=0.5$, $a_I=0.2$, $a_P=0.3$, $V/V_0=0.95$.

1. $0.95^2=0.9025$.
2. $\dfrac{P}{P_0}=0.5(0.9025)+0.2(0.95)+0.3=0.4513+0.19+0.3=\mathbf{0.941}$.
3. Check: the load falls by 5.9 % for a 5 % voltage dip; it lies between pure constant power (0 %) and pure constant impedance (9.75 %) ✓.
:::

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
**Reference equation:**
$$Z_{base}=\frac{V_{base}^2}{S_{base}}\quad(\text{kV}^2/\text{MVA}=\Omega)$$
**Why.** $S_{base}=\sqrt3V_{base}I_{base}$ and $Z_{base}=\dfrac{V_{base}/\sqrt3}{I_{base}}$. Eliminating $I_{base}$ gives the formula (line voltage, three-phase MVA).

1. $Z_{base}=\dfrac{11^2}{100}=\dfrac{121}{100}=$ **1.21 Ω**.
:::

**2.** A generator reactance is 0.2 pu on 50 MVA, 11 kV. Find it on 100 MVA, 10 kV.

:::answer
**Reference equation** (changing base for a per-unit impedance):
$$Z_{pu,new}=Z_{pu,old}\times\frac{S_{new}}{S_{old}}\times\Big(\frac{V_{old}}{V_{new}}\Big)^2$$
**Why.** Ohms are unchanged: $Z_\Omega=Z_{pu,old}\dfrac{V_{old}^2}{S_{old}}=Z_{pu,new}\dfrac{V_{new}^2}{S_{new}}$. Solve for $Z_{pu,new}$.

1. $\dfrac{S_{new}}{S_{old}}=\dfrac{100}{50}=2$.
2. $\left(\dfrac{V_{old}}{V_{new}}\right)^2=\left(\dfrac{11}{10}\right)^2=1.21$.
3. $Z_{pu,new}=0.2\times2\times1.21=$ **0.484 pu**.
:::

**3.** A 500 kW load at 0.6 lag is to be raised to 0.9 lag. Find the capacitor rating.

:::answer
**Reference equations** (the real power $P$ is unchanged; only $Q$ is cancelled):
$$Q=P\tan\phi,\qquad Q_c=P(\tan\phi_1-\tan\phi_2)$$
$\phi_1$ the old power-factor angle, $\phi_2$ the new one.

1. $\phi_1=\cos^{-1}0.6=53.13^\circ$, $\tan\phi_1=1.3333$.
2. $\phi_2=\cos^{-1}0.9=25.84^\circ$, $\tan\phi_2=0.4843$.
3. $Q_c=500\times(1.3333-0.4843)=500\times0.8490=$ **424.5 kvar**.
:::

**4.** A station of 60 MW installed capacity has 40 MW maximum demand and generates 175,200 MWh a year. Find load factor and capacity factor.

:::answer
**Reference equations:**
$$\text{Load factor}=\frac{\text{average demand}}{\text{maximum demand}},\qquad\text{Capacity factor}=\frac{\text{average demand}}{\text{installed capacity}}$$
$$\text{Average demand}=\frac{\text{energy generated}}{\text{hours}}$$
1. Average demand $=\dfrac{175\,200\ \text{MWh}}{8760\ \text{h}}=20$ MW.
2. Load factor $=\dfrac{20}{40}=$ **0.5**.
3. Capacity factor $=\dfrac{20}{60}=$ **0.333**.
4. Note: capacity factor $\le$ load factor always, since maximum demand $\le$ installed capacity.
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
**Reference equations** (add complex powers; $S=P+jQ$, lagging $Q>0$, leading $Q<0$):
$$P=S\cos\phi,\quad Q=S\sin\phi,\quad\text{pf}=\frac{P_{tot}}{\sqrt{P_{tot}^2+Q_{tot}^2}}$$
**Overall pf with the motor of 10 kW at 0.5 leading.**

1. Plant: $P=100\times0.6=60$ kW, $Q=100\times0.8=80$ kvar (lag).
2. Motor: $S=10/0.5=20$ kVA, $Q=-20\sin60^\circ=-17.32$ kvar (leading).
3. Total: $P=70$ kW, $Q=80-17.32=62.68$ kvar.
4. $S=\sqrt{70^2+62.68^2}=93.96$ kVA, pf $=70/93.96=$ **0.745 lagging**.

**Motor power factor needed for 0.9 lagging overall.**

5. $\tan\phi=\tan(\cos^{-1}0.9)=0.4843$, so the total allowed $Q=70\times0.4843=33.9$ kvar.
6. The motor must supply $33.9-80=-46.1$ kvar, i.e. 46.1 kvar leading, with $P=10$ kW.
7. Motor $S=\sqrt{10^2+46.1^2}=47.2$ kVA, so pf $=\dfrac{10}{47.2}=$ **0.212 leading**.
:::

<span class="tag">GATE 2010 · EE</span> Two buses with voltages $100\angle30^\circ$ V and $100\angle0^\circ$ V are joined by $j5$ Ω. Find P and Q supplied by bus 1.

:::answer
**Reference equations** (bus 1 voltage $V_1\angle\delta$, bus 2 voltage $V_2\angle0$, joined by $jX$):
$$P=\frac{V_1V_2}{X}\sin\delta,\qquad Q_1=\frac{V_1^2-V_1V_2\cos\delta}{X}$$
(Derived by $S_1=V_1I^*$ with $I=\dfrac{V_1\angle\delta-V_2}{jX}$.)

1. $\delta=30^\circ$, $V_1=V_2=100$ V, $X=5$ Ω, $\dfrac{V_1V_2}{X}=2000$.
2. $P=2000\sin30^\circ=$ **1000 W**.
3. $Q_1=\dfrac{100^2-100^2\cos30^\circ}{5}=2000(1-0.866)=$ **268 var** (leaving bus 1).
:::

<span class="tag">IES 2013</span> A 400 V, three-phase star motor takes 20 A at 0.8 lagging (50 Hz). Find the capacitance per phase of a delta bank for unity pf, and the new line current.

:::answer
**Reference equations:**
$$Q=\sqrt3V_LI_L\sin\phi,\qquad C_\Delta=\frac{Q_{per\ phase}}{\omega V_L^2}$$
For a delta bank, each capacitor has the full line voltage $V_L$ across it, and to give unity pf the bank must supply the load's whole $Q$.

1. $\sin\phi=\sqrt{1-0.8^2}=0.6$. $Q=\sqrt3\times400\times20\times0.6=8314$ var.
2. Per delta phase: $Q/3=2771$ var.
3. $\omega=2\pi\times50=314.16$ rad/s. $C=\dfrac{2771}{314.16\times400^2}=\dfrac{2771}{5.027\times10^7}=$ **55.1 μF** per phase.
4. After correction, $P$ is unchanged: $P=\sqrt3\times400\times20\times0.8=11\,085$ W, and now pf $=1$, so $I=\dfrac{P}{\sqrt3V_L}=\dfrac{11085}{692.8}=$ **16 A** (that is $20\times0.8$).
:::

## Further numericals

**P.** <span class="tag">PSC / KSEB</span> Practice. A load of 100 kW at 0.8 lagging. kVA and kvar?

:::answer
**Reference equations:**
$$S=\frac{P}{\cos\phi},\qquad Q=S\sin\phi=P\tan\phi$$
1. $S=\dfrac{100}{0.8}=$ **125 kVA**.
2. $\sin\phi=\sqrt{1-0.64}=0.6$, so $Q=125\times0.6=$ **75 kvar**.
3. Check: $\sqrt{100^2+75^2}=125$ ✓ (the 3-4-5 triangle).
:::

## Interview questions

**Does reactive power do any work?**

:::answer
**Reasoning.**

1. Instantaneous power for $v=V_m\sin\omega t$ and $i=I_m\sin(\omega t-\phi)$ is $p=VI\cos\phi-VI\cos(2\omega t-\phi)$. Its average is $P=VI\cos\phi$.
2. The reactive part $VI\sin\phi\,\sin2\omega t$ oscillates at twice the supply frequency with zero average: it moves energy into the field of the inductor or capacitor and back.
3. So no net work is done over a cycle. But the current $I=\sqrt{P^2+Q^2}/V$ includes the reactive component, which heats the lines ($I^2R$), causes voltage drop and uses up the kVA rating of generators and transformers.
:::

**Why is three-phase preferred?**

:::answer
**Reasoning.**

1. **Constant instantaneous power.** For three currents 120° apart, $p=v_ai_a+v_bi_b+v_ci_c=3VI\cos\phi$ with the $2\omega$ terms summing to zero. Single-phase power pulsates, which causes vibration in machines.
2. **Rotating field.** Three windings 120° apart carry currents 120° apart and produce a constant-magnitude rotating mmf. This starts and drives motors without extra devices.
3. **Less copper.** For the same power and voltage, a three-phase line needs 75 % of the conductor of a single-phase two-wire line (with the same losses), and the three-wire system carries three phases on three conductors.
:::

**Why do utilities penalise low power factor?**

:::answer
**Reasoning with the equation.**
$$I=\frac{P}{\sqrt3V_L\cos\phi}$$
1. At fixed $P$ and $V$, current rises as $\cos\phi$ falls: halving pf doubles the current.
2. Losses are $I^2R$, so they grow as $1/\cos^2\phi$. Voltage drop and the kVA of generators, transformers and lines also grow.
3. The utility must provide this larger capacity but bills only kWh, so tariffs add a kVA-based demand charge or a low-pf penalty to push consumers to correct their pf.
:::

**Why is diversity factor never below 1?**

:::answer
**Definition and reasoning.**
$$\text{Diversity factor}=\frac{\sum\text{individual maximum demands}}{\text{maximum demand of the whole system}}$$
1. The system's maximum demand is the peak of the **sum** of the loads at each instant: $\max_t\sum_iP_i(t)$.
2. The sum of the individual peaks is $\sum_i\max_tP_i(t)$.
3. For any $t$, $\sum_iP_i(t)\le\sum_i\max P_i$, so the numerator is never less than the denominator: diversity factor $\ge1$.
4. It equals 1 only when every load peaks at the same instant. A higher value means the generating plant can be smaller than the sum of the consumers' peaks.
:::

**Why does per unit remove the transformer from the diagram?**

:::answer
**Reasoning.**

1. Choose the voltage bases on the two sides of a transformer in the ratio of its turns, $V_{b1}/V_{b2}=N_1/N_2$, and the same $S_{base}$ everywhere.
2. An impedance referred across the transformer changes by $(N_1/N_2)^2$, and so does the base impedance: $Z_{b1}=\left(\dfrac{N_1}{N_2}\right)^2Z_{b2}$.
3. Hence $Z_{pu}=\dfrac{Z}{Z_b}$ is the same on both sides. The ideal transformer ratio becomes $1:1$ and can be dropped, leaving only the leakage impedance (in pu) in the diagram.
:::
