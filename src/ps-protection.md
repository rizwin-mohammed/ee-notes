# Protection and switchgear

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| CT, PT | current and potential transformers |
| PSM, TMS | plug setting multiplier, time multiplier setting |
| $Z_R$ | relay reach impedance |
| RRRV | rate of rise of restriking voltage |
| $L,C$ | source-side inductance and capacitance seen by a breaker |

## The idea first

Protection answers two questions: is there a fault, and is it mine? Instrument transformers give a safe copy of current and voltage; each relay compares it with a rule, and breakers then isolate as little as possible.

## Qualities of protection

**Selectivity** (trip only the faulty part), **speed**, **sensitivity** (see the smallest fault), **reliability** (dependability and security), and simplicity/economy. **Primary** protection acts first; **backup** acts if it fails. Unit protection covers a defined zone (differential); non-unit does not (overcurrent, distance).

## Instrument transformers

| | CT | PT / CVT |
|---|---|---|
| Connection | in series | in parallel |
| Secondary | 5 A or 1 A | 110 V |
| Never | open the secondary | short the secondary |
| Error cause | exciting current | winding impedance and burden |

:::derive Why an open CT secondary is dangerous
1. Normally secondary AT cancel almost all primary AT
2. Open the secondary: cancellation is lost
3. Whole primary current magnetises the core
4. Core saturates
5. A very high peaked voltage appears: danger
:::

Ratio error $=\dfrac{K_nI_s-I_p}{I_p}\times100$. Protection CTs (class 5P, PS) must not saturate at fault current; metering CTs should saturate early.

## Electromagnetic relays

**Induction disc torque:** two fluxes displaced by angle $\theta$ give

$$T\propto\phi_1\phi_2\sin\theta$$

:::derive
1. Relay force $\propto$ (flux)²
2. Current coil: $K_1I^2$
3. Voltage coil: $K_2V^2$
4. Both interacting: $K_3VI\cos(\theta-\tau)$
5. Spring: $K_4$
6. Each relay type keeps only some terms (a model)
:::

:::result Universal torque equation
$$T=K_1I^2+K_2V^2+K_3VI\cos(\theta-\tau)+K_4$$
:::

| Relay | Terms kept | Operates when |
|---|---|---|
| Overcurrent | $K_1$, spring | $I>I_{pickup}$ |
| Directional | $K_3$ | power flows one way |
| Impedance | $+I^2$, $-V^2$ | $\lvert Z\rvert<Z_{set}$ |
| Reactance | $+I^2$, $-VI$ (τ = 90°) | $X<X_{set}$ |
| Mho | $+VI$, $-V^2$ | inside circle through origin |

## Overcurrent relays

$$\text{PSM}=\frac{\text{fault current in primary}}{\text{plug setting current}\times\text{CT ratio}},\qquad t=t_{\text{curve at TMS=1}}\times\text{TMS}$$

:::derive
1. These curves are standard definitions (IEC 60255)
2. Not derived from a circuit
3. Shape imitates heating
4. $t\propto1/(\text{PSM}^\alpha-1)$; $\alpha=2$ matches $I^2t$
:::

:::result IEC standard inverse (IDMT)
$$t=\text{TMS}\times\frac{0.14}{\text{PSM}^{0.02}-1}$$
Very inverse: $13.5/(\text{PSM}-1)$. Extremely inverse: $80/(\text{PSM}^2-1)$.
:::

Grading margin between successive relays is about 0.3–0.4 s.

### Relay terms and radial feeder grading <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

- **Pick-up value:** the least actuating quantity at which the relay operates. **Reset (drop-off) value:** the level at which it returns. Reset ratio = reset/pick-up, a little below 1 (about 0.9 for induction disc relays; lower for attracted armature types).
- **Plug setting** changes the pick-up current (turns of the coil); **time multiplier setting** changes the disc travel, so it scales the time. Required TMS = required time ÷ time on the TMS = 1 curve at the same PSM.

| Grading | Setting | Weakness |
|---|---|---|
| time graded (definite time) | same current, time largest near the source | heaviest faults, near the source, are cleared slowest |
| current graded (instantaneous) | higher pick-up near the source | fault currents at the two ends of a section are nearly equal, so zones are uncertain |
| time–current graded (IDMT) | inverse curves with a grading margin | best compromise; used on radial feeders |

