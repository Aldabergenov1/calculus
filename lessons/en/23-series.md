title: The sum of a series
stage: Taylor series and beyond
short: How to add infinitely many numbers
terms: partial sum; harmonic series
also: geometric series; geometric progression
book: II, §4.1–4.2

What is $0.999\dots$ equal to? It is an infinite sum $\frac9{10}+\frac9{100}+\frac9{1000}+\dots$ Infinitely many numbers cannot be added one by one. But we can keep adding and see where the result goes: $0.9$, $0.99$, $0.999$. It goes to $1$, and we say that the sum equals $1$. Not “almost” but exactly, because this is how the sum is defined.

## Partial sums

::: def The sum of a series
For numbers $a_1,a_2,a_3,\dots$ make the partial sums $S_n=a_1+a_2+\dots+a_n$. If $S_n\to S$, the series converges and
$$\sum_{n=1}^\infty a_n=S.$$
If there is no limit or it is infinite, the series diverges.
:::

There is little new here: it is the limit of a sequence from lesson {{sequence}}. The terms of this sequence simply accumulate, like the area under a graph.

::: def The sum of a geometric series
$$1+q+q^2+q^3+\dots=\frac1{1-q}\quad\text{for }|q|<1.$$
For $|q|\ge1$ the series diverges.
:::

::: more Where the formula comes from
Denote $S_n=1+q+\dots+q^{n-1}$. Then $qS_n=q+q^2+\dots+q^n$, and after subtraction almost everything cancels: $(1-q)S_n=1-q^n$. So
$$S_n=\frac{1-q^n}{1-q},$$
and $q^n\to0$ exactly when $|q|<1$.
:::

::: try Walk to the limit
Every point is the sum with one more term. For $q=0.5$ the points quickly settle at the height $2$. Bring $q$ closer to one: the limit goes up, and it takes longer and longer to reach it. For negative $q$ the points jump around the limit. And what happens beyond $-1$?
:::

::: example Example: a repeating decimal
**Given.** Write $0.272727\dots$ as a fraction.

**Step 1.** It is $\frac{27}{100}+\frac{27}{100^2}+\dots=\frac{27}{100}\left(1+q+q^2+\dots\right)$ with $q=\frac1{100}$.

**Step 2.** $\dfrac{27}{100}\cdot\dfrac1{1-\frac1{100}}=\dfrac{27}{99}$.

**Answer:** $\boxed{\dfrac3{11}}$
:::

## The terms vanish and the sum grows

If a series converges, its terms must tend to zero: $a_n=S_n-S_{n-1}\to S-S=0$. Is this enough?

::: guess The harmonic series
Does $1+\frac12+\frac13+\frac14+\dots$ converge? Its terms do vanish.
---
It diverges. Group the terms: $\frac13+\frac14>\frac12$, the next four fractions together are more than $\frac12$, and so are the next eight. There are infinitely many halves, and the sum will exceed any number.
:::

::: try A very slow climb
The points of the harmonic series go along the graph of $\ln x$, a little above it. The logarithm grows without bound, and the sum goes with it. But how slowly: move $N$ to $2000$, and the sum barely passes $8$. To reach $20$ one needs more than $272$ million terms.
:::

::: def A necessary condition for convergence
If $a_n$ does not tend to zero, the series diverges. If it does, nothing is guaranteed yet.
:::

::: def Operations with series
Convergent series can be added term by term and multiplied by a number. If a finite number of terms is removed or added, the sum changes, but convergence does not.
:::

## Problems

::: input Find $\displaystyle\sum_{n=0}^\infty\left(\frac23\right)^n$.
wrong: That would be so without the first term. Here we start from $n=0$.
wrong: $1-\frac23=\frac13$, not $\frac23$.
hint: $\dfrac1{1-q}$.

$\dfrac1{1-\frac23}=3$.
:::

::: input Find $\displaystyle\sum_{n=1}^\infty\frac1{n(n+1)}$. Notice that $\frac1{n(n+1)}=\frac1n-\frac1{n+1}$.
wrong: That is only the first term.
wrong: It is the terms that tend to zero, not the sum.
hint: Write out $S_3$, almost everything cancels.

$S_n=1-\frac1{n+1}\to1$.
:::

::: input A ball falls from the height of $1$ m and each time bounces to $\frac34$ of the previous height. What distance will it cover before it stops, in meters?
wrong: That is only the way down.
wrong: The first time the ball only falls, it did not rise before that.
hint: $1+2\left(\frac34+\frac9{16}+\dots\right)$.

$1+2\cdot\dfrac{3/4}{1-3/4}=1+6=7$.
:::

::: quiz It is known that $a_n\to0$. What can be said about the series $\sum a_n$?
- [ ] It converges :: The harmonic series shows that this is not so.
- [x] Nothing yet :: We need to know how fast the terms vanish. This is the next lesson.
- [ ] Its sum is zero :: It is the terms that go to zero. Meanwhile the partial sums accumulate.
:::

::: do The sum is four
Choose $q$ so that the sum of the geometric series equals $4$. Check with the formula.
:::
