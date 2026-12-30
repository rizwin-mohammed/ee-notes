# Transformers

One chapter, in the order a course follows: ideal transformer, practical transformer and equivalent circuit, core loss, tests, regulation, efficiency, autotransformer, multi-winding and coupled circuits, three-phase connections, parallel operation, inrush, scaling and construction, then key points and worked questions.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $E_1,E_2$; $N_1,N_2$ | induced EMFs, turns; **$a=\dfrac{V_s}{V_p}=\dfrac{N_s}{N_p}$** (secondary over primary; subscripts 1 = primary, 2 = secondary) |
| $R_{01},X_{01}$; $Z_{pu}$ | total series impedance referred to side 1; per unit |
| $R_c,X_m$ | core-loss resistance, magnetising reactance |
| $P_i,P_{cu}$ | iron loss, full-load copper loss |
| $x$ | load as a fraction of rated |

Quantities are per phase and RMS. Subscript 2′ means referred to the primary.

## 1. The ideal transformer

Two coils share one alternating flux. The flux is fixed by the applied voltage and frequency, not by the load. Load current in the secondary is matched by an equal and opposite ampere-turn drawn by the primary, so the flux hardly changes.

{{fig:tr_ideal|An ideal transformer: one core, one common flux Φ, two windings.}}

:::derive EMF equation
1. Flux varies sinusoidally: $\phi=\Phi_m\sin\omega t$ (Wb), $\omega=2\pi f$.
2. Faraday: $e=-N\dfrac{d\phi}{dt}=-N\omega\Phi_m\cos\omega t$.
3. Peak EMF $E_m=N\omega\Phi_m=2\pi fN\Phi_m$ (V).
4. RMS $E=\dfrac{E_m}{\sqrt2}=\dfrac{2\pi}{\sqrt2}fN\Phi_m=4.44\,fN\Phi_m$.
5. Both windings link the same flux, so $\dfrac{E_1}{N_1}=\dfrac{E_2}{N_2}$ (the **volts per turn** is common) and $\dfrac{E_2}{E_1}=\dfrac{N_2}{N_1}=a$, so $E_2=aE_1$.
6. No losses: $V_1I_1=V_2I_2$, so $\dfrac{I_2}{I_1}=\dfrac{V_1}{V_2}=\dfrac1a$, i.e. ampere-turns balance: $N_1I_1=N_2I_2$ and $I_2=I_1/a$.
:::

:::result
$$E=4.44\,f\,N\,\phi_m\qquad\Rightarrow\qquad B_m\propto V/f$$
:::

:::result Concept: what is fixed and what changes

- The flux amplitude is set by the **applied voltage and frequency**: $\Phi_m=\dfrac{V_1}{4.44fN_1}$.
- It does not depend on the load, so the flux (and the core loss) is almost the same from no load to full load.
- The load only changes the ampere-turns on the secondary, and the primary current rises to cancel them.
:::

## 2. The practical transformer and its equivalent circuit

{{fig:tr_phasor|Phasor diagram for a lagging load, everything referred to the primary.}}

Real windings have resistance ($R_1,R_2$), real flux leaks ($X_1,X_2$ represent leakage), and the core needs a magnetising current. The no-load current $I_0$ (2–5 % of full load) has a core-loss component $I_c$ in phase with $E_1$ and a magnetising component $I_m$ lagging $E_1$ by $90^\circ$: $I_0=\sqrt{I_c^2+I_m^2}$.

{{fig:xfmr|Rc represents core loss, Xm the magnetising current.}}

No-load current is small (2–5%), lags by a large angle and is distorted: a sine voltage needs a sine flux, and the B–H loop then needs a peaked current with third harmonic.

{{fig:tr_noload|No-load phasor diagram: the flux is the reference, the current I0 is the sum of a core-loss part and a magnetising part.}}

:::derive No-load phasor diagram and the shunt branch
1. Take the flux $\Phi$ as the reference phasor (it is set by the applied voltage and frequency, $\Phi_m=V_1/4.44fN_1$).
2. Faraday gives $e_1=-N_1\,d\phi/dt$. For $\phi=\Phi_m\sin\omega t$ the EMF is $-N_1\omega\Phi_m\cos\omega t$, so $E_1$ lags $\Phi$ by $90^\circ$ (it is $\Phi$ turned back by a quarter cycle).
3. With negligible primary drop, $V_1\approx-E_1$: $V_1$ leads $\Phi$ by $90^\circ$.
4. Magnetising current $I_m$ creates the flux, so it is in phase with $\Phi$ (in a linear core). Its size: $I_m=\dfrac{\mathcal R\Phi_m}{\sqrt2\,N_1}$ (rms) with $\mathcal R$ the core reluctance.
5. The core loses power (hysteresis and eddy current) $P_0$. A current must supply it, and a power component is in phase with the voltage: $I_c=\dfrac{P_0}{V_1}$.
6. The two parts are $90^\circ$ apart, so $I_0=\sqrt{I_c^2+I_m^2}$, and $\cos\phi_0=\dfrac{I_c}{I_0}=\dfrac{P_0}{V_1I_0}$.
7. Shunt branch: $R_c=\dfrac{V_1}{I_c}$ (carries $I_c$) and $X_m=\dfrac{V_1}{I_m}$ (carries $I_m$), in parallel across $V_1$.
:::

:::answer

**Reference equations:**

- $\cos\phi_0=\dfrac{P_0}{V_1I_0}$, $I_c=I_0\cos\phi_0$ (A, in phase with $V_1$), $I_m=I_0\sin\phi_0$ (A, in phase with $\Phi$).
- $R_c=V_1/I_c$ and $X_m=V_1/I_m$ (ohm, both on the side supplied). **Why:** the two currents flow in parallel branches that see the same voltage.

Data: 230 V supply, $I_0=0.8$ A, $P_0=60$ W.

1. $\cos\phi_0=\dfrac{60}{230\times0.8}=\dfrac{60}{184}=\mathbf{0.326}$ and $\sin\phi_0=\sqrt{1-0.326^2}=0.945$.
2. $I_c=0.8\times0.326=\mathbf{0.261\,A}$, $I_m=0.8\times0.945=\mathbf{0.756\,A}$.
3. $R_c=\dfrac{230}{0.261}=\mathbf{881\,\Omega}$, $X_m=\dfrac{230}{0.756}=\mathbf{304\,\Omega}$.
4. Check: $V_1I_c=230\times0.261=60$ W ✓.
:::


