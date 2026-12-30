# Induction machines

One chapter: the idea, construction, rotating field, slip and frequencies, equivalent circuit and power flow, torque–slip, starting, speed control and braking, cage types, harmonics, generator action, single-phase motors, tests and the circle diagram, then key points and worked questions.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $n_s=120f/P$, $s=(n_s-n)/n_s$ | synchronous speed (rpm), slip |
| $R_1,X_1,R_2',X_2',X_m$ | per-phase circuit, rotor referred to stator |
| $P_g$ | air-gap power |
| $s_m$, $T_{max}$ | slip at and value of maximum torque |

Balanced supply, per-phase star equivalent, friction and windage separate from $P_g$.

## The idea first

Three-phase currents make a field that rotates. The rotor conductors are cut by it, carry induced current and are dragged along. The rotor can never quite catch up, because then nothing would be induced.

### Construction and rotor types

{{fig:im_construct|Squirrel-cage rotor and wound rotor with slip rings.}}

- **Stator:** laminated silicon-steel core with slots, carrying a three-phase winding. The laminations limit eddy-current loss because the flux alternates at supply frequency.
- **Squirrel-cage rotor:**
  - Bars of aluminium or copper in the slots, short-circuited at each end by end rings.
  - Rugged, cheap, no brushes. The rotor winding behaves as a polyphase winding with as many phases as there are bars under a pole pair, and it takes automatically the same number of poles as the stator.
  - The rotor resistance cannot be changed from outside.
- **Wound rotor (slip-ring):**
  - A three-phase winding with the same number of poles as the stator, brought out to three slip rings.
  - External resistance in the rotor circuit gives a high starting torque, low starting current, and speed control.
  - More costly, needs maintenance of brushes and rings.
- **Air gap:** kept as short as practicable (0.3 to 1 mm), because the magnetising current is drawn across it. A short gap gives a smaller magnetising current and so a higher power factor.
- **Skewed slots:** the rotor slots are skewed by about one stator slot pitch to reduce harmonic torques, noise and cogging.

## 1. The rotating magnetic field

{{fig:im_rotfield|Three space-displaced coils with three time-displaced currents add to a field of constant size that rotates.}}

:::derive Magnitude and speed of the rotating field
1. Three coils a, b, c are displaced $120^\circ$ in space. Each produces a pulsating field along its own axis: $B_a=B_m\cos\omega t\cos\theta$, $B_b=B_m\cos(\omega t-120^\circ)\cos(\theta-120^\circ)$, $B_c=B_m\cos(\omega t-240^\circ)\cos(\theta-240^\circ)$, where $\theta$ is the angle measured round the air gap.
2. Use $\cos A\cos B=\tfrac12[\cos(A-B)+\cos(A+B)]$ on each:
$B_a=\tfrac{B_m}2[\cos(\omega t-\theta)+\cos(\omega t+\theta)]$, $B_b=\tfrac{B_m}2[\cos(\omega t-\theta)+\cos(\omega t+\theta-240^\circ)]$, $B_c=\tfrac{B_m}2[\cos(\omega t-\theta)+\cos(\omega t+\theta-480^\circ)]$.
3. The three terms $\cos(\omega t-\theta)$ are identical and add: $\tfrac{3B_m}2\cos(\omega t-\theta)$.
4. The other three are $\cos(x)$, $\cos(x-240^\circ)$, $\cos(x-480^\circ)=\cos(x-120^\circ)$ with $x=\omega t+\theta$: three equal-size phasors $120^\circ$ apart that add to zero.
5. Result: $B=\dfrac32B_m\cos(\omega t-\theta)$, a wave of constant amplitude $1.5B_m$ travelling round the gap with angular speed $\omega$ (electrical).
6. For $P$ poles, one revolution of the field is $P/2$ electrical cycles, so the mechanical speed is $N_s=\dfrac{120f}{P}$ rpm.
:::

:::result
$$F(\theta,t)=\tfrac32F_m\cos(\omega t-\theta),\qquad N_s=\frac{120f}{P},\qquad s=\frac{N_s-N}{N_s}$$
:::

Reversing any two supply lines reverses the phase sequence and so the direction of rotation.

## 2. Slip and the frequencies in the rotor

Slip $s=\dfrac{N_s-N}{N_s}$, rotor speed $N=(1-s)N_s$. The rotor conductors see the field moving past at $sN_s$, so the rotor EMF has frequency $f_2=sf_1$ and magnitude $E_{2s}=sE_2$ ($E_2$ is the standstill value), and the rotor reactance is $sX_2$.

| Quantity | Standstill ($s=1$) | At slip $s$ |
|---|---|---|
| rotor EMF | $E_2$ | $sE_2$ |
| rotor frequency | $f_1$ | $sf_1$ |
| rotor reactance | $X_2$ | $sX_2$ |
| speed of rotor field relative to rotor | $N_s$ | $sN_s$ |
| speed of rotor field relative to stator | $N_s$ | $N_s$ (always) |

:::why Why must the rotor field be stationary relative to the stator field?

- The rotor field (made by the rotor currents) rotates at $sN_s$ relative to the rotor, and the rotor itself turns at $(1-s)N_s$, so the rotor field turns at $N_s$ in space: the same as the stator field.
- Two fields that are stationary relative to each other produce a steady torque.
- If the rotor ran at $N_s$ (slip zero) there would be no relative motion, no rotor EMF, no current and no torque: the motor can never reach synchronous speed.
:::

The air-gap flux $\phi\propto V/f$ and does not depend on speed or slip (ignoring stator drop).

**Rotor-fed operation.** Supply the rotor and short the stator. The rotor field turns at $N_s$ relative to the rotor, so the rotor turns **opposite** to its own field, at $N$. In space the field then moves at $N_s-N=sN_s$, opposite to the rotor's rotation. Stator currents have frequency $sf$, and both fields are still stationary relative to each other.

:::answer

**Reference equations:**

- Synchronous speed $N_s=\dfrac{120f}{P}$ (rpm), slip $s=\dfrac{N_s-N}{N_s}$, rotor speed $N=(1-s)N_s$, rotor frequency $f_2=sf$.
- **Why:** the rotor conductors are cut by the field at the relative speed $sN_s$, so the induced frequency is $s$ times the supply frequency.

Data: 6 poles, $f=50$ Hz, $s=0.04$.

1. $N_s=\dfrac{120\times50}{6}=\mathbf{1000}$ rpm.
2. $N=(1-0.04)\times1000=\mathbf{960}$ rpm.
3. $f_2=0.04\times50=\mathbf2$ Hz.
4. Check: relative speed $1000-960=40$ rpm $=\dfrac{6\times40}{120}=2$ Hz ✓.
:::

## 3. Equivalent circuit and power flow

{{fig:im_circuit|Per-phase equivalent circuit referred to the stator. The load appears as the resistance R₂′(1−s)/s.}}

:::derive Referring the rotor to the stator frequency
1. Rotor current at slip $s$: $I_2=\dfrac{sE_2}{R_2+jsX_2}$.
2. Divide numerator and denominator by $s$: $I_2=\dfrac{E_2}{R_2/s+jX_2}$. The current is the same, but the circuit now looks like one at supply frequency with a resistance $R_2/s$ and a reactance $X_2$.
3. Refer to the stator with the effective turns ratio $a=\dfrac{E_2}{E_1}$ (rotor over stator, as for a transformer: secondary over primary): $R_2'=\dfrac{R_2}{a^2}$, $X_2'=\dfrac{X_2}{a^2}$.
4. Split $\dfrac{R_2'}{s}=R_2'+R_2'\dfrac{1-s}{s}$. The first part is the rotor copper loss resistance; the second represents the mechanical load.
:::

{{fig:im_power|Power flow in a three-phase induction motor.}}

:::derive Power flow and the ratio 1 : s : (1 − s)
1. Air-gap power (power crossing from stator to rotor) $P_g=3I_2'^2\dfrac{R_2'}{s}$.
2. Rotor copper loss $P_{cu}=3I_2'^2R_2'=sP_g$.
3. Mechanical power developed $P_d=P_g-P_{cu}=(1-s)P_g=3I_2'^2R_2'\dfrac{1-s}s$.
4. So $P_g:P_{cu}:P_d=1:s:(1-s)$.
5. Torque: $T=\dfrac{P_d}{\omega_m}=\dfrac{(1-s)P_g}{(1-s)\omega_s}=\dfrac{P_g}{\omega_s}$ with $\omega_s=\dfrac{2\pi N_s}{60}$: the torque is the air-gap power divided by synchronous speed, which is why $P_g$ is also called the torque in "synchronous watts".
6. Shaft torque is lower than $T$ by the friction and windage: $P_{out}=P_d-P_{fw}$.
:::

Rotor efficiency is $1-s$ (neglecting friction); overall efficiency is always lower.

### Efficiency estimate

If stator losses are taken equal to rotor copper loss $sP_g$ and other losses ignored: input $=(1+s)P_g$, output $=(1-s)P_g$, so
$$\eta\approx\frac{1-s}{1+s}$$

:::answer

**Reference equations:**

- Air-gap (rotor input) power $P_g$ splits as $P_{cu2}=s\,P_g$ and $P_m=(1-s)P_g$, so $P_g:P_{cu2}:P_m=1:s:(1-s)$.
- **Why:** the rotor current at slip frequency carries the slip fraction of the air-gap power as heat, and the rest becomes mechanical power at rotor speed $(1-s)N_s$.

