# Microprocessors (8085 / 8086)

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| A, B, C, D, E, H, L | registers |
| M | memory byte addressed by HL |
| SP, PC | stack pointer, program counter |
| T-state, machine cycle | one clock period; one bus operation |
| H suffix | hexadecimal |

## The idea first

A microprocessor repeats one loop: fetch an instruction byte, decode it, execute it. Everything else, such as timing, interrupts and interfacing, is about who owns the buses and when.

{{fig:arch8085|8085 block diagram.}}

## 8085 essentials

8-bit data, 16-bit address (64 KB). $AD_0$–$AD_7$ are multiplexed: **ALE** is high in T1 of every machine cycle and latches the low address byte (e.g. into a 74LS373). The first machine cycle fetches the opcode, and decoding it tells the CPU how many more bytes to fetch.

| Interrupt | Vector | Masking | Trigger |
|---|---|---|---|
| TRAP | 0024H | non-maskable | edge and level |
| RST 7.5 | 003CH | maskable | rising edge |
| RST 6.5 | 0034H | maskable | level |
| RST 5.5 | 002CH | maskable | level |
| INTR | from device | maskable | level |

Priority runs from top to bottom. `EI`/`DI` enable or disable all maskable ones; `SIM` sets masks. **Stack:** `PUSH` stores the high byte at SP−1 and the low byte at SP−2; `POP` reverses it (last in, first out).

## Programs that are asked often

**Parity of a byte** (store 00 for even, 01 for odd):

```
      LDA 2050H
      ORA A        ; set flags
      JPE EVEN     ; parity even
      MVI A,01H
      JMP SAVE
EVEN: MVI A,00H
SAVE: STA 2051H
      HLT
```

**Look-up table** (square of the number at 2050H, table at 2200H):

```
      LDA 2050H
      MOV L,A
      MVI H,22H
      MOV A,M
      STA 2051H
      HLT
```

**Shift-and-add multiplication** (8 × 8 → 16 bits):

```
      LXI H,2050H
      MOV E,M      ; multiplicand
      MVI D,00H
      INX H
      MOV A,M      ; multiplier
      LXI H,0000H
      MVI B,08H
NEXT: DAD H        ; shift product left
      RAL          ; next multiplier bit to carry
      JNC SKIP
      DAD D
SKIP: DCR B
      JNZ NEXT
      SHLD 2052H
      HLT
```

**Sorting in ascending order** (count at 2050H, data follows):

```
PASS: LXI H,2050H
      MOV C,M
      DCR C
      MVI D,00H    ; swap flag
      INX H
CMPR: MOV A,M
      INX H
      CMP M
      JC  KEEP
      JZ  KEEP
      MOV B,M
      MOV M,A
      DCX H
      MOV M,B
      INX H
      MVI D,01H
KEEP: DCR C
      JNZ CMPR
      MOV A,D
      ORA A
      JNZ PASS
      HLT
```

## Interfacing and support chips

- **Memory and I/O decoding:** low address lines go to the chip; high lines drive a decoder such as the 74LS138, whose outputs are chip selects. With $A_{13}$–$A_{15}$ as inputs, each output covers 8 KB. $IO/\bar M$ separates I/O from memory.
- **Memory-mapped I/O** uses memory instructions and address space; **I/O-mapped** uses `IN`/`OUT` with 256 ports.
- **8255:** three 8-bit ports; modes 0 (simple), 1 (strobed), 2 (bidirectional). Control 80H = all output, 9BH = all input (mode 0).
- **8253/8254:** three 16-bit down counters, modes 0–5 (mode 3 is a square-wave generator).
- **8259:** 8 interrupt inputs, cascadable to 64; registers IRR, ISR and IMR with a priority resolver.
- **EPROM** is erased by ultraviolet light; EEPROM electrically.

## 8086 essentials

16-bit data, 20 address lines (1 MB). The BIU fetches into a 6-byte queue while the EU executes. Physical address = segment × 16 + offset. Segment registers: CS, DS, SS, ES. Minimum mode is single-processor; maximum mode uses an 8288 bus controller.

## Flags and addressing modes

Flag register bits 7 to 0: S, Z, –, AC, –, P, –, CY. P is set for even parity. INR and DCR leave CY unchanged; DAD affects only CY.

| Addressing mode | Operand is | Example |
|---|---|---|
| immediate | in the instruction | MVI A, 32H |
| register | in a register | MOV A, B |
| direct | at the given address | LDA 2050H |
| register indirect | at the address in a pair | MOV A, M; LDAX B |
| implied | fixed by the opcode | CMA, STC |

## Memory interfacing

