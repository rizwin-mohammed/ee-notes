# Power electronics: devices and thyristors

This page builds the device side of power electronics from the ground up: what a power switch is, why it loses power, how each device (diode, BJT, MOSFET, IGBT, thyristor family) works, how to rate, protect and trigger it, and how to connect devices in series or parallel. The converters built from these devices are on the pages for [rectifiers](el-power-rectifiers.html), choppers and inverters.

## Conventions and symbols

| Symbol | Meaning | Unit |
|---|---|---|
| $v_T$, $i_T$ | voltage across and current through the switch | V, A |
| $V_{on}$ | on-state voltage drop | V |
| $t_{on}$, $t_{off}$ | turn-on and turn-off intervals | s |
| $T$, $f$ | switching period and frequency | s, Hz |
| $Q_{rr}$, $t_{rr}$, $I_{RM}$ | reverse-recovery charge, time and peak current of a diode | C, s, A |
| $I_L$, $I_H$ | latching and holding current of a thyristor | A |
| $t_q$, $t_c$ | device turn-off time and circuit turn-off time | s |
| $\theta$ | thermal resistance | °C/W |
| FF | form factor $I_{rms}/I_{av}$ | – |

## 1. The power device as a switch

### Why a switch
A transistor used as an amplifier sits at a high voltage **and** a high current at once, so it dissipates a lot of power. A switch is at one of two extremes: ON (large current, almost zero voltage) or OFF (high voltage, almost zero current). In both extremes the product $v\,i$ is small, so very little is lost. That is the reason power converters use switches.

{{fig:pe_swmodes|The four modes of operation of a switch on the v–i plane.}}

A real device allows only some of these four modes. The classification below says which.

| Property | Meaning | Examples |
|---|---|---|
| uncontrolled | turns on and off by the circuit alone | diode |
| semi-controlled | turned on by a signal, off by the circuit | SCR, TRIAC |
| fully controlled | on and off by a signal | BJT, MOSFET, IGBT, GTO |
| unidirectional current | current in one direction only | diode, BJT, IGBT, SCR, GTO |
| bidirectional current | current in both directions | MOSFET (through its body diode), TRIAC, RCT, DIAC |
| unipolar voltage blocking | blocks one polarity only | diode, BJT, MOSFET, RCT |
| bipolar voltage blocking | blocks both polarities | SCR, GTO, TRIAC, IGBT (symmetrical types) |
| continuous gate signal needed | must be held on | BJT, MOSFET, IGBT |
| latching | stays on after a short pulse | SCR, GTO, TRIAC |

:::result Concept: current-controlled and voltage-controlled

- BJT and thyristors are **current**-controlled (the gate or base must supply current).
- MOSFET and IGBT are **voltage**-controlled (the gate is insulated by SiO₂, so it draws current only to charge its capacitance), and so need very little drive power.
:::

## 2. Power loss in a switch

### Average power and the three loss kinds
Voltage and current are periodic, so the power is $p(t)=v(t)\,i(t)$ and the average over a period is
$$P_{av}=\frac1T\int_0^Tv(t)\,i(t)\,dt$$
Special cases: if $v=V$ is constant, $P_{av}=V\,I_{av}$; if $i=I$ is constant, $P_{av}=I\,V_{av}$; for a resistor, $P_{av}=I_{rms}^2R$ (always use rms for resistive power).

1. **Conduction loss**, while ON: average of $V_{on}\,i_{on}$ over the period.
2. **Blocking loss**, while OFF: average of $V\,i_{leak}$. It is negligible in modern devices.
3. **Switching loss**, during the transitions.

{{fig:pe_swloss|During a linear turn-on the voltage falls and the current rises at the same time, so their product is a parabola.}}

:::derive Switching loss in one turn-on
1. Take straight-line transitions over the interval $0\le t\le t_{on}$: $v=V\left(1-\dfrac t{t_{on}}\right)$ falls from $V$ to 0, and $i=I\dfrac t{t_{on}}$ rises from 0 to $I$.
2. Power during the transition: $p=vi=VI\,\dfrac t{t_{on}}\left(1-\dfrac t{t_{on}}\right)$.
3. Peak power: set $dp/dt=0$: $1-\dfrac{2t}{t_{on}}=0$, so $t=\dfrac{t_{on}}2$ and $p_{max}=VI\times\tfrac12\times\tfrac12=\dfrac{VI}4$.
4. Energy lost: $E_{on}=\displaystyle\int_0^{t_{on}}p\,dt=VI\left[\dfrac{t^2}{2t_{on}}-\dfrac{t^3}{3t_{on}^2}\right]_0^{t_{on}}=VI\,t_{on}\left(\tfrac12-\tfrac13\right)=\dfrac{VI\,t_{on}}6$.
5. The same argument for turn-off gives $E_{off}=\dfrac{VI\,t_{off}}6$.
6. This energy is lost every cycle, so the average switching loss is $P_{sw}=\dfrac{E_{on}+E_{off}}T=\dfrac{VI\,f}6\,(t_{on}+t_{off})$.
:::

:::result Concept: why high frequency costs efficiency

- Switching loss $\propto f\,(t_{on}+t_{off})$.
- Doubling the switching frequency doubles it.
- A device with short transitions (MOSFET) can switch fast; a slow one (thyristor, GTO) must switch at low frequency.
:::

:::answer

**Reference equations** (linear voltage and current overlap):

- Energy per transition $E=\dfrac{V\,I\,t}{6}$
- Peak instantaneous power $\dfrac{VI}4$ at the mid-point of the transition
- Switching power $P_{sw}=f\,(E_{on}+E_{off})$.
- **Why:** with $v$ falling and $i$ rising linearly, $p=VI\,\tau(1-\tau)$ with $\tau=t/t_{on}$ whose peak is $VI/4$ and whose integral is $VIt_{on}/6$.

Data: $V=400$ V, $I=20$ A, $t_{on}=t_{off}=1$ µs, $f=20$ kHz.

1. $E_{on}=E_{off}=\dfrac{400\times20\times10^{-6}}{6}=1.33\times10^{-3}$ J $=\mathbf{1.33}$ mJ.
2. Peak power $=\dfrac{400\times20}{4}=\mathbf{2}$ kW (for about 0.5 µs only).
3. $P_{sw}=20\,000\times(1.33+1.33)\times10^{-3}=\mathbf{53.3}$ W.
:::

## 3. Power diode

