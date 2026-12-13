# Corona, insulators, sag, cables and distribution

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

| To reduce corona | Why it works |
|---|---|
| Larger or hollow conductor, ACSR | lower surface gradient |
| Bundled conductors | larger effective radius |
| Larger spacing | lower gradient (weak effect) |

**Good side:** corona damps surge waves and increases effective radius during surges. It is worse in rain, fog, and at high altitude. Peterson's formula is used when $V_{ph}/V_d<1.8$.

## Overhead insulators

Types: pin (up to 33 kV), suspension (higher voltages, discs added as needed), strain (dead ends), shackle (low voltage).

{{fig:insulator|Each link also has a capacitance KC to the earthed tower.}}

Discs would share voltage equally if there were no capacitance to the tower. The charging current of $KC$ must also pass through the lower discs, so the disc next to the **line** takes the most voltage.

:::derive Voltage distribution
1. Number discs from the cross-arm
2. KCL: $\omega CV_{n+1}=\omega CV_n+\omega KC(V_1+\dots+V_n)$
3. Cancel $\omega C$: $V_{n+1}=V_n+K(V_1+\dots+V_n)$
4. $V_2=(1+K)V_1$
5. $V_3=(1+3K+K^2)V_1$
:::

:::result String efficiency
$$\eta=\frac{V_{total}}{n\times V_{\text{disc nearest line}}}\times100$$
:::

It falls as the number of discs rises. Improve it by: longer cross-arms (smaller $K$), capacitance grading (larger $C$ near the line), or a guard ring (supplies the tower-leakage current from the line).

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

- **Ice and wind:** $w_{eff}=\sqrt{(w+w_{ice})^2+w_{wind}^2}$. Vertical sag is $S\cos\theta$ with $\tan\theta=w_{wind}/(w+w_{ice})$.
- **Unequal supports** with height difference $h$: distances of the lowest point from the lower and higher supports are $x_1=\dfrac L2-\dfrac{Th}{wL}$, $x_2=\dfrac L2+\dfrac{Th}{wL}$.
- Working tension $=$ breaking strength / safety factor (about 2 or more).
- **Vibration dampers** (Stockbridge) reduce aeolian vibration.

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
