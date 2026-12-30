# Line design, corona, insulators, cables and distribution

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $g$, $g_0$ | potential gradient; air breakdown gradient (about 30 kV/cm peak, 21.2 kV/cm RMS) |
| $m_0,m_v$ | conductor surface factors |
| $\delta$ | air density factor |
| $T$, $w$, $L$, $S$ | tension at the lowest point (horizontal, the same everywhere in the span), weight per metre, span, sag |
| $r$, $R$ | conductor radius and sheath inner radius of a cable |

## The idea first

This chapter is about the insulation and mechanics that keep a conductor where it is: air breaks down where the field is crowded, insulator strings share voltage unequally, wires hang in a curve, and cable dielectrics are stressed hardest next to the core.

## Corona

When the electric field at the conductor surface exceeds the breakdown strength of air (about 30 kV/cm peak, **21.1 kV/cm rms** at 25 °C and 76 cm Hg), the air near the surface ionises. You see a violet glow, hear hissing, and smell ozone.

:::derive Disruptive voltage
1. Two conductors, $D\gg r$
2. Surface gradient: $g=\dfrac{V_{ph}}{r\ln(D/r)}$
3. Breakdown occurs when $g=g_0$
4. Correct $g_0$ for air density and surface roughness
5. Solve for $V_{ph}$: critical voltage
:::

:::result Peek's relations (r and D in cm, kV rms to neutral)
$$V_d=m_0\,g_0\,\delta\,r\ln\frac Dr,\qquad\delta=\frac{3.92\,b}{273+t}$$
$$V_v=m_v\,g_0\,\delta\,r\left(1+\frac{0.3}{\sqrt{\delta r}}\right)\ln\frac Dr$$
$$P_c=\frac{241\times10^{-5}}{\delta}(f+25)\sqrt{\frac rD}\,(V_{ph}-V_d)^2\ \text{kW/km/phase}$$
:::

$b$ is pressure in cm Hg, $t$ in °C; $m_0=1$ for smooth polished wire and about 0.8–0.87 for stranded.

| Symbol | Meaning | Unit |
|---|---|---|
| $g_0$ | gradient at which air breaks down at 76 cm Hg and 25 °C | kV/cm: 30 peak, 21.2 RMS |
| $V_d$ | disruptive critical voltage: air at the surface starts to ionise, no glow yet | kV RMS, phase to neutral |
| $V_v$ | visual critical voltage: the glow can be seen | kV RMS, phase to neutral |
| $r$, $D$ | conductor radius, spacing between conductors | cm |
| $\delta$ | air density factor, equal to 1 at 76 cm Hg and 25 °C | none |
| $m_0$, $m_v$ | surface factors; $m_v$ is 1 polished, 0.72 local and 0.82 general corona on rough wire | none |
| $P_c$ | fair-weather corona loss ($f$ in Hz) | kW/km/phase |

:::why Why is V_v higher than V_d?

- Ionisation needs some distance to build up.
- It is not enough for the air just touching the conductor to reach $g_0$: the gradient must reach $g_0$ a little way out, at about $0.3\sqrt{r/\delta}$ cm from the surface.
- So the surface gradient, and the voltage, must be higher by the factor $1+0.3/\sqrt{\delta r}$.

:::answer

**Reference equations:**

- $V_d=21.1\,m_0\,\delta\,r\ln\dfrac Dr$ kV (rms, phase to neutral) and $V_v=21.1\,m_v\,\delta\,r\left(1+\dfrac{0.3}{\sqrt{\delta r}}\right)\ln\dfrac Dr$ kV
- Symbols as in the table above ($r$, $D$ in cm).
- The constant $21.1$ kV/cm is the rms breakdown gradient of air ($30$ kV/cm peak, divided by $\sqrt2$).

Data: $r=1$ cm, $D=400$ cm, $\delta=1$, $m_0=0.85$, $m_v=0.72$.

1. $\ln\dfrac Dr=\ln400=5.991$.
2. $V_d=21.1\times0.85\times1\times1\times5.991=\mathbf{107.5}$ kV $\approx108$ kV per phase.
3. $1+\dfrac{0.3}{\sqrt{1\times1}}=1.3$.
4. $V_v=21.1\times0.72\times1\times1\times1.3\times5.991=\mathbf{118.3}$ kV per phase.
5. Check: $V_v>V_d$ ✓. The corona loss formula uses $V_d$, not $V_v$.
:::
:::

| To reduce corona | Why it works |
|---|---|
| Larger or hollow conductor, ACSR | lower surface gradient |
| Bundled conductors | larger effective radius |
| Larger spacing | lower gradient (weak effect) |

**Good side:** corona damps surge waves and increases effective radius during surges. It is worse in rain, fog, and at high altitude. Peterson's formula is used when $V_{ph}/V_d<1.8$.

## Overhead insulators

Types: pin (up to 33 kV), suspension (higher voltages, discs added as needed), strain (dead ends), shackle (low voltage).

Discs would share voltage equally if there were no capacitance to the tower. The charging current of $KC$ must also pass through the lower discs, so the disc next to the **line** takes the most voltage.

:::why Why the disc next to the line takes the most voltage

- Each metal link between discs forms a small capacitor $KC$ with the earthed tower.
- Charging current leaks to earth through it.
- The current enters the string at the line end.
- At every node some of it leaks to earth, so less and less is left to continue down the string.
- The disc next to the line carries the full current and the disc next to the tower carries the least.
- A capacitor with more current through it has more voltage across it, so $V_1<V_2<\dots<V_n$.

If there were no capacitance to earth ($K=0$), the same current would flow in every disc and all would share the voltage equally.
:::

{{fig:strcircuit|Disc 1 is at the tower end; disc 4 is at the line end. Each node leaks current i to earth through KC.}}

{{fig:strbars|Voltage across each disc as a share of the total. The line-end disc is most stressed.}}

:::derive Voltage across each disc
1. Each disc has capacitance $C$. Each link has capacitance $KC$ to earth, where $K$ is a pure number (typically 0.1 to 0.2).
2. Number discs $1,2,\dots,n$ from the **tower** end. Disc $k$ has voltage $V_k$.
3. Node $k$ is the link below disc $k$. Its voltage above earth is $S_k=V_1+V_2+\dots+V_k$.
4. The capacitor $KC$ at node $k$ has $S_k$ across it, so it takes the leakage current $i_k=\omega KC\,S_k$.
5. Current in disc $k$ is $I_k=\omega C\,V_k$.
6. Current flows from the line towards the tower. At node $k$, the current $I_{k+1}$ arriving through disc $k+1$ splits into the leak $i_k$ to earth and the current $I_k$ that continues through disc $k$. KCL: $I_{k+1}=I_k+i_k$.
7. Substitute: $\omega C\,V_{k+1}=\omega C\,V_k+\omega KC\,(V_1+\dots+V_k)$.
8. Cancel $\omega C$: $V_{k+1}=V_k+K\,(V_1+\dots+V_k)$.
9. All the currents are capacitive and in phase, so the voltages add arithmetically: $V=V_1+V_2+\dots+V_n$.
:::

:::derive Applying it to a 3-disc string
1. Take $V_1$ as the reference unit.
2. $k=1$: $V_2=V_1+K\,V_1=(1+K)V_1$
3. $k=2$: $V_3=V_2+K(V_1+V_2)$
4. Put in $V_2$: $V_3=(1+K)V_1+K\,(2+K)V_1$
5. Expand: $V_3=(1+3K+K^2)V_1$
6. Total: $V=V_1+(1+K)V_1+(1+3K+K^2)V_1=(3+4K+K^2)\,V_1$
7. So $V_1=\dfrac{V}{3+4K+K^2}$, and $V_2$ and $V_3$ follow from steps 2 and 5.
:::

:::result String efficiency
$$\eta=\frac{V_{total}}{n\times V_{\text{disc nearest line}}}\times100\%$$
For 3 discs: $\eta=\dfrac{3+4K+K^2}{3\,(1+3K+K^2)}$. For 2 discs: $\eta=\dfrac{2+K}{2\,(1+K)}$.
:::

:::why What string efficiency means

- The worst disc takes $V_n$.
- If the voltage were shared equally, every disc would take $V/n$, and the string would be rated by its weakest disc.
- The disc rating is set by $V_n$ but the string total is only $V$, so the string uses only $V/(nV_n)$ of what $n$ discs could withstand.
- A higher efficiency means fewer wasted discs.
- $\eta=100\%$ only when $K=0$.
:::

:::answer