### Structure and why it looks like this
A signal diode is a thin p–n junction. A power diode has a thick, lightly doped **drift layer** (n⁻) between the p⁺ and n⁺ layers. The thick layer lets the depletion region spread so that it can hold hundreds or thousands of volts without breaking down. The layers are stacked vertically (not side by side) so the current spreads over the whole chip area.

{{fig:pe_diodestruct|A power diode: the n⁻ drift layer blocks the voltage; during conduction it is flooded with carriers.}}

:::why Why does the thick drift layer not cause a high on-state drop?

- When the diode conducts, holes from the p⁺ side and electrons from the n⁺ side enter the n⁻ layer in large numbers.
- The layer then holds many more carriers than its doping provides, which cuts its resistance by a large factor.
- This is **conductivity modulation**.
- The price is that all this stored charge must be removed again before the diode can block: that causes reverse recovery.
:::

### Reverse recovery
When the current is forced to fall through zero, the stored charge keeps the diode conducting backwards for a short time.

{{fig:pe_trr|Reverse-recovery current. The shaded area is the recovered charge Q_rr.}}

:::derive Recovery time and peak reverse current
1. The current falls at rate $di/dt$ (set by the external circuit) from the forward value, through zero, to the reverse peak $-I_{RM}$ over time $t_a$: $I_{RM}=t_a\dfrac{di}{dt}$.
2. Then it returns to zero over time $t_b$; total $t_{rr}=t_a+t_b$. The softness factor is $S=t_b/t_a$, so $t_{rr}=t_a(1+S)$.
3. The recovered charge is the area of the triangle: $Q_{rr}=\tfrac12I_{RM}\,t_{rr}$.
4. Put $I_{RM}=\dfrac{t_{rr}}{1+S}\dfrac{di}{dt}$ into step 3: $Q_{rr}=\dfrac{t_{rr}^2}{2(1+S)}\dfrac{di}{dt}$.
5. So $t_{rr}=\sqrt{\dfrac{2(1+S)\,Q_{rr}}{di/dt}}$ and $I_{RM}=\sqrt{\dfrac{2\,Q_{rr}\,di/dt}{1+S}}$.
6. For a fast, snappy diode ($S\ll1$) this is the usual form $t_{rr}=\sqrt{2Q_{rr}/(di/dt)}$ and $I_{RM}=\sqrt{2Q_{rr}\,di/dt}$.
:::

:::answer

**Reference equations** (snappy recovery):

- $Q_{rr}=\tfrac12I_{RM}t_{rr}$ and $I_{RM}=\dfrac{di}{dt}\,t_{rr}$ (the current falls at the rate $di/dt$ for the whole $t_{rr}$), so $t_{rr}=\sqrt{\dfrac{2Q_{rr}}{di/dt}}$ and $I_{RM}=\sqrt{2Q_{rr}\dfrac{di}{dt}}$.

Data: $Q_{rr}=12$ µC, $\dfrac{di}{dt}=50$ A/µs $=5\times10^7$ A/s.

1. $t_{rr}=\sqrt{\dfrac{2\times12\times10^{-6}}{5\times10^7}}=\sqrt{4.8\times10^{-13}}=\mathbf{0.69}\ \mu$s.
2. $I_{RM}=5\times10^7\times0.69\times10^{-6}=\mathbf{34.6}$ A.
3. Check: $\tfrac12\times34.6\times0.69\times10^{-6}=11.9\ \mu$C $\approx12$ µC ✓.
:::

| Diode type | Recovery | Use |
|---|---|---|
| general purpose | slow (tens of µs), $S\approx1$ | rectifiers at line frequency |
| fast recovery | short ($<$ 5 µs), $S\ll1$ is possible; made faster by gold or platinum doping, which raises the on-state drop | choppers, inverters |
| Schottky | metal–semiconductor, majority carriers, recovery in nanoseconds, low drop, low reverse voltage rating | low-voltage high-frequency supplies |

### A diode with R, L or C load

{{fig:pe_dioderlc|Diode in series with a supply and a pure R, L or C: how long it conducts.}}

:::derive Conduction period for each load
1. **R:** $i=v_s/R$ while $v_s>0$, so the diode conducts for $\pi$ and blocks for $\pi$.
2. **L:** $L\dfrac{di}{dt}=V_m\sin\omega t$, so $i=\dfrac{V_m}{\omega L}(1-\cos\omega t)$. This is never negative, so with an ideal inductor the diode never turns off once it conducts (the current has a DC component $V_m/\omega L$). In practice the winding resistance makes it turn off after a long time. Conduction is counted as $2\pi$ per cycle.
3. **C:** $i=C\dfrac{dv}{dt}=\omega CV_m\cos\omega t$ is positive until $\omega t=\pi/2$. At that instant the capacitor holds $V_m$; afterwards $v_s$ falls below $V_m$, the diode is reverse biased and the capacitor stays charged. Conduction is $\pi/2$, once.
:::

## 4. BJT, MOSFET and IGBT

{{fig:pe_bjtchar|Output characteristic of a BJT: the three regions.}}

| BJT region | $J_{CB}$ | $J_{BE}$ | Use |
|---|---|---|---|
| cut-off | reverse | reverse | OFF switch |
| active | reverse | forward | amplifier |
| saturation | forward | forward | ON switch |

- **Switch condition:** the base current must exceed $I_{BS}=I_{C(sat)}/\beta_{min}$. A drive larger than $I_{BS}$ (overdrive) drives deeper into saturation, giving a lower $V_{CE(sat)}$ but a longer turn-off storage time.
- **Safe operating area (SOA):** the region of $(v_{CE},i_C)$ in which the device can work without damage. Going outside it (for example, high voltage and high current together) causes second breakdown.
- **Negative temperature coefficient of the current gain:** a hotter device takes more current, so heats up more. Two BJTs in parallel therefore cannot share current stably, and one can run away.

:::result Concept: MOSFET and IGBT
| | MOSFET | IGBT |
|---|---|---|
| control | $v_{GS}$ (voltage) | $v_{GE}$ (voltage) |
| carriers | majority only (unipolar) | both (bipolar) |
| current direction | both (body diode) | one (collector to emitter) |
| temperature coefficient of resistance | positive: parallel operation is easy | positive in the usual range |
| speed | fastest | slower than MOSFET (tail current) |
| conduction loss | large at high voltage ($R_{DS(on)}$ rises steeply) | low (conductivity modulation) |
| input impedance | very high (SiO₂) | very high |
OFF if the gate voltage is below the threshold ($v_{GS(th)}$ or $v_{GE(th)}$); ON when it is above the value that brings the device into the ohmic (saturated switch) region.
:::

