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
**Reference equation** (RC charging by a step $V_s$, capacitor initially uncharged):
$$v_C(t)=V_s\left(1-e^{-t/\tau}\right),\qquad\tau=RC$$
1. $\tau=2000\times5\times10^{-6}=0.01$ s $=10$ ms.
2. $t=10$ ms $=\tau$, so $v_C=20\,(1-e^{-1})=20\times0.6321=$ **12.64 V**.
:::

**2.** <span class="tag">PSC / KSEB</span> Practice. 24 V applied to 6 Ω and 0.3 H. Current at 50 ms and final stored energy?

:::answer
**Reference equations** (RL circuit connected to a step $V$):
$$i(t)=\frac VR\left(1-e^{-t/\tau}\right),\qquad\tau=\frac LR,\qquad W=\tfrac12LI_f^2$$
1. $\tau=\dfrac{0.3}{6}=0.05$ s $=50$ ms. Final current $I_f=\dfrac{24}{6}=4$ A.
2. At $t=50$ ms $=\tau$: $i=4\,(1-e^{-1})=4\times0.6321=$ **2.53 A**.
3. Final stored energy $=\tfrac12\times0.3\times4^2=$ **2.4 J**.
:::

**3.** <span class="tag">GATE</span> Practice. 4 µF at 100 V is joined to 1 µF uncharged. Final voltage and loss?

:::answer
**Reference equations** (two capacitors joined: charge is conserved, not energy):
$$V_f=\frac{C_1V_1+C_2V_2}{C_1+C_2},\qquad W=\tfrac12CV^2$$
1. Charge: $Q=4\times10^{-6}\times100=400\ \mu$C.
2. $V_f=\dfrac{400}{4+1}=$ **80 V**.
3. Initial energy $=\tfrac12\times4\times10^{-6}\times100^2=20$ mJ.
4. Final energy $=\tfrac12\times5\times10^{-6}\times80^2=16$ mJ.
5. **Loss $=20-16=4$ mJ**: dissipated in the connecting resistance (or radiated), however small the resistance.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). A capacitor at 5 V charges from 15 V with $\tau=2$ s. When does it reach 10 V?

:::answer
**Reference equation** (general first-order response, from initial value $v_0$ to final value $v_\infty$):
$$v(t)=v_\infty+(v_0-v_\infty)\,e^{-t/\tau}$$
1. $v_0=5$ V, $v_\infty=15$ V, $\tau=2$ s: $v(t)=15-10e^{-t/2}$.
2. Set $v=10$: $10=15-10e^{-t/2}\Rightarrow e^{-t/2}=0.5$.
3. $t=2\ln2=2\times0.6931=$ **1.386 s**.
:::

**5.** <span class="tag">IES</span> Practice. Series RLC with 4 Ω, 1 H, 0.04 F, 10 V step, initially at rest. Find $\zeta$, $\omega_d$ and the peak capacitor voltage.

:::answer
**Reference equations** (series RLC step response):
$$\alpha=\frac R{2L},\quad\omega_0=\frac1{\sqrt{LC}},\quad\zeta=\frac\alpha{\omega_0},\quad\omega_d=\omega_0\sqrt{1-\zeta^2},\quad v_C(t)=V\left[1-e^{-\alpha t}\left(\cos\omega_dt+\frac\alpha{\omega_d}\sin\omega_dt\right)\right]$$
$$\text{overshoot}=e^{-\pi\zeta/\sqrt{1-\zeta^2}},\quad t_{peak}=\frac{\pi}{\omega_d}$$
1. $\alpha=\dfrac{4}{2\times1}=2$ s⁻¹, $\omega_0=\dfrac1{\sqrt{1\times0.04}}=5$ rad/s.
2. $\zeta=\dfrac25=$ **0.4** (underdamped, since $\zeta<1$).
3. $\omega_d=\sqrt{25-4}=\sqrt{21}=$ **4.58 rad/s**.
4. Overshoot $=e^{-\pi(0.4)/\sqrt{0.84}}=e^{-1.371}=0.254$.
5. Peak $v_C=10\times(1+0.254)=$ **12.54 V**, at $t_{peak}=\dfrac{\pi}{4.58}=0.686$ s.
:::

