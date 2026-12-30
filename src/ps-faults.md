# Fault analysis

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $a=1\angle120^\circ$ | rotation operator |
| $V_0,V_1,V_2$; $I_0,I_1,I_2$ | sequence components of phase a |
| $Z_0,Z_1,Z_2$; $Z_n$, $Z_f$ | sequence, neutral and fault impedances |
| $E$ | pre-fault phase EMF |
| SCC | short-circuit capacity (MVA) |

Per unit; phase a is the reference; bolted fault unless $Z_f$ is stated.

## The idea first

An unbalanced set of three phasors splits into three balanced sets, each of which sees a simple per-phase network. The type of fault only decides how those three networks are joined.

{{fig:seqnet|The three sequence networks of a generator. The neutral impedance appears as 3Zn in the zero sequence only.}}

## Three-phase short circuit of a generator

Flux linkage in closed windings cannot change instantly, so induced currents in the damper and field windings oppose the armature flux. The effective reactance is small at first and grows as these currents die.

| Period | Reactance | Lasts about | RMS current |
|---|---|---|---|
| Subtransient | $X_d''$ | few cycles | $E/X_d''$ |
| Transient | $X_d'$ | up to seconds | $E/X_d'$ |
| Steady state | $X_d$ | — | $E/X_d$ |

$X_d''<X_d'<X_d$. There is also a decaying **DC offset**, largest when the fault occurs at voltage zero in a reactive circuit. The first peak can reach about $1.8\sqrt2I''$.

Use $X_d''$ for momentary duty, $X_d'$ for stability.

:::derive
1. Pre-fault voltage 1 pu
2. $I_f=1/X_{th}$ pu
3. Fault MVA pu $=VI=1/X_{th}$
4. Multiply by $S_{base}$
5. Amperes: divide by $\sqrt3V$
:::

:::result Short-circuit level
$$\text{SC MVA}=\frac{S_{base}}{X_{th,pu}},\qquad I_f=\frac{\text{SC MVA}}{\sqrt3V_{kV}}\ \text{kA}$$
A current-limiting reactor raises $X_{th}$ and lowers the breaker duty.
:::

## Symmetrical components

**Fortescue's theorem:** any unbalanced set = positive + negative + zero sequence sets. With $a=1\angle120^\circ$, $1+a+a^2=0$:

$$\begin{bmatrix}V_a\\V_b\\V_c\end{bmatrix}=\begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix}\begin{bmatrix}V_0\\V_1\\V_2\end{bmatrix},\qquad\begin{bmatrix}V_0\\V_1\\V_2\end{bmatrix}=\frac13\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}\begin{bmatrix}V_a\\V_b\\V_c\end{bmatrix}$$

- Power: $S=3(V_0I_0^*+V_1I_1^*+V_2I_2^*)$.
- Neutral current $I_n=3I_0$. No neutral path means $I_0=0$.
- Line-to-line voltages never contain zero sequence.

### What A is, and why $A^TA^*=3U$

$A$ is the **transformation matrix** that builds phase quantities from sequence quantities: $V_{abc}=AV_{012}$.

$$A=\begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix},\qquad a=1\angle120^\circ$$

$U$ is the **identity (unit) matrix**, not a voltage.

:::derive A transpose times A conjugate, line by line
1. Operator facts: $a^2=1\angle240^\circ$, $a^3=1$, $1+a+a^2=0$
2. $A$ is symmetric, so $A^T=A$
3. Conjugating swaps the operators: $a^*=a^2$ and $(a^2)^*=a$
4. So $A^*=\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}$
5. Row 1 × column 1: $1+1+1=3$
6. Row 2 $(1,a^2,a)$ × column 2 $(1,a,a^2)$: $1+a^3+a^3=3$
7. Row 3 × column 3: $1+a^3+a^3=3$
8. Row 1 × column 2: $1+a+a^2=0$
9. Row 2 × column 1: $1+a^2+a=0$
10. Row 2 × column 3 $(1,a^2,a)$: $1+a^4+a^2=1+a+a^2=0$
11. All diagonal terms are 3, all others 0: the product is $3U$
12. Hence also $A^{-1}=\tfrac13A^*$
:::

## Symmetrical component power

:::derive Three-phase power from sequence quantities
1. $S=V_{abc}^T\,I_{abc}^*$
2. Put $V_{abc}=AV_{012}$ and $I_{abc}=AI_{012}$
3. Transpose rule: $(AV)^T=V^TA^T$
4. $S=V_{012}^T\,(A^TA^*)\,I_{012}^*$
5. $A^TA^*=3U$, where $U$ is the identity matrix
6. So $S=3(V_0I_0^*+V_1I_1^*+V_2I_2^*)$
:::

:::result
$$S_{3\phi}=3\,(V_0I_0^*+V_1I_1^*+V_2I_2^*)$$
:::

## Sequence impedances

| Element | Positive | Negative | Zero |
|---|---|---|---|
| Generator | $X_1$, has the EMF | $\approx(X_d''+X_q'')/2$ | small $X_0$, plus $3Z_n$ |
| Line | $Z_1$ | $Z_1$ | about $2$–$3.5\,Z_1$ |
| Transformer | $X$ | $X$ | depends on connection |

Line zero-sequence is high because all three currents return through earth: $Z_0=Z_s+2Z_m$, $Z_1=Z_s-Z_m$.

| Transformer connection | Zero-sequence path |
|---|---|
| Yg–Yg | passes through |
| Yg–Δ | path to ground on the Yg side only; none into the Δ-side line |
| Yg–Y, Y–Δ, Y–Y, Δ–Δ | open |

Y–Δ (standard): positive sequence on the HV side leads LV by 30°; negative sequence lags by 30°.

## Unsymmetrical faults

This section derives, for every fault type, three things in full: the **sequence currents**, the **sequence voltages** $V_0,V_1,V_2$ at the fault point, and the resulting **phase currents and voltages**. The plan is the same each time:

1. Write the **boundary conditions** of the fault in phase quantities (what is true of $I_a,I_b,I_c,V_a,V_b,V_c$).
2. Convert them to sequence quantities with the transformation.
3. Connect the three sequence networks so that those sequence relations hold.
4. Solve for $I_1$, then get $I_2,I_0$, then $V_0,V_1,V_2$, then go back to phase quantities.

### 1. Tools used in every derivation

{{fig:flt_circuits|The three unsymmetrical faults, with their boundary conditions. G is the generator (or the Thevenin source at the fault point).}}

**Transformation** (phase $a$ is the reference, $a=1\angle120^\circ$, $1+a+a^2=0$):

$$I_a=I_0+I_1+I_2,\quad I_b=I_0+a^2I_1+aI_2,\quad I_c=I_0+aI_1+a^2I_2$$
$$I_0=\tfrac13(I_a+I_b+I_c),\quad I_1=\tfrac13(I_a+aI_b+a^2I_c),\quad I_2=\tfrac13(I_a+a^2I_b+aI_c)$$

The same relations hold for the voltages $V_a,V_b,V_c\leftrightarrow V_0,V_1,V_2$. Useful values: $a^2-a=-j\sqrt3$, $a-a^2=j\sqrt3$, $a^2+a=-1$.

:::derive The three sequence-network equations at the fault point F
1. Before the fault the system is balanced and symmetrical: only a positive-sequence voltage $E$ (the pre-fault voltage at F) exists. There is no negative or zero-sequence source.
2. Look into the positive-sequence network from F. It is a Thevenin source $E$ in series with $Z_1$. Let $I_1$ flow **out of** the network into the fault. Then the voltage at F is the EMF minus the drop: $V_1=E-I_1Z_1$.
3. The negative-sequence network has no source. A current $I_2$ flowing out of it into the fault produces a voltage drop **below** the neutral: $V_2=-I_2Z_2$.
4. The zero-sequence network also has no source: $V_0=-I_0Z_0$. Here $Z_0$ includes three times any neutral impedance, $Z_0=Z_{0,gen}+3Z_n+\dots$ (the three zero-sequence currents flow together in the neutral, so the neutral sees $3I_0$ and drops $3I_0Z_n$).
5. Summary used below: $\boxed{V_1=E-I_1Z_1,\quad V_2=-I_2Z_2,\quad V_0=-I_0Z_0}$
:::

