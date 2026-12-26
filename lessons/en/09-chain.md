title: The chain rule
stage: The derivative
short: Stretching factors are multiplied
terms: inner function; inverse function
also: derivative of a composite function; implicit differentiation
book: I, §3.9, 3.11, 3.13

One turn of the pedals gives three turns of a bicycle wheel. One turn of the wheel carries you two meters forward. How many meters does a turn of the pedals give? Six, and the numbers were multiplied to get it. The derivative of a composite function works in the same way.

## Two gears

A derivative shows how many times a function stretches a short step. If $g'(a)=2$, a step $h$ at the input becomes about $2h$ at the output.

::: try Three rulers
The upper ruler is the input $x$, the middle one is $g(x)$, the lower one is $f(g(x))$. The orange step is stretched first by $g$, then by $f$. Drag the point: the factors change, and the result always equals their product. Near zero $g$ squeezes the step almost into a point.
:::

::: def Derivative of a composite function
$$\bigl(f(g(x))\bigr)'=f'(g(x))\cdot g'(x)$$
The derivative of the outer function is taken at the point $g(x)$, not at $x$.
:::

::: more Proof
Denote $u=g(x)$ and $\Delta u=g(x+h)-g(x)$. The function $f$ is differentiable at $u$, so, as in lesson {{linear}},
$$f(u+\Delta u)-f(u)=f'(u)\,\Delta u+r(\Delta u),\qquad\frac{r(\Delta u)}{\Delta u}\to0.$$
Divide by $h$. The first term tends to $f'(u)\,g'(x)$. The second one equals $\dfrac{r(\Delta u)}{\Delta u}\cdot\dfrac{\Delta u}h$ and tends to $0\cdot g'(x)=0$. If $\Delta u=0$, then $r=0$ too, so there is no need to divide by $\Delta u$.
:::

::: guess A stop in the middle
Let $g'(a)=0$ and $f'(g(a))=1000$. What is the derivative of $f(g(x))$ at the point $a$?
---
Zero. The first gear has not moved the step, and the second one has nothing to stretch.
:::

::: example Example: the tenth power
**Given.** $y=(x^2+1)^{10}$. Nobody wants to expand the brackets.

**Step 1.** The inner function is $u=x^2+1$, $u'=2x$. The outer one is $u^{10}$ with the derivative $10u^9$.

**Step 2.** Multiply: $10(x^2+1)^9\cdot2x$.

**Answer:** $\boxed{20x\,(x^2+1)^9}$
:::

## The way back

Let $g$ be the inverse function of $f$: first $f$, then $g$ return us to the original $x$. The total factor is $1$, so the two factors are reciprocal.

::: def Derivative of an inverse function
If $y=f(x)$ and $f'(x)\ne0$, then
$$g'(y)=\frac1{f'(x)}.$$
:::

For $f(x)=x^2$ with $x>0$ the inverse function is $\sqrt y$. Its derivative is $\dfrac1{2x}=\dfrac1{2\sqrt y}$. We used this formula to estimate $\sqrt{4.1}$.

::: try Two slopes in a mirror
The graphs of $f$ and $g$ are reflections in the line $y=x$, and so are the tangents. Drag the point along the parabola and watch the numbers under the rows: for $p=2$ they are $2$ and $0.5$. When one tangent gets steeper, the other gets flatter.
:::

## A curve without a formula

The circle $x^2+y^2=25$ is not the graph of a function, but it has a tangent. Assume that $y$ depends on $x$ and differentiate both sides. For $y^2$ this is a composite function: $(y^2)'=2y\,y'$.

::: def Implicit differentiation
If $x$ and $y$ are related by an equation, differentiate the whole equation, treating $y$ as a function of $x$, and then solve for $y'$.
:::

::: example Example: a tangent to a circle
**Given.** $x^2+y^2=25$, the point $(3,4)$.

**Step 1.** Differentiate: $2x+2y\,y'=0$.

**Step 2.** $y'=-\dfrac xy$.

**Answer:** $\boxed{-\dfrac34}$. The radius to this point has the slope $\frac43$, and the product of the slopes is $-1$: the tangent is perpendicular to the radius.
:::

## Problems

::: input $g(1)=3$, $g'(1)=2$, $f'(3)=5$, $f'(1)=7$. Find the derivative of $f(g(x))$ at $x=1$.
wrong: $f'$ was taken at the point $1$. The outer function receives $g(1)$.
wrong: The factors are multiplied, not added.
hint: $f'(g(1))\cdot g'(1)$.

$f'(3)\cdot g'(1)=5\cdot2$.
:::

::: input Enter the derivative of $(x^2+1)^3$.
wrong: It remains to multiply by the derivative of what is inside.
wrong: The derivative $2x$ was put inside the power. Inside stays $x^2+1$ itself.
hint: Outside is a cube, inside is $x^2+1$.

$3(x^2+1)^2\cdot2x$.
:::

::: input A curve is given by the equation $x^2+xy+y^2=7$. Find $y'$ at the point $(1,2)$.
wrong: $xy$ is a product: $(xy)'=y+x\,y'$.
wrong: The sign was lost on the way to the other side.
hint: $2x+y+x\,y'+2y\,y'=0$.

$2+2+y'+4y'=0$, hence $y'=-\frac45$.
:::

::: quiz $f(2)=5$, $f'(2)=4$, and $g$ is the inverse function of $f$. What is $g'(5)$?
- [ ] $-\dfrac14$ :: The minus appears for perpendicular lines. Here the lines are symmetric about $y=x$.
- [ ] $\dfrac1{f'(5)}$ :: The slope of $f$ is taken at the point we came from, at $x=2$.
- [x] $\dfrac14$ :: $g$ returns $5$ to $2$ and squeezes exactly as many times as $f$ has stretched.
:::

::: do Stretch four times
Both gears are the same. Find $a$ for which together they stretch a short step $4$ times.
:::
