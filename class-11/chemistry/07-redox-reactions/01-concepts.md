# Redox Reactions — Concepts

> **Class 11 · Chemistry · Chapter 7** — oxidation numbers, oxidising and reducing agents, types of redox reactions, balancing, titrations, electrode potentials
> **Prerequisites:** [Mole Concept](../01-mole-concept/01-concepts.md) and [Chemical Bonding](../04-chemical-bonding/01-concepts.md) (electronegativity)
> **JEE weightage:** Medium as a chapter, high as a tool: oxidation numbers and n-factors are needed in mole concept, p-block, d-block and electrochemistry.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Oxidation and reduction](#1-oxidation-and-reduction)
2. [Rules for oxidation numbers](#2-rules-for-oxidation-numbers)
3. [Finding oxidation numbers](#3-finding-oxidation-numbers)
4. [Oxidising and reducing agents](#4-oxidising-and-reducing-agent)
5. [Types of redox reactions](#5-types-of-redox-reactions)
6. [One element, two directions](#6-one-element-two-directions)
7. [Balancing with oxidation numbers](#7-balancing-with-oxidation-num)
8. [Half reactions in acid](#8-half-reactions-in-acid)
9. [Half reactions in a base](#9-half-reactions-in-a-base)
10. [The Daniell cell](#10-the-daniell-cell)

**Advanced (JEE Main & Advanced depth):**

11. [When the formula misleads](#11-when-the-formula-misleads)
12. [The n-factor](#12-the-n-factor)
13. [Redox titrations](#13-redox-titrations)
14. [Will the reaction run?](#14-will-the-reaction-run)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Redox Reactions concept map](./assets/cards/c0.webp)

---

<a id="1-oxidation-and-reduction"></a>
## 1. Oxidation and reduction

![1. Oxidation and reduction](./assets/cards/c1.webp)

🎬 **Moving picture.** Zinc gives two electrons to a copper ion. The charges change, the sum does not.

![Moving picture: electrons](./assets/anim/electrons.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\mathrm{Zn+Cu^{2+}\to Zn^{2+}+Cu}$$

| | Oxidation | Reduction |
|---|---|---|
| electrons | are lost | are gained |
| oxidation number | goes up | goes down |
| old meaning | O joins, H leaves | O leaves, H joins |

**Both** happen at the same time. Electrons cannot stay alone.

$$\boxed{\text{electrons lost}=\text{electrons gained}}$$

> [!TIP]
> **OIL RIG:** Oxidation Is Loss, Reduction Is Gain.

</details>

---

<a id="2-rules-for-oxidation-numbers"></a>
## 2. Rules for oxidation numbers

![2. Rules for oxidation numbers](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Use them **in this order**. The upper rule wins.

| | Atom | Number |
|---|---|---|
| 1 | element ($\mathrm{O_2}$, $\mathrm{S_8}$, Fe) | $0$ |
| 2 | ion of one atom | its charge |
| 3 | F | $-1$ |
| 4 | group 1, group 2, Al | $+1$, $+2$, $+3$ |
| 5 | H | $+1$ (with metals $-1$) |
| 6 | O | $-2$ |
| 7 | the last atom | the rest |

$$\boxed{\text{sum of all oxidation numbers}=\text{charge}}$$

**Oxygen is special in:** peroxides $-1$, superoxides $-\dfrac12$, $\mathrm{OF_2}$ $+2$, $\mathrm{O_2F_2}$ $+1$.

> [!NOTE]
> An oxidation number is the charge an atom **would** have, if every bond gave both electrons to the more electronegative atom. It is bookkeeping, not a real charge.

</details>

---

<a id="3-finding-oxidation-numbers"></a>
## 3. Finding oxidation numbers

![3. Finding oxidation numbers](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Call the unknown $x$ and use the sum.

| Formula | Equation | $x$ |
|---|---|---|
| $\mathrm{KMnO_4}$ | $1+x-8=0$ | $+7$ |
| $\mathrm{Cr_2O_7^{2-}}$ | $2x-14=-2$ | $+6$ |
| $\mathrm{NH_4^+}$ | $x+4=+1$ | $-3$ |
| $\mathrm{Na_2S_2O_3}$ | $2+2x-6=0$ | $+2$ (average) |
| $\mathrm{Fe_3O_4}$ | $3x-8=0$ | $+\dfrac83$ (average) |

**Limits:** the highest number of a main group element is its group digit (S: $+6$), the lowest is that minus $8$ (S: $-2$).

> [!WARNING]
> A result above the limit (Cr $+10$, S $+8$) means: there is a peroxide group inside. See section 11.

</details>

---

<a id="4-oxidising-and-reducing-agent"></a>
## 4. Oxidising and reducing agents

![4. Oxidising and reducing agents](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Oxidising agent | Reducing agent |
|---|---|---|
| with electrons | takes them | gives them |
| is itself | reduced | oxidised |
| examples | $\mathrm{KMnO_4}$, $\mathrm{K_2Cr_2O_7}$, $\mathrm{O_2}$, $\mathrm{Cl_2}$, $\mathrm{HNO_3}$ | metals, $\mathrm{H_2}$, C, CO, $\mathrm{H_2S}$, $\mathrm{Sn^{2+}}$, $\mathrm{I^-}$ |

**Look at the ladder of the element:**

- at the **top**: can only oxidise ($\mathrm{KMnO_4}$, $\mathrm{H_2SO_4}$, $\mathrm{HNO_3}$)
- at the **bottom**: can only reduce ($\mathrm{H_2S}$, $\mathrm{NH_3}$, $\mathrm{I^-}$)
- in the **middle**: both ($\mathrm{H_2O_2}$, $\mathrm{SO_2}$, $\mathrm{HNO_2}$)

> [!NOTE]
> This looks only at the named element. The $\mathrm{H^+}$ of $\mathrm{H_2S}$ could still take electrons from a metal.

</details>

---

<a id="5-types-of-redox-reactions"></a>
## 5. Types of redox reactions

![5. Types of redox reactions](./assets/cards/c5.webp)

🎬 **Moving picture.** A zinc strip in copper sulphate solution. The blue colour fades, copper grows on the zinc.

![Moving picture: displace](./assets/anim/displace.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Type | Example |
|---|---|
| combination | $\mathrm{2Mg+O_2\to2MgO}$ |
| decomposition | $\mathrm{2KClO_3\to2KCl+3O_2}$ |
| displacement of a metal | $\mathrm{Zn+CuSO_4\to ZnSO_4+Cu}$ |
| displacement of hydrogen | $\mathrm{Zn+2HCl\to ZnCl_2+H_2}$ |
| displacement of a halogen | $\mathrm{Cl_2+2KBr\to2KCl+Br_2}$ |

**Not redox** (no number changes):

- acid and base: $\mathrm{HCl+NaOH\to NaCl+H_2O}$
- precipitation: $\mathrm{AgNO_3+NaCl\to AgCl+NaNO_3}$
- $\mathrm{CaCO_3\to CaO+CO_2}$

> [!TIP]
> A free element on one side only? Then it is always redox.

</details>

---

<a id="6-one-element-two-directions"></a>
## 6. One element, two directions

![6. One element, two directions](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Disproportionation:** one number splits into a higher and a lower one.

- $\mathrm{2H_2O_2\to2H_2O+O_2}$
- cold, dilute alkali: $\mathrm{Cl_2+2OH^-\to Cl^-+ClO^-+H_2O}$
- hot, concentrated alkali: $\mathrm{3Cl_2+6OH^-\to5Cl^-+ClO_3^-+3H_2O}$
- $\mathrm{P_4+3OH^-+3H_2O\to PH_3+3H_2PO_2^-}$

**Comproportionation:** two numbers meet in the middle.

- $\mathrm{2H_2S+SO_2\to3S+2H_2O}$

> [!WARNING]
> Only an element in a **middle** oxidation number can disproportionate. Fluorine cannot: it has no positive number.

</details>

---

<a id="7-balancing-with-oxidation-num"></a>
## 7. Balancing with oxidation numbers

![7. Balancing with oxidation numbers](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Example: copper and dilute nitric acid.

1. **Find the changes.** Cu: $0\to+2$ (gives $2$). N: $+5\to+2$ (takes $3$).
2. **Cross them.** $3$ Cu and $2$ NO.
3. **Other atoms.** $\mathrm{3Cu(NO_3)_2}$ needs $6$ more nitrate: $8$ $\mathrm{HNO_3}$.
4. **O and H last.** $4$ $\mathrm{H_2O}$.

$$\mathrm{3Cu+8HNO_3\to3Cu(NO_3)_2+2NO+4H_2O}$$

> [!TIP]
> Count the electrons for the whole formula: $\mathrm{Cr_2O_7^{2-}}$ takes $2\cdot3=6$, $\mathrm{C_2O_4^{2-}}$ gives $2\cdot1=2$.

</details>

---

<a id="8-half-reactions-in-acid"></a>
## 8. Half reactions in acid

![8. Half reactions in acid](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Always the same order:

1. atoms except O and H
2. O with $\mathrm{H_2O}$
3. H with $\mathrm{H^+}$
4. charge with $\mathrm{e^-}$
5. make the electrons equal, add, cancel

**Example** permanganate and iron(II):

$$\mathrm{MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O}$$

$$\mathrm{Fe^{2+}\to Fe^{3+}+e^-}\qquad(\times5)$$

$$\mathrm{MnO_4^-+5Fe^{2+}+8H^+\to Mn^{2+}+5Fe^{3+}+4H_2O}$$

> [!WARNING]
> Check atoms **and** charge at the end. Here $-1+10+8=17$ and $2+15=17$.

</details>

---

<a id="9-half-reactions-in-a-base"></a>
## 9. Half reactions in a base

![9. Half reactions in a base](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Do all steps as in acid. Then add as many $\mathrm{OH^-}$ as there are $\mathrm{H^+}$, on **both** sides. $\mathrm{H^+}$ and $\mathrm{OH^-}$ become water.

**Example:**

$$\mathrm{MnO_4^-+4H^++3e^-\to MnO_2+2H_2O}$$

add $\mathrm{4OH^-}$ and cancel $\mathrm{2H_2O}$:

$$\mathrm{MnO_4^-+2H_2O+3e^-\to MnO_2+4OH^-}$$

With iodide ($\mathrm{2I^-\to I_2+2e^-}$):

$$\mathrm{2MnO_4^-+6I^-+4H_2O\to2MnO_2+3I_2+8OH^-}$$

> [!NOTE]
> A finished equation for a base contains no $\mathrm{H^+}$. One for acid contains no $\mathrm{OH^-}$.

</details>

---

<a id="10-the-daniell-cell"></a>
## 10. The Daniell cell

![10. The Daniell cell](./assets/cards/c10.webp)

🎬 **Moving picture.** Daniell cell. Electrons run through the wire, ions through the salt bridge. Zinc gets thinner, copper gets thicker.

![Moving picture: daniell](./assets/anim/daniell.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Keep the two half reactions apart, and the electrons must run through a wire.

| | Zinc side | Copper side |
|---|---|---|
| happens | $\mathrm{Zn\to Zn^{2+}+2e^-}$ | $\mathrm{Cu^{2+}+2e^-\to Cu}$ |
| name | anode, minus | cathode, plus |

**Salt bridge:** its ions keep both solutions neutral and close the circuit.

**Standard potential $E^\circ$:** the wish of a couple to take electrons, compared with $\mathrm{H^+/H_2}$ ($0$ V).

| Couple | $E^\circ$ in V |
|---|---|
| $\mathrm{Zn^{2+}/Zn}$ | $-0.76$ |
| $\mathrm{Fe^{2+}/Fe}$ | $-0.44$ |
| $\mathrm{Cu^{2+}/Cu}$ | $+0.34$ |
| $\mathrm{Fe^{3+}/Fe^{2+}}$ | $+0.77$ |
| $\mathrm{Ag^+/Ag}$ | $+0.80$ |
| $\mathrm{Cl_2/Cl^-}$ | $+1.36$ |
| $\mathrm{MnO_4^-/Mn^{2+}}$ | $+1.51$ |

> [!TIP]
> An **An**ode is where **ox**idation happens: "AnOx". Reduction at the cathode: "RedCat".

</details>

---

<a id="11-when-the-formula-misleads"></a>
## 11. When the formula misleads

![11. When the formula misleads](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Draw the structure. Bonds between **equal** atoms count zero.

| Substance | Rule gives | True |
|---|---|---|
| $\mathrm{CrO_5}$ | $+10$ | $+6$ (two O–O groups) |
| $\mathrm{H_2SO_5}$ | $+8$ | $+6$ (one O–O) |
| $\mathrm{H_2S_2O_8}$ | $+7$ | $+6$ (one O–O) |
| $\mathrm{Na_2S_4O_6}$ | $+2.5$ | $+5,0,0,+5$ |
| $\mathrm{C_3O_2}$ | $+\dfrac43$ | $+2,0,+2$ |
| $\mathrm{Br_3O_8}$ | $+\dfrac{16}3$ | $+6,+4,+6$ |
| $\mathrm{NH_4NO_3}$ | $+1$ | $-3$ and $+5$ |
| $\mathrm{FeS_2}$ | – | Fe $+2$, S $-1$ |

> [!NOTE]
> A fraction is always an average. The electrons themselves are counted right with the average, too, if you multiply by the number of atoms.

</details>

---

<a id="12-the-n-factor"></a>
## 12. The n-factor

![12. The n-factor](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Electrons per formula unit** that are given or taken.

| Substance | Change | n |
|---|---|---|
| $\mathrm{KMnO_4}$, acid | to $\mathrm{Mn^{2+}}$ | $5$ |
| $\mathrm{KMnO_4}$, neutral, weak base | to $\mathrm{MnO_2}$ | $3$ |
| $\mathrm{KMnO_4}$, strong base | to $\mathrm{MnO_4^{2-}}$ | $1$ |
| $\mathrm{K_2Cr_2O_7}$, acid | to $\mathrm{Cr^{3+}}$ | $6$ |
| $\mathrm{C_2O_4^{2-}}$ | to $\mathrm{CO_2}$ | $2$ |
| $\mathrm{FeC_2O_4}$ | to $\mathrm{Fe^{3+}}$, $\mathrm{CO_2}$ | $3$ |
| $\mathrm{S_2O_3^{2-}}$ with $\mathrm{I_2}$ | to $\mathrm{S_4O_6^{2-}}$ | $1$ |
| $\mathrm{H_2O_2}$ | both ways | $2$ |

$$\boxed{n_1\cdot\text{moles}_1=n_2\cdot\text{moles}_2}$$

Equivalent mass $=\dfrac Mn$. The coefficients of the equation are the n-factors **crossed** (and shortened).

> [!WARNING]
> In a disproportionation only a part of the molecules is oxidised. For $\mathrm{3Br_2}$ with $5$ electrons: $n=\dfrac53$.

</details>

---

<a id="13-redox-titrations"></a>
## 13. Redox titrations

![13. Redox titrations](./assets/cards/c13.webp)

🎬 **Moving picture.** Permanganate drops into an iron(II) solution. Each drop loses its colour, until no iron(II) is left.

![Moving picture: titration](./assets/anim/titration.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$n_1M_1V_1=n_2M_2V_2$$

| Titration | End point |
|---|---|
| $\mathrm{KMnO_4}$, acid | first **lasting pink**, it is its own indicator |
| $\mathrm{K_2Cr_2O_7}$, acid | redox indicator (diphenylamine) turns violet |
| $\mathrm{I_2}$ with thiosulphate | the blue of starch **vanishes** |

**Iodine as a messenger:** an oxidising agent sets free $\mathrm{I_2}$ from KI, thiosulphate measures it:

$$\mathrm{I_2+2S_2O_3^{2-}\to2I^-+S_4O_6^{2-}}$$

**Back titration:** add too much, measure the rest, subtract.

> [!NOTE]
> Permanganate needs **dilute sulphuric acid**. HCl would be oxidised, $\mathrm{HNO_3}$ is an oxidising agent itself.

</details>

---

<a id="14-will-the-reaction-run"></a>
## 14. Will the reaction run?

![14. Will the reaction run?](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{E^\circ_{cell}=E^\circ_{\text{is reduced}}-E^\circ_{\text{is oxidised}}}$$

Positive: it runs by itself (standard conditions).

- never multiply $E^\circ$ by coefficients
- $E^\circ$ values do **not** add up. $nE^\circ$ do:

$$E^\circ_{3}=\frac{n_1E^\circ_1+n_2E^\circ_2}{n_1+n_2}$$

**Disproportionation runs if** the step **down** (reduction) has a higher $E^\circ$ than the step **up**:

- $\mathrm{Cu^+}$: $0.52>0.15$, so $\mathrm{2Cu^+\to Cu^{2+}+Cu}$ runs
- $\mathrm{Fe^{2+}}$: $-0.44\lt0.77$, stable

> [!TIP]
> $\mathrm{Fe^{3+}}$ and Fe comproportionate: $\mathrm{2Fe^{3+}+Fe\to3Fe^{2+}}$. An iron nail keeps an $\mathrm{Fe^{2+}}$ solution fresh.

</details>

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Oxidation numbers | [B2](./02-solved-numericals.md#b2--sulphur), [B3](./02-solved-numericals.md#b3--manganese), [B4](./02-solved-numericals.md#b4--ions), [P2](./03-practice.md#p2--phosphoric-acid), [P3](./03-practice.md#p3--three-times-nitrogen), [P4](./03-practice.md#p4--carbon), [P5](./03-practice.md#p5--chlorine-in-acids), [P6](./03-practice.md#p6--a-salt-with-a-group) | [M9](./02-solved-numericals.md#m9--rust-and-magnetite), [P16](./03-practice.md#p16--averages), [P17](./03-practice.md#p17--complexes) | [A3](./02-solved-numericals.md#a3--peroxo-acids-of-sulphur), [P31](./03-practice.md#p31--carbon-suboxide), [P32](./03-practice.md#p32--brown-ring), [P33](./03-practice.md#p33--oxygen-with-plus-one) |
| Special O and H | [B5](./02-solved-numericals.md#b5--oxygen-is-not-always-minus-two), [B6](./02-solved-numericals.md#b6--hydride), [P7](./03-practice.md#p7--barium-peroxide), [P8](./03-practice.md#p8--calcium-hydride) | [M7](./02-solved-numericals.md#m7--peroxide-can-do-both) | [A1](./02-solved-numericals.md#a1--chromium-peroxide), [A2](./02-solved-numericals.md#a2--two-kinds-of-sulphur), [A10](./02-solved-numericals.md#a10--statements-about-peroxide) |
| Agents | [B1](./02-solved-numericals.md#b1--who-gives-who-takes), [B8](./02-solved-numericals.md#b8--find-the-agents), [P1](./03-practice.md#p1--salt-from-its-elements), [P9](./03-practice.md#p9--making-oxygen), [P11](./03-practice.md#p11--thermite), [P12](./03-practice.md#p12--fluorine-and-water) | [M14](./02-solved-numericals.md#m14--who-is-stronger), [P18](./03-practice.md#p18--one-role-or-two), [P29](./03-practice.md#p29--three-metals) | [A10](./02-solved-numericals.md#a10--statements-about-peroxide) |
| Types | [B7](./02-solved-numericals.md#b7--redox-or-not), [B9](./02-solved-numericals.md#b9--name-the-type), [B11](./02-solved-numericals.md#b11--chlorine-in-cold-alkali), [P10](./03-practice.md#p10--white-precipitate) | [M4](./02-solved-numericals.md#m4--chlorine-in-hot-alkali), [P24](./03-practice.md#p24--yellow-deposit-at-volcanoes), [P25](./03-practice.md#p25--green-turns-purple) | [A4](./02-solved-numericals.md#a4--fertiliser), [P37](./03-practice.md#p37--who-can-disproportionate) |
| Balancing in acid | [B10](./02-solved-numericals.md#b10--counting-electrons), [B12](./02-solved-numericals.md#b12--half-reaction), [B13](./02-solved-numericals.md#b13--copper-and-silver), [P13](./03-practice.md#p13--nitrate-to-no), [P15](./03-practice.md#p15--aluminium-in-acid) | [M1](./02-solved-numericals.md#m1--permanganate-and-oxalate), [M2](./02-solved-numericals.md#m2--dichromate-and-iron), [M5](./02-solved-numericals.md#m5--acid-with-two-jobs), [M6](./02-solved-numericals.md#m6--copper-in-nitric-acid), [P19](./03-practice.md#p19--dichromate-and-iodide), [P20](./03-practice.md#p20--sulphite) | [A5](./02-solved-numericals.md#a5--three-atoms-change), [A7](./02-solved-numericals.md#a7--copperi-sulphide) |
| Balancing in a base | [B11](./02-solved-numericals.md#b11--chlorine-in-cold-alkali) | [M3](./02-solved-numericals.md#m3--in-a-base), [M8](./02-solved-numericals.md#m8--white-phosphorus-in-alkali), [P21](./03-practice.md#p21--green-to-brown), [P22](./03-practice.md#p22--nitrate-to-ammonia) | [P35](./03-practice.md#p35--cyanide), [P36](./03-practice.md#p36--a-big-n-factor) |
| n-factor | [B10](./02-solved-numericals.md#b10--counting-electrons), [P13](./03-practice.md#p13--nitrate-to-no) | [M13](./02-solved-numericals.md#m13--permanganate-in-three-media), [P26](./03-practice.md#p26--equivalent-masses), [P27](./03-practice.md#p27--sulphur-dioxide) | [A11](./02-solved-numericals.md#a11--matching-n-factors), [P34](./03-practice.md#p34--roasting-pyrite), [P42](./03-practice.md#p42--another-medium), [P45](./03-practice.md#p45--bromine-in-carbonate) |
| Titrations | [P23](./03-practice.md#p23--iodine-and-thiosulphate) | [M10](./02-solved-numericals.md#m10--titration-of-iron), [M11](./02-solved-numericals.md#m11--oxalic-acid-crystals), [M12](./02-solved-numericals.md#m12--how-much-copper), [P28](./03-practice.md#p28--dichromate-titration) | [A6](./02-solved-numericals.md#a6--ironii-oxalate), [A8](./02-solved-numericals.md#a8--acid-and-reducing-agent), [A9](./02-solved-numericals.md#a9--back-titration), [A12](./02-solved-numericals.md#a12--finding-the-strength-of-thiosulphate), [A13](./02-solved-numericals.md#a13--bleaching-powder), [P38](./03-practice.md#p38--matching-titrations), [P39](./03-practice.md#p39--volume-strength), [P40](./03-practice.md#p40--iron-ore), [P41](./03-practice.md#p41--iodate) |
| Potentials | [B14](./02-solved-numericals.md#b14--daniell-cell), [B15](./02-solved-numericals.md#b15--will-it-react), [P14](./03-practice.md#p14--zinc-coat) | [M15](./02-solved-numericals.md#m15--ironiii-and-iodide), [P30](./03-practice.md#p30--zinc-and-silver) | [A14](./02-solved-numericals.md#a14--can-copperi-live-in-water), [P43](./03-practice.md#p43--why-not-hydrochloric-acid), [P44](./03-practice.md#p44--adding-steps) |
| Unknown ion | [B4](./02-solved-numericals.md#b4--ions) | [M10](./02-solved-numericals.md#m10--titration-of-iron) | [A15](./02-solved-numericals.md#a15--unknown-ion) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> Oxidation is loss of electrons, the oxidation number goes up. The oxidising agent is reduced. Sum of oxidation numbers = charge; H $+1$, O $-2$ (peroxides $-1$). Balance: atoms, O with water, H with $\mathrm{H^+}$, charge with electrons; in a base add $\mathrm{OH^-}$ on both sides. Titration: n-factor times moles is equal on both sides. A reaction runs if $E^\circ_{cell}$ is positive.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
