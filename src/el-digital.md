# Digital electronics

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $\bar A$ | complement of A |
| $\Sigma m$, $\Pi M$, $d$ | minterms, maxterms, don't cares |
| PI, EPI | prime and essential prime implicant |
| $Q,Q^+$ | present and next state |
| $V_{OH},V_{OL},V_{IH},V_{IL}$ | logic levels |
| $t_{pd}$ | propagation delay |

Positive logic unless stated.

## The idea first

Digital circuits keep only two levels, so noise smaller than the margin is wiped out at every gate. Combinational logic depends on the present inputs; sequential logic also remembers.

## Numbers and codes

$r$'s complement $=r^n-N$. In $n$-bit two's complement the range is $-2^{n-1}$ to $2^{n-1}-1$. Overflow: carry into the sign bit differs from carry out. **Gray code:** $G_i=B_{i+1}\oplus B_i$. BCD addition: add 0110 when a digit exceeds 9. Excess-3 is self-complementing.

## Boolean algebra

$$A+AB=A,\quad A+\bar AB=A+B,\quad AB+\bar AC+BC=AB+\bar AC$$
$$\overline{A+B}=\bar A\bar B,\qquad\overline{AB}=\bar A+\bar B$$

NAND and NOR are universal. **K-map:** group 1, 2, 4, 8… adjacent cells; use don't-cares; an **essential** prime implicant covers a minterm no other does. A static hazard is removed by adding the redundant term.

## Combinational circuits

| Block | Relation |
|---|---|
| Half adder | $S=A\oplus B$, $C=AB$ |
| Full adder | $S=A\oplus B\oplus C_i$, $C_o=AB+C_i(A\oplus B)$ |
| Subtractor borrow | $\bar AB+\overline{(A\oplus B)}B_i$ |
| $2^n{:}1$ MUX | any function of $n+1$ variables |
| Decoder $n{:}2^n$ + OR | any function of $n$ variables |

**Ripple carry** delay grows with bits. **Carry look-ahead:** $G=AB$, $P=A\oplus B$, $C_{i+1}=G_i+P_iC_i$.

## Sequential circuits

| Flip-flop | Characteristic equation |
|---|---|
| SR | $Q^+=S+\bar RQ$, $SR=0$ |
| JK | $Q^+=J\bar Q+\bar KQ$ |
| D | $Q^+=D$ |
| T | $Q^+=T\oplus Q$ |

| Q → Q⁺ | J K | S R | D | T |
|---|---|---|---|---|
| 0→0 | 0 X | 0 X | 0 | 0 |
| 0→1 | 1 X | 1 0 | 1 | 1 |
| 1→0 | X 1 | 0 1 | 0 | 1 |
| 1→1 | X 0 | X 0 | 1 | 0 |

**Race-around** in a level-triggered JK with $J=K=1$: use master–slave or edge triggering.

:::derive
1. Clock edge: data leaves FF1 after $t_{cq}$
2. It passes through logic: $t_{comb}$
3. It must settle $t_{setup}$ before the next edge
4. So $T_{clk}\ge t_{cq}+t_{comb}+t_{setup}$
5. It must not change FF2 within $t_{hold}$ of the same edge
:::

:::result Timing
$$T_{clk}\ge t_{cq}+t_{comb}+t_{setup},\qquad t_{cq}+t_{comb,min}\ge t_{hold}$$
:::

Counters: $n$ flip-flops give up to $2^n$ states. Ripple counter delay $=n\,t_{pd}$. Ring counter: mod $n$. Johnson: mod $2n$. **Moore** output depends on state; **Mealy** on state and input.

## Converters

$$\text{DAC resolution}=\frac{V_{FS}}{2^n-1},\qquad V_o=\text{step}\times\text{code}$$

| ADC | Conversion time | Note |
|---|---|---|
| Flash | 1 cycle | $2^n-1$ comparators |
| Successive approximation | $n$ cycles | general purpose |
| Counter type | up to $2^n$ | slow |
| Dual slope | up to $2^{n+1}$ | rejects mains noise; used in DVMs |
| Sigma-delta | oversampled | very high resolution |

