# Power electronics: controlled rectifiers

A controlled rectifier turns AC into variable DC by firing thyristors late by a **firing (delay) angle** $\alpha$ after the natural conduction point. This page derives the average output of every standard circuit in the book's rectifier chapter: half-wave, full-converter, mid-point, semi-converter, three-phase versions, the effect of source inductance (overlap) and the dual converter. The devices themselves are on [Power electronics: devices and thyristors](el-power-devices.html).

## 1. Performance parameters

| Symbol | Meaning | Formula |
|---|---|---|
| $V_{dc}$, $I_{dc}$ | average output voltage, current | $\frac1T\int v_o\,dt$ |
| $V_{rms}$ | rms output voltage | $\sqrt{\frac1T\int v_o^2\,dt}$ |
| $P_{dc}$ | DC output power | $V_{dc}I_{dc}$ |
| $P_{ac}$ | total output power including ripple | $V_{rms}I_{rms}$ |
| $\eta$ | rectification efficiency | $P_{dc}/P_{ac}$ |
| FF | form factor | $V_{rms}/V_{dc}$ |
| RF | ripple factor | $V_{ac}/V_{dc}$ |
| TUF | transformer utilisation factor | $P_{dc}/(V_sI_s)$ |
| DF, PF | displacement and power factor | $\cos\phi_1$ ; $\frac{V_sI_{s1}}{V_sI_s}\cos\phi_1$ |

:::derive Ripple factor from form factor
1. The output has a DC part $V_{dc}$ and an AC (ripple) part with rms value $V_{ac}$. The two are independent in power, so $V_{rms}^2=V_{dc}^2+V_{ac}^2$.
2. So $V_{ac}=\sqrt{V_{rms}^2-V_{dc}^2}$.
3. Divide by $V_{dc}$: $\text{RF}=\dfrac{V_{ac}}{V_{dc}}=\sqrt{\left(\dfrac{V_{rms}}{V_{dc}}\right)^2-1}=\sqrt{\text{FF}^2-1}$.
:::

:::answer

**Reference equations:**

- Form factor $FF=\dfrac{V_{rms}}{V_{dc}}$
- Ripple factor $RF=\sqrt{FF^2-1}$ (the ratio of the rms of the AC component to the dc value).
- **Why:** $V_{rms}^2=V_{dc}^2+V_{ac,rms}^2$, so $\dfrac{V_{ac,rms}}{V_{dc}}=\sqrt{FF^2-1}$.

**Half-wave ($\alpha=0$).** $V_{dc}=\dfrac{V_m}{\pi}$, $V_{rms}=\dfrac{V_m}{2}$.

1. $FF=\dfrac{V_m/2}{V_m/\pi}=\dfrac\pi2=\mathbf{1.57}$.
2. $RF=\sqrt{1.57^2-1}=\sqrt{1.467}=\mathbf{1.21}$.

**Full-wave.** $V_{dc}=\dfrac{2V_m}{\pi}$, $V_{rms}=\dfrac{V_m}{\sqrt2}$.

3. $FF=\dfrac{V_m/\sqrt2}{2V_m/\pi}=\dfrac{\pi}{2\sqrt2}=\mathbf{1.11}$.
4. $RF=\sqrt{1.11^2-1}=\mathbf{0.48}$.
5. Check: the full-wave circuit has the lower ripple, because the lowest ripple frequency doubles ✓.
:::

### Ripple frequency and power factor of each converter

| Converter | Ripple frequency | Power factor, level load current |
|---|---|---|
| 1-φ half wave | $f$ | — |
| 1-φ semiconverter | $2f$ | displacement factor $\cos(\alpha/2)$; total pf $\dfrac{\sqrt2(1+\cos\alpha)}{\sqrt{\pi(\pi-\alpha)}}$ |
| 1-φ full converter | $2f$ | $\dfrac{2\sqrt2}{\pi}\cos\alpha=0.9\cos\alpha$ |
| 3-φ half wave | $3f$ | — |
| 3-φ bridge | $6f$ | $\dfrac3\pi\cos\alpha=0.955\cos\alpha$ |

- Input pf = distortion factor ($I_{s1}/I_s$) × displacement factor ($\cos\phi_1$).
- 1-phase full converter, constant load current $I$: fundamental rms $I_{s1}=2\sqrt2I/\pi=0.9I$, displacement factor $\cos\alpha$, pf $=0.9\cos\alpha$, THD $=48.4\%$.
- 6-pulse bridge line-current harmonics are $6k\pm1$ (5, 7, 11, 13), of size $I_1/n$.

## 2. Single-phase half-wave controlled rectifier

{{fig:pe_rect1ph|Single-phase half-wave controlled rectifier with R, R–L and R–L plus freewheeling diode: output voltage (red) and, for R–L, the load current (blue).}}

:::derive R load
1. The SCR is forward biased from $0$ to $\pi$ but is fired at $\omega t=\alpha$. It conducts until $\pi$, where the supply current falls to zero (R load: $i=v/R$).
2. $V_{dc}=\dfrac1{2\pi}\displaystyle\int_\alpha^\pi V_m\sin\omega t\,d(\omega t)=\dfrac{V_m}{2\pi}\left[-\cos\omega t\right]_\alpha^\pi=\dfrac{V_m}{2\pi}(1+\cos\alpha)$
3. $V_{rms}^2=\dfrac1{2\pi}\displaystyle\int_\alpha^\pi V_m^2\sin^2\omega t\,d(\omega t)=\dfrac{V_m^2}{4\pi}\int_\alpha^\pi(1-\cos2\omega t)\,d(\omega t)=\dfrac{V_m^2}{4\pi}\left[\pi-\alpha+\dfrac{\sin2\alpha}2\right]$
4. $V_{rms}=\dfrac{V_m}{2}\sqrt{\dfrac1\pi\left(\pi-\alpha+\dfrac{\sin2\alpha}2\right)}$. For $\alpha=0$ this is $V_m/2$.
:::

