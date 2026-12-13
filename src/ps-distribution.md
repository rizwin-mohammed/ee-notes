# Distribution systems, substations and voltage control

Cables, corona and insulators are in [Corona and cables](ps-cables-corona.html); power factor correction is in [Power system basics](ps-basics.html#power-factor-correction-why-how-how-far).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $r$ | resistance per metre of the **loop** (go and return), Ω/m |
| $R=rL$ | total loop resistance |
| $i$ | uniformly distributed load current, A/m |
| $I_k$, $l_k$ | $k$-th concentrated load and its distance from end A |
| $V_A$, $V_B$ | voltages at the feeding ends |

## The idea first

Three kinds of conductor carry power to the consumer, and each is sized by a different limit.

| Part | What it does | Current along it | Sized mainly by |
|---|---|---|---|
| **feeder** | substation to the area; no tappings | same everywhere | current-carrying capacity (heating) |
| **distributor** | tapped all along | varies from point to point | voltage drop |
| **service main** | distributor to one consumer | small | capacity and mechanical strength |

## Distributor with concentrated loads, fed at one end

1. The current in any section is the sum of all loads **beyond** it
2. Drop of a section = its current × its loop resistance
3. Total drop = sum of section drops, or equally the sum of moments $r\sum I_kl_k$
4. The far end has the lowest voltage

## Uniformly loaded, fed at one end

{{fig:distributor|Uniform loading: the current falls linearly from the feeding end, so the voltage falls along a parabola.}}

:::derive
1. Current at distance $x$: $i(L-x)$
2. Drop in $dx$: $i(L-x)\,r\,dx$
3. Integrate from 0 to $x$: $v(x)=ir\left(Lx-\dfrac{x^2}2\right)$
4. At the far end: $irL^2/2=IR/2$
:::

:::result
$V_{drop}=IR/2$ and power loss $=\displaystyle\int_0^L[i(L-x)]^2r\,dx=\frac{I^2R}3$, with $I=iL$.
:::

The drop is as if all the load sat at the **middle**; the loss is as if it sat at **one third** of the length.

## Fed at both ends

**Equal voltages, concentrated loads.** Take moments about A, as for a loaded beam:

$$I_B=\frac{\sum I_kl_k}{L},\qquad I_A=\sum I_k-I_B$$

The minimum potential point is the load that receives current from **both** sides.

**Unequal voltages.** Superpose a circulating current:

$$I_A=I_A(\text{equal ends})+\frac{V_A-V_B}{R}$$

**Uniform load.**

:::derive Position of the minimum
1. At the minimum point $x$ no current crosses: A supplies $ix$, B supplies $i(L-x)$
2. $V_A-irx^2/2=V_B-ir(L-x)^2/2$
3. Expand: $V_A-V_B=\dfrac{ir}2(2Lx-L^2)$
4. Solve for $x$
:::

:::result
$$x=\frac L2+\frac{V_A-V_B}{irL}$$
With $V_A=V_B$: $x=L/2$ and $V_{drop,max}=IR/8$, one quarter of the single-fed value.
:::

## Ring main

Treat it as a distributor fed at both ends with equal voltage: assume a current $I$ in the first section, write every other section as $I$ minus the loads passed, and set the **sum of drops round the loop to zero**. A negative result means the current flows the other way. An **interconnector** across the ring is solved with Thevenin: $I=V_{oc}/(R_{th}+R_{link})$.

## AC distributors

Add currents as **phasors**. State whether each load's power factor is referred to the **sending-end/reference voltage** or to the **voltage at its own point**; in the second case rotate the current by that point's angle. Section drop $\approx I(R\cos\phi+X\sin\phi)$.

## DC three-wire system

Outers at $+V$ and $-V$ with a neutral. Loads of $V$ connect to the neutral, motors across the outers ($2V$). The neutral carries only the difference $I_+-I_-$, so it is thin; a **balancer set** keeps the two voltages equal. With neutral of half the outer section, copper is $5/16$ of a two-wire system at $V$ delivering the same power with the same loss.

## Effect of raising the voltage

For the same power, length and material, voltage raised $n$ times:

| Held constant | Current | Conductor area |
|---|---|---|
| current density (heating limit) | $1/n$ | $1/n$ |
| percentage loss (or percentage drop) | $1/n$ | $1/n^2$ |

## Substations and busbar arrangements

Substations are **step-up** (at the station), **primary grid**, **secondary**, **distribution** (11 kV to 415/240 V), industrial and mobile; indoor, outdoor (air-insulated) or gas-insulated.

| Busbar scheme | Breakers per circuit | Merit / weakness |
|---|---|---|
| single bus | 1 | cheapest; bus fault loses everything |
| sectionalised single bus | 1 plus bus coupler | only one section lost |
| main and transfer | 1 plus transfer coupler | breaker maintenance without outage; main bus still a weak point |
| double bus, single breaker | 1 plus coupler | flexible; either bus can be taken out |
| one and a half breaker | 1.5 | high reliability; used at 400 kV and above |
| double bus, double breaker | 2 | best, costliest |
| ring bus | 1 | each circuit fed two ways; extension awkward |

An **isolator** is operated only off load; the order is open breaker, then isolators; earth switch last.

## Voltage control methods

| Method | How it works |
|---|---|
| excitation control (AVR) | changes reactive output of the generator |
| shunt capacitor / shunt reactor | supplies / absorbs vars locally |
| series capacitor | cancels part of line reactance |
| synchronous condenser | smooth supply or absorption of vars, adds inertia and fault level |
| SVC, STATCOM | fast electronic var control; see [FACTS](ps-hvdc-facts.html#facts) |
| off-load tap changer | seasonal setting, transformer de-energised |
| on-load tap changer (OLTC) | changes tap under load through a reactor or resistor |
| booster transformer | injects a small voltage in series with a feeder |
| induction regulator | rotor position sets the added voltage |

**Why an OLTC needs a reactor or resistor:** the new tap must be made before the old one is broken (or the load is interrupted), and while both touch, that impedance limits the circulating current of the short-circuited turns.

## Comparison table

| | Radial | Ring | Interconnected |
|---|---|---|---|
| feeding points | one | one, two paths | several |
| reliability | low | better | best |
| drop and fluctuation | high | lower | lowest |
| protection | simple overcurrent | directional | complex |

## Scaling table

| Change | Drop (uniform load) |
|---|---|
| fed both ends instead of one | $\times\tfrac14$ |
| length doubled, same A/m | $\times4$ |
| conductor area doubled | $\times\tfrac12$ |

## Worked numericals

**1.** <span class="tag">PSC / KSEB</span> Practice. Uniform load 0.5 A/m on 400 m, loop resistance 0.2 mΩ/m. Drop fed one end, and fed both ends.

:::answer
$I=200$ A, $R=0.08$ Ω: 8 V and 2 V.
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

**7.** <span class="tag">ISRO</span> Practice. A uniformly loaded distributor fed one end: $I=150$ A, $R=0.06$ Ω. Drop and loss.

:::answer
4.5 V; $150^2\times0.06/3=450$ W.
:::

**8.** <span class="tag">GATE</span> Practice. Voltage raised from 11 kV to 33 kV for the same power and percentage loss. Conductor volume.

:::answer
One ninth.
:::

## Concept questions

**Why is a distributor designed for voltage drop but a feeder for current?**

:::answer
Consumers on the distributor see its voltage directly; a feeder's drop can be corrected at its end by tap changing.
:::

**Why does feeding both ends help so much?**

:::answer
Each half behaves as a single-fed distributor of half length: half the current over half the resistance, a quarter of the drop.
:::

**Why is the loss $I^2R/3$ and not $I^2R/4$?**

:::answer
Loss averages the square of the current; the square of the average is smaller.
:::

**Why must an isolator not break load current?**

:::answer
It has no arc-quenching means.
:::
