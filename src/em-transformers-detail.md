# Transformers: textbook-style detail

This page rebuilds the transformer chapter from the beginning with every result derived and every step drawn. It adds what the shorter [Transformers](em-transformers.html) page leaves out: the multi-winding transformer, the magnetically coupled circuit and coupling coefficient, full autotransformer algebra, open-delta, Scott and parallel-operation derivations, inrush and construction facts.

## 1. The ideal transformer

{{fig:tr_ideal|An ideal transformer: one core, one common flux Φ, two windings.}}

:::derive EMF equation
1. Flux varies sinusoidally: $\phi=\Phi_m\sin\omega t$ (Wb), $\omega=2\pi f$.
2. Faraday: $e=-N\dfrac{d\phi}{dt}=-N\omega\Phi_m\cos\omega t$.
3. Peak EMF $E_m=N\omega\Phi_m=2\pi fN\Phi_m$ (V).
4. RMS $E=\dfrac{E_m}{\sqrt2}=\dfrac{2\pi}{\sqrt2}fN\Phi_m=4.44\,fN\Phi_m$.
5. Both windings link the same flux, so $\dfrac{E_1}{N_1}=\dfrac{E_2}{N_2}$ (the **volts per turn** is common) and $\dfrac{E_1}{E_2}=\dfrac{N_1}{N_2}=a$.
6. No losses: $V_1I_1=V_2I_2$, so $\dfrac{I_1}{I_2}=\dfrac1a$, i.e. ampere-turns balance: $N_1I_1=N_2I_2$.
:::

:::result Concept: what is fixed and what changes
The flux amplitude is set by the **applied voltage and frequency**: $\Phi_m=\dfrac{V_1}{4.44fN_1}$. It does not depend on the load, so the flux (and the core loss) is almost the same from no load to full load. The load only changes the ampere-turns on the secondary, and the primary current rises to cancel them.
:::

## 2. The practical transformer

{{fig:tr_phasor|Phasor diagram for a lagging load, everything referred to the primary.}}

Real windings have resistance ($R_1,R_2$), real flux leaks ($X_1,X_2$ represent leakage), and the core needs a magnetising current. The no-load current $I_0$ (2–5 % of full load) has a core-loss component $I_c$ in phase with $E_1$ and a magnetising component $I_m$ lagging $E_1$ by $90^\circ$: $I_0=\sqrt{I_c^2+I_m^2}$.

