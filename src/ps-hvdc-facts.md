# HVDC, FACTS, power quality and renewables

This page covers four linked topics. **HVDC** moves bulk power as direct current through a converter at each end. **FACTS** devices use the same power-electronic switches to change the voltage, impedance or angle of an ordinary AC line. **Power quality** deals with the harmonics and voltage disturbances that such switches (and many loads) create. **Renewables** (wind and solar) connect to the grid through converters, so they need the same ideas. Every result below is derived from first principles, step by step. Cross-links go to [Transmission lines](ps-transmission-lines.html), [Stability](ps-stability.html), [Cables and corona](ps-cables-corona.html) and [Faults](ps-faults.html).

## Conventions and symbols

| Symbol | Meaning | Unit |
|---|---|---|
| $V_L$ | rms line-to-line AC voltage on the valve side of the converter transformer | kV |
| $V_m=\sqrt2\,V_L$ | peak of the line-to-line voltage | kV |
| $V_{d0}=\dfrac{3\sqrt2}{\pi}V_L\approx1.35V_L$ | ideal no-load DC voltage of a six-pulse bridge ($\alpha=0$, no overlap) | kV |
| $V_d$, $I_d$ | DC voltage and DC current | kV, kA |
| $\alpha$ | firing (delay) angle, measured from the natural firing point | degree |
| $\mu$ | overlap (commutation) angle | degree |
| $\gamma$ | extinction angle of an inverter, $\gamma=180^\circ-\alpha-\mu$ | degree |
| $X_c$ | commutating reactance per phase (transformer leakage plus source) | ohm |
| $R_c=3X_c/\pi$ | "commutation resistance": a voltage drop proportional to $I_d$ that dissipates no power | ohm |
| $R_{line}$ | resistance of the DC line | ohm |
| $h$ | harmonic order (multiple of the fundamental frequency) | none |
| $B$, $X_L$, $X_C$ | susceptance and reactances of SVC elements | siemens, ohm |

Tags used below: <span class="tag">GATE</span> exam-style, <span class="tag">PSC / KSEB</span> Kerala syllabus, <span class="tag">IES</span>, <span class="tag">ISRO</span>.

## The idea first

An AC line is limited by its own inductance and capacitance. Charging current grows with length, reactive power must be supplied along the way, and the sending-end and receiving-end voltages cannot drift too far apart in angle or the system loses synchronism. A DC line has **no frequency**, so it has no inductive drop, no charging current in steady state, no skin effect and **no angle to keep in step**. Two separate AC systems can be joined even if their frequencies differ.

The price is the converter station at each end. It is expensive, it creates harmonics that must be filtered, and a line-commutated converter always consumes reactive power. **FACTS** controllers (Flexible AC Transmission Systems) are the cheaper cousins: they use the same thyristor or IGBT switches, but only to adjust one of the three variables in $P=\dfrac{V_1V_2}{X}\sin\delta$ on an existing AC line.

{{fig:hvlink|A point-to-point HVDC link. Power flows from the rectifier to the inverter through two conductors. Current is fixed by the voltage difference across the line resistance.}}

## Why and when HVDC

### Reason 1: the AC line is limited by distance (derived)

For a lossless line the sending-end power is $P=\dfrac{V_1V_2}{Z_c\sin\beta l}\sin\delta$ (derived on the [transmission lines](ps-transmission-lines.html) page), where $Z_c=\sqrt{L/C}$ is the surge impedance and $\beta=\omega\sqrt{LC}\approx0.06^\circ$ per km at 50 Hz. The maximum power falls as $1/\sin\beta l$, so the longer the line, the lower the stable power. Steady-state stability also wants $\delta$ well below $90^\circ$. A DC link has no $\delta$ and no $\beta l$ at all.

### Reason 2: cables draw charging current (derived)

:::derive Critical length of an AC cable
1. A cable has capacitance $C$ per km to earth. At phase voltage $V_{ph}$ the capacitor current is $I_c=\omega C V_{ph}$ per km
2. This current is purely reactive and flows along the whole length, so it adds to the load current (it is not a loss, but it uses up the conductor rating)
3. Charging current for length $l$: $I_{ch}=\omega CV_{ph}\,l$
4. The cable is "full" when $I_{ch}$ equals the rated current $I_{rated}$. Then no room is left for real power
5. $l_{crit}=\dfrac{I_{rated}}{\omega CV_{ph}}$
:::

:::answer

**Reference equations:**

- AC cable charging current per km $I_c=\omega C V_{ph}=2\pi f\,C\,\dfrac{V_L}{\sqrt3}$ (A/km), with $C$ in F/km, $V_L$ the line voltage.
- **Why:** a capacitor carries $C\,dv/dt$, which for a sinusoid is $\omega CV$.
- Limit in length $=\dfrac{I_{rated}}{I_c}$, because the cable's current capacity is used up by charging current at that length.

Data: 400 kV, $C=0.2\ \mu$F/km, $f=50$ Hz, $I_{rated}=1500$ A.

1. $V_{ph}=\dfrac{400\,000}{\sqrt3}=230\,940$ V.
2. $\omega C=2\pi\times50\times0.2\times10^{-6}=6.283\times10^{-5}$ S/km.
3. $I_c=6.283\times10^{-5}\times230\,940=\mathbf{14.5}$ A/km.
4. Length at which charging uses the whole rating: $\dfrac{1500}{14.5}=\mathbf{103}$ km.
5. For DC in steady state $dv/dt=0$, so $I_c=0$ and there is **no limit** from charging ✓.
:::

### Reason 3: asynchronous interconnection and fast control

Two AC networks at 50 Hz and 60 Hz, or two 50 Hz networks that cannot be run in step, can be joined by a **back-to-back** converter. Power is set by firing angle in milliseconds and can be reversed, which also helps damp oscillations.

### Cost comparison

{{fig:hvcost|Cost against distance. DC has a high fixed cost (two converter stations) but a lower cost per km (two conductors, smaller towers). Beyond the break-even distance DC is cheaper.}}

Break-even is roughly **500–800 km** for overhead lines and **30–80 km** for cable (textbooks differ; the figure depends on prices, so quote it as a range). DC also needs fewer conductors: a bipole has two conductors while a three-phase AC circuit has three.

### Link types

{{fig:hvtypes|Monopolar, bipolar, homopolar and back-to-back arrangements.}}

- **Monopolar**: one conductor and earth or sea return. Cheapest, but earth current causes corrosion and interference.
- **Bipole**: two conductors at $\pm V$ with neutral earthed. If one pole fails, the other carries about half the power (more with overload capacity). This is the standard choice for large links.
- **Homopolar**: two conductors of the same polarity with earth return; insulation is needed for one polarity only.
- **Back-to-back**: no line at all. Used to join two grids at one site.

### Earth return and electrodes

A monopolar link, or a bipolar link with one pole out of service, returns its current through the earth. The current enters the ground at an **electrode station** several kilometres from the converter (or in the sea). Graphite or iron electrodes are buried in a pit filled with conducting coke, in a straight, ring or radial layout, so that the **step voltage** at the surface stays safe and nearby buried pipes and cables are not corroded by the DC.

{{fig:elec|Earth return with a pole out of service.}}

## The six-pulse bridge, from first principles

### How the bridge works

{{fig:hvbridge|Six-pulse (Graetz) bridge. Valves 1, 3, 5 form the upper group and 4, 6, 2 the lower group. Each phase has commutating reactance $X_c$.}}

At any instant, **one upper valve and one lower valve conduct**, the pair whose line voltage is greatest. The six possible pairs follow each other every $60^\circ$, so the DC output is made of six line-voltage segments per cycle: hence "six-pulse". The conduction order is 12, 23, 34, 45, 56, 61. A thyristor can only be **delayed** from its natural firing point, never advanced. That delay is the firing angle $\alpha$.

