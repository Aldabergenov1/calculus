title: Convexity and the shape of a graph
stage: What the derivative tells about a graph
short: Which way a graph is curved and what the second derivative says
terms: acceleration; asymptote
also: second derivative; inflection point; curve sketching
book: I, §3.22, 3.25, 5.5, 5.9–5.11

“Inflation has slowed down,” they say in the news, and prices in the shop are still rising. There is no contradiction. Prices are a function, inflation is its slope, and the slowing down is about the slope of the slope.

## The derivative of the derivative

::: def Second derivative
$f''=(f')'$, another notation is $\dfrac{d^2f}{dx^2}$. If $f$ is a coordinate, then $f'$ is the velocity and $f''$ is the acceleration.
:::

The first derivative tells whether the graph rises. The second one tells whether the slope rises, that is, which way the graph is curved.

::: def Convexity of a graph
- $f''>0$: the slope increases, the graph is curved like a cup and lies above its tangents;
- $f''<0$: the slope decreases, the graph is curved like a dome and lies below its tangents.

A point where the curving changes is called an inflection point.
:::

::: try Roll the tangent
Golden marks the dome, green the cup. Lead the point from left to right. At first the tangent lies above the graph, and the slope below decreases. At zero it pierces the graph and passes to the other side. At this moment the lower graph is at its bottom: the slope is the least.
:::

::: more Why a cup is above its tangent
Let $f''>0$ and $x>a$. By the mean value theorem from lesson {{mean-value}} $f(x)-f(a)=f'(c)(x-a)$, where $a<c<x$. The slope increases, so $f'(c)>f'(a)$, and
$$f(x)>f(a)+f'(a)(x-a).$$
On the right is the tangent. For $x<a$ the signs of both factors change, and the inequality stays the same.
:::

::: guess A zero that means nothing
The second derivative of $x^4$ is $12x^2$, and it is zero at zero. Is there an inflection point?
---
No. On both sides $f''>0$, the graph is a cup from beginning to end. For an inflection point the second derivative has to change its sign.
:::

This gives a quick way to tell a maximum from a minimum.

::: def An extremum by the second derivative
Let $f'(c)=0$. If $f''(c)>0$, there is a minimum at $c$. If $f''(c)<0$, a maximum. If $f''(c)=0$, one has to look at the sign of $f'$.
:::

## The distant view

What the graph does at the edge of the page and beyond is shown by asymptotes: straight lines that it approaches as closely as you like.

::: def Asymptotes
- Vertical, $x=a$: as $x\to a$ at least from one side, $f\to\pm\infty$.
- Oblique, $y=kx+b$: the difference $f(x)-(kx+b)\to0$ as $x\to\pm\infty$. Then
$$k=\lim\frac{f(x)}x,\qquad b=\lim\,(f(x)-kx).$$

If $k=0$, the asymptote is horizontal.
:::

## Putting a portrait together

To sketch a graph without a computer, a few questions are enough: where the function is defined, where it has asymptotes, where $f'=0$ and what sign it has, where $f''$ changes its sign.

::: example Example: a portrait of a fraction
**Given.** $f(x)=\dfrac{x^2}{x-1}$.

**Step 1.** Divide: $f(x)=x+1+\dfrac1{x-1}$. Two asymptotes are seen, $x=1$ and $y=x+1$.

**Step 2.** $f'(x)=1-\dfrac1{(x-1)^2}=\dfrac{x(x-2)}{(x-1)^2}$. The zeros are at $x=0$ and $x=2$.

**Step 3.** $f''(x)=\dfrac2{(x-1)^3}$. To the left of $1$ there is a dome, to the right a cup.

**Answer:** a maximum $\boxed{f(0)=0}$ and a minimum $\boxed{f(2)=4}$. The maximum is lower than the minimum because there is a break between them.
:::

::: try Compare the portrait
Take the point far to the right: the tangent lies down on the second line, the asymptote. Bring it to $x=1$: the tangent becomes almost vertical. There is no inflection point although the color changes: the function is not defined at $1$.
:::

## Problems

::: input Find the positive inflection point of $x^4-6x^2$.
wrong: That is a zero of the first derivative, a minimum.
wrong: Here the first derivative is zero, and the second one is not.
hint: $f''(x)=12x^2-12$.

$12x^2-12$ changes its sign at $x=\pm1$.
:::

::: input Enter the second derivative of $x\,e^x$. You can write $e^x$ as `exp(x)` or `e^x`.
wrong: That is the first derivative.
wrong: A product cannot be differentiated factor by factor.
hint: $f'(x)=(x+1)e^x$.

$\bigl((x+1)e^x\bigr)'=e^x+(x+1)e^x$.
:::

::: input Find the oblique asymptote of $\dfrac{2x^2+3x}{x+1}$. Enter the right side $kx+b$.
wrong: The number $b$ is not the coefficient of $x$: the denominator changes it too. Finish the division.
wrong: The slope is right. It remains to find $b$, the limit of $f(x)-2x$.
hint: $2x^2+3x=(x+1)(2x+1)-1$.

$f(x)=2x+1-\dfrac1{x+1}$.
:::

::: quiz $p(t)$ is the price level. “Inflation is positive but falling.” What does it mean?
- [ ] $p'<0$ :: Then prices would fall. It is their growth that falls, and they go up.
- [x] $p'>0$ and $p''<0$ :: Prices rise, more slowly every month.
- [ ] $p'>0$ and $p''>0$ :: That is accelerating growth.
:::

::: do Move the inflection point
Choose $k$ so that the dome turns into the cup at $x=1$. Check the answer with the second derivative.
:::
