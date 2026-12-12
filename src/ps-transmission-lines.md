# Transmission lines: parameters and performance

Four numbers describe a line: series resistance $R$, series inductance $L$, shunt capacitance $C$ and shunt conductance $G$ (usually neglected). This chapter finds $L$ and $C$ from the geometry, then uses them to predict voltages, currents and power.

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

## Resistance and skin effect

$$R_{dc}=\frac{\rho l}{A},\qquad \frac{R_2}{R_1}=\frac{T+t_2}{T+t_1}$$

$T\approx228$ °C for aluminium and $234.5$ °C for copper.

**Why AC resistance is higher.** Filaments near the centre are linked by more flux than those near the surface, so they have more reactance. Current therefore crowds towards the surface (**skin effect**), using less of the cross-section. The skin depth is

$$\delta=\sqrt{\frac{2\rho}{\omega\mu}}$$

It gets stronger with higher frequency, larger diameter and higher permeability. **Proximity effect** is the same kind of crowding caused by a neighbouring conductor's field, important in cables.

## Inductance

Start from $L=\lambda/I$: find the flux linkage per ampere, per metre of conductor. There is flux inside the wire and outside it, so do the two separately.

### Step 1: flux inside the conductor

{{fig:internal|A shell inside the wire links only part of the current.}}

:::derive Derivation
Current inside radius $y$ is $I_y=I\,y^2/r^2$. Ampère's law on a circle of radius $y$:

$$H_y\,2\pi y=I\frac{y^2}{r^2}\;\Rightarrow\; H_y=\frac{Iy}{2\pi r^2}$$

Flux in the shell, per metre length: $d\phi=\mu_0H_y\,dy$. It links only the fraction $y^2/r^2$ of the conductor, so

$$d\lambda=\frac{y^2}{r^2}d\phi=\frac{\mu_0 I}{2\pi r^4}y^3\,dy
\quad\Rightarrow\quad\lambda_{int}=\frac{\mu_0I}{2\pi r^4}\int_0^r y^3dy=\frac{\mu_0 I}{8\pi}$$
:::

:::result Internal inductance
$$L_{int}=\frac{\mu_0}{8\pi}=0.5\times10^{-7}\ \text{H/m, whatever the radius}$$
:::

### Step 2: flux outside, up to distance D

{{fig:external|Outside the wire every flux line links the full current.}}

:::derive Derivation
For $y>r$: $H_y=I/2\pi y$, and the flux links all of $I$.

$$\lambda_{ext}=\int_r^D\frac{\mu_0 I}{2\pi y}dy=2\times10^{-7}\,I\ln\frac{D}{r}$$

Add the internal part:

$$\lambda=2\times10^{-7}I\left(\frac14+\ln\frac Dr\right)=2\times10^{-7}I\left(\ln e^{1/4}+\ln\frac Dr\right)=2\times10^{-7}I\ln\frac{D}{re^{-1/4}}$$
:::

