# Stability

Stability is the ability of a power system to return to a steady operating state after a disturbance. Three different things can be lost: **synchronism** between machines (rotor-angle stability), **acceptable voltage** at the buses (voltage stability) and **frequency** (frequency stability). Each has its own time scale and its own cure, so the first job is to know which one you are dealing with.

{{fig:stabclass|The three kinds of stability sit on different time scales, so the models and remedies differ.}}

## Conventions and symbols

| Symbol | Meaning | Unit |
|---|---|---|
| $J$ | moment of inertia of rotor and turbine | kg·m² |
| $\theta_m$, $\omega_m$ | rotor mechanical angle and speed | rad, rad/s |
| $\omega_s$ | synchronous (electrical) speed, $2\pi f$ | rad/s |
| $\delta$ | rotor angle ahead of the synchronously rotating axis | rad or electrical degrees |
| $H$ | inertia constant = kinetic energy at rated speed / MVA rating | MJ/MVA = s |
| $M=GH/180f$ | angular momentum, $G$ = MVA rating | MJ·s per electrical degree |
| $P_m$, $P_e$ | mechanical input and electrical output | pu |
| $P_{max}=EV/X$ | peak of the power-angle curve | pu |
| $P_s=dP_e/d\delta$ | synchronising power coefficient | pu/rad |
| $\delta_{cr}$, $t_{cr}$ | critical clearing angle and time | rad, s |

## The idea first

Think of the rotor as a heavy flywheel connected to the grid by an elastic spring. The electrical output $P_e$ is the spring force and it depends on the angle $\delta$ the flywheel is twisted by. In steady state turbine push $P_m$ equals spring pull $P_e$, and the flywheel sits at a fixed twist $\delta_0$. A fault weakens the spring for a short time, so the turbine pushes harder than the spring pulls. The flywheel speeds up and the twist grows. Once the fault is cleared the spring is back, but the flywheel is now moving fast. **Stability is the question: can the spring stop the flywheel before the twist passes the point where the spring starts to weaken again?** Everything below is that story in equations.

## 1. Swing equation

### Why we need it
We need one equation that says how fast the rotor angle $\delta$ changes when $P_m\ne P_e$. It is Newton's law for rotation.

{{fig:swingfig|Rotor angle δ is measured from an axis that turns at synchronous speed. Turbine torque accelerates, electrical torque brakes.}}

:::derive Derivation of the swing equation, line by line
1. Newton for rotation: inertia × angular acceleration = net torque, $J\dfrac{d^2\theta_m}{dt^2}=T_m-T_e$ ($T_m$ turbine torque, $T_e$ electromagnetic braking torque, both in N·m).
2. $\theta_m$ grows steadily at synchronous speed even in normal running, so measure from a reference that turns at $\omega_{sm}$: $\theta_m=\omega_{sm}t+\delta_m$. The part that changes with the disturbance is $\delta_m$.
3. Differentiate twice: $\dfrac{d^2\theta_m}{dt^2}=\dfrac{d^2\delta_m}{dt^2}$ because $\omega_{sm}$ is constant. So $J\dfrac{d^2\delta_m}{dt^2}=T_m-T_e$.
4. Torque is awkward, power is what we know. Power = torque × speed, so multiply both sides by $\omega_m$: $J\omega_m\dfrac{d^2\delta_m}{dt^2}=P_m-P_e$.
5. During a swing the speed changes by only a few percent, so put $\omega_m\approx\omega_{sm}$: $J\omega_{sm}\dfrac{d^2\delta_m}{dt^2}=P_m-P_e$ (watts).
6. Define the inertia constant as kinetic energy at synchronous speed per MVA rating $S$: $H=\dfrac{\tfrac12J\omega_{sm}^2}{S}$. Then $J\omega_{sm}=\dfrac{2HS}{\omega_{sm}}$.
7. Substitute: $\dfrac{2HS}{\omega_{sm}}\dfrac{d^2\delta_m}{dt^2}=P_m-P_e$.
8. Convert to electrical angle. For $p$ poles $\delta=\tfrac p2\delta_m$ and $\omega_s=\tfrac p2\omega_{sm}$, so $\dfrac{\delta_m}{\omega_{sm}}=\dfrac{\delta}{\omega_s}$.
9. Divide by $S$ to go per unit.
:::

:::result Swing equation
$$\frac{2H}{\omega_s}\frac{d^2\delta}{dt^2}=P_m-P_e\ \text{(pu)},\qquad\text{i.e.}\quad\frac{H}{\pi f}\frac{d^2\delta}{dt^2}=P_m-P_e$$

- $\delta$ in electrical radians.
- With $\delta$ in electrical degrees: $\dfrac{H}{180f}\dfrac{d^2\delta}{dt^2}=P_m-P_e$.
- In MW: $M\dfrac{d^2\delta}{dt^2}=P_m-P_e$ with $M=\dfrac{GH}{180f}$.
:::

:::why Why $H$ and not $J$?

- $J$ varies from 10³ to 10⁶ kg·m² and depends on the machine size.
- $H$ falls in a narrow band (about 2–10 s for steam and gas turbines, 2–4 s for hydro) whatever the size, so typical values can be used when data are missing.
- $H$ is also the number of seconds the machine could supply its rated power from its stored energy alone.
:::

### Which "P" is it? Pm, Pe, Pa and Ps are different things

The swing equation looks the same everywhere, but the quantity on its right-hand side changes with the situation. There is only one equation; what changes is what you substitute for $P_e$.

| Symbol | What it is | Value in a given problem |
|---|---|---|
| $P_m$ | **Mechanical** power from the turbine | A constant (governor is slow), set by the load before the disturbance |
| $P_e$ | **Electrical** power delivered to the network | Depends on the angle: $P_e=P_{max}\sin\delta$ (healthy), reduced $P_{max}'\sin\delta$ (fault), or $0$ (solid 3φ fault at the terminals) |
| $P_a=P_m-P_e$ | **Accelerating** power: the surplus that speeds the rotor up | Changes with time as $\delta$ moves |
| $P_s=dP_e/d\delta$ | **Slope** of the power–angle curve at the operating point | A constant for a given $\delta_0$; used only for small swings |

Everything starts from one equation: $\dfrac{2H}{\omega_s}\ddot\delta=P_a=P_m-P_e$. Here are the forms you meet, and what each is used for.

1. **Large disturbance, healthy network (nonlinear):** $\ddot\delta=\dfrac{\omega_s}{2H}\left(P_m-P_{max}\sin\delta\right)$. Used in transient stability and step-by-step solutions.
2. **During a solid fault at the machine terminals** ($P_e=0$, so $P_a=P_m$): $\ddot\delta=\dfrac{\omega_sP_m}{2H}$. **This is where $P_m\omega_s/2H$ appears.** It is constant, so $\delta=\delta_0+\dfrac{\omega_sP_m}{4H}t^2$, which gives the critical clearing time.
3. **Small oscillation about $\delta_0$ (linearised):** $\Delta\ddot\delta=-\dfrac{\omega_sP_s}{2H}\Delta\delta$, with $P_s=P_{max}\cos\delta_0$. **This is where $\omega_n=\sqrt{\omega_sP_s/2H}$ appears.**

**Why $P_m$ disappears in form 3.** Write $P_m-P_e=P_m-P_{e0}-P_s\Delta\delta$. At the operating point $P_m=P_{e0}$, so the first two terms cancel and only $-P_s\Delta\delta$ is left. So the natural frequency involves the slope $P_s$, not $P_m$.

**Why $P_m$ stays in form 2.** With $P_e=0$ nothing cancels it, so the full $P_m$ accelerates the rotor.

**How to decide in a problem.** Ask whether the swing is large or small. A fault or sudden step: use form 1 or 2 (equal-area, clearing time). A tiny disturbance and "natural frequency" or "stability": use form 3, with $P_s=P_{max}\cos\delta_0$, where $\delta_0$ comes from $P_m=P_{max}\sin\delta_0$.