The relay **farthest** from the source is set fastest. A ring main or parallel feeders need **directional** relays as well.

:::derive Example: setting two IDMT relays
1. Downstream relay B: PSM 10, TMS 0.1: $t_B=0.1\times\dfrac{0.14}{10^{0.02}-1}=0.30$ s
2. Margin 0.4 s: relay A must take 0.70 s for the same fault
3. If A sees PSM 8: time at TMS 1 is $0.14/(8^{0.02}-1)=3.30$ s
4. TMS of A $=0.70/3.30=0.21$
:::

## Distance protection

{{fig:zones|Stepped zones of relay at A.}}

- Zone 1: 80–90% of the line, instantaneous.
- Zone 2: the rest plus up to 50% of the next, about 0.3–0.5 s.
- Zone 3: backup, about 1 s.

{{fig:rx|Characteristics on the R–X plane.}}

| Relay | Use | Weakness |
|---|---|---|
| Reactance | short lines; ignores arc resistance | not directional |
| Mho | long lines; directional, resists power swings | under-reaches on arc resistance |
| Impedance | medium lines | needs a directional unit |

**Under-reach** with infeed from another source between relay and fault. Power swings may enter the zones; blinders and swing blocking are used.

## Differential protection

Compares currents at both ends of the protected zone (Merz-Price).

:::derive Percentage bias
1. Heavy external fault: CTs saturate unequally
2. Spill current flows in the operating coil
3. Restraining coil carries the average current
4. Pickup rises with through current
5. So the relay stays stable
:::

:::result Operate when
$$|I_1-I_2|>K\frac{|I_1+I_2|}{2}+I_0$$
:::

**Transformer differential:** CTs are connected in Δ on the Y side and Y on the Δ side to correct the 30° shift and block zero sequence. **Magnetising inrush** is rich in **second harmonic**, used for restraint; over-fluxing gives fifth harmonic.

**Buchholz relay:** gas-operated, in the pipe between tank and conservator of oil transformers. Slow gas gives an alarm; an oil surge trips.

## Generator and busbar protection

| Fault or condition | Protection |
|---|---|
| Stator phase fault | biased differential |
| Stator earth fault | earth-fault relay on neutral; 100% schemes use third harmonic |
| Rotor earth fault | DC or AC injection |
| Loss of excitation | offset mho |
| Unbalanced load | negative sequence relay |
| Prime mover failure (motoring) | reverse power |
| Out of step | impedance trajectory |
| Busbar | high-impedance differential |

A resistance-earthed star winding cannot be protected for 100% of its turns by differential: the unprotected fraction near the neutral is $p=\dfrac{I_{pickup}R_n}{V_{ph}}$.

**Static and numerical relays** use amplitude or phase comparators, or digitise signals and extract phasors by DFT. Advantages: low burden, self-check, multiple functions, event records.

## Circuit breakers

The arc is extinguished at a current zero, if the gap recovers dielectric strength faster than the recovery voltage rises.

:::derive Restriking voltage
1. Fault interrupted at current zero
2. Source is then at its peak $V_m$
3. Capacitor charges through $L$
4. $v_c=V_m\left(1-\cos\dfrac{t}{\sqrt{LC}}\right)$
5. Peak $=2V_m$
:::

:::result
Peak $=2V_m$ at $t=\pi\sqrt{LC}$. Natural frequency $f_n=\dfrac1{2\pi\sqrt{LC}}$. Maximum RRRV $=\dfrac{V_m}{\sqrt{LC}}$. RRRV depends on $L$ and $C$ of the system.
:::

**Current chopping** (small inductive current broken before zero): $\;v=i_{ch}\sqrt{L/C}$. **Resistance switching** damps the transient; critical damping needs $R=\tfrac12\sqrt{L/C}$.

| Breaker | Medium | Typical use |
|---|---|---|
| Oil (bulk, minimum) | oil, hydrogen gas | older installations |
| Air blast | compressed air | EHV, older |
| SF₆ | electronegative gas | 33 kV to UHV |
| Vacuum | vacuum | 3.3–33 kV |

