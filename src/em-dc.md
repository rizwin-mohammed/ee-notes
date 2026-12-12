# DC machines

## EMF and torque

:::derive Derivation
A conductor cuts $P\phi$ webers per revolution in $60/N$ seconds, so its average emf is $P\phi N/60$. With $Z$ conductors in $A$ parallel paths there are $Z/A$ in series.
:::

:::result
$$E=\frac{P\phi ZN}{60A}=K_a\phi\,\omega,\qquad T=K_a\phi I_a,\qquad K_a=\frac{PZ}{2\pi A}$$
:::

Lap winding $A=mP$ (high current); wave winding $A=2m$ (high voltage).

Generator: $E=V+I_aR_a+V_{br}$. Motor: $V=E+I_aR_a+V_{br}$.

$$N\propto\frac{V-I_aR_a}{\phi}$$

## Armature reaction and commutation

Armature mmf is at right angles to the field (cross-magnetising): it distorts the flux, shifts the neutral plane, and with saturation reduces total flux. Brush shift adds a demagnetising part.

With $\theta_m$ mechanical brush shift: demagnetising AT/pole $=ZI_c\theta_m/360$, cross AT/pole $=ZI_c\left(\dfrac1{2P}-\dfrac{\theta_m}{360}\right)$, where $I_c=I_a/A$.

- **Compensating winding** (in pole faces, in series with armature) cancels armature mmf under the poles.
- **Interpoles** (in series) cancel reactance voltage $L\,2I_c/T_c$ in the coil being commutated.

## Generator characteristics

**Self-excitation** of a shunt generator needs: residual flux, correct field connection, field resistance below the **critical resistance**, and speed above the critical speed.

External characteristic: separately excited falls slightly; shunt falls more; series rises; cumulative compound can be flat, under or over.

## Motor characteristics and speed control

{{fig:dcchar|Shunt and series motors.}}

| Motor | Behaviour | Use |
|---|---|---|
| Shunt | nearly constant speed | lathes, fans |
| Series | high starting torque, $T\propto I_a^2$; **runs away on no load** | traction, cranes |
| Compound | in between | presses, rolling mills |

| Method | Speed range | Nature |
|---|---|---|
| Armature voltage / resistance | below base speed | constant torque |
| Field weakening | above base speed | constant power |
| Ward-Leonard or converter | both directions, smooth | four-quadrant |

**Starting:** at rest $E=0$, so $I_a=V/R_a$ is very large; starters add resistance. **Braking:** regenerative ($E>V$), dynamic (supply removed, resistor across armature), plugging (supply reversed; current $(V+E)/R$).

## Losses, efficiency and tests

:::result
Maximum efficiency when variable loss = constant loss. Maximum mechanical power developed when $E=V/2$.
:::

- **Swinburne:** no-load test, only for constant-flux machines; ignores stray load loss.
- **Hopkinson:** two identical machines back to back at full load.
- **Retardation:** finds rotational loss from $J\omega\,d\omega/dt$. **Field's test:** series machines.

## Practice numericals

**1.** A 230 V shunt motor, $R_a=0.5$ Ω, runs at 1000 rpm taking $I_a=20$ A. A 2 Ω resistor is added at the same torque. New speed?

:::answer
$E_1=220$, $E_2=230-20\times2.5=180$. $N=1000\times180/220=818$ rpm.
:::

**2.** A series motor takes 20 A at 1000 rpm, 240 V, total resistance 1 Ω. Torque is doubled; flux unsaturated. Find current and speed.

:::answer
$I=20\sqrt2=28.28$ A. $N=1000\times\dfrac{(240-28.28)/28.28}{220/20}=681$ rpm.
:::

**3.** 4-pole lap armature, 720 conductors, 0.02 Wb, 1000 rpm. Find emf.

:::answer
$0.02\times720\times1000/60=240$ V ($P=A$).
:::

## Interview questions

**Why never start a series motor without load?**

:::answer
Current and flux become very small, so speed must rise dangerously to build the back emf.
:::
