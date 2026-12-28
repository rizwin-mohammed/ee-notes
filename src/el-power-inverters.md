# Power electronics: inverters

An inverter produces AC from a DC source. The output amplitude comes from the DC link (or from PWM) and the output frequency is set by the switching sequence. Devices: [devices and thyristors](el-power-devices.html); DC–DC stage: [choppers](el-power-choppers.html).

## 1. Single-phase voltage-source inverters

{{fig:pe_inv1ph|Square-wave output of a full-bridge inverter, with its harmonic spectrum.}}

**Half-bridge:** two switches and a split DC source (two capacitors, each $V_s/2$). Output is $\pm V_s/2$. **Full bridge:** four switches, output $\pm V_s$. Each switch has an antiparallel **feedback diode** that carries the load current when the load is inductive and the current has not yet reversed.

:::derive Fourier series of the square wave
1. The wave $v_o=\pm V_s$ (full bridge) is odd with half-wave symmetry, so only odd sine terms remain: $v_o=\sum_{n=1,3,5}b_n\sin n\omega t$.
2. $b_n=\dfrac2\pi\displaystyle\int_0^\pi V_s\sin n\omega t\,d(\omega t)=\dfrac{2V_s}{\pi}\left[-\dfrac{\cos n\omega t}n\right]_0^\pi=\dfrac{2V_s}{n\pi}(1-\cos n\pi)$.
3. For odd $n$, $\cos n\pi=-1$: $b_n=\dfrac{4V_s}{n\pi}$.
4. RMS of the fundamental: $V_1=\dfrac{4V_s}{\sqrt2\pi}=0.9V_s$. RMS of the whole wave: $V_s$ (the square of $\pm V_s$ is always $V_s^2$).
5. Total harmonic distortion: $\text{THD}=\dfrac{\sqrt{V_{rms}^2-V_1^2}}{V_1}=\sqrt{\dfrac1{0.81}-1}=0.483$.
6. For the half-bridge replace $V_s$ by $V_s/2$ everywhere.
:::

:::answer
**Reference equations** (single-phase full-bridge, square wave $\pm V_s$): rms fundamental $V_1=\dfrac{4V_s}{\pi\sqrt2}=0.9V_s$; harmonic $n$ (odd only) $V_n=\dfrac{V_1}{n}$. Why: the Fourier series of a square wave of amplitude $V_s$ is $\dfrac{4V_s}{\pi}\sum\dfrac{\sin n\omega t}{n}$ ($n$ odd).

Data: $V_s=230$ V, $f=50$ Hz.

1. $V_1=\dfrac{4\times230}{\pi\sqrt2}=\dfrac{920}{4.443}=\mathbf{207}$ V.
2. Third harmonic $=\dfrac{207}{3}=\mathbf{69}$ V at $3\times50=150$ Hz.
3. Fifth harmonic $=\dfrac{207}{5}=\mathbf{41}$ V at 250 Hz.
4. Check: the total rms is $V_s=230$ V and $V_1/V_s=0.9$ (90 %) ✓.
:::

:::derive Load current with an R–L load
1. The fundamental current is $I_1=\dfrac{V_1}{\sqrt{R^2+(\omega L)^2}}$ at lagging angle $\phi_1=\tan^{-1}(\omega L/R)$. The $n$th harmonic current is $I_n=\dfrac{V_n}{\sqrt{R^2+(n\omega L)^2}}$: the inductor reduces the harmonics by $n$.
2. When the load is inductive, the current is still positive when the voltage reverses. This current flows back to the source through the **feedback diodes** (energy returns to the DC link) until it falls to zero and reverses through the other switch pair. So the switches in an inverter with an inductive load conduct for less than 180°, and the diodes for the rest.
3. In steady state the output current starts the half cycle at $-I_0$ and ends at $+I_0$, with $I_0=\dfrac{V_s}R\dfrac{1-e^{-T/2\tau}}{1+e^{-T/2\tau}}$ for a full bridge (solving the exponential response over half a period and matching the end values).
:::

## 2. Load-commutated and series inverters

A thyristor inverter needs a commutation circuit. In the **series inverter** an underdamped $R$–$L$–$C$ load in series with the SCRs makes the current oscillate and fall to zero by itself, which turns the SCR off.

:::derive Series inverter: conditions and frequency limit
1. The loop is a series $RLC$ driven by $V_s$. The current is $i=\dfrac{V_s}{\omega_rL}e^{-\alpha t}\sin\omega_rt$ with $\alpha=\dfrac R{2L}$ and $\omega_r=\sqrt{\dfrac1{LC}-\dfrac{R^2}{4L^2}}$.
2. This needs the circuit to be underdamped: $R<2\sqrt{L/C}$.
3. The current crosses zero at $\omega_rt=\pi$, so each SCR conducts for $t_{on}=\pi/\omega_r$. Then it must stay off for $t_q$ before the other SCR conducts.
4. Each SCR carries one half-sine of length $\pi/\omega_r$ and then a dead time $t_d\ge t_q$ must pass before the other SCR fires, so the output period is $T_o=2\left(\dfrac\pi{\omega_r}+t_d\right)$.
5. Therefore $f_o=\dfrac1{T_o}<\dfrac{\omega_r}{2\pi}=f_r$: the output frequency must be below the resonant frequency (the load current is then discontinuous, and the output is roughly sinusoidal when $f_o$ is near $f_r$).
:::