A chip with $2^n$ locations uses $n$ address lines; the rest go to a decoder. **Absolute** decoding uses all of them; **partial** decoding leaves some out and creates mirror (fold-back) addresses.

## Key points (8085)

- 8-bit data, 16-bit address (64 KB). $AD_0$–$AD_7$ multiplexed, latched by ALE.
- Flags: S, Z, AC, P, CY.
- Interrupts by priority: TRAP (non-maskable), RST 7.5, 6.5, 5.5, INTR.
- Vectors: TRAP 0024H, 5.5 002CH, 6.5 0034H, 7.5 003CH.
- INR and DCR do not change CY; INX and DCX change no flags.
- MOV r,r: 4 T-states; MVI r: 7; LDA: 13; CALL: 18; RET: 10.
- Memory-mapped I/O: 16-bit address, any memory instruction. I/O-mapped: IN, OUT, 256 ports.

## Status signals and timing

| Machine cycle | $IO/\bar M$ | $S_1$ | $S_0$ |
|---|---|---|---|
| Opcode fetch | 0 | 1 | 1 |
| Memory read | 0 | 1 | 0 |
| Memory write | 0 | 0 | 1 |
| I/O read | 1 | 1 | 0 |
| I/O write | 1 | 0 | 1 |
| Halt | Z (floating) | 0 | 0 |

- $IO/\bar M$ high means an I/O operation, low means memory.
- PC and SP are 16-bit registers. INTR is the only **non-vectored** interrupt.
- CALL takes 18 T-states; a **conditional** call takes 18 if taken and 9 if not. RET takes 10; a conditional return 12 or 6.

## Instruction timing in detail <span class="tag">PSC / KSEB</span>

| Instruction | Bytes | Machine cycles | T-states |
|---|---|---|---|
| MOV r,r; ADD r; XRA A | 1 | opcode fetch | 4 |
| MOV r,M; MOV M,r; LDAX, STAX | 1 | fetch + one read or write | 7 |
| MVI r; ADI | 2 | fetch + read | 7 |
| INX, DCX | 1 | 6-T fetch | 6 |
| LXI rp | 3 | fetch + 2 reads | 10 |
| MVI M | 2 | fetch, read, write | 10 |
| INR M, DCR M | 1 | fetch, read, write | 10 |
| LDA, STA | 3 | fetch, 2 reads, 1 data cycle | 13 |
| LHLD, SHLD | 3 | five cycles | 16 |
| RET | 1 | fetch + 2 stack reads | 10 |
| PUSH | 1 | 6-T fetch + 2 writes | 12 |
| POP | 1 | fetch + 2 reads | 10 |
| CALL | 3 | | 18 |
| XTHL | 1 | | 16 |

- **ALE** is high during T1 and latches the low address from AD0–AD7; this demultiplexing is finished before T2.
- The **instruction register** holds the opcode being decoded; it is not accessible to the programmer.
- **INX and DCX change no flag.** They use a 16-bit incrementer/decrementer latch, not the ALU. **INR and DCR** change every flag except carry.
- **XRA A** clears A and the carry and sets zero and parity: the shortest way to clear.
- STAX works only with BC or DE; through HL use MOV M,A.

## Flags after each instruction group, SIM and RIM <span class="tag">PSC / KSEB</span> <span class="tag">IES</span>

Flag byte, bit 7 to 0: **S Z – AC – P – CY**.

| Instructions | S, Z, P | AC | CY |
|---|---|---|---|
| ADD, ADC, SUB, SBB, CMP (and immediate forms) | by result | by result | by result |
| ANA, ANI | by result | set | reset |
| ORA, ORI, XRA, XRI | by result | reset | reset |
| INR, DCR | by result | by result | unchanged |
| DAD | unchanged | unchanged | by result |
| RLC, RRC, RAL, RAR, STC, CMC | unchanged | unchanged | changed |
| CMA, all data transfers, jumps, INX, DCX | unchanged | unchanged | unchanged |

`XRA A` clears A and CY. `ORA A` sets the flags from A and clears CY. **DAA** corrects A after BCD addition using AC and CY.

- **RLC / RRC** rotate the 8 bits (the bit shifted out also goes to CY); **RAL / RAR** rotate through CY as a ninth bit.
- **CMP r:** computes A − r without storing: $Z=1$ if equal, CY $=1$ if A is smaller (unsigned).

| SIM, A register | D7 SOD | D6 SOE | D5 – | D4 R7.5 reset | D3 MSE (mask set enable) | D2 M7.5 | D1 M6.5 | D0 M5.5 |
|---|---|---|---|---|---|---|---|---|
| **RIM, A register** | SID | I7.5 pending | I6.5 | I5.5 | IE | M7.5 | M6.5 | M5.5 |

