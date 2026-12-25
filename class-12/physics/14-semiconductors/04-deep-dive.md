# Semiconductor Electronics — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Why does a semiconductor get better when hot?](#1-why-does-a-semiconductor-get)
2. [What is a hole really?](#2-what-is-a-hole-really)
3. [Is n-type negative?](#3-is-n-type-negative)
4. [Can we measure $0.7$ V of the barrier with a voltmeter?](#4-can-we-measure-v-of-the-barr)
5. [Why is a photodiode used in reverse?](#5-why-is-a-photodiode-used-in)
6. [LED, photodiode, solar cell: the sign](#6-led-photodiode-solar-cell-th)
7. [Exam traps checklist](#7-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-does-a-semiconductor-get"></a>
## 1. Why does a semiconductor get better when hot?

![1. Why does a semiconductor get better when hot?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Metal: the number of electrons is fixed; heat only makes them bump more often. Semiconductor: heat **makes** new carriers, many times more; the extra bumping does not matter.

</details>

---

<a id="2-what-is-a-hole-really"></a>
## 2. What is a hole really?

![2. What is a hole really?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A missing electron in a bond. The neighbour's electron hops in, so the gap appears at the neighbour. The empty seat in a full cinema row moves to the left while the people move to the right.

</details>

---

<a id="3-is-n-type-negative"></a>
## 3. Is n-type negative?

![3. Is n-type negative?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

No. The fifth electron of phosphorus came together with one more proton. The crystal is neutral. Only in the depletion layer charges are bare.

</details>

---

<a id="4-can-we-measure-v-of-the-barr"></a>
## 4. Can we measure $0.7$ V of the barrier with a voltmeter?

![4. Can we measure 0.7 V of the barrier with a voltmeter?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

No. At the metal contacts other small steps appear; around the whole circle they add up to $0$. Otherwise a diode would be a battery for nothing.

</details>

---

<a id="5-why-is-a-photodiode-used-in"></a>
## 5. Why is a photodiode used in reverse?

![5. Why is a photodiode used in reverse?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Light makes the same number of extra electrons and holes. Forward the current is already large: the change is not seen. Reverse there is almost nothing, so the light current **is** the current.

</details>

---

<a id="6-led-photodiode-solar-cell-th"></a>
## 6. LED, photodiode, solar cell: the sign

![6. LED, photodiode, solar cell: the sign](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Light makes pairs in the layer; the field pushes electrons to n and holes to p. So p becomes **plus**. Outside, current leaves the cell at p.

</details>

---

<a id="7-exam-traps-checklist"></a>
## 7. Exam traps checklist

![7. Exam traps checklist](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Hot semiconductor: resistance **falls**.
- [ ] $n_h=\frac{n_i^2}{n_e}$, not $n_i$.
- [ ] Field in the layer: from n to p.
- [ ] Bridge: two diodes: $1.4$ V lost.
- [ ] Zener: test first if it breaks down at all.
- [ ] Largest $I_Z$: no load, largest input.
- [ ] $\overline{A\cdot B}\ne\overline A\cdot\overline B$.
- [ ] XNOR of $1,1$ is $1$.

</details>

---

