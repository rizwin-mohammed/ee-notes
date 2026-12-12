# Corona, insulators, sag, cables and distribution

## Corona

When the electric field at the conductor surface exceeds the breakdown strength of air (about 30 kV/cm peak, **21.1 kV/cm rms** at 25 °C and 76 cm Hg), the air near the surface ionises. You see a violet glow, hear hissing, and smell ozone.

:::derive Disruptive voltage
For two conductors with $D\gg r$, the surface gradient is $g=\dfrac{V_{ph}}{r\ln(D/r)}$. Setting $g$ to the breakdown value $g_0$, corrected for air density and surface roughness, gives the critical voltage.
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
Number discs from the cross-arm. KCL at link $n$, with $V_n$ across disc $n$:

$$\omega CV_{n+1}=\omega CV_n+\omega KC(V_1+\dots+V_n)$$

$$V_{n+1}=V_n+K(V_1+\dots+V_n)$$

So $V_2=(1+K)V_1$ and $V_3=(1+3K+K^2)V_1$.
:::

:::result String efficiency
$$\eta=\frac{V_{total}}{n\times V_{\text{disc nearest line}}}\times100$$
:::

It falls as the number of discs rises. Improve it by: longer cross-arms (smaller $K$), capacitance grading (larger $C$ near the line), or a guard ring (supplies the tower-leakage current from the line).

For static guard-ring cancellation, the ring capacitance to link $p$ of an $n$-disc string is $C_p=\dfrac{pKC}{n-p}$.

## Sag and tension

{{fig:sag|Level supports.}}

:::derive Parabolic sag
Take the lowest point as origin. For a length $x$ (≈ horizontal distance), moments about the point $(x,y)$ give $T\,y=wx\cdot x/2$, so $y=wx^2/2T$. At $x=L/2$:

$$S=\frac{wL^2}{8T}$$
:::

The exact curve is the catenary $y=\dfrac Tw\left[\cosh\dfrac{wx}{T}-1\right]$.

- **Ice and wind:** $w_{eff}=\sqrt{(w+w_{ice})^2+w_{wind}^2}$. Vertical sag is $S\cos\theta$ with $\tan\theta=w_{wind}/(w+w_{ice})$.
- **Unequal supports** with height difference $h$: distances of the lowest point from the lower and higher supports are $x_1=\dfrac L2-\dfrac{Th}{wL}$, $x_2=\dfrac L2+\dfrac{Th}{wL}$.
- Working tension $=$ breaking strength / safety factor (about 2 or more).
- **Vibration dampers** (Stockbridge) reduce aeolian vibration.

## Underground cables

{{fig:cable|Single-core cable.}}

:::derive Stress and capacitance
With charge $q$ per metre, $g(x)=q/2\pi\varepsilon x$. Integrating from $r$ to $R$: $V=\dfrac{q}{2\pi\varepsilon}\ln\dfrac Rr$. Eliminating $q$:

$$g(x)=\frac{V}{x\ln(R/r)}$$

Maximum at $x=r$. To minimise $g_{max}$ for fixed $V,R$, maximise $r\ln(R/r)$: derivative $\ln(R/r)-1=0$.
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
Annual cost against area $a$: $C=P_1+P_2a+P_3/a$. Set $dC/da=0$: $P_2-P_3/a^2=0$.
:::

:::result
The economic area makes the annual charge on the area-dependent capital equal to the annual cost of energy lost: $a=\sqrt{P_3/P_2}$.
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

## Interview questions

**Why are ACSR conductors used?**

:::answer
Aluminium carries the current cheaply and lightly; the steel core gives strength, so spans can be longer. The larger diameter also reduces corona.
:::

**Why is DC used to test long cables?**

:::answer
AC testing would need a very large charging current, so a very large test set.
:::
