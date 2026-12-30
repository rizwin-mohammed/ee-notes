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

:::answer

**Reference equations:**

- Section current = sum of the loads beyond it
- Section resistance $R=r\,l$ ($r$ loop resistance per metre, $l$ length)
- Drop $=IR$
- Total drop to the end $=\sum I_{section}R_{section}$, which equals $r\sum I_kx_k$ (moment of the loads about the feeding point
- Why: each load $I_k$ at distance $x_k$ flows through all the length $x_k$).

Data: fed at A; loads 30 A at 100 m, 40 A at 250 m, 20 A at 400 m; $r=0.4$ mΩ/m.

| Section | Current | Resistance | Drop |
|---|---|---|---|
| A to 1 (100 m) | $30+40+20=90$ A | $0.0004\times100=0.04$ Ω | $90\times0.04=3.6$ V |
| 1 to 2 (150 m) | $40+20=60$ A | $0.0004\times150=0.06$ Ω | $60\times0.06=3.6$ V |
| 2 to 3 (150 m) | $20$ A | $0.0004\times150=0.06$ Ω | $20\times0.06=1.2$ V |

Total $=3.6+3.6+1.2=\mathbf{8.4}$ V. Check by moments: $0.0004\times(30\times100+40\times250+20\times400)=0.0004\times21000=8.4$ V ✓.
:::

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

:::answer

**Reference equations** (distributor fed at both ends at equal voltage):

- Take moments about A. $I_B=\dfrac{\sum I_kx_k}{L}$ (B must supply the moment of all loads about A), then $I_A=\sum I_k-I_B$
- Section drop $=I_{section}\times r\,l_{section}$ with $r$ the loop resistance per metre.
- The minimum voltage is at the load where the section currents change sign.

Data: $L=400$ m, both ends $250$ V; 40 A at 100 m and 60 A at 300 m; $r=0.5$ mΩ/m.

1. **Current from B, by moments about A.**
   - Moment of the loads about A: $40\times100+60\times300=4000+18\,000=22\,000$ A·m.
   - $I_B=\dfrac{22\,000}{400}=\mathbf{55}$ A.
   - $I_A=100-55=\mathbf{45}$ A.
2. Section A–1: 45 A over 100 m ($0.05$ Ω): drop $2.25$ V. Section 1–2: $45-40=5$ A over 200 m ($0.1$ Ω): drop $0.5$ V.
3. The current in section 1–2 comes from A, but bus 2 also receives 55 A from B. Bus 2 is the **minimum point**.
4. $V_2=250-2.25-0.5=\mathbf{247.25}$ V.
5. Check from B: $250-55\times0.05=247.25$ V ✓ (B to bus 2 is 100 m, $0.05$ Ω).
:::

### 5.2 Unequal end voltages

:::derive Circulating current
1. Solve the problem as if the ends were at equal voltage, giving $I_{A0}$ and $I_{B0}$.
2. Now let $V_A>V_B$. The extra voltage $V_A-V_B$ drives an extra current $I_c$ from A to B along the whole length, whose resistance is $R$.
3. $I_cR=V_A-V_B$, so $I_c=\dfrac{V_A-V_B}R$
4. $I_A=I_{A0}+I_c$ and $I_B=I_{B0}-I_c$
:::

:::answer

**Reference equations:**

- Circulating current $I_c=\dfrac{V_A-V_B}{R}$, where $R$ is the total resistance of the whole distributor (A to B)
- It is added to $I_A$ and subtracted from $I_B$.
- (Why: superposition.
- The extra voltage alone drives $I_c$ round the path A–B through the resistance $R$.)

Data: same distributor as above ($I_{A0}=45$ A, $I_{B0}=55$ A, loop $0.5$ mΩ/m, 400 m, so $R=0.5\times10^{-3}\times400=0.2$ Ω), now $V_A=255$ V, $V_B=250$ V.

1. $I_c=\dfrac{255-250}{0.2}=\mathbf{25}$ A.
2. $I_A=45+25=\mathbf{70}$ A and $I_B=55-25=\mathbf{30}$ A.
3. Bus 2 still receives from both sides: from A, $70-40=30$ A after the first load, and 30 A from B.
4. $V_2=250-30\times0.05=\mathbf{248.5}$ V (from B, through $0.05$ Ω).
5. Check from A: $255-70\times0.05-30\times0.1=255-3.5-3=248.5$ V ✓.
:::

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

