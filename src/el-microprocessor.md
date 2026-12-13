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
From the opcode decoded after the first fetch. ALE appears in T1 of each machine cycle and latches $A_0$–$A_7$.
:::

## More worked numericals

**A.** <span class="tag">PSC / KSEB</span> Practice. 8085 with 6 MHz crystal. Time of MVI A (7 T-states).

:::answer
Clock 3 MHz; $7\times333=2.33$ µs.
:::

**B.** <span class="tag">GATE</span> Practice. A = 9AH, add 7BH. Result and S, Z, AC, P, CY.

:::answer
15H with S 0, Z 0, AC 1, P 0 (three ones), CY 1.
:::

**C.** <span class="tag">GATE</span> Practice (NAT). A 4 KB chip starts at 2000H. Last address.

:::answer
2FFFH.
:::

**D.** <span class="tag">IES</span> Practice. Number of 1K × 4 chips for 8 KB.

:::answer
16.
:::

**E.** <span class="tag">ISRO</span> Practice. Value of A after MVI A,05H; ADD A; SUI 03H.

:::answer
07H.
:::

**F.** <span class="tag">PSC / KSEB</span> Practice. Vector addresses of TRAP, RST 7.5, 6.5, 5.5.

:::answer
0024H, 003CH, 0034H, 002CH.
:::

## Further numericals

**P.** <span class="tag">GATE</span> Practice. A delay loop of DCR (4 T) and JNZ (10 T taken, 7 T not) runs with count 10. Total T-states?

:::answer
$10\times4+9\times10+7=137$.
:::

## Interview questions

:::answer
- Why is the lower address bus multiplexed? To save pins.
- Difference between microprocessor and microcontroller? A microcontroller has memory and I/O on the chip.
- What is a flag? A status bit: S, Z, AC, P, CY in the 8085.
:::

**Why is the lower address bus multiplexed with data?**

:::answer
It saves pins; ALE latches the address before data appears.
:::

**Why is TRAP non-maskable?**

:::answer
It is reserved for events that must not be ignored, such as power failure.
:::

**Why does the stack grow downward?**

:::answer
It lets program and data grow up from low memory while the stack uses the top.
:::

**Why does PUSH take more T-states than POP?**

:::answer
Its opcode fetch is extended to 6 T-states to decrement SP first.
:::
