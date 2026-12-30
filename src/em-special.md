# Special motors and duty classes

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $\beta_s$ | step angle (degrees) |
| $m$, $N_s$, $N_r$ | stator phases, stator poles or teeth, rotor teeth |
| $f_p$ | pulse rate (pulses per second) |
| $t_{on}$, $t_{off}$ | loaded and resting times in a duty cycle |
| $T_{rms}$ | RMS torque over a cycle |

## The idea first

Ordinary motors are built to run. These are built to do something particular: move a known angle, follow a command, run on either AC or DC, or survive a load that comes and goes.

## Stepper motor <span class="tag">PSC / KSEB</span> <span class="tag">GATE</span>

Each pulse turns the rotor by one fixed step, so position is known by counting pulses: **open-loop** positioning, with holding torque at standstill.

{{fig:stepper|Excitation in turn pulls the rotor round in steps.}}

:::derive Step angle
1. The excitation pattern of $m$ phases moves through one rotor tooth pitch in $m$ steps
2. Tooth pitch $=360^\circ/N_r$
3. $\beta_s=360^\circ/(mN_r)$
4. Equivalently $\beta_s=\dfrac{N_s-N_r}{N_sN_r}\times360^\circ$ for a variable-reluctance stepper
:::

:::result
$$\beta_s=\frac{360^\circ}{mN_r},\qquad\text{steps per revolution}=\frac{360}{\beta_s},\qquad n=\frac{\beta_sf_p}{360}\ \text{rev/s}$$
:::

| Type | Rotor | Step angle | Holding torque unexcited |
|---|---|---|---|
| variable reluctance | toothed soft iron | small | none |
| permanent magnet | magnet poles | large (7.5–15° or more) | detent torque |
| hybrid | toothed with magnet | very small (commonly 1.8°) | detent torque |

Drive modes: full step, half step (halves $\beta_s$), microstepping. Too fast a pulse rate causes missed steps (pull-in and pull-out torque limits).

## Servo motors

Closed-loop actuators with feedback of position or speed.

| | DC servo | AC (two-phase) servo |
|---|---|---|
| Control | armature voltage (fast) or field | control winding voltage, $90^\circ$ from reference |
| Design | long, thin armature: low inertia | high rotor resistance so that torque falls steadily with speed |
| Use | large power, fast response | small instrument drives |

A high rotor resistance ($s_m>1$) gives a falling torque–speed line, which is stable, and prevents single-phase running when the control voltage is removed. Armature-controlled DC servo: $\dfrac{\Omega(s)}{V_a(s)}\approx\dfrac{K_m}{1+s\tau_m}$, $\tau_m=\dfrac{JR_a}{K_tK_b+R_aB}$.

## Universal and BLDC motors

**Universal motor:** a series motor with laminated field, runs on DC or AC because armature and field currents reverse together. Very high speed, high power per kg; mixers, drills. Compensating winding reduces reactance.

**Brushless DC:** permanent magnets on the rotor, stator windings switched electronically using Hall sensors. Trapezoidal EMF (PMSM has sinusoidal).

**Other single-phase motors** (split phase, capacitor, shaded pole, reluctance, hysteresis) are in [Induction machines](em-induction.html). Hysteresis motor: smooth, constant torque up to synchronous speed; used in clocks and recorders.

**Why the hysteresis motor gives constant torque.** At slip $s$ the rotor iron is taken round its loop $sf$ times a second, so hysteresis loss $P_h=sfV\oint H\,dB$. Air-gap power is $P_h/s$, independent of slip, so torque is constant from standstill to synchronous speed. The **eddy current** part is $\propto(sf)^2$; divided by $s$ it gives a torque proportional to slip, which vanishes at synchronous speed.

## Duty classes (IEC 60034-1)

| Class | Name |
|---|---|
| S1 | continuous running: steady temperature reached |
| S2 | short time: cools fully before the next run |
| S3 | intermittent periodic |
| S4 | intermittent periodic with starting |
| S5 | intermittent periodic with starting and electric braking |
| S6 | continuous operation, periodic load |
| S7 | continuous operation with electric braking |
| S8 | continuous operation with linked load and speed changes |
| S9 | non-periodic load and speed variation |
| S10 | discrete constant loads and speeds |

{{fig:duty|Temperature rise under three kinds of duty.}}

## Heating, cooling and rating

:::derive Temperature rise
1. Heat in = heat stored + heat lost: $p\,dt=C_{th}\,d\theta+A\lambda_h\theta\,dt$
2. Solve: $\theta=\theta_f(1-e^{-t/\tau_h})+\theta_ie^{-t/\tau_h}$
3. $\theta_f=p/A\lambda_h$, $\tau_h=C_{th}/A\lambda_h$
:::

