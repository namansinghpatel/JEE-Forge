# Inverse Trigonometric Functions — Concepts

> **Class 12 · Maths · Chapter 2** — principal values, the zigzag graphs, conversions, sums with the $\pi$ correction, equations and series
> **Prerequisites:** trigonometry (Class 11, Ch 8), inverse of a function (Class 12, Ch 1)
> **JEE weightage:** High: one question in almost every JEE Main paper (domain, sum of a series, equation). In Advanced often inside limits, integrals and range questions.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [What is it?](#1-what-is-it)
2. [Domain and range](#2-domain-and-range)
3. [Negative inputs](#3-negative-inputs)
4. [There and back](#4-there-and-back)
5. [Partners that add to 90°](#5-partners-that-add-to-90)
6. [One over x](#6-one-over-x)
7. [Changing the function: draw the triangle](#7-changing-the-function-draw-t)
8. [Adding two arctangents](#8-adding-two-arctangents)
9. [Double angles](#9-double-angles)
10. [Simplify by substitution](#10-simplify-by-substitution)

**Advanced (JEE Main & Advanced depth):**

11. [Zigzag graphs](#11-zigzag-graphs)
12. [Outside the usual range](#12-outside-the-usual-range)
13. [Adding sines and cosines](#13-adding-sines-and-cosines)
14. [Three angles](#14-three-angles)
15. [Equations](#15-equations)
16. [Telescoping series](#16-telescoping-series)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Inverse Trigonometric Functions concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "find $\sin^{-1}\ldots$" | which angle **in the range** has this value? | [1](#1-what-is-it) |
| domain | input between $-1$ and $1$ (sine, cosine) | [2](#2-domain-and-range) |
| a negative input | minus in front, or $\pi-\ldots$ (cos, cot, sec) | [3](#3-negative-inputs) |
| $\sin^{-1}(\sin\ldots)$, angle too large | bring it back into the range | [4](#4-there-and-back) |
| $\sin^{-1}x$ and $\cos^{-1}x$ together | $\frac\pi2$ | [5](#5-partners-that-add-to-90) |
| cosec, sec, cot | turn the input over | [6](#6-one-over-x) |
| $\tan(\cos^{-1}\ldots)$ | draw the triangle | [7](#7-changing-the-function-draw-t) |
| two arctangents | $\frac{x+y}{1-xy}$; $xy\gt1$: $+\pi$ | [8](#8-adding-two-arctangents) |
| $2\tan^{-1}x$, $\frac{2x}{1+x^2}$ | double angle; check $\lvert x\rvert$ against $1$ | [9](#9-double-angles) |
| roots like $\sqrt{1-x^2}$, $\sqrt{1+x^2}$ | $x=\sin\theta$, $x=\tan\theta$ | [10](#10-simplify-by-substitution) |
| "how many solutions" with $\sin^{-1}(\sin x)$ | draw the zigzag | [11](#11-zigzag-graphs) |
| $x$ beyond $1$ | correction with $\pi$ | [12](#12-outside-the-usual-range) |
| two arcsines | $\sin(A+B)$ with two triangles; is $A+B\gt\frac\pi2$? | [13](#13-adding-sines-and-cosines) |
| three arctangents | sum $\pi$: $x+y+z=xyz$ | [14](#14-three-angles) |
| equation | solve, then **test** every value | [15](#15-equations) |
| long sum of arctangents | write as a difference, it collapses | [16](#16-telescoping-series) |

</details>

---

<a id="1-what-is-it"></a>
## 1. What is it?

![1. What is it?](./assets/cards/c1.webp)

🎬 **Moving picture.** A point runs round the circle. The same height comes twice in each round. Only the right half belongs to the inverse sine.

![Moving picture: wheel](./assets/anim/wheel.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\sin^{-1}x$ = **the angle whose sine is** $x$.

$\sin\theta=\frac12$ has endless solutions. For a function we may keep only **one**: cut out a piece where sine is one-one and reaches all values from $-1$ to $1$.

> [!WARNING]
> $\sin^{-1}x\ne\dfrac1{\sin x}$. The $-1$ means "back", as in $f^{-1}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- A plain value.

**When does it fail?** $\sin^{-1}x$ is no fraction $\dfrac1{\sin x}$.

**Do not mix it up with.** Input: number. Output: angle.

**Small example.** $\cos^{-1}0$?

$\dfrac\pi2$.

**30-second question.** $\sin^{-1}2$?

<details><summary>Answer</summary>

Does not exist.

</details>

</details>

📖 [Lesson 1: Which angle has this sine?](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) · 🎓 [JA1](./06-iit-jee.md#ja1)

---

<a id="2-domain-and-range"></a>
## 2. Domain and range

![2. Domain and range](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Function | Domain | Range (principal values) | Runs |
|---|---|---|---|
| $\sin^{-1}x$ | $[-1,1]$ | $\left[-\frac\pi2,\frac\pi2\right]$ | up |
| $\cos^{-1}x$ | $[-1,1]$ | $[0,\pi]$ | down |
| $\tan^{-1}x$ | $\mathbb R$ | $\left(-\frac\pi2,\frac\pi2\right)$ | up |
| $\cot^{-1}x$ | $\mathbb R$ | $(0,\pi)$ | down |
| $\sec^{-1}x$ | $\lvert x\rvert\ge1$ | $[0,\pi]\setminus\left\lbrace \frac\pi2\right\rbrace$ | up on each piece |
| $\mathrm{cosec}^{-1}x$ | $\lvert x\rvert\ge1$ | $\left[-\frac\pi2,\frac\pi2\right]\setminus\lbrace 0\rbrace$ | down on each piece |

> [!TIP]
> Two families: $\sin,\tan,\mathrm{cosec}$ live around $0$. $\cos,\cot,\sec$ live between $0$ and $\pi$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Domain or range.

**When does it fail?** $\cos^{-1}$ gives no negative angles.

**Do not mix it up with.** $\sin^{-1},\tan^{-1}$: $-\dfrac\pi2$ to $\dfrac\pi2$. $\cos^{-1},\cot^{-1}$: $0$ to $\pi$.

**Small example.** Domain of $\cos^{-1}(x-1)$?

$[0,2]$.

**30-second question.** Largest value of $\sin^{-1}$?

<details><summary>Answer</summary>

$\dfrac\pi2$.

</details>

</details>

📖 [Lesson 2: Six functions, two families](./00-learn.md#l2) · ✏️ [B4](./02-solved-numericals.md#b4) [M1](./02-solved-numericals.md#m1) [M14](./02-solved-numericals.md#m14) [A9](./02-solved-numericals.md#a9) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM8](./06-iit-jee.md#jm8) [JA1](./06-iit-jee.md#ja1)

---

<a id="3-negative-inputs"></a>
## 3. Negative inputs

![3. Negative inputs](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sin^{-1}(-x)=-\sin^{-1}x\qquad\cos^{-1}(-x)=\pi-\cos^{-1}x}$$

- like sine: $\tan^{-1}$, $\mathrm{cosec}^{-1}$ (odd)
- like cosine: $\cot^{-1}$, $\sec^{-1}$ (take from $\pi$)

**Example:** $\cos^{-1}\left(-\frac12\right)=\pi-\frac\pi3=\frac{2\pi}3$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Minus inside.

**When does it fail?** $\cos^{-1}(-x)\ne-\cos^{-1}x$.

**Do not mix it up with.** sin, tan, cosec: $-$. cos, cot, sec: $\pi-$.

**Small example.** $\cos^{-1}\left(-\dfrac12\right)$?

$\dfrac{2\pi}3$.

**30-second question.** $\tan^{-1}(-\sqrt3)$?

<details><summary>Answer</summary>

$-\dfrac\pi3$.

</details>

</details>

📖 [Lesson 3: Negative inputs](./00-learn.md#l3) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [A2](./02-solved-numericals.md#a2) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA7](./06-iit-jee.md#ja7)

---

<a id="4-there-and-back"></a>
## 4. There and back

![4. There and back](./assets/cards/c4.webp)

🎬 **Moving picture.** The angle grows and grows. But the inverse sine of its sine only climbs up and down between -90° and 90°.

![Moving picture: saw](./assets/anim/saw.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Always:** $\sin(\sin^{-1}x)=x$ for $x$ in the domain.

**The other way round only inside the range:**
$$\boxed{\sin^{-1}(\sin\theta)=\theta\iff-\tfrac\pi2\le\theta\le\tfrac\pi2}$$

Otherwise look for the angle **with the same sine inside the range**.

**Example:** $\sin^{-1}\left(\sin\frac{2\pi}3\right)=\frac\pi3$, because $\sin\frac{2\pi}3=\sin\frac\pi3$.

> [!WARNING]
> The input may be in radians without $\pi$: $\cos^{-1}(\cos5)=2\pi-5$, not $5$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- A function and its inverse meet.

**When does it fail?** $\sin^{-1}(\sin x)=x$ only inside the range.

**Do not mix it up with.** sin: $\pi-x$. cos: $2\pi-x$. tan: $x-\pi$.

**Small example.** $\sin^{-1}\left(\sin\dfrac{2\pi}3\right)$?

$\dfrac\pi3$.

**30-second question.** $\sin(\sin^{-1}x)$?

<details><summary>Answer</summary>

Always $x$.

</details>

</details>

📖 [Lesson 4: There and back: the zigzag](./00-learn.md#l4) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A6](./02-solved-numericals.md#a6) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6)

---

<a id="5-partners-that-add-to-90"></a>
## 5. Partners that add to 90°

![5. Partners that add to 90°](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sin^{-1}x+\cos^{-1}x=\frac\pi2\qquad\tan^{-1}x+\cot^{-1}x=\frac\pi2\qquad\sec^{-1}x+\mathrm{cosec}^{-1}x=\frac\pi2}$$

True for every $x$ of the domain. In a right triangle: sine of one acute angle = cosine of the other.

> [!TIP]
> Sine and cosine mixed in one equation? Replace $\cos^{-1}x$ by $\frac\pi2-\sin^{-1}x$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Sine and cosine partner.

**When does it fail?** The same $x$ must stand in both.

**Do not mix it up with.** Also tan with cot, sec with cosec.

**Small example.** $\sin^{-1}x=\dfrac\pi5$: $\cos^{-1}x$?

$\dfrac{3\pi}{10}$.

**30-second question.** Sum of squares given?

<details><summary>Answer</summary>

$u$ and $\dfrac\pi2-u$.

</details>

</details>

📖 [Lesson 5: Partners that make 90°](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [B15](./02-solved-numericals.md#b15) [M4](./02-solved-numericals.md#m4) [A4](./02-solved-numericals.md#a4) [A5](./02-solved-numericals.md#a5) [A10](./02-solved-numericals.md#a10) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2)

---

<a id="6-one-over-x"></a>
## 6. One over x

![6. One over x](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $\sec^{-1}x=\cos^{-1}\dfrac1x$, $\quad\mathrm{cosec}^{-1}x=\sin^{-1}\dfrac1x$ for $|x|\ge1$
- $\cot^{-1}x=\tan^{-1}\dfrac1x$ for $x\gt0$, but $\pi+\tan^{-1}\dfrac1x$ for $x\lt0$

$$\boxed{\tan^{-1}x+\tan^{-1}\frac1x=\begin{cases}\ \ \frac\pi2&x\gt0\\-\frac\pi2&x\lt0\end{cases}}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- $\sec^{-1}$, $\mathrm{cosec}^{-1}$, $\cot^{-1}$.

**When does it fail?** $\cot^{-1}x=\tan^{-1}\dfrac1x$ only for $x\gt0$.

**Do not mix it up with.** $\sec^{-1}x=\cos^{-1}\dfrac1x$.

**Small example.** $\sec^{-1}2$?

$\dfrac\pi3$.

**30-second question.** $x\lt0$, cot?

<details><summary>Answer</summary>

$\pi+\tan^{-1}\dfrac1x$.

</details>

</details>

📖 [Lesson 2: Six functions, two families](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM8](./06-iit-jee.md#jm8) [JA1](./06-iit-jee.md#ja1)

---

<a id="7-changing-the-function-draw-t"></a>
## 7. Changing the function: draw the triangle

![7. Changing the function: draw the triangle](./assets/cards/c7.webp)

🎬 **Moving picture.** x grows. The triangle shows sine, cosine and tangent of the same angle.

![Moving picture: triangle](./assets/anim/triangle.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\theta=\sin^{-1}x$ with $0\le x\lt1$: opposite $x$, hypotenuse $1$, so adjacent $\sqrt{1-x^2}$.
$$\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}=\tan^{-1}\frac x{\sqrt{1-x^2}}$$

- $\cos(\sin^{-1}x)=\sqrt{1-x^2}$ for **all** $x$ in $[-1,1]$
- $\sin(\tan^{-1}x)=\dfrac x{\sqrt{1+x^2}}$, $\ \cos(\tan^{-1}x)=\dfrac1{\sqrt{1+x^2}}$

> [!WARNING]
> $\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}$ fails for negative $x$: left negative, right positive.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- One function of another inverse one.

**When does it fail?** The sign comes from the quadrant, not from the triangle.

**Do not mix it up with.** From inside to outside.

**Small example.** $\sin\left(\cos^{-1}\dfrac35\right)$?

$\dfrac45$.

**30-second question.** $\cos(\tan^{-1}x)$?

<details><summary>Answer</summary>

$\dfrac1{\sqrt{1+x^2}}$.

</details>

</details>

📖 [Lesson 6: One triangle, all functions](./00-learn.md#l6) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JA5](./06-iit-jee.md#ja5)

---

<a id="8-adding-two-arctangents"></a>
## 8. Adding two arctangents

![8. Adding two arctangents](./assets/cards/c8.webp)

🎬 **Moving picture.** Two angles are put together. As soon as they pass 90°, the formula shows an angle that is 180° too small.

![Moving picture: sum](./assets/anim/sum.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}+\begin{cases}0&xy\lt1\\\ \ \pi&xy\gt1,\ x,y\gt0\\-\pi&xy\gt1,\ x,y\lt0\end{cases}}$$

$$\tan^{-1}x-\tan^{-1}y=\tan^{-1}\frac{x-y}{1+xy}\qquad(xy\gt-1)$$

$xy=1$: the sum is $\pm\frac\pi2$.

**Example:** $\tan^{-1}2+\tan^{-1}3=\pi+\tan^{-1}(-1)=\dfrac{3\pi}4$.

> [!TIP]
> Estimate first: both angles are above $45^\circ$, so the sum is above $90^\circ$. A negative result cannot be right.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- $\tan^{-1}x\pm\tan^{-1}y$.

**When does it fail?** First look at $xy$.

**Do not mix it up with.** $xy\lt1$: formula. $xy\gt1$, both positive: $+\pi$.

**Small example.** $\tan^{-1}1+\tan^{-1}1$?

$\dfrac\pi2$: $xy=1$.

**30-second question.** Difference?

<details><summary>Answer</summary>

$\dfrac{x-y}{1+xy}$.

</details>

</details>

📖 [Lesson 7: Adding two arctangents](./00-learn.md#l7) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [M12](./02-solved-numericals.md#m12) [A12](./02-solved-numericals.md#a12) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JM7](./06-iit-jee.md#jm7)

---

<a id="9-double-angles"></a>
## 9. Double angles

![9. Double angles](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $|x|\lt1$:
$$2\tan^{-1}x=\tan^{-1}\frac{2x}{1-x^2}=\sin^{-1}\frac{2x}{1+x^2}$$

$$2\tan^{-1}x=\cos^{-1}\frac{1-x^2}{1+x^2}\quad(x\ge0)$$

- $2\sin^{-1}x=\sin^{-1}\left(2x\sqrt{1-x^2}\right)$ for $|x|\le\frac1{\sqrt2}$
- $3\sin^{-1}x=\sin^{-1}(3x-4x^3)$ for $|x|\le\frac12$
- $3\tan^{-1}x=\tan^{-1}\dfrac{3x-x^3}{1-3x^2}$ for $|x|\lt\frac1{\sqrt3}$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Twice an inverse.

**When does it fail?** $2\tan^{-1}x\ne\tan^{-1}2x$.

**Do not mix it up with.** $\cos2\theta=1-2\sin^2\theta$.

**Small example.** $\cos(2\cos^{-1}0.6)$?

$-0.28$.

**30-second question.** $\sin^{-1}\dfrac{2x}{1+x^2}$ for $\lvert x\rvert\lt1$?

<details><summary>Answer</summary>

$2\tan^{-1}x$.

</details>

</details>

📖 [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#l8) · ✏️ [B10](./02-solved-numericals.md#b10) [M8](./02-solved-numericals.md#m8) [A3](./02-solved-numericals.md#a3) [A11](./02-solved-numericals.md#a11) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA3](./06-iit-jee.md#ja3) [JA5](./06-iit-jee.md#ja5)

---

<a id="10-simplify-by-substitution"></a>
## 10. Simplify by substitution

![10. Simplify by substitution](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Seen | Put |
|---|---|
| $1-x^2$, $\sqrt{a^2-x^2}$ | $x=\sin\theta$, $a\sin\theta$ |
| $1+x^2$, $\sqrt{a^2+x^2}$ | $x=\tan\theta$, $a\tan\theta$ |
| $\sqrt{x^2-1}$ | $x=\sec\theta$ |
| $\sqrt{\dfrac{1-x}{1+x}}$ | $x=\cos2\theta$ |

**Example:** $\tan^{-1}\dfrac{\cos x}{1-\sin x}=\dfrac\pi4+\dfrac x2$ for $-\frac{3\pi}2\lt x\lt\frac\pi2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- "Simplify".

**When does it fail?** At the end check that the angle lies in the range.

**Do not mix it up with.** $\sqrt{a^2}=\lvert a\rvert$.

**Small example.** $1-x^2$?

$x=\sin\theta$.

**30-second question.** $1-\cos x$?

<details><summary>Answer</summary>

$2\sin^2\dfrac x2$.

</details>

</details>

📖 [Lesson 9: Simplify with the right substitution](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) · 🎓 [JM9](./06-iit-jee.md#jm9)

---

<a id="11-zigzag-graphs"></a>
## 11. Zigzag graphs

![11. Zigzag graphs](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Reading a value:** in which piece lies $\theta$?

| $\theta$ in | $\sin^{-1}(\sin\theta)$ |
|---|---|
| $\left[-\frac\pi2,\frac\pi2\right]$ | $\theta$ |
| $\left[\frac\pi2,\frac{3\pi}2\right]$ | $\pi-\theta$ |
| $\left[\frac{3\pi}2,\frac{5\pi}2\right]$ | $\theta-2\pi$ |

- $\cos^{-1}(\cos\theta)$: $\theta$ on $[0,\pi]$, $2\pi-\theta$ on $[\pi,2\pi]$, period $2\pi$
- $\tan^{-1}(\tan\theta)=\theta-n\pi$: subtract the nearest whole multiple of $\pi$

> [!TIP]
> In numbers: $\frac\pi2=1.57$, $\pi=3.14$, $\frac{3\pi}2=4.71$, $2\pi=6.28$, $\frac{5\pi}2=7.85$, $3\pi=9.42$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Solutions are counted.

**When does it fail?** Do not miss the peaks.

**Do not mix it up with.** Height of the zigzag of sine: $\dfrac\pi2$.

**Small example.** $\cos^{-1}(\cos x)$: range?

$[0,\pi]$.

**30-second question.** Period?

<details><summary>Answer</summary>

$2\pi$.

</details>

</details>

📖 [Lesson 4: There and back: the zigzag](./00-learn.md#l4) · ✏️ [A1](./02-solved-numericals.md#a1) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6)

---

<a id="12-outside-the-usual-range"></a>
## 12. Outside the usual range

![12. Outside the usual range](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Expression | For $x\gt1$ | For $x\lt-1$ |
|---|---|---|
| $\tan^{-1}\frac{2x}{1-x^2}$ | $2\tan^{-1}x-\pi$ | $2\tan^{-1}x+\pi$ |
| $\sin^{-1}\frac{2x}{1+x^2}$ | $\pi-2\tan^{-1}x$ | $-\pi-2\tan^{-1}x$ |

$$\cos^{-1}\frac{1-x^2}{1+x^2}=2|\tan^{-1}x|$$

**Reason:** with $x=\tan\theta$ it is $\sin^{-1}(\sin2\theta)$: a zigzag. For $x\gt1$ lies $2\theta$ beyond $\frac\pi2$.

> [!NOTE]
> So $2\tan^{-1}x+\sin^{-1}\dfrac{2x}{1+x^2}=\pi$ is **constant** for all $x\ge1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- $\lvert x\rvert\gt1$ in the double formulas.

**When does it fail?** The sum can then be a constant.

**Do not mix it up with.** $x\gt1$: $\pi-2\tan^{-1}x$.

**Small example.** $2\tan^{-1}3+\sin^{-1}\dfrac6{10}$?

$\pi$.

**30-second question.** $x\lt-1$?

<details><summary>Answer</summary>

$-\pi-2\tan^{-1}x$.

</details>

</details>

📖 [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#l8) · ✏️ [A3](./02-solved-numericals.md#a3) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA3](./06-iit-jee.md#ja3) [JA5](./06-iit-jee.md#ja5)

---

<a id="13-adding-sines-and-cosines"></a>
## 13. Adding sines and cosines

![13. Adding sines and cosines](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\cos^{-1}x+\cos^{-1}y=\cos^{-1}\left(xy-\sqrt{1-x^2}\sqrt{1-y^2}\right)\qquad(x+y\ge0)$$

$$\sin^{-1}x+\sin^{-1}y=\sin^{-1}\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right)\qquad(x^2+y^2\le1\text{ or }xy\le0)$$

If $x,y\gt0$ and $x^2+y^2\gt1$: the sum is above $\frac\pi2$, and it is $\pi-\sin^{-1}(\ldots)$.

> [!TIP]
> Safer: change both to $\tan^{-1}$ with triangles, then add.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Two arcsines or arccosines.

**When does it fail?** Do not add the inputs.

**Do not mix it up with.** $x^2+y^2\gt1$ (both positive): the sum is above $\dfrac\pi2$.

**Small example.** $\sin^{-1}\dfrac35+\sin^{-1}\dfrac45$?

$\dfrac\pi2$.

**30-second question.** Difference of arccosines?

<details><summary>Answer</summary>

$\cos(A-B)$.

</details>

</details>

📖 [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#l11) · ✏️ [M5](./02-solved-numericals.md#m5) [M13](./02-solved-numericals.md#m13) [A8](./02-solved-numericals.md#a8) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8)

---

<a id="14-three-angles"></a>
## 14. Three angles

![14. Three angles](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\tan^{-1}x+\tan^{-1}y+\tan^{-1}z$:

| Sum | Condition |
|---|---|
| $\pi$ | $x+y+z=xyz$ (all positive) |
| $\frac\pi2$ | $xy+yz+zx=1$ (all positive) |

**Known:** $\tan^{-1}1+\tan^{-1}2+\tan^{-1}3=\pi$, $\ \tan^{-1}1+\tan^{-1}\frac12+\tan^{-1}\frac13=\frac\pi2$.

$\sin^{-1}x+\sin^{-1}y+\sin^{-1}z=\dfrac{3\pi}2$: each has its **maximum**, so $x=y=z=1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Three angles with a given sum.

**When does it fail?** Sum $\pi$ and sum $\dfrac\pi2$ have different rules.

**Do not mix it up with.** $\dfrac\pi2$: $xy+yz+zx=1$.

**Small example.** $1,2,3$?

$1+2+3=1\cdot2\cdot3$.

**30-second question.** How to get it?

<details><summary>Answer</summary>

Two on one side, one on the other, tangent.

</details>

</details>

📖 [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#l11) · ✏️ [M7](./02-solved-numericals.md#m7) [A7](./02-solved-numericals.md#a7) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8)

---

<a id="15-equations"></a>
## 15. Equations

![15. Equations](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Domain.
2. Bring it to one kind, take $\tan$, $\sin$ or $\cos$ of both sides.
3. Solve.
4. **Test every solution**: taking the sine can bring in false ones.

**Example:** $\tan^{-1}2x+\tan^{-1}3x=\dfrac\pi4$: $\dfrac{5x}{1-6x^2}=1$, $x=\dfrac16$ or $-1$. For $x=-1$ the left side is negative: false.

> [!WARNING]
> This last step is where most marks are lost.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- "Solve".

**When does it fail?** Taking tan or sin can bring false solutions.

**Do not mix it up with.** Test sign and range.

**Small example.** $\tan^{-1}x+\tan^{-1}2x=\dfrac{3\pi}4$, $x=-\dfrac12$?

No: both negative.

**30-second question.** First look at?

<details><summary>Answer</summary>

The domain.

</details>

</details>

📖 [Lesson 10: Equations: solve, then test](./00-learn.md#l10) · ✏️ [B15](./02-solved-numericals.md#b15) [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [A13](./02-solved-numericals.md#a13) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4) [JA2](./06-iit-jee.md#ja2)

---

<a id="16-telescoping-series"></a>
## 16. Telescoping series

![16. Telescoping series](./assets/cards/c16.webp)

🎬 **Moving picture.** Thin angles are put one on another. Together they fill exactly 45°.

![Moving picture: stairs](./assets/anim/stairs.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write each term as a difference:
$$\boxed{\tan^{-1}\frac{b-a}{1+ab}=\tan^{-1}b-\tan^{-1}a}$$

**Example:** $\tan^{-1}\dfrac1{1+n+n^2}=\tan^{-1}(n+1)-\tan^{-1}n$. Sum from $n=1$ to $\infty$: $\frac\pi2-\frac\pi4=\frac\pi4$.

> [!TIP]
> First make the denominator $1+\ldots$. Then split the rest into two factors whose difference is the numerator.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Infinite sums.

**When does it fail?** The first term stays.

**Do not mix it up with.** $\dfrac{a-b}{1+ab}$: difference of two arctangents.

**Small example.** $\dfrac1{1+2\cdot3}$?

$\tan^{-1}3-\tan^{-1}2$.

**30-second question.** Limit of $\tan^{-1}N$?

<details><summary>Answer</summary>

$\dfrac\pi2$.

</details>

</details>

📖 [Lesson 12: Long sums that collapse](./00-learn.md#l12) · ✏️ [M15](./02-solved-numericals.md#m15) [A14](./02-solved-numericals.md#a14) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10) [JA3](./06-iit-jee.md#ja3)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Principal values | [B1](./02-solved-numericals.md#b1--first-values), [B2](./02-solved-numericals.md#b2--negative-inputs), [B3](./02-solved-numericals.md#b3--less-common-ones), [P1](./03-practice.md#p1--arccosine), [P2](./03-practice.md#p2--three-at-once), [P3](./03-practice.md#p3--difference) | [P16](./03-practice.md#p16--inside-an-arcsine) | [P31](./03-practice.md#p31--two-roots) |
| Domain and range | [B4](./02-solved-numericals.md#b4--domain), [P4](./03-practice.md#p4--allowed-inputs) | [M1](./02-solved-numericals.md#m1--domain-of-a-quotient), [P17](./03-practice.md#p17--quadratic-inside), [P18](./03-practice.md#p18--range-of-a-multiple) | [A4](./02-solved-numericals.md#a4--squares-of-angles), [A9](./02-solved-numericals.md#a9--range-of-a-sum), [P32](./03-practice.md#p32--range-of-a-quadratic) |
| There and back, zigzag | [B5](./02-solved-numericals.md#b5--back-into-the-range), [B6](./02-solved-numericals.md#b6--three-times-outside), [P5](./03-practice.md#p5--back-to-the-range), [P6](./03-practice.md#p6--cosine-of-13π6) | [M2](./02-solved-numericals.md#m2--radians-without-pi), [M3](./02-solved-numericals.md#m3--mixed-inside), [P19](./03-practice.md#p19--radians), [P20](./03-practice.md#p20--tangent-of-4) | [A1](./02-solved-numericals.md#a1--a-zigzag-equation), [A6](./02-solved-numericals.md#a6--matching-values), [P33](./03-practice.md#p33--number-of-solutions) |
| Negative and partners | [B7](./02-solved-numericals.md#b7--partners), [P7](./03-practice.md#p7--the-other-partner), [P8](./03-practice.md#p8--opposite-numbers) | [M4](./02-solved-numericals.md#m4--ratio-of-sums), [P21](./03-practice.md#p21--mixed-sum) | [A4](./02-solved-numericals.md#a4--squares-of-angles), [A10](./02-solved-numericals.md#a10--discriminant), [P34](./03-practice.md#p34--inequality) |
| Triangle, conversions | [B8](./02-solved-numericals.md#b8--with-a-triangle), [B9](./02-solved-numericals.md#b9--sine-of-an-arctangent), [B10](./02-solved-numericals.md#b10--double-angle), [P9](./03-practice.md#p9--small-triangle), [P10](./03-practice.md#p10--cotangent), [P11](./03-practice.md#p11--without-trigonometry) | [M5](./02-solved-numericals.md#m5--two-triangles), [M6](./02-solved-numericals.md#m6--nested), [P22](./03-practice.md#p22--two-triangles), [P23](./03-practice.md#p23--half-of-an-angle) | [A12](./02-solved-numericals.md#a12--side-of-a-triangle), [P35](./03-practice.md#p35--chain) |
| Sum of arctangents | [B11](./02-solved-numericals.md#b11--two-arctangents), [B12](./02-solved-numericals.md#b12--with-correction), [P12](./03-practice.md#p12--sum), [P13](./03-practice.md#p13--reciprocal) | [M7](./02-solved-numericals.md#m7--three-angles-make-180), [M8](./02-solved-numericals.md#m8--fractions), [P24](./03-practice.md#p24--four-fractions) | [A2](./02-solved-numericals.md#a2--which-are-true), [A7](./02-solved-numericals.md#a7--sum-with-a-letter), [P36](./03-practice.md#p36--machin), [P37](./03-practice.md#p37--right-triangle) |
| Double angles, substitution | [B13](./02-solved-numericals.md#b13--simplify), [B14](./02-solved-numericals.md#b14--half-angle), [P14](./03-practice.md#p14--sine-and-cosine) | [M9](./02-solved-numericals.md#m9--square-roots), [M10](./02-solved-numericals.md#m10--roots-of-sine), [P25](./03-practice.md#p25--root-with-a), [P26](./03-practice.md#p26--triple-angle) | [A3](./02-solved-numericals.md#a3--the-same-angle), [A11](./02-solved-numericals.md#a11--half-and-half), [P38](./03-practice.md#p38--true-for-which-x), [P39](./03-practice.md#p39--with-a-minus) |
| Equations | [B15](./02-solved-numericals.md#b15--short-equation), [P15](./03-practice.md#p15--easy-equation) | [M11](./02-solved-numericals.md#m11--equation-with-a-false-solution), [M12](./02-solved-numericals.md#m12--neighbours), [P27](./03-practice.md#p27--sum-45), [P28](./03-practice.md#p28--tangent-and-cosine) | [A5](./02-solved-numericals.md#a5--squares-and-a-sum), [A13](./02-solved-numericals.md#a13--three-false-friends), [P40](./03-practice.md#p40--product-equation), [P41](./03-practice.md#p41--integers) |
| Sines and cosines, three angles |  | [M13](./02-solved-numericals.md#m13--two-arcsines), [M14](./02-solved-numericals.md#m14--everything-at-its-maximum), [P29](./03-practice.md#p29--above-90) | [A8](./02-solved-numericals.md#a8--difference-of-arccosines), [P42](./03-practice.md#p42--three-arccosines) |
| Series |  | [M15](./02-solved-numericals.md#m15--first-telescope), [P30](./03-practice.md#p30--finite-telescope) | [A14](./02-solved-numericals.md#a14--sum-with-squares), [A15](./02-solved-numericals.md#a15--how-large-is-the-moon), [P43](./03-practice.md#p43--powers-of-two), [P44](./03-practice.md#p44--cotangent-series), [P45](./03-practice.md#p45--half-as-wide) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $\sin^{-1}$ in $[-\frac\pi2,\frac\pi2]$, $\cos^{-1}$ in $[0,\pi]$, $\tan^{-1}$ in $(-\frac\pi2,\frac\pi2)$. $\sin^{-1}(-x)=-\sin^{-1}x$, $\cos^{-1}(-x)=\pi-\cos^{-1}x$. $\sin^{-1}x+\cos^{-1}x=\frac\pi2$. $\sin^{-1}(\sin\theta)=\theta$ only in the range. $\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}$, add $\pi$ if $x,y\gt0$ and $xy\gt1$. Equations: test the solutions. Series: $\tan^{-1}\frac{b-a}{1+ab}=\tan^{-1}b-\tan^{-1}a$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
