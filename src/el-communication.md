# Communication basics
One chapter: amplitude modulation, angle modulation, pulse modulation and PCM, noise and receivers, random signals, then key points and worked questions.

## 1. Amplitude modulation and the AM family <span class="tag">GATE</span> <span class="tag">IES</span>

Shifting audio to a high frequency gives a practical antenna length (about $\lambda/4$), longer range, and many stations in one medium (frequency-division multiplexing).

{{fig:amwave|An amplitude-modulated carrier with its envelope.}}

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

| Type | Bandwidth | Power sent | Detection | Use |
|---|---|---|---|---|
| DSB with carrier | $2f_m$ | $P_c(1+m^2/2)$, efficiency at most 33 % | envelope | broadcast |
| DSB-SC | $2f_m$ | sidebands only | synchronous (coherent) | stereo, colour |
| SSB | $f_m$ | one sideband | synchronous | point-to-point |
| VSB | slightly above $f_m$ | one sideband plus a trace | | television picture |

- **Modulators:** square-law ($i=av+bv^2$ from a diode or FET), switching, balanced (suppresses the carrier).
- **Envelope detector:** $1/f_c\ll RC$, and to avoid **diagonal clipping**
$$RC\le\frac{\sqrt{1-m^2}}{m\,\omega_m}$$
Too large an $RC$ cannot follow the falling envelope; too small leaves carrier ripple. $m>1$ (over-modulation) also distorts.

## 2. Angle modulation

FM: frequency deviation $\Delta f=k_fA_m$, index $\beta=\Delta f/f_m$, Carson bandwidth $2(\Delta f+f_m)$. PM: phase follows the message. Integrating the message and then phase modulating gives FM (indirect, Armstrong method); a VCO gives direct FM.

| | narrowband ($\beta\ll1$) | wideband |
|---|---|---|
| bandwidth | $2f_m$ | $2(\beta+1)f_m$ (Carson) |
| sidebands | one pair | infinitely many, amplitudes are Bessel functions $J_n(\beta)$ |

Total FM power stays $A_c^2/2$. Wideband FM is made directly (reactance modulator, VCO) or indirectly (Armstrong: narrowband then frequency multiplication, which multiplies $\Delta f$). **Pre-emphasis** boosts high audio frequencies before modulation and **de-emphasis** restores them after, because FM noise rises with frequency (time constant 50 or 75 µs).

A **PLL** (phase detector, low-pass filter, VCO) demodulates FM. A first-order loop has a steady phase error and ties gain to bandwidth; a second-order loop with an integrating filter can set them separately and track a frequency step with zero phase error.

## 3. Pulse modulation, PCM and multiplexing

PAM varies amplitude, PWM width, PPM position. PCM samples, **quantises** and codes.

{{fig:pcmstair|Sampling and quantising a signal.}}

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

- **Delta modulation** sends one bit per sample: step up or down. **Slope overload** is avoided if $\Delta f_s\ge\max\lvert dm/dt\rvert$, so for a sine $A_m\le\Delta f_s/2\pi f_m$. Too large a step gives granular noise; adaptive DM varies the step.
- **TDM** shares time (needs synchronisation); **FDM** shares frequency (needs guard bands).

## 4. Noise and receivers

{{fig:noisechain|A cascade of three stages.}}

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

### Superheterodyne receiver <span class="tag">IES</span>

RF amplifier → mixer with local oscillator → IF amplifier → detector → audio amplifier. All tuning is done at the front; the gain and selectivity come from the fixed IF (455 kHz for AM, 10.7 MHz for FM).

:::result
$$f_{LO}=f_s+f_{IF},\qquad f_{image}=f_s+2f_{IF},\qquad\alpha=\sqrt{1+Q^2\rho^2},\quad\rho=\frac{f_{im}}{f_s}-\frac{f_s}{f_{im}}$$
:::

The oscillator is kept above the signal so the tuning capacitor needs a smaller range. Image rejection is done before the mixer.

## 5. Random signals and the matched filter <span class="tag">GATE</span> <span class="tag">IES</span>

