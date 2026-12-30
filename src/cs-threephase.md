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

- In a four-wire supply with unequal loads, a broken neutral raises the voltage on the lightly loaded phases towards line voltage and can burn appliances.
- This is why the neutral is never fused.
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

- $W_H=V_LI_L\cos(30^\circ-\phi)$ and $W_L=V_LI_L\cos(30^\circ+\phi)$ for a lagging load.
- For a leading load the two meters exchange readings.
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
**Reference equations** (two-wattmeter method, balanced load, lagging):
$$W_1+W_2=P,\qquad W_1-W_2=\frac{Q}{\sqrt3}=\frac{P\tan\phi}{\sqrt3}$$
**Why.** $W_1=V_LI_L\cos(30^\circ-\phi)$, $W_2=V_LI_L\cos(30^\circ+\phi)$; the sum is $\sqrt3V_LI_L\cos\phi=P$ and the difference is $V_LI_L\sin\phi=Q/\sqrt3$.

1. $\cos\phi=0.8$, so $\phi=36.87^\circ$, $\tan\phi=0.75$.
2. $W_1+W_2=25$ kW.
3. $W_1-W_2=\dfrac{25\times0.75}{\sqrt3}=\dfrac{18.75}{1.732}=10.83$ kW.
4. $W_1=\dfrac{25+10.83}{2}=$ **17.9 kW**, $W_2=\dfrac{25-10.83}{2}=$ **7.1 kW**.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). $8+j6$ Ω per phase on 400 V. Power in delta and in star?

:::answer
**Reference equations** ($Z_{ph}=8+j6$, $\lvert Z\rvert=10$ Ω, $R=8$ Ω, $V_L=400$ V):

- Delta: $V_{ph}=V_L$, $I_{ph}=\dfrac{V_{ph}}{\lvert Z\rvert}$, $I_L=\sqrt3I_{ph}$, $P=3I_{ph}^2R$.
- Star: $V_{ph}=\dfrac{V_L}{\sqrt3}$, $I_L=I_{ph}$, $P=3I_{ph}^2R$.

**Delta.**

1. $I_{ph}=\dfrac{400}{10}=40$ A, $I_L=1.732\times40=69.3$ A.
2. $P=3\times40^2\times8=$ **38 400 W (38.4 kW)**.

**Star.**

3. $V_{ph}=\dfrac{400}{1.732}=230.9$ V, $I_{ph}=I_L=\dfrac{230.9}{10}=23.1$ A.
4. $P=3\times23.1^2\times8=$ **12 800 W (12.8 kW)**.
5. Delta power is three times the star power for the same load impedance.
:::

**3.** <span class="tag">GATE</span> Practice. Delta on 400 V: 40 Ω across ab, 80 Ω across bc, ca open. Line currents?

:::answer
**Reference equations** (delta, line current = difference of phase currents; $V_{ab}$ as reference, phase sequence $abc$):
$$I_a=I_{ab}-I_{ca},\quad I_b=I_{bc}-I_{ab},\quad I_c=I_{ca}-I_{bc}$$
1. $I_{ab}=\dfrac{400\angle0^\circ}{40}=10\angle0^\circ$ A. $I_{bc}=\dfrac{400\angle-120^\circ}{80}=5\angle-120^\circ=-2.5-j4.33$ A. $I_{ca}=0$ (open).
2. $I_a=10-0=$ **10 A**.
3. $I_b=I_{bc}-I_{ab}=(-2.5-j4.33)-10=-12.5-j4.33$, magnitude $\sqrt{156.25+18.75}=$ **13.23 A**.
4. $I_c=0-I_{bc}=2.5+j4.33$, magnitude **5 A**.
5. Check: $I_a+I_b+I_c=10-12.5+2.5+j(-4.33+4.33)=0$ ✓.
:::

**4.** <span class="tag">PSC / KSEB</span> Practice. Four-wire, 230 V per phase, resistive loads 10, 5 and 2 A. Neutral current?

:::answer
**Reference equation** (four-wire star, neutral current is the phasor sum of the line currents):
$$\vec I_N=\vec I_a+\vec I_b+\vec I_c,\qquad\vec I_b=I_b\angle-120^\circ=a^2I_b,\ \ \vec I_c=I_c\angle+120^\circ=aI_c$$
Resistive loads, so each current is in phase with its own phase voltage.

