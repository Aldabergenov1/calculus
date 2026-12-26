title: An equation with a slope in it
stage: Taylor series and beyond
short: A way into differential equations
terms: initial condition; Euler method
also: differential equations; separation of variables; initial value problem
book: II, §1.1–1.4, 1.21, 1.32

A cup of coffee cools the faster the hotter it is. The rate depends on the temperature, and the temperature changes at this rate. Such a relation is written as an equation where the unknown is a function, and its derivative stands next to it.

## A field leads a curve

::: def Differential equation
The equation $y'=g(x,y)$ gives a slope at every point of the plane. A solution is a function whose graph has this slope at each of its points. Which of the solutions to choose is told by the initial condition $y(x_0)=y_0$.
:::

In lesson {{antiderivative}} the slope depended only on $x$, and all the curves were shifts of one. Now it depends on the height too.

::: try Drop a point into the field
The dashes show the slope $ky$. Drag the point: the solution finds its own way. For negative $k$ all the curves come down to the axis, for positive $k$ they run away from it. And if you put the point on the axis itself?
:::

## Growth and decay

The simplest and the most frequent equation: the rate is proportional to the amount.

::: def The equation y′ = ky
All its solutions are $y=C\,e^{kx}$, where $C=y(0)$. For $k>0$ this is growth, for $k<0$ decay.
:::

::: more Why there are no others
Let $y'=ky$. Take $z=y\,e^{-kx}$. Then $z'=y'e^{-kx}-k\,y\,e^{-kx}=0$, so $z$ is constant: $y=C\,e^{kx}$.
:::

This is how money at interest behaves, bacteria while they have enough food, radioactive atoms.

::: def Separation of variables
If $y'=f(x)\,h(y)$, move everything with $y$ to one side and integrate:
$$\int\frac{dy}{h(y)}=\int f(x)\,dx.$$
Check separately the constant solutions, where $h(y)=0$.
:::

::: example Example: coffee getting cold
**Given.** Coffee is at $90^\circ$, the room is at $20^\circ$. In $10$ minutes it is at $55^\circ$. When will it be at $37.5^\circ$?

**Step 1.** The rate is proportional to the difference with the room: $T'=-k(T-20)$.

**Step 2.** $\displaystyle\int\frac{dT}{T-20}=-kt+C$, hence $T=20+70\,e^{-kt}$.

**Step 3.** The difference was $70$, in $10$ minutes it became $35$, half as much. Every $10$ minutes it halves.

**Answer:** the difference will be $17.5$ in $\boxed{20}$ minutes.
:::

## Going in small steps

Most equations cannot be solved by a formula. But the field is always at hand: make a short step along a dash, look at the new one, make the next step.

::: def The Euler method
$$x_{n+1}=x_n+h,\qquad y_{n+1}=y_n+h\,g(x_n,y_n)$$
:::

::: try A broken line instead of a curve
The orange broken line goes in steps of length $h$, the blue curve is the exact solution $e^x$. For $h=0.5$ the broken line comes to $5.06$ instead of $7.39$. Make the step shorter.
:::

::: guess A familiar broken line
The equation $y'=y$, $y(0)=1$. Make $n$ steps of length $\frac1n$. Where will the broken line come at $x=1$?
---
Every step multiplies the height by $1+\frac1n$, so the result is $\left(1+\frac1n\right)^n$. This is the deposit from lesson {{sequence}}, and as $n\to\infty$ it tends to $e$. A bank that pays interest once a month solves a differential equation by the Euler method.
:::

## A swing

A weight on a spring is pulled back the harder the farther it has moved. The force gives the acceleration, that is, the second derivative: $y''=-y$.

::: def The equation of oscillations
All the solutions of $y''=-\omega^2y$ have the form
$$y=A\cos\omega x+B\sin\omega x.$$
The initial condition needs two numbers: the position $y(0)$ and the velocity $y'(0)$.
:::

::: example Example: the equation finds the cosine
**Given.** $y''=-y$, $y(0)=1$, $y'(0)=0$. We do not mention the cosine yet.

**Step 1.** Look for the solution as a series: $y=1+c_2x^2+c_3x^3+c_4x^4+\dots$

**Step 2.** $y''=2c_2+6c_3x+12c_4x^2+\dots$ must equal $-1-c_2x^2-\dots$ Hence $c_2=-\frac12$, $c_3=0$, $c_4=-\frac{c_2}{12}=\frac1{24}$.

**Answer:** $\boxed{y=1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\dots}$, the series of the cosine from lesson {{taylor-series}}.
:::

::: try Position and velocity
The second graph is the velocity. When the weight is farthest from the center, the velocity is zero, and it passes the center fastest. The fourth row computes $f''+f$. Turn any sliders, it stays zero.
:::

Everything that was in the course has met here: a limit, a slope, an area, a series. From here the roads part. The complex plane, where the radius of convergence is explained, lives in “Contour”, matrices and systems of equations in “Basis”.

## Problems

::: input Solve the equation $y'=3y$, $y(0)=2$. Enter $y(x)$. You can write the power as `exp(3x)`.
wrong: It is right at zero, but check the equation: the term $1$ disappears when differentiated.
wrong: The numbers have changed places: $3$ is in the exponent, $2$ is in front.
hint: $C\,e^{kx}$, where $C=y(0)$.

$y=2e^{3x}$, and $y'=6e^{3x}=3y$.
:::

::: input Tea is at $100^\circ$, the room is at $20^\circ$. In $5$ minutes it is at $60^\circ$. In how many minutes from the beginning will it be at $30^\circ$?
wrong: That would be so at a constant rate of $8^\circ$ a minute. The colder it is, the slower it cools.
wrong: By this time the difference with the room is $20^\circ$, so the tea is at $40^\circ$.
hint: The difference with the room: $80$, $40$, $\dots$

The difference: $80\to40\to20\to10$, three times $5$ minutes.
:::

::: input Solve the equation $y'=2xy$, $y(0)=1$. Enter $y(x)$.
wrong: That is the solution of $y'=2y$. Here the factor $2x$ changes.
wrong: $2x$ was integrated, but there is also $y$ on the right.
hint: $\displaystyle\int\frac{dy}y=\int2x\,dx$.

$\ln y=x^2+C$, and $y(0)=1$ gives $C=0$.
:::

::: quiz The Euler method for $y'=y$, $y(0)=1$ gives less than the exact solution. Why?
- [ ] Because of rounding :: The error remains even if everything is computed exactly.
- [x] The solution is curved like a cup and lies above its tangents :: Every step goes along a tangent and falls a little short.
- [ ] The slope is taken at the end of a step :: In this method the slope is taken at the beginning of a step. If it were taken at the end, the result would be greater.
:::

::: do Hit the point Q
All the curves $c\,e^{-x/2}$ solve the equation $y'=-\frac y2$. Find the one that passes through $Q$. You know the exact value of $c$ very well.
:::
