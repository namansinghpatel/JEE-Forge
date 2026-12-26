# Conic Sections — Concepts

> **Class 11 · Maths · Chapter 7** — circle, parabola, ellipse, hyperbola: equations, focus, tangents, chords, families
> **Prerequisites:** straight lines (distance of a point from a line), completing the square, quadratic equations
> **JEE weightage:** Very high: two or three questions a year in JEE Main, and regularly several marks in JEE Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [One family: slicing a cone](#1-one-family-slicing-a-cone)
2. [The circle](#2-the-circle)
3. [Circle and line](#3-circle-and-line)
4. [Two circles](#4-two-circles)
5. [The parabola](#5-the-parabola)
6. [Tangent and normal of the parabola](#6-tangent-and-normal-of-the-pa)
7. [The ellipse](#7-the-ellipse)
8. [Tangents of the ellipse](#8-tangents-of-the-ellipse)
9. [The hyperbola](#9-the-hyperbola)
10. [Tangents of the hyperbola](#10-tangents-of-the-hyperbola)

**Advanced (JEE Main & Advanced depth):**

11. [One rule for all conics: T, S₁](#11-one-rule-for-all-conics-t-s)
12. [Families of circles](#12-families-of-circles)
13. [Focal chords and reflection](#13-focal-chords-and-reflection)
14. [Normals and moved axes](#14-normals-and-moved-axes)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Conic Sections concept map](./assets/cards/c0.webp)

---

<a id="1-one-family-slicing-a-cone"></a>
## 1. One family: slicing a cone

![1. One family: slicing a cone](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$P$ moves so that its distance from a fixed point $S$ (**focus**) is $e$ times its distance from a fixed line (**directrix**):
$$\boxed{PS=e\cdot PM}$$

| $e$ | Curve | Squares in the equation |
|---|---|---|
| $0$ (limit) | circle | equal coefficients, no $xy$ |
| $0<e<1$ | ellipse | equal signs |
| $1$ | parabola | only one square |
| $e>1$ | hyperbola | different signs |

> [!TIP]
> First look at the squares, then complete the squares, then name the parts.

> [!WARNING]
> A parabola is **not** a special ellipse, and a hyperbola is not one either. They are different members of one family.

</details>

---

<a id="2-the-circle"></a>
## 2. The circle

![2. The circle](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{(x-h)^2+(y-k)^2=r^2}$$

**General form** $x^2+y^2+2gx+2fy+c=0$: centre $(-g,-f)$, $r=\sqrt{g^2+f^2-c}$. It is real only if $g^2+f^2-c>0$ (for $0$: a point).

| Given | Equation |
|---|---|
| ends $A$, $B$ of a diameter | $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$ |
| point on the circle, parameter | $x=h+r\cos\theta,\ y=k+r\sin\theta$ |
| touches the $x$-axis | $r=\lvert k\rvert$, that is $g^2=c$ |
| touches the $y$-axis | $r=\lvert h\rvert$, that is $f^2=c$ |
| three points | put them in, solve for $g,f,c$ |

**Point:** $S_1<0$ inside, $S_1=0$ on it, $S_1>0$ outside.

> [!WARNING]
> Divide first, so that $x^2$ and $y^2$ have the coefficient $1$.

</details>

---

<a id="3-circle-and-line"></a>
## 3. Circle and line

![3. Circle and line](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Let $d$ be the distance of the centre from the line.

| | |
|---|---|
| $d>r$ | no meeting point |
| $d=r$ | **tangent** |
| $d<r$ | chord of length $2\sqrt{r^2-d^2}$ |

- Tangent at $(x_1,y_1)$ of $x^2+y^2=r^2$: $xx_1+yy_1=r^2$. In general: $T=0$.
- Tangent with slope $m$: $y=mx\pm r\sqrt{1+m^2}$
- Length of the tangent from outside: $\sqrt{S_1}$
- **Normal** = line through the **centre** and the point.

> [!WARNING]
> The old poster says that a line is a normal if its distance from the centre is $r$. That is wrong. A normal passes **through** the centre: $ah+bk+c=0$.

</details>

---

<a id="4-two-circles"></a>
## 4. Two circles

![4. Two circles](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$d$ = distance of the centres.

| Condition | Position | Common tangents |
|---|---|---|
| $d>r_1+r_2$ | apart | $4$ |
| $d=r_1+r_2$ | touch from outside | $3$ |
| $\lvert r_1-r_2\rvert<d<r_1+r_2$ | cut in two points | $2$ |
| $d=\lvert r_1-r_2\rvert$ ($r_1\ne r_2$) | touch from inside | $1$ |
| $d<\lvert r_1-r_2\rvert$ | one inside the other | $0$ |

**Lengths:** direct common tangent $\sqrt{d^2-(r_1-r_2)^2}$, transverse $\sqrt{d^2-(r_1+r_2)^2}$.

> [!TIP]
> Circles touching from outside: direct tangent $=2\sqrt{r_1r_2}$.

</details>

---

<a id="5-the-parabola"></a>
## 5. The parabola

![5. The parabola](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{y^2=4ax}$$

| Equation ($a>0$) | Opens | Focus | Directrix |
|---|---|---|---|
| $y^2=4ax$ | right | $(a,0)$ | $x=-a$ |
| $y^2=-4ax$ | left | $(-a,0)$ | $x=a$ |
| $x^2=4ay$ | up | $(0,a)$ | $y=-a$ |
| $x^2=-4ay$ | down | $(0,-a)$ | $y=a$ |

- Latus rectum $4a$, ends $(a,\pm2a)$
- Focal distance of $(x_1,y_1)$: $x_1+a$
- Point with parameter: $(at^2,2at)$

**Moved:** $(y-k)^2=4a(x-h)$ has vertex $(h,k)$. Move everything by $(h,k)$.

> [!TIP]
> The variable with the square is **not** the axis. $y^2$: axis along $x$.

</details>

---

<a id="6-tangent-and-normal-of-the-pa"></a>
## 6. Tangent and normal of the parabola

![6. Tangent and normal of the parabola](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $y^2=4ax$:

| | Tangent | Normal |
|---|---|---|
| at $(x_1,y_1)$ | $yy_1=2a(x+x_1)$ | slope $-\dfrac{y_1}{2a}$ |
| at $t$ | $ty=x+at^2$ | $y=-tx+2at+at^3$ |
| with slope $m$ | $y=mx+\dfrac am$ | $y=mx-2am-am^3$ |

- Contact for slope $m$: $\left(\dfrac a{m^2},\dfrac{2a}m\right)$
- Tangents at $t_1,t_2$ meet in $\bigl(at_1t_2,\ a(t_1+t_2)\bigr)$

> [!TIP]
> Shortest distance from a parabola to a line: find the tangent parallel to the line.

> [!WARNING]
> $y=mx+c$ touches $y^2=4ax$ only if $c=\dfrac am$. For $x^2=4ay$ the condition is $c=-am^2$.

</details>

---

<a id="7-the-ellipse"></a>
## 7. The ellipse

![7. The ellipse](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\quad a>b,\quad b^2=a^2(1-e^2)}$$

| Part | Value |
|---|---|
| foci | $(\pm ae,0)$, $c=ae=\sqrt{a^2-b^2}$ |
| directrices | $x=\pm\dfrac ae$ |
| latus rectum | $\dfrac{2b^2}a$ |
| focal distances of $(x_1,y_1)$ | $a\mp ex_1$ |
| parameter | $(a\cos\theta,b\sin\theta)$ |

$$PF_1+PF_2=2a$$

If the larger number is under $y^2$, the ellipse stands upright: foci $(0,\pm c)$.

> [!WARNING]
> $a$ is always the **larger** half axis. Compare the denominators first.

</details>

---

<a id="8-tangents-of-the-ellipse"></a>
## 8. Tangents of the ellipse

![8. Tangents of the ellipse](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Equation |
|---|---|
| at $(x_1,y_1)$ | $\dfrac{xx_1}{a^2}+\dfrac{yy_1}{b^2}=1$ |
| at $\theta$ | $\dfrac{x\cos\theta}a+\dfrac{y\sin\theta}b=1$ |
| with slope $m$ | $y=mx\pm\sqrt{a^2m^2+b^2}$ |
| normal at $(x_1,y_1)$ | $\dfrac{a^2x}{x_1}-\dfrac{b^2y}{y_1}=a^2-b^2$ |

- **Director circle** (perpendicular tangents meet here): $x^2+y^2=a^2+b^2$
- Product of the distances of the foci from any tangent: $b^2$
- The tangent makes equal angles with the two focal distances.

> [!TIP]
> Greatest area, greatest distance: use $(a\cos\theta,b\sin\theta)$. One variable is enough.

</details>

---

<a id="9-the-hyperbola"></a>
## 9. The hyperbola

![9. The hyperbola](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\quad b^2=a^2(e^2-1),\quad c^2=a^2+b^2}$$

| Part | Value |
|---|---|
| foci | $(\pm ae,0)$ |
| directrices | $x=\pm\dfrac ae$ |
| latus rectum | $\dfrac{2b^2}a$, ends $\left(\pm c,\pm\dfrac{b^2}a\right)$ |
| asymptotes | $y=\pm\dfrac bax$ |
| parameter | $(a\sec\theta,b\tan\theta)$ |

$$|PF_1-PF_2|=2a$$

$\dfrac{y^2}{a^2}-\dfrac{x^2}{b^2}=1$ opens up and down: foci $(0,\pm c)$, asymptotes $y=\pm\dfrac abx$.

> [!WARNING]
> In the hyperbola $a$ belongs to the **positive** term. It may be smaller than $b$. And $c^2=a^2+b^2$, so $b^2=c^2-a^2$.

</details>

---

<a id="10-tangents-of-the-hyperbola"></a>
## 10. Tangents of the hyperbola

![10. Tangents of the hyperbola](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Equation |
|---|---|
| at $(x_1,y_1)$ | $\dfrac{xx_1}{a^2}-\dfrac{yy_1}{b^2}=1$ |
| with slope $m$ | $y=mx\pm\sqrt{a^2m^2-b^2}$, needs $a^2m^2>b^2$ |
| normal at $(x_1,y_1)$ | $\dfrac{a^2x}{x_1}+\dfrac{b^2y}{y_1}=a^2+b^2$ |

**Rectangular hyperbola:** $a=b$, $e=\sqrt2$, asymptotes perpendicular. Turned by $45^\circ$ it is $xy=c^2$:

- point $\left(ct,\dfrac ct\right)$, tangent $\dfrac x{x_1}+\dfrac y{y_1}=2$
- triangle between tangent and asymptotes: area $2c^2$, always

> [!TIP]
> From ellipse to hyperbola: replace $b^2$ by $-b^2$. Then most formulas are right.

</details>

---

<a id="11-one-rule-for-all-conics-t-s"></a>
## 11. One rule for all conics: T, S₁

![11. One rule for all conics: T, S₁](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For **every** conic $S=0$ and a point $(x_1,y_1)$:

| Equation | Meaning | Point |
|---|---|---|
| $T=0$ | tangent | on the curve |
| $T=0$ | chord of contact | outside |
| $T=S_1$ | chord with this **midpoint** | inside |
| $T^2=S\thinspace S_1$ | both tangents together | outside |

**Example:** $x^2+y^2=25$, midpoint $(2,1)$: $2x+y-25=5-25$, so $2x+y=5$.

> [!IMPORTANT]
> The same equation $T=0$ has two meanings. Check first where the point is.

</details>

---

<a id="12-families-of-circles"></a>
## 12. Families of circles

![12. Families of circles](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Circles | Equation |
|---|---|
| through the meeting points of $S=0$ and $L=0$ | $S+\lambda L=0$ |
| through the meeting points of $S=0$ and $S'=0$ | $S+\lambda S'=0$, $\lambda\ne-1$ |
| touching the line $L=0$ at $(x_1,y_1)$ | $(x-x_1)^2+(y-y_1)^2+\lambda L=0$ |

**Radical axis:** $S-S'=0$ (coefficients of $x^2$ equal to $1$). Points with equally long tangents. It is perpendicular to the line of centres. If the circles cut, it is the common chord.

**Cutting at right angles:** $2g_1g_2+2f_1f_2=c_1+c_2$, because $d^2=r_1^2+r_2^2$.

> [!TIP]
> Smallest circle through two points: they are the ends of a diameter.

</details>

---

<a id="13-focal-chords-and-reflection"></a>
## 13. Focal chords and reflection

![13. Focal chords and reflection](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Parabola** $y^2=4ax$, ends $t_1,t_2$ of a chord through the focus:
$$\boxed{t_1t_2=-1}$$

- Length $a\left(t+\dfrac1t\right)^2=\dfrac{4a}{\sin^2\theta}$ ($\theta$ = angle with the axis). The shortest is the latus rectum.
- $\dfrac1{SP}+\dfrac1{SQ}=\dfrac1a$
- Tangents at the ends are perpendicular and meet on the directrix.
- The circle on a focal chord as diameter touches the directrix.

**Reflection:**

| Mirror | A ray … | goes … |
|---|---|---|
| parabola | parallel to the axis | through the focus |
| ellipse | from one focus | through the other focus |
| hyperbola | aimed at one focus | through the other focus |

> [!WARNING]
> At a hyperbola a ray **from** one focus is reflected so that it seems to **come from** the other. It does not go there.

</details>

---

<a id="14-normals-and-moved-axes"></a>
## 14. Normals and moved axes

![14. Normals and moved axes](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Three normals.** Through $(h,k)$ pass the normals of $y^2=4ax$ with $am^3+(2a-h)m+k=0$. So at most three, and
$$m_1+m_2+m_3=0$$

Their feet have $y$-values with sum $0$. From a point $(h,0)$ three different normals exist only for $h>2a$.

**Moving the curve** by $(h,k)$: replace $x$ by $x-h$ and $y$ by $y-k$.

**Turning the axes** by $\theta$: $x=X\cos\theta-Y\sin\theta$, $y=X\sin\theta+Y\cos\theta$. To remove the $xy$ term of $ax^2+2hxy+by^2+\dots$: $\tan2\theta=\dfrac{2h}{a-b}$.

> [!WARNING]
> Turning does not change the shape: $e$ stays the same. $x^2-y^2=1$ turned by $45^\circ$ is $XY=-\dfrac12$, still rectangular.

</details>

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Which conic, parts | [B10](./02-solved-numericals.md#b10--which-conic), [B5](./02-solved-numericals.md#b5--parabola-parts), [B7](./02-solved-numericals.md#b7--ellipse-parts), [B9](./02-solved-numericals.md#b9--hyperbola-parts) | [M5](./02-solved-numericals.md#m5--moved-parabola), [M8](./02-solved-numericals.md#m8--upright-ellipse) | [A9](./02-solved-numericals.md#a9--matching-equations), [P34](./03-practice.md#p34--which-are-true) |
| Circle equation | [B1](./02-solved-numericals.md#b1--centre-and-radius), [B2](./02-solved-numericals.md#b2--circle-from-centre), [B3](./02-solved-numericals.md#b3--diameter-given) | [M1](./02-solved-numericals.md#m1--circle-through-three-points), [M13](./02-solved-numericals.md#m13--circle-touching-the-axes) | [A12](./02-solved-numericals.md#a12--two-points-and-a-tangent-line) |
| Circle and line | [B12](./02-solved-numericals.md#b12--does-the-line-touch), [B15](./02-solved-numericals.md#b15--length-of-the-tangent) | [M2](./02-solved-numericals.md#m2--chord-length), [M3](./02-solved-numericals.md#m3--tangents-from-a-point) | [A1](./02-solved-numericals.md#a1--circle-and-its-tangents) |
| Two circles | [P18](./03-practice.md#p18--position-of-circles) | [M4](./02-solved-numericals.md#m4--two-circles), [P27](./03-practice.md#p27--radical-axis) | [A2](./02-solved-numericals.md#a2--common-chord), [A11](./02-solved-numericals.md#a11--circle-that-cuts-at-right-angles) |
| Parabola tangent | [P15](./03-practice.md#p15--tangent) | [M6](./02-solved-numericals.md#m6--tangent-with-a-given-slope) | [A3](./02-solved-numericals.md#a3--least-distance-to-a-parabola), [A13](./02-solved-numericals.md#a13--common-tangent) |
| Focal chord, normals | [B13](./02-solved-numericals.md#b13--point-on-the-parabola) | [M7](./02-solved-numericals.md#m7--focal-chord), [P33](./03-practice.md#p33--focal-chord-length) | [A4](./02-solved-numericals.md#a4--statements-about-a-focal-chord), [A5](./02-solved-numericals.md#a5--normals-from-a-point) |
| Ellipse | [B8](./02-solved-numericals.md#b8--sum-of-distances), [B14](./02-solved-numericals.md#b14--ellipse-from-data) | [M9](./02-solved-numericals.md#m9--tangent-to-an-ellipse), [M12](./02-solved-numericals.md#m12--director-circle), [M15](./02-solved-numericals.md#m15--eccentricity-from-the-latus-rectum) | [A6](./02-solved-numericals.md#a6--rectangle-in-an-ellipse), [A7](./02-solved-numericals.md#a7--triangle-with-the-foci), [A10](./02-solved-numericals.md#a10--right-angle-at-the-centre) |
| Hyperbola | [B9](./02-solved-numericals.md#b9--hyperbola-parts), [P14](./03-practice.md#p14--difference-of-distances) | [M10](./02-solved-numericals.md#m10--hyperbola-from-data), [M11](./02-solved-numericals.md#m11--tangent-to-a-hyperbola) | [A8](./02-solved-numericals.md#a8--rectangular-hyperbola), [A14](./02-solved-numericals.md#a14--hyperbola-and-foci) |
| Chords with midpoint | [P39](./03-practice.md#p39--midpoint-chord-of-a-parabola) | [M14](./02-solved-numericals.md#m14--midpoint-of-a-chord) | [A15](./02-solved-numericals.md#a15--midpoints-of-parallel-chords) |
| Common tangents | [P18](./03-practice.md#p18--position-of-circles) | [P32](./03-practice.md#p32--common-tangent-length) | [A13](./02-solved-numericals.md#a13--common-tangent) |
| Moved conics | [P20](./03-practice.md#p20--moved-parabola), [P22](./03-practice.md#p22--moved-ellipse) | [M5](./02-solved-numericals.md#m5--moved-parabola) | [P43](./03-practice.md#p43--normal-of-an-ellipse) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $PS=e\cdot PM$ makes all conics. Circle: compare the distance from the centre with $r$. Parabola $y^2=4ax$: focus $(a,0)$. Ellipse: sum of the focal distances $2a$, $c^2=a^2-b^2$. Hyperbola: difference $2a$, $c^2=a^2+b^2$. Tangent or chord of contact: $T=0$. Chord with a known midpoint: $T=S_1$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
