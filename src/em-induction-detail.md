# Induction machines: textbook detail

A step-by-step rebuild of the induction-motor chapter: the rotating field, slip and frequencies, the equivalent circuit, power and torque, starting, speed control, the double-cage rotor, harmonics and the single-phase motor. It adds the derivations and figures that the shorter [Induction machines](em-induction.html) page assumes.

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
The rotor field (made by the rotor currents) rotates at $sN_s$ relative to the rotor, and the rotor itself turns at $(1-s)N_s$, so the rotor field turns at $N_s$ in space: the same as the stator field. Two fields that are stationary relative to each other produce a steady torque. If the rotor ran at $N_s$ (slip zero) there would be no relative motion, no rotor EMF, no current and no torque: the motor can never reach synchronous speed.
:::

:::answer
**Reference equations:** synchronous speed $N_s=\dfrac{120f}{P}$ (rpm), slip $s=\dfrac{N_s-N}{N_s}$, rotor speed $N=(1-s)N_s$, rotor frequency $f_2=sf$. Why: the rotor conductors are cut by the field at the relative speed $sN_s$, so the induced frequency is $s$ times the supply frequency.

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
3. Refer to the stator with the effective turns ratio $a$: $R_2'=a^2R_2$, $X_2'=a^2X_2$.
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

:::answer
**Reference equations:** air-gap (rotor input) power $P_g$ splits as $P_{cu2}=s\,P_g$ and $P_m=(1-s)P_g$, so $P_g:P_{cu2}:P_m=1:s:(1-s)$. Why: the rotor current at slip frequency carries the slip fraction of the air-gap power as heat, and the rest becomes mechanical power at rotor speed $(1-s)N_s$.

Data: $P_g=10$ kW, $s=0.04$.

1. $P_{cu2}=0.04\times10=\mathbf{0.4}$ kW.
2. $P_m=(1-0.04)\times10=\mathbf{9.6}$ kW.
3. Check: $0.4+9.6=10$ kW ✓.
:::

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
:::

