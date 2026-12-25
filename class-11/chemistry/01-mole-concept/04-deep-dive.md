# Mole Concept — Deep Dive

> The habits that make stoichiometry fast and safe. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Three questions before any calculation](#1-three-questions)
2. [Molecules, atoms, ions, electrons](#2-what-is-counted)
3. [The reaction table](#3-reaction-table)
4. [Purity and yield: which way to multiply?](#4-purity-yield)
5. [Mixtures: the average trick](#5-average)
6. [What happens to concentration when…](#6-solutions)
7. [Why the n-factor changes](#7-n-factor)
8. [Acid carbonate or carbonate?](#8-carbonate)
9. [From a drop of water to the Sun](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-three-questions"></a>
## 1. Three questions before any calculation

![1. Three questions before any calculation](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. **What do I know in moles?** Change every given amount into moles at once.
2. **What links the known and the unknown?** A balanced equation, or one kind of atom.
3. **In which unit is the answer wanted?** Leave moles only in the last step.

**Example.** "What volume of oxygen burns $3$ g of ethane?" Moles: $\dfrac{3}{30}=0.1$. Link: $\mathrm{2C_2H_6+7O_2\to4CO_2+6H_2O}$, so $0.35$ mol. Unit: $0.35\times22.4=7.84$ L.

> [!TIP]
> Use **mmol** with mL and mg: mL × molarity = mmol, and mg ÷ molar mass = mmol. The powers of ten disappear.

> [!NOTE]
> Check the size of the answer. A mass of product larger than all reactants together, or a yield above $100\%$, means a mistake.

</details>

---

<a id="2-what-is-counted"></a>
## 2. Molecules, atoms, ions, electrons

![2. Molecules, atoms, ions, electrons](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Underline the counted thing in the question. Then multiply moles by the number per unit:

| For $1$ mol of | Molecules | Atoms | Ions in water | Electrons |
|---|---|---|---|---|
| $\mathrm{CO_2}$ | $1$ | $3$ | none | $22$ |
| $\mathrm{NH_3}$ | $1$ | $4$ | very few | $10$ |
| NaCl | no molecules | $2$ | $2$ | $28$ |
| $\mathrm{Al_2(SO_4)_3}$ | no molecules | $17$ | $5$ | $170$ |

(All numbers in units of $N_A$.)

- Electrons in an ion: add for negative charge, subtract for positive charge. $\mathrm{NH_4^+}$ has $7+4-1=10$.
- **Same mass, which has most atoms?** Compare $\dfrac{\text{atoms in one molecule}}{M}$. The largest wins.

> [!WARNING]
> "Valence electrons" and "electrons" are different questions. $\mathrm{N_3^-}$ has $22$ electrons, but only $16$ valence electrons.

</details>

---

<a id="3-reaction-table"></a>
## 3. The reaction table

![3. The reaction table](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Let the reaction run $\xi$ times (in moles). For $\mathrm{4Al+3O_2\to2Al_2O_3}$ with $0.4$ mol Al and $0.6$ mol $\mathrm{O_2}$:

| | Al | $\mathrm{O_2}$ | $\mathrm{Al_2O_3}$ |
|---|---|---|---|
| Start | $0.4$ | $0.6$ | $0$ |
| Change | $-4\xi$ | $-3\xi$ | $+2\xi$ |
| End | $0$ | $0.3$ | $0.2$ |

$\xi$ can grow until one reactant is gone: Al allows $\dfrac{0.4}{4}=0.1$ and $\mathrm{O_2}$ allows $\dfrac{0.6}{3}=0.2$. The **smaller** value wins: $\xi=0.1$.

> [!IMPORTANT]
> This is where "moles ÷ coefficient" comes from. It is the number of times the reaction can run.

> [!TIP]
> The same table returns in Chemical Equilibrium. There the reaction stops **before** a reactant is used up. Learn it well now.

</details>

---

<a id="4-purity-yield"></a>
## 4. Purity and yield: which way to multiply?

![4. Purity and yield: which way to multiply?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You go | Purity $p$ | Yield $y$ |
|---|---|---|
| forward: sample → product | mass × $p$ | amount × $y$ |
| backward: product → sample | mass ÷ $p$ | amount ÷ $y$ |

**Think:** going backward, you need **more** starting material than the ideal amount. So divide by a number below $1$.

**Chain of steps:** total yield $=y_1y_2y_3\cdots$

**Worked idea.** To get $34$ g of $\mathrm{NH_3}$ with $25\%$ yield you must plan for $\dfrac{34}{0.25}=136$ g. This is $8$ mol, so you need $4$ mol of $\mathrm{N_2}$.

> [!WARNING]
> Apply the yield to the amount from the **limiting** reagent, not to every reactant.

</details>

---

<a id="5-average"></a>
## 5. Mixtures: the average trick

![5. Mixtures: the average trick](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If a mixture behaves like **one** substance with average molar mass $\bar M$, find $\bar M$ first. Then find the fractions:
$$\boxed{x_1 = \frac{\bar M-M_2}{M_1-M_2}}$$

**Example.** $1.84$ g of $\mathrm{CaCO_3}$ and $\mathrm{MgCO_3}$ gives $0.02$ mol of $\mathrm{CO_2}$. So $\bar M=\dfrac{1.84}{0.02}=92$, which is halfway between $100$ and $84$. Equal moles: $0.01$ mol each. Done.

- The same formula gives isotope percentages.
- It works only if each part gives the **same** number of moles of the measured thing.
- For Al and Mg with acid use **equivalent** masses: $\dfrac{27}{3}=9$ and $\dfrac{24}{2}=12$.

> [!NOTE]
> The result is a **mole** fraction. Change to mass at the end if the question wants mass percent.

</details>

---

<a id="6-solutions"></a>
## 6. What happens to concentration when…

![6. What happens to concentration when…](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Action | Moles of solute | Molarity | Molality |
|---|---|---|---|
| Water is added | same | falls | falls |
| Water evaporates | same | rises | rises |
| Solution is warmed | same | falls a little | same |
| Half is poured away | half | **same** | **same** |
| Same solution is added | more | same | same |

**When two solutions react,** do three things in order: millimoles of each ion, reaction table, divide by the **total** volume.

**Spectator ions** only get diluted. In $\mathrm{AgNO_3}$ + NaCl the $\mathrm{Na^+}$ and $\mathrm{NO_3^-}$ ions stay in solution.

> [!TIP]
> Use the charge check at the end: total positive charge = total negative charge. It catches most mistakes.

</details>

---

<a id="7-n-factor"></a>
## 7. Why the n-factor changes

![7. Why the n-factor changes](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The n-factor counts what **happens** to one formula unit.

| Reaction | n-factor |
|---|---|
| $\mathrm{H_3PO_4}$ → $\mathrm{NaH_2PO_4}$ | $1$ |
| $\mathrm{H_3PO_4}$ → $\mathrm{Na_2HPO_4}$ | $2$ |
| $\mathrm{Na_2CO_3}$ → $\mathrm{NaHCO_3}$ (phenolphthalein) | $1$ |
| $\mathrm{Na_2CO_3}$ → $\mathrm{CO_2}$ (methyl orange) | $2$ |
| $\mathrm{KMnO_4}$ → $\mathrm{Mn^{2+}}$, acid | $5$ |
| $\mathrm{KMnO_4}$ → $\mathrm{MnO_2}$, neutral | $3$ |
| $\mathrm{K_2Cr_2O_7}$ → $\mathrm{2Cr^{3+}}$, acid | $6$ |
| $\mathrm{FeC_2O_4}$ → $\mathrm{Fe^{3+}+CO_2}$ | $1+2=3$ |

> [!NOTE]
> $\mathrm{H_3PO_3}$ has three H but gives only **two** as $\mathrm{H^+}$. One H is bonded directly to P. $\mathrm{H_3PO_2}$ gives only one.

> [!TIP]
> Mole ratio in a redox reaction is the **inverse** of the ratio of n-factors. $\mathrm{MnO_4^-}$ ($5$) with $\mathrm{Fe^{2+}}$ ($1$): moles $1:5$.

</details>

---

<a id="8-carbonate"></a>
## 8. Acid carbonate or carbonate?

![8. Acid carbonate or carbonate?](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

When $\mathrm{CO_2}$ goes into NaOH the ratio decides. Let $r=\dfrac{n(\mathrm{NaOH})}{n(\mathrm{CO_2})}$:

| $r$ | In the solution at the end |
|---|---|
| $r\le1$ | $\mathrm{NaHCO_3}$ (extra $\mathrm{CO_2}$ if $r<1$) |
| $1<r<2$ | both $\mathrm{NaHCO_3}$ and $\mathrm{Na_2CO_3}$ |
| $r=2$ | only $\mathrm{Na_2CO_3}$ |
| $r>2$ | $\mathrm{Na_2CO_3}$ and extra NaOH |

**Two reactions:**
$$\mathrm{2NaOH+CO_2\to Na_2CO_3+H_2O}$$

$$\mathrm{Na_2CO_3+CO_2+H_2O\to2NaHCO_3}$$

For $1<r<2$ use two balances: C gives $x+y=n(\mathrm{CO_2})$ and Na gives $2x+y=n(\mathrm{NaOH})$.

> [!NOTE]
> The same thing happens with lime water. It turns milky ($\mathrm{CaCO_3}$), then clear again with more $\mathrm{CO_2}$ (soluble $\mathrm{Ca(HCO_3)_2}$).

</details>

---

<a id="9-astronomy"></a>
## 9. From a drop of water to the Sun

![9. From a drop of water to the Sun](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Thing | About how many |
|---|---|
| Stars in our galaxy | $10^{11}$ |
| Molecules in one breath ($0.5$ L of air) | $10^{22}$ |
| Molecules in one drop of water | $10^{21}$ |
| Molecules in a spoon of water ($18$ mL) | $6\times10^{23}$ |
| Atoms in the Sun | $10^{57}$ |

One drop of water holds about **ten billion times** as many molecules as our galaxy has stars.

**Count the atoms of the Sun yourself:** mass $2\times10^{33}$ g, about three quarters hydrogen and one quarter helium. H: $\dfrac{1.5\times10^{33}}{1}$ mol. He: $\dfrac{0.5\times10^{33}}{4}$ mol. Together about $1.6\times10^{33}$ mol, which is $10^{57}$ atoms.

**Where the atoms come from:** the hydrogen in water was made in the first minutes of the universe. The oxygen was made later, inside stars.

> [!NOTE]
> Between the stars gas is so thin that $1$ g of hydrogen fills a cube about $840$ km wide. See [P42](./03-practice.md#p42--one-gram-of-space).

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Equation balanced **before** any calculation.
- [ ] Atoms, molecules or ions? Underline it.
- [ ] Molar volume: $22.4$ L ($1$ atm) or $22.7$ L ($1$ bar)?
- [ ] $22.4$ L is not for liquids or solids.
- [ ] Limiting reagent: moles **÷ coefficient**.
- [ ] Empirical formula: divide by **atomic** mass, never round $1.5$.
- [ ] H from water: **two** H per molecule.
- [ ] Molality: mass of **solvent**, not of solution.
- [ ] Two solutions mixed: use the **total** volume.
- [ ] $\mathrm{H_2SO_4}$ and $\mathrm{CaCl_2}$ give two $\mathrm{H^+}$ and two $\mathrm{Cl^-}$.
- [ ] Vapour density × $2$ = molar mass.
- [ ] After cooling, water has no gas volume.

</details>

