# Organic Chemistry Basics — Deep Dive

> Organic chemistry is not learning by heart. It is following electrons. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [The one question behind everything](#1-one-question)
2. [Which effect wins?](#2-which-wins)
3. [Comparing acids in five steps](#3-acids)
4. [The pKa ladder](#4-ladder)
5. [Three positions on a benzene ring](#5-positions)
6. [Counting isomers without missing one](#6-counting)
7. [Carbocation checklist](#7-cation)
8. [From percentages to a structure](#8-structure)
9. [Organic molecules in space](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-one-question"></a>
## 1. The one question behind everything

![1. The one question behind everything](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

> **Where are electrons, and where are they missing?**

- Too many electrons: lone pairs, $\pi$ bonds, negative charge → these places **attack** (nucleophile, base).
- Too few: positive charge, empty orbital, carbon bonded to O or a halogen → these places **are attacked**.

A reaction is an electron pair on its way from the first kind to the second. **Then ask:** how stable is the particle that forms? The path over the most stable particle wins.

> [!TIP]
> Mark every molecule with $\delta+$ and $\delta-$ before you think about the reaction. Half of the answer is then on the paper.

</details>

---

<a id="2-which-wins"></a>
## 2. Which effect wins?

![2. Which effect wins?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{aromaticity}>\text{resonance}>\text{hyperconjugation}>\text{inductive effect}}$$

| Group on the ring | $I$ | $R$ | Sum |
|---|---|---|---|
| $\mathrm{NH_2}$, OH, $\mathrm{OCH_3}$ | $-$ | $+$ strong | pushes |
| Cl, Br | $-$ | $+$ weak | pulls a little |
| $\mathrm{CH_3}$ | $+$ | hyperconjugation | pushes a little |
| $\mathrm{NO_2}$, CN, CHO | $-$ | $-$ | pulls strongly |

**Why do halogens break the rule?** The lone pairs of Cl ($3p$) overlap badly with the $2p$ orbital of carbon. So the resonance effect is weak and $-I$ wins.

> [!WARNING]
> Resonance works only if the groups can lie **flat**. Large neighbours can twist a group out of the plane and switch the effect off.

</details>

---

<a id="3-acids"></a>
## 3. Comparing acids in five steps

![3. Comparing acids in five steps](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Take the $\mathrm{H^+}$ away. Draw the **anions**.
2. On which **atom** is the charge? O is better than N, N better than C. Down a group: larger is better.
3. Is there **resonance**? Over two O atoms (carboxylate) is better than into a ring (phenoxide).
4. **Inductive** effect: how many pulling groups, how strong, how near?
5. **Hybridisation:** $sp>sp^2>sp^3$ for a charge on carbon.

**Example.** $\mathrm{CH_3COOH}$ and phenol: both charges on O, both with resonance. The carboxylate shares between two **equal** O atoms. Phenoxide must put the charge on carbon atoms. So acetic acid wins by five steps of $\mathrm pK_a$.

> [!NOTE]
> $\mathrm pK_a$ is a logarithm. A difference of $5$ means a factor of $100\thinspace 000$.

</details>

---

<a id="4-ladder"></a>
## 4. The pKa ladder

![4. The pKa ladder](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An acid gives its proton to the anion of every acid that stands **above** it on the ladder (larger $\mathrm pK_a$, weaker acid).

| Question | Answer from the ladder |
|---|---|
| Does acetic acid ($4.8$) react with $\mathrm{NaHCO_3}$ ($\mathrm{H_2CO_3}$: $6.4$)? | yes, $\mathrm{CO_2}$ bubbles |
| Does phenol ($10$)? | no |
| Does phenol react with NaOH (water: $15.7$)? | yes |
| Does ethanol ($16$) react with NaOH? | hardly |
| Does ethyne ($25$) react with $\mathrm{NaNH_2}$ ($\mathrm{NH_3}$: $38$)? | yes |

> [!IMPORTANT]
> This table separates mixtures: shake with $\mathrm{NaHCO_3}$ → the carboxylic acid goes into the water. Then with NaOH → the phenol. The neutral substance stays behind.

</details>

---

<a id="5-positions"></a>
## 5. Three positions on a benzene ring

![5. Three positions on a benzene ring](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Place | Resonance reaches it? | Inductive effect |
|---|---|---|
| ortho | yes | strong (near) |
| meta | **no** | medium |
| para | yes | weak (far) |

So a group can act in opposite ways: $\mathrm{OCH_3}$ makes benzoic acid weaker in para ($4.47$) and stronger in meta ($4.09$). Without a group: $4.20$.

> [!TIP]
> Draw arrows from the group. After each move the charge sits on ortho, para, ortho. It **never** lands on meta.

</details>

---

<a id="6-counting"></a>
## 6. Counting isomers without missing one

![6. Counting isomers without missing one](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Calculate $DU$. It tells you: rings, double bonds or none.
2. Write all **carbon skeletons**, from the longest chain down.
3. In each skeleton mark the **different** places (use symmetry).
4. Put the group on each different place.
5. At the end check for cis/trans and chiral carbons, if stereoisomers count.

| Carbons | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Alkanes | $1$ | $1$ | $1$ | $2$ | $3$ | $5$ | $9$ | $18$ |

**Alkyl groups:** propyl $2$, butyl $4$, pentyl $8$. So there are $4$ butanols and $8$ pentanols, $4$ and $8$ chlorides, and so on.

> [!TIP]
> Name each structure. If two have the same name, they are the same molecule.

</details>

---

<a id="7-cation"></a>
## 7. Carbocation checklist

![7. Carbocation checklist](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Each time a carbocation appears:

1. Is it **resonance** stabilised (allyl, benzyl, or a neighbour O or N with a lone pair)?
2. How many $\alpha$ hydrogens?
3. Can an H or an alkyl group from the **neighbour** carbon move and make it better? Then it will.
4. Can a small ring open or grow (4 → 5, 5 → 6)? This also makes it better.

> [!NOTE]
> $\mathrm{CH_3{-}O{-}CH_2^+}$ is much more stable than a tertiary cation. The lone pair of O fills the empty orbital, and **all** atoms have an octet.

> [!WARNING]
> Radicals normally do **not** rearrange by shifts of H or $\mathrm{CH_3}$. Carbocations do.

</details>

---

<a id="8-structure"></a>
## 8. From percentages to a structure

![8. From percentages to a structure](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Percentages ÷ atomic masses → simplest ratio.
2. Molar mass → molecular formula.
3. $DU$ → rings and double bonds.
4. Chemical tests → functional group.

| Test | Shows |
|---|---|
| $\mathrm{NaHCO_3}$: bubbles | COOH |
| $\mathrm{Br_2}$ water loses its colour | C=C, C≡C (also phenol, aniline) |
| Silver mirror (Tollens) | aldehyde |
| 2,4-DNP: orange solid | aldehyde or ketone |
| Neutral $\mathrm{FeCl_3}$: violet | phenol |
| Sodium: $\mathrm{H_2}$ bubbles | OH, COOH |

> [!TIP]
> $DU=1$ with one O is often C=O. $DU=1$ with two O is often COOH or an ester.

</details>

---

<a id="9-astronomy"></a>
## 9. Organic molecules in space

![9. Organic molecules in space](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **Methanol**, ethanol, formaldehyde, acetic acid and a simple sugar aldehyde have been found in gas clouds between the stars. Radio telescopes read their rotation lines.
- **Meteorites:** the Murchison stone (Australia, 1969) contained more than $70$ amino acids. Many do not occur in living things on Earth. So they were made in space.
- In some of them there was slightly more of the left-handed form. Life on Earth uses only **left-handed** amino acids. Whether the two facts are connected is an open question.
- $\mathrm{C_{60}}$, the football molecule, was found around old stars in 2010.
- **Titan**, the moon of Saturn, has lakes of methane and ethane.

> [!NOTE]
> Try [P44](./03-practice.md#p44--a-football-in-space): the degree of unsaturation of $\mathrm{C_{60}}$.

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Carbon of CHO, COOH, CN is number $1$.
- [ ] Only **one** ending for the group with the highest rank.
- [ ] Halogens count as H in $DU$.
- [ ] $+I$: tert-butyl > isopropyl > ethyl > methyl.
- [ ] Cis/trans: two different groups on **each** carbon.
- [ ] Carbanion order is the reverse of the carbocation order.
- [ ] Vinyl and phenyl cations are very unstable.
- [ ] Resonance does not reach the meta place.
- [ ] Cyclooctatetraene is **non**-aromatic, cyclobutadiene is **anti**aromatic.
- [ ] Amines in water: the secondary one is strongest.
- [ ] Dumas: subtract the water vapour pressure.
- [ ] Kjeldahl: one $\mathrm{H_2SO_4}$ takes two $\mathrm{NH_3}$.

</details>

