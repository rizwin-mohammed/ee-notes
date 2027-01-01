# Digital electronics

One chapter, in the order a course follows: number systems and codes, Boolean algebra and gates, Karnaugh maps, combinational circuits, error-correcting codes, sequential circuits and counters, converters, logic families and memory, then key points and worked questions. The 8085 itself is in the microprocessor chapter.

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

## 1. Numbers and codes

$r$'s complement $=r^n-N$. In $n$-bit two's complement the range is $-2^{n-1}$ to $2^{n-1}-1$. Overflow: carry into the sign bit differs from carry out. **Gray code:** $G_i=B_{i+1}\oplus B_i$. BCD addition: add 0110 when a digit exceeds 9. Excess-3 is self-complementing.

### Number systems: the fundamentals

{{fig:dg_place|Place value in binary: every digit is worth the digit times base to the power of its position.}}

- A number system with **base** (radix) $r$ uses digits $0$ to $r-1$: binary $r=2$ (0,1), octal $r=8$ (0 to 7), decimal $r=10$, hex $r=16$ (0 to 9, A=10, B=11, C=12, D=13, E=14, F=15).
- **Place value:** the digit in position $k$ (counting from 0 on the left of the point, and $-1,-2,\ldots$ to the right) is worth $d_k\,r^k$.
- So $N=\sum d_kr^k$. This one line is the whole of base conversion; everything below is a quick way to apply it.
- Binary, octal and hex fit together because $8=2^3$ and $16=2^4$: one octal digit is exactly 3 bits and one hex digit is exactly 4 bits.

| Decimal | Binary | Octal | Hex |
|---|---|---|---|
| 0 | 0000 | 0 | 0 |
| 5 | 0101 | 5 | 5 |
| 8 | 1000 | 10 | 8 |
| 10 | 1010 | 12 | A |
| 15 | 1111 | 17 | F |
| 16 | 10000 | 20 | 10 |

:::derive Why repeated division gives the digits (decimal to base r)
1. Write $N=d_nr^n+\cdots+d_1r+d_0$
2. Divide by $r$: every term except $d_0$ has a factor $r$, so the remainder is $d_0$, the last digit
3. The quotient is $d_nr^{n-1}+\cdots+d_1$; divide again and the remainder is $d_1$
4. Repeat until the quotient is 0
5. The remainders come out last digit first, so read them from bottom to top
6. For a fraction, multiply by $r$ instead: the integer part that appears is the next digit, and only the fractional part is carried on ($0.d_{-1}d_{-2}\ldots\times r=d_{-1}.d_{-2}\ldots$)
:::

:::answer Binary to decimal: $1011.101_2$
- **Reference:** $N=\sum d_kr^k$, $r=2$
1. Integer part: $1\cdot2^3+0\cdot2^2+1\cdot2^1+1\cdot2^0=8+0+2+1=11$
2. Fraction: $1\cdot2^{-1}+0\cdot2^{-2}+1\cdot2^{-3}=0.5+0+0.125=0.625$
3. Total $=11.625_{10}$
- **Check:** $11=1011_2$ and $0.625=5/8=0.101_2$ ✓
:::

:::answer Decimal to binary: $45.6875$
- **Reference:** integer: divide by 2, read remainders upward; fraction: multiply by 2, read integer parts downward
1. $45\div2=22$ r **1**
2. $22\div2=11$ r **0**
3. $11\div2=5$ r **1**
4. $5\div2=2$ r **1**
5. $2\div2=1$ r **0**
6. $1\div2=0$ r **1**
7. Read upward: $45=101101_2$
8. $0.6875\times2=1.375$, digit **1**, keep $0.375$
9. $0.375\times2=0.75$, digit **0**
10. $0.75\times2=1.5$, digit **1**, keep $0.5$
11. $0.5\times2=1.0$, digit **1**, done
12. $45.6875=101101.1011_2$
- **Check:** $32+8+4+1=45$ and $0.5+0.125+0.0625=0.6875$ ✓. A fraction like $0.1$ never ends in binary: it repeats
:::

:::answer Binary to octal and hex by grouping: $1101101.1011_2$
- **Reference:** group 3 bits (octal) or 4 bits (hex), starting at the point and going outward; pad with zeros at the outer ends
1. Octal: $001\ 101\ 101\ .\ 101\ 100$ (pad the integer part on the left, the fraction on the right)
2. Read each group: $1,5,5\ .\ 5,4$, so $155.54_8$
3. Hex: $0110\ 1101\ .\ 1011$
4. Read each group: $6,D\ .\ B$, so $6D.B_{16}$
- **Check:** decimal value $109.6875$; $1\cdot64+5\cdot8+5+5/8+4/64=109.6875$ ✓; $6\cdot16+13+11/16=109.6875$ ✓
:::

:::answer Hex and octal to decimal, and between them
- **Reference:** $N=\sum d_kr^k$; to go octal to hex, pass through binary
1. $2AF_{16}=2\cdot256+10\cdot16+15=512+160+15=687$
2. Back: $687\div16=42$ r $15$ (F); $42\div16=2$ r $10$ (A); $2$ r $2$; read upward: $2AF$
3. $745_8=7\cdot64+4\cdot8+5=448+32+5=485$
4. $745_8=111\ 100\ 101_2=1\ 1110\ 0101_2=1E5_{16}$
- **Check:** $1E5_{16}=256+14\cdot16+5=485$ ✓
:::

:::answer Find the unknown base (GATE style)
- **Reference:** write each number by place value in base $r$ and equate
1. $(121)_r=(36)_{10}$: $r^2+2r+1=36$
2. $(r+1)^2=36$, so $r+1=6$ and $r=5$
3. Second case: $(41)_r=29_{10}$: $4r+1=29$, $r=7$
- **Check:** in base 5 the digits 0 to 4 allow the digit 2 ✓; in base 7 the digits 4 and 1 are allowed ✓
:::

