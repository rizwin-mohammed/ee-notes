# DC machines: textbook detail

EMF and torque, the three connections and their characteristics, armature reaction in numbers, commutation, build-up, losses and speed control, derived step by step. Companion to [DC machines](em-dc.html).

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

:::answer
**Reference equations:** generated EMF $E_a=\dfrac{P\,\Phi\,Z\,N}{60\,A}$ (V) and torque $T=\dfrac{P\,\Phi\,Z\,I_a}{2\pi A}$ (N·m), with $P$ poles, $\Phi$ flux per pole (Wb), $Z$ total armature conductors, $N$ speed (rpm), $A$ parallel paths ($A=P$ for lap), $I_a$ armature current (A). Why: each conductor cuts $P\Phi$ weber per revolution, i.e. $P\Phi N/60$ volts, and $Z/A$ of them are in series; the torque follows from $E_aI_a=T\omega$.

Data: 4-pole lap ($A=4$), $Z=400$, $\Phi=0.02$ Wb, $N=1500$ rpm, $I_a=50$ A.

1. $E_a=\dfrac{4\times0.02\times400\times1500}{60\times4}=\dfrac{48\,000}{240}=\mathbf{200}$ V.
2. $T=\dfrac{4\times0.02\times400\times50}{2\pi\times4}=\dfrac{1600}{25.13}=\mathbf{63.7}$ N·m.
3. Check with power: $\omega=\dfrac{2\pi\times1500}{60}=157.1$ rad/s, so $T=\dfrac{E_aI_a}{\omega}=\dfrac{200\times50}{157.1}=63.7$ N·m ✓.
:::

**Generator and motor equations:** generator $E_a=V+I_aR_a$; motor $E_a=V-I_aR_a$ (the "back-EMF" $E_a$ opposes the applied $V$). Shunt: $I_{sh}=\dfrac V{R_{sh}}$ and $I_L=I_a\mp I_{sh}$. Series: $I_a=I_{se}=I_L$ and $E_a=V\mp I_a(R_a+R_{se})$. Long-shunt compound has the series field in the armature path; short-shunt has it in the line.

## 2. Characteristics

{{fig:dc_chars|Speed and torque against armature current for the shunt, series and compound motors.}}

:::derive Speed equation and the shape of each curve
1. $E_a=V-I_aR_a=K_a\Phi\omega_m\Rightarrow\omega_m=\dfrac{V-I_aR_a}{K_a\Phi}$.
2. **Shunt motor:** $\Phi$ is almost constant, so $\omega_m$ falls only by the drop $I_aR_a$ (a few percent): a nearly constant-speed drive. Armature reaction weakens $\Phi$ a little, which can flatten the curve.
3. **Series motor:** $\Phi\propto I_a$ below saturation. Then $\omega_m\propto\dfrac{V-I_a(R_a+R_{se})}{I_a}\approx\dfrac1{I_a}$ and $T\propto\Phi I_a\propto I_a^2$. So at light load the speed is dangerously high: **never start a series motor without load**. At heavy load $T$ is high for a modest current: traction.
4. **Compound:** cumulative (series field aids shunt): a falling speed curve and a high starting torque; differential (series opposes): speed may rise with load (unstable, avoided).
5. Relation between two operating points of the same machine (constant flux): $\dfrac{N_2}{N_1}=\dfrac{E_{a2}}{E_{a1}}\cdot\dfrac{\Phi_1}{\Phi_2}=\dfrac{V_2-I_{a2}R_{a2}}{V_1-I_{a1}R_{a1}}\cdot\dfrac{\Phi_1}{\Phi_2}$.
:::

## 3. Speed control of a DC motor

| Method | Effect | Features |
|---|---|---|
| Armature resistance | $E_a$ falls, $N$ falls below base; $T=K\Phi I_a$ unchanged | lossy, poor regulation |
| Armature voltage (Ward–Leonard, chopper) | $N\propto V-I_aR_a$ | smooth, efficient, constant torque, from zero to base speed |
| Field flux reduction (field rheostat) | $N\propto\dfrac1\Phi$ | above base speed, constant power, limited by commutation |
| Series-parallel (traction) | motors in series then parallel | two voltage steps |

**Procedure for speed problems:** first find $I_a$ from the torque condition (constant torque with constant flux means $I_a$ unchanged), then $E_a=V-I_aR_a$, then $N_2/N_1=E_{a2}/E_{a1}$.

:::answer
**Reference equations:** motor armature loop $E_a=V-I_aR_{total}$; $E_a\propto\Phi N$; at constant flux $\dfrac{N_2}{N_1}=\dfrac{E_{a2}}{E_{a1}}$. At constant torque and constant flux ($T\propto\Phi I_a$) the armature current is unchanged. Symbols: $V$ supply, $R_a$ armature resistance, $R_{ext}$ added resistance.

Data: 220 V shunt motor, $R_a=0.5$ Ω, $I_a=20$ A at 1000 rpm; add 1 Ω in the armature circuit, $I_a$ unchanged.