:::derive R–L load: current and extinction angle
1. After firing at $\alpha$: $L\dfrac{di}{dt}+Ri=V_m\sin\omega t$. Let $Z=\sqrt{R^2+\omega^2L^2}$ and $\phi=\tan^{-1}(\omega L/R)$.
2. Solution = forced part + transient: $i=\dfrac{V_m}{Z}\sin(\omega t-\phi)+Ae^{-Rt/L}$.
3. Initial condition $i(\alpha)=0$: $A\,e^{-R\alpha/\omega L}=-\dfrac{V_m}Z\sin(\alpha-\phi)$.
4. So $i=\dfrac{V_m}Z\left[\sin(\omega t-\phi)-\sin(\alpha-\phi)\,e^{-(\omega t-\alpha)/\tan\phi}\right]$, using $R/\omega L=1/\tan\phi$.
5. The current stops at the **extinction angle** $\beta$ where $i(\beta)=0$: $\sin(\beta-\phi)=\sin(\alpha-\phi)\,e^{-(\beta-\alpha)/\tan\phi}$. This has no closed form; solve by iteration. Because of the inductance, $\beta>\pi$.
6. The output voltage follows the supply from $\alpha$ to $\beta$, including the negative part between $\pi$ and $\beta$ (the inductor releases energy): $V_{dc}=\dfrac{V_m}{2\pi}(\cos\alpha-\cos\beta)$.
7. The conduction angle is $\gamma=\beta-\alpha$. The load-current average is $I_{dc}=V_{dc}/R$ (no DC drop in $L$).
:::

:::answer

**Reference equations** (steps 1–7 above):

- Extinction angle $\beta$ from $\sin(\beta-\phi)=\sin(\alpha-\phi)\,e^{-(\beta-\alpha)/\tan\phi}$
- $V_{dc}=\dfrac{V_m}{2\pi}(\cos\alpha-\cos\beta)$ for a half-wave controlled rectifier with R–L load.
- Symbols: $\alpha$ firing angle, $\beta$ extinction angle, $\phi=\tan^{-1}(\omega L/R)$ load angle, $V_m=\sqrt2V$.

Data: $V=230$ V ($V_m=325.3$ V), $\phi=60^\circ$ (so $\tan\phi=1.732$), $\alpha=30^\circ$.

1. $\sin(\alpha-\phi)=\sin(-30^\circ)=-0.5$, so the equation is $\sin(\beta-60^\circ)=-0.5\,e^{-(\beta-30^\circ)/1.732}$ (angles in radians in the exponent).
2. Solving numerically: try $\beta=243.3^\circ$: left side $\sin183.3^\circ=-0.0576$; right side $-0.5\,e^{-(213.3^\circ\times0.01745)/1.732}=-0.5\times e^{-2.149}=-0.0583$, equal to within rounding, so $\beta=\mathbf{243.3^\circ}$.
3. $V_{dc}=\dfrac{325.3}{2\pi}(\cos30^\circ-\cos243.3^\circ)=51.78\times(0.8660+0.4493)=\mathbf{68.1}$ V.
4. Without inductance the output would stop at $\beta=\pi$: $\dfrac{325.3\times(0.866+1)}{2\pi}=\mathbf{96.6}$ V.
5. Check: the negative part of the voltage between $180^\circ$ and $243.3^\circ$ lowers the average by $28.5$ V ✓.
:::

:::why Why add a freewheeling diode?

- The negative part of $v_o$ between $\pi$ and $\beta$ wastes output.
- A diode across the load turns on as soon as $v_o$ tries to go negative, clamping it to zero (panel c).
- The load current then circulates through the diode and the inductor, so the SCR turns off at $\pi$, and $V_{dc}=\dfrac{V_m}{2\pi}(1+\cos\alpha)$, the same as for the R load.
- The current ripple is smaller, and the supply current is only a short pulse.
:::

**R–L–E load (battery or back-emf $E$).** The SCR can only conduct when $V_m\sin\omega t>E$, so the earliest firing is $\alpha_{min}=\sin^{-1}(E/V_m)$ and conduction stops when $\sin\omega t=E/V_m$ again. While the SCR is off, the output is $E$, not zero.

## 3. Single-phase full converter (bridge) and mid-point converter

In the bridge, SCRs 1–2 conduct in the positive half cycle and 3–4 in the negative half, and each pair is fired at $\alpha$ after the zero crossing.

{{fig:pe_fullconv|Single-phase full converter: (a) continuous current in rectifier mode, (b) continuous current in inverter mode, (c) discontinuous R-load operation.}}

