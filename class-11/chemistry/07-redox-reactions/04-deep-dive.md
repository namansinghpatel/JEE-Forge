# Redox Reactions — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for the exam](#1-a-plan-for-the-exam)
2. [What an oxidation number really is](#2-what-an-oxidation-number-rea)
3. [Three ways to get the coefficients](#3-three-ways-to-get-the-coeffi)
4. [More than one atom changes](#4-more-than-one-atom-changes)
5. [Moles of electrons: one way for all titrations](#5-moles-of-electrons-one-way-f)
6. [Colours you should know](#6-colours-you-should-know)
7. [Why does the oxalate titration need heat?](#7-why-does-the-oxalate-titrati)
8. [The ladder of potentials](#8-the-ladder-of-potentials)
9. [Redox in space](#9-redox-in-space)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-the-exam"></a>
## 1. A plan for the exam

![1. A plan for the exam](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The question asks for | Do this |
|---|---|
| an oxidation number | sum rule. Above the limit? Look for O–O or S–S |
| the agents | which number goes down? That is the oxidising agent |
| the type | how many elements change? One: disproportionation or comproportionation |
| coefficients | cross the electrons, then charge, then water |
| volumes, percentages | $n_1\cdot\text{moles}_1=n_2\cdot\text{moles}_2$, no full equation needed |
| does it run? | $E^\circ$ of the reduced one minus $E^\circ$ of the oxidised one |

> [!IMPORTANT]
> Balance the charge before you count water. With the charge you get $\mathrm{H^+}$ in one step.

</details>

---

<a id="2-what-an-oxidation-number-rea"></a>
## 2. What an oxidation number really is

![2. What an oxidation number really is](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

There are three ways to share the electrons of a bond:

| | Bond electrons go | CO: C and O |
|---|---|---|
| oxidation number | both to the more electronegative atom | $+2$, $-2$ |
| formal charge | one to each atom | $-1$, $+1$ |
| real charge | somewhere between | nearly $0$ |

So Mn in $\mathrm{MnO_4^-}$ has no real charge of $+7$. The number only tells you how many electrons are missing in the bookkeeping.

> [!NOTE]
> The book must balance, and that is why it works: every electron that leaves one column arrives in another.

</details>

---

<a id="3-three-ways-to-get-the-coeffi"></a>
## 3. Three ways to get the coefficients

![3. Three ways to get the coefficients](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Take $\mathrm{Cr_2O_7^{2-}}$ and $\mathrm{C_2O_4^{2-}}$ in acid.

- **Crossing:** n-factors $6$ and $2$, so $1:3$.
- **Charge:** left $-2-6+x$, right $2\cdot3=6$. So $x=14$ $\mathrm{H^+}$.
- **Hydrogen:** $7$ $\mathrm{H_2O}$.
- **Check with oxygen:** $7+12=19$ and $12+7=19$.

$$\mathrm{Cr_2O_7^{2-}+3C_2O_4^{2-}+14H^+\to2Cr^{3+}+6CO_2+7H_2O}$$

> [!TIP]
> Oxygen is the free check. If it fits, everything fits.

</details>

---

<a id="4-more-than-one-atom-changes"></a>
## 4. More than one atom changes

![4. More than one atom changes](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{FeS_2}$, $\mathrm{As_2S_3}$, $\mathrm{CrI_3}$, $\mathrm{Cu_2S}$: add up **all** electrons of one formula.

For $\mathrm{As_2S_3}$ to $\mathrm{AsO_4^{3-}}$ and $\mathrm{SO_4^{2-}}$:
$$2(5-3)+3(6+2)=28$$

**A trick that never fails:** if you do not know the numbers in the start substance, give all atoms zero. For a neutral formula the sum is the same:
$$2\cdot5+3\cdot6=28$$

> [!NOTE]
> Works because the sum of the oxidation numbers of a neutral formula is zero anyway. For $\mathrm{FeS_2}$ with $\mathrm{Fe^{3+}}$ and $\mathrm{SO_2}$: $3+2\cdot4=11$.

</details>

---

<a id="5-moles-of-electrons-one-way-f"></a>
## 5. Moles of electrons: one way for all titrations

![5. Moles of electrons: one way for all titrations](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Do not learn equations. Follow the electrons:

$$\text{electrons taken by all oxidising agents}=\text{electrons given by all reducing agents}$$

Example (back titration of $\mathrm{MnO_2}$ with oxalic acid and $\mathrm{KMnO_4}$):
$$2n(\mathrm{MnO_2})+5n(\mathrm{KMnO_4})=2n(\text{oxalic acid})$$

**Mixtures with NaOH and $\mathrm{KMnO_4}$:** NaOH counts acid H, $\mathrm{KMnO_4}$ counts oxalate. Two equations, two unknowns.

> [!WARNING]
> One substance can have two n-factors: $\mathrm{H_2C_2O_4}$ has $2$ and $2$, $\mathrm{NaHC_2O_4}$ has $1$ as an acid and $2$ as a reducing agent.

</details>

---

<a id="6-colours-you-should-know"></a>
## 6. Colours you should know

![6. Colours you should know](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Species | Colour |
|---|---|
| $\mathrm{MnO_4^-}$ | purple |
| $\mathrm{MnO_4^{2-}}$ | green |
| $\mathrm{MnO_2}$ | brown-black solid |
| $\mathrm{Mn^{2+}}$ | nearly colourless |
| $\mathrm{Cr_2O_7^{2-}}$ | orange |
| $\mathrm{CrO_4^{2-}}$ | yellow |
| $\mathrm{Cr^{3+}}$ | green |
| $\mathrm{I_2}$ in KI | brown, with starch blue |

**Careful:** $\mathrm{CrO_4^{2-}}$ and $\mathrm{Cr_2O_7^{2-}}$ both have Cr $+6$. Their change with acid is **not** redox:
$$\mathrm{2CrO_4^{2-}+2H^+\to Cr_2O_7^{2-}+H_2O}$$

</details>

---

<a id="7-why-does-the-oxalate-titrati"></a>
## 7. Why does the oxalate titration need heat?

![7. Why does the oxalate titration need heat?](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Permanganate and oxalate are slow at first, although $E^\circ_{cell}$ is large. Warm the flask to about $60$ °C.

After the first drops it gets faster by itself: the $\mathrm{Mn^{2+}}$ that forms is a **catalyst** (autocatalysis).

> [!NOTE]
> $E^\circ$ tells you **whether** a reaction can run, never **how fast**.

</details>

---

<a id="8-the-ladder-of-potentials"></a>
## 8. The ladder of potentials

![8. The ladder of potentials](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write the couples with the highest $E^\circ$ on top. The left partner (oxidised form) of an **upper** couple reacts with the right partner (reduced form) of a **lower** one.

| Oxidised form | Reduced form | $E^\circ$ in V |
|---|---|---|
| $\mathrm{MnO_4^-}$ | $\mathrm{Mn^{2+}}$ | $1.51$ |
| $\mathrm{Cl_2}$ | $\mathrm{Cl^-}$ | $1.36$ |
| $\mathrm{Fe^{3+}}$ | $\mathrm{Fe^{2+}}$ | $0.77$ |
| $\mathrm{I_2}$ | $\mathrm{I^-}$ | $0.54$ |
| $\mathrm{Cu^{2+}}$ | Cu | $0.34$ |
| $\mathrm{H^+}$ | $\mathrm{H_2}$ | $0$ |
| $\mathrm{Fe^{2+}}$ | Fe | $-0.44$ |

- iron in acid gives $\mathrm{Fe^{2+}}$, not $\mathrm{Fe^{3+}}$: $\mathrm{H^+}$ is below $0.77$
- $\mathrm{Fe^{3+}}$ dissolves copper: used for circuit boards
- $\mathrm{FeI_3}$ does not exist in water

> [!TIP]
> Down and to the right: this diagonal always runs.

</details>

---

<a id="9-redox-in-space"></a>
## 9. Redox in space

![9. Redox in space](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Why Mars is red.** Its dust is full of iron(III) oxide. In 2008 the probe Phoenix also found perchlorate, $\mathrm{ClO_4^-}$, in the soil: Cl in its highest oxidation number.

**How the Earth got its oxygen.** The first oceans held much dissolved $\mathrm{Fe^{2+}}$. When bacteria began to make $\mathrm{O_2}$, the iron was oxidised and sank. These red bands are mined today as iron ore. Only later did $\mathrm{O_2}$ stay in the air.

**A sign of life?** $\mathrm{O_2}$ and $\mathrm{CH_4}$ react with each other. If both are seen in the air of a far planet, something must make them all the time.

**Rocket fuel.** Oxidising agent and reducing agent fly together, because there is no air: $\mathrm{2H_2+O_2\to2H_2O}$.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] The oxidising agent is **reduced**.
- [ ] O is $-1$ in peroxides, $+2$ in $\mathrm{OF_2}$.
- [ ] H is $-1$ in metal hydrides.
- [ ] Oxalate has **two** C.
- [ ] $\mathrm{FeC_2O_4}$: three electrons.
- [ ] Base: no $\mathrm{H^+}$ in the answer.
- [ ] $\mathrm{KMnO_4}$: ask for the medium before you take $5$.
- [ ] Thiosulphate with $\mathrm{I_2}$: n-factor $1$.
- [ ] $E^\circ$ is never multiplied.
- [ ] Chromate to dichromate is no redox reaction.

</details>

---