{{fig:pe_igbt|IGBT structure: a MOSFET channel on top of a p⁺ injector.}}

:::why Why use an IGBT at high voltage?

- A MOSFET that blocks a high voltage needs a thick n⁻ layer, and that layer's resistance is large (it cannot be conductivity modulated, because there is no minority-carrier injection).
- An IGBT adds a p⁺ layer at the collector that injects holes into the drift layer, which reduces its resistance.
- So at high voltage the IGBT has a lower on-state drop than a MOSFET of the same size.
- The cost is the tail current at turn-off, from the stored holes.
:::

An IGBT can be viewed as a MOSFET driving a PNP transistor (1 IGBT ≈ 1 MOSFET + 2 BJTs in the usual equivalent circuit), or as a MOSFET plus an SCR-type pair, which also explains **latch-up** if the current becomes too large.

## 5. Thyristor (SCR)

### Structure and the three modes
A thyristor has four layers p–n–p–n with three junctions J1, J2, J3, three terminals (anode, cathode, gate) and two stable states.

{{fig:pe_scr4|The four-layer structure and which junctions block in each mode.}}

{{fig:scrvi|Thyristor V–I characteristic.}}

- **Reverse blocking:** J1 and J3 are reverse biased; only a small reverse leakage flows. The reverse breakdown voltage $V_{BR}$ is about the same as the forward breakover voltage $V_{BO}$ in a symmetrical SCR.
- **Forward blocking:** J2 holds the forward voltage; only a small forward leakage flows.
- **Forward conduction:** after triggering all junctions are forward biased. To stay on the anode current must exceed the **latching current** $I_L$ when the gate pulse ends; to stop it the current must fall below the **holding current** $I_H$. Typically $I_L\approx2$–$3\,I_H$.

### Two-transistor model of the thyristor

{{fig:pe_scr4|The four layers seen as a pnp and an npn transistor feeding each other.}}

:::derive Anode current
1. Treat the SCR as a pnp ($\alpha_1$) and an npn ($\alpha_2$) feeding each other
2. $I_A=\alpha_1I_A+I_{CBO1}+\alpha_2I_K+I_{CBO2}$
3. $I_K=I_A+I_G$
4. Solve for $I_A$
:::

:::result
$$I_A=\frac{\alpha_2I_G+I_{CBO1}+I_{CBO2}}{1-(\alpha_1+\alpha_2)}$$
Turn-on as $\alpha_1+\alpha_2\to1$; gate current raises $\alpha_2$.
:::

**$dv/dt$ turn-on:** the middle junction is a capacitor, so $i=C_j\,dv/dt$ acts like gate current.

### Turn-on methods
Forward voltage above $V_{BO}$ (destructive, not used), **gate current** (normal: constant, pulsed or high-frequency train), $dv/dt$ (unwanted), temperature (unwanted) and light (LASCR). A gate pulse applied while the SCR is reverse biased raises the leakage current and the loss, and can damage it.

### Minimum gate-pulse width

:::derive Pulse width for an R–L load
1. After the SCR is triggered, the anode current is that of an R–L circuit: $i=\dfrac VR\left(1-e^{-Rt/L}\right)$.
2. The pulse must last at least until $i=I_L$ (otherwise the SCR drops out when the pulse ends).
3. $1-e^{-Rt/L}=\dfrac{I_LR}V\;\Rightarrow\;t=-\dfrac LR\ln\left(1-\dfrac{I_LR}V\right)$.
4. For a purely inductive load ($R\to0$): $t=\dfrac{LI_L}V$.
:::

:::answer

**Reference equations:**

- Current in an $R$–$L$ load after a step: $i(t)=\dfrac VR\left(1-e^{-t/\tau}\right)$ with $\tau=\dfrac LR$
- The SCR latches only if the anode current reaches the latching current $I_L$ before the gate pulse ends, so the minimum pulse width is $t=-\tau\ln\left(1-\dfrac{I_LR}V\right)$.

Data: $V=100$ V, $R=50$ Ω, $L=0.5$ H, $I_L=40$ mA.

1. $\tau=\dfrac{0.5}{50}=10$ ms; final current $\dfrac{100}{50}=2$ A.
2. $\dfrac{I_L}{2}=\dfrac{0.04}{2}=0.02$, so $1-e^{-t/\tau}=0.02$.
3. $t=-10\text{ ms}\times\ln(1-0.02)=10\times0.0202=\mathbf{0.20}$ ms.
4. If the pulse is shorter than this, connect a resistor in parallel with the load (it carries the extra current to reach $I_L$ sooner).
:::

### Switching times

{{fig:pe_turnon|Turn-on: delay, rise and spread times.}}

{{fig:pe_turnoff|Turn-off: reverse recovery and gate recovery.}}

| Interval | What happens | What shortens it |
|---|---|---|
| $t_d$ | $v_{AK}$ from 100 % to 90 %, $i_A$ from 0 to 10 % | larger gate current, higher anode voltage |
| $t_r$ | $i_A$ 10 → 90 %; $v$ falls 90 → 10 %. Loss is greatest here | depends on circuit |
| $t_s$ | conduction spreads over the whole cathode | cathode and gate geometry |
| $t_{rr}$ | stored charge at J1 and J3 is removed; reverse blocking returns | – |
| $t_{gr}$ | trapped charge at J2 recombines; forward blocking returns | – |

$t_{ON}=t_d+t_r+t_s$, $t_q=t_{rr}+t_{gr}$. Converter-grade SCRs have $t_q$ about 50–100 µs; inverter-grade 3–50 µs.

:::result Concept: successful commutation

- The circuit must hold the SCR reverse biased for a time $t_c$ with $t_c\ge t_q$ (usually $t_c=$ factor of safety $\times\,t_q$).
- If $t_c<t_q$, forward voltage reappears too soon and the SCR conducts again: **commutation failure**.
:::

### Gate characteristic and trigger circuit
Manufacturers give a region on the $(I_g,V_g)$ plane bounded by a minimum curve (below it the SCR may not fire) and a maximum curve (above it the gate may be damaged), and a maximum power hyperbola.

{{fig:pe_gate|Gate characteristic with the load line of the trigger source.}}

