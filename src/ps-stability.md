# Stability

Stability is the ability of the system to stay in synchronism and at acceptable voltage and frequency after a disturbance. It is studied as **rotor angle**, **voltage** and **frequency** stability.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $H$ | inertia constant (MJ/MVA) |
| $M=GH/180f$ | angular momentum (MJ·s per electrical degree) |
| $\delta$ | rotor angle in electrical degrees or radians as stated |
| $P_m$, $P_e$, $P_{max}=EV/X$ | mechanical input, electrical output, peak |
| $\delta_{cr}$, $t_{cr}$ | critical clearing angle and time |

## The idea first

The rotor is a mass hung on an electrical spring. A disturbance weakens the spring for a moment and the rotor speeds up; stability is whether the energy it gained can be given back before it passes the point of no return.

## Swing equation

:::derive Derivation
1. Rotor: $J\,d^2\theta_m/dt^2=T_m-T_e$
2. Write $\theta_m=\omega_{sm}t+\delta_m$
3. Multiply by $\omega_m\approx\omega_{sm}$ to get power
4. Define $H=\dfrac{\tfrac12J\omega_{sm}^2}{S}$
5. Divide by rating $S$
:::

:::result
$$\frac{2H}{\omega_s}\frac{d^2\delta}{dt^2}=\frac{H}{\pi f}\frac{d^2\delta}{dt^2}=P_m-P_e\quad\text{(pu, δ in radians)}$$
With δ in electrical degrees: $\dfrac{H}{180f}\dfrac{d^2\delta}{dt^2}$.
:::

- $M=SH/180f$ MJ·s/elec. degree.
- Machines swinging together: $H_{eq}=\sum H_iS_i/S_{base}$.
- Two areas: $H_{eq}=\dfrac{H_1H_2}{H_1+H_2}$ on a common base.

## Power-angle curve

$$P_e=\frac{EV}{X}\sin\delta$$

For a salient-pole machine: $P_e=\dfrac{EV}{X_d}\sin\delta+\dfrac{V^2}{2}\left(\dfrac1{X_q}-\dfrac1{X_d}\right)\sin2\delta$. The second term is reluctance power.

## Steady-state stability

Linearise about $\delta_0$:

:::derive Derivation
1. Swing equation at $\delta_0+\Delta\delta$
2. $P_e\approx P_{e0}+P_s\Delta\delta$
3. $P_s=dP_e/d\delta=P_{max}\cos\delta_0$
4. $\dfrac{2H}{\omega_s}\Delta\ddot\delta+P_s\Delta\delta=0$
5. Oscillates at $\omega_n=\sqrt{\omega_sP_s/2H}$
:::

:::result
Stable if $P_s>0$ (δ₀ < 90°). Natural frequency
$$\omega_n=\sqrt{\frac{\omega_sP_s}{2H}}\ \text{rad/s}$$
typically 0.5–2 Hz.
:::

Improve the limit: raise $E$ (excitation) or reduce $X$ (parallel lines, bundling, series capacitors).

## Transient stability: equal area criterion

{{fig:pdelta|Accelerating area A1 must not exceed the available decelerating area A2.}}

:::derive Derivation
1. Multiply swing equation by $2\,d\delta/dt$
2. Integrate
3. $\left(\dfrac{d\delta}{dt}\right)^2=\dfrac{\omega_s}{H}\displaystyle\int_{\delta_0}^{\delta}(P_m-P_e)\,d\delta$
4. Stable: speed deviation returns to zero
5. So net area must be zero
:::

With pre-fault $P_1$, during-fault $P_2=r_1P_1$, post-fault $P_3=r_2P_1$ (peak values):

:::result Critical clearing angle
$$\cos\delta_{cr}=\frac{P_m(\delta_{max}-\delta_0)+P_{3}\cos\delta_{max}-P_{2}\cos\delta_0}{P_{3}-P_{2}},\qquad\delta_{max}=\pi-\sin^{-1}\frac{P_m}{P_{3}}$$
Angles in radians.
:::

