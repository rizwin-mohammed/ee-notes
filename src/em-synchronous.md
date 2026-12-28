# Synchronous machines

> Step-by-step derivations with figures: [textbook detail page](em-synchronous-detail.html).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $E_f$, $V$ | excitation EMF, terminal phase voltage |
| $X_s$; $X_d,X_q$ | synchronous reactance; direct and quadrature axis values |
| $\delta$ | load (power) angle between $E_f$ and $V$ |
| $\phi$ | power-factor angle |
| $k_p,k_d$ | pitch and distribution factors |

Generator convention: $E_f=V+I_a(R_a+jX_s)$. Motor: $V=E_f+I_a(R_a+jX_s)$. Per phase.

## The idea first

A DC-excited rotor drags a field round at exactly the speed of the stator field. The two fields lock like magnets joined by a spring; the stretch of the spring is the load angle, and it grows with load until the lock breaks.

## EMF equation

:::derive
1. EMF per conductor = flux cut per second $=P\phi N/60=2f\phi$
2. One turn has two conductors: $4f\phi$
3. RMS $=1.11\times4f\phi=4.44f\phi$
4. Multiply by turns per phase $T$
5. Multiply by $k_p$ (short pitch) and $k_d$ (distribution)
:::

:::result
$$E_{ph}=4.44\,k_w\,f\,\phi\,T_{ph},\qquad k_w=k_pk_d$$
$$k_p=\cos\frac{\epsilon}{2},\qquad k_d=\frac{\sin(m\beta/2)}{m\sin(\beta/2)}$$
:::

$\epsilon$ is the short-pitch angle, $\beta$ the slot angle, $m$ slots per pole per phase. For harmonic $n$ replace angles by $n$ times; chording by $180^\circ/n$ removes the $n$th harmonic.

Salient pole: hydro, low speed. Cylindrical: turbo, 2 or 4 poles.

## Armature reaction

| Load current | Effect on field |
|---|---|
| unity pf | cross-magnetising |
| zero pf lagging | demagnetising |
| zero pf leading | magnetising |

For a motor the lagging and leading effects swap. $X_s=X_l+X_{ar}$.

## Phasor equation and regulation

$$\text{Generator: }E=V+I_a(R_a+jX_s),\qquad\text{Motor: }E=V-I_a(R_a+jX_s)$$

$$E=\sqrt{(V\cos\phi+I_aR_a)^2+(V\sin\phi\pm I_aX_s)^2},\qquad\text{VR}=\frac{E-V}{V}$$

| Method | Name | Result |
|---|---|---|
| EMF | synchronous impedance | pessimistic (too high) |
| MMF | ampere-turn | optimistic (too low) |
| ZPF | Potier | separates leakage and armature reaction |
| ASA | — | includes saturation, best for general use |

**Short-circuit ratio** $=\dfrac{I_f\text{ for rated voltage (OC)}}{I_f\text{ for rated current (SC)}}=\dfrac1{X_{s,pu,sat}}$. High SCR: better stability and regulation, larger and costlier machine.

## Power and salient poles

$$P=\frac{EV}{X_s}\sin\delta,\qquad Q=\frac{EV\cos\delta-V^2}{X_s}\quad(\text{per phase})$$

Two-reaction theory: $\;\tan\psi=\dfrac{V\sin\phi+I_aX_q}{V\cos\phi+I_aR_a}$, $\;\delta=\psi-\phi$ (lagging generator). **Slip test** finds $X_d$ and $X_q$.

## Parallel operation

Match voltage, frequency, phase sequence and phase at closing (dark lamp or synchroscope). On an infinite bus: **excitation controls Q**; **prime-mover input controls P**.

Synchronising power $P_{sy}=\dfrac{EV}{X_s}\cos\delta$ per electrical radian.

## Synchronous motor

Not self-starting; started by damper bars or a pony motor.

{{fig:vcurve|V-curves. Minimum current on each curve is unity pf.}}

Over-excited motor draws leading current; on no load it is a **synchronous condenser**. **Hunting** is damped by damper windings.

## Why the winding shape removes harmonics

The air-gap flux is never a perfect sine. Its $n$th space harmonic has $n$ times as many poles, so **every electrical angle is $n$ times larger** for it. An angle that hardly disturbs the fundamental can be a large angle, even a full reversal, for a harmonic. That single idea explains pitch, distribution and skew.

Harmonics are unwanted because they distort the voltage, add copper and iron loss, produce torque ripple and noise, and interfere with communication lines.

### 1. Short pitching (chording)

{{fig:chord|The two sides of a coil, as EMF phasors.}}

A full-pitch coil has its sides one pole pitch apart, so their EMFs add directly. Shorten the span by $\alpha$ and the phasors differ by $\alpha$ for the fundamental but $n\alpha$ for harmonic $n$.

:::derive Pitch factor
1. Two coil-side EMFs, each $E$, at angle $n\alpha$
2. Resultant $=2E\cos(n\alpha/2)$
3. Full pitch resultant $=2E$
4. Ratio: $k_{pn}=\cos(n\alpha/2)$
:::

