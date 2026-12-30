# Synchronous machines

One chapter: the idea, frequency and construction, winding factors and harmonics, armature reaction, phasor diagrams and regulation, power-angle equation, synchronising power and parallel operation, the synchronous motor, slip test and reactances, transients, then key points and worked questions.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $E_f$, $V$ | excitation EMF, terminal phase voltage |
| $X_s$; $X_d,X_q$ | synchronous reactance; direct and quadrature axis values |
| $\delta$ | load (power) angle between $E_f$ and $V$ |
| $\phi$ | power-factor angle |
| $k_p,k_d$ (also $K_c,K_d$) | pitch and distribution factors |

Generator convention: $E_f=V+I_a(R_a+jX_s)$. Motor: $V=E_f+I_a(R_a+jX_s)$. Per phase.

## The idea first

A DC-excited rotor drags a field round at exactly the speed of the stator field. The two fields lock like magnets joined by a spring; the stretch of the spring is the load angle, and it grows with load until the lock breaks.

## 1. Frequency, speed and construction

A machine with $P$ poles at $N$ rpm gives $\dfrac P2$ cycles per revolution and $\dfrac N{60}$ revolutions per second, so $f=\dfrac{PN}{120}$ Hz. The field winding is put on the rotor because it carries a small DC current: only two slip rings are needed, the insulation is for low voltage, and the rotor stays light. The armature (high voltage, large current) is fixed on the stator, where it is easy to insulate and cool. A **turbo-alternator** (steam, 3000/1500 rpm) is a cylindrical (non-salient) rotor: few poles, long and thin, smooth air gap. A **hydro-generator** is a salient-pole rotor: many poles, large diameter, short, low speed, with damper bars.

$$N_s=\frac{120f}{P}$$

The working field is the same whichever member carries the armature. With the field on the stator and armature on the rotor, the air-gap field is stationary in space and rotates at $-N_s$ as seen from the rotor. Large machines put the armature on the stator: easier insulation and cooling, no slip rings for load current.

## 2. Winding factors and harmonics

The air-gap flux is never a perfect sine. Its $n$th space harmonic has $n$ times as many poles, so **every electrical angle is $n$ times larger** for it. An angle that hardly disturbs the fundamental can be a large angle, even a full reversal, for a harmonic. That single idea explains pitch, distribution and skew.

Harmonics are unwanted because they distort the voltage, add copper and iron loss, produce torque ripple and noise, and interfere with communication lines.

### Short pitching (chording)

{{fig:sy_pitch|A short-pitched coil: the two coil-side EMFs are no longer in phase.}}

:::derive Pitch (coil-span) factor $K_c$
1. A full-pitch coil (span $180^\circ$ electrical): the two sides have EMFs $E$ each, in phase around the coil loop, so the coil EMF is $2E$.
2. A short-pitch coil falls short by $\gamma$ (electrical degrees): the side EMFs differ in phase by $\gamma$, and their phasor sum is $2E\cos\dfrac\gamma2$.
3. $K_c=\dfrac{\text{EMF of the short-pitch coil}}{\text{EMF of the full-pitch coil}}=\cos\dfrac\gamma2$. Equivalent: $K_c=\sin\dfrac{\text{coil span}}2$.
4. For the $n$th harmonic the angle is $n$ times larger: $K_{cn}=\cos\dfrac{n\gamma}2$. A short pitch of $\gamma=\dfrac{180^\circ}n$ eliminates the $n$th harmonic (for 5th, $36^\circ$).
5. For the $n$th harmonic the EMF vanishes when $n\gamma=180^\circ$: $\gamma=60^\circ$ kills the 3rd, $36^\circ$ the 5th, $25.7^\circ$ the 7th. To remove harmonic $n$, coil span $=180^\circ(1-1/n)$: 4/5 pitch for the 5th, 6/7 for the 7th.
6. Short pitching also shortens the end connections and saves copper. The price is a slightly lower fundamental.
:::

### Distribution

Coils of one phase sit in neighbouring slots, so their EMFs are not in phase: $\gamma$ apart for the fundamental and $n\gamma$ apart for harmonic $n$. The fundamental phasors are still almost in line, while the harmonic phasors fan out and largely cancel.

{{fig:sy_dist|The coil EMFs of one phase belt add as chords of a circle.}}

:::derive Distribution (breadth) factor $K_d$
1. The $m$ slots per pole per phase are spread over a belt. Adjacent coils are displaced by the slot angle $\gamma=\dfrac{180^\circ}{\text{slots per pole}}$ (electrical), so their EMFs ($E_c$ each) are phasors $\gamma$ apart.
2. These phasors are equal chords of a circle of radius $R$: each $E_c=2R\sin\dfrac\gamma2$.
3. The resultant of $m$ of them is the chord subtending $m\gamma$: $E_{res}=2R\sin\dfrac{m\gamma}2$.
4. The arithmetic sum is $mE_c=2mR\sin\dfrac\gamma2$.
5. $K_d=\dfrac{E_{res}}{mE_c}=\dfrac{\sin(m\gamma/2)}{m\sin(\gamma/2)}$. For the $n$th harmonic: $K_{dn}=\dfrac{\sin(nm\gamma/2)}{m\sin(n\gamma/2)}$.
:::

