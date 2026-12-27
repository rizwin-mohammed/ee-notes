# Electromagnetics

## Conventions and symbols

| Symbol | Meaning (SI) |
|---|---|
| $\mathbf E,\mathbf D$ | electric field (V/m), flux density (C/m²) |
| $\mathbf H,\mathbf B$ | magnetic field (A/m), flux density (T) |
| $\rho_v,\rho_s,\rho_l$ | volume, surface, line charge density |
| $\mathbf J$, $\mathbf K$ | volume and surface current density |
| $\varepsilon=\varepsilon_0\varepsilon_r$, $\mu=\mu_0\mu_r$, $\sigma$ | permittivity, permeability, conductivity |
| $\gamma=\alpha+j\beta$ | propagation constant |
| $\delta_s$ | skin depth (not a load angle) |
| $\tan\delta_d$ | dielectric loss tangent |

Media are linear and isotropic unless stated. $\varepsilon_0=8.854\times10^{-12}$ F/m, $\mu_0=4\pi\times10^{-7}$ H/m.

## The idea first

Charges are the sources of $\mathbf E$; currents are the sources of $\mathbf H$. A changing field of one kind creates the other, and that mutual creation lets energy travel as a wave with no wire. Symmetry is what makes most exam problems one line: choose a surface or loop on which the field is constant.

## Electrostatics

Starting with **Coulomb's** law and **Gauss's** law.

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

In order: the **Biot–Savart** law, **Ampère's** circuital law and the **Lorentz** force.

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

## Coordinate systems

