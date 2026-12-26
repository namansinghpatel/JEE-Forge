# Thermodynamics (Chemistry) — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Growing into nothing · [JM2](#jm2) The account of a system · [JM3](#jm3) Straight into the air · [JM4](#jm4) One proton or two · [JM5](#jm5) When does it start to run? · [JM6](#jm6) Watch the kilo · [JM7](#jm7) Steam needs room · [JM8](#jm8) Formation from burning · [JM9](#jm9) Break and build · [JM10](#jm10) Expanding makes cold

**🟥 JEE Advanced** — [JA1](#ja1) When is this formula allowed? · [JA2](#ja2) Only the temperature counts · [JA3](#ja3) Four processes, four signs · [JA4](#ja4) Burning mercury in a bomb · [JA5](#ja5) Cooling, then growing · [JA6](#ja6) Same work, two ways · [JA7](#ja7) Which drawing is right? · [JA8](#ja8) Balance at two temperatures · [JA9](#ja9) Two temperatures in a flask · [JA10](#ja10) Two forms of one solid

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
| into vacuum | $w=0$ |
| bomb, fixed volume | $q=\Delta U$ |
| open to the air | $q=\Delta H$ |
| isothermal, ideal gas | $\Delta U=\Delta H=0$ |
| adiabatic | $q=0$, $\ \Delta U=w$ |
| reversible | $p_{ext}=p$ |
| equilibrium | $\Delta G=0$, curve is flat |
| gas forms / disappears | $\Delta n_{gas}$ positive / negative |

First ask: **what stays constant** ($T$, $V$, $p$, or no heat)? This decides which formula is allowed. Then write the signs from the view of the system.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Growing into nothing

`JEE Main 2020 · 4 September, Shift 2` · single correct · ★☆☆

![JM1 Growing into nothing](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

Five moles of an ideal gas (1 bar, $298$ K) expand into vacuum to twice the volume. The work done is

- **(A)** zero
- **(B)** $-RT\ln\dfrac{V_2}{V_1}$
- **(C)** $C_V(T_2-T_1)$
- **(D)** $-RT(V_2-V_1)$

**What it tests:** Nobody pushes back.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** A gas does work only if it has to push something away. In a vacuum there is nothing.

**2. What do the words tell me?**

- into vacuum → $p_{ext}=0$
- twice the volume → not needed

**3. What do I want, and what is equal to what?**

- I want: $w$.
- **My strategy:** **Work = outer pressure × change of volume.**

**4. Which concept, and why?**

- $w=-p_{ext}\thinspace \Delta V$: The **outer** pressure counts.

📖 **Not clear yet? Read:** [Lesson 2: Work: pushing the air away](./00-learn.md#2-work-pushing-the-air-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Work = outer pressure × change of volume.**

**Step 1.** Work:

$$w=-\underbrace{0}_{\text{vacuum}}\cdot\Delta V=0$$

**✅ Answer.** (A) zero

**🔍 Does it make sense?** For an ideal gas the temperature stays as well: $\Delta U=0$, $q=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using $-nRT\ln\frac{V_2}{V_1}$: this is only for the slow, reversible way.
- **Remember:** Free expansion: $w=0$.

</details>

---

<a id="jm2"></a>
### JM2 · The account of a system

`JEE Main 2021 · 25 July, Shift 2` · numerical value · ★☆☆

![JM2 The account of a system](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A system does $200$ J of work and takes in $150$ J of heat. How large is the change of its internal energy (size, in J)?

**What it tests:** In and out.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Internal energy is like money in an account. Heat comes in, work goes out.

**2. What do the words tell me?**

- does work → goes out: $w=-200$
- takes in heat → comes in: $q=+150$

**3. What do I want, and what is equal to what?**

- I want: $\Delta U$.
- **My strategy:** **Add both with their signs.**

**4. Which concept, and why?**

- $\Delta U=q+w$: First law, seen from the system: in is plus. $w=-p_{ext}\Delta V$: a growing gas gives work away.

📖 **Not clear yet? Read:** [Lesson 1: The account, seen from the system](./00-learn.md#1-the-account-seen-from-the-system)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Add both with their signs.**

**Step 1.** Account:

$$\Delta U=\underbrace{+150}_{\text{heat in}}\underbrace{-200}_{\text{work out}}=-50\ \mathrm J$$

**✅ Answer.** $50$ J

**🔍 Does it make sense?** More goes out than comes in: the energy falls ✓.

**🩺 Postmortem**

- **Where students slip:** Adding both: $350$.
- **Remember:** System does work: minus.

</details>

---

<a id="jm3"></a>
### JM3 · Straight into the air

`JEE Main 2021 · 25 July, Shift 1` · numerical value · ★☆☆

![JM3 Straight into the air](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A solid has the enthalpy of fusion $2.8$ kJ/mol and its liquid the enthalpy of vaporisation $98.2$ kJ/mol (both at $298$ K). Find the enthalpy of sublimation in kJ/mol.

**What it tests:** One jump or two steps.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Sublimation goes directly from solid to gas. The way over the liquid costs the same.

**2. What do the words tell me?**

- sublimation → solid → gas
- fusion, vaporisation → solid → liquid → gas

**3. What do I want, and what is equal to what?**

- I want: $\Delta H_{sub}$.
- **My strategy:** **Add the two steps.**

**4. Which concept, and why?**

- the way does not matter: Law of Hess: enthalpy is a function of state.

📖 **Not clear yet? Read:** [Lesson 6: Hess: the way does not matter](./00-learn.md#6-hess-the-way-does-not-matter)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Add the two steps.**

**Step 1.** Sum:

$$\underbrace{2.8}_{\text{melt}}+\underbrace{98.2}_{\text{evaporate}}=101\ \mathrm{kJ/mol}$$

**✅ Answer.** $101$

**🔍 Does it make sense?** Larger than each single step ✓.

**🩺 Postmortem**

- **Where students slip:** Subtracting the two.
- **Remember:** Hess: only start and goal count.

</details>

---

<a id="jm4"></a>
### JM4 · One proton or two

`JEE Main 2024 · 9 April, Shift 1` · numerical value · ★☆☆

![JM4 One proton or two](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

Equal volumes of $1$ M $\mathrm{HCl}$ and $1$ M $\mathrm{H_2SO_4}$ are neutralised with much NaOH. The heats are $x$ and $y$. Find $\frac yx$.

**What it tests:** Count the protons.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** In both cases the same reaction happens: a proton and a hydroxide make water. The heat depends only on how many.

**2. What do the words tell me?**

- $\mathrm{H_2SO_4}$ → two protons per molecule
- equal volumes, $1$ M → equal number of molecules
- much NaOH → all protons react

**3. What do I want, and what is equal to what?**

- I want: $\frac yx$.
- **My strategy:** **Ratio of the protons.**

**4. Which concept, and why?**

- $\mathrm{H^++OH^-\rightarrow H_2O}$: Always about $-57$ kJ per mol water, for strong acids and bases.

📖 **Not clear yet? Read:** [Lesson 5: Measuring heat](./00-learn.md#5-measuring-heat)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Ratio of the protons.**

**Step 1.** Ratio:

$$\dfrac yx=\dfrac{\underbrace{2}_{\text{sulphuric acid}}}{\underbrace{1}_{\text{hydrochloric acid}}}=2$$

**✅ Answer.** $2$

**🔍 Does it make sense?** Twice as much water, twice as much heat ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that a stronger acid gives more heat.
- **Remember:** Neutralisation: heat per mol of water.

</details>

---

<a id="jm5"></a>
### JM5 · When does it start to run?

`JEE Main 2025 · 4 April, Shift 1` · single correct · ★☆☆

![JM5 When does it start to run?](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

For a reversible reaction $\Delta H$ and $\Delta S$ are both positive. At the temperature $T_e$ it is in equilibrium. It runs by itself at

- **(A)** $T_e\gt T$
- **(B)** $T\gt T_e$
- **(C)** $T=T_e$
- **(D)** $T_e=5T$

**What it tests:** Heat helps disorder.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The reaction needs energy (bad), but it makes more disorder (good). The higher the temperature, the more the disorder counts.

**2. What do the words tell me?**

- both positive → enthalpy against, entropy for it
- equilibrium at $T_e$ → $\Delta H=T_e\Delta S$

**3. What do I want, and what is equal to what?**

- I want: The sign of $\Delta G$.
- **My strategy:** **$\Delta G$ must be negative.**

**4. Which concept, and why?**

- $\Delta G=\Delta H-T\Delta S$: Negative: runs by itself. Zero: balance.

📖 **Not clear yet? Read:** [Lesson 10: Gibbs: one number decides](./00-learn.md#10-gibbs-one-number-decides)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$\Delta G$ must be negative.**

**Step 1.** Condition:

$$\underbrace{\Delta H}_{\text{cost}}-\underbrace{T\Delta S}_{\text{gain}}\lt0\quad\Rightarrow\quad T\gt\dfrac{\Delta H}{\Delta S}=T_e$$

**✅ Answer.** (B) $T\gt T_e$

**🔍 Does it make sense?** Like melting ice: above $0\thinspace ^\circ\mathrm C$ it runs by itself ✓.

**🩺 Postmortem**

- **Where students slip:** Reading option (A) $T_e\gt T$ too quickly: it says the opposite.
- **Remember:** Both plus: hot. Both minus: cold.

</details>

---

<a id="jm6"></a>
### JM6 · Watch the kilo

`JEE Main 2025 · 23 January, Shift 1` · numerical value · ★☆☆

![JM6 Watch the kilo](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

For $\mathrm{N_2O_4\rightarrow2\thinspace NO_2}$ the enthalpy is $55.0$ kJ/mol and the entropy $175.0$ J/(K mol). Find $\Delta G^\circ$ at $25\thinspace ^\circ\mathrm C$ in J/mol.

**What it tests:** Joule and kilojoule.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Enthalpy is given in kilojoule, entropy in joule. Before subtracting both must have the same unit.

**2. What do the words tell me?**

- $55.0$ kJ → $55000$ J
- $25\thinspace ^\circ\mathrm C$ → $298$ K

**3. What do I want, and what is equal to what?**

- I want: $\Delta G^\circ$.
- **My strategy:** **Same unit, then subtract.**

**4. Which concept, and why?**

- $\Delta G=\Delta H-T\Delta S$: Negative: runs by itself. Zero: balance.

📖 **Not clear yet? Read:** [Lesson 10: Gibbs: one number decides](./00-learn.md#10-gibbs-one-number-decides)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Same unit, then subtract.**

**Step 1.** Difference:

$$\Delta G^\circ=\underbrace{55000}_{\text{enthalpy}}-\underbrace{298\cdot175}_{\text{temperature times entropy}}=55000-52150=2850\ \mathrm{J/mol}$$

**✅ Answer.** $2850$

**🔍 Does it make sense?** A little positive: at room temperature mostly $\mathrm{N_2O_4}$, but not only ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $55-298\cdot175$.
- **Remember:** $\Delta H$ in kJ, $\Delta S$ in J: convert.

</details>

---

<a id="jm7"></a>
### JM7 · Steam needs room

`JEE Main 2024 · 8 April, Shift 2` · numerical value · ★★☆

![JM7 Steam needs room](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The enthalpy of vaporisation of water is $+40.79$ kJ/mol ($1$ bar, $100\thinspace ^\circ\mathrm C$). Find the change of the internal energy in kJ/mol (nearest whole number, $R=8.3$ J/(K mol)).

**What it tests:** A part of the heat pushes the air away.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Steam needs much more room than water. To make this room, it must push the air away. This part of the heat does not stay in the water.

**2. What do the words tell me?**

- enthalpy → all the heat at constant pressure
- water to steam → $\Delta n_{gas}=1$
- $100\thinspace ^\circ\mathrm C$ → $373$ K

**3. What do I want, and what is equal to what?**

- I want: $\Delta U$.
- **My strategy:** **Take away the work of expansion $\Delta n\thinspace RT$.**

**4. Which concept, and why?**

- $\Delta H=\Delta U+\Delta n_{gas}\thinspace RT$: Only gases count. Enthalpy: heat at constant pressure.

📖 **Not clear yet? Read:** [Lesson 4: Enthalpy: heat at open air](./00-learn.md#4-enthalpy-heat-at-open-air)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Take away the work of expansion $\Delta n\thinspace RT$.**

**Step 1.** Difference:

$$\Delta U=\underbrace{40.79}_{\text{heat}}-\underbrace{1\cdot0.0083\cdot373}_{\text{work for the room}}=40.79-3.10=37.7$$

**✅ Answer.** $38$

**🔍 Does it make sense?** Smaller than the enthalpy ✓.

**🩺 Postmortem**

- **Where students slip:** Adding instead of subtracting, or using $8.3$ without changing into kJ.
- **Remember:** Gas forms: $\Delta U\lt\Delta H$.

</details>

---

<a id="jm8"></a>
### JM8 · Formation from burning

`JEE Main 2022 · 24 June, Shift 2` · single correct · ★★☆

![JM8 Formation from burning](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

Enthalpies of combustion (kJ/mol): $\mathrm{H_2}$ $-286$, graphite $-394$, ethane $-1560$. The enthalpy of formation of ethane is

- **(A)** $+54.0$ kJ/mol
- **(B)** $-68.0$ kJ/mol
- **(C)** $-86.0$ kJ/mol
- **(D)** $+97.0$ kJ/mol

**What it tests:** Burn it before or after.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Two ways lead to the same ashes: burn the elements directly, or make ethane first and burn this. Both ways give the same heat.

**2. What do the words tell me?**

- formation of ethane → $\mathrm{2\thinspace C+3\thinspace H_2\rightarrow C_2H_6}$
- combustion → the common goal: $\mathrm{CO_2}$ and water

**3. What do I want, and what is equal to what?**

- I want: $\Delta H_f$.
- **My strategy:** **Burning the start − burning the product.**

**4. Which concept, and why?**

- $\Delta H=\sum\Delta H_c(\text{start})-\sum\Delta H_c(\text{products})$: Turned round compared with the rule for formation enthalpies.

📖 **Not clear yet? Read:** [Lesson 6: Hess: the way does not matter](./00-learn.md#6-hess-the-way-does-not-matter)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Burning the start − burning the product.**

**Step 1.** Balance:

$$\Delta H_f=\underbrace{2(-394)+3(-286)}_{\text{elements}}-\underbrace{(-1560)}_{\text{ethane}}=-1646+1560=-86$$

**✅ Answer.** (C) $-86.0$ kJ/mol

**🔍 Does it make sense?** Ethane is a little more stable than its elements ✓.

**🩺 Postmortem**

- **Where students slip:** Products minus start: $+86$.
- **Remember:** With combustion values: start minus products.

</details>

---

<a id="jm9"></a>
### JM9 · Break and build

`JEE Main 2024 · 4 April, Shift 1` · numerical value · ★★☆

![JM9 Break and build](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

Ethene and hydrogen give ethane. Bond energies in kJ/mol: C–H $414$, C–C $347$, C=C $615$, H–H $435$. The enthalpy of the reaction is $-x$ kJ. Find $x$.

**What it tests:** Which bonds really change?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The four C–H bonds of ethene stay. We look only at the bonds that break and at the new ones.

**2. What do the words tell me?**

- break → one C=C, one H–H
- build → one C–C, two C–H

**3. What do I want, and what is equal to what?**

- I want: $\Delta H$.
- **My strategy:** **Broken minus built.**

**4. Which concept, and why?**

- $\Delta H=\sum(\text{broken})-\sum(\text{built})$: Breaking costs, building pays.

📖 **Not clear yet? Read:** [Lesson 7: Bonds: breaking costs, forming pays](./00-learn.md#7-bonds-breaking-costs-forming-pays)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Broken minus built.**

**Step 1.** Balance:

$$\Delta H=\underbrace{615+435}_{\text{broken}}-\underbrace{347+2\cdot414}_{\text{built}}=1050-1175=-125$$

**✅ Answer.** $x=125$

**🔍 Does it make sense?** Adding hydrogen to a double bond always sets heat free ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that of C=C one half remains: the whole bond is taken away and a new C–C is written.
- **Remember:** Broken minus built, not the other way.

</details>

---

<a id="jm10"></a>
### JM10 · Expanding makes cold

`JEE Main 2023 · 30 January, Shift 2` · numerical value · ★★☆

![JM10 Expanding makes cold](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal gas expands reversibly without heat from $27\thinspace ^\circ\mathrm C$. It does $3$ kJ of work. Find the final temperature in K. ($C_V=20$ J/(K mol))

**What it tests:** Who pays for the work?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** No heat comes in. So the gas pays for the work with its own internal energy and becomes cold.

**2. What do the words tell me?**

- without heat (adiabatic) → $q=0$, so $\Delta U=w$
- does $3$ kJ → $w=-3000$ J
- $C_V$ → energy for each kelvin

**3. What do I want, and what is equal to what?**

- I want: $T_2$.
- **My strategy:** **Work = loss of internal energy.**

**4. Which concept, and why?**

- $\Delta U=q+w$: First law, seen from the system: in is plus. $w=-p_{ext}\Delta V$: a growing gas gives work away.
- $\Delta U=nC_V\Delta T$: Ideal gas, every process.

📖 **Not clear yet? Read:** [Lesson 12: Without heat: slow and sudden](./00-learn.md#12-without-heat-slow-and-sudden)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Work = loss of internal energy.**

**Step 1.** Account:

$$\underbrace{-3000}_{\text{work}}=\underbrace{1\cdot20\thinspace (T_2-300)}_{\text{internal energy}}\quad\Rightarrow\quad T_2=150\ \mathrm K$$

**✅ Answer.** $150$ K

**🔍 Does it make sense?** Colder than before ✓.

**🩺 Postmortem**

- **Where students slip:** Heating instead of cooling: $450$ K.
- **Remember:** Adiabatic expansion: cold.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · When is this formula allowed?

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★☆

![JA1 When is this formula allowed?](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Work is $w=-\int p_{ext}\thinspace dV$. For a certain process it is $w=-\int\left(\dfrac{RT}{V-b}-\dfrac a{V^2}\right)dV$. This equation is applicable to a

- **(A)** system that satisfies the van der Waals equation.
- **(B)** process that is reversible and isothermal.
- **(C)** process that is reversible and adiabatic.
- **(D)** process that is irreversible and at constant pressure.

**What it tests:** Outer pressure = inner pressure.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** In the bracket stands the pressure of a real gas after van der Waals. It is the pressure **inside**. It may replace the outer pressure only if both are always equal.

**2. What do the words tell me?**

- bracket → $p$ of one mole of a van der Waals gas
- $p_{ext}$ replaced by $p$ → reversible process
- nothing said about $T$ → $T$ may change

**3. What do I want, and what is equal to what?**

- I want: The conditions.
- **My strategy:** **Which gas? Which kind of process?** Then go through the options.

**4. Which concept, and why?**

- reversible: $p_{ext}=p$: Always in balance.
- $p=\dfrac{RT}{V-b}-\dfrac a{V^2}$: Van der Waals, one mole.

📖 **Not clear yet? Read:** [Lesson 3: In one step or in many](./00-learn.md#3-in-one-step-or-in-many)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Which gas? Which kind of process?** Then go through the options.

**Step 1.** Compare:

$$\underbrace{p_{ext}}_{\text{definition}}=\underbrace{\dfrac{RT}{V-b}-\dfrac a{V^2}}_{\text{pressure of the gas}}\quad\Rightarrow\quad\text{reversible, van der Waals}$$

**(A) true.**

**Step 2.** Reversible and isothermal: allowed. **(B) true.** Reversible and adiabatic: allowed too, $T$ then changes under the integral. **(C) true.**

**Step 3.** Irreversible: outer and inner pressure are different. **(D) false.**

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** The formula does not say that $T$ is constant ✓.

**🩺 Postmortem**

- **Where students slip:** Ticking only (B), because one knows the formula from isothermal processes.
- **Remember:** Reversible is the condition, not isothermal.

</details>

---

<a id="ja2"></a>
### JA2 · Only the temperature counts

`JEE Advanced 2024 · Paper 1` · numerical value · ★☆☆

![JA2 Only the temperature counts](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Five moles of an ideal monoatomic gas go from $X$ over $Y$ to $Z$ (see the graph). Find the whole change of the enthalpy in J. ($C_V=12$ J/(K mol), $R=8.3$ J/(K mol))

**What it tests:** One of the two steps is free.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The enthalpy of an ideal gas depends only on the temperature. In the first step only the volume changes.

**2. What do the words tell me?**

- X to Y → temperature constant: $\Delta H=0$
- Y to Z → from $335$ to $415$ K
- $C_V$ given → needed: $C_p=C_V+R$

**3. What do I want, and what is equal to what?**

- I want: $\Delta H$.
- **My strategy:** **$nC_p\Delta T$, also at constant volume.**

**4. Which concept, and why?**

- $\Delta H=nC_p\thinspace \Delta T$: Ideal gas, every way.

📖 **Not clear yet? Read:** [Lesson 4: Enthalpy: heat at open air](./00-learn.md#4-enthalpy-heat-at-open-air)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **$nC_p\Delta T$, also at constant volume.**

**Step 1.** Enthalpy:

$$\Delta H=\underbrace{5}_{\text{mol}}\cdot\underbrace{(12+8.3)}_{\text{Cp}}\cdot\underbrace{(415-335)}_{\text{warmer}}=8120\ \mathrm J$$

**✅ Answer.** $8120$ J

**🔍 Does it make sense?** $5\cdot20.3\cdot80$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using $C_V$, because $Y\to Z$ is at constant volume: $4800$ J. This is $\Delta U$.
- **Remember:** $\Delta H$ always with $C_p$, $\Delta U$ always with $C_V$.

</details>

---

<a id="ja3"></a>
### JA3 · Four processes, four signs

`JEE Advanced 2026 · Paper 1` · matching list · ★★☆

![JA3 Four processes, four signs](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Match: P physisorption; Q diamond → graphite; R denaturation of a protein; S propene → cyclopropane, with (1) $\Delta H\gt0,\Delta S\gt0$; (2) $\Delta H\lt0,\Delta S\lt0$; (3) $\Delta H\lt0,\Delta S=0$; (4) $\Delta H\gt0,\Delta S\lt0$; (5) $\Delta H\lt0,\Delta S\gt0$.

- **(A)** P→2, Q→3, R→5, S→4
- **(B)** P→4, Q→3, R→5, S→1
- **(C)** P→2, Q→5, R→1, S→4
- **(D)** P→2, Q→5, R→1, S→3

**What it tests:** More order or less?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** For each process we ask two questions. Does it cost energy? Does it become less ordered?

**2. What do the words tell me?**

- physisorption → gas sticks to a surface: heat out, more order
- denaturation → folded protein opens: costs heat, less order
- ring from a chain → strained and stiff

**3. What do I want, and what is equal to what?**

- I want: Two signs each.
- **My strategy:** **Picture first, then the signs.**

**4. Which concept, and why?**

- $\Delta S\gt0$: more freedom for the particles.

📖 **Not clear yet? Read:** [Lesson 9: Entropy: how many ways](./00-learn.md#9-entropy-how-many-ways) · [Lesson 10: Gibbs: one number decides](./00-learn.md#10-gibbs-one-number-decides)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Picture first, then the signs.**

**Step 1.** P: sticking pays energy, the gas loses freedom: **2**.

**Step 2.** Q: graphite is the more stable form and its layers are looser: **5**.

**Step 3.** R: many weak bonds are broken, the chain gets free: **1**.

**Step 4.** S:

$$\underbrace{\Delta H\gt0}_{\text{strained ring}},\quad\underbrace{\Delta S\lt0}_{\text{no more free turning}}\quad\Rightarrow\quad4$$

**✅ Answer.** (C) P→2, Q→5, R→1, S→4

**🔍 Does it make sense?** An egg gets hard when it is hot: $\Delta H\gt0$, $\Delta S\gt0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Giving Q the entropy zero, because both are carbon.
- **Remember:** Ring closing: less freedom.

</details>

---

<a id="ja4"></a>
### JA4 · Burning mercury in a bomb

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA4 Burning mercury in a bomb](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$2$ mol $\mathrm{Hg(g)}$ burn with much oxygen in a bomb calorimeter to $\mathrm{HgO(s)}$. The temperature rises from $298.0$ to $312.8$ K. Heat capacity of the calorimeter: $20.00$ kJ/K. $\Delta H_f$ of $\mathrm{Hg(g)}$: $61.32$ kJ/mol. The standard enthalpy of formation of $\mathrm{HgO(s)}$ is $X$ kJ/mol. Find $|X|$. ($R=8.3$ J/(K mol))

**What it tests:** A bomb measures $\Delta U$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** In the bomb the volume is fixed. So we measure the internal energy. Then we change to enthalpy, and at the end to the enthalpy of formation.

**2. What do the words tell me?**

- bomb → constant volume: $q=\Delta U$
- gases disappear → $\mathrm{2\thinspace Hg(g)+O_2(g)\rightarrow2\thinspace HgO(s)}$: $\Delta n=-3$
- formation → starts from **liquid** mercury

**3. What do I want, and what is equal to what?**

- I want: $\Delta H_f$ of HgO.
- **My strategy:** **$\Delta U$ → $\Delta H$ → law of Hess.**

**4. Which concept, and why?**

- $\Delta H=\Delta U+\Delta n_{gas}\thinspace RT$: Only gases count. Enthalpy: heat at constant pressure.
- $\Delta H=\sum\Delta H_f(\text{products})-\sum\Delta H_f(\text{start})$: With formation enthalpies: products minus start.

📖 **Not clear yet? Read:** [Lesson 5: Measuring heat](./00-learn.md#5-measuring-heat) · [Lesson 6: Hess: the way does not matter](./00-learn.md#6-hess-the-way-does-not-matter)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **$\Delta U$ → $\Delta H$ → law of Hess.**

**Step 1.** $\Delta U=-20.00\cdot14.8=-296$ kJ for $2$ mol.

**Step 2.** $\Delta H=-296+(-3)\cdot0.0083\cdot298=-296-7.42=-303.42$ kJ.

**Step 3.** Hess:

$$-303.42=\underbrace{2X}_{\text{2 HgO}}-\underbrace{2\cdot61.32}_{\text{2 Hg gas}}\quad\Rightarrow\quad X=-90.39$$

**✅ Answer.** $90.39$

**🔍 Does it make sense?** Heat of formation from liquid mercury about $-90.8$ in tables ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the three moles of gas, or that $X$ is for one mole.
- **Remember:** Bomb: $\Delta U$. Then count the gases.

</details>

---

<a id="ja5"></a>
### JA5 · Cooling, then growing

`JEE Advanced 2023 · Paper 1` · numerical value · ★★★

![JA5 Cooling, then growing](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal monoatomic gas goes from $A$ to $B$ (adiabatic) and from $B$ to $C$, both reversible (see the graph, volumes in $\mathrm{m^3}$). The heat taken in altogether is $RT_2\ln10$. Find $2\log V_3$. ($C_p=\frac52R$)

**What it tests:** Heat only on the second part.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** On the adiabatic part no heat flows. So all the heat belongs to the second part at constant temperature.

**2. What do the words tell me?**

- adiabatic → $TV^{\gamma-1}$ stays, $\gamma=\frac53$
- $600$ to $60$ K → a tenth
- $RT_2\ln10$ → isothermal: $\frac{V_3}{V_2}=10$

**3. What do I want, and what is equal to what?**

- I want: $V_3$.
- **My strategy:** **$V_2$ from the adiabatic law. $V_3$ from the heat.**

**4. Which concept, and why?**

- $T_1V_1^{2/3}=T_2V_2^{2/3}$: Reversible adiabatic, monoatomic.
- $q=RT\ln\dfrac{V_3}{V_2}$: Isothermal, one mole.

📖 **Not clear yet? Read:** [Lesson 12: Without heat: slow and sudden](./00-learn.md#12-without-heat-slow-and-sudden) · [Lesson 3: In one step or in many](./00-learn.md#3-in-one-step-or-in-many)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **$V_2$ from the adiabatic law. $V_3$ from the heat.**

**Step 1.** Adiabatic:

$$\left(\dfrac{V_2}{10}\right)^{2/3}=\underbrace{\dfrac{600}{60}}_{\text{colder}}=10\quad\Rightarrow\quad V_2=10\cdot10^{3/2}=10^{5/2}$$

**Step 2.** Isothermal: $V_3=10\thinspace V_2=10^{7/2}$.

**Step 3.** $2\log V_3=2\cdot\dfrac72=7$.

**✅ Answer.** $7$

**🔍 Does it make sense?** The factor $2$ was put there to get a whole number ✓.

**🩺 Postmortem**

- **Where students slip:** Using $\gamma=\frac53$ as the exponent of $V$ with $T$. It belongs to $p$.
- **Remember:** With $T$: exponent $\gamma-1$.

</details>

---

<a id="ja6"></a>
### JA6 · Same work, two ways

`JEE Advanced 2021 · Paper 2` · numerical value · ★★★

![JA6 Same work, two ways](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal gas at $900$ K goes through two reversible processes, I and then II (see the graph of $\frac UR$ against the entropy $S$). The gas does the same work in both. Find $\ln\frac{V_3}{V_2}$. ($C_V=\frac52R$)

**What it tests:** Read the axes!

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Straight down: the entropy stays, so no heat flows. To the right: the energy stays, so the temperature is constant.

**2. What do the words tell me?**

- I: $S$ constant → adiabatic
- II: $U$ constant → isothermal
- $\frac UR$ from $2250$ to $450$ → $U=\frac52RT$: $900$ K to $180$ K

**3. What do I want, and what is equal to what?**

- I want: $\ln\frac{V_3}{V_2}$.
- **My strategy:** **Work I = loss of $U$. Work II = $RT\ln\frac{V_3}{V_2}$. Set equal.**

**4. Which concept, and why?**

- $\Delta U=q+w$: First law, seen from the system: in is plus. $w=-p_{ext}\Delta V$: a growing gas gives work away.
- $|w|=RT\ln\dfrac{V_3}{V_2}$: Isothermal, reversible.

📖 **Not clear yet? Read:** [Lesson 12: Without heat: slow and sudden](./00-learn.md#12-without-heat-slow-and-sudden) · [Lesson 3: In one step or in many](./00-learn.md#3-in-one-step-or-in-many)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Work I = loss of $U$. Work II = $RT\ln\frac{V_3}{V_2}$. Set equal.**

**Step 1.** Equal:

$$\underbrace{R(2250-450)}_{\text{work I}}=\underbrace{R\cdot180\ln\dfrac{V_3}{V_2}}_{\text{work II}}\quad\Rightarrow\quad\ln\dfrac{V_3}{V_2}=\dfrac{1800}{180}=10$$

**✅ Answer.** $10$

**🔍 Does it make sense?** $\frac52\cdot180=450$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using $450$ K as the temperature. It is $\frac UR$, not $T$.
- **Remember:** Read what stands on the axes.

</details>

---

<a id="ja7"></a>
### JA7 · Which drawing is right?

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★☆

![JA7 Which drawing is right?](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

An ideal gas expands reversibly: isothermally from I to II, then adiabatically from II to III. Which drawings are right?

**What it tests:** Two rules for four drawings.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** In the first part $T$ stays, so $U$ and $H$ stay too, and heat comes in: $S$ grows. In the second part $S$ stays, and the gas gets colder.

**2. What do the words tell me?**

- isothermal → $T$, $U$, $H$ constant, $S$ grows
- adiabatic, reversible → $S$ constant, $T$ and $H$ fall
- expands → $V$ grows, $p$ falls

**3. What do I want, and what is equal to what?**

- I want: Right or wrong, four times.
- **My strategy:** **Write both rules, then look at each axis.**

**4. Which concept, and why?**

- $H=C_pT$: Ideal gas: enthalpy follows the temperature.

📖 **Not clear yet? Read:** [Lesson 12: Without heat: slow and sudden](./00-learn.md#12-without-heat-slow-and-sudden) · [Lesson 9: Entropy: how many ways](./00-learn.md#9-entropy-how-many-ways)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Write both rules, then look at each axis.**

**Step 1.** (A) $p$ falls twice, the second curve is steeper. **True.** (B) First straight down at constant $T$, then to smaller $T$ and $p$. **True.**

**Step 2.** (C) Second part:

$$\underbrace{T\ \text{falls}}_{\text{adiabatic}}\quad\Rightarrow\quad H\ \text{must fall}$$

The drawing goes up. **False.**

**Step 3.** (D) First to the right at constant $T$, then straight down at constant $S$. **True.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** (C) and (D) must look alike, because $H\propto T$. They do not, so one is wrong ✓.

**🩺 Postmortem**

- **Where students slip:** Ticking (C), because only the first part was checked.
- **Remember:** Ideal gas: drawings of $H$ and of $T$ against $S$ have the same shape.

</details>

---

<a id="ja8"></a>
### JA8 · Balance at two temperatures

`JEE Advanced 2020 · Paper 1` · numerical value · ★★☆

![JA8 Balance at two temperatures](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{A\rightleftharpoons B}$ is in balance at $1000$ K. At the time $t^\prime$ the temperature is raised to $2000$ K. The pressure of $\mathrm A$ always stays $1$ bar. The graph shows the pressure of $\mathrm B$. Find the ratio of $\Delta G^\circ$ at $1000$ K to $\Delta G^\circ$ at $2000$ K.

**What it tests:** Read the flat parts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Only the flat parts of the curve are equilibrium. The peak in between is only the way. From the pressures we get $K$, from $K$ the energy.

**2. What do the words tell me?**

- A always $1$ bar → $K=p_B$
- flat parts → $10$ and $100$ bar
- peak at $115$ → not in balance

**3. What do I want, and what is equal to what?**

- I want: The ratio.
- **My strategy:** **$K$ twice, then $-RT\ln K$ twice.**

**4. Which concept, and why?**

- $\Delta G^\circ=-RT\ln K$: The connection of energy and equilibrium.

📖 **Not clear yet? Read:** [Lesson 11: The valley: how far does it go?](./00-learn.md#11-the-valley-how-far-does-it-go) · [Equilibrium, Lesson 12: K, energy and temperature](../06-chemical-equilibrium/00-learn.md#12-k-energy-and-temperature)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **$K$ twice, then $-RT\ln K$ twice.**

**Step 1.** Ratio:

$$\dfrac{\underbrace{R\cdot1000\cdot\ln10}_{\text{at 1000 K}}}{\underbrace{R\cdot2000\cdot\ln100}_{\text{at 2000 K}}}=\dfrac{1000}{2000}\cdot\dfrac12=0.25$$

**✅ Answer.** $0.25$

**🔍 Does it make sense?** $\ln100=2\ln10$ ✓.

**🩺 Postmortem**

- **Where students slip:** Reading $115$ instead of $100$.
- **Remember:** Equilibrium: the curve is flat.

</details>

---

<a id="ja9"></a>
### JA9 · Two temperatures in a flask

`JEE Advanced 2023 · Paper 1` · numerical value · ★★★

![JA9 Two temperatures in a flask](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

In a flask of one litre $6$ mol $\mathrm A$ react: $\mathrm{A(g)\rightleftharpoons P(g)}$. The graph shows the product at $T_1$ and $T_2$. $T_1=2T_2$ and $\Delta G_2^\circ-\Delta G_1^\circ=RT_2\ln x$. Find $x$.

**What it tests:** What is left of A?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The graph shows the product. The rest of the six moles is still $\mathrm A$. So we know both concentrations in the balance.

**2. What do the words tell me?**

- flat at $4$ and $2$ → product at $T_1$ and $T_2$
- $6$ mol at first → left: $2$ and $4$
- $T_1=2T_2$ → express everything with $T_2$

**3. What do I want, and what is equal to what?**

- I want: $x$.
- **My strategy:** **$K_1$ and $K_2$ → both $\Delta G^\circ$ → difference.**

**4. Which concept, and why?**

- $\Delta G^\circ=-RT\ln K$: The connection of energy and equilibrium.

📖 **Not clear yet? Read:** [Lesson 11: The valley: how far does it go?](./00-learn.md#11-the-valley-how-far-does-it-go) · [Equilibrium, Lesson 6: The table that solves everything](../06-chemical-equilibrium/00-learn.md#6-the-table-that-solves-everything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **$K_1$ and $K_2$ → both $\Delta G^\circ$ → difference.**

**Step 1.** $K_1=\dfrac42=2$, $\ K_2=\dfrac24=\dfrac12$.

**Step 2.** Difference:

$$\underbrace{-RT_2\ln\dfrac12}_{\text{at the lower temperature}}-\underbrace{(-R\cdot2T_2\ln2)}_{\text{at the higher one}}=RT_2(\ln2+2\ln2)=RT_2\ln8$$

**✅ Answer.** $x=8$

**🔍 Does it make sense?** $2^3=8$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that $T_1$ is twice $T_2$: $4$.
- **Remember:** Bring all to the same temperature letter.

</details>

---

<a id="ja10"></a>
### JA10 · Two forms of one solid

`JEE Advanced 2023 · Paper 2` · numerical value · ★★★

![JA10 Two forms of one solid](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

The graph shows $S_T-S_0$ for the solid forms $\alpha$ and $\beta$ at $1$ bar. They change into each other at $600$ K. $C_{p,\beta}-C_{p,\alpha}=1$ J/(K mol), independent of $T$ between $200$ and $700$ K. Find $S_\beta-S_\alpha$ at $300$ K in J/(K mol). ($\ln2=0.69$, $\ S_\beta-S_\alpha=0$ at $0$ K)

**What it tests:** From $600$ K back to $300$ K.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** At $600$ K we can read the difference from the graph. Going down to $300$ K, both forms lose entropy, $\beta$ a little more, because its heat capacity is larger.

**2. What do the words tell me?**

- at $600$ K: $6$ and $5$ → difference $1$
- $\Delta C_p=1$ → how the difference changes with $T$
- $S_0$ equal → the graph gives $S$ directly

**3. What do I want, and what is equal to what?**

- I want: $\Delta S$ at $300$ K.
- **My strategy:** **Value at $600$ K − what was added from $300$ to $600$ K.**

**4. Which concept, and why?**

- $\Delta S(T_2)=\Delta S(T_1)+\Delta C_p\ln\dfrac{T_2}{T_1}$: With constant $\Delta C_p$.

📖 **Not clear yet? Read:** [Lesson 13: Calculating entropy: find a slow detour](./00-learn.md#13-calculating-entropy-find-a-slow-detour)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Value at $600$ K − what was added from $300$ to $600$ K.**

**Step 1.** Back:

$$\Delta S_{300}=\underbrace{(6-5)}_{\text{at 600 K}}-\underbrace{1\cdot\ln\dfrac{600}{300}}_{\text{from 300 to 600 K}}=1-0.69=0.31$$

**✅ Answer.** $0.31$

**🔍 Does it make sense?** The curves come nearer towards low temperatures ✓.

**🩺 Postmortem**

- **Where students slip:** Adding $\ln2$ instead of subtracting it.
- **Remember:** Entropy grows with $C_p\ln T$.

> The next question of the paper asked for $H_\beta-H_\alpha$ at $300$ K. At $600$ K there is balance: $\Delta H=T\Delta S=600$ J/mol. Back to $300$ K: $600-1\cdot300=300$ J/mol.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Chemical Thermodynamics, papers 2020 to 2025. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2020 Paper 1, 2021 Papers 1 and 2, 2022 Paper 1, 2023 Papers 1 and 2, 2024 Paper 1, 2026 Paper 1. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. All ten are retold from the official papers. The answer of 2026 is printed there and agrees. The papers of 2020 to 2024 print no answers; there we rely on our own calculation.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (first-law / enthalpy / Hess / entropy / Gibbs / work).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