:::derive Output with a large-inductance load
1. Large $L$ keeps the load current constant ($I_o$) and continuous, so each pair conducts a full half cycle: pair 1–2 from $\alpha$ to $\pi+\alpha$, where $v_o=v_s=V_m\sin\omega t$. Then 3–4 take over from $\pi+\alpha$ to $2\pi+\alpha$ with $v_o=-v_s$.
2. The pattern repeats every $\pi$, so average over $\pi$: $V_{dc}=\dfrac1\pi\displaystyle\int_\alpha^{\pi+\alpha}V_m\sin\omega t\,d(\omega t)=\dfrac{V_m}\pi\left[-\cos\omega t\right]_\alpha^{\pi+\alpha}=\dfrac{V_m}\pi\left[\cos\alpha+\cos\alpha\right]$
3. $V_{dc}=\dfrac{2V_m}\pi\cos\alpha$.
4. $V_{rms}^2=\dfrac1\pi\displaystyle\int_\alpha^{\pi+\alpha}V_m^2\sin^2\omega t\,d(\omega t)=\dfrac{V_m^2}{2\pi}\left[\omega t-\dfrac{\sin2\omega t}2\right]_\alpha^{\pi+\alpha}=\dfrac{V_m^2}2$, so $V_{rms}=V_m/\sqrt2$ for every $\alpha$.
:::

- $0<\alpha<90^\circ$: $V_{dc}>0$, power flows from the supply to the load: **rectifier**.
- $90^\circ<\alpha<180^\circ$: $V_{dc}<0$. If the load has a source (a DC motor generating, a battery) pushing current $I_o$ in the same direction, power flows back into the AC supply: **inverter** (line-commutated). It needs the source in the load, since the current direction cannot reverse.
- In practice $\alpha$ is limited to about $150^\circ$–$160^\circ$ so that the SCR has the turn-off time $t_q$ on the supply voltage before it goes forward again (otherwise **commutation failure**).

:::derive Discontinuous conduction with an R load
1. With a resistive load the current is zero between $\pi$ and $\pi+\alpha$, so $v_o=0$ there and the SCR pair turns off at $\pi$.
2. $V_{dc}=\dfrac1\pi\displaystyle\int_\alpha^\pi V_m\sin\omega t\,d(\omega t)=\dfrac{V_m}\pi(1+\cos\alpha)$.
3. $V_{rms}=\dfrac{V_m}{\sqrt2}\sqrt{\dfrac1\pi\left(\pi-\alpha+\dfrac{\sin2\alpha}2\right)}$.
:::

**Mid-point (centre-tap) converter.** Two SCRs with a centre-tapped transformer. Each half-secondary has peak $V_m$ (with respect to the tap), SCR 1 fires at $\alpha$ and SCR 2 at $\pi+\alpha$, so $V_{dc}=\dfrac{2V_m}\pi\cos\alpha$, the same expression with $V_m$ being the peak of **half** the secondary. Each SCR must block $2V_m$ (twice as much as in the bridge) but only one SCR is in the current path, so the conduction drop is halved.

:::answer
**Reference equation** (1-φ bridge full converter, large $L$, continuous current): $V_{dc}=\dfrac{2V_m}{\pi}\cos\alpha$, positive for $\alpha<90^\circ$ (rectifier) and negative for $\alpha>90^\circ$ (inverter, if the load supplies energy). Why: the output is $|v|$ over the conduction period $\alpha$ to $\pi+\alpha$, giving $\dfrac{1}{\pi}\int_\alpha^{\pi+\alpha}V_m\sin\omega t\,d(\omega t)=\dfrac{2V_m}\pi\cos\alpha$.

Data: $V_s=230$ V rms, so $V_m=230\sqrt2=325.3$ V.

1. $\dfrac{2V_m}{\pi}=\dfrac{650.6}{\pi}=207.1$ V.
2. $\alpha=45^\circ$: $V_{dc}=207.1\times0.7071=\mathbf{146.4}$ V.
3. $\alpha=120^\circ$: $V_{dc}=207.1\times(-0.5)=\mathbf{-103.5}$ V (inverter operation).
4. Check: at $\alpha=90^\circ$ the average is zero ✓.
:::

## 4. Semi-converter (half-controlled)

{{fig:pe_semiconv|Full converter (a) against semi-converter (b) at α = 60°: the semi-converter output never goes negative.}}

Two SCRs (for example 1 and 2) and two diodes (3 and 4), or a freewheeling diode. The SCR fires at $\alpha$; when $v_s$ reverses, the load current freewheels through the diode path (the "two lower devices"), so $v_o=0$ from $\pi$ to $\pi+\alpha$.

:::derive Semi-converter output (continuous current)
1. $v_o=V_m\sin\omega t$ for $\alpha\le\omega t\le\pi$, and $v_o=0$ for $\pi\le\omega t\le\pi+\alpha$. The pattern repeats every $\pi$.
2. $V_{dc}=\dfrac1\pi\displaystyle\int_\alpha^\pi V_m\sin\omega t\,d(\omega t)=\dfrac{V_m}\pi(1+\cos\alpha)$.
3. $V_{rms}=\dfrac{V_m}{\sqrt2}\sqrt{\dfrac1\pi\left(\pi-\alpha+\dfrac{\sin2\alpha}2\right)}$.
:::

| Circuit | Devices | $V_{dc}$ | Quadrants |
|---|---|---|---|
| Full converter | 4 SCRs | $\dfrac{2V_m}\pi\cos\alpha$ | two (rectify and invert) |
| Semi-converter | 2 SCRs, 2 diodes | $\dfrac{V_m}\pi(1+\cos\alpha)$ | one (rectify only) |
| Symmetrical semi | each leg has one SCR and one diode; the load current freewheels through a diode in one leg and an SCR of the other, so the supply current is also zero | same | one |
| Asymmetrical semi | both SCRs in the upper (or lower) arm; freewheeling through the two diodes (or an extra diode) | same | one |

:::answer

**Reference equations:**

