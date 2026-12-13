# Signals and digital signal processing

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $x(t)$, $x[n]$ | continuous and discrete signals |
| $u$, $\delta$ | unit step, impulse |
| $h$, $H$ | impulse response, transfer function |
| $\omega$; $\Omega$ | rad/s; rad/sample |
| $T_0$, $\omega_0=2\pi/T_0$ | period and fundamental frequency |
| $f_s$, $N$ | sampling frequency, DFT length |
| ROC | region of convergence |

## The idea first

Any signal can be built from simple pieces: shifted impulses or complex exponentials. A linear time-invariant system treats each piece the same way, so knowing its response to one impulse, or to every frequency, tells you its response to anything.

## Signals and systems

Energy signal: finite energy. Power signal: finite average power. $x(at+b)$: shift first, then scale. $\delta(at)=\delta(t)/|a|$, $\int x(t)\delta(t-t_0)dt=x(t_0)$.

An **LTI system** is fully described by $h(t)$:

$$y=x*h,\qquad\text{causal: }h(t)=0\ (t<0),\qquad\text{BIBO stable: }\int|h|\,dt<\infty$$

## Fourier series and transform

Continuous-time Fourier series (CTFS) and transform (CTFT).

$$x(t)=\sum c_ke^{jk\omega_0t},\qquad c_k=\frac1T\int_Tx(t)e^{-jk\omega_0t}dt$$

Even signal: cosines only. Odd: sines only. Half-wave symmetry: odd harmonics only.

| Property | Time | Frequency |
|---|---|---|
| Shift | $x(t-t_0)$ | $e^{-j\omega t_0}X$ |
| Modulation | $x\,e^{j\omega_0t}$ | $X(\omega-\omega_0)$ |
| Convolution | $x*h$ | $XH$ |
| Differentiation | $dx/dt$ | $j\omega X$ |
| Scaling | $x(at)$ | $X(\omega/a)/\lvert a\rvert$ |

Rectangular pulse ↔ sinc.

## Sampling

:::derive
1. Sampling multiplies $x(t)$ by an impulse train
2. The spectrum then repeats every $f_s$
3. The copy at $f_s$ reaches down to $f_s-f_{max}$
4. No overlap needs $f_s-f_{max}>f_{max}$
5. So $f_s>2f_{max}$
:::

:::result
$f_s>2f_{max}$ (Nyquist). Below this, frequency $f$ appears at $|f-kf_s|$ (aliasing).
:::

Anti-alias filter before sampling. Quantisation SNR for a full-scale sine $=6.02n+1.76$ dB.

## Z-transform

Causal signals: ROC outside the outermost pole. LTI system stable when the ROC contains the unit circle; causal and stable when all poles are inside it.

## DFT and FFT

$$X[k]=\sum_{n=0}^{N-1}x[n]W_N^{kn},\qquad W_N=e^{-j2\pi/N}$$

Resolution $f_s/N$. Product of DFTs gives **circular** convolution; zero-pad to $N\ge L+M-1$ for linear.

:::derive Radix-2 decimation in time
1. Split $x[n]$ into even and odd samples
2. Take $N/2$-point DFTs $E[k]$ and $O[k]$
3. $X[k]=E[k]+W_N^kO[k]$
4. $X[k+N/2]=E[k]-W_N^kO[k]$
5. Repeat on each half
:::

:::result
Complex multiplications: DFT $N^2$, FFT $\tfrac N2\log_2N$.
:::

## Digital filters

| | FIR | IIR |
|---|---|---|
| Feedback | none | yes |
| Stability | always | must check poles |
| Linear phase | possible (symmetric coefficients) | not exactly |
| Order for sharp cut-off | high | low |

**FIR design:** windows (rectangular, Hanning, Hamming, Blackman, Kaiser): smoother window means lower side lobes but wider transition. **IIR design:** from analog Butterworth or Chebyshev by impulse invariance ($z=e^{sT}$, aliases) or **bilinear transform**

$$s=\frac2T\frac{1-z^{-1}}{1+z^{-1}},\qquad\Omega=\frac2T\tan\frac\omega2$$

No aliasing, but frequency is warped, so pre-warp the cut-off.

## Basic signals

{{fig:signals|Step, ramp, impulse and gate.}}