1. $\vec I_a=10$, $\vec I_b=5(-0.5-j0.866)=-2.5-j4.33$, $\vec I_c=2(-0.5+j0.866)=-1+j1.732$.
2. $\vec I_N=10-2.5-1+j(-4.33+1.732)=6.5-j2.60$ A.
3. $\lvert I_N\rvert=\sqrt{6.5^2+2.6^2}=\sqrt{42.25+6.76}=\sqrt{49.0}=$ **7.0 A**.
:::

**5.** <span class="tag">GATE</span> Practice. 230 V per phase, star of 10, 20, 20 Ω, no neutral. Phase voltages of the load?

:::answer
**Reference equation** (unbalanced star load without neutral; Millman's theorem for the neutral shift $V_{nN}$ of the load star point $n$ from the source neutral $N$):
$$V_{nN}=\frac{E_aY_a+E_bY_b+E_cY_c}{Y_a+Y_b+Y_c}$$
1. $Y_a=\dfrac1{10}=0.1$ S, $Y_b=Y_c=\dfrac1{20}=0.05$ S, so $\Sigma Y=0.2$ S.
2. $E_a=230$, $E_b=230a^2$, $E_c=230a$. $\Sigma EY=230\,(0.1+0.05a^2+0.05a)=230\,(0.1+0.05(a^2+a))=230\,(0.1-0.05)=11.5$.
3. $V_{nN}=\dfrac{11.5}{0.2}=57.5$ V, in phase with $E_a$.
4. $V_{an}=E_a-V_{nN}=230-57.5=$ **172.5 V**.
5. $V_{bn}=E_b-V_{nN}=230(-0.5-j0.866)-57.5=-172.5-j199.2$, magnitude $\sqrt{172.5^2+199.2^2}=$ **263.5 V**, and $V_{cn}$ the same.
6. The lightly loaded phases (20 Ω) get the higher voltage: the lamps in them can burn out.
:::

**6.** <span class="tag">IES</span> Practice. In the phase-sequence indicator find $V_{nN}/E$.

:::answer
**Reference equation** (phase sequence indicator: a capacitor in phase $a$ and two equal lamps in $b$ and $c$, with $R=\dfrac1{\omega C}$). In admittance units where $Y_a=j$ (capacitor) and $Y_b=Y_c=1$ (lamps):
$$\frac{V_{nN}}{E}=\frac{Y_a+Y_ba^2+Y_ca}{Y_a+Y_b+Y_c}$$
1. Numerator: $j+a^2+a=j-1$ (using $a+a^2=-1$).
2. Denominator: $j+1+1=2+j$.
3. $\dfrac{V_{nN}}{E}=\dfrac{-1+j}{2+j}=\dfrac{(-1+j)(2-j)}{(2+j)(2-j)}=\dfrac{-2+j+2j-j^2}{5}=\dfrac{-1+3j}{5}=$ **−0.2 + j0.6**.
4. The lamp in phase $b$ then has $V_{bn}=Ea^2-V_{nN}$, whose magnitude is larger than that of the lamp in phase $c$ (for sequence $abc$), so the brighter lamp tells the sequence.
:::

**7.** <span class="tag">GATE</span> Practice (NAT). Readings are 8 kW and 4 kW. Power factor?

:::answer
**Reference equation** (two-wattmeter method):
$$\tan\phi=\sqrt3\,\frac{W_1-W_2}{W_1+W_2}$$
1. $W_1+W_2=12$ kW, $W_1-W_2=4$ kW.
2. $\tan\phi=\sqrt3\times\dfrac{4}{12}=0.5774$, so $\phi=30^\circ$.
3. pf $=\cos30^\circ=$ **0.866** (lagging if the larger reading is on the leading-phase wattmeter side, i.e. for an inductive load).
:::

**8.** <span class="tag">ISRO</span> Practice. The single wattmeter for reactive power reads 2 kW. $Q$?

:::answer
**Reference equation** (one wattmeter for $Q$: connect its current coil in one line, e.g. $a$, and its pressure coil across the other two lines, $b$ and $c$; it reads $V_{bc}I_a\cos(90^\circ-\phi)=V_LI_L\sin\phi$):
$$Q_{3\phi}=\sqrt3\times W$$
1. $W=V_LI_L\sin\phi=2$ kW.
2. $Q=\sqrt3V_LI_L\sin\phi=\sqrt3\times2=$ **3.46 kvar**.
:::

**9.** <span class="tag">PSC / KSEB</span> Practice. 20 kW at 0.7 pf lagging on 400 V, 50 Hz is corrected to 0.95. Capacitance per phase in delta?

:::answer
**Reference equations:**
$$Q_C=P(\tan\phi_1-\tan\phi_2),\qquad C_\Delta=\frac{Q_C}{3\,\omega\,V_L^2}\quad(\text{delta bank: each capacitor sees }V_L)$$
1. $\cos\phi_1=0.7$: $\phi_1=45.57^\circ$, $\tan\phi_1=1.0202$. $\cos\phi_2=0.95$: $\phi_2=18.19^\circ$, $\tan\phi_2=0.3287$.
2. $Q_C=20\times(1.0202-0.3287)=20\times0.6915=$ **13.83 kvar**.
3. $\omega=2\pi\times50=314.16$ rad/s.
4. $C_\Delta=\dfrac{13\,830}{3\times314.16\times400^2}=\dfrac{13830}{1.508\times10^8}=$ **91.7 μF** per phase. (In star it would need 3 times as much: $275\ \mu$F.)
:::

## Concept questions

**Why is the neutral current zero in a balanced load but not with harmonics?**

:::answer
**Reasoning with phasors.**

1. For the fundamental, the three phase currents are equal in magnitude and 120° apart: $I(1+a^2+a)=0$, so $I_N=0$ in a balanced load.
2. For the $h$th harmonic, the phase shift of each phase is $h\times120^\circ$. For triplen harmonics ($h=3,9,15$) this is a multiple of $360^\circ$, so the three phase currents are **in phase**.
3. They add: $I_N=3I_h$. A 3rd-harmonic content of 30 % in each phase gives a neutral current of $0.9$ times the phase current, so neutrals in computer or lighting circuits can be overloaded.
:::

**Why do two wattmeters work for unbalanced loads?**

:::answer

- **Reasoning (Blondel's theorem).** In a three-wire system $i_a+i_b+i_c=0$, so $i_c=-(i_a+i_b)$.
- The instantaneous power is
$$p=v_ai_a+v_bi_b+v_ci_c=v_ai_a+v_bi_b-v_c(i_a+i_b)=(v_a-v_c)\,i_a+(v_b-v_c)\,i_b=v_{ac}i_a+v_{bc}i_b$$
1. The two terms are exactly what two wattmeters read: one with current coil in line $a$ and pressure coil across $a$–$c$, the other in line $b$ across $b$–$c$.
2. No assumption of balance was used, so the sum of the two readings is the total power for any load (and any waveform) on a three-wire system.
:::

**Why does the sequence of phases matter?**

:::answer
**Reasoning.**

1. The sequence $abc$ or $acb$ fixes the direction of the rotating magnetic field of a three-phase machine. Interchanging two lines reverses it, and a motor runs backwards (dangerous for cranes, lifts, pumps).
2. When paralleling alternators or connecting a plant to a grid, the phase sequence must match; otherwise the machines would be $120^\circ$ out of step at different moments (large currents).
3. A phase-sequence indicator or a synchroscope is therefore used before connecting.
:::

**Why is a neutral not fused?**

:::answer
**Reasoning with Millman's equation.**

1. In a four-wire star, the neutral holds the load star point at the source neutral: $V_{nN}=0$ whatever the imbalance, so each load has its rated phase voltage.
2. If a fuse in the neutral blows (or a connection opens), the system becomes a three-wire star: $V_{nN}=\dfrac{\sum E_kY_k}{\sum Y_k}\ne0$ when the loads are unequal.
3. The star point shifts towards the heavily loaded phase, so lightly loaded phases get a voltage up to $\sqrt3$ times normal. This overvoltage can destroy equipment, so the neutral must never be fused or switched alone (and a solid neutral connection is used at the earth).
:::
