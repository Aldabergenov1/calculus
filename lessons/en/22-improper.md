title: An infinite figure
stage: Techniques and applications
short: When an infinitely long region has a finite area
terms: convergence; divergence
also: improper integral; comparison test
book: I, §11.7

Imagine a fence that goes to the right without end but gets lower and lower. Is one can of paint enough for it? It depends on how fast it gets lower. For $\frac1{x^2}$ it is enough, for $\frac1x$ no can is.

## The right edge goes away

::: def Improper integral
$$\int_a^\infty f(x)\,dx=\lim_{b\to\infty}\int_a^bf(x)\,dx$$
If the limit exists and is finite, the integral converges. If not, it diverges.
:::

We compute the area up to an ordinary edge $b$ and then move the edge away. No new definition of area is needed for that. The question of convergence or divergence is a question about one limit.

::: try Will the area stop
Drag the edge to the right. For $p=2$ the lower graph quickly reaches the height $1$ and then hardly grows. Set $p=1$ and repeat: by $b=20$ the area is already $3$, and it keeps crawling up. The tails can hardly be told apart by eye, but their fates are different.
:::

::: example Example: two similar fences
**Given.** $\displaystyle\int_1^\infty\frac{dx}{x^2}$ and $\displaystyle\int_1^\infty\frac{dx}x$.

**Step 1.** $\displaystyle\int_1^b\frac{dx}{x^2}=1-\frac1b\to1$.

**Step 2.** $\displaystyle\int_1^b\frac{dx}x=\ln b\to\infty$.

**Answer:** the first one $\boxed{\text{converges to }1}$, the second one diverges.
:::

::: def The integral of a power at infinity
$$\int_1^\infty\frac{dx}{x^p}=\frac1{p-1}\ \text{ for }p>1,\qquad\text{for }p\le1\ \text{ it diverges}.$$
:::

## A wall instead of a tail

It can be the other way round: the interval is finite, and the function goes up without bound. The recipe is the same: step back from the dangerous point and then approach it.

::: try Come up to the wall
Here is $\dfrac1{\sqrt x}$, infinite at zero. Move $a$ to zero and watch the area: $\displaystyle\int_a^1\frac{dx}{\sqrt x}=2-2\sqrt a$, and the limit is $2$. Replace the root by $x$, and the area will grow without end.
:::

At a wall the roles change: $\displaystyle\int_0^1\frac{dx}{x^p}$ converges for $p<1$. At infinity a fast descent is needed, at a wall a slow rise.

If the dangerous point is inside the interval, cut the interval there and check both halves separately. This is the trap from lesson {{fundamental}}: for $\frac1{x^2}$ on $[-1,1]$ both halves diverge.

## Compare with a known one

Often there is no antiderivative, but we need to know whether the integral converges.

::: def Comparison test for integrals
Let $0\le f(x)\le g(x)$ for $x\ge a$. If $\displaystyle\int_a^\infty g$ converges, then $\displaystyle\int_a^\infty f$ converges too. If $\displaystyle\int_a^\infty f$ diverges, then $\displaystyle\int_a^\infty g$ diverges too.
:::

The accumulated area grows and cannot pass through a ceiling, so it has a limit. For example, $e^{-x^2}\le e^{-x}$ for $x\ge1$, and $\displaystyle\int_1^\infty e^{-x}\,dx=\frac1e$. That is why the curve from lesson {{antiderivative}} comes to a constant height.

::: guess A horn that cannot be painted
The graph of $\frac1x$ for $x\ge1$ is turned around the axis. The area under the graph is infinite. And the volume?
---
Finite: $\displaystyle\pi\int_1^\infty\frac{dx}{x^2}=\pi$. The horn can be filled with paint although the area of its lengthwise section is infinite. The explanation is that real paint has a thickness, and it will not fill the narrow far end of the horn.
:::

::: try The horn
Make the horn longer. The volume is $\pi\left(1-\frac1b\right)$, and it does not reach $\pi\approx3.14$ for any length.
:::

## Problems

::: input Find $\displaystyle\int_1^\infty\frac{dx}{x^3}$.
wrong: The area under a positive function cannot be negative. The antiderivative is $-\frac1{2x^2}$, and its value at $x=1$ is subtracted from the limit.
wrong: Integration raises the exponent by one: $-3+1=-2$.
hint: $\dfrac1{p-1}$.

$0-\left(-\frac12\right)=\frac12$.
:::

::: input Find $\displaystyle\int_0^\infty e^{-4x}\,dx$.
wrong: Integration divides by $k$, it does not multiply.
wrong: That is the answer for $e^{-x}$. Here the descent is four times faster.
hint: An antiderivative is $-\frac14e^{-4x}$.

$0-\left(-\frac14\right)=\frac14$.
:::

::: input Find $\displaystyle\int_0^1\frac{dx}{\sqrt[3]x}$.
wrong: That is $\int_0^1\sqrt[3]x\,dx$. The root is in the denominator.
wrong: You have to divide by the exponent $\frac23$, not multiply.
hint: An antiderivative of $x^{-1/3}$ is $\frac32x^{2/3}$.

$\frac32\cdot1-0$.
:::

::: quiz $f(x)>0$ and $f(x)\to0$ as $x\to\infty$. Does $\displaystyle\int_1^\infty f(x)\,dx$ converge?
- [ ] Yes, the tail disappears :: The tail of $\frac1x$ disappears too, and the area is infinite.
- [x] Not necessarily :: What matters is how fast $f$ tends to zero. $\frac1x$ is too slow, $\frac1{x^2}$ is fast enough.
- [ ] No, the region is infinite :: The region of $\frac1{x^2}$ is infinite too, and its area is $1$.
:::

::: do The area is exactly two
Choose $p$ for which the whole infinite figure has the area $2$. The third row shows the limit, the second one the area up to $x=22$. Notice how much is still left in the tail.
:::
