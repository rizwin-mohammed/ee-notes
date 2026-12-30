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
| ideal transformer, $a=V_s/V_p$ | $A=1/a,B=0,C=0,D=a$ | $z$, $y$ |

## Interconnections

{{fig:tpconnect|Which parameters add for which connection.}}

Series: $[z]=[z_1]+[z_2]$. Parallel: $[y]=[y_1]+[y_2]$. Series–parallel: $h$ adds. Parallel–series: $g$ adds. Cascade: $[T]=[T_1][T_2]$ in order.

:::trap Exam trigger: validity of adding

- Series or parallel addition holds only if each network still obeys the port condition (current into one terminal equals current out of its partner).
- An ideal 1:1 transformer at one port enforces it.
- Cascade needs no such check.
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
(The T network of this section: series arms $Z_a=2$ Ω at port 1 and $Z_b=4$ Ω at port 2, shunt arm $Z_c=6$ Ω.)

**Reference equations** (for a T network, by inspection with the other port open):
$$z_{11}=Z_a+Z_c,\quad z_{12}=z_{21}=Z_c,\quad z_{22}=Z_b+Z_c$$
$$\mathbf y=\mathbf z^{-1}=\frac{1}{\Delta z}\begin{bmatrix}z_{22}&-z_{12}\\-z_{21}&z_{11}\end{bmatrix},\quad A=\frac{z_{11}}{z_{21}},\ B=\frac{\Delta z}{z_{21}},\ C=\frac1{z_{21}},\ D=\frac{z_{22}}{z_{21}}$$
1. $z_{11}=2+6=8$, $z_{12}=z_{21}=6$, $z_{22}=4+6=10$ Ω.
2. $\Delta z=8\times10-6\times6=80-36=44$.
3. $\mathbf y=\dfrac1{44}\begin{bmatrix}10&-6\\-6&8\end{bmatrix}$ S.
4. $A=\dfrac86=\dfrac43$, $B=\dfrac{44}{6}=\dfrac{22}3$ Ω, $C=\dfrac16$ S, $D=\dfrac{10}6=\dfrac53$.
5. Check (reciprocal network): $AD-BC=\dfrac43\cdot\dfrac53-\dfrac{22}3\cdot\dfrac16=\dfrac{20}9-\dfrac{11}9=1$ ✓.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. A series 10 Ω is followed by a shunt 0.1 S. ABCD?

:::answer
**Reference equations** (cascade: multiply the ABCD matrices in the order of the signal flow):
$$\begin{bmatrix}A&B\\C&D\end{bmatrix}_{series\ Z}=\begin{bmatrix}1&Z\\0&1\end{bmatrix},\qquad\begin{bmatrix}A&B\\C&D\end{bmatrix}_{shunt\ Y}=\begin{bmatrix}1&0\\Y&1\end{bmatrix}$$
1. Series 10 Ω: $\begin{bmatrix}1&10\\0&1\end{bmatrix}$. Shunt 0.1 S: $\begin{bmatrix}1&0\\0.1&1\end{bmatrix}$.
2. Product: $\begin{bmatrix}1\cdot1+10\cdot0.1&1\cdot0+10\cdot1\\0\cdot1+1\cdot0.1&0+1\end{bmatrix}=$ **$\begin{bmatrix}2&10\\0.1&1\end{bmatrix}$**.
3. Check: $AD-BC=2\times1-10\times0.1=1$ ✓.
:::

**3.** <span class="tag">GATE</span> Practice (MSQ). $h_{11}=1$ kΩ, $h_{12}=0$, $h_{21}=100$, $h_{22}=10$ µS. Is it reciprocal? Symmetrical?

:::answer
**Reference conditions** for the hybrid ($h$) parameters:

- Reciprocal: $h_{12}=-h_{21}$.
- Symmetrical (in addition): $\Delta h=h_{11}h_{22}-h_{12}h_{21}=1$.

1. $h_{12}=0$ but $-h_{21}=-100$. They are not equal, so the network is **not reciprocal**.
2. $\Delta h=1000\times10\times10^{-6}-0\times100=0.01\neq1$, so it is **not symmetrical**.
3. A reciprocal network has the same transfer in both directions. Here $h_{12}=0$ means no reverse voltage feedback, while $h_{21}=100$ is a strong forward current gain: this is a one-way (unilateral) amplifier model, such as a transistor with a dependent source.
:::

**4.** <span class="tag">GATE</span> Practice. Find $h$.

