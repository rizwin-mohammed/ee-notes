# Transformers

## EMF equation

With $\phi=\phi_m\sin\omega t$: $e=-N\,d\phi/dt$, peak $N\omega\phi_m$, so

:::result
$$E=4.44\,f\,N\,\phi_m\qquad\Rightarrow\qquad B_m\propto V/f$$
:::

Turns ratio $a=N_1/N_2=E_1/E_2=I_2/I_1$. Impedance refers as $Z_2'=a^2Z_2$.

## Equivalent circuit

{{fig:xfmr|Rc represents core loss, Xm the magnetising current.}}

No-load current is small (2–5%), lags by a large angle and is distorted: a sine voltage needs a sine flux, and the B–H loop then needs a peaked current with third harmonic.

## Tests

| Test | Side supplied | Condition | Gives |
|---|---|---|---|
| Open circuit | LV, rated voltage | other side open | core loss, $R_c$, $X_m$ |
| Short circuit | HV, rated current | other side shorted | copper loss, $R_{eq}$, $X_{eq}$ |
| Sumpner (back to back) | two identical units | full-load losses, little power | temperature rise |

$$\text{OC: }R_c=\frac{V^2}{P_0},\quad I_m=\sqrt{I_0^2-(V/R_c)^2}\qquad\text{SC: }R_{eq}=\frac{P_{sc}}{I_{sc}^2},\quad X_{eq}=\sqrt{Z_{eq}^2-R_{eq}^2}$$

## Voltage regulation

:::result
$$\text{VR}\approx\epsilon_r\cos\phi\pm\epsilon_x\sin\phi$$
($+$ lagging). Maximum at $\tan\phi=X/R$, value $\sqrt{\epsilon_r^2+\epsilon_x^2}$; zero at leading $\tan\phi=R/X$.
:::

## Losses and efficiency

Core loss: $P_h=k_hfB_m^x$ ($x\approx1.6$), $P_e=k_ef^2B_m^2$. With $V/f$ constant, $P_c=Af+Bf^2$.

$$\eta=\frac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu}}$$

:::derive Maximum efficiency
Divide by $x$: losses per unit output are $P_i/x+xP_{cu}$. Differentiate and set to zero: $P_i=x^2P_{cu}$.
:::

:::result
$$x_{max}=\sqrt{P_i/P_{cu,fl}}$$
:::

**All-day efficiency** $=$ output kWh / input kWh over 24 h. Distribution transformers are designed with low core loss since they are always energised.

## Autotransformer

With $k=V_L/V_H$:

:::result
Rating as auto $=\dfrac{\text{two-winding rating}}{1-k}$. Conductor material $=(1-k)\times$ that of a two-winding unit. Per-unit impedance is $(1-k)$ times.
:::

Drawbacks: no isolation and higher fault current.

## Three-phase connections and parallel operation

| Connection | Use and note |
|---|---|
| Yy | needs tertiary Δ to handle third harmonics |
| Dd | can run as open delta (V–V) at **57.7%** of rating |
| Dy | distribution: neutral available, triplens circulate in Δ |
| Yd | step-down at receiving ends |
| Scott (T–T) | three-phase to two-phase; teaser turns $0.866N$ |

**Parallel operation needs:** same voltage ratio, polarity, phase sequence and vector group; per-unit impedances equal (on own rating) for proportional sharing.

$$S_A=S_L\frac{Z_B}{Z_A+Z_B}\quad(\text{impedances in ohms or on a common base})$$

**Inrush:** switching at voltage zero can push flux to about $2\phi_m$ plus residual, saturating the core.

## Practice numericals

**1.** A 100 kVA transformer has $P_i=1$ kW, $P_{cu,fl}=1.5625$ kW. Find the load for maximum efficiency and its value at unity pf.

:::answer
$x=\sqrt{1/1.5625}=0.8$, 80 kVA. $\eta=80/(80+2)=97.56\%$.
:::

**2.** $\epsilon_r=1\%$, $\epsilon_x=5\%$. Regulation at 0.8 lag and maximum regulation?

:::answer
$0.8+3=3.8\%$. Maximum $=\sqrt{26}=5.1\%$ at pf $0.196$ lag.
:::

**3.** A 10 kVA, 200/100 V transformer is connected as a 300/200 V autotransformer. Rating?

:::answer
$k=2/3$, rating $=10/(1/3)=30$ kVA.
:::

## Interview questions

**Why is the SC test done on the HV side?**

:::answer
Rated current there is small and the required voltage (5–10% of rated) is convenient to measure.
:::

**What happens if frequency falls at rated voltage?**

:::answer
Flux rises, the core may saturate, magnetising current and core loss rise. V/f must be limited.
:::