**Special case**, no power transfer during the fault and line restored ($P_2=0$, $P_3=P_1$): $\cos\delta_{cr}=(\pi-2\delta_0)\sin\delta_0-\cos\delta_0$, and

$$t_{cr}=\sqrt{\frac{4H(\delta_{cr}-\delta_0)}{\omega_sP_m}}$$

The closed form for $t_{cr}$ exists only when $P_e=0$ during the fault, because acceleration is then constant.

**Sudden load increase** from $P_0$ to $P_1$: maximum swing $\delta_2$ satisfies $P_1(\delta_2-\delta_0)=P_{max}(\cos\delta_0-\cos\delta_2)$.

**To improve transient stability:** fast breakers, auto-reclosing, single-pole tripping, fast excitation, fast valving, braking resistors, higher inertia, series compensation, more parallel circuits.

## Numerical solution

For multi-machine systems the swing equations are integrated step by step (point-by-point, modified Euler, Runge–Kutta). Point-by-point:

$$\Delta\delta_n=\Delta\delta_{n-1}+\frac{(\Delta t)^2}{M}P_{a,n-1}$$

## Excitation and power system stabiliser

A fast high-gain AVR raises synchronising torque but can **reduce damping** at heavy load over long lines, causing low-frequency oscillations. A **PSS** adds a signal from speed or power, through washout and lead-lag blocks, so that the extra torque is in phase with speed deviation.

Oscillation modes: local (0.8–2 Hz), inter-area (0.1–0.8 Hz), torsional (subsynchronous).

## Machine model: Park's transformation

Stator inductances of a salient machine vary with rotor position. Transforming to axes fixed on the rotor makes them constant.

$$\begin{bmatrix}i_d\\i_q\\i_0\end{bmatrix}=\frac23\begin{bmatrix}\cos\theta&\cos(\theta-120^\circ)&\cos(\theta+120^\circ)\\-\sin\theta&-\sin(\theta-120^\circ)&-\sin(\theta+120^\circ)\\\tfrac12&\tfrac12&\tfrac12\end{bmatrix}\begin{bmatrix}i_a\\i_b\\i_c\end{bmatrix}$$

In balanced steady state $i_d,i_q$ are DC and $i_0=0$.

## Voltage stability

:::derive Two-bus limit
1. $P=\dfrac{EV}{X}\sin\delta$
2. Unity pf load: $0=\dfrac{EV}{X}\cos\delta-\dfrac{V^2}{X}$
3. So $V=E\cos\delta$
4. Substitute: $P=\dfrac{E^2}{2X}\sin2\delta$
:::

:::result
$$P_{max}=\frac{E^2}{2X}\quad\text{at }\delta=45^\circ,\;V=E/\sqrt2$$
:::

{{fig:pvcurve|P–V (nose) curve.}}

Near the nose the Jacobian becomes singular. Collapse is driven by reactive shortage, induction motor stalling, tap changers restoring load voltage, and generator over-excitation limiters. Remedies: reactive reserve near loads, SVC or STATCOM, blocking tap changers, under-voltage load shedding.

## Combining inertias

$M=GH/180f$ with $G$ the MVA rating. On a common base:

- machines **swinging together** (coherent): $H_{eq}=\sum H_iG_i/G_{base}$, inertias add;
- two machines or groups swinging **against** each other: $M_{eq}=\dfrac{M_1M_2}{M_1+M_2}$, like resistors in parallel.

## Improving stability: what to do and why it works

Two equations explain every measure:

$$\frac{2H}{\omega_s}\ddot\delta=P_m-P_e,\qquad P_e=\frac{EV}{X}\sin\delta$$

Stability improves if the rotor **accelerates less** during the fault (small $A_1$) or has **more retarding area** left afterwards (large $A_2$).

{{fig:pdelta|Keep A1 small and the available A2 large.}}