{{fig:hvwave|DC output of the bridge for $\alpha=0^\circ$ and $\alpha=45^\circ$ (no overlap). Each segment is a piece of a line voltage; delaying firing moves each segment to a lower part of the cosine, so the average falls as $\cos\alpha$.}}

### Average DC voltage (derived)

:::derive Ideal average DC voltage with firing angle α
1. Each line-to-line voltage is a sine of peak $V_m=\sqrt2\,V_L$. Measured from its own peak, it is $v=V_m\cos\theta$
2. The natural firing point ($\alpha=0$) is $30^\circ$ before that peak, so with delay $\alpha$ one segment spans $\theta=-30^\circ+\alpha$ to $\theta=+30^\circ+\alpha$, which is $60^\circ=\pi/3$ wide
3. The output repeats six times per $2\pi$, so the average is the area of one segment divided by its width $\pi/3$ (equivalently $\frac{6}{2\pi}=\frac3\pi$ times the area):
$$V_d=\frac3\pi\int_{-\pi/6+\alpha}^{\pi/6+\alpha}V_m\cos\theta\,d\theta$$
4. Integrate: $\displaystyle V_d=\frac{3V_m}{\pi}\Big[\sin\theta\Big]_{-\pi/6+\alpha}^{\pi/6+\alpha}=\frac{3V_m}{\pi}\Big[\sin\!\big(\tfrac\pi6+\alpha\big)-\sin\!\big(\alpha-\tfrac\pi6\big)\Big]$
5. Use $\sin A-\sin B=2\cos\frac{A+B}{2}\sin\frac{A-B}{2}$ with $\frac{A+B}2=\alpha$ and $\frac{A-B}2=\frac\pi6$:
$$V_d=\frac{3V_m}{\pi}\cdot2\cos\alpha\cdot\sin\frac\pi6=\frac{3V_m}{\pi}\cos\alpha$$
6. Substitute $V_m=\sqrt2V_L$: $\;V_d=\dfrac{3\sqrt2}{\pi}V_L\cos\alpha=1.35\,V_L\cos\alpha$
:::

:::why Why is $\alpha>90^\circ$ an inverter?

- At $\alpha=90^\circ$ the positive and negative areas of each segment are equal and the average is zero.
- Beyond $90^\circ$ the average is negative.
- The DC current cannot reverse (valves conduct one way), so the **voltage** reverses and power $V_dI_d$ becomes negative: power flows from DC to AC.
- That is inversion.
- It needs an AC source to commutate against (a "line-commutated" converter).
:::

### Overlap and the voltage drop (derived)

The result above assumed that current jumps instantly from one valve to the next. In reality the source has leakage reactance $X_c$, and the current changes over an **overlap angle** $\mu$ during which both valves conduct.

{{fig:hvovl|Commutation from the outgoing valve to the incoming valve. Both conduct for the overlap angle $\mu$; the sum is always $I_d$.}}

:::derive Overlap angle and the commutation voltage drop
1. Take the incoming phase $b$ and the outgoing phase $a$. Let time zero be the crossing of their phase voltages, so that $e_b-e_a=\sqrt2V_L\sin\theta$ ($\theta=\omega t$). Firing happens at $\theta=\alpha$
2. During overlap both valves conduct and the two phases are short-circuited through their reactances. Let the incoming current be $i_b$; the outgoing current is $i_a=I_d-i_b$ (the DC current $I_d$ is constant because of the smoothing reactor)
3. Kirchhoff's voltage law around the loop through both phases and both valves:
$$e_b-L_c\frac{di_b}{dt}=e_a-L_c\frac{di_a}{dt}$$
4. Rearrange and use $di_a=-di_b$: $\;e_b-e_a=L_c\frac{di_b}{dt}-L_c\frac{di_a}{dt}=2L_c\frac{di_b}{dt}$
5. So $\;2L_c\,\omega\dfrac{di_b}{d\theta}=\sqrt2V_L\sin\theta$. With $X_c=\omega L_c$:
$$\frac{di_b}{d\theta}=\frac{\sqrt2V_L}{2X_c}\sin\theta$$
6. Integrate from $\alpha$ (where $i_b=0$): $\;i_b=\dfrac{\sqrt2V_L}{2X_c}(\cos\alpha-\cos\theta)$
7. Commutation ends when $i_b=I_d$ at $\theta=\alpha+\mu$:
$$\boxed{\cos\alpha-\cos(\alpha+\mu)=\frac{\sqrt2\,X_cI_d}{V_L}}$$
8. **Voltage during overlap.** The output is $v_d=e_b-L_c\,di_b/dt$. Using step 4, $L_c\,di_b/dt=\frac12(e_b-e_a)$, so $v_d=\frac12(e_a+e_b)$. After commutation it would have been $e_b$ alone. The **lost voltage** is $e_b-v_d=\frac12(e_b-e_a)=\frac{\sqrt2V_L}{2}\sin\theta$
9. This loss occurs six times per cycle during an angle $\mu$. Its average:
$$\Delta V_d=\frac{6}{2\pi}\int_\alpha^{\alpha+\mu}\frac{\sqrt2V_L}{2}\sin\theta\,d\theta=\frac3\pi\cdot\frac{\sqrt2V_L}{2}\big[\cos\alpha-\cos(\alpha+\mu)\big]$$
10. Insert step 7: $\;\Delta V_d=\dfrac3\pi\cdot\dfrac{\sqrt2V_L}{2}\cdot\dfrac{\sqrt2X_cI_d}{V_L}=\dfrac{3X_c}{\pi}I_d$
:::

:::result Six-pulse rectifier, with overlap
$$V_d=1.35V_L\cos\alpha-\frac{3X_c}{\pi}I_d=V_{d0}\,\frac{\cos\alpha+\cos(\alpha+\mu)}{2}$$
:::

The second form follows from the first: $V_{d0}\frac{\cos\alpha+\cos(\alpha+\mu)}{2}=V_{d0}\cos\alpha-\frac{V_{d0}}2\big[\cos\alpha-\cos(\alpha+\mu)\big]$ and $\frac{V_{d0}}{2}\cdot\frac{\sqrt2X_cI_d}{V_L}=\frac{3\sqrt2V_L}{2\pi}\cdot\frac{\sqrt2X_cI_d}{V_L}=\frac{3X_c}{\pi}I_d$.

The drop behaves like a resistor $R_c=3X_c/\pi$ in the equivalent circuit, but it is **not a loss**: it comes from the delay in current transfer, not from heat. Equivalent circuit of a rectifier: source $V_{d0}\cos\alpha$ in series with $R_c$.

### The inverter

An inverter is controlled by its **extinction angle** $\gamma=180^\circ-\alpha-\mu$, the angle between the end of commutation and the point where the outgoing valve's voltage turns positive. The thyristor needs this time to regain blocking ability. Substituting $\alpha+\mu=\pi-\gamma$ into the overlap result gives the symmetrical relation $\cos\gamma-\cos(\gamma+\mu)=\sqrt2X_cI_d/V_L$ and the **opposing (back) voltage**:
$$V_{di}=1.35V_L\cos\gamma-\frac{3X_c}{\pi}I_d\qquad I_d=\frac{V_{dr}-V_{di}}{R_{line}}$$
Check: the DC current flows from the higher voltage ($V_{dr}$) to the lower ($V_{di}$), so $P_r=V_{dr}I_d$ leaves the rectifier and $P_i=V_{di}I_d$ arrives; the difference $R_{line}I_d^2$ is the line loss.

:::result Why γ is the critical inverter angle

- Rearranging, $\cos\gamma-\cos(\gamma+\mu)=\sqrt2X_cI_d/V_L$.
- If the AC voltage $V_L$ **falls** (a fault) or $I_d$ **rises**, the right side grows, so $\mu$ grows and $\gamma$ shrinks.
- If $\gamma$ drops below the thyristor turn-off time (about $15^\circ$, which is $0.83$ ms at 50 Hz), the valve fires again by itself: **commutation failure**.
:::

### Reactive power absorbed by the converter (derived)