The **auxiliary commutated (McMurray) inverter** uses an extra LC branch and auxiliary SCRs to force-commutate the main SCRs and is used at high power; the details follow the voltage-commutated principle in the [chopper page](el-power-choppers.html).

## 3. Three-phase voltage-source inverter

Six switches $S_1\ldots S_6$ in three legs. Each leg's two switches are never on together (that would short the DC link).

{{fig:pe_inv3ph|Switch conduction in the 180° and 120° modes. Each bar is the interval for which a switch conducts, shifted by 120° from phase to phase.}}

:::derive Output voltages in the 180° mode
1. At every instant three switches conduct: either two upper and one lower, or one upper and two lower. With a star load of $R$ per phase, two phases are in parallel ($R/2$) and in series with the third ($R$): total $\dfrac{3R}2$.
2. DC-link current $=\dfrac{V_s}{3R/2}=\dfrac{2V_s}{3R}$. The lone phase carries all of it, so its voltage is $\dfrac{2V_s}3$; the other two carry half each, $\dfrac{V_s}3$.
3. Over half a cycle the phase-a voltage takes the values $\dfrac{V_s}3,\ \dfrac{2V_s}3,\ \dfrac{V_s}3$, each for $60^\circ$ (six-step wave).
4. Mean square over the half cycle: $V_{ph}^2=\dfrac13\left[\dfrac{V_s^2}9+\dfrac{4V_s^2}9+\dfrac{V_s^2}9\right]=\dfrac{2V_s^2}9$, so $V_{ph}=\dfrac{\sqrt2}3V_s=0.471V_s$.
5. Line voltage $v_{ab}$ is $+V_s$ for $60^\circ$, the six states in sequence give $V_s,\,V_s,\,0,\,-V_s,\,-V_s,\,0$ (each $60^\circ$): a $120^\circ$-wide pulse of height $\pm V_s$ per half cycle. $V_L^2=\dfrac46V_s^2$, so $V_L=0.816V_s=\sqrt3V_{ph}$ ✓.
6. Harmonics: the $n$th harmonic of the line voltage has peak $\dfrac{4V_s}{n\pi}\sin\dfrac{n\pi}3$ for odd $n$, which vanishes for triplen $n=3,9,\ldots$. Fundamental rms $V_{L1}=\dfrac{4V_s}{\sqrt2\pi}\sin60^\circ=0.78V_s$.
:::

:::result Concept: 180° vs 120°
| | 180° | 120° |
|---|---|---|
| devices conducting | 3 at a time | 2 at a time |
| line voltage rms | $0.816V_s$ | $0.707V_s$ |
| phase voltage rms | $0.471V_s$ | $0.408V_s$ |
| fundamental line rms | $0.78V_s$ | $0.675V_s$ |
| dead time between legs | needed (risk of shoot-through) | built in (60° gap) |
| utilisation | better | poorer |
:::

:::answer
**Reference equations** (3-φ bridge, 180° conduction, supply $V_s$): rms line voltage $V_L=\sqrt{\dfrac23}\,V_s=0.8165V_s$; phase voltage $V_{ph}=\dfrac{V_L}{\sqrt3}=\dfrac{\sqrt2}{3}V_s=0.4714V_s$; fundamental rms line voltage $V_{L1}=\dfrac{\sqrt6}{\pi}V_s=0.78V_s$. Why: each phase voltage is a six-step waveform whose rms is $V_s\sqrt{\dfrac29}$, and the Fourier fundamental has amplitude $\dfrac{2}{\pi}V_s$ (phase) $\to\dfrac{2\sqrt3}{\pi}V_s$ peak (line).

Data: $V_s=400$ V.

1. $V_L=0.8165\times400=\mathbf{326.6}$ V.
2. $V_{ph}=\dfrac{326.6}{\sqrt3}=\mathbf{188.6}$ V.
3. $V_{L1}=0.78\times400=\mathbf{312}$ V.
4. Check: $\dfrac{312}{326.6}=0.955$, so the fundamental is $95.5\%$ of the total rms, the rest being the $6k\pm1$ harmonics ✓.
:::

## 4. PWM inverters

{{fig:pe_pwm|Sinusoidal PWM.}}

The square wave has large low-order harmonics that are hard to filter. In **PWM** the switching is much faster than the output frequency and the pulse widths vary, which pushes the harmonics up to the carrier frequency.

:::derive Single-pulse PWM
1. Each half cycle has one pulse of angular width $\delta$ centred at $\pi/2$ (so $\delta=\pi$ gives the square wave).
2. $b_n=\dfrac2\pi\displaystyle\int_{(\pi-\delta)/2}^{(\pi+\delta)/2}V_s\sin n\theta\,d\theta=\dfrac{4V_s}{n\pi}\sin\dfrac{n\pi}2\sin\dfrac{n\delta}2$.
3. The rms output: $V_o=\sqrt{\dfrac2{2\pi}\int V_s^2d\theta}=V_s\sqrt{\dfrac\delta\pi}$.
4. Setting $\delta=120^\circ$ makes $\sin(3\delta/2)=\sin180^\circ=0$: the third harmonic is gone. Output voltage control comes from changing $\delta$.
:::