| Measure | Acts on | Why it helps |
|---|---|---|
| Higher inertia $H$ | $\ddot\delta$ | angle grows more slowly, so it is smaller when the breaker opens |
| Faster breakers | $A_1$ | less time accelerating |
| Higher voltage level | $P_{max}$ | $\delta_0$ for the same load is smaller |
| Lower $X$: parallel lines, bundled conductors | $P_{max}$ | as above |
| Series capacitors | $X-X_C$ | $P_{max}$ rises by $1/(1-k)$ |
| Fast excitation | $E$ | raises the post-fault curve within the first swing |
| Single-pole tripping | fault-period curve | the two healthy phases keep carrying power |
| Auto-reclosing | post-fault curve | most line faults are transient; restoring the line enlarges $A_2$ |
| Braking resistor | $P_e$ | switched at the generator to absorb surplus power |
| Fast valving | $P_m$ | reduces the input itself |
| Neutral resistance | fault-period $P_e$ | loss in the resistor loads the generator during earth faults |
| Generator tripping, load shedding | balance | restores $P_m\approx P_e$ in each area |
| HVDC or FACTS modulation | $P_e$ | changes the power flow in step with the swing |

:::derive Why inertia and clearing time matter
1. During fault $P_e=0$: $\ddot\delta=\omega_sP_m/2H$
2. Integrate twice
3. $\Delta\delta=\dfrac{\omega_sP_m}{4H}t^2$
4. Angle falls as $1/H$, rises as $t^2$
5. Halving clearing time beats doubling inertia
:::

:::derive Why lower reactance matters
1. $\delta_0=\sin^{-1}(P_mX/EV)$
2. Smaller $X$ gives smaller $\delta_0$
3. And larger $\delta_{max}=\pi-\delta_0$
4. So more room to swing
:::

## Key points

- $H$ = stored energy/rating (MJ/MVA); $M=GH/(\pi f)$ (MJ·s/elec rad).
- Coherent machines: $H_{eq}=\sum H_iG_i/G_{base}$. Two swinging machines: $M=M_1M_2/(M_1+M_2)$.
- Steady-state limit at $\delta=90^\circ$; synchronising coefficient $dP/d\delta=P_{max}\cos\delta$.
- Transient limit < steady-state limit.
- Natural frequency $f_n=\dfrac1{2\pi}\sqrt{\dfrac{\pi fP_{max}\cos\delta_0}{H}}$.
- Equal area criterion applies to one machine-infinite bus or two machines only.
- Critical clearing angle is an angle; critical clearing time follows from the swing equation.

## Scaling and proportionality

| Change | Effect |
|---|---|
| $H$ doubled | $t_{cr}\times\sqrt2$ |
| $X$ reduced | $P_{max}$ and margin rise |
| natural frequency | $\propto\sqrt{P_{max}\cos\delta_0/H}$ |

## Practice numericals

**1.** 50 Hz, $H=5$ s, $P_{max}=2$ pu, $P_m=1$ pu. Find natural frequency of small oscillations.

:::answer
$\delta_0=30^\circ$, $P_s=2\cos30^\circ=1.732$. $\omega_n=\sqrt{314.16\times1.732/10}=7.38$ rad/s $=1.17$ Hz.
:::

**2.** Same machine, a fault makes $P_e=0$; line is restored on clearing. Find $\delta_{cr}$ and $t_{cr}$.

:::answer
$\delta_0=0.5236$ rad. $\cos\delta_{cr}=(\pi-1.047)(0.5)-0.866=0.181$, $\delta_{cr}=79.6^\circ=1.389$ rad. $t_{cr}=\sqrt{4\times5\times0.866/314.16}=0.235$ s.
:::

**3.** A 100 MVA machine with $H=4$ and a 300 MVA machine with $H=3$ swing together. Find $H$ on 100 MVA.

:::answer
$(400+900)/100=13$ s.
:::

