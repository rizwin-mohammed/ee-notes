# DC machines

> Step-by-step derivations with figures: [textbook detail page](em-dc-detail.html).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $E_a=K\phi\omega$, $T=K\phi I_a$ | generated EMF, torque; $K=PZ/2\pi A$ |
| $P$, $Z$, $A$ | poles, armature conductors, parallel paths |
| $R_a$, $R_f$, $R_{se}$ | armature, shunt field, series field resistance |
| $N$, $\omega$ | speed in rpm, rad/s |

Motor: $V=E_a+I_aR_a$ (+ brush drop). Generator: $E_a=V+I_aR_a$. Linear magnetisation is assumed only where stated.

## The idea first

One machine, two roles. Conductors moving in a field generate an EMF; the same conductors carrying current feel a force. The commutator keeps the current under each pole in the same direction, turning AC in the coil into DC at the terminals.

## EMF and torque

:::derive Derivation
1. One revolution: a conductor cuts $P\phi$ webers
2. Time for one revolution $=60/N$ s
3. EMF per conductor $=P\phi N/60$
4. Conductors in series per path $=Z/A$
5. $E=\dfrac{P\phi N}{60}\times\dfrac ZA$
:::

:::result
$$E=\frac{P\phi ZN}{60A}=K_a\phi\,\omega,\qquad T=K_a\phi I_a,\qquad K_a=\frac{PZ}{2\pi A}$$
:::

Lap winding $A=mP$ (high current); wave winding $A=2m$ (high voltage).

Generator: $E=V+I_aR_a+V_{br}$. Motor: $V=E+I_aR_a+V_{br}$.

$$N\propto\frac{V-I_aR_a}{\phi}$$

## Armature reaction and commutation

Armature mmf is at right angles to the field (cross-magnetising): it distorts the flux, shifts the neutral plane, and with saturation reduces total flux. Brush shift adds a demagnetising part.

With $\theta_m$ mechanical brush shift: demagnetising AT/pole $=ZI_c\theta_m/360$, cross AT/pole $=ZI_c\left(\dfrac1{2P}-\dfrac{\theta_m}{360}\right)$, where $I_c=I_a/A$.

- **Compensating winding** (in pole faces, in series with armature) cancels armature mmf under the poles.
- **Interpoles** (in series) cancel reactance voltage $L\,2I_c/T_c$ in the coil being commutated.

## Generator characteristics

**Self-excitation** of a shunt generator needs: residual flux, correct field connection, field resistance below the **critical resistance**, and speed above the critical speed.

External characteristic: separately excited falls slightly; shunt falls more; series rises; cumulative compound can be flat, under or over.

## Motor characteristics and speed control

{{fig:dcchar|Shunt and series motors.}}

| Motor | Behaviour | Use |
|---|---|---|
| Shunt | nearly constant speed | lathes, fans |
| Series | high starting torque, $T\propto I_a^2$; **runs away on no load** | traction, cranes |
| Compound | in between | presses, rolling mills |

| Method | Speed range | Nature |
|---|---|---|
| Armature voltage / resistance | below base speed | constant torque |
| Field weakening | above base speed | constant power |
| Ward-Leonard or converter | both directions, smooth | four-quadrant |

**Starting:** at rest $E=0$, so $I_a=V/R_a$ is very large; starters add resistance. **Braking:** regenerative ($E>V$), dynamic (supply removed, resistor across armature), plugging (supply reversed; current $(V+E)/R$).

## Losses, efficiency and tests

:::derive
1. $\eta=\dfrac{VI}{VI+W_c+I^2R}$
2. Minimise $W_c/I+IR$
3. Derivative: $-W_c/I^2+R=0$
4. So $I^2R=W_c$
5. Maximum power: $P_m=VI_a-I_a^2R_a$
6. $dP_m/dI_a=0$ gives $I_aR_a=V/2$
:::

:::result
Maximum efficiency when variable loss = constant loss. Maximum mechanical power developed when $E=V/2$.
:::

