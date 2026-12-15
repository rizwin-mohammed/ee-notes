# Line design, corona, insulators, cables and distribution

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $g$, $g_0$ | potential gradient; air breakdown gradient (about 30 kV/cm peak, 21.2 kV/cm RMS) |
| $m_0,m_v$ | conductor surface factors |
| $\delta$ | air density factor |
| $T$, $H$, $w$, $l$, $D_s$ | tension, its horizontal part, weight per metre, span, sag |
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
Ionisation needs some distance to build up. It is not enough for the air just touching the conductor to reach $g_0$: the gradient must reach $g_0$ a little way out, at about $0.3\sqrt{r/\delta}$ cm from the surface. So the surface gradient, and the voltage, must be higher by the factor $1+0.3/\sqrt{\delta r}$.

**Example:** $r=1$ cm, $D=400$ cm, $\delta=1$, $m_0=0.85$, $m_v=0.72$. Then $V_d=108$ kV and $V_v=119$ kV per phase. The corona loss formula uses $V_d$, not $V_v$.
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
Each metal link between discs forms a small capacitor $KC$ with the earthed tower. Charging current leaks to earth through it. The current enters the string at the line end. At every node some of it leaks to earth, so less and less is left to continue down the string. The disc next to the line carries the full current and the disc next to the tower carries the least. A capacitor with more current through it has more voltage across it, so $V_1<V_2<\dots<V_n$.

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
The worst disc takes $V_n$. If the voltage were shared equally, every disc would take $V/n$, and the string would be rated by its weakest disc. The disc rating is set by $V_n$ but the string total is only $V$, so the string uses only $V/(nV_n)$ of what $n$ discs could withstand. A higher efficiency means fewer wasted discs. $\eta=100\%$ only when $K=0$.
:::

**Example:** 3 discs, $K=0.2$, 33 kV across the whole string.

- $V_1=33/(3+0.8+0.04)=8.59$ kV
- $V_2=1.2\times8.59=10.31$ kV
- $V_3=1.64\times8.59=14.09$ kV (check: $8.59+10.31+14.09=33$ kV)
- $\eta=33/(3\times14.09)=78.0\%$

It falls as the number of discs rises. Improve it by: longer cross-arms (smaller $K$), capacitance grading (larger $C$ near the line), or a guard ring (supplies the tower-leakage current from the line; ideal cancellation would give 100% string efficiency).

For static guard-ring cancellation, the ring capacitance to link $p$ of an $n$-disc string is $C_p=\dfrac{pKC}{n-p}$.

## Sag and tension

{{fig:sag|Level supports.}}

:::derive Parabolic sag
1. Lowest point as origin
2. Load on length $x$ is $wx$, acting at $x/2$
3. Moments: $Ty=wx\cdot x/2$
4. So $y=wx^2/2T$
5. At $x=L/2$: $S=wL^2/8T$
:::

The exact curve is the catenary $y=\dfrac Tw\left[\cosh\dfrac{wx}{T}-1\right]$.

Working tension $T=\dfrac{\text{ultimate (breaking) strength}}{\text{factor of safety}}$, factor about 2 or more. Span $L$, weight $w$ per metre.

| Supports | Lowest point | Sag |
|---|---|---|
| Level | mid-span | $S=wL^2/8T$ |
| Unequal, height difference $h$ | $x_1=\dfrac L2-\dfrac{Th}{wL}$ from lower, $x_2=\dfrac L2+\dfrac{Th}{wL}$ from higher | $S_1=\dfrac{wx_1^2}{2T}$, $S_2=\dfrac{wx_2^2}{2T}$ |

- $x_1+x_2=L$ and $S_2-S_1=h$.
- If $x_1$ is negative, the lowest point lies **outside** the span.

**Length of conductor in a span** (level supports):

$$l=L+\frac{w^2L^3}{24T^2}=L+\frac{8S^2}{3L}$$

