# Linear algebra

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $A$ | matrix of $m$ rows and $n$ columns; square ($n\times n$) unless the size is stated |
| $A^T$, $A^\dagger$ | transpose; conjugate transpose |
| $\lvert A\rvert$, $\rho(A)$ | determinant; rank |
| $\lambda$, $v$ | eigenvalue; eigenvector (never zero) |
| $I$ | identity matrix |

Entries are real unless "complex" or "Hermitian" is said. Tags such as <span class="tag">GATE</span> show where a topic is usually asked; they are a judgement, not an official list.

## The idea first

A matrix is a machine that takes a vector and returns another: it stretches, turns or flattens space. The **rank** says how many independent directions survive. An **eigenvector** is a direction the machine does not turn; the **eigenvalue** is how much it stretches it. In a circuit or control system these directions are the natural modes.

## Determinant and inverse

- Swapping two rows changes the sign of $\lvert A\rvert$. Adding a multiple of one row to another changes nothing.
- $\lvert AB\rvert=\lvert A\rvert\lvert B\rvert$, $\lvert A^T\rvert=\lvert A\rvert$, $\lvert kA\rvert=k^n\lvert A\rvert$, $\lvert A^{-1}\rvert=1/\lvert A\rvert$.
- $A^{-1}=\operatorname{adj}A/\lvert A\rvert$ exists only if $\lvert A\rvert\ne0$. $(AB)^{-1}=B^{-1}A^{-1}$, $\lvert\operatorname{adj}A\rvert=\lvert A\rvert^{n-1}$.
- For $2\times2$: swap the diagonal entries, change the sign of the other two, divide by $\lvert A\rvert$.

:::trap Exam trigger: scalar times a matrix
$\lvert kA\rvert=k^n\lvert A\rvert$, not $k\lvert A\rvert$: every one of the $n$ rows carries a factor $k$.
:::

## Rank and linear independence

Vectors are **linearly independent** if $c_1v_1+\dots+c_kv_k=0$ forces every $c_i=0$. The **rank** is the number of independent rows, which always equals the number of independent columns, and is the order of the largest non-zero minor. Find it by row reduction: count the non-zero rows.

- $\rho(A)\le\min(m,n)$; $\rho(A^T)=\rho(A)$; $\rho(A^TA)=\rho(A)$ for real $A$.
- $\rho(AB)\le\min(\rho(A),\rho(B))$; $\rho(A+B)\le\rho(A)+\rho(B)$.
- **Rank–nullity:** rank + nullity $=n$ (number of columns). Nullity is the dimension of the solutions of $Ax=0$.
- A column times a row, $uv^T$ (both non-zero), has rank 1.

## Systems of linear equations <span class="tag">GATE</span>

:::derive Why ranks decide everything
1. $Ax=b$ says: $b$ is a combination of the columns of $A$
2. Possible only if adding $b$ as a column creates no new direction
3. So a solution exists iff $\rho(A)=\rho([A\lvert b])$
4. If $x_p$ is one solution and $Az=0$, then $x_p+z$ also solves it
5. The $z$'s fill $n-\rho(A)$ dimensions
6. So the solution is unique iff $\rho(A)=n$
:::

:::result
| Case | Condition |
|---|---|
| no solution | $\rho(A)<\rho([A\lvert b])$ |
| unique | $\rho(A)=\rho([A\lvert b])=n$ |
| infinitely many | $\rho(A)=\rho([A\lvert b])=r<n$, with $n-r$ free variables |
:::

For $Ax=0$ the system is always consistent; a non-zero solution exists iff $\rho(A)<n$, which for square $A$ means $\lvert A\rvert=0$.

## Eigenvalues and eigenvectors <span class="tag">GATE</span>

:::derive The characteristic equation
1. We want $Av=\lambda v$ with $v\ne0$
2. So $(A-\lambda I)v=0$
3. A non-zero solution needs $\lvert A-\lambda I\rvert=0$
4. This is a polynomial of degree $n$ in $\lambda$
5. Its roots are the eigenvalues; put each back in step 2 for $v$
:::

For $2\times2$: $\lambda^2-(\operatorname{tr}A)\lambda+\lvert A\rvert=0$. For $3\times3$: $\lambda^3-(\operatorname{tr}A)\lambda^2+S_2\lambda-\lvert A\rvert=0$, where $S_2$ is the sum of the three principal $2\times2$ minors.

:::result
$$\sum\lambda_i=\operatorname{tr}A,\qquad\prod\lambda_i=\lvert A\rvert$$
:::

