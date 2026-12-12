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

## Interview questions

**Why is the armature on the stator?**

:::answer
High voltage and current are easier to insulate and tap from a stationary winding; only the low-power field needs slip rings.
:::
