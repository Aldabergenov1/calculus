title: The fundamental theorem: the slope of an area
stage: The integral
short: The derivative of an area is the height of the graph
terms: antiderivative; increment
also: Newton–Leibniz formula; fundamental theorem of calculus; derivative of an integral
book: I, §11.3–11.4

Under the line $y=t$ from $0$ to $x$ there is a triangle of area $\frac{x^2}2$. Take the derivative of this area: it is $x$, the height of the line at the right edge. Under the horizontal line $y=3$ there is a rectangle of area $3x$, and its derivative $3$ is again the height.

Let us check whether this is an accident.

## The area depends on the edge

Fix the left edge of the region under a graph and move the right one. Every position of the edge has its own area, so this is a function.

::: def The area function
$$S(x)=\int_a^x f(t)\,dt$$
The area below the axis is counted with a minus sign. The variable inside is called $t$ because the letter $x$ already belongs to the right edge.
:::

::: guess Below the axis
The graph of $f$ goes above the axis, crosses it at $x=4$ and continues below. What does the graph of the area $S$ do at this moment?
---
It turns down. Before $x=4$ every new strip added something, after it every strip takes away. So $S$ has a maximum at $4$, and the tangent there is horizontal.
:::

::: try Two floors
Above are the graph of $f$ and the shaded area, below is the graph of the area itself. Drag the white point to the right and compare the two orange segments: the upper one shows the height $f(x)$, the lower one lies on the tangent to $S$. Find three places: where $S$ grows fastest, where it stops growing and where it returns to zero.
:::

The area grows fastest at $x=2$, where $f$ is highest. It stops at $x=4$, where $f=0$. And at $x=6$ the pink part has eaten the blue one completely.

## One strip

Move the edge from $x$ to $x+h$. A narrow strip is added to the area, and its area is the increment $S(x+h)-S(x)$. The strip has width $h$ and height almost $f(x)$: the whole error sits in the small corner on top. Divide the area by the width to get the mean height of the strip:

$$\frac{S(x+h)-S(x)}h\approx f(x).$$

::: try Squeeze the strip
The strip is shaded darker, and below it stands as a vertical step on the graph of $S$. Decrease $h$ and watch the two rows under the slider. For $h=0.8$ the mean height is $0.897$, while $f(1)=0.75$. For $h=0.01$ they differ only in the third decimal place.
:::

On the left is the difference quotient of $S$. As $h\to0$ it becomes the derivative.

::: def The derivative of an area
If $f$ is continuous on an interval and $a$ and $x$ lie inside it, then
$$\frac{d}{dx}\int_a^x f(t)\,dt=f(x).$$
This is the first part of the fundamental theorem of calculus.
:::

::: more Proof
Let $h>0$, and let $m$ and $M$ be the least and the greatest values of $f$ on $[x,x+h]$. The strip contains a rectangle of height $m$ and fits into a rectangle of height $M$:
$$m\,h\le S(x+h)-S(x)\le M\,h.$$
After division by $h$ the quotient is squeezed between $m$ and $M$. The function is continuous, so both numbers tend to $f(x)$ as $h\to0$, and the quotient goes with them. For $h<0$ everything is the same, only the strip lies to the left of $x$.

This is where continuity is needed. If $f$ jumps at the point $x$, the strips on the left and on the right have different heights, and the graph of $S$ gets a corner.
:::

## The area under the glass

Swap the floors. Now the area function itself is drawn above, and its slope below.

::: try Swap the floors
Press Zoom in: under the glass the graph of the area turns into a straight line. The slope of this line is plotted below. Then drag the point from $0$ to $6$ and see which curve the slope draws. Switch on the first row to compare.
:::

The graph of $f$ has appeared below. The derivative has returned the function whose area we were accumulating.

## The area without strips

The theorem can be read in the other direction. To find the area under $f$, it is enough to guess a function whose derivative is $f$. It is called an antiderivative.

Let $F'=f$. The functions $F$ and $S$ have the same slope at every point, so their graphs differ only by a vertical shift: $S(x)=F(x)+C$. At the left edge the area is zero, $S(a)=0$, hence $C=-F(a)$.

::: def The Newton–Leibniz formula
If $f$ is continuous on $[a,b]$ and $F'=f$ on this interval, then
$$\int_a^b f(x)\,dx=F(b)-F(a).$$
:::

::: example Example: the blue hill
**Given.** $f(x)=x-\frac{x^2}4$. We need the area from $0$ to $4$, where the graph is above the axis.

**Step 1.** An antiderivative: $F(x)=\frac{x^2}2-\frac{x^3}{12}$. Check: $F'(x)=x-\frac{x^2}4$.

**Step 2.** $F(4)-F(0)=8-\frac{64}{12}-0$.

**Answer:** $\boxed{\dfrac83}$. On the lower graph this is the height of the top.
:::

::: more How to get a negative area from a positive function
Take $f(x)=\frac1{x^2}$ on the interval $[-1,1]$. An antiderivative is $F(x)=-\frac1x$, and the formula gives $F(1)-F(-1)=-1-1=-2$. Yet the whole graph is above the axis.

The point $0$ is to blame: the function is not defined there and goes to infinity, so $F'=f$ does not hold on the whole interval. Ask the calculator for `integral(1/x^2, -1, 1)`, and it will answer that there is no value.
:::

## Problems

::: input $S(x)=\displaystyle\int_1^x(t^2+3t)\,dt$. What is $S'(2)$?
wrong: That is the area $S(2)$ itself, and the question is how fast it grows.
wrong: You have subtracted the value at the left edge. It stands still and does not affect the rate.
wrong: That is $f'(2)$: one derivative too many.
hint: How high is the graph at the right edge?

$S'(x)=x^2+3x$, so $S'(2)=4+6=10$.
:::

::: input Find $\displaystyle\int_1^3x^2\,dx$.
wrong: That is only $F(3)$. The area up to the left edge has to be subtracted.
wrong: The ends were put into the function itself, but an antiderivative is needed.
wrong: Check the derivative: $(x^3)'=3x^2$.
hint: Which function has the derivative $x^2$?

$F(x)=\frac{x^3}3$, and $F(3)-F(1)=9-\frac13=\frac{26}3$.
:::

::: input Now the left edge moves: $G(x)=\displaystyle\int_x^2\frac{dt}{1+t^4}$. Enter $G'(x)$.
wrong: The edge moves to the right. Does the area grow or shrink?
wrong: The right edge does not move, its height does not enter the derivative.
hint: Swap the limits, and the sign changes.

$G(x)=-\displaystyle\int_2^x\frac{dt}{1+t^4}$, so $G'(x)=-\frac1{1+x^4}$. No antiderivative was needed.
:::

::: quiz The function $f$ is continuous, and on $[0,5]$ the area $S(x)=\int_0^x f(t)\,dt$ is greatest at $x=3$. What is true?
- [ ] $f$ is greatest at $x=3$ :: Where $f$ is greatest, the area grows fastest. It is still far from the top.
- [ ] $f(3)>0$ :: Then the area would go on growing beyond the point $3$.
- [x] $f(3)=0$ :: At the top the tangent to $S$ is horizontal, and its slope is $f(3)$.
:::

::: do Bring the area back to zero
At first the area goes below zero. Move the right edge so that the pink and the blue parts cancel each other. Then check the answer with an antiderivative.
:::
