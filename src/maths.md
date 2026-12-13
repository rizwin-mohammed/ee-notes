# Maths formula sheet

Formulas only, for last-day revision. Full chapters with derivations and worked problems: [Linear algebra](ma-linear-algebra.html) · [Calculus](ma-calculus.html) · [Differential equations](ma-differential.html) · [Complex variables](ma-complex.html) · [Probability](ma-probability.html) · [Numerical methods](ma-numerical.html).

## Linear algebra

$$A^{-1}=\frac{\operatorname{adj}A}{|A|},\qquad |AB|=|A||B|,\qquad \operatorname{rank}+\operatorname{nullity}=n$$

$$|A-\lambda I|=0,\qquad\sum\lambda_i=\operatorname{tr}A,\qquad\prod\lambda_i=|A|$$

Cayley–Hamilton: every matrix satisfies its own characteristic equation. It gives $A^{-1}$ and higher powers $A^n$.

**Rank** = number of independent rows (or columns) = order of the largest non-zero minor. For $m\times n$: $\rho(A)\le\min(m,n)$, and $\rho(AB)\le\min(\rho(A),\rho(B))$.

| $AX=B$ with $n$ unknowns | Condition |
|---|---|
| consistent | $\rho(A)=\rho([A\lvert B])$ |
| unique solution | $\rho(A)=\rho([A\lvert B])=n$ |
| infinitely many | $\rho(A)=\rho([A\lvert B])=r<n$, with $n-r$ free variables |
| $AX=0$ | always consistent; non-trivial solution only if $\rho(A)<n$ (square: $\lvert A\rvert=0$) |

Eigenvectors come from $(A-\lambda I)X=0$.

| Matrix | Eigenvalues |
|---|---|
| $A^k$ | $\lambda^k$ |
| $A^{-1}$ | $1/\lambda$ |
| $kA$ | $k\lambda$ |
| $A+cI$ | $\lambda+c$ |
| $\operatorname{adj}A$ | $\lvert A\rvert/\lambda$ |

| Special matrix | Definition | Eigenvalues |
|---|---|---|
| Symmetric / Hermitian | $A^T=A$ / $A^\dagger=A$ | real; eigenvectors of distinct $\lambda$ orthogonal |
| Skew-symmetric (real) / skew-Hermitian | $A^T=-A$ / $A^\dagger=-A$ | zero or purely imaginary |
| Orthogonal / unitary | $A^TA=I$ / $A^\dagger A=I$ | magnitude 1 |
| Idempotent | $A^2=A$ | 0 or 1 |
| Nilpotent | $A^k=0$ | all 0 |
| Involutory | $A^2=I$ | $+1$ or $-1$ |

## Calculus

**Rolle:** $f$ continuous on $[a,b]$, differentiable inside, $f(a)=f(b)$ ⇒ some $c$ has $f'(c)=0$. **Lagrange:** some $c$ has $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.

$$f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n,\qquad\int u\,dv=uv-\int v\,du$$

Two variables, at a stationary point, with $r=f_{xx}$, $s=f_{xy}$, $t=f_{yy}$: $rt-s^2>0,r>0$ minimum; $rt-s^2>0,r<0$ maximum; $rt-s^2<0$ saddle. $rt-s^2=0$: the test is inconclusive. (Stationary point: solve $f_x=0$, $f_y=0$.)

## Vector calculus

$$\nabla\phi=\frac{\partial\phi}{\partial x}\hat i+\frac{\partial\phi}{\partial y}\hat j+\frac{\partial\phi}{\partial z}\hat k,\qquad\text{directional derivative along }\hat u=\nabla\phi\cdot\hat u\ \ (\text{maximum }\lvert\nabla\phi\rvert)$$

$\nabla\cdot\mathbf F$ is a scalar; zero means **solenoidal**. $\nabla\times\mathbf F$ is a vector; zero means **irrotational** (conservative), so $\mathbf F=\nabla\phi$.

$$\nabla\times\nabla\phi=0,\qquad\nabla\cdot(\nabla\times\mathbf A)=0,\qquad\nabla\times\nabla\times\mathbf A=\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A$$

**Gauss divergence** (surface ↔ volume), **Stokes** (line ↔ surface) and **Green** (in a plane):

$$\oiint\mathbf F\cdot d\mathbf S=\iiint\nabla\cdot\mathbf F\,dv,\qquad\oint\mathbf F\cdot d\mathbf l=\iint(\nabla\times\mathbf F)\cdot d\mathbf S$$

$$\oint(P\,dx+Q\,dy)=\iint\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy$$

## Differential equations

