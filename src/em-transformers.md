# Transformers

> Full textbook-style derivations (EMF, tests, regulation, efficiency, autotransformer, multi-winding, open-delta, Scott, parallel operation, inrush, construction) are on [Transformers: textbook detail](em-transformers-detail.html).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $E_1,E_2$; $N_1,N_2$ | induced EMFs, turns; $a=N_1/N_2$ |
| $R_{01},X_{01}$; $Z_{pu}$ | total series impedance referred to side 1; per unit |
| $R_c,X_m$ | core-loss resistance, magnetising reactance |
| $P_i,P_{cu}$ | iron loss, full-load copper loss |
| $x$ | load as a fraction of rated |

Quantities are per phase and RMS. Subscript 2′ means referred to the primary.

## The idea first

Two coils share one alternating flux. The flux is fixed by the applied voltage and frequency, not by the load. Load current in the secondary is matched by an equal and opposite ampere-turn drawn by the primary, so the flux hardly changes.

## EMF equation

With $\phi=\phi_m\sin\omega t$: $e=-N\,d\phi/dt$, peak $N\omega\phi_m$, so

:::derive
1. Flux: $\phi=\phi_m\sin\omega t$
2. EMF: $e=N\,d\phi/dt=N\omega\phi_m\cos\omega t$
3. Peak $=2\pi fN\phi_m$
4. RMS: divide by $\sqrt2$, giving $4.44fN\phi_m$
:::

:::result
$$E=4.44\,f\,N\,\phi_m\qquad\Rightarrow\qquad B_m\propto V/f$$
:::

Turns ratio $a=N_1/N_2=E_1/E_2=I_2/I_1$. Impedance refers as $Z_2'=a^2Z_2$.

## Equivalent circuit

{{fig:xfmr|Rc represents core loss, Xm the magnetising current.}}

No-load current is small (2–5%), lags by a large angle and is distorted: a sine voltage needs a sine flux, and the B–H loop then needs a peaked current with third harmonic.

## Tests

| Test | Side supplied | Condition | Gives |
|---|---|---|---|
| Open circuit | LV, rated voltage | other side open | core loss, $R_c$, $X_m$ |
| Short circuit | HV, rated current | other side shorted | copper loss, $R_{eq}$, $X_{eq}$ |
| Sumpner (back to back) | two identical units | full-load losses, little power | temperature rise |

$$\text{OC: }R_c=\frac{V^2}{P_0},\quad I_m=\sqrt{I_0^2-(V/R_c)^2}\qquad\text{SC: }R_{eq}=\frac{P_{sc}}{I_{sc}^2},\quad X_{eq}=\sqrt{Z_{eq}^2-R_{eq}^2}$$

## Voltage regulation

:::derive
1. From phasors: $V_1'\approx V_2+I(R\cos\phi+X\sin\phi)$
2. Divide the drop by $V_2$: $\epsilon_r\cos\phi+\epsilon_x\sin\phi$
3. Differentiate: $-\epsilon_r\sin\phi+\epsilon_x\cos\phi=0$
4. So $\tan\phi=X/R$
:::

:::result
$$\text{VR}\approx\epsilon_r\cos\phi\pm\epsilon_x\sin\phi$$
($+$ lagging). Maximum at $\tan\phi=X/R$, value $\sqrt{\epsilon_r^2+\epsilon_x^2}$; zero at leading $\tan\phi=R/X$.
:::

## Losses and efficiency

Core loss: $P_h=k_hfB_m^x$ ($x\approx1.6$), $P_e=k_ef^2B_m^2$. With $V/f$ constant, $P_c=Af+Bf^2$.

$$\eta=\frac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu}}$$

:::derive Maximum efficiency
1. Loss per unit output $\propto P_i/x+xP_{cu}$
2. Differentiate with respect to $x$
3. $-P_i/x^2+P_{cu}=0$
4. So $P_i=x^2P_{cu}$
:::

:::result
$$x_{max}=\sqrt{P_i/P_{cu,fl}}$$
:::

