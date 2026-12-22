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
$E=\sqrt{0.8^2+(0.6+0.8)^2}=1.612$. VR $=61.2\%$.
:::

**2.** Find $k_d$ for 3 slots per pole per phase, $\beta=20^\circ$, and $k_p$ for coil span 160°.

:::answer
$k_d=\sin30^\circ/(3\sin10^\circ)=0.960$. $k_p=\cos10^\circ=0.985$.
:::

**3.** $E=1.5$, $V=1$, $X_s=1$ pu, $P=0.75$ pu. Find δ and Q.

:::answer
$\sin\delta=0.5$, $\delta=30^\circ$. $Q=1.5(0.866)-1=0.30$ pu delivered.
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
$I=2V\sin20^\circ/12=362$ A at 0.94 leading. $P=6.48$ MW, $Q=2.36$ MVAr **absorbed**.
For unity pf: $I=340$ A, $E=\sqrt{6351^2+(340\times12)^2}=7550$ V per phase, $\delta=32.7^\circ$.
:::

<span class="tag">IES 2013</span> A 44 MVA, 10.5 kV salient-pole generator, $X_d=1.83$ Ω, $X_q=1.21$ Ω, delivers rated load at 0.8 lagging. Find power and regulation.

:::answer
$I=2419$ A. $\tan\delta=\dfrac{IX_q\cos\phi}{V+IX_q\sin\phi}$, $\delta=16.7^\circ$. $I_d=I\sin(\delta+\phi)=1946$ A. $E=V\cos\delta+I_dX_d=9368$ V. $P=35.2$ MW, regulation $54.5\%$.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). $E_f=1.6$, $V=1$, $X_s=1.2$ pu. $\delta$ and $Q$ delivered at $P=0.8$.

:::answer
$\sin\delta=0.8\times1.2/1.6=0.6$, $\delta=36.87^\circ$. $Q=(E_fV\cos\delta-V^2)/X_s=(1.28-1)/1.2=0.233$ pu.
:::

**B.** <span class="tag">GATE</span> Practice. $X_d=1.0$, $X_q=0.6$, $E_f=1.5$, $V=1$, $\delta=30^\circ$. Power.

:::answer
$1.5\sin30+\tfrac12(1/0.6-1)\sin60=0.75+0.289=1.039$ pu.
:::

**C.** <span class="tag">PSC / KSEB</span> Practice. Pitch and distribution factors: coil span 150°, 2 slots per pole per phase, slot angle 30°.

:::answer
$k_p=\cos15^\circ=0.966$; $k_d=\sin30^\circ/(2\sin15^\circ)=0.966$.
:::

## Interview questions

**Why is the armature on the stator?**

:::answer
High voltage and current are easier to insulate and tap from a stationary winding; only the low-power field needs slip rings.
:::

**Why does an over-excited motor take leading current?**

:::answer
It has more rotor MMF than the flux needs, so the stator current must oppose the excess: it exports lagging vars.
:::

**Why is SCR related to stability?**

:::answer
High SCR means low $X_s$, so a larger $P_{max}$ and stiffer synchronising power.
:::
