# Three-phase circuits

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $V_{ph}$, $V_L$ | phase and line-to-line RMS voltages |
| $I_{ph}$, $I_L$ | phase and line RMS currents |
| $\phi$ | angle of the **phase** impedance |
| $a$ | $1\angle120^\circ$ |
| $N$, $n$ | supply neutral, load star point |

Phase sequence a-b-c (positive) and sinusoidal quantities unless stated.

## The idea first

Three equal sines 120° apart add to zero and deliver **constant** total power. So three wires carry three circuits' worth of power without a return, and motors get a rotating field. When the load is unbalanced that neatness is lost, and either a neutral carries the difference or the star point moves.

## Balanced relations <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

{{fig:star3|Line voltage from two phase voltages.}}

:::derive $V_L=\sqrt3V_{ph}$
1. $V_{ab}=V_{an}-V_{bn}$
2. $=V_{ph}(1-1\angle-120^\circ)$
3. $=V_{ph}(1.5+j0.866)$
4. $=\sqrt3V_{ph}\angle30^\circ$
:::

| | Star | Delta |
|---|---|---|
| Voltage | $V_L=\sqrt3V_{ph}$, $V_L$ leads by $30^\circ$ | $V_L=V_{ph}$ |
| Current | $I_L=I_{ph}$ | $I_L=\sqrt3I_{ph}$, $I_L$ lags by $30^\circ$ |

:::result
$$P=\sqrt3V_LI_L\cos\phi,\quad Q=\sqrt3V_LI_L\sin\phi,\quad S=\sqrt3V_LI_L$$
:::

Balanced impedances: $Z_Y=Z_\Delta/3$. The same three impedances draw 3 times the power in delta. Solve balanced problems with a per-phase star equivalent.

:::derive Why total power is constant
1. $p=\sum v_ki_k$ with angles $0,\mp120^\circ$
2. Each term: $V_{ph}I_{ph}[\cos\phi-\cos(2\omega t-\phi\mp240^\circ)]$
3. The three double-frequency terms are 120° apart
4. Their sum is zero, leaving $3V_{ph}I_{ph}\cos\phi$
:::

## Unbalanced loads

| Load | Method |
|---|---|
| Delta | phase currents from line voltages, then $I_a=I_{ab}-I_{ca}$ |
| Star with neutral (4-wire), ideal neutral | each phase separately; $I_N=I_a+I_b+I_c$ |
| Star without neutral (3-wire) | find the neutral shift first |

### Neutral shift

:::derive Millman's theorem for the star point
1. Phase currents: $(E_k-V_{nN})Y_k$
2. No neutral wire: their sum is zero
3. $\sum E_kY_k=V_{nN}\sum Y_k$
:::

:::result
$$V_{nN}=\frac{E_aY_a+E_bY_b+E_cY_c}{Y_a+Y_b+Y_c},\qquad V_{an}=E_a-V_{nN}$$
:::

{{fig:neutralshift|The load star point moves; line voltages stay.}}

:::trap Exam trigger: broken neutral
In a four-wire supply with unequal loads, a broken neutral raises the voltage on the lightly loaded phases towards line voltage and can burn appliances. This is why the neutral is never fused.
:::

### Phase-sequence indicator

A capacitor in phase a and two equal lamps ($R=X_C$) in b and c, no neutral. The lamp in **b** (the phase that follows the capacitor phase) is much brighter: $V_{bn}=1.50E$, $V_{cn}=0.40E$.

## Faults in a balanced load

| Event (three equal resistors) | Total power becomes |
|---|---|
| star, no neutral, one phase opens | 1/2 |
| star with neutral, one phase opens | 2/3 |
| delta, one resistor opens | 2/3 |
| delta, one line opens | 1/2 |

## Power measurement

- Wattmeters needed: **two** for any three-wire load, balanced or not; three for a four-wire unbalanced load; one for a balanced load with a neutral or artificial star point.

:::derive Two-wattmeter readings, balanced load
1. $W_1$: current $I_a$, voltage $V_{ac}$; angle between them $\phi-30^\circ$
2. $W_2$: current $I_b$, voltage $V_{bc}$; angle $\phi+30^\circ$
3. Readings $V_LI_L\cos(30^\circ\mp\phi)$
4. Add: $\sqrt3V_LI_L\cos\phi$
5. Subtract: $V_LI_L\sin\phi$
:::

:::result
$$P=W_1+W_2,\qquad\tan\phi=\sqrt3\,\frac{W_H-W_L}{W_H+W_L}$$
$W_H=V_LI_L\cos(30^\circ-\phi)$ and $W_L=V_LI_L\cos(30^\circ+\phi)$ for a lagging load. For a leading load the two meters exchange readings.
:::

