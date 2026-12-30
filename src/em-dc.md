# DC machines

One chapter: the idea, EMF and torque, armature windings, armature reaction, commutation, generators (characteristics, compounding, parallel running), motors (shunt, series, cumulative and differential compound), starting, speed control, braking, losses and tests, construction, then key points and worked questions.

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

## 3. Armature reaction

When the armature carries current it makes its own magnetic field. **Armature reaction** is the effect of that field on the main field. It matters for three reasons: it changes the flux per pole (so the EMF and speed), it moves the magnetic neutral axis (so the brushes spark), and it distorts the air-gap flux (so the commutation is harder).

### 3.1 The three pictures

{{fig:dc_arfields|Main field alone, armature field alone and the resultant for a generator rotating clockwise.}}

- **(a) Main field alone.**
  - The flux crosses the gap from N to S, symmetrically.
  - The **geometric neutral axis (GNA)** is the line midway between the poles, where the armature conductors move parallel to the flux and generate no EMF.
  - With no armature current, the **magnetic neutral axis (MNA)**, where the flux density is zero, coincides with the GNA. Brushes sit here.
- **(b) Armature field alone.**
  - Current flows in opposite directions on the two sides of the brush axis (× on one side, • on the other).
  - The commutator holds this current pattern fixed in space, so the armature MMF is **stationary** and points **along the brush axis**.
  - That is 90° (electrical) from the main-field axis. For this reason the armature field is called **cross-magnetising**.
- **(c) Resultant.**
  - The two fields add as vectors at each point of the gap: the flux is strengthened under one tip of each pole and weakened under the other tip.
  - The resultant flux axis tilts, so the MNA tilts by an angle $\alpha$.
  - **Generator:** the MNA shifts in the **direction of rotation**. **Motor:** it shifts **against** the direction of rotation.

:::why Why the MNA moves in opposite senses for a generator and a motor
- In a generator the armature current is in the direction of the EMF it generates; in a motor the armature current is opposite to the generated (back) EMF.
- With the same field polarity and the same direction of rotation, reversing the armature current reverses the armature field.
- A reversed armature field tilts the resultant the other way.
- So the same rotation gives MNA shifted forward (generator) or backward (motor).
:::

### 3.2 Flux distribution and what it does

{{fig:dc_ar|Air-gap flux density: main field, armature MMF and their resultant.}}

- **Distortion.** In a linear magnetic circuit the flux added at one pole tip equals the flux removed at the other, so the total per pole does not change.
- **Weakening.** The iron under the strengthened tip saturates, so it cannot add as much as the other tip loses. The total flux per pole falls a little, which is a **demagnetising** effect even though the MMF is cross-magnetising.
- **Consequences.**
  - Generator: the EMF falls slightly (lower terminal voltage).
  - Motor: a weaker flux means a higher speed, and may cause instability in shunt motors.
  - Brushes on the GNA are no longer on the MNA: sparking.

:::derive Shift of the magnetic neutral axis
1. Take the **field MMF per pole** $F_f$ (ampere-turns) along the main axis.
2. Take the **cross-magnetising MMF per pole** $F_c$ along the brush axis, perpendicular to it.
3. For a linear magnetic circuit the resultant MMF is the vector sum, with magnitude $F=\sqrt{F_f^2+F_c^2}$.
4. The MNA is perpendicular to the resultant flux, so it is tilted from the GNA by the angle between the resultant and the main axis:
   - $\tan\alpha=\dfrac{F_c}{F_f}$
   - $\alpha=\tan^{-1}\dfrac{F_c}{F_f}$
5. A stronger field (large $F_f$) therefore gives a small shift; a weak field with a large armature current (heavy overload) gives a large shift.
6. This is why a motor on **weak field** is prone to sparking and instability.
:::

:::answer
**Reference equations:**

- $\alpha=\tan^{-1}\dfrac{F_c}{F_f}$ for the shift of the neutral axis.
- $F_c$ is the cross-magnetising ampere-turns per pole, $F_f$ the field ampere-turns per pole.
- **Why:** the two MMFs are at 90°, so they add as the sides of a right-angled triangle.

Data: $F_f=5000$ AT per pole, $F_c=1285$ AT per pole.

1. $\dfrac{F_c}{F_f}=\dfrac{1285}{5000}=0.257$
2. $\alpha=\tan^{-1}0.257=\mathbf{14.4^\circ}$ (electrical).
3. Check: $\tan14.4^\circ=0.2568$ ✓.
:::

### 3.3 How the ampere-turns are found

{{fig:dc_brushshift|Brushes shifted forward by an angle from the GNA: the shaded belt of conductors now opposes the main field.}}

:::derive Cross-magnetising and demagnetising ampere-turns
1. **Symbols:**
   - $Z$ total armature conductors
   - $P$ poles
   - $A$ parallel paths
   - $I_a$ armature current (A)
   - $I_c=\dfrac{I_a}{A}$ current in one conductor (A)
   - $\theta_m$ mechanical angle of the brush shift (degrees)
2. Conductors per pole: $\dfrac ZP$.
3. A turn has two conductors, so turns per pole: $\dfrac{Z}{2P}$.
4. Every turn carries $I_c$, so the **total armature ampere-turns per pole**:
   - $AT_a=\dfrac{Z}{2P}\,I_c$
5. **Brushes on the GNA ($\theta_m=0$):** all of this is cross-magnetising.
6. **Brushes shifted by $\theta_m$:**
   - The conductors lying between the GNA and the new brush axis (the shaded belt) now carry current in the direction that makes MMF along the main-field axis.
   - There is one belt at the top and one at the bottom, each $\theta_m$ wide, so the belt is $2\theta_m$ out of $\dfrac{360^\circ}{P}$ for one pole.
7. Conductors in that belt, per pole: $\dfrac{2\theta_m}{360/P}\cdot\dfrac ZP=\dfrac{2Z\theta_m}{360}$.
8. Turns in the belt: half of that, $\dfrac{Z\theta_m}{360}$.
9. **Demagnetising ampere-turns per pole** (for a generator shifted forward, or a motor shifted backward):
   - $AT_d=\dfrac{Z\,I_c\,\theta_m}{360}$
10. **Cross-magnetising ampere-turns per pole:**
    - $AT_c=AT_a-AT_d$
    - $AT_c=Z\,I_c\left(\dfrac1{2P}-\dfrac{\theta_m}{360}\right)$
11. In electrical degrees ($\theta_e=\tfrac P2\theta_m$): $AT_d=\dfrac{Z}{2P}I_c\cdot\dfrac{2\theta_e}{180}$.
12. If the brushes are shifted the **wrong way** the belt aids the main field, and $AT_d$ becomes a magnetising term.
:::

:::answer
**Reference equations:**

- $AT_a=\dfrac{Z I_c}{2P}$, $AT_d=\dfrac{Z I_c\theta_m}{360}$, $AT_c=AT_a-AT_d$ per pole.
- $I_c=\dfrac{I_a}{A}$ is the current in one conductor.
- **Why:** $AT_a$ is the turns per pole times the current. The demagnetising part is the share of those turns that lie in the $2\theta_m$ belt.

Data: 4-pole lap-wound generator ($A=4$), $Z=500$, $I_a=100$ A, brushes shifted forward by $\theta_m=8^\circ$.

1. $I_c=\dfrac{100}{4}=\mathbf{25}$ A.
2. $AT_a=\dfrac{500\times25}{2\times4}=\dfrac{12\,500}{8}=\mathbf{1562.5}$ AT per pole.
3. $AT_d=\dfrac{500\times25\times8}{360}=\dfrac{100\,000}{360}=\mathbf{277.8}$ AT per pole.
4. $AT_c=1562.5-277.8=\mathbf{1284.7}$ AT per pole.
5. Extra shunt current to restore the flux, with $N_{sh}=1000$ turns per pole: $\Delta I_f=\dfrac{277.8}{1000}=\mathbf{0.278}$ A.
6. Check: $AT_d+AT_c=277.8+1284.7=1562.5=AT_a$ ✓.
:::

### 3.4 Remedies

{{fig:dc_compw|Developed view of the poles, armature, compensating winding and interpole (generator, motion to the right).}}

- **Brush shift (small machines).** Move the brushes to the new MNA. It must be changed with the load, so it is used only on small machines with a fixed load.
- **High-reluctance pole tips.** Laminated tips with a tapered or slotted gap raise the reluctance in the cross-flux path.
- **Compensating winding** (large and fast machines, heavy loads):
  - Conductors in slots cut in the pole faces, connected **in series with the armature**.
  - Current in each compensating conductor is opposite to the armature conductor below it. The armature MMF under the pole face is cancelled, so the field is not distorted.
- **Interpoles (commutating poles):** narrow poles on the GNA, in series with the armature. They cancel the armature MMF in the interpolar zone and supply the commutating flux. See Section 4.

