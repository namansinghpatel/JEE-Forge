# Straight Lines — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [One vector that explains the chapter](#1-one-vector-that-explains-the)
2. [Which form saves time?](#2-which-form-saves-time)
3. [The intersection with a slanted distance](#3-the-intersection-with-a-slan)
4. [Triangles from two altitudes, medians or bisectors](#4-triangles-from-two-altitudes)
5. [Useful facts about the centres](#5-useful-facts-about-the-centr)
6. [Making a curve homogeneous](#6-making-a-curve-homogeneous)
7. [Shapes from modulus equations](#7-shapes-from-modulus-equation)
8. [Path or part of a path?](#8-path-or-part-of-a-path)
9. [How astronomers use straight lines](#9-how-astronomers-use-straight)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-one-vector-that-explains-the"></a>
## 1. One vector that explains the chapter

![1. One vector that explains the chapter](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Why is $(a,b)$ perpendicular to $ax+by+c=0$? For two points $P,Q$ on the line: $a(x_Q-x_P)+b(y_Q-y_P)=0$. This is a dot product equal to $0$.

Now everything follows:

- **Distance:** the shadow (projection) of a way to the line on the unit normal: $\dfrac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}$
- **Foot:** go this distance back along the normal.
- **Image:** go twice as far.
- **Sign:** $ax+by+c$ grows in the direction of $(a,b)$. So its sign tells the side.

> [!TIP]
> $\dfrac{ax_1+by_1+c}{\sqrt{a^2+b^2}}$ without the bars is a distance **with a sign**.

</details>

---

<a id="2-which-form-saves-time"></a>
## 2. Which form saves time?

![2. Which form saves time?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The question says | Start with |
|---|---|
| area with the axes, intercepts | $\dfrac xa+\dfrac yb=1$ |
| "at a distance … from the point, on the line" | walking form |
| distance from the origin given | $x\cos\alpha+y\sin\alpha=p$ |
| tangent-like condition, distance from a point | $y=mx+c$, and check the vertical line |
| through the intersection of two lines | $L_1+\lambda L_2=0$ |
| parallel or perpendicular to a given line | copy the coefficients |

</details>

---

<a id="3-the-intersection-with-a-slan"></a>
## 3. The intersection with a slanted distance

![3. The intersection with a slanted distance](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

How far is it from $(1,2)$ to the line $x+y=9$, **measured in the direction** $\theta$ with $\tan\theta=\dfrac34$?

Walk: $x=1+\dfrac45r$, $y=2+\dfrac35r$. Put it in: $3+\dfrac75r=9$, so $r=\dfrac{30}7$.

> [!TIP]
> One linear equation for $r$. No intersection point, no distance formula.

</details>

---

<a id="4-triangles-from-two-altitudes"></a>
## 4. Triangles from two altitudes, medians or bisectors

![4. Triangles from two altitudes, medians or bisectors](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Given with corner $A$ | Idea |
|---|---|
| altitudes from $B$ and $C$ | $AC\perp$ altitude from $B$, $AB\perp$ altitude from $C$ |
| medians from $B$ and $C$ | midpoint of $AC$ lies on the median from $B$; or use $G$ |
| angle bisectors from $B$ and $C$ | the images of $A$ in both bisectors lie on $BC$ |
| perpendicular bisectors of $AB$ and $AC$ | $B$ and $C$ are the images of $A$ |

> [!IMPORTANT]
> The bisector case is the nicest: reflect $A$ twice, join the images, and you have the side $BC$.

</details>

---

<a id="5-useful-facts-about-the-centr"></a>
## 5. Useful facts about the centres

![5. Useful facts about the centres](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $\overrightarrow{OH}=3\thinspace \overrightarrow{OG}$. With the circumcentre as origin: $H=A+B+C$.
- The image of $H$ in any side lies on the circumcircle.
- If all corners have rational coordinates, then $G$, $O$, $H$ do too. $I$ may not.
- So an **equilateral** triangle never has three corners with integer coordinates.

> [!NOTE]
> Why? Its area is $\dfrac{\sqrt3}4s^2$ with $s^2$ an integer: irrational. The area formula with integer coordinates gives a rational number.

</details>

---

<a id="6-making-a-curve-homogeneous"></a>
## 6. Making a curve homogeneous

![6. Making a curve homogeneous](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The line $lx+my=1$ meets a curve of degree $2$ in $A$ and $B$. The lines $OA$ and $OB$ together:

1. Terms of degree $2$: leave them.
2. Terms of degree $1$: multiply by $(lx+my)$.
3. Constant: multiply by $(lx+my)^2$.

Now every term has degree $2$: a pair of lines through $O$. "$\angle AOB=90^\circ$" is: coefficient of $x^2$ $+$ coefficient of $y^2$ $=0$.

> [!TIP]
> You multiply by $1$, only written in another way. See [A9](./02-solved-numericals.md#a9--joint-equation).

</details>

---

<a id="7-shapes-from-modulus-equation"></a>
## 7. Shapes from modulus equations

![7. Shapes from modulus equations](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Equation | Figure | Area |
|---|---|---|
| $\lvert x\rvert+\lvert y\rvert=k$ | square, corners on the axes | $2k^2$ |
| $\lvert ax\rvert+\lvert by\rvert=k$ | rhombus | $\dfrac{2k^2}{\lvert ab\rvert}$ |
| $\max(\lvert x\rvert,\lvert y\rvert)=k$ | square, sides parallel to the axes | $4k^2$ |

> [!TIP]
> Draw only the first quadrant ($x+y=k$) and mirror it.

</details>

---

<a id="8-path-or-part-of-a-path"></a>
## 8. Path or part of a path?

![8. Path or part of a path?](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A point with $PA+PB=AB$ is on the **segment** $AB$, not on the whole line.

$|PA-PB|=AB$ gives the line **without** the open segment.

A sliding ladder ($x\ge0$, $y\ge0$) gives only a quarter circle for its midpoint.

> [!WARNING]
> After removing a parameter, ask which values the parameter could take.

</details>

---

<a id="9-how-astronomers-use-straight"></a>
## 9. How astronomers use straight lines

![9. How astronomers use straight lines](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Finding a comet.** Photos from different times show a moving dot among fixed stars. For a short time its path on the picture is nearly a straight line. Two photos give the line, a third one tests it: are the three points collinear?

**Where will it be?** The walking form with constant speed tells where to point the telescope next.

**The meteor shower trick.** Meteors of one shower move on nearly parallel paths in space. On the sky their tracks, drawn backwards, seem to meet in one point, the **radiant**. A family of lines through one point, as with railway tracks. The Perseids are named after the constellation Perseus, where their radiant lies.

**Best line through many points.** Edwin Hubble plotted speed against distance for galaxies (1929) and drew a straight line through the points: the farther a galaxy, the faster it moves away. Its slope is the Hubble constant.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] The vertical line has no slope.
- [ ] Ratio $m:n$: $m$ goes with the far point.
- [ ] Equal intercepts: also a line through the origin.
- [ ] Area with the axes: $\frac12|ab|$.
- [ ] Parallel distance: equal coefficients first.
- [ ] Image: factor $2$.
- [ ] Bisectors: two of them; constants positive before choosing.
- [ ] Pair of lines: middle coefficient is $2h$.
- [ ] Reflect only if both points are on the same side.
- [ ] New origin: $x=X+h$.

</details>

---