- **Swinburne:** no-load test, only for constant-flux machines; ignores stray load loss.
- **Hopkinson:** two identical machines back to back at full load.
- **Retardation:** finds rotational loss from $J\omega\,d\omega/dt$. **Field's test:** series machines.

## Construction, and why each part is made so

| Part | Material and reason |
|---|---|
| Yoke | cast or fabricated steel: mechanical frame and return flux path |
| Main poles | laminated, to limit pole-face eddy loss from armature slot ripple |
| Interpoles | narrow poles between main poles, tapered to avoid saturation at the root |
| Armature core | laminated silicon steel: it sees alternating flux |
| Commutator | hard-drawn copper segments with mica between: wear resistance and insulation |
| Brushes | carbon or electro-graphite: self-lubricating, contact resistance helps commutation |

On load the field winding is simply a powerful electromagnet: it takes power only to supply its own copper loss. The armature does the energy conversion.

## Which MMF moves relative to what

The **field MMF is stationary**. The armature conductors rotate, but the commutator keeps the current pattern fixed in space, so the **armature MMF is also stationary with respect to the field** (and rotates backwards with respect to the armature). Two stationary fields at 90° electrical give steady torque.

## Reactance voltage and interpoles

:::derive
1. Coil current goes from $+I_c$ to $-I_c$
2. Change $=2I_c$ in time $T_c$
3. Average reactance voltage $=L\times 2I_c/T_c$
:::

:::result
$$E_r=L\frac{2I_c}{T_c}$$
:::

It grows with armature current, speed (shorter $T_c$) and core length (larger $L$). Interpole MMF must exceed armature MMF in the interpolar zone: the excess creates the flux that generates an EMF opposing $E_r$. Interpoles are in series with the armature so that they track the load.

## Shunt generator: conditions for build-up

1. There must be residual magnetism.
2. The field connection must aid it for the given direction of rotation.
3. Field resistance below the **critical resistance** (or speed above critical speed).
4. No open circuit in field or armature; good brush contact.

Running in reverse makes the field current cancel the residual flux, so the machine fails to excite.

## Compound machine that changes role

A **cumulative compound generator** whose prime mover fails keeps turning, in the same direction, as a motor fed from the bus. Armature and series-field current reverse but shunt-field current does not, so it runs as a **differential compound motor**.

## Starters

Starting current is $V/R_a$ because $E=0$, often 10 to 20 times rated, so resistance is inserted and cut out as speed rises.

- **3-point starter:** the hold-on (no-volt) coil is in series with the shunt field. Weakening the field for high speed can release the handle. Suits shunt and compound motors.
- **4-point starter:** the hold-on coil has its own path across the line, so field control does not affect it.
- **2-point starter:** for series motors. A 3-point starter is not suitable, because there is no separate shunt field for the coil.

## Open-field cases

- Shunt motor, field opens while running lightly loaded: flux falls to the residual value and the speed rises dangerously.
- Shunt field open in a **compound** motor: the series field remains, so it behaves as a series motor: it starts and runs under load but races at light load.
- At start with an open shunt field on a plain shunt motor: very little torque, heavy current.

## Choosing a motor for the load

**Punch presses and shears** take an intermittent load with sharp peaks. A cumulative compound motor with a flywheel is used: the drooping speed lets the flywheel deliver the peak. Traction and cranes use series motors; lathes and fans use shunt motors; rolling mills use separately excited motors with converters.

## Ward-Leonard control and electric braking

A motor–generator set feeds the armature of the working motor from a generator whose field is varied and reversed. It gives smooth speed control from near zero in both directions at full torque, with regeneration. The thyristor converter is the static version.

| Braking | Method | Energy goes to | Note |
|---|---|---|---|
| regenerative | $E_a>V$ | supply | only above the no-load speed (or with reduced $V$) |
| dynamic (rheostatic) | disconnect armature, close on $R$ | resistor | torque dies with speed |
| plugging | reverse armature supply | resistor, plus supply input | $I=(V+E_a)/(R_a+R)$; disconnect at zero speed |

