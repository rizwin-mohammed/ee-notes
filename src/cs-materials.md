# Electrical and electronic materials

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $\rho$, $\sigma$, $\alpha_T$ | resistivity, conductivity, temperature coefficient |
| $\varepsilon_r$, $\tan\delta_d$ | relative permittivity, loss tangent |
| $\mu_r$, $H_c$, $B_r$ | permeability, coercivity, remanence |
| $T_c$, $H_c$ (superconductor) | critical temperature and field |

## The idea first

A material's use follows from how its charges and atomic magnets respond to a field: free to drift (conductor), only able to shift (dielectric), or able to line up together (magnet).

{{fig:polarise|Permittivity falls as slower polarisation mechanisms drop out.}}

{{fig:bh|Hysteresis loop: narrow for cores, wide for permanent magnets.}}

## Conduction

:::derive
1. Drift velocity: $v_d=\mu E$
2. Current density: $J=nqv_d=nq\mu E$
3. Compare with $J=\sigma E$: $\sigma=nq\mu$
4. Electrons and holes both add to the current
5. In equilibrium, generation = recombination, so $np=n_i^2$
:::

:::result
$$J=\sigma E,\qquad\sigma=nq\mu,\qquad\sigma_{semi}=q(n\mu_n+p\mu_p),\qquad np=n_i^2$$
:::

**Matthiessen's rule:** $\rho=\rho_{thermal}+\rho_{impurity}+\rho_{defects}$. Metal resistivity rises with temperature; intrinsic semiconductor resistivity falls, because carrier numbers grow.

**Hall effect:** $V_H=\dfrac{R_HIB}{t}$, $R_H=\pm\dfrac1{nq}$, mobility $\mu=\sigma\lvert R_H\rvert$. The sign gives the carrier type.

**Four-point probe** (current through outer pins, voltage across inner, spacing $s$): thick sample $\rho=2\pi sV/I$; thin sheet of thickness $t$, $\rho=\dfrac{\pi t}{\ln2}\dfrac VI$. It removes contact resistance.

## Dielectrics

$P=\varepsilon_0(\varepsilon_r-1)E$. Polarisation: electronic, ionic, orientational (temperature dependent) and interfacial. As frequency rises the slow ones drop out first. Clausius–Mossotti: $\dfrac{\varepsilon_r-1}{\varepsilon_r+2}=\dfrac{N\alpha}{3\varepsilon_0}$. Loss $=V^2\omega C\tan\delta$.

**Breakdown:** intrinsic (electronic), thermal (heat generated exceeds heat removed), electrochemical, and internal discharge in voids.

**Ferroelectrics** (BaTiO₃, Rochelle salt) keep a polarisation and show a P–E hysteresis loop below the Curie temperature; used in capacitors, memories and transducers. Piezoelectric: stress ↔ charge (quartz).

## Magnetic materials

| Class | Susceptibility | Example |
|---|---|---|
| Diamagnetic | small, negative | copper |
| Paramagnetic | small, positive | aluminium |
| Ferromagnetic | very large | iron |
| Antiferromagnetic | small, peaks at Néel point | MnO |
| Ferrimagnetic | large, high resistivity | ferrites |

Curie–Weiss: $\chi=C/(T-\theta)$. **Soft** materials (CRGO steel, ferrite) have narrow loops for cores; **hard** ones (Alnico, NdFeB) have large coercivity for magnets.

## Superconductors

Zero resistance and flux expulsion (**Meissner effect**) below $T_c$. $H_c(T)=H_0\left[1-(T/T_c)^2\right]$. **Type I** loses superconductivity abruptly at one low critical field; **type II** has two ($H_{c1}$, $H_{c2}$) with a mixed state, and is used for magnets (NbTi, Nb₃Sn).

## Insulation classes

| Class | Y | A | E | B | F | H | C |
|---|---|---|---|---|---|---|---|
| Max °C | 90 | 105 | 120 | 130 | 155 | 180 | above 180 |

