# Induction machines

> Step-by-step derivations with figures: [textbook detail page](em-induction-detail.html).

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $n_s=120f/P$, $s=(n_s-n)/n_s$ | synchronous speed (rpm), slip |
| $R_1,X_1,R_2',X_2',X_m$ | per-phase circuit, rotor referred to stator |
| $P_g$ | air-gap power |
| $s_m$, $T_{max}$ | slip at and value of maximum torque |

Balanced supply, per-phase star equivalent, friction and windage separate from $P_g$.

## The idea first

Three-phase currents make a field that rotates. The rotor conductors are cut by it, carry induced current and are dragged along. The rotor can never quite catch up, because then nothing would be induced.

## Rotating field and slip

Three windings spaced 120° with currents 120° apart give

:::derive
1. Phase $k$ MMF: $F_m\cos(\omega t-k120^\circ)\cos(\theta-k120^\circ)$
2. Use $\cos a\cos b=\tfrac12[\cos(a-b)+\cos(a+b)]$
3. The $(a-b)$ terms are equal: they add
4. The $(a+b)$ terms are $120^\circ$ apart: they cancel
5. Sum $=\tfrac32F_m\cos(\omega t-\theta)$
:::

:::result
$$F(\theta,t)=\tfrac32F_m\cos(\omega t-\theta),\qquad N_s=\frac{120f}{P},\qquad s=\frac{N_s-N}{N_s}$$
:::

Rotor frequency $=sf$, rotor emf $=sE_2$, rotor reactance $=sX_2$. Space harmonics: $5$th rotates backwards at $N_s/5$, $7$th forwards at $N_s/7$ (cause of **crawling**). Slot locking is **cogging**; skewed bars reduce both.

## Equivalent circuit and power flow

{{fig:imeq|Core-loss resistance omitted.}}

:::derive Splitting the rotor resistance
1. $I_2=\dfrac{sE_2}{R_2+jsX_2}$
2. Divide by $s$: $I_2=\dfrac{E_2}{R_2/s+jX_2}$
3. Split: $\dfrac{R_2}{s}=R_2+R_2\dfrac{1-s}{s}$
4. First part: rotor copper loss
5. Second part: mechanical power
:::

:::result
$$P_{gap}:P_{cu,rotor}:P_{mech}=1:s:(1-s),\qquad T=\frac{P_{gap}}{\omega_s}$$
:::

Rotor efficiency is $1-s$ (neglecting friction); overall efficiency is always lower.

## Torque–slip

:::derive Derivation
1. Thevenin the stator side: $V_{th},R_{th},X_{th}$
2. $T=\dfrac{3}{\omega_s}\cdot\dfrac{V_{th}^2R_2/s}{(R_{th}+R_2/s)^2+(X_{th}+X_2)^2}$
3. Set $dT/ds=0$
4. Gives $\dfrac{R_2}{s_m}=\sqrt{R_{th}^2+(X_{th}+X_2)^2}$
:::

:::result
$$s_{mT}=\frac{R_2}{\sqrt{R_{th}^2+(X_{th}+X_2)^2}},\qquad T_{max}=\frac{3}{2\omega_s}\cdot\frac{V_{th}^2}{R_{th}+\sqrt{R_{th}^2+(X_{th}+X_2)^2}}$$
Neglecting stator impedance: $\dfrac{T}{T_{max}}=\dfrac{2}{s/s_m+s_m/s}$, $s_m=R_2/X_2$.
:::

{{fig:tslip|Stable operation is between no load and maximum torque.}}

- $T_{max}$ does not depend on $R_2$; the slip at which it occurs does.
- $T\propto V^2$.
- Maximum starting torque when $R_2=X_2$ (stator neglected).

## Tests

**No-load** gives core plus friction loss and magnetising reactance. **Blocked rotor** (reduced voltage) gives $R_1+R_2'$ and $X_1+X_2'$. The **circle diagram** is built from the two.

## Starting

$$\frac{T_{st}}{T_{fl}}=\left(\frac{I_{st}}{I_{fl}}\right)^2s_{fl}$$