:::result
$$k_{dn}=\frac{\sin(nm\gamma/2)}{m\sin(n\gamma/2)}\approx\frac{\sin(n\psi/2)}{n\psi/2\ (\text{rad})},\qquad\psi=m\gamma$$
:::

| Spread ψ | Fundamental $k_d$ (uniform) |
|---|---|
| single phase, 180° | 0.637 |
| two phase, 90° | 0.900 |
| three phase narrow, 60° | 0.955 |
| three phase wide, 120° | 0.827 (and $k_{d3}=0$) |

Re-connecting from 120° to 60° spread raises the kVA by $0.955/0.827=1.15$.

### Both together: 2 slots per pole per phase, 5/6 pitch

| Harmonic | $k_d$ | $k_p$ | $k_w=k_dk_p$ (size) |
|---|---|---|---|
| 1 | 0.966 | 0.966 | 0.933 |
| 5 | 0.259 | 0.259 | 0.067 |
| 7 | −0.259 | −0.259 | 0.067 |
| 11 | −0.966 | −0.966 | 0.933 |
| 13 | −0.966 | −0.966 | 0.933 |

The fundamental loses under 7%, the 5th and 7th almost disappear, but **11 and 13 are not reduced at all**.

### EMF per phase

:::derive EMF per phase
1. Flux per pole $\Phi$, speed $N$: each conductor cuts $P\Phi$ per revolution, i.e. $P\Phi\dfrac N{60}$ per second, so the average EMF per conductor is $P\Phi\dfrac N{60}=2f\Phi$ (since $f=\dfrac{PN}{120}$).
2. A turn has two conductors: $4f\Phi$ average per turn. RMS = form factor $1.11\times$ average: $4.44f\Phi$ per turn.
3. With $T_{ph}$ turns per phase in series and the winding factors: $E_{ph}=4.44\,f\,\Phi\,T_{ph}\,K_cK_d$.
:::

:::result
$$E_{ph}=4.44\,k_w\,f\,\phi\,T_{ph},\qquad k_w=k_pk_d$$
$$k_p=\cos\frac{\gamma}{2},\qquad k_d=\frac{\sin(m\gamma/2)}{m\sin(\gamma/2)}$$
:::

The $n$th harmonic EMF is $4.44\,(nf)\,\phi_nT\,k_{pn}k_{dn}$. Even harmonics are absent when the positive and negative half-poles are identical. Triplens are co-phasal: absent from the line voltage of a star connection, circulating inside a delta.

:::answer

**Reference equations:**

- Pitch factor $K_c=\cos\dfrac\gamma2$ with $\gamma=180^\circ-$ coil span (electrical degrees), the short-pitch angle.
- Distribution factor $K_d=\dfrac{\sin(m\alpha/2)}{m\sin(\alpha/2)}$, with $m$ slots per pole per phase and slot angle $\alpha=\dfrac{180^\circ}{\text{slots per pole}}$.
- Winding factor $K_w=K_cK_d$ (the EMF is reduced by this factor compared with a full-pitch concentrated winding).
- **Why:** $K_c$ is the vector sum of two coil-side EMFs displaced by $\gamma$ divided by their arithmetic sum, $K_d$ the same for $m$ coils displaced by $\alpha$.

Data: coil span $150^\circ$, $m=3$, $\alpha=20^\circ$ (so 9 slots per pole).

1. $\gamma=180^\circ-150^\circ=30^\circ$, so $K_c=\cos15^\circ=\mathbf{0.966}$.
2. $K_d=\dfrac{\sin(3\times20^\circ/2)}{3\sin(20^\circ/2)}=\dfrac{\sin30^\circ}{3\sin10^\circ}=\dfrac{0.5}{3\times0.17365}=\mathbf{0.960}$.
3. $K_w=0.966\times0.960=\mathbf{0.927}$.
4. Check: $K_w<1$ always; here the EMF is $92.7\%$ of the ideal full-pitch concentrated winding ✓.
:::

### Slot harmonics and fractional-slot windings

Here $\beta=180^\circ/S'$ is the slot angle (written $\gamma$ above) and $S'$ the number of slots per pole.

:::derive Why slot harmonics survive pitch and distribution
1. $S'$ slots per pole: $\beta=180^\circ/S'$
2. Take $n=2S'k\pm1$
3. Then $n\beta=360^\circ k\pm\beta$
4. Whole turns change nothing
5. So $k_d$, $k_p$ equal the fundamental's (in size)
:::

For three phases with $q$ slots per pole per phase, the first pair is $6q\pm1$ (11 and 13 for $q=2$). They come from the slot openings, which the winding arrangement cannot hide.

A **fractional-slot winding** makes $q$ a fraction, such as $2\tfrac12$. The reason it works:

- The slots sit at a **different position under successive poles**, so the slot ripple picked up by coils under one pole is out of step with that under the next, and the sum largely cancels.
- The first slot-harmonic orders $6q\pm1$ are no longer the odd whole numbers that a symmetrical waveform can contain.
- A winding with $q=b/c$ (lowest terms) has the fundamental distribution effect of $b$ slots per phase belt, so it behaves as if better distributed, using fewer slots.