Keep the field excited during braking. Series motors need the field or armature connections handled so that the field current keeps its direction.

## Testing large machines

| Test | Needs | Gives | Limitation |
|---|---|---|---|
| Swinburne | no-load run | efficiency at any load | ignores stray load loss and temperature rise; not for series motors |
| Hopkinson | two identical coupled machines | full-load heating, commutation | needs a matched pair |

## Key points: armature winding

- A conductor is one coil side of one turn. A coil of $T$ turns has $2T$ conductors, so $Z=2CT$ ($C$ = coils = commutator segments).
- Parallel paths: lap $A=mP$, wave $A=2m$ ($m$ = plex: simplex 1, duplex 2).
- Conductors in series per path $=Z/A$. Terminal EMF is the EMF of **one path**.
- Current per conductor $I_c=I_a/A$. Total armature current divides equally among the paths.
- $E_a=\dfrac{P\phi ZN}{60A}=k_a\phi\omega$, $T=k_a\phi I_a$, $k_a=\dfrac{PZ}{2\pi A}$.
- Lap: more paths, so **high current, low voltage**. Wave: two paths, so **high voltage, low current**.
- Same armature reconnected lap → wave: voltage $\times P/2$, current rating $\times 2/P$, **power unchanged**, torque rating unchanged.
- Armature resistance $=R_{all}/A^2$ ($R_{all}$ = all conductors in series). So $R_{wave}=R_{lap}(P/2)^2$ (simplex).
- Wave needs only 2 brush positions whatever $P$ is; lap needs $P$. More brush sets are often fitted to wave to shorten the commutator.
- Wave advantage: each path has conductors under **all** poles, so unequal pole fluxes cause no circulating current. **No equalizer rings** needed.
- Lap drawback: unequal flux (bearing wear, uneven gap) gives unequal path EMFs; equalizer rings carry the circulating current so the brushes do not.
- Dummy coils: used in wave windings when slots × coil sides do not fit the pitch rule; they give mechanical balance only and carry no current.
- Lap commutator pitch $y_c=\pm m$. Wave $y_c=\dfrac{C\pm m}{P/2}$, which must be an integer.
- Back pitch $y_b$ and front pitch $y_f$ are odd. Lap: $y_b-y_f=\pm2m$. Wave: average pitch $(y_b+y_f)/2=(Z\pm2)/P$.
- $y_b>y_f$ progressive, $y_b<y_f$ retrogressive (lap).

:::answer
**Reference equations:** number of parallel paths $A=P$ (lap) or $A=2$ (wave); conductors in series per path $=\dfrac ZA$; current per path $=\dfrac{I_a}{A}$.

Data: $P=4$ poles, $I_a=80$ A, $Z=400$ conductors.

1. **Lap:** $A=4$; conductors per path $=\dfrac{400}{4}=\mathbf{100}$; current per path $=\dfrac{80}4=\mathbf{20}$ A.
2. **Wave:** $A=2$; conductors per path $=\dfrac{400}2=\mathbf{200}$; current per path $=\dfrac{80}{2}=\mathbf{40}$ A.
3. Check: the product (paths) $\times$ (current per path) is $4\times20=2\times40=80$ A in both ✓. The wave winding has twice the series conductors, so twice the EMF per path, which is why it suits high voltage and low current.
:::

## Key points: armature reaction and commutation

- Total armature AT per pole $=\dfrac{ZI_c}{2P}$.
- Brush shift $\theta_m$ mechanical degrees: demagnetising AT/pole $=ZI_c\dfrac{\theta_m}{360}$; cross-magnetising $=ZI_c\left(\dfrac1{2P}-\dfrac{\theta_m}{360}\right)$.
- Generator: brushes shifted in the direction of rotation; motor: against it.
- Cross magnetisation shifts the magnetic neutral axis and, through saturation, slightly reduces total flux.
- Interpoles: in **series** with armature, on the neutral axis. Generator: same polarity as the next main pole ahead; motor: as the pole behind.
- Compensating winding: in pole-face slots, series with armature; AT/pole $=\dfrac{ZI_c}{2P}\times\dfrac{\text{pole arc}}{\text{pole pitch}}$.
- Commutation: linear is ideal; under-commutation sparks at the trailing brush edge; over-commutation at the leading edge.

