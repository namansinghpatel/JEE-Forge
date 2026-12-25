# Three-Dimensional Geometry — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Three tools for everything](#1-three-tools-for-everything)
2. [Which direction do you need?](#2-which-direction-do-you-need)
3. [Why sine for line and plane?](#3-why-sine-for-line-and-plane)
4. [Why is the SD formula a projection?](#4-why-is-the-sd-formula-a-proj)
5. [Distance measured in a slanted direction](#5-distance-measured-in-a-slant)
6. [Cube, side 1](#6-cube-side-1)
7. [Smallest tetrahedron](#7-smallest-tetrahedron)
8. [Exam traps checklist](#8-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-three-tools-for-everything"></a>
## 1. Three tools for everything

![1. Three tools for everything](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Need | Tool |
|---|---|
| a direction at right angles to two others | cross product |
| a point on a line | general point with $\lambda$ |
| "at right angles" | dot product $=0$ |

</details>

---

<a id="2-which-direction-do-you-need"></a>
## 2. Which direction do you need?

![2. Which direction do you need?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Line or plane | Direction or normal |
|---|---|
| line at right angles to two lines | $\vec d_1\times\vec d_2$ |
| line parallel to two planes | $\vec n_1\times\vec n_2$ |
| plane with two lines in it | normal $\vec d_1\times\vec d_2$ |
| plane with one line and a point | normal $\vec d\times\overrightarrow{AP}$ |
| plane at right angles to two planes | normal $\vec n_1\times\vec n_2$ |

</details>

---

<a id="3-why-sine-for-line-and-plane"></a>
## 3. Why sine for line and plane?

![3. Why sine for line and plane?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\vec d\cdot\vec n$ gives the angle between the line and the **normal**. The angle with the plane is $90^\circ$ minus that: cosine becomes sine.

</details>

---

<a id="4-why-is-the-sd-formula-a-proj"></a>
## 4. Why is the SD formula a projection?

![4. Why is the SD formula a projection?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Take any arrow from line 1 to line 2: $\vec a_2-\vec a_1$. Its shadow on the common normal $\vec d_1\times\vec d_2$ is the distance. Also: box volume divided by floor area.

</details>

---

<a id="5-distance-measured-in-a-slant"></a>
## 5. Distance measured in a slanted direction

![5. Distance measured in a slanted direction](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

"Distance of $P$ from the plane **parallel to** a line": go from $P$ along that line until you hit the plane. The length of this way is the answer, not the perpendicular.

</details>

---

<a id="6-cube-side-1"></a>
## 6. Cube, side 1

![6. Cube, side 1](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Angle or distance | Value |
|---|---|
| two space diagonals | $\cos^{-1}\frac13$ |
| space diagonal and edge | $\cos^{-1}\frac1{\sqrt3}$ |
| space diagonal and a face diagonal that does not meet it | $90^\circ$ |
| space diagonal and a skew edge | SD $\frac1{\sqrt2}$ |
| any line with the four diagonals | $\sum\cos^2=\frac43$ |

</details>

---

<a id="7-smallest-tetrahedron"></a>
## 7. Smallest tetrahedron

![7. Smallest tetrahedron](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A plane through $(\alpha,\beta,\gamma)$ cuts the positive axes: smallest volume when the point is the centroid of the cut triangle: $\frac x{3\alpha}+\frac y{3\beta}+\frac z{3\gamma}=1$, $V=\frac92\alpha\beta\gamma$.

</details>

---

<a id="8-exam-traps-checklist"></a>
## 8. Exam traps checklist

![8. Exam traps checklist](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $\frac{1-x}3$: first $\frac{x-1}{-3}$.
- [ ] $\frac{2y-4}6=\frac{y-2}3$.
- [ ] Two lines: different letters $\lambda,\mu$.
- [ ] SD $=0$ means **meet**, not at right angles.
- [ ] Parallel lines: other formula.
- [ ] Parallel planes: equal $a,b,c$ first.
- [ ] Line and plane: sine.
- [ ] Image: twice the way.
- [ ] After $\Delta=0$ look closer: line, prism or parallel.

</details>

---