:::derive Referring impedances from one side to the other
1. A secondary impedance $Z_2$ carries $I_2$ at $V_2$. We want an equivalent on the primary side that dissipates the same power and stores the same energy.
2. With $a=V_2/V_1$, a secondary voltage is seen on the primary side divided by $a$: $V_2'=V_2/a$. A secondary current is seen multiplied by $a$ ($I_1=aI_2$ for an ideal transformer): $I_2'=aI_2$.
3. Impedance referred to the primary: $Z_2'=\dfrac{V_2'}{I_2'}=\dfrac{V_2/a}{aI_2}=\dfrac{Z_2}{a^2}$.
4. Therefore $R_2'=\dfrac{R_2}{a^2}$ and $X_2'=\dfrac{X_2}{a^2}$. Check by power: $I_2'^2R_2'=a^2I_2^2\dfrac{R_2}{a^2}=I_2^2R_2$ ✓.
5. Equivalent series impedance referred to the **primary**: $R_{01}=R_1+\dfrac{R_2}{a^2}$, $X_{01}=X_1+\dfrac{X_2}{a^2}$.
6. The same steps the other way (primary quantities seen from the secondary: $V_1'=aV_1$, $I_1'=I_1/a$) give $Z_1'=a^2Z_1$. Referred to the **secondary**: $R_{02}=R_2+a^2R_1$, $X_{02}=X_2+a^2X_1$.
7. Rule to remember: going **to the primary side divide by $a^2$; going to the secondary side multiply by $a^2$**. Voltages move by $a$ (to the secondary: multiply; to the primary: divide) and currents the opposite way.
:::

### Exact, approximate and series-only circuits

| Circuit | What is kept | Use |
|---|---|---|
| exact T | $R_1,X_1$, shunt branch, $R_2',X_2'$ | accurate study |
| approximate | shunt branch moved to the supply terminals | numericals; small error since $I_0$ is a few percent |
| series only | $R_{01}+jX_{01}$ | regulation and fault current |

Phasor order for lagging load: $V_2'$ reference; $I_2'$ lags by $\phi_2$; $E_1=V_2'+I_2'Z_2'$; flux lags $E_1$ by $90^\circ$ with the induced-EMF sign taken as a drop; $I_0$ leads the flux slightly; $I_1=I_0+I_2'$; $V_1=E_1+I_1Z_1$.

## 3. Core loss and its scaling

:::derive Variation of core loss with frequency and voltage
1. Hysteresis loss: $P_h=k_hfB_m^x$ ($x$ is the Steinmetz exponent, 1.5 to 2.6, typically 1.6). Eddy-current loss: $P_e=k_ef^2B_m^2t^2$ ($t$ is the lamination thickness, so thin laminations reduce it).
2. $V\propto fB_m$ for a fixed winding, so $B_m\propto V/f$.
3. **If $V/f$ is constant** ($B_m$ constant): $P_h\propto f$, $P_e\propto f^2$, so $P_{core}=Af+Bf^2$ with $A=k_hB_m^x$ and $B=k_eB_m^2t^2$. Two losses measured at two frequencies give $A$ and $B$.
4. **If $V$ is constant and $f$ changes**: $B_m\propto1/f$, so $P_h\propto f\cdot f^{-x}=f^{1-x}$ (about $f^{-0.6}$) and $P_e\propto f^2f^{-2}=$ constant: eddy loss is independent of frequency.
5. At constant $f$: $P_h\propto V^x$, $P_e\propto V^2$.
:::

| Condition | $B_m$ | $P_h$ | $P_e$ |
|---|---|---|---|
| $V/f$ constant | constant | $\propto f$ | $\propto f^2$ |
| $V$ constant, $f$ varies | $\propto1/f$ | $\propto f^{1-x}$ (falls as $f$ rises) | constant |

## 4. Tests and parameters

| Test | Side supplied | Condition | Gives |
|---|---|---|---|
| Open circuit | LV, rated voltage | other side open | core loss, $R_c$, $X_m$ |
| Short circuit | HV, rated current | other side shorted | copper loss, $R_{eq}$, $X_{eq}$ |
| Sumpner (back to back) | two identical units | full-load losses, little power | temperature rise |

{{fig:tr_tests|Test connections: open-circuit on the LV side measures the shunt branch, short-circuit on the HV side measures the series branch.}}

:::derive Open-circuit and short-circuit tests
1. **OC test** on the LV side (rated voltage, HV open): the current is small and the copper loss is negligible, so the wattmeter reads the core loss $P_{oc}=V_{oc}I_0\cos\phi_0$.
2. $\cos\phi_0=\dfrac{P_{oc}}{V_{oc}I_0}$, $I_c=I_0\cos\phi_0$, $I_m=I_0\sin\phi_0$, $R_c=\dfrac{V_{oc}}{I_c}$, $X_m=\dfrac{V_{oc}}{I_m}$.
3. **SC test** on the HV side (LV shorted, rated current): the applied voltage is a few percent so the flux and core loss are tiny, and $P_{sc}$ is the full-load copper loss.
4. $R_{eq}=\dfrac{P_{sc}}{I_{sc}^2}$, $Z_{eq}=\dfrac{V_{sc}}{I_{sc}}$, $X_{eq}=\sqrt{Z_{eq}^2-R_{eq}^2}$ (referred to the side where the test was done; $R_{eq}=R_{01}$ if the supply was on the primary, $R_{02}$ if on the secondary).
5. The tests are done where convenient (OC on LV: low voltage; SC on HV: low current), and the results are referred to whichever side is needed: multiply by $a^2$ to go from primary to secondary, divide by $a^2$ to go from secondary to primary.
6. Equivalent forms: $R_c=\dfrac{V_{oc}^2}{P_{oc}}$ and $I_m=\sqrt{I_0^2-(V_{oc}/R_c)^2}$. Short-circuit: $R_{eq}=P_{sc}/I_{sc}^2$.
:::

**Per-unit.** $Z_{pu}=\dfrac{Z}{Z_{base}}$ with $Z_{base}=\dfrac{V_{base}^2}{S_{base}}$. At rated current $Z_{pu}=V_{sc}/V_{rated}$ and $R_{pu}=P_{cu(fl)}/S_{rated}$. A transformer has the same per-unit impedance seen from either side. Change of base: $Z_{pu,new}=Z_{pu,old}\dfrac{S_{new}}{S_{old}}\left(\dfrac{V_{old}}{V_{new}}\right)^2$.

Sumpner (back-to-back) test: two identical units, primaries in parallel on rated voltage (draws $2P_i$), secondaries in opposition with a low voltage circulating full current (supplies $2P_{cu}$). Full-load heating with only the losses supplied.

{{fig:tr_sumpner|Sumpner test: two identical transformers, primaries in parallel and secondaries in series opposition.}}

:::derive Sumpner (back-to-back) test
1. Why: the OC and SC tests give the parameters, but not the temperature rise, because the iron and copper loss never occur together. We want both at once without loading the transformer.
2. Connect the primaries of two identical units in parallel across the rated voltage. Each core sees rated flux, so the supply wattmeter $W_1$ reads the two core losses: $W_1=2P_i$.
3. Connect the secondaries in series so that their EMFs oppose. The net voltage across the open loop is zero, so no current flows from the secondaries (the primaries take only no-load current).
4. Now inject a small voltage $V_s$ in that series loop from a low-voltage source. A current flows in the loop, and it is the full-load secondary current when $V_s=I_{2,fl}(Z_{02,1}+Z_{02,2})$.
5. The secondary current is rated, so the primary current is rated as well (ampere-turn balance), and the injected-source wattmeter $W_2$ reads the copper loss of both units: $W_2=2P_{cu}$.
6. Each unit therefore carries its rated iron and copper loss together. The supply has to give only $W_1+W_2=2(P_i+P_{cu})$, not the rated output.
7. From the readings $P_i=W_1/2$ and $P_{cu}=W_2/2$; the temperature rise is then observed under full-load heating.
:::

{{fig:tr_pol|Polarity test: join one primary and one secondary terminal and read the voltage between the other two.}}

**Polarity test.** The voltmeter reads $V_1-V_2$ (subtractive) or $V_1+V_2$ (additive). Parallel operation and three-phase groups need the correct polarity: reversing one winding turns a $+$ into a $-$ and gives a $180^\circ$ displacement.

:::answer

**Reference equations:**

- OC (LV side): $\cos\phi_0=\dfrac{P_{oc}}{V_{oc}I_{oc}}$, $R_c=\dfrac{V_{oc}}{I_{oc}\cos\phi_0}$, $X_m=\dfrac{V_{oc}}{I_{oc}\sin\phi_0}$ (LV values).
- SC (HV side): $R_{eq}=\dfrac{P_{sc}}{I_{sc}^2}$, $Z_{eq}=\dfrac{V_{sc}}{I_{sc}}$, $X_{eq}=\sqrt{Z_{eq}^2-R_{eq}^2}$ (HV values). Divide by $a^2$ (here 100) to go to the LV side.
- $Z_{base}=V^2/S$ for per unit.

Data: 50 kVA, 2400/240 V. OC on LV: 240 V, 5.41 A, 186 W. SC on HV: 57 V, 20.8 A, 615 W.

1. Rated currents: $I_{HV}=\dfrac{50000}{2400}=20.83$ A (the SC test is at rated current ✓), $I_{LV}=208.3$ A.
2. OC: $\cos\phi_0=\dfrac{186}{240\times5.41}=\mathbf{0.143}$, $I_c=5.41\times0.143=0.775$ A, $I_m=5.41\sqrt{1-0.143^2}=5.354$ A.
3. $R_c=\dfrac{240}{0.775}=\mathbf{309.7\,\Omega}$ and $X_m=\dfrac{240}{5.354}=\mathbf{44.8\,\Omega}$ (LV side).
4. SC: $R_{eq,H}=\dfrac{615}{20.8^2}=\mathbf{1.42\,\Omega}$, $Z_{eq,H}=\dfrac{57}{20.8}=\mathbf{2.74\,\Omega}$, $X_{eq,H}=\sqrt{2.74^2-1.42^2}=\mathbf{2.34\,\Omega}$.
5. On the LV side: $R_{eq,L}=1.42/100=\mathbf{0.0142\,\Omega}$, $X_{eq,L}=2.34/100=\mathbf{0.0234\,\Omega}$.
6. Per unit: $Z_{base,H}=\dfrac{2400^2}{50000}=115.2\,\Omega$, so $R_{pu}=\dfrac{1.42}{115.2}=\mathbf{0.0123}$, $X_{pu}=\mathbf{0.0203}$, $Z_{pu}=\mathbf{0.0238}=\dfrac{57}{2400}$ ✓.
7. Check: $R_{pu}=P_{cu}/S=615/50000=0.0123$ ✓.
:::


## 5. Voltage regulation

{{fig:tr_phasor|Phasor diagram: the drop I(R cos φ + X sin φ) is the horizontal projection added to V2.}}

:::derive Regulation from the series impedance
1. Regulation $=\dfrac{V_{NL}-V_{FL}}{V_{rated}}$. Refer all to the secondary with the approximate circuit; at no load $V_{NL}=E_2$.
2. Take $V_2$ as reference and load current $I$ at angle $\phi$ (lagging positive). $E_2=V_2+I(R+jX)$ with $R,X$ the equivalent series values.
3. The magnitude of $E_2$ is close to the horizontal projection: $E_2-V_2\approx IR\cos\phi+IX\sin\phi$ (the vertical component $IX\cos\phi-IR\sin\phi$ is small compared with $V_2$).
4. Per unit: $\text{VR}\approx R_{pu}\cos\phi\pm X_{pu}\sin\phi$, with $+$ for lagging and $-$ for leading load.
5. Referred to the secondary: $\%\text{VR}=\dfrac{I_2}{V_2}(R_{eq2}\cos\phi_2\pm X_{eq2}\sin\phi_2)\times100$ ($+$ lagging, $-$ leading).
:::

{{fig:tr_phasor|The same phasor diagram: the drop is largest when the current angle equals the impedance angle.}}

:::derive Power factors for zero and maximum regulation
1. Maximum: $\text{VR}=R_{pu}\cos\phi+X_{pu}\sin\phi=Z_{pu}\cos(\phi-\theta)$ with $\tan\theta=X_{pu}/R_{pu}$. Maximum when $\phi=\theta$: $\cos\phi=\dfrac{R_{pu}}{Z_{pu}}$ (lagging), and $\text{VR}_{max}=Z_{pu}$.
2. Zero: $R_{pu}\cos\phi=X_{pu}\sin\phi$ with the leading sign: $\tan\phi=\dfrac{R_{pu}}{X_{pu}}$, i.e. $\cos\phi=\dfrac{X_{pu}}{Z_{pu}}$ (leading).
3. Differentiating instead: $\dfrac{d}{d\phi}(R\cos\phi+X\sin\phi)=-R\sin\phi+X\cos\phi=0$, so $\tan\phi=\dfrac XR$ (same result).
4. Most negative regulation: at zero leading pf the $R$ term vanishes and $\text{VR}=-X_{pu}$.
:::

:::result
$$\text{VR}\approx\epsilon_r\cos\phi\pm\epsilon_x\sin\phi$$
($+$ lagging). Maximum at $\tan\phi=X/R$, value $\sqrt{\epsilon_r^2+\epsilon_x^2}$; zero at leading $\tan\phi=R/X$.
:::

| Condition | Power factor | Value |
|---|---|---|
| maximum | lagging, $\phi=\tan^{-1}(X/R)$ | $Z_{pu}$ |
| zero | leading, $\tan\phi=R/X$ | 0 |
| most negative | zero pf leading | $-X_{pu}$ |

:::answer

**Reference equations:**

- Approximate voltage regulation $VR\approx R_{pu}\cos\phi\pm X_{pu}\sin\phi$ ($+$ lagging, $-$ leading), with $Z_{pu}=\sqrt{R_{pu}^2+X_{pu}^2}$.
- It is zero when $R\cos\phi=X\sin\phi$, i.e. $\tan\phi=\dfrac RX$ (leading), and maximum, $VR_{max}=Z_{pu}$, when $\tan\phi=\dfrac XR$ (lagging, $\cos\phi=\dfrac{R}{Z}$).
- **Why:** $\dfrac{d}{d\phi}(R\cos\phi+X\sin\phi)=0$ gives $\tan\phi=\dfrac XR$, and the maximum value is $\sqrt{R^2+X^2}$.

Data: $R_{pu}=0.012$, $X_{pu}=0.05$.

1. $Z_{pu}=\sqrt{0.012^2+0.05^2}=\sqrt{0.002644}=\mathbf{0.0514}$.
2. At $0.8$ lagging ($\sin\phi=0.6$): $VR=0.012(0.8)+0.05(0.6)=0.0096+0.03=\mathbf{3.96\,\%}$.
3. Zero VR (leading): $\cos\phi=\dfrac XZ=\dfrac{0.0500}{0.0514}=\mathbf{0.972}$ leading.
4. Maximum VR $=Z_{pu}=\mathbf{5.14\,\%}$ at $\cos\phi=\dfrac RZ=\dfrac{0.012}{0.0514}=\mathbf{0.233}$ lagging.
5. Check: at $\cos\phi=0.233$, $\sin\phi=0.972$: $0.012(0.233)+0.05(0.972)=0.0028+0.0486=0.0514$ ✓.
:::


:::answer

**Reference equations:**

- Exact: $E_2=V_2+I(R_{eq}+jX_{eq})$ referred to one side with $V_2$ as the reference and $I=I\angle-\phi$ (lagging, $\phi>0$) or $I\angle+\phi$ (leading).
- $VR=\dfrac{|E_2|-V_2}{V_2}$; efficiency $\eta=\dfrac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu}}$.

