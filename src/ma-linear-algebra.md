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

- $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ has $\lambda=2,2$ but only **one** independent eigenvector.
- A repeated root does not by itself give two eigenvectors.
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
**Reference tests** (system $A\mathbf x=\mathbf b$, $A$ square): a unique solution exists iff $\det A\ne0$. If $\det A=0$, compare the rank of $A$ with the rank of the augmented matrix $[A\,|\,\mathbf b]$: equal gives infinitely many solutions; unequal gives none.

1. $\det\begin{bmatrix}1&1&1\\1&2&3\\1&4&k\end{bmatrix}=1(2k-12)-1(k-3)+1(4-2)=2k-12-k+3+2=k-7$.
2. Not unique when $k-7=0$, i.e. **$k=7$**.
3. For $k=7$: subtract equation 1 from equations 2 and 3: $y+2z=8$ and $3y+6z=30$, i.e. $y+2z=10$.
4. $y+2z=8$ and $y+2z=10$ contradict: ranks differ (2 and 3), so **no solution**. (Had the right side been 8, it would have had infinitely many.)
:::

**2.** <span class="tag">GATE</span> Practice (NAT). Find the eigenvalues and eigenvectors of $\begin{bmatrix}4&1\\2&3\end{bmatrix}$.

:::answer

**Reference equations:**

- Eigenvalues satisfy $\det(A-\lambda I)=0$, i.e. $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$
- Each eigenvector solves $(A-\lambda I)\mathbf v=0$.

1. $\operatorname{tr}A=4+3=7$, $\det A=12-2=10$.
2. $\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)=0\Rightarrow\lambda=$ **2, 5**.
3. $\lambda=2$: $(A-2I)=\begin{bmatrix}2&1\\2&1\end{bmatrix}$, so $2x+y=0$, $\mathbf v=$ **$(1,-2)^T$**.
4. $\lambda=5$: $\begin{bmatrix}-1&1\\2&-2\end{bmatrix}$, so $-x+y=0$, $\mathbf v=$ **$(1,1)^T$**.
5. Check: $A(1,1)^T=(5,5)^T=5(1,1)^T$ ✓.
:::

**3.** <span class="tag">IES</span> Practice. Use Cayley–Hamilton to find the inverse of the same matrix.

:::answer
**Reference theorem** (Cayley–Hamilton): a matrix satisfies its own characteristic equation.

1. From question 2: $\lambda^2-7\lambda+10=0$, so $A^2-7A+10I=0$.
2. Multiply by $A^{-1}$: $A-7I+10A^{-1}=0\Rightarrow A^{-1}=\dfrac{7I-A}{10}$.
3. $7I-A=\begin{bmatrix}3&-1\\-2&4\end{bmatrix}$.
4. $A^{-1}=$ **$\begin{bmatrix}0.3&-0.1\\-0.2&0.4\end{bmatrix}$**.
5. Check: $AA^{-1}$, first row: $4(0.3)+1(-0.2)=1$ and $4(-0.1)+1(0.4)=0$ ✓.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). For $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$ find $A^{10}$'s trace.

:::answer
**Reference property:** the eigenvalues of $A^k$ are $\lambda^k$, and the trace is the sum of the eigenvalues.

1. $\det(A-\lambda I)=\lambda(\lambda+3)+2=\lambda^2+3\lambda+2=0\Rightarrow\lambda=-1,-2$.
2. $\operatorname{tr}A^{10}=(-1)^{10}+(-2)^{10}=1+1024=$ **1025**.
:::

**5.** <span class="tag">GATE</span> Practice (NAT). Find $e^{At}$ for the same $A$.

:::answer
**Reference method** (Cayley–Hamilton form of the matrix exponential): for a $2\times2$ matrix, $e^{At}=\alpha_0I+\alpha_1A$, where $e^{\lambda t}=\alpha_0+\alpha_1\lambda$ holds for each eigenvalue.

1. $\lambda=-1$: $e^{-t}=\alpha_0-\alpha_1$. $\lambda=-2$: $e^{-2t}=\alpha_0-2\alpha_1$.
2. Subtract: $\alpha_1=e^{-t}-e^{-2t}$. Then $\alpha_0=e^{-t}+\alpha_1=2e^{-t}-e^{-2t}$.
3. $\alpha_0I+\alpha_1A=\begin{bmatrix}\alpha_0&\alpha_1\\-2\alpha_1&\alpha_0-3\alpha_1\end{bmatrix}$.
4. Entries: $\alpha_0-3\alpha_1=-e^{-t}+2e^{-2t}$; $-2\alpha_1=-2e^{-t}+2e^{-2t}$.
$$e^{At}=\begin{bmatrix}2e^{-t}-e^{-2t}&e^{-t}-e^{-2t}\\-2e^{-t}+2e^{-2t}&-e^{-t}+2e^{-2t}\end{bmatrix}$$
5. Check: $t=0$ gives $I$ ✓; and the derivative at $t=0$ gives $\begin{bmatrix}0&1\\-2&-3\end{bmatrix}=A$ ✓.
:::

**6.** <span class="tag">PSC / KSEB</span> Practice. Find the rank of $\begin{bmatrix}1&2&3\\2&4&6\\1&1&1\end{bmatrix}$.

:::answer
**Reference definition:** the rank is the number of linearly independent rows (equivalently columns); eigenvalue zero exists iff $\det A=0$ (rank $<n$).