**Reference equations** (3-disc string; $K=\dfrac{C_{shunt}}{C_{disc}}$, shunt capacitance from each junction to the tower):

- KCL at each junction.
- Junction 1: current in disc 2 = current in disc 1 + shunt current, so $V_2=V_1+KV_1=V_1(1+K)$.
- Junction 2: $V_3=V_2+K(V_1+V_2)=V_1(1+3K+K^2)$.
- String efficiency $\eta=\dfrac{V_{string}}{n\times V_{max}}$, where $V_{max}$ is the voltage on the disc nearest the line.

Data: $n=3$ discs, $K=0.2$, $V=33$ kV.

1. $V_2=1.2V_1$ and $V_3=(1+0.6+0.04)V_1=1.64V_1$.
2. **Voltage on the disc nearest the tower.**
   - Add the three disc voltages: $V=V_1+V_2+V_3=V_1+1.2V_1+1.64V_1=3.84V_1$.
   - Solve: $V_1=\dfrac{V}{3.84}=\dfrac{33}{3.84}=\mathbf{8.59}$ kV.
3. $V_2=1.2\times8.59=\mathbf{10.31}$ kV.
4. $V_3=1.64\times8.59=\mathbf{14.09}$ kV.
5. Check: $8.59+10.31+14.09=32.99\approx33$ kV ✓.
6. $\eta=\dfrac{33}{3\times14.09}=\mathbf{78.0\%}$.
:::

It falls as the number of discs rises. Improve it by: longer cross-arms (smaller $K$), capacitance grading (larger $C$ near the line), or a guard ring (supplies the tower-leakage current from the line; ideal cancellation would give 100% string efficiency).

### Guard ring: static cancellation

A **guard ring** is a metal ring round the line end of the string, connected to the line conductor. It forms a capacitor $C_p$ between the ring and each metal link $p$. That capacitor feeds current straight from the line into the link, in place of the current the link would otherwise draw from the discs nearer the line.

:::why Why a ring evens out the voltages

- Unequal voltages come from the leak to earth at each link.
- The discs nearer the line carry the leak current of the links beyond them.
- If the ring supplies exactly that leak current to each link, no extra current has to flow through the discs.
- Then every disc carries the same current $I$, so every disc has the same voltage $V/n$.
:::

{{fig:guardring|Four discs, three links. The ring feeds each link the same current that leaks to earth through KC.}}

:::derive Ring capacitance for equal sharing
1. String of $n$ discs, each $C$. Total voltage to earth $V$ (line at $V$, tower at 0).
2. Links numbered $p=1,2,\dots,n-1$ from the tower. Each link has $KC$ to earth.
3. Aim: each disc takes $V/n$.
4. So the potential of link $p$ above earth is $\dfrac{pV}{n}$, since $p$ discs lie between it and the tower.
5. Leak to earth at link $p$: $i_e=\omega KC\cdot\dfrac{pV}{n}$
6. The ring capacitor $C_p$ joins link $p$ to the line. Voltage across it: $V-\dfrac{pV}{n}=\dfrac{(n-p)V}{n}$
7. Current the ring feeds into link $p$: $i_r=\omega C_p\cdot\dfrac{(n-p)V}{n}$
8. KCL at link $p$: (current arriving from disc $p+1$) + $i_r$ = (current leaving through disc $p$) + $i_e$
9. Equal sharing means the same current in disc $p+1$ and disc $p$. These cancel, leaving $i_r=i_e$.
10. $\omega C_p\dfrac{(n-p)V}{n}=\omega KC\dfrac{pV}{n}$
11. Cancel $\omega V/n$: $C_p(n-p)=pKC$
12. $\boxed{C_p=\dfrac{pKC}{n-p}}$
:::

| String | Ring capacitances needed |
|---|---|
| $n=3$ | $C_1=\tfrac12KC$, $C_2=2KC$ |
| $n=4$ | $C_1=\tfrac13KC$, $C_2=KC$, $C_3=3KC$ |

**Check, $n=3$, $K=0.2$:** $C_1=0.1C$, $C_2=0.4C$. With the line at 1 per unit, the links sit at $u_1=\tfrac13$ and $u_2=\tfrac23$.

- Link 1: in from disc 2 is $C\cdot\tfrac13$, plus ring $0.1C\cdot\tfrac23=0.0667C$. Out through disc 1 is $C\cdot\tfrac13$, plus earth $0.2C\cdot\tfrac13=0.0667C$. Balanced.
- Link 2: in $C\cdot\tfrac13+0.4C\cdot\tfrac13=0.4667C$. Out $C\cdot\tfrac13+0.2C\cdot\tfrac23=0.4667C$. Balanced.

So all three discs take exactly one third and $\eta=100\%$. Without the ring, the same string gives 78.0% (worked above).

:::trap Why a ring cannot do this perfectly
- $C_p$ grows as $p$ approaches $n$ (the factor $n-p$ in the denominator gets small). The link next to the line needs the largest ring capacitance, because it has the most leak but the least voltage across its ring capacitor.
- A real ring can only supply that large capacitance to the bottom one or two links, so it improves the line-end disc most and gives about 90 to 95%, not 100%.
- The result ignores the ring's own capacitance to earth and to the other links. It is the **static** (ideal) cancellation condition.
:::

## Guard ring and string with extra capacitances

When a problem gives capacitances to **both** earth and line, do not use memorised formulas. Call the metal-link potentials $u_1,u_2$ (tower $=0$, line $=1$) and write KCL at each link: the currents into the self, earth and line capacitances must balance.

$$C(u_1-0)+C_eu_1+C_{l1}(u_1-1)=C(u_2-u_1)$$

The disc voltages are $u_1$, $u_2-u_1$, $1-u_2$, and $\eta=1/(3\times\text{largest})$.

## Sag and tension

{{fig:sagxy|Level supports. Origin O at the lowest point; x is measured along the span and y upward, to a point P on the conductor.}}

:::derive Parabolic sag (level supports)
1. Put the origin O at the lowest point. $x$ is horizontal, $y$ is the height above O. Take any point P $(x,y)$ on the conductor.
2. Take the piece of conductor from O to P as a free body. Three forces act on it.
3. At O the tangent is horizontal, so the pull of the rest of the conductor is a horizontal force $T$.
4. The weight of the piece is $w\times(\text{its length})$. The sag is small, so the length is almost $x$. Weight $=wx$, acting at the middle, a distance $x/2$ from P horizontally.
5. At P the pull $T_P$ is along the tangent, at angle $\theta$ to the horizontal.
6. Horizontal balance: $T_P\cos\theta=T$
7. Vertical balance: $T_P\sin\theta=wx$
8. Divide: $\tan\theta=\dfrac{wx}{T}$. This is the slope $dy/dx$ at P.
9. Take moments about P. $T_P$ passes through P, so it gives none. $T$ acts at O, a vertical distance $y$ below P, so its moment is $Ty$. The weight $wx$ is $x/2$ from P horizontally, so its moment is $wx\cdot\dfrac x2$.
10. Equate: $Ty=\dfrac{wx^2}{2}$, so $\boxed{y=\dfrac{wx^2}{2T}}$
11. Check with step 8: integrating $\dfrac{dy}{dx}=\dfrac{wx}{T}$ gives the same $y=\dfrac{wx^2}{2T}$.
12. At the support, $x=\dfrac L2$ and $y=S$: $\boxed{S=\dfrac{wL^2}{8T}}$
:::

:::why Why the weight wx acts at x/2, not at x
The weight is spread along the piece from O to P. It is not hanging from one point.

- A weight spread evenly along a length acts at the **midpoint** of that length, like a ruler balancing at its middle. The midpoint is $x/2$ from P.
- If the whole weight hung at P, it would have no lever arm about P, and the moment equation would give zero.

