# Electromechanical energy conversion

Every motor, generator, relay and instrument is one idea: energy passes between an electrical system and a mechanical system **through a coupling field**. The field is normally magnetic rather than electric, because at practical field strengths air can store far more energy magnetically: about $B^2/2\mu_0\approx1$ MJ/m³ at 1.6 T against $\tfrac12\varepsilon_0E^2\approx40$ J/m³ at breakdown (3 MV/m), a ratio of roughly 25,000.

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $\lambda=N\phi$ | flux linkage (Wb-turns) |
| $\mathcal F=NI$, $\mathcal R$ | MMF (AT), reluctance (AT/Wb) |
| $W_f$, $W_f'$ | field energy, co-energy |
| $T_e$, $\theta_r$ | electromagnetic torque, rotor position |

Positive force or torque acts in the direction of increasing $x$ or $\theta_r$. Field energy formulas with $\tfrac12$ assume a linear (unsaturated) circuit.

## The idea first

A machine converts energy through its magnetic field. Force arises wherever moving a part would change the field's ability to link current: the iron is pulled so as to lower the reluctance seen by the winding.

## Magnetic circuits and core loss

| Electric | Magnetic |
|---|---|
| EMF $V$ | MMF $NI$ |
| current $I$ | flux $\phi$ |
| resistance $l/\sigma A$ | reluctance $\mathcal R=l/\mu A$ |
| $V=IR$ | $NI=\phi\mathcal R$ |

$L=N^2/\mathcal R$. An air gap $l_g$ usually dominates the reluctance, which makes $L$ nearly linear. Fringing increases the effective gap area; stacking factor reduces the iron area.

$$P_h=k_hfB_m^{x},\ x\approx1.6,\qquad P_e=k_ef^2B_m^2t^2,\qquad P_h+P_e=Af+Bf^2\ \text{at constant }B_m$$

{{fig:bh|Hysteresis loop.}}

## Energy balance

:::derive Conservation of energy
1. Electrical input = field energy rise + mechanical work
2. $i\,d\lambda=dW_f+F\,dx$
3. Induced EMF: $e=d\lambda/dt$
4. So $dW_e=ei\,dt=i\,d\lambda$
5. Without an induced EMF, no energy reaches the field
:::

## Field energy and co-energy

$$W_f=\int_0^\lambda i(\lambda',x)\,d\lambda',\qquad W_f'=\int_0^i\lambda(i',x)\,di',\qquad W_f+W_f'=\lambda i$$

Energy is the area between the magnetisation curve and the flux-linkage axis; co-energy is the area under the curve. In a **linear** system both equal $\tfrac12Li^2$.

## Force and torque

:::derive
1. $dW_f=i\,d\lambda-F\,dx$
2. At constant $\lambda$: $F=-\partial W_f/\partial x$
3. Co-energy: $W_f'=\lambda i-W_f$
4. $dW_f'=\lambda\,di+F\,dx$
5. At constant $i$: $F=+\partial W_f'/\partial x$
6. Linear system: $W_f'=\tfrac12L(x)i^2$
:::

