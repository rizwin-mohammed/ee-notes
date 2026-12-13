# Two-port networks

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $V_1,I_1$; $V_2,I_2$ | port voltages; port currents **into** the network |
| $z,y,h,g$ | parameter sets |
| $A,B,C,D$ | transmission parameters, using $-I_2$ (current leaving port 2) |
| $\Delta z$ | $z_{11}z_{22}-z_{12}z_{21}$ |
| $Z_L$, $Z_{i1},Z_{i2}$ | load impedance; image impedances |

The network is linear with no independent sources inside.

{{fig:twoport|Reference directions.}}

## The idea first

A two-port is a black box with an input pair and an output pair. Four numbers describe everything it does to the outside world. Different choices of "which two are inputs" give different parameter sets; pick the set that makes your connection a simple addition or multiplication.

## The parameter sets <span class="tag">GATE</span> <span class="tag">IES</span>

| Set | Equations | Measured with | Best for |
|---|---|---|---|
| $z$ | $V_1=z_{11}I_1+z_{12}I_2$, $V_2=z_{21}I_1+z_{22}I_2$ | ports open | series–series |
| $y$ | $I_1=y_{11}V_1+y_{12}V_2$, $I_2=y_{21}V_1+y_{22}V_2$ | ports shorted | parallel–parallel |
| $h$ | $V_1=h_{11}I_1+h_{12}V_2$, $I_2=h_{21}I_1+h_{22}V_2$ | $V_2=0$; $I_1=0$ | transistors; series–parallel |
| $g$ | $I_1=g_{11}V_1+g_{12}I_2$, $V_2=g_{21}V_1+g_{22}I_2$ | $I_2=0$; $V_1=0$ | parallel–series |
| ABCD | $V_1=AV_2-BI_2$, $I_1=CV_2-DI_2$ | port 2 open; shorted | cascade, lines |

$g$ is the inverse matrix of $h$, and $y$ of $z$.

:::derive Where the reciprocity and symmetry tests come from
1. Reciprocity: a source at port 1 and a shorted port 2 gives $I_2=y_{21}V_1$
2. Swapping gives $I_1=y_{12}V_2$
3. Equal ratios need $y_{12}=y_{21}$, hence $z_{12}=z_{21}$
4. Symmetry: the ports look alike, $z_{11}=z_{22}$
5. Rewrite in the other sets to get the table below
:::

:::result
| Set | Reciprocal | Symmetrical |
|---|---|---|
| $z$ | $z_{12}=z_{21}$ | $z_{11}=z_{22}$ |
| $y$ | $y_{12}=y_{21}$ | $y_{11}=y_{22}$ |
| $h$ | $h_{12}=-h_{21}$ | $\Delta h=1$ |
| $g$ | $g_{12}=-g_{21}$ | $\Delta g=1$ |
| ABCD | $AD-BC=1$ | $A=D$ |
:::

## Conversions

| From $z$ | Result |
|---|---|
| $y$ | $\dfrac1{\Delta z}\begin{bmatrix}z_{22}&-z_{12}\\-z_{21}&z_{11}\end{bmatrix}$ |
| $h$ | $h_{11}=\Delta z/z_{22}$, $h_{12}=z_{12}/z_{22}$, $h_{21}=-z_{21}/z_{22}$, $h_{22}=1/z_{22}$ |
| $g$ | $g_{11}=1/z_{11}$, $g_{12}=-z_{12}/z_{11}$, $g_{21}=z_{21}/z_{11}$, $g_{22}=\Delta z/z_{11}$ |
| ABCD | $A=z_{11}/z_{21}$, $B=\Delta z/z_{21}$, $C=1/z_{21}$, $D=z_{22}/z_{21}$ |

## Standard networks