**All-day efficiency** $=$ output kWh / input kWh over 24 h. Distribution transformers are designed with low core loss since they are always energised.

## Autotransformer

With $k=V_L/V_H$:

:::derive
1. Let $k=V_L/V_H<1$
2. Fraction $k$ passes by conduction
3. Fraction $(1-k)$ passes by magnetic action
4. Winding is sized only for the magnetic part
5. So throughput $=1/(1-k)$ times the winding rating
:::

:::result
Rating as auto $=\dfrac{\text{two-winding rating}}{1-k}$. Conductor material $=(1-k)\times$ that of a two-winding unit. Per-unit impedance is $(1-k)$ times.
:::

Drawbacks: no isolation and higher fault current.

## Three-phase connections and parallel operation

| Connection | Use and note |
|---|---|
| Yy | needs tertiary Δ to handle third harmonics |
| Dd | can run as open delta (V–V) at **57.7%** of rating |
| Dy | distribution: neutral available, triplens circulate in Δ |
| Yd | step-down at receiving ends |
| Scott (T–T) | three-phase to two-phase; teaser turns $0.866N$ |

**Parallel operation needs:** same voltage ratio, polarity, phase sequence and vector group; per-unit impedances equal (on own rating) for proportional sharing.

$$S_A=S_L\frac{Z_B}{Z_A+Z_B}\quad(\text{impedances in ohms or on a common base})$$

**Inrush:** switching at voltage zero can push flux to about $2\phi_m$ plus residual, saturating the core.

## Exact and approximate equivalent circuits

| Circuit | What is kept | Use |
|---|---|---|
| exact T | $R_1,X_1$, shunt branch, $R_2',X_2'$ | accurate study |
| approximate | shunt branch moved to the supply terminals | numericals; small error since $I_0$ is a few percent |
| series only | $R_{01}+jX_{01}$ | regulation and fault current |

Phasor order for lagging load: $V_2'$ reference; $I_2'$ lags by $\phi_2$; $E_1=V_2'+I_2'Z_2'$; flux lags $E_1$ by $90^\circ$ with the induced-EMF sign taken as a drop; $I_0$ leads the flux slightly; $I_1=I_0+I_2'$; $V_1=E_1+I_1Z_1$.

Sumpner (back-to-back) test: two identical units, primaries in parallel on rated voltage (draws $2P_i$), secondaries in opposition with a low voltage circulating full current (supplies $2P_{cu}$). Full-load heating with only the losses supplied.

## Inrush and harmonics

Switching at a voltage zero needs a flux of nearly $2\phi_m$ plus any remanence; the core saturates and draws a large one-sided current rich in **second** harmonic. Normal magnetising current is rich in **third** harmonic. A delta winding gives triplen currents a path, keeping the flux and EMF sinusoidal.

## Key points

- $E/N=4.44f\phi_m$ is the same in every winding. $\phi_m\propto V/f$.
- Hysteresis loss $\propto fB_m^{1.6}$, eddy loss $\propto f^2B_m^2t^2$. With $V/f$ constant: $P_i=af+bf^2$. With $V$ constant and $f$ raised: hysteresis falls, eddy unchanged.
- OC test (LV side, HV open): core loss and shunt branch. SC test (HV side, LV shorted): copper loss and series impedance.
- Copper loss at load fraction $x$ is $x^2P_{cu}$. Maximum efficiency at $x=\sqrt{P_i/P_{cu}}$.
- All-day efficiency uses energy; distribution transformers have low core loss.
- Zero regulation occurs at a leading pf with $\tan\phi=R/X$. Maximum regulation at lagging pf $\tan\phi=X/R$; its value is $Z_{pu}$.
- Per-unit impedance is the same on either side.
- Autotransformer with $k=V_L/V_H$: rating $=S_{2w}/(1-k)$, copper $=(1-k)\times$ two-winding copper. Losses unchanged, so efficiency rises. Fault current is larger; no isolation.
- Parallel: same polarity and phase sequence (essential), same ratio, same pu impedance for proportional sharing, same $X/R$ for same pf. 3-phase: same vector group.
- Sharing: $S_1=S_L\dfrac{Z_2}{Z_1+Z_2}$ (ohms on a common base).
- Yd or Dy shift is $\pm30^\circ$. Groups: 1 (0°), 2 (180°), 3 (−30°), 4 (+30°).
- Open delta (V-V): capacity $57.7\%$ of the delta bank; utilisation of the two units $86.6\%$.
- Scott connection: 3-phase ↔ 2-phase; teaser turns $86.6\%$.
- Delta winding (or tertiary) gives a path for third-harmonic exciting current.
- Inrush: up to about $2\phi_m$ plus residual; rich in 2nd harmonic; worst when switched at voltage zero.

