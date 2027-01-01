# Electrochemistry — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** All electrode potentials are **reduction** potentials. $25$ °C unless another temperature is given: $\frac{2.303RT}F=0.0591$ V (often $0.06$). $F=96500\ \mathrm{C\thinspace mol^{-1}}$. $\log2=0.30$, $\log3=0.48$. $\kappa$ in $\mathrm{S\thinspace cm^{-1}}$, $\Lambda_m$ in $\mathrm{S\thinspace cm^2\thinspace mol^{-1}}$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Who is who? · [B2](#b2) Standard voltage · [B3](#b3) Does it run? · [B4](#b4) Diluted copper · [B5](#b5) Hydrogen and pH · [B6](#b6) Energy of the Daniell cell · [B7](#b7) From K to E · [B8](#b8) Cell constant · [B9](#b9) Molar conductivity · [B10](#b10) Three strong ones · [B11](#b11) Degree of ionisation · [B12](#b12) Copper plating · [B13](#b13) How much charge? · [B14](#b14) Products · [B15](#b15) Car battery

**🟡 Medium** — [M1](#m1) Sort the reducers · [M2](#m2) Cell with dilute silver · [M3](#m3) pH with a cell · [M4](#m4) Equilibrium of copper and silver · [M5](#m5) Column of base · [M6](#m6) Straight line of KCl · [M7](#m7) Silver chloride in water · [M8](#m8) Three cells in series · [M9](#m9) Nickel and efficiency · [M10](#m10) pH after electrolysis · [M11](#m11) Hydrogen fuel cell · [M12](#m12) Only the concentration differs · [M13](#m13) Solubility from a cell · [M14](#m14) Copper in two steps · [M15](#m15) Warmer cell

**🔴 Advanced** — [A1](#a1) A cell with four partners · [A2](#a2) Two acids against each other · [A3](#a3) Which are true? · [A4](#a4) Kohlrausch with calcium · [A5](#a5) Alloy on the cathode · [A6](#a6) Equation written differently · [A7](#a7) Matching: products · [A8](#a8) Mixing two solutions · [A9](#a9) Weak acid at two dilutions · [A10](#a10) Rust · [A11](#a11) Silver complex · [A12](#a12) Manganese steps · [A13](#a13) Cell and temperature · [A14](#a14) Conductivity curve · [A15](#a15) Breathing on the space station

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Who is who?

![B1 Who is who?](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

In $\mathrm{Zn\thinspace |\thinspace Zn^{2+}\thinspace ||\thinspace Ag^+\thinspace |\thinspace Ag}$: name anode, cathode, the half reactions and the way of the electrons.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- the double line in the middle → left side oxidation

**2. Which idea, and why?** Written by agreement.

📖 **Not clear yet? Read:** [Lesson 1: A reaction with a wire](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Left: oxidation. Right: reduction.

**✅ Answer.** Anode Zn: $\mathrm{Zn\to Zn^{2+}+2e^-}$; cathode Ag: $\mathrm{Ag^++e^-\to Ag}$; electrons from Zn to Ag

**🔍 Does it make sense?** Zn has the lower potential: it gives the electrons. ✓

</details>

---

<a id="b2"></a>
### B2 · Standard voltage

![B2 Standard voltage](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Find $E^\circ$ of $\mathrm{Mg\thinspace |\thinspace Mg^{2+}\thinspace ||\thinspace Ag^+\thinspace |\thinspace Ag}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- $E^\circ$ of a cell → right minus left

**2. Which idea, and why?** Both are reduction potentials.

📖 **Not clear yet? Read:** [Lesson 2: The ladder of potentials](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $0.80-(-2.36)$.

**✅ Answer.** $3.16$ V

**🔍 Does it make sense?** $3.16-2.36=0.80$. ✓

**🩺 Where students slip.** $0.80-2.36$.

</details>

---

<a id="b3"></a>
### B3 · Does it run?

![B3 Does it run?](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Can $\mathrm{Fe^{3+}}$ oxidise (a) $\mathrm{I^-}$ (b) $\mathrm{Br^-}$ ($E^\circ(\mathrm{Br_2/Br^-})=1.09$ V)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "can it oxidise" → difference

**2. Which idea, and why?** Oxidiser minus the partner must be positive.

📖 **Not clear yet? Read:** [Lesson 2: The ladder of potentials](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $0.77-0.54\gt0$. $0.77-1.09\lt0$.

**✅ Answer.** (a) yes (b) no

**🔍 Does it make sense?** $0.23$ and $-0.32$. ✓

</details>

---

<a id="b4"></a>
### B4 · Diluted copper

![B4 Diluted copper](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find $E$ of $\mathrm{Cu^{2+}}$ ($0.01$ M) $/\mathrm{Cu}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- $0.01$ M → Nernst, $n=2$

**2. Which idea, and why?** Fewer ions: less pull for electrons.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $0.34+\dfrac{0.0591}2\log10^{-2}=0.34-0.059$.

**✅ Answer.** $0.28$ V

**🔍 Does it make sense?** $0.34-0.059=0.281$. ✓

</details>

---

<a id="b5"></a>
### B5 · Hydrogen and pH

![B5 Hydrogen and pH](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the potential of a hydrogen electrode ($1$ bar) in a solution of pH $10$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- hydrogen electrode and pH → $-0.0591\thinspace \mathrm{pH}$

**2. Which idea, and why?** $E^\circ=0$.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $-0.0591\cdot10$.

**✅ Answer.** $-0.59$ V

**🔍 Does it make sense?** pH $0$ gives $0$. ✓

</details>

---

<a id="b6"></a>
### B6 · Energy of the Daniell cell

![B6 Energy of the Daniell cell](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$E^\circ=1.10$ V. Find $\Delta G^\circ$ and $\log K$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $E^\circ$ → $\Delta G^\circ$ and $K$

**2. Which idea, and why?** Zn gives two electrons.

📖 **Not clear yet? Read:** [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $-2\cdot96500\cdot1.10$ J.

**Step 2.** $\dfrac{2\cdot1.10}{0.0591}$.

**✅ Answer.** $-212.3$ kJ/mol; $37.2$

**🔍 Does it make sense?** $193000\cdot1.10=212300$. ✓

**🩺 Where students slip.** J written as kJ.

</details>

---

<a id="b7"></a>
### B7 · From K to E

![B7 From K to E](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

A cell reaction with $n=1$ has $K=10^{12}$. Find $E^\circ$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- $K$ given → backwards

**2. Which idea, and why?** $\log K=\dfrac{nE^\circ}{0.0591}$.

📖 **Not clear yet? Read:** [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $0.0591\cdot12$.

**✅ Answer.** $0.71$ V

**🔍 Does it make sense?** $\dfrac{0.709}{0.0591}=12$. ✓

</details>

---

<a id="b8"></a>
### B8 · Cell constant

![B8 Cell constant](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

A cell with $0.1$ M KCl ($\kappa=0.0129$ S/cm) has the resistance $100\ \Omega$. Find the cell constant.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- known $\kappa$, measured $R$ → $G^*$

**2. Which idea, and why?** KCl is the reference.

📖 **Not clear yet? Read:** [Lesson 5: How well does water conduct?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $G^*=\kappa R$.

**✅ Answer.** $1.29\ \mathrm{cm^{-1}}$

**🔍 Does it make sense?** $0.0129\cdot100=1.29$. ✓

</details>

---

<a id="b9"></a>
### B9 · Molar conductivity

![B9 Molar conductivity](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

The same cell with $0.02$ M KCl shows $520\ \Omega$. Find $\kappa$ and $\Lambda_m$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "the same cell" → same $G^*$

**2. Which idea, and why?** First $\kappa$, then per mol.

📖 **Not clear yet? Read:** [Lesson 5: How well does water conduct?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $\kappa=\dfrac{1.29}{520}=2.48\times10^{-3}$ S/cm.

**Step 2.** $\dfrac{1000\kappa}{0.02}$.

**✅ Answer.** $2.48\times10^{-3}$ S/cm; $124\ \mathrm{S\thinspace cm^2\thinspace mol^{-1}}$

**🔍 Does it make sense?** $\dfrac{2.48}{0.02}=124$. ✓

</details>

---

<a id="b10"></a>
### B10 · Three strong ones

![B10 Three strong ones](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$\Lambda^\circ$: HCl $426$, NaCl $126$, $\mathrm{CH_3COONa}$ $91$. Find $\Lambda^\circ$ of acetic acid.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- weak acid from strong ones → ions add

**2. Which idea, and why?** $\mathrm{Na^+}$ and $\mathrm{Cl^-}$ must drop out.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $91+426-126$.

**✅ Answer.** $391\ \mathrm{S\thinspace cm^2\thinspace mol^{-1}}$

**🔍 Does it make sense?** $517-126=391$. ✓

</details>

---

<a id="b11"></a>
### B11 · Degree of ionisation

![B11 Degree of ionisation](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

$0.001$ M acetic acid has $\Lambda_m=49$. Find $\alpha$ and $K_a$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $\Lambda_m$ and $\Lambda^\circ$ → $\alpha$

**2. Which idea, and why?** Only the free ions conduct.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\alpha=\dfrac{49}{391}=0.125$.

**Step 2.** $\dfrac{10^{-3}\cdot0.0157}{0.875}$.

**✅ Answer.** $0.125$; $1.8\times10^{-5}$

**🔍 Does it make sense?** $\dfrac{1.57\times10^{-5}}{0.875}=1.8\times10^{-5}$. ✓

</details>

---

<a id="b12"></a>
### B12 · Copper plating

![B12 Copper plating](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

$1.5$ A flow for $10$ minutes through $\mathrm{CuSO_4}$. How much Cu ($M=63.5$) is deposited?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- A and minutes → charge => mol electrons

**2. Which idea, and why?** $\mathrm{Cu^{2+}}$ takes two.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $900$ C $=9.33$ mmol electrons $=4.66$ mmol Cu.

**✅ Answer.** $0.296$ g

**🔍 Does it make sense?** $0.00466\cdot63.5=0.296$. ✓

**🩺 Where students slip.** Minutes not changed.

</details>

---

<a id="b13"></a>
### B13 · How much charge?

![B13 How much charge?](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

How many faraday are needed for $1$ mol (a) $\mathrm{Al^{3+}\to Al}$ (b) $\mathrm{MnO_4^-\to Mn^{2+}}$ (c) $\mathrm{H_2O\to O_2}$ ($1$ mol $\mathrm{H_2O}$)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "how many faraday" → change of oxidation number

**2. Which idea, and why?** $1$ F is $1$ mol electrons.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** (b) $+7\to+2$. (c) O: $-2\to0$.

**✅ Answer.** (a) $3$ (b) $5$ (c) $2$

**🔍 Does it make sense?** $7-2=5$. ✓

</details>

---

<a id="b14"></a>
### B14 · Products

![B14 Products](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

What forms at cathode and anode (Pt) from (a) NaCl solution (b) $\mathrm{CuSO_4}$ solution (c) molten $\mathrm{MgCl_2}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- in water / molten → is water a competitor?

**2. Which idea, and why?** Na and Mg are less easily reduced than water.

📖 **Not clear yet? Read:** [Lesson 9: Who comes first at the electrode?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** In water ask also the water.

**✅ Answer.** (a) $\mathrm{H_2}$, $\mathrm{Cl_2}$ (b) Cu, $\mathrm{O_2}$ (c) Mg, $\mathrm{Cl_2}$

**🔍 Does it make sense?** In the melt there is no water. ✓

</details>

---

<a id="b15"></a>
### B15 · Car battery

![B15 Car battery](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Which substance is used up in the liquid of a lead battery when it is discharged, and what forms at **both** plates?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- lead battery → one total equation

**2. Which idea, and why?** Pb and $\mathrm{PbO_2}$ both end as $\mathrm{Pb^{2+}}$.

📖 **Not clear yet? Read:** [Lesson 10: Batteries: reactions in a box](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $\mathrm{Pb+PbO_2+2H_2SO_4\to2PbSO_4+2H_2O}$.

**✅ Answer.** $\mathrm{H_2SO_4}$; $\mathrm{PbSO_4}$

**🔍 Does it make sense?** That is why the density of the acid shows the charge. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Sort the reducers

![M1 Sort the reducers](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

$E^\circ$: $\mathrm{K^+/K}$ $-2.93$, $\mathrm{Ag^+/Ag}$ $0.80$, $\mathrm{Hg^{2+}/Hg}$ $0.79$, $\mathrm{Mg^{2+}/Mg}$ $-2.37$, $\mathrm{Cr^{3+}/Cr}$ $-0.74$. Order the metals by reducing power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "reducing power" → who gives electrons easily?

**2. Which idea, and why?** Lowest reduction potential.

**3. My strategy.** Sort by value with sign.

📖 **Not clear yet? Read:** [Lesson 2: The ladder of potentials](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Lowest potential: strongest reducer.

**Step 1.** $-2.93\lt-2.37\lt-0.74\lt0.79\lt0.80$.

**✅ Answer.** Ag < Hg < Cr < Mg < K

**🔍 Does it make sense?** K burns in water, Ag does not. ✓

**🩺 Where students slip.** Sorting by the size without sign.

</details>

---

<a id="m2"></a>
### M2 · Cell with dilute silver

![M2 Cell with dilute silver](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find $E$ of $\mathrm{Mg\thinspace |\thinspace Mg^{2+}(0.130\thinspace M)\thinspace ||\thinspace Ag^+(10^{-4}\thinspace M)\thinspace |\thinspace Ag}$ with $E^\circ=3.17$ V.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- two concentrations → Nernst with $Q$

**2. Which idea, and why?** Two $\mathrm{Ag^+}$ for one Mg.

**3. My strategy.** Equation, $n$, $Q$, $\log$, $E$.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $n=2$, silver ion squared.

**Step 1.** $Q=\dfrac{0.130}{(10^{-4})^2}=1.3\times10^7$, $\log Q=7.11$.

**Step 2.** $3.17-0.02955\cdot7.11$.

**✅ Answer.** $2.96$ V

**🔍 Does it make sense?** $0.02955\cdot7.11=0.21$. ✓

**🩺 Where students slip.** Forgetting the square of $[\mathrm{Ag^+}]$.

</details>

---

<a id="m3"></a>
### M3 · pH with a cell

![M3 pH with a cell](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{Pt\thinspace |\thinspace H_2(1\thinspace bar)\thinspace |\thinspace H^+(?)\thinspace ||\thinspace Cu^{2+}(1\thinspace M)\thinspace |\thinspace Cu}$ shows $0.576$ V. Find the pH at the anode.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- hydrogen on the left, pH asked → turn Nernst round

**2. Which idea, and why?** Only the hydrogen side is unknown.

**3. My strategy.** $E_{anode}$ with pH, solve.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $E=0.34-E_{anode}$.

**Step 1.** $E_{anode}=-0.0591\thinspace \mathrm{pH}$: $0.34+0.0591\thinspace \mathrm{pH}=0.576$.

**✅ Answer.** $4.0$

**🔍 Does it make sense?** $0.34+0.236=0.576$. ✓

**🩺 Where students slip.** Wrong sign: a **higher** pH gives a larger voltage here.

</details>

---

<a id="m4"></a>
### M4 · Equilibrium of copper and silver

![M4 Equilibrium of copper and silver](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{Cu+2Ag^+\rightleftharpoons Cu^{2+}+2Ag}$, $E^\circ=0.46$ V. Find $K$ and $\Delta G^\circ$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- $E^\circ$ → $K$, $\Delta G^\circ$ → count $n$ first

**2. Which idea, and why?** Cu gives two electrons.

**3. My strategy.** $\log K$, then $K$, then $\Delta G^\circ$.

📖 **Not clear yet? Read:** [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $n=2$.

**Step 1.** $\log K=\dfrac{0.92}{0.0591}=15.6$.

**Step 2.** $-2\cdot96500\cdot0.46$.

**✅ Answer.** $3.7\times10^{15}$; $-88.8$ kJ/mol

**🔍 Does it make sense?** $193000\cdot0.46=88780$. ✓

**🩺 Where students slip.** Taking $n=1$ because of $\mathrm{Ag^+}$.

</details>

---

<a id="m5"></a>
### M5 · Column of base

![M5 Column of base](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

A column of $0.05$ M NaOH, $50$ cm long, $1$ cm diameter, has $5.55\times10^3\ \Omega$. Find $\kappa$ and $\Lambda_m$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- length, diameter, $R$ → $G^*=\dfrac lA$

**2. Which idea, and why?** The column is the cell.

**3. My strategy.** Area, $\kappa$, $\Lambda_m$.

📖 **Not clear yet? Read:** [Lesson 5: How well does water conduct?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $A=\pi r^2=0.785\ \mathrm{cm^2}$.

**Step 1.** $\kappa=\dfrac{50}{5550\cdot0.785}=0.01148$ S/cm.

**Step 2.** $\dfrac{1000\cdot0.01148}{0.05}$.

**✅ Answer.** $0.0115$ S/cm; $230\ \mathrm{S\thinspace cm^2\thinspace mol^{-1}}$

**🔍 Does it make sense?** $\dfrac{50}{0.785}=63.7$; $\dfrac{63.7}{5550}=0.0115$. ✓

**🩺 Where students slip.** Taking the diameter as radius.

</details>

---

<a id="m6"></a>
### M6 · Straight line of KCl

![M6 Straight line of KCl](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

$\Lambda_m$ of KCl: $147.0$ at $C=0.0009$ M, $141.0$ at $C=0.0064$ M. Find $\Lambda_m^\circ$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- two values of a strong salt → straight line

**2. Which idea, and why?** The line is against $\sqrt C$.

**3. My strategy.** Roots, slope, go to $C=0$.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $\Lambda_m=\Lambda^\circ-A\sqrt C$.

**Step 1.** $\sqrt C=0.03$ and $0.08$: $A=\dfrac{6.0}{0.05}=120$.

**Step 2.** $147.0+3.6$.

**✅ Answer.** $150.6\ \mathrm{S\thinspace cm^2\thinspace mol^{-1}}$

**🔍 Does it make sense?** $150.6-120\cdot0.08=141.0$. ✓

**🩺 Where students slip.** Drawing the line against $C$.

</details>

---

<a id="m7"></a>
### M7 · Silver chloride in water

![M7 Silver chloride in water](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

A saturated AgCl solution has $\kappa=3.41\times10^{-6}$, the water alone $1.60\times10^{-6}$ S/cm. $\Lambda^\circ(\mathrm{AgCl})=138.3$. Find $s$ and $K_{sp}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- nearly insoluble → $\Lambda_m\approx\Lambda^\circ$

**2. Which idea, and why?** The solution is extremely dilute.

**3. My strategy.** Subtract the water, solve for $C=s$, square.

📖 **Not clear yet? Read:** [Lesson 7: A conductivity meter as a detective](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Take the water away.

**Step 1.** $s=\dfrac{1000\cdot1.81\times10^{-6}}{138.3}=1.31\times10^{-5}$ M.

**✅ Answer.** $1.31\times10^{-5}$ M; $1.7\times10^{-10}$

**🔍 Does it make sense?** $(1.31\times10^{-5})^2=1.7\times10^{-10}$. ✓

**🩺 Where students slip.** Using $3.41$: the water itself conducts almost as much.

</details>

---

<a id="m8"></a>
### M8 · Three cells in series

![M8 Three cells in series](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

The same current flows through $\mathrm{ZnSO_4}$, $\mathrm{AgNO_3}$ and $\mathrm{CuSO_4}$. $1.45$ g Ag are deposited at $1.5$ A. Find the time and the masses of Cu and Zn ($M$: $108$, $63.5$, $65.4$).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "same current" → same mol electrons

**2. Which idea, and why?** In series nothing is lost.

**3. My strategy.** Electrons from Ag, time, half as many mol Cu and Zn.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Moles of electrons.

**Step 1.** $\dfrac{1.45}{108}=0.01343$ mol: $1296$ C.

**Step 2.** $t=\dfrac{1296}{1.5}$. Cu: $\dfrac{0.01343}2\cdot63.5$.

**✅ Answer.** $864$ s; Cu $0.426$ g; Zn $0.439$ g

**🔍 Does it make sense?** $0.006713\cdot65.4=0.439$. ✓

**🩺 Where students slip.** Equal masses, or equal moles for all three.

</details>

---

<a id="m9"></a>
### M9 · Nickel and efficiency

![M9 Nickel and efficiency](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

$5$ A flow for $20$ minutes through $\mathrm{Ni(NO_3)_2}$ ($M=58.7$). How much Ni at $100\%$ and at $80\%$ current efficiency?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "current efficiency" → only a part of the charge works

**2. Which idea, and why?** The rest makes another product.

**3. My strategy.** Full mass, then $80\%$ of it.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** The rest of the current makes $\mathrm{H_2}$.

**Step 1.** Charge: $5\cdot1200=6000$ C $=0.0622$ mol electrons.

**Step 2.** $\mathrm{Ni^{2+}}$ needs two: $0.0311$ mol.

**Step 3.** $0.0311\cdot58.7=1.825$ g.

**Step 4.** $80\%$ of the charge works: $0.8\cdot1.825=1.46$ g.

**✅ Answer.** $1.825$ g; $1.46$ g

**🔍 Does it make sense?** $1.825\cdot0.8=1.46$. ✓

**🩺 Where students slip.** Multiplying the time by $0.8$ and the charge again.

</details>

---

<a id="m10"></a>
### M10 · pH after electrolysis

![M10 pH after electrolysis](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

$500$ mL NaCl solution are electrolysed (Pt) with $0.965$ A for $500$ s. Find the pH at the end (no loss).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- NaCl solution, pH → $\mathrm{OH^-}$ at the cathode

**2. Which idea, and why?** $\mathrm{Cl_2}$ at the anode does not change pH.

**3. My strategy.** Mol electrons = mol $\mathrm{OH^-}$, by the volume, pOH.

📖 **Not clear yet? Read:** [Lesson 9: Who comes first at the electrode?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $\mathrm{2H_2O+2e^-\to H_2+2OH^-}$.

**Step 1.** $482.5$ C $=5\times10^{-3}$ mol electrons $=5\times10^{-3}$ mol $\mathrm{OH^-}$.

**Step 2.** $0.01$ M.

**✅ Answer.** $12$

**🔍 Does it make sense?** $\dfrac{0.005}{0.5}=0.01$: $14-2=12$. ✓

**🩺 Where students slip.** Thinking of $\mathrm{H^+}$ from water at the anode. There chlorine forms.

</details>

---

<a id="m11"></a>
### M11 · Hydrogen fuel cell

![M11 Hydrogen fuel cell](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{H_2+\frac12O_2\to H_2O(l)}$: $\Delta G^\circ=-237.2$, $\Delta H^\circ=-285.8$ kJ/mol. Find $E^\circ$ and the best efficiency.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $\Delta G$ and $\Delta H$ → work and heat

**2. Which idea, and why?** The cell can use only $\Delta G$.

**3. My strategy.** $E^\circ$ with $n=2$; ratio.

📖 **Not clear yet? Read:** [Lesson 10: Batteries: reactions in a box](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** $n=2$.

**Step 1.** $\mathrm{H_2}$ gives two electrons: $n=2$ for one mol water.

**Step 2.** $E^\circ=\dfrac{-\Delta G^\circ}{nF}=\dfrac{237200}{193000}=1.23$ V.

**Step 3.** At best $\Delta G$ of the heat $\Delta H$ becomes work: $\dfrac{237.2}{285.8}=0.83$.

**✅ Answer.** $1.23$ V; $83\%$

**🔍 Does it make sense?** $1.23\cdot193=237$. ✓

**🩺 Where students slip.** $n=4$ with $\Delta G$ for one mole of water.

</details>

---

<a id="m12"></a>
### M12 · Only the concentration differs

![M12 Only the concentration differs](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{Zn\thinspace |\thinspace Zn^{2+}(0.001\thinspace M)\thinspace ||\thinspace Zn^{2+}(0.1\thinspace M)\thinspace |\thinspace Zn}$. Find $E$. What happens at the end?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- Zn on both sides → concentration cell

**2. Which idea, and why?** Nature wants equal concentrations.

**3. My strategy.** $E^\circ=0$, concentrated over dilute, $n=2$.

📖 **Not clear yet? Read:** [Lesson 12: The same metal twice: concentration cells](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $E^\circ=0$.

**Step 1.** Same metal on both sides: $E^\circ=0$.

**Step 2.** The dilute side is the anode: $E=\dfrac{0.0591}2\log\dfrac{0.1}{0.001}=\dfrac{0.0591}2\cdot2=0.059$ V.

**Step 3.** Zn dissolves on the dilute side and is deposited on the other, until both are equal: then $E=0$.

**✅ Answer.** $0.059$ V; both sides become equally concentrated

**🔍 Does it make sense?** $\log100=2$. ✓

**🩺 Where students slip.** Putting the ratio upside down and getting a negative value.

</details>

---

<a id="m13"></a>
### M13 · Solubility from a cell

![M13 Solubility from a cell](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$E^\circ(\mathrm{AgI/Ag})=-0.152$ V, $E^\circ(\mathrm{Ag^+/Ag})=0.80$ V. Find $K_{sp}$ of AgI.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- two potentials of silver → Nernst for the free ion

**2. Which idea, and why?** At $1$ M iodide $[\mathrm{Ag^+}]=K_{sp}$.

**3. My strategy.** Difference of the potentials → $\log K_{sp}$.

📖 **Not clear yet? Read:** [Lesson 12: The same metal twice: concentration cells](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $E^\circ(\mathrm{salt})=E^\circ+0.0591\log K_{sp}$.

**Step 1.** $\mathrm{AgI+e^-\to Ag+I^-}$ is $\mathrm{Ag^++e^-\to Ag}$ with the tiny $[\mathrm{Ag^+}]=K_{sp}$ at $1$ M $\mathrm{I^-}$.

**Step 2.** $-0.152=0.80+0.0591\log K_{sp}$.

**Step 3.** $\log K_{sp}=\dfrac{-0.952}{0.0591}=-16.1$: $K_{sp}=7.8\times10^{-17}$.

**✅ Answer.** $7.8\times10^{-17}$

**🔍 Does it make sense?** $0.0591\cdot16.1=0.95$. ✓

**🩺 Where students slip.** Dividing by $2$. Only one electron.

</details>

---

<a id="m14"></a>
### M14 · Copper in two steps

![M14 Copper in two steps](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

$E^\circ(\mathrm{Cu^{2+}/Cu})=0.34$, $E^\circ(\mathrm{Cu^{2+}/Cu^+})=0.15$ V. Find $E^\circ(\mathrm{Cu^+/Cu})$. Is $\mathrm{Cu^+}$ stable in water?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- three forms of copper → add $nE^\circ$

**2. Which idea, and why?** Energies add, voltages do not.

**3. My strategy.** Two electrons at once = one + one; then compare.

📖 **Not clear yet? Read:** [Lesson 13: Adding potentials, and heat](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Add $nE^\circ$.

**Step 1.** $2\cdot0.34=0.15+x$: $x=0.53$ V.

**Step 2.** $0.53\gt0.15$: it disproportionates.

**✅ Answer.** $0.53$ V; no

**🔍 Does it make sense?** $0.15+0.53=0.68=2\cdot0.34$. ✓

**🩺 Where students slip.** $0.34-0.15=0.19$.

</details>

---

<a id="m15"></a>
### M15 · Warmer cell

![M15 Warmer cell](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{Zn+2AgCl\to ZnCl_2+2Ag}$: $E^\circ=1.015$ V at $298$ K, $\dfrac{dE^\circ}{dT}=-4.92\times10^{-4}$ V/K. Find $\Delta G^\circ$, $\Delta S^\circ$, $\Delta H^\circ$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- $\dfrac{dE}{dT}$ → $\Delta S$

**2. Which idea, and why?** $\Delta G$ changes with $T$ by $-\Delta S$.

**3. My strategy.** Three formulas, all in joule first.

📖 **Not clear yet? Read:** [Lesson 13: Adding potentials, and heat](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $n=2$.

**Step 1.** $-195.9$ kJ. $193000\cdot(-4.92\times10^{-4})=-95.0$ J/K.

**Step 2.** $\Delta H=\Delta G+T\Delta S=-195.9-28.3$.

**✅ Answer.** $-195.9$ kJ; $-95.0$ J/K; $-224.2$ kJ

**🔍 Does it make sense?** $298\cdot95.0=28300$. ✓

**🩺 Where students slip.** Mixing J and kJ.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · A cell with four partners

![A1 A cell with four partners](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\mathrm{2Fe+O_2+4H^+\to2Fe^{2+}+2H_2O}$, $E^\circ=1.67$ V. $[\mathrm{Fe^{2+}}]=10^{-3}$ M, $p(\mathrm{O_2})=0.1$ atm, pH $3$. Find $E$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Iron rusts as a cell, with four things in $Q$.

**2. What do the words tell me?**

- $[\mathrm{Fe^{2+}}]$, $p$, pH → Nernst with powers

**3. What do I want, and what is my plan?**

- I want: $E$.
- **My strategy:** $n$ from the equation, $Q$, $\log$.

**4. Which idea, and why?** Every number in the equation becomes a **power**.

📖 **Not clear yet? Read:** [Lesson 3: Nernst: concentrations count](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $n=4$; $Q$ with all powers.

**Step 1.** $Q=\dfrac{(10^{-3})^2}{0.1\cdot(10^{-3})^4}=10^7$.

**Step 2.** $1.67-\dfrac{0.0591}4\cdot7$.

**✅ Answer.** $1.57$ V

**🔍 Does it make sense?** $-6+1+12=7$. ✓

**🩺 Where students slip.** $n=2$, or $[\mathrm{H^+}]$ without the fourth power.

</details>

---

<a id="a2"></a>
### A2 · Two acids against each other

![A2 Two acids against each other](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\mathrm{Pt\thinspace |\thinspace H_2(1\thinspace bar)\thinspace |\thinspace HA(0.1\thinspace M)\thinspace ||\thinspace HCl(0.1\thinspace M)\thinspace |\thinspace H_2(1\thinspace bar)\thinspace |\thinspace Pt}$ shows $0.118$ V. Find $K_a$ of HA.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A weak and a strong acid stand against each other.

**2. What do the words tell me?**

- hydrogen on both sides → only pH differs

**3. What do I want, and what is my plan?**

- I want: $K_a$.
- **My strategy:** Voltage → pH of HA → $[\mathrm{H^+}]$ → $K_a$.

**4. Which idea, and why?** $0.0591$ V is **one** pH step.

📖 **Not clear yet? Read:** [Lesson 12: The same metal twice: concentration cells](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** The voltage gives the pH difference.

**Step 1.** $\mathrm{pH_{anode}}=1+\dfrac{0.118}{0.0591}=3$.

**Step 2.** $K_a=\dfrac{(10^{-3})^2}{0.1}$.

**✅ Answer.** $1.0\times10^{-5}$

**🔍 Does it make sense?** $\dfrac{10^{-6}}{0.1}=10^{-5}$. ✓

**🩺 Where students slip.** Taking the pH of HA as $1$.

</details>

---

<a id="a3"></a>
### A3 · Which are true?

![A3 Which are true?](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $E^\circ$: $\mathrm{MnO_4^-/Mn^{2+}}$ $1.51$, $\mathrm{Cr_2O_7^{2-}/Cr^{3+}}$ $1.33$, $\mathrm{Fe^{3+}/Fe^{2+}}$ $0.77$, $\mathrm{Cl_2/Cl^-}$ $1.36$ V. (A) $\mathrm{MnO_4^-}$ can be used with HCl for titrating $\mathrm{Fe^{2+}}$ (B) $\mathrm{Cr_2O_7^{2-}}$ can be used with HCl (C) $\mathrm{Cl_2}$ oxidises $\mathrm{Fe^{2+}}$ (D) $\mathrm{Fe^{3+}}$ oxidises $\mathrm{Cl^-}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** The acid itself may be attacked by the oxidiser.

**2. What do the words tell me?**

- "with HCl" → chloride is there

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** Compare each pair of potentials.

**4. Which idea, and why?** The higher one **takes** the electrons of the lower one.

📖 **Not clear yet? Read:** [Lesson 2: The ladder of potentials](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Does the oxidiser attack $\mathrm{Cl^-}$?

**Step 1.** A: $1.51\gt1.36$: chlorine forms, wrong values. B: $1.33\lt1.36$: safe.

**Step 2.** C: $1.36\gt0.77$.

**✅ Answer.** **B, C**

**🔍 Does it make sense?** $0.77-1.36\lt0$: D is wrong. ✓

**🩺 Where students slip.** A: the acid also takes part. Use $\mathrm{H_2SO_4}$.

</details>

---

<a id="a4"></a>
### A4 · Kohlrausch with calcium

![A4 Kohlrausch with calcium](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\Lambda^\circ$: $\mathrm{Ba(OH)_2}$ $523$, HCl $426$, $\mathrm{BaCl_2}$ $280$ (in $\mathrm{S\thinspace cm^2\thinspace mol^{-1}}$). (a) Find $\Lambda^\circ(\mathrm{H_2O})$. (b) Pure water: $\kappa=5.5\times10^{-8}$ S/cm. Find $[\mathrm{H^+}]$ and $K_w$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Even pure water has a few ions.

**2. What do the words tell me?**

- three strong ones → equation that gives water

**3. What do I want, and what is my plan?**

- I want: $\Lambda^\circ$, $[\mathrm{H^+}]$, $K_w$.
- **My strategy:** Combine, halve, then $C=\dfrac{1000\kappa}\Lambda$.

**4. Which idea, and why?** $\mathrm{Ba(OH)_2}$ carries **two** $\mathrm{OH^-}$.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $\mathrm{Ba(OH)_2+2HCl-BaCl_2}$ gives two waters.

**Step 1.** (a) $\dfrac{523+852-280}2$.

**Step 2.** (b) $\dfrac{1000\cdot5.5\times10^{-8}}{547.5}$.

**✅ Answer.** (a) $547.5$ (b) $1.0\times10^{-7}$ M; $1.0\times10^{-14}$

**🔍 Does it make sense?** $\dfrac{1095}2=547.5$; $\dfrac{5.5\times10^{-5}}{547.5}=1.0\times10^{-7}$. ✓

**🩺 Where students slip.** Forgetting to divide by $2$.

</details>

---

<a id="a5"></a>
### A5 · Alloy on the cathode

![A5 Alloy on the cathode](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A current of $3.7$ A for $6$ h deposits a layer of Ni on both sides of a square plate with $10$ cm edge ($M=58.7$, density $8.9\ \mathrm{g/cm^3}$). How thick is the layer?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A metal skin grows on a plate.

**2. What do the words tell me?**

- "both sides" → double area

**3. What do I want, and what is my plan?**

- I want: Thickness.
- **My strategy:** Charge → mol → mass → volume → by the area.

**4. Which idea, and why?** Volume = area × thickness.

📖 **Not clear yet? Read:** [Lesson 8: Counting electrons: Faraday](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Mass, volume, divided by the area $200\ \mathrm{cm^2}$.

**Step 1.** $79920$ C: $0.414$ mol: $24.3$ g: $2.73\ \mathrm{cm^3}$.

**✅ Answer.** $0.0137$ cm $=0.14$ mm

**🔍 Does it make sense?** $\dfrac{2.73}{200}=0.0137$. ✓

**🩺 Where students slip.** Only one side.

</details>

---

<a id="a6"></a>
### A6 · Equation written differently

![A6 Equation written differently](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $\mathrm{Zn+Cu^{2+}\to Zn^{2+}+Cu}$ has $E^\circ$, $\Delta G^\circ$, $K$. For $\mathrm{2Zn+2Cu^{2+}\to2Zn^{2+}+2Cu}$: (A) $E^\circ$ is the same (B) $\Delta G^\circ$ doubles (C) $K$ becomes $K^2$ (D) $\log K$ stays the same.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** The same reaction is written with double numbers.

**2. What do the words tell me?**

- "for the doubled equation" → what depends on $n$?

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** One formula for each quantity.

**4. Which idea, and why?** $E^\circ$ is **per charge**, the others per equation.

📖 **Not clear yet? Read:** [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $n$ doubles.

**Step 1.** The voltage is energy **per charge**: it does not depend on how much reacts: (A).

**Step 2.** $\Delta G^\circ=-nFE^\circ$: $n$ doubles, so $\Delta G^\circ$ doubles: (B).

**Step 3.** $\log K=\dfrac{nE^\circ}{0.0591}$ doubles, so $K$ becomes $K^2$: (C) is right, (D) is wrong.

**✅ Answer.** **A, B, C**

**🔍 Does it make sense?** $(10^{37})^2=10^{74}$. ✓

**🩺 Where students slip.** Doubling $E^\circ$.

</details>

---

<a id="a7"></a>
### A7 · Matching: products

![A7 Matching: products](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Products at the anode (Pt) of (P) dilute $\mathrm{H_2SO_4}$ (Q) $50\%$ $\mathrm{H_2SO_4}$ (R) concentrated NaCl solution (S) $\mathrm{CH_3COONa}$ solution — with (1) $\mathrm{Cl_2}$ (2) $\mathrm{O_2}$ (3) $\mathrm{S_2O_8^{2-}}$ (4) $\mathrm{C_2H_6}$ and $\mathrm{CO_2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** At the anode several ions want to give electrons.

**2. What do the words tell me?**

- strength of the solution → who is there in large numbers?

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** For each: name the ions, choose the one that gives.

**4. Which idea, and why?** Concentration can **change** the winner.

📖 **Not clear yet? Read:** [Lesson 9: Who comes first at the electrode?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** S is the Kolbe reaction.

**Step 1.** $\mathrm{2CH_3COO^-\to C_2H_6+2CO_2+2e^-}$.

**✅ Answer.** **P→2, Q→3, R→1, S→4**

**🔍 Does it make sense?** P and Q: same acid, other product. ✓

**🩺 Where students slip.** Writing $\mathrm{O_2}$ for all of them.

</details>

---

<a id="a8"></a>
### A8 · Mixing two solutions

![A8 Mixing two solutions](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Passage)* A cell ($G^*=1.0\ \mathrm{cm^{-1}}$) shows $R=50\ \Omega$ for solution X ($0.1$ M KCl) and $100\ \Omega$ for solution Y ($0.1$ M NaZ). Equal volumes are mixed; $\Lambda_m$ of each salt shall not change. (1) $\kappa$ of X and Y (2) $\kappa$ of the mixture (3) its resistance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Two solutions are mixed; all ions go on conducting.

**2. What do the words tell me?**

- "equal volumes" → every concentration is halved

**3. What do I want, and what is my plan?**

- I want: $\kappa$ and $R$.
- **My strategy:** $\kappa$ of each, half, add, back to $R$.

**4. Which idea, and why?** **Conductivities** add, resistances do not.

📖 **Not clear yet? Read:** [Lesson 5: How well does water conduct?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Conductivities are proportional to $C$ and add.

**Step 1.** $0.02$ and $0.01$ S/cm. Each halved: $0.01+0.005$.

**✅ Answer.** (1) $0.02$; $0.01$ S/cm (2) $0.015$ S/cm (3) $66.7\ \Omega$

**🔍 Does it make sense?** $\dfrac1{0.015}=66.7$. ✓

**🩺 Where students slip.** Taking the mean of the resistances, $75\ \Omega$.

</details>

---

<a id="a9"></a>
### A9 · Weak acid at two dilutions

![A9 Weak acid at two dilutions](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A weak acid has $\Lambda_m=10$ at $0.04$ M and $\Lambda^\circ=400$. Find $\Lambda_m$ at $0.0025$ M ($\alpha$ small).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Dilution sets more of a weak acid free.

**2. What do the words tell me?**

- weak, two concentrations → $K_a$ stays

**3. What do I want, and what is my plan?**

- I want: New $\Lambda_m$.
- **My strategy:** $C\alpha^2$ equal, factor for $\alpha$, same factor for $\Lambda_m$.

**4. Which idea, and why?** $\Lambda_m\propto\alpha$.

📖 **Not clear yet? Read:** [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $K_a=C\alpha^2$ stays.

**Step 1.** $\alpha$ is proportional to $\frac1{\sqrt C}$: factor $\sqrt{16}=4$.

**✅ Answer.** $40\ \mathrm{S\thinspace cm^2\thinspace mol^{-1}}$ ($\alpha=0.1$)

**🔍 Does it make sense?** $0.04\cdot0.025^2=0.0025\cdot0.1^2$. ✓

**🩺 Where students slip.** Using $\Lambda=\Lambda^\circ-A\sqrt C$ for a weak acid.

</details>

---

<a id="a10"></a>
### A10 · Rust

![A10 Rust](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* An iron plate with a drop of salt water: (A) iron dissolves under the middle of the drop (B) $\mathrm{O_2}$ is reduced at the edge (C) a zinc nail in contact would dissolve instead (D) a copper nail in contact would protect the iron.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A drop of water is a small battery on iron.

**2. What do the words tell me?**

- "middle", "edge" → oxygen

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** Find anode and cathode; then compare Zn and Cu with Fe.

**4. Which idea, and why?** Where oxygen is, electrons are **taken**.

📖 **Not clear yet? Read:** [Lesson 11: Rust, and how to stop it](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Where is much oxygen, where little?

**Step 1.** Cu is nobler: iron becomes the anode even more.

**✅ Answer.** **A, B, C**

**🔍 Does it make sense?** Zn is less noble than Fe, Cu is nobler. ✓

**🩺 Where students slip.** Every metal contact protects.

</details>

---

<a id="a11"></a>
### A11 · Silver complex

![A11 Silver complex](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\mathrm{Ag\thinspace |\thinspace Ag^+}$ (with ammonia: $0.01$ M $\mathrm{[Ag(NH_3)_2]^+}$, $1$ M $\mathrm{NH_3}$) $\mathrm{||\thinspace Ag^+(0.01\thinspace M)\thinspace |\thinspace Ag}$ shows $0.43$ V. Find the formation constant of the complex.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Same metal on both sides. Which concentration is really unknown?

📖 **Not clear yet? Read:** [Lesson 12: The same metal twice: concentration cells](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Nernst → free silver ion → $K_f$.

> **Key idea.** Concentration cell with tiny $[\mathrm{Ag^+}]$ on the left.

**Step 1.** $\log\dfrac{0.01}{x}=\dfrac{0.43}{0.0591}=7.28$: $x=5.3\times10^{-10}$.

**Step 2.** $K_f=\dfrac{0.01}{x\cdot1^2}$.

**✅ Answer.** $1.9\times10^7$

**🔍 Does it make sense?** $\dfrac{0.01}{5.3\times10^{-10}}=1.9\times10^7$. ✓

**🩺 Where students slip.** Taking $0.01$ M for the free silver ion.

</details>

---

<a id="a12"></a>
### A12 · Manganese steps

![A12 Manganese steps](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $E^\circ$ in acid: $\mathrm{MnO_4^-/Mn^{2+}}$ $1.51$ V, $\mathrm{MnO_2/Mn^{2+}}$ $1.23$ V. Find $E^\circ(\mathrm{MnO_4^-/MnO_2})$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Which quantity may be added, $E^\circ$ or $nE^\circ$?

📖 **Not clear yet? Read:** [Lesson 13: Adding potentials, and heat](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $nE^\circ$ of the whole = sum of the steps.

> **Key idea.** $5=3+2$ electrons.

**Step 1.** $+7\to+2$: $5$ electrons. In two steps: $+7\to+4$ ($3$) and $+4\to+2$ ($2$).

**Step 2.** Energies add: $5\cdot1.51=3x+2\cdot1.23$.

**Step 3.** $3x=7.55-2.46=5.09$: $x=1.70$ V.

**✅ Answer.** $1.70$ V

**🔍 Does it make sense?** $\dfrac{5.09}3=1.70$. ✓

**🩺 Where students slip.** $1.51-1.23$.

</details>

---

<a id="a13"></a>
### A13 · Cell and temperature

![A13 Cell and temperature](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $\frac{dE^\circ}{dT}\gt0$ for a cell with $E^\circ\gt0$. Then (A) $\Delta S^\circ\gt0$ (B) $K$ always grows with $T$ (C) electrical work can be larger than $|\Delta H^\circ|$ (D) the cell cools its surroundings while it works slowly.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Which of the quantities follows $\Delta S$, which one $\Delta H$?

📖 **Not clear yet? Read:** [Lesson 13: Adding potentials, and heat](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $\Delta S$ from the slope; then $\Delta G=\Delta H-T\Delta S$; $K$ separately.

> **Key idea.** $\Delta G=\Delta H-T\Delta S$; $K$ follows $\Delta H$.

**Step 1.** A: $nF\frac{dE}{dT}$. C and D: $T\Delta S\gt0$ is taken from outside.

**Step 2.** B: depends on the sign of $\Delta H$.

**✅ Answer.** **A, C, D**

**🔍 Does it make sense?** Exothermic cell: $K$ falls with $T$ although $E$ rises. ✓

**🩺 Where students slip.** B: $\log K=\frac{nE^\circ F}{2.303RT}$ has $T$ below, too.

</details>

---

<a id="a14"></a>
### A14 · Conductivity curve

![A14 Conductivity curve](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $100$ mL of $0.01$ M HCl are titrated with $0.1$ M NaOH (volume change neglected). $\lambda$: $\mathrm{H^+}$ $350$, $\mathrm{Cl^-}$ $76$, $\mathrm{Na^+}$ $50$, $\mathrm{OH^-}$ $200$. Find $\kappa$ at the start, at the end point and after twice the needed base.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Which ions are in the glass at each of the three moments?

📖 **Not clear yet? Read:** [Lesson 7: A conductivity meter as a detective](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** List ions and concentrations, sum $\lambda C$.

> **Key idea.** $\kappa=\dfrac{\sum\lambda C}{1000}$.

**Step 1.** Start: $\dfrac{0.01\cdot426}{1000}$. End point: $\dfrac{0.01\cdot126}{1000}$.

**Step 2.** Double: $\mathrm{Na^+}$ $0.02$, $\mathrm{Cl^-}$ $0.01$, $\mathrm{OH^-}$ $0.01$: $\dfrac{1.0+0.76+2.0}{1000}$.

**✅ Answer.** $4.26$; $1.26$; $3.76\times10^{-3}$ S/cm

**🔍 Does it make sense?** $1.0+0.76+2.0=3.76$. ✓

**🩺 Where students slip.** Expecting the largest value at the end point.

</details>

---

<a id="a15"></a>
### A15 · Breathing on the space station

![A15 Breathing on the space station](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A person needs $0.84$ kg $\mathrm{O_2}$ per day. It is made by electrolysis of water at $2.0$ V. (a) Which current is needed all day long? (b) Which power? (c) How much water is used per day? (d) A hydrogen fuel cell at $0.80$ V gives back which part of the energy?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Start with the moles of oxygen. How many electrons for each?

📖 **Not clear yet? Read:** [Lesson 10: Batteries: reactions in a box](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** kg → mol → charge → current → power; water by the equation; same charge back.

> **Key idea.** $4$ electrons per $\mathrm{O_2}$.

**Step 1.** $26.25$ mol $\mathrm{O_2}$: $1.013\times10^7$ C in $86400$ s.

**Step 2.** $52.5$ mol water. Same charge: $\dfrac{0.80}{2.0}$.

**✅ Answer.** (a) $117$ A (b) $235$ W (c) $0.95$ kg (d) $40\%$

**🔍 Does it make sense?** $\dfrac{1.013\times10^7}{86400}=117$; $52.5\cdot0.018=0.945$. ✓

**🩺 Where students slip.** Two electrons per $\mathrm{O_2}$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