:::derive Gate series resistor and power
1. The trigger source $E_s$ with series resistance $R_s$ feeds the gate: $E_s=V_g+I_gR_s$.
2. For a desired operating point $(V_g,I_g)$: $R_s=\dfrac{E_s-V_g}{I_g}$.
3. Power in the gate during the pulse: $V_gI_g$. For pulses shorter than about 100 µs, $V_gI_g\le P_{g(max)}$ (peak). For longer pulses, the average power must stay within $P_{g(av)}$: $P_{g(max)}\,T_1\le P_{g(av)}\,T$, with $T_1$ the pulse width and $T$ the period. The ratio $T_1/(T-T_1)$ is the mark-to-space ratio.
:::

:::answer

**Reference equations:**

- Gate source resistance $R_s=\dfrac{E_s-V_g}{I_g}$ (Ohm's law across the series resistor at the operating point $(V_g,I_g)$)
- Gate power $P_g=V_gI_g$.

Data: $E_s=12$ V, operating point $V_g=0.8$ V, $I_g=40$ mA.

1. $R_s=\dfrac{12-0.8}{0.04}=\dfrac{11.2}{0.04}=\mathbf{280}$ Ω.
2. $P_g=0.8\times0.04=\mathbf{32}$ mW.
3. Check: the source supplies $12\times0.04=480$ mW, of which $448$ mW is lost in $R_s$ and $32$ mW goes to the gate ✓.
:::

### Current ratings
- **RMS rating:** given by the manufacturer. It limits heating and does not depend on the waveform shape.
- **Average rating:** not given. $I_{T(av)}=\dfrac{I_{T(rms)}}{FF}$, where the form factor depends on the waveform.

{{fig:pe_ff|Form factor of a half-sine current pulse against the conduction angle.}}

:::derive Form factor of a part of a sine wave
1. Current $i=I_m\sin\theta$ for $0\le\theta\le\theta_c$, zero for the rest of the $2\pi$ period.
2. Average: $I_{av}=\dfrac1{2\pi}\displaystyle\int_0^{\theta_c}I_m\sin\theta\,d\theta=\dfrac{I_m}{2\pi}(1-\cos\theta_c)$.
3. RMS: $I_{rms}^2=\dfrac1{2\pi}\displaystyle\int_0^{\theta_c}I_m^2\sin^2\theta\,d\theta=\dfrac{I_m^2}{2\pi}\left(\dfrac{\theta_c}2-\dfrac{\sin2\theta_c}4\right)$.
4. $FF=\dfrac{I_{rms}}{I_{av}}$. For $\theta_c=\pi$ (half wave): $I_{rms}=I_m/2$, $I_{av}=I_m/\pi$, $FF=\pi/2=1.57$.
:::

:::answer

**Reference equations:**

- The rms rating fixes the usable average current: $I_{av}=\dfrac{I_{rms}}{FF}$, with form factor $FF=\dfrac{I_{rms}}{I_{av}}$ of the actual current waveform.
- For a sinusoidal pulse of peak $I_m$ between $\theta_1$ and $\theta_2$: $I_{av}=\dfrac{I_m}{2\pi}(\cos\theta_1-\cos\theta_2)$ and $I_{rms}^2=\dfrac{I_m^2}{2\pi}\left[\dfrac{\theta_2-\theta_1}2-\dfrac{\sin2\theta_2-\sin2\theta_1}4\right]$.

Data: SCR rating $I_{rms}=35$ A.

1. **Half-wave, $180^\circ$ ($0$ to $\pi$):** $I_{av}=\dfrac{I_m}{\pi}$, $I_{rms}=\dfrac{I_m}2$, so $FF=\dfrac\pi2=1.57$ and $I_{av}=\dfrac{35}{1.57}=\mathbf{22.3}$ A.
2. **Conduction angle $120^\circ$ (firing at $60^\circ$, so $60^\circ$ to $180^\circ$):** $I_{av}=\dfrac{I_m}{2\pi}(0.5+1)=0.2387I_m$; $I_{rms}^2=\dfrac{I_m^2}{2\pi}[1.0472+0.2165]=0.2011I_m^2$, so $I_{rms}=0.4485I_m$ and $FF=\dfrac{0.4485}{0.2387}=1.88$.
3. $I_{av}=\dfrac{35}{1.88}=\mathbf{18.6}$ A.
4. A larger conduction angle (or a more inductive load, which flattens the current) lowers $FF$ and gives a larger average rating.
:::

**Surge rating.** The one-cycle surge rating $I_{s1}$ applies to the fault ride-through. For $n$ cycles: $I_{sn}=I_{s1}/\sqrt n$ (equal $I^2t$). For a surge lasting $1/n$ of a cycle: $I_{s(1/n)}=\sqrt n\,I_{s1}$.

### Protection

{{fig:pe_snubber|Series inductor for di/dt, R–C snubber across the SCR for dv/dt.}}

:::derive di/dt protection
1. When the SCR turns on, only a small area conducts at first, so a very fast current rise would burn a hot spot.
2. A series inductor $L$ takes the supply voltage when the SCR first conducts: $v_s=L\,di/dt$.
3. So the inductor needed is $L=\dfrac{V_s}{(di/dt)_{rated}}$ (use the peak supply voltage for an AC source).
:::

:::derive dv/dt protection: choosing $C_s$ and $R_s$
1. A rapid rise of voltage across a blocking SCR drives a charging current through the junction capacitance into the gate and can turn the SCR on. We limit the rate of rise with a capacitor $C_s$ across the SCR.
2. At switch-on, the supply $V_s$ drives $C_s$ through the load $R_L$ (the snubber resistor $R_s$ is small compared with $R_L$): $v_T=V_s\left(1-e^{-t/R_LC_s}\right)$.
3. The steepest slope is at $t=0$: $\left.\dfrac{dv_T}{dt}\right|_{max}=\dfrac{V_s}{R_LC_s}$, so $C_s=\dfrac{V_s}{R_L\,(dv_T/dt)_{max}}$.
4. When the SCR turns on, $C_s$ discharges through the SCR and $R_s$ with peak current $V_s/R_s$. $R_s$ limits that current to a safe value (and so limits the $di/dt$ it causes).
5. The loop $L$, $R_s$, $C_s$ is a series R–L–C circuit with characteristic equation $s^2+\dfrac{R_s}{L}s+\dfrac1{LC_s}=0$. Critical damping (no oscillation or overshoot) needs $\left(\dfrac{R_s}{L}\right)^2=\dfrac4{LC_s}$, i.e. $R_s=2\sqrt{\dfrac L{C_s}}$.
:::

:::answer

**Reference equations** (SCR protection):

- $C_s=\dfrac{V_m}{R\,(dv/dt)}$
- $L=\dfrac{V_m}{(di/dt)}$
- Damping $R_s=2\zeta\sqrt{\dfrac{L}{C_s}}$ with $\zeta=1$ (critical)
- Peak discharge current $\dfrac{V_m}{R_s}$.
- **Why:** the snubber capacitor must charge no faster than $dv/dt$ through the load $R$
- The series inductor limits $di/dt$ at turn-on
- $R_s$ damps the $L$–$C_s$ resonance.

Data: $230$ V rms so $V_m=\sqrt2\times230=325$ V; $R=10$ Ω; $(dv/dt)_{max}=50$ V/µs $=5\times10^7$ V/s; $(di/dt)_{rated}=50$ A/µs $=5\times10^7$ A/s.

1. $C_s=\dfrac{325}{10\times5\times10^7}=6.5\times10^{-7}$ F $=\mathbf{0.65}\ \mu$F.
2. $L=\dfrac{325}{5\times10^7}=6.5\times10^{-6}$ H $=\mathbf{6.5}\ \mu$H.
3. $R_s=2\sqrt{\dfrac{6.5\times10^{-6}}{0.65\times10^{-6}}}=2\sqrt{10}=\mathbf{6.3}$ Ω.
4. Peak discharge current $=\dfrac{325}{6.3}=\mathbf{51}$ A.
5. Check: $\dfrac{V_m}{R}=32.5$ A is the load's own peak, so the snubber adds $51$ A for a very short time ✓.
:::

- **Over-voltage:** a **varistor** (voltage-dependent resistor) across the supply clamps surges: its resistance falls steeply as the voltage rises. R–C snubbers also absorb transients.
- **Over-current:** fast-acting current-limiting fuses and circuit breakers; an electronic **crowbar** (a thyristor that shorts the supply and blows the fuse) for fast protection.
- **Gate protection:** a resistor limits the gate current, an R–C filter gives noise immunity, a Zener protects against over-voltage; shielded cable and twisted leads prevent spurious firing by induced noise.

### Thermal protection

{{fig:pe_thermal|Thermal resistances in series, like resistors: P is the "current", temperature is the "voltage".}}

:::derive Allowed loss from the thermal circuit
1. Heat flows from the junction through the case, the heat sink and the ambient, each stage having a thermal resistance $\theta$ (°C/W).
2. Temperature drop across a stage is $P\theta$, just as voltage drop is $IR$.
3. Add the three stages: $T_j-T_a=P(\theta_{jc}+\theta_{cs}+\theta_{sa})$.
4. So $P=\dfrac{T_j-T_a}{\theta_{jc}+\theta_{cs}+\theta_{sa}}$, and the rating is limited by $T_{j(max)}$.
:::

:::answer

**Reference equations** (thermal circuit, steady state):

- $P=\dfrac{T_j-T_a}{\theta_{jc}+\theta_{cs}+\theta_{sa}}$, and each node temperature falls by $P\theta$ across each thermal resistance.
- Analogy: $P\leftrightarrow I$, $\Delta T\leftrightarrow V$, $\theta$ (°C/W) $\leftrightarrow R$.

Data: $T_j=125$ °C, $T_a=40$ °C, $\theta_{jc}=0.5$, $\theta_{cs}=0.2$, $\theta_{sa}=1.3$ °C/W.

1. $\theta_{total}=0.5+0.2+1.3=2.0$ °C/W.
2. $P=\dfrac{125-40}{2.0}=\mathbf{42.5}$ W.
3. Case: $T_c=125-42.5\times0.5=\mathbf{103.75}$ °C.
4. Sink: $T_s=103.75-42.5\times0.2=\mathbf{95.25}$ °C.
5. Ambient check: $95.25-42.5\times1.3=40.0$ °C ✓.
:::

The $di/dt$ rating is improved by a **centre-gate** structure or by **interdigitated** gate and cathode (the turn-on spreads faster); the $dv/dt$ rating by a **shorted-cathode** structure.

### Series and parallel operation
SCRs are put in **series** to block a higher voltage and in **parallel** to carry a higher current. Two problems arise in series.

{{fig:pe_string|Static equaliser (R) and dynamic equaliser (R_c, C) across each thyristor in a series string.}}

:::derive Static equalising resistor
1. In the blocking state the devices have different leakage currents. Let the string voltage be $V_s$, the highest permitted blocking voltage of a device $V_{bm}$, and the leakage current range $\Delta I_b=I_{b(max)}-I_{b(min)}$.
2. In the worst case one device ($1$) has the smallest leakage $I_{b(min)}$ and carries the largest voltage, $V_{bm}$. The other $n-1$ have the largest leakage $I_{b(max)}$.
3. Equal resistors $R$ across each device. String current $I=\dfrac{V_{bm}}R+I_{b(min)}$.
4. Each of the others carries current $I-I_{b(max)}=\dfrac{V_{bm}}R-\Delta I_b$ in its resistor, so its voltage is $R\left(\dfrac{V_{bm}}R-\Delta I_b\right)=V_{bm}-R\,\Delta I_b$.
5. The string voltage is $V_s=V_{bm}+(n-1)(V_{bm}-R\,\Delta I_b)=nV_{bm}-(n-1)R\,\Delta I_b$.
6. $R=\dfrac{nV_{bm}-V_s}{(n-1)\Delta I_b}$.
:::

:::derive Dynamic equalising capacitor
1. During turn-off the device with the least stored charge recovers first and has to take the voltage, until the others recover. Let $\Delta Q$ be the difference in stored charge.
2. That device takes $V_{bm}$. The charge $\Delta Q$ flows into the capacitors of the others and raises their voltage by $\Delta Q/C$ in the sense that each of the $n-1$ others holds $V_{bm}-\Delta Q/C$.
3. $V_s=V_{bm}+(n-1)\left(V_{bm}-\dfrac{\Delta Q}C\right)=nV_{bm}-(n-1)\dfrac{\Delta Q}{C}$.
4. $C=\dfrac{(n-1)\Delta Q}{nV_{bm}-V_s}$. The series resistor $R_c$ limits the capacitor's discharge current at turn-on and damps the circuit.
:::

**String efficiency** $=\dfrac{V_s}{nV_{bm}}$ (or the same ratio for current in parallel strings); the **derating factor** is $DRF=1-\text{string efficiency}$. If the computed $n$ is fractional, round up (for example 6.25 → 7).

:::answer

**Reference equations** (series-connected devices):

- Equalising resistor $R=\dfrac{nV_{bm}-V_s}{(n-1)\Delta I_b}$
- Equalising capacitor $C=\dfrac{(n-1)\Delta Q}{nV_{bm}-V_s}$
- String efficiency $\eta=\dfrac{V_s}{nV_{bm}}$
- Derating factor $DRF=1-\eta$.
- Symbols: $V_s$ string voltage, $V_{bm}$ rating of each device, $n$ number in series, $\Delta I_b$ spread in leakage currents, $\Delta Q$ spread in recovered charge.

Data: $V_s=3$ kV, $V_{bm}=1$ kV, $n=4$, $\Delta I_b=10$ mA, $\Delta Q=20$ µC.

1. $nV_{bm}-V_s=4000-3000=1000$ V.
2. $R=\dfrac{1000}{3\times0.01}=\mathbf{33.3}$ kΩ.
3. $C=\dfrac{3\times20\times10^{-6}}{1000}=\mathbf{60}$ nF.
4. $\eta=\dfrac{3000}{4000}=\mathbf{75\,\%}$ and $DRF=1-0.75=\mathbf{0.25}$.
5. Check: the voltage margin $1000$ V is shared by the 4 devices as $250$ V each ✓.
:::

### Commutation (turn-off) classes

| Class | Name | How current is forced to zero |
|---|---|---|
| A | load | resonant load, under damped |
| B | resonant pulse | LC across the thyristor |
| C | complementary | firing a second load thyristor |
| D | auxiliary (impulse) | auxiliary thyristor switches a charged capacitor |
| E | external pulse | separate source |
| F | line | AC supply reverses |

The **circuit** turn-off time $t_c$ (time the device is reverse biased) must exceed the device turn-off time $t_q$. Converter-grade SCRs: $t_q$ about 50–100 µs; inverter-grade: a few to 50 µs. SCR latching current is about 2 to 3 times the holding current.

### Device comparison

| Device | Control | Turn-off | Notes |
|---|---|---|---|
| Diode | none | current reversal | reverse recovery $Q_{rr}$ |
| SCR | current pulse on | only by current falling below holding value | highest ratings |
| GTO | gate on and off | negative gate pulse | large off pulse |
| TRIAC | both directions | natural | AC voltage control |
| BJT | base current | remove drive | second breakdown |
| MOSFET | gate voltage | remove gate | fastest, low power, positive temperature coefficient |
| IGBT | gate voltage | remove gate | MOSFET input, BJT conduction |

| Device | Gate drive | Blocks | Switching frequency (typical) | Trait |
|---|---|---|---|---|
| SCR | current pulse | both polarities (common type) | below about 1 kHz | highest V and I; needs commutation |
| Power MOSFET | voltage | one polarity | above 100 kHz | $R_{DS(on)}$ has positive temperature coefficient: easy paralleling |
| IGBT | voltage | mainly one polarity | 5–50 kHz | MOS input with low BJT-like on-state drop |
| GTO, IGCT | current on and off | depends on type: many are asymmetric or reverse conducting | hundreds of Hz to low kHz | GTO turn-off gain only about 3–5 |

GTO turn-off gain is only about 3–5, so the negative gate pulse is large. Unwanted turn-on by high $dv/dt$ needs a snubber; damage by high $di/dt$ needs a series inductor.

## 6. Other members of the thyristor family

{{fig:pe_diactriac|DIAC and TRIAC characteristics.}}

| Device | Terminals | Key facts |
|---|---|---|
| DIAC | 2 (no gate) | two diodes in antiparallel with breakover in both directions; used to trigger a TRIAC |
| TRIAC | $MT_1$, $MT_2$, gate | like two SCRs in antiparallel; triggered in either direction; low voltage and current ratings compared with SCR; poor $dv/dt$ ability with inductive loads |
| ASCR (asymmetrical SCR) | like SCR | very low reverse blocking capacity, shorter turn-off time (the lightly doped inner n layer is replaced by a heavily doped one) |
| RCT (reverse-conducting thyristor) | like SCR | a diode antiparallel on the same chip: reverse voltage capability zero; stray inductance of the external diode is removed |
| GTO | like SCR | turned off by a negative gate pulse; needs a large turn-off gate current; high on-state drop; high $di/dt$ rating |

{{fig:pe_gto|GTO turn-off: storage, fall and tail time.}}

GTO turn-off time: $t_{off}=t_s+t_f+t_t$. During $t_s$ the excess charge is removed from the inner p layer with the anode current and voltage unchanged. During $t_f$ the current falls and the voltage rises. At the start of the tail time $t_t$ an abrupt current change causes a voltage spike, so a snubber is needed.

## 7. Firing circuits

{{fig:pe_rcfire|R–C firing: the capacitor voltage lags the supply and reaches the gate trigger level late in the cycle.}}

:::derive Why a resistor alone cannot delay beyond 90°
1. A resistive trigger circuit feeds the gate from the supply through resistors: the gate voltage is in phase with the supply, $v_g=\dfrac{R_2}{R_1+R_2+R}\,v_s$.
2. The SCR fires when $v_g=V_{gt}$ on the rising half cycle, which cannot be later than the supply peak at 90°.
3. R₁ limits the gate current $I_{g(max)}$: $R_1\ge V_m/I_{g(max)}$; R₂ limits the gate voltage to $V_{g(max)}$.
4. With a capacitor added, the capacitor voltage lags the supply by up to 90°, so triggering can be delayed beyond 90° to nearly 180°.
:::

### Unijunction transistor (UJT) relaxation oscillator

{{fig:pe_ujt|UJT: emitter characteristic with negative resistance, and the saw-tooth it produces.}}

:::derive Period of the UJT oscillator
1. Between the bases $B_1$ and $B_2$ the UJT is a resistive divider with ratio $\eta=\dfrac{R_{B1}}{R_{B1}+R_{B2}}$ (0.51 to 0.82). The emitter fires when $v_E=V_P=\eta V_{BB}+V_D\approx\eta V_{BB}$.
2. The capacitor charges from $V_V\approx0$ towards $V_{BB}$ through $R$: $v_C=V_{BB}\left(1-e^{-t/RC}\right)$.
3. It reaches $V_P$ at $T$: $\eta V_{BB}=V_{BB}\left(1-e^{-T/RC}\right)$.
4. $T=RC\ln\dfrac1{1-\eta}$ and $f=1/T$. When it fires, the capacitor discharges through $E$–$B_1$ and gives a sharp pulse across $R_1$ that triggers the SCR.
5. For reliable operation $R$ must be small enough for the emitter to reach $V_P$ ($I_E=\dfrac{V_{BB}-V_P}{R}\ge I_P$, so $R\le\dfrac{V_{BB}-V_P}{I_P}$) and large enough for it to switch off again at the valley point ($R\ge\dfrac{V_{BB}-V_V}{I_V}$).
:::

:::answer

**Reference equations** (UJT relaxation oscillator):

- Period $T=RC\ln\dfrac1{1-\eta}$ and $f=\dfrac1T$, where $\eta$ is the intrinsic stand-off ratio.
- **Why:** the capacitor charges from $0$ towards $V_{BB}$ and the UJT fires when $v_C=\eta V_{BB}$: $\eta V_{BB}=V_{BB}(1-e^{-T/RC})$.

Data: $\eta=0.6$, $R=10$ kΩ, $C=0.1$ µF.

1. $RC=10^4\times10^{-7}=10^{-3}$ s.
2. $\ln\dfrac1{1-0.6}=\ln2.5=0.916$.
3. $T=10^{-3}\times0.916=\mathbf{0.92}$ ms.
4. $f=\dfrac1{0.916\times10^{-3}}=\mathbf{1.09}$ kHz.
:::

### Firing circuits compared

| Firing circuit | Range of $\alpha$ | Note |
|---|---|---|
| resistance | 0 to $90^\circ$ | gate voltage in phase with supply, so it cannot fire after the peak |
| RC | 0 to nearly $180^\circ$ | capacitor voltage lags |
| UJT relaxation oscillator | wide, stable | sharp pulses, synchronised by the supply |
| pulse transformer or optocoupler | | isolate the control circuit from power |

{{fig:pe_snubber|Snubber across the SCR: C_s limits dv/dt and R_s limits the discharge current at turn-on.}}

:::derive Choosing the values (step voltage $V_s$, load resistance $R$): second criterion
1. At the instant of the step $C_s$ is uncharged: it behaves as a short, the diode bypasses $R_s$
2. $\dfrac{dv}{dt}\Big|_{max}=\dfrac{V_s}{\tau}=\dfrac{V_s}{RC_s}$, so $C_s=\dfrac{V_s}{R\,(dv/dt)}$
3. At turn-on $C_s$ discharges through $R_s$: peak $V_s/R_s$, added to the load current $V_s/R$
4. $R_s\ge V_s/(I_{pk}-V_s/R)$
:::

With series inductance $L$: $di/dt_{max}=V_s/L$.

**Switching loss** (linear change of $v$ and $i$ over $t_{sw}$, inductive load): $P=\tfrac12VI\,t_{sw}f$ per transition.

**Worked example for the snubber.**

:::answer

**Reference equations:**

- $C_s=\dfrac{V_s}{R\,(dv/dt)}$, $R_s\ge\dfrac{V_s}{I_{pk}-V_s/R}$ (derived above)
- Energy lost in $R_s$ per switching $=\tfrac12C_sV_s^2$, so power $=\tfrac12C_sV_s^2f$.
- Symbols: $V_s$ step voltage, $R$ load resistance, $dv/dt$ allowed rate (V/s), $I_{pk}$ allowed SCR turn-on current, $f$ switching frequency.

Data: $V_s=400$ V, $R=10$ Ω, $dv/dt=200$ V/µs $=2\times10^8$ V/s, $I_{pk}=100$ A.

1. $C_s=\dfrac{400}{10\times2\times10^8}=2\times10^{-7}$ F $=\mathbf{0.2}\ \mu$F.
2. Load current $=\dfrac{400}{10}=40$ A, so the snubber may add $100-40=60$ A.
3. $R_s\ge\dfrac{400}{60}=\mathbf{6.7}$ Ω.
4. Loss per switching $=\tfrac12\times0.2\times10^{-6}\times400^2=\mathbf{16}$ mJ, so $P=0.016f$ W (for example 0.8 W at 50 Hz).
5. Check: peak discharge $\dfrac{400}{6.7}=60$ A plus the load $40$ A $=100$ A $=I_{pk}$ ✓.
:::

**Gate-pulse width example.**

:::answer
**Reference equation** (pure inductive load): $i=\dfrac VLt$ (constant voltage across $L$), so the current reaches $I_L$ at $t=\dfrac{LI_L}{V}$.

Data: $V=100$ V, $L=0.1$ H, $I_L=100$ mA.

1. $t=\dfrac{0.1\times0.1}{100}=10^{-4}$ s $=\mathbf{100}\ \mu$s.
2. Check: $i=\dfrac{100}{0.1}\times10^{-4}=0.1$ A $=I_L$ ✓.
:::

## 8. Practice

**1.** A thyristor string of 5 devices blocks $V_s=4$ kV. Each is rated $V_{bm}=1$ kV. Find the string efficiency and DRF.

:::answer
**Reference equations** (series-connected thyristors share the blocking voltage unequally):
$$\text{String efficiency}=\frac{V_s}{n\,V_{bm}},\qquad DRF=1-\text{string efficiency}$$
$n$ number in series, $V_{bm}$ the rating of one device, $V_s$ the voltage the string blocks.

1. $n\,V_{bm}=5\times1=5$ kV of total rating.
2. Efficiency $=\dfrac{4}{5}=$ **80 %**.
3. $DRF=1-0.8=$ **0.2**: 20 % of the rating is given up to allow for the unequal sharing.
:::

**2.** A thyristor has $t_q=60\ \mu$s and a safety factor of 2. Find the minimum circuit turn-off time.

:::answer
**Reference equation** (the circuit must keep the SCR reverse-biased for at least $t_q$; a safety factor $k$ is applied):
$$t_c\ge k\,t_q$$
1. $t_c=2\times60=$ **120 µs**.
:::

**3.** A device switches 300 V, 10 A with $t_{on}=t_{off}=0.5\ \mu$s at 50 kHz. Switching loss?

:::answer
**Reference equations** (linear voltage and current crossover during each transition):
$$E_{sw}=\frac{V\,I\,t_{sw}}{6}\ \text{per transition},\qquad P_{sw}=f\,(E_{on}+E_{off})$$
**Why.** $v$ falls linearly and $i$ rises linearly over $t_{sw}$, so $\int vi\,dt=VI\int_0^{t}\tfrac tT\left(1-\tfrac tT\right)dt=\tfrac{VIt}6$.

1. $E_{on}=E_{off}=\dfrac{300\times10\times0.5\times10^{-6}}{6}=0.25$ mJ.
2. Per cycle: $0.25+0.25=0.5$ mJ.
3. $P_{sw}=50\,000\times0.5\times10^{-3}=$ **25 W**.
:::

**4.** $C_s$ for a snubber: supply peak 400 V, load 20 Ω, $dv/dt$ limit 100 V/µs.

:::answer
**Reference equation** (RC snubber limits $dv/dt$ at turn-off; the rate is $\dfrac{V_m}{RC_s}$ in the first moment, when the capacitor looks like a short circuit):
$$\frac{dv}{dt}\approx\frac{V_m}{R_LC_s}\ \Rightarrow\ C_s=\frac{V_m}{R_L\,(dv/dt)_{max}}$$
1. $(dv/dt)_{max}=100$ V/µs $=10^8$ V/s.
2. $C_s=\dfrac{400}{20\times10^8}=2\times10^{-7}$ F $=$ **0.2 µF**.
:::

**5.** SCR rated 50 A rms is used in a circuit where its current is a half sine wave. Find the maximum average current.

:::answer
**Reference equations** (form factor of the current wave $FF=\dfrac{I_{rms}}{I_{av}}$; the rated rms current limits the heating):
$$I_{av,max}=\frac{I_{rms,rated}}{FF},\qquad FF_{half\ sine}=\frac{I_m/2}{I_m/\pi}=\frac\pi2=1.571$$
1. $I_{av}=\dfrac{50}{1.571}=$ **31.8 A**.
:::

## Key points

- Switch loss at the transitions is $VIt/6$ per transition; peak $VI/4$ at the middle.
- Diode recovery: $t_{rr}=\sqrt{2Q_{rr}/(di/dt)}$ and $I_{RM}=\sqrt{2Q_{rr}\,di/dt}$ for a snappy diode.
- BJT: negative temperature coefficient, no easy paralleling. MOSFET: positive, fast, voltage-controlled. IGBT: MOSFET input, BJT output.
- SCR: $I_L>I_H$; gate pulse must last until $i=I_L$; commutation needs $t_c\ge t_q$.
- $L=V/(di/dt)$, $C_s=V/(R_L\,dv/dt)$, $R_s=2\sqrt{L/C_s}$.
- Static $R=(nV_{bm}-V_s)/((n-1)\Delta I_b)$; dynamic $C=(n-1)\Delta Q/(nV_{bm}-V_s)$.
- UJT oscillator: $T=RC\ln\frac1{1-\eta}$.

- Two-transistor model: $I_A=\dfrac{\alpha_2I_G+I_{CBO1}+I_{CBO2}}{1-(\alpha_1+\alpha_2)}$; turn-on as $\alpha_1+\alpha_2\to1$.
- Commutation classes: A load, B resonant pulse, C complementary, D auxiliary (impulse), E external pulse, F line.
- GTO turn-off gain about 3–5; TRIAC bidirectional, DIAC breaks over near 30 V; MOSFET fastest and easy to parallel, IGBT MOS input with BJT conduction.
- String efficiency $=\dfrac{\text{string rating}}{n\times\text{device rating}}$.

## Past exam questions (worked)

<span class="tag">IES 2013</span> An 11 kV, 4 kA string uses 1.7 kV, 1 kA thyristors with 90% string efficiency. $\Delta I_b=15$ mA, $\Delta Q=24$ µC. Find the numbers, R and C.

:::answer
**Reference equations** (series–parallel string of thyristors):
$$n_s=\frac{V_s}{\eta\,V_{dm}},\qquad n_p=\frac{I_s}{\eta\,I_{dm}},\qquad R=\frac{n_sV_{dm}-V_s}{(n_s-1)\Delta I_b},\qquad C=\frac{(n_s-1)\Delta Q}{n_sV_{dm}-V_s}$$

- $\eta$ string efficiency, $V_{dm}$ and $I_{dm}$ the device ratings, $\Delta I_b$ the spread of the blocking current (for the static equalising resistor) and $\Delta Q$ the spread of recovered charge (for the dynamic equalising capacitor).
- **Why:** $R$ is chosen so that the string withstands the full voltage when the thyristor with the lowest leakage takes up the unequal sharing.

1. $n_s=\dfrac{11}{1.7\times0.9}=7.19\to$ **8** in series.
2. $n_p=\dfrac{4}{1\times0.9}=4.44\to$ **5** in parallel.
3. $R=\dfrac{8\times1700-11000}{7\times0.015}=\dfrac{13600-11000}{0.105}=\dfrac{2600}{0.105}=$ **24.8 kΩ**.
4. $C=\dfrac{7\times24\times10^{-6}}{2600}=$ **0.065 μF**.
:::

## Interview questions

**Why is a snubber needed?**

:::answer
**Reasoning with the junction capacitance.**

1. A thyristor's reverse-biased middle junction has a capacitance $C_j$. A rapidly rising voltage drives a displacement current $i=C_j\dfrac{dv}{dt}$ through it.
2. If $\dfrac{dv}{dt}$ is high, this current acts like gate current and can turn the device on without a gate pulse (false triggering).
3. A snubber (series $R$–$C$ across the thyristor) slows the rate of rise: $\dfrac{dv}{dt}\le\dfrac{V}{RC}$ at the start. It also limits the voltage spike at turn-off and absorbs the energy of the stored charge in the circuit inductance.
:::

**Why does a thyristor need line or forced commutation?**

:::answer
**Reasoning with the device structure.**

1. A thyristor is a four-layer $p$–$n$–$p$–$n$ device. Once the gate pulse has made the two internal transistors regenerate, the loop gain stays above 1 as long as the current stays above the **holding current**, even after the gate pulse is removed. The gate can turn it on but cannot turn it off.
2. Turn-off needs the anode current to fall below the holding current (and stay there for the turn-off time $t_q$) while the device is held reverse-biased.
3. With ac supply this happens naturally every half cycle (**line commutation**). In dc circuits (choppers, inverters) no natural zero exists, so extra commutation components ($L$–$C$ circuits) must force it to zero (**forced commutation**).
:::