## Change of speed and angle during a fault

With $P_e=0$ the acceleration is constant: $\alpha=P_m\omega_s/2H$ (elec rad/s²), so

$$\Delta\delta=\tfrac12\alpha t^2,\qquad\Delta\omega=\alpha t,\qquad N=N_s+\frac{60\,\Delta\omega}{2\pi\,(P/2)}$$

## Dynamics of hunting

:::derive Small oscillations of a round-rotor machine
1. $M\ddot\delta+D\dot\delta+P_{max}\sin\delta=P_m$
2. Linearise about $\delta_0$
3. $M\Delta\ddot\delta+D\Delta\dot\delta+P_s\Delta\delta=0$
4. $s=\dfrac{-D\pm\sqrt{D^2-4MP_s}}{2M}$
:::

:::result
Damped oscillation if $D>0$ and $P_s>0$. Unstable if $P_s<0$ (δ₀ > 90°) or if the net damping is negative.
:::

Causes: sudden load or excitation changes, pulsating prime-mover or load torque. Effects: current and power swings, mechanical stress, possible loss of synchronism. Cure: damper windings (induction-motor action), flywheels, PSS.

## Past exam questions (worked)

<span class="tag">IES 2014</span> A 500 MVA, 20 kV, 60 Hz, 4-pole generator with $H=6$ delivers 1.0 pu. A fault reduces output to zero. Find the acceleration, and speed and angle change after 15 cycles.

:::answer
$\alpha=1.0\times376.99/12=31.42$ elec rad/s² $=1800$ elec °/s². $t=0.25$ s. $\Delta\delta=56.25^\circ$. $\Delta\omega=450$ elec °/s $=37.5$ mechanical rpm, so $N=1837.5$ rpm.
:::

<span class="tag">IES 2015</span> Pre-fault peak power is 5 pu with 2.5 pu being transmitted; peaks are 2 pu during and 4 pu after the fault. Find the critical clearing angle.

:::answer
$\delta_0=30^\circ$, $\delta_{max}=180^\circ-\sin^{-1}(2.5/4)=141.3^\circ$.
$\cos\delta_{cr}=\dfrac{2.5(1.943)+4\cos141.3^\circ-2\cos30^\circ}{4-2}\approx0.001$, so $\delta_{cr}\approx90^\circ$.
:::

<span class="tag">IES 2013</span> A generator sends 2000 MW (base 1000 MVA) to an infinite bus through $X=0.1$ pu, both voltages 1 pu. Find the reactive power at the infinite bus.

:::answer
$\sin\delta=0.2$. $Q_r=(\cos\delta-1)/X=-0.202$ pu: the bus **supplies** 202 MVAr into the line, and by symmetry so does the generator.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. A 100 MVA, 50 Hz machine has $H=5$ MJ/MVA. Stored energy and acceleration for 20 MW unbalance?

:::answer
500 MJ; $180\times50\times20/500=360$ electrical degrees/s².
:::

**Q.** <span class="tag">IES</span> Practice. $E=1.2$, $V=1$, $X=0.6$ pu, $P_m=1$ pu. Initial angle?

:::answer
$P_{max}=2$, $\delta_0=30^\circ$.
:::

## Interview questions

**Why is δ limited to well below 90° in practice?**

:::answer
To keep a margin for disturbances; synchronising power falls as δ approaches 90°.
:::

**Limitations of the equal area criterion?**

:::answer
It applies to one machine against an infinite bus (or two machines), assumes constant mechanical power and voltage behind transient reactance, and ignores damping.
:::

**Why does fast clearing help?**

:::answer
It limits the accelerating area and leaves more angle for deceleration.
:::

**Why can single-pole reclosing help?**

:::answer
The two healthy phases keep transferring power during the dead time.
:::

**Why is transient stability limit below steady-state limit?**

:::answer
A sudden disturbance makes the rotor overshoot, so part of the margin must be kept for the swing.
:::