In a mask bit, 1 = masked. TRAP (RST 4.5) cannot be masked. Put `EI` before returning from a service routine.

## Numbers and chips that are asked <span class="tag">PSC / KSEB</span> <span class="tag">IES</span>

- 8085: 40 pins, +5 V, internal clock 3 MHz from a 6 MHz crystal; 256 input and 256 output ports with `IN`/`OUT`.
- Active-low signals: $\overline{RD}$, $\overline{WR}$, $\overline{INTA}$, $\overline{RESET\,IN}$; $IO/\overline M$ is low for memory.
- **Assembler** converts assembly to machine code; a **compiler** translates a whole high-level program at once; an **interpreter** does it statement by statement.

| IC | Function |
|---|---|
| 8155 | RAM with I/O ports and timer |
| 8237 / 8257 | DMA controller |
| 8251 | serial interface (USART) |
| 8253 / 8254 | programmable interval timer |
| 8255 | peripheral interface, three 8-bit ports |
| 8259 | interrupt controller |
| 8279 | keyboard and display interface |
| 7447 | BCD to seven-segment decoder |
| 7490, 7493 | decade, 4-bit binary counter |
| 74182 | look-ahead carry generator |

## Scaling and proportionality

| Change | Effect |
|---|---|
| one more address line | memory doubles |
| clock halved | every instruction takes twice as long |
| one address line left undecoded | 2 copies of the chip in the map |

## Past exam questions (worked)

<span class="tag">IES 2010</span> How does the CPU know how many bytes to fetch for an instruction, and when does ALE appear?

:::answer
**Reasoning with the instruction cycle.**

1. The first byte fetched (in the opcode-fetch machine cycle M1) is the **opcode**. The instruction decoder reads it and knows the length (1, 2 or 3 bytes): for example MVI A needs 2 bytes, LDA addr needs 3.
2. If more bytes are needed, extra memory-read machine cycles (M2, M3) fetch the operand or address bytes.
3. **ALE** (address latch enable) goes high during the first T-state T1 of **every** machine cycle. $AD_0$–$AD_7$ carries the lower address byte at that time; ALE's falling edge makes an external latch (74LS373) hold $A_0$–$A_7$, and then the same lines carry data.
:::

## More worked numericals

**A.** <span class="tag">PSC / KSEB</span> Practice. 8085 with 6 MHz crystal. Time of MVI A (7 T-states).

:::answer
**Reference equations** (8085 divides the crystal frequency by two):
$$f_{clk}=\frac{f_{crystal}}2,\qquad T=\frac1{f_{clk}},\qquad t_{inst}=(\text{T-states})\times T$$
1. $f_{clk}=\dfrac{6}{2}=3$ MHz.
2. $T=\dfrac1{3\times10^6}=0.333\ \mu$s.
3. MVI A takes 7 T-states: $7\times0.333=$ **2.33 µs**.
:::

**B.** <span class="tag">GATE</span> Practice. A = 9AH, add 7BH. Result and S, Z, AC, P, CY.

:::answer
**Reference method** (binary addition, then set the flags from the result):
$$9AH=1001\,1010,\qquad7BH=0111\,1011$$
1. Add: $10011010+01111011=1\,0001\,0101$ (decimal $154+123=277$).
2. Result in A (8 bits): $00010101=$ **15H**; carry out of bit 7 $\Rightarrow$ **CY = 1**.
3. Low nibbles: $A+B=10+11=21>15\Rightarrow$ **AC = 1**.
4. Sign = bit 7 of the result $=0\Rightarrow$ **S = 0**. Result $\ne0\Rightarrow$ **Z = 0**.
5. Parity: $00010101$ has three 1s (odd) $\Rightarrow$ **P = 0** (P=1 only for an even count).
:::

**C.** <span class="tag">GATE</span> Practice (NAT). A 4 KB chip starts at 2000H. Last address.

:::answer
**Reference equation:** a block of size $S$ starting at $A_s$ ends at $A_s+S-1$.

1. $4\ \text{KB}=4096=1000$H bytes.
2. Last address $=2000$H $+1000$H $-1=$ **2FFFH**. (The address lines $A_{11}$–$A_0$ vary inside the chip; $A_{15}$–$A_{12}=0010$ select it.)
:::

**D.** <span class="tag">IES</span> Practice. Number of 1K × 4 chips for 8 KB.

:::answer
**Reference equation:**
$$\text{chips}=\frac{\text{total words}}{\text{words/chip}}\times\frac{\text{total width}}{\text{chip width}}$$
1. 8 KB is $8\times1024$ words by 8 bits.
2. Depth: $\dfrac{8192}{1024}=8$. Width: $\dfrac84=2$.
3. Total $=8\times2=$ **16 chips**.
:::

