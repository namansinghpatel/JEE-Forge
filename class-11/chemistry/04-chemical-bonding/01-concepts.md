# Chemical Bonding — Concepts

> **Class 11 · Chemistry · Chapter 4** — ionic and covalent bonds, shapes, hybrid orbitals, dipole moment, molecular orbitals, hydrogen bonds
> **Prerequisites:** [Structure of Atom](../02-structure-of-atom/01-concepts.md) and [Periodicity](../03-classification-periodicity/01-concepts.md)
> **JEE weightage:** Very high. Shape, hybridisation and molecular orbitals are asked every year, and all of inorganic and organic chemistry needs them.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Why atoms bond: the octet rule](#1-octet)
2. [Ionic bond and lattice enthalpy](#2-ionic)
3. [Lewis structures and formal charge](#3-lewis)
4. [Resonance](#4-resonance)
5. [Length, enthalpy, angle, order](#5-parameters)
6. [VSEPR: the shape](#6-vsepr)
7. [Orbital overlap and hybridisation](#7-hybrid)
8. [Dipole moment](#8-dipole)
9. [Molecular orbitals](#9-mo)
10. [Hydrogen bond](#10-hydrogen)

**Advanced (JEE Main & Advanced depth):**

11. [Fajans' rules and ionic character](#11-fajans)
12. [Bond angles in detail and Bent's rule](#12-angles)
13. [Back bonding and bridges](#13-back-bonding)
14. [🔭 Go deeper: which problem trains which idea](#14-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Chemical bonding concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "which kind of bond", "octet" | metal or non-metal; count around the centre | [1](#1-octet) |
| "lattice enthalpy" | charges first, then distance | [2](#2-ionic) |
| "draw the structure", "formal charge" | count outer electrons | [3](#3-lewis) |
| equal bonds but different lines in the drawing | resonance: average the bonds | [4](#4-resonance) |
| "longer", "stronger" | bond order | [5](#5-parameters) |
| "shape", "bond angle", "lone pairs on Xe" | VSEPR: pairs around the centre | [6](#6-vsepr) |
| "hybridisation", "how many $\sigma$ and $\pi$" | count $\sigma$ + lone pairs | [7](#7-hybrid) |
| "dipole moment", "polar" | add the arrows, lone pair too | [8](#8-dipole) |
| "paramagnetic", $\mathrm{O_2^+}$, "removing an electron" | molecular orbitals | [9](#9-mo) |
| boiling points, ice, ortho and para | hydrogen bond | [10](#10-hydrogen) |
| "more covalent", "percentage ionic character" | Fajans; real ÷ full charge | [11](#11-fajans) |
| small differences of angles, place of F | Bent's rule, where the pairs sit | [12](#12-angles) |
| flat nitrogen, weak $\mathrm{BF_3}$, diborane | empty orbital: back bond, bridge | [13](#13-back-bonding) |

</details>

---

<a id="1-octet"></a>
## 1. Why atoms bond: the octet rule

![1. Why atoms bond: the octet rule](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Atoms bond because the energy becomes **lower**. Often they reach eight outer electrons, like a noble gas (H: two).

| Way | Bond | Example |
|---|---|---|
| electrons move from one atom to the other | ionic | NaCl |
| electrons are shared, one from each atom | covalent | $\mathrm{Cl_2}$ |
| both shared electrons come from **one** atom | coordinate (dative) | $\mathrm{NH_4^+}$, $\mathrm{H_3O^+}$ |

**Where the octet rule fails:**

| Case | Examples |
|---|---|
| too few electrons | $\mathrm{BeCl_2}$, $\mathrm{BF_3}$, $\mathrm{AlCl_3}$ |
| odd number of electrons | NO, $\mathrm{NO_2}$, $\mathrm{ClO_2}$ |
| more than eight, from period $3$ on | $\mathrm{PCl_5}$, $\mathrm{SF_6}$, $\mathrm{XeF_4}$ |

> [!WARNING]
> C, N, O and F **never** have more than eight outer electrons. They have only four outer orbitals.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- "Which bonds", or a molecule that breaks the octet rule.

**When does it fail?** The octet is a rule of thumb. Strict only for C, N, O, F.

**Do not mix it up with.** **Coordinate** bond: one atom gives both electrons. Afterwards it is like the others.

**Small example.** Electrons around S in $\mathrm{SF_6}$?

$6$ bonds: $12$.

**30-second question.** Can N have $10$?

<details><summary>Answer</summary>

No, it has only four orbitals in shell $2$.

</details>

</details>

📖 [Lesson 1: Why do atoms join at all?](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B4](./02-solved-numericals.md#b4) [M14](./02-solved-numericals.md#m14)

---

<a id="2-ionic"></a>
## 2. Ionic bond and lattice enthalpy

![2. Ionic bond and lattice enthalpy](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

It forms easily if

1. the metal has a **low ionisation enthalpy**,
2. the non-metal has a strongly **negative electron gain enthalpy**,
3. the **lattice enthalpy** is large. This is the most important point.

**Lattice enthalpy** = energy to separate one mole of the solid into gas ions:
$$\boxed{\text{lattice enthalpy}\propto\frac{z_+z_-}{r_++r_-}}$$

| Solid | NaI | NaCl | NaF | MgO |
|---|---|---|---|---|
| kJ/mol | $705$ | $788$ | $923$ | $3795$ |

**Ionic solids** are hard and brittle, melt at high temperature, and conduct when molten or dissolved, not as solids.

> [!TIP]
> Brittle, because a push moves one layer by one place. Then equal charges face each other, and the crystal splits.

> [!NOTE]
> An ionic bond has **no direction**. There is no "molecule" of NaCl.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Ions in a crystal, melting point of salts.

**When does it fail?** Distance is the second question. Charges come first.

**Do not mix it up with.** $\dfrac{z_+z_-}r$: doubling **both** charges gives factor $4$.

**Small example.** Larger: LiF or LiI?

LiF: shorter distance.

**30-second question.** CaO or NaF?

<details><summary>Answer</summary>

CaO: charges $2\times2$.

</details>

</details>

📖 [Lesson 2: Giving electrons away: the ionic bond](./00-learn.md#l2) · ✏️ [B13](./02-solved-numericals.md#b13) [A9](./02-solved-numericals.md#a9) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="3-lewis"></a>
## 3. Lewis structures and formal charge

![3. Lewis structures and formal charge](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Five steps:**

1. Add all outer electrons. Charge $-$: add. Charge $+$: subtract.
2. Put the least electronegative atom in the middle (never H).
3. Draw single bonds. Give the outer atoms their octets.
4. Put the rest on the middle atom.
5. Middle atom has no octet? Turn lone pairs of the neighbours into double bonds.

$$\boxed{\text{formal charge} = \text{outer electrons}-\text{lone electrons}-\text{number of bonds}}$$

**The better structure** has small formal charges, and the negative charge on the more electronegative atom.

| O=O–O | left | middle | right |
|---|---|---|---|
| Formal charge | $6-4-2 = 0$ | $6-2-3 = +1$ | $6-6-1 = -1$ |

> [!IMPORTANT]
> Check: the formal charges must add up to the charge of the particle.

> [!WARNING]
> Formal charge is a way of counting, not the real charge. In CO the carbon has $-1$ as formal charge, although O is more electronegative.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- "Lewis structure", "formal charge", "best structure".

**When does it fail?** The formal charge is a tool for counting, not a measured charge.

**Do not mix it up with.** Outer electrons − lone **electrons** − **number** of bonds.

**Small example.** N in $\mathrm{NH_4^+}$?

$5-0-4=+1$.

**30-second question.** What must the formal charges add up to?

<details><summary>Answer</summary>

The charge of the particle.

</details>

</details>

📖 [Lesson 3: Sharing electrons: how to draw a molecule](./00-learn.md#l3) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M2](./02-solved-numericals.md#m2) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JA6](./06-iit-jee.md#ja6)

---

<a id="4-resonance"></a>
## 4. Resonance

![4. Resonance](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Sometimes one Lewis structure is not enough. Then the real molecule is a **mixture** of several, with lower energy than any of them.

**Rules:** the atoms stay in place, only electrons ($\pi$ and lone pairs) move, and the number of unpaired electrons stays the same.

$$\boxed{\text{bond order} = \frac{\text{all bonds to the middle atom}}{\text{number of outer atoms}}}$$

| | $\mathrm{O_3}$ | $\mathrm{NO_3^-}$, $\mathrm{CO_3^{2-}}$ | benzene (C–C) |
|---|---|---|---|
| Bond order | $1.5$ | $1.33$ | $1.5$ |

In benzene all C–C bonds are $139$ pm: between single ($154$) and double ($134$).

> [!WARNING]
> The molecule does **not** jump between the structures. A mule is not sometimes a horse and sometimes a donkey.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Several good drawings differ only in double bonds and lone pairs.

**When does it fail?** The molecule does not jump between the drawings.

**Do not mix it up with.** Resonance moves **electrons**, never atoms.

**Small example.** Bond order in $\mathrm{SO_4^{2-}}$ (two S=O, two S–O)?

$\dfrac64=1.5$.

**30-second question.** Are the bonds in $\mathrm{NO_3^-}$ equal?

<details><summary>Answer</summary>

Yes, all three.

</details>

</details>

📖 [Lesson 4: When one drawing is not enough](./00-learn.md#l4) · ✏️ [M10](./02-solved-numericals.md#m10) · 🎓 [JM1](./06-iit-jee.md#jm1)

---

<a id="5-parameters"></a>
## 5. Length, enthalpy, angle, order

![5. Length, enthalpy, angle, order](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Bond | C–C | C=C | C≡C |
|---|---|---|---|
| Length (pm) | $154$ | $134$ | $120$ |
| Enthalpy (kJ/mol) | $348$ | $614$ | $839$ |

- Higher **bond order** → shorter and stronger.
- Larger atoms → longer and weaker: HF, HCl, HBr, HI.
- More $s$ character → shorter: C–H in $\mathrm{C_2H_2}$ < $\mathrm{C_2H_4}$ < $\mathrm{C_2H_6}$.

> [!NOTE]
> **Exception:** F–F ($159$ kJ/mol) is weaker than Cl–Cl ($243$). In the small $\mathrm{F_2}$ the lone pairs are too close and repel each other.

> [!TIP]
> C=C is not twice as strong as C–C: the $\pi$ part ($266$) is weaker than the $\sigma$ part ($348$).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- "Arrange by length", "bond enthalpy".

**When does it fail?** Compare the same kind of atoms.

**Do not mix it up with.** Higher order: **shorter** and **stronger**.

**Small example.** Shortest: $\mathrm{N_2}$, $\mathrm{O_2}$, $\mathrm{F_2}$?

$\mathrm{N_2}$: order $3$.

**30-second question.** Is C=C twice as strong as C–C?

<details><summary>Answer</summary>

No: $614$ against $2\times348$. The $\pi$ bond is weaker.

</details>

</details>

📖 [Lesson 7: How orbitals overlap: sigma and pi](./00-learn.md#l7) · ✏️ [B9](./02-solved-numericals.md#b9) [M5](./02-solved-numericals.md#m5)

---

<a id="6-vsepr"></a>
## 6. VSEPR: the shape

![6. VSEPR: the shape](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Electron pairs stay as far apart as possible. Repulsion: **lone–lone > lone–bond > bond–bond**.

**Count:** places = $\sigma$ bonds + lone pairs. A double or triple bond is **one** place.
$$\text{lone pairs} = \frac{\text{outer electrons of the middle atom}-\text{charge}-\text{electrons used for bonds}}2$$

| Places | 0 lone pairs | 1 | 2 | 3 |
|---|---|---|---|---|
| 2 | linear | | | |
| 3 | trigonal planar $\mathrm{BF_3}$ | bent $\mathrm{SO_2}$ | | |
| 4 | tetrahedral $\mathrm{CH_4}$ | pyramidal $\mathrm{NH_3}$ | bent $\mathrm{H_2O}$ | |
| 5 | trigonal bipyramidal $\mathrm{PCl_5}$ | see-saw $\mathrm{SF_4}$ | T-shaped $\mathrm{ClF_3}$ | linear $\mathrm{XeF_2}$ |
| 6 | octahedral $\mathrm{SF_6}$ | square pyramidal $\mathrm{BrF_5}$ | square planar $\mathrm{XeF_4}$ | |
| 7 | pentagonal bipyramidal $\mathrm{IF_7}$ | | pentagonal planar $\mathrm{XeF_5^-}$ | |

**Where do lone pairs go?** $5$ places: on the **equator**. $6$ places: **opposite** each other.

> [!IMPORTANT]
> The **shape** is the shape of the atoms. Lone pairs decide it, but they are not part of the name.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- "Shape", "angle", "how many lone pairs".

**When does it fail?** Arrangement of pairs is not the shape. The shape names only the atoms.

**Do not mix it up with.** $4$ pairs: $109.5°$. $5$: $90°$ and $120°$. $6$: $90°$.

**Small example.** $\mathrm{BrF_5}$?

$6$ pairs, $1$ lone: square pyramid.

**30-second question.** Where do lone pairs go in a bipyramid?

<details><summary>Answer</summary>

To the equator.

</details>

</details>

📖 [Lesson 5: Electron pairs push each other away: shape](./00-learn.md#l5), [Lesson 6: Lone pairs push harder](./00-learn.md#l6) · ✏️ [B5](./02-solved-numericals.md#b5) [B15](./02-solved-numericals.md#b15) [M1](./02-solved-numericals.md#m1) [M3](./02-solved-numericals.md#m3) [A5](./02-solved-numericals.md#a5) [A12](./02-solved-numericals.md#a12) [A13](./02-solved-numericals.md#a13) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA1](./06-iit-jee.md#ja1) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-hybrid"></a>
## 7. Orbital overlap and hybridisation

![7. Orbital overlap and hybridisation](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A covalent bond forms when two orbitals **overlap** and two electrons with opposite spin share the space.

| | $\sigma$ bond | $\pi$ bond |
|---|---|---|
| Overlap | head-on | sideways |
| Strength | stronger | weaker |
| Rotation around the bond | free | blocked |

Single bond: $1\sigma$. Double: $1\sigma+1\pi$. Triple: $1\sigma+2\pi$.

**Hybridisation:** orbitals of the same atom mix and give the same number of new orbitals that point to the right places.

| Places ($\sigma$ + lone pairs) | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|
| Hybrid | $sp$ | $sp^2$ | $sp^3$ | $sp^3d$ | $sp^3d^2$ | $sp^3d^3$ |
| Angle | $180°$ | $120°$ | $109.5°$ | $90°$, $120°$ | $90°$ | $72°$, $90°$ |

> [!TIP]
> Fast formula: places $=\frac12(V+M-q)$. $V$ = outer electrons of the middle atom, $M$ = number of single-bonded atoms (H, halogens), $q$ = charge with its sign. Oxygen adds nothing.

> [!NOTE]
> $\pi$ bonds use **unhybridised** $p$ orbitals. For $\mathrm{PCl_5}$ and $\mathrm{SF_6}$ the $d$ orbitals are a school model. Exact calculations show only a small part of $d$. JEE uses the model.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- "Hybridisation", "$\sigma$ and $\pi$".

**When does it fail?** Do not count $\pi$ bonds for the hybridisation.

**Do not mix it up with.** $2\to sp$, $3\to sp^2$, $4\to sp^3$, $5\to sp^3d$, $6\to sp^3d^2$.

**Small example.** C in $\mathrm{H_2CO}$?

$3$ $\sigma$, no lone pair: $sp^2$.

**30-second question.** $\sigma$ and $\pi$ in $\mathrm{N_2}$?

<details><summary>Answer</summary>

$1\sigma$, $2\pi$.

</details>

</details>

📖 [Lesson 7: How orbitals overlap: sigma and pi](./00-learn.md#l7), [Lesson 8: Mixing orbitals: hybridisation](./00-learn.md#l8) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [A14](./02-solved-numericals.md#a14) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM7](./06-iit-jee.md#jm7) [JA1](./06-iit-jee.md#ja1)

---

<a id="8-dipole"></a>
## 8. Dipole moment

![8. Dipole moment](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$1\ \text{D} = 3.336\times10^{-30}\ \text{C m} \qquad \boxed{\mu = q\times d}$$

It is a **vector**. In chemistry the arrow points to the **negative** end. The dipole moment of a molecule is the sum of all bond arrows and lone pair arrows.
$$\mu = \sqrt{\mu_1^2+\mu_2^2+2\mu_1\mu_2\cos\theta} \qquad \text{equal arrows: }\mu = 2\mu_b\cos\frac\theta2$$

| $\mu = 0$ | $\mu\neq0$ |
|---|---|
| $\mathrm{CO_2}$, $\mathrm{BF_3}$, $\mathrm{CCl_4}$, $\mathrm{PCl_5}$, $\mathrm{SF_6}$, $\mathrm{XeF_4}$ | $\mathrm{H_2O}$ $1.85$, $\mathrm{NH_3}$ $1.47$, $\mathrm{CHCl_3}$ $1.04$, $\mathrm{NF_3}$ $0.23$ D |

> [!IMPORTANT]
> Lone pairs count. In $\mathrm{NH_3}$ the lone pair works **with** the bonds, in $\mathrm{NF_3}$ **against** them.

> [!WARNING]
> Physics draws the arrow from $-$ to $+$. Chemistry draws it from $+$ to $-$, with a small cross at the $+$ end.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "Polar", "dipole moment", angle between two equal bonds.

**When does it fail?** Polar bonds do not always make a polar molecule.

**Do not mix it up with.** $\mu=2\mu_b\cos\dfrac\theta2$: **half** the angle.

**Small example.** $\mathrm{SO_2}$ or $\mathrm{CO_2}$ polar?

$\mathrm{SO_2}$: bent.

**30-second question.** Trans-1,2-dichloroethene?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 9: Unequal sharing: polar bonds and polar molecules](./00-learn.md#l9) · ✏️ [B10](./02-solved-numericals.md#b10) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [M13](./02-solved-numericals.md#m13) [A2](./02-solved-numericals.md#a2) [A15](./02-solved-numericals.md#a15) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JA4](./06-iit-jee.md#ja4)

---

<a id="9-mo"></a>
## 9. Molecular orbitals

![9. Molecular orbitals](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Atomic orbitals join into orbitals of the **whole** molecule. $n$ orbitals give $n$ new ones: half bonding (lower), half antibonding (*, higher).

**Order of energy:**

| Molecules | Order |
|---|---|
| up to $\mathrm{N_2}$ ($\mathrm{Li_2}$ to $\mathrm{N_2}$) | $\sigma_{2s}<\sigma^*_{2s}<\pi_{2p}<\sigma_{2p}<\pi^*_{2p}<\sigma^*_{2p}$ |
| $\mathrm{O_2}$, $\mathrm{F_2}$, $\mathrm{Ne_2}$ | $\sigma_{2s}<\sigma^*_{2s}<\sigma_{2p}<\pi_{2p}<\pi^*_{2p}<\sigma^*_{2p}$ |

$$\boxed{\text{bond order} = \frac{N_b-N_a}2}$$

| | $\mathrm{B_2}$ | $\mathrm{C_2}$ | $\mathrm{N_2}$ | $\mathrm{O_2}$ | $\mathrm{F_2}$ | $\mathrm{Ne_2}$ |
|---|---|---|---|---|---|---|
| Bond order | $1$ | $2$ | $3$ | $2$ | $1$ | $0$ |
| Unpaired electrons | $2$ | $0$ | $0$ | $2$ | $0$ | |

Unpaired electrons → **paramagnetic** (drawn into a magnet). $\mu_{spin} = \sqrt{n(n+2)}$ BM.

> [!TIP]
> Shortcut by the total number of electrons (with $1s$): $14$ electrons → order $3$. Each electron more **or** fewer: $0.5$ less. It works from $10$ to $18$ electrons.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "Magnetic", "bond order of an ion", odd electrons.

**When does it fail?** Up to $\mathrm{N_2}$ the order is $\pi_{2p}$ below $\sigma_{2p}$. From $\mathrm{O_2}$ it is reversed.

**Do not mix it up with.** Bond order $=\dfrac{\text{bonding}-\text{antibonding}}2$.

**Small example.** $\mathrm{He_2}$?

$\dfrac{2-2}2=0$: does not exist.

**30-second question.** NO has one $\pi^*$ electron. Order?

<details><summary>Answer</summary>

$2.5$.

</details>

</details>

📖 [Lesson 10: Orbitals of the whole molecule](./00-learn.md#l10) · ✏️ [B8](./02-solved-numericals.md#b8) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [A4](./02-solved-numericals.md#a4) [A11](./02-solved-numericals.md#a11) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10)

---

<a id="10-hydrogen"></a>
## 10. Hydrogen bond

![10. Hydrogen bond](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

H bonded to **F, O or N** is so positive that it attracts a lone pair of another F, O or N.

- Strength: about $10$ to $40$ kJ/mol. Much weaker than a covalent bond, stronger than other forces between molecules.

| | Between molecules | Inside one molecule |
|---|---|---|
| Example | $\mathrm{H_2O}$, HF, alcohols, p-nitrophenol | o-nitrophenol, salicylaldehyde |
| Boiling point | **higher** | not raised |
| Solubility in water | higher | lower |

**What it explains:** water boils at $100$ °C, $\mathrm{H_2S}$ at $-60$ °C. Ice floats. Acetic acid forms pairs. DNA holds together.

> [!IMPORTANT]
> Boiling: $\mathrm{H_2O}$ ($100$) > HF ($20$) > $\mathrm{NH_3}$ ($-33$ °C). The bond in HF is stronger, but water has **twice as many**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- High boiling points, H next to F, O, N.

**When does it fail?** The H in $\mathrm{CH_4}$ makes no hydrogen bonds.

**Do not mix it up with.** **Inside** one molecule (o-nitrophenol) or **between** molecules.

**Small example.** Higher boiling: ethanol or dimethyl ether?

Ethanol: it has O–H.

**30-second question.** Hydrogen bonds per molecule in ice, counted once?

<details><summary>Answer</summary>

$2$.

</details>

</details>

📖 [Lesson 11: The hydrogen bond](./00-learn.md#l11) · ✏️ [B12](./02-solved-numericals.md#b12) [M9](./02-solved-numericals.md#m9) [A10](./02-solved-numericals.md#a10) · 🎓 [JM6](./06-iit-jee.md#jm6)

---

<a id="11-fajans"></a>
## 11. Fajans' rules and ionic character

![11. Fajans' rules and ionic character](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

No bond is $100\%$ ionic. The cation pulls the electron cloud of the anion toward itself: **polarisation** → covalent character.

**More covalent if** the cation is **small** and **highly charged**, the anion is **large** and highly charged, or the cation has $18$ outer electrons ($\mathrm{Cu^+}$, $\mathrm{Ag^+}$) instead of $8$.

| Order of covalent character | Reason |
|---|---|
| NaCl < $\mathrm{MgCl_2}$ < $\mathrm{AlCl_3}$ | charge of the cation |
| $\mathrm{BaCl_2}$ < $\mathrm{CaCl_2}$ < $\mathrm{BeCl_2}$ | size of the cation |
| AgF < AgCl < AgBr < AgI | size of the anion |
| NaCl < CuCl | $18$-electron cation |

More covalent: lower melting point, less soluble in water, more colour.

$$e\times1\ \text{Å} = 4.80\ \text{D} \qquad \boxed{\%\ \text{ionic} = \frac{\mu_{measured}}{e\thinspace d}\times100}$$

Estimate from electronegativity (Hannay and Smyth): $16\thinspace \Delta\chi+3.5\thinspace \Delta\chi^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- "More covalent", "percentage ionic character".

**When does it fail?** No bond is $100\%$ ionic.

**Do not mix it up with.** Small, highly charged **cation**; large **anion**: covalent.

**Small example.** $\mathrm{FeCl_2}$ or $\mathrm{FeCl_3}$ more covalent?

$\mathrm{FeCl_3}$: higher charge.

**30-second question.** $\mu$ for full charges $1$ Å apart?

<details><summary>Answer</summary>

$4.80$ D.

</details>

</details>

📖 [Lesson 12: Nothing is purely ionic](./00-learn.md#l12) · ✏️ [B11](./02-solved-numericals.md#b11) [B14](./02-solved-numericals.md#b14) [M15](./02-solved-numericals.md#m15) [A1](./02-solved-numericals.md#a1)

---

<a id="12-angles"></a>
## 12. Bond angles in detail and Bent's rule

![12. Bond angles in detail and Bent's rule](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Order of the questions:**

1. How many **places**? $180° > 120° > 109.5°$
2. How many **lone pairs**? Each one makes the angle smaller.
3. Same places, same lone pairs: how close are the **bonding pairs** to the middle atom?

| Comparison | Reason |
|---|---|
| $\mathrm{NH_3}$ $107°$ > $\mathrm{PH_3}$ $94°$ > $\mathrm{AsH_3}$ $92°$ | larger middle atom: pairs farther away |
| $\mathrm{NH_3}$ $107°$ > $\mathrm{NF_3}$ $102°$ | F pulls the pairs away |
| $\mathrm{PF_3}<\mathrm{PCl_3}<\mathrm{PBr_3}$ | less electronegative and larger partners |

**How much** $s$ **character?** For two equal hybrids: $\cos\theta = \dfrac s{s-1}$.

**Bent's rule:** electronegative partners prefer hybrid orbitals with **less** $s$ character.

- In a bipyramid they sit on the **axis**: $\mathrm{PCl_3F_2}$ has both F axial, so $\mu=0$.
- Lone pairs like much $s$ character: they sit on the equator.

> [!NOTE]
> A double bond also needs more room than a single one: in $\mathrm{COCl_2}$ the angle Cl–C–Cl is only $112°$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Same number of pairs, still different angles.

**When does it fail?** First settle the number of pairs and lone pairs.

**Do not mix it up with.** Electronegative atoms take the hybrid with **less** $s$.

**Small example.** $\mathrm{NH_3}$ or $\mathrm{NF_3}$: larger angle?

$\mathrm{NH_3}$.

**30-second question.** $s$ share for $109.5°$?

<details><summary>Answer</summary>

$25\%$.

</details>

</details>

📖 [Lesson 6: Lone pairs push harder](./00-learn.md#l6), [Lesson 8: Mixing orbitals: hybridisation](./00-learn.md#l8) · ✏️ [M4](./02-solved-numericals.md#m4) [A2](./02-solved-numericals.md#a2) [A3](./02-solved-numericals.md#a3) [A15](./02-solved-numericals.md#a15) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA3](./06-iit-jee.md#ja3) [JA5](./06-iit-jee.md#ja5)

---

<a id="13-back-bonding"></a>
## 13. Back bonding and bridges

![13. Back bonding and bridges](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Back bonding:** a lone pair moves into an **empty** orbital of the neighbour. The bond becomes shorter.

| Case | Result |
|---|---|
| $\mathrm{BF_3}$: $2p$ of F → empty $2p$ of B | weak Lewis acid: $\mathrm{BF_3<BCl_3<BBr_3}$ |
| $\mathrm{N(SiH_3)_3}$: lone pair of N → Si | flat, a weak base |
| $\mathrm{O(SiH_3)_2}$ | wide angle ($144°$) |

**Bridges** help when electrons are missing:

- $\mathrm{B_2H_6}$: $12$ electrons. Four normal B–H bonds and two **B–H–B bridges** with two electrons for three atoms. The bridge H atoms lie above and below the plane.
- $\mathrm{Al_2Cl_6}$: Cl gives a lone pair to the second Al. These bridges are normal two-electron bonds.
- $\mathrm{BeCl_2}$: a chain with Cl bridges in the solid, linear molecules in the hot gas.

> [!IMPORTANT]
> $\mathrm{BF_3}$ does not form $\mathrm{B_2F_6}$: back bonding already helps boron.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- B has an empty $p$ orbital, or Si stands next to N.

**When does it fail?** Needs orbitals of similar size: $2p$–$2p$ is good, $2p$–$4p$ is bad.

**Do not mix it up with.** **Back bond:** lone pair goes into an empty orbital. **Bridge:** two electrons for three atoms.

**Small example.** Stronger Lewis acid: $\mathrm{BF_3}$ or $\mathrm{BCl_3}$?

$\mathrm{BCl_3}$.

**30-second question.** How many bridges in $\mathrm{B_2H_6}$?

<details><summary>Answer</summary>

Two.

</details>

</details>

📖 [Lesson 7: How orbitals overlap: sigma and pi](./00-learn.md#l7) · ✏️ [A6](./02-solved-numericals.md#a6) [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8)

---

<a id="14-go-deeper"></a>
## 14. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Lewis and formal charge | [B2](./02-solved-numericals.md#b2--counting-outer-electrons), [B3](./02-solved-numericals.md#b3--formal-charges-in-ozone) | [M2](./02-solved-numericals.md#m2--the-best-structure) | [P17](./03-practice.md#p17--cyanate), [A8](./02-solved-numericals.md#a8--diborane-counts-its-electrons) |
| Resonance | [P24](./03-practice.md#p24--equal-bonds) | [M10](./02-solved-numericals.md#m10--shared-double-bond) | [P33](./03-practice.md#p33--same-electrons-same-shape) |
| Ionic bond | [B13](./02-solved-numericals.md#b13--lattice-enthalpy) | [P9](./03-practice.md#p9--stronger-lattice) | [A9](./02-solved-numericals.md#a9--from-salt-to-magnesia), [P37](./03-practice.md#p37--lattice-of-sodium-fluoride) |
| Shapes | [B5](./02-solved-numericals.md#b5--three-shapes), [B15](./02-solved-numericals.md#b15--xenon-difluoride) | [M1](./02-solved-numericals.md#m1--three-fluorides), [P16](./03-practice.md#p16--more-shapes) | [A5](./02-solved-numericals.md#a5--matching-shapes-with-lone-pairs), [A12](./02-solved-numericals.md#a12--xenon-and-oxygen) |
| Hybridisation, $\sigma$ and $\pi$ | [B6](./02-solved-numericals.md#b6--hybridisation-of-carbon), [B7](./02-solved-numericals.md#b7--sigma-and-pi) | [M11](./02-solved-numericals.md#m11--finding-hybridisation-fast), [M12](./02-solved-numericals.md#m12--a-longer-molecule) | [A14](./02-solved-numericals.md#a14--which-molecules-are-flat) |
| Bond angles | [M3](./02-solved-numericals.md#m3--five-molecules-five-angles) | [M4](./02-solved-numericals.md#m4--ammonia-and-its-relatives), [P18](./03-practice.md#p18--one-electron-makes-the-difference) | [A3](./02-solved-numericals.md#a3--how-much-s-is-in-the-bond), [A15](./02-solved-numericals.md#a15--where-does-fluorine-sit) |
| Dipole moment | [B10](./02-solved-numericals.md#b10--polar-or-not) | [M7](./02-solved-numericals.md#m7--why-is-ammonia-more-polar), [M8](./02-solved-numericals.md#m8--adding-two-arrows) | [A2](./02-solved-numericals.md#a2--angle-from-the-dipole-moment), [M13](./02-solved-numericals.md#m13--three-dichlorobenzenes) |
| Molecular orbitals | [B8](./02-solved-numericals.md#b8--oxygen-is-attracted-by-a-magnet) | [M5](./02-solved-numericals.md#m5--losing-an-electron), [M6](./02-solved-numericals.md#m6--the-oxygen-family) | [A4](./02-solved-numericals.md#a4--molecular-orbital-statements), [A11](./02-solved-numericals.md#a11--easier-or-harder-to-ionise) |
| Hydrogen bond | [B12](./02-solved-numericals.md#b12--hydrogen-bonds) | [M9](./02-solved-numericals.md#m9--two-nitrophenols) | [A10](./02-solved-numericals.md#a10--how-strong-is-a-hydrogen-bond-in-ice) |
| Fajans, ionic character | [B14](./02-solved-numericals.md#b14--which-is-more-covalent), [B11](./02-solved-numericals.md#b11--how-ionic-is-hcl) | [M15](./02-solved-numericals.md#m15--melting-points-and-fajans) | [A1](./02-solved-numericals.md#a1--two-ways-to-the-ionic-character) |
| Back bonding, bridges | [P5](./03-practice.md#p5--boron-takes-a-fourth-partner) | [P41](./03-practice.md#p41--aluminium-chloride-vapour) | [A6](./02-solved-numericals.md#a6--flat-or-pyramid), [A7](./02-solved-numericals.md#a7--the-strongest-lewis-acid) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c15.webp)

> Atoms bond to lower their energy. Count electrons for the Lewis structure, count places ($\sigma$ bonds and lone pairs) for shape and hybridisation, add arrows for the dipole moment, and fill molecular orbitals for bond order and magnetism. Fajans' rules tell how covalent an ionic bond is, and hydrogen bonds explain water.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
