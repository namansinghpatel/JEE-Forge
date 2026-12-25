# Vector Algebra — Concepts

> **Class 12 · Maths · Chapter 10** — adding arrows, components, section formula, dot and cross product, projection, areas, then the box product, the triple cross product, bases and vector equations
> **Prerequisites:** basic trigonometry, coordinates in space (Class 11, Ch 12), $2\times2$ determinants. Vectors from Physics (Class 11, Ch 2) help
> **JEE weightage:** Very high: one or two questions in every JEE Main paper, most of them on dot, cross and box product. In Advanced: vector equations, triple products, ratios inside a triangle. Also the base for 3D geometry.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 🗺️ Concept map

![Vector Algebra concept map](./assets/cards/c0.webp)

---

<a id="1-arrows"></a>
## 1. Arrows

![1. Arrows](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A vector has **length** and **direction**; it may be moved parallel to itself.

- unit vector $\hat a=\frac{\vec a}a$; zero vector: length $0$, no direction
- $\vec a\parallel\vec b\iff\vec a=k\vec b$ ($k\gt0$: same way, $k\lt0$: opposite)

</details>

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

---

<a id="3-components-and-direction-cos"></a>
## 3. Components and direction cosines

![3. Components and direction cosines](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$a=\sqrt{a_1^2+a_2^2+a_3^2}$, $\quad l=\cos\alpha=\frac{a_1}a$, $m=\cos\beta=\frac{a_2}a$, $n=\cos\gamma=\frac{a_3}a$

$$\boxed{l^2+m^2+n^2=1}$$

</details>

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

---

<a id="9-points-on-one-line"></a>
## 9. Points on one line

![9. Points on one line](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A,B,C$ collinear $\iff\overrightarrow{AB}\times\overrightarrow{AC}=\vec0\iff\overrightarrow{AB}=k\overrightarrow{AC}$.

</details>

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

---

<a id="11-triple-cross-product"></a>
## 11. Triple cross product

![11. Triple cross product](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\thinspace \vec b-(\vec a\cdot\vec b)\thinspace \vec c}$$

It lies in the plane of $\vec b$ and $\vec c$. Brackets matter: $(\vec a\times\vec b)\times\vec c$ is something else.

</details>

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

---

<a id="15-geometry-with-vectors"></a>
## 15. Geometry with vectors

![15. Geometry with vectors](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- angle bisector at $A$: direction $\hat b+\hat c$; it meets $BC$ in the ratio $AB:AC$
- $x\overrightarrow{PA}+y\overrightarrow{PB}+z\overrightarrow{PC}=\vec0$: areas $PBC:PCA:PAB=x:y:z$

</details>

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Arrows | [B1](./02-solved-numericals.md#b1), [B2](./02-solved-numericals.md#b2), [P1](./03-practice.md#p1), [P2](./03-practice.md#p2) | [P16](./03-practice.md#p16) |  |
| Adding | [B9](./02-solved-numericals.md#b9), [P3](./03-practice.md#p3) | [M1](./02-solved-numericals.md#m1), [M2](./02-solved-numericals.md#m2), [M7](./02-solved-numericals.md#m7), [P17](./03-practice.md#p17), [P18](./03-practice.md#p18) | [A4](./02-solved-numericals.md#a4) |
| Components | [B3](./02-solved-numericals.md#b3), [B4](./02-solved-numericals.md#b4), [P4](./03-practice.md#p4), [P5](./03-practice.md#p5) | [P19](./03-practice.md#p19) |  |
| Section formula | [B5](./02-solved-numericals.md#b5), [P6](./03-practice.md#p6) | [M8](./02-solved-numericals.md#m8), [P20](./03-practice.md#p20) |  |
| Dot product | [B6](./02-solved-numericals.md#b6), [B7](./02-solved-numericals.md#b7), [P7](./03-practice.md#p7), [P8](./03-practice.md#p8) | [M3](./02-solved-numericals.md#m3), [M6](./02-solved-numericals.md#m6), [P21](./03-practice.md#p21), [P22](./03-practice.md#p22) | [A9](./02-solved-numericals.md#a9), [A12](./02-solved-numericals.md#a12) |
| Projection | [B8](./02-solved-numericals.md#b8), [P9](./03-practice.md#p9) | [M4](./02-solved-numericals.md#m4), [P23](./03-practice.md#p23) | [A15](./02-solved-numericals.md#a15) |
| Cross product | [B10](./02-solved-numericals.md#b10), [B14](./02-solved-numericals.md#b14), [B15](./02-solved-numericals.md#b15), [P10](./03-practice.md#p10), [P11](./03-practice.md#p11) | [M5](./02-solved-numericals.md#m5), [M12](./02-solved-numericals.md#m12), [M13](./02-solved-numericals.md#m13), [P24](./03-practice.md#p24), [P25](./03-practice.md#p25) |  |
| Areas | [B11](./02-solved-numericals.md#b11), [B12](./02-solved-numericals.md#b12), [P12](./03-practice.md#p12), [P13](./03-practice.md#p13) | [M10](./02-solved-numericals.md#m10), [P26](./03-practice.md#p26), [P27](./03-practice.md#p27) |  |
| One line | [B13](./02-solved-numericals.md#b13), [P14](./03-practice.md#p14) | [M11](./02-solved-numericals.md#m11), [P28](./03-practice.md#p28) |  |
| Box product | [P15](./03-practice.md#p15) | [M14](./02-solved-numericals.md#m14), [M15](./02-solved-numericals.md#m15), [P29](./03-practice.md#p29), [P30](./03-practice.md#p30) | [A5](./02-solved-numericals.md#a5), [A11](./02-solved-numericals.md#a11), [P31](./03-practice.md#p31), [P32](./03-practice.md#p32) |
| Triple cross |  |  | [A1](./02-solved-numericals.md#a1), [A6](./02-solved-numericals.md#a6), [P33](./03-practice.md#p33), [P34](./03-practice.md#p34) |
| Identities |  |  | [A2](./02-solved-numericals.md#a2), [A10](./02-solved-numericals.md#a10), [P35](./03-practice.md#p35), [P36](./03-practice.md#p36), [P37](./03-practice.md#p37) |
| Basis |  |  | [A7](./02-solved-numericals.md#a7), [P38](./03-practice.md#p38), [P39](./03-practice.md#p39) |
| Vector equations |  |  | [A3](./02-solved-numericals.md#a3), [A13](./02-solved-numericals.md#a13), [P40](./03-practice.md#p40), [P41](./03-practice.md#p41) |
| Geometry |  | [M9](./02-solved-numericals.md#m9) | [A8](./02-solved-numericals.md#a8), [A14](./02-solved-numericals.md#a14), [P42](./03-practice.md#p42), [P43](./03-practice.md#p43), [P44](./03-practice.md#p44), [P45](./03-practice.md#p45) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> $\overrightarrow{AB}=\vec b-\vec a$. $\lvert\vec a+\vec b\rvert^2=a^2+b^2+2\vec a\cdot\vec b$. Dot: $ab\cos\theta$, zero at $90^\circ$, projection $\frac{\vec a\cdot\vec b}b$. Cross: $ab\sin\theta$, right angles to both, area; zero if parallel; sign turns. Box product: determinant, volume, zero if coplanar. $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$. $\vec r\times\vec b=\vec c\times\vec b$: $\vec r=\vec c+t\vec b$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
