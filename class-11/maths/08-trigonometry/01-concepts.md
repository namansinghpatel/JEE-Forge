# Trigonometry — Concepts

> **Class 11 · Maths · Chapter 8** — angles, unit circle, identities, compound and multiple angles, equations, triangles, heights and distances
> **Prerequisites:** right triangles, Pythagoras, quadratic equations
> **JEE weightage:** High: two questions a year in JEE Main are common. Without these formulas neither calculus nor vectors nor waves work.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Angles: degrees and radians](#1-angles-degrees-and-radians)
2. [The unit circle](#2-the-unit-circle)
3. [Values and graphs](#3-values-and-graphs)
4. [Basic identities](#4-basic-identities)
5. [Allied angles](#5-allied-angles)
6. [Compound angles](#6-compound-angles)
7. [Double, triple and half angles](#7-double-triple-and-half-angle)
8. [Sums into products and back](#8-sums-into-products-and-back)
9. [Equations](#9-equations)
10. [The form a cos x + b sin x](#10-the-form-a-cos-x-b-sin-x)

**Advanced (JEE Main & Advanced depth):**

11. [Triangles without a right angle](#11-triangles-without-a-right-an)
12. [Heights and distances](#12-heights-and-distances)
13. [When the angles add up to 180°](#13-when-the-angles-add-up-to-18)
14. [Long products and sums](#14-long-products-and-sums)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Trigonometry concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| degrees and radians, arc, sector | $180^\circ=\pi$; $l=r\theta$, $A=\frac12r^2\theta$ | [1](#1-angles-degrees-and-radians) |
| one ratio and the quadrant are given | right triangle, then the signs | [2](#2-the-unit-circle) |
| period, graph, number of solutions | draw the wave | [3](#3-values-and-graphs) |
| squares of sine and cosine, $\sec\pm\tan$ | $\sin^2+\cos^2=1$ and its relatives | [4](#4-basic-identities) |
| $180^\circ-A$, $90^\circ+A$, large angles | take off full turns, quadrant gives the sign | [5](#5-allied-angles) |
| $\sin(A+B)$, $75^\circ$ | compound angle formula | [6](#6-compound-angles) |
| $2\theta$, $3\theta$, $\frac\theta2$ | double, triple, half angle | [7](#7-double-triple-and-half-angle) |
| $\sin5x+\sin3x$ | sum into product; pair the outer ones | [8](#8-sums-into-products-and-back) |
| "solve" | one side zero, factorise, read the unit circle | [9](#9-equations) |
| $a\cos x+b\sin x$, "greatest value" | one wave with height $\sqrt{a^2+b^2}$ | [10](#10-the-form-a-cos-x-b-sin-x) |
| sides and angles of a triangle | sine rule or cosine rule; Heron | [11](#11-triangles-without-a-right-an) |
| tower, hill, "seen under" | draw right triangles, $\tan$ and $\cot$ | [12](#12-heights-and-distances) |
| $A+B+C=180^\circ$ | $A+B=180^\circ-C$ | [13](#13-when-the-angles-add-up-to-18) |
| products like $\cos20^\circ\cos40^\circ\cos80^\circ$ | multiply by a sine, doubling collapses | [14](#14-long-products-and-sums) |

</details>

---

<a id="1-angles-degrees-and-radians"></a>
## 1. Angles: degrees and radians

![1. Angles: degrees and radians](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **radian** is the angle whose arc is as long as the radius.
$$\boxed{180^\circ=\pi\text{ rad}}$$

| Degrees | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
|---|---|---|---|---|---|---|---|---|
| Radians | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\frac{2\pi}3$ | $\pi$ | $\frac{3\pi}2$ | $2\pi$ |

**Arc** $l=r\theta$, **sector** $A=\dfrac12r^2\theta$: only with $\theta$ in radians.

Anticlockwise is positive, clockwise negative. Angles that differ by $360^\circ$ end on the same ray.

> [!WARNING]
> $\sin2$ is not $\sin2^\circ$. $1$ rad is about $57.3^\circ$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Angles in two units, arcs, sectors.

**When does it fail?** $l=r\theta$ only with $\theta$ in **radians**.

**Do not mix it up with.** Arc: a length. Sector: an area.

**Small example.** $r=4$ cm, $\theta=1.5$?

$l=6$ cm, $A=12\ \mathrm{cm^2}$.

**30-second question.** $1$ radian in degrees?

<details><summary>Answer</summary>

About $57.3°$.

</details>

</details>

📖 [Lesson 1: An angle is a walk](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2)

---

<a id="2-the-unit-circle"></a>
## 2. The unit circle

![2. The unit circle](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The point at the angle $\theta$ is $(\cos\theta,\sin\theta)$. So for **every** angle:

- $\cos\theta$ = $x$, $\sin\theta$ = $y$, $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ = slope
- $-1\le\sin\theta,\cos\theta\le1$; $\tan\theta$ takes all real values
- $|\sec\theta|\ge1$, $|\mathrm{cosec}\thinspace \theta|\ge1$

**Signs:** I all, II sine, III tangent, IV cosine are positive. ("**A**ll **S**chool **T**eachers **C**ome")

> [!TIP]
> Any angle: find the acute angle to the $x$-axis, take its value, add the sign of the quadrant.

> [!WARNING]
> $\tan90^\circ$ does not exist. It is not "infinity".

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- One ratio is known, the others are wanted.

**When does it fail?** The right triangle gives only the size, not the sign.

**Do not mix it up with.** I all, II sine, III tangent, IV cosine positive.

**Small example.** $\cos\theta=-\dfrac5{13}$, quadrant III: $\sin\theta$?

$-\dfrac{12}{13}$.

**30-second question.** $(\cos\theta,\sin\theta)$ is what?

<details><summary>Answer</summary>

The point on the unit circle.

</details>

</details>

📖 [Lesson 2: Sine and cosine are coordinates](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [M1](./02-solved-numericals.md#m1)

---

<a id="3-values-and-graphs"></a>
## 3. Values and graphs

![3. Values and graphs](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\frac12$ | $\frac1{\sqrt2}$ | $\frac{\sqrt3}2$ | $1$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt3}2$ | $\frac1{\sqrt2}$ | $\frac12$ | $0$ |
| $\tan\theta$ | $0$ | $\frac1{\sqrt3}$ | $1$ | $\sqrt3$ | – |

**Periods:** $\sin$ and $\cos$: $2\pi$. $\tan$: $\pi$. For $\sin(kx)$: $\dfrac{2\pi}{|k|}$.

**Also useful:** $\sin15^\circ=\dfrac{\sqrt6-\sqrt2}4$, $\tan15^\circ=2-\sqrt3$, $\tan22.5^\circ=\sqrt2-1$, $\sin18^\circ=\dfrac{\sqrt5-1}4$, $\cos36^\circ=\dfrac{\sqrt5+1}4$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- "Period", "how many solutions", graphs.

**When does it fail?** The period of the tangent is $\pi$, not $2\pi$.

**Do not mix it up with.** $\sin kx$: $\dfrac{2\pi}k$. $\tan kx$: $\dfrac\pi k$.

**Small example.** $\sin x=\dfrac12$ in $[0,4\pi)$: how many?

$4$.

**30-second question.** Range of $3\sin x$?

<details><summary>Answer</summary>

$[-3,3]$.

</details>

</details>

📖 [Lesson 3: Unroll the circle: waves](./00-learn.md#l3) · ✏️ [B14](./02-solved-numericals.md#b14) [A3](./02-solved-numericals.md#a3) · 🎓 [JM9](./06-iit-jee.md#jm9)

---

<a id="4-basic-identities"></a>
## 4. Basic identities

![4. Basic identities](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sin^2\theta+\cos^2\theta=1,\quad1+\tan^2\theta=\sec^2\theta,\quad1+\cot^2\theta=\mathrm{cosec}^2\theta}$$

- $(\sec\theta+\tan\theta)(\sec\theta-\tan\theta)=1$: if you know one bracket, the other is its reciprocal.
- $\sin^4\theta+\cos^4\theta=1-2\sin^2\theta\cos^2\theta$
- $\sin^6\theta+\cos^6\theta=1-3\sin^2\theta\cos^2\theta$

**Proving an identity:** start with the longer side, write everything with $\sin$ and $\cos$, take a common denominator, use $\sin^2+\cos^2=1$.

> [!WARNING]
> From $\sin\theta=\frac35$ follows $\cos\theta=\pm\frac45$. The quadrant decides.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Squares, $\sec$, $\tan$ in one expression.

**When does it fail?** $\sin^4+\cos^4$ is not $1$.

**Do not mix it up with.** $\sec^2-\tan^2=1$ is a product: $(\sec+\tan)(\sec-\tan)$.

**Small example.** $\sec\theta-\tan\theta=\dfrac12$: $\sec\theta+\tan\theta$?

$2$.

**30-second question.** $\sin\theta+\cos\theta$ is known. What do you do?

<details><summary>Answer</summary>

Square.

</details>

</details>

📖 [Lesson 4: Pythagoras in the circle](./00-learn.md#l4) · ✏️ [B7](./02-solved-numericals.md#b7) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M15](./02-solved-numericals.md#m15) [A14](./02-solved-numericals.md#a14) · 🎓 [JM5](./06-iit-jee.md#jm5)

---

<a id="5-allied-angles"></a>
## 5. Allied angles

![5. Allied angles](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Write the angle as $n\cdot90^\circ\pm\theta$.
2. $n$ **even**: the function stays. $n$ **odd**: $\sin\leftrightarrow\cos$, $\tan\leftrightarrow\cot$.
3. Sign: that of the **old** function in the quadrant of the angle (think of $\theta$ as acute).

| | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| $-\theta$ | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |
| $90^\circ-\theta$ | $\cos\theta$ | $\sin\theta$ | $\cot\theta$ |
| $90^\circ+\theta$ | $\cos\theta$ | $-\sin\theta$ | $-\cot\theta$ |
| $180^\circ-\theta$ | $\sin\theta$ | $-\cos\theta$ | $-\tan\theta$ |
| $180^\circ+\theta$ | $-\sin\theta$ | $-\cos\theta$ | $\tan\theta$ |

> [!TIP]
> First remove full turns: $\cos(-1710^\circ)=\cos1710^\circ=\cos270^\circ=0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Angles outside $0°$ to $90°$.

**When does it fail?** With $90°$ and $270°$ sine and cosine change places.

**Do not mix it up with.** First the quadrant (sign), then the angle to the $x$-axis (size).

**Small example.** $\cos120°$?

$-\cos60°=-\dfrac12$.

**30-second question.** $\sin(-x)$ and $\cos(-x)$?

<details><summary>Answer</summary>

$-\sin x$, $\cos x$.

</details>

</details>

📖 [Lesson 5: Mirrors and quarter turns](./00-learn.md#l5) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA2](./06-iit-jee.md#ja2) [JA9](./06-iit-jee.md#ja9)

---

<a id="6-compound-angles"></a>
## 6. Compound angles

![6. Compound angles](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B}$$
$$\boxed{\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B}$$
$$\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}$$

- $\sin(A+B)\sin(A-B)=\sin^2A-\sin^2B$
- $\cos(A+B)\cos(A-B)=\cos^2A-\sin^2B$
- $A+B=45^\circ$: $(1+\tan A)(1+\tan B)=2$

> [!WARNING]
> $\sin(A+B)$ is not $\sin A+\sin B$. In the cosine formula the sign turns round.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- The angle is a sum of two known angles.

**When does it fail?** $\sin(A+B)\ne\sin A+\sin B$.

**Do not mix it up with.** In the cosine the sign turns: $\cos(A+B)=\cos\cos-\sin\sin$.

**Small example.** $\cos15°$?

$\dfrac{\sqrt6+\sqrt2}4$.

**30-second question.** $\tan(A+B)$, denominator?

<details><summary>Answer</summary>

$1-\tan A\tan B$.

</details>

</details>

📖 [Lesson 6: Adding angles](./00-learn.md#l6) · ✏️ [B8](./02-solved-numericals.md#b8) [B10](./02-solved-numericals.md#b10) [M1](./02-solved-numericals.md#m1) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM3](./06-iit-jee.md#jm3) [JM6](./06-iit-jee.md#jm6)

---

<a id="7-double-triple-and-half-angle"></a>
## 7. Double, triple and half angles

![7. Double, triple and half angles](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sin2\theta=2\sin\theta\cos\theta,\qquad\cos2\theta=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1=1-2\sin^2\theta}$$

| | With $t=\tan\theta$ |
|---|---|
| $\sin2\theta$ | $\dfrac{2t}{1+t^2}$ |
| $\cos2\theta$ | $\dfrac{1-t^2}{1+t^2}$ |
| $\tan2\theta$ | $\dfrac{2t}{1-t^2}$ |

- $\sin3\theta=3\sin\theta-4\sin^3\theta$, $\cos3\theta=4\cos^3\theta-3\cos\theta$
- $\sin^2\theta=\dfrac{1-\cos2\theta}2$, $\cos^2\theta=\dfrac{1+\cos2\theta}2$
- $\tan\dfrac\theta2=\dfrac{1-\cos\theta}{\sin\theta}=\dfrac{\sin\theta}{1+\cos\theta}$

> [!TIP]
> $1+\cos\theta=2\cos^2\dfrac\theta2$ and $1-\cos\theta=2\sin^2\dfrac\theta2$ remove the $1$ in many questions.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Twice, three times or half the angle.

**When does it fail?** $\cos2\theta\ne2\cos\theta$.

**Do not mix it up with.** Three forms: $\cos^2-\sin^2=2\cos^2-1=1-2\sin^2$.

**Small example.** $\sin\theta=\dfrac14$: $\cos2\theta$?

$1-\dfrac18=\dfrac78$.

**30-second question.** $\sin^2x$ with $2x$?

<details><summary>Answer</summary>

$\dfrac{1-\cos2x}2$.

</details>

</details>

📖 [Lesson 7: Twice the angle, half the angle](./00-learn.md#l7) · ✏️ [B9](./02-solved-numericals.md#b9) [M6](./02-solved-numericals.md#m6) [A2](./02-solved-numericals.md#a2) [A5](./02-solved-numericals.md#a5) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4)

---

<a id="8-sums-into-products-and-back"></a>
## 8. Sums into products and back

![8. Sums into products and back](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\sin C+\sin D=2\sin\frac{C+D}2\cos\frac{C-D}2,\qquad\sin C-\sin D=2\cos\frac{C+D}2\sin\frac{C-D}2$$
$$\cos C+\cos D=2\cos\frac{C+D}2\cos\frac{C-D}2,\qquad\cos C-\cos D=-2\sin\frac{C+D}2\sin\frac{C-D}2$$

Back again:
$$2\sin A\cos B=\sin(A+B)+\sin(A-B)$$
$$2\cos A\cos B=\cos(A+B)+\cos(A-B),\qquad2\sin A\sin B=\cos(A-B)-\cos(A+B)$$

> [!TIP]
> Three terms with equal steps ($x,3x,5x$): pair the **outer** ones.

> [!WARNING]
> $\cos C-\cos D$ has a minus sign.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Sums of sines or cosines with different angles.

**When does it fail?** $\cos C-\cos D$ has a **minus**: $-2\sin\dfrac{C+D}2\sin\dfrac{C-D}2$.

**Do not mix it up with.** Sum → product for zeros. Product → sum for adding.

**Small example.** $\cos70°+\cos50°$?

$2\cos60°\cos10°=\cos10°$.

**30-second question.** Three terms: which do you pair?

<details><summary>Answer</summary>

The first and the last.

</details>

</details>

📖 [Lesson 8: Sum into product, product into sum](./00-learn.md#l8) · ✏️ [B11](./02-solved-numericals.md#b11) [M5](./02-solved-numericals.md#m5) [A8](./02-solved-numericals.md#a8) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA6](./06-iit-jee.md#ja6)

---

<a id="9-equations"></a>
## 9. Equations

![9. Equations](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Equation | General solution |
|---|---|
| $\sin x=\sin\alpha$ | $x=n\pi+(-1)^n\alpha$ |
| $\cos x=\cos\alpha$ | $x=2n\pi\pm\alpha$ |
| $\tan x=\tan\alpha$ | $x=n\pi+\alpha$ |
| $\sin^2x=\sin^2\alpha$ (same for $\cos^2$, $\tan^2$) | $x=n\pi\pm\alpha$ |
| $\sin x=0$ | $x=n\pi$ |
| $\cos x=0$ | $x=(2n+1)\frac\pi2$ |

**Way:** one function, one angle → factorise → solve each factor → check forbidden values.

> [!WARNING]
> Do not divide by $\sin x$ or $\cos x$: solutions with value $0$ get lost. After squaring, check.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "Solve", "general solution".

**When does it fail?** Never divide by $\cos x$ or $\sin x$ if it may be $0$.

**Do not mix it up with.** $\sin$: $n\pi+(-1)^n\alpha$. $\cos$: $2n\pi\pm\alpha$. $\tan$: $n\pi+\alpha$.

**Small example.** $\cos x=\dfrac12$?

$2n\pi\pm\dfrac\pi3$.

**30-second question.** $\sin x=1.2$?

<details><summary>Answer</summary>

No solution.

</details>

</details>

📖 [Lesson 9: Equations: at which moments?](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [A7](./02-solved-numericals.md#a7) [A9](./02-solved-numericals.md#a9) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9)

---

<a id="10-the-form-a-cos-x-b-sin-x"></a>
## 10. The form a cos x + b sin x

![10. The form a cos x + b sin x](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{-\sqrt{a^2+b^2}\le a\cos x+b\sin x\le\sqrt{a^2+b^2}}$$

**Why?** Divide by $R=\sqrt{a^2+b^2}$: $a\cos x+b\sin x=R\cos(x-\phi)$ with $\cos\phi=\dfrac aR$, $\sin\phi=\dfrac bR$.

- Equation $a\cos x+b\sin x=c$: solutions only for $|c|\le R$.
- Products like $\sin x\cos x$ and squares: first go to $2x$.

**Example:** $\sin^2x+3\sin x\cos x+5\cos^2x=3+2\cos2x+\dfrac32\sin2x$, so between $\dfrac12$ and $\dfrac{11}2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Sine and cosine of the **same** angle are added.

**When does it fail?** For $3\cos x+4\sin2x$ it does not work.

**Do not mix it up with.** Greatest $\sqrt{a^2+b^2}$, least the opposite.

**Small example.** $5\sin x-12\cos x$: range?

$[-13,13]$.

**30-second question.** $a\cos x+b\sin x=c$ has solutions if?

<details><summary>Answer</summary>

$|c|\le\sqrt{a^2+b^2}$.

</details>

</details>

📖 [Lesson 10: Two waves make one](./00-learn.md#l10) · ✏️ [B12](./02-solved-numericals.md#b12) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A5](./02-solved-numericals.md#a5) [A9](./02-solved-numericals.md#a9) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4) [JM10](./06-iit-jee.md#jm10)

---

<a id="11-triangles-without-a-right-an"></a>
## 11. Triangles without a right angle

![11. Triangles without a right angle](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R}$$
$$\boxed{a^2=b^2+c^2-2bc\cos A}$$

| Given | Use |
|---|---|
| three sides, or two sides and the angle between | cosine rule |
| two angles and a side | sine rule |
| two sides and an angle opposite to one | sine rule, **$0$, $1$ or $2$** triangles |

- Area $\Delta=\dfrac12bc\sin A=\sqrt{s(s-a)(s-b)(s-c)}=\dfrac{abc}{4R}=rs$
- $a=b\cos C+c\cos B$
- $\tan\dfrac A2=\sqrt{\dfrac{(s-b)(s-c)}{s(s-a)}}=\dfrac r{s-a}$

> [!TIP]
> To change between sides and angles: $a=2R\sin A$, and so on.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A triangle without a right angle.

**When does it fail?** Two sides and an angle **not** between them: maybe two triangles.

**Do not mix it up with.** Side and opposite angle known: sine rule. Three sides, or two with the angle between: cosine rule.

**Small example.** $b=3$, $c=4$, $A=60°$: $a$?

$a^2=9+16-12=13$.

**30-second question.** $\dfrac a{\sin A}$ equals?

<details><summary>Answer</summary>

$2R$.

</details>

</details>

📖 [Lesson 11: Triangles without a right angle](./00-learn.md#l11) · ✏️ [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [A10](./02-solved-numericals.md#a10) [A11](./02-solved-numericals.md#a11) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA3](./06-iit-jee.md#ja3) [JA4](./06-iit-jee.md#ja4)

---

<a id="12-heights-and-distances"></a>
## 12. Heights and distances

![12. Heights and distances](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Elevation:** up from the horizontal. **Depression:** down from the horizontal. Both are equal for two points looking at each other.

1. Draw. Mark right angles and all angles from the **horizontal**.
2. Write each horizontal distance as $h\cot\theta$.
3. Add or subtract.

Two points in line with the foot, distance $d$, angles $\alpha>\beta$:
$$h=\frac d{\cot\beta-\cot\alpha}$$

**Bearing:** clockwise from north, three digits: east $=090^\circ$. East part $d\sin\theta$, north part $d\cos\theta$.

> [!WARNING]
> Eye height: add it at the end. Points on **opposite** sides of the tower: add the distances.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Heights, distances, "angle of elevation".

**When does it fail?** Draw first. Do not subtract angles without a picture.

**Do not mix it up with.** Height known: $\cot$ gives the distance.

**Small example.** Shadow $10$ m, sun at $45°$: height?

$10$ m.

**30-second question.** Angle of depression: where?

<details><summary>Answer</summary>

Below the horizontal at the eye.

</details>

</details>

📖 [Lesson 12: Towers, rivers, ships](./00-learn.md#l12) · ✏️ [B15](./02-solved-numericals.md#b15) [M13](./02-solved-numericals.md#m13) [A12](./02-solved-numericals.md#a12) · 🎓 [JA4](./06-iit-jee.md#ja4)

---

<a id="13-when-the-angles-add-up-to-18"></a>
## 13. When the angles add up to 180°

![13. When the angles add up to 180°](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $A+B+C=\pi$:

- $\sin(A+B)=\sin C$, $\cos(A+B)=-\cos C$, $\tan\dfrac{A+B}2=\cot\dfrac C2$

$$\boxed{\tan A+\tan B+\tan C=\tan A\tan B\tan C}$$

(no right angle)

| Sum | Product |
|---|---|
| $\sin2A+\sin2B+\sin2C$ | $4\sin A\sin B\sin C$ |
| $\sin A+\sin B+\sin C$ | $4\cos\frac A2\cos\frac B2\cos\frac C2$ |
| $\cos A+\cos B+\cos C$ | $1+4\sin\frac A2\sin\frac B2\sin\frac C2$ |
| $\cos2A+\cos2B+\cos2C$ | $-1-4\cos A\cos B\cos C$ |
| $\cot A\cot B+\cot B\cot C+\cot C\cot A$ | $1$ |

> [!TIP]
> Test a formula with the equilateral triangle $A=B=C=60^\circ$. This finds wrong signs in ten seconds.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Angles of a triangle in one identity.

**When does it fail?** $\cos(A+B)=-\cos C$: minus!

**Do not mix it up with.** Half: $\dfrac{A+B}2=90°-\dfrac C2$.

**Small example.** $\tan A=\tan B=\sqrt3$: $\tan C$?

$\sqrt3$.

**30-second question.** $\sin(A+B)$?

<details><summary>Answer</summary>

$\sin C$.

</details>

</details>

📖 [Lesson 13: When three angles make 180°](./00-learn.md#l13) · ✏️ [M14](./02-solved-numericals.md#m14) [A4](./02-solved-numericals.md#a4) [A15](./02-solved-numericals.md#a15) · 🎓 [JA1](./06-iit-jee.md#ja1)

---

<a id="14-long-products-and-sums"></a>
## 14. Long products and sums

![14. Long products and sums](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Doubling angles:**
$$\cos\theta\cos2\theta\cos4\theta\cdots\cos2^{n-1}\theta=\frac{\sin2^n\theta}{2^n\sin\theta}$$

**Sixty-degree family:**

- $\sin\theta\sin(60^\circ-\theta)\sin(60^\circ+\theta)=\dfrac14\sin3\theta$
- $\cos\theta\cos(60^\circ-\theta)\cos(60^\circ+\theta)=\dfrac14\cos3\theta$
- $\tan\theta\tan(60^\circ-\theta)\tan(60^\circ+\theta)=\tan3\theta$

**Angles in AP** ($n$ terms, step $\beta$):
$$\sin\alpha+\sin(\alpha+\beta)+\dots=\frac{\sin\frac{n\beta}2}{\sin\frac\beta2}\thinspace \sin\left(\alpha+\frac{(n-1)\beta}2\right)$$

(for cosine put $\cos$ in the last factor)

> [!TIP]
> $\cot\theta-\tan\theta=2\cot2\theta$ makes chains of tangents collapse.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Long products or sums with a pattern in the angles.

**When does it fail?** Values from the calculator are no answer.

**Do not mix it up with.** Doubling angles: times $\sin$. Equal steps: times $2\sin$ of half the step.

**Small example.** $\cos36°\cos72°$?

$\dfrac{\sin144°}{4\sin36°}=\dfrac14$.

**30-second question.** $\sin\theta\sin(60°-\theta)\sin(60°+\theta)$?

<details><summary>Answer</summary>

$\dfrac14\sin3\theta$.

</details>

</details>

📖 [Lesson 14: Long rows that collapse](./00-learn.md#l14) · ✏️ [M4](./02-solved-numericals.md#m4) [A1](./02-solved-numericals.md#a1) [A6](./02-solved-numericals.md#a6) [A13](./02-solved-numericals.md#a13) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA9](./06-iit-jee.md#ja9) [JA10](./06-iit-jee.md#ja10)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Angles, unit circle | [B1](./02-solved-numericals.md#b1--degrees-and-radians), [B3](./02-solved-numericals.md#b3--other-ratios), [B4](./02-solved-numericals.md#b4--large-angles) | [M3](./02-solved-numericals.md#m3--secant-and-tangent), [P34](./03-practice.md#p34--which-are-true) | [P45](./03-practice.md#p45--distance-to-a-star) |
| Identities | [B7](./02-solved-numericals.md#b7--an-identity) | [M2](./02-solved-numericals.md#m2--known-sum), [P20](./03-practice.md#p20--sixth-powers) | [A14](./02-solved-numericals.md#a14--power-sum) |
| Allied angles | [B5](./02-solved-numericals.md#b5--allied-angles), [B6](./02-solved-numericals.md#b6--simplify) | [P4](./03-practice.md#p4--exact-value) | [P31](./03-practice.md#p31--four-cosines) |
| Compound angles | [B8](./02-solved-numericals.md#b8--fifteen-degrees), [B10](./02-solved-numericals.md#b10--tangent-of-a-sum) | [M1](./02-solved-numericals.md#m1--compound-angle), [P17](./03-practice.md#p17--product-with-one) | [A15](./02-solved-numericals.md#a15--least-value-with-tangents) |
| Double and half | [B9](./02-solved-numericals.md#b9--double-angle) | [M6](./02-solved-numericals.md#m6--half-angle), [P18](./03-practice.md#p18--triple-angle) | [A2](./02-solved-numericals.md#a2--eighteen-degrees), [A13](./02-solved-numericals.md#a13--cosines-in-a-row) |
| Sum and product | [B11](./02-solved-numericals.md#b11--sum-into-product) | [M5](./02-solved-numericals.md#m5--sum-of-three), [P19](./03-practice.md#p19--difference-of-cosines) | [A8](./02-solved-numericals.md#a8--system-on-a-circle), [P33](./03-practice.md#p33--cosec-and-sec) |
| Equations | [B13](./02-solved-numericals.md#b13--simple-equation), [P13](./03-practice.md#p13--all-solutions) | [M7](./02-solved-numericals.md#m7--quadratic-equation), [M8](./02-solved-numericals.md#m8--do-not-divide), [M9](./02-solved-numericals.md#m9--linear-equation) | [A3](./02-solved-numericals.md#a3--number-of-solutions), [A9](./02-solved-numericals.md#a9--when-has-it-a-solution), [P36](./03-practice.md#p36--number-of-solutions) |
| Range | [B12](./02-solved-numericals.md#b12--greatest-value) | [M10](./02-solved-numericals.md#m10--range), [M15](./02-solved-numericals.md#m15--fourth-powers) | [A5](./02-solved-numericals.md#a5--extreme-of-a-fraction), [P41](./03-practice.md#p41--least-of-a-sum) |
| Triangles | [P25](./03-practice.md#p25--cosine-rule), [P26](./03-practice.md#p26--sine-rule) | [M11](./02-solved-numericals.md#m11--sides-and-angles), [M12](./02-solved-numericals.md#m12--two-triangles) | [A10](./02-solved-numericals.md#a10--area-and-circumradius), [A11](./02-solved-numericals.md#a11--which-triangle) |
| Heights | [B15](./02-solved-numericals.md#b15--height-of-a-tower), [P28](./03-practice.md#p28--river) | [M13](./02-solved-numericals.md#m13--two-angles-of-elevation) | [A12](./02-solved-numericals.md#a12--tower-on-a-hill), [P42](./03-practice.md#p42--two-buildings) |
| Angle sum 180° | [P37](./03-practice.md#p37--three-angles) | [M14](./02-solved-numericals.md#m14--tangent-sum-in-a-triangle) | [A4](./02-solved-numericals.md#a4--statements-about-a-triangle) |
| Long products | [M4](./02-solved-numericals.md#m4--product-of-cosines) | [P32](./03-practice.md#p32--product-of-sines) | [A1](./02-solved-numericals.md#a1--sine-product), [A6](./02-solved-numericals.md#a6--telescoping-tangent), [A13](./02-solved-numericals.md#a13--cosines-in-a-row) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> The point at angle $\theta$ on the unit circle is $(\cos\theta,\sin\theta)$: this gives signs, periods and allied angles. The formulas for $A\pm B$ contain all others. An equation: one function, one angle, factorise. $a\cos x+b\sin x$ lies between $\pm\sqrt{a^2+b^2}$. In a triangle use the cosine rule or the sine rule.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