Data: the transformer of the test example ($R_{eq,H}=1.42\,\Omega$, $X_{eq,H}=2.34\,\Omega$ on the HV side, rated current 20.83 A, $V_2=2400$ V, $P_i=186$ W, $P_{cu}=615$ W). Load: full load, $0.8$ pf.

1. Voltage drop terms: $IR=20.83\times1.42=29.6$ V and $IX=20.83\times2.34=48.7$ V.
2. Lagging, $\cos\phi=0.8$, $\sin\phi=0.6$: $E=2400+(29.6)(0.8)+(48.7)(0.6)=2400+23.7+29.2=2452.9$ V, to first order. The exact phasor sum $2400+20.83\angle-36.87^\circ(1.42+j2.34)$ gives $|E|=\mathbf{2453.1\,V}$.
3. $VR_{lag}=\dfrac{2453.1-2400}{2400}=\mathbf{2.21\,\%}$.
4. Leading, $0.8$ pf: $E=2400+23.7-29.2\approx2394.5$ (approximate); exact $|E|=2395.1$ V, so $VR_{lead}=\mathbf{-0.21\,\%}$ (the secondary voltage rises on load).
5. Efficiency at full load, $0.8$ pf lagging: output $=50000\times0.8=40$ kW; losses $=186+615=801$ W; $\eta=\dfrac{40000}{40000+801}=\mathbf{98.04\,\%}$.
6. Maximum efficiency at $x=\sqrt{P_i/P_{cu}}=\sqrt{186/615}=\mathbf{0.55}$ (about $27.5$ kVA).
7. Check: at $x=0.55$, copper loss $=0.55^2\times615=186$ W $=P_i$ ✓.
:::