- Semi-converter $V_{dc}=\dfrac{V_m}{\pi}(1+\cos\alpha)$
- Full converter (large $L$) $V_{dc}=\dfrac{2V_m}\pi\cos\alpha$.
- **Why:** in the semi-converter the freewheeling path clamps the output at zero between $\pi$ and $\pi+\alpha$, so the output never goes negative.

Data: $V_m=325.3$ V, $\alpha=60^\circ$.

1. Semi: $V_{dc}=\dfrac{325.3}{\pi}(1+0.5)=103.5\times1.5=\mathbf{155.3}$ V.
2. Full: $V_{dc}=\dfrac{2\times325.3}{\pi}\times0.5=\mathbf{103.6}$ V.
3. Check: the semi-converter's output is higher at the same $\alpha$ and it has a better supply power factor at large $\alpha$ because there is no negative-voltage interval, but it cannot invert ($V_{dc}\ge0$ for every $\alpha$) ✓.
:::

## 5. Three-phase converters

{{fig:pe_3ph|Three-phase half-wave and full converters. Faint curves are the phase voltages; red is v_o.}}

:::derive Three-phase half-wave converter
1. Phase voltage of a: $v_a=V_m\sin\omega t$ (phase peak $V_m$). Natural commutation from a to b at the crossing of $v_a$ and $v_b$ at $\omega t=150^\circ$.
2. With firing delay $\alpha$, SCR a conducts from $30^\circ+\alpha$ to $150^\circ+\alpha$, an interval of $120^\circ$; the pattern repeats every $120^\circ$.
3. $V_{dc}=\dfrac3{2\pi}\displaystyle\int_{30^\circ+\alpha}^{150^\circ+\alpha}V_m\sin\omega t\,d(\omega t)=\dfrac{3V_m}{2\pi}\left[\cos(30^\circ+\alpha)-\cos(150^\circ+\alpha)\right]$
4. Use $\cos A-\cos B=-2\sin\frac{A+B}2\sin\frac{A-B}2$: $=\dfrac{3V_m}{2\pi}\times2\sin(90^\circ+\alpha)\sin60^\circ=\dfrac{3V_m}{2\pi}\sqrt3\cos\alpha$.
5. $V_{dc}=\dfrac{3\sqrt3\,V_m}{2\pi}\cos\alpha=0.827\,V_m\cos\alpha$.
6. For an R load the current stays continuous only for $\alpha\le30^\circ$; for larger $\alpha$ the output touches zero. In that case $V_{dc}=\dfrac{3V_m}{2\pi}\left[1+\cos(30^\circ+\alpha)\right]$.
:::

:::derive Three-phase full converter (bridge, six SCRs)
1. The output is made of six segments of line voltage per cycle, each $60^\circ$ long. One segment is $v_{ab}=\sqrt3V_m\sin(\omega t+30^\circ)$; shift the origin so that the segment starting at $\alpha$ is written as $\sqrt3V_m\sin\omega t$ from $60^\circ+\alpha$ to $120^\circ+\alpha$ (centred on the peak at $90^\circ+\alpha$).
2. $V_{dc}=\dfrac6{2\pi}\displaystyle\int_{60^\circ+\alpha}^{120^\circ+\alpha}\sqrt3V_m\sin\omega t\,d(\omega t)=\dfrac{3\sqrt3V_m}{\pi}\left[\cos(60^\circ+\alpha)-\cos(120^\circ+\alpha)\right]$
3. $\cos(60^\circ+\alpha)-\cos(120^\circ+\alpha)=2\sin(90^\circ+\alpha)\sin30^\circ=\cos\alpha$.
4. $V_{dc}=\dfrac{3\sqrt3\,V_m}\pi\cos\alpha=\dfrac{3V_{ml}}\pi\cos\alpha=1.654\,V_m\cos\alpha$, where $V_{ml}=\sqrt3V_m$ is the **line** peak voltage ($V_{ml}=\sqrt2V_L$ for line rms $V_L$).
5. Continuous conduction for $\alpha\le60^\circ$ for an R load; with a large $L$ it is continuous for all $\alpha$ and $V_{dc}$ is negative for $\alpha>90^\circ$ (inverter).
:::

**Three-phase semi-converter.** The top three devices are SCRs, the bottom three diodes. The two groups add: $V_{dc}=\dfrac{3\sqrt3V_m}{2\pi}\cos\alpha$ from the SCR (top) group and $\dfrac{3\sqrt3V_m}{2\pi}$ from the diode group, so
$$V_{dc}=\frac{3\sqrt3V_m}{2\pi}(1+\cos\alpha)=\frac{3V_{ml}}{2\pi}(1+\cos\alpha)$$
Its output ripple frequency is $3f$ and it never inverts (one quadrant).

| Circuit | Pulses per cycle | Ripple frequency | $V_{dc}$ (large L) |
|---|---|---|---|
| 1-φ full converter | 2 | $2f$ | $\frac{2V_m}\pi\cos\alpha$ |
| 3-φ half-wave | 3 | $3f$ | $\frac{3\sqrt3V_m}{2\pi}\cos\alpha$ |
| 3-φ full converter | 6 | $6f$ | $\frac{3\sqrt3V_m}\pi\cos\alpha$ |
| 3-φ semi-converter | 3 | $3f$ | $\frac{3\sqrt3V_m}{2\pi}(1+\cos\alpha)$ |

:::answer

**Reference equations** (3-φ full converter, continuous current):

- $V_{dc}=\dfrac{3V_{ml}}{\pi}\cos\alpha$, with $V_{ml}=\sqrt2V_L$ the peak line-to-line voltage.
- **Why:** each thyristor conducts $120^\circ$ and the output is the line voltage, whose peak $V_{ml}$ gives a mean $\dfrac{3V_{ml}}{\pi}\cos\alpha$ over a $60^\circ$ pulse.

