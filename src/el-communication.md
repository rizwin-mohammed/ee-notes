# Communication basics

## Amplitude modulation

:::derive AM power
1. $s=A_c(1+m\cos\omega_mt)\cos\omega_ct$
2. Expand: one carrier and two sidebands
3. Each sideband amplitude $=mA_c/2$
4. Power goes as amplitude squared
5. $P_t=P_c(1+m^2/4+m^2/4)$
:::

:::result
$$P_t=P_c\left(1+\frac{m^2}2\right),\quad I_t=I_c\sqrt{1+\frac{m^2}2},\quad\eta=\frac{m^2}{2+m^2}$$
:::

For several tones $m^2=\sum m_k^2$. DSB-SC drops the carrier (made with a **balanced modulator**, e.g. matched FETs); SSB also drops one sideband, halving bandwidth.

## Angle modulation

FM: frequency deviation $\Delta f=k_fA_m$, index $\beta=\Delta f/f_m$, Carson bandwidth $2(\Delta f+f_m)$. PM: phase follows the message. Integrating the message and then phase modulating gives FM (indirect, Armstrong method); a VCO gives direct FM.

A **PLL** (phase detector, low-pass filter, VCO) demodulates FM. A first-order loop has a steady phase error and ties gain to bandwidth; a second-order loop with an integrating filter can set them separately and track a frequency step with zero phase error.

## Pulse modulation and PCM

PAM varies amplitude, PWM width, PPM position. PCM samples, **quantises** and codes.

:::derive
1. $f_s$ samples per second, $n$ bits each: $R_b=nf_s$
2. Step size: $\Delta=2V_m/2^n$
3. Noise power $=\Delta^2/12$
4. Sine signal power $=V_m^2/2$
5. Ratio $=1.5\times4^n$, that is $6.02n+1.76$ dB
:::

:::result
$$R_b=n f_s,\qquad \text{SQNR}\approx6.02n+1.76\text{ dB},\qquad\text{error}\in[-\Delta/2,\Delta/2]$$
:::

**Companding** (µ-law, A-law) gives small signals finer steps, so SNR is nearly uniform. TDM bit rate = channels × $f_s$ × bits, plus framing.

## Noise and receivers

:::derive
1. Stage 1 noise referred to input: $F_1kTB$
2. Stage 2 adds $(F_2-1)kTB$, divided by $G_1$
3. Stage 3 adds $(F_3-1)kTB$, divided by $G_1G_2$
4. Add all three
5. So the first stage dominates
:::

:::result Noise figure and Friis formula
$$F=\frac{SNR_i}{SNR_o},\qquad F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}$$
:::

Gains and noise figures must be **ratios**, not dB. Thermal noise power $=kTB$; noise temperature $T_e=(F-1)T_0$. Superheterodyne: IF 455 kHz for AM, image frequency $f_s+2f_{IF}$.

## Key points

- AM: bandwidth $2f_m$, power $P_c(1+m^2/2)$; SSB uses $f_m$.
- FM bandwidth $\approx2(\Delta f+f_m)$; power constant.
- Superheterodyne image $=f_s+2f_{IF}$ (high-side oscillator).
- Nyquist rate $2f_m$. PCM rate $nf_s$; each extra bit adds about 6 dB.
- Capacity $C=B\log_2(1+S/N)$.

## Past exam questions (worked)

<span class="tag">IES 2012</span> Antenna current is 8 A unmodulated and 8.93 A modulated by one tone. Find the depth of modulation, and the current at 80%.

:::answer
$m=\sqrt{2\left((8.93/8)^2-1\right)}=0.701$. At 0.8: $8\sqrt{1.32}=9.19$ A.
:::

<span class="tag">IES 2010</span> RF amplifier: NF 9 dB, gain 15 dB; mixer: NF 20 dB, gain 10 dB; IF amplifier: NF 10 dB. Find the overall noise figure.

:::answer
$F=7.94+\dfrac{99}{31.6}+\dfrac{9}{316}=11.1$, or **10.45 dB**.
:::

## Interview questions

:::answer
- Why modulate? Practical antenna size and channel separation.
- Why is FM less noisy than AM? Noise mainly disturbs amplitude, which a limiter removes.
- Nyquist rate? Twice the highest signal frequency.
:::
