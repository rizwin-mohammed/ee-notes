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

**Sum of periodic signals:** periodic if every ratio $T_1/T_2$, $T_1/T_3$… is rational. Then $T=\text{LCM of the denominators}\times T_1$. Equivalently $\omega_0=$ HCF of the angular frequencies.

:::answer
**Reference equations:** a sum $x_1+x_2$ with periods $T_1=\dfrac{2\pi}{\omega_1}$, $T_2=\dfrac{2\pi}{\omega_2}$ is periodic iff $\dfrac{T_1}{T_2}=\dfrac{\omega_2}{\omega_1}$ is rational; the fundamental frequency is $\omega_0=\mathrm{HCF}(\omega_1,\omega_2)$ and $T=\dfrac{2\pi}{\omega_0}$. Why: $T$ must be a whole number of periods of each signal, $T=mT_1=nT_2$, and the smallest such $T$ corresponds to the highest common factor of the frequencies.

Data: $\omega_1=18\pi$ and $\omega_2=12\pi$ rad/s.

1. $\dfrac{\omega_2}{\omega_1}=\dfrac{12}{18}=\dfrac23$: rational, so the sum is periodic.
2. HCF of $18\pi$ and $12\pi$ $=6\pi$, so $\omega_0=\mathbf{6\pi}$ rad/s.
3. $T=\dfrac{2\pi}{6\pi}=\mathbf{\tfrac13}$ s.
4. Check: $T_1=\dfrac{2\pi}{18\pi}=\dfrac19$ s and $T_2=\dfrac{2\pi}{12\pi}=\dfrac16$ s; $T=3T_1=2T_2=\dfrac13$ s ✓.
:::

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
**Reference equation** (aliasing): a tone of frequency $f$ sampled at $f_s$ appears at
$$f_a=\lvert f-kf_s\rvert\ \ \text{for the integer }k\text{ that brings it into }\left[0,\tfrac{f_s}2\right]$$
The Nyquist condition is $f_s>2f$; here $2f=14>10$ kHz, so aliasing occurs.

1. $f=7$ kHz, $f_s=10$ kHz, so $\dfrac{f_s}2=5$ kHz.
2. $7$ kHz is above 5 kHz. $k=1$: $\lvert7-10\rvert=$ **3 kHz**.
3. The spectrum of the sampled signal repeats around multiples of $f_s$: the component at $7$ kHz and the one at $10-7=3$ kHz are indistinguishable once sampled.
:::

**2.** Multiplications for 1024-point DFT and FFT?

:::answer
**Reference equations** (complex multiplications):
$$\text{DFT: }N^2,\qquad\text{radix-2 FFT: }\frac N2\log_2N$$
**Why.** The DFT $X[k]=\sum_{n=0}^{N-1}x[n]W_N^{nk}$ has $N$ terms for each of $N$ outputs. The FFT splits it into $\log_2N$ stages, each with $N/2$ butterflies of one multiplication.

1. $N=1024=2^{10}$.
2. DFT: $1024^2=$ **1 048 576**.
3. FFT: $\dfrac{1024}{2}\times10=512\times10=$ **5120**.
4. Ratio $\approx205$: the FFT is about 200 times faster.
:::

**3.** Convolve $\{1,2,3\}$ with $\{1,1\}$.

:::answer
**Reference equation** (linear convolution): $y[n]=\sum_kx[k]h[n-k]$, of length $L_x+L_h-1=3+2-1=4$.

1. $y[0]=x[0]h[0]=1\times1=1$.
2. $y[1]=x[0]h[1]+x[1]h[0]=1+2=3$.
3. $y[2]=x[1]h[1]+x[2]h[0]=2+3=5$.
4. $y[3]=x[2]h[1]=3\times1=3$.
5. $y=$ **{1, 3, 5, 3}**. (Check: the sum of outputs $=12=(1+2+3)(1+1)$ ✓.)
:::

**4.** $H(z)=1/(1-0.5z^{-1})$: impulse response and DC gain?

:::answer
**Reference equations** (first-order IIR filter):
$$H(z)=\frac1{1-az^{-1}}\ \Rightarrow\ h[n]=a^nu[n],\qquad\text{DC gain}=H(z)\big|_{z=1}$$
1. $a=0.5$: $\dfrac{1}{1-0.5z^{-1}}=\sum_{n=0}^\infty0.5^nz^{-n}$, so $h[n]=$ **$0.5^nu[n]$**.
2. DC gain: $H(1)=\dfrac1{1-0.5}=$ **2** (also $\sum h[n]=1+0.5+0.25+\ldots=2$ ✓).
3. The pole at $z=0.5$ is inside the unit circle, so the filter is stable.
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
**Reference equation** (aliasing): a tone of frequency $f$ sampled at $f_s$ appears at
$$f_a=\lvert f-kf_s\rvert\ \ \text{for the integer }k\text{ that brings it into }\left[0,\tfrac{f_s}2\right]$$
The Nyquist condition is $f_s>2f$; here $2f=14>10$ kHz, so aliasing occurs.