:::answer

**Reference equations** (uniform load $i$ A/m, loop resistance $r$ Ω/m, length $L$, ends at $V_A\ne V_B$):

- The minimum point is at $x=\dfrac L2+\dfrac{V_A-V_B}{i\,r\,L}$ from A
- The voltage there $V_{min}=V_A-\dfrac{i\,r\,x^2}{2}$.
- **Why:** at the minimum no current crosses, so A's drop $\dfrac{irx^2}2$ and B's drop $\dfrac{ir(L-x)^2}2$ differ by $V_A-V_B$
- Solving for $x$ gives the first formula.

Data: $L=500$ m, $i=1$ A/m, $r=0.2$ mΩ/m $=0.0002$ Ω/m, $V_A=245$ V, $V_B=240$ V.

1. $x=250+\dfrac{245-240}{1\times0.0002\times500}=250+\dfrac5{0.1}=\mathbf{300}$ m from A.
2. $V_{min}=245-\dfrac{1\times0.0002\times300^2}2=245-9=\mathbf{236}$ V.
3. Check from B: $240-\dfrac{1\times0.0002\times200^2}{2}=240-4=236$ V ✓.
:::

## 6. Ring main

{{fig:dsring|A ring fed at A. Assume a current I in AB, then write the others from the loads taken off.}}

:::derive Solving a ring
1. Cut the ring at A and treat it as a distributor fed at both ends from the same point, so $V_A=V_B$.
2. Let $I$ be the current in section AB (from A towards B). Then BC carries $I-I_B$, CD carries $I-I_B-I_C$, DA carries $I-I_B-I_C-I_D$.
3. Round the loop, the voltage returns to its start, so the sum of the drops is zero: $\sum(\text{current}\times\text{resistance})=0$.
4. Solve for $I$. A negative section current means the current flows the other way.
5. The point where the currents from the two sides meet is the lowest voltage point.
:::

:::answer

**Reference equations** (ring main fed at A, assumed current $I$ in AB):

- Currents in the other sections follow from KCL: $I_{BC}=I-I_B$, $I_{CD}=I-I_B-I_C$, $I_{DA}=I-I_B-I_C-I_D$.
- Kirchhoff's voltage law round the whole ring (the ends are the same point A, so the total drop is zero): $\sum I_kR_k=0$.

Data: loads B 20 A, C 30 A, D 50 A (total 100 A); $R_{AB}=R_{BC}=0.1$ Ω, $R_{CD}=R_{DA}=0.05$ Ω.

1. $0.1I+0.1(I-20)+0.05(I-50)+0.05(I-100)=0$.
2. $0.3I-2-2.5-5=0$, so $0.3I=9.5$ and $I=\mathbf{31.67}$ A.
3. $I_{BC}=11.67$ A. $I_{CD}=31.67-50=-18.33$ A (18.33 A flows from D to C). $I_{DA}=31.67-100=-68.33$ A (68.33 A flows from A to D).
4. Check at C: $11.67+18.33=30$ A $=I_C$ ✓. Lowest voltage at C (current arrives from both sides): drop $=0.1\times31.67+0.1\times11.67=\mathbf{4.33}$ V.
:::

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

:::answer

**Reference equations:**

- Drop in a section $\Delta V=I\,Z_{loop}\,l$ (complex), with section current found by adding the load currents beyond it (KCL)
- $I=|I|(\cos\phi-j\sin\phi)$ for a lagging load.
- Approximate scalar drop $|I|(R\cos\phi+X\sin\phi)$.

Data: loop impedance $0.2+j0.1$ mΩ/m, so $0.04+j0.02$ Ω per 200 m; load 1: 100 A at 0.8 lagging at 200 m; load 2: 50 A at unity pf at 400 m.

- *Do not double the impedance.* The figure given is the **loop** impedance, which already counts both the outgoing and the return conductor.
- If the data gave the impedance of **one** conductor ($0.1+j0.05$ mΩ/m), you would double it to get the loop value used here.
- For a three-phase balanced load there is no return current, so you use the per-phase (single-conductor) impedance and no doubling.

