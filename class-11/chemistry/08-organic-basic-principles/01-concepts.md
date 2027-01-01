# Organic Chemistry Basics — Concepts

> **Class 11 · Chemistry · Chapter 8** — names, isomers, electron effects, intermediates, acids and bases, purification and analysis
> **Prerequisites:** [Chemical Bonding](../04-chemical-bonding/01-concepts.md) (hybridisation, resonance) and [Mole Concept](../01-mole-concept/01-concepts.md) (simplest formula)
> **JEE weightage:** Very high. About a third of JEE Chemistry is organic, and every organic chapter of Class 11 and 12 uses these ideas.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Carbon and the degree of unsaturation](#1-carbon)
2. [Functional groups and homologous series](#2-groups)
3. [IUPAC names](#3-names)
4. [Isomerism](#4-isomerism)
5. [Breaking bonds: who gives, who takes?](#5-fission)
6. [Inductive effect](#6-inductive)
7. [Resonance effect](#7-resonance)
8. [Hyperconjugation and stable intermediates](#8-stability)
9. [Types of reactions](#9-reactions)
10. [Purification and analysis](#10-analysis)

**Advanced (JEE Main & Advanced depth):**

11. [Aromaticity](#11-aromatic)
12. [Strength of acids and bases](#12-acids)
13. [Rearrangements and counting stereoisomers](#13-rearrangement)
14. [🔭 Go deeper: which problem trains which idea](#14-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Organic chemistry basics concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "how many rings or double bonds", hybrid carbon | $DU$; count $\sigma$ bonds | [1](#1-carbon) |
| which group gives the ending | rank: acid > aldehyde > ketone > alcohol > C=C | [2](#2-groups) |
| "name", "write the structure" | main group, longest chain, lowest numbers, alphabet | [3](#3-names) |
| "how many isomers", cis and trans | $DU$, then skeletons one by one | [4](#4-isomerism) |
| nucleophile, electrophile, how a bond breaks | who has the pair? | [5](#5-fission) |
| Cl, $\mathrm{NO_2}$, $\mathrm{CH_3}$ near the reactive place | inductive effect, fades with distance | [6](#6-inductive) |
| lone pair or C=C next to a charge | resonance: draw the structures | [7](#7-resonance) |
| "most stable cation, radical, alkene" | count $\alpha$ hydrogens, resonance first | [8](#8-stability) |
| "which type of reaction" | compare start and product | [9](#9-reactions) |
| grams of $\mathrm{CO_2}$, mL of $\mathrm{N_2}$, "how do you purify" | analysis formulas | [10](#10-analysis) |
| ring, flat, conjugated | count $\pi$ electrons: $4n+2$ | [11](#11-aromatic) |
| "stronger acid", "stronger base" | look at the ion that stays; how free is the pair | [12](#12-acids) |
| a cation next to a branched carbon; $2^n$ | shift of H or $\mathrm{CH_3}$; look for meso | [13](#13-rearrangement) |

</details>

---

<a id="1-carbon"></a>
## 1. Carbon and the degree of unsaturation

![1. Carbon and the degree of unsaturation](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Carbon makes **four** bonds and joins with itself in chains and rings (**catenation**), because C–C bonds are strong.

| $\sigma$ bonds of the carbon | Hybrid | Shape | $s$ character | Example |
|---|---|---|---|---|
| 4 | $sp^3$ | tetrahedral | $25\%$ | ethane |
| 3 | $sp^2$ | flat, $120°$ | $33\%$ | ethene |
| 2 | $sp$ | linear | $50\%$ | ethyne |

More $s$ character → shorter bonds, and the carbon is **more electronegative**.

**Degree of unsaturation** = number of rings + number of $\pi$ bonds:
$$\boxed{DU = C+1-\frac{H+X-N}2}$$

$X$ = halogens. O and S do not count.

> [!TIP]
> $DU = 4$ or more with six or more carbons: think of a **benzene ring** (one ring + three double bonds).

> [!WARNING]
> Halogens count like **hydrogen**. They are not left out.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- A formula is given and a structure is wanted.

**When does it fail?** $DU$ does not tell whether it is a ring or a double bond.

**Do not mix it up with.** O does not count. N counts $+1$, halogens like H.

**Small example.** $\mathrm{C_7H_7Cl}$?

$8-\dfrac{8}2=4$: a benzene ring.

**30-second question.** $DU=0$. What is excluded?

<details><summary>Answer</summary>

Rings, double and triple bonds.

</details>

</details>

📖 [Lesson 1: Reading the zigzag](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) · 🎓 [JM6](./06-iit-jee.md#jm6)

---

<a id="2-groups"></a>
## 2. Functional groups and homologous series

![2. Functional groups and homologous series](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The **functional group** decides the chemistry. A **homologous series** has the same group and a common formula. Neighbours differ by $\mathrm{CH_2}$ ($14$ g/mol).

**Rank for naming, highest first:**

| Rank | Group | Ending | As a prefix |
|---|---|---|---|
| 1 | $\mathrm{-COOH}$ | -oic acid | carboxy |
| 2 | $\mathrm{-SO_3H}$ | -sulphonic acid | sulpho |
| 3 | $\mathrm{-COOR}$ | alkyl …-oate | |
| 4 | $\mathrm{-COCl}$ | -oyl chloride | |
| 5 | $\mathrm{-CONH_2}$ | -amide | |
| 6 | $\mathrm{-CN}$ | -nitrile | cyano |
| 7 | $\mathrm{-CHO}$ | -al | oxo, formyl |
| 8 | C=O (ketone) | -one | oxo |
| 9 | $\mathrm{-OH}$ | -ol | hydroxy |
| 10 | $\mathrm{-NH_2}$ | -amine | amino |

**Always prefixes:** fluoro, chloro, bromo, iodo, nitro, alkoxy ($\mathrm{-OR}$), alkyl.

> [!NOTE]
> C=C and C≡C are not in this list. They change the middle of the name: **-en-**, **-yn-**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Several groups stand in one molecule.

**When does it fail?** Only **one** group gives the ending.

**Do not mix it up with.** The losers become prefixes: hydroxy, oxo, amino.

**Small example.** COOH and OH: ending?

-oic acid, with hydroxy.

**30-second question.** Next member after $\mathrm{CH_3OH}$?

<details><summary>Answer</summary>

$\mathrm{C_2H_5OH}$: $+\mathrm{CH_2}$.

</details>

</details>

📖 [Lesson 2: Giving a molecule its name](./00-learn.md#l2) · ✏️ [M1](./02-solved-numericals.md#m1) [A13](./02-solved-numericals.md#a13) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="3-names"></a>
## 3. IUPAC names

![3. IUPAC names](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\text{prefixes}+\text{root}+\text{an / en / yn}+\text{ending}$$

Roots: meth, eth, prop, but, pent, hex, hept, oct, non, dec.

**Steps:**

1. Find the group with the **highest rank**. It gives the ending.
2. Main chain: contains this group; then the longest one; then most multiple bonds.
3. Number so that the **highest group** gets the lowest number. Then multiple bonds. Then the branches.
4. Put the prefixes in **alphabetical** order. di, tri, tetra are not counted for the alphabet.

| Structure | Name |
|---|---|
| $\mathrm{CH_3CH(OH)CH_2CHO}$ | 3-hydroxybutanal |
| $\mathrm{CH_2{=}CHCH(OH)CH_3}$ | but-3-en-2-ol |
| $\mathrm{CH_3COCH_2COOH}$ | 3-oxobutanoic acid |

> [!IMPORTANT]
> **Tie-breakers:** double and triple bond tie → the double bond gets the lower number. Two branches tie → the first in the alphabet gets the lower number.

> [!WARNING]
> The carbon of CHO, COOH, CN and $\mathrm{CONH_2}$ is number **1** of the chain and counts for the root.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- "Name", "IUPAC".

**When does it fail?** The longest straight line on paper is not always the longest chain.

**Do not mix it up with.** First numbers: main group. Then C=C. Then branches. Alphabet only for ties.

**Small example.** $\mathrm{CH_3CH(CH_3)CH_2OH}$?

2-Methylpropan-1-ol.

**30-second question.** Does "di" count for the alphabet?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 2: Giving a molecule its name](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A13](./02-solved-numericals.md#a13) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="4-isomerism"></a>
## 4. Isomerism

![4. Isomerism](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Same molecular formula, different molecules.

| Structural isomers | Difference | Example |
|---|---|---|
| chain | skeleton | butane, 2-methylpropane |
| position | place of the group | propan-1-ol, propan-2-ol |
| functional | group | ethanol, methoxymethane |
| metamers | alkyl groups on both sides of O, S, NH, CO | ethoxyethane, 1-methoxypropane |
| tautomers | an H moves, both in balance | $\mathrm{CH_3CHO}$, $\mathrm{CH_2{=}CHOH}$ |

**Stereoisomers** have the same connections but a different arrangement in space:

- **Geometrical (cis, trans):** no free rotation (C=C or ring), and each of the two carbons carries **two different** groups.
- **Optical:** the molecule and its mirror image do not match. The usual reason: a **chiral** carbon with four different groups.

> [!TIP]
> Cis and trans need equal groups to compare. If all four differ, use $Z$ (higher groups on the same side) and $E$ (opposite).

> [!WARNING]
> $\mathrm{CH_3CH{=}CHCH_3}$ **does** have cis and trans forms: each carbon carries H and $\mathrm{CH_3}$. What is forbidden is two equal groups on the **same** carbon.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "Isomers", "how many", "cis and trans".

**When does it fail?** Turning a drawing round gives no new molecule.

**Do not mix it up with.** Same formula, other bonds: **structural**. Same bonds, other in space: **stereo**.

**Small example.** Isomers of $\mathrm{C_3H_8O}$?

$3$: two alcohols, one ether.

**30-second question.** Condition for cis/trans?

<details><summary>Answer</summary>

Two different groups on **each** C of C=C.

</details>

</details>

📖 [Lesson 3: Same formula, different molecule](./00-learn.md#l3), [Lesson 4: Same bonds, different in space](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [A2](./02-solved-numericals.md#a2) [A3](./02-solved-numericals.md#a3) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10) [JA6](./06-iit-jee.md#ja6)

---

<a id="5-fission"></a>
## 5. Breaking bonds: who gives, who takes?

![5. Breaking bonds: who gives, who takes?](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Homolysis | Heterolysis |
|---|---|---|
| Who gets the electrons | one each | one partner gets both |
| Products | free radicals | cation and anion |
| Helped by | light, heat, peroxides | polar solvents |

| Intermediate | Outer electrons of C | Shape |
|---|---|---|
| carbocation $\mathrm{R_3C^+}$ | $6$ | $sp^2$, flat |
| radical $\mathrm{R_3C^\bullet}$ | $7$ | nearly flat |
| carbanion $\mathrm{R_3C^-}$ | $8$ | $sp^3$, pyramid |
| carbene $\mathrm{:CR_2}$ | $6$, neutral | $sp^2$ or $sp$ |

**Nucleophile:** gives an electron pair: $\mathrm{OH^-}$, $\mathrm{CN^-}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$, C=C.
**Electrophile:** takes an electron pair: $\mathrm{H^+}$, $\mathrm{NO_2^+}$, $\mathrm{BF_3}$, $\mathrm{AlCl_3}$, $\mathrm{R_3C^+}$, the C of C=O.

> [!IMPORTANT]
> A curved arrow shows the way of an **electron pair**. It starts at the pair (lone pair or bond) and ends where the pair goes. Never start an arrow at a positive charge.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- "Nucleophile", "electrophile", "how does the bond break".

**When does it fail?** $\mathrm{NH_4^+}$ has a plus but no room for a pair.

**Do not mix it up with.** **Homolysis:** one electron each. **Heterolysis:** both to one.

**Small example.** $\mathrm{H_2O}$: which one?

Nucleophile: lone pairs.

**30-second question.** Where does the curved arrow start?

<details><summary>Answer</summary>

At the electron pair.

</details>

</details>

📖 [Lesson 5: The curved arrow: follow the electrons](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9)

---

<a id="6-inductive"></a>
## 6. Inductive effect

![6. Inductive effect](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Electrons in $\sigma$ bonds are pulled toward the more electronegative atom. The effect is **permanent**, and it dies out after about three bonds.

| Effect | Groups, strongest first |
|---|---|
| $-I$ (pull) | $\mathrm{NR_3^+}$ > $\mathrm{NO_2}$ > CN > COOH > F > Cl > Br > I > OR > OH > $\mathrm{C_6H_5}$ |
| $+I$ (push) | $\mathrm{O^-}$ > $\mathrm{(CH_3)_3C}$ > $\mathrm{(CH_3)_2CH}$ > $\mathrm{C_2H_5}$ > $\mathrm{CH_3}$ |

H is the zero point.

> [!WARNING]
> tert-Butyl pushes **more** than methyl. The coaching sheet has this order the wrong way round.

> [!NOTE]
> The **electromeric effect** is different: a $\pi$ pair moves completely to one atom, but only **while** a reagent attacks. It is temporary.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Electronegative or alkyl groups along single bonds.

**When does it fail?** After about three bonds it is nearly gone.

**Do not mix it up with.** $-I$ pulls: acids stronger. $+I$ pushes: cations better.

**Small example.** $\mathrm{FCH_2COOH}$ or $\mathrm{ClCH_2COOH}$ stronger?

$\mathrm{FCH_2COOH}$.

**30-second question.** Effect of three Cl against one?

<details><summary>Answer</summary>

Much stronger: they add.

</details>

</details>

📖 [Lesson 6: Pulling along the chain: the inductive effect](./00-learn.md#l6) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M8](./02-solved-numericals.md#m8)

---

<a id="7-resonance"></a>
## 7. Resonance effect

![7. Resonance effect](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\pi$ electrons and lone pairs move along a **conjugated** chain: single and double bonds in turn, or a lone pair or empty orbital beside a double bond. Also permanent, and it works over long distances.

| Effect | Groups |
|---|---|
| $+R$ (push), lone pair on the atom next to the ring | $\mathrm{O^-}$, $\mathrm{NH_2}$, $\mathrm{NR_2}$, OH, OR, NHCOR, halogens |
| $-R$ (pull), multiple bond next to the ring | $\mathrm{NO_2}$, CN, CHO, COR, COOH, $\mathrm{SO_3H}$ |

$$\boxed{\text{resonance acts only on the ortho and para places of the ring}}$$

**Which structure counts more?** (1) all octets full, (2) fewer charges, (3) negative charge on the more electronegative atom, (4) unlike charges close together.

> [!TIP]
> OH and $\mathrm{NH_2}$: $+R$ is much stronger than $-I$ → they push. Halogens: $-I$ is stronger than $+R$ → they pull, but still guide to ortho and para.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A pair, a charge or an empty orbital stands next to C=C.

**When does it fail?** Atoms do not move, only $\pi$ and lone pairs.

**Do not mix it up with.** $+R$ gives into the ring ($\mathrm{OH}$, $\mathrm{NH_2}$). $-R$ takes ($\mathrm{NO_2}$, CHO).

**Small example.** Allyl cation: structures?

Two, charge on C1 or C3.

**30-second question.** Which ring places feel R effects?

<details><summary>Answer</summary>

Ortho and para.

</details>

</details>

📖 [Lesson 7: Electrons with room to move: resonance](./00-learn.md#l7) · ✏️ [M9](./02-solved-numericals.md#m9) [M11](./02-solved-numericals.md#m11) [A7](./02-solved-numericals.md#a7) [A15](./02-solved-numericals.md#a15) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4) [JA1](./06-iit-jee.md#ja1)

---

<a id="8-stability"></a>
## 8. Hyperconjugation and stable intermediates

![8. Hyperconjugation and stable intermediates](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A C–H bond beside an $sp^2$ carbon shares its electrons with the empty or half-empty $p$ orbital. More $\alpha$ hydrogens → more stable.

Count them: $\mathrm{C_2H_5^+}$ has $3$, $\mathrm{(CH_3)_2CH^+}$ has $6$, $\mathrm{(CH_3)_3C^+}$ has $9$.

The C–H bond must lie parallel to the $p$ orbital. This also makes the C–C bond a little shorter.

$$\text{alkenes, cations and radicals:}\quad \boxed{\text{more }\alpha\text{ hydrogens}\Rightarrow\text{more stable}}$$

| Particle | Order of stability |
|---|---|
| Carbocation | $\mathrm{(C_6H_5)_3C^+}$ > benzyl ≈ allyl ≈ tertiary > secondary > primary > $\mathrm{CH_3^+}$ > vinyl, phenyl |
| Radical | benzyl, allyl > tertiary > secondary > primary > $\mathrm{CH_3^\bullet}$ |
| Carbanion | benzyl, allyl > $\mathrm{CH_3^-}$ > primary > secondary > tertiary |
| Alkene | more alkyl groups on C=C; trans > cis |

**Order of the effects:** aromaticity > resonance > hyperconjugation > inductive effect.

> [!IMPORTANT]
> Carbanions go the **other way round**: alkyl groups push electrons to a carbon that already has too many. $\mathrm{NO_2}$, CN and CO make carbanions stable.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "Order of stability" of cations, radicals, alkenes.

**When does it fail?** Carbanions run the other way.

**Do not mix it up with.** Resonance beats hyperconjugation in most cases.

**Small example.** $\alpha$ hydrogens of $\mathrm{CH_3CH_2^+}$?

$3$.

**30-second question.** More heat of hydrogenation: more stable?

<details><summary>Answer</summary>

No, less.

</details>

</details>

📖 [Lesson 8: Positive carbon: who can bear it?](./00-learn.md#l8) · ✏️ [B10](./02-solved-numericals.md#b10) [M6](./02-solved-numericals.md#m6) [M12](./02-solved-numericals.md#m12) [A6](./02-solved-numericals.md#a6) [A10](./02-solved-numericals.md#a10) [A14](./02-solved-numericals.md#a14) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4) [JA1](./06-iit-jee.md#ja1)

---

<a id="9-reactions"></a>
## 9. Types of reactions

![9. Types of reactions](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Type | What happens | Example |
|---|---|---|
| Substitution | one group takes the place of another | $\mathrm{CH_3Br+OH^-\to CH_3OH+Br^-}$ |
| Addition | $\pi$ bond opens, two groups join | $\mathrm{C_2H_4+Br_2\to C_2H_4Br_2}$ |
| Elimination | two groups leave, $\pi$ bond forms | $\mathrm{C_2H_5OH\to C_2H_4+H_2O}$ |
| Rearrangement | the skeleton changes | butane → 2-methylpropane |

**Named after the attacking particle:** electrophilic addition (alkenes), electrophilic substitution (benzene), nucleophilic addition (C=O), nucleophilic substitution (R–X), radical substitution (alkanes with $\mathrm{Cl_2}$ in light).

> [!TIP]
> Electron-rich molecules (alkenes, benzene) are attacked by **electrophiles**. Electron-poor carbons (C=O, C–X) are attacked by **nucleophiles**.

> [!NOTE]
> Oxidation in organic chemistry: more bonds to O or fewer to H. Alcohol → aldehyde → acid.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Start and product are given.

**When does it fail?** A reaction can have several steps, each with its own type.

**Do not mix it up with.** **Substitution:** one in, one out. **Addition:** one in. **Elimination:** one out.

**Small example.** $\mathrm{C_2H_4+Br_2\to C_2H_4Br_2}$?

Addition.

**30-second question.** $\mathrm{CH_3CH_2OH\to C_2H_4+H_2O}$?

<details><summary>Answer</summary>

Elimination.

</details>

</details>

📖 [Lesson 5: The curved arrow: follow the electrons](./00-learn.md#l5), [Lesson 14: Putting it together: predict the product](./00-learn.md#l14) · ✏️ [B9](./02-solved-numericals.md#b9) [A1](./02-solved-numericals.md#a1) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="10-analysis"></a>
## 10. Purification and analysis

![10. Purification and analysis](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Method | For |
|---|---|
| Crystallisation | solids: soluble in the hot solvent, little in the cold one |
| Sublimation | camphor, naphthalene, benzoic acid |
| Simple / fractional distillation | boiling points far apart / close together |
| Reduced pressure | liquids that break up when boiling (glycerol) |
| Steam distillation | does not mix with water, goes with steam (aniline) |
| Chromatography | small amounts, similar substances: $R_f=\dfrac{\text{way of the substance}}{\text{way of the solvent}}$ |

**Which elements? Lassaigne's test:** melt with sodium → NaCN, $\mathrm{Na_2S}$, NaX. N: Prussian blue. S: violet with nitroprusside. X: AgX (first boil with $\mathrm{HNO_3}$).

**How much?** ($m$ = mass of the sample)

| Element | Method | Percentage |
|---|---|---|
| C, H | burning (Liebig) | $\dfrac{12}{44}\dfrac{m_{\mathrm{CO_2}}}m\times100$, $\ \dfrac2{18}\dfrac{m_{\mathrm{H_2O}}}m\times100$ |
| N | Dumas: volume of $\mathrm{N_2}$ | $\dfrac{28\thinspace n(\mathrm{N_2})}m\times100$ |
| N | Kjeldahl: $\mathrm{NH_3}$ into acid | $\dfrac{14\thinspace n(\mathrm{NH_3})}m\times100$ |
| Halogen | Carius: AgX | $\dfrac{M_X}{M_{AgX}}\dfrac{m_{AgX}}m\times100$ |
| S | Carius: $\mathrm{BaSO_4}$ | $\dfrac{32}{233}\dfrac{m_{\mathrm{BaSO_4}}}m\times100$ |

> [!WARNING]
> Lassaigne's test only **detects** nitrogen. It does not measure it. Kjeldahl's method fails for $\mathrm{NO_2}$, N=N and N in a ring like pyridine.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- A mixture to separate, or masses from an analysis.

**When does it fail?** Subtract the water vapour when a gas is collected over water.

**Do not mix it up with.** Dumas measures $\mathrm{N_2}$ ($28$). Kjeldahl measures $\mathrm{NH_3}$ ($14$ g N per mole).

**Small example.** $44$ mg $\mathrm{CO_2}$: mg of C?

$12$ mg.

**30-second question.** Two liquids with close boiling points?

<details><summary>Answer</summary>

Fractional distillation.

</details>

</details>

📖 [Lesson 13: What is in my sample?](./00-learn.md#l13) · ✏️ [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [M13](./02-solved-numericals.md#m13) [M14](./02-solved-numericals.md#m14) [M15](./02-solved-numericals.md#m15) [A9](./02-solved-numericals.md#a9) [A11](./02-solved-numericals.md#a11) [A12](./02-solved-numericals.md#a12)

---

<a id="11-aromatic"></a>
## 11. Aromaticity

![11. Aromaticity](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Four conditions:** ring, flat, a $p$ orbital on **every** ring atom, and
$$\boxed{4n+2\ \pi\text{ electrons}:\quad 2, 6, 10, 14,\dots}$$

| Kind | Condition | Example |
|---|---|---|
| Aromatic: very stable | all four | benzene, $\mathrm{C_5H_5^-}$, $\mathrm{C_7H_7^+}$, pyridine |
| Antiaromatic: very unstable | flat, conjugated, $4n$ electrons | cyclobutadiene, $\mathrm{C_5H_5^+}$ |
| Non-aromatic | a condition fails (not flat or not conjugated) | cyclohexene, cyclooctatetraene |

**Counting:** double bond $2$; negative charge $2$; positive charge $0$; a lone pair counts only if the atom has **no** double bond in the ring.

- Pyrrole, furan: one lone pair counts → $6$.
- Pyridine: the lone pair does **not** count, it lies in the plane → $6$ from the double bonds.

> [!TIP]
> A molecule goes far to become aromatic: cyclopentadiene gives off $\mathrm{H^+}$ easily, and bromocycloheptatriene is a **salt**, $\mathrm{C_7H_7^+Br^-}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- "Aromatic", "Hückel", very stable ion.

**When does it fail?** One $sp^3$ carbon in the ring breaks the circle.

**Do not mix it up with.** Plus charge: $0$ electrons. Minus charge: $2$.

**Small example.** Furan?

$4+2=6$: aromatic.

**30-second question.** $4$ $\pi$ electrons in a flat ring?

<details><summary>Answer</summary>

Antiaromatic.

</details>

</details>

📖 [Lesson 12: The magic ring: aromatic](./00-learn.md#l12) · ✏️ [B13](./02-solved-numericals.md#b13) [A4](./02-solved-numericals.md#a4) [A5](./02-solved-numericals.md#a5)

---

<a id="12-acids"></a>
## 12. Strength of acids and bases

![12. Strength of acids and bases](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**One rule for acids:** look at the **anion**. The better its charge is spread, the stronger the acid. Small $\mathrm pK_a$ = strong.

| Acid | $\mathrm pK_a$ | Anion |
|---|---|---|
| $\mathrm{Cl_3CCOOH}$ | $0.7$ | $-I$ of three Cl |
| $\mathrm{HCOOH}$ | $3.75$ | charge on two equal O, nothing pushes |
| $\mathrm{C_6H_5COOH}$ | $4.20$ | ring pushes a little by resonance |
| $\mathrm{CH_3COOH}$ | $4.76$ | $+I$ of $\mathrm{CH_3}$ |
| Phenol | $10.0$ | spread into the ring |
| Water | $15.7$ | charge stays on O |
| Ethanol | $16$ | charge on O, $+I$ of the alkyl group |
| Ethyne | $25$ | $sp$ carbon |

- $-I$ and $-R$ groups make acids stronger, $+I$ and $+R$ weaker.
- **Ortho effect:** nearly every group in the ortho place makes benzoic acid **stronger**.

**Bases:** how free is the lone pair?

$$\text{in water:}\quad \mathrm{(CH_3)_2NH>CH_3NH_2>(CH_3)_3N>NH_3>C_6H_5NH_2}$$

> [!WARNING]
> For **ethyl** groups the order in water is $\mathrm{(C_2H_5)_2NH>(C_2H_5)_3N>C_2H_5NH_2>NH_3}$. Learn both.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- $\mathrm pK_a$, "stronger acid", "stronger base".

**When does it fail?** Do not look at the acid itself. Look at its **anion**.

**Do not mix it up with.** Small $\mathrm pK_a$: strong acid. Small $\mathrm pK_b$: strong base.

**Small example.** Ethanol or phenol?

Phenol: charge spread in the ring.

**30-second question.** Why is an amide hardly basic?

<details><summary>Answer</summary>

The pair of N is shared with C=O.

</details>

</details>

📖 [Lesson 10: Strong or weak acid? Look at what stays behind](./00-learn.md#l10), [Lesson 11: Bases: how free is the lone pair?](./00-learn.md#l11) · ✏️ [B12](./02-solved-numericals.md#b12) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A5](./02-solved-numericals.md#a5) [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8) [A14](./02-solved-numericals.md#a14) · 🎓 [JM1](./06-iit-jee.md#jm1)

---

<a id="13-rearrangement"></a>
## 13. Rearrangements and counting stereoisomers

![13. Rearrangements and counting stereoisomers](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**A carbocation moves to a better place** if it can: an H or an alkyl group of the **neighbour** carbon jumps over with its electron pair.

| Before | Shift | After |
|---|---|---|
| $\mathrm{(CH_3)_2CH{-}CH_2^+}$ primary | H | $\mathrm{(CH_3)_3C^+}$ tertiary |
| $\mathrm{(CH_3)_3C{-}CH_2^+}$ primary | $\mathrm{CH_3}$ | $\mathrm{(CH_3)_2C^+{-}C_2H_5}$ tertiary |

**Number of stereoisomers** with $n$ centres (chiral carbons and C=C with two forms):

- the two halves of the molecule are **different**: $2^n$
- two **equal** halves, $n$ chiral carbons, $n$ even: $2^{n-1}$ optically active $+\ 2^{\frac n2-1}$ meso

Tartaric acid: $n=2$: $2+1=3$.

> [!IMPORTANT]
> **Meso** = has chiral carbons, but also a mirror plane inside. It does not turn polarised light.

> [!NOTE]
> A chiral molecule can also exist without a chiral carbon: allenes with two different groups at each end ([P31](./03-practice.md#p31--chiral-without-a-chiral-carbon)).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A cation forms beside a better place, or several chiral carbons.

**When does it fail?** $2^n$ is the **greatest** number.

**Do not mix it up with.** The group moves **with** its pair to the positive neighbour.

**Small example.** $\mathrm{(CH_3)_2CH{-}CH_2^+}$?

H moves: tertiary cation.

**30-second question.** Meso: optically active?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 4: Same bonds, different in space](./00-learn.md#l4), [Lesson 9: The cation moves to a better place](./00-learn.md#l9) · ✏️ [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9)

---

<a id="14-go-deeper"></a>
## 14. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Degree of unsaturation | [B2](./02-solved-numericals.md#b2--how-many-rings-and-double-bonds) | [P1](./03-practice.md#p1--unsaturation) | [P44](./03-practice.md#p44--a-football-in-space) |
| Names | [B3](./02-solved-numericals.md#b3--a-simple-name), [B4](./02-solved-numericals.md#b4--names-with-a-functional-group) | [M1](./02-solved-numericals.md#m1--two-groups-in-one-molecule), [M2](./02-solved-numericals.md#m2--which-branch-gets-the-lower-number), [M3](./02-solved-numericals.md#m3--double-and-triple-bond) | [A13](./02-solved-numericals.md#a13--three-harder-names) |
| Counting isomers | [B6](./02-solved-numericals.md#b6--what-kind-of-isomers), [P7](./03-practice.md#p7--pentanes) | [M4](./02-solved-numericals.md#m4--counting-isomers), [M5](./02-solved-numericals.md#m5--pentenes) | [A3](./02-solved-numericals.md#a3--all-isomers-of-a-formula), [P32](./03-practice.md#p32--pentanols) |
| Stereoisomers | [B7](./02-solved-numericals.md#b7--cis-and-trans) | [P28](./03-practice.md#p28--two-double-bonds) | [A2](./02-solved-numericals.md#a2--counting-stereoisomers), [P45](./03-practice.md#p45--sugar-chain) |
| Intermediates | [B9](./02-solved-numericals.md#b9--two-ways-to-break-a-bond), [B10](./02-solved-numericals.md#b10--stable-cations) | [M12](./02-solved-numericals.md#m12--four-cations) | [A6](./02-solved-numericals.md#a6--matching-intermediates), [A14](./02-solved-numericals.md#a14--negative-carbon) |
| Hyperconjugation | [P13](./03-practice.md#p13--radicals) | [M6](./02-solved-numericals.md#m6--counting-hydrogens) | [A1](./02-solved-numericals.md#a1--a-cation-that-cannot-wait), [A10](./02-solved-numericals.md#a10--heat-of-hydrogenation) |
| Resonance | [M11](./02-solved-numericals.md#m11--which-structure-counts-most) | [P27](./03-practice.md#p27--nitrobenzene) | [A15](./02-solved-numericals.md#a15--where-is-the-charge), [P41](./03-practice.md#p41--conjugated-diene) |
| Aromaticity | [B13](./02-solved-numericals.md#b13--aromatic-or-not) | [P36](./03-practice.md#p36--lone-pair-in-or-out) | [A4](./02-solved-numericals.md#a4--hückels-rule), [A5](./02-solved-numericals.md#a5--an-unusually-acidic-hydrocarbon) |
| Acids | [B12](./02-solved-numericals.md#b12--the-stronger-acid) | [M7](./02-solved-numericals.md#m7--three-acids), [M8](./02-solved-numericals.md#m8--distance-matters), [M9](./02-solved-numericals.md#m9--substituted-phenols) | [A7](./02-solved-numericals.md#a7--same-group-different-place), [P42](./03-practice.md#p42--two-dicarboxylic-acids) |
| Bases | [M10](./02-solved-numericals.md#m10--which-nitrogen-gives-its-pair) | [P26](./03-practice.md#p26--substituted-anilines) | [A8](./02-solved-numericals.md#a8--amines-in-water), [P37](./03-practice.md#p37--two-nitrogen-rings) |
| Purification | [B14](./02-solved-numericals.md#b14--choosing-a-method) | [P14](./03-practice.md#p14--choose-the-distillation) | [A11](./02-solved-numericals.md#a11--travelling-with-steam) |
| Analysis | [B15](./02-solved-numericals.md#b15--burning-a-sample) | [M13](./02-solved-numericals.md#m13--nitrogen-by-dumas), [M14](./02-solved-numericals.md#m14--nitrogen-by-kjeldahl), [M15](./02-solved-numericals.md#m15--bromine-by-carius) | [A9](./02-solved-numericals.md#a9--from-burning-to-structure), [A12](./02-solved-numericals.md#a12--the-blue-colour) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c15.webp)

> Name the molecule by its highest group, count rings and double bonds, and then ask one question: where are electrons missing and where are there too many? Inductive effect, resonance, hyperconjugation and aromaticity decide how stable each particle is. The more stable the particle, the easier it forms: this explains acids, bases and nearly every reaction.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