## 6. Losses and efficiency

{{fig:tr_eff|Losses and efficiency against loading factor x. The maximum efficiency is where the copper loss equals the iron loss.}}

:::derive Maximum efficiency
1. At a fraction $x$ of full-load current and power factor $\cos\phi$: $\eta=\dfrac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu}}$ ($P_{cu}$ is the full-load copper loss, $P_i$ the iron loss; the iron loss does not depend on load).
2. Write $\eta=\dfrac{xS\cos\phi}{xS\cos\phi+L}$ with $L=P_i+x^2P_{cu}$. Maximising $\eta$ is the same as minimising $\dfrac{L}{x}=\dfrac{P_i}x+xP_{cu}$.
3. $\dfrac d{dx}\left(\dfrac{P_i}x+xP_{cu}\right)=-\dfrac{P_i}{x^2}+P_{cu}=0\Rightarrow x^2P_{cu}=P_i$.
4. $x=\sqrt{\dfrac{P_i}{P_{cu}}}$ and the kVA at maximum efficiency $S_{\eta}=S\sqrt{P_i/P_{cu}}$. The power factor does not move the position of the maximum, but a lower power factor gives a lower value (curve 0.8 pf).
5. $\eta_{max}=\dfrac{xS\cos\phi}{xS\cos\phi+2P_i}$.
:::

**All-day efficiency** $=\dfrac{\text{energy out in 24 h}}{\text{energy in in 24 h}}$. Distribution transformers are on all day (iron loss for 24 h) but loaded only part of the day, so they are designed with a low $P_i$ (maximum efficiency at about half load) rather than for the best ordinary efficiency.

$$\eta_{all\ day}=\frac{\text{kWh output in 24 h}}{\text{kWh output}+24P_i+\sum P_{cu}t}$$

:::answer

**Reference equations:**

- Maximum efficiency when variable (copper) loss equals constant (iron) loss: $x^2P_{cu}=P_i$, so the load fraction is $x=\sqrt{\dfrac{P_i}{P_{cu}}}$ ($P_{cu}$ = full-load copper loss, $P_i$ = iron loss).
- Then $\eta_{max}=\dfrac{xS\cos\phi}{xS\cos\phi+2P_i}$, because at that point total loss $=2P_i$.

Data: 100 kVA, $P_i=1$ kW, $P_{cu}=1.5$ kW (full load), unity pf.

1. $x=\sqrt{\dfrac1{1.5}}=\mathbf{0.816}$, i.e. $0.816\times100=\mathbf{81.6}$ kVA.
2. Output at unity pf $=81.65$ kW; losses $=P_i+x^2P_{cu}=1+0.667\times1.5=2$ kW.
3. $\eta_{max}=\dfrac{81.65}{81.65+2}=\mathbf{97.6\,\%}$.
4. Check: at full load, $\eta=\dfrac{100}{100+1+1.5}=97.56\%$, slightly lower ✓.
:::

## 7. Autotransformer

{{fig:tr_auto|Step-down autotransformer: part of the winding is common to input and output.}}

:::derive Currents, ratings and saving
1. One winding with $N_H$ turns, tapped at $N_L$ turns; the supply $V_H$ is across the whole winding and the load $V_L$ across the tapped part. Volts per turn is common: $a=\dfrac{V_s}{V_p}=\dfrac{V_L}{V_H}=\dfrac{N_L}{N_H}<1$ (step-down).
2. Ampere-turn balance (magnetising current neglected): the series part ($N_H-N_L$ turns) carries $I_H$, the common part ($N_L$ turns) carries $I_L-I_H$. $(N_H-N_L)I_H=N_L(I_L-I_H)$ gives $N_HI_H=N_LI_L$, so $I_L=\dfrac{I_H}a$.
3. Input = output power: $S_{auto}=V_HI_H=V_LI_L$.
4. The same core and copper as a two-winding transformer: its winding rating is $S_{2w}=(V_H-V_L)I_H$ (the series winding). So $S_{auto}=\dfrac{V_HI_H}{(V_H-V_L)I_H}S_{2w}=\dfrac{1}{1-a}S_{2w}$ (series additive connection).
5. **Conductive** (direct) power $=V_LI_H=aS_{auto}$; **inductive** (transformed) power $=(1-a)S_{auto}=S_{2w}$.
6. Copper needed is proportional to ampere-turns of both parts: the ratio of copper in the autotransformer to that of two windings is $1-a$. So the saving $=a$ of the two-winding copper.
7. Per-unit impedance, losses and regulation as an autotransformer are $(1-a)$ times those of the two-winding transformer, so the **fault current is larger** by $\dfrac1{1-a}$ and the efficiency is better.
8. Rating gain: $\dfrac{S_{auto}}{S_{2w}}=\dfrac{V_H}{V_H-V_L}=\dfrac1{1-a}$. The gain is large when the two voltages are close ($a$ near 1) and tends to 1 when they are very different.
9. For a **step-up** autotransformer ($a>1$) swap the roles of the two voltages: $S_{auto}=\dfrac{a}{a-1}S_{2w}$, conductive part $S_{auto}/a$.
:::

:::result

- Step-down ($a=V_L/V_H<1$): rating as auto $=\dfrac{\text{two-winding rating}}{1-a}$.
- Conductor material $=(1-a)\times$ that of a two-winding unit.
- Per-unit impedance is $(1-a)$ times.
- Conductive part $aS_{auto}$, inductive part $(1-a)S_{auto}$.
:::

Drawbacks: no isolation between the two sides, and a higher fault current.

:::answer

**Reference equations:**