## Key points: characteristics and tests

- Build-up needs residual flux, correct field polarity, $R_f<R_{critical}$ at that speed, speed above critical.
- $R_{critical}$ is proportional to speed.
- Series motor: $T\propto I_a^2$ unsaturated, $\propto I_a$ saturated; never run on no load.
- Armature voltage control: below base speed, constant torque. Field weakening: above base speed, constant power.
- Swinburne: shunt and compound only, no-load test. Hopkinson: two identical machines, full-load conditions at loss power only. Retardation: rotational losses. Field test: two series motors.

## Brush position, connections of compound machines and characteristics <span class="tag">GATE</span>

**EMF against brush position.** Each parallel path collects the EMF of the coils between brushes. It is greatest with brushes on the magnetic neutral axis; shifting them by $\theta$ electrical degrees gives about $E\cos\theta$, and zero at $90^\circ$. Across diametrically placed slip-rings the same winding gives an alternating voltage.

| Compound connection | Shunt field is across | Series field carries |
|---|---|---|
| long shunt | armature **and** series field (line) | $I_a$ |
| short shunt | armature only | $I_L$ |

| Generator | Terminal voltage as load rises |
|---|---|
| separately excited | falls slightly: $I_aR_a$ and armature reaction |
| shunt | falls more, since field current falls too |
| series | rises with load until saturation |
| over-compound | rises |
| level (flat) compound | same at no load and full load |
| under-compound | falls a little |
| differential compound | falls steeply: welding sets |

:::derive Speed–torque line of a separately excited or shunt motor
1. $V=K\phi\,\omega+I_aR_a$
2. $T=K\phi I_a$
3. Eliminate $I_a$
:::

:::result
$$\omega=\frac{V}{K\phi}-\frac{R_a}{(K\phi)^2}\,T$$
Armature voltage shifts the line parallel (below base speed, constant torque); weaker field raises no-load speed and steepens it (above base speed, constant power); added armature resistance only steepens it.
:::

For a series motor with an unsaturated field $\omega=\dfrac{V}{\sqrt{K_sT}}-\dfrac{R_a+R_{se}}{K_s}$; once saturated it behaves like a shunt motor line. Never run a series motor without load or drive it through a belt.

## Scaling and proportionality

| Motor | Speed | Torque |
|---|---|---|
| armature voltage control ($\phi$ fixed) | $\propto E_a$ | constant for rated $I_a$ |
| field weakening | $\propto1/\phi$ | $\propto\phi$: constant power |
| series motor, unsaturated | $\propto1/I_a$ | $\propto I_a^2$ |
| lap to wave ($A$ from $P$ to 2) | | EMF $\times P/2$, current rating $\times2/P$, power same |

## Practice numericals

**1.** A 230 V shunt motor, $R_a=0.5$ Ω, runs at 1000 rpm taking $I_a=20$ A. A 2 Ω resistor is added at the same torque. New speed?

:::answer
**Reference equations** (dc shunt motor; $V$ terminal voltage, $I_a$ armature current, $R_a$ armature resistance, $E_b$ back emf):
$$E_b=V-I_a(R_a+R_{ext}),\qquad N\propto\frac{E_b}{\Phi},\qquad T\propto\Phi I_a$$
For the same torque and constant flux (shunt field unchanged), $I_a$ stays the same, and $N\propto E_b$.

1. $E_{b1}=230-20\times0.5=220$ V at 1000 rpm.
2. With the 2 Ω resistor in the armature circuit: $E_{b2}=230-20\times(0.5+2)=180$ V.
3. $N_2=1000\times\dfrac{180}{220}=$ **818 rpm**.
:::