R-2R ladder needs only two resistor values.

## Logic families and memory

TTL: fast, more power. **CMOS:** very low static power, high noise margin, dynamic power $CV^2f$. ECL: fastest (non-saturating). $NM_H=V_{OH}-V_{IH}$, $NM_L=V_{IL}-V_{OL}$; fan-out $=\min(I_{OH}/I_{IH},I_{OL}/I_{IL})$. SRAM (latch), DRAM (capacitor, needs refresh), ROM, EPROM, flash.

## 8085 microprocessor (PSC favourite)

8-bit data, 16-bit address (64 kB). Registers A, B–L, SP, PC. Flags S, Z, AC, P, CY. Interrupts by priority: TRAP (non-maskable) > RST7.5 > RST6.5 > RST5.5 > INTR. ALE demultiplexes AD0–AD7.

## Representing signed numbers

Positive numbers look the same in all three forms: a leading 0 and the magnitude.

| Form | Negative number | Range with $n$ bits | Zeros |
|---|---|---|---|
| Sign–magnitude | leading 1 + magnitude | $\pm(2^{n-1}-1)$ | two |
| 1's complement | invert every bit of the positive form | $\pm(2^{n-1}-1)$ | two |
| 2's complement | 1's complement + 1 | $-2^{n-1}$ to $2^{n-1}-1$ | one |

Make sure the positive form starts with 0 before complementing; add a 0 if needed.

## Codes

