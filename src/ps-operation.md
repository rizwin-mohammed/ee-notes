# Generation, economic operation and control

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $C_i(P_i)$, $IC_i$ | fuel cost (₹/h), incremental cost $dC_i/dP_i$ |
| $\lambda$ | system incremental cost |
| $B_{ij}$, $P_L$, $L_i$ | loss coefficients, loss, penalty factor |
| $R$, $D$, $M=2H$ | droop, load damping, inertia constant |
| $\Delta f$ | frequency deviation |

## The idea first

Demand changes every second. Economy decides who should carry it (equal incremental cost); control keeps frequency (a matter of real power) and voltage (a matter of reactive power) where they should be.

## Power stations

| Type | Key relation or fact |
|---|---|
| Hydro | $P=\rho gQH\eta$; Pelton (high head), Francis (medium), Kaplan (low) |
| Thermal | Rankine cycle; reheat and regeneration raise efficiency |
| Nuclear | moderator slows neutrons, control rods absorb them, coolant removes heat |
| Gas turbine | fast starting, used for peaks; combined cycle is most efficient |
| Base load | nuclear, large thermal, run-of-river |
| Peak load | gas, pumped storage, reservoir hydro |

## Economic load dispatch

Fuel cost $C_i=a_i+b_iP_i+c_iP_i^2$; incremental cost $IC_i=b_i+2c_iP_i$.

:::derive Lagrange method
1. Minimise $\sum C_i$ with $\sum P_i=P_D+P_L$
2. $\mathcal L=\sum C_i+\lambda(P_D+P_L-\sum P_i)$
3. Set $\partial\mathcal L/\partial P_i=0$
4. $\dfrac{dC_i}{dP_i}=\lambda\left(1-\dfrac{\partial P_L}{\partial P_i}\right)$
:::

:::result Coordination equation
$$\frac{dC_i}{dP_i}L_i=\lambda,\qquad L_i=\frac1{1-\partial P_L/\partial P_i}$$
Without losses: equal incremental costs. A unit at a limit is fixed there and the rest share λ.
:::

**Loss formula:** $P_L=\sum\sum P_mB_{mn}P_n$, so $\partial P_L/\partial P_i=2\sum_nB_{in}P_n$.

**Unit commitment** chooses which units run, considering start-up cost, minimum up and down times, ramp rates and spinning reserve (priority list, dynamic programming, MILP). **Hydrothermal scheduling** adds the water-availability constraint.

## Load frequency control

{{fig:droop|Governor droop characteristic.}}

:::derive Steady state
1. Governor: $\Delta P_m=-\Delta f/R$
2. Load: $\Delta P_e=\Delta P_L+D\Delta f$
3. Steady state: $\Delta P_m=\Delta P_e$
4. $\Delta f=-\dfrac{\Delta P_L}{D+1/R}$
:::

:::result
$$\Delta f_{ss}=-\frac{\Delta P_L}{D+1/R}=-\frac{\Delta P_L}{\beta}$$
Parallel units share load as $\Delta P_i\propto1/R_i$ (on a common MW base).
:::

### The speed-governing system, element by element <span class="tag">GATE</span> <span class="tag">IES</span>

Four parts: **fly-ball speed governor** (senses speed), **linkage** (compares it with the setting), **hydraulic amplifier** (pilot valve and piston, gives force) and **speed changer** (sets the load reference).

:::derive Governor transfer function
1. The linkage gives the pilot-valve signal $\Delta P_g=\Delta P_{ref}-\dfrac{\Delta f}R$
2. Oil flow is proportional to the pilot-valve opening, and the piston integrates the oil flow
3. The valve position feeds back through the linkage and closes the pilot valve
4. So $T_g\dfrac{d\,\Delta P_v}{dt}+\Delta P_v=\Delta P_g$
5. $\Delta P_v(s)=\dfrac{\Delta P_g(s)}{1+sT_g}$
:::

**Turbine (non-reheat):** steam volume between valve and blades delays the power: $\dfrac{\Delta P_m}{\Delta P_v}=\dfrac1{1+sT_t}$. A reheat turbine adds the factor $\dfrac{1+sK_rT_r}{1+sT_r}$. A hydro turbine behaves as $\dfrac{1-sT_w}{1+0.5sT_w}$: the output first moves the **wrong way** because of water inertia.

:::derive Generator and load
1. Stored kinetic energy $W=HS_r\left(\dfrac{f}{f_0}\right)^2$
2. $\dfrac{dW}{dt}\approx\dfrac{2HS_r}{f_0}\dfrac{d\,\Delta f}{dt}$
3. Power balance in pu: $\Delta P_m-\Delta P_D=\dfrac{2H}{f_0}\dfrac{d\,\Delta f}{dt}+D\,\Delta f$
4. Laplace: $\Delta f=(\Delta P_m-\Delta P_D)\dfrac{K_p}{1+sT_p}$
:::

{{fig:lfc_loop|Single-area load frequency control loop. The dashed block is the secondary (integral) control.}}

### Static and dynamic response

With all blocks and no integral control:

$$\Delta f(s)=-\frac{\dfrac{K_p}{1+sT_p}}{1+\dfrac1R\,\dfrac{K_p}{(1+sT_g)(1+sT_t)(1+sT_p)}}\,\Delta P_D(s)$$

:::derive Approximate time response
1. $T_g,T_t\ll T_p$: set them to zero
2. $\Delta f(s)=-\dfrac{K_pR}{R(1+sT_p)+K_p}\cdot\dfrac{\Delta P_D}{s}$
3. Inverse Laplace
:::

:::result
$$\Delta f(t)=-\frac{RK_p}{R+K_p}\Delta P_D\left(1-e^{-t/\tau}\right),\qquad\tau=\frac{RT_p}{R+K_p}$$
:::

Example: $K_p=100$ Hz/pu, $T_p=20$ s, $R=2.5$ Hz/pu, $\Delta P_D=0.02$: final $\Delta f=-0.049$ Hz with $\tau=0.49$ s. Without the governor the change would be $K_p\Delta P_D=-2$ Hz with $\tau=20$ s: the governor loop makes the response about 40 times smaller and faster.

### Integral (secondary) control

The integrator sets $\Delta P_{ref}=-K_i\int\Delta f\,dt$. It keeps acting until $\Delta f=0$, so the steady-state error is zero. Too large a $K_i$ makes the loop oscillatory. The integral of $\Delta f$ is the **time error** of electric clocks.

### Two areas joined by a tie line

:::derive Tie-line power
1. $P_{12}=\dfrac{V_1V_2}{X}\sin(\delta_1-\delta_2)$
2. Small change: $\Delta P_{12}=T_{12}(\Delta\delta_1-\Delta\delta_2)$ with $T_{12}=\dfrac{V_1V_2}{X}\cos(\delta_{10}-\delta_{20})$
3. $\Delta\delta=2\pi\int\Delta f\,dt$
4. $\Delta P_{12}(s)=\dfrac{2\pi T_{12}}{s}\,[\Delta f_1(s)-\Delta f_2(s)]$
:::

:::derive Steady state for a load step in area 1
1. Both areas settle at one frequency change $\Delta f$
2. Area 1: $-\Delta f/R_1-\Delta P_{L1}=D_1\Delta f+\Delta P_{12}$
3. Area 2: $-\Delta f/R_2=D_2\Delta f-\Delta P_{12}$
4. Add: $\Delta f=-\Delta P_{L1}/(\beta_1+\beta_2)$; put into step 3 for $\Delta P_{12}$
:::

**Secondary control (AGC):** each area integrates its area control error

$$ACE_i=\Delta P_{tie,i}+B_i\Delta f,\qquad B_i=D_i+\frac1{R_i}\ \text{(usual choice)}$$

so that finally both $\Delta f$ and the tie-line change are zero, and **each area meets its own load change** (tie-line bias control). Flat-frequency control uses only $\Delta f$; flat tie-line control only $\Delta P_{tie}$.

Without AGC:

$$\Delta f=-\frac{\Delta P_{L1}}{\beta_1+\beta_2},\qquad\Delta P_{12}=-\frac{\beta_2\,\Delta P_{L1}}{\beta_1+\beta_2}$$

## Voltage and reactive control

Excitation (AVR), tap-changing transformers, shunt capacitors and reactors, synchronous condensers, SVC and STATCOM. Approximately $\Delta V/V\approx Q X/V^2$: a bus voltage sensitivity of $\Delta V_{pu}\approx\Delta Q/S_{sc}$.

## Security and contingency analysis

States: **normal → alert → emergency → in extremis → restorative**. **N−1 criterion:** the system must survive the loss of any one element.

- DC load flow sensitivity: **PTDF** (change in line flow per injection change) and **LODF** (flow shift per outaged line flow).
- **Optimal power flow** minimises cost subject to full network limits; nodal prices are **locational marginal prices**, differing when lines congest.
- SCADA and EMS collect data; PMUs give time-synchronised phasors through GPS.

## Economic dispatch with losses

:::derive Coordination equation
1. Minimise $\sum C_i$ with $\sum P_i=P_D+P_L$
2. Lagrangian $\sum C_i-\lambda(\sum P_i-P_D-P_L)$
3. Differentiate by $P_i$: $IC_i-\lambda(1-\partial P_L/\partial P_i)=0$
:::

:::result
$$L_i\,IC_i=\lambda,\qquad L_i=\frac1{1-\partial P_L/\partial P_i},\qquad P_L=\sum_i\sum_jP_iB_{ij}P_j,\qquad\frac{\partial P_L}{\partial P_i}=2\sum_jB_{ij}P_j$$
:::

Without losses $IC_1=IC_2=\dots=\lambda$. A unit at a limit is fixed there and the rest share the remainder.

## Key points