### 2. Line to ground fault (phase a to ground through $Z_f$)

**Boundary conditions:** the healthy phases carry no current, $I_b=0$, $I_c=0$, and the faulted phase voltage equals the drop across the fault impedance, $V_a=Z_fI_a$.

:::derive Sequence currents
1. $I_0=\tfrac13(I_a+0+0)=\dfrac{I_a}3$
2. $I_1=\tfrac13(I_a+a\cdot0+a^2\cdot0)=\dfrac{I_a}3$
3. $I_2=\tfrac13(I_a+0+0)=\dfrac{I_a}3$
4. So $I_0=I_1=I_2=\dfrac{I_a}3$, and $I_a=3I_1$.
:::

:::derive Fault current from the voltage condition
1. $V_a=V_0+V_1+V_2$ (first row of the transformation).
2. The condition is $V_a=Z_fI_a=3Z_fI_1$. So $V_0+V_1+V_2=3Z_fI_1$.
3. Substitute the network equations with $I_0=I_1=I_2$: $-I_1Z_0+(E-I_1Z_1)-I_1Z_2=3Z_fI_1$.
4. Collect $I_1$: $E=I_1(Z_0+Z_1+Z_2+3Z_f)$.
5. $I_1=\dfrac{E}{Z_0+Z_1+Z_2+3Z_f}$ and fault current $I_f=I_a=3I_1=\dfrac{3E}{Z_0+Z_1+Z_2+3Z_f}$.
:::

:::derive Sequence voltages and phase voltages at the fault
1. $V_0=-I_1Z_0$ (negative, because the zero-sequence network has no source).
2. $V_2=-I_1Z_2$.
3. $V_1=E-I_1Z_1$. Using $E=I_1(Z_0+Z_1+Z_2+3Z_f)$: $V_1=I_1(Z_0+Z_2+3Z_f)$.
4. Check: $V_0+V_1+V_2=I_1(-Z_0-Z_2+Z_0+Z_2+3Z_f)=3Z_fI_1=Z_fI_a$ ✓. For a **solid** fault ($Z_f=0$): $V_a=0$ ✓.
5. Phase $b$: $V_b=V_0+a^2V_1+aV_2=I_1\left[-Z_0+a^2(Z_0+Z_2+3Z_f)-aZ_2\right]$. For $Z_f=0$: $V_b=I_1\left[(a^2-1)Z_0+(a^2-a)Z_2\right]$.
6. Phase $c$: $V_c=V_0+aV_1+a^2V_2=I_1\left[-Z_0+a(Z_0+Z_2+3Z_f)-a^2Z_2\right]$. For $Z_f=0$: $V_c=I_1\left[(a-1)Z_0+(a-a^2)Z_2\right]$.
7. Line-to-line voltages: $V_{bc}=V_b-V_c=(a^2-a)(V_1-V_2)=-j\sqrt3(V_1-V_2)$. The zero-sequence cancels in every line voltage.
:::

{{fig:flt_nets|How the sequence networks are joined for each fault. Each connection is exactly the set of relations derived above.}}

{{fig:seqlg|LG fault: series connection.}}

