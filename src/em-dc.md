# DC machines

One chapter: the idea, EMF and torque, armature windings, generator and motor characteristics, speed control, starting and braking, armature reaction, commutation, losses and tests, construction, then key points and worked questions.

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

## 1. EMF and torque

:::derive EMF equation
1. Let $P$ be the number of poles, $\Phi$ the flux per pole (Wb), $Z$ the total armature conductors, $A$ the number of parallel paths ($A=P$ for lap, $A=2$ for wave) and $N$ the speed (rpm).
2. One conductor cuts $P\Phi$ weber in one revolution. Revolutions per second $=\dfrac N{60}$, so it cuts $\dfrac{P\Phi N}{60}$ Wb/s: average EMF per conductor $=\dfrac{P\Phi N}{60}$ V.
3. The EMF of the armature is that of the conductors in **one** parallel path: $\dfrac ZA$ of them in series.
4. $E_a=\dfrac{P\Phi N}{60}\cdot\dfrac ZA=\dfrac{PZ\Phi N}{60A}$ V. With $\omega_m=\dfrac{2\pi N}{60}$: $E_a=\dfrac{PZ}{2\pi A}\Phi\omega_m=K_a\Phi\omega_m$ with $K_a=\dfrac{PZ}{2\pi A}$.
:::

:::derive Torque equation
1. Electrical power converted: $E_aI_a=K_a\Phi\omega_mI_a$.
2. Mechanical power $=T_e\omega_m$. Equate: $T_e=K_a\Phi I_a=\dfrac{PZ\Phi I_a}{2\pi A}$ N·m.
3. Check from the force on a conductor: current per conductor $\dfrac{I_a}A$, force $B\ell\dfrac{I_a}A$, torque $\times r$, over $Z$ conductors; $B\ell\cdot2\pi r\cdot$ (poles) gives the flux $P\Phi$ per revolution: $T=\dfrac{Z}{2\pi}\cdot P\Phi\cdot\dfrac{I_a}{A}$ ✓.
:::

:::result
$$E=\frac{P\phi ZN}{60A}=K_a\phi\,\omega,\qquad T=K_a\phi I_a,\qquad K_a=\frac{PZ}{2\pi A}$$
:::

:::answer

**Reference equations:**

- Generated EMF $E_a=\dfrac{P\,\Phi\,Z\,N}{60\,A}$ (V) and torque $T=\dfrac{P\,\Phi\,Z\,I_a}{2\pi A}$ (N·m), with $P$ poles, $\Phi$ flux per pole (Wb), $Z$ total armature conductors, $N$ speed (rpm), $A$ parallel paths ($A=P$ for lap), $I_a$ armature current (A).
- **Why:** each conductor cuts $P\Phi$ weber per revolution, i.e. $P\Phi N/60$ volts, and $Z/A$ of them are in series
- The torque follows from $E_aI_a=T\omega$.

Data: 4-pole lap ($A=4$), $Z=400$, $\Phi=0.02$ Wb, $N=1500$ rpm, $I_a=50$ A.

1. $E_a=\dfrac{4\times0.02\times400\times1500}{60\times4}=\dfrac{48\,000}{240}=\mathbf{200}$ V.
2. $T=\dfrac{4\times0.02\times400\times50}{2\pi\times4}=\dfrac{1600}{25.13}=\mathbf{63.7}$ N·m.
3. Check with power: $\omega=\dfrac{2\pi\times1500}{60}=157.1$ rad/s, so $T=\dfrac{E_aI_a}{\omega}=\dfrac{200\times50}{157.1}=63.7$ N·m ✓.
:::

**Generator and motor equations:** generator $E_a=V+I_aR_a$; motor $E_a=V-I_aR_a$ (the "back-EMF" $E_a$ opposes the applied $V$). Shunt: $I_{sh}=\dfrac V{R_{sh}}$ and $I_L=I_a\mp I_{sh}$. Series: $I_a=I_{se}=I_L$ and $E_a=V\mp I_a(R_a+R_{se})$. Long-shunt compound has the series field in the armature path; short-shunt has it in the line.

Generator: $E=V+I_aR_a+V_{br}$. Motor: $V=E+I_aR_a+V_{br}$.

### Which MMF moves relative to what

The **field MMF is stationary**. The armature conductors rotate, but the commutator keeps the current pattern fixed in space, so the **armature MMF is also stationary with respect to the field** (and rotates backwards with respect to the armature). Two stationary fields at 90° electrical give steady torque.

## 2. Armature windings

- The armature winding is a set of **coils**. Each coil has two sides (conductors) lying in slots under neighbouring poles, and its two ends are soldered to **commutator segments**.
- The segments are joined one after another around the commutator, so the coils form one closed loop. The brushes tap that loop at the points where the coil EMF is zero (the neutral zones).
- Between two brushes the coils that lie in between form one **parallel path**. The number of parallel paths is called $A$.
- The two classical ways of connecting the coil ends to the segments are the **lap** winding and the **wave** winding. They differ in how far apart on the commutator the two ends of a coil are joined.

