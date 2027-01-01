# Continuity and Differentiability — Concepts

> **Class 12 · Maths · Chapter 5** — breaks and corners, all rules of differentiation, implicit, logarithmic and parametric form, second derivative, Rolle and Lagrange
> **Prerequisites:** limits and derivatives (Class 11, Ch 9), composition and inverse (Class 12, Ch 1), inverse trigonometric functions (Class 12, Ch 2)
> **JEE weightage:** Very high: two or three questions in every JEE Main paper (constants of a function in pieces, points without derivative, $\frac{dy}{dx}$ of a clever expression). In Advanced: $|x|$, $[x]$, equations with $f$, Rolle and Lagrange.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Continuity at a point](#1-continuity-at-a-point)
2. [Kinds of breaks](#2-kinds-of-breaks)
3. [Which functions are continuous?](#3-which-functions-are-continuo)
4. [Derivative at a point](#4-derivative-at-a-point)
5. [Differentiable means smooth](#5-differentiable-means-smooth)
6. [Table of derivatives](#6-table-of-derivatives)
7. [Product, quotient, chain](#7-product-quotient-chain)
8. [Implicit differentiation](#8-implicit-differentiation)
9. [Logarithmic differentiation](#9-logarithmic-differentiation)
10. [Parameter](#10-parameter)
11. [Second derivative](#11-second-derivative)

**Advanced (JEE Main & Advanced depth):**

12. [Functions in pieces: find the constants](#12-functions-in-pieces-find-the)
13. [Bars, brackets, max and min](#13-bars-brackets-max-and-min)
14. [Clever substitution](#14-clever-substitution)
15. [Many derivatives](#15-many-derivatives)
16. [Rolle and Lagrange](#16-rolle-and-lagrange)
17. [Equations with f'](#17-equations-with-f)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Continuity and Differentiability concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "continuous at $a$, find $k$" | limit left = limit right = value | [1](#1-continuity-at-a-point) |
| "which kind of break" | jump, hole, infinite, oscillating | [2](#2-kinds-of-breaks) |
| sums and products of known functions | continuous where defined | [3](#3-which-functions-are-continuo) |
| "from the definition", $f(a+3h)-f(a-h)$ | difference quotient, insert $f(a)$ | [4](#4-derivative-at-a-point) |
| "differentiable?", a bar | slope left = slope right | [5](#5-differentiable-means-smooth) |
| plain derivative | table, then layer by layer | [7](#7-product-quotient-chain) |
| $x$ and $y$ mixed | derive both sides, $y$ brings $y'$ | [8](#8-implicit-differentiation) |
| $x$ below **and** above | first $\ln$ | [9](#9-logarithmic-differentiation) |
| $x(t)$, $y(t)$ | $\frac{\dot y}{\dot x}$; second: derive again and divide by $\dot x$ | [10](#10-parameter) |
| "show that $y_2+\ldots=0$" | derive twice, remove roots early | [11](#11-second-derivative) |
| pieces with $a$ and $b$ | value and slope at the joint | [12](#12-functions-in-pieces-find-the) |
| $\lvert\ \rvert$, $[\ ]$, max | where does the piece change? | [13](#13-bars-brackets-max-and-min) |
| $\tan^{-1}$ of a long fraction | simplify by substitution first | [14](#14-clever-substitution) |
| hundredth derivative | pattern, partial fractions, Leibniz | [15](#15-many-derivatives) |
| "there is a $c$", number of solutions | Rolle, Lagrange | [16](#16-rolle-and-lagrange) |
| a rule $f(x+y)=\ldots$ and $f'(0)$ | difference quotient with the rule | [17](#17-equations-with-f) |

</details>

---

<a id="1-continuity-at-a-point"></a>
## 1. Continuity at a point

![1. Continuity at a point](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)}$$

Three numbers must be equal: limit from the left, limit from the right, value.

- on $[a,b]$: at the ends only the side from inside counts
- in pictures: the graph has no break at $a$

> [!TIP]
> Test only the **joints** of a function in pieces and the points where something is not defined. Everywhere else the known functions do it for you.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Continuity at one point.

**When does it fail?** The limit alone is not enough: the **value** must agree.

**Do not mix it up with.** $3$ numbers: left, right, value.

**Small example.** $\dfrac{\sin5x}x$, $f(0)=k$?

$k=5$.

**30-second question.** Root minus root?

<details><summary>Answer</summary>

Multiply by the conjugate.

</details>

</details>

📖 [Lesson 1: Three numbers that must agree](./00-learn.md#l1), [Lesson 3: Find k: limits in disguise](./00-learn.md#l3) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [A1](./02-solved-numericals.md#a1) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9)

---

<a id="2-kinds-of-breaks"></a>
## 2. Kinds of breaks

![2. Kinds of breaks](./assets/cards/c2.webp)

🎬 **Moving picture.** Two points walk to x = a from both sides. Left the graph meets, in the middle a hole, right a jump.

![Moving picture: approach](./assets/anim/approach.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Kind | What happens | Repair? |
|---|---|---|
| removable (hole) | limit exists, but $f(a)$ is missing or different | yes: set $f(a)$ = limit |
| jump | left limit $\ne$ right limit, both finite | no |
| infinite | at least one side runs to $\pm\infty$ | no |
| oscillating | $\sin\frac1x$ at $0$: no limit at all | no |

**Jump height** = $|\text{right}-\text{left}|$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Names of breaks.

**When does it fail?** A removable break is repaired by **one** value.

**Do not mix it up with.** Jump: both limits exist, different.

**Small example.** $[x]$ at $2$?

Jump.

**30-second question.** $\dfrac1x$ at $0$?

<details><summary>Answer</summary>

Infinite.

</details>

</details>

📖 [Lesson 2: Four kinds of breaks](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [A6](./02-solved-numericals.md#a6) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5)

---

<a id="3-which-functions-are-continuo"></a>
## 3. Which functions are continuous?

![3. Which functions are continuous?](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

On their whole domain: polynomials, $\sin$, $\cos$, $\tan$, $e^x$, $\ln x$, $\sqrt x$, $|x|$, inverse trigonometric functions.

- $f,g$ continuous $\Rightarrow$ $f\pm g$, $fg$, $\dfrac fg$ ($g\ne0$), $f\circ g$ continuous
- $[x]$: jumps at every whole number. $\lbrace x\rbrace$ too
- continuous $+$ discontinuous = discontinuous. Two discontinuous ones: anything can happen

**Intermediate values:** $f$ continuous on $[a,b]$, $f(a)$ and $f(b)$ with different signs $\Rightarrow$ a zero in between.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Without calculation.

**When does it fail?** A quotient breaks where the denominator is zero.

**Do not mix it up with.** $f\circ g$: continuous if both are.

**Small example.** $\tan x$: where not?

$\dfrac\pi2+n\pi$.

**30-second question.** Polynomials?

<details><summary>Answer</summary>

Everywhere.

</details>

</details>

📖 [Lesson 2: Four kinds of breaks](./00-learn.md#l2) · ✏️ [A6](./02-solved-numericals.md#a6) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5)

---

<a id="4-derivative-at-a-point"></a>
## 4. Derivative at a point

![4. Derivative at a point](./assets/cards/c4.webp)

🎬 **Moving picture.** The second point comes nearer and nearer. The secant turns into the tangent.

![Moving picture: secant](./assets/anim/secant.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h}$$

- slope of the tangent in $(a,f(a))$
- left: $f'(a^-)$ with $h\to0^-$. Right: $f'(a^+)$ with $h\to0^+$
- **differentiable** at $a$: both exist, are finite and equal

**Useful:** $\displaystyle\lim_{h\to0}\frac{f(a+mh)-f(a+nh)}h=(m-n)f'(a)$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Definition of the derivative.

**When does it fail?** $f'(a)$ is not the derivative of the number $f(a)$.

**Do not mix it up with.** Step $3h$: factor $3$.

**Small example.** $\dfrac{f(a+2h)-f(a)}h$?

$2f'(a)$.

**30-second question.** Inverse function?

<details><summary>Answer</summary>

$\dfrac1{f'(x)}$ at the right $x$.

</details>

</details>

📖 [Lesson 4: Derivative: the slope at one point](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [M3](./02-solved-numericals.md#m3) [M14](./02-solved-numericals.md#m14) [A4](./02-solved-numericals.md#a4) [A7](./02-solved-numericals.md#a7) [A11](./02-solved-numericals.md#a11) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6)

---

<a id="5-differentiable-means-smooth"></a>
## 5. Differentiable means smooth

![5. Differentiable means smooth](./assets/cards/c5.webp)

🎬 **Moving picture.** Look closer and closer. The smooth curve becomes a straight line, the corner stays a corner.

![Moving picture: zoom](./assets/anim/zoom.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{differentiable}\Rightarrow\text{continuous}\qquad\text{not the other way round}}$$

**Continuous, but no derivative:** corner ($|x|$ at $0$), cusp ($x^{2/3}$ at $0$), vertical tangent ($x^{1/3}$ at $0$).

> [!WARNING]
> $[x]$ **is** differentiable at every point that is not a whole number: $f'(x)=0$ there.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Smooth or corner.

**When does it fail?** Continuous does not mean differentiable.

**Do not mix it up with.** Differentiable: always continuous.

**Small example.** $\lvert x\rvert^3$ at $0$?

Smooth.

**30-second question.** $g(x)\lvert x-a\rvert$?

<details><summary>Answer</summary>

Smooth only if $g(a)=0$.

</details>

</details>

📖 [Lesson 5: Smooth or corner?](./00-learn.md#l5) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [A3](./02-solved-numericals.md#a3) [A7](./02-solved-numericals.md#a7) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM6](./06-iit-jee.md#jm6) [JA3](./06-iit-jee.md#ja3)

---

<a id="6-table-of-derivatives"></a>
## 6. Table of derivatives

![6. Table of derivatives](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $f$ | $f'$ | $f$ | $f'$ |
|---|---|---|---|
| $x^n$ | $nx^{n-1}$ | $\sin^{-1}x$ | $\dfrac1{\sqrt{1-x^2}}$ |
| $e^x$ | $e^x$ | $\cos^{-1}x$ | $-\dfrac1{\sqrt{1-x^2}}$ |
| $a^x$ | $a^x\ln a$ | $\tan^{-1}x$ | $\dfrac1{1+x^2}$ |
| $\ln\lvert x\rvert$ | $\dfrac1x$ | $\cot^{-1}x$ | $-\dfrac1{1+x^2}$ |
| $\sin x$ | $\cos x$ | $\sec^{-1}x$ | $\dfrac1{\lvert x\rvert\sqrt{x^2-1}}$ |
| $\cos x$ | $-\sin x$ | $\mathrm{cosec}^{-1}x$ | $-\dfrac1{\lvert x\rvert\sqrt{x^2-1}}$ |
| $\tan x$ | $\sec^2x$ | $\sec x$ | $\sec x\tan x$ |
| $\cot x$ | $-\mathrm{cosec}^2x$ | $\mathrm{cosec}\thinspace x$ | $-\mathrm{cosec}\thinspace x\cot x$ |

> [!TIP]
> All "co"-functions get a minus.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A known function.

**When does it fail?** $(\cos x)'=-\sin x$: minus.

**Do not mix it up with.** $a^x$: factor $\ln a$. $x^n$: factor $n$.

**Small example.** $(2^x)'$?

$2^x\ln2$.

**30-second question.** $(\tan^{-1}x)'$?

<details><summary>Answer</summary>

$\dfrac1{1+x^2}$.

</details>

</details>

📖 [Lesson 6: Rules: product, quotient, chain](./00-learn.md#l6) · ✏️ [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) · 🎓 [JA1](./06-iit-jee.md#ja1)

---

<a id="7-product-quotient-chain"></a>
## 7. Product, quotient, chain

![7. Product, quotient, chain](./assets/cards/c7.webp)

🎬 **Moving picture.** Three wheels. Each turns the next one faster: the factors are multiplied.

![Moving picture: gears](./assets/anim/gears.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$(uv)'=u'v+uv'\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$$

$$\boxed{\frac d{dx}f(g(x))=f'(g(x))\cdot g'(x)}$$

From outside to inside, layer by layer: $\left(\sin^3(x^2)\right)'=3\sin^2(x^2)\cdot\cos(x^2)\cdot2x$.

$|u|'=\dfrac{u}{|u|}u'$ for $u\ne0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Functions inside or beside others.

**When does it fail?** Forget no inner derivative.

**Do not mix it up with.** $u$ by $v$: $\dfrac{u'}{v'}$.

**Small example.** $(\sin2x)'$?

$2\cos2x$.

**30-second question.** Order of layers?

<details><summary>Answer</summary>

From outside to inside.

</details>

</details>

📖 [Lesson 6: Rules: product, quotient, chain](./00-learn.md#l6) · ✏️ [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) [B12](./02-solved-numericals.md#b12) · 🎓 [JA1](./06-iit-jee.md#ja1)

---

<a id="8-implicit-differentiation"></a>
## 8. Implicit differentiation

![8. Implicit differentiation](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$x$ and $y$ mixed in one equation: differentiate both sides with respect to $x$. Every $y$ brings a factor $\dfrac{dy}{dx}$.

**Example:** $x^2+y^2=25$: $2x+2y\dfrac{dy}{dx}=0$, $\dfrac{dy}{dx}=-\dfrac xy$.

**Shortcut** for $F(x,y)=0$: $\dfrac{dy}{dx}=-\dfrac{F_x}{F_y}$ ($F_x$: treat $y$ as a number, $F_y$: treat $x$ as a number).

> [!NOTE]
> Endless roots: $y=\sqrt{f+\sqrt{f+\ldots}}$ means $y^2=f+y$, so $y'=\dfrac{f'}{2y-1}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- $y$ cannot be freed easily.

**When does it fail?** $(xy)'=y+xy'$: two parts.

**Do not mix it up with.** Put the point in **after** the last derivative.

**Small example.** $x^2+y^2=25$ at $(3,4)$?

$-\dfrac34$.

**30-second question.** Endless root?

<details><summary>Answer</summary>

$y^2=\ldots+y$.

</details>

</details>

📖 [Lesson 8: Hidden functions: implicit](./00-learn.md#l8) · ✏️ [B9](./02-solved-numericals.md#b9) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [A8](./02-solved-numericals.md#a8) [A15](./02-solved-numericals.md#a15)

---

<a id="9-logarithmic-differentiation"></a>
## 9. Logarithmic differentiation

![9. Logarithmic differentiation](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $u^v$ and for long products: first $\ln$, then differentiate.
$$\boxed{y=u^v:\quad y'=u^v\left(v'\ln u+\frac{vu'}u\right)}$$

$x^x$: $y'=x^x(1+\ln x)$.

> [!WARNING]
> $x^x$ is neither $x^n$ nor $a^x$. $\ln(u+v)$ cannot be split: a sum $x^x+x^{\sin x}$ is done **term by term**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Powers with $x$ in both places.

**When does it fail?** $\ln(a+b)\ne\ln a+\ln b$: each summand alone.

**Do not mix it up with.** $y'=y\cdot(\ln y)'$.

**Small example.** $(x^x)'$?

$x^x(1+\ln x)$.

**30-second question.** Long products?

<details><summary>Answer</summary>

$\ln$ makes a sum.

</details>

</details>

📖 [Lesson 9: Variable below and above: the logarithm](./00-learn.md#l9) · ✏️ [B10](./02-solved-numericals.md#b10) [M7](./02-solved-numericals.md#m7) [A9](./02-solved-numericals.md#a9)

---

<a id="10-parameter"></a>
## 10. Parameter

![10. Parameter](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$x=x(t)$, $y=y(t)$:
$$\boxed{\frac{dy}{dx}=\frac{dy/dt}{dx/dt}\qquad\frac{d^2y}{dx^2}=\frac d{dt}\left(\frac{dy}{dx}\right)\cdot\frac{dt}{dx}}$$

**Derivative of $u$ with respect to $v$:** $\dfrac{du}{dv}=\dfrac{u'}{v'}$.

> [!WARNING]
> $\dfrac{d^2y}{dx^2}$ is **not** $\dfrac{d^2y/dt^2}{d^2x/dt^2}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Parameter.

**When does it fail?** $y''\ne\dfrac{\ddot y}{\ddot x}$.

**Do not mix it up with.** $y''=\dfrac{d(y')}{dt}:\dot x$.

**Small example.** $x=t^2$, $y=t^3$?

$y'=\dfrac32t$.

**30-second question.** Then $y''$?

<details><summary>Answer</summary>

$\dfrac3{4t}$.

</details>

</details>

📖 [Lesson 10: Two hands of a clock: parameter](./00-learn.md#l10) · ✏️ [B11](./02-solved-numericals.md#b11) [M8](./02-solved-numericals.md#m8) [A10](./02-solved-numericals.md#a10)

---

<a id="11-second-derivative"></a>
## 11. Second derivative

![11. Second derivative](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Derivative of the derivative. Motion: place, speed, acceleration.

**Proof questions** ("show that $(1-x^2)y_2-xy_1=0$"):

1. differentiate once
2. remove the root: bring it to the other side, square if necessary
3. differentiate again, divide

**Example:** $y=\sin^{-1}x$: $\sqrt{1-x^2}\thinspace y_1=1$, $(1-x^2)y_1^2=1$, so $(1-x^2)y_2-xy_1=0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- $y_2$ in an equation.

**When does it fail?** Do not derive with the root still in it.

**Do not mix it up with.** Square first, then derive, then divide.

**Small example.** $y=e^{2x}$: $y''$?

$4y$.

**30-second question.** $y=\sin3x$?

<details><summary>Answer</summary>

$y''=-9y$.

</details>

</details>

📖 [Lesson 11: Again and again: higher derivatives](./00-learn.md#l11) · ✏️ [B13](./02-solved-numericals.md#b13) [M10](./02-solved-numericals.md#m10) [A8](./02-solved-numericals.md#a8) [A11](./02-solved-numericals.md#a11) · 🎓 [JA6](./06-iit-jee.md#ja6) [JA7](./06-iit-jee.md#ja7)

---

<a id="12-functions-in-pieces-find-the"></a>
## 12. Functions in pieces: find the constants

![12. Functions in pieces: find the constants](./assets/cards/c12.webp)

🎬 **Moving picture.** First the right piece is moved until it meets, then turned until it has the same slope.

![Moving picture: joint](./assets/anim/joint.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At the joint $a$:

1. **continuous:** left limit = right limit = $f(a)$. One equation
2. **differentiable:** also left slope = right slope. Second equation

**Example:** $f(x)=x^2$ for $x\le1$, $ax+b$ for $x\gt1$: $1=a+b$ and $2=a$: $a=2$, $b=-1$.

> [!WARNING]
> First continuity, then slopes. With slopes alone one could join two parallel pieces that do not meet.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Two pieces shall fit.

**When does it fail?** Slope alone is not enough: first the value.

**Do not mix it up with.** Two conditions, two letters.

**Small example.** $x^2$ and $ax+b$ at $3$?

$a=6$, $b=-9$.

**30-second question.** Only "continuous"?

<details><summary>Answer</summary>

One condition.

</details>

</details>

📖 [Lesson 12: Joining two pieces](./00-learn.md#l12) · ✏️ [B14](./02-solved-numericals.md#b14) [M11](./02-solved-numericals.md#m11) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="13-bars-brackets-max-and-min"></a>
## 13. Bars, brackets, max and min

![13. Bars, brackets, max and min](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $|f(x)|$: corner where $f$ **changes its sign with slope** $\ne0$. Double zero: no corner
- $(x-a)|x-a|$: differentiable at $a$, derivative $0$. $|x-a|$ alone: not
- $g(x)|x-a|$ is differentiable at $a$ $\iff$ $g(a)=0$ ($g$ continuous)
- $\max(f,g)$, $\min(f,g)$: corner where the graphs cross
- $[f(x)]$: test where $f(x)$ is a whole number. At an extremum it may still be continuous

> [!TIP]
> $x^n\sin\frac1x$ with $f(0)=0$: continuous at $0$ for $n\ge1$, differentiable for $n\ge2$, derivative continuous for $n\ge3$ (whole $n$).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Bars, floor, larger one.

**When does it fail?** Floor jumps only where the inside **passes** a whole number.

**Do not mix it up with.** Corner: simple zero inside the bar.

**Small example.** $\lvert x^2-1\rvert$: corners?

$\pm1$.

**30-second question.** $\lvert(x-1)^2\rvert$?

<details><summary>Answer</summary>

None.

</details>

</details>

📖 [Lesson 13: Bars, brackets, the larger one](./00-learn.md#l13) · ✏️ [M4](./02-solved-numericals.md#m4) [M12](./02-solved-numericals.md#m12) [A3](./02-solved-numericals.md#a3) [A6](./02-solved-numericals.md#a6) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="14-clever-substitution"></a>
## 14. Clever substitution

![14. Clever substitution](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Before differentiating a monster, simplify.

| Seen | Put |
|---|---|
| $\sin^{-1}\frac{2x}{1+x^2}$, $\cos^{-1}\frac{1-x^2}{1+x^2}$, $\tan^{-1}\frac{2x}{1-x^2}$ | $x=\tan\theta$ |
| $\sin^{-1}(2x\sqrt{1-x^2})$, $\sin^{-1}(3x-4x^3)$ | $x=\sin\theta$ |
| $\tan^{-1}\frac{\sqrt{1+x^2}-1}x$ | $x=\tan\theta$ |
| $\tan^{-1}\frac{a+x}{1-ax}$ | $\tan^{-1}a+\tan^{-1}x$ |

**Inverse function:** $(f^{-1})'(b)=\dfrac1{f'(a)}$ with $b=f(a)$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Inverse functions of long terms.

**When does it fail?** Look at the allowed $x$: another piece has another sign.

**Do not mix it up with.** $1+x^2$: tan. $1-x^2$: sin.

**Small example.** $\cos^{-1}(1-2x^2)$, $0\lt x\lt1$?

$2\sin^{-1}x$.

**30-second question.** First or last step?

<details><summary>Answer</summary>

First simplify, then derive.

</details>

</details>

📖 [Lesson 7: Simplify before you differentiate](./00-learn.md#l7) · ✏️ [B15](./02-solved-numericals.md#b15) [M9](./02-solved-numericals.md#m9) [M13](./02-solved-numericals.md#m13) [A5](./02-solved-numericals.md#a5)

---

<a id="15-many-derivatives"></a>
## 15. Many derivatives

![15. Many derivatives](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $y$ | $n$-th derivative |
|---|---|
| $e^{ax}$ | $a^ne^{ax}$ |
| $\sin(ax+b)$ | $a^n\sin\left(ax+b+\frac{n\pi}2\right)$ |
| $\dfrac1{x+a}$ | $\dfrac{(-1)^nn!}{(x+a)^{n+1}}$ |
| $x^n$ | $n!$ |

**Leibniz:** $(uv)''=u''v+2u'v'+uv''$, coefficients as in the binomial theorem.

**Polynomial with a double zero** at $a$: $P(a)=P'(a)=0$. Triple: $P''(a)=0$ as well.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- "$n$-th derivative".

**When does it fail?** $x^2$ has only two derivatives that are not zero.

**Do not mix it up with.** $\dfrac1{1-x}$: $n!$ at $0$.

**Small example.** $\sin x$, number $4$?

$\sin x$.

**30-second question.** Product?

<details><summary>Answer</summary>

Leibniz: like the binomial formula.

</details>

</details>

📖 [Lesson 11: Again and again: higher derivatives](./00-learn.md#l11) · ✏️ [A12](./02-solved-numericals.md#a12) · 🎓 [JA6](./06-iit-jee.md#ja6) [JA7](./06-iit-jee.md#ja7)

---

<a id="16-rolle-and-lagrange"></a>
## 16. Rolle and Lagrange

![16. Rolle and Lagrange](./assets/cards/c16.webp)

🎬 **Moving picture.** The tangent runs along the curve. At one place it is parallel to the chord.

![Moving picture: mean](./assets/anim/mean.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f$ continuous on $[a,b]$, differentiable on $(a,b)$.

$$\boxed{\text{Rolle: }f(a)=f(b)\Rightarrow f'(c)=0\qquad\text{Lagrange: }f'(c)=\frac{f(b)-f(a)}{b-a}}$$

for at least one $c$ in $(a,b)$.

- between two zeros of $f$ lies at least one zero of $f'$
- so: $f'$ has at most $k$ zeros $\Rightarrow$ $f$ has at most $k+1$
- $|f'(x)|\le M$ $\Rightarrow$ $|f(b)-f(a)|\le M|b-a|$

> [!WARNING]
> $f(x)=|x|$ on $[-1,1]$: equal ends, but no $c$. The corner breaks the condition.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Existence of a place.

**When does it fail?** Check the conditions: continuous, differentiable.

**Do not mix it up with.** Rolle: equal heights. Lagrange: slope of the chord.

**Small example.** $x^2$ on $[1,3]$?

$c=2$.

**30-second question.** $f'\gt0$: zeros?

<details><summary>Answer</summary>

At most one.

</details>

</details>

📖 [Lesson 14: Rolle and Lagrange](./00-learn.md#l14) · ✏️ [M15](./02-solved-numericals.md#m15) [A13](./02-solved-numericals.md#a13) [A14](./02-solved-numericals.md#a14) · 🎓 [JA7](./06-iit-jee.md#ja7)

---

<a id="17-equations-with-f"></a>
## 17. Equations with f'

![17. Equations with f'](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Pattern:** $f(x+y)=\ldots$ and $f'(0)$ given:
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h\quad\text{and put in the rule for }f(x+h)$$

| Rule | Solution |
|---|---|
| $f(x+y)=f(x)+f(y)$ | $f'(0)\cdot x$ |
| $f(x+y)=f(x)f(y)$ | $e^{f'(0)x}$ |
| $f(xy)=f(x)+f(y)$ | $f'(1)\ln x$ |

$|f(x)-f(y)|\le(x-y)^2$ for all $x,y$: divide by $|x-y|$: $f'=0$, $f$ constant.

**L'Hospital** ($\frac00$ or $\frac\infty\infty$): $\lim\dfrac fg=\lim\dfrac{f'}{g'}$, if the right side exists.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- Functional equation with slope.

**When does it fail?** Put in $0$ first: it gives $f(0)$.

**Do not mix it up with.** $\dfrac{f(x+h)-f(x)}h$ with the rule.

**Small example.** $f(x+y)=f(x)f(y)$, $f'(0)=2$?

$f=e^{2x}$.

**30-second question.** After integrating?

<details><summary>Answer</summary>

$f(0)$ gives the constant.

</details>

</details>

📖 [Lesson 15: Rules that contain f and its slope](./00-learn.md#l15) · ✏️ [A2](./02-solved-numericals.md#a2)

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Continuity at a point | [B1](./02-solved-numericals.md#b1--a-simple-joint), [B2](./02-solved-numericals.md#b2--fill-the-hole), [P1](./03-practice.md#p1--polynomial-joint), [P2](./03-practice.md#p2--find-k), [P3](./03-practice.md#p3--points-of-discontinuity) | [M1](./02-solved-numericals.md#m1--cosine-at-the-joint), [P16](./03-practice.md#p16--two-limits) | [A1](./02-solved-numericals.md#a1--two-constants-three-pieces) |
| Kinds of breaks | [B3](./02-solved-numericals.md#b3--which-kind-of-break), [P4](./03-practice.md#p4--repair) | [P17](./03-practice.md#p17--height-of-the-jump) | [P31](./03-practice.md#p31--continuous-where) |
| Continuous functions | [P3](./03-practice.md#p3--points-of-discontinuity) | [M2](./02-solved-numericals.md#m2--three-to-the-x), [P18](./03-practice.md#p18--composition-with-a-gap) | [A6](./02-solved-numericals.md#a6--floor-of-a-square), [P32](./03-practice.md#p32--two-breaks) |
| Derivative from the definition | [B4](./02-solved-numericals.md#b4--from-the-definition), [P5](./03-practice.md#p5--slope-by-definition) | [M3](./02-solved-numericals.md#m3--shifted-steps), [P19](./03-practice.md#p19--difference-quotient) | [A2](./02-solved-numericals.md#a2--a-rule-for-sums), [P33](./03-practice.md#p33--with-an-exponent) |
| Corners, smoothness | [B5](./02-solved-numericals.md#b5--the-corner), [B6](./02-solved-numericals.md#b6--product-with-a-bar), [P6](./03-practice.md#p6--corners) | [M4](./02-solved-numericals.md#m4--how-many-corners), [P20](./03-practice.md#p20--two-bars) | [A3](./02-solved-numericals.md#a3--where-is-it-smooth), [A7](./02-solved-numericals.md#a7--which-statements-hold), [P34](./03-practice.md#p34--greatest-and-bars) |
| Rules and chain | [B7](./02-solved-numericals.md#b7--three-layers), [B8](./02-solved-numericals.md#b8--root-and-logarithm), [P7](./03-practice.md#p7--chain), [P8](./03-practice.md#p8--two-logarithms), [P9](./03-practice.md#p9--degrees) | [P21](./03-practice.md#p21--simplify-first) | [P35](./03-practice.md#p35--product-of-many) |
| Implicit | [B9](./02-solved-numericals.md#b9--mixed-equation), [P10](./03-practice.md#p10--circle) | [M5](./02-solved-numericals.md#m5--sine-and-cosine-mixed), [M6](./02-solved-numericals.md#m6--endless-root), [P22](./03-practice.md#p22--cube-curve) | [A8](./02-solved-numericals.md#a8--implicit-twice), [P36](./03-practice.md#p36--root-of-a-root) |
| Logarithmic | [B10](./02-solved-numericals.md#b10--variable-in-the-exponent), [P11](./03-practice.md#p11--tower) | [M7](./02-solved-numericals.md#m7--powers-on-both-sides), [P23](./03-practice.md#p23--long-product) | [A9](./02-solved-numericals.md#a9--sum-of-powers), [P37](./03-practice.md#p37--endless-tower) |
| Parameter, u against v | [B11](./02-solved-numericals.md#b11--parabola-with-a-parameter), [B12](./02-solved-numericals.md#b12--one-against-the-other), [P12](./03-practice.md#p12--ellipse), [P13](./03-practice.md#p13--against-a-square) | [M8](./02-solved-numericals.md#m8--cycloid), [M9](./02-solved-numericals.md#m9--arctangent-against-arcsine), [P24](./03-practice.md#p24--roots-with-a-parameter) | [A10](./02-solved-numericals.md#a10--circle-with-a-parameter), [P38](./03-practice.md#p38--cube-of-the-arc) |
| Second derivative | [B13](./02-solved-numericals.md#b13--a-differential-equation), [P14](./03-practice.md#p14--twice) | [M10](./02-solved-numericals.md#m10--second-derivative-relation), [P25](./03-practice.md#p25--relation-of-derivatives) | [A8](./02-solved-numericals.md#a8--implicit-twice), [A10](./02-solved-numericals.md#a10--circle-with-a-parameter) |
| Constants of the pieces | [B14](./02-solved-numericals.md#b14--two-constants) | [M11](./02-solved-numericals.md#m11--smooth-joint), [P26](./03-practice.md#p26--logarithm-and-line) | [A1](./02-solved-numericals.md#a1--two-constants-three-pieces), [A4](./02-solved-numericals.md#a4--smooth-exponential), [P39](./03-practice.md#p39--smooth-parabola) |
| Bars, brackets, max |  | [M4](./02-solved-numericals.md#m4--how-many-corners), [M12](./02-solved-numericals.md#m12--the-larger-one), [P27](./03-practice.md#p27--the-smaller-one) | [A3](./02-solved-numericals.md#a3--where-is-it-smooth), [A6](./02-solved-numericals.md#a6--floor-of-a-square), [A7](./02-solved-numericals.md#a7--which-statements-hold), [P34](./03-practice.md#p34--greatest-and-bars), [P40](./03-practice.md#p40--third-power-of-a-bar) |
| Substitution, inverse function | [B15](./02-solved-numericals.md#b15--first-simplify), [P15](./03-practice.md#p15--hidden-straight-line) | [M13](./02-solved-numericals.md#m13--arcsine-beyond-one), [M14](./02-solved-numericals.md#m14--without-the-inverse), [P28](./03-practice.md#p28--arctangent-of-a-fraction) | [A5](./02-solved-numericals.md#a5--match-the-derivative), [A11](./02-solved-numericals.md#a11--derivative-of-the-inverse), [P41](./03-practice.md#p41--inverse-at-a-point) |
| Many derivatives |  | [P29](./03-practice.md#p29--tenth-derivative) | [A12](./02-solved-numericals.md#a12--derivative-number-100), [P42](./03-practice.md#p42--triple-zero) |
| Rolle and Lagrange |  | [M15](./02-solved-numericals.md#m15--parallel-to-the-chord), [P30](./03-practice.md#p30--rolles-place) | [A13](./02-solved-numericals.md#a13--at-least-one), [A14](./02-solved-numericals.md#a14--how-far-can-it-get), [P43](./03-practice.md#p43--at-most) |
| Equations with f' |  |  | [A2](./02-solved-numericals.md#a2--a-rule-for-sums), [A15](./02-solved-numericals.md#a15--a-comet-near-the-sun), [P44](./03-practice.md#p44--exponential-rule), [P45](./03-practice.md#p45--very-flat) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Continuous: left limit = right limit = value. Differentiable: left slope = right slope, both finite; then also continuous. Chain rule: outside times inside. $y=u^v$: take $\ln$. Parameter: $\frac{dy}{dx}=\frac{\dot y}{\dot x}$, second derivative: once more by $t$, times $\frac{dt}{dx}$. Joint: first meet, then same slope. $g(x)|x-a|$ smooth only for $g(a)=0$. Lagrange: somewhere the tangent is parallel to the chord.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