### Equivalent inertia
- Machines in one station that swing together (coherent): their kinetic energies add, $H_{eq}=\dfrac{\sum H_iG_i}{G_{base}}$.
- Two groups swinging **against** each other: only the relative motion matters, so $M_{eq}=\dfrac{M_1M_2}{M_1+M_2}$ (like two resistors in parallel).

## Change of speed and angle during a fault

With $P_e=0$ the acceleration is constant: $\alpha=P_m\omega_s/2H$ (elec rad/s²), so

$$\Delta\delta=\tfrac12\alpha t^2,\qquad\Delta\omega=\alpha t,\qquad N=N_s+\frac{60\,\Delta\omega}{2\pi\,(P/2)}$$

Causes of hunting: sudden load or excitation changes, pulsating prime-mover or load torque. Effects: current and power swings, mechanical stress, possible loss of synchronism. Cure: damper windings (induction-motor action), flywheels, PSS.

## 2. Power–angle curve

### Why $P_e$ depends on $\delta$
$\delta$ is the angle between the voltage behind the machine reactance, $E$, and the bus voltage $V$. The larger this angle, the more power crosses the reactance.

{{fig:pdphasor|Phasor diagram for a machine of EMF E behind reactance X feeding an infinite bus V.}}

:::derive Round-rotor machine: $P_e=\dfrac{EV}{X}\sin\delta$
1. The current is driven by the voltage difference across $X$: $\bar I=\dfrac{\bar E-\bar V}{jX}$ with $\bar E=E\angle\delta$, $\bar V=V\angle0$.
2. Power delivered at the bus: $P+jQ=\bar V\bar I^{*}$.
3. $\bar I^{*}=\dfrac{\bar E^{*}-\bar V^{*}}{-jX}=\dfrac{Ee^{-j\delta}-V}{-jX}=\dfrac{j(Ee^{-j\delta}-V)}{X}$.
4. Multiply by $V$: $P+jQ=\dfrac{jV\,(E\cos\delta-jE\sin\delta-V)}{X}=\dfrac{EV\sin\delta}{X}+j\dfrac{EV\cos\delta-V^2}{X}$.
5. Real part: $P=\dfrac{EV}{X}\sin\delta$. Imaginary part: $Q=\dfrac{V(E\cos\delta-V)}{X}$.
6. Check with the phasor diagram: the vertical height of $E$ is $E\sin\delta$, and the same height is the drop $XI\cos\varphi$, so $VI\cos\varphi\cdot X=EV\sin\delta$, the same result.
:::

:::derive Salient-pole machine (different reactances $X_d$, $X_q$ on the two axes)
1. Split $\bar V$ into components along the rotor axes: $V_d=V\sin\delta$, $V_q=V\cos\delta$.
2. Currents: the d-axis current is set by the part of $E$ not balanced by $V_q$, $I_d=\dfrac{E-V\cos\delta}{X_d}$. The q-axis current is set by $V_d$ alone, $I_q=\dfrac{V\sin\delta}{X_q}$ (no EMF on the q axis).
3. Power is $P=V_dI_d+V_qI_q$ (each voltage component with its own current).
4. Substitute: $P=V\sin\delta\dfrac{E-V\cos\delta}{X_d}+V\cos\delta\dfrac{V\sin\delta}{X_q}$.
5. Collect: $P=\dfrac{EV}{X_d}\sin\delta+V^2\sin\delta\cos\delta\left(\dfrac1{X_q}-\dfrac1{X_d}\right)$.
6. Use $\sin\delta\cos\delta=\tfrac12\sin2\delta$.
:::

:::result
$$P_e=\frac{EV}{X_d}\sin\delta+\frac{V^2}{2}\left(\frac1{X_q}-\frac1{X_d}\right)\sin2\delta$$
The second term is **reluctance power**; it exists even with zero excitation and shifts the peak to below 90° (about 70°–80° in practice).
:::

{{fig:salpd|A salient-pole machine adds a sin 2δ term to the sin δ term.}}

## 3. Steady-state stability

Steady-state (small-disturbance) stability asks: if the operating point is nudged a little, does the rotor come back?

{{fig:ssstab|Two points where P_e = P_m. The left one has positive slope: a push to larger δ gives more braking power and the rotor returns.}}

:::derive Small-signal analysis
1. At equilibrium $P_m=P_{e0}=P_{max}\sin\delta_0$. Disturb: $\delta=\delta_0+\Delta\delta$.
2. Expand $P_e$ in a Taylor series and keep the first term: $P_e\approx P_{e0}+\left.\dfrac{dP_e}{d\delta}\right|_{\delta_0}\Delta\delta=P_{e0}+P_s\Delta\delta$.
3. The slope is the **synchronising power coefficient**: $P_s=P_{max}\cos\delta_0$.
4. Put into the swing equation: $\dfrac{2H}{\omega_s}\dfrac{d^2(\delta_0+\Delta\delta)}{dt^2}=P_m-P_{e0}-P_s\Delta\delta$. $\delta_0$ is constant and $P_m=P_{e0}$, so $\dfrac{2H}{\omega_s}\Delta\ddot\delta+P_s\Delta\delta=0$.
5. Compare with a mass on a spring $m\ddot x+kx=0$: the "spring constant" is $P_s$. A positive $P_s$ gives oscillation at $\omega_n=\sqrt{k/m}$; a negative $P_s$ gives an exponential run-away.
6. $\omega_n=\sqrt{\dfrac{\omega_sP_s}{2H}}$.
:::

:::result
Stable if $P_s>0$ i.e. $\delta_0<90^\circ$. Natural frequency
$$\omega_n=\sqrt{\frac{\omega_sP_{max}\cos\delta_0}{2H}}\ \text{rad/s},\qquad f_n=\frac{\omega_n}{2\pi}\approx0.5\text{–}2\text{ Hz}$$
:::

:::derive Damped oscillation (hunting)
1. Real machines have damping torque from damper windings proportional to speed deviation: add $D\dot{\Delta\delta}$.
2. $M\Delta\ddot\delta+D\Delta\dot\delta+P_s\Delta\delta=0$ with $M=2H/\omega_s$.
3. Assume $\Delta\delta=e^{st}$: $Ms^2+Ds+P_s=0$.
4. $s=\dfrac{-D\pm\sqrt{D^2-4MP_s}}{2M}=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$, where $\zeta=\dfrac{D}{2\sqrt{MP_s}}$.
5. Real part negative (decay) needs $D>0$ and $P_s>0$.
:::

{{fig:swingosc|After a small disturbance the angle rings at ω_n. Damping decides how quickly it dies out.}}

Ways to raise the steady-state limit: raise $E$ (more excitation), reduce $X$ (parallel lines, bundled conductors, series capacitors), raise the voltage level.

## 4. Transient stability: equal-area criterion

### Why it works
After a large disturbance we cannot linearise. The equal-area criterion gives the answer without solving the differential equation, for one machine against an infinite bus, by working with **energy**.

