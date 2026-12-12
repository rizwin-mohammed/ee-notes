# Synchronous machines

## EMF equation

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
