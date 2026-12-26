title: Products and quotients
stage: The derivative
short: Two strips and a tiny corner
terms: product rule; quotient rule
also: product rule; quotient rule; differentiation rules
book: I, §3.7

Both sides of a square with the side $x$ grow, each at the rate $1$. If the derivative of a product were the product of the derivatives, the area would grow at the rate $1\cdot1=1$. In fact $(x^2)'=2x$. A picture shows where the two comes from.

## A growing rectangle

Let the sides of a rectangle be $u(x)$ and $v(x)$. The area is $uv$. Move $x$ by $h$: the sides grow by $\Delta u$ and $\Delta v$.

::: try Two strips and a corner
The area has gained two strips, $v\,\Delta u$ and $u\,\Delta v$, and a golden corner $\Delta u\,\Delta v$. Decrease $h$. The strips get thinner, the corner vanishes much faster, and the number under the slider goes to $3$.
:::

For $h=0.5$ the corner takes $0.14$ out of $1.77$. For $h=0.1$ only $0.005$ out of $0.31$. Both of its sides are small, so after the division by $h$ nothing is left of it:
$$\frac{\Delta(uv)}h=v\,\frac{\Delta u}h+u\,\frac{\Delta v}h+\frac{\Delta u}h\,\Delta v.$$

::: def Derivative of a product
$$(uv)'=u'v+uv'$$
:::

Let us check the number $3$ from the scene. At $x=2$ the sides are $u=2$, $v=2$, and the rates are $u'=\frac x2=1$, $v'=\frac12$. We get $1\cdot2+2\cdot\frac12=3$.

::: guess Price and demand
A shop sells $100$ books a day at $10$ dollars each. The price grows by $1$ dollar a day, the sales fall by $5$ books a day. Is the revenue rising or falling now?
---
It rises by $50$ dollars a day. The higher price gives $1\cdot100$, the loss of buyers takes away $10\cdot5$.
:::

## Quotients

The quotient $q=\dfrac uv$ is a product read backwards: $u=qv$. So $u'=q'v+qv'$, and $q'$ can be found from this.

::: def Derivative of a quotient
$$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2},\qquad v\ne0$$
:::

::: more Derivation
From $u'=q'v+qv'$ we get
$$q'=\frac{u'-qv'}v=\frac{u'-\frac uv\,v'}v=\frac{u'v-uv'}{v^2}.$$
Here we assumed that $q'$ exists. This is checked separately: it is enough to find the derivative of $\frac1v$ by definition, it is $-\frac{v'}{v^2}$, and to apply the product rule to $u\cdot\frac1v$.
:::

The order in the numerator matters, the minus belongs to $uv'$. A common sense check: if the denominator grows, the fraction decreases.

::: example Example: where a fraction stops growing
**Given.** $f(x)=\dfrac x{x^2+1}$. Where is the tangent horizontal?

**Step 1.** $u=x$, $u'=1$, $\ v=x^2+1$, $v'=2x$.

**Step 2.** $f'(x)=\dfrac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$.

**Answer:** $\boxed{x=\pm1}$
:::

::: try Check it on the graph
Lead the point to the right. At $a=1$ the tangent becomes horizontal, and the lower graph crosses the axis. After that the slope is negative but weaker and weaker: the fraction slowly comes down to zero.
:::

The quotient rule shows that the power formula holds for negative exponents too:
$$(x^{-n})'=\left(\frac1{x^n}\right)'=-\frac{n\,x^{n-1}}{x^{2n}}=-n\,x^{-n-1}.$$

## Problems

::: input $u(2)=3$, $u'(2)=-1$, $v(2)=4$, $v'(2)=5$. Find $(uv)'(2)$.
wrong: That is the product of the derivatives. There are two strips, and each has one whole side.
wrong: The sign of $u'(2)$ is lost.
hint: $u'v+uv'$.

$-1\cdot4+3\cdot5=11$.
:::

::: input The same data: $u(2)=3$, $u'(2)=-1$, $v(2)=4$, $v'(2)=5$. Find $\left(\dfrac uv\right)'(2)$.
wrong: The order in the numerator is reversed.
wrong: The numerator is a difference, not a sum.
wrong: The denominator is squared.
hint: $\dfrac{u'v-uv'}{v^2}$.

$\dfrac{-4-15}{16}=-\dfrac{19}{16}$.
:::

::: input Enter the derivative of $\dfrac{x^2}{x+3}$.
wrong: The top and the bottom of a fraction cannot be differentiated separately.
wrong: There must be a minus before $x^2\cdot1$ in the numerator.
hint: $u'=2x$, $v'=1$.

$\dfrac{2x(x+3)-x^2}{(x+3)^2}=\dfrac{x^2+6x}{(x+3)^2}$.
:::

::: quiz What is the derivative of $x^2\cdot x^3$?
- [ ] $2x\cdot3x^2=6x^3$ :: Derivatives are not multiplied. Check: $x^2\cdot x^3=x^5$.
- [x] $2x\cdot x^3+x^2\cdot3x^2=5x^4$ :: It coincides with the derivative of $x^5$.
- [ ] $2x+3x^2$ :: That is the derivative of the sum.
:::

::: do Stop the area
One side of a rectangle grows at the rate $1$, the other decreases at the rate $k$. The graph shows the area $p$. Choose $k$ so that the area does not change at the moment $x=0$, and check the answer with the product rule.
:::
