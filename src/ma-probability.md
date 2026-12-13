# Probability and statistics

## Conventions and symbols

| Symbol | Meaning |
|---|---|
| $P(A)$, $P(A\lvert B)$ | probability; conditional probability |
| $X$ | random variable; $x$ a value it takes |
| $f(x)$, $F(x)$ | density (or mass) function; cumulative distribution $P(X\le x)$ |
| $\mu$, $\sigma^2$ | mean and variance of the population |
| $\bar x$, $s^2$ | mean and variance of a sample |
| $\lambda$ | Poisson mean, or exponential rate (not an eigenvalue here) |
| $r$ | correlation coefficient |

## The idea first

Probability assigns weights to what may happen; a random variable turns outcomes into numbers. The mean is the balance point of those weights and the variance measures their spread. Many small independent effects add up to a bell shape, which is why measurement noise is so often normal.

## Rules of probability <span class="tag">GATE</span> <span class="tag">PSC / KSEB</span>

$$0\le P\le1,\qquad P(\bar A)=1-P(A),\qquad P(A\cup B)=P(A)+P(B)-P(AB)$$
$$P(A\lvert B)=\frac{P(AB)}{P(B)},\qquad P(AB)=P(A\lvert B)P(B)$$

- **Mutually exclusive:** $P(AB)=0$. **Independent:** $P(AB)=P(A)P(B)$. These are different ideas.
- "At least one" $=1-$ "none".
- Permutations $^nP_r=n!/(n-r)!$; combinations $^nC_r=n!/[r!(n-r)!]$.

### Bayes' theorem

:::derive
1. $P(A_iB)=P(B\lvert A_i)P(A_i)=P(A_i\lvert B)P(B)$
2. The $A_i$ are exclusive and cover everything
3. So $P(B)=\sum_kP(B\lvert A_k)P(A_k)$
4. Divide step 1 by $P(B)$
:::

:::result
$$P(A_i\lvert B)=\frac{P(B\lvert A_i)P(A_i)}{\sum_kP(B\lvert A_k)P(A_k)}$$
:::

## Random variables

$$E[X]=\sum x\,f(x)\ \text{or}\int x f(x)\,dx,\qquad\operatorname{Var}X=E[(X-\mu)^2]=E[X^2]-\mu^2$$

- $E[aX+b]=aE[X]+b$, $\operatorname{Var}(aX+b)=a^2\operatorname{Var}X$.
- $E[X+Y]=E[X]+E[Y]$ always. $\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y+2\operatorname{Cov}(X,Y)$; the last term is 0 if uncorrelated.
- For a continuous variable $P(X=x)=0$ and $f=dF/dx$. A density can exceed 1; a probability cannot.

## Binomial, Poisson, uniform, exponential, normal <span class="tag">GATE</span>

:::derive Binomial mean and variance
1. One trial: $X_i=1$ with probability $p$, else 0
2. $E[X_i]=p$, $\operatorname{Var}X_i=p-p^2=p(1-p)$
3. $X=X_1+\dots+X_n$, independent
4. So mean $np$, variance $np(1-p)$
:::

:::derive Poisson as a limit of the binomial
1. Put $p=\lambda/n$ in $^nC_kp^k(1-p)^{n-k}$
2. $^nC_k/n^k\to1/k!$
3. $(1-\lambda/n)^n\to e^{-\lambda}$
4. So $P(k)=e^{-\lambda}\lambda^k/k!$
:::

:::derive Exponential waiting time and memory
1. Events arrive as Poisson with rate $\lambda$ per unit time
2. No event by time $t$: $P(X>t)=e^{-\lambda t}$
3. Density $=\lambda e^{-\lambda t}$
4. $P(X>s+t\lvert X>s)=e^{-\lambda(s+t)}/e^{-\lambda s}=P(X>t)$
:::

**Standardising:** $Z=(X-\mu)/\sigma$ has mean 0 and variance 1. $\Phi(z)=P(Z\le z)$ and $\Phi(-z)=1-\Phi(z)$. $\Phi(1)=0.8413$, $\Phi(2)=0.9772$, $\Phi(3)=0.99865$.

**Central limit theorem:** the mean of $n$ independent samples with finite variance tends to normal, with mean $\mu$ and standard deviation $\sigma/\sqrt n$ (the standard error).

## Descriptive statistics

Mean, median (middle value), mode (most frequent). For a moderately skewed distribution, roughly mode $=3$ median $-2$ mean. Sample variance $s^2=\dfrac{\sum(x_i-\bar x)^2}{n-1}$. Coefficient of variation $=s/\bar x$.

## Correlation and regression <span class="tag">GATE</span> <span class="tag">IES</span>

$$r=\frac{\operatorname{Cov}(x,y)}{\sigma_x\sigma_y}=\frac{\sum(x-\bar x)(y-\bar y)}{\sqrt{\sum(x-\bar x)^2\sum(y-\bar y)^2}},\qquad-1\le r\le1$$

:::derive Least-squares line $y=a+bx$
1. Minimise $S=\sum(y_i-a-bx_i)^2$
2. $\partial S/\partial a=0$: $a=\bar y-b\bar x$
3. $\partial S/\partial b=0$, using step 2
4. $b=\dfrac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}$
:::

:::result
$$b_{yx}=r\frac{\sigma_y}{\sigma_x},\qquad b_{xy}=r\frac{\sigma_x}{\sigma_y},\qquad r^2=b_{yx}b_{xy}$$
Both lines pass through $(\bar x,\bar y)$; $r$ takes the sign of the slopes.
:::