### Symbols used in this section

- $P$ = number of poles. $Z$ = total number of armature conductors. $A$ = number of parallel paths.
- $C$ = number of coils, which equals the number of commutator segments (each segment joins two coil ends). $T$ = turns per coil, so $Z=2CT$.
- $m$ = **plex** of the winding: the number of independent windings on the armature (simplex 1, duplex 2, triplex 3). Most machines are simplex, $m=1$.
- $y_b$, $y_f$ = back and front pitch (in conductors). $y_c$ = commutator pitch (in segments).

### Lap and wave: what the pictures mean

{{fig:lapwave_coil|Left: a lap coil ends on adjacent commutator segments. Right: a wave coil ends on segments about two pole pitches apart.}}

- **Lap winding:** the end of one coil goes to the segment right next to where the coil began, so the next coil laps back over it. Neighbouring coils are in parallel groups under the same pole.
- **Wave winding:** the coil end goes forward to a segment about two pole pitches further on, so the winding travels round the armature under every N and S pole in turn, like a wave.
- **Why it matters:** a lap winding makes **many short parallel paths** (high current, low voltage). A wave winding makes **two long paths** (high voltage, low current).

:::derive Number of parallel paths and brushes
1. Each pole drives its own group of coils: the coils lying under one pole have EMFs in the same direction, and the group under the next pole has the opposite direction.
2. **Lap:** the coils of one pole stay together between two brush positions, so $P$ poles give $P$ groups, one parallel path each. Brushes of equal polarity are tied together, so $A=P$ and the number of brushes is $P$ (alternately $+$ and $-$). For a plex-$m$ winding $A=mP$.
3. **Wave:** after $P/2$ coils the winding has passed under every pole once and arrives next to where it started. The coils in series therefore have conductors under **all** poles, and the loop splits into only **two** halves between a $+$ brush and a $-$ brush. So $A=2$ (or $2m$ for plex $m$).
4. Therefore **wave needs only 2 brush positions however many poles**, while lap needs $P$. For wave, extra brush sets are sometimes fitted only to shorten the commutator, because the extra sets collect current from segments that already have the same potential.
5. Conductors per path $=\dfrac ZA$, so the EMF per path (the terminal EMF) is $E_a=\dfrac{P\phi ZN}{60A}$, and the current per path is $\dfrac{I_a}{A}$.
:::

{{fig:lapwave_paths|A four-pole machine: lap has four brushes and four parallel paths, wave has two brushes and two paths.}}

### Relations to remember

- A conductor is one coil side of one turn. A coil of $T$ turns has $2T$ conductors, so $Z=2CT$ ($C$ = coils = commutator segments).
- Parallel paths: lap $A=mP$, wave $A=2m$ ($m$ = plex: simplex 1, duplex 2). Lap: more paths, so **high current, low voltage**. Wave: two paths, so **high voltage, low current**.
- Terminal EMF is the EMF of **one path**. Total armature current divides equally among the paths: $I_c=I_a/A$.
- $E_a=\dfrac{P\phi ZN}{60A}=k_a\phi\omega$, $T=k_a\phi I_a$, $k_a=\dfrac{PZ}{2\pi A}$.
- Same armature reconnected lap to wave: voltage $\times P/2$, current rating $\times 2/P$, **power unchanged**, torque rating unchanged.
- Armature resistance $=R_{all}/A^2$ ($R_{all}$ = all conductors in series). So $R_{wave}=R_{lap}(P/2)^2$ (simplex).


:::derive Unequal pole fluxes: equalizer rings and why wave does not need them
1. In a lap winding each path lies under one pole only, so its EMF is proportional to that pole's flux.
2. If the pole fluxes differ (worn bearing, uneven air gap), the path EMFs differ even though the paths are connected in parallel by the brushes.
3. The difference drives a **circulating current** through the brushes. The brushes carry it as well as the load, so they overheat and spark.
4. **Equalizer rings** are low-resistance connections between points of the winding that should be at the same potential (points two pole pitches apart, i.e. every $C/(P/2)$ segments). The circulating current takes this easy route instead of passing through the brushes.
5. In a wave winding every path has conductors under **all** poles. A weak pole lowers both paths equally, so the two path EMFs stay equal and there is no circulating current. Wave needs no equalizer rings.
6. **Dummy coils:** the wave pitch rule needs $y_c=\dfrac{C\pm m}{P/2}$ to be a whole number. If the available number of slots and coil sides does not satisfy it, an extra coil is put in but not connected to the commutator. It carries no current and is there only for **mechanical balance**.
:::

{{fig:lapwave_coil|The pitches are counted in conductors along the armature and in commutator segments.}}