:::derive Referring to the primary
1. A secondary impedance $Z_2$ carries $I_2$ at $V_2$. We want an equivalent on the primary side that dissipates the same power and stores the same energy.
2. Voltage scales by $a$: $V_2'=aV_2$. Current scales by $1/a$: $I_2'=I_2/a$.
3. Impedance: $Z_2'=\dfrac{V_2'}{I_2'}=\dfrac{aV_2}{I_2/a}=a^2Z_2$.
4. Therefore $R_2'=a^2R_2$ and $X_2'=a^2X_2$. Check by power: $I_2'^2R_2'=\dfrac{I_2^2}{a^2}a^2R_2=I_2^2R_2$ ✓.
5. Equivalent series impedance referred to primary: $R_{eq}=R_1+a^2R_2$, $X_{eq}=X_1+a^2X_2$.
:::

## 3. Core loss and its scaling

:::derive Variation of core loss with frequency and voltage
1. Hysteresis loss: $P_h=k_hfB_m^x$ ($x$ is the Steinmetz exponent, 1.5 to 2.6, typically 1.6). Eddy-current loss: $P_e=k_ef^2B_m^2t^2$ ($t$ is the lamination thickness, so thin laminations reduce it).
2. $V\propto fB_m$ for a fixed winding, so $B_m\propto V/f$.
3. **If $V/f$ is constant** ($B_m$ constant): $P_h\propto f$, $P_e\propto f^2$, so $P_{core}=Af+Bf^2$ with $A=k_hB_m^x$ and $B=k_eB_m^2t^2$. Two losses measured at two frequencies give $A$ and $B$.
4. **If $V$ is constant and $f$ changes**: $B_m\propto1/f$, so $P_h\propto f\cdot f^{-x}=f^{1-x}$ (about $f^{-0.6}$) and $P_e\propto f^2f^{-2}=$ constant: eddy loss is independent of frequency.
5. At constant $f$: $P_h\propto V^x$, $P_e\propto V^2$.
:::

## 4. Tests and parameters

:::derive Open-circuit and short-circuit tests
1. **OC test** on the LV side (rated voltage, HV open): the current is small and the copper loss is negligible, so the wattmeter reads the core loss $P_{oc}=V_{oc}I_0\cos\phi_0$.
2. $\cos\phi_0=\dfrac{P_{oc}}{V_{oc}I_0}$, $I_c=I_0\cos\phi_0$, $I_m=I_0\sin\phi_0$, $R_c=\dfrac{V_{oc}}{I_c}$, $X_m=\dfrac{V_{oc}}{I_m}$.
3. **SC test** on the HV side (LV shorted, rated current): the applied voltage is a few percent so the flux and core loss are tiny, and $P_{sc}$ is the full-load copper loss.
4. $R_{eq}=\dfrac{P_{sc}}{I_{sc}^2}$, $Z_{eq}=\dfrac{V_{sc}}{I_{sc}}$, $X_{eq}=\sqrt{Z_{eq}^2-R_{eq}^2}$ (referred to the side where the test was done).
5. The tests are done where convenient (OC on LV: low voltage; SC on HV: low current), and the results are referred to whichever side is needed with $a^2$.
:::

**Per-unit.** $Z_{pu}=\dfrac{Z}{Z_{base}}$ with $Z_{base}=\dfrac{V_{base}^2}{S_{base}}$. At rated current $Z_{pu}=V_{sc}/V_{rated}$ and $R_{pu}=P_{cu(fl)}/S_{rated}$. A transformer has the same per-unit impedance seen from either side. Change of base: $Z_{pu,new}=Z_{pu,old}\dfrac{S_{new}}{S_{old}}\left(\dfrac{V_{old}}{V_{new}}\right)^2$.

## 5. Voltage regulation

:::derive Regulation from the series impedance
1. Regulation $=\dfrac{V_{NL}-V_{FL}}{V_{rated}}$. Refer all to the secondary with the approximate circuit; at no load $V_{NL}=E_2$.
2. Take $V_2$ as reference and load current $I$ at angle $\phi$ (lagging positive). $E_2=V_2+I(R+jX)$ with $R,X$ the equivalent series values.
3. The magnitude of $E_2$ is close to the horizontal projection: $E_2-V_2\approx IR\cos\phi+IX\sin\phi$ (the vertical component $IX\cos\phi-IR\sin\phi$ is small compared with $V_2$).
4. Per unit: $\text{VR}\approx R_{pu}\cos\phi\pm X_{pu}\sin\phi$, with $+$ for lagging and $-$ for leading load.
:::

:::derive Power factors for zero and maximum regulation
1. Maximum: $\text{VR}=R_{pu}\cos\phi+X_{pu}\sin\phi=Z_{pu}\cos(\phi-\theta)$ with $\tan\theta=X_{pu}/R_{pu}$. Maximum when $\phi=\theta$: $\cos\phi=\dfrac{R_{pu}}{Z_{pu}}$ (lagging), and $\text{VR}_{max}=Z_{pu}$.
2. Zero: $R_{pu}\cos\phi=X_{pu}\sin\phi$ with the leading sign: $\tan\phi=\dfrac{R_{pu}}{X_{pu}}$, i.e. $\cos\phi=\dfrac{X_{pu}}{Z_{pu}}$ (leading).
:::

:::answer
**Reference equations:** approximate voltage regulation $VR\approx R_{pu}\cos\phi\pm X_{pu}\sin\phi$ ($+$ lagging, $-$ leading), with $Z_{pu}=\sqrt{R_{pu}^2+X_{pu}^2}$. It is zero when $R\cos\phi=X\sin\phi$, i.e. $\tan\phi=\dfrac RX$ (leading), and maximum, $VR_{max}=Z_{pu}$, when $\tan\phi=\dfrac XR$ (lagging, $\cos\phi=\dfrac{R}{Z}$). Why: $\dfrac{d}{d\phi}(R\cos\phi+X\sin\phi)=0$ gives $\tan\phi=\dfrac XR$, and the maximum value is $\sqrt{R^2+X^2}$.

Data: $R_{pu}=0.012$, $X_{pu}=0.05$.

1. $Z_{pu}=\sqrt{0.012^2+0.05^2}=\sqrt{0.002644}=\mathbf{0.0514}$.
2. At $0.8$ lagging ($\sin\phi=0.6$): $VR=0.012(0.8)+0.05(0.6)=0.0096+0.03=\mathbf{3.96\,\%}$.
3. Zero VR (leading): $\cos\phi=\dfrac XZ=\dfrac{0.0500}{0.0514}=\mathbf{0.972}$ leading.
4. Maximum VR $=Z_{pu}=\mathbf{5.14\,\%}$ at $\cos\phi=\dfrac RZ=\dfrac{0.012}{0.0514}=\mathbf{0.233}$ lagging.
5. Check: at $\cos\phi=0.233$, $\sin\phi=0.972$: $0.012(0.233)+0.05(0.972)=0.0028+0.0486=0.0514$ ✓.
:::

## 6. Efficiency

{{fig:tr_eff|Losses and efficiency against loading factor x. The maximum efficiency is where the copper loss equals the iron loss.}}

:::derive Maximum efficiency
1. At a fraction $x$ of full-load current and power factor $\cos\phi$: $\eta=\dfrac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu}}$ ($P_{cu}$ is the full-load copper loss, $P_i$ the iron loss; the iron loss does not depend on load).
2. Write $\eta=\dfrac{xS\cos\phi}{xS\cos\phi+L}$ with $L=P_i+x^2P_{cu}$. Maximising $\eta$ is the same as minimising $\dfrac{L}{x}=\dfrac{P_i}x+xP_{cu}$.
3. $\dfrac d{dx}\left(\dfrac{P_i}x+xP_{cu}\right)=-\dfrac{P_i}{x^2}+P_{cu}=0\Rightarrow x^2P_{cu}=P_i$.
4. $x=\sqrt{\dfrac{P_i}{P_{cu}}}$ and the kVA at maximum efficiency $S_{\eta}=S\sqrt{P_i/P_{cu}}$. The power factor does not move the position of the maximum, but a lower power factor gives a lower value (curve 0.8 pf).
5. $\eta_{max}=\dfrac{xS\cos\phi}{xS\cos\phi+2P_i}$.
:::

