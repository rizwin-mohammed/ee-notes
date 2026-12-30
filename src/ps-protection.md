# Protection and switchgear

Protection is the part of a power system that must work *rarely but perfectly*. This page builds it from the bottom up: instrument transformers that give a safe copy of the system quantities, relays that turn them into a decision, and circuit breakers that carry out the decision. Every characteristic is derived from first principles. Fault currents come from the [Faults](ps-faults.html) page, and the voltage rises that breakers and arresters must handle from [Transmission lines](ps-transmission-lines.html) and [Cables and corona](ps-cables-corona.html).

## Conventions and symbols

| Symbol | Meaning | Unit |
|---|---|---|
| CT, PT (VT), CVT | current, potential and capacitor voltage transformers | – |
| $K_n$ | nominal CT ratio (e.g. 400/5 gives $K_n=80$) | – |
| $I_p$, $I_s$, $I_e$ | primary, secondary and exciting currents of a CT | A |
| PSM | plug setting multiplier $=$ fault current seen by relay ÷ pick-up current | – |
| TMS | time multiplier setting | – |
| $Z_R$ | relay reach (impedance setting) | Ω |
| $L$, $C$ | source-side inductance and capacitance seen by a breaker | H, F |
| $V_m$ | peak of the phase voltage | kV |
| RRRV | rate of rise of restriking (recovery) voltage | kV/µs |
| BIL | basic insulation level (lightning impulse withstand) | kV |

Tags used below: <span class="tag">GATE</span>, <span class="tag">PSC / KSEB</span>, <span class="tag">IES</span>, <span class="tag">ISRO</span>.

## The idea first

Protection answers two questions: *is there a fault?* and *is it in my zone?* Instrument transformers give a safe, scaled copy of current and voltage. Each relay compares that copy with a rule and, if the rule is violated, sends a trip signal. The circuit breaker then opens and clears the fault, taking out as little of the system as possible.

{{fig:pzones|The system is divided into overlapping protection zones. Every zone is bounded by circuit breakers so that a fault inside it is isolated and the rest keeps running.}}

### Qualities of protection

- **Selectivity**: trip only the faulty part.
- **Speed**: clear the fault before equipment is damaged or stability is lost (see [Stability](ps-stability.html)).
- **Sensitivity**: detect the smallest fault current that matters.
- **Reliability**: *dependability* (it operates when it should) and *security* (it does not operate when it should not).
- Simplicity and economy.

**Primary** protection acts first; **backup** acts if the primary fails. **Unit protection** covers a defined zone only (differential). **Non-unit protection** has no sharp boundary and is graded by time or distance (overcurrent, distance).

## Instrument transformers

| | CT | PT / CVT |
|---|---|---|
| Connection | in series with the line | in parallel |
| Secondary | 5 A or 1 A | 110 V (line) or 63.5 V (phase) |
| Never | open the secondary | short the secondary |
| Main error cause | exciting current | winding impedance and burden |

### CT ratio and phase error (derived)

{{fig:ctphasor|Phasor diagram of a current transformer. The exciting current $I_e$ makes the primary current differ from $K_nI_s$ in size and angle.}}

:::derive CT errors
1. A CT with turns ratio $N_s/N_p=K_n$ would give exactly $I_p=K_nI_s$ if the core needed no magnetising current. In practice some primary ampere-turns are used to magnetise the core: $I_p=K_nI_s+I_e$ (vectors, all referred to the primary)
2. The secondary current drives the burden (the connected load plus winding): the induced emf is $E=I_sZ_s$. For an inductive burden of angle $\alpha$, $E$ leads $I_s$ by $\alpha$
3. The exciting current has two parts: the core-loss component $I_c$, in phase with $E$, and the magnetising component $I_m$, lagging $E$ by $90^\circ$
4. Resolve $I_e$ along $K_nI_s$: $\;I_{e\parallel}=I_c\cos\alpha+I_m\sin\alpha$. Perpendicular component (leading): $\;I_{e\perp}=I_c\sin\alpha-I_m\cos\alpha$
5. Ratio error $=\dfrac{K_nI_s-I_p}{I_p}\approx-\dfrac{I_c\cos\alpha+I_m\sin\alpha}{I_p}$. The CT reads **low**
6. Phase error $\delta\approx\dfrac{I_m\cos\alpha-I_c\sin\alpha}{I_p}$ radians (secondary leads the primary)
7. $I_m$ and $I_c$ grow with $E$ and with core saturation, so errors are small only while the burden is light and the core is unsaturated
:::

Protection CTs are rated by *accuracy limit factor* and class, for example **5P20, 15 VA**: error not more than 5% (composite) up to 20 times rated current with a 15 VA burden. At 5 A secondary this is $Z_b=15/5^2=0.6\ \Omega$. Metering CTs are designed to saturate early (protecting the meters). **Class PS** CTs are specified by knee-point voltage $V_k\ge I_f(R_{ct}+R_b)$ for use in differential schemes.

### Why an open CT secondary is dangerous (derived)

{{fig:ctsat|With the secondary open, the flux is driven into saturation. The induced voltage is the slope of the flux, so it is nearly zero while the core is saturated and has tall narrow spikes at each flux zero crossing.}}

:::derive Open-circuited CT
1. In normal operation the secondary ampere-turns almost cancel the primary ampere-turns, so the net magnetising force is small, the flux is small, and the secondary emf is only $I_sZ_s$ (a few volts)
2. If the secondary is opened, $I_s=0$ and the secondary can no longer oppose the primary: the whole primary current acts as magnetising current
3. The flux tries to rise to a very large value and saturates the core. The flux becomes flat-topped
4. The induced voltage is $e=N_s\,\dfrac{d\phi}{dt}$. It is almost zero while the flux is flat, but at each zero crossing of the flux the slope is enormous, so $e$ has narrow spikes of several kilovolts
5. These spikes endanger the insulation and personnel; the core also overheats from the large flux. The secondary of a live CT must therefore be shorted before the burden is disconnected
:::

### Voltage transformers

A **PT** is an ordinary transformer with a small burden. At 132 kV and above a **capacitor voltage transformer (CVT)** is cheaper: a capacitor divider gives an intermediate voltage, which a small transformer steps down.

