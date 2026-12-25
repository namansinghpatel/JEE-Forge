# Application of Integrals — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Why the sixth part?](#2-why-the-sixth-part)
3. [Vertical or horizontal?](#3-vertical-or-horizontal)
4. [Two circles](#4-two-circles)
5. [Volumes: turning a region](#5-volumes-turning-a-region)
6. [Mean value and work](#6-mean-value-and-work)
7. [Areas in space](#7-areas-in-space)
8. [Exam traps checklist](#8-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | Do |
|---|---|
| parabola and line | $\frac{\lvert a\rvert}6(x_2-x_1)^3$ |
| $y^2=\ldots$ | horizontal strips |
| circle and line | sector $\pm$ triangle |
| $\lvert x\rvert+\lvert y\rvert$ | square, geometry |
| $\ln$, $\sin^{-1}$ | turn: $dy$ |
| "region $\lbrace (x,y):\ldots\rbrace$" | borders, test points, cut |
| "for which $m$" | $A(m)$, then solve |

</details>

---

<a id="2-why-the-sixth-part"></a>
## 2. Why the sixth part?

![2. Why the sixth part?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Parabola and line meet at $x_1,x_2$. Their difference is $a(x-x_1)(x-x_2)$.
$$\int_{x_1}^{x_2}(x-x_1)(x_2-x)dx=\frac{(x_2-x_1)^3}6$$

With $D$ of the difference: $x_2-x_1=\frac{\sqrt D}{|a|}$, so $A=\dfrac{D^{3/2}}{6a^2}$.

</details>

---

<a id="3-vertical-or-horizontal"></a>
## 3. Vertical or horizontal?

![3. Vertical or horizontal?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y^2=2x+1$ and $y=x-1$.

- vertical: two pieces, since below $x=0$ both borders belong to the parabola
- horizontal: one piece: $\int_{-1}^3\left(y+1-\frac{y^2-1}2\right)dy=\frac{16}3$

</details>

---

<a id="4-two-circles"></a>
## 4. Two circles

![4. Two circles](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Same radius $r$, centres at distance $r$: the common part is
$$2\left(\frac{r^2}2\cdot\frac{2\pi}3-\frac{r^2}2\sin\frac{2\pi}3\right)=r^2\left(\frac{2\pi}3-\frac{\sqrt3}2\right)$$

Two equal segments. No integral needed.

</details>

---

<a id="5-volumes-turning-a-region"></a>
## 5. Volumes: turning a region

![5. Volumes: turning a region](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Turn the region under $y=f(x)$ about the $x$-axis. Each strip becomes a disc:
$$V=\pi\int_a^bf(x)^2dx$$

- $y=\sqrt{R^2-x^2}$: ball $\frac43\pi R^3$
- $y=\frac rhx$: cone $\frac13\pi r^2h$

Not in the JEE syllabus, but now you know where the $\frac13$ comes from.

</details>

---

<a id="6-mean-value-and-work"></a>
## 6. Mean value and work

![6. Mean value and work](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- mean of $f$ on $[a,b]$: $\frac1{b-a}\int_a^bf$. For $\sin^2$: $\frac12$
- work = area under $F(x)$, distance = area under $|v(t)|$, charge = area under $I(t)$
- $pV$ diagram: work of the gas = area; a full circle: the enclosed area

</details>

---

<a id="7-areas-in-space"></a>
## 7. Areas in space

![7. Areas in space](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Kepler's second law:** the line from the Sun to a planet covers equal areas in equal times. On an ellipse the total area is $\pi ab$, so the area per second is $\frac{\pi ab}T$.

**Solar panels:** the energy of a satellite in one orbit is the area under the power curve. In the shadow of the Earth the curve is $0$.

**How bright is a star?** The area under its spectrum. It grows with $T^4$.

</details>

---

<a id="8-exam-traps-checklist"></a>
## 8. Exam traps checklist

![8. Exam traps checklist](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Sketch made?
- [ ] All common points found?
- [ ] Upper minus lower, in **every** piece.
- [ ] Below the axis: absolute value.
- [ ] $dy$: limits are $y$-values.
- [ ] $y^2=4ax$ has two branches.
- [ ] Symmetry factor $2$ or $4$ not forgotten.
- [ ] "Smaller part" or "larger part"?
- [ ] $\sin^{-1}$ in radians.

</details>

---