1. $R_2=2R_1$: dependent.
2. $R_1=(1,2,3)$ and $R_3=(1,1,1)$ are not proportional: independent.
3. Rank **2**.
4. $\det A=0$, so one eigenvalue is 0. (Check: the determinant, expanding along row 3, is $1(12-12)-1(6-6)+1(6-4\cdot...)$; easier: a zero row appears after $R_2-2R_1$.)4. Check: $R_2-2R_1$ gives a row of zeros, so $\det A=0$ ✓.
:::

**7.** <span class="tag">GATE</span> Practice (MSQ). $A$ is a real $3\times3$ matrix with eigenvalues $1,2,3$. Which are true? (a) $\lvert A\rvert=6$ (b) $\lvert\operatorname{adj}A\rvert=36$ (c) $\lvert 2A\rvert=12$ (d) trace of $A^{-1}=11/6$.

:::answer
**Reference properties** (for an $n\times n$ matrix $A$ with eigenvalues $\lambda_i$):
$$\lvert A\rvert=\prod\lambda_i,\quad\lvert\operatorname{adj}A\rvert=\lvert A\rvert^{n-1},\quad\lvert cA\rvert=c^n\lvert A\rvert,\quad\operatorname{tr}A^{-1}=\sum\frac1{\lambda_i}$$
1. (a) $\lvert A\rvert=1\times2\times3=6$: **true**.
2. (b) $\lvert\operatorname{adj}A\rvert=6^{3-1}=36$: **true**.
3. (c) $\lvert2A\rvert=2^3\times6=48\ne12$: **false**.
4. (d) $\operatorname{tr}A^{-1}=1+\dfrac12+\dfrac13=\dfrac{11}6$: **true**.
5. Answer: **(a), (b), (d)**.
:::

**8.** <span class="tag">ISRO</span> Practice. Is $Q=2x^2+2xy+2y^2$ positive definite?

:::answer
**Reference tests** (symmetric $A$, form $\mathbf x^TA\mathbf x$): positive definite iff all leading principal minors are positive, or all eigenvalues are positive.

1. $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ (off-diagonal entries are half the $xy$ coefficient: $2xy\to1$).
2. Minors: $2>0$; $\det=4-1=3>0$.
3. Eigenvalues: $\lambda^2-4\lambda+3=0\Rightarrow\lambda=1,3$, both positive.
4. **Yes, positive definite**.
:::

**9.** <span class="tag">GATE</span> Practice (NAT). $u=(1,2,3)^T$, $v=(4,5,6)^T$. Eigenvalues of $uv^T$?

:::answer
**Reference reasoning:** $uv^T$ is an outer product, a matrix of rank 1, so it has $n-1=2$ zero eigenvalues; the trace is the sum of eigenvalues.

1. $\operatorname{tr}(uv^T)=v^Tu=4+10+18=32$.
2. The non-zero eigenvalue is 32, with eigenvector $u$: $(uv^T)u=u(v^Tu)=32u$.
3. Eigenvalues: **0, 0, 32**.
:::

## Concept questions

**Why does a zero determinant mean no inverse?**

:::answer
**Reasoning with the geometry.** $\det A$ is the factor by which the transformation $\mathbf y=A\mathbf x$ scales volumes.

1. $\det=0$ means the volume of the image is zero: space is flattened onto a plane or line (rank $<n$).
2. Then many different inputs (a whole line of them) give the same output, and $A\mathbf x=\mathbf b$ may have no solution or infinitely many.
3. A map that merges points cannot be reversed, so $A^{-1}$ does not exist; also $A^{-1}=\operatorname{adj}A/\det A$ would divide by zero.
:::

**Why are eigenvalues important in state-space control?**

:::answer
**Reasoning with the state equation** $\dot{\mathbf x}=A\mathbf x$.

1. In coordinates along the eigenvectors, $\mathbf x=\sum c_i\mathbf v_ie^{\lambda_it}$: each eigenvalue gives a natural mode.
2. $e^{\lambda t}$ decays only if $\operatorname{Re}\lambda<0$, so the system is asymptotically stable iff every eigenvalue is in the left half plane. The eigenvalues are the poles of the transfer function.
3. State feedback $u=-Kx$ moves them to $\det(sI-A+BK)$ roots: pole placement (question B, control).
:::

**Why can a real rotation matrix have complex eigenvalues?**

:::answer
**Reasoning with the algebra.** $R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$.

1. $\det(R-\lambda I)=(\cos\theta-\lambda)^2+\sin^2\theta=0\Rightarrow\lambda=\cos\theta\pm j\sin\theta=e^{\pm j\theta}$.
2. A real eigenvector would be a direction kept (only scaled) by the turn; for $\theta\ne0,\pi$ none exists. The eigenvectors $(1,\mp j)^T$ are complex.
3. $\lvert\lambda\rvert=1$ (no stretching) and $\arg\lambda=\pm\theta$ records the angle.
:::

**Why is $Y_{bus}$ singular without any shunt path?**

:::answer
**Reasoning with the nodal equation** $\mathbf I=Y_{bus}\mathbf V$.

1. Each row of $Y_{bus}$ sums to the shunt admittance at that bus (the off-diagonal terms are the negative of the line admittances, the diagonal the sum).
2. With no shunt path to ground, every row sums to zero: $Y_{bus}\mathbf 1=0$, where $\mathbf 1=(1,\dots,1)^T$.
3. So $\mathbf 1$ is an eigenvector with eigenvalue 0 and $\det Y_{bus}=0$: it cannot be inverted. Physically, only voltage **differences** drive currents, and the absolute level is undetermined until a reference node is chosen. Deleting the reference row and column (the standard practice) restores the invertibility.
:::
