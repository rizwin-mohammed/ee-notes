# Basics: complex power, per unit, load factors

## Instantaneous, real and reactive power

With $v=V_m\sin\omega t$ and $i=I_m\sin(\omega t-\phi)$, and $V,I$ rms:

:::derive Derivation
$$p=vi=\frac{V_mI_m}{2}\left[\cos\phi-\cos(2\omega t-\phi)\right]=VI\cos\phi\,(1-\cos2\omega t)-VI\sin\phi\,\sin2\omega t$$
:::

:::result
$$p(t)=P(1-\cos2\omega t)-Q\sin2\omega t,\qquad P=VI\cos\phi,\quad Q=VI\sin\phi$$
:::

$P$ is the average energy flow. $Q$ is the amplitude of the part that swings back and forth to build up fields.

{{fig:ptriangle|The power triangle for a lagging load.}}

$$S=VI^*=P+jQ,\qquad |S|=\sqrt{P^2+Q^2},\qquad\text{pf}=P/|S|$$

The conjugate makes the angle $\theta_v-\theta_i$, which does not depend on the time reference. An inductor **absorbs** $+Q$; a capacitor **supplies** $Q$.

Balanced three phase: $S=3V_{ph}I_{ph}^*$, $P=\sqrt3V_LI_L\cos\phi$. The total instantaneous power is constant, so motor torque has no double-frequency ripple.

### Power-factor correction

$$Q_c=P(\tan\phi_1-\tan\phi_2),\qquad C_{ph}=\frac{Q_{c,ph}}{\omega V_{ph}^2}$$

A delta bank needs one third of the capacitance of a star bank for the same kvar.

## Per-unit system

Choose $S_B$ (three-phase) and $V_B$ (line-to-line):

$$I_B=\frac{S_B}{\sqrt3V_B},\qquad Z_B=\frac{V_B^2}{S_B}\ \ (\text{kV}^2/\text{MVA}=\Omega)$$

:::result Change of base
$$Z_{new}=Z_{old}\,\frac{S_{B,new}}{S_{B,old}}\left(\frac{V_{B,old}}{V_{B,new}}\right)^2$$
:::

**Why a transformer disappears.** Take base voltages in the turns ratio $n$. Then $Z_{B2}=Z_{B1}/n^2$ and the impedance itself refers as $Z_2=Z_1/n^2$, so $Z_2/Z_{B2}=Z_1/Z_{B1}$.

**Three-winding transformer** (all tests on one MVA base):

$$Z_p=\tfrac12(Z_{ps}+Z_{pt}-Z_{st}),\quad Z_s=\tfrac12(Z_{ps}+Z_{st}-Z_{pt}),\quad Z_t=\tfrac12(Z_{pt}+Z_{st}-Z_{ps})$$

One branch may come out slightly negative. That is only a feature of the star equivalent.

**Off-nominal tap** $a:1$ with series admittance $y$ (tap on side $p$) gives a π circuit: series $y/a$, shunt at $p$ side $y(1-a)/a^2$, shunt at the other side $y(a-1)/a$.

## Load curves and tariff factors

| Factor | Definition | Value |
|---|---|---|
| Load factor | average load / maximum demand | ≤ 1 |
| Demand factor | maximum demand / connected load | ≤ 1 |
| Diversity factor | sum of individual maxima / maximum of the group | ≥ 1 |
| Plant capacity factor | average load / installed capacity | ≤ 1 |
| Plant use factor | energy generated / (capacity × running hours) | ≤ 1 |

A high load factor and high diversity factor both lower the cost per unit.

**Load model (ZIP):** $\;P=P_0\left[a_1(V/V_0)^2+a_2(V/V_0)+a_3\right]$ with $a_1+a_2+a_3=1$ for constant impedance, current and power parts.

## Practice numericals

**1.** Base impedance for 100 MVA, 11 kV?

:::answer
$11^2/100=1.21$ Ω.
:::

**2.** A generator reactance is 0.2 pu on 50 MVA, 11 kV. Find it on 100 MVA, 10 kV.

:::answer
$0.2\times(100/50)\times(11/10)^2=0.484$ pu.
:::

**3.** A 500 kW load at 0.6 lag is to be raised to 0.9 lag. Find the capacitor rating.

:::answer
$Q_c=500(\tan53.13^\circ-\tan25.84^\circ)=500(1.3333-0.4843)=424.5$ kvar.
:::

**4.** A station of 60 MW installed capacity has 40 MW maximum demand and generates 175,200 MWh a year. Find load factor and capacity factor.

:::answer
Average load $=175200/8760=20$ MW. Load factor $=0.5$, capacity factor $=0.333$.
:::

## Interview questions

**Does reactive power do any work?**

:::answer
No net work over a cycle. It still causes current, so it causes $I^2R$ loss and voltage drop and uses up equipment rating.
:::

**Why is three-phase preferred?**

:::answer
Constant instantaneous power, a naturally rotating field, and less conductor material for the same power.
:::
