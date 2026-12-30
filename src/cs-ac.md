# AC fundamentals

This chapter is asked heavily in Kerala PSC papers: waveform values, reactive current, power factor and series circuits. Resonance is in [Resonance, coupling and filters](cs-resonance.html); three phase is in [Three-phase circuits](cs-threephase.html).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $v=V_m\sin(\omega t+\theta)$ | instantaneous voltage; $V_m$ peak |
| $V_{av}$, $V_{rms}$ | average (over a half cycle for a symmetrical wave) and RMS values |
| $k_f$, $k_c$ | form factor $V_{rms}/V_{av}$, crest (peak) factor $V_m/V_{rms}$ |
| $\phi$ | angle by which current lags voltage (positive for inductive) |
| $X_L=\omega L$, $X_C=1/\omega C$ | reactances |

## The idea first

An alternating quantity needs one number to stand for its "size". For heating, that is the DC value producing the same power, the RMS. For charging a battery through a rectifier it is the average. Their ratio tells how peaked the shape is.

## Average and RMS

$$V_{av}=\frac1T\int_0^T\lvert v\rvert\,dt,\qquad V_{rms}=\sqrt{\frac1T\int_0^Tv^2\,dt}$$

{{fig:waveforms|The shapes in the table.}}

:::derive Sine wave
1. $V_{av}=\dfrac1\pi\int_0^\pi V_m\sin x\,dx=\dfrac{2V_m}\pi$
2. $v^2=V_m^2(1-\cos2x)/2$
3. The cosine term averages to zero
4. $V_{rms}=V_m/\sqrt2$
:::

:::derive Triangular wave
1. Over a quarter period $v=V_mx$ with $x$ from 0 to 1
2. Average $=V_m/2$
3. Mean square $=V_m^2\int_0^1x^2dx=V_m^2/3$
4. $V_{rms}=V_m/\sqrt3$, $k_f=2/\sqrt3=1.155$
:::

:::result
| Waveform | RMS | Average | Form factor | Crest factor |
|---|---|---|---|---|
| sine | $V_m/\sqrt2$ | $2V_m/\pi$ | 1.11 | 1.414 |
| half-wave rectified sine | $V_m/2$ | $V_m/\pi$ | 1.57 | 2 |
| full-wave rectified sine | $V_m/\sqrt2$ | $2V_m/\pi$ | 1.11 | 1.414 |
| square (symmetrical) | $V_m$ | $V_m$ | 1 | 1 |
| half-wave rectified square | $V_m/\sqrt2$ | $V_m/2$ | 1.414 | 1.414 |
| triangular, sawtooth | $V_m/\sqrt3$ | $V_m/2$ | 1.155 | 1.732 |
:::

**Several components:** for DC plus sinusoids of different frequencies,
$$I_{rms}=\sqrt{I_{dc}^2+I_1^2+I_2^2+\dots}$$
with $I_k$ the RMS of each. For $1+4\sin\omega t$: $\sqrt{1+8}=3$.

:::trap Exam trigger: which value does the meter read?

- Moving iron and electrodynamometer: true RMS.
- PMMC: average, **including** DC and zero for pure AC.
- Rectifier-type: average of the rectified wave, scaled by 1.11, so wrong on non-sinusoids.
:::

## Phasors and single elements

| Element | Current relative to voltage | Impedance | Average power |
|---|---|---|---|
| R | in phase | $R$ | $V^2/R$ |
| L | lags $90^\circ$ | $jX_L$ | 0 |
| C | leads $90^\circ$ | $-jX_C$ | 0 |

## Series and parallel circuits

Series R–L–C: $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\cos\phi=R/Z$. Parallel: add admittances $Y=G+j(B_C-B_L)$ with $G=R/\lvert Z\rvert^2$ for a series branch.

**Active and reactive components of current:** $I_a=I\cos\phi$, $I_r=I\sin\phi$. The reactive part is also called wattless current.

## Power

:::derive
1. $p=vi=V_mI_m\sin\omega t\,\sin(\omega t-\phi)$
2. $=VI\cos\phi-VI\cos(2\omega t-\phi)$
3. The first term is the average; the second swings at twice the frequency
:::

:::result
$$P=VI\cos\phi=I^2R,\quad Q=VI\sin\phi=I^2X,\quad S=VI,\quad\bar S=\bar V\bar I^*$$
For an impedance load across $V$: $P=V^2R/\lvert Z\rvert^2$.
:::

With harmonics, only voltage and current of the **same** frequency give average power: $P=\sum V_kI_k\cos\phi_k$.

## Comparison table

| Measure | Sine, $V_m=325$ V | Use |
|---|---|---|
| peak | 325 V | insulation |
| RMS | 230 V | heating, ratings |
| average (rectified) | 207 V | rectifiers |
| peak to peak | 650 V | oscilloscope reading |

## Scaling table

| Change | Effect |
|---|---|
| frequency doubled | $X_L$ doubles, $X_C$ halves |
| voltage doubled, same impedance | current $\times2$, power $\times4$ |
| pf halved at same load kW | current doubles, line loss $\times4$ |

