title: Continuity
stage: Functions and limits
short: Why a root has to exist
terms: discontinuity; bisection method
also: continuous function; intermediate value theorem; bisection
book: I, §2.9–2.10

Right now there are two opposite points on the equator with the same temperature. Nobody knows where they are, but they exist, and no thermometer is needed to prove it. It is enough that temperature changes without jumps.

## Without jumps

::: def Continuity
A function $f$ is continuous at a point $a$ if
$$\lim_{x\to a}f(x)=f(a).$$
Continuous on a closed interval means continuous at each of its points; at the ends a one-sided limit is taken.
:::

One line hides three conditions: the value $f(a)$ exists, the limit exists, and they coincide. Polynomials, the sine, the cosine and $e^x$ are continuous everywhere, while roots, logarithms and fractions are continuous where they are defined.

::: try Sew the graph together
Up to $x=1$ there is the parabola $x^2$, after that the line $c-x$. Move $c$ until the pieces meet. On the left the graph comes to the height $1$, on the right it starts from $c-1$, so only $c=2$ fits.
:::

::: def Types of discontinuities
- Removable: the limit exists, but $f(a)$ differs from it or is not defined, as for $\frac{\sin x}x$ at zero. It is enough to set one value.
- A jump: the limits on the left and on the right exist but differ.
- Infinite: the graph goes to infinity, as for $\frac1x$ at zero.
- Oscillation: there is no limit even on one side, as for $\sin\frac1x$.
:::

## A root has to be there

::: def The intermediate value theorem
If $f$ is continuous on $[a,b]$, it takes there every value between $f(a)$ and $f(b)$. In particular, if the signs of $f(a)$ and $f(b)$ differ, there is a root inside.
:::

The theorem says that the root exists and suggests how to look for it. Divide the interval in half. On one of the halves the signs at the ends differ again, so keep that one. This is the bisection method.

::: try Catch the root
Increase $n$. The interval that is left is shaded, and all the previous ones are stacked under the axis. Each is half as long as the one before. After $20$ steps the root is known to a millionth: $1.324718$.
:::

::: example Example: three steps by hand
**Given.** $f(x)=x^3+x-1$ on $[0,1]$: $f(0)=-1$, $f(1)=1$.

**Step 1.** $f(0.5)=-0.375<0$. What is left is $[0.5,1]$.

**Step 2.** $f(0.75)\approx0.17>0$. What is left is $[0.5,0.75]$.

**Step 3.** $f(0.625)\approx-0.13<0$.

**Answer:** the root lies in $\boxed{[0.625,\,0.75]}$
:::

::: guess A trap for the method
For $f(x)=\dfrac1{x-1}$ on the interval $[0,2.5]$ the signs at the ends differ: $f(0)=-1$, $f(2.5)=\frac23$. Where will bisection lead?
---
To the point $x=1$, where there is no root. The discontinuity there is infinite: the function changes its sign without passing zero. The method honestly catches a change of sign, and only for a continuous function it has to be a root.
:::

::: try Test the trap
Go up to $n=20$ and see around which number the interval has shrunk.
:::

## Two points on the equator

Let $T(\varphi)$ be the temperature at the point of the equator with longitude $\varphi$, and compare it with the opposite point:
$$g(\varphi)=T(\varphi)-T(\varphi+180^\circ).$$
Walk around half of the equator. The points change places, and the difference changes its sign: $g(\varphi+180^\circ)=-g(\varphi)$. The function $g$ is continuous, so somewhere on the way it is zero. There the temperatures coincided.

::: def The extreme value theorem
A function continuous on a closed interval $[a,b]$ is bounded and reaches its greatest and its least value there.
:::

It is important that the ends are included. On $(0,1]$ the function $\frac1x$ is continuous, but it has no greatest value. We will need this theorem when we start looking for maxima.

## Problems

::: input $f(x)=x^2-1$ for $x<3$ and $f(x)=2x+c$ for $x\ge3$. For which $c$ is the function continuous?
wrong: That is the height where the left piece arrives. The right one equals $6+c$ at the same point.
wrong: The sign: $8=6+c$.
hint: Equate the heights of the pieces at $x=3$.

$9-1=6+c$, hence $c=2$.
:::

::: input Which value should the function $f(x)=\dfrac{x^2-x-12}{x-4}$ get at $x=4$ to become continuous?
wrong: The numerator is zero at this point, but so is the denominator.
wrong: Check the factors: $(x-4)(x-3)=x^2-7x+12$.
hint: Find the limit as $x\to4$.

$x^2-x-12=(x-4)(x+3)$, the limit is $4+3=7$.
:::

::: input A root is locked in an interval of length $1$. How many times should it be halved to make the length less than $\frac1{1000}$?
wrong: $2^9=512$, the length $\frac1{512}$ is still too large.
wrong: The interval is divided by $2$ each time, it does not get shorter by the same amount.
hint: We need $2^n>1000$.

$2^{10}=1024>1000$.
:::

::: quiz $f$ is continuous on $[0,4]$, $f(0)=-1$, $f(4)=3$. What is certainly true?
- [ ] $f(2)=1$ :: This would be so for a straight line. Another continuous function can be anywhere in the middle.
- [x] The equation $f(x)=1$ has a solution :: $1$ lies between $-1$ and $3$, and all intermediate values are taken.
- [ ] $f$ has exactly one root :: One is certain, but the graph may cross the axis three times.
:::

::: do Choose the slope
Turn the line until the graph becomes continuous. Then check the answer: equate the heights at $x=2$.
:::
