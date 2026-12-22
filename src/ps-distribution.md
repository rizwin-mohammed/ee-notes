# Distribution systems, substations and voltage control

Distribution carries power from the substation to the consumer. This page covers the conductors (feeder, distributor, service main), how to calculate voltage drop and loss for every loading pattern, DC and AC distributors, the three-wire system, how raising the voltage saves copper, substation busbar schemes and voltage control. Cables, corona and insulators are in [Corona and cables](ps-cables-corona.html); power factor correction is in [Power system basics](ps-basics.html#power-factor-correction-why-how-how-far).

## 1. Conventions and symbols

| Symbol | Meaning | Unit |
|---|---|---|
| $L$ | length of the distributor | m |
| $r$ | resistance per metre of the **loop** (go and return conductors together) | Ω/m |
| $R=rL$ | total loop resistance | Ω |
| $x$ | distance from the feeding end A | m |
| $i$ | uniformly distributed load current | A/m |
| $I=iL$ | total of a uniform load | A |
| $I_k$, $l_k$ | $k$-th concentrated load and its distance from end A | A, m |
| $V_A$, $V_B$ | voltages at the feeding ends A and B | V |
| $X$ | loop reactance (AC) | Ω |

## 2. The parts of a distribution system

{{fig:dsfeeder|Feeder, distributor and service mains. Each is sized by a different limit.}}

| Part | What it does | Current along it | Sized mainly by |
|---|---|---|---|
| **feeder** | substation to the area; no tappings | same everywhere | current-carrying capacity (heating) |
| **distributor** | tapped all along | varies from point to point | voltage drop |
| **service main** | distributor to one consumer | small | capacity and mechanical strength |

**Why a distributor is designed for voltage drop but a feeder for current:** consumers on the distributor see its voltage directly, so the drop along it must stay within limits (about 6%). A feeder's drop can be corrected at its far end, for example by tap changing.

## 3. Distributor with concentrated loads, fed at one end

{{fig:dsconc|Loads I₁, I₂, I₃ at distances l₁, l₂, l₃ from A. The voltage falls fastest near A, where the current is largest.}}

:::derive Voltage drop
1. The current in any section is the sum of all loads **beyond** it (the part nearer the far end).
2. Section A–1 carries $I_1+I_2+I_3$, section 1–2 carries $I_2+I_3$, section 2–3 carries $I_3$.
3. The drop in a section is its current times its loop resistance, $r\times$ length.
4. Total drop $=r\big[(I_1+I_2+I_3)l_1+(I_2+I_3)(l_2-l_1)+I_3(l_3-l_2)\big]$
5. Collect the terms of each load: $I_1\big[l_1\big]+I_2\big[l_1+(l_2-l_1)\big]+I_3\big[l_1+(l_2-l_1)+(l_3-l_2)\big]$
6. These brackets are $l_1$, $l_2$, $l_3$. So the total drop $=r\,(I_1l_1+I_2l_2+I_3l_3)=r\sum I_kl_k$
7. The far end has the lowest voltage.
:::

**Example.** Fed at A: 30 A at 100 m, 40 A at 250 m, 20 A at 400 m; loop 0.4 mΩ/m.

| Section | Current | Resistance | Drop |
|---|---|---|---|
| A to 1 (100 m) | 90 A | 0.04 Ω | 3.6 V |
| 1 to 2 (150 m) | 60 A | 0.06 Ω | 3.6 V |
| 2 to 3 (150 m) | 20 A | 0.06 Ω | 1.2 V |

Total $=8.4$ V. Check by moments: $0.0004\times(30\times100+40\times250+20\times400)=0.0004\times21000=8.4$ V ✓.

## 4. Uniformly loaded, fed at one end

{{fig:dsuni|(a) uniform load, (b) the current falls in a straight line, (c) the voltage falls along a parabola.}}

:::derive Drop and loss
1. At distance $x$ from A, the current still flowing is the load beyond $x$: $I(x)=i\,(L-x)$
2. Drop in a small length $dx$: $dv=I(x)\,r\,dx=i(L-x)\,r\,dx$
3. Drop from 0 to $x$: $v(x)=ir\int_0^x(L-x')\,dx'=ir\left(Lx-\dfrac{x^2}2\right)$
4. At the far end, $x=L$: $v=ir\left(L^2-\dfrac{L^2}2\right)=\dfrac{irL^2}2$
5. With $I=iL$ and $R=rL$: $irL^2=(iL)(rL)=IR$, so the drop $=\dfrac{IR}2$
6. Loss in $dx$: $[I(x)]^2r\,dx=i^2(L-x)^2r\,dx$
7. Total loss: $i^2r\int_0^L(L-x)^2dx=i^2r\,\dfrac{L^3}3$
8. Rewrite: $i^2rL^3=(iL)^2(rL)=I^2R$, so the loss $=\dfrac{I^2R}3$
:::

:::result
$V_{drop}=\dfrac{IR}2$ and power loss $=\dfrac{I^2R}3$.
:::

:::why Why drop is IR/2 and loss is I²R/3
- The drop is the **average** current times the resistance, because the current falls steadily from $I$ to 0. The average is $I/2$. So the drop is as if the whole load sat at the **middle**.
- The loss uses the average of the **square** of the current. The average of $x^2$ over a line that falls from 1 to 0 is $1/3$, not $1/4$. The square of the average ($1/4$) is smaller than the average of the square ($1/3$). So the loss is as if the whole load sat at **one third** of the length.
:::

## 5. Fed at both ends

### 5.1 Concentrated loads, equal end voltages

{{fig:dsboth|Both ends at the same voltage. The loads are shared between A and B like the support reactions of a beam. The lowest voltage is at the load that receives current from both sides.}}

:::derive $I_A$ and $I_B$
1. Let $I_A$ flow in from A. The current in each section is $I_A$ minus the loads already passed.
2. $V_A=V_B$, so the total drop from A to B is zero. The sum of the section drops is zero:
3. $I_Al_1+(I_A-I_1)(l_2-l_1)+(I_A-I_1-I_2)(l_3-l_2)+(I_A-I_1-I_2-I_3)(L-l_3)=0$
4. The $I_A$ terms add to $I_AL$.
5. Collect the load terms: $I_1$ appears with $(l_2-l_1)+(l_3-l_2)+(L-l_3)=L-l_1$; likewise $I_2$ with $(L-l_2)$ and $I_3$ with $(L-l_3)$.
6. So $I_AL=I_1(L-l_1)+I_2(L-l_2)+I_3(L-l_3)$
7. Then $I_B=\sum I_k-I_A=\dfrac{\sum I_kl_k}L$
:::

:::result
$$I_B=\frac{\sum I_kl_k}{L},\qquad I_A=\sum I_k-I_B$$
This is the same as taking moments about A for a loaded beam.
:::

**Example.** 400 m fed at both ends at 250 V; 40 A at 100 m and 60 A at 300 m; loop 0.5 mΩ/m.

1. $I_B=(40\times100+60\times300)/400=22000/400=55$ A, so $I_A=100-55=45$ A.
2. Section A–1: 45 A over 100 m ($0.05$ Ω): drop 2.25 V. Section 1–2: 5 A over 200 m ($0.1$ Ω): drop 0.5 V.
3. The current in section 1–2 comes from A, but bus 2 also receives 55 A from B. Bus 2 is the **minimum point**.
4. $V_2=250-2.25-0.5=247.25$ V. Check from B: $250-55\times0.05=247.25$ V ✓

### 5.2 Unequal end voltages

:::derive Circulating current
1. Solve the problem as if the ends were at equal voltage, giving $I_{A0}$ and $I_{B0}$.
2. Now let $V_A>V_B$. The extra voltage $V_A-V_B$ drives an extra current $I_c$ from A to B along the whole length, whose resistance is $R$.
3. $I_cR=V_A-V_B$, so $I_c=\dfrac{V_A-V_B}R$
4. $I_A=I_{A0}+I_c$ and $I_B=I_{B0}-I_c$
:::

**Example.** Same as above but $V_A=255$ V, $V_B=250$ V. $R=0.2$ Ω, so $I_c=5/0.2=25$ A. Then $I_A=70$ A and $I_B=30$ A. Bus 2 still receives from both sides (30 A from A after the first load, 30 A from B). $V_2=250-30\times0.05=248.5$ V.

### 5.3 Uniform load

{{fig:dsboth2|Uniform load fed from both ends. Equal voltages give a minimum at the middle; a higher V_A moves the minimum towards B.}}

:::derive Position of the minimum
1. At the minimum point (distance $x$ from A) no current crosses it. A supplies the load on its side, $ix$, and B supplies $i(L-x)$.
2. Drop from A to the minimum: $irx^2/2$ (the uniform formula, with length $x$). Drop from B: $ir(L-x)^2/2$.
3. The voltage at the minimum point is the same seen from either side: $V_A-\dfrac{irx^2}2=V_B-\dfrac{ir(L-x)^2}2$
4. $V_A-V_B=\dfrac{ir}2\big[x^2-(L-x)^2\big]=\dfrac{ir}2(2Lx-L^2)$
5. Solve for $x$: $x=\dfrac L2+\dfrac{V_A-V_B}{irL}$
6. For $V_A=V_B$: $x=L/2$. Each half is a single-fed distributor of length $L/2$ with load $I/2$ and resistance $R/2$, so the drop is $\dfrac{(I/2)(R/2)}2=\dfrac{IR}8$.
:::

:::result
$$x=\frac L2+\frac{V_A-V_B}{irL},\qquad V_{drop,max}=\frac{IR}8\ \text{(equal ends)}$$
This is one quarter of the single-fed drop $IR/2$.
:::

**Example.** 500 m, 1 A/m, loop 0.2 mΩ/m, $V_A=245$ V, $V_B=240$ V. $x=250+\dfrac5{1\times0.0002\times500}=250+50=300$ m from A. $V_{min}=245-\dfrac{1\times0.0002\times300^2}2=245-9=236$ V.

## 6. Ring main

{{fig:dsring|A ring fed at A. Assume a current I in AB, then write the others from the loads taken off.}}

:::derive Solving a ring
1. Cut the ring at A and treat it as a distributor fed at both ends from the same point, so $V_A=V_B$.
2. Let $I$ be the current in section AB (from A towards B). Then BC carries $I-I_B$, CD carries $I-I_B-I_C$, DA carries $I-I_B-I_C-I_D$.
3. Round the loop, the voltage returns to its start, so the sum of the drops is zero: $\sum(\text{current}\times\text{resistance})=0$.
4. Solve for $I$. A negative section current means the current flows the other way.
5. The point where the currents from the two sides meet is the lowest voltage point.
:::

**Example.** Loads B 20 A, C 30 A, D 50 A. $R_{AB}=R_{BC}=0.1$ Ω, $R_{CD}=R_{DA}=0.05$ Ω.

1. $0.1I+0.1(I-20)+0.05(I-50)+0.05(I-100)=0$
2. $0.3I-2-2.5-5=0$, so $0.3I=9.5$ and $I=31.67$ A
3. BC $=11.67$ A. CD $=-18.33$ A (18.33 A flows from D to C). DA $=-68.33$ A (68.33 A flows from A to D).
4. Check at C: $11.67+18.33=30$ A ✓. Lowest voltage at C: drop $=0.1\times31.67+0.1\times11.67=4.33$ V.

An **interconnector** across the ring is solved with Thevenin: open-circuit voltage between its ends divided by (Thevenin resistance + link resistance).

## 7. AC distributors

{{fig:dsac|Voltage drop on a lagging load. The drop is the projection of the voltage triangle on the reference.}}

:::derive Approximate voltage drop
1. Take the load voltage $V_R$ as the reference. The lagging current $I$ is at angle $\varphi$ behind it.
2. The sending voltage is the phasor sum $V_S=V_R+IR+jIX$, where $IR$ is in phase with $I$ and $IX$ is $90^\circ$ ahead of $I$.
3. Project onto the $V_R$ axis. $IR$ at angle $\varphi$ below the axis gives $IR\cos\varphi$.
4. $jIX$ is ahead of $I$ by $90^\circ$, so it is at angle $90^\circ-\varphi$ above the axis (it points up). Its projection is $IX\sin\varphi$, added in the same direction.
5. The component of $V_S$ at right angles to $V_R$ is small compared with the total. So $\lvert V_S\rvert\approx V_R+IR\cos\varphi+IX\sin\varphi$.
6. Drop $\approx I\,(R\cos\varphi+X\sin\varphi)$.
:::

Add the currents as **phasors**. State whether each load's power factor is referred to the **sending-end voltage** or to the **voltage at its own point**. In the second case rotate that current by the angle of that point's voltage.

**Example.** Single-phase, loop impedance $0.2+j0.1$ mΩ/m (so $0.04+j0.02$ Ω per 200 m). At 200 m a load of 100 A at 0.8 lagging; at 400 m a load of 50 A at unity pf (both referred to the source voltage).

*Do not double the impedance.* The figure given is the **loop** impedance, which already counts both the outgoing and the return conductor. If the data gave the impedance of **one** conductor ($0.1+j0.05$ mΩ/m), you would double it to get the loop value used here. For a three-phase balanced load there is no return current, so you use the per-phase (single-conductor) impedance and no doubling.

1. $I_1=100(0.8-j0.6)=80-j60$ A, $I_2=50$ A
2. Section 1 (0–200 m) carries $I_1+I_2=130-j60$ A. Drop $=(130-j60)(0.04+j0.02)=5.2+j2.6-j2.4+1.2=6.4+j0.2$ V.
3. Section 2 (200–400 m) carries 50 A. Drop $=50(0.04+j0.02)=2+j1$ V.
4. Total $=8.4+j1.2$ V, magnitude 8.49 V.
5. Check section 1 with the approximation: $\lvert I\rvert=143.2$ A, $\varphi=24.8^\circ$: $143.2\,(0.04\times0.908+0.02\times0.420)=6.40$ V ✓

## 8. DC three-wire system

{{fig:dsthree|Two outers at +V and −V and a neutral. Lamps connect to the neutral; motors connect across the outers.}}

Loads of voltage $V$ (lamps) connect between an outer and the neutral. Motors of $2V$ connect across the outers. The neutral carries only the difference $I_1-I_2$ between the two sides, so it is thin. A **balancer set** (two small machines on one shaft) keeps the two halves at equal voltage when the loads are unequal.

:::derive Copper compared with a two-wire system
1. Compare with a two-wire system at voltage $V$ delivering the same power $P$. Current $I=P/V$, each conductor of area $a$, loss $=2I^2\rho L/a$.
2. Three-wire with outers at $\pm V$ (so $2V$ across them), balanced: current in each outer $=P/2V=I/2$. The neutral carries nothing.
3. For the same loss, with outer area $a'$: $2\,(I/2)^2\rho L/a'=2I^2\rho L/a$
4. So $a'=a/4$. The neutral is half the outer: $a'/2=a/8$.
5. Volume of copper: $(2a'+a'/2)L=2.5\,\dfrac a4\,L=\dfrac58aL$. Two-wire volume $=2aL$.
6. Ratio $=\dfrac{5/8}{2}=\dfrac5{16}$
:::

## 9. Effect of raising the voltage

{{fig:dsvolt|Conductor area against the voltage ratio n.}}

:::derive Area for the same power
1. Power $P=VI$, so for the same power, raising $V$ by $n$ cuts the current to $I/n$.
2. **Same current density:** area $\propto$ current, so area $\propto1/n$.
3. **Same percentage loss:** loss $=I^2R=\dfrac{P^2}{V^2}\dfrac{\rho L}a$. Percentage loss $=\dfrac{P\rho L}{aV^2}$. For this to stay constant, $a\propto1/V^2$, so area $\propto1/n^2$.
:::

| Held constant | Current | Conductor area |
|---|---|---|
| current density (heating limit) | $1/n$ | $1/n$ |
| percentage loss (or percentage drop) | $1/n$ | $1/n^2$ |

**Example:** 11 kV to 33 kV ($n=3$) at the same percentage loss: conductor volume becomes $1/9$.

## 10. Substations and busbar arrangements

Substations are **step-up** (at the station), **primary grid**, **secondary**, **distribution** (11 kV to 415/240 V), industrial and mobile; indoor, outdoor (air-insulated) or gas-insulated.

{{fig:dsbus|Three busbar schemes. More breakers give more flexibility and reliability, at more cost.}}

| Busbar scheme | Breakers per circuit | Merit / weakness |
|---|---|---|
| single bus | 1 | cheapest; a bus fault loses everything |
| sectionalised single bus | 1 plus bus coupler | only one section lost |
| main and transfer | 1 plus transfer coupler | breaker maintenance without outage; the main bus is still a weak point |
| double bus, single breaker | 1 plus coupler | flexible; either bus can be taken out |
| one and a half breaker | 1.5 | high reliability; used at 400 kV and above |
| double bus, double breaker | 2 | best, costliest |
| ring bus | 1 | each circuit is fed two ways; extension is awkward |

An **isolator** is operated only off load; it has no means to quench an arc. The order is: open the breaker, then the isolators; earth switch last. To close: isolators first, then the breaker.

## 11. Voltage control

:::derive Voltage drop in terms of P and Q
1. From section 7: drop $\approx I(R\cos\varphi+X\sin\varphi)$.
2. Multiply and divide by the load voltage $V_R$: drop $\approx\dfrac{R\,(V_RI\cos\varphi)+X\,(V_RI\sin\varphi)}{V_R}$
3. $V_RI\cos\varphi=P$ and $V_RI\sin\varphi=Q$.
4. $\Delta V\approx\dfrac{RP+XQ}{V_R}$
5. So the drop has a real-power part and a reactive-power part. A shunt capacitor cuts $Q$, which cuts the $XQ$ part.
:::

**Example.** 11 kV feeder, $R=1$ Ω, $X=2$ Ω, load 3 MW at 0.8 lagging ($Q=2.25$ MVAr).

- Without a capacitor: $\Delta V=\dfrac{1\times3\times10^6+2\times2.25\times10^6}{11000}=682$ V, or 6.2%.
- With a 1.5 MVAr shunt capacitor: $Q=0.75$ MVAr, $\Delta V=\dfrac{3\times10^6+2\times0.75\times10^6}{11000}=409$ V, or 3.7%.

| Method | How it works |
|---|---|
| excitation control (AVR) | changes the reactive output of the generator |
| shunt capacitor / shunt reactor | supplies / absorbs vars locally |
| series capacitor | cancels part of the line reactance |
| synchronous condenser | smooth supply or absorption of vars; adds inertia and fault level |
| SVC, STATCOM | fast electronic var control; see [FACTS](ps-hvdc-facts.html#facts) |
| off-load tap changer | seasonal setting, transformer de-energised |
| on-load tap changer (OLTC) | changes tap under load through a reactor or resistor |
| booster transformer | injects a small voltage in series with a feeder |
| induction regulator | rotor position sets the added voltage |

**Who supplies and who absorbs reactive power.** Generators over-excited: supply; under-excited: absorb. Shunt capacitors and the charging of cables and lightly loaded lines: supply. Transformers (leakage reactance), series and shunt reactors, induction motors and induction generators: absorb. A resistor neither supplies nor absorbs.

{{fig:sctri|Power triangle before and after a synchronous condenser: the condenser cancels part of the reactive demand.}}

:::derive Synchronous condenser (phase modifier) sizing
1. Load $P_1$ at power factor $\cos\varphi_1$ draws $Q_1=P_1\tan\varphi_1$ from the source.
2. Add an over-excited synchronous motor running unloaded as a condenser. It supplies $Q_{sm}$ and takes a small real power $P_{sm}$ for its own losses.
3. The source now supplies real power $P_1+P_{sm}$ and reactive power $Q_1-Q_{sm}$.
4. Require the new power factor $\cos\varphi_2$: $Q_1-Q_{sm}=(P_1+P_{sm})\tan\varphi_2$.
5. $Q_{sm}=P_1\tan\varphi_1-(P_1+P_{sm})\tan\varphi_2$.
:::

If the condenser's losses are neglected ($P_{sm}=0$) this reduces to the shunt-capacitor formula $Q_c=P_1(\tan\varphi_1-\tan\varphi_2)$. A synchronous motor that also drives a mechanical load and runs over-excited does the same job (synchronous phase modifier), with $P_{sm}$ now the motor's real power.

:::derive Shunt capacitor or reactor for a voltage change $\Delta V$
1. At the receiving bus the Thevenin reactance of the source side is $X$. Injecting reactive power $Q_c$ there changes the voltage by $\Delta V\approx\dfrac{Q_cX}{V}$ (the drop formula $\Delta V\approx(RP+XQ)/V$ with $Q\to-Q_c$).
2. So the rating for a voltage rise $\Delta V$ is $Q_c=\dfrac{V\,\Delta V}{X}$.
3. A shunt reactor of the same rating lowers the voltage by $\Delta V$ (used on lightly loaded long lines).
4. A series capacitor of reactance $X_C$ raises the receiving voltage by about $I X_C\sin\varphi$ (for lagging load), and its degree of compensation is $X_C/X_L\times100\%$.
:::

For the same voltage rise the shunt capacitor rating is larger than the series capacitor rating, because the series capacitor carries the full line current only and its effect grows with the load.

{{fig:dsoltc|One phase of a reactor-type on-load tap changer. The tap is changed in three states with the load never interrupted.}}

:::why Why an OLTC needs a reactor or resistor
The load current must never be interrupted (an open circuit would cause arcing and a voltage surge), and two taps must never be joined directly (that would short-circuit the turns between them).

1. In state (a) the load is on tap $n$ through the top path.
2. In state (b) the second path is closed as well. Both taps are now connected through the two halves of the reactor, so the turns between the taps are not short-circuited: the reactor limits the circulating current $I_c$.
3. The load is taken from the reactor mid-point, which sits at the **average** of the two tap voltages, giving a half step.
4. In state (c) the first path is opened and the load is on tap $n+1$.
:::

## 12. Comparison and scaling

| | Radial | Ring | Interconnected |
|---|---|---|---|
| feeding points | one | one, two paths | several |
| reliability | low | better | best |
| drop and fluctuation | high | lower | lowest |
| protection | simple overcurrent | directional | complex |

| Change | Drop (uniform load) |
|---|---|
| fed both ends instead of one | $\times\tfrac14$ |
| length doubled, same A/m | $\times4$ |
| conductor area doubled | $\times\tfrac12$ |

## 13. Worked numericals

**1.** <span class="tag">PSC / KSEB</span> Practice. Uniform load 0.5 A/m on 400 m, loop resistance 0.2 mΩ/m. Drop fed at one end, and fed at both ends.

:::answer
$I=200$ A, $R=0.08$ Ω. One end: $IR/2=8$ V. Both ends: $IR/8=2$ V.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. Fed at A: 30 A at 100 m, 40 A at 250 m, 20 A at 400 m; loop 0.4 mΩ/m. Total drop.

:::answer
Sections 90, 60, 20 A with 0.04, 0.06, 0.06 Ω: $3.6+3.6+1.2=8.4$ V.
:::

**3.** <span class="tag">GATE</span> Practice. 400 m fed at both ends at 250 V; 40 A at 100 m, 60 A at 300 m; loop 0.5 mΩ/m. Currents and lowest voltage.

:::answer
$I_B=(4000+18000)/400=55$ A, $I_A=45$ A. Minimum at the 300 m load: $250-55\times0.05=247.25$ V.
:::

**4.** <span class="tag">GATE</span> Practice. Same, but $V_A=255$ V, $V_B=250$ V.

:::answer
$R=0.2$ Ω, circulating 25 A: $I_A=70$, $I_B=30$ A. Minimum $=250-30\times0.05=248.5$ V.
:::

**5.** <span class="tag">IES</span> Practice. 500 m, 1 A/m, loop 0.2 mΩ/m, ends at 245 V and 240 V. Minimum point and voltage.

:::answer
$x=250+5/(0.0002\times500)=300$ m from A. $V=245-0.0002\times300^2/2=236$ V.
:::

**6.** <span class="tag">IES</span> Practice. Ring fed at A with loads B 20 A, C 30 A, D 50 A; loop resistances AB 0.1, BC 0.1, CD 0.05, DA 0.05 Ω. Section currents.

:::answer
$0.1I+0.1(I-20)+0.05(I-50)+0.05(I-100)=0$, $I=31.67$ A. BC 11.67 A, D to C 18.33 A, A to D 68.33 A. Lowest point C, drop 4.33 V.
:::

**7.** <span class="tag">ISRO</span> Practice. A uniformly loaded distributor fed at one end: $I=150$ A, $R=0.06$ Ω. Drop and loss.

:::answer
4.5 V; $150^2\times0.06/3=450$ W.
:::

**8.** <span class="tag">GATE</span> Practice. Voltage raised from 11 kV to 33 kV for the same power and percentage loss. Conductor volume.

:::answer
One ninth.
:::

**9.** A three-wire DC system and a two-wire system deliver the same power at the same loss, with the neutral half of an outer. Copper ratio?

:::answer
$5/16$ (derived in section 8).
:::

## 14. Concept questions

**Why does feeding both ends help so much?**

:::answer
Each half behaves as a single-fed distributor of half length: half the current over half the resistance, giving a quarter of the drop.
:::

**Why is the loss $I^2R/3$ and not $I^2R/4$?**

:::answer
The loss averages the square of the current. The average of the square is larger than the square of the average, so it is $1/3$ and not $1/4$.
:::

**Why must an isolator not break load current?**

:::answer
It has no arc-quenching means.
:::

**Why does a shunt capacitor raise the voltage at the end of a feeder?**

:::answer
It supplies reactive power locally, so less reactive current flows through the feeder reactance, and the $XQ$ part of the drop falls.
:::