{{fig:wattmeters|How the two readings vary with the load angle.}}

| pf | Readings |
|---|---|
| 1 | equal |
| 0.866 | one is half the other |
| 0.5 | one is zero |
| below 0.5 | one is negative (reverse a coil and subtract) |
| 0 | equal and opposite |

**Reactive power with one wattmeter:** current coil in line a, pressure coil across b–c. It reads $V_LI_L\sin\phi$, so $Q=\sqrt3\,W$ (balanced load).

## Power-factor improvement

:::result
$$Q_C=P(\tan\phi_1-\tan\phi_2),\qquad C_\Delta=\frac{Q_C}{3\omega V_L^2},\qquad C_Y=\frac{Q_C}{\omega V_L^2}=3C_\Delta$$
:::

Delta connection needs one third of the capacitance, though each capacitor must stand the line voltage.

## Comparison table

| | Single phase | Three phase |
|---|---|---|
| Power | pulsates at $2f$ | constant when balanced |
| Conductor for same power, voltage between conductors and loss | more | less (75% of single phase) |
| Motors | no self-starting field | rotating field |

## Scaling table

| Change | $I_L$ | $P$ |
|---|---|---|
| star load reconnected in delta, same supply | $\times3$ | $\times3$ |
| $V_L$ doubled, same impedance | $\times2$ | $\times4$ |
| all impedances doubled | $\times\tfrac12$ | $\times\tfrac12$ |

## Worked numericals

**1.** <span class="tag">IES 2012</span> A 440 V motor at 0.8 pf takes 25 kW, measured by two wattmeters. Find the readings.

:::answer
$W_1+W_2=25$, $W_1-W_2=25\tan36.87^\circ/\sqrt3=10.83$. So 17.9 kW and 7.1 kW.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). $8+j6$ Ω per phase on 400 V. Power in delta and in star?

:::answer
Delta: $I_{ph}=40$ A, $I_L=69.3$ A, $P=38.4$ kW. Star: 23.1 A, $P=12.8$ kW.
:::

**3.** <span class="tag">GATE</span> Practice. Delta on 400 V: 40 Ω across ab, 80 Ω across bc, ca open. Line currents?

:::answer
$I_{ab}=10\angle0$, $I_{bc}=5\angle-120^\circ$. $I_a=10$ A, $I_b=13.23$ A, $I_c=5$ A.
:::

**4.** <span class="tag">PSC / KSEB</span> Practice. Four-wire, 230 V per phase, resistive loads 10, 5 and 2 A. Neutral current?

:::answer
$10+5a^2+2a=6.5-j2.60$; magnitude 7.0 A.
:::

**5.** <span class="tag">GATE</span> Practice. 230 V per phase, star of 10, 20, 20 Ω, no neutral. Phase voltages of the load?

:::answer
$V_{nN}=230\times0.05/0.2=57.5$ V along $E_a$. $V_{an}=172.5$ V; $V_{bn}=V_{cn}=263.5$ V.
:::

**6.** <span class="tag">IES</span> Practice. In the phase-sequence indicator find $V_{nN}/E$.

:::answer
$(j+a^2+a)/(2+j)=(-1+j)/(2+j)=-0.2+j0.6$.
:::

**7.** <span class="tag">GATE</span> Practice (NAT). Readings are 8 kW and 4 kW. Power factor?

:::answer
$\tan\phi=\sqrt3\times4/12=0.577$, pf 0.866.
:::

**8.** <span class="tag">ISRO</span> Practice. The single wattmeter for reactive power reads 2 kW. $Q$?

:::answer
3.46 kvar.
:::

**9.** <span class="tag">PSC / KSEB</span> Practice. 20 kW at 0.7 pf lagging on 400 V, 50 Hz is corrected to 0.95. Capacitance per phase in delta?

:::answer
$Q_C=20(1.020-0.329)=13.83$ kvar; $C_\Delta=13830/(3\times314.16\times400^2)=91.7$ µF.
:::

## Concept questions

**Why is the neutral current zero in a balanced load but not with harmonics?**

:::answer
Fundamentals are 120° apart and cancel. Triplen harmonics of the three phases are in phase and add.
:::

**Why do two wattmeters work for unbalanced loads?**

:::answer
With three wires $i_c=-(i_a+i_b)$, so $v_ai_a+v_bi_b+v_ci_c=v_{ac}i_a+v_{bc}i_b$.
:::

**Why does the sequence of phases matter?**

:::answer
It sets the direction of the rotating field and hence of motor rotation, and must match for paralleling.
:::

**Why is a neutral not fused?**

:::answer
If it opens, the star point shifts and lightly loaded phases see overvoltage.
:::