- Autotransformer ratio $a=\dfrac{V_s}{V_p}=\dfrac{V_{low}}{V_{high}}<1$ (step-down)
- Apparent power $S_{auto}=\dfrac{S_{tw}}{1-a}$, where $S_{tw}$ is the rating of the two-winding unit
- Conductively transferred part $S_{cond}=aS_{auto}=S_{auto}-S_{tw}$
- Inductively (transformer-action) transferred part $=S_{tw}$.
- **Why:** the series winding carries the rated current at $V_h-V_l$ volts, $S_{tw}=(V_h-V_l)I_h$, while $S_{auto}=V_hI_h$, so $\dfrac{S_{auto}}{S_{tw}}=\dfrac{V_h}{V_h-V_l}=\dfrac1{1-a}$.

Data: 10 kVA, 220/110 V two-winding unit connected as a 330/220 V step-down auto.

1. $a=\dfrac{V_s}{V_p}=\dfrac{220}{330}=\mathbf{0.667}$ (series winding $=110$ V, common winding $=220$ V).
2. $S_{auto}=\dfrac{10}{1-0.667}=\mathbf{30}$ kVA.
3. Inductive $=10$ kVA; conductive $=aS_{auto}=0.667\times30=\mathbf{20}$ kVA.
4. Check: $20+10=30$ ✓. The saving $a$ is greatest when $a$ is near 1 (voltages close) and small when $a$ is small, so large ratios gain little.
:::

## 8. Multi-winding transformer and the coupled circuit

:::derive Three-winding transformer
1. Common flux: $\dfrac{V_1}{N_1}=\dfrac{V_2}{N_2}=\dfrac{V_3}{N_3}$.
2. Ampere-turn balance (phasors, magnetising neglected): $N_1I_1=N_2I_2+N_3I_3$, so $I_1=\dfrac{N_2}{N_1}I_2+\dfrac{N_3}{N_1}I_3=a_2I_2+a_3I_3$ with $a_2=\dfrac{N_2}{N_1}=\dfrac{V_2}{V_1}$ and $a_3=\dfrac{N_3}{N_1}=\dfrac{V_3}{V_1}$. Complex power adds: $S_1=S_2+S_3$.
3. Equivalent circuit: a star of three impedances $Z_p,Z_s,Z_t$ (all referred to one side, with the shunt branch at the primary terminals).
4. Short-circuit tests with the third winding open: $Z_{ps}=Z_p+Z_s$, $Z_{pt}=Z_p+Z_t$, $Z_{st}=Z_s+Z_t$.
5. Solving: $Z_p=\tfrac12(Z_{ps}+Z_{pt}-Z_{st})$, $Z_s=\tfrac12(Z_{ps}+Z_{st}-Z_{pt})$, $Z_t=\tfrac12(Z_{pt}+Z_{st}-Z_{ps})$. One of them (usually $Z_s$ or $Z_t$) can come out slightly negative: this is normal for a mathematical star point.
:::

:::derive Coupled-circuit model and coupling coefficient
1. Two coils with self inductances $L_1,L_2$ and mutual inductance $M$: $v_1=L_1\dfrac{di_1}{dt}+M\dfrac{di_2}{dt}$, $v_2=M\dfrac{di_1}{dt}+L_2\dfrac{di_2}{dt}$.
2. Referred to the primary with $a=N_2/N_1$: $L_2'=\dfrac{L_2}{a^2}$, $M'=\dfrac Ma$. The T equivalent has series arms $\left(L_1-\dfrac Ma\right)$ on the primary and $\left(\dfrac{L_2}{a^2}-\dfrac Ma\right)$ on the secondary and a shunt arm $\dfrac Ma$ (it models the transformer with no ideal transformer between the two sides).
3. Coupling coefficient: $k=\dfrac{M}{\sqrt{L_1L_2}}=\sqrt{k_1k_2}$, with $k_1=\dfrac{M}{aL_1}$ and $k_2=\dfrac{aM}{L_2}$ ($0\le k\le1$). $k=1$ means no leakage flux, $L_1:L_2=N_1^2:N_2^2$.
4. Leakage inductances: $L_{l1}=L_1(1-k_1)$, $L_{l2}'=\dfrac{L_2}{a^2}(1-k_2)$.
:::

Self and mutual inductance from the core dimensions:

:::derive Self and mutual inductance
1. Reluctance: $\mathcal R=\dfrac{l}{\mu_0\mu_rA}$
2. Flux: $\phi=NI/\mathcal R$
3. Inductance = flux linkage per ampere
:::

:::result
$$L_1=\frac{N_1^2}{\mathcal R},\qquad L_2=\frac{N_2^2}{\mathcal R},\qquad M=\frac{N_1N_2}{\mathcal R}=k\sqrt{L_1L_2}$$
:::

## 9. Three-phase transformers

{{fig:tr_clock|Vector groups on the clock: the HV line voltage is at 12; the LV hand shows the displacement.}}

**Phase shift between line voltages** depends on the connection: Yy0, Dd0 (0°), Yy6, Dd6 (180°), Yd1, Dy1 (LV lags 30°), Yd11, Dy11 (LV leads 30°). In Yd the LV phase voltage equals the LV line voltage; in Dy the HV phase voltage equals HV line voltage.

{{fig:tr_dy11|Dy11 connection: each LV winding is on the same limb as an HV delta coil, so V_an is in phase with V_AB; V_AB leads V_AN by 30 degrees.}}

