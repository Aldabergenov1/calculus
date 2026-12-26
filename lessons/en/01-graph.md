title: A graph and its motions
stage: Functions and limits
short: How to shift and stretch any curve
terms: domain; argument
also: transformations of graphs; composition
book: I, §1.6–1.9

Throw a ball up. At every moment it is at some single height. Put the time to the right and the height upwards, and you get an arc that shows the whole flight at once. If the ball is thrown later or from a balcony, the arc moves but keeps its shape. How is this written in a formula?

## A number in, a number out

::: def A function and its graph
A function $f$ works like a machine: give it a number $x$ and get exactly one number $f(x)$. All the numbers the machine accepts are its domain. The graph of $f$ consists of all points $(x,f(x))$.
:::

The number $x$ is called the argument. The words “exactly one” are easy to check by eye: a vertical line meets the graph at most once. So a circle is not the graph of a function, but its upper half is.

::: try A point rides along the graph
Drag the point. The dashed lines show the input on the horizontal axis and the output on the vertical one. Take the point to the left of $-2$: it disappears, because there is no square root of a negative number here. The domain has ended.
:::

## Shifts and stretches

::: def Shifting and stretching a graph
- $f(x)+d$ raises the graph by $d$;
- $f(x-c)$ shifts it to the right by $c$;
- $k\,f(x)$ stretches it vertically $k$ times;
- $f(\omega x)$ squeezes it horizontally $\omega$ times if $\omega>1$ (this is the Greek letter omega).
:::

::: guess Where the graph goes
In the formula $f(x-3)$ a number is subtracted. Why does the graph move to the right then?
---
At the point $x$ the new function takes the old value from the point $x-3$, so it is late by $3$. The top that used to be at $x=0$ appears when $x-3=0$, at $x=3$.
:::

::: try Four knobs
Turn the sliders one at a time. What does a negative $k$ do to the wave? Then replace $\sin(x)$ in the first row by $x^2$ or $|x|$: the same knobs do the same things.
:::

For $k<0$ the graph is also turned upside down.

It is enough to recognize the wave $\sin(x)$ by its look here, the sine itself will be needed later. But sound is made with exactly these knobs. A pure tone is $y=k\sin(\omega(x-c))$: $k$ is responsible for loudness, $\omega$ for pitch, $c$ for the moment when the sound began.

::: example Example: a hidden parabola
**Given.** $y=x^2-6x+11$. How is it obtained from $y=x^2$?

**Step 1.** Complete the square: $x^2-6x+9=(x-3)^2$.

**Step 2.** What remains is $11-9=2$, so $y=(x-3)^2+2$.

**Answer:** $\boxed{\text{to the right by }3,\ \text{up by }2}$. The vertex is at the point $(3,2)$.
:::

## A function inside a function

In the last scene the output of one function was the input of another: first $\omega(x-c)$ was computed, then the sine of the result.

::: def Composite function
$f(g(x))$ means “first $g$, then $f$”. The order matters: $f(g(x))$ and $g(f(x))$ are usually different functions.
:::

For example, take $\sin(x^2)$ and $(\sin x)^2$: the waves of the first one become more and more frequent, the second one repeats itself and never goes below zero.

## Problems

::: input $f(x)=x^2+1$, $\ g(x)=2x-3$. Find $f(g(2))$.
wrong: That is $g(f(2))$. The inner function is computed first.
wrong: That is the product $f(2)\,g(2)$, and a substitution is needed.
hint: First $g(2)$.

$g(2)=1$, $f(1)=2$.
:::

::: input The graph $y=x^2$ is shifted by $4$ to the left and by $1$ down. Enter the new formula.
wrong: Check the vertex: for this parabola it is at $x=4$.
wrong: Horizontally this is right, but vertically the graph went up.
hint: The vertex must get to the point $(-4,-1)$.

A shift to the left by $4$: $x$ is replaced by $x+4$. Then subtract $1$.
:::

::: quiz How does the graph of $\sin 2x$ differ from the graph of $\sin x$?
- [ ] The waves are twice as wide :: Check the first zero to the right of the origin: $2x=\pi$ at $x=\frac\pi2$, earlier than before.
- [x] The waves are twice as narrow :: The same path along the sine is covered twice as fast.
- [ ] The waves are twice as high :: The height is changed by a factor in front of the sine, and here it is inside.
:::

::: do Assemble a parabola
Rewrite the first row so that the vertex of the parabola gets to the point $V$ and the parabola itself passes through $P$. Shifts alone are not enough.
:::