| Method | Line current | Torque |
|---|---|---|
| Direct on line | $I_{sc}$ | $T_{sc}$ |
| Star–delta | $1/3$ | $1/3$ |
| Autotransformer, tap $x$ | $x^2$ | $x^2$ |
| Stator resistance, voltage $x$ | $x$ | $x^2$ |
| Rotor resistance (slip ring) | reduced | **increased** |

## Speed control and braking

$V/f$ control (constant flux, constant torque below base), field weakening above base, pole changing, rotor resistance, slip-power recovery (Kramer, Scherbius). Plugging reverses two phases: slip becomes $2-s$. **Induction generator:** $s<0$; needs reactive power from the grid or capacitors.

## Single-phase motors

A pulsating field equals two fields rotating oppositely (**double revolving field theory**), so starting torque is zero. Backward slip is $2-s$. Starting methods: split phase, capacitor start, capacitor run, shaded pole.

## Fields in space: a picture to keep

With the **stator fed** (usual case), the stator field turns at $N_s$. The rotor turns at $N_r$, its currents have frequency $sf$, so its field moves at $N_s-N_r$ relative to the rotor and therefore at $N_s$ relative to the stator. **Stator and rotor fields are always stationary relative to each other**, which is why there is steady torque at any speed.

With the **rotor fed** and the stator shorted, the rotor field turns at $N_s$ relative to the rotor, the rotor runs the opposite way at $N_r$, and the field moves at $N_s-N_r$ relative to the stator. Stator frequency is $sf$.

The air-gap flux $\phi\propto V/f$ and does not depend on speed or slip (ignoring stator drop).

## Compared with a transformer

| | Transformer | Induction motor |
|---|---|---|
| Core | closed iron path | has an air gap |
| Magnetising reactance $X_m$, core-loss resistance $R_m$ | large | smaller |
| No-load current | about 2–8% of full load | about 30–40% |
| No-load current parts | small watt part and magnetising part | about 5% watt part, 25–30% magnetising |
| No-load pf | low | about 0.2 |

Full-load pf is typically about 0.85. Slots are semi-closed to reduce the effective gap (less magnetising current) while limiting leakage.

## Applied voltage halved on no load

Speed hardly changes (no-load slip is tiny either way), but flux and so magnetising current fall: **stator current decreases**. On load it would be different: the current rises to make up the torque.

## Stability of an operating point

Take the point where motor torque $T_M$ meets load torque $T_L$. It is **stable if, just above that speed, $T_L>T_M$** (and just below, $T_M>T_L$), that is $dT_L/dN>dT_M/dN$.

## Torque ratios to remember

:::derive
1. $T\propto\dfrac{sR_2}{R_2^2+(sX_2)^2}$
2. Maximum at $s_m=R_2/X_2$
3. Divide $T$ by $T_{max}$
4. Put $R_2=s_mX_2$
5. $T/T_{max}=\dfrac{2ss_m}{s^2+s_m^2}$
:::

:::result
$$\frac{T_{fl}}{T_{max}}=\frac{2}{\dfrac{s_m}{s_{fl}}+\dfrac{s_{fl}}{s_m}},\qquad\frac{T_{st}}{T_{fl}}=\left(\frac{I_{st}}{I_{fl}}\right)^2s_{fl}\ \ (\text{DOL})$$
:::

:::derive Where the second comes from
1. $T=\dfrac{I_2^2R_2}{s\,\omega_s}$
2. At start $s=1$
3. Divide start by full load
4. $\dfrac{T_{st}}{T_{fl}}=\left(\dfrac{I_{2st}}{I_{2fl}}\right)^2s_{fl}$
:::

## Efficiency estimate

If stator losses are taken equal to rotor copper loss $sP_g$ and other losses ignored: input $=(1+s)P_g$, output $=(1-s)P_g$, so
$$\eta\approx\frac{1-s}{1+s}$$

## Harmonics