**All-day efficiency** $=\dfrac{\text{energy out in 24 h}}{\text{energy in in 24 h}}$. Distribution transformers are on all day (iron loss for 24 h) but loaded only part of the day, so they are designed with a low $P_i$ (maximum efficiency at about half load) rather than for the best ordinary efficiency.

:::answer
**Reference equations:** maximum efficiency when variable (copper) loss equals constant (iron) loss: $x^2P_{cu}=P_i$, so the load fraction is $x=\sqrt{\dfrac{P_i}{P_{cu}}}$ ($P_{cu}$ = full-load copper loss, $P_i$ = iron loss). Then $\eta_{max}=\dfrac{xS\cos\phi}{xS\cos\phi+2P_i}$, because at that point total loss $=2P_i$.

Data: 100 kVA, $P_i=1$ kW, $P_{cu}=1.5$ kW (full load), unity pf.

1. $x=\sqrt{\dfrac1{1.5}}=\mathbf{0.816}$, i.e. $0.816\times100=\mathbf{81.6}$ kVA.
2. Output at unity pf $=81.65$ kW; losses $=P_i+x^2P_{cu}=1+0.667\times1.5=2$ kW.
3. $\eta_{max}=\dfrac{81.65}{81.65+2}=\mathbf{97.6\,\%}$.
4. Check: at full load, $\eta=\dfrac{100}{100+1+1.5}=97.56\%$, slightly lower ✓.
:::