## Core loss with varying frequency

Steinmetz hysteresis loss $P_h=k_hB_m^xfV_{core}$ ($x\approx1.6$); eddy loss $P_e=k_eB_m^2f^2t^2V_{core}$ ($t$ = lamination thickness).

| Condition | $B_m$ | $P_h$ | $P_e$ |
|---|---|---|---|
| $V/f$ constant | constant | $\propto f$ | $\propto f^2$ |
| $V$ constant, $f$ varies | $\propto1/f$ | $\propto f^{1-x}$ (falls as $f$ rises) | constant |

## Regulation, all-day efficiency and autotransformer split

$$\%VR=\frac{I_2}{V_2}(R_{eq2}\cos\phi_2\pm X_{eq2}\sin\phi_2)\times100\qquad(+\ \text{lag},\ -\ \text{lead})$$

$$\eta_{all\ day}=\frac{\text{kWh output in 24 h}}{\text{kWh output}+24P_i+\sum P_{cu}t}$$

Distribution transformers are designed for low core loss, with maximum efficiency at around half load.

**Autotransformer power split** ($K=V_L/V_H$): transferred **inductively** $=(1-K)S_{auto}$; transferred **conductively** $=K\,S_{auto}$. Copper saved $=K\times$ the two-winding copper.

## Vector groups and parallel operation: essential against desirable

| Group | Meaning |
|---|---|
| Yy0, Dd0 | no phase shift |
| Yy6, Dd6 | $180^\circ$ |
| Yd1, Dy1 | LV **lags** HV by $30^\circ$ |
| Yd11, Dy11 | LV **leads** HV by $30^\circ$ |

| Parallel condition | |
|---|---|
| same voltage ratio | essential (small differences cause circulating current) |
| same polarity and phase sequence | essential |
| same vector group (phase shift) | essential |
| same per-unit impedance | desirable: load shares in proportion to kVA rating |
| same $X/R$ | desirable: both work at the same pf |

## Reading a vector group <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

In **Dyn11**: capital letter = HV connection, small letters = LV connection, *n* = neutral brought out, number = clock position of the LV phasor when the HV phasor is at 12. Each hour is $30^\circ$; clockwise means lagging.

| Group | Clock numbers | LV against HV |
|---|---|---|
| 1 | 0, 4, 8 | $0^\circ$, $-120^\circ$, $-240^\circ$ |
| 2 | 6, 10, 2 | $180^\circ$ and its rotations |
| 3 | 1, 5 | 1 lags $30^\circ$ |
| 4 | 11, 7 | 11 leads $30^\circ$ |

Only transformers of the **same** group can be paralleled directly; groups 3 and 4 can be paralleled with each other by interchanging two leads on both sides.

:::derive Voltage ratio of each connection (turns per phase $a=N_1/N_2$)
1. Line voltage = phase voltage in Δ, $\sqrt3$ times it in Y
2. Yy and Dd: line ratio $a$
3. Yd: $\sqrt3a$
4. Dy: $a/\sqrt3$
:::

**Zig-zag:** each LV phase is split into two halves on different limbs, joined with reversal. For the same turns it gives $\sqrt3/2=0.866$ of the star voltage, so it needs about 15% more turns. It carries unbalanced loads and triplen currents well and is used as an earthing transformer.

