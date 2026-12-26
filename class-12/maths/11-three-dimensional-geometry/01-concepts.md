# Three-Dimensional Geometry — Concepts

> **Class 12 · Maths · Chapter 11** — direction cosines, lines in space, angles, foot and image, skew lines and their shortest distance, planes, distances and intersections, families and bisectors of planes
> **Prerequisites:** vectors with dot, cross and box product (Chapter 10), coordinates in space (Class 11, Ch 12)
> **JEE weightage:** Very high: one or two questions in every JEE Main paper. **Lines** (shortest distance, foot, image) come in Main and Advanced. **Planes** are in the JEE Advanced syllabus; in the newer JEE Main and CBSE syllabus they are cut: check the official list of his year.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

<a id="1-points"></a>
## 1. Points

![1. Points](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2},\qquad P=\left(\frac{mx_2+nx_1}{m+n},\ldots\right)$$

Distance of $(x,y,z)$ from the x-axis: $\sqrt{y^2+z^2}$; from the xy-plane: $\lvert z\rvert$.

</details>

---

<a id="2-direction-of-a-line"></a>
## 2. Direction of a line

![2. Direction of a line](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- dr: any multiple of $\vec d=(a,b,c)$. Through two points: $(x_2-x_1,\ y_2-y_1,\ z_2-z_1)$
- dc: $\pm\frac{(a,b,c)}{\sqrt{a^2+b^2+c^2}}$, $\ l^2+m^2+n^2=1$

</details>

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

---

<a id="4-angle-between-lines"></a>
## 4. Angle between lines

![4. Angle between lines](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\cos\theta=\frac{\lvert\vec d_1\cdot\vec d_2\rvert}{d_1d_2}}$$

Right angle: $a_1a_2+b_1b_2+c_1c_2=0$. Parallel: $\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$.

</details>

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

---

<a id="11-line-from-two-planes"></a>
## 11. Line from two planes

![11. Line from two planes](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Direction $\vec n_1\times\vec n_2$. A point: put $z=0$ (or $x=0$) and solve.

</details>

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

---

<a id="13-bisector-planes"></a>
## 13. Bisector planes

![13. Bisector planes](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\frac{a_1x+b_1y+c_1z+d_1}{n_1}=\pm\frac{a_2x+b_2y+c_2z+d_2}{n_2}$$

Make $d_1,d_2\gt0$. $+$: the angle that contains the origin. $\vec n_1\cdot\vec n_2\gt0$: the origin lies in the **obtuse** angle.

</details>

---

<a id="14-the-common-perpendicular"></a>
## 14. The common perpendicular

![14. The common perpendicular](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Points $P(\lambda)$ on line 1, $Q(\mu)$ on line 2. $\overrightarrow{PQ}\cdot\vec d_1=0$, $\overrightarrow{PQ}\cdot\vec d_2=0$: two equations. Gives the feet, too, not only the length.

</details>

---

<a id="15-three-planes"></a>
## 15. Three planes

![15. Three planes](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\Delta=\vec n_1\cdot(\vec n_2\times\vec n_3)$. $\Delta\ne0$: one point. $\Delta=0$: a common line, a prism, or parallel planes.

</details>

---

<a id="16-mirror-and-shadow-of-a-line"></a>
## 16. Mirror and shadow of a line

![16. Mirror and shadow of a line](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Mirror the point where it meets the plane (stays) and one more point. Direction: $\vec d'=\vec d-2\frac{\vec d\cdot\vec n}{n^2}\vec n$. Shadow: factor $1$ instead of $2$.

</details>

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