:::result
$$F=-\frac{\partial W_f(\lambda,x)}{\partial x}=+\frac{\partial W_f'(i,x)}{\partial x},\qquad\text{linear: }F=\tfrac12i^2\frac{dL}{dx}$$
:::

In words, the force acts to **decrease stored energy at constant flux**, or **increase co-energy at constant current (constant MMF)**. Equivalently it tries to reduce reluctance and raise inductance. This is why a plunger is pulled into a relay coil whatever the current direction, and why moving-iron instruments read on AC.

## Electric-field devices

$$F=-\left.\frac{\partial W(q,x)}{\partial x}\right|_q=\frac{q^2}{2\varepsilon_0A}$$

for parallel plates, always attracting. The magnetic and electric cases are duals: $\lambda\leftrightarrow q$ and $i\leftrightarrow v$.

## Singly and doubly excited machines

:::derive
1. Co-energy: $W'=\tfrac12L_si_s^2+\tfrac12L_ri_r^2+Mi_si_r$
2. Hold both currents constant
3. Differentiate with respect to $\theta$
4. $T=\dfrac{i_s^2}{2}\dfrac{dL_s}{d\theta}+\dfrac{i_r^2}{2}\dfrac{dL_r}{d\theta}+i_si_r\dfrac{dM}{d\theta}$
:::

:::result Two windings (stator s, rotor r)
$$T=\tfrac12i_s^2\frac{dL_s}{d\theta}+\tfrac12i_r^2\frac{dL_r}{d\theta}+i_si_r\frac{dM}{d\theta}$$
:::

- The first two terms are **reluctance torque**: they exist only if a self-inductance varies with position (saliency), and do not depend on the sign of the current.
- The last term is **electromagnetic (excitation) torque**: its direction depends on both current directions.

## Reluctance motor

Let $\theta$ be the angle between the stator axis and the rotor's long (d) axis. Reluctance is minimum at $\theta=0$ and maximum at $90^\circ$; how it varies in between depends on the pole shapes. With $L=L_0+L_2\cos2\theta$, $L_2=(L_d-L_q)/2$, $i=I_m\cos\omega t$ and a rotor lagging by $\delta$ ($\theta=\omega t-\delta$), the torque averages to zero except **at synchronous speed**:

$$T_{av}=\tfrac18I_m^2(L_d-L_q)\sin2\delta$$

It is largest at $\delta=45^\circ$. The same machine motors or generates according to the sign of $\delta$. Used in clocks and timing devices because the speed is exact and no rotor excitation is needed.

## Salient-pole synchronous machine

$$T_{av}=\underbrace{\tfrac18I_m^2(L_d-L_q)\sin2\delta}_{\text{reluctance}}+\underbrace{\tfrac12I_fI_mM_{max}\sin\delta}_{\text{excitation}}$$

## Rotating-machine relations

$$B_{av}=\frac{2}{\pi}B_{peak},\qquad\phi_{pole}=B_{av}\cdot\frac{\pi DL}{P}=\frac{2}{P}B_{peak}DL$$

Here $D$ is the bore diameter and $L$ the core length. The **torque angle** $\delta$ is the angle between the rotor field axis and the resultant air-gap field axis. Steady average torque needs the two fields to have the same number of poles and to be stationary relative to each other:

$$T=\frac{\pi}{2}\left(\frac P2\right)^2\phi_{res}F_r\sin\delta_r$$

## Field energy and co-energy in one picture

{{fig:coenergy|Areas above and below the magnetisation curve.}}

$F=+\partial W_f'/\partial x\,\rvert_i=-\partial W_f/\partial x\,\rvert_\lambda$. Both give the same force, with or without saturation.

## Key points

- Force acts to reduce reluctance, to increase inductance, and to increase co-energy at constant current.
- Linear system: energy = co-energy.
- Most energy of a gapped core is stored in the air gap, density $B^2/2\mu_0$.
- Reluctance torque exists with single excitation only if inductance varies with position.
- Steady average torque needs stator and rotor fields stationary relative to each other, with equal pole numbers.
- $\theta_{elec}=(P/2)\theta_{mech}$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| current doubled (linear) | force and energy $\times4$ |
| air gap doubled, current fixed | $L$ about halved, force about $\times\tfrac14$ |
| frequency doubled, $B_m$ fixed | $P_h\times2$, $P_e\times4$ |
| turns doubled | $L\times4$ |

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). $N=500$, $I=2$ A, core reluctance negligible, gap 1 mm, area 10 cm². Flux and $L$?

:::answer
**Reference equations** (magnetic circuit with a gap; reluctance of the iron neglected):
$$\mathcal R_{gap}=\frac{g}{\mu_0A},\qquad\Phi=\frac{NI}{\mathcal R},\qquad L=\frac{N^2}{\mathcal R}$$
$g$ gap length (m), $A$ area (m²), $\mu_0=4\pi\times10^{-7}$ H/m. **Why:** the magnetic Ohm's law, mmf $=\Phi\mathcal R$; and $L=\dfrac{N\Phi}I=\dfrac{N^2}{\mathcal R}$.

1. $A=10\ \text{cm}^2=10^{-3}$ m², $g=10^{-3}$ m.
2. $\mathcal R=\dfrac{10^{-3}}{4\pi\times10^{-7}\times10^{-3}}=7.96\times10^5$ A/Wb.
3. mmf $=NI=500\times2=1000$ A.
4. $\Phi=\dfrac{1000}{7.96\times10^5}=1.257\times10^{-3}$ Wb $=$ **1.257 mWb**.
5. $L=\dfrac{500^2}{7.96\times10^5}=$ **0.314 H**.
:::

**B.** <span class="tag">GATE</span> Practice (NAT). Force on the pole face in A (one gap).

:::answer
**Reference equations** (force on a pole face):
$$F=\frac{B^2A}{2\mu_0},\qquad B=\frac\Phi A$$
**Why.** The energy density of the field is $\dfrac{B^2}{2\mu_0}$. Closing the gap by $dx$ removes the energy $\dfrac{B^2}{2\mu_0}A\,dx$, which is the work $F\,dx$ done by the force.

