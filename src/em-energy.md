# Electromechanical energy conversion

Every motor, generator, relay and instrument is one idea: energy passes between an electrical system and a mechanical system **through a coupling field**. The field is normally magnetic rather than electric, because at practical field strengths air can store far more energy magnetically: about $B^2/2\mu_0\approx1$ MJ/m³ at 1.6 T against $\tfrac12\varepsilon_0E^2\approx40$ J/m³ at breakdown (3 MV/m), a ratio of roughly 25,000.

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

## Key points

- Force acts to reduce reluctance, to increase inductance, and to increase co-energy at constant current.
- Linear system: energy = co-energy.
- Most energy of a gapped core is stored in the air gap, density $B^2/2\mu_0$.
- Reluctance torque exists with single excitation only if inductance varies with position.
- Steady average torque needs stator and rotor fields stationary relative to each other, with equal pole numbers.
- $\theta_{elec}=(P/2)\theta_{mech}$.

## Interview questions

**Why is the air gap so important?**

:::answer
Most of the MMF and nearly all the stored energy are in the gap, because its reluctance is far higher than the iron's. Force is produced where field energy changes with position, which is at the gap.
:::

**Can a DC-excited coil produce torque on a smooth rotor with no winding?**

:::answer
No. No inductance changes with position, so every derivative is zero.
:::