- **Check by adding small pieces.** A piece $dx'$ at distance $x'$ from O weighs $w\,dx'$.
- Its lever arm about P is $(x-x')$.

1. Total moment about P: $\displaystyle\int_0^x w\,(x-x')\,dx'$
2. $=w\left[xx'-\dfrac{x'^2}{2}\right]_0^x$
3. $=w\left(x^2-\dfrac{x^2}{2}\right)=\dfrac{wx^2}{2}$
4. And $wx\cdot\dfrac x2=\dfrac{wx^2}{2}$, the same.
:::

:::derive Tension at the support
1. At the support $x=L/2$, so the vertical pull is $wL/2$ and the horizontal pull is $T$.
2. $T_s=\sqrt{T^2+\left(\dfrac{wL}{2}\right)^2}$
3. Expand for small $wL/2T$: $T_s\approx T+\dfrac{w^2L^2}{8T}$
4. But $S=\dfrac{wL^2}{8T}$, so $T_s\approx T+wS$
:::

The tension is largest at the supports and smallest (horizontal) at the lowest point. Since $wS$ is small beside $T$, most books use one symbol $T$ for both.

The parabola is accurate while the sag is under about 5% of the span. For longer spans use the catenary.

The exact curve is the catenary $y=\dfrac Tw\left[\cosh\dfrac{wx}{T}-1\right]$.

Working tension $T=\dfrac{\text{ultimate (breaking) strength}}{\text{factor of safety}}$, factor about 2 or more. Span $L$, weight $w$ per metre.

| Supports | Lowest point | Sag |
|---|---|---|
| Level | mid-span | $S=wL^2/8T$ |
| Unequal, height difference $h$ | $x_1=\dfrac L2-\dfrac{Th}{wL}$ from lower, $x_2=\dfrac L2+\dfrac{Th}{wL}$ from higher | $S_1=\dfrac{wx_1^2}{2T}$, $S_2=\dfrac{wx_2^2}{2T}$ |

### Supports at different heights

{{fig:sagunequal|Support B is h higher than A. The lowest point O is nearer the lower support A. S₁ and S₂ are measured down from each support to O.}}

Both supports lie on the same parabola, with its lowest point O somewhere between them. Treat each half as a level-span half: measure $x$ from O and use $y=wx^2/2T$ for each support.

:::derive Where the lowest point is
1. $x_1$ and $x_2$ are the horizontal distances from O to the lower support A and the higher support B.
2. They fill the span: $x_1+x_2=L$
3. Sag below A: $S_1=\dfrac{wx_1^2}{2T}$. Sag below B: $S_2=\dfrac{wx_2^2}{2T}$.
4. B is higher by $h$, and both are measured down to the same point O, so $S_2-S_1=h$.
5. Substitute: $\dfrac{w}{2T}\left(x_2^2-x_1^2\right)=h$
6. Factorise: $(x_2-x_1)(x_2+x_1)=\dfrac{2Th}{w}$
7. Put $x_1+x_2=L$: $x_2-x_1=\dfrac{2Th}{wL}$
8. Add and subtract with step 2:
   $x_2=\dfrac L2+\dfrac{Th}{wL}$, and $x_1=\dfrac L2-\dfrac{Th}{wL}$
:::

:::why Why the lowest point shifts towards the lower support

- The sag grows as the square of the distance from O ($S\propto x^2$).
- The higher support is farther above O, so it must be farther from O sideways.
- The lower support is closer to O. For level supports $h=0$, and both distances equal $L/2$.
:::

:::answer

**Reference equations** (supports at different levels, difference $h$):

- The lowest point is at distances $x_{1,2}=\dfrac L2\mp\dfrac{Th}{wL}$ from the lower and higher supports, and the sag below each support is $S=\dfrac{wx^2}{2T}$
- $T$ horizontal tension (N), $w$ weight per metre (N/m), $L$ span (m).
- **Why:** for a parabola $y=\dfrac{wx^2}{2T}$ measured from the lowest point, each support sits at $y=S_1$, $S_2$ with $S_2-S_1=h$ and $x_1+x_2=L$
- Eliminating gives $x_2-x_1=\dfrac{2Th}{wL}$.

Data: $L=250$ m, $h=6$ m, $w=15$ N/m, $T=20\,000$ N.

1. Level-span sag would be $\dfrac{wL^2}{8T}=\dfrac{15\times250^2}{8\times20000}=5.86$ m.
2. $\dfrac{Th}{wL}=\dfrac{20000\times6}{15\times250}=32$ m.
3. $x_1=125-32=\mathbf{93}$ m and $x_2=125+32=\mathbf{157}$ m.
4. $S_1=\dfrac{15\times93^2}{2\times20000}=\mathbf{3.24}$ m.
5. $S_2=\dfrac{15\times157^2}{2\times20000}=\mathbf{9.24}$ m.
6. Check: $S_2-S_1=6.00$ m $=h$ ✓.
:::

For ground clearance, the lowest point of the conductor is at (height of lower support) $-\,S_1$.

### When the lowest point falls outside the span

{{fig:sagoutside|When h is large, the parabola's lowest point lies beyond A. The conductor rises all the way from A to B.}}

:::derive Condition
1. The lowest point is outside the span when $x_1<0$.
2. $x_1=\dfrac L2-\dfrac{Th}{wL}<0$
3. So $\dfrac{Th}{wL}>\dfrac L2$, which gives $h>\dfrac{wL^2}{2T}=4\times\dfrac{wL^2}{8T}$
4. That is, $h$ is more than **four times the level-span sag**.
:::

In this case the conductor rises all the way from A to B, so A is the lowest actual point. The formulas still work with $x_1$ negative: $S_1=wx_1^2/2T$ is the (virtual) drop from A to the lowest point of the continued parabola, and $x_2=L+|x_1|$. The conductor at A is not horizontal, so the pull on the lower support has an **upward** component and the conductor tries to lift the insulator string.

**Length of conductor in a span** (level supports):

$$l=L+\frac{w^2L^3}{24T^2}=L+\frac{8S^2}{3L}$$

:::answer
**Reference equation:** conductor length in a span (parabolic approximation) $\ell=L+\dfrac{8S^2}{3L}$, where $L$ is the span (m) and $S$ the sag (m).

Data: $L=300$ m, $S=6$ m.

1. $\dfrac{8S^2}{3L}=\dfrac{8\times36}{3\times300}=\dfrac{288}{900}=0.32$ m.
2. $\ell=300.32$ m: the conductor is only $0.32$ m longer than the span.
3. Why this matters: a small change of length $\Delta\ell$ changes the sag by $\Delta S=\dfrac{3L}{16S}\Delta\ell$ (differentiating step 1's formula: $\Delta\ell=\dfrac{16S}{3L}\Delta S$). A thermal expansion of $0.01$ m gives $\Delta S=\dfrac{900}{96}\times0.01=0.09$ m, nine times the length change.
:::

### Ice and wind

Conductor diameter $d$, ice thickness $t$, ice weight density $\rho_i$, wind pressure $p$.

1. Ice per metre: $w_i=\rho_i\,\pi t(d+t)$
2. Wind per metre: $w_w=p\,(d+2t)$
3. Resultant: $w_t=\sqrt{(w+w_i)^2+w_w^2}$
4. Angle from vertical: $\tan\theta=w_w/(w+w_i)$
5. Slant sag: $S=w_tL^2/8T$
6. Vertical sag: $S_v=S\cos\theta$

:::trap Exam trigger: temperature
- **Summer:** conductor expands, tension falls, **sag is maximum**.
- **Winter** (with ice and wind): conductor contracts, **tension is maximum**.
- A **stringing chart** gives sag and tension against temperature for erection.
:::

## Economic voltage and span <span class="tag">PSC / KSEB</span>

For the same power, length and efficiency, raising $V$ gives: current $\propto1/V$, conductor volume $\propto1/(V^2\cos^2\phi)$, percentage voltage drop $\propto1/V^2$. But insulators, towers, transformers and switchgear cost more. The **economic voltage** gives the least total cost.

:::result Still's empirical formula
$$V_{LL}=5.5\sqrt{\frac{L}{1.6}+\frac{P}{150}}\ \text{kV}$$
$L$ in km, $P$ = total three-phase power in kW. (A book using power per phase writes $3P/150$.)
:::

**Economic span:** the span giving least cost per km. A longer span needs fewer towers and insulators but taller, stronger towers to keep ground clearance.

The economic **conductor size** is given by Kelvin's law, further down this page.

## Conductor volume: DC against AC <span class="tag">PSC / KSEB</span>

**The question:** to deliver the same power $P$ over the same length $L$, with the same line loss $W$, how much conductor metal does each system need? Less metal means a cheaper line.

**The rule that keeps the comparison fair:** the insulation of every system is built for the same peak voltage $V_m$. The table gives the volume of metal for each system, divided by the volume for the first system. That first system is **DC, 2 wires, one wire earthed**, so it equals 1.

{{fig:volsys|The six systems. In the first table, V_m is the peak voltage of a live wire to earth.}}

| System | Wires | Same max voltage **to earth** | Same max voltage **between wires** |
|---|---|---|---|
| DC, one wire earthed | 2 | 1 | 1 |
| DC, mid-point earthed | 2 | 0.25 | 1 |
| 1-φ AC, one wire earthed | 2 | $2/\cos^2\phi$ | $2/\cos^2\phi$ |
| 1-φ AC, mid-point earthed | 2 | $0.5/\cos^2\phi$ | $2/\cos^2\phi$ |
| 3-φ AC, 3-wire | 3 | $0.5/\cos^2\phi$ | $1.5/\cos^2\phi$ |
| 3-φ AC, 4-wire (neutral half area) | 4 | $0.583/\cos^2\phi$ | $1.75/\cos^2\phi$ |

:::why Where cos²φ and the 2 come from
- DC power is $P=V\,I$ with $V=V_m$. AC power is $P=V_{rms}\,I\cos\phi$ with $V_{rms}=V_m/\sqrt2$.
- So the same power needs an AC current larger by $\sqrt2/\cos\phi$ than DC at the same peak voltage.
- Loss is $I^2R$, so for the same loss the AC area must be larger by $2/\cos^2\phi$. That is the factor $2/\cos^2\phi$ in the 1-φ row.
- DC has no $\cos\phi$ because its power factor is always 1.
:::

**One method for every row** (use these four steps each time):

1. From the system, find the voltage that drives each load path, then the current $I$ from $P$.
2. Write the loss in terms of $I$, wire area $a$, $\rho$ and $L$, and set it equal to $W$. Solve for $a$.
3. Volume = (number of current-carrying wires) $\times\,a\,\times L$.
4. Divide by the reference volume.

:::derive Step 0: the reference (DC, 2 wires, one earthed)
1. Live wire at $+V_m$, return wire at earth. The load sees $V_m$.
2. $I_0=P/V_m$
3. Loss in two wires: $W=2I_0^2\rho L/a_0$
4. $a_0=\dfrac{2I_0^2\rho L}{W}=\dfrac{2P^2\rho L}{V_m^2W}$
5. Volume $=2a_0L$. Call this $1$.
:::

:::derive DC, mid-point earthed (same voltage to earth)
1. Wires at $+V_m$ and $-V_m$. The load sees $2V_m$.
2. $I=P/2V_m=I_0/2$
3. Loss: $W=2I^2\rho L/a$, so $a=a_0/4$ (the current is half, loss goes as $I^2$)
4. Both systems have two wires, so the volume ratio $=a/a_0=\boxed{0.25}$
5. Same voltage **between wires**: the load sees $V_m$, so nothing changes and the ratio is $1$.
:::

:::derive 1-φ AC, one wire earthed (same voltage to earth)
1. Live wire has peak $V_m$, so the load sees $V_m/\sqrt2$ rms.
2. $I=\dfrac{P}{(V_m/\sqrt2)\cos\phi}=\dfrac{\sqrt2P}{V_m\cos\phi}=\dfrac{\sqrt2}{\cos\phi}I_0$
3. Loss $W=2I^2\rho L/a$, so $a=\dfrac{2}{\cos^2\phi}a_0$ (current squared gives the 2)
4. Two wires in both, so ratio $=\boxed{2/\cos^2\phi}$
5. Same voltage between wires gives the same load voltage, so the ratio is the same.
:::

:::derive 1-φ AC, mid-point earthed (same voltage to earth)
1. Wires at $\pm V_m$ peak to earth, so peak between wires is $2V_m$ and the load sees $2V_m/\sqrt2=\sqrt2V_m$ rms.
2. $I=\dfrac{P}{\sqrt2V_m\cos\phi}=\dfrac{I_0}{\sqrt2\cos\phi}$
3. $a=\dfrac{a_0}{2\cos^2\phi}$
4. Two wires, so ratio $=\boxed{0.5/\cos^2\phi}$
5. Same voltage between wires: the load sees $V_m/\sqrt2$, as in the previous row, so the ratio is $2/\cos^2\phi$.
:::

:::derive 3-φ AC, 3-wire (same voltage to earth)
1. Each phase wire has peak $V_m$ to earth (earthed star point), so phase voltage is $V_m/\sqrt2$ rms.
2. $P=3V_{ph}I\cos\phi$, so $I=\dfrac{P}{3(V_m/\sqrt2)\cos\phi}=\dfrac{\sqrt2P}{3V_m\cos\phi}$
3. Loss in three wires: $W=3I^2\rho L/a$, so $a=\dfrac{a_0}{3\cos^2\phi}$
4. Volume $=3aL$, reference volume $=2a_0L$
5. Ratio $=\dfrac{3a}{2a_0}=\boxed{\dfrac{0.5}{\cos^2\phi}}$
:::

:::derive 3-φ AC, 3-wire (same voltage between wires)
1. Line-to-line peak is $V_m$, so line voltage is $V_m/\sqrt2$ rms.
2. $P=\sqrt3V_LI\cos\phi$, so $I=\dfrac{\sqrt2P}{\sqrt3V_m\cos\phi}$
3. Loss $=3I^2\rho L/a_3=\dfrac{2P^2\rho L}{a_3V_m^2\cos^2\phi}$
4. Equate to $W$: $a_3=\dfrac{a_0}{\cos^2\phi}$
5. Ratio $=\dfrac{3a_3}{2a_0}=\boxed{\dfrac{1.5}{\cos^2\phi}}$
:::

:::derive 3-φ AC, 4-wire (neutral half area)
1. Phase wires are the same as for 3-wire, so each has area $a$.
2. In a balanced load the neutral carries no current, so it only adds metal. Its area is $a/2$.
3. Volume $=(3+\tfrac12)aL=3.5\,aL$
4. Same voltage to earth: ratio $=\dfrac{3.5a}{2a_0}=\dfrac{3.5}{6\cos^2\phi}=\boxed{\dfrac{0.583}{\cos^2\phi}}$
5. Same voltage between wires: ratio $=\dfrac{3.5}{2\cos^2\phi}=\boxed{\dfrac{1.75}{\cos^2\phi}}$
:::

:::trap Exam trigger
Same voltage between conductors and same pf: a 3-phase 3-wire line needs $1.5/2=75\%$ of the copper of a 1-phase 2-wire line.
:::

### Insulator strings: numbers of discs and failure modes <span class="tag">PSC / KSEB</span>

Each standard disc is designed for about 11 kV working voltage, so the number of discs follows the line voltage, with extra discs in a **strain** string because it carries the line tension and has to be more reliable (typical figures from handbooks, to be confirmed against the utility standard):

| Line voltage | Suspension string | Strain string |
|---|---|---|
| 132 kV | 9–10 discs | 11–12 |
| 220 kV | 15–16 | 17–18 |
| 400 kV | 22–23 | 24–25 |

Post insulators support busbars in a substation. Materials: glazed porcelain or toughened glass (dielectric strength about 35 kV/inch of thickness). Failure modes: mechanical overstress, cracking, porosity, **flashover** (an arc over the outside surface; the insulator is usually undamaged) and **puncture** (breakdown through the body; permanent damage).

{{fig:stringgrade|Capacitance grading: make the disc capacitance larger towards the line so that every disc takes the same voltage.}}

:::derive Capacitance grading for equal voltage on every disc
1. Number the discs from the tower end: disc 1 is at the tower. The joint between disc $n$ and disc $n+1$ has capacitance $kC$ to the tower, and it is at voltage $nV$ from earth if every disc takes $V$.
2. Current through disc $n$ is $\omega C_nV$ (and through $n+1$ is $\omega C_{n+1}V$).
3. At the joint, the current in disc $n+1$ is the current in disc $n$ plus the current taken by the stray capacitance: $\omega C_{n+1}V=\omega C_nV+\omega(kC)(nV)$.
4. Cancel $\omega V$: $C_{n+1}=C_n+n\,kC$.
:::

So $C_2=C_1+kC$, $C_3=C_2+2kC$, $C_4=C_3+3kC$. In practice making all discs different is not economical, so a guard ring (static shielding) is used instead: it adds a capacitance from the ring to the lower joints that supplies the same compensating current.

### Three-core cable: what the capacitance tests measure <span class="tag">PSC / KSEB</span>

{{fig:cable3c|Capacitances inside a three-core belted cable and the three measurements that separate them.}}

:::derive Finding $C_c$, $C_s$ and the per-phase capacitance
1. (a) Tie all three cores together and measure to the sheath. The three core-to-core capacitances are short-circuited, leaving three $C_s$ in parallel: $C_x=3C_s$, so $C_s=C_x/3$.
2. (b) Tie two cores to the sheath and measure the third against them. The third core sees $C_c$ to each of the others and $C_s$ to the sheath, all in parallel: $C_y=2C_c+C_s$.
3. Subtract: $C_c=\dfrac{C_y-C_s}{2}=\dfrac{C_y-C_x/3}{2}$.
4. Per-phase capacitance to the neutral (the three core-to-core capacitances in delta turn into $3C_c$ each in star): $C_{ph}=3C_c+C_s=\tfrac32C_y-\tfrac12C_x+\tfrac13C_x=\tfrac32C_y-\dfrac{C_x}{6}$.
5. (c) Between two cores with the third tied to the sheath: direct $C_c$ in parallel with the two series branches $(C_c+C_s)$: $C_c+\dfrac{C_c+C_s}2=1.5C_c+0.5C_s$.
:::

{{fig:sheathloop|The sheath is a one-turn loop coupled to the core, so it carries an induced current and loses power.}}

:::derive Sheath loss in a single-core cable
1. Core current $I$ links the sheath loop with mutual inductance per metre $M=2\times10^{-7}\ln\dfrac{d}{r_m}$ (d = distance between the cable axes, $r_m$ = mean sheath radius).
2. Emf induced in the sheath per metre: $E_s=j\omega MI$. The sheath has resistance $R_s$ per metre and (in comparison) negligible self-reactance when sheaths are bonded at both ends and spaced.
3. Sheath current: $I_s=\dfrac{\omega MI}{\sqrt{R_s^2+(\omega M)^2}}$.
4. Loss: $I_s^2R_s=I^2\dfrac{R_s(\omega M)^2}{R_s^2+(\omega M)^2}$ per metre.
5. Ratio to the core loss $I^2R$: $\dfrac{R_s(\omega M)^2}{R\,[R_s^2+(\omega M)^2]}$.
:::

Remedies: single-point bonding or cross-bonding of the sheaths; trefoil formation to reduce $M$.

## Line hardware <span class="tag">PSC / KSEB</span>

| Item | Job |
|---|---|
| ACSR **30/7** | 30 aluminium strands (current) over 7 steel strands (strength) |
| Stockbridge damper | damps aeolian (wind) vibration near the clamps |
| Spacer damper | keeps bundle sub-conductors apart, damps sub-span oscillation |
| Armour rods | helical rods at the clamp; prevent fatigue and arc damage |
| Earth (ground) wire | above the phases, shields against direct lightning; shielding angle about 30° |

## Underground cables

### The ideas you need first

:::why What is the gradient (stress)? Is it voltage or electric field?
It is the **electric field strength**, in V/m (or kV/cm). It is not the voltage.

- Voltage is the total drop across the insulation, for example 33 kV.
- Gradient is how steeply the voltage drops per metre.
- Think of a hill. The height difference is the voltage. The steepness is the gradient.
- Insulation breaks down when the steepness is too high, so the cable is designed for the maximum gradient, not the voltage.
:::

:::why What Gauss's law says

- The charge $q$ sends out a fixed number of field lines.
- Put a closed surface round it.
- The number of lines going out is the same however big the surface is.

- For a cable, use a cylinder of radius $x$ and length 1 m round the conductor.
- All lines leave through its curved surface, of area $2\pi x$.
- Lines per square metre, $D=\dfrac{q}{2\pi x}$ (units C/m²).
- A bigger cylinder (larger $x$) catches the same lines over a larger area, so $D$ falls as $1/x$.
- Field strength $g=D/\varepsilon$.
:::

:::why How a field becomes a voltage
Voltage is field multiplied by distance, added up along the path.

- If the field were constant: $V=g\times d$.
- Here $g$ changes with $x$. So cut the path into thin slices $dx$. Each slice gives a drop $g\,dx$. Add them from $r$ to $R$.
- With $g=\dfrac{q}{2\pi\varepsilon x}$, the sum of $dx/x$ is $\ln x$, so $V=\dfrac{q}{2\pi\varepsilon}\ln\dfrac Rr$.
- On a graph of $g$ against $x$ (see the figure), the voltage is the **area under the curve** between $r$ and $R$.
:::

:::why What "removing q" means
We usually do not know $q$. We know the voltage applied. The same group $q/2\pi\varepsilon$ appears in two equations:

1. $g=\dfrac{q}{2\pi\varepsilon}\cdot\dfrac1x$
2. $V=\dfrac{q}{2\pi\varepsilon}\cdot\ln\dfrac Rr$

From (2): $\dfrac{q}{2\pi\varepsilon}=\dfrac{V}{\ln(R/r)}$. Put that into (1): $g=\dfrac{V}{x\ln(R/r)}$.

This is only substitution. The unknown $q$ is replaced by the known $V$.

- **Numbers:** $V=33$ kV, $r=1$ cm, $R=3$ cm.
- Then $q/2\pi\varepsilon=33/\ln3=30.04$ kV, so $g=30.04/x$ kV/cm.
- At $x=1$ cm, $g=30.04$ kV/cm.
- Area under it from 1 to 3 cm: $30.04\times\ln3=33$ kV ✓.
:::

**Symbols and units**

| Symbol | Meaning | Unit |
|---|---|---|
| $r$ | radius of the conductor | m (or cm) |
| $R$ | inner radius of the earthed sheath | same unit as $r$ |
| $x$ | distance from the cable axis, between $r$ and $R$ | same unit as $r$ |
| $q$ | charge on the conductor per metre of length (the sheath has $-q$) | C/m |
| $\varepsilon$ | permittivity of the insulation, $\varepsilon_0\varepsilon_r$ | F/m |
| $V$ | peak voltage between conductor and sheath | V |
| $g(x)$ | electric stress (gradient, field strength) at distance $x$ | V/m or kV/cm |

{{fig:cable|Single-core cable. Charge +q per metre on the conductor, −q on the sheath. The field E points outward and weakens with distance.}}

:::derive Stress at distance x (Gauss's law)
1. Imagine a cylinder of radius $x$ and length 1 m, coaxial with the cable, inside the insulation (the dashed ring).
2. The conductor inside it holds charge $q$ per metre. So the charge enclosed is $q$.
3. Gauss's law: flux out of the cylinder $=$ charge enclosed. The flux density $D$ is the same all round, pointing outward.
4. The flat ends have no flux. The curved surface has area $2\pi x\times1$.
5. So $D\times2\pi x=q$, which gives $D=\dfrac{q}{2\pi x}$
6. Field strength (stress) $=D/\varepsilon$: $\boxed{g(x)=\dfrac{q}{2\pi\varepsilon x}}$
7. The stress falls as $1/x$. It is largest at the conductor surface and smallest at the sheath.
:::

:::derive Voltage, and removing q
1. The voltage between conductor and sheath is the sum of stress over distance, from $x=r$ to $x=R$: $V=\int_r^R g\,dx$
2. Put in $g$: $V=\dfrac{q}{2\pi\varepsilon}\int_r^R\dfrac{dx}{x}$
3. $\int\dfrac{dx}{x}=\ln x$, so $V=\dfrac{q}{2\pi\varepsilon}\ln\dfrac Rr$
4. We know $V$, but we do not know $q$. Solve step 3 for the unknown group: $\dfrac{q}{2\pi\varepsilon}=\dfrac{V}{\ln(R/r)}$
5. Put it into $g(x)=\dfrac{q}{2\pi\varepsilon}\cdot\dfrac1x$:
6. $\boxed{g(x)=\dfrac{V}{x\,\ln(R/r)}}$
:::

:::derive Maximum stress, capacitance, insulation resistance
1. Maximum stress is at the smallest $x$, which is $x=r$: $g_{max}=\dfrac{V}{r\ln(R/r)}$
2. Minimum stress is at $x=R$: $g_{min}=\dfrac{V}{R\ln(R/r)}$
3. Ratio: $g_{max}/g_{min}=R/r$
4. Capacitance per metre $=q/V$. From the voltage derivation, $q=\dfrac{2\pi\varepsilon V}{\ln(R/r)}$
5. $\boxed{C=\dfrac{2\pi\varepsilon_0\varepsilon_r}{\ln(R/r)}\ \text{F/m}}$
6. Insulation resistance. Cut the insulation into thin shells. A shell at radius $x$ and thickness $dx$, length $l$, has area $2\pi xl$ and resistance $dR=\dfrac{\rho\,dx}{2\pi xl}$
7. The shells are in series, so add them: $R_{ins}=\dfrac{\rho}{2\pi l}\int_r^R\dfrac{dx}{x}=\dfrac{\rho}{2\pi l}\ln\dfrac Rr$
:::

:::derive Best conductor radius (least maximum stress)
1. Fix the voltage $V$ and the sheath radius $R$. We choose the conductor radius $r$.
2. $g_{max}=\dfrac{V}{r\ln(R/r)}$. We want this as small as possible.
3. That means making the bottom, $f(r)=r\ln(R/r)$, as large as possible.
4. Differentiate: $\dfrac{df}{dr}=\ln\dfrac Rr+r\cdot\left(-\dfrac1r\right)=\ln\dfrac Rr-1$
5. Set to zero: $\ln\dfrac Rr=1$, so $\boxed{\dfrac Rr=e=2.718}$
6. Check it is a maximum: $\dfrac{d^2f}{dr^2}=-\dfrac1r<0$ ✓
7. At this optimum, $g_{max}=\dfrac Vr$
:::

:::why Why a thicker conductor does not always help

- Making $r$ larger lowers the stress at the surface, but it also leaves less insulation to take the voltage, because the sheath is fixed at $R$.
- These two effects balance when $R/r=e$.
- Beyond that point, the thinner insulation wins and the stress rises again.
:::

:::result
$$g(x)=\frac{V}{x\ln(R/r)},\quad g_{max}=\frac{V}{r\ln(R/r)},\quad\frac Rr=e\ \text{(optimum)},\quad C=\frac{2\pi\varepsilon_0\varepsilon_r}{\ln(R/r)}\ \text{F/m},\quad R_{ins}=\frac{\rho}{2\pi l}\ln\frac Rr$$
:::

:::answer

**Reference equations:**

- $g_{max}=\dfrac V{r\ln(R/r)}$ at the conductor
- $g_{min}=\dfrac V{R\ln(R/r)}$ at the sheath
- Capacitance per metre $C=\dfrac{2\pi\varepsilon_0\varepsilon_r}{\ln(R/r)}$ with $\varepsilon_0=8.854\times10^{-12}$ F/m.
- **Why:** the field at radius $x$ is $g=\dfrac{V}{x\ln(R/r)}$, from $g=\dfrac{q}{2\pi\varepsilon x}$ integrated from $r$ to $R$ to give $V$.

Data: $V=33$ kV peak, $r=1$ cm, $R=3$ cm, $\varepsilon_r=3.5$.

1. $\ln\dfrac Rr=\ln3=1.0986$.
2. $g_{max}=\dfrac{33}{1\times1.0986}=\mathbf{30.0}$ kV/cm.
3. $g_{min}=\dfrac{33}{3\times1.0986}=\mathbf{10.0}$ kV/cm, one third of $g_{max}$ since $\dfrac Rr=3$.
4. $C=\dfrac{2\pi\times8.854\times10^{-12}\times3.5}{1.0986}=\dfrac{1.947\times10^{-10}}{1.0986}=1.77\times10^{-10}$ F/m $=\mathbf{0.177}\ \mu$F/km.
5. With the sheath fixed at 3 cm, the best $r=\dfrac3e=1.104$ cm gives $g_{max}=\dfrac{33}{1.104}=29.9$ kV/cm, only slightly below 30.0 because the curve is flat near its minimum.
6. Length doubles: capacitance doubles, insulation resistance **halves**.
:::

Length doubles: capacitance doubles, insulation resistance **halves**.

- **Capacitance grading:** layers of different permittivity; for equal maximum stress $\varepsilon_1r_1=\varepsilon_2r_2=\dots$ (highest $\varepsilon$ innermost).
- **Intersheath grading:** metal sheaths held at intermediate potentials.
- **Dielectric loss:** $P_d=\omega CV^2\tan\delta$ per phase.
- **Three-core belted cable:** with $C_c$ core-to-core and $C_s$ core-to-sheath, capacitance per phase to neutral $=C_s+3C_c$, and charging current $=\omega(C_s+3C_c)V_{ph}$.
- Types: PILC, XLPE, oil-filled and gas-pressure cables for EHV.

**Most economical conductor for a given voltage.** With the sheath radius free and the stress limit $g_{max}$:

:::derive
1. $V=g_{max}\,r\ln(R/r)$
2. For a given $V$, solve $R=r\,e^{V/(g_{max}r)}$ and minimise $R$
3. $\dfrac{dR}{dr}=e^{V/(g_{max}r)}\left(1-\dfrac{V}{g_{max}r}\right)=0$
:::

:::result
$$r=\frac{V}{g_{max}},\qquad R=e\,r$$
($V$ and $g_{max}$ both peak, or both rms.)
:::

:::answer

**Reference equations:**

- Maximum gradient in a single-core cable $g_{max}=\dfrac{V}{r\ln(R/r)}$ ($V$ peak voltage, $r$ conductor radius, $R$ sheath radius).
- For fixed $V$ and $R$, $g_{max}$ is least when $r\ln(R/r)$ is greatest: $\dfrac{d}{dr}\big[r\ln(R/r)\big]=\ln\dfrac Rr-1=0$, so $\dfrac Rr=e$ and $g_{max}=\dfrac Vr$.

Data: $V=60$ kV peak, $g_{max}=4$ kV/mm (the dielectric's limit).

1. $r=\dfrac{V}{g_{max}}=\dfrac{60}{4}=\mathbf{15}$ mm.
2. $R=e\,r=2.718\times15=\mathbf{40.8}$ mm.
3. Check: $g_{max}=\dfrac{60}{15\times\ln2.718}=\dfrac{60}{15}=4$ kV/mm ✓.
4. If the current needs a smaller conductor than 15 mm, the radius can be built up with a hollow core or a lead intersheath over a smaller one.
:::

## Distribution

| Layout | Feature |
|---|---|
| Radial | cheap, simple protection, poor reliability |
| Ring main | two paths, less drop, better reliability |
| Interconnected | fed from several stations, best reliability |

**Uniformly loaded distributor**, total current $I$, total resistance $R$:

$$\text{fed one end: }V_{drop}=\frac{IR}{2},\qquad\text{fed both ends equal: }V_{drop,max}=\frac{IR}{8}$$

:::derive Kelvin's law
1. Annual cost: $C=P_1+P_2a+P_3/a$
2. Set $dC/da=0$
3. $P_2-P_3/a^2=0$
4. So variable capital charge = cost of losses
:::

:::result
The economic area makes the annual charge on the area-dependent capital equal to the annual cost of energy lost: $a=\sqrt{P_3/P_2}$.

**Limits of Kelvin's law:** it assumes a constant load and tariff, and ignores voltage drop, corona and minimum mechanical strength.
:::

### Feeder with a tapped load

Work from the far end. Add section currents as phasors referred to **one reference**, then add each section's drop $IZ$. If a load pf is given "with respect to the voltage at that point", rotate its current by that point's voltage angle.

<span class="tag">IES 2014</span> A single-phase distributor has total loop impedance $0.3+j0.4$ Ω. The far end takes 80 A at 0.8 lagging at 220 V; the mid-point M takes 50 A at 0.707 lagging with respect to its own voltage. Find the sending-end voltage and pf.

:::answer
**Reference equations** (single-phase feeder; all voltages and currents are phasors, the loop impedance counts both go and return conductors):
$$V_{send}=V_{recv}+I\,Z,\qquad\text{section impedance}=\text{(loop impedance per length)}\times\text{length}$$

- The total loop impedance is $0.3+j0.4$ Ω for the whole length, so each half (source to M, and M to the far end) has $z=0.15+j0.2$ Ω.
- The current in the section nearer the source is the sum of both loads.

1. **Far-end load** (reference voltage $220\angle0^\circ$ V, 0.8 lag): $I_1=80(0.8-j0.6)=64-j48$ A.
2. **Voltage at M.**
   - $V_M=220+I_1z=220+(64-j48)(0.15+j0.2)$.
   - Multiply term by term:
     - $64\times0.15=9.6$
     - $64\times j0.2=j12.8$
     - $-j48\times0.15=-j7.2$
     - $-j48\times j0.2=-j^2\times9.6=+9.6$
   - Add real parts: $9.6+9.6=19.2$. Add imaginary parts: $12.8-7.2=5.6$. So $I_1z=19.2+j5.6$ V.
   - $V_M=220+19.2+j5.6=239.2+j5.6$ V.
   - Magnitude $\sqrt{239.2^2+5.6^2}=239.27$ V; angle $\tan^{-1}\dfrac{5.6}{239.2}=1.34^\circ$.
3. **Load at M** takes 50 A at 0.707 lagging with respect to $V_M$, so its current is at $1.34^\circ-45^\circ=-43.66^\circ$: $I_2=50\angle-43.66^\circ=36.17-j34.52$ A.
4. **Current in the first half:** $I=I_1+I_2=100.17-j82.52$ A.
5. **Sending-end voltage.**
   - $V_s=V_M+Iz=V_M+(100.17-j82.52)(0.15+j0.2)$.
   - Multiply term by term:
     - $100.17\times0.15=15.03$
     - $100.17\times j0.2=j20.03$
     - $-j82.52\times0.15=-j12.38$
     - $-j82.52\times j0.2=+16.50$
   - Real: $15.03+16.50=31.53$. Imaginary: $20.03-12.38=7.65$. So $Iz=31.53+j7.65$.
   - $V_s=(239.2+31.53)+j(5.6+7.65)=270.73+j13.26$ V.
   - Magnitude $\sqrt{270.73^2+13.26^2}=271.1$ V; angle $\tan^{-1}\dfrac{13.26}{270.73}=2.8^\circ$.
6. **Power factor at the source.**
   - Angle of $I$: $\tan^{-1}\dfrac{-82.52}{100.17}=-39.5^\circ$.
   - Angle of $V_s$: $+2.8^\circ$.
   - $\phi=2.8^\circ-(-39.5^\circ)=42.3^\circ$ (current lags the voltage).
   - $\text{pf}=\cos42.3^\circ=$ **0.74 lagging**.
:::

## Neutral earthing

| Method | Earth-fault current | Healthy-phase voltage | Used at |
|---|---|---|---|
| Isolated | small, capacitive $3\omega C V_{ph}$ | rises to $\sqrt3V_{ph}$; arcing grounds | little used |
| Solid | large | near $V_{ph}$ | LV and EHV |
| Resistance / reactance | limited | in between | 3.3–33 kV, generators |
| Peterson coil | nearly zero | $\sqrt3V_{ph}$ | systems with mostly transient faults |

:::result Peterson coil
The coil current must cancel the capacitive fault current: $V_{ph}/\omega L=3\omega CV_{ph}$, so
$$L=\frac{1}{3\omega^2C}$$
:::

A system is **effectively earthed** when $X_0/X_1\le3$ and $R_0/X_1\le1$.

## Key points

- Maximum stress at conductor surface $=V/(r\ln(R/r))$; least when $R/r=e$.
- Grading: capacitance grading (several dielectrics, highest $\varepsilon$ inside) and intersheath grading.
- Cable capacitance per km is far larger than overhead; limits AC cable length.
- Three-core belted: $C_{ph}=C_s+3C_c$.
- Dielectric loss $=\omega CV^2\tan\delta$.
- String efficiency $=V_{string}/(n\times V_{\text{disc nearest conductor}})$. Improve by longer cross-arm, capacitance grading, guard ring.
- Corona: disruptive critical voltage rises with radius, spacing and air density. Loss rises with frequency and bad weather.
- Corona: hiss, violet glow, ozone, loss; but it damps lightning surges.

## Scaling and proportionality

| Change | Effect |
|---|---|
| span doubled, same tension | sag $\times4$ |
| tension doubled | sag halved |
| cable length doubled | capacitance and charging current $\times2$, insulation resistance halved |
| voltage doubled | dielectric loss $\times4$ |
| conductor radius up or bundled | gradient and corona loss fall |

## Practice numericals

**1.** A 3-disc string has $K=0.11$. Find the string efficiency.

:::answer

**Reference equations:**

- Let $K=\dfrac{C_{earth}}{C_{disc}}$ (shunt capacitance of a junction to the tower divided by the capacitance of one disc).
- Number the discs from the cross-arm: $V_1$ (nearest the tower), $V_2$, $V_3$.

*Derivation.* At the junction between disc 1 and disc 2 (at potential $V_1$ above earth), the current through disc 2 equals the current through disc 1 plus the leakage to earth:
$$\omega CV_2=\omega CV_1+\omega KC\,V_1\ \Rightarrow\ V_2=V_1(1+K)$$
At the next junction (potential $V_1+V_2$ above earth): $V_3=V_2+K(V_1+V_2)=V_1(1+3K+K^2)$.

$$\text{String efficiency}\ \eta=\frac{V_{string}}{n\times V_{max}}=\frac{V_1+V_2+V_3}{3V_3}$$
**Numbers** ($K=0.11$):

1. $V_1=1$ (taking it as 1 unit).
2. $V_2=1+0.11=1.11$.
3. $V_3=1+3(0.11)+0.11^2=1+0.33+0.0121=1.3421$.
4. Sum $=1+1.11+1.3421=3.4521$.
5. $\eta=\dfrac{3.4521}{3\times1.3421}=\dfrac{3.4521}{4.0263}=$ **85.7 %**.
:::

**2.** Span 300 m, $w=8$ N/m, tension 15 kN. Find sag.

:::answer
**Reference equation** (parabolic approximation for equal-level supports):
$$S=\frac{wl^2}{8T}$$
$S$ sag (m), $w$ weight per metre (N/m), $l$ span (m), $T$ horizontal tension (N).

- **Derivation.** Take the lowest point as origin.
- Half the conductor, of length $l/2$, is held by the tension $T$ at the support and its weight $wl/2$ at the middle of that half span.
- Moments about the support: $T\,S=\dfrac{wl}{2}\cdot\dfrac l4$, so $S=\dfrac{wl^2}{8T}$.

1. $l=300$ m, $w=8$ N/m, $T=15\,000$ N.
2. $S=\dfrac{8\times300^2}{8\times15000}=\dfrac{720000}{120000}=$ **6 m**.
:::

**3.** Two cables have conductor resistances 0.7 Ω and 0.5 Ω and insulation resistances 600 MΩ and 900 MΩ. They are joined in series. Find insulation resistance / conductor resistance.

:::answer
**Reference reasoning.** Two quantities combine differently when cables are joined end to end (in series):

- The **conductor** resistance is along the current path, so the two **add**: $R_c=R_{c1}+R_{c2}$.
- The **insulation** resistance is a leakage path from conductor to sheath along the whole length, so the two leakage paths are **in parallel**: $\dfrac1{R_i}=\dfrac1{R_{i1}}+\dfrac1{R_{i2}}$.

1. $R_c=0.7+0.5=1.2$ Ω.
2. $R_i=\dfrac{600\times900}{600+900}=\dfrac{540000}{1500}=360$ MΩ.
3. Ratio $=\dfrac{360\times10^6}{1.2}=$ **3 × 10⁸**.
:::

**4.** A feeder has $R/X=5$. At what load power factor is the voltage drop largest (fixed current)?

:::answer
**Reference equation** (approximate voltage drop of a short feeder, current $I$ at power-factor angle $\phi$ lagging):
$$\Delta V\approx I\,(R\cos\phi+X\sin\phi)$$
1. For fixed $I$, maximise: $\dfrac{d(\Delta V)}{d\phi}=I(-R\sin\phi+X\cos\phi)=0\Rightarrow\tan\phi=\dfrac XR$.
2. $\dfrac RX=5$, so $\tan\phi=0.2$ and $\phi=11.31^\circ$.
3. $\cos\phi=$ **0.981 lagging**.
4. The maximum drop is $I\sqrt{R^2+X^2}$ (here $\Delta V=I\cdot1.02R$): the drop is maximum when the load current is in phase with the line impedance angle.
:::

## Past exam questions (worked)

<span class="tag">IES 2014</span> Three similar discs; capacitance to earth is one tenth of disc capacitance. The disc next to the line has 10 kV. Find the line voltage.

:::answer
**Reference equations** (with $K=C_{earth}/C_{disc}=0.1$, discs numbered from the tower; derived in the string-efficiency example):
$$V_2=V_1(1+K),\qquad V_3=V_1(1+3K+K^2)$$
The disc next to the line is disc 3.

1. $V_2=1.1V_1$, $V_3=(1+0.3+0.01)V_1=1.31V_1$.
2. $V_3=10$ kV, so $V_1=\dfrac{10}{1.31}=7.634$ kV and $V_2=1.1\times7.634=8.397$ kV.
3. String voltage (per phase) $=7.634+8.397+10=26.03$ kV.
4. Line voltage $=\sqrt3\times26.03=$ **45.1 kV**.
:::

<span class="tag">IES 2016</span> Three discs of capacitance C. Each link has 0.2C to earth and 0.1C to line. A guard ring raises the lowest link's capacitance to line to 0.3C. Find string efficiency with and without it.

:::answer
**Reference setup.** Disc voltages (as fractions of the string voltage $V$, taken as 1) are $u_1$ (top, nearest the tower), $u_2$, $u_3$ (nearest the line), with $u_1+u_2+u_3=1$. Junction A is between discs 1 and 2 (at $u_1$ above earth); junction B between discs 2 and 3 (at $u_1+u_2$ above earth). Each disc has capacitance $C$; each junction has capacitance to earth $0.2C$ and to the line $0.1C$ (or $0.3C$ at B with the guard ring).

**Kirchhoff's current law at each junction** (current through the disc below = current through the disc above + current to earth − current from the line):

- Junction A: $u_2=u_1+0.2u_1-0.1(u_2+u_3)=1.2u_1-0.1(1-u_1)$, so $\mathbf{1.3u_1-u_2=0.1}$.
- Junction B, no ring: $u_3=u_2+0.2(u_1+u_2)-0.1u_3$, so $1.1u_3=0.2u_1+1.2u_2$. Put $u_3=1-u_1-u_2$: $\mathbf{1.3u_1+2.3u_2=1.1}$.
- Junction B, with ring (line capacitance $0.3C$): $1.3u_3=0.2u_1+1.2u_2$, so $\mathbf{1.5u_1+2.5u_2=1.3}$.

**With the guard ring.**

1. **Solve the two junction equations.**
   - From A: $u_2=1.3u_1-0.1$.
   - Put into the B equation: $1.5u_1+2.5u_2=1.3$ becomes $1.5u_1+2.5(1.3u_1-0.1)=1.3$.
   - Expand: $1.5u_1+3.25u_1-0.25=1.3$.
   - Collect: $4.75u_1=1.3+0.25=1.55$.
   - $u_1=\dfrac{1.55}{4.75}=0.3263$.
2. **The other two.**
   - $u_2=1.3\times0.3263-0.1=0.4242-0.1=0.3242$.
   - $u_3=1-u_1-u_2=1-0.3263-0.3242=0.3495$.
3. $\eta=\dfrac{1}{3u_{max}}=\dfrac{1}{3\times0.3495}=$ **95.4 %**.

**Without the ring.**

4. $1.3u_1+2.3(1.3u_1-0.1)=1.1$, so $4.29u_1=1.33$ and $u_1=0.3100$.
5. $u_2=0.3030$, $u_3=0.3870$.
6. $\eta=\dfrac{1}{3\times0.387}=$ **86.1 %**. The ring improves the string efficiency by about 9 points.
:::

<span class="tag">GATE 2010 · EE</span> Two-disc string on an 11 kV system; self capacitance is 5 times the link-to-earth capacitance. Find the disc voltages.

:::answer
**Reference equations** (two discs; $K=C_{earth}/C_{disc}$ with the earth capacitance at the junction):
$$V_2=V_1(1+K),\qquad V_1+V_2=V_{ph}$$
(From the junction equation $\omega CV_2=\omega CV_1+\omega KCV_1$.)

1. $V_{ph}=\dfrac{11}{\sqrt3}=6.351$ kV.
2. Self capacitance is 5 times the earth capacitance, so $K=\dfrac15=0.2$.
3. **Voltage on the top disc.**
   - $V_1+V_2=6.351$ kV, with $V_2=1.2V_1$.
   - $V_1+1.2V_1=2.2V_1=6.351$.
   - $V_1=\dfrac{6.351}{2.2}=$ **2.89 kV** (the disc next to the tower).
4. $V_2=1.2\times2.887=$ **3.46 kV** (the disc next to the line).
:::

<span class="tag">GATE 2010 · EE</span> A three-core 11 kV, 50 Hz cable has 0.2 µF between each pair of conductors and 0.4 µF from each conductor to sheath. Find the charging current per phase.

:::answer
**Reference equations** (three-core belted or screened cable; $C_c$ between each pair of cores, $C_s$ from each core to the sheath).

Equivalent capacitance of one core to neutral: the three $C_c$ in delta convert to a star of $3C_c$ each, in parallel with $C_s$:
$$C_{ph}=C_s+3C_c,\qquad I_c=\omega C_{ph}V_{ph}$$
1. $C_{ph}=0.4+3(0.2)=1.0$ μF.
2. $V_{ph}=\dfrac{11000}{\sqrt3}=6351$ V, $\omega=2\pi\times50=314.16$ rad/s.
3. $I_c=314.16\times1.0\times10^{-6}\times6351=$ **2.0 A** per phase.
:::

<span class="tag">IES 2010 · style</span> Why is a coaxial line's breakdown voltage highest when $\ln(b/a)=1$?

:::answer

**Reference equations:**

- For a coaxial line (inner radius $a$, outer radius $b$, voltage $V$), Gauss's law gives the field at radius $x$: $E_x=\dfrac{V}{x\ln(b/a)}$, maximum at the inner conductor: $E_{max}=\dfrac{V}{a\ln(b/a)}$.

1. Breakdown occurs when $E_{max}=E_{bd}$, so $V_{bd}=E_{bd}\,a\ln\dfrac ba$.
2. With $b$ fixed and $a$ varied, maximise $f(a)=a\ln\dfrac ba$: $\dfrac{df}{da}=\ln\dfrac ba+a\left(-\dfrac1a\right)=\ln\dfrac ba-1=0$.
3. So $\ln\dfrac ba=1$, i.e. $b/a=e=2.718$.
4. Second derivative $-1/a<0$, so this is a maximum: $V_{bd,max}=E_{bd}\dfrac be$.
5. Meaning: if $a$ is too small the field at the inner conductor is too high; if $a$ is too big the voltage across the insulation thickness is small. The best is at $b/a=e$.
:::

## Interview questions

**Why are ACSR conductors used?**

:::answer
**Reasoning.**

1. **Aluminium strands** carry the current: lower density (2.7 g/cm³) and cost than copper, for the same resistance a conductor about half the weight.
2. **Steel core** supplies the tensile strength that aluminium lacks, so sag stays small, spans can be longer and fewer towers are needed.
3. For a given current rating the aluminium makes the conductor **larger in diameter** than a copper one. A larger radius lowers the surface gradient $E=\dfrac{q}{2\pi\varepsilon_0r}$, so corona is reduced.
4. Skin effect pushes current to the outer aluminium anyway, so the steel carries little current: a useful pairing.
:::

**Why is DC used to test long cables?**

:::answer
**Reasoning with the equation.** The charging current of a cable is $I_c=\omega CV$.

1. A long cable has a large capacitance (tens of μF), so at 50 Hz and test voltage (about 2 to 3 times rated) the charging current can be hundreds of amps, requiring a huge test transformer.
2. In dc the capacitor charges once, then takes only a tiny leakage current ($\omega=0$). The test set can be small and light.
3. Also dc stresses the insulation fairly like service: for example, a dc test does not overstress with partial discharge at the same rate as ac.
:::

**Why is the disc nearest the line most stressed?**

:::answer
**Reasoning.**

1. Each junction in the string has a stray capacitance to the earthed tower (and to the line). The currents to earth are *drawn* from the string at each junction.
2. These leakage currents add to the disc current as we go from the tower end towards the line end. So the disc nearest the line carries the largest capacitive current: $I_3=I_2+i_{g2}$.
3. Same capacitance $C$ in each disc, so the voltage $V=I/\omega C$ is largest on the disc with the largest current: the one nearest the line, so it is the most highly stressed, and it fails first.
4. This is why grading rings, graded discs and longer strings are used at the line end.
:::

**Why grade a cable?**

:::answer
**Reasoning with the equation.** For a single-core cable (core radius $r$, sheath radius $R$) the stress at radius $x$ is $E_x=\dfrac{V}{x\ln(R/r)}$, with maximum at the core $E_{max}=\dfrac{V}{r\ln(R/r)}$.

1. Stress falls as $1/x$ away from the core, so the outer insulation is lightly loaded while the part next to the core is highly stressed.
2. The insulation thickness is set by the maximum stress, so ordinary cables waste most of the insulation.
3. Grading (layers of insulation of different permittivity, highest nearest the core, or intersheath grading) makes the stress more nearly uniform ($E\propto1/(\varepsilon x)$). The same voltage then needs less insulation, or the same insulation can take a higher voltage.
:::

**Why is corona sometimes useful?**

:::answer
**Reasoning.**

1. Corona is partial breakdown of the air round a conductor when the surface gradient exceeds about 30 kV/cm (peak). It consumes energy as heat, light and chemical action.
2. When a lightning or switching surge travels along the line, the voltage above the corona threshold produces corona. This draws extra energy from the wave and also increases the effective conductor radius, which increases the capacitance.
3. So the wave front is **attenuated and its steepness reduced**: the peak falls as it travels, and the surge reaching the substation is less severe.
:::