1. $I_1=100(0.8-j0.6)=80-j60$ A, $I_2=50$ A.
2. **Section 1 (0–200 m)** carries $I_1+I_2=130-j60$ A.
   - Multiply by the loop impedance $0.04+j0.02$ Ω, term by term:
     - $130\times0.04=5.2$
     - $130\times j0.02=j2.6$
     - $-j60\times0.04=-j2.4$
     - $-j60\times j0.02=+1.2$
   - Real: $5.2+1.2=6.4$. Imaginary: $2.6-2.4=0.2$.
   - Drop $=\mathbf{6.4+j0.2}$ V.
3. Section 2 (200–400 m) carries 50 A. Drop $=50(0.04+j0.02)=\mathbf{2+j1}$ V.
4. Total $=8.4+j1.2$ V, magnitude $\sqrt{8.4^2+1.2^2}=\mathbf{8.49}$ V.
5. Check section 1 with the approximation: $|I|=143.2$ A, $\varphi=24.8^\circ$: $143.2\,(0.04\times0.908+0.02\times0.420)=6.40$ V ✓.
:::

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

:::answer

**Reference equations:**

- For the same power $P$ and the same percentage loss, line current $I=\dfrac{P}{\sqrt3V\cos\phi}\propto\dfrac1V$.
- The percentage loss $=\dfrac{3I^2R}{P}\propto\dfrac{I^2\rho l}{A}$, so for a fixed percentage $A\propto I^2\propto\dfrac1{V^2}$, and the conductor volume $\propto A\propto\dfrac1{V^2}$.

Data: $11$ kV to $33$ kV, $n=\dfrac{33}{11}=3$.

1. Current falls to $\dfrac1n=\dfrac13$ of its value.
2. The area needed for the same percentage loss is $\dfrac1{n^2}=\dfrac19$.
3. Conductor volume becomes $\mathbf{1/9}$ (about 11 %) of the 11 kV value.
:::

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

:::answer
**Reference equation** (short feeder, approximate drop): $\Delta V\approx\dfrac{RP+XQ}{V}$ (V), with $R,X$ the feeder resistance and reactance (Ω), $P,Q$ the load real (W) and reactive (var) power, $V$ the receiving voltage (V). Why: the part of the drop in phase with $V$ is $RI\cos\phi+XI\sin\phi$, and $P=VI\cos\phi$, $Q=VI\sin\phi$, so it equals $\dfrac{RP+XQ}{V}$. A shunt capacitor of $Q_c$ reduces the line $Q$ to $Q-Q_c$.

Data: $V=11$ kV, $R=1$ Ω, $X=2$ Ω, $P=3$ MW at 0.8 lagging, so $Q=P\tan\phi=3\times0.75=2.25$ MVAr.

1. **Without a capacitor.**
   - $RP=1\times3\times10^6=3\times10^6$.
   - $XQ=2\times2.25\times10^6=4.5\times10^6$.
   - $\Delta V=\dfrac{3\times10^6+4.5\times10^6}{11\,000}=\dfrac{7.5\times10^6}{11\,000}=\mathbf{682}$ V.
   - As a percentage: $\dfrac{682}{11\,000}=6.2\%$.
2. With a 1.5 MVAr shunt capacitor: $Q=2.25-1.5=0.75$ MVAr.
3. $\Delta V=\dfrac{3\times10^6+2\times0.75\times10^6}{11000}=\dfrac{4.5\times10^6}{11000}=\mathbf{409}$ V, or $3.7\%$.
4. Check: the drop falls by $\dfrac{X\,Q_c}{V}=\dfrac{2\times1.5\times10^6}{11000}=273$ V, and $682-273=409$ V ✓.
:::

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
**Reference equations** (uniform load $i$ A/m over length $l$, total $I=il$; loop resistance $r$ Ω/m so $R=rl$):

- Fed at one end: $\Delta V=\dfrac{IR}{2}$. Fed at both ends with equal voltages: $\Delta V_{max}=\dfrac{IR}{8}$.

- **Derivation.** At distance $x$ from the feeding end the current is $i(l-x)$ and the drop in a length $dx$ is $i(l-x)\,r\,dx$.
- Integrating from 0 to $l$: $\Delta V=ir\dfrac{l^2}{2}=\dfrac{IR}{2}$.
- For two ends, each half of length $l/2$ carries half the load, $I/2$ with $R/2$: $\Delta V=\dfrac{(I/2)(R/2)}{2}=\dfrac{IR}{8}$.