:::derive CVT divider and tuning
1. Capacitors $C_1$ (to line) and $C_2$ (to earth) in series: $V_2=V_1\dfrac{C_1}{C_1+C_2}$ ($C_2$ is the larger capacitance, so it carries the smaller voltage, and the tap is taken across it)
2. Any burden current drawn from the tap causes a drop across the Thevenin impedance of the divider, which is capacitive. A tuning reactor $L$ in series with the output is chosen to cancel that reactance at 50 Hz, so the ratio does not depend on the burden
3. The Thevenin source seen at the tap has capacitance $C_1+C_2$ (the two in parallel)
4. Resonance: $\omega^2L(C_1+C_2)=1$, i.e. $L=\dfrac{1}{\omega^2(C_1+C_2)}$
5. The same capacitors serve **power-line carrier communication** and carrier protection signals
:::

## Relay fundamentals

### The induction disc (derived)

{{fig:induction|An induction relay element. Two fluxes displaced in time and space act on eddy currents they induce in the disc.}}

:::derive Torque from two fluxes
1. Let the two fluxes through the disc be $\phi_1=\phi_{1m}\sin\omega t$ and $\phi_2=\phi_{2m}\sin(\omega t-\theta)$ ($\phi_2$ lags by $\theta$, for instance because it passes through a shading ring)
2. The disc is a thin conducting sheet. Each flux induces eddy currents proportional to its rate of change: $i_1\propto\dfrac{d\phi_1}{dt}=\omega\phi_{1m}\cos\omega t$ and $i_2\propto\omega\phi_{2m}\cos(\omega t-\theta)$
3. Force on the disc is flux times the eddy current from the other pole: $F\propto\phi_1i_2-\phi_2i_1$ (the two pole forces act in opposite directions around the disc axis)
4. Average of $\sin\omega t\cos(\omega t-\theta)$ over a cycle is $\tfrac12\sin\theta$. The average of $\sin(\omega t-\theta)\cos\omega t$ is $-\tfrac12\sin\theta$
5. $T\propto\omega\phi_{1m}\phi_{2m}\big[\tfrac12\sin\theta-(-\tfrac12\sin\theta)\big]=\omega\phi_{1m}\phi_{2m}\sin\theta$
6. So the torque is $T\propto\phi_1\phi_2\sin\theta$: zero if the fluxes are in phase, maximum at $90^\circ$. This is why the disc turns in the direction of the *lagging* flux
:::

### The universal torque equation (derived)

:::derive Combining current and voltage coils
1. An attracted-armature (electromagnet) relay has a force proportional to the square of the total flux
2. If one coil carries current $I$ (flux $\propto I$) and another carries a voltage $V$ (flux $\propto V$, which lags $V$ by almost $90^\circ$ in a coil), the total flux is a phasor sum. Its square, averaged over a cycle, is $K_1I^2+K_2V^2+K_3VI\cos(\theta-\tau)$, where $\theta$ is the angle between $V$ and $I$ and $\tau$ is a constant set by the design (the "maximum torque angle")
3. A control spring contributes a constant $K_4$ (opposing operation)
:::

:::result Universal torque equation
$$T=K_1I^2+K_2V^2+K_3VI\cos(\theta-\tau)+K_4$$

- Operation occurs when $T>0$.
- Each relay type uses only some of the terms.
- Signs of $K_2$ and $K_4$ are made negative where they should oppose operation.
:::

:::derive Characteristics of each relay
1. **Overcurrent**: keep $K_1I^2$ and the spring: $K_1I^2-K_4>0$ gives $I>\sqrt{K_4/K_1}$, the pick-up current
2. **Directional**: keep $K_3VI\cos(\theta-\tau)>0$: operates when the current's angle relative to the voltage lies within $\pm90^\circ$ of $\tau$ (power flows the "forward" way)
3. **Impedance**: $K_1I^2-K_2V^2>0$. Divide by $I^2$ and write $Z=V/I$: $\;K_1>K_2Z^2$, i.e. $|Z|<\sqrt{K_1/K_2}=Z_{set}$. A **circle centred at the origin** in the R–X plane
4. **Mho** (admittance): $K_3VI\cos(\theta-\tau)-K_2V^2>0$. Divide by $VI$: $K_3\cos(\theta-\tau)>K_2\dfrac VI$, so $\;|Z|<\dfrac{K_3}{K_2}\cos(\theta-\tau)$. That is a circle through the origin whose diameter makes angle $\tau$ with the R-axis (the polar equation of such a circle). Inherently directional
5. **Reactance**: $K_1I^2-K_3VI\cos(\theta-90^\circ)>0$, and $\cos(\theta-90^\circ)=\sin\theta$. Divide by $I^2$: $K_1>K_3Z\sin\theta=K_3X$, so $X<K_1/K_3$: a horizontal straight line in the R–X plane, unaffected by resistance
:::

{{fig:rxall|The three distance characteristics on the R–X plane, with the line impedance and a heavy-load region.}}

| Relay | Terms kept | Operates when |
|---|---|---|
| Overcurrent | $K_1$, spring | $I>I_{pickup}$ |
| Directional | $K_3$ | power flows one way |
| Impedance | $+I^2$, $-V^2$ | $\lvert Z\rvert<Z_{set}$ |
| Reactance | $+I^2$, $-VI\sin\theta$ | $X<X_{set}$ |
| Mho | $+VI$, $-V^2$ | $Z$ inside the circle through the origin |

## Overcurrent relays

$$\text{PSM}=\frac{\text{fault current in the relay coil}}{\text{pick-up (plug setting) current}}=\frac{I_{fault}/K_n}{I_{plug}},\qquad t=t_{\text{curve at TMS 1}}\times\text{TMS}$$

**Plug setting** (PS) changes the pick-up current (by selecting the number of coil turns, typically 50% to 200% in 25% steps). **Time multiplier setting** scales the operating time (by changing the disc travel). The pick-up is chosen above the maximum load current (about 125–150% of it) and below the minimum fault current.

{{fig:idmt|Standard inverse-definite-minimum-time curves. All of them fall with PSM and flatten at a finite minimum.}}

:::derive IDMT curves
1. The shape follows the heating of a conductor: $I^2t\approx$ constant would give $t\propto1/I^2$, the *extremely inverse* shape
2. The IEC 60255 family is written as $\;t=\text{TMS}\times\dfrac{k}{\text{PSM}^{\alpha}-1}$
3. The "$-1$" makes the time infinite at PSM $=1$ (no operation at pick-up)
4. Constants: standard inverse $k=0.14$, $\alpha=0.02$; very inverse $k=13.5$, $\alpha=1$; extremely inverse $k=80$, $\alpha=2$; long-time inverse $k=120$, $\alpha=1$
:::

:::result IEC standard inverse
$$t=\text{TMS}\times\frac{0.14}{\text{PSM}^{0.02}-1}$$
Very inverse $13.5/(\text{PSM}-1)$; extremely inverse $80/(\text{PSM}^2-1)$.
:::

