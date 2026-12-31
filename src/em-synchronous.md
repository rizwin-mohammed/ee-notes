# Synchronous machines

One chapter: the idea, frequency and construction, winding factors and harmonics, the rotating field and armature reaction, phasor diagrams, regulation by EMF, MMF and Potier methods, salient-pole two-reaction theory, power-angle equation, synchronising power and parallel operation, the synchronous motor, slip test and reactances, transients, then key points and worked questions.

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

**Which harmonics are we talking about?** Three different families appear in the flux and EMF waves, and they are treated differently:

- **Triplen harmonics (3, 9, 15):** in phase in all three phases, so they cancel in a star-connected line voltage.
- **Belt harmonics (5, 7, 17, 19 in the example above):** reduced strongly by short pitch and distribution, because for these $k_p$ and $k_d$ are small.
- **Slot harmonics (11, 13, 23, 25 in the example):** the orders $n=2S'k\pm1$ where $S'$ is the number of slots per pole. Pitch and distribution do **not** reduce these. This section proves it.

Notation: $S'$ slots per pole, so the slot angle is $\beta=180^\circ/S'$ (electrical degrees; written $\gamma$ in the formulas above). $m$ slots per pole per phase, and the coil is short by $s$ whole slots.

{{fig:sy_slotharm|Winding factor against harmonic order for 2 slots per pole per phase and 5/6 pitch: the belt harmonics are cut, the slot harmonics are not.}}

:::derive Why slot harmonics survive pitch and distribution
1. For the $n$th harmonic the slot angle becomes $n\beta$, because a harmonic of order $n$ has $n$ times as many cycles in the same distance.
2. Distribution factor: $k_{dn}=\dfrac{\sin(nm\beta/2)}{m\sin(n\beta/2)}$. Pitch factor for a coil short by $s$ slots: $k_{pn}=\cos\dfrac{ns\beta}{2}$.
3. Take the special orders $n=2S'k\pm1$ with $k=1,2,3,\dots$
4. Multiply by $\beta=180^\circ/S'$: $n\beta=2S'k\beta\pm\beta=360^\circ k\pm\beta$.
5. A whole number $k$ of full turns ($360^\circ k$) changes nothing in a sine or cosine except possibly a sign. So $n\beta$ behaves like $\pm\beta$, the fundamental's slot angle.
6. Distribution: $\sin\dfrac{nm\beta}2=\sin\left(180^\circ km\pm\dfrac{m\beta}2\right)$ and $\sin\dfrac{n\beta}2=\sin\left(180^\circ k\pm\dfrac\beta2\right)$, which in size are $\sin\dfrac{m\beta}2$ and $\sin\dfrac\beta2$. Hence $|k_{dn}|=k_{d1}$.
7. Pitch: $\cos\dfrac{ns\beta}2=\cos\left(180^\circ ks\pm\dfrac{s\beta}2\right)$, in size $\cos\dfrac{s\beta}2$. Hence $|k_{pn}|=k_{p1}$.
8. So $|k_{wn}|=|k_{w1}|$: the winding passes these harmonics as well as it passes the fundamental. Only the slot openings (the flux ripple) set their amplitude.
:::

:::answer

**Reference equations:**

- $k_{dn}=\dfrac{\sin(nm\beta/2)}{m\sin(n\beta/2)}$, $k_{pn}=\cos\dfrac{ns\beta}2$, $k_{wn}=k_{dn}k_{pn}$. **Why:** the same chord argument as the fundamental, with angles multiplied by $n$.

Data: $m=2$, $S'=6$ so $\beta=30^\circ$, short by $s=1$ slot (5/6 pitch). Find $k_w$ for $n=1,5,11$.

1. $n=1$: $k_d=\dfrac{\sin30^\circ}{2\sin15^\circ}=\dfrac{0.5}{0.5176}=0.966$, $k_p=\cos15^\circ=0.966$, $k_w=\mathbf{0.933}$.
2. $n=5$: $k_d=\dfrac{\sin150^\circ}{2\sin75^\circ}=\dfrac{0.5}{1.932}=0.259$, $k_p=\cos75^\circ=0.259$, $k_w=\mathbf{0.067}$.
3. $n=11=2\times6-1$: $k_d=\dfrac{\sin330^\circ}{2\sin165^\circ}=\dfrac{-0.5}{0.5176}=-0.966$, $k_p=\cos165^\circ=-0.966$, $k_w=\mathbf{0.933}$, equal to the fundamental ✓.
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

### Causes and cures, harmonic by harmonic

