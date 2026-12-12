# Digital electronics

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

## Practice numericals

**1.** Minimise $\sum m(0,2,8,10)$ for 4 variables.

:::answer
$\bar B\bar D$.
:::

**2.** $t_{cq}=5$ ns, logic 12 ns, setup 3 ns. Maximum clock?

:::answer
$1/20$ ns $=50$ MHz.
:::

**3.** 8-bit DAC with full scale 5.1 V: output for 10000000?

:::answer
Step $=20$ mV, output $=2.56$ V.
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
8 µs.
:::

<span class="tag">IES 2014</span> Show that two open-collector TTL inverters wired together give NOR.

:::answer
Outputs are wired-AND: $\bar A\cdot\bar B=\overline{A+B}$.
:::

<span class="tag">IES 2014 · style</span> Build an L–M flip-flop (00 → 0, 01 → hold, 10 → toggle, 11 → 1) from a T flip-flop.

:::answer
From $Q=0$: $Q^+=L$. From $Q=1$: $Q^+=M$. So $T=L\bar Q+\bar MQ$.
:::

<span class="tag">IES 2014</span> Realise a 2K × 8 memory from 256 × 4 RAM chips.

:::answer
16 chips in 8 pairs. $A_0$–$A_7$ go to all chips; $A_8$–$A_{10}$ drive a 3-to-8 decoder that selects a pair.
:::

<span class="tag">IES 2016</span> Build a full adder from half adders and one gate.

:::answer
HA1 adds A, B; HA2 adds its sum to $C_{in}$. Sum from HA2; $C_{out}$ = OR of both carries.
:::

## Interview questions

**Why is CMOS preferred?**

:::answer
Almost no current flows except while switching, noise margins are large and it scales well.
:::
