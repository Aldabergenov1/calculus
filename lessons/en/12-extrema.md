title: Maxima and minima
stage: What the derivative tells about a graph
short: The largest box from one sheet
terms: critical point; extremum
also: optimization; greatest and least value; Fermat theorem
book: I, §5.3–5.7

There is a square sheet of cardboard, $3\times3$ decimeters. We cut equal squares out of its corners, fold the walls and get a box without a lid. Cut a little, and the box is flat. Cut a lot, and a narrow well remains. How many liters can be squeezed out of the sheet?

::: try A box from a sheet
On the left is the sheet: a dark bottom, pale walls. On the right is the volume of the box depending on the cut. Drag the point along the graph, and the sheet changes with it. Find the top and look at the tangent there.
:::

## Where to look

::: def Local extremum
A point $c$ is a local maximum if $f(c)\ge f(x)$ for all $x$ near it. A local minimum: $f(c)\le f(x)$. Together they are called extrema, and each of them is an extremum.
:::

At the top the tangent is horizontal. If it had a slope, one step in the right direction would take us higher.

::: def A necessary condition for an extremum
If there is a local extremum at a point $c$ inside an interval and the derivative exists there, then $f'(c)=0$.
:::

There may be no derivative: $|x|$ has its minimum at a corner. The points where $f'=0$ or the derivative does not exist are called critical. Extrema inside an interval can only be among them.

::: example Example: the largest box
**Given.** $V(x)=x(3-2x)^2$, where $0<x<\frac32$.

**Step 1.** $V'(x)=(3-2x)^2-4x(3-2x)=(3-2x)(3-6x)$.

**Step 2.** The zeros: $x=\frac32$ and $x=\frac12$. The first one is a sheet cut away completely, with the volume zero.

**Step 3.** For $x<\frac12$ the derivative is positive, for $x>\frac12$ negative.

**Answer:** the cut is $\frac12$ dm, the volume is $\boxed{V=2}$ dm³, exactly two liters.
:::

## A horizontal tangent is not enough

For $x^3$ at zero $f'=0$, but the function increases on both sides. For an extremum the derivative has to change its sign.

::: def A sufficient condition for an extremum
Let $f$ be continuous at a critical point $c$. If $f'$ changes its sign as we pass $c$ from left to right

- from plus to minus, there is a maximum at $c$;
- from minus to plus, there is a minimum at $c$.

If the sign does not change, there is no extremum.
:::

::: guess A fence and a field
Among all rectangles with the perimeter $20$, which has the largest area?
---
The square $5\times5$. If one side is $x$, the other is $10-x$, and the area $10x-x^2$ has the derivative $10-2x$. It changes its sign from plus to minus at $x=5$.
:::

## The ends take part too

On a closed interval the greatest value may be at the edge, where the derivative is not zero at all.

::: def Greatest and least values on a closed interval
A continuous function reaches them either at critical points inside or at the ends. Compare the values at all these points.
:::

::: try The top or the edge
The point can move only from $-3$ to $3$. Find where it is highest. The hill at $x=-\sqrt2$ rises to $0.943$, while at the right edge the height is $1.5$. The least value is at an edge too.
:::

How to solve such problems: denote by $x$ what can be chosen, write the quantity as a formula in $x$, write down the bounds for $x$, find the critical points and compare.

## Problems

::: input Find the least value of $x+\dfrac9x$ for $x>0$.
wrong: That is the point where the minimum is reached. The value itself is needed.
wrong: That is the value at $x=1$. Check where the derivative is zero.
hint: $1-\dfrac9{x^2}=0$.

$x=3$, and $3+3=6$.
:::

::: input Find the greatest value of $x^3-12x$ on the interval $[0,3]$.
wrong: That is the value at $x=-2$, which lies outside the interval.
wrong: That is the right end. Check the left one too.
wrong: That is the least value, at $x=2$.
hint: There is one critical point inside. Compare it with the ends.

$f(0)=0$, $f(2)=-16$, $f(3)=-9$.
:::

::: input There are $40$ m of fence. It surrounds a rectangular plot by the wall of a house, and no fence is needed along the wall. What is the largest area?
wrong: That would be so with four sides. The wall saves one of them.
wrong: That is the width of the plot, and the question is about the area.
hint: The sides are $x$ and $40-2x$.

$S=40x-2x^2$, $S'=40-4x=0$ at $x=10$. The plot is $10\times20$.
:::

::: quiz It is known that $f'(2)=0$. What is certainly true?
- [ ] There is a maximum or a minimum at $2$ :: The derivative of $(x-2)^3$ is zero there too, and there is no extremum.
- [x] The tangent at $2$ is horizontal :: This is the meaning of the equality. The change of sign will tell about an extremum.
- [ ] $f(2)=0$ :: The derivative says nothing about the height.
:::

::: do The shortest way to a river
We have to go from the point $A$ to the river, which is the horizontal axis, and from there to the point $B$. Find the place $p$ on the bank for which the whole way is the shortest. Its length is plotted above. At which angles does the way come to the bank and leave it?
:::