:::derive Ampere-turns of the compensating winding
1. The armature MMF under the pole faces is the part that must be cancelled.
2. **Symbols:**
   - $\psi=\dfrac{\text{pole arc}}{\text{pole pitch}}$ is the fraction of a pole pitch covered by the pole face.
   - $AT_a=\dfrac{Z I_c}{2P}$ is the armature ampere-turns per pole.
3. Armature conductors under one pole face: $\psi\cdot\dfrac ZP$.
4. Their ampere-turns per pole: $\psi\cdot\dfrac{Z I_c}{2P}$.
5. The compensating winding must provide an equal and opposite MMF:
   - $AT_{cw}=\psi\cdot\dfrac{Z}{2P}\cdot\dfrac{I_a}{A}$
6. It is in series with the armature, so it cancels the armature MMF at every load.
7. Not cancelled: the MMF in the interpolar zone. The interpoles take care of that.
:::

:::answer
**Reference equations:**

- $AT_{cw}=\psi\,AT_a$ with $\psi=\dfrac{\text{pole arc}}{\text{pole pitch}}$.
- $AT_a=\dfrac{Z I_c}{2P}$, $I_c=\dfrac{I_a}{A}$.

Data: the generator above, pole arc to pole pitch ratio $0.7$.

1. $AT_a=1562.5$ AT per pole (from the previous answer).
2. $AT_{cw}=0.7\times1562.5=\mathbf{1093.75}$ AT per pole.
3. Turns per pole at $I_a=100$ A: the winding carries the armature current $I_a=100$ A, so $\dfrac{1093.75}{100}=\mathbf{10.9}$ turns, about 11.
4. Check: $11\times100=1100$ AT per pole against the 1093.75 required ✓.
:::

## 4. Commutation

**Commutation** is the reversal of the current in an armature coil while the brush short-circuits it. The coil changes from one parallel path to the next and its current must reverse from $+I_c$ to $-I_c$, where $I_c=\dfrac{I_a}{A}$.

### 4.1 What happens

{{fig:dc_commcoil|A coil is short-circuited by the brush in three positions of the commutator.}}

- **Before:** the brush touches only segment a. The coil lies in one path and carries $+I_c$.
- **During:** the brush bridges segments a and b. The coil is shorted through the brush, and its current changes from $+I_c$ to $-I_c$.
- **After:** the brush touches only segment b. The coil lies in the next path and carries $-I_c$.
- The time of the short circuit is the **commutation period** $T_c$.

:::derive Linear (resistance) commutation
1. **Assumptions:** brush width equal to one segment width, coil resistance and inductance neglected for now, only the contact resistance matters.
2. **Symbols:**
   - $i$ coil current (taken as flowing from the coil into segment a)
   - $i_1,i_2$ brush currents through segments a and b
   - $R_1,R_2$ contact resistances of segments a and b
   - $R$ contact resistance of a full brush face, $t$ time from the start
3. The coil sits between a path that brings $I_c$ into segment a and a path that takes $I_c$ out of segment b. So:
   - $i_1=I_c+i$
   - $i_2=I_c-i$
   - $i_1+i_2=2I_c$ (the brush collects both paths)
4. Contact area of segment a falls linearly and that of b rises linearly, and contact resistance varies inversely with area:
   - $R_1=\dfrac{R\,T_c}{T_c-t}$
   - $R_2=\dfrac{R\,T_c}{t}$
5. The coil is a closed loop through the two contacts with no EMF, so the contact drops are equal:
   - $i_1R_1=i_2R_2$
6. Substitute:
   - $(I_c+i)\dfrac{RT_c}{T_c-t}=(I_c-i)\dfrac{RT_c}{t}$
7. Cancel $RT_c$:
   - $(I_c+i)\,t=(I_c-i)(T_c-t)$
8. Expand the right side:
   - $I_ct+it=I_cT_c-I_ct-iT_c+it$
9. Cancel $it$ on both sides:
   - $I_ct=I_cT_c-I_ct-iT_c$
10. Collect $i$:
    - $iT_c=I_cT_c-2I_ct$
11. Divide by $T_c$:
    - $i=I_c\left(1-\dfrac{2t}{T_c}\right)$
12. This is a straight line from $+I_c$ at $t=0$ through zero at $t=T_c/2$ to $-I_c$ at $t=T_c$. **Linear commutation**, with the current density under the brush uniform and no sparking.
:::

:::derive Reactance voltage and the commutating EMF
1. The coil has self-inductance $L$ (plus mutual inductance with coils commutating at the same time, included in $L$) and it must reverse its current by $2I_c$.
2. **Commutation period.** The commutator surface moves at $v_c=\dfrac{\pi D_cN}{60}$ (m/s), with $D_c$ the commutator diameter (m) and $N$ the speed (rpm). The brush of width $w_b$ (m, less the mica thickness) takes
   - $T_c=\dfrac{w_b}{v_c}$
3. **Reactance voltage.** The self-induced EMF opposes the change of current:
   - $e_r=L\dfrac{di}{dt}\approx L\cdot\dfrac{2I_c}{T_c}$
4. This delays the reversal ("under-commutation"). Current is still crowded on the trailing edge of the brush when the segment leaves, so a spark appears there.
5. **Commutating EMF.** A coil of $T$ turns, with each side of active length $\ell$ moving at armature surface speed $v_a$ in the interpole flux density $B_i$, has an EMF
   - $e_c=2\,T\,B_i\,\ell\,v_a$ (two coil sides, $T$ conductors each)
6. For sparkless commutation set $e_c=e_r$. The interpole flux density needed is
   - $B_i=\dfrac{e_r}{2T\ell v_a}$
7. The interpole is in series with the armature, so $B_i\propto I_a$ and $e_c$ rises with load just as $e_r$ does.
8. **Interpole ampere-turns per pole** (small iron MMF neglected):
   - $AT_{ip}=AT_{a,\ \text{interpolar zone}}+\dfrac{B_i\,\ell_g}{\mu_0}$
   - The first term cancels the armature MMF in the interpolar zone. The second creates the flux density $B_i$ across the gap length $\ell_g$.
:::

:::answer
**Reference equations:**

- $v_c=\dfrac{\pi D_cN}{60}$, $T_c=\dfrac{w_b}{v_c}$, $e_r=L\dfrac{2I_c}{T_c}$.
- $D_c$ commutator diameter (m), $N$ rpm, $w_b$ brush width (m), $L$ coil inductance (H), $I_c=I_a/A$ (A).
- **Why:** the current reverses by $2I_c$ in time $T_c$, and an inductor develops $L\,di/dt$.

Data: $D_c=0.3$ m, $N=1500$ rpm, $w_b=12$ mm, $L=0.05$ mH, $I_c=25$ A.

1. $v_c=\dfrac{\pi\times0.3\times1500}{60}=\mathbf{23.56}$ m/s.
2. $T_c=\dfrac{0.012}{23.56}=\mathbf{0.509}$ ms.
3. $e_r=\dfrac{0.05\times10^{-3}\times2\times25}{0.509\times10^{-3}}=\dfrac{2.5\times10^{-3}}{0.509\times10^{-3}}=\mathbf{4.91}$ V.
4. The interpole must therefore generate about 4.9 V in the coil.
5. Check: doubling the speed halves $T_c$ and doubles $e_r$ to 9.8 V ✓ (hence interpoles must follow speed and load).
:::

### 4.2 Under-, over- and ideal commutation

{{fig:dc_comm|Current in a coil while it is short-circuited by the brush, for linear, under- and over-commutation.}}

- **Ideal (linear):** $e_c=e_r$. The current changes uniformly, with no spark.
- **Under-commutation:** $e_r$ not fully cancelled. The reversal lags, and the trailing edge of the brush sparks.
- **Over-commutation:** the interpole is too strong. The current reverses too early, and the leading edge sparks.
- **Interpole polarity:** see below.

:::derive Polarity of the interpole
1. Use the developed view in Section 3.4. The armature moves to the right, a coil leaves the N pole and approaches the S pole.
2. **Generator.** Under N the armature current is × (into the page) and under S it is • (out of the page). The commutating coil must change from × to •.
3. So the commutating EMF must be •. By $\mathbf v\times\mathbf B$ with $\mathbf v$ to the right, an upward flux density gives • and a downward flux density gives ×.
4. An upward flux enters the pole from the armature, so the interpole acts as a **S pole**, the same polarity as the next main pole **ahead** in the direction of rotation.
5. **Motor** (same rotation and same field): the armature current is reversed, ● under N and × under S. The coil must change from • to ×, so the commutating EMF must be ×.
6. That needs a downward flux, so the interpole is an **N pole**: the same polarity as the main pole **behind**.
:::

- **Other remedies:** carbon brushes with higher contact resistance (they push the current towards linear), brush shift, and compensating windings to remove distortion.
- **Causes of sparking (in short):** weak or mistimed interpoles, overload, worn or poorly seated brushes, a rough or high-mica commutator, vibration, and wrong brush position.

## 5. DC generators

### 5.1 Connections and basic equations