Example: $L=300$ m, $S=6$ m: the conductor is only 0.32 m longer than the span, which is why a small temperature change alters the sag so much.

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

Same power, distance, line loss and material. Two-wire DC with one wire earthed $=1$.

| System | Same maximum voltage to earth | Same maximum voltage between conductors |
|---|---|---|
| DC 2-wire, one wire earthed | 1 | 1 |
| DC 2-wire, midpoint earthed | 0.25 | 1 |
| 1-phase 2-wire, one wire earthed | $2/\cos^2\phi$ | $2/\cos^2\phi$ |
| 1-phase 2-wire, midpoint earthed | $0.5/\cos^2\phi$ | $2/\cos^2\phi$ |
| 3-phase 3-wire | $0.5/\cos^2\phi$ | $1.5/\cos^2\phi$ |
| 3-phase 4-wire (neutral half area) | $0.583/\cos^2\phi$ | $1.75/\cos^2\phi$ |

:::derive Three-phase 3-wire, same voltage between conductors
1. DC: $I=P/V_m$, loss $=2I^2\rho L/a_1$
2. AC line rms voltage $=V_m/\sqrt2$
3. AC current $=\sqrt2P/(\sqrt3V_m\cos\phi)$
4. Loss $=3I^2\rho L/a_3=2P^2\rho L/(a_3V_m^2\cos^2\phi)$
5. Equal losses: $a_3=a_1/\cos^2\phi$
6. Volume ratio $=3a_3/2a_1=1.5/\cos^2\phi$
:::

:::trap Exam trigger
Same voltage between conductors and same pf: a 3-phase 3-wire line needs $1.5/2=75\%$ of the copper of a 1-phase 2-wire line.
:::

## Line hardware <span class="tag">PSC / KSEB</span>

| Item | Job |
|---|---|
| ACSR **30/7** | 30 aluminium strands (current) over 7 steel strands (strength) |
| Stockbridge damper | damps aeolian (wind) vibration near the clamps |
| Spacer damper | keeps bundle sub-conductors apart, damps sub-span oscillation |
| Armour rods | helical rods at the clamp; prevent fatigue and arc damage |
| Earth (ground) wire | above the phases, shields against direct lightning; shielding angle about 30° |

## Underground cables

{{fig:cable|Single-core cable.}}

:::derive Stress and capacitance
1. Gradient: $g(x)=q/2\pi\varepsilon x$
2. Voltage: $V=\dfrac{q}{2\pi\varepsilon}\ln\dfrac Rr$
3. Remove $q$: $g(x)=\dfrac{V}{x\ln(R/r)}$
4. Maximum at $x=r$
5. To minimise it, maximise $r\ln(R/r)$
6. Derivative: $\ln(R/r)-1=0$, so $R/r=e$
:::

:::result
$$g_{max}=\frac{V}{r\ln(R/r)},\qquad\frac Rr=e\ \text{(optimum)},\qquad C=\frac{2\pi\varepsilon_0\varepsilon_r}{\ln(R/r)}\ \text{F/m},\qquad R_{ins}=\frac{\rho}{2\pi l}\ln\frac Rr$$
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

Example: 60 kV peak, $g_{max}=4$ kV/mm: $r=15$ mm, $R=40.8$ mm. A larger conductor than the current needs can be got with a hollow core or a lead intersheath over a smaller one.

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
$I_1=64-j48$ A. $V_M=220+I_1(0.15+j0.2)=239.2+j5.6$ V. $I_2=50\angle(1.34^\circ-45^\circ)$. Total $I=100.2-j82.5$ A. $V_s=V_M+I(0.15+j0.2)=271.1\angle2.8^\circ$ V, pf $=0.74$ lagging.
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
$V_1=1$, $V_2=1.11$, $V_3=1+0.33+0.0121=1.3421$. $\eta=3.4521/(3\times1.3421)=85.7\%$.
:::