**E.** <span class="tag">ISRO</span> Practice. Value of A after MVI A,05H; ADD A; SUI 03H.

:::answer
**Reference (the instructions):** MVI A,d loads $d$; ADD A doubles A; SUI d subtracts the immediate byte.

1. MVI A,05H: $A=05$H.
2. ADD A: $A=05+05=0A$H.
3. SUI 03H: $A=0A-03=$ **07H**.
:::

**F.** <span class="tag">PSC / KSEB</span> Practice. Vector addresses of TRAP, RST 7.5, 6.5, 5.5.

:::answer
**Reference rule** (RST $n$ vector $=8n$; the hardware interrupts have fixed vectors):
$$\text{RST }n\to8n\text{ H},\quad\text{RST 7.5}\to8\times7.5=60=3CH$$
RST 6.5: $8\times6.5=52=34$H; RST 5.5: $8\times5.5=44=2C$H; TRAP: $8\times4.5=36=24$H.

| Interrupt | Vector |
|---|---|
| TRAP | **0024H** |
| RST 7.5 | **003CH** |
| RST 6.5 | **0034H** |
| RST 5.5 | **002CH** |
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. A delay loop of DCR (4 T) and JNZ (10 T taken, 7 T not) runs with count 10. Total T-states?

:::answer
**Reference equation** (count the T-states of a loop of $N$ passes: DCR $N$ times; JNZ taken $N-1$ times, not taken once):
$$T=N\,T_{DCR}+(N-1)T_{JNZ,taken}+T_{JNZ,not}$$
1. $N=10$: DCR $=10\times4=40$.
2. JNZ taken $9$ times: $9\times10=90$.
3. The last JNZ not taken: $7$.
4. Total $=40+90+7=$ **137 T-states**.
:::

## Interview questions

:::answer
- **Why is the lower address bus multiplexed?** The 8085 has 40 pins. Sharing $AD_0$–$AD_7$ between the low address byte and the data saves 8 pins; the ALE signal and a latch separate the two in time.
- **Microprocessor or microcontroller?** A microprocessor is only a CPU (it needs external memory, I/O and clock). A microcontroller (8051, PIC) puts the CPU, RAM, ROM, timers, serial and I/O ports on one chip: a cheaper and smaller embedded system.
- **What is a flag?** A flip-flop that records a property of the last arithmetic or logic result: Sign, Zero, Auxiliary Carry, Parity, Carry in the 8085. The conditional jumps (JZ, JNC, etc.) test them.
:::

**Why is the lower address bus multiplexed with data?**

:::answer
**Reasoning with the timing.**

1. $A_0$–$A_7$ and $D_0$–$D_7$ are never needed at the same instant: the address is needed at the start of a cycle, the data later.
2. In T1 the pins carry $A_0$–$A_7$ and ALE goes high; the falling edge of ALE latches them in an external latch (74LS373), which keeps feeding the memory.
3. The pins then become the data bus for the rest of the cycle. The price is the extra latch and ALE, in exchange for 8 fewer pins.
:::

**Why is TRAP non-maskable?**

:::answer
**Reasoning.** Maskable interrupts can be disabled (DI) by the program, for example inside a critical section.

1. TRAP has the highest priority and ignores the interrupt-enable flip-flop and the masks.
2. It is for events that cannot wait or be postponed: **power failure** (a few milliseconds are left to save the registers to memory) or a memory error.
3. It is both edge- and level-sensitive (it must stay high until acknowledged), so noise can not trigger it falsely.
:::

**Why does the stack grow downward?**

:::answer
**Reasoning with the memory map.** The program counter and data tables start at low addresses and grow upward. The stack pointer is loaded with a high address (e.g. FFFFH) and PUSH decrements it before writing.

1. The two regions then grow towards each other from opposite ends, and collide only if the memory is almost completely full.
2. If both grew upward, the user would have to guess a safe fixed gap.
3. The same convention lets an interrupt save the return address (PC) at the top of the stack without disturbing the program area. (On the 8085, PUSH: $SP\to SP-1$, write the high byte; $SP\to SP-1$, write the low byte.)
:::

**Why does PUSH take more T-states than POP?**

:::answer
**Reasoning with the machine cycles.**

1. POP: opcode fetch (4 T) + two memory-reads (3 T each) $=10$ T-states.
2. PUSH: opcode fetch of **6 T-states** (the extra 2 T decrement the SP while decoding) + two memory writes (3 T each) $=12$ T-states.
3. The SP must be decremented before the first byte is written, as it points to the last occupied location, while POP reads and then increments. Hence the extended fetch in PUSH.
:::
