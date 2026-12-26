title: Sequences
stage: Functions and limits
short: A band, a number and the constant e
terms: recursive sequence; bounded sequence
also: limit of a sequence; the number e; epsilon
book: I, §2.1, 2.7

A bank pays $100\,\%$ a year. One dollar turns into two. If it pays $50\,\%$ every half a year, you get $1.5^2=2.25$. Every month: $2.61$. Every day: $2.71$. Can one get rich by adding interest every second?

## A band and a number

::: def Sequence
A function whose inputs are the numbers $1,2,3,\dots$ Its values are written with an index: $a_1,a_2,a_3,\dots$
:::

On a graph these are separate points: the number is horizontal, the value vertical.

::: try Make the band narrower
The points $1+\frac{(-1)^n}n$ jump around one. Filled points lie in the band, hollow ones are outside. The slider $\varepsilon$ (read “epsilon”) is half of the width of the band. Under the row `band` you see the number from which all the points are inside: for $\varepsilon=0.3$ it is $4$, for $\varepsilon=0.1$ already $11$. Make the band narrower and watch it grow.
:::

Let us say it in words. Draw a band of any width around the height $L$, be it as thin as a hair. If from some number on all the points stay inside, then $L$ is the limit. It is a game: an opponent chooses the band, you choose the number. There is a limit if you can cope with any band.

It remains to write the same in symbols. A point is inside the band when its distance to $L$ is less than $\varepsilon$, that is $|a_n-L|<\varepsilon$. The number from which this is true is called $N$. And $n\to\infty$ means that the numbers grow without stopping.

::: def Limit of a sequence
$\displaystyle\lim_{n\to\infty}a_n=L$ if for every $\varepsilon>0$ there is a number $N$ from which on
$$|a_n-L|<\varepsilon.$$
:::

For example, $a_n=\frac1n$ has the limit $0$. The opponent says $\varepsilon=0.01$, you answer $N=101$: all the terms from $\frac1{101}$ on are less than $0.01$. To $\varepsilon=0.001$ you answer $N=1001$.

::: guess Half of the points
In the sequence $1,\ \frac12,\ 1,\ \frac13,\ 1,\ \frac14,\dots$ infinitely many terms are equal to $1$. Is it true that its limit is $1$?
---
No. The fractions do not get into the band $\varepsilon=0.1$ around one, however long you wait. Infinitely many points inside are not enough: only a finite number may remain outside.
:::

::: def Arithmetic of limits
If $a_n\to A$ and $b_n\to B$, then $a_n+b_n\to A+B$, $\ a_nb_n\to AB$, and for $B\ne0$ also $\dfrac{a_n}{b_n}\to\dfrac AB$.
:::

::: example Example: a ratio of polynomials
**Given.** $\displaystyle\lim_{n\to\infty}\frac{3n^2-n}{2n^2+5}$. Both the top and the bottom go to infinity.

**Step 1.** Divide both by $n^2$: $\dfrac{3-\frac1n}{2+\frac5{n^2}}$.

**Step 2.** The fractions $\frac1n$ and $\frac5{n^2}$ tend to zero.

**Answer:** $\boxed{\dfrac32}$
:::

## A limit not known in advance

The definition needs $L$. What if we do not know it? Sometimes behavior is enough.

::: def Limit of a monotone sequence
An increasing sequence bounded above has a limit. So does a decreasing one bounded below.
:::

The points go up and the ceiling does not let them through, so they gather at some height. On a line without holes such a height exists; among rational numbers alone it might be missing.

::: try Interest on interest
With $n$ payments a year the deposit is $\left(1+\frac1n\right)^n$. The points grow, but more and more slowly. For $n=60$ the deposit is $2.696$, and the band stands around the number $2.718\dots$
:::

You will not get rich: even with interest every second the deposit does not reach $2.72$.

::: def The number e
$$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n=2.71828\dots$$
:::

::: more Why the limit exists
Expand by the binomial formula:
$$\left(1+\frac1n\right)^n=1+1+\frac1{2!}\left(1-\frac1n\right)+\frac1{3!}\left(1-\frac1n\right)\left(1-\frac2n\right)+\dots$$
As $n$ grows, every bracket increases and there are more terms, so the sequence is increasing.

Replace the brackets by ones and $k!$ by the smaller number $2^{k-1}$. The sum can only grow:
$$\left(1+\frac1n\right)^n<1+1+\frac12+\frac14+\frac18+\dots=3.$$
It increases and does not reach $3$, so there is a limit.
:::

## The next term from the previous one

A sequence in which a term is computed from the previous one is called recursive. This is how a calculator extracts roots.

::: try The square root of two
Take a guess $c$ and replace it by the mean of $c$ and $\frac2c$. Then repeat with the result. Starting from $c=4$, we get into the band $\varepsilon=0.01$ already at the fourth term. Try an absurd guess such as $0.2$.
:::

If there is a limit $L$, then as $n\to\infty$ the equality $a_{n+1}=\frac12\left(a_n+\frac2{a_n}\right)$ turns into $L=\frac12\left(L+\frac2L\right)$, hence $L^2=2$. And it exists because from the second term on the sequence does not increase and does not go below $\sqrt2$.

## Problems

::: input Find $\displaystyle\lim_{n\to\infty}\frac{6n^2-n}{3n^2+4}$.
wrong: The highest powers above and below are the same, neither wins.
wrong: That is the first term, $n=1$.
hint: Divide the top and the bottom by $n^2$.

$\dfrac{6-\frac1n}{3+\frac4{n^2}}\to\dfrac63=2$.
:::

::: input Find $\displaystyle\lim_{n\to\infty}\left(1+\frac1n\right)^{3n}$.
wrong: The exponent is three times larger than in the definition.
wrong: The three is in the exponent, it is not a factor.
wrong: The base tends to $1$, but meanwhile the exponent grows without bound.
hint: $\left(\left(1+\frac1n\right)^n\right)^3$.

Inside the brackets is $e$, outside is a cube.
:::

::: input $a_n=3+\frac1n$, $\varepsilon=0.01$. From which number $N$ on do all the terms lie in the band $|a_n-3|<\varepsilon$?
wrong: For $n=100$ the deviation is exactly $0.01$, and it must be strictly less.
hint: Solve $\frac1n<0.01$.

$\frac1n<0.01$ for $n>100$.
:::

::: quiz A sequence is increasing, and all its terms are less than $5$. What can be said?
- [ ] Its limit is $5$ :: It might stop earlier: the limit of $4-\frac1n$ is $4$.
- [x] There is a limit, and it is at most $5$ :: Growth and a ceiling give a limit, and it cannot pass through the ceiling.
- [ ] There may be no limit :: An increasing sequence under a ceiling has nowhere to go.
:::

::: do Tune the limit
Every term is half of the previous one plus $c$. Choose $c$ so that the limit equals $3$. First try to guess it from the equation $L=\frac L2+c$.
:::