1. $I=0.5\times400=200$ A. $R=0.2\times10^{-3}\times400=0.08$ Ω.
2. One end: $\dfrac{200\times0.08}{2}=$ **8 V**.
3. Both ends: $\dfrac{200\times0.08}{8}=$ **2 V** (a quarter of the drop).
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. Fed at A: 30 A at 100 m, 40 A at 250 m, 20 A at 400 m; loop 0.4 mΩ/m. Total drop.

:::answer
**Reference equation.** The drop in each section is (current carried by the section) × (resistance of the section); add the sections:
$$\Delta V=\sum_k I_kR_k,\qquad R_k=r\,\ell_k$$
$r=0.4$ mΩ/m is the loop resistance (go and return already included).

| Section | Length (m) | Current carried (A) | $R_k$ (Ω) | Drop (V) |
|---|---|---|---|---|
| A to 100 m | 100 | $30+40+20=90$ | $0.0004\times100=0.04$ | $90\times0.04=3.6$ |
| 100 to 250 m | 150 | $40+20=60$ | $0.06$ | $60\times0.06=3.6$ |
| 250 to 400 m | 150 | $20$ | $0.06$ | $20\times0.06=1.2$ |

Total drop $=3.6+3.6+1.2=$ **8.4 V**.
:::

**3.** <span class="tag">GATE</span> Practice. 400 m fed at both ends at 250 V; 40 A at 100 m, 60 A at 300 m; loop 0.5 mΩ/m. Currents and lowest voltage.

:::answer

**Reference equations** (two ends fed at equal voltage):

- Take moments of the load currents about end A. With equal end voltages the total drop from A and from B to any point must match, which gives
$$I_B=\frac{\sum I_kx_k}{l},\qquad I_A=I_{total}-I_B$$
where $x_k$ is the distance of load $k$ from A. The point of minimum voltage is where the feeding currents meet.

1. $I_B=\dfrac{40\times100+60\times300}{400}=\dfrac{22000}{400}=$ **55 A**.
2. $I_A=100-55=$ **45 A**.
3. Currents along the line: A to 100 m: 45 A; 100 to 300 m: $45-40=5$ A (towards the 300 m load); 300 to 400 m: 55 A from B. So the 300 m load is fed from both sides: this is the minimum point.
4. Loop resistance $=0.5$ mΩ/m $=0.0005$ Ω/m. From B: $R=0.0005\times100=0.05$ Ω.
5. $V_{min}=250-55\times0.05=$ **247.25 V**.
6. Check from A: $250-(45\times100+5\times200)\times0.0005=250-2.75=247.25$ V ✓.
:::

**4.** <span class="tag">GATE</span> Practice. Same, but $V_A=255$ V, $V_B=250$ V.

:::answer
**Reference equations.** When the end voltages differ, add a **circulating current** driven by the difference:
$$I_{circ}=\frac{V_A-V_B}{R_{total}},\qquad I_A=I_A^{(0)}+I_{circ},\quad I_B=I_B^{(0)}-I_{circ}$$
where $I^{(0)}$ are the currents for equal voltages (from the previous question: 45 A and 55 A).

1. $R_{total}=0.0005\times400=0.2$ Ω.
2. $I_{circ}=\dfrac{255-250}{0.2}=25$ A (flows from A to B).
3. $I_A=45+25=$ **70 A**, $I_B=55-25=$ **30 A**. Check: $70+30=100$ ✓.
4. Section A to 100 m carries 70 A, 100 to 300 m carries $70-40=30$ A, and from B 30 A. Both sides give 30 A into the 300 m load (60 A): minimum point at 300 m.
5. $V_{min}=250-30\times0.05=$ **248.5 V**.
:::

**5.** <span class="tag">IES</span> Practice. 500 m, 1 A/m, loop 0.2 mΩ/m, ends at 245 V and 240 V. Minimum point and voltage.

