# Generation, economic operation and control

This page answers three questions that every control room asks. **Who should generate?** (economic dispatch and unit commitment). **How is frequency held?** (rotor energy, governors, automatic generation control). **How are voltage and security held?** (reactive control, N−1 contingency, nodal prices). Everything is derived from first principles. Plant details are on the [Generation](ps-generation.html) page, the swing-equation theory on [Stability](ps-stability.html), power-flow tools on [Load flow](ps-load-flow.html).

## Conventions and symbols

| Symbol | Meaning | Unit |
|---|---|---|
| $C_i(P_i)$ | fuel cost of unit $i$ at output $P_i$ | ₹/h |
| $IC_i=dC_i/dP_i$ | incremental cost of unit $i$ | ₹/MWh |
| $\lambda$ | system incremental cost (the Lagrange multiplier) | ₹/MWh |
| $P_D$, $P_L$ | total demand and network loss | MW |
| $B_{ij}$ | loss coefficients, $P_L=\sum\sum P_iB_{ij}P_j$ | MW⁻¹ |
| $L_i$ | penalty factor of unit $i$ | none |
| $H$ | inertia constant (stored energy at rated speed divided by rating) | s |
| $R$ | speed regulation (droop) | Hz/pu or % |
| $D$ | load damping, change of load per Hz | pu/Hz or MW/Hz |
| $\beta=D+1/R$ | area frequency response characteristic | pu/Hz or MW/Hz |
| $\Delta f$, $\Delta P$ | deviations from the scheduled values | Hz, pu or MW |
| $T_g,T_t,T_p$ | governor, turbine and power-system time constants | s |
| $K_p=1/D$, $T_p=2H/(f_0D)$ | power-system gain and time constant | Hz/pu, s |
| ACE | area control error | MW |

Tags used below: <span class="tag">GATE</span>, <span class="tag">PSC / KSEB</span>, <span class="tag">IES</span>, <span class="tag">ISRO</span>.

## The idea first

Demand changes every second. Two separate jobs keep the system running. **Economy** decides which generators carry it, at the lowest fuel cost. **Control** keeps frequency (a matter of *real* power balance) and voltage (a matter of *reactive* power balance) near their targets. The control actions work at different speeds: inertia in the first seconds, governors in seconds, AGC in minutes, economic dispatch every 5–15 minutes, unit commitment a day ahead.

## Power stations in one table

| Type | Key relation or fact |
|---|---|
| Hydro | $P=\rho gQH\eta$ (watt); Pelton (high head), Francis (medium), Kaplan (low) |
| Thermal | Rankine cycle; reheat and regeneration raise efficiency |
| Nuclear | moderator slows neutrons, control rods absorb them, coolant removes heat |
| Gas turbine | fast starting, used for peaks; combined cycle is most efficient |
| Base load | nuclear, large thermal, run-of-river |
| Peak load | gas, pumped storage, reservoir hydro |

:::answer
**Reference equation:** $P=\rho\,g\,Q\,H\,\eta$, where $\rho$ is the density of water (kg/m³), $g$ the acceleration due to gravity (m/s²), $Q$ the discharge (m³/s), $H$ the net head (m) and $\eta$ the overall efficiency. Why: $\rho Q$ is the mass of water per second, $gH$ is the energy per kg, so $\rho QgH$ is the water power in W; $\eta$ converts it to electrical power.

Data: $Q=100$ m³/s, $H=50$ m, $\eta=0.9$.

1. Water power $=1000\times9.81\times100\times50=49.05\times10^6$ W $=49.05$ MW.
2. $P=49.05\times0.9=\mathbf{44.1}$ MW.
3. Check: $44.1/49.05=0.9$ ✓.
:::

## Economic load dispatch

### Fuel cost and incremental cost

A thermal unit burns fuel at a rate (the input–output curve) that rises faster than the output. A quadratic is a good fit:

$$C_i(P_i)=a_i+b_iP_i+c_iP_i^2\ \ (₹/h),\qquad IC_i=\frac{dC_i}{dP_i}=b_i+2c_iP_i\ \ (₹/MWh)$$

{{fig:eccost|Left: cost against output; the tangent slope at any $P$ is the incremental cost. Right: IC is a straight line for a quadratic cost.}}

$IC$ is the extra rupees per hour needed to raise output by 1 MW: the **marginal cost** of that unit at that load. The constant $a_i$ is the cost of keeping the unit running at no load; it does not affect the dispatch among running units (it disappears on differentiation).

### Lagrange method, step by step

:::derive Optimum with no losses
1. The task: minimise the total cost $C_T=\sum_{i=1}^nC_i(P_i)$ subject to the power balance $\sum P_i=P_D$
2. Introduce a multiplier $\lambda$ for the constraint. Form $\mathcal L=\sum C_i(P_i)+\lambda\big(P_D-\sum P_i\big)$
3. At the minimum the partial derivative with respect to every variable is zero. For unit $k$: $\dfrac{\partial\mathcal L}{\partial P_k}=\dfrac{dC_k}{dP_k}-\lambda=0$
4. So $\dfrac{dC_1}{dP_1}=\dfrac{dC_2}{dP_2}=\dots=\lambda$. All running units operate at **equal incremental cost**
5. For quadratic costs, $b_i+2c_iP_i=\lambda$ gives $P_i=\dfrac{\lambda-b_i}{2c_i}$. Put these in $\sum P_i=P_D$: $\;\lambda=\dfrac{P_D+\sum b_i/2c_i}{\sum 1/2c_i}$
:::

:::why Why is equal incremental cost the best?

- Suppose unit 1 has $IC=40$ and unit 2 has $IC=30$ ₹/MWh.
- Move 1 MW from unit 1 to unit 2: the total output is unchanged, unit 1 saves ₹40/h and unit 2 spends ₹30/h more, so ₹10/h is saved.
- Repeating the shift, the dearer unit's $IC$ falls and the cheaper one's rises (costs are convex) until they are equal.
- After that, any move loses money.
- The multiplier $\lambda$ is also the **cost of the next MW** of demand.
:::

### Graphical solution and an example

{{fig:edisp|Equal-incremental-cost dispatch. $P_1$ is read from the left and $P_2$ from the right, so the total width is $P_D=300$ MW. The lines cross at the optimum.}}

**Worked example.** Incremental costs $IC_1=20+0.1P_1$ and $IC_2=30+0.12P_2$ (₹/MWh), loss coefficients $B_{11}=10^{-4}$, $B_{22}=2\times10^{-4}$ MW⁻¹, $B_{12}=0$, demand $P_D=200$ MW. Find $P_1$, $P_2$, $P_L$, the penalty factors and $\lambda$.