- **Matched filter:** $h(t)=s(T-t)$; maximum output SNR $=2E/N_0$, depending only on signal energy, not shape.
- Random signal: mean² is the d.c. power, variance the a.c. power; total power $=R(0)=\int S(f)df$. Autocorrelation and power spectral density are a Fourier pair.
- Noise across an $RC$ circuit: $v_{rms}=\sqrt{kT/C}$, independent of $R$. Open-circuit resistor noise $\sqrt{4kTBR}$.
- **Central limit theorem:** a sum of many independent random quantities tends to Gaussian.

## Key points

- AM: bandwidth $2f_m$, power $P_c(1+m^2/2)$; SSB uses $f_m$.
- FM bandwidth $\approx2(\Delta f+f_m)$; power constant.
- Superheterodyne image $=f_s+2f_{IF}$ (high-side oscillator).
- Nyquist rate $2f_m$. PCM rate $nf_s$; each extra bit adds about 6 dB.
- Capacity $C=B\log_2(1+S/N)$.

## Past exam questions (worked)

<span class="tag">IES 2012</span> Antenna current is 8 A unmodulated and 8.93 A modulated by one tone. Find the depth of modulation, and the current at 80%.

:::answer
**Reference equations** (single-tone AM, modulation index $m$): the total transmitted power, and so the antenna current at fixed resistance, rises with modulation:
$$P_t=P_c\left(1+\frac{m^2}2\right)\ \Rightarrow\ I_t=I_c\sqrt{1+\frac{m^2}2}$$
**Why.** The carrier carries $P_c$ and the two sidebands carry $\dfrac{m^2}{4}P_c$ each; $P=I^2R$ with the same $R$.

1. Solve for $m$: $\left(\dfrac{I_t}{I_c}\right)^2=1+\dfrac{m^2}2\Rightarrow m=\sqrt{2\left[\left(\dfrac{I_t}{I_c}\right)^2-1\right]}$.
2. $\dfrac{8.93}{8}=1.1163$; squared $=1.2461$.
3. $m=\sqrt{2\times0.2461}=\sqrt{0.4922}=$ **0.701** (70 %).
4. At $m=0.8$: $1+\dfrac{0.64}2=1.32$.
5. $I_t=8\sqrt{1.32}=8\times1.1489=$ **9.19 A**.
:::

<span class="tag">IES 2010</span> RF amplifier: NF 9 dB, gain 15 dB; mixer: NF 20 dB, gain 10 dB; IF amplifier: NF 10 dB. Find the overall noise figure.

:::answer
**Reference equation** (Friis formula for a cascade, **ratios not dB**):
$$F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}$$
**Why.** The noise of a later stage is divided by the gain that precedes it, so the first stage dominates.

1. Convert from dB: $F_1=10^{0.9}=7.943$, $G_1=10^{1.5}=31.62$; $F_2=10^{2.0}=100$, $G_2=10^{1.0}=10$; $F_3=10^{1.0}=10$.
2. $\dfrac{F_2-1}{G_1}=\dfrac{99}{31.62}=3.131$.
3. $\dfrac{F_3-1}{G_1G_2}=\dfrac{9}{316.2}=0.0285$.
4. $F=7.943+3.131+0.0285=11.10$.
5. In dB: $10\log_{10}11.10=$ **10.45 dB**.
:::

## Interview questions

:::answer
- **Why modulate?** (i) An efficient antenna needs a size of about $\lambda/4$; for a 5 kHz audio signal $\lambda=60$ km, so impractical, while a 1 MHz carrier needs only 75 m. (ii) Many stations would overlap in the same band; each takes its own carrier frequency (frequency-division multiplexing). (iii) Higher frequencies propagate better (and can carry more bandwidth).
- **Why is FM less noisy than AM?** Noise adds mainly to the **amplitude** of a signal. FM carries the information in the frequency, so a limiter can strip the amplitude variations. In addition, the deviation ratio gives a noise improvement of $3\beta^2$ in power over AM (above the FM threshold), at the cost of bandwidth, $B\approx2(\Delta f+f_m)$ (Carson's rule).
- **Nyquist rate?** $f_s=2f_{max}$ (twice the highest frequency in the signal): below it, aliasing makes the frequencies indistinguishable.
:::