:::derive Why Dy11 gives a 30 degree displacement
1. HV delta: the winding on limb $AB$ has the full line voltage across it, $V_{AB}$. The LV winding on the same limb has an EMF in phase with $V_{AB}$ (same flux, same polarity).
2. LV star: that winding is a phase winding $a$-$n$, so $V_{an}$ is in phase with $V_{AB}$.
3. For a balanced set, the HV line-to-neutral voltage $V_{AN}$ lags the line voltage $V_{AB}$ by $30^\circ$ ($V_{AB}=\sqrt3V_{AN}\angle30^\circ$).
4. So $V_{an}$ leads $V_{AN}$ by $30^\circ$. On the clock, the HV phasor at 12 means the LV phasor at 11 (the minute hand moving backwards by $30^\circ$ is 11 o'clock). The group is **11**.
5. Voltage ratio: $\dfrac{V_{LV,line}}{V_{HV,line}}=\dfrac{\sqrt3\,N_{LV}V_{HV}/N_{HV}}{V_{HV}}=\sqrt3\dfrac{N_{LV}}{N_{HV}}$, not just the turns ratio.
:::


### Reading a vector group <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

In **Dyn11**: capital letter = HV connection, small letters = LV connection, *n* = neutral brought out, number = clock position of the LV phasor when the HV phasor is at 12. Each hour is $30^\circ$; clockwise means lagging.

| Group | Clock numbers | LV against HV |
|---|---|---|
| 1 | 0, 4, 8 | $0^\circ$, $-120^\circ$, $-240^\circ$ |
| 2 | 6, 10, 2 | $180^\circ$ and its rotations |
| 3 | 1, 5 | 1 lags $30^\circ$ |
| 4 | 11, 7 | 11 leads $30^\circ$ |

Only transformers of the **same** group can be paralleled directly; groups 3 and 4 can be paralleled with each other by interchanging two leads on both sides.

:::derive Voltage ratio of each connection (turns per phase $a=N_s/N_p$)
1. Line voltage = phase voltage in Δ, $\sqrt3$ times it in Y
2. Yy and Dd: line ratio $V_{sL}/V_{pL}=a$
3. Yd (primary Y, secondary Δ): $V_{sL}=aV_{p,ph}=a\dfrac{V_{pL}}{\sqrt3}$, so the ratio is $\dfrac a{\sqrt3}$
4. Dy (primary Δ, secondary Y): $V_{sL}=\sqrt3\,aV_{pL}$, so the ratio is $\sqrt3\,a$
:::

Voltage and current ratios, secondary over primary, with $a=N_s/N_p$ the turns ratio per phase (primary = HV side for a step-down unit, so the entries of Yd and Dy are for the connection written **primary then secondary**):

| Connection | Line-voltage ratio $V_{sL}/V_{pL}$ | Phase-voltage ratio | Line-current ratio $I_{sL}/I_{pL}$ |
|---|---|---|---|
| Yy, Dd | $a$ | $a$ | $\dfrac1a$ |
| Yd | $\dfrac a{\sqrt3}$ | $a$ | $\dfrac{\sqrt3}{a}$ |
| Dy | $\sqrt3\,a$ | $a$ | $\dfrac1{\sqrt3\,a}$ |

Star is preferred on the HV side (insulation and neutral earthing); delta on the LV side except in distribution, where the neutral is needed for mixed single- and three-phase loads.

### Use of each connection

| Connection | Use and note |
|---|---|
| Yy | needs tertiary Δ to handle third harmonics |
| Dd | can run as open delta (V–V) at **57.7%** of rating |
| Dy | distribution: neutral available, triplens circulate in Δ |
| Yd | step-down at receiving ends |
| Scott (T–T) | three-phase to two-phase; teaser turns $0.866N$ |

**Zig-zag:** each LV phase is split into two halves on different limbs, joined with reversal. For the same turns it gives $\sqrt3/2=0.866$ of the star voltage, so it needs about 15% more turns. It carries unbalanced loads and triplen currents well and is used as an earthing transformer.

**Three single-phase units as a bank.** The bank rating is $3\times$ one unit. Analyse **one unit** using its own phase voltage and current: star side $V_{ph}=V_L/\sqrt3$, delta side $V_{ph}=V_L$. Efficiency of the bank equals that of one unit.

### Third harmonics

{{fig:tr_third|A sinusoidal flux needs a peaky magnetising current, which contains a third harmonic.}}

:::why Why third harmonics matter in the connection

- Saturation makes the magnetising current non-sinusoidal for a sinusoidal flux.
- Its third-harmonic part is in phase in all three phases (zero-sequence), so it can only flow if there is a path: a delta winding (it circulates inside) or a grounded star neutral.
- If there is none (isolated Yy), the flux becomes flat-topped and the phase EMF is **peaky** with a third-harmonic voltage; the neutral oscillates at three times the line frequency and induces interference in nearby telephone lines.
- The third harmonic appears in the phase voltage but not in the line voltage, because $v_{ab}=v_a-v_b$ and the third-harmonic parts are equal and cancel.
- A **tertiary delta** (a stabilising winding) fixes this for Yy.
:::
It is worst in shell-type units and in banks of single-phase transformers; a delta winding (or tertiary) cures it.

### Open-delta and Scott connections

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
3. To get equal secondary voltages the teaser primary uses $\dfrac{\sqrt3}2$ of the main's primary turns. If both secondaries have $T_s$ turns and the main primary has $T_p$: $a_m=\dfrac{T_s}{T_p}$ (main) and $a_t=\dfrac{T_s}{(\sqrt3/2)T_p}=\dfrac2{\sqrt3}\dfrac{T_s}{T_p}$ (teaser).
4. The neutral point $N$ on the teaser divides it so that $AN:ND=2:1$.
5. The primary line currents follow from the winding currents: $I_A=a_tI_{2t}$ (the teaser current), and the main-winding current $I_{BC}=a_mI_{2m}$ splits at the centre tap: $I_B=I_{BC}-\dfrac{I_A}2$, $I_C=-\left(I_{BC}+\dfrac{I_A}2\right)$ (phasors). With equal two-phase loads these three currents are balanced and equal in magnitude.
:::

## 10. Parallel operation

{{fig:tr_par|Two transformers in parallel feeding one load.}}

**Necessary:** same polarity, same voltage ratio (a mismatch causes a circulating current), same phase sequence and zero relative phase displacement (same vector group). **Desirable:** same $X/R$ (so that the currents are in phase) and the same per-unit impedance on own rating (so that they share in proportion to rating).

$$S_A=S_L\frac{Z_B}{Z_A+Z_B}\qquad(\text{impedances in ohms, or on a common base})$$

:::derive Load sharing
1. Both transformers feed the same terminal voltage, so the voltage drop is equal: $I_AZ_A=I_BZ_B$ (ohms on the same side).
2. $I_A+I_B=I_L$ gives $I_A=I_L\dfrac{Z_B}{Z_A+Z_B}$ and $I_B=I_L\dfrac{Z_A}{Z_A+Z_B}$.
3. For loading in terms of the ratings: with $Z_{pu}$ on own rating the load fraction is inversely proportional to $Z_{pu}$ (for equal voltage ratio): $\dfrac{S_A/S_{A,rated}}{S_B/S_{B,rated}}=\dfrac{Z_{pu,B}}{Z_{pu,A}}$.
4. The unit with the smaller $Z_{pu}$ reaches its rating first. Let it be A, so $S_A=S_{A,rated}$ and from step 3 the fraction loaded on B is $\dfrac{S_B}{S_{B,rated}}=\dfrac{Z_{pu,A}}{Z_{pu,B}}$.
5. So $S_B=S_{B,rated}\dfrac{Z_{pu,A}}{Z_{pu,B}}$ and the maximum load without overloading any unit is $S_{max}=S_{A,rated}+S_{B,rated}\dfrac{Z_{pu,A}}{Z_{pu,B}}$ (with $Z_{pu,A}<Z_{pu,B}$).
6. Here $Z_{pu}$ is each unit's impedance **on its own rating**, so the ratio multiplies B's **rating**. Check: A 500 kVA 4 %, B 250 kVA 5 %: $S_{max}=500+250\times\dfrac45=700$ kVA, the same as the common-base method.
:::

:::answer

**Reference equations** (parallel operation, same voltage ratio):

- The load divides in inverse proportion to the per-unit impedances on a common base, $S_A:S_B=\dfrac1{Z_A}:\dfrac1{Z_B}$, i.e. $S_A=S\dfrac{Z_B}{Z_A+Z_B}$.
- Convert percentage impedances to a common base: $Z_{new}=Z_{old}\dfrac{S_{base,new}}{S_{base,old}}$.
- **Why:** the two secondaries are connected in parallel, so they carry the same voltage drop $S\,Z$ (in pu on a common base), hence the current shares are inversely proportional to the impedances.

Data: A 500 kVA, 4 %; B 250 kVA, 5 %; total load 600 kVA.

1. On a 500 kVA base: $Z_A=4\,\%$, $Z_B=5\times\dfrac{500}{250}=10\,\%$.
2. $S_A=600\times\dfrac{10}{4+10}=\mathbf{428.6}$ kVA, i.e. $\dfrac{428.6}{500}=85.7\,\%$ loaded.
3. $S_B=600\times\dfrac{4}{14}=\mathbf{171.4}$ kVA, i.e. $\dfrac{171.4}{250}=68.6\,\%$ loaded.
4. Maximum load without overload: the lower-impedance unit A reaches full load first. When A carries 500 kVA, B carries $500\times\dfrac{4}{10}=200$ kVA, so the total is $500+200=\mathbf{700}$ kVA (not 750, the sum of the ratings). The ratio $\dfrac4{10}$ is a ratio of **actual kVA on the common 500 kVA base**, so it multiplies A's 500 kVA.
5. Same result on each unit's own rating: the per-unit drop is equal, $x_A\times4\,\%=x_B\times5\,\%$, so $x_B=\dfrac45x_A=0.8$ when $x_A=1$. Then $S_B=0.8\times250=200$ kVA ✓.
6. Check: the products $S_AZ_A=428.6\times4=1714$ and $S_BZ_B=171.4\times10=1714$ are equal ✓ (same drop).
:::

## 11. Magnetising inrush and harmonics

{{fig:tr_inrush|Switching on at a voltage zero: the flux must offset by up to 2Φm.}}

:::derive Inrush
1. Switch on at angle $\alpha$ on the voltage wave: $v=V_m\sin(\omega t+\alpha)$. The flux satisfies $N\dfrac{d\phi}{dt}=v$.
2. Integrate: $\phi=-\Phi_m\cos(\omega t+\alpha)+C$, with $\Phi_m=\dfrac{V_m}{N\omega}$.
3. Initial flux $\phi_0$ (residual flux): $C=\phi_0+\Phi_m\cos\alpha$.
4. Worst case $\alpha=0$ and residual flux of the same sign: $\phi_{max}=2\Phi_m+\phi_0$ (half a cycle later). The normal peak is $\Phi_m$ (just below the saturation knee), so the core saturates and the current is limited only by the winding resistance: peaks of 5–10 times rated current, decaying over many cycles.
5. For $\alpha=90^\circ$ (switching at the voltage peak) $C=\phi_0$: no offset, no inrush (if no residual flux). The inrush current is rich in the **second** harmonic, which relays use to restrain differential protection.
:::

## 12. Scaling and proportionality

Same materials and densities, all linear dimensions $\times k$:

| Quantity | Scales as |
|---|---|
| EMF per turn | $k^2$ |
| rating | $k^4$ |
| losses (at same $J$, $B$) | $k^3$ |
| losses as a fraction of rating | $1/k$: large units are more efficient |
| load $x$ | copper loss $\propto x^2$, iron loss fixed |

## 13. Construction facts

{{fig:tr_core|Core type (two limbs, coils on both) and shell type (three limbs, both coils on the centre limb).}}

Core type: the coils surround the core, two magnetic paths in series, good cooling, easy insulation; used for high voltage. Shell type: the core surrounds the coils, the centre limb carries the whole flux $\Phi$ and the outer limbs $\Phi/2$ each, so the centre limb has twice the area; better short-circuit mechanical strength, used for low voltage and high current.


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


{{fig:tr_tap|On-load tap changer: the selector prepares the next tap while the diverter switch moves the load through transition resistors.}}

:::derive Why tap changing regulates the voltage
1. The secondary voltage is $V_2=V_1\dfrac{N_2}{N_1}$. If the supply falls, $V_2$ falls with it.
2. Changing the number of HV turns in use ($N_1$) restores $V_2$ without changing the LV winding: fewer HV turns raise $V_2$.
3. Taps are put on the HV winding because it carries the smaller current (cheaper switch contacts) and has more turns (finer steps).
4. Off-circuit tap changers change the tap with the transformer de-energised; on-load tap changers (OLTC) change it under load. The transition resistor (or reactor) limits the circulating current while the tap changer briefly bridges two taps.
:::

:::answer

**Reference equations:**

- $V_2=V_{supply}\dfrac{N_2}{N_1}$, with $N_1=N_{1,nom}(1+t)$ for a tap of $t$ (fraction).
- **Why:** a larger $N_1$ gives a smaller volts-per-turn on the secondary side.

Data: 11 kV/415 V with HV taps from $-5\%$ to $+5\%$ in $2.5\%$ steps. The supply is $10.5$ kV.

1. At nominal tap ($t=0$): $V_2=415\times\dfrac{10.5}{11}=\mathbf{396.1\,V}$ (4.5 % low).
2. At $t=-2.5\%$: $V_2=415\times\dfrac{10.5}{11(0.975)}=\mathbf{406.3\,V}$.
3. At $t=-5\%$: $V_2=415\times\dfrac{10.5}{11(0.95)}=\mathbf{417.0\,V}$, within $0.5\,\%$ of 415 V.
4. So the $-5\%$ tap is chosen.
:::

## Key points

- $E/N=4.44f\Phi_m$ is the same in every winding; $\Phi_m\propto V/f$, so $B_m\propto V/f$. The flux does not depend on load.
- Core loss: hysteresis $\propto fB_m^{1.6}$, eddy $\propto f^2B_m^2t^2$. With $V/f$ constant: $P_i=Af+Bf^2$. With $V$ constant and $f$ raised: hysteresis falls as $f^{1-x}$, eddy unchanged.
- OC test (LV side, HV open): core loss and shunt branch. SC test (HV side, LV shorted): copper loss and series impedance. Per-unit impedance is the same on either side.
- $\text{VR}\approx R_{pu}\cos\phi\pm X_{pu}\sin\phi$ ($+$ lagging). Maximum $=Z_{pu}$ at lagging $\tan\phi=X/R$; zero at leading $\tan\phi=R/X$ ($\cos\phi=X/Z$).
- Copper loss at load fraction $x$ is $x^2P_{cu}$. Maximum efficiency at $x=\sqrt{P_i/P_{cu}}$, where total loss $=2P_i$.
- All-day efficiency uses energy; distribution transformers are built with low core loss because they are energised all day.
- Autotransformer, $k=V_L/V_H$: rating $=S_{2w}/(1-k)=\dfrac a{a-1}S_{2w}$; conductive part $kS$; copper $=(1-k)\times$ two-winding copper. Losses unchanged so efficiency rises. Fault current larger, no isolation.
- Yd or Dy shift is $\pm30^\circ$. Groups: 1 (0°), 2 (180°), 3 (−30°), 4 (+30°). Line ratio $V_s/V_p$: Yy, Dd $a$; Yd $a/\sqrt3$; Dy $\sqrt3a$ ($a=N_s/N_p$ per phase).
- Delta winding (or tertiary) gives a path for third-harmonic exciting current.
- Open delta (V–V): capacity $57.7\%$ of the delta bank, utilisation of the two units $86.6\%$; if the full bank load stays, each remaining unit is overloaded by $73.2\%$.
- Scott connection: 3-phase to 2-phase; teaser turns $86.6\%$ of the main.
- Parallel: same polarity, phase sequence, ratio and vector group (essential); same per-unit impedance for proportional sharing and same $X/R$ for the same pf (desirable). The lowest $Z_{pu}$ unit reaches its rating first: $S_{max}=S_{A,rated}+S_{B,rated}Z_{pu,A}/Z_{pu,B}$ (own-rating per-unit values).
- Inrush: up to about $2\Phi_m$ plus residual flux; rich in 2nd harmonic; worst when switched at a voltage zero.
- Scaling: rating $\propto k^4$, losses $\propto k^3$, so larger units are more efficient.
- **No-load:** $I_0=I_c+I_m$, $I_c$ in phase with $V_1$ ($P_0=V_1I_0\cos\phi_0$), $I_m$ in phase with $\Phi$; $R_c=V_1/I_c$, $X_m=V_1/I_m$.
- **Tests:** OC on the LV side gives $R_c,X_m$; SC on the HV side at rated current gives $R_{eq}=P_{sc}/I_{sc}^2$, $X_{eq}=\sqrt{Z^2-R^2}$; per unit $R_{pu}=P_{cu}/S$, $Z_{pu}=V_{sc}/V_{rated}$. Sumpner: $W_1=2P_i$, $W_2=2P_{cu}$.
- **Regulation:** $VR=\epsilon_r\cos\phi\pm\epsilon_x\sin\phi$; maximum $Z_{pu}$ at $\tan\phi=X/R$ lagging; zero at leading $\tan\phi=R/X$.
- **Dy11:** LV leads HV by $30^\circ$ because $V_{an}\parallel V_{AB}$ and $V_{AB}$ leads $V_{AN}$ by $30^\circ$; line ratio is $\sqrt3N_{LV}/N_{HV}$ times the HV line voltage ratio.
- **Tap changing:** taps on the HV winding; fewer HV turns raise $V_2$; OLTC uses transition resistors.
- **Core vs shell:** shell centre limb carries $\Phi$ and the outer limbs $\Phi/2$.

## Practice numericals

**1.** A 100 kVA transformer has $P_i=1$ kW, $P_{cu,fl}=1.5625$ kW. Find the load for maximum efficiency and its value at unity pf.

:::answer
**Reference equations** (transformer efficiency; $x$ = fraction of full load, $P_i$ iron loss, $P_{cu,fl}$ full-load copper loss, both in kW):
$$\eta=\frac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu,fl}},\qquad x_{\eta max}=\sqrt{\frac{P_i}{P_{cu,fl}}}$$

