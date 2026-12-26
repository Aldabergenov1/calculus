title: Signed area and the mean
stage: The integral
short: Area below the axis is subtracted, and hills can be leveled
terms: even function; odd function
also: properties of the integral; mean value; distance and displacement
book: I, §11.3

Five steps forward, five steps back. Ten steps have been made, and you stand where you started. The integral of velocity answers the second question: how far you have moved. To find how much was walked, the sign has to be removed first.

## Plus and minus

In the sum $\sum f(x_k)\,\Delta x_k$ the columns below the axis have a negative height. So their contribution is negative too.

::: def Geometric meaning of the integral
$\displaystyle\int_a^bf(x)\,dx$ equals the area above the axis minus the area below it. The total area without signs is $\displaystyle\int_a^b|f(x)|\,dx$.
:::

::: try There and back
Imagine that $\sin x$ is a velocity. Drag the point to the right. Up to $x=\pi$ both numbers are the same and reach $2$. After that the displacement decreases and the distance grows. By $2\pi$ the displacement is zero and the distance is $4$.
:::

::: def Properties of the integral
- Linearity: $\displaystyle\int_a^b(cf+g)=c\int_a^bf+\int_a^bg$.
- Additivity: $\displaystyle\int_a^bf=\int_a^cf+\int_c^bf$ for any order of the points.
- Swapping the limits: $\displaystyle\int_b^af=-\int_a^bf$.
- Comparison: if $f\le g$ on $[a,b]$ and $a<b$, then $\displaystyle\int_a^bf\le\int_a^bg$.
:::

All four can be seen on the sums: they can be added, divided into parts and compared column by column. If we go from right to left, the widths $\Delta x$ are negative, hence the minus.

::: example Example: symmetry instead of computation
**Given.** $\displaystyle\int_{-2}^2(x^3-5x+3)\,dx$.

**Step 1.** $x^3$ and $5x$ are odd functions, $f(-x)=-f(x)$. To the left of zero they have the same area as to the right but with the opposite sign, so they give zero.

**Step 2.** What is left is $\displaystyle\int_{-2}^23\,dx=3\cdot4$.

**Answer:** $\boxed{12}$
:::

For an even function, $f(-x)=f(x)$, the halves are equal, and it is enough to double the right one.

## The mean height

Sand lies in hills. Let us level it without adding or removing any. At what height will it lie?

::: def Mean value of a function
$$\bar f=\frac1{b-a}\int_a^bf(x)\,dx$$
The rectangle of height $\bar f$ over $[a,b]$ has the same area as the region under the graph.
:::

::: try Level the sand
For $b=3$ the mean height is $1$. The piece cut off on the right above the rectangle exactly fills the empty place on the left. Drag the right edge and watch the height: it is always one third of $f(b)$.
:::

::: def The mean value theorem for integrals
If $f$ is continuous on $[a,b]$, then at some point $c$ of this interval $f(c)=\bar f$, that is,
$$\int_a^bf(x)\,dx=f(c)\,(b-a).$$
:::

::: more Why
The mean lies between the least and the greatest value of $f$: this is seen by comparing with constants. A continuous function takes all intermediate values, see lesson {{continuity}}. So it takes the mean too.
:::

::: guess Two halves of a road
A car went at the speed $60$ for half of the time and at $100$ for the other half. The average speed is $80$. And if it was $60$ and $100$ on two halves of the distance?
---
Then it is $75$. The slow half takes more time and weighs more. The average speed is a mean over time: the integral of the speed divided by the time.
:::

## Problems

::: input $\displaystyle\int_0^5f(x)\,dx=7$, $\ \displaystyle\int_0^2f(x)\,dx=10$. Find $\displaystyle\int_2^5f(x)\,dx$.
wrong: An integral may be negative. Here it is.
wrong: It is the parts that are added, and $\int_0^5$ is the whole.
hint: $\int_0^5=\int_0^2+\int_2^5$.

$7-10=-3$.
:::

::: input Find $\displaystyle\int_{-3}^3(x^5+2)\,dx$.
wrong: Only the odd part $x^5$ gives zero.
wrong: The length of the interval from $-3$ to $3$ is $6$, and the height is $2$.
hint: $x^5$ is an odd function.

$0+2\cdot6=12$.
:::

::: input Find the mean value of $\sqrt{4-x^2}$ on $[-2,2]$. Recall which figure this is.
wrong: That is the area. It has to be divided by the length of the interval.
wrong: Half of the height is right for a triangle, and this is a half-disk.
wrong: Only the upper half of the disk is under the graph.
hint: A half-disk of radius $2$.

The area of the half-disk is $\frac{\pi\cdot4}2=2\pi$, divide it by $4$.
:::

::: quiz $\displaystyle\int_a^bf(x)\,dx=0$ and $a<b$. What can be said?
- [ ] $f=0$ on the whole interval :: The sine on $[0,2\pi]$ will do as well.
- [ ] There is no area under the graph :: There is some. The parts above the axis and below it are equal.
- [x] The mean value of $f$ on the interval is zero :: The mean is the integral divided by $b-a$.
:::

::: do Find the level
Choose $k$ so that the area above the axis equals the area below it. This number has already appeared in the lesson. What is it called?
:::
