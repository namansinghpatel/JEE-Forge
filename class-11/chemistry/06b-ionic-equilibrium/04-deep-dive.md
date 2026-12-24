# Ionic Equilibrium — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for the exam](#1-a-plan-for-the-exam)
2. [One equation behind everything](#2-one-equation-behind-everythi)
3. [Who is there at which pH?](#3-who-is-there-at-which-ph)
4. [Buffer capacity](#4-buffer-capacity)
5. [When may I use the short formulas?](#5-when-may-i-use-the-short-for)
6. [Why does the pH jump?](#6-why-does-the-ph-jump)
7. [Compare s, not the constant](#7-compare-s-not-the-constant)
8. [Heat and the constant of water](#8-heat-and-the-constant-of-wat)
9. [Acids and salts in space](#9-acids-and-salts-in-space)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-the-exam"></a>
## 1. A plan for the exam

![1. A plan for the exam](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

First ask: **what is in the glass after the reaction?**

| Left over | Method |
|---|---|
| strong acid or base | its concentration in the total volume |
| only a weak acid | $\sqrt{K_ac}$ |
| weak acid and its salt | buffer formula |
| only the salt | $\sqrt{K_bc}$ with $K_b=\dfrac{K_w}{K_a}$ |
| the middle ion | mean of two $\mathrm pK$ |
| a solid | $Q$ against $K_{sp}$ |

> [!IMPORTANT]
> Then check the answer: is it on the right side of $7$? Between $0$ and $14$?

</details>

---

<a id="2-one-equation-behind-everythi"></a>
## 2. One equation behind everything

![2. One equation behind everything](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

All formulas of this chapter come from **charge balance** plus constants. For a weak acid HA:

$$\mathrm{[H^+]=[A^-]+[OH^-]}$$

- forget $\mathrm{[OH^-]}$ and put $\mathrm{[HA]}\approx c$: $\mathrm{[H^+]^2}=K_ac$
- forget nothing: $\mathrm{[H^+]}=\dfrac{K_ac}{K_a+\mathrm{[H^+]}}+\dfrac{K_w}{\mathrm{[H^+]}}$
- with $\mathrm{Na^+}$ from the salt: $\mathrm{[H^+]+[Na^+]=[A^-]+[OH^-]}$, which gives the buffer formula

> [!NOTE]
> A computer solves the full equation. The pH answers in this chapter were checked in this way.

</details>

---

<a id="3-who-is-there-at-which-ph"></a>
## 3. Who is there at which pH?

![3. Who is there at which pH?](./assets/cards/d3.webp)

🎬 **Moving picture.** What is in the solution at each pH? Acetic acid turns into acetate around pH 4.74.

![Moving picture: ladder](./assets/anim/ladder.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\frac{\mathrm{[A^-]}}{\mathrm{[HA]}}=10^{\mathrm{pH}-\mathrm pK_a}$$

| pH | $\mathrm{A^-}$ |
|---|---|
| $\mathrm pK_a-2$ | $1\%$ |
| $\mathrm pK_a-1$ | $9\%$ |
| $\mathrm pK_a$ | $50\%$ |
| $\mathrm pK_a+1$ | $91\%$ |
| $\mathrm pK_a+2$ | $99\%$ |

- **indicators:** the colour change needs about two units
- **buffers:** outside $\pm1$ one partner is nearly gone
- **medicine:** aspirin is a neutral molecule in the acid stomach and an ion in blood

</details>

---

<a id="4-buffer-capacity"></a>
## 4. Buffer capacity

![4. Buffer capacity](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

How many moles of acid or base change the pH of $1$ L by one unit?

- more **total** concentration: more capacity
- best at the ratio $1:1$

**Example:** $0.1$ mol NaOH into $1$ L

| Buffer | before | after |
|---|---|---|
| $1$ M / $1$ M | $4.74$ | $4.83$ |
| $0.2$ M / $0.2$ M | $4.74$ | $5.22$ |
| $0.1$ M / $0.1$ M | $4.74$ | $9.0$ (acid used up) |

> [!NOTE]
> pH is given by the ratio, capacity by the amounts. A buffer that you dilute keeps its pH, but gets weaker.

</details>

---

<a id="5-when-may-i-use-the-short-for"></a>
## 5. When may I use the short formulas?

![5. When may I use the short formulas?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{[H^+]}=\sqrt{K_ac}$ for $K_a=1.8\times10^{-5}$:

| $c$ in M | short | exact |
|---|---|---|
| $1$ | $2.37$ | $2.37$ |
| $0.1$ | $2.87$ | $2.88$ |
| $0.001$ | $3.87$ | $3.90$ |
| $10^{-5}$ | $4.87$ | $5.15$ |

With very little acid it is ionised almost completely, and then even $\mathrm{[H^+]}=c$ is better.

> [!TIP]
> After the calculation look at $\alpha$. Above $5\%$: take the quadratic equation.

</details>

---

<a id="6-why-does-the-ph-jump"></a>
## 6. Why does the pH jump?

![6. Why does the pH jump?](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$50$ mL $0.1$ M HCl with $0.1$ M NaOH:

| NaOH in mL | left | pH |
|---|---|---|
| $49$ | $\mathrm{H^+}$ | $3.0$ |
| $49.9$ | $\mathrm{H^+}$ | $4.0$ |
| $50$ | – | $7.0$ |
| $50.1$ | $\mathrm{OH^-}$ | $10.0$ |
| $51$ | $\mathrm{OH^-}$ | $11.0$ |

Two tenths of a millilitre: six units. So the exact indicator does not matter much.

With a **weak** acid the curve starts higher and the jump is smaller, from about $7.4$ to $10$. Methyl orange would change much too early.

</details>

---

<a id="7-compare-s-not-the-constant"></a>
## 7. Compare s, not the constant

![7. Compare s, not the constant](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$K_{sp}$ has different units for different types. $K_{sp}$ of $\mathrm{Ag_2CrO_4}$ is smaller than that of AgCl, but it dissolves better.

**Mohr's titration uses this:** $\mathrm{Ag^+}$ goes into a solution with $\mathrm{Cl^-}$ and a little $\mathrm{CrO_4^{2-}}$. White AgCl falls out first. When the chloride is gone, the red-brown $\mathrm{Ag_2CrO_4}$ appears. That is the end point.

> [!WARNING]
> In real life the anion may react with water ($\mathrm{CO_3^{2-}}$, $\mathrm{PO_4^{3-}}$, $\mathrm{S^{2-}}$). Then more dissolves than $K_{sp}$ alone tells.

</details>

---

<a id="8-heat-and-the-constant-of-wat"></a>
## 8. Heat and the constant of water

![8. Heat and the constant of water](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Ionisation of water takes in $57$ kJ/mol. So $K_w$ grows with temperature:

| Temperature | $K_w$ | neutral pH |
|---|---|---|
| $0\ ^\circ\text{C}$ | $0.11\times10^{-14}$ | $7.47$ |
| $25\ ^\circ\text{C}$ | $1.0\times10^{-14}$ | $7.00$ |
| $37\ ^\circ\text{C}$ | $2.5\times10^{-14}$ | $6.80$ |
| $60\ ^\circ\text{C}$ | $10\times10^{-14}$ | $6.5$ |

**Heat of neutralisation:** strong with strong always gives $57$ kJ/mol, because it is always the same reaction $\mathrm{H^++OH^-\to H_2O}$. With a weak acid it is a little less.

</details>

---

<a id="9-acids-and-salts-in-space"></a>
## 9. Acids and salts in space

![9. Acids and salts in space](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Oceans under ice.** The moon Enceladus sprays water from its ocean into space. The probe Cassini flew through it and found salts and $\mathrm{CO_2}$. From the carbonate equilibrium one could estimate that the ocean is **basic**, the estimates for its pH reach from about $8.5$ to $11$.

**Clouds of Venus.** They consist of droplets of concentrated sulphuric acid.

**Mars.** The rover Opportunity found the mineral jarosite. It only forms in **acidic** water. So there was water, but not good for drinking.

**Our oceans** take up much of the $\mathrm{CO_2}$ from burning coal and oil. Their pH has fallen from about $8.2$ to $8.1$. That is about $26\%$ more $\mathrm{H^+}$.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Mixed solutions: use the **total** volume.
- [ ] $\mathrm{Ba(OH)_2}$ gives two $\mathrm{OH^-}$.
- [ ] $10^{-8}$ M HCl: pH $6.98$.
- [ ] pH of a base: first pOH.
- [ ] Neutral is not always $7$.
- [ ] Half neutralised: $\mathrm{pH}=\mathrm pK_a$.
- [ ] Equivalence point with a weak acid: above $7$.
- [ ] $\mathrm{Ag_2CrO_4}$: $4s^3$.
- [ ] Never compare $K_{sp}$ of different types.
- [ ] Dilution: $\alpha$ up, $\mathrm{[H^+]}$ down.

</details>

---