Data: $V_L=415$ V.

1. $V_{ml}=\sqrt2\times415=\mathbf{586.9}$ V.
2. $\alpha=0$: $V_{dc}=\dfrac{3\times586.9}{\pi}=\mathbf{560.4}$ V.
3. $\alpha=60^\circ$: $V_{dc}=560.4\times\cos60^\circ=\mathbf{280.2}$ V.
4. Check: $\dfrac{3\sqrt2}{\pi}=1.35$, so $V_{dc}(0)=1.35\times415=560.4$ V ✓.
:::

{{fig:pe_vo_alpha|Normalised average output against firing angle.}}

### Summary of average outputs (continuous current)

| Converter | $V_{dc}$ |
|---|---|
| 1-phase half wave, R load | $\dfrac{V_m}{2\pi}(1+\cos\alpha)$ |
| 1-phase full converter | $\dfrac{2V_m}{\pi}\cos\alpha$ |
| 1-phase semiconverter | $\dfrac{V_m}{\pi}(1+\cos\alpha)$ |
| 3-phase half wave | $\dfrac{3V_{ml}}{2\pi}\cos\alpha$ |
| 3-phase full converter | $\dfrac{3V_{ml}}{\pi}\cos\alpha$ |

### Inversion

A full converter returns power to the source for $90^\circ<\alpha<180^\circ$, if the DC side has a source of reversed polarity. A semi-converter or a converter with a freewheeling diode cannot invert, because the load voltage cannot go negative.

## 6. Effect of source inductance (overlap)

The supply has an inductance $L_s$ (transformer leakage plus line). The current in an SCR cannot fall from $I_o$ to zero instantly, so when the next SCR is fired both conduct for an **overlap angle** $\mu$.

{{fig:pe_overlap|Overlap in the single-phase bridge. During μ, all four SCRs conduct and the output is short-circuited through the two source inductances.}}

:::derive Overlap angle and voltage drop (single-phase bridge)
1. At $\omega t=\alpha$ the pair 3–4 is fired while 1–2 still carry $I_o$. All four conduct and the supply is shorted through $L_s$ in both lines, so the output is zero: $v_o=0$.
2. The shorted loop equation: $v_s=2L_s\dfrac{di_c}{dt}$, i.e. $V_m\sin\omega t=2\omega L_s\dfrac{di_c}{d(\omega t)}$, where $i_c$ is the current taken by the incoming pair.
3. Integrate from $\alpha$ with $i_c(\alpha)=0$: $i_c=\dfrac{V_m}{2\omega L_s}(\cos\alpha-\cos\omega t)$.
4. The commutation is complete when $i_c=I_o$ at $\omega t=\alpha+\mu$: $\cos\alpha-\cos(\alpha+\mu)=\dfrac{2\omega L_sI_o}{V_m}$.
5. The average voltage is reduced by the area lost during $\mu$: this equals the area of the sine wave over $\mu$ (in place of $v_o=0$, the supply voltage would have been there): $\Delta V=\dfrac1\pi\displaystyle\int_\alpha^{\alpha+\mu}V_m\sin\omega t\,d(\omega t)=\dfrac{V_m}\pi\left[\cos\alpha-\cos(\alpha+\mu)\right]$
6. Use step 4: $\Delta V=\dfrac{2\omega L_sI_o}\pi$. So $V_{dc}=\dfrac{2V_m}\pi\cos\alpha-\dfrac{2\omega L_s}\pi I_o$.
:::

:::result Concept: source inductance acts like a resistance

- $\dfrac{2\omega L_s}{\pi}=\dfrac{2X_s}\pi$ appears as an equivalent resistance in series with the converter, but it dissipates no power.
- The output falls with load current, which is why the regulation of a converter depends on the source reactance.
- For the 3-φ full converter: $V_{dc}=\dfrac{3V_{ml}}\pi\cos\alpha-\dfrac{3\omega L_s}\pi I_o$ and $\cos\alpha-\cos(\alpha+\mu)=\dfrac{2\omega L_sI_o}{\sqrt2V_L}$.
:::

:::answer

**Reference equations** (commutation overlap; source reactance $X_s=2\pi fL_s$, load current $I_o$ constant):

- 1-φ full converter: $\cos\alpha-\cos(\alpha+\mu)=\dfrac{2X_sI_o}{V_m}$ and $V_{dc}=\dfrac{2V_m}\pi\cos\alpha-\dfrac{2X_sI_o}{\pi}$.
- 3-φ full converter: $\cos\alpha-\cos(\alpha+\mu)=\dfrac{2X_sI_o}{V_{ml}}$ and $V_{dc}=\dfrac{3V_{ml}}{\pi}\cos\alpha-\dfrac{3X_sI_o}{\pi}$.
- **Why:** during overlap two devices conduct and the source reactance absorbs voltage
- The lost volt-seconds per period give the subtracted term (the **regulation** of the converter, a drop equivalent to a resistance $\dfrac{2X_s}\pi$ or $\dfrac{3X_s}\pi$).

**1-φ.** Data: $230$ V ($V_m=325.3$ V), $L_s=2$ mH, $I_o=20$ A, $\alpha=30^\circ$.