**2.** A series motor takes 20 A at 1000 rpm, 240 V, total resistance 1 Ω. Torque is doubled; flux unsaturated. Find current and speed.

:::answer
**Reference equations** (series motor, unsaturated: $\Phi\propto I$):
$$T\propto\Phi I_a\propto I^2,\qquad E_b=V-IR,\qquad N\propto\frac{E_b}{\Phi}\propto\frac{E_b}{I}$$
1. **Torque doubled.** For a series motor $T\propto I^2$ (flux $\propto I$).
   - $\dfrac{T_2}{T_1}=\dfrac{I_2^2}{I_1^2}=2$.
   - $I_2^2=2I_1^2$, so $I_2=\sqrt2\,I_1=1.4142\times20=$ **28.28 A**.
2. **Back EMFs** (series resistance $1$ Ω, supply $240$ V).
   - $E_1=240-20\times1=220$ V.
   - $E_2=240-28.28\times1=211.72$ V.
3. **Speed ratio.** For a series motor $E\propto\Phi N\propto IN$, so $N\propto\dfrac{E}{I}$.
   - $\dfrac{E_1}{I_1}=\dfrac{220}{20}=11$.
   - $\dfrac{E_2}{I_2}=\dfrac{211.72}{28.28}=7.486$.
   - $\dfrac{N_2}{N_1}=\dfrac{7.486}{11}=0.6806$.
