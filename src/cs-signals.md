# Signals and digital signal processing

## Signals and systems

Energy signal: finite energy. Power signal: finite average power. $x(at+b)$: shift first, then scale. $\delta(at)=\delta(t)/|a|$, $\int x(t)\delta(t-t_0)dt=x(t_0)$.

An **LTI system** is fully described by $h(t)$:

$$y=x*h,\qquad\text{causal: }h(t)=0\ (t<0),\qquad\text{BIBO stable: }\int|h|\,dt<\infty$$

## Fourier series and transform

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
Split into even and odd samples: $X[k]=E[k]+W_N^kO[k]$ and $X[k+N/2]=E[k]-W_N^kO[k]$. Repeat on each half.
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

## Interview questions

**Why are FIR filters used when phase matters?**

:::answer
Symmetric coefficients give the same delay to all frequencies, so the waveform shape is preserved.
:::
