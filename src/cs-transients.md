# Transients

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $t=0^-$, $0^+$ | just before and just after switching |
| $x(\infty)$ | final steady value |
| $\tau$ | time constant |
| $\alpha$, $\omega_0$, $\zeta$ | damping rate, undamped natural frequency, damping ratio |
| $\omega_d$ | damped frequency |
| $\theta$, $\phi$ | switching angle of the source, impedance angle of the load |

Ideal switches and linear, time-invariant elements unless stated.

## The idea first

Capacitors and inductors store energy, and energy cannot be moved in zero time by a finite source. So after switching, the circuit cannot jump to its new steady state: it travels there. The path is a natural part (set by the circuit) added to the forced part (set by the source).

## Initial and final conditions

| Element | Law | Energy | Cannot jump | At $0^+$, initially empty | At $0^+$, charged | DC final |
|---|---|---|---|---|---|---|
| Inductor | $v=L\,di/dt$ | $\tfrac12Li^2$ | current | open | current source $I_0$ | short |
| Capacitor | $i=C\,dv/dt$ | $\tfrac12Cv^2$ | voltage | short | voltage source $V_0$ | open |

Procedure: find $i_L(0^-)$ and $v_C(0^-)$; carry them to $0^+$; replace each by a source; solve the resistive circuit.

## First-order circuits <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

:::derive RC charging
1. KVL: $V=RC\,\dfrac{dv}{dt}+v$
2. Separate: $\dfrac{dv}{V-v}=\dfrac{dt}{RC}$
3. Integrate with $v(0)=0$
4. $v=V(1-e^{-t/RC})$
:::

:::result
$$x(t)=x(\infty)+\left[x(0^+)-x(\infty)\right]e^{-t/\tau},\qquad\tau=R_{th}C\ \text{or}\ L/R_{th}$$
:::

This holds for **any** voltage or current in a first-order circuit with DC sources. $R_{th}$ is seen by the storage element. With an initial voltage $V_0$ charging from $V$: $v_C=V-(V-V_0)e^{-t/RC}$, $i=\dfrac{V-V_0}{R}e^{-t/RC}$. In the s domain a charged capacitor is $1/sC$ in series with $V_0/s$; an inductor with current $I_0$ is $sL$ in series with a source $LI_0$ aiding $I_0$.

Charging a capacitor from a DC source through any $R$ wastes $\tfrac12CV^2$, as much as it stores.

{{fig:rcrl|The two first-order shapes. The initial tangent reaches the final value at t = τ.}}

## Series and parallel RLC

:::derive Characteristic equation (series)
1. KVL: $L\dfrac{di}{dt}+Ri+\dfrac1C\int i\,dt=v$
2. Differentiate and divide by $L$
3. $\dfrac{d^2i}{dt^2}+\dfrac RL\dfrac{di}{dt}+\dfrac{i}{LC}=\dfrac1L\dfrac{dv}{dt}$
4. $s^2+2\alpha s+\omega_0^2=0$
5. $s=-\alpha\pm\sqrt{\alpha^2-\omega_0^2}$
:::

| | Series RLC | Parallel RLC |
|---|---|---|
| $\omega_0$ | $1/\sqrt{LC}$ | $1/\sqrt{LC}$ |
| $\alpha$ | $R/2L$ | $1/2RC$ |
| $\zeta=\alpha/\omega_0$ | $\dfrac R2\sqrt{C/L}$ | $\dfrac1{2R}\sqrt{L/C}$ |
| critical resistance | $2\sqrt{L/C}$ | $\tfrac12\sqrt{L/C}$ |

| Case | Natural response |
|---|---|
| $\zeta>1$ over damped | $A_1e^{s_1t}+A_2e^{s_2t}$ |
| $\zeta=1$ critically damped | $(A_1+A_2t)e^{-\alpha t}$ |
| $0<\zeta<1$ under damped | $e^{-\alpha t}(A_1\cos\omega_dt+A_2\sin\omega_dt)$, $\omega_d=\omega_0\sqrt{1-\zeta^2}$ |
| $\zeta=0$ undamped | sustained oscillation at $\omega_0$ |