- Economic dispatch: equal incremental cost $dC_i/dP_i=\lambda$; with losses $\lambda=L_i\,dC_i/dP_i$, $L_i=1/(1-\partial P_L/\partial P_i)$.
- A unit at a limit is held there; the rest share at equal $\lambda$.
- Droop $R$: $\Delta P=-\Delta f/R$. Units share load change inversely to pu droop on a common base.
- Area frequency response $\beta=D+1/R$; steady error $\Delta f=-\Delta P_L/\beta$.
- Governor = primary control; AGC = secondary (removes the error); dispatch = tertiary.
- $P$–$f$ loop and $Q$–$V$ loop are nearly independent.
- ACE $=\Delta P_{tie}+B\,\Delta f$.

## Scaling and proportionality

| Change | Effect |
|---|---|
| droop halved | unit takes twice the share of a load step |
| load damping up | smaller steady $\Delta f$ |
| $H$ doubled | initial rate of frequency fall halved |

## Practice numericals

**1.** $IC_1=20+0.1P_1$, $IC_2=25+0.08P_2$ (Rs/MWh), load 300 MW. Dispatch.

:::answer
$20+0.1P_1=25+0.08(300-P_1)$ gives $0.18P_1=29$, $P_1=161.1$ MW, $P_2=138.9$ MW, $\lambda=36.11$.
:::

**2.** Two generators of 200 MW and 400 MW, each 4% droop, share a 300 MW load increase. Find each share.

:::answer
Equal per-unit droop means shares in proportion to rating: 100 MW and 200 MW.
:::

**3.** $R=2.4$ Hz/pu, $D=0.00833$ pu/Hz, load step 0.01 pu. Find $\Delta f$.

:::answer
$\beta=0.4167+0.0083=0.425$. $\Delta f=-0.0235$ Hz.
:::

## Frequency-dependent load

If load changes $k\%$ for a 1% frequency change:

$$D=\frac{k\,P_{load}}{f_0}\ \text{MW/Hz},\qquad\Delta f=-\frac{\Delta P}{D+1/R}$$

## Droop lines of two generators

Write each as $P_i=S_{pi}(f_{nl,i}-f)$ and set $\sum P_i=P_{load}$. Raising a governor set point shifts its line up. To move load from unit 1 to unit 2 at constant frequency, raise unit 2's set point and lower unit 1's by corresponding amounts.

## Synchronising with lamps

With lamps across the same phases (dark-lamp method) all three flicker together if the phase sequence is right, and rotate if it is wrong. With one lamp straight and two crossed (bright–dark), the lamps light in rotation, and the direction shows whether the incoming machine is fast or slow. Beat frequency $=|f_{inc}-f_{bus}|$. Close when slightly **fast**, so that it takes load as a generator.

## Past exam questions (worked)

<span class="tag">IES 2010</span> Load 1260 MW at 50 Hz varies 1.5% for 1% frequency change; $R=0.0025$ Hz/MW. 60 MW is suddenly tripped. Find the steady frequency change.

:::answer
$D=1.5\times1260/(100\times0.5)=37.8$ MW/Hz, $1/R=400$. $\Delta f=60/437.8=+0.137$ Hz.
:::

<span class="tag">IES 2015</span> A 3-phase, 4-pole alternator is to be synchronised to a 50 Hz bus. Find the lamp beat frequency at 1490 and 1510 rpm, and the better case for closing.

:::answer
49.67 Hz and 50.33 Hz, so both beat at 0.33 Hz. Close at **1510 rpm**: the machine then delivers power on closing instead of motoring.
:::

<span class="tag">IES 2015</span> Generator 1 (no-load 51.5 Hz, slope 1 MW/Hz) and generator 2 (51 Hz, 0.8 MW/Hz; value as read from a scanned paper) share 2.5 MW. Find frequency and sharing, then raise set point 2 by 0.5 Hz.

:::answer
$(51.5-f)+0.8(51-f)=2.5$: $f=49.89$ Hz, $P_1=1.61$, $P_2=0.89$ MW.
After raising: $f=50.11$ Hz, $P_1=1.39$, $P_2=1.11$ MW. To shift load at constant frequency, raise set point 2 and lower set point 1 together.
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice (NAT). $IC_1=0.02P_1+20$, $IC_2=0.04P_2+16$, $P_D=300$ MW, no losses.

:::answer
$0.02P_1+20=0.04(300-P_1)+16$, $P_1=133.3$, $P_2=166.7$ MW, $\lambda=22.67$.
:::

**B.** <span class="tag">GATE</span> Practice. $P_L=0.001P_1^2$, plant 1 at 100 MW. Penalty factor.

:::answer
$\partial P_L/\partial P_1=0.2$, $L_1=1.25$.
:::

## Interview questions

**Why does frequency indicate real power balance?**

:::answer
Any mismatch is taken from or stored in rotor kinetic energy, changing speed everywhere. Voltage is local and follows reactive balance.
:::

**Why equal incremental cost and not equal load?**

:::answer
If two units differ in $IC$, moving 1 MW from the dearer to the cheaper saves money.
:::

**Why does integral control restore frequency when droop cannot?**

:::answer
Droop needs a steady error to keep the valve open; an integrator stops only at zero error.
:::

**Why is voltage a local matter and frequency a system one?**

:::answer
Frequency is common to all synchronous machines; reactive power does not travel well over reactance.
:::