**Third harmonic in three-phase banks.** A sinusoidal flux needs a peaked magnetising current (third harmonic). If the connection blocks it (Yy with no neutral or tertiary), the flux becomes flat-topped and the **phase** EMF peaked, with an oscillating neutral. It is worst in shell-type units and in banks of single-phase transformers; a delta winding cures it.

## Zero and maximum regulation <span class="tag">GATE</span>

With $\varepsilon_r=R_{pu}$, $\varepsilon_x=X_{pu}$, $VR\approx\varepsilon_r\cos\phi\pm\varepsilon_x\sin\phi$ ($+$ lagging).

| Condition | Power factor | Value |
|---|---|---|
| maximum | lagging, $\phi=\tan^{-1}(X/R)$ | $Z_{pu}$ |
| zero | leading, $\tan\phi=R/X$ | 0 |
| most negative | zero pf leading | $-X_{pu}$ |

## Scaling and proportionality

Same materials and densities, all linear dimensions $\times k$:

| Quantity | Scales as |
|---|---|
| EMF per turn | $k^2$ |
| rating | $k^4$ |
| losses (at same $J$, $B$) | $k^3$ |
| losses as a fraction of rating | $1/k$: large units are more efficient |
| load $x$ | copper loss $\propto x^2$, iron loss fixed |

## Practice numericals

**1.** A 100 kVA transformer has $P_i=1$ kW, $P_{cu,fl}=1.5625$ kW. Find the load for maximum efficiency and its value at unity pf.

:::answer
**Reference equations** (transformer efficiency; $x$ = fraction of full load, $P_i$ iron loss, $P_{cu,fl}$ full-load copper loss, both in kW):
$$\eta=\frac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu,fl}},\qquad x_{\eta max}=\sqrt{\frac{P_i}{P_{cu,fl}}}$$
**Why.** Output rises as $x$, copper loss as $x^2$, iron loss is constant. Setting $\dfrac{d\eta}{dx}=0$ gives the iron loss equal to the copper loss at that load: $P_i=x^2P_{cu,fl}$.

1. $x=\sqrt{\dfrac{1}{1.5625}}=0.8$. Load for maximum efficiency $=0.8\times100=$ **80 kVA**.
2. At that load: copper loss $=0.8^2\times1.5625=1$ kW $=P_i$. Total loss $=2$ kW.
3. Output at unity pf $=80$ kW.
4. $\eta=\dfrac{80}{80+2}=$ **97.56 %**.
:::

**2.** $\epsilon_r=1\%$, $\epsilon_x=5\%$. Regulation at 0.8 lag and maximum regulation?

:::answer
**Reference equations** (regulation, $\epsilon_r$ and $\epsilon_x$ the per-unit resistance and reactance drops):
$$\text{Reg}\approx\epsilon_r\cos\phi\pm\epsilon_x\sin\phi\quad(+\text{ for lagging},\ -\text{ for leading}),\qquad\text{Reg}_{max}=\sqrt{\epsilon_r^2+\epsilon_x^2}\ \text{at}\ \tan\phi=\frac{\epsilon_x}{\epsilon_r}$$
(The maximum comes from $\dfrac{d}{d\phi}(\epsilon_r\cos\phi+\epsilon_x\sin\phi)=0$.)

1. $\cos\phi=0.8$, $\sin\phi=0.6$: $\text{Reg}=1\times0.8+5\times0.6=0.8+3.0=$ **3.8 %**.
2. $\text{Reg}_{max}=\sqrt{1^2+5^2}=\sqrt{26}=$ **5.1 %**.
3. It occurs at $\cos\phi=\dfrac{\epsilon_r}{\sqrt{\epsilon_r^2+\epsilon_x^2}}=\dfrac1{5.099}=$ **0.196 lagging**.
:::

**3.** A 10 kVA, 200/100 V transformer is connected as a 300/200 V autotransformer. Rating?