| Signal | Definition |
|---|---|
| Unit step $u(t)$ | 1 for $t\ge0$, else 0 |
| Ramp $r(t)$ | $t\,u(t)$ |
| Gate $A\,\text{rect}(t/T)$ | $A$ for $\lvert t\rvert<T/2$, else 0 |
| Impulse $\delta(t)$ | zero for $t\ne0$, unit area |
| Signum | $+1$ for $t>0$, $-1$ for $t<0$; $\text{sgn}\,t=2u(t)-1=u(t)-u(-t)$ |
| Step sequence $u[n]$ | 1 for $n\ge0$ |
| Kronecker $\delta[n]$ | 1 at $n=0$, else 0 |

**Impulse properties:** even, $\delta(-t)=\delta(t)$; scaling $\delta(at)=\delta(t)/\lvert a\rvert$; product $x(t)\delta(t-t_0)=x(t_0)\delta(t-t_0)$; sifting $\int_{t_1}^{t_2}x(t)\delta(t-t_0)dt=x(t_0)$ if $t_0$ lies inside, else 0.

## Transformations

Shift $x(t-t_0)$, scale $x(at)$, reverse $x(-t)$. For $x(at-b)$: **shift first, then scale** (and reverse). The same order works for sequences, where scaling can discard samples.

## Energy and power signals

$$E=\int_{-\infty}^{\infty}\lvert x\rvert^2dt,\qquad P=\lim_{T\to\infty}\frac1{2T}\int_{-T}^{T}\lvert x\rvert^2dt$$

- Energy signal: finite $E$, so $P=0$. Power signal: finite non-zero $P$, so $E=\infty$.
- Shortcuts: a bounded signal dying to zero fast enough is usually an energy signal ($e^{-t}u(t)$); constant amplitude for infinite time gives a power signal; every bounded periodic signal is a power signal; finite length and finite amplitude gives an energy signal; power + energy signal = power signal.
- Unbounded growth: neither. $\delta(t)$ is neither; $\delta[n]$ is an energy signal.
- Dying to zero is not enough on its own: $u(t-1)/\sqrt t$ has infinite energy and zero power.

## Even, odd, periodic, causal

$x_e=\tfrac12[x(t)+x(-t)]$, $x_o=\tfrac12[x(t)-x(-t)]$.

**Sum of periodic signals:** periodic if every ratio $T_1/T_2$, $T_1/T_3$… is rational. Then $T=\text{LCM of the denominators}\times T_1$. Equivalently $\omega_0=$ HCF of the angular frequencies. Example: $\omega=18\pi$ and $12\pi$ give $\omega_0=6\pi$ and $T=\tfrac13$ s.

**Discrete:** $\cos\Omega n$ is periodic only if $\Omega/2\pi=m/N$ is rational; $N$ is the period (lowest terms).

A causal signal is zero for $t<0$.

## Testing a system

| Property | Test |
|---|---|
| Linear | additivity and scaling: $\alpha x_1+\beta x_2\to\alpha y_1+\beta y_2$ |
| Time invariant | response to $x(t-t_0)$ equals $y(t-t_0)$ |
| Causal | output never needs a future input: compare the argument **inside** $x(\cdot)$ with $t$ |
| Static | no memory; dynamic needs stored values |
| Stable (BIBO) | bounded input gives bounded output |

Operations on the input that break linearity: log, exponential, products or ratios of signals, square root, added constants. Real part, imaginary part and conjugation are additive but not homogeneous for complex scalars.

## Convolution

- $x(t)*\delta(t-t_0)=x(t-t_0)$
- Derivative orders add: $x^{(m)}*h^{(n)}=y^{(m+n)}$
- $x(at)*h(at)=y(at)/\lvert a\rvert$
- $u*\delta=u$, $u*u=r$, $u*r=\tfrac{t^2}2u(t)$
- Lengths: $m$ and $n$ samples give $m+n-1$

**Tabular method** for $\{-1,2\}*\{a,b,c\}$: multiply each sample of one by the whole other, shift, add:

| row | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $-1\times$ | $-a$ | $-b$ | $-c$ | |
| $2\times$ | | $2a$ | $2b$ | $2c$ |
| $y$ | $-a$ | $2a-b$ | $2b-c$ | $2c$ |

## Region of convergence

$z=re^{j\omega}$ and $X(re^{j\omega})=\mathcal F\{x[n]r^{-n}\}$, so the ROC is the set of $r$ for which $\sum\lvert x[n]r^{-n}\rvert$ is finite. It contains no poles.

