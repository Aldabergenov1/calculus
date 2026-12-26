title: The exponential function and the logarithm
stage: Functions and limits
short: Growth that overtakes any power
terms: base; natural logarithm; doubling time
also: exponential function; properties of logarithms
book: I, §1.8, 2.8

Take a sheet of paper $0.1$ mm thick and fold it in half. Then again. If you managed to do this $42$ times, the stack would reach the Moon: $2^{42}\cdot0.1$ mm is almost $440$ thousand kilometers.

## Equal steps, equal factors

::: def Exponential function
$f(x)=a^x$, where $a>0$ and $a\ne1$. The number $a$ is called the base. The main property: $a^{x+y}=a^x\cdot a^y$.
:::

The property shows how it grows. Every time $x$ increases by $1$, the value is multiplied by $a$, wherever we stand. A straight line gains the same number at each step, while here the gain itself grows.

The power $x^n$ behaves differently. On the way from $x$ to $x+1$ it is multiplied by $\left(1+\frac1x\right)^n$, and for large $x$ this factor is almost $1$. That is why a power loses the long race.

::: try A race against the exponential function
Here is the ratio $\dfrac{x^n}{2^x}$. Increase $n$: the hump gets higher and moves to the right, for $n=4$ its height is already about $20$. But after the hump the graph always comes down to zero.
:::

::: def The exponential function against a power
If $a>1$, then for any $n$
The arrow reads “tends to”: the farther $x$ goes to the right, the closer the fraction is to zero, as close as you like.
$$\frac{x^n}{a^x}\to0\quad\text{as }x\to+\infty.$$
:::

::: guess A million against one percent
Which is larger in the end: $x^{1000000}$ or $1.01^x$?
---
$1.01^x$. You will have to wait long, until $x$ is in the billions, but after that the power falls behind forever.
:::

## The reverse question

How many times should the sheet be folded to make a stack $1$ meter thick? Now the result is known, and we look for the exponent.

::: def Logarithm
$\log_a y$ is the exponent to which $a$ must be raised to get $y$:
$$a^{\log_a y}=y,\qquad \log_a(a^x)=x.$$
It is defined only for $y>0$. It turns multiplication into addition: $\log_a(uv)=\log_a u+\log_a v$.
:::

::: try A mirror
Drag the point along the graph of $2^x$. The other end of the segment always lies on the graph of the logarithm, where the input and the output have changed places. So the graphs are reflections of each other in the line $y=x$.
:::

The exponential function shoots up, so the logarithm crawls. To raise it by one, the argument has to be doubled.

## The number e

Any base will do. In calculus it is almost always $e\approx2.718$. Where it comes from is seen in lesson {{sequence}}, and why it is convenient will become clear together with derivatives.

::: def Natural logarithm
$\ln x=\log_e x$. Any base can be written through it:
$$a^x=e^{x\ln a},\qquad \log_a y=\frac{\ln y}{\ln a}.$$
:::

::: example Example: doubling time
**Given.** A deposit grows by $10\,\%$ a year. When will it double?

**Step 1.** In $t$ years it will grow $1.1^t$ times. We need $1.1^t=2$.

**Step 2.** Take logarithms: $t\ln1.1=\ln2$.

**Answer:** $\boxed{t=\dfrac{\ln2}{\ln1.1}\approx7.27}$ years. The size of the deposit was not needed.
:::

## Problems

::: input Find $\log_2(8\sqrt2)$.
wrong: The exponents are added, not multiplied.
wrong: $\sqrt2$ is the power $\frac12$, not $1$.
hint: Write both factors as powers of two.

$8\sqrt2=2^3\cdot2^{1/2}=2^{7/2}$.
:::

::: input Every $5$ hours the amount of a substance halves. In how many hours will one fifth of it be left?
wrong: That would be so if the same amount disappeared every hour.
wrong: The fraction is upside down. Not even a half would be gone by that time.
hint: Solve $2^{-t/5}=\frac15$.

$\frac t5\ln2=\ln5$, hence $t=\dfrac{5\ln5}{\ln2}\approx11.6$.
:::

::: quiz What does $\dfrac{x^{100}}{1.01^x}$ tend to as $x\to+\infty$?
- [ ] It grows without bound :: At first it looks so, but the factor of the power per step tends to $1$.
- [ ] To some positive number :: At every step the ratio is divided by almost $1.01$, and this never stops.
- [x] To zero :: An exponential function with a base greater than $1$ overtakes any power.
:::

::: do Guess the base
Choose $a$ so that the graph passes through the point $P$. Also find the point through which it passes for every $a$.
:::