:::derive Pitches: where the formulas come from
1. **Back pitch $y_b$:** number of conductors between the two sides of one coil (counted at the back end, away from the commutator). **Front pitch $y_f$:** number of conductors from the bottom side of one coil to the top side of the next, at the commutator end. **Commutator pitch $y_c$:** number of segments between the two ends of a coil.
2. Number the conductors $1,2,3,\dots$ around the armature. Coil tops get the odd numbers and bottoms the even numbers, so each step from a top to a bottom (and back) is an **odd** number of conductors: $y_b$ and $y_f$ are both **odd**.
3. **Lap:** after one coil the winding moves forward $y_b-y_f$ conductors, and it must land on the next coil's top. For a simplex winding the next coil's top is two conductors further, so $y_b-y_f=\pm2$. For plex $m$: $y_b-y_f=\pm2m$. The commutator pitch is $y_c=\pm m$ (adjacent segment).
4. $y_b>y_f$ moves the winding **forward** (progressive, $y_c=+m$). $y_b<y_f$ moves it backward (retrogressive, $y_c=-m$). Retrogressive lap crosses its connectors, so progressive is used.
5. **Wave:** one coil moves the winding forward $y_b+y_f$ conductors. After $P/2$ coils it has gone once round the armature and must land next to the start: $\dfrac P2(y_b+y_f)=Z\pm2$. So the average pitch is $\dfrac{y_b+y_f}{2}=\dfrac{Z\pm2}{P}$. The $\pm2$ means it lands two conductors (one coil) ahead of or behind the start, which is what lets the winding close after going round in a single wave.
6. The same argument in segments: after $P/2$ coils the winding has advanced $C\pm m$ segments, so $y_c=\dfrac{C\pm m}{P/2}$, which must be a whole number.
:::

:::answer

**Reference equations:**

- Number of parallel paths $A=P$ (lap) or $A=2$ (wave).
- Conductors in series per path $=\dfrac ZA$.
- Current per path $=\dfrac{I_a}{A}$.

Data: $P=4$ poles, $I_a=80$ A, $Z=400$ conductors.

1. **Lap:** $A=4$; conductors per path $=\dfrac{400}{4}=\mathbf{100}$; current per path $=\dfrac{80}4=\mathbf{20}$ A.
2. **Wave:** $A=2$; conductors per path $=\dfrac{400}2=\mathbf{200}$; current per path $=\dfrac{80}{2}=\mathbf{40}$ A.
3. Check: the product (paths) $\times$ (current per path) is $4\times20=2\times40=80$ A in both ✓. The wave winding has twice the series conductors, so twice the EMF per path, which is why it suits high voltage and low current.
:::

:::answer

**Reference equations (pitches):**

- Lap: $y_b-y_f=\pm2$, $y_c=\pm1$, with $y_b=\dfrac ZP\pm1$ (odd).
- Wave: $\dfrac{y_b+y_f}2=\dfrac{Z\pm2}P$, $y_c=\dfrac{C\pm1}{P/2}$.

Data: 4-pole armature. (a) Lap, $C=20$ coils of one turn. (b) Wave, $C=21$ coils of one turn.

1. **(a) Lap:** $Z=2C=40$. $\dfrac ZP=10$, so $y_b=10+1=\mathbf{11}$ (odd ✓).
2. $y_f=y_b-2=\mathbf9$ (odd ✓), $y_c=+1$ (progressive since $y_b>y_f$).
3. **(b) Wave:** $Z=2\times21=42$. $\dfrac{y_b+y_f}{2}=\dfrac{42+2}{4}=11$, so $y_b=y_f=\mathbf{11}$ (odd ✓).
4. $y_c=\dfrac{21+1}{4/2}=\mathbf{11}$ segments, a whole number ✓.
5. Check the wave: after $P/2=2$ coils the winding has advanced $2\times11=22=C+1$ segments, i.e. one segment past the start ✓, so it closes.
:::

## 3. Characteristics

### Motor characteristics

{{fig:dc_chars|Speed and torque against armature current for the shunt, series and compound motors.}}

:::derive Speed equation and the shape of each curve
1. $E_a=V-I_aR_a=K_a\Phi\omega_m\Rightarrow\omega_m=\dfrac{V-I_aR_a}{K_a\Phi}$.
2. **Shunt motor:** $\Phi$ is almost constant, so $\omega_m$ falls only by the drop $I_aR_a$ (a few percent): a nearly constant-speed drive. Armature reaction weakens $\Phi$ a little, which can flatten the curve.
3. **Series motor:** $\Phi\propto I_a$ below saturation. Then $\omega_m\propto\dfrac{V-I_a(R_a+R_{se})}{I_a}\approx\dfrac1{I_a}$ and $T\propto\Phi I_a\propto I_a^2$. So at light load the speed is dangerously high: **never start a series motor without load**. At heavy load $T$ is high for a modest current: traction.
4. **Compound:** cumulative (series field aids shunt): a falling speed curve and a high starting torque; differential (series opposes): speed may rise with load (unstable, avoided).
5. Relation between two operating points of the same machine (constant flux): $\dfrac{N_2}{N_1}=\dfrac{E_{a2}}{E_{a1}}\cdot\dfrac{\Phi_1}{\Phi_2}=\dfrac{V_2-I_{a2}R_{a2}}{V_1-I_{a1}R_{a1}}\cdot\dfrac{\Phi_1}{\Phi_2}$.
:::