1. $E_{a1}=220-20\times0.5=\mathbf{210}$ V.
2. $E_{a2}=220-20\times(0.5+1)=220-30=\mathbf{190}$ V.
3. $N_2=1000\times\dfrac{190}{210}=\mathbf{905}$ rpm.
4. Check: the speed falls by $\dfrac{20\times1}{210}=9.5\,\%$, and $1000\times(1-0.095)=905$ ✓.
:::

## 4. Armature reaction

{{fig:dc_ar|Air-gap flux density: main field, armature MMF and their resultant.}}

The armature current creates its own MMF, fixed in space on the brush axis (the commutator keeps it stationary), at $90^\circ$ electrical to the main field. Effects: (i) the flux wave is **distorted**, (ii) the flux per pole falls slightly because of saturation (net demagnetising), (iii) the **magnetic neutral axis (MNA)** shifts: in the direction of rotation for a generator, against it for a motor, so the brushes (which sit on the MNA) must be moved, (iv) a flux appears in the interpolar zone and induces a voltage in the coil being commutated.

:::derive Demagnetising and cross-magnetising ampere-turns
1. Conductors per pole $=\dfrac ZP$, i.e. turns per pole $\dfrac Z{2P}$; each carries $\dfrac{I_a}A$. Total armature ampere-turns per pole $=\dfrac{Z}{2P}\cdot\dfrac{I_a}A$.
2. Shift the brushes forward by $\theta_e$ electrical degrees (mechanical $\theta_m=\dfrac{2}{P}\theta_e$). The conductors within $\pm\theta_e$ of the **geometric** neutral axis (a belt of $2\theta_e$ out of $180^\circ$ per pole) now produce MMF directly opposing the field.
3. Demagnetising: $AT_d=\dfrac{Z}{2P}\dfrac{I_a}{A}\cdot\dfrac{2\theta_e}{180^\circ}$ per pole.
4. Cross-magnetising: $AT_c=\dfrac{Z}{2P}\dfrac{I_a}{A}\left(1-\dfrac{2\theta_e}{180^\circ}\right)$ per pole.
5. With no brush shift ($\theta_e=0$) the whole armature MMF is cross-magnetising.
:::

**Remedies.** (a) High-reluctance pole tips reduce the cross-flux; (b) **compensating windings** in slots in the pole faces carry armature current opposite to the armature conductors under the pole: $AT_{cw}=\dfrac{Z}{2P}\dfrac{I_a}A\cdot\dfrac{\text{pole arc}}{\text{pole pitch}}$ per pole; they cancel the armature MMF under the pole; (c) **interpoles** in the interpolar zone, carrying armature current, produce a flux that cancels the armature MMF there and generates the commutating EMF.

## 5. Commutation

{{fig:dc_comm|Current in a coil while it is short-circuited by the brush, for linear, under- and over-commutation.}}

:::derive Commutation period and reactance voltage
1. A coil is short-circuited by the brush for the commutation time $t_c$ during which its current reverses from $+\dfrac{I_a}A$ to $-\dfrac{I_a}A$ (a change of $\dfrac{2I_a}A$).
2. The brush of width $w_b$ covers one segment at a time moving at the commutator peripheral speed $v_c=\dfrac{\pi D_cN}{60}$: $t_c=\dfrac{w_b}{v_c}$ (ignoring the mica insulation thickness).
3. Self-induced EMF in the coil: $e_r=L\dfrac{di}{dt}=L\dfrac{2I_a/A}{t_c}$ (the **reactance voltage**). It opposes the current reversal and causes **under-commutation** (current reverses late): sparking at the trailing edge of the brush.
4. **Remedy:** an interpole (or shifting the brushes) generates a **commutating EMF** $e_c$ by cutting the flux of the interpole. Choose $e_c=e_r$: linear (ideal) commutation. The interpole polarity is the same as the next main pole for a generator and the previous one for a motor. Interpole winding is in series with the armature, so $e_c$ follows the load.
5. Interpole ampere-turns per pole: $AT_{ip}=AT_{armature\ in\ the\ interpolar\ axis}+\dfrac{B_i\,\ell_g}{\mu_0}$, with $B_i$ the flux density needed for $e_c$ and $\ell_g$ the gap under the interpole. (Armature MMF cancelled plus the MMF for the flux needed.)
:::

## 6. Generator build-up and the effect of reversals

{{fig:dc_buildup|Voltage build-up of a shunt generator. The field-resistance line must cut the magnetisation curve.}}

A shunt generator builds up from residual magnetism $\Phi_r$: the residual EMF drives a small field current, which (if it aids $\Phi_r$) increases the flux, which increases the EMF. The process stops where the field-resistance line $V=I_fR_f$ intersects the magnetisation curve. A line that is tangent to the straight part of the curve gives the **critical field resistance**; above it the generator does not build up.