**Space harmonics** come from the winding arrangement. The $n$th harmonic behaves like a machine with $nP$ poles, speed $N=\dfrac{120f}{nP}$. The 5th rotates backwards, the 7th forwards. The forward 7th can hold the motor near $N_s/7$: **crawling**.

**Time harmonics** come from a distorted supply (inverters). The $n$th order field rotates at $N=\dfrac{120nf}{P}$.

**Skewing** the rotor bars reduces slot harmonics, noise and cogging, at the cost of higher leakage reactance.

## Cage rotor

Each bar carries its own phase of current. The winding behaves as one with as many phases as there are bars under a pole pair, $m_2=\text{bars}/(P/2)$, and adapts itself to any stator pole number.

## Induction generator

- Runs above $N_s$ ($s<0$) and feeds active power to the bus.
- It cannot make its own excitation. It **draws lagging vars**, which is the same as delivering power at a leading power factor, much like an under-excited alternator. The only reactive power it can "supply" is leading.
- **Isolated** (self-excited) operation needs residual flux in the rotor iron and a capacitor bank. The voltage builds along the magnetisation curve until it meets the capacitor line, just like a DC shunt generator. Too little capacitance: no build-up.

A delta-connected bank needs one third the capacitance per phase of a star bank for the same vars (but each capacitor sees line voltage).

## Circle diagram

It is a graphical form of the equivalent circuit: the stator current locus is a circle. From no-load and blocked-rotor tests it gives current, pf, torque, slip, efficiency and maximum values without loading the machine.

## Deep-bar and double-cage rotors

At starting the rotor frequency equals $f$, so current is pushed towards the air-gap side of the slot, where leakage is low. Effective $R_2$ rises and starting torque improves. At running slip the frequency is tiny, current uses the whole bar and $R_2$ is low, so efficiency is good.

| | Outer cage | Inner cage |
|---|---|---|
| Resistance | high | low |
| Leakage reactance | low | high |
| Carries current mainly | at start | at full speed |

The price is higher leakage, so lower $T_{max}$ and power factor than a simple cage.

## Key points

- $s=(N_s-N)/N_s$; rotor frequency $sf$; rotor field runs at $N_s$ in space, $sN_s$ relative to the rotor.
- Air-gap power : rotor copper loss : mechanical power $=1:s:(1-s)$.
- Rotor efficiency $\le1-s$.
- $T\propto V^2$. $T_{max}$ is independent of $R_2$; the slip for $T_{max}$ is proportional to $R_2$.
- Added rotor resistance: starting torque up (until $R_2=X_2$), starting current down, efficiency down.
- Starting: $T_{st}/T_{fl}=(I_{st}/I_{fl})^2s_{fl}$. Star-delta: current and torque 1/3. Autotransformer tap $x$: line current $x^2$, torque $x^2$. Stator reactor $x$: current $x$, torque $x^2$.
- No-load current is large (air gap): about 30–50% of full load.
- Harmonics: 5th rotates backward at $N_s/5$; 7th forward at $N_s/7$ (causes crawling near $N_s/7$). Triplens give no rotating field.
- Cogging: stator and rotor slots equal or integrally related. Cure: unequal slot numbers, skewed rotor.
- Deep-bar and double-cage: high resistance at start, low when running.
- $s>1$ plugging, $0<s<1$ motoring, $s<0$ generating.
- V/f control keeps flux constant below base speed; above it, voltage fixed, flux falls.
- Reverse rotation by interchanging any two supply leads.

## Starting and power formulas: finer points

- Air-gap power $P_{ag}=3I_2'^2R_2'/s=T_e\omega_s$. Rotor MMF turns at $N_s$ relative to the stator, always.
- Autotransformer starter, tap $x$: **motor** current is $x$ times the DOL value, **line** current $x^2$, torque $x^2$.
- Direct on line is used for small motors (often quoted as below about 5 HP). Star–delta needs a motor designed to run in delta.

## Single-phase motor: why it does not start