:::answer
**Reference equations** (autotransformer): with ratio $k=\dfrac{V_{low}}{V_{high}}$,
$$S_{auto}=\frac{S_{2w}}{1-k}$$
**Derivation.** The series winding carries the input current $I_1$ and has voltage $V_1-V_2$. Its rating is $(V_1-V_2)I_1=S_{2w}$. So $S_{auto}=V_1I_1=\dfrac{S_{2w}}{1-V_2/V_1}$.

1. Connect the 100 V winding in series with the 200 V winding: input $200+100=300$ V, output across the 200 V winding. So $k=\dfrac{200}{300}=\dfrac23$.
2. $S_{auto}=\dfrac{10}{1-2/3}=$ **30 kVA**.
3. Check: the series (100 V) winding carries $\dfrac{10\,000}{100}=100$ A, so the input is $300\times100=30$ kVA ✓. Output current $=\dfrac{30\,000}{200}=150$ A. The common (200 V) winding carries $150-100=50$ A, equal to its own rating ✓.
:::

## Inductances from core dimensions

:::derive Self and mutual inductance
1. Reluctance: $\mathcal R=\dfrac{l}{\mu_0\mu_rA}$
2. Flux: $\phi=NI/\mathcal R$
3. Inductance = flux linkage per ampere
:::

:::result
$$L_1=\frac{N_1^2}{\mathcal R},\qquad L_2=\frac{N_2^2}{\mathcal R},\qquad M=\frac{N_1N_2}{\mathcal R}=k\sqrt{L_1L_2}$$
:::

**Scaling:** if every linear dimension is multiplied by $k$, core area goes as $k^2$ and volume as $k^3$. At the same flux density and frequency, volts per turn $\propto k^2$ and core loss $\propto k^3$.

## Autotransformer rating gain

:::derive
1. Series winding voltage $=V_H-V_L$, current $=I_H$
2. Winding rating: $S_{2w}=(V_H-V_L)I_H$
3. Auto throughput: $S_{auto}=V_HI_H$
4. Divide: $\dfrac{S_{auto}}{S_{2w}}=\dfrac{V_H}{V_H-V_L}$
:::

:::result
$$\frac{S_{auto}}{S_{2w}}=\frac{V_H}{V_H-V_L}=\frac1{1-V_L/V_H}$$
:::

The gain is large when the two voltages are close (ratio near 1) and tends to 1 when they are very different.

## Three single-phase units as a bank

The bank rating is $3\times$ one unit. Analyse **one unit** using its own phase voltage and current: star side $V_{ph}=V_L/\sqrt3$, delta side $V_{ph}=V_L$. Efficiency of the bank equals that of one unit.

## Past exam questions (worked)

<span class="tag">IES 2016</span> Core area 12 cm², magnetic path 50 cm, $\mu_r=20000$, turns 500 and 1000. Find $L_1$, $L_2$, $M$.

:::answer
**Reference equations:**
$$\mathcal R=\frac{l}{\mu_0\mu_rA},\qquad L_1=\frac{N_1^2}{\mathcal R},\qquad L_2=\frac{N_2^2}{\mathcal R},\qquad M=\frac{N_1N_2}{\mathcal R}\ (\text{no leakage})$$
**Why.** Flux $\Phi=\dfrac{NI}{\mathcal R}$ and flux linkage $N\Phi=\dfrac{N^2}{\mathcal R}I$ gives $L=N^2/\mathcal R$. The flux of coil 1 links all $N_2$ turns of coil 2, so $M=N_2\Phi_1/I_1=N_1N_2/\mathcal R$.

1. $l=0.5$ m, $A=12\times10^{-4}$ m², $\mu_0=4\pi\times10^{-7}$.
2. $\mathcal R=\dfrac{0.5}{4\pi\times10^{-7}\times20000\times12\times10^{-4}}=\dfrac{0.5}{3.016\times10^{-5}}=1.66\times10^{4}$ A/Wb.
3. $L_1=\dfrac{500^2}{1.66\times10^4}=$ **15.08 H**.
4. $L_2=\dfrac{1000^2}{1.66\times10^4}=$ **60.3 H**.
5. $M=\dfrac{500\times1000}{1.66\times10^4}=$ **30.16 H**. Check: $M=\sqrt{L_1L_2}=\sqrt{15.08\times60.3}=30.16$ ✓ (coupling $k=1$).
:::

