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
