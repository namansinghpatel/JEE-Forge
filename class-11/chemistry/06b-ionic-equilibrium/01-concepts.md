# Ionic Equilibrium — Concepts

> **Class 11 · Chemistry · Chapter 6b** — acids and bases, pH, weak acids, salts in water, buffers, indicators, solubility product
> **Prerequisites:** [Chemical Equilibrium](../06-chemical-equilibrium/01-concepts.md) (this is the second half of Chapter 6) and logarithms
> **JEE weightage:** Very high: at least one question in almost every JEE Main paper. Buffers and $K_{sp}$ also come in Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 🗺️ Concept map

![Ionic Equilibrium concept map](./assets/cards/c0.webp)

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

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Acids, bases, partners | [B1](./02-solved-numericals.md#b1), [B2](./02-solved-numericals.md#b2), [P2](./03-practice.md#p2), [P4](./03-practice.md#p4), [P11](./03-practice.md#p11) | [P7](./03-practice.md#p7) | [A7](./02-solved-numericals.md#a7) |
| pH of strong ones | [B3](./02-solved-numericals.md#b3), [B4](./02-solved-numericals.md#b4), [B5](./02-solved-numericals.md#b5), [P1](./03-practice.md#p1), [P3](./03-practice.md#p3), [P5](./03-practice.md#p5), [P6](./03-practice.md#p6) | [M1](./02-solved-numericals.md#m1), [M2](./02-solved-numericals.md#m2), [P16](./03-practice.md#p16), [P17](./03-practice.md#p17) | [P31](./03-practice.md#p31) |
| Temperature | [B6](./02-solved-numericals.md#b6) | [P26](./03-practice.md#p26) | [A7](./02-solved-numericals.md#a7) |
| Weak acids and bases | [B7](./02-solved-numericals.md#b7), [B8](./02-solved-numericals.md#b8), [B9](./02-solved-numericals.md#b9) | [M3](./02-solved-numericals.md#m3), [P18](./03-practice.md#p18), [P19](./03-practice.md#p19), [P20](./03-practice.md#p20) | [A3](./02-solved-numericals.md#a3), [A14](./02-solved-numericals.md#a14), [P40](./03-practice.md#p40), [P44](./03-practice.md#p44) |
| Common ion | [B10](./02-solved-numericals.md#b10) | [M4](./02-solved-numericals.md#m4), [P28](./03-practice.md#p28) | [A4](./02-solved-numericals.md#a4) |
| Salts | [B11](./02-solved-numericals.md#b11), [P8](./03-practice.md#p8), [P9](./03-practice.md#p9), [P10](./03-practice.md#p10) | [M5](./02-solved-numericals.md#m5), [M6](./02-solved-numericals.md#m6), [M7](./02-solved-numericals.md#m7), [P22](./03-practice.md#p22) | [A1](./02-solved-numericals.md#a1), [A8](./02-solved-numericals.md#a8), [P33](./03-practice.md#p33), [P35](./03-practice.md#p35) |
| Buffers | [B12](./02-solved-numericals.md#b12), [B13](./02-solved-numericals.md#b13), [P14](./03-practice.md#p14) | [M8](./02-solved-numericals.md#m8), [M9](./02-solved-numericals.md#m9), [M10](./02-solved-numericals.md#m10), [P21](./03-practice.md#p21), [P29](./03-practice.md#p29) | [A6](./02-solved-numericals.md#a6), [P34](./03-practice.md#p34), [P38](./03-practice.md#p38), [P43](./03-practice.md#p43), [P45](./03-practice.md#p45) |
| Titration, indicators | [P15](./03-practice.md#p15) | [M15](./02-solved-numericals.md#m15), [P30](./03-practice.md#p30) | [A5](./02-solved-numericals.md#a5), [A15](./02-solved-numericals.md#a15) |
| Solubility | [B14](./02-solved-numericals.md#b14), [B15](./02-solved-numericals.md#b15), [P12](./03-practice.md#p12), [P13](./03-practice.md#p13) | [M11](./02-solved-numericals.md#m11), [M12](./02-solved-numericals.md#m12), [M13](./02-solved-numericals.md#m13), [M14](./02-solved-numericals.md#m14), [P23](./03-practice.md#p23), [P24](./03-practice.md#p24), [P25](./03-practice.md#p25), [P27](./03-practice.md#p27) | [P36](./03-practice.md#p36), [P37](./03-practice.md#p37), [P39](./03-practice.md#p39), [P42](./03-practice.md#p42) |
| Several steps | [B1](./02-solved-numericals.md#b1) | [P19](./03-practice.md#p19) | [A1](./02-solved-numericals.md#a1), [A2](./02-solved-numericals.md#a2), [A13](./02-solved-numericals.md#a13), [P32](./03-practice.md#p32) |
| Selective, complex | [B15](./02-solved-numericals.md#b15) | [M12](./02-solved-numericals.md#m12) | [A2](./02-solved-numericals.md#a2), [A9](./02-solved-numericals.md#a9), [A10](./02-solved-numericals.md#a10), [A11](./02-solved-numericals.md#a11), [A12](./02-solved-numericals.md#a12), [P41](./03-practice.md#p41) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $\mathrm{pH}=-\log\mathrm{[H^+]}$, $K_w=10^{-14}$ at $25\ ^\circ\text{C}$. Weak acid: $\mathrm{[H^+]}=\sqrt{K_ac}$. Partners: $K_aK_b=K_w$. Salt of a weak acid is basic, of a weak base acidic. Buffer: $\mathrm{pH}=\mathrm pK_a+\log\frac{\text{base}}{\text{acid}}$. Middle ion: mean of both $\mathrm pK$. Precipitate if $Q>K_{sp}$; compare $s$, not $K_{sp}$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