## 7. Autotransformer

{{fig:tr_auto|Step-down autotransformer: part of the winding is common to input and output.}}

:::derive Currents, ratings and saving
1. One winding with $N_H$ turns, tapped at $N_L$ turns. Volts per turn is common: $\dfrac{V_H}{V_L}=\dfrac{N_H}{N_L}=a>1$.
2. Ampere-turn balance (magnetising current neglected): the series part ($N_H-N_L$ turns) carries $I_H$, the common part ($N_L$ turns) carries $I_L-I_H$. $(N_H-N_L)I_H=N_L(I_L-I_H)$ gives $N_HI_H=N_LI_L$, so $I_L=aI_H$.
3. Input = output power: $S_{auto}=V_HI_H=V_LI_L$.
4. The same core and copper as a two-winding transformer: its winding rating is $S_{2w}=(V_H-V_L)I_H$ (the series winding). So $S_{auto}=\dfrac{V_HI_H}{(V_H-V_L)I_H}S_{2w}=\dfrac{a}{a-1}S_{2w}$ (series additive connection).
5. **Conductive** (direct) power $=V_LI_H=\dfrac{S_{auto}}a$; **inductive** (transformed) power $=S_{auto}\left(1-\dfrac1a\right)$.
6. Copper needed is proportional to ampere-turns of both parts: the ratio of copper in the autotransformer to that of two windings is $\dfrac{a-1}a=1-\dfrac1a$. So the saving $=\dfrac1a$ of the two-winding copper.
7. Per-unit impedance, losses and regulation as an autotransformer are $\left(1-\dfrac1a\right)$ times those of the two-winding transformer, so the **fault current is larger** by $\dfrac a{a-1}$ and the efficiency is better.
:::

:::answer
**Reference equations:** autotransformer ratio $a=\dfrac{V_{high}}{V_{low}}$; apparent power transferred $S_{auto}=\dfrac{a}{a-1}S_{tw}$, where $S_{tw}$ is the rating of the two-winding unit; conductively transferred part $S_{cond}=S_{auto}-S_{tw}=\dfrac{S_{auto}}a$; inductively (transformer-action) transferred part $=S_{tw}$. Why: the series winding carries the rated current at $\dfrac{V_h-V_l}{}$ volts, $S_{tw}=(V_h-V_l)I_h$, while $S_{auto}=V_hI_h$, so $\dfrac{S_{auto}}{S_{tw}}=\dfrac{V_h}{V_h-V_l}=\dfrac a{a-1}$.

Data: 10 kVA, 220/110 V two-winding unit connected as a 330/220 V step-down auto.

1. $a=\dfrac{330}{220}=\mathbf{1.5}$ (series winding $=110$ V, common winding $=220$ V).
2. $S_{auto}=\dfrac{1.5}{0.5}\times10=\mathbf{30}$ kVA.
3. Inductive $=10$ kVA; conductive $=30-10=\mathbf{20}$ kVA.
4. Check: $S_{cond}=\dfrac{S_{auto}}{a}=\dfrac{30}{1.5}=20$ ✓. The saving is greatest when $a$ is near 1 and falls as $a$ grows (conductive fraction $1/a$), so large ratios gain little.
:::

## 8. Multi-winding transformer and the coupled circuit

