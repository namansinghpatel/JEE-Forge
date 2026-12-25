# Determinants — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [What does the number mean?](#1-what-does-the-number-mean)
2. [Why is "row times cofactors of another row" zero?](#2-why-is-row-times-cofactors-o)
3. [$\Delta=0$, all $\Delta_i=0$: still no solution?](#3-all-still-no-solution)
4. [$\lvert\mathrm{adj}A\rvert=\lvert A\rvert^{n-1}$](#4-s)
5. [Exam traps checklist](#5-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-what-does-the-number-mean"></a>
## 1. What does the number mean?

![1. What does the number mean?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\lvert\det\rvert$ of order $2$ = area of the parallelogram of the two rows. Order $3$: volume of the box. The sign tells whether the figure was mirrored. $0$: pressed flat. So all properties can be **seen**: a sheared box keeps its volume; a side doubled doubles it.

</details>

---

<a id="2-why-is-row-times-cofactors-o"></a>
## 2. Why is "row times cofactors of another row" zero?

![2. Why is "row times cofactors of another row" zero?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

It is the expansion of a determinant in which that other row is replaced by the first one. Two equal rows: $0$. That is why $A\thinspace \mathrm{adj}A$ has zeros outside the diagonal.

</details>

---

<a id="3-all-still-no-solution"></a>
## 3. $\Delta=0$, all $\Delta_i=0$: still no solution?

![3. \Delta=0, all \Delta_i=0: still no solution?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$x+y+z=1$, $x+y+z=2$, $x+y+z=3$: all four determinants are $0$, but there is no solution (parallel planes). Look at the equations.

</details>

---

<a id="4-s"></a>
## 4. $\lvert\mathrm{adj}A\rvert=\lvert A\rvert^{n-1}$

![4. \lvert\mathrm{adj}A\rvert=\lvert A\rvert^{n-1}](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\lvert A\rvert\lvert\mathrm{adj}A\rvert=\lvert\thinspace \lvert A\rvert I\thinspace \rvert=\lvert A\rvert^n$. Divide.

</details>

---

<a id="5-exam-traps-checklist"></a>
## 5. Exam traps checklist

![5. Exam traps checklist](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $\lvert kA\rvert=k^3\lvert A\rvert$ for order $3$, not $k\lvert A\rvert$.
- [ ] Factor out of **one** row, not of all at once.
- [ ] $R_1\to2R_1+R_2$ **doubles** $\Delta$.
- [ ] Two steps in one line: do not use an old row that has just changed.
- [ ] Area: $\pm$.
- [ ] adj: cofactors, then **turn over**.
- [ ] Sign pattern $+-+$, $-+-$, $+-+$.
- [ ] Derivative: three determinants, not one.
- [ ] A determinant has no "order of size" with matrices: it is a number.

</details>

---