| Motor | Behaviour | Use |
|---|---|---|
| Shunt | nearly constant speed | lathes, fans |
| Series | high starting torque, $T\propto I_a^2$; **runs away on no load** | traction, cranes |
| Compound | in between | presses, rolling mills |

The relation between two operating points of the same machine is step 5 above. For the speed–torque line itself:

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

For a fan $T\propto N^2$. For an unsaturated series motor $T\propto I^2$, so $I\propto N$; then use $N\propto E/I$. For two machines on one shaft, write each back EMF as $E_k=c_kNI$ using its own test data, and add the EMFs of machines in series.

### Open-field cases

- Shunt motor, field opens while running lightly loaded: flux falls to the residual value and the speed rises dangerously.
- Shunt field open in a **compound** motor: the series field remains, so it behaves as a series motor: it starts and runs under load but races at light load.
- At start with an open shunt field on a plain shunt motor: very little torque, heavy current.

### Choosing a motor for the load

**Punch presses and shears** take an intermittent load with sharp peaks. A cumulative compound motor with a flywheel is used: the drooping speed lets the flywheel deliver the peak. Traction and cranes use series motors; lathes and fans use shunt motors; rolling mills use separately excited motors with converters.

### Compound machine that changes role

A **cumulative compound generator** whose prime mover fails keeps turning, in the same direction, as a motor fed from the bus. Armature and series-field current reverse but shunt-field current does not, so it runs as a **differential compound motor**.

### Compound connections and generator characteristics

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

External characteristic: separately excited falls slightly; shunt falls more; series rises; cumulative compound can be flat, under or over.

### Generator build-up

{{fig:dc_buildup|Voltage build-up of a shunt generator. The field-resistance line must cut the magnetisation curve.}}

A shunt generator builds up from residual magnetism $\Phi_r$: the residual EMF drives a small field current, which (if it aids $\Phi_r$) increases the flux, which increases the EMF. The process stops where the field-resistance line $V=I_fR_f$ intersects the magnetisation curve. A line that is tangent to the straight part of the curve gives the **critical field resistance**; above it the generator does not build up.

Conditions: (1) residual magnetism; (2) the field connection must aid it for the given direction of rotation; (3) field resistance below the **critical resistance** (or speed above the critical speed; $R_{critical}\propto$ speed); (4) no open circuit in field or armature and good brush contact.

| Change from a working machine | Result |
|---|---|
| speed direction reversed only | EMF reverses, field current reverses: **no build-up** (opposes residual) |
| field terminals reversed only | field current reverses: **no build-up** |
| rotation and field both reversed | builds up with opposite brush polarity |
| residual magnetism reversed only | builds up, opposite polarity |
| rotation and residual both reversed | no build-up |
| field and residual both reversed | no build-up |
| all three reversed | builds up, same polarity |
| field resistance above critical, or speed below critical | no build-up (only a small residual voltage) |

Rule: the field current must produce flux in the same direction as the residual. If the field winding is connected wrongly with respect to the armature (negative feedback), the voltage cannot build up: reverse either the field connection or the direction of rotation.

### Brush position and EMF

**EMF against brush position.** Each parallel path collects the EMF of the coils between brushes. It is greatest with brushes on the magnetic neutral axis; shifting them by $\theta$ electrical degrees gives about $E\cos\theta$, and zero at $90^\circ$. Across diametrically placed slip-rings the same winding gives an alternating voltage.

## 4. Speed control

| Method | Effect | Features |
|---|---|---|
| Armature resistance | $E_a$ falls, $N$ falls below base; $T=K\Phi I_a$ unchanged | lossy, poor regulation |
| Armature voltage (Ward–Leonard, chopper) | $N\propto V-I_aR_a$ | smooth, efficient, constant torque, from zero to base speed |
| Field flux reduction (field rheostat) | $N\propto\dfrac1\Phi$ | above base speed, constant power, limited by commutation |
| Series-parallel (traction) | motors in series then parallel | two voltage steps |

**Procedure for speed problems:** first find $I_a$ from the torque condition (constant torque with constant flux means $I_a$ unchanged), then $E_a=V-I_aR_a$, then $N_2/N_1=E_{a2}/E_{a1}$.

| Method | Speed range | Nature |
|---|---|---|
| Armature voltage / resistance | below base speed | constant torque |
| Field weakening | above base speed | constant power |
| Ward-Leonard or converter | both directions, smooth | four-quadrant |

A motor–generator set feeds the armature of the working motor from a generator whose field is varied and reversed. It gives smooth speed control from near zero in both directions at full torque, with regeneration. The thyristor converter is the static version.