- **Why.** Output rises as $x$, copper loss as $x^2$, iron loss is constant.
- Setting $\dfrac{d\eta}{dx}=0$ gives the iron loss equal to the copper loss at that load: $P_i=x^2P_{cu,fl}$.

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
**Reference equations** (autotransformer): with ratio $a=\dfrac{V_s}{V_p}=\dfrac{V_{low}}{V_{high}}$,
$$S_{auto}=\frac{S_{2w}}{1-a}$$

- **Derivation.** The series winding carries the input current $I_1$ and has voltage $V_1-V_2$.
- Its rating is $(V_1-V_2)I_1=S_{2w}$.
- So $S_{auto}=V_1I_1=\dfrac{S_{2w}}{1-V_2/V_1}$.

1. Connect the 100 V winding in series with the 200 V winding: input $200+100=300$ V, output across the 200 V winding. So $a=\dfrac{200}{300}=\dfrac23$.
2. $S_{auto}=\dfrac{10}{1-2/3}=$ **30 kVA**.
3. Check: the series (100 V) winding carries $\dfrac{10\,000}{100}=100$ A, so the input is $300\times100=30$ kVA ✓. Output current $=\dfrac{30\,000}{200}=150$ A. The common (200 V) winding carries $150-100=50$ A, equal to its own rating ✓.
:::