| Matrix | Eigenvalues | Eigenvectors |
|---|---|---|
| $A^k$ ($k$ positive integer) | $\lambda^k$ | same |
| $A^{-1}$ | $1/\lambda$ | same |
| $kA$ | $k\lambda$ | same |
| $A+cI$ | $\lambda+c$ | same |
| $\operatorname{adj}A$ ($\lvert A\rvert\ne0$) | $\lvert A\rvert/\lambda$ | same |
| polynomial $p(A)$ | $p(\lambda)$ | same |
| $A^T$ | same as $A$ | generally different |
| $P^{-1}AP$ (similar) | same | $P^{-1}v$ |

- A triangular or diagonal matrix has its diagonal entries as eigenvalues.
- If every row adds to $s$, then $s$ is an eigenvalue with eigenvector $(1,\dots,1)^T$.
- A rank-1 matrix $uv^T$ has $n-1$ zero eigenvalues and one equal to $v^Tu$.
- Real matrices have complex eigenvalues in conjugate pairs.

### Algebraic and geometric multiplicity

**Algebraic** multiplicity is how often $\lambda$ repeats as a root. **Geometric** multiplicity is the number of independent eigenvectors, $n-\rho(A-\lambda I)$. Geometric ≤ algebraic. $A$ is **diagonalisable** exactly when they are equal for every $\lambda$; distinct eigenvalues guarantee it.

$$A=PDP^{-1}\ \Rightarrow\ A^k=PD^kP^{-1},\qquad e^{At}=Pe^{Dt}P^{-1}$$

:::trap Exam trigger: repeated eigenvalue
$\begin{bmatrix}2&1\\0&2\end{bmatrix}$ has $\lambda=2,2$ but only **one** independent eigenvector. A repeated root does not by itself give two eigenvectors.
:::

## Cayley–Hamilton theorem <span class="tag">GATE</span> <span class="tag">IES</span>

Every square matrix satisfies its own characteristic equation: if $p(\lambda)=\lvert\lambda I-A\rvert$, then $p(A)=0$.

:::derive Why it holds
1. Take $B(\lambda)=\operatorname{adj}(\lambda I-A)$
2. Then $(\lambda I-A)B(\lambda)=p(\lambda)I$
3. $B(\lambda)$ is a matrix polynomial of degree $n-1$
4. Compare the coefficients of each power of $\lambda$
5. Multiply the $\lambda^k$ equation by $A^k$ and add all
6. The left side cancels in pairs, leaving $0=p(A)$
:::

**Use 1, inverse:** if $A^2-aA+bI=0$ with $b\ne0$, then $A^{-1}=(aI-A)/b$.

**Use 2, high powers:** any function of a $2\times2$ matrix with distinct eigenvalues reduces to $f(A)=\alpha_0I+\alpha_1A$, where $f(\lambda_i)=\alpha_0+\alpha_1\lambda_i$. For a repeated $\lambda$ use also $f'(\lambda)=\alpha_1$.

## Special matrices

:::derive Why a Hermitian matrix has real eigenvalues
1. $Av=\lambda v$ with $A^\dagger=A$
2. Multiply on the left by $v^\dagger$: $v^\dagger Av=\lambda v^\dagger v$
3. Take the conjugate transpose: $v^\dagger A^\dagger v=\lambda^*v^\dagger v$
4. Left sides are equal because $A^\dagger=A$
5. $v^\dagger v>0$, so $\lambda=\lambda^*$
:::

**Quadratic form** $Q=x^TAx$ ($A$ symmetric): positive definite iff all $\lambda>0$, or all leading principal minors are positive (Sylvester). Positive semidefinite iff all $\lambda\ge0$. Indefinite if the signs are mixed.

## Diagrams

{{fig:systems|Two equations in two unknowns: ranks correspond to these three pictures.}}

{{fig:eigen|An eigenvector keeps its direction; other vectors are turned.}}

## Comparison table

| Type | Definition | Eigenvalues | Extra fact |
|---|---|---|---|
| Symmetric / Hermitian | $A^T=A$ / $A^\dagger=A$ | real | eigenvectors of distinct $\lambda$ are orthogonal; always diagonalisable |
| Skew-symmetric (real) / skew-Hermitian | $A^T=-A$ / $A^\dagger=-A$ | 0 or purely imaginary | real skew of odd order has $\lvert A\rvert=0$ |
| Orthogonal / unitary | $A^TA=I$ / $A^\dagger A=I$ | $\lvert\lambda\rvert=1$ | preserves length; $\lvert A\rvert=\pm1$ when real |
| Idempotent | $A^2=A$ | 0 or 1 | rank = trace |
| Nilpotent | $A^k=0$ | all 0 | trace and determinant are 0 |
| Involutory | $A^2=I$ | $\pm1$ | its own inverse |