**6.** <span class="tag">ISRO</span> Practice. For circuit 5 write the current.

:::answer
**Reference equation** (current in a series RLC after a step $V$, initially at rest, underdamped):
$$i(t)=\frac{V}{\omega_dL}\,e^{-\alpha t}\sin\omega_dt$$
**Why.** $i=C\dfrac{dv_C}{dt}$; differentiating the capacitor-voltage expression above gives this form (the cosine terms cancel, using $\omega_d^2+\alpha^2=\omega_0^2=\dfrac1{LC}$).

1. $\dfrac{V}{\omega_dL}=\dfrac{10}{4.583\times1}=2.18$ A.
2. $i(t)=$ **2.18 e^(−2t) sin(4.58 t) A**.
3. Check $i(0)=0$ ✓ (an inductor), and $\dfrac{di}{dt}(0)=\dfrac VL=10$ A/s: $2.18\times4.58=10$ ✓.
:::

**7.** <span class="tag">GATE</span> Practice. $100\sin(314t+\theta)$ V is switched onto 10 Ω with 31.83 mH. $\theta$ for no transient, and the DC term when $\theta=-45^\circ$?

:::answer
**Reference equations** (RL circuit switched onto $v=V_m\sin(\omega t+\theta)$ at $t=0$):
$$i(t)=I_m\left[\sin(\omega t+\theta-\phi)-\sin(\theta-\phi)\,e^{-t/\tau}\right],\quad I_m=\frac{V_m}{\lvert Z\rvert},\quad\phi=\tan^{-1}\frac{\omega L}{R},\quad\tau=\frac LR$$
The transient (dc) term vanishes when $\sin(\theta-\phi)=0$, i.e. $\theta=\phi$.

1. $\omega L=314\times31.83\times10^{-3}=10$ Ω. $\lvert Z\rvert=\sqrt{10^2+10^2}=14.14$ Ω. $\phi=\tan^{-1}1=45^\circ$.
2. No transient when $\theta=\phi=$ **45°**.
3. $I_m=\dfrac{100}{14.14}=7.07$ A. $\tau=\dfrac{31.83\times10^{-3}}{10}=3.183$ ms, so $\dfrac1\tau=314$ s⁻¹.
4. For $\theta=-45^\circ$: $\theta-\phi=-90^\circ$, $\sin(-90^\circ)=-1$, so the dc term is $-I_m(-1)e^{-t/\tau}=+7.07\,e^{-314t}$ A (the **worst case**: it starts at its maximum, so the first peak is almost $2I_m$).
:::

**8.** <span class="tag">IES</span> Practice. 2 H carrying 3 A is suddenly forced in series with 1 H carrying no current. Current after?

:::answer
**Reference principle:** when inductors are suddenly connected in a way that would force a change in current, the **total flux linkage is conserved** (no impulse voltage can act across the loop with finite sources): $L_1i_1+L_2i_2=(L_1+L_2)i_{after}$ (no mutual coupling, same direction).

1. Flux linkage before: $2\times3+1\times0=6$ Wb-turns.
2. After connecting in series: $(2+1)\,i=3i$.
3. $3i=6\Rightarrow i=$ **2 A**.
4. Energy before $=\tfrac12\times2\times9=9$ J; after $=\tfrac12\times3\times4=6$ J. The 3 J is lost in the switch arc (a spark).
:::

**9.** <span class="tag">GATE</span> Practice. 10 V, 5 Ω in series with (L parallel 5 Ω), long closed; the source branch is opened. Voltage across the parallel 5 Ω at $0^+$?

:::answer
**Reference principle:** the current in an inductor cannot change instantaneously, $i_L(0^+)=i_L(0^-)$.