:::answer

**Reference equations:**

- Motor armature loop $E_a=V-I_aR_{total}$
- $E_a\propto\Phi N$
- At constant flux $\dfrac{N_2}{N_1}=\dfrac{E_{a2}}{E_{a1}}$.
- At constant torque and constant flux ($T\propto\Phi I_a$) the armature current is unchanged.
- Symbols: $V$ supply, $R_a$ armature resistance, $R_{ext}$ added resistance.

Data: 220 V shunt motor, $R_a=0.5$ Ω, $I_a=20$ A at 1000 rpm; add 1 Ω in the armature circuit, $I_a$ unchanged.

1. $E_{a1}=220-20\times0.5=\mathbf{210}$ V.
2. $E_{a2}=220-20\times(0.5+1)=220-30=\mathbf{190}$ V.
3. $N_2=1000\times\dfrac{190}{210}=\mathbf{905}$ rpm.
4. Check: the speed falls by $\dfrac{20\times1}{210}=9.5\,\%$, and $1000\times(1-0.095)=905$ ✓.
:::

## 5. Starting and braking

Starting current is $V/R_a$ because $E=0$, often 10 to 20 times rated, so resistance is inserted and cut out as speed rises.

- **3-point starter:** the hold-on (no-volt) coil is in series with the shunt field. Weakening the field for high speed can release the handle. Suits shunt and compound motors.
- **4-point starter:** the hold-on coil has its own path across the line, so field control does not affect it.
- **2-point starter:** for series motors. A 3-point starter is not suitable, because there is no separate shunt field for the coil.

| Braking | Method | Energy goes to | Note |
|---|---|---|---|
| regenerative | $E_a>V$ | supply | only above the no-load speed (or with reduced $V$) |
| dynamic (rheostatic) | disconnect armature, close on $R$ | resistor | torque dies with speed |
| plugging | reverse armature supply | resistor, plus supply input | $I=(V+E_a)/(R_a+R)$; disconnect at zero speed |

Keep the field excited during braking. Series motors need the field or armature connections handled so that the field current keeps its direction.

## 6. Armature reaction

{{fig:dc_ar|Air-gap flux density: main field, armature MMF and their resultant.}}

The armature current creates its own MMF, fixed in space on the brush axis (the commutator keeps it stationary), at $90^\circ$ electrical to the main field. Effects: (i) the flux wave is **distorted**, (ii) the flux per pole falls slightly because of saturation (net demagnetising), (iii) the **magnetic neutral axis (MNA)** shifts: in the direction of rotation for a generator, against it for a motor, so the brushes (which sit on the MNA) must be moved, (iv) a flux appears in the interpolar zone and induces a voltage in the coil being commutated.

Armature mmf is at right angles to the field (cross-magnetising): it distorts the flux, shifts the neutral plane, and with saturation reduces total flux. Brush shift adds a demagnetising part.

:::derive Demagnetising and cross-magnetising ampere-turns
1. Conductors per pole $=\dfrac ZP$, i.e. turns per pole $\dfrac Z{2P}$; each carries $\dfrac{I_a}A$. Total armature ampere-turns per pole $=\dfrac{Z}{2P}\cdot\dfrac{I_a}A$.
2. Shift the brushes forward by $\theta_e$ electrical degrees (mechanical $\theta_m=\dfrac{2}{P}\theta_e$). The conductors within $\pm\theta_e$ of the **geometric** neutral axis (a belt of $2\theta_e$ out of $180^\circ$ per pole) now produce MMF directly opposing the field.
3. Demagnetising: $AT_d=\dfrac{Z}{2P}\dfrac{I_a}{A}\cdot\dfrac{2\theta_e}{180^\circ}$ per pole.
4. Cross-magnetising: $AT_c=\dfrac{Z}{2P}\dfrac{I_a}{A}\left(1-\dfrac{2\theta_e}{180^\circ}\right)$ per pole.
5. With no brush shift ($\theta_e=0$) the whole armature MMF is cross-magnetising.
6. In terms of mechanical brush shift $\theta_m$ ($I_c=I_a/A$): demagnetising AT/pole $=ZI_c\theta_m/360$, cross-magnetising $=ZI_c\left(\dfrac1{2P}-\dfrac{\theta_m}{360}\right)$, and the total is $\dfrac{ZI_c}{2P}$.
7. Brushes are shifted in the direction of rotation for a generator and against it for a motor. The cross-magnetisation shifts the magnetic neutral axis and, through saturation, slightly reduces the total flux.
:::

**Remedies.** (a) High-reluctance pole tips reduce the cross-flux; (b) **compensating windings** in slots in the pole faces carry armature current opposite to the armature conductors under the pole: $AT_{cw}=\dfrac{Z}{2P}\dfrac{I_a}A\cdot\dfrac{\text{pole arc}}{\text{pole pitch}}$ per pole; they cancel the armature MMF under the pole; (c) **interpoles** in the interpolar zone, carrying armature current, produce a flux that cancels the armature MMF there and generates the commutating EMF.

