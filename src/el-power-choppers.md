# Power electronics: DC choppers

A chopper turns a fixed DC voltage into a variable DC voltage by switching it on and off at high frequency. The average output is set by the **duty ratio** $D=t_{on}/T$, where $T=1/f$ is the switching period. For the devices see [devices and thyristors](el-power-devices.html); for AC to DC see [controlled rectifiers](el-power-rectifiers.html).

## 1. Step-down (class A) chopper

{{fig:pe_chopA|Class A chopper with R load (top) and with an R–L–E load in continuous conduction (bottom).}}

:::derive R load
1. During $t_{on}$ the switch connects the load to $V_s$: $v_o=V_s$. During $t_{off}$, $v_o=0$.
2. $V_o=\dfrac1T\displaystyle\int_0^{t_{on}}V_s\,dt=\dfrac{t_{on}}TV_s=DV_s$
3. $V_{rms}^2=\dfrac1T\displaystyle\int_0^{t_{on}}V_s^2\,dt=DV_s^2$, so $V_{rms}=\sqrt D\,V_s$.
4. Input power equals output power (ideal switch): $V_sI_{s}=\dfrac{V_{rms}^2}R=\dfrac{DV_s^2}R$, and $I_s=DV_s/R$. The **equivalent input resistance** seen by the source is $R_{eq}=V_s/I_s=R/D$.
:::

:::why Why is $R_{eq}=R/D$ useful?

- Changing $D$ changes the apparent load resistance seen by the source without a lossy rheostat.
- This is how a DC motor in a traction drive is controlled with no resistor losses, and how a solar panel is held at its maximum-power point.
:::

:::derive R–L–E load, continuous current
1. **Switch on** ($0\le t\le t_{on}$): $V_s=Ri+L\dfrac{di}{dt}+E$. With $\tau=L/R$ and $i(0)=I_{min}$: $i_1(t)=\dfrac{V_s-E}R\left(1-e^{-t/\tau}\right)+I_{min}e^{-t/\tau}$.
2. At $t=t_{on}$ the current reaches $I_{max}$: $I_{max}=\dfrac{V_s-E}R\left(1-e^{-DT/\tau}\right)+I_{min}e^{-DT/\tau}$. (1)
3. **Switch off**: the diode carries the current, so $0=Ri+L\dfrac{di}{dt}+E$. With $i(0')=I_{max}$ (new time origin): $i_2(t')=I_{max}e^{-t'/\tau}-\dfrac ER\left(1-e^{-t'/\tau}\right)$.
4. At $t'=(1-D)T$ the current is back to $I_{min}$: $I_{min}=I_{max}e^{-(1-D)T/\tau}-\dfrac ER\left(1-e^{-(1-D)T/\tau}\right)$. (2)
5. Solve (1) and (2): $I_{max}=\dfrac{V_s}R\,\dfrac{1-e^{-DT/\tau}}{1-e^{-T/\tau}}-\dfrac ER$ and $I_{min}=\dfrac{V_s}R\,\dfrac{e^{DT/\tau}-1}{e^{T/\tau}-1}-\dfrac ER$.
6. Average output voltage $V_o=DV_s$ and average current $I_o=\dfrac{DV_s-E}R$.
:::

:::derive Ripple for high frequency ($T\ll\tau$)
1. Averaged over a cycle the inductor voltage is zero, so the average voltage across $R$ and $E$ together equals the average output voltage $V_o=DV_s$.
2. When the switch is on the inductor therefore sees $V_s-V_o=V_s(1-D)$, and the current rises almost linearly: $L\dfrac{\Delta I}{DT}=V_s(1-D)$.
3. $\Delta I=\dfrac{V_s(1-D)DT}{L}=\dfrac{V_sD(1-D)}{fL}$.
4. The ripple is largest at $D=0.5$: $\Delta I_{max}=\dfrac{V_s}{4fL}$.
:::

## 2. DC–DC converters: buck, boost, buck-boost

