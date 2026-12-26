title: The limit of a function
stage: Functions and limits
short: What happens near a point where nothing can be computed
terms: limit at infinity; one-sided limit
also: conjugate; limits with roots; squeeze theorem; delta
book: I, §2.2–2.6

Put $x=0$ into $\dfrac{\sin x}x$. You get $\frac00$, and a calculator refuses to answer. But near zero all is quiet: $\dfrac{\sin 0.1}{0.1}\approx0.9983$, $\dfrac{\sin0.01}{0.01}\approx0.99998$.

::: try A missing point
Lead the point to zero and watch the height. At zero itself the point disappears: there is no value. But you can see which height is missing.
:::

A limit answers the question: which height does the graph approach if the point itself is out of reach?

## A band and a window

In lesson {{sequence}} we looked for a number given a band. Now instead of a number there is a window around the point $a$.

::: def Limit of a function
$\displaystyle\lim_{x\to a}f(x)=L$ if for every $\varepsilon>0$ there is $\delta>0$ such that for $0<|x-a|<\delta$
$$|f(x)-L|<\varepsilon.$$
The condition $0<|x-a|$ means that the point $a$ itself does not take part.
:::

::: try Choose a window
The horizontal band sets the accuracy, the vertical one shows the window. Gold marks where the graph leaves the band inside the window. Move the edge of the window so that the gold disappears. Then make the band narrower and choose the window again.
:::

The order is the same as with the number: first $\varepsilon$ is given, then you answer with your $\delta$.

::: guess A hopeless case
Near zero the function $\sin\frac1x$ oscillates faster and faster. Is there a window around zero for the band $|y|<0.5$?
---
No. In any window, even the narrowest, the graph manages to go from $-1$ to $1$ infinitely many times. There is no limit at zero.
:::

::: try The window does not help
Make the window narrower. There is no less gold. Zoom in with the wheel or two fingers and try again.
:::

## How to compute limits

::: def Rules for limits of functions
If $\lim f=A$ and $\lim g=B$ at the same point, then
$$\lim(f+g)=A+B,\qquad\lim fg=AB,$$
$$\lim\frac fg=\frac AB\quad\text{for }B\ne0.$$
:::

It gets interesting when $A=B=0$. The rule is silent, and we have to see what cancels.

::: example Example: zero over zero
**Given.** $\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$.

**Step 1.** $x^2-4=(x-2)(x+2)$.

**Step 2.** For $x\ne2$ the fraction equals $x+2$. The point $x=2$ does not take part in the limit, so we may cancel.

**Answer:** $\boxed{4}$
:::

Roots do not factor, but one can multiply by the conjugate: $(\sqrt a-b)(\sqrt a+b)=a-b^2$.

::: example Example: infinity minus infinity
**Given.** $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+4x}-x\right)$. The notation $x\to+\infty$ means that $x$ goes to the right without stopping. Both terms grow, and nothing is clear at once.

**Step 1.** Multiply and divide by the sum $\sqrt{x^2+4x}+x$. What remains at the top is $(x^2+4x)-x^2=4x$.

**Step 2.** Divide the top and the bottom by $x>0$: $\ \dfrac{4x}{\sqrt{x^2+4x}+x}=\dfrac4{\sqrt{1+\frac4x}+1}$.

**Step 3.** The fraction $\frac4x$ tends to zero, and $1+1$ is left below.

**Answer:** $\boxed{2}$
:::

::: def The squeeze theorem
If near $a$ we have $g(x)\le f(x)\le h(x)$ and $\lim g=\lim h=L$, then $\lim f=L$ too.
:::

::: def The limit of sin x over x
$$\lim_{x\to0}\frac{\sin x}x=1$$
The angle is measured in radians.
:::