| Signal | ROC |
|---|---|
| finite length | whole plane, except possibly $z=0$ or $\infty$ |
| right sided | outside the largest-magnitude pole |
| left sided, e.g. $-a^nu[-n-1]$ | inside the smallest-magnitude pole |
| two sided | a ring between poles |

## Convolution, seen

{{fig:convolve|Two rectangles of widths 1 and 2 convolve to a trapezium of width 3.}}

Widths add, areas multiply, and start times add. Equal widths give a triangle.

## The four Fourier representations

| Signal | Tool | Spectrum |
|---|---|---|
| continuous, periodic | CTFS $c_k=\dfrac1{T_0}\int_{T_0}x\,e^{-jk\omega_0t}dt$ | lines, not periodic |
| continuous, aperiodic | CTFT $X(\omega)=\int x\,e^{-j\omega t}dt$ | continuous, not periodic |
| discrete, periodic | DTFS $c_k=\dfrac1N\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N}$ | lines, periodic in $N$ |
| discrete, aperiodic | DTFT $X(\Omega)=\sum x[n]e^{-j\Omega n}$ | continuous, periodic in $2\pi$ |

**Rule:** sampled in one domain means periodic in the other.

**Duality:** if $x(t)\leftrightarrow X(\omega)$ then $X(t)\leftrightarrow2\pi x(-\omega)$. So a rectangle gives a sinc and a sinc gives a rectangle.

:::derive DTFT of $a^nu[n]$
1. $X=\sum_{n\ge0}(ae^{-j\Omega})^n$
2. Geometric series, $\lvert a\rvert<1$
3. $X=1/(1-ae^{-j\Omega})$
:::

## Inverse Z-transform and difference equations

| Method | Use |
|---|---|
| partial fractions of $X(z)/z$ | standard; choose each term's side from the ROC |
| long division | first few samples |
| residues of $X(z)z^{n-1}$ | formal inversion |

For a pole $a$: $\dfrac z{z-a}$ is $a^nu[n]$ if $\lvert z\rvert>\lvert a\rvert$, and $-a^nu[-n-1]$ if $\lvert z\rvert<\lvert a\rvert$. Causal and stable means all poles inside the unit circle.

Difference equation $y[n]-ay[n-1]=x[n]$ gives $H(z)=1/(1-az^{-1})$.

## Sampling and reconstruction

{{fig:aliasing|Aliasing.}}

Lowpass: $f_s>2f_{max}$. A tone $f$ appears at $\lvert f-kf_s\rvert$ folded into $0$ to $f_s/2$. Ideal reconstruction is a sinc interpolator; a zero-order hold multiplies the spectrum by $T_se^{-j\omega T_s/2}\,\mathrm{sinc}$, causing droop.

## DFT, circular convolution and FFT

The DFT samples the DTFT at $\Omega=2\pi k/N$. Multiplying two DFTs gives **circular** convolution. It equals linear convolution when $N\ge L+M-1$ (zero padding).

:::derive Radix-2 decimation in time
1. Split $x[n]$ into even and odd samples
2. $X[k]=E[k]+W_N^kO[k]$, $W_N=e^{-j2\pi/N}$
3. $X[k+N/2]=E[k]-W_N^kO[k]$
4. Repeat until 2-point transforms
:::

{{fig:butterfly|4-point FFT, inputs in bit-reversed order.}}

| $N$-point | Complex multiplications | Complex additions |
|---|---|---|
| direct DFT | $N^2$ | $N(N-1)$ |
| radix-2 FFT | $\tfrac N2\log_2N$ | $N\log_2N$ |

## Key points

- Energy signal: finite energy, zero power. Power signal: finite power.
- LTI causal: $h(t)=0$ for $t<0$. BIBO stable: $h$ absolutely integrable.
- Causal and stable: all s-poles in left half; z-poles inside unit circle.
- Even symmetry: cosine terms only; odd: sine only; half-wave: odd harmonics only.
- Linear convolution length $N+M-1$. Circular equals linear if $N\ge N_1+N_2-1$.
- DFT direct $N^2$ complex multiplications; radix-2 FFT $(N/2)\log_2N$, with $\log_2N$ stages.
- FIR: always stable, can have exact linear phase. IIR: lower order, feedback.
- Bilinear transform: no aliasing, frequency warping. Impulse invariance: aliasing.

## Memory, convolution length and periodicity