### Reset and grading

- **Pick-up** is the least actuating quantity that makes the relay operate; **reset (drop-off)** is the level at which it returns. Reset ratio $=$ reset ÷ pick-up (about 0.9 for induction relays).
- Required TMS $=$ required time ÷ time on the TMS 1 curve at the same PSM.

{{fig:grading|Time grading of three relays on a radial feeder. Each relay nearer the source is set slower by the grading margin.}}

:::derive Grading margin
1. The relay nearer the source (A) is the backup for the one downstream (B). A must not trip before B has had time to clear the fault
2. Time for B to clear: relay operating time $t_B$ plus the breaker opening time (about 0.1 s for a 5-cycle breaker)
3. Add the **overshoot** of A (its disc still turns after the fault is cleared, about 0.05–0.1 s), the errors of both relays (about 7% each of the operating time) and a safety margin
4. Total: typically $\Delta t\approx0.3$–$0.5$ s for electromechanical relays, less for numerical relays
5. $t_A=t_B+\Delta t$ at the highest fault current that flows through both
:::

| Grading | Setting | Weakness |
|---|---|---|
| time (definite time) | same current setting, time largest near source | the heaviest faults, near the source, are cleared slowest |
| current (instantaneous) | pick-up higher near source | fault current at the two ends of a short section is nearly equal, so zones are uncertain |
| time–current (IDMT) | inverse curves with a grading margin | best compromise; used on radial feeders |

The relay **farthest** from the source is set fastest. Ring mains and parallel feeders also need **directional** overcurrent relays.

:::answer

**Reference equations** (IEC standard inverse relay):

- $t=\text{TMS}\times\dfrac{0.14}{\text{PSM}^{0.02}-1}$ s, where TMS is the time multiplier setting and $\text{PSM}=\dfrac{I_{fault}/K_n}{I_{pickup}}$ the plug setting multiplier.
- Grading: the upstream relay must be slower than the downstream relay by the discrimination margin.

Data: relay B downstream, PSM 10, TMS 0.1; margin 0.4 s; relay A upstream sees PSM 8.

1. $t_B=0.1\times\dfrac{0.14}{10^{0.02}-1}=0.1\times\dfrac{0.14}{0.0471}=0.1\times2.97=\mathbf{0.30}$ s.
2. Relay A must operate at $t_A=0.30+0.4=\mathbf{0.70}$ s for the same fault.
3. At TMS 1 and PSM 8: $t=\dfrac{0.14}{8^{0.02}-1}=\dfrac{0.14}{0.04246}=\mathbf{3.30}$ s.
4. $\text{TMS}_A=\dfrac{0.70}{3.30}=\mathbf{0.21}$ (use the nearest available setting, 0.2 or 0.25).
5. Check: with TMS 0.21 relay A takes $0.21\times3.30=0.69\approx0.70$ s, which is $0.39$ s slower than B ✓.
:::

## Distance protection

A distance relay measures $Z=V/I$ at its location. For a fault on a uniform line, $Z$ is proportional to the distance to the fault, so the relay's reach is the same in ohms, whatever the source strength.

:::derive Relay reach in secondary ohms
1. Primary impedance of the protected line section: $Z_p=V_p/I_p$
2. The relay sees $V_s=V_p/K_{PT}$ and $I_s=I_p/K_n$ (CT ratio $K_n$, PT ratio $K_{PT}$)
3. $Z_s=\dfrac{V_s}{I_s}=Z_p\cdot\dfrac{K_n}{K_{PT}}$
:::

:::answer

**Reference equations:**

- Line impedance $Z_p=z\,l$ (Ω)
- Zone-1 setting $=0.8Z_p$
- Relay (secondary) impedance $Z_s=Z_p\dfrac{K_n}{K_{PT}}$, with $K_n=\dfrac{I_p}{I_s}$ the CT ratio and $K_{PT}=\dfrac{V_p}{V_s}$ the PT ratio.
- **Why:** $Z=\dfrac VI$
- The relay sees $V_s=\dfrac{V_p}{K_{PT}}$ and $I_s=\dfrac{I_p}{K_n}$, so $Z_s=\dfrac{V_p/K_{PT}}{I_p/K_n}=Z_p\dfrac{K_n}{K_{PT}}$.

Data: 100 km, $0.4$ Ω/km, CT $1000/5$, PT $132$ kV$/110$ V.

1. $Z_p=0.4\times100=40$ Ω; zone 1 $=0.8\times40=32$ Ω.
2. $K_n=\dfrac{1000}5=200$; $K_{PT}=\dfrac{132\,000}{110}=1200$.
3. $Z_s=32\times\dfrac{200}{1200}=\mathbf{5.33}$ Ω.
4. Check: $\dfrac{200}{1200}=\dfrac16$, and $\dfrac{32}{6}=5.33$ ✓.
:::

{{fig:zones|Stepped distance zones of the relay at A.}}

- **Zone 1**: 80–90% of the line, instantaneous (the margin allows for CT/PT errors, so the relay never reaches into the next line).
- **Zone 2**: the rest of the line plus up to 50% of the next one, about 0.3–0.5 s.
- **Zone 3**: backup, covers the next line fully, about 1 s.

| Relay | Use | Weakness |
|---|---|---|
| Reactance | short lines; ignores arc resistance | not directional (needs a directional unit) |
| Mho | long lines; directional, resists power swings | under-reaches when arc resistance is high |
| Impedance | medium lines | needs a directional unit, affected by arc resistance |

:::derive Under-reach due to infeed
1. Source A is at the relay; line $A$–$J$ has impedance $Z_1$ and line $J$–$F$ to the fault has $Z_2$. A second source at junction $J$ feeds a current $I_2$ into the fault in addition to $I_1$ from A
2. Voltage at the relay: $V_A=I_1Z_1+(I_1+I_2)Z_2$
3. Apparent impedance: $Z_{app}=\dfrac{V_A}{I_1}=Z_1+Z_2+\dfrac{I_2}{I_1}Z_2$
4. This is larger than the true $Z_1+Z_2$, so the fault appears farther away: the relay **under-reaches**.
:::

:::answer
**Reference equation:** $Z_{app}=Z_1+Z_2+\dfrac{I_2}{I_1}Z_2$ (derived above).

Data: $Z_1=10$ Ω, $Z_2=20$ Ω, $\dfrac{I_2}{I_1}=0.5$.

1. True impedance to the fault $=10+20=\mathbf{30}$ Ω.
2. $Z_{app}=10+20+0.5\times20=\mathbf{40}$ Ω.
3. Check: apparent is $\dfrac{40}{30}=1.33$ times the true, so a zone set at 80 % of 30 Ω ($24$ Ω) would see this fault at $40$ Ω, and its reach in km shrinks by the same factor ✓.
:::

