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
Moving iron and electrodynamometer: true RMS. PMMC: average, **including** DC and zero for pure AC. Rectifier-type: average of the rectified wave, scaled by 1.11, so wrong on non-sinusoids.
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
100 V, 100 Hz, lagging the reference by $30^\circ$.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. 230 V, 50 Hz across $R=40$ Ω in series with $X_L=30$ Ω. Current, power factor, active and reactive current.

:::answer
$Z=50$ Ω, $I=4.6$ A, pf 0.8 lag, $I_a=3.68$ A, $I_r=2.76$ A.
:::

**3.** <span class="tag">GATE</span> Practice (NAT). $i=3+4\sqrt2\sin\omega t+12\sin3\omega t$. RMS value.

:::answer
$\sqrt{9+16+72}=9.85$ A.
:::

**4.** <span class="tag">PSC / KSEB</span> Practice. $Z=8-j6$ Ω on 100 V. Power.

:::answer
$100^2\times8/100=800$ W, leading.
:::

**5.** <span class="tag">GATE</span> Practice (NAT). $v=100\sin\omega t+30\sin3\omega t$, $i=10\sin(\omega t-60^\circ)+3\sin(3\omega t)$. Average power.

:::answer
$\tfrac12(100)(10)(0.5)+\tfrac12(30)(3)=250+45=295$ W.
:::

**6.** <span class="tag">IES</span> Practice. A half-wave rectified sine of peak 10 A flows. Readings of PMMC and moving-iron ammeters.

:::answer
PMMC $10/\pi=3.18$ A; moving iron $10/2=5$ A.
:::

**7.** <span class="tag">ISRO</span> Practice. A coil of resistance 12 Ω takes 5 A from a 100 V AC supply. Find its reactance.

:::answer
$Z=20$ Ω, $X=\sqrt{400-144}=16$ Ω.
:::

**8.** <span class="tag">PSC / KSEB</span> Practice. A load draws 10 A at 0.6 lag from 200 V. kVA, kW, kvar.

:::answer
2, 1.2, 1.6.
:::

## Concept questions

**Why is RMS used for ratings?**

:::answer
Heating depends on $i^2R$, so equal RMS means equal heating whatever the shape.
:::

**Why is a pure inductor's average power zero?**

:::answer
It stores energy in one quarter cycle and returns it in the next.
:::

**Why do different frequencies give no average power together?**

:::answer
Their product is itself a sinusoid, which averages to zero over a common period.
:::

**Why can the RMS of a sum not be found by adding RMS values?**

:::answer
Orthogonal components add in squares, not directly.
:::
