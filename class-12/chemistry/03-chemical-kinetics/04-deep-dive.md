# Chemical Kinetics — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Half-lives without a calculator](#2-half-lives-without-a-calcula)
3. [Three races](#3-three-races)
4. [Why ten degrees double the rate](#4-why-ten-degrees-double-the-r)
5. [Table for gases](#5-table-for-gases)
6. [Order from everyday life](#6-order-from-everyday-life)
7. [Radioactive dating](#7-radioactive-dating)
8. [Kinetics in the sky](#8-kinetics-in-the-sky)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Given | First step |
|---|---|
| table with start rates | two lines with one concentration equal |
| unit of $k$ | read off the order |
| half-life constant | first order |
| total pressure of a gas | table with $p_0-x$ |
| "ester", "cane sugar" | pseudo first order |
| two temperatures | $\log\frac{k_2}{k_1}$ |
| two products | parallel: add the $k$ |
| mechanism | slow step, then remove the intermediate |

</details>

---

<a id="2-half-lives-without-a-calcula"></a>
## 2. Half-lives without a calculator

![2. Half-lives without a calculator](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

First order: how often must one halve?

| Left | Half-lives |
|---|---|
| $\frac14$ | $2$ |
| $\frac1{16}$ | $4$ |
| $\frac1{1000}$ | $10$, since $2^{10}=1024$ |

Same factor, same time: from $0.8$ to $0.4$ takes as long as from $0.02$ to $0.01$.

</details>

---

<a id="3-three-races"></a>
## 3. Three races

![3. Three races](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Start $1$ M, first half-life $10$ min for each. What is left?

| Time | Zero order | First order | Second order |
|---|---|---|---|
| $10$ | $0.50$ | $0.50$ | $0.50$ |
| $20$ | $0$ | $0.25$ | $0.33$ |
| $30$ | $0$ | $0.125$ | $0.25$ |
| $90$ | $0$ | $0.002$ | $0.10$ |

> [!TIP]
> Half-lives get **shorter** (zero), stay **equal** (first), get **longer** (second).

</details>

---

<a id="4-why-ten-degrees-double-the-r"></a>
## 4. Why ten degrees double the rate

![4. Why ten degrees double the rate](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$E_a=53$ kJ/mol, from $300$ to $310$ K: the mean speed grows by only $1.6\%$. But the share of molecules above the hill grows from $5.9\times10^{-10}$ to $1.2\times10^{-9}$: it doubles.

A larger $E_a$ makes a reaction **more sensitive** to temperature.

</details>

---

<a id="5-table-for-gases"></a>
## 5. Table for gases

![5. Table for gases](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{2N_2O_5\to4NO_2+O_2}$

| | $\mathrm{N_2O_5}$ | $\mathrm{NO_2}$ | $\mathrm{O_2}$ | total |
|---|---|---|---|---|
| start | $p_0$ | $0$ | $0$ | $p_0$ |
| time $t$ | $p_0-2x$ | $4x$ | $x$ | $p_0+3x$ |
| end | $0$ | $2p_0$ | $\frac{p_0}2$ | $2.5p_0$ |

The ratio $\dfrac{p_\infty-p_0}{p_\infty-p_t}$ works for every such reaction.

</details>

---

<a id="6-order-from-everyday-life"></a>
## 6. Order from everyday life

![6. Order from everyday life](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **zero:** a cinema door lets $20$ people per minute in, however long the queue is
- **first:** each soap bubble has the same chance to burst in the next second
- **second:** two people must meet: twice as many people, four times as many meetings

</details>

---

<a id="7-radioactive-dating"></a>
## 7. Radioactive dating

![7. Radioactive dating](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Every decay is first order. No temperature and no chemistry changes $k$.

$$t=\frac{t_{1/2}}{0.693}\ln\frac{N_0}N$$

Carbon-14: $5730$ years, good up to about $50\thinspace 000$ years.

</details>

---

<a id="8-kinetics-in-the-sky"></a>
## 8. Kinetics in the sky

![8. Kinetics in the sky](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Ozone layer:** one Cl atom destroys thousands of $\mathrm{O_3}$: $\mathrm{Cl+O_3\to ClO+O_2}$, $\mathrm{ClO+O\to Cl+O_2}$. Cl comes back: a catalyst.

**Cold clouds between the stars** ($10$ K): with $E_a=10$ kJ/mol the factor is $e^{-120}$, nothing happens. What does react there has $E_a\approx0$, or happens on dust grains.

**Voyager** lives on the decay of plutonium-238 ($87.7$ years). After $49$ years $68\%$ of the heat is left.

**Age of meteorites:** $4.57$ billion years, from uranium that became lead.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Divide the rate by the coefficient.
- [ ] Order from the experiment, not from the equation.
- [ ] $k$ or $2k$? Read the definition of the rate.
- [ ] Pressure: A left, not the total pressure.
- [ ] $T$ in kelvin, $E_a$ in joule.
- [ ] $R$ belongs in the two-temperature formula.
- [ ] A catalyst does not change $K$ or $\Delta H$.
- [ ] Intermediates do not belong in the final rate law.
- [ ] Zero order: after $\frac{[A]_0}k$ all is over.

</details>

---