:::result Facts to remember
- $T\propto V_1^2$ at any given slip; $T_{max}\propto V^2$; $s_m$ is independent of $V$.
- Small slip (normal running): $T\approx\dfrac{3V_1^2}{\omega_sR_2'}s$, a straight line: $T\propto s$.
- Large slip: $T\approx\dfrac{3V_1^2R_2'}{\omega_sX_2'^2}\dfrac1s$, a hyperbola.
- Adding rotor resistance moves the peak to a larger slip without changing its height (wound-rotor only).
:::

:::answer
**Reference equation:** $\dfrac{T}{T_{max}}=\dfrac{2}{\dfrac s{s_m}+\dfrac{s_m}s}$, where $s_m$ is the slip at maximum torque (Kloss form). Why: from $T=\dfrac{k\,s\,R_2}{R_2^2+s^2X_2^2}$ with $s_m=\dfrac{R_2}{X_2}$ and $T_{max}=\dfrac{k}{2X_2}$ (neglecting the stator impedance), dividing gives the expression above.

Data: $s_m=0.2$; evaluate at $s=0.04$ (running) and at $s=1$ (start).

1. At $s=0.04$: $\dfrac{0.04}{0.2}=0.2$ and $\dfrac{0.2}{0.04}=5$, so $\dfrac T{T_{max}}=\dfrac2{0.2+5}=\mathbf{0.385}$.
2. At start $s=1$: $\dfrac{1}{0.2}=5$ and $\dfrac{0.2}{1}=0.2$, so $\dfrac{T_{st}}{T_{max}}=\dfrac2{5+0.2}=\dfrac{0.4}{1.04}=\mathbf{0.385}$ (using the equivalent form $\dfrac{2s_m}{s_m^2+1}$).
3. Check: the torque is the same at $s$ and at $s_m^2/s$ ($0.04$ and $0.2^2/0.04=1$), because the formula is symmetric under $s\to s_m^2/s$ ✓.
:::

**Stability.** An operating point is stable if a small drop in speed makes the motor torque exceed the load torque (so the motor speeds up again): $\dfrac{dT_m}{d\omega}<\dfrac{dT_L}{d\omega}$. On the falling part of the curve (between $s_m$ and 1) a constant-torque load is unstable.

## 5. Starting

:::derive Starting current and torque
1. Direct on line: $I_{st}=I_{sc}$ (5–7 times full-load current $I_{fl}$). Torque is proportional to the rotor current squared (and $R_2'/s$): $T\propto I_2^2R_2/s$, and at start $s=1$ while at full load $s=s_{fl}$, so $\dfrac{T_{st}}{T_{fl}}=\left(\dfrac{I_{st}}{I_{fl}}\right)^2s_{fl}$ (the rotor current is nearly the stator current).
2. **Autotransformer** with tap ratio $x<1$: motor voltage $xV$, so motor current $xI_{sc}$, supply current $x^2I_{sc}$ (power balance across the transformer). Torque $\propto V^2$: $\dfrac{T_{st}}{T_{fl}}=x^2\left(\dfrac{I_{sc}}{I_{fl}}\right)^2s_{fl}$.
3. **Star–delta:** at start each phase gets $V/\sqrt3$, so phase current $\dfrac{I_{sc\Delta,ph}}{\sqrt3}$; the line current in star is the phase current, whereas in delta the line current is $\sqrt3$ times the phase current: $\dfrac{I_{st(Y)}}{I_{st(\Delta)}}=\dfrac{1/\sqrt3}{\sqrt3}=\dfrac13$. The torque ratio is also $\dfrac13$ (torque $\propto V^2$).
4. **Rotor-resistance starting** (wound rotor): adds $R_{ext}$ in each phase; the starting current falls and the starting torque rises (up to $T_{max}$ when $R_2'+R_{ext}'=X_2'$).
:::

:::answer
**Reference equations:** starting torque to full-load torque $\dfrac{T_{st}}{T_{fl}}=\left(\dfrac{I_{st}}{I_{fl}}\right)^2s_{fl}$ (because $T\propto I_2^2R_2/s$ and the rotor $I_2\propto I$ supply, at start $s=1$, at full load $s=s_{fl}$). With an autotransformer tap $x$ (voltage ratio): motor current $=xI_{sc}$, supply current $=x^2I_{sc}$, torque $\times x^2$. Star–delta start: phase voltage $\dfrac1{\sqrt3}$, line current $\dfrac13$, torque $\dfrac13$ of the direct-on-line values.

Data: $I_{sc}=6I_{fl}$, $s_{fl}=0.04$.

1. **DOL:** $\dfrac{T_{st}}{T_{fl}}=6^2\times0.04=36\times0.04=\mathbf{1.44}$, $I_{st}=6I_{fl}$.
2. **Autotransformer $x=0.7$:** supply current $=0.7^2\times6=0.49\times6=\mathbf{2.94}I_{fl}$.
3. Torque: $0.49\times1.44=\mathbf{0.71}$ of full-load torque.
4. **Star–delta:** $I_{st}=\dfrac{6}{3}=\mathbf{2}I_{fl}$; $\dfrac{T_{st}}{T_{fl}}=\dfrac{1.44}{3}=\mathbf{0.48}$.
5. Check: the ratio torque/current is the same for autotransformer and star-delta: $\dfrac{0.71}{2.94}=0.24$ and $\dfrac{0.48}{2}=0.24$ ✓ (each cuts the torque in step with the supply current).
:::

## 6. Speed control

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

## 7. Double-cage rotor

An outer cage of high-resistance, low-reactance bars (near the surface, little leakage flux) and an inner cage of low-resistance, high-reactance bars (deep in the iron, large leakage).

:::derive Current sharing in the two cages
1. Both cages see the same rotor EMF, so the currents share inversely as the impedances: $\dfrac{I_{outer}}{I_{inner}}=\dfrac{\sqrt{(R_i/s)^2+X_i^2}}{\sqrt{(R_o/s)^2+X_o^2}}$.
2. At start ($s=1$, rotor frequency 50 Hz) the inner reactance is large, so most of the current flows in the outer cage: high resistance, **high starting torque, low starting current**.
3. At running slip (rotor frequency of 1–3 Hz) the reactances are negligible: the current divides inversely as resistance and most of it flows in the low-resistance inner cage: **good running efficiency**.
4. Torque ratio of the cages: $\dfrac{T_{outer}}{T_{inner}}=\dfrac{I_{o}^2R_o}{I_i^2R_i}$.
:::

## 8. Harmonics, cogging and crawling

- **Time harmonics** in the supply current ($6m\pm1$; 5th, 7th, 11th, 13th) give fields of speed $\dfrac{N_s}{6m\pm1}$: the $(6m+1)$th rotates forward, the $(6m-1)$th backward. (Check: the 5th harmonic is negative sequence, so backward at $N_s/5$.)
- **Space harmonics** come from the winding distribution, slotting, saturation and air-gap irregularities. A $(6m\pm1)$th harmonic field has $(6m\pm1)$ times the poles, so rotates at $\dfrac{N_s}{6m\pm1}$.
- **Crawling:** the motor settles at about $N_s/7$ (the 7th space harmonic's synchronous speed), where the harmonic torque adds to the fundamental and the total torque curve has a dip below the load torque, so it cannot accelerate further.
- **Cogging:** a motor may fail to start if the numbers of stator and rotor slots are equal or an integral multiple, because the teeth lock (reluctance torque). Avoided by skewing the rotor bars and choosing unequal slot numbers.

## 9. Single-phase induction motor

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

## 10. Tests

| Test | Conditions | Gives |
|---|---|---|
| No-load | rated voltage, rotor free | core + friction loss; $R_c,X_m$ (same method as the transformer OC test); $P_0=V_{oc}I_0\cos\phi_0$ |
| Blocked rotor | rotor locked, reduced voltage so that $I_{BR}$ is about rated | $R_1+R_2'=\dfrac{P_{BR}}{3I_{BR}^2}$, $Z_{BR}=\dfrac{V_{BR}}{I_{BR}}$, $X_1+X_2'=\sqrt{Z_{BR}^2-(R_1+R_2')^2}$ |

Because the rotor frequency at standstill is the supply frequency, the blocked-rotor reactance is larger than at running slip; for accurate work the blocked-rotor test is done at about 25 % of the rated frequency. $R_1$ is measured separately with DC.

## Practice

**1.** An 8-pole 50 Hz motor runs at 720 rpm. Slip and rotor frequency?

:::answer
**Reference equations:**
$$N_s=\frac{120f}P,\qquad s=\frac{N_s-N}{N_s},\qquad f_2=sf$$
1. $N_s=\dfrac{120\times50}8=750$ rpm.
2. $s=\dfrac{750-720}{750}=$ **0.04**.
3. $f_2=0.04\times50=$ **2 Hz**.
:::

**2.** Air-gap power 15 kW, slip 0.03. Rotor copper loss and mechanical power?

:::answer
**Reference equations** (air-gap power $P_g$ is split in the ratio $s:(1-s)$):
$$P_{cu2}=sP_g,\qquad P_m=(1-s)P_g$$
1. $P_{cu2}=0.03\times15=$ **0.45 kW**.
2. $P_m=0.97\times15=$ **14.55 kW**.
:::

**3.** $R_2'=0.3\ \Omega$, $X_2'=1.5\ \Omega$. Slip at maximum torque; starting torque as a fraction of the maximum?

:::answer
**Reference equations** (slip at maximum torque, and the torque ratio):
$$s_m=\frac{R_2'}{X_2'},\qquad\frac T{T_{max}}=\frac{2}{\dfrac s{s_m}+\dfrac{s_m}s}$$
1. $s_m=\dfrac{0.3}{1.5}=$ **0.2**.
2. At start $s=1$: $\dfrac{T_{st}}{T_{max}}=\dfrac2{\frac1{0.2}+\frac{0.2}1}=\dfrac2{5.2}=\dfrac{0.4}{1.04}=$ **0.385**.
:::

**4.** A motor has $T_{max}=2.5T_{fl}$ and $s_m=0.2$. Find the full-load slip.

:::answer
**Reference equation** (as in question 3): $\dfrac T{T_{max}}=\dfrac{2}{\dfrac s{s_m}+\dfrac{s_m}s}$.

1. At full load $\dfrac{T_{fl}}{T_{max}}=\dfrac1{2.5}=0.4$.
2. $0.4=\dfrac{2}{\frac s{0.2}+\frac{0.2}s}\Rightarrow\dfrac s{0.2}+\dfrac{0.2}s=5$.
3. Multiply by $0.2s$: $s^2+0.04=s\Rightarrow s^2-s+0.04=0$.
4. $s=\dfrac{1\pm\sqrt{1-0.16}}2=\dfrac{1\pm0.9165}{2}$: the small root $s=$ **0.0417** is the stable operating point (the other, 0.958, is on the unstable side of $s_m$).
:::

**5.** Voltage falls by 10 %. Maximum torque changes by?

:::answer
**Reference relation** ($T_{max}=\dfrac{3}{2\omega_s}\dfrac{V_1^2}{R_1+\sqrt{R_1^2+(X_1+X_2')^2}}$, so $T_{max}\propto V^2$; the slip $s_m$ does not depend on $V$).

1. $\dfrac{T_{max,new}}{T_{max}}=(0.9)^2=0.81$.
2. A fall of **19 %**. (The starting torque falls by the same factor.)
:::

## Key points

- Rotating field: amplitude $1.5B_m$, speed $120f/P$.
- $f_2=sf_1$; $P_g:P_{cu}:P_d=1:s:(1-s)$; $T=P_g/\omega_s$.
- $s_m=R_2'/X_2'$ (stator impedance neglected); $T_{max}=\dfrac{3V^2}{2\omega_sX_2'}$; $\dfrac T{T_{max}}=\dfrac2{s/s_m+s_m/s}$.
- Starting: autotransformer $x^2$ in supply current and torque; star–delta $1/3$ of both.
- V/f constant keeps $T_{max}$ constant.
- Single phase: two half-amplitude counter-rotating fields; capacitor start needs 90° between currents.
