# Fault analysis

## Three-phase short circuit of a generator

Flux linkage in closed windings cannot change instantly, so induced currents in the damper and field windings oppose the armature flux. The effective reactance is small at first and grows as these currents die.

| Period | Reactance | Lasts about | RMS current |
|---|---|---|---|
| Subtransient | $X_d''$ | few cycles | $E/X_d''$ |
| Transient | $X_d'$ | up to seconds | $E/X_d'$ |
| Steady state | $X_d$ | — | $E/X_d$ |

$X_d''<X_d'<X_d$. There is also a decaying **DC offset**, largest when the fault occurs at voltage zero in a reactive circuit. The first peak can reach about $1.8\sqrt2I''$.

Use $X_d''$ for momentary duty, $X_d'$ for stability.

:::result Short-circuit level
$$\text{SC MVA}=\frac{S_{base}}{X_{th,pu}},\qquad I_f=\frac{\text{SC MVA}}{\sqrt3V_{kV}}\ \text{kA}$$
A current-limiting reactor raises $X_{th}$ and lowers the breaker duty.
:::

## Symmetrical components

Any unbalanced set = positive + negative + zero sequence sets. With $a=1\angle120^\circ$, $1+a+a^2=0$:

$$\begin{bmatrix}V_a\\V_b\\V_c\end{bmatrix}=\begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix}\begin{bmatrix}V_0\\V_1\\V_2\end{bmatrix},\qquad\begin{bmatrix}V_0\\V_1\\V_2\end{bmatrix}=\frac13\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}\begin{bmatrix}V_a\\V_b\\V_c\end{bmatrix}$$

- Power: $S=3(V_0I_0^*+V_1I_1^*+V_2I_2^*)$.
- Neutral current $I_n=3I_0$. No neutral path means $I_0=0$.
- Line-to-line voltages never contain zero sequence.

## Sequence impedances

| Element | Positive | Negative | Zero |
|---|---|---|---|
| Generator | $X_1$, has the EMF | $\approx(X_d''+X_q'')/2$ | small $X_0$, plus $3Z_n$ |
| Line | $Z_1$ | $Z_1$ | about $2$–$3.5\,Z_1$ |
| Transformer | $X$ | $X$ | depends on connection |

Line zero-sequence is high because all three currents return through earth: $Z_0=Z_s+2Z_m$, $Z_1=Z_s-Z_m$.

| Transformer connection | Zero-sequence path |
|---|---|
| Yg–Yg | passes through |
| Yg–Δ | path to ground on the Yg side only; none into the Δ-side line |
| Yg–Y, Y–Δ, Y–Y, Δ–Δ | open |

Y–Δ (standard): positive sequence on the HV side leads LV by 30°; negative sequence lags by 30°.

## Unsymmetrical faults

### Line to ground (a–g)

Conditions: $I_b=I_c=0$, $V_a=Z_fI_a$.

:::derive Derivation
From the inverse transform, $I_0=I_1=I_2=I_a/3$: equal currents, so the networks are in **series**. And $V_0+V_1+V_2=Z_fI_a=3Z_fI_1$.
:::

{{fig:seqlg|LG fault: series connection.}}

$$I_f=\frac{3E}{Z_1+Z_2+Z_0+3Z_f+3Z_n}$$

### Line to line (b–c)

$I_a=0$, $I_b=-I_c$, $V_b-V_c=Z_fI_b$, giving $I_0=0$, $I_1=-I_2$.

{{fig:seqll|LL fault: positive and negative in parallel.}}

$$I_f=\frac{\sqrt3\,E}{Z_1+Z_2+Z_f}\quad(\text{magnitude})$$

### Double line to ground (b–c–g)

All three networks in **parallel**:

$$I_1=\frac{E}{Z_1+Z_2\parallel(Z_0+3Z_f)},\qquad I_0=-I_1\frac{Z_2}{Z_2+Z_0+3Z_f},\qquad I_f=3I_0$$

:::result Which fault is worst?
With $Z_1=Z_2$: $\;I_{LL}=\dfrac{\sqrt3}{2}I_{3\phi}$, and $I_{LG}>I_{3\phi}$ when $Z_0<Z_1$ (near a solidly earthed generator or Δ–Yg transformer).
:::

Frequency of occurrence: LG most common, three-phase rarest but usually the severest away from generators.

## Z-bus method

For a solid or impedance fault at bus $k$, ignoring load current:

$$I_f=\frac{V_k(0)}{Z_{kk}+Z_f},\qquad V_i=V_i(0)-Z_{ik}I_f$$

**Building Z-bus**

| Add branch $z$ | Result |
|---|---|
| new bus to reference | new row and column of zeros, diagonal $z$ |
| new bus to old bus $k$ | copy row and column $k$, diagonal $Z_{kk}+z$ |
| old bus to reference | $Z-\dfrac{Z_{:k}Z_{k:}}{Z_{kk}+z}$ |
| between old buses $j,k$ | $Z-\dfrac{(Z_{:j}-Z_{:k})(Z_{j:}-Z_{k:})}{Z_{jj}+Z_{kk}-2Z_{jk}+z}$ |

## Practice numericals

**1.** A 100 MVA, 25 kV generator, solidly earthed, has $X_1=X_2=0.2$, $X_0=0.05$ pu. Find the LG fault current. *(GATE 2014 Paper 2, reworded)*

:::answer
$I_f=3/0.45=6.667$ pu. $I_B=100/(\sqrt3\times25)=2.309$ kA. $I_f=15.4$ kA.
:::

**2.** For the same machine find the three-phase and LL fault currents.

:::answer
$3\phi$: $1/0.2=5$ pu $=11.55$ kA. LL: $\sqrt3/0.4=4.33$ pu $=10.0$ kA.
:::

**3.** $Z_{12}=j0.061$, $Z_{22}=j0.093$ pu. Fault at bus 2 through $j0.007$. Find bus 1 voltage.

:::answer
$I_f=1/j0.1=-j10$. $V_1=1-(j0.061)(-j10)=0.39$ pu.
:::

**4.** Phase currents are $10\angle0^\circ$ A, $10\angle180^\circ$ A, 0. Find sequence components of phase a.

:::answer
$I_0=0$. $I_1=(10+a\cdot(-10))/3=5.77\angle-30^\circ$ A, $I_2=5.77\angle30^\circ$ A.
:::

## Interview questions

**Why is $3Z_n$ used in the zero-sequence network?**

:::answer
The neutral carries $3I_0$, so its drop is $3I_0Z_n$. Per phase this looks like $3Z_n$ carrying $I_0$.
:::

**Which sequence current heats a generator rotor?**

:::answer
Negative sequence. Its field rotates backwards, inducing double-frequency current in the rotor. The limit is stated as $I_2^2t=K$.
:::