The cost: its MMF can contain **sub-harmonics**, causing extra loss, noise and vibration, and not every slot and pole combination gives balanced phases.

### Other measures

- **Skewing** by angle $\sigma$: $k_{sk}=\dfrac{\sin(n\sigma/2)}{n\sigma/2}$. A skew of one slot pitch suppresses slot harmonics.
- **Pole shaping** (chamfered tips, non-uniform gap) makes the flux wave itself more sinusoidal.
- **Damper windings and a larger air gap** reduce flux ripple.
- **Star connection** removes triplen harmonics from line voltage.

- Reducing slot harmonics: skewing (about one slot pitch), fractional-slot winding, semi-closed or closed slots, more slots per pole (raises the order, lowers the amplitude), damper bars at a different pitch. Skew factor is exactly zero when $n\sigma=360^\circ$.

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

## 4. Phasor diagrams and regulation

{{fig:sy_phasor|Generator phasor diagrams for lagging, unity and leading power factor (R_a neglected).}}

:::derive Excitation EMF and regulation
1. The synchronous reactance $X_s=X_{ar}+X_l$ combines the armature-reaction reactance (the flux the armature current sets up in the air gap) and the leakage reactance. Per phase: $\overline E_f=\overline V+\overline I_a(R_a+jX_s)$.
2. Take $V$ along the reference, $I_a=I_a(\cos\phi\mp j\sin\phi)$ (minus for lagging). Components: horizontal $V+I_aR_a\cos\phi\pm I_aX_s\sin\phi$ and vertical $I_aX_s\cos\phi\mp I_aR_a\sin\phi$.
3. Hence $|E_f|=\sqrt{(V\cos\phi+I_aR_a)^2+(V\sin\phi\pm I_aX_s)^2}$ with $+$ for lagging and $-$ for leading load, as a function of the load angle $\phi$ measured from $V$.
4. Load angle $\delta$ between $E_f$ and $V$: $\delta=\tan^{-1}\dfrac{V\sin\phi\pm I_aX_s}{V\cos\phi+I_aR_a}-\phi$.
5. Voltage regulation: $\%\text{VR}=\dfrac{E_f-V}{V}\times100$ (taking the rated terminal voltage $V$ at full load, $E_f$ is the no-load voltage when the excitation is not changed).
6. Motor: the current flows into the machine, so $\overline V=\overline E_f+\overline I_a(R_a+jX_s)$, i.e. $\overline E_f=\overline V-\overline I_a(R_a+jX_s)$ and $\delta$ is negative.
:::

:::answer

**Reference equations** (cylindrical-rotor alternator, per unit):

- $\overline E_f=\overline V+(R_a+jX_s)\overline I_a$
- Voltage regulation $VR=\dfrac{E_f-V}{V}$ (the rise in terminal voltage when the load is thrown off with excitation unchanged)
- Load angle $\delta=\arg\overline E_f$.
- For a lagging load $\overline I_a=I(\cos\phi-j\sin\phi)$, for a leading load $\overline I_a=I(\cos\phi+j\sin\phi)$.

Data: $V=1$, $I_a=1$ at $0.8$ lagging, $X_s=1.2$, $R_a=0$.

1. $\overline I_a=0.8-j0.6$; $jX_s\overline I_a=j1.2(0.8-j0.6)=j0.96+0.72$.
2. $\overline E_f=1+0.72+j0.96=1.72+j0.96$; $|E_f|=\sqrt{2.958+0.922}=\mathbf{1.97}$.
3. $VR=\dfrac{1.97-1}{1}=\mathbf{97\,\%}$; $\delta=\tan^{-1}\dfrac{0.96}{1.72}=\mathbf{29.2^\circ}$.
4. At $0.8$ **leading**: $\overline I_a=0.8+j0.6$, $jX_s\overline I_a=j0.96-0.72$, $\overline E_f=0.28+j0.96$, $|E_f|=\sqrt{0.0784+0.9216}=\mathbf{1.00}$: **zero regulation**.
5. Leading loads can give negative regulation (the Ferranti-type rise): for a leading pf below $0.8$, $E_f<V$.
:::

### Regulation methods compared

| Method | Data | Treats armature reaction as | Regulation found |
|---|---|---|---|
| EMF (synchronous impedance) | OCC, SCC | a reactance drop | pessimistic (too high) |
| MMF (ampere-turn) | OCC, SCC | a field MMF | optimistic (too low) |
| ZPF (Potier) | OCC, SCC, zero-pf curve | separates leakage reactance and reaction MMF | most accurate for cylindrical rotors |
| two-reaction | $X_d,X_q$ | resolved into d and q | needed for salient poles |

EMF is pessimistic, MMF (Rothert) optimistic, ZPF (Potier) separates $X_l$ and is the most accurate for cylindrical rotors, ASA is a corrected EMF method. Order of the computed regulation: EMF $>$ ASA $>$ ZPF $>$ MMF.