<span class="tag">IES 2012</span> Full-load regulation is 6% at 0.8 lagging and 6.6% at 0.6 lagging. Full-load copper loss equals iron loss. Find the pf of maximum regulation and the full-load efficiency at unity pf.

:::answer
**Reference equations** (regulation with $r$ and $x$ the pu resistance and reactance, full load):
$$\text{Reg}=r\cos\phi+x\sin\phi,\qquad\text{Reg}_{max}\ \text{at}\ \cos\phi=\frac{r}{\sqrt{r^2+x^2}},\qquad\eta=\frac{1}{1+P_i+P_{cu}}\ (\text{pu, unity pf, full load})$$
1. At 0.8 lag: $0.8r+0.6x=6$. At 0.6 lag: $0.6r+0.8x=6.6$.
2. **Eliminate $x$.**
   - Multiply the first equation by 0.8: $0.64r+0.48x=4.8$.
   - Multiply the second equation by 0.6: $0.36r+0.48x=3.96$.
   - Subtract the second from the first: $(0.64-0.36)r=4.8-3.96$.
   - $0.28r=0.84$.
   - $r=\dfrac{0.84}{0.28}=$ **3 %**.
3. From the first: $0.6x=6-2.4=3.6$, so $x=$ **6 %**.
4. $z=\sqrt{3^2+6^2}=6.708$. Maximum regulation at $\cos\phi=\dfrac{3}{6.708}=$ **0.447 lagging**.
5. The copper loss at full load $=r=3$ % of the rating, and the iron loss equals it: 3 %. So $\eta=\dfrac{1}{1+0.03+0.03}=$ **94.3 %**.
:::

<span class="tag">IES 2014</span> A 50 kVA transformer has maximum efficiency 97.4% at 90% load, unity pf. Find the efficiency at full load, 0.8 pf.

:::answer
**Reference equations:** at maximum efficiency, iron loss $=$ copper loss at that load:
$$P_i=x^2P_{cu,fl},\qquad\eta=\frac{\text{output}}{\text{output}+P_i+x^2P_{cu,fl}}$$
1. Output at maximum efficiency: $0.9\times50=45$ kW (unity pf).
2. Input $=\dfrac{45}{0.974}=46.201$ kW, so total loss $=1.201$ kW.
3. At that point $P_i=P_{cu}=\dfrac{1.201}{2}=0.601$ kW.
4. Full-load copper loss: $P_{cu,fl}=\dfrac{0.601}{0.9^2}=0.742$ kW.
5. At full load, 0.8 pf: output $=50\times0.8=40$ kW. Losses $=0.601+0.742=1.343$ kW.
6. $\eta=\dfrac{40}{40+1.343}=$ **96.75 %**.
:::

<span class="tag">IES 2016</span> 25 kVA, 2300/230 V: core loss 250 W, copper loss 300 W at half load. Find efficiency at full load, 0.866 lagging.

:::answer
**Reference equation:** copper loss scales as the square of the load: $P_{cu}(x)=x^2P_{cu,fl}$.

1. Copper loss of 300 W is at half load ($x=0.5$): $P_{cu,fl}=\dfrac{300}{0.25}=1200$ W.
2. Full-load output: $25\ \text{kVA}\times0.866=21.65$ kW $=21\,650$ W.
3. Losses $=250+1200=1450$ W.
4. $\eta=\dfrac{21650}{21650+1450}=\dfrac{21650}{23100}=$ **93.72 %**.
:::

<span class="tag">IES 2013</span> Three 11 kVA, 220/440 V units form a Y–Δ step-up bank. Primary winding: 39.5 mΩ, $R_c=240$ Ω. Secondary winding: 133.5 mΩ. Find bank rating and efficiency at full load, 0.8 lagging.