:::derive Equal-area criterion
1. Swing equation: $\dfrac{2H}{\omega_s}\dfrac{d^2\delta}{dt^2}=P_a$, where $P_a=P_m-P_e$ is the accelerating power.
2. Multiply both sides by $\dfrac{d\delta}{dt}$: $\dfrac{2H}{\omega_s}\dfrac{d\delta}{dt}\dfrac{d^2\delta}{dt^2}=P_a\dfrac{d\delta}{dt}$.
3. The left side is $\dfrac{H}{\omega_s}\dfrac{d}{dt}\left(\dfrac{d\delta}{dt}\right)^2$. So $\dfrac{H}{\omega_s}\dfrac{d}{dt}\left(\dfrac{d\delta}{dt}\right)^2=P_a\dfrac{d\delta}{dt}$.
4. Cancel $dt$ and integrate from the starting angle $\delta_0$ (where speed deviation is zero): $\dfrac{H}{\omega_s}\left(\dfrac{d\delta}{dt}\right)^2=\displaystyle\int_{\delta_0}^{\delta}P_a\,d\delta$.
5. $\dfrac{d\delta}{dt}$ is the speed deviation $\Delta\omega$. The rotor stops swinging forward ($\Delta\omega=0$) at angle $\delta_{max}$ when $\displaystyle\int_{\delta_0}^{\delta_{max}}P_a\,d\delta=0$.
6. Split at the clearing angle $\delta_{cr}$: **accelerating area** $A_1=\displaystyle\int_{\delta_0}^{\delta_{cr}}(P_m-P_{e,\text{fault}})\,d\delta$ (positive) and **decelerating area** $A_2=\displaystyle\int_{\delta_{cr}}^{\delta_{max}}(P_{e,\text{post}}-P_m)\,d\delta$.
7. Condition for the swing to turn back: $A_1=A_2$.
:::

{{fig:eacfull|Three curves: before, during and after the fault. The red area A₁ gained energy; the blue area A₂ gives it back.}}

:::why Why the area is energy

- $P\,d\delta$ has units of power × angle, and $d\delta=\omega\,dt$ in effect, so $P_a\,d\delta$ is accelerating power times time: energy.
- $A_1$ is the kinetic energy the rotor picked up during the fault; $A_2$ is the energy the post-fault network can take back by braking.
:::

If $A_2$ available (up to $\delta_{max}=\pi-\sin^{-1}(P_m/P_3)$) is smaller than $A_1$, the rotor passes $\delta_{max}$, $P_e$ falls below $P_m$ again and the machine runs away: **loss of synchronism**.

:::derive Critical clearing angle (general three-curve case)
Let the pre-fault curve be $P_1\sin\delta$, the fault curve $P_2\sin\delta$ and the post-fault curve $P_3\sin\delta$ ($P_1,P_2,P_3$ are the three peak values).
1. $P_m=P_1\sin\delta_0$, so $\delta_0=\sin^{-1}(P_m/P_1)$. Post-fault: $\delta_{max}=\pi-\sin^{-1}(P_m/P_3)$.
2. $A_1=\displaystyle\int_{\delta_0}^{\delta_{cr}}(P_m-P_2\sin\delta)\,d\delta=P_m(\delta_{cr}-\delta_0)+P_2(\cos\delta_{cr}-\cos\delta_0)$.
3. $A_2=\displaystyle\int_{\delta_{cr}}^{\delta_{max}}(P_3\sin\delta-P_m)\,d\delta=P_3(\cos\delta_{cr}-\cos\delta_{max})-P_m(\delta_{max}-\delta_{cr})$.
4. Set $A_1=A_2$: $P_m(\delta_{cr}-\delta_0)+P_2\cos\delta_{cr}-P_2\cos\delta_0=P_3\cos\delta_{cr}-P_3\cos\delta_{max}-P_m\delta_{max}+P_m\delta_{cr}$.
5. The terms $P_m\delta_{cr}$ cancel. Collect $\cos\delta_{cr}$ on one side: $(P_3-P_2)\cos\delta_{cr}=P_m(\delta_{max}-\delta_0)+P_3\cos\delta_{max}-P_2\cos\delta_0$.
:::

:::result Critical clearing angle
$$\cos\delta_{cr}=\frac{P_m(\delta_{max}-\delta_0)+P_3\cos\delta_{max}-P_2\cos\delta_0}{P_3-P_2},\quad\delta\text{ in radians}$$
Special case: fault at the sending bus ($P_2=0$) and line restored ($P_3=P_1$): $\cos\delta_{cr}=(\pi-2\delta_0)\sin\delta_0-\cos\delta_0$.
:::

### Critical clearing time
The angle is not time. If $P_e=0$ during the fault the acceleration is constant, so the time follows in closed form:

:::derive $t_{cr}$ when $P_e=0$ during the fault
1. $\dfrac{2H}{\omega_s}\ddot\delta=P_m$, so $\ddot\delta=\dfrac{\omega_sP_m}{2H}$ (a constant).
2. Integrate once from rest (relative speed zero): $\dot\delta=\dfrac{\omega_sP_m}{2H}t$.
3. Integrate again: $\delta-\delta_0=\dfrac{\omega_sP_m}{4H}t^2$.
4. Put $\delta=\delta_{cr}$: $t_{cr}=\sqrt{\dfrac{4H(\delta_{cr}-\delta_0)}{\omega_sP_m}}$.
:::

If $P_e\ne0$ during the fault, no closed form exists and the swing equation has to be integrated numerically (section 5).

### Worked example, step by step
**Data.** Generator $X'_d=0.3$, transformer $0.1$, two identical parallel lines of $0.4$ each, $E'=1.1$, $V=1$, $P_m=1$ pu. A three-phase fault occurs at the sending-end bus and is cleared by tripping one line.

:::answer

**Reference equations:**

