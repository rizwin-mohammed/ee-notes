# Electromagnetics

## Electrostatics

$$\mathbf F=\frac{Q_1Q_2}{4\pi\varepsilon r^2}\hat r,\quad\oint\mathbf D\cdot d\mathbf S=Q_{enc},\quad\mathbf E=-\nabla V,\quad\nabla^2V=-\frac{\rho_v}{\varepsilon}$$

| Source | Field |
|---|---|
| Point charge | $Q/4\pi\varepsilon r^2$ |
| Infinite line | $\rho_l/2\pi\varepsilon\rho$ |
| Infinite sheet | $\rho_s/2\varepsilon$ |
| Sphere, uniform volume charge, inside | $\rho r/3\varepsilon$ |

:::derive Capacitance recipe
1. Assume charges $+Q$ and $-Q$
2. Find $E$ by Gauss's law
3. Integrate: $V=\int E\,dl$
4. Divide: $C=Q/V$
:::

Parallel plate $\varepsilon A/d$; coaxial $2\pi\varepsilon/\ln(b/a)$ per metre; isolated sphere $4\pi\varepsilon a$. Energy $\tfrac12CV^2$, density $\tfrac12\varepsilon E^2$.

**Boundary conditions:** $E_{t1}=E_{t2}$, $D_{n1}-D_{n2}=\rho_s$; $H_{t1}-H_{t2}=K$, $B_{n1}=B_{n2}$.

## Magnetostatics

$$d\mathbf H=\frac{I\,d\mathbf l\times\hat r}{4\pi r^2},\qquad\oint\mathbf H\cdot d\mathbf l=I_{enc},\qquad\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)$$

| Geometry | H |
|---|---|
| Long wire | $I/2\pi\rho$ |
| Centre of circular loop | $I/2a$ |
| Long solenoid | $NI/l$ |
| Toroid | $NI/2\pi r$ |
| Infinite current sheet | $K/2$ |

Energy density $\tfrac12\mu H^2$. Reluctance $\mathcal R=l/\mu A$, flux $=NI/\mathcal R$.

## Maxwell's equations

| Differential | Meaning |
|---|---|
| $\nabla\cdot\mathbf D=\rho_v$ | Gauss |
| $\nabla\cdot\mathbf B=0$ | no magnetic monopole |
| $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$ | Faraday |
| $\nabla\times\mathbf H=\mathbf J+\partial\mathbf D/\partial t$ | Ampère–Maxwell |

:::derive Why displacement current
1. Identity: $\nabla\cdot(\nabla\times\mathbf H)=0$ always
2. If $\nabla\times\mathbf H=\mathbf J$ only, then $\nabla\cdot\mathbf J=0$
3. But continuity says $\nabla\cdot\mathbf J=-\partial\rho/\partial t$
4. Contradiction when charge changes
5. Adding $\partial\mathbf D/\partial t$ removes it
:::

## Waves

:::derive Wave equation
1. Faraday: $\nabla\times\mathbf E=-\mu\,\partial\mathbf H/\partial t$
2. Curl both sides: $\nabla\times\nabla\times\mathbf E=-\mu\,\partial(\nabla\times\mathbf H)/\partial t$
3. Source free: $\nabla\times\mathbf H=\varepsilon\,\partial\mathbf E/\partial t$
4. Identity, with $\nabla\cdot\mathbf E=0$: left side $=-\nabla^2\mathbf E$
5. Result: $\nabla^2\mathbf E=\mu\varepsilon\,\partial^2\mathbf E/\partial t^2$
:::

:::result
$$v=\frac1{\sqrt{\mu\varepsilon}},\qquad\eta=\sqrt{\mu/\varepsilon}\approx377\ \Omega\text{ in free space},\qquad\mathbf P=\mathbf E\times\mathbf H$$
:::

Lossy medium: $\gamma=\sqrt{j\omega\mu(\sigma+j\omega\varepsilon)}$. Good conductor: skin depth $\delta=1/\sqrt{\pi f\mu\sigma}$. Reflection at normal incidence $\Gamma=\dfrac{\eta_2-\eta_1}{\eta_2+\eta_1}$.

## Key points

- $\nabla\cdot D=\rho$, $\nabla\cdot B=0$, $\nabla\times E=-\partial B/\partial t$, $\nabla\times H=J+\partial D/\partial t$.
- Boundary: tangential $E$ and normal $B$ continuous; normal $D$ jumps by surface charge; tangential $H$ by surface current.
- Free space $\eta=377$ Ω; $v=1/\sqrt{\mu\varepsilon}$.
- Skin depth $1/\sqrt{\pi f\mu\sigma}$.
- $\Gamma=(Z_L-Z_0)/(Z_L+Z_0)$; VSWR $(1+\lvert\Gamma\rvert)/(1-\lvert\Gamma\rvert)$.
- Quarter-wave line: $Z_{in}=Z_0^2/Z_L$. Half-wave repeats $Z_L$.

## Practice numericals

**1.** Skin depth of copper ($\sigma=5.8\times10^7$ S/m) at 50 Hz?

:::answer
$1/\sqrt{\pi(50)(4\pi\times10^{-7})(5.8\times10^7)}=9.35$ mm.
:::

**2.** Wave speed and impedance in a non-magnetic medium with $\varepsilon_r=4$?

:::answer
$1.5\times10^8$ m/s, 188.5 Ω.
:::

**3.** H at 2 cm from a long wire carrying 10 A?

:::answer
$10/(2\pi\times0.02)=79.6$ A/m.
:::

## Lossy media

$$\eta=\sqrt{\frac{j\omega\mu}{\sigma+j\omega\varepsilon}},\qquad\gamma=\sqrt{j\omega\mu(\sigma+j\omega\varepsilon)}$$

:::derive
1. $\gamma^2=j\omega\mu(\sigma+j\omega\varepsilon)$
2. Rewrite: $\gamma^2=-\omega^2\mu\varepsilon\left(1-j\dfrac{\sigma}{\omega\varepsilon}\right)$
3. Small $\sigma/\omega\varepsilon$: use $\sqrt{1-jx}\approx1-jx/2$
4. Then $\gamma\approx j\omega\sqrt{\mu\varepsilon}+\dfrac\sigma2\sqrt{\mu/\varepsilon}$
5. Large $\sigma/\omega\varepsilon$: $\gamma\approx\sqrt{j\omega\mu\sigma}$
6. So $\gamma=(1+j)\sqrt{\pi f\mu\sigma}$
:::

:::result
- Loss tangent $\sigma/\omega\varepsilon$.
- Poor conductor ($\sigma\ll\omega\varepsilon$): $\alpha\approx\dfrac\sigma2\sqrt{\mu/\varepsilon}$.
- Good conductor: $\alpha=\beta=\sqrt{\pi f\mu\sigma}$, $\delta=1/\alpha$, $\eta$ at 45°.
:::

## Past exam questions (worked)

<span class="tag">IES 2012</span> A dielectric has $2\times10^{19}$ polar molecules/m³ of dipole moment $1.8\times10^{-27}$ C·m, all aligned by $E=10^5$ V/m. Find P and $\varepsilon_r$.

:::answer
$P=Np=3.6\times10^{-8}$ C/m². $\varepsilon_r=1+P/\varepsilon_0E=1.041$.
:::

## Interview questions

**What is the meaning of zero divergence of B?**

:::answer
Flux lines close on themselves; there are no isolated magnetic poles.
:::