{{fig:dc_conn|The four self-excited connections: shunt, series, long-shunt and short-shunt compound.}}

- **Separately excited:** the field is fed from an independent source. $I_a=I_L$.
- **Shunt:** the field is across the armature terminals. $I_a=I_L+I_{sh}$, $I_{sh}=\dfrac{V}{R_{sh}}$.
- **Series:** the field is in series with the armature. $I_a=I_{se}=I_L$.
- **Long-shunt compound:** the shunt field is across armature plus series field. $I_a=I_L+I_{sh}$, $I_{sh}=\dfrac V{R_{sh}}$, and $E=V+I_a(R_a+R_{se})$.
- **Short-shunt compound:** the shunt field is across the armature only, so the series field carries $I_L$. $E=V+I_LR_{se}+I_aR_a$.
- **Brush drop** $V_b$ (about 1 V per brush) is added in all of these when it is given.

:::answer
**Reference equations:**

- Short shunt: $V_{sh}=V+I_LR_{se}$, $I_{sh}=\dfrac{V_{sh}}{R_{sh}}$, $I_a=I_L+I_{sh}$, $E=V_{sh}+I_aR_a$.
- Long shunt: $I_{sh}=\dfrac{V}{R_{sh}}$, $I_a=I_L+I_{sh}$, $E=V+I_a(R_a+R_{se})$.
- **Why:** the shunt field sits across the voltage it is connected to, and the series field carries the current of the branch it is in.

Data: $V=220$ V, $I_L=50$ A, $R_a=0.1$ Ω, $R_{se}=0.05$ Ω, $R_{sh}=110$ Ω.

1. **Short shunt:**
   - $V_{sh}=220+50\times0.05=222.5$ V
   - $I_{sh}=\dfrac{222.5}{110}=2.023$ A
   - $I_a=50+2.023=52.023$ A
   - $E=222.5+52.023\times0.1=222.5+5.202=\mathbf{227.70}$ V
2. **Long shunt:**
   - $I_{sh}=\dfrac{220}{110}=2$ A
   - $I_a=52$ A
   - $E=220+52\times(0.1+0.05)=220+7.8=\mathbf{227.80}$ V
3. Check: the two differ by about 0.1 V, as expected: the connections are almost equivalent ✓.
:::

### 5.2 Open-circuit characteristic and build-up of a shunt generator

{{fig:dc_buildup|Voltage build-up of a shunt generator. The field-resistance line must cut the magnetisation curve.}}

- **Open-circuit characteristic (OCC, magnetisation curve):** $E_a$ against $I_f$ at constant speed. It starts at the **residual EMF** (a few volts), is linear at first, then bends as the iron saturates.
- $E_a\propto\Phi N$, so a curve for another speed is the same curve scaled by the speed ratio.

:::derive Build-up and the critical field resistance
1. **Symbols:**
   - $R_f$ total field-circuit resistance, $L_f$ its inductance
   - $E_a(I_f)$ the OCC at the running speed
2. Neglect the armature resistance drop at no load. The field loop gives
   - $E_a(I_f)=I_fR_f+L_f\dfrac{dI_f}{dt}$
3. Rearrange:
   - $L_f\dfrac{dI_f}{dt}=E_a(I_f)-I_fR_f$
4. The current **grows** while $E_a(I_f)>I_fR_f$ (the OCC lies above the resistance line). It stops where $E_a(I_f)=I_fR_f$: the intersection of the two lines.
5. Near the origin the OCC is a straight line of slope $s=\dfrac{dE_a}{dI_f}$ (in Ω).
6. Build-up is possible only if the resistance line is below this initial slope:
   - $R_f<s$
7. The **critical field resistance** is $R_c=s$: the line tangent to the initial part of the OCC.
8. $E_a\propto N$, so the slope is proportional to speed. At speed $N'$:
   - $R_c'=R_c\dfrac{N'}{N}$
9. For a fixed $R_f$, the **critical speed** is the speed at which $R_c'=R_f$:
   - $N_c=N\dfrac{R_f}{R_c}$
:::

:::answer
**Reference equations:**

- $R_c'=R_c\dfrac{N'}{N}$ and $N_c=N\dfrac{R_f}{R_c}$.
- $R_c$ critical resistance at the speed $N$ of the OCC.
- **Why:** the OCC slope is proportional to speed.

Data: the OCC at 1500 rpm has an initial slope of 100 V/A. Field resistance is $R_f=80$ Ω.

1. $R_c=\mathbf{100}$ Ω at 1500 rpm. $R_f=80<100$, so it builds up.
2. At 1200 rpm: $R_c'=100\times\dfrac{1200}{1500}=\mathbf{80}$ Ω. This equals $R_f$, so 1200 rpm is the **critical speed** for this resistance.
3. Below 1200 rpm the machine does not build up.
4. Check: $N_c=1500\times\dfrac{80}{100}=1200$ rpm ✓.
:::

**Build-up conditions and the effect of reversing things**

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

### 5.3 Characteristics

{{fig:dc_genchars|External characteristics V against I_L of the generator types at constant speed.}}

- **No-load (OCC):** $E_a$ against $I_f$ at constant speed.
- **Internal characteristic:** $E_a$ (the EMF actually generated, after armature reaction) against $I_a$.
- **External characteristic:** terminal voltage $V$ against load current $I_L$. It is the one that matters to the user.
- $V_{NL}$ and $V_{FL}$ give the **voltage regulation**:
  - $\text{VR}=\dfrac{V_{NL}-V_{FL}}{V_{FL}}\times100\,\%$

:::derive External characteristic of a separately excited generator
1. $I_f$ is fixed by the separate source, so the flux and (at constant speed) $E_{a0}$ are fixed.
2. $V=E_a-I_aR_a-V_b$ with $I_a=I_L$.
3. Armature reaction slightly weakens the flux at heavy load, so $E_a$ falls a little:
   - $E_a=E_{a0}-\Delta E_{AR}$
4. So $V$ falls **linearly with $I_L$** (the $I_aR_a$ drop) plus a small extra droop from armature reaction.
5. Regulation is small, a few percent.
:::

:::derive External characteristic of a shunt generator
1. $V=E_a-I_aR_a$ and $I_a=I_L+I_{sh}$ with $I_{sh}=\dfrac{V}{R_{sh}}$.
2. **Three causes of droop** as the load rises:
   - the $I_aR_a$ drop,
   - armature reaction (weaker flux),
   - the **fall of field current** $I_{sh}=V/R_{sh}$, because $V$ itself has fallen, which weakens the flux further.
3. The last effect is cumulative: lower $V$, lower $I_f$, lower $E_a$, lower $V$.
4. Beyond a maximum load current the curve **turns back**: more load resistance decrease gives less current, because $V$ falls faster than the load resistance.
5. At a short circuit $V=0$, so $I_{sh}=0$ and only the residual EMF drives a small short-circuit current. A shunt generator is therefore **self-protecting**.
:::

:::derive External characteristic of a series generator
1. The field current is the load current: $I_f=I_a=I_L$.
2. $V=E_a(I_L)-I_L(R_a+R_{se})$.
3. At low load $E_a$ rises along the OCC (the flux rises with $I_L$), faster than the drop $I_L(R_a+R_{se})$, so $V$ **rises with load**.
4. When the iron saturates, $E_a$ flattens while the drop continues to rise, so $V$ falls again.
5. At no load the generator gives only the residual EMF, so it is useless as a voltage source on its own. Use: series boosters in long feeders (constant current).
:::

:::derive Compound generator: flux, and turns for level compounding
1. **Fluxes:**
   - $\Phi=\Phi_{sh}\pm\Phi_{se}$ with "+" for cumulative and "−" for differential.
   - The series MMF is $N_{se}I_{se}$, proportional to load.
2. **Cumulative:** the series MMF rises with load and offsets the droop.
   - **Over-compound:** the voltage at full load is higher than at no load.
   - **Level (flat) compound:** the two are equal.
   - **Under-compound:** full-load voltage is a little lower.
3. **Differential:** the series MMF opposes the shunt MMF, so $V$ falls steeply with load, and the current is limited: constant-current use in **welding sets**.
4. **Series turns for level compounding.** At no load we need $AT_{nl}$ (shunt) to give $V_{NL}$. At full load we need $AT_{fl}$ from the OCC to give $E_{fl}$, plus the demagnetising armature MMF $AT_d$:
   - Series MMF needed: $N_{se}I_{se,fl}=AT_{fl}+AT_d-AT_{sh}$
   - $N_{se}=\dfrac{AT_{fl}+AT_d-AT_{sh}}{I_{se,fl}}$
5. $AT_{sh}$ is the shunt ampere-turns actually present at full load (nearly the no-load value if the terminal voltage is held).
6. The series turns are usually not a whole number, so a **diverter** resistance across the series field fine-tunes the series current.
:::

:::answer
**Reference equations:**