:::result

- **Equivalent torque (or current) method:** $T_{rms}=\sqrt{\dfrac{\sum T_k^2t_k}{\sum t_k}}$.
- **Short-time rating:** ignoring constant losses, $\dfrac{P_{short}}{P_{cont}}=\dfrac1{\sqrt{1-e^{-t/\tau_h}}}$.
- **Duty ratio** $=t_{on}/(t_{on}+t_{off})$.
:::

A **flywheel** (load equalisation) with a drooping-speed motor evens out peaks, as in rolling mills.

## Choosing a motor

| Load | Motor |
|---|---|
| traction, cranes, hoists | DC series or inverter-fed induction |
| lathe, pump, fan | cage induction |
| high starting torque | slip ring induction, DC compound |
| constant speed, pf correction | synchronous |
| positioning without feedback | stepper |
| hand tools, mixers | universal |
| press, punch | compound or high-slip motor with flywheel |

## Comparison table

| | Stepper | Servo |
|---|---|---|
| loop | usually open | closed |
| speed range | low to medium | wide |
| torque at high speed | falls quickly | maintained |
| cost | low | higher |

## Scaling table

| Change | Effect |
|---|---|
| pulse rate doubled | speed doubled |
| rotor teeth doubled | step angle halved |
| duty on-time shorter | permissible load higher |
| better cooling | $\tau_h$ falls, continuous rating rises |

## Worked numericals

**1.** <span class="tag">PSC / KSEB</span> Practice. 4-phase stepper with 50 rotor teeth. Step angle.

:::answer
**Reference equation** (stepper motor):
$$\beta=\frac{360^\circ}{m\,N_r}$$

- $m$ number of phases (stator excitation states per rotor-tooth pitch), $N_r$ rotor teeth.
- **Why:** the rotor tooth pitch is $\dfrac{360^\circ}{N_r}$; each phase switching moves the rotor by $\dfrac1m$ of that.

1. $\beta=\dfrac{360}{4\times50}=\dfrac{360}{200}=$ **1.8°**.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). The same at 1000 pulses per second. Speed in rpm.

:::answer
**Reference equation:**
$$N\ (\text{rpm})=\frac{\beta\times f_{step}}{360}\times60$$
where $f_{step}$ is the pulse rate (steps per second).

1. Speed in degrees per second $=1.8\times1000=1800^\circ/\text{s}$.
2. In revolutions per second $=\dfrac{1800}{360}=5$ rev/s.
3. $N=5\times60=$ **300 rpm**.
:::

**3.** <span class="tag">GATE</span> Practice. VR stepper with 8 stator and 6 rotor teeth.

:::answer
**Reference equation** (variable-reluctance stepper):
$$\beta=\frac{N_s-N_r}{N_sN_r}\times360^\circ$$

- **Why.** The stator tooth pitch is $\dfrac{360}{N_s}$ and the rotor tooth pitch $\dfrac{360}{N_r}$.
- Each step aligns the next rotor tooth to the next stator tooth, and the rotor moves by the difference of the two pitches.

1. $\dfrac{360}{6}-\dfrac{360}{8}=60-45=15^\circ$.
2. Using the formula: $\dfrac{8-6}{8\times6}\times360=\dfrac{2}{48}\times360=$ **15°**.
:::

**4.** <span class="tag">IES</span> Practice. Torque 100 N·m for 10 s, 50 N·m for 20 s, rest 10 s (no cooling change). RMS torque.

:::answer
**Reference equation** (equivalent heating, since losses $\propto T^2$):
$$T_{rms}=\sqrt{\frac{\sum T_i^2t_i}{\sum t_i}}$$
1. $T_1^2t_1=100^2\times10=100\,000$.
2. $T_2^2t_2=50^2\times20=50\,000$.
3. Rest period: torque 0, time 10 s (adds to the total time, not to the numerator, because no cooling change is assumed).
4. Total time $=10+20+10=40$ s.
5. $T_{rms}=\sqrt{\dfrac{150\,000}{40}}=\sqrt{3750}=$ **61.2 N·m**.
:::

**5.** <span class="tag">ISRO</span> Practice. $\tau_h=90$ min. Short-time rating for 30 min relative to continuous.

:::answer
**Reference equations.** Heating: $\theta=\theta_f\left(1-e^{-t/\tau_h}\right)$, where the final temperature rise $\theta_f\propto$ losses $\propto P^2$. For a short-time load $P_{st}$ that reaches the same temperature rise as the continuous rating $P_c$ after time $t$:
$$\theta_{f,st}\left(1-e^{-t/\tau_h}\right)=\theta_{f,c}\ \Rightarrow\ \left(\frac{P_{st}}{P_c}\right)^2=\frac1{1-e^{-t/\tau_h}}$$
1. $\dfrac t{\tau_h}=\dfrac{30}{90}=\dfrac13$. $e^{-1/3}=0.7165$.
2. $1-0.7165=0.2835$, $\sqrt{0.2835}=0.5324$.
3. $\dfrac{P_{st}}{P_c}=\dfrac1{0.5324}=$ **1.88**: the motor may carry 1.88 times its continuous rating for 30 minutes.
:::