**Equations used.**
$$P_L=B_{11}P_1^2+B_{22}P_2^2\quad(B_{12}=0),\qquad\frac{\partial P_L}{\partial P_i}=2B_{ii}P_i,\qquad L_i=\frac1{1-2B_{ii}P_i}$$
$$L_1IC_1=L_2IC_2=\lambda,\qquad P_1+P_2=P_D+P_L$$

**Step 1: write each unit's output in terms of $\lambda$.** From $IC_i=\lambda(1-2B_{ii}P_i)$:

- Unit 1: $20+0.1P_1=\lambda(1-2\times10^{-4}P_1)\Rightarrow P_1(0.1+2\times10^{-4}\lambda)=\lambda-20$, so $P_1=\dfrac{\lambda-20}{0.1+2\times10^{-4}\lambda}$.
- Unit 2: $30+0.12P_2=\lambda(1-4\times10^{-4}P_2)\Rightarrow P_2=\dfrac{\lambda-30}{0.12+4\times10^{-4}\lambda}$.

**Step 2: find $\lambda$ so that generation equals demand plus loss** (trial and interpolation):

| $\lambda$ | $P_1$ | $P_2$ | $P_L$ | $P_1+P_2-P_L$ |
|---|---|---|---|---|
| 36 | 149.25 | 44.64 | 2.63 | 191.27 |
| 37 | 158.29 | 51.93 | 3.05 | 207.17 |

The target is 200 MW, so $\lambda\approx36+\dfrac{200-191.27}{207.17-191.27}=36.55$ ₹/MWh.

**Step 3: substitute $\lambda=36.55$.**

1. $P_1=\dfrac{36.55-20}{0.1+2\times10^{-4}\times36.55}=\dfrac{16.55}{0.10731}=$ **154.2 MW**.
2. $P_2=\dfrac{36.55-30}{0.12+4\times10^{-4}\times36.55}=\dfrac{6.55}{0.13462}=$ **48.6 MW**.
3. $P_L=10^{-4}(154.2)^2+2\times10^{-4}(48.6)^2=2.378+0.472=$ **2.85 MW**.
4. Check the balance: $154.2+48.6=202.8=200+2.85$ ✓.
5. $L_1=\dfrac1{1-2\times10^{-4}\times154.2}=\dfrac1{0.96916}=$ **1.032**; $L_2=\dfrac1{1-4\times10^{-4}\times48.6}=\dfrac1{0.98056}=$ **1.020**.
6. Check the coordination equation: $IC_1=20+0.1\times154.2=35.42$ and $L_1IC_1=1.032\times35.42=36.55$ ✓. $IC_2=30+0.12\times48.6=35.84$ and $L_2IC_2=1.020\times35.84=36.55$ ✓.

**Without losses** ($L_i=1$, $IC_1=IC_2$, $P_1+P_2=200$): $20+0.1P_1=30+0.12(200-P_1)\Rightarrow P_1=154.5$, $P_2=45.5$ MW, $\lambda=35.45$.

**What the numbers say.** Because $L_i$ is $1/(1-2B_{ii}P_i)$, the penalty depends on the loss coefficient **and the power the unit carries**. Unit 1 has the smaller $B$ but carries three times the power, so its penalty ($L_1=1.032$) is larger than unit 2's ($L_2=1.020$). The scheduler therefore moves a little load from unit 1 to unit 2 compared with a pure equal-$IC$ split: the $IC$s are no longer equal (35.42 against 35.84), and $IC_1$ is lower because unit 1 is penalised more. Total generation is 202.85 MW because the system must also supply the 2.85 MW loss.

### Unit commitment and hydrothermal scheduling

{{fig:ucload|A daily load curve and the cumulative capacity as units are committed in priority order.}}