:::answer
(The T network of this section: series arms $Z_a=2$ Ω at port 1 and $Z_b=4$ Ω at port 2, shunt arm $Z_c=6$ Ω.)

**Reference equations** (derived from the $z$ parameters):
$$h_{11}=\frac{\Delta z}{z_{22}},\quad h_{12}=\frac{z_{12}}{z_{22}},\quad h_{21}=-\frac{z_{21}}{z_{22}},\quad h_{22}=\frac1{z_{22}}$$
with $z_{11}=8$, $z_{12}=z_{21}=6$, $z_{22}=10$, $\Delta z=44$ (question 1).

1. $h_{11}=\dfrac{44}{10}=$ **4.4 Ω**.
2. $h_{12}=\dfrac{6}{10}=$ **0.6**.
3. $h_{21}=-\dfrac{6}{10}=$ **−0.6**.
4. $h_{22}=\dfrac1{10}=$ **0.1 S**.
5. Check: $h_{12}=-h_{21}$ ✓ (reciprocal).
:::

**5.** <span class="tag">IES</span> Practice. Find $g$.

:::answer
(The T network of this section: series arms $Z_a=2$ Ω at port 1 and $Z_b=4$ Ω at port 2, shunt arm $Z_c=6$ Ω.)

**Reference equations** (inverse hybrid, $g$ parameters, from $z$):
$$g_{11}=\frac1{z_{11}},\quad g_{12}=-\frac{z_{12}}{z_{11}},\quad g_{21}=\frac{z_{21}}{z_{11}},\quad g_{22}=\frac{\Delta z}{z_{11}}$$
1. $g_{11}=\dfrac18=$ **0.125 S**.
2. $g_{12}=-\dfrac68=$ **−0.75**.
3. $g_{21}=\dfrac68=$ **0.75**.
4. $g_{22}=\dfrac{44}8=$ **5.5 Ω**.
:::

**6.** <span class="tag">GATE</span> Practice (NAT). Input impedance with a 10 Ω load.

:::answer
(The T network of this section: series arms $Z_a=2$ Ω at port 1 and $Z_b=4$ Ω at port 2, shunt arm $Z_c=6$ Ω.)

**Reference equation** (input impedance of a terminated two-port):
$$Z_{in}=\frac{AZ_L+B}{CZ_L+D}$$
1. $A=\dfrac43$, $B=\dfrac{22}3$, $C=\dfrac16$, $D=\dfrac53$ (question 1), $Z_L=10$ Ω.
2. Numerator: $\dfrac43\times10+\dfrac{22}3=13.33+7.33=20.67$.
3. Denominator: $\dfrac16\times10+\dfrac53=1.667+1.667=3.333$.
4. $Z_{in}=\dfrac{20.67}{3.333}=$ **6.2 Ω**.
5. Check directly: $Z_{in}=Z_a+Z_c\parallel(Z_b+Z_L)=2+6\parallel14=2+\dfrac{6\times14}{20}=2+4.2=6.2$ Ω ✓.
:::

**7.** <span class="tag">GATE</span> Practice (NAT). Voltage ratio $V_2/V_1$ with 10 Ω load.

:::answer
(The T network of this section: series arms $Z_a=2$ Ω at port 1 and $Z_b=4$ Ω at port 2, shunt arm $Z_c=6$ Ω.)

**Reference equation** (voltage ratio of a terminated two-port):
$$\frac{V_2}{V_1}=\frac{Z_L}{AZ_L+B}$$
**Why.** With $V_2=I_2Z_L$ and $V_1=AV_2+BI_2'$ (receiving-end current $-I_2$), $V_1=V_2(A+B/Z_L)$.

1. $AZ_L+B=13.33+7.33=20.67$.
2. $\dfrac{V_2}{V_1}=\dfrac{10}{20.67}=$ **0.484**.
3. Check: $Z_{in}=6.2$; the node voltage across $Z_c\parallel14$ Ω $=V_1\dfrac{4.2}{2+4.2}=0.677V_1$, and $V_2=0.677V_1\times\dfrac{10}{14}=0.484V_1$ ✓.
:::

**8.** <span class="tag">ISRO</span> Practice. Image impedance at port 1.

:::answer
(The T network of this section: series arms $Z_a=2$ Ω at port 1 and $Z_b=4$ Ω at port 2, shunt arm $Z_c=6$ Ω.)