- $N_{se}=\dfrac{AT_{fl}+AT_d-AT_{sh}}{I_{se,fl}}$ turns per pole.
- $AT_{fl}$ ampere-turns per pole for the EMF at full load (read from the OCC), $AT_d$ demagnetising ampere-turns of armature reaction, $AT_{sh}$ shunt ampere-turns per pole.
- **Why:** the series winding must supply what the shunt winding does not.

Data: $AT_{sh}=2000$, $AT_{fl}=2300$ (for $E=262$ V from the OCC), $AT_d=150$, $I_{se,fl}=200$ A.

1. Series ampere-turns required: $2300+150-2000=\mathbf{450}$ AT per pole.
2. $N_{se}=\dfrac{450}{200}=\mathbf{2.25}$ turns per pole.
3. Use **3 turns** with a **diverter** that carries $200-150=50$ A, so the series coil sees $150$ A and $3\times150=450$ AT.
4. Check: $2.25\times200=450$ AT ✓.
:::

### 5.4 Parallel operation of generators

{{fig:dc_parallel|Terminal voltage against load current of two generators on a common bus.}}

:::derive Load sharing of two shunt generators
1. **Symbols:**
   - $E_1,E_2$ the EMFs, $R_1,R_2$ the armature resistances (shunt-field currents neglected)
   - $V$ the common terminal voltage, $I$ the total load current
2. Each generator: $I_1=\dfrac{E_1-V}{R_1}$ and $I_2=\dfrac{E_2-V}{R_2}$.
3. They share the load: $I_1+I_2=I$.
4. Substitute:
   - $\dfrac{E_1-V}{R_1}+\dfrac{E_2-V}{R_2}=I$
5. Multiply out and collect $V$:
   - $\dfrac{E_1}{R_1}+\dfrac{E_2}{R_2}-I=V\left(\dfrac1{R_1}+\dfrac1{R_2}\right)$
6. Divide:
   - $V=\dfrac{E_1/R_1+E_2/R_2-I}{1/R_1+1/R_2}$
7. Then $I_1$ and $I_2$ from step 2.
8. A machine with a **flatter** characteristic (smaller $R$, or compounded) takes the larger share. Raising a machine's field raises its $E$ and its share.
9. **Series and compound generators:** the series field of one machine makes the shared current unstable (if one machine takes more, its voltage rises, so it takes still more). An **equaliser bar** joins the armature ends of the series fields so that the series-field currents rise together.
10. To parallel a generator to a live bus:
    - run it to speed and build up its voltage to a few volts above the bus
    - check polarity
    - close the switch, then adjust the field to take its share.
:::

:::answer
**Reference equations:**

- $V=\dfrac{E_1/R_1+E_2/R_2-I}{1/R_1+1/R_2}$, $I_k=\dfrac{E_k-V}{R_k}$.
- $E$ generated EMF (V), $R$ armature resistance (Ω), $I$ total load (A).

Data: $E_1=250$ V, $R_1=0.05$ Ω; $E_2=245$ V, $R_2=0.04$ Ω; load 400 A.

1. $\dfrac{E_1}{R_1}=\dfrac{250}{0.05}=5000$ A and $\dfrac{E_2}{R_2}=\dfrac{245}{0.04}=6125$ A.
2. $\dfrac1{R_1}+\dfrac1{R_2}=20+25=45$ S.
3. $V=\dfrac{5000+6125-400}{45}=\dfrac{10\,725}{45}=\mathbf{238.33}$ V.
4. $I_1=\dfrac{250-238.33}{0.05}=\mathbf{233.3}$ A and $I_2=\dfrac{245-238.33}{0.04}=\mathbf{166.7}$ A.
5. Check: $233.3+166.7=400$ A ✓.
:::

**Brush position and EMF.** The EMF at the terminals is greatest with the brushes on the MNA. Shifting them by $\theta$ electrical degrees gives about $E\cos\theta$ and zero at $90^\circ$.

## 6. DC motors

### 6.1 Basic equations and power flow

- **Voltage:** $V=E_b+I_aR_a+V_b$, with $E_b=K_a\Phi\omega_m$ the back EMF.
- **Power flow:**
  - Input to the armature: $VI_a$.
  - Armature copper loss: $I_a^2R_a$.
  - Electromagnetic (mechanical) power: $P_m=E_bI_a=T\omega_m$.
  - Shaft output: $P_m$ minus rotational loss (friction, windage, iron).
- **Speed:** $N\propto\dfrac{E_b}{\Phi}$. **Torque:** $T=K_a\Phi I_a$.
- Two operating points of the same machine: $\dfrac{N_2}{N_1}=\dfrac{E_{b2}}{E_{b1}}\cdot\dfrac{\Phi_1}{\Phi_2}$.

### 6.2 Shunt motor

{{fig:dc_chars|Speed and torque against armature current for the shunt, series and compound motors.}}

:::derive Characteristics of a shunt motor
1. $I_{sh}=\dfrac{V}{R_{sh}}$ is constant if $V$ is constant, so $\Phi$ is nearly constant. Armature reaction weakens it slightly at heavy load.
2. **Torque against $I_a$:** $T=K_a\Phi I_a\propto I_a$ is a straight line through the origin.
3. **Speed against $I_a$:**
   - $E_b=V-I_aR_a$
   - $N\propto\dfrac{E_b}{\Phi}$
   - So $N=\dfrac{V-I_aR_a}{K_a\Phi}\cdot\dfrac{60}{2\pi}$
4. $I_aR_a$ is only 3 to 5 % of $V$ at full load, so $N$ falls by that much from no load to full load. It is a **nearly constant-speed** motor.
5. **Speed against torque** (eliminating $I_a=\dfrac{T}{K_a\Phi}$):
   - $\omega_m=\dfrac{V}{K_a\Phi}-\dfrac{R_a}{(K_a\Phi)^2}T$
   - A straight line with a small negative slope. The no-load speed is $\omega_0=\dfrac{V}{K_a\Phi}$.
6. **Starting torque** is proportional to the starting current, which a starter limits to about 1.5 to 2 times rated, so the starting torque is moderate.
7. **Armature reaction effect:** the weaker flux at load raises the speed, which offsets the $I_aR_a$ fall and may even make the speed rise with load (unstable), a reason for a light stabilising series turn.
:::

:::answer
**Reference equations:**

- $\dfrac{N_2}{N_1}=\dfrac{E_{b2}}{E_{b1}}\cdot\dfrac{\Phi_1}{\Phi_2}$, $E_b=V-I_aR_a$, $T\propto\Phi I_a$.
- $\Phi$ flux per pole, $I_a$ armature current, $R_a$ armature resistance.
- **Why:** speed is back EMF over flux, torque is flux times armature current.

Data: 220 V shunt motor, $R_a=0.5$ Ω. At full load $I_a=20$ A and 1000 rpm. Field weakened to 80 %, at the same load torque.

1. At constant torque, $\Phi I_a$ is constant, so $I_{a2}=\dfrac{I_{a1}}{0.8}=\dfrac{20}{0.8}=\mathbf{25}$ A.
2. $E_{b1}=220-20\times0.5=\mathbf{210}$ V.
3. $E_{b2}=220-25\times0.5=\mathbf{207.5}$ V.
4. $N_2=1000\times\dfrac{207.5}{210}\times\dfrac1{0.8}=1000\times0.988\times1.25=\mathbf{1235}$ rpm.
5. Check: the flux fell by 20 % so the speed rose by about 25 %, slightly less because $E_b$ fell ✓.
:::

### 6.3 Series motor

{{fig:dc_series|Series motor: flux, torque and speed against armature current.}}

:::derive Characteristics of a series motor
1. $I_f=I_a$, so the flux follows the magnetisation curve: $\Phi\propto I_a$ at low current, and nearly constant (saturated) at high current.
2. **Torque against $I_a$:**
   - Unsaturated: $T=K_a\Phi I_a\propto I_a^2$
   - Saturated: $T\propto I_a$
3. **Speed against $I_a$:**
   - $N\propto\dfrac{E_b}{\Phi}=\dfrac{V-I_a(R_a+R_{se})}{\Phi}$
   - Unsaturated: $N\propto\dfrac{V-I_a(R_a+R_{se})}{I_a}\approx\dfrac{V}{I_a}$ (a hyperbola).
4. At light load $I_a$ is small, so $\Phi$ is very small. Speed becomes very high: **runaway**. A series motor must never be started or run without load (or coupled by belt).
5. **Speed against torque** (unsaturated). With $T=k_1I_a^2$:
   - $I_a=\sqrt{\dfrac T{k_1}}$
   - $N\propto\dfrac1{I_a}\propto\dfrac1{\sqrt T}$
6. **Starting torque** is very large because $T\propto I_a^2$ while $I_a$ is high at start: **traction, cranes, hoists**.
7. A series motor draws near-constant **power** at varying load, because torque and speed move in opposite directions.
:::

:::answer
**Reference equations:**

