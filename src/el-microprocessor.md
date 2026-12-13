# Microprocessors (8085 / 8086)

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

## Past exam questions (worked)

<span class="tag">IES 2010</span> How does the CPU know how many bytes to fetch for an instruction, and when does ALE appear?

:::answer
From the opcode decoded after the first fetch. ALE appears in T1 of each machine cycle and latches $A_0$–$A_7$.
:::

## Interview questions

:::answer
- Why is the lower address bus multiplexed? To save pins.
- Difference between microprocessor and microcontroller? A microcontroller has memory and I/O on the chip.
- What is a flag? A status bit: S, Z, AC, P, CY in the 8085.
:::