- **Memoryless** LTI system: $h(t)=k\,\delta(t)$, or $h[n]=k\,\delta[n]$.
- Discrete causal: $h[n]=0$ for $n<0$. Discrete BIBO stable: $\sum|h[n]|<\infty$.
- Duration of $x*h$: $L_1+L_2$ (continuous), $L_1+L_2-1$ samples (discrete).

## Fourier: coefficients, Parseval and pairs

| Signal | $c_k$ |
|---|---|
| real and even | real and even |
| real and odd | imaginary and odd |

**Parseval (series):** average power $=\sum_k|c_k|^2$.

| $x(t)$ | $X(j\omega)$ |
|---|---|
| $\delta(t)$ | $1$ |
| $1$ | $2\pi\delta(\omega)$ |
| $u(t)$ | $\pi\delta(\omega)+1/j\omega$ |
| $e^{-at}u(t)$, $a>0$ | $1/(a+j\omega)$ |
| $e^{-a\lvert t\rvert}$, $a>0$ | $2a/(a^2+\omega^2)$ |
| rect of width $\tau$ | $\tau\,\text{sinc}(\omega\tau/2\pi)$, with $\text{sinc}\,x=\sin\pi x/\pi x$ |

**Modulation:** $x(t)\cos\omega_0t\leftrightarrow\tfrac12[X(\omega-\omega_0)+X(\omega+\omega_0)]$.

## Laplace transform: ROC, stability and end values

$X(s)=\int_{-\infty}^{\infty}x(t)e^{-st}dt$. The ROC never contains a pole.

| Signal | ROC |
|---|---|
| right sided | $\text{Re}\,s>$ real part of the rightmost pole |
| left sided | $\text{Re}\,s<$ real part of the leftmost pole |
| two sided | a vertical strip |
| finite duration (integrable) | whole s-plane |

Causal **and** stable ⇔ all poles strictly in the left half plane.

$$x(0^+)=\lim_{s\to\infty}sX(s)\ \ (X\text{ strictly proper}),\qquad x(\infty)=\lim_{s\to0}sX(s)$$

The final value holds only if all poles of $sX(s)$ are in the left half plane.

## Z pairs, final value and bandpass sampling

| $x[n]$ | $X(z)$ | ROC |
|---|---|---|
| $a^nu[n]$ | $1/(1-az^{-1})$ | $\lvert z\rvert>\lvert a\rvert$ |
| $-a^nu[-n-1]$ | $1/(1-az^{-1})$ | $\lvert z\rvert<\lvert a\rvert$ |

Same expression, different signals: the ROC is part of the answer.

**Final value:** $x[\infty]=\lim_{z\to1}(1-z^{-1})X(z)$, if all poles of $(1-z^{-1})X(z)$ are inside the unit circle.

**Sampling terms:** Nyquist rate $2f_m$, Nyquist interval $1/2f_m$. **Bandpass** signal from $f_L$ to $f_H$, $B=f_H-f_L$: the lowest usable rate is $f_s=2f_H/\lfloor f_H/B\rfloor$.

## Properties that questions are built on <span class="tag">GATE</span>

| Fact | Statement |
|---|---|
| area in time | $\int x(t)dt=X(0)$ |
| area in frequency | $\int X(\omega)d\omega=2\pi x(0)$ |
| orthogonal signals | powers (or energies) simply add: sinusoids of different frequencies give $P=\sum A_k^2/2$ |
| sum of sinusoids periodic? | every frequency ratio rational; $\omega_0=$ HCF of the frequencies, $T=2\pi/\omega_0$ |
| sampling function $\text{Sa}(t)=\sin t/t$ | area $\pi$, energy $\pi$ |
| $\text{sinc}(t)=\text{Sa}(\pi t)$ | area 1, energy 1 |
| impulse scaling | $\delta(at-b)=\dfrac1{\lvert a\rvert}\delta(t-b/a)$ |
| sifting | $\int_{t_1}^{t_2}x(t)\delta(t-t_0)dt=x(t_0)$ if $t_0$ is inside the limits, else 0 |
| step response | $s(t)=\int h$, so $h=ds/dt$; for any LTI system, differentiating the input differentiates the output |

A DC offset does not change which symmetry the **AC part** has: remove the average first, then test for even, odd or half-wave symmetry.

## Distortionless transmission <span class="tag">GATE</span> <span class="tag">IES</span>