1. Before opening (long closed, dc steady state): the inductor acts as a short, so the parallel 5 Ω resistor has 0 V across it and carries no current. The source current $\dfrac{10}{5}=2$ A flows entirely through $L$. So $i_L(0^-)=2$ A.
2. At $t=0$ the source branch is opened. $i_L(0^+)=2$ A, and it can only flow around the loop $L\to5\ \Omega\to L$.
3. $v_R(0^+)=2\times5=$ **10 V**, with polarity **opposite** to what the supply would have given (the current is now driven by the inductor). It then decays as $10e^{-t/\tau}$ with $\tau=L/5$.
:::

**10.** <span class="tag">GATE</span> Practice (NAT). An impulse of 10 µC is pushed into an uncharged 2 µF capacitor. Voltage jump?

:::answer
**Reference equations:** a charge impulse $q$ into a capacitor changes its voltage by
$$\Delta v=\frac{1}{C}\int i\,dt=\frac qC$$
1. $\Delta v=\dfrac{10\times10^{-6}}{2\times10^{-6}}=$ **5 V** (instantaneously: an impulse of current in zero time).
2. This is the exception to the rule that capacitor voltage cannot jump: it can when the current is an impulse (infinite for an instant).
:::

## Concept questions

**Why can't a capacitor's voltage change instantly?**

:::answer
**Reasoning with the equations.**

1. $i=C\dfrac{dv}{dt}$. A sudden jump $\Delta v$ in zero time means $\dfrac{dv}{dt}\to\infty$, so $i\to\infty$.
2. Real sources and resistances limit the current, so the voltage must change continuously: $v_C(0^+)=v_C(0^-)$.
3. The energy $\tfrac12Cv^2$ also cannot change instantly: that would need infinite power ($p=dW/dt$). The same holds for inductor current.
:::

**Why is a freewheeling diode put across a relay coil?**

:::answer
**Reasoning with the equation.**

1. When the switch opens, the coil current $I$ is forced to fall quickly. The inductor voltage is $v=L\dfrac{di}{dt}$, which can reach hundreds of volts (e.g. $L=1$ H, $di/dt=-1000$ A/s gives $-1000$ V).
2. That voltage appears across the opening contact or switching transistor and can cause arcing or breakdown.
3. A diode across the coil (reverse-connected) conducts when the coil voltage reverses, giving the current $I$ a path to decay with the time constant $\tau=\dfrac LR$, and clamping the voltage at about $-0.7$ V.
:::

**Why is half the energy lost in charging a capacitor even with tiny resistance?**

:::answer
**Reasoning with the integrals.** Charging $C$ from a voltage $V$ through a resistance $R$:

1. Charge delivered $=CV$ at voltage $V$, so the source energy is $E_s=CV\cdot V=CV^2$.
2. Energy stored in the capacitor $=\tfrac12CV^2$.
3. Energy dissipated in the resistor $=\int_0^\infty i^2R\,dt=\int_0^\infty\left(\dfrac V{R}e^{-t/RC}\right)^2R\,dt=\dfrac{V^2}{R}\cdot\dfrac{RC}{2}=\tfrac12CV^2$.
4. The result does not depend on $R$: a smaller $R$ gives a larger current for a shorter time, with the same total loss. Half of the source energy is always lost (efficiency of 50 %), unless the charging is done gradually (adiabatic charging).
:::

**Why does switching at the voltage peak suit an inductive load?**

:::answer

- **Reasoning with the transient equation.** For $v=V_m\sin(\omega t+\theta)$ on $R$–$L$: $i=I_m\left[\sin(\omega t+\theta-\phi)-\sin(\theta-\phi)e^{-t/\tau}\right]$.
- The dc offset is zero when $\theta=\phi$.

1. For a nearly pure inductor, $\phi\to90^\circ$, so the offset is zero when $\theta=90^\circ$: switching **at the voltage peak**.
2. At that instant the steady-state current, $I_m\sin(\omega t+\theta-\phi)=I_m\sin0=0$, is zero, and the current starts from zero without needing a decaying dc term.
3. Switching at the voltage zero ($\theta=0$) is the worst case: the dc offset is as large as $I_m$ and the first current peak is nearly $2I_m$ (the cause of inrush current in transformers and fault current asymmetry).
:::