Forward slip $s_f=s$, backward slip $s_b=2-s$. At standstill both equal 1, so the forward and backward torques are equal and cancel.

Starting torque, lowest to highest: **shaded pole < split phase (resistance start) < capacitor start < capacitor start, capacitor run**.

The last place assumes the capacitor-start capacitor is also used at starting; a single-value (permanent) capacitor-run motor has low starting torque.

## Scaling and proportionality

| Change | $T_{max}$ | $s_m$ | $T_{start}$ |
|---|---|---|---|
| voltage $\times k$ | $\times k^2$ | same | $\times k^2$ |
| $R_2'\times k$ | same | $\times k$ | rises while $s_m<1$ |
| frequency up, $V/f$ fixed | about same | $\propto1/f$ | falls |
| rotor copper loss | $=sP_g$ | | |

## Practice numericals

**1.** 4-pole 50 Hz motor runs at 1440 rpm with 10 kW air-gap power. Find slip, rotor copper loss and torque.

:::answer
**Reference equations** (induction motor, $f$ supply frequency, $P$ poles):
$$N_s=\frac{120f}{P},\quad s=\frac{N_s-N}{N_s},\quad P_{cu,rotor}=sP_g,\quad P_{mech}=(1-s)P_g,\quad T=\frac{P_g}{\omega_s},\ \omega_s=\frac{2\pi N_s}{60}$$
$P_g$ is the air-gap power crossing from stator to rotor. **Why $sP_g$:** the rotor receives $P_g$; a fraction $s$ of it is lost as $I^2R$ heat and the rest becomes mechanical.

1. $N_s=\dfrac{120\times50}{4}=1500$ rpm.
2. $s=\dfrac{1500-1440}{1500}=$ **0.04**.
3. Rotor copper loss $=0.04\times10\,000=$ **400 W**.
4. $\omega_s=\dfrac{2\pi\times1500}{60}=157.08$ rad/s.
5. $T=\dfrac{10\,000}{157.08}=$ **63.7 N·m**.
:::

**2.** $s_m=0.2$, $T_{max}=2\,T_{fl}$. Find full-load slip.

:::answer
**Reference equation** (torque–slip curve, stator impedance neglected):
$$\frac{T}{T_{max}}=\frac{2}{\dfrac{s}{s_m}+\dfrac{s_m}{s}}$$
1. At full load $\dfrac{T_{fl}}{T_{max}}=\dfrac12$, so $\dfrac{s}{s_m}+\dfrac{s_m}{s}=4$.
2. **Solve for $u$.** Let $u=\dfrac{s}{s_m}$, so the equation is $u+\dfrac1u=4$.
   - Multiply both sides by $u$: $u^2+1=4u$.
   - Bring all terms to one side: $u^2-4u+1=0$.
3. $u=\dfrac{4\pm\sqrt{16-4}}{2}=2\pm\sqrt3$, so $u=0.268$ or $3.73$. The stable operating point is on the low-slip side, $u<1$.
4. $s=0.268\times0.2=0.0536=$ **5.4 %**.
:::

**3.** DOL starting current is 6 times full load, $s_{fl}=4\%$. Find star–delta starting torque.

:::answer
**Reference equation** (torque is proportional to the square of the rotor current, and to slip at low slip):
$$\frac{T_{st}}{T_{fl}}=\left(\frac{I_{st}}{I_{fl}}\right)^2s_{fl}$$
**Why.** $T\propto I_2^2R_2/s$, and at starting $s=1$, at full load $s=s_{fl}$. So $\dfrac{T_{st}}{T_{fl}}=\dfrac{I_{2,st}^2}{I_{2,fl}^2}\cdot s_{fl}$.

1. DOL: $\dfrac{T_{st}}{T_{fl}}=6^2\times0.04=1.44$.
2. Star–delta starting applies $1/\sqrt3$ of the voltage per phase, so the phase current and the line current fall to $1/3$ of the DOL values, and torque falls to $\left(\dfrac1{\sqrt3}\right)^2=\dfrac13$.
3. Star–delta torque $=\dfrac{1.44}{3}=$ **0.48 $T_{fl}$** (line current $2\times I_{fl}$).
:::