**Arc resistance** adds to $R$ and pushes the apparent impedance sideways; a reactance relay (a horizontal line) ignores it. **Power swings** make $Z$ move slowly across the R–X plane; blinders and out-of-step blocking prevent tripping. **Load encroachment:** under heavy load at low voltage $Z_{load}=V^2/S^*$ can fall inside a mho zone 3 and trip a healthy line (for 132 kV and 100 MVA, $Z_{load}\approx174\ \Omega$). Remedies: load blinders, lens or quadrilateral characteristics.

## Differential protection

{{fig:diffsch|Merz–Price circulating-current protection. For an external fault the CT secondary currents circulate and cancel; for an internal fault they add in the operating coil.}}

Compare the currents entering and leaving the protected element. If $I_1-I_2\ne0$, current is leaking inside the zone, so there is a fault.

:::derive Why the bias (restraint) is needed
1. On a heavy external fault the CTs carry very large currents. Their exciting currents differ (the two cores saturate differently), so $I_{s1}\ne I_{s2}$
2. The difference, **spill current**, flows in the operating coil although there is no internal fault
3. Spill current grows with the through current. A fixed pick-up would have to be set above the worst spill, and would make the relay insensitive to small internal faults
4. A **restraining coil** carries the average (through) current $|I_1+I_2|/2$
5. The relay operates only if $|I_1-I_2|>K\dfrac{|I_1+I_2|}{2}+I_0$. The pick-up therefore rises with the through current ($K$ is the percentage bias, 10–50%) and is small ($I_0$) at light load
:::

{{fig:diffbias|Operating characteristic of a percentage-biased differential relay.}}

:::result Operate when
$$|I_1-I_2|>K\frac{|I_1+I_2|}{2}+I_0$$
:::

### Transformer differential

{{fig:tfdiff|CT connections for a star–delta transformer. They correct the $30^\circ$ phase shift and the zero-sequence current difference.}}

:::derive CT ratio selection for a 30 MVA 132/33 kV Y–Δ transformer
1. Line currents: HV $I_Y=\dfrac{30\times10^6}{\sqrt3\times132\,000}=131.2$ A. LV $I_\Delta=\dfrac{30\times10^6}{\sqrt3\times33\,000}=524.9$ A
2. The Δ side of the transformer has line currents $30^\circ$ out of phase with the Y side. To compensate, connect the CTs on the **Y side in Δ** and the CTs on the **Δ side in Y**. A Δ connection of CTs also traps zero-sequence current, so an external earth fault on the star side does not cause a false trip
3. Choose the LV CT ratio first: $600/5$ ($K_\Delta=120$): secondary current $524.9/120=4.37$ A
4. The Δ-connected CTs on the HV side produce a line current $\sqrt3$ times their secondary current. For the same 4.37 A: CT secondary $=4.37/\sqrt3=2.53$ A, so $K_Y=131.2/2.53=52$ (a 260/5 CT)
5. In general: CT ratio on the Δ-connected side is $\dfrac{1}{\sqrt3}$ of what the line current alone would suggest
:::

**Magnetising inrush** appears when the transformer is energised. If it is switched on at a voltage zero with residual flux, the flux is the integral of voltage and starts offset.

{{fig:inrush|Inrush current. The offset flux drives the core into saturation for part of each cycle, producing large unidirectional current pulses.}}

:::derive Size of the inrush
1. Voltage $v=V_m\sin\omega t$ switched on at $t=0$. Flux $\phi=\int v\,dt=\dfrac{V_m}{\omega}(1-\cos\omega t)+\phi_r$, where $\phi_r$ is the residual flux
2. The steady-state peak flux is $\phi_m=V_m/\omega$. The flux now swings from $\phi_r$ up to $2\phi_m+\phi_r$
3. Transformers are designed with the normal peak just below the knee ($\approx1.1$–$1.2\,\phi_{rated}$). Reaching $2\phi_m+\phi_r$ drives the core deep into saturation, where the magnetising current jumps by a factor of 10 or more
4. The current is then a train of narrow pulses of one polarity, large (5 to 10 times full load), decaying over many cycles
5. Such a wave has a strong **second harmonic** (15–60% of the fundamental). The differential relay is restrained when the 2nd-harmonic share is above about 15%. Over-fluxing (excess V/f) instead gives **5th** harmonic
:::

{{fig:buchholz|A Buchholz relay in the pipe between the transformer tank and the conservator.}}

**Buchholz relay:** gas-operated, fitted in the pipe between tank and conservator of oil transformers above about 500 kVA. Slow gas from a minor fault tips the top float (alarm); an oil surge from a severe fault pushes the lower flap (trip). It detects only *internal* faults, including those below oil level that other protection may miss.

## Generator, motor and busbar protection

| Fault or condition | Protection |
|---|---|
| Stator phase fault | biased differential |
| Stator earth fault | earth-fault relay on neutral; 100% schemes use third harmonic |
| Rotor earth fault | DC or AC injection |
| Loss of excitation | offset mho |
| Unbalanced load | negative-sequence relay |
| Prime-mover failure (motoring) | reverse power |
| Out of step | impedance trajectory |
| Busbar | high-impedance or biased differential |
| Motor overload | thermal relay |
| Motor single-phasing | negative-sequence relay |

{{fig:genneutral|Earth-fault protection of a resistance-earthed generator winding. The fault current falls to zero near the neutral, so a fraction of the winding is unprotected.}}

:::derive Unprotected fraction of the winding
1. A fault at a fraction $p$ of the winding measured from the neutral sees only the voltage of that part: $pV_{ph}$
2. Neglecting the winding impedance, the fault current is limited by the neutral resistor: $I_f=\dfrac{pV_{ph}}{R_n}$
3. The relay picks up when $I_f\ge I_{pk}$ (primary pick-up current)
4. The faults not seen are those with $p<p_{min}=\dfrac{I_{pk}R_n}{V_{ph}}$. This is the **unprotected fraction** near the neutral
:::

:::answer
**Reference equation:** for a fault at a fraction $p$ of the winding from the neutral, the earth-fault current is $I=\dfrac{pV_{ph}}{R_n}$ (the fault sees $p$ of the phase EMF; $R_n$ is the neutral earthing resistor). The relay picks up when $I\ge I_{pick}$, so the **unprotected** portion near the neutral is $p_{min}=\dfrac{I_{pick}R_n}{V_{ph}}$.