- $\dfrac{N_2}{N_1}=\dfrac{E_{b2}}{E_{b1}}\cdot\dfrac{I_1}{I_2}$ (unsaturated, $\Phi\propto I$) and $\dfrac{T_2}{T_1}=\left(\dfrac{I_2}{I_1}\right)^2$.
- $E_b=V-I(R_a+R_{se})$.
- **Why:** $\Phi\propto I$ gives $N\propto E_b/I$ and $T\propto I^2$.

Data: 220 V series motor, $R_a+R_{se}=0.5$ Ω. It takes 20 A at 800 rpm. The load falls so the current becomes 10 A.

1. $E_{b1}=220-20\times0.5=\mathbf{210}$ V.
2. $E_{b2}=220-10\times0.5=\mathbf{215}$ V.
3. $N_2=800\times\dfrac{215}{210}\times\dfrac{20}{10}=800\times1.0238\times2=\mathbf{1638}$ rpm.
4. Torque ratio: $\left(\dfrac{10}{20}\right)^2=0.25$, a quarter of the original.
5. Check: if the iron were saturated ($\Phi$ constant), $N_2=800\times\dfrac{215}{210}=819$ rpm, so the doubling comes from the flux ✓.
:::

### 6.4 Compound motors (cumulative and differential)

{{fig:dc_diffcomp|Winding of a compound pole, and flux and speed against armature current for cumulative and differential connection.}}

- **Both windings sit on the same main pole.**
  - The **shunt** coil has many turns of thin wire and carries the small, nearly constant $I_{sh}$.
  - The **series** coil has few turns of thick wire and carries $I_a$.
- **Cumulative compound:** the series coil is connected so that its MMF **adds** to the shunt MMF.
- **Differential compound:** the series coil is connected the other way round (its two leads are exchanged relative to the shunt coil), so its MMF **opposes** the shunt MMF. Nothing else changes: the same coils, with one connection reversed.
- The armature current enters the series coil at the terminal that makes its flux direction **match** the shunt flux in the cumulative case, and at the other terminal in the differential case.

:::derive Characteristics of cumulative and differential compound motors
1. **Flux:** $\Phi=\Phi_{sh}\pm\Phi_{se}(I_a)$ with "+" for cumulative and "−" for differential.
2. **Cumulative.**
   - The flux **rises** with load, so $N=\dfrac{V-I_aR}{K\Phi}$ **falls** faster than for a shunt motor.
   - $T=K\Phi I_a$ is greater than for a shunt motor at the same $I_a$: **higher starting torque**.
   - No runaway at no load, because the shunt flux remains.
   - Between shunt and series: a drooping speed curve and a high starting torque.
3. **Differential.**
   - The flux **falls** with load, so $N$ can **rise** with load.
   - If the rise is large, the heavier load increases speed, increases back-EMF, and so on: **unstable**.
   - At **starting**, $I_a$ is large and the series MMF can exceed the shunt MMF, so the net flux reverses, and the motor starts in the **wrong direction** or fails to start. The series winding is therefore short-circuited at start.
4. **Condition for speed to rise with load** (differential). Compare no load (current $I_0$, flux $\Phi_0$) with load (current $I_a$, flux $\Phi_1$):
   - $\dfrac{N_{fl}}{N_{nl}}=\dfrac{V-I_aR}{V-I_0R}\cdot\dfrac{\Phi_0}{\Phi_1}$
   - Speed rises when $\dfrac{\Phi_1}{\Phi_0}<\dfrac{V-I_aR}{V-I_0R}$, i.e. when the fractional flux loss is greater than the fractional fall of the back EMF.
5. **Use:** differential compound motors are almost never used. A **cumulative** machine that turns into a motor (see below) behaves as differential.
:::

:::answer
**Reference equations:**

- $\dfrac{N_{fl}}{N_{nl}}=\dfrac{V-I_aR}{V-I_0R}\cdot\dfrac{\Phi_0}{\Phi_1}$, $R$ total armature-circuit resistance.
- $\Phi_1$ is the flux per pole at load, $\Phi_0$ at no load.
- **Why:** speed is back EMF over flux.

Data: 220 V differential compound motor, $R=0.5$ Ω. No-load $I_0=2$ A. At full load $I_a=40$ A, where the series coil reduces the flux by 5 % of $\Phi_0$ (second case: 12 %).

1. $E_{nl}=220-2\times0.5=\mathbf{219}$ V and $E_{fl}=220-40\times0.5=\mathbf{200}$ V.
2. $\dfrac{E_{fl}}{E_{nl}}=\dfrac{200}{219}=\mathbf{0.913}$.
3. **5 % flux loss:** $\dfrac{N_{fl}}{N_{nl}}=\dfrac{0.913}{0.95}=\mathbf{0.961}$: speed falls by 3.9 %.
4. **12 % flux loss:** $\dfrac{N_{fl}}{N_{nl}}=\dfrac{0.913}{0.88}=\mathbf{1.038}$: the speed **rises** by 3.8 %.
5. The threshold flux loss is $1-0.913=\mathbf{8.7}\,\%$. More than that and the speed rises with load.
6. Check: at 8.7 % loss the ratio is $\dfrac{0.913}{0.913}=1$ ✓.
:::

{{fig:dc_nt|Speed against torque for shunt, series, cumulative and differential compound motors.}}

- **Speed against torque, summary:**
  - Shunt: nearly flat, slight droop.
  - Series: hyperbola-like, high at light load.
  - Cumulative compound: drooping, finite no-load speed.
  - Differential compound: rising.
- **Compound machine that changes role.** A **cumulative compound generator** whose prime mover fails keeps turning, in the same direction, as a motor on the bus. Armature and series-field current reverse but shunt-field current does not, so it runs as a **differential compound motor**. Protection: a **reverse-current relay**.

### 6.5 Faults, open field, and choice of motor

- **Shunt motor, field opens while running lightly loaded:** flux falls to the residual value and the speed rises dangerously.
- **Shunt field open in a compound motor:** the series field remains, so it behaves as a series motor: starts and runs under load, but races at light load.
- **Plain shunt motor started with open shunt field:** very little torque and heavy armature current.

| Load | Motor | Reason |
|---|---|---|
| lathes, fans, pumps (near constant speed) | shunt | speed droops only a few percent |
| traction, cranes, hoists | series | high starting torque, speed adjusts to the load |
| punch presses, shears, rolling mills with peak loads | cumulative compound with flywheel | drooping speed lets the flywheel deliver the peak |
| wide, smooth speed range | separately excited with converter | armature voltage control |

## 7. Starting

{{fig:dc_starter|Three-point starter, and the saw-tooth armature current as the steps are cut out.}}

- **At start $E_b=0$**, so $I_a=\dfrac{V}{R_a}$, often 10 to 20 times rated: a starter resistance is placed in series with the armature and cut out in steps as the speed rises.
- **Why the field is at full strength at start:** to get maximum torque per ampere, the shunt-field rheostat is at zero resistance.
- **3-point starter** (terminals L, A, F):
  - The **no-volt (hold-on) coil** is in series with the shunt field.
  - A spring returns the handle to OFF if the supply fails (no-volt release).
  - An **overload release** trips it on excess current.
  - Weakening the field for high speed can reduce the coil current and release the handle: a disadvantage.
- **4-point starter:** the hold-on coil has its own path across the line (fourth terminal), so field-speed control does not affect it.
- **2-point starter:** for series motors (no separate shunt field, so no 3-point arrangement).

:::derive Number and size of starter steps
1. **Symbols:**
   - $I_1$ maximum current at each step, $I_2$ minimum current just before the step is cut, $R_k$ total resistance of the circuit at step $k$ (armature included)
   - $\lambda=\dfrac{I_1}{I_2}$
2. At the first step $E_b=0$, so the current is $I_1$:
   - $R_1=\dfrac{V}{I_1}$
3. The speed rises, $E_b$ increases and the current falls to $I_2$. At that moment:
   - $E_b=V-I_2R_1$
4. A section is cut out at once. The speed has no time to change, so $E_b$ is unchanged and the current jumps to $I_1$ with the smaller resistance $R_2$:
   - $I_1=\dfrac{V-E_b}{R_2}=\dfrac{I_2R_1}{R_2}$
5. Rearrange:
   - $\dfrac{R_2}{R_1}=\dfrac{I_2}{I_1}=\dfrac1\lambda$
6. The same holds at every step, so the resistances form a **geometric progression**:
   - $R_{k+1}=\dfrac{R_k}{\lambda}$
   - $R_k=\dfrac{R_1}{\lambda^{k-1}}$
7. After the last section is cut out only the armature resistance is left:
   - $R_a=\dfrac{R_1}{\lambda^n}$ (for $n$ sections)
8. Take logarithms:
   - $n=\dfrac{\ln(R_1/R_a)}{\ln\lambda}=\dfrac{\ln\bigl(V/(I_1R_a)\bigr)}{\ln\lambda}$