## Rotor-fed induction motor

Supply the rotor and short the stator. The rotor field turns at $N_s$ relative to the rotor, so the rotor turns **opposite** to its own field, at $N$. In space the field then moves at $N_s-N=sN_s$, opposite to the rotor's rotation. Stator currents have frequency $sf$, and both fields are still stationary relative to each other.

## Rotor current locus

:::derive Circle for the rotor current
1. $I_2=\dfrac{E_2}{\sqrt{(R_2/s)^2+x_2^2}}$
2. $\sin\theta_2=\dfrac{x_2}{\sqrt{(R_2/s)^2+x_2^2}}$
3. Divide: $I_2=\dfrac{E_2}{x_2}\sin\theta_2$
4. This is the polar equation of a circle
:::

:::result
The tip of $\bar I_2$ moves on a circle of diameter $E_2/x_2$.
:::

## Braking calculations

- **Regenerative:** speed above $N_s$, slip negative. Put $T<0$ in the torque equation and take the small-$\lvert s\rvert$ root (stable side).
- **Plugging:** two supply leads swapped, slip becomes $2-s$. Current is limited by added rotor resistance $R'$: $I=V/\lvert R_1+R'/(2-s)+jX\rvert$.

## Past exam questions (worked)

<span class="tag">IES 2014</span> A 4-pole, 50 Hz slip-ring motor is fed on the rotor side with the stator shorted, and runs at 1440 rpm. Find stator frequency and the field speeds.

:::answer
**Reference equations** (frequencies and speeds):
$$N_s=\frac{120f}{P},\quad s=\frac{N_s-N}{N_s},\quad f_{other\ winding}=sf$$
**Reasoning.** With the supply on the rotor, the rotor field rotates at $N_s=1500$ rpm *relative to the rotor*, in a direction opposite to the rotor's own rotation (motor action). The stator is shorted and sees this field moving at the difference of the speeds.

1. $N_s=\dfrac{120\times50}{4}=1500$ rpm.
2. The rotor turns at 1440 rpm. The field relative to the stator turns at $1500-1440=60$ rpm in the direction **opposite** to the rotor.
3. Slip $s=\dfrac{1500-1440}{1500}=0.04$. **Stator frequency** $=sf=0.04\times50=$ **2 Hz** (check: $\dfrac{4\times60}{120}=2$ Hz).
4. Stator field speed: 60 rpm relative to the stator (opposite to rotation); $60+1440=$ **1500 rpm relative to the rotor**.
5. The stator field and the rotor field both rotate at the same speed in space, so the speed of one relative to the other is **zero**.
:::

<span class="tag">IES 2013</span> 400 V, 6-pole, 50 Hz star motor, $R_1=R_2'=1$ Ω, $X_1=X_2'=2$ Ω, turns ratio 2.3. (a) Speed when regenerating 100 N·m. (b) Plugging from 950 rpm with current limited to 1.5 times full-load value: external resistance and braking torque.

