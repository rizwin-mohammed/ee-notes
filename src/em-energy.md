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
$\mathcal R=10^{-3}/(4\pi\times10^{-7}\times10^{-3})=7.96\times10^5$. $\phi=1000/\mathcal R=1.257$ mWb; $L=N^2/\mathcal R=0.314$ H.
:::

**B.** <span class="tag">GATE</span> Practice (NAT). Force on the pole face in A (one gap).

:::answer
$B=1.257$ T; $F=B^2A/2\mu_0=628$ N.
:::

**C.** <span class="tag">IES</span> Practice. $L(x)=2/x$ mH ($x$ in m), $I=3$ A. Force at $x=0.1$ m.

:::answer
$F=\tfrac12I^2\,dL/dx=-\tfrac12(9)(2\times10^{-3}/0.01)=-0.9$ N (towards smaller $x$).
:::

**D.** <span class="tag">GATE</span> Practice. Core loss is 52 W at 40 Hz and 90 W at 60 Hz with constant $B_m$. Split at 50 Hz.

:::answer
$P/f=A+Bf$: 1.3 and 1.5, so $B=0.01$, $A=0.9$. At 50 Hz: hysteresis 45 W, eddy 25 W.
:::

**E.** <span class="tag">PSC / KSEB</span> Practice. $L_s=0.2$, $L_r=0.1$ H, $M=0.1\cos\theta_r$ H, $i_s=10$ A, $i_r=5$ A, $\theta_r=30^\circ$. Torque?

:::answer
$T_e=-i_si_r(0.1)\sin\theta_r=-2.5$ N·m, towards alignment.
:::

**F.** <span class="tag">ISRO</span> Practice. $\lambda=0.2\sqrt i$ Wb. Co-energy at $i=4$ A.

:::answer
$\int_0^4 0.2\sqrt i\,di=0.2\times\tfrac23\times8=1.067$ J.
:::

**G.** <span class="tag">GATE</span> Practice. For F, find the field energy.

:::answer
$\lambda i-W_f'=0.4\times4-1.067=0.533$ J.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. Coil of 0.5 H carries 4 A. Stored energy?

:::answer
4 J.
:::

**Q.** <span class="tag">PSC / KSEB</span> Practice. A magnet with two gaps of 4 cm² each at $B=1$ T. Total pull?

:::answer
$2\times B^2A/2\mu_0=318$ N.
:::

**R.** <span class="tag">IES</span> Practice. A reluctance motor has $L=0.3+0.1\cos2\theta_r$ H and carries 2 A DC. Torque at $\theta_r=45^\circ$?

:::answer
$\tfrac12i^2\,dL/d\theta_r=2(-0.2\sin90^\circ)=-0.4$ N·m.
:::

## Interview questions

**Why is the air gap so important?**

:::answer
Most of the MMF and nearly all the stored energy are in the gap, because its reluctance is far higher than the iron's. Force is produced where field energy changes with position, which is at the gap.
:::

**Can a DC-excited coil produce torque on a smooth rotor with no winding?**

:::answer
No. No inductance changes with position, so every derivative is zero.
:::

**Why does an air gap help a choke?**

:::answer
It stores most of the energy and keeps the iron out of saturation, so $L$ stays steady.
:::

**Why is a steady average torque possible only at certain speeds?**

:::answer
Stator and rotor fields must be stationary relative to each other, otherwise the torque alternates and averages to zero.
:::
