# Application of Integrals — Concepts

> **Class 12 · Maths · Chapter 8** — areas under curves, between curves, of circles, ellipses and parabolas, and of regions given by inequalities
> **Prerequisites:** definite integrals (Class 12, Ch 7), sketches of lines, parabola, circle, ellipse (Class 11), $|x|$ and $[x]$
> **JEE weightage:** High: one question in nearly every JEE Main paper (area between two curves, region with inequalities). In Advanced: a parameter, tangents, inverse functions, functions found from an area.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

---

<a id="9-lines-and-bars"></a>
## 9. Lines and bars

![9. Lines and bars](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $|x|+|y|=a$: a square standing on its corner, area $2a^2$
- $y=|x-a|$: a V with corner at $a$; often triangles are enough
- $y=|f(x)|$: fold the lower part up

</details>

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

---

<a id="14-tangent-normal-inverse"></a>
## 14. Tangent, normal, inverse

![14. Tangent, normal, inverse](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- tangent: write it first, find the point of contact and the crossing with the axis
- $\int\ln x$, $\sin^{-1}x$: turn the picture, integrate by $dy$
- inverse $g$ of $f$: the area beside $f$ on the $y$-axis is the area under $g$

</details>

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
