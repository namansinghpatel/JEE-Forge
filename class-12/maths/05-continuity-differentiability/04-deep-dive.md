# Continuity and Differentiability — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Limits you need at the joint](#2-limits-you-need-at-the-joint)
3. [A slope that jumps, a derivative that does not](#3-a-slope-that-jumps-a-derivat)
4. [Why is the derivative of e to the x again e to the x?](#4-why-is-the-derivative-of-e-t)
5. [Inverse function: the slope turns over](#5-inverse-function-the-slope-t)
6. [Rolle with a helper function](#6-rolle-with-a-helper-function)
7. [Zeros of a polynomial](#7-zeros-of-a-polynomial)
8. [Motion in the sky](#8-motion-in-the-sky)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Question | First step |
|---|---|
| constants in pieces | write continuity, then slopes |
| where not continuous? | joints, zeros of denominators, whole numbers in $[\ldots]$ |
| where not differentiable? | the same, and zeros inside $\lvert\ldots\rvert$ |
| derivative of a monster | simplify: substitution, $\ln$, identity |
| $x$ and $y$ mixed | implicit, or $-\frac{F_x}{F_y}$ |
| "show that $\ldots y_2\ldots y_1$" | remove roots, differentiate again |
| at least one $c$ | Rolle with a helper function |

> [!TIP]
> For "how many points without derivative" always draw the graph first.

</details>

---

<a id="2-limits-you-need-at-the-joint"></a>
## 2. Limits you need at the joint

![2. Limits you need at the joint](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Limit $x\to0$ | Value |
|---|---|
| $\frac{\sin ax}x$, $\frac{\tan ax}x$ | $a$ |
| $\frac{1-\cos ax}{x^2}$ | $\frac{a^2}2$ |
| $\frac{e^{ax}-1}x$, $\frac{\ln(1+ax)}x$ | $a$ |
| $(1+ax)^{1/x}$ | $e^a$ |
| $\frac{(1+x)^n-1}x$ | $n$ |
| $\frac{\tan x-\sin x}{x^3}$ | $\frac12$ |
| $x\sin\frac1x$ | $0$ |

> [!NOTE]
> Most questions "find $k$ so that $f$ is continuous" are limits in disguise.

</details>

---

<a id="3-a-slope-that-jumps-a-derivat"></a>
## 3. A slope that jumps, a derivative that does not

![3. A slope that jumps, a derivative that does not](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f(x)=x^2\sin\dfrac1x$, $f(0)=0$.

- $f'(0)=\displaystyle\lim_{h\to0}h\sin\frac1h=0$: it **exists**
- $x\ne0$: $f'(x)=2x\sin\dfrac1x-\cos\dfrac1x$: no limit for $x\to0$

So $f'$ exists everywhere, but is not continuous at $0$.

> [!WARNING]
> Never conclude "$f'(a)$ does not exist, because $\lim f'(x)$ does not exist". Only the reverse is safe: if $f$ is continuous and $\lim f'(x)=L$ from both sides, then $f'(a)=L$.

</details>

---

<a id="4-why-is-the-derivative-of-e-t"></a>
## 4. Why is the derivative of e to the x again e to the x?

![4. Why is the derivative of e to the x again e to the x?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\dfrac{a^{x+h}-a^x}h=a^x\cdot\dfrac{a^h-1}h$. So the slope is always proportional to the value. The factor $\displaystyle\lim\frac{a^h-1}h=\ln a$ is $0.69$ for $a=2$ and $1.10$ for $a=3$. In between lies the base with the factor exactly $1$: $e=2.718\ldots$

> [!NOTE]
> That is why $e$ appears wherever something grows in proportion to what is there.

</details>

---

<a id="5-inverse-function-the-slope-t"></a>
## 5. Inverse function: the slope turns over

![5. Inverse function: the slope turns over](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Mirror in $y=x$: a line of slope $m$ becomes one of slope $\dfrac1m$.

**Example:** $f(x)=x^3+x$, $f(1)=2$, $f'(1)=4$: $(f^{-1})'(2)=\dfrac14$. No formula for $f^{-1}$ is needed.

**Second derivative:** $\dfrac{d^2x}{dy^2}=-\dfrac{y_2}{y_1^3}$.

> [!WARNING]
> $\dfrac{dx}{dy}=\dfrac1{dy/dx}$ is right, but $\dfrac{d^2x}{dy^2}=\dfrac1{d^2y/dx^2}$ is wrong.

</details>

---

<a id="6-rolle-with-a-helper-function"></a>
## 6. Rolle with a helper function

![6. Rolle with a helper function](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Show:** there is $c$ with $f'(c)+f(c)=0$, if $f(a)=f(b)=0$.

Look for a function whose derivative contains the expression: $g(x)=e^xf(x)$, $g'=e^x(f+f')$. $g(a)=g(b)=0$, Rolle: done.

| Wanted | Helper $g$ |
|---|---|
| $f'+f=0$ | $e^xf$ |
| $f'+kf=0$ | $e^{kx}f$ |
| $xf'+f=0$ | $xf$ |
| $xf'-f=0$ | $\dfrac fx$ |
| $f'=2x$ | $f-x^2$ |

</details>

---

<a id="7-zeros-of-a-polynomial"></a>
## 7. Zeros of a polynomial

![7. Zeros of a polynomial](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If $\dfrac a3+\dfrac b2+c=0$, then $ax^2+bx+c=0$ has a solution in $(0,1)$.

**Proof:** $g(x)=\dfrac{ax^3}3+\dfrac{bx^2}2+cx$: $g(0)=0$ and $g(1)=0$. Rolle: $g'(x)=0$ somewhere in between.

**Counting:** $x^3+3x+1$ has $f'=3x^2+3\gt0$: at most one zero. Odd degree: at least one. So exactly one.

> [!TIP]
> Existence: intermediate values or Rolle. "At most": number of zeros of $f'$.

</details>

---

<a id="8-motion-in-the-sky"></a>
## 8. Motion in the sky

![8. Motion in the sky](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**A comet.** Kepler: $M=E-e\sin E$ ($M$ grows evenly with time). Implicit: $\dfrac{dE}{dM}=\dfrac1{1-e\cos E}$. Near the Sun ($E=0$) this is $\dfrac1{1-e}$, far away $\dfrac1{1+e}$. For $e=0.9$: $10$ against $0.53$. That is why comets rush past the Sun.

**The cycloid.** A point on a rolling wheel: $x=a(t-\sin t)$, $y=a(1-\cos t)$. $\dfrac{dy}{dx}=\cot\dfrac t2$. At the ground the tangent is vertical: a cusp.

**Speed and brightness.** From the light curve of an exploding star astronomers take the derivative: how fast it fades after the peak tells how bright the explosion really was, and from that the distance.

**A jump in the orbit.** When a rocket fires for a short time, the place is continuous, but the velocity jumps: continuous, not differentiable.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Continuity needs **three** equal numbers.
- [ ] Differentiable: test continuity first.
- [ ] $[x]$ has the derivative $0$ between the whole numbers.
- [ ] $x|x|$ is differentiable at $0$.
- [ ] $\sqrt{x^2}=|x|$, not $x$.
- [ ] Chain rule: do not forget the innermost factor.
- [ ] $x^x$: logarithm.
- [ ] Second derivative with a parameter: times $\frac{dt}{dx}$.
- [ ] $\sin^{-1}\frac{2x}{1+x^2}$: another formula for $|x|\gt1$.
- [ ] Angles in radians. $\sin x^\circ$ has the derivative $\frac\pi{180}\cos x^\circ$.

</details>

---

