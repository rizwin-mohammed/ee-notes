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
$x=\sqrt{1/1.5625}=0.8$, 80 kVA. $\eta=80/(80+2)=97.56\%$.
:::

**2.** $\epsilon_r=1\%$, $\epsilon_x=5\%$. Regulation at 0.8 lag and maximum regulation?

:::answer
$0.8+3=3.8\%$. Maximum $=\sqrt{26}=5.1\%$ at pf $0.196$ lag.
:::

**3.** A 10 kVA, 200/100 V transformer is connected as a 300/200 V autotransformer. Rating?

:::answer
$k=2/3$, rating $=10/(1/3)=30$ kVA.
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
$\mathcal R=1.66\times10^4$ A/Wb. $L_1=15.08$ H, $L_2=60.3$ H, $M=30.16$ H (linear core assumed).
:::

<span class="tag">IES 2012</span> Full-load regulation is 6% at 0.8 lagging and 6.6% at 0.6 lagging. Full-load copper loss equals iron loss. Find the pf of maximum regulation and the full-load efficiency at unity pf.

:::answer
$0.8r+0.6x=6$, $0.6r+0.8x=6.6$ give $r=3\%$, $x=6\%$. Maximum at $\cos\phi=r/z=0.447$ lag. $\eta=1/(1+0.03+0.03)=94.3\%$.
:::

<span class="tag">IES 2014</span> A 50 kVA transformer has maximum efficiency 97.4% at 90% load, unity pf. Find the efficiency at full load, 0.8 pf.

:::answer
Losses at 45 kW: $45(1/0.974-1)=1.201$ kW, so $P_i=0.601$ kW and $P_{cu,fl}=0.601/0.81=0.742$ kW. $\eta=40/41.34=96.75\%$.
:::

<span class="tag">IES 2016</span> 25 kVA, 2300/230 V: core loss 250 W, copper loss 300 W at half load. Find efficiency at full load, 0.866 lagging.

:::answer
$P_{cu,fl}=1200$ W. $\eta=21650/(21650+1450)=93.72\%$.
:::

<span class="tag">IES 2013</span> Three 11 kVA, 220/440 V units form a Y–Δ step-up bank. Primary winding: 39.5 mΩ, $R_c=240$ Ω. Secondary winding: 133.5 mΩ. Find bank rating and efficiency at full load, 0.8 lagging.

:::answer
33 kVA. Per unit: $I_1=50$ A, $I_2=25$ A, copper $=98.8+83.4=182$ W, core $=220^2/240=202$ W. $\eta=8800/9184=95.8\%$.
:::

## More worked numericals

**A.** <span class="tag">PSC / KSEB</span> Practice. 100 kVA, $P_i=1$ kW, $P_{cu}=1.5$ kW. Efficiency at full load 0.8 pf and load for maximum efficiency.

:::answer
$80/82.5=96.97\%$; $x=\sqrt{1/1.5}=0.816$, that is 81.6 kVA.
:::

**B.** <span class="tag">GATE</span> Practice (NAT). $R_{pu}=0.01$, $X_{pu}=0.05$. Full-load regulation at 0.8 lag and 0.8 lead.

:::answer
$0.008+0.030=3.8\%$; $0.008-0.030=-2.2\%$.
:::

**C.** <span class="tag">GATE</span> Practice. Two units in parallel, 300 kVA at $j0.04$ pu and 600 kVA at $j0.05$ pu, share 750 kVA.

:::answer
Admittance ratings $300/0.04=7500$, $600/0.05=12000$. Shares 288 kVA and 462 kVA.
:::

**D.** <span class="tag">ISRO</span> Practice. Two 100 kVA units in open delta. Capacity?

:::answer
$\sqrt3\times100=173.2$ kVA, 57.7% of the 300 kVA closed delta.
:::

**E.** <span class="tag">IES</span> Practice. A 20 kVA, 2000/200 V unit is connected as a 2200/200 V step-down autotransformer (series winding 200 V, common 2000 V). Rating?

:::answer
Series winding current $=100$ A, so input is $2200\times100=220$ kVA.
:::

## Interview questions

**Why is the SC test done on the HV side?**

:::answer
Rated current there is small and the required voltage (5–10% of rated) is convenient to measure.
:::

**What happens if frequency falls at rated voltage?**

:::answer
Flux rises, the core may saturate, magnetising current and core loss rise. V/f must be limited.
:::

**Why is the rating in kVA?**

:::answer
Iron loss depends on voltage and copper loss on current, neither on power factor.
:::

**Why is iron loss measured on the LV side and copper loss on the HV side?**

:::answer
Rated voltage is easier on LV; rated current is smaller on HV.
:::