| | Cartesian $(x,y,z)$ | Cylindrical $(\rho,\phi,z)$ | Spherical $(r,\theta,\phi)$ |
|---|---|---|---|
| Length element | $dx,dy,dz$ | $d\rho,\ \rho\,d\phi,\ dz$ | $dr,\ r\,d\theta,\ r\sin\theta\,d\phi$ |
| Volume | $dx\,dy\,dz$ | $\rho\,d\rho\,d\phi\,dz$ | $r^2\sin\theta\,dr\,d\theta\,d\phi$ |
| Laplacian of $V(\text{radial})$ | $V''$ | $\dfrac1\rho(\rho V')'$ | $\dfrac1{r^2}(r^2V')'$ |

## Field formulas by symmetry

| Source | Field |
|---|---|
| point charge $Q$ | $E=Q/4\pi\varepsilon r^2$ |
| infinite line $\rho_l$ | $E=\rho_l/2\pi\varepsilon\rho$ |
| infinite sheet $\rho_s$ | $E=\rho_s/2\varepsilon$ (independent of distance) |
| charged conducting sphere, radius $a$ | 0 inside, $Q/4\pi\varepsilon r^2$ outside |
| uniformly charged solid sphere | $Qr/4\pi\varepsilon a^3$ inside |
| infinite straight current $I$ | $H=I/2\pi\rho$ |
| finite straight wire | $H=\dfrac I{4\pi\rho}(\cos\theta_1-\cos\theta_2)$ |
| centre of circular loop, radius $a$ | $H=I/2a$; on the axis $\dfrac{Ia^2}{2(a^2+z^2)^{3/2}}$ |
| long solenoid | $H=nI$ inside |
| toroid | $H=NI/2\pi\rho$ inside, 0 outside |

:::derive Poisson and Laplace
1. $\nabla\cdot\mathbf D=\rho_v$
2. $\mathbf D=\varepsilon\mathbf E=-\varepsilon\nabla V$
3. For uniform $\varepsilon$: $\nabla^2V=-\rho_v/\varepsilon$
4. Charge free: $\nabla^2V=0$
5. Uniqueness: one solution fits the boundary values
:::

## Boundary conditions

{{fig:boundary|What is continuous across an interface.}}

$$E_{t1}=E_{t2},\quad D_{n1}-D_{n2}=\rho_s,\quad B_{n1}=B_{n2},\quad H_{t1}-H_{t2}=K$$

With no surface charge the field lines refract as $\tan\theta_1/\tan\theta_2=\varepsilon_1/\varepsilon_2$, angles measured from the normal. At a perfect conductor: $E_t=0$, $D_n=\rho_s$.

:::trap Exam trigger: air gap in a dielectric
$D_n$ is the same, so the field is $\varepsilon_r$ times **larger** in the air void. That is why voids discharge first in cables.
:::

## Forces and inductance

Lorentz: $\mathbf F=Q(\mathbf E+\mathbf u\times\mathbf B)$. On a conductor $\mathbf F=I\,\mathbf l\times\mathbf B$. Parallel wires: $F/l=\mu_0I_1I_2/2\pi d$, attracting for like directions. Magnetic pressure in a gap $B^2/2\mu_0$.

| Geometry | $L$ | $C$ |
|---|---|---|
| coaxial, per metre ($a<b$) | $\dfrac\mu{2\pi}\ln\dfrac ba$ | $\dfrac{2\pi\varepsilon}{\ln(b/a)}$ |
| two-wire, per metre (radius $r$, spacing $D\gg r$), external | $\dfrac\mu\pi\ln\dfrac Dr$ | $\dfrac{\pi\varepsilon}{\ln(D/r)}$ |
| solenoid, length $l$ | $\mu N^2A/l$ | |
| toroid, mean radius $\rho_m$ | $\mu N^2A/2\pi\rho_m$ | |

Internal inductance of a round wire is $\mu/8\pi$ per metre at low frequency. For a lossless line $LC=\mu\varepsilon$ (external $L$).

## Loss tangent and wave regimes

$$\gamma=\sqrt{j\omega\mu(\sigma+j\omega\varepsilon)},\qquad\eta=\sqrt{\frac{j\omega\mu}{\sigma+j\omega\varepsilon}},\qquad\tan\delta_d=\frac\sigma{\omega\varepsilon}$$

| Regime | Test | $\alpha$ | $\beta$ |
|---|---|---|---|
| perfect dielectric | $\sigma=0$ | 0 | $\omega\sqrt{\mu\varepsilon}$ |
| low loss | $\tan\delta_d\ll1$ | $\dfrac\sigma2\sqrt{\mu/\varepsilon}$ | $\omega\sqrt{\mu\varepsilon}$ |
| good conductor | $\tan\delta_d\gg1$ | $\sqrt{\pi f\mu\sigma}$ | same as $\alpha$ |

{{fig:emwave|Attenuation in a lossy medium.}}

Skin depth $\delta_s=1/\alpha$. Poynting vector $\mathbf S=\mathbf E\times\mathbf H$; time average $\tfrac12\mathrm{Re}(\mathbf E\times\mathbf H^*)$ for peak phasors.

## Key points

- $\nabla\cdot D=\rho$, $\nabla\cdot B=0$, $\nabla\times E=-\partial B/\partial t$, $\nabla\times H=J+\partial D/\partial t$.
- Boundary: tangential $E$ and normal $B$ continuous; normal $D$ jumps by surface charge; tangential $H$ by surface current.
- Free space $\eta=377$ Ω; $v=1/\sqrt{\mu\varepsilon}$.
- Skin depth $1/\sqrt{\pi f\mu\sigma}$.
- $\Gamma=(Z_L-Z_0)/(Z_L+Z_0)$; VSWR $(1+\lvert\Gamma\rvert)/(1-\lvert\Gamma\rvert)$.
- Quarter-wave line: $Z_{in}=Z_0^2/Z_L$. Half-wave repeats $Z_L$.

## Coordinate elements

| System | $d\mathbf l$ | $dV$ |
|---|---|---|
| Cylindrical $(\rho,\phi,z)$ | $d\rho\,\hat a_\rho+\rho\,d\phi\,\hat a_\phi+dz\,\hat a_z$ | $\rho\,d\rho\,d\phi\,dz$ |
| Spherical $(r,\theta,\phi)$ | $dr\,\hat a_r+r\,d\theta\,\hat a_\theta+r\sin\theta\,d\phi\,\hat a_\phi$ | $r^2\sin\theta\,dr\,d\theta\,d\phi$ |

## Potential, fields and capacitances

$\mathbf E=\mathbf F/Q$, $\mathbf D=\varepsilon_0\varepsilon_r\mathbf E$ with $\varepsilon_0=8.854\times10^{-12}$ F/m, and $\nabla\cdot\mathbf D=\rho_v$.

$$V_{AB}=-\int_B^A\mathbf E\cdot d\mathbf l,\qquad\text{Poisson }\nabla^2V=-\rho_v/\varepsilon,\qquad\text{Laplace }\nabla^2V=0,\qquad w_e=\tfrac12\mathbf D\cdot\mathbf E$$

**Uniformly charged sphere** (radius $a$, total $Q$): inside $E=\dfrac{Qr}{4\pi\varepsilon_0a^3}$, outside $E=\dfrac{Q}{4\pi\varepsilon_0r^2}$. An infinite sheet gives a field independent of distance.

| Capacitor | $C$ |
|---|---|
| Coaxial, radii $a<b$, length $l$ | $2\pi\varepsilon l/\ln(b/a)$ |
| Concentric spheres | $4\pi\varepsilon ab/(b-a)$ |

:::derive Concentric spheres
1. Gauss: $E=Q/4\pi\varepsilon r^2$ for $a<r<b$
2. $V=\int_a^bE\,dr=\dfrac{Q}{4\pi\varepsilon}\left(\dfrac1a-\dfrac1b\right)$
3. $C=Q/V=\dfrac{4\pi\varepsilon ab}{b-a}$
4. Let $b\to\infty$: isolated sphere $4\pi\varepsilon a$
:::

**Charge-free dielectric boundary:** $\varepsilon_1E_{n1}=\varepsilon_2E_{n2}$, so $\dfrac{\tan\theta_1}{\tan\theta_2}=\dfrac{\varepsilon_1}{\varepsilon_2}$ (angles measured from the normal).

## Magnetics: more results

**Finite straight wire**, distance $\rho$, with $\alpha_1$ and $\alpha_2$ the angles from the current direction to the lines joining the start and the finish of the wire to the point:

$$H=\frac{I}{4\pi\rho}(\cos\alpha_1-\cos\alpha_2)$$

(An infinite wire has $\alpha_1=0$, $\alpha_2=180^\circ$, giving $I/2\pi\rho$.)

**Forces:** $d\mathbf F=I\,d\mathbf l\times\mathbf B$. Between parallel wires $F/l=\dfrac{\mu_0I_1I_2}{2\pi d}$: **attract** for currents in the same direction, repel if opposite. $\mu_0=4\pi\times10^{-7}$ H/m, $w_m=\tfrac12\mathbf B\cdot\mathbf H=B^2/2\mu$.

**Magnetic boundary:** $B_{n1}=B_{n2}$, $H_{t1}-H_{t2}$ equals the surface current $K$. If $K=0$: $\dfrac{\tan\theta_1}{\tan\theta_2}=\dfrac{\mu_1}{\mu_2}$.

| Inductance | $L$ |
|---|---|
| Coaxial cable, external, per metre | $\dfrac{\mu_0}{2\pi}\ln\dfrac ba$ |
| Solid round wire, internal, per metre | $\mu_0\mu_r/8\pi$ |
| Solenoid | $\mu N^2A/l$ |
| Toroid | $\mu N^2A/2\pi R$ |

## Maxwell in integral form, continuity and plane waves

| Law | Integral form | Meaning |
|---|---|---|
| Gauss (electric) | $\oint\mathbf D\cdot d\mathbf S=Q_{enc}$ | flux leaves charges |
| Gauss (magnetic) | $\oint\mathbf B\cdot d\mathbf S=0$ | no monopoles |
| Faraday | $\oint\mathbf E\cdot d\mathbf l=-d\Phi/dt$ | changing B makes E |
| Ampère–Maxwell | $\oint\mathbf H\cdot d\mathbf l=I_c+I_d$ | conduction and displacement current make H |

**Continuity:** $\nabla\cdot\mathbf J=-\partial\rho_v/\partial t$. **Relaxation time** $\tau=\varepsilon/\sigma$.

$$v=\frac{c}{\sqrt{\mu_r\varepsilon_r}},\quad c=3\times10^8\ \text{m/s},\qquad\eta=\eta_0\sqrt{\mu_r/\varepsilon_r},\quad\eta_0=120\pi\approx377\ \Omega$$

Loss tangent $\tan\delta=\sigma/\omega\varepsilon$; a **good conductor** has $\sigma\gg\omega\varepsilon$. Time-average power density $P_{avg}=\tfrac12\text{Re}(\mathbf E\times\mathbf H^*)$, which is $|E_0|^2/2\eta$ in a lossless medium.

## Magnetic circuits <span class="tag">PSC / KSEB</span> <span class="tag">GATE</span>

| Electric circuit | Magnetic circuit |
|---|---|
| EMF (V) | MMF $F=NI$ (ampere-turns) |
| current | flux $\Phi$ (Wb) |
| resistance $\rho l/A$ | reluctance $\mathcal R=l/\mu A$ (A/Wb) |
| conductance | permeance $\mathcal P=1/\mathcal R$ (Wb/A) |
| field $E$ | $H=NI/l$ (A/m) |

:::derive Core with an air gap
1. Same flux passes through iron and gap
2. $NI=H_il_i+H_gl_g$
3. $B_g=B_i$ (no fringing), $H_g=B_g/\mu_0$
4. $NI=\Phi\left(\dfrac{l_i}{\mu_0\mu_rA}+\dfrac{l_g}{\mu_0A}\right)$
:::

- Series parts add reluctances. **Parallel** paths have the same MMF across them and their fluxes add.
- A short gap can have far more reluctance than a long iron path, and holds most of the stored energy.
- **Fringing** spreads the flux at a gap: the effective area increases and the gap reluctance falls. **Leakage** is flux that misses the gap; leakage factor = total flux / useful flux $>1$.
- Unlike resistance, reluctance changes with flux level (saturation) and keeping flux needs no power in it.

**Induced EMF:** *statically induced* (flux through a stationary coil changes: self or mutual, as in a transformer) or *dynamically* (motional) induced, $e=Blv\sin\theta$, as in a generator.

**Hysteresis loop on a graph:** loss per unit volume per cycle = loop area in cm² × (A/m per cm) × (T per cm), in J/m³. Multiply by volume and frequency for watts.

**Magnetic dipole** $m=IA$: far away on the axis $B=\mu_0m/2\pi r^3$, on the equator half of that; the scalar potential $V_m=m\cos\theta/4\pi r^2$ (in amperes).

## Transmission lines (field view) <span class="tag">GATE</span> <span class="tag">IES</span> <span class="tag">ISRO</span>

Per unit length: $R$ (conductor loss), $L$ (magnetic storage), $G$ (dielectric leakage), $C$ (electric storage).

:::derive Line equations
1. $-\dfrac{dV}{dz}=(R+j\omega L)I,\quad-\dfrac{dI}{dz}=(G+j\omega C)V$
2. Differentiate and substitute: $\dfrac{d^2V}{dz^2}=\gamma^2V$
3. $V=V^+e^{-\gamma z}+V^-e^{\gamma z}$
4. $I=(V^+e^{-\gamma z}-V^-e^{\gamma z})/Z_0$
:::

:::result
$$\gamma=\sqrt{(R+j\omega L)(G+j\omega C)}=\alpha+j\beta,\qquad Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}$$
**Lossless:** $\alpha=0$, $\beta=\omega\sqrt{LC}$, $v_p=1/\sqrt{LC}$, $Z_0=\sqrt{L/C}$
**Distortionless:** $R/L=G/C$, giving $\alpha=\sqrt{RG}$, $\beta=\omega\sqrt{LC}$, $Z_0=\sqrt{L/C}$
**Input impedance (lossless):** $Z_{in}=Z_0\dfrac{Z_L+jZ_0\tan\beta l}{Z_0+jZ_L\tan\beta l}$
:::

1 neper = 8.686 dB.

| Load or length | $\Gamma$ | VSWR | $Z_{in}$ |
|---|---|---|---|
| short | $-1$ | $\infty$ | $jZ_0\tan\beta l$ |
| open | $+1$ | $\infty$ | $-jZ_0\cot\beta l$ |
| matched $Z_L=Z_0$ | 0 | 1 | $Z_0$ at any length |
| $l=\lambda/2$ | | | $Z_L$ (repeats) |
| $l=\lambda/4$ | | | $Z_0^2/Z_L$ (inverts) |
| $l=\lambda/8$, short | | | $jZ_0$ |

- $Z_0=\sqrt{Z_{sc}Z_{oc}}$.
- Along the line $Z_{max}=SZ_0$ at a voltage maximum, $Z_{min}=Z_0/S$; adjacent maxima are $\lambda/2$ apart, maximum to minimum $\lambda/4$.
- Power delivered $=P_{inc}(1-\lvert\Gamma\rvert^2)$.
- A short-circuited line shorter than $\lambda/4$ is inductive, an open one capacitive; at $\lambda/4$ the shorted stub behaves as a parallel resonant circuit.
- **Stub matching:** move to the point where the real part of $Y$ equals $Y_0$, then cancel the susceptance with a shorted or open stub. Shorted stubs are preferred (less radiation).
- **Smith chart:** normalised $z=Z/Z_0$; centre = matched; upper half inductive; one full turn $=\lambda/2$; clockwise = towards the generator; a quarter wave turns $z$ into $y$.
- **Switching transient:** the first step launched is $V_sZ_0/(R_s+Z_0)$; it reflects with $\Gamma_L$ at the load and $\Gamma_s$ at the source, each trip taking $l/v_p$.

## Oblique incidence and polarization <span class="tag">GATE</span> <span class="tag">IES</span>

:::result
**Snell:** $\sqrt{\mu_1\varepsilon_1}\sin\theta_i=\sqrt{\mu_2\varepsilon_2}\sin\theta_t$
**Critical angle** ($\varepsilon_1>\varepsilon_2$): $\sin\theta_c=\sqrt{\varepsilon_2/\varepsilon_1}$; beyond it, total internal reflection
**Brewster angle** (parallel polarization only): $\tan\theta_B=\sqrt{\varepsilon_2/\varepsilon_1}$, no reflection
:::

For $E=E_1\cos(\omega t-\beta z)\hat a_x+E_2\cos(\omega t-\beta z+\phi)\hat a_y$: **linear** if $\phi=0$ or $180^\circ$; **circular** if $E_1=E_2$ and $\phi=\pm90^\circ$; otherwise elliptical. For travel along $+z$, $y$ lagging $x$ by $90^\circ$ is right-hand circular (IEEE sense). A circular wave hitting at the Brewster angle reflects as linear.

## Images, multipoles, curvilinear coordinates <span class="tag">GATE</span> <span class="tag">IES</span>

- **Method of images:** a charge $q$ above a grounded conducting plane is replaced by $-q$ at the mirror point (valid only on the charge's side). Force $q^2/16\pi\varepsilon h^2$. Two planes at angle $\theta$ need $360^\circ/\theta-1$ images.
- Potential and field fall as: point charge $1/r$, $1/r^2$; dipole $1/r^2$, $1/r^3$; quadrupole $1/r^3$, $1/r^4$.
- **Continuity:** $\nabla\cdot\mathbf J=-\partial\rho_v/\partial t$. **Conduction = displacement current** when $\sigma=\omega\varepsilon$.

With scale factors $(h_1,h_2,h_3)$: Cartesian $(1,1,1)$, cylindrical $(1,\rho,1)$, spherical $(1,r,r\sin\theta)$.

:::result
$$\nabla V=\sum\frac{1}{h_i}\frac{\partial V}{\partial u_i}\hat a_i,\qquad\nabla\cdot\mathbf A=\frac1{h_1h_2h_3}\left[\frac{\partial(h_2h_3A_1)}{\partial u_1}+\dots\right]$$
**Divergence theorem** $\oint\mathbf A\cdot d\mathbf S=\int\nabla\cdot\mathbf A\,dv$; **Stokes** $\oint\mathbf A\cdot d\mathbf l=\int(\nabla\times\mathbf A)\cdot d\mathbf S$
:::

## Antennas and wave propagation (basics) <span class="tag">IES</span> <span class="tag">ISRO</span>

- Short dipole $R_{rad}=80\pi^2(l/\lambda)^2$ Ω; half-wave dipole 73 Ω, gain 1.64 (2.15 dBi).
- Friis: $P_r=P_tG_tG_r(\lambda/4\pi d)^2$. Aperture $A_e=G\lambda^2/4\pi$.
- Ground wave (low frequency), sky wave (HF, reflected by the ionosphere), space wave (VHF up, line of sight).
- Critical frequency $f_c\approx9\sqrt{N_{max}}$; maximum usable frequency $f_c\sec\phi_i$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| distance doubled: point, line, sheet field | $\times\tfrac14$, $\times\tfrac12$, unchanged |
| turns doubled (same core) | $L\times4$ |
| dielectric slab fills capacitor, battery connected | $C\times\varepsilon_r$, $Q\times\varepsilon_r$, energy $\times\varepsilon_r$ |
| same, battery removed first | $C\times\varepsilon_r$, $V$ and energy $\times1/\varepsilon_r$ |
| frequency $\times4$ in a good conductor | $\delta_s$ halves |

## Practice numericals

**1.** Skin depth of copper ($\sigma=5.8\times10^7$ S/m) at 50 Hz?

:::answer
**Reference equation** (skin depth in a good conductor):
$$\delta_s=\sqrt{\frac{2}{\omega\mu\sigma}}=\frac{1}{\sqrt{\pi f\mu\sigma}}$$
$f$ frequency, $\mu=\mu_0=4\pi\times10^{-7}$ H/m, $\sigma$ conductivity. **Why:** the field decays as $e^{-x/\delta_s}$ into the conductor; $\delta_s$ is the depth at which it has fallen to $1/e$.

1. $\pi f\mu\sigma=\pi\times50\times4\pi\times10^{-7}\times5.8\times10^7=157.08\times1.2566\times10^{-6}\times5.8\times10^7=11\,449$.
2. $\sqrt{11449}=107.0$.
3. $\delta_s=\dfrac1{107.0}=0.00935$ m $=$ **9.35 mm**.
:::

**2.** Wave speed and impedance in a non-magnetic medium with $\varepsilon_r=4$?

:::answer
**Reference equations** (plane wave in a lossless non-magnetic dielectric, $\mu_r=1$):
$$v=\frac{c}{\sqrt{\varepsilon_r}},\qquad\eta=\sqrt{\frac\mu\varepsilon}=\frac{\eta_0}{\sqrt{\varepsilon_r}}=\frac{377}{\sqrt{\varepsilon_r}}$$
1. $v=\dfrac{3\times10^8}{\sqrt4}=$ **1.5 × 10⁸ m/s**.
2. $\eta=\dfrac{377}{2}=$ **188.5 Ω**.
:::

**3.** H at 2 cm from a long wire carrying 10 A?

:::answer
**Reference equation** (Ampère's circuital law for a long straight wire, symmetry gives a constant $H$ on a circle of radius $r$):
$$\oint\vec H\cdot d\vec l=H\,2\pi r=I\ \Rightarrow\ H=\frac{I}{2\pi r}$$
1. $H=\dfrac{10}{2\pi\times0.02}=\dfrac{10}{0.1257}=$ **79.6 A/m** (azimuthal, by the right-hand rule).
2. $B=\mu_0H=100\ \mu$T.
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
**Reference equations** (polarisation):
$$P=Np,\qquad\vec D=\varepsilon_0\vec E+\vec P,\qquad\varepsilon_r=1+\frac{P}{\varepsilon_0E}$$
$N$ dipoles per m³, $p$ the dipole moment (C·m).

1. $P=2\times10^{19}\times1.8\times10^{-27}=$ **3.6 × 10⁻⁸ C/m²**.
2. $\varepsilon_0E=8.854\times10^{-12}\times10^5=8.854\times10^{-7}$ C/m².
3. $\varepsilon_r=1+\dfrac{3.6\times10^{-8}}{8.854\times10^{-7}}=1+0.0407=$ **1.041**.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). Skin depth of copper ($\sigma=5.8\times10^7$ S/m) at 50 Hz.

:::answer
**Reference equation** (skin depth in a good conductor):
$$\delta_s=\sqrt{\frac{2}{\omega\mu\sigma}}=\frac{1}{\sqrt{\pi f\mu\sigma}}$$
$f$ frequency, $\mu=\mu_0=4\pi\times10^{-7}$ H/m, $\sigma$ conductivity. **Why:** the field decays as $e^{-x/\delta_s}$ into the conductor; $\delta_s$ is the depth at which it has fallen to $1/e$.

1. $\pi f\mu\sigma=\pi\times50\times4\pi\times10^{-7}\times5.8\times10^7=157.08\times1.2566\times10^{-6}\times5.8\times10^7=11\,449$.
2. $\sqrt{11449}=107.0$.
3. $\delta_s=\dfrac1{107.0}=0.00935$ m $=$ **9.35 mm**.
:::

**B.** <span class="tag">PSC / KSEB</span> Practice. Force per metre between conductors 0.5 m apart carrying 1000 A each.

:::answer
**Reference equation** (force per unit length between parallel conductors, currents $I_1$ and $I_2$, spacing $d$):
$$\frac Fl=\frac{\mu_0I_1I_2}{2\pi d}=\frac{2\times10^{-7}I_1I_2}{d}$$
**Why.** The field of one conductor at the other is $B=\dfrac{\mu_0I_1}{2\pi d}$, and the force on a length $l$ carrying $I_2$ is $BI_2l$.

1. $\dfrac Fl=\dfrac{2\times10^{-7}\times1000\times1000}{0.5}=\dfrac{0.2}{0.5}=$ **0.4 N/m** (attraction if the currents are in the same direction, repulsion if opposite).
:::

**C.** <span class="tag">GATE</span> Practice (NAT). Coaxial cable $b/a=3$, $\varepsilon_r=2.3$. Find $C$ per metre and $Z_0$.

:::answer
**Reference equations** (coaxial cable, inner radius $a$, outer radius $b$):
$$C=\frac{2\pi\varepsilon_0\varepsilon_r}{\ln(b/a)}\ \text{F/m},\qquad Z_0=\sqrt{\frac LC}=\frac{60}{\sqrt{\varepsilon_r}}\ln\frac ba\ \Omega$$
($L=\dfrac{\mu_0}{2\pi}\ln\dfrac ba$, giving $Z_0=\dfrac{\eta}{2\pi}\ln\dfrac ba$ and $\dfrac{377}{2\pi}=60$.)

1. $\ln3=1.0986$.
2. $C=\dfrac{2\pi\times8.854\times10^{-12}\times2.3}{1.0986}=\dfrac{1.2795\times10^{-10}}{1.0986}=$ **116.5 pF/m**.
3. $Z_0=\dfrac{60\times1.0986}{\sqrt{2.3}}=\dfrac{65.9}{1.5166}=$ **43.5 Ω**.
:::

**D.** <span class="tag">IES</span> Practice. $\mathbf E$ in medium 1 ($\varepsilon_r=1$) makes $60^\circ$ with the normal; medium 2 has $\varepsilon_r=3$. Angle in medium 2?

:::answer
**Reference equation** (boundary condition at a charge-free dielectric interface): tangential $E$ is continuous and normal $D$ is continuous, which gives
$$\frac{\tan\theta_1}{\tan\theta_2}=\frac{\varepsilon_1}{\varepsilon_2}$$
($\theta$ measured from the normal.) **Why.** $E_{t1}=E_{t2}$ and $\varepsilon_1E_{n1}=\varepsilon_2E_{n2}$; dividing, $\tan\theta=\dfrac{E_t}{E_n}$.

1. $\tan\theta_2=\dfrac{\varepsilon_2}{\varepsilon_1}\tan\theta_1=3\times\tan60^\circ=3\times1.732=5.196$.
2. $\theta_2=\tan^{-1}5.196=$ **79.1°**. (The field bends away from the normal in the higher-permittivity medium.)
:::

**E.** <span class="tag">ISRO</span> Practice. A plane wave in free space has $E_{rms}=10$ V/m. Power density?

:::answer
**Reference equations** (plane wave in free space):
$$S=\frac{E_{rms}^2}{\eta_0},\qquad\eta_0=\sqrt{\frac{\mu_0}{\varepsilon_0}}\approx377\ \Omega$$
(the time-average Poynting vector, with $E$ in rms.)

1. $S=\dfrac{10^2}{377}=$ **0.265 W/m²**.
:::

**F.** <span class="tag">GATE</span> Practice. $V=10x^2$ V in a region with $\varepsilon=\varepsilon_0$. Charge density?

:::answer
**Reference equation** (Poisson's equation):
$$\nabla^2V=-\frac{\rho_v}{\varepsilon}\ \Rightarrow\ \rho_v=-\varepsilon\nabla^2V$$
1. $V=10x^2$, so $\dfrac{\partial^2V}{\partial x^2}=20$ and the other derivatives are zero: $\nabla^2V=20$ V/m².
2. $\rho_v=-\varepsilon_0\times20=-8.854\times10^{-12}\times20=-1.77\times10^{-10}$ C/m³ $=$ **−177 pC/m³**.
:::

## Interview questions

**What is the meaning of zero divergence of B?**

:::answer
**Reasoning with Gauss's law.** $\nabla\cdot\vec B=0$ means that the net flux of $\vec B$ out of any closed surface is zero.

1. Whatever flux lines enter a closed surface must also leave it: lines never start or end.
2. In electricity $\nabla\cdot\vec D=\rho_v$: charges are sources and sinks of $\vec D$ lines. The absence of such a source for $\vec B$ means there are **no isolated magnetic charges (monopoles)**; $B$ lines are closed loops (as in a bar magnet: they continue inside from S to N).
3. It also lets us write $\vec B=\nabla\times\vec A$ (the magnetic vector potential).
:::

**Why is there no field inside a conductor in electrostatics?**

:::answer
**Reasoning.**

1. A conductor contains free charges. If an electric field $\vec E$ existed inside, the force $q\vec E$ would drive the charges.
2. The charges move until they have piled up on the surface in a pattern whose field cancels $\vec E$ inside, in a time of about $\dfrac{\varepsilon}{\sigma}\approx10^{-19}$ s for copper.
3. Hence, in electrostatic equilibrium, $\vec E=0$ inside, the conductor is an equipotential, all charge sits on the surface, and the field just outside is normal to the surface ($E=\sigma_s/\varepsilon_0$). This is the principle of shielding.
:::

**Why did Maxwell need the displacement current?**

:::answer
**Reasoning with a charging capacitor.** Ampère's law in the static form is $\oint\vec H\cdot d\vec l=I_{enc}$.

1. Take a loop round a wire feeding a capacitor plate. Surface 1 (a disc cut by the wire) has the conduction current $I$ through it, so $\oint H\,dl=I$.
2. Surface 2 (a bulge that passes between the plates) has no conduction current through it, so the same loop would give $0$. Contradiction.
3. Between the plates the changing electric flux $\dfrac{d\Psi}{dt}=\dfrac{dQ}{dt}=I$. Maxwell added the **displacement current** $I_d=\dfrac{d\Psi}{dt}$, so $\nabla\times\vec H=\vec J+\dfrac{\partial\vec D}{\partial t}$.
4. Now both surfaces give $I$. Taking the divergence also gives $\nabla\cdot\vec J+\dfrac{\partial\rho_v}{\partial t}=0$ (continuity), which the unmodified law violates. The addition also predicts electromagnetic waves.
:::

**Why are transformer cores laminated?**

:::answer
**Reasoning with the loss formula.** A changing flux induces emfs in the core (Faraday), driving **eddy currents**, with loss
$$P_e=k_e\,f^2B_m^2t^2\quad(\text{per unit volume, thin sheet of thickness }t)$$
1. A solid core gives a large cross-sectional loop for the eddy current, with a large induced emf and low resistance, so large current.
2. Laminations (0.3 to 0.5 mm thick, insulated by varnish or oxide) force the current into narrow loops with small emf. The loss falls as $t^2$.
3. Silicon steel also has a high resistivity (to reduce $I$ further). The lamination planes must be parallel to the flux so as not to obstruct it.
:::

**Why does AC resistance exceed DC resistance?**

:::answer
**Reasoning with the skin depth.** At high frequency the current density falls as $J=J_se^{-x/\delta_s}$ with depth $x$.

1. The effective cross-section for the current is only a layer of thickness $\delta_s$ at the surface: area $\approx2\pi r\delta_s$ for a wire of radius $r\gg\delta_s$, instead of $\pi r^2$.
2. $R_{ac}=\dfrac{\rho l}{2\pi r\delta_s}>R_{dc}=\dfrac{\rho l}{\pi r^2}$. The ratio is about $\dfrac{r}{2\delta_s}$.
3. Example: copper at 50 Hz has $\delta_s=9.35$ mm. Conductors above about 15 mm radius suffer a noticeable increase, so large lines use hollow or stranded (Milliken) conductors. At 1 MHz, $\delta_s=0.066$ mm.
:::
