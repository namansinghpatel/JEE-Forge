# Hydrocarbons — Concepts

> **Class 11 · Chemistry · Chapter 9** — alkanes, alkenes, alkynes, benzene: how to make them, how they react, and why
> **Prerequisites:** [Organic Basics](../08-organic-basic-principles/01-concepts.md) (names, carbocations and radicals, resonance, isomers)
> **JEE weightage:** High: at least one question in every JEE Main paper, and the reactions return in all of Class 12 organic chemistry.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [The four families](#1-the-four-families)
2. [Making alkanes](#2-making-alkanes)
3. [Conformations](#3-conformations)
4. [Halogenation of alkanes](#4-halogenation-of-alkanes)
5. [Making alkenes](#5-making-alkenes)
6. [Addition to alkenes](#6-addition-to-alkenes)
7. [Oxidation of alkenes](#7-oxidation-of-alkenes)
8. [Alkynes: making and acidity](#8-alkynes-making-and-acidity)
9. [Reactions of alkynes](#9-reactions-of-alkynes)
10. [Benzene](#10-benzene)
11. [Electrophilic substitution](#11-electrophilic-substitution)

**Advanced (JEE Main & Advanced depth):**

12. [Rearrangement and stereochemistry](#12-rearrangement-and-stereochem)
13. [Directing groups](#13-directing-groups)
14. [Side chains and dienes](#14-side-chains-and-dienes)
15. [Finding a structure](#15-finding-a-structure)
16. [🔭 Go deeper: which problem trains which idea](#16-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Hydrocarbons concept map](./assets/cards/c0.webp)

---

<a id="1-the-four-families"></a>
## 1. The four families

![1. The four families](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Alkane | Alkene | Alkyne | Arene |
|---|---|---|---|---|
| open chain, one C=C or C≡C | $\mathrm{C_nH_{2n+2}}$ | $\mathrm{C_nH_{2n}}$ | $\mathrm{C_nH_{2n-2}}$ | $\mathrm{C_nH_{2n-6}}$ |
| hybrid | $sp^3$ | $sp^2$ | $sp$ | $sp^2$ |
| angle | $109.5^\circ$ | $120^\circ$ | $180^\circ$ | $120^\circ$ |
| C–C length in pm | $154$ | $134$ | $120$ | $139$ |
| typical reaction | radical substitution | electrophilic addition | addition, acidic H | electrophilic substitution |

- a ring takes away two H: cycloalkanes are $\mathrm{C_nH_{2n}}$, cycloalkenes $\mathrm{C_nH_{2n-2}}$

> [!NOTE]
> $\pi$ electrons lie open above and below the bond. Everything that looks for electrons goes there first.

</details>

---

<a id="2-making-alkanes"></a>
## 2. Making alkanes

![2. Making alkanes](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Method | Reaction | Carbon chain |
|---|---|---|
| hydrogenation | $\mathrm{CH_2{=}CH_2+H_2\xrightarrow{Ni}C_2H_6}$ | same |
| Wurtz | $\mathrm{2RX+2Na\xrightarrow{ether}R{-}R+2NaX}$ | doubled |
| Kolbe (electrolysis) | $\mathrm{2RCOO^-\to R{-}R+2CO_2+2e^-}$ | twice (n minus 1) |
| soda lime | $\mathrm{RCOONa+NaOH\xrightarrow{CaO}RH+Na_2CO_3}$ | one less |
| Grignard and water | $\mathrm{CH_3MgBr+H_2O\to CH_4+Mg(OH)Br}$ | same |
| Zn and acid | $\mathrm{RX+H_2\to RH+HX}$ | same |

> [!WARNING]
> Wurtz and Kolbe are only good for **symmetric** alkanes. Two different halides give a mixture of three. Methane cannot be made with them.

**Boiling point:** longer chain higher, more branches lower.

</details>

---

<a id="3-conformations"></a>
## 3. Conformations

![3. Conformations](./assets/cards/c3.webp)

🎬 **Moving picture.** Butane turns around its middle bond. The point on the curve shows the energy of the conformation you see.

![Moving picture: newman](./assets/anim/newman.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Around a C–C single bond the molecule turns freely. The pictures look along the bond (**Newman**).

| Butane (C2–C3) | Energy in kJ/mol |
|---|---|
| anti ($180^\circ$) | $0$ |
| gauche ($60^\circ$) | $3.8$ |
| eclipsed $\mathrm{CH_3}$/H ($120^\circ$) | about $16$ |
| eclipsed $\mathrm{CH_3}$/$\mathrm{CH_3}$ ($0^\circ$) | about $19$ |

Ethane: staggered to eclipsed $12.5$ kJ/mol.

> [!NOTE]
> At room temperature the molecules turn billions of times per second. So conformations are not isomers that you can separate.

</details>

---

<a id="4-halogenation-of-alkanes"></a>
## 4. Halogenation of alkanes

![4. Halogenation of alkanes](./assets/cards/c4.webp)

🎬 **Moving picture.** The two steps of the radical chain. The chlorine radical comes back at the end and starts again.

![Moving picture: chain](./assets/anim/chain.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{CH_4+Cl_2\xrightarrow{light}CH_3Cl+HCl}$$

**Radical chain:**

1. **Start:** $\mathrm{Cl_2\to2Cl^\bullet}$
2. **Chain:** $\mathrm{Cl^\bullet+CH_4\to HCl+CH_3^\bullet}$, then $\mathrm{CH_3^\bullet+Cl_2\to CH_3Cl+Cl^\bullet}$
3. **End:** two radicals meet

| Rate per H | primary | secondary | tertiary |
|---|---|---|---|
| $\mathrm{Cl_2}$, $25\ ^\circ\text{C}$ | $1$ | $3.8$ | $5$ |
| $\mathrm{Br_2}$, $127\ ^\circ\text{C}$ | $1$ | $82$ | $1600$ |

$$\boxed{\text{part of a product}\propto\text{number of H}\times\text{rate per H}}$$

- order of the halogens: $\mathrm{F_2>Cl_2>Br_2>I_2}$. Fluorine explodes, iodine goes backwards (needs an oxidising agent)

> [!TIP]
> Bromine is slow and **picks** the best place. Chlorine is fast and takes nearly everything.

</details>

---

<a id="5-making-alkenes"></a>
## 5. Making alkenes

![5. Making alkenes](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Method | Reagent |
|---|---|
| alcohol minus water | conc. $\mathrm{H_2SO_4}$, $443$ K |
| halide minus HX | **alcoholic** KOH, heat |
| 1,2-dihalide minus $\mathrm{X_2}$ | Zn |
| alkyne plus $\mathrm{H_2}$ | Lindlar (cis), Na in $\mathrm{NH_3}$ (trans) |

**Saytzeff:** the H leaves from the carbon with **fewer** H. The more substituted alkene forms most.

**Stability:** $\mathrm{R_2C{=}CR_2>R_2C{=}CHR>RCH{=}CHR\ (trans>cis)>RCH{=}CH_2}$

Reason: hyperconjugation. Proof: the more stable alkene gives **less** heat with $\mathrm{H_2}$.

> [!WARNING]
> Speed of the loss of water from alcohols: tertiary > secondary > primary. A cation forms, so it can **rearrange**.

</details>

---

<a id="6-addition-to-alkenes"></a>
## 6. Addition to alkenes

![6. Addition to alkenes](./assets/cards/c6.webp)

🎬 **Moving picture.** HBr and propene. The proton goes to the end, because the secondary cation is more stable. Then bromide joins.

![Moving picture: markov](./assets/anim/markov.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The electrophile takes the $\pi$ electrons first. The more stable **cation** decides.

$$\mathrm{CH_3{-}CH{=}CH_2+HBr\to CH_3{-}CHBr{-}CH_3}$$

**Markovnikov:** H goes to the carbon that already has more H.

**With peroxide, only HBr:**
$$\mathrm{CH_3{-}CH{=}CH_2+HBr\xrightarrow{peroxide}CH_3{-}CH_2{-}CH_2Br}$$

$\mathrm{Br^\bullet}$ adds first, and the more stable **radical** decides.

| Reagent | Adds | Where |
|---|---|---|
| HX | H, X | Markovnikov |
| $\mathrm{H_2O}$, $\mathrm{H^+}$ | H, OH | Markovnikov |
| $\mathrm{Br_2}$ | Br, Br | opposite sides (anti) |
| $\mathrm{Br_2}$ in water | Br, OH | OH at the more substituted C |
| $\mathrm{H_2}$, Ni | H, H | same side (syn) |

> [!NOTE]
> Speed: HI > HBr > HCl. More alkyl groups at C=C make the alkene faster.

</details>

---

<a id="7-oxidation-of-alkenes"></a>
## 7. Oxidation of alkenes

![7. Oxidation of alkenes](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Ozone cuts the double bond:**

| Carbon of C=C | $\mathrm{O_3}$, then Zn/$\mathrm{H_2O}$ | hot acidic $\mathrm{KMnO_4}$ |
|---|---|---|
| $\mathrm{{=}CH_2}$ | HCHO | $\mathrm{CO_2}$ |
| $\mathrm{{=}CHR}$ | RCHO | RCOOH |
| $\mathrm{{=}CR_2}$ | $\mathrm{R_2CO}$ | $\mathrm{R_2CO}$ |

**Cold, dilute, alkaline $\mathrm{KMnO_4}$** (Baeyer) adds two OH on the same side. The purple colour vanishes.

> [!TIP]
> Backwards: write the products with their O facing each other, delete the O, draw C=C.

</details>

---

<a id="8-alkynes-making-and-acidity"></a>
## 8. Alkynes: making and acidity

![8. Alkynes: making and acidity](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{CaC_2+2H_2O\to C_2H_2+Ca(OH)_2}$$

$$\mathrm{CH_2Br{-}CH_2Br}\xrightarrow{\mathrm{KOH}}\mathrm{CH_2{=}CHBr}\xrightarrow{\mathrm{NaNH_2}}\mathrm{HC{\equiv}CH}$$

(HBr leaves twice; the second time needs the stronger base.)

**The H at a triple bond is acidic:** $\mathrm pK_a$ $25$, because the $sp$ carbon has $50\%$ s character.

$$\mathrm{HC{\equiv}CH+NaNH_2\to HC{\equiv}CNa+NH_3}$$

- **longer chains:** $\mathrm{HC{\equiv}CNa+C_2H_5Br\to HC{\equiv}CC_2H_5+NaBr}$
- **test:** ammoniacal $\mathrm{AgNO_3}$ gives a **white**, ammoniacal CuCl a **red** precipitate

> [!WARNING]
> Only terminal alkynes ($\mathrm{RC{\equiv}CH}$) do this. NaOH is too weak a base for it.

</details>

---

<a id="9-reactions-of-alkynes"></a>
## 9. Reactions of alkynes

![9. Reactions of alkynes](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Reagent | from $\mathrm{RC{\equiv}CR}$ |
|---|---|
| $\mathrm{H_2}$, Ni | alkane |
| $\mathrm{H_2}$, Lindlar | **cis**-alkene |
| Na, liquid $\mathrm{NH_3}$ | **trans**-alkene |
| $\mathrm{Br_2}$ | dibromoalkene, then tetrabromoalkane |
| HX (two) | both X at the **same** carbon |
| $\mathrm{H_2O}$, $\mathrm{Hg^{2+}}$, $\mathrm{H^+}$ | ketone (only ethyne: ethanal) |
| hot $\mathrm{KMnO_4}$ | two acids |

**Water adds to an enol,** and this turns into C=O:

$$\mathrm{HC{\equiv}CH+H_2O}\longrightarrow\mathrm{CH_2{=}CHOH}\longrightarrow\mathrm{CH_3CHO}$$

**Three ethyne close to benzene** (red-hot iron tube, $873$ K):
$$\mathrm{3C_2H_2\to C_6H_6}$$

> [!NOTE]
> Alkynes react **slower** than alkenes with $\mathrm{Br_2}$ and HX, because the cation in between is less stable.

</details>

---

<a id="10-benzene"></a>
## 10. Benzene

![10. Benzene](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- all C–C bonds equal: $139$ pm, between $154$ and $134$
- six $\pi$ electrons in one cloud above and below the ring
- resonance energy: $3\cdot120-208=152$ kJ/mol

**Aromatic** (Hückel): ring, flat, conjugated all around, and
$$\boxed{4n+2\ \pi\text{ electrons}}$$

**Making benzene:** from ethyne; sodium benzoate with soda lime; phenol vapour over zinc dust.

> [!WARNING]
> Benzene does **not** decolourise bromine water or cold $\mathrm{KMnO_4}$. It prefers **substitution**, because then the ring stays aromatic.

</details>

---

<a id="11-electrophilic-substitution"></a>
## 11. Electrophilic substitution

![11. Electrophilic substitution](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. A strong electrophile $\mathrm{E^+}$ is made.
2. It takes two $\pi$ electrons: a cation, no longer aromatic (slow step).
3. $\mathrm{H^+}$ leaves, the ring is aromatic again (fast).

| Reaction | Reagents | Electrophile |
|---|---|---|
| nitration | conc. $\mathrm{HNO_3}$ + conc. $\mathrm{H_2SO_4}$ | $\mathrm{NO_2^+}$ |
| halogenation | $\mathrm{X_2}$, $\mathrm{FeX_3}$ | $\mathrm{X^+}$ (complex) |
| sulphonation | fuming $\mathrm{H_2SO_4}$ | $\mathrm{SO_3}$ |
| Friedel–Crafts alkylation | RCl, $\mathrm{AlCl_3}$ | $\mathrm{R^+}$ |
| Friedel–Crafts acylation | RCOCl, $\mathrm{AlCl_3}$ | $\mathrm{RCO^+}$ |

**Addition only with force:** $\mathrm{C_6H_6+3H_2\to C_6H_{12}}$ (Ni, heat, pressure) and $\mathrm{C_6H_6+3Cl_2\to C_6H_6Cl_6}$ (ultraviolet light).

> [!NOTE]
> Only sulphonation is easily reversed: steam takes $\mathrm{SO_3H}$ off again.

</details>

---

<a id="12-rearrangement-and-stereochem"></a>
## 12. Rearrangement and stereochemistry

![12. Rearrangement and stereochemistry](./assets/cards/c12.webp)

🎬 **Moving picture.** Nitration of benzene: attack, cation, loss of the proton.

![Moving picture: eas](./assets/anim/eas.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Where a free cation forms, look at the neighbour:** an H or $\mathrm{CH_3}$ moves, if the new cation is more stable.

| Water added with | Way | Rearrangement |
|---|---|---|
| dilute $\mathrm{H_2SO_4}$ | Markovnikov | **yes** |
| $\mathrm{Hg(OAc)_2}$, then $\mathrm{NaBH_4}$ | Markovnikov | no |
| $\mathrm{B_2H_6}$, then $\mathrm{H_2O_2}$/$\mathrm{OH^-}$ | OH at the end, syn | no |

**Same side or opposite?**

| | from cis | from trans |
|---|---|---|
| **anti** ($\mathrm{Br_2}$) | racemic | meso |
| **syn** (cold $\mathrm{KMnO_4}$, $\mathrm{OsO_4}$, $\mathrm{H_2}$) | meso | racemic |

> [!TIP]
> Learn one: **C**is, **A**nti, **R**acemic (CAR). Each change turns it round once.

</details>

---

<a id="13-directing-groups"></a>
## 13. Directing groups

![13. Directing groups](./assets/cards/c13.webp)

🎬 **Moving picture.** Bromine and trans-but-2-ene. Ring first, then bromide from the opposite side.

![Moving picture: bromonium](./assets/anim/bromonium.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Groups | Next group goes |
|---|---|---|
| activate | $\mathrm{NH_2}$, OH, $\mathrm{OCH_3}$, $\mathrm{NHCOCH_3}$, alkyl | ortho, para |
| deactivate weakly | F, Cl, Br, I | ortho, para |
| deactivate | $\mathrm{NO_2}$, CN, $\mathrm{SO_3H}$, CHO, COR, COOH, $\mathrm{N(CH_3)_3^+}$, $\mathrm{CF_3}$ | meta |

**Why?** A lone pair or an alkyl group can help the cation only if the new group sits ortho or para.

- two groups fight: the stronger **activating** one wins
- Friedel–Crafts fails with strongly deactivated rings (nitrobenzene) and with aniline (it binds $\mathrm{AlCl_3}$)

> [!WARNING]
> Halogens are the exception: they slow the reaction ($-I$), but still direct to ortho and para (lone pair).

</details>

---

<a id="14-side-chains-and-dienes"></a>
## 14. Side chains and dienes

![14. Side chains and dienes](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**The place beside a ring or a double bond** (benzylic, allylic) forms stable radicals and cations.

| Reagent | Attacks |
|---|---|
| $\mathrm{Br_2}$, light (or NBS) | side chain, first carbon |
| $\mathrm{Br_2}$, $\mathrm{FeBr_3}$ | ring |
| hot $\mathrm{KMnO_4}$ | whole side chain becomes COOH (if its first C has an H) |

**Conjugated dienes** add at 1,2 or at 1,4:

- cold: 1,2 (faster way)
- warm: 1,4 (more stable product)

**Diels–Alder:** diene ($4$ C) + alkene ($2$ C) close to a six-membered ring with one C=C.

> [!NOTE]
> Alkylation of benzene is hard to stop: the product is **more** reactive than benzene. Acylation stops after one, because C=O pulls electrons.

</details>

---

<a id="15-finding-a-structure"></a>
## 15. Finding a structure

![15. Finding a structure](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. **Formula:** $DU=\dfrac{2C+2-H-X+N}2$ counts rings and $\pi$ bonds.
2. **$\mathrm{H_2}$ taken up:** counts $\pi$ bonds. The rest are rings.
3. **Ozone:** the pieces show where C=C was.
4. **$\mathrm{AgNO_3}$ in ammonia:** terminal alkyne.
5. **Number of monochlorides:** kinds of H.

| Pieces | Alkene |
|---|---|
| one compound only | symmetric |
| one compound with **two** C=O | ring |
| HCHO | $\mathrm{{=}CH_2}$ at an end |
| $1$ mol gives three pieces | diene in a chain |

**Gas volumes:** $\mathrm{C_xH_y}$ needs $x+\dfrac y4$ volumes of $\mathrm{O_2}$ and gives $x$ volumes of $\mathrm{CO_2}$. After cooling water is liquid.

> [!TIP]
> Always count the carbons of all pieces. The sum must be the number in the start substance.

</details>

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Families, names | [B1](./02-solved-numericals.md#b1--four-families), [P1](./03-practice.md#p1--eight-carbons), [P2](./03-practice.md#p2--hybrids-in-propyne), [P5](./03-practice.md#p5--a-name) | [P19](./03-practice.md#p19--stable-alkenes) | [P31](./03-practice.md#p31--hexenes) |
| Making alkanes | [B2](./02-solved-numericals.md#b2--wurtz), [B3](./02-solved-numericals.md#b3--one-carbon-less), [B4](./02-solved-numericals.md#b4--electrolysis), [P3](./03-practice.md#p3--not-with-wurtz), [P4](./03-practice.md#p4--smallest-one) | [P18](./03-practice.md#p18--two-halides-at-once), [P27](./03-practice.md#p27--zinc-takes-both) | [M11](./02-solved-numericals.md#m11--making-a-chain-longer) |
| Physical, conformations | [B6](./02-solved-numericals.md#b6--boiling-points), [B7](./02-solved-numericals.md#b7--turning-ethane), [P7](./03-practice.md#p7--which-boils-higher) | [P19](./03-practice.md#p19--stable-alkenes) | [P44](./03-practice.md#p44--butane-turns) |
| Radicals | [B8](./02-solved-numericals.md#b8--chlorine-in-light), [P16](./03-practice.md#p16--only-one-monochloride) | [M3](./02-solved-numericals.md#m3--chlorine-chooses-little), [M4](./02-solved-numericals.md#m4--counting-monochlorides), [P17](./03-practice.md#p17--kinds-of-hydrogen) | [A12](./02-solved-numericals.md#a12--bromine-chooses-well), [P35](./03-practice.md#p35--propane-and-chlorine) |
| Making alkenes | [B9](./02-solved-numericals.md#b9--taking-water-away) | [M1](./02-solved-numericals.md#m1--which-alkene-wins), [M2](./02-solved-numericals.md#m2--heat-of-hydrogenation), [P20](./03-practice.md#p20--tertiary-alcohol) | [A13](./02-solved-numericals.md#a13--all-alkenes) |
| Addition | [B10](./02-solved-numericals.md#b10--two-ways-for-hbr), [P8](./03-practice.md#p8--bromine-vanishes), [P13](./03-practice.md#p13--alcohol-from-propene) | [P21](./03-practice.md#p21--kharasch), [P22](./03-practice.md#p22--on-a-ring) | [A1](./02-solved-numericals.md#a1--a-methyl-group-moves), [A7](./02-solved-numericals.md#a7--three-ways-to-an-alcohol), [A8](./02-solved-numericals.md#a8--hbr-and-peroxide), [P33](./03-practice.md#p33--hydrogen-moves) |
| Ozone, permanganate | [B11](./02-solved-numericals.md#b11--cutting-with-ozone), [B12](./02-solved-numericals.md#b12--test-for-double-bonds), [P9](./03-practice.md#p9--baeyer), [P11](./03-practice.md#p11--smallest-alkene) | [M5](./02-solved-numericals.md#m5--ozone-backwards), [M6](./02-solved-numericals.md#m6--hot-permanganate), [P23](./03-practice.md#p23--two-small-pieces) | [A4](./02-solved-numericals.md#a4--only-one-product), [A5](./02-solved-numericals.md#a5--rings-with-ozone), [P32](./03-practice.md#p32--a-diene), [P45](./03-practice.md#p45--reading-the-product) |
| Alkynes | [B13](./02-solved-numericals.md#b13--gas-for-welding), [B14](./02-solved-numericals.md#b14--water-and-ethyne), [P24](./03-practice.md#p24--white-precipitate) | [M7](./02-solved-numericals.md#m7--telling-alkynes-apart), [M8](./02-solved-numericals.md#m8--how-acidic), [M9](./02-solved-numericals.md#m9--cis-or-trans), [M10](./02-solved-numericals.md#m10--propyne-with-water-and-hbr), [M11](./02-solved-numericals.md#m11--making-a-chain-longer), [P25](./03-practice.md#p25--three-propynes), [P26](./03-practice.md#p26--sodium-in-ammonia) | [A11](./02-solved-numericals.md#a11--gas-volumes), [P43](./03-practice.md#p43--silver-salt) |
| Benzene | [B15](./02-solved-numericals.md#b15--who-attacks-benzene), [P10](./03-practice.md#p10--bonds-in-benzene), [P14](./03-practice.md#p14--sulphonation), [P15](./03-practice.md#p15--benzene-in-sunlight) | [M12](./02-solved-numericals.md#m12--three-become-one), [M14](./02-solved-numericals.md#m14--aromatic-or-not) | [A14](./02-solved-numericals.md#a14--how-stable-is-benzene), [P34](./03-practice.md#p34--a-little-resonance) |
| Substitution, directing | [B15](./02-solved-numericals.md#b15--who-attacks-benzene) | [M13](./02-solved-numericals.md#m13--where-does-the-next-group-go), [M15](./02-solved-numericals.md#m15--alkylation-with-a-surprise), [P29](./03-practice.md#p29--fast-and-slow) | [A10](./02-solved-numericals.md#a10--the-order-decides), [A15](./02-solved-numericals.md#a15--the-side-chain), [P39](./03-practice.md#p39--meta-acid), [P40](./03-practice.md#p40--para-acid) |
| Stereochemistry | [P7](./03-practice.md#p7--which-boils-higher) | [M9](./02-solved-numericals.md#m9--cis-or-trans) | [A2](./02-solved-numericals.md#a2--bromine-from-both-sides), [A3](./02-solved-numericals.md#a3--diols), [P36](./03-practice.md#p36--bromine-on-a-ring) |
| Dienes | [P2](./03-practice.md#p2--hybrids-in-propyne) | [A6](./02-solved-numericals.md#a6--one-or-four) | [P34](./03-practice.md#p34--a-little-resonance), [P41](./03-practice.md#p41--diels-and-alder) |
| Gas volumes | [B5](./02-solved-numericals.md#b5--burning-butane) | [P30](./03-practice.md#p30--weighing-carbide) | [A11](./02-solved-numericals.md#a11--gas-volumes), [P42](./03-practice.md#p42--contraction) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> Alkanes: radical substitution, count H times rate. Alkenes: the electrophile adds first, the more stable cation decides (Markovnikov); HBr with peroxide goes the other way. Ozone cuts C=C into two C=O. Terminal alkynes are acidic; Lindlar gives cis, sodium in ammonia trans. Benzene keeps its ring: electrophilic substitution; pushing groups direct to ortho and para, pulling groups to meta, halogens to ortho and para.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
