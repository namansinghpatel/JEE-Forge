# Three-Dimensional Geometry — Concepts

> **Class 12 · Maths · Chapter 11** — direction cosines, lines in space, angles, foot and image, skew lines and their shortest distance, planes, distances and intersections, families and bisectors of planes
> **Prerequisites:** vectors with dot, cross and box product (Chapter 10), coordinates in space (Class 11, Ch 12)
> **JEE weightage:** Very high: one or two questions in every JEE Main paper. **Lines** (shortest distance, foot, image) come in Main and Advanced. **Planes** are in the JEE Advanced syllabus; in the newer JEE Main and CBSE syllabus they are cut: check the official list of his year.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Points](#1-points)
2. [Direction of a line](#2-direction-of-a-line)
3. [Equations of a line](#3-equations-of-a-line)
4. [Angle between lines](#4-angle-between-lines)
5. [Point and line](#5-point-and-line)
6. [Two lines in space](#6-two-lines-in-space)
7. [Planes](#7-planes)
8. [Angles with planes](#8-angles-with-planes)
9. [Distance from a plane](#9-distance-from-a-plane)
10. [Line meets plane](#10-line-meets-plane)

**Advanced (JEE Main & Advanced depth):**

11. [Line from two planes](#11-line-from-two-planes)
12. [Family of planes](#12-family-of-planes)
13. [Bisector planes](#13-bisector-planes)
14. [The common perpendicular](#14-the-common-perpendicular)
15. [Three planes](#15-three-planes)
16. [Mirror and shadow of a line](#16-mirror-and-shadow-of-a-line)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Three-Dimensional Geometry concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| two points, midpoint | differences, Pythagoras with three | [1](#1-points) |
| dr, dc | divide by the length; $l^2+m^2+n^2=1$ | [2](#2-direction-of-a-line) |
| "write the line", "read the line" | point and direction; watch $6-z$ | [3](#3-equations-of-a-line) |
| angle of two lines | $\frac{\lvert\vec d_1\cdot\vec d_2\rvert}{d_1d_2}$ | [4](#4-angle-between-lines) |
| foot, image, distance from a line | general point, right angle to $\vec d$; image $2F-P$ | [5](#5-point-and-line) |
| "do they meet", shortest distance | two letters; $\frac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}$ | [6](#6-two-lines-in-space) |
| equation of a plane | one point and $\vec n$; three points: cross product | [7](#7-planes) |
| angle with a plane | two planes: cos of normals; line: **sin** | [8](#8-angles-with-planes) |
| distance or image in a plane | put the point in, divide by $n$ | [9](#9-distance-from-a-plane) |
| "where does the line cross" | general point into the plane | [10](#10-line-meets-plane) |
| a line given by two planes | $\vec n_1\times\vec n_2$ and one point | [11](#11-line-from-two-planes) |
| "plane through the line of two planes" | $P_1+\lambda P_2=0$ | [12](#12-family-of-planes) |
| halves the angle, equal distance | both distances equal; sign decides | [13](#13-bisector-planes) |
| feet of the common perpendicular | $\overrightarrow{PQ}$ at right angles to both | [14](#14-the-common-perpendicular) |
| three planes: one, none, many | last equation alone | [15](#15-three-planes) |
| shadow or mirror image of a line | first $\vec d\cdot\vec n$ | [16](#16-mirror-and-shadow-of-a-line) |

</details>

---

<a id="1-points"></a>
## 1. Points

![1. Points](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2},\qquad P=\left(\frac{mx_2+nx_1}{m+n},\ldots\right)$$

Distance of $(x,y,z)$ from the x-axis: $\sqrt{y^2+z^2}$; from the xy-plane: $\lvert z\rvert$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Distances in space.

**When does it fail?** Three squares, not two.

**Do not mix it up with.** Ratio formula as in the plane, with $z$.

**Small example.** $(0,0,0)$, $(1,2,2)$?

$3$.

**30-second question.** Distance from the $x$-axis?

<details><summary>Answer</summary>

$\sqrt{y^2+z^2}$.

</details>

</details>

📖 [Lesson 1: A direction in space](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1)

---

<a id="2-direction-of-a-line"></a>
## 2. Direction of a line

![2. Direction of a line](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- dr: any multiple of $\vec d=(a,b,c)$. Through two points: $(x_2-x_1,\ y_2-y_1,\ z_2-z_1)$
- dc: $\pm\frac{(a,b,c)}{\sqrt{a^2+b^2+c^2}}$, $\ l^2+m^2+n^2=1$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Direction.

**When does it fail?** dr are not unique: every multiple works.

**Do not mix it up with.** dc: length $1$.

**Small example.** dr $(2,1,2)$: dc?

$\dfrac23,\dfrac13,\dfrac23$.

**30-second question.** Can $(1,1,1)$ be dc?

<details><summary>Answer</summary>

No: sum of squares $3$.

</details>

</details>

📖 [Lesson 1: A direction in space](./00-learn.md#l1) · ✏️ [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) [A8](./02-solved-numericals.md#a8)

---

<a id="3-equations-of-a-line"></a>
## 3. Equations of a line

![3. Equations of a line](./assets/cards/c3.webp)

🎬 **Moving picture.** λ runs, and the point runs along the line.

![Moving picture: line](./assets/anim/line.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Point $A(x_1,y_1,z_1)$, direction $\vec d=(a,b,c)$:
$$\boxed{\vec r=\vec a+\lambda\vec d\qquad\frac{x-x_1}a=\frac{y-y_1}b=\frac{z-z_1}c=\lambda}$$

- a point of the line: $(x_1+\lambda a,\ y_1+\lambda b,\ z_1+\lambda c)$: **always start with it**
- $x,y,z$ must have coefficient $+1$: $\frac{6-z}2=\frac{z-6}{-2}$
- $b=0$: write $y=y_1$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Line equations.

**When does it fail?** First make the coefficients of $x,y,z$ equal to $1$.

**Do not mix it up with.** $\dfrac{6-z}2=\dfrac{z-6}{-2}$.

**Small example.** $\dfrac{x-1}2=\dfrac y3$, $z=4$: direction?

$(2,3,0)$.

**30-second question.** General point?

<details><summary>Answer</summary>

Point $+\thinspace \lambda\cdot$ direction.

</details>

</details>

📖 [Lesson 2: A line is a walk](./00-learn.md#l2) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [M2](./02-solved-numericals.md#m2) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM6](./06-iit-jee.md#jm6)

---

<a id="4-angle-between-lines"></a>
## 4. Angle between lines

![4. Angle between lines](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\cos\theta=\frac{\lvert\vec d_1\cdot\vec d_2\rvert}{d_1d_2}}$$

Right angle: $a_1a_2+b_1b_2+c_1c_2=0$. Parallel: $\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Angle or right angle of lines.

**When does it fail?** Lines give the **acute** angle.

**Do not mix it up with.** Parallel: dr proportional. Right angle: dot $0$.

**Small example.** $(1,0,0)$, $(1,1,0)$?

$45^\circ$.

**30-second question.** Cube, diagonals?

<details><summary>Answer</summary>

$\cos\theta=\dfrac13$.

</details>

</details>

📖 [Lesson 3: Angles between lines](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B6](./02-solved-numericals.md#b6) [M1](./02-solved-numericals.md#m1) [A8](./02-solved-numericals.md#a8) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA4](./06-iit-jee.md#ja4)

---

<a id="5-point-and-line"></a>
## 5. Point and line

![5. Point and line](./assets/cards/c5.webp)

🎬 **Moving picture.** F runs along the line. PF is shortest when it stands at right angles.

![Moving picture: foot](./assets/anim/foot.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. general point $F(\lambda)$ of the line
2. $\overrightarrow{PF}\cdot\vec d=0$: gives $\lambda$: **foot** $F$
3. distance $PF$; **image** $P'=2F-P$

Distance at once: $\frac{\lvert(\vec p-\vec a)\times\vec d\rvert}d$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A point beside a line.

**When does it fail?** The foot is not the image.

**Do not mix it up with.** Same $\lambda$ trick for foot, distance, image.

**Small example.** $F=(1,2,3)$, $P=(0,0,0)$: image?

$(2,4,6)$.

**30-second question.** Distance only?

<details><summary>Answer</summary>

$\dfrac{\lvert\overrightarrow{AP}\times\vec d\rvert}d$.

</details>

</details>

📖 [Lesson 4: The way to a line](./00-learn.md#l4) · ✏️ [B7](./02-solved-numericals.md#b7) [M3](./02-solved-numericals.md#m3) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="6-two-lines-in-space"></a>
## 6. Two lines in space

![6. Two lines in space](./assets/cards/c6.webp)

🎬 **Moving picture.** Two skew lines. The connecting piece is shortest when it is at right angles to both.

![Moving picture: skew](./assets/anim/skew.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{SD=\frac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}}$$

| | $\vec d_1\times\vec d_2$ | SD |
|---|---|---|
| parallel | $\vec0$ | $\frac{\lvert(\vec a_2-\vec a_1)\times\vec d\rvert}d$ |
| meet | $\ne\vec0$ | $0$ |
| **skew** | $\ne\vec0$ | $\gt0$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Two lines in space.

**When does it fail?** Use **two** different letters.

**Do not mix it up with.** Box zero: one plane (meet or parallel).

**Small example.** Parallel lines: formula?

$\dfrac{\lvert(\vec a_2-\vec a_1)\times\vec d\rvert}d$.

**30-second question.** SD $=0$?

<details><summary>Answer</summary>

They meet.

</details>

</details>

📖 [Lesson 5: Two lines that miss each other](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [M12](./02-solved-numericals.md#m12) [A11](./02-solved-numericals.md#a11) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10)

---

<a id="7-planes"></a>
## 7. Planes

![7. Planes](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Known | Equation |
|---|---|
| point, normal $(a,b,c)$ | $a(x-x_1)+b(y-y_1)+c(z-z_1)=0$ |
| normal, distance $p$ from $O$ | $\vec r\cdot\hat n=p$ |
| cuts the axes at $a,b,c$ | $\frac xa+\frac yb+\frac zc=1$ |
| three points | $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$ |

In $ax+by+cz+d=0$ the normal is $(a,b,c)$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A plane is asked.

**When does it fail?** The numbers before $x,y,z$ are the **normal**.

**Do not mix it up with.** Intercepts: $\dfrac xa+\dfrac yb+\dfrac zc=1$.

**Small example.** $z=5$: normal?

$(0,0,1)$.

**30-second question.** At right angles to two planes?

<details><summary>Answer</summary>

Normal $\vec n_1\times\vec n_2$.

</details>

</details>

📖 [Lesson 6: A plane and its arrow](./00-learn.md#l6) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M6](./02-solved-numericals.md#m6) [M11](./02-solved-numericals.md#m11) [M14](./02-solved-numericals.md#m14) [M15](./02-solved-numericals.md#m15) [A6](./02-solved-numericals.md#a6) [A12](./02-solved-numericals.md#a12) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA5](./06-iit-jee.md#ja5) [JA9](./06-iit-jee.md#ja9)

---

<a id="8-angles-with-planes"></a>
## 8. Angles with planes

![8. Angles with planes](./assets/cards/c8.webp)

🎬 **Moving picture.** A line leans over a plane. The angle with the plane and the angle with the normal add up to 90°.

![Moving picture: tilt](./assets/anim/tilt.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{plane, plane: }\cos\theta=\frac{\lvert\vec n_1\cdot\vec n_2\rvert}{n_1n_2}\qquad\text{line, plane: }\sin\theta=\frac{\lvert\vec d\cdot\vec n\rvert}{d\thinspace n}}$$

Line parallel to plane: $\vec d\cdot\vec n=0$. Line at right angles: $\vec d\parallel\vec n$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Angle with a plane.

**When does it fail?** Line and plane: sine, because $\vec n$ stands on the plane.

**Do not mix it up with.** Line parallel to the plane: $\vec d\cdot\vec n=0$.

**Small example.** $\vec d\parallel\vec n$?

$90^\circ$.

**30-second question.** Planes at right angles?

<details><summary>Answer</summary>

$\vec n_1\cdot\vec n_2=0$.

</details>

</details>

📖 [Lesson 7: Leaning](./00-learn.md#l7) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [A9](./02-solved-numericals.md#a9) · 🎓 [JA9](./06-iit-jee.md#ja9)

---

<a id="9-distance-from-a-plane"></a>
## 9. Distance from a plane

![9. Distance from a plane](./assets/cards/c9.webp)

🎬 **Moving picture.** P goes to the foot, and the same way again: that is the image.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac{\lvert ax_1+by_1+cz_1+d\rvert}{\sqrt{a^2+b^2+c^2}}}$$

- parallel planes (first equal $a,b,c$!): $\frac{\lvert d_1-d_2\rvert}{\sqrt{a^2+b^2+c^2}}$
- foot: go $t\thinspace (a,b,c)$ with $t=-\frac{ax_1+by_1+cz_1+d}{a^2+b^2+c^2}$; **image:** go $2t$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Distance from a plane.

**When does it fail?** Bring the equation to "$=0$" first.

**Do not mix it up with.** Parallel planes: make the normals **equal** first.

**Small example.** Origin and $x+2y+2z=9$?

$3$.

**30-second question.** Image: how far?

<details><summary>Answer</summary>

Twice the distance.

</details>

</details>

📖 [Lesson 8: Distance and mirror](./00-learn.md#l8) · ✏️ [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [M9](./02-solved-numericals.md#m9) [A7](./02-solved-numericals.md#a7) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM9](./06-iit-jee.md#jm9)

---

<a id="10-line-meets-plane"></a>
## 10. Line meets plane

![10. Line meets plane](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Put $(x_1+\lambda a,\ldots)$ into the plane: $\lambda$.

- $\vec d\cdot\vec n\ne0$: one point
- $\vec d\cdot\vec n=0$ and point in the plane: the line lies in it
- $\vec d\cdot\vec n=0$, point not in it: parallel

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- A line goes through a plane.

**When does it fail?** $\lambda$ is not the answer, the point is.

**Do not mix it up with.** $\vec d\cdot\vec n=0$: no point or the whole line.

**Small example.** $(\lambda,0,1)$ and $x+z=3$?

$(2,0,1)$.

**30-second question.** Line in the plane?

<details><summary>Answer</summary>

One point in it and $\vec d\cdot\vec n=0$.

</details>

</details>

📖 [Lesson 9: Through the plane](./00-learn.md#l9) · ✏️ [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [M10](./02-solved-numericals.md#m10) [M13](./02-solved-numericals.md#m13) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA7](./06-iit-jee.md#ja7) [JA8](./06-iit-jee.md#ja8)

---

<a id="11-line-from-two-planes"></a>
## 11. Line from two planes

![11. Line from two planes](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Direction $\vec n_1\times\vec n_2$. A point: put $z=0$ (or $x=0$) and solve.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Two planes give a line.

**When does it fail?** $\vec n_1+\vec n_2$ is not the direction.

**Do not mix it up with.** One point: put $z=0$ (or $x=0$).

**Small example.** $x=1$, $y=2$?

Line parallel to the $z$-axis.

**30-second question.** Normals parallel?

<details><summary>Answer</summary>

No line.

</details>

</details>

📖 [Lesson 10: Two planes, one line, many planes](./00-learn.md#l10) · ✏️ [A1](./02-solved-numericals.md#a1) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA6](./06-iit-jee.md#ja6) [JA8](./06-iit-jee.md#ja8)

---

<a id="12-family-of-planes"></a>
## 12. Family of planes

![12. Family of planes](./assets/cards/c12.webp)

🎬 **Moving picture.** λ changes: the plane turns about the common line like a page about the back of a book.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

All planes through the line of $P_1=0$ and $P_2=0$:
$$\boxed{P_1+\lambda P_2=0}$$

One more condition fixes $\lambda$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Plane through a known line.

**When does it fail?** No need to find the line.

**Do not mix it up with.** One extra condition gives $\lambda$.

**Small example.** Through the origin too?

Constant term zero.

**30-second question.** Missing plane?

<details><summary>Answer</summary>

The second one itself.

</details>

</details>

📖 [Lesson 10: Two planes, one line, many planes](./00-learn.md#l10) · ✏️ [A2](./02-solved-numericals.md#a2) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA6](./06-iit-jee.md#ja6) [JA8](./06-iit-jee.md#ja8)

---

<a id="13-bisector-planes"></a>
## 13. Bisector planes

![13. Bisector planes](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\frac{a_1x+b_1y+c_1z+d_1}{n_1}=\pm\frac{a_2x+b_2y+c_2z+d_2}{n_2}$$

Make $d_1,d_2\gt0$. $+$: the angle that contains the origin. $\vec n_1\cdot\vec n_2\gt0$: the origin lies in the **obtuse** angle.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Two planes, equal distances.

**When does it fail?** First make both constants positive.

**Do not mix it up with.** $\vec n_1\cdot\vec n_2\gt0$: plus sign: obtuse.

**Small example.** How many such planes?

Two, at right angles.

**30-second question.** Two points, equal distance?

<details><summary>Answer</summary>

Middle plane.

</details>

</details>

📖 [Lesson 11: The feet and the halves](./00-learn.md#l11) · ✏️ [M15](./02-solved-numericals.md#m15) [A5](./02-solved-numericals.md#a5) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="14-the-common-perpendicular"></a>
## 14. The common perpendicular

![14. The common perpendicular](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Points $P(\lambda)$ on line 1, $Q(\mu)$ on line 2. $\overrightarrow{PQ}\cdot\vec d_1=0$, $\overrightarrow{PQ}\cdot\vec d_2=0$: two equations. Gives the feet, too, not only the length.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- The feet are asked.

**When does it fail?** The SD formula gives no feet.

**Do not mix it up with.** Two equations for $\lambda$, $\mu$.

**Small example.** $\overrightarrow{PQ}\cdot\vec d_1$?

$0$.

**30-second question.** Edge and diagonal of a cube?

<details><summary>Answer</summary>

$\dfrac a{\sqrt2}$.

</details>

</details>

📖 [Lesson 11: The feet and the halves](./00-learn.md#l11) · ✏️ [A3](./02-solved-numericals.md#a3) [A11](./02-solved-numericals.md#a11) [A15](./02-solved-numericals.md#a15) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="15-three-planes"></a>
## 15. Three planes

![15. Three planes](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\Delta=\vec n_1\cdot(\vec n_2\times\vec n_3)$. $\Delta\ne0$: one point. $\Delta=0$: a common line, a prism, or parallel planes.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Three planes.

**When does it fail?** $\Delta=0$: none **or** many.

**Do not mix it up with.** One point: $\Delta\ne0$.

**Small example.** Like pages of a book?

Infinitely many.

**30-second question.** Like a tent?

<details><summary>Answer</summary>

None.

</details>

</details>

📖 [Lesson 12: Three planes](./00-learn.md#l12) · ✏️ [A10](./02-solved-numericals.md#a10)

---

<a id="16-mirror-and-shadow-of-a-line"></a>
## 16. Mirror and shadow of a line

![16. Mirror and shadow of a line](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Mirror the point where it meets the plane (stays) and one more point. Direction: $\vec d'=\vec d-2\frac{\vec d\cdot\vec n}{n^2}\vec n$. Shadow: factor $1$ instead of $2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Mirror or shadow of a line.

**When does it fail?** Look first whether it is parallel.

**Do not mix it up with.** Meets: point stays, mirror a second one.

**Small example.** $\vec d\cdot\vec n=0$: image direction?

The same.

**30-second question.** Shadow direction?

<details><summary>Answer</summary>

$\vec d-\dfrac{\vec d\cdot\vec n}{n^2}\vec n$.

</details>

</details>

📖 [Lesson 13: Mirrors and shadows of lines](./00-learn.md#l13) · ✏️ [A4](./02-solved-numericals.md#a4) [A13](./02-solved-numericals.md#a13) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Points | [B1](./02-solved-numericals.md#b1--distance), [P1](./03-practice.md#p1--from-an-axis), [P2](./03-practice.md#p2--from-a-plane) | [P16](./03-practice.md#p16--ratio) |  |
| Direction | [B2](./02-solved-numericals.md#b2--direction-cosines), [P3](./03-practice.md#p3--possible) | [M1](./02-solved-numericals.md#m1--two-hidden-lines), [P17](./03-practice.md#p17--equal-angles) | [A8](./02-solved-numericals.md#a8--four-diagonals) |
| Line | [B4](./02-solved-numericals.md#b4--write-it), [B5](./02-solved-numericals.md#b5--read-it), [P4](./03-practice.md#p4--two-points), [P5](./03-practice.md#p5--on-the-line) | [M2](./02-solved-numericals.md#m2--points-at-a-distance), [P18](./03-practice.md#p18--hidden-point) |  |
| Angle | [B3](./02-solved-numericals.md#b3--angle), [B6](./02-solved-numericals.md#b6--find-p), [P6](./03-practice.md#p6--right-angle) | [P19](./03-practice.md#p19--angle-of-lines) |  |
| Point and line | [B7](./02-solved-numericals.md#b7--foot), [P7](./03-practice.md#p7--distance-from-a-line) | [M3](./02-solved-numericals.md#m3--mirror-in-a-line), [P20](./03-practice.md#p20--foot-again), [P21](./03-practice.md#p21--its-image) |  |
| Two lines | [B8](./02-solved-numericals.md#b8--shortest-distance), [B9](./02-solved-numericals.md#b9--parallel-lines), [P8](./03-practice.md#p8--axes) | [M4](./02-solved-numericals.md#m4--do-they-meet), [M5](./02-solved-numericals.md#m5--make-them-meet), [M12](./02-solved-numericals.md#m12--in-one-plane), [P22](./03-practice.md#p22--sd), [P23](./03-practice.md#p23--meet) | [A11](./02-solved-numericals.md#a11--diagonal-and-edge), [A15](./02-solved-numericals.md#a15--through-the-origin) |
| Planes | [B10](./02-solved-numericals.md#b10--plane), [B11](./02-solved-numericals.md#b11--intercepts), [P9](./03-practice.md#p9--normal), [P10](./03-practice.md#p10--intercepts), [P11](./03-practice.md#p11--parallel-plane) | [M6](./02-solved-numericals.md#m6--three-points), [M11](./02-solved-numericals.md#m11--right-angles-to-two-planes), [M14](./02-solved-numericals.md#m14--centroid-given), [M15](./02-solved-numericals.md#m15--halving-plane), [P24](./03-practice.md#p24--with-a-line) | [A6](./02-solved-numericals.md#a6--smallest-volume), [A12](./02-solved-numericals.md#a12--farthest-plane), [A14](./02-solved-numericals.md#a14--cut-triangle) |
| Angles | [B12](./02-solved-numericals.md#b12--two-planes), [B13](./02-solved-numericals.md#b13--line-and-plane), [P12](./03-practice.md#p12--perpendicular-planes), [P13](./03-practice.md#p13--line-on-plane) | [P25](./03-practice.md#p25--angle) | [A9](./02-solved-numericals.md#a9--in-space) |
| Distance | [B14](./02-solved-numericals.md#b14--point-and-plane), [B15](./02-solved-numericals.md#b15--parallel-planes), [P14](./03-practice.md#p14--origin) | [M9](./02-solved-numericals.md#m9--mirror-in-a-plane), [P26](./03-practice.md#p26--same-side), [P27](./03-practice.md#p27--two-values) |  |
| Line meets plane | [P15](./03-practice.md#p15--hit) | [M7](./02-solved-numericals.md#m7--through-the-plane), [M8](./02-solved-numericals.md#m8--then-the-distance), [M10](./02-solved-numericals.md#m10--line-in-a-plane), [M13](./02-solved-numericals.md#m13--slanted-distance), [P28](./03-practice.md#p28--in-it), [P29](./03-practice.md#p29--contact-point) |  |
| Line from two planes |  | [P30](./03-practice.md#p30--direction) | [A1](./02-solved-numericals.md#a1--line-from-two-planes), [P31](./03-practice.md#p31--angle-with-an-axis), [P32](./03-practice.md#p32--three-points-in-two-planes) |
| Family |  |  | [A2](./02-solved-numericals.md#a2--family), [A7](./02-solved-numericals.md#a7--jee-classic), [P33](./03-practice.md#p33--through-the-origin), [P34](./03-practice.md#p34--parallel-to-an-axis) |
| Bisectors |  |  | [A5](./02-solved-numericals.md#a5--acute-or-obtuse), [P35](./03-practice.md#p35--bisectors), [P36](./03-practice.md#p36--between-parallels) |
| Common perpendicular |  |  | [A3](./02-solved-numericals.md#a3--feet-of-the-common-perpendicular), [P37](./03-practice.md#p37--common-perpendicular), [P38](./03-practice.md#p38--its-direction) |
| Three planes |  |  | [A10](./02-solved-numericals.md#a10--three-planes), [P39](./03-practice.md#p39--one-point), [P40](./03-practice.md#p40--prism) |
| Mirror, shadow |  |  | [A4](./02-solved-numericals.md#a4--mirrored-line), [A13](./02-solved-numericals.md#a13--shadow), [P41](./03-practice.md#p41--mirror), [P42](./03-practice.md#p42--light), [P43](./03-practice.md#p43--shadow-length), [P44](./03-practice.md#p44--on-a-line), [P45](./03-practice.md#p45--ball) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> Line: point $+\lambda\vec d$. Foot: $\overrightarrow{PF}\cdot\vec d=0$, image $2F-P$. SD: $\frac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}$, zero: they meet. Plane: normal $(a,b,c)$. Line and plane: $\sin$. Distance: put the point in, divide by the length of the normal. Two planes: direction $\vec n_1\times\vec n_2$, family $P_1+\lambda P_2=0$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
