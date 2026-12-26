title: Antiderivatives
stage: The integral
short: How to restore a function from its slope
terms: constant of integration; initial condition
also: indefinite integral; table of integrals
book: I, §10.1–10.3, 10.14

From the records of a speedometer one can find how far a car has gone. But they do not say where it started: two cars set out from two towns, their speeds are equal all the time, and the distance between them does not change. The derivative is silent about such a shift.

## A field of slopes

In lesson {{fundamental}} we looked for an antiderivative $F$ to compute an area. Now it is a problem of its own: the slope $f(x)$ is given at every point, find the curve.

::: try A curve along the dashes
Every dash has the slope $\cos x$. It depends only on $x$, so the dashes in any column are parallel. Drag the point: the curve through it follows the field. Wherever you put it, you get the same curve, only shifted up or down.
:::

::: def Indefinite integral
If $F'=f$ on an interval, all antiderivatives of $f$ there have the form $F(x)+C$. We write
$$\int f(x)\,dx=F(x)+C.$$
$C$ is called the constant of integration.
:::

There are no others: if two functions have the same derivative on an interval, their difference is constant. This follows from the mean value theorem in lesson {{mean-value}}.

::: guess Zero in the middle
An antiderivative of $\frac1x$ is $\ln|x|+C$. Does $C$ have to be the same to the left and to the right of zero?
---
No. The domain consists of two intervals, and on each of them the branch can be shifted separately. The word “interval” is in the definition for a reason.
:::

## The table backwards

To find an antiderivative, read the table of derivatives from lesson {{elementary}} from right to left.

::: def Table of integrals
| Function | Antiderivative |
|---|---|
| $x^\alpha$, $\alpha\ne-1$ | $\dfrac{x^{\alpha+1}}{\alpha+1}$ |
| $\dfrac1x$ | $\ln\lvert x\rvert$ |
| $e^x$ | $e^x$ |
| $\sin x$ | $-\cos x$ |
| $\cos x$ | $\sin x$ |
| $\dfrac1{\cos^2x}$ | $\tan x$ |
| $\dfrac1{1+x^2}$ | $\arctan x$ |
| $\dfrac1{\sqrt{1-x^2}}$ | $\arcsin x$ |

$C$ is added to each of them.
:::

::: def Rules for the indefinite integral
$$\int(cf+g)\,dx=c\int f\,dx+\int g\,dx$$
$$\int f(kx+b)\,dx=\frac1k\,F(kx+b)+C,\qquad k\ne0$$
:::

The second rule is the chain rule read backwards: the derivative of $F(kx+b)$ gives an extra factor $k$, and it is removed by division. For example, $\displaystyle\int\cos3x\,dx=\frac{\sin3x}3+C$.

Products and quotients are not integrated so simply. There are techniques for them in the next section. But checking an answer is always easy: differentiate it.

## Choosing one curve

To leave only one antiderivative of the family, we need to know its value at least at one point. This is an initial condition.

::: example Example: a curve through a point
**Given.** $F'(x)=3x^2-2$ and $F(1)=4$.

**Step 1.** $F(x)=x^3-2x+C$.

**Step 2.** $F(1)=1-2+C=4$, hence $C=5$.

**Answer:** $\boxed{F(x)=x^3-2x+5}$
:::

## What is not in the table

By the fundamental theorem every continuous function has an antiderivative: it is the area $\int_a^xf(t)\,dt$. But it cannot always be written through familiar functions.

::: try A curve without a formula
The antiderivative of $e^{-x^2}$ is in front of you, continuous and smooth. But no combination of powers, exponentials, logarithms and sines gives it, and this has been proved. The function is important, probability theory cannot do without it, and with the factor $\frac2{\sqrt\pi}$ it has a name of its own: the error function.
:::

## Problems

::: input $F'(x)=6x^2-4x$ and $F(1)=3$. Find $F(x)$.
wrong: Check the condition: here $F(1)=0$.
wrong: That is the derivative, and we have to go the other way.
hint: $F(x)=2x^3-2x^2+C$.

$F(1)=2-2+C=3$, so $C=3$.
:::

::: input Find the antiderivative of $e^{2x}$ that equals $\frac12$ at $x=0$. You can write the power as `exp(2x)` or `e^(2x)`.
wrong: The value at zero is right, but the derivative is twice as large as needed.
wrong: The factor $2$ has to be removed, not added.
hint: $\int e^{kx}dx=\frac1ke^{kx}+C$.

$\left(\frac12e^{2x}\right)'=e^{2x}$, and at $x=0$ it is $\frac12$, so $C=0$.
:::

::: input Find $\displaystyle\int_1^{e^2}\frac3x\,dx$.
wrong: The limits were put into the function itself. First an antiderivative is needed.
wrong: The factor $3$ is lost.
hint: An antiderivative is $3\ln x$.

$3\ln e^2-3\ln1=6$.
:::

::: quiz What is $\displaystyle\int x\cos x\,dx$? Check by differentiation.
- [ ] $\dfrac{x^2}2\sin x+C$ :: The derivative is $x\sin x+\frac{x^2}2\cos x$. A product cannot be integrated factor by factor.
- [ ] $x\sin x+C$ :: The derivative is $\sin x+x\cos x$. The extra $\sin x$ has to be cancelled by something.
- [x] $x\sin x+\cos x+C$ :: $\sin x+x\cos x-\sin x=x\cos x$. How to think of it will be told in the section on techniques.
:::

::: do Hit the point
All the curves $\sin x+c$ follow the field. Find the one that passes through $Q$ and check the answer by substitution.
:::
