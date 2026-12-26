# Mole Concept — Concepts

> **Class 11 · Chemistry · Chapter 1** — Some Basic Concepts of Chemistry: laws, moles, formulae, stoichiometry, concentration
> **Prerequisites:** ratios and percentages; [significant figures](../../physics/01-units-measurements/01-concepts.md) (Physics, Chapter 1)
> **JEE weightage:** High. Direct questions every year, and almost every numerical in Physical Chemistry begins here.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Matter and the laws of combination](#1-laws)
2. [Atomic and molecular mass](#2-masses)
3. [The mole](#3-mole)
4. [The mole bridge](#4-bridge)
5. [Percentage composition and formulae](#5-formulae)
6. [Reading a balanced equation](#6-stoichiometry)
7. [Limiting reagent, yield and purity](#7-limiting)
8. [Concentration of solutions](#8-concentration)

**Advanced (JEE Main & Advanced depth):**

9. [Changing one concentration unit into another](#9-converting)
10. [Conservation of atoms: skip the middle steps](#10-atoms)
11. [Titrations, back titrations and n-factor](#11-titration)
12. [Gas analysis, oleum and volume strength](#12-special)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Mole Concept concept map](./assets/cards/c0.webp)

---

<a id="1-laws"></a>
## 1. Matter and the laws of combination

![1. Matter and the laws of combination](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Pure substances** (elements, compounds) have a fixed composition. **Mixtures** do not. A mixture is **homogeneous** (salt water, air) or **heterogeneous** (sand and water).

| Law | In simple words | Example |
|---|---|---|
| Conservation of mass (Lavoisier) | total mass does not change | $10$ g $\mathrm{CaCO_3}\to5.6$ g CaO $+\ 4.4$ g $\mathrm{CO_2}$ |
| Definite proportions (Proust) | one compound, one mass ratio | water is always H : O $=1:8$ |
| Multiple proportions (Dalton) | two compounds of A and B: for a fixed mass of A, the masses of B are in a small whole-number ratio | CO and $\mathrm{CO_2}$: $16:32=1:2$ |
| Gaseous volumes (Gay-Lussac) | gases react in simple volume ratios (same $T$, $P$) | $2$ L $\mathrm{H_2}+1$ L $\mathrm{O_2}\to2$ L steam |
| Avogadro's law | equal volumes of gases at the same $T$, $P$ hold equal numbers of **molecules** | this is why the volume ratios are simple |

**Dalton's atomic theory** explains the first three laws: atoms are only rearranged, never made or destroyed in a chemical reaction.

> [!WARNING]
> Two of Dalton's ideas are now corrected. Atoms **can** be divided (electrons, protons, neutrons). Atoms of one element **can** differ in mass (isotopes).

> [!NOTE]
> Because of isotopes, the law of definite proportions holds only if the isotope mix is the same. $\mathrm{H_2O}$ and $\mathrm{D_2O}$ have different mass ratios.

</details>

---

<a id="2-masses"></a>
## 2. Atomic and molecular mass

![2. Atomic and molecular mass](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$1\ \text{u} = \tfrac{1}{12}\ \text{of the mass of one C-12 atom} = 1.66\times10^{-24}\ \text{g}$$

- **Atomic mass:** the average over the natural isotopes, in u.
- **Molecular mass:** the sum over the atoms of one molecule. $\mathrm{H_2O}$: $2(1)+16=18$ u.
- **Formula mass:** the same sum for ionic solids, which have no molecules. NaCl: $23+35.5=58.5$ u.

**Average atomic mass** (weights are the abundances):
$$\boxed{\bar A = x_1A_1+x_2A_2+\cdots \qquad x_1+x_2+\cdots = 1}$$

> [!TIP]
> The average always lies **between** the isotope masses, and closer to the more common one. For chlorine $35.45$ is much closer to $35$ than to $37$.

> [!NOTE]
> No single chlorine atom has a mass of $35.5$ u. It is an average, like "$2.3$ children per family".

</details>

---

<a id="3-mole"></a>
## 3. The mole

![3. The mole](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A mole is a **number**, like a dozen:
$$\boxed{1\ \text{mole} = 6.022\times10^{23}\ \text{particles} = N_A}$$

**Molar mass** $M$ is the mass of one mole in g/mol. It has the **same number** as the mass of one particle in u. One atom of carbon: $12$ u. One mole of carbon: $12$ g.

$$1\ \text{g} = N_A\ \text{u}$$

| $1$ mol of | Mass | Contains |
|---|---|---|
| O atoms | $16$ g | $N_A$ atoms |
| $\mathrm{O_2}$ | $32$ g | $N_A$ molecules, $2N_A$ atoms |
| $\mathrm{H_2O}$ | $18$ g | $3N_A$ atoms, $10N_A$ electrons |
| $\mathrm{CaCl_2}$ | $111$ g | $N_A\ \mathrm{Ca^{2+}}$ and $2N_A\ \mathrm{Cl^-}$: $3N_A$ ions |

> [!WARNING]
> Always ask "one mole of **what**?" One mole of oxygen **atoms** and one mole of oxygen **molecules** are different amounts.

> [!NOTE]
> Older books define the mole by "$12$ g of carbon-12". Since $2019$ it is defined by the exact number $6.02214076\times10^{23}$. Your calculations do not change.

</details>

---

<a id="4-bridge"></a>
## 4. The mole bridge

![4. The mole bridge](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Everything goes through moles:**
$$\boxed{n = \frac{\text{mass}}{M} = \frac{\text{number}}{N_A} = \frac{V_{gas}}{V_m}}$$

| Condition | Molar volume $V_m$ of a gas |
|---|---|
| $0$ °C and $1$ atm (older STP) | $22.4$ L |
| $0$ °C and $1$ bar (IUPAC and NCERT STP) | $22.7$ L |
| any other $T$, $P$ | use $PV = nRT$ |

**Useful for gases:**
$$\rho = \frac{PM}{RT} \qquad M = 2\times\text{vapour density}$$

> [!IMPORTANT]
> Use the molar volume that the question gives. In these notes STP means $1$ atm and $22.4$ L unless something else is stated.

> [!WARNING]
> $22.4$ L is only for **gases**. One mole of liquid water fills $18$ mL.

> [!TIP]
> Gases at the same $T$ and $P$: volume ratio = mole ratio. You need no molar volume at all.

</details>

---

<a id="5-formulae"></a>
## 5. Percentage composition and formulae

![5. Percentage composition and formulae](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\%\ \text{of an element} = \frac{\text{atoms}\times\text{atomic mass}}{M}\times100$$

**Empirical formula:** the simplest ratio of atoms. **Molecular formula:** the real number of atoms.
$$\boxed{\text{molecular formula} = (\text{empirical formula})_k \qquad k = \frac{M}{\text{empirical mass}}}$$

**From percentages to a formula:**

1. Take $100$ g. Percentages become grams.
2. Divide each by the **atomic** mass.
3. Divide all by the smallest result.
4. If you see $.5$, multiply all by $2$. If $.33$ or $.67$, by $3$. If $.25$ or $.75$, by $4$.

**From burning (C, H, O compounds):** C from $\mathrm{CO_2}$, H from $\mathrm{H_2O}$ (**two** H each), O by subtraction:
$$m_C = \tfrac{12}{44}m(\mathrm{CO_2}) \qquad m_H = \tfrac{2}{18}m(\mathrm{H_2O}) \qquad m_O = m-m_C-m_H$$

> [!WARNING]
> Never round $1.5$ to $2$ or $1.33$ to $1$. Multiply. Only values such as $1.98$ or $3.02$ may be rounded.

</details>

---

<a id="6-stoichiometry"></a>
## 6. Reading a balanced equation

![6. Reading a balanced equation](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The coefficients count **moles** (and molecules), never grams.

| | $\mathrm{N_2}$ | $\mathrm{3H_2}$ | $\mathrm{2NH_3}$ |
|---|---|---|---|
| Molecules | $1$ | $3$ | $2$ |
| Moles | $1$ | $3$ | $2$ |
| Gas volumes (same $T$, $P$) | $1$ | $3$ | $2$ |
| Mass | $28$ g | $6$ g | $34$ g |

Mass is conserved ($28+6=34$). The number of moles is **not** ($4\to2$).

**For** $a\mathrm{A}+b\mathrm{B}\to c\mathrm{C}$ **the amounts that react or form obey:**
$$\boxed{\frac{n_A}{a} = \frac{n_B}{b} = \frac{n_C}{c}}$$

**Route:** grams of A → moles of A → moles of C → grams (or litres) of C.

> [!TIP]
> Balance first, always. In burning: balance C, then H, then O last.

</details>

---

<a id="7-limiting"></a>
## 7. Limiting reagent, yield and purity

![7. Limiting reagent, yield and purity](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The **limiting reagent** is used up first. It decides how much product forms.
$$\boxed{\text{limiting reagent} = \text{the one with the smallest } \frac{\text{moles}}{\text{coefficient}}}$$

**Reaction table** for $1$ mol $\mathrm{N_2}$ and $5$ mol $\mathrm{H_2}$:

| | $\mathrm{N_2}$ | $\mathrm{3H_2}$ | $\mathrm{2NH_3}$ |
|---|---|---|---|
| Start | $1$ | $5$ | $0$ |
| Change | $-1$ | $-3$ | $+2$ |
| End | $0$ | $2$ | $2$ |

$$\%\ \text{yield} = \frac{\text{actual}}{\text{possible}}\times100 \qquad \%\ \text{purity} = \frac{\text{pure mass}}{\text{sample mass}}\times100$$

> [!WARNING]
> Not the smallest mass, and not the smallest number of moles. Divide by the coefficient first.

> [!NOTE]
> If moles ÷ coefficient is the **same** for all reactants, nothing is left over and there is no single limiting reagent.

</details>

---

<a id="8-concentration"></a>
## 8. Concentration of solutions

![8. Concentration of solutions](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Unit | Formula | Changes with $T$? |
|---|---|---|
| Molarity $M$ | moles of solute ÷ **litres of solution** | yes |
| Molality $m$ | moles of solute ÷ **kg of solvent** | no |
| Mole fraction $x$ | moles of one ÷ total moles | no |
| Mass % (w/w) | mass of solute ÷ mass of solution × $100$ | no |
| % w/v | grams of solute in $100$ mL of solution | yes |
| ppm | mass of solute ÷ mass of solution × $10^6$ | no |

**Dilution and mixing (same solute):** moles are conserved.
$$\boxed{M_1V_1 = M_2V_2 \qquad M = \frac{M_1V_1+M_2V_2}{V_{final}}}$$

- mL × molarity = **millimoles**. This saves much writing.
- In water, $1$ ppm is about $1$ mg per litre.

> [!WARNING]
> Volumes of different liquids do **not** simply add. $50$ mL ethanol $+\ 50$ mL water gives about $96$ mL. Masses always add. For dilute water solutions adding volumes is a good approximation.

> [!TIP]
> For ions multiply by the number in the formula: $0.1$ M $\mathrm{CaCl_2}$ has $0.2$ M $\mathrm{Cl^-}$.

</details>

---

<a id="9-converting"></a>
## 9. Changing one concentration unit into another

![9. Changing one concentration unit into another](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**The safe method: choose a convenient amount, then make a small list.**

| Given | Take | Then write down |
|---|---|---|
| Molarity and density | $1$ L of solution | total mass, mass of solute, mass of solvent |
| Molality | $1000$ g of solvent | moles of solute, moles of solvent |
| Mass % | $100$ g of solution | grams of each |
| Mole fraction | $1$ mol in total | moles of each |

**Results** ($d$ in g/mL, $M_s$ = molar mass of solute, $M_0$ = molar mass of solvent):
$$\boxed{M = \frac{10\thinspace d\times\%}{M_s} \qquad m = \frac{1000M}{1000d-M\thinspace M_s} \qquad m = \frac{1000\thinspace x}{(1-x)M_0}}$$

Here $x$ is the mole fraction of the **solute**.

> [!IMPORTANT]
> Molarity ↔ molality always needs the **density of the solution**. If no density is given, look for another way.

> [!NOTE]
> In a very dilute solution in water, molarity and molality are nearly equal, because $1$ L of it holds nearly $1$ kg of water.

</details>

---

<a id="10-atoms"></a>
## 10. Conservation of atoms: skip the middle steps

![10. Conservation of atoms: skip the middle steps](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If all atoms of one element go from A to B, you do **not** need the equations in between:
$$\boxed{(\text{atoms of X in A})\times n_A = (\text{atoms of X in B})\times n_B}$$

**Example.** All the carbon of $n$ mol of $\mathrm{K_2CO_3}$ ends in $\mathrm{K_2Zn_3[Fe(CN)_6]_2}$. Carbon: $1\times n = 12\times n'$.

**Where it helps:**

- Many reactions in a row (ore → metal, sulphur → acid).
- Several products at once, such as CO and $\mathrm{CO_2}$: write one equation for C and one for O.
- Salts formed from $\mathrm{CO_2}$ and NaOH: one equation for C and one for Na.

**Mixtures:** two unknown masses need two equations, usually total **mass** and total **moles** (of gas, of $\mathrm{Cl^-}$, of $\mathrm{H^+}$).

**Yields in a chain multiply.** Steps of $80\%$ and $50\%$ give $40\%$ in total.

> [!WARNING]
> Use only an element that goes **completely** into the product you count. If some of it escapes or ends elsewhere, the method fails.

</details>

---

<a id="11-titration"></a>
## 11. Titrations, back titrations and n-factor

![11. Titrations, back titrations and n-factor](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**With moles (always works):** use the balanced equation $a\mathrm{A}+b\mathrm{B}\to\ldots$
$$\frac{M_AV_A}{a} = \frac{M_BV_B}{b}$$

**With equivalents (short way):** every substance has an **n-factor**. At the end point equivalents are equal:
$$\boxed{n_1M_1V_1 = n_2M_2V_2}$$

| Substance | n-factor |
|---|---|
| Acid | $\mathrm{H^+}$ given **in this reaction** |
| Base | $\mathrm{OH^-}$ given, or $\mathrm{H^+}$ taken |
| Salt (exchange of ions) | total positive charge: $\mathrm{Al_2(SO_4)_3}$ has $6$ |
| Oxidiser or reducer | electrons gained or lost **per formula unit** |

Normality $=n\text{-factor}\times$ molarity. Equivalent mass $=\dfrac{M}{n\text{-factor}}$.

**Back titration:** add a known **excess** of acid, then titrate what is left.
$$\text{used by the sample} = \text{taken}-\text{left}$$

> [!WARNING]
> The n-factor belongs to the **reaction**, not to the substance. $\mathrm{KMnO_4}$ has $5$ in acid, $3$ in neutral solution and $1$ in strong alkali.

> [!TIP]
> If the balanced equation is given, use moles. It is safer.

</details>

---

<a id="12-special"></a>
## 12. Gas analysis, oleum and volume strength

![12. Gas analysis, oleum and volume strength](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Burning a hydrocarbon gas.** All volumes at the same $T$ and $P$:
$$\mathrm{C}_x\mathrm{H}_y+\left(x+\frac y4\right)\mathrm{O_2}\to x\thinspace \mathrm{CO_2}+\frac y2\thinspace \mathrm{H_2O}$$

- After cooling, water is **liquid**: count its volume as zero.
- KOH solution absorbs $\mathrm{CO_2}$. Alkaline pyrogallol absorbs $\mathrm{O_2}$.
- Contraction on cooling after the explosion: $1+\dfrac y4$ volumes for each volume of gas.

**Oleum** is $\mathrm{H_2SO_4}$ with free $\mathrm{SO_3}$. A label of $(100+w)\%$ means: $100$ g needs $w$ g of water.
$$\boxed{\%\ \text{free } \mathrm{SO_3} = \frac{80}{18}w}$$

**Volume strength of** $\mathrm{H_2O_2}$**:** litres of $\mathrm{O_2}$ at STP from $1$ L of solution, by $\mathrm{2H_2O_2\to2H_2O+O_2}$.
$$\text{molarity} = \frac{\text{volume strength}}{11.2} \qquad \%\thinspace \text{w/v} = \frac{17}{56}\times\text{volume strength}$$

> [!NOTE]
> The number $11.2$ belongs to STP at $1$ atm. At $1$ bar it is $11.35$.

</details>

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Counting particles | [B1](./02-solved-numericals.md#b1--molecules-and-atoms), [B5](./02-solved-numericals.md#b5--counting-ions) | [P4](./03-practice.md#p4--electrons-in-water), [P6](./03-practice.md#p6--most-atoms-in-one-gram) | [A7](./02-solved-numericals.md#a7--statements-about-methane), [A8](./02-solved-numericals.md#a8--matching-numbers-of-atoms) |
| Size of $N_A$ | [B2](./02-solved-numericals.md#b2--mass-of-one-molecule) | [P30](./03-practice.md#p30--a-drop-of-water) | [A14](./02-solved-numericals.md#a14--measuring-avogadros-number), [P42](./03-practice.md#p42--one-gram-of-space) |
| Isotopes | [B4](./02-solved-numericals.md#b4--average-atomic-mass) | [M10](./02-solved-numericals.md#m10--isotope-percentages) | [P28](./03-practice.md#p28--isotopes-of-copper) |
| Finding formulae | [B7](./02-solved-numericals.md#b7--empirical-and-molecular-formula) | [M1](./02-solved-numericals.md#m1--formula-from-burning), [M6](./02-solved-numericals.md#m6--water-of-crystallisation) | [M15](./02-solved-numericals.md#m15--iron-in-haemoglobin), [P45](./03-practice.md#p45--a-metal-and-its-two-oxides) |
| Limiting reagent, yield | [B9](./02-solved-numericals.md#b9--which-one-runs-out) | [M5](./02-solved-numericals.md#m5--percentage-yield), [M11](./02-solved-numericals.md#m11--ions-after-a-precipitate) | [A11](./02-solved-numericals.md#a11--not-enough-oxygen) |
| Purity | [M4](./02-solved-numericals.md#m4--purity-of-limestone) | [P29](./03-practice.md#p29--weighing-a-precipitate) | [A13](./02-solved-numericals.md#a13--purity-of-iron-wire), [P41](./03-practice.md#p41--silver-in-a-coin) |
| Changing units | [B10](./02-solved-numericals.md#b10--molarity), [B12](./02-solved-numericals.md#b12--molality) | [M2](./02-solved-numericals.md#m2--concentrated-acid), [M3](./02-solved-numericals.md#m3--molarity-to-molality) | [A12](./02-solved-numericals.md#a12--one-solution-four-statements), [P44](./03-practice.md#p44--alcohol-and-water) |
| Mixing solutions | [B11](./02-solved-numericals.md#b11--dilution) | [M7](./02-solved-numericals.md#m7--mixing-and-diluting), [M8](./02-solved-numericals.md#m8--acid-or-base-left) | [P25](./03-practice.md#p25--total-chloride) |
| Conservation of atoms | [M9](./02-solved-numericals.md#m9--a-chain-of-two-reactions) | [A2](./02-solved-numericals.md#a2--from-ore-to-acid), [P35](./03-practice.md#p35--iron-from-ore) | [A3](./02-solved-numericals.md#a3--skipping-five-reactions), [A15](./02-solved-numericals.md#a15--carbon-dioxide-in-alkali) |
| Mixtures of two solids | [M12](./02-solved-numericals.md#m12--mixture-of-two-carbonates) | [A9](./02-solved-numericals.md#a9--composition-of-an-alloy), [P32](./03-practice.md#p32--two-chlorides) | [A10](./02-solved-numericals.md#a10--heating-washing-and-baking-soda) |
| Titration | [P24](./03-practice.md#p24--neutralising) | [A4](./02-solved-numericals.md#a4--back-titration), [P40](./03-practice.md#p40--dichromate-titration) | [P37](./03-practice.md#p37--ammonium-chloride) |
| Gases, oleum, peroxide | [M14](./02-solved-numericals.md#m14--air-for-burning-propane), [P26](./03-practice.md#p26--volumes-of-gases) | [P31](./03-practice.md#p31--hot-charcoal), [P36](./03-practice.md#p36--mixture-of-two-fuels) | [A1](./02-solved-numericals.md#a1--burning-a-gas-in-a-tube), [A5](./02-solved-numericals.md#a5--oleum), [A6](./02-solved-numericals.md#a6--volume-strength-of-hydrogen-peroxide) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> Turn everything into **moles**: $n = \dfrac{\text{mass}}{M} = \dfrac{N}{N_A} = \dfrac{V}{V_m}$. A balanced equation is a recipe in moles. The smallest $\dfrac{\text{moles}}{\text{coefficient}}$ is the limiting reagent. Concentration units differ only in what stands below the line. In long chains just follow the **atoms**.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
