title: Velocity at a moment
stage: The derivative
short: How 0/0 turns into a number
terms: increment; average velocity; instantaneous velocity
also: definition of the derivative; power rule
book: I, §3.1–3.3, 3.5

A speedometer shows $60$ km/h. Speed is distance divided by time, but the clock shows one moment, not an interval. In zero seconds the car has covered zero meters. What does the needle show then? We will also care about the direction. Speed with a sign, plus forward and minus backward, is called velocity.

## From average velocity to instantaneous velocity

Let $f(x)$ be the coordinate of the car at the moment $x$. The average velocity between the moments $a$ and $b$ is
$$\frac{f(b)-f(a)}{b-a}.$$
On the graph it is the slope of a secant, the line through two points of the graph. The numerator is called the increment of the function, the denominator the increment of the argument.

::: try Bring the point closer
The gray segment shows how much time has passed, the blue one how much has been covered. Lead the right point to the left one and watch the slope. For $b=3$ it is $2$, for $b=2$ already $1.5$, for $b=1.1$ only $1.05$ is left. When the points merge, the secant disappears, but the number the slope was going to remains.
:::

Nobody takes an interval of zero seconds. We take short intervals and see where the average velocity tends. This is a limit, as in lesson {{limit}}.

::: def Derivative
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h$$
Another notation: $\dfrac{df}{dx}$. If $f$ is a coordinate, $f'$ is the instantaneous velocity. On the graph it is the slope of the tangent at the point $a$.
:::

::: example Example: a parabola by definition
**Given.** $f(x)=x^2$. Find $f'(a)$.

**Step 1.** $f(a+h)-f(a)=(a+h)^2-a^2=2ah+h^2$.

**Step 2.** Divide by $h\ne0$: $\ 2a+h$.

**Step 3.** As $h\to0$, what remains is $2a$.

**Answer:** $\boxed{f'(a)=2a}$
:::

## A slope at every point

The point $a$ can be moved, and every point has its own slope. So the derivative is itself a function, and it has a graph.

::: try The graph of the velocity
Drag the point from left to right. The slope of the tangent is plotted below. Where the upper graph rises, the lower one is above the axis, where it falls, below. And at the top and at the bottom of the valley the slope is zero.
:::

::: guess A car with a negative velocity
At some moment $f'(a)=-20$. What is the car doing?
---
Going backwards: the coordinate decreases. The sign tells the direction, and $|f'(a)|=20$ is the speed.
:::

::: def Derivative of a power
$$(x^n)'=n\,x^{n-1},\qquad n=1,2,3,\dots$$
The derivative of a constant is zero. A sum is differentiated term by term, a constant factor is taken out: $(cf+g)'=cf'+g'$.
:::

::: more Why n comes out in front
Expand $(x+h)^n$, that is, multiply $n$ equal brackets. There is one term without $h$: $x^n$. There are exactly $n$ terms with one $h$: take $h$ from one bracket and $x$ from the others. All the rest contain $h^2$ or higher:
$$(x+h)^n=x^n+n\,x^{n-1}h+h^2(\dots).$$
Subtract $x^n$ and divide by $h$. The bracket with an extra $h$ vanishes, and $n\,x^{n-1}$ is left.
:::

This is already enough for any polynomial: $(x^3-5x+7)'=3x^2-5$.

## Problems

::: input $f(x)=3x^2-4x$. Find $f'(2)$.
wrong: That is $f(2)$, the value, not the slope.
wrong: The derivative of $-4x$ takes part too.
hint: $f'(x)=6x-4$.

$6\cdot2-4=8$.
:::

::: input The coordinate of a body is $s(t)=t^3-6t$. Find the average velocity between $t=1$ and $t=3$.
wrong: That is the mean of the velocities at the ends. The velocity does not change evenly, so this does not work.
wrong: That is the displacement, it still has to be divided by the time.
hint: $\dfrac{s(3)-s(1)}{3-1}$.

$s(3)=9$, $s(1)=-5$, so $\dfrac{14}2=7$.
:::

::: input Enter the derivative of $x^5-2x^3$.
wrong: The exponents have decreased but have not come out in front.
wrong: The three is lost in the second term.
hint: Apply the power rule to each term.

$5x^4-2\cdot3x^2$.
:::

::: quiz $s(t)$ is the coordinate of a body, and $s'(3)=-2$. What does it mean?
- [ ] At $t=3$ the body is at the point $-2$ :: The position is given by $s(3)$, not by $s'(3)$.
- [ ] In the first $3$ seconds the coordinate decreased by $2$ :: The derivative speaks only of the moment $t=3$.
- [x] At the moment $t=3$ the coordinate decreases at the rate $2$ :: The minus means moving back.
:::

::: do Find the right slope
Put the point where the slope of the tangent is $1$. There are two such places, either will do. Find the other one from the equation $f'(a)=1$.
:::