| Network | Parameters | Does not exist |
|---|---|---|
| T: arms $Z_a$, $Z_b$, shunt $Z_c$ | $z_{11}=Z_a+Z_c$, $z_{22}=Z_b+Z_c$, $z_{12}=Z_c$ | — |
| π: shunts $Y_a$, $Y_b$, series $Y_c$ | $y_{11}=Y_a+Y_c$, $y_{22}=Y_b+Y_c$, $y_{12}=-Y_c$ | — |
| series $Z$ only | $A=1,B=Z,C=0,D=1$ | $z$ |
| shunt $Y$ only | $A=1,B=0,C=Y,D=1$ | $y$ |
| ideal transformer $a:1$ | $A=a,B=0,C=0,D=1/a$ | $z$, $y$ |

## Interconnections

{{fig:tpconnect|Which parameters add for which connection.}}

Series: $[z]=[z_1]+[z_2]$. Parallel: $[y]=[y_1]+[y_2]$. Series–parallel: $h$ adds. Parallel–series: $g$ adds. Cascade: $[T]=[T_1][T_2]$ in order.

:::trap Exam trigger: validity of adding
Series or parallel addition holds only if each network still obeys the port condition (current into one terminal equals current out of its partner). An ideal 1:1 transformer at one port enforces it. Cascade needs no such check.
:::

## Terminated two-port

:::derive
1. Load: $V_2=-I_2Z_L$
2. Put into $V_1=AV_2-BI_2$
3. $V_1=-I_2(AZ_L+B)$ and $I_1=-I_2(CZ_L+D)$
4. Divide
:::

:::result
$$Z_{in}=\frac{AZ_L+B}{CZ_L+D},\qquad\frac{V_2}{V_1}=\frac{Z_L}{AZ_L+B},\qquad\frac{-I_2}{I_1}=\frac1{CZ_L+D}$$
:::

## Image parameters

The image impedances are the pair such that port 1 sees $Z_{i1}$ when port 2 is terminated in $Z_{i2}$, and the reverse.

:::derive
1. $Z_{i1}=\dfrac{AZ_{i2}+B}{CZ_{i2}+D}$
2. $Z_{i2}=\dfrac{DZ_{i1}+B}{CZ_{i1}+A}$
3. Solve the pair
4. $Z_{i1}^2=AB/CD$, $Z_{i2}^2=BD/AC$
:::

:::result
$$Z_{i1}=\sqrt{\frac{AB}{CD}}=\sqrt{Z_{1o}Z_{1s}},\quad Z_{i2}=\sqrt{\frac{BD}{AC}}=\sqrt{Z_{2o}Z_{2s}},\quad\gamma_i=\ln\left(\sqrt{AD}+\sqrt{BC}\right)$$
:::

$\gamma_i$ is the image transfer constant. For a symmetrical network such as a line the image impedance is the characteristic impedance and $\gamma_i$ is $\gamma l$.

## Lattice network and network functions <span class="tag">IES</span> <span class="tag">GATE</span>

**Symmetrical lattice:** series arms $Z_a$ (top and bottom), cross arms $Z_b$.

:::result
$$z_{11}=z_{22}=\frac{Z_b+Z_a}{2},\qquad z_{12}=z_{21}=\frac{Z_b-Z_a}{2},\qquad Z_0=\sqrt{Z_aZ_b}$$
:::

$z_{12}$ changes sign with frequency if the arms differ in kind, which is why lattices make all-pass (phase-correcting) sections.

| Network function | Ratio | Kind |
|---|---|---|
| $Z(s)=V_1/I_1$, $Y(s)=I_1/V_1$ | same port | driving point |
| $V_2/V_1$, $I_2/I_1$ | across ports | voltage, current transfer |
| $V_2/I_1$, $I_2/V_1$ | across ports | transfer impedance, admittance |

The $z$ and $y$ parameters are measured with a port open or shorted; a network function belongs to the circuit **as terminated**. Stability needs no poles in the right half plane and only simple poles on the $j\omega$ axis. For a driving-point function the same also holds for zeros, and the highest (and lowest) powers of numerator and denominator differ by at most one.