$$I_f=\frac{3E}{Z_1+Z_2+Z_0+3Z_f}\qquad\text{(older form, with the generator's own }Z_0\text{ and the neutral impedance shown separately: }Z_0\to Z_0+3Z_n\text{)}$$

:::why Why does the zero-sequence network come in series with the other two?

- Because the three sequence currents are equal ($I_0=I_1=I_2$), the same current flows through all three networks, and the three terminal voltages add up to the fault drop $3Z_fI_1$.
- Elements that carry the same current and whose voltages add are in series.
:::

### 3. Line to line fault (between b and c, through $Z_f$)

**Boundary conditions:** no current in phase $a$, $I_a=0$; the current leaving $b$ enters $c$: $I_b=-I_c$; the voltage across the fault: $V_b-V_c=Z_fI_b$. There is no path to earth.

:::derive Sequence currents
1. $I_0=\tfrac13(I_a+I_b+I_c)=\tfrac13(0+I_b-I_b)=0$. (No earth path, no zero-sequence current.)
2. $I_1=\tfrac13(I_a+aI_b+a^2I_c)=\tfrac13(aI_b-a^2I_b)=\dfrac{(a-a^2)}3I_b=\dfrac{j\sqrt3}3I_b=\dfrac{jI_b}{\sqrt3}$
3. $I_2=\tfrac13(I_a+a^2I_b+aI_c)=\tfrac13(a^2-a)I_b=\dfrac{-j\sqrt3}3I_b=-\dfrac{jI_b}{\sqrt3}$
4. Comparing steps 2 and 3: $I_2=-I_1$. Also $I_b=\dfrac{\sqrt3}{j}I_1=-j\sqrt3I_1$ and $I_c=-I_b=+j\sqrt3I_1$.
:::

:::derive Fault current from the voltage condition
1. $V_b-V_c=(V_0+a^2V_1+aV_2)-(V_0+aV_1+a^2V_2)=(a^2-a)(V_1-V_2)=-j\sqrt3(V_1-V_2)$. (The zero-sequence voltage drops out.)
2. The condition says $V_b-V_c=Z_fI_b=Z_f(-j\sqrt3I_1)$.
3. Equate: $-j\sqrt3(V_1-V_2)=-j\sqrt3Z_fI_1$, so $V_1-V_2=Z_fI_1$.
4. Substitute the network equations with $I_2=-I_1$: $V_1=E-I_1Z_1$ and $V_2=-I_2Z_2=+I_1Z_2$. Then $E-I_1Z_1-I_1Z_2=Z_fI_1$.
5. $I_1=\dfrac{E}{Z_1+Z_2+Z_f}$, $\;I_2=-I_1$, $\;I_0=0$.
6. Fault current: $I_b=-j\sqrt3I_1$, so $\lvert I_b\rvert=\lvert I_c\rvert=\dfrac{\sqrt3E}{\lvert Z_1+Z_2+Z_f\rvert}$ and $I_a=0$.
:::

:::derive Sequence voltages and phase voltages at the fault
1. **Zero sequence:** $V_0=-I_0Z_0=0$. A line-to-line fault has no zero-sequence voltage and no zero-sequence current, so the zero-sequence network is not involved at all.
2. **Negative sequence:** $V_2=-I_2Z_2=I_1Z_2$.
3. **Positive sequence:** $V_1=E-I_1Z_1$. Use $E=I_1(Z_1+Z_2+Z_f)$: $V_1=I_1(Z_2+Z_f)$. Note $V_1-V_2=I_1Z_f$ ✓ (step 3 above).
4. Phase $a$: $V_a=V_0+V_1+V_2=I_1(2Z_2+Z_f)$. For $Z_f=0$: $V_a=2I_1Z_2=\dfrac{2Z_2}{Z_1+Z_2}E$. If $Z_1=Z_2$ this equals $E$: the **healthy phase voltage is unchanged**.
5. Phase $b$: $V_b=V_0+a^2V_1+aV_2=I_1\left[a^2(Z_2+Z_f)+aZ_2\right]=I_1\left[(a^2+a)Z_2+a^2Z_f\right]=I_1\left[-Z_2+a^2Z_f\right]$.
6. Phase $c$: $V_c=V_0+aV_1+a^2V_2=I_1\left[a(Z_2+Z_f)+a^2Z_2\right]=I_1\left[-Z_2+aZ_f\right]$.
7. For a **solid** fault: $V_b=V_c=-I_1Z_2=-\dfrac{V_a}2$. The two faulted phases sit at the same voltage (they are joined) equal to **minus half of the healthy phase voltage**.
8. Check the voltage condition: $V_b-V_c=I_1Z_f(a^2-a)=-j\sqrt3Z_fI_1=Z_fI_b$ ✓.
:::

{{fig:seqll|LL fault: positive and negative networks connected back to back, with $Z_f$ in the loop.}}

:::why Why "in parallel" and "in a loop" are the same thing here

- The usual diagram joins the terminals of the positive and negative networks (with $Z_f$ between them).
- Only the positive network contains a source, so the current drives round the loop $E\to Z_1\to Z_f\to Z_2\to$ back.
- The loop equation is $E=I_1(Z_1+Z_f+Z_2)$, which is the formula derived above. "Parallel" refers to how the terminals are joined; the current path is a single loop.
:::

### 4. Double line to ground fault (b and c joined, then to ground through $Z_f$)

**Boundary conditions:** $I_a=0$; the faulted phases are at the same voltage, $V_b=V_c$; and both equal the drop of the total earth current through $Z_f$: $V_b=V_c=Z_f(I_b+I_c)$.

:::derive Relations between sequence quantities
1. $I_a=0$ gives $I_0+I_1+I_2=0$. (a)
2. $V_b=V_c$: $V_b-V_c=(a^2-a)(V_1-V_2)=0$, so $V_1=V_2$. (b)
3. $V_b=V_0+a^2V_1+aV_2=V_0+(a^2+a)V_1=V_0-V_1$ (using $V_2=V_1$ and $a^2+a=-1$).
4. $I_b+I_c=(I_a+I_b+I_c)-I_a=3I_0-0=3I_0$ (the earth current is $3I_0$).
5. The condition $V_b=Z_f(I_b+I_c)$ becomes $V_0-V_1=3Z_fI_0$. (c)
6. Insert $V_0=-I_0Z_0$ into (c): $-I_0Z_0-V_1=3Z_fI_0$, so $V_1=-I_0(Z_0+3Z_f)$. Define $Z_0'=Z_0+3Z_f$. Then $V_1=-I_0Z_0'$. (d)
7. Together, (b) and (d) give $V_1=V_2=-I_0Z_0'$: the three networks all have the **same terminal voltage** $V$ if the zero-sequence branch is taken as $Z_0'$. That is a **parallel** connection.
:::

:::derive Sequence currents
1. Let the common voltage be $V=V_1=V_2=-I_0Z_0'$.
2. Positive: $V=E-I_1Z_1\Rightarrow I_1=\dfrac{E-V}{Z_1}$. Negative: $V=-I_2Z_2\Rightarrow I_2=-\dfrac V{Z_2}$. Zero: $I_0=-\dfrac V{Z_0'}$.
3. Apply (a): $\dfrac{E-V}{Z_1}-\dfrac V{Z_2}-\dfrac V{Z_0'}=0$.
4. So $V\left(\dfrac1{Z_1}+\dfrac1{Z_2}+\dfrac1{Z_0'}\right)=\dfrac E{Z_1}$, which gives $V=E\,\dfrac{Z_2\parallel Z_0'}{Z_1+Z_2\parallel Z_0'}=E\,\dfrac{Z_2Z_0'}{Z_1Z_2+Z_1Z_0'+Z_2Z_0'}$.
5. $I_1=\dfrac{E-V}{Z_1}=\dfrac{E}{Z_1+Z_2\parallel Z_0'}$.
6. $I_2=-V/Z_2=-I_1\dfrac{Z_0'}{Z_2+Z_0'}$ and $I_0=-V/Z_0'=-I_1\dfrac{Z_2}{Z_2+Z_0'}$ (current divider). Check: $I_1+I_2+I_0=I_1\left[1-\dfrac{Z_0'+Z_2}{Z_2+Z_0'}\right]=0$ ✓.
:::

:::derive Sequence voltages, phase currents and phase voltages
1. **Sequence voltages:** $V_1=V_2=V=E\dfrac{Z_2Z_0'}{Z_1Z_2+Z_1Z_0'+Z_2Z_0'}$. And $V_0=-I_0Z_0=V\dfrac{Z_0}{Z_0'}$. For $Z_f=0$: $V_0=V_1=V_2=V$.
2. **Phase voltages:** $V_a=V_0+V_1+V_2=V\left(2+\dfrac{Z_0}{Z_0'}\right)$. For $Z_f=0$: $V_a=3V=3V_1$. And $V_b=V_c=-3Z_f\dfrac{V}{Z_0'}$ (from $V_b=Z_f\cdot3I_0$), which is **zero** for a solid fault.
3. **Ground current:** $I_n=I_b+I_c=3I_0=-3I_1\dfrac{Z_2}{Z_2+Z_0'}$.
4. **Phase currents:** $I_b=I_0+a^2I_1+aI_2=I_1\dfrac{Z_0'(a^2-a)+Z_2(a^2-1)}{Z_2+Z_0'}$, and $I_c=I_1\dfrac{Z_0'(a-a^2)+Z_2(a-1)}{Z_2+Z_0'}$.
5. Magnitude (the impedances being reactances of the same sign): $a^2-a=-j\sqrt3$ and $a^2-1=-\tfrac32-j\tfrac{\sqrt3}2$. Then $\left\lvert Z_0'(a^2-a)+Z_2(a^2-1)\right\rvert^2=3\left[\left(\tfrac{\sqrt3}2Z_2\right)^2+\left(Z_0'+\tfrac{Z_2}2\right)^2\right]=3\left(Z_2^2+Z_2Z_0'+Z_0'^2\right)$.
6. Hence $\lvert I_b\rvert=\lvert I_c\rvert=\dfrac{\sqrt3\,E\sqrt{Z_2^2+Z_2Z_0'+Z_0'^2}}{Z_1Z_2+Z_1Z_0'+Z_2Z_0'}$.
:::

{{fig:flt_phasors|Phase voltages at the fault in each case (example values, see the worked example).}}

:::derive How each phasor in this figure is obtained (example values $E=1$, $Z_1=j0.20$, $Z_2=j0.15$, $Z_0=j0.08$)
Every phasor comes from one rule, the synthesis equations, applied to the three sequence voltages found for that fault. Here $a=1\angle120^\circ=-0.5+j0.866$ and $a^2=1\angle240^\circ=-0.5-j0.866$, with $1+a+a^2=0$.

**The rule.**

1. $V_a=V_0+V_1+V_2$
2. $V_b=V_0+a^2V_1+aV_2$
3. $V_c=V_0+aV_1+a^2V_2$

**(a) Line to ground on phase a.**

1. $I_1=\dfrac{E}{Z_0+Z_1+Z_2}=\dfrac{1}{j0.43}=-j2.326$.
2. $V_0=-I_1Z_0=-(-j2.326)(j0.08)=-0.186$.
3. $V_2=-I_1Z_2=-(-j2.326)(j0.15)=-0.349$.
4. $V_1=E-I_1Z_1=1-(-j2.326)(j0.20)=1-0.465=0.535$.
5. $V_a=-0.186+0.535-0.349=0$. This is why the figure shows no arrow on phase a: the faulted phase is at zero volts.
6. $a^2V_1=0.535(-0.5-j0.866)=-0.267-j0.463$ and $aV_2=-0.349(-0.5+j0.866)=0.174-j0.302$.
7. $V_b=-0.186-0.267+0.174+j(-0.463-0.302)=-0.279-j0.765=0.815\angle-110^\circ$.
8. $V_c$ is the complex conjugate of $V_b$ here (the circuit is symmetric about phase a), so $V_c=0.815\angle+110^\circ$. These are the two arrows in panel (a).

**(b) Line to line between b and c.**

1. $I_0=0$, so $V_0=0$.
2. $I_1=\dfrac{E}{Z_1+Z_2}=\dfrac{1}{j0.35}=-j2.857$ and $I_2=-I_1$.
3. $V_1=E-I_1Z_1=1-(-j2.857)(j0.20)=1-0.571=0.4286$.
4. $V_2=-I_2Z_2=I_1Z_2=(-j2.857)(j0.15)=0.4286$, so $V_1=V_2$, as the boundary condition $V_b=V_c$ requires.
5. $V_a=0+0.4286+0.4286=0.857$.
6. $V_b=0.4286(a^2+a)=0.4286(-1)=-0.4286$, and $V_c=0.4286(a+a^2)=-0.4286$.
   So $V_b=V_c=-V_a/2$, the two overlapping arrows pointing left in panel (b).

**(c) Double line to ground on b and c.**

1. $Z_0'=Z_0+3Z_f=j0.08$ (solid fault). The parallel combination is $Z_2\parallel Z_0=\dfrac{j0.15\times j0.08}{j0.23}=j0.0522$.
2. $I_1=\dfrac{1}{j0.20+j0.0522}=-j3.966$.
3. The common voltage is $V=E-I_1Z_1=1-(-j3.966)(j0.20)=1-0.793=0.2069$. Because the three networks are in parallel, $V_0=V_1=V_2=0.2069$.
4. $V_a=3V=0.621$.
5. $V_b=V(1+a^2+a)=0$ and $V_c=V(1+a+a^2)=0$, so the faulted phases are at zero, and only the $V_a$ arrow remains in panel (c).

**Check.** In each case the result agrees with the boundary conditions, written before the sequence transformation: $V_a=0$ for LG, $V_b=V_c$ for LL, and $V_b=V_c=0$ for LLG.
:::

### 5. Three-phase fault (for comparison)

:::derive Three-phase fault in sequence terms
1. A balanced fault has fault currents of equal magnitude $120^\circ$ apart, so $I_a+I_b+I_c=0$ and the set is purely positive sequence: $I_0=0$ and $I_2=0$.
2. Therefore only the positive-sequence network is used: $V_1=E-I_1Z_1=Z_fI_1$, giving $I_1=\dfrac{E}{Z_1+Z_f}$ and $I_a=I_1=\dfrac E{Z_1+Z_f}$.
3. $V_0=V_2=0$ and $V_1=Z_fI_1$: all three phase voltages equal that drop, zero for a bolted fault.
:::

### 6. Summary of all cases

| Fault | Network connection | $I_1$ | $I_2$ | $I_0$ | $V_0$ | $V_1$ | $V_2$ |
|---|---|---|---|---|---|---|---|
| 3-phase | positive only | $\dfrac E{Z_1+Z_f}$ | 0 | 0 | 0 | $Z_fI_1$ | 0 |
| LG | series | $\dfrac E{Z_1+Z_2+Z_0+3Z_f}$ | $I_1$ | $I_1$ | $-I_1Z_0$ | $I_1(Z_2+Z_0+3Z_f)$ | $-I_1Z_2$ |
| LL | positive and negative in a loop | $\dfrac E{Z_1+Z_2+Z_f}$ | $-I_1$ | 0 | 0 | $I_1(Z_2+Z_f)$ | $I_1Z_2$ |
| LLG | parallel | $\dfrac E{Z_1+Z_2\parallel Z_0'}$ | $-I_1\dfrac{Z_0'}{Z_2+Z_0'}$ | $-I_1\dfrac{Z_2}{Z_2+Z_0'}$ | $V\dfrac{Z_0}{Z_0'}$ | $V$ | $V$ |

with $Z_0'=Z_0+3Z_f$ and $V=E\dfrac{Z_2Z_0'}{Z_1Z_2+Z_1Z_0'+Z_2Z_0'}$.

:::answer

**Reference equations** (sequence networks, solid faults, pre-fault $E=1$ pu):

- 3-phase $I_a=\dfrac{E}{Z_1}$
- LG on a $I_1=I_2=I_0=\dfrac{E}{Z_1+Z_2+Z_0}$, $I_a=3I_1$
- LL on b–c $I_1=-I_2=\dfrac{E}{Z_1+Z_2}$, $|I_b|=\sqrt3|I_1|$
- LLG $I_1=\dfrac{E}{Z_1+Z_2\parallel Z_0}$, with $V_1=V_2=V_0=E-I_1Z_1$ and $I_2=-\dfrac{V_2}{Z_2}$, $I_0=-\dfrac{V_0}{Z_0}$.
- Phase quantities from $x_b=x_0+a^2x_1+ax_2$, $x_c=x_0+ax_1+a^2x_2$, $a=1\angle120^\circ$.

Data: $E=1$, $Z_1=j0.20$, $Z_2=j0.15$, $Z_0=j0.08$ pu.

1. **3-phase:** $I_a=\dfrac1{0.2}=\mathbf{5.00}$ pu.
2. **LG on a.**
   - Add the three sequence reactances (series connection): $Z_1+Z_2+Z_0=j0.20+j0.15+j0.08=j0.43$.
   - $I_1=\dfrac{E}{Z_1+Z_2+Z_0}=\dfrac{1}{j0.43}$.
   - Multiply top and bottom by $-j$: $\dfrac1{j0.43}=-j\dfrac{1}{0.43}=-j2.326$ pu.
   - $I_a=3I_1=3\times2.326=\mathbf{6.98}$ pu.
3. Sequence voltages: $V_0=-I_1Z_0=-0.186$, $V_2=-I_1Z_2=-0.349$, $V_1=E-I_1Z_1=0.535$ (all real). Check: $V_0+V_1+V_2=0$, so $V_a=0$ ✓ (the faulted phase is at earth).
4. $V_b=V_0+a^2V_1+aV_2=\mathbf{0.815\angle-110^\circ}$ and $V_c=\mathbf{0.815\angle+110^\circ}$.
5. **LL on b–c.**
   - $Z_1+Z_2=j0.20+j0.15=j0.35$.
   - $I_1=\dfrac{1}{j0.35}=-j2.857$ pu.
   - $|I_b|=\sqrt3\,|I_1|=1.732\times2.857=\mathbf{4.95}$ pu.
   - Compare with three-phase: $\dfrac{I_{LL}}{I_{3\phi}}=\dfrac{4.95}{5.00}=0.99$.
   - Here $Z_1\ne Z_2$, so the ratio is not $\dfrac{\sqrt3}{2}=0.866$. That value holds only if $Z_1=Z_2$.
   - Example with $Z_1=Z_2=j0.2$: $I_{LL}=\dfrac{\sqrt3}{0.2+0.2}=\dfrac{1.732}{0.4}=4.33$ pu.
6. **Voltages for the LL fault.**
   - $V_0=0$ (no zero-sequence network is connected).
   - $V_1=E-I_1Z_1=1-2.857\times0.2=1-0.571=\mathbf{0.4286}$.
   - $V_2=-I_2Z_2$ with $I_2=-I_1$, so $V_2=I_1Z_2=2.857\times0.15=0.4286$: equal to $V_1$, as it must be ✓.
   - $V_a=V_0+V_1+V_2=0+0.4286+0.4286=\mathbf{0.857}$.
   - $V_b=V_c=-\dfrac{V_a}{2}=\mathbf{-0.4286}$.
7. **LLG.**
   - Parallel of $Z_2$ and $Z_0$: $\dfrac{0.15\times0.08}{0.15+0.08}=\dfrac{0.012}{0.23}=j0.0522$.
   - Total: $Z_1+Z_2\parallel Z_0=j0.2+j0.0522=j0.2522$.
   - $I_1=\dfrac{1}{j0.2522}=-j3.966$ pu.
8. **Sequence voltage and the other currents.**
   - $V=E-I_1Z_1=1-3.966\times0.2=1-0.793=\mathbf{0.2069}$ (common to all three networks).
   - $I_2=-\dfrac{V}{Z_2}=-\dfrac{0.2069}{j0.15}=+j1.380$.
   - $I_0=-\dfrac{V}{Z_0}=-\dfrac{0.2069}{j0.08}=+j2.586$.
9. $|I_b|=|I_c|=\mathbf{6.04}$ pu; earth current $3I_0=\mathbf{7.76}$ pu; $V_a=3V=\mathbf{0.621}$, $V_b=V_c=0$.
10. Check: for LLG, $I_a=I_0+I_1+I_2=2.586-3.966+1.380=0$ ✓ (healthy phase carries no fault current).
:::

:::derive Comparison of fault currents (solid faults)
1. $I_{3\phi}=E/Z_1$
2. $I_{LL}=\sqrt3E/(Z_1+Z_2)=\dfrac{\sqrt3}{2}I_{3\phi}$ when $Z_1=Z_2$
3. $I_{LG}=3E/(2Z_1+Z_0)$ (taking $Z_1=Z_2$)
4. LG exceeds 3-phase when $3Z_1>2Z_1+Z_0$
5. That is, when $Z_0<Z_1$
:::

:::result Which fault is worst?
With $Z_1=Z_2$: $\;I_{LL}=\dfrac{\sqrt3}{2}I_{3\phi}$, and $I_{LG}>I_{3\phi}$ when $Z_0<Z_1$ (near a solidly earthed generator or Δ–Yg transformer).
:::

Frequency of occurrence: LG most common, three-phase rarest but usually the severest away from generators.

### 7. Formula sheet: the relations to remember (no numbers)

Read each column top to bottom. The order is always the same: (1) what the fault does in a, b, c; (2) what that means for the sequence quantities; (3) how the networks are joined; (4) the current; (5) the other sequence currents in terms of $I_1$; (6) the sequence voltages; (7) the phase quantities. $Z_f$ is the fault impedance; $Z_0'=Z_0+3Z_f$.

| | **LG** (phase a) | **LL** (b–c) | **LLG** (b, c, ground) |
|---|---|---|---|
| (1) Conditions in a, b, c | $I_b=I_c=0$, $V_a=Z_fI_a$ | $I_a=0$, $I_b=-I_c$, $V_b-V_c=Z_fI_b$ | $I_a=0$, $V_b=V_c=Z_f(I_b+I_c)$ |
| (2) Conditions in 0, 1, 2 | $I_0=I_1=I_2$ and $V_0+V_1+V_2=3Z_fI_1$ | $I_0=0$, $I_2=-I_1$, $V_1-V_2=Z_fI_1$ | $I_0+I_1+I_2=0$, $V_1=V_2$, $V_0-V_1=3Z_fI_0$ |
| (3) Networks joined | in **series**, with $3Z_f$ added | **positive and negative only**, in a loop with $Z_f$ (no zero sequence) | **parallel**: $Z_2$ in parallel with $Z_0'$, this combination in series with $Z_1$ |
| (4) Positive-sequence current | $I_1=\dfrac{E}{Z_1+Z_2+Z_0+3Z_f}$ | $I_1=\dfrac{E}{Z_1+Z_2+Z_f}$ | $I_1=\dfrac{E}{Z_1+\dfrac{Z_2Z_0'}{Z_2+Z_0'}}$ |
| (5) $I_2$ and $I_0$ from $I_1$ | $I_2=I_1$, $I_0=I_1$ | $I_2=-I_1$, $I_0=0$ | $I_2=-I_1\dfrac{Z_0'}{Z_2+Z_0'}$, $I_0=-I_1\dfrac{Z_2}{Z_2+Z_0'}$ (current divider) |
| (6) Sequence voltages | $V_1=E-I_1Z_1$, $V_2=-I_1Z_2$, $V_0=-I_1Z_0$ | $V_1=E-I_1Z_1$, $V_2=+I_1Z_2$, $V_0=0$ | $V_1=V_2=E-I_1Z_1=\dfrac{E\,Z_2Z_0'}{Z_1Z_2+Z_1Z_0'+Z_2Z_0'}$, $V_0=V_1\dfrac{Z_0}{Z_0'}$ |
| (7a) Fault current | $I_a=3I_1=3I_0$ | $I_b=-I_c=-j\sqrt3\,I_1$ | $I_b,I_c=I_0+a^{2}I_1+aI_2$ and conjugate form; ground current $I_n=3I_0$ |
| (7b) Fault-current magnitude (solid) | $\lvert I_a\rvert=\dfrac{3E}{Z_1+Z_2+Z_0}$ | $\lvert I_b\rvert=\dfrac{\sqrt3E}{Z_1+Z_2}$ | $\lvert I_b\rvert=\dfrac{\sqrt3E\sqrt{Z_2^2+Z_2Z_0+Z_0^2}}{Z_1Z_2+Z_1Z_0+Z_2Z_0}$ |
| (7c) Voltages at the fault | $V_a=0$ (solid); $V_b,V_c$ rise because $V_0$, $V_2$ are negative | $V_a=2V_1$; $V_b=V_c=-V_1$ (solid) | $V_a=3V_1$; $V_b=V_c=0$ (solid) |
| Where the factor comes from | $3$ from $I_a=I_0+I_1+I_2$ with three equal terms | $\sqrt3$ from $a^2-a=-j\sqrt3$ | $3$ from $V_a=V_0+V_1+V_2$ with three equal terms |

**Three-phase fault** (for completeness): $I_0=I_2=0$, $I_1=\dfrac{E}{Z_1+Z_f}$, $I_a=I_1$, $V_1=Z_fI_1$, $V_0=V_2=0$.

**Quick memory aid**

- Series of networks means one common current: **LG** has $I_0=I_1=I_2$.
- Parallel of networks means one common voltage: **LLG** has $V_0=V_1=V_2$ (solid fault with $Z_f=0$; with $Z_f$ the zero-sequence network carries $3Z_f$).
- Two networks only means no ground path: **LL** has $I_0=0$ and $V_0=0$.
- Factor $3$ comes from adding three equal sequence quantities. Factor $\sqrt3$ comes from $a^2-a$ in the line-to-line fault.
- Replace $Z_0$ by $Z_0+3Z_n$ whenever the source neutral is grounded through $Z_n$.
- If $Z_1=Z_2$ then $I_{LL}=\dfrac{\sqrt3}{2}I_{3\phi}$, and $I_{LG}=\dfrac{3E}{2Z_1+Z_0}$, which exceeds $I_{3\phi}$ when $Z_0<Z_1$.

### 8. Master table: sequence and phase quantities for every fault

**Table A: formulas** (fault at phase a reference, $E$ = prefault voltage, $Z_f$ = fault impedance, $Z_0'=Z_0+3Z_f$ in LG and LLG, $Z_f$ in LL and 3φ as derived above).

| Quantity | 3φ (a-b-c) | LG (a) | LL (b-c) | LLG (b-c-g) |
|---|---|---|---|---|
| $I_1$ | $\dfrac{E}{Z_1+Z_f}$ | $\dfrac{E}{Z_1+Z_2+Z_0+3Z_f}$ | $\dfrac{E}{Z_1+Z_2+Z_f}$ | $\dfrac{E}{Z_1+Z_2\parallel Z_0'}$ |
| $I_2$ | $0$ | $I_1$ | $-I_1$ | $-I_1\dfrac{Z_0'}{Z_2+Z_0'}$ |
| $I_0$ | $0$ | $I_1$ | $0$ | $-I_1\dfrac{Z_2}{Z_2+Z_0'}$ |
| $I_a$ | $I_1$ | $3I_1$ | $0$ | $0$ |
| $I_b$ | $a^2I_1$ | $0$ | $-j\sqrt3\,I_1$ | $I_0+a^2I_1+aI_2$ |
| $I_c$ | $aI_1$ | $0$ | $+j\sqrt3\,I_1$ | $I_0+aI_1+a^2I_2$ |
| $V_1$ | $Z_fI_1$ | $E-I_1Z_1$ | $E-I_1Z_1$ | $E-I_1Z_1$ |
| $V_2$ | $0$ | $-I_1Z_2$ | $I_1Z_2$ | $V_1$ |
| $V_0$ | $0$ | $-I_1Z_0$ | $0$ | $V_1$ |
| $V_a$ | $Z_fI_1$ | $0$ (solid) | $V_1+V_2$ | $3V_1$ |
| $V_b$ | $a^2Z_fI_1$ | $V_0+a^2V_1+aV_2$ | $-V_a/2$ (solid) | $0$ (solid) |
| $V_c$ | $aZ_fI_1$ | $V_0+aV_1+a^2V_2$ | $-V_a/2$ (solid) | $0$ (solid) |

**Table B: numbers** for $E=1$, $Z_1=j0.20$, $Z_2=j0.15$, $Z_0=j0.08$, $Z_f=0$ (all in per unit).

| Quantity | 3φ | LG | LL | LLG |
|---|---|---|---|---|
| $I_1$ | $-j5.00$ | $-j2.326$ | $-j2.857$ | $-j3.966$ |
| $I_2$ | $0$ | $-j2.326$ | $+j2.857$ | $+j1.380$ |
| $I_0$ | $0$ | $-j2.326$ | $0$ | $+j2.586$ |
| $I_a$ | $5.00\angle-90^\circ$ | $6.98\angle-90^\circ$ | $0$ | $0$ |
| $I_b$ | $5.00\angle150^\circ$ | $0$ | $4.95\angle180^\circ$ | $6.04\angle140^\circ$ |
| $I_c$ | $5.00\angle30^\circ$ | $0$ | $4.95\angle0^\circ$ | $6.04\angle40^\circ$ |
| $V_1$ | $0$ | $0.535$ | $0.4286$ | $0.2069$ |
| $V_2$ | $0$ | $-0.349$ | $0.4286$ | $0.2069$ |
| $V_0$ | $0$ | $-0.186$ | $0$ | $0.2069$ |
| $V_a$ | $0$ | $0$ | $0.857$ | $0.621$ |
| $V_b$ | $0$ | $0.815\angle-110^\circ$ | $0.4286\angle180^\circ$ | $0$ |
| $V_c$ | $0$ | $0.815\angle110^\circ$ | $0.4286\angle180^\circ$ | $0$ |

How to read it: in every column, $I_a=I_0+I_1+I_2$ and $V_a=V_0+V_1+V_2$ (so the sequence rows add up to the a-phase row). In LLG the neutral current is $I_n=I_b+I_c=3I_0=j7.76$, which is $7.76$ pu.

Patterns worth remembering:

- 3φ: only the positive sequence exists.
- LG: all three sequence currents are equal (series networks), so the a-phase current is $3I_1$.
- LL: no zero sequence, and $I_2=-I_1$.
- LLG: all three sequence voltages are equal (parallel networks), so $V_a=3V_1$.

## Z-bus method

For a solid or impedance fault at bus $k$, ignoring load current:

$$I_f=\frac{V_k(0)}{Z_{kk}+Z_f},\qquad V_i=V_i(0)-Z_{ik}I_f$$

**Building Z-bus**

| Add branch $z$ | Result |
|---|---|
| new bus to reference | new row and column of zeros, diagonal $z$ |
| new bus to old bus $k$ | copy row and column $k$, diagonal $Z_{kk}+z$ |
| old bus to reference | $Z-\dfrac{Z_{:k}Z_{k:}}{Z_{kk}+z}$ |
| between old buses $j,k$ | $Z-\dfrac{(Z_{:j}-Z_{:k})(Z_{j:}-Z_{k:})}{Z_{jj}+Z_{kk}-2Z_{jk}+z}$ |

## Operator identities

$$1-a=\sqrt3\angle-30^\circ,\quad1-a^2=\sqrt3\angle30^\circ,\quad a-1=\sqrt3\angle150^\circ,\quad a-a^2=\sqrt3\angle90^\circ,\quad a^2-a=\sqrt3\angle-90^\circ$$

## What each sequence tells us

- **Positive:** the normal working set; relays compare it before and during a disturbance.
- **Negative:** its field turns backwards at $N_s$, so it cuts the rotor at twice speed and **heats** it with double-frequency current.
- **Zero:** three in-phase currents give no rotating field; they flow only where there is a path to earth.

## Which fault matters for what

Line-to-ground is by far the most common and is used to set earth-fault relays. The three-phase fault is usually the most severe and sizes circuit breakers, although an LG fault can exceed it close to a solidly earthed generator or transformer.

On an LG fault in an unearthed or resonant-earthed system, healthy phases can rise towards line voltage ($\sqrt3V_{ph}$), and insulation must allow for it.

## During a three-phase fault

The generator behaves like a switched R–L circuit with a slowly changing inductance. The symmetrical part depends on the reactances; the **DC offset in each phase depends on the instantaneous voltage at the moment of the fault**. The subtransient stage lasts a few cycles, the transient stage some tens of cycles, then the steady state, where $X_d\gg X_d'>X_d''$.

## Transformer zero-sequence equivalents

| Connection | Zero-sequence path |
|---|---|
| Yg–Yg | through from one side to the other |
| Yg–Y, Y–Y, Y–Δ | open |
| Yg–Δ | from the star-side line to reference; open to the delta-side line |
| Δ–Δ | open to both lines (current only circulates) |

## Where the sequence reactances of a line come from <span class="tag">GATE</span> <span class="tag">IES</span>

A transposed line: self reactance $X_s$ per phase, mutual $X_m$ between any two.

:::derive
1. $V_a=j(X_sI_a+X_mI_b+X_mI_c)$
2. Zero sequence, $I_a=I_b=I_c$: $V_a=j(X_s+2X_m)I_a$
3. Positive or negative sequence, $I_b+I_c=-I_a$: $V_a=j(X_s-X_m)I_a$
:::

:::result
$$X_0=X_s+2X_m,\quad X_1=X_2=X_s-X_m,\qquad X_s=\frac{X_0+2X_1}3,\quad X_m=\frac{X_0-X_1}3$$
The sequence matrix is diagonal, so the three networks do not couple.
:::

:::answer
**Reference equations:** $X_1=X_2=X_s-X_m$ and $X_0=X_s+2X_m$ (derived above), where $X_s$ is the self reactance and $X_m$ the mutual reactance between phases (Ω/km).

Data: $X_s=0.6$ Ω/km, $X_m=0.1$ Ω/km.

1. $X_1=0.6-0.1=\mathbf{0.5}$ Ω/km.
2. $X_0=0.6+2\times0.1=\mathbf{0.8}$ Ω/km.
3. Check by the inverse relations: $X_s=\dfrac{X_0+2X_1}{3}=\dfrac{0.8+1.0}{3}=0.6$ ✓ and $X_m=\dfrac{X_0-X_1}{3}=\dfrac{0.3}{3}=0.1$ ✓.
:::

## Neutral reactor to limit the earth fault <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

A solidly earthed alternator with small $X_0$ gives a **larger** current for a line-to-ground fault than for a three-phase fault. A neutral reactor $X_n$ makes them equal.

:::derive
1. $I_{3\phi}=E/X_1$
2. $I_{LG}=3E/(X_1+X_2+X_0+3X_n)$
3. Set equal: $X_1+X_2+X_0+3X_n=3X_1$
:::

:::result
$$X_n=\frac{2X_1-X_2-X_0}{3}\ \ \xrightarrow{X_1=X_2}\ \ X_n=\frac{X_1-X_0}{3}$$
:::

:::answer

**Reference equations:**

- Three-phase fault current $I_{3\phi}=\dfrac{E}{X_1}$
- Line-to-ground fault current with a neutral reactor $I_{LG}=\dfrac{3E}{X_1+X_2+X_0+3X_n}$ ($E$ the pre-fault phase voltage, $X_1,X_2,X_0$ sequence reactances, $X_n$ the neutral reactance, which appears as $3X_n$ in the zero-sequence network because $3I_0$ flows through it).
- Setting them equal gives $X_n=\dfrac{2X_1-X_2-X_0}{3}$.

Data: $X_1=X_2=0.1$ pu, $X_0=0.05$ pu.

1. $X_n=\dfrac{2(0.1)-0.1-0.05}{3}=\dfrac{0.05}{3}=\mathbf{0.0167}$ pu.
2. Check, LG with the reactor: $X_1+X_2+X_0+3X_n=0.1+0.1+0.05+0.05=0.30$, $I_{LG}=\dfrac{3E}{0.30}=\dfrac E{0.1}=I_{3\phi}$ ✓.
3. Without the reactor: $I_{LG}=\dfrac{3E}{0.25}=12E$ against $I_{3\phi}=10E$: the LG fault would be 20 % larger.
:::

## Fault on a loaded system <span class="tag">GATE</span>

Load current before the fault can be included in either of two equivalent ways.

| Method | Steps |
|---|---|
| **internal EMFs** | find each machine's EMF behind its subtransient (or transient) reactance from the load current: $E_g''=V_t+jI_LX_d''$, motor $E_m''=V_t-jI_LX_d''$; then solve the faulted network with these EMFs |
| **superposition (Thevenin)** | pure fault current $=V_f/Z_{th}$ with $V_f$ the pre-fault voltage at the fault point; add the pre-fault load current to get each branch current |

The load current changes the **branch** currents; the current **in the fault** itself equals $V_f/Z_{th}$ either way.

## Series (open-conductor) faults <span class="tag">GATE</span>

A **shunt** fault (short circuit) joins phases to each other or to earth: current rises, voltage at the fault falls. A **series** fault is a break in a conductor (a broken wire, a blown fuse in one phase, a single-pole breaker failure): current in the open phase falls to zero, voltage across the break rises, and the system is left unbalanced. In frequency of occurrence among shunt faults: line-to-ground about 70 %, line-to-line about 15 %, double line-to-ground about 10 %, three-phase about 5 %, and the three-phase fault is the most severe.

{{fig:openseq|Sequence-network connections for open conductors: one open means parallel (like L-L-G), two open means series (like L-G).}}

:::derive One conductor open (phase a)
1. At the break: $I_a=0$ and the voltages across the break in the other two phases are zero, $V_{bb'}=V_{cc'}=0$.
2. $I_a=0$ gives $I_{a0}+I_{a1}+I_{a2}=0$.
3. $V_{bb'}=V_{cc'}=0$ gives (as for a double line-to-ground fault, with voltages across the break in place of voltages to earth) $V_{a0}=V_{a1}=V_{a2}$ across the break.
4. Equal voltages and currents that add to zero mean the three sequence networks are in **parallel** across the break.
5. $I_{a1}=\dfrac{E}{Z_1+\dfrac{Z_2Z_0}{Z_2+Z_0}}$ with $Z_1,Z_2,Z_0$ the Thevenin sequence impedances seen across the break.
:::

:::derive Two conductors open (phases b and c)
1. At the break: $I_b=I_c=0$ and the voltage across the break in phase $a$ is zero, $V_{aa'}=0$.
2. $I_b=I_c=0$ gives $I_{a0}=I_{a1}=I_{a2}$ (as for a line-to-ground fault).
3. $V_{aa'}=0$ gives $V_{a0}+V_{a1}+V_{a2}=0$.
4. Equal currents and voltages that add to zero mean the three sequence networks are in **series**: $I_{a1}=\dfrac{E}{Z_1+Z_2+Z_0}$.
:::

## Short-circuit kVA method

1. Choose one MVA base and convert all reactances (percent) to it.
2. Reduce to a single $\%X$ between source and fault.
3. Fault MVA $=\dfrac{100}{\%X}\times$ base MVA.

Lines given in ohms: $\%X=X_\Omega\,\text{MVA}_B\times100/\text{kV}^2$. Keep $R$ and combine as $|R+jX|$ when it is significant.

**Motors as sources:** synchronous and large induction motors feed subtransient current into a fault, so include their $X''$ in parallel with the supply. The breaker current is the total fault current minus the contribution of the motor behind that breaker.

## Key points

| Fault | Sequence networks | Sequences present |
|---|---|---|
| Three-phase | positive only | 1 |
| Line-line | positive ∥ negative | 1, 2 |
| Line-ground | all three in series | 1, 2, 0 |
| Double line-ground | positive, then negative ∥ zero | 1, 2, 0 |

- Frequency of occurrence: LG most (about 70%+), three-phase least but usually most severe.
- Neutral impedance appears as $3Z_n$ in the zero sequence.
- Zero-sequence current needs a ground path: star-grounded passes; delta circulates but blocks the line; ungrounded star is open.
- Transposed line: $Z_1=Z_2$, $Z_0>Z_1$ (about 3 times). Transformer $Z_1=Z_2$. Generator $X_0<X_2$ usually.
- $I_n=3I_{a0}$.
- Order: $X''<X'<X_s$. Sub-transient for breaker making current; transient for stability.
- Current-limiting reactors reduce fault level.

## Scaling and proportionality

| Change | Effect |
|---|---|
| source and line reactance halved | fault current doubled |
| two equal infeeds in parallel | fault MVA doubled |
| $Z_n$ added | only ground-fault current falls |

## Practice numericals

**1.** A 100 MVA, 25 kV generator, solidly earthed, has $X_1=X_2=0.2$, $X_0=0.05$ pu. Find the LG fault current. *(GATE 2014 Paper 2, reworded)*

:::answer
**Reference equations** ($E$ = prefault voltage, pu; $X_1,X_2,X_0$ = sequence reactances, pu):
$$I_f=I_a=\frac{3E}{X_1+X_2+X_0},\qquad I_{base}=\frac{S_{base}}{\sqrt3\,V_{base}},\qquad I_{f}(\text{A})=I_f(\text{pu})\times I_{base}$$
1. $E=1$ pu (no prefault data given). $X_1+X_2+X_0=0.2+0.2+0.05=0.45$.
2. $I_f=\dfrac{3\times1}{0.45}=6.667$ pu.
3. $I_{base}=\dfrac{100\ \text{MVA}}{\sqrt3\times25\ \text{kV}}=2.309$ kA.
4. $I_f=6.667\times2.309=$ **15.4 kA**.
:::

**2.** For the same machine find the three-phase and LL fault currents.

:::answer
**Reference equations** (solid faults, $Z_f=0$):
$$I_{3\phi}=\frac{E}{X_1},\qquad I_{LL}=\lvert I_b\rvert=\frac{\sqrt3\,E}{X_1+X_2}$$
with $I_{base}=\dfrac{100}{\sqrt3\times25}=2.309$ kA (from the previous question).

1. Three-phase: $I_{3\phi}=\dfrac{1}{0.2}=5$ pu $=5\times2.309=$ **11.55 kA**.
2. Line to line: $\lvert I_b\rvert=\dfrac{\sqrt3\times1}{0.2+0.2}=4.330$ pu $=4.330\times2.309=$ **10.0 kA**.
3. Check: the ratio $I_{LL}/I_{3\phi}=0.866$, which is $\sqrt3/2$ as expected when $X_1=X_2$.
:::

**3.** $Z_{12}=j0.061$, $Z_{22}=j0.093$ pu. Fault at bus 2 through $j0.007$. Find bus 1 voltage.

:::answer

**Reference equations** (bus-impedance method):

- A fault at bus $k$ through $Z_f$ draws
$$I_f=\frac{V_{k}^{(0)}}{Z_{kk}+Z_f},\qquad V_n=V_n^{(0)}-Z_{nk}I_f$$

- where $V^{(0)}=1$ pu is the prefault voltage, $Z_{kk}$ is the driving-point impedance at the fault bus and $Z_{nk}$ the transfer impedance to bus $n$.
- The reason: injecting $-I_f$ at bus $k$ changes every bus voltage by $-Z_{nk}I_f$.

1. Fault at bus 2, so $k=2$: $I_f=\dfrac{1}{j0.093+j0.007}=\dfrac{1}{j0.1}=-j10$ pu.
2. $V_1=1-Z_{12}I_f=1-(j0.061)(-j10)$.
3. **Voltage at bus 1.**
   - $(j0.061)(-j10)=-j^2\times0.61=+0.61$ (since $j^2=-1$).
   - $V_1=1-0.61=$ **0.39 pu**.
:::

**4.** Phase currents are $10\angle0^\circ$ A, $10\angle180^\circ$ A, 0. Find sequence components of phase a.

:::answer
**Reference equations** ($a=1\angle120^\circ=-0.5+j0.866$, $a^2=1\angle240^\circ=-0.5-j0.866$):
$$I_0=\tfrac13(I_a+I_b+I_c),\quad I_1=\tfrac13(I_a+aI_b+a^2I_c),\quad I_2=\tfrac13(I_a+a^2I_b+aI_c)$$
1. Data: $I_a=10$, $I_b=-10$, $I_c=0$ (A).
2. $I_0=\tfrac13(10-10+0)=$ **0**.
3. **Positive sequence.**
   - $I_1=\tfrac13\,(I_a+aI_b+a^2I_c)=\tfrac13\,(10+a(-10)+0)=\dfrac{10}{3}(1-a)$.
   - $a=-0.5+j0.866$, so $1-a=1+0.5-j0.866=1.5-j0.866$.
   - Magnitude $\sqrt{1.5^2+0.866^2}=\sqrt3$; angle $-\tan^{-1}\dfrac{0.866}{1.5}=-30^\circ$. So $1-a=\sqrt3\angle-30^\circ$.
   - $I_1=\dfrac{10\sqrt3}{3}\angle-30^\circ=$ **5.77∠−30° A**.
4. **Negative sequence.**
   - $I_2=\tfrac13\,(I_a+a^2I_b+aI_c)=\dfrac{10}{3}(1-a^2)$.
   - $a^2=-0.5-j0.866$, so $1-a^2=1.5+j0.866=\sqrt3\angle30^\circ$.
   - $I_2=\dfrac{10\sqrt3}{3}\angle30^\circ=$ **5.77∠+30° A**.
5. Check: $I_1+I_2+I_0=5.77(\cos30^\circ-j\sin30^\circ+\cos30^\circ+j\sin30^\circ)=5.77\times1.732=10=I_a$ ✓.
:::

## Past exam questions (worked)

<span class="tag">IES 2016</span> Two 10 MVA alternators (15%) and one 5 MVA (10%) feed a 33 kV line through a 3 MVA, 5% transformer. The line is $6+j21$ Ω. Find fault MVA at the transformer HV terminals and at the line end.

:::answer
Choose base $=10$ MVA and convert every reactance to it using $X_{new}=X_{old}\times\dfrac{\text{MVA}_{new}}{\text{MVA}_{old}}$.

1. Each 10 MVA alternator is already on the base: $15\%$.
2. The 5 MVA alternator doubles: $10\%\times\dfrac{10}{5}=20\%$.
3. The three alternators in parallel: $\dfrac1{X_g}=\dfrac1{15}+\dfrac1{15}+\dfrac1{20}=0.1833$, so $X_g=5.45\%$.
4. The 3 MVA transformer: $5\%\times\dfrac{10}{3}=16.67\%$ (in series with the alternators).
5. Total at the HV terminals: $5.45+16.67=22.12\%$, so fault MVA $=\dfrac{100}{22.12}\times10=$ **45.2 MVA**.
6. **Line impedance in per unit.**
   - $Z_{base}=\dfrac{V_{base}^2}{S_{base}}=\dfrac{33^2}{10}=\dfrac{1089}{10}=108.9$ Ω.
   - $Z_{pu}=\dfrac{6+j21}{108.9}=\dfrac{6}{108.9}+j\dfrac{21}{108.9}=0.055+j0.193$ pu.
7. Total at the line end: $0.055+j(0.2212+0.193)=0.055+j0.414$, magnitude $0.418$ pu, so fault MVA $=\dfrac{10}{0.418}=$ **23.9 MVA**.

(The $20\%$ in the parallel step is the 5 MVA machine's $10\%$ already converted to the 10 MVA base.)
:::

<span class="tag">GATE 2012 · EE</span> Sequence currents at a fault are $I_1=j1.5$, $I_2=-j0.5$, $I_0=-j1$ pu. What fault is it?

:::answer
**Reference relations** (derived in section 7):

- LG: $I_0=I_1=I_2$ (all equal).
- LL: $I_0=0$ and $I_2=-I_1$.
- LLG: $I_0+I_1+I_2=0$, with all three nonzero.
- 3φ: only $I_1$.

1. Sum: $I_0+I_1+I_2=-j1+j1.5-j0.5=0$. So the phase-a current $I_a=I_0+I_1+I_2=0$: phase a is healthy.
2. $I_0\neq0$, so a ground path exists: not LL.
3. The three are not equal, so not LG. $I_2\neq-I_1$ (it is $-j0.5$ against $-j1.5$), which also rules out LL.
4. Healthy phase a, ground path, three different sequence currents: **double line to ground**.
:::

<span class="tag">GATE 2010 · EE</span> What is the symmetrical breaking current of a 33 kV, 2000 MVA breaker?

:::answer
**Reference equation.** Breaker rating in MVA is the three-phase short-circuit capacity:
$$S=\sqrt3\,V_L\,I_{sc}\ \Rightarrow\ I_{sc}=\frac{S}{\sqrt3\,V_L}$$
$S$ in MVA, $V_L$ line voltage in kV, $I_{sc}$ in kA.

1. $I_{sc}=\dfrac{2000}{\sqrt3\times33}=\dfrac{2000}{57.16}=$ **35.0 kA** (symmetrical breaking current).
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. $Z_1=Z_2=j0.2$, $Z_0=j0.1$ pu, $E=1$ pu. LG fault current?

:::answer
**Reference equation:** $I_f=I_a=\dfrac{3E}{Z_1+Z_2+Z_0}$ (solid LG fault).

1. $Z_1+Z_2+Z_0=j0.2+j0.2+j0.1=j0.5$.
2. $I_f=\dfrac{3\times1}{j0.5}=-j6$, so $\lvert I_f\rvert=$ **6 pu**.
3. Compare: $I_{3\phi}=1/0.2=5$ pu. The LG current is larger because $Z_0<Z_1$.
:::

## Interview questions

**Why is $3Z_n$ used in the zero-sequence network?**

:::answer
**Derivation.**

1. The three phase currents of a zero-sequence set are equal: $I_a=I_b=I_c=I_0$. They all return together through the neutral, so $I_n=3I_0$.
2. Voltage drop across the neutral impedance: $V_n=I_nZ_n=3I_0Z_n$.
3. The zero-sequence network is drawn for **one phase** carrying only $I_0$. To give the same drop $3I_0Z_n$ with only $I_0$ flowing, the impedance must be $3Z_n$.
4. So the per-phase zero-sequence impedance is $Z_0^{total}=Z_{0,gen}+3Z_n$ (the factor 3 applies to $Z_n$ only, not to the machine's own $Z_0$).
:::

**Which sequence current heats a generator rotor?**

:::answer
**Reasoning.**

1. Negative-sequence stator currents set up an mmf that rotates at synchronous speed in the **opposite** direction to the rotor.
2. Relative to the rotor, that field turns at $2N_s$, so it induces **double-frequency** ($2f$) currents in the rotor body, wedges and slot walls.
3. These eddy currents (skin effect keeps them near the surface) cause $I^2R$ heating, which can damage the rotor.
4. Heating is proportional to $I_2^2$ times time, so the permitted limit is written $\int I_2^2\,dt=K$, or $I_2^2t=K$ for a constant current (for turbo-alternators $K\approx$ 5–30 pu·s).
:::

**Why does $3Z_n$ appear?**

:::answer

- **Derivation.** See the previous answer on $3Z_n$: the neutral carries $I_n=3I_0$, so the drop is $3I_0Z_n$.
- In a network drawn per phase with current $I_0$, the equivalent impedance is $3Z_n$.
- The generator's own zero-sequence reactance $Z_{g0}$ is not multiplied by 3.
- Total: $Z_0=Z_{g0}+3Z_n$.
:::

**Why can a line-to-ground fault exceed a three-phase fault?**

:::answer
**Reference equations** (solid faults, $E=1$):
$$I_{LG}=\frac{3E}{Z_1+Z_2+Z_0},\qquad I_{3\phi}=\frac{E}{Z_1}$$
1. Take $Z_1=Z_2$ (usual for static equipment). Then $I_{LG}=\dfrac{3E}{2Z_1+Z_0}$.
2. $I_{LG}>I_{3\phi}\iff\dfrac{3}{2Z_1+Z_0}>\dfrac1{Z_1}\iff3Z_1>2Z_1+Z_0\iff Z_0<Z_1$.
3. At a solidly earthed generator terminal $Z_0$ is often much smaller than $Z_1$ (typically 0.3 to 0.5 of it), so the condition holds: the LG current can exceed the 3φ current.
4. Example: $Z_1=Z_2=0.2$, $Z_0=0.05$ gives $I_{LG}=3/0.45=6.67>5$ pu.
:::

**Why is there no zero sequence in a line-to-line fault?**

:::answer
**Reasoning.**

1. Zero-sequence currents are three equal currents in the three phases, so their sum is $3I_0$.
2. In a line-to-line fault the fault current flows from one faulted phase into the other and back to the source: $I_b=-I_c$ and $I_a=0$. Their sum is $I_a+I_b+I_c=0$.
3. So $I_0=\tfrac13(I_a+I_b+I_c)=0$. There is nothing left over to flow to earth.
4. Without $I_0$ the zero-sequence network is not connected, and $V_0=0$ also.
:::
