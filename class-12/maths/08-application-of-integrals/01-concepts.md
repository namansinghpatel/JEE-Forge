# Application of Integrals — Concepts

> **Class 12 · Maths · Chapter 8** — areas under curves, between curves, of circles, ellipses and parabolas, and of regions given by inequalities
> **Prerequisites:** definite integrals (Class 12, Ch 7), sketches of lines, parabola, circle, ellipse (Class 11), $|x|$ and $[x]$
> **JEE weightage:** High: one question in nearly every JEE Main paper (area between two curves, region with inequalities). In Advanced: a parameter, tangents, inverse functions, functions found from an area.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Area under a curve](#1-area-under-a-curve)
2. [Below the axis](#2-below-the-axis)
3. [Between two curves](#3-between-two-curves)
4. [Horizontal strips](#4-horizontal-strips)
5. [Corners and sketch](#5-corners-and-sketch)
6. [Symmetry](#6-symmetry)
7. [Circle and ellipse](#7-circle-and-ellipse)
8. [Parabola results](#8-parabola-results)
9. [Lines and bars](#9-lines-and-bars)

**Advanced (JEE Main & Advanced depth):**

10. [Regions given by inequalities](#10-regions-given-by-inequalitie)
11. [Curves that cross](#11-curves-that-cross)
12. [Pieces](#12-pieces)
13. [Area with a parameter](#13-area-with-a-parameter)
14. [Tangent, normal, inverse](#14-tangent-normal-inverse)
15. [Curves with a parameter t](#15-curves-with-a-parameter-t)
16. [🔭 Go deeper: which problem trains which idea](#16-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Application of Integrals concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| curve, axis, two $x$ values | $\int y\thinspace dx$ | [1](#1-area-under-a-curve) |
| the curve goes under the axis | cut at the zeros, take each part positive | [2](#2-below-the-axis) |
| "between two curves" | upper minus lower | [3](#3-between-two-curves) |
| $x$ given by $y$, one left and one right curve | flat strips, right minus left | [4](#4-horizontal-strips) |
| limits are not given | common points: set equal | [5](#5-corners-and-sketch) |
| bars, squares of $x$ or $y$ | mirror: half × $2$, quarter × $4$ | [6](#6-symmetry) |
| circle, ellipse | $\pi r^2$, $\pi ab$; part minus triangle | [7](#7-circle-and-ellipse) |
| parabola and chord | $\frac{\lvert a\rvert}6(x_2-x_1)^3$ | [8](#8-parabola-results) |
| triangle, $\lvert x\rvert$ | geometry first | [9](#9-lines-and-bars) |
| set with $\le$ | sketch, which side? | [10](#10-regions-given-by-inequalitie) |
| upper and lower change places | cut at the crossing | [11](#11-curves-that-cross) |
| "below both", several pieces | the lower one counts; cut | [12](#12-pieces) |
| find $m$, $a$, $b$ for an area | area as a formula, then solve | [13](#13-area-with-a-parameter) |
| tangent, normal, inverse function | point and line first; mirror at $y=x$ | [14](#14-tangent-normal-inverse) |
| $x(t)$, $y(t)$ | $\int y\thinspace \dot x\thinspace dt$ | [15](#15-curves-with-a-parameter-t) |

</details>

---

<a id="1-area-under-a-curve"></a>
## 1. Area under a curve

![1. Area under a curve](./assets/cards/c1.webp)

🎬 **Moving picture.** A thin strip runs over the region. Its height is the curve. All strips together are the area.

![Moving picture: scan](./assets/anim/scan.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Cut the region into thin **vertical strips**: height $f(x)$, width $dx$.
$$\boxed{A=\int_a^bf(x)\thinspace dx\qquad(f\ge0)}$$

> [!TIP]
> Always sketch first. One minute for the picture saves the sign.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- One curve over the axis.

**When does it fail?** The limits are $x$ values.

**Do not mix it up with.** Area: always positive. Integral: with sign.

**Small example.** $y=2x$ from $0$ to $3$?

$9$.

**30-second question.** $y$ and $dy$?

<details><summary>Answer</summary>

Area to the $y$-axis.

</details>

</details>

📖 [Lesson 1: A region of thin strips](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B3](./02-solved-numericals.md#b3) [B9](./02-solved-numericals.md#b9)

---

<a id="2-below-the-axis"></a>
## 2. Below the axis

![2. Below the axis](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Under the axis the integral is negative. The area is not:
$$\boxed{A=\int_a^b|f(x)|\thinspace dx}$$

1. Find the zeros of $f$ between $a$ and $b$.
2. Integrate each piece alone.
3. Add the **absolute values**.

$y=\cos x$ from $0$ to $2\pi$: integral $0$, area $4$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Zeros lie between the limits.

**When does it fail?** Do not integrate over a zero without cutting.

**Do not mix it up with.** $\int_0^{2\pi}\cos x=0$, but the area is $4$.

**Small example.** $y=x$ from $-1$ to $1$?

$1$.

**30-second question.** First step?

<details><summary>Answer</summary>

Find the zeros.

</details>

</details>

📖 [Lesson 2: Below the axis](./00-learn.md#l2) · ✏️ [B5](./02-solved-numericals.md#b5) [B11](./02-solved-numericals.md#b11) [M13](./02-solved-numericals.md#m13) · 🎓 [JM4](./06-iit-jee.md#jm4)

---

<a id="3-between-two-curves"></a>
## 3. Between two curves

![3. Between two curves](./assets/cards/c3.webp)

🎬 **Moving picture.** The strip hangs between two curves. Its length is upper minus lower.

![Moving picture: between](./assets/anim/between.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{A=\int_a^b\left(\text{upper}-\text{lower}\right)dx}$$

- $a,b$: from $f(x)=g(x)$
- which one is above? Test one number between $a$ and $b$
- it does not matter whether the region lies above or below the axis

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Two curves, one over the other.

**When does it fail?** The axis does not matter here.

**Do not mix it up with.** $\int(\text{upper}-\text{lower})\thinspace dx$.

**Small example.** $y=x+1$, $y=x$, from $0$ to $2$?

$2$.

**30-second question.** Who is upper?

<details><summary>Answer</summary>

Test one $x$.

</details>

</details>

📖 [Lesson 3: Between two curves](./00-learn.md#l3) · ✏️ [B6](./02-solved-numericals.md#b6) [B14](./02-solved-numericals.md#b14) [M1](./02-solved-numericals.md#m1) [M8](./02-solved-numericals.md#m8) [M10](./02-solved-numericals.md#m10) [A3](./02-solved-numericals.md#a3) [A11](./02-solved-numericals.md#a11) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JA1](./06-iit-jee.md#ja1)

---

<a id="4-horizontal-strips"></a>
## 4. Horizontal strips

![4. Horizontal strips](./assets/cards/c4.webp)

🎬 **Moving picture.** The strip lies flat. Its length is right minus left.

![Moving picture: sideways](./assets/anim/sideways.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{A=\int_c^d\left(\text{right}-\text{left}\right)dy}$$

Write the curves as $x=\ldots$. Better than $dx$ when

- the curve is $y^2=\ldots$
- with $dx$ the upper or lower curve would change in between

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Parabola lies on its side.

**When does it fail?** Limits are now $y$ values.

**Do not mix it up with.** Right minus left.

**Small example.** $x=y^2$ and $x=1$?

$\dfrac43$.

**30-second question.** Why flat?

<details><summary>Answer</summary>

One integral, not two.

</details>

</details>

📖 [Lesson 4: Lay the strips flat](./00-learn.md#l4) · ✏️ [B7](./02-solved-numericals.md#b7) [B9](./02-solved-numericals.md#b9) [M11](./02-solved-numericals.md#m11) [M14](./02-solved-numericals.md#m14) [A1](./02-solved-numericals.md#a1) · 🎓 [JM2](./06-iit-jee.md#jm2)

---

<a id="5-corners-and-sketch"></a>
## 5. Corners and sketch

![5. Corners and sketch](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Draw each curve: zeros, vertex, symmetry.
2. Find **all** common points.
3. Shade the region. Which curves bound it?
4. Strip vertical or horizontal? Take the way with fewer pieces.
5. Set up, integrate, and ask: is the size possible?

> [!TIP]
> Quick test of size: compare with the rectangle or triangle around the region.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- No limits are given.

**When does it fail?** Draw first, calculate then.

**Do not mix it up with.** Corners of the region = common points.

**Small example.** $y=x^2$, $y=4$?

$x=\pm2$.

**30-second question.** Only one common point?

<details><summary>Answer</summary>

Look for another border (axis, line).

</details>

</details>

📖 [Lesson 5: Sketch, corners, symmetry](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [B8](./02-solved-numericals.md#b8) [B12](./02-solved-numericals.md#b12) [M1](./02-solved-numericals.md#m1) [M5](./02-solved-numericals.md#m5) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM8](./06-iit-jee.md#jm8) [JA10](./06-iit-jee.md#ja10)

---

<a id="6-symmetry"></a>
## 6. Symmetry

![6. Symmetry](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- only even powers of $y$: mirror at the $x$-axis → $2\times$ the upper half
- only even powers of $x$: mirror at the $y$-axis → $2\times$ the right half
- both: $4\times$ the first quadrant
- $x$ and $y$ may be exchanged: mirror at $y=x$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- The picture is its own mirror.

**When does it fail?** First check that it is symmetric.

**Do not mix it up with.** Only $x^2$: left–right. Only $y^2$: up–down.

**Small example.** $x^2+y^2=9$: parts?

$4$ equal ones.

**30-second question.** Odd function, area?

<details><summary>Answer</summary>

Twice one half.

</details>

</details>

📖 [Lesson 5: Sketch, corners, symmetry](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [M5](./02-solved-numericals.md#m5) [M9](./02-solved-numericals.md#m9) [M13](./02-solved-numericals.md#m13) [A15](./02-solved-numericals.md#a15) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM8](./06-iit-jee.md#jm8) [JA10](./06-iit-jee.md#ja10)

---

<a id="7-circle-and-ellipse"></a>
## 7. Circle and ellipse

![7. Circle and ellipse](./assets/cards/c7.webp)

🎬 **Moving picture.** A circle is stretched to an ellipse. Each strip grows by the same factor, so the area does, too.

![Moving picture: stretch](./assets/anim/stretch.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\int\sqrt{a^2-x^2}\thinspace dx=\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\sin^{-1}\frac xa}$$

| Region | Area |
|---|---|
| circle | $\pi r^2$ |
| ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ | $\pi ab$ |
| sector, angle $\theta$ | $\frac12r^2\theta$ |
| segment | $\frac12r^2(\theta-\sin\theta)$ |

> [!TIP]
> Sector minus triangle is often faster than the integral.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Round borders.

**When does it fail?** A sector is not a segment: the triangle is the difference.

**Do not mix it up with.** Sector: $\dfrac12r^2\theta$.

**Small example.** Half ellipse $a=3$, $b=2$?

$3\pi$.

**30-second question.** $\int\sqrt{r^2-x^2}$?

<details><summary>Answer</summary>

$\dfrac x2\sqrt{r^2-x^2}+\dfrac{r^2}2\sin^{-1}\dfrac xr$.

</details>

</details>

📖 [Lesson 6: Circle and ellipse](./00-learn.md#l6) · ✏️ [B2](./02-solved-numericals.md#b2) [B4](./02-solved-numericals.md#b4) [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [M12](./02-solved-numericals.md#m12) · 🎓 [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10) [JA10](./06-iit-jee.md#ja10)

---

<a id="8-parabola-results"></a>
## 8. Parabola results

![8. Parabola results](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Region | Area |
|---|---|
| $y^2=4ax$ and $x=a$ | $\frac{8a^2}3$ |
| $y^2=4ax$ and $y=mx$ | $\frac{8a^2}{3m^3}$ |
| $y^2=4ax$ and $x^2=4by$ | $\frac{16ab}3$ |
| $y=ax^2+bx+c$ and a line, meeting at $x_1,x_2$ | $\frac{\lvert a\rvert}6\lvert x_2-x_1\rvert^3$ |

**Archimedes:** the arch of a parabola fills $\frac23$ of the rectangle around it.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Parabola against a line or parabola.

**When does it fail?** Do not forget the number $a$ in front of $x^2$.

**Do not mix it up with.** With the latus rectum: $\dfrac83a^2$.

**Small example.** $y=x^2$, chord from $0$ to $3$?

$\dfrac{27}6$.

**30-second question.** $y^2=4ax$ and $x^2=4by$?

<details><summary>Answer</summary>

$\dfrac{16ab}3$.

</details>

</details>

📖 [Lesson 7: Parabolas: learn three results](./00-learn.md#l7) · ✏️ [B12](./02-solved-numericals.md#b12) [B15](./02-solved-numericals.md#b15) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M10](./02-solved-numericals.md#m10) [A14](./02-solved-numericals.md#a14) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10)

---

<a id="9-lines-and-bars"></a>
## 9. Lines and bars

![9. Lines and bars](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $|x|+|y|=a$: a square standing on its corner, area $2a^2$
- $y=|x-a|$: a V with corner at $a$; often triangles are enough
- $y=|f(x)|$: fold the lower part up

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Only straight lines.

**When does it fail?** Often no integral is needed.

**Do not mix it up with.** $\lvert x\rvert+\lvert y\rvert=a$: square with area $2a^2$.

**Small example.** $\lvert x\rvert\le1$, $\lvert y\rvert\le2$?

$8$.

**30-second question.** Triangle from corners?

<details><summary>Answer</summary>

Determinant as a check.

</details>

</details>

📖 [Lesson 8: Bars: triangles and squares](./00-learn.md#l8) · ✏️ [B10](./02-solved-numericals.md#b10) [B13](./02-solved-numericals.md#b13) [M7](./02-solved-numericals.md#m7) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM7](./06-iit-jee.md#jm7) [JM9](./06-iit-jee.md#jm9)

---

<a id="10-regions-given-by-inequalitie"></a>
## 10. Regions given by inequalities

![10. Regions given by inequalities](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Draw each border as an equation.
2. Which side? Test one point, for example $(0,0)$ or $(1,0)$.
3. Shade what **all** conditions allow.
4. Where the border changes, cut the integral.

$y\le f$ **and** $y\le g$: below the **lower** one of both.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- $\lbrace(x,y):\ldots\rbrace$.

**When does it fail?** $y\ge x^2$ means **inside** the parabola.

**Do not mix it up with.** All conditions at the same time.

**Small example.** $x^2\le y\le1$?

$\dfrac43$.

**30-second question.** Which side?

<details><summary>Answer</summary>

Test one point.

</details>

</details>

📖 [Lesson 9: Regions given by conditions](./00-learn.md#l9) · ✏️ [M6](./02-solved-numericals.md#m6) [M9](./02-solved-numericals.md#m9) [A2](./02-solved-numericals.md#a2) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2)

---

<a id="11-curves-that-cross"></a>
## 11. Curves that cross

![11. Curves that cross](./assets/cards/c11.webp)

🎬 **Moving picture.** Sine and cosine change places. Each colour is one piece of the integral.

![Moving picture: cross](./assets/anim/cross.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Upper and lower change at each crossing:
$$A=\int_a^b|f-g|\thinspace dx$$

$\sin x$ and $\cos x$ cross at $\frac\pi4,\frac{5\pi}4,\ldots$: between two neighbours the area is $2\sqrt2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- The curves cross inside.

**When does it fail?** Otherwise parts cancel.

**Do not mix it up with.** Each piece with its own upper curve.

**Small example.** $\sin$, $\cos$ from $0$ to $\dfrac\pi2$: cut?

At $\dfrac\pi4$.

**30-second question.** Result?

<details><summary>Answer</summary>

$2\sqrt2-2$.

</details>

</details>

📖 [Lesson 10: Curves that change places](./00-learn.md#l10) · ✏️ [M8](./02-solved-numericals.md#m8) [A9](./02-solved-numericals.md#a9) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM6](./06-iit-jee.md#jm6) [JA1](./06-iit-jee.md#ja1)

---

<a id="12-pieces"></a>
## 12. Pieces

![12. Pieces](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $[x]$: rectangles between whole numbers
- $\min(f,g)$, $\max(f,g)$: cut where $f=g$
- $x|x|$: $x^2$ on the right, $-x^2$ on the left
- period: one piece times the number

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- The border is made of pieces.

**When does it fail?** "Below both" means below the **lower** one.

**Do not mix it up with.** Add the pieces.

**Small example.** Borders meet at $x=1$: integrals?

Two.

**30-second question.** Circle and parabola?

<details><summary>Answer</summary>

First parabola, then circle.

</details>

</details>

📖 [Lesson 9: Regions given by conditions](./00-learn.md#l9) · ✏️ [M6](./02-solved-numericals.md#m6) [M14](./02-solved-numericals.md#m14) [A2](./02-solved-numericals.md#a2) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2)

---

<a id="13-area-with-a-parameter"></a>
## 13. Area with a parameter

![13. Area with a parameter](./assets/cards/c13.webp)

🎬 **Moving picture.** The line turns about a fixed point. The area is smallest when the point is the middle of the chord.

![Moving picture: chord](./assets/anim/chord.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- set up $A(m)$ with the parameter, then condition or $A'(m)=0$
- a line through a fixed point **inside** a parabola cuts off the smallest area if the point is the **middle** of the chord
- "divides into equal parts": area up to $k$ $=\frac12$ total

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A letter in the curve.

**When does it fail?** $\lvert\ \rvert$: often two answers.

**Do not mix it up with.** Area as a function, then equation or derivative.

**Small example.** $\dfrac{t^3}6=36$?

$t=6$.

**30-second question.** $A(b)$ given, $f$ asked?

<details><summary>Answer</summary>

Derive.

</details>

</details>

📖 [Lesson 11: Areas with an unknown number](./00-learn.md#l11) · ✏️ [M15](./02-solved-numericals.md#m15) [A4](./02-solved-numericals.md#a4) [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6) [A10](./02-solved-numericals.md#a10) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5)

---

<a id="14-tangent-normal-inverse"></a>
## 14. Tangent, normal, inverse

![14. Tangent, normal, inverse](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- tangent: write it first, find the point of contact and the crossing with the axis
- $\int\ln x$, $\sin^{-1}x$: turn the picture, integrate by $dy$
- inverse $g$ of $f$: the area beside $f$ on the $y$-axis is the area under $g$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- A line from the curve itself.

**When does it fail?** First the line, then the area.

**Do not mix it up with.** Inverse: same area at the $y$-axis.

**Small example.** Normal at slope $1$?

Slope $-1$.

**30-second question.** $g=f^{-1}$, area under $g$?

<details><summary>Answer</summary>

Area between $f$ and the $y$-axis.

</details>

</details>

📖 [Lesson 12: Tangents, normals and turned pictures](./00-learn.md#l12) · ✏️ [A1](./02-solved-numericals.md#a1) [A7](./02-solved-numericals.md#a7) [A14](./02-solved-numericals.md#a14)

---

<a id="15-curves-with-a-parameter-t"></a>
## 15. Curves with a parameter t

![15. Curves with a parameter t](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{A=\left|\int y\thinspace \frac{dx}{dt}\thinspace dt\right|}$$

| Curve | Area |
|---|---|
| cycloid $x=a(t-\sin t),\ y=a(1-\cos t)$, one arch | $3\pi a^2$ |
| astroid $x^{2/3}+y^{2/3}=a^{2/3}$ | $\frac38\pi a^2$ |

**Function from an area:** $\int_a^xf(t)dt=G(x)$ given → $f=G'$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- $x$ and $y$ depend on $t$.

**When does it fail?** Do not forget $\dot x$.

**Do not mix it up with.** Limits in $t$.

**Small example.** Circle $x=r\cos t$, $y=r\sin t$?

$\pi r^2$.

**30-second question.** Sign negative?

<details><summary>Answer</summary>

Take it positive: direction only.

</details>

</details>

📖 [Lesson 13: Curves with a parameter, and the way back](./00-learn.md#l13) · ✏️ [A8](./02-solved-numericals.md#a8) · 🎓 [JA8](./06-iit-jee.md#ja8)

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Area under a curve | [B1](./02-solved-numericals.md#b1--under-a-parabola), [B3](./02-solved-numericals.md#b3--root-curve), [B14](./02-solved-numericals.md#b14--two-exponentials), [P1](./03-practice.md#p1--triangle), [P2](./03-practice.md#p2--root), [P4](./03-practice.md#p4--hyperbola), [P13](./03-practice.md#p13--cosine-arch) | [P24](./03-practice.md#p24--logarithm), [P25](./03-practice.md#p25--product) |  |
| Below the axis | [B5](./02-solved-numericals.md#b5--cosine), [B11](./02-solved-numericals.md#b11--both-sides), [P8](./03-practice.md#p8--one-arch), [P9](./03-practice.md#p9--below) | [M13](./02-solved-numericals.md#m13--sign-inside), [P30](./03-practice.md#p30--three-zeros) | [P44](./03-practice.md#p44--two-dips) |
| Between two curves | [B6](./02-solved-numericals.md#b6--parabola-and-line), [P3](./03-practice.md#p3--curve-and-line), [P11](./03-practice.md#p11--cubic-and-line), [P15](./03-practice.md#p15--two-lines) | [M2](./02-solved-numericals.md#m2--parabola-and-chord), [M10](./02-solved-numericals.md#m10--chord-above-the-axis), [P17](./03-practice.md#p17--two-arches), [P28](./03-practice.md#p28--power-of-two) | [A11](./02-solved-numericals.md#a11--bell-and-parabola) |
| Horizontal strips | [B9](./02-solved-numericals.md#b9--along-the-y-axis), [P7](./03-practice.md#p7--against-the-y-axis), [P14](./03-practice.md#p14--up-to-a-height) | [M11](./02-solved-numericals.md#m11--lying-parabola), [M14](./02-solved-numericals.md#m14--root-line-axis), [P22](./03-practice.md#p22--lying-parabola), [P26](./03-practice.md#p26--between-two-bowls) | [P42](./03-practice.md#p42--turn-it) |
| Corners and sketch | [B13](./02-solved-numericals.md#b13--triangle), [P12](./03-practice.md#p12--line-and-axes) | [P23](./03-practice.md#p23--up-to-the-crossing) |  |
| Symmetry | [B7](./02-solved-numericals.md#b7--two-branches), [B8](./02-solved-numericals.md#b8--arch) | [P27](./03-practice.md#p27--bowl-in-a-circle) | [A15](./02-solved-numericals.md#a15--two-loops) |
| Circle and ellipse | [B2](./02-solved-numericals.md#b2--quarter-circle), [B4](./02-solved-numericals.md#b4--ellipse), [P5](./03-practice.md#p5--standing-ellipse) | [M3](./02-solved-numericals.md#m3--small-part-of-a-circle), [M4](./02-solved-numericals.md#m4--sector), [M5](./02-solved-numericals.md#m5--two-circles), [M12](./02-solved-numericals.md#m12--ellipse-and-line), [P18](./03-practice.md#p18--circle-and-parabola), [P21](./03-practice.md#p21--slice-of-cake) |  |
| Parabola | [B12](./02-solved-numericals.md#b12--cut-off-by-the-axis), [B15](./02-solved-numericals.md#b15--latus-rectum), [P6](./03-practice.md#p6--between-two-lines) | [M1](./02-solved-numericals.md#m1--two-parabolas), [P16](./03-practice.md#p16--parabola-and-line), [P29](./03-practice.md#p29--ratio) | [P39](./03-practice.md#p39--two-lying-parabolas) |
| Lines and bars | [B10](./02-solved-numericals.md#b10--bars), [P10](./03-practice.md#p10--v-and-line) | [M7](./02-solved-numericals.md#m7--two-bars), [P19](./03-practice.md#p19--diamond), [P20](./03-practice.md#p20--folded-parabola) | [P31](./03-practice.md#p31--roof-on-a-bowl) |
| Inequalities |  | [M6](./02-solved-numericals.md#m6--parabola-in-a-circle), [M9](./02-solved-numericals.md#m9--between-parabola-and-v) | [A2](./02-solved-numericals.md#a2--below-both), [P37](./03-practice.md#p37--circle-without-square), [P45](./03-practice.md#p45--three-conditions) |
| Curves that cross |  | [M8](./02-solved-numericals.md#m8--sine-and-cosine) | [A9](./02-solved-numericals.md#a9--bars-of-sine-and-cosine) |
| Pieces |  |  | [A12](./02-solved-numericals.md#a12--estimate-the-area), [P36](./03-practice.md#p36--stairs-and-line) |
| Parameter |  | [M15](./02-solved-numericals.md#m15--equal-halves) | [A4](./02-solved-numericals.md#a4--slope-wanted), [A5](./02-solved-numericals.md#a5--smallest-chord-area), [A10](./02-solved-numericals.md#a10--best-parameter), [P35](./03-practice.md#p35--given-area), [P38](./03-practice.md#p38--halving-line), [P43](./03-practice.md#p43--steep-enough) |
| Tangent, inverse |  |  | [A1](./02-solved-numericals.md#a1--tangent-of-a-lying-parabola), [A3](./02-solved-numericals.md#a3--logarithm-and-its-square), [A7](./02-solved-numericals.md#a7--area-of-the-inverse), [A14](./02-solved-numericals.md#a14--normal-of-a-parabola), [P32](./03-practice.md#p32--tangent-and-axis), [P33](./03-practice.md#p33--tangent-through-the-origin) |
| Parameter t, function from area |  |  | [A6](./02-solved-numericals.md#a6--function-from-an-area), [A8](./02-solved-numericals.md#a8--astroid), [A13](./02-solved-numericals.md#a13--areas-of-tangent-powers), [P34](./03-practice.md#p34--cycloid), [P40](./03-practice.md#p40--find-the-curve), [P41](./03-practice.md#p41--endless-region) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> Sketch, common points, shade. $A=\int(\text{upper}-\text{lower})dx=\int(\text{right}-\text{left})dy$. Below the axis or crossing: cut and take absolute values. Symmetry: $2\times$ or $4\times$. Circle $\pi r^2$, ellipse $\pi ab$. Parabola with a line: $\frac{|a|}6|x_2-x_1|^3$. $y^2=4ax$ with $x^2=4by$: $\frac{16ab}3$. Curve with $t$: $\int y\thinspace \dot x\thinspace dt$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