- $P=\dfrac{E'V}{X}\sin\delta$
- $\delta_0=\sin^{-1}\dfrac{P_m}{P_1^{max}}$
- $\delta_{max}=\pi-\sin^{-1}\dfrac{P_m}{P_3^{max}}$
- For a fault with $P_2=0$ the equal-area criterion gives $\cos\delta_{cr}=\dfrac{P_m(\delta_{max}-\delta_0)+P_3^{max}\cos\delta_{max}}{P_3^{max}}$
- And the critical clearing time from constant acceleration $P_m$: $\delta_{cr}-\delta_0=\dfrac{\pi f}{2H}P_mt_{cr}^2$, so $t_{cr}=\sqrt{\dfrac{4H(\delta_{cr}-\delta_0)}{\omega_sP_m}}$ ($\omega_s=2\pi f$, angles in rad, $H$ in MJ/MVA).

1. **Before the fault.**
   - Total reactance: the two lines are in parallel, so $X=X'_d+X_T+\dfrac{X_{line}}{2}=0.3+0.1+\dfrac{0.4}{2}$.
   - $\dfrac{0.4}{2}=0.2$, so $X=0.3+0.1+0.2=0.6$ pu.
   - Maximum power: $P_1^{max}=\dfrac{E'V}{X}=\dfrac{1.1\times1}{0.6}=\mathbf{1.833}$ pu.
   - Initial angle from $P_m=P_1^{max}\sin\delta_0$: $\sin\delta_0=\dfrac{1}{1.833}=0.5455$.
   - $\delta_0=\sin^{-1}0.5455=\mathbf{33.06^\circ}$.
   - In radians: $33.06\times\dfrac{\pi}{180}=0.577$ rad.
2. During the fault the sending bus is shorted: $P_2=0$.
3. **After tripping one line.**
   - Only one line remains: $X=0.3+0.1+0.4=0.8$ pu.
   - $P_3^{max}=\dfrac{1.1}{0.8}=\mathbf{1.375}$ pu.
   - The swing stops where $P_3^{max}\sin\delta=P_m$ on the falling side of the curve: $\sin\delta_{max}=\dfrac{1}{1.375}=0.7273$.
   - $\sin^{-1}0.7273=46.66^\circ$.
   - $\delta_{max}=180^\circ-46.66^\circ=\mathbf{133.34^\circ}$.
   - In radians: $133.34\times\dfrac{\pi}{180}=2.327$ rad.
4. **Critical clearing angle.** From equal areas with $P_2=0$:
   - $\cos\delta_{cr}=\dfrac{P_m(\delta_{max}-\delta_0)+P_3^{max}\cos\delta_{max}}{P_3^{max}}$.
   - $\delta_{max}-\delta_0=2.327-0.577=1.750$ rad.
   - $\cos\delta_{max}=\cos133.34^\circ=-0.6863$, so $P_3^{max}\cos\delta_{max}=1.375\times(-0.6863)=-0.944$.
   - Numerator: $1\times1.750+(-0.944)=0.806$.
   - $\cos\delta_{cr}=\dfrac{0.806}{1.375}=0.586$.
   - $\delta_{cr}=\cos^{-1}0.586=\mathbf{54.08^\circ}$.
   - In radians: $54.08\times\dfrac{\pi}{180}=0.944$ rad.
5. **Critical clearing time.** During the fault $P_e=0$, so the rotor accelerates at a constant rate and $\delta_{cr}-\delta_0=\dfrac{\omega_sP_m}{4H}t_{cr}^2$.
   - Solve for $t_{cr}^2=\dfrac{4H(\delta_{cr}-\delta_0)}{\omega_sP_m}$.
   - $\delta_{cr}-\delta_0=0.944-0.577=0.367$ rad.
   - Numerator: $4\times5\times0.367=7.34$. Denominator: $314.16\times1=314.16$.
   - $t_{cr}^2=\dfrac{7.34}{314.16}=0.02336$ s².
   - $t_{cr}=\sqrt{0.02336}=\mathbf{0.153}$ s.
   - In cycles: $0.153\times50=7.6$ cycles.
6. **Check with the areas.**
   - Accelerating area: $P_m(\delta_{cr}-\delta_0)=1\times0.367=0.367$.
   - Decelerating area: $\int_{\delta_{cr}}^{\delta_{max}}(P_3^{max}\sin\delta-P_m)\,d\delta=P_3^{max}(\cos\delta_{cr}-\cos\delta_{max})-P_m(\delta_{max}-\delta_{cr})$.
   - $\cos54.08^\circ-\cos133.34^\circ=0.5862+0.6863=1.2725$, so $1.375\times1.2725=1.750$.
   - $\delta_{max}-\delta_{cr}=2.327-0.944=1.383$.
   - Decelerating area $=1.750-1.383=0.367$.
   - The two areas are equal ($0.367=0.367$) ✓.
:::

{{fig:swingtime|The same fault cleared at three different times. Clearing at 0.10 s is stable, 0.20 s is not. The critical time (0.153 s) sits between.}}

### Sudden increase of load

:::derive Maximum swing when load steps from $P_0$ to $P_1$
1. Before: $P_0=P_{max}\sin\delta_0$. After: new equilibrium $\delta_1$ with $P_1=P_{max}\sin\delta_1$. $\delta_1>\delta_0$.
2. At the instant of the step the rotor is still at $\delta_0$ so it is accelerated by $P_1-P_{max}\sin\delta$.
3. It overshoots $\delta_1$ and stops at $\delta_2$ when the areas are equal: $\displaystyle\int_{\delta_0}^{\delta_2}(P_1-P_{max}\sin\delta)\,d\delta=0$.
4. Integrate: $P_1(\delta_2-\delta_0)+P_{max}(\cos\delta_2-\cos\delta_0)=0$.
:::

:::result
$$P_1(\delta_2-\delta_0)=P_{max}(\cos\delta_0-\cos\delta_2)$$
Solve by trial. The load step is safe if $\delta_2<\pi-\delta_1$.
:::

{{fig:eacload|A load step: area A₁ is gained between δ₀ and δ₁, area A₂ is given back between δ₁ and δ₂.}}

### Other standard cases of the equal-area criterion

The same three-curve formula covers every textbook case; only the three peak powers change.

| Case | Fault-period curve | Post-fault curve |
|---|---|---|
| Sudden rise of mechanical input | no fault, new $P_m$ | same network |
| Three-phase fault at the sending bus, cleared without loss of line | $P_2=0$ | $P_3=P_1$ |
| Three-phase fault on one of two parallel lines **at the sending bus**, that line then opened | $P_2=0$ | $P_3$ with the remaining line |
| Three-phase fault at the **middle** of one of two parallel lines, that line then opened | $P_2\ne0$ (see below) | $P_3$ with the remaining line |
| One of two parallel lines simply switched out (no fault) | none: curve changes at $t=0$ | $P_3$ with the remaining line |

{{fig:midnet|Generator E behind X_g feeds an infinite bus through two parallel lines; a three-phase fault is at the middle of line 1.}}

:::derive Mid-line fault: reactance during the fault
1. Fault at $F$ (middle of line 1) grounds $F$. The sending bus $S$ now joins: $X_g$ to the generator, $X$ (line 2) to the infinite bus, and $X/2$ (first half of line 1) to ground.
2. The other half of line 1 ($X/2$) is between the grounded point and the infinite bus, which is an ideal voltage source, so it does not affect the transfer reactance.
3. Convert the star at $S$ to a delta; the branch between the two source terminals is $X_g+X+\dfrac{X_g\,X}{X/2}$.
4. $X_2=X_g+X+2X_g=3X_g+X$.
:::

:::answer
**Reference equations** (equal-area criterion, fault applied then cleared by opening one line): power-angle curves $P=\dfrac{EV}{X}\sin\delta$ for each network state; initial angle $\delta_0=\sin^{-1}\dfrac{P_m}{P_1^{max}}$; after-fault maximum angle $\delta_{max}=180^\circ-\sin^{-1}\dfrac{P_m}{P_3^{max}}$; critical clearing angle from equal areas, $A_{acc}=A_{dec}$:
$$\cos\delta_{cr}=\frac{P_m(\delta_{max}-\delta_0)+P_3^{max}\cos\delta_{max}-P_2^{max}\cos\delta_0}{P_3^{max}-P_2^{max}}\quad(\delta\text{ in rad in the first term}).$$

- Symbols: $E$ generator EMF, $V$ infinite-bus voltage (pu), $X_g$ generator reactance, $X$ each line's reactance, $P_m$ mechanical input (pu).
- The subscripts 1, 2, 3 mean before, during and after the fault.

Data: $X_g=0.3$, $X=0.4$ (each of two lines), $E=1.2$, $V=1$, $P_m=1$ pu; the fault is at mid-line and its reactance puts $X_2=1.3$.

1. **Before the fault.**
   - $X_1=X_g+\dfrac{X}{2}=0.3+\dfrac{0.4}{2}=0.3+0.2=0.5$ pu.
   - $P_1^{max}=\dfrac{EV}{X_1}=\dfrac{1.2\times1}{0.5}=2.4$ pu.
   - $\sin\delta_0=\dfrac{P_m}{P_1^{max}}=\dfrac{1}{2.4}=0.4167$.
   - $\delta_0=\sin^{-1}0.4167=\mathbf{24.62^\circ}$.
2. During: $X_2=3(0.3)+0.4=1.3$ (from the star–delta transformation of the fault network), $P_2^{max}=\dfrac{1.2}{1.3}=\mathbf{0.923}$.
3. **After line 1 opens.**
   - $X_3=X_g+X=0.3+0.4=0.7$ pu.
   - $P_3^{max}=\dfrac{1.2}{0.7}=\mathbf{1.714}$ pu.
   - $\sin^{-1}\dfrac{1}{1.714}=\sin^{-1}0.5834=35.69^\circ$.
   - $\delta_{max}=180^\circ-35.69^\circ=\mathbf{144.31^\circ}$.
4. $\delta_{max}-\delta_0=144.31^\circ-24.62^\circ=119.69^\circ=2.089$ rad.
5. **Critical clearing angle** (equal areas with $P_2\neq0$):
   - $\delta_{max}-\delta_0=144.31^\circ-24.62^\circ=119.69^\circ=2.089$ rad.
   - $P_3^{max}\cos\delta_{max}=1.714\times\cos144.31^\circ=1.714\times(-0.8120)=-1.392$.
   - $P_2^{max}\cos\delta_0=0.923\times\cos24.62^\circ=0.923\times0.9090=0.839$.
   - Numerator: $1\times2.089+(-1.392)-0.839=-0.142$.
   - Denominator: $P_3^{max}-P_2^{max}=1.714-0.923=0.791$.
   - $\cos\delta_{cr}=\dfrac{-0.142}{0.791}=-0.180$.
   - $\delta_{cr}=\cos^{-1}(-0.180)=\mathbf{100.4^\circ}$.
6. Since $P_2\ne0$ there is no closed form for $t_{cr}$; stepping the swing equation (section 5) with $H=5$ gives $t_{cr}\approx0.44$ s.
7. Check: the accelerating area $\int_{\delta_0}^{\delta_{cr}}(P_m-P_2)d\delta$ equals the decelerating area $\int_{\delta_{cr}}^{\delta_{max}}(P_3-P_m)d\delta$ (the formula above is the solution of that equality).
:::

{{fig:mid3curve|Equal areas for the mid-line fault example: the critical clearing angle is 100.4°.}}

## 5. Numerical solution: point-by-point method

When the fault-time curve is not zero, or there are several machines, the swing equation is integrated in small time steps $\Delta t$.

:::derive Point-by-point formulas
1. Write the swing equation for angle in degrees: $\dfrac{d^2\delta}{dt^2}=\dfrac{P_a}{M}$ with $M=\dfrac{H}{180f}$ (pu).
2. Treat $P_a$ as constant over an interval, equal to its value at the interval's midpoint. Then acceleration is constant and $\Delta\omega_{n-\frac12}=\Delta\omega_{n-\frac32}+\dfrac{\Delta t}{M}P_{a,n-1}$.
3. The angle increment over interval $n$ is $\Delta\delta_n=\Delta\omega_{n-\frac12}\Delta t$.
4. Subtract the same expression for interval $n-1$: $\Delta\delta_n-\Delta\delta_{n-1}=\dfrac{(\Delta t)^2}{M}P_{a,n-1}$.
5. Define $k=\dfrac{(\Delta t)^2}{M}$ (degrees per pu).
:::

:::result
$$\Delta\delta_n=\Delta\delta_{n-1}+k\,P_{a,n-1},\qquad\delta_n=\delta_{n-1}+\Delta\delta_n$$
At a switching instant (fault applied or cleared) use the **average** of $P_a$ just before and just after.
:::

:::answer

**Reference equations** (point-by-point method, derived above):

- $M=\dfrac{H}{180f}$ (pu·s²/deg) and $k=\dfrac{(\Delta t)^2}{M}$ (degrees per pu), $\Delta\delta_n=\Delta\delta_{n-1}+kP_{a,n-1}$.

Data: $H=5$ MJ/MVA, $f=50$ Hz, $\Delta t=0.05$ s.

1. $M=\dfrac{5}{180\times50}=\dfrac{5}{9000}=\mathbf{5.556\times10^{-4}}$.
2. $(\Delta t)^2=0.05^2=0.0025$.
3. $k=\dfrac{0.0025}{5.556\times10^{-4}}=\mathbf{4.5^\circ}$ per pu.
4. Check: with an accelerating power of $1$ pu the angle increment grows by $4.5^\circ$ each interval, consistent with $\dfrac{d^2\delta}{dt^2}=\dfrac{180f}{H}P_a=1800^\circ/\text{s}^2$ and $\tfrac{}{}1800\times0.0025=4.5^\circ$ ✓.
:::

| $t$ (s) | $P_a$ (pu) | $\Delta\delta$ | $\delta$ |
|---|---|---|---|
| $0^-$ | $1-1=0$ | | 33.06° |
| $0^+$ | $1-0=1$ | | |
| average at 0 | 0.5 | $4.5\times0.5=2.25$ | $35.31$° at 0.05 |
| 0.05 | 1 | $2.25+4.5=6.75$ | $42.06$° at 0.10 |
| 0.10 | 1 | $6.75+4.5=11.25$ | $53.31$° at 0.15 |
| 0.15 (just cleared) | $1-1.375\sin53.31^\circ=-0.10$; average with 1 = 0.45 | $11.25+4.5\times0.45=13.27$ | $66.58$° at 0.20 |

{{fig:pbpfig|Top: accelerating power per interval. Bottom: the angle builds up by repeated addition.}}

Keep stepping until $\delta$ starts to fall (stable) or exceeds about $180^\circ$ (unstable). Smaller $\Delta t$ gives a better answer; 0.05 s is usual for hand work.

## 6. Excitation and power system stabiliser

Damping and synchronising torque are the two parts of the electrical torque change that follows a speed or angle change:

$$\Delta T_e=K_s\Delta\delta+K_d\Delta\omega$$

{{fig:torquecomp|A fast, high-gain AVR makes ΔT_e lag Δδ, which adds a component opposite to Δω: negative damping.}}

:::why Why a fast AVR can cause oscillation

- The AVR sees a terminal-voltage change a little after the angle changes and responds with a flux change.
- That flux change takes time to affect torque because of the field-winding time constant.
- The extra torque therefore lags the angle by up to 90° and so has a component that opposes speed deviation's direction: **negative damping**.
- At heavy load over a long line the effect can exceed the natural damping and low-frequency oscillations grow.
:::

A **power system stabiliser (PSS)** measures speed or power, passes it through a washout (to ignore steady values) and lead-lag blocks (to cancel the AVR lag), and injects it into the AVR reference. The extra torque is then in phase with $\Delta\omega$, so $K_d$ becomes positive.

Oscillation modes: **local** (0.8–2 Hz, one plant against the rest), **inter-area** (0.1–0.8 Hz, groups of plants), **torsional** (subsynchronous, shaft modes).

## 7. Machine model: Park's transformation

### Why
In a salient-pole machine the stator self and mutual inductances depend on the rotor position $\theta$, so the differential equations have time-varying coefficients. If the stator quantities are projected onto axes fixed to the **rotor** the inductances become constants.

{{fig:parkaxes|Park axes: d along the rotor field, q 90° ahead; they turn with the rotor.}}

:::derive Park transformation for a balanced current
1. Take balanced currents $i_a=I_m\cos(\omega t-\alpha)$, $i_b=I_m\cos(\omega t-\alpha-120^\circ)$, $i_c=I_m\cos(\omega t-\alpha+120^\circ)$ and rotor angle $\theta=\omega t$ so $\theta-\alpha$ is the current's angle relative to $d$.
2. The d-axis component is the sum of the projections of each phase current on $d$, scaled by $\tfrac23$: $i_d=\tfrac23\left[i_a\cos\theta+i_b\cos(\theta-120^\circ)+i_c\cos(\theta+120^\circ)\right]$.
3. Substitute and use $\cos A\cos B=\tfrac12[\cos(A-B)+\cos(A+B)]$. For each phase the first term is $\tfrac12I_m\cos\alpha$, the same for all three. The second terms are three cosines spaced $120^\circ$ apart and sum to zero.
4. So $i_d=\tfrac23\cdot3\cdot\tfrac12I_m\cos\alpha=I_m\cos\alpha$. Similarly $i_q=-I_m\sin\alpha$.
5. The result does not contain $t$: **balanced AC currents become constants in $d$–$q$**.
:::

:::result
$$\begin{bmatrix}i_d\\i_q\\i_0\end{bmatrix}=\frac23\begin{bmatrix}\cos\theta&\cos(\theta-120^\circ)&\cos(\theta+120^\circ)\\-\sin\theta&-\sin(\theta-120^\circ)&-\sin(\theta+120^\circ)\\\tfrac12&\tfrac12&\tfrac12\end{bmatrix}\begin{bmatrix}i_a\\i_b\\i_c\end{bmatrix}$$
$i_0=\tfrac13(i_a+i_b+i_c)$ is the zero-sequence part and is zero for balanced currents.
:::

## 8. Voltage stability

Voltage stability is the ability to hold load-bus voltages when load increases. It is limited by how much reactive power can reach the load.

{{fig:vstabckt|A source E behind reactance X feeding a load P + jQ at bus V.}}

:::derive $V$–$P$ relation for a load $P+jQ$ behind reactance $X$
1. Current from the load: $I=\dfrac{\sqrt{P^2+Q^2}}{V}$ with components $I_p=\dfrac PV$ in phase with $V$ and $I_q=\dfrac QV$ lagging.
2. Source voltage $=V+jXI$ where $I=\dfrac{P-jQ}{V}$ (referenced to $V$): $\bar E=V+jX\dfrac{P-jQ}{V}=\left(V+\dfrac{QX}{V}\right)+j\dfrac{PX}{V}$.
3. Take the magnitude squared: $E^2=\left(V+\dfrac{QX}V\right)^2+\left(\dfrac{PX}V\right)^2$.
4. Expand: $E^2=V^2+2QX+\dfrac{X^2(P^2+Q^2)}{V^2}$.
5. Multiply by $V^2$ and let $x=V^2$: $x^2+x(2QX-E^2)+X^2(P^2+Q^2)=0$.
6. Solve: $V^2=\dfrac{(E^2-2QX)\pm\sqrt{(E^2-2QX)^2-4X^2(P^2+Q^2)}}{2}$.
:::

Two roots mean two operating points for the same load: the upper one is normal, the lower one is unstable. As $P$ grows the roots approach each other and meet at the **nose**, where the discriminant is zero. Beyond it no solution exists: voltage collapse.

:::derive Nose point at unity power factor ($Q=0$)
1. $x^2-E^2x+X^2P^2=0$.
2. Discriminant zero: $E^4=4X^2P^2$.
3. $P_{max}=\dfrac{E^2}{2X}$.
4. At this point $x=\dfrac{E^2}{2}$, so $V=\dfrac E{\sqrt2}$.
:::

{{fig:pvfam|PV curves for three load power factors. Leading loads (or capacitors at the load) push the nose out and up.}}

:::why Why the nose is where it is

- Past the nose, more current needs more voltage drop, which lowers $V$ so that constant-power load draws still more current.
- The loop is self-reinforcing.
- Before the nose, extra current lowers $V$ only a little and the load power still rises.
:::

**Q–V curves** show the reactive power needed at the bus to hold a given $V$ for a fixed $P$. The bottom of the curve is the stability limit and its distance from $Q=0$ is the **reactive margin**.

{{fig:qvcurve|Q–V curves: the minimum of each curve is the voltage-stability limit.}}

Collapse is driven by: reactive shortage, induction motor stall, tap changers restoring load voltage (which lowers source-side voltage further) and generator over-excitation limiters. Remedies: reactive reserve near the load, SVC or STATCOM, blocking tap changers, under-voltage load shedding.

{{fig:pvcurve|P–V (nose) curve.}}

## 9. Improving stability: what to do and why it works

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

- $H$ = stored energy/rating (MJ/MVA); $M=GH/(\pi f)$ (MJ·s/elec rad) or $GH/180f$ per degree.
- Coherent machines: $H_{eq}=\sum H_iG_i/G_{base}$. Two swinging machines: $M=M_1M_2/(M_1+M_2)$.
- Steady-state limit at $\delta=90^\circ$; synchronising coefficient $dP/d\delta=P_{max}\cos\delta$.
- Transient limit < steady-state limit.
- Natural frequency $f_n=\dfrac1{2\pi}\sqrt{\dfrac{\pi fP_{max}\cos\delta_0}{H}}$.
- Equal area criterion applies to one machine–infinite bus or two machines only.
- Critical clearing angle is an angle; critical clearing time follows from the swing equation.
- Voltage nose at unity pf: $P_{max}=E^2/2X$, $V=E/\sqrt2$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| $H$ doubled | $t_{cr}\times\sqrt2$ |
| $X$ reduced | $P_{max}$ and margin rise |
| natural frequency | $\propto\sqrt{P_{max}\cos\delta_0/H}$ |

## Practice numericals

**1.** 50 Hz, $H=5$ s, $P_{max}=2$ pu, $P_m=1$ pu. Find natural frequency of small oscillations.

:::answer
1. **Operating angle.** In steady state the electrical power equals the mechanical input.
   - $P_{max}\sin\delta_0=P_m$.
   - $2\sin\delta_0=1$.
   - $\sin\delta_0=\dfrac{1}{2}=0.5$.
   - $\delta_0=\sin^{-1}0.5=30^\circ$.
2. **Where the cosine comes from.** A small swing $\Delta\delta$ about $\delta_0$ changes the electrical power by $\Delta P_e\approx\left.\dfrac{dP_e}{d\delta}\right|_{\delta_0}\Delta\delta$. This slope is the synchronising power coefficient:
   $$P_s=\frac{d}{d\delta}\left(P_{max}\sin\delta\right)\Big|_{\delta_0}=P_{max}\cos\delta_0=2\cos30^\circ=1.732\ \text{pu/rad}.$$

- The derivative of $\sin$ is $\cos$, so the cosine is just the slope of the power–angle curve at the operating point.
- It is the restoring-power-per-radian that pulls the rotor back.
3. **Swing equation for small swings** (derived in section 3): $\dfrac{2H}{\omega_s}\dfrac{d^2\Delta\delta}{dt^2}+P_s\Delta\delta=0$, which is simple harmonic motion with $\omega_n^2=\dfrac{\omega_sP_s}{2H}$.
4. **Numbers.**
   - $\omega_s=2\pi\times50=314.16$ rad/s.
   - $\omega_n^2=\dfrac{\omega_sP_{max}\cos\delta_0}{2H}=\dfrac{314.16\times2\cos30^\circ}{2\times5}=\dfrac{314.16\times1.732}{10}=\dfrac{544.1}{10}=54.41$.
   - $\omega_n=\sqrt{54.41}=7.38$ rad/s.
   - $f_n=\dfrac{\omega_n}{2\pi}=\dfrac{7.38}{6.283}=1.17$ Hz.

- The cosine also explains the stability limit: at $\delta_0=90^\circ$, $\cos\delta_0=0$, $P_s=0$ and $\omega_n=0$.
- Beyond $90^\circ$, $P_s<0$ and the system is unstable.
:::

**2.** Same machine, a fault makes $P_e=0$; line is restored on clearing. Find $\delta_{cr}$ and $t_{cr}$.

:::answer
**Reference equations** (equal-area criterion, $P_e=0$ during the fault, same $P_{max}$ before and after):
$$\sin\delta_0=\frac{P_m}{P_{max}},\quad\delta_{max}=\pi-\delta_0,\quad\cos\delta_{cr}=\frac{P_m}{P_{max}}(\delta_{max}-\delta_0)+\cos\delta_{max}$$
$$t_{cr}=\sqrt{\frac{4H(\delta_{cr}-\delta_0)}{\omega_sP_m}}\quad(\delta\text{ in rad})$$

- **Where they come from.** During the fault $P_a=P_m$, so the accelerating area is $A_1=P_m(\delta_{cr}-\delta_0)$.
- After clearing, the decelerating area is $A_2=\int_{\delta_{cr}}^{\delta_{max}}(P_{max}\sin\delta-P_m)d\delta=P_{max}(\cos\delta_{cr}-\cos\delta_{max})-P_m(\delta_{max}-\delta_{cr})$.
- Setting $A_1=A_2$ and dividing by $P_{max}$ gives the $\cos\delta_{cr}$ formula.
- For the time, with constant acceleration $\ddot\delta=\omega_sP_m/2H$ starting from rest, $\delta-\delta_0=\tfrac12\ddot\delta t^2$.

**Numbers** ($P_m=1$, $P_{max}=2$, $H=5$ s, $f=50$ Hz):

1. **Angles.**
   - $\delta_0=\sin^{-1}(0.5)=30^\circ$. In radians $30\times\dfrac{\pi}{180}=0.5236$ rad.
   - $\delta_{max}=180^\circ-\delta_0=180^\circ-30^\circ=150^\circ$.
   - In radians $150\times\dfrac{\pi}{180}=2.618$ rad.
2. $\cos\delta_{max}=\cos150^\circ=-0.866$, and $\delta_{max}-\delta_0=2.0944$ rad.
3. **Critical angle.**
   - $P_m(\delta_{max}-\delta_0)=0.5\times(2.618-0.5236)=0.5\times2.0944=1.0472$.
   - The decelerating-area term is $P_{max}\cos\delta_{max}=1\times\cos150^\circ=-0.866$.
   - $\cos\delta_{cr}=1.0472+(-0.866)=0.1812$ (with $P_{max}=1$ pu).
   - $\delta_{cr}=\cos^{-1}0.1812=79.6^\circ=1.389$ rad.
4. **Time.**
   - $\omega_s=2\pi\times50=314.16$ rad/s.
   - $\delta_{cr}-\delta_0=1.389-0.5236=0.8654$ rad.
5. $t_{cr}=\sqrt{\dfrac{4\times5\times0.8654}{314.16\times1}}=\sqrt{0.0551}=$ **0.235 s** (about 12 cycles).
:::

**3.** A 100 MVA machine with $H=4$ and a 300 MVA machine with $H=3$ swing together. Find $H$ on 100 MVA.

:::answer
**Reference equation.** Machines that swing together (coherent) have kinetic energies that add, so on a chosen base $G_{base}$:
$$H_{eq}=\frac{H_1G_1+H_2G_2}{G_{base}}$$
$H$ is in seconds (MJ per MVA of its own rating), so $H_iG_i$ is the stored energy in MJ.

1. Machine 1: $4\times100=400$ MJ.
2. Machine 2: $3\times300=900$ MJ.
3. Total energy $=1300$ MJ.
4. $H_{eq}=\dfrac{1300}{100}=$ **13 s** on a 100 MVA base. (On a 400 MVA base it would be $1300/400=3.25$ s: the energy is the same, the base changes.)
:::

## Past exam questions (worked)

<span class="tag">IES 2014</span> A 500 MVA, 20 kV, 60 Hz, 4-pole generator with $H=6$ delivers 1.0 pu. A fault reduces output to zero. Find the acceleration, and speed and angle change after 15 cycles.

:::answer

- **Electrical and mechanical speed: the one idea to keep straight.** The angle $\delta$ and the swing equation are in **electrical** radians or degrees.
- A machine with $P$ poles completes $P/2$ electrical cycles for each mechanical revolution, so
$$\theta_{elec}=\frac P2\,\theta_{mech},\qquad \omega_{elec}=\frac P2\,\omega_{mech},\qquad N_s=\frac{120f}{P}\ \text{rpm}\ \ (\text{mechanical}).$$

- Everything in the swing equation comes out in electrical units.
- The rpm you are asked for is mechanical, so convert once at the end, dividing by $P/2$.

**Reference equations** (fault with $P_e=0$, so $P_a=P_m$):

1. Acceleration: $\alpha=\dfrac{\omega_s}{2H}P_m$ in elec rad/s², with $\omega_s=2\pi f$ (elec rad/s).
2. Angle gained from rest-relative start: $\Delta\delta=\tfrac12\alpha t^2$.
3. Speed gained: $\Delta\omega=\alpha t$ (elec rad/s, or elec °/s if $\alpha$ is in °/s²).
4. Mechanical speed: $N=N_s+\dfrac{60}{2\pi}\cdot\dfrac{\Delta\omega}{P/2}$ rpm, with $\Delta\omega$ in elec rad/s.

**Numbers** ($f=60$ Hz, $P=4$, $H=6$ s, $P_m=1.0$ pu):

1. **Speed and frequency.**
   - $\omega_s=2\pi f=2\pi\times60=376.99$ electrical rad/s.
   - $N_s=\dfrac{120f}{P}=\dfrac{120\times60}{4}=\dfrac{7200}{4}=1800$ rpm.
2. $\alpha=\dfrac{376.99}{2\times6}\times1.0=31.42$ elec rad/s². In degrees: $31.42\times\dfrac{180}{\pi}=1800$ elec °/s².
3. Time: 15 cycles at 60 Hz, $t=\dfrac{15}{60}=0.25$ s.
4. $\Delta\delta=\tfrac12\times1800\times0.25^2=56.25^\circ$ (electrical).
5. **Speed change.**
   - $\Delta\omega=1800\times0.25=450$ electrical °/s (the ×0.25 is the rate given).
   - Convert to radians: $\dfrac{450\pi}{180}=7.854$ electrical rad/s.
6. **Convert to mechanical.**
   - Electrical to mechanical: divide by the number of pole pairs, $P/2=2$.
   - $\dfrac{450}{2}=225$ mechanical °/s.
   - Revolutions per second: $\dfrac{225}{360}=0.625$ rev/s.
   - In rpm: $0.625\times60=37.5$ rpm.
   - Check with equation 4: $\dfrac{60}{2\pi}\times\dfrac{7.854}{2}=9.549\times3.927=37.5$ rpm ✓.
7. $N=1800+37.5=$ **1837.5 rpm**.

- Note: $\Delta\delta=56.25^\circ$ stays electrical, because that is the angle that appears in $P_{max}\sin\delta$.
- Only the speed is converted to mechanical rpm.
- A 4-pole machine's rotor turns physically through half of $56.25^\circ$, which is $28.1^\circ$ mechanical.
:::

<span class="tag">IES 2015</span> Pre-fault peak power is 5 pu with 2.5 pu being transmitted; peaks are 2 pu during and 4 pu after the fault. Find the critical clearing angle.

:::answer
**Reference equations.** Three curves: before the fault $P_{max1}$, during $P_{max2}$, after $P_{max3}$. For a fault that is cleared at $\delta_{cr}$:
$$\sin\delta_0=\frac{P_m}{P_{max1}},\qquad\delta_{max}=\pi-\sin^{-1}\frac{P_m}{P_{max3}}$$
$$\cos\delta_{cr}=\frac{P_m(\delta_{max}-\delta_0)+P_{max3}\cos\delta_{max}-P_{max2}\cos\delta_0}{P_{max3}-P_{max2}}$$

- **Derivation of the last one.** Accelerating area $A_1=\int_{\delta_0}^{\delta_{cr}}(P_m-P_{max2}\sin\delta)d\delta=P_m(\delta_{cr}-\delta_0)+P_{max2}(\cos\delta_{cr}-\cos\delta_0)$.
- Decelerating area $A_2=\int_{\delta_{cr}}^{\delta_{max}}(P_{max3}\sin\delta-P_m)d\delta=P_{max3}(\cos\delta_{cr}-\cos\delta_{max})-P_m(\delta_{max}-\delta_{cr})$.
- Setting $A_1=A_2$, the $P_m\delta_{cr}$ terms cancel and collecting $\cos\delta_{cr}$ on one side gives the formula.

**Numbers** ($P_m=2.5$, $P_{max1}=5$, $P_{max2}=2$, $P_{max3}=4$):

1. $\delta_0=\sin^{-1}(2.5/5)=30^\circ=0.5236$ rad.
2. **Maximum angle.**
   - $\dfrac{P_m}{P_{max}}=\dfrac{2.5}{4}=0.625$.
   - $\sin^{-1}0.625=38.68^\circ$.
   - $\delta_{max}=180^\circ-38.68^\circ=141.3^\circ$.
   - In radians: $141.3\times\dfrac{\pi}{180}=2.4669$ rad.
3. $\delta_{max}-\delta_0=1.9433$ rad. $\cos\delta_{max}=-0.7806$. $\cos\delta_0=0.8660$.
4. Numerator: $2.5\times1.9433+4\times(-0.7806)-2\times0.8660=4.858-3.122-1.732=0.004$.
5. Denominator: $4-2=2$. So $\cos\delta_{cr}\approx0.002$, giving $\delta_{cr}\approx$ **90°**.
:::

<span class="tag">IES 2013</span> A generator sends 2000 MW (base 1000 MVA) to an infinite bus through $X=0.1$ pu, both voltages 1 pu. Find the reactive power at the infinite bus.

:::answer
**Reference equations first.** Sending-end voltage $E\angle\delta$, infinite bus $V\angle0$, line reactance $X$ (all pu). Current from sending to receiving end:
$$I=\frac{E\angle\delta-V}{jX}$$
Complex power at the receiving end is $S_r=P_r+jQ_r=V I^*$. Conjugate the current ($j\to-j$, $\delta\to-\delta$): $I^*=\dfrac{E\angle-\delta-V}{-jX}=\dfrac{j\,(E\cos\delta-jE\sin\delta-V)}{X}$. Multiply by $V$:
$$S_r=\frac{V}{X}\Big[E\sin\delta+j\,(E\cos\delta-V)\Big]$$
Separating real and imaginary parts gives the two reference equations:
$$P=\frac{EV}{X}\sin\delta,\qquad Q_r=\frac{V\,(E\cos\delta-V)}{X}$$
Symbols: $P$ active power transmitted (pu), $Q_r$ reactive power at the receiving end (pu, positive when the bus absorbs), $\delta$ angle between $E$ and $V$.

**Now put in the numbers.**

1. Per unit power: $P=\dfrac{2000\ \text{MW}}{1000\ \text{MVA}}=2$ pu. Given $E=V=1$ pu and $X=0.1$ pu.
2. Angle from the $P$ equation: $2=\dfrac{1\times1}{0.1}\sin\delta=10\sin\delta$, so $\sin\delta=0.2$.
3. Cosine: $\cos\delta=\sqrt{1-\sin^2\delta}=\sqrt{1-0.04}=0.9798$ (take the positive root, since $\delta=11.5^\circ$ is the stable operating point below $90^\circ$).
4. Reactive power: $Q_r=\dfrac{1\times(1\times0.9798-1)}{0.1}=\dfrac{-0.0202}{0.1}=-0.202$ pu.
5. In MVAr: $-0.202\times1000=-202$ MVAr.

- The negative sign means the infinite bus does not absorb reactive power: it **supplies** 202 MVAr into the line.
- By symmetry the generator end also supplies 202 MVAr, since $E=V$ makes the two ends identical.
- Check: the line itself absorbs $I^2X=(2^2+0.202^2)\times0.1=0.404$ pu, which is exactly the two supplies, $0.202+0.202$, added together.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. A 100 MVA, 50 Hz machine has $H=5$ MJ/MVA. Stored energy and acceleration for 20 MW unbalance?

:::answer
**Reference equations.**
$$E_{stored}=H\times S_{rated}\ \text{(MJ)},\qquad M=\frac{GH}{180f}\ \text{MJ·s/elec.°},\qquad\alpha=\frac{P_a}{M}\ \text{elec.°/s}^2$$
$M$ is the angular momentum, and $P_a$ the accelerating power in MW.

1. Stored energy $=5\times100=$ **500 MJ**.
2. $M=\dfrac{100\times5}{180\times50}=0.05556$ MJ·s/elec.°.
3. $\alpha=\dfrac{20}{0.05556}=$ **360 elec.°/s²**.
4. **Check in per unit.**
   - $P_a=\dfrac{20}{100}=0.2$ pu.
   - $\alpha=\dfrac{\omega_sP_a}{2H}=\dfrac{314.16\times0.2}{2\times5}=\dfrac{62.83}{10}=6.283$ rad/s².
   - In degrees: $6.283\times\dfrac{180}{\pi}=360$°/s² ✓.
:::

**Q.** <span class="tag">IES</span> Practice. $E=1.2$, $V=1$, $X=0.6$ pu, $P_m=1$ pu. Initial angle?

:::answer
**Reference equations:**
$$P_{max}=\frac{EV}{X},\qquad\sin\delta_0=\frac{P_m}{P_{max}}$$
1. $P_{max}=\dfrac{1.2\times1}{0.6}=2$ pu.
2. $\sin\delta_0=\dfrac{1}{2}=0.5$, so $\delta_0=$ **30°**.
3. Check: $P_e=2\sin30^\circ=1=P_m$ ✓.
:::

## Interview questions

**Why is δ limited to well below 90° in practice?**

:::answer
**Reasoning with the equation.** The restoring (synchronising) power per radian is $P_s=P_{max}\cos\delta$.

1. At $\delta=30^\circ$: $\cos\delta=0.87$; at $60^\circ$: $0.5$; at $80^\circ$: $0.17$; at $90^\circ$: $0$.
2. So near $90^\circ$ the machine has almost no restoring power, its natural frequency $\omega_n\propto\sqrt{\cos\delta_0}$ drops towards zero, and a small disturbance can pull it out of step.
3. The power $P_{max}\sin\delta$ also gains almost nothing from extra angle near $90^\circ$ (the curve is flat at its peak), so there is little reserve for a load increase.
4. In practice $\delta$ is kept below about $30^\circ$ to $45^\circ$ at full load, leaving margin for swings.
:::

**Limitations of the equal area criterion?**

:::answer
**Limitations, with reasons.**

1. **Only two machines (one against an infinite bus).** The areas are defined from a single $P$–$\delta$ curve, which exists only for one swinging angle. Multi-machine systems need a numerical solution (point-by-point or time-domain simulation).
2. **Constant mechanical power $P_m$.** Governor action is slow (seconds), but it is ignored.
3. **Classical model.** The machine is a constant voltage $E'$ behind $X'_d$. Flux decay, excitation and saliency are ignored.
4. **No damping.** Damper windings and load damping would remove some swing energy, so the criterion is slightly conservative.
5. **Constant impedance loads, fixed network** during each stage.
:::

**Why does fast clearing help?**

:::answer
**Reasoning with areas.**

1. During the fault the rotor gains kinetic energy equal to the accelerating area $A_1=\int_{\delta_0}^{\delta_{c}}(P_m-P_e)\,d\delta$.
2. The longer the fault lasts, the larger $\delta_c$ and the larger $A_1$, because the angle moves forward at constant acceleration $\propto t^2$ (for $P_e=0$: $\delta_c-\delta_0=\tfrac12\alpha t^2$).
3. After clearing, the machine must give up this energy in the decelerating area $A_2$ before $\delta_{max}$ (the unstable point $\pi-\delta_0$ on the post-fault curve).
4. A shorter clearing time means smaller $A_1$ and more room for $A_2$: the machine returns without losing synchronism. That is why fast breakers and relays are used.
:::

**Why can single-pole reclosing help?**

:::answer
**Reasoning.**

1. In a single-phase-to-ground fault, only the faulted phase is opened (by the protection) at both ends; the two healthy phases stay connected.
2. During the dead time (about 0.5 to 1 s, so the secondary arc can extinguish) the two healthy phases still carry power, so $P_e$ does not drop to zero. A typical value is 50 to 70 % of the pre-fault level.
3. With a higher $P_e$ during the fault and dead time, the accelerating area $A_1=\int(P_m-P_e)\,d\delta$ is smaller, so the machine gains less speed.
4. With three-pole tripping, $P_e=0$ for the entire dead time and $A_1$ is largest.
:::

**Why is transient stability limit below steady-state limit?**

:::answer
**Reasoning with the equal-area criterion.**

1. **Steady-state limit:** $\delta=90^\circ$ with $P_{max}$ reached, approached slowly with no momentum.
2. **Transient limit:** after a sudden disturbance the rotor has kinetic energy (area $A_1$). It overshoots $\delta_0$ and swings forward until the decelerating area $A_2=A_1$.
3. For stability the swing must end before $\delta_{max}=\pi-\delta_0$ (past this, $P_e<P_m$ again and the rotor runs away). That is the area $A_2$ that must fit under the curve.
4. Therefore part of the margin up to $P_{max}$ is used up by the swing, so the maximum power that can be transmitted transiently is below $P_{max}$.
:::
