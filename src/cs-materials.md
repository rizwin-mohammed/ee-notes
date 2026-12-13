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
$10(1+0.00393\times55)=12.16$ Ω.
:::

**B.** <span class="tag">IES</span> Practice. $H_0=0.08$ T, $T_c=7.2$ K. Critical field at 4.2 K.

:::answer
$0.08[1-(4.2/7.2)^2]=0.0528$ T.
:::

**C.** <span class="tag">PSC / KSEB</span> Practice. $\tan\delta_d=0.002$, $C=1$ µF at 1 kV, 50 Hz. Dielectric loss.

:::answer
$V^2\omega C\tan\delta_d=10^6\times314\times10^{-6}\times0.002=0.628$ W.
:::

**D.** <span class="tag">ISRO</span> Practice. Hysteresis loop area 200 J/m³ per cycle, 50 Hz, core volume $10^{-3}$ m³.

:::answer
10 W.
:::

**E.** <span class="tag">GATE</span> Practice. Wire of 1.7×10⁻⁸ Ω·m, 100 m, 1 mm². Resistance.

:::answer
1.7 Ω.
:::

**F.** <span class="tag">PSC / KSEB</span> Practice. Temperature limits of classes Y, A, E, B, F, H.

:::answer
90, 105, 120, 130, 155, 180 °C.
:::

**G.** <span class="tag">IES</span> Practice. $\varepsilon_r=5$. Polarisation at $E=10^6$ V/m.

:::answer
$\varepsilon_0(5-1)E=35.4$ µC/m².
:::

**H.** <span class="tag">ISRO</span> Practice. A material has $\mu_r=0.99999$. Class?

:::answer
Diamagnetic.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. Copper with $n=8.5\times10^{28}$ m⁻³ carries 5 A in 1 mm². Drift speed?

:::answer
$J/ne=5\times10^6/(8.5\times10^{28}\times1.6\times10^{-19})=0.37$ mm/s.
:::

## Interview questions

:::answer
- Why is silicon preferred to germanium? Lower leakage, higher temperature, a good oxide.
- Why are ferrites used at high frequency? High resistivity keeps eddy loss low.
- Why are transformer laminations silicon steel? Higher resistivity and less hysteresis loss.
:::

**Why is silicon steel used for cores?**

:::answer
Silicon raises resistivity (less eddy loss) and narrows the loop.
:::

**Why does a ferromagnet lose magnetism above the Curie point?**

:::answer
Thermal agitation overcomes the alignment within domains.
:::

**Why is aluminium used for overhead lines?**

:::answer
It gives more conductance per kilogram and per rupee than copper.
:::

**Why is SF6 a good insulant?**

:::answer
It captures free electrons, stopping avalanches.
:::
