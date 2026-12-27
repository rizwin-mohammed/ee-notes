# Synchronous machines: textbook detail

Winding factors, armature reaction, phasor diagrams, the power-angle equation (round and salient), synchronising power, V-curves and regulation, derived step by step. Companion to [Synchronous machines](em-synchronous.html).

## 1. Frequency and why the field is on the rotor

A machine with $P$ poles at $N$ rpm gives $\dfrac P2$ cycles per revolution and $\dfrac N{60}$ revolutions per second, so $f=\dfrac{PN}{120}$ Hz. The field winding is put on the rotor because it carries a small DC current: only two slip rings are needed, the insulation is for low voltage, and the rotor stays light. The armature (high voltage, large current) is fixed on the stator, where it is easy to insulate and cool. A **turbo-alternator** (steam, 3000/1500 rpm) is a cylindrical (non-salient) rotor: few poles, long and thin, smooth air gap. A **hydro-generator** is a salient-pole rotor: many poles, large diameter, short, low speed, with damper bars.

## 2. Winding factors

{{fig:sy_pitch|A short-pitched coil: the two coil-side EMFs are no longer in phase.}}

:::derive Pitch (coil-span) factor $K_c$
1. A full-pitch coil (span $180^\circ$ electrical): the two sides have EMFs $E$ each, in phase around the coil loop, so the coil EMF is $2E$.
2. A short-pitch coil falls short by $\gamma$ (electrical degrees): the side EMFs differ in phase by $\gamma$, and their phasor sum is $2E\cos\dfrac\gamma2$.
3. $K_c=\dfrac{\text{EMF of the short-pitch coil}}{\text{EMF of the full-pitch coil}}=\cos\dfrac\gamma2$. Equivalent: $K_c=\sin\dfrac{\text{coil span}}2$.
4. For the $n$th harmonic the angle is $n$ times larger: $K_{cn}=\cos\dfrac{n\gamma}2$. A short pitch of $\gamma=\dfrac{180^\circ}n$ eliminates the $n$th harmonic (for 5th, $36^\circ$).
:::

{{fig:sy_dist|The coil EMFs of one phase belt add as chords of a circle.}}

:::derive Distribution (breadth) factor $K_d$
1. The $m$ slots per pole per phase are spread over a belt. Adjacent coils are displaced by the slot angle $\gamma=\dfrac{180^\circ}{\text{slots per pole}}$ (electrical), so their EMFs ($E_c$ each) are phasors $\gamma$ apart.
2. These phasors are equal chords of a circle of radius $R$: each $E_c=2R\sin\dfrac\gamma2$.
3. The resultant of $m$ of them is the chord subtending $m\gamma$: $E_{res}=2R\sin\dfrac{m\gamma}2$.
4. The arithmetic sum is $mE_c=2mR\sin\dfrac\gamma2$.
5. $K_d=\dfrac{E_{res}}{mE_c}=\dfrac{\sin(m\gamma/2)}{m\sin(\gamma/2)}$. For the $n$th harmonic: $K_{dn}=\dfrac{\sin(nm\gamma/2)}{m\sin(n\gamma/2)}$.
:::

:::derive EMF per phase
1. Flux per pole $\Phi$, speed $N$: each conductor cuts $P\Phi$ per revolution, i.e. $P\Phi\dfrac N{60}$ per second, so the average EMF per conductor is $P\Phi\dfrac N{60}=2f\Phi$ (since $f=\dfrac{PN}{120}$).
2. A turn has two conductors: $4f\Phi$ average per turn. RMS = form factor $1.11\times$ average: $4.44f\Phi$ per turn.
3. With $T_{ph}$ turns per phase in series and the winding factors: $E_{ph}=4.44\,f\,\Phi\,T_{ph}\,K_cK_d$.
:::

**Example.** Coil span $150^\circ$: $\gamma=30^\circ$, $K_c=\cos15^\circ=0.966$. $m=3$ slots/pole/phase, slot angle $20^\circ$: $K_d=\dfrac{\sin30^\circ}{3\sin10^\circ}=0.960$. The winding factor is $0.966\times0.960=0.927$.

## 3. Armature reaction