:::trap Exam trigger
$r=0$ means no **linear** relation. With $x$ symmetric about 0 and $y=x^2$, $r=0$ although $y$ is fully decided by $x$. Correlation also does not prove cause.
:::

## Formulas for combined variables <span class="tag">GATE</span>

$$P(B_i\mid A)=\frac{P(B_i)P(A\mid B_i)}{\sum_jP(B_j)P(A\mid B_j)}$$
$$\text{Var}(aX+bY+c)=a^2\text{Var}X+b^2\text{Var}Y+2ab\,\text{Cov}(X,Y)$$
$$\text{Cov}(X,Y)=E[XY]-E[X]E[Y],\qquad r=\frac{\text{Cov}(X,Y)}{\sigma_X\sigma_Y},\quad-1\le r\le1$$
$$E[X\mid Y=y]=\sum_xx\,P(x\mid y)$$

**Hypergeometric** (draw $n$ without replacement from $N$ containing $K$ successes):
$$P(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn},\qquad\text{mean}=\frac{nK}N$$

## Diagrams

{{fig:normal|Area under the standard normal curve within one, two and three standard deviations.}}

{{fig:scatter|What the correlation coefficient looks like.}}

## Comparison table

| Distribution | Function | Mean | Variance | Models |
|---|---|---|---|---|
| Binomial $(n,p)$ | $^nC_kp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ | successes in fixed trials |
| Poisson $(\lambda)$ | $e^{-\lambda}\lambda^k/k!$ | $\lambda$ | $\lambda$ | rare events per interval |
| Uniform $[a,b]$ | $1/(b-a)$ | $(a+b)/2$ | $(b-a)^2/12$ | quantisation error |
| Exponential $(\lambda)$ | $\lambda e^{-\lambda x}$, $x\ge0$ | $1/\lambda$ | $1/\lambda^2$ | time between failures |
| Normal $(\mu,\sigma^2)$ | $\dfrac{e^{-(x-\mu)^2/2\sigma^2}}{\sigma\sqrt{2\pi}}$ | $\mu$ | $\sigma^2$ | noise, random error |

## Scaling table

| Change | Mean | Variance | Standard deviation |
|---|---|---|---|
| add $b$ | $+b$ | same | same |
| multiply by $a$ | $\times a$ | $\times a^2$ | $\times\lvert a\rvert$ |
| sum of $n$ independent copies | $\times n$ | $\times n$ | $\times\sqrt n$ |
| average of $n$ independent copies | same | $\times1/n$ | $\times1/\sqrt n$ |

## Worked numericals

**1.** <span class="tag">GATE</span> Practice (NAT). Machines A and B make 60% and 40% of items with 2% and 5% defective. A defective item is found. Probability it came from B?

:::answer
$\dfrac{0.4\times0.05}{0.6\times0.02+0.4\times0.05}=\dfrac{0.020}{0.032}=0.625$.
:::

**2.** <span class="tag">GATE</span> Practice (NAT). A fair coin is tossed 5 times. Probability of at least 4 heads?

:::answer
$(5+1)/32=0.1875$.
:::

**3.** <span class="tag">PSC / KSEB</span> Practice. Faults occur as Poisson with mean 2 a month. Probability of none in a month, and of at most 1?

:::answer
$e^{-2}=0.135$; $3e^{-2}=0.406$.
:::

**4.** <span class="tag">GATE</span> Practice (NAT). Relay life is exponential with mean 1000 h. Probability it lasts beyond 1500 h given it has already run 500 h?

:::answer
Memoryless: $P(X>1000)=e^{-1}=0.368$.
:::

**5.** <span class="tag">IES</span> Practice. Resistors are normal with mean 100 Ω and $\sigma=2$ Ω. Fraction within 96–104 Ω?

:::answer
$\pm2\sigma$: 95.45%.
:::

**6.** <span class="tag">GATE</span> Practice (NAT). $X$ is uniform on $[0,6]$. Find $E[X^2]$.

:::answer
$\operatorname{Var}=3$, mean 3, so $E[X^2]=12$.
:::

**7.** <span class="tag">GATE</span> Practice. Fit a line to $(1,2),(2,3),(3,5),(4,6)$ and find $r$.

:::answer
$\bar x=2.5$, $\bar y=4$, $S_{xy}=7$, $S_{xx}=5$, $S_{yy}=10$. $y=0.5+1.4x$, $r=7/\sqrt{50}=0.990$.
:::

**8.** <span class="tag">ISRO</span> Practice. Regression slopes are $b_{yx}=0.8$ and $b_{xy}=0.45$. Find $r$.

:::answer
$r=+\sqrt{0.36}=0.6$.
:::

**9.** <span class="tag">GATE</span> Practice (NAT). Two dice. Probability the sum is 7 given that at least one shows 3?

:::answer
11 outcomes have a 3; two of them, (3,4) and (4,3), sum to 7: $2/11=0.182$.
:::

## Concept questions

**Why can two exclusive events not be independent (if both are possible)?**

:::answer
If one happens the other cannot, so knowing one changes the probability of the other completely.
:::

**Why divide by $n-1$ in the sample variance?**

:::answer
Deviations are taken from the sample mean, which was fitted to the same data, so they are a little too small. One degree of freedom is used up.
:::

**Why does averaging reduce noise only as $\sqrt n$?**

:::answer
Independent errors add in variance, not in amplitude.
:::

**Why is quantisation error variance $\Delta^2/12$?**

:::answer
The error is taken as uniform over one step of width $\Delta$, and a uniform variable has variance width²/12.
:::