1. $X_s=2\pi\times50\times2\times10^{-3}=\mathbf{0.628}$ Ω.
2. $\cos\alpha-\cos(\alpha+\mu)=\dfrac{2\times0.628\times20}{325.3}=0.0772$.
3. $\cos(\alpha+\mu)=0.8660-0.0772=0.7888$, so $\alpha+\mu=37.9^\circ$ and $\mu=\mathbf{7.9^\circ}$.
4. $V_{dc}=\dfrac{2\times325.3\times0.866}{\pi}-\dfrac{2\times0.628\times20}\pi=179.3-8.0=\mathbf{171.3}$ V.

**3-φ.** Data: $415$ V ($V_{ml}=586.9$ V), $L_s=1$ mH, $I_o=30$ A, $\alpha=30^\circ$.

1. $X_s=2\pi\times50\times10^{-3}=0.314$ Ω.
2. $\cos\alpha-\cos(\alpha+\mu)=\dfrac{2\times0.314\times30}{586.9}=0.0321$, so $\cos(\alpha+\mu)=0.8339$, $\alpha+\mu=33.5^\circ$, $\mu=\mathbf{3.5^\circ}$.
3. $V_{dc}=\dfrac{3\times586.9}{\pi}\cos30^\circ-\dfrac{3\times0.314\times30}\pi=485.4-9.0=\mathbf{476.4}$ V.
4. Check: without overlap $V_{dc}=485.4$ V; the overlap lowers it by $9.0$ V (1.9 %) ✓.
:::

**Commutation failure in the inverter.** In inverter operation the voltage going forward after the overlap decides the SCR's turn-off time. The extinction angle (**margin angle**) $\gamma=\pi-\alpha-\mu$ must correspond to a time of at least $t_q$: $\gamma\ge\omega t_q$. If $\gamma$ is too small the outgoing SCR does not recover and takes over again: commutation failure.

### Charging a battery through a rectifier

{{fig:pe_dioderlc|A diode conducts only while the source exceeds the opposing voltage (here the battery EMF).}}

:::derive Average current, half wave through R
1. Device conducts only while $v>E$
2. Starts at $\theta_1=\sin^{-1}(E/V_m)$
3. Stops at $\pi-\theta_1$
4. Average $(v-E)/R$ over a full period
:::

:::result
$$I_{av}=\frac{2V_m\cos\theta_1-E(\pi-2\theta_1)}{2\pi R}$$
:::

With a **series inductor** instead of R (bridge rectifier), $L\,di/dt=v-E$ gives, from $\omega t=\theta_1$,
$$i=\frac{V_m(\cos\theta_1-\cos\omega t)-E(\omega t-\theta_1)}{\omega L}$$
The peak is at $\omega t=\pi-\theta_1$, and the pulse ends where $i$ returns to zero.

### Freewheeling diode: effects

Load voltage cannot go negative, so average output rises; load current is smoother and less likely to be discontinuous; source current flows for less time, so input pf improves and reactive demand falls. Inversion is then impossible.

## 7. Dual converter

{{fig:pe_quadrant|The four quadrants of a dual converter.}}

A single converter gives current in one direction only. A **dual converter** puts two converters back-to-back (one for each current direction) so that the load voltage and current can have either sign: four-quadrant operation (for example a reversing DC drive with regeneration).

:::derive Firing condition and circulating current
1. For the two average voltages to cancel at the load terminals, $V_{dc1}=-V_{dc2}$: $\dfrac{2V_m}\pi\cos\alpha_1=-\dfrac{2V_m}\pi\cos\alpha_2$, i.e. $\cos\alpha_2=-\cos\alpha_1$.
2. So $\alpha_1+\alpha_2=180^\circ$. Converter 1 rectifies when converter 2 inverts, and vice versa.
3. The **instantaneous** voltages are not equal, so a current circulates between the two converters. A reactor $L_r$ limits it, and the loop equation gives $i_r=\dfrac1{\omega L_r}\int v_r\,d(\omega t)$.
4. For single-phase converters, $i_r=\dfrac{2V_m}{\omega L_r}(\cos\alpha_1-\cos\omega t)$, with its maximum at $\alpha_1=0$: $i_{r(max)}=\dfrac{4V_m}{\omega L_r}$.
:::

- **With circulating current:** both converters conduct continuously, the load current reverses smoothly (the better dynamic response); needs reactors and over-rated SCRs.
- **Without circulating current:** only one converter is fired at a time (a logic circuit blanks the other); no reactors needed, but a dead time on reversal.

### Quadrants and dual-converter operating modes

| Quadrant | $V$, $I$ | DC machine |
|---|---|---|
| I | +, + | forward motoring |
| II | +, − | forward braking |
| III | −, − | reverse motoring |
| IV | −, + | reverse braking |

A full converter gives $\pm V$ with current one way (two quadrants); a semiconverter only one quadrant. A **dual converter** is two full converters back to back, giving all four, with $\alpha_1+\alpha_2=180^\circ$ so that their average voltages are equal.

| | Non-circulating current | Circulating current |
|---|---|---|
| operation | one converter at a time | both together |
| reactor between them | none | needed |
| changeover | dead time, slower | immediate and smooth |
| losses, rating | lower | higher |

## 8. Practice

**1.** A 1-φ bridge converter with large $L$ is fed from 230 V. What $\alpha$ gives $V_{dc}=100$ V?

:::answer
**Reference equation** (single-phase full converter, large $L$, so continuous current):
$$V_{dc}=\frac{2V_m}{\pi}\cos\alpha,\qquad V_m=\sqrt2V_{rms}$$
1. $V_m=230\sqrt2=325.3$ V.
2. $\cos\alpha=\dfrac{V_{dc}\,\pi}{2V_m}=\dfrac{100\pi}{650.6}=0.483$.
3. $\alpha=\cos^{-1}0.483=$ **61.1°**.
:::