All of these are analysed with one idea: in steady state the average voltage across an inductor over one cycle is zero (otherwise the current would grow without limit). This is **volt–second balance**.

{{fig:pe_buckckt|The buck converter circuit.}}

:::derive Buck converter (step-down)
1. $S$ on: the inductor sees $V_s-V_o$ for time $DT$. $S$ off: diode conducts, inductor sees $-V_o$ for $(1-D)T$.
2. Volt–second balance: $(V_s-V_o)DT-V_o(1-D)T=0$.
3. $V_o=DV_s$ (always below $V_s$).
4. Current ripple: $L\dfrac{\Delta I}{DT}=V_s-V_o=V_s(1-D)$, so $\Delta I=\dfrac{V_s D(1-D)}{fL}$.
5. Capacitor ripple: the capacitor only receives the AC part of $i_L$ (a triangle of peak-to-peak $\Delta I$) while $i_L>I_o$. The area of the positive triangle above the average is $\Delta Q=\dfrac12\cdot\dfrac T2\cdot\dfrac{\Delta I}2=\dfrac{T\Delta I}8$.
6. $\Delta V_c=\dfrac{\Delta Q}C=\dfrac{\Delta I}{8fC}=\dfrac{V_s D(1-D)}{8f^2LC}$.
:::

:::derive Boost converter (step-up)
1. $S$ on: the diode is reverse biased, the inductor sees $V_s$ for $DT$. $S$ off: the inductor current flows into the load and the inductor sees $V_s-V_o$ for $(1-D)T$.
2. Volt–second balance: $V_sDT+(V_s-V_o)(1-D)T=0$.
3. $V_s=V_o(1-D)$, so $V_o=\dfrac{V_s}{1-D}$ (always above $V_s$).
4. Input current ripple: $\Delta I=\dfrac{V_sDT}L=\dfrac{V_sD}{fL}$.
5. Output voltage ripple: the capacitor supplies $I_o$ alone while the switch is on: $\Delta V_c=\dfrac{I_oDT}C=\dfrac{I_oD}{fC}=\dfrac{V_oD}{fRC}$.
6. Input current $I_s=\dfrac{I_o}{1-D}$ (power balance $V_sI_s=V_oI_o$).
:::

:::derive Buck-boost converter (inverting)
1. $S$ on: the inductor sees $V_s$ for $DT$; $S$ off: the inductor sees $V_o$ (negative, since the output is reversed) for $(1-D)T$.
2. Volt–second balance: $V_sDT+V_o(1-D)T=0$.
3. $V_o=-\dfrac{D}{1-D}V_s$. The output magnitude is below $V_s$ for $D<0.5$ and above it for $D>0.5$, with reversed polarity.
4. $\Delta I=\dfrac{V_sD}{fL}$ and $\Delta V_c=\dfrac{I_oD}{fC}$.
:::

| Converter | $V_o$ | $\Delta I_L$ | $\Delta V_c$ |
|---|---|---|---|
| Buck | $DV_s$ | $\dfrac{V_sD(1-D)}{fL}$ | $\dfrac{\Delta I}{8fC}$ |
| Boost | $\dfrac{V_s}{1-D}$ | $\dfrac{V_sD}{fL}$ | $\dfrac{I_oD}{fC}$ |
| Buck-boost | $-\dfrac{DV_s}{1-D}$ | $\dfrac{V_sD}{fL}$ | $\dfrac{I_oD}{fC}$ |

## 3. Continuous and discontinuous conduction

{{fig:pe_ind3|Inductor current in continuous, critical and discontinuous conduction.}}

:::derive Critical inductance of the buck converter
1. At the boundary $I_{min}=0$, so the average inductor current (which equals $I_o$) is half the peak-to-peak ripple: $I_o=\dfrac{\Delta I}2$.
2. $\dfrac{V_o}{R}=\dfrac{V_sD(1-D)}{2fL_c}$. Substitute $V_o=DV_s$: $\dfrac{DV_s}R=\dfrac{V_sD(1-D)}{2fL_c}$.
3. $L_c=\dfrac{(1-D)R}{2f}$. For $L>L_c$ the current is continuous.
:::

