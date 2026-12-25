# Linear Programming — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Why always a corner?](#1-why-always-a-corner)
2. [The most frequent mistake: a false corner](#2-the-most-frequent-mistake-a)
3. [Open region: when is it harmless?](#3-open-region-when-is-it-harml)
4. [Not an LPP](#4-not-an-lpp)
5. [Exam traps checklist](#5-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-always-a-corner"></a>
## 1. Why always a corner?

![1. Why always a corner?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Walk inside the region: some direction makes $Z$ larger, so go on until a border stops you. Walk along the border: $Z$ grows in one of the two directions (or stays equal). You stop only at a corner.

</details>

---

<a id="2-the-most-frequent-mistake-a"></a>
## 2. The most frequent mistake: a false corner

![2. The most frequent mistake: a false corner](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$2x+y\le100$, $x+2y\le80$. The line $2x+y=100$ meets the $y$-axis at $(0,100)$. But $0+200\gt80$: **not allowed**. Before you calculate $Z$, put each point into **every** condition.

</details>

---

<a id="3-open-region-when-is-it-harml"></a>
## 3. Open region: when is it harmless?

![3. Open region: when is it harmless?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$a,b\gt0$ and region in the first quadrant: the minimum always exists (if there is a feasible point). The maximum exists only if the region is closed in the direction of growth.

</details>

---

<a id="4-not-an-lpp"></a>
## 4. Not an LPP

![4. Not an LPP](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

"$200$ m of fence, largest area": $Z=xy$ is not linear. This belongs to maxima and minima (Ch 6).

</details>

---

<a id="5-exam-traps-checklist"></a>
## 5. Exam traps checklist

![5. Exam traps checklist](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $x\ge0$, $y\ge0$ written?
- [ ] "At least twice as many $y$ as $x$": $y\ge2x$.
- [ ] Same units (hours or minutes, kg or g)?
- [ ] Each corner tested in **all** conditions?
- [ ] Corner on the axis: the **smaller** cut for $\le$, the **larger** one for $\ge$.
- [ ] Open region: extra test done?
- [ ] Equal values: name the whole edge.
- [ ] Answer in words with units.

</details>

---