:::derive Why a converter always absorbs reactive power
1. The valve current is a rectangular block of height $I_d$ and width $120^\circ$ in each half cycle, because each valve conducts for one third of a cycle
2. Fourier series of a rectangular wave of this width: the $h$-th peak harmonic is $\dfrac{4}{h\pi}I_d\sin\dfrac{h\sigma}{2}$ with $\sigma=120^\circ$, so $\sin\dfrac{h\sigma}2=\sin(60^\circ h)$
3. For $h=1$: peak $\frac{4}{\pi}I_d\cdot\frac{\sqrt3}{2}=\frac{2\sqrt3}{\pi}I_d$; rms $I_1=\dfrac{\sqrt6}{\pi}I_d=0.78\,I_d$
4. DC power equals AC active power (no loss in the ideal bridge): $V_dI_d=\sqrt3V_LI_1\cos\phi$
5. Put $V_d=\frac{3\sqrt2}{\pi}V_L\cos\alpha$ and $I_1=\frac{\sqrt6}{\pi}I_d$:
$$\frac{3\sqrt2}{\pi}V_L\cos\alpha\,I_d=\sqrt3V_L\frac{\sqrt6}{\pi}I_d\cos\phi=\frac{3\sqrt2}{\pi}V_LI_d\cos\phi\;\Rightarrow\;\cos\phi=\cos\alpha$$
6. With overlap the lag is shared: $\cos\phi\approx\tfrac12[\cos\alpha+\cos(\alpha+\mu)]$
7. $\phi>0$ for every $\alpha>0$: the AC current always **lags** the voltage, so reactive power $Q=P\tan\phi$ is always absorbed (the inverter too, because its $\alpha$ is large). Shunt capacitors and AC filters supply it
:::

Using the same series with $\sin(60^\circ h)=\pm\frac{\sqrt3}2$ (nonzero only when $h$ is not a multiple of 2 or 3, because then $\sin(60^\circ h)=0$) gives the **characteristic harmonics**: AC side $h=6k\pm1$ with magnitude $I_1/h$ (no overlap); DC side $6k$.

{{fig:hvharm|AC-side current harmonics. A 12-pulse converter keeps only $12k\pm1$.}}

### Twelve-pulse operation (derived)

Two bridges are fed from a star-star and a star-delta transformer. The star-delta bridge is displaced by $30^\circ$. A positive-sequence component of order $h=6k+1$ picks up $h\cdot30^\circ-30^\circ=180^\circ k$ relative to the other bridge (the fundamental is realigned by $-30^\circ$). A negative-sequence component of order $h=6k-1$ picks up $h\cdot30^\circ+30^\circ=180^\circ k$. For **$k$ odd** (5, 7, 17, 19) the shift is $180^\circ$: the two bridges' harmonics cancel. For **$k$ even** (11, 13, 23, 25) the shift is $360^\circ$: they add. Hence AC side $12k\pm1$, DC side $12k$.

## HVDC control

