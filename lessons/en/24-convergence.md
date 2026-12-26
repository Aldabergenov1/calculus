title: When a series converges
stage: Taylor series and beyond
short: Tests for convergence and a sum that depends on the order
terms: absolute convergence; conditional convergence
also: convergence tests; ratio test; Leibniz test; integral test
book: II, §4.3–4.8

The sum $1-\frac12+\frac13-\frac14+\dots$ equals $\ln2$. Take the very same numbers in another order: two positive ones, one negative, again two positive ones. The result is $\frac32\ln2$, one and a half times as much. Rearranging the terms has changed the sum. Soon we will see with which series this happens.

## Compare with a known one

Most often the exact sum cannot be found, but one can find out whether it exists.

::: def Comparison test for series
Let $0\le a_n\le b_n$. If $\sum b_n$ converges, then $\sum a_n$ converges too. If $\sum a_n$ diverges, then $\sum b_n$ diverges too.
:::

The reasoning is the same as for infinite figures in lesson {{improper}}: the sums grow, but there is a ceiling.

A series can also be drawn as columns of width $1$ and compared with an area.

::: try Columns under a curve
The columns have the heights $\frac1{2^p},\frac1{3^p},\dots$ and fit under the curve $\frac1{x^p}$. For $p>1$ the area under it is finite, so the sum of the series is finite too. For $p=1$ the area is infinite. But the columns lie below the curve, so one does not yet follow from the other. Try to see how to shift them so that they cover the curve from above.
:::

::: def Integral test
If $f$ is positive and decreasing for $x\ge1$, then the series $\displaystyle\sum_{n=1}^\infty f(n)$ and the integral $\displaystyle\int_1^\infty f(x)\,dx$ either both converge or both diverge.
:::

::: def The series of inverse powers
$$\sum_{n=1}^\infty\frac1{n^p}\ \text{ converges for }p>1\ \text{ and diverges for }p\le1.$$
:::

## Compare with a geometric series

In a geometric series every term is $q$ times the previous one. If the ratio of neighbors in a series tends to a number, the series behaves like a geometric one.

::: def Ratio test
Let $\displaystyle\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|=L$.

- For $L<1$ the series converges.
- For $L>1$ it diverges.
- For $L=1$ the test is silent.
:::

::: example Example: a power against an exponential
**Given.** $\displaystyle\sum_{n=1}^\infty\frac{n^2}{2^n}$.

**Step 1.** $\dfrac{a_{n+1}}{a_n}=\dfrac{(n+1)^2}{n^2}\cdot\dfrac{2^n}{2^{n+1}}=\dfrac12\left(1+\dfrac1n\right)^2$.

**Step 2.** As $n\to\infty$, the ratio tends to $\frac12$.

**Answer:** $\boxed{L=\frac12<1}$, the series converges.
:::

For $\frac1{n^p}$ the ratio always tends to $1$, so the ratio test does not tell them apart. For them there is the integral test.

## Plus and minus in turn

::: def Alternating series test
If $b_n$ decreases and $b_n\to0$, then the series $b_1-b_2+b_3-b_4+\dots$ converges. The error of a partial sum is at most the first dropped term.
:::

::: try Jumps around the limit
Every step is shorter than the previous one and goes the other way. So the points squeeze the limit between them, and it is $\ln2\approx0.693$. Why it is this number will be shown in lesson {{taylor-series}}.
:::

::: def Absolute and conditional convergence
A series $\sum a_n$ converges absolutely if $\sum|a_n|$ converges. Ordinary convergence follows from this. If $\sum a_n$ converges and $\sum|a_n|$ does not, the convergence is conditional.
:::

::: guess Who is afraid of rearrangements
Which series can change its sum when the order of the terms changes: an absolutely or a conditionally convergent one?
---
A conditionally convergent one. Its positive terms add up to infinity, and so do the negative ones, and the limit rests only on their order. Riemann proved that a rearrangement of such a series can give any number. An absolutely convergent series can be added in any order.
:::

::: try The same numbers, another order
The upper points add three terms at a time: $1+\frac13-\frac12$, then $\frac15+\frac17-\frac14$. No number is missed or taken twice, but the limit is $\frac32\ln2\approx1.040$. The lower ones go in the usual order.
:::

## Problems

::: input Find $L$ from the ratio test for the series $\displaystyle\sum\frac{n^3}{5^n}$.
wrong: The fraction is upside down: $5^n$ is in the denominator.
wrong: Only the ratio $\frac{(n+1)^3}{n^3}$ tends to one.
hint: $\dfrac{(n+1)^3}{n^3}\cdot\dfrac15$.

$\left(1+\frac1n\right)^3\cdot\frac15\to\frac15$, the series converges.
:::

::: input By the estimate for alternating series, how many first terms of $1-\frac12+\frac13-\dots$ are needed for the error to be certainly less than $0.01$?
wrong: Then the first dropped term is exactly $\frac1{100}$, and it has to be less.
wrong: Then the dropped term is $\frac1{11}$.
hint: $\dfrac1{N+1}<0.01$.

$N+1>100$, and the least integer is $N=100$.
:::

::: input For which least integer $p$ does the series $\displaystyle\sum\frac1{\sqrt{n^p}}$ converge?
wrong: Then we get $\frac1n$, the harmonic series.
wrong: The exponent of $n$ is $\frac p2$, not $p$.
hint: We need $\frac p2>1$.

$\frac p2>1$ means $p>2$.
:::

::: quiz How does the series $\displaystyle\sum\frac{(-1)^n}{\sqrt n}$ converge?
- [ ] Absolutely :: Without the signs it is $\sum\frac1{n^{1/2}}$, which diverges.
- [x] Conditionally :: It converges by the alternating series test, and the series of absolute values diverges.
- [ ] It does not, it diverges :: The terms decrease to zero and their signs alternate, so the alternating series test works.
:::

::: do The sum is two
The series $\sum n\,q^n$ converges for $|q|<1$ by the ratio test. Choose $q$ for which its sum equals $2$. What is the limit of the ratio of its neighboring terms?
:::