**2.** Span 300 m, $w=8$ N/m, tension 15 kN. Find sag.

:::answer
$S=8\times300^2/(8\times15000)=6$ m.
:::

**3.** Two cables have conductor resistances 0.7 Ω and 0.5 Ω and insulation resistances 600 MΩ and 900 MΩ. They are joined in series. Find insulation resistance / conductor resistance.

:::answer
Conductors add: 1.2 Ω. Insulation paths are in parallel: 360 MΩ. Ratio $=300\times10^6$.
:::

**4.** A feeder has $R/X=5$. At what load power factor is the voltage drop largest (fixed current)?

:::answer
$\tan\phi=X/R=0.2$, so pf $=0.981$ lagging.
:::

## Guard ring and string with extra capacitances

When a problem gives capacitances to **both** earth and line, do not use memorised formulas. Call the metal-link potentials $u_1,u_2$ (tower $=0$, line $=1$) and write KCL at each link: the currents into the self, earth and line capacitances must balance.

$$C(u_1-0)+C_eu_1+C_{l1}(u_1-1)=C(u_2-u_1)$$

The disc voltages are $u_1$, $u_2-u_1$, $1-u_2$, and $\eta=1/(3\times\text{largest})$.

## Past exam questions (worked)

<span class="tag">IES 2014</span> Three similar discs; capacitance to earth is one tenth of disc capacitance. The disc next to the line has 10 kV. Find the line voltage.

:::answer
$V_2=1.1V_1$, $V_3=1.31V_1=10$ kV. So $V_1=7.63$, $V_2=8.40$, total $26.03$ kV per phase and **45.1 kV** line to line.
:::

<span class="tag">IES 2016</span> Three discs of capacitance C. Each link has 0.2C to earth and 0.1C to line. A guard ring raises the lowest link's capacitance to line to 0.3C. Find string efficiency with and without it.

:::answer
With ring: $2.3u_1-u_2=0.1$, $-u_1+2.5u_2=1.3$. Disc voltages $0.326, 0.324, 0.349$, $\eta=95.4\%$.
Without: $-u_1+2.3u_2=1.1$. Voltages $0.310,0.303,0.387$, $\eta=86.1\%$.
:::

<span class="tag">GATE 2010 · EE</span> Two-disc string on an 11 kV system; self capacitance is 5 times the link-to-earth capacitance. Find the disc voltages.

:::answer
Phase voltage 6.35 kV. $K=0.2$: $V_{bottom}=1.2V_{top}$. $V_{top}=2.89$ kV, $V_{bottom}=3.46$ kV.
:::

<span class="tag">GATE 2010 · EE</span> A three-core 11 kV, 50 Hz cable has 0.2 µF between each pair of conductors and 0.4 µF from each conductor to sheath. Find the charging current per phase.

:::answer
$C_{ph}=C_s+3C_c=1.0$ µF. $I=314.16\times10^{-6}\times6351=2.0$ A.
:::

<span class="tag">IES 2010 · style</span> Why is a coaxial line's breakdown voltage highest when $\ln(b/a)=1$?

:::answer
$V_{bd}=E_{bd}\,a\ln(b/a)$ for fixed outer radius $b$. Differentiating, $\ln(b/a)-1=0$.
:::

## Interview questions

**Why are ACSR conductors used?**

:::answer
Aluminium carries the current cheaply and lightly; the steel core gives strength, so spans can be longer. The larger diameter also reduces corona.
:::

**Why is DC used to test long cables?**

:::answer
AC testing would need a very large charging current, so a very large test set.
:::

**Why is the disc nearest the line most stressed?**

:::answer
Shunt capacitance to the tower draws current that has to pass through the lower discs as well.
:::

**Why grade a cable?**

:::answer
Stress falls as $1/x$ from the core; grading spreads it so less insulation is needed.
:::

**Why is corona sometimes useful?**

:::answer
It dissipates part of the energy of a travelling surge.
:::