| Harmonic | Cause | Effect | Mitigation |
|---|---|---|---|
| **Triplen** (3, 9, 15) | The no-load flux wave is not a pure sine (pole-face shape, saturation). Triplen EMFs of the three phases are **in phase**, since $3\times120^\circ=360^\circ$. | Absent in the line voltage of a star; in a delta they drive a circulating current and heat the winding. | Star connection (no path for the current); coil span $2/3$ ($k_{p3}=\cos90^\circ=0$); wide ($120^\circ$) phase spread ($k_{d3}=0$); shaped pole face. |
| **Belt** (5, 7, 11, 13 in the flux) | The same non-sinusoidal flux wave. | Distorted terminal voltage, extra iron loss, telephone interference. | Short pitch: a coil short by $180^\circ/n$ removes harmonic $n$ ($k_{pn}=\cos(n\gamma/2)=0$), for example span $4/5$ kills the 5th. Distribute the coils in several slots per pole per phase ($k_{dn}$ small). Shape the pole (arc of about $0.7$ to $0.8$ of the pole pitch, larger gap at the tips, chamfered tips). |
| **Slot** ($2S'k\pm1$) | The slot openings make the air-gap permeance ripple, which modulates the flux, so these orders get the full winding factor. | Noise, vibration, high-frequency voltage ripple, extra rotor and pole-face loss. | Skew by one slot pitch; semi-closed or closed slots; more slots per pole; fractional-slot winding; magnetic wedges; larger gap. |
| **Armature MMF space harmonics** (5th and 7th rotate backwards and forwards) | The stepped, three-phase armature MMF is not a pure sine. | Parasitic torques, pulsating torque and loss in the pole faces and damper bars. | Short pitch and distribution; damper windings to carry the induced currents. |
| **Time harmonics in the load current** (non-linear load, unbalance) | Rectifiers, converters and unbalanced loads draw non-sinusoidal or negative-sequence current. | The negative-sequence field rotates at $-N_s$ against the rotor, so it induces double-frequency currents in the rotor: heating and torque ripple. | Damper bars (continuous, low resistance), limit the unbalance, derate for the harmonic load. |

For example, with $S'=6$ slots per pole, the slot orders are $12k\pm1=11,13,23,25$, and the table above shows that a $5/6$ pitch with two slots per pole per phase cuts 5 and 7 to $k_w=0.067$ while 11 and 13 stay at $0.933$. Only skewing or a different slot arrangement lowers those.

## 3. Rotating field and armature reaction

### 3.1 The rotating field of a three-phase winding

{{fig:sy_rotfield|The three phase MMFs at four instants and their constant-length rotating sum.}}

:::derive MMF of a three-phase winding: constant amplitude 1.5 F_m, rotating at synchronous speed
1. **Symbols:**
   - $F_m$ peak MMF of one phase (ampere-turns per pole)
   - $\theta$ electrical angle round the air gap, measured from the axis of phase a
   - $\omega$ electrical angular frequency of the currents
2. Each phase has a **space-sinusoidal** MMF pulsating in **time**. The three phase axes are $120^\circ$ apart in space and the currents are $120^\circ$ apart in time:
   - $F_a=F_m\cos\omega t\,\cos\theta$
   - $F_b=F_m\cos(\omega t-120^\circ)\cos(\theta-120^\circ)$
   - $F_c=F_m\cos(\omega t-240^\circ)\cos(\theta-240^\circ)$
3. Use $\cos A\cos B=\tfrac12\bigl[\cos(A-B)+\cos(A+B)\bigr]$ on each term:
   - $F_a=\tfrac{F_m}2\bigl[\cos(\omega t-\theta)+\cos(\omega t+\theta)\bigr]$
   - $F_b=\tfrac{F_m}2\bigl[\cos(\omega t-\theta)+\cos(\omega t+\theta-240^\circ)\bigr]$
   - $F_c=\tfrac{F_m}2\bigl[\cos(\omega t-\theta)+\cos(\omega t+\theta-480^\circ)\bigr]$
4. Add the three. The first terms are identical:
   - $3\cdot\tfrac{F_m}2\cos(\omega t-\theta)$
5. The second terms are three cosines of the same angle $\omega t+\theta$ shifted by $0^\circ$, $-240^\circ$ and $-480^\circ\equiv-120^\circ$: three equal phasors $120^\circ$ apart, which sum to zero.
6. The result:
   - $F=\dfrac32F_m\cos(\theta-\omega t)$
7. This is a **wave of constant amplitude $1.5F_m$ travelling round the gap**. The peak is at $\theta=\omega t$, so it moves at $\omega$ electrical radians per second.
8. In mechanical terms the field speed is $N_s=\dfrac{120f}{P}$ rpm (Section 1).
9. **Reversing the direction:** exchange any two of the three phases. The sequence changes, and the field turns the other way.
10. **MMF per pole of one phase** (with fundamental winding factor $K_w$, $N_{ph}$ series turns): $F_m=\dfrac{4}{\pi}\cdot\dfrac{\sqrt2\,K_wN_{ph}I}{2P}=0.9\,\dfrac{K_wN_{ph}I}{P}$. So the three-phase armature MMF is $F_{ar}=1.5F_m=1.35\,\dfrac{K_wN_{ph}I}{P}$ ampere-turns per pole.
:::

### 3.2 Armature reaction

{{fig:sy_arfig|Armature MMF F_a against the field MMF F_f at unity, zero lagging and zero leading power factor (generator).}}

- The armature MMF rotates at synchronous speed, so it is **stationary relative to the rotor**, and its effect on the rotor field depends on the angle $\psi$ between the armature current and the no-load EMF $E_f$.

| Load (generator) | Armature reaction | Effect |
|---|---|---|
| unity pf | cross-magnetising | distorts the field, slight flux reduction |
| zero pf lagging | directly demagnetising | flux falls, terminal voltage falls |
| zero pf leading | directly magnetising | flux rises, terminal voltage rises |
| 0.8 lagging | demagnetising + cross | net demagnetising |
| 0.8 leading | magnetising + cross | net magnetising |

- For a **motor** the current direction is reversed relative to $E_f$, so lagging and leading swap roles.

:::why Why armature reaction can be treated as a reactance
- The armature MMF produces a flux $\Phi_{ar}$ in the air gap, proportional to $I_a$ and **in phase** with it (the magnetic circuit has no loss in the model).
- The flux induces an EMF $E_{ar}$ in the phase winding that **lags the flux by $90^\circ$**, so $E_{ar}$ lags $I_a$ by $90^\circ$ and is proportional to it.
- A voltage that is proportional to current and lags by $90^\circ$ is the drop across a reactance, so $\overline E_{ar}=-jX_{ar}\overline I_a$.
- The armature leakage flux gives a similar term $-jX_l\overline I_a$.
- So the terminal voltage is $\overline V=\overline E_f-jX_{ar}\overline I_a-jX_l\overline I_a-R_a\overline I_a$, i.e. $\overline E_f=\overline V+\overline I_a(R_a+jX_s)$ with $X_s=X_{ar}+X_l$.
:::

## 4. Phasor diagrams and regulation

{{fig:sy_phasor|Generator phasor diagrams for lagging, unity and leading power factor (R_a neglected).}}

:::derive Excitation EMF and regulation
1. The synchronous reactance $X_s=X_{ar}+X_l$ combines the armature-reaction reactance (the flux the armature current sets up in the air gap) and the leakage reactance. Per phase: $\overline E_f=\overline V+\overline I_a(R_a+jX_s)$.
2. Take $V$ along the reference, $I_a=I_a(\cos\phi\mp j\sin\phi)$ (minus for lagging). Components: horizontal $V+I_aR_a\cos\phi\pm I_aX_s\sin\phi$ and vertical $I_aX_s\cos\phi\mp I_aR_a\sin\phi$.
3. Hence $|E_f|=\sqrt{(V\cos\phi+I_aR_a)^2+(V\sin\phi\pm I_aX_s)^2}$ with $+$ for lagging and $-$ for leading load, as a function of the **power-factor angle** $\phi$ (the angle between $V$ and $I_a$; it is not the load angle $\delta$).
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


- **Voltage regulation:** $\text{VR}=\dfrac{E_f-V}{V}\times100\,\%$, with $V$ the rated terminal voltage and $E_f$ the no-load voltage for the same excitation.
- **Lagging** loads give a positive regulation. **Leading** loads give a small or negative regulation, because the armature reaction is magnetising.

## 5. Finding X_s and the regulation by test

{{fig:sy_occscc|Open-circuit and short-circuit characteristics, and the field currents used for Z_s.}}

- **Open-circuit characteristic (OCC):** $E_f$ against $I_f$ at rated speed, armature open. It is the magnetisation curve (linear, then saturating).
- **Short-circuit characteristic (SCC):** armature current against $I_f$ with the terminals shorted, at rated speed. It is a **straight line** because under short circuit the armature reaction is almost purely demagnetising and the flux is small, so the iron does not saturate.
- **Air-gap line:** the straight line through the initial part of the OCC (no saturation).

:::derive Synchronous impedance (EMF) method
1. On a short circuit $V=0$, so the loop equation gives $E_f=I_{sc}(R_a+jX_s)=I_{sc}Z_s$, which is in magnitude
   - $E_f=I_{sc}\,Z_s$
2. Read the OCC voltage $E_{oc}$ at the field current $I_{f2}$ that gives **rated current** on the SCC. This is the EMF that drives $I_{sc}$.
3. Hence the synchronous impedance:
   - $Z_s=\dfrac{E_{oc}}{I_{sc}}$ at the same $I_f$ (per phase)
4. $R_a$ is measured with DC (and increased 20 to 60 % for the AC value, skin effect). Then
   - $X_s=\sqrt{Z_s^2-R_a^2}$
5. **The value depends on saturation.** The SCC is at low flux, so $E_{oc}$ is read from the air-gap line to get the **unsaturated** $Z_s$. The EMF method uses this unsaturated value at all loads, which is too large at rated voltage.
6. At rated load the generator iron is more saturated, so the true $X_s$ is smaller. The EMF method therefore **over-estimates** the regulation: it is the **pessimistic** method.
7. For a load of pf $\cos\phi$, find $E_f$ from $\overline E_f=\overline V+\overline I_a(R_a+jX_s)$ and compute $\text{VR}=\dfrac{E_f-V}{V}$.
:::

:::answer
**Reference equations:**

- $Z_s=\dfrac{E_{oc}}{I_{sc}}$, $X_s=\sqrt{Z_s^2-R_a^2}$, $\overline E_f=\overline V+\overline I_a(R_a+jX_s)$.
- $E_{oc}$ phase voltage on the OCC at the field current that gives $I_{sc}$.
- **Why:** on a short circuit the only voltage in the loop is $E_f$, so it equals $I_{sc}Z_s$.

Data: 3-phase star alternator 1000 kVA, 3300 V (line). $R_a=0.4$ Ω per phase. A field current that gives rated current on short circuit gives 1750 V (line) on open circuit. Find the regulation at 0.8 pf lagging.

1. Rated current: $I=\dfrac{1000\times10^3}{\sqrt3\times3300}=\mathbf{174.95}$ A. Phase voltage $V=\dfrac{3300}{\sqrt3}=\mathbf{1905.3}$ V.
2. $E_{oc}=\dfrac{1750}{\sqrt3}=1010.4$ V per phase, so $Z_s=\dfrac{1010.4}{174.95}=\mathbf{5.775}$ Ω.
3. $X_s=\sqrt{5.775^2-0.4^2}=\sqrt{33.35-0.16}=\mathbf{5.761}$ Ω.
4. Take $\overline V$ as reference: $\overline I=174.95(0.8-j0.6)=139.96-j104.97$ A.
5. $\overline I(R_a+jX_s)=(139.96-j104.97)(0.4+j5.761)$
   - real part: $139.96\times0.4+104.97\times5.761=55.98+604.7=660.7$ V
   - imaginary part: $139.96\times5.761-104.97\times0.4=806.3-42.0=764.3$ V
6. $\overline E_f=1905.3+660.7+j764.3=2566.0+j764.3$ V.
7. $E_f=\sqrt{2566.0^2+764.3^2}=\mathbf{2677}$ V per phase, $\delta=\tan^{-1}\dfrac{764.3}{2566.0}=\mathbf{16.6^\circ}$.
8. $\text{VR}=\dfrac{2677-1905.3}{1905.3}=\mathbf{40.5\,\%}$.
9. Check: at 0.8 **leading**, $\overline I=139.96+j104.97$, $\overline I(R_a+jX_s)=(55.98-604.7)+j(806.3+42.0)=-548.7+j848.3$, $\overline E_f=1356.6+j848.3$, $E_f=1600$ V and $\text{VR}=-16.0\,\%$ (the terminal voltage **rises** when the load is thrown off a leading load) ✓.
:::

### 5.1 Short-circuit ratio

:::derive Short-circuit ratio and X_s
1. **Definition:** $\text{SCR}=\dfrac{\text{field current for rated }V\text{ on the OCC}}{\text{field current for rated }I\text{ on the SCC}}=\dfrac{I_{f1}}{I_{f2}}$ (see the OCC and SCC figure).
2. Rated voltage at $I_{f1}$ on the OCC: $V=E_{oc}(I_{f1})$.
3. On the air-gap line the EMF is proportional to $I_f$. If the OCC were linear, $E_{oc}(I_{f2})=V\dfrac{I_{f2}}{I_{f1}}$.
4. Then $Z_s=\dfrac{E_{oc}(I_{f2})}{I_{rated}}$, in per unit ($V=1$, $I_{rated}=1$):
   - $Z_{s}=\dfrac{I_{f2}}{I_{f1}}=\dfrac1{\text{SCR}}$
5. So $\text{SCR}=\dfrac1{X_s\ (\text{pu})}$ with $X_s$ the **saturated** value.
6. **High SCR** means a small $X_s$: better regulation and stability, a larger air gap and machine, and a larger fault current. Typical: turbo-alternators 0.5 to 0.7, hydro-alternators 1.0 to 1.5.
:::

### 5.2 MMF method

{{fig:sy_mmf|MMF method: the field MMF for the terminal voltage plus the field MMF that balances the armature reaction.}}

:::derive MMF (ampere-turn) method
1. Treat the armature reaction as an **MMF** and the leakage as the drop $I_aR_a$ (the leakage reactance is not separated).
2. Find the EMF behind the resistance drop: $E_1=\bigl|\overline V+I_aR_a\angle-\phi\bigr|$ (lagging).
3. From the **OCC** read the field MMF $F_1$ that gives $E_1$.
4. From the **SCC** read the field MMF $F_a$ that gives rated armature current on short circuit. It is the field MMF that balances the armature reaction at rated current.
5. The angle between $F_1$ and $F_a$ in the phasor addition is:
   - $90^\circ+\phi$ for a lagging load, $90^\circ-\phi$ for a leading load
6. By the cosine rule (lagging):
   - $F_f^2=F_1^2+F_a^2+2F_1F_a\sin\phi$
7. From the OCC read the EMF $E_0$ that corresponds to $F_f$ and compute $\text{VR}=\dfrac{E_0-V}{V}$.
8. **Why it is optimistic:** the leakage flux in the MMF method is lumped into the armature reaction, but the leakage flux saturates the pole tips at load and the SCC uses an unsaturated condition, so the extra field required is under-estimated. The EMF method errs the other way.
:::

:::answer
**Reference equations:**

- $E_1=\bigl|\overline V+I_aR_a\angle-\phi\bigr|$, $F_f=\sqrt{F_1^2+F_a^2+2F_1F_a\sin\phi}$ (lagging).
- $F_1$ field MMF (here field current) for $E_1$ on the OCC, $F_a$ field current for rated $I_a$ on the SCC.
- **Why:** the two field MMFs add as vectors, with the armature reaction displaced by $90^\circ+\phi$.

Data: the 1000 kVA alternator above ($V=1905.3$ V per phase, $I=174.95$ A, $R_a=0.4$ Ω). OCC (phase V against field A): (0, 0), (20, 1000), (40, 1800), (60, 2300), (80, 2650), (100, 2850). Rated current on short circuit needs $F_a=30$ A. Load 0.8 lagging.

1. $I_aR_a=174.95\times0.4=69.98$ V. $\overline E_1=1905.3+69.98(0.8-j0.6)=1961.3-j42.0$ V, so $E_1=\mathbf{1961.7}$ V.
2. On the OCC, $E_1$ lies between 1800 V at 40 A and 2300 V at 60 A: $F_1=40+\dfrac{1961.7-1800}{500}\times20=\mathbf{46.47}$ A.
3. $F_f^2=46.47^2+30^2+2\times46.47\times30\times0.6=2159.5+900+1672.9=4732.4$, so $F_f=\mathbf{68.79}$ A.
4. On the OCC, 68.79 A lies between 2300 V at 60 A and 2650 V at 80 A: $E_0=2300+\dfrac{8.79}{20}\times350=\mathbf{2453.8}$ V.
5. $\text{VR}=\dfrac{2453.8-1905.3}{1905.3}=\mathbf{28.8\,\%}$.
6. Check against the EMF method: the data of this machine give a lower regulation by the MMF method (28.8 %) than the 40.5 % found by the EMF method above ✓: EMF pessimistic, MMF optimistic.
:::

### 5.3 Potier (zero power factor) method

{{fig:sy_potier|ZPF curve, OCC and the Potier triangle that separates leakage reactance from armature reaction.}}

:::derive Potier method
1. Run the machine **overexcited at zero lagging power factor** (on a reactor, or as a synchronous motor on no load) at rated current. The current is then purely demagnetising, and the ZPF curve of terminal voltage against $I_f$ is **the OCC shifted** right and down.
2. The shift is a triangle with two legs:
   - **Horizontal $a$:** the field current needed to overcome the armature reaction at rated current. (It is the same as the SCC field current at that current, because on short circuit the current is almost zero pf lagging.)
   - **Vertical $b$:** the leakage-reactance drop, $b=I_aX_l$.
3. **Construction:** on the ZPF curve mark the point at rated voltage. Draw a horizontal line back to the left, of length $a$ (the SCC field current for rated current). From its end go up to the OCC: the length is $b$.
4. **Leakage reactance:** $X_l=\dfrac{b}{I_a}$.
5. **Procedure at the given load:**
   - $\overline E_a=\overline V+\overline I_a(R_a+jX_l)$ (EMF behind the leakage reactance).
   - From the OCC read the field current $F_1$ for $E_a$.
   - The armature reaction field $F_{ar}=a\dfrac{I_a}{I_{rated}}$ is added at the angle $90^\circ+\phi$ (lagging): $F_f=\sqrt{F_1^2+F_{ar}^2+2F_1F_{ar}\sin\phi}$.
   - Read $E_0$ from the OCC at $F_f$ and find the regulation.
6. **Why it is accurate for cylindrical rotors:** it takes $X_l$ out separately and uses the true saturation of the OCC for the part of the flux that crosses the gap. For salient poles, two-reaction methods are better.
:::

:::answer
**Reference equations:**

- $X_l=\dfrac{b}{I_a}$, $\overline E_a=\overline V+\overline I_a(R_a+jX_l)$, $F_f=\sqrt{F_1^2+F_{ar}^2+2F_1F_{ar}\sin\phi}$.
- $a$ is the field current for the armature reaction, $b$ the leakage drop (V per phase).
- **Why:** the Potier triangle separates the leakage drop from the armature reaction.

Data: the same alternator. From the ZPF test the Potier triangle gives $a=27$ A and $b=260$ V per phase. Load 0.8 lagging at rated current.

1. $X_l=\dfrac{260}{174.95}=\mathbf{1.486}$ Ω.
2. $\overline E_a=1905.3+(139.96-j104.97)(0.4+j1.486)$
   - real part: $139.96\times0.4+104.97\times1.486=55.98+155.98=212.0$ V
   - imaginary part: $139.96\times1.486-104.97\times0.4=207.98-41.99=166.0$ V
3. $\overline E_a=2117.3+j166.0$ V, so $E_a=\mathbf{2123.7}$ V.
4. From the OCC, 2123.7 V lies between 1800 V at 40 A and 2300 V at 60 A: $F_1=40+\dfrac{323.7}{500}\times20=\mathbf{52.95}$ A.
5. $F_f^2=52.95^2+27^2+2\times52.95\times27\times0.6=2803.7+729.0+1715.6=5248.3$, so $F_f=\mathbf{72.44}$ A.
6. $E_0$ at 72.44 A on the OCC: $2300+\dfrac{12.44}{20}\times350=\mathbf{2517.7}$ V.
7. $\text{VR}=\dfrac{2517.7-1905.3}{1905.3}=\mathbf{32.1\,\%}$.
8. Check: the order is EMF (40.5 %) $>$ Potier (32.1 %) $>$ MMF (28.8 %) ✓. The Potier value of $a$ (27 A) is a little below the SCC value (30 A) because the SCC field current also covers the leakage drop.
:::

| Method | Data | Treats armature reaction as | Result |
|---|---|---|---|
| EMF (synchronous impedance) | OCC, SCC | a reactance, unsaturated | highest (pessimistic) |
| MMF (ampere-turn) | OCC, SCC | a field MMF, leakage lumped | lowest (optimistic) |
| ZPF (Potier) | OCC, SCC, ZPF | MMF plus a separate leakage reactance | closest, best for cylindrical rotors |
| ASA | OCC, SCC, ZPF | corrected EMF method | between EMF and Potier |
| two-reaction | $X_d$, $X_q$ | resolved into d and q | needed for salient poles |

Order of the computed regulation: EMF $>$ ASA $>$ ZPF $>$ MMF.

## 6. Salient-pole machine: two-reaction theory

{{fig:sy_salient|Phasor diagram of a salient-pole generator: E_q′, the d- and q-axis components, and E_f.}}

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


- **Why the two reactances differ:** the gap is small along the pole axis (large flux per ampere-turn, so $X_d$ large) and large between the poles (small flux, $X_q$ small). Typically $X_q\approx0.6$ to $0.7X_d$.
- **Regulation by two-reaction theory:** find $\delta$ from $\overline E_q'$, then $E_f=|E_q'|+(X_d-X_q)I_d$, and the regulation as before. This is the test of whether a salient-pole machine has been treated properly in an exam.

## 7. Power-angle equation

{{fig:sy_power|Power against load angle for a salient-pole machine, split into excitation and reluctance parts.}}

:::derive Round rotor: $P=\dfrac{VE_f}{X_s}\sin\delta$
1. Neglect $R_a$. The generator delivers $\overline I_a=\dfrac{\overline E_f-\overline V}{jX_s}$, with $\overline V=V\angle0$ and $\overline E_f=E_f\angle\delta$.
2. Complex power per phase $S=\overline V\,\overline I_a^{\,*}$. $\overline I_a^{\,*}=\dfrac{E_f\angle-\delta-V}{-jX_s}=\dfrac{j(E_f\angle-\delta-V)}{X_s}$.
3. $S=\dfrac{jV}{X_s}(E_f\cos\delta-jE_f\sin\delta-V)=\dfrac{V E_f\sin\delta}{X_s}+j\dfrac{V(E_f\cos\delta-V)}{X_s}$.
4. So $P=\dfrac{VE_f}{X_s}\sin\delta$ and $Q=\dfrac{V(E_f\cos\delta-V)}{X_s}$ per phase. Total power is $3\times$ these (with phase quantities) or use line quantities.
5. Maximum power at $\delta=90^\circ$: $P_{max}=\dfrac{VE_f}{X_s}$. For a motor $\delta$ is negative, the formulas apply with $\delta\to-\delta$ and $Q=\dfrac V{X_s}(V-E_f\cos\delta)$.
:::


:::answer
**Reference equations:**

- $P=\dfrac{VE_f}{X_s}\sin\delta$ per phase, $P_{max}=\dfrac{VE_f}{X_s}$.
- $V$ phase voltage, $E_f$ excitation EMF, $X_s$ synchronous reactance, $\delta$ load angle.
- **Why:** the power is the in-phase component of the current times the voltage.

Data (per unit): $V=1$, $E_f=1.8$, $X_s=1.2$, $R_a=0$.

1. $P_{max}=\dfrac{1\times1.8}{1.2}=\mathbf{1.5}$ pu at $\delta=90^\circ$.
2. For a load of $P=0.8$ pu: $\sin\delta=\dfrac{0.8\times1.2}{1.8}=0.533$, so $\delta=\mathbf{32.2^\circ}$.
3. Reactive power: $Q=\dfrac{V(E_f\cos\delta-V)}{X_s}=\dfrac{1.8\times0.8465-1}{1.2}=\mathbf{0.436}$ pu (delivered, over-excited).
4. Synchronising power: $\dfrac{dP}{d\delta}=\dfrac{VE_f}{X_s}\cos\delta=1.5\times0.8465=\mathbf{1.27}$ pu per radian.
5. Check: $P^2+\left(Q+\dfrac{V^2}{X_s}\right)^2=0.64+(0.436+0.833)^2=0.64+1.610=2.25=\left(\dfrac{VE_f}{X_s}\right)^2$ ✓.
:::

## 8. Synchronising power, hunting and parallel operation

{{fig:sy_hunt|Swing of the load angle about its operating value, with and without damper bars.}}

:::derive Synchronising power and stability
1. A small change $\Delta\delta$ in load angle changes the power by $\Delta P=\dfrac{dP}{d\delta}\Delta\delta=P_{sy}$, the **synchronising power**.
2. Round rotor: $\dfrac{dP}{d\delta}=\dfrac{VE_f}{X_s}\cos\delta$ (per phase, $\times3$ for the machine). Salient: $\dfrac{VE_f}{X_d}\cos\delta+V^2\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\cos2\delta$.
3. Stable if $\dfrac{dP}{d\delta}>0$: as the rotor is pulled ahead the machine takes more load back from it; it is zero at the stability limit. Operation is stable only on the rising part of the $P$–$\delta$ curve.
4. For a pole pair count $P$ the mechanical angle is $\delta_{mech}=\dfrac{2}{P}\delta_{elec}$; synchronising torque $\tau_{sy}=\dfrac{P_{sy}}{\omega_{sm}}$.
5. A large $P_{sy}$ (high excitation, small $X_s$, a strong grid) gives a stiff coupling. The rotor swings about its operating angle when disturbed (**hunting**); the **damper bars** damp this.
:::


### 8.1 Synchronising current when the EMFs differ

:::derive Circulating (synchronising) current of two alternators
1. **Two identical alternators** are connected in parallel, per-phase EMFs $E_1$ and $E_2$ of equal magnitude $E$, with a phase difference $\alpha$ (electrical). Each has synchronous impedance $Z_s$.
2. The two EMFs act in series around the loop formed through the two machines. The resultant EMF in that loop is
   - $E_R=|\overline E_1-\overline E_2|=2E\sin\dfrac\alpha2$
3. The loop impedance is $2Z_s$, so the circulating (synchronising) current is
   - $I_s=\dfrac{E_R}{2Z_s}=\dfrac{E}{Z_s}\sin\dfrac\alpha2$
4. $\overline I_s$ is nearly $90^\circ$ out of phase with $E_R$ (reactance-dominated) and is in phase with the **average** of the two EMFs to within $\dfrac\alpha2$.
5. Its in-phase component with respect to each EMF gives the **synchronising power** per phase:
   - $P_s=E\,I_s\cos\dfrac\alpha2=\dfrac{E^2}{Z_s}\sin\dfrac\alpha2\cos\dfrac\alpha2=\dfrac{E^2}{2Z_s}\sin\alpha$
6. This power flows from the leading machine to the lagging one. It slows the one that is ahead and speeds up the one that is behind, restoring the phase: a **stabilising** action.
7. **If the EMF magnitudes differ** by $\Delta E$ (but with equal phase), the circulating current is $I=\dfrac{\Delta E}{Z_{s1}+Z_{s2}}$, nearly $90^\circ$ lagging in one machine and leading in the other: reactive, so it adjusts the **reactive power** shared, not the active power.
:::

:::answer
**Reference equations:**

- $E_R=2E\sin\dfrac\alpha2$, $I_s=\dfrac{E_R}{2Z_s}$, $P_s=EI_s\cos\dfrac\alpha2$ per phase.
- $E$ per-phase EMF (V), $Z_s$ synchronous impedance per machine (Ω), $\alpha$ phase difference.
- **Why:** the two EMFs oppose around the loop of two machines in series.

Data: two identical 3-phase star alternators, $E=1905.3$ V per phase, $X_s=5$ Ω each ($R_a\approx0$), paralleled with the phase of one $5^\circ$ (electrical) behind the other.

1. $E_R=2\times1905.3\times\sin2.5^\circ=2\times1905.3\times0.04362=\mathbf{166.2}$ V.
2. $I_s=\dfrac{166.2}{2\times5}=\mathbf{16.6}$ A.
3. $P_s=1905.3\times16.6\times\cos2.5^\circ=31\,600\times0.999=\mathbf{31.6}$ kW per phase, so the three phases give $\mathbf{94.9}$ kW.
4. Check: $P_s=\dfrac{E^2}{2X_s}\sin\alpha=\dfrac{1905.3^2}{10}\times0.08716=363\,000\times0.08716=31.6$ kW ✓.
:::

### 8.2 Parallel operation

{{fig:sy_lamps|Three-lamp synchronising: all lamps dark means equal voltage, frequency and phase.}}

- **Conditions** to close the switch: same voltage, same frequency, same phase sequence, same phase.
- **Methods:** three-dark-lamp (cheap, shows the **sequence** through flicker order), the two-bright-one-dark method, and the **synchroscope** (a rotating pointer: fast or slow).
- **On an infinite bus** (fixed $V$ and $f$):
  - Excitation changes **Q** and the power factor, not $P$.
  - Prime-mover (governor) input changes **P** and the load angle $\delta$.
- **Load sharing between two machines:** each governor gives a drooping $f$–$P$ characteristic. For the same frequency the machine with the smaller droop takes more load. Raising the governor setpoint of one machine moves its load up and the other's down at the same bus frequency.

| On an infinite bus | Changes |
|---|---|
| more excitation | $Q$ (and current) rises, $\delta$ falls, $P$ the same |
| more prime-mover power | $P$ and $\delta$ rise |
| $E_f$ up 10 % | $P_{max}$ up 10 % |
| stand-alone machine, speed (hence $f$) | $E_f\propto f\,\Phi$ |

## 9. Synchronous motor

A synchronous motor is **not self-starting**: the stator field turns at $N_s$ and the rotor is at rest. Starting by (i) a damper winding (induction-motor action, with the field winding shorted through a resistor), (ii) a pony motor, (iii) a variable-frequency supply.

{{fig:sy_motorphasor|Motor phasor diagrams: under-excited (lagging), normal (unity) and over-excited (leading).}}

:::derive Motor equations: excitation, torque and the three cases of excitation
1. For a motor the current flows **into** the machine. The loop equation is
   - $\overline V=\overline E_f+\overline I_a(R_a+jX_s)$
   - $\overline E_f=\overline V-\overline I_a(R_a+jX_s)$
2. $E_f$ **lags** $V$ by the load angle $\delta$ (opposite to a generator).
3. Neglecting $R_a$: the power input equals the power developed:
   - $P=3VI_a\cos\phi=\dfrac{3VE_f}{X_s}\sin\delta$
4. The torque is $T=\dfrac{P}{\omega_s}$ with $\omega_s=\dfrac{2\pi N_s}{60}$: it depends on $\delta$, not on slip. The speed is **exactly** synchronous at all loads.
5. **Three cases** at constant power and constant $V$:
   - **Under-excited** ($E_f$ small): $\overline I_a$ **lags** $\overline V$ (the motor acts as an inductor, absorbs vars).
   - **Normal excitation:** $\overline I_a$ in phase with $\overline V$, unity pf, minimum $|I_a|$.
   - **Over-excited** ($E_f$ large): $\overline I_a$ **leads** $\overline V$ (a capacitor, supplies vars to the grid).
6. **Maximum power (pull-out):** $P_{max}=\dfrac{3VE_f}{X_s}$ at $\delta=90^\circ$. Beyond that the motor falls out of step.
7. A **load increase** at fixed excitation raises $\delta$ (the rotor lags further), and the motor draws more current. The speed does not change.
:::

{{fig:sy_cp|At constant power and voltage the current tip moves on a vertical line and the E_f tip on a horizontal line.}}

:::derive Why the V-curves look as they do
1. At constant load power $P=3VI_a\cos\phi$ and constant $V$, the **in-phase component** $I_a\cos\phi$ is constant: the tip of $\overline I_a$ moves on a **vertical line** (see the figure).
2. $\overline E_f=\overline V-jX_s\overline I_a$. Write $\overline I_a=I_p+jI_q$ (in-phase and quadrature parts). Then $-jX_s\overline I_a=-jX_sI_p+X_sI_q$, so
   - $\overline E_f=(V+X_sI_q)-jX_sI_p$
3. With $I_p$ fixed, the imaginary part of $\overline E_f$ is fixed: the tip of $\overline E_f$ moves on a **horizontal line**.
4. Raising $I_f$ raises $|E_f|$ and moves the tip along that line; the real part $V+X_sI_q$ grows, so $I_q$ grows: the current goes from lagging ($I_q<0$) through unity to leading.
5. $|I_a|=\sqrt{I_p^2+I_q^2}$ is **smallest** when $I_q=0$: unity pf. That is the bottom of the V.
6. Each load $I_p$ gives its own V; larger loads lie higher and further right.
7. The **inverted V** (pf against $I_f$) has its peak at unity pf. At the left of the minimum the pf is lagging, at the right it is leading.
8. **Stability limit:** the left side of each V ends where $\delta=90^\circ$ (under-excitation): the dotted limit line.
:::

{{fig:sy_vcurve|V-curves: armature current against field current for several loads.}}

- An over-excited synchronous motor on no load is a **synchronous condenser**: it supplies controllable reactive power to the grid (it draws a leading current), for power-factor correction and voltage control.

:::answer
**Reference equations:**

- $\overline E_f=\overline V-jX_s\overline I_a$ (motor, $R_a=0$), $P=3VI_a\cos\phi$.
- $\overline I_a=\dfrac{P}{3V\cos\phi}\angle\mp\phi$ (minus for lagging, plus for leading).
- **Why:** the motor takes the current whose in-phase component supplies the power.

Data: 3-phase star motor, 400 V (line), $X_s=2$ Ω, $R_a=0$, input 30 kW. Find $E_f$ and $\delta$ at unity pf, and at 0.8 pf lagging and leading with the same input.

1. Phase voltage $V=\dfrac{400}{\sqrt3}=\mathbf{230.9}$ V.
2. **Unity pf:** $I_a=\dfrac{30\,000}{3\times230.9}=\mathbf{43.30}$ A. $\overline E_f=230.9-j2\times43.30=230.9-j86.6$, so $E_f=\mathbf{246.6}$ V and $\delta=\tan^{-1}\dfrac{86.6}{230.9}=\mathbf{20.6^\circ}$ (lagging).
3. **0.8 lagging:** $I_a=\dfrac{43.30}{0.8}=54.13$ A, $\overline I_a=54.13(0.8-j0.6)=43.30-j32.48$.
   - $-jX_s\overline I_a=-j2(43.30-j32.48)=-j86.6-64.96$
   - $\overline E_f=230.9-64.96-j86.6=165.9-j86.6$, so $E_f=\mathbf{187.2}$ V, $\delta=27.6^\circ$.
4. **0.8 leading:** $\overline I_a=43.30+j32.48$.
   - $-jX_s\overline I_a=-j86.6+64.96$
   - $\overline E_f=230.9+64.96-j86.6=295.9-j86.6$, so $E_f=\mathbf{308.3}$ V, $\delta=16.3^\circ$.
5. Check: the in-phase part $I_p=43.30$ A is the same in all three cases, so the imaginary part of $E_f$ is $-86.6$ V in each ✓ (horizontal line in the figure). $E_f$ rises with leading current ✓.
:::

:::derive Power-factor correction with a synchronous motor
1. **Symbols:** an existing load $P_1$ at lagging pf $\cos\phi_1$, a synchronous motor adding $P_m$, and a target pf $\cos\phi$ for the whole plant.
2. Reactive power of the existing load: $Q_1=P_1\tan\phi_1$ (lagging).
3. Total active power: $P=P_1+P_m$.
4. Total reactive power at the target pf: $Q=P\tan\phi$ (lagging).
5. The motor must provide the difference:
   - $Q_m=Q-Q_1$
6. A negative $Q_m$ means the motor is **supplying** reactive power (it runs over-excited, leading).
7. Motor kVA and power factor:
   - $S_m=\sqrt{P_m^2+Q_m^2}$
   - $\cos\phi_m=\dfrac{P_m}{S_m}$ (leading)
:::

:::answer
**Reference equations:**

- $Q_1=P_1\tan\phi_1$, $Q=(P_1+P_m)\tan\phi$, $Q_m=Q-Q_1$, $S_m=\sqrt{P_m^2+Q_m^2}$.
- **Why:** reactive powers add algebraically at a common bus.

Data: a 500 kW load at 0.7 lagging; a synchronous motor of 200 kW is added; the plant pf is to become 0.95 lagging.

1. $\phi_1=\cos^{-1}0.7=45.57^\circ$, $Q_1=500\times1.0202=\mathbf{510.1}$ kvar.
2. $P=700$ kW and $\tan\phi=\tan(\cos^{-1}0.95)=0.3287$, so $Q=700\times0.3287=\mathbf{230.1}$ kvar.
3. $Q_m=230.1-510.1=\mathbf{-280.0}$ kvar: the motor delivers 280 kvar.
4. $S_m=\sqrt{200^2+280^2}=\sqrt{40\,000+78\,400}=\mathbf{344.1}$ kVA.
5. $\cos\phi_m=\dfrac{200}{344.1}=\mathbf{0.581}$ leading.
6. Check: $200^2+280^2=118\,400=344.1^2$ ✓.
:::

- **Starting:** the damper (cage) winding develops induction-motor torque. The field winding is **short-circuited through a resistor** during run-up (never left open: the high induced voltage would break down the insulation, and never shorted: it would give a single-phase-brake torque). When near synchronous speed, DC is applied to the field and the rotor pulls into step.
- **Hunting:** a swing in the load angle after a disturbance. The damper bars damp it.
- **Use:** large, low-speed drives (compressors, mills) and power-factor correction.

## 10. Slip test and reactances

{{fig:sy_slip|Slip-test oscillogram: the armature current envelope between I_min and I_max.}}

:::derive Slip test for X_d and X_q
1. Drive the rotor slowly at a slip of about 1 %, with the **field open**, and apply a reduced balanced 3-phase voltage to the stator.
2. The armature MMF wave sweeps slowly over the rotor poles.
3. When it lines up with the **direct axis**, the reluctance is least, the reactance is largest and the current is **smallest**:
   - $X_d=\dfrac{V_{max}}{I_{min}}$
4. When it lines up with the **quadrature axis**, the reluctance is greatest, the reactance is smallest and the current is **largest**:
   - $X_q=\dfrac{V_{min}}{I_{max}}$
5. The terminal-voltage envelope moves oppositely to the current envelope. Readings are per phase.
6. The ratio is typically $\dfrac{X_q}{X_d}\approx0.6$ to $0.7$.
7. **Precautions:** the slip must be small so that the transient currents in the damper winding do not alter the values, and the field winding must be open (a high voltage appears across it: keep it insulated).
:::

- In a cylindrical-rotor machine the negative-sequence reactance is about the subtransient reactance (more generally $X_2\approx(X_d''+X_q'')/2$).
- Zero-sequence reactance depends strongly on the **coil pitch**.

## 11. Rotating field and speed voltage

A coil of $N$ turns with flux linkage $N\Phi(t)\cos\omega t$ has

$$e=-N\frac{d\Phi}{dt}\cos\omega t+\omega N\Phi\sin\omega t$$

The first term is the **transformer EMF** (flux changing), the second the **speed (rotational) EMF** (motion). The speed EMF phasor lags the flux that produces it by 90°.

## 12. Sudden three-phase short circuit

{{fig:sy_sc|Envelope of the AC component of the armature current after a sudden short circuit.}}

:::derive Three phases of the short-circuit current
1. Before the fault the machine runs on no load at voltage $E$. The armature flux linkage cannot change suddenly, so the machine must **resist** the change with currents in the field and damper windings.
2. **Sub-transient period** (the first few cycles). The damper winding and the field winding both oppose the change in flux, so the flux path is through the leakage paths only:
   - $I''=\dfrac{E}{X_d''}$
3. After the damper currents die away (time constant $T_d''$, about 0.03 s to 0.05 s) only the field winding holds the flux: **transient period**
   - $I'=\dfrac{E}{X_d'}$