The output must be a scaled, delayed copy: $y(t)=kx(t-t_0)$.

:::result
$$H(j\omega)=ke^{-j\omega t_0}$$
Magnitude **constant**, phase **linear** in $\omega$ (through zero or $\pm n\pi$), over the band the signal occupies.
:::

**Why both:** unequal gains change the mix of the frequency components (amplitude distortion); unequal delays $-\angle H/\omega$ shift them against each other (phase distortion). Group delay is $-d\angle H/d\omega$.

## Time scaling in discrete time <span class="tag">GATE</span>

- $x[Mn]$ (decimation) keeps every $M$th sample: information is **lost**, unlike continuous-time compression.
- $x[n/L]$ (expansion) inserts $L-1$ zeros between samples: nothing is lost.
- With a shift and a scale together, **shift first, then scale**.

## Scaling and proportionality

| In time | In frequency |
|---|---|
| $x(at)$ (compress by $a$) | $\dfrac1{\lvert a\rvert}X(\omega/a)$ (spread by $a$) |
| delay $t_0$ | phase $-\omega t_0$, magnitude unchanged |
| multiply by $e^{j\omega_0t}$ | shift by $\omega_0$ |
| differentiate | multiply by $j\omega$ |
| $N$ doubled in FFT | work slightly more than doubles |

## Practice numericals

**1.** A 7 kHz tone sampled at 10 kHz appears at?

:::answer
3 kHz.
:::

**2.** Multiplications for 1024-point DFT and FFT?

:::answer
1,048,576 and 5120.
:::

**3.** Convolve $\{1,2,3\}$ with $\{1,1\}$.

:::answer
$\{1,3,5,3\}$.
:::

**4.** $H(z)=1/(1-0.5z^{-1})$: impulse response and DC gain?

:::answer
$0.5^nu[n]$; DC gain 2.
:::

## Testing system properties

| System | Linear | Time-invariant | Causal |
|---|---|---|---|
| $y=t\,x(t)$ | yes | no | yes |
| $y=x(2t)$ | yes | no | no |
| $y=x^2(t)$ | no | yes | yes |
| $y=x(t)+3$ | no | yes | yes |
| $y=x(-t)$ | yes | no | no |

**Fourier symmetry:** even signal → cosine terms only; odd → sine only; half-wave symmetry $x(t\pm T/2)=-x(t)$ → odd harmonics only.

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). A 7 kHz tone is sampled at 10 kHz. Apparent frequency?

:::answer
$10-7=3$ kHz.
:::

**B.** <span class="tag">GATE</span> Practice. Linear convolution of $\{1,2,3\}$ and $\{1,1\}$; then 3-point circular convolution of $\{1,2,3\}$ and $\{1,1,0\}$.

:::answer
Linear $\{1,3,5,3\}$. Circular: the 4th term wraps to the first: $\{4,3,5\}$.
:::

**C.** <span class="tag">IES</span> Practice (NAT). Energy of $e^{-2t}u(t)$.

:::answer
$\int_0^\infty e^{-4t}dt=0.25$.
:::

**D.** <span class="tag">GATE</span> Practice (NAT). Multiplications for a 1024-point DFT and FFT.

:::answer
1 048 576 against $512\times10=5120$.
:::

**E.** <span class="tag">GATE</span> Practice. $y[n]=0.5y[n-1]+x[n]$. DC gain and gain at $\Omega=\pi$.

:::answer
$1/(1-0.5)=2$ and $1/1.5=0.667$: a low-pass filter.
:::

**F.** <span class="tag">ISRO</span> Practice. 4-point DFT of $\{1,0,-1,0\}$.

:::answer
$\{0,2,0,2\}$.
:::

## Interview questions

**Why are FIR filters used when phase matters?**

:::answer
Symmetric coefficients give the same delay to all frequencies, so the waveform shape is preserved.
:::

**Why is a causal ideal low-pass filter impossible?**

:::answer
Its impulse response is a sinc that extends to negative time: it would answer before the input arrives.
:::

**Why do periodic signals have line spectra?**

:::answer
Only frequencies that repeat in the same period can be present: multiples of $1/T_0$.
:::

**Why does truncating a signal smear its spectrum?**

:::answer
Truncation multiplies by a window, which convolves the spectrum with the window's transform (leakage).
:::

**Why can an FIR filter have exactly linear phase?**

:::answer
Symmetric coefficients delay every frequency by the same half-length.
:::