1. $f=7$ kHz, $f_s=10$ kHz, so $\dfrac{f_s}2=5$ kHz.
2. $7$ kHz is above 5 kHz. $k=1$: $\lvert7-10\rvert=$ **3 kHz**.
3. The spectrum of the sampled signal repeats around multiples of $f_s$: the component at $7$ kHz and the one at $10-7=3$ kHz are indistinguishable once sampled.
:::

**B.** <span class="tag">GATE</span> Practice. Linear convolution of $\{1,2,3\}$ and $\{1,1\}$; then 3-point circular convolution of $\{1,2,3\}$ and $\{1,1,0\}$.

:::answer
**Reference equations:** linear convolution as in question 3; circular convolution of length $N=3$: wrap the part of the linear result beyond index $N-1$ back to the start: $y_c[n]=\sum_{m}y[n+mN]$.

1. **Linear convolution:** $\{1,2,3\}*\{1,1\}=\{1,3,5,3\}$ (as before).
2. **3-point circular convolution** of $\{1,2,3\}$ and $\{1,1,0\}$: the same arithmetic, but the 4th term (index 3) wraps to index 0.
3. $y_c[0]=1+3=4$, $y_c[1]=3$, $y_c[2]=5$.
4. $y_c=$ **{4, 3, 5}**. (Zero-padding both sequences to length $\ge4$ would give the linear result.)
:::

**C.** <span class="tag">IES</span> Practice (NAT). Energy of $e^{-2t}u(t)$.

:::answer
**Reference equation** (energy of a continuous-time signal):
$$E=\int_{-\infty}^{\infty}\lvert x(t)\rvert^2dt$$
1. $x(t)=e^{-2t}u(t)$, so $\lvert x\rvert^2=e^{-4t}$ for $t\ge0$.
2. $E=\int_0^\infty e^{-4t}dt=\left[-\dfrac{e^{-4t}}4\right]_0^\infty=\dfrac14=$ **0.25**.
:::

**D.** <span class="tag">GATE</span> Practice (NAT). Multiplications for a 1024-point DFT and FFT.

:::answer
**Reference equations** (complex multiplications):
$$\text{DFT: }N^2,\qquad\text{radix-2 FFT: }\frac N2\log_2N$$
**Why.** The DFT $X[k]=\sum_{n=0}^{N-1}x[n]W_N^{nk}$ has $N$ terms for each of $N$ outputs. The FFT splits it into $\log_2N$ stages, each with $N/2$ butterflies of one multiplication.

1. $N=1024=2^{10}$.
2. DFT: $1024^2=$ **1 048 576**.
3. FFT: $\dfrac{1024}{2}\times10=512\times10=$ **5120**.
4. Ratio $\approx205$: the FFT is about 200 times faster.
:::

**E.** <span class="tag">GATE</span> Practice. $y[n]=0.5y[n-1]+x[n]$. DC gain and gain at $\Omega=\pi$.

:::answer
**Reference equations** (difference equation $y[n]=ay[n-1]+x[n]$, $H(z)=\dfrac1{1-az^{-1}}$, frequency response $H(e^{j\Omega})$):

- DC gain at $\Omega=0$: $z=e^{j0}=1$.
- Gain at $\Omega=\pi$: $z=e^{j\pi}=-1$.

1. $H(1)=\dfrac{1}{1-0.5}=$ **2**.
2. $H(-1)=\dfrac1{1+0.5}=$ **0.667**.
3. The gain falls from 2 at DC to 0.667 at the highest frequency: a **low-pass** filter.
:::

**F.** <span class="tag">ISRO</span> Practice. 4-point DFT of $\{1,0,-1,0\}$.

:::answer
**Reference equation** (N-point DFT): $X[k]=\sum_{n=0}^{N-1}x[n]\,e^{-j2\pi kn/N}$. For $N=4$: $e^{-j2\pi kn/4}=(-j)^{kn}$.