## Key points

- Diamagnetic: $\chi<0$. Paramagnetic: small positive. Ferromagnetic: large, above Curie temperature becomes paramagnetic.
- Soft iron, silicon steel: narrow loop (cores). Hard: wide loop (permanent magnets). Ferrites: high resistivity, high frequency.
- Metal resistance rises with temperature; semiconductor and insulator resistance falls.
- Superconductor: zero resistance, Meissner effect, critical temperature, field and current.
- Insulation classes: Y 90, A 105, E 120, B 130, F 155, H 180 °C.

## Magnetic materials and insulation class examples

- **Soft:** silicon steel (CRGO, about 3–4% Si for transformers), permalloy, soft ferrites.
- **Hard:** Alnico, NdFeB, SmCo.

| Class | Max °C | Typical materials |
|---|---|---|
| Y | 90 | cotton, silk, paper, not impregnated |
| A | 105 | the same, impregnated |
| E | 120 | wire enamels, epoxy resins |
| B | 130 | mica, glass fibre, asbestos with organic binder |
| F | 155 | mica, glass fibre with better synthetic binder |
| H | 180 | silicone elastomer, mica or glass with silicone resin |
| C | above 180 | mica, porcelain, glass, quartz, PTFE |

## Bonding, crystal structure and defects <span class="tag">IES</span> <span class="tag">ISRO</span> <span class="tag">PSC / KSEB</span>

| Bond | Nature | Typical properties |
|---|---|---|
| ionic | electron transfer, non-directional | hard, brittle, insulator as solid (NaCl) |
| covalent | electron sharing, **directional** | very hard, high melting (diamond, Si, Ge) |
| metallic | electron gas, non-directional | conducts, ductile, lustrous |
| van der Waals | weak dipole attraction | soft, low melting |

| Unit cell | atoms per cell | coordination number | radius | packing factor | examples |
|---|---|---|---|---|---|
| simple cubic | 1 | 6 | $a/2$ | 0.52 | Po |
| BCC | 2 | 8 | $\sqrt3a/4$ | 0.68 | α-Fe, W, Cr |
| FCC (cubic close packed) | 4 | 12 | $\sqrt2a/4$ | 0.74 | Cu, Al, Ag, Au, Ni, γ-Fe |
| HCP | 6 | 12 | $a/2$ | 0.74 | Mg, Zn |
| diamond cubic | 8 | 4 | $\sqrt3a/8$ | 0.34 | C, Si, Ge |

**Defects.** Point: vacancy, interstitial, substitutional impurity; **Schottky** = a cation–anion pair missing (density falls); **Frenkel** = an ion moved to an interstitial site (density unchanged). Line: dislocation. Surface: grain boundary.

## Polarization in detail <span class="tag">IES</span> <span class="tag">GATE</span>

| Mechanism | Cause | Temperature | Effective up to about |
|---|---|---|---|
| electronic | electron cloud shifts from nucleus, $\alpha_e=4\pi\varepsilon_0R^3$ | independent | $10^{15}$ Hz (optical) |
| ionic | ions displaced | nearly independent | $10^{13}$ Hz (infrared) |
| orientational | permanent dipoles turn, $\alpha_o=p^2/3kT$ | $\propto1/T$ | radio to microwave |
| space charge | charge piles up at interfaces | rises | power and audio frequencies |

- $\varepsilon_r$ therefore **falls in steps** as frequency rises.
- **Piezoelectric:** stress gives charge, and field gives strain (quartz). **Pyroelectric:** temperature change gives charge. **Ferroelectric:** spontaneous polarization reversible by a field, with hysteresis and a Curie temperature (BaTiO₃). Every ferroelectric is pyroelectric, and every pyroelectric is piezoelectric.
- Quartz resonator $Q$: about $10^4$ to $10^6$.

## Magnetism: moments, anisotropy, alloys <span class="tag">IES</span>

