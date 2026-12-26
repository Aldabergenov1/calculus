title: The Taylor polynomial
stage: Taylor series and beyond
short: A line, a parabola and so on stick to the graph
terms: factorial; remainder
also: Taylor formula; Maclaurin polynomial; Lagrange remainder
book: I, §4.6–4.7

All computation on a processor rests on addition and multiplication. The sine has to be reduced to them too. And a polynomial can be made of addition and multiplication. So we need a polynomial that cannot be told from the sine.

## From a tangent to a parabola

In lesson {{linear}} a curve near a point was replaced by its tangent. They have the same value and the same slope. Let us add the same curving, that is, the second derivative, then the third one. With every power the polynomial sticks to the graph more firmly.

::: try A polynomial instead of the exponential function
For $N=1$ it is the tangent $1+x$, for $N=2$ the parabola $1+x+\frac{x^2}2$. Add powers. Near zero the graphs merge at once, and with every step the merging spreads in both directions.
:::

::: def Taylor polynomial
$$T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$$
The first terms are $f(a)+f'(a)(x-a)+\dfrac{f''(a)}{2!}(x-a)^2+\dots$
At the point $a$ the values and the first $n$ derivatives of $T_n$ and $f$ coincide. Here $n!=1\cdot2\cdots n$ is the factorial, $0!=1$.
:::

Where do the factorials come from? If we differentiate $c\,(x-a)^k$ exactly $k$ times, $c\cdot k!$ is left. To get $f^{(k)}(a)$, the coefficient has to be $\frac{f^{(k)}(a)}{k!}$.

::: def Taylor polynomials at zero
- $e^x\approx1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+\dots$
- $\sin x\approx x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\dots$
- $\cos x\approx1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\dots$
:::

The sine has no even powers: it is an odd function, and all its even derivatives are zero at zero.

::: guess A polynomial of a polynomial
What is the Taylor polynomial of the third degree for $x^3-2x+5$ at $a=0$? And at $a=1$?
---
The function itself in both cases. In the second case the same function is written in powers of $x-1$: $4+(x-1)+3(x-1)^2+(x-1)^3$.
:::

## How far it can be trusted

Near the point $a$ the error is small even compared with the last power: $f(x)=T_n(x)+o((x-a)^n)$, see lesson {{lhopital}}. But to use the formula we need an estimate in numbers.

::: def The remainder in Lagrange’s form
If $f$ has $n+1$ derivatives, then for some point $c$ between $a$ and $x$
$$f(x)-T_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}.$$
:::

For $n=0$ this is the mean value theorem from lesson {{mean-value}}. The remainder looks like the next term, only the derivative is taken at an unknown point $c$. Usually it can be estimated from above.

::: more Proof
Fix $x$ and choose a number $K$ so that $f(x)-T_n(x)=K(x-a)^{n+1}$. Consider
$$\varphi(t)=f(t)-T_n(t)-K(t-a)^{n+1}.$$
It is zero at $t=a$ and $t=x$. By Rolle’s theorem $\varphi'=0$ somewhere between them. But $\varphi'(a)=0$ too, so still closer to $a$ there is a zero of $\varphi''$. Repeating this $n+1$ times, we get a point $c$ where $\varphi^{(n+1)}(c)=0$. And $\varphi^{(n+1)}(c)=f^{(n+1)}(c)-K(n+1)!$, which gives $K$.
:::

::: example Example: the number e by hand
**Given.** $e\approx1+1+\frac1{2!}+\dots+\frac1{7!}$. What is the error?

**Step 1.** $f=e^x$, $a=0$, $x=1$, $n=7$. All the derivatives are $e^x$.

**Step 2.** The remainder is $\dfrac{e^c}{8!}$, where $0<c<1$, so $e^c<3$.

**Answer:** the error is less than $\dfrac3{40320}$, that is, $\boxed{0.000075}$. Eight terms give $2.71825$ against $2.71828$.
:::

::: try The sine piece by piece
The last row shows the error at the point $c$. For $c=3$, $N=5$ is enough to make it less than $0.001$. Move $c$ farther, and more terms will be needed.
:::

## Problems

::: input Enter the Taylor polynomial of the second degree for $\cos x$ at $a=0$.
wrong: The second derivative has to be divided by $2!$.
wrong: The sign: $(\cos x)''=-\cos x$.
hint: $f(0)=1$, $f'(0)=0$, $f''(0)=-1$.

$1+0\cdot x-\dfrac{x^2}2$.
:::

::: input What is the coefficient of $x^3$ in the Taylor polynomial of $e^{2x}$ at zero?
wrong: That is the third derivative. It is divided by $3!$.
wrong: That is the coefficient for $e^x$. Here every differentiation gives a factor $2$.
wrong: The two is cubed together with $x$.
hint: Put $2x$ into the series for $e^x$.

$\dfrac{(2x)^3}{3!}=\dfrac{8x^3}6$.
:::

::: input Enter the Taylor polynomial of the second degree for $\ln(1+x)$ at zero.
wrong: The second derivative at zero is $-1$, it has to be divided by $2!$.
wrong: The logarithm is curved like a dome, the parabola has to bend down.
hint: $f'=\dfrac1{1+x}$, $f''=-\dfrac1{(1+x)^2}$.

$0+x-\dfrac{x^2}2$.
:::

::: quiz $f(0)=2$, $f'(0)=0$, $f''(0)=-6$. What does $f$ look like near zero?
- [ ] Like $2-6x^2$ :: The coefficient of $x^2$ is $\frac{f''(0)}2$.
- [x] Like $2-3x^2$, with a maximum at zero :: The Taylor polynomial explains the second derivative test: the parabola opens down.
- [ ] Like $2+3x^2$, with a minimum at zero :: The sign of the second derivative is negative.
:::

::: do Choose the curving
The parabola already has the right height and the right slope. Choose $b$ so that it fits the exponential curve most tightly. Check: the last row should tend to zero together with $h$.
:::