{{fig:damping|Step responses for three damping ratios.}}

A series LC switched onto DC $V$ (no resistance): $v_C=V(1-\cos\omega_0t)$ reaches $2V$. This voltage doubling is why switching surges matter.

## Switching AC onto an RL circuit <span class="tag">IES</span>

:::derive
1. $L\,di/dt+Ri=V_m\sin(\omega t+\theta)$, $i(0)=0$
2. Steady part: $I_m\sin(\omega t+\theta-\phi)$, $I_m=V_m/\lvert Z\rvert$
3. Natural part: $Ke^{-Rt/L}$
4. $i(0)=0$ gives $K=-I_m\sin(\theta-\phi)$
:::

:::result
$$i=I_m\left[\sin(\omega t+\theta-\phi)-\sin(\theta-\phi)\,e^{-Rt/L}\right],\qquad\phi=\tan^{-1}\frac{\omega L}R$$
:::

- **No DC transient** if $\theta=\phi$ (switch when the steady current would be zero anyway).
- **Largest offset** if $\theta-\phi=\pm90^\circ$; the first peak approaches $2I_m$ when $R$ is small (doubling effect).
- RC circuit: $i_{ss}=I_m\sin(\omega t+\theta+\phi_c)$ with $\phi_c=\tan^{-1}(1/\omega CR)$. No transient if $v_C(0)$ equals the steady capacitor voltage at $t=0$; uncharged, that needs $\theta+\phi_c=90^\circ$.

{{fig:acswitch|Worst-case switching: a decaying DC term added to the steady sine.}}

This DC offset sets the making current of a circuit breaker.

## Charge and flux conservation

The "no jump" rule breaks when ideal elements force it: capacitors switched directly across each other, or inductors forced into series. Then impulses flow.

:::result
$$\sum C_kv_k(0^-)=\sum C_kv_k(0^+)\quad\text{(charge at an isolated node)}$$
$$\sum L_ki_k(0^-)=\sum L_ki_k(0^+)\quad\text{(flux linkage round a loop)}$$
:::

{{fig:twocap|Two capacitors joined: charge is conserved, energy is not.}}

:::derive Energy lost on joining
1. Final voltage $V=\dfrac{C_1V_1+C_2V_2}{C_1+C_2}$
2. Energy before minus energy after
3. $\Delta W=\dfrac12\dfrac{C_1C_2}{C_1+C_2}(V_1-V_2)^2$
:::

The loss does not depend on the resistance; with $R\to0$ it goes into the spark and radiation. For impulse sources: $v_C$ jumps by $Q/C$ for an impulse of charge $Q$; $i_L$ jumps by $\lambda/L$ for an impulse of volt-seconds $\lambda$.

:::trap Exam trigger
"Two capacitors are connected, find the energy": use charge, never energy, to get the final voltage.
:::

## Impulse excitation: the one way to jump <span class="tag">GATE</span>

Normally $i_L$ and $v_C$ cannot jump. An impulse supplies infinite value for zero time and can change them.

:::derive
1. $i_L(0^+)=i_L(0^-)+\dfrac1L\displaystyle\int_{0^-}^{0^+}v_L\,dt$
2. For $v_L=\delta(t)$ volt-seconds: $i_L(0^+)=1/L$, stored energy $1/2L$
3. $v_C(0^+)=v_C(0^-)+\dfrac1C\displaystyle\int_{0^-}^{0^+}i_C\,dt$
4. For $i_C=\delta(t)$ coulombs: $v_C(0^+)=1/C$
:::

The impulse response is the derivative of the step response. Series RL: $i(t)=\dfrac1Le^{-Rt/L}$. Series RC (current): $i(t)=\dfrac{\delta(t)}R-\dfrac1{R^2C}e^{-t/RC}$.

## Comparison table

| Circuit | $\tau$ or nature | Response to a DC step |
|---|---|---|
| RC, output on C | $RC$ | rises exponentially; low-pass, integrator if $\tau$ large |
| RC, output on R | $RC$ | jumps, then decays; high-pass, differentiator if $\tau$ small |
| RL | $L/R$ | current rises exponentially |
| RLC | second order | may ring |