:::answer
**Reference equations:**
$$S_{bank}=3S_{unit},\qquad P_{cu}=I_1^2R_1+I_2^2R_2,\qquad P_{core}=\frac{V_1^2}{R_c}$$
All quantities are per unit (one transformer); multiply by 3 for the bank, or compute the efficiency per unit (the ratio is the same).

1. Bank rating $=3\times11=$ **33 kVA**.
2. Winding currents: $I_1=\dfrac{11000}{220}=50$ A, $I_2=\dfrac{11000}{440}=25$ A (each winding at its rated voltage).
3. Copper loss $=50^2\times0.0395+25^2\times0.1335=98.75+83.4=182$ W.
4. Core loss $=\dfrac{220^2}{240}=202$ W.
5. Output per unit at 0.8 lagging: $11000\times0.8=8800$ W.
6. $\eta=\dfrac{8800}{8800+182+202}=\dfrac{8800}{9184}=$ **95.8 %**.
:::

## More worked numericals

**A.** <span class="tag">PSC / KSEB</span> Practice. 100 kVA, $P_i=1$ kW, $P_{cu}=1.5$ kW. Efficiency at full load 0.8 pf and load for maximum efficiency.

:::answer
**Reference equations:** as in question 1: $\eta=\dfrac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu,fl}}$ and $x_{\eta max}=\sqrt{P_i/P_{cu,fl}}$.

1. Full load, 0.8 pf: output $=100\times0.8=80$ kW. Losses $=1+1.5=2.5$ kW.
2. $\eta=\dfrac{80}{82.5}=$ **96.97 %**.
3. $x=\sqrt{\dfrac{1}{1.5}}=0.8165$, so the load for maximum efficiency is $0.8165\times100=$ **81.6 kVA**.
:::

**B.** <span class="tag">GATE</span> Practice (NAT). $R_{pu}=0.01$, $X_{pu}=0.05$. Full-load regulation at 0.8 lag and 0.8 lead.

:::answer
**Reference equation:** $\text{Reg}=R_{pu}\cos\phi\pm X_{pu}\sin\phi$ (+ for lagging, − for leading).

1. Lagging: $0.01\times0.8+0.05\times0.6=0.008+0.030=$ **3.8 %**.
2. Leading: $0.008-0.030=$ **−2.2 %** (the secondary voltage **rises** on load, so negative regulation).
:::

**C.** <span class="tag">GATE</span> Practice. Two units in parallel, 300 kVA at $j0.04$ pu and 600 kVA at $j0.05$ pu, share 750 kVA.

:::answer
**Reference equations.** Two units in parallel have the same voltage drop. Expressed in per unit on their own ratings, the load shares are:
$$S_k=S_{load}\cdot\frac{S_{r,k}/z_k}{\sum_jS_{r,j}/z_j}$$
(Each unit takes load in proportion to rating divided by its per-unit impedance, since the impedances in ohms are inversely proportional to the effective admittance $S_r/z$.)

1. Unit A: $\dfrac{300}{0.04}=7500$. Unit B: $\dfrac{600}{0.05}=12000$. Sum $=19500$.
2. $S_A=750\times\dfrac{7500}{19500}=$ **288 kVA**.
3. $S_B=750\times\dfrac{12000}{19500}=$ **462 kVA**.
4. Check: B carries $\dfrac{462}{600}=77\%$ of its rating and A $\dfrac{288}{300}=96\%$: the unit with the **lower** per-unit impedance is loaded more heavily.
:::

**D.** <span class="tag">ISRO</span> Practice. Two 100 kVA units in open delta. Capacity?

:::answer
**Reference equation** (open-delta or V–V): capacity of two units $=\sqrt3\,S_{unit}$, because the line current equals the winding current while the voltage is the line voltage.

1. $S_{VV}=\sqrt3\times100=$ **173.2 kVA**.
2. Closed delta of three units: $3\times100=300$ kVA. Ratio $=\dfrac{173.2}{300}=$ **57.7 %**.
3. Compared with the 200 kVA installed in the two units, only $\dfrac{173.2}{200}=86.6$ % is usable (the utilisation factor), because the two voltages are $60^\circ$ out of phase, not in phase.
:::