1. $B=\dfrac{1.257\times10^{-3}}{10^{-3}}=$ **1.257 T**.
2. $F=\dfrac{1.257^2\times10^{-3}}{2\times4\pi\times10^{-7}}=\dfrac{1.580\times10^{-3}}{2.513\times10^{-6}}=$ **628 N** (towards closing the gap).
:::

**C.** <span class="tag">IES</span> Practice. $L(x)=2/x$ mH ($x$ in m), $I=3$ A. Force at $x=0.1$ m.

:::answer
**Reference equation** (force from the co-energy at constant current):
$$F=\frac{\partial W'_f}{\partial x}=\frac12i^2\frac{dL}{dx}$$
1. $L(x)=\dfrac{2\times10^{-3}}{x}$ H, so $\dfrac{dL}{dx}=-\dfrac{2\times10^{-3}}{x^2}$.
2. At $x=0.1$ m: $\dfrac{dL}{dx}=-\dfrac{2\times10^{-3}}{0.01}=-0.2$ H/m.
3. $F=\tfrac12\times3^2\times(-0.2)=$ **−0.9 N**. The minus sign means the force acts to **decrease** $x$, i.e. towards larger inductance.
:::

**D.** <span class="tag">GATE</span> Practice. Core loss is 52 W at 40 Hz and 90 W at 60 Hz with constant $B_m$. Split at 50 Hz.

:::answer
**Reference equations** (core loss at constant peak flux density $B_m$):
$$P_c=P_h+P_e=A f+B f^2\ \Rightarrow\ \frac{P_c}{f}=A+Bf$$
Hysteresis loss $\propto f$, eddy-current loss $\propto f^2$.

1. At 40 Hz: $\dfrac{52}{40}=1.3=A+40B$. At 60 Hz: $\dfrac{90}{60}=1.5=A+60B$.
2. Subtract: $20B=0.2\Rightarrow B=0.01$. Then $A=1.3-0.4=0.9$.
3. At 50 Hz: hysteresis $=Af=0.9\times50=$ **45 W**.
4. Eddy $=Bf^2=0.01\times2500=$ **25 W**. Total $=70$ W.
:::

**E.** <span class="tag">PSC / KSEB</span> Practice. $L_s=0.2$, $L_r=0.1$ H, $M=0.1\cos\theta_r$ H, $i_s=10$ A, $i_r=5$ A, $\theta_r=30^\circ$. Torque?

:::answer
**Reference equation** (torque from the co-energy at constant currents, $W'=\tfrac12L_si_s^2+\tfrac12L_ri_r^2+Mi_si_r$; only $M$ depends on $\theta_r$):
$$T_e=\frac{\partial W'}{\partial\theta_r}=i_si_r\frac{dM}{d\theta_r}$$
1. $M=0.1\cos\theta_r$, so $\dfrac{dM}{d\theta_r}=-0.1\sin\theta_r$.
2. $T_e=10\times5\times(-0.1\sin30^\circ)=50\times(-0.05)=$ **−2.5 N·m**.
3. The negative sign: the torque acts to reduce $\theta_r$, towards alignment of the two coil axes ($\theta_r=0$, maximum mutual inductance). The self-inductance terms do not vary with $\theta_r$, so they give no torque.
:::

**F.** <span class="tag">ISRO</span> Practice. $\lambda=0.2\sqrt i$ Wb. Co-energy at $i=4$ A.

:::answer
**Reference equations:**
$$W'_f=\int_0^i\lambda\,di'\quad(\text{co-energy}),\qquad W_f=\int_0^\lambda i\,d\lambda=\lambda i-W'_f$$
1. $\lambda=0.2\,i^{1/2}$, so $W'_f=0.2\int_0^4i^{1/2}di=0.2\times\dfrac23\left[i^{3/2}\right]_0^4$.
2. $4^{3/2}=8$.
3. $W'_f=0.2\times\dfrac23\times8=$ **1.067 J**.
:::

**G.** <span class="tag">GATE</span> Practice. For F, find the field energy.

:::answer
**Reference equation:** $W_f=\lambda i-W'_f$ (the field energy and co-energy are complementary areas on the $\lambda$–$i$ plot).

1. At $i=4$ A: $\lambda=0.2\sqrt4=0.4$ Wb.
2. $\lambda i=0.4\times4=1.6$ J.
3. $W_f=1.6-1.067=$ **0.533 J**.
4. Check: for $\lambda=ki^{1/2}$ the field energy is one half of the co-energy: $0.533=\tfrac12\times1.067$ ✓.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. Coil of 0.5 H carries 4 A. Stored energy?

:::answer
**Reference equation:** $W=\tfrac12LI^2$.

1. $W=\tfrac12\times0.5\times4^2=\tfrac12\times0.5\times16=$ **4 J**.
:::

**Q.** <span class="tag">PSC / KSEB</span> Practice. A magnet with two gaps of 4 cm² each at $B=1$ T. Total pull?

:::answer
**Reference equation** (pull per gap): $F=\dfrac{B^2A}{2\mu_0}$.

1. One gap: $F=\dfrac{1^2\times4\times10^{-4}}{2\times4\pi\times10^{-7}}=\dfrac{4\times10^{-4}}{2.513\times10^{-6}}=159$ N.
2. Two gaps (two pole faces): $F_{total}=2\times159=$ **318 N**.
:::

**R.** <span class="tag">IES</span> Practice. A reluctance motor has $L=0.3+0.1\cos2\theta_r$ H and carries 2 A DC. Torque at $\theta_r=45^\circ$?

:::answer
**Reference equation** (reluctance torque at constant current):
$$T=\frac12i^2\frac{dL}{d\theta_r}$$
1. $L=0.3+0.1\cos2\theta_r$, so $\dfrac{dL}{d\theta_r}=-0.2\sin2\theta_r$.
2. At $\theta_r=45^\circ$: $\sin90^\circ=1$, so $\dfrac{dL}{d\theta_r}=-0.2$ H/rad.
3. $T=\tfrac12\times2^2\times(-0.2)=$ **−0.4 N·m**. The torque acts to reduce $\theta_r$ towards the position of maximum inductance ($\theta_r=0$).
:::

## Interview questions

**Why is the air gap so important?**

:::answer
**Reasoning with the equations.**

1. In a series magnetic circuit the same flux crosses iron and air. The mmf drops in proportion to the reluctance: gap $\mathcal R_g=\dfrac{g}{\mu_0A}$ against iron $\mathcal R_i=\dfrac{l}{\mu_0\mu_rA}$. With $\mu_r\approx$ 2000 to 5000, a 1 mm gap equals several metres of iron.
2. So nearly all the mmf and the stored energy ($\tfrac12B^2/\mu_0$ per unit volume, inversely scaled by $\mu_r$ in the iron) sit in the gap.
3. A force or torque appears only when the stored energy changes with position, and the position-dependent part of the reluctance is in the gap. So the gap length and shape determine the performance.
:::

**Can a DC-excited coil produce torque on a smooth rotor with no winding?**

:::answer
**Reasoning with the torque equation.** The torque of a coil at constant current is $T=\tfrac12i^2\dfrac{dL}{d\theta}$.

1. A smooth (cylindrical) rotor with no winding and no saliency has an inductance that does not change with its angle: $\dfrac{dL}{d\theta}=0$.
2. So $T=0$ whatever the current: no torque.
3. A torque needs a changing inductance (a salient rotor: reluctance torque), or a second winding with mutual inductance $M(\theta)$ (torque $i_1i_2\,dM/d\theta$), or a permanent magnet.
:::

**Why does an air gap help a choke?**

:::answer
**Reasoning with the equations.**

1. A choke must keep $L$ constant up to the maximum current. The flux is $\Phi=\dfrac{NI}{\mathcal R}$, and without a gap the iron saturates at a small current, making $L$ fall.
2. The gap makes $\mathcal R$ much larger, so the same current gives much less flux: $B=\dfrac{\mu_0NI}{g}$ (almost linear, set by the gap). The iron stays below the knee of the $B$–$H$ curve.
3. $L=\dfrac{N^2}{\mathcal R}$ is then fixed by the gap, not by the variable permeability of the iron. The energy $\tfrac12LI^2$ is stored in the gap volume.
:::

**Why is a steady average torque possible only at certain speeds?**

:::answer
**Reasoning with the torque expression.** For a stator field rotating at $\omega_s$ and a rotor field at $\omega_r$, with an angle $\theta=(\omega_s-\omega_r)t+\delta$ between them, the torque is $T=T_m\sin\theta$.

1. If $\omega_s=\omega_r$ the angle $\theta=\delta$ is constant and the torque is steady.
2. If $\omega_s\ne\omega_r$ the angle keeps changing and $\sin\theta$ alternates, so the torque averages to zero (it only produces vibration).
3. Hence a synchronous machine produces steady torque only at synchronous speed; an induction machine's rotor field is at the speed of the stator field in space (by slip), so it produces steady torque at any speed below synchronous. A dc machine achieves it at any speed through commutation.
:::
