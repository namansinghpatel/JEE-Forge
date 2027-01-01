# Ionic Equilibrium — Concepts

> **Class 11 · Chemistry · Chapter 6b** — acids and bases, pH, weak acids, salts in water, buffers, indicators, solubility product
> **Prerequisites:** [Chemical Equilibrium](../06-chemical-equilibrium/01-concepts.md) (this is the second half of Chapter 6) and logarithms
> **JEE weightage:** Very high: at least one question in almost every JEE Main paper. Buffers and $K_{sp}$ also come in Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [What is an acid, what is a base?](#1-what-is-an-acid-what-is-a-ba)
2. [Water and pH](#2-water-and-ph)
3. [Strong acids and bases](#3-strong-acids-and-bases)
4. [Weak acids](#4-weak-acids)
5. [Weak bases and partners](#5-weak-bases-and-partners)
6. [The common ion effect](#6-the-common-ion-effect)
7. [Salts in water](#7-salts-in-water)
8. [Buffers](#8-buffers)
9. [Titration curves and indicators](#9-titration-curves-and-indicat)
10. [Solubility product](#10-solubility-product)

**Advanced (JEE Main & Advanced depth):**

11. [Acids with several steps](#11-acids-with-several-steps)
12. [Mixtures](#12-mixtures)
13. [Solubility: harder cases](#13-solubility-harder-cases)
14. [Complex ions](#14-complex-ions)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Ionic Equilibrium concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "conjugate", "Lewis acid" | who gives, who takes a proton or a pair | [1](#1-what-is-an-acid-what-is-a-ba) |
| "pure water", another temperature | $[\mathrm{H^+}]=[\mathrm{OH^-}]=\sqrt{K_w}$ | [2](#2-water-and-ph) |
| HCl, NaOH, $\mathrm{Ba(OH)_2}$ | strong: just count ions | [3](#3-strong-acids-and-bases) |
| $K_a$ of a weak acid and $c$ | $[\mathrm{H^+}]\approx\sqrt{K_ac}$ | [4](#4-weak-acids) |
| $\mathrm{NH_3}$, or "$K_a$ from $K_b$" | mirror with $[\mathrm{OH^-}]$; $K_aK_b=K_w$ | [5](#5-weak-bases-and-partners) |
| the same ion comes from elsewhere | common ion pushes back | [6](#6-the-common-ion-effect) |
| a salt in water | which ion is a weak acid or base? | [7](#7-salts-in-water) |
| weak acid **and** its salt | $\mathrm{pH}=\mathrm pK_a+\log\frac{\text{salt}}{\text{acid}}$ | [8](#8-buffers) |
| "titrated", "indicator" | which region of the curve? | [9](#9-titration-curves-and-indicat) |
| $K_{sp}$, "precipitate" | $Q$ against $K_{sp}$; $s^2$ or $4s^3$ | [10](#10-solubility-product) |
| $K_1$, $K_2$ | first step makes the pH; middle ion: mean of both p$K$ | [11](#11-acids-with-several-steps) |
| two acids or acid and base mixed | react first, then who wins | [12](#12-mixtures) |
| two salts, pH and solubility, selective precipitation | one value for the common ion | [13](#13-solubility-harder-cases) |
| a solid dissolves in ammonia | $K=K_{sp}K_f$ | [14](#14-complex-ions) |

</details>

---

<a id="1-what-is-an-acid-what-is-a-ba"></a>
## 1. What is an acid, what is a base?

![1. What is an acid, what is a base?](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Acid | Base |
|---|---|---|
| Arrhenius | gives $\mathrm{H^+}$ in water | gives $\mathrm{OH^-}$ in water |
| Brønsted | gives a proton | takes a proton |
| Lewis | takes an electron pair | gives an electron pair |

$$\mathrm{NH_3+H_2O\rightleftharpoons NH_4^++OH^-}$$

**Conjugate pairs** differ by one $\mathrm{H^+}$: $\mathrm{NH_4^+/NH_3}$ and $\mathrm{H_2O/OH^-}$.

- the **stronger** the acid, the **weaker** its conjugate base
- both roles possible (amphiprotic): $\mathrm{H_2O}$, $\mathrm{HCO_3^-}$, $\mathrm{H_2PO_4^-}$

> [!NOTE]
> $\mathrm{BF_3}$ and $\mathrm{Al^{3+}}$ are only Lewis acids. They have no proton to give.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- "Conjugate", "Lewis".

**When does it fail?** A conjugate pair differs by exactly **one** $\mathrm{H^+}$.

**Do not mix it up with.** **Brønsted:** proton. **Lewis:** electron pair.

**Small example.** Conjugate base of $\mathrm{H_2PO_4^-}$?

$\mathrm{HPO_4^{2-}}$.

**30-second question.** Strong acid: its conjugate base?

<details><summary>Answer</summary>

Very weak.

</details>

</details>

📖 [Lesson 1: An acid gives a proton away](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2)

---

<a id="2-water-and-ph"></a>
## 2. Water and pH

![2. Water and pH](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{H_2O\rightleftharpoons H^++OH^-}$$

$$\boxed{K_w=\mathrm{[H^+][OH^-]}=10^{-14}}$$

$$\boxed{\mathrm{pH}=-\log\mathrm{[H^+]},\qquad\mathrm{pH+pOH}=14}$$

| | $\mathrm{[H^+]}$ | pH |
|---|---|---|
| acidic | $>\mathrm{[OH^-]}$ | below $7$ |
| neutral | $=\mathrm{[OH^-]}$ | $7$ |
| basic | $\lt\mathrm{[OH^-]}$ | above $7$ |

- one step of pH is a factor $10$
- heat makes $K_w$ larger: at $60\ ^\circ\text{C}$ neutral water has pH $6.5$

> [!WARNING]
> pH $7$ means neutral only at $25\ ^\circ\text{C}$. pH can also be negative or above $14$ (very concentrated solutions).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Neutral, pH, $K_w$, temperature.

**When does it fail?** pH $7$ is neutral only at $25\ °$C.

**Do not mix it up with.** Neutral means $[\mathrm{H^+}]=[\mathrm{OH^-}]$.

**Small example.** $[\mathrm{OH^-}]=10^{-4}$ at $25\ °$C. pH?

$14-4=10$.

**30-second question.** pH falls by $1$. $[\mathrm{H^+}]$?

<details><summary>Answer</summary>

Ten times larger.

</details>

</details>

📖 [Lesson 2: Water splits itself: the pH scale](./00-learn.md#l2) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [A7](./02-solved-numericals.md#a7) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JA1](./06-iit-jee.md#ja1)

---

<a id="3-strong-acids-and-bases"></a>
## 3. Strong acids and bases

![3. Strong acids and bases](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

They ionise completely.

- acids: HCl, HBr, HI, $\mathrm{HNO_3}$, $\mathrm{HClO_4}$, $\mathrm{H_2SO_4}$ (first step)
- bases: NaOH, KOH, $\mathrm{Ba(OH)_2}$, $\mathrm{Ca(OH)_2}$ (what dissolves)

$$\mathrm{[H^+]}=c\qquad\text{or}\qquad\mathrm{[OH^-]}=n\cdot c$$

**Mixing acid and base:** count moles, subtract, divide by the **total** volume.

**Very dilute** (below about $10^{-6}$ M): water counts, too.
$$\mathrm{[H^+]}=\frac{c+\sqrt{c^2+4K_w}}2$$

> [!WARNING]
> $10^{-8}$ M HCl has pH $6.98$, not $8$. An acid never gives a basic solution.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- HCl, $\mathrm{HNO_3}$, NaOH, KOH, $\mathrm{Ba(OH)_2}$.

**When does it fail?** Below about $10^{-6}$ M the water counts too.

**Do not mix it up with.** $\mathrm{Ba(OH)_2}$ gives **two** $\mathrm{OH^-}$.

**Small example.** $0.02$ M HCl?

$-\log0.02=1.7$.

**30-second question.** $10^{-8}$ M NaOH: pH above or below $7$?

<details><summary>Answer</summary>

Slightly above.

</details>

</details>

📖 [Lesson 3: Strong acids and bases: just count](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5)

---

<a id="4-weak-acids"></a>
## 4. Weak acids

![4. Weak acids](./assets/cards/c4.webp)

🎬 **Moving picture.** A strong acid is split completely. In a weak acid molecules split and join all the time, only few ions are there.

![Moving picture: weak](./assets/anim/weak.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{CH_3COOH\rightleftharpoons CH_3COO^-+H^+}$$

$$K_a=\frac{\mathrm{[H^+][A^-]}}{\mathrm{[HA]}}=\frac{c\alpha^2}{1-\alpha}$$

For small $\alpha$ (below about $5\%$):
$$\boxed{\mathrm{[H^+]}=\sqrt{K_ac},\qquad\alpha=\sqrt{\frac{K_a}c}}$$

$$\mathrm{pH}=\frac12(\mathrm pK_a-\log c)$$

**Ostwald's dilution law:** more water, larger $\alpha$, but **less** $\mathrm{[H^+]}$.

> [!TIP]
> Test: is $\dfrac c{K_a}$ larger than about $400$? Then the short formula is good. If not, solve $c\alpha^2+K_a\alpha-K_a=0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Only a weak acid in water.

**When does it fail?** The root is good only for small $\alpha$ (below about $5\%$).

**Do not mix it up with.** Dilution: $\alpha$ **grows**, $[\mathrm{H^+}]$ **falls**.

**Small example.** $c=0.01$, $K_a=10^{-6}$?

$[\mathrm{H^+}]=10^{-4}$, pH $4$.

**30-second question.** Does $K_a$ change on dilution?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 4: Weak acids: most stay together](./00-learn.md#l4) · ✏️ [B7](./02-solved-numericals.md#b7) [M3](./02-solved-numericals.md#m3) [A14](./02-solved-numericals.md#a14) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA1](./06-iit-jee.md#ja1)

---

<a id="5-weak-bases-and-partners"></a>
## 5. Weak bases and partners

![5. Weak bases and partners](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{[OH^-]}=\sqrt{K_bc},\qquad\mathrm{pOH}=\frac12(\mathrm pK_b-\log c)$$

For an acid and **its** conjugate base:
$$\boxed{K_a\cdot K_b=K_w,\qquad\mathrm pK_a+\mathrm pK_b=14}$$

| Pair | $\mathrm pK_a$ | $\mathrm pK_b$ |
|---|---|---|
| $\mathrm{CH_3COOH/CH_3COO^-}$ | $4.74$ | $9.26$ |
| $\mathrm{NH_4^+/NH_3}$ | $9.26$ | $4.74$ |
| $\mathrm{HCN/CN^-}$ | $9.21$ | $4.79$ |
| $\mathrm{HF/F^-}$ | $3.17$ | $10.83$ |

> [!WARNING]
> It is only a coincidence that acetic acid and ammonia have the same number. They are not partners.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Ammonia or the partner of a weak acid.

**When does it fail?** The root gives $[\mathrm{OH^-}]$: one step more to the pH.

**Do not mix it up with.** $K_aK_b=K_w$ only for **partners**.

**Small example.** $K_a=10^{-5}$. $K_b$ of its anion?

$10^{-9}$.

**30-second question.** pOH $3$: pH?

<details><summary>Answer</summary>

$11$.

</details>

</details>

📖 [Lesson 5: The mirror: weak bases, and partners](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) · 🎓 [JM4](./06-iit-jee.md#jm4)

---

<a id="6-the-common-ion-effect"></a>
## 6. The common ion effect

![6. The common ion effect](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Add an ion that is already in the equilibrium, and the weak acid is pushed back.

**Example:** $0.1$ M acetic acid

| Solution | $\mathrm{[H^+]}$ | $\alpha$ |
|---|---|---|
| alone | $1.34\times10^{-3}$ | $1.3\%$ |
| with $0.1$ M $\mathrm{CH_3COONa}$ | $1.8\times10^{-5}$ | $0.018\%$ |
| with $0.1$ M HCl | $0.1$ | $0.018\%$ |

With a strong partner that fixes one ion at $c'$:
$$\alpha\approx\frac{K_a}{c'}$$

> [!NOTE]
> The same happens with solids: AgCl dissolves much less in salt water than in water.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A weak acid with its salt or with a strong acid.

**When does it fail?** $\sqrt{K_ac}$ fails, since $\mathrm{H^+}$ and the anion are not equal.

**Do not mix it up with.** $K_a$ stays, $\alpha$ falls.

**Small example.** $0.1$ M acid, $K_a=10^{-5}$, with $0.01$ M HCl. $\alpha$?

$\dfrac{10^{-5}}{0.01}=10^{-3}$.

**30-second question.** AgCl in NaCl solution?

<details><summary>Answer</summary>

Less soluble.

</details>

</details>

📖 [Lesson 6: Pushed back: the common ion](./00-learn.md#l6) · ✏️ [B10](./02-solved-numericals.md#b10) [M4](./02-solved-numericals.md#m4) [M12](./02-solved-numericals.md#m12) [A4](./02-solved-numericals.md#a4) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6)

---

<a id="7-salts-in-water"></a>
## 7. Salts in water

![7. Salts in water](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Ions of **strong** parents do nothing. Ions of **weak** parents react with water (hydrolysis).

| Salt of | Example | pH at $25\ ^\circ\text{C}$ |
|---|---|---|
| strong acid, strong base | NaCl | $7$ |
| weak acid, strong base | $\mathrm{CH_3COONa}$ | $7+\dfrac12(\mathrm pK_a+\log c)$ |
| strong acid, weak base | $\mathrm{NH_4Cl}$ | $7-\dfrac12(\mathrm pK_b+\log c)$ |
| both weak | $\mathrm{CH_3COONH_4}$ | $7+\dfrac12(\mathrm pK_a-\mathrm pK_b)$ |

$$\mathrm{CH_3COO^-+H_2O\rightleftharpoons CH_3COOH+OH^-},\qquad K_h=\frac{K_w}{K_a}$$

> [!TIP]
> Do not learn the table. The ion is a weak base with $K_b=\dfrac{K_w}{K_a}$, and you know how to do weak bases.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- "pH of a salt solution".

**When does it fail?** Ions of strong acids and bases do nothing.

**Do not mix it up with.** Weak acid's anion: basic. Weak base's cation: acidic.

**Small example.** KCN?

Basic: HCN is weak.

**30-second question.** $\mathrm{FeCl_3}$ solution?

<details><summary>Answer</summary>

Acidic.

</details>

</details>

📖 [Lesson 7: Salt water that is not neutral](./00-learn.md#l7) · ✏️ [B11](./02-solved-numericals.md#b11) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [M7](./02-solved-numericals.md#m7) [A8](./02-solved-numericals.md#a8) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="8-buffers"></a>
## 8. Buffers

![8. Buffers](./assets/cards/c8.webp)

🎬 **Moving picture.** The same drops of acid fall into water and into a buffer. Watch both pH meters.

![Moving picture: buffer](./assets/anim/buffer.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A weak acid **and** its conjugate base, both in good amounts.

$$\boxed{\mathrm{pH}=\mathrm pK_a+\log\frac{\text{base}}{\text{acid}}}$$

- added $\mathrm{H^+}$ is caught by the base: $\mathrm{A^-+H^+\to HA}$
- added $\mathrm{OH^-}$ is caught by the acid: $\mathrm{HA+OH^-\to A^-+H_2O}$
- the pH depends on the **ratio**. A little water changes nothing
- works well from $\mathrm pK_a-1$ to $\mathrm pK_a+1$, best at $\mathrm pK_a$

**Three ways to make one:** mix acid and salt; weak acid + **half** the NaOH; salt + a little HCl.

> [!TIP]
> Put **moles** into the log. The volume cancels.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Weak acid and its salt, or strong base added in too small amount.

**When does it fail?** HCl with NaCl is no buffer.

**Do not mix it up with.** Use **moles** in the ratio: the volume cancels.

**Small example.** Salt to acid $10:1$, $\mathrm pK_a=5$?

pH $6$.

**30-second question.** Best buffer at which pH?

<details><summary>Answer</summary>

At pH $=\mathrm pK_a$.

</details>

</details>

📖 [Lesson 8: The buffer: a pH that does not move](./00-learn.md#l8) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A6](./02-solved-numericals.md#a6) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="9-titration-curves-and-indicat"></a>
## 9. Titration curves and indicators

![9. Titration curves and indicators](./assets/cards/c9.webp)

🎬 **Moving picture.** Titration of a weak and of a strong acid with NaOH (computed curves). The point stops at half way and at the equivalence point.

![Moving picture: curve](./assets/anim/curve.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Titration | Equivalence point | Indicator |
|---|---|---|
| strong acid, strong base | $7$ | both |
| weak acid, strong base | above $7$ | phenolphthalein |
| weak base, strong acid | below $7$ | methyl orange, methyl red |
| weak, weak | no steep part | none |

**Half way** to the equivalence point: $\mathrm{pH}=\mathrm pK_a$.

**Indicator:** a weak acid HIn with two colours. It changes from about $\mathrm pK_{In}-1$ to $\mathrm pK_{In}+1$.

> [!NOTE]
> Methyl orange $3.1$ to $4.4$ (red to yellow). Phenolphthalein $8.2$ to $10$ (colourless to pink).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "Titrated", "after ... mL", "which indicator".

**When does it fail?** The equivalence point is not always at $7$.

**Do not mix it up with.** Start: weak acid. Middle: buffer. Equivalence: salt. After: strong base.

**Small example.** Half way: pH?

$\mathrm pK_a$.

**30-second question.** Weak acid with strong base: indicator?

<details><summary>Answer</summary>

Phenolphthalein.

</details>

</details>

📖 [Lesson 9: Drop by drop: the titration curve](./00-learn.md#l9) · ✏️ [M15](./02-solved-numericals.md#m15) [A5](./02-solved-numericals.md#a5) [A15](./02-solved-numericals.md#a15) · 🎓 [JA3](./06-iit-jee.md#ja3)

---

<a id="10-solubility-product"></a>
## 10. Solubility product

![10. Solubility product](./assets/cards/c10.webp)

🎬 **Moving picture.** Ions leave the crystal and come back equally fast. After NaCl is added, more silver ions go back: the crystal grows.

![Moving picture: ksp](./assets/anim/ksp.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{AgCl(s)\rightleftharpoons Ag^+(aq)+Cl^-(aq)}$$

$$\boxed{K_{sp}=[\text{cation}]^m[\text{anion}]^n}$$

| Type | Example | $K_{sp}$ |
|---|---|---|
| $1:1$ | AgCl, $\mathrm{BaSO_4}$ | $s^2$ |
| $1:2$, $2:1$ | $\mathrm{CaF_2}$, $\mathrm{Ag_2CrO_4}$ | $4s^3$ |
| $1:3$ | $\mathrm{Al(OH)_3}$ | $27s^4$ |
| $3:2$ | $\mathrm{Ca_3(PO_4)_2}$ | $108s^5$ |

**Does it fall out?** Compare $Q$ (same formula, present concentrations):

- $Q>K_{sp}$: precipitate
- $Q=K_{sp}$: just saturated
- $Q\lt K_{sp}$: more can dissolve

> [!WARNING]
> After mixing two solutions, first correct **both** concentrations for the new volume.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- "Solubility", "saturated", "falls out".

**When does it fail?** Compare $K_{sp}$ directly only for the same type of formula.

**Do not mix it up with.** AB: $s^2$. $\mathrm{A_2B}$: $4s^3$.

**Small example.** $K_{sp}=4\times10^{-12}$, type $\mathrm{AB_2}$?

$s^3=10^{-12}$, $s=10^{-4}$ M.

**30-second question.** $Q\lt K_{sp}$?

<details><summary>Answer</summary>

Nothing falls out.

</details>

</details>

📖 [Lesson 10: How much of a solid dissolves?](./00-learn.md#l10) · ✏️ [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13) [M14](./02-solved-numericals.md#m14) · 🎓 [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6) [JA9](./06-iit-jee.md#ja9)

---

<a id="11-acids-with-several-steps"></a>
## 11. Acids with several steps

![11. Acids with several steps](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{H_2CO_3\rightleftharpoons HCO_3^-+H^+}\quad K_1\qquad\mathrm{HCO_3^-\rightleftharpoons CO_3^{2-}+H^+}\quad K_2$$

If $K_1\gg K_2$:

- the first step alone gives the pH: $\sqrt{K_1c}$
- $\mathrm{[CO_3^{2-}]}\approx K_2$, whatever $c$ is
- overall: $\mathrm{[H^+]^2}\dfrac{\mathrm{[CO_3^{2-}]}}{\mathrm{[H_2CO_3]}}=K_1K_2$

**The middle ion** ($\mathrm{NaHCO_3}$, $\mathrm{NaH_2PO_4}$):
$$\boxed{\mathrm{pH}=\frac{\mathrm pK_1+\mathrm pK_2}2}$$

nearly without influence of $c$.

> [!NOTE]
> In a solution of $\mathrm{H_2S}$ with extra acid use $K_1K_2$. The strong acid fixes $\mathrm{[H^+]}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- $\mathrm{H_2CO_3}$, $\mathrm{H_2S}$, $\mathrm{H_2SO_4}$, $\mathrm{NaHCO_3}$.

**When does it fail?** The second step is not always negligible: see $\mathrm{H_2SO_4}$.

**Do not mix it up with.** Middle ion: $\dfrac{\mathrm pK_1+\mathrm pK_2}2$.

**Small example.** $\mathrm pK_1=4$, $\mathrm pK_2=8$: salt NaHA?

pH $6$.

**30-second question.** Why is $K_2\lt K_1$?

<details><summary>Answer</summary>

$\mathrm{H^+}$ must leave a negative ion.

</details>

</details>

📖 [Lesson 12: Acids that give twice](./00-learn.md#l12) · ✏️ [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) [A8](./02-solved-numericals.md#a8) [A13](./02-solved-numericals.md#a13) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2) [JA9](./06-iit-jee.md#ja9)

---

<a id="12-mixtures"></a>
## 12. Mixtures

![12. Mixtures](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Mixture | $\mathrm{[H^+]}$ |
|---|---|
| two strong acids | $\dfrac{c_1V_1+c_2V_2}{V_1+V_2}$ |
| two weak acids | $\sqrt{K_1c_1+K_2c_2}$ |
| strong $c_1$, weak $K,c_2$ | $\approx c_1$, and $\mathrm{[A^-]}\approx\dfrac{Kc_2}{c_1}$ |

**Weak acid + NaOH:** which case?

- too little NaOH: **buffer**
- exactly enough: **salt**, pH above $7$
- too much: the rest of NaOH decides

> [!TIP]
> Always do the reaction first, as if it went to the end. Only then think about equilibrium.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Two solutions are mixed, or two acids are in one.

**When does it fail?** Do not add pH values.

**Do not mix it up with.** First the **reaction** in moles, then the equilibrium.

**Small example.** Strong $0.1$ M with weak acid?

The strong one alone gives the pH.

**30-second question.** Two weak acids?

<details><summary>Answer</summary>

$\sqrt{K_1c_1+K_2c_2}$.

</details>

</details>

📖 [Lesson 14: Which case is it? The big decision](./00-learn.md#l14) · ✏️ [M1](./02-solved-numericals.md#m1) [M8](./02-solved-numericals.md#m8) [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA10](./06-iit-jee.md#ja10)

---

<a id="13-solubility-harder-cases"></a>
## 13. Solubility: harder cases

![13. Solubility: harder cases](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Common ion** $c'$: $s\approx\dfrac{K_{sp}}{c'}$ for a $1:1$ salt.

**Two salts with one ion** (AgCl, AgBr):
$$\mathrm{[Ag^+]}=\sqrt{K_1+K_2}$$

**Selective precipitation:** the ion whose $K_{sp}$ is reached first falls out. When the second starts, both constants hold with the same $\mathrm{[Ag^+]}$:
$$\frac{\mathrm{[Br^-]}}{\mathrm{[Cl^-]}}=\frac{K_{sp}(\mathrm{AgBr})}{K_{sp}(\mathrm{AgCl})}$$

**Group analysis:**

- $\mathrm{H_2S}$ in **acid**: only CuS, PbS, HgS, … ($\mathrm{S^{2-}}$ is tiny)
- $\mathrm{H_2S}$ in a **base**: also ZnS, MnS, NiS, CoS
- $\mathrm{NH_3}$ with $\mathrm{NH_4Cl}$: $\mathrm{Fe(OH)_3}$ and $\mathrm{Al(OH)_3}$ fall out, $\mathrm{Mg(OH)_2}$ does not

> [!NOTE]
> Salts of weak acids ($\mathrm{CaCO_3}$, $\mathrm{CaF_2}$, sulphides) dissolve better in acid, because $\mathrm{H^+}$ takes the anion away. AgCl does not.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Two salts with a common ion, or pH decides what falls out.

**When does it fail?** $\sqrt{K_{sp}}$ of the less soluble salt is wrong here.

**Do not mix it up with.** One solution has **one** $[\mathrm{Ag^+}]$ for both salts.

**Small example.** $K_1=9\times10^{-10}$, $K_2=16\times10^{-10}$ (type AB). $[\mathrm{Ag^+}]$?

$\sqrt{25\times10^{-10}}=5\times10^{-5}$ M.

**30-second question.** Acid added to CuS or FeS: which dissolves?

<details><summary>Answer</summary>

FeS: larger $K_{sp}$.

</details>

</details>

📖 [Lesson 11: Who falls out first?](./00-learn.md#l11), [Lesson 13: How to dissolve a stubborn salt](./00-learn.md#l13) · ✏️ [A2](./02-solved-numericals.md#a2) [A9](./02-solved-numericals.md#a9) [A10](./02-solved-numericals.md#a10) [A12](./02-solved-numericals.md#a12) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7) [JA8](./06-iit-jee.md#ja8)

---

<a id="14-complex-ions"></a>
## 14. Complex ions

![14. Complex ions](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{Ag^++2NH_3\rightleftharpoons[Ag(NH_3)_2]^+}\qquad K_f=1.6\times10^7$$

Add the equations, multiply the constants:
$$\mathrm{AgCl+2NH_3\rightleftharpoons[Ag(NH_3)_2]^++Cl^-},\qquad K=K_{sp}K_f$$

In $c$ molar ammonia:
$$\boxed{\frac s{c-2s}=\sqrt{K_{sp}K_f}}$$

| Salt | $K_{sp}K_f$ | in ammonia |
|---|---|---|
| AgCl | $2.9\times10^{-3}$ | dissolves |
| AgBr | $8\times10^{-6}$ | only a little |
| AgI | $1.4\times10^{-9}$ | does not dissolve |

> [!WARNING]
> Too much of a common ion can also **dissolve** a salt: AgCl in strong HCl forms $\mathrm{[AgCl_2]^-}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Ammonia or cyanide with a solid.

**When does it fail?** The free ligand is less than at the start: $2$ per metal ion are used.

**Do not mix it up with.** Add the equations: multiply $K_{sp}$ and $K_f$.

**Small example.** $K_{sp}=10^{-10}$, $K_f=10^{8}$?

$K=10^{-2}$.

**30-second question.** AgI ($8\times10^{-17}$) in ammonia?

<details><summary>Answer</summary>

Hardly dissolves.

</details>

</details>

📖 [Lesson 13: How to dissolve a stubborn salt](./00-learn.md#l13) · ✏️ [A11](./02-solved-numericals.md#a11) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7) [JA8](./06-iit-jee.md#ja8)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Acids, bases, partners | [B1](./02-solved-numericals.md#b1--partners), [B2](./02-solved-numericals.md#b2--lewis), [P2](./03-practice.md#p2--one-more-proton), [P4](./03-practice.md#p4--weak-acid-strong-partner), [P11](./03-practice.md#p11--boron-again) | [P7](./03-practice.md#p7--reading-the-constant) | [A7](./02-solved-numericals.md#a7--true-or-false-in-water) |
| pH of strong ones | [B3](./02-solved-numericals.md#b3--strong-acid), [B4](./02-solved-numericals.md#b4--two-hydroxides), [B5](./02-solved-numericals.md#b5--backwards), [P1](./03-practice.md#p1--nitric-acid), [P3](./03-practice.md#p3--the-other-scale), [P5](./03-practice.md#p5--how-many-times), [P6](./03-practice.md#p6--lye) | [M1](./02-solved-numericals.md#m1--acid-and-base-mixed), [M2](./02-solved-numericals.md#m2--very-dilute-acid), [P16](./03-practice.md#p16--two-acids-mixed), [P17](./03-practice.md#p17--ten-times-water) | [P31](./03-practice.md#p31--very-dilute-base) |
| Temperature | [B6](./02-solved-numericals.md#b6--hot-water) | [P26](./03-practice.md#p26--body-temperature) | [A7](./02-solved-numericals.md#a7--true-or-false-in-water) |
| Weak acids and bases | [B7](./02-solved-numericals.md#b7--vinegar), [B8](./02-solved-numericals.md#b8--ammonia), [B9](./02-solved-numericals.md#b9--from-the-base-to-the-acid) | [M3](./02-solved-numericals.md#m3--dilution), [P18](./03-practice.md#p18--from-alpha-to-k), [P19](./03-practice.md#p19--cyanide-ion), [P20](./03-practice.md#p20--hydrocyanic-acid) | [A3](./02-solved-numericals.md#a3--two-weak-acids), [A14](./02-solved-numericals.md#a14--twice-as-far-apart), [P40](./03-practice.md#p40--two-weak-acids-compared), [P44](./03-practice.md#p44--nearly-all) |
| Common ion | [B10](./02-solved-numericals.md#b10--common-ion) | [M4](./02-solved-numericals.md#m4--with-a-strong-acid), [P28](./03-practice.md#p28--ammonia-pushed-back) | [A4](./02-solved-numericals.md#a4--strong-and-weak) |
| Salts | [B11](./02-solved-numericals.md#b11--salts-in-water), [P8](./03-practice.md#p8--iron-salt), [P9](./03-practice.md#p9--potash), [P10](./03-practice.md#p10--saltpetre) | [M5](./02-solved-numericals.md#m5--sodium-acetate), [M6](./02-solved-numericals.md#m6--ammonium-chloride), [M7](./02-solved-numericals.md#m7--both-partners-weak), [P22](./03-practice.md#p22--fluoride) | [A1](./02-solved-numericals.md#a1--baking-soda), [A8](./02-solved-numericals.md#a8--matching-which-ph), [P33](./03-practice.md#p33--phosphate), [P35](./03-practice.md#p35--end-point-with-ammonia) |
| Buffers | [B12](./02-solved-numericals.md#b12--is-it-a-buffer), [B13](./02-solved-numericals.md#b13--equal-amounts), [P14](./03-practice.md#p14--blood) | [M8](./02-solved-numericals.md#m8--half-neutralised), [M9](./02-solved-numericals.md#m9--a-buffer-at-work), [M10](./02-solved-numericals.md#m10--basic-buffer), [P21](./03-practice.md#p21--three-to-one), [P29](./03-practice.md#p29--weighing-the-salt) | [A6](./02-solved-numericals.md#a6--making-a-buffer), [P34](./03-practice.md#p34--half-way-with-ammonia), [P38](./03-practice.md#p38--which-are-buffers), [P43](./03-practice.md#p43--base-into-a-buffer), [P45](./03-practice.md#p45--breathing) |
| Titration, indicators | [P15](./03-practice.md#p15--colour) | [M15](./02-solved-numericals.md#m15--the-right-indicator), [P30](./03-practice.md#p30--ammonia-and-acid) | [A5](./02-solved-numericals.md#a5--along-the-titration-curve), [A15](./02-solved-numericals.md#a15--inside-an-indicator) |
| Solubility | [B14](./02-solved-numericals.md#b14--silver-chloride), [B15](./02-solved-numericals.md#b15--will-it-fall-out), [P12](./03-practice.md#p12--a-longer-formula), [P13](./03-practice.md#p13--x-ray-meal) | [M11](./02-solved-numericals.md#m11--two-silver-ions), [M12](./02-solved-numericals.md#m12--salt-water), [M13](./02-solved-numericals.md#m13--which-dissolves-better), [M14](./02-solved-numericals.md#m14--milk-of-magnesia), [P23](./03-practice.md#p23--lead-iodide), [P24](./03-practice.md#p24--fluoride-in-the-water), [P25](./03-practice.md#p25--mixing-halves), [P27](./03-practice.md#p27--lime-water) | [P36](./03-practice.md#p36--rust-in-water), [P37](./03-practice.md#p37--silver-in-excess), [P39](./03-practice.md#p39--matching-solubility), [P42](./03-practice.md#p42--three-types) |
| Several steps | [B1](./02-solved-numericals.md#b1--partners) | [P19](./03-practice.md#p19--cyanide-ion) | [A1](./02-solved-numericals.md#a1--baking-soda), [A2](./02-solved-numericals.md#a2--separating-metals), [A13](./02-solved-numericals.md#a13--sulphuric-acid-second-step), [P32](./03-practice.md#p32--the-second-ion) |
| Selective, complex | [B15](./02-solved-numericals.md#b15--will-it-fall-out) | [M12](./02-solved-numericals.md#m12--salt-water) | [A2](./02-solved-numericals.md#a2--separating-metals), [A9](./02-solved-numericals.md#a9--bromide-first), [A10](./02-solved-numericals.md#a10--two-salts-in-one-glass), [A11](./02-solved-numericals.md#a11--dissolving-in-ammonia), [A12](./02-solved-numericals.md#a12--why-add-ammonium-chloride), [P41](./03-practice.md#p41--dissolving-in-a-buffer) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $\mathrm{pH}=-\log\mathrm{[H^+]}$, $K_w=10^{-14}$ at $25\ ^\circ\text{C}$. Weak acid: $\mathrm{[H^+]}=\sqrt{K_ac}$. Partners: $K_aK_b=K_w$. Salt of a weak acid is basic, of a weak base acidic. Buffer: $\mathrm{pH}=\mathrm pK_a+\log\frac{\text{base}}{\text{acid}}$. Middle ion: mean of both $\mathrm pK$. Precipitate if $Q>K_{sp}$; compare $s$, not $K_{sp}$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