::: more A proof by areas
Take an angle $0<x<\frac\pi2$ in the unit circle. The triangle inside the sector, the sector itself and the triangle with the tangent line are nested, their areas are
$$\frac{\sin x}2<\frac x2<\frac{\tan x}2.$$
Hence $\cos x<\dfrac{\sin x}x<1$. As $x\to0$ the left side tends to $1$, and the fraction is squeezed. For negative $x$ it is the same: the fraction is even.

Here we see why radians are needed: only in them the area of the sector is $\frac x2$.
:::

## Left, right and far away

The function $\dfrac{|x|}x$ equals $-1$ to the left of zero and $1$ to the right.

::: def One-sided limits
$\displaystyle\lim_{x\to a^-}f$ and $\displaystyle\lim_{x\to a^+}f$ are the limits where $x$ approaches $a$ only from the left or only from the right. The ordinary limit exists when both exist and are equal.
:::

The notation $\displaystyle\lim_{x\to\infty}f(x)=L$ reads as for a sequence: the graph enters any band around $L$ forever if you go far enough to the right. This is a limit at infinity.

## Problems

::: input Find $\displaystyle\lim_{x\to3}\frac{x^2-5x+6}{x-3}$.
wrong: $\frac00$ is not an answer yet. Factor the numerator.
wrong: The sign inside the bracket: $x^2-5x+6=(x-3)(x-2)$.
hint: One of the factors of the numerator is $x-3$.

After canceling, $x-2$ is left, and as $x\to3$ it is $1$.
:::

::: input Find $\displaystyle\lim_{x\to0}\frac{\sin3x}x$.
wrong: Inside the sine there is $3x$, and in the denominator only $x$.
wrong: The factor went to the wrong place: multiply the top and the bottom by $3$.
hint: $\dfrac{\sin3x}{3x}\to1$.

$\dfrac{\sin3x}x=3\cdot\dfrac{\sin3x}{3x}\to3$.
:::

::: input Find $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.
wrong: The numerator is small, but so is the denominator. What matters is which one is smaller.
wrong: A half is lost: $1-\cos x=2\sin^2\frac x2$, and inside the sine there is $\frac x2$.
hint: $1-\cos x=2\sin^2\frac x2$.

$\dfrac{2\sin^2\frac x2}{x^2}=\dfrac12\left(\dfrac{\sin\frac x2}{\frac x2}\right)^2\to\dfrac12$.
:::

::: quiz $f(2)=5$ and $\displaystyle\lim_{x\to2}f(x)=3$. Is this possible?
- [x] Yes :: The limit looks only at the neighbors of the point. The value at the point itself may be anything.
- [ ] No, the limit must equal $f(2)$ :: That is true for continuous functions, and nothing is said about continuity here.
- [ ] No, then the limit does not exist :: By definition the point $x=2$ does not take part in the limit and cannot spoil it.
:::

::: do The widest window
Here $\varepsilon=1$. Find the widest window in which the graph still stays in the band. See which side gets in the way first, the left or the right.
:::

::: input Find $\displaystyle\lim_{x\to0}\frac{\sqrt{x+9}-3}x$.
wrong: $\frac00$ is not an answer yet. Multiply by the sum $\sqrt{x+9}+3$.
wrong: After multiplying the bottom has a sum of two threes.
wrong: The fraction is upside down: the sum of the root and three is in the denominator.
hint: $(\sqrt{x+9}-3)(\sqrt{x+9}+3)=x$.

$\dfrac{x}{x\left(\sqrt{x+9}+3\right)}=\dfrac1{\sqrt{x+9}+3}\to\dfrac16$.
:::

::: input Find $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+6x}-x\right)$.
wrong: Both parts grow, but their difference does not vanish. Multiply by the conjugate.
wrong: The root below behaves like $x$, and together with the second term it is about $2x$.
hint: After multiplying the top is $6x$.

$\dfrac{6x}{\sqrt{x^2+6x}+x}=\dfrac6{\sqrt{1+\frac6x}+1}\to3$.
:::
