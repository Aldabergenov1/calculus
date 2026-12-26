title: Sine, exponential, logarithm
stage: The derivative
short: Functions that survive differentiation
terms: table of derivatives; harmonic oscillation
also: derivative of sine; derivative of the logarithm; derivative of the exponential
book: I, §3.6, 3.8, 3.12, 3.14–3.15

A swing is fastest at the bottom, and at the extreme positions it stops for a moment. If the deviation changes as a sine, how does the velocity change?

## Sine and cosine

::: try The velocity of a swing
Drag the point from left to right. The slope draws the same wave below, only shifted: at zero, where the sine is steepest, it is at its top, and where the sine turns, it passes through zero. This is the cosine.
:::

A motion like this is called a harmonic oscillation.

::: def Derivatives of the sine and the cosine
$$(\sin x)'=\cos x,\qquad(\cos x)'=-\sin x$$
The angle is in radians.
:::

::: more Proof
By the formula for the sine of a sum
$$\frac{\sin(x+h)-\sin x}h=\sin x\cdot\frac{\cos h-1}h+\cos x\cdot\frac{\sin h}h.$$
In lesson {{limit}} we found that $\frac{\sin h}h\to1$ and $\frac{1-\cos h}{h^2}\to\frac12$. So $\frac{\cos h-1}h=-h\cdot\frac{1-\cos h}{h^2}\to0$. What is left is $\cos x$.

For the cosine: $\cos x=\sin\left(\frac\pi2-x\right)$, and the chain rule gives $-\cos\left(\frac\pi2-x\right)=-\sin x$.
:::

::: guess The hundredth derivative
What is the hundredth derivative of the sine?
---
The sine. The chain $\sin\to\cos\to-\sin\to-\cos\to\sin$ repeats after four steps, and $100$ is divisible by $4$.
:::

## The exponential function

For $f(x)=a^x$ a common factor comes out at once:
$$\frac{a^{x+h}-a^x}h=a^x\cdot\frac{a^h-1}h.$$
The second factor does not depend on $x$. So the slope of an exponential function is always proportional to its height.

::: try Choose a base
Under the slider is the ratio of the slope to the height. Move $p$: the ratio does not change. Move $a$: for $a=2$ it is $0.693$, for $a=3$ already $1.099$. Somewhere between them there is a base whose slope equals its height.
:::

This base is $e\approx2.718$ from lesson {{sequence}}, and that is why it is chosen.

::: more Why it is the same e
Let $a$ be the base for which $\dfrac{a^h-1}h\to1$ as $h\to0$. Take $h$ such that $a^h=1+\dfrac1n$. As $n$ grows, $h$ tends to zero, and $\dfrac{a^h-1}h=\dfrac1{nh}\to1$, so $nh\to1$. Raise the equality to the power $n$:
$$\left(1+\frac1n\right)^n=a^{nh}\to a^1=a.$$
On the left is the very sequence whose limit was called $e$.
:::

::: def Derivative of an exponential function
$$(e^x)'=e^x,\qquad(a^x)'=a^x\ln a$$
:::

The second formula follows from the first one by the chain rule: $a^x=e^{x\ln a}$. The number $0.693$ under the slider was $\ln2$.

::: example Example: first growth, then decay
**Given.** $f(x)=x\,e^{-x}$. Where is the tangent horizontal?

**Step 1.** The product rule: $f'=1\cdot e^{-x}+x\cdot(e^{-x})'$.

**Step 2.** The chain rule: $(e^{-x})'=-e^{-x}$, so $f'=(1-x)e^{-x}$.

**Answer:** $\boxed{x=1}$. The factor $e^{-x}$ is never zero.
:::

## The logarithm and inverse functions

The logarithm is the inverse of the exponential function. If $y=\ln x$, then $x=e^y$, and the slopes are reciprocal: $y'=\dfrac1{e^y}=\dfrac1x$.

::: def Derivative of the logarithm
$$(\ln x)'=\frac1x,\qquad x>0$$
:::

::: try The slope of the logarithm
Move the point towards zero, then far to the right. The logarithm always grows, but more and more lazily: at $a=5$ the slope is $0.2$. The hyperbola $\frac1x$ appears below.
:::

The derivatives of inverse trigonometric functions are found in the same way. And writing $x^\alpha=e^{\alpha\ln x}$ for $x>0$ extends the power rule to any exponents, fractional and negative.

::: def Table of derivatives
| Function | Derivative |
|---|---|
| $x^\alpha$ | $\alpha x^{\alpha-1}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $\tan x$ | $\dfrac1{\cos^2x}$ |
| $e^x$ | $e^x$ |
| $\ln x$ | $\dfrac1x$ |
| $\arcsin x$ | $\dfrac1{\sqrt{1-x^2}}$ |
| $\arctan x$ | $\dfrac1{1+x^2}$ |
:::

Together with the rules for sums, products, quotients and compositions this is enough for any formula made of elementary functions.

## Problems

::: input Enter the derivative of $e^{-x^2}$. Write $e^u$ as `exp(u)` or `e^(u)`.
wrong: It remains to multiply by the derivative of the exponent.
wrong: That is the rule for the power $x^n$. Here $x$ is in the exponent.
hint: Inside is $-x^2$.

$e^{-x^2}\cdot(-2x)$.
:::

::: input $f(x)=x\ln x$. Find $f'(e^2)$.
wrong: Only the logarithm was differentiated, and this is a product.
wrong: The second term is lost: $x\cdot\frac1x=1$.
hint: $f'(x)=\ln x+1$.

$\ln e^2+1=3$.
:::

::: input Find the derivative of $\tan x$ at $x=\frac\pi4$. Try it without the table, through $\frac{\sin x}{\cos x}$.
wrong: That is the value of $\tan\frac\pi4$.
wrong: The sign in the numerator: $(\cos x)'=-\sin x$, and two minuses give a plus.
hint: The numerator is $\cos^2x+\sin^2x$.

$\dfrac{\cos^2x+\sin^2x}{\cos^2x}=\dfrac1{\cos^2x}$, and $\cos^2\frac\pi4=\frac12$.
:::

::: quiz A function equals its own derivative, and $f(0)=2$. Which function is it?
- [ ] $e^x+1$ :: Its derivative is $e^x$, less by one.
- [x] $2e^x$ :: A constant factor comes out, and the function again equals its derivative.
- [ ] $e^{2x}$ :: Its derivative is twice the function itself, and at $x=0$ it equals $1$.
:::

::: do A slope of one half
All these graphs pass through the point $(0,1)$. Find the base for which the slope there is $\frac12$. Then get it exactly from the formula $(a^x)'=a^x\ln a$.
:::