:::result
$$L=2\times10^{-7}\ln\frac{D}{r'}\ \text{H/m},\qquad r'=0.7788\,r$$
A single-phase line has two such conductors in series: $L_{loop}=4\times10^{-7}\ln(D/r')$.
:::

:::trap Read the question
"Inductance **per conductor**" uses $2\times10^{-7}$. "**Loop** inductance" uses $4\times10^{-7}$. $r'$ is a fictitious hollow tube radius that has the same total flux as the solid wire.
:::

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
For phase $a$ in one section, with $I_a+I_b+I_c=0$:

$$\lambda_a=2\times10^{-7}\left(I_a\ln\frac1{D_s}+I_b\ln\frac1{D_{ab}}+I_c\ln\frac1{D_{ac}}\right)$$

Averaged over the three sections, both $I_b$ and $I_c$ see the mean of all three logarithms, which is $\ln(1/D_{eq})$. Then $I_b+I_c=-I_a$ gives

$$\lambda_a=2\times10^{-7}I_a\ln\frac{D_{eq}}{D_s}$$
:::

**Double circuit:** treat the two wires of a phase as one composite conductor. Placing them as a–b–c on one side and c–b–a (top to bottom) on the other keeps same-phase wires far apart, which raises $D_s$ and lowers $L$.

## Capacitance

Charge sits on the **surface**, and there is no electric field inside the conductor. So there is no internal term, and the real radius $r$ is used.

:::derive Derivation
Gauss's law around a line charge $q$ C/m: $E=q/2\pi\varepsilon_0 y$. The voltage between distances $D_1$ and $D_2$ is

$$V_{12}=\int_{D_1}^{D_2}E\,dy=\frac{q}{2\pi\varepsilon_0}\ln\frac{D_2}{D_1}$$

**Single phase** (charges $+q$ and $-q$): add the two contributions.

$$V_{ab}=\frac{q}{2\pi\varepsilon_0}\left[\ln\frac Dr-\ln\frac rD\right]=\frac{q}{\pi\varepsilon_0}\ln\frac Dr
\;\Rightarrow\; C_{ab}=\frac{\pi\varepsilon_0}{\ln(D/r)}$$

The neutral is midway, so $V_{an}=V_{ab}/2$ and capacitance to neutral doubles.
:::

:::result
$$C_{an}=2C_{ab}=\frac{2\pi\varepsilon_0}{\ln(D/r)}\ \text{F/m}$$
Three phase, transposed: replace $D$ by $D_{eq}$ and $r$ by the capacitance GMR.
:::

**Effect of earth.** Earth is an equipotential. Replace it with image conductors of opposite charge.

{{fig:images|Method of images for a three-phase line.}}

$$C_n=\frac{2\pi\varepsilon_0}{\ln\dfrac{D_{eq}}{r}-\ln\dfrac{\sqrt[3]{H_{12}H_{23}H_{31}}}{\sqrt[3]{H_1H_2H_3}}}$$

Earth **increases** $C$ slightly.

:::trap Useful check
$LC=\mu_0\varepsilon_0$ if internal flux is ignored, so wave speed $1/\sqrt{LC}\approx3\times10^8$ m/s on an overhead line. Anything that lowers $L$ raises $C$.
:::

## Short and medium lines

Every line is a two-port: $\;V_s=AV_r+BI_r$, $\;I_s=CV_r+DI_r$. Use per-phase values with $Z=(r+j\omega L)l$ and $Y=j\omega Cl$.

| Model | Typical length | A = D | B | C |
|---|---|---|---|---|
| Short | below 80 km | $1$ | $Z$ | $0$ |
| Nominal π | 80–250 km | $1+\frac{YZ}{2}$ | $Z$ | $Y\left(1+\frac{YZ}{4}\right)$ |
| Nominal T | 80–250 km | $1+\frac{YZ}{2}$ | $Z\left(1+\frac{YZ}{4}\right)$ | $Y$ |
| Long | above 250 km | $\cosh\gamma l$ | $Z_c\sinh\gamma l$ | $\dfrac{\sinh\gamma l}{Z_c}$ |

{{fig:pimodel|}}
{{fig:tmodel|}}

:::derive Derivation of nominal π
Current in the series branch: $I=I_r+\frac Y2V_r$. Then

$$V_s=V_r+ZI=\left(1+\frac{YZ}2\right)V_r+ZI_r$$

$$I_s=I+\frac Y2V_s=Y\left(1+\frac{YZ}4\right)V_r+\left(1+\frac{YZ}2\right)I_r$$
:::

### Voltage regulation

$$\%VR=\frac{|V_{r,NL}|-|V_{r,FL}|}{|V_{r,FL}|}\times100,\qquad |V_{r,NL}|=\frac{|V_s|}{|A|}$$

For a short line, approximately $\;\%VR\approx\dfrac{I_r(R\cos\phi\pm X\sin\phi)}{V_r}\times100\;$ (+ lagging, − leading).

- **Zero** regulation: leading load with $\tan\phi=R/X$.
- **Maximum** regulation: lagging load with $\tan\phi=X/R$.

## Long lines

{{fig:element|A short element dx. Distance x is measured from the receiving end.}}

:::derive Derivation
With $z, y$ per unit length: $\;dV=I\,z\,dx$ and $dI=V\,y\,dx$, so

$$\frac{dV}{dx}=zI,\qquad\frac{dI}{dx}=yV\qquad\Rightarrow\qquad\frac{d^2V}{dx^2}=zy\,V=\gamma^2V$$

General solution: $V=K_1\cosh\gamma x+K_2\sinh\gamma x$.

At $x=0$: $V=V_r$ gives $K_1=V_r$. Also $dV/dx=zI_r=K_2\gamma$, so $K_2=I_rz/\gamma=I_rZ_c$.
:::

:::result
$$V(x)=V_r\cosh\gamma x+I_rZ_c\sinh\gamma x,\qquad I(x)=I_r\cosh\gamma x+\frac{V_r}{Z_c}\sinh\gamma x$$
$$\gamma=\sqrt{zy}=\alpha+j\beta,\qquad Z_c=\sqrt{z/y}$$
:::

**Equivalent π** (exact, unlike nominal π): $\;Z'=Z\dfrac{\sinh\gamma l}{\gamma l}$, $\quad\dfrac{Y'}{2}=\dfrac Y2\dfrac{\tanh(\gamma l/2)}{\gamma l/2}$.

## Surge impedance loading and Ferranti effect

For a **lossless** line $\gamma=j\beta=j\omega\sqrt{LC}$, $Z_c=\sqrt{L/C}$, and

$$A=D=\cos\beta l,\quad B=jZ_c\sin\beta l,\quad C=\frac{j\sin\beta l}{Z_c}$$

**SIL** is the load delivered to a resistance equal to $Z_c$. Then the reactive power absorbed by $L$ equals that generated by $C$ everywhere: $I^2\omega L=V^2\omega C$, which gives $V/I=\sqrt{L/C}$. The voltage profile is flat.

{{fig:profile|Loading relative to SIL decides whether voltage rises or sags.}}

Typical $Z_c$: overhead about 250–400 Ω, cable about 30–60 Ω.

### Ferranti effect

On no load or light load, the receiving-end voltage exceeds the sending-end voltage. With $I_r=0$:

$$V_r=\frac{V_s}{\cos\beta l}\approx V_s\left(1+\frac{\omega^2LCl^2}{2}\right)$$

{{fig:ferranti|Lumped picture: the drop caused by charging current opposes the receiving voltage.}}

Remedy: shunt reactors. It is worse for longer lines, higher frequency and cables.

## Power flow and compensation

With $V_s\angle\delta$, $V_r\angle0$ and a series reactance $X$:

:::derive Derivation
$$S_r=V_r I^*=V_r\left(\frac{V_s\angle\delta-V_r}{jX}\right)^{\!*}$$

Separating real and imaginary parts:
:::

:::result
$$P_r=\frac{V_sV_r}{X}\sin\delta,\qquad Q_r=\frac{V_sV_r}{X}\cos\delta-\frac{V_r^2}{X}$$
:::

$P$ depends mainly on the angle $\delta$, $Q$ mainly on the voltage difference.

General line, with $A=|A|\angle\alpha$, $B=|B|\angle\beta$:

$$P_r=\frac{|V_s||V_r|}{|B|}\cos(\beta-\delta)-\frac{|A||V_r|^2}{|B|}\cos(\beta-\alpha)$$

| | Series capacitor | Shunt capacitor | Shunt reactor |
|---|---|---|---|
| Main effect | Lowers net $X$ | Supplies $Q$ | Absorbs $Q$ |
| Used for | Power limit, stability | Voltage support at heavy load | Ferranti at light load |
| Watch for | Subsynchronous resonance | Output falls as $V^2$ | — |

## Two-port relations worth memorising

**Open and short circuit tests** from the sending end, for a symmetrical line:

$$Z_{oc}=\frac AC,\qquad Z_{sc}=\frac BD,\qquad Z_c=\sqrt{Z_{oc}Z_{sc}},\qquad\tanh\gamma l=\sqrt{Z_{sc}/Z_{oc}}$$

**Cascade:** multiply the matrices in order, $\begin{bmatrix}A&B\\C&D\end{bmatrix}=M_1M_2$.

**Parallel** lines:

$$A=\frac{A_1B_2+A_2B_1}{B_1+B_2},\qquad B=\frac{B_1B_2}{B_1+B_2}$$

**Receiving end from sending end** (uses $AD-BC=1$): $\;V_r=DV_s-BI_s,\;\; I_r=-CV_s+AI_s$.

**Circle diagram:** for fixed $|V_s|$ and $|V_r|$, the locus of $P_r,Q_r$ is a circle with centre $-\dfrac{|A||V_r|^2}{|B|}\angle(\beta-\alpha)$ and radius $\dfrac{|V_s||V_r|}{|B|}$.

**Efficiency:** $\;\eta=\dfrac{P_r}{P_r+3I^2R}$. Receiving-end maximum power occurs at $\delta=\beta$:

$$P_{r,max}=\frac{|V_s||V_r|}{|B|}-\frac{|A||V_r|^2}{|B|}\cos(\beta-\alpha)$$

## Travelling waves

A sudden voltage (switching or lightning) moves along the line as a wave with speed $v=1/\sqrt{LC}$ and $V^+=Z_cI^+$. The backward wave has $V^-=-Z_cI^-$.

{{fig:reflect|A wave meeting a termination is partly reflected.}}

:::derive Derivation
At the load, $V=V^++V^-$, $I=(V^+-V^-)/Z_c$ and $V=Z_LI$. Substituting:

$$V^++V^-=\frac{Z_L}{Z_c}(V^+-V^-)$$
:::

:::result
$$\Gamma_v=\frac{Z_L-Z_c}{Z_L+Z_c},\qquad\tau_v=1+\Gamma_v=\frac{2Z_L}{Z_L+Z_c},\qquad\Gamma_i=-\Gamma_v$$
:::

| Termination | Voltage at the end | Current at the end |
|---|---|---|
| Open | doubles | zero |
| Short | zero | doubles |
| $Z_L=Z_c$ | no reflection | no reflection |

At a junction, $Z_L$ is the parallel combination of all outgoing lines. A series inductor or shunt capacitor slows the wave front.

## Reactive compensation

For series compensation of degree $k=X_C/X_L$:

$$P=\frac{V_sV_r}{X_L(1-k)}\sin\delta$$

For a lossless line compensated by series degree $k_{se}$ and shunt degree $k_{sh}$:

$$Z_c'=Z_c\sqrt{\frac{1-k_{se}}{1-k_{sh}}},\qquad\beta'l=\beta l\sqrt{(1-k_{se})(1-k_{sh})}$$

Series capacitors raise SIL; shunt reactors lower it. Series compensation with $k$ usually 0.25–0.7 can resonate with turbine shaft modes at

$$f_{er}=f_0\sqrt{X_C/X_{L,total}}$$

(subsynchronous resonance).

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
- **Stranded:** flexible. With $x$ layers of equal strands (counting the centre wire as the first), strands $=3x^2-3x+1$ and overall diameter $=(2x-1)d$.
- **AAC** all aluminium; **AAAC** alloy; **ACSR** aluminium on a steel core, steel for strength and aluminium for current.

## What changes L and C

| Increase in | L | C |
|---|---|---|
| Length | up | up |
| Phase spacing | up | down |
| Conductor radius or bundle size | down | up |
| Height above ground | (hardly) | down (earth effect weakens) |
| Unsymmetrical spacing, untransposed | phases become unequal | |

Earth raises capacitance only slightly (a fraction of a percent on high lines). Handy forms:

:::derive
Start from $L=2\times10^{-7}\ln(D/r')$ H/m. Multiply by 1000 m/km and by 1000 mH/H, and use $\ln x=2.303\log_{10}x$. For capacitance, $2\pi\varepsilon_0/\ln(D/r)$ with $\varepsilon_0=8.854\times10^{-12}$ gives the constants in the same way.
:::

:::result
$$L=0.4605\log_{10}\frac{D}{r'}\ \text{mH/km},\qquad C_{an}=\frac{0.02413}{\log_{10}(D/r)}\ \mu\text{F/km},\qquad C_{ab}=\frac{0.01207}{\log_{10}(D/r)}\ \mu\text{F/km}$$
:::

Capacitance of a single conductor at height $h$ with the return conductor $d$ away, earth included: $C_{an}=\dfrac{2\pi\varepsilon}{\ln\left(\dfrac dr\cdot\dfrac{2h}{\sqrt{4h^2+d^2}}\right)}$.

**Bundling** (usual from about 220–400 kV) raises GMR, lowers surface field, raises the disruptive voltage, lowers L, raises C, lowers $Z_c$ and raises SIL.

## Length classes

Short below 80 km; medium 80 to 160 km in some books and up to 250 km in others; long above that. State which you use.

## Regulation and power-angle facts

For impedance angle $\theta=\tan^{-1}X/R$: maximum regulation at lagging pf angle $\phi=\theta$; zero regulation at **leading** angle $\phi=90^\circ-\theta$. For a line of fixed resistance, the steady-state power limit is greatest when $X=\sqrt3R$.

Short line, $Z\angle\theta$:
$$P_r=\frac{V_sV_r}{Z}\cos(\theta-\delta)-\frac{V_r^2}{Z}\cos\theta,\qquad Q_r=\frac{V_sV_r}{Z}\sin(\theta-\delta)-\frac{V_r^2}{Z}\sin\theta$$

The maximum $P_r$ occurs at $\delta=\theta$, where $Q_r=-\dfrac{V_r^2}{Z}\sin\theta$: the load must be leading.

## Long line, series form

$$A=D\approx1+\frac{ZY}2,\qquad B\approx Z\left(1+\frac{ZY}6\right),\qquad C\approx Y\left(1+\frac{ZY}6\right)$$

## Waves on the line

Velocity $v=1/\sqrt{LC}$, equal to $c/\sqrt{\mu_r\varepsilon_r}$; lower in cables. $\beta=\omega\sqrt{LC}$ and wavelength $\lambda=2\pi/\beta$ (6000 km at 50 Hz overhead). The instantaneous voltage is a function of both time and distance: the sum of an incident and a reflected wave. A line terminated in $Z_c$ behaves like an infinitely long line: there is no reflected wave.

## Key points

- ACSR: steel gives strength, aluminium carries current. Stranded count $3n^2-3n+1$ for $n$ layers.
- Skin effect rises with frequency, diameter and permeability; hence $R_{ac}>R_{dc}$. Proximity effect matters in cables.
- GMR of solid round conductor $r'=0.7788r$ (inductance only; capacitance uses $r$).
- Bundling: lowers $L$, raises $C$, lowers surface gradient, corona and interference.
- Larger spacing: $L$ up, $C$ down. Transposition balances the phases and reduces interference.
- Earth raises capacitance slightly.
- Short line < 80 km, medium 80–250 km, long > 250 km. $AD-BC=1$; $A=D$ for symmetry.
- $Z_c=\sqrt{z/y}$: overhead about 400 Ω, cable about 40–60 Ω. SIL $=V^2/Z_c$.
- Load below SIL: receiving voltage rises (Ferranti), use shunt reactors. Above SIL: voltage drops, use capacitors.
- Ferranti rise $\approx V_s\,\omega^2LCl^2/2$. Velocity $\approx3\times10^8$ m/s; 50 Hz wavelength 6000 km.

## Previous-year questions

Questions are reworded; try first.

<span class="tag">GATE 2014 · EE Paper 2 · Q42</span> A single-phase 50 Hz line has conductors of 1.6 cm diameter spaced 6 m apart. Find the capacitance to ground of each conductor per km.

:::answer
$r=0.008$ m, and "to ground (neutral)" means $2\pi\varepsilon_0$:

$$C=\frac{2\pi(8.854\times10^{-12})}{\ln(6/0.008)}=8.4\times10^{-12}\ \text{F/m}=8.4\times10^{-9}\ \text{F/km}$$

Note: some printed solutions show $10^{-19}$ F/km in the last line. That is a typo.
:::

<span class="tag">ISRO 2014 · Q42</span> Why are power lines transposed: skin effect, Ferranti effect, transmission loss, or interference with communication lines?

:::answer
**Interference with neighbouring communication lines.** It also balances the phase parameters.
:::

<span class="tag">ISRO 2014 · Q44</span> What is the tendency of current to flow more near the surface than the core called?

:::answer
**Skin effect.**
:::

<span class="tag">ISRO 2014 · Q58</span> The Ferranti effect appears on a long line when it is: lightly loaded, at full load unity pf, at full load 0.8 lag, or overloaded?

:::answer
**Lightly loaded.**
:::

<span class="tag">ISRO 2015 · Q51</span> Why is series compensation used on EHV lines?

:::answer
**To improve stability.** It reduces $X$, so the same power flows at a smaller $\delta$. (It also increases fault current rather than reducing it.)
:::

## Practice numericals

**1.** Four identical strands of radius $r$ touch each other in a 2 × 2 square. Find the GMR.

:::answer
Each strand: own GMR $0.7788r$; distances to the others $2r$, $2r$, $2\sqrt2r$.

$$D_s=(0.7788r\cdot2r\cdot2r\cdot2\sqrt2r)^{1/4}=1.723\,r$$
:::

**2.** A 400 km, 50 Hz line has $R=0.035$ Ω/km and $L=1$ mH/km, modelled as nominal π. At what load angle is received power maximum?

:::answer
Maximum when $\cos(\beta-\delta)=1$, so $\delta=\beta=\angle B$. For nominal π, $B=Z=14+j125.66$ Ω.

$$\delta=\tan^{-1}(125.66/14)=83.64^\circ$$
:::

**3.** A 400 kV line has $L=1$ mH/km and $C=11.1$ nF/km. Find $Z_c$ and SIL.

:::answer
$Z_c=\sqrt{10^{-3}/11.1\times10^{-9}}=300$ Ω. SIL $=400^2/300=533$ MW.
:::

**4.** A lossless 50 Hz line is 300 km long with wave speed $3\times10^5$ km/s. Find the no-load receiving voltage if $V_s=220$ kV.

:::answer
$\beta l=2\pi(50)(300)/(3\times10^5)=0.314$ rad. $V_r=220/\cos0.314=231.3$ kV.
:::

**5.** A surge of 100 kV on an overhead line of 400 Ω enters a cable of 50 Ω. Find the transmitted voltage.

:::answer
$\tau_v=2\times50/450=0.222$, so 22.2 kV. This is why a short cable helps protect equipment.
:::

**6.** A line measures $Z_{oc}=800\angle-86^\circ$ Ω and $Z_{sc}=200\angle78^\circ$ Ω. Find $Z_c$.

:::answer
$Z_c=\sqrt{160000\angle-8^\circ}=400\angle-4^\circ$ Ω.
:::

**7.** 40% series compensation is added to a line. By what factor does the steady-state power limit rise (lossless short line)?

:::answer
$1/(1-0.4)=1.67$.
:::

## Special problem types

### Reactor needed to hold voltage on no load

:::derive Shunt reactor at the receiving end
Lossless line, reactor $X$ at the receiving end: $I_r=V_r/jX$. Then $V_s=AV_r+BI_r=V_r\left(\cos\beta l+\dfrac{Z_c}{X}\sin\beta l\right)$.
:::

:::result For $|V_s|=|V_r|$
$$X=\frac{Z_c\sin\beta l}{1-\cos\beta l}=\frac{Z_c}{\tan(\beta l/2)},\qquad Q_{reactor}=\frac{V_r^2}{X}$$
:::

### Trapped charge

Opening a lightly loaded long line interrupts a capacitive current at a current zero, which is a voltage peak. The line can therefore stay charged at about **1 pu peak** (higher with the Ferranti rise). Reclosing against opposite-polarity source voltage can then give surges near 3 pu, which is why closing resistors or controlled switching are used.

### Surge meeting an inductor or capacitor

At the first instant an inductor behaves as an open circuit (voltage **doubles**) and a capacitor as a short (voltage zero). Each then moves to its steady value exponentially, with $\tau=L/Z_c$ or $CZ_c$.

### Feeder with a tapped load

Work from the far end. Add section currents as phasors referred to **one reference**, then add each section's drop $IZ$. If a load pf is given "with respect to the voltage at that point", rotate its current by that point's voltage angle.

## Past exam questions (worked)

<span class="tag">IES 2010</span> A 220 kV, 40 km, three-phase line has 0.15 Ω/km and 1.5923 mH/km per phase. It supplies 381 MVA at 0.8 lagging. Find sending-end voltage, power, regulation and efficiency.

:::answer
$R=6$ Ω, $X=2\pi50(1.5923\times10^{-3})(40)=20$ Ω. $I=381/(\sqrt3\times220)=1.0$ kA, $V_r=127.02$ kV per phase.
$V_s=127.02+(0.8-j0.6)(6+j20)=143.82+j12.4=144.35$ kV, or **250 kV** line.
Loss $=3(1)^2(6)=18$ MW; $P_r=304.8$ MW; $P_s=322.8$ MW. Regulation $=13.6\%$, efficiency $=94.4\%$.
:::

<span class="tag">IES 2010</span> A 10 kV surge travels in a 50 Ω cable towards a 450 Ω overhead line. What voltage enters the line?

:::answer
$10\times\dfrac{2\times450}{500}=18$ kV.
:::

<span class="tag">GATE 2010 · EE</span> A 1 pu voltage step on a lossless line reaches a terminating reactor. What is the voltage across it at that instant?

:::answer
2 pu: the reactor is momentarily an open circuit.
:::

<span class="tag">IES 2013</span> A 300 km, 400 kV line with $Z_c=400$ Ω and $\beta=0.002$ rad/km is on no load. Find the receiving-end reactor that keeps $V_r$ at 400 kV.

:::answer
$\beta l=0.6$ rad. $X=400/\tan0.3=1293$ Ω. Rating $=400^2/1293=123.7$ MVAr.
:::

<span class="tag">ISRO 2013</span> What is roughly the SIL of a 400 kV overhead line?

:::answer
About 400 MW ($Z_c\approx400$ Ω). With bundles it can be nearer 500–600 MW.
:::

<span class="tag">IES 2014</span> A single-phase distributor has total loop impedance $0.3+j0.4$ Ω. The far end takes 80 A at 0.8 lagging at 220 V; the mid-point M takes 50 A at 0.707 lagging with respect to its own voltage. Find the sending-end voltage and pf.

:::answer
$I_1=64-j48$ A. $V_M=220+I_1(0.15+j0.2)=239.2+j5.6$ V. $I_2=50\angle(1.34^\circ-45^\circ)$. Total $I=100.2-j82.5$ A. $V_s=V_M+I(0.15+j0.2)=271.1\angle2.8^\circ$ V, pf $=0.74$ lagging.
:::

## Interview questions

**Why is internal inductance independent of radius?**

:::answer
A thicker wire has more area, but current density and hence field at a given fraction of the radius fall in proportion. In the integral, $r^4$ cancels.
:::

**Why bundle conductors on EHV lines?**

:::answer
Higher effective radius lowers the surface gradient (less corona and radio noise), lowers $L$ and raises $C$, so SIL and power transfer limit rise.
:::

**Why can't long AC cables carry much power?**

:::answer
Large $C$ means a large charging current, $I_c=\omega CV$ per unit length. Beyond some tens of kilometres it uses up much of the thermal rating, so HVDC is preferred.
:::

**Is a line usually loaded at SIL?**

:::answer
No. Short lines can be loaded well above SIL, limited by thermal rating; long lines stay nearer SIL, limited by voltage drop and stability.
:::