- **Bohr magneton** $\mu_B=\dfrac{eh}{4\pi m}=9.27\times10^{-24}$ A·m². A transition ion's moment in $\mu_B$ (spin only) is about its number of unpaired 3d electrons: Fe²⁺ 4, Fe³⁺ 5, Co²⁺ 3, Ni²⁺ 2.
- Ferromagnetism of Fe, Co, Ni needs exchange interaction favouring parallel spins (ratio of atom spacing to 3d orbit diameter above about 1.5).
- **Anisotropy:** easy axes are ⟨100⟩ in iron, ⟨111⟩ in nickel. **Magnetostriction:** dimension changes on magnetising; the source of transformer hum.
- Ferrite $MO\cdot Fe_2O_3$ (inverse spinel, high resistivity, so low eddy loss at high frequency); garnets for microwave use.

| Material | Use |
|---|---|
| silicon steel (to about 4–5 % Si) | power transformers and machines: higher resistivity, less hysteresis and ageing; more brittle |
| Ni–Fe: permalloy, mumetal, supermalloy | very high permeability: instrument transformers, shields |
| invar (36 % Ni) | very low thermal expansion |
| alnico, hard ferrite, NdFeB | permanent magnets |

## Conductors, solders and insulating oil <span class="tag">PSC / KSEB</span>

- **Wiedemann–Franz:** $K/\sigma T=$ constant $\approx2.45\times10^{-8}$ W·Ω/K².
- Relaxation time $\tau$: drift velocity $v_d=eE\tau/m$, mean free path $\lambda=v\tau$.
- Phosphor bronze: springs, brush holders. Soft solder: tin–lead (lead-free now tin based), below about 450 °C; hard solder or brazing above it.
- Transformer oil: insulates **and** cools; wants high breakdown strength, high flash point, low viscosity, low pour point. Moisture cuts breakdown strength; silica gel in the breather dries the air. **Askarels** (PCBs) are non-flammable but toxic and banned in new equipment.

## Scaling and proportionality

| Change | Effect |
|---|---|
| metal heated | resistivity rises, roughly linearly |
| semiconductor heated | resistivity falls |
| 8–10 °C above class temperature | insulation life roughly halved |
| superconductor $H_c$ | $H_0[1-(T/T_c)^2]$ |

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). Copper winding 10 Ω at 20 °C, $\alpha_{20}=0.00393$. At 75 °C?

:::answer
**Reference equation** (resistance–temperature law of a metal, linearised about the reference temperature $T_0$):
$$R_T=R_{T_0}\left[1+\alpha_{T_0}(T-T_0)\right]$$
$\alpha_{T_0}$ is the temperature coefficient **at** $T_0$ (per °C).

1. $T-T_0=75-20=55$ °C.
2. $\alpha\Delta T=0.00393\times55=0.2162$.
3. $R_{75}=10\times1.2162=$ **12.16 Ω**.
:::

**B.** <span class="tag">IES</span> Practice. $H_0=0.08$ T, $T_c=7.2$ K. Critical field at 4.2 K.

:::answer
**Reference equation** (parabolic temperature law of the critical field of a superconductor):
$$H_c(T)=H_0\left[1-\left(\frac T{T_c}\right)^2\right]$$
1. $\dfrac T{T_c}=\dfrac{4.2}{7.2}=0.5833$; squared $=0.3403$.
2. $1-0.3403=0.6597$.
3. $H_c=0.08\times0.6597=$ **0.0528 T**.
4. At $T=T_c$ the field is zero; at $T=0$ it is $H_0$.
:::

**C.** <span class="tag">PSC / KSEB</span> Practice. $\tan\delta_d=0.002$, $C=1$ µF at 1 kV, 50 Hz. Dielectric loss.