4. $N_2=1000\times0.6806=$ **681 rpm**. (More torque is at a lower speed, which is the series motor's characteristic.)
:::

**3.** 4-pole lap armature, 720 conductors, 0.02 Wb, 1000 rpm. Find emf.

:::answer
**Reference equation** (generated emf):
$$E=\frac{\Phi ZNP}{60A}$$
$\Phi$ flux per pole (Wb), $Z$ total armature conductors, $N$ speed (rpm), $P$ poles, $A$ parallel paths ($A=P$ for lap, $A=2$ for wave).

1. Lap winding: $A=P=4$, so $\dfrac PA=1$.
2. $E=\dfrac{0.02\times720\times1000}{60}\times1=$ **240 V**.
:::

## Build-up of a shunt generator: what happens if…

| Change | Builds up? |
|---|---|
| Rotation reversed | No: field current now opposes residual flux |
| Field connections reversed | No |
| Residual magnetism reversed | Yes, with reversed polarity |
| Rotation **and** field connections reversed | Yes, with reversed polarity |
| Field resistance above critical, or speed below critical | No (only a small residual voltage) |

**Why laminate the poles when the field is DC?** The rotating armature slots make the air-gap flux pulsate at the pole face, inducing eddy currents there.

## Fan loads and coupled series motors

For a fan $T\propto N^2$. For an unsaturated series motor $T\propto I^2$, so $I\propto N$. Then use $N\propto E/I$.

For two machines on one shaft, write each back EMF as $E_k=c_kNI$, using its own test data to find $c_kI$, and add the EMFs of machines in series.

## Past exam questions (worked)

<span class="tag">IES 2013</span> A 220 V shunt motor takes 20 A at 2500 rpm; $R_a=0.4$ Ω, $R_{sh}=176$ Ω. A 0.1 Ω series winding makes it long-shunt differential compound, changing flux by 11% at the same torque. Find the new speed.

:::answer
**Reference equations:** $E_b=V-I_aR$, $T\propto\Phi I_a$, $N\propto E_b/\Phi$. A *differential* compound field has the series winding opposing the shunt field, so it **weakens** the flux (here by 11 %). For a long-shunt connection the shunt winding sees the full supply voltage, so $I_{sh}$ is unchanged.

1. $I_{sh}=\dfrac{220}{176}=1.25$ A, so $I_{a1}=20-1.25=18.75$ A.
2. $E_1=220-18.75\times0.4=212.5$ V at 2500 rpm.
3. Same torque with flux $\Phi_2=0.89\Phi_1$: $I_{a2}=\dfrac{I_{a1}}{0.89}=21.07$ A.
4. Armature plus series winding: $R=0.4+0.1=0.5$ Ω. $E_2=220-21.07\times0.5=209.5$ V.
5. $N_2=N_1\dfrac{E_2}{E_1}\cdot\dfrac{\Phi_1}{\Phi_2}=2500\times\dfrac{209.5}{212.5}\times\dfrac1{0.89}=$ **2769 rpm**.
:::

<span class="tag">IES 2013</span> Two series motors, total resistance 0.36 Ω each, run at 700 and 750 rpm taking 50 A at 500 V. Coupled and connected in series on 500 V, drawing 50 A, find the speed.

:::answer
**Reference equations** (series motors, unsaturated): at the same current $I$ the flux is the same, so $E\propto N$. When coupled, both turn at the same speed $N$ and carry the same current.

1. Each motor on its own: $E=500-50\times0.36=482$ V. So at 50 A, $E_1=482$ V at 700 rpm and $E_2=482$ V at 750 rpm. Hence $E_1=\dfrac{482}{700}N$ and $E_2=\dfrac{482}{750}N$ at speed $N$.
2. In series on 500 V with 50 A: $E_1+E_2=500-50\times(0.36+0.36)=464$ V.
3. $482N\left(\dfrac1{700}+\dfrac1{750}\right)=464$. $\dfrac1{700}+\dfrac1{750}=0.0014286+0.0013333=0.0027619$.
4. $N=\dfrac{464}{482\times0.0027619}=\dfrac{464}{1.3312}=$ **348.5 rpm**.
:::

<span class="tag">IES 2016</span> A 240 V series motor takes 40 A at rated output, 1500 rpm; resistance 0.3 Ω. Find the added resistance for rated torque at starting and at 1000 rpm.

:::answer
**Reference equations** (series motor; rated torque means rated current, since $T\propto I^2$ when unsaturated, so $I=40$ A throughout):
$$R_{total}=\frac{V-E_b}{I},\qquad R_{added}=R_{total}-R_a,\qquad E_b\propto N\ (\text{same current, same flux})$$
1. **At starting:** $E_b=0$, so $R_{total}=\dfrac{240}{40}=6$ Ω. Added $=6-0.3=$ **5.7 Ω**.
2. **Rated condition:** $E_{b}=240-40\times0.3=228$ V at 1500 rpm.
3. **At 1000 rpm, same current:** $E_b=228\times\dfrac{1000}{1500}=152$ V.
4. $R_{total}=\dfrac{240-152}{40}=2.2$ Ω. Added $=2.2-0.3=$ **1.9 Ω**.
:::

<span class="tag">IES 2016</span> A 220 V series motor driving a fan takes 25 A at 300 rpm; $R_a=0.6$ Ω, $R_{se}=0.4$ Ω. Find fan power, torque, and the resistance for 200 rpm.

:::answer
**Reference equations** (series motor driving a fan). Fan torque $T\propto N^2$ and power $\propto N^3$. For a series motor (unsaturated) $T\propto I^2$ and $E\propto N\,I$. So $I\propto N$.

1. $E=220-25\times(0.6+0.4)=195$ V.
2. **Fan power** $=EI=195\times25=$ **4875 W**.
3. $\omega=\dfrac{2\pi\times300}{60}=31.42$ rad/s, so **torque** $=\dfrac{4875}{31.42}=$ **155 N·m**.
4. For 200 rpm: $I_2=25\times\dfrac{200}{300}=16.67$ A.
5. $E_2=195\times\dfrac{200}{300}\times\dfrac{16.67}{25}=195\times\dfrac23\times\dfrac23=86.7$ V.
6. $R_{total}=\dfrac{220-86.7}{16.67}=8$ Ω, so the added resistance $=8-1=$ **7 Ω**.
7. Fan power at 200 rpm $=86.7\times16.67=$ **1444 W** ($=4875\times(2/3)^3$ ✓).
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). 220 V shunt motor, $R_a=0.5$ Ω, $I_a=20$ A at 1000 rpm. Speed at the same torque with 2 Ω added.

