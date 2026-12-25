# Vector Algebra — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [What to do with which words](#1-what-to-do-with-which-words)
2. [Square the sum](#2-square-the-sum)
3. [Dot or cross: what do they lose?](#3-dot-or-cross-what-do-they-lo)
4. [Why does the box product give the volume?](#4-why-does-the-box-product-giv)
5. ["bac minus cab"](#5-bac-minus-cab)
6. [Tetrahedron](#6-tetrahedron)
7. [Exam traps checklist](#7-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-what-to-do-with-which-words"></a>
## 1. What to do with which words

![1. What to do with which words](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You read | Do |
|---|---|
| "perpendicular" | dot $=0$ |
| "parallel", "collinear" | cross $=\vec0$ or $\vec a=k\vec b$ |
| "coplanar" | box product $=0$ |
| "perpendicular to both" | $k(\vec a\times\vec b)$ |
| "in the plane of $\vec a$ and $\vec b$" | $x\vec a+y\vec b$ |
| $\vec a+\vec b+\vec c=\vec0$ | square it, or take one to the other side and square |
| "equally inclined" | dot products of unit vectors are equal |
| "area", "volume" | cross, box |

</details>

---

<a id="2-square-the-sum"></a>
## 2. Square the sum

![2. Square the sum](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\vec a+\vec b+\vec c=\vec0$ with unit vectors: $0=3+2(\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a)$: the sum is $-\frac32$. The arrows form an equilateral triangle: $120^\circ$ between each two.

For any three unit vectors $\lvert\vec a+\vec b+\vec c\rvert^2\ge0$ gives: $\lvert\vec a-\vec b\rvert^2+\lvert\vec b-\vec c\rvert^2+\lvert\vec c-\vec a\rvert^2\le9$.

</details>

---

<a id="3-dot-or-cross-what-do-they-lo"></a>
## 3. Dot or cross: what do they lose?

![3. Dot or cross: what do they lose?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\vec a\cdot\vec b=\vec a\cdot\vec c$ does **not** give $\vec b=\vec c$, only $\vec a\perp(\vec b-\vec c)$. $\vec a\times\vec b=\vec a\times\vec c$ gives only $\vec a\parallel(\vec b-\vec c)$. Both together (and $\vec a\ne\vec0$): $\vec b=\vec c$.

</details>

---

<a id="4-why-does-the-box-product-giv"></a>
## 4. Why does the box product give the volume?

![4. Why does the box product give the volume?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Base area $\lvert\vec b\times\vec c\rvert$. $\vec b\times\vec c$ stands at right angles to the base. The height is the projection of $\vec a$ on it: $\frac{\lvert\vec a\cdot(\vec b\times\vec c)\rvert}{\lvert\vec b\times\vec c\rvert}$. Base times height: done.

</details>

---

<a id="5-bac-minus-cab"></a>
## 5. "bac minus cab"

![5. "bac minus cab"](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$. For the other bracket turn first: $(\vec a\times\vec b)\times\vec c=-\vec c\times(\vec a\times\vec b)=\vec b(\vec a\cdot\vec c)-\vec a(\vec b\cdot\vec c)$.

</details>

---

<a id="6-tetrahedron"></a>
## 6. Tetrahedron

![6. Tetrahedron](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Volume $\frac16\lvert[\overrightarrow{AB}\ \overrightarrow{AC}\ \overrightarrow{AD}]\rvert$. Height over a face $=\frac{3V}{\text{area}}$.

</details>

---

<a id="7-exam-traps-checklist"></a>
## 7. Exam traps checklist

![7. Exam traps checklist](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Tip minus tail: $\overrightarrow{AB}=\vec b-\vec a$.
- [ ] Ratio $m:n$: $m$ goes with the **far** end.
- [ ] Sign of the $\hat j$ part in the cross product.
- [ ] Diagonals: factor $\frac12$.
- [ ] Unit vector at right angles: **two** answers, $\pm$.
- [ ] Projection: divide by the length of the vector **on** which you project.
- [ ] $\cos^2\gamma=\frac14$: two angles.
- [ ] $\vec a\cdot\vec b\gt0$ for "acute", but exclude parallel vectors.
- [ ] No division by a vector.

</details>

---