**2.** Ripple frequency of a 3-φ full converter fed at 50 Hz?

:::answer
**Reference rule** (pulse number $p$ is the number of output pulses per supply cycle): the ripple frequency is $p\,f$.

1. A three-phase full converter has $p=6$.
2. $f_{ripple}=6\times50=$ **300 Hz**.
:::

**3.** The semi-converter and the full converter are both set to $\alpha=90^\circ$. Compare $V_{dc}$.

:::answer
**Reference equations** (continuous current, large $L$):
$$V_{dc,full}=\frac{2V_m}\pi\cos\alpha,\qquad V_{dc,semi}=\frac{V_m}\pi(1+\cos\alpha)$$
1. $\alpha=90^\circ$: $\cos\alpha=0$.
2. Full converter: $V_{dc}=$ **0**. The positive and negative areas of the output are equal.
3. Semi-converter: $\dfrac{V_m}\pi(1+0)=$ **$0.318V_m$**. The freewheeling diode prevents the negative part, so the semi-converter cannot go negative (it is a one-quadrant converter).
:::

**4.** 3-φ half-wave converter, phase voltage 230 V rms, $\alpha=30^\circ$, large $L$.

:::answer
**Reference equation** (three-phase half-wave converter, $V_m$ the peak **phase** voltage, large $L$):
$$V_{dc}=\frac{3\sqrt3}{2\pi}V_m\cos\alpha=0.827\,V_m\cos\alpha$$
1. $V_m=230\sqrt2=325.3$ V.
2. $\cos30^\circ=0.866$.
3. $V_{dc}=0.827\times325.3\times0.866=$ **233 V**.
:::

**5.** Why must the inverter-mode firing angle be limited below 180°?

:::answer
**Reasoning with the commutation.** In the inverting mode ($\alpha>90^\circ$) the thyristor that has to turn off must be reverse-biased by the following phase **before** the supply voltage swings back in its favour.

1. The incoming thyristor takes over the current over the overlap angle $\mu$ (finite source inductance).
2. After that the outgoing device needs a reverse-bias time $t_q$, i.e. an angle $\omega t_q$.
3. Both must fit before the crossing at $\pi$: $\alpha+\mu\le\pi-\omega t_q$, so $\alpha_{max}=180^\circ-\mu-\omega t_q$ (the **extinction angle** $\gamma=\pi-\alpha-\mu$ must exceed $\omega t_q$).
4. Otherwise **commutation failure**: the outgoing thyristor takes the current again and the output voltage changes sign (a short circuit through the converter).
:::

## Key points

- Full converter (large L): $V_{dc}=\frac{2V_m}\pi\cos\alpha$. Semi: $\frac{V_m}\pi(1+\cos\alpha)$. Half-wave: $\frac{V_m}{2\pi}(1+\cos\alpha)$ with R or a freewheeling diode.
- 3-φ: half-wave $\frac{3\sqrt3V_m}{2\pi}\cos\alpha$; full $\frac{3\sqrt3V_m}\pi\cos\alpha$; semi $\frac{3\sqrt3V_m}{2\pi}(1+\cos\alpha)$.
- Overlap: $\Delta V=\frac{2\omega L_sI_o}\pi$ (1-φ bridge), $\frac{3\omega L_sI_o}\pi$ (3-φ bridge); lost without dissipation.
- Inverter mode only in full converters (α > 90°) with a source in the load; limit α for margin angle $\gamma\ge\omega t_q$.
- Dual converter: $\alpha_1+\alpha_2=180^\circ$; circulating current limited by $L_r$.

- Overlap drop written with frequency: $4fL_sI$ (1-φ full converter) and $6fL_sI$ (3-φ bridge), the same as $2\omega L_sI/\pi$ and $3\omega L_sI/\pi$. Advance angle $\beta_a=\pi-\alpha$.

- 1-φ full converter pf $=0.9\cos\alpha$; 3-φ bridge pf $=0.955\cos\alpha$; semi-converter displacement factor $\cos(\alpha/2)$.
- Ripple frequency: 1-φ half wave $f$; 1-φ full or semi $2f$; 3-φ half wave $3f$; 3-φ bridge $6f$.
- Freewheeling diode: output rises, current smoother, input pf improves, no inversion.

## Past exam questions (worked)

<span class="tag">IES 2014</span> A 500 V battery feeds 5 kW into a 440 V, 50 Hz three-phase supply through a line-commutated converter; choke resistance 12.4 Ω. Find α, input pf, fundamental current and efficiency.

:::answer
**Reference equations** (line-commutated converter in **inversion**, delivering the battery power to the ac supply; $R=12.4$ Ω is the choke resistance):
$$P_{ac}=V_dI,\qquad V_d=V_{batt}-IR,\qquad V_d=1.35V_L\cos\alpha,\qquad\text{pf}\approx\frac3\pi\lvert\cos\alpha\rvert\ (=0.955\lvert\cos\alpha\rvert),\qquad I_1=\frac{\sqrt6}\pi I\ (=0.78I)$$
1. Power balance on the dc side: $(500-12.4I)\,I=5000\Rightarrow12.4I^2-500I+5000=0$.
2. $I=\dfrac{500-\sqrt{500^2-4\times12.4\times5000}}{2\times12.4}=\dfrac{500-\sqrt{2000}}{24.8}=\dfrac{500-44.7}{24.8}=$ **18.36 A** (the smaller root: the other is an unrealistic high-loss point).
3. $V_d=\dfrac{5000}{18.36}=272.4$ V.
4. $\cos\alpha=\dfrac{-272.4}{1.35\times440}=-0.4586$ (negative: inversion), so $\alpha=$ **117.3°**.
5. $\text{pf}=0.955\times0.4586=$ **0.44**.
6. $I_1=0.78\times18.36=$ **14.3 A** (fundamental line current).
7. Efficiency $=\dfrac{5000}{500\times18.36}=\dfrac{5000}{9180}=$ **54.5 %**. (The loss is the $I^2R=4.2$ kW in the choke.)
8. For inversion, $\alpha$ can not exceed $180^\circ-(\mu+\gamma_{min})$, to leave the commutation margin.
:::