1. $x=\{1,0,-1,0\}$: only $x[0]=1$ and $x[2]=-1$ are non-zero.
2. $X[k]=x[0]+x[2](-j)^{2k}=1-(-1)^k$.
3. $k=0$: $1-1=0$. $k=1$: $1-(-1)=2$. $k=2$: $1-1=0$. $k=3$: $1-(-1)=2$.
4. $X=$ **{0, 2, 0, 2}**.
5. Check: $x[n]=\cos(\pi n/2)$, which has a frequency at bins $k=1$ and $k=3$ (a real cosine) ✓. Parseval: $\sum\lvert x\rvert^2=2$ and $\dfrac14\sum\lvert X\rvert^2=\dfrac{8}{4}=2$ ✓.
:::

## Interview questions

**Why are FIR filters used when phase matters?**

:::answer
**Reasoning with the phase response.** A filter delays each frequency component by the **group/phase delay** $\tau(\omega)=-\dfrac{d\theta}{d\omega}$.

1. If the impulse response is symmetric, $h[n]=h[M-n]$, the frequency response is $H(e^{j\Omega})=e^{-j\Omega M/2}\times(\text{real amplitude function})$: the phase is exactly linear.
2. So every frequency is delayed by the same $\dfrac M2$ samples, and the waveform shape is preserved, only delayed. Audio, data transmission and image processing need this.
3. A causal IIR filter cannot have exactly linear phase, which is why FIR filters are used when phase matters (at the price of more coefficients).
:::

**Why is a causal ideal low-pass filter impossible?**

:::answer
**Reasoning with the impulse response.** An ideal low-pass filter has $H(j\omega)=1$ for $\lvert\omega\rvert<\omega_c$ and $0$ otherwise. Its inverse transform is
$$h(t)=\frac{\sin\omega_ct}{\pi t}$$
1. $h(t)$ is non-zero for $t<0$ (it extends to $-\infty$, with the main lobe at $t=0$).
2. A causal system needs $h(t)=0$ for $t<0$: the output cannot start before the input.
3. The ideal filter would produce an output before the input arrives. Real filters approximate it with a finite transition band, and with a delay (e.g. FIR filters with a delayed, truncated sinc).
:::

**Why do periodic signals have line spectra?**

:::answer
**Reasoning with the Fourier series.** For a signal of period $T_0$, $x(t+T_0)=x(t)$.

1. $e^{j\omega t}$ repeats after $T_0$ only if $e^{j\omega T_0}=1$, i.e. $\omega=k\dfrac{2\pi}{T_0}$ ($k$ an integer).
2. So the signal is a sum of **harmonics** of the fundamental, $x(t)=\sum c_ke^{jk\omega_0t}$, with $\omega_0=\dfrac{2\pi}{T_0}$.
3. In the frequency domain the energy sits on discrete lines at $k\omega_0$; the Fourier transform consists of impulses $2\pi c_k\delta(\omega-k\omega_0)$. A non-periodic signal has a continuous spectrum (the limit $T_0\to\infty$).
:::

**Why does truncating a signal smear its spectrum?**

:::answer
**Reasoning with the convolution theorem.** A finite-length record is the signal multiplied by a window $w(t)$ (1 inside, 0 outside).

1. Multiplication in time is convolution in frequency: $X_w(f)=X(f)*W(f)$.
2. For a rectangular window, $W(f)$ is a sinc with a main lobe of width $\dfrac{2}{T_w}$ and side lobes of $-13$ dB. A single line therefore spreads into a main lobe (loss of resolution) and side lobes (**leakage**).
3. Leakage is worst when the window does not hold an integer number of periods. Tapered windows (Hann, Hamming) lower the side lobes, at the price of a wider main lobe.
:::

**Why can an FIR filter have exactly linear phase?**

:::answer
**Reasoning with symmetry.** For a symmetric FIR filter of length $M+1$ ($h[n]=h[M-n]$), pair up the terms:

$$H(e^{j\Omega})=\sum_{n=0}^Mh[n]e^{-j\Omega n}=e^{-j\Omega M/2}\sum_{n=0}^{M}h[n]e^{-j\Omega(n-M/2)}$$
1. Pairing $n$ with $M-n$ gives $2h[n]\cos\Omega\left(n-\dfrac M2\right)$, a real quantity.
2. So $H=e^{-j\Omega M/2}A(\Omega)$ with $A$ real: the phase is exactly $-\dfrac M2\Omega$, linear in $\Omega$.
3. The delay is $\dfrac M2$ samples for all frequencies (an integer if $M$ is even, a half-sample if $M$ is odd). An anti-symmetric filter also gives linear phase (with a constant $90^\circ$ shift).
:::