9. $n$ must be a whole number, so round up and recompute $\lambda=\left(\dfrac{V}{I_1R_a}\right)^{1/n}$.
10. The resistance of the $k$th section is $R_k-R_{k+1}$.
:::

:::answer
**Reference equations:**

- $R_1=\dfrac V{I_1}$, $\lambda=\dfrac{I_1}{I_2}$, $n=\dfrac{\ln\bigl(V/(I_1R_a)\bigr)}{\ln\lambda}$.
- $R_{k+1}=\dfrac{R_k}{\lambda}$, and section $k$ has $R_k-R_{k+1}$.
- **Why:** after each cut the back EMF is unchanged, so $I_1R_{k+1}=I_2R_k$.

Data: 220 V shunt motor, $R_a=0.5$ Ω, maximum current $I_1=60$ A, minimum $I_2=40$ A.

1. $R_1=\dfrac{220}{60}=\mathbf{3.667}$ Ω and $\lambda=\dfrac{60}{40}=1.5$.
2. $n=\dfrac{\ln(3.667/0.5)}{\ln1.5}=\dfrac{\ln7.333}{0.4055}=\dfrac{1.992}{0.4055}=4.91$, so use **$n=5$** sections.
3. New ratio: $\lambda=7.333^{1/5}=e^{1.992/5}=e^{0.3985}=\mathbf{1.490}$.
4. The minimum current becomes $I_2=\dfrac{60}{1.490}=40.3$ A.
5. Total resistances: $3.667,\ 2.462,\ 1.653,\ 1.109,\ 0.745,\ 0.500$ Ω.
6. Sections: $1.205,\ 0.809,\ 0.543,\ 0.365,\ 0.245$ Ω.
7. Check: the sum of the sections is $3.667-0.500=3.167$ Ω ✓ ($1.205+0.809+0.543+0.365+0.245=3.167$).
:::


## 8. Speed control

{{fig:dc_ntfam|Speed against torque for armature-resistance, field and armature-voltage control of a shunt motor.}}

:::derive Speed of a shunt motor and the three methods of control
1. $E_b=V-I_a(R_a+R_{ext})$ and $E_b=K_a\Phi\omega_m$, so
   - $\omega_m=\dfrac{V-I_a(R_a+R_{ext})}{K_a\Phi}$
2. **Three handles:** $R_{ext}$, $\Phi$, and $V$.
3. **Armature resistance control ($R_{ext}$):**
   - $\omega_m=\dfrac{V}{K_a\Phi}-\dfrac{R_a+R_{ext}}{(K_a\Phi)^2}T$
   - The no-load speed stays the same; the slope increases, so the speed falls as $R_{ext}$ rises. Speeds **below** base speed only.
   - The extra loss $I_a^2R_{ext}$ is large (it appears as heat), and the regulation is poor. Efficiency falls in proportion to the speed reduction.
4. **Field control ($\Phi$):**
   - $\omega_0=\dfrac{V}{K_a\Phi}$ rises as $\Phi$ falls.
   - The slope $\dfrac{R_a}{(K_a\Phi)^2}$ also **steepens**.
   - Speeds **above** base speed, limited by commutation (reactance voltage grows with speed and armature reaction is relatively stronger) and by mechanical strength. Range about 3:1.
   - Loss: only $I_f^2R_{rheo}$ in the small field circuit, so it is efficient.
5. **Armature voltage control ($V$):**
   - $\omega_0=\dfrac{V}{K_a\Phi}$ falls in proportion to $V$.
   - The slope is unchanged: **parallel lines**. Best regulation of the three and smooth control down to near zero.
   - Needs a variable source: Ward-Leonard set, or a thyristor converter or chopper.
:::

:::derive Torque and power limits of the two speed regions
1. **Limits:** armature current $\le I_{rated}$ (heating), $V\le V_{rated}$, $\Phi\le\Phi_{rated}$.
2. **Below base speed** (voltage control, field full):
   - $T=K_a\Phi_{rated}I_{rated}=$ constant. **Constant torque.**
   - $P=T\omega\propto\omega$. Power rises linearly with speed.
3. **Above base speed** (field weakening, $V$ at rated):
   - $E_b\approx V$ constant, and $E_b=K_a\Phi\omega$, so $\Phi\propto\dfrac1\omega$.
   - $T=K_a\Phi I_{rated}\propto\dfrac1\omega$.
   - $P=T\omega=K_a\Phi\omega I_{rated}=E_bI_{rated}\approx VI_{rated}=$ constant. **Constant power.**
:::

{{fig:dc_regions|Torque and power limits with speed: constant torque below base speed, constant power above it.}}

:::answer
**Reference equations:**

- $E_b=V-I_aR_a$, $T=K_a\Phi I_a$, $\dfrac{N_2}{N_1}=\dfrac{E_{b2}}{E_{b1}}\dfrac{\Phi_1}{\Phi_2}$.
- At constant load torque and constant flux, $I_a$ does not change.
- **Why:** torque depends only on $\Phi I_a$.

Data: 220 V shunt motor, $R_a=0.5$ Ω, $I_a=20$ A at 1000 rpm. A 1 Ω resistor is added in the armature circuit and the load torque is unchanged.

1. $E_{b1}=220-20\times0.5=\mathbf{210}$ V.
2. $I_a$ is unchanged, so $E_{b2}=220-20\times1.5=\mathbf{190}$ V.
3. $N_2=1000\times\dfrac{190}{210}=\mathbf{905}$ rpm.
4. Extra loss: $20^2\times1=400$ W. Input is $220\times20=4400$ W (plus field), so about 9 % of the power is wasted in the resistor.
5. Check: the speed falls by $\dfrac{20\times1}{210}=9.5\,\%$, and $1000\times(1-0.095)=905$ ✓.
:::

### 8.1 Ward-Leonard system

{{fig:dc_wardleonard|Ward-Leonard motor-generator set.}}

- **Arrangement:** a constant-speed motor (AC or DC) drives a separately excited DC generator $G$. $G$'s armature feeds the armature of the working motor $M$, whose field is fixed.
- **Control:** vary the **field** of $G$ with a small rheostat (low power).
  - $E_G\propto\Phi_G$, so $M$'s armature voltage follows $G$'s field current.
  - Reversing $G$'s field reverses the voltage and so the direction of rotation.
- **Advantages:** smooth speed from zero to base in both directions, constant torque, **regeneration** (when $M$ overhauls, current reverses and $G$ runs as a motor returning energy), and a very large speed range with field weakening of $M$ on top.
- **Disadvantages:** three machines, high cost, lower efficiency, floor space. Replaced by static converters.

### 8.2 Chopper control

{{fig:dc_chopper|Chopper-fed DC motor with freewheeling diode, and the voltage and current waveforms.}}

:::derive Chopper-fed motor
1. **Symbols:** $V_s$ source voltage, $T_{on}$ switch-on time, $T$ chopping period, $D=\dfrac{T_{on}}{T}$ duty ratio.
2. The switch gives $V_s$ during $T_{on}$ and zero (the freewheeling diode conducts) during $T-T_{on}$.
3. The **average** voltage on the armature:
   - $V_o=\dfrac{1}{T}\int_0^T v\,dt=\dfrac{V_sT_{on}}{T}=D\,V_s$
4. In steady state the average voltage across the armature inductance is zero, so the average current is:
   - $I_a=\dfrac{V_o-E_b}{R_a}=\dfrac{DV_s-E_b}{R_a}$
5. The speed follows:
   - $\omega_m=\dfrac{DV_s-I_aR_a}{K_a\Phi}$
6. This is the same as armature-voltage control, but with efficient switching. A large inductance (or high frequency) keeps the current ripple small.
7. The diode lets the current circulate while the switch is off, so the torque does not collapse.
:::

:::answer
**Reference equations:**

- $V_o=DV_s$, $I_a=\dfrac{V_o-E_b}{R_a}$, $E_b=K_a\Phi\omega_m$.
- $D$ duty ratio, $V_s$ supply, $R_a$ armature resistance.
- **Why:** the average of a pulse train is its height times the duty ratio.

Data: separately excited motor, $V_s=220$ V, $R_a=0.5$ Ω, $K_a\Phi=1.2$ V·s/rad, load torque $T=60$ N·m.

1. $I_a=\dfrac{T}{K_a\Phi}=\dfrac{60}{1.2}=\mathbf{50}$ A.
2. **$D=0.8$:** $V_o=176$ V, $E_b=176-50\times0.5=151$ V, $\omega=\dfrac{151}{1.2}=125.8$ rad/s $=\mathbf{1202}$ rpm.
3. **$D=0.5$:** $V_o=110$ V, $E_b=110-25=85$ V, $\omega=\dfrac{85}{1.2}=70.8$ rad/s $=\mathbf{676}$ rpm.
4. Check: at $D=0.8$, $\dfrac{125.8\times60}{2\pi}=1202$ rpm ✓ and the speed falls by $\dfrac{0.3\times220}{1.2}=55$ rad/s between the two settings ✓ ($125.8-70.8=55$).
:::