Data: $P_g=10$ kW, $s=0.04$.

1. $P_{cu2}=0.04\times10=\mathbf{0.4}$ kW.
2. $P_m=(1-0.04)\times10=\mathbf{9.6}$ kW.
3. Check: $0.4+9.6=10$ kW ✓.
:::

### Worked example: everything from the equivalent circuit

{{fig:im_phasor|Phasor diagram of the induction motor: V1, I0, I2′ and I1.}}

:::answer
**Reference equations:**

- Exact circuit: $\overline Z_{in}=R_1+jX_1+\bigl(jX_m\parallel(R_2'/s+jX_2')\bigr)$, $\overline I_1=\dfrac{\overline V_1}{\overline Z_{in}}$.
- $\overline V_g=\overline V_1-\overline I_1(R_1+jX_1)$ (air-gap voltage), $\overline I_2'=\dfrac{\overline V_g}{R_2'/s+jX_2'}$.
- $P_g=3I_2'^2\dfrac{R_2'}{s}$, $T=\dfrac{P_g}{\omega_s}$, $P_m=(1-s)P_g$.
- Symbols per phase: $V_1$ phase voltage, $R_1,X_1$ stator, $R_2',X_2'$ rotor referred, $X_m$ magnetising reactance, $s$ slip.

Data: 4-pole, 50 Hz, 400 V (line), star. $R_1=0.5$ Ω, $X_1=1.0$ Ω, $R_2'=0.4$ Ω, $X_2'=1.0$ Ω, $X_m=30$ Ω; core and mechanical losses ignored; $s=0.04$.

1. $V_1=\dfrac{400}{\sqrt3}=\mathbf{230.9}$ V. $\omega_s=\dfrac{2\pi\times1500}{60}=\mathbf{157.1}$ rad/s.
2. Rotor branch: $\dfrac{R_2'}{s}=\dfrac{0.4}{0.04}=10$, so $\overline Z_2=10+j1.0$ Ω.
3. Parallel with $jX_m$:
   - $\overline Z_2\parallel jX_m=\dfrac{(10+j1)(j30)}{10+j31}=\dfrac{-30+j300}{10+j31}$
   - multiply top and bottom by $10-j31$: numerator $9000+j3930$, denominator $1061$
   - result: $\mathbf{8.48+j3.70}$ Ω
4. $\overline Z_{in}=0.5+j1.0+8.48+j3.70=\mathbf{8.98+j4.70}$ Ω, so $|Z_{in}|=10.14$ Ω.
5. $\overline I_1=\dfrac{230.9}{10.14}=\mathbf{22.8}$ A at $-\tan^{-1}\dfrac{4.70}{8.98}=-27.6^\circ$, so $\cos\phi=\mathbf{0.886}$ lagging.
6. Rotor current: air-gap voltage $V_g=\mathbf{210.8}$ V, so $I_2'=\dfrac{210.8}{|10+j1|}=\dfrac{210.8}{10.05}=\mathbf{20.98}$ A.
7. $P_g=3I_2'^2\dfrac{R_2'}{s}=3\times440.1\times10=\mathbf{13.2}$ kW.
8. Rotor copper loss $sP_g=\mathbf{0.53}$ kW. Mechanical power $P_m=0.96\times13.2=\mathbf{12.67}$ kW.
9. $T=\dfrac{13\,200}{157.1}=\mathbf{84.0}$ N·m. Stator copper loss $3\times22.8^2\times0.5=\mathbf{0.78}$ kW.
10. Input $P_{in}=P_g+P_{cu1}=13.2+0.78=\mathbf{13.98}$ kW, so $\eta=\dfrac{12.67}{13.98}=\mathbf{90.7}\,\%$ (before core, friction and windage).
11. Check: $P_{in}=3V_1I_1\cos\phi=3\times230.9\times22.8\times0.886=13.99$ kW ✓ and $P_g:P_{cu2}:P_m=1:0.04:0.96$ ✓.
:::

### Compared with a transformer

| | Transformer | Induction motor |
|---|---|---|
| Core | closed iron path | has an air gap |
| Magnetising reactance $X_m$, core-loss resistance $R_m$ | large | smaller |
| No-load current | about 2–8% of full load | about 30–40% |
| No-load current parts | small watt part and magnetising part | about 5% watt part, 25–30% magnetising |
| No-load pf | low | about 0.2 |

Full-load pf is typically about 0.85. Slots are semi-closed to reduce the effective gap (less magnetising current) while limiting leakage.

Applied voltage halved on no load: Speed hardly changes (no-load slip is tiny either way), but flux and so magnetising current fall: **stator current decreases**. On load it would be different: the current rises to make up the torque.

## 4. Torque–slip characteristic

{{fig:im_torque|Torque against slip for three values of rotor resistance.}}