### How the arc is put out

| Method | Idea | Used in |
|---|---|---|
| **high resistance** | raise arc resistance until the current cannot be sustained: lengthen it, cool it, split it into series arcs, constrain its cross-section | DC and low-voltage AC (air-break, arc chutes) |
| **current zero** | let the current reach its natural zero and stop the arc re-striking | all high-voltage AC breakers |

Two views of re-striking: **Slepian** (race between dielectric recovery and recovery voltage) and **Cassie–Mayr** (energy balance: heat generated against heat removed).

**Voltage words:** the *restriking (transient recovery) voltage* is the high-frequency transient just after current zero; the *recovery voltage* is the power-frequency voltage that remains. The instantaneous value of the latter at interruption is the *active recovery voltage*, $V_m\sin\phi$, so **low-power-factor** faults are the hardest.

:::result
$$\text{average RRRV}=\frac{\text{peak restriking voltage}}{\text{time to reach it}}=\frac{2V_m}{\pi\sqrt{LC}},\qquad\text{maximum}=\frac{V_m}{\sqrt{LC}}$$
:::

| Breaker | Points asked |
|---|---|
| oil | arc splits the oil into gas, mostly hydrogen (about 70%), which cools well; minimum-oil uses oil only for arc control, porcelain for insulation |
| air blast | arc quenched by a blast independent of the current: fast, but prone to current chopping; needs a compressor |
| SF₆ | electronegative gas captures electrons; puffer type compresses gas by the contact movement; about 2.5–3 times the strength of air at equal pressure |
| vacuum | very low pressure (order of $10^{-6}$ torr); arc is metal vapour that condenses at current zero; short gap, little maintenance |

**Auto-reclosing:** most overhead faults are transient, so reclosing after a short dead time restores supply; on EHV lines single-pole reclosing keeps the two healthy phases in step.

**Ratings:** breaking capacity $=\sqrt3VI_{sym}$; making current $=2.55\times I_{sym}$ (rms symmetrical), that is $1.8\sqrt2$; short-time current for 1 or 3 s. Recovery voltage factors: first pole to clear is **1.5** for an unearthed three-phase fault.

**Rating example.** A three-phase breaker rated 33 kV, 1500 MVA: symmetrical breaking current $=1500/(\sqrt3\times33)=26.2$ kA; making current $=2.55\times26.2=66.9$ kA (peak); short-time rating 26.2 kA for the stated 1 s or 3 s.

**Fuse:** acts on its $I^2t$; HRC fuses limit the current before its first peak.

## Insulation coordination

Equipment insulation level must exceed the arrester protective level with margin: BIL (lightning, 1.2/50 µs wave) and switching level (250/2500 µs). **Metal oxide (ZnO) arresters** are gapless and are placed as close to the equipment as possible. Overhead **earth wires** shield against direct strokes; low tower footing resistance reduces back-flashover.

## Key points

- Relay qualities: selectivity, speed, sensitivity, reliability, discrimination.
- Distance relays: impedance (medium lines), reactance (short lines, unaffected by arc resistance), mho (long lines, inherently directional, least affected by power swing).
- IDMT: PSM = fault current/(CT ratio × plug setting); time = curve time × TMS.
- Differential: unit protection. Percentage bias copes with CT mismatch; 2nd harmonic restraint for inrush.
- Buchholz: oil-filled transformers with conservator, internal faults only.
- Never open a CT secondary under load.
- Breaker: restriking voltage is the transient; recovery voltage is power frequency. RRRV maximum $\approx V_m\omega_n$; natural frequency $1/(2\pi\sqrt{LC})$.
- Current chopping: small inductive currents; voltage $i\sqrt{L/C}$. Resistance switching damps it; critical $R=\tfrac12\sqrt{L/C}$.
- Making capacity $=2.55\times$ symmetrical breaking current.
- SF₆: high dielectric strength, electronegative. Vacuum: medium voltage. Air blast: fast. Oil: fire risk.
- Lightning arrester: protects equipment; ground wire: shields the line.

## Exam details on relays and breakers