:::answer
**Reference equations** (uniform load $i$ A/m, length $l$, loop resistance $r$ Ω/m, end voltages $V_A>V_B$). Let $x_0$ be the distance of the minimum-voltage point from A, where the current from A is exhausted: $I_A=ix_0$. The drop from A to that point is $\dfrac{r\,i\,x_0^2}{2}$, and from B it is $\dfrac{r\,i\,(l-x_0)^2}{2}$. The two must end at the same voltage:
$$V_A-\tfrac12ri\,x_0^2=V_B-\tfrac12ri\,(l-x_0)^2\ \Rightarrow\ x_0=\frac l2+\frac{V_A-V_B}{ril}$$
1. $ri=0.0002\times1=0.0002$ V/m². $ril=0.0002\times500=0.1$ V/m·... so $\dfrac{V_A-V_B}{ril}=\dfrac{5}{0.1}=50$ m.
2. $x_0=250+50=$ **300 m** from A.
3. $V_{min}=245-\dfrac{0.0002\times1\times300^2}{2}=245-9=$ **236 V**.
4. Check from B: $240-\dfrac{0.0002\times200^2}{2}=240-4=236$ V ✓.
:::

**6.** <span class="tag">IES</span> Practice. Ring fed at A with loads B 20 A, C 30 A, D 50 A; loop resistances AB 0.1, BC 0.1, CD 0.05, DA 0.05 Ω. Section currents.

:::answer
**Reference equations** (ring main fed at A). Let the current in section AB be $I$ (unknown, flowing A→B→C→D). By Kirchhoff's current law each section current is reduced by the load at the node before it. Kirchhoff's voltage law round the closed ring (the ring starts and ends at the same point A, so the total drop is zero):
$$\sum I_kR_k=0$$
1. Section currents: AB $=I$; BC $=I-20$; CD $=I-50$ (after C's 30 A); DA $=I-100$ (after D's 50 A).
2. $0.1I+0.1(I-20)+0.05(I-50)+0.05(I-100)=0$.
3. **Solve for $I$.**
   - Expand each product: $0.1I+(0.1I-2)+(0.05I-2.5)+(0.05I-5)=0$.
   - Collect the terms in $I$: $0.1+0.1+0.05+0.05=0.3$, so $0.3I$.
   - Collect the constants: $-2-2.5-5=-9.5$.
   - So $0.3I-9.5=0$.
   - $0.3I=9.5$.
   - $I=\dfrac{9.5}{0.3}=31.67$ A.
4. AB $=$ **31.67 A**; BC $=11.67$ A (B to C); CD $=-18.33$ A (that is, **18.33 A flows from D to C**); DA $=-68.33$ A (**68.33 A flows from A to D**).
5. Both directions feed point C (11.67 A from B, 18.33 A from D, total 30 A), so C is the **lowest-voltage** point.
6. Drop to C via B: $31.67\times0.1+11.67\times0.1=3.17+1.17=$ **4.33 V**. (Via D: $68.33\times0.05+18.33\times0.05=3.42+0.92=4.33$ V ✓.)
:::

**7.** <span class="tag">ISRO</span> Practice. A uniformly loaded distributor fed at one end: $I=150$ A, $R=0.06$ Ω. Drop and loss.

:::answer
**Reference equations** (uniform load, fed at one end, total current $I$, total loop resistance $R$):
$$\Delta V=\frac{IR}{2},\qquad P_{loss}=\frac{I^2R}{3}$$

- **Derivation of the loss.** Current at distance $x$ from the far end is $i=\dfrac{Ix}{l}$.
- Loss $=\int_0^l i^2\,r\,dx=\dfrac{I^2r}{l^2}\cdot\dfrac{l^3}{3}=\dfrac{I^2(rl)}{3}=\dfrac{I^2R}{3}$.

1. $\Delta V=\dfrac{150\times0.06}{2}=$ **4.5 V**.
2. $P_{loss}=\dfrac{150^2\times0.06}{3}=\dfrac{1350}{3}=$ **450 W**.
3. Compare with a lumped load $I$ at the far end: loss $I^2R=1350$ W. The uniform load gives one third of it.
:::

**8.** <span class="tag">GATE</span> Practice. Voltage raised from 11 kV to 33 kV for the same power and percentage loss. Conductor volume.

:::answer
**Reference equations.** For fixed power $P$ and fixed *percentage* loss:
$$I=\frac PV,\qquad\%\text{loss}=\frac{I^2R}{P}=\frac{P\rho l}{aV^2}\ \Rightarrow\ a\propto\frac1{V^2}$$
(the conductor length $l$ is the same).

1. Volume of conductor $\propto a\,l\propto\dfrac1{V^2}$.
2. Voltage ratio $n=\dfrac{33}{11}=3$, so volume ratio $=\dfrac1{n^2}=\dfrac19$.
3. The new volume is **one ninth** of the old. (If the criterion were instead a fixed current density, the area would only fall to $1/3$.)
:::