:::derive Three-winding transformer
1. Common flux: $\dfrac{V_1}{N_1}=\dfrac{V_2}{N_2}=\dfrac{V_3}{N_3}$.
2. Ampere-turn balance (phasors, magnetising neglected): $N_1I_1=N_2I_2+N_3I_3$, so $I_1=\dfrac{N_2}{N_1}I_2+\dfrac{N_3}{N_1}I_3$. Complex power adds: $S_1=S_2+S_3$.
3. Equivalent circuit: a star of three impedances $Z_p,Z_s,Z_t$ (all referred to one side, with the shunt branch at the primary terminals).
4. Short-circuit tests with the third winding open: $Z_{ps}=Z_p+Z_s$, $Z_{pt}=Z_p+Z_t$, $Z_{st}=Z_s+Z_t$.
5. Solving: $Z_p=\tfrac12(Z_{ps}+Z_{pt}-Z_{st})$, $Z_s=\tfrac12(Z_{ps}+Z_{st}-Z_{pt})$, $Z_t=\tfrac12(Z_{pt}+Z_{st}-Z_{ps})$. One of them (usually $Z_s$ or $Z_t$) can come out slightly negative: this is normal for a mathematical star point.
:::

:::derive Coupled-circuit model and coupling coefficient
1. Two coils with self inductances $L_1,L_2$ and mutual inductance $M$: $v_1=L_1\dfrac{di_1}{dt}+M\dfrac{di_2}{dt}$, $v_2=M\dfrac{di_1}{dt}+L_2\dfrac{di_2}{dt}$.
2. Referred to the primary with $a=N_1/N_2$: $L_2'=a^2L_2$, $M'=aM$. The T equivalent has series arms $(L_1-aM)$ on the primary and $(a^2L_2-aM)$ on the secondary and a shunt arm $aM$ (it models the transformer with no ideal transformer between the two sides).
3. Coupling coefficient: $k=\dfrac{M}{\sqrt{L_1L_2}}=\sqrt{k_1k_2}$, with $k_1=\dfrac{aM}{L_1}$ and $k_2=\dfrac M{aL_2}$ ($0\le k\le1$). $k=1$ means no leakage flux, $L_1:L_2=N_1^2:N_2^2$.
4. Leakage inductances: $L_{l1}=L_1(1-k_1)$, $L_{l2}'=a^2L_2(1-k_2)$.
:::

## 9. Three-phase transformers

{{fig:tr_clock|Vector groups on the clock: the HV line voltage is at 12; the LV hand shows the displacement.}}

**Phase shift between line voltages** depends on the connection: Yy0, Dd0 (0°), Yy6, Dd6 (180°), Yd1, Dy1 (LV lags 30°), Yd11, Dy11 (LV leads 30°). In Yd the LV phase voltage equals the LV line voltage; in Dy the HV phase voltage equals HV line voltage.

| Connection | Line ratio | Phase ratio | Line-current ratio |
|---|---|---|---|
| Yy, Dd | $a_t:1$ | $a_t:1$ | $1:a_t$ |
| Yd | $\dfrac{a_t}{\sqrt3}:1$ | $a_t:1$ | $1:\dfrac{a_t}{\sqrt3}$ |
| Dy | $\sqrt3a_t:1$ | $a_t:1$ | $1:\sqrt3a_t$ |

where $a_t=N_{HV}/N_{LV}$ is the turns ratio per phase. Star is preferred on the HV side (insulation and neutral earthing); delta on the LV side except in distribution, where the neutral is needed for mixed (1-φ and 3-φ) loads.

{{fig:tr_third|A sinusoidal flux needs a peaky magnetising current, which contains a third harmonic.}}

:::why Why third harmonics matter in the connection
Saturation makes the magnetising current non-sinusoidal for a sinusoidal flux. Its third-harmonic part is in phase in all three phases (zero-sequence), so it can only flow if there is a path: a delta winding (it circulates inside) or a grounded star neutral. If there is none (isolated Yy), the flux becomes flat-topped and the phase EMF is **peaky** with a third-harmonic voltage; the neutral oscillates at three times the line frequency and induces interference in nearby telephone lines. The third harmonic appears in the phase voltage but not in the line voltage, because $v_{ab}=v_a-v_b$ and the third-harmonic parts are equal and cancel. A **tertiary delta** (a stabilising winding) fixes this for Yy.
:::

