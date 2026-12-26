title: Substitution
stage: Techniques and applications
short: Strips change their width and height, and the area remains
terms: change of variable; limits of integration
also: u-substitution; change of variable
book: I, §10.4, 11.5

$\displaystyle\int2x\cos(x^2)\,dx$ is not in the table. But look closer: inside the cosine there is $x^2$, and outside there is $2x$, the derivative of what is inside. Somebody has already applied the chain rule, and we only have to read it backwards: $\bigl(\sin(x^2)\bigr)'=\cos(x^2)\cdot2x$. This move is also called a change of variable.

## What happens to the strips

Denote $u=x^2$. A strip of width $dx$ on the $x$ axis turns into a strip on the $u$ axis. By the meaning of the derivative its width is stretched $g'(x)$ times:
$$du=g'(x)\,dx.$$

::: try The same area
Above is $2x\cos(x^2)$, below is $\cos u$. The golden strip is the same one before the substitution and after it. Drag the point: near the left end the strip below is narrow and tall, near the right end wide and low. The width was multiplied by $2x$, the height divided by $2x$, and the area is the same. Both figures have the area $1$, but the lower one is much easier to compute.
:::

::: def Substitution in an integral
If $g'$ is continuous on $[a,b]$ and $f$ is continuous on the values of $g$, then
$$\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du.$$
The limits change together with the variable.
:::

::: more Proof
Let $F'=f$. By the chain rule from lesson {{chain}} $\bigl(F(g(x))\bigr)'=f(g(x))\,g'(x)$. Both sides equal $F(g(b))-F(g(a))$: the left one by the Newton–Leibniz formula for $F(g(x))$, the right one for $F(u)$.
:::

::: example Example: a hidden derivative
**Given.** $\displaystyle\int_0^1x\,e^{x^2}\,dx$.

**Step 1.** $u=x^2$, $du=2x\,dx$, so $x\,dx=\frac12\,du$.

**Step 2.** For $x=0$ and $x=1$ we get $u=0$ and $u=1$.

**Step 3.** $\displaystyle\frac12\int_0^1e^u\,du=\frac{e-1}2$.

**Answer:** $\boxed{\dfrac{e-1}2}$
:::

For an indefinite integral everything is the same, but at the end we have to return to $x$: $\displaystyle\int2x\cos(x^2)\,dx=\sin u+C=\sin(x^2)+C$.

::: guess The limits have met
Make the substitution $u=x^2$ in $\displaystyle\int_{-1}^12x\cos(x^2)\,dx$. What do the limits of integration become?
---
Both are $1$, and the integral from $1$ to $1$ is zero. So it should be: the function is odd, and the left half cancels the right one. The point $u$ went from $1$ to $0$ and came back.
:::

## What to take for u

Look for a piece whose derivative is also under the integral, at least up to a number. Most often it is what stands inside: in brackets, under a root, in an exponent or in a denominator.

::: def The integral of f′/f
$$\int\frac{g'(x)}{g(x)}\,dx=\ln|g(x)|+C$$
:::

For example, $\displaystyle\int\tan x\,dx=-\int\frac{(\cos x)'}{\cos x}\,dx=-\ln|\cos x|+C$.

There is also the opposite move: we unfold instead of hiding. This is how the area of a disk is computed.

::: example Example: a quarter of a disk
**Given.** $\displaystyle\int_0^1\sqrt{1-x^2}\,dx$.

**Step 1.** Set $x=\sin t$, $dx=\cos t\,dt$, where $t$ goes from $0$ to $\frac\pi2$.

**Step 2.** $\sqrt{1-\sin^2t}=\cos t$, and we get $\displaystyle\int_0^{\pi/2}\cos^2t\,dt$.

**Step 3.** $\cos^2t=\frac{1+\cos2t}2$, its mean value on this interval is $\frac12$.

**Answer:** $\boxed{\dfrac\pi4}$, a quarter of the area of the unit disk.
:::

::: try Squeezed twice
Above is $k\sin(kx)$. Move $k$: the wave is squeezed horizontally and grows as many times in height. Below there is always the same hill of the sine with the area $2$.
:::

## Problems

::: input Find $\displaystyle\int_0^16x(x^2+1)^2\,dx$.
wrong: The limits are still those of $x$. For $u=x^2+1$ they are different.
wrong: $du=2x\,dx$, so $6x\,dx=3\,du$, not $6\,du$.
hint: $u=x^2+1$ goes from $1$ to $2$.

$\displaystyle\int_1^23u^2\,du=8-1=7$.
:::

::: input Find the antiderivative of $\dfrac x{x^2+1}$ that is zero at $x=0$.
wrong: Check by differentiation: you will get $\frac{2x}{x^2+1}$.
wrong: The factor $x$ went into $du$, it should not be integrated separately.
hint: $u=x^2+1$, $x\,dx=\frac12du$.

$\displaystyle\frac12\int\frac{du}u=\frac12\ln u$.
:::

::: input Find $\displaystyle\int_e^{e^2}\frac{dx}{x\ln x}$.
wrong: That is $\int du$. There is still $\frac1u$ under the integral.
hint: $u=\ln x$.

$\displaystyle\int_1^2\frac{du}u=\ln2$.
:::

::: quiz Which substitution simplifies $\displaystyle\int x^2\sqrt{x^3+1}\,dx$?
- [ ] $u=x^2$ :: The derivative is $2x$, there is no such factor under the integral, and the root stays complicated.
- [x] $u=x^3+1$ :: $du=3x^2\,dx$, and the factor $x^2$ is in its place.
- [ ] $u=\sqrt x$ :: The root is taken of $x^3+1$, not of $x$.
:::

::: do Half of the area
Find $b$ for which the area is $\frac12$. It is easier in the lower picture: solve $\sin u=\frac12$ and return to $x$.
:::