**4.** A 3-phase bank of three 10 kVA single-phase units is delta–delta. One unit fails and the bank runs open-delta. Capacity?

:::answer
**Reference equations** (open-delta, V–V connection: each remaining unit carries the line current, but the load voltage and current are at $30^\circ$ out of phase with the units' voltages):
$$S_{V}=\sqrt3\,S_{unit},\qquad\frac{S_V}{S_{\Delta}}=\frac{\sqrt3S}{3S}=0.577$$
1. $S_V=\sqrt3\times10=$ **17.3 kVA**.
2. Original capacity $=3\times10=30$ kVA, so the ratio is $\dfrac{17.32}{30}=$ **57.7 %**. (The units' output is $2\times10=20$ kVA, which is 86.6 % utilised.)
:::

**5.** The OC test gives $P_{oc}=300$ W at 230 V and 1.5 A. Find $R_c$ and $X_m$.

:::answer
**Reference equations** (open-circuit test, all on the HV or LV side where it was measured):
$$\cos\phi_0=\frac{P_{oc}}{V_0I_0},\quad I_c=I_0\cos\phi_0,\quad I_m=I_0\sin\phi_0,\quad R_c=\frac{V_0}{I_c},\quad X_m=\frac{V_0}{I_m}$$
1. $V_0I_0=230\times1.5=345$ VA, $\cos\phi_0=\dfrac{300}{345}=0.870$, $\sin\phi_0=0.494$.
2. $I_c=1.5\times0.870=1.304$ A; $I_m=1.5\times0.494=0.741$ A.
3. $R_c=\dfrac{230}{1.304}=$ **176 Ω** (also $\dfrac{V_0^2}{P_{oc}}=\dfrac{52\,900}{300}=176$ Ω ✓).
4. $X_m=\dfrac{230}{0.741}=$ **310 Ω**.
:::

**6.** A transformer has $P_i=2$ kW and $P_{cu}(fl)=3$ kW. At what fraction of full load is efficiency highest?

:::answer
**Reference equation** (maximum efficiency occurs when the variable loss equals the fixed loss, $x^2P_{cu}=P_i$):
$$x=\sqrt{\frac{P_i}{P_{cu,fl}}}$$
1. $x=\sqrt{\dfrac23}=$ **0.816**, i.e. at 81.6 % of full load.
2. At that load the copper loss $=0.667\times3=2$ kW $=P_i$ ✓.
:::

**7.** An auto with $V_H=400$ V, $V_L=300$ V, $S=20$ kVA (auto rating). Conductive and inductive kVA?

:::answer

**Reference equations** (step-down autotransformer with ratio $a=\dfrac{V_s}{V_p}=\dfrac{V_L}{V_H}<1$):

- Of the rating $S_{auto}$, the part transferred by conduction is $aS_{auto}$ and by transformer action (induction) $(1-a)S_{auto}$.

1. $a=\dfrac{300}{400}=0.75$.
2. Conductive: $20\times0.75=$ **15 kVA**.
3. Inductive: $20\times(1-0.75)=$ **5 kVA** (the size of the two-winding transformer needed).
4. Check: $15+5=20$ kVA ✓.
:::

## Past exam questions (worked)

<span class="tag">IES 2016</span> Core area 12 cm², magnetic path 50 cm, $\mu_r=20000$, turns 500 and 1000. Find $L_1$, $L_2$, $M$.

:::answer
**Reference equations:**
$$\mathcal R=\frac{l}{\mu_0\mu_rA},\qquad L_1=\frac{N_1^2}{\mathcal R},\qquad L_2=\frac{N_2^2}{\mathcal R},\qquad M=\frac{N_1N_2}{\mathcal R}\ (\text{no leakage})$$

- **Why.** Flux $\Phi=\dfrac{NI}{\mathcal R}$ and flux linkage $N\Phi=\dfrac{N^2}{\mathcal R}I$ gives $L=N^2/\mathcal R$.
- The flux of coil 1 links all $N_2$ turns of coil 2, so $M=N_2\Phi_1/I_1=N_1N_2/\mathcal R$.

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
4. The reading gives the equivalent resistance and reactance referred to the side where it was done, so we choose the side where the test is easiest and refer values to the other side (divide by $a^2$ to go to the primary, multiply by $a^2$ to go to the secondary).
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
3. Each test gives results referred to the side it was done on. They are transferred to the other side (divide by $a^2$ to the primary, multiply by $a^2$ to the secondary), and the total losses are the same on either side.
:::
