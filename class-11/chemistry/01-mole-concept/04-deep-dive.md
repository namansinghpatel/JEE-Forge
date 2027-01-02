# Mole Concept — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $N_A=6\cdot10^{23}$ and, for gases at $0$ °C and $1$ atm, $22.4$ L per mol.

> 🎮 **Play the chapter:** [The moon base kitchen](https://namansinghpatel.github.io/JEE-Forge/play/mole-concept.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Counting by weighing](#1-three-questions)
2. [What is counted?](#2-what-is-counted)
3. [From masses to a formula](#formula-from-masses)
4. [Who runs out first?](#3-reaction-table)
5. [Dirt and losses](#4-purity-yield)
6. [The balance of averages](#5-average)
7. [Particles in water](#6-solutions)
8. [Count what is handed over](#7-n-factor)
9. [From a drop to the Sun](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-three-questions"></a>
## 🤿 1. Counting by weighing

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** everything is made of atoms, and atoms of one kind weigh the same.<br>
**The next question:** nobody can count atoms. How do chemists know how many there are?

🎬 The orange dot visits everything that you can measure. It always comes through the mole.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Every road goes through the mole">

<img src="./assets/deep/depth1.webp" width="600" alt="1. The mole">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A bank does not count coins, it **weighs** them. That works if you know the weight of one coin.

**Step 2.** Atoms are too light for that. So we take a large packet: $1$ **mol** $=6.022\cdot10^{23}$ pieces.

**Step 3.** The number is chosen so that the packet weighs as many **grams** as one piece weighs in u. Carbon: $12$ u, so $12$ g.

**Step 4.** Number of packets: $n=\dfrac mM$.

**Step 5.** Gases: each packet fills the same room, $22.4$ L at $0$ °C and $1$ atm.

**⭐ Result.** $$n=\frac mM=\frac N{N_A}=\frac V{22.4\ \mathrm L}$$

**📎 Also useful.**

**Three questions before any calculation:**

1. **What do I know in moles?** Change every given amount into moles at once.
2. **What links the known and the unknown?** A balanced equation, or one kind of atom.
3. **In which unit is the answer wanted?** Leave the mole only in the last step.

- mL × molarity $=$ **mmol**, and mg ÷ molar mass $=$ mmol. The powers of ten disappear.
- $1$ bar instead of $1$ atm: $22.7$ L.
- Vapour density $\times2=$ molar mass.

</details>

> 🟡 **Key idea:** Reactions count pieces, a balance shows grams. The mole translates.

> 🟢 **Tip:** A mass of product larger than all reactants together, or a yield above $100\thinspace\%$, means a mistake.

> 🔴 **Careful:** $22.4$ L is only for **gases**. After cooling, water is a liquid.



### ✋ Your turn

How many molecules are in $11$ g of $\mathrm{CO_2}$?

<details><summary>💡 Hint</summary>

First mole, $M=44$.

</details>

<details><summary>✅ Answer</summary>

$0.25$ mol: $\mathbf{1.5\cdot10^{23}}$.

</details>

### 🎓 Exam level

What volume of oxygen ($0$ °C, $1$ atm) burns $3$ g of ethane $\mathrm{C_2H_6}$? Which masses of $\mathrm{CO_2}$ and water are formed?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Three questions.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Mole.** $\dfrac3{30}=0.1$.

**Link.** $\mathrm{2C_2H_6+7O_2\to4CO_2+6H_2O}$: $0.35$ mol $\mathrm{O_2}$, $0.2$ mol $\mathrm{CO_2}$, $0.3$ mol water.

**Unit.** $\mathbf{7.84}$ **L**, $\mathbf{8.8}$ **g**, $\mathbf{5.4}$ **g**.

**🔍 Test.** Before: $3+0.35\cdot32=14.2$ g. After: $8.8+5.4=14.2$ g. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B8](./02-solved-numericals.md#b8) · [M13](./02-solved-numericals.md#m13) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P15](./03-practice.md#p15) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** One mole of what? Molecules, atoms, ions, electrons? That is the next trap.

---

<a id="2-what-is-counted"></a>
## 🤿 2. What is counted?

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** mole × $N_A$ gives pieces.<br>
**The next question:** pieces of what?

🎬 Each unit of calcium chloride falls into three ions.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: One unit falls into ions">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Molecules, atoms, ions, electrons">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Underline** the counted thing in the question.

**Step 2.** Multiply the moles by the number per unit: $\mathrm{CO_2}$ has $3$ atoms and $1$ carbon.

**Step 3.** Salts have no molecules. In water they fall into ions: $\mathrm{Al_2(SO_4)_3}$ gives $2+3=5$.

**Step 4.** Electrons: add the atomic numbers, $+1$ for each negative charge, $-1$ for each positive one.

**Step 5.** Same mass, which has most atoms? Compare $\dfrac{\text{atoms in one molecule}}M$.

**⭐ Result.** pieces $=n\times($number per unit$)\times N_A$

**📎 Also useful.**

| $1$ mol of | Molecules | Atoms | Ions in water | Electrons |
|---|---|---|---|---|
| $\mathrm{CO_2}$ | $1$ | $3$ | none | $22$ |
| $\mathrm{NH_3}$ | $1$ | $4$ | very few | $10$ |
| NaCl | none | $2$ | $2$ | $28$ |
| $\mathrm{Al_2(SO_4)_3}$ | none | $17$ | $5$ | $170$ |

(All in units of $N_A$.) $\mathrm{NH_4^+}$ has $7+4-1=10$ electrons.

</details>

> 🟡 **Key idea:** One mole of molecules is many moles of atoms.

> 🟢 **Tip:** H from water: **two** H per molecule. $0.3$ mol of water means $0.6$ mol of H.

> 🔴 **Careful:** "Valence electrons" and "electrons" are different questions. $\mathrm{N_3^-}$ has $22$ electrons, but only $16$ valence electrons.



### ✋ Your turn

How many electrons are in $1.6$ g of methane $\mathrm{CH_4}$?

<details><summary>💡 Hint</summary>

$10$ per molecule.

</details>

<details><summary>✅ Answer</summary>

$0.1$ mol molecules: $\mathbf{6\cdot10^{23}}$.

</details>

### 🎓 Exam level

$34.2$ g of $\mathrm{Al_2(SO_4)_3}$ ($M=342$) are dissolved. Find the moles of ions and of oxygen atoms, and the total positive charge ($1$ mol of charge $=96\thinspace500$ C).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

One unit: $2\ \mathrm{Al^{3+}}$, $3\ \mathrm{SO_4^{2-}}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $0.1$ mol of units: $\mathbf{0.5}$ **mol** ions, $\mathbf{1.2}$ **mol** O.

**Step 2.** Positive charge: $0.1\cdot2\cdot3=0.6$ mol $=\mathbf{57\thinspace900}$ **C**.

**🔍 Test.** Negative: $0.1\cdot3\cdot2=0.6$ mol. Neutral. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P25](./03-practice.md#p25) · [P30](./03-practice.md#p30) · [P38](./03-practice.md#p38)

⬇️ **Why go deeper?** Turn it round: from weighed masses back to the formula of a substance nobody knows.

---

<a id="formula-from-masses"></a>
## 🤿 3. From masses to a formula

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** mass, mole, atoms per unit.<br>
**The next question:** how do you find the formula of an unknown substance?

🎬 The sample burns. All its H becomes water, all its C becomes carbon dioxide. Each is caught and weighed.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Burn it, catch it, weigh it">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Empirical and molecular formula">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Mass or percent of each element ÷ its **atomic** mass: moles of atoms.

**Step 2.** Divide all by the smallest. That gives the ratio.

**Step 3.** If $1.5$ appears, multiply all by $2$. Never round it.

**Step 4.** That is the **empirical** formula, the smallest ratio. $\mathrm{CH_2O}$ fits formaldehyde, vinegar and sugar.

**Step 5.** Molar mass ÷ empirical mass $=k$. Molecule $=k\times$ empirical formula.

**⭐ Result.** mass ÷ atomic mass $\to$ ratio $\to$ empirical $\to\times k$

**📎 Also useful.**

**Burning:** all C is in the $\mathrm{CO_2}$: mass of C $=\frac{12}{44}m(\mathrm{CO_2})$. All H is in the water: mass of H $=\frac2{18}m(\mathrm{H_2O})$. Oxygen of the sample: **what is missing**.

- **Water in a crystal:** heat it. Loss ÷ $18$ compared with moles of the dry salt gives $x$ in $\cdot x\mathrm{H_2O}$.
- **Haemoglobin, chlorophyll:** if a molecule has at least one Fe atom, $M\ge\frac{100\cdot56}{\%\ \mathrm{Fe}}$.
- **Law of multiple proportions:** take two oxides and $1$ g of the metal in each. The masses of oxygen are in a small whole ratio.

</details>

> 🟡 **Key idea:** A formula is a ratio of **moles**, not of grams.

> 🟢 **Tip:** Percent given? Take $100$ g, then percent are grams.

> 🔴 **Careful:** Oxygen gas used for burning does not belong to the sample. Find O by subtraction.



### ✋ Your turn

$40\thinspace\%$ C, $6.7\thinspace\%$ H, $53.3\thinspace\%$ O, $M=180$. Formula?

<details><summary>💡 Hint</summary>

$3.33:6.7:3.33$.

</details>

<details><summary>✅ Answer</summary>

$\mathrm{CH_2O}$, times $6$: $\mathbf{C_6H_{12}O_6}$.

</details>

### 🎓 Exam level

$0.46$ g of a liquid gives $0.88$ g $\mathrm{CO_2}$ and $0.54$ g water. Its vapour is $23$ times as dense as hydrogen. Find the molecular formula.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

C and H from the products, O by subtraction.

</details>

<details><summary>✅ <b>Solution</b></summary>

**C:** $0.02$ mol $=0.24$ g. **H:** $0.06$ mol $=0.06$ g. **O:** $0.46-0.30=0.16$ g $=0.01$ mol.

**Ratio** $2:6:1$: $\mathrm{C_2H_6O}$, mass $46$.

**Molar mass** $2\cdot23=46$: so $\mathbf{C_2H_6O}$.

**🔍 Test.** $0.01$ mol of it: $0.46$ g. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B14](./02-solved-numericals.md#b14) · [M1](./02-solved-numericals.md#m1) · [M6](./02-solved-numericals.md#m6) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [P7](./03-practice.md#p7) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P45](./03-practice.md#p45) · [JM7](./06-iit-jee.md#jm7) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Now two substances meet. Who is used up first?

---

<a id="3-reaction-table"></a>
## 🤿 4. Who runs out first?

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** the equation gives the ratio of the moles.<br>
**The next question:** what if the amounts do not fit?

🎬 Aluminium falls by 4, oxygen by 3, the oxide grows by 2. When Al is empty, everything stops.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: The reaction table, running">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Reaction table and limiting reagent">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Let the reaction run $\xi$ times (in moles). Each substance changes by its coefficient times $\xi$.

**Step 2.** Write a table: start, change, end.

**Step 3.** $\xi$ can grow until one reactant is gone. So look at **moles ÷ coefficient**.

**Step 4.** The **smallest** value wins. This is the limiting reagent.

**Step 5.** Everything else follows from $\xi$: product, and what is left.

**⭐ Result.** $\xi=$ smallest of $\dfrac{\text{moles}}{\text{coefficient}}$

**📎 Also useful.**

| $\mathrm{4Al+3O_2\to2Al_2O_3}$ | Al | $\mathrm{O_2}$ | $\mathrm{Al_2O_3}$ |
|---|---|---|---|
| Start | $0.4$ | $0.6$ | $0$ |
| Change | $-4\xi$ | $-3\xi$ | $+2\xi$ |
| End | $0$ | $0.3$ | $0.2$ |

- Al allows $\frac{0.4}4=0.1$, oxygen $\frac{0.6}3=0.2$: $\xi=0.1$.
- The same table returns in Chemical Equilibrium. There the reaction stops **before** a reactant is used up. Learn it well now.
- Gases at the same temperature and pressure: litres behave like moles.

</details>

> 🟡 **Key idea:** "Moles ÷ coefficient" is how often the reaction can run.

> 🟢 **Tip:** A chain of reactions: follow **one kind of atom** from start to end and skip everything between.

> 🔴 **Careful:** Not the smallest mass, not the smallest number of moles. Only after dividing by the coefficient.



### ✋ Your turn

$6$ mol $\mathrm{H_2}$ and $2$ mol $\mathrm{O_2}$ explode. What is there at the end?

<details><summary>💡 Hint</summary>

$\frac62$ and $\frac21$.

</details>

<details><summary>✅ Answer</summary>

Oxygen is gone: $\mathbf4$ **mol** water and $\mathbf2$ **mol** $\mathrm{H_2}$.

</details>

### 🎓 Exam level

$10.8$ g of Al burn in $19.2$ g of oxygen. Find all masses at the end.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The table above.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Mole.** $0.4$ and $0.6$. $\xi=0.1$.

**End.** $0.2$ mol $\mathrm{Al_2O_3}$ ($102$): $\mathbf{20.4}$ **g**. $0.3$ mol $\mathrm{O_2}$: $\mathbf{9.6}$ **g**.

**🔍 Test.** Before $30$ g, after $30$ g. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M14](./02-solved-numericals.md#m14) · [A3](./02-solved-numericals.md#a3) · [A11](./02-solved-numericals.md#a11) · [P16](./03-practice.md#p16) · [P31](./03-practice.md#p31) · [P36](./03-practice.md#p36) · [JM5](./06-iit-jee.md#jm5) · [JA1](./06-iit-jee.md#ja1) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** On paper everything reacts completely. In the factory something is always lost.

---

<a id="4-purity-yield"></a>
## 🤿 5. Dirt and losses

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** perfect amounts.<br>
**The next question:** the ore is dirty and some product is lost. When do you multiply, when divide?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Purity and yield">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Purity** $p$: only this part of the sample is the substance you want.

**Step 2.** **Yield** $y$: only this part of the possible product is really won.

**Step 3.** Forward, from sample to product: times $p$, times $y$.

**Step 4.** Backward, from product to sample: divide. You need **more** than the ideal amount.

**Step 5.** Chain of steps: $y=y_1y_2y_3\cdots$

**⭐ Result.** forward: $\times p\times y\qquad$ backward: $\div p\div y$

**📎 Also useful.**

- **Worked idea.** $34$ g of $\mathrm{NH_3}$ with $25\thinspace\%$ yield: plan for $\frac{34}{0.25}=136$ g.
- Purity from an experiment: pure mass (from the reaction) ÷ mass of the sample.
- **Back titration:** add too much acid, then measure what is left. Used $=$ added $-$ left.

</details>

> 🟡 **Key idea:** Ask: must my answer get larger or smaller? That decides between times and divided.

> 🟢 **Tip:** Three steps with $90\thinspace\%$ each: only $73\thinspace\%$ in the end. Long ways are expensive.

> 🔴 **Careful:** Apply the yield to the amount from the **limiting** reagent, not to every reactant.



### ✋ Your turn

$50$ g of limestone contain $80\thinspace\%$ $\mathrm{CaCO_3}$. How many grams of $\mathrm{CO_2}$ come out on heating?

<details><summary>💡 Hint</summary>

$40$ g are pure.

</details>

<details><summary>✅ Answer</summary>

$0.4$ mol: $\mathbf{17.6}$ **g**.

</details>

### 🎓 Exam level

$34$ g of ammonia are wanted. The yield of $\mathrm{N_2+3H_2\to2NH_3}$ is $25\thinspace\%$. Which masses of nitrogen and hydrogen do you need?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Backward: divide.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Plan for $\dfrac{2}{0.25}=8$ mol $\mathrm{NH_3}$.

**Step 2.** $4$ mol $\mathrm{N_2}=\mathbf{112}$ **g**, $12$ mol $\mathrm{H_2}=\mathbf{24}$ **g**.

**🔍 Test.** Together $136$ g, a quarter of it is $34$ g. Right.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A2](./02-solved-numericals.md#a2) · [A4](./02-solved-numericals.md#a4) · [A13](./02-solved-numericals.md#a13) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P35](./03-practice.md#p35) · [JM6](./06-iit-jee.md#jm6) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Sometimes two substances are mixed, and both react. Can you still find out how much of each?

---

<a id="5-average"></a>
## 🤿 6. The balance of averages

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $n=\frac mM$.<br>
**The next question:** a mixture: one weighing, one measurement, two unknowns. Is that enough?

🎬 The green wedge is the average. The nearer it stands to one end, the more of that substance there is.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: The balance of averages">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Mixtures">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Treat the mixture as **one** substance: $\bar M=\dfrac{\text{total mass}}{\text{total moles}}$.

**Step 2.** It lies between both molar masses, like the balance point of a beam.

**Step 3.** $\bar M=x_1M_1+x_2M_2$ with $x_1+x_2=1$.

**Step 4.** Solve: $x_1=\dfrac{\bar M-M_2}{M_1-M_2}$.

**Step 5.** This is a **mole** fraction. For mass percent multiply each part by its $M$.

**⭐ Result.** $$x_1=\frac{\bar M-M_2}{M_1-M_2}$$

**📎 Also useful.**

- The same formula gives **isotope** percentages.
- It works only if each part gives the **same** number of moles of the measured thing.
- Al and Mg with acid: use masses per electron, $\frac{27}3=9$ and $\frac{24}2=12$.
- Otherwise: two unknowns $x,y$ and two equations, mass and gas.
- Air: $\bar M=29$.

</details>

> 🟡 **Key idea:** Average first, fractions second. One line instead of a system of equations.

> 🟢 **Tip:** Look at the distances: $92$ is as far from $84$ as from $100$, so half and half.

> 🔴 **Careful:** Equal moles are not equal masses.



### ✋ Your turn

Chlorine has the isotopes $35$ and $37$ and the average $35.5$. How much $^{35}$Cl?

<details><summary>💡 Hint</summary>

Distances $0.5$ and $1.5$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{75\thinspace\%}$.

</details>

### 🎓 Exam level

$1.84$ g of a mixture of $\mathrm{CaCO_3}$ ($100$) and $\mathrm{MgCO_3}$ ($84$) gives $0.02$ mol of $\mathrm{CO_2}$. Find the mass of each.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Each gives one $\mathrm{CO_2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\bar M=\dfrac{1.84}{0.02}=92$: half of the moles each, $0.01$ mol.

**Step 2.** $\mathbf{1.00}$ **g** and $\mathbf{0.84}$ **g**.

**🔍 Test.** Sum $1.84$ g. Right.

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10) · [M12](./02-solved-numericals.md#m12) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [P28](./03-practice.md#p28) · [P32](./03-practice.md#p32) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** Most reactions happen in water. How much is in a glass of solution?

---

<a id="6-solutions"></a>
## 🤿 7. Particles in water

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** moles of a solid or a gas.<br>
**The next question:** how do you take exactly $0.01$ mol out of a bottle?

🎬 Water comes and goes. The number of red particles stays, only the molarity changes.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Adding water: same particles, more room">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Concentration">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Molarity** $M$: moles per litre of **solution**. Measure the volume, know the moles.

**Step 2.** Add water: the moles stay. So $M_1V_1=M_2V_2$.

**Step 3.** **Molality** $m$: moles per kilogram of **solvent**. It does not change with temperature.

**Step 4.** From one to the other: take $1$ litre, weigh it with the density, subtract the solute.

**Step 5.** Two solutions react: millimoles of each ion, reaction table, divide by the **total** volume.

**⭐ Result.** $$M=\frac nV\qquad M_1V_1=M_2V_2\qquad m=\frac{1000M}{1000d-M\cdot M_B}$$

**📎 Also useful.**

| Action | Moles of solute | Molarity | Molality |
|---|---|---|---|
| water is added | same | falls | falls |
| water evaporates | same | rises | rises |
| solution is warmed | same | falls a little | same |
| half is poured away | half | **same** | **same** |
| same solution is added | more | same | same |

- **Spectator ions** only get diluted.
- Mole fraction: moles ÷ all moles. ppm: mg per kg, in water mg per litre.
- **Oleum:** the percentage above $100$ is the water it can still take. "$109\thinspace\%$": $9$ g water per $100$ g.
- "**$x$ volume**" peroxide: $1$ L gives $x$ L of oxygen. $M=\frac x{11.2}$.

</details>

> 🟡 **Key idea:** mL × molarity $=$ mmol. Then think in mmol only.

> 🟢 **Tip:** Charge check at the end: all positive charges $=$ all negative charges. It catches most mistakes.

> 🔴 **Careful:** Molality: mass of the **solvent**. $\mathrm{H_2SO_4}$ gives two $\mathrm{H^+}$, $\mathrm{CaCl_2}$ two $\mathrm{Cl^-}$.



### ✋ Your turn

$200$ mL of $0.5$ M acid are filled up to $500$ mL. New molarity?

<details><summary>💡 Hint</summary>

$100$ mmol.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.2}$ **M**.

</details>

### 🎓 Exam level

$100$ mL of $0.2$ M $\mathrm{AgNO_3}$ and $100$ mL of $0.15$ M $\mathrm{CaCl_2}$ are mixed. How much AgCl ($143.5$) falls out, and which ions stay in which concentration?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

mmol of each ion.

</details>

<details><summary>✅ <b>Solution</b></summary>

**mmol.** $\mathrm{Ag^+}\ 20$, $\mathrm{Cl^-}\ 30$, $\mathrm{NO_3^-}\ 20$, $\mathrm{Ca^{2+}}\ 15$.

**Solid.** $20$ mmol AgCl $=\mathbf{2.87}$ **g**.

**In $200$ mL.** $\mathrm{Cl^-}$ $\mathbf{0.05}$, $\mathrm{NO_3^-}$ $\mathbf{0.10}$, $\mathrm{Ca^{2+}}$ $\mathbf{0.075}$ **M**.

**🔍 Test.** Plus $0.15$, minus $0.05+0.10$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B15](./02-solved-numericals.md#b15) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M7](./02-solved-numericals.md#m7) · [M11](./02-solved-numericals.md#m11) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A12](./02-solved-numericals.md#a12) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P24](./03-practice.md#p24) · [P29](./03-practice.md#p29) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P37](./03-practice.md#p37) · [P41](./03-practice.md#p41) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Acid against base, oxidiser against reducer: must you balance a full equation every time?

---

<a id="7-n-factor"></a>
## 🤿 8. Count what is handed over

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** balanced equations.<br>
**The next question:** is there a shorter way for titrations?

🎬 One permanganate ion can take five electrons. Each iron ion gives only one.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Five electrons for one">

<img src="./assets/deep/depth8.webp" width="600" alt="8. n-factor and equivalents">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Acids hand over $\mathrm{H^+}$, reducers hand over electrons. What one side gives, the other side takes.

**Step 2.** **n-factor:** how many of them one formula unit hands over **in this reaction**.

**Step 3.** So always: $n_1\cdot$ moles$_1=n_2\cdot$ moles$_2$.

**Step 4.** Solutions: $n_1M_1V_1=n_2M_2V_2$.

**Step 5.** The ratio of the moles is the **inverse** of the ratio of the n-factors.

**⭐ Result.** $$n_1M_1V_1=n_2M_2V_2$$

**📎 Also useful.**

| Reaction | n |
|---|---|
| $\mathrm{H_3PO_4\to NaH_2PO_4}$, $\mathrm{Na_2HPO_4}$ | $1$, $2$ |
| $\mathrm{Na_2CO_3\to NaHCO_3}$ (phenolphthalein) | $1$ |
| $\mathrm{Na_2CO_3\to CO_2}$ (methyl orange) | $2$ |
| $\mathrm{KMnO_4\to Mn^{2+}}$, acid | $5$ |
| $\mathrm{KMnO_4\to MnO_2}$, neutral | $3$ |
| $\mathrm{K_2Cr_2O_7\to2Cr^{3+}}$, acid | $6$ |
| $\mathrm{FeC_2O_4\to Fe^{3+}+CO_2}$ | $1+2=3$ |

**$\mathrm{CO_2}$ into NaOH.** Let $r=\frac{n(\mathrm{NaOH})}{n(\mathrm{CO_2})}$:

| $r$ | At the end |
|---|---|
| $r\le1$ | $\mathrm{NaHCO_3}$ (and $\mathrm{CO_2}$ left if $r\lt1$) |
| between $1$ and $2$ | both salts |
| $r=2$ | only $\mathrm{Na_2CO_3}$ |
| $r\gt2$ | $\mathrm{Na_2CO_3}$ and NaOH left |

Lime water does the same: milky ($\mathrm{CaCO_3}$), then clear again with more $\mathrm{CO_2}$ ($\mathrm{Ca(HCO_3)_2}$).

</details>

> 🟡 **Key idea:** No full equation needed: count what is handed over.

> 🔵 **Note:** $\mathrm{H_3PO_3}$ has three H but gives only **two** as $\mathrm{H^+}$: one H sits directly on P. $\mathrm{H_3PO_2}$ gives only one.

> 🔴 **Careful:** The n-factor belongs to the **reaction**, not to the substance.



### ✋ Your turn

How many mL of $0.1$ M $\mathrm{KMnO_4}$ (acid) for $25$ mL of $0.1$ M $\mathrm{Fe^{2+}}$?

<details><summary>💡 Hint</summary>

$5\cdot M_1V_1=1\cdot M_2V_2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf5$ **mL**.

</details>

### 🎓 Exam level

$0.2$ mol of $\mathrm{CO_2}$ go into a solution with $0.3$ mol of NaOH. What is in the solution at the end?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$r=1.5$. Two balances.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Carbon:** $x+y=0.2$ ($x$ carbonate, $y$ acid carbonate).

**Sodium:** $2x+y=0.3$.

$x=\mathbf{0.1}$ **mol** $\mathrm{Na_2CO_3}$, $y=\mathbf{0.1}$ **mol** $\mathrm{NaHCO_3}$.

**🔍 Test.** All NaOH and all $\mathrm{CO_2}$ are used. Right.

</details>

🎯 **More of this kind:** [A15](./02-solved-numericals.md#a15) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** You can count a spoon, a litre, a titration. Can you count a star?

---

<a id="9-astronomy"></a>
## 🤿 9. From a drop to the Sun

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** mass ÷ molar mass × $N_A$.<br>
**The next question:** does this also work for a star?

<img src="./assets/deep/depth9.webp" width="600" alt="9. Large numbers">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One drop of water, $0.05$ g: $\dfrac{0.05}{18}\cdot6\cdot10^{23}\approx2\cdot10^{21}$ molecules. Ten billion times the stars of our galaxy.

**Step 2.** **The Sun:** $2\cdot10^{33}$ g, three quarters hydrogen, one quarter helium.

**Step 3.** H: $\dfrac{1.5\cdot10^{33}}1$ mol. He: $\dfrac{0.5\cdot10^{33}}4$ mol. Together $1.6\cdot10^{33}$ mol.

**Step 4.** Times $N_A$: $10^{57}$ atoms.

**⭐ Result.** $N_{Sun}\approx10^{57}$ atoms

**📎 Also useful.**

| Thing | About how many |
|---|---|
| stars in our galaxy | $10^{11}$ |
| molecules in one drop of water | $10^{21}$ |
| molecules in one breath ($0.5$ L) | $10^{22}$ |
| molecules in a spoon of water ($18$ mL) | $6\cdot10^{23}$ |
| atoms in the Sun | $10^{57}$ |

- **Where the atoms come from:** the hydrogen in water was made in the first minutes of the universe. The oxygen was made later, inside stars.
- Between the stars the gas is so thin that $1$ g of hydrogen fills a cube about $840$ km wide.

</details>

> 🟡 **Key idea:** The same three-line calculation works for a drop and for a star.

> 🔵 **Note:** A breath has $10^{22}$ molecules, and the air of the Earth is about $10^{22}$ breaths. So in each breath you have probably about one molecule from any breath of a person who lived long ago.



### ✋ Your turn

Gas between the stars has about one H atom per $\mathrm{cm^3}$. How wide is a cube with $1$ g of it?

<details><summary>💡 Hint</summary>

$6\cdot10^{23}\ \mathrm{cm^3}$. Cube root.

</details>

<details><summary>✅ Answer</summary>

$8.4\cdot10^7$ cm $=\mathbf{840}$ **km**.

</details>

### 🎓 Exam level

How many molecules are in one breath of $0.5$ L (take $0$ °C, $1$ atm)? The air of the Earth has the mass $5\cdot10^{21}$ g. How many breaths is that?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\bar M=29$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Breath.** $\dfrac{0.5}{22.4}=0.022$ mol: $\mathbf{1.3\cdot10^{22}}$ molecules.

**All air.** $\dfrac{5\cdot10^{21}}{29}=1.7\cdot10^{20}$ mol, divided by $0.022$: $\mathbf{8\cdot10^{21}}$ breaths.

**🔍 Test.** Both numbers are about $10^{22}$. That is why old breaths are everywhere. Right.

</details>

🎯 **More of this kind:** [A14](./02-solved-numericals.md#a14) · [P42](./03-practice.md#p42)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The packet | 1, 2, 3, 9 | Weigh, divide, and you have counted. |
| The table | 4, 5, 6 | The equation gives the ratio, the smallest wins, averages tell mixtures. |
| In water | 7, 8 | mL times molarity, and count what is handed over. |

### 🏁 The last dive

$2.5$ g of limestone are put into $50$ mL of $1$ M HCl. All the $\mathrm{CaCO_3}$ reacts, the dirt does not. The acid that is left needs $20$ mL of $0.5$ M NaOH. Find the purity, the volume of $\mathrm{CO_2}$ ($0$ °C, $1$ atm), and the concentration of $\mathrm{Ca^{2+}}$ at the end (volumes add).

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. mmol of acid, added and left (depth 7).
2. Used $=$ added $-$ left: back titration (depth 5).
3. $\mathrm{CaCO_3+2HCl\to CaCl_2+H_2O+CO_2}$ (depths 4, 8).
4. Total volume (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Acid.** Added $50$ mmol, left $20\cdot0.5=10$ mmol. Used $\mathbf{40}$ **mmol**.

**Limestone.** Two HCl for one $\mathrm{CaCO_3}$: $20$ mmol $=2.0$ g. Purity $\dfrac{2.0}{2.5}=\mathbf{80\thinspace\%}$.

**Gas.** $20$ mmol: $\mathbf{0.448}$ **L**.

**Solution.** $\dfrac{20\text{ mmol}}{70\text{ mL}}=\mathbf{0.29}$ **M** $\mathrm{Ca^{2+}}$.

**🔍 Does it make sense?** Charges: plus $2\cdot20+10$ ($\mathrm{Na^+}$) $=50$, minus $50$ ($\mathrm{Cl^-}$). ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The moon base kitchen](https://namansinghpatel.github.io/JEE-Forge/play/mole-concept.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Mass.** Total mass before $=$ total mass after.
- **Atoms.** Count one kind of atom on both sides.
- **Charge.** Plus $=$ minus in every solution.
- **Size.** Yield and purity below $100\thinspace\%$. Less mixture than both parts? Then something is wrong.
- **Average.** It must lie between both values.

</details>

> 🟢 **Tip:** Work in mmol with mL and mg. Then you need no powers of ten.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Balance the equation** before any calculation.
> - [ ] **Atoms, molecules or ions?** Underline it.
> - [ ] **Molar volume:** $22.4$ L ($1$ atm) or $22.7$ L ($1$ bar)?
> - [ ] **$22.4$ L** is not for liquids or solids.
> - [ ] **Limiting reagent:** moles **÷ coefficient**.
> - [ ] **Empirical formula:** divide by **atomic** mass, never round $1.5$.
> - [ ] **H from water:** two H per molecule.
> - [ ] **Molality:** mass of **solvent**, not of solution.
> - [ ] **Two solutions mixed:** use the **total** volume.
> - [ ] **$\mathrm{H_2SO_4}$ and $\mathrm{CaCl_2}$** give two $\mathrm{H^+}$ and two $\mathrm{Cl^-}$.
> - [ ] **Vapour density** $\times2=$ molar mass.
> - [ ] **After cooling,** water has no gas volume.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