:::answer
**Reference equations** (a lossy capacitor is an ideal $C$ in parallel with a loss resistance; the loss angle $\delta_d$ is the angle by which the current falls short of $90^\circ$ lead):
$$P_d=VI\cos\varphi=VI_C\tan\delta_d=V^2\omega C\tan\delta_d$$
**Why.** $I_C=V\omega C$ and the loss component is $I_R=I_C\tan\delta_d$, so $P=VI_R$.

1. $\omega=2\pi\times50=314.16$ rad/s.
2. $V^2=(10^3)^2=10^6$ V².
3. $P_d=10^6\times314.16\times10^{-6}\times0.002=$ **0.628 W**.
:::

**D.** <span class="tag">ISRO</span> Practice. Hysteresis loop area 200 J/m³ per cycle, 50 Hz, core volume $10^{-3}$ m³.

:::answer
**Reference equation** (hysteresis loss = loop area × frequency × volume):
$$P_h=W_h\,f\,\mathrm{Vol}$$
$W_h$ in J/m³ per cycle is the area of the $B$–$H$ loop. **Why.** Each cycle dissipates $W_h$ in every cubic metre.

1. $P_h=200\times50\times10^{-3}=$ **10 W**.
:::

**E.** <span class="tag">GATE</span> Practice. Wire of 1.7×10⁻⁸ Ω·m, 100 m, 1 mm². Resistance.

:::answer
**Reference equation:**
$$R=\frac{\rho\,l}{A}$$
1. $A=1\ \text{mm}^2=1\times10^{-6}$ m².
2. $R=\dfrac{1.7\times10^{-8}\times100}{10^{-6}}=$ **1.7 Ω**.
:::

**F.** <span class="tag">PSC / KSEB</span> Practice. Temperature limits of classes Y, A, E, B, F, H.

:::answer
**Reference (IEC insulation classes**, the maximum continuous operating temperature, set by the life of the insulation):

| Class | Y | A | E | B | F | H |
|---|---|---|---|---|---|---|
| Limit (°C) | 90 | 105 | 120 | 130 | 155 | 180 |

**Why it matters.** Insulation life roughly halves for every 8 to 10 °C above the limit (the Montsinger rule). Typical materials: Y cotton, silk and paper (unimpregnated); A impregnated paper; B mica, glass fibre with resin; F, H silicone resins, glass and mica.
:::

**G.** <span class="tag">IES</span> Practice. $\varepsilon_r=5$. Polarisation at $E=10^6$ V/m.

:::answer
**Reference equations** (dielectric polarisation):
$$\vec P=\varepsilon_0\chi_e\vec E=\varepsilon_0(\varepsilon_r-1)\vec E,\qquad\vec D=\varepsilon_0\vec E+\vec P$$
1. $\varepsilon_r-1=5-1=4$.
2. $P=8.854\times10^{-12}\times4\times10^6=3.54\times10^{-5}$ C/m² $=$ **35.4 µC/m²**.
:::

**H.** <span class="tag">ISRO</span> Practice. A material has $\mu_r=0.99999$. Class?

:::answer
**Reference** (classification by $\mu_r$):

| $\mu_r$ | Class |
|---|---|
| slightly less than 1 | diamagnetic |
| slightly more than 1 | paramagnetic |
| much greater than 1 | ferromagnetic |

1. $\mu_r=0.99999<1$ (susceptibility $\chi_m=\mu_r-1=-10^{-5}$, negative): **diamagnetic**. The field is slightly expelled from the material (as in copper, bismuth and, in the extreme, a superconductor with $\mu_r=0$).
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. Copper with $n=8.5\times10^{28}$ m⁻³ carries 5 A in 1 mm². Drift speed?

:::answer
**Reference equation** (drift speed, from $J=nqv_d$ and $J=I/A$):
$$v_d=\frac{J}{nq}=\frac{I}{nqA}$$
1. $J=\dfrac{5}{10^{-6}}=5\times10^6$ A/m².
2. $nq=8.5\times10^{28}\times1.6\times10^{-19}=1.36\times10^{10}$ C/m³.
3. $v_d=\dfrac{5\times10^6}{1.36\times10^{10}}=3.7\times10^{-4}$ m/s $=$ **0.37 mm/s**.
4. The drift is tiny, yet the signal moves at nearly the speed of light because the field propagates along the wire.
:::