**Reference equation** (image impedance at port 1):
$$Z_{i1}=\sqrt{Z_{1o}Z_{1s}}$$
$Z_{1o}$ is the input impedance with port 2 open, $Z_{1s}$ with port 2 shorted.

1. $Z_{1o}=Z_a+Z_c=2+6=8$ Ω.
2. $Z_{1s}=Z_a+Z_b\parallel Z_c=2+\dfrac{4\times6}{4+6}=2+2.4=4.4$ Ω. (The text shows it as $2+4\parallel6$.)
3. $Z_{i1}=\sqrt{8\times4.4}=\sqrt{35.2}=$ **5.93 Ω**.
:::

**9.** <span class="tag">IES</span> Practice. Two identical networks with $z_1$ are in series (port condition met). New $z$?

:::answer
**Reference equation** (series–series connection: both inputs share one current, both outputs share one current, so the voltages add):
$$\mathbf V=\mathbf V_a+\mathbf V_b=(\mathbf z_a+\mathbf z_b)\mathbf I$$
1. Identical networks: $\mathbf z_a=\mathbf z_b=\mathbf z_1$.
2. $\mathbf z=\mathbf z_1+\mathbf z_1=$ **$2\mathbf z_1$**.
3. The "port condition" (equal current into each port's terminal pair) ensures that the parameters of each network are unchanged by the connection (otherwise Brune's test, the test for a connection, must be applied).
:::

## Concept questions

**Why does an ideal transformer have no $z$ parameters?**

:::answer
**Reasoning.** The $z$ parameters express the port voltages in terms of the currents: $V_1=z_{11}I_1+z_{12}I_2$.

1. For an ideal transformer, $V_1=\dfrac{V_2}{n}$ and $I_1=-nI_2$ hold as relations that **constrain** the ratio of the two currents.
2. To find $z_{11}$ we open port 2 ($I_2=0$), which forces $I_1=-nI_2=0$. Then $V_1$ can be anything (it equals $V_2/n$), so $z_{11}=V_1/I_1=\infty$ or indeterminate.
3. The currents $I_1,I_2$ cannot be set independently, so the matrix $\mathbf z$ does not exist. The ideal transformer is described by $h$ or ABCD parameters: $A=\dfrac1n$, $D=n$, $B=C=0$.
:::

**Why is a transistor model not reciprocal?**

:::answer
**Reasoning with the condition.** A two-port is reciprocal if $z_{12}=z_{21}$ (or $y_{12}=y_{21}$, $\Delta T=1$).

1. Passive networks of $R$, $L$, $C$ have this property. A transistor model contains a **dependent source**, for example $g_mv_{be}$ at the output.
2. The input affects the output through the source: $z_{21}$ or $y_{21}=g_m$ is large. The output does *not* affect the input (or only a very little): $y_{12}\approx0$.
3. So $z_{12}\ne z_{21}$ and the transistor is **non-reciprocal** (unilateral to a good approximation): that is exactly why it can amplify.
:::

**Why multiply ABCD for cascade?**

:::answer
**Reasoning.**

1. For stage 1: $\begin{bmatrix}V_1\\I_1\end{bmatrix}=\mathbf T_1\begin{bmatrix}V_2\\-I_2\end{bmatrix}$.
2. The output of stage 1 is the input of stage 2: $V_2=V_1'$ and $-I_2=I_1'$ (the sign convention for ABCD defines the current as flowing *out* of the output port, which is *into* the next stage).
3. So $\begin{bmatrix}V_1\\I_1\end{bmatrix}=\mathbf T_1\mathbf T_2\begin{bmatrix}V_2'\\-I_2'\end{bmatrix}$: the overall matrix is the product, in the order of the cascade. Other parameters (z, y, h) do not connect this way, which is why ABCD is used for cascades such as transmission lines.
:::

**Why is a symmetrical reciprocal two-port fixed by just two numbers?**

:::answer
**Reasoning with the parameters.** A general two-port has four independent numbers.

1. **Reciprocal:** $z_{12}=z_{21}$, which removes one unknown (three are left: $z_{11},z_{22},z_{12}$).
2. **Symmetrical:** the two ports can be swapped, $z_{11}=z_{22}$, which removes another (two are left: $z_{11}$ and $z_{12}$).
3. So only two numbers describe it. In ABCD form: $AD-BC=1$ (reciprocal) and $A=D$ (symmetrical), leaving $A$ and $B$, with $C=\dfrac{A^2-1}{B}$.
:::