- **Buchholz relay** is normally fitted on oil transformers above about 500 kVA.
- **RRRV** at any instant: $\dfrac{dv}{dt}=V_m\omega_n\sin\omega_nt$, largest at $\omega_nt=90^\circ$.
- **Current chopping** is associated mainly with air-blast and vacuum breakers.
- **Making capacity** is a peak value; breaking capacity is stated in rms. That is why $2.55=1.8\times\sqrt2$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| TMS doubled | operating time doubled |
| natural frequency $1/2\pi\sqrt{LC}$ up | RRRV up |
| current chopped $i$ | voltage $i\sqrt{L/C}$ |
| distance relay reach vs arc resistance | impedance relay most affected on short lines; reactance relay unaffected |

## Practice numericals

**1.** CT 400/5, relay plug setting 125%, TMS 0.3, fault 5000 A. Find operating time (standard inverse).

:::answer
Pickup $=6.25$ A secondary $=500$ A primary. PSM $=10$. $t=0.3\times0.14/(10^{0.02}-1)=0.89$ s.
:::

**2.** 132 kV system, $L=10$ mH, $C=0.01$ µF per phase. Find peak restriking voltage, natural frequency and maximum RRRV for a symmetrical fault with earthed neutral.

:::answer
$V_m=132\sqrt2/\sqrt3=107.8$ kV. Peak $=215.6$ kV. $\sqrt{LC}=10^{-5}$ s, $f_n=15.9$ kHz. RRRV $=107.8/10^{-5}$ V/s $=10.8$ kV/µs.
:::

**3.** An 11 kV generator, neutral resistance 10 Ω, differential pickup 1.0 A with CT 1000/5 (primary pickup 200 A). What fraction of winding is unprotected?

:::answer
$p=200\times10/6351=31.5\%$.
:::

## Load encroachment

A mho zone 3 reaches far into the R–X plane. Under heavy load with low voltage the apparent impedance $Z=V^2/S^*$ can fall inside it and trip a healthy line. Remedies: load blinders, lens or quadrilateral characteristics.

## CT ratios for differential protection

Compute full-load line current on each side, choose CTs near these, and allow for the connection: CTs connected in Δ give $\sqrt3$ times their secondary current in the pilot wires.

## Past exam questions (worked)

<span class="tag">IES 2012</span> In a 132 kV system, $C=0.01$ µF and $L=4$ H. A 5 A magnetising current is chopped. Find the voltage and the critical damping resistance.

:::answer
$v=i\sqrt{L/C}=5\times\sqrt{4/10^{-8}}=100$ kV. $R=\tfrac12\sqrt{L/C}=10$ kΩ.
:::

<span class="tag">GATE 2010 · EE</span> What current flows in the operating coil of a differential relay for an internal fault?

:::answer
The **difference** of the two CT secondary currents: convert each primary current by the CT ratio, keeping direction signs. For infeed from both ends they add.
:::

<span class="tag">ISRO 2015</span> What does a negative sequence current in a motor during single phasing cause?

:::answer
Double-frequency rotor currents and **excessive rotor heating**, with reduced torque.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. CT 400/5, plug setting 125%, fault current 5000 A. PSM?

:::answer
Relay current 62.5 A, pick-up 6.25 A, PSM 10.
:::

**Q.** <span class="tag">PSC / KSEB</span> Practice. IDMT standard inverse $t=0.14\,TMS/(PSM^{0.02}-1)$, TMS 0.5, PSM 10. Time?

:::answer
$0.07/(10^{0.02}-1)=1.49$ s.
:::

## Interview questions

**Why is SF₆ a good interrupting medium?**

:::answer
It captures free electrons, has high dielectric strength, cools the arc well and recovers very fast. It is, however, a strong greenhouse gas.
:::

**Why are vacuum breakers prone to current chopping?**

:::answer
The arc is carried only by metal vapour and can become unstable at low current. Contact materials such as Cu-Cr are chosen to limit this.
:::

**Why must a CT secondary never be opened?**

:::answer
The primary current then only magnetises the core, giving a very high voltage and heating.
:::

**Why does resistance switching help?**

:::answer
A resistor across the contacts damps the oscillation and lowers the peak and rate of rise.
:::

**Why is breaking a small inductive current risky?**

:::answer
The arc may be chopped before current zero, trapping magnetic energy that appears as voltage.
:::
