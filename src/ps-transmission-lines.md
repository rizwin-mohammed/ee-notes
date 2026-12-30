# Transmission lines: parameters and performance

Four numbers describe a line: series resistance $R$, series inductance $L$, shunt capacitance $C$ and shunt conductance $G$ (usually neglected). This chapter finds $L$ and $C$ from the geometry, then uses them to predict voltages, currents and power.

## Conventions used on this page

- **Balanced and transposed** line, unless stated.
- Line constants $A,B,C,D$, $Z$, $Y$ are **per phase**.
- In power formulas: put $V_s,V_r$ as **line-to-line** kV to get **three-phase** MW and MVAr; put **phase** voltages to get **per-phase** power.
- Conductors are non-magnetic ($\mu_r=1$) unless stated.
- Symbols: $\delta$ load angle, $\delta_s$ skin depth, $\theta_A,\theta_B$ angles of $A$ and $B$, $\alpha+j\beta=\gamma$ propagation constant.

## Formulas at a glance

| Quantity | Formula |
|---|---|
| Inductance per phase | $L=2\times10^{-7}\ln\dfrac{D_{eq}}{D_s}$ H/m |
| Capacitance to neutral | $C=\dfrac{2\pi\varepsilon_0}{\ln (D_{eq}/D_{sC})}$ F/m |
| Equivalent spacing | $D_{eq}=\sqrt[3]{D_{ab}D_{bc}D_{ca}}$ |
| Solid round wire GMR | $r'=re^{-1/4}=0.7788r$ (for $L$ only) |
| Two-port | $V_s=AV_r+BI_r,\;\; I_s=CV_r+DI_r,\;\; AD-BC=1$ |
| Surge impedance, SIL | $Z_c=\sqrt{L/C},\;\; SIL=V_{LL}^2/Z_c$ |
| Real power received, lossless short line | $P=\dfrac{V_sV_r}{X}\sin\delta$ |

## Voltage levels in India

| Class | Levels |
|---|---|
| Low | 230 V single phase, 400/415 V three phase |
| Distribution (high voltage) | 11, 22, 33 kV |
| Sub-transmission and transmission | 66, 110, 132, 220 kV |
| Extra high | 400 kV, 765 kV |
| HVDC | ±500 kV and ±800 kV links, and a ±320 kV VSC link |

765 kV is the highest AC level in service. A 1200 kV test station exists at Bina, and a 1150 kV corridor was being planned in late 2026. Kerala's transmission uses 66, 110, 220 and 400 kV. Books use differing names for the bands (HV, EHV, UHV), so quote the numbers.

## Conductors

- **Solid:** strong, but stiff and with more skin effect.
- **Stranded:** flexible. With $n$ layers of equal strands (counting the centre wire as the first), strands $=3n^2-3n+1$ and overall diameter $=(2n-1)d$.
- **AAC** all aluminium; **AAAC** alloy; **ACSR** aluminium on a steel core, steel for strength and aluminium for current.

## Typical line parameters (for sanity checks) <span class="tag">Reference</span>

Approximate positive-sequence values at 50 Hz. Use the data in the question when given.

| Line | R (Ω/km) | X (Ω/km) | B (µS/km) | $Z_c$ (Ω) | SIL (MW) |
|---|---|---|---|---|---|
| 132 kV, ACSR Panther | 0.15 | 0.40 | 2.9 | 375 | 47 |
| 220 kV, ACSR Zebra | 0.078 | 0.40 | 2.9 | 375 | 130 |
| 400 kV, twin Moose | 0.031 | 0.33 | 3.5 | 310 | 515 |
| 765 kV, quad Bersimis | 0.012 | 0.28 | 4.3 | 260 | 2250 |

Cables: $Z_c$ about 30–60 Ω and $C$ roughly ten to thirty times that of an overhead line.

## Resistance and skin effect

$$R_{dc}=\frac{\rho l}{A},\qquad \frac{R_2}{R_1}=\frac{T+t_2}{T+t_1}$$

$T\approx228$ °C for aluminium and $234.5$ °C for copper.

**Why AC resistance is higher.** Filaments near the centre are linked by more flux than those near the surface, so they have more reactance. Current therefore crowds towards the surface (**skin effect**), using less of the cross-section. The skin depth is

$$\delta_s=\sqrt{\frac{2\rho}{\omega\mu}}$$

The skin **depth** $\delta_s$ becomes **smaller** as $f$ or $\mu$ rises. The skin **effect** ($R_{ac}/R_{dc}$) becomes **stronger** with higher $f$, higher $\mu$ and larger radius, because what matters is $r/\delta_s$. **Proximity effect** is the same kind of crowding caused by a neighbouring conductor's field, important in cables.

## Inductance

Start from $L=\lambda/I$: find the flux linkage per ampere, per metre of conductor. There is flux inside the wire and outside it, so do the two separately.

### Step 1: flux inside the conductor

{{fig:internal|A shell inside the wire links only part of the current.}}

:::derive Derivation
1. Current inside radius $y$: $I_y=Iy^2/r^2$
2. Ampère: $H_y=\dfrac{Iy}{2\pi r^2}$
3. Flux in shell: $d\phi=\mu_0H_y\,dy$
4. It links the fraction $y^2/r^2$
5. $d\lambda=\dfrac{\mu_0I}{2\pi r^4}y^3\,dy$
6. Integrate 0 to $r$: $\lambda_{int}=\dfrac{\mu_0I}{8\pi}$
:::

:::result Internal inductance
$$L_{int}=\frac{\mu_0}{8\pi}=0.5\times10^{-7}\ \text{H/m, whatever the radius}$$
:::

### Step 2: flux outside, up to distance D

{{fig:external|Outside the wire every flux line links the full current.}}

:::derive Derivation
1. Outside: $H_y=I/2\pi y$, links all of $I$
2. $\lambda_{ext}=2\times10^{-7}I\ln\dfrac Dr$
3. Add internal part: $2\times10^{-7}I\left(\dfrac14+\ln\dfrac Dr\right)$
4. Write $\dfrac14=\ln e^{1/4}$
5. $\lambda=2\times10^{-7}I\ln\dfrac{D}{re^{-1/4}}$
:::