## Scaling table

| Change | Effect on $\lambda$ | Effect on $\lvert A\rvert$ ($n\times n$) | Effect on rank |
|---|---|---|---|
| $A\to kA$, $k\ne0$ | $\times k$ | $\times k^n$ | none |
| $A\to A^2$ | squared | squared | cannot increase |
| $A\to A^{-1}$ | reciprocal | reciprocal | full |
| $A\to A+cI$ | $+c$ | $\prod(\lambda_i+c)$ | can change |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). For what $k$ does $x+y+z=6$, $x+2y+3z=14$, $x+4y+kz=36$ fail to have a unique solution, and what happens then?

:::answer
Determinant: $(2k-12)-(k-3)+(4-2)=k-7$. So $k=7$. Subtract equation 1 from the others: $y+2z=8$ and $3y+6z=30$, that is $y+2z=10$. These contradict, so **no solution**.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). Find the eigenvalues and eigenvectors of $\begin{bmatrix}4&1\\2&3\end{bmatrix}$.

:::answer
$\lambda^2-7\lambda+10=0$: $\lambda=2,5$. For 2: $2x+y=0$, $v=(1,-2)$. For 5: $-x+y=0$, $v=(1,1)$.
:::

**3.** <span class="tag">IES</span> Practice. Use Cayley–Hamilton to find the inverse of the same matrix.

:::answer
$A^2-7A+10I=0$ gives $A^{-1}=(7I-A)/10=\begin{bmatrix}0.3&-0.1\\-0.2&0.4\end{bmatrix}$.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). For $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$ find $A^{10}$'s trace.

:::answer
$\lambda=-1,-2$. Trace of $A^{10}=(-1)^{10}+(-2)^{10}=1025$.
:::

**5.** <span class="tag">GATE</span> Practice (NAT). Find $e^{At}$ for the same $A$.

:::answer
$e^{\lambda t}=\alpha_0+\alpha_1\lambda$: $\alpha_1=e^{-t}-e^{-2t}$, $\alpha_0=2e^{-t}-e^{-2t}$.
$$e^{At}=\begin{bmatrix}2e^{-t}-e^{-2t}&e^{-t}-e^{-2t}\\-2e^{-t}+2e^{-2t}&-e^{-t}+2e^{-2t}\end{bmatrix}$$
At $t=0$ it is $I$, as it must be.
:::

**6.** <span class="tag">PSC / KSEB</span> Practice. Find the rank of $\begin{bmatrix}1&2&3\\2&4&6\\1&1&1\end{bmatrix}$.

:::answer
Row 2 is twice row 1; rows 1 and 3 are not proportional. Rank **2**, so one eigenvalue is 0.
:::

**7.** <span class="tag">GATE</span> Practice (MSQ). $A$ is a real $3\times3$ matrix with eigenvalues $1,2,3$. Which are true? (a) $\lvert A\rvert=6$ (b) $\lvert\operatorname{adj}A\rvert=36$ (c) $\lvert 2A\rvert=12$ (d) trace of $A^{-1}=11/6$.

:::answer
(a), (b), (d). $\lvert\operatorname{adj}A\rvert=6^2=36$; $\lvert2A\rvert=2^3\times6=48$, so (c) is false; $1+\tfrac12+\tfrac13=\tfrac{11}6$.
:::

**8.** <span class="tag">ISRO</span> Practice. Is $Q=2x^2+2xy+2y^2$ positive definite?

:::answer
$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$; minors $2>0$, $3>0$. Yes; $\lambda=1,3$.
:::

**9.** <span class="tag">GATE</span> Practice (NAT). $u=(1,2,3)^T$, $v=(4,5,6)^T$. Eigenvalues of $uv^T$?

:::answer
Rank 1: $0,0$ and $v^Tu=32$.
:::

## Concept questions

**Why does a zero determinant mean no inverse?**

:::answer
The transformation squashes space into fewer dimensions. Different inputs give the same output, so it cannot be undone.
:::

**Why are eigenvalues important in state-space control?**

:::answer
Each gives a natural mode $e^{\lambda t}$. Stability needs every real part negative.
:::

**Why can a real rotation matrix have complex eigenvalues?**

:::answer
A rotation turns every real direction, so no real vector keeps its direction. The pair $e^{\pm j\theta}$ records the angle.
:::

**Why is $Y_{bus}$ singular without any shunt path?**

:::answer
Raising all bus voltages together drives no current, so $(1,\dots,1)^T$ is an eigenvector with eigenvalue 0.
:::