### Short-circuit ratio

$$\text{SCR}=\frac{I_f\text{ for rated }V\text{ (OC)}}{I_f\text{ for rated }I\text{ (SC)}}=\frac1{X_s(\text{pu, saturated})}$$

A high SCR means a longer air gap, smaller $X_s$, better stability and regulation, a larger and costlier machine and a **higher fault current**; a low SCR is cheaper but gives poor regulation and stability. Turbo-alternators: about 0.5–0.7; hydro: about 1–1.5.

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
7. The reluctance term $\dfrac{V^2}2\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\sin2\delta$ peaks at $\delta=45^\circ$ by itself; added to the excitation term it makes the total peak below $90^\circ$.
8. Finding $\delta$ from the loading: $\tan\psi=\dfrac{V\sin\phi+I_aX_q}{V\cos\phi+I_aR_a}$ and $\delta=\psi-\phi$ (lagging generator): $\psi$ is the angle of $\overline E_q=\overline V+(R_a+jX_q)\overline I_a$.
:::

:::answer

**Reference equations** (salient-pole generator, per unit):

- $\overline E_q=\overline V+jX_q\overline I_a$ gives the quadrature axis and the angle $\delta$ (the phase of $E_q$)
- $I_d=I_a\sin(\delta+\phi)$
- $E_f=|E_q|+(X_d-X_q)I_d$.
- Symbols: $X_d$, $X_q$ direct- and quadrature-axis reactances, $\phi$ the pf angle (lagging), $E_f$ the excitation EMF.
- **Why:** only the direct-axis current component produces the extra reaction voltage $(X_d-X_q)I_d$ along $E_q$.

Data: $X_d=1$, $X_q=0.6$, $V=1$, $I_a=1$ at 0.8 lagging ($\overline I_a=0.8-j0.6$).

1. $\overline E_q=1+j0.6(0.8-j0.6)=1+0.36+j0.48=\mathbf{1.36+j0.48}$; $|E_q|=\sqrt{1.8496+0.2304}=\mathbf{1.442}$.
2. $\delta=\tan^{-1}\dfrac{0.48}{1.36}=\mathbf{19.4^\circ}$.
3. $\delta+\phi=19.4^\circ+36.87^\circ=56.3^\circ$, so $I_d=\sin56.3^\circ=\mathbf{0.832}$.
4. $E_f=1.442+(1-0.6)(0.832)=1.442+0.333=\mathbf{1.775}$ pu.
5. Check: a round-rotor machine with $X_s=X_d=1$ would need $|1+j1(0.8-j0.6)|=|1.6+j0.8|=1.79$, close to $1.775$: the two models give the same order of excitation, the salient-pole value being slightly lower because $X_q<X_d$ ✓.
:::

## 6. Synchronising power, hunting and parallel operation

:::derive Synchronising power and stability
1. A small change $\Delta\delta$ in load angle changes the power by $\Delta P=\dfrac{dP}{d\delta}\Delta\delta=P_{sy}$, the **synchronising power**.
2. Round rotor: $\dfrac{dP}{d\delta}=\dfrac{VE_f}{X_s}\cos\delta$ (per phase, $\times3$ for the machine). Salient: $\dfrac{VE_f}{X_d}\cos\delta+V^2\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\cos2\delta$.
3. Stable if $\dfrac{dP}{d\delta}>0$: as the rotor is pulled ahead the machine takes more load back from it; it is zero at the stability limit. Operation is stable only on the rising part of the $P$–$\delta$ curve.
4. For a pole pair count $P$ the mechanical angle is $\delta_{mech}=\dfrac{2}{P}\delta_{elec}$; synchronising torque $\tau_{sy}=\dfrac{P_{sy}}{\omega_{sm}}$.
5. A large $P_{sy}$ (high excitation, small $X_s$, a strong grid) gives a stiff coupling. The rotor swings about its operating angle when disturbed (**hunting**); the **damper bars** damp this.
:::

Synchronising power per phase $P_{sy}=\dfrac{E_fV}{X_s}\cos\delta$ per electrical radian. Natural hunting frequency $f_n=\dfrac1{2\pi}\sqrt{\dfrac{K_s}{J_m}}$ with $K_s$ the synchronising torque per mechanical radian and $J_m$ the inertia.

### Parallel operation

Match voltage, frequency, phase sequence and phase at closing (dark lamp or synchroscope). On an infinite bus: **excitation controls Q**; **prime-mover input controls P**.

Conditions: same phase sequence, voltage, frequency and phase. Damper bars give induction torque that damps oscillation about $\delta$, start a synchronous motor, and reduce negative-sequence heating.

| On an infinite bus | Changes |
|---|---|
| more excitation | reactive power output (and current), $\delta$ falls; $P$ same |
| more prime-mover power | $P$ and $\delta$ rise |
| $E_f$ up 10% | $P_{max}$ up 10% |
| speed (hence $f$) on a stand-alone machine | $E_f\propto f\phi$ |

## 7. Synchronous motor

