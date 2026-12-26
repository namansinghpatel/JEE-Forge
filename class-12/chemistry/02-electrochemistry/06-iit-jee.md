# Electrochemistry — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Voltages do not add · [JM2](#jm2) Silver with a coat of salt · [JM3](#jm3) What makes the voltage larger? · [JM4](#jm4) First used up, then connected · [JM5](#jm5) Hydrogen in pure water · [JM6](#jm6) How far does it go? · [JM7](#jm7) Oxygen here, silver there · [JM8](#jm8) The salt water becomes a base · [JM9](#jm9) From resistivity to molar · [JM10](#jm10) How much ammonia is broken?

**🟥 JEE Advanced** — [JA1](#ja1) pH and conductance together · [JA2](#ja2) How strong is the magnesium? · [JA3](#ja3) A fuel cell heats a gas · [JA4](#ja4) Which rod dissolves? · [JA5](#ja5) Three salts, three numbers · [JA6](#ja6) A line from two unknowns · [JA7](#ja7) Swap the ions, watch the needle · [JA8](#ja8) Hydrazine as fuel · [JA9](#ja9) A cell that burns butane · [JA10](#ja10) Silver chloride in tiny amounts

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

## 🔎 Main or Advanced?

![How the two exams ask](./assets/iit-jee/jguide.webp)

![Read the words, write the equations](./assets/iit-jee/jwalls.webp)

<details><summary>📝 Text version (copy / search)</summary>

| | JEE Main | JEE Advanced |
|---|---|---|
| Ideas in one question | one, at most two | two to four, one after the other |
| Typical start | "The ratio is ...", "The value is ..." | a situation: read it like a short story |
| Answer | one of four, or a number | one **or more** correct, a number, a paragraph, matching lists |
| Wrong options | made from one typical slip | every statement is a small question of its own |
| What decides | speed and formulas by heart | reading: what is constant, what is conserved, what is equal to what |
| Your time | 1 to 2 minutes | 3 to 6 minutes |

| The question says | You write |
|---|---|
| left side of the cell | anode: oxidation |
| voltage of a new pair | add $nE$, not $E$ |
| not $1$ M | Nernst, $\frac{0.059}n$ per power of ten |
| equilibrium, empty battery | $E=0$, $\log K=\frac{nE^\circ}{0.059}$ |
| ampere and minutes | $\frac{It}{96500}$ mol electrons |
| very thin solution | sum of the ions |
| weak electrolyte | $\alpha=\frac{\Lambda}{\Lambda^\circ}$ |
| resistance, distance, area | first $\kappa=G\frac lA$ |

First write **both half reactions**. They tell you the direction, the number of electrons and what stands in $Q$.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Voltages do not add

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★★☆

![JM1 Voltages do not add](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

At $298$ K $E^\circ(\mathrm{Fe^{2+}/Fe})=X$ and $E^\circ(\mathrm{Fe^{3+}/Fe})=Y$ volt. $E^\circ(\mathrm{Fe^{3+}/Fe^{2+}})$ is

- **(A)** $2X-3Y$
- **(B)** $3Y-2X$
- **(C)** $3Y+2X$
- **(D)** $Y+X$

**What it tests:** Two steps on one ladder.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** From $\mathrm{Fe^{3+}}$ we can go down to iron directly, or with a stop at $\mathrm{Fe^{2+}}$. Both ways end at the same place, so the **energy** is the same.

**2. What do the words tell me?**

- $\mathrm{Fe^{3+}\to Fe}$ → $3$ electrons, energy $3Y$
- $\mathrm{Fe^{2+}\to Fe}$ → $2$ electrons, energy $2X$
- $\mathrm{Fe^{3+}\to Fe^{2+}}$ → $1$ electron, energy $1\cdot E$

**3. What do I want, and what is equal to what?**

- I want: $E$ of the first step.
- **My strategy:** **Add $nE$, not $E$.**

**4. Which concept, and why?**

- $\Delta G^\circ=-nFE^\circ$: Energies may be added, voltages may not.

📖 **Not clear yet? Read:** [Lesson 13: Adding potentials, and heat](./00-learn.md#13-adding-potentials-and-heat) · [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#4-voltage-energy-equilibrium)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Add $nE$, not $E$.**

**Step 1.** Same way down:

$$\underbrace{1\cdot E}_{\text{3+ to 2+}}+\underbrace{2X}_{\text{2+ to metal}}=\underbrace{3Y}_{\text{directly}}\quad\Rightarrow\quad E=3Y-2X$$

**✅ Answer.** (B) $3Y-2X$

**🔍 Does it make sense?** Real values: $3(-0.04)-2(-0.44)=+0.76$ V ✓.

**🩺 Postmortem**

- **Where students slip:** $Y-X$: forgets the number of electrons.
- **Remember:** Multiply every voltage with its electrons.

</details>

---

<a id="jm2"></a>
### JM2 · Silver with a coat of salt

`JEE Main 2026 · 21 January, Shift 2` · numerical value · ★★☆

![JM2 Silver with a coat of salt](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

MX is a salt with $K_{sp}=10^{-10}$. $E^\circ(\mathrm{M^+/M})=0.79$ V. What is $E^\circ(\mathrm{X^-/MX/M})$ in mV? ($\frac{2.303RT}F=0.059$ V)

**What it tests:** Nernst with a solubility product.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** A metal with a coat of its salt. The metal still sees only $\mathrm{M^+}$ ions, but there are very few, because MX hardly dissolves.

**2. What do the words tell me?**

- $E^\circ$ of the salt electrode → $[\mathrm X^-]=1$ M
- $K_{sp}=[\mathrm M^+][\mathrm X^-]$ → then $[\mathrm M^+]=10^{-10}$

**3. What do I want, and what is equal to what?**

- I want: Potential with this tiny $[\mathrm M^+]$.
- **My strategy:** **It is the normal metal electrode with $[\mathrm M^+]=K_{sp}$.**

**4. Which concept, and why?**

- $E=E^\circ+\dfrac{0.059}{1}\log[\mathrm M^+]$: Nernst for $\mathrm{M^++e^-\to M}$.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#3-nernst-concentrations-count) · [Lesson 12: The same metal twice: concentration cells](./00-learn.md#12-the-same-metal-twice-concentration-cells) · [Class 11 Ionic Equilibrium, Lesson 5: The mirror: weak bases, and partners](../../../class-11/chemistry/06b-ionic-equilibrium/00-learn.md#5-the-mirror-weak-bases-and-partners)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **It is the normal metal electrode with $[\mathrm M^+]=K_{sp}$.**

**Step 1.** Put in:

$$E=\underbrace{0.79}_{\text{normal}}+\underbrace{0.059\cdot(-10)}_{\text{ten powers less}}=0.79-0.59=0.20\ \mathrm V$$

**✅ Answer.** $200$ mV

**🔍 Does it make sense?** Silver chloride: $0.80$ V falls to $0.22$ V in the same way ✓.

**🩺 Postmortem**

- **Where students slip:** Adding $0.59$ V: few ions make the metal **less** noble.
- **Remember:** Salt electrode = metal electrode with very few ions.

</details>

---

<a id="jm3"></a>
### JM3 · What makes the voltage larger?

`JEE Main 2026 · 23 January, Shift 1` · single correct · ★★☆

![JM3 What makes the voltage larger?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

Cell: $\mathrm{Ag\thinspace /\thinspace AgCl\thinspace /\thinspace FeCl_2,\ FeCl_3\thinspace /\thinspace Pt}$ at $298$ K. When does the voltage rise? A: more $\mathrm{Fe^{2+}}$. B: less $\mathrm{Fe^{3+}}$. C: less $\mathrm{Fe^{2+}}$. D: more $\mathrm{Fe^{3+}}$. E: more $\mathrm{Cl^-}$.

- **(A)** C, D and E only
- **(B)** A and B only
- **(C)** B only
- **(D)** A and E only

**What it tests:** Write the reaction, then push.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Silver gives electrons, iron(III) takes them. What stands on the starting side pushes. What stands on the product side brakes.

**2. What do the words tell me?**

- Ag, AgCl on the left → anode: $\mathrm{Ag+Cl^-\to AgCl+e^-}$
- Pt on the right → cathode: $\mathrm{Fe^{3+}+e^-\to Fe^{2+}}$

**3. What do I want, and what is equal to what?**

- I want: The right changes.
- **My strategy:** **Write $Q$. Everything that makes $Q$ smaller makes $E$ larger.**

**4. Which concept, and why?**

- $E=E^\circ-\dfrac{0.059}{n}\log Q$: Nernst: $Q$ is products over starting ions. Solids are left out.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#3-nernst-concentrations-count) · [Lesson 1: A reaction with a wire](./00-learn.md#1-a-reaction-with-a-wire)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Write $Q$. Everything that makes $Q$ smaller makes $E$ larger.**

**Step 1.** Quotient:

$$Q=\dfrac{\underbrace{[\mathrm{Fe^{2+}}]}_{\text{product}}}{\underbrace{[\mathrm{Fe^{3+}}][\mathrm{Cl^-}]}_{\text{start}}}$$

**Step 2.** $Q$ becomes smaller with less $\mathrm{Fe^{2+}}$ (C), more $\mathrm{Fe^{3+}}$ (D), more $\mathrm{Cl^-}$ (E).

**✅ Answer.** (A) C, D and E only

**🔍 Does it make sense?** Like Le Chatelier: more start, more push ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting chloride: silver needs it to become $\mathrm{AgCl}$.
- **Remember:** Start side pushes, product side brakes.

</details>

---

<a id="jm4"></a>
### JM4 · First used up, then connected

`JEE Main 2025 · 7 April, Shift 1` · numerical value · ★★★

![JM4 First used up, then connected](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$1$ F is passed through $1$ L of $1.5$ M $\mathrm{Cu^{2+}}$ (Cu electrode), and $0.1$ F through $1$ L of $0.2$ M $\mathrm{Ag^+}$ (Ag electrode); metal is deposited in both. Then both are joined to one cell. Voltage in mV? ($E^\circ$: Cu $0.34$ V, Ag $0.80$ V, $\frac{2.303RT}F=0.06$ V)

**What it tests:** Faraday, then Nernst.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Two chapters in a row. First the current takes metal ions out of the water. With what is left the cell starts.

**2. What do the words tell me?**

- $1$ F, $\mathrm{Cu^{2+}}$ → two electrons per ion: $0.5$ mol gone
- $0.1$ F, $\mathrm{Ag^+}$ → one electron per ion: $0.1$ mol gone
- joined → $\mathrm{Cu+2\thinspace Ag^+\to Cu^{2+}+2\thinspace Ag}$

**3. What do I want, and what is equal to what?**

- I want: $E$.
- **My strategy:** **New concentrations first, then Nernst.**

**4. Which concept, and why?**

- $n(e^-)=\dfrac{I\thinspace t}{F}$: Charge by $96500$ C gives mol of electrons.
- $E=E^\circ-\dfrac{0.059}{n}\log Q$: Nernst: $Q$ is products over starting ions. Solids are left out.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#8-counting-electrons-faraday) · [Lesson 3: Nernst: concentrations count](./00-learn.md#3-nernst-concentrations-count)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **New concentrations first, then Nernst.**

**Step 1.** Left: $[\mathrm{Cu^{2+}}]=1.5-0.5=1.0$ M, $[\mathrm{Ag^+}]=0.2-0.1=0.1$ M.

**Step 2.** Nernst:

$$E=\underbrace{0.80-0.34}_{\text{normal}}-\underbrace{\dfrac{0.06}{2}\log\dfrac{1.0}{(0.1)^2}}_{\text{little silver}}=0.46-0.06=0.40\ \mathrm V$$

**✅ Answer.** $400$ mV

**🔍 Does it make sense?** Silver is thin, so less than $0.46$ V ✓.

**🩺 Postmortem**

- **Where students slip:** Taking away $1$ mol copper, or $[\mathrm{Ag^+}]$ without the square.
- **Remember:** Electrons per ion: once for Faraday, once for Nernst.

</details>

---

<a id="jm5"></a>
### JM5 · Hydrogen in pure water

`JEE Main 2024 · 4 April, Shift 1` · single correct · ★★☆

![JM5 Hydrogen in pure water](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

Which pressure of $\mathrm{H_2}$ (in bar) makes the potential of a hydrogen electrode in pure water at $25\thinspace ^\circ\mathrm C$ zero?

- **(A)** $0.5$
- **(B)** $10^{-14}$
- **(C)** $1$
- **(D)** $10^{-7}$

**What it tests:** Nernst for hydrogen.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The hydrogen electrode is zero with $1$ M acid and $1$ bar. In pure water there are few $\mathrm{H^+}$. To reach zero again there must also be little gas.

**2. What do the words tell me?**

- pure water → $[\mathrm{H^+}]=10^{-7}$
- zero → $Q=1$

**3. What do I want, and what is equal to what?**

- I want: $p(\mathrm{H_2})$.
- **My strategy:** **Zero volt means $Q=1$.**

**4. Which concept, and why?**

- $Q=\dfrac{p(\mathrm{H_2})}{[\mathrm{H^+}]^2}$: For $\mathrm{2\thinspace H^++2\thinspace e^-\to H_2}$.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#3-nernst-concentrations-count)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Zero volt means $Q=1$.**

**Step 1.** Set equal:

$$\dfrac{\underbrace{p(\mathrm{H_2})}_{\text{gas}}}{\underbrace{(10^{-7})^2}_{\text{ions, squared}}}=1\quad\Rightarrow\quad p=10^{-14}$$

**✅ Answer.** (B) $10^{-14}$

**🔍 Does it make sense?** With $1$ bar it would be $-0.41$ V, so we need much less gas ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the square: $10^{-7}$, option (D).
- **Remember:** Two $\mathrm{H^+}$ for one $\mathrm{H_2}$: square.

</details>

---

<a id="jm6"></a>
### JM6 · How far does it go?

`JEE Main 2024 · 1 February, Shift 2` · numerical value · ★★☆

![JM6 How far does it go?](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

Permanganate oxidises oxalic acid in acid. $E^\circ(\mathrm{MnO_4^-/Mn^{2+}})=+1.51$ V, $E^\circ(\mathrm{CO_2/H_2C_2O_4})=-0.49$ V. $K=10^x$. Find $x$ (nearest whole number).

**What it tests:** Voltage → K.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** In equilibrium the battery is empty: $E=0$. From this follows how large $K$ is.

**2. What do the words tell me?**

- manganese → $7\to2$: five electrons
- oxalic acid → gives two electrons
- balanced → ten electrons: $n=10$

**3. What do I want, and what is equal to what?**

- I want: $\log K$.
- **My strategy:** **Voltage, number of electrons, then $\log K$.**

**4. Which concept, and why?**

- $E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$: Both as reduction potentials from the table. The larger one takes electrons.
- $\log K=\dfrac{nE^\circ}{0.059}$: Nernst with $E=0$ and $Q=K$.

📖 **Not clear yet? Read:** [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#4-voltage-energy-equilibrium)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Voltage, number of electrons, then $\log K$.**

**Step 1.** Put in:

$$\log K=\dfrac{\underbrace{10}_{\text{electrons}}\cdot\underbrace{(1.51+0.49)}_{\text{volt}}}{0.0591}=338.4$$

**✅ Answer.** $338$

**🔍 Does it make sense?** Titration works because the reaction runs to the very end ✓.

**🩺 Postmortem**

- **Where students slip:** Using $n=5$ or $n=2$ of only one half.
- **Remember:** $n$ is the number after balancing.

</details>

---

<a id="jm7"></a>
### JM7 · Oxygen here, silver there

`JEE Main 2024 · 27 January, Shift 1` · numerical value · ★☆☆

![JM7 Oxygen here, silver there](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A charge that sets free $5600$ mL $\mathrm{O_2}$ (STP) deposits how many grams of silver? ($M=108$)

**What it tests:** Same electrons, two products.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The same charge goes through both. So count electrons at the oxygen and use them for the silver.

**2. What do the words tell me?**

- $5600$ mL at STP → $\frac{5.6}{22.4}=0.25$ mol
- $\mathrm{O_2}$ from water → four electrons for each
- silver → one electron for each

**3. What do I want, and what is equal to what?**

- I want: $m(\mathrm{Ag})$.
- **My strategy:** **Gas → electrons → metal.**

**4. Which concept, and why?**

- $n(e^-)$ equal: The same current through both cells.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#8-counting-electrons-faraday)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Gas → electrons → metal.**

**Step 1.** Electrons:

$$\underbrace{0.25}_{\text{mol oxygen}}\cdot\underbrace{4}_{\text{electrons each}}=1\ \mathrm{mol}\quad\Rightarrow\quad1\ \mathrm{mol\ Ag}=108\ \mathrm g$$

**✅ Answer.** $108$

**🔍 Does it make sense?** One faraday gives one mole of silver ✓.

**🩺 Postmortem**

- **Where students slip:** Taking two electrons for $\mathrm{O_2}$: $54$ g.
- **Remember:** $\mathrm{O_2}$: four electrons.

</details>

---

<a id="jm8"></a>
### JM8 · The salt water becomes a base

`JEE Main 2025 · 28 January, Shift 2` · numerical value · ★★☆

![JM8 The salt water becomes a base](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$600$ mL NaCl solution is electrolysed for $5$ min. The pH rises to $12$. What was the current in ampere (nearest whole number)?

**What it tests:** pH as a counter of electrons.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** At the cathode water becomes hydrogen and $\mathrm{OH^-}$. One electron makes one $\mathrm{OH^-}$. So the pH shows how many electrons came.

**2. What do the words tell me?**

- pH $12$ → $[\mathrm{OH^-}]=10^{-2}$ M
- $600$ mL → $0.006$ mol
- $5$ min → $300$ s

**3. What do I want, and what is equal to what?**

- I want: $I$.
- **My strategy:** **pH → mol $\mathrm{OH^-}$ → charge → current.**

**4. Which concept, and why?**

- $\mathrm{2\thinspace H_2O+2\thinspace e^-\to H_2+2\thinspace OH^-}$: One $\mathrm{OH^-}$ for each electron.
- $n(e^-)=\dfrac{I\thinspace t}{F}$: Charge by $96500$ C gives mol of electrons.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#8-counting-electrons-faraday) · [Lesson 9: Who comes first at the electrode?](./00-learn.md#9-who-comes-first-at-the-electrode)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **pH → mol $\mathrm{OH^-}$ → charge → current.**

**Step 1.** Current:

$$I=\dfrac{\underbrace{0.006}_{\text{mol electrons}}\cdot\underbrace{96500}_{\text{F}}}{\underbrace{300}_{\text{seconds}}}=1.93\ \mathrm A$$

**✅ Answer.** $2$

**🔍 Does it make sense?** $1.93$ is close to $2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Leaving minutes, or using pH $12$ as $[\mathrm{H^+}]$.
- **Remember:** pH counts electrons.

</details>

---

<a id="jm9"></a>
### JM9 · From resistivity to molar

`JEE Main 2025 · 2 April, Shift 2` · numerical value · ★★☆

![JM9 From resistivity to molar](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A $0.2\thinspace \%$ (w/v) NaOH solution has the resistivity $870.0\ \mathrm{m\Omega\thinspace m}$. The molar conductivity is $x\times10^2\ \mathrm{mS\thinspace dm^2\thinspace mol^{-1}}$. Find $x$ (nearest whole number).

**What it tests:** Only units.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The physics is short: one over resistivity, divided by the concentration. The whole question is about units.

**2. What do the words tell me?**

- $870\ \mathrm{m\Omega\thinspace m}$ → $0.870\ \mathrm{\Omega\thinspace m}$
- $0.2\thinspace \%$ w/v → $2$ g per litre $=0.05$ M $=50\ \mathrm{mol/m^3}$
- $\mathrm{dm^2}$ → $1\ \mathrm{m^2}=100\ \mathrm{dm^2}$

**3. What do I want, and what is equal to what?**

- I want: $\Lambda$.
- **My strategy:** **First everything in metres, then change the unit once.**

**4. Which concept, and why?**

- $\Lambda=\dfrac{\kappa}{c}$: Conductivity per mol. Watch the units of $c$.

📖 **Not clear yet? Read:** [Lesson 5: How well does water conduct?](./00-learn.md#5-how-well-does-water-conduct)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **First everything in metres, then change the unit once.**

**Step 1.** In SI:

$$\Lambda=\dfrac{\underbrace{1/0.870}_{\text{conductivity}}}{\underbrace{50}_{\text{mol per cubic metre}}}=0.0230\ \mathrm{S\thinspace m^2/mol}$$

**Step 2.** $0.0230\cdot1000\cdot100=2300=23\times10^2\ \mathrm{mS\thinspace dm^2/mol}$.

**✅ Answer.** $23$

**🔍 Does it make sense?** In usual units $230\ \mathrm{S\thinspace cm^2/mol}$, normal for a base ✓.

**🩺 Postmortem**

- **Where students slip:** Reading $\mathrm{m\Omega\thinspace m}$ as ohm metre.
- **Remember:** SI first, wishes for the unit last.

</details>

---

<a id="jm10"></a>
### JM10 · How much ammonia is broken?

`JEE Main 2025 · 4 April, Shift 2` · numerical value · ★★☆

![JM10 How much ammonia is broken?](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

In very thin solution: $\Lambda^\circ(\mathrm{NH_4Cl})=185$, $\lambda^\circ(\mathrm{OH^-})=170$, $\lambda^\circ(\mathrm{Cl^-})=70\ \mathrm{S\thinspace cm^2/mol}$. A $0.02$ M solution of ammonium hydroxide has $85.5$. The degree of dissociation is $x\times10^{-1}$. Find $x$.

**What it tests:** Kohlrausch, then a ratio.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** We need the conductivity if all were broken. It cannot be measured, but it can be built from the ions.

**2. What do the words tell me?**

- $185$ and $70$ → $\lambda^\circ(\mathrm{NH_4^+})=115$
- $85.5$ → what really conducts

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **Build $\Lambda^\circ$ from ions, then divide.**

**4. Which concept, and why?**

- $\Lambda^\circ=\sum\lambda^\circ(\text{ions})$: Kohlrausch: in very thin solution each ion carries its own part.
- $\alpha=\dfrac{\Lambda}{\Lambda^\circ}$: A weak electrolyte conducts only with its broken part.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#6-adding-ions-kohlrausch) · [Lesson 7: A conductivity meter as a detective](./00-learn.md#7-a-conductivity-meter-as-a-detective)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Build $\Lambda^\circ$ from ions, then divide.**

**Step 1.** All broken:

$$\Lambda^\circ=\underbrace{185-70}_{\text{ammonium}}+\underbrace{170}_{\text{hydroxide}}=285$$

**Step 2.** $\alpha=\dfrac{85.5}{285}=0.30$.

**✅ Answer.** $3$

**🔍 Does it make sense?** Between $0$ and $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to take chloride away: $\frac{85.5}{355}$.
- **Remember:** Swap one ion for the other.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · pH and conductance together

`JEE Advanced 2017 · Paper 1` · numerical value · ★★★

![JA1 pH and conductance together](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A $0.0015$ M solution of a weak acid HA has pH $4$. Between electrodes of $1\ \mathrm{cm^2}$ at a distance of $120$ cm the conductance is $5\times10^{-7}$ S. $\Lambda^\circ=Z\times10^2\ \mathrm{S\thinspace cm^2/mol}$. Find $Z$.

**What it tests:** Only the broken part conducts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The pH says how much acid is broken. Only this part carries current. So compare the current with the **ions**, not with all the acid.

**2. What do the words tell me?**

- pH $4$ → ions: $10^{-4}$ mol/L
- $120$ cm, $1\ \mathrm{cm^2}$ → long and thin: $\kappa=G\cdot120$
- $0.0015$ M → not needed at the end!

**3. What do I want, and what is equal to what?**

- I want: $\Lambda^\circ$.
- **My strategy:** **$\kappa$ divided by the concentration of the ions.**

**4. Which concept, and why?**

- $\kappa=G\cdot\dfrac{l}{A}$: Takes the form of the cell away.
- $\Lambda^\circ=\dfrac{\kappa}{c\alpha}$: From $\Lambda=\frac\kappa c$ and $\Lambda=\alpha\Lambda^\circ$. And $c\alpha=[\mathrm{H^+}]$.

📖 **Not clear yet? Read:** [Lesson 7: A conductivity meter as a detective](./00-learn.md#7-a-conductivity-meter-as-a-detective) · [Lesson 5: How well does water conduct?](./00-learn.md#5-how-well-does-water-conduct)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **$\kappa$ divided by the concentration of the ions.**

**Step 1.** $\kappa=5\times10^{-7}\cdot120=6\times10^{-5}\ \mathrm{S/cm}$.

**Step 2.** Divide:

$$\Lambda^\circ=\dfrac{\underbrace{6\times10^{-5}\cdot1000}_{\text{with cubic cm per litre}}}{\underbrace{10^{-4}}_{\text{ions}}}=600$$

**✅ Answer.** $Z=6$

**🔍 Does it make sense?** With all acid: $\Lambda=40$, $\alpha=\frac1{15}$, $40\cdot15=600$ ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at $\Lambda=40$.
- **Remember:** $c\alpha$ is just $[\mathrm{H^+}]$.

</details>

---

<a id="ja2"></a>
### JA2 · How strong is the magnesium?

`JEE Advanced 2018 · Paper 1` · numerical value · ★★☆

![JA2 How strong is the magnesium?](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Cell with $\mathrm{Mg/Mg^{2+}}$ and $\mathrm{Cu^{2+}/Cu}$, both $1$ M: $E^\circ=2.70$ V at $300$ K. If $[\mathrm{Mg^{2+}}]$ is changed to $x$ M, the voltage is $2.67$ V. Find $x$. ($\frac FR=11500$ K/V, $\ln10=2.30$)

**What it tests:** Nernst with other constants.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The voltage fell a little. So the product side ($\mathrm{Mg^{2+}}$) became stronger.

**2. What do the words tell me?**

- $\frac FR$ given → use $\ln$, not $0.059$
- $2.70\to2.67$ → fall of $0.03$ V
- Mg, Cu → $n=2$

**3. What do I want, and what is equal to what?**

- I want: $x$.
- **My strategy:** **Loss of voltage = $\frac{RT}{2F}\ln x$.**

**4. Which concept, and why?**

- $E=E^\circ-\dfrac{RT}{nF}\ln Q$: The original form of Nernst.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#3-nernst-concentrations-count)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Loss of voltage = $\frac{RT}{2F}\ln x$.**

**Step 1.** Solve for the logarithm:

$$\ln x=\underbrace{0.03}_{\text{loss}}\cdot\underbrace{2}_{\text{electrons}}\cdot\underbrace{\dfrac{11500}{300}}_{\text{F over RT}}=2.30\quad\Rightarrow\quad x=10$$

**✅ Answer.** $10$

**🔍 Does it make sense?** Ten times stronger, $n=2$: about $0.03$ V. A number to remember ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $2$ instead of multiplying.
- **Remember:** Factor ten: $\frac{0.06}n$ volt.

</details>

---

<a id="ja3"></a>
### JA3 · A fuel cell heats a gas

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA3 A fuel cell heats a gas](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A hydrogen-oxygen fuel cell ($E^\circ=1.23$ V) works with $70\thinspace \%$ efficiency. The work from $1.0\times10^{-3}$ mol $\mathrm{H_2}$ compresses $1.00$ mol of a monatomic ideal gas in an insulated vessel. By how many kelvin does the gas get warmer? ($F=96500$, $R=8.314$)

**What it tests:** Two chapters, one energy.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Hydrogen gives electrical work. This work pushes the gas together. No heat can escape, so all of it stays in the gas.

**2. What do the words tell me?**

- $\mathrm{H_2}$ → two electrons each
- $70\thinspace \%$ → factor $0.7$
- insulated → $q=0$, so $\Delta U=w$
- monatomic → $C_V=\frac32R$

**3. What do I want, and what is equal to what?**

- I want: $\Delta T$.
- **My strategy:** **Electrical work = gain of internal energy.**

**4. Which concept, and why?**

- $w=nFE$: Work of a cell.
- $\Delta U=nC_V\Delta T$: Only the temperature counts for an ideal gas.

📖 **Not clear yet? Read:** [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#4-voltage-energy-equilibrium) · [Lesson 10: Batteries: reactions in a box](./00-learn.md#10-batteries-reactions-in-a-box) · [Class 11 Thermodynamics, Lesson 7: Bonds: breaking costs, forming pays](../../../class-11/chemistry/05-thermodynamics/00-learn.md#7-bonds-breaking-costs-forming-pays)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Electrical work = gain of internal energy.**

**Step 1.** Work:

$$w=\underbrace{0.7}_{\text{efficiency}}\cdot\underbrace{2\cdot10^{-3}}_{\text{mol electrons}}\cdot96500\cdot1.23=166\ \mathrm J$$

**Step 2.** Gas:

$$\underbrace{166.2}_{\text{work in}}=\underbrace{1\cdot\frac32\cdot8.314}_{\text{heat capacity}}\cdot\Delta T\quad\Rightarrow\quad\Delta T=13.3\ \mathrm K$$

**✅ Answer.** $13.3$

**🔍 Does it make sense?** A tiny amount of hydrogen, but $13$ degrees: fuel cells are strong ✓.

**🩺 Postmortem**

- **Where students slip:** Four electrons for one $\mathrm{H_2}$, or $C_P$ instead of $C_V$.
- **Remember:** Insulated: all work becomes temperature.

</details>

---

<a id="ja4"></a>
### JA4 · Which rod dissolves?

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★★

![JA4 Which rod dissolves?](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A solution holds $0.001$ M $\mathrm{X^{2+}}$ and $0.1$ M $\mathrm{Y^{2+}}$. Rods of X and Y are put in and joined by a wire. X dissolves. Which pairs (X, Y) are possible? $E^\circ$ in V: Pb $-0.13$, Ni $-0.24$, Cd $-0.40$, Fe $-0.44$.

- **(A)** Cd and Ni
- **(B)** Cd and Fe
- **(C)** Ni and Pb
- **(D)** Ni and Fe

**What it tests:** Concentration can turn the winner.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** X dissolves: it is the anode. The concentrations help it: few $\mathrm{X^{2+}}$ and many $\mathrm{Y^{2+}}$. The help is worth a small voltage. It can turn a close race.

**2. What do the words tell me?**

- X dissolves → $E\gt0$ with X as anode
- $0.1:0.001$ → factor $100$ helps X

**3. What do I want, and what is equal to what?**

- I want: All pairs with $E\gt0$.
- **My strategy:** **First the help in volts, then test each pair.**

**4. Which concept, and why?**

- $E=E^\circ-\dfrac{0.059}{n}\log Q$: Nernst: $Q$ is products over starting ions. Solids are left out.
- $E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$: Both as reduction potentials from the table. The larger one takes electrons.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#3-nernst-concentrations-count) · [Lesson 2: The ladder of potentials](./00-learn.md#2-the-ladder-of-potentials)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **First the help in volts, then test each pair.**

**Step 1.** Help:

$$\dfrac{0.059}{\underbrace{2}_{\text{electrons}}}\cdot\log\underbrace{\dfrac{0.1}{0.001}}_{\text{factor 100}}=+0.059\ \mathrm V$$

**Step 2.** (A) Cd, Ni: $-0.24+0.40+0.059=+0.22$ **yes**. (B) Cd, Fe: $-0.44+0.40+0.059=+0.02$ **yes**.

**Step 3.** (C) Ni, Pb: $-0.13+0.24+0.059=+0.17$ **yes**. (D) Ni, Fe: $-0.44+0.24+0.059=-0.14$ **no**.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** (B) works only through the concentrations: normal potentials say no ✓.

**🩺 Postmortem**

- **Where students slip:** Looking only at the table of $E^\circ$: then (B) is missing.
- **Remember:** Close race: the concentration decides.

</details>

---

<a id="ja5"></a>
### JA5 · Three salts, three numbers

`JEE Advanced 2022 · Paper 2` · numerical value · ★★★

![JA5 Three salts, three numbers](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

Strong electrolytes $\mathrm{Z_mX_n}$, $\mathrm{U_mY_p}$, $\mathrm{V_mX_n}$. $\Lambda^\circ$ of the last two: $250$ and $440$. Ions: $\lambda^\circ$ of $\mathrm{Z^{n+}}$ $50$, $\mathrm{U^{p+}}$ $25$, $\mathrm{V^{n+}}$ $100$, $\mathrm{X^{m-}}$ $80$, $\mathrm{Y^{m-}}$ $100$ (all in $\mathrm{S\thinspace cm^2/mol}$). The graph shows $\Lambda$ of $\mathrm{Z_mX_n}$. Find $m+n+p$.

**What it tests:** Read a graph to its end.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** Each salt is a sum of its ions. The graph gives the third sum: we follow the line back to concentration zero.

**2. What do the words tell me?**

- line → strong electrolyte: $\Lambda=\Lambda^\circ-A\sqrt c$
- from $0.01$ to $0.04$ → falls by $3$: $1$ for each $0.01$
- three unknowns → three sums

**3. What do I want, and what is equal to what?**

- I want: $m+n+p$.
- **My strategy:** **Extend the line to zero, then write a sum for each salt.**

**4. Which concept, and why?**

- $\Lambda^\circ=\sum\lambda^\circ(\text{ions})$: Kohlrausch: in very thin solution each ion carries its own part.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#6-adding-ions-kohlrausch)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Extend the line to zero, then write a sum for each salt.**

**Step 1.** At $\sqrt c=0$: $\Lambda^\circ=339+1=340$.

**Step 2.** Two sums:

$$\underbrace{50m+80n=340}_{\text{Z salt}}\qquad\underbrace{100m+80n=440}_{\text{V salt}}\quad\Rightarrow\quad m=2,\ n=3$$

**Step 3.** U salt: $25\cdot2+100p=250$, so $p=2$.

**✅ Answer.** $7$

**🔍 Does it make sense?** Whole numbers come out: a good sign ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $339$ as the limit.
- **Remember:** $\Lambda^\circ$ lies where $\sqrt c=0$.

</details>

---

<a id="ja6"></a>
### JA6 · A line from two unknowns

`JEE Advanced 2023 · Paper 1` · single correct · ★★★

![JA6 A line from two unknowns](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

For a weak acid HX one plots $\frac1\Lambda$ against $c\Lambda$. The line has the intercept $P$ and the slope $S$. The ratio $\frac PS$ is

- **(A)** $K_a\Lambda^\circ$
- **(B)** $\frac{K_a\Lambda^\circ}2$
- **(C)** $2K_a\Lambda^\circ$
- **(D)** $\frac1{K_a\Lambda^\circ}$

**What it tests:** Make a line from Ostwald’s law.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Ostwald’s law is not a line. But we may turn it until it looks like $y=a+bx$. The plot tells us what $y$ and $x$ must be.

**2. What do the words tell me?**

- $y=\frac1\Lambda$, $x=c\Lambda$ → goal of the turning
- weak acid → $K_a=\frac{c\alpha^2}{1-\alpha}$

**3. What do I want, and what is equal to what?**

- I want: $P$ divided by $S$.
- **My strategy:** **Put $\alpha=\frac{\Lambda}{\Lambda^\circ}$ into Ostwald and sort.**

**4. Which concept, and why?**

- $\alpha=\dfrac{\Lambda}{\Lambda^\circ}$: A weak electrolyte conducts only with its broken part.
- $K_a=\dfrac{c\alpha^2}{1-\alpha}$: Ostwald.

📖 **Not clear yet? Read:** [Lesson 7: A conductivity meter as a detective](./00-learn.md#7-a-conductivity-meter-as-a-detective)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Put $\alpha=\frac{\Lambda}{\Lambda^\circ}$ into Ostwald and sort.**

**Step 1.** Put in: $K_a(\Lambda^\circ-\Lambda)\Lambda^\circ=c\Lambda^2$. Divide by $K_a\Lambda^{\circ2}\Lambda$.

**Step 2.** Line:

$$\dfrac1\Lambda=\underbrace{\dfrac1{\Lambda^\circ}}_{\text{P}}+\underbrace{\dfrac1{K_a\Lambda^{\circ2}}}_{\text{S}}\cdot c\Lambda$$

**Step 3.** $\dfrac PS=\dfrac{K_a\Lambda^{\circ2}}{\Lambda^\circ}=K_a\Lambda^\circ$.

**✅ Answer.** (A) $K_a\Lambda^\circ$

**🔍 Does it make sense?** This is how $\Lambda^\circ$ of a weak acid can be measured ✓.

**🩺 Postmortem**

- **Where students slip:** Turning the ratio round: (D).
- **Remember:** Look at the axes first: they show the form of the equation.

</details>

---

<a id="ja7"></a>
### JA7 · Swap the ions, watch the needle

`JEE Advanced 2024 · Paper 1` · matching list · ★★★

![JA7 Swap the ions, watch the needle](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A strong titrant is dropped into a thin solution and the conductance is measured. P: $\mathrm{AgNO_3}$ into KCl. Q: KCl into $\mathrm{AgNO_3}$. R: HCl into NaOH. S: $\mathrm{CH_3COOH}$ into NaOH. Match with the drawings. ($\lambda^\circ$: $\mathrm{Ag^+}$ $6.2$, $\mathrm{K^+}$ $7.4$, $\mathrm{Na^+}$ $5.0$, $\mathrm{H^+}$ $35.0$, $\mathrm{NO_3^-}$ $7.2$, $\mathrm{Cl^-}$ $7.6$, $\mathrm{OH^-}$ $19.9$, $\mathrm{CH_3COO^-}$ $4.1$)

- **(A)** P-4, Q-3, R-2, S-5
- **(B)** P-2, Q-4, R-3, S-1
- **(C)** P-3, Q-4, R-2, S-5
- **(D)** P-4, Q-3, R-2, S-1

**What it tests:** Who leaves, who comes?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Before the end point one ion is swapped for another. If the new one is slower, the needle falls. After the end point extra ions come: the needle rises, if they are ions at all.

**2. What do the words tell me?**

- precipitate, water → these ions are gone
- a bit slower → falls gently
- much slower → falls steeply
- weak acid left over → no ions: stays flat

**3. What do I want, and what is equal to what?**

- I want: One drawing for each.
- **My strategy:** **For each: which ion goes, which comes? Then: what is added at the end?**

**4. Which concept, and why?**

- $G\propto\sum c\thinspace \lambda^\circ$: Only the ions in the water conduct.

📖 **Not clear yet? Read:** [Lesson 7: A conductivity meter as a detective](./00-learn.md#7-a-conductivity-meter-as-a-detective) · [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#6-adding-ions-kohlrausch)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **For each: which ion goes, which comes? Then: what is added at the end?**

**Step 1.** P: $\mathrm{Cl^-}$ goes ($7.6$), $\mathrm{NO_3^-}$ comes ($7.2$): falls gently, then rises. Q: $\mathrm{Ag^+}$ goes ($6.2$), $\mathrm{K^+}$ comes ($7.4$): rises gently, then steeply.

**Step 2.** R and S:

$$\underbrace{\mathrm{OH^-}\ 19.9}_{\text{goes}}\ \rightarrow\ \underbrace{\mathrm{Cl^-}\ 7.6}_{\text{R}}\ \text{or}\ \underbrace{\mathrm{CH_3COO^-}\ 4.1}_{\text{S}}$$

Both fall steeply. Then R rises ($\mathrm{H^+}$ is very fast), S stays flat (weak acid).

**✅ Answer.** (C) P-3, Q-4, R-2, S-5

**🔍 Does it make sense?** P and Q are the same reaction, but the drawings differ ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that acetic acid at the end makes the needle rise.
- **Remember:** Before the end point: compare the two swapped ions.

</details>

---

<a id="ja8"></a>
### JA8 · Hydrazine as fuel

`JEE Advanced 2024 · Paper 2` · one or more correct · ★★☆

![JA8 Hydrazine as fuel](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

In a cell hydrazine $\mathrm{N_2H_4}$ in water is oxidised by $\mathrm{O_2}$. $\mathrm{N_2}$ is one of the products. Which statements are right?

- **(A)** $\mathrm{OH^-}$ reacts with $\mathrm{N_2H_4}$ at the anode to $\mathrm{N_2}$ and water, with $4$ electrons released.
- **(B)** At the cathode $\mathrm{N_2H_4}$ breaks into $\mathrm{N_2}$ and hydrogen atoms, which react with oxygen.
- **(C)** At the cathode $\mathrm{O_2}$ becomes $\mathrm{OH^-}$.
- **(D)** Nitrogen oxides are the main by-products.

**What it tests:** Build the two halves.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** A fuel cell: at the anode the fuel gives electrons, at the cathode oxygen takes them.

**2. What do the words tell me?**

- $\mathrm{N_2H_4\to N_2}$ → nitrogen from $-2$ to $0$: $4$ electrons
- oxygen → becomes $\mathrm{OH^-}$ in basic water

**3. What do I want, and what is equal to what?**

- I want: Right or wrong, four times.
- **My strategy:** **Write both half reactions, then read the statements.**

**4. Which concept, and why?**

- anode: Oxidation, electrons go out.
- cathode: Reduction, electrons come in.

📖 **Not clear yet? Read:** [Lesson 10: Batteries: reactions in a box](./00-learn.md#10-batteries-reactions-in-a-box)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Write both half reactions, then read the statements.**

**Step 1.** Anode:

$$\underbrace{\mathrm{N_2H_4+4\thinspace OH^-}}_{\text{fuel}}\rightarrow\mathrm{N_2+4\thinspace H_2O}+\underbrace{4e^-}_{\text{to the wire}}$$

(A) **true**.

**Step 2.** Cathode:

$$\mathrm{O_2+2\thinspace H_2O}+\underbrace{4e^-}_{\text{from the wire}}\rightarrow\mathrm{4\thinspace OH^-}$$

(C) **true**.

**Step 3.** (B) Hydrazine reacts at the anode, not at the cathode: **false**. (D) The clean product is $\mathrm{N_2}$: **false**.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** Four $\mathrm{OH^-}$ used, four made: they go in a circle ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that burning nitrogen compounds always gives nitrogen oxides.
- **Remember:** Fuel at the anode, oxygen at the cathode.

</details>

---

<a id="ja9"></a>
### JA9 · A cell that burns butane

`JEE Advanced 2025 · Paper 2` · numerical value · ★★★

![JA9 A cell that burns butane](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A cell uses the combustion of butane at $1$ bar and $298$ K. Its voltage is $\frac XF\times10^3$ V ($F$: Faraday constant). Find $X$. ($\Delta_fG^\circ$ in kJ/mol: $\mathrm{CO_2}$ $-394$, water $-237$, butane $-18$)

**What it tests:** Energy per electron.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Burning sets energy free. In a cell this energy moves electrons. Voltage is energy per charge. So we need the energy and the number of electrons.

**2. What do the words tell me?**

- butane $\mathrm{C_4H_{10}}$ → $\mathrm{C_4H_{10}+\frac{13}2O_2\to4\thinspace CO_2+5\thinspace H_2O}$
- $\frac{13}2\ \mathrm{O_2}$ → four electrons each: $26$
- $10^3$ → kJ into J

**3. What do I want, and what is equal to what?**

- I want: $X=\frac{-\Delta G}{26}$ in kJ.
- **My strategy:** **$\Delta G$ of the reaction, divided by the electrons.**

**4. Which concept, and why?**

- $E=\dfrac{-\Delta G}{nF}$: Voltage is energy per charge.

📖 **Not clear yet? Read:** [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#4-voltage-energy-equilibrium) · [Lesson 10: Batteries: reactions in a box](./00-learn.md#10-batteries-reactions-in-a-box)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **$\Delta G$ of the reaction, divided by the electrons.**

**Step 1.** Energy:

$$\Delta G=\underbrace{4(-394)+5(-237)}_{\text{products}}-\underbrace{(-18)}_{\text{butane}}=-2743\ \mathrm{kJ}$$

**Step 2.** Per electron:

$$X=\dfrac{2743}{\underbrace{26}_{\text{electrons}}}=105.5$$

**✅ Answer.** $105.5$

**🔍 Does it make sense?** $\frac{105500}{96500}=1.09$ V, typical for a fuel cell ✓.

**🩺 Postmortem**

- **Where students slip:** A wrong number of electrons. Quick way: four for each $\mathrm{O_2}$.
- **Remember:** Count electrons at the oxygen.

</details>

---

<a id="ja10"></a>
### JA10 · Silver chloride in tiny amounts

`JEE Advanced 2026 · Paper 2` · single correct · ★★★

![JA10 Silver chloride in tiny amounts](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

Molar conductivities (in $\mathrm{S\thinspace cm^2/mol}$) at $0.01$ M and $0.04$ M: $\mathrm{NaNO_3}$ $111$, $101$; $\mathrm{NaCl}$ $117$, $107$; $\mathrm{AgNO_3}$ $125$, $116$. Saturated AgCl has $\kappa=1.40\times10^{-6}$ S/cm. Its solubility is $X$ mol/L. $\log\frac1X$ is

- **(A)** $3$
- **(B)** $4$
- **(C)** $5$
- **(D)** $6$

**What it tests:** Three ideas in a row.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** We want to know how much AgCl is dissolved. It conducts a little. To translate this we need $\Lambda^\circ$ of AgCl, and this comes from three other salts.

**2. What do the words tell me?**

- $0.01$ and $0.04$ M → $\sqrt c=0.1$ and $0.2$: one step more to zero
- AgCl → = $\mathrm{AgNO_3+NaCl-NaNO_3}$
- saturated → the dissolved part is $c$

**3. What do I want, and what is equal to what?**

- I want: $X$.
- **My strategy:** **Each salt to $\sqrt c=0$, then Kohlrausch, then $c=\frac\kappa{\Lambda^\circ}$.**

**4. Which concept, and why?**

- $\Lambda=\Lambda^\circ-A\sqrt c$: Straight line over $\sqrt c$.
- $\Lambda^\circ=\sum\lambda^\circ(\text{ions})$: Kohlrausch: in very thin solution each ion carries its own part.
- $\Lambda=\dfrac{\kappa}{c}$: Conductivity per mol. Watch the units of $c$.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#6-adding-ions-kohlrausch) · [Lesson 7: A conductivity meter as a detective](./00-learn.md#7-a-conductivity-meter-as-a-detective)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Each salt to $\sqrt c=0$, then Kohlrausch, then $c=\frac\kappa{\Lambda^\circ}$.**

**Step 1.** To zero: $\mathrm{NaNO_3}$ $111+10=121$, $\mathrm{NaCl}$ $117+10=127$, $\mathrm{AgNO_3}$ $125+9=134$.

**Step 2.** Silver chloride:

$$\Lambda^\circ=\underbrace{134}_{\text{silver nitrate}}+\underbrace{127}_{\text{sodium chloride}}-\underbrace{121}_{\text{sodium nitrate}}=140$$

**Step 3.** $X=\dfrac{1.40\times10^{-6}\cdot1000}{140}=10^{-5}$ mol/L.

**✅ Answer.** (C) $5$

**🔍 Does it make sense?** $K_{sp}=10^{-10}$, the known value of silver chloride ✓.

**🩺 Postmortem**

- **Where students slip:** Using $c$ instead of $\sqrt c$ for the line.
- **Remember:** Steps are equal in $\sqrt c$, not in $c$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2024 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2017 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers up to 2024 were printed without answers, so these answers are our own calculation; for 2017 and 2018 they were compared with published solutions, for 2025 and 2026 with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