- **Weighted:** 8421, 2421, and negative-weight codes such as 631−1.
- **Non-weighted:** excess-3 (add 3), Gray.
- **Self-complementing** (inverting the bits gives the 9's complement): 2421, excess-3, 631−1.
- **Gray** (reflected, unit-distance, cyclic): $G_3=B_3$, $G_i=B_{i+1}\oplus B_i$. Back: $B_3=G_3$, $B_i=B_{i+1}\oplus G_i$.

## Theorems and XOR

- Distribution: $A+BC=(A+B)(A+C)$
- Consensus: $AB+\bar AC+BC=AB+\bar AC$ and its dual $(A+B)(\bar A+C)(B+C)=(A+B)(\bar A+C)$
- XOR is the odd-ones detector: $A\oplus0=A$, $A\oplus1=\bar A$, $A\oplus A=0$, $A\oplus\bar A=1$, $A\oplus B\oplus AB=A+B$
- XNOR: $A\odot B=A\oplus\bar B=\bar A\oplus B$; also $\bar A\oplus\bar B=A\oplus B$
- For an **odd** number of variables, chained XNOR equals chained XOR.

## Minimum gate counts

| Function | 2-input NAND | 2-input NOR |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| NAND | 1 | 4 |
| NOR | 4 | 1 |
| XOR | 4 | 5 |
| XNOR | 5 | 4 |
| Half adder / half subtractor | 5 | 5 |
| Full adder / full subtractor | 9 | 9 |

With 2:1 multiplexers (inputs 0, 1 free): AND needs one; XOR needs two.

## Adders and subtractors

Full adder carry $=AB+BC+CA$. Full subtractor ($A-B-C$): difference $A\oplus B\oplus C$, borrow $\bar AB+C\,(A\odot B)$.

## Shift registers and counters

| Register | Clock pulses to load and read $N$ bits |
|---|---|
| SISO | $N$ in, $N-1$ more out: $2N-1$ |
| SIPO | $N$ |
| PISO | 1 to load (none if asynchronous), $N-1$ to shift out |
| PIPO | 1 to load |

**D** (delay) flip-flop passes the input on at the clock edge. **T** holds or toggles; with $T=1$ it divides frequency by 2, and $n$ stages by $2^n$. **Ring counter:** $N$ states. **Johnson:** $2N$ states.

## Data converters

$$\text{step}=\frac{V_{ref}}{2^n-1}\ \text{(full scale at all ones)},\qquad\%\text{resolution}=\frac{100}{2^n-1}$$

Some data sheets define the step as $V_{ref}/2^n$; read the question.

**Binary-weighted DAC:** $\lvert V_o\rvert=\dfrac{V_{ref}R_f}{2^{n-1}R}\sum b_k2^k$, with the MSB resistor $R$ and the LSB resistor $2^{n-1}R$. The wide spread of values is its weakness; the R-2R ladder avoids it.

| ADC | Method | Maximum conversion time |
|---|---|---|
| Counter ramp | counts up until DAC exceeds input | $(2^n-1)T$ |
| Successive approximation | binary search, first trial $2^{n-1}$ (half scale) | $nT$ |
| Flash (simultaneous) | $2^n-1$ comparators at once | 1 clock |
| Dual slope | integrate input, then reference | about $2^{n+1}T$ |

Quantisation error $=\pm\tfrac12$ LSB.

## Priority encoder (4 to 2)

It reports the position of the highest active input; V says whether any is active.

| D0 | D1 | D2 | D3 | X1 | X0 | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | × | × | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| × | 1 | 0 | 0 | 0 | 1 | 1 |
| × | × | 1 | 0 | 1 | 0 | 1 |
| × | × | × | 1 | 1 | 1 | 1 |

## Programmable logic

| Device | AND array | OR array |
|---|---|---|
| PROM | fixed (full decoder) | programmable |
| PAL | programmable | fixed |
| PLA | programmable | programmable |

A memory with $n$ address lines and $m$ outputs holds $2^n\times m$ bits.

## Karnaugh maps up to five variables

{{fig:kmap|Four-variable map of Σm(0,2,5,7,8,10,13,15).}}

Group $1,2,4,8,\dots$ adjacent cells; edges wrap. A **prime implicant** cannot be enlarged; an **essential** one covers a 1 that no other covers. Use don't cares only when they enlarge a group.

**Five variables:** two 4-variable maps, $A=0$ and $A=1$, side by side. Cells in the same position are adjacent, so a group present in both maps drops $A$.

## Comparators, demultiplexers and hazards

For 1 bit: $A>B=A\bar B$, $A<B=\bar AB$, $A=B=A\odot B$. For $n$ bits, equality is the AND of the bitwise XNORs; greater is decided at the highest unequal bit. 7485 is a cascadable 4-bit comparator.

A **demultiplexer** routes one input to one of $2^n$ outputs; a decoder with its enable used as data is a demultiplexer.

A **static-1 hazard** is a momentary 0 when one input changes and two different groups hand over. Cure: add the consensus term that overlaps them: $AB+\bar AC$ needs $BC$.

## Logic families: figures of merit

$$NM_H=V_{OH}-V_{IH},\quad NM_L=V_{IL}-V_{OL},\quad\text{fan-out}=\min\left(\frac{I_{OH}}{I_{IH}},\frac{I_{OL}}{I_{IL}}\right),\quad PDP=P_{avg}\,t_{pd}$$

| Family | Speed | Power | Noise margin |
|---|---|---|---|
| standard TTL | about 10 ns | about 10 mW per gate | 0.4 V |
| CMOS | depends on supply and load | very low static; dynamic $C V^2 f$ | largest |
| ECL | fastest, about 1–2 ns | highest | smallest |

## Key points: minimum universal gates

| To make | 2-input NAND | 2-input NOR |
|---|---|---|
| NOT | 1 | 1 |
| Buffer | 2 | 2 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| NAND | 1 | 4 |
| NOR | 4 | 1 |
| XOR | 4 | 5 |
| XNOR | 5 | 4 |
| Half adder | 5 | 5 |
| Half subtractor | 5 | 5 |
| Full adder | 9 | 9 |
| Full subtractor | 9 | 9 |
| 2:1 MUX | 4 | — |

- Universal gates: NAND, NOR. A 2:1 MUX with constants 0 and 1 can also make any function.
- SOP → two-level NAND-NAND. POS → two-level NOR-NOR.
- XOR as inverter: $x\oplus1=\bar x$; as buffer: $x\oplus0=x$.

## Key points: flip-flop conversion

| Have → want | Inputs to the flip-flop | Extra gates |
|---|---|---|
| JK → T | $J=K=T$ | none |
| JK → D | $J=D,\ K=\bar D$ | 1 NOT |
| JK → SR | $J=S,\ K=R$ | none |
| SR → JK | $S=J\bar Q,\ R=KQ$ | 2 AND |
| SR → D | $S=D,\ R=\bar D$ | 1 NOT |
| D → T | $D=T\oplus Q$ | 1 XOR |
| D → JK | $D=J\bar Q+\bar KQ$ | logic as written |
| T → D | $T=D\oplus Q$ | 1 XOR |
| T → JK | $T=J\bar Q+KQ$ | 2 AND, 1 OR |

- Each conversion needs exactly **one** flip-flop of the source type.
- T flip-flop with $T=1$ divides frequency by 2; $n$ in cascade divide by $2^n$.
- Race-around: level-triggered JK with $J=K=1$ and pulse width $t_p>$ delay $t_{pd}$. Cure: $t_p<t_{pd}<T$, master-slave, or edge triggering.

## Key points: counters and registers

- Flip-flops for MOD-$N$: $\lceil\log_2N\rceil$. Unused states $2^n-N$.
- Ring counter: $n$ flip-flops give MOD-$n$. Johnson: MOD-$2n$, unused $2^n-2n$, output frequency $f/2n$.
- Ripple: $f_{max}=1/(n\,t_{pd})$. Synchronous: $f_{max}=1/(t_{pd}+t_{gates}+t_{setup})$.
- Cascaded counters multiply moduli: MOD-5 then MOD-2 is MOD-10.
- Serial-in serial-out, $n$ bits: $n$ clocks to load, $n-1$ more to read out.

## Key points: MUX, decoder, counting

- $2^n:1$ MUX has $n$ select lines. Using only 2:1 MUXes needs $2^n-1$.
- 64:1 from 4:1 needs $16+4+1=21$.
- Any $n$-variable function fits one $2^{n-1}:1$ MUX (an inverted input may be needed).
- 4:16 decoder from 3:8: two, plus one inverter on the enables.
- 5:32 from 3:8: four, plus one 2:4 decoder.
- Functions of $n$ variables: $2^{2^n}$. Self-dual functions: $2^{2^{n-1}}$.
- XOR of $n$ variables has $2^{n-1}$ minterms and cannot be reduced on a K-map.

## R-2R full scale

For an $n$-bit R-2R ladder driven from $V_{ref}$ with unity gain, the step is $V_{ref}/2^n$ and the full-scale output is $V_{ref}(1-2^{-n})$, one step short of $V_{ref}$.

## Gate behaviour that is asked <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

| Point | Fact |
|---|---|
| XOR as a controlled inverter | $A\oplus0=A$, $A\oplus1=\bar A$ |
| XOR with itself | $A\oplus A\oplus\dots$ ($n$ times) $=A$ if $n$ is odd, $0$ if even |
| if $A\oplus B=C$ | then $A\oplus C=B$, $B\oplus C=A$, $A\oplus B\oplus C=0$ |
| AND–OR two level | same as NAND–NAND; OR–AND same as NOR–NOR |
| unused inputs | AND, NAND: tie to 1 or to a used input. OR, NOR: tie to 0 or to a used input |
| open (floating) input | TTL reads 1; ECL reads 0; CMOS must never be left open |
| ring oscillator of $N$ (odd) inverters | $T=2Nt_{pd}$ |

**Higher-order decoders from 2:4** (all with enables): 4:16 needs 5; 6:64 needs 21; 8:256 from 4:16 needs 17.

**Ripple counter direction** (toggle flip-flops, each clocked from the previous one):

| Clock edge | taken from $Q$ | taken from $\bar Q$ |
|---|---|---|
| negative | up | down |
| positive | down | up |

$t_{clk}\ge n\,t_{pd,FF}$ for ripple; synchronous: $t_{clk}\ge t_{pd,FF}+t_{logic}+t_{setup}$.

## Parity and Hamming code <span class="tag">GATE</span> <span class="tag">IES</span> <span class="tag">ISRO</span>

One parity bit (XOR of the data) detects any odd number of errors and corrects none. **Hamming code** corrects one bit: $r$ check bits for $m$ data bits need

:::result
$$2^r\ge m+r+1$$
:::

Check bits sit at positions $1,2,4,8\ldots$; bit $2^i$ gives even parity over all positions whose number has bit $i$ set. On reception recompute: the syndrome is the position of the wrong bit (0 = no error). Minimum distance $d$ detects $d-1$ errors and corrects $\lfloor(d-1)/2\rfloor$.

:::derive Example: data 1011 in the (7,4) code
1. Positions 3, 5, 6, 7 take the data $1,0,1,1$
2. $p_1$ (positions 3,5,7): $1\oplus0\oplus1=0$
3. $p_2$ (positions 3,6,7): $1\oplus1\oplus1=1$
4. $p_4$ (positions 5,6,7): $0\oplus1\oplus1=0$
5. Code word, positions 1 to 7: **0110011**
:::

## Scaling and proportionality

| Change | Effect |
|---|---|
| CMOS frequency doubled | dynamic power $\times2$ |
| CMOS supply halved | dynamic power $\times\tfrac14$, slower |
| flash ADC one more bit | comparators about double ($2^n-1$) |
| SAR ADC one more bit | one more clock |

## Practice numericals

**1.** Minimise $\sum m(0,2,8,10)$ for 4 variables.

:::answer
**Reference method** (Karnaugh map): group adjacent 1s in powers of two (1, 2, 4, 8, ...); each group drops the variables that change inside it. Cells are adjacent if their numbers differ in one bit (the map wraps at the edges).

1. Write the minterms in binary: $0=0000$, $2=0010$, $8=1000$, $10=1010$.
2. In all four, $B=0$ and $D=0$; $A$ and $C$ take both values.
3. One group of four (the four corners of the map) removes $A$ and $C$.
4. $f=$ **$\bar B\bar D$**.
:::

**2.** $t_{cq}=5$ ns, logic 12 ns, setup 3 ns. Maximum clock?

:::answer
**Reference equation** (a synchronous path must settle before the next clock edge):
$$T_{clk}\ge t_{cq}+t_{logic}+t_{setup},\qquad f_{max}=\frac1{T_{min}}$$
1. $T_{min}=5+12+3=20$ ns.
2. $f_{max}=\dfrac1{20\times10^{-9}}=$ **50 MHz**.
:::

**3.** 8-bit DAC with full scale 5.1 V: output for 10000000?

:::answer
**Reference equations** (n-bit DAC, full scale $V_{FS}$ at the all-ones code):
$$\text{Step}=\frac{V_{FS}}{2^n-1},\qquad V_o=\text{Step}\times N$$
1. Step $=\dfrac{5.1}{255}=0.02$ V $=20$ mV.
2. $N=10000000_2=128$.
3. $V_o=128\times20$ mV $=$ **2.56 V** (half scale: the MSB alone).
:::

## Designing your own flip-flop

Write $Q^+$ for every input and present state, then use the excitation table of the given flip-flop. For T: $T=Q\oplus Q^+$.

## Converter choice

Speed, slowest first: dual slope, successive approximation, flash. Dual slope is used in voltmeters because integration over one mains period rejects hum, and R and C drift cancels. An $n$-bit SAR needs $n$ clock periods.

## Counter and memory facts

- Ripple counter: $f_{clk,max}=1/(n\,t_{pd})$. Synchronous: one flip-flop delay plus gating.
- Ring counter divides by $n$, Johnson by $2n$.
- Mod-12 from a 4-bit counter: detect 1100 and clear (asynchronous), or detect 1011 and load 0000 (synchronous).
- Memory expansion: chips $=\dfrac{\text{words needed}}{\text{words per chip}}\times\dfrac{\text{width needed}}{\text{width per chip}}$.

## Past exam questions (worked)

<span class="tag">IES 2014</span> Find the conversion time of an 8-bit successive approximation ADC with a 1 MHz clock.

:::answer
**Reference equation** (SAR: one trial per bit, one clock period each):
$$t_{conv}=n\,T_{clk}=\frac{n}{f_{clk}}$$
1. $T_{clk}=\dfrac1{1\ \text{MHz}}=1\ \mu$s.
2. $t_{conv}=8\times1=$ **8 µs**. (It does not depend on the input value, unlike a counter ADC.)
:::

<span class="tag">IES 2014</span> Show that two open-collector TTL inverters wired together give NOR.

:::answer
**Reasoning (wired logic).** An open-collector output can only pull the line low; it has no pull-up transistor of its own. The line goes high only through the external pull-up resistor when **every** output is off.

1. Each inverter's output transistor is on when its input is 1, so $Y_1=\bar A$ in the logic sense (pulled low when $A=1$).
2. The common line is high only when both are off (both outputs "high"): $Y=Y_1\cdot Y_2$, which is the **wired-AND**.
3. $Y=\bar A\cdot\bar B=\overline{A+B}$ by De Morgan's law, a NOR gate. ∎
4. Check the truth table: $A=B=0$ gives $Y=1$; any 1 pulls the line low, giving 0.
:::

<span class="tag">IES 2014 · style</span> Build an L–M flip-flop (00 → 0, 01 → hold, 10 → toggle, 11 → 1) from a T flip-flop.

:::answer
**Reference method** (design a flip-flop from another): write the required next state $Q^+$, find the excitation $T=Q\oplus Q^+$ (the T flip-flop toggles when $T=1$ and holds when $T=0$).

| $L$ | $M$ | $Q^+$ required | when $Q=0$: $T$ | when $Q=1$: $T$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | $Q$ (hold) | 0 | 0 |
| 1 | 0 | $\bar Q$ (toggle) | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

1. For $Q=0$ the next state is $L$ (rows give 0, 0, 1, 1 as $L=0,0,1,1$), so $T=L$.
2. For $Q=1$ the next state is $M$ (0, 1, 0, 1), and $T=\bar{Q^+}=\bar M$.
3. Combine: $T=\bar QL+Q\bar M=$ **$L\bar Q+\bar MQ$**.
:::

<span class="tag">IES 2014</span> Realise a 2K × 8 memory from 256 × 4 RAM chips.

:::answer
**Reference method** (memory expansion): chips needed $=\dfrac{\text{total words}}{\text{words per chip}}\times\dfrac{\text{total width}}{\text{chip width}}$.

1. Depth: $\dfrac{2048}{256}=8$ chip-rows. Width: $\dfrac84=2$ chips per row, side by side (one gives the upper 4 bits, one the lower 4).
2. Total $8\times2=$ **16 chips** (8 pairs).
3. Addresses: 2K $=2^{11}$ so $A_0$–$A_{10}$. A chip holds $256=2^8$ words, so $A_0$–$A_7$ go to all chips.
4. $A_8$–$A_{10}$ (3 bits) go to a 3-to-8 decoder, whose 8 outputs enable one pair (chip-select) each.
:::

<span class="tag">IES 2016</span> Build a full adder from half adders and one gate.

:::answer
**Reference equations** (half adder: $S=A\oplus B$, $C=AB$; full adder: $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+C_{in}(A\oplus B)$).

1. HA1 adds $A,B$: $S_1=A\oplus B$, $C_1=AB$.
2. HA2 adds $S_1$ and $C_{in}$: $S=S_1\oplus C_{in}=A\oplus B\oplus C_{in}$ (the full-adder sum), $C_2=S_1C_{in}=C_{in}(A\oplus B)$.
3. $C_{out}=C_1+C_2=AB+C_{in}(A\oplus B)$, so one OR gate completes it. ∎ (The two carries can never be 1 together, so OR is exact.)
:::

## More worked numericals

**A.** <span class="tag">GATE</span> Practice. Minimise $\Sigma m(0,2,5,7,8,10,13,15)$.

:::answer
**Reference method** (K-map grouping, as in question 1).

1. Binary: $0=0000$, $2=0010$, $5=0101$, $7=0111$, $8=1000$, $10=1010$, $13=1101$, $15=1111$.
2. Group A: $\{0,2,8,10\}$ has $B=0$, $D=0$: $\bar B\bar D$.
3. Group B: $\{5,7,13,15\}$ has $B=1$, $D=1$: $BD$.
4. $f=$ **$BD+\bar B\bar D$** $=\overline{B\oplus D}$ (an XNOR).
:::

**B.** <span class="tag">GATE</span> Practice (NAT). TTL with $V_{OH}=2.4$, $V_{IH}=2.0$, $V_{IL}=0.8$, $V_{OL}=0.4$ V. Noise margins.

:::answer
**Reference equations:**
$$NM_H=V_{OH(min)}-V_{IH(min)},\qquad NM_L=V_{IL(max)}-V_{OL(max)}$$
1. $NM_H=2.4-2.0=$ **0.4 V**.
2. $NM_L=0.8-0.4=$ **0.4 V**.
3. A noise spike smaller than 0.4 V on a logic level cannot be mistaken for the opposite one.
:::

**C.** <span class="tag">ISRO</span> Practice. $I_{OL}=16$ mA, $I_{IL}=1.6$ mA, $I_{OH}=400$ µA, $I_{IH}=40$ µA. Fan-out.

:::answer
**Reference equation** (fan-out is the smaller of the numbers for each state):
$$N=\min\left(\frac{I_{OL}}{I_{IL}},\ \frac{I_{OH}}{I_{IH}}\right)$$
1. Low state: $\dfrac{16\ \text{mA}}{1.6\ \text{mA}}=10$.
2. High state: $\dfrac{400\ \mu\text{A}}{40\ \mu\text{A}}=10$.
3. Fan-out $=$ **10**.
:::

## Interview questions

**Why is CMOS preferred?**

:::answer
**Reasoning with the CMOS pair.** In a CMOS gate, for any steady input, either the pull-up p-network or the pull-down n-network is off, so there is no DC path from $V_{DD}$ to ground.

1. Static power is almost zero (only leakage); dynamic power is $P=\alpha CV^2f$ and occurs only while switching.
2. The output swings fully from 0 to $V_{DD}$, so the noise margin is about $0.4V_{DD}$ on each side.
3. The input resistance is very high, so the fan-out is large, and transistors shrink easily (scaling), allowing a high density.
:::

**Why are NAND gates preferred to NOR in CMOS?**

:::answer
**Reasoning with the mobility.** A NAND gate has its n-MOS transistors in **series** and the p-MOS in parallel. A NOR gate has p-MOS in series.

1. The electron mobility is about 2 to 3 times the hole mobility, so an n-MOS conducts better than a p-MOS of the same size.
2. Series transistors add resistance. In a NAND the weaker p-MOS are in parallel, with only the stronger n-MOS in series; in a NOR the weak p-MOS must be put in series and must be made wider to match.
3. The NAND is therefore smaller and faster for the same drive.
:::

**Why does a ripple counter limit the clock rate?**

:::answer
**Reasoning with the delay.** In a ripple counter, the output of each flip-flop clocks the next stage.

1. For $n$ stages the worst-case change (for example 0111 → 1000 in a 4-bit counter) must propagate through all of them: $t_{settle}=n\,t_{pd}$.
2. The next clock must not arrive before this: $T_{clk}\ge n\,t_{pd}$, so $f_{max}=\dfrac1{n\,t_{pd}}$ falls as the counter gets longer.
3. During the settling time the output shows false intermediate counts (glitches). A synchronous counter, clocking all stages together, has a delay of only $t_{pd}$ plus the gate delay.
:::