## Comparison table

| Device or line | Natural set | Why |
|---|---|---|
| BJT at audio frequency | $h$ | each is easy to measure |
| FET at high frequency | $y$ | shorts are easy to make with capacitors |
| Transmission line, cascaded stages | ABCD | multiplication |
| Feedback amplifiers | $z,y,h,g$ by topology | they add |

## Scaling table

| All impedances inside $\times k$ | Effect |
|---|---|
| $z$, $B$ | $\times k$ |
| $y$, $C$ | $\times1/k$ |
| $A$, $D$, $h_{12}$, $h_{21}$ | unchanged |
| image impedances | $\times k$ |

## Worked numericals

Numericals 1 and 4–8 use a T network with $Z_a=2$, $Z_b=4$, $Z_c=6$ Ω.

**1.** <span class="tag">GATE</span> Practice. Find $z$, $y$ and ABCD.

:::answer
$z=\begin{bmatrix}8&6\\6&10\end{bmatrix}$, $\Delta z=44$, $y=\dfrac1{44}\begin{bmatrix}10&-6\\-6&8\end{bmatrix}$; $A=4/3$, $B=22/3$ Ω, $C=1/6$ S, $D=5/3$. Check $AD-BC=1$.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. A series 10 Ω is followed by a shunt 0.1 S. ABCD?

:::answer
$\begin{bmatrix}1&10\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0.1&1\end{bmatrix}=\begin{bmatrix}2&10\\0.1&1\end{bmatrix}$.
:::

**3.** <span class="tag">GATE</span> Practice (MSQ). $h_{11}=1$ kΩ, $h_{12}=0$, $h_{21}=100$, $h_{22}=10$ µS. Is it reciprocal? Symmetrical?

:::answer
Neither: $h_{12}\ne-h_{21}$ and $\Delta h=0.01\ne1$. It models an amplifying device.
:::

**4.** <span class="tag">GATE</span> Practice. Find $h$.

:::answer
$h_{11}=4.4$ Ω, $h_{12}=0.6$, $h_{21}=-0.6$, $h_{22}=0.1$ S.
:::

**5.** <span class="tag">IES</span> Practice. Find $g$.

:::answer
$g_{11}=0.125$ S, $g_{12}=-0.75$, $g_{21}=0.75$, $g_{22}=5.5$ Ω.
:::

**6.** <span class="tag">GATE</span> Practice (NAT). Input impedance with a 10 Ω load.

:::answer
$(13.33+7.33)/(1.667+1.667)=6.2$ Ω. Check: $2+6\parallel14=6.2$.
:::

**7.** <span class="tag">GATE</span> Practice (NAT). Voltage ratio $V_2/V_1$ with 10 Ω load.

:::answer
$10/(13.33+7.33)=0.484$.
:::

**8.** <span class="tag">ISRO</span> Practice. Image impedance at port 1.

:::answer
$Z_{1o}=8$, $Z_{1s}=2+4\parallel6=4.4$; $\sqrt{35.2}=5.93$ Ω.
:::

**9.** <span class="tag">IES</span> Practice. Two identical networks with $z_1$ are in series (port condition met). New $z$?

:::answer
$2z_1$.
:::

## Concept questions

**Why does an ideal transformer have no $z$ parameters?**

:::answer
With port 2 open it forces $I_1=0$, so $V_1$ cannot be written in terms of the currents.
:::

**Why is a transistor model not reciprocal?**

:::answer
It contains a dependent source: the input controls the output far more than the reverse.
:::

**Why multiply ABCD for cascade?**

:::answer
The output voltage and current of one stage are exactly the input quantities of the next.
:::

**Why is a symmetrical reciprocal two-port fixed by just two numbers?**

:::answer
Reciprocity and symmetry each remove one unknown from the four.
:::
