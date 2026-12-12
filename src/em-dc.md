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

## Build-up of a shunt generator: what happens if…

| Change | Builds up? |
|---|---|
| Rotation reversed | No: field current now opposes residual flux |
| Field connections reversed | No |
| Residual magnetism reversed | Yes, with reversed polarity |
| Rotation **and** field connections reversed | Yes, with reversed polarity |
| Field resistance above critical, or speed below critical | No (only a small residual voltage) |

**Why laminate the poles when the field is DC?** The rotating armature slots make the air-gap flux pulsate at the pole face, inducing eddy currents there.

## Fan loads and coupled series motors

For a fan $T\propto N^2$. For an unsaturated series motor $T\propto I^2$, so $I\propto N$. Then use $N\propto E/I$.

For two machines on one shaft, write each back EMF as $E_k=c_kNI$, using its own test data to find $c_kI$, and add the EMFs of machines in series.

## Past exam questions (worked)

<span class="tag">IES 2013</span> A 220 V shunt motor takes 20 A at 2500 rpm; $R_a=0.4$ Ω, $R_{sh}=176$ Ω. A 0.1 Ω series winding makes it long-shunt differential compound, changing flux by 11% at the same torque. Find the new speed.

:::answer
$I_a=18.75$ A, new $I_a=18.75/0.89=21.07$ A. $E_1=212.5$ V, $E_2=220-21.07(0.5)=209.5$ V. $N_2=2500\times\dfrac{209.5}{212.5}\times\dfrac1{0.89}=2769$ rpm.
:::

<span class="tag">IES 2013</span> Two series motors, total resistance 0.36 Ω each, run at 700 and 750 rpm taking 50 A at 500 V. Coupled and connected in series on 500 V, drawing 50 A, find the speed.

:::answer
Each $E=482$ V at its own speed. $482N\left(\dfrac1{700}+\dfrac1{750}\right)=500-36$, so $N=348.5$ rpm.
:::

<span class="tag">IES 2016</span> A 240 V series motor takes 40 A at rated output, 1500 rpm; resistance 0.3 Ω. Find the added resistance for rated torque at starting and at 1000 rpm.

:::answer
Rated torque means 40 A. Start: $240/40-0.3=5.7$ Ω. At 1000 rpm: $E=228\times2/3=152$ V, $R=(240-152)/40-0.3=1.9$ Ω.
:::

<span class="tag">IES 2016</span> A 220 V series motor driving a fan takes 25 A at 300 rpm; $R_a=0.6$ Ω, $R_{se}=0.4$ Ω. Find fan power, torque, and the resistance for 200 rpm.

:::answer
$E=195$ V, $P=4875$ W, $T=155$ N·m. At 200 rpm $I=25\times\tfrac23=16.67$ A and $E=195\times\tfrac23\times\tfrac23=86.7$ V. $R=(220-86.7)/16.67-1=7$ Ω. Power $=1444$ W.
:::

## Interview questions

**Why never start a series motor without load?**

:::answer
Current and flux become very small, so speed must rise dangerously to build the back emf.
:::