| Change from a working machine | Result |
|---|---|
| speed direction reversed only | EMF reverses, field current reverses: **no build-up** (opposes residual) |
| field terminals reversed only | field current reverses: **no build-up** |
| rotation and field both reversed | builds up with opposite brush polarity |
| residual magnetism reversed only | builds up, opposite polarity |
| rotation and residual both reversed | no build-up |
| field and residual both reversed | no build-up |
| all three reversed | builds up, same polarity |

Rule: the field current must produce flux in the same direction as the residual. If the field winding is connected wrongly with respect to the armature (negative feedback), the voltage cannot build up: reverse either the field connection or the direction of rotation.

## 7. Losses and efficiency

:::derive Condition for maximum efficiency
1. Output $=VI$ (generator) at constant $V$. Losses: constant $P_k$ (iron, friction, windage, field) and variable $I_a^2R_a$ (with $R_a$ including the series field, brush drop ignored).
2. $\eta=\dfrac{VI}{VI+P_k+I^2R_a}$. Maximising $\eta$ means minimising $\dfrac{P_k+I^2R_a}{I}=\dfrac{P_k}I+IR_a$.
3. $\dfrac d{dI}\left(\dfrac{P_k}I+IR_a\right)=-\dfrac{P_k}{I^2}+R_a=0$, so $I^2R_a=P_k$ and $I=\sqrt{\dfrac{P_k}{R_a}}$: **variable loss = constant loss**.
:::

**Swinburne's test** (no-load running of a shunt machine as a motor): constant losses $=VI_0-I_0'^2R_a$, with $I_a=I_0-I_{sh}$; then the efficiency at any load follows. It cannot be used for a series motor (it would run away) and it assumes constant losses. **Hopkinson's** (back-to-back) test loads two identical machines and draws only the losses from the supply: good for large machines, includes the temperature rise.

## Practice

**1.** A 6-pole wave-wound armature with 600 conductors at 1000 rpm has flux 0.03 Wb. Find $E_a$.

:::answer
**Reference equation** (generated emf):
$$E_a=\frac{P\,Z\,\Phi\,N}{60\,A}$$
$P$ poles, $Z$ conductors, $\Phi$ flux per pole (Wb), $N$ rpm, $A$ parallel paths ($A=2$ for wave, $A=P$ for lap).

1. $A=2$ (wave winding).
2. $E_a=\dfrac{6\times600\times0.03\times1000}{60\times2}=\dfrac{108\,000}{120}=$ **900 V**.
:::

**2.** A series motor takes 20 A at 600 rpm. The current falls to 10 A at the same voltage (neglect resistance, unsaturated).

:::answer
**Reference equations** (series motor, unsaturated, $\Phi\propto I$; the resistance is neglected so $E\approx V$):
$$N\propto\frac{E}{\Phi}\propto\frac1I,\qquad T\propto\Phi I\propto I^2$$
1. $I_2=\dfrac{I_1}2$, so $\Phi_2=\dfrac{\Phi_1}2$.
2. $N_2=N_1\times\dfrac{I_1}{I_2}=600\times2=$ **1200 rpm**.
3. $T_2=\dfrac14T_1$ (the torque is $\propto I^2$).
:::

**3.** A generator has $P_k=1$ kW and $R_a=0.25\ \Omega$. Current at maximum efficiency?

:::answer
**Reference equation** (maximum efficiency of a generator: the variable copper loss equals the constant loss $P_k$):
$$I_a^2R_a=P_k\ \Rightarrow\ I_a=\sqrt{\frac{P_k}{R_a}}$$
1. $I_a=\sqrt{\dfrac{1000}{0.25}}=\sqrt{4000}=$ **63.2 A**.
:::

**4.** $Z=500$, $P=4$ (lap), $I_a=40$ A. Total armature ampere-turns per pole?

:::answer
**Reference equation** (total armature ampere-turns per pole, from the conductors under one pole):
$$AT_a=\frac{Z}{2P}\times\frac{I_a}{A}$$
**Why.** $\dfrac ZP$ conductors lie under each pole pitch, and two conductors make one turn, giving $\dfrac{Z}{2P}$ turns per pole. Each carries the conductor current $\dfrac{I_a}A$.

1. Lap winding: $A=P=4$, so $I_{cond}=\dfrac{40}{4}=10$ A.
2. Turns per pole $=\dfrac{500}{2\times4}=62.5$.
3. $AT_a=62.5\times10=$ **625 AT per pole**..
:::

## Key points

- $E_a=\dfrac{PZ\Phi N}{60A}$; $T=\dfrac{PZ\Phi I_a}{2\pi A}$; motor $E_a=V-I_aR_a$.
- Shunt: constant speed. Series: $N\propto1/I_a$, $T\propto I_a^2$. Never run unloaded.
- Speed up with weaker field; speed down with armature resistance or voltage.
- Armature reaction: $AT_d=\dfrac Z{2P}\dfrac{I_a}A\dfrac{2\theta_e}{180}$; remedies: interpoles, compensating windings.
- Maximum efficiency when variable loss = constant loss.