:::derive Critical inductance of the boost and buck-boost converters
1. Boost: the inductor current equals the input current $I_s=\dfrac{I_o}{1-D}=\dfrac{V_s}{(1-D)^2R}$ on average (since $V_o=\dfrac{V_s}{1-D}$ and $I_o=V_o/R$). Boundary: $I_s=\dfrac{\Delta I}2=\dfrac{V_sD}{2fL_c}$.
2. So $\dfrac{V_s}{(1-D)^2R}=\dfrac{V_sD}{2fL_c}$, giving $L_c=\dfrac{D(1-D)^2R}{2f}$.
3. Buck-boost: average inductor current $=I_s+|I_o|=\dfrac{I_o}{1-D}$ with $|I_o|=\dfrac{DV_s}{(1-D)R}$, so $I_L=\dfrac{DV_s}{(1-D)^2R}$. Boundary $I_L=\dfrac{V_sD}{2fL_c}$: $L_c=\dfrac{(1-D)^2R}{2f}$.
:::

| Converter | Critical inductance $L_c$ | Largest value over $D$ |
|---|---|---|
| Buck | $\dfrac{(1-D)R}{2f}$ | $\to R/2f$ as $D\to0$ |
| Boost | $\dfrac{D(1-D)^2R}{2f}$ | $\dfrac{2R}{27f}$ at $D=\tfrac13$ |
| Buck-boost | $\dfrac{(1-D)^2R}{2f}$ | $R/2f$ as $D\to0$ |

In discontinuous conduction the gain depends on the load as well as on $D$, so the output regulation is poor; controllers prefer continuous mode.

:::answer

**Reference equations** (buck converter):

- $V_o=DV_s$
- $I_o=\dfrac{V_o}R$
- Inductor ripple $\Delta I=\dfrac{V_sD(1-D)}{fL}$
- $I_{max,min}=I_o\pm\dfrac{\Delta I}2$
- Capacitor ripple $\Delta V_c=\dfrac{\Delta I}{8fC}$
- Boundary inductance $L_c=\dfrac{(1-D)R}{2f}$ (continuous conduction if $L>L_c$).
- Symbols: $D$ duty ratio, $f$ switching frequency, $L$, $C$ filter elements, $R$ load.

Data: $V_s=100$ V, $D=0.4$, $f=10$ kHz, $L=1$ mH, $C=100$ µF, $R=5$ Ω.

1. $V_o=0.4\times100=\mathbf{40}$ V; $I_o=\dfrac{40}5=\mathbf8$ A.
2. $\Delta I=\dfrac{100\times0.4\times0.6}{10^4\times10^{-3}}=\dfrac{24}{10}=\mathbf{2.4}$ A.
3. $I_{max}=8+1.2=\mathbf{9.2}$ A and $I_{min}=8-1.2=\mathbf{6.8}$ A.
4. $\Delta V_c=\dfrac{2.4}{8\times10^4\times10^{-4}}=\dfrac{2.4}{8}=\mathbf{0.30}$ V.
5. $L_c=\dfrac{0.6\times5}{2\times10^4}=150\ \mu$H, which is below $1$ mH: **continuous conduction** ✓ (also $I_{min}=6.8>0$).
:::

:::answer

**Reference equations:**

- Boost $V_o=\dfrac{V_s}{1-D}$
- Buck-boost $V_o=-\dfrac{D}{1-D}V_s$ (inverting).
- **Why:** the average inductor voltage is zero over a period.
- Boost: $V_sDT+(V_s-V_o)(1-D)T=0$.
- Buck-boost: $V_sDT+V_o(1-D)T=0$ ($V_o$ negative).
- Solving gives the formulas.

Data: boost $V_s=12$ V, $D=0.5$; buck-boost $V_s=24$ V, $D=0.4$.