The armature (stator) current produces its own MMF that rotates at synchronous speed and is stationary with respect to the field MMF. Its effect on the main flux depends on the angle $\psi$ between the armature current and the no-load EMF $E_f$.

| Load | Armature reaction (generator) | Effect |
|---|---|---|
| Unity pf | cross-magnetising | distorts the field; slight reduction in flux |
| Zero pf lagging | directly demagnetising | weakens the field: terminal voltage falls |
| Zero pf leading | directly magnetising | strengthens the field: voltage rises |
| 0.8 lagging | demagnetising + cross | net demagnetising |
| 0.8 leading | magnetising + cross | net magnetising |

For a motor the effects at lagging and leading are reversed (lagging current is magnetising for the motor).

## 4. Phasor diagrams and regulation (cylindrical rotor)

{{fig:sy_phasor|Generator phasor diagrams for lagging, unity and leading power factor (R_a neglected).}}

:::derive Excitation EMF and regulation
1. The synchronous reactance $X_s=X_{ar}+X_l$ combines the armature-reaction reactance (the flux the armature current sets up in the air gap) and the leakage reactance. Per phase: $\overline E_f=\overline V+\overline I_a(R_a+jX_s)$.
2. Take $V$ along the reference, $I_a=I_a(\cos\phi\mp j\sin\phi)$ (minus for lagging). Components: horizontal $V+I_aR_a\cos\phi\pm I_aX_s\sin\phi$ and vertical $I_aX_s\cos\phi\mp I_aR_a\sin\phi$.
3. Hence $|E_f|=\sqrt{(V\cos\phi+I_aR_a)^2+(V\sin\phi\pm I_aX_s)^2}$ with $+$ for lagging and $-$ for leading load, as a function of the load angle $\phi$ measured from $V$.
4. Load angle $\delta$ between $E_f$ and $V$: $\delta=\tan^{-1}\dfrac{V\sin\phi\pm I_aX_s}{V\cos\phi+I_aR_a}-\phi$.
5. Voltage regulation: $\%\text{VR}=\dfrac{E_f-V}{V}\times100$ (taking the rated terminal voltage $V$ at full load, $E_f$ is the no-load voltage when the excitation is not changed).
:::

**Example.** Per unit: $V=1$, $I_a=1$ at 0.8 lagging, $X_s=1.2$, $R_a=0$. $E_f=|1+j1.2(0.8-j0.6)|=|1.72+j0.96|=1.97$. VR $=97\,\%$; $\delta=\tan^{-1}\dfrac{0.96}{1.72}=29.2^\circ$. At 0.8 leading: $E_f=|0.28+j0.96|=1.00$: **zero regulation**; leading loads can give negative regulation (the Ferranti-type rise).

Regulation methods: EMF (synchronous impedance, pessimistic), MMF (Rothert, optimistic), ZPF (Potier, most accurate; separates $X_l$), ASA (a corrected EMF method). Order of the computed regulation: EMF $>$ ASA $>$ ZPF $>$ MMF. **Short-circuit ratio** $=\dfrac{I_f\text{ for rated }V\text{ (OC)}}{I_f\text{ for rated }I\text{ (SC)}}=\dfrac1{X_s(\text{pu, saturated})}$: a low SCR (high $X_s$) means a cheaper machine with poor regulation and poor stability; a high SCR means a larger air gap.

## 5. Power-angle equation

{{fig:sy_power|Power against load angle for a salient-pole machine, split into excitation and reluctance parts.}}

:::derive Round rotor: $P=\dfrac{VE_f}{X_s}\sin\delta$
1. Neglect $R_a$. The generator delivers $\overline I_a=\dfrac{\overline E_f-\overline V}{jX_s}$, with $\overline V=V\angle0$ and $\overline E_f=E_f\angle\delta$.
2. Complex power per phase $S=\overline V\,\overline I_a^{\,*}$. $\overline I_a^{\,*}=\dfrac{E_f\angle-\delta-V}{-jX_s}=\dfrac{j(E_f\angle-\delta-V)}{X_s}$.
3. $S=\dfrac{jV}{X_s}(E_f\cos\delta-jE_f\sin\delta-V)=\dfrac{V E_f\sin\delta}{X_s}+j\dfrac{V(E_f\cos\delta-V)}{X_s}$.
4. So $P=\dfrac{VE_f}{X_s}\sin\delta$ and $Q=\dfrac{V(E_f\cos\delta-V)}{X_s}$ per phase. Total power is $3\times$ these (with phase quantities) or use line quantities.
5. Maximum power at $\delta=90^\circ$: $P_{max}=\dfrac{VE_f}{X_s}$. For a motor $\delta$ is negative, the formulas apply with $\delta\to-\delta$ and $Q=\dfrac V{X_s}(V-E_f\cos\delta)$.
:::

