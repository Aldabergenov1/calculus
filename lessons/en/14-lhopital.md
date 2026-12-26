title: L’Hôpital’s rule and little o
stage: What the derivative tells about a graph
short: Zero over zero is decided by the ratio of slopes
terms: indeterminate form; rate of growth
also: indeterminate forms; one to the infinity; little o
book: I, §2.11, 4.3–4.5

The Marquis de l’Hôpital paid Johann Bernoulli to send him his discoveries. One of them got into the marquis’s textbook of 1696 and has borne his name ever since. The rule is short, and under a magnifying glass it is almost obvious.

## Two lines under the glass

Let $f(a)=g(a)=0$, and we need the limit of $\dfrac{f(x)}{g(x)}$ as $x\to a$. Such an expression is called an indeterminate form. Both graphs pass through one point of the axis. Near it each of them hardly differs from its tangent.

::: try Zoom in on the meeting point
Press Zoom in: under the glass there are two lines with the slopes $2$ and $1$. One is twice as high as the other at whatever distance from zero you measure. Now decrease $h$ and watch the ratio of the functions themselves go to $2$.
:::

If $f(x)\approx f'(a)(x-a)$ and $g(x)\approx g'(a)(x-a)$, the factor $x-a$ cancels, and the ratio of the slopes is left.

::: def L’Hôpital’s rule
Let both functions tend to zero or both to infinity as $x\to a$, and let $g'\ne0$ near $a$. If the limit of the ratio of the derivatives exists, then
$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}.$$
The point $a$ may also be infinity.
:::

::: more Proof for 0/0
Set $f(a)=g(a)=0$. Take $x$ near $a$ and an auxiliary function
$$\varphi(t)=f(t)\,g(x)-g(t)\,f(x).$$
It is zero at $t=a$ and at $t=x$, so by Rolle’s theorem from lesson {{mean-value}} there is a point $c$ between them where $\varphi'(c)=0$:
$$\frac{f(x)}{g(x)}=\frac{f'(c)}{g'(c)}.$$
When $x\to a$, the point $c$ is squeezed between them and tends to $a$ too.
:::

::: example Example: the rule twice
**Given.** $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$.

**Step 1.** This is $\frac00$. The derivatives: $\dfrac{e^x-1}{2x}$.

**Step 2.** Again $\frac00$. Once more: $\dfrac{e^x}2$.

**Answer:** $\boxed{\dfrac12}$
:::

Before every step check that the form is still indeterminate. The top and the bottom are differentiated separately, the quotient rule has nothing to do with it.

## Who grows faster

For $\frac\infty\infty$ the rule compares rates of growth. The logarithm against any power:
$$\lim_{x\to\infty}\frac{\ln x}{x^p}=\lim_{x\to\infty}\frac{1/x}{p\,x^{p-1}}=\lim_{x\to\infty}\frac1{p\,x^p}=0,\qquad p>0.$$

::: try The logarithm gives up
Here is $\dfrac{\ln x}{x^p}$. Decrease $p$: the logarithm holds out longer and longer, and the hump moves to the right, to $x=e^{1/p}$. But then the power wins, however small it is.
:::

The promise from lesson {{exponential}} is checked in the same way. For $\frac{x^n}{a^x}$ with an integer $n$ apply the rule $n$ times: the power on top runs out, and the exponential function at the bottom remains.

::: def Order of growth
As $x\to+\infty$, if $p>0$ and $a>1$:
$$\ln x\ \ll\ x^p\ \ll\ a^x.$$
The sign $\ll$ means that the ratio of the left function to the right one tends to zero.
:::

Other indeterminate forms are first turned into a fraction. For example, $x\ln x$ as $x\to0^+$ is $0\cdot\infty$:
$$x\ln x=\frac{\ln x}{1/x},\qquad\frac{1/x}{-1/x^2}=-x\to0.$$

The power $1^\infty$ is deceptive: the base pulls to one, the exponent speeds up, and it is not clear in advance which is stronger. A logarithm helps.

::: example Example: one to the power of infinity
**Given.** $\displaystyle\lim_{x\to0}(1+2x)^{3/x}$.

**Step 1.** Denote the expression by $y$ and take the logarithm: $\ \ln y=\dfrac{3\ln(1+2x)}x$. This is already $\frac00$.