### 8.3 Series motor speed control

- **Series resistance** in the line: $N$ falls (below base, lossy).
- **Field diverter** (resistance $R_d$ across the series field): the field gets only a part of the armature current. With $R_d$ and $R_{se}$ in parallel, the field current is
  - $I_f=I_a\dfrac{R_d}{R_d+R_{se}}$
  - Smaller flux, so a higher speed (above base).
- **Tapped field:** fewer series turns in use gives a smaller flux and a higher speed.
- **Armature diverter:** a resistance across the armature gives a speed lower than normal at a given load, useful at light load.
- **Series-parallel (traction):** two motors in series each get $V/2$, so the speed is about half of the parallel speed. Motors in parallel each get $V$.
  - Starting with the motors in series also halves the starting current.
- **Four-quadrant control of DC drives:** modern drives use a dual converter (two bridges back to back) so that the armature voltage and current can each have either sign.

## 9. Braking

{{fig:dc_brake|Regenerative, dynamic and plugging braking of a DC motor.}}

:::derive Regenerative braking
1. **Condition:** $E_b>V$.
2. $I_a=\dfrac{V-E_b}{R_a}$ becomes **negative**, so the armature current reverses.
3. The torque $T=K_a\Phi I_a$ reverses, so it opposes the rotation: a braking torque.
4. The machine acts as a generator and returns power $(E_b-V)I_a$ minus loss to the supply.
5. **How $E_b>V$ is reached:**
   - an overhauling load (a lowered hoist, a downhill train) drives the motor above the no-load speed
   - lowering $V$ (chopper, Ward-Leonard)
   - increasing $\Phi$ on a shunt motor
6. It cannot stop the machine: braking ends when $E_b=V$. It holds the speed of a descending load and saves energy.
:::

:::derive Dynamic (rheostatic) braking: speed against time
1. Disconnect the armature from the supply and connect it across a resistor $R_b$. Keep the field excited.
2. **Symbols:** $J$ moment of inertia of the drive (kg·m²), $\omega$ speed, $R=R_a+R_b$.
3. $E_b=K_a\Phi\omega$ drives a current
   - $I=\dfrac{E_b}{R}=\dfrac{K_a\Phi\omega}{R}$
4. The braking torque:
   - $T_b=K_a\Phi I=\dfrac{(K_a\Phi)^2}{R}\omega$
5. With no load torque the equation of motion is:
   - $J\dfrac{d\omega}{dt}=-T_b=-\dfrac{(K_a\Phi)^2}{R}\omega$
6. Separate variables:
   - $\dfrac{d\omega}{\omega}=-\dfrac{(K_a\Phi)^2}{JR}dt$
7. Integrate:
   - $\omega=\omega_0\,e^{-t/\tau}$ with $\tau=\dfrac{JR}{(K_a\Phi)^2}$
8. The speed decays exponentially: the torque is largest at the start and dies away with the speed, so the last part of the stop is slow (friction completes it).
9. The energy $\tfrac12J\omega_0^2$ is dissipated in $R$.
10. For the **initial current** to be limited to $I_{max}$: $R=R_a+R_b=\dfrac{E_{b0}}{I_{max}}$.
11. **Series motor:** the series field is connected so that the current in it keeps its direction (otherwise the residual flux is cancelled). The machine then self-excites as a series generator.
:::

:::derive Plugging (reverse-current braking)
1. Reverse the connections to the armature (or the field, not both) while the motor is running, and add $R_b$ in series.
2. $E_b$ keeps its direction (the machine is still turning), and $V$ now **adds** to it:
   - $I=\dfrac{V+E_b}{R_a+R_b}$
3. The torque reverses and opposes the rotation. It is strong even at low speed, so the stop is quick.
4. The supply keeps delivering power, so the loss is larger than in dynamic braking: the energy dissipated is the kinetic energy **plus** the energy taken from the supply.
5. At zero speed the supply **must be disconnected**, or the motor starts in the opposite direction.
6. Without $R_b$ the initial current would be about $\dfrac{2V}{R_a}$, which is far too large. So $R_b$ is essential.
:::

{{fig:dc_quadrants|Speed-torque lines in the four quadrants, with regenerative, dynamic and plugging braking marked.}}

:::answer
**Reference equations:**

- Dynamic: $R_a+R_b=\dfrac{E_b}{I_{max}}$, $T=K_a\Phi I$, $K_a\Phi=\dfrac{E_b}{\omega}$.
- Plugging: $R_a+R_b=\dfrac{V+E_b}{I_{max}}$.
- Regenerative: $E_b=V+I_aR_a$ when the machine feeds the supply.
- **Why:** each case is Ohm's law on the armature loop with the right sign of $V$.

Data: 220 V shunt motor, $R_a=0.5$ Ω, rated $I_a=40$ A at 1000 rpm, so $E_b=220-20=200$ V. The braking current is to be limited to 80 A (twice rated).

1. $\omega=\dfrac{2\pi\times1000}{60}=104.7$ rad/s and $K_a\Phi=\dfrac{200}{104.7}=\mathbf{1.91}$ V·s/rad.
2. **Dynamic:** $R_a+R_b=\dfrac{200}{80}=2.5$ Ω, so $R_b=\mathbf{2.0}$ Ω. Initial braking torque $T=1.91\times80=\mathbf{152.8}$ N·m.
3. **Plugging:** $R_a+R_b=\dfrac{220+200}{80}=5.25$ Ω, so $R_b=\mathbf{4.75}$ Ω. Initial braking torque is the same, 152.8 N·m.
4. **Regenerative** (the load drives the shaft, current 40 A into the supply): $E_b=220+40\times0.5=\mathbf{240}$ V, so $N=1000\times\dfrac{240}{200}=\mathbf{1200}$ rpm (flux unchanged).
5. Check: plugging needs more than twice the resistance of dynamic braking for the same current, because the supply adds to the back EMF ✓.
:::

## 10. Losses, efficiency and tests

| Loss | Where | Varies with |
|---|---|---|
| armature copper $I_a^2R_a$ | armature winding | load (square) |
| field copper | shunt or series field | constant (shunt), load (series) |
| brush contact | brushes | load (about $V_bI_a$) |
| iron (hysteresis, eddy) | armature core and teeth | speed and flux |
| friction and windage | bearings, brushes, air | speed |
| stray load | distortion, eddies in conductors | load |

- **Constant (rotational) losses:** iron, friction and windage, and shunt-field copper.
- **Variable losses:** armature copper, brush loss, series-field copper, stray load.
- $\eta=\dfrac{\text{output}}{\text{input}}=1-\dfrac{\text{losses}}{\text{input}}$. For a generator the output is $VI_L$; for a motor the input is $VI_L$.

{{fig:dc_effcurve|Efficiency of a DC machine against load: the maximum is where the variable loss equals the constant loss.}}

:::derive Condition for maximum efficiency
1. Output $=VI$ (generator at constant $V$). Losses: constant $P_k$ and variable $I^2R_a$.
2. $\eta=\dfrac{VI}{VI+P_k+I^2R_a}$.
3. Divide numerator and denominator by $I$:
   - $\eta=\dfrac{V}{V+\dfrac{P_k}{I}+IR_a}$
4. $\eta$ is maximum when the denominator is minimum, i.e. when $\dfrac{P_k}{I}+IR_a$ is minimum.
5. Differentiate and set to zero:
   - $-\dfrac{P_k}{I^2}+R_a=0$
6. So:
   - $I^2R_a=P_k$
   - $I_{\eta max}=\sqrt{\dfrac{P_k}{R_a}}$
7. **Variable loss = constant loss.** The load current for maximum efficiency is $\dfrac{I_{\eta max}}{I_{rated}}=\sqrt{\dfrac{P_k}{P_{cu,rated}}}$ times the rated value.
:::

:::derive Swinburne (no-load) test
1. Run the shunt machine **as a motor on no load** at rated voltage and speed. Measure $V$, no-load line current $I_0$ and field current $I_{sh}$.
2. No-load armature current: $I_{a0}=I_0-I_{sh}$.
3. Input at no load: $VI_0$. Output is zero, so the input supplies all losses.
4. The armature copper loss at no load is small: $I_{a0}^2R_a$.
5. **Constant losses** (iron, friction, windage, and the shunt-field copper):
   - $P_k=VI_0-I_{a0}^2R_a$
6. **At a load current $I$:**
   - Motor: $I_a=I-I_{sh}$. Generator: $I_a=I+I_{sh}$.
   - Losses $=P_k+I_a^2R_a$.
7. Efficiency:
   - Motor: $\eta=\dfrac{VI-P_k-I_a^2R_a}{VI}$
   - Generator: $\eta=\dfrac{VI}{VI+P_k+I_a^2R_a}$
8. **Advantages:** simple, uses little power. **Limits:** gives no stray load loss and no temperature rise, and it assumes constant losses. **Cannot be used for series motors** (they would run away at no load).
:::