Compensating winding: in pole-face slots, in series with the armature, cancelling the armature MMF under the poles. Interpoles: in series with the armature, on the neutral axis (see Commutation).

## 7. Commutation

{{fig:dc_comm|Current in a coil while it is short-circuited by the brush, for linear, under- and over-commutation.}}

:::derive Commutation period and reactance voltage
1. A coil is short-circuited by the brush for the commutation time $t_c$ during which its current reverses from $+\dfrac{I_a}A$ to $-\dfrac{I_a}A$ (a change of $\dfrac{2I_a}A$).
2. The brush of width $w_b$ covers one segment at a time moving at the commutator peripheral speed $v_c=\dfrac{\pi D_cN}{60}$: $t_c=\dfrac{w_b}{v_c}$ (ignoring the mica insulation thickness).
3. Self-induced EMF in the coil: $e_r=L\dfrac{di}{dt}=L\dfrac{2I_a/A}{t_c}$ (the **reactance voltage**). It opposes the current reversal and causes **under-commutation** (current reverses late): sparking at the trailing edge of the brush.
4. **Remedy:** an interpole (or shifting the brushes) generates a **commutating EMF** $e_c$ by cutting the flux of the interpole. Choose $e_c=e_r$: linear (ideal) commutation. The interpole polarity is the same as the next main pole for a generator and the previous one for a motor. Interpole winding is in series with the armature, so $e_c$ follows the load.
5. Interpole ampere-turns per pole: $AT_{ip}=AT_{armature\ in\ the\ interpolar\ axis}+\dfrac{B_i\,\ell_g}{\mu_0}$, with $B_i$ the flux density needed for $e_c$ and $\ell_g$ the gap under the interpole. (Armature MMF cancelled plus the MMF for the flux needed.)
:::

**Reactance voltage, in short.** The coil current goes from $+I_c$ to $-I_c$, a change of $2I_c$ in time $T_c$, so $E_r=L\dfrac{2I_c}{T_c}$ (same as step 3). It grows with armature current, speed (shorter $T_c$) and core length (larger $L$). Interpole MMF must exceed armature MMF in the interpolar zone: the excess creates the flux that generates an EMF opposing $E_r$. Interpoles are in series with the armature so that they track the load.

Linear commutation is ideal. Under-commutation sparks at the trailing brush edge; over-commutation at the leading edge.

## 8. Losses, efficiency and tests

:::derive Condition for maximum efficiency
1. Output $=VI$ (generator) at constant $V$. Losses: constant $P_k$ (iron, friction, windage, field) and variable $I_a^2R_a$ (with $R_a$ including the series field, brush drop ignored).
2. $\eta=\dfrac{VI}{VI+P_k+I^2R_a}$. Maximising $\eta$ means minimising $\dfrac{P_k+I^2R_a}{I}=\dfrac{P_k}I+IR_a$.
3. $\dfrac d{dI}\left(\dfrac{P_k}I+IR_a\right)=-\dfrac{P_k}{I^2}+R_a=0$, so $I^2R_a=P_k$ and $I=\sqrt{\dfrac{P_k}{R_a}}$: **variable loss = constant loss**.
4. Maximum mechanical power developed: $P_m=VI_a-I_a^2R_a$ (motor); $\dfrac{dP_m}{dI_a}=V-2I_aR_a=0$ gives $I_aR_a=V/2$, i.e. $E_a=V/2$ (this is not a working point: the efficiency would be below 50%).
:::

**Swinburne's test** (no-load running of a shunt machine as a motor): constant losses $=VI_0-I_0'^2R_a$, with $I_a=I_0-I_{sh}$; then the efficiency at any load follows. It cannot be used for a series motor (it would run away) and it assumes constant losses. **Hopkinson's** (back-to-back) test loads two identical machines and draws only the losses from the supply: good for large machines, includes the temperature rise.

| Test | Needs | Gives | Limitation |
|---|---|---|---|
| Swinburne | no-load run | efficiency at any load | ignores stray load loss and temperature rise; not for series motors |
| Hopkinson | two identical coupled machines | full-load heating, commutation | needs a matched pair |

**Retardation test:** finds the rotational loss from $J\omega\,d\omega/dt$. **Field's test:** two coupled series machines.

## 9. Construction, and why each part is made so

| Part | Material and reason |
|---|---|
| Yoke | cast or fabricated steel: mechanical frame and return flux path |
| Main poles | laminated, to limit pole-face eddy loss from armature slot ripple |
| Interpoles | narrow poles between main poles, tapered to avoid saturation at the root |
| Armature core | laminated silicon steel: it sees alternating flux |
| Commutator | hard-drawn copper segments with mica between: wear resistance and insulation |
| Brushes | carbon or electro-graphite: self-lubricating, contact resistance helps commutation |