A synchronous motor is not self-starting: the stator field rotates at $N_s$ and the rotor is at rest. Starting: (i) **damper winding** (induction-motor action, field winding shorted through a resistor), (ii) a pony motor, (iii) variable-frequency supply.

{{fig:sy_vcurve|V-curves: armature current against field current for several loads.}}

:::why Why V-curves?

- At fixed load (constant power $P=VI_a\cos\phi$ per phase, $V$ constant) the in-phase component of the current is fixed.
- Increasing $I_f$ raises $E_f$ and changes the reactive component.
- $I_a$ is minimum when the current is purely in-phase (unity pf).
- Under-excited: lagging current (the motor behaves as an inductor); over-excited: leading current (a capacitor).
- An over-excited synchronous motor on no load is a **synchronous condenser**, used for power-factor correction and voltage control (see [load flow](ps-load-flow.html)).
- The inverted-V curve plots pf against $I_f$.
:::

Armature current against field current is a V; its minimum is unity pf (**normal excitation**). Over-excited, the motor must draw a leading current whose armature reaction demagnetises, keeping the air-gap flux matched to the applied voltage.

Over-excited: leading pf, supplies vars; under-excited: lagging pf, absorbs vars. Large, low-speed drives (roughly above 300 kW) often favour synchronous motors over induction motors: better pf and efficiency.

## 8. Slip test and reactances

With the rotor driven slowly (slip about 1 %) with the field open and low voltage on the stator, the armature MMF sweeps over the rotor. When it is aligned with the direct axis the flux is greatest and the current least: $X_d=\dfrac{V_{max}}{I_{min}}$. When it is in the quadrature axis: $X_q=\dfrac{V_{min}}{I_{max}}$. The regulation order for the same ratings: round-rotor machines give a larger regulation than salient-pole machines.

The slip test is done with the rotor driven near synchronous speed, field open, and a reduced balanced voltage on the stator.

- In a cylindrical-rotor machine the negative-sequence reactance is about equal to the subtransient reactance (more generally $X_2\approx(X_d''+X_q'')/2$).
- Zero-sequence reactance depends strongly on the **coil pitch**.

## 9. Rotating field and speed voltage

A coil of $N$ turns with flux linkage $N\Phi(t)\cos\omega t$ has

$$e=-N\frac{d\Phi}{dt}\cos\omega t+\omega N\Phi\sin\omega t$$

The first term is the **transformer EMF** (flux changing), the second the **speed (rotational) EMF** (motion). The speed EMF phasor lags the flux that produces it by 90°.

## 10. Sudden three-phase short circuit

Each phase current is a decaying AC part plus a DC offset that depends on the flux linkage at the instant of the fault (different in each phase).

