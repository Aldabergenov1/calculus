title: A line under the glass
stage: The derivative
short: Close up, a smooth curve looks like its tangent
terms: linear approximation; corner
also: tangent line; differential; Newton method; differentiability
book: I, §3.4, 3.20–3.21, 3.26, 6.8

The Earth is round, but a football field is flat. Take any smooth graph, zoom in far enough, and you will see a straight line.

::: try Zoom in
Press Zoom in. At first there are two lines under the glass, the curve and the tangent. Magnified $40$ times, they merge. Move the point: in another place the line is different, but it is a line again.
:::

## What “merge” means

Step from the point $a$ by $h$. The tangent rises by $f'(a)h$, the graph by $f(a+h)-f(a)$. The difference between them is small even compared with $h$.

::: def Differentiability
A function $f$ is differentiable at a point $a$ if
$$f(a+h)=f(a)+f'(a)\,h+r(h),\qquad \frac{r(h)}h\to0\ \text{ as }h\to0.$$
The linear part of the increment is called the differential: $dy=f'(a)\,dx$.
:::

A glass that magnifies $\frac1h$ times shows a gap of size $\frac{r(h)}h$. It tends to zero, and the two lines become one.

::: def Equation of the tangent
$$y=f(a)+f'(a)(x-a)$$
:::

If $f$ is differentiable at a point, it is continuous there: as $h\to0$, the right side tends to $f(a)$. The converse is false.

::: try A corner
The graph is continuous, but it has a corner at $x=1$. Zoom in $1000$ times: a corner remains a corner. The slope is $-1$ on the left and $1$ on the right, and the graph of the slope below jumps. There is no derivative at this point.
:::

## Computing in your head

Near a point the curve can be replaced by its tangent. This is called a linear approximation.

::: example Example: a root without a calculator
**Given.** Estimate $\sqrt{4.1}$.

**Step 1.** There is a convenient point nearby: $f(x)=\sqrt x$, $a=4$, $f(4)=2$.

**Step 2.** $f'(x)=\dfrac1{2\sqrt x}$, so $f'(4)=\dfrac14$. Where this formula comes from is shown in lesson {{chain}}.

**Step 3.** $\sqrt{4.1}\approx2+\frac14\cdot0.1$.

**Answer:** $\boxed{2.025}$. The exact value is $2.02485$.
:::

## A root by tangents

We have to solve $f(x)=0$, and there is no formula. Take a guess $x_0$, replace the curve by its tangent and find where the tangent meets the axis. That is the new guess.

::: def Newton’s method
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$
:::

::: try Descent to a root
Add steps. After the third one the point hardly moves, and you have to trust the number under the row. Then set $c=0.3$: the first tangent throws you far to the right, but after that everything converges.
:::

::: guess A familiar number
For $f(x)=x^2-2$ Newton’s step is $x-\dfrac{x^2-2}{2x}$. Simplify it. Where have we seen this?
---
It is $\frac12\left(x+\frac2x\right)$, the recipe for $\sqrt2$ from lesson {{sequence}}. The mean of a guess and a quotient turned out to be a step along a tangent.
:::

The method converges fast: near a root the number of correct digits roughly doubles at every step. But if the tangent is almost horizontal, it leads far away, and one has to start from another point.

## Problems

::: input Write the equation of the tangent to $y=x^3$ at $x=1$. Enter the right side.
wrong: The slope is right. But at $x=1$ the line has to pass at the height $1$.
wrong: A tangent does not have to go through the origin.
wrong: That is the derivative at all points at once. One line is needed.
hint: $f(1)+f'(1)(x-1)$.

$1+3(x-1)=3x-2$.
:::

::: input Estimate $\sqrt[3]{8.12}$ by a linear approximation. The derivative of $\sqrt[3]x$ at $8$ is $\frac1{12}$.
wrong: You divided $0.12$ by $3$, and the slope is $\frac1{12}$.
wrong: The whole increment of the argument was added, without the slope.
hint: $f(8)+\frac1{12}\cdot0.12$.

$2+0.01=2.01$. More precisely $2.00995$.
:::

::: input Make one step of Newton’s method for $x^2-3=0$ from $x_0=2$.
wrong: The sign: it is subtracted from $x_0$.
wrong: $f(x_0)$ has to be divided by $f'(x_0)=4$.
hint: $f(2)=1$, $f'(2)=4$.

$2-\frac14=1.75$. And $\sqrt3\approx1.732$.
:::

::: quiz What about the derivative of $|x|$ at zero?
- [ ] It is zero, the graph is symmetric :: The slopes on the left and on the right are $-1$ and $1$. Their mean has nothing to do with it.
- [x] It does not exist :: The ratio $\frac{|h|}h$ tends to $-1$ on the left and to $1$ on the right, there is no common limit.
- [ ] It does not exist because of a discontinuity at zero :: There is no discontinuity, the function is continuous. The corner is the obstacle.
:::

::: do Straighten the corner
A parabola passes into a straight line without a gap but with a corner. Choose $k$ for which the corner disappears under the glass.
:::