On load the field winding is simply a powerful electromagnet: it takes power only to supply its own copper loss. The armature does the energy conversion.

## 10. Scaling and proportionality

| Motor | Speed | Torque |
|---|---|---|
| armature voltage control ($\phi$ fixed) | $\propto E_a$ | constant for rated $I_a$ |
| field weakening | $\propto1/\phi$ | $\propto\phi$: constant power |
| series motor, unsaturated | $\propto1/I_a$ | $\propto I_a^2$ |
| lap to wave ($A$ from $P$ to 2) | | EMF $\times P/2$, current rating $\times2/P$, power same |

## Key points

- $E_a=\dfrac{PZ\Phi N}{60A}=K_a\Phi\omega_m$, $T=K_a\Phi I_a$, $K_a=\dfrac{PZ}{2\pi A}$. Generator $E_a=V+I_aR_a$; motor $V=E_a+I_aR_a$.
- Lap: $A=mP$, high current, low voltage. Wave: $A=2m$, high voltage. Reconnecting lap to wave: voltage $\times P/2$, current rating $\times2/P$, power unchanged. Wave needs no equalizer rings.
- Shunt: nearly constant speed. Series: $N\propto1/I_a$, $T\propto I_a^2$ (unsaturated; $T\propto I_a$ once saturated), never run unloaded or with a belt. Compound: in between.
- Speed: armature voltage or resistance below base (constant torque); field weakening above base (constant power); Ward–Leonard for four-quadrant.
- Starting current $V/R_a$ because $E=0$; 3-point starter (hold-on coil in series with the field), 4-point (separate path), 2-point (series motors).
- Braking: regenerative ($E_a>V$), dynamic, plugging ($I=(V+E_a)/(R_a+R)$).
- Armature reaction: total AT per pole $=ZI_c/2P$; demagnetising $=ZI_c\theta_m/360$ after brush shift; remedies: interpoles, compensating windings (AT $=\dfrac{ZI_c}{2P}\times\dfrac{\text{pole arc}}{\text{pole pitch}}$).
- Interpoles: in series with the armature; generator: polarity of the next main pole ahead; motor: the pole behind.
- Build-up: residual flux, aiding field connection, $R_f<R_{critical}$, speed above critical. Reversing rotation or field alone: no build-up.
- Maximum efficiency when variable loss = constant loss; maximum mechanical power when $E=V/2$.
- Swinburne: shunt and compound, no-load, ignores stray load loss. Hopkinson: two identical machines back to back. Retardation: rotational losses. Field's test: series machines.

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

**4.** A 6-pole wave-wound armature with 600 conductors at 1000 rpm has flux 0.03 Wb. Find $E_a$.

:::answer
**Reference equation** (generated emf):
$$E_a=\frac{P\,Z\,\Phi\,N}{60\,A}$$
$P$ poles, $Z$ conductors, $\Phi$ flux per pole (Wb), $N$ rpm, $A$ parallel paths ($A=2$ for wave, $A=P$ for lap).

1. $A=2$ (wave winding).
2. $E_a=\dfrac{6\times600\times0.03\times1000}{60\times2}=\dfrac{108\,000}{120}=$ **900 V**.
:::

**5.** A series motor takes 20 A at 600 rpm. The current falls to 10 A at the same voltage (neglect resistance, unsaturated).

:::answer
**Reference equations** (series motor, unsaturated, $\Phi\propto I$; the resistance is neglected so $E\approx V$):
$$N\propto\frac{E}{\Phi}\propto\frac1I,\qquad T\propto\Phi I\propto I^2$$
1. $I_2=\dfrac{I_1}2$, so $\Phi_2=\dfrac{\Phi_1}2$.
2. $N_2=N_1\times\dfrac{I_1}{I_2}=600\times2=$ **1200 rpm**.
3. $T_2=\dfrac14T_1$ (the torque is $\propto I^2$).
:::

**6.** A generator has $P_k=1$ kW and $R_a=0.25\ \Omega$. Current at maximum efficiency?

:::answer
**Reference equation** (maximum efficiency of a generator: the variable copper loss equals the constant loss $P_k$):
$$I_a^2R_a=P_k\ \Rightarrow\ I_a=\sqrt{\frac{P_k}{R_a}}$$
1. $I_a=\sqrt{\dfrac{1000}{0.25}}=\sqrt{4000}=$ **63.2 A**.
:::

**7.** $Z=500$, $P=4$ (lap), $I_a=40$ A. Total armature ampere-turns per pole?

:::answer
**Reference equation** (total armature ampere-turns per pole, from the conductors under one pole):
$$AT_a=\frac{Z}{2P}\times\frac{I_a}{A}$$

- **Why.** $\dfrac ZP$ conductors lie under each pole pitch, and two conductors make one turn, giving $\dfrac{Z}{2P}$ turns per pole.
- Each carries the conductor current $\dfrac{I_a}A$.