:::derive Open-delta (V–V) connection
1. Remove one transformer from a delta bank. The two remaining transformers each have rated phase current $I_{ph}$ and rated voltage $V$ (the line voltage).
2. In the open delta, line current = phase current $=I_{ph}$ and line voltage $V$, so $S_{open}=\sqrt3VI_{ph}$.
3. The closed delta supplies $3VI_{ph}$, so $\dfrac{S_{open}}{S_{closed}}=\dfrac1{\sqrt3}=57.7\,\%$.
4. Two units rated $2VI_{ph}$ together deliver only $\sqrt3VI_{ph}$: utilisation $\dfrac{\sqrt3}2=86.6\,\%$.
5. If a Dd bank carrying its full load $S$ (each unit $S/3$) loses one unit, each remaining unit carries $S/\sqrt3$ (the line current equals the winding current), which is $\dfrac{S/\sqrt3}{S/3}=\sqrt3=1.732$ times its rating: a **73.2 % overload**.
6. Load $S_L$ at angle $\phi$ splits unequally: the two units supply $\dfrac{S_L}{\sqrt3}$ each at angles $(\phi-30^\circ)$ and $(\phi+30^\circ)$.
:::

{{fig:tr_scott|Scott connection: the teaser and main voltages are equal in magnitude and 90° apart.}}

:::derive Scott connection (3-phase to 2-phase)
1. The main transformer is connected across two lines $B$–$C$ with its primary centre-tapped at $D$. The teaser is connected from $D$ to the third line $A$.
2. For a balanced system, $V_{BC}=V_L$ and $V_{AD}$ is the altitude of the equilateral triangle of line voltages: $V_{AD}=\dfrac{\sqrt3}2V_L=0.866V_L$, and it is perpendicular to $V_{BC}$.
3. To get equal secondary voltages the teaser primary uses $\dfrac{\sqrt3}2$ of the main's primary turns. If both secondaries have $T_s$ turns: $a_t=\dfrac{\sqrt3}2\dfrac{T_p}{T_s}$ (teaser), $a_m=\dfrac{T_p}{T_s}$ (main).
4. The neutral point $N$ on the teaser divides it so that $AN:ND=2:1$.
5. The primary line currents follow from the winding currents: $I_A=\dfrac{I_{2t}}{a_t}$ (the teaser current), and the main-winding current $I_{BC}=\dfrac{I_{2m}}{a_m}$ splits at the centre tap: $I_B=I_{BC}-\dfrac{I_A}2$, $I_C=-\left(I_{BC}+\dfrac{I_A}2\right)$ (phasors). With equal two-phase loads these three currents are balanced and equal in magnitude.
:::

## 10. Parallel operation

{{fig:tr_par|Two transformers in parallel feeding one load.}}

**Necessary:** same polarity, same voltage ratio (a mismatch causes a circulating current), same phase sequence and zero relative phase displacement (same vector group). **Desirable:** same $X/R$ (so that the currents are in phase) and the same per-unit impedance on own rating (so that they share in proportion to rating).

:::derive Load sharing
1. Both transformers feed the same terminal voltage, so the voltage drop is equal: $I_AZ_A=I_BZ_B$ (ohms on the same side).
2. $I_A+I_B=I_L$ gives $I_A=I_L\dfrac{Z_B}{Z_A+Z_B}$ and $I_B=I_L\dfrac{Z_A}{Z_A+Z_B}$.
3. For loading in terms of the ratings: with $Z_{pu}$ on own rating the load fraction is inversely proportional to $Z_{pu}$ (for equal voltage ratio): $\dfrac{S_A/S_{A,rated}}{S_B/S_{B,rated}}=\dfrac{Z_{pu,B}}{Z_{pu,A}}$.
4. The unit with the smaller $Z_{pu}$ reaches its rating first. So the maximum load without overloading any unit is $S_{max}=S_A+S_B\dfrac{Z_{pu,A}}{Z_{pu,B}}$ (with $Z_{pu,A}<Z_{pu,B}$).
:::