**Step 2.** By L’Hôpital’s rule: $\ \dfrac{3\cdot\frac2{1+2x}}1\to6$.

**Step 3.** If $\ln y\to6$, then $y\to e^6$.

**Answer:** $\boxed{e^6}$
:::

## Little o

::: def Little o
$f=o(g)$ as $x\to a$ if $\dfrac{f(x)}{g(x)}\to0$. We say that $f$ is negligible compared with $g$.
:::

This notation is a convenient place for what has been dropped. As $x\to0$
$$\sin x=x+o(x),\qquad e^x=1+x+o(x),$$
$$\cos x=1-\frac{x^2}2+o(x^2).$$
The definition of the derivative from lesson {{linear}} also fits in one line: $f(a+h)=f(a)+f'(a)h+o(h)$.

::: guess A large factor
Which is smaller near zero: $x^2$ or $1000x^3$?
---
$1000x^3$. The ratio is $1000x$ and tends to zero. At $x=0.1$ the cubic term is still larger, but for $x<0.001$ it is already smaller, and then it falls behind more and more.
:::

::: try Who disappears first
Increase $k$. The line $y=x$ does not change, the parabola lies down on the axis under the glass, and the cubic one has done it even earlier. So $x^2=o(x)$ and $x^3=o(x^2)$.
:::

## Problems

::: input Find $\displaystyle\lim_{x\to0}\frac{e^{3x}-1}{\sin x}$.
wrong: The derivative of $e^{3x}$ is $3e^{3x}$.
wrong: The numerator tends to zero, but so does the denominator.
hint: The ratio of the slopes at zero.

$\dfrac{3e^{3x}}{\cos x}\to3$.
:::

::: input Find $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$.
wrong: The difference is very small, but so is $x^3$. Apply the rule and check whether the form is still indeterminate.
wrong: After the first step it is $\frac{1-\cos x}{3x^2}$. The limit of $\frac{1-\cos x}{x^2}$ is $\frac12$, not $1$.
hint: The rule will be needed several times.

$\dfrac{1-\cos x}{3x^2}\to\dfrac13\cdot\dfrac12=\dfrac16$.
:::

::: input Find $\displaystyle\lim_{x\to1}\frac{\ln x}{x^2-1}$.
wrong: The slope of the denominator at $x=1$ is $2$.
wrong: $\frac00$ is not an answer yet.
hint: $\dfrac{1/x}{2x}$.

$\dfrac1{2x^2}\to\dfrac12$.
:::

::: quiz What is $\displaystyle\lim_{x\to0}\frac{\cos x}{x+1}$?
- [ ] $0$, because $\frac{-\sin x}1\to0$ :: The rule was applied where nothing is indeterminate. The top tends to $1$, and so does the bottom.
- [x] $1$ :: It is enough to put $x=0$. The function is continuous, and the rule is not needed.
- [ ] There is no limit :: The denominator at zero is $1$, one can divide.
:::

::: do Merge two lines
Choose $k$ for which $\dfrac{f(x)}{g(x)}\to1$ at zero. Under the glass both curves should merge, although from afar they remain different.
:::

::: input Find $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}$.
wrong: The base goes to one, but the exponent goes to infinity. Take the logarithm.
wrong: The cosine is less than one, so the logarithm is negative.
wrong: That is the limit of the logarithm. It remains to come back to the expression itself.
hint: $\ln y=\dfrac{\ln\cos x}{x^2}$.

L’Hôpital’s rule for $\dfrac{\ln\cos x}{x^2}$ gives $\dfrac{-\tan x}{2x}\to-\dfrac12$, so the limit is $e^{-1/2}$.
:::

::: input Find $\displaystyle\lim_{x\to\infty}\left(\frac{x+3}{x-1}\right)^x$.
wrong: The fraction tends to one, but the exponent grows without bound.
wrong: The shift in the denominator matters too: $\frac{x+3}{x-1}=1+\frac4{x-1}$.
wrong: The minus before one in the denominator makes the fraction larger, not smaller.
hint: Separate the one: $\dfrac{x+3}{x-1}=1+\dfrac4{x-1}$.

$x\ln\left(1+\dfrac4{x-1}\right)\to4$, so the limit is $e^4$.
:::