:::derive Salient pole: two-reaction theory
1. In a salient machine the air gap is not uniform: the armature current is split into a **direct-axis** part $I_d$ (along the pole) and a **quadrature-axis** part $I_q$ (between poles), each with its own reactance $X_d$ (small gap) and $X_q<X_d$ (large gap): $X_q\approx0.6$–$0.7X_d$.
2. $\overline E_f=\overline V+jX_d\overline I_d+jX_q\overline I_q$ (neglecting $R_a$). $\overline I_d$ is perpendicular to $\overline E_f$ (it lags $E_f$ by $90^\circ$ for a lagging, demagnetising current) and $\overline I_q$ is in phase with $\overline E_f$. Resolving along and across $E_f$: $V\sin\delta=X_qI_q$ and $E_f-V\cos\delta=X_dI_d$.
3. Power per phase $P=VI_q\cos\delta+VI_d\sin\delta$ (the components of $I$ in phase with $V$).
4. Substitute $I_q=\dfrac{V\sin\delta}{X_q}$ and $I_d=\dfrac{E_f-V\cos\delta}{X_d}$: $P=\dfrac{V^2\sin\delta\cos\delta}{X_q}+\dfrac{V(E_f-V\cos\delta)\sin\delta}{X_d}$.
5. Collect: $P=\dfrac{VE_f}{X_d}\sin\delta+V^2\sin\delta\cos\delta\left(\dfrac1{X_q}-\dfrac1{X_d}\right)$, i.e. $P=\dfrac{VE_f}{X_d}\sin\delta+\dfrac{V^2}2\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\sin2\delta$.
6. The second term is the **reluctance power**; it exists even with $E_f=0$ (a reluctance motor). $P_{max}$ occurs at $\delta<90^\circ$.
:::

**Example.** $X_d=1$, $X_q=0.6$, $V=1$, $I_a=1$ at 0.8 lagging (generator): $\overline E_q=\overline V+jX_q\overline I=1.36+j0.48$ (magnitude 1.442) gives $\delta=19.4^\circ$, $I_d=0.832$, $E_f=|E_q|+(X_d-X_q)I_d=1.442+0.333=1.775$.

## 6. Synchronising power and stability

:::derive Synchronising power and stability
1. A small change $\Delta\delta$ in load angle changes the power by $\Delta P=\dfrac{dP}{d\delta}\Delta\delta=P_{sy}$, the **synchronising power**.
2. Round rotor: $\dfrac{dP}{d\delta}=\dfrac{VE_f}{X_s}\cos\delta$ (per phase, $\times3$ for the machine). Salient: $\dfrac{VE_f}{X_d}\cos\delta+V^2\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\cos2\delta$.
3. Stable if $\dfrac{dP}{d\delta}>0$: as the rotor is pulled ahead the machine takes more load back from it; it is zero at the stability limit. Operation is stable only on the rising part of the $P$–$\delta$ curve.
4. For a pole pair count $P$ the mechanical angle is $\delta_{mech}=\dfrac{2}{P}\delta_{elec}$; synchronising torque $\tau_{sy}=\dfrac{P_{sy}}{\omega_{sm}}$.
5. A large $P_{sy}$ (high excitation, small $X_s$, a strong grid) gives a stiff coupling. The rotor swings about its operating angle when disturbed (**hunting**); the **damper bars** damp this.
:::

## 7. Synchronous motor

A synchronous motor is not self-starting: the stator field rotates at $N_s$ and the rotor is at rest. Starting: (i) **damper winding** (induction-motor action, field winding shorted through a resistor), (ii) a pony motor, (iii) variable-frequency supply.

