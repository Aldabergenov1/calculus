title: Slice and add up
stage: Techniques and applications
short: Area, length and volume by one recipe
terms: method of sections; disk
also: volume of revolution; area between curves; arc length
book: I, §12.1, 12.3–12.5

A tomograph does not see the whole body. It makes thin slices, and the volume is put together from the areas of the slices multiplied by their thickness. An integral can do the same with any quantity that can be sliced.

There is one recipe. Divide into thin pieces, write down the contribution of one piece, add up with an integral.

## The area between graphs

A piece is a vertical strip. Its height is the difference of the upper graph and the lower one.

::: def Area between graphs
If $f\ge g$ on $[a,b]$, then
$$S=\int_a^b\bigl(f(x)-g(x)\bigr)\,dx.$$
:::

::: try A leaf between two lines
The graphs cross at $x=0$ and $x=2$, and the leaf between them has the area $\frac23$. Move the edge beyond the crossing point: the graphs have changed places, and from there on we have to take $g-f$. That is why one first looks for the points where the graphs meet.
:::

## The length of a curve

A piece is a small link of a broken line. By the Pythagorean theorem its length is $\sqrt{dx^2+dy^2}=\sqrt{1+f'(x)^2}\,dx$.

::: def Length of a graph
If $f'$ is continuous on $[a,b]$, then
$$L=\int_a^b\sqrt{1+f'(x)^2}\,dx.$$
:::

::: try Measure a wave with a broken line
One link is just a segment of length $\pi$. Add links: the broken line gets longer but never longer than the wave. For $n=15$ the eye can no longer tell them apart, and the length differs from the integral by less than $0.003$.
:::

Under the root in such integrals there is usually something inconvenient, and even for the sine there is no formula in the answer. Still, the number is computed without trouble.

## Volume

A piece is a thin slice. Its volume is the area of the section times the thickness. This is the method of sections.

::: def Volume by sections
$$V=\int_a^bS(x)\,dx,$$
where $S(x)$ is the area of the section by a plane perpendicular to the axis. If the body is made by turning the graph of $f$ around the $x$ axis, the section is a disk of radius $f(x)$, and
$$V=\pi\int_a^bf(x)^2\,dx.$$
:::

::: try A ball of disks
A half-disk turns around the axis and gives a ball. Below it is assembled from disks, and the picture can be turned. Increase $n$ and compare the two numbers under the row: the sum of the disks approaches the volume of the ball $\frac43\pi\approx4.189$.
:::

::: example Example: the volume of a ball
**Given.** A ball of radius $R$: turn $f(x)=\sqrt{R^2-x^2}$ on $[-R,R]$.

**Step 1.** The section at the point $x$: $S(x)=\pi(R^2-x^2)$. The root has disappeared.

**Step 2.** $\displaystyle V=\pi\int_{-R}^R(R^2-x^2)\,dx=\pi\left(2R^3-\frac{2R^3}3\right)$.

**Answer:** $\boxed{\dfrac43\pi R^3}$
:::

::: guess Twice as thick
The function being turned was multiplied by $2$. How many times did the volume grow?
---
Four times. The radius of each disk doubled, its area became four times larger, and the thickness stayed the same.
:::

## Problems

::: input Find the area between $y=2x$ and $y=x^2$.
wrong: The lower graph is subtracted from the upper one. On this interval the line is higher.
wrong: That is the area under the parabola alone.
hint: The graphs cross at $x=0$ and $x=2$.

$\displaystyle\int_0^2(2x-x^2)\,dx=4-\frac83=\frac43$.
:::

::: input The graph $y=x^2$ on $[0,1]$ is turned around the $x$ axis. Find the volume.
wrong: The radius of a disk is $x^2$, and it is squared in the area.
wrong: The factor $\pi$ is lost: the section is round.
hint: $\pi\displaystyle\int_0^1x^4\,dx$.

$\pi\cdot\frac15$.
:::

::: input Find the length of the graph $y=\frac23x^{3/2}$ on $[0,3]$.
wrong: That is the length of the chord from the beginning to the end. The curve is longer.
wrong: The root is lost: under the integral there is $\sqrt{1+x}$.
hint: $f'(x)=\sqrt x$.

$\displaystyle\int_0^3\sqrt{1+x}\,dx=\frac23(8-1)=\frac{14}3$.
:::

::: quiz The area of a section of a pyramid grows as the square of the distance to its top. What part of the box with the same base and height does the pyramid take?
- [ ] A half :: That would be so if the area grew in proportion to the distance.
- [x] A third :: $\displaystyle\int_0^1x^2\,dx=\frac13$. This is why there is a three in the formulas for all pyramids and cones.
- [ ] A quarter :: A quarter would come from the third power.
:::

::: do Pour the right volume
The bowl is made by turning $\sqrt x$. Find $b$ for which its volume is $2\pi$. First write the volume as a formula in $b$.
:::