## Interview questions

:::answer
- **Why is silicon preferred to germanium?** The saturation current is proportional to $n_i^2$ and $n_i$ is much smaller in Si ($1.5\times10^{10}$ against $2.4\times10^{13}$ cm⁻³), so the leakage is lower. The wider gap (1.12 against 0.67 eV) lets it work to about 150 °C (Ge about 75 °C). Its stable native oxide SiO₂ allows planar processing and MOS devices.
- **Why are ferrites used at high frequency?** The eddy-current loss is $\propto f^2B^2/\rho$, and ferrites are ceramic with a very high resistivity ($10^2$ to $10^{6}$ Ω·m, against $5\times10^{-7}$ Ω·m for steel), so the loss stays small.
- **Why are transformer laminations of silicon steel?** About 3 % Si raises the resistivity (less eddy loss, $\propto1/\rho$) and narrows the hysteresis loop (less hysteresis loss), at the cost of some brittleness.
:::

**Why is silicon steel used for cores?**

:::answer
**Reasoning with the loss formulas.**
$$P_e\propto\frac{f^2B_m^2t^2}{\rho},\qquad P_h=\eta f B_m^{1.6}\ (\text{Steinmetz})$$
1. Silicon (up to about 4 %) dissolved in iron raises the resistivity $\rho$ three to four times, cutting the eddy-current loss.
2. It also narrows the $B$–$H$ loop (low coercivity), reducing $P_h$.
3. Too much silicon makes the sheet brittle, so about 3 to 4 % is used. Grain-oriented steel (CRGO) adds low loss along the rolling direction.
:::

**Why does a ferromagnet lose magnetism above the Curie point?**

:::answer
**Reasoning with the Curie–Weiss law.** A ferromagnet has domains whose spins are aligned by the exchange interaction.

1. Heating adds thermal agitation of energy $\approx kT$.
2. At the **Curie temperature** $T_C$ the thermal energy overcomes the exchange energy, the alignment inside domains is lost, and the material becomes paramagnetic.
3. Above $T_C$, $\chi=\dfrac{C}{T-T_C}$ (Curie–Weiss). For iron $T_C=770$ °C, nickel 358 °C. Magnetisation returns on cooling.
:::

**Why is aluminium used for overhead lines?**

:::answer
**Reasoning with the numbers.** Compare copper and aluminium for a line of the same resistance $R=\rho l/A$.

1. The resistivity of Al is $2.8\times10^{-8}$ against $1.7\times10^{-8}$ Ω·m for Cu: Al needs an area $\dfrac{2.8}{1.7}=1.65$ times larger.
2. The density of Al is 2.7 against 8.9 g/cm³, so the mass of Al is $1.65\times\dfrac{2.7}{8.9}\approx0.5$ of that of Cu: **half the weight**, and the cost per unit conductance is lower.
3. Lighter conductors give longer spans and lighter towers. The larger diameter also reduces corona. Steel strands (ACSR) give the tensile strength.
:::

**Why is SF6 a good insulant?**

:::answer
**Reasoning with the breakdown process.** Breakdown of a gas is an avalanche: a free electron gains energy in the field, ionises molecules and releases more electrons.

1. SF₆ is **electronegative**: its molecules attach free electrons, forming heavy, slow negative ions, $\text{SF}_6+e\to\text{SF}_6^-$.
2. The electrons are removed before they can gain enough energy to ionise, so the avalanche is stopped.
3. Result: a dielectric strength about 2.5 times that of air at the same pressure, and good arc-quenching (it re-forms quickly after the arc), which is why it is used in circuit-breakers and GIS. It is a strong greenhouse gas, so it must be handled and recovered with care.
:::