**Unit commitment** decides *which units run* in each hour, before dispatch decides how much each produces. Costs: fuel, start-up, shut-down. Constraints: minimum up and down times (a boiler cannot be cycled quickly), ramp rates, spinning reserve (at least the largest unit's output, or a fixed percentage, kept synchronised but unloaded), must-run units.

:::derive Priority-list method
1. For every unit compute the full-load average cost $\dfrac{C_i(P_i^{max})}{P_i^{max}}$ in ₹/MWh
2. Rank units from cheapest to dearest
3. For each hour, commit units in rank order until the committed capacity is at least demand plus the reserve
4. De-commit units in reverse order when load falls, if minimum up and down times permit
5. Exact methods (dynamic programming, mixed-integer linear programming) refine this by pricing start-ups
:::

**Hydrothermal scheduling** adds a water constraint: the water released over the period must equal the available volume $W$. The hydro unit's water rate is $q(P_h)$ (m³/s).

:::derive Water value
1. Minimise the thermal fuel cost $\int C_s(P_s)\,dt$ subject to $P_s+P_h=P_D$ and $\int q(P_h)\,dt=W$
2. Multipliers: $\lambda(t)$ for power balance, $\gamma$ for water (a constant, because it is one total constraint)
3. Differentiate with respect to $P_s$: $\dfrac{dC_s}{dP_s}=\lambda$. With respect to $P_h$: $\gamma\dfrac{dq}{dP_h}=\lambda$
4. So $\;\dfrac{dC_s}{dP_s}=\gamma\dfrac{dq}{dP_h}$. $\gamma$ is the value in ₹ of one cubic metre of stored water
:::

## What sets the frequency: rotor energy

All synchronous generators rotate together at one speed, so frequency is a **system-wide** quantity. When mechanical power in differs from electrical power out, the difference is taken from (or added to) the rotating kinetic energy.

:::derive Swing equation in per unit
1. Kinetic energy of a rotor with inertia $J$ at angular speed $\omega$: $W=\tfrac12J\omega^2$
2. Define the inertia constant $H=\dfrac{W_{rated}}{S_{rated}}=\dfrac{J\omega_0^2}{2S_{rated}}$ (seconds: the time the stored energy could supply the rated power)
3. Power balance: $\dfrac{dW}{dt}=J\omega\dfrac{d\omega}{dt}=P_m-P_e$ (watt)
4. Divide by $S_{rated}$ and write $\omega_{pu}=\omega/\omega_0$: $\;2H\,\omega_{pu}\dfrac{d\omega_{pu}}{dt}=P_m-P_e$ (pu)
5. For small speed changes $\omega_{pu}\approx1$, and $\omega_{pu}=f/f_0$
6. $\dfrac{2H}{f_0}\dfrac{d\,\Delta f}{dt}=\Delta P_m-\Delta P_e$
:::

{{fig:lfinertia|After a loss of generation the frequency falls at a rate set by H. More inertia means a slower fall and more time for the governors.}}

:::result Initial rate of change of frequency (RoCoF)
$$\frac{d\,\Delta f}{dt}\Big|_{t=0}=-\frac{\Delta P\,f_0}{2H}$$
For $\Delta P=0.1$ pu, $H=4$ s, $f_0=50$ Hz: $-0.1\times50/8=-0.625$ Hz/s.
:::

Load itself depends weakly on frequency (motors slow down). If the load changes by $k$ per cent for a 1 per cent frequency change, then $D=\dfrac{kP_{load}}{f_0}$ MW/Hz (in pu: $D=k/f_0$ per Hz, on the load base). It helps: a falling frequency reduces the load, so $\Delta P_e=\Delta P_D+D\,\Delta f$.

## Primary control: the governor and droop

{{fig:droop|Governor droop characteristic. Raising the set point shifts the line up.}}

A generator with a pure speed (isochronous) governor would keep absorbing load until its limit; two such machines would fight each other. A **droop** gives each machine a falling characteristic so that load is shared in proportion to ratings.

:::derive Droop and steady-state frequency change
1. Speed regulation: $R=\dfrac{\Delta f/f_0}{\Delta P/P_{rated}}$ (per unit). A 4% droop means that going from no load to full load lowers frequency by 4% (2 Hz at 50 Hz)
2. On the machine's own base: $\Delta P_m=-\dfrac{\Delta f}{R}$ (with $R$ in Hz/pu). The minus sign: a falling frequency opens the valve
3. Load: $\Delta P_e=\Delta P_L+D\,\Delta f$
4. Steady state needs $\Delta P_m=\Delta P_e$: $\;-\dfrac{\Delta f}{R}=\Delta P_L+D\Delta f$
5. $\Delta f=-\dfrac{\Delta P_L}{D+1/R}=-\dfrac{\Delta P_L}{\beta}$
:::

:::result
$$\Delta f_{ss}=-\frac{\Delta P_L}{D+1/R}=-\frac{\Delta P_L}{\beta},\qquad \beta=D+\frac1R$$
For several units with the same $\Delta f$, $\Delta P_i=-\Delta f/R_i$ (own base), so the shares are in proportion to $S_i/R_i$: with equal per-unit droop the shares are proportional to ratings.
:::

:::why Why can droop never restore 50 Hz by itself?

- The valve is held open only by a steady frequency error.
- If frequency returned to 50 Hz, the input $-\Delta f/R$ would be zero and the valve would close again.
- To bring the frequency back, another action is needed: the set point must move.
- That is secondary control (below).
:::

:::answer
**Reference equations** (isolated area after a load step $\Delta P_L$):

- $\beta=\dfrac1R+D$ (pu/Hz): $R$ droop in Hz/pu, $D$ load damping in pu/Hz.
- $\Delta f=-\dfrac{\Delta P_L}{\beta}$ (the governor and the load together supply $\Delta P_L$: $\beta\,|\Delta f|=\Delta P_L$).

Data: $R=2.4$ Hz/pu, $D=0.00833$ pu/Hz, $\Delta P_L=0.01$ pu.

1. $\dfrac1R=\dfrac1{2.4}=0.4167$ pu/Hz.
2. $\beta=0.4167+0.00833=\mathbf{0.425}$ pu/Hz.
3. $\Delta f=-\dfrac{0.01}{0.425}=\mathbf{-0.0235}$ Hz.
4. Check: governor share $0.4167\times0.0235=0.0098$ pu, load relief $0.00833\times0.0235=0.0002$ pu; total $0.0100$ pu $=\Delta P_L$ ✓.
:::

### Two generators sharing load

Write each machine as $P_i=\dfrac{f_{nl,i}-f}{R_i'}$ ($R'$ in Hz/MW). The sum must equal the load. Raising one governor's set point moves its line up, which raises its share *and* the common frequency. To move load from unit 1 to unit 2 at constant frequency, raise unit 2's set point and lower unit 1's by corresponding amounts.

## The governor, step by step

{{fig:govmech|Mechanical-hydraulic speed governor. Points A, B, C, D on the lever are used in the derivation.}}

Parts: **fly-ball speed governor** (senses speed), **linkage** (adds the speed signal to the set point), **hydraulic amplifier** (pilot valve and main piston; produces the force to move the heavy steam valve), **speed changer** (sets the load reference).

:::derive Governor model
1. Let a speed rise $\Delta f$ lift the sleeve (point A) by $K_c\Delta f$, and let the speed changer move D by $K_s\Delta P_{ref}$. Let the main piston (C) be displaced by $x_C$
2. The pilot valve (B) sits on the lever between these points. For a rigid lever its displacement is a weighted sum: $x_B=k_1K_s\Delta P_{ref}-k_2K_c\Delta f-k_3x_C$ (a rise in $f$ must lower B; a downward piston motion opens the steam valve and must also raise B back, which is the feedback)
3. Oil flows in proportion to the valve opening: $q=K_ox_B$. The piston area $A$ turns flow into velocity: $A\dfrac{dx_C}{dt}=K_ox_B$
4. Combine steps 2 and 3: $\dfrac{A}{K_ok_3}\dfrac{dx_C}{dt}+x_C=\dfrac{1}{k_3}\big(k_1K_s\Delta P_{ref}-k_2K_c\Delta f\big)$
5. Define the time constant $T_g=\dfrac{A}{K_ok_3}$ and scale $x_C$ to steam-valve power change $\Delta P_v$. The right side becomes $\Delta P_{ref}-\dfrac{\Delta f}R$, where $\dfrac1R=\dfrac{k_2K_c}{k_1K_s}$ is set by the lever ratios
6. $T_g\dfrac{d\Delta P_v}{dt}+\Delta P_v=\Delta P_{ref}-\dfrac{\Delta f}R\;\Rightarrow\;\Delta P_v(s)=\dfrac{1}{1+sT_g}\Big[\Delta P_{ref}(s)-\dfrac{\Delta f(s)}R\Big]$
:::

The droop $R$ is thus a **lever-arm ratio**: moving the pivot changes it.

## The turbine

:::derive Non-reheat steam turbine
1. Steam between the control valve and the first blades sits in the steam chest of volume $V$. Mass balance: $\dfrac{V}{\mathcal R T}\dfrac{dp}{dt}=w_{in}-w_{out}$ (ideal gas, density $\propto p$)
2. $w_{in}$ is set by the valve ($\propto\Delta P_v$); the flow out through the nozzles is $w_{out}=k_np$ (proportional to chest pressure)
3. Mechanical power is proportional to $w_{out}$, so $\Delta P_m\propto p$. Write $T_t=\dfrac{V}{\mathcal RTk_n}$ (typically 0.2–0.5 s)
4. $T_t\dfrac{d\,\Delta P_m}{dt}+\Delta P_m=\Delta P_v\;\Rightarrow\;\dfrac{\Delta P_m}{\Delta P_v}=\dfrac{1}{1+sT_t}$
:::

:::derive Reheat steam turbine
1. The high-pressure section produces a fraction $F_{HP}$ of the power at once (after the chest delay). The rest comes from the low-pressure section, but the steam must first pass through the reheater, which behaves as a first-order lag $\dfrac{1}{1+sT_r}$ with $T_r\approx5$–$10$ s
2. Power from the chest: $F_{HP}+(1-F_{HP})\dfrac{1}{1+sT_r}=\dfrac{1+sF_{HP}T_r}{1+sT_r}$
3. $\dfrac{\Delta P_m}{\Delta P_v}=\dfrac{1+sF_{HP}T_r}{(1+sT_r)(1+sT_t)}$ (so $K_r=F_{HP}$ in the usual notation)
:::

:::derive Hydro turbine: why the response starts the wrong way
1. Use per unit: gate opening $G$, flow $Q$, head at the turbine $H$. Flow through the gate: $Q=G\sqrt H$. Linearise: $\Delta Q=\Delta G+\tfrac12\Delta H$
2. The water column (length $L$, area $A$) has inertia. Newton: $\rho LA\dfrac{dv}{dt}=-\rho gA\,\Delta h$, which in per unit becomes $T_w\dfrac{d\,\Delta Q}{dt}=-\Delta H$, with the **water starting time** $T_w=\dfrac{LQ_0}{gAH_0}$ (typically 1–3 s)
3. So $\Delta H=-sT_w\Delta Q$. Insert in step 1: $\Delta Q=\Delta G-\tfrac12sT_w\Delta Q$, i.e. $\Delta Q=\dfrac{\Delta G}{1+0.5sT_w}$
4. Power $=H\cdot Q$ gives $\Delta P=\Delta H+\Delta Q=(1-sT_w)\Delta Q$
5. $\dfrac{\Delta P_m}{\Delta G}=\dfrac{1-sT_w}{1+0.5sT_w}$
6. The numerator has a zero in the right half-plane. On opening the gate, the water cannot accelerate at once; the head across the turbine drops first, so power **falls briefly** before it rises (non-minimum phase). That is why hydro governors need a large temporary droop (transient droop compensation)
:::

## Generator and load: the power-system block

:::derive Power-system transfer function
1. From the swing equation with load damping: $\dfrac{2H}{f_0}\dfrac{d\,\Delta f}{dt}=\Delta P_m-\Delta P_D-D\,\Delta f$
2. Laplace: $\Big(\dfrac{2H}{f_0}s+D\Big)\Delta f=\Delta P_m-\Delta P_D$
3. $\Delta f(s)=\dfrac{1/D}{1+s\,2H/(f_0D)}\big(\Delta P_m-\Delta P_D\big)=\dfrac{K_p}{1+sT_p}\big(\Delta P_m-\Delta P_D\big)$
4. $K_p=1/D$ (Hz/pu) and $T_p=\dfrac{2H}{f_0D}$ (s). Typical: $K_p=50$–$100$ Hz/pu, $T_p=10$–$25$ s
:::

{{fig:lfc_loop|Single-area load frequency control loop. The dashed block is the secondary (integral) control.}}

## Response of a single area

:::derive Time response with the governor (no integral control)
1. $T_g,T_t\ll T_p$ (0.1–0.5 s against 20 s), so set the governor and turbine blocks to 1
2. Loop: $\Delta f=\dfrac{K_p}{1+sT_p}\Big(-\dfrac{\Delta f}R-\Delta P_D\Big)$ with $\Delta P_m=-\Delta f/R$
3. Multiply out: $\Delta f\Big(1+sT_p+\dfrac{K_p}R\Big)=-K_p\Delta P_D$
4. For a step $\Delta P_D$, $\Delta P_D(s)=\Delta P_D/s$: $\;\Delta f(s)=-\dfrac{K_p\Delta P_D}{1+K_p/R}\cdot\dfrac{1}{s\,(1+s\tau)}$ with $\tau=\dfrac{T_p}{1+K_p/R}=\dfrac{RT_p}{R+K_p}$
5. Inverse Laplace, using $\dfrac{1}{s(1+s\tau)}\to1-e^{-t/\tau}$
:::

:::result
$$\Delta f(t)=-\frac{RK_p}{R+K_p}\Delta P_D\left(1-e^{-t/\tau}\right),\qquad\tau=\frac{RT_p}{R+K_p}$$
:::

:::answer
**Reference equations** (single-area model, step $\Delta P_D$):

- With the governor: $\Delta f_{ss}=-\dfrac{K_p\,\Delta P_D}{1+K_p/R}$ and time constant $\tau=\dfrac{T_p}{1+K_p/R}$.
- Without the governor ($R\to\infty$): $\Delta f_{ss}=-K_p\Delta P_D$, $\tau=T_p$.

- Symbols: $K_p$ power-system gain (Hz/pu), $T_p$ power-system time constant (s), $R$ droop (Hz/pu), $\Delta P_D$ load step (pu).
- The factor $1+K_p/R$ is the loop gain plus one: feedback divides both the error and the time constant by it.

Data: $K_p=100$, $T_p=20$, $R=2.5$, $\Delta P_D=0.02$.

1. $K_p/R=\dfrac{100}{2.5}=40$, so $1+K_p/R=41$.
2. $\Delta f_{ss}=-\dfrac{100\times0.02}{41}=-\dfrac{2}{41}=\mathbf{-0.049}$ Hz.
3. $\tau=\dfrac{20}{41}=\mathbf{0.49}$ s.
4. Without governor: $\Delta f_{ss}=-100\times0.02=\mathbf{-2}$ Hz and $\tau=20$ s.
5. Check: the ratio $\dfrac{2}{0.049}=41$, so droop control cuts the error and the time constant about 41 times ✓.
:::

### Secondary control by an integrator

:::derive Zero steady-state error
1. Add a controller that integrates the frequency error and moves the set point: $\Delta P_{ref}=-K_i\int\Delta f\,dt$, i.e. $\Delta P_{ref}(s)=-\dfrac{K_i}s\Delta f(s)$
2. Closed loop for a step $\Delta P_D$: $\;\Delta f(s)=\dfrac{-\dfrac{K_p}{1+sT_p}}{1+\dfrac{K_p}{1+sT_p}\Big(\dfrac1R+\dfrac{K_i}s\Big)}\cdot\dfrac{\Delta P_D}s$
3. Final value theorem: $\Delta f(\infty)=\lim_{s\to0}s\,\Delta f(s)$. As $s\to0$, $K_i/s\to\infty$, so the denominator becomes infinite while the numerator stays finite
4. $\Delta f(\infty)=0$
:::

{{fig:lfresp|Frequency after a step load: no governor, governor with droop only, and with integral control added. (b) and (c) come from a simulation with $K_p=100$, $T_p=20$, $R=2.4$, $T_g=0.08$, $T_t=0.3$, $\Delta P_D=0.01$.}}

The integrator keeps moving the set point until $\Delta f=0$. Too large a $K_i$ makes the loop oscillate. The integral of frequency error is also the **time error** of electric clocks, which operators correct by running slightly high or low.

## Two areas joined by a tie line

{{fig:lf2area|Two areas connected by a tie line. A load step in area 1 is shared through the tie.}}

:::derive Tie-line power change
1. Power over the tie: $P_{12}=\dfrac{V_1V_2}{X}\sin(\delta_1-\delta_2)$
2. For small changes: $\Delta P_{12}=T_{12}(\Delta\delta_1-\Delta\delta_2)$, with the synchronising coefficient $T_{12}=\dfrac{V_1V_2}{X}\cos(\delta_{10}-\delta_{20})$
3. A rotor's angle is the integral of its frequency deviation: $\Delta\delta=2\pi\int\Delta f\,dt$
4. $\Delta P_{12}(s)=\dfrac{2\pi T_{12}}{s}\big[\Delta f_1(s)-\Delta f_2(s)\big]$
:::

:::derive Steady state after a load step in area 1 (no AGC)
1. In steady state the areas are in step, so one $\Delta f$ applies to both
2. Area 1 (generation change = load change + extra load damping + export $\Delta P_{12}$): $-\dfrac{\Delta f}{R_1}=\Delta P_{L1}+D_1\Delta f+\Delta P_{12}$
3. Area 2: $-\dfrac{\Delta f}{R_2}=D_2\Delta f-\Delta P_{12}$ (it receives the tie power as extra supply)
4. Add: $-\Delta f(\beta_1+\beta_2)=\Delta P_{L1}$, so $\Delta f=-\dfrac{\Delta P_{L1}}{\beta_1+\beta_2}$
5. From step 3: $\Delta P_{12}=\Delta f\,(D_2+1/R_2)=\beta_2\Delta f=-\dfrac{\beta_2\Delta P_{L1}}{\beta_1+\beta_2}$. The minus sign: area 2 sends power to area 1
:::

:::answer
**Reference equations** (two-area system, steady state after a step load change):

- Governor droop: $\dfrac1R=\dfrac{P_{rated}}{R_{pu}\,f_0}$ [MW/Hz], with $R_{pu}$ the per-unit droop and $f_0$ the nominal frequency, because a $R_{pu}$ fractional frequency change moves the output by one rated power.
- Frequency-bias (area frequency response) constant: $\beta=D+\dfrac1R$ [MW/Hz], where $D$ is the load damping (MW/Hz): the area's total MW response per Hz.
- Both areas end at the same $\Delta f$. Area power balance: $\Delta P_{L}=\beta\,(-\Delta f)+\Delta P_{tie}$ for the area with the load change. Hence $\Delta f=-\dfrac{\Delta P_{L1}}{\beta_1+\beta_2}$.
- Tie flow into the loaded area $=\beta_2\,(-\Delta f)$.

Data: $P_{rated}=1000$ MW, $R_{pu}=0.04$, $f_0=50$ Hz, $D=20$ MW/Hz, $\Delta P_{L1}=100$ MW.

1. $\dfrac1R=\dfrac{1000}{0.04\times50}=\dfrac{1000}{2}=500$ MW/Hz.
2. $\beta_1=\beta_2=D+\dfrac1R=20+500=520$ MW/Hz.
3. $\Delta f=-\dfrac{100}{520+520}=-\dfrac{100}{1040}=\mathbf{-0.096}$ Hz.
4. Extra generation in area 2: $\beta_2\times0.096=520\times0.0962=50$ MW. It reaches area 1 through the tie, so $\Delta P_{tie}=\mathbf{50}$ MW from area 2 to area 1.
5. Check: area 1 supplies $520\times0.0962=50$ MW itself and receives $50$ MW over the tie: $50+50=100$ MW $=\Delta P_{L1}$ ✓.
:::

:::result Area control error and tie-line bias control
$$ACE_i=\Delta P_{tie,i}+B_i\Delta f_i,\qquad B_i\approx\beta_i=D_i+\frac1{R_i}$$

- Each area integrates its own ACE: $\Delta P_{ref,i}=-K_i\int ACE_i\,dt$.
- In steady state both $ACE$ are zero, so $\Delta f=0$ and $\Delta P_{tie}=0$, and the area that suffered the load change picks it up itself.
- Flat-frequency control uses $\Delta f$ only; flat tie-line control uses $\Delta P_{tie}$ only; tie-line bias uses both.
:::

## Voltage and reactive power control

Frequency is common to the whole system. Voltage is **local**: reactive power does not travel well over reactive lines.

:::derive Voltage sensitivity to reactive power
1. For a feeder with series impedance $R+jX$ and receiving-end load $P+jQ$, the voltage drop is approximately $\Delta V\approx\dfrac{RP+XQ}{V}$ (derived on the [Distribution](ps-distribution.html) page)
2. At transmission level $X\gg R$, so $\Delta V\approx\dfrac{XQ}{V}$
3. A change of reactive load $\Delta Q$ gives $\Delta V\approx\dfrac{X\Delta Q}{V}$
4. Express $X$ with the short-circuit MVA at the bus: $X=\dfrac{V^2}{S_{sc}}$. In per unit: $\Delta V_{pu}\approx\dfrac{\Delta Q}{S_{sc}}$
:::

{{fig:qvsys|Bus voltage against reactive load. Connecting a capacitor shifts the line up by $X\Delta Q/V$, which is the voltage raised.}}

A strong bus (large $S_{sc}$) hardly moves when $Q$ changes; a weak one does. Means of control: generator excitation (AVR), on-load tap-changers, shunt capacitors and reactors, synchronous condensers, [SVC and STATCOM](ps-hvdc-facts.html#facts-the-three-knobs).

## Security and contingency analysis

{{fig:secstates|Operating states and the control action that moves the system between them.}}

**N−1 criterion**: the system must stay within limits after the loss of any one element (line, transformer, generator). It is checked by simulating every outage.

### Sensitivity factors (derived)

{{fig:ptdf|A transfer from bus 1 to bus 2 divides over the two paths.}}

:::derive PTDF and LODF in a three-bus triangle
1. DC load flow: line flow $P_{ij}=\dfrac{\theta_i-\theta_j}{x_{ij}}$. Take every $x=1$ pu and bus 2 as reference ($\theta_2=0$)
2. Inject $+1$ at bus 1, withdraw $1$ at bus 2 (so bus 3 has zero injection)
3. Bus 1: $(\theta_1-\theta_2)+(\theta_1-\theta_3)=1\Rightarrow2\theta_1-\theta_3=1$. Bus 3: $(\theta_3-\theta_1)+(\theta_3-\theta_2)=0\Rightarrow2\theta_3-\theta_1=0$
4. $\theta_3=\theta_1/2$, so $2\theta_1-\theta_1/2=1$, $\theta_1=\tfrac23$, $\theta_3=\tfrac13$
5. Flows: $P_{12}=\tfrac23$; $P_{13}=\theta_1-\theta_3=\tfrac13$; $P_{32}=\tfrac13$. These are the **power transfer distribution factors**: $PTDF_{12}=\tfrac23$ and $\tfrac13$ on the path through bus 3
6. **Outage of line 1–2.** Its pre-outage flow was $\tfrac23$. After the outage the whole 1 pu must use 1–3–2, so line 1–3 goes from $\tfrac13$ to $1$: a change of $\tfrac23$. The **line outage distribution factor** is $LODF_{13,12}=\dfrac{\Delta f_{13}}{f_{12}^0}=\dfrac{2/3}{2/3}=1$
:::

PTDFs answer "if I move 1 MW from A to B, how much extra flows on each line?". LODFs answer "if this line trips, how much of its flow lands on each other line?". Together they allow N−1 screening without repeating the load flow for every case.

### Optimal power flow and nodal prices

{{fig:lmp|Two-bus system with a congested line. The cheap generator is limited by the line, so prices differ at the two buses.}}

**Optimal power flow** minimises cost with the full network model: bus voltage limits, line limits, generator limits. Its by-product is the **locational marginal price** (LMP): the cost of serving one more MW at a bus.

:::derive LMP in a two-bus example
1. Gen A costs ₹20/MWh, gen B ₹50/MWh. The load is 150 MW at bus B. The line A→B is limited to 100 MW
2. Cheapest feasible dispatch: A sends the 100 MW limit, B supplies the remaining 50 MW
3. One more MW at bus B: A cannot send it (line full), so B generates it: $LMP_B=₹50$
4. One more MW at bus A (no load there): A supplies it: $LMP_A=₹20$
5. The price gap equals the **shadow price** of the line limit ($₹30$/MWh). Congestion rent $=(50-20)\times100=₹3000$/h
:::

SCADA and EMS gather the data; PMUs give GPS-synchronised phasors (typically 30–120 per second) for wide-area monitoring.

## Synchronising an alternator

{{fig:synclamp|Lamp connections for synchronising. The lamp voltage is the difference between machine and bus voltages.}}

Four conditions must hold before the breaker closes: equal **voltage** (otherwise a circulating reactive current flows), equal **frequency** (otherwise the phase angle keeps drifting), the same **phase sequence**, and zero **phase angle** (otherwise a large power surge). 

:::derive Lamp beat
1. Machine and bus voltages of equal magnitude $E$ with a phase difference $\delta$ that grows as $\delta=2\pi\,\Delta f\,t$ (where $\Delta f=f_{machine}-f_{bus}$)
2. Voltage across a lamp: $|E-Ee^{j\delta}|=2E\sin\dfrac\delta2$
3. Dark when $\delta=0$ (and every $2\pi$), brightest when $\delta=\pi$. So the lamp flashes at a beat frequency $|f_{machine}-f_{bus}|$
4. In the three-dark-lamp connection all three go dark together only when the phase sequence is right; with the wrong sequence they flicker one after the other
5. In the bright–dark connection (one lamp straight, two crossed) the lamps light in rotation, and the direction of rotation shows whether the incoming machine is fast or slow
:::

:::why Why close the breaker when the incoming machine is slightly fast?

- Slightly fast means the machine leads the bus; after closing it supplies a small positive power and acts as a generator.
- If it were slightly slow it would act as a motor, the reverse-power relay would trip, and the set would have to be re-synchronised.
:::

## Key points

- Economic dispatch: equal incremental cost $dC_i/dP_i=\lambda$; with losses $L_i\,dC_i/dP_i=\lambda$, $L_i=1/(1-\partial P_L/\partial P_i)$.
- A unit at a limit is held there; the others share at equal $\lambda$.
- Initial RoCoF $=-\Delta Pf_0/(2H)$.
- Droop: $\Delta P=-\Delta f/R$. Shares $\propto S_i/R_i$. Area response $\beta=D+1/R$; steady error $-\Delta P_L/\beta$.
- Governor = primary control; AGC = secondary (removes the error); dispatch = tertiary.
- Hydro turbine: $\dfrac{1-sT_w}{1+0.5sT_w}$ (wrong-way start); reheat turbine adds $\dfrac{1+sF_{HP}T_r}{1+sT_r}$.
- ACE $=\Delta P_{tie}+B\,\Delta f$, $B\approx\beta$.
- $\Delta V\approx X\Delta Q/V=\Delta Q/S_{sc}$ in pu. $P$–$f$ and $Q$–$V$ loops are nearly independent.
- N−1 security; PTDF and LODF for screening; LMP differs between buses when lines congest.

## Scaling and proportionality

| Change | Effect |
|---|---|
| droop halved | unit takes twice the share of a load step |
| load damping up | smaller steady $\Delta f$ |
| $H$ doubled | initial rate of frequency fall halved |
| $S_{sc}$ doubled | voltage sensitivity to $\Delta Q$ halved |

## Practice numericals

**1.** $IC_1=20+0.1P_1$, $IC_2=25+0.08P_2$ (₹/MWh), load 300 MW. Dispatch.

:::answer
**Reference equations** (economic dispatch, neglecting losses). For minimum cost, all units must run at the same incremental cost $\lambda$, and the sum of outputs must equal the demand:
$$IC_1=IC_2=\lambda,\qquad P_1+P_2=P_D$$
**Why.** Minimise $C_1(P_1)+C_2(P_2)$ with $P_2=P_D-P_1$: set $\dfrac{dC_1}{dP_1}-\dfrac{dC_2}{dP_2}=0$.

1. $20+0.1P_1=25+0.08(300-P_1)=49-0.08P_1$.
2. $0.18P_1=29\Rightarrow P_1=$ **161.1 MW**.
3. $P_2=300-161.1=$ **138.9 MW**.
4. $\lambda=20+0.1\times161.1=$ **36.11 ₹/MWh** (also $25+0.08\times138.9=36.11$ ✓).
:::

**2.** Two generators of 200 MW and 400 MW, each 4% droop, share a 300 MW load increase. Find each share.

:::answer
**Reference equation** (governor droop). Droop $R$ in per unit means a frequency change of $R$ pu moves the output by 1 pu. In natural units: $\Delta P_i=-\dfrac{\Delta f}{R_{Hz/MW,i}}$ with $R_{Hz/MW,i}=\dfrac{R_{pu}\,f_0}{P_{rated,i}}$.

1. Machine 1: $R_1=\dfrac{0.04\times50}{200}=0.01$ Hz/MW, so its stiffness is $\dfrac1{R_1}=100$ MW/Hz.
2. Machine 2: $R_2=\dfrac{0.04\times50}{400}=0.005$ Hz/MW, stiffness $200$ MW/Hz.
3. Common frequency change for 300 MW: $\Delta f=-\dfrac{300}{100+200}=-1$ Hz (2 % of 50 Hz).
4. Shares: $\Delta P_1=100\times1=$ **100 MW**, $\Delta P_2=200\times1=$ **200 MW**. They are in proportion to the ratings because the droops are equal in per unit.
:::

**3.** $R=2.4$ Hz/pu, $D=0.00833$ pu/Hz, load step 0.01 pu. Find $\Delta f$.

:::answer
**Reference equations** (steady-state frequency deviation after a load step $\Delta P_L$, all in pu on the system base):
$$\Delta f=-\frac{\Delta P_L}{\beta},\qquad\beta=\frac1R+D$$
$\beta$ is the area frequency-response characteristic (pu/Hz): $1/R$ is the governor's response, and $D$ the load's own reduction with frequency.

1. $\dfrac1R=\dfrac1{2.4}=0.4167$ pu/Hz.
2. $\beta=0.4167+0.00833=0.425$ pu/Hz.
3. $\Delta f=-\dfrac{0.01}{0.425}=$ **−0.0235 Hz**.
:::

**4.** A system loses 0.1 pu of generation. $H=5$ s, $f_0=50$ Hz. Find the initial RoCoF and the time to reach 49 Hz if nothing else acts.

:::answer
**Reference equations.** From the swing equation $\dfrac{2H}{f_0}\dfrac{df}{dt}=\Delta P_m-\Delta P_L$ in per unit:
$$\text{RoCoF}=\frac{df}{dt}=\frac{f_0\,(\Delta P_m-\Delta P_L)}{2H}$$
1. Loss of 0.1 pu generation: $\Delta P_m-\Delta P_L=-0.1$.
2. $\dfrac{df}{dt}=\dfrac{50\times(-0.1)}{2\times5}=$ **−0.5 Hz/s**.
3. Time to fall from 50 to 49 Hz ($\Delta f=-1$ Hz) at constant rate: $t=\dfrac{1}{0.5}=$ **2 s**. (In practice governors and load damping act first and slow the fall.)
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). $IC_1=0.02P_1+20$, $IC_2=0.04P_2+16$, $P_D=300$ MW, no losses.

:::answer
**Reference equations:** $IC_1=IC_2=\lambda$ and $P_1+P_2=P_D$.

1. $P_2=300-P_1$.
2. $0.02P_1+20=0.04(300-P_1)+16=28-0.04P_1$.
3. $0.06P_1=8\Rightarrow P_1=$ **133.3 MW**, $P_2=$ **166.7 MW**.
4. $\lambda=0.02\times133.3+20=$ **22.67**.
:::

**B.** <span class="tag">GATE</span> Practice. $P_L=0.001P_1^2$, plant 1 at 100 MW. Penalty factor.

:::answer

**Reference equations** (coordination with losses):

- Minimum cost requires $\dfrac{dC_i}{dP_i}\,L_i=\lambda$, with the penalty factor
$$L_i=\frac{1}{1-\dfrac{\partial P_L}{\partial P_i}}$$
**Why.** An extra MW at plant $i$ delivers only $1-\partial P_L/\partial P_i$ MW to the load (the rest is extra loss), so its effective cost is $IC_i/(1-\partial P_L/\partial P_i)$.

1. $\dfrac{\partial P_L}{\partial P_1}=0.002P_1=0.002\times100=0.2$.
2. $L_1=\dfrac1{1-0.2}=$ **1.25**.
:::

**C.** <span class="tag">PSC / KSEB</span> Practice. Two 1000 MW areas, $\beta=520$ MW/Hz each. A 100 MW load rises in area 1. Find $\Delta f$ and the tie flow without AGC.

:::answer
**Reference equations** (two areas, no AGC; the load rise is in area 1):
$$\Delta f=-\frac{\Delta P_L}{\beta_1+\beta_2},\qquad P_{tie,2\to1}=\beta_2\,\lvert\Delta f\rvert$$
1. $\Delta f=-\dfrac{100}{520+520}=$ **−0.0962 Hz**.
2. Area 2's governors also respond to the fall in frequency: extra generation $=\beta_2\lvert\Delta f\rvert=520\times0.0962=$ **50 MW**, all of which flows over the tie into area 1.
3. Area 1 produces 50 MW more itself. Total $50+50=100$ MW matches the load rise ✓. (Without AGC the frequency and the tie flow remain off-nominal; AGC corrects both.)
:::

**D.** <span class="tag">GATE</span> Practice. A 3-bus system has equal line reactances. A 1 pu transfer from bus 1 to bus 2 is made. What flow appears on the direct line?

:::answer
**Reference equation** (parallel paths share in inverse proportion to reactance, from the DC power-flow equation $P=\Delta\delta/X$ with the same $\Delta\delta$ across both paths).

1. Direct line: reactance $X$. Indirect path through bus 3: two lines in series, $2X$.
2. Flow $\propto1/X$: direct : indirect $=\dfrac1X:\dfrac1{2X}=2:1$.
3. Direct $=\dfrac23\times1=$ **2/3 pu**; through bus 3 $=\dfrac13$ pu.
:::

## Past exam questions (worked)

<span class="tag">IES 2010</span> Load 1260 MW at 50 Hz varies 1.5% for 1% frequency change; $R=0.0025$ Hz/MW. 60 MW is suddenly tripped. Find the steady frequency change.

:::answer
**Reference equations:**
$$\Delta f=-\frac{\Delta P_{gen}-\Delta P_{load}}{1/R+D}\ \ (\text{Hz}),\qquad D=\frac{\%\text{ load change}}{\%\text{ frequency change}}\times\frac{P_L}{f_0\times\%}$$
1. Load frequency sensitivity: 1.5 % of 1260 MW $=18.9$ MW for 1 % of 50 Hz $=0.5$ Hz, so $D=\dfrac{18.9}{0.5}=37.8$ MW/Hz.
2. Governor: $\dfrac1R=\dfrac1{0.0025}=400$ MW/Hz.
3. Combined stiffness $=400+37.8=437.8$ MW/Hz.
4. The 60 MW is **load that is tripped** (the system generates 60 MW more than it needs), so the frequency rises: $\Delta f=+\dfrac{60}{437.8}=$ **+0.137 Hz**. (If 60 MW of generation were tripped, the change would be $-0.137$ Hz.)
:::

<span class="tag">IES 2015</span> A 3-phase, 4-pole alternator is to be synchronised to a 50 Hz bus. Find the lamp beat frequency at 1490 and 1510 rpm, and the better case for closing.

:::answer
**Reference equations:**
$$f=\frac{PN}{120}\ (\text{Hz, with }N\text{ in rpm}),\qquad f_{beat}=\lvert f-f_{bus}\rvert$$
1. At 1490 rpm: $f=\dfrac{4\times1490}{120}=49.67$ Hz, so $f_{beat}=\lvert49.67-50\rvert=0.33$ Hz.
2. At 1510 rpm: $f=\dfrac{4\times1510}{120}=50.33$ Hz, so $f_{beat}=0.33$ Hz.
3. Both give the same beat frequency (the lamps flicker once every 3 s). The lamp rate does not show which side the machine is on.
4. Close at **1510 rpm** (slightly fast). The rotor is then a little ahead of the bus, so at closing it delivers real power as a generator. If it were slow it would take power from the bus and motor, and the reverse-power relay could trip.
:::

<span class="tag">IES 2015</span> Generator 1 (no-load 51.5 Hz, slope 1 MW/Hz) and generator 2 (51 Hz, 0.8 MW/Hz; value as read from a scanned paper) share 2.5 MW. Find frequency and sharing, then raise set point 2 by 0.5 Hz.

:::answer

**Reference equations** (droop lines):

- Output $P_i=s_i\,(f_{0i}-f)$, where $s_i$ is the slope in MW/Hz and $f_{0i}$ the no-load frequency.
- Sharing: both machines run at the same frequency and the outputs add to the load.

**Machine 1 and machine 2 on their own droop lines:**

1. Write each output from its droop line, $P=s\,(f_0-f)$:
   - $P_1=1.0\,(51.5-f)=51.5-f$
   - $P_2=0.8\,(51-f)=0.8\times51-0.8f=40.8-0.8f$
2. Both machines run at the same frequency $f$ and together supply the load:
   $$P_1+P_2=2.5$$
3. Substitute the two expressions:
   $$(51.5-f)+(40.8-0.8f)=2.5$$
4. Collect the constants: $51.5+40.8=92.3$.
5. Collect the terms in $f$: $-f-0.8f=-1.8f$.
6. So the equation is $92.3-1.8f=2.5$.
7. Move $1.8f$ to the right and $2.5$ to the left: $92.3-2.5=1.8f$, that is $89.8=1.8f$.
8. Divide by $1.8$: $f=\dfrac{89.8}{1.8}=$ **49.89 Hz**.
9. Put $f$ back into each line:
   - $P_1=51.5-49.89=$ **1.61 MW**
   - $P_2=0.8\,(51-49.89)=0.8\times1.11=$ **0.89 MW**
10. Check: $1.61+0.89=2.50$ MW $=$ the load ✓.

**Raise the set point of machine 2 by 0.5 Hz** (its no-load frequency becomes $51+0.5=51.5$ Hz; machine 1 is unchanged).

11. New line for machine 2: $P_2=0.8\,(51.5-f)=0.8\times51.5-0.8f=41.2-0.8f$.
12. Load balance: $(51.5-f)+(41.2-0.8f)=2.5$.
13. Constants: $51.5+41.2=92.7$. Terms in $f$: $-1.8f$. So $92.7-1.8f=2.5$.
14. Move terms: $92.7-2.5=1.8f$, that is $90.2=1.8f$.
15. Divide: $f=\dfrac{90.2}{1.8}=$ **50.11 Hz**.
16. Put back: $P_1=51.5-50.11=$ **1.39 MW** and $P_2=0.8\,(51.5-50.11)=0.8\times1.39=$ **1.11 MW**.
17. Check: $1.39+1.11=2.50$ MW ✓.
18. The frequency rises and the load moves towards machine 2. To move load without changing the frequency, raise set point 2 and lower set point 1 together.
:::

## Interview questions

**Why does frequency indicate real-power balance?**

:::answer
**Reasoning with the swing equation.**

1. All synchronous machines are locked together at one frequency. The rotor kinetic energy $E_k=\tfrac12J\omega^2$ is a store: $\dfrac{dE_k}{dt}=P_{gen}-P_{load}$ (more exactly $\dfrac{2H}{f_0}\dfrac{df}{dt}=\Delta P$).
2. If generation exceeds load, the surplus goes into the rotors, which speed up (frequency rises); if load is greater the rotors give up energy and slow down.
3. So frequency is the same everywhere in the system and shows the **real-power** balance. Voltage, by contrast, is a local quantity set by reactive power flows at each bus.
:::

**Why equal incremental cost and not equal load?**

:::answer

- **Reasoning.** Two units supply a fixed total.
- Unit 1 has incremental cost $IC_1$ and unit 2 has $IC_2$ (cost of the next MW).

1. Move $\delta P$ MW from the dearer unit (say unit 1, $IC_1>IC_2$) to the cheaper one. The cost falls by $IC_1\delta P$ and rises by $IC_2\delta P$: a net saving $(IC_1-IC_2)\delta P>0$.
2. Savings continue until $IC_1=IC_2$. At that point no shift can help, which is the minimum.
3. Equal *loads* would be optimal only for identical cost curves. In general units have different curves, so the optimum has unequal loads but equal $IC$ (with limits $P_{min}\le P\le P_{max}$ respected).
:::

**Why does integral control restore frequency when droop cannot?**

:::answer
**Reasoning with the equations.**

1. Droop control: $\Delta P_m=-\dfrac1R\Delta f$. To keep the valve open by a nonzero $\Delta P_m$ needs a nonzero steady $\Delta f$ ($\Delta f=-R\,\Delta P_m$). So droop alone leaves an offset.
2. Add an integrator to the speed-changer (AGC): $\Delta P_{ref}=-K_i\int\Delta f\,dt$.
3. The integral keeps changing as long as $\Delta f\neq0$, so equilibrium is possible only at $\Delta f=0$. The offset is removed.
:::

**Why does a hydro turbine first respond the wrong way?**

:::answer
**Reasoning with the transfer function.** For a hydro turbine, with water starting time $T_w=\dfrac{L\,v}{gH}$:
$$\frac{\Delta P_m(s)}{\Delta G(s)}=\frac{1-T_ws}{1+\tfrac12T_ws}$$
1. The zero is at $s=+1/T_w$ (right half-plane): a **non-minimum-phase** system.
2. When the gate suddenly opens, the water in the penstock cannot accelerate at once. The flow is still the old value, but the area is larger, so the velocity head at the turbine drops. So the turbine power first **falls** (initial value $=-2\times$ the final change) and only then rises as the water accelerates.
3. This is why hydro governors need transient droop compensation (a large temporary droop) to avoid instability.
:::

**Why do nodal prices differ?**

:::answer

- **Reasoning with an example.** The nodal (locational marginal) price at a bus is the cost of supplying one more MW at that bus.
- It has three parts: energy, loss and congestion.

1. Example: bus 1 has cheap generation (₹20/MWh), bus 2 has dear generation (₹40/MWh), connected by a line limited to 100 MW.
2. If the load at bus 2 is below 100 MW, cheap power covers it and both buses cost ₹20.
3. Once the line is full, an extra MW at bus 2 must come from the local dear unit, so the price there is ₹40 while bus 1 stays at ₹20. The difference ₹20 is the **congestion cost**.
4. Losses also make a MW at a remote bus cost more than the same MW near the generators.
:::
