# Vector Algebra — Concepts

> **Class 12 · Maths · Chapter 10** — adding arrows, components, section formula, dot and cross product, projection, areas, then the box product, the triple cross product, bases and vector equations
> **Prerequisites:** basic trigonometry, coordinates in space (Class 11, Ch 12), $2\times2$ determinants. Vectors from Physics (Class 11, Ch 2) help
> **JEE weightage:** Very high: one or two questions in every JEE Main paper, most of them on dot, cross and box product. In Advanced: vector equations, triple products, ratios inside a triangle. Also the base for 3D geometry.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Arrows](#1-arrows)
2. [Adding](#2-adding)
3. [Components and direction cosines](#3-components-and-direction-cos)
4. [Points and the section formula](#4-points-and-the-section-formu)
5. [Dot product](#5-dot-product)
6. [Projection](#6-projection)
7. [Cross product](#7-cross-product)
8. [Areas](#8-areas)
9. [Points on one line](#9-points-on-one-line)

**Advanced (JEE Main & Advanced depth):**

10. [Box product](#10-box-product)
11. [Triple cross product](#11-triple-cross-product)
12. [Identities](#12-identities)
13. [Three vectors as a basis](#13-three-vectors-as-a-basis)
14. [Vector equations](#14-vector-equations)
15. [Geometry with vectors](#15-geometry-with-vectors)
16. [🔭 Go deeper: which problem trains which idea](#16-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Vector Algebra concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "unit vector", "length 5 along" | divide by the length | [1](#1-arrows) |
| sum, closed triangle, hexagon | tip to tail; whole round: $\vec0$ | [2](#2-adding) |
| angles with the axes | $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$ | [3](#3-components-and-direction-cos) |
| point on $AB$, ratio | $\frac{m\vec b+n\vec a}{m+n}$ | [4](#4-points-and-the-section-formu) |
| angle, right angle, length of a sum | dot product; square the sum | [5](#5-dot-product) |
| "projection", "parallel and at right angles" | $\frac{\vec a\cdot\vec b}{a^2}\vec a$ | [6](#6-projection) |
| "perpendicular to both", moment | cross product | [7](#7-cross-product) |
| triangle, parallelogram | $\frac12\lvert\ldots\times\ldots\rvert$; half of it for diagonals | [8](#8-areas) |
| "on one line" | one is a multiple of the other | [9](#9-points-on-one-line) |
| coplanar, volume, tetrahedron | determinant; $\frac16$ | [10](#10-box-product) |
| $\vec a\times(\vec b\times\vec c)$ | bac minus cab | [11](#11-triple-cross-product) |
| box of sums, $\lvert\vec a\times\vec b\rvert$ from the dot | identities | [12](#12-identities) |
| "write $\vec r$ with $\vec a,\vec b,\vec c$" | three equations | [13](#13-three-vectors-as-a-basis) |
| unknown $\vec b$ or $\vec r$ in an equation | dot and cross with the known one | [14](#14-vector-equations) |
| bisector, height, point inside | unit vectors, weights | [15](#15-geometry-with-vectors) |

</details>

---

<a id="1-arrows"></a>
## 1. Arrows

![1. Arrows](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A vector has **length** and **direction**; it may be moved parallel to itself.

- unit vector $\hat a=\frac{\vec a}a$; zero vector: length $0$, no direction
- $\vec a\parallel\vec b\iff\vec a=k\vec b$ ($k\gt0$: same way, $k\lt0$: opposite)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Length or direction.

**When does it fail?** $\lvert-2\vec a\rvert=2a$, never negative.

**Do not mix it up with.** $\hat a=\dfrac{\vec a}a$.

**Small example.** $(0,3,4)$?

Length $5$.

**30-second question.** Length $10$ along it?

<details><summary>Answer</summary>

$(0,6,8)$.

</details>

</details>

📖 [Lesson 1: Add arrows](./00-learn.md#l1), [Lesson 2: Arrows as numbers](./00-learn.md#l2) · ✏️ [B1](./02-solved-numericals.md#b1) [M9](./02-solved-numericals.md#m9) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA1](./06-iit-jee.md#ja1) [JM3](./06-iit-jee.md#jm3)

---

<a id="2-adding"></a>
## 2. Adding

![2. Adding](./assets/cards/c2.webp)

🎬 **Moving picture.** Tip to tail. The angle between the arrows changes the length of the sum.

![Moving picture: add](./assets/anim/add.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Tip to tail. $\vec a-\vec b$ points from the tip of $\vec b$ to the tip of $\vec a$.

$$\boxed{\lvert\vec a\pm\vec b\rvert^2=a^2+b^2\pm2\thinspace \vec a\cdot\vec b}$$

$\lvert a-b\rvert\le\lvert\vec a+\vec b\rvert\le a+b$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Arrows are joined.

**When does it fail?** Lengths do not add, only if same direction.

**Do not mix it up with.** $\overrightarrow{AB}=\vec b-\vec a$: end minus start.

**Small example.** $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CA}$?

$\vec0$.

**30-second question.** $\vec a+\vec b$, $\vec a-\vec b$: picture?

<details><summary>Answer</summary>

The two diagonals.

</details>

</details>

📖 [Lesson 1: Add arrows](./00-learn.md#l1) · ✏️ [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) [M8](./02-solved-numericals.md#m8) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA1](./06-iit-jee.md#ja1)

---

<a id="3-components-and-direction-cos"></a>
## 3. Components and direction cosines

![3. Components and direction cosines](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$a=\sqrt{a_1^2+a_2^2+a_3^2}$, $\quad l=\cos\alpha=\frac{a_1}a$, $m=\cos\beta=\frac{a_2}a$, $n=\cos\gamma=\frac{a_3}a$

$$\boxed{l^2+m^2+n^2=1}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Angles with axes.

**When does it fail?** The three angles do not add to a fixed value.

**Do not mix it up with.** Direction cosines: parts of the unit vector.

**Small example.** All three equal?

$\pm\dfrac1{\sqrt3}$.

**30-second question.** $30^\circ$ and $30^\circ$ possible?

<details><summary>Answer</summary>

No: $\dfrac34+\dfrac34\gt1$.

</details>

</details>

📖 [Lesson 2: Arrows as numbers](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) · 🎓 [JM3](./06-iit-jee.md#jm3)

---

<a id="4-points-and-the-section-formu"></a>
## 4. Points and the section formula

![4. Points and the section formula](./assets/cards/c4.webp)

🎬 **Moving picture.** P runs from A to B. Its position vector is always a mixture of the two.

![Moving picture: section](./assets/anim/section.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\overrightarrow{AB}=\vec b-\vec a$ (tip minus tail).

| Point | Position vector |
|---|---|
| $P$ with $AP:PB=m:n$ inside | $\frac{m\vec b+n\vec a}{m+n}$ |
| outside | $\frac{m\vec b-n\vec a}{m-n}$ |
| midpoint | $\frac{\vec a+\vec b}2$ |
| centroid | $\frac{\vec a+\vec b+\vec c}3$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Points, ratio.

**When does it fail?** The **far** number belongs to the near point.

**Do not mix it up with.** Middle: half sum. Centroid: third of the sum.

**Small example.** $A(0,0)$, $B(6,3)$, $1:2$ from $A$?

$(2,1)$.

**30-second question.** Outside?

<details><summary>Answer</summary>

Minus sign for $n$.

</details>

</details>

📖 [Lesson 3: Points between points](./00-learn.md#l3) · ✏️ [B5](./02-solved-numericals.md#b5) [A8](./02-solved-numericals.md#a8) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA6](./06-iit-jee.md#ja6)

---

<a id="5-dot-product"></a>
## 5. Dot product

![5. Dot product](./assets/cards/c5.webp)

🎬 **Moving picture.** One vector turns. The dot product is long, zero, negative.

![Moving picture: dot](./assets/anim/dot.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec a\cdot\vec b=ab\cos\theta=a_1b_1+a_2b_2+a_3b_3}$$

- $\vec a\cdot\vec a=a^2$. $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$
- positive: acute, negative: obtuse

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Angles and lengths.

**When does it fail?** The result is a **number**.

**Do not mix it up with.** $\lvert\vec a+\vec b\rvert^2=a^2+b^2+2\vec a\cdot\vec b$.

**Small example.** $(1,2,0)\cdot(2,-1,5)$?

$0$: right angle.

**30-second question.** Negative?

<details><summary>Answer</summary>

Obtuse angle.

</details>

</details>

📖 [Lesson 4: Dot: how much they agree](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [B9](./02-solved-numericals.md#b9) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M7](./02-solved-numericals.md#m7) [A4](./02-solved-numericals.md#a4) [A9](./02-solved-numericals.md#a9) [A12](./02-solved-numericals.md#a12) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="6-projection"></a>
## 6. Projection

![6. Projection](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Part | Formula |
|---|---|
| projection of $\vec a$ on $\vec b$ (a number) | $\frac{\vec a\cdot\vec b}b$ |
| part of $\vec a$ **along** $\vec b$ (a vector) | $\frac{\vec a\cdot\vec b}{b^2}\vec b$ |
| part **across** | $\vec a-\frac{\vec a\cdot\vec b}{b^2}\vec b$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- How far along?

**When does it fail?** Projection on $\vec a$: divide by $a$; as a vector: by $a^2$.

**Do not mix it up with.** Rest: at right angles.

**Small example.** $(3,4,0)$ on the $x$-axis?

$3$.

**30-second question.** Smallest $\lvert\vec b+x\vec a\rvert$?

<details><summary>Answer</summary>

The part at right angles.

</details>

</details>

📖 [Lesson 5: Along and across](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [M4](./02-solved-numericals.md#m4) [A15](./02-solved-numericals.md#a15) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM9](./06-iit-jee.md#jm9) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-cross-product"></a>
## 7. Cross product

![7. Cross product](./assets/cards/c7.webp)

🎬 **Moving picture.** The area of the parallelogram is the length of the cross product. Behind 180° it points down.

![Moving picture: cross](./assets/anim/cross.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lvert\vec a\times\vec b\rvert=ab\sin\theta,\qquad\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}}$$

- right hand: at right angles to both
- $\vec b\times\vec a=-\vec a\times\vec b$; $\ \hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$
- $\vec a\parallel\vec b\iff\vec a\times\vec b=\vec0$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A vector at right angles to two others.

**When does it fail?** $\vec a\times\vec b=-\vec b\times\vec a$.

**Do not mix it up with.** Length: $ab\sin\theta$.

**Small example.** $\hat i\times\hat j$?

$\hat k$.

**30-second question.** Parallel vectors?

<details><summary>Answer</summary>

$\vec0$.

</details>

</details>

📖 [Lesson 6: Cross: how much they turn](./00-learn.md#l6) · ✏️ [B10](./02-solved-numericals.md#b10) [B14](./02-solved-numericals.md#b14) [M5](./02-solved-numericals.md#m5) [M12](./02-solved-numericals.md#m12) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="8-areas"></a>
## 8. Areas

![8. Areas](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Area |
|---|---|
| parallelogram, sides $\vec a,\vec b$ | $\lvert\vec a\times\vec b\rvert$ |
| triangle | $\frac12\lvert\vec a\times\vec b\rvert$ |
| parallelogram, **diagonals** $\vec p,\vec q$ | $\frac12\lvert\vec p\times\vec q\rvert$ |
| triangle $ABC$ | $\frac12\lvert\vec a\times\vec b+\vec b\times\vec c+\vec c\times\vec a\rvert$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Areas in space.

**When does it fail?** Triangle: half. From diagonals: half, too.

**Do not mix it up with.** Edges from **one** corner.

**Small example.** Edges $(2,0,0)$, $(0,3,0)$: parallelogram?

$6$.

**30-second question.** And the triangle?

<details><summary>Answer</summary>

$3$.

</details>

</details>

📖 [Lesson 7: Areas and lines](./00-learn.md#l7) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M10](./02-solved-numericals.md#m10) [A11](./02-solved-numericals.md#a11) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2) [JA4](./06-iit-jee.md#ja4)

---

<a id="9-points-on-one-line"></a>
## 9. Points on one line

![9. Points on one line](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A,B,C$ collinear $\iff\overrightarrow{AB}\times\overrightarrow{AC}=\vec0\iff\overrightarrow{AB}=k\overrightarrow{AC}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Three points or parallel arrows.

**When does it fail?** Parallel arrows need a **common point** to lie on one line.

**Do not mix it up with.** Quotients of all parts equal.

**Small example.** $(1,2,3)$ and $(2,4,k)$ parallel?

$k=6$.

**30-second question.** Cross product then?

<details><summary>Answer</summary>

$\vec0$.

</details>

</details>

📖 [Lesson 7: Areas and lines](./00-learn.md#l7) · ✏️ [B13](./02-solved-numericals.md#b13) [M11](./02-solved-numericals.md#m11) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2) [JA4](./06-iit-jee.md#ja4)

---

<a id="10-box-product"></a>
## 10. Box product

![10. Box product](./assets/cards/c10.webp)

🎬 **Moving picture.** The box leans: its volume changes only with the height.

![Moving picture: box](./assets/anim/box.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{[\vec a\thinspace \vec b\thinspace \vec c]=\vec a\cdot(\vec b\times\vec c)=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}}$$

- volume of the box $\lvert[\vec a\thinspace \vec b\thinspace \vec c]\rvert$, of the tetrahedron $\frac16$ of it
- turning round $a\to b\to c$ changes nothing, swapping two changes the sign
- **coplanar** $\iff[\vec a\thinspace \vec b\thinspace \vec c]=0$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Three arrows from one corner.

**When does it fail?** Tetrahedron: one **sixth**.

**Do not mix it up with.** $0$: in one plane.

**Small example.** $[\hat i\thinspace \hat j\thinspace \hat k]$?

$1$.

**30-second question.** Two swapped?

<details><summary>Answer</summary>

Minus.

</details>

</details>

📖 [Lesson 8: Three arrows, one volume](./00-learn.md#l8) · ✏️ [M14](./02-solved-numericals.md#m14) [M15](./02-solved-numericals.md#m15) [A5](./02-solved-numericals.md#a5) [A11](./02-solved-numericals.md#a11) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA6](./06-iit-jee.md#ja6) [JA9](./06-iit-jee.md#ja9)

---

<a id="11-triple-cross-product"></a>
## 11. Triple cross product

![11. Triple cross product](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\thinspace \vec b-(\vec a\cdot\vec b)\thinspace \vec c}$$

It lies in the plane of $\vec b$ and $\vec c$. Brackets matter: $(\vec a\times\vec b)\times\vec c$ is something else.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A cross in a cross.

**When does it fail?** Brackets may not be moved.

**Do not mix it up with.** $\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$.

**Small example.** $\hat i\times(\hat i\times\hat j)$?

$-\hat j$.

**30-second question.** The result lies in the plane of?

<details><summary>Answer</summary>

$\vec b$ and $\vec c$.

</details>

</details>

📖 [Lesson 9: bac minus cab](./00-learn.md#l9) · ✏️ [M13](./02-solved-numericals.md#m13) [A1](./02-solved-numericals.md#a1) [A10](./02-solved-numericals.md#a10)

---

<a id="12-identities"></a>
## 12. Identities

![12. Identities](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $\lvert\vec a\times\vec b\rvert^2+(\vec a\cdot\vec b)^2=a^2b^2$
- $(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$
- $[\vec a+\vec b\ \ \vec b+\vec c\ \ \vec c+\vec a]=2[\vec a\thinspace \vec b\thinspace \vec c]$
- $[\vec a\times\vec b\ \ \vec b\times\vec c\ \ \vec c\times\vec a]=[\vec a\thinspace \vec b\thinspace \vec c]^2$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A proof or a box of sums.

**When does it fail?** Test with $\hat i,\hat j,\hat k$ finds errors, but is no proof.

**Do not mix it up with.** $(\vec a\cdot\vec b)^2+\lvert\vec a\times\vec b\rvert^2=a^2b^2$.

**Small example.** $a=b=1$, dot $0.6$: cross?

$0.8$.

**30-second question.** Box of the three crosses?

<details><summary>Answer</summary>

The square of the box.

</details>

</details>

📖 [Lesson 10: Identities without fear](./00-learn.md#l10) · ✏️ [B15](./02-solved-numericals.md#b15) [A2](./02-solved-numericals.md#a2) [A5](./02-solved-numericals.md#a5) [A10](./02-solved-numericals.md#a10) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA1](./06-iit-jee.md#ja1) [JA3](./06-iit-jee.md#ja3)

---

<a id="13-three-vectors-as-a-basis"></a>
## 13. Three vectors as a basis

![13. Three vectors as a basis](./assets/cards/c13.webp)

🎬 **Moving picture.** Two arrows with changing multipliers reach every point of the plane.

![Moving picture: basis](./assets/anim/basis.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If $[\vec a\thinspace \vec b\thinspace \vec c]\ne0$, each $\vec r=x\vec a+y\vec b+z\vec c$ in exactly one way:
$$x=\frac{[\vec r\thinspace \vec b\thinspace \vec c]}{[\vec a\thinspace \vec b\thinspace \vec c]}\ \text{and so on}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- New axes.

**When does it fail?** Dot with $\vec a$ gives the part only for right angles.

**Do not mix it up with.** Cramer: box products.

**Small example.** $(2,3)$ with $(1,0)$, $(1,1)$?

$-1$ and $3$.

**30-second question.** Needed?

<details><summary>Answer</summary>

Box not zero.

</details>

</details>

📖 [Lesson 11: New axes](./00-learn.md#l11) · ✏️ [A6](./02-solved-numericals.md#a6) [A7](./02-solved-numericals.md#a7) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7) [JA9](./06-iit-jee.md#ja9)

---

<a id="14-vector-equations"></a>
## 14. Vector equations

![14. Vector equations](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Given | Solution |
|---|---|
| $\vec r\times\vec b=\vec c\times\vec b$ | $\vec r=\vec c+t\vec b$ (a line) |
| $\vec r\cdot\vec n=k$ | a plane |
| both | put the line into the plane: find $t$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Equation with an unknown arrow.

**When does it fail?** Never divide by a vector.

**Do not mix it up with.** $\vec r\times\vec b=\vec c\times\vec b$: $\vec r=\vec c+t\vec b$.

**Small example.** $\vec a\times\vec b=\vec a\times\vec c$?

$\vec b-\vec c\parallel\vec a$.

**30-second question.** Cross **and** dot known?

<details><summary>Answer</summary>

Cross with $\vec a$ once more.

</details>

</details>

📖 [Lesson 12: Equations with an unknown arrow](./00-learn.md#l12) · ✏️ [M11](./02-solved-numericals.md#m11) [M13](./02-solved-numericals.md#m13) [A3](./02-solved-numericals.md#a3) [A13](./02-solved-numericals.md#a13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM7](./06-iit-jee.md#jm7)

---

<a id="15-geometry-with-vectors"></a>
## 15. Geometry with vectors

![15. Geometry with vectors](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- angle bisector at $A$: direction $\hat b+\hat c$; it meets $BC$ in the ratio $AB:AC$
- $x\overrightarrow{PA}+y\overrightarrow{PB}+z\overrightarrow{PC}=\vec0$: areas $PBC:PCA:PAB=x:y:z$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Geometry.

**When does it fail?** For the bisector add **unit** vectors.

**Do not mix it up with.** Weights at the corners: opposite areas.

**Small example.** Equal weights?

Centroid.

**30-second question.** Bisector cuts $BC$ like?

<details><summary>Answer</summary>

$AB:AC$.

</details>

</details>

📖 [Lesson 13: Geometry with arrows](./00-learn.md#l13) · ✏️ [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [A8](./02-solved-numericals.md#a8) [A11](./02-solved-numericals.md#a11) [A14](./02-solved-numericals.md#a14) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10)

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Arrows | [B1](./02-solved-numericals.md#b1--unit-vector), [B2](./02-solved-numericals.md#b2--add-and-scale), [P1](./03-practice.md#p1--parallel), [P2](./03-practice.md#p2--opposite-unit-vector) | [P16](./03-practice.md#p16--fourth-corner) |  |
| Adding | [B9](./02-solved-numericals.md#b9--lengths), [P3](./03-practice.md#p3--largest-and-smallest) | [M1](./02-solved-numericals.md#m1--closed-triangle), [M2](./02-solved-numericals.md#m2--three-units), [M7](./02-solved-numericals.md#m7--units), [P17](./03-practice.md#p17--three-lengths), [P18](./03-practice.md#p18--rule-of-the-parallelogram) | [A4](./02-solved-numericals.md#a4--largest-sum) |
| Components | [B3](./02-solved-numericals.md#b3--direction-cosines), [B4](./02-solved-numericals.md#b4--third-angle), [P4](./03-practice.md#p4--length), [P5](./03-practice.md#p5--equal-angles) | [P19](./03-practice.md#p19--two-planes) |  |
| Section formula | [B5](./02-solved-numericals.md#b5--one-third), [P6](./03-practice.md#p6--centroid) | [M8](./02-solved-numericals.md#m8--hexagon), [P20](./03-practice.md#p20--outside) |  |
| Dot product | [B6](./02-solved-numericals.md#b6--angle), [B7](./02-solved-numericals.md#b7--right-angle), [P7](./03-practice.md#p7--dot), [P8](./03-practice.md#p8--work) | [M3](./02-solved-numericals.md#m3--sum-and-difference), [M6](./02-solved-numericals.md#m6--unit-vector-of-a-sum), [P21](./03-practice.md#p21--equally-inclined), [P22](./03-practice.md#p22--acute) | [A9](./02-solved-numericals.md#a9--right-angle-between-sums), [A12](./02-solved-numericals.md#a12--always-obtuse) |
| Projection | [B8](./02-solved-numericals.md#b8--projection), [P9](./03-practice.md#p9--on-an-axis) | [M4](./02-solved-numericals.md#m4--along-and-across), [P23](./03-practice.md#p23--equal-projections) | [A15](./02-solved-numericals.md#a15--shortest) |
| Cross product | [B10](./02-solved-numericals.md#b10--cross), [B14](./02-solved-numericals.md#b14--perpendicular-to-both), [B15](./02-solved-numericals.md#b15--sine-from-cosine), [P10](./03-practice.md#p10--units), [P11](./03-practice.md#p11--itself) | [M5](./02-solved-numericals.md#m5--three-conditions), [M12](./02-solved-numericals.md#m12--moment), [M13](./02-solved-numericals.md#m13--find-b), [P24](./03-practice.md#p24--sine), [P25](./03-practice.md#p25--expand) |  |
| Areas | [B11](./02-solved-numericals.md#b11--triangle), [B12](./02-solved-numericals.md#b12--from-the-diagonals), [P12](./03-practice.md#p12--parallelogram), [P13](./03-practice.md#p13--square-of-sides) | [M10](./02-solved-numericals.md#m10--triangle-on-the-axes), [P26](./03-practice.md#p26--area), [P27](./03-practice.md#p27--height) |  |
| One line | [B13](./02-solved-numericals.md#b13--on-one-line), [P14](./03-practice.md#p14--same-line) | [M11](./02-solved-numericals.md#m11--two-equations), [P28](./03-practice.md#p28--values) |  |
| Box product | [P15](./03-practice.md#p15--unit-cube) | [M14](./02-solved-numericals.md#m14--coplanar), [M15](./02-solved-numericals.md#m15--tetrahedron), [P29](./03-practice.md#p29--box), [P30](./03-practice.md#p30--four-points) | [A5](./02-solved-numericals.md#a5--leaning-box), [A11](./02-solved-numericals.md#a11--height), [P31](./03-practice.md#p31--zero), [P32](./03-practice.md#p32--largest-box) |
| Triple cross |  |  | [A1](./02-solved-numericals.md#a1--angles-from-the-triple-product), [A6](./02-solved-numericals.md#a6--in-the-plane-across), [P33](./03-practice.md#p33--three-i), [P34](./03-practice.md#p34--sum) |
| Identities |  |  | [A2](./02-solved-numericals.md#a2--boxes-from-boxes), [A10](./02-solved-numericals.md#a10--true-or-false), [P35](./03-practice.md#p35--lagrange), [P36](./03-practice.md#p36--around), [P37](./03-practice.md#p37--plus-and-minus) |
| Basis |  |  | [A7](./02-solved-numericals.md#a7--new-axes), [P38](./03-practice.md#p38--independent), [P39](./03-practice.md#p39--in-a-plane) |
| Vector equations |  |  | [A3](./02-solved-numericals.md#a3--line-and-plane), [A13](./02-solved-numericals.md#a13--unknown-on-both-sides), [P40](./03-practice.md#p40--line), [P41](./03-practice.md#p41--both-products) |
| Geometry |  | [M9](./02-solved-numericals.md#m9--bisector) | [A8](./02-solved-numericals.md#a8--foot-of-the-bisector), [A14](./02-solved-numericals.md#a14--areas-inside), [P42](./03-practice.md#p42--medians), [P43](./03-practice.md#p43--circumcentre), [P44](./03-practice.md#p44--semicircle), [P45](./03-practice.md#p45--midpoints) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> $\overrightarrow{AB}=\vec b-\vec a$. $\lvert\vec a+\vec b\rvert^2=a^2+b^2+2\vec a\cdot\vec b$. Dot: $ab\cos\theta$, zero at $90^\circ$, projection $\frac{\vec a\cdot\vec b}b$. Cross: $ab\sin\theta$, right angles to both, area; zero if parallel; sign turns. Box product: determinant, volume, zero if coplanar. $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$. $\vec r\times\vec b=\vec c\times\vec b$: $\vec r=\vec c+t\vec b$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