{{fig:sy_vcurve|V-curves: armature current against field current for several loads.}}

:::why Why V-curves?
At fixed load (constant power $P=VI_a\cos\phi$ per phase, $V$ constant) the in-phase component of the current is fixed. Increasing $I_f$ raises $E_f$ and changes the reactive component. $I_a$ is minimum when the current is purely in-phase (unity pf). Under-excited: lagging current (the motor behaves as an inductor); over-excited: leading current (a capacitor). An over-excited synchronous motor on no load is a **synchronous condenser**, used for power-factor correction and voltage control (see [load flow](ps-load-flow.html)). The inverted-V curve plots pf against $I_f$.
:::

## 8. Slip test and reactances

With the rotor driven slowly (slip about 1 %) with the field open and low voltage on the stator, the armature MMF sweeps over the rotor. When it is aligned with the direct axis the flux is greatest and the current least: $X_d=\dfrac{V_{max}}{I_{min}}$. When it is in the quadrature axis: $X_q=\dfrac{V_{min}}{I_{max}}$. The regulation order for the same ratings: round-rotor machines give a larger regulation than salient-pole machines.

## Practice

**1.** A 4-pole alternator runs at 1500 rpm. Frequency?

:::answer
**Reference equation:**
$$f=\frac{P\,N}{120}$$
1. $f=\dfrac{4\times1500}{120}=$ **50 Hz**.
:::

**2.** What short pitch eliminates the 3rd harmonic?

:::answer
**Reference equations** (pitch factor for the $n$th harmonic, chording angle $\gamma$ = by how much the coil span falls short of $180^\circ$):
$$K_{cn}=\cos\frac{n\gamma}2$$
1. For $n=3$ to vanish: $\cos\dfrac{3\gamma}2=0\Rightarrow\dfrac{3\gamma}2=90^\circ$.
2. $\gamma=$ **60°**, so the coil span is $180-60=$ **120°** (two-thirds pitch).
3. Check: $K_{c3}=\cos90^\circ=0$ ✓; the fundamental is reduced only to $K_{c1}=\cos30^\circ=0.866$.
:::

**3.** $V=1$, $E_f=1.5$, $X_s=1.2$ (per unit). Find $P_{max}$ and $P$ at $30^\circ$.

:::answer
**Reference equation** (cylindrical rotor, resistance neglected, per unit):
$$P=\frac{V E_f}{X_s}\sin\delta$$
1. $P_{max}=\dfrac{1\times1.5}{1.2}=$ **1.25 pu** (at $\delta=90^\circ$).
2. $P(30^\circ)=1.25\sin30^\circ=1.25\times0.5=$ **0.625 pu**.
:::

**4.** Slip test gives $V_{max}=105$ V, $V_{min}=100$ V, $I_{min}=10$ A, $I_{max}=14$ A.

:::answer
**Reference equations** (slip test: the field is open and the rotor is driven slowly; the armature terminal voltage and current vary between the limits as the rotor passes the $d$ and $q$ axes):
$$X_d=\frac{V_{max}}{I_{min}},\qquad X_q=\frac{V_{min}}{I_{max}}$$
**Why.** The current is lowest when the armature mmf lines up with the direct axis (the larger reactance), and highest when it lines up with the quadrature axis.

1. $X_d=\dfrac{105}{10}=$ **10.5 Ω**.
2. $X_q=\dfrac{100}{14}=$ **7.14 Ω** (per phase, using phase voltage and line current).
:::

## Key points

- $K_c=\cos\dfrac\gamma2$, $K_d=\dfrac{\sin(m\gamma/2)}{m\sin(\gamma/2)}$; $E=4.44f\Phi T_{ph}K_cK_d$.
- $E_f=V+I_a(R_a+jX_s)$; leading loads give low or zero regulation.
- Round: $P=\dfrac{VE_f}{X_s}\sin\delta$. Salient: add $\dfrac{V^2}2\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\sin2\delta$.
- $P_{sy}=\dfrac{dP}{d\delta}>0$ for stability.
- V-curve: minimum current at unity pf; over-excited motor leads.
