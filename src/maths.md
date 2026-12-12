# Maths formula sheet

Formulas only.

## Linear algebra

$$A^{-1}=\frac{\operatorname{adj}A}{|A|},\qquad |AB|=|A||B|,\qquad \operatorname{rank}+\operatorname{nullity}=n$$

$$|A-\lambda I|=0,\qquad\sum\lambda_i=\operatorname{tr}A,\qquad\prod\lambda_i=|A|$$

Cayley–Hamilton: every matrix satisfies its own characteristic equation.

## Calculus

$$f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n,\qquad\int u\,dv=uv-\int v\,du$$

Two variables, at a stationary point, with $r=f_{xx}$, $s=f_{xy}$, $t=f_{yy}$: $rt-s^2>0,r>0$ minimum; $rt-s^2>0,r<0$ maximum; $rt-s^2<0$ saddle.

## Vector calculus

$$\nabla\times\nabla\phi=0,\qquad\nabla\cdot(\nabla\times\mathbf A)=0,\qquad\nabla\times\nabla\times\mathbf A=\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A$$

$$\oiint\mathbf F\cdot d\mathbf S=\iiint\nabla\cdot\mathbf F\,dv,\qquad\oint\mathbf F\cdot d\mathbf l=\iint(\nabla\times\mathbf F)\cdot d\mathbf S$$

$$\oint(P\,dx+Q\,dy)=\iint\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy$$

## Differential equations

Linear first order $y'+Py=Q$:
$$y\,e^{\int P dx}=\int Q\,e^{\int P dx}dx+c$$

Constant coefficients, by roots of the auxiliary equation:

| Roots | Solution |
|---|---|
| $m_1\ne m_2$ | $c_1e^{m_1x}+c_2e^{m_2x}$ |
| $m,m$ | $(c_1+c_2x)e^{mx}$ |
| $a\pm jb$ | $e^{ax}(c_1\cos bx+c_2\sin bx)$ |

PDE $Au_{xx}+Bu_{xy}+Cu_{yy}+\dots=0$: $B^2-4AC<0$ elliptic, $=0$ parabolic, $>0$ hyperbolic.

## Complex variables

$$u_x=v_y,\qquad u_y=-v_x$$

$$\oint_C\frac{f(z)}{(z-a)^{n+1}}dz=\frac{2\pi j}{n!}f^{(n)}(a),\qquad\oint_Cf(z)\,dz=2\pi j\sum\text{Res}$$

Simple pole: $\text{Res}=\lim_{z\to a}(z-a)f(z)$.

## Probability and statistics

$$P(A|B)=\frac{P(B|A)P(A)}{P(B)},\qquad\operatorname{Var}X=E[X^2]-E[X]^2$$

| Distribution | Probability | Mean | Variance |
|---|---|---|---|
| Binomial | $\binom nkp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Poisson | $e^{-\lambda}\lambda^k/k!$ | $\lambda$ | $\lambda$ |
| Uniform $[a,b]$ | $1/(b-a)$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential | $\lambda e^{-\lambda x}$ | $1/\lambda$ | $1/\lambda^2$ |
| Normal | $\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ |

## Numerical methods

$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$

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