:::result
$$k_{pn}=\cos\frac{n\alpha}{2},\qquad\text{harmonic }n\text{ vanishes when }n\alpha=180^\circ$$
:::

$\alpha=60^\circ$ kills the 3rd, $36^\circ$ the 5th, $25.7^\circ$ the 7th. It also shortens the end connections, saving copper. The price is a slightly lower fundamental.

### 2. Distribution

Coils of one phase sit in neighbouring slots, so their EMFs are not in phase: $\beta$ apart for the fundamental and $n\beta$ apart for harmonic $n$. The fundamental phasors are still almost in line, while the harmonic phasors fan out and largely cancel.

:::derive Distribution factor
1. $m$ equal phasors, $n\beta$ apart, are chords of one circle
2. One chord $=2R\sin(n\beta/2)$
3. Their vector sum $=2R\sin(nm\beta/2)$
4. Divide sum by $m$ chords
5. $k_{dn}=\dfrac{\sin(nm\beta/2)}{m\sin(n\beta/2)}$
:::

:::result
$$k_{dn}=\frac{\sin(nm\beta/2)}{m\sin(n\beta/2)}\approx\frac{\sin(n\psi/2)}{n\psi/2\ (\text{rad})},\qquad\psi=m\beta$$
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

### 3. Slot harmonics and fractional-slot windings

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

### 4. Other measures

- **Skewing** by angle $\sigma$: $k_{sk}=\dfrac{\sin(n\sigma/2)}{n\sigma/2}$. A skew of one slot pitch suppresses slot harmonics.
- **Pole shaping** (chamfered tips, non-uniform gap) makes the flux wave itself more sinusoidal.
- **Damper windings and a larger air gap** reduce flux ripple.
- **Star connection** removes triplen harmonics from line voltage.

## Where the field is, and relative speeds

The working field is the same whichever member carries the armature. With the field on the stator and armature on the rotor, the air-gap field is stationary in space and rotates at $-N_s$ as seen from the rotor. Large machines put the armature on the stator: easier insulation and cooling, no slip rings for load current.

## Reactance facts

- In a cylindrical-rotor machine the negative-sequence reactance is about equal to the subtransient reactance (more generally $X_2\approx(X_d''+X_q'')/2$).
- Zero-sequence reactance depends strongly on the **coil pitch**.
- Large, low-speed drives (roughly above 300 kW) often favour synchronous motors over induction motors: better pf and efficiency.

## Regulation methods compared

| Method | Data | Treats armature reaction as | Regulation found |
|---|---|---|---|
| EMF (synchronous impedance) | OCC, SCC | a reactance drop | pessimistic (too high) |
| MMF (ampere-turn) | OCC, SCC | a field MMF | optimistic (too low) |
| ZPF (Potier) | OCC, SCC, zero-pf curve | separates leakage reactance and reaction MMF | most accurate for cylindrical rotors |
| two-reaction | $X_d,X_q$ | resolved into d and q | needed for salient poles |

**Short-circuit ratio** = field current for rated voltage on open circuit ÷ field current for rated current on short circuit $=1/X_{s,pu}$ (saturated). High SCR: bigger, costlier machine with a longer air gap, better stability and regulation, higher fault current. Turbo-alternators: about 0.5–0.7; hydro: about 1–1.5.

**Slip test:** rotor driven near synchronous speed, field open, reduced balanced voltage on the stator. $X_d=V_{max}/I_{min}$, $X_q=V_{min}/I_{max}$.

## Synchronising and hunting

Conditions: same phase sequence, voltage, frequency and phase. Damper bars give induction torque that damps oscillation about $\delta$, start a synchronous motor, and reduce negative-sequence heating.

Synchronising power per phase $P_{sy}=\dfrac{E_fV}{X_s}\cos\delta$ per electrical radian. Natural hunting frequency $f_n=\dfrac1{2\pi}\sqrt{\dfrac{K_s}{J_m}}$ with $K_s$ the synchronising torque per mechanical radian and $J_m$ the inertia.

## Key points: harmonics

- $n$th harmonic EMF $=4.44\,(nf)\,\phi_nT\,k_{pn}k_{dn}$.
- Even harmonics are absent when positive and negative half-poles are identical.
- Triplens are co-phasal: absent from line voltage in star; circulate inside a delta.
- To remove harmonic $n$ by chording, coil span $=180^\circ(1-1/n)$ (or $1+1/n$): 4/5 pitch for the 5th, 6/7 for the 7th.
- Slot (tooth) harmonic orders $=2S'\pm1=6q\pm1$, $S'$ = slots per pole.
- Pitch and distribution **cannot** reduce slot harmonics: their winding factor equals that of the fundamental.
- Remove or reduce slot harmonics by: skewing (about one slot pitch), fractional-slot winding, semi-closed or closed slots, more slots per pole (raises the order, lowers amplitude), damper bars at a different pitch.
- Skew factor $k_{sk}=\sin(n\sigma/2)/(n\sigma/2)$; it is exactly zero when $n\sigma=360^\circ$.