:::result
$$L=2\times10^{-7}\ln\frac{D}{r'}\ \text{H/m},\qquad r'=0.7788\,r$$
A single-phase line has two such conductors in series: $L_{loop}=4\times10^{-7}\ln(D/r')$.
:::

:::trap Read the question

- "Inductance **per conductor**" uses $2\times10^{-7}$. "**Loop** inductance" uses $4\times10^{-7}$.
- $r'$ is a fictitious hollow tube radius that has the same total flux as the solid wire.
:::

If the conductor is magnetic, $L_{int}=\mu_0\mu_r/8\pi$ and $r'=re^{-\mu_r/4}$. The external flux is unchanged.

### Stranded and bundled conductors: GMR and GMD

- **GMR** ($D_s$): geometric mean of all distances *within* one phase, including each strand's own $r'$. For $n$ strands there are $n^2$ distances, so take the $n^2$-th root.
- **GMD** ($D_m$): geometric mean of all distances *between* two groups.

{{fig:bundle|Symmetrical bundles with spacing d.}}

| Bundle | GMR for inductance | GMR for capacitance |
|---|---|---|
| 2 | $\sqrt{r'd}$ | $\sqrt{rd}$ |
| 3 | $\sqrt[3]{r'd^2}$ | $\sqrt[3]{rd^2}$ |
| 4 | $1.09\sqrt[4]{r'd^3}$ | $1.09\sqrt[4]{rd^3}$ |

Where does 1.09 come from? Each sub-conductor sees $r'$, $d$, $d$ and $\sqrt2d$, giving $(r'\sqrt2 d^3)^{1/4}$, and $2^{1/8}=1.09$.

Bundling raises $D_s$, so $L$ falls, $C$ rises, SIL rises and the surface electric field (hence corona) falls.

### Three-phase lines and transposition

With unequal spacings the three phases have different flux linkages, so their voltage drops are unbalanced. **Transposition** rotates each conductor through every position.

{{fig:transpose|Each phase (black, blue, red) occupies each position for one third of the length.}}

:::derive Derivation
1. $I_a+I_b+I_c=0$
2. $\lambda_a=2\times10^{-7}\left(I_a\ln\dfrac1{D_s}+I_b\ln\dfrac1{D_{ab}}+I_c\ln\dfrac1{D_{ac}}\right)$
3. Transpose: average over three sections
4. $I_b$ and $I_c$ both see $\ln(1/D_{eq})$
5. Put $I_b+I_c=-I_a$
6. $\lambda_a=2\times10^{-7}I_a\ln\dfrac{D_{eq}}{D_s}$
:::

### Composite conductors: the general formula

Phase X has $m$ strands, phase Y has $n$ strands.

:::result
$$D_m=\sqrt[mn]{\prod_{i=1}^{m}\prod_{j=1}^{n}D_{ij}},\qquad D_s=\sqrt[m^2]{\prod_{i=1}^{m}\prod_{k=1}^{m}D_{ik}}\ \ (D_{ii}=r'),\qquad L_X=2\times10^{-7}\ln\frac{D_m}{D_s}$$
:::

:::answer

**Reference equations** (composite conductors):

- Inductance per conductor-side $L_X=2\times10^{-7}\ln\dfrac{D_m}{D_s}$ H/m, where $D_m$ is the geometric mean distance (GMD) between the two sides, $D_m=\left(\prod d_{ij}\right)^{1/(mn)}$ over all $mn$ pairs, and $D_s$ is the geometric mean radius (GMR) of one side: $D_s=\left(\prod d_{ii'}\right)^{1/n^2}$ including each wire's own $r'=0.7788r$.
- Loop inductance $=2L_X$ (two sides, same size).
- **Why:** $0.7788$: the internal flux linkage of a solid round wire is equivalent to that of a hollow wire of radius $e^{-1/4}r=0.7788r$.

Data: each side has 2 wires, $r=5$ mm, spacing $0.2$ m; sides $5$ m apart.

1. **Geometric mean distance between the two sides, $D_m$.**
   - The four distances between a wire of side 1 and a wire of side 2 are $5$, $5$, $\sqrt{5^2+0.2^2}$, $\sqrt{5^2+0.2^2}$.
   - $\sqrt{25+0.04}=\sqrt{25.04}=5.004$ m.
   - $D_m=(5\times5\times5.004\times5.004)^{1/4}$.
   - Take the square root of the product of each pair: $D_m=(5\times5.004)^{1/2}=(25.02)^{1/2}$.
   - $D_m=\mathbf{5.002}$ m.
2. **Geometric mean radius of one side, $D_s$.**
   - For two wires there are $n^2=4$ distances: $r'$, $r'$ (each wire to itself) and $d$, $d$ (between the wires). Here $r'=0.7788\times0.005=0.003894$ m and $d=0.2$ m.
   - $D_s=(r'\cdot d\cdot d\cdot r')^{1/4}=\sqrt{r'\,d}$.
   - $r'd=0.003894\times0.2=0.0007788$.
   - $D_s=\sqrt{0.0007788}=\mathbf{0.0279}$ m.
3. $L_X=2\times10^{-7}\ln\dfrac{5.002}{0.0279}=2\times10^{-7}\times5.189=\mathbf{1.038\ \mu H/m}$.
4. Loop inductance $=2L_X=2.08\ \mu$H/m $=\mathbf{2.08}$ mH/km.
5. Check: $\ln\dfrac{5.002}{0.0279}=\ln179.3=5.189$ ✓; for a single-wire-per-side line of radius $5$ mm at $5$ m the same formula gives a loop $L=4\times10^{-7}\ln\dfrac{5}{0.00389}=2.86\ \mu$H/m, larger, because two wires per side raise $D_s$ and so lower the inductance ✓.
:::

### Double-circuit three-phase line

Phase A is made of conductors $a$ and $a'$, and so on.

:::result
1. Between phases: $D_{AB}=\sqrt[4]{D_{ab}D_{ab'}D_{a'b}D_{a'b'}}$, similarly $D_{BC},D_{CA}$
2. $D_{eq}=\sqrt[3]{D_{AB}D_{BC}D_{CA}}$
3. Within a phase: $D_{sA}=\sqrt{D_s\,D_{aa'}}$, similarly $D_{sB},D_{sC}$
4. $D_{s,eq}=\sqrt[3]{D_{sA}D_{sB}D_{sC}}$
5. $L=2\times10^{-7}\ln(D_{eq}/D_{s,eq})$ H/m per phase
:::

For capacitance use the same steps with the real radius $r$ in place of $D_s$. Placing a–b–c on one side and c–b–a on the other (top to bottom) keeps same-phase wires far apart, raising $D_{s,eq}$ and lowering $L$.

### Untransposed line

With unequal spacing, the mutual fluxes from the other two currents do not cancel to one real logarithm. Writing $I_b=a^2I_a$ and $I_c=aI_a$ leaves a term with $j$ in $\lambda_a/I_a$. So each phase has a different, **complex** "inductance": the imaginary part behaves like a resistance that is positive in one phase and negative in another. Result: unequal voltage drops and unbalance.

:::trap Exam trigger: the frequency is doubled
- $L$ and $C$ do not change (skin effect ignored).
- $X_L$ doubles and $X_C$ halves.
- $Z_c$ of a lossless line does not change.
:::

## Capacitance

Charge sits on the **surface**, and there is no electric field inside the conductor. So there is no internal term, and the real radius $r$ is used.

:::derive Derivation
1. Gauss: $E=q/2\pi\varepsilon_0y$
2. $V_{12}=\dfrac{q}{2\pi\varepsilon_0}\ln\dfrac{D_2}{D_1}$
3. Single phase: add effects of $+q$ and $-q$
4. $V_{ab}=\dfrac{q}{\pi\varepsilon_0}\ln\dfrac Dr$
5. $C_{ab}=\dfrac{\pi\varepsilon_0}{\ln(D/r)}$
6. To neutral: $V_{an}=V_{ab}/2$, so capacitance doubles
:::

:::result
$$C_{an}=2C_{ab}=\frac{2\pi\varepsilon_0}{\ln(D/r)}\ \text{F/m}$$
Three phase, transposed: replace $D$ by $D_{eq}$ and $r$ by the capacitance GMR.
:::

**Effect of earth.** Earth is an equipotential. Replace it with image conductors of opposite charge.

{{fig:images|Method of images for a three-phase line.}}

$$C_n=\frac{2\pi\varepsilon_0}{\ln\dfrac{D_{eq}}{r}-\ln\dfrac{\sqrt[3]{H_{12}H_{23}H_{31}}}{\sqrt[3]{H_1H_2H_3}}}$$

Earth **increases** $C$ slightly.

### Single conductor near earth

$$C_{an}=\frac{2\pi\varepsilon}{\ln\left(\dfrac dr\cdot\dfrac{2h}{\sqrt{4h^2+d^2}}\right)}$$

for height $h$ with the return conductor $d$ away.

:::trap Useful check

- $LC=\mu_0\varepsilon_0$ if internal flux is ignored, so wave speed $1/\sqrt{LC}\approx3\times10^8$ m/s on an overhead line.
- Anything that lowers $L$ raises $C$.
:::

## What changes L and C

| Increase in | L | C |
|---|---|---|
| Length | up | up |
| Phase spacing | up | down |
| Conductor radius or bundle size | down | up |
| Height above ground | positive sequence: no change; zero sequence: changes | down (earth effect weakens) |
| Unsymmetrical spacing, untransposed | phases become unequal | |

Earth raises capacitance only slightly (a fraction of a percent on high lines). Handy forms:

:::derive
1. Start: $L=2\times10^{-7}\ln(D/r')$ H/m
2. Per km and in mH: multiply by $10^6$
3. Use $\ln x=2.303\log_{10}x$
4. $L=0.4605\log_{10}(D/r')$ mH/km
5. Capacitance: same steps with $2\pi\varepsilon_0/\ln(D/r)$
:::

:::result
$$L=0.4605\log_{10}\frac{D}{r'}\ \text{mH/km},\qquad C_{an}=\frac{0.02413}{\log_{10}(D/r)}\ \mu\text{F/km},\qquad C_{ab}=\frac{0.01207}{\log_{10}(D/r)}\ \mu\text{F/km}$$
:::

**Bundling** (usual from about 220–400 kV) raises GMR, lowers surface field, raises the disruptive voltage, lowers $L$, raises $C$, lowers $Z_c$ and raises SIL.

## Sequence values, hollow conductors and interference

| Quantity | Positive = negative | Zero |
|---|---|---|
| Series impedance | $Z_1=Z_2$ | $Z_0\approx2.5$ to $3.5\,Z_1$ |
| Capacitance | $C_1=C_2$ | $C_0<C_1$ |

- Zero-sequence current returns through earth and ground wire, so $Z_0$ depends strongly on the earth path. See <a class="xref" href="ps-faults.html#sequence-impedances">sequence impedances on the Faults page</a>.
- **Hollow or expanded conductors** (EHV): larger outer diameter for the same metal, so lower surface gradient, less corona and less skin effect.
- **Interference:** a power line current induces voltage in a nearby communication circuit. For one power conductor at distances $D_1$, $D_2$ from the two communication wires:

$$M=2\times10^{-7}\ln\frac{D_2}{D_1}\ \text{H/m},\qquad V=\omega MI\ \text{per metre}$$

With go and return power conductors $a,b$ and communication wires $1,2$: $M=2\times10^{-7}\ln\dfrac{D_{a2}D_{b1}}{D_{a1}D_{b2}}$. **Transposition** makes the induced voltages cancel.

## Short and medium lines

### Length classes

| Class | Usual limit | By frequency × length (some books) |
|---|---|---|
| Short | below 80 km | below about 4000 Hz·km |
| Medium | 80–250 km (some books: up to 160 km) | 4000–12000 Hz·km |
| Long | above that | above 12000 Hz·km |


Every line is a two-port: $\;V_s=AV_r+BI_r$, $\;I_s=CV_r+DI_r$. Use per-phase values with $Z=(r+j\omega L)l$ and $Y=j\omega Cl$.

| Model | Typical length | A | B | C | D |
|---|---|---|---|---|---|
| Short | below 80 km | $1$ | $Z$ | $0$ | $1$ |
| Nominal π | 80–250 km | $1+\frac{YZ}{2}$ | $Z$ | $Y\left(1+\frac{YZ}{4}\right)$ | $1+\frac{YZ}{2}$ |
| Nominal T | 80–250 km | $1+\frac{YZ}{2}$ | $Z\left(1+\frac{YZ}{4}\right)$ | $Y$ | $1+\frac{YZ}{2}$ |
| End condenser | 80–250 km | $1+YZ$ | $Z$ | $Y$ | $1$ |
| Long | above 250 km | $\cosh\gamma l$ | $Z_c\sinh\gamma l$ | $\dfrac{\sinh\gamma l}{Z_c}$ | $\cosh\gamma l$ |

{{fig:pimodel|}}
{{fig:tmodel|}}

:::derive Derivation of nominal π
1. Series current: $I=I_r+\dfrac Y2V_r$
2. $V_s=V_r+ZI$
3. $V_s=\left(1+\dfrac{YZ}2\right)V_r+ZI_r$
4. $I_s=I+\dfrac Y2V_s$
5. $I_s=Y\left(1+\dfrac{YZ}4\right)V_r+\left(1+\dfrac{YZ}2\right)I_r$
:::

### End-condenser model <span class="tag">PSC / KSEB</span>

{{fig:endc|The simplest medium-line model.}}

:::derive End-condenser constants
1. Current in the series branch: $I_s=I_r+YV_r$
2. So $I_s=YV_r+(1)I_r$, giving $C=Y$, $D=1$
3. $V_s=V_r+ZI_s$
4. $V_s=(1+YZ)V_r+ZI_r$, giving $A=1+YZ$, $B=Z$
5. Check: $AD-BC=(1+YZ)-ZY=1$
:::

:::trap Exam trigger: reciprocity and symmetry
- $AD-BC=1$ holds for **every** linear, passive, bilateral network, even an unsymmetrical one (end condenser, or line plus transformer in cascade).
- $A=D$ holds **only** if the network is symmetrical.
- End-condenser model: reciprocal but **not** symmetrical. On no load, $V_s/V_r=1+YZ$.
:::

### Voltage regulation

$$\%VR=\frac{|V_{r,NL}|-|V_{r,FL}|}{|V_{r,FL}|}\times100,\qquad |V_{r,NL}|=\frac{|V_s|}{|A|}$$

For a short line, approximately $\;\%VR\approx\dfrac{I_r(R\cos\phi\pm X\sin\phi)}{V_r}\times100\;$ (+ lagging, − leading).

- **Zero** regulation: leading load with $\tan\phi=R/X$.
- **Maximum** regulation: lagging load with $\tan\phi=X/R$.

- The two zero and maximum conditions come from the **approximate** drop formula. With $Z\angle\theta$: maximum regulation at lagging $\phi=\theta$; zero regulation near leading $\phi=90^\circ-\theta$. The exact zero condition is $\cos(\theta+\phi)=-\dfrac{IZ}{2V_r}$ with $\phi$ leading.

### Efficiency and charging current

- Any line: $\eta=P_r/P_s$.
- Short line only (same current everywhere): $\eta=P_r/(P_r+3I^2R)$.
- Charging current per phase: $I_c=\omega C V_{ph}\,l$.
- Three-phase charging reactive power: $Q_c=\omega C V_{LL}^2\,l$.

## Long lines

{{fig:element|A short element dx. Distance x is measured from the receiving end.}}

:::derive Long line equations, every step
1. Element $dx$ has series impedance $z\,dx$ and shunt admittance $y\,dx$
2. Voltage rises towards the source by the series drop: $dV=Iz\,dx$
3. Current rises by the shunt current: $dI=Vy\,dx$
4. So $\dfrac{dV}{dx}=zI$ and $\dfrac{dI}{dx}=yV$
5. Differentiate the first and use the second: $\dfrac{d^2V}{dx^2}=z\dfrac{dI}{dx}=zyV$
6. Put $\gamma^2=zy$. The solution is $V=C_1e^{\gamma x}+C_2e^{-\gamma x}$
7. Group as $V=K_1\cosh\gamma x+K_2\sinh\gamma x$ (same thing, easier at $x=0$)
8. At $x=0$, $V=V_r$: since $\cosh0=1$, $\sinh0=0$, $K_1=V_r$
9. Also $\dfrac{dV}{dx}=zI$. At $x=0$: $K_2\gamma=zI_r$
10. $\dfrac z\gamma=\dfrac z{\sqrt{zy}}=\sqrt{\dfrac zy}=Z_c$, so $K_2=I_rZ_c$
11. $I=\dfrac1z\dfrac{dV}{dx}$ then gives the current equation
:::

:::result
$$V(x)=V_r\cosh\gamma x+I_rZ_c\sinh\gamma x,\qquad I(x)=I_r\cosh\gamma x+\frac{V_r}{Z_c}\sinh\gamma x$$
$$\gamma=\sqrt{zy}=\alpha+j\beta,\qquad Z_c=\sqrt{z/y}$$
:::

**Equivalent π** (exact, unlike nominal π): $\;Z'=Z\dfrac{\sinh\gamma l}{\gamma l}$, $\quad\dfrac{Y'}{2}=\dfrac Y2\dfrac{\tanh(\gamma l/2)}{\gamma l/2}$.

### Series form (quick approximation)

$$A=D\approx1+\frac{ZY}2,\qquad B\approx Z\left(1+\frac{ZY}6\right),\qquad C\approx Y\left(1+\frac{ZY}6\right)$$

## Two-port relations worth memorising

**Open and short circuit tests** from the sending end, for a symmetrical line:

$$Z_{oc}=\frac AC,\qquad Z_{sc}=\frac BD,\qquad Z_c=\sqrt{Z_{oc}Z_{sc}},\qquad\tanh\gamma l=\sqrt{Z_{sc}/Z_{oc}}$$

**Cascade:** multiply the matrices in order, $\begin{bmatrix}A&B\\C&D\end{bmatrix}=M_1M_2$.

**Parallel** lines:

$$A=\frac{A_1B_2+A_2B_1}{B_1+B_2},\qquad B=\frac{B_1B_2}{B_1+B_2},\qquad D=\frac{D_1B_2+D_2B_1}{B_1+B_2}$$
$$C=C_1+C_2+\frac{(A_1-A_2)(D_2-D_1)}{B_1+B_2}$$

**Receiving end from sending end** (uses $AD-BC=1$): $\;V_r=DV_s-BI_s,\;\; I_r=-CV_s+AI_s$.

## Surge impedance loading and Ferranti effect

For a **lossless** line $\gamma=j\beta=j\omega\sqrt{LC}$, $Z_c=\sqrt{L/C}$, and

$$A=D=\cos\beta l,\quad B=jZ_c\sin\beta l,\quad C=\frac{j\sin\beta l}{Z_c}$$

**SIL** is the load delivered to a resistance equal to $Z_c$. Then the reactive power absorbed by $L$ equals that generated by $C$ everywhere: $I^2\omega L=V^2\omega C$, which gives $V/I=\sqrt{L/C}$. The voltage profile is flat.

{{fig:profile|Loading relative to SIL decides whether voltage rises or sags.}}

Typical $Z_c$: overhead about 250–400 Ω, cable about 30–60 Ω.

### Loadability curve (St. Clair) <span class="tag">GATE</span>

{{fig:stclair|Approximate permissible loading against line length.}}

| Length | What limits the load | Loading |
|---|---|---|
| below about 80 km | thermal rating | about 3 × SIL |
| about 80–320 km | voltage drop (about 5%) | falls towards 1.3 × SIL |
| above about 320 km | steady-state stability margin (30–35%, $\delta$ about 40–45°) | near or below SIL |

### Ferranti effect

On no load or light load, the receiving-end voltage exceeds the sending-end voltage. With $I_r=0$:

$$V_r=\frac{V_s}{\cos\beta l}\approx V_s\left(1+\frac{\omega^2LCl^2}{2}\right)$$

{{fig:ferranti|Lumped picture: the drop caused by charging current opposes the receiving voltage.}}

Remedy: shunt reactors. It is worse for longer lines, higher frequency and cables.

**With series resistance** the no-load rise is slightly **smaller** than on a lossless line.

### Quarter-wave and half-wave lossless lines <span class="tag">GATE</span>

**Start: make the long line lossless.**

:::derive Lossless line equations
1. $r=0$, $g=0$, so $z=j\omega L$ and $y=j\omega C$ (per unit length)
2. $\gamma=\sqrt{j\omega L\cdot j\omega C}=j\omega\sqrt{LC}=j\beta$
3. $Z_c=\sqrt{j\omega L/j\omega C}=\sqrt{L/C}$, a pure resistance
4. $\cosh j\theta=\dfrac{e^{j\theta}+e^{-j\theta}}2=\cos\theta$
5. $\sinh j\theta=\dfrac{e^{j\theta}-e^{-j\theta}}2=j\sin\theta$
6. Put these in the long line equations with $x=l$:
7. $V_s=V_r\cos\beta l+jZ_cI_r\sin\beta l$
8. $I_s=I_r\cos\beta l+j\dfrac{V_r}{Z_c}\sin\beta l$
:::

**Why these lengths are called quarter and half wave.**

:::derive Electrical length at 50 Hz
1. Wave speed on an overhead line $v=1/\sqrt{LC}\approx3\times10^8$ m/s
2. Wavelength $\lambda=v/f=3\times10^8/50=6000$ km
3. Phase constant $\beta=2\pi/\lambda$, so $\beta l=360^\circ\times l/6000$ km, that is $6^\circ$ per 100 km
4. Quarter wave: $\beta l=90^\circ$, so $l=1500$ km
5. Half wave: $\beta l=180^\circ$, so $l=3000$ km
:::

**Input impedance for any length** (load $Z_L=V_r/I_r$):

:::derive
1. $Z_{in}=\dfrac{V_s}{I_s}=\dfrac{V_r\cos\beta l+jZ_cI_r\sin\beta l}{I_r\cos\beta l+j(V_r/Z_c)\sin\beta l}$
2. Divide top and bottom by $I_r$: $\dfrac{Z_L\cos\beta l+jZ_c\sin\beta l}{\cos\beta l+j(Z_L/Z_c)\sin\beta l}$
3. Multiply top and bottom by $Z_c$
:::

:::result
$$Z_{in}=Z_c\,\frac{Z_L\cos\beta l+jZ_c\sin\beta l}{Z_c\cos\beta l+jZ_L\sin\beta l}$$
:::

#### Quarter-wave line

:::derive $\beta l=90^\circ$
1. $\cos90^\circ=0$, $\sin90^\circ=1$
2. $V_s=jZ_cI_r$ and $I_s=jV_r/Z_c$
3. So $A=D=0$, $B=jZ_c$, $C=j/Z_c$
4. $Z_{in}=Z_c\dfrac{jZ_c}{jZ_L}=\dfrac{Z_c^2}{Z_L}$
:::

What it means:

- **Impedance inverter.** A small load looks large from the source and a large load looks small.
- $I_r=-jV_s/Z_c$: with a fixed source voltage the **load current is fixed**, whatever the load. The line acts as a constant current source.
- $V_r=-jZ_cI_s$: the load voltage is set by the source current.

| Load | From line 2 | At the sending end |
|---|---|---|
| open, $I_r=0$ | $V_s=0$ unless $V_r\to\infty$ | looks like a **short**; with a stiff source $V_r$ grows without limit (extreme Ferranti) |
| short, $V_r=0$ | $I_s=0$ | looks like an **open** |
| $Z_L=Z_c$ | $V_s=jV_r$ | matched: same magnitude, $90^\circ$ apart |
| $L$ | $Z_c^2/j\omega L$ | looks capacitive |

#### Half-wave line

:::derive $\beta l=180^\circ$
1. $\cos180^\circ=-1$, $\sin180^\circ=0$
2. $V_s=-V_r$ and $I_s=-I_r$
3. So $A=D=-1$, $B=C=0$
4. $Z_{in}=\dfrac{V_s}{I_s}=\dfrac{V_r}{I_r}=Z_L$
:::

What it means:

- The line **repeats** the load: same magnitudes, $180^\circ$ reversed.
- No regulation and no Ferranti rise at the far end, at any load: $\lvert V_r\rvert=\lvert V_s\rvert$.
- The **middle** of the line is not safe. Put $x=l/2$ ($\beta x=90^\circ$): $V_m=jZ_cI_r$. At unity power factor $\lvert V_m\rvert/\lvert V_r\rvert=Z_cI_r/V_r=P/SIL$. At twice SIL the midpoint is at 2 pu; at no load it is 0.

#### Why: the reflected wave view

The load is felt at the input only through the reflected wave, which travels there and back, a distance $2l$. Quarter wave: the round trip is $180^\circ$, so the reflection returns **inverted** (open looks like short). Half wave: the round trip is $360^\circ$, so it returns **unchanged** (open looks like open).

#### Power limit and length

:::derive
1. Lossless line: $B=jZ_c\sin\beta l$
2. So $P=\dfrac{\lvert V_s\rvert\lvert V_r\rvert}{Z_c\sin\beta l}\sin\delta$
3. With rated voltage at both ends, $\lvert V\rvert^2/Z_c=SIL$
4. $P_{max}=SIL/\sin\beta l$
:::

| Length | $\beta l$ | $P_{max}$ |
|---|---|---|
| 300 km | $18^\circ$ | $3.24\times$ SIL |
| 600 km | $36^\circ$ | $1.70\times$ SIL |
| 1500 km | $90^\circ$ | $1.00\times$ SIL |

## Power flow

With $V_s\angle\delta$, $V_r\angle0$ and a series reactance $X$:

:::derive Derivation
1. $S_r=V_rI^*$
2. $I=\dfrac{V_s\angle\delta-V_r}{jX}$
3. Substitute and take the conjugate
4. Separate real and imaginary parts
5. $P=\dfrac{V_sV_r}{X}\sin\delta$, $Q=\dfrac{V_sV_r\cos\delta-V_r^2}{X}$
:::

:::result
$$P_r=\frac{V_sV_r}{X}\sin\delta,\qquad Q_r=\frac{V_sV_r}{X}\cos\delta-\frac{V_r^2}{X}$$
:::

$P$ depends mainly on the angle $\delta$, $Q$ mainly on the voltage difference.

### Inductive and resistive line compared <span class="tag">GATE</span>

| Line | $P_r$ | $Q_r$ | What controls what |
|---|---|---|---|
| Pure $X$ | $\dfrac{V_sV_r}{X}\sin\delta$ | $\dfrac{V_sV_r\cos\delta-V_r^2}{X}$ | $P$ by $\delta$; $Q$ by $\lvert V_s\rvert-\lvert V_r\rvert$ |
| Pure $R$ | $\dfrac{V_sV_r\cos\delta-V_r^2}{R}$ | $-\dfrac{V_sV_r}{R}\sin\delta$ | $P$ by $\lvert V_s\rvert-\lvert V_r\rvert$; $Q$ by $-\delta$ |

The roles **swap** on a resistive line.

### General line: both ends <span class="tag">GATE</span> <span class="tag">IES</span>

**The assumption (only notation):**

| Quantity | Written as | Meaning |
|---|---|---|
| $V_r$ | $\lvert V_r\rvert\angle0$ | reference |
| $V_s$ | $\lvert V_s\rvert\angle\delta$ | $\delta$ = angle by which the sending voltage leads |
| $A=D$ | $\lvert A\rvert\angle\theta_A$ | $\theta_A$ small, a few degrees |
| $B$ | $\lvert B\rvert\angle\theta_B$ | $\theta_B$ near the impedance angle, $70^\circ$ to $85^\circ$ |

Some books write $\alpha=\theta_A$ and $\beta=\theta_B$.

:::derive Receiving end, line by line
1. Two-port equation: $V_s=AV_r+BI_r$
2. Make the unknown current the subject: $I_r=\dfrac{V_s}{B}-\dfrac{AV_r}{B}$
3. Divide the phasors (divide magnitudes, subtract angles):
4. $I_r=\dfrac{\lvert V_s\rvert}{\lvert B\rvert}\angle(\delta-\theta_B)-\dfrac{\lvert A\rvert\lvert V_r\rvert}{\lvert B\rvert}\angle(\theta_A-\theta_B)$
5. Complex power: $S_r=V_rI_r^*=\lvert V_r\rvert I_r^*$
6. Conjugate reverses every angle of the current:
7. $I_r^*=\dfrac{\lvert V_s\rvert}{\lvert B\rvert}\angle(\theta_B-\delta)-\dfrac{\lvert A\rvert\lvert V_r\rvert}{\lvert B\rvert}\angle(\theta_B-\theta_A)$
8. Multiply by $\lvert V_r\rvert$:
9. $S_r=\dfrac{\lvert V_s\rvert\lvert V_r\rvert}{\lvert B\rvert}\angle(\theta_B-\delta)-\dfrac{\lvert A\rvert\lvert V_r\rvert^2}{\lvert B\rvert}\angle(\theta_B-\theta_A)$
10. Real part ($\cos$) is $P_r$, imaginary part ($\sin$) is $Q_r$
:::

:::why Where does the angle $\theta_B-\delta$ come from?

- The current driven by $V_s$ passes through $B$, so it has angle $\delta-\theta_B$: the voltage angle $\delta$, pulled back by the impedance angle $\theta_B$.
- Power angle is voltage angle minus current angle: $0-(\delta-\theta_B)=\theta_B-\delta$.
- The conjugate in $VI^*$ does exactly this subtraction.
:::

:::result Receiving end
$$P_r=\frac{|V_s||V_r|}{|B|}\cos(\theta_B-\delta)-\frac{|A||V_r|^2}{|B|}\cos(\theta_B-\theta_A)$$
$$Q_r=\frac{|V_s||V_r|}{|B|}\sin(\theta_B-\delta)-\frac{|A||V_r|^2}{|B|}\sin(\theta_B-\theta_A)$$
:::

:::derive Sending end, line by line
1. Reverse equation: $V_r=DV_s-BI_s$
2. So $I_s=\dfrac{DV_s}{B}-\dfrac{V_r}{B}$
3. $I_s=\dfrac{\lvert D\rvert\lvert V_s\rvert}{\lvert B\rvert}\angle(\theta_D+\delta-\theta_B)-\dfrac{\lvert V_r\rvert}{\lvert B\rvert}\angle(-\theta_B)$
4. $S_s=V_sI_s^*$, with $V_s=\lvert V_s\rvert\angle\delta$
5. In the first term $\delta$ cancels; in the second it adds
6. $S_s=\dfrac{\lvert D\rvert\lvert V_s\rvert^2}{\lvert B\rvert}\angle(\theta_B-\theta_D)-\dfrac{\lvert V_s\rvert\lvert V_r\rvert}{\lvert B\rvert}\angle(\theta_B+\delta)$
:::

:::result Sending end
$$P_s=\frac{|D||V_s|^2}{|B|}\cos(\theta_B-\theta_D)-\frac{|V_s||V_r|}{|B|}\cos(\theta_B+\delta)$$
$$Q_s=\frac{|D||V_s|^2}{|B|}\sin(\theta_B-\theta_D)-\frac{|V_s||V_r|}{|B|}\sin(\theta_B+\delta)$$
:::

Line loss $=P_s-P_r$. With line-to-line voltages in kV and $B$ in ohms, the answers are **three-phase** MW and MVAr.

Short line, $Z\angle\theta$: put $\lvert A\rvert=1$, $\theta_A=0$, $B=Z$, $\theta_B=\theta$. Lossless short line, $B=X\angle90^\circ$: the equations reduce to $\dfrac{V_sV_r}X\sin\delta$ and $\dfrac{V_sV_r\cos\delta-V_r^2}X$.

### Power circle diagram, step by step <span class="tag">GATE</span> <span class="tag">IES</span>

**Why it is a circle.** Line 9 above is (fixed phasor) + (phasor of fixed length, changing angle).

:::derive Equation of the receiving-end circle
1. With $\lvert V_s\rvert$, $\lvert V_r\rvert$ fixed, only $\delta$ can change
2. Put $P_0=-\dfrac{\lvert A\rvert\lvert V_r\rvert^2}{\lvert B\rvert}\cos(\theta_B-\theta_A)$, $Q_0$ the same with $\sin$, and $R=\dfrac{\lvert V_s\rvert\lvert V_r\rvert}{\lvert B\rvert}$
3. $P_r-P_0=R\cos(\theta_B-\delta)$
4. $Q_r-Q_0=R\sin(\theta_B-\delta)$
5. Square and add; $\cos^2+\sin^2=1$ removes $\delta$
6. $(P_r-P_0)^2+(Q_r-Q_0)^2=R^2$: a circle, centre $(P_0,Q_0)$, radius $R$
:::

{{fig:circlebuild|Receiving-end circle drawn to scale for the example. Each value of δ is one point on it.}}

:::answer

**Reference equations** (receiving-end power circle):

- $P_r+jQ_r=\dfrac{|V_s||V_r|}{|B|}\angle(\theta_B-\delta)-\dfrac{|A||V_r|^2}{|B|}\angle(\theta_B-\theta_A)$.
- The circle centre is the second term's negative, i.e. $(P_0,Q_0)=\left(-\dfrac{|A|V_r^2}{|B|}\cos(\theta_B-\theta_A),\ -\dfrac{|A|V_r^2}{|B|}\sin(\theta_B-\theta_A)\right)$ and the radius is $\dfrac{|V_s||V_r|}{|B|}$.
- Symbols: $A,B$ are the ABCD constants of the line, $\delta$ the angle between $V_s$ and $V_r$, powers in MVA for voltages in kV and $B$ in Ω.

Data: $A=0.95\angle0.8^\circ$, $B=100\angle75^\circ$ Ω, $V_s=V_r=220$ kV.

1. **Radius and centre.**
   - Radius $=\dfrac{V_sV_r}{|B|}=\dfrac{220\times220}{100}=\dfrac{48\,400}{100}=484$ MVA.
   - Centre distance from the origin $=\dfrac{|A|V_r^2}{|B|}=\dfrac{0.95\times48\,400}{100}=459.8$ MVA, at angle $\theta_B-\theta_A=75^\circ-0.8^\circ=74.2^\circ$.
   - $P_0=-459.8\cos74.2^\circ=-459.8\times0.2740=-125.2$ MW.
   - $Q_0=-459.8\sin74.2^\circ=-459.8\times0.9617=-442.4$ MVAr.
:::

**How to draw it:**

1. Draw $P$ (horizontal) and $Q$ (vertical) axes; choose one MVA scale for both.
2. Centre: length $\lvert A\rvert V_r^2/\lvert B\rvert=0.95\times220^2/100=459.8$ MVA, at angle $\theta_B-\theta_A=74.2^\circ$, drawn **downwards and to the left** because of the minus sign. So $(P_0,Q_0)=(-125.2,\,-442.4)$.
3. Radius: $V_sV_r/\lvert B\rvert=484$ MVA. Draw the circle.
4. From the centre draw a horizontal reference. The radius at angle $\theta_B-\delta$ above it gives the operating point.

**How the point moves with $\delta$:**

| $\delta$ | radius angle $\theta_B-\delta$ | $P_r$ (MW) | $Q_r$ (MVAr) |
|---|---|---|---|
| $0^\circ$ | $75^\circ$ | $0.1$ | $+25$ |
| $30^\circ$ | $45^\circ$ | $217$ | $-100$ |
| $35.8^\circ$ | $39.2^\circ$ | $250$ | $-137$ |
| $75^\circ=\theta_B$ | $0^\circ$ | $359$ (maximum) | $-442$ |

Increasing $\delta$ turns the radius **clockwise**. $P_r$ is largest when the radius is horizontal, $\theta_B-\delta=0$. Beyond that $P_r$ falls although $\delta$ rises, so this is the steady-state stability limit.

$$P_{r,max}=\frac{|V_s||V_r|}{|B|}-\frac{|A||V_r|^2}{|B|}\cos(\theta_B-\theta_A)\quad\text{at }\delta=\theta_B$$

Its $Q_r$ is $Q_0$, strongly negative: the receiving end must supply leading (capacitive) VArs there.

**Reading a load from the diagram:**

:::derive Load 250 MW at 0.8 lagging, both ends held at 220 kV
1. Load point: $P=250$, $Q=250\tan36.87^\circ=187.5$ (above the axis)
2. The line can deliver only points **on the circle** at this voltage
3. At $P=250$: $484\cos(75^\circ-\delta)=250+125.2$, so $\delta=35.8^\circ$
4. Line delivers $Q_r=484\sin39.2^\circ-442.4=-136.7$
5. Compensator supplies the vertical gap: $187.5-(-136.7)=$ **324 MVAr** capacitive
6. Sending end: $P_s=125.2-484\cos110.8^\circ=297$ MW, loss $47$ MW
:::

- Without the compensator the circle cannot pass through the load point, so $V_r$ falls until a smaller circle does.
- **Sending-end circle:** centre $(+125.2,+442.4)$ here, same radius $R$; $S_s$ lies at angle $\theta_B+\delta$ *subtracted* from the centre, so it turns anticlockwise as $\delta$ rises, and $P_s$ is largest at $\delta=180^\circ-\theta_B$.
- **Changing $\lvert V_s\rvert$** with $V_r$ fixed: same centre, different radius (concentric circles).

**Fixed resistance, which $X$ gives the most power?**

:::derive Best impedance for a given R
1. $P_{max}=\dfrac{V_sV_r}{Z}-\dfrac{V_r^2R}{Z^2}$
2. Differentiate with respect to $Z$: $-\dfrac{V_sV_r}{Z^2}+\dfrac{2V_r^2R}{Z^3}=0$
3. So $Z=2RV_r/V_s$
4. Only when $V_s=V_r$: $Z=2R$, so $X=\sqrt3R$
:::

## Reactive compensation

| | Series capacitor | Shunt capacitor | Shunt reactor |
|---|---|---|---|
| Main effect | Lowers net $X$ | Supplies $Q$ | Absorbs $Q$ |
| Used for | Power limit, stability | Voltage support at heavy load | Ferranti at light load |
| Watch for | Subsynchronous resonance | Output falls as $V^2$ | — |

### Series and shunt compensation <span class="tag">GATE</span> <span class="tag">IES</span>

**Starting point (uncompensated, lossless).** Per km: series reactance $x=\omega L$, shunt susceptance $b=\omega C$.

:::derive The three base quantities
1. $Z_c=\sqrt{L/C}$. Multiply top and bottom by $\omega$: $Z_c=\sqrt{\dfrac{\omega L}{\omega C}}=\sqrt{\dfrac xb}$
2. $\beta=\omega\sqrt{LC}=\sqrt{\omega L\cdot\omega C}=\sqrt{xb}$ per km
3. $SIL=V^2/Z_c$
:::

So compensation only has to tell us the **new $x'$ and $b'$**.

#### Series capacitor

:::derive $Z_c'$, $\beta'l$, SIL and power
1. Degree of compensation $k_{se}=X_C/X_L$, where $X_L=xl$
2. The capacitor voltage opposes the inductor voltage: $X'=X_L-X_C=X_L(1-k_{se})$
3. Spread evenly, per km: $x'=x(1-k_{se})$
4. Shunt side is untouched: $b'=b$
5. $Z_c'=\sqrt{\dfrac{x'}{b'}}=\sqrt{\dfrac{x(1-k_{se})}{b}}=Z_c\sqrt{1-k_{se}}$
6. $\beta'l=\sqrt{x'b'}\,l=\sqrt{x(1-k_{se})\,b}\,l=\beta l\sqrt{1-k_{se}}$
7. $SIL'=\dfrac{V^2}{Z_c'}=\dfrac{SIL}{\sqrt{1-k_{se}}}$
8. Short line power: $P=\dfrac{V_sV_r}{X'}\sin\delta=\dfrac{V_sV_r}{X_L(1-k_{se})}\sin\delta$
:::

$Z_c$ falls, the line becomes electrically **shorter**, SIL and power limit **rise**.

#### Shunt reactor

:::derive $Z_c'$, $\beta'l$ and SIL
1. Degree of compensation $k_{sh}=B_L/B_C$, where $B_C=bl$
2. Reactor current is opposite to charging current: $B'=B_C-B_L=B_C(1-k_{sh})$
3. Spread evenly, per km: $b'=b(1-k_{sh})$
4. Series side is untouched: $x'=x$
5. $Z_c'=\sqrt{\dfrac{x}{b(1-k_{sh})}}=\dfrac{Z_c}{\sqrt{1-k_{sh}}}$
6. $\beta'l=\sqrt{x\,b(1-k_{sh})}\,l=\beta l\sqrt{1-k_{sh}}$
7. $SIL'=\dfrac{V^2}{Z_c'}=SIL\sqrt{1-k_{sh}}$
:::

$Z_c$ rises, SIL **falls** to match the light load, so the Ferranti rise reduces.

#### Shunt capacitor

:::derive Same steps, susceptance adds
1. Let $k_{sc}=B_{added}/B_C$
2. Added capacitor is in the same direction as line capacitance: $b'=b(1+k_{sc})$
3. $Z_c'=\sqrt{\dfrac{x}{b(1+k_{sc})}}=\dfrac{Z_c}{\sqrt{1+k_{sc}}}$
4. $\beta'l=\beta l\sqrt{1+k_{sc}}$
5. $SIL'=SIL\sqrt{1+k_{sc}}$
:::

$Z_c$ falls and SIL **rises** (good at heavy load), but the line becomes electrically **longer**.

#### Both together

:::derive
1. $x'=x(1-k_{se})$ and $b'=b(1-k_{sh})$
2. $Z_c'=\sqrt{x'/b'}$ and $\beta'l=\sqrt{x'b'}\,l$ give the result below
3. For shunt capacitors replace $(1-k_{sh})$ by $(1+k_{sc})$
:::

:::result
$$Z_c'=Z_c\sqrt{\frac{1-k_{se}}{1-k_{sh}}},\qquad\beta'l=\beta l\sqrt{(1-k_{se})(1-k_{sh})},\qquad SIL'=SIL\sqrt{\frac{1-k_{sh}}{1-k_{se}}}$$
:::

| Compensation | $Z_c'$ | $\beta'l$ | SIL |
|---|---|---|---|
| series capacitor | falls | falls | rises |
| shunt reactor | rises | falls | falls |
| shunt capacitor | falls | rises | rises |

:::answer

**Reference equations** (compensation by a fraction $k$):

- Series capacitor cancels a fraction $k$ of $X$: $Z_c'=Z_c\sqrt{1-k}$, $\beta'l=\beta l\sqrt{1-k}$.
- Shunt reactor compensating a fraction $k$ of $Y$: $Z_c'=\dfrac{Z_c}{\sqrt{1-k}}$, $\beta'l=\beta l\sqrt{1-k}$.
- Shunt capacitor adding $k$ to $Y$: $Z_c'=\dfrac{Z_c}{\sqrt{1+k}}$, $\beta'l=\beta l\sqrt{1+k}$.
- **Why:** $Z_c=\sqrt{z/y}$ and $\beta=\sqrt{zy}$ (per unit length, lossless), so scaling $z$ or $y$ scales them as shown.
- $\text{SIL}=\dfrac{V^2}{Z_c}$, so SIL $\propto\dfrac1{Z_c'}$.

Data: $k=0.5$ in each case.

1. **Series capacitor** ($k=0.5$, so $X'=0.5X$).
   - $\sqrt{1-k}=\sqrt{0.5}=0.707$.
   - $Z_c'=0.707\,Z_c$ (reduced).
   - $\beta'l=0.707\,\beta l$.
   - SIL multiplies by $\dfrac{1}{0.707}=\mathbf{1.41}$.
2. **Shunt reactor:** $Z_c'=\dfrac{Z_c}{0.707}=\mathbf{1.41}Z_c$, $\beta'l=\mathbf{0.707}\beta l$, SIL $\times0.707$.
3. **Shunt capacitor** ($k=0.5$, so $Y'=1.5Y$).
   - $\sqrt{1.5}=1.2247$.
   - $Z_c'=\dfrac{Z_c}{1.2247}=\mathbf{0.816}\,Z_c$.
   - $\beta'l=1.2247\,\beta l=\mathbf{1.22}\,\beta l$.
   - SIL multiplies by $\dfrac{1}{0.816}=1.22$.
4. Check: $Z_c'\,\times\,$SIL factor $=1$ in each case ($0.707\times1.41=1$, $1.41\times0.707=1$, $0.816\times1.22=1$) ✓.
:::

Series compensation, with $k$ usually 0.25 to 0.7, can resonate with turbine shaft modes (subsynchronous resonance).

:::derive Electrical resonant frequency
1. At frequency $f$: $X_L(f)=X_L\,f/f_0$ and $X_C(f)=X_C\,f_0/f$
2. Resonance: $X_L\,f_{er}/f_0=X_C\,f_0/f_{er}$
3. $f_{er}=f_0\sqrt{X_C/X_L}$, with $X_L$ the total series inductive reactance of the circuit
:::

### Where a series capacitor sits

Its voltage $-jIX_C$ opposes the inductive drop, so the voltage **jumps up** at the capacitor's location. Placing it mid-line or in two banks keeps the profile within limits.

### Midpoint shunt compensation (SVC or STATCOM) <span class="tag">GATE</span>

The compensator holds the midpoint at the same voltage $V$ as both ends.

:::derive Why the power limit doubles
1. Without compensation: $P=\dfrac{V^2}{X}\sin\delta$
2. With midpoint held, the line is two halves of reactance $X/2$
3. Each half has angle $\delta/2$
4. $P=\dfrac{V^2}{X/2}\sin\dfrac\delta2=\dfrac{2V^2}{X}\sin\dfrac\delta2$
5. Maximum $=2V^2/X$, at $\delta=180^\circ$
6. First half delivers to the midpoint $Q=\dfrac{V^2}{X/2}\cos\dfrac\delta2-\dfrac{V^2}{X/2}$, which is negative: it takes $\dfrac{2V^2}{X}\left(1-\cos\dfrac\delta2\right)$ from the midpoint
7. Second half, as a sending end, draws the same amount from the midpoint
8. Compensator supplies both: $Q_c=\dfrac{4V^2}{X}\left(1-\cos\dfrac\delta2\right)$
:::

### Sizing a shunt capacitor at the load

1. Find $\delta$ from $P=\dfrac{V_sV_r}{X}\sin\delta$
2. Reactive power the line delivers: $Q_r=\dfrac{V_sV_r}{X}\cos\delta-\dfrac{V_r^2}{X}$
3. Capacitor: $Q_C=Q_{load}-Q_r$

:::answer

**Reference equations** (lossless line, $A=\cos\beta l\approx1$, $B=jX$):

- $P_r=\dfrac{V_sV_r}{X}\sin\delta$ and $Q_r=\dfrac{V_sV_r\cos\delta-V_r^2}{X}$ (reactive power delivered **by the line** at the receiving end).
- The compensator at the receiving end must supply the difference between the load's $Q$ and what the line delivers: $Q_C=Q_{load}-Q_r$.

Data: $V_s=V_r=1$ pu, $X=0.5$ pu, load $1$ pu at $0.8$ lagging.

1. $\sin\delta=\dfrac{P_rX}{V_sV_r}=\dfrac{1\times0.5}{1}=0.5$, so $\delta=\mathbf{30^\circ}$.
2. $Q_r=\dfrac{1\times\cos30^\circ-1}{0.5}=\dfrac{0.866-1}{0.5}=\mathbf{-0.268}$ pu (the line delivers negative $Q$, i.e. absorbs it).
3. Load: $\tan\phi=\dfrac{0.6}{0.8}=0.75$, so $Q_{load}=1\times0.75=\mathbf{0.75}$ pu.
4. $Q_C=0.75-(-0.268)=\mathbf{1.018}\approx1.02$ pu capacitive.
5. Check: the vector sum of the line's $-0.268$ and the compensator's $1.018$ is the load's $0.75$ ✓.
:::

### Reactor needed to hold voltage on no load

:::derive Shunt reactor at the receiving end
1. Lossless line, reactor $X$ at receiving end
2. $I_r=V_r/jX$
3. $V_s=AV_r+BI_r$
4. $V_s=V_r\left(\cos\beta l+\dfrac{Z_c}{X}\sin\beta l\right)$
:::

:::derive Reactor value for equal end voltages
1. $\lvert V_s\rvert=\lvert V_r\rvert$, so the bracket equals 1: $\cos\beta l+\dfrac{Z_c}X\sin\beta l=1$
2. $\dfrac{Z_c}X\sin\beta l=1-\cos\beta l$
3. $X=Z_c\,\dfrac{\sin\beta l}{1-\cos\beta l}$
4. Half-angle: $\sin\beta l=2\sin\dfrac{\beta l}2\cos\dfrac{\beta l}2$
5. Half-angle: $1-\cos\beta l=2\sin^2\dfrac{\beta l}2$
6. Divide: cancel 2 and one $\sin\dfrac{\beta l}2$
7. $X=Z_c\,\dfrac{\cos(\beta l/2)}{\sin(\beta l/2)}=\dfrac{Z_c}{\tan(\beta l/2)}$
:::

:::result For $|V_s|=|V_r|$
$$X=\frac{Z_c\sin\beta l}{1-\cos\beta l}=\frac{Z_c}{\tan(\beta l/2)},\qquad Q_{reactor}=\frac{V_r^2}{X}$$
:::

:::trap $Z_c/\tan$, not $Z_c\tan$

- Check with a very short line: there is almost no charging current, so the reactor should be very weak, that is $X$ very large.
- $Z_c/\tan(\beta l/2)\to\infty$ is right; $Z_c\tan(\beta l/2)\to0$ would be a short circuit.
- Example: 300 km, $\beta l=18^\circ$, $Z_c=400$ Ω gives $X=400/\tan9^\circ=2526$ Ω.
:::

## Travelling waves

A sudden voltage (switching or lightning) moves along the line as a wave with speed $v=1/\sqrt{LC}$ and $V^+=Z_cI^+$. The backward wave has $V^-=-Z_cI^-$.

{{fig:reflect|A wave meeting a termination is partly reflected.}}

:::derive Derivation
1. At the load: $V=V^++V^-$
2. $I=(V^+-V^-)/Z_c$
3. Also $V=Z_LI$
4. $V^++V^-=\dfrac{Z_L}{Z_c}(V^+-V^-)$
5. $\Gamma=\dfrac{V^-}{V^+}=\dfrac{Z_L-Z_c}{Z_L+Z_c}$
:::

:::result
$$\Gamma_v=\frac{Z_L-Z_c}{Z_L+Z_c},\qquad\tau_v=1+\Gamma_v=\frac{2Z_L}{Z_L+Z_c},\qquad\Gamma_i=-\Gamma_v$$
:::

| Termination | Voltage at the end | Current at the end |
|---|---|---|
| Open | doubles | zero |
| Short | zero | doubles |
| $Z_L=Z_c$ | no reflection | no reflection |

At a junction, $Z_L$ is the parallel combination of all outgoing lines.

- Current: reflection $\Gamma_i=-\Gamma_v$, transmission $\tau_i=1+\Gamma_i=\dfrac{2Z_c}{Z_L+Z_c}$.
- Velocity $v=1/\sqrt{LC}=c/\sqrt{\mu_r\varepsilon_r}$; lower in cables. $\beta=\omega\sqrt{LC}$, wavelength $2\pi/\beta$ (6000 km at 50 Hz overhead).
- A line terminated in $Z_c$ behaves like an infinitely long line.
- Surge power $P=V^2/Z_c=I^2Z_c$. The wave carries equal electric and magnetic energy: $\tfrac12CV^2=\tfrac12LI^2$ per metre.
- **Distortionless line** (Heaviside): $R/L=G/C$. Then $\alpha=\sqrt{RG}$, $\beta=\omega\sqrt{LC}$, so all frequencies travel at one speed.

### Surge meeting an inductor or capacitor

At the first instant an inductor behaves as an open circuit and a capacitor as a short. The change is then exponential.

| Arrangement | Time constant |
|---|---|
| Inductor terminating line $Z_c$ | $L/Z_c$ (voltage $2V\to0$) |
| Capacitor terminating line $Z_c$ | $CZ_c$ (voltage $0\to2V$) |
| Series inductor between $Z_1$ and $Z_2$ | $L/(Z_1+Z_2)$ |
| Shunt capacitor at junction of $Z_1$, $Z_2$ | $C\,\dfrac{Z_1Z_2}{Z_1+Z_2}$ |

For the two junction cases, the voltage passed into $Z_2$ is $\dfrac{2VZ_2}{Z_1+Z_2}\left(1-e^{-t/\tau}\right)$.

### Several lines at a junction, Thevenin form, and cable crossings

{{fig:tjunction|A surge on line 1 reaches a junction with lines 2 and 3. The two outgoing lines act as one load Z₂∥Z₃.}}

:::derive Junction of three lines
1. Incident voltage $V$ on line 1 (impedance $Z_1$); the junction joins lines 2 and 3 ($Z_2$, $Z_3$).
2. The same voltage $V''$ appears at the start of lines 2 and 3, so the load seen by line 1 is $Z_L=Z_2\parallel Z_3$, i.e. $\dfrac1{Z_L}=\dfrac1{Z_2}+\dfrac1{Z_3}$.
3. Use the end-of-line result: $\dfrac{V''}{V}=\dfrac{2Z_L}{Z_L+Z_1}$. Divide numerator and denominator by $Z_LZ_1$: $\dfrac{V''}{V}=\dfrac{2/Z_1}{1/Z_1+1/Z_L}=\dfrac{2/Z_1}{1/Z_1+1/Z_2+1/Z_3}$.
4. Reflected wave: $\dfrac{V'}{V}=\dfrac{Z_L-Z_1}{Z_L+Z_1}=\dfrac{1/Z_1-1/Z_2-1/Z_3}{1/Z_1+1/Z_2+1/Z_3}$.
5. Current into line 2: $I_2''=V''/Z_2$, so $\dfrac{I_2''}{I}=\dfrac{V''/Z_2}{V/Z_1}=\dfrac{2/Z_2}{1/Z_1+1/Z_2+1/Z_3}$, and the same with $Z_3$ for line 3.
6. Check: $\tau_v=1+\Gamma_v$ ($V''=V+V'$): $1+\dfrac{1/Z_1-1/Z_2-1/Z_3}{\Sigma}=\dfrac{2/Z_1}{\Sigma}$ with $\Sigma=\sum1/Z$. ✓
:::

:::result Thevenin form for a surge

- Replace the incoming line by a source of **twice the incident voltage in series with its surge impedance**: $V_{th}=2V$, $Z_{th}=Z_1$.
- Then the voltage at any junction or termination is the ordinary voltage-divider answer, e.g. $V''=2V\dfrac{Z_L}{Z_1+Z_L}$.
- For a capacitor or inductor in the load, the same source and a first-order circuit give the exponential forms above.
:::

**Overhead line meeting a cable.** $Z_1=400\ \Omega$ (overhead), $Z_2=40\ \Omega$ (cable): $\tau_v=\dfrac{2\times40}{440}=0.18$, $\Gamma_v=\dfrac{40-400}{440}=-0.82$. The voltage entering the cable is only 18 % of the incident value and the wave is less steep, which is why a short cable length in front of a transformer protects it. Going from the cable to the overhead line ($\tau_v=2\times400/440=1.82$) does the opposite.

| Typical surge impedance | Value |
|---|---|
| overhead line | about 400 Ω |
| underground cable | about 40 Ω |
| transformer winding | thousands of ohms (behaves nearly as an open end for a fast surge) |
| ideal inductor / capacitor | ∞ at the first instant / 0 at the first instant |

If $Z_L>Z_c$ (a "denser" medium) the transmitted voltage exceeds the incident value ($0<\tau_v<2$); if $Z_L<Z_c$ it is smaller. A **Ferranti surge absorber** is a device that takes energy out of a travelling surge as eddy-current loss in a closed metal enclosure around a series coil, which lowers both the height and the steepness of the wave. Today surge arresters (ZnO) and shield wires do most of this work.

### Bewley lattice diagram (repeated reflections) <span class="tag">GATE</span>

A 100 V step, source resistance 25 Ω, line 50 Ω with one-way time $T$, load 150 Ω.

{{fig:bewley|Each arrow is one wave; add the waves that have arrived to get the voltage.}}

1. First wave: $100\times50/75=66.7$ V
2. $\Gamma_{load}=(150-50)/200=+\tfrac12$, $\Gamma_{source}=(25-50)/75=-\tfrac13$
3. Load voltage: 100 V at $T$, 83.3 V at $3T$, 86.1 V at $5T$
4. Final: $100\times150/175=85.7$ V

### Trapped charge

Opening a lightly loaded long line interrupts a capacitive current at a current zero, which is a voltage peak. The line can therefore stay charged at about **1 pu peak** (higher with the Ferranti rise). Reclosing against opposite-polarity source voltage can then give surges near 3 pu, which is why closing resistors or controlled switching are used.

## Overhead line design <span class="tag">PSC / KSEB</span>

The mechanical and economic side of a line is on the line design page, so it is written only once:

- <a class="xref" href="ps-cables-corona.html#sag-and-tension">Sag and tension, unequal supports, ice and wind</a>
- <a class="xref" href="ps-cables-corona.html#economic-voltage-and-span">Economic voltage (Still's formula) and economic span</a>
- <a class="xref" href="ps-cables-corona.html#conductor-volume-dc-against-ac">Conductor volume: DC against AC</a>
- <a class="xref" href="ps-cables-corona.html#line-hardware">Line hardware: ACSR notation, dampers, armour rods, earth wire</a>

## Key points

- ACSR: steel gives strength, aluminium carries current. Stranded count $3n^2-3n+1$ for $n$ layers.
- Skin effect rises with frequency, diameter and permeability; hence $R_{ac}>R_{dc}$. Proximity effect matters in cables.
- GMR of solid round conductor $r'=0.7788r$ (inductance only; capacitance uses $r$).
- Bundling: lowers $L$, raises $C$, lowers surface gradient, corona and interference.
- Larger spacing: $L$ up, $C$ down. Transposition balances the phases and reduces interference.
- Earth raises capacitance slightly.
- Short line < 80 km, medium 80–250 km, long > 250 km. $AD-BC=1$; $A=D$ for symmetry.
- $Z_c=\sqrt{z/y}$: overhead about 250–400 Ω, cable about 30–60 Ω. SIL $=V^2/Z_c$.
- Load below SIL: receiving voltage rises (Ferranti), use shunt reactors. Above SIL: voltage drops, use capacitors.
- Ferranti rise $\approx V_s\,\omega^2LCl^2/2$. Velocity $\approx3\times10^8$ m/s; 50 Hz wavelength 6000 km.

## Scaling and proportionality

| Quantity | Varies as | Quick check |
|---|---|---|
| Skin depth $\delta_s$ | $1/\sqrt{f\mu\sigma}$ | $f\times4$: depth halves |
| $L$, $C$ | independent of $f$ | $f\times2$: $X_L$ doubles, $X_C$ halves |
| SIL | $V_{LL}^2/Z_c$ | $V\times2$: SIL $\times4$ |
| Charging $Q_c$ | $fCV_{LL}^2l$ | $V\times2$: $Q_c\times4$ |
| Ferranti rise $\Delta V$ | $V_s\,f^2l^2LC$ | $l\times2$: rise about $\times4$ |
| Conductor volume (same $P,l$, loss) | $1/(V^2\cos^2\phi)$ | $V\times2$: one quarter |
| Sag $S$ | $wl^2/T$ | span $\times2$: sag $\times4$ |

## Practice numericals

**1.** Four identical strands of radius $r$ touch each other in a 2 × 2 square. Find the GMR.

:::answer
**Reference equation** (GMR of a stranded conductor of $m$ strands, each of own GMR $D_{ss}$ and mutual distances $d_{ij}$):
$$D_s=\Big(\prod_{i=1}^{m}\prod_{j=1}^{m}d_{ij}\Big)^{1/m^2}$$
where $d_{ii}=D_{ss}=0.7788r$ (the GMR of a solid round wire of radius $r$). There are $m^2=16$ distances.

1. Strand centres are $2r$ apart (the strands touch), so the square has side $2r$ and diagonal $2\sqrt2r$.
2. From any one strand: 1 distance to itself $0.7788r$, 2 to neighbours $2r$ each, 1 to the opposite corner $2\sqrt2r$.
3. All four strands are alike, so the product of 16 terms is $(0.7788r\cdot2r\cdot2r\cdot2\sqrt2r)^4$, and the 16th root is the fourth root of one strand's product:
$$D_s=(0.7788\times2\times2\times2.828)^{1/4}r=(8.81)^{1/4}r=\textbf{1.723}\,r$$
4. Check: the cluster is 4r across, so a GMR of $1.72r$ (greater than the single wire's $0.78r$) is sensible.
:::

**2.** A 400 km, 50 Hz line has $R=0.035$ Ω/km and $L=1$ mH/km. Assume it is modelled as nominal π (an approximation at this length). At what load angle is received power maximum?

:::answer
**Reference equations** (ABCD parameters, $V_s\angle\delta$ at the sending end, $V_r\angle0$ at the receiving end, $B=\lvert B\rvert\angle\theta_B$, $A=\lvert A\rvert\angle\theta_A$):
$$P_r=\frac{V_sV_r}{\lvert B\rvert}\cos(\theta_B-\delta)-\frac{\lvert A\rvert V_r^2}{\lvert B\rvert}\cos(\theta_B-\theta_A)$$
Only the first term changes with $\delta$. It is largest when $\cos(\theta_B-\delta)=1$, i.e. $\delta=\theta_B$.

1. For the nominal π model, $B=Z$ (the series impedance).
2. **Line parameters for 400 km.**
   - $R=0.035\ \Omega/\text{km}\times400\ \text{km}=14$ Ω.
   - $L=1\times10^{-3}\ \text{H/km}\times400\ \text{km}=0.4$ H.
   - $X=2\pi fL=2\pi\times50\times0.4=125.66$ Ω.
3. $B=14+j125.66$ Ω, so $\theta_B=\tan^{-1}\dfrac{125.66}{14}=$ **83.64°**.
4. This is the load angle at maximum power. It exceeds 45° because the line is mainly reactive, but it is still below 90°: the resistance (14 Ω) pulls it down from the lossless value of 90°.
:::

**3.** A 400 kV line has $L=1$ mH/km and $C=11.1$ nF/km. Find $Z_c$ and SIL.

:::answer
**Reference equations:**
$$Z_c=\sqrt{\frac LC},\qquad\text{SIL}=\frac{V_L^2}{Z_c}$$

- $L$ and $C$ per unit length, $V_L$ line voltage.
- SIL is the load at which the reactive power produced by $C$ equals that absorbed by $L$ along the line, so voltage is flat.

1. $Z_c=\sqrt{\dfrac{1\times10^{-3}}{11.1\times10^{-9}}}=\sqrt{9.009\times10^4}=$ **300 Ω**.
2. SIL $=\dfrac{(400\times10^3)^2}{300}=533\times10^6$ W $=$ **533 MW**.
:::

**4.** A lossless 50 Hz line is 300 km long with wave speed $3\times10^5$ km/s. Find the no-load receiving voltage if $V_s=220$ kV.

:::answer
**Reference equations** (lossless line, no load so $I_r=0$):
$$V_s=V_r\cos\beta l,\qquad\beta=\frac{\omega}{v}$$

- **Why.** The lossless line equations are $V_s=V_r\cos\beta l+jZ_cI_r\sin\beta l$.
- With $I_r=0$, only the first term remains, so $V_r=V_s/\cos\beta l$, a rise (the Ferranti effect).

1. $\beta=\dfrac{2\pi\times50}{3\times10^5}=1.0472\times10^{-3}$ rad/km.
2. $\beta l=1.0472\times10^{-3}\times300=0.3142$ rad $=18^\circ$.
3. $\cos18^\circ=0.9511$.
4. $V_r=\dfrac{220}{0.9511}=$ **231.3 kV** (a 5.1 % rise).
:::

**5.** A surge of 100 kV on an overhead line of 400 Ω enters a cable of 50 Ω. Find the transmitted voltage.

:::answer
**Reference equation** (a surge going from impedance $Z_1$ into $Z_2$):
$$\tau_v=\frac{V_t}{V_i}=\frac{2Z_2}{Z_1+Z_2},\qquad\rho_v=\frac{Z_2-Z_1}{Z_2+Z_1}=\tau_v-1$$

- **Why.** At the junction the voltage and current must be continuous.
- With incident $V_i$, reflected $V_r$, transmitted $V_t$: $V_i+V_r=V_t$ and $(V_i-V_r)/Z_1=V_t/Z_2$.
- Eliminating $V_r$ gives $\tau_v$.

1. $Z_1=400$ Ω, $Z_2=50$ Ω.
2. $\tau_v=\dfrac{2\times50}{400+50}=0.222$.
3. $V_t=0.222\times100=$ **22.2 kV**.
4. Reflection: $\rho_v=-0.778$, so $-77.8$ kV is reflected back. The cable (low $Z$) takes only a small share of the surge, which is why a short length of cable protects equipment.
:::

**6.** A line measures $Z_{oc}=800\angle-86^\circ$ Ω and $Z_{sc}=200\angle78^\circ$ Ω. Find $Z_c$.

:::answer
**Reference equations** (open-circuit and short-circuit tests on a line of characteristic impedance $Z_c$, propagation constant $\gamma$, length $l$):
$$Z_{oc}=Z_c\coth\gamma l,\qquad Z_{sc}=Z_c\tanh\gamma l\ \Rightarrow\ Z_{oc}Z_{sc}=Z_c^2$$
so $Z_c=\sqrt{Z_{oc}Z_{sc}}$.

1. Product: $800\angle-86^\circ\times200\angle78^\circ=160000\angle(-86^\circ+78^\circ)=160000\angle-8^\circ$.
2. Square root: magnitude $\sqrt{160000}=400$, angle $-8^\circ/2=-4^\circ$.
3. $Z_c=$ **400∠−4° Ω**. (The negative angle shows a slightly capacitive characteristic impedance, typical of a line with small series resistance.)
:::

**7.** 40% series compensation is added to a line. By what factor does the steady-state power limit rise (lossless short line)?

:::answer
**Reference equations:**
$$P_{max}=\frac{V_sV_r}{X_{net}},\qquad X_{net}=X_L-X_C=X_L(1-k),\quad k=\frac{X_C}{X_L}$$
$k$ is the degree of series compensation.

1. Without compensation $P_{max,0}=\dfrac{V_sV_r}{X_L}$.
2. With $k=0.4$: $X_{net}=0.6X_L$, so $P_{max}=\dfrac{V_sV_r}{0.6X_L}$.
3. Ratio $=\dfrac{1}{1-k}=\dfrac{1}{0.6}=$ **1.67**.
4. So the steady-state limit rises by 67 %. The same load is then carried at a smaller angle: $\sin\delta=\dfrac{PX_{net}}{V_sV_r}$.
:::

**8.** A lossless line with $X=0.5$ pu and both ends at 1 pu has an SVC holding the midpoint at 1 pu. Find the maximum power and the SVC output at $\delta=60^\circ$.

:::answer
**Reference equations.** The SVC holds the midpoint voltage $V_m=1$ pu, so the line is two halves, each of reactance $X/2$ with angle $\delta/2$ across it:
$$P=\frac{V\cdot V_m}{X/2}\sin\frac\delta2=\frac{2V^2}{X}\sin\frac\delta2,\qquad Q_{half}=\frac{V^2-VV_m\cos(\delta/2)}{X/2}=\frac{2V^2}{X}\Big(1-\cos\frac\delta2\Big)$$
The SVC supplies the reactive power of both halves: $Q_c=2Q_{half}=\dfrac{4V^2}{X}\left(1-\cos\dfrac\delta2\right)$.

1. $P_{max}$ occurs at $\delta/2=90^\circ$: $P_{max}=\dfrac{2\times1}{0.5}=$ **4 pu**. (Without the SVC, $V^2/X=2$ pu: it doubles.)
2. At $\delta=60^\circ$: $\delta/2=30^\circ$, $\cos30^\circ=0.866$.
3. $Q_c=\dfrac{4\times1}{0.5}(1-0.866)=8\times0.134=$ **1.07 pu**.
:::

**9.** Short line $Z=j0.5$ pu, $V_s=V_r=1$, $\delta=30^\circ$. Find $P_s$ and $Q_s$.

:::answer
**Reference equations** (lossless short line, $Z=jX$):
$$P_s=\frac{V_sV_r}{X}\sin\delta,\qquad Q_s=\frac{V_s^2-V_sV_r\cos\delta}{X}$$

- **Derivation.** $I=\dfrac{V_s\angle\delta-V_r}{jX}$, so $I^*=\dfrac{V_s\angle-\delta-V_r}{-jX}=\dfrac{j\,(V_s\angle-\delta-V_r)}{X}$.
- Then $S_s=(V_s\angle\delta)\,I^*=\dfrac{j\,(V_s^2-V_sV_r\angle\delta)}{X}=\dfrac{V_sV_r\sin\delta}{X}+j\,\dfrac{V_s^2-V_sV_r\cos\delta}{X}$.

1. $P_s=\dfrac{1\times1\times\sin30^\circ}{0.5}=\dfrac{0.5}{0.5}=$ **1 pu**.
2. $Q_s=\dfrac{1-\cos30^\circ}{0.5}=\dfrac{0.134}{0.5}=$ **+0.268 pu** (positive: reactive power flows out of the sending end, to be absorbed by the line reactance).
:::

## Past exam questions (worked)

Questions are reworded; try first.

<span class="tag">GATE 2014 · EE Paper 2 · Q42</span> A single-phase 50 Hz line has conductors of 1.6 cm diameter spaced 6 m apart. Find the capacitance to ground of each conductor per km.

:::answer
**Reference equation** (single-phase two-wire line, equal conductors, radius $r$, spacing $D$):
$$C_{ab}=\frac{\pi\varepsilon_0}{\ln(D/r)}\ \text{F/m (line to line)},\qquad C_{n}=2C_{ab}=\frac{2\pi\varepsilon_0}{\ln(D/r)}\ \text{(each conductor to the ground plane/neutral)}$$
**Why.** The two conductors with $+q$ and $-q$ are two capacitances $C_n$ in series between them, so $C_{ab}=C_n/2$.

1. $r=\dfrac{1.6\ \text{cm}}{2}=0.8$ cm $=0.008$ m. $D=6$ m, so $D/r=750$ and $\ln750=6.620$.
2. $2\pi\varepsilon_0=2\pi\times8.854\times10^{-12}=5.563\times10^{-11}$ F/m.
3. $C_n=\dfrac{5.563\times10^{-11}}{6.620}=8.40\times10^{-12}$ F/m.
4. Multiply by 1000 m/km: $C_n=$ **8.4 × 10⁻⁹ F/km**.

Note: some printed solutions show $10^{-19}$ F/km in the last line; that is a typo.
:::

<span class="tag">ISRO 2014 · Q42</span> Why are power lines transposed: skin effect, Ferranti effect, transmission loss, or interference with communication lines?

:::answer
**Reasoning.**

1. The three phase conductors are at different heights and spacings, so their mutual inductances and capacitances differ.
2. A parallel communication line picks up a voltage by mutual induction from the line current and by capacitive coupling. If the phases are not symmetrical, the unbalanced fluxes don't cancel.
3. Transposition rotates each conductor through all three positions, giving the same average $L$ and $C$ in each phase. The three induced voltages now sum to nearly zero.
4. So the answer is **interference with neighbouring communication lines** (the balancing of phase parameters is the mechanism). Skin effect and the Ferranti effect are not affected by transposition.
:::

<span class="tag">ISRO 2014 · Q44</span> What is the tendency of current to flow more near the surface than the core called?

:::answer

- **Definition.** At high frequency (or in a large conductor) the alternating flux inside the conductor induces eddy emfs that oppose current at the centre and assist it near the surface.
- So the current density falls with depth $x$ roughly as $e^{-x/\delta_s}$, with skin depth $\delta_s=\sqrt{\dfrac{2}{\omega\mu\sigma}}$.
- This is the **skin effect**.
- It raises the ac resistance above the dc value.
:::

<span class="tag">ISRO 2014 · Q58</span> The Ferranti effect appears on a long line when it is: lightly loaded, at full load unity pf, at full load 0.8 lag, or overloaded?

:::answer
**Reasoning.**

1. For a lossless line at no load, $V_r=\dfrac{V_s}{\cos\beta l}>V_s$: the receiving voltage is higher than the sending voltage.
2. The cause is the charging current $I_c=j\omega CV$ flowing through the line inductance, which gives a voltage rise $I_c\times X_L$ in phase with $V$.
3. A load current (especially lagging) produces an opposite voltage drop and cancels the rise.
4. So the Ferranti effect appears when the line is **lightly loaded** (or open). At full load there is no rise, and for an overloaded line the voltage falls.
:::

<span class="tag">ISRO 2015 · Q51</span> Why is series compensation used on EHV lines?

:::answer
**Reasoning with the power equation.** $P=\dfrac{V_sV_r}{X}\sin\delta$.

1. A series capacitor cancels part of the line reactance: $X_{net}=X_L-X_C$.
2. For the same power, $\sin\delta=\dfrac{PX_{net}}{V_sV_r}$ falls, so the operating angle is smaller and the margin to $90^\circ$ (and to the transient limit) is larger.
3. Also the maximum power $P_{max}=V_sV_r/X_{net}$ rises, which improves steady-state and transient **stability**.
4. It also improves voltage regulation (a capacitor drop opposes the inductive drop). It does not reduce fault current: reducing $X$ raises it.
:::

<span class="tag">IES 2010</span> A 220 kV, 40 km, three-phase line has 0.15 Ω/km and 1.5923 mH/km per phase. It supplies 381 MVA at 0.8 lagging. Find sending-end voltage, power, regulation and efficiency.

:::answer
**Reference equations** (short line, per phase):
$$V_s=V_r+I(R+jX),\quad\text{Regulation}=\frac{\lvert V_s\rvert-\lvert V_r\rvert}{\lvert V_r\rvert},\quad\eta=\frac{P_r}{P_s}=\frac{P_r}{P_r+3I^2R}$$
1. **Line parameters for 40 km.**
   - $R=0.15\ \Omega/\text{km}\times40\ \text{km}=6$ Ω.
   - Reactance per km: $\omega L'=2\pi\times50\times1.5923\times10^{-3}=0.5002$ Ω/km.
   - $X=0.5002\times40=20.0$ Ω.
2. **Current.**
   - Magnitude: $I=\dfrac{S}{\sqrt3V_L}=\dfrac{381\times10^6}{\sqrt3\times220\times10^3}=\dfrac{381\times10^6}{381\,051}=1000$ A $=1$ kA.
   - At $0.8$ lagging the angle is $-\cos^{-1}0.8=-36.87^\circ$.
   - $I=1\angle-36.87^\circ=1\times(0.8-j0.6)=0.8-j0.6$ kA.
3. $V_r=\dfrac{220}{\sqrt3}=127.02$ kV per phase (taken as the reference).
4. $I(R+jX)=(0.8-j0.6)(6+j20)=4.8+j16-j3.6+12=16.8+j12.4$ kV.
5. **Sending-end voltage and line value.**
   - $V_s=V_r+I(R+jX)=127.02+(16.8+j12.4)$.
   - Real part: $127.02+16.8=143.82$. Imaginary part: $12.4$. So $V_s=143.82+j12.4$ kV.
   - Magnitude: $\sqrt{143.82^2+12.4^2}=\sqrt{20\,684+153.8}=144.35$ kV per phase.
   - Angle: $\tan^{-1}\dfrac{12.4}{143.82}=4.9^\circ$.
   - Line voltage: $\sqrt3\times144.35=\mathbf{250}$ kV.
6. **Powers.**
   - Receiving power: $P_r=S\cos\phi=381\times0.8=304.8$ MW.
   - Loss in the three phases: $3I^2R=3\times(1\ \text{kA})^2\times6\ \Omega=18$ MW (kA² × Ω = MW).
   - $P_s=P_r+\text{loss}=304.8+18=\mathbf{322.8}$ MW.
7. Regulation $=\dfrac{144.35-127.02}{127.02}=$ **13.6 %**.
8. Efficiency $=\dfrac{304.8}{322.8}=$ **94.4 %**.
:::

<span class="tag">IES 2010</span> A 10 kV surge travels in a 50 Ω cable towards a 450 Ω overhead line. What voltage enters the line?

:::answer
**Reference equation:** $\tau_v=\dfrac{2Z_2}{Z_1+Z_2}$ (voltage transmitted from $Z_1$ into $Z_2$; derivation in question 5).

1. $Z_1=50$ Ω (cable, where the surge travels), $Z_2=450$ Ω (overhead line).
2. $\tau_v=\dfrac{2\times450}{50+450}=\dfrac{900}{500}=1.8$.
3. $V_t=1.8\times10=$ **18 kV**. A surge going from a low to a high impedance is **magnified** (reflection coefficient $+0.8$).
:::

<span class="tag">GATE 2010 · EE</span> A 1 pu voltage step on a lossless line reaches a terminating reactor. What is the voltage across it at that instant?

:::answer
**Reference equation:** $\tau_v=\dfrac{2Z_2}{Z_1+Z_2}$ with $Z_1$ the line surge impedance and $Z_2$ the termination.

1. A reactor ($Z=j\omega L$) does not let current change instantly: the first instant after the wave arrives, current is zero, so it behaves as an **open circuit**, $Z_2\to\infty$.
2. $\tau_v=\dfrac{2Z_2}{Z_1+Z_2}\to2$.
3. The voltage across the reactor at that instant is **2 pu**. It then decays towards 0 as the current builds up (time constant $L/Z_1$). Dually, a capacitor starts as a short circuit ($\tau_v=0$).
:::

<span class="tag">IES 2013</span> A 300 km, 400 kV line with $Z_c=400$ Ω and $\beta=0.002$ rad/km is on no load. Find the receiving-end reactor that keeps $V_r$ at 400 kV.

:::answer
**Reference equations** (lossless line, no load, a shunt reactor $X_L$ at the receiving end, so $I_r=V_r/(jX_L)$):
$$V_s=V_r\cos\beta l+jZ_c\sin\beta l\cdot I_r=V_r\Big(\cos\beta l+\frac{Z_c\sin\beta l}{X_L}\Big)$$

- For $V_r=V_s$: $X_L=\dfrac{Z_c\sin\beta l}{1-\cos\beta l}=Z_c\cot\dfrac{\beta l}2$.
- The reactor rating is $Q=\dfrac{V^2}{X_L}$.

1. $\beta l=0.002\times300=0.6$ rad.
2. $X_L=400\cot(0.3)=\dfrac{400}{\tan0.3}=\dfrac{400}{0.3093}=1293$ Ω.
3. $Q=\dfrac{(400\times10^3)^2}{1293}=123.7\times10^6$ VAr $=$ **123.7 MVAr**.
4. Check: the line without a reactor would have $V_r=400/\cos0.6=484.6$ kV; the reactor brings it back to 400 kV.
:::

<span class="tag">ISRO 2013</span> What is roughly the SIL of a 400 kV overhead line?

:::answer
**Reference equation:** $\text{SIL}=\dfrac{V_L^2}{Z_c}$ with $Z_c=\sqrt{L/C}\approx400\ \Omega$ for a single-conductor-per-phase overhead line (and 250–300 Ω with bundled conductors).

1. $\text{SIL}=\dfrac{(400\ \text{kV})^2}{400\ \Omega}=$ **about 400 MW**.
2. With a bundle, $Z_c$ falls to about 250–300 Ω, so SIL rises to about 530–640 MW, close to the 500–600 MW quoted for real 400 kV lines.
:::

## Interview questions

**Why is internal inductance independent of radius?**

:::answer
**Derivation of internal inductance.** Current $I$ is uniform over the cross-section of a round wire of radius $r$.

1. Current inside radius $x$: $I_x=I\dfrac{x^2}{r^2}$.
2. Ampère's law: $H_x\,2\pi x=I_x$, so $H_x=\dfrac{Ix}{2\pi r^2}$.
3. Energy per metre: $W=\int_0^r\tfrac12\mu_0H_x^2\,(2\pi x\,dx)=\dfrac{\mu_0I^2}{4\pi r^4}\int_0^rx^3dx=\dfrac{\mu_0I^2}{16\pi}$.
4. Equate to $\tfrac12L_{int}I^2$: $L_{int}=\dfrac{\mu_0}{8\pi}=\dfrac{4\pi\times10^{-7}}{8\pi}=0.5\times10^{-7}$ H/m.
5. The $r^4$ from $H_x^2$ cancels the $r^4$ from $\int x^3dx$, so the radius drops out: a larger wire has more volume, but the field inside it is weaker by the same factor.
:::

**Why bundle conductors on EHV lines?**

:::answer
**Reasoning with the equations.** With $n$ sub-conductors of radius $r$ on a bundle circle, the effective radius is $r_{eq}=(nrR^{n-1})^{1/n}$ (for the capacitance) and $D_s^b=(nD_sR^{n-1})^{1/n}$ (for inductance, with $D_s=0.7788r$), where $R$ is the bundle radius.
$$L=2\times10^{-7}\ln\frac{GMD}{D_s^b},\qquad C=\frac{2\pi\varepsilon_0}{\ln(GMD/r_{eq})},\qquad E_{max}\approx\frac{q}{2\pi\varepsilon_0\,n\,r}$$

1. $r_{eq}>r$ and $D_s^b>D_s$, so $L$ falls and $C$ rises.
2. The charge is shared among $n$ conductors, so the surface gradient $E_{max}$ is lower. Less corona, radio noise and loss.
3. A lower $Z_c=\sqrt{L/C}$ raises SIL $=V^2/Z_c$ and $P_{max}=V^2/X$ (lower $X$).
:::

**Why can't long AC cables carry much power?**

:::answer
**Reference equations:**
$$I_c=\omega CV_{ph}\ \text{per unit length},\qquad Q_c=3V_{ph}I_c=\omega CV_L^2\ \text{per unit length}$$
Cables have a much higher $C$ than overhead lines (about 0.2 μF/km against 0.01 μF/km), because the conductors are close together with a high-permittivity insulation.

1. Example: 132 kV cable, $C=0.2$ μF/km. $V_{ph}=76.2$ kV.
2. $I_c=2\pi\times50\times0.2\times10^{-6}\times76.2\times10^3=4.79$ A/km.
3. For a cable rated at 400 A, the charging current alone reaches the rating at $400/4.79\approx83$ km. Beyond that no load current can be carried.
4. In ac, the charging current grows linearly with length, so long cables carry mostly charging current. HVDC has no charging current in steady state, hence its use for long cables.
:::

**Is a line usually loaded at SIL?**

:::answer
**Reasoning.** The load a line can carry is limited by a different factor depending on length (St. Clair curve):

1. **Short lines (up to about 80 km):** limited by the **thermal rating** (conductor temperature and sag). They can carry several times SIL, since the reactive power imbalance is small.
2. **Medium lines (80 to 300 km):** limited by **voltage drop** (about 5 %). Typical loadability is 2 to 3 times SIL.
3. **Long lines (more than 300 km):** limited by **stability** ($\delta\le$ about 30° to 45°), around 1 to 1.5 times SIL.
4. So no: only the longest lines operate near SIL. Loading *at* SIL is a reference point (flat voltage profile and zero net reactive power along the line), not a normal operating target.
:::

