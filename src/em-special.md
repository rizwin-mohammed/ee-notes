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
**Equivalent torque (or current) method:** $T_{rms}=\sqrt{\dfrac{\sum T_k^2t_k}{\sum t_k}}$. **Short-time rating:** ignoring constant losses, $\dfrac{P_{short}}{P_{cont}}=\dfrac1{\sqrt{1-e^{-t/\tau_h}}}$. **Duty ratio** $=t_{on}/(t_{on}+t_{off})$.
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
$360/(4\times50)=1.8^\circ$.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). The same at 1000 pulses per second. Speed in rpm.

:::answer
$1.8\times1000/360=5$ rev/s $=300$ rpm.
:::

**3.** <span class="tag">GATE</span> Practice. VR stepper with 8 stator and 6 rotor teeth.

:::answer
$(8-6)\times360/48=15^\circ$.
:::

**4.** <span class="tag">IES</span> Practice. Torque 100 N·m for 10 s, 50 N·m for 20 s, rest 10 s (no cooling change). RMS torque.

:::answer
$\sqrt{(10^4\times10+2500\times20)/40}=61.2$ N·m.
:::

**5.** <span class="tag">ISRO</span> Practice. $\tau_h=90$ min. Short-time rating for 30 min relative to continuous.

:::answer
$1/\sqrt{1-e^{-1/3}}=1.88$.
:::

**6.** <span class="tag">PSC / KSEB</span> Practice. Steps needed to rotate $90^\circ$ with a $1.8^\circ$ motor in half-step mode.

:::answer
$90/0.9=100$.
:::

**7.** <span class="tag">GATE</span> Practice. Final temperature rise 60 °C, $\tau_h=1$ h. Rise after 1 h from cold.

:::answer
$60(1-e^{-1})=37.9$ °C.
:::

**8.** <span class="tag">IES</span> Practice. A motor runs 4 min loaded and 6 min off. Duty ratio.

:::answer
0.4 (40%).
:::

## Concept questions

**Why can a stepper work without feedback?**

:::answer
Each pulse gives a fixed movement, so long as no step is missed, and errors do not accumulate.
:::

**Why does a universal motor run on AC?**

:::answer
Field and armature currents reverse together, so torque keeps its direction.
:::

**Why is a small-diameter rotor used in servo motors?**

:::answer
Low inertia gives a high torque-to-inertia ratio and fast response.
:::

**Why can a motor be overloaded for a short duty?**

:::answer
Temperature takes time to rise; insulation is limited by temperature, not by current alone.
:::