**E.** <span class="tag">IES</span> Practice. A 20 kVA, 2000/200 V unit is connected as a 2200/2000 V step-down autotransformer (series winding 200 V, common 2000 V). Rating?

:::answer
**Reference equations:** the series winding carries the input current, so
$$S_{auto}=V_1I_1,\qquad I_1=\text{rated current of the series winding}$$
1. The two-winding rating is 20 kVA at 2000/200 V, so the 200 V winding is rated $\dfrac{20\,000}{200}=100$ A and the 2000 V winding $\dfrac{20\,000}{2000}=10$ A.
2. Connect the 200 V winding in series with the 2000 V winding: input $V_1=2200$ V, output $V_2=2000$ V across the common (2000 V) winding. So the autotransformer is 2200/2000 V.
3. The input current flows in the series (200 V) winding at its full rating: $I_1=100$ A.
4. $S_{auto}=2200\times100=220\,000$ VA $=$ **220 kVA**.
5. Check: output current $=\dfrac{220\,000}{2000}=110$ A; common winding carries $110-100=10$ A, its rated value ✓.
:::

## Interview questions

**Why is the SC test done on the HV side?**

:::answer
**Reasoning with the numbers.** For a 100 kVA, 11 kV/415 V transformer:

1. Rated current on the HV side is $\dfrac{100\,000}{\sqrt3\times11000}=5.2$ A. On the LV side it is $139$ A.
2. The short-circuit test needs full-load current, but only $5$ to $10$ % of rated voltage (the impedance voltage). On the HV side this is about 550 to 1100 V and 5.2 A: easy to measure and to supply.
3. On the LV side it would be 20 to 40 V and 139 A: the supply must deliver a large current, and the low voltage is harder to read accurately.
4. The reading gives the equivalent resistance and reactance referred to the side where it was done, so we choose the side where the test is easiest and refer values to the other side with the turns ratio squared.
:::

**What happens if frequency falls at rated voltage?**

:::answer
**Reasoning with the emf equation.** $V\approx E=4.44fN\Phi_m$, so
$$\Phi_m=\frac{V}{4.44fN}\propto\frac Vf$$
1. If $f$ falls and $V$ is held, $\Phi_m$ **rises** in proportion to $V/f$ (a 10 % fall in $f$ gives an 11 % rise in flux).
2. The core is usually working near the knee of the $B$–$H$ curve, so it **saturates**: the magnetising current rises sharply (and becomes peaky, rich in harmonics).
3. Hysteresis loss rises (as $B^{1.6}f$) and eddy loss ($\propto B^2f^2$) varies, so core loss and temperature rise.
4. Therefore transformers are rated with a limit on $V/f$ (for example 1.1 pu), and the voltage must be reduced when the frequency is reduced.
:::

**Why is the rating in kVA?**

:::answer
**Reasoning with the loss equations.**

1. The transformer's losses are the **iron loss**, set by the flux and hence by the **voltage**, $P_i\propto V^2$ (nearly), and the **copper loss**, set by the **current**, $P_{cu}=I^2R$.
2. Neither loss depends on the power factor: the same voltage and current heat the transformer for any pf.
3. So the thermal limit is a limit on $VI$ (apparent power, kVA), not $VI\cos\phi$ (kW). A transformer can carry 100 kVA at any pf, but only 80 kW at 0.8 pf. Rating in kW would hide this.
:::

**Why is iron loss measured on the LV side and copper loss on the HV side?**

:::answer
**Reasoning.**

1. **Open-circuit (iron loss) test:** it needs rated voltage and gives the core loss (almost independent of load). On the **LV** side the rated voltage is smaller (415 V against 11 kV), so it is easier and safer to supply.
2. **Short-circuit (copper loss) test:** it needs rated current. On the **HV** side that current is much smaller, and the voltage needed is only 5 to 10 % of rated.
3. Each test gives results referred to the side it was done on. They are transferred to the other side with the turns ratio, and the total losses are the same on either side.
:::