:::answer
**Reference equations:** same as the first question. At the same torque with constant flux, $I_a$ is unchanged, and $N\propto E_b$.

1. $E_1=220-20\times0.5=210$ V at 1000 rpm.
2. $E_2=220-20\times(0.5+2)=170$ V.
3. $N_2=1000\times\dfrac{170}{210}=$ **809.5 rpm**.
:::

**B.** <span class="tag">GATE</span> Practice. The motor of A is plugged at 1000 rpm with current limited to 40 A. External resistance?

:::answer
**Reference equation** (plugging: the supply polarity is reversed so the supply voltage adds to the back emf):
$$I_a=\frac{V+E_b}{R_a+R_{ext}}$$
1. $E_b=210$ V at 1000 rpm (before plugging).
2. $R_a+R_{ext}=\dfrac{220+210}{40}=10.75$ Ω.
3. $R_{ext}=10.75-0.5=$ **10.25 Ω**.
4. Without the resistor the plugging current would be $\dfrac{430}{0.5}=860$ A, so the external resistance is essential.
:::

**C.** <span class="tag">PSC / KSEB</span> Practice. 4-pole lap armature, 480 conductors, 0.03 Wb, 1000 rpm. EMF, and EMF if wave wound.

:::answer
**Reference equation:** $E=\dfrac{\Phi ZNP}{60A}$, with $A=P$ for lap and $A=2$ for wave.

1. Lap: $A=4$. $E=\dfrac{0.03\times480\times1000\times4}{60\times4}=$ **240 V**.
2. Wave: $A=2$. $E=\dfrac{0.03\times480\times1000\times4}{60\times2}=$ **480 V**.
3. The wave winding gives twice the emf (and half the current for the same conductors and ratings).
:::

## Interview questions

**Why never start a series motor without load?**

:::answer
**Reasoning with the equation.** For a series motor $N\propto\dfrac{E_b}{\Phi}$ and the flux is produced by the load current: $\Phi\propto I$.

1. On no load, the armature current is very small, so $\Phi$ is tiny.
2. The motor must still generate $E_b\approx V$, so $N=\dfrac{E_b}{k\Phi}$ must become very large.
3. The speed rises until the machine (or its load) flies apart: **runaway**. So a series motor must have a load permanently coupled (a gear, never a belt) with a minimum of about 15 to 25 % of rated load.
:::

**Why is a series motor never run unloaded?**

:::answer
**Reasoning with the equation** ($N\propto E_b/\Phi$, with $\Phi\propto I_a$ in a series motor).

1. With the load removed, torque $T\propto I_a^2$ falls to a small value, so the current falls.
2. The flux falls with it, so the motor must speed up to build up the back emf $E_b\approx V$.
3. There is no no-load speed limit (it tends to infinity in theory), so the speed rises dangerously. That is why a series motor is never run unloaded and is not used with belt drives.
:::

**Why do interpoles carry armature current?**

:::answer
**Reasoning.**

1. During commutation the current in a coil reverses ($+I_c\to-I_c$) in the time $T_c$ the brush takes to pass a segment. The coil's inductance produces a **reactance voltage** $e_r=L\dfrac{di}{dt}\approx L\dfrac{2I_c}{T_c}$, proportional to the armature current $I_c=I_a/2$ (per parallel path).
2. Interpoles produce a flux in the commutating zone that induces a **cancelling** rotational emf, proportional to $I_a$ (their flux is proportional to the exciting current).
3. If the interpole winding were excited with a fixed current, the cancellation would be right for one load only. In series with the armature the cancelling emf grows with the load exactly as the reactance voltage does, so the cancellation holds over the whole range (below saturation).
:::