<span class="tag">IES 2015</span> A single-phase full converter on 220 V, 50 Hz at α = 90° feeds a motor with back EMF 180 V through 50 mH. Neglect resistance. Find the peak current.

:::answer
**Reference equations** (single-phase full converter, load = motor back emf $E$ + inductance, $R$ neglected). The load voltage during conduction equals the supply voltage $v_s=V_m\sin\theta$ ($\theta=\omega t$):
$$L\frac{di}{dt}=v_s-E\ \Rightarrow\ i(\theta)=\frac{1}{\omega L}\int_\alpha^\theta\left(V_m\sin x-E\right)dx$$
The current is largest where $\dfrac{di}{d\theta}=0$, i.e. where $v_s=E$.

1. $V_m=220\sqrt2=311$ V. $\omega L=2\pi\times50\times0.05=15.71$ Ω. $\alpha=90^\circ=1.5708$ rad.
2. $v_s=E$ at $\sin\theta=\dfrac{180}{311}=0.5788$, so $\theta=180^\circ-35.4^\circ=144.6^\circ=2.524$ rad (the second solution; the first, $35.4^\circ$, is before the firing angle).
3. $i(\theta)=\dfrac{1}{15.71}\left[-311\cos\theta-180(\theta-\alpha)\right]_{\theta=144.6^\circ}$.
4. $-311\cos144.6^\circ=-311\times(-0.8153)=253.6$. $180\times(2.524-1.5708)=180\times0.9532=171.6$.
5. $i_{max}=\dfrac{253.6-171.6}{15.71}=$ **5.2 A**.
:::

## More worked numericals

**1.** 230 V, 50 Hz full converter, $\alpha=60^\circ$, constant current 10 A. Find $V_{dc}$, power and pf.

:::answer
**Reference equations** (single-phase full converter, highly inductive load so the current is constant at $I_d$):
$$V_{dc}=\frac{2V_m}{\pi}\cos\alpha,\qquad P=V_{dc}I_d,\qquad\text{pf}=\frac{P}{V_{rms}I_{s,rms}}=\frac{2\sqrt2}{\pi}\cos\alpha$$

- **Why.** The output voltage is $V_m\sin\theta$ over $[\alpha,\pi+\alpha]$, so its average is $\dfrac1\pi\int_\alpha^{\pi+\alpha}V_m\sin\theta\,d\theta=\dfrac{2V_m}{\pi}\cos\alpha$.
- The source current is a square wave of amplitude $I_d$ (rms $=I_d$), whose fundamental rms is $\dfrac{2\sqrt2}\pi I_d$ and lags the voltage by $\alpha$.

1. $V_m=230\sqrt2=325.3$ V.
2. $V_{dc}=\dfrac{2\times325.3\times\cos60^\circ}{\pi}=\dfrac{2\times325.3\times0.5}{\pi}=$ **103.5 V**.
3. $P=103.5\times10=$ **1035 W**.
4. Apparent power $S=V_{rms}I_{rms}=230\times10=2300$ VA, so pf $=\dfrac{1035}{2300}=$ **0.45 lagging** ($=0.9\times\cos60^\circ$ ✓).
:::

**3.** Three-phase full converter on 400 V line, $\alpha=30^\circ$. Find $V_{dc}$.

:::answer
**Reference equation** (three-phase full converter, continuous current):
$$V_{dc}=\frac{3\sqrt2}{\pi}V_L\cos\alpha=1.35\,V_L\cos\alpha$$
(where $V_L$ is the rms line-to-line voltage; the average of the line voltage $\sqrt2V_L\sin\theta$ over a $60^\circ$ pulse.)

1. $\dfrac{3\sqrt2}\pi=1.3505$.
2. $V_{dc}=1.3505\times400\times\cos30^\circ=1.3505\times400\times0.8660=$ **467.8 V**.
:::

## Interview questions

**Why does a semiconverter give better power factor than a full converter?**

:::answer
**Reasoning with the waveforms.**

1. **Full converter:** the load current is constant and the source current is a square wave in phase with the thyristor conduction. Its fundamental lags the voltage by the full $\alpha$. $\text{pf}=\dfrac{2\sqrt2}\pi\cos\alpha$.
2. **Semiconverter:** the freewheeling diode takes the current when the voltage would be negative, so the source current flows only for $\pi-\alpha$ in each half cycle and is zero for the rest. The pulse is centred at $\dfrac{\pi+\alpha}2$, so the fundamental lags by only $\alpha/2$. The displacement factor is $\cos\dfrac\alpha2$, and the power factor is $\dfrac{2\sqrt2}{\pi}\cdot\dfrac{1+\cos\alpha}{2}\cdot\dfrac{1}{\sqrt{(\pi-\alpha)/\pi}}$ (the last factor from the rms of the narrower current pulse).
3. Because $\cos(\alpha/2)>\cos\alpha$, the semiconverter's pf is better at the same output voltage, but it works in one quadrant only (no inversion).
:::
