# Conic Sections — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [How to read any equation of degree two](#1-how-to-read-any-equation-of)
2. [Tangent conditions side by side](#2-tangent-conditions-side-by-s)
3. [Points with a parameter](#3-points-with-a-parameter)
4. [The circle behind the ellipse](#4-the-circle-behind-the-ellips)
5. [Perpendicular tangents](#5-perpendicular-tangents)
6. [Greatest and least distances](#6-greatest-and-least-distances)
7. [Focus questions without coordinates](#7-focus-questions-without-coor)
8. [How astronomers use conics](#8-how-astronomers-use-conics)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-how-to-read-any-equation-of"></a>
## 1. How to read any equation of degree two

![1. How to read any equation of degree two](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Is there an $xy$ term? No: go on. (Yes: turn the axes, or look at $h^2-ab$.)
2. Collect $x$ and $y$, complete the squares.
3. Bring it to a right side of $1$ (or to $y^2=4ax$).
4. Move the centre back.

**Test for $ax^2+2hxy+by^2+\dots=0$** (if it is not a pair of lines, a point or empty):

| $h^2-ab$ | Curve |
|---|---|
| $<0$ | ellipse (circle if $a=b$, $h=0$) |
| $=0$ | parabola |
| $>0$ | hyperbola (rectangular if $a+b=0$) |

</details>

---

<a id="2-tangent-conditions-side-by-s"></a>
## 2. Tangent conditions side by side

![2. Tangent conditions side by side](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y=mx+c$ touches

| Curve | if |
|---|---|
| $x^2+y^2=r^2$ | $c^2=r^2(1+m^2)$ |
| $y^2=4ax$ | $c=\dfrac am$ |
| $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ | $c^2=a^2m^2+b^2$ |
| $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ | $c^2=a^2m^2-b^2$ |
| $xy=k$ | $c^2=-4km$ |

**Common tangent of two curves:** write the tangent of the first with $m$, put it into the condition of the second.

> [!TIP]
> All of them come from one idea: put the line in, and the quadratic must have $D=0$.

</details>

---

<a id="3-points-with-a-parameter"></a>
## 3. Points with a parameter

![3. Points with a parameter](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Curve | Point | Chord facts |
|---|---|---|
| $y^2=4ax$ | $(at^2,2at)$ | slope $\dfrac2{t_1+t_2}$ |
| ellipse | $(a\cos\theta,b\sin\theta)$ | $\theta$ is **not** the angle of $OP$ |
| hyperbola | $(a\sec\theta,b\tan\theta)$ | |
| $xy=c^2$ | $\left(ct,\frac ct\right)$ | slope $-\dfrac1{t_1t_2}$ |

**Parabola, special chords:**

- focal chord: $t_1t_2=-1$
- right angle at the vertex: $t_1t_2=-4$; passes through $(4a,0)$
- normal at $t_1$ meets the curve again at $t_2=-t_1-\dfrac2{t_1}$

</details>

---

<a id="4-the-circle-behind-the-ellips"></a>
## 4. The circle behind the ellipse

![4. The circle behind the ellipse](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Squeeze the circle $x^2+y^2=a^2$ in the $y$-direction by the factor $\dfrac ba$ and you get the ellipse. Therefore:

- area of the ellipse $=\pi ab$
- straight lines stay straight, midpoints stay midpoints, tangents stay tangents
- **ratios of areas** stay the same

**Example:** the largest triangle in a circle has $\dfrac{3\sqrt3}4a^2$. In the ellipse: $\dfrac{3\sqrt3}4ab$.

> [!TIP]
> Area questions about ellipses: solve them in the circle, multiply by $\dfrac ba$.

</details>

---

<a id="5-perpendicular-tangents"></a>
## 5. Perpendicular tangents

![5. Perpendicular tangents](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Curve | They meet on |
|---|---|
| $x^2+y^2=r^2$ | $x^2+y^2=2r^2$ |
| $y^2=4ax$ | the directrix $x=-a$ |
| ellipse | $x^2+y^2=a^2+b^2$ |
| hyperbola | $x^2+y^2=a^2-b^2$, only if $a>b$ |

**Why?** Tangents through $(h,k)$ give a quadratic in $m$. Set the product of its roots to $-1$.

> [!NOTE]
> For $b>a$ a hyperbola has no perpendicular tangents at all. For $a=b$ only the pair of asymptotes would do it, and these are not tangents.

</details>

---

<a id="6-greatest-and-least-distances"></a>
## 6. Greatest and least distances

![6. Greatest and least distances](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Point and circle:** $|d-r|$ and $d+r$, through the centre.

**Line and conic:** tangent parallel to the line.

**Point and conic:** the shortest way is a **normal**. For $(h,0)$ and $y^2=4ax$: if $h\le2a$ the vertex is nearest (distance $h$ for $h\ge0$). If $h>2a$ the nearest points have $x=h-2a$.

> [!TIP]
> Two curves: a common normal gives the shortest way. For a curve and a circle take the way to the centre and subtract $r$.

</details>

---

<a id="7-focus-questions-without-coor"></a>
## 7. Focus questions without coordinates

![7. Focus questions without coordinates](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Use only the definition.

- **Ellipse:** $PF_1+PF_2=2a$, $F_1F_2=2ae$. Triangle $PF_1F_2$ has the fixed perimeter $2a+2ae$ and the area $b^2\tan\dfrac\phi2$, $\phi=\angle F_1PF_2$.
- **Hyperbola:** area $b^2\cot\dfrac\phi2$.
- **Parabola:** distance to the focus = distance to the directrix. Least $PA+PS$ for a point $A$ inside: go parallel to the axis to the directrix.

**Check with A7:** $b^2\tan30^\circ=\dfrac{16}{\sqrt3}$. Correct.

</details>

---

<a id="8-how-astronomers-use-conics"></a>
## 8. How astronomers use conics

![8. How astronomers use conics](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Orbits.** Under the gravity of one body every free orbit is a conic with this body in a **focus** (Kepler 1609, Newton 1687).

| Total energy | Orbit |
|---|---|
| negative | ellipse (or circle) |
| zero | parabola |
| positive | hyperbola: comes once and never returns |

**Numbers:** Earth's orbit has $e=0.017$, nearly a circle. Halley's comet has $e=0.967$. The visitor 1I/ʻOumuamua (2017) had $e\approx1.2$: it came from outside the solar system.

**Nearest and farthest point:** $a(1-e)$ and $a(1+e)$.

**Telescope mirrors.** A concave mirror shaped like a parabola collects parallel starlight in its focus. In a Cassegrain telescope a small **hyperbolic** mirror sends the light on to its second focus, behind a hole in the main mirror.

> [!WARNING]
> On the old posters a car headlight, a dish antenna and the Hohmann orbit are called hyperbolas. Headlight and dish are parabolas (or free forms today), and the Hohmann transfer orbit is half of an **ellipse**.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Coefficients of $x^2$ and $y^2$ equal to $1$ before reading the centre.
- [ ] $4a$ is the latus rectum, $a$ the focal length.
- [ ] Ellipse: larger denominator is $a^2$. Hyperbola: positive term is $a^2$.
- [ ] Ellipse $c^2=a^2-b^2$, hyperbola $c^2=a^2+b^2$.
- [ ] Is the point on the curve before you use $T=0$ as a tangent?
- [ ] Normal of a circle: through the centre.
- [ ] Midpoint: $T=S_1$, not $T=0$.
- [ ] Move focus and directrix together with the vertex.
- [ ] $t_1t_2=-1$ for a focal chord.
- [ ] $\theta$ in $(a\cos\theta,b\sin\theta)$ is not the angle of $OP$.

</details>

---

