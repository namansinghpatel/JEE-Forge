# Straight Lines — Concepts

> **Class 11 · Maths · Chapter 6** — points, slope, forms of a line, distances, image, families, bisectors, centres of a triangle, pair of lines, locus
> **Prerequisites:** coordinates, Pythagoras, tangent of an angle, linear equations
> **JEE weightage:** High: one or two direct questions a year in JEE Main, and the basis for circles and conics.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Points: distance, division, area](#1-points-distance-division-are)
2. [Slope](#2-slope)
3. [Angle between two lines](#3-angle-between-two-lines)
4. [The forms of a line](#4-the-forms-of-a-line)
5. [General form](#5-general-form)
6. [Distances](#6-distances)
7. [Foot and mirror image](#7-foot-and-mirror-image)
8. [Lines through one point](#8-lines-through-one-point)
9. [Centres of a triangle](#9-centres-of-a-triangle)

**Advanced (JEE Main & Advanced depth):**

10. [Bisectors of two lines](#10-bisectors-of-two-lines)
11. [Pair of lines](#11-pair-of-lines)
12. [Locus: the path of a point](#12-locus-the-path-of-a-point)
13. [Shortest ways and moved axes](#13-shortest-ways-and-moved-axes)
14. [🔭 Go deeper: which problem trains which idea](#14-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Straight Lines concept map](./assets/cards/c0.webp)

---

<a id="1-points-distance-division-are"></a>
## 1. Points: distance, division, area

![1. Points: distance, division, area](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}}$$

**$P$ divides $AB$ in the ratio $m:n$** (that is $AP:PB$):

| | Point |
|---|---|
| internally | $\left(\dfrac{mx_2+nx_1}{m+n},\ \dfrac{my_2+ny_1}{m+n}\right)$ |
| externally | the same with $-n$ instead of $n$ |
| midpoint | $\left(\dfrac{x_1+x_2}2,\ \dfrac{y_1+y_2}2\right)$ |

**Area of a triangle:** $\dfrac12\bigl|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\bigr|$. Area $0$ means: the points are collinear.

> [!WARNING]
> $m$ belongs to the **far** point: $m$ is multiplied by $B$, $n$ by $A$.

</details>

---

<a id="2-slope"></a>
## 2. Slope

![2. Slope](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{m=\tan\theta=\frac{y_2-y_1}{x_2-x_1}}$$

| Line | Slope |
|---|---|
| horizontal | $0$ |
| vertical | **no** slope |
| rising to the right | positive |
| falling to the right | negative |
| $ax+by+c=0$ | $-\dfrac ab$ |

- Parallel: $m_1=m_2$
- Perpendicular: $m_1m_2=-1$

> [!WARNING]
> A vertical line is $x=k$. It is lost whenever you write $y=mx+c$. Always ask: could the line be vertical?

</details>

---

<a id="3-angle-between-two-lines"></a>
## 3. Angle between two lines

![3. Angle between two lines](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|}$$

gives the **acute** angle. If $1+m_1m_2=0$, the angle is $90^\circ$.

**Example:** slopes $2$ and $\dfrac13$: $\tan\theta=\dfrac{5/3}{5/3}=1$, so $45^\circ$.

> [!TIP]
> Lines that make a given angle with another line: usually **two** solutions. If the equation gives only one $m$, the second line is vertical.

</details>

---

<a id="4-the-forms-of-a-line"></a>
## 4. The forms of a line

![4. The forms of a line](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Form | Equation | Use it when you know |
|---|---|---|
| point and slope | $y-y_1=m(x-x_1)$ | a point and $m$ |
| slope and intercept | $y=mx+c$ | $m$ and the height at $x=0$ |
| two points | $y-y_1=\dfrac{y_2-y_1}{x_2-x_1}(x-x_1)$ | two points |
| intercepts | $\dfrac xa+\dfrac yb=1$ | the cuts on both axes |
| normal | $x\cos\alpha+y\sin\alpha=p$ | the perpendicular from the origin, $p\ge0$ |
| walking | $x=x_1+r\cos\theta,\ y=y_1+r\sin\theta$ | a distance $r$ **along** the line |

> [!TIP]
> The walking form is the quickest for "at a distance of … on the line".

> [!WARNING]
> The intercept form cannot show lines through the origin or parallel to an axis.

</details>

---

<a id="5-general-form"></a>
## 5. General form

![5. General form](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$ax+by+c=0$: the vector $(a,b)$ is **perpendicular** to the line.

- Parallel lines: $ax+by+k=0$
- Perpendicular lines: $bx-ay+k=0$
- Two lines are the same line if all three coefficients are proportional.

**Same side or not?** Put both points into $ax+by+c$. Equal signs: same side. Different signs: different sides.

> [!TIP]
> Normal form: divide by $\sqrt{a^2+b^2}$ and make the right side positive. $3x-4y+10=0\Rightarrow-\dfrac35x+\dfrac45y=2$.

</details>

---

<a id="6-distances"></a>
## 6. Distances

![6. Distances](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{d=\frac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}}$$

is the distance of the point $(x_1,y_1)$ from the line. Between the parallels $ax+by+c_1=0$ and $ax+by+c_2=0$:
$$d=\frac{|c_1-c_2|}{\sqrt{a^2+b^2}}$$

> [!WARNING]
> First make the coefficients of $x$ and $y$ **equal** in both equations. $3x+4y=5$ and $6x+8y=30$: write $3x+4y=15$.

</details>

---

<a id="7-foot-and-mirror-image"></a>
## 7. Foot and mirror image

![7. Foot and mirror image](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

From $(x_1,y_1)$ walk along the normal $(a,b)$:
$$\frac{x-x_1}a=\frac{y-y_1}b=-k\cdot\frac{ax_1+by_1+c}{a^2+b^2}$$

| $k$ | You reach |
|---|---|
| $1$ | the foot of the perpendicular |
| $2$ | the mirror image |

**Quick ones:** in the $x$-axis $(x,-y)$; in the $y$-axis $(-x,y)$; in $y=x$ $(y,x)$; in $y=-x$ $(-y,-x)$.

> [!TIP]
> Check: the midpoint of point and image lies on the line.

</details>

---

<a id="8-lines-through-one-point"></a>
## 8. Lines through one point

![8. Lines through one point](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Concurrent** lines meet in one point. Intersect two of them and test the third.

**Family:** all lines through the intersection of $L_1=0$ and $L_2=0$:
$$\boxed{L_1+\lambda L_2=0}$$

(only $L_2$ itself is missing). One more condition fixes $\lambda$.

**Fixed point:** if a parameter occurs only linearly, collect: $(2x+y-5)+k(x-y-1)=0$. Both brackets must be $0$: the point $(2,1)$.

> [!TIP]
> If the intersection is easy to calculate, calculate it. The family is useful when it has ugly coordinates.

</details>

---

<a id="9-centres-of-a-triangle"></a>
## 9. Centres of a triangle

![9. Centres of a triangle](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Centre | Where | Formula |
|---|---|---|
| centroid $G$ | medians | mean of the corners |
| incentre $I$ | angle bisectors | $\dfrac{aA+bB+cC}{a+b+c}$ |
| circumcentre $O$ | perpendicular bisectors | equal distance from the corners |
| orthocentre $H$ | altitudes | intersect two altitudes |

$a,b,c$ are the sides **opposite** to $A,B,C$.

$H$, $G$, $O$ lie on one line, and $HG:GO=2:1$.

> [!TIP]
> **Right triangle:** $H$ is the corner with the right angle, $O$ is the midpoint of the hypotenuse. **Equilateral:** all four are the same point.

</details>

---

<a id="10-bisectors-of-two-lines"></a>
## 10. Bisectors of two lines

![10. Bisectors of two lines](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Points on a bisector are equally far from both lines:
$$\boxed{\frac{a_1x+b_1y+c_1}{\sqrt{a_1^2+b_1^2}}=\pm\frac{a_2x+b_2y+c_2}{\sqrt{a_2^2+b_2^2}}}$$

The two bisectors are perpendicular to each other.

**Which one?** First make $c_1$ and $c_2$ **both positive** (multiply by $-1$ if needed). Then:

| | $+$ sign | $-$ sign |
|---|---|---|
| contains the origin | yes | no |
| $a_1a_2+b_1b_2>0$ | obtuse angle | acute angle |
| $a_1a_2+b_1b_2<0$ | acute angle | obtuse angle |

> [!TIP]
> Safe check: the angle between one line and a bisector is less than $45^\circ$ for the acute bisector.

</details>

---

<a id="11-pair-of-lines"></a>
## 11. Pair of lines

![11. Pair of lines](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$ax^2+2hxy+by^2=0$ is a pair of lines **through the origin** (real if $h^2\ge ab$). With slopes $m_1,m_2$ and $b\ne0$:
$$m_1+m_2=-\frac{2h}b,\qquad m_1m_2=\frac ab$$
$$\boxed{\tan\theta=\left|\frac{2\sqrt{h^2-ab}}{a+b}\right|}$$

- Perpendicular: $a+b=0$. The same line twice: $h^2=ab$.
- Bisectors: $\dfrac{x^2-y^2}{a-b}=\dfrac{xy}h$

$ax^2+2hxy+by^2+2gx+2fy+c=0$ can be a pair of lines only if
$$abc+2fgh-af^2-bg^2-ch^2=0$$

> [!WARNING]
> The middle coefficient is $2h$. In $6x^2-5xy+y^2$: $h=-\dfrac52$.

</details>

---

<a id="12-locus-the-path-of-a-point"></a>
## 12. Locus: the path of a point

![12. Locus: the path of a point](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Call the moving point $(h,k)$.
2. Write the condition with $h$ and $k$.
3. Remove all other letters.
4. Write $x,y$ instead of $h,k$.

**Example:** a segment of length $6$ slides on the axes. Midpoint $(h,k)$: ends $(2h,0)$ and $(0,2k)$. $4h^2+4k^2=36$: the circle $x^2+y^2=9$.

> [!TIP]
> $PA=PB$: perpendicular bisector. $PA^2-PB^2$ constant: a line perpendicular to $AB$. $PA^2+PB^2$ constant: a circle around the midpoint.

> [!WARNING]
> The path may be only a **part** of the curve. Check the limits.

</details>

---

<a id="13-shortest-ways-and-moved-axes"></a>
## 13. Shortest ways and moved axes

![13. Shortest ways and moved axes](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Mirror trick:** least $PA+PB$ with $P$ on a line, $A$ and $B$ on the **same** side: reflect $A$, join $A'$ and $B$. A light ray does the same.

**Greatest $|PA-PB|$** (same side): $P$ on the line $AB$, value $AB$.

**Moving the origin** to $(h,k)$: $x=X+h$, $y=Y+k$.

**Turning the axes** by $\theta$: $x=X\cos\theta-Y\sin\theta$, $y=X\sin\theta+Y\cos\theta$.

> [!WARNING]
> New origin at $(1,-2)$: $x=X+1$, not $X-1$. Test: the new origin has $X=0$, and there $x=1$.

</details>

---

<a id="14-go-deeper-which-problem-trai"></a>
## 14. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Points and area | [B1](./02-solved-numericals.md#b1--distance-and-midpoint), [B2](./02-solved-numericals.md#b2--dividing-a-segment), [B3](./02-solved-numericals.md#b3--area-of-a-triangle) | [M14](./02-solved-numericals.md#m14--parallelogram) | [A14](./02-solved-numericals.md#a14--integer-coordinates), [P44](./03-practice.md#p44--area-by-coordinates) |
| Slope and forms | [B4](./02-solved-numericals.md#b4--slope), [B5](./02-solved-numericals.md#b5--point-and-slope), [B7](./02-solved-numericals.md#b7--intercepts) | [M3](./02-solved-numericals.md#m3--equal-intercepts), [M4](./02-solved-numericals.md#m4--triangle-with-the-axes) | [A2](./02-solved-numericals.md#a2--least-area), [A11](./02-solved-numericals.md#a11--fixed-distance) |
| Angle | [P13](./03-practice.md#p13--angle-of-a-line) | [M1](./02-solved-numericals.md#m1--angle-between-lines), [P16](./03-practice.md#p16--angle-of-45-degrees) | [A13](./02-solved-numericals.md#a13--rotated-line) |
| Distance | [B10](./02-solved-numericals.md#b10--distance-from-a-point), [B11](./02-solved-numericals.md#b11--parallel-lines) | [M13](./02-solved-numericals.md#m13--points-on-a-line-at-a-distance), [P25](./03-practice.md#p25--parallels-at-a-distance) | [A15](./02-solved-numericals.md#a15--square-from-the-origin) |
| Foot and image | [P18](./03-practice.md#p18--image-in-a-line) | [M2](./02-solved-numericals.md#m2--foot-of-the-perpendicular), [P19](./03-practice.md#p19--image-again) | [A1](./02-solved-numericals.md#a1--shortest-way-with-a-mirror), [A10](./02-solved-numericals.md#a10--greatest-difference) |
| Families | [B13](./02-solved-numericals.md#b13--intersection) | [M5](./02-solved-numericals.md#m5--family-of-lines), [M6](./02-solved-numericals.md#m6--concurrent-lines) | [A3](./02-solved-numericals.md#a3--always-through-one-point), [P31](./03-practice.md#p31--fixed-point) |
| Centres | [B14](./02-solved-numericals.md#b14--centroid) | [M7](./02-solved-numericals.md#m7--median-altitude), [M8](./02-solved-numericals.md#m8--orthocentre), [M9](./02-solved-numericals.md#m9--circumcentre) | [A7](./02-solved-numericals.md#a7--matching-centres), [A8](./02-solved-numericals.md#a8--triangle-from-two-altitudes), [P42](./03-practice.md#p42--euler-line) |
| Bisectors | [P28](./03-practice.md#p28--incentre) | [M10](./02-solved-numericals.md#m10--bisectors) | [A6](./02-solved-numericals.md#a6--which-bisector) |
| Pair of lines | [P37](./03-practice.md#p37--pair-of-lines-angle), [P38](./03-practice.md#p38--pair-of-lines-equal) | [P39](./03-practice.md#p39--two-parallel-lines) | [A5](./02-solved-numericals.md#a5--pair-of-lines), [A9](./02-solved-numericals.md#a9--joint-equation) |
| Locus | [P20](./03-practice.md#p20--equal-distance) | [M12](./02-solved-numericals.md#m12--locus), [P40](./03-practice.md#p40--moving-ladder) | [A12](./02-solved-numericals.md#a12--sum-of-the-squares-of-distances) |
| Moved axes | [P29](./03-practice.md#p29--shifting) | [M15](./02-solved-numericals.md#m15--shifted-origin) | [A13](./02-solved-numericals.md#a13--rotated-line) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c15.webp)

> A line is a point and a direction. The vector $(a,b)$ stands perpendicular on $ax+by+c=0$; this gives distance, foot and image. $L_1+\lambda L_2=0$ are all lines through one point. Bisector: equal distances. For a shortest way reflect a point. For a locus write the condition for $(h,k)$. Never forget the vertical line.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