**9.** A three-wire DC system and a two-wire system deliver the same power at the same loss, with the neutral half of an outer. Copper ratio?

:::answer
**Reference setup** (derived in section 8). Compare a two-wire dc system at voltage $V$ with a three-wire system of $\pm V$ (so $2V$ across the outers), balanced, neutral half the area of an outer.

1. Two-wire: current $I=P/V$, conductor area $a$ each. Loss $=2I^2\rho l/a$. Copper $=2al$.
2. Three-wire: each outer carries $P/2V=I/2$; the neutral carries nothing.
3. Equal loss: $2(I/2)^2\dfrac{\rho l}{a'}=2I^2\dfrac{\rho l}{a}$, so $a'=\dfrac a4$.
4. Copper: $2a'l+\dfrac{a'}2l=2.5\times\dfrac a4\,l=\dfrac58\,al$.
5. Ratio $=\dfrac{5a/8}{2a}=$ **5/16** $=31.25\%$ of the two-wire copper.
:::

## 14. Concept questions

**Why does feeding both ends help so much?**

:::answer
**Reasoning with the equations.**

1. One end: $\Delta V=\dfrac{IR}{2}$.
2. Fed at both ends with equal voltages, the load splits at the mid-point: each half carries $\dfrac I2$ over a resistance $\dfrac R2$, and is like a single-fed distributor of half the length.
3. Its maximum drop is $\dfrac{(I/2)(R/2)}{2}=\dfrac{IR}{8}$: a quarter of the single-ended drop.
4. The two factors help together: half the current times half the resistance gives a quarter of the drop (and the loss falls to a quarter as well, $2\times\dfrac{(I/2)^2(R/2)}3=\dfrac{I^2R}{12}$ against $\dfrac{I^2R}3$).
:::

**Why is the loss $I^2R/3$ and not $I^2R/4$?**

:::answer
**Derivation.**

1. The loss is $\int i^2\,dR$, the *average of the square* of the current along the line, not the square of the average.
2. **Loss with the load spread uniformly.**
   - Current at distance $x$ from the far end: $i=\dfrac{Ix}{l}$.
   - Loss in a small element $dx$: $i^2r\,dx=\left(\dfrac{Ix}{l}\right)^2r\,dx$.
   - Integrate: $\displaystyle\int_0^l\dfrac{I^2x^2r}{l^2}dx=\dfrac{I^2r}{l^2}\cdot\dfrac{l^3}{3}$.
   - Simplify: $\dfrac{I^2rl}{3}=\dfrac{I^2R}{3}$, with $R=rl$ the total resistance.
3. If you used the average current $I/2$ over the whole resistance you would get $\dfrac{(I/2)^2R}{1}=\dfrac{I^2R}{4}$. That is smaller, because $\overline{i^2}>(\bar i)^2$ (the larger currents near the source count more). The exact value is $\dfrac13$.
:::

**Why must an isolator not break load current?**

:::answer
**Reasoning.**

1. An isolator is a switch with visible air gap, used to isolate a section for maintenance when the current is already zero. It has no arc-control chamber, no blast of air or SF₆, no oil or vacuum.
2. Opening a circuit with current $I$ in an inductive circuit makes a voltage $L\,di/dt$ across the opening contacts, enough to strike an arc.
3. An arc in free air keeps burning at the contact gap, becoming longer, and could last for seconds: the contacts melt, and it endangers the operator.
4. A circuit breaker has arc-quenching means; the isolator must be opened only after the breaker has cleared the current (interlock).
:::

**Why does a shunt capacitor raise the voltage at the end of a feeder?**

:::answer
**Reasoning with the equation.** For a feeder with $R+jX$ carrying $P+jQ$ at voltage $V$, the approximate drop is
$$\Delta V\approx\frac{PR+QX}{V}$$
1. A shunt capacitor at the load supplies reactive power $Q_c$ locally.
2. The feeder now carries only $Q-Q_c$, so $\Delta V\approx\dfrac{PR+(Q-Q_c)X}{V}$.
3. The drop falls by $\dfrac{Q_cX}{V}$. On an inductive feeder ($X>R$) this is the larger part, so the voltage at the end rises by about this amount. Less reactive current also means a smaller $I^2R$ loss.
:::
