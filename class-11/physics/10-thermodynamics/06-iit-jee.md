# Thermodynamics — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Two ways to squeeze · [JM2](#jm2) Water becomes steam · [JM3](#jm3) More from the same sink · [JM4](#jm4) A quarter becomes work · [JM5](#jm5) The same work, twice · [JM6](#jm6) One side is heated · [JM7](#jm7) A strange law between V and T · [JM8](#jm8) Three steps and back · [JM9](#jm9) The hottest moment · [JM10](#jm10) An engine runs backwards

**🟥 JEE Advanced** — [JA1](#ja1) First slowly, then alone · [JA2](#ja2) Two ways to the same point · [JA3](#ja3) What a mixture keeps · [JA4](#ja4) Engine drives a heat pump · [JA5](#ja5) Five engines in a row · [JA6](#ja6) Four steps in a V-T picture · [JA7](#ja7) Heater on the left side · [JA8](#ja8) The bubble that rings · [JA9](#ja9) Isothermal, isochoric, adiabatic · [JA10](#ja10) Four systems, four answers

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
| isothermal | $\Delta U=0$ (ideal gas), $Q=W=nRT\ln\frac{V_2}{V_1}$ |
| adiabatic, insulated, suddenly | $Q=0$, $W=-\Delta U$, $PV^\gamma$ and $TV^{\gamma-1}$ constant |
| at constant pressure, free piston | $W:\Delta U:Q=R:C_V:C_P$ |
| at constant volume, rigid vessel | $W=0$, $Q=\Delta U=nC_V\thinspace \Delta T$ |
| cycle, back to the start | $\Delta U=0$, so net heat $=$ net work $=$ area |
| smooth insulating piston between two gases | equal pressures; the unheated gas is adiabatic |
| Carnot, reversible engine | $\frac{Q_2}{Q_1}=\frac{T_2}{T_1}$ in kelvin |
| refrigerator, heat pump | hot side $=$ cold side $+$ work |

First ask of every step: **does heat flow? does it work? does the temperature change?** These three answers fill the energy account.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Two ways to squeeze

`JEE Main 2023 · 10 April, Shift 1` · single correct · ★☆☆

![JM1 Two ways to squeeze](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

Containers $A$ and $B$ hold monatomic gases at the same pressure $P$, volume $V$ and temperature $T$. $A$ is compressed **isothermally** to $\dfrac V8$, $B$ is compressed **adiabatically** to $\dfrac V8$. The ratio (final pressure in $B$) : (final pressure in $A$) is

- **(A)** $\frac18$
- **(B)** $8^{3/2}$
- **(C)** $4$
- **(D)** $8$

**What it tests:** Which squeeze ends with the higher pressure, and why?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Two equal gases are squeezed to one eighth. $A$ is squeezed slowly and gives its heat away, so it stays at $T$. $B$ keeps all its heat, so it gets hot.

**2. What do the words tell me?**

- isothermally → $T$ stays the same, so $PV$ stays the same
- adiabatically → no heat goes out ($Q=0$), so $PV^\gamma$ stays the same
- monatomic → $3$ ways to move: $C_V=\frac32R$, $C_P=\frac52R$, so $\gamma=\frac53$

**3. What do I want, and what is equal to what?**

- I want: $P_B:P_A$ at the end.
- **My strategy:** Both start equal. So find for each one: **how many times does its pressure grow?** Then compare the two numbers.

**4. Which concept, and why?**

- $PV=$ constant: The gas law with fixed $T$.
- $PV^\gamma=$ constant: The law of a push without heat. $\gamma\gt1$, because the gas gets hotter and pushes back harder.

📖 **Not clear yet? Read:** [Lesson 4: Constant temperature](./00-learn.md#4-constant-temperature-slowly-in-a-water-bath) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Lesson 6: The four curves](./00-learn.md#6-the-four-curves-in-one-picture)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** Both start equal. So find for each one: **how many times does its pressure grow?** Then compare the two numbers.

**Step 1.** Slow squeeze, $A$: the volume is $8$ times smaller, so the pressure is $8$ times larger: $P_A=8P$.

**Step 2.** Quick squeeze, $B$: $\ P_B\left(\dfrac V8\right)^{5/3}=PV^{5/3}$, so $P_B=8^{5/3}P=32P$. (The cube root of $8$ is $2$, and $2^5=32$.)

**Step 3.** Compare:

$$\dfrac{P_B}{P_A}=\dfrac{\underbrace{32P}_{\text{B: kept its heat}}}{\underbrace{8P}_{\text{A: gave its heat away}}}=4$$

**✅ Answer.** (C) $4$

**🔍 Does it make sense?** $B$ must be larger, because $B$ is also hotter. In fact $T_B=8^{2/3}T=4T$: the same factor $4$. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $8^{5/3}=32$ as the answer. It is $P_B:P$, not $P_B:P_A$.
- **Remember:** Adiabatic is always steeper than isothermal. The extra factor is $\left(\dfrac{V_1}{V_2}\right)^{\gamma-1}$.

**One step further.** The same with a diatomic gas and $\dfrac V{32}$? → $32^{2/5}=4$

</details>

---

<a id="jm2"></a>
### JM2 · Water becomes steam

`JEE Main 2023 · 11 April, Shift 1` · single correct · ★☆☆

![JM2 Water becomes steam](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$1$ kg of water at $100\thinspace \mathrm{^\circ C}$ boils to steam at $100\thinspace \mathrm{^\circ C}$ under the pressure of the air ($10^5$ Pa). The volume grows from $1.00\times10^{-3}\ \mathrm{m^3}$ to $1.671\ \mathrm{m^3}$. The latent heat is $2257$ kJ/kg. The change of the internal energy is

- **(A)** $+2090$ kJ
- **(B)** $-2426$ kJ
- **(C)** $+2476$ kJ
- **(D)** $-2090$ kJ

**What it tests:** Where does the heat go when the temperature does not rise?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** We give a lot of heat, but the water does not get warmer. The heat frees the molecules from each other. The steam also needs more space and pushes the air away.

**2. What do the words tell me?**

- latent heat $2257$ kJ/kg → the heat for $1$ kg: $Q=2257$ kJ
- under the pressure of the air → constant pressure, so work $=P\times$ change of volume
- $100\thinspace \mathrm{^\circ C}\to100\thinspace \mathrm{^\circ C}$ → $T$ is constant, but this is **not** an ideal gas: $\Delta U$ is not zero

**3. What do I want, and what is equal to what?**

- I want: $\Delta U$ of the water.
- **My strategy:** **Heat given = energy the water keeps + work done on the air.** Heat is known, work we can calculate. What is left is $\Delta U$.

**4. Which concept, and why?**

- $Q=\Delta U+W$: The first law, the energy account of the gas: heat that comes in $=$ energy the gas keeps $+$ work it does.
- $W=P\thinspace \Delta V$: Constant pressure pushes back along the whole way.

📖 **Not clear yet? Read:** [Lesson 1: The energy account](./00-learn.md#1-the-energy-account-of-a-gas) · [Lesson 2: Work is an area](./00-learn.md#2-work-is-an-area)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Heat given = energy the water keeps + work done on the air.** Heat is known, work we can calculate. What is left is $\Delta U$.

**Step 1.** Work: $\ W=10^5\times(1.671-0.001)=1.67\times10^5$ J $=167$ kJ.

**Step 2.** The account:

$$\underbrace{2257}_{\text{heat given}}=\underbrace{\Delta U}_{\text{kept by the water}}+\underbrace{167}_{\text{pushes the air away}}\quad\text{(kJ)}$$

**Step 3.** $\Delta U=2257-167=2090$ kJ.

**✅ Answer.** (A) $+2090$ kJ

**🔍 Does it make sense?** Most of the heat stays inside, only about $7\%$ is work. The energy must grow, so the sign is $+$. ✓

**🩺 Postmortem**

- **Where students slip:** "$T$ is constant, so $\Delta U=0$." This is true only for an **ideal gas**.
- **Remember:** Change of state: $\Delta U=mL-P\thinspace \Delta V$.

</details>

---

<a id="jm3"></a>
### JM3 · More from the same sink

`JEE Main 2022 · 24 June, Shift 1` · single correct · ★☆☆

![JM3 More from the same sink](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A Carnot engine has its sink at $27\thinspace \mathrm{^\circ C}$ and the efficiency $25\%$. By how much must the temperature of the **source** change so that the efficiency grows by $100\%$ of its first value?

- **(A)** increases by $18\thinspace \mathrm{^\circ C}$
- **(B)** increases by $200\thinspace \mathrm{^\circ C}$
- **(C)** increases by $120\thinspace \mathrm{^\circ C}$
- **(D)** increases by $73\thinspace \mathrm{^\circ C}$

**What it tests:** Do you read "by $100\%$ of the first value" correctly?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** An engine takes heat from a hot source and throws a part of it into a cold sink. The hotter the source, the larger the useful part. We keep the sink and heat the source.

**2. What do the words tell me?**

- sink at $27\thinspace \mathrm{^\circ C}$ → $T_2=300$ K, it stays the same
- grows **by** $100\%$ of its first value → it doubles: from $25\%$ to $50\%$
- Carnot engine → the best possible engine: only the two temperatures count

**3. What do I want, and what is equal to what?**

- I want: New source temperature minus old source temperature.
- **My strategy:** The part of the heat that is thrown away is $\dfrac{T_2}{T_1}$. **Useful part = 1 $-$ thrown away part.** Do it twice: once for $25\%$, once for $50\%$.

**4. Which concept, and why?**

- $\eta=1-\dfrac{T_2}{T_1}$: For the Carnot engine the heats are as the temperatures: $\frac{Q_2}{Q_1}=\frac{T_2}{T_1}$. Temperatures in kelvin.

📖 **Not clear yet? Read:** [Lesson 8: Engines](./00-learn.md#8-engines-never-everything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** The part of the heat that is thrown away is $\dfrac{T_2}{T_1}$. **Useful part = 1 $-$ thrown away part.** Do it twice: once for $25\%$, once for $50\%$.

**Step 1.** Before:

$$\underbrace{0.25}_{\text{useful}}=1-\underbrace{\dfrac{300}{T_1}}_{\text{thrown away}}\quad\Rightarrow\quad T_1=\dfrac{300}{0.75}=400\ \mathrm K$$

**Step 2.** After: $\ 0.50=1-\dfrac{300}{T_1^{\ast}}$, so $T_1^{\ast}=\dfrac{300}{0.50}=600$ K.

**Step 3.** Change: $600-400=200$ K. A **difference** of $200$ K is also $200\thinspace \mathrm{^\circ C}$.

**✅ Answer.** (B) increases by $200\thinspace \mathrm{^\circ C}$

**🔍 Does it make sense?** With $600$ K and $300$ K exactly half of the heat is thrown away: efficiency $50\%$. ✓

**🩺 Postmortem**

- **Where students slip:** Putting in $27$ instead of $300$. Ratios need kelvin.
- **Remember:** Always write the thrown away part first: $\dfrac{T_2}{T_1}=1-\eta$.

**One step further.** Instead the source stays at $400$ K. Which sink gives $50\%$? → $200$ K

</details>

---

<a id="jm4"></a>
### JM4 · A quarter becomes work

`JEE Main 2022 · 24 June, Shift 2` · numerical value · ★★☆

![JM4 A quarter becomes work](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A monatomic gas is given the heat $Q$ and does the work $\dfrac Q4$. The molar heat capacity of the gas in this process is $x\thinspace R$. Find $x$.

**What it tests:** Heat capacity of a process that has no name.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The process is neither at constant volume nor at constant pressure. We know only how the heat is shared: one quarter is work, three quarters stay inside.

**2. What do the words tell me?**

- monatomic → $3$ ways to move: $C_V=\frac32R$
- work $\frac Q4$ → the rest, $\frac34Q$, raises the energy of the gas
- molar heat capacity → heat for $1$ mole and $1$ K in **this** process

**3. What do I want, and what is equal to what?**

- I want: $C=\dfrac{Q}{n\thinspace \Delta T}$ in units of $R$.
- **My strategy:** **Three quarters of the heat = what the gas needs to get warmer.** What it needs to get warmer is always $nC_V\thinspace \Delta T$. So $\frac34$ of $C$ must be $C_V$.

**4. Which concept, and why?**

- $Q=\Delta U+W$: The first law, the energy account of the gas: heat that comes in $=$ energy the gas keeps $+$ work it does.
- $\Delta U=nC_V\thinspace \Delta T$: The energy of an ideal gas depends only on its temperature. So this holds for **every** path, not only at constant volume.

📖 **Not clear yet? Read:** [Lesson 1: The energy account](./00-learn.md#1-the-energy-account-of-a-gas) · [Lesson 3: Fixed or free lid](./00-learn.md#3-heating-with-a-fixed-or-a-free-lid) · [Lesson 10: One formula for all ways](./00-learn.md#10-one-formula-for-all-ways) · [Kinetic Theory, lesson 8: From freedom to specific heat](../11-Kinetic-Theory-of-Gases/00-learn.md#8-from-freedom-to-specific-heat)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Three quarters of the heat = what the gas needs to get warmer.** What it needs to get warmer is always $nC_V\thinspace \Delta T$. So $\frac34$ of $C$ must be $C_V$.

**Step 1.** Share the heat:

$$\underbrace{Q}_{\text{heat given}}=\underbrace{\tfrac34Q}_{\text{the gas gets hotter}}+\underbrace{\tfrac14Q}_{\text{work}}$$

**Step 2.** The kept part: $\ \dfrac34Q=n\cdot\dfrac32R\cdot\Delta T$.

**Step 3.** So $\ Q=\dfrac43\cdot\dfrac32\thinspace nR\thinspace \Delta T=2\thinspace nR\thinspace \Delta T$, and $C=\dfrac Q{n\thinspace \Delta T}=2R$.

**✅ Answer.** $x=2$

**🔍 Does it make sense?** $2R$ lies between $C_V=1.5R$ (no work) and $C_P=2.5R$ (work is $\frac25$ of the heat). A quarter lies between $0$ and $\frac25$. ✓

**🩺 Postmortem**

- **Where students slip:** Using $C_P=\frac52R$, because "work is done". Constant pressure is not mentioned.
- **Remember:** If the part $k$ of the heat becomes work: $C=\dfrac{C_V}{1-k}$.

**One step further.** A rigid diatomic gas does the work $\frac Q5$ (JEE Main 2021, 26 Feb, Shift 2)? → $C=\dfrac{5R/2}{4/5}=\dfrac{25}8R$

</details>

---

<a id="jm5"></a>
### JM5 · The same work, twice

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★★☆

![JM5 The same work, twice](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal diatomic gas at $27\thinspace \mathrm{^\circ C}$ expands isothermally from $V$ to $2V$ and does the work $W$. In a second experiment the gas starts again at $27\thinspace \mathrm{^\circ C}$, expands **adiabatically** and does the same work $W$. Its final temperature (in $\mathrm{^\circ C}$) is close to ($\ln2=0.693$)

- **(A)** $-56$
- **(B)** $-117$
- **(C)** $-30$
- **(D)** $-189$

**What it tests:** Who pays for the work in each case?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** In the first experiment a water bath gives heat, so the gas works and stays warm. In the second one no heat comes in. The gas must pay for the work with its own energy, so it cools.

**2. What do the words tell me?**

- isothermally → $T$ is fixed. Work $=RT\ln\dfrac{V_2}{V_1}$ for one mole
- adiabatically → $Q=0$: all work is paid by the inner energy
- diatomic → $5$ ways: $C_V=\frac52R$
- $27\thinspace \mathrm{^\circ C}$ → $300$ K

**3. What do I want, and what is equal to what?**

- I want: The final temperature of the second experiment.
- **My strategy:** **Loss of inner energy (second) = work = the same $W$ as in the first.** First calculate $W$ from experiment 1, then see how much the gas must cool to pay it.

**4. Which concept, and why?**

- $W=nRT\ln\dfrac{V_2}{V_1}$: Work is the area under $P=\dfrac{nRT}V$. The area under $\frac1V$ is the logarithm.
- $\Delta U=nC_V\thinspace \Delta T$: The energy of an ideal gas depends only on its temperature. So this holds for **every** path, not only at constant volume.

📖 **Not clear yet? Read:** [Lesson 4: Constant temperature](./00-learn.md#4-constant-temperature-slowly-in-a-water-bath) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Loss of inner energy (second) = work = the same $W$ as in the first.** First calculate $W$ from experiment 1, then see how much the gas must cool to pay it.

**Step 1.** Experiment 1: $\ W=R\times300\times\ln2=207.9\thinspace R$.

**Step 2.** Experiment 2:

$$\underbrace{\tfrac52R\thinspace (300-T)}_{\text{energy the gas loses}}=\underbrace{207.9\thinspace R}_{\text{work it must pay}}$$

**Step 3.** $300-T=\dfrac{207.9}{2.5}=83.2$, so $T=216.8$ K $=-56\thinspace \mathrm{^\circ C}$.

**✅ Answer.** (A) $-56\thinspace \mathrm{^\circ C}$

**🔍 Does it make sense?** The gas works without getting heat: it must get colder than $27\thinspace \mathrm{^\circ C}$. ✓ (The final volume is not $2V$ here, and it is not needed.)

**🩺 Postmortem**

- **Where students slip:** Using $TV^{\gamma-1}$ with $2V$. The question fixes the **work**, not the final volume.
- **Remember:** Adiabatic: work done $=$ energy lost $=nC_V(T_1-T_2)$.

</details>

---

<a id="jm6"></a>
### JM6 · One side is heated

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★★☆

![JM6 One side is heated](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A cylinder with insulating walls is closed at both ends. A smooth **insulating** piston divides it into two parts of $9$ litres each, with the same $P$, $V$, $T$. The left gas is heated until the pressure is $\dfrac{27}8P$. The final volume on the right is (in litres; $\gamma=1.5$)

- **(A)** $3$
- **(B)** $4$
- **(C)** $14$
- **(D)** $9$

**What it tests:** Which gas is heated, and which one is only squeezed?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Heat goes only into the left gas. It expands and pushes the piston. The right gas gets no heat, it is only squeezed.

**2. What do the words tell me?**

- insulating piston → no heat reaches the right gas: its change is **adiabatic**
- smooth piston → it moves until both pressures are equal. So the right pressure is also $\frac{27}8P$
- $\gamma=1.5$ → $\gamma=\frac32$, a hint for the powers

**3. What do I want, and what is equal to what?**

- I want: The final volume $V_R$ of the right gas.
- **My strategy:** Forget the left gas. For the **right** gas we know everything except $V_R$: **$PV^\gamma$ before = $PV^\gamma$ after.**

**4. Which concept, and why?**

- $PV^\gamma=$ constant: The right gas gets no heat. It is squeezed by the piston.

📖 **Not clear yet? Read:** [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** Forget the left gas. For the **right** gas we know everything except $V_R$: **$PV^\gamma$ before = $PV^\gamma$ after.**

**Step 1.** Right gas:

$$\underbrace{P\cdot9^{3/2}}_{\text{before}}=\underbrace{\tfrac{27}8P\cdot V_R^{3/2}}_{\text{after}}$$

**Step 2.** So $\ \left(\dfrac{V_R}9\right)^{3/2}=\dfrac8{27}$.

**Step 3.** Take both sides to the power $\dfrac23$: $\ \dfrac8{27}=\left(\dfrac23\right)^3$, so $\ \dfrac{V_R}9=\left(\dfrac23\right)^2=\dfrac49$.

**Step 4.** $V_R=4$ litres.

**✅ Answer.** (B) $4$

**🔍 Does it make sense?** The right gas is squeezed, so less than $9$. The left gas then has $18-4=14$ litres, and this is option (C): the wrong side! ✓

**🩺 Postmortem**

- **Where students slip:** Answering $14$ litres. Read once more which side is asked.
- **Remember:** Two gases with one piston: equal **pressures**. An insulating piston: the unheated side is adiabatic.

**One step further.** How hot is the left gas at the end? → $\frac{27}8\cdot\frac{14}9\thinspace T=5.25\thinspace T$

</details>

---

<a id="jm7"></a>
### JM7 · A strange law between V and T

`JEE Main 2021 · 26 February, Shift 2` · numerical value · ★★☆

![JM7 A strange law between V and T](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The volume of one mole of a monatomic gas changes with the temperature as $V=KT^{2/3}$. When the temperature rises by $90$ K, the work done is $x\thinspace R$. Find $x$.

**What it tests:** Work without knowing the pressure or the volume.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The gas is heated and expands in a special way. We know neither $P$ nor $V$, only how they go together with $T$.

**2. What do the words tell me?**

- $V=KT^{2/3}$ → this is a **path**: it tells how much $V$ grows for each rise of $T$
- rises by $90$ K → only the change is given, so $K$ and the start must cancel
- monatomic → needed for heat, not for work. A decoy

**3. What do I want, and what is equal to what?**

- I want: The work $W$ in units of $R$.
- **My strategy:** Work is $P\thinspace dV$ added up. **Write $P\thinspace dV$ with $T$ only.** $P$ comes from the gas law, $dV$ from the given path.

**4. Which concept, and why?**

- $P=\dfrac{RT}V$: Gas law for one mole.
- $\dfrac{dV}V=\dfrac23\thinspace \dfrac{dT}T$: If $V$ goes with the power $\frac23$ of $T$, then $V$ grows by $\frac23\%$ when $T$ grows by $1\%$.

📖 **Not clear yet? Read:** [Lesson 2: Work is an area](./00-learn.md#2-work-is-an-area) · [Lesson 10: One formula for all ways](./00-learn.md#10-one-formula-for-all-ways)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** Work is $P\thinspace dV$ added up. **Write $P\thinspace dV$ with $T$ only.** $P$ comes from the gas law, $dV$ from the given path.

**Step 1.** One small step:

$$P\thinspace dV=\underbrace{\dfrac{RT}V}_{\text{pressure}}\cdot\underbrace{\dfrac23\thinspace \dfrac VT\thinspace dT}_{\text{growth of the volume}}=\dfrac23R\thinspace dT$$

**Step 2.** $V$ and $T$ cancel. So every kelvin gives the work $\frac23R$.

**Step 3.** $W=\dfrac23R\times90=60R$.

**✅ Answer.** $x=60$

**🔍 Does it make sense?** At constant pressure ($V\propto T$) one kelvin gives the work $R$, that would be $90R$. Here $V$ grows more slowly, so the work is smaller. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $W=P\thinspace \Delta V$ with a constant $P$. The pressure changes on this path.
- **Remember:** For $V\propto T^k$: $\ W=k\thinspace nR\thinspace \Delta T$.

**One step further.** And if $P=kV^3$, from $100\thinspace \mathrm{^\circ C}$ to $300\thinspace \mathrm{^\circ C}$ (JEE Main 2021, 25 Feb)? → $T\propto V^4$, so $V\propto T^{1/4}$ and $W=\frac14\cdot200\thinspace nR=50\thinspace nR$

</details>

---

<a id="jm8"></a>
### JM8 · Three steps and back

`JEE Main 2021 · 24 February, Shift 2` · single correct · ★★☆

![JM8 Three steps and back](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal gas at $(P_1,V_1)$ expands isothermally at the temperature $T$ until its pressure is one half ($A\to B$). Then it is cooled at constant volume until the pressure is $\frac14P_1$ ($B\to C$). An adiabatic compression brings it back to the start ($C\to A$). The net work of the gas is

- **(A)** $-\dfrac{RT}{2(\gamma-1)}$
- **(B)** $RT\left(\ln2-\dfrac1{2(\gamma-1)}\right)$
- **(C)** $RT\ln2$
- **(D)** $0$

**What it tests:** A cycle: which steps do work, and with which sign?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The gas goes out along one curve and comes back along another one. On the way out it works. On the way back we must push.

**2. What do the words tell me?**

- isothermally, pressure one half → $PV$ is constant, so $V_2=2V_1$
- at constant volume → no work in this step. The pressure halves, so the temperature halves: $T_C=\frac T2$
- adiabatic back to the start → no heat. The gas warms from $\frac T2$ to $T$, and we pay for it

**3. What do I want, and what is equal to what?**

- I want: $W_{net}$ of the whole round.
- **My strategy:** **Net work = work on the way out + work on the way back** (negative, because we push). Take each step alone.

**4. Which concept, and why?**

- $W=RT\ln\dfrac{V_2}{V_1}$: Work of the isothermal step for one mole.
- $C_V=\dfrac R{\gamma-1}$: From $C_P-C_V=R$ and $\frac{C_P}{C_V}=\gamma$. In the adiabatic step work is paid with $C_V\thinspace \Delta T$.

📖 **Not clear yet? Read:** [Lesson 4: Constant temperature](./00-learn.md#4-constant-temperature-slowly-in-a-water-bath) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Lesson 7: Round trips](./00-learn.md#7-round-trips)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Net work = work on the way out + work on the way back** (negative, because we push). Take each step alone.

**Step 1.** $A\to B$: the gas works, $W=RT\ln2$. Then $B\to C$: constant volume, $W=0$.

**Step 2.** $C\to A$: the gas gains the energy $C_V\left(T-\dfrac T2\right)=\dfrac R{\gamma-1}\cdot\dfrac T2$. No heat comes in, so **we** do this work.

**Step 3.** Add up:

$$W_{net}=\underbrace{RT\ln2}_{\text{gas works, way out}}-\underbrace{\dfrac{RT}{2(\gamma-1)}}_{\text{we push, way back}}$$

**✅ Answer.** (B) $RT\left(\ln2-\dfrac1{2(\gamma-1)}\right)$

**🔍 Does it make sense?** From the closed path: $V_1$ to $2V_1$ and $T$ to $\frac T2$ on one adiabatic means $2^{\gamma-1}=2$, so $\gamma=2$ here. Then $W=RT(0.69-0.5)\gt0$: out on the higher curve. ✓

**🩺 Postmortem**

- **Where students slip:** Giving option (C) $RT\ln2$: the way back was forgotten.
- **Remember:** In a cycle make a small table: work, heat and $\Delta U$ of every step. All $\Delta U$ together give $0$.

</details>

---

<a id="jm9"></a>
### JM9 · The hottest moment

`JEE Main 2021 · 31 August, Shift 1` · single correct · ★★★

![JM9 The hottest moment](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

For one mole of an ideal gas the pressure falls with the volume as $\dfrac{dp}{dv}=-ap$, and $p=p_0$ at $v=0$. The **maximum** temperature the gas reaches is

- **(A)** $\dfrac{p_0}{aeR}$
- **(B)** $\dfrac{ap_0}{eR}$
- **(C)** infinity
- **(D)** $0\thinspace \mathrm{^\circ C}$

**What it tests:** A temperature that first rises and then falls.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The volume grows and the pressure falls. $T$ goes with $p\times v$. At first the growth of $v$ wins, later the fall of $p$ wins. Somewhere in between $T$ is largest.

**2. What do the words tell me?**

- $\dfrac{dp}{dv}=-ap$ → $p$ loses the same **part** in every step: an exponential fall
- $p=p_0$ at $v=0$ → the start value of the exponential
- maximum temperature → at this point $T$ no longer changes: its slope is zero

**3. What do I want, and what is equal to what?**

- I want: $T_{max}$.
- **My strategy:** Two stages. **(1) Find $p$ as a function of $v$.** **(2) Write $T=\dfrac{pv}R$ and find where it stops growing.**

**4. Which concept, and why?**

- $p=p_0e^{-av}$: The function whose slope is $-a$ times itself. The same law as in radioactive decay.
- slope of a product: $(pv)$ changes for two reasons: $v$ grows (gain) and $p$ falls (loss). At the top both are equal.

📖 **Not clear yet? Read:** [Lesson 11: The hidden turning point](./00-learn.md#11-the-hidden-turning-point)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** Two stages. **(1) Find $p$ as a function of $v$.** **(2) Write $T=\dfrac{pv}R$ and find where it stops growing.**

**Step 1.** Stage 1: $\ p=p_0e^{-av}$, so $\ T=\dfrac{p_0}R\thinspace v\thinspace e^{-av}$.

**Step 2.** Stage 2, a small step $dv$ at the top:

$$\underbrace{p\thinspace dv}_{\text{gain: more volume}}=\underbrace{v\cdot ap\thinspace dv}_{\text{loss: less pressure}}\quad\Rightarrow\quad v=\dfrac1a$$

**Step 3.** Put $v=\dfrac1a$ in: $\ T_{max}=\dfrac{p_0}R\cdot\dfrac1a\cdot e^{-1}=\dfrac{p_0}{aeR}$.

**✅ Answer.** (A) $\dfrac{p_0}{aeR}$

**🔍 Does it make sense?** Units: $a$ is one divided by a volume, so $\frac{p_0}a$ is pressure times volume, an energy. Divided by $R$ (one mole) it is a temperature. ✓

**🩺 Postmortem**

- **Where students slip:** Option (B) $\frac{ap_0}{eR}$: here the units do not fit. A quick check of units removes it.
- **Remember:** The largest $T$ is where $pv$ is largest: $\ \dfrac{dp}{dv}=-\dfrac pv$.

</details>

---

<a id="jm10"></a>
### JM10 · An engine runs backwards

`JEE Main 2020 · 8 January, Shift 2` · single correct · ★★☆

![JM10 An engine runs backwards](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A Carnot engine with the efficiency $\dfrac1{10}$ is used as a **refrigerator**. The work done on it is $10$ J. The heat taken from the cold side is

- **(A)** $90$ J
- **(B)** $99$ J
- **(C)** $1$ J
- **(D)** $100$ J

**What it tests:** The same machine, all arrows turned round.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** As an engine it takes heat from the hot side, turns a part into work and throws the rest to the cold side. Backwards all arrows turn: it takes heat from the cold side, needs work, and gives everything to the hot side.

**2. What do the words tell me?**

- efficiency $\frac1{10}$ → work is one tenth of the heat on the **hot** side
- used as a refrigerator → the same machine, the same numbers, all directions reversed
- Carnot → only a reversible machine can be turned round like this

**3. What do I want, and what is equal to what?**

- I want: The heat $Q_2$ from the cold side.
- **My strategy:** **Hot side = cold side + work.** This balance holds in both directions. The efficiency gives the hot side, the rest is subtraction.

**4. Which concept, and why?**

- $\eta=\dfrac W{Q_1}$: $Q_1$ is always the heat at the **hot** side.
- $Q_1=Q_2+W$: Energy balance of one cycle: the machine itself is as before.

📖 **Not clear yet? Read:** [Lesson 8: Engines](./00-learn.md#8-engines-never-everything) · [Lesson 9: Refrigerators](./00-learn.md#9-refrigerators-heat-uphill)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Hot side = cold side + work.** This balance holds in both directions. The efficiency gives the hot side, the rest is subtraction.

**Step 1.** Hot side: $\ Q_1=\dfrac W\eta=\dfrac{10}{1/10}=100$ J.

**Step 2.** Balance:

$$\underbrace{100}_{\text{given to the hot side}}=\underbrace{Q_2}_{\text{taken from the cold side}}+\underbrace{10}_{\text{our work}}$$

**Step 3.** $Q_2=90$ J.

**✅ Answer.** (A) $90$ J

**🔍 Does it make sense?** With only $10$ J of work we move $90$ J of heat. This is why refrigerators are cheap to run. ✓

**🩺 Postmortem**

- **Where students slip:** Answering $100$ J: this is the heat that goes to the **hot** side.
- **Remember:** Cooling number $=\dfrac{Q_2}W=\dfrac{1-\eta}\eta$. Here $\dfrac{0.9}{0.1}=9$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · First slowly, then alone

`JEE Advanced 2020 · Paper 1` · numerical value · ★★☆

![JA1 First slowly, then alone](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

One mole of helium ($P_1$, $V_1$) expands isothermally to $4V_1$ and then adiabatically to $32V_1$. The works in the two parts are $W_{iso}$ and $W_{adia}$. If $\dfrac{W_{iso}}{W_{adia}}=f\ln2$, find $f$.

**What it tests:** Two different formulas for work, one after the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** First the gas works with the help of a heat bath and keeps its temperature. Then it is alone: it goes on working and cools.

**2. What do the words tell me?**

- helium → monatomic: $C_V=\frac32R$, $\gamma=\frac53$
- isothermally to $4V_1$ → the volume grows $4$ times
- then to $32V_1$ → careful: in the second part it grows only $\frac{32}4=8$ times

**3. What do I want, and what is equal to what?**

- I want: The number $f$.
- **My strategy:** Write each work with the temperature $T$ of the first part. **First work: paid by the bath. Second work: paid by the gas itself.** Then $T$ cancels in the ratio.

**4. Which concept, and why?**

- $W_{iso}=RT\ln\dfrac{V_2}{V_1}$: One mole at constant $T$.
- $W_{adia}=C_V(T-T_2)$: No heat: the work is the lost inner energy.
- $TV^{\gamma-1}=$ constant: It gives the final temperature $T_2$. Here $\gamma-1=\frac23$.

📖 **Not clear yet? Read:** [Lesson 4: Constant temperature](./00-learn.md#4-constant-temperature-slowly-in-a-water-bath) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Kinetic Theory, lesson 8: From freedom to specific heat](../11-Kinetic-Theory-of-Gases/00-learn.md#8-from-freedom-to-specific-heat)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** Write each work with the temperature $T$ of the first part. **First work: paid by the bath. Second work: paid by the gas itself.** Then $T$ cancels in the ratio.

**Step 1.** First part: $\ W_{iso}=RT\ln4=2RT\ln2$.

**Step 2.** Temperature after the second part: the volume grows $8$ times, so $\ T_2=\dfrac T{8^{2/3}}=\dfrac T4$.

**Step 3.** Second part: $\ W_{adia}=\dfrac32R\left(T-\dfrac T4\right)=\dfrac98RT$.

**Step 4.** Divide:

$$\dfrac{\underbrace{2RT\ln2}_{\text{paid by the bath}}}{\underbrace{\tfrac98RT}_{\text{paid by the gas}}}=\dfrac{16}9\ln2$$

**✅ Answer.** $f=\dfrac{16}9\approx1.78$

**🔍 Does it make sense?** The second work can never be more than the whole inner energy $\frac32RT$. $\frac98\lt\frac32$. ✓

**🩺 Postmortem**

- **Where students slip:** Using the factor $32$ in the second part. It starts at $4V_1$.
- **Remember:** In a chain of steps always ask: where does **this** step start?

**One step further.** How much work is still possible if the gas expands without end? → $\frac32RT$ in total in the second part: then $T\to0$

</details>

---

<a id="ja2"></a>
### JA2 · Two ways to the same point

`JEE Advanced 2023 · Paper 1` · single correct · ★☆☆

![JA2 Two ways to the same point](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal gas expands **adiabatically** from $(T_A,V_0)$ to $(T_f,5V_0)$. Another mole of the same gas expands **isothermally** from $(T_B,V_0)$ to the same final state. The ratio $\dfrac{T_A}{T_B}$ is

- **(A)** $5^{\gamma-1}$
- **(B)** $5^{1-\gamma}$
- **(C)** $5^\gamma$
- **(D)** $5^{1+\gamma}$

**What it tests:** Both end at the same point. Go backwards!

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Two gases start with the same volume and end in the same state. One cooled on the way, the other did not. So the first one must have started hotter.

**2. What do the words tell me?**

- isothermally → the temperature never changed: $T_B=T_f$
- adiabatically → $TV^{\gamma-1}$ is the same at the start and at the end
- same final state → the same $T_f$ in both: this is the bridge

**3. What do I want, and what is equal to what?**

- I want: $T_A:T_B$.
- **My strategy:** Compare both starts with the **common end** $T_f$. The isothermal gas gives $T_B=T_f$ at once. So the question is only: how much hotter than $T_f$ did the adiabatic gas start?

**4. Which concept, and why?**

- $TV^{\gamma-1}=$ constant: From $PV^\gamma=$ constant with $P=\frac{RT}V$. A larger volume means a lower temperature.

📖 **Not clear yet? Read:** [Lesson 4: Constant temperature](./00-learn.md#4-constant-temperature-slowly-in-a-water-bath) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Lesson 6: The four curves](./00-learn.md#6-the-four-curves-in-one-picture)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** Compare both starts with the **common end** $T_f$. The isothermal gas gives $T_B=T_f$ at once. So the question is only: how much hotter than $T_f$ did the adiabatic gas start?

**Step 1.** Isothermal: $\ T_B=T_f$.

**Step 2.** Adiabatic:

$$\underbrace{T_A\thinspace V_0^{\gamma-1}}_{\text{start}}=\underbrace{T_f\thinspace (5V_0)^{\gamma-1}}_{\text{end}}\quad\Rightarrow\quad\dfrac{T_A}{T_f}=5^{\gamma-1}$$

**Step 3.** So $\ \dfrac{T_A}{T_B}=5^{\gamma-1}$.

**✅ Answer.** (A) $5^{\gamma-1}$

**🔍 Does it make sense?** $\gamma\gt1$, so the ratio is larger than $1$: the cooling gas started hotter. Option (B) would be smaller than $1$. ✓

**🩺 Postmortem**

- **Where students slip:** Using $PV^\gamma$ and writing $5^\gamma$. This is the ratio of pressures, not of temperatures.
- **Remember:** Two paths with a common point: express everything with this point.

</details>

---

<a id="ja3"></a>
### JA3 · What a mixture keeps

`JEE Advanced 2023 · Paper 1` · numerical value · ★★☆

![JA3 What a mixture keeps](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A container holds $2$ mol of a monatomic gas ($\gamma=\frac53$) and $1$ mol of a diatomic gas ($\gamma=\frac75$). Heated at constant pressure, the mixture does the work $66$ J. Find the change of its internal energy (in J).

**What it tests:** From work to temperature to energy.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The mixture is heated and lifts a piston. The work of $66$ J tells us how much warmer it got. Then we ask how much energy the two gases needed for that.

**2. What do the words tell me?**

- at constant pressure → work $=nR\thinspace \Delta T$, with **all** moles: $n=3$
- $\gamma=\frac53$, $\frac75$ → $C_V=\dfrac R{\gamma-1}$: $\frac32R$ and $\frac52R$
- change of internal energy → only the kept part, not the whole heat

**3. What do I want, and what is equal to what?**

- I want: $\Delta U$ of the mixture.
- **My strategy:** **Work and energy belong to the same rise of temperature.** For $1$ K: how much work, how much energy? The ratio of these two gives the answer directly.

**4. Which concept, and why?**

- $W=nR\thinspace \Delta T$: From $PV=nRT$ at constant $P$. All $3$ moles push together.
- energies add: $\Delta U=(2\cdot\frac32R+1\cdot\frac52R)\thinspace \Delta T$. Each gas takes its own part.

📖 **Not clear yet? Read:** [Lesson 3: Fixed or free lid](./00-learn.md#3-heating-with-a-fixed-or-a-free-lid) · [Kinetic Theory, lesson 9: Mixtures](../11-Kinetic-Theory-of-Gases/00-learn.md#9-mixtures-weigh-by-moles)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Work and energy belong to the same rise of temperature.** For $1$ K: how much work, how much energy? The ratio of these two gives the answer directly.

**Step 1.** For $1$ K the mixture does the work $3R$.

**Step 2.** For $1$ K it keeps the energy $\ 2\cdot\dfrac32R+1\cdot\dfrac52R=5.5R$.

**Step 3.** Compare:

$$\dfrac{\Delta U}W=\dfrac{\underbrace{5.5R}_{\text{kept, for 1 K}}}{\underbrace{3R}_{\text{work, for 1 K}}}\quad\Rightarrow\quad\Delta U=\dfrac{5.5}3\times66=121\ \mathrm J$$

**✅ Answer.** $121$ J

**🔍 Does it make sense?** For a pure monatomic gas $\Delta U=1.5W=99$ J, for a pure diatomic gas $2.5W=165$ J. The mixture lies between. ✓

**🩺 Postmortem**

- **Where students slip:** Giving the heat $187$ J ($121+66$). Asked is only $\Delta U$.
- **Remember:** At constant pressure: $W:\Delta U:Q=R:C_V:C_P$ (for mixtures with the mean values).

</details>

---

<a id="ja4"></a>
### JA4 · Engine drives a heat pump

`JEE Advanced 2025 · Paper 2` · one or more correct · ★★☆

![JA4 Engine drives a heat pump](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A Carnot engine with the hot side at $1000$ K has the efficiency $0.4$ and takes $150$ J per cycle from it. All its work drives a **heat pump** with the coefficient of performance $10$, whose hot side is at $300$ K. Which are correct?

- **(A)** The engine gives $60$ J of work per cycle.
- **(B)** The cold side of the engine is at $600$ K.
- **(C)** The cold side of the heat pump is at $270$ K.
- **(D)** The hot side of the heat pump gets $540$ J per cycle.

**What it tests:** Two machines, one work between them.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** An engine makes work out of heat. This work goes into a second machine, which pumps heat from a cold place into a room at $300$ K.

**2. What do the words tell me?**

- efficiency $0.4$ → work $=0.4\times$ the heat taken in
- heat pump → we want the heat at the **hot** side. So its number is $\dfrac{\text{heat to the hot side}}{\text{work}}$
- all its work drives the pump → the same $W$ stands in both machines

**3. What do I want, and what is equal to what?**

- I want: Four statements: work, two temperatures and one heat.
- **My strategy:** Go along the energy: **heat 150 J $\to$ work of the engine $\to$ heat of the pump.** The temperatures follow from the efficiency and from the number $10$.

**4. Which concept, and why?**

- $\eta=1-\dfrac{T_2}{T_1}$: Carnot engine, $T_1$ hot, $T_2$ cold.
- heat pump: $\dfrac{Q_{hot}}W=\dfrac{T_{hot}}{T_{hot}-T_{cold}}$: The Carnot engine turned round: $\frac W{Q_{hot}}=1-\frac{T_{cold}}{T_{hot}}$, upside down.

📖 **Not clear yet? Read:** [Lesson 8: Engines](./00-learn.md#8-engines-never-everything) · [Lesson 9: Refrigerators](./00-learn.md#9-refrigerators-heat-uphill)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** Go along the energy: **heat 150 J $\to$ work of the engine $\to$ heat of the pump.** The temperatures follow from the efficiency and from the number $10$.

**Step 1.** Engine, work: $\ W=0.4\times150=60$ J. **(A) true.**

**Step 2.** Engine, cold side: $\ 0.4=1-\dfrac{T_2}{1000}$, so $T_2=600$ K. **(B) true.**

**Step 3.** Pump, cold side: $\ 10=\dfrac{300}{300-T}$, so $300-T=30$ and $T=270$ K. **(C) true.**

**Step 4.** Pump, heat to the hot side:

$$\underbrace{10\times60=600\ \mathrm J}_{\text{to the hot side}}=\underbrace{540\ \mathrm J}_{\text{from the cold side}}+\underbrace{60\ \mathrm J}_{\text{work}}$$

**(D) false:** $540$ J is the other side.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** The pump delivers $600$ J with only $60$ J of work. The $540$ J come free from the cold air outside. ✓

**🩺 Postmortem**

- **Where students slip:** Mixing up refrigerator and heat pump. For a refrigerator the number belongs to the cold side, for a heat pump to the hot side.
- **Remember:** Draw one arrow picture per machine: hot, cold, work. Hot $=$ cold $+$ work.

</details>

---

<a id="ja5"></a>
### JA5 · Five engines in a row

`JEE Advanced 2026 · Paper 1` · numerical value · ★★☆

![JA5 Five engines in a row](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

Five Carnot engines, each with the efficiency $\eta$, work between six heat reservoirs. The heat that one engine throws out is taken in completely by the next one. The first engine takes in $Q_0$. All together do the work $W$, and $\dfrac W{Q_0}=\dfrac{211}{243}$. Find $\eta$.

**What it tests:** Follow what is thrown away, not what is won.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The first engine uses a part of the heat and passes the rest on. The next one does the same with this rest, and so on, five times.

**2. What do the words tell me?**

- thrown out heat is taken in completely → nothing gets lost between the engines
- each with $\eta$ → each engine passes on the part $1-\eta$ of what it gets
- $\frac{211}{243}$ → $243=3^5$: a hint for a fifth power

**3. What do I want, and what is equal to what?**

- I want: $\eta$ of one engine.
- **My strategy:** Adding five works is long. Shorter: **all work = first heat $-$ last thrown out heat.** The last heat is easy: five times the same factor.

**4. Which concept, and why?**

- heat passed on $=(1-\eta)\times$ heat taken in: What is not work goes on to the next engine.

📖 **Not clear yet? Read:** [Lesson 8: Engines](./00-learn.md#8-engines-never-everything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** Adding five works is long. Shorter: **all work = first heat $-$ last thrown out heat.** The last heat is easy: five times the same factor.

**Step 1.** After five engines the heat $(1-\eta)^5Q_0$ is left.

**Step 2.** Balance of the whole row:

$$\underbrace{\dfrac{211}{243}}_{\text{all the work}}=\underbrace{1}_{\text{heat taken in}}-\underbrace{(1-\eta)^5}_{\text{left at the end}}$$

**Step 3.** $(1-\eta)^5=\dfrac{32}{243}=\left(\dfrac23\right)^5$, so $1-\eta=\dfrac23$ and $\eta=\dfrac13$.

**✅ Answer.** $\eta=\dfrac13\approx0.33$

**🔍 Does it make sense?** Works one by one: $\frac13+\frac29+\frac4{27}+\frac8{81}+\frac{16}{243}=\frac{81+54+36+24+16}{243}=\frac{211}{243}$. ✓

**🩺 Postmortem**

- **Where students slip:** Writing $5\eta=\frac{211}{243}$. Each engine gets less heat than the one before.
- **Remember:** Chains of equal losses: work with the part that **remains**. It is multiplied each time.

</details>

---

<a id="ja6"></a>
### JA6 · Four steps in a V-T picture

`JEE Advanced 2025 · Paper 2` · numerical value · ★★★

![JA6 Four steps in a V-T picture](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

An ideal monatomic gas ($n$ mol) goes through a cycle $W\to X\to Y\to Z\to W$ of alternating **adiabatic** and **isobaric** steps, $W\to X$ being adiabatic. The volumes at $W$, $X$, $Y$ are $64$, $125$ and $250\ \mathrm{cm^3}$. At $W$ the temperature is such that $nRT=1$ J. Find the heat absorbed on the path $X\to Y$ (in J).

**What it tests:** The answer needs only two of the four steps.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** First the gas expands alone and cools ($W\to X$). Then it is heated at constant pressure and its volume doubles ($X\to Y$). Only this second step is asked.

**2. What do the words tell me?**

- adiabatic $W\to X$ → $TV^{\gamma-1}$ is constant, with $\gamma-1=\frac23$
- isobaric $X\to Y$ → constant pressure: $T$ grows like $V$. The volume doubles, so $T$ doubles
- $64$, $125$ → $4^3$ and $5^3$: made for the power $\frac23$
- $nRT=1$ J at $W$ → we never need $n$ or $T$ alone, only the product $nRT$

**3. What do I want, and what is equal to what?**

- I want: $Q$ on $X\to Y$.
- **My strategy:** Follow the number $nRT$ from point to point: **$W$ (1 J) $\to X\to Y$.** Then the heat at constant pressure is $\frac52$ times the growth of $nRT$.

**4. Which concept, and why?**

- $Q=nC_P\thinspace \Delta T=\frac52\thinspace nR\thinspace \Delta T$: Constant pressure, monatomic: $C_P=\underbrace{\tfrac32R}_{\text{3 ways}}+\underbrace{R}_{\text{work}}=\frac52R$.

📖 **Not clear yet? Read:** [Lesson 3: Fixed or free lid](./00-learn.md#3-heating-with-a-fixed-or-a-free-lid) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Lesson 7: Round trips](./00-learn.md#7-round-trips) · [Kinetic Theory, lesson 8: From freedom to specific heat](../11-Kinetic-Theory-of-Gases/00-learn.md#8-from-freedom-to-specific-heat)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** Follow the number $nRT$ from point to point: **$W$ (1 J) $\to X\to Y$.** Then the heat at constant pressure is $\frac52$ times the growth of $nRT$.

**Step 1.** $W\to X$: $\ nRT_X=1\times\left(\dfrac{64}{125}\right)^{2/3}=\left(\dfrac45\right)^2=0.64$ J.

**Step 2.** $X\to Y$: the volume doubles at constant pressure, so $\ nRT_Y=2\times0.64=1.28$ J.

**Step 3.** Heat:

$$Q=\underbrace{\tfrac52}_{\text{monatomic, P constant}}\times\underbrace{(1.28-0.64)}_{\text{growth of nRT}}=1.6\ \mathrm J$$

**✅ Answer.** $1.6$ J

**🔍 Does it make sense?** Of the $1.6$ J the part $\frac25$ is work: $0.64$ J. Directly: $P\thinspace \Delta V=nR\thinspace \Delta T=0.64$ J. ✓

**🩺 Postmortem**

- **Where students slip:** Looking for the pressure or for $n$. Both are not needed.
- **Remember:** In many cycles it is enough to carry $nRT$ $(=PV)$ from point to point.

</details>

---

<a id="ja7"></a>
### JA7 · Heater on the left side

`JEE Advanced 2021 · Paper 2 (paragraph)` · paragraph, two questions · ★★★

![JA7 Heater on the left side](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

An insulated cylinder is divided by a smooth **insulating** partition. Each side holds $1$ mol of an ideal gas with $C_V=2R$, volume $V_0$ and temperature $T_0$. A weak heater on the left slowly gives the heat $Q$. The partition moves until the right volume is $\dfrac{V_0}2$. **(i)** Find $\dfrac{T_R}{T_0}$ for the right gas. **(ii)** Find $\dfrac Q{RT_0}$.

**What it tests:** One gas after the other, then the whole container.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The heater warms the left gas. It expands and squeezes the right gas. The right gas gets no heat, but it gets work, so it also becomes hotter.

**2. What do the words tell me?**

- insulating partition → the right gas gets no heat: adiabatic
- slowly, smooth → the pressures on both sides are always equal
- $C_V=2R$ → $C_P=2R+R=3R$, so $\gamma=\frac32$
- right volume $\frac{V_0}2$ → the left volume is then $2V_0-\frac{V_0}2=\frac32V_0$

**3. What do I want, and what is equal to what?**

- I want: (i) $T_R$. (ii) The heat $Q$.
- **My strategy:** (i) Look only at the **right** gas: squeezed to one half without heat. (ii) Look at the **whole container**: it does no work on the outside. So **all heat = energy gained by left gas + energy gained by right gas.**

**4. Which concept, and why?**

- $TV^{\gamma-1}=$ constant: For the right gas, $\gamma-1=\frac12$.
- $\dfrac{PV}T=$ constant: For the left gas: $1$ mole, no leak.
- Why no work in (ii)?: The outer walls do not move. The work of the left gas goes into the right gas, it stays inside the container.

📖 **Not clear yet? Read:** [Lesson 1: The energy account](./00-learn.md#1-the-energy-account-of-a-gas) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** (i) Look only at the **right** gas: squeezed to one half without heat. (ii) Look at the **whole container**: it does no work on the outside. So **all heat = energy gained by left gas + energy gained by right gas.**

**Step 1.** (i) Right gas: $\ T_R=T_0\cdot2^{1/2}=\sqrt2\thinspace T_0$.

**Step 2.** Its pressure: $\ P=P_0\cdot2^{3/2}=2\sqrt2\thinspace P_0$. The left gas has the same pressure.

**Step 3.** Left gas: pressure $2\sqrt2$ times, volume $\dfrac32$ times, so $\ T_L=2\sqrt2\cdot\dfrac32\thinspace T_0=3\sqrt2\thinspace T_0$.

**Step 4.** (ii) Whole container:

$$Q=\underbrace{2R\thinspace (3\sqrt2-1)T_0}_{\text{left gas gets hotter}}+\underbrace{2R\thinspace (\sqrt2-1)T_0}_{\text{right gas gets hotter}}=4(2\sqrt2-1)\thinspace RT_0$$

**✅ Answer.** (i) $\sqrt2$; (ii) $4(2\sqrt2-1)\approx7.3$

**🔍 Does it make sense?** $T_L=4.24T_0$ and $T_R=1.41T_0$: the heated gas is much hotter. ✓

**🩺 Postmortem**

- **Where students slip:** In (ii) counting only the left gas, or adding its work a second time.
- **Remember:** If work only goes from one part to the other, take **both parts together** as one system.

</details>

---

<a id="ja8"></a>
### JA8 · The bubble that rings

`JEE Advanced 2020 · Paper 2` · numerical value · ★★★

![JA8 The bubble that rings](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A spherical bubble in water has the radius $R$. The pressure inside and the pressure of the water are both $p_0$. The bubble is squeezed **adiabatically** until its radius is $R-a$, with $a\ll R$. The work done is $(4\pi p_0Ra^2)\thinspace X$. Find $X$ for $\gamma=\dfrac{41}{30}$.

**What it tests:** A small squeeze: the force grows from zero.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** At the start inside and outside push equally, so no extra force is needed. When the bubble gets smaller, the pressure inside grows a little. We must push against this **extra** pressure.

**2. What do the words tell me?**

- both $p_0$ → at the start the net pressure is zero. Only the **extra** pressure $\Delta p$ costs work
- $a\ll R$ → keep only the first small terms
- adiabatically → $pV^\gamma$ constant: it gives $\Delta p$ for a small $\Delta V$

**3. What do I want, and what is equal to what?**

- I want: The number $X$.
- **My strategy:** Like a spring: the resistance starts at $0$ and grows evenly to its last value. So **work = $\frac12\times$ final extra pressure $\times$ change of volume.**

**4. Which concept, and why?**

- $\dfrac{\Delta p}{p_0}=\gamma\thinspace \dfrac{\Delta V}V$: From $pV^\gamma=$ constant: $1\%$ less volume gives $\gamma\%$ more pressure (small changes).
- $\Delta V=4\pi R^2a$: Surface of the sphere times the thin layer $a$.

📖 **Not clear yet? Read:** [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Lesson 2: Work is an area](./00-learn.md#2-work-is-an-area)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** Like a spring: the resistance starts at $0$ and grows evenly to its last value. So **work = $\frac12\times$ final extra pressure $\times$ change of volume.**

**Step 1.** Change of volume: $\ \dfrac{\Delta V}V=\dfrac{4\pi R^2a}{\frac43\pi R^3}=\dfrac{3a}R$.

**Step 2.** Extra pressure at the end: $\ \Delta p=\gamma p_0\cdot\dfrac{3a}R$.

**Step 3.** Work:

$$W=\underbrace{\tfrac12}_{\text{starts at zero}}\cdot\underbrace{\gamma p_0\dfrac{3a}R}_{\text{extra pressure at the end}}\cdot\underbrace{4\pi R^2a}_{\text{change of volume}}=4\pi p_0Ra^2\cdot\dfrac{3\gamma}2$$

**Step 4.** $X=\dfrac32\cdot\dfrac{41}{30}=2.05$.

**✅ Answer.** $X=2.05$

**🔍 Does it make sense?** $W$ goes with $a^2$, as for a spring ($\frac12kx^2$). This is why bubbles in water can swing and make a sound. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $W=p_0\thinspace \Delta V$. This goes with $a$, but the question says $a^2$: the water already pushes with $p_0$.
- **Remember:** If a force starts at zero and grows evenly, its mean value is one half of the last value.

</details>

---

<a id="ja9"></a>
### JA9 · Isothermal, isochoric, adiabatic

`JEE Advanced 2026 · Paper 1` · one or more correct · ★★★

![JA9 Isothermal, isochoric, adiabatic](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A monatomic ideal gas goes round: isothermal expansion $a\to b$ from $V_1$ to $V_2$, cooling at constant volume $b\to c$, adiabatic compression $c\to a$. With the heat input $Q_{in}$ and output $Q_{out}$ the efficiency is $\eta=\dfrac{Q_{in}-Q_{out}}{Q_{in}}$. Which are correct? ($\ln2\approx0.7$)

- **(A)** If $\frac{V_2}{V_1}=8$: the heat released on $bc$ is smaller than the heat absorbed on $ab$.
- **(B)** For a given $\frac{V_2}{V_1}$, $\eta$ does not depend on the temperature of the isothermal step.
- **(C)** If $\frac{V_2}{V_1}=8$: $T_a=4T_c$.
- **(D)** If $\frac{V_2}{V_1}=8$: $P_a=4P_b$.

**What it tests:** Where does heat go in, where does it go out?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** On $a\to b$ the gas gets heat and works. On $b\to c$ it throws heat away. On $c\to a$ no heat flows, we only push it back to the start.

**2. What do the words tell me?**

- isothermal $a\to b$ → $T_a=T_b=T$. Heat in $=$ work $=nRT\ln\frac{V_2}{V_1}$
- constant volume $b\to c$ → heat out $=nC_V(T-T_c)$
- adiabatic $c\to a$ → no heat. It connects $T_c$ with $T$: $\ TV^{2/3}$ constant

**3. What do I want, and what is equal to what?**

- I want: True or false for four statements.
- **My strategy:** Only two steps have heat. **Write $Q_{in}$ and $Q_{out}$ with $T$ and the ratio $r=\frac{V_2}{V_1}$.** Then all statements can be read off.

**4. Which concept, and why?**

- $T_c=T\left(\dfrac{V_1}{V_2}\right)^{2/3}$: Adiabatic between $c$ (volume $V_2$) and $a$ (volume $V_1$).
- $C_V=\frac32R$: Monatomic, $3$ ways.

📖 **Not clear yet? Read:** [Lesson 4: Constant temperature](./00-learn.md#4-constant-temperature-slowly-in-a-water-bath) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Lesson 7: Round trips](./00-learn.md#7-round-trips) · [Lesson 8: Engines](./00-learn.md#8-engines-never-everything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** Only two steps have heat. **Write $Q_{in}$ and $Q_{out}$ with $T$ and the ratio $r=\frac{V_2}{V_1}$.** Then all statements can be read off.

**Step 1.** For $r=8$: $\ 8^{2/3}=4$, so $T_c=\dfrac T4$. **(C) true.**

**Step 2.** Isothermal: $PV$ is constant, so $P_a=8P_b$, not $4P_b$. **(D) false.**

**Step 3.** For $r=8$ compare the heats:

$$\underbrace{nRT\ln8=2.1\thinspace nRT}_{\text{heat in, a to b}}\quad\text{and}\quad\underbrace{\tfrac32nR\cdot\tfrac34T=1.1\thinspace nRT}_{\text{heat out, b to c}}$$

Out is smaller than in. **(A) true.**

**Step 4.** In general $\ \eta=1-\dfrac{\frac32\left(1-r^{-2/3}\right)}{\ln r}$. The temperature has cancelled. **(B) true.**

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $\eta=1-\frac{1.125}{2.1}\approx0.46$. The Carnot limit between $T$ and $\frac T4$ is $0.75$. Smaller, as it must be. ✓

**🩺 Postmortem**

- **Where students slip:** In (D) using the factor $4$ of the temperature for the pressure too. $a$ and $b$ lie on the **isothermal**.
- **Remember:** Before you calculate a cycle, write behind each step: heat in, heat out or no heat.

</details>

---

<a id="ja10"></a>
### JA10 · Four systems, four answers

`JEE Advanced 2022 · Paper 1` · matching list · ★★★

![JA10 Four systems, four answers](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

Match the change of the internal energy (size, rounded). **I:** $10^{-3}$ kg of water at $100\thinspace \mathrm{^\circ C}$ becomes steam at $10^5$ Pa; the volume grows from $10^{-6}$ to $10^{-3}\ \mathrm{m^3}$; $L=2250$ kJ/kg. **II:** $0.2$ mol of a rigid diatomic gas at $500$ K expands at constant pressure from $V$ to $3V$ ($R=8$). **III:** $1$ mol of a monatomic gas is compressed adiabatically from $\frac13\ \mathrm{m^3}$ and $2$ kPa to one eighth of the volume. **IV:** $3$ mol of a diatomic gas that **can vibrate** get $9$ kJ of heat at constant pressure. Values: (P) $2$ kJ, (Q) $7$ kJ, (R) $4$ kJ, (S) $5$ kJ, (T) $3$ kJ.

- **(A)** I–T, II–R, III–S, IV–Q
- **(B)** I–S, II–P, III–T, IV–P
- **(C)** I–P, II–R, III–T, IV–Q
- **(D)** I–Q, II–R, III–S, IV–T

**What it tests:** Four short questions about one quantity.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Four different systems. In each one we ask only: how much energy does it keep?

**2. What do the words tell me?**

- water to steam → heat in minus work on the air
- rigid diatomic → $5$ ways: $C_V=\frac52R$
- adiabatically → no heat: find the new temperature or the new $PV$
- can vibrate → $2$ more ways: $f=7$, $C_V=\frac72R$, $C_P=\frac92R$

**3. What do I want, and what is equal to what?**

- I want: $\Delta U$ for I, II, III and IV.
- **My strategy:** For each system choose the shorter way: **(a) $\Delta U=Q-W$** if heat is given (I, IV), or **(b) $\Delta U=nC_V\thinspace \Delta T$** if the temperature can be found (II, III).

**4. Which concept, and why?**

- $Q=\Delta U+W$: The first law, the energy account of the gas: heat that comes in $=$ energy the gas keeps $+$ work it does.
- $\Delta U=\dfrac f2\thinspace \Delta(PV)$: Because $U=\frac f2nRT$ and $nRT=PV$. Handy when $P$ and $V$ are given.
- $\Delta U:Q=C_V:C_P$ at constant $P$: For $f=7$: $7:9$. Seven parts of nine are kept.

📖 **Not clear yet? Read:** [Lesson 1: The energy account](./00-learn.md#1-the-energy-account-of-a-gas) · [Lesson 3: Fixed or free lid](./00-learn.md#3-heating-with-a-fixed-or-a-free-lid) · [Lesson 5: No heat: the quick push](./00-learn.md#5-no-heat-the-quick-push) · [Kinetic Theory, lesson 8: From freedom to specific heat](../11-Kinetic-Theory-of-Gases/00-learn.md#8-from-freedom-to-specific-heat)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** For each system choose the shorter way: **(a) $\Delta U=Q-W$** if heat is given (I, IV), or **(b) $\Delta U=nC_V\thinspace \Delta T$** if the temperature can be found (II, III).

**Step 1.** I:

$$\underbrace{2.25\ \mathrm{kJ}}_{\text{heat}}-\underbrace{0.1\ \mathrm{kJ}}_{\text{work on the air}}\approx2.15\ \mathrm{kJ}$$

This is (P).

**Step 2.** II: constant pressure, three times the volume, so $T$ goes from $500$ to $1500$ K. $\ \Delta U=0.2\times\dfrac52\times8\times1000=4000$ J: (R).

**Step 3.** III: $\ T$ grows by $8^{2/3}=4$ times, so $PV$ too. $\ P_1V_1=\dfrac23$ kJ. $\ \Delta U=\dfrac32\left(4-1\right)\times\dfrac23=3$ kJ: (T).

**Step 4.** IV: $\ \Delta U=\dfrac79\times9=7$ kJ: (Q).

**✅ Answer.** I–P, II–R, III–T, IV–Q: option (C)

**🔍 Does it make sense?** All four values are different and all stand in the list. ✓

**🩺 Postmortem**

- **Where students slip:** In IV taking $\frac57$ (rigid molecule): $6.4$ kJ is not in the list. The words "can vibrate" change $f$.
- **Remember:** In matching questions start with the surest line. II alone removes one option, III another one.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Thermodynamics, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2020 Paper 1 and 2, 2021 Paper 2, 2022 Paper 1, 2023 Paper 1, 2025 Paper 2, 2026 Paper 1. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. JA4, JA5, JA6 and JA9 also agree with the official keys of 2025 and 2026. For the years before 2025 the official papers print no answers; there we rely on our own calculation and on the options.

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
