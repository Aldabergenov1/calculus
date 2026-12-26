title: Area by columns
stage: The integral
short: How to find the distance if the odometer is broken
terms: integral sum; upper sum; lower sum
also: definite integral; Riemann sum; Darboux sums
book: I, §11.1–11.2

The odometer of a car is broken, the speedometer works. Once a minute you write down the speed. How far did you go in an hour? In every minute it is about “speed times a minute”, and these pieces have to be added up. There is an error, because the speed changed within the minute. Write it down more often, and the error decreases.

## Columns instead of a curve

On the graph of the speed, “speed times time” is the area of a column. The sum of the pieces approximates the area under the graph.

::: try Squeeze the area
The blue columns are entirely under the graph, and their sum is less than the area. Together with the golden ones they cover the graph, and the sum is greater. Increase $n$ and watch the three numbers under the row. The gap melts away, and both sums come to $3$.
:::

::: def Upper and lower sums
Divide $[a,b]$ into $n$ pieces. In each of them take a column whose height is the least value of $f$ on this piece. Their total area is the lower sum. With the greatest values we get the upper sum. The area is between them.
:::

For an increasing function the gap is easy to compute. The golden pieces can be shifted horizontally into one column: its width is $\frac{b-a}n$, and its height is $f(b)-f(a)$. In the scene it is $\frac3n\cdot3=\frac9n$. As $n\to\infty$, the gap tends to zero.

## The definite integral

The height of a column does not have to be the least or the greatest one. We can take the value at any point of its base.

::: def Definite integral
Divide $[a,b]$ into pieces of width $\Delta x_k$, choose a point $x_k$ in each and make the integral sum $\sum f(x_k)\,\Delta x_k$. If the sums tend to one number as the pieces get smaller, however we choose the pieces and the points, this number is called the integral:
$$\int_a^b f(x)\,dx=\lim\sum_k f(x_k)\,\Delta x_k.$$
:::

The sign $\int$ is a stretched letter S, from the word “sum”, and $dx$ reminds us of the width of a column.

::: try A point inside a piece
The slider $t$ moves the point where a column takes its height from the left edge of the piece to the right one. For $n=6$ the sum changes from $2.29$ to $3.79$. Set $n=60$ and repeat: now the choice of the point changes almost nothing.
:::

::: def Which functions are integrable
If $f$ is continuous on $[a,b]$, the integral exists. It also exists when $f$ is bounded and has a finite number of discontinuities.
:::

::: guess A function that cannot be caught
Let $f(x)=1$ for rational $x$ and $0$ for irrational ones. What are the lower and the upper sums on $[0,1]$?
---
$0$ and $1$ for every $n$: in each piece, even the narrowest, there are numbers of both kinds. The gap does not decrease, and there is no such integral.
:::

::: example Example: a parabola by definition
**Given.** $\displaystyle\int_0^1x^2\,dx$, columns with the height at the right edge.

**Step 1.** The width is $\frac1n$, the edges are $\frac kn$. The sum is
$$\sum_{k=1}^n\frac{k^2}{n^2}\cdot\frac1n=\frac{1^2+2^2+\dots+n^2}{n^3}.$$

**Step 2.** The sum of squares is $\frac{n(n+1)(2n+1)}6$, so we get $\dfrac{(n+1)(2n+1)}{6n^2}$.

**Step 3.** As $n\to\infty$, this tends to $\frac26$.

**Answer:** $\boxed{\dfrac13}$
:::

Looking for such a formula for every function is tedious, and most often there is none. A way around waits in lesson {{fundamental}}.

## Problems

::: input For $f(x)=x^2$ on $[0,2]$ take $4$ equal pieces and columns with the height at the left edge. What is the sum?
wrong: That is the sum over the right edges.
wrong: The heights are added correctly. It remains to multiply by the width of a piece.
wrong: That is the integral itself, the limit of such sums.
hint: The edges are $0$, $\frac12$, $1$, $\frac32$.

$\left(0+\frac14+1+\frac94\right)\cdot\frac12=\frac74$.
:::

::: input By how much is the upper sum greater than the lower one for $x^2$ on $[0,2]$ with $n=100$?
wrong: The width of a piece is $\frac2{100}$, not $\frac1{100}$.
wrong: That is the gap for $n=1$. It is divided by the number of pieces.
hint: Put the golden pieces together into one column.

The height is $4$, the width is $0.02$.
:::

::: input Find $\displaystyle\int_0^3(2x+1)\,dx$ without limits: there is a trapezoid under the graph.
wrong: That is the rectangle with the height at the right edge.
wrong: That is only the triangle, and there is a rectangle of height $1$ under it.
hint: The parallel sides are $1$ and $7$, the height of the trapezoid is $3$.

$\frac{1+7}2\cdot3=12$.
:::

::: quiz A function is increasing, the columns take their height at the left edge. What about the sum?
- [ ] It is greater than the integral :: At the left edge an increasing function has its least value on the piece.
- [x] It is less than the integral :: Every column lies entirely under the graph: this is the lower sum.
- [ ] It depends on $n$ :: What depends on $n$ is how much less it is. The sign of the error is always the same.
:::

::: do Close the gap
Find $n$ for which the gap between the sums equals $0.25$. You do not have to move the slider: the formula for the gap is above.
:::