:::answer Two's complement subtraction and overflow (8-bit and 4-bit)
- **Reference:** $A-B=A+(\text{two's complement of }B)$; discard the carry out; overflow if the carry into the sign bit differs from the carry out
1. $+13=00001101$; invert: $11110010$; add 1: $11110011$, which is $-13$
2. $25-13$: $00011001+11110011=1\ 00001100$; drop the carry out
3. Result $00001100=12$ ✓
4. Overflow, 4 bits: $0101+0011=1000$ ($5+3=8$, but the range is $-8$ to $+7$)
5. Carry into the sign bit $=1$, carry out $=0$, they differ, so **overflow**: two positives gave a negative
- **Check:** adding two numbers of opposite sign can never overflow
:::

:::answer BCD, Gray and excess-3
- **Reference:** BCD writes each decimal digit in 4 bits; if a 4-bit sum is above 9, add 0110 to skip the six unused codes
1. $47_{10}$ in BCD: $0100\ 0111$
2. BCD add $38+45$: low digit $1000+0101=1101$ (13, above 9), so add $0110$: $10011$, digit $0011$, carry 1
3. High digit: $0011+0100+1=1000$
4. Result $1000\ 0011=83$ ✓
5. Binary to Gray, $1011$: $G_3=1$, $G_2=1\oplus0=1$, $G_1=0\oplus1=1$, $G_0=1\oplus1=0$, so $1110$
6. Gray to binary, $1110$: $B_3=1$, $B_2=1\oplus1=0$, $B_1=0\oplus1=1$, $B_0=1\oplus0=1$, so $1011$ ✓
7. Excess-3 of $6$: $6+3=9=1001$; of $3$: $0110$, which is the bit-inverse of $1001$, so it is self-complementing ($9-6=3$)
- **Check:** only one bit changes between consecutive Gray codes, which is why it is used in encoders
:::

### Representing signed numbers

Positive numbers look the same in all three forms: a leading 0 and the magnitude.

| Form | Negative number | Range with $n$ bits | Zeros |
|---|---|---|---|
| Sign–magnitude | leading 1 + magnitude | $\pm(2^{n-1}-1)$ | two |
| 1's complement | invert every bit of the positive form | $\pm(2^{n-1}-1)$ | two |
| 2's complement | 1's complement + 1 | $-2^{n-1}$ to $2^{n-1}-1$ | one |

Make sure the positive form starts with 0 before complementing; add a 0 if needed.

### Codes

- **Weighted:** 8421, 2421, and negative-weight codes such as 631−1.
- **Non-weighted:** excess-3 (add 3), Gray.
- **Self-complementing** (inverting the bits gives the 9's complement): 2421, excess-3, 631−1.
- **Gray** (reflected, unit-distance, cyclic): $G_3=B_3$, $G_i=B_{i+1}\oplus B_i$. Back: $B_3=G_3$, $B_i=B_{i+1}\oplus G_i$.

## 2. Boolean algebra and gates

$$A+AB=A,\quad A+\bar AB=A+B,\quad AB+\bar AC+BC=AB+\bar AC$$
$$\overline{A+B}=\bar A\bar B,\qquad\overline{AB}=\bar A+\bar B$$

NAND and NOR are universal; a 2:1 MUX with constants 0 and 1 can also make any function. SOP gives two-level NAND-NAND, POS gives two-level NOR-NOR.

### Theorems and XOR

- Distribution: $A+BC=(A+B)(A+C)$
- Consensus: $AB+\bar AC+BC=AB+\bar AC$ and its dual $(A+B)(\bar A+C)(B+C)=(A+B)(\bar A+C)$
- XOR is the odd-ones detector: $A\oplus0=A$, $A\oplus1=\bar A$, $A\oplus A=0$, $A\oplus\bar A=1$, $A\oplus B\oplus AB=A+B$
- XNOR: $A\odot B=A\oplus\bar B=\bar A\oplus B$; also $\bar A\oplus\bar B=A\oplus B$
- For an **odd** number of variables, chained XNOR equals chained XOR.

### Minimum gate counts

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

With 2:1 multiplexers (inputs 0, 1 free): AND needs one; XOR needs two. XOR as inverter: $x\oplus1=\bar x$; as buffer: $x\oplus0=x$.

### Gate behaviour that is asked <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

| Point | Fact |
|---|---|
| XOR as a controlled inverter | $A\oplus0=A$, $A\oplus1=\bar A$ |
| XOR with itself | $A\oplus A\oplus\dots$ ($n$ times) $=A$ if $n$ is odd, $0$ if even |
| if $A\oplus B=C$ | then $A\oplus C=B$, $B\oplus C=A$, $A\oplus B\oplus C=0$ |
| AND–OR two level | same as NAND–NAND; OR–AND same as NOR–NOR |
| unused inputs | AND, NAND: tie to 1 or to a used input. OR, NOR: tie to 0 or to a used input |
| open (floating) input | TTL reads 1; ECL reads 0; CMOS must never be left open |
| ring oscillator of $N$ (odd) inverters | $T=2Nt_{pd}$ |

{{fig:dg_gates|The six standard gates with symbol, expression and truth table column.}}

:::derive Why NAND alone is enough (universal gate)
1. NOT: tie both inputs together, $\overline{A\cdot A}=\bar A$
2. AND: NAND followed by a NOT, $\overline{\overline{AB}}=AB$
3. OR: invert each input first, then NAND them, $\overline{\bar A\cdot\bar B}=A+B$ (De Morgan)
4. So NOT, AND and OR all exist, and any function is a sum of products
5. Four NANDs also build XOR: $x=\overline{AB}$, $y=\overline{Ax}$, $z=\overline{Bx}$, $A\oplus B=\overline{yz}$
:::

### Why the identities work (no need to memorise)

:::derive Four identities from one idea: test A = 0 and A = 1
1. $A+AB=A$: factor, $A(1+B)=A\cdot1=A$. If $A=1$ the sum is already 1; $AB$ adds nothing
2. $A+\bar AB=A+B$: if $A=1$ both sides are 1; if $A=0$ then $\bar A=1$ and the left side is $B$, the same as the right
3. $AB+\bar AC+BC=AB+\bar AC$ (consensus): if $A=1$ the left is $B+BC=B$ and the right is $B$; if $A=0$ the left is $C+BC=C$ and the right is $C$. So $BC$ is never needed
4. De Morgan, $\overline{A+B}=\bar A\bar B$: "A or B is false" means both are false. $\overline{AB}=\bar A+\bar B$: "A and B is false" means at least one is false
5. Rule of thumb: break the bar and swap AND with OR
:::

### Minterms, maxterms, SOP and POS

- **Minterm** $m_i$: an AND of all variables, each in true form if its bit is 1 and complemented if 0. It is 1 for exactly one input row. Row $101$ of $(A,B,C)$ gives $m_5=A\bar BC$.
- **Maxterm** $M_i$: an OR of all variables, each in true form if its bit is 0 and complemented if 1. It is 0 for exactly one row. Row $101$ gives $M_5=\bar A+B+\bar C$.
- Link: $M_i=\overline{m_i}$.
- **SOP** (sum of products): OR together the minterms where $f=1$: $f=\Sigma m(\ldots)$.
- **POS** (product of sums): AND together the maxterms where $f=0$: $f=\Pi M(\ldots)$.
- The two lists are complements of each other: the indices not in $\Sigma m$ are exactly those in $\Pi M$.
- **Don't care** $d$: an input row that never occurs, or whose output nobody checks. Treat it as 1 if that makes a bigger group, otherwise as 0.

:::answer Write $f(A,B,C)=\Sigma m(1,3,5,6)$ in both canonical forms and simplify
- **Reference:** minterm bits: 1 means true variable, 0 means complemented; maxterm bits: 0 means true variable, 1 means complemented
1. Ones at rows 1, 3, 5, 6, so zeros at rows 0, 2, 4, 7: $f=\Pi M(0,2,4,7)$
2. Canonical SOP: $f=\bar A\bar BC+\bar ABC+A\bar BC+AB\bar C$
3. Canonical POS: $f=(A+B+C)(A+\bar B+C)(\bar A+B+C)(\bar A+\bar B+\bar C)$
4. Map (rows $A$, columns $BC=00,01,11,10$):

| | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| $A=0$ | 0 | 1 | 1 | 0 |
| $A=1$ | 0 | 1 | 0 | 1 |

5. Groups of ones: $m_1,m_3$ gives $\bar AC$; $m_1,m_5$ gives $\bar BC$; $m_6$ alone gives $AB\bar C$
6. Minimum SOP: $f=\bar AC+\bar BC+AB\bar C$
7. Groups of zeros: cells 0 and 2 ($A=0,C=0$) give the factor $A+C$; cells 0 and 4 ($B=0,C=0$) give $B+C$; cell 7 alone gives $\bar A+\bar B+\bar C$
8. Minimum POS: $f=(A+C)(B+C)(\bar A+\bar B+\bar C)$
- **Check:** row 6 ($A=1,B=1,C=0$): SOP gives $AB\bar C=1$; POS gives $(1)(1)(0+0+1)=1$ ✓. Row 7: SOP $=0$, POS has $(0+0+0)=0$ ✓
:::

:::derive NAND and NOR realisation of XOR and XNOR
1. NAND, XOR: $x=\overline{AB}$, $y=\overline{Ax}$, $z=\overline{Bx}$, $Y=\overline{yz}$, which is 4 gates
2. Check: $y=\bar A+B$ and $z=A+\bar B$, so $Y=A\bar B+\bar AB$
3. NAND, XNOR: the same circuit plus one NAND as an inverter, 5 gates
4. NOR, XNOR: $x=\overline{A+B}$, $y=\overline{A+x}=\bar AB$, $z=\overline{B+x}=A\bar B$, $Y=\overline{y+z}$, which is 4 gates
5. NOR, XOR: the XNOR circuit plus one NOR as an inverter, 5 gates
6. So: XOR costs 4 NAND or 5 NOR; XNOR costs 5 NAND or 4 NOR
:::

## 3. Karnaugh maps up to five variables

{{fig:kmap|Four-variable map of Σm(0,2,5,7,8,10,13,15).}}

Group $1,2,4,8,\dots$ adjacent cells; edges wrap. A **prime implicant** cannot be enlarged; an **essential** one covers a 1 that no other covers. Use don't cares only when they enlarge a group.

**Five variables:** two 4-variable maps, $A=0$ and $A=1$, side by side. Cells in the same position are adjacent, so a group present in both maps drops $A$.

XOR of $n$ variables has $2^{n-1}$ minterms and cannot be reduced on a K-map. Functions of $n$ variables: $2^{2^n}$; self-dual functions: $2^{2^{n-1}}$.

### Karnaugh map examples with don't cares

:::answer Example 1: $f=\Sigma m(1,3,7,11,15)+d(0,2,5)$, minimum SOP and POS
- **Reference:** a group of $2^k$ cells removes $k$ variables; $d$ cells may join a group but need not be covered
- **Map** (rows $AB$, columns $CD=00,01,11,10$):

| | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| $AB=00$ | d | 1 | 1 | d |
| $AB=01$ | 0 | d | 1 | 0 |
| $AB=11$ | 0 | 0 | 1 | 0 |
| $AB=10$ | 0 | 0 | 1 | 0 |

1. Column $CD=11$ is a quad (cells 3, 7, 15, 11): $C=D=1$ stays, term $CD$
2. Top row with the two d cells is a quad (0, 1, 3, 2): $A=B=0$ stays, term $\bar A\bar B$
3. Cell 5 (d) is not needed, so leave it as 0
4. $f=CD+\bar A\bar B$
5. POS: the zeros are cells 4, 6, 8, 9, 10, 12, 13, 14. Six of them have $D=0$, so the factor $D$ kills them. The remaining zeros, 9 and 13, have $A=1,C=0$, so the factor $\bar A+C$ kills them
6. $f=D(\bar A+C)$
- **Check:** cell 7 (0111): SOP $CD=1$ ✓; cell 9 (1001): $CD=0$ and $\bar A\bar B=0$ so $0$ ✓; POS at cell 9: $D=1$, $\bar A+C=0+0=0$ so $0$ ✓
:::

:::answer Example 2: BCD digit $\ge5$ detector, $f=\Sigma m(5,6,7,8,9)+d(10,11,12,13,14,15)$
- **Reference:** BCD inputs 10 to 15 never occur, so all six are don't cares
- **Map:**

| | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| $AB=00$ | 0 | 0 | 0 | 0 |
| $AB=01$ | 0 | 1 | 1 | 1 |
| $AB=11$ | d | d | d | d |
| $AB=10$ | 1 | 1 | d | d |

1. Octet: the whole $AB=11$ row plus the $AB=10$ row (cells 8 to 15). Only $A=1$ stays: term $A$
2. Quad cells 5, 7, 13, 15 ($B=1,D=1$): term $BD$
3. Quad cells 6, 7, 14, 15 ($B=1,C=1$): term $BC$
4. $f=A+BD+BC$
- **Check:** digit 6 (0110): $BC=1$ ✓; digit 4 (0100): $A=0$, $BD=0$, $BC=0$ so $0$ ✓. Without the don't cares the answer would need many more terms
:::

:::answer Example 3: $f=\Sigma m(0,2,6,8,9,10,11,14)+d(4,12)$
- **Map:**

| | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| $AB=00$ | 1 | 0 | 0 | 1 |
| $AB=01$ | d | 0 | 0 | 1 |
| $AB=11$ | d | 0 | 0 | 1 |
| $AB=10$ | 1 | 1 | 1 | 1 |

1. Column $CD=00$ and column $CD=10$ together: all eight cells with $D=0$ (with d cells 4 and 12) give an octet: term $\bar D$
2. Bottom row (cells 8, 9, 11, 10) is a quad: $A=1,B=0$ stays: term $A\bar B$
3. SOP: $f=\bar D+A\bar B$
4. POS: the zeros are cells 1, 3, 5, 7, 13, 15, which all have $D=1$. Groups: $B=1$ part (cells 5, 7, 13, 15) needs $\bar B+\bar D$; the $B=0$ part (1, 3 with $A=0$) needs $A+\bar D$
5. $f=(A+\bar D)(\bar B+\bar D)$
- **Check:** expand: $\bar D+A\bar B$ ✓ (same function, since $(A+\bar D)(\bar B+\bar D)=A\bar B+\bar D$)
:::

### Worked: map minimisation and gate cost <span class="tag">GATE</span>

:::answer Minimise $f=\Sigma m(0,2,5,7,8,10,13,15)$
- **Reference:** a group of $2^k$ adjacent ones removes $k$ variables (adjacent cells differ in one bit, so that variable appears in both forms and cancels)
1. Cells 0, 2, 8, 10 form a $2\times2$ block at the corners: only $B$ and $D$ stay as $0$, so the term is $\bar B\bar D$
2. Cells 5, 7, 13, 15 form a $2\times2$ block: $B=1$, $D=1$ stay, so the term is $BD$
3. All eight ones are covered and both groups are essential
4. $f=\bar B\bar D+BD=\overline{B\oplus D}$
- **Check:** $m=5$ is $ABCD=0101$: $B=1,D=1$ gives $BD=1$ ✓; $m=1$ is $0001$: $B=0,D=1$ gives $0$ ✓
:::

## 4. Combinational circuits

| Block | Relation |
|---|---|
| Half adder | $S=A\oplus B$, $C=AB$ |
| Full adder | $S=A\oplus B\oplus C_i$, $C_o=AB+C_i(A\oplus B)$ |
| Subtractor borrow | $\bar AB+\overline{(A\oplus B)}B_i$ |
| $2^n{:}1$ MUX | any function of $n+1$ variables |
| Decoder $n{:}2^n$ + OR | any function of $n$ variables |

**Ripple carry** delay grows with bits. **Carry look-ahead:** $G=AB$, $P=A\oplus B$, $C_{i+1}=G_i+P_iC_i$.

Full adder carry $=AB+BC+CA$. Full subtractor ($A-B-C$): difference $A\oplus B\oplus C$, borrow $\bar AB+C\,(A\odot B)$.

### Priority encoder (4 to 2)

It reports the position of the highest active input; V says whether any is active.

| D0 | D1 | D2 | D3 | X1 | X0 | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | × | × | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| × | 1 | 0 | 0 | 0 | 1 | 1 |
| × | × | 1 | 0 | 1 | 0 | 1 |
| × | × | × | 1 | 1 | 1 | 1 |

### Comparators, demultiplexers and hazards

For 1 bit: $A>B=A\bar B$, $A<B=\bar AB$, $A=B=A\odot B$. For $n$ bits, equality is the AND of the bitwise XNORs; greater is decided at the highest unequal bit. 7485 is a cascadable 4-bit comparator.

A **demultiplexer** routes one input to one of $2^n$ outputs; a decoder with its enable used as data is a demultiplexer.

A **static-1 hazard** is a momentary 0 when one input changes and two different groups hand over. Cure: add the consensus term that overlaps them: $AB+\bar AC$ needs $BC$.

### Worked: how a comparator is built

:::derive 2-bit magnitude comparator, and cascading
1. Let $x_i=\overline{A_i\oplus B_i}$ (1 when bit $i$ of both numbers is the same)
2. Equal: every bit matches, $(A=B)=x_1x_0$
3. Greater: the first differing bit from the top decides. Either the top bit decides, $A_1\bar B_1$, or the top bits tie and the next bit decides, $x_1A_0\bar B_0$
4. $(A>B)=A_1\bar B_1+x_1A_0\bar B_0$, and $(A<B)=\bar A_1B_1+x_1\bar A_0B_0$
5. Cascading (7485): a chip adds the lower stage's three results, used only when its own four bit pairs are all equal: $(A>B)_{out}=(A>B)_{own}+(A=B)_{own}\cdot(A>B)_{in}$
6. The lowest chip gets $(A=B)_{in}=1$ and the other two inputs 0
:::

:::answer Compare $A=10_2$ with $B=01_2$
- **Reference:** $(A>B)=A_1\bar B_1+x_1A_0\bar B_0$, $x_i=\overline{A_i\oplus B_i}$
1. $A_1=1,A_0=0,B_1=0,B_0=1$
2. $x_1=\overline{1\oplus0}=0$, so the top bits differ
3. $A_1\bar B_1=1\cdot1=1$
4. $(A>B)=1+0=1$
- **Check:** $2>1$ ✓, and $(A=B)=x_1x_0=0$ ✓
:::

### Multiplexers and decoders

- $2^n:1$ MUX has $n$ select lines. Using only 2:1 MUXes needs $2^n-1$.
- 64:1 from 4:1 needs $16+4+1=21$.
- Any $n$-variable function fits one $2^{n-1}:1$ MUX (an inverted input may be needed).
- 4:16 decoder from 3:8: two, plus one inverter on the enables.
- 5:32 from 3:8: four, plus one 2:4 decoder.

**Higher-order decoders from 2:4** (all with enables): 4:16 needs 5; 6:64 needs 21; 8:256 from 4:16 needs 17.

### Adders, carry look-ahead and multiplexers

{{fig:dg_adders|Half adder (XOR and AND) and a full adder built from two half adders and an OR gate.}}

:::derive Full adder from the truth table
1. Three inputs $A,B,C_{in}$ give eight rows; the sum is 1 when an odd number of inputs are 1
2. An odd-parity function is XOR: $S=A\oplus B\oplus C_{in}$
3. The carry is 1 when at least two inputs are 1: $C_{out}=AB+BC_{in}+AC_{in}$
4. Regroup: $C_{out}=AB+C_{in}(A+B)=AB+C_{in}(A\oplus B)$ (the term $AB$ already covers the case $A=B=1$)
5. Read it as hardware: the first half adder gives $A\oplus B$ and $AB$; the second adds $C_{in}$ to $A\oplus B$; the OR joins the two carries
:::

:::answer Add $1011_2+0110_2$ bit by bit
- **Reference:** $S_i=A_i\oplus B_i\oplus C_i$, $C_{i+1}=A_iB_i+C_i(A_i\oplus B_i)$
1. Bit 0: $1+0+0$ gives $S=1$, carry $0$
2. Bit 1: $1+1+0$ gives $S=0$, carry $1$
3. Bit 2: $0+1+1$ gives $S=0$, carry $1$
4. Bit 3: $1+0+1$ gives $S=0$, carry $1$
5. The last carry becomes bit 4: result $10001_2$
- **Check:** $11+6=17=10001_2$ ✓
:::

{{fig:dg_cla|Ripple-carry adder against carry look-ahead equations.}}

:::derive Carry look-ahead equations
1. Define generate $G_i=A_iB_i$ (this stage makes a carry on its own) and propagate $P_i=A_i\oplus B_i$ (this stage passes an incoming carry on)
2. Then $C_{i+1}=G_i+P_iC_i$
3. $C_1=G_0+P_0C_0$
4. $C_2=G_1+P_1C_1=G_1+P_1G_0+P_1P_0C_0$
5. $C_3=G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_0$
6. Every carry now depends only on $G$, $P$ and $C_0$, so all are formed in parallel: two gate levels, not a chain
:::

:::answer Delay of a 4-bit adder: ripple against look-ahead
- **Reference:** a full-adder carry costs 2 gate delays ($t_g$); an XOR costs 1 $t_g$
1. Ripple: the carry crosses four stages, $4\times2t_g=8t_g$ to $C_4$, and the last sum needs a further $t_g$ (about $9t_g$ in all, quote $8t_g$ for the carry)
2. Look-ahead: $G_i,P_i$ in $1t_g$, carries in $2t_g$, sum XOR in $1t_g$, total $4t_g$
3. Speed-up is about $8/4=2$ for four bits, and grows with width
- **Check:** look-ahead cost is more gates (the $C_3$ term has a 4-input AND), so it trades area for speed
:::

{{fig:dg_mux|A 4:1 multiplexer, and an 8:1 built from two 4:1 plus one 2:1.}}

:::answer Implement $f(A,B,C)=\Sigma m(1,2,6,7)$ on a 4:1 mux with $A,B$ as selects
- **Reference:** a 4:1 mux gives $Y=\sum_k I_k\cdot m_k(S_1,S_0)$, so each data input is $f$ restricted to that select value
1. $AB=00$: only $m_1$ ($C=1$) is in the list, so $I_0=C$
2. $AB=01$: only $m_2$ ($C=0$), so $I_1=\bar C$
3. $AB=10$: $m_4,m_5$ absent, so $I_2=0$
4. $AB=11$: $m_6,m_7$ both present, so $I_3=1$
- **Check:** $A=0,B=1,C=0$ is minterm 2: $Y=I_1=\bar C=1$ ✓
:::

## 5. Parity and Hamming code <span class="tag">GATE</span> <span class="tag">IES</span> <span class="tag">ISRO</span>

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

### Worked: parity and Hamming positions

:::answer Where does a single error show up?
- **Reference:** in the (7,4) Hamming code the check bits sit at positions $1,2,4$, and the syndrome $(c_4c_2c_1)$ read as binary is the position of the wrong bit
1. Received word, positions 1 to 7: 0110111 (the code word 0110011 with position 5 flipped)
2. $c_1$ over positions 1,3,5,7: $0\oplus1\oplus1\oplus1=1$
3. $c_2$ over positions 2,3,6,7: $1\oplus1\oplus1\oplus1=0$
4. $c_4$ over positions 4,5,6,7: $0\oplus1\oplus1\oplus1=1$
5. Syndrome $c_4c_2c_1=101_2=5$, so position 5 is wrong; flip it to recover 0110011
- **Check:** the syndrome equals the flipped position, 5 ✓
:::

## 6. Sequential circuits and counters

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

### Designing your own flip-flop

Write $Q^+$ for every input and present state, then use the excitation table of the given flip-flop. For T: $T=Q\oplus Q^+$.

### Flip-flop conversion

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

### Timing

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

### Counters and registers

Counters: $n$ flip-flops give up to $2^n$ states. Ripple counter delay $=n\,t_{pd}$. Ring counter: mod $n$. Johnson: mod $2n$. **Moore** output depends on state; **Mealy** on state and input.

| Register | Clock pulses to load and read $N$ bits |
|---|---|
| SISO | $N$ in, $N-1$ more out: $2N-1$ |
| SIPO | $N$ |
| PISO | 1 to load (none if asynchronous), $N-1$ to shift out |
| PIPO | 1 to load |

**D** (delay) flip-flop passes the input on at the clock edge. **T** holds or toggles; with $T=1$ it divides frequency by 2, and $n$ stages by $2^n$. **Ring counter:** $N$ states. **Johnson:** $2N$ states.

- Flip-flops for MOD-$N$: $\lceil\log_2N\rceil$. Unused states $2^n-N$.
- Ring counter: $n$ flip-flops give MOD-$n$. Johnson: MOD-$2n$, unused $2^n-2n$, output frequency $f/2n$.
- Ripple: $f_{max}=1/(n\,t_{pd})$. Synchronous: $f_{max}=1/(t_{pd}+t_{gates}+t_{setup})$.
- Cascaded counters multiply moduli: MOD-5 then MOD-2 is MOD-10.

**Ripple counter direction** (toggle flip-flops, each clocked from the previous one):

| Clock edge | taken from $Q$ | taken from $\bar Q$ |
|---|---|---|
| negative | up | down |
| positive | down | up |

$t_{clk}\ge n\,t_{pd,FF}$ for ripple; synchronous: $t_{clk}\ge t_{pd,FF}+t_{logic}+t_{setup}$.

- Ripple counter: $f_{clk,max}=1/(n\,t_{pd})$. Synchronous: one flip-flop delay plus gating.
- Ring counter divides by $n$, Johnson by $2n$.
- Mod-12 from a 4-bit counter: detect 1100 and clear (asynchronous), or detect 1011 and load 0000 (synchronous).
- Memory expansion: chips $=\dfrac{\text{words needed}}{\text{words per chip}}\times\dfrac{\text{width needed}}{\text{width per chip}}$.

{{fig:dg_latch|SR latch, gated D latch and the four characteristic equations.}}

:::derive Characteristic equations from the excitation tables
1. SR: $Q^+=1$ when $S=1$ (set) or when $Q=1$ and $R=0$ (hold), so $Q^+=S+\bar RQ$ with $SR=0$
2. D: output copies input, $Q^+=D$
3. JK: $J$ acts when $Q=0$ (set), $K$ acts when $Q=1$ (reset): $Q^+=J\bar Q+\bar KQ$
4. T: JK with $J=K=T$, so $Q^+=T\bar Q+\bar TQ=T\oplus Q$
5. The inverse (excitation) form follows from the same table: for $Q\to Q^+$ of $0\to1$ the JK inputs are $J=1,K=X$
:::

{{fig:dg_ffwave|Edge-triggered D flip-flop: data sampled on the rising edge, output delayed by tcq.}}

:::answer Maximum clock frequency of a flip-flop-logic-flip-flop path
- **Reference:** $T\ge t_{cq}+t_{comb}+t_{setup}$, $f_{max}=1/T$; hold: $t_{cq}+t_{comb,min}\ge t_{hold}$
1. Data: $t_{cq}=3$ ns, $t_{comb}=8$ ns, $t_{setup}=2$ ns
2. $T\ge3+8+2=13$ ns
3. $f_{max}=1/13\text{ ns}=76.9$ MHz
4. Hold: with $t_{hold}=1$ ns and minimum logic 0.5 ns, $3+0.5=3.5\ge1$ ns, so hold is met
- **Check:** a 100 MHz clock has $T=10$ ns, which is below 13 ns, so it would fail setup
:::

{{fig:dg_race|Race-around in a level-triggered JK flip-flop with J = K = 1.}}

:::derive Race-around and its cures
1. With $J=K=1$ the next state is $\bar Q$, a toggle
2. While the clock is high (width $t_p$) the output changes after $t_{pd}$ and feeds back
3. It toggles again every $t_{pd}$, so about $t_p/t_{pd}$ toggles occur and the final state is uncertain
4. Cure A: make $t_p<t_{pd}$ (hard to guarantee)
5. Cure B: master-slave, whose slave sees the master only after the clock falls
6. Cure C: edge triggering, which samples only at the instant of the edge
:::

:::answer Toggles in one clock pulse
- **Reference:** number of toggles $\approx t_p/t_{pd}$
1. $t_p=20$ ns, $t_{pd}=5$ ns
2. $20/5=4$ toggles
3. An even count returns to the original state, an odd count inverts it: unpredictable in practice
- **Check:** with $t_p=4$ ns $<t_{pd}$ the count is 0, no race
:::

{{fig:dg_ripple|Three-stage ripple counter with its timing diagram.}}

:::answer Ripple counter frequency and delay
- **Reference:** each stage divides by 2, so $f_{Q_k}=f_{clk}/2^{k+1}$; total settling delay $=n\,t_{pd}$, $f_{max}=1/(n\,t_{pd})$
1. 4-bit counter, $f_{clk}=16$ MHz: $f_{Q3}=16/16=1$ MHz
2. With $t_{pd}=10$ ns per flip-flop, settling $=4\times10=40$ ns
3. $f_{max}=1/40\text{ ns}=25$ MHz
- **Check:** a synchronous counter has one $t_{pd}$ of delay, which is why it runs faster
:::

{{fig:dg_sync|Synchronous counter with D flip-flops sharing one clock.}}

:::answer Design a counter with sequence $00\to10\to11\to01\to00$ ($Q_1Q_0$) using D flip-flops
- **Reference:** for D flip-flops, $D=Q^+$, so each input equals the next state read from the table
1. Present $00$: next $10$, so $D_1=1,D_0=0$
2. Present $10$: next $11$, so $D_1=1,D_0=1$
3. Present $11$: next $01$, so $D_1=0,D_0=1$
4. Present $01$: next $00$, so $D_1=0,D_0=0$
5. Read the columns: $D_1=\bar Q_0$ and $D_0=Q_1$
- **Check:** from $11$: $D_1=\bar1=0,D_0=1$ gives $01$ ✓
:::

{{fig:dg_shift|Four-bit shift register; ring and Johnson counter sequences.}}

:::answer Counter moduli
- **Reference:** ring counter of $n$ flip-flops has $n$ states; Johnson (twisted ring) has $2n$
1. Ring, $n=4$: $1000\to0100\to0010\to0001$, MOD 4
2. Johnson, $n=5$: $00000,10000,11000,11100,11110,11111,01111,00111,00011,00001$, MOD 10
3. A Johnson counter decodes each state with only a 2-input AND, because adjacent states differ by one bit (no glitches)
- **Check:** a MOD-10 ring counter would need 10 flip-flops; Johnson needs 5
:::

### Worked examples: flip-flops, counters and registers

Each example below first states the rule from the summary lines above, then works one number or one trace through it.

:::answer D flip-flop: what does Q do for a given D sequence?
- **Reference:** $Q^+=D$, sampled at the rising clock edge only; between edges $Q$ holds
1. Clock edges 1 to 6, data present at each edge: $D=1,1,0,1,0,0$
2. Edge 1: $Q=1$; edge 2: $Q=1$; edge 3: $Q=0$; edge 4: $Q=1$; edge 5: $Q=0$; edge 6: $Q=0$
3. $Q$ is $D$ delayed by one clock period ($T$)
4. A change in $D$ between two edges (a glitch) is ignored
- **Check:** this delay of one clock is why a chain of D flip-flops is a shift register
:::

:::answer T flip-flop: divide by 2, and $n$ stages divide by $2^n$
- **Reference:** $T=1$ gives $Q^+=\bar Q$, so $Q$ toggles once per clock edge; one full $Q$ cycle takes two clock cycles
1. One stage: $f_Q=f/2$
2. Two stages in cascade: $f/2/2=f/4$, and $n$ stages give $f/2^n$
3. Clock a watch crystal $32768=2^{15}$ Hz to make 1 Hz: $n=\log_2 32768=15$ stages
4. Check: $32768/2^{15}=1$ Hz ✓
5. The output of each stage has 50 % duty cycle, because each half-cycle lasts one input period
:::

:::answer How many flip-flops for a MOD-$N$ counter, and how many states are unused?
- **Reference:** flip-flops $n=\lceil\log_2N\rceil$, unused states $=2^n-N$
1. MOD-6: $\lceil\log_26\rceil=3$, unused $8-6=2$
2. MOD-10 (decade): $\lceil3.32\rceil=4$, unused $16-10=6$
3. MOD-12: 4 flip-flops, unused $16-12=4$
4. MOD-60: $\lceil5.9\rceil=6$, unused $64-60=4$
5. MOD-100: $\lceil6.64\rceil=7$, unused $128-100=28$
- **Check:** always round up, never down: 3 flip-flops only reach 8 states, so MOD-10 is impossible with 3
:::

:::answer Asynchronous MOD-6 counter (ripple counter with a reset gate)
- **Reference:** a 3-bit ripple counter counts $0$ to $7$. To stop at 5, detect the first unwanted state $6=110$ and clear all flip-flops
1. Sequence $Q_2Q_1Q_0$: $000,001,010,011,100,101$, then $110$
2. Detect $110$ with a NAND of $Q_2$ and $Q_1$ (both are 1 only in states 6 and 7, and 6 comes first)
3. The NAND output goes low and drives the asynchronous clear of every flip-flop
4. The counter returns to $000$ at once, so state $110$ lasts only a few nanoseconds (a glitch)
5. The output frequency is $f/6$
- **Check:** MOD-10 the same way: 4 flip-flops, detect $1010$ with a NAND of $Q_3$ and $Q_1$, reset; output $f/10$
- **Trap:** the reset state appears for a moment, so do not decode it as a valid count
:::

:::answer Ring counter with 4 flip-flops
- **Reference:** the last output feeds the first input; MOD $=n$; states used $n$, unused $2^n-n$
1. Preset to $1000$ (one flip-flop preset, the rest cleared)
2. Sequence ($Q_0Q_1Q_2Q_3$): $1000\to0100\to0010\to0001\to1000$, MOD 4
3. Unused states $2^4-4=12$
4. Each output is high for one clock in four, so each output is $f/4$ with 25 % duty cycle
5. It needs no decoding: each flip-flop output already is a one-hot state signal
6. It is **not self-starting**: from $1100$ the pattern rotates as $0110\to0011\to1001\to1100$ and never reaches $1000$, so a preset is essential
- **Check:** $n=4$ flip-flops give only 4 states, against 16 for a binary counter: a ring counter is wasteful but needs no gates
:::

:::answer Johnson counter with 4 flip-flops
- **Reference:** the inverted last output feeds the first input; MOD $=2n$; unused $2^n-2n$; output frequency $f/2n$
1. Start at $0000$; sequence ($Q_0Q_1Q_2Q_3$ shifting right): $0000\to1000\to1100\to1110\to1111\to0111\to0011\to0001\to0000$
2. Eight states, so MOD $2\times4=8$
3. Unused states $16-8=8$
4. Each output is high for 4 clocks and low for 4, so each output is $f/8$ with **50 %** duty cycle
5. Each state is decoded with one 2-input AND gate (adjacent states differ in a single bit, so the decoding has no glitches)
6. Lock-out: the unused loop $0101\to0010\to1001\to0100\to1010\to1101\to0110\to1011\to0101$ never rejoins the main sequence, so a self-correcting feedback (or a reset) is needed
- **Check:** 5 flip-flops give MOD-10, 10 states used and $32-10=22$ unused
:::

:::answer Maximum clock frequency: ripple against synchronous
- **Reference:** ripple $f_{max}=1/(n\,t_{pd})$; synchronous $f_{max}=1/(t_{pd}+t_{gates}+t_{setup})$
1. Data: $n=4$, $t_{pd}=10$ ns, gate delay $t_{gates}=8$ ns, $t_{setup}=2$ ns
2. Ripple: $4\times10=40$ ns, so $f_{max}=25$ MHz
3. Synchronous: $10+8+2=20$ ns, so $f_{max}=50$ MHz
4. The synchronous counter is twice as fast because all flip-flops change together; only one $t_{pd}$ plus the gate delay matters
- **Check:** doubling the bits to 8 makes the ripple counter $80$ ns ($12.5$ MHz), while the synchronous counter barely changes (a slightly larger gate delay)
:::

:::answer Cascaded counters multiply moduli
- **Reference:** the overall MOD is the product of the stage moduli; the output frequency is $f/\text{MOD}$
1. MOD-5 followed by MOD-2: $5\times2=10$, a decade counter
2. Seconds counter: MOD-10 followed by MOD-6 gives MOD-60; a 1 Hz input gives one output pulse per minute
3. Frequency divider: 1 MHz to 1 Hz needs a division of $10^6$, which is six MOD-10 counters in cascade
4. Clock: seconds MOD-60, minutes MOD-60, hours MOD-12 or MOD-24; the divisions are $60$, $60\times60=3600$ and $3600\times12=43200$
- **Check:** the modulus is not the sum: MOD-5 then MOD-2 is $5\times2=10$, not 7
:::

:::answer Synchronous MOD-3 counter with D flip-flops (self-starting check)
- **Reference:** for a D flip-flop, $D=Q^+$; draw the table of present state against next state, including the unused state
1. Sequence ($Q_1Q_0$): $00\to01\to10\to00$; unused state $11$
2. Table: $00\to01$, $01\to10$, $10\to00$, and choose $11\to10$ (so it enters the cycle)
3. $D_1$ is 1 for present states $01$ and $11$: $D_1=Q_0$
4. $D_0$ is 1 only for present state $00$: $D_0=\bar Q_1\bar Q_0$
5. From $11$: $D_1=1,D_0=0$, next state $10$, which is in the cycle
- **Check:** without a choice for the unused state, a noise pulse could lock the counter in $11$; always assign unused states to enter the main sequence
:::

:::answer Shift registers: SISO, SIPO, PISO, PIPO, and shift as $\times2$ and $\div2$
- **Reference:** SISO total $2N-1$ clocks (load $N$, read $N-1$ more); SIPO $N$ to load, read at once; PISO 1 to load, $N-1$ to read; PIPO 1
1. Load $1011$ into a 4-bit SISO (first bit 1, then 0, 1, 1). State $Q_0Q_1Q_2Q_3$ after each clock: $1000$, $0100$, $1010$, $1101$
2. After clock 4 the first bit is at $Q_3$ (the output); three more clocks (with $D_{in}=0$) give $0110$, $0011$, $0001$
3. Output sequence at $Q_3$ on clocks 4 to 7: $1,0,1,1$; total $4+3=7=2N-1$ clocks ✓
4. SIPO: after 4 clocks, read all four outputs at once: zero extra clocks
5. PISO: one load pulse puts all $N$ bits in; the first bit is already at the output, then $N-1=3$ shifts bring out the rest
6. Arithmetic: shifting an 8-bit unsigned number left by one bit doubles it, shifting right halves it: $10110100_2=180$; right shift gives $01011010_2=90$ ✓; left shift of $0101_2$ gives $1010_2$, so $5\to10$
7. Right shift of a **signed** number repeats the sign bit (arithmetic shift), or $-4\to-2$ would become a large positive number
- **Check:** shifting left multiplies by 2 only if no 1 is lost off the end (overflow)
:::

## 7. Data converters

$$\text{DAC step}=\frac{V_{ref}}{2^n-1}\ \text{(full scale at all ones)},\qquad V_o=\text{step}\times\text{code},\qquad\%\text{resolution}=\frac{100}{2^n-1}$$

Some data sheets define the step as $V_{ref}/2^n$; read the question.

**Binary-weighted DAC:** $\lvert V_o\rvert=\dfrac{V_{ref}R_f}{2^{n-1}R}\sum b_k2^k$, with the MSB resistor $R$ and the LSB resistor $2^{n-1}R$. The wide spread of values is its weakness; the R-2R ladder avoids it.

## R-2R full scale

For an $n$-bit R-2R ladder driven from $V_{ref}$ with unity gain, the step is $V_{ref}/2^n$ and the full-scale output is $V_{ref}(1-2^{-n})$, one step short of $V_{ref}$.

| ADC | Method and note | Maximum conversion time |
|---|---|---|
| Counter ramp | counts up until the DAC exceeds the input; slow | $(2^n-1)T$ |
| Successive approximation | binary search, first trial $2^{n-1}$ (half scale); general purpose | $nT$ |
| Flash (simultaneous) | $2^n-1$ comparators at once | 1 clock |
| Dual slope | integrate the input, then the reference; rejects mains noise, used in DVMs | about $2^{n+1}T$ |
| Sigma-delta | oversampled; very high resolution | |

Quantisation error $=\pm\tfrac12$ LSB.

Speed, slowest first: dual slope, successive approximation, flash. Dual slope is used in voltmeters because integration over one mains period rejects hum, and R and C drift cancels. An $n$-bit SAR needs $n$ clock periods.

{{fig:dg_dac|R-2R ladder DAC with an op-amp summer.}}

:::answer R-2R DAC output
- **Reference:** $V_o=-V_{ref}\sum b_k/2^{n-k}$, LSB step $=V_{ref}/2^n$
1. $V_{ref}=5$ V, 4 bits, code $1011$ ($b_3=1,b_2=0,b_1=1,b_0=1$)
2. $\sum=1/2+0+1/8+1/16=11/16$
3. $V_o=-5\times11/16=-3.4375$ V
4. LSB step $=5/16=0.3125$ V
- **Check:** $11\times0.3125=3.4375$ ✓
:::

{{fig:dg_adc|Flash, successive-approximation and dual-slope ADC structures.}}

:::answer ADC counts and times
- **Reference:** flash $2^n-1$ comparators; SAR $n$ clock cycles; dual-slope $T_2=T_1V_{in}/V_{ref}$ with $T_1=2^n/f_c$
1. 8-bit flash: $2^8-1=255$ comparators
2. 8-bit SAR at 1 MHz: 8 cycles $=8$ $\mu$s
3. Dual-slope, $f_c=1$ MHz, $V_{in}=3$ V, $V_{ref}=5$ V: $T_1=256$ $\mu$s
4. $T_2=256\times3/5=153.6$ $\mu$s, counter reads about 154
5. Resolution $5/256=19.5$ mV
- **Check:** if $V_{in}=V_{ref}$ then $T_2=T_1$ (full scale) ✓
:::

### Worked: each ADC type with a number and its conversion time

**Common data for the first four:** $n=4$ bits, $V_{ref}=16$ V (so one step is $16/2^4=1$ V), input $V_{in}=10.4$ V, clock period $T=1\ \mu$s. The expected code is $\lfloor10.4/1\rfloor=10=1010_2$.

:::answer Counter (ramp) ADC
- **Reference:** a counter drives a DAC; the comparator stops the count when the DAC output reaches $V_{in}$. Time $=$ (number of clocks counted) $\times T$; worst case $(2^n-1)T$
1. Counter starts at 0; the DAC output after $k$ clocks is $k$ volts
2. The DAC output is below 10.4 V for $k=0$ to $10$, and reaches $11>10.4$ at $k=11$, where the comparator flips
3. The last count with DAC $\le V_{in}$ is 10, so the code is $1010$
4. Time $=11T=11\ \mu$s (the conversion time depends on the input)
5. Worst case, $V_{in}$ at full scale: $(2^4-1)T=15\ \mu$s; for 8 bits it would be $255\ \mu$s
- **Check:** small inputs convert quickly and large inputs slowly, which is why it is the slowest type
:::

:::answer Successive-approximation (SAR) ADC
- **Reference:** binary search from the MSB; each clock decides one bit. Time $=nT$, independent of the input
1. Trial 1: try $1000_2$, the DAC gives 8 V, and $8\le10.4$, so **keep** $b_3=1$
2. Trial 2: try $1100_2$, the DAC gives 12 V, and $12>10.4$, so **drop** $b_2=0$
3. Trial 3: try $1010_2$, the DAC gives 10 V, and $10\le10.4$, so **keep** $b_1=1$
4. Trial 4: try $1011_2$, the DAC gives 11 V, and $11>10.4$, so **drop** $b_0=0$
5. Code $1010_2$, after $4T=4\ \mu$s
6. For 12 bits at 1 MHz: $12\ \mu$s, so about 80 000 conversions per second
- **Check:** the first trial is half scale ($2^{n-1}$), so the comparator halves the uncertainty each time
:::

:::answer Flash ADC
- **Reference:** $2^n-1$ comparators, each connected to a different threshold from a resistor chain; all compare at the same time, then an encoder makes the binary code
1. Thresholds at $1,2,\ldots,15$ V from a chain of 16 equal resistors: $15=2^4-1$ comparators
2. $V_{in}=10.4$ V is above thresholds $1$ to $10$, so 10 comparators output 1 and 5 output 0 (a thermometer code)
3. The priority encoder reads the position of the top 1 and gives $10=1010_2$
4. Time: 1 clock (plus the comparator and encoder delay), so about $1\ \mu$s here, and much faster with a fast clock
5. Cost: 8 bits need $255$ comparators, and 10 bits need $1023$, so the hardware doubles with every extra bit
- **Check:** it is the fastest type, but it is used only for low resolution (6 to 8 bits) at very high speed, such as video
:::

:::answer Dual-slope ADC
- **Reference:** phase 1 integrates $V_{in}$ for a fixed time $T_1=2^nT$; phase 2 discharges with $-V_{ref}$ until zero, in time $T_2=T_1V_{in}/V_{ref}$. Total $\le2^{n+1}T$
1. $T_1=2^4\times1\ \mu\text{s}=16\ \mu$s
2. The integrator ends phase 1 at a voltage proportional to $V_{in}T_1$
3. $T_2=T_1\dfrac{V_{in}}{V_{ref}}=16\times\dfrac{10.4}{16}=10.4\ \mu$s
4. The counter counts during $T_2$: $10.4\to$ code $10=1010_2$
5. Total time $=T_1+T_2=26.4\ \mu$s; worst case $V_{in}=V_{ref}$: $T_2=T_1$, total $32\ \mu\text{s}=2^5T$ ✓
6. **Why it rejects mains noise:** integration averages the input over $T_1$. A 50 Hz hum has a 20 ms period, so if $T_1$ is a whole multiple of 20 ms (for example 100 ms), the hum integrates to zero
7. The clock frequency and the integrator $R$, $C$ drop out of the result, so they need not be accurate
- **Check:** slow (a few conversions per second in a digital voltmeter), but accurate and noise-proof
:::

:::answer Sigma-delta ADC
- **Reference:** a 1-bit modulator samples at $f_s=\text{OSR}\times f_N$ ($f_N=2f_B$ is the Nyquist rate), and a digital filter then averages and reduces the rate; a higher oversampling ratio (OSR) pushes quantisation noise out of the signal band
1. Audio: signal bandwidth $f_B=20$ kHz, so $f_N=40$ kHz
2. With $\text{OSR}=64$, the modulator clock is $64\times40\text{ kHz}=2.56$ MHz
3. The filter combines 64 one-bit samples into each output word, so one word comes every $64/2.56\text{ MHz}=25\ \mu$s (that is, $1/f_N$)
4. First-order modulator: SQNR $\approx6.02N+1.76-5.17+30\log_{10}\text{OSR}$ with $N=1$, giving $56.8$ dB, about $9.1$ effective bits
5. Second-order modulator: SQNR $\approx6.02N+1.76-12.9+50\log_{10}\text{OSR}=85.2$ dB, about $13.9$ effective bits
6. So from a 1-bit converter you get 14-bit resolution by oversampling, with no precision components
- **Check:** each doubling of OSR adds about 1.5 bits (first order) or 2.5 bits (second order)
:::

| ADC | Time for $n=4$, $T=1\ \mu$s, $V_{in}=10.4$ V | Fixed or variable | Main cost |
|---|---|---|---|
| Counter ramp | $11\ \mu$s (worst $15\ \mu$s) | variable | slowest |
| SAR | $4\ \mu$s | fixed | medium speed, general purpose |
| Flash | 1 clock | fixed | $2^n-1$ comparators |
| Dual slope | $26.4\ \mu$s (worst $32\ \mu$s) | variable | slow but noise-proof |
| Sigma-delta | $1/f_N$ per word | fixed rate | digital filter, high resolution |

## 8. Logic families, memory and programmable logic

## Logic families: figures of merit

$$NM_H=V_{OH}-V_{IH},\quad NM_L=V_{IL}-V_{OL},\quad\text{fan-out}=\min\left(\frac{I_{OH}}{I_{IH}},\frac{I_{OL}}{I_{IL}}\right),\quad PDP=P_{avg}\,t_{pd}$$

| Family | Speed | Power | Noise margin |
|---|---|---|---|
| standard TTL | about 10 ns | about 10 mW per gate | 0.4 V |
| CMOS | depends on supply and load | very low static; dynamic $C V^2 f$ | largest |
| ECL | fastest, about 1–2 ns | highest | smallest |

SRAM (latch), DRAM (capacitor, needs refresh), ROM, EPROM, flash.

### Programmable logic

| Device | AND array | OR array |
|---|---|---|
| PROM | fixed (full decoder) | programmable |
| PAL | programmable | fixed |
| PLA | programmable | programmable |

A memory with $n$ address lines and $m$ outputs holds $2^n\times m$ bits.

{{fig:dg_cmos|CMOS inverter: PMOS pulls up, NMOS pulls down; power is C V squared f.}}

:::derive CMOS dynamic power
1. For a rising output the supply charges $C_L$ to $V_{DD}$, drawing charge $Q=C_LV_{DD}$ at voltage $V_{DD}$, energy $C_LV_{DD}^2$
2. Half of that, $\tfrac12C_LV_{DD}^2$, is stored on the capacitor; the other half is lost in the PMOS
3. On the falling edge the stored half is lost in the NMOS
4. So each full cycle dissipates $C_LV_{DD}^2$, and at $f$ cycles per second $P=C_LV_{DD}^2f$
5. With activity factor $\alpha$ (fraction of clocks that switch): $P=\alpha C_LV_{DD}^2f$
:::

:::answer Dynamic power
- **Reference:** $P=\alpha C_LV_{DD}^2f$
1. $C_L=10$ pF, $V_{DD}=3.3$ V, $f=10$ MHz, $\alpha=1$
2. $V_{DD}^2=10.89$ V$^2$
3. $P=10\times10^{-12}\times10.89\times10^7=1.089\times10^{-3}$ W
4. $P\approx1.09$ mW
- **Check:** halving $V_{DD}$ cuts power to a quarter (the square law)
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

- **Reasoning (wired logic).** An open-collector output can only pull the line low; it has no pull-up transistor of its own.
- The line goes high only through the external pull-up resistor when **every** output is off.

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

- **Reasoning with the mobility.** A NAND gate has its n-MOS transistors in **series** and the p-MOS in parallel.
- A NOR gate has p-MOS in series.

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