Data: 11 kV, $R_n=10$ Ω, $I_{pick}=200$ A primary.

1. $V_{ph}=\dfrac{11\,000}{\sqrt3}=6351$ V.
2. $p_{min}=\dfrac{200\times10}{6351}=0.315=\mathbf{31.5\%}$.
3. Check: a fault at $p=0.315$ gives $\dfrac{0.315\times6351}{10}=200$ A ✓. The last 31.5 % of the winding from the neutral is unprotected.
:::

**Static and numerical relays** replace the electromagnetic torque by amplitude or phase comparators, or digitise the signals and compute phasors by DFT. Advantages: low burden, self-checking, many functions in one device, event records, communication.

## Circuit breakers

The arc is extinguished at a **current zero**. After that, the voltage across the opening contacts rises (the *recovery voltage*). The arc re-ignites unless the gap recovers its dielectric strength faster than the recovery voltage rises.

### The restriking transient (derived)

{{fig:rrrvckt|Simplified circuit seen by a breaker. $L$ is the source inductance and $C$ the capacitance to earth on the source side.}}

:::derive Restriking voltage and RRRV
1. Before the current zero the arc voltage is small and the capacitor is almost uncharged. The fault current in an inductive circuit lags the source voltage by almost $90^\circ$, so when the current is zero the source voltage is at its **peak** $V_m$
2. After the current is interrupted, $L$ and $C$ form a series circuit driven by the source: $\;L\dfrac{di}{dt}+v_C=V_m$ with $i=C\dfrac{dv_C}{dt}$
3. Substitute: $LC\dfrac{d^2v_C}{dt^2}+v_C=V_m$. Initial conditions $v_C(0)=0$ and $\dfrac{dv_C}{dt}(0)=0$ (current is zero)
4. Solution: $\;v_C=V_m\Big(1-\cos\dfrac{t}{\sqrt{LC}}\Big)=V_m(1-\cos\omega_nt)$ with $\omega_n=\dfrac1{\sqrt{LC}}$
5. Peak when $\cos\omega_nt=-1$: $v_{max}=2V_m$ at $t=\pi\sqrt{LC}$. Natural frequency $f_n=\dfrac1{2\pi\sqrt{LC}}$
6. Rate of rise: $\dfrac{dv_C}{dt}=V_m\omega_n\sin\omega_nt$. Maximum at $\omega_nt=90^\circ$: $\;\text{RRRV}_{max}=\dfrac{V_m}{\sqrt{LC}}$. Average to the peak: $\dfrac{2V_m}{\pi\sqrt{LC}}$
:::

{{fig:rrrv|Source voltage and current, and the expanded restriking voltage across the breaker after current zero.}}

:::result

- Peak $=2V_m$ at $t=\pi\sqrt{LC}$.
- $f_n=\dfrac1{2\pi\sqrt{LC}}$.
- $\text{RRRV}_{max}=\dfrac{V_m}{\sqrt{LC}}$; average RRRV $=\dfrac{2V_m}{\pi\sqrt{LC}}$.
:::

In practice resistance damps the oscillation so the peak is about $1.4$–$1.6\,V_m$. The first pole to clear a three-phase unearthed fault sees $1.5$ times the phase voltage. The **active recovery voltage** is $V_m\sin\phi$ at the instant of current zero ($\phi$ = angle of the fault current), so **low-power-factor faults** are the hardest to interrupt.

### Re-striking: the race