:::answer
**Reference equations:**

- $P_k=VI_0-(I_0-I_{sh})^2R_a$; motor $\eta=\dfrac{VI-P_k-I_a^2R_a}{VI}$; generator $\eta=\dfrac{VI}{VI+P_k+I_a^2R_a}$.
- $I_0$ no-load current, $I_{sh}$ field current, $R_a$ armature resistance.
- **Why:** with no load all of the input goes into losses.

Data: 220 V shunt machine, $I_0=4$ A, $I_{sh}=1.2$ A, $R_a=0.3$ Ω. Find $\eta$ at a line current of 40 A, as a motor and as a generator.

1. $I_{a0}=4-1.2=2.8$ A and $P_k=220\times4-2.8^2\times0.3=880-2.35=\mathbf{877.65}$ W.
2. **Motor:** $I_a=40-1.2=38.8$ A, copper loss $=38.8^2\times0.3=451.6$ W.
3. Losses $=877.65+451.6=1329.3$ W. Input $=220\times40=8800$ W.
4. $\eta_{motor}=\dfrac{8800-1329.3}{8800}=\mathbf{84.9}\,\%$.
5. **Generator:** $I_a=40+1.2=41.2$ A, copper loss $=41.2^2\times0.3=509.2$ W.
6. $\eta_{gen}=\dfrac{8800}{8800+877.65+509.2}=\dfrac{8800}{10\,186.9}=\mathbf{86.4}\,\%$.
7. Check: the generator figure is higher because its output is the reference, while for the motor the same losses are taken from a smaller (lower) base ✓.
:::

{{fig:dc_hopkinson|Hopkinson (regenerative) test on two identical coupled machines.}}

:::derive Hopkinson (back-to-back) test
1. **Arrangement:** two identical machines are coupled. One runs as a motor, driving the other as a generator, which feeds the motor. Both are connected to the same supply.
2. The supply provides only the **losses** of the pair (the rest circulates): small supply power, large load on each machine. A booster in the generator circuit makes up the voltage difference.
3. **Symbols:**
   - $I_L$ line current from the supply (armature circuit)
   - $I_1$ motor armature current, $I_2=I_1+I_L$ generator armature current
   - $I_{fm},I_{fg}$ field currents
4. The electrical input to the armature circuits equals the total losses in the two armatures:
   - $VI_L=I_1^2R_a+I_2^2R_a+2P_s$
   - $P_s$ is the stray (iron, friction and windage) loss of **each** machine, assumed equal.
5. Solve for the stray loss:
   - $P_s=\dfrac{VI_L-(I_1^2+I_2^2)R_a}{2}$
6. **Motor efficiency:**
   - Input $=V(I_1+I_{fm})$
   - Losses $=I_1^2R_a+P_s+VI_{fm}$
7. **Generator efficiency:**
   - Output $=VI_2$
   - Losses $=I_2^2R_a+P_s+VI_{fg}$
8. **Merits:** full-load test with small supply power, including the temperature rise and the commutation. **Demerit:** needs two identical machines.
:::

:::answer
**Reference equations:**

- $P_s=\dfrac{VI_L-(I_1^2+I_2^2)R_a}{2}$.
- Motor $\eta=1-\dfrac{I_1^2R_a+P_s+VI_{fm}}{V(I_1+I_{fm})}$, generator $\eta=\dfrac{VI_2}{VI_2+I_2^2R_a+P_s+VI_{fg}}$.
- **Why:** the supply covers the losses of both machines, nothing else.

Data: $V=250$ V, $I_L=25$ A, $I_1=100$ A, $I_2=125$ A, $R_a=0.1$ Ω each, $I_{fm}=2$ A, $I_{fg}=2.4$ A.

1. $P_s=\dfrac{250\times25-(100^2+125^2)\times0.1}{2}=\dfrac{6250-2562.5}{2}=\mathbf{1843.75}$ W each.
2. **Motor:** input $=250\times102=25\,500$ W. Losses $=1000+1843.75+500=3343.75$ W, so $\eta=\dfrac{25\,500-3343.75}{25\,500}=\mathbf{86.9}\,\%$.
3. **Generator:** output $=250\times125=31\,250$ W. Losses $=1562.5+1843.75+600=4006.25$ W, so $\eta=\dfrac{31\,250}{35\,256.25}=\mathbf{88.6}\,\%$.
4. Check: $6250=1000+1562.5+2\times1843.75$ ✓.
:::

- **Retardation test:** find the rotational loss of a machine. Run it above speed, disconnect it, and record the speed as it falls.
  - Rotational loss $P=-J\omega\dfrac{d\omega}{dt}$, so the slope of the speed-time curve at rated speed gives $P$ once $J$ is known.
  - $J$ is found by repeating the retardation with a known extra loading (for example, with the armature on a resistor) and comparing the two slopes.
- **Field's test:** two identical series machines are coupled, one a motor and the other a generator loaded on a resistance. Both carry the same current. Used for series machines.

## 11. Construction, and why each part is made so

| Part | Material and reason |
|---|---|
| Yoke | cast or fabricated steel: mechanical frame and return flux path |
| Main poles | laminated, to limit pole-face eddy loss from armature slot ripple |
| Interpoles | narrow poles between main poles, tapered to avoid saturation at the root |
| Armature core | laminated silicon steel: it sees alternating flux |
| Commutator | hard-drawn copper segments with mica between: wear resistance and insulation |
| Brushes | carbon or electro-graphite: self-lubricating, contact resistance helps commutation |

On load the field winding is simply a powerful electromagnet: it takes power only to supply its own copper loss. The armature does the energy conversion.

## 12. Scaling and proportionality

| Motor | Speed | Torque |
|---|---|---|
| armature voltage control ($\phi$ fixed) | $\propto E_a$ | constant for rated $I_a$ |
| field weakening | $\propto1/\phi$ | $\propto\phi$: constant power |
| series motor, unsaturated | $\propto1/I_a$ | $\propto I_a^2$ |
| lap to wave ($A$ from $P$ to 2) | | EMF $\times P/2$, current rating $\times2/P$, power same |

## Key points

- $E_a=\dfrac{PZ\Phi N}{60A}=K_a\Phi\omega_m$, $T=K_a\Phi I_a$, $K_a=\dfrac{PZ}{2\pi A}$. Generator $E_a=V+I_aR_a$; motor $V=E_a+I_aR_a$.
- Lap: $A=mP$, high current, low voltage. Wave: $A=2m$, high voltage. Layers decide how many coils fit in the slots; plex decides the commutator connection.
- **Armature reaction:** the armature MMF is stationary, along the brush axis, $90^\circ$ to the field. It distorts the flux, shifts the MNA (forward for a generator, backward for a motor) and weakens the flux through saturation. $\tan\alpha=F_c/F_f$.
- **Ampere-turns per pole:** total $\dfrac{ZI_c}{2P}$, demagnetising $\dfrac{ZI_c\theta_m}{360}$, cross-magnetising the difference, compensating winding $\dfrac{ZI_c}{2P}\cdot\dfrac{\text{pole arc}}{\text{pole pitch}}$.
- **Commutation:** linear current $i=I_c(1-2t/T_c)$; reactance voltage $e_r=L\cdot2I_c/T_c$; the interpole generates $e_c=e_r$. Generator interpole has the polarity of the next main pole ahead, motor the pole behind.
- **Generators:** shunt droops from $I_aR_a$, armature reaction and the falling field current; series rises, then falls; cumulative compound over, level or under; differential falls steeply. Build-up needs residual flux, an aiding field, $R_f<R_c$, speed above critical. Parallel running: the flatter curve takes the larger share; equaliser bar for series and compound.
- **Motors:** shunt nearly constant speed; series $T\propto I^2$, $N\propto1/I$, never unloaded; cumulative compound has high starting torque; differential compound speed can rise with load (unstable) and its series coil is shorted at start.
- **Starter:** $R_1=V/I_1$, $\dfrac{R_{k+1}}{R_k}=\dfrac{I_2}{I_1}$, $n=\dfrac{\ln(V/I_1R_a)}{\ln(I_1/I_2)}$. 3-point (hold-on coil in the field circuit), 4-point (own path), 2-point (series motor).
- **Speed control:** armature resistance and armature voltage below base speed (constant torque); field weakening above base (constant power); Ward-Leonard for both directions with regeneration; chopper $V_o=DV_s$.
- **Braking:** regenerative needs $E_b>V$; dynamic $\omega=\omega_0e^{-t/\tau}$, $\tau=JR/(K\Phi)^2$; plugging $I=(V+E_b)/(R_a+R_b)$, cut out at zero speed.
- Maximum efficiency when variable loss = constant loss; maximum mechanical power when $E=V/2$.
- Swinburne: no-load shunt or compound motor, constant losses $=VI_0-I_{a0}^2R_a$. Hopkinson: two identical machines back to back, supply covers only the losses. Retardation: rotational loss. Field's test: series machines.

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