:::derive Torque, maximum torque and slip at maximum torque
1. Neglect the stator impedance ($V_1$ is across the rotor branch): $I_2'=\dfrac{V_1}{\sqrt{(R_2'/s)^2+X_2'^2}}$.
2. $T=\dfrac{3}{\omega_s}I_2'^2\dfrac{R_2'}s=\dfrac{3}{\omega_s}\dfrac{V_1^2\,R_2'/s}{(R_2'/s)^2+X_2'^2}$.
3. This is maximum-power transfer to the resistance $R_2'/s$ from a source with series reactance $X_2'$: maximum when $\dfrac{R_2'}{s}=X_2'$, so $s_m=\dfrac{R_2'}{X_2'}$.
4. Put it back: $T_{max}=\dfrac3{\omega_s}\dfrac{V_1^2X_2'}{2X_2'^2}=\dfrac{3V_1^2}{2\omega_sX_2'}$. It does not depend on $R_2$.
5. Ratio to the maximum: $\dfrac{T}{T_{max}}=\dfrac{2(R_2'/s)X_2'}{(R_2'/s)^2+X_2'^2}=\dfrac2{\dfrac s{s_m}+\dfrac{s_m}s}$.
6. At standstill ($s=1$): $\dfrac{T_{st}}{T_{max}}=\dfrac{2s_m}{1+s_m^2}$. For $s_m=1$ the starting torque equals the maximum.
7. If the stator impedance is kept: $s_m=\dfrac{R_2'}{\sqrt{R_1^2+(X_1+X_2')^2}}$ and $T_{max}=\dfrac{3V_1^2}{2\omega_s[R_1+\sqrt{R_1^2+(X_1+X_2')^2}]}$.
8. **Exact treatment with the Thevenin equivalent** of the stator side ($V_{th},R_{th},X_{th}$): $T=\dfrac3{\omega_s}\dfrac{V_{th}^2R_2'/s}{(R_{th}+R_2'/s)^2+(X_{th}+X_2')^2}$. Setting $dT/ds=0$ gives $\dfrac{R_2'}{s_m}=\sqrt{R_{th}^2+(X_{th}+X_2')^2}$, the same form as step 7.
9. At full load: $\dfrac{T_{fl}}{T_{max}}=\dfrac2{\dfrac{s_m}{s_{fl}}+\dfrac{s_{fl}}{s_m}}$, and maximum starting torque needs $R_2'=X_2'$ (stator neglected).
:::

:::result Facts to remember
- $T\propto V_1^2$ at any given slip; $T_{max}\propto V^2$; $s_m$ is independent of $V$.
- Small slip (normal running): $T\approx\dfrac{3V_1^2}{\omega_sR_2'}s$, a straight line: $T\propto s$.
- Large slip: $T\approx\dfrac{3V_1^2R_2'}{\omega_sX_2'^2}\dfrac1s$, a hyperbola.
- $T_{max}$ does not depend on $R_2$; the slip at which it occurs does.
- Adding rotor resistance moves the peak to a larger slip without changing its height (wound-rotor only).
:::

:::answer
**Reference equation:** $\dfrac{T}{T_{max}}=\dfrac{2}{\dfrac s{s_m}+\dfrac{s_m}s}$, where $s_m$ is the slip at maximum torque (Kloss form). Why: from $T=\dfrac{k\,s\,R_2}{R_2^2+s^2X_2^2}$ with $s_m=\dfrac{R_2}{X_2}$ and $T_{max}=\dfrac{k}{2X_2}$ (neglecting the stator impedance), dividing gives the expression above.

Data: $s_m=0.2$; evaluate at $s=0.04$ (running) and at $s=1$ (start).

1. At $s=0.04$: $\dfrac{0.04}{0.2}=0.2$ and $\dfrac{0.2}{0.04}=5$, so $\dfrac T{T_{max}}=\dfrac2{0.2+5}=\mathbf{0.385}$.
2. At start $s=1$: $\dfrac{1}{0.2}=5$ and $\dfrac{0.2}{1}=0.2$, so $\dfrac{T_{st}}{T_{max}}=\dfrac2{5+0.2}=\dfrac{0.4}{1.04}=\mathbf{0.385}$ (using the equivalent form $\dfrac{2s_m}{s_m^2+1}$).
3. Check: the torque is the same at $s$ and at $s_m^2/s$ ($0.04$ and $0.2^2/0.04=1$), because the formula is symmetric under $s\to s_m^2/s$ ✓.
:::

### Thevenin form and the three regimes

{{fig:im_thev|Per-phase circuit and its Thevenin equivalent seen from the rotor branch.}}

:::derive Exact torque and maximum torque with the Thevenin equivalent
1. **Idea:** replace everything to the left of the rotor branch ($V_1$, $R_1$, $X_1$, $X_m$) by a single source and impedance.
2. **Thevenin voltage** (open-circuit voltage across the magnetising branch):
   - $\overline V_{th}=\overline V_1\dfrac{jX_m}{R_1+j(X_1+X_m)}$
   - Magnitude (for $R_1\ll X_1+X_m$): $V_{th}\approx V_1\dfrac{X_m}{X_1+X_m}$
3. **Thevenin impedance** (source shorted, $jX_m$ in parallel with $R_1+jX_1$):
   - $\overline Z_{th}=\dfrac{jX_m(R_1+jX_1)}{R_1+j(X_1+X_m)}=R_{th}+jX_{th}$
4. The rotor current is $I_2'=\dfrac{V_{th}}{\sqrt{(R_{th}+R_2'/s)^2+(X_{th}+X_2')^2}}$.
5. Air-gap power and torque:
   - $T=\dfrac{3}{\omega_s}I_2'^2\dfrac{R_2'}{s}=\dfrac{3}{\omega_s}\cdot\dfrac{V_{th}^2\,R_2'/s}{(R_{th}+R_2'/s)^2+(X_{th}+X_2')^2}$
6. This is maximum-power transfer to the load $R_2'/s$ from a source impedance $R_{th}+j(X_{th}+X_2')$. The maximum is when the load resistance equals the magnitude of the rest of the impedance:
   - $\dfrac{R_2'}{s_m}=\sqrt{R_{th}^2+(X_{th}+X_2')^2}$
   - $s_m=\dfrac{R_2'}{\sqrt{R_{th}^2+(X_{th}+X_2')^2}}$
7. Substituting back:
   - $T_{max}=\dfrac{3}{2\omega_s}\cdot\dfrac{V_{th}^2}{R_{th}+\sqrt{R_{th}^2+(X_{th}+X_2')^2}}$
8. **Starting torque** ($s=1$):
   - $T_{st}=\dfrac{3}{\omega_s}\cdot\dfrac{V_{th}^2R_2'}{(R_{th}+R_2')^2+(X_{th}+X_2')^2}$
:::

:::answer
**Reference equations:**

- $s_m=\dfrac{R_2'}{\sqrt{R_{th}^2+(X_{th}+X_2')^2}}$, $T_{max}=\dfrac{3V_{th}^2}{2\omega_s\bigl[R_{th}+\sqrt{R_{th}^2+(X_{th}+X_2')^2}\bigr]}$, $T_{st}=\dfrac{3V_{th}^2R_2'}{\omega_s[(R_{th}+R_2')^2+(X_{th}+X_2')^2]}$.
- $V_{th},Z_{th}$ the Thevenin voltage and impedance.

Data: the motor of the previous example ($R_1=0.5$, $X_1=1.0$, $R_2'=0.4$, $X_2'=1.0$, $X_m=30$ Ω, $V_1=230.9$ V, $\omega_s=157.1$).

1. $V_{th}=230.9\times\dfrac{30}{31}\approx\mathbf{223.5}$ V.
2. $\overline Z_{th}=\dfrac{j30(0.5+j1)}{0.5+j31}=\mathbf{0.468+j0.975}$ Ω, so $R_{th}=0.468$ Ω and $X_{th}=0.975$ Ω.
3. $\sqrt{R_{th}^2+(X_{th}+X_2')^2}=\sqrt{0.219+3.901}=\sqrt{4.120}=2.030$ Ω.
4. $s_m=\dfrac{0.4}{2.030}=\mathbf{0.197}$.
5. $T_{max}=\dfrac{3\times223.5^2}{2\times157.1\times(0.468+2.030)}=\dfrac{149\,850}{784.9}=\mathbf{190.9}$ N·m.
6. $T_{st}=\dfrac{3\times223.5^2\times0.4}{157.1\times[(0.868)^2+(1.975)^2]}=\dfrac{59\,940}{157.1\times4.654}=\mathbf{82.0}$ N·m.
7. Full-load torque was $84.0$ N·m at $s=0.04$, so $\dfrac{T_{max}}{T_{fl}}=2.27$ and $\dfrac{T_{st}}{T_{fl}}=0.98$.
8. Check: the Kloss ratio with $s_m=0.197$ gives $\dfrac{T_{fl}}{T_{max}}=\dfrac{2}{0.203+4.925}=0.39$, i.e. $74$ N·m, close to the exact $84$ N·m (the simple formula neglects the stator impedance) ✓.
:::

{{fig:im_regimes|Torque against slip over the three operating regimes: generating, motoring and plugging.}}

- **Motoring** ($0<s<1$): torque and speed in the same direction.
- **Generating** ($s<0$): the rotor is driven above synchronous speed, the slip is negative, $R_2'/s$ is negative, the air-gap power is negative: the machine **delivers** power to the supply and still needs reactive power for the magnetising current.
- **Plugging** ($s>1$): the rotor is driven against the field direction (or the supply phase sequence is reversed). The rotor takes power from both the supply and the shaft, and dissipates all of it as rotor heat.

**Stability.** An operating point is stable if a small drop in speed makes the motor torque exceed the load torque (so the motor speeds up again): $\dfrac{dT_m}{d\omega}<\dfrac{dT_L}{d\omega}$. On the falling part of the curve (between $s_m$ and 1) a constant-torque load is unstable.

An operating point is stable if just above that speed $T_L>T_M$ and just below it $T_M>T_L$, that is $\dfrac{dT_L}{dN}>\dfrac{dT_M}{dN}$.

## 5. Starting

{{fig:im_starters|Autotransformer, star-delta and rotor-resistance starting.}}

- **At start the slip is 1**, so the rotor impedance is small, the current very large, 5 to 7 times the full-load current, and the power factor low.
- The starting torque is not large, because the low power factor means the rotor current is mostly reactive and $T\propto I_2^2R_2'/s$ with the air-gap flux also reduced by the voltage drop in the stator.

:::derive Starting current and torque for each starting method
1. **Symbols:** $I_{sc}$ and $T_{sc}$ for the current and torque on direct switching ($s=1$, rated voltage). Torque is proportional to the square of the rotor current at the same slip, and so to the **square of the voltage**: $T\propto V^2$.
2. **Direct on line (DOL):** line current $I_{sc}$ (5 to 7 $I_{fl}$), torque $T_{sc}$.
3. **Autotransformer starter,** tap ratio $x<1$:
   - Motor voltage $xV$, so motor current $xI_{sc}$ and motor torque $x^2T_{sc}$.
   - Power balance across the autotransformer ($VI_{line}=xV\cdot xI_{sc}$) gives the **line** current $x^2I_{sc}$.
4. **Star-delta starter** (for a motor that runs in delta, with all six leads brought out):
   - In star each phase gets $\dfrac V{\sqrt3}$, so $x=\dfrac1{\sqrt3}$ for the **phase** voltage.
   - Phase current falls to $\dfrac1{\sqrt3}$ of the delta value. In delta the line current is $\sqrt3\times$ the phase current, so DOL line current is $\sqrt3I_{ph}$ with $I_{ph}=\dfrac{I_{sc}}{\sqrt3}$.
   - In star the line current equals the phase current: $\dfrac{I_{ph}}{\sqrt3}=\dfrac{I_{sc}}{3}$.
   - Torque $\propto V^2$: $\dfrac13T_{sc}$.
5. **Stator resistance (or reactor) starter** reducing the motor voltage to $xV$: motor and line current $xI_{sc}$, torque $x^2T_{sc}$.
6. **Rotor resistance (slip-ring motor):** added resistance $R_{ext}$ per phase **reduces** the starting current and **raises** the starting torque (see below).
7. **Comparison:** star-delta gives $\dfrac13$ line current and torque (like an autotransformer with $x^2=\dfrac13$). The torque per line ampere is the same for the autotransformer and star-delta starters; the rotor-resistance starter is the only one that gives more torque for less current.
:::

:::derive Rotor resistance for maximum starting torque
1. At start, $s=1$. Neglect the stator impedance, so $V_1$ appears across the rotor branch.
2. The torque is $T=\dfrac{3}{\omega_s}\dfrac{V_1^2R}{R^2+X_2'^2}$ with $R=R_2'+R_{ext}'$ the total rotor resistance (referred).
3. Differentiate with respect to $R$ and set to zero:
   - $\dfrac{d}{dR}\left[\dfrac{R}{R^2+X_2'^2}\right]=\dfrac{(R^2+X_2'^2)-2R^2}{(R^2+X_2'^2)^2}=0$
4. So $R^2=X_2'^2$, i.e.
   - $R_2'+R_{ext}'=X_2'$
   - $R_{ext}'=X_2'-R_2'$
5. This puts the maximum torque point at $s_m=1$: $T_{st}=T_{max}$.
6. The same result in rotor quantities: $R_{ext}=X_2-R_2$ (ohms per phase of the rotor).
7. As the motor accelerates the resistance is cut out step by step, so that torque stays near the maximum, and the rotor winding is short-circuited at full speed.
:::

:::answer
**Reference equations:**

- $R_{ext}=X_2-R_2$ for maximum starting torque, $I_2=\dfrac{E_2}{\sqrt{R^2+X_2^2}}$, $T_{st}\propto I_2^2R$.
- $R_2,X_2$ rotor resistance and standstill reactance per phase, $E_2$ standstill rotor EMF per phase.
- **Why:** $T\propto R/(R^2+X^2)$ is greatest when $R=X$.

Data: $E_2=100$ V per phase, $R_2=0.2$ Ω, $X_2=1.0$ Ω. Find the starting current and relative torque without and with the optimum external resistance.

1. **Without $R_{ext}$:** $I_2=\dfrac{100}{\sqrt{0.2^2+1^2}}=\dfrac{100}{1.020}=\mathbf{98.0}$ A. $T_{st}\propto I_2^2R=98.0^2\times0.2=\mathbf{1923}$.
2. **Optimum:** $R_{ext}=1.0-0.2=\mathbf{0.8}$ Ω, total $R=1.0$ Ω.
3. $I_2=\dfrac{100}{\sqrt{1^2+1^2}}=\dfrac{100}{1.414}=\mathbf{70.7}$ A.
4. $T_{st}\propto70.7^2\times1.0=\mathbf{5000}$.
5. Ratio $=\dfrac{5000}{1923}=\mathbf{2.6}$: the starting torque is 2.6 times larger, and the current is 28 % lower.
6. Check: $\dfrac{T_{st}}{T_{max}}=\dfrac{2s_m}{1+s_m^2}$ with $s_m=\dfrac{R}{X}=1$ gives 1 ✓.
:::

:::answer
**Reference equations:**

- $\dfrac{T_{st}}{T_{fl}}=\left(\dfrac{I_{st}}{I_{fl}}\right)^2s_{fl}$ (because $T\propto I_2^2R_2'/s$ and the rotor current is nearly the line current).
- With an autotransformer tap $x$: motor current $xI_{sc}$, supply current $x^2I_{sc}$, torque $\times x^2$.
- Star-delta: line current $\dfrac13$, torque $\dfrac13$ of the DOL values.

Data: $I_{sc}=6I_{fl}$, $s_{fl}=0.04$.

1. **DOL:** $\dfrac{T_{st}}{T_{fl}}=6^2\times0.04=36\times0.04=\mathbf{1.44}$, $I_{st}=6I_{fl}$.
2. **Autotransformer $x=0.7$:** supply current $=0.7^2\times6=0.49\times6=\mathbf{2.94}I_{fl}$.
3. Torque: $0.49\times1.44=\mathbf{0.71}$ of full-load torque.
4. **Star-delta:** $I_{st}=\dfrac63=\mathbf{2}I_{fl}$; $\dfrac{T_{st}}{T_{fl}}=\dfrac{1.44}3=\mathbf{0.48}$.
5. Check: the torque per ampere is the same for both: $\dfrac{0.71}{2.94}=0.24$ and $\dfrac{0.48}{2}=0.24$ ✓.
:::

| Method | Line current | Torque |
|---|---|---|
| Direct on line | $I_{sc}$ | $T_{sc}$ |
| Star-delta | $1/3$ | $1/3$ |
| Autotransformer, tap $x$ | $x^2$ | $x^2$ |
| Stator resistance, voltage $x$ | $x$ | $x^2$ |
| Rotor resistance (slip ring) | reduced | **increased** |

- Direct on line is used for small motors (often quoted as below about 5 HP). Star-delta needs a motor designed to run in delta.
- **Soft starters** (thyristors) ramp the voltage; **VFDs** start at low frequency with rated flux and full torque.

## 6. Speed control and braking

| Method | Idea | Effect |
|---|---|---|
| Stator voltage | at low slip $T\propto sV^2$, so for constant torque $s\propto1/V^2$ | narrow range, poor efficiency; used for fans |
| Rotor resistance (wound) | $s\propto R_2'$ at constant torque | wide range, but rotor loss $=sP_g$ is wasted |
| Pole changing | $N_s=120f/P$ | stepwise, cage motors |
| V/f control | change $f$, keep $V/f$ constant | flux and $T_{max}$ constant, efficient, wide range |
| Slip-power recovery (Kramer, Scherbius) | take the slip power back from the rotor | efficient, large drives |

{{fig:im_vf|Torque–speed curves under constant V/f control.}}

:::derive Why V/f is held constant
1. $E_1\approx V_1=4.44f\Phi_mN_1k_w$, so $\Phi_m\propto\dfrac{V_1}{f}$.
2. $T_{max}=\dfrac{3V_1^2}{2\omega_sX_2'}$ with $X_2'\propto f$ and $\omega_s\propto f$: $T_{max}\propto\dfrac{V_1^2}{f^2}$, constant when $V_1/f$ is constant.
3. The slip at $T_{max}$: $s_m=\dfrac{R_2'}{X_2'}\propto\dfrac1f$. The speed drop $s_mN_s=\dfrac{R_2'}{X_2'}\dfrac{120f}P\propto$ constant: so the curves are parallel (figure).
4. Above the base frequency $V$ stays at its rated value: the flux falls, $T_{max}\propto1/f^2$ (constant power region).
5. At very low $f$ the stator resistance drop matters: apply a **voltage boost** to keep the flux.
:::

### Methods of speed control, with the reasoning

{{fig:im_voltage|Torque-speed curves at reduced stator voltage, with a fan load.}}

:::derive Stator voltage and rotor resistance control
1. **Speed** $N=(1-s)N_s$. Without changing $f$ or $P$ the only handle is the **slip**.
2. **Stator voltage control.**
   - $T\propto V^2$ at each slip, with the same $s_m$ and so a lower peak.
   - For a load whose torque rises steeply with speed (fan, pump), lowering $V$ moves the operating point to higher slip.
   - The range is narrow and the rotor loss $sP_g$ rises, so it is used for small motors and fan drives.
3. **Rotor resistance control (wound rotor).** At small slip the rotor current is nearly in phase with the rotor EMF, and
   - $T\propto\dfrac{s}{R_2}\,V^2$ (small $s$)
4. For the **same torque** at two settings, $\dfrac{s_1}{R_{2,1}}=\dfrac{s_2}{R_{2,2}}$, so
   - $\dfrac{s_2}{s_1}=\dfrac{R_2+R_{ext}}{R_2}$
5. The rotor copper loss is $sP_g$ at the same $P_g$, so the efficiency is limited to about $(1-s)$ at the low speed: **a lossy method**, used for cranes, hoists and intermittent duty.
6. **Pole changing.** $N_s=\dfrac{120f}{P}$. Reversing the current in half of each phase winding changes the number of poles in the ratio 2:1 (consequent poles), as in the figure.
   - Only cage motors (the rotor adapts to the pole number).
   - Gives a speed ratio of 2:1 in steps. For a 4/2-pole motor: 1500 and 3000 rpm at 50 Hz.
7. **Frequency control with $V/f$ constant** is explained above: flux and $T_{max}$ are held constant.
8. **Slip-power recovery** (Kramer, Scherbius): the rotor slip power is rectified and either converted to mechanical power on the shaft (Kramer) or returned to the supply (static Kramer, static Scherbius). The speed is set by the DC-link voltage, the efficiency is high, and the converter only has to handle $sP_g$.
:::

{{fig:im_poles|Changing the number of poles by reversing the current in half the winding.}}

{{fig:im_kramer|Slip-power recovery: the slip power is rectified and returned.}}

:::answer
**Reference equations:**

- $\dfrac{s_2}{s_1}=\dfrac{R_2+R_{ext}}{R_2}$ at constant torque (and $P_g$).
- Rotor copper loss $=sP_g$.
- **Why:** the torque depends on $s/R_2$, so more resistance needs more slip for the same torque.

Data: 4-pole, 50 Hz wound-rotor motor, $R_2=0.2$ Ω, $s=0.04$ at full load. The speed is to be reduced to 1200 rpm at the same torque.

1. $N_s=\dfrac{120\times50}{4}=1500$ rpm. At 1200 rpm: $s_2=\dfrac{1500-1200}{1500}=\mathbf{0.2}$.
2. $\dfrac{s_2}{s_1}=\dfrac{0.2}{0.04}=5=\dfrac{R_2+R_{ext}}{0.2}$, so $R_2+R_{ext}=1.0$ Ω and $R_{ext}=\mathbf{0.8}$ Ω.
3. The rotor copper loss now equals $0.2P_g$, five times the earlier $0.04P_g$.
4. Ideal efficiency (rotor side): $\dfrac{P_m}{P_g}=1-s=\mathbf{0.8}$, so at most about 80 %.
5. Check: the original speed was $(1-0.04)\times1500=1440$ rpm; the new speed $(1-0.2)\times1500=1200$ rpm ✓.
:::

### Braking

The plugging and generating regimes are the $s>1$ and $s<0$ parts of the torque-slip curve in the figure above.

:::derive Plugging, regenerative and dynamic braking
1. **Plugging (reverse-phase-sequence braking).**
   - Swap two stator leads. The field now rotates in the opposite direction at $-N_s$.
   - The rotor is still turning in the original direction at $N$, so the slip is $s=\dfrac{-N_s-N}{-N_s}=1+\dfrac N{N_s}=2-s_0$ (with $s_0$ the slip before the reversal).
   - The torque opposes the rotor motion and acts as a brake. The current is very large (about twice the starting current in a squirrel-cage motor), so $R_{ext}$ is added in a wound rotor:
   - $I=\dfrac{V}{\left|R_1+\dfrac{R_2'+R_{ext}'}{2-s_0}+j(X_1+X_2')\right|}$
   - The supply must be disconnected at zero speed, or the motor runs the other way.
2. **Regenerative braking.**
   - The rotor is driven above $N_s$: the slip is negative, $R_2'/s$ is negative, and the machine delivers $P_g<0$ to the supply.
   - It happens naturally when a hoist is lowered or a pole-changing motor is switched to a lower speed.
   - It cannot slow the machine to zero.
3. **Dynamic (DC injection) braking.**
   - Disconnect the stator from the AC supply and feed DC to two stator terminals.
   - The DC current produces a **stationary** field. The rotor conductors cutting a stationary field have an EMF, so the machine acts like a generator loaded by the rotor resistance.
   - The braking torque is zero at standstill, rises to a peak at a low speed and then falls at higher speed. It increases with the DC current.
   - The kinetic energy is dissipated as heat in the rotor.
4. **Summary:** plugging stops fastest (and heats the rotor most), regeneration saves energy but does not stop, DC injection gives a smooth stop with no reversal risk.
:::

### Induction generator

{{fig:im_selfexc|Self-excitation of an induction generator by a capacitor bank: the capacitor line must cut the magnetisation curve.}}

- Runs above $N_s$ ($s<0$) and feeds active power to the bus.
- It cannot make its own excitation. It **draws lagging vars** from the bus (the magnetising current). It therefore needs either the grid or a capacitor bank.
- **Isolated (self-excited) operation** needs residual flux in the rotor iron and a capacitor bank. The voltage builds along the magnetisation curve until it meets the capacitor line $V=I_mX_C$.
- **Uses:** wind turbines and small hydro on the grid. No synchronising needed: it is simple and robust.

:::answer
**Reference equations:**

- Reactive power for magnetising: $Q=3V_{ph}I_m$.
- Delta bank: $C_\Delta=\dfrac{Q}{3V_L^2\omega}$ per phase; star bank: $C_Y=\dfrac{Q}{3V_{ph}^2\omega}=3C_\Delta$.
- **Why:** each capacitor must supply the machine's magnetising vars.

Data: 400 V (line), 50 Hz, star-connected generator with magnetising current $I_m=8$ A per phase.

1. $V_{ph}=230.9$ V. $Q=3\times230.9\times8=\mathbf{5543}$ var.
2. Delta bank: $C_\Delta=\dfrac{5543}{3\times400^2\times314.16}=\dfrac{5543}{150.8\times10^6}=\mathbf{36.8}\ \mu$F per phase.
3. Star bank: $C_Y=\dfrac{5543}{3\times230.9^2\times314.16}=\mathbf{110.3}\ \mu$F per phase.
4. Check: $C_Y=3C_\Delta$ ✓ (110.3 = 3 × 36.8), but a delta capacitor sees the line voltage (higher voltage rating).
:::

## 7. Cage rotors: deep-bar and double-cage

Each bar carries its own phase of current. The winding behaves as one with as many phases as there are bars under a pole pair, $m_2=\text{bars}/(P/2)$, and adapts itself to any stator pole number.

An outer cage of high-resistance, low-reactance bars (near the surface, little leakage flux) and an inner cage of low-resistance, high-reactance bars (deep in the iron, large leakage).

{{fig:im_deepbar|Current density across a deep bar at start and at running slip.}}

:::derive Current sharing in the two cages
1. Both cages see the same rotor EMF, so the currents share inversely as the impedances: $\dfrac{I_{outer}}{I_{inner}}=\dfrac{\sqrt{(R_i/s)^2+X_i^2}}{\sqrt{(R_o/s)^2+X_o^2}}$.
2. At start ($s=1$, rotor frequency 50 Hz) the inner reactance is large, so most of the current flows in the outer cage: high resistance, **high starting torque, low starting current**.
3. At running slip (rotor frequency of 1–3 Hz) the reactances are negligible: the current divides inversely as resistance and most of it flows in the low-resistance inner cage: **good running efficiency**.
4. Torque ratio of the cages: $\dfrac{T_{outer}}{T_{inner}}=\dfrac{I_{o}^2R_o}{I_i^2R_i}$.
:::

At starting the rotor frequency equals $f$, so current is pushed towards the air-gap side of the slot, where leakage is low. Effective $R_2$ rises and starting torque improves. At running slip the frequency is tiny, current uses the whole bar and $R_2$ is low, so efficiency is good.

| | Outer cage | Inner cage |
|---|---|---|
| Resistance | high | low |
| Leakage reactance | low | high |
| Carries current mainly | at start | at full speed |

The price is higher leakage, so lower $T_{max}$ and power factor than a simple cage.

## 8. Harmonics, cogging and crawling

{{fig:im_crawl|Torque-speed curve with the dip caused by the seventh space harmonic.}}

- **Space harmonics** come from the winding distribution, slotting, saturation and air-gap irregularities. The $n$th space harmonic field has $n$ times the poles, so it rotates at $\dfrac{N_s}{n}$: the 5th backward at $N_s/5$, the 7th forward at $N_s/7$. Triplens give no rotating field.
- **Time harmonics** come from a distorted supply (inverters). The $n$th-order current in the same winding gives a field at $nN_s$, forward for $6m+1$ (7th, 13th) and backward for $6m-1$ (5th, 11th).
- **Crawling:** the motor settles at about $N_s/7$ (the 7th space harmonic's synchronous speed), where the harmonic torque adds to the fundamental and the total torque curve has a dip below the load torque, so it cannot accelerate further.
- **Cogging:** a motor may fail to start if the numbers of stator and rotor slots are equal or an integral multiple, because the teeth lock (reluctance torque). Avoided by skewing the rotor bars and choosing unequal slot numbers.

**Skewing** the rotor bars reduces slot harmonics, noise and cogging, at the cost of higher leakage reactance.

## 9. Single-phase induction motor

A pulsating field equals two fields rotating oppositely (**double revolving field theory**), so starting torque is zero. Backward slip is $2-s$. Starting methods: split phase, capacitor start, capacitor run, shaded pole.

{{fig:im_ddf|Double-revolving-field theory: forward and backward torques give zero net torque at standstill.}}

:::derive Double-revolving-field theory
1. A single winding carries $i=I_m\cos\omega t$ and produces a pulsating field $B=B_m\cos\omega t\cos\theta$.
2. Use $\cos A\cos B=\tfrac12[\cos(A-B)+\cos(A+B)]$: $B=\tfrac{B_m}2\cos(\omega t-\theta)+\tfrac{B_m}2\cos(\omega t+\theta)$.
3. That is two rotating fields of half the amplitude, one forward at $N_s$ and one backward at $N_s$.
4. At standstill both give equal and opposite torque: net $T=0$. The motor does not self-start.
5. If the rotor is turned forward, the forward field has slip $s$ and the backward one $2-s$; the forward torque is larger and the rotor accelerates. The net curve is $T=T_f-T_b$.
6. The motor runs below synchronous speed; because of the backward field its efficiency and power output are lower than those of a three-phase motor of the same frame.
:::

**Making the motor start:** add an auxiliary winding displaced in space and carrying a current out of phase with the main winding, so that the two give a rotating field.

{{fig:im_capstart|Capacitor-start motor: the capacitor makes the auxiliary current lead, giving about 90° between the two currents.}}

| Type | Auxiliary circuit | Starting torque | Notes |
|---|---|---|---|
| Split-phase | high-resistance auxiliary winding | about 1.5 T_fl | phase angle only 30°–45°; low cost; centrifugal switch |
| Capacitor-start | capacitor in series, switched out at 70–80 % speed | 3–4.5 T_fl | high starting torque |
| Capacitor-start capacitor-run | two capacitors; the start one is removed | high | better power factor and torque ripple |
| Permanent-capacitor | one capacitor always in circuit, no switch | low | quiet; fans |
| Shaded-pole | copper ring on part of each pole | very low, low pf | direction from unshaded to shaded part; small fans |

:::derive Capacitor-start condition
1. The main winding current lags $V$ by $\phi_m=\tan^{-1}\dfrac{X_m}{R_m}$.
2. The auxiliary winding with a series capacitor has current leading $V$ by $\phi_a=\tan^{-1}\dfrac{X_c-X_A}{R_A}$.
3. The angle between the currents is $\phi_m+\phi_a$. The starting torque is $T_{st}\propto I_mI_a\sin(\phi_m+\phi_a)$: maximum when $\phi_m+\phi_a=90^\circ$.
4. So $\tan^{-1}\dfrac{X_m}{R_m}+\tan^{-1}\dfrac{X_c-X_A}{R_A}=90^\circ$ fixes the starting capacitor.
:::

Starting torque, lowest to highest: **shaded pole < split phase (resistance start) < capacitor start < capacitor start, capacitor run**.

The last place assumes the capacitor-start capacitor is also used at starting; a single-value (permanent) capacitor-run motor has low starting torque.

## 10. Tests and the circle diagram

| Test | Conditions | Gives |
|---|---|---|
| No-load | rated voltage, rotor free | core + friction loss; $R_c,X_m$ (same method as the transformer OC test); $P_0=V_{oc}I_0\cos\phi_0$ |
| Blocked rotor | rotor locked, reduced voltage so that $I_{BR}$ is about rated | $R_1+R_2'=\dfrac{P_{BR}}{3I_{BR}^2}$, $Z_{BR}=\dfrac{V_{BR}}{I_{BR}}$, $X_1+X_2'=\sqrt{Z_{BR}^2-(R_1+R_2')^2}$ |

Because the rotor frequency at standstill is the supply frequency, the blocked-rotor reactance is larger than at running slip; for accurate work the blocked-rotor test is done at about 25 % of the rated frequency. $R_1$ is measured separately with DC.

It is a graphical form of the equivalent circuit: the stator current locus is a circle. From no-load and blocked-rotor tests it gives current, pf, torque, slip, efficiency and maximum values without loading the machine.

:::derive Circle for the rotor current
1. $I_2=\dfrac{E_2}{\sqrt{(R_2/s)^2+x_2^2}}$
2. $\sin\theta_2=\dfrac{x_2}{\sqrt{(R_2/s)^2+x_2^2}}$
3. Divide: $I_2=\dfrac{E_2}{x_2}\sin\theta_2$
4. This is the polar equation of a circle
:::

:::result
The tip of $\bar I_2$ moves on a circle of diameter $E_2/x_2$.
:::

:::derive No-load and blocked-rotor tests
1. **No-load test** (rated voltage, rotor free, no mechanical load): the slip is nearly zero, so $R_2'/s$ is very large and the rotor branch carries almost no current. The circuit reduces to the shunt branch.
2. Measure line voltage $V_0$, line current $I_0$ and three-phase input $P_0$ (per phase values for a star winding: $V_{ph}=V_0/\sqrt3$).
3. No-load power factor:
   - $\cos\phi_0=\dfrac{P_0}{\sqrt3V_0I_0}$
4. Core-loss (watt) and magnetising components:
   - $I_w=I_0\cos\phi_0$
   - $I_\mu=I_0\sin\phi_0$
5. Shunt parameters:
   - $R_c=\dfrac{V_{ph}}{I_w}$
   - $X_m=\dfrac{V_{ph}}{I_\mu}$
6. The input $P_0$ includes core, friction and windage and a little stator copper loss. The friction and windage are separated by plotting $P_0$ against $V^2$ and extrapolating to $V=0$.
7. **Blocked-rotor test** (rotor locked, **reduced** voltage so that the current is about rated): now $s=1$ and the rotor branch is much smaller than the magnetising branch, which is neglected.
8. Measure $V_{BR}$, $I_{BR}$ and $P_{BR}$. Per phase:
   - $Z_{BR}=\dfrac{V_{BR}/\sqrt3}{I_{BR}}$
   - $R_{BR}=\dfrac{P_{BR}}{3I_{BR}^2}=R_1+R_2'$
   - $X_{BR}=\sqrt{Z_{BR}^2-R_{BR}^2}=X_1+X_2'$
9. $R_1$ is measured with DC (and corrected for temperature), so $R_2'=R_{BR}-R_1$. The leakage reactances are split $X_1=X_2'$ for ordinary cage motors, and $X_1:X_2'=0.5:0.5$ for class A and B, $0.4:0.6$ for class C and $0.3:0.7$ for class D.
10. Because the rotor frequency at standstill is $f$ (not $sf$), $X_{BR}$ is larger than at running slip; for accurate work the blocked-rotor test is run at reduced frequency.
:::

:::answer
**Reference equations:**

- No-load: $\cos\phi_0=\dfrac{P_0}{\sqrt3V_0I_0}$, $R_c=\dfrac{V_{ph}}{I_0\cos\phi_0}$, $X_m=\dfrac{V_{ph}}{I_0\sin\phi_0}$.
- Blocked rotor: $R_{BR}=\dfrac{P_{BR}}{3I_{BR}^2}$, $Z_{BR}=\dfrac{V_{BR}/\sqrt3}{I_{BR}}$, $X_{BR}=\sqrt{Z_{BR}^2-R_{BR}^2}$.
- **Why:** each test isolates one branch of the circuit.

Data: no-load $V_0=400$ V, $I_0=8$ A, $P_0=480$ W. Blocked rotor $V_{BR}=110$ V, $I_{BR}=35$ A, $P_{BR}=1500$ W. $R_1=0.15$ Ω.

1. $\cos\phi_0=\dfrac{480}{\sqrt3\times400\times8}=\mathbf{0.0866}$; $I_w=0.693$ A; $I_\mu=8\sin\phi_0=\mathbf{7.97}$ A.
2. $R_c=\dfrac{230.9}{0.693}=\mathbf{333}$ Ω and $X_m=\dfrac{230.9}{7.97}=\mathbf{28.97}$ Ω.
3. $Z_{BR}=\dfrac{110/\sqrt3}{35}=\dfrac{63.5}{35}=\mathbf{1.814}$ Ω.
4. $R_{BR}=\dfrac{1500}{3\times35^2}=\mathbf{0.408}$ Ω, so $R_2'=0.408-0.15=\mathbf{0.258}$ Ω.
5. $X_{BR}=\sqrt{1.814^2-0.408^2}=\mathbf{1.768}$ Ω, so $X_1=X_2'=\mathbf{0.884}$ Ω.
6. Short-circuit current at **rated** voltage: $I_{sc}=35\times\dfrac{400}{110}=\mathbf{127.3}$ A, with power factor $\dfrac{1500}{\sqrt3\times110\times35}=\mathbf{0.225}$ lagging.
7. Check: $\sqrt{0.408^2+1.768^2}=1.814$ ✓ and $\dfrac{I_{sc}}{I_0}=15.9$, a typical ratio.
:::

### Circle diagram

{{fig:im_circle|Circle diagram built from the no-load and blocked-rotor tests.}}

:::derive Constructing the circle diagram
1. **Basis:** the circuit (stator impedance $R_{1}+jX_{1}$ in series with a rotor branch of variable resistance $R_2'/s$) behaves as a series circuit with a variable resistance. The tip of the current phasor of such a circuit moves on a **circle** whose diameter is $\dfrac{V}{X}$ (see the derivation above) and which is along the line at $90^\circ$ to the voltage.
2. **Choose scales:** current scale (for example 1 cm = 10 A) and, since power $=\sqrt3VI\cos\phi$, a power scale from the same drawing.
3. **Draw the voltage** vertically. From $O$ draw $OO'$ = no-load current $I_0$ at angle $\phi_0$.
4. **Draw $OA$** = short-circuit current at rated voltage: $I_{sc}=I_{BR}\dfrac{V}{V_{BR}}$ at angle $\phi_{sc}$ (with $\cos\phi_{sc}=\dfrac{P_{BR}}{\sqrt3V_{BR}I_{BR}}$).
5. **The circle:** centre on the horizontal line through $O'$ (parallel to the axis perpendicular to $V$), passing through $O'$ and $A$.
6. **Output line $O'A$:** from the no-load point to the short-circuit point. Output is zero at both ends.
7. **Torque line:** found by dividing the vertical drop $AB$ (from $A$ to the horizontal through $O'$) in the ratio of the rotor copper loss to the stator copper loss at the blocked rotor, $R_2'$ to $R_1$, at a point $C$. $O'C$ is the **torque (air-gap power) line**.
8. **For any load point $P$ on the circle:** drop a vertical $PQ$ to the horizontal base line through $O$. $PQ$ is the input power (to scale). Going down from $P$ it cuts the output line at $R$, the torque line at $S$ and the horizontal through $O'$ at $T$:
   - $PR$ = output power (shaft)
   - $RS$ = rotor copper loss
   - $PS$ = rotor input (air-gap power), proportional to the **torque**
   - $ST$ = stator copper loss
   - $TQ$ = constant losses (core, friction and windage)
9. **Efficiency** $=\dfrac{PR}{PQ}$, **slip** $=\dfrac{RS}{PS}$, **power factor** $=\dfrac{PQ}{OP}$ (current $OP$).
10. **Maximum values:** maximum output at the point of the circle farthest from the output line ($PR$ longest); maximum torque at the point farthest from the torque line; maximum power factor at the tangent from $O$ to the circle.
:::

:::answer
**Reference equations:**

- Short-circuit current at rated voltage $I_{sc}=I_{BR}\dfrac{V}{V_{BR}}$; $\cos\phi_{sc}=\dfrac{P_{BR}}{\sqrt3V_{BR}I_{BR}}$.
- Stator to rotor copper-loss ratio at blocked rotor: $R_1:R_2'$.
- $\eta=\dfrac{\text{output}}{\text{input}}$ for a point read from the diagram.

Data: the tests above. Find the data needed to start the diagram, and the maximum power factor using the equivalent circuit.

1. $OO'=I_0=\mathbf{8}$ A at $\phi_0=\cos^{-1}0.0866=85.0^\circ$ from the voltage axis.
2. $OA=I_{sc}=\mathbf{127.3}$ A at $\phi_{sc}=\cos^{-1}0.225=77.0^\circ$.
3. Rotor to stator copper loss at blocked rotor: $R_2':R_1=0.258:0.150$, so the point $C$ divides the vertical drop in that ratio.
4. Constant losses at rated voltage (no load): $P_0=480$ W; blocked-rotor copper loss at rated voltage: $1500\times\left(\dfrac{400}{110}\right)^2=\mathbf{19.8}$ kW.
5. Check: $P_{sc}=\sqrt3\times400\times127.3\times0.225=19.8$ kW ✓.
:::

## 11. Scaling and proportionality

| Change | $T_{max}$ | $s_m$ | $T_{start}$ |
|---|---|---|---|
| voltage $\times k$ | $\times k^2$ | same | $\times k^2$ |
| $R_2'\times k$ | same | $\times k$ | rises while $s_m<1$ |
| frequency up, $V/f$ fixed | about same | $\propto1/f$ | falls |
| rotor copper loss | $=sP_g$ | | |

## Key points

- Rotating field: amplitude $1.5B_m$, speed $N_s=120f/P$. Reverse rotation by swapping any two supply leads.
- $s=(N_s-N)/N_s$; rotor frequency $sf$; rotor EMF $sE_2$; rotor field runs at $N_s$ in space and $sN_s$ relative to the rotor. $\phi\propto V/f$.
- $P_g:P_{cu}:P_d=1:s:(1-s)$; $T=P_g/\omega_s$; rotor efficiency $\le1-s$; $\eta\approx\dfrac{1-s}{1+s}$ if stator loss equals rotor loss.
- $s_m=R_2'/X_2'$; $T_{max}=\dfrac{3V^2}{2\omega_sX_2'}$, independent of $R_2$; $\dfrac T{T_{max}}=\dfrac2{s/s_m+s_m/s}$; $T\propto V^2$. Added rotor resistance: starting torque up (until $R_2'=X_2'$), starting current down, efficiency down.
- Starting: $T_{st}/T_{fl}=(I_{st}/I_{fl})^2s_{fl}$. Star–delta: current and torque $1/3$. Autotransformer tap $x$: line current $x^2$, torque $x^2$. Stator reactor $x$: current $x$, torque $x^2$.
- No-load current is large (air gap): about 30–50% of full load, pf about 0.2.
- Harmonics: 5th space harmonic backward at $N_s/5$; 7th forward at $N_s/7$ (crawling). Cogging when stator and rotor slots are equal or integrally related: cure with unequal slots and skewed bars.
- Deep-bar and double-cage: high resistance at start, low when running; price is higher leakage.
- V/f control keeps flux and $T_{max}$ constant below base speed; above it, voltage fixed and flux falls.
- Single phase: two half-amplitude counter-rotating fields; capacitor start needs 90° between currents. Starting torque: shaded pole < split phase < capacitor start.
- **Equivalent circuit:** $P_g=3I_2'^2R_2'/s$, $P_{cu2}=sP_g$, $P_m=(1-s)P_g$, $T=P_g/\omega_s$. Thevenin: $V_{th}=V_1X_m/(X_1+X_m)$, $s_m=R_2'/\sqrt{R_{th}^2+(X_{th}+X_2')^2}$.
- **Starting:** DOL $I_{sc}$; autotransformer $x^2$ (line) and $x^2$ (torque); star-delta $1/3$ and $1/3$; rotor resistance $R_{ext}=X_2-R_2$ gives $T_{st}=T_{max}$ with less current.
- **Speed control:** rotor resistance $s_2/s_1=(R_2+R_{ext})/R_2$ (lossy, efficiency about $1-s$); voltage control $T\propto V^2$; pole changing 2:1; $V/f$ constant; Kramer and Scherbius return the slip power.
- **Braking:** plugging slip $2-s$, current limited by rotor resistance, cut out at zero speed; regenerative above $N_s$; DC injection for a smooth stop.
- **Generator:** $s<0$, needs lagging vars; self-excitation capacitance $C_\Delta=Q/(3V_L^2\omega)$, $C_Y=3C_\Delta$.
- **Tests:** no-load $R_c=V_{ph}/I_w$, $X_m=V_{ph}/I_\mu$; blocked rotor $R_1+R_2'=P_{BR}/3I_{BR}^2$, $X_1+X_2'=\sqrt{Z_{BR}^2-R_{BR}^2}$; circle diagram: $PR$ output, $RS$ rotor Cu, $ST$ stator Cu, $TQ$ constant loss.

## Practice numericals

**1.** 4-pole 50 Hz motor runs at 1440 rpm with 10 kW air-gap power. Find slip, rotor copper loss and torque.

:::answer
**Reference equations** (induction motor, $f$ supply frequency, $P$ poles):
$$N_s=\frac{120f}{P},\quad s=\frac{N_s-N}{N_s},\quad P_{cu,rotor}=sP_g,\quad P_{mech}=(1-s)P_g,\quad T=\frac{P_g}{\omega_s},\ \omega_s=\frac{2\pi N_s}{60}$$

- $P_g$ is the air-gap power crossing from stator to rotor.
- **Why $sP_g$:** the rotor receives $P_g$; a fraction $s$ of it is lost as $I^2R$ heat and the rest becomes mechanical.

1. $N_s=\dfrac{120\times50}{4}=1500$ rpm.
2. $s=\dfrac{1500-1440}{1500}=$ **0.04**.
3. Rotor copper loss $=0.04\times10\,000=$ **400 W**.
4. $\omega_s=\dfrac{2\pi\times1500}{60}=157.08$ rad/s.
5. $T=\dfrac{10\,000}{157.08}=$ **63.7 N·m**.
6. Developed (mechanical) power $=(1-0.04)\times10=$ **9.6 kW**; check $400+9600=10\,000$ W ✓.
:::

**2.** $s_m=0.2$, $T_{max}=2\,T_{fl}$. Find full-load slip.

:::answer
**Reference equation** (torque–slip curve, stator impedance neglected):
$$\frac{T}{T_{max}}=\frac{2}{\dfrac{s}{s_m}+\dfrac{s_m}{s}}$$
1. At full load $\dfrac{T_{fl}}{T_{max}}=\dfrac12$, so $\dfrac{s}{s_m}+\dfrac{s_m}{s}=4$.
2. **Solve for $u$.** Let $u=\dfrac{s}{s_m}$, so the equation is $u+\dfrac1u=4$.
   - Multiply both sides by $u$: $u^2+1=4u$.
   - Bring all terms to one side: $u^2-4u+1=0$.
3. $u=\dfrac{4\pm\sqrt{16-4}}{2}=2\pm\sqrt3$, so $u=0.268$ or $3.73$. The stable operating point is on the low-slip side, $u<1$.
4. $s=0.268\times0.2=0.0536=$ **5.4 %**.
:::

**3.** DOL starting current is 6 times full load, $s_{fl}=4\%$. Find star–delta starting torque.

:::answer
**Reference equation** (torque is proportional to the square of the rotor current, and to slip at low slip):
$$\frac{T_{st}}{T_{fl}}=\left(\frac{I_{st}}{I_{fl}}\right)^2s_{fl}$$

- **Why.** $T\propto I_2^2R_2/s$, and at starting $s=1$, at full load $s=s_{fl}$.
- So $\dfrac{T_{st}}{T_{fl}}=\dfrac{I_{2,st}^2}{I_{2,fl}^2}\cdot s_{fl}$.

1. DOL: $\dfrac{T_{st}}{T_{fl}}=6^2\times0.04=1.44$.
2. Star–delta starting applies $1/\sqrt3$ of the voltage per phase, so the phase current and the line current fall to $1/3$ of the DOL values, and torque falls to $\left(\dfrac1{\sqrt3}\right)^2=\dfrac13$.
3. Star–delta torque $=\dfrac{1.44}{3}=$ **0.48 $T_{fl}$** (line current $2\times I_{fl}$).
:::

**4.** An 8-pole 50 Hz motor runs at 720 rpm. Slip and rotor frequency?

:::answer
**Reference equations:**
$$N_s=\frac{120f}P,\qquad s=\frac{N_s-N}{N_s},\qquad f_2=sf$$
1. $N_s=\dfrac{120\times50}8=750$ rpm.
2. $s=\dfrac{750-720}{750}=$ **0.04**.
3. $f_2=0.04\times50=$ **2 Hz**.
:::

**5.** Air-gap power 15 kW, slip 0.03. Rotor copper loss and mechanical power?

:::answer
**Reference equations** (air-gap power $P_g$ is split in the ratio $s:(1-s)$):
$$P_{cu2}=sP_g,\qquad P_m=(1-s)P_g$$
1. $P_{cu2}=0.03\times15=$ **0.45 kW**.
2. $P_m=0.97\times15=$ **14.55 kW**.
:::

**6.** $R_2'=0.3\ \Omega$, $X_2'=1.5\ \Omega$. Slip at maximum torque; starting torque as a fraction of the maximum?

:::answer
**Reference equations** (slip at maximum torque, and the torque ratio):
$$s_m=\frac{R_2'}{X_2'},\qquad\frac T{T_{max}}=\frac{2}{\dfrac s{s_m}+\dfrac{s_m}s}$$
1. $s_m=\dfrac{0.3}{1.5}=$ **0.2**.
2. At start $s=1$: $\dfrac{T_{st}}{T_{max}}=\dfrac2{\frac1{0.2}+\frac{0.2}1}=\dfrac2{5.2}=\dfrac{0.4}{1.04}=$ **0.385**.
:::

**7.** A motor has $T_{max}=2.5T_{fl}$ and $s_m=0.2$. Find the full-load slip.

:::answer
**Reference equation** (as in question 3): $\dfrac T{T_{max}}=\dfrac{2}{\dfrac s{s_m}+\dfrac{s_m}s}$.

1. At full load $\dfrac{T_{fl}}{T_{max}}=\dfrac1{2.5}=0.4$.
2. $0.4=\dfrac{2}{\frac s{0.2}+\frac{0.2}s}\Rightarrow\dfrac s{0.2}+\dfrac{0.2}s=5$.
3. Multiply by $0.2s$: $s^2+0.04=s\Rightarrow s^2-s+0.04=0$.
4. $s=\dfrac{1\pm\sqrt{1-0.16}}2=\dfrac{1\pm0.9165}{2}$: the small root $s=$ **0.0417** is the stable operating point (the other, 0.958, is on the unstable side of $s_m$).
:::

**8.** Voltage falls by 10 %. Maximum torque changes by?

:::answer
**Reference relation** ($T_{max}=\dfrac{3}{2\omega_s}\dfrac{V_1^2}{R_1+\sqrt{R_1^2+(X_1+X_2')^2}}$, so $T_{max}\propto V^2$; the slip $s_m$ does not depend on $V$).

1. $\dfrac{T_{max,new}}{T_{max}}=(0.9)^2=0.81$.
2. A fall of **19 %**. (The starting torque falls by the same factor.)
:::

**9.** <span class="tag">GATE</span> Practice. $s_m=0.2$, $T_{max}=200$ N·m, stator impedance neglected. Torque at $s=0.04$ and at start.

:::answer
**Reference equation:** $T=\dfrac{2T_{max}}{\dfrac{s}{s_m}+\dfrac{s_m}{s}}$.

1. **At $s=0.04$:** $\dfrac{s}{s_m}=0.2$, $\dfrac{s_m}{s}=5$, sum $=5.2$. $T=\dfrac{2\times200}{5.2}=$ **76.9 N·m**.
2. **At start ($s=1$):** $\dfrac{1}{0.2}=5$, $\dfrac{0.2}{1}=0.2$, sum $=5.2$. $T_{st}=\dfrac{400}{5.2}=$ **76.9 N·m**.
3. They are equal because the torque expression is unchanged when $s\to s_m^2/s$, and $s_m^2=0.04$, which is exactly $0.04\times1$.
:::

## Past exam questions (worked)

<span class="tag">IES 2014</span> A 4-pole, 50 Hz slip-ring motor is fed on the rotor side with the stator shorted, and runs at 1440 rpm. Find stator frequency and the field speeds.

:::answer
**Reference equations** (frequencies and speeds):
$$N_s=\frac{120f}{P},\quad s=\frac{N_s-N}{N_s},\quad f_{other\ winding}=sf$$

- **Reasoning.** With the supply on the rotor, the rotor field rotates at $N_s=1500$ rpm *relative to the rotor*, in a direction opposite to the rotor's own rotation (motor action).
- The stator is shorted and sees this field moving at the difference of the speeds.

1. $N_s=\dfrac{120\times50}{4}=1500$ rpm.
2. The rotor turns at 1440 rpm. The field relative to the stator turns at $1500-1440=60$ rpm in the direction **opposite** to the rotor.
3. Slip $s=\dfrac{1500-1440}{1500}=0.04$. **Stator frequency** $=sf=0.04\times50=$ **2 Hz** (check: $\dfrac{4\times60}{120}=2$ Hz).
4. Stator field speed: 60 rpm relative to the stator (opposite to rotation); $60+1440=$ **1500 rpm relative to the rotor**.
5. The stator field and the rotor field both rotate at the same speed in space, so the speed of one relative to the other is **zero**.
:::

<span class="tag">IES 2013</span> 400 V, 6-pole, 50 Hz star motor, $R_1=R_2'=1$ Ω, $X_1=X_2'=2$ Ω, turns ratio 2.3. (a) Speed when regenerating 100 N·m. (b) Plugging from 950 rpm with current limited to 1.5 times full-load value: external resistance and braking torque.

:::answer
**Reference equations** (per-phase equivalent circuit, rotor referred to the stator; $V_{ph}=400/\sqrt3=230.9$ V; $X=X_1+X_2'=4$ Ω; $\omega_s=\dfrac{2\pi\times1000}{60}=104.72$ rad/s; $N_s=\dfrac{120\times50}6=1000$ rpm):
$$T=\frac{3}{\omega_s}\cdot\frac{V_{ph}^2\,(R_2'/s)}{(R_1+R_2'/s)^2+X^2},\qquad I=\frac{V_{ph}}{\sqrt{(R_1+R_2'/s)^2+X^2}}$$
**(a) Regenerating at 100 N·m.** Torque is negative; let $a=R_2'/s=1/s$.

1. $-100=\dfrac{3\times230.9^2\,a}{104.72\,[(1+a)^2+16]}$. $3\times230.9^2=160\,000$.
2. $-100\times104.72\,[(1+a)^2+16]=160\,000a$, so $(1+a)^2+16=-15.28a$.
3. $a^2+2a+17+15.28a=0\Rightarrow a^2+17.28a+17=0$.
4. $a=\dfrac{-17.28\pm\sqrt{298.6-68}}{2}=\dfrac{-17.28\pm15.19}{2}$: $a=-1.045$ or $-16.23$. The root $-16.23$ is on the stable (low-slip) side.
5. $s=\dfrac1a=-0.0616$. $N=N_s(1-s)=1000\times1.0616=$ **1062 rpm** (above synchronous speed).

**(b) Plugging from 950 rpm.** Full-load current is the current at $s=\dfrac{1000-950}{1000}=0.05$.

6. **Full-load current.**
   - Impedance per phase at $s=0.05$: $Z=\left|\left(1+\dfrac{1}{0.05}\right)+j4\right|$.
   - $\dfrac{1}{0.05}=20$, so the real part is $1+20=21$.
   - $Z=|21+j4|=\sqrt{21^2+4^2}=\sqrt{441+16}=\sqrt{457}=21.38$ Ω.
   - $I_{fl}=\dfrac{230.9}{21.38}=10.80$ A.
   - Limit: $1.5\times10.80=16.2$ A.
7. On plugging, the field reverses and the slip becomes $s=\dfrac{1000-(-950)}{1000}=1.95$.
8. **Impedance needed to hold the current to 16.2 A.**
   - Required impedance: $\dfrac{230.9}{16.2}=14.25$ Ω.
   - It equals $\sqrt{\left(1+\dfrac{R'}{1.95}\right)^2+4^2}$.
   - Square both sides: $14.25^2=203.1=\left(1+\dfrac{R'}{1.95}\right)^2+16$.
   - Subtract 16: $\left(1+\dfrac{R'}{1.95}\right)^2=187.1$.
   - Square root: $1+\dfrac{R'}{1.95}=13.68$.
9. **Resistance.**
   - $\dfrac{R'}{1.95}=13.68-1=12.68$.
   - $R'=12.68\times1.95=24.7$ Ω: the total referred rotor resistance.
   - External referred resistance $=24.7-1=23.7$ Ω.
10. Actual rotor resistance $=\dfrac{23.7}{2.3^2}=$ **4.48 Ω** per phase.
11. Torque $=\dfrac{3I^2(R'/s)}{\omega_s}=\dfrac{3\times16.2^2\times(24.7/1.95)}{104.72}=$ **95 N·m** (braking).
:::

<span class="tag">IES 2016</span> A 12-pole, 50 Hz motor takes 250 A, 100 kW on short circuit; rotor resistance (referred) equals stator resistance. Find starting torque.

:::answer
**Reference equations** (blocked-rotor test; the rotor is stationary, $s=1$). The input power $P_{sc}$ is lost as stator copper ($I^2R_1$) and rotor copper ($I^2R_2'$) (core loss is neglected at the low test voltage). The air-gap power at start is the power entering the rotor:
$$P_g=I^2R_2',\qquad T_{st}=\frac{P_g}{\omega_s},\qquad N_s=\frac{120f}{P}$$
1. $R_2'=R_1$ and the same current flows, so rotor copper $=$ stator copper $=\dfrac{100}{2}=50$ kW.
2. $P_g=I^2R_2'=$ **50 kW** (at $s=1$ all of it is rotor copper).
3. $N_s=\dfrac{120\times50}{12}=500$ rpm, $\omega_s=\dfrac{2\pi\times500}{60}=52.36$ rad/s.
4. $T_{st}=\dfrac{50\,000}{52.36}=$ **955 N·m** (at the test voltage; at rated voltage it would be larger by $(V_{rated}/V_{test})^2$).
:::

## Interview questions

**Why can an induction motor never run at synchronous speed?**

:::answer
**Reasoning with the equation.** The rotor emf is $E_2=sE_{20}$ and its frequency $f_2=sf$.

1. At synchronous speed $s=0$, so $E_2=0$: the rotor conductors are carried round with the field and cut no flux.
2. No emf means no rotor current, so no torque ($T\propto sE_{20}\cdot I_2\cos\phi_2$).
3. The motor therefore always runs slightly below synchronous speed ($s$ about 0.02 to 0.06 at full load): just enough slip to give the torque the load requires.
:::

**Why is the no-load current of an induction motor much larger than a transformer's?**

:::answer
**Reasoning with reluctance.**

1. Magnetising current $I_m=\dfrac{\Phi\,\mathcal R}{N}$ is set by the circuit's reluctance.
2. A transformer has a closed iron core with no air gap: $\mathcal R$ is tiny, so $I_m$ is only 2 to 5 % of the rated current.
3. An induction motor must send flux across the **air gap** (0.3 to 1 mm), of reluctance $\dfrac{g}{\mu_0A}$, which is about a thousand times that of the same length of iron. Most of the mmf is used on the gap.
4. So the no-load current is 30 to 50 % of the rated current and the no-load power factor is low (0.1 to 0.2).
:::

**Why does a single-phase motor not start by itself?**

:::answer
**Reasoning with the double-revolving field theory.**

1. One stator winding carrying alternating current produces a **pulsating** (not rotating) mmf: $F\cos\omega t\cos\theta=\tfrac F2\cos(\omega t-\theta)+\tfrac F2\cos(\omega t+\theta)$.
2. This is two rotating fields of equal magnitude, one forward and one backward.
3. At standstill the rotor has equal slip with respect to both, so the forward and backward torques are equal and opposite: the net starting torque is zero.
4. A push in either direction makes one torque larger than the other, and the motor then runs: so it needs an auxiliary starting method (a second winding with a capacitor or resistance, to make a rotating field at start).
:::