- **Multiple-pulse PWM:** $p$ pulses per half cycle, each of width $\delta$: output rms $V_o=V_s\sqrt{\dfrac{p\delta}\pi}$. The lowest harmonic order rises to $2p\pm1$.
- **Sinusoidal PWM:** the pulse width follows a sine reference, compared with a triangular carrier of frequency $f_c$. The modulation index is $M=A_r/A_c$. In the linear range ($M\le1$) the fundamental peak is $MV_s$; the dominant harmonics are near $f_c$ and its multiples; for $M>1$ (overmodulation) the output approaches the square wave ($4V_s/\pi=1.273V_s$ peak).

## 5. Current-source inverters (CSI) and ASCI

In a **current-source inverter** a large inductor makes the DC-link current constant, so the **current** (not the voltage) is the square wave. It is naturally short-circuit proof (the current is controlled) and regenerates simply (reverse the DC-link voltage). The **auto-sequential commutated inverter (ASCI)** is a thyristor CSI in which commutation capacitors and series diodes transfer the current from one phase to the next in sequence; its drawbacks are that the load must be a motor with good matching of the capacitor value (the commutation depends on the load) and that the output voltage has spikes.

| Feature | VSI | CSI |
|---|---|---|
| DC link | large capacitor | large inductor |
| output voltage | square (set by DC link) | follows the load |
| output current | follows the load | square (set by DC link) |
| short-circuit at the output | dangerous | protected |
| regeneration | needs a bridge reversal | reverse the link voltage |

## 6. Practice

**1.** What is the rms fundamental voltage of a single-phase full-bridge inverter with $V_s=100$ V?

:::answer
**Reference equation** (square-wave output $\pm V_s$ of the full bridge: the fundamental has peak $\dfrac{4V_s}\pi$):
$$V_{o1,rms}=\frac{4V_s}{\pi\sqrt2}=0.9\,V_s$$
1. $V_{o1,rms}=0.9\times100=$ **90 V**.
:::

**2.** A series-inverter load has $R=10\ \Omega$, $L=0.1$ mH, $C=1\ \mu$F. Is it underdamped? Find the resonant frequency.

:::answer
**Reference conditions** (series $RLC$ load): underdamped (oscillatory) if $R<2\sqrt{L/C}$; the ringing frequency is
$$\omega_r=\sqrt{\frac1{LC}-\frac{R^2}{4L^2}}$$
1. $\sqrt{L/C}=\sqrt{\dfrac{10^{-4}}{10^{-6}}}=10\ \Omega$, so $2\sqrt{L/C}=20\ \Omega>R=10\ \Omega$: **underdamped** ✓.
2. $\dfrac1{LC}=\dfrac1{10^{-4}\times10^{-6}}=10^{10}$; $\dfrac{R^2}{4L^2}=\dfrac{100}{4\times10^{-8}}=2.5\times10^9$.
3. $\omega_r=\sqrt{7.5\times10^9}=$ **$8.66\times10^4$ rad/s**.
4. $f_r=\dfrac{\omega_r}{2\pi}=$ **13.8 kHz**.
:::

**3.** Which harmonics does the six-step three-phase inverter's line voltage contain?

:::answer
**Reasoning.** In the six-step (180° conduction) inverter the phase voltage is a square-like wave with only odd harmonics.

1. The harmonic orders present are $n=6k\pm1$: 5, 7, 11, 13, ...
2. The triplens (3, 9, 15) are equal in phase in all three phases, so they cancel in the line voltage ($v_{ab}=v_a-v_b$) and in a balanced load without a neutral.
3. The amplitude of the $n$th is $\dfrac1n$ of the fundamental.
:::

**4.** At what pulse width does single-pulse PWM remove the third harmonic?

:::answer
**Reference equation** (single pulse of width $\delta$ centred in each half-cycle, $\pm V_s$): the $n$th harmonic is
$$V_n=\frac{4V_s}{n\pi}\sin\frac{n\delta}2$$
1. The third harmonic vanishes when $\sin\dfrac{3\delta}2=0\Rightarrow\dfrac{3\delta}{2}=180^\circ$.
2. $\delta=$ **120°**. (The fundamental, $\sin60^\circ=0.866$ of its maximum, is somewhat reduced.)
:::

## Key points

- Full bridge: $V_1=0.9V_s$ (rms), harmonics $1/n$ of the fundamental, THD 48 %.
- 3-φ 180°: $V_L=0.816V_s$; 120°: $0.707V_s$; line voltage has no triplen harmonics.
- Single-pulse PWM $V_o=V_s\sqrt{\delta/\pi}$; $\delta=120^\circ$ kills the third.
- SPWM: $M=A_r/A_c$, fundamental $=MV_s$.
- Series inverter: underdamped, $f_o<f_r$.
