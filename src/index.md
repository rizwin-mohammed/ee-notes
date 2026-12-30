# Electrical engineering revision notes

Built for quick revision before GATE, PSC electrical and PhD interview questions: idea first, then a picture, then the derivation, then how it gets asked.

## Subjects

| Group | Chapters |
|---|---|
| Power systems | [Generation](ps-generation.html) · [Basics](ps-basics.html) · [Transmission lines](ps-transmission-lines.html) · [Corona, cables, distribution](ps-cables-corona.html) · [Distribution](ps-distribution.html) · [Load flow](ps-load-flow.html) · [Faults](ps-faults.html) · [Stability](ps-stability.html) · [Protection](ps-protection.html) · [Operation and control](ps-operation.html) · [HVDC and FACTS](ps-hvdc-facts.html) |
| Utilisation | [Batteries](el-batteries.html) · [Lighting, heating, traction, earthing, rules](el-utilization.html) |
| Machines | [Energy conversion](em-energy.html) · [Transformers](em-transformers.html) · [DC](em-dc.html) · [Induction](em-induction.html) · [Synchronous](em-synchronous.html) · [Special motors](em-special.html) |
| Electronics | Power electronics: [Devices](el-power-devices.html), [Rectifiers](el-power-rectifiers.html), [Choppers](el-power-choppers.html), [Inverters](el-power-inverters.html) · [Analog](el-analog.html) · [Digital](el-digital.html) · [Microprocessors](el-microprocessor.html) · [Communication](el-communication.html) |
| Circuits and systems | [Circuit theorems](cs-network.html) · [AC fundamentals](cs-ac.html) · [Transients](cs-transients.html) · [Resonance](cs-resonance.html) · [Two-port](cs-twoport.html) · [Three-phase](cs-threephase.html) · [Control](cs-control.html) · [Signals and DSP](cs-signals.html) · [Measurements](cs-measurements.html) · [Transducers](cs-transducers.html) · [Electromagnetics](cs-emf.html) · [Materials](cs-materials.html) |
| Maths | [Linear algebra](ma-linear-algebra.html) · [Calculus](ma-calculus.html) · [Differential equations](ma-differential.html) · [Complex variables](ma-complex.html) · [Probability](ma-probability.html) · [Numerical methods](ma-numerical.html) · [Formula sheet](maths.html) |

## How to use a chapter

1. Read the formula boxes and tables first.
2. Follow the derivation once with pen and paper.
3. Attempt each question before opening its answer.
4. On the last day, read only the tables and the orange trap boxes.

## Rough weightage by exam

Indicative only: these figures come from a compiled reference, not from an official notification. Check the current syllabus.

| Area | GATE EE (of 100) | Kerala PSC AE, KSEB, KWA | PSC Asst. Professor |
|---|---|---|---|
| Maths | 11–13 | 0–5 (embedded) | 0–5 (embedded) |
| Circuits | 6–8 | 10–12 | 12 |
| Electromagnetics | 3–5 | 4–6 | 6–8 |
| Signals | 6–8 | 6–8 | 8–10 |
| Machines | 8–10 | 15–18 | 12–15 |
| Power systems | 9–11 | 18–20 | 14–16 |
| Control | 7–9 | 8–10 | 10 |
| Measurements | 4–6 | 8–10 | 8 |
| Analog and digital | 7–10 | 10–12 | 12 |
| Power electronics | 6–8 | 8–10 | 10 |
| Utilisation, materials, rules | 0 | 10–15 | 4–6 |

## Last-day traps

| Point | Rule | Trap |
|---|---|---|
| Delta against star power | $P_\Delta=3P_Y$ for the same impedances | the factor is 3, not $\sqrt3$ |
| Skin depth | $\propto1/\sqrt{f\mu\sigma}$ | depth falls while the skin effect rises |
| Core loss | $V/f$ constant: $P_h\propto f$, $P_e\propto f^2$ | at constant $V$, $P_e$ does not change with $f$ |
| Induction motor $T_{max}$ | independent of $R_2'$ | only $s_m$ moves |
| Open delta | 57.7% of the delta bank | 86.6% of the two units left |
| SIL and charging vars | $\propto V^2$ | doubling $V$ gives 4 times |
| Ferranti rise and sag | $\propto l^2$ | doubling length or span gives about 4 times |
| Conductor volume | $\propto1/(V^2\cos^2\phi)$ | 3-φ 3-wire needs 75% of the 1-φ 2-wire copper (same voltage between lines) |
| End-condenser model | $A=1+YZ$, $D=1$ | reciprocal but not symmetrical |
| Overshoot | depends on $\zeta$ only | $\omega_n$ sets speed |
| FSD accuracy | error grows at low readings | 4 times at quarter scale |
| SVPWM | $0.707V_{dc}$ against $0.612V_{dc}$ | 15.5% more, not 15.5% of $V_{dc}$ |