**Exact:** $M\,dx+N\,dy=0$ is exact when $\partial M/\partial y=\partial N/\partial x$.

Linear first order $y'+Py=Q$ (integrating factor $e^{\int P dx}$):
$$y\,e^{\int P dx}=\int Q\,e^{\int P dx}dx+c$$

Constant coefficients, by roots of the auxiliary equation:

| Roots | Solution |
|---|---|
| $m_1\ne m_2$ | $c_1e^{m_1x}+c_2e^{m_2x}$ |
| $m,m$ | $(c_1+c_2x)e^{mx}$ |
| $a\pm jb$ | $e^{ax}(c_1\cos bx+c_2\sin bx)$ |

**Cauchy–Euler** $x^2y''+axy'+by=f(x)$: put $x=e^t$. With $D=d/dt$: $xy'=Dy$ and $x^2y''=D(D-1)y$.

PDE $Au_{xx}+Bu_{xy}+Cu_{yy}+\dots=0$: $B^2-4AC<0$ elliptic, $=0$ parabolic, $>0$ hyperbolic.

## Complex variables

$$u_x=v_y,\qquad u_y=-v_x$$

(Cauchy–Riemann, with continuous partial derivatives.) Then $u$ and $v$ are **harmonic**: $\nabla^2u=\nabla^2v=0$. **Cauchy's theorem:** $\oint_Cf\,dz=0$ if $f$ is analytic on and inside $C$. The residue theorem below counts only poles inside $C$.

$$\oint_C\frac{f(z)}{(z-a)^{n+1}}dz=\frac{2\pi j}{n!}f^{(n)}(a),\qquad\oint_Cf(z)\,dz=2\pi j\sum\text{Res}$$

Simple pole: $\text{Res}=\lim_{z\to a}(z-a)f(z)$. For $f=P/Q$ this is $P(a)/Q'(a)$. Pole of order $m$:
$$\text{Res}=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\left[(z-a)^mf(z)\right]$$

## Probability and statistics

$$P(A|B)=\frac{P(B|A)P(A)}{P(B)},\qquad\operatorname{Var}X=E[X^2]-E[X]^2$$

$$\text{Bayes: }P(A_i|B)=\frac{P(A_i)P(B|A_i)}{\sum_kP(A_k)P(B|A_k)},\qquad\operatorname{Var}(aX+b)=a^2\operatorname{Var}X$$

| Distribution | Probability | Mean | Variance |
|---|---|---|---|
| Binomial | $\binom nkp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Poisson | $e^{-\lambda}\lambda^k/k!$ | $\lambda$ | $\lambda$ |
| Uniform $[a,b]$ | $1/(b-a)$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential | $\lambda e^{-\lambda x}$ | $1/\lambda$ | $1/\lambda^2$ |
| Normal | $\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ |

## Numerical methods

$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$

Newton–Raphson converges quadratically near a simple root; it fails if $f'(x_n)=0$. Trapezoidal error is $O(h^2)$, Simpson 1/3 error $O(h^4)$.

$$\text{Trapezoidal: }\frac h2\left[y_0+y_n+2\sum_{i=1}^{n-1}y_i\right]$$

$$\text{Simpson 1/3 ($n$ even): }\frac h3\left[y_0+y_n+4\sum y_{odd}+2\sum y_{even}\right]$$

$$\text{Euler: }y_{n+1}=y_n+hf(x_n,y_n)$$

## Laplace transform

| $f(t),\ t\ge0$ | $F(s)$ |
|---|---|
| $\delta(t)$ | $1$ |
| $u(t)$ | $1/s$ |
| $t^n$ | $n!/s^{n+1}$ |
| $e^{-at}$ | $1/(s+a)$ |
| $\sin\omega t$ | $\omega/(s^2+\omega^2)$ |
| $\cos\omega t$ | $s/(s^2+\omega^2)$ |

$$\mathcal L\{f'\}=sF(s)-f(0),\qquad f(\infty)=\lim_{s\to0}sF(s),\qquad f(0^+)=\lim_{s\to\infty}sF(s)$$

The final value theorem needs all poles of $sF(s)$ in the left half plane.

## Fourier and Z transforms

$$X(\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt,\qquad x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(\omega)e^{j\omega t}d\omega$$

$$\int|x(t)|^2dt=\frac1{2\pi}\int|X(\omega)|^2d\omega$$

$$X(z)=\sum_{n=-\infty}^{\infty}x[n]z^{-n},\qquad a^nu[n]\leftrightarrow\frac{1}{1-az^{-1}},\ |z|>|a|$$