$$i_{ac}(t)=E\left[\frac1{X_d}+\left(\frac1{X_d'}-\frac1{X_d}\right)e^{-t/T_d'}+\left(\frac1{X_d''}-\frac1{X_d'}\right)e^{-t/T_d''}\right]$$

- $X_d''$: armature leakage with field **and** damper currents opposing the flux change.
- $X_d'$: damper current has died, field still opposes.
- $X_d$: steady state, full armature reaction. $X_d''<X_d'<X_d$.
- $T_{do}'=L_f/R_f$ (armature open); $T_d'\approx T_{do}'X_d'/X_d$.

On steady short circuit armature reaction is almost fully demagnetising, so the resultant flux and hence **core loss are small**.

## Key points

- $N_s=120f/P$. Salient pole: low speed, hydro, many poles, large diameter. Cylindrical: 2 or 4 poles, turbo, long rotor.
- $K_c=\cos\dfrac\gamma2$, $K_d=\dfrac{\sin(m\gamma/2)}{m\sin(\gamma/2)}$; $E=4.44f\Phi T_{ph}K_cK_d$. Chording removes harmonic $n$ at span $180^\circ(1\mp1/n)$.
- Slot harmonic orders $=2S'\pm1=6q\pm1$. Pitch and distribution cannot reduce them (winding factor equals the fundamental's); skewing, fractional-slot winding, closed slots and more slots per pole do.
- Armature reaction, generator: UPF cross-magnetising; zero pf lagging demagnetising; zero pf leading magnetising. Motor: lag and lead swap.
- $E_f=V+I_a(R_a+jX_s)$ generator, $V=E_f+I_a(R_a+jX_s)$ motor. Leading loads give low or zero regulation.
- Regulation estimates: EMF highest (pessimistic), MMF lowest (optimistic), Potier closest.
- SCR $\approx1/X_s$ (saturated, pu): high SCR is more stable and has better regulation but is larger, costlier, with higher fault current.
- Round: $P=\dfrac{VE_f}{X_s}\sin\delta$. Salient: add $\dfrac{V^2}2\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\sin2\delta$; maximum at $\delta<90^\circ$.
- $P_{sy}=dP/d\delta>0$ for stability; hunting is damped by damper bars.
- Slip test: $X_d=V_{max}/I_{min}$, $X_q=V_{min}/I_{max}$.
- Parallel: same voltage, frequency, phase sequence and phase. On an infinite bus excitation changes Q and prime-mover input changes P.
- Motor: not self-starting; V-curve minimum current at unity pf; over-excited draws leading current.
- Subtransient $X_d''<X_d'<X_d$; on steady short circuit the flux and core loss are small.

## Practice numericals

**1.** $X_s=0.8$ pu, $R_a=0$, rated current at 0.8 lag. Find regulation.

:::answer
**Reference equations** (cylindrical-rotor alternator, per phase, $R_a=0$):
$$\vec E=\vec V+jX_s\vec I,\qquad\text{VR}=\frac{E-V}{V}\times100\%$$
Taking $\vec V=1\angle0$ as reference and $\vec I=1\angle-\phi$ (lagging), $\vec E=V+jX_sI(\cos\phi-j\sin\phi)=(V+X_sI\sin\phi)+jX_sI\cos\phi$.

1. $\cos\phi=0.8$, $\sin\phi=0.6$, $I=1$.
2. Real part of $E$: $V+X_sI\sin\phi=1+0.8\times0.6=1.48$. Imaginary part: $X_sI\cos\phi=0.8\times0.8=0.64$. (The same result in another form: $E=\sqrt{(V\cos\phi+IR_a)^2+(V\sin\phi+IX_s)^2}$ with $V=1$ and $R_a=0$.)
3. $E=\sqrt{1.48^2+0.64^2}=\sqrt{2.19+0.41}=\sqrt{2.60}=1.612$ pu. Check with the other form: $\sqrt{0.8^2+(0.6+0.8)^2}=\sqrt{0.64+1.96}=1.612$ ✓ (a different split of the same triangle, with $V$ taken along the real axis).
4. $\text{VR}=\dfrac{1.612-1}{1}=$ **61.2 %**.
:::

**2.** Find $k_d$ for 3 slots per pole per phase, $\beta=20^\circ$, and $k_p$ for coil span 160°.

:::answer
**Reference equations:**
$$k_d=\frac{\sin(m\beta/2)}{m\sin(\beta/2)},\qquad k_p=\cos\frac{\alpha}{2}$$

- $m$ slots per pole per phase, $\beta$ slot angle (electrical), $\alpha$ the angle by which the coil span falls short of $180^\circ$ (the short-pitch angle).
- **Why:** $k_d$ is the ratio of the phasor sum of the $m$ coil emfs to their arithmetic sum; $k_p$ is the cosine of half the angle by which the two coil sides' emfs are out of phase.

1. $k_d=\dfrac{\sin(3\times20^\circ/2)}{3\sin(20^\circ/2)}=\dfrac{\sin30^\circ}{3\sin10^\circ}=\dfrac{0.5}{3\times0.1736}=$ **0.960**.
2. Short-pitch angle $\alpha=180^\circ-160^\circ=20^\circ$. $k_p=\cos10^\circ=$ **0.985**.
3. Winding factor $k_w=k_pk_d=0.946$.
:::

**3.** $E=1.5$, $V=1$, $X_s=1$ pu, $P=0.75$ pu. Find δ and Q.

:::answer
**Reference equations** (round rotor, $R_a=0$, over a reactance $X_s$ to an infinite bus):
$$P=\frac{EV}{X_s}\sin\delta,\qquad Q=\frac{EV\cos\delta-V^2}{X_s}\ (\text{delivered by the machine})$$
1. $\sin\delta=\dfrac{PX_s}{EV}=\dfrac{0.75\times1}{1.5\times1}=0.5$, so $\delta=$ **30°**.
2. $Q=\dfrac{1.5\times1\times\cos30^\circ-1}{1}=1.5\times0.866-1=$ **0.30 pu** delivered (over-excited, so it supplies lagging vars).
:::

**4.** A 4-pole alternator runs at 1500 rpm. Frequency?

:::answer
**Reference equation:**
$$f=\frac{P\,N}{120}$$
1. $f=\dfrac{4\times1500}{120}=$ **50 Hz**.
:::

**5.** What short pitch eliminates the 3rd harmonic?

:::answer
**Reference equations** (pitch factor for the $n$th harmonic, chording angle $\gamma$ = by how much the coil span falls short of $180^\circ$):
$$K_{cn}=\cos\frac{n\gamma}2$$
1. For $n=3$ to vanish: $\cos\dfrac{3\gamma}2=0\Rightarrow\dfrac{3\gamma}2=90^\circ$.
2. $\gamma=$ **60°**, so the coil span is $180-60=$ **120°** (two-thirds pitch).
3. Check: $K_{c3}=\cos90^\circ=0$ ✓; the fundamental is reduced only to $K_{c1}=\cos30^\circ=0.866$.
:::

**6.** $V=1$, $E_f=1.5$, $X_s=1.2$ (per unit). Find $P_{max}$ and $P$ at $30^\circ$.

:::answer
**Reference equation** (cylindrical rotor, resistance neglected, per unit):
$$P=\frac{V E_f}{X_s}\sin\delta$$
1. $P_{max}=\dfrac{1\times1.5}{1.2}=$ **1.25 pu** (at $\delta=90^\circ$).
2. $P(30^\circ)=1.25\sin30^\circ=1.25\times0.5=$ **0.625 pu**.
:::

**7.** Slip test gives $V_{max}=105$ V, $V_{min}=100$ V, $I_{min}=10$ A, $I_{max}=14$ A.

:::answer
**Reference equations** (slip test: the field is open and the rotor is driven slowly; the armature terminal voltage and current vary between the limits as the rotor passes the $d$ and $q$ axes):
$$X_d=\frac{V_{max}}{I_{min}},\qquad X_q=\frac{V_{min}}{I_{max}}$$
**Why.** The current is lowest when the armature mmf lines up with the direct axis (the larger reactance), and highest when it lines up with the quadrature axis.

1. $X_d=\dfrac{105}{10}=$ **10.5 Ω**.
2. $X_q=\dfrac{100}{14}=$ **7.14 Ω** (per phase, using phase voltage and line current).
:::

## Past exam questions (worked)

<span class="tag">IES 2012</span> A 7 MVA, 11 kV alternator with $X_s=12$ Ω, synchronised at rated voltage, has its steam raised until $\delta=40^\circ$. Find current, pf, P and Q. Then make Q zero at the same steam input.

:::answer
**Reference equations** (per phase, synchronised at rated voltage so $E=V=\dfrac{11000}{\sqrt3}=6351$ V; $X_s=12$ Ω):
$$I=\frac{\lvert E\angle\delta-V\rvert}{X_s}=\frac{2V\sin(\delta/2)}{X_s},\qquad P=\frac{3EV}{X_s}\sin\delta,\qquad Q=\frac{3(EV\cos\delta-V^2)}{X_s}$$
**Part 1: raise the steam until $\delta=40^\circ$** ($E$ unchanged).

1. $I=\dfrac{2\times6351\times\sin20^\circ}{12}=\dfrac{4344}{12}=$ **362 A**.
2. $\vec E-\vec V=V(-0.234+j0.643)$ has angle $110^\circ$; dividing by $jX_s$ rotates it by $-90^\circ$: the current is at $+20^\circ$, i.e. $\delta/2$ **leading** the terminal voltage. pf $=\cos20^\circ=$ **0.94 leading**.
3. $P=\dfrac{3\times6351^2\sin40^\circ}{12}=\dfrac{3\times4.034\times10^7\times0.6428}{12}=$ **6.48 MW**.
4. $Q=\dfrac{3\times6351^2(\cos40^\circ-1)}{12}=\dfrac{3\times4.034\times10^7\times(-0.2340)}{12}=-2.36$ MVAr: the machine **absorbs** 2.36 MVAr.

**Part 2: make $Q=0$ at the same steam input** ($P=6.48$ MW kept).

5. Unity pf: $I=\dfrac{P}{3V}=\dfrac{6.48\times10^6}{3\times6351}=$ **340 A**.
6. **Excitation EMF.** At unity pf the current is in phase with $V$, so $E=\sqrt{V^2+(IX_s)^2}$.
   - $IX_s=340\times12=4080$ V.
   - $V^2=6351^2=4.034\times10^7$.
   - $(IX_s)^2=4080^2=1.665\times10^7$.
   - Sum: $4.034\times10^7+1.665\times10^7=5.699\times10^7$.
   - $E=\sqrt{5.699\times10^7}=\mathbf{7550}$ V per phase.
7. $\tan\delta=\dfrac{IX_s}{V}=\dfrac{4080}{6351}$, so $\delta=$ **32.7°** (the angle falls as excitation rises).
:::

<span class="tag">IES 2013</span> A 44 MVA, 10.5 kV salient-pole generator, $X_d=1.83$ Ω, $X_q=1.21$ Ω, delivers rated load at 0.8 lagging. Find power and regulation.

:::answer
**Reference equations** (salient pole, lagging $\phi$; per phase $V=\dfrac{10500}{\sqrt3}=6062$ V):
$$\tan\delta=\frac{IX_q\cos\phi}{V+IX_q\sin\phi},\qquad I_d=I\sin(\delta+\phi),\qquad E=V\cos\delta+I_dX_d$$

- **Why.** Draw the phasor $E'=V+jIX_q$ (the emf behind $X_q$).
- It lies along the quadrature axis, which fixes the power angle $\delta$.
- The $d$-axis component of the current $I_d$ flows through $X_d$, so the field emf (also on the $q$-axis) is $E=V\cos\delta+I_dX_d$.

1. $I=\dfrac{44\times10^6}{\sqrt3\times10500}=2419$ A. $\cos\phi=0.8$, $\sin\phi=0.6$.
2. $IX_q=2419\times1.21=2927$ V.
3. **Power angle.**
   - Numerator: $IX_q\cos\phi=2927\times0.8=2342$.
   - Denominator: $V+IX_q\sin\phi=6062+2927\times0.6=6062+1756=7818$.
   - $\tan\delta=\dfrac{2342}{7818}=0.2995$.
   - $\delta=\tan^{-1}0.2995=16.7^\circ$.
4. $I_d=2419\times\sin(16.7^\circ+36.87^\circ)=2419\times0.8043=1946$ A.
5. $E=6062\cos16.7^\circ+1946\times1.83=5806+3561=$ **9367 V** per phase.
6. $P=3VI\cos\phi=3\times6062\times2419\times0.8=$ **35.2 MW**.
7. Regulation $=\dfrac{9367-6062}{6062}=$ **54.5 %**.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). $E_f=1.6$, $V=1$, $X_s=1.2$ pu. $\delta$ and $Q$ delivered at $P=0.8$.

:::answer
**Reference equations** (round rotor):
$$P=\frac{E_fV}{X_s}\sin\delta,\qquad Q=\frac{E_fV\cos\delta-V^2}{X_s}$$
1. $\sin\delta=\dfrac{PX_s}{E_fV}=\dfrac{0.8\times1.2}{1.6\times1}=0.6$, so $\delta=$ **36.87°**, $\cos\delta=0.8$.
2. $Q=\dfrac{1.6\times1\times0.8-1}{1.2}=\dfrac{1.28-1}{1.2}=$ **0.233 pu** delivered.
:::

**B.** <span class="tag">GATE</span> Practice. $X_d=1.0$, $X_q=0.6$, $E_f=1.5$, $V=1$, $\delta=30^\circ$. Power.

:::answer
**Reference equation** (salient-pole machine; the second term is the reluctance power, which exists even with $E_f=0$):
$$P=\frac{E_fV}{X_d}\sin\delta+\frac{V^2}{2}\left(\frac{1}{X_q}-\frac1{X_d}\right)\sin2\delta$$
1. $\dfrac{E_fV}{X_d}\sin\delta=\dfrac{1.5\times1}{1.0}\sin30^\circ=1.5\times0.5=0.75$.
2. **Reluctance term.**
   - Bracket: $\dfrac{1}{X_q}-\dfrac{1}{X_d}=\dfrac{1}{0.6}-\dfrac{1}{1}=1.6667-1=0.6667$.
   - $\dfrac{V^2}{2}\times0.6667=0.5\times0.6667=0.3333$.
   - $\sin2\delta=\sin60^\circ=0.866$.
   - Term $=0.3333\times0.866=0.2887$.
3. $P=0.75+0.289=$ **1.039 pu**.
:::

**C.** <span class="tag">PSC / KSEB</span> Practice. Pitch and distribution factors: coil span 150°, 2 slots per pole per phase, slot angle 30°.

:::answer

**Reference equations:**

- $k_p=\cos\dfrac\alpha2$ with $\alpha=180^\circ-$ coil span
- $k_d=\dfrac{\sin(m\beta/2)}{m\sin(\beta/2)}$.

1. Short-pitch angle $\alpha=180^\circ-150^\circ=30^\circ$. $k_p=\cos15^\circ=$ **0.966**.
2. $m=2$, $\beta=30^\circ$: $k_d=\dfrac{\sin(2\times15^\circ)}{2\sin15^\circ}=\dfrac{0.5}{2\times0.2588}=$ **0.966**.
3. $k_w=0.966\times0.966=0.933$.
:::

## Interview questions

**Why is the armature on the stator?**

:::answer
**Reasoning.**

1. The armature carries the large power: high voltage (11 to 25 kV) and thousands of amps. A stationary winding can be fully insulated, braced and cooled, and connected to the output by fixed cables.
2. If it were on the rotor, all the output would pass through slip rings and brushes, which cannot carry that current at that voltage (sparking, wear).
3. The field winding takes only about 0.5 to 1 % of the rated power at low voltage, so slip rings (or a brushless exciter) handle it easily.
4. The rotor then has the field winding only, which makes it mechanically simple for high speed.
:::

**Why does an over-excited motor take leading current?**

:::answer
**Reasoning with the equations.** For a synchronous motor, the machine's reactive output into the system is
$$Q=\frac{V\,(E\cos\delta-V)}{X_s}$$
1. **Over-excited** means $E\cos\delta>V$, so $Q>0$: the machine delivers lagging reactive power to the system. A source of lagging vars is equivalent to a load drawing **leading** current.
2. With a phasor view: $\vec I=\dfrac{\vec V-\vec E}{jX_s}$. A larger $E$ makes $\vec V-\vec E$ point further towards the negative real direction, so $\vec I$ leads $\vec V$.
3. The rotor supplies more flux than the terminal voltage needs, so the stator current must **demagnetise** (weaken) the net flux: a leading current does this. This is how over-excited synchronous motors (condensers) correct the power factor.
:::

**Why is SCR related to stability?**

:::answer
**Reasoning with the equation.** The short-circuit ratio is $\text{SCR}=\dfrac{I_{f}\text{ for rated }V\text{ (open circuit)}}{I_f\text{ for rated }I\text{ (short circuit)}}=\dfrac{1}{X_{s}\ (\text{pu})}$.

1. $P_{max}=\dfrac{EV}{X_s}=EV\times\text{SCR}$: a high SCR gives a high maximum power and stronger synchronising power $P_s=P_{max}\cos\delta$.
2. A machine with a large SCR has a large air gap, so a low armature reaction and a lower $X_s$, which makes it more stable and gives better voltage regulation.
3. The price: it needs more field copper and a larger machine, so it costs more.
:::