1. Boost: $V_o=\dfrac{12}{1-0.5}=\mathbf{24}$ V.
2. Buck-boost: $V_o=-\dfrac{0.4}{0.6}\times24=\mathbf{-16}$ V.
3. Check (boost, volt-seconds): on $12\times0.5=6$ V·T; off $(24-12)\times0.5=6$ V·T, equal and opposite ✓. Buck-boost: on $24\times0.4=9.6$; off $(-16)\times0.6=-9.6$ ✓.
:::

### Summary of the three converters

{{fig:converters|The three basic converters.}}

| | $V_o/V_s$ | Inductor ripple $\Delta i$ | Critical L |
|---|---|---|---|
| Buck | $D$ | $\dfrac{V_sD(1-D)}{fL}$ | $\dfrac{(1-D)R}{2f}$ |
| Boost | $\dfrac1{1-D}$ | $\dfrac{V_sD}{fL}$ | $\dfrac{D(1-D)^2R}{2f}$ |
| Buck-boost | $\dfrac{-D}{1-D}$ | $\dfrac{V_sD}{fL}$ | $\dfrac{(1-D)^2R}{2f}$ |

Buck output ripple: $\Delta V_o=\dfrac{\Delta i}{8fC}$.

Boost and buck-boost output ripple: $\Delta V_C=\dfrac{DI_o}{f_sC}$. Critical capacitance of the buck converter: $C_c=\dfrac{1-D}{16Lf^2}$ (the boundary at which the capacitor voltage just reaches zero).

## 4. Source inductance and the other classes

- **Effect of source inductance:** a chopper draws pulsed current, so a long supply lead (inductance $L_s$) causes voltage spikes when the switch opens. An input capacitor next to the chopper supplies the pulse; the input filter $L_sC$ must resonate well below the chopper frequency.
- **Class B (step-up) chopper:** regenerates a DC motor's energy back to the source.
- **Class C** (two-quadrant, current direction reverses, voltage fixed) and **Class D** (two switches, voltage can reverse but current cannot), **Class E** (four-quadrant, the full H-bridge).

## 5. Commutated choppers (thyristor switches)

An SCR in a chopper cannot be turned off by its gate, so a **commutation circuit** must reverse-bias it. The three classes:

| Type | How the main SCR is turned off |
|---|---|
| Voltage commutated (Morgan) | A pre-charged capacitor is connected across the main SCR through an auxiliary SCR; its voltage reverse-biases the main SCR |
| Current commutated | An LC circuit forces the main SCR current to reach zero by an oscillation superimposed on it |
| Load commutated | The load itself (an underdamped $R$–$L$–$C$ or a motor's back-emf) makes the current oscillate to zero |

:::derive Capacitor and circuit turn-off time (voltage commutation)
1. After the auxiliary SCR fires, the capacitor (charged to $V_s$, polarity reversed relative to the main SCR) is connected across the main SCR and the load current $I_o$ discharges it.
2. The load current is assumed constant, so the capacitor voltage goes from $-V_s$ to zero linearly: $v_C=-V_s+\dfrac{I_o}Ct$.
3. The main SCR is held reverse biased until $v_C=0$: this is the circuit turn-off time $t_c=\dfrac{V_sC}{I_o}$.
4. The condition $t_c>t_q$ (the SCR turn-off time) gives $C>\dfrac{I_ot_q}{V_s}$. With a safety factor, $C=\dfrac{I_o\,t_q\,\text{FOS}}{V_s}$.
5. For the capacitor to be recharged in the right direction with an inductor $L$ in series, the resonant peak current must exceed $I_o$: $I_p=V_s\sqrt{C/L}>I_o$.
:::

## 6. Ćuk, resonant and isolated converters

### Ćuk converter

{{fig:converters|The basic converters; the Ćuk adds a transfer capacitor $C_1$ and a second inductor so that both input and output currents are continuous.}}

:::derive Ćuk converter output voltage
1. Energy is transferred through the capacitor $C_1$. Steady state: the average voltage across each inductor is zero.
2. Input inductor $L_1$: switch ON, $v_{L1}=V_s$ for $DT$; switch OFF, $v_{L1}=V_s-V_{C1}$ for $(1-D)T$.
3. Balance: $V_sD+(V_s-V_{C1})(1-D)=0$, so $V_{C1}=\dfrac{V_s}{1-D}$.
4. Output inductor $L_2$ (output magnitude $V_o$): ON, $v_{L2}=V_{C1}-V_o$; OFF, $v_{L2}=-V_o$.
5. Balance: $(V_{C1}-V_o)D-V_o(1-D)=0$, so $V_o=DV_{C1}$.
6. Substitute $V_{C1}$: $V_o=\dfrac{D}{1-D}V_s$, with **inverted** polarity.
:::

### Resonant and soft switching

**Resonant and soft switching:** an LC tank makes voltage or current pass through zero, so switching at that instant (ZVS or ZCS) removes most switching loss and allows higher frequency, at the price of higher peak stress.

### Isolated DC–DC converters <span class="tag">IES</span>

$n=N_2/N_1$, continuous conduction, ideal.

| Converter | $V_o$ | Note |
|---|---|---|
| flyback | $nV_s\dfrac{D}{1-D}$ | transformer stores the energy; low power |
| forward | $nV_sD$ | needs core reset winding; $D<0.5$ with equal reset turns |
| push-pull (centre-tapped output) | $2nV_sD$ | $D<0.5$ per switch |
| half bridge | $nV_sD$ | switches see $V_s$ |
| full bridge | $2nV_sD$ | highest power |

### Chopper-controlled rotor resistance

**Chopper-controlled rotor resistance:** a diode bridge on the rotor, a smoothing reactor, and a chopper across resistance $R$ give $R_{eff}=R(1-D)$.

### Minimum output of a voltage-commutated chopper

:::derive
1. Capacitor charged to $V_s$ is switched across the SCR
2. It discharges at constant load current $I_0$
3. SCR stays reverse biased until $v_C=0$
4. So $t_c=CV_s/I_0$
5. Next turn on: capacitor reverses through $L$ in $\pi\sqrt{LC}$
6. Output = sum of these intervals $\times f$
:::

:::result
$$t_c=\frac{CV_s}{I_0},\qquad t_{on,min}=\pi\sqrt{LC},\qquad V_{o,min}=V_sf\,(t_{on,min}+2t_c)$$
:::

The $2t_c$ term is there because the output ramps from $2V_s$ to zero while the capacitor recharges.

## 7. Practice

**1.** A chopper has $V_s=220$ V, $D=0.25$ and a resistive load $R=10\ \Omega$. Find $V_o$, $V_{rms}$ and $R_{eq}$.

:::answer
**Reference equations** (class A step-down chopper, resistive load):
$$V_o=DV_s,\qquad V_{rms}=\sqrt D\,V_s,\qquad R_{eq}=\frac RD$$

- **Why.** $V_o$ is the mean of the pulse $V_s$ for a fraction $D$ of the period.
- The mean square is $DV_s^2$.
- The source current averages $DV_s/R$ for the supply voltage $V_s$, giving $R_{eq}=V_s/I_{s,av}=R/D$.

1. $V_o=0.25\times220=$ **55 V**.
2. $V_{rms}=\sqrt{0.25}\times220=0.5\times220=$ **110 V**.
3. $R_{eq}=\dfrac{10}{0.25}=$ **40 Ω**.
:::

**2.** A boost converter with $V_s=12$ V must give 36 V.

:::answer
**Reference equation** (boost converter, volt–second balance on the inductor):
$$V_o=\frac{V_s}{1-D}\ \Rightarrow\ D=1-\frac{V_s}{V_o}$$
1. $D=1-\dfrac{12}{36}=1-0.333=$ **0.667**.
:::

**3.** A buck converter at $f=20$ kHz, $R=10\ \Omega$, $D=0.5$. Find the critical inductance.

:::answer
**Reference equation** (critical inductance of a buck converter, below which the current becomes discontinuous):
$$L_c=\frac{(1-D)R}{2f}$$
**Why.** At the boundary the inductor current just reaches zero: $I_L=\dfrac{\Delta I}2$, with $I_L=\dfrac{DV_s}R$ and $\Delta I=\dfrac{V_sD(1-D)}{fL}$.

1. $L_c=\dfrac{(1-0.5)\times10}{2\times20\,000}=\dfrac{5}{40\,000}=$ **125 µH**.
:::

**4.** $C$ for a voltage-commutated chopper with $V_s=200$ V, $I_o=50$ A, $t_q=20\ \mu$s, safety factor 2.

:::answer
**Reference equation** (voltage-commutated chopper): the commutating capacitor must hold the main thyristor reverse-biased for at least $t_q$ while it discharges at the load current:
$$t_c=\frac{V_sC}{I_o}\ge k\,t_q\ \Rightarrow\ C=\frac{k\,t_qI_o}{V_s}$$
1. $k\,t_q=2\times20=40\ \mu$s.
2. $C=\dfrac{50\times40\times10^{-6}}{200}=10^{-5}$ F $=$ **10 µF**.
:::

## Key points

- Class A: $V_o=DV_s$, $R_{eq}=R/D$. Buck $DV_s$; boost $V_s/(1-D)$; buck-boost $-DV_s/(1-D)$. All from volt–second balance on the inductor.
- Ripple: buck $\Delta I=\frac{V_sD(1-D)}{fL}$, $\Delta V_c=\frac{\Delta I}{8fC}$.
- Critical $L$: buck $\frac{(1-D)R}{2f}$, boost $\frac{D(1-D)^2R}{2f}$, buck-boost $\frac{(1-D)^2R}{2f}$.
- Voltage-commutated chopper: $t_c=V_sC/I_o\ge t_q$.

- Ćuk: $V_o=-\dfrac{D}{1-D}V_s$, $V_{C1}=\dfrac{V_s}{1-D}$, continuous input and output current.
- Isolated: flyback $nV_sD/(1-D)$; forward $nV_sD$; push-pull and full bridge $2nV_sD$; half bridge $nV_sD$.
- Scaling: doubling the switching frequency halves the ripple of $L$ and $C$ and doubles the switching loss.

## Past exam questions (worked)

<span class="tag">IES 2014</span> Voltage-commutated chopper: 250 V, 20 A, 250 Hz, L = 1.25 mH, C = 8 µF. Find the minimum average output and circuit turn-off time.

:::answer
**Reference equations** (voltage-commutated chopper; $V_s$ supply, $I_0$ load current, $C$ commutating capacitor, $L$ commutating inductor):
$$t_c=\frac{CV_s}{I_0},\qquad t_{on,min}=\pi\sqrt{LC},\qquad V_{o,min}=V_sf\left(\pi\sqrt{LC}+\frac{2CV_s}{I_0}\right)$$
(the standard results for this circuit: the minimum on-time is the half resonant period needed to reverse the capacitor, and the extra $2t_c$ is the time the commutating circuit keeps the load connected.)

1. $t_c=\dfrac{8\times10^{-6}\times250}{20}=$ **100 μs** (the circuit turn-off time).
2. $\sqrt{LC}=\sqrt{1.25\times10^{-3}\times8\times10^{-6}}=10^{-4}$ s, so $t_{on,min}=\pi\times10^{-4}=314$ μs.
3. $\pi\sqrt{LC}+2t_c=314+200=514$ μs.
4. $V_{o,min}=250\times250\times514\times10^{-6}=$ **32.1 V**.
:::

<span class="tag">IES 2015</span> A first-quadrant chopper: 110 V, 500 Hz, load 10 Ω + 15 mH. Take duty 0.5 and find current limits.

:::answer
**Reference equations** (first-quadrant chopper, RL load, no back emf; $\tau=L/R$, $T=1/f$, $t_{on}=DT$):
$$I_{max}=\frac{V_s}{R}\cdot\frac{1-e^{-t_{on}/\tau}}{1-e^{-T/\tau}},\qquad I_{min}=\frac{V_s}{R}\cdot\frac{e^{t_{on}/\tau}-1}{e^{T/\tau}-1}$$

- **Derivation.** During on-time $i(t)=\dfrac{V_s}R(1-e^{-t/\tau})+I_{min}e^{-t/\tau}$.
- During off-time $i(t')=I_{max}e^{-t'/\tau}$.
- Matching $I_{max}$ at $t=t_{on}$ and $I_{min}$ at $t'=T-t_{on}$ gives the two equations; solve.

1. $\tau=\dfrac{15\times10^{-3}}{10}=1.5$ ms, $T=\dfrac1{500}=2$ ms, $t_{on}=0.5\times2=1$ ms, $\dfrac{V_s}R=11$ A.
2. $I_{max}=11\times\dfrac{1-e^{-0.6667}}{1-e^{-1.3333}}=11\times\dfrac{0.4866}{0.7364}=$ **7.27 A**.
3. $I_{min}=I_{max}e^{-(T-t_{on})/\tau}=7.27\times e^{-0.6667}=$ **3.73 A**.
4. Ripple $=7.27-3.73=3.54$ A; average $\approx\dfrac{7.27+3.73}{2}=5.5$ A (equal to $DV_s/R=0.5\times11$ ✓).
:::

## More worked numericals

**2.** Boost, 12 V to 48 V, 100 kHz, $R=50$ Ω. Find $D$ and critical L.

:::answer
**Reference equations** (boost converter, continuous conduction):
$$V_o=\frac{V_s}{1-D},\qquad L_{crit}=\frac{D(1-D)^2R}{2f}$$

- **Why.** In steady state the inductor volt-seconds balance: $V_sDT=(V_o-V_s)(1-D)T$.
- Continuous conduction needs the inductor current ripple $\dfrac{V_sDT}{L}$ to be at most twice the average inductor current $\dfrac{V_o^2}{V_sR}$.

1. $D=1-\dfrac{V_s}{V_o}=1-\dfrac{12}{48}=$ **0.75**.
2. $L_{crit}=\dfrac{0.75\times(0.25)^2\times50}{2\times10^5}=\dfrac{0.75\times0.0625\times50}{2\times10^5}=\dfrac{2.344}{2\times10^5}=$ **11.7 μH**.
3. For $L>11.7$ μH the inductor current never reaches zero (continuous conduction).
:::

**A.** <span class="tag">GATE</span> Practice (NAT). Cuk converter, $V_s=12$ V, $D=0.6$. $V_o$ and capacitor voltage.

:::answer
**Reference equations** (Ćuk converter, ideal, continuous conduction; the output is **inverted**):
$$V_o=-V_s\frac{D}{1-D},\qquad V_{C1}=V_s+\lvert V_o\rvert=\frac{V_s}{1-D}$$
**Why.** The energy-transfer capacitor $C_1$ must have zero average current, so the average inductor currents $I_{L1}=\dfrac{P}{V_s}$ and $I_{L2}=\dfrac{P}{\lvert V_o\rvert}$ balance with the on/off time ratio: $I_{L1}(1-D)=I_{L2}D$, giving $\dfrac{\lvert V_o\rvert}{V_s}=\dfrac D{1-D}$.

1. $\dfrac{D}{1-D}=\dfrac{0.6}{0.4}=1.5$, so $V_o=$ **−18 V**.
2. $V_{C1}=12+18=$ **30 V** (also $\dfrac{12}{0.4}=30$ ✓).
:::

**B.** <span class="tag">GATE</span> Practice. Boost, $V_s=24$ V, $V_o=60$ V. $D$.

:::answer
**Reference equation** (boost): $V_o=\dfrac{V_s}{1-D}\Rightarrow D=1-\dfrac{V_s}{V_o}$.

1. $D=1-\dfrac{24}{60}=1-0.4=$ **0.6**.
:::