:::answer
**Reference equations** (parallel operation, same voltage ratio): the load divides in inverse proportion to the per-unit impedances on a common base, $S_A:S_B=\dfrac1{Z_A}:\dfrac1{Z_B}$, i.e. $S_A=S\dfrac{Z_B}{Z_A+Z_B}$. Convert percentage impedances to a common base: $Z_{new}=Z_{old}\dfrac{S_{base,new}}{S_{base,old}}$. Why: the two secondaries are connected in parallel, so they carry the same voltage drop $S\,Z$ (in pu on a common base), hence the current shares are inversely proportional to the impedances.

Data: A 500 kVA, 4 %; B 250 kVA, 5 %; total load 600 kVA.

1. On a 500 kVA base: $Z_A=4\,\%$, $Z_B=5\times\dfrac{500}{250}=10\,\%$.
2. $S_A=600\times\dfrac{10}{4+10}=\mathbf{428.6}$ kVA, i.e. $\dfrac{428.6}{500}=85.7\,\%$ loaded.
3. $S_B=600\times\dfrac{4}{14}=\mathbf{171.4}$ kVA, i.e. $\dfrac{171.4}{250}=68.6\,\%$ loaded.
4. Maximum load without overload: the lower-impedance unit A reaches full load first. When A carries 500 kVA, B carries $500\times\dfrac{4}{10}=200$ kVA, so the total is $500+200=\mathbf{700}$ kVA (not 750, the sum of the ratings).
5. Check: the products $S_AZ_A=428.6\times4=1714$ and $S_BZ_B=171.4\times10=1714$ are equal ✓ (same drop).
:::

## 11. Magnetising inrush

{{fig:tr_inrush|Switching on at a voltage zero: the flux must offset by up to 2Φm.}}

:::derive Inrush
1. Switch on at angle $\alpha$ on the voltage wave: $v=V_m\sin(\omega t+\alpha)$. The flux satisfies $N\dfrac{d\phi}{dt}=v$.
2. Integrate: $\phi=-\Phi_m\cos(\omega t+\alpha)+C$, with $\Phi_m=\dfrac{V_m}{N\omega}$.
3. Initial flux $\phi_0$ (residual flux): $C=\phi_0+\Phi_m\cos\alpha$.
4. Worst case $\alpha=0$ and residual flux of the same sign: $\phi_{max}=2\Phi_m+\phi_0$ (half a cycle later). The normal peak is $\Phi_m$ (just below the saturation knee), so the core saturates and the current is limited only by the winding resistance: peaks of 5–10 times rated current, decaying over many cycles.
5. For $\alpha=90^\circ$ (switching at the voltage peak) $C=\phi_0$: no offset, no inrush (if no residual flux). The inrush current is rich in the **second** harmonic, which relays use to restrain differential protection.
:::

## 12. Construction facts

| Item | Fact |
|---|---|
| Stacking factor | $\dfrac{\text{net core area}}{\text{gross area}}<1$ because of the insulation between laminations: $E=4.44f\Phi_mN=4.44fB_m(S_kA)N$ |
| Core stepping | circular-like cross-section: higher space factor, shorter mean turn, lower $I^2R$ |
| Yoke | about 20 % more area than the limb to lower the flux density and the leakage |
| Magnetostriction | the laminations lengthen and contract as the flux reverses: the hum at twice the supply frequency |
| Cross-over coils | HV windings of small transformers (current below about 20 A) |
| Disc coils | good cooling by oil contact at every turn |
| Spiral coils | LV, high current |
| Conservator | tank above the main tank (tilted 3–5° towards the Buchholz relay) taking the oil expansion and contraction |

## Practice

**1.** A 3-phase bank of three 10 kVA single-phase units is delta–delta. One unit fails and the bank runs open-delta. Capacity?