For a first-order step: 10–90% rise time $=2.2\tau$; settling to 2% $\approx4\tau$; to 1% $\approx4.6\tau$.

## Scaling table

| Change | RC time constant | RL time constant | $\zeta$ of series RLC |
|---|---|---|---|
| $R$ doubled | doubled | halved | doubled |
| $L$ doubled | — | doubled | $\times1/\sqrt2$ |
| $C$ doubled | doubled | — | $\times\sqrt2$ |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). $R=2$ kΩ, $C=5$ µF, 20 V step. $v_C$ at 10 ms?

:::answer
$\tau=10$ ms, $v=20(1-e^{-1})=12.64$ V.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. 24 V applied to 6 Ω and 0.3 H. Current at 50 ms and final stored energy?

:::answer
$\tau=50$ ms, $i=4(1-e^{-1})=2.53$ A; energy $\tfrac12(0.3)(16)=2.4$ J.
:::

**3.** <span class="tag">GATE</span> Practice. 4 µF at 100 V is joined to 1 µF uncharged. Final voltage and loss?

:::answer
$400/5=80$ V. Energy falls from 20 mJ to 16 mJ: 4 mJ lost.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). A capacitor at 5 V charges from 15 V with $\tau=2$ s. When does it reach 10 V?

:::answer
$10=15-10e^{-t/2}$, $t=2\ln2=1.386$ s.
:::

**5.** <span class="tag">IES</span> Practice. Series RLC with 4 Ω, 1 H, 0.04 F, 10 V step, initially at rest. Find $\zeta$, $\omega_d$ and the peak capacitor voltage.

:::answer
$\alpha=2$, $\omega_0=5$, $\zeta=0.4$, $\omega_d=4.58$ rad/s. Overshoot $e^{-\pi\zeta/\sqrt{1-\zeta^2}}=0.254$, peak 12.54 V.
:::

**6.** <span class="tag">ISRO</span> Practice. For circuit 5 write the current.

:::answer
$i=\dfrac{V}{\omega_dL}e^{-\alpha t}\sin\omega_dt=2.18\,e^{-2t}\sin4.58t$ A.
:::

**7.** <span class="tag">GATE</span> Practice. $100\sin(314t+\theta)$ V is switched onto 10 Ω with 31.83 mH. $\theta$ for no transient, and the DC term when $\theta=-45^\circ$?

:::answer
$\phi=45^\circ$, so $\theta=45^\circ$. $I_m=100/14.14=7.07$ A; at $\theta=-45^\circ$ the DC term is $7.07e^{-314t}$ A.
:::

**8.** <span class="tag">IES</span> Practice. 2 H carrying 3 A is suddenly forced in series with 1 H carrying no current. Current after?

:::answer
Flux linkage: $2\times3=3i$, $i=2$ A.
:::

**9.** <span class="tag">GATE</span> Practice. 10 V, 5 Ω in series with (L parallel 5 Ω), long closed; the source branch is opened. Voltage across the parallel 5 Ω at $0^+$?

:::answer
$i_L=2$ A must continue through the 5 Ω: magnitude 10 V, with polarity reversed with respect to its supply-on sense.
:::

**10.** <span class="tag">GATE</span> Practice (NAT). An impulse of 10 µC is pushed into an uncharged 2 µF capacitor. Voltage jump?

:::answer
5 V.
:::

## Concept questions

**Why can't a capacitor's voltage change instantly?**

:::answer
It would need infinite current, since $i=C\,dv/dt$.
:::

**Why is a freewheeling diode put across a relay coil?**

:::answer
Interrupting inductive current forces a large $L\,di/dt$. The diode gives the current a path.
:::

**Why is half the energy lost in charging a capacitor even with tiny resistance?**

:::answer
The source delivers $CV^2$ and only $\tfrac12CV^2$ is stored. A smaller $R$ means larger current for a shorter time, with the same integral loss.
:::

**Why does switching at the voltage peak suit an inductive load?**

:::answer
For a nearly pure inductor the steady current is zero at the voltage peak, so no DC offset is needed.
:::