## Key points: machine and operation

- $N_s=120f/P$. Salient pole: low speed, hydro, many poles, large diameter. Cylindrical: 2 or 4 poles, turbo, long rotor.
- Armature reaction, generator: UPF cross-magnetising; zero pf lagging demagnetising; zero pf leading magnetising. Motor: reverse for lag and lead.
- SCR $=\dfrac{I_f\ \text{for rated voltage on OC}}{I_f\ \text{for rated current on SC}}\approx1/X_s(\text{saturated, pu})$. High SCR: more stable, better regulation, larger and costlier.
- Regulation estimates: EMF method highest (pessimistic), MMF lowest (optimistic), Potier (ZPF) closest.
- Slip test gives $X_d=V_{max}/I_{min}$ and $X_q=V_{min}/I_{max}$.
- Salient power: $P=\dfrac{EV}{X_d}\sin\delta+\dfrac{V^2}{2}\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\sin2\delta$; maximum at $\delta<90^\circ$.
- Parallel operation: same voltage, frequency, phase sequence and phase.
- On an infinite bus: excitation changes reactive power; prime-mover input changes active power.
- Motor: over-excited draws leading current. It is not self-starting; dampers start it and stop hunting.

## Salient-pole power, V-curves and slip test: finer points

$$P=\frac{E_fV_t}{X_d}\sin\delta+\frac{V_t^2}{2}\left(\frac1{X_q}-\frac1{X_d}\right)\sin2\delta$$

- The second term is **reluctance power**: it exists even with $E_f=0$ and peaks at $\delta=45^\circ$. The total therefore peaks below $90^\circ$.
- **V-curve:** $I_a$ against $I_f$. **Inverted V-curve:** pf against $I_f$, peaking at unity.
- Over-excited motor: leading pf, supplies vars. Under-excited: lagging pf, absorbs vars.
- **Slip test:** field open, low applied voltage, rotor at a small slip.
- A higher SCR means a longer air gap, smaller $X_s$, more stability, lower regulation, **higher fault current** and higher cost.

## Scaling and proportionality

| On an infinite bus | Changes |
|---|---|
| more excitation | reactive power output (and current), $\delta$ falls; $P$ same |
| more prime-mover power | $P$ and $\delta$ rise |
| $E_f$ up 10% | $P_{max}$ up 10% |
| speed (hence $f$) on a stand-alone machine | $E_f\propto f\phi$ |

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
$m$ slots per pole per phase, $\beta$ slot angle (electrical), $\alpha$ the angle by which the coil span falls short of $180^\circ$ (the short-pitch angle). **Why:** $k_d$ is the ratio of the phasor sum of the $m$ coil emfs to their arithmetic sum; $k_p$ is the cosine of half the angle by which the two coil sides' emfs are out of phase.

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

## Rotating field and speed voltage

A coil of $N$ turns with flux linkage $N\Phi(t)\cos\omega t$ has

$$e=-N\frac{d\Phi}{dt}\cos\omega t+\omega N\Phi\sin\omega t$$

The first term is the **transformer EMF** (flux changing), the second the **speed (rotational) EMF** (motion). The speed EMF phasor lags the flux that produces it by 90°.

## Sudden three-phase short circuit

Each phase current is a decaying AC part plus a DC offset that depends on the flux linkage at the instant of the fault (different in each phase).

$$i_{ac}(t)=E\left[\frac1{X_d}+\left(\frac1{X_d'}-\frac1{X_d}\right)e^{-t/T_d'}+\left(\frac1{X_d''}-\frac1{X_d'}\right)e^{-t/T_d''}\right]$$

- $X_d''$: armature leakage with field **and** damper currents opposing the flux change.
- $X_d'$: damper current has died, field still opposes.
- $X_d$: steady state, full armature reaction. $X_d''<X_d'<X_d$.
- $T_{do}'=L_f/R_f$ (armature open); $T_d'\approx T_{do}'X_d'/X_d$.

On steady short circuit armature reaction is almost fully demagnetising, so the resultant flux and hence **core loss are small**.

## V-curves and excitation

Armature current against field current is a V; its minimum is unity pf (**normal excitation**). Over-excited, the motor must draw a leading current whose armature reaction demagnetises, keeping the air-gap flux matched to the applied voltage.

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
**Why.** Draw the phasor $E'=V+jIX_q$ (the emf behind $X_q$). It lies along the quadrature axis, which fixes the power angle $\delta$. The $d$-axis component of the current $I_d$ flows through $X_d$, so the field emf (also on the $q$-axis) is $E=V\cos\delta+I_dX_d$.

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
**Reference equations:** $k_p=\cos\dfrac\alpha2$ with $\alpha=180^\circ-$ coil span; $k_d=\dfrac{\sin(m\beta/2)}{m\sin(\beta/2)}$.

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