:::answer
**Reference equations** (open-delta, V–V connection: each remaining unit carries the line current, but the load voltage and current are at $30^\circ$ out of phase with the units' voltages):
$$S_{V}=\sqrt3\,S_{unit},\qquad\frac{S_V}{S_{\Delta}}=\frac{\sqrt3S}{3S}=0.577$$
1. $S_V=\sqrt3\times10=$ **17.3 kVA**.
2. Original capacity $=3\times10=30$ kVA, so the ratio is $\dfrac{17.32}{30}=$ **57.7 %**. (The units' output is $2\times10=20$ kVA, which is 86.6 % utilised.)
:::

**2.** The OC test gives $P_{oc}=300$ W at 230 V and 1.5 A. Find $R_c$ and $X_m$.

:::answer
**Reference equations** (open-circuit test, all on the HV or LV side where it was measured):
$$\cos\phi_0=\frac{P_{oc}}{V_0I_0},\quad I_c=I_0\cos\phi_0,\quad I_m=I_0\sin\phi_0,\quad R_c=\frac{V_0}{I_c},\quad X_m=\frac{V_0}{I_m}$$
1. $V_0I_0=230\times1.5=345$ VA, $\cos\phi_0=\dfrac{300}{345}=0.870$, $\sin\phi_0=0.494$.
2. $I_c=1.5\times0.870=1.304$ A; $I_m=1.5\times0.494=0.741$ A.
3. $R_c=\dfrac{230}{1.304}=$ **176 Ω** (also $\dfrac{V_0^2}{P_{oc}}=\dfrac{52\,900}{300}=176$ Ω ✓).
4. $X_m=\dfrac{230}{0.741}=$ **310 Ω**.
:::

**3.** A transformer has $P_i=2$ kW and $P_{cu}(fl)=3$ kW. At what fraction of full load is efficiency highest?

:::answer
**Reference equation** (maximum efficiency occurs when the variable loss equals the fixed loss, $x^2P_{cu}=P_i$):
$$x=\sqrt{\frac{P_i}{P_{cu,fl}}}$$
1. $x=\sqrt{\dfrac23}=$ **0.816**, i.e. at 81.6 % of full load.
2. At that load the copper loss $=0.667\times3=2$ kW $=P_i$ ✓.
:::

**4.** An auto with $V_H=400$ V, $V_L=300$ V, $S=20$ kVA (auto rating). Conductive and inductive kVA?

:::answer
**Reference equations** (autotransformer with ratio $a=\dfrac{V_H}{V_L}>1$): of the rating $S_{auto}$, the part transferred by conduction is $\dfrac{S_{auto}}a$ and by transformer action (induction) $S_{auto}\left(1-\dfrac1a\right)$.

1. $a=\dfrac{400}{300}=\dfrac43$, so $\dfrac1a=0.75$.
2. Conductive: $20\times0.75=$ **15 kVA**.
3. Inductive: $20\times(1-0.75)=$ **5 kVA** (the size of the two-winding transformer needed).
4. Check: $15+5=20$ kVA ✓.
:::

## Key points

- $E=4.44fN\Phi_m$; flux fixed by $V/f$; $B_m\propto V/f$.
- Core loss: constant $V/f$: $Af+Bf^2$; constant $V$: $P_h\propto f^{1-x}$, $P_e$ constant.
- VR $\approx R_{pu}\cos\phi\pm X_{pu}\sin\phi$; maximum at $\cos\phi=R/Z$ lagging; zero at $\cos\phi=X/Z$ leading.
- Maximum efficiency at $x=\sqrt{P_i/P_{cu}}$.
- Auto: $S=\frac a{a-1}S_{2w}$; conductive $S/a$; fault current up.
- Open delta 57.7 %; the remaining units are overloaded by 73.2 % if the full bank load stays.
- Scott: teaser $0.866$ of the main turns.
- Parallel: lowest $Z_{pu}$ unit saturates first; $S_{max}=S_A+S_BZ_A/Z_B$.