1. Lap winding: $A=P=4$, so $I_{cond}=\dfrac{40}{4}=10$ A.
2. Turns per pole $=\dfrac{500}{2\times4}=62.5$.
3. $AT_a=62.5\times10=$ **625 AT per pole**..
:::

## Past exam questions (worked)

<span class="tag">IES 2013</span> A 220 V shunt motor takes 20 A at 2500 rpm; $R_a=0.4$ Ω, $R_{sh}=176$ Ω. A 0.1 Ω series winding makes it long-shunt differential compound, changing flux by 11% at the same torque. Find the new speed.

:::answer

**Reference equations:**

- $E_b=V-I_aR$, $T\propto\Phi I_a$, $N\propto E_b/\Phi$.
- A *differential* compound field has the series winding opposing the shunt field, so it **weakens** the flux (here by 11 %).
- For a long-shunt connection the shunt winding sees the full supply voltage, so $I_{sh}$ is unchanged.

1. $I_{sh}=\dfrac{220}{176}=1.25$ A, so $I_{a1}=20-1.25=18.75$ A.
2. $E_1=220-18.75\times0.4=212.5$ V at 2500 rpm.
3. Same torque with flux $\Phi_2=0.89\Phi_1$: $I_{a2}=\dfrac{I_{a1}}{0.89}=21.07$ A.
4. Armature plus series winding: $R=0.4+0.1=0.5$ Ω. $E_2=220-21.07\times0.5=209.5$ V.
5. $N_2=N_1\dfrac{E_2}{E_1}\cdot\dfrac{\Phi_1}{\Phi_2}=2500\times\dfrac{209.5}{212.5}\times\dfrac1{0.89}=$ **2769 rpm**.
:::

<span class="tag">IES 2013</span> Two series motors, total resistance 0.36 Ω each, run at 700 and 750 rpm taking 50 A at 500 V. Coupled and connected in series on 500 V, drawing 50 A, find the speed.

:::answer

**Reference equations** (series motors, unsaturated):

- At the same current $I$ the flux is the same, so $E\propto N$.
- When coupled, both turn at the same speed $N$ and carry the same current.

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

**Reference equations** (series motor driving a fan):

- Fan torque $T\propto N^2$ and power $\propto N^3$.
- For a series motor (unsaturated) $T\propto I^2$ and $E\propto N\,I$.
- So $I\propto N$.

1. $E=220-25\times(0.6+0.4)=195$ V.
2. **Fan power** $=EI=195\times25=$ **4875 W**.
3. $\omega=\dfrac{2\pi\times300}{60}=31.42$ rad/s, so **torque** $=\dfrac{4875}{31.42}=$ **155 N·m**.
4. For 200 rpm: $I_2=25\times\dfrac{200}{300}=16.67$ A.
5. $E_2=195\times\dfrac{200}{300}\times\dfrac{16.67}{25}=195\times\dfrac23\times\dfrac23=86.7$ V.
6. $R_{total}=\dfrac{220-86.7}{16.67}=8$ Ω, so the added resistance $=8-1=$ **7 Ω**.
7. Fan power at 200 rpm $=86.7\times16.67=$ **1444 W** ($=4875\times(2/3)^3$ ✓).
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice. A 220 V shunt motor, $R_a=0.5$ Ω, runs at 1000 rpm with $I_a=20$ A (so $E_b=210$ V). It is plugged at 1000 rpm with current limited to 40 A. External resistance?

:::answer
**Reference equation** (plugging: the supply polarity is reversed so the supply voltage adds to the back emf):
$$I_a=\frac{V+E_b}{R_a+R_{ext}}$$
1. $E_b=210$ V at 1000 rpm (before plugging).
2. $R_a+R_{ext}=\dfrac{220+210}{40}=10.75$ Ω.
3. $R_{ext}=10.75-0.5=$ **10.25 Ω**.
4. Without the resistor the plugging current would be $\dfrac{430}{0.5}=860$ A, so the external resistance is essential.
:::

**B.** <span class="tag">PSC / KSEB</span> Practice. 4-pole lap armature, 480 conductors, 0.03 Wb, 1000 rpm. EMF, and EMF if wave wound.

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

**Why do interpoles carry armature current?**

:::answer
**Reasoning.**

1. During commutation the current in a coil reverses ($+I_c\to-I_c$) in the time $T_c$ the brush takes to pass a segment. The coil's inductance produces a **reactance voltage** $e_r=L\dfrac{di}{dt}\approx L\dfrac{2I_c}{T_c}$, proportional to the armature current $I_c=I_a/2$ (per parallel path).
2. Interpoles produce a flux in the commutating zone that induces a **cancelling** rotational emf, proportional to $I_a$ (their flux is proportional to the exciting current).
3. If the interpole winding were excited with a fixed current, the cancellation would be right for one load only. In series with the armature the cancelling emf grows with the load exactly as the reactance voltage does, so the cancellation holds over the whole range (below saturation).
:::