{{fig:slepian|Slepian's view: the arc re-strikes if the recovery voltage rises above the dielectric strength of the gap at any instant.}}

Two models explain it. **Slepian**: a race between dielectric recovery and recovery voltage. **Cassie–Mayr**: energy balance, heat generated in the arc versus heat removed.

### Current chopping and resistance switching (derived)

{{fig:chop|A small inductive current interrupted before its natural zero traps magnetic energy in $L$.}}

:::derive Chopping voltage and damping resistor
1. A current $i_{ch}$ is forced to zero at the instant of chopping, so the energy $\tfrac12Li_{ch}^2$ is trapped in the inductance
2. That energy goes into the capacitance (neglecting loss and the earlier charge on $C$): $\tfrac12Li_{ch}^2=\tfrac12Cv^2$
3. $v=i_{ch}\sqrt{\dfrac LC}$. For a transformer magnetising current (large $L$, small $C$) this can reach many times the rated voltage
4. A resistor $R$ in parallel with the contacts damps the oscillation. The circuit is critically damped when $R=\tfrac12\sqrt{L/C}$. Below that value the transient is non-oscillatory and the rate of rise is limited
:::

### Interrupting media

| Breaker | Medium | Typical use |
|---|---|---|
| Oil (bulk, minimum) | oil, hydrogen gas | older installations |
| Air blast | compressed air | EHV, older |
| SF₆ | electronegative gas | 33 kV to UHV |
| Vacuum | vacuum | 3.3–33 kV |

| Breaker | Points asked |
|---|---|
| oil | the arc splits the oil into gas, mostly hydrogen (about 70%), which cools well; minimum-oil uses oil only for arc control, porcelain for insulation |
| air blast | blast independent of current, fast, but prone to current chopping; needs a compressor |
| SF₆ | electronegative gas captures electrons; puffer type compresses gas by the contact motion; about 2.5–3 times the strength of air at equal pressure; strong greenhouse gas |
| vacuum | pressure of order $10^{-6}$ torr; arc is metal vapour that condenses at current zero; short gap, little maintenance, current chopping with poor contact material |

{{fig:sf6puffer|A puffer-type SF₆ interrupter. The motion of the contacts compresses gas that is blown across the arc.}}

{{fig:vacuum|A vacuum interrupter.}}

### Arc extinction methods

| Method | Idea | Used in |
|---|---|---|
| high resistance | raise arc resistance until the current cannot be sustained: lengthen, cool, split it into series arcs, constrain its cross-section | DC and low-voltage AC (air-break, arc chutes) |
| current zero | let the current reach its natural zero and stop re-striking | all high-voltage AC breakers |

**Voltage words.** The *restriking (transient recovery) voltage* is the high-frequency transient just after current zero; the *recovery voltage* is the power-frequency voltage that remains.

**Auto-reclosing:** most overhead faults are transient (lightning, birds). Reclosing after a short dead time restores supply; on EHV lines single-pole reclosing keeps the two healthy phases in step.

### Ratings

:::derive Breaking and making capacity
1. Symmetrical breaking capacity (MVA) $=\sqrt3\,V_{line}\,I_{sym,rms}$
2. The first half-cycle of a fault is asymmetrical (DC offset), at most about $1.8\times$ the rms symmetrical value in rms terms; its peak is $\sqrt2\times1.8=2.55$ times the rms symmetrical current
3. Making capacity (peak) $=2.55\,I_{sym}$. Breaking capacity is stated in rms; making capacity is a peak value
4. Short-time current rating: the rms current the breaker can carry closed for 1 or 3 s without damage
:::

:::answer

**Reference equations:**

- Symmetrical breaking current $I_{sym}=\dfrac{S_{rated}}{\sqrt3\,V_L}$ (A), from $S=\sqrt3V_LI$
- Making current (first-cycle peak) $\approx2.55\,I_{sym}$ (because the fully offset asymmetrical peak is $\sqrt2\times1.8=2.55$ times the rms value).

Data: 33 kV, 1500 MVA breaker.

1. $I_{sym}=\dfrac{1500\times10^6}{\sqrt3\times33\times10^3}=\dfrac{1500}{57.16}=\mathbf{26.2}$ kA (rms).
2. Making current $=2.55\times26.2=\mathbf{66.9}$ kA peak.
3. Short-time rating equals the breaking current, 26.2 kA, for 1 or 3 s.
4. Check: $\sqrt3\times33\times26.2=1497.6\approx1500$ MVA ✓.
:::

**Fuse:** acts on its $I^2t$. High-rupturing-capacity (HRC) fuses melt in less than a quarter cycle on heavy faults and limit the current before its first peak (**cut-off current**).

## Insulation coordination and surge arresters

{{fig:inscoord|A lightning surge is clipped by the arrester to its protective level, which stays below the insulation level of the equipment (BIL) by a margin.}}

Equipment insulation is specified by the **basic insulation level (BIL)**: the crest of a standard lightning impulse wave (1.2 µs rise to crest, 50 µs decay to half) it must withstand, plus a switching-impulse level (250/2500 µs). The arrester's **protective level** (the highest voltage it lets through, at the rated discharge current) must be below the BIL with a margin of about 15–20%.

**Metal-oxide (ZnO) arresters** have a very non-linear V–I characteristic: practically an insulator at normal voltage, a good conductor at surge voltage. They are gapless and are placed as close to the protected equipment as possible. Overhead **earth wires** shield lines against direct strokes; low tower footing resistance reduces back-flashover.

## Key points

- Qualities: selectivity, speed, sensitivity, reliability.
- Distance relays: impedance (medium lines), reactance (short lines, unaffected by arc resistance), mho (long lines, inherently directional, least affected by power swing).
- IDMT: PSM $=$ fault current ÷ (CT ratio × plug setting); $t=$ curve time × TMS.
- Differential: unit protection; percentage bias copes with unequal CT saturation; second-harmonic restraint for inrush.
- Never open a CT secondary under load.
- Restriking: $v=V_m(1-\cos\omega_nt)$, peak $2V_m$, $\text{RRRV}_{max}=V_m/\sqrt{LC}$, $f_n=1/(2\pi\sqrt{LC})$.
- Current chopping: $v=i\sqrt{L/C}$; critical damping $R=\tfrac12\sqrt{L/C}$.
- Making capacity $=2.55\times$ symmetrical breaking current.
- SF₆: electronegative, high dielectric strength. Vacuum: medium voltage. Air blast: fast. Oil: fire risk.
- Arrester protects equipment; earth wire shields the line.

## Scaling and proportionality

| Change | Effect |
|---|---|
| TMS doubled | operating time doubled |
| natural frequency $1/2\pi\sqrt{LC}$ up | RRRV up |
| current chopped $i$ | voltage $i\sqrt{L/C}$ |
| arc resistance on a short line | impedance relay most affected; reactance relay unaffected |
| through current doubled | differential pick-up rises by $K\times$ the change in restraint |

## Practice numericals

**1.** CT 400/5, relay plug setting 125%, TMS 0.3, fault 5000 A. Find the operating time (standard inverse).

:::answer
**Reference equations** (IDMT overcurrent relay):
$$\text{Pick-up current}=\text{plug setting}\times I_{rated,relay},\qquad\text{PSM}=\frac{\text{fault current in relay}}{\text{pick-up current}}$$
$$t=\frac{0.14\times\text{TMS}}{\text{PSM}^{0.02}-1}\quad(\text{standard inverse, IEC})$$
1. CT ratio $=\dfrac{400}{5}=80$. Relay rated current $=5$ A.
2. Pick-up $=1.25\times5=6.25$ A (secondary) $=6.25\times80=500$ A primary.
3. Fault current in relay $=\dfrac{5000}{80}=62.5$ A, so $\text{PSM}=\dfrac{62.5}{6.25}=\dfrac{5000}{500}=10$.
4. $10^{0.02}=1.0471$, so denominator $=0.0471$.
5. $t=\dfrac{0.14\times0.3}{0.0471}=$ **0.89 s**.
:::

**2.** 132 kV system, $L=10$ mH, $C=0.01\ \mu$F per phase. Find the peak restriking voltage, natural frequency and maximum RRRV for a symmetrical fault with earthed neutral.

:::answer
**Reference equations.** After current interruption the system $L$ and $C$ ring, so the recovery voltage across the breaker is
$$v(t)=V_m(1-\cos\omega_nt),\qquad\omega_n=\frac1{\sqrt{LC}},\qquad f_n=\frac{1}{2\pi\sqrt{LC}}$$

- Here $V_m$ is the peak of the phase voltage at the instant of current zero.
- The peak value is $2V_m$ (at $\omega_nt=\pi$).
- The steepest slope, the RRRV, is $\dfrac{dv}{dt}\Big|_{max}=V_m\omega_n$ (at $\omega_nt=\pi/2$).

1. $V_m=\dfrac{132\sqrt2}{\sqrt3}=107.8$ kV.
2. **Peak restriking voltage** $=2V_m=$ **215.6 kV**.
3. $\sqrt{LC}=\sqrt{10\times10^{-3}\times0.01\times10^{-6}}=\sqrt{10^{-10}}=10^{-5}$ s.
4. $f_n=\dfrac{1}{2\pi\times10^{-5}}=$ **15.9 kHz**.
5. Time to peak $=\pi\sqrt{LC}=$ **31.4 μs**.
6. $\text{RRRV}_{max}=V_m\omega_n=\dfrac{107.8\times10^3}{10^{-5}}=1.078\times10^{10}$ V/s $=$ **10.8 kV/μs**.
:::

**3.** An 11 kV generator, neutral resistance 10 Ω, differential pick-up 1.0 A with CT 1000/5 (primary pick-up 200 A). What fraction of the winding is unprotected?

:::answer

**Reference equations** (restricted/differential protection of a star winding earthed through a resistor $R$):

- A fault at a fraction $x$ of the winding **from the neutral** drives an earth-fault current
$$I_f=\frac{x\,V_{ph}}{R}$$

- because only that fraction of the phase voltage drives the neutral resistor.
- The relay trips only when $I_f\ge I_{pickup,primary}$.

1. $V_{ph}=\dfrac{11000}{\sqrt3}=6351$ V.
2. Primary pick-up $=\dfrac{1000}{5}\times1.0=200$ A.
3. The relay operates when $\dfrac{xV_{ph}}{R}\ge200\Rightarrow x\ge\dfrac{200R}{V_{ph}}=\dfrac{200\times10}{6351}=0.315$.
4. So the portion near the neutral, **31.5 %** of the winding, is unprotected. Faults nearer the line end produce larger current and are cleared.
:::

**4.** A relay sees apparent impedance $40\ \Omega$ for a fault whose true impedance is $30\ \Omega$ because of infeed. Find $I_2/I_1$ if $Z_2=20\ \Omega$.

:::answer

**Reference equations:**

- Let the relay be at one end of a line.
- The line is made of two sections: $Z_a$ from the relay to the point where an extra source feeds in (the junction), and $Z_b$ from the junction to the fault.
- The relay carries $I_1$, the infeed adds $I_2$ at the junction, so the current in $Z_b$ is $I_1+I_2$.
- Then the voltage seen by the relay is
$$V=I_1Z_a+(I_1+I_2)Z_b\ \Rightarrow\ Z_{app}=\frac VI_1=Z_a+Z_b+\frac{I_2}{I_1}Z_b$$
(the true impedance is $Z_a+Z_b$).

1. True impedance: $Z_a+Z_b=30$ Ω. Beyond the junction: $Z_b=20$ Ω.
2. $40=30+\dfrac{I_2}{I_1}\times20$.
3. $\dfrac{I_2}{I_1}=\dfrac{10}{20}=$ **0.5**.
4. The relay sees the fault as 33 % farther away than it is (under-reach), because the infeed raises the voltage drop without raising the relay current.
:::

## Past exam questions (worked)

<span class="tag">IES 2012</span> In a 132 kV system, $C=0.01\ \mu$F and $L=4$ H. A 5 A magnetising current is chopped. Find the voltage and the critical damping resistance.

:::answer
**Reference equations** (current chopping, in a breaker with $L$ the magnetising inductance and $C$ the stray capacitance):

- Energy balance: $\tfrac12Li^2=\tfrac12Cv^2\Rightarrow v=i\sqrt{\dfrac LC}$.
- Critical damping resistance, placed across $C$: $R=\tfrac12\sqrt{\dfrac LC}$, below which the oscillation is damped (aperiodic).

1. $\sqrt{\dfrac LC}=\sqrt{\dfrac{4}{0.01\times10^{-6}}}=\sqrt{4\times10^8}=2\times10^4$ Ω.
2. $v=5\times2\times10^4=$ **100 kV**.
3. $R=\dfrac12\times2\times10^4=$ **10 kΩ**.
:::

<span class="tag">GATE 2010 · EE</span> What current flows in the operating coil of a differential relay for an internal fault?

:::answer
**Reference equations** (differential relay, circulating-current scheme). Each CT delivers its secondary current $I_s=I_p/N$ ($N$ the CT ratio). The relay operating coil carries the **vector difference** of the two secondary currents, with both primary currents counted positive when flowing *into* the protected zone:
$$I_{op}=\left\lvert\frac{I_{p1}}{N_1}+\frac{I_{p2}}{N_2}\right\rvert\quad(\text{currents measured into the zone})$$
1. External fault or normal load: the current enters at one end and leaves at the other, so $I_{p1}=-I_{p2}$: the secondaries cancel and $I_{op}\approx0$.
2. Internal fault with feed from both ends: both currents flow *into* the zone, so they **add**.
3. Example: both CTs 400/5 ($N=80$), 800 A in at one end and 400 A in at the other: $I_{op}=\dfrac{800}{80}+\dfrac{400}{80}=15$ A. The relay trips.
4. If the fault is fed from one end only, $I_{op}=\dfrac{I_p}{N}$ (the other CT carries nothing).
:::

<span class="tag">ISRO 2015</span> What does a negative-sequence current in a motor during single phasing cause?

:::answer
**Reasoning with sequence components.**

1. With one phase open, the supply to the motor is unbalanced. By symmetrical components the terminals carry positive- and negative-sequence voltage.
2. The motor's impedance to negative sequence is roughly the locked-rotor impedance, since the rotor turns backwards relative to the negative-sequence field at slip $2-s\approx2$. It is small, so a modest $V_2$ gives a large $I_2=V_2/Z_2$.
3. Negative-sequence flux rotates against the rotor, inducing rotor currents at **about twice the supply frequency**. They flow mostly in the outer rotor bars (skin effect), where the resistance is high, causing severe $I^2R$ heating.
4. The negative-sequence torque opposes the positive-sequence torque, so net torque falls. The motor draws more current for the same load, adding to the heating. A negative-sequence or phase-failure relay is used.
:::

## Further numericals

**A.** <span class="tag">GATE</span> Practice. CT 400/5, plug setting 125%, fault current 5000 A. PSM?

:::answer
**Reference equations:**
$$\text{Relay current}=\frac{I_{fault}}{N_{CT}},\quad\text{pick-up}=\text{PS}\times I_{rated},\quad\text{PSM}=\frac{\text{relay current}}{\text{pick-up}}$$
1. $N_{CT}=\dfrac{400}{5}=80$, so relay current $=\dfrac{5000}{80}=$ **62.5 A**.
2. Pick-up $=1.25\times5=$ **6.25 A**.
3. $\text{PSM}=\dfrac{62.5}{6.25}=$ **10**.
:::

**B.** <span class="tag">PSC / KSEB</span> Practice. IDMT standard inverse $t=0.14\,TMS/(PSM^{0.02}-1)$, TMS 0.5, PSM 10. Time?

:::answer
**Reference equation:** $t=\dfrac{0.14\times\text{TMS}}{\text{PSM}^{0.02}-1}$.

1. $\text{PSM}^{0.02}=10^{0.02}=e^{0.02\ln10}=e^{0.04605}=1.0471$.
2. Denominator $=0.0471$.
3. Numerator $=0.14\times0.5=0.07$.
4. $t=\dfrac{0.07}{0.0471}=$ **1.49 s** (about 1.5 s).
:::

**C.** <span class="tag">GATE</span> Practice. A 1500 MVA 33 kV breaker. Find the symmetrical breaking current and making current.

:::answer
**Reference equations** (breaker rating):
$$S=\sqrt3\,V\,I_{break}\ \Rightarrow\ I_{break}=\frac{S}{\sqrt3V},\qquad I_{make}\approx2.55\,I_{break}\ (\text{peak})$$
**Why 2.55.** The first-cycle peak of an asymmetrical short-circuit current is about $1.8\sqrt2=2.55$ times the symmetrical rms value, because of the dc offset ($\approx1.8$ is the asymmetry factor allowed for).

1. $I_{break}=\dfrac{1500}{\sqrt3\times33}=\dfrac{1500}{57.16}=$ **26.2 kA** (rms symmetrical).
2. $I_{make}=2.55\times26.2=$ **66.9 kA** (peak).
:::

**D.** <span class="tag">IES</span> Practice. A 30 MVA 132/33 kV Y–Δ transformer: CT ratios if the LV CT is 600/5?

:::answer

**Reference equations** (differential protection of a Y–Δ transformer):

- The line currents on the two sides are out of phase by 30°.
- To compensate, the CTs on the **delta** side are connected in **star**, and the CTs on the **star** side are connected in **delta**.
- Here the HV winding is star and the LV is delta, so the HV CTs are connected in delta and the LV CTs in star.
- A delta-connected CT group delivers $\sqrt3$ times its secondary phase current to the relay.
- The relay currents from both sides must be equal at load.

1. LV line current $=\dfrac{30\times10^6}{\sqrt3\times33\times10^3}=525$ A. LV CT 600/5 (ratio 120): relay current $=\dfrac{525}{120}=$ **4.37 A**.
2. HV line current $=\dfrac{30\times10^6}{\sqrt3\times132\times10^3}=131.2$ A.
3. HV CTs are delta connected, so the relay current is $\sqrt3I_{CT,sec}$. For 4.37 A at the relay: $I_{CT,sec}=\dfrac{4.37}{\sqrt3}=2.53$ A.
4. HV CT ratio $=\dfrac{131.2}{2.53}=51.9\approx52$, which is a **260/5** CT (ratio 52).
:::

## Interview questions

**Why is SF₆ a good interrupting medium?**

:::answer
**Reasoning.**

1. **Electron capture.** SF₆ is strongly electronegative: its molecules grab free electrons and form heavy negative ions, which do not carry the current well. The arc channel loses conductivity quickly, so it is easily extinguished.
2. **Dielectric strength** is about 2.5 times that of air at the same pressure, so the gap withstands the recovery voltage after current zero.
3. **Cooling.** The gas conducts heat well and the arc is thin, so the post-arc gap recovers in microseconds.
4. **Drawback:** SF₆ has a global-warming potential about 24 000 times that of CO₂, so leaks and handling must be controlled, and alternatives are being introduced.
:::

**Why are vacuum breakers prone to current chopping?**

:::answer
**Reasoning.**

1. In a vacuum breaker the arc exists only because metal vapour is boiled off the contact surface. The vapour supply depends on the current.
2. Near current zero the vapour production falls and the arc can become unstable and extinguish *before the natural current zero* at a few amps. This is **current chopping**.
3. The chopped current $i_c$ traps energy $\tfrac12Li_c^2$ in the inductance (e.g. a transformer or motor), giving an overvoltage $i_c\sqrt{L/C}$ as it transfers to the stray capacitance.
4. Contact materials such as Cu–Cr, which have a high vapour pressure and a low chopping current (about 3 to 5 A), limit this. Surge arresters are fitted for motor and transformer circuits.
:::

**Why must a CT secondary never be opened?**

:::answer
**Reasoning with the mmf balance.**

1. In a CT the secondary current produces an mmf that opposes the primary: $N_1I_1-N_2I_2=N_1I_e$, with $I_e$ the small excitation current. The core flux stays small.
2. With the secondary open, $I_2=0$, so the whole primary mmf $N_1I_1$ acts as magnetising mmf. The flux tries to rise to many times the rated value, so the core **saturates**.
3. The secondary emf $e=N_2\dfrac{d\Phi}{dt}$. In saturation the flux is flat-topped and changes extremely fast through each zero, giving very high voltage **spikes** (kV) across the open terminals, dangerous to people and insulation.
4. The core loss in saturation also overheats the core. A CT must be short-circuited before any instrument on its secondary is removed.
:::

**Why does resistance switching help?**

:::answer
**Reasoning with the equation.** After interruption, the restriking voltage oscillates as $V_m(1-\cos\omega_nt)$, with a peak up to $2V_m$ and slope $V_m\omega_n$.

1. A resistor $R$ connected in parallel with the contacts (or across the system capacitance) damps the oscillation.
2. For $R\le\tfrac12\sqrt{L/C}$ (critical damping) the voltage rises **aperiodically** to $V_m$ with no overshoot, so the peak is halved and the rate of rise is reduced.
3. It also reduces chopping overvoltages and the severity of switching surges. The resistor is switched out (shorted) soon after, as in a resistor-switched or air-blast breaker.
:::

**Why is breaking a small inductive current risky?**

:::answer
**Reasoning with energy.**

1. An inductive circuit (transformer on no load, motor starting) has a small current, say 5 A, that the arc cannot sustain as the current approaches zero. The breaker forces it to zero early (current chopping).
2. The magnetic energy $\tfrac12Li_c^2$ is trapped. With nowhere else to go, it moves into the stray capacitance: $\tfrac12Li_c^2=\tfrac12Cv^2$.
3. $v=i_c\sqrt{L/C}$. Example: $i_c=5$ A, $L=4$ H, $C=0.01$ μF gives $5\times\sqrt{4/10^{-8}}=100$ kV, far above the normal system voltage.
4. This can cause restrikes and insulation damage, so such breakers use surge arresters, resistor switching or low-chopping contact materials.
:::

**Why does a mho relay resist power swings better than an impedance relay?**

:::answer
**Reasoning with the geometry (R–X diagram).**

1. An impedance relay is a circle centred at the origin of radius $Z_r$. A mho relay is a circle of the same reach $Z_r$ but passing through the origin, with diameter $Z_r$. Its area is $\pi(Z_r/2)^2$, a **quarter** of the impedance relay's $\pi Z_r^2$.
2. During a power swing the apparent impedance moves along a locus across the diagram. The smaller the operating area, the less likely the locus enters it.
3. The mho circle also lies only on the line side (it is directional), whereas the impedance circle also covers the reverse side, where swings are likely to cross.
4. The swing may still enter a mho zone, so a power-swing blocking scheme is used on important lines.
:::