{{fig:hvvi|Steady-state V–I characteristics. Normal operation (left): rectifier holds constant current, inverter holds minimum extinction angle. A voltage dip at the rectifier (right) moves the operating point onto the inverter's constant-current line.}}

The rectifier curve is the sum of a nearly flat part at its **constant ignition angle** (minimum $\alpha$, CIA) and a vertical **constant-current** part at the ordered current. The inverter curve has a **constant extinction angle** (CEA) line and a vertical line at $I_{order}-\Delta I$. The **current margin** $\Delta I$ (about $10\%$ of rating) keeps the two controllers from fighting. The operating point is where the two curves cross.

- Normal: rectifier holds current, inverter holds voltage (through $\gamma$).
- If the rectifier AC voltage falls, its curve drops and the inverter takes over current control at the lower setting; the roles swap until the voltage recovers.
- **VDCOL** (voltage-dependent current-order limiter) reduces the order when DC voltage is low, so that a fault does not drive a large current into a weak AC system.
- **Weak AC systems.** Short-circuit ratio $\text{SCR}=\dfrac{S_{sc}\ (\text{MVA})}{P_{dc}\ (\text{MW})}$. Below about 3 the AC voltage is sensitive to the converter's reactive power; below 2 is very weak for LCC.

| | LCC (current-source) | VSC (voltage-source) |
|---|---|---|
| Valve | thyristor (turn-on only) | IGBT (turn-on and turn-off) |
| Reactive power | always absorbs, needs filters | independent control, can supply or absorb |
| Needs strong AC grid | yes | no |
| Black start | no | yes |
| Power reversal | voltage polarity reverses | current direction reverses |
| Commutation failure | possible | none |
| Rating, losses | highest rating, lower loss | lower rating, higher loss (improving) |

## FACTS: the three knobs

{{fig:hvpd|Transmitted power for a line: original, with 40% series compensation, and with a phase shifter. The dashed line is the scheduled power $P_0$. The compensated line carries the same power at a smaller angle, so it has more stability margin.}}

For two buses of voltage $V_1,V_2$ joined by reactance $X$ and angle $\delta$: $P=\dfrac{V_1V_2}{X}\sin\delta$. A controller can act on any one of the three variables:

| Device | Connection | Acts on |
|---|---|---|
| SVC (TCR + TSC + filters) | shunt | voltage, by variable susceptance |
| STATCOM | shunt | voltage, as a controlled current source |
| TCSC, SSSC | series | the line reactance $X$ (or an injected series voltage) |
| Phase-shifting transformer | series | angle $\delta$ |
| UPFC | series + shunt | $V$, $X$ and $\delta$ together |

:::derive Series compensation and the phase shifter
1. A series capacitor of reactance $X_C$ in a line of reactance $X$ gives an effective reactance $X_{eff}=X-X_C$
2. Define the degree of compensation $k=X_C/X$. Then $X_{eff}=X(1-k)$
3. Substitute in the power equation: $\;P_{max}=\dfrac{V_1V_2}{X(1-k)}$, which is $\dfrac1{1-k}$ times the original maximum
4. For $k=0.4$: $1/0.6=1.667$ times. For a given $P_0$ the operating angle falls from $\delta_0=\sin^{-1}\frac{P_0X}{V_1V_2}$ to $\sin^{-1}\frac{P_0X(1-k)}{V_1V_2}$
5. A phase shifter adds an angle $\varphi$ in series. The power equation becomes $P=\dfrac{V_1V_2}{X}\sin(\delta+\varphi)$, so the whole curve moves left or right by $\varphi$, and can make a power flow in either direction regardless of $\delta$ (useful in parallel paths)
:::

:::trap Do not push $k$ too high
The SSR section below explains why compensation is usually kept below about $70\%$, and why the resonant frequency of the compensated line matters.
:::

### Thyristor-controlled reactor (TCR), derived

{{fig:hvtcr|A TCR (left) and its current for three firing angles (right). Delaying the firing from $90^\circ$ to $150^\circ$ shortens the current pulses and lowers the fundamental current.}}

The reactor $L$ is in series with two antiparallel thyristors. Each thyristor conducts in one half cycle, from its firing angle $\alpha$ until the current falls to zero.

:::derive TCR current and susceptance
1. Supply voltage $v=V_m\sin\theta$. With $\alpha$ measured from the voltage zero, useful firing angles lie between $90^\circ$ and $180^\circ$ (at $90^\circ$ the current is a full sine; at $180^\circ$ it never flows)
2. The inductor law $L\,di/dt=v$ becomes $X_L\,\dfrac{di}{d\theta}=V_m\sin\theta$ with $X_L=\omega L$
3. Integrate from $\alpha$, where $i=0$: $\;i(\theta)=\dfrac{V_m}{X_L}(\cos\alpha-\cos\theta)$ for $\alpha\le\theta\le2\pi-\alpha$ (the current falls to zero when $\cos\theta=\cos\alpha$ again). The conduction angle is $\sigma=2(\pi-\alpha)$
4. The negative thyristor repeats this half a cycle later with the opposite sign, so the wave has half-wave symmetry
5. The fundamental (it lags the voltage by $90^\circ$, so it is a cosine term) has peak amplitude $A=\dfrac1\pi\displaystyle\int_0^{2\pi}i(\theta)(-\cos\theta)\,d\theta$. Both thyristors contribute equally, so $A=2A_p$ where $A_p=-\dfrac1\pi\displaystyle\int_\alpha^{2\pi-\alpha}i\cos\theta\,d\theta$
6. Substitute $i$: $\;A_p=\dfrac{V_m}{\pi X_L}\displaystyle\int_\alpha^{2\pi-\alpha}\big(\cos^2\theta-\cos\alpha\cos\theta\big)d\theta$
7. $\displaystyle\int_\alpha^{2\pi-\alpha}\cos^2\theta\,d\theta=(\pi-\alpha)-\tfrac12\sin2\alpha$ and $\displaystyle\int_\alpha^{2\pi-\alpha}\cos\theta\,d\theta=-2\sin\alpha$, so the second term is $+2\sin\alpha\cos\alpha=\sin2\alpha$
8. Sum: $A_p=\dfrac{V_m}{\pi X_L}\Big[(\pi-\alpha)+\tfrac12\sin2\alpha\Big]$. Hence
$$I_{1m}=\frac{V_m}{\pi X_L}\big[2(\pi-\alpha)+\sin2\alpha\big]$$
9. Divide by $V_m$: $\;B(\alpha)=\dfrac{1}{\pi X_L}\big[2(\pi-\alpha)+\sin2\alpha\big]$. At $\alpha=90^\circ$: $B=\dfrac{1}{X_L}$ (the full reactor); at $\alpha=180^\circ$: $B=0$
:::

At $\alpha=120^\circ$: $B/B_{max}=\dfrac{2\times\frac\pi3+\sin240^\circ}{\pi}=0.391$. A 100 MVAr TCR therefore absorbs $39.1$ MVAr at $120^\circ$.

The current is non-sinusoidal, so the TCR injects harmonics. Measured as a fraction of the full-conduction fundamental the largest are: 3rd about $13.8\%$ (at $\alpha=120^\circ$), 5th about $5.0\%$ ($110^\circ$), 7th about $2.4\%$ ($100^\circ$). In a delta connection the triplen currents circulate inside the delta, so only $6k\pm1$ reaches the network. Filters tuned to the 5th, 7th, 11th and 13th are provided.

### SVC and STATCOM

An **SVC** is a TCR plus fixed or thyristor-switched capacitors (TSC) and filters. The TCR gives smooth absorption, the TSC gives steps of capacitive output, and the combination covers both capacitive and inductive range. A thyristor-switched capacitor is switched when the capacitor voltage equals the supply voltage, so that no inrush current flows.

A **STATCOM** is a voltage-source converter connected through a coupling reactance.

:::derive STATCOM reactive power
1. Let the bus voltage be $V\angle0$ and the converter voltage be $V_c\angle\delta$, joined by a reactance $X$
2. Current from the converter into the bus: $\;\bar I=\dfrac{V_c\angle\delta-V}{jX}$
3. Complex power into the bus: $\;\bar S=V\bar I^{\,*}=V\cdot\dfrac{V_c\angle{-\delta}-V}{-jX}=\dfrac{jV\,(V_c\cos\delta-jV_c\sin\delta-V)}{X}$. Real and imaginary parts: $\;P=\dfrac{VV_c}{X}\sin\delta$, $\;Q=\dfrac{V(V_c\cos\delta-V)}{X}$
4. With $\delta\approx0$ (the converter only supplies its own small losses): $\;Q=\dfrac{V(V_c-V)}{X}$
5. So the sign of $Q$ is set by $V_c$ against $V$: $V_c>V$ gives capacitive output, $V_c<V$ inductive. It is controlled by changing $V_c$ electronically with no large capacitor or reactor
6. At the converter current limit $I_{max}$: $\;Q=I_{max}V$, which falls only **linearly** with $V$. An SVC at its capacitor limit gives $Q=B_{max}V^2$
:::

{{fig:hvsvc|Reactive output against voltage at the device limit. At $0.5$ pu voltage the STATCOM gives $0.5$ pu and the SVC only $0.25$ pu.}}

This is why a STATCOM is better in a weak, low-voltage condition: the current rating is kept, and no capacitor needs to be physically larger.

### TCSC, SSSC and UPFC

- **TCSC**: a fixed series capacitor in parallel with a TCR. Changing $\alpha$ changes the effective series reactance continuously, and can also be used to damp power swings and to avoid SSR.
- **SSSC**: a VSC that injects a voltage in quadrature with the line current. It behaves as a series capacitor or reactor of controllable value and cannot resonate with the line.
- **UPFC**: a shunt converter and a series converter sharing one DC link. The shunt part supplies the real power needed by the series part and controls bus voltage; the series part injects a voltage of controlled magnitude and angle. It controls $P$, $Q$ and $V$ together.

## Power quality

{{fig:hvpq|The three basic voltage disturbances on a sine wave.}}

| Disturbance | Magnitude, duration (IEEE 1159) |
|---|---|
| Sag (dip) | 0.1–0.9 pu for 0.5 cycle to 1 min |
| Swell | 1.1–1.8 pu for 0.5 cycle to 1 min |
| Interruption | below 0.1 pu |
| Flicker | repeated small fluctuations of voltage (arc furnaces, welders) |
| Transient | impulsive (lightning) or oscillatory (switching) |
| Harmonics | steady, integer multiples of the fundamental |

### Harmonic indices (derived)

:::derive THD and the power factor of a distorted current
1. For a periodic wave $i=\sum_h\sqrt2\,I_h\sin(h\omega t+\phi_h)$, the cross terms between different harmonics average to zero over a period. So $I_{rms}^2=I_1^2+\sum_{h\ge2}I_h^2$
2. Define $\text{THD}_I=\dfrac{\sqrt{\sum_{h\ge2}I_h^2}}{I_1}$. Then $I_{rms}=I_1\sqrt{1+\text{THD}_I^2}$
3. With a pure sine voltage, only the fundamental current gives average power: $P=V_1I_1\cos\phi_1$
4. Power factor $=\dfrac{P}{V_1I_{rms}}=\dfrac{I_1}{I_{rms}}\cos\phi_1=\dfrac{\cos\phi_1}{\sqrt{1+\text{THD}_I^2}}$
5. The first factor ($1/\sqrt{1+\text{THD}^2}$) is the **distortion factor** and the second is the **displacement factor**. A capacitor corrects only the second
:::

$\text{TDD}=\dfrac{\sqrt{\sum I_h^2}}{I_{L,max}}$ compares the distortion with the **maximum demand** current of the site, not with the present fundamental, so a lightly loaded site is not unfairly penalised.

### Sequence of harmonics (derived)

Phase $b$ lags $a$ by $120^\circ$, so for harmonic $h$ its phase lag is $120^\circ h$.

- $h=3k$: lag $=360^\circ k=0$: all three phases in phase, **zero sequence**. They add in the neutral (neutral current $=3\times$ phase value) and circulate in a delta.
- $h=3k+1$ (4, 7, 10): lag $120^\circ(3k+1)=120^\circ$ mod $360^\circ$, the same as the fundamental: **positive sequence**.
- $h=3k-1$ (2, 5, 8): lag $-120^\circ$, i.e. $240^\circ$: **negative sequence**, which makes motors run hot and brake.

### Resonance with capacitors (derived)

:::derive Parallel resonance of a capacitor bank with the system
1. System short-circuit reactance at the fundamental: $X_{sc}=V^2/S_{sc}$. Capacitor bank: $X_C=V^2/Q_C$
2. At harmonic $h$, $X_{sc}$ becomes $hX_{sc}$ and $X_C$ becomes $X_C/h$
3. The two are in parallel as seen by a harmonic current source. Parallel resonance (very high impedance) occurs when $hX_{sc}=X_C/h$
4. $h_r=\sqrt{\dfrac{X_C}{X_{sc}}}=\sqrt{\dfrac{S_{sc}}{Q_C}}$
:::

:::answer
**Reference equation:** parallel-resonance harmonic order $h_r=\sqrt{\dfrac{S_{sc}}{Q_c}}$, where $S_{sc}$ is the short-circuit level at the bus (MVA) and $Q_c$ the capacitor rating (MVAr). Why: the source reactance is $X_s=\dfrac{V^2}{S_{sc}}$ and the capacitor reactance $X_c=\dfrac{V^2}{Q_c}$. At harmonic $h$ the reactor term grows as $hX_s$ and the capacitor term falls as $X_c/h$. They are equal when $hX_s=X_c/h$, so $h^2=\dfrac{X_c}{X_s}=\dfrac{S_{sc}}{Q_c}$.

Data: $S_{sc}=500$ MVA, $Q_c=20$ MVAr.

1. $\dfrac{S_{sc}}{Q_c}=\dfrac{500}{20}=25$.
2. $h_r=\sqrt{25}=\mathbf5$.
3. Check: a six-pulse converter injects harmonics $6k\pm1=5,7,11,13,\dots$, so the fifth is injected and the bank resonates with it: amplification, which is the classic trouble ✓.
:::

### Tuned filter (derived)

{{fig:hvfilter|Impedance magnitude of a single-tuned filter. It is a series L–C branch and its impedance falls almost to zero at the tuned order.}}

:::derive Single-tuned filter
1. A series $L$–$C$ branch at harmonic $h$ has $Z=j\big(hX_L-X_C/h\big)$, where $X_L=\omega L$ and $X_C=1/\omega C$ are the fundamental-frequency values
2. $|Z|$ is lowest when $hX_L=X_C/h$
3. $h_t=\sqrt{X_C/X_L}$
4. Below $h_t$ the branch is capacitive, above it inductive. Only the resistance remains at $h_t$, and the harmonic current of that order flows into the filter instead of the network
5. Filters are tuned slightly below the target (for example $4.7$ instead of 5) because tolerances and temperature drift raise the tuned frequency
:::

Custom power devices: **DVR** (series injection, restores load voltage during a sag), **DSTATCOM** (shunt current source, corrects harmonics and unbalance), **UPQC** (both).

## Wind power

### Power in the wind (derived)

:::derive Available wind power
1. In time $dt$ a column of air of length $v\,dt$ and area $A$ passes: mass $dm=\rho A v\,dt$
2. Kinetic energy: $dE=\tfrac12dm\,v^2=\tfrac12\rho Av^3\,dt$
3. Power $=dE/dt$: $\;P_0=\tfrac12\rho Av^3$ (watt, with $\rho$ in kg/m³, $A$ in m², $v$ in m/s)
:::

The wind power rises as the **cube** of speed: doubling $v$ gives 8 times the power.

### The Betz limit (derived)

{{fig:hvbetz|Power coefficient against the axial induction factor $a$. The maximum is $16/27$ at $a=1/3$; the air behind the rotor slows to $v(1-2a)$.}}

:::derive Betz limit
1. Model the rotor as an actuator disc. Far upstream the wind speed is $v$, at the disc $v_d$, far downstream $v_2$ (mass flow $\dot m=\rho Av_d$, the same everywhere in the tube)
2. The force on the disc equals the loss of momentum: $T=\dot m(v-v_2)$
3. The power taken is $P=Tv_d=\dot m(v-v_2)v_d$
4. It must also equal the loss of kinetic energy: $P=\tfrac12\dot m(v^2-v_2^2)=\tfrac12\dot m(v-v_2)(v+v_2)$
5. Equate steps 3 and 4: $\;v_d=\dfrac{v+v_2}{2}$ (the disc speed is the average)
6. Define the induction factor $a$ by $v_d=v(1-a)$. Then $v_2=2v_d-v=v(1-2a)$
7. Substitute: $P=\tfrac12\rho Av(1-a)\,v^2\big[1-(1-2a)^2\big]=\tfrac12\rho Av^3\cdot4a(1-a)^2$
8. Hence $C_p=\dfrac{P}{\frac12\rho Av^3}=4a(1-a)^2$
9. Maximise: $\dfrac{dC_p}{da}=4(1-a)^2-8a(1-a)=4(1-a)(1-3a)=0\Rightarrow a=\dfrac13$ (the root $a=1$ means no flow)
10. $C_{p,max}=4\cdot\dfrac13\cdot\dfrac49=\dfrac{16}{27}=0.593$
:::

Real turbines reach $C_p\approx0.40$–$0.48$. The **tip-speed ratio** $\lambda=\omega_rR/v$ sets the operating $C_p$, so variable-speed turbines vary $\omega_r$ with $v$ to hold the best $\lambda$.

:::answer

**Reference equations:**

- Wind power through the rotor disc $P_0=\tfrac12\rho A v^3$ and shaft power $P=C_pP_0$, with $\rho$ the air density (kg/m³), $A=\pi D^2/4$ the swept area (m²), $v$ the wind speed (m/s) and $C_p$ the power coefficient ($\le0.593$, the Betz limit).
- **Why:** the kinetic energy per second of a column of air of area $A$ moving at $v$ is $\tfrac12(\rho Av)v^2$.

Data: $D=100$ m, $v=12$ m/s, $\rho=1.225$ kg/m³, $C_p=0.45$.

1. $A=\pi\times\dfrac{100^2}{4}=7854$ m².
2. $v^3=12^3=1728$.
3. $P_0=0.5\times1.225\times7854\times1728=8.31\times10^6$ W $=\mathbf{8.31}$ MW.
4. $P=0.45\times8.31=\mathbf{3.74}$ MW.
5. Check: $0.45<0.593$ (Betz limit) ✓. Doubling $v$ would give $\times8$ power.
:::

### Wind generator types

| Type | Generator | Speed |
|---|---|---|
| 1 | squirrel-cage induction | nearly fixed |
| 2 | wound-rotor with variable external resistor | small range |
| 3 | DFIG: converter on the rotor, about 30% of rating | $\pm30\%$ |
| 4 | full-converter (induction or synchronous) | full range |

{{fig:hvdfig|DFIG: stator connected directly to the grid, rotor through a back-to-back converter.}}

:::derive DFIG rotor power
1. Neglecting losses, the air-gap power equals the stator power: $P_{ag}=P_s$
2. The mechanical power is $P_m=(1-s)P_{ag}$, because rotor copper power $sP_{ag}$ is separated from air-gap power ($s$ is slip, negative above synchronous speed)
3. Power balance (generator convention): $P_m=P_s+P_r$
4. So $P_r=P_m-P_s=(1-s)P_s-P_s=-sP_s$
5. Above synchronous speed ($s<0$): $P_r>0$, rotor also feeds the grid. Below ($s>0$): $P_r<0$, power flows into the rotor
6. For a slip range of $\pm0.3$ the converter handles at most $0.3P_s$, so it is about 30% of the machine rating: this is the economic reason for choosing a DFIG
:::

:::answer

**Reference equations** (doubly-fed induction generator):

- Rotor power $P_r=-s\,P_s$ and total power to the grid $P_{grid}=P_s+P_r=(1-s)P_s$, where $P_s$ is the stator power (pu), $s=\dfrac{N_s-N_r}{N_s}$ the slip.
- **Why:** the air-gap power is $P_s$
- A fraction $s$ of it appears at slip frequency in the rotor, and it flows **out** of the rotor when $s<0$ (above synchronous speed).
- The mechanical input is the sum of both (losses neglected).

Data: $s=-0.2$, $P_s=1.0$ pu.

1. $P_r=-(-0.2)(1.0)=\mathbf{+0.2}$ pu (flows from the rotor to the grid).
2. $P_{grid}=1.0+0.2=\mathbf{1.2}$ pu $=(1-s)P_s=1.2\times1.0$.
3. Mechanical input $=P_{grid}=\mathbf{1.2}$ pu (no losses).
4. Check: the converter rating is only $|s|P_s=0.2$ pu, which is why a DFIG needs a converter of about 20–30 % of the machine rating ✓.
:::

## Solar PV

### The cell model (derived)

{{fig:hvpv|I–V and P–V curves of a PV module. The maximum power point is where the product $VI$ peaks.}}

:::derive The PV equation, open-circuit voltage and the maximum power point
1. An ideal cell is a current source $I_{ph}$ (proportional to irradiance) in parallel with a diode: $I=I_{ph}-I_D$
2. The diode current is $I_D=I_0\big(e^{V/(nV_T)}-1\big)$ with thermal voltage $V_T=kT/q\approx25.7$ mV at 25 °C, saturation current $I_0$ and ideality factor $n$
3. Real cells add series resistance $R_s$ (the voltage at the diode is $V+IR_s$) and shunt resistance $R_{sh}$:
$$I=I_{ph}-I_0\Big(e^{\frac{V+IR_s}{nV_T}}-1\Big)-\frac{V+IR_s}{R_{sh}}$$
4. **Short circuit** ($V=0$, small $R_s$): $I_{sc}\approx I_{ph}$
5. **Open circuit** ($I=0$, large $R_{sh}$): $0=I_{ph}-I_0(e^{V_{oc}/nV_T}-1)$ gives $V_{oc}=nV_T\ln\Big(\dfrac{I_{ph}}{I_0}+1\Big)$
6. **Maximum power**: $P=VI$, so $\dfrac{dP}{dV}=I+V\dfrac{dI}{dV}=0$, i.e. $\dfrac{dI}{dV}=-\dfrac IV$ at the peak. This is the condition used by the incremental-conductance MPPT
:::

:::answer

**Reference equations:**

- Open-circuit voltage of a PV cell $V_{oc}=\dfrac{nkT}{q}\ln\!\left(\dfrac{I_{ph}}{I_0}+1\right)\approx V_T\ln\dfrac{I_{ph}}{I_0}$, where $V_T=\dfrac{kT}{q}=0.0257$ V at 25 °C is the thermal voltage, $n$ the ideality factor, $I_{ph}$ the photocurrent and $I_0$ the diode saturation current.
- **Why:** at open circuit the diode current equals the photocurrent, $I_0(e^{V/nV_T}-1)=I_{ph}$, and solving for $V$ gives the log.
- Series cells add voltage: $V_{oc,module}=N_s V_{oc}$.
- Fill factor $\text{FF}=\dfrac{V_{mp}I_{mp}}{V_{oc}I_{sc}}$ (typically 0.7–0.8
- The curve drawn gives 0.73).

Data: $I_{ph}=5$ A, $I_0=10^{-9}$ A, $n=1$, $N_s=36$.

1. $\dfrac{I_{ph}}{I_0}=\dfrac{5}{10^{-9}}=5\times10^9$.
2. $\ln(5\times10^9)=\ln5+9\ln10=1.609+20.723=22.33$.
3. One cell: $V_{oc}=0.0257\times22.33=0.574$ V.
4. Module: $V_{oc}=36\times0.574=\mathbf{20.7}$ V.
5. Check: a silicon cell gives about 0.5–0.6 V, and 36 in series about 18–21 V ✓.
:::

**MPPT** (maximum power point tracking): the converter changes the operating voltage until $P$ is maximum. *Perturb and observe*: step the voltage; if $P$ rose, go on in the same direction, otherwise reverse. *Incremental conductance*: compare $dI/dV$ with $-I/V$ and move toward equality (more precise under changing irradiance, but needs more computation). Higher temperature lowers $V_{oc}$ (about $-0.3$ to $-0.4\%$ per kelvin) and so lowers power; irradiance changes $I_{sc}$ almost linearly.

### Inverters on the grid

- **Grid-following**: a PLL measures the grid angle and the inverter injects current in step with it, as a current source. It needs a reasonably strong grid and gives no inertia.
- **Grid-forming**: the inverter sets its own voltage and frequency (droop or virtual-machine control). It can start a grid, support a weak grid, and provide inertia-like response.

## Subsynchronous resonance (SSR)

{{fig:hvssr|Frequencies in a series-compensated system: the line resonates electrically at $f_r$ and the rotor sees $f_0-f_r$.}}

:::derive Electrical resonance and rotor frequency
1. A line with series capacitor is an $L$–$C$ circuit. Resonance when the reactances are equal: $2\pi f_rL=\dfrac1{2\pi f_rC}$
2. So $f_r=\dfrac1{2\pi\sqrt{LC}}$. Write this as $f_r=\dfrac{\omega_0}{2\pi}\cdot\dfrac1{\omega_0\sqrt{LC}}=f_0\sqrt{\dfrac1{\omega_0^2LC}}$
3. Now $X_L=\omega_0L$ and $X_C=\dfrac1{\omega_0C}$, so $\dfrac{X_C}{X_L}=\dfrac1{\omega_0^2LC}$. Therefore $\;f_r=f_0\sqrt{\dfrac{X_C}{X_L}}$
4. Since $X_C<X_L$ in a compensated line, $f_r<f_0$: it is **sub**synchronous
5. Armature currents at $f_r$ (stator frame) form a field rotating at $f_r$. The rotor turns at synchronous speed $f_0$, so relative to the rotor it sees $f_0-f_r$. The torque on the shaft therefore pulsates at **$f_0-f_r$**
6. If $f_0-f_r$ equals a torsional mode of the turbine-generator shaft, the torque builds up the oscillation, and fatigue can break the shaft
:::

Three mechanisms exist: **induction-generator effect** (the rotor resistance seen at subsynchronous slip is negative and can exceed the network resistance, so the system self-excites), **torsional interaction**, and **transient torque amplification** after a fault. Remedies: reduce the compensation level, TCSC with SSR damping, blocking filters (tuned to $f_r$) in the generator neutral, bypass relays, damping controllers on SVC/STATCOM.

## Key points

- HVDC has no frequency, so no reactive drop, charging current, skin effect or stability angle. Costs: converters, harmonics, reactive demand, DC breakers.
- Six-pulse: $V_d=1.35V_L\cos\alpha-\dfrac{3X_c}{\pi}I_d$. $\cos\alpha-\cos(\alpha+\mu)=\dfrac{\sqrt2X_cI_d}{V_L}$. $\cos\phi\approx\frac12[\cos\alpha+\cos(\alpha+\mu)]$.
- Rectifier $\alpha<90^\circ$, inverter $\alpha>90^\circ$ with $\gamma=180^\circ-\alpha-\mu$.
- Harmonics: AC $6k\pm1$ (size $1/h$), DC $6k$; twelve-pulse AC $12k\pm1$, DC $12k$.
- Normal control: rectifier holds current, inverter holds $\gamma$ (CEA).
- TCR: $B(\alpha)=\dfrac{2(\pi-\alpha)+\sin2\alpha}{\pi X_L}$, firing between $90^\circ$ and $180^\circ$.
- STATCOM $Q=I_{max}V$; SVC $Q=B_{max}V^2$.
- Series compensation multiplies $P_{max}$ by $1/(1-k)$.
- THD, distortion factor $1/\sqrt{1+\text{THD}^2}$; triplens are zero sequence; $h_r=\sqrt{S_{sc}/Q_C}$.
- Betz limit $16/27$ at $a=1/3$. DFIG $P_r=-sP_s$. PV: MPP at $dI/dV=-I/V$.
- SSR: $f_r=f_0\sqrt{X_C/X_L}$, torque at $f_0-f_r$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| $\alpha$ from $0$ to $90^\circ$ | $V_d$ from maximum to zero (rectifier) |
| $\alpha>90^\circ$ | $V_d$ negative: inversion |
| $V_L$ halves at constant $I_d$ | $\mu$ roughly doubles for small angles: $\gamma$ falls, commutation failure risk |
| wind speed doubles | wind power $\times8$ |
| compensation $X_C/X_L=0.25$ | $f_r=0.5f_0$ |
| STATCOM vs SVC at $0.5$ pu voltage | $0.5$ pu vs $0.25$ pu output |

## Practice numericals

**1.** A six-pulse rectifier has $V_L=200$ kV, $\alpha=15^\circ$, $X_c=10\ \Omega$, $I_d=1$ kA. Find $V_d$, the overlap angle $\mu$, the power factor and the reactive power.

:::answer
**Reference equations** (six-pulse line-commutated bridge; $V_L$ = rms line-to-line ac voltage, $X_c$ = commutation reactance per phase, $I_d$ = dc current):
$$V_{d0}=\frac{3\sqrt2}{\pi}V_L\approx1.35V_L,\qquad V_d=V_{d0}\cos\alpha-\frac{3X_c}{\pi}I_d$$
$$\cos\alpha-\cos(\alpha+\mu)=\frac{\sqrt2\,X_cI_d}{V_L},\qquad\cos\phi\approx\tfrac12\big[\cos\alpha+\cos(\alpha+\mu)\big],\qquad P=V_dI_d,\ Q=P\tan\phi$$
Units: $X_c$ in Ω with $I_d$ in kA gives kV.

1. $V_{d0}\cos\alpha=1.35\times200\times\cos15^\circ=270\times0.9659=260.8$ kV.
2. Commutation drop $=\dfrac{3\times10\times1}{\pi}=9.55$ kV. $V_d=260.8-9.5=$ **251.3 kV**.
3. $\cos\alpha-\cos(\alpha+\mu)=\dfrac{\sqrt2\times10\times1000}{200\,000}=0.0707$. So $\cos(\alpha+\mu)=0.9659-0.0707=0.8952$.
4. $\alpha+\mu=\cos^{-1}0.8952=26.5^\circ$, so $\mu=26.5^\circ-15^\circ=$ **11.5°**.
5. $\cos\phi=\tfrac12(0.9659+0.8952)=$ **0.9306**, $\phi=21.5^\circ$, $\tan\phi=0.394$.
6. $P=V_dI_d=251.3\times1=251.3$ MW. $Q=P\tan\phi=251.3\times0.394=$ **99 MVAr** (absorbed by the converter).
:::

**2.** A load current has fundamental 10 A, fifth 2 A, seventh 1 A, with $\cos\phi_1=0.9$. Find THD and power factor.

:::answer
**Reference equations:**
$$\text{THD}=\frac{\sqrt{\sum_{h\ge2}I_h^2}}{I_1},\qquad I_{rms}=\sqrt{\sum_hI_h^2},\qquad\text{pf}=\underbrace{\frac{I_1}{I_{rms}}}_{\text{distortion factor}}\times\underbrace{\cos\phi_1}_{\text{displacement factor}}$$
(The supply voltage is taken as a pure sinusoid, so only the fundamental current carries real power.)

1. $\sqrt{I_5^2+I_7^2}=\sqrt{2^2+1^2}=\sqrt5=2.236$ A.
2. $\text{THD}=\dfrac{2.236}{10}=$ **22.4 %**.
3. $I_{rms}=\sqrt{10^2+2^2+1^2}=\sqrt{105}=10.25$ A.
4. Distortion factor $=\dfrac{10}{10.25}=0.976$.
5. $\text{pf}=0.976\times0.9=$ **0.878**.
:::

**3.** Find the TCR susceptance as a fraction of $1/X_L$ at $\alpha=120^\circ$.

:::answer
**Reference equation** (TCR with firing delay $\alpha$ measured from the voltage zero, $\alpha\in[90^\circ,180^\circ]$). The fundamental of the thyristor-controlled current gives an effective susceptance:
$$B_{TCR}(\alpha)=\frac{1}{X_L}\cdot\frac{2(\pi-\alpha)+\sin2\alpha}{\pi}$$

- At $\alpha=90^\circ$ (full conduction): $\dfrac{2(\pi/2)+0}{\pi}=1$, so $B=1/X_L$.
- At $\alpha=180^\circ$ (no conduction): $0$.

1. $\alpha=120^\circ=2.0944$ rad, so $2(\pi-\alpha)=2(3.1416-2.0944)=2.0944$.
2. $\sin2\alpha=\sin240^\circ=-0.8660$.
3. Numerator $=2.0944-0.8660=1.2284$.
4. $B/B_L=\dfrac{1.2284}{\pi}=$ **0.391**.
:::

**4.** A 500 MVA short-circuit bus gets a 20 MVAr capacitor bank. Which harmonic resonates?

:::answer
**Reference equation** (parallel resonance between the system inductance and the capacitor bank):
$$h_r=\sqrt{\frac{S_{sc}}{Q_c}}$$

- **Why.** The system source reactance is $X_s=\dfrac{V^2}{S_{sc}}$ and the capacitor reactance is $X_c=\dfrac{V^2}{Q_c}$ at the fundamental.
- At harmonic $h$ they are $hX_s$ and $X_c/h$; they are equal when $h^2=X_c/X_s=S_{sc}/Q_c$.

1. $h_r=\sqrt{\dfrac{500}{20}}=\sqrt{25}=$ **5**.
2. So the **fifth harmonic** resonates, which is a typical rectifier harmonic: a dangerous coincidence.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). Six-pulse bridge, $V_{LL}=200$ kV, $\alpha=30^\circ$, no overlap. Find $V_d$.

:::answer
**Reference equation** (six-pulse bridge, no overlap): $V_d=\dfrac{3\sqrt2}{\pi}V_L\cos\alpha=1.35V_L\cos\alpha$.

**Why.** The average of the line voltage $\sqrt2V_L\sin\theta$ over a $60^\circ$ interval $\left[\alpha+\tfrac\pi3\ldots\right]$ gives $\dfrac{3}{\pi}\sqrt2V_L\cos\alpha$.

1. $V_d=1.35\times200\times\cos30^\circ=270\times0.8660=$ **233.8 kV**.
:::

**B.** <span class="tag">GATE</span> Practice. Line $X_L=100\ \Omega$, series capacitor $36\ \Omega$ at 50 Hz. Electrical resonance and torsional frequency seen.

:::answer
**Reference equations** (series compensation):
$$f_r=f_0\sqrt{\frac{X_C}{X_L}},\qquad f_{torsional}=f_0-f_r$$

- The electrical resonance frequency $f_r$ is below 50 Hz.
- A current at $f_r$ produces, in the machine, a stator field that beats against the rotor at $f_0-f_r$ (sub-synchronous resonance).

1. $f_r=50\sqrt{\dfrac{36}{100}}=50\times0.6=$ **30 Hz**.
2. Torque pulsation frequency $=50-30=$ **20 Hz**. If this coincides with a torsional mode of the turbine-generator shaft, the shaft can be damaged (SSR).
:::

**C.** <span class="tag">IES</span> Practice. Rise of $P_{max}$ with 40% series compensation.

:::answer
**Reference equation:** $P_{max}=\dfrac{V_sV_r}{X_L(1-k)}$, with $k=\dfrac{X_C}{X_L}$ the degree of compensation.

1. Without compensation $P_{max,0}=\dfrac{V_sV_r}{X_L}$.
2. With $k=0.4$: $X_{net}=0.6X_L$.
3. Ratio $=\dfrac1{1-0.4}=$ **1.667** (a 67 % rise).
:::

**D.** <span class="tag">ISRO</span> Practice. Power on a bipole at $\pm500$ kV, 2 kA.

:::answer
**Reference equation** (bipole = two poles of opposite polarity, each with the full dc current):
$$P=2\,V_{pole}\,I_d$$
1. $V_{pole}=500$ kV, $I_d=2$ kA. Each pole carries $500\times2=1000$ MW.
2. Two poles: $P=$ **2000 MW**.
:::

**E.** <span class="tag">PSC / KSEB</span> Practice. Lowest AC and DC side harmonics of a 12-pulse converter.

:::answer
**Reference equations** (characteristic harmonics of a $p$-pulse converter):
$$\text{ac side: }h=kp\pm1,\qquad\text{dc side: }h=kp\qquad(k=1,2,3,\dots)$$
1. For $p=12$ and $k=1$: ac harmonics $12\pm1=$ **11th and 13th** (the 5th, 7th, 17th, 19th are cancelled).
2. dc harmonic $=$ **12th** (600 Hz on a 50 Hz system).
3. For comparison, a six-pulse bridge has 5th, 7th, … on the ac side and 6th on the dc side.
:::

**F.** <span class="tag">GATE</span> Practice. A rectifier has $V_L=210$ kV, $\alpha=15^\circ$, an inverter $V_L=200$ kV, $\gamma=18^\circ$, both $X_c=10\ \Omega$, line $R=10\ \Omega$. Find $I_d$.

:::answer
**Reference equations** (rectifier and inverter, constant $\alpha$ at the rectifier and constant extinction angle $\gamma$ at the inverter):
$$V_{dr}=1.35V_{Lr}\cos\alpha-\frac{3X_{cr}}{\pi}I_d,\qquad V_{di}=1.35V_{Li}\cos\gamma-\frac{3X_{ci}}{\pi}I_d,\qquad I_d=\frac{V_{dr}-V_{di}}{R_{line}}$$
1. $V_{dr}=1.35\times210\cos15^\circ-\dfrac{3\times10}{\pi}I_d=273.8-9.55I_d$ kV.
2. $V_{di}=1.35\times200\cos18^\circ-9.55I_d=256.8-9.55I_d$ kV.
3. $V_{dr}-V_{di}=273.8-256.8=17.0$ kV. The $9.55I_d$ terms are equal and **cancel**.
4. $I_d=\dfrac{17.0\ \text{kV}}{10\ \Omega}=$ **1.7 kA**.
5. At constant $\gamma$ the inverter's counter-emf falls as $I_d$ rises, which cancels the rectifier's own drop. The net resistance is just the 10 Ω line, so a 1 kV change in either voltage changes $I_d$ by $\dfrac{1}{10}=0.1$ kA. This is why the converters need fast current control.
:::

**G.** <span class="tag">PSC / KSEB</span> Practice. A DFIG runs at slip $-0.2$ with stator output 1 pu. Find rotor power and mechanical input.

:::answer
**Reference equations** (doubly-fed induction generator, losses neglected; slip $s=\dfrac{N_s-N}{N_s}$):
$$P_r=-sP_s,\qquad P_{mech}=P_s+P_r=(1-s)P_s$$
Negative slip means a supersynchronous speed; the rotor then **delivers** power through its converter.

1. $s=-0.2$, $P_s=1$ pu.
2. $P_r=-(-0.2)(1)=$ **+0.2 pu** (flowing from the rotor to the grid).
3. $P_{mech}=1+0.2=$ **1.2 pu** (equivalently $(1-(-0.2))\times1=1.2$).
4. Total power to the grid is $1.2$ pu: 1.0 through the stator and 0.2 through the converter. The converter needs a rating of only 20 % of the machine.
:::

**H.** <span class="tag">GATE</span> Practice. A 12-pulse converter carries $I_d=1$ kA on a 500 kV pole. Pole power?

:::answer
**Reference equation:** pole power $P=V_{pole}\times I_d$. (A 12-pulse converter is two six-pulse bridges in series: its voltage is the sum, its current the dc current.)

1. $P=500\ \text{kV}\times1\ \text{kA}=$ **500 MW**.
:::

## Interview questions

**Why does an LCC converter always absorb reactive power?**

:::answer
**Reasoning with the equation.** For an LCC converter, the fundamental ac current lags the ac voltage by an angle $\phi$:
$$\cos\phi\approx\tfrac12\big[\cos\alpha+\cos(\alpha+\mu)\big]\quad(\text{rectifier}),\qquad Q=P\tan\phi$$
1. Delaying the firing by $\alpha$ shifts the current waveform later in time, i.e. lagging.
2. The overlap $\mu$ delays the end of conduction, shifting the effective current centre further, so $\phi>\alpha$.
3. So $\phi$ is always positive (lagging), and $Q=P\tan\phi$ is absorbed. For the inverter, the extinction angle $\gamma$ plays the same part and the current is again lagging relative to the ac voltage. Typically $Q$ is 50 to 60 % of $P$, supplied by filters and capacitor banks.
:::

**Why is DC preferred for long cables?**

:::answer
**Reasoning with the charging current.**

1. An ac cable has charging current $I_c=\omega CV$ per unit length. It grows linearly with length and uses up the cable's current rating (example: about 5 A/km at 132 kV, so at about 80 km none of the rating is left for the load).
2. In dc steady state, $\omega=0$, so there is no charging current.
3. Therefore dc cables have no critical length, and need no intermediate compensation, and the full rating carries power. Dielectric losses are also lower.
:::

**Why is a STATCOM better than an SVC at low voltage?**

:::answer
**Reasoning with the equations.**

- SVC: a fixed capacitor bank (plus TCR) with $Q=B\,V^2$, so the capacitive output at a fixed susceptance falls with the *square* of voltage. At 0.7 pu voltage it gives only 49 % of its rating.
- STATCOM: a voltage-source converter that behaves as a controlled **current** source, with maximum current $I_{max}$ independent of voltage, so $Q=VI_{max}$ is proportional to $V$ (70 % at 0.7 pu).

- So at low voltage, when reactive support is most needed, the STATCOM supplies more.
- It can also keep supplying full current down to very low voltages, and responds faster.
:::

**What is commutation failure and what causes it?**

:::answer
**Reasoning with the equations.** For an inverter the extinction angle is
$$\gamma=\beta-\mu=180^\circ-\alpha-\mu,\qquad\cos\alpha-\cos(\alpha+\mu)=\frac{\sqrt2X_cI_d}{V_L}$$
1. Each valve needs a minimum turn-off time (about $400\ \mu$s, or $\gamma_{min}\approx7^\circ$ to $15^\circ$ at 50 Hz) after the current stops, to regain blocking ability before its voltage turns positive.
2. If $\gamma$ falls below that minimum, the valve that should have turned off conducts again when the voltage reverses, and the commutation **fails**: the dc current flows through the wrong valve, the dc voltage collapses and the line is almost short-circuited for a moment.
3. Causes: an **ac voltage dip** (smaller $V_L$ increases $\mu$ for the same $I_d$), a **rise in $I_d$** (also increases $\mu$), and phase-angle shifts from nearby faults. Both reduce $\gamma$.
4. Cures: a larger margin of $\gamma$ (reducing the maximum ac voltage that can be tolerated), predictive control, and fast current control.
:::

**Why do 5th and 7th harmonics cancel in a 12-pulse converter?**

:::answer

- **Reasoning with phase shifts.** The 12-pulse converter has two six-pulse bridges.
- One is fed from a Y–Y transformer and the other from a Y–Δ transformer, whose secondary voltage is shifted by $30^\circ$.

1. A $30^\circ$ shift at the fundamental is a time shift of $\Delta t=\dfrac{30^\circ}{\omega}$. A harmonic of order $h$ is shifted by $h\times30^\circ$ in the same time.
2. The Y–Δ transformer corrects the fundamental by $-30^\circ$ referred to the primary, but not the harmonics. The net shift between the two bridges' harmonic currents is $h\times30^\circ\mp30^\circ$, which for $h=6k\pm1$ equals $180^\circ\times k$.
3. $k$ odd ($h=5,7,17,19$): shift of $180^\circ$ ($\Rightarrow$ opposite phase): the two contributions **cancel** in the primary.
4. $k$ even ($h=11,13,23,25$): shift of $360^\circ$, so the harmonics **add**. Only $12k\pm1$ remain.
:::
