title: Taylor series and where they work
stage: Taylor series and beyond
short: The sine is covered completely, another curve only up to one
terms: power series; interval of convergence
also: Maclaurin series; radius of convergence
book: II, §4.13–4.21

The graph of $\frac1{1+x^2}$ is a quiet smooth hill without breaks and corners. But the Taylor polynomials built at its top fly off to infinity beyond the point $x=1$, however many powers we take. Nothing happens on the graph itself at this place.

## An infinite polynomial

Let us continue the Taylor polynomial without end.

::: def Taylor series
$$\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n$$
It equals $f(x)$ at the points where the remainder from lesson {{taylor-polynomial}} tends to zero.
:::

::: try Cover the sine
Increase $N$. The polynomial holds on to the sine farther and farther and sooner or later covers any wave. The factorial in the denominator overtakes any power of $x$.
:::

::: try A wall at one
Here the terms $1-x^2+x^4-\dots$ form a geometric series with $q=-x^2$. It converges for $|x|<1$ and does not for $|x|>1$. The larger $N$ is, the tighter the polynomial fits inside and the steeper it flies off at the wall.
:::

## The radius of convergence

::: def Radius of convergence
For every power series $\sum c_n(x-a)^n$ there is a number $R$, from $0$ to $\infty$: for $|x-a|<R$ the series converges absolutely, for $|x-a|>R$ it diverges. At the ends of the interval of convergence anything can happen.
:::

$R$ is found by the ratio test from lesson {{convergence}}.

::: example Example: a radius
**Given.** $\displaystyle\sum_{n=1}^\infty\frac{x^n}n$.

**Step 1.** $\left|\dfrac{a_{n+1}}{a_n}\right|=|x|\cdot\dfrac n{n+1}\to|x|$.

**Step 2.** It converges for $|x|<1$, so $R=1$.

**Step 3.** The ends: for $x=1$ it is the harmonic series, it diverges. For $x=-1$ the signs alternate, it converges.

**Answer:** $\boxed{-1\le x<1}$
:::

Why is the radius for $\frac1{1+x^2}$ exactly $1$? The denominator is zero at $x=\pm i$, and these points lie at the distance $1$ from zero, only in the complex plane. They cannot be seen on the real axis, but the series feels them. The course “Contour” tells about this in detail.

::: def Basic series
$$e^x=\sum_{n=0}^\infty\frac{x^n}{n!},\qquad R=\infty$$
$$\sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!},\qquad R=\infty$$
$$\cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!},\qquad R=\infty$$
$$\frac1{1-x}=\sum_{n=0}^\infty x^n,\qquad R=1$$
$$\ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}n,\qquad R=1$$
:::

::: guess A function the series does not see
For the function $f(x)=e^{-1/x^2}$, $f(0)=0$, all the derivatives at zero are zero. What is the sum of its Taylor series?
---
Zero for every $x$, although the function itself is zero only at one point. The series converges, but to another function. So convergence alone is not enough, the remainder has to be checked.
:::

## Treat it like a polynomial

::: def Differentiating and integrating term by term
Inside the interval of convergence a power series can be differentiated and integrated term by term. The radius does not change.
:::

This is how the series for the logarithm comes from the geometric one: integrate $\frac1{1+x}=1-x+x^2-\dots$ and find $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots$ For $x=1$ this is the sum $\ln2$ from the previous lessons. At the very end of the interval the equality is true too, but this is a separate theorem of Abel.

::: example Example: an integral without an antiderivative
**Given.** $\displaystyle\int_0^1e^{-x^2}\,dx$. In lesson {{antiderivative}} it turned out that there is no formula.

**Step 1.** Put $-x^2$ into the series of the exponential function: $e^{-x^2}=1-x^2+\dfrac{x^4}{2!}-\dfrac{x^6}{3!}+\dots$

**Step 2.** Integrate: $1-\dfrac13+\dfrac1{5\cdot2!}-\dfrac1{7\cdot3!}+\dfrac1{9\cdot4!}-\dfrac1{11\cdot5!}+\dots$

**Answer:** six terms give $\boxed{0.7467}$, the exact value is $0.7468$.
:::

## Problems

::: input Find the radius of convergence of $\displaystyle\sum_{n=0}^\infty\frac{x^n}{3^n}$.
wrong: The ratio of the terms is $\frac{|x|}3$. For which $x$ is it less than $1$?
wrong: That is the radius for $\sum x^n$ without denominators.
hint: A geometric series with $q=\frac x3$.

$\frac{|x|}3<1$ for $|x|<3$.
:::

::: input Find $\displaystyle\sum_{n=0}^\infty\frac{2^n}{n!}$.
wrong: That would be so with ones in the numerators.
wrong: The two is raised to the power $n$, it cannot be taken out as a factor.
hint: This is the series of the exponential function at $x=2$.

$e^x$ at $x=2$.
:::

::: input What is the coefficient of $x^6$ in the series for $e^{-x^2}$?
wrong: The minus is cubed and stays.
wrong: The power $x^6$ appears for $n=3$, not for $n=6$.
hint: $\dfrac{(-x^2)^3}{3!}$.

$\dfrac{-x^6}6$.
:::

::: quiz The series $\sum c_nx^n$ converges at $x=3$. What happens at $x=-2$?
- [x] It converges :: Since the series converges at $3$, the radius is at least $3$, and $|-2|<3$.
- [ ] It diverges, the number is negative :: The sign does not matter, the distance to the center does.
- [ ] Nothing can be said :: Nothing could be said about $x=-3$: it may be an end of the interval.
:::

::: do Move the wall away
The polynomial flies off where the radius of convergence ends. Choose $k$ so that the radius becomes $2$. Which place of the graph of $f$ is at the same distance to the left?
:::
