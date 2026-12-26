title: Integration by parts
stage: Techniques and applications
short: A curve divides a rectangle into two integrals
terms: boundary term
also: integration by parts
book: I, §10.6, 11.6

In lesson {{antiderivative}} there was a check: $(x\sin x+\cos x)'=x\cos x$. Checking is easy, but how does one guess it? A substitution does not help: there is no suitable derivative nearby. But $x\cos x$ is a product, and products have a rule of their own.

## A rectangle cut by a curve

Let $u$ and $v$ depend on $x$. As $x$ goes from $a$ to $b$, the point $(u,v)$ draws a curve.

::: try Two parts
Horizontally there is $u=x$, vertically $v=\sin x$. The blue area under the curve is $\int v\,du$, the golden one to the left of it is $\int u\,dv$. Together they fill the rectangle $u\cdot v$. The blue one is simple to compute: $\int\sin x\,dx$. And the golden one is our $\int x\cos x\,dx$.
:::

::: def Integration by parts
$$\int_a^bu\,dv=u\,v\,\Big|_a^b-\int_a^bv\,du$$
Here $dv=v'(x)\,dx$, $\ du=u'(x)\,dx$, and $u\,v\,\big|_a^b=u(b)v(b)-u(a)v(a)$.
:::

The proof takes one line: integrate $(uv)'=u'v+uv'$. The part without an integral, $u\,v\,\big|_a^b$, is called the boundary term.

::: example Example: x cos x
**Given.** $\displaystyle\int_0^{\pi/2}x\cos x\,dx$.

**Step 1.** $u=x$, $dv=\cos x\,dx$. Then $du=dx$, $v=\sin x$.

**Step 2.** $x\sin x\,\Big|_0^{\pi/2}=\dfrac\pi2$.

**Step 3.** Subtract $\displaystyle\int_0^{\pi/2}\sin x\,dx=1$.

**Answer:** $\boxed{\dfrac\pi2-1\approx0.571}$. This is the golden area.
:::

## What to call u

The formula trades one integral for another. We win only if the new one is simpler.

::: def Choosing the factors
For $u$ take what gets simpler when differentiated, and for $dv$ what is easy to integrate.

- $x^n e^{x}$, $\ x^n\sin x$, $\ x^n\cos x$: $u=x^n$, the power decreases at every step.
- $x^n\ln x$, $\ x^n\arctan x$: $u=\ln x$ or $u=\arctan x$, the derivative becomes a fraction.
:::

::: guess A bad choice
Take it the other way round in $\displaystyle\int x\,e^x\,dx$: $u=e^x$, $dv=x\,dx$. What happens?
---
$\frac{x^2}2e^x-\int\frac{x^2}2e^x\,dx$. The equality is true, but the new integral is harder than the old one: the power has grown. This is a sign that the roles should be swapped.
:::

Sometimes there seems to be only one factor, but the second one is always there: $dv=dx$.

::: example Example: the logarithm
**Given.** $\displaystyle\int_1^e\ln x\,dx$.

**Step 1.** $u=\ln x$, $dv=dx$. Then $du=\frac{dx}x$, $v=x$.

**Step 2.** $x\ln x\,\Big|_1^e=e$.

**Step 3.** Subtract $\displaystyle\int_1^ex\cdot\frac{dx}x=e-1$.

**Answer:** $\boxed{1}$. The antiderivative is $x\ln x-x$.
:::

::: try The logarithm from the side
Now $\ln x$ is horizontal and $x$ is vertical. The curve is the same as that of the exponential function, and the area under it is known. The golden figure on the left is the integral of the logarithm: for $b=e$ it equals $1$.
:::

::: more When the integral comes back
For $I=\displaystyle\int e^x\sin x\,dx$ no choice makes it simpler. But apply the formula twice, both times with $dv=e^x\,dx$:
$$I=e^x\sin x-\int e^x\cos x\,dx=e^x\sin x-e^x\cos x-I.$$
On the right there is $I$ again. This is an ordinary equation, and $I=\dfrac{e^x(\sin x-\cos x)}2+C$.
:::

## Problems

::: input Find $\displaystyle\int_0^1x\,e^x\,dx$.
wrong: That is the boundary term. $\int_0^1e^x\,dx$ has to be subtracted from it.
wrong: A product cannot be integrated factor by factor.
hint: $u=x$, $v=e^x$.

$e-(e-1)=1$.
:::

::: input Find the antiderivative of $x\sin x$ that is zero at $x=0$.
wrong: Check the sign: $v=-\cos x$.
wrong: The factors were integrated separately.
hint: $u=x$, $dv=\sin x\,dx$.

$-x\cos x+\int\cos x\,dx=-x\cos x+\sin x$.
:::

::: input $u(0)v(0)=2$, $\ u(1)v(1)=7$, $\ \displaystyle\int_0^1v\,u'\,dx=3$. Find $\displaystyle\int_0^1u\,v'\,dx$.
wrong: The value of $uv$ at the lower limit is forgotten.
wrong: The integral is subtracted, not added.
hint: $(7-2)-3$.

$5-3=2$.
:::

::: quiz What should be $u$ in $\displaystyle\int x^2\ln x\,dx$?
- [ ] $u=x^2$, $dv=\ln x\,dx$ :: Then the logarithm has to be integrated, and the new integral is harder.
- [x] $u=\ln x$, $dv=x^2\,dx$ :: The logarithm turns into $\frac1x$, and $\int\frac{x^2}3\,dx$ is left.
- [ ] Integration by parts is impossible here :: It is possible. There are two factors, and one of them gets much simpler.
:::

::: do Divide equally
Choose $k$ so that the curve divides the square into two equal parts. And how many times is the golden part larger than the blue one for other $k$?
:::