4. After the field current has also settled (time constant $T_d'$, about 1 s), only the armature reaction remains: **steady state**
   - $I=\dfrac{E}{X_d}$, with $X_d''<X_d'<X_d$
5. The envelope of the AC component:
   - $i_{ac}(t)=E\left[\dfrac1{X_d}+\left(\dfrac1{X_d'}-\dfrac1{X_d}\right)e^{-t/T_d'}+\left(\dfrac1{X_d''}-\dfrac1{X_d'}\right)e^{-t/T_d''}\right]$
6. **DC offset.** The armature winding is an $R$-$L$ circuit, so each phase also has a unidirectional component that depends on the instant of the fault:
   - $i_{dc}=-i_{ac}(0)\cos\alpha\,e^{-t/T_a}$ (with $\alpha$ the angle of the voltage wave at the fault, for each phase)
   - $T_a=\dfrac{X_d''}{\omega R_a}$ is the armature time constant.
   - The offset is greatest when the fault occurs at the zero of the voltage wave, giving up to **twice** the peak of the AC component.
7. $T_{do}'=\dfrac{L_f}{R_f}$ (armature open) and $T_d'\approx T_{do}'\dfrac{X_d'}{X_d}$.
8. On a steady short circuit the armature reaction is almost fully demagnetising, so the resultant flux and the core loss are small.
:::

:::answer
**Reference equations:**

- $I_{base}=\dfrac{S}{\sqrt3V_L}$, $I''=\dfrac{I_{base}}{X_d''}$, $I'=\dfrac{I_{base}}{X_d'}$, $I=\dfrac{I_{base}}{X_d}$ (pu reactances, $E=1$ pu).
- $X_d''$, $X_d'$, $X_d$ per-unit reactances on the machine base.
- **Why:** per unit, the current is $E/X$ and $E=1$ before the fault.

Data: 10 MVA, 11 kV generator on no load at rated voltage, $X_d''=0.15$, $X_d'=0.3$, $X_d=1.0$ pu.

1. $I_{base}=\dfrac{10\times10^6}{\sqrt3\times11\,000}=\mathbf{524.9}$ A.
2. $I''=\dfrac{524.9}{0.15}=\mathbf{3499}$ A (rms, AC component at the instant of the fault).
3. $I'=\dfrac{524.9}{0.3}=\mathbf{1750}$ A.
4. $I=\dfrac{524.9}{1.0}=\mathbf{525}$ A.
5. Peak of the fully offset current: about $\sqrt2\times3499\times2\approx\mathbf{9\,900}$ A.
6. Check: $\dfrac1{0.15}>\dfrac1{0.3}>\dfrac1{1.0}$, so $I''>I'>I$ ✓.
:::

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
- **Rotating field:** three phase MMFs add to a constant $1.5F_m$ rotating at $N_s=120f/P$; swapping two phases reverses it. $F_{ar}=1.35K_wN_{ph}I/P$.
- **Armature reaction as a reactance:** $E_{ar}=-jX_{ar}I_a$, so $X_s=X_{ar}+X_l$.
- **Tests:** $Z_s=E_{oc}/I_{sc}$ at the same $I_f$ (unsaturated, from the air-gap line); SCC is a straight line; SCR $=I_{f1}/I_{f2}=1/X_s$ (sat.). MMF: $F_f^2=F_1^2+F_a^2+2F_1F_a\sin\phi$ (lagging); Potier: $X_l=b/I_a$, $a$ = armature-reaction field current.
- **Salient pole:** $E_q'=V+jX_qI$ gives $\delta$; $E_f=|E_q'|+(X_d-X_q)I_d$.
- **Two alternators out of step by $\alpha$:** $E_R=2E\sin(\alpha/2)$, $I_s=E_R/2Z_s$, $P_s=\dfrac{E^2}{2Z_s}\sin\alpha$ per phase.
- **Motor:** $E_f=V-jX_sI$; speed fixed, $\delta$ rises with load; constant power puts the $I$ tip on a vertical line and the $E_f$ tip on a horizontal line, giving the V-curves. Over-excited motor on no load is a synchronous condenser. $Q_m=P\tan\phi-P_1\tan\phi_1$ for power-factor correction.
- **Sudden short circuit:** $I''=E/X_d''$, $I'=E/X_d'$, $I=E/X_d$; DC offset up to twice the peak of the AC component.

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