## Worked numericals

**1.** <span class="tag">PSC / KSEB</span> Practice. $v=141.4\sin(628t-30^\circ)$. RMS value, frequency and phase.

:::answer
**Reference equation:** for $v=V_m\sin(\omega t+\phi)$:
$$V_{rms}=\frac{V_m}{\sqrt2},\qquad f=\frac{\omega}{2\pi}$$
1. $V_m=141.4$ V, so $V_{rms}=\dfrac{141.4}{1.414}=$ **100 V**.
2. $\omega=628$ rad/s, so $f=\dfrac{628}{2\pi}=$ **100 Hz**.
3. Phase $\phi=-30^\circ$: the voltage **lags** the reference $\sin\omega t$ by 30° (it reaches each point 30° later, i.e. $\dfrac{30}{360}\times10$ ms $=0.83$ ms later).
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. 230 V, 50 Hz across $R=40$ Ω in series with $X_L=30$ Ω. Current, power factor, active and reactive current.

:::answer
**Reference equations** (series $R$–$L$ circuit):
$$Z=\sqrt{R^2+X_L^2},\quad I=\frac VZ,\quad\cos\phi=\frac RZ,\quad I_a=I\cos\phi\ (\text{in phase}),\quad I_r=I\sin\phi\ (\text{in quadrature})$$
1. $Z=\sqrt{40^2+30^2}=\sqrt{2500}=$ **50 Ω**.
2. $I=\dfrac{230}{50}=$ **4.6 A**.
3. pf $=\dfrac{40}{50}=$ **0.8 lagging** ($\phi=36.87^\circ$, $\sin\phi=0.6$).
4. Active (in-phase) current $I_a=4.6\times0.8=$ **3.68 A**.
5. Reactive current $I_r=4.6\times0.6=$ **2.76 A**.
6. Check: $\sqrt{3.68^2+2.76^2}=4.6$ ✓. Powers: $P=I^2R=4.6^2\times40=846$ W, $Q=I^2X_L=635$ var.
:::

**3.** <span class="tag">GATE</span> Practice (NAT). $i=3+4\sqrt2\sin\omega t+12\sin3\omega t$. RMS value.

:::answer
**Reference equation** (rms of a non-sinusoidal wave: the squares of the rms values of the harmonics add, since sinusoids of different frequencies are orthogonal):
$$I_{rms}=\sqrt{I_0^2+\sum_h\left(\frac{I_{h,m}}{\sqrt2}\right)^2}$$
1. dc term: $I_0=3$ A, so $I_0^2=9$.
2. Fundamental: peak $4\sqrt2$, rms $=\dfrac{4\sqrt2}{\sqrt2}=4$ A, square $=16$.
3. Third harmonic: peak 12 A, rms $=\dfrac{12}{\sqrt2}=8.485$ A, square $=72$.
4. $I_{rms}=\sqrt{9+16+72}=\sqrt{97}=$ **9.85 A**.
:::

**4.** <span class="tag">PSC / KSEB</span> Practice. $Z=8-j6$ Ω on 100 V. Power.

:::answer
**Reference equations:**
$$I=\frac{V}{\lvert Z\rvert},\qquad P=I^2R=\frac{V^2R}{\lvert Z\rvert^2}$$
1. $\lvert Z\rvert=\sqrt{8^2+6^2}=10$ Ω, so $I=\dfrac{100}{10}=10$ A.
2. $P=I^2R=10^2\times8=$ **800 W**. (Using the other form: $\dfrac{100^2\times8}{100}=800$ W ✓.)
3. The reactance is negative (capacitive), so the current **leads** the voltage: pf $=0.8$ leading.
:::

**5.** <span class="tag">GATE</span> Practice (NAT). $v=100\sin\omega t+30\sin3\omega t$, $i=10\sin(\omega t-60^\circ)+3\sin(3\omega t)$. Average power.

:::answer
**Reference equation** (average power with harmonics: only harmonics of the *same order* in $v$ and $i$ contribute):
$$P=\sum_h\frac{V_{h,m}I_{h,m}}{2}\cos\phi_h,\qquad\phi_h=\theta_{v,h}-\theta_{i,h}$$
(Different orders give products that average to zero over a period.)

1. Fundamental: $V_1=100$ (phase 0), $I_1=10$ (phase $-60^\circ$). $\phi_1=0-(-60^\circ)=60^\circ$. $P_1=\dfrac{100\times10}{2}\cos60^\circ=500\times0.5=250$ W.
2. Third harmonic: $V_3=30$, $I_3=3$, both with phase 0, so $\phi_3=0$. $P_3=\dfrac{30\times3}2\cos0^\circ=45$ W.
3. $P=250+45=$ **295 W**.
:::

**6.** <span class="tag">IES</span> Practice. A half-wave rectified sine of peak 10 A flows. Readings of PMMC and moving-iron ammeters.

