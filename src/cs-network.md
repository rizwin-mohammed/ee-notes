# Network theory

## Basic laws and reductions

KCL (charge), KVL (energy). $n$ nodes and $b$ branches: $n-1$ independent KCL and $b-n+1$ independent KVL equations.

**Star–delta:**
$$R_a=\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}},\qquad R_{ab}=R_a+R_b+\frac{R_aR_b}{R_c}$$

## Network theorems

| Theorem | Statement | Valid for |
|---|---|---|
| Superposition | add responses of sources one at a time | linear |
| Thevenin / Norton | source plus series / parallel impedance | linear, bilateral or not |
| Reciprocity | swap source and response, ratio unchanged | linear bilateral, one source, no dependent sources |
| Millman | parallel sources $V=\sum V_iY_i/\sum Y_i$ | linear |
| Tellegen | $\sum v_kj_k=0$ | **any** lumped network |
| Compensation, substitution | replace a change or branch by a source | — |

{{fig:thevenin|Thevenin equivalent.}}

With dependent sources, find $Z_{th}=V_{oc}/I_{sc}$ or apply a test source; do not switch dependent sources off.

:::derive Maximum power transfer
$P=\dfrac{V^2R_L}{(R_{th}+R_L)^2}$. Setting $dP/dR_L=0$ gives $R_L=R_{th}$.
:::

:::result
$P_{max}=V_{th}^2/4R_{th}$ (efficiency 50%). Complex load: $Z_L=Z_{th}^*$. Resistive load only: $R_L=|Z_{th}|$.
:::

## Transients

:::derive First order
RC charging: $V=RC\,dv/dt+v$. Solve: $v=V(1-e^{-t/RC})$.
:::

:::result
$$x(t)=x(\infty)+\left[x(0^+)-x(\infty)\right]e^{-t/\tau},\qquad\tau=R_{th}C\ \text{or}\ L/R_{th}$$
:::

Capacitor voltage and inductor current cannot jump. At $t=0^+$ an uncharged capacitor acts as a short, an unfluxed inductor as an open.

**Series RLC:** $s^2+\dfrac RLs+\dfrac1{LC}=0$, $\alpha=R/2L$, $\omega_0=1/\sqrt{LC}$, $\zeta=\dfrac R2\sqrt{C/L}$. Over, critically, under damped as $\zeta$ is above, equal to, below 1. **Parallel RLC:** $\alpha=1/2RC$.

Switching an RL circuit onto $V_m\sin(\omega t+\theta)$ gives no transient when $\theta=\phi=\tan^{-1}\omega L/R$.

## Resonance

| | Series | Parallel |
|---|---|---|
| Impedance at resonance | minimum, $R$ | maximum |
| $Q$ | $\dfrac{\omega_0L}R=\dfrac1R\sqrt{\dfrac LC}$ | $R\sqrt{C/L}$ |

$$\omega_0=\frac1{\sqrt{LC}},\qquad BW=\frac{\omega_0}{Q},\qquad\omega_0=\sqrt{\omega_1\omega_2}$$

In series resonance $V_L=V_C=QV$. A coil with resistance in parallel with C: $\omega_r=\sqrt{\dfrac1{LC}-\dfrac{R^2}{L^2}}$.

## Coupled circuits and three phase

$M=k\sqrt{L_1L_2}$; series aiding $L_1+L_2+2M$, opposing $-2M$.

Two-wattmeter: $P=W_1+W_2$, $\tan\phi=\sqrt3\dfrac{W_1-W_2}{W_1+W_2}$.

## Two-port networks

| Set | Equations | Symmetry | Reciprocity | Best for |
|---|---|---|---|---|
| Z | $V=ZI$ | $Z_{11}=Z_{22}$ | $Z_{12}=Z_{21}$ | series–series |
| Y | $I=YV$ | $Y_{11}=Y_{22}$ | $Y_{12}=Y_{21}$ | parallel–parallel |
| h | $V_1,I_2$ from $I_1,V_2$ | $\Delta h=1$ | $h_{12}=-h_{21}$ | transistors |
| ABCD | $V_1,I_1$ from $V_2,-I_2$ | $A=D$ | $AD-BC=1$ | cascade |

## Graph theory

Tree: $n-1$ twigs, $b-n+1$ links. Number of trees $=\det(A_rA_r^T)$. Each link defines one fundamental loop; each twig one fundamental cut-set.

## Practice numericals

**1.** A 12 V source with 4 Ω feeds a node with 12 Ω to ground. Find Thevenin equivalent and maximum load power.

:::answer
$V_{th}=9$ V, $R_{th}=3$ Ω, $P_{max}=81/12=6.75$ W.
:::

**2.** Series RLC: 10 Ω, 0.1 H, 10 µF. Find $\omega_0$, $Q$, bandwidth.

:::answer
$\omega_0=1000$ rad/s, $Q=10$, BW $=100$ rad/s.
:::

**3.** $W_1=8$ kW, $W_2=4$ kW. Power factor?

:::answer
$\tan\phi=\sqrt3/3$, $\phi=30^\circ$, pf $=0.866$.
:::

## Interview questions

**Why can't a capacitor's voltage change instantly?**

:::answer
It would need infinite current, since $i=C\,dv/dt$.
:::