:::answer
**Reference equations** (per-phase equivalent circuit, rotor referred to the stator; $V_{ph}=400/\sqrt3=230.9$ V; $X=X_1+X_2'=4$ Ω; $\omega_s=\dfrac{2\pi\times1000}{60}=104.72$ rad/s; $N_s=\dfrac{120\times50}6=1000$ rpm):
$$T=\frac{3}{\omega_s}\cdot\frac{V_{ph}^2\,(R_2'/s)}{(R_1+R_2'/s)^2+X^2},\qquad I=\frac{V_{ph}}{\sqrt{(R_1+R_2'/s)^2+X^2}}$$
**(a) Regenerating at 100 N·m.** Torque is negative; let $a=R_2'/s=1/s$.

1. $-100=\dfrac{3\times230.9^2\,a}{104.72\,[(1+a)^2+16]}$. $3\times230.9^2=160\,000$.
2. $-100\times104.72\,[(1+a)^2+16]=160\,000a$, so $(1+a)^2+16=-15.28a$.
3. $a^2+2a+17+15.28a=0\Rightarrow a^2+17.28a+17=0$.
4. $a=\dfrac{-17.28\pm\sqrt{298.6-68}}{2}=\dfrac{-17.28\pm15.19}{2}$: $a=-1.045$ or $-16.23$. The root $-16.23$ is on the stable (low-slip) side.
5. $s=\dfrac1a=-0.0616$. $N=N_s(1-s)=1000\times1.0616=$ **1062 rpm** (above synchronous speed).

**(b) Plugging from 950 rpm.** Full-load current is the current at $s=\dfrac{1000-950}{1000}=0.05$.

6. **Full-load current.**
   - Impedance per phase at $s=0.05$: $Z=\left|\left(1+\dfrac{1}{0.05}\right)+j4\right|$.
   - $\dfrac{1}{0.05}=20$, so the real part is $1+20=21$.
   - $Z=|21+j4|=\sqrt{21^2+4^2}=\sqrt{441+16}=\sqrt{457}=21.38$ Ω.
   - $I_{fl}=\dfrac{230.9}{21.38}=10.80$ A.
   - Limit: $1.5\times10.80=16.2$ A.
7. On plugging, the field reverses and the slip becomes $s=\dfrac{1000-(-950)}{1000}=1.95$.
8. **Impedance needed to hold the current to 16.2 A.**
   - Required impedance: $\dfrac{230.9}{16.2}=14.25$ Ω.
   - It equals $\sqrt{\left(1+\dfrac{R'}{1.95}\right)^2+4^2}$.
   - Square both sides: $14.25^2=203.1=\left(1+\dfrac{R'}{1.95}\right)^2+16$.
   - Subtract 16: $\left(1+\dfrac{R'}{1.95}\right)^2=187.1$.
   - Square root: $1+\dfrac{R'}{1.95}=13.68$.
9. **Resistance.**
   - $\dfrac{R'}{1.95}=13.68-1=12.68$.
   - $R'=12.68\times1.95=24.7$ Ω: the total referred rotor resistance.
   - External referred resistance $=24.7-1=23.7$ Ω.
10. Actual rotor resistance $=\dfrac{23.7}{2.3^2}=$ **4.48 Ω** per phase.
11. Torque $=\dfrac{3I^2(R'/s)}{\omega_s}=\dfrac{3\times16.2^2\times(24.7/1.95)}{104.72}=$ **95 N·m** (braking).
:::

<span class="tag">IES 2016</span> A 12-pole, 50 Hz motor takes 250 A, 100 kW on short circuit; rotor resistance (referred) equals stator resistance. Find starting torque.

:::answer
**Reference equations** (blocked-rotor test; the rotor is stationary, $s=1$). The input power $P_{sc}$ is lost as stator copper ($I^2R_1$) and rotor copper ($I^2R_2'$) (core loss is neglected at the low test voltage). The air-gap power at start is the power entering the rotor:
$$P_g=I^2R_2',\qquad T_{st}=\frac{P_g}{\omega_s},\qquad N_s=\frac{120f}{P}$$
1. $R_2'=R_1$ and the same current flows, so rotor copper $=$ stator copper $=\dfrac{100}{2}=50$ kW.
2. $P_g=I^2R_2'=$ **50 kW** (at $s=1$ all of it is rotor copper).
3. $N_s=\dfrac{120\times50}{12}=500$ rpm, $\omega_s=\dfrac{2\pi\times500}{60}=52.36$ rad/s.
4. $T_{st}=\dfrac{50\,000}{52.36}=$ **955 N·m** (at the test voltage; at rated voltage it would be larger by $(V_{rated}/V_{test})^2$).
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). 4-pole, 50 Hz motor at 1440 rpm draws air-gap power 10 kW. Rotor copper loss and developed power.

:::answer
**Reference equations:** $s=\dfrac{N_s-N}{N_s}$, $P_{cu,rotor}=sP_g$, $P_{mech}=(1-s)P_g$.

1. $N_s=1500$ rpm, $s=\dfrac{1500-1440}{1500}=0.04$.
2. Rotor copper loss $=0.04\times10=$ **0.4 kW (400 W)**.
3. Developed (mechanical) power $=(1-0.04)\times10=$ **9.6 kW**.
4. Check: $400+9600=10\,000$ W ✓.
:::

**B.** <span class="tag">GATE</span> Practice. $s_m=0.2$, $T_{max}=200$ N·m, stator impedance neglected. Torque at $s=0.04$ and at start.

:::answer
**Reference equation:** $T=\dfrac{2T_{max}}{\dfrac{s}{s_m}+\dfrac{s_m}{s}}$.

1. **At $s=0.04$:** $\dfrac{s}{s_m}=0.2$, $\dfrac{s_m}{s}=5$, sum $=5.2$. $T=\dfrac{2\times200}{5.2}=$ **76.9 N·m**.
2. **At start ($s=1$):** $\dfrac{1}{0.2}=5$, $\dfrac{0.2}{1}=0.2$, sum $=5.2$. $T_{st}=\dfrac{400}{5.2}=$ **76.9 N·m**.
3. They are equal because the torque expression is unchanged when $s\to s_m^2/s$, and $s_m^2=0.04$, which is exactly $0.04\times1$.
:::

**C.** <span class="tag">PSC / KSEB</span> Practice. Direct-on-line starting current is 6 times full-load and full-load slip 4%. Starting torque with DOL and with star–delta.

:::answer
**Reference equation:** $\dfrac{T_{st}}{T_{fl}}=\left(\dfrac{I_{st}}{I_{fl}}\right)^2s_{fl}$.

1. DOL: $6^2\times0.04=$ **1.44** $T_{fl}$.
2. Star–delta: line current falls to $\dfrac13$ and torque also to $\dfrac13$: $\dfrac{1.44}{3}=$ **0.48** $T_{fl}$.
:::

## Interview questions

**Why can an induction motor never run at synchronous speed?**

:::answer
**Reasoning with the equation.** The rotor emf is $E_2=sE_{20}$ and its frequency $f_2=sf$.

1. At synchronous speed $s=0$, so $E_2=0$: the rotor conductors are carried round with the field and cut no flux.
2. No emf means no rotor current, so no torque ($T\propto sE_{20}\cdot I_2\cos\phi_2$).
3. The motor therefore always runs slightly below synchronous speed ($s$ about 0.02 to 0.06 at full load): just enough slip to give the torque the load requires.
:::

**Why is the no-load current of an induction motor much larger than a transformer's?**

:::answer
**Reasoning with reluctance.**

1. Magnetising current $I_m=\dfrac{\Phi\,\mathcal R}{N}$ is set by the circuit's reluctance.
2. A transformer has a closed iron core with no air gap: $\mathcal R$ is tiny, so $I_m$ is only 2 to 5 % of the rated current.
3. An induction motor must send flux across the **air gap** (0.3 to 1 mm), of reluctance $\dfrac{g}{\mu_0A}$, which is about a thousand times that of the same length of iron. Most of the mmf is used on the gap.
4. So the no-load current is 30 to 50 % of the rated current and the no-load power factor is low (0.1 to 0.2).
:::

**Why does a single-phase motor not start by itself?**

:::answer
**Reasoning with the double-revolving field theory.**

1. One stator winding carrying alternating current produces a **pulsating** (not rotating) mmf: $F\cos\omega t\cos\theta=\tfrac F2\cos(\omega t-\theta)+\tfrac F2\cos(\omega t+\theta)$.
2. This is two rotating fields of equal magnitude, one forward and one backward.
3. At standstill the rotor has equal slip with respect to both, so the forward and backward torques are equal and opposite: the net starting torque is zero.
4. A push in either direction makes one torque larger than the other, and the motor then runs: so it needs an auxiliary starting method (a second winding with a capacitor or resistance, to make a rotating field at start).
:::