:::answer
**Reference equations** (half-wave rectified sine, peak $I_m$):
$$I_{avg}=\frac{I_m}{\pi},\qquad I_{rms}=\frac{I_m}{2}$$

- **Why.** $I_{avg}=\dfrac1{2\pi}\int_0^\pi I_m\sin\theta\,d\theta=\dfrac{2I_m}{2\pi}$.
- $I_{rms}^2=\dfrac1{2\pi}\int_0^\pi I_m^2\sin^2\theta\,d\theta=\dfrac{I_m^2}{4}$.

1. A PMMC meter responds to the **average** value: $\dfrac{10}\pi=$ **3.18 A**.
2. A moving-iron meter responds to the **rms** value (deflection $\propto i^2$): $\dfrac{10}{2}=$ **5 A**.
:::

**7.** <span class="tag">ISRO</span> Practice. A coil of resistance 12 Ω takes 5 A from a 100 V AC supply. Find its reactance.

:::answer
**Reference equations:** $Z=\dfrac{V}{I}$ and $Z^2=R^2+X^2$.

1. $\lvert Z\rvert=\dfrac{100}{5}=20$ Ω.
2. $X=\sqrt{Z^2-R^2}=\sqrt{20^2-12^2}=\sqrt{400-144}=\sqrt{256}=$ **16 Ω**.
3. (Check: the 12–16–20 triangle is 3–4–5 scaled by 4.)
:::

**8.** <span class="tag">PSC / KSEB</span> Practice. A load draws 10 A at 0.6 lag from 200 V. kVA, kW, kvar.

:::answer
**Reference equations:**
$$S=VI,\qquad P=S\cos\phi,\qquad Q=S\sin\phi$$
1. $S=200\times10=2000$ VA $=$ **2 kVA**.
2. $P=2\times0.6=$ **1.2 kW**.
3. $\sin\phi=\sqrt{1-0.36}=0.8$, so $Q=2\times0.8=$ **1.6 kvar**.
4. Check: $\sqrt{1.2^2+1.6^2}=2$ ✓.
:::

## Concept questions

**Why is RMS used for ratings?**

:::answer
**Reasoning with the definition.** The rms of a current is defined as the **dc value that produces the same heating** in a resistor over a period:
$$I_{rms}^2R\,T=\int_0^Ti^2R\,dt\ \Rightarrow\ I_{rms}=\sqrt{\frac1T\int_0^Ti^2\,dt}$$
1. Heating depends on $i^2R$, not on $i$, so the average of $i^2$ is what matters.
2. Equipment ratings (conductors, transformers, machines) are thermal limits. A rating in rms is therefore a thermal rating for any waveform, whether sine, square or distorted.
:::

**Why is a pure inductor's average power zero?**

:::answer

- **Reasoning with the equation.** For an ideal inductor, $v=L\dfrac{di}{dt}$.
- With $i=I_m\sin\omega t$, $v=\omega LI_m\cos\omega t$, so the instantaneous power is
$$p=vi=\omega LI_m^2\cos\omega t\sin\omega t=\frac{\omega LI_m^2}{2}\sin2\omega t$$
1. The average of $\sin2\omega t$ over a cycle is zero, so $P=0$.
2. Physically: in the first quarter-cycle the current rises and energy $\tfrac12Li^2$ is stored in the field; in the next quarter the current falls and the same energy returns to the source. The power oscillates at twice the supply frequency with amplitude $\dfrac{VI}{1}\sin\phi$ (the reactive power), and no net energy is used.
:::

**Why do different frequencies give no average power together?**

:::answer
**Reasoning with the algebra.** Take $v=V_1\sin\omega_1t$ and $i=I_2\sin\omega_2t$ with $\omega_1\ne\omega_2$:

$$vi=\frac{V_1I_2}{2}\Big[\cos(\omega_1-\omega_2)t-\cos(\omega_1+\omega_2)t\Big]$$
1. The product is the sum of two cosines at the difference and the sum frequencies.
2. Over a common period, each of these averages to zero, as long as $\omega_1\ne\omega_2$.
3. So the average power is non-zero only for terms where voltage and current have the **same** frequency. This is why harmonic powers add separately.
:::

**Why can the RMS of a sum not be found by adding RMS values?**

:::answer
**Reasoning with the definition.** $I_{rms}^2=\overline{(i_1+i_2)^2}=\overline{i_1^2}+\overline{i_2^2}+2\,\overline{i_1i_2}$.

1. If $i_1$ and $i_2$ have different frequencies (or are orthogonal), $\overline{i_1i_2}=0$, so $I_{rms}^2=I_1^2+I_2^2$ and $I_{rms}=\sqrt{I_1^2+I_2^2}$ (**not** $I_1+I_2$).
2. If they have the same frequency, the cross term depends on the phase: $I_{rms}^2=I_1^2+I_2^2+2I_1I_2\cos\theta$, which gives $I_1+I_2$ only when they are in phase.
3. Example: $3$ A and $4$ A rms at different frequencies give $5$ A, not 7 A.
:::
