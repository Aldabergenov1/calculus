title: Growth and the mean value theorem
stage: What the derivative tells about a graph
short: The average speed must have been the instantaneous one
terms: chord; monotonicity
also: Rolle theorem; Lagrange theorem; increasing and decreasing
book: I, §4.1–4.2, 5.2

A camera at the beginning of a road section photographed a car at $12{:}00$, a camera at the end, $10$ km further, at $12{:}05$. The limit is $100$ km/h, and at both cameras the needle was at $90$. The fine will come anyway: $10$ km in $5$ minutes is $120$ km/h on average. So at some moment the speed was exactly $120$.

## A chord and a tangent

The average velocity on a graph is the slope of a chord, a segment between two points. The instantaneous velocity is the slope of a tangent.

::: try Move the chord
Press Move the chord. The line rises parallel to itself until it has a single point in common with the graph. There it is a tangent, with the same slope as the chord. Drag the right end: the point of contact moves but does not disappear.
:::

::: def The mean value theorem
If $f$ is continuous on $[a,b]$ and differentiable inside, there is a point $c$ between $a$ and $b$ where
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
:::

There may be several such points. The theorem does not say where they are, it only promises that there is at least one.

::: def Rolle’s theorem
A special case: if under the same conditions $f(a)=f(b)$, then somewhere inside $f'(c)=0$.
:::

::: more Proof
First Rolle. By the extreme value theorem from lesson {{continuity}} the function reaches its greatest and its least value. If both are at the ends, they are equal, the function is constant, and the derivative is zero everywhere. Otherwise one of them is reached inside, let it be the greatest at the point $c$. To the left of $c$ the ratio $\frac{f(c+h)-f(c)}h$ is at least zero, to the right at most zero. The derivative exists, so both limits are equal, and this is zero.

Now the general case. Subtract the chord from $f$:
$$g(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a).$$
At the ends $g=0$. By Rolle $g'(c)=0$, and this is the equality we need.
:::

::: guess A function without a tangent
Take $|x|$ on the interval $[-1,1]$. The chord is horizontal. Is there a horizontal tangent?
---
No: to the left of zero the slope is $-1$, to the right $1$, and at zero there is a corner. The theorem is not violated, because it requires differentiability at all inner points.
:::

## The sign of the derivative

The theorem turns knowledge about the slope at every point into knowledge about the whole function. If $x_1<x_2$, then
$$f(x_2)-f(x_1)=f'(c)\,(x_2-x_1),$$
and the sign of the difference is the sign of $f'(c)$.

::: def Increasing, decreasing, constant
On an interval:

- if $f'>0$, then $f$ is increasing;
- if $f'<0$, then $f$ is decreasing;
- if $f'=0$ everywhere, then $f$ is constant;
- if $f'=g'$ everywhere, then $f$ and $g$ differ by a constant.
:::

A function that only increases or only decreases on an interval is called monotone. As we see, monotonicity is checked by the sign of $f'$.

::: try Stops without a turn
The slope here is $1+\cos x$. It touches zero, for example at $x=\pi$, but never becomes negative. There the graph stops for a moment and goes up again. Separate zeros of the derivative do not prevent growth.
:::

::: example Example: an inequality from a derivative
**Given.** Prove that $e^x\ge1+x$ for all $x$.

**Step 1.** Take the difference $f(x)=e^x-1-x$, then $f'(x)=e^x-1$.

**Step 2.** For $x<0$ the derivative is negative and $f$ decreases. For $x>0$ it is positive and $f$ increases.

**Answer:** the least value is $\boxed{f(0)=0}$, so the difference is never negative. In the picture this means that the exponential curve never goes below its tangent at zero.
:::

The word “interval” matters here. If the domain is broken, the derivative says nothing about its pieces together.

## Problems

::: input Find the point $c$ from the mean value theorem for $f(x)=x^3$ on $[0,3]$.
wrong: That is the slope of the chord. It remains to find where it equals $3c^2$.
wrong: The middle of the interval is right for a parabola, and this is a cube.
wrong: It satisfies the equation but lies outside the interval.
hint: $3c^2=\dfrac{27-0}{3-0}$.

$3c^2=9$, $c=\sqrt3$.
:::

::: input The function $x^3-3x^2-9x$ decreases on one interval. Find its right end.
wrong: That is the left end.
wrong: Here the derivative is the least. The function decreases fastest at this point and goes on decreasing after it.
hint: $f'(x)=3(x^2-2x-3)$.

$f'(x)=3(x+1)(x-3)<0$ for $-1<x<3$.
:::

::: input $f(0)=3$ and $f'(x)\le2$ everywhere. What is the greatest possible value of $f(5)$?
wrong: That is the greatest increment. $f(0)$ has to be added.
wrong: The increment depends on the length of the interval: the slope is multiplied by $5$.
hint: $f(5)-f(0)=f'(c)\cdot5$.

$f(5)\le3+2\cdot5=13$, and the line $y=3+2x$ reaches this value.
:::

::: quiz The derivative of $-\dfrac1x$ is $\dfrac1{x^2}>0$ wherever the function is defined. Is it true that $f(-1)<f(1)$?
- [ ] Yes, the function is increasing :: Compute: $f(-1)=1$, $f(1)=-1$.
- [x] No, there is a break between the points :: On each half the function increases, but it is not defined at zero, and the mean value theorem does not apply to the interval $[-1,1]$.
- [ ] No, the derivative is wrong :: $\left(-x^{-1}\right)'=x^{-2}$, everything is right.
:::

::: do Lay the chord flat
Move the right end so that the chord becomes horizontal. By Rolle’s theorem the slope has to be zero somewhere inside. Compare with the number under the row: it is $\sqrt2$.
:::