**6.** <span class="tag">PSC / KSEB</span> Practice. Steps needed to rotate $90^\circ$ with a $1.8^\circ$ motor in half-step mode.

:::answer
**Reference equation:** number of steps $=\dfrac{\text{angle}}{\text{step angle}}$. In half-step mode the step angle is half the full-step angle.

1. Half-step angle $=\dfrac{1.8^\circ}{2}=0.9^\circ$.
2. Steps $=\dfrac{90}{0.9}=$ **100**. (In full-step mode it would be 50.)
:::

**7.** <span class="tag">GATE</span> Practice. Final temperature rise 60 °C, $\tau_h=1$ h. Rise after 1 h from cold.

:::answer
**Reference equation** (thermal heating curve):
$$\theta(t)=\theta_f\left(1-e^{-t/\tau_h}\right)$$
1. $\theta_f=60$ °C, $\dfrac{t}{\tau_h}=1$.
2. $\theta=60\times(1-e^{-1})=60\times0.6321=$ **37.9 °C**.
3. (After 1 time constant a body has reached 63.2 % of its final rise.)
:::

**8.** <span class="tag">IES</span> Practice. A motor runs 4 min loaded and 6 min off. Duty ratio.

:::answer
**Reference equation:**
$$\text{Duty ratio}=\frac{t_{on}}{t_{on}+t_{off}}$$
1. $t_{on}=4$ min, cycle $=4+6=10$ min.
2. Duty ratio $=\dfrac4{10}=$ **0.4 (40 %)**.
:::

## Concept questions

**Why can a stepper work without feedback?**

:::answer
**Reasoning.**

1. The step angle is fixed by the construction: $\beta=360^\circ/(mN_r)$. One pulse moves the rotor exactly one step, so the position is the number of pulses times $\beta$: open-loop control.
2. The rotor locks in at each step by the holding torque, and the positioning error does not add up from step to step: the error stays within about $\pm5\%$ of a step.
3. The one condition is that no step is missed: the load torque and the pulse rate must stay inside the pull-in and pull-out torque curves. If a step is lost, the error stays, as there is no feedback to correct it.
:::

**Why does a universal motor run on AC?**

:::answer
**Reasoning with the torque equation.** In a series (universal) motor $T\propto\Phi I_a$ and $\Phi\propto I$, so $T\propto I^2$.

1. The field and the armature carry the same current $i=I_m\sin\omega t$.
2. When the current reverses, the flux reverses too, and the product $\Phi i\propto i^2\ge0$ does not change sign.
3. So the torque is unidirectional (pulsating at $2\omega$, with a positive average), and the motor runs on ac as well as dc. The field core is laminated to avoid eddy-current loss, and a compensating winding limits the armature reaction and commutation problems.
:::

**Why is a small-diameter rotor used in servo motors?**

:::answer
**Reasoning with the equation.** Mechanical time constant $\tau_m=\dfrac{JR}{k_Tk_E}$, and acceleration $\alpha=\dfrac{T}{J}$.

1. Rotor inertia $J\propto$ (mass)(radius)² $\propto r^4L$ (for a solid cylinder, $J=\tfrac12\pi\rho Lr^4$). A small diameter reduces $J$ sharply.
2. Torque $\propto r^2L$ (air-gap area times lever arm), so torque-to-inertia $\propto\dfrac{1}{r^2}$: the smaller the diameter, the higher the acceleration.
3. A low $J$ also gives a small $\tau_m$ (fast response to a command), which servo drives need.
:::

**Why can a motor be overloaded for a short duty?**

:::answer
**Reasoning with the heating equation.** $\theta(t)=\theta_f(1-e^{-t/\tau_h})$, with $\theta_f\propto$ loss $\propto I^2$.

1. A motor's thermal time constant is long (tens of minutes to hours). The insulation is limited by the **temperature rise**, not by the current at any one instant.
2. For a short time $t\ll\tau_h$ the temperature rises only partly: $\theta\approx\theta_f\dfrac{t}{\tau_h}$. So a current much above the continuous rating can be carried until the permitted rise is reached.
3. Short-time rating $=\dfrac{1}{\sqrt{1-e^{-t/\tau_h}}}\times$ continuous rating (e.g. 1.88× for 30 min with $\tau_h=90$ min).
:::
