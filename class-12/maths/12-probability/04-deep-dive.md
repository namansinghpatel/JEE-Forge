# Probability — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [The test is $99\%$ right, and still …](#1-the-test-is-right-and-still)
2. [Two children](#2-two-children)
3. [Exclusive or independent?](#3-exclusive-or-independent)
4. [Pairs are not enough](#4-pairs-are-not-enough)
5. [Exam traps checklist](#5-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-the-test-is-right-and-still"></a>
## 1. The test is $99\%$ right, and still …

![1. The test is 99\% right, and still …](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A disease has $1$ of $1000$. The test finds $99\%$ of the sick and gives $1\%$ false alarm. Of $1000$ people: about $1$ sick and positive, about $10$ healthy and positive. So a positive person is sick with only $\frac1{11}\approx9\%$. Rare things stay rare.

</details>

---

<a id="2-two-children"></a>
## 2. Two children

![2. Two children](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

"At least one girl": GG, GB, BG: $\frac13$. "The **elder** is a girl": GG, GB: $\frac12$. The more exactly you know who, the more it helps.

</details>

---

<a id="3-exclusive-or-independent"></a>
## 3. Exclusive or independent?

![3. Exclusive or independent?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Exclusive | Independent |
|---|---|---|
| means | never both | one tells nothing about the other |
| $P(AB)$ | $0$ | $P(A)P(B)$ |
| both together? | only if one has $P=0$ | |

</details>

---

<a id="4-pairs-are-not-enough"></a>
## 4. Pairs are not enough

![4. Pairs are not enough](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two coins: $A$ first is head, $B$ second is head, $C$ both equal. Each pair is independent ($\frac14$), but $P(ABC)=\frac14\ne\frac18$.

</details>

---

<a id="5-exam-traps-checklist"></a>
## 5. Exam traps checklist

![5. Exam traps checklist](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $P(A\mid B)$ or $P(B\mid A)$?
- [ ] "Given" and "and" are different.
- [ ] With or without putting back.
- [ ] At least one: $1-$ none.
- [ ] $\sigma=\sqrt{\mathrm{Var}}$: one die: $\sqrt{\frac{35}{12}}=1.71$.
- [ ] $\mathrm{Var}(2X)=4\thinspace \mathrm{Var}X$.
- [ ] $E(X^2)\ne(E(X))^2$.
- [ ] Binomial only if $p$ stays the same and trials are independent.
- [ ] $E(X+Y)=E(X)+E(Y)$ needs **no** independence.

</details>

---

