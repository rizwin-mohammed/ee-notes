# Synchronous machines

## EMF equation

:::derive
One full-pitch coil: average EMF per conductor $=$ flux cut per second $=P\phi N/60=2f\phi$. A turn has two conductors: $4f\phi$. RMS $=1.11\times4f\phi=4.44f\phi$ per turn. Multiply by turns per phase, then reduce by $k_p$ (coil sides not $180^\circ$ apart) and $k_d$ (coils spread in adjacent slots).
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

## Winding factors

Slot angle $\beta=180^\circ/(\text{slots per pole})$; with $m$ slots per pole per phase, the phase spread is $\psi=m\beta$.

:::derive Distribution factor
The $m$ coil EMFs are equal phasors $n\beta$ apart for the $n$th harmonic. The chord of their sum divided by the sum of chords gives $\sin(nm\beta/2)/(m\sin(n\beta/2))$. For a smooth (uniform) spread it becomes arc and chord.
:::

:::result
$$k_d=\frac{\sin(nm\beta/2)}{m\sin(n\beta/2)}\approx\frac{\sin(n\psi/2)}{n\psi/2\ (\text{rad})},\qquad k_p=\cos\frac{n\alpha}{2}$$
:::

| Machine / spread ψ | Fundamental $k_d$ (uniform) |
|---|---|
| single phase, 180° | 0.637 |
| two phase, 90° | 0.900 |
| three phase narrow, 60° | 0.955 |
| three phase wide, 120° | 0.827 (and $k_{d3}=0$) |

Re-connecting from 120° to 60° spread raises the kVA by $0.955/0.827=1.15$.

**Chording** by $\alpha$ removes harmonic $n$ when $n\alpha=180^\circ$: $\alpha=60^\circ$ kills the 3rd, $36^\circ$ the 5th, $25.7^\circ$ the 7th. A common compromise is $\alpha=30^\circ$ (5/6 pitch): 5th and 7th fall to $\cos75^\circ=0.26$ of their full-pitch value while the fundamental keeps 0.97.

Star or delta connection keeps triplen harmonics out of the **line** voltage (in delta they circulate inside).

## Where the field is, and relative speeds

The working field is the same whichever member carries the armature. With the field on the stator and armature on the rotor, the air-gap field is stationary in space and rotates at $-N_s$ as seen from the rotor. Large machines put the armature on the stator: easier insulation and cooling, no slip rings for load current.

## Reactance facts

- In a cylindrical-rotor machine the negative-sequence reactance is about equal to the subtransient reactance (more generally $X_2\approx(X_d''+X_q'')/2$).
- Zero-sequence reactance depends strongly on the **coil pitch**.
- Large, low-speed drives (roughly above 300 kW) often favour synchronous motors over induction motors: better pf and efficiency.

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

## Interview questions

**Why is the armature on the stator?**

:::answer
High voltage and current are easier to insulate and tap from a stationary winding; only the low-power field needs slip rings.
:::
