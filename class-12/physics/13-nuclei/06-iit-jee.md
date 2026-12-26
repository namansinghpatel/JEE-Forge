# Nuclei — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) How much is gone? · [JM2](#jm2) When is it safe? · [JM3](#jm3) Half of a half-life · [JM4](#jm4) Two deuterons become helium · [JM5](#jm5) Splitting a heavy nucleus · [JM6](#jm6) Energy into mass · [JM7](#jm7) Two doors · [JM8](#jm8) Half of the time · [JM9](#jm9) Half-life against mean life · [JM10](#jm10) Until the ratio is e

**🟥 JEE Advanced** — [JA1](#ja1) Third and seventh half-life · [JA2](#ja2) Alpha or beta · [JA3](#ja3) The clock in the rock · [JA4](#ja4) Which particles left? · [JA5](#ja5) Counting alpha particles · [JA6](#ja6) Two pieces fly apart · [JA7](#ja7) How much blood is in a body? · [JA8](#ja8) Lead in uranium · [JA9](#ja9) A reactor heats water · [JA10](#ja10) Protons are bound less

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
| remains / has decayed | $\left(\frac12\right)^k$ / one minus it |
| mean life | $\frac1\lambda$, longer than the half-life |
| two ways of decay | $\lambda$ adds, half-life becomes shorter |
| daughter to mother $=k$ | rest $\frac1{k+1}$ (numbers!) |
| binding energy per nucleon | multiply by the number of nucleons |
| at rest, splits | equal momenta, light one gets more energy |
| $\beta^-$, $\beta^+$ | lower number $+1$, $-1$ |
| produced at a constant rate | $\frac{dN}{dt}=\alpha-\lambda N$ |

Two kinds of questions: **clock** (how many are left? count the halvings) and **money** (energy after minus before). Decide first which one it is.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · How much is gone?

`JEE Main 2023 · 15 April, Shift 1` · single correct · ★☆☆

![JM1 How much is gone?](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The half-life of a radioactive nucleus is $5$ years. Which fraction of the original sample decays in $15$ years?

- **(A)** $\dfrac18$
- **(B)** $\dfrac34$
- **(C)** $\dfrac78$
- **(D)** $\dfrac14$

**What it tests:** Left or gone?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Every $5$ years half of the rest decays. The question asks for the decayed part, not for the rest.

**2. What do the words tell me?**

- $5$ years, $15$ years → three half-lives
- decays → one minus the rest

**3. What do I want, and what is equal to what?**

- I want: $1-\frac N{N_0}$.
- **My strategy:** **Halve three times, then take away from the whole.**

**4. Which concept, and why?**

- $\dfrac N{N_0}=\left(\dfrac12\right)^{t/T}$: $T$ is the half-life. After each half-life half is left.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Halve three times, then take away from the whole.**

**Step 1.** Gone:

$$\underbrace{1}_{\text{all}}-\underbrace{\Big(\dfrac12\Big)^3}_{\text{left}}=\dfrac78$$

**✅ Answer.** (C) $\dfrac78$

**🔍 Does it make sense?** $\frac12+\frac14+\frac18=\frac78$ ✓.

**🩺 Postmortem**

- **Where students slip:** Ticking the rest $\frac18$, option (A).
- **Remember:** Read: remains or decays?

</details>

---

<a id="jm2"></a>
### JM2 · When is it safe?

`JEE Main 2022 · 28 July, Shift 1` · numerical value · ★☆☆

![JM2 When is it safe?](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A fresh source with a half-life of $2$ h $30$ min radiates $64$ times as strongly as the safe level allows. After how many hours can one work safely with it?

**What it tests:** How often halve?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The radiation falls to a half in each half-life. We need as many halvings as it takes from $64$ to $1$.

**2. What do the words tell me?**

- $64$ times → $64=2^6$
- $2$ h $30$ min → $2.5$ h
- safely → level $1$

**3. What do I want, and what is equal to what?**

- I want: The time.
- **My strategy:** **Number of halvings × half-life.**

**4. Which concept, and why?**

- $\dfrac N{N_0}=\left(\dfrac12\right)^{t/T}$: $T$ is the half-life. After each half-life half is left.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving) · [Lesson 9: Clicks per second](./00-learn.md#9-clicks-per-second)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Number of halvings × half-life.**

**Step 1.** Time:

$$t=\underbrace{6}_{\text{halvings}}\cdot\underbrace{2.5\ \mathrm h}_{\text{half-life}}=15\ \mathrm h$$

**✅ Answer.** $15$ hours

**🔍 Does it make sense?** $64\to32\to16\to8\to4\to2\to1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Reading $2$ h $30$ min as $2.3$ h.
- **Remember:** Write the factor as a power of $2$.

</details>

---

<a id="jm3"></a>
### JM3 · Half of a half-life

`JEE Main 2021 · 27 August, Shift 1` · single correct · ★☆☆

![JM3 Half of a half-life](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

There are $10^{10}$ radioactive nuclei with a half-life of $1$ minute. How many are left after $30$ seconds?

- **(A)** $2\times10^{10}$
- **(B)** $7\times10^9$
- **(C)** $10^5$
- **(D)** $4\times10^{10}$

**What it tests:** Not a quarter.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** After half of the half-life we do not lose a quarter. The same factor must work twice to give a half.

**2. What do the words tell me?**

- $30$ s of $1$ min → exponent $\frac12$
- left → $\left(\frac12\right)^{1/2}=\frac1{\sqrt2}$

**3. What do I want, and what is equal to what?**

- I want: $N$.
- **My strategy:** **Half to the power of time over half-life.**

**4. Which concept, and why?**

- $\dfrac N{N_0}=\left(\dfrac12\right)^{t/T}$: $T$ is the half-life. After each half-life half is left.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Half to the power of time over half-life.**

**Step 1.** Rest:

$$N=\underbrace{10^{10}}_{\text{start}}\cdot\underbrace{\dfrac1{\sqrt2}}_{\text{half a half-life}}=0.707\times10^{10}\approx7\times10^9$$

**✅ Answer.** (B) $7\times10^9$

**🔍 Does it make sense?** $\frac1{\sqrt2}\cdot\frac1{\sqrt2}=\frac12$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\frac34$: $7.5\times10^9$.
- **Remember:** Decay: equal factors in equal times.

</details>

---

<a id="jm4"></a>
### JM4 · Two deuterons become helium

`JEE Main 2025 · 2 April, Shift 2` · single correct · ★☆☆

![JM4 Two deuterons become helium](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

Two deuterons fuse to a helium nucleus. Binding energy per nucleon: deuteron $1.1$ MeV, helium $7.0$ MeV. The released energy is

- **(A)** $26.8$ MeV
- **(B)** $8.1$ MeV
- **(C)** $23.6$ MeV
- **(D)** $5.9$ MeV

**What it tests:** Count the nucleons.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** In helium the nucleons are bound much more strongly. The difference of the binding energies is set free.

**2. What do the words tell me?**

- per nucleon → multiply by the number of nucleons
- two deuterons → $2\cdot2$ nucleons
- helium → $4$ nucleons

**3. What do I want, and what is equal to what?**

- I want: The energy.
- **My strategy:** **After minus before.**

**4. Which concept, and why?**

- released energy $=$ binding energy after $-$ before: Binding energy = (energy per nucleon) × (number of nucleons). More binding means energy set free.

📖 **Not clear yet? Read:** [Lesson 4: Count the money: Q](./00-learn.md#4-count-the-money-q) · [Lesson 6: Joining](./00-learn.md#6-joining)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **After minus before.**

**Step 1.** Released:

$$\underbrace{4\cdot7.0}_{\text{helium}}-\underbrace{4\cdot1.1}_{\text{two deuterons}}=28-4.4=23.6\ \mathrm{MeV}$$

**✅ Answer.** (C) $23.6$ MeV

**🔍 Does it make sense?** Positive: fusion of light nuclei gives energy ✓.

**🩺 Postmortem**

- **Where students slip:** Subtracting the values per nucleon: $5.9$, option (D).
- **Remember:** Per nucleon × number.

</details>

---

<a id="jm5"></a>
### JM5 · Splitting a heavy nucleus

`JEE Main 2024 · 27 January, Shift 1` · numerical value · ★☆☆

![JM5 Splitting a heavy nucleus](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A nucleus with $236$ nucleons and $7.6$ MeV per nucleon splits into two nuclei with $118$ nucleons and $8.6$ MeV per nucleon. Find the released energy in MeV.

**What it tests:** Each nucleon gains a little.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The number of nucleons stays. Each one is bound by $1$ MeV more than before.

**2. What do the words tell me?**

- $236$, $118+118$ → same number
- $7.6\to8.6$ → gain of $1$ MeV each

**3. What do I want, and what is equal to what?**

- I want: The energy.
- **My strategy:** **Gain per nucleon × number of nucleons.**

**4. Which concept, and why?**

- released energy $=$ binding energy after $-$ before: Binding energy = (energy per nucleon) × (number of nucleons). More binding means energy set free.

📖 **Not clear yet? Read:** [Lesson 4: Count the money: Q](./00-learn.md#4-count-the-money-q) · [Lesson 5: Splitting](./00-learn.md#5-splitting)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Gain per nucleon × number of nucleons.**

**Step 1.** Released:

$$\underbrace{236}_{\text{nucleons}}\cdot\underbrace{(8.6-7.6)}_{\text{gain each}}=236\ \mathrm{MeV}$$

**✅ Answer.** $236$ MeV

**🔍 Does it make sense?** Typical for fission: about $200$ MeV ✓.

**🩺 Postmortem**

- **Where students slip:** Counting only one of the two pieces: $118$.
- **Remember:** Fission: about $1$ MeV per nucleon.

</details>

---

<a id="jm6"></a>
### JM6 · Energy into mass

`JEE Main 2024 · 8 April, Shift 1` · single correct · ★☆☆

![JM6 Energy into mass](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The binding energy of a nucleus is given as $18\times10^8$ J. The difference between the mass of all nucleons and the mass of the nucleus is

- **(A)** $20\ \mathrm{\mu g}$
- **(B)** $2\ \mathrm{\mu g}$
- **(C)** $10\ \mathrm{\mu g}$
- **(D)** $0.2\ \mathrm{\mu g}$

**What it tests:** Divide by $c^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The missing mass has become binding energy.

**2. What do the words tell me?**

- binding energy → $\Delta m\thinspace c^2$
- difference of the masses → $\Delta m$
- $\mathrm{\mu g}$ → $10^{-9}$ kg

**3. What do I want, and what is equal to what?**

- I want: $\Delta m$.
- **My strategy:** **Energy over $c^2$, then change the unit.**

**4. Which concept, and why?**

- $E=\Delta m\thinspace c^2$: Mass and energy.

📖 **Not clear yet? Read:** [Lesson 2: The missing mass](./00-learn.md#2-the-missing-mass)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Energy over $c^2$, then change the unit.**

**Step 1.** Mass:

$$\Delta m=\dfrac{\underbrace{18\times10^8}_{\text{energy}}}{\underbrace{9\times10^{16}}_{\text{c squared}}}=2\times10^{-8}\ \mathrm{kg}=20\ \mathrm{\mu g}$$

**✅ Answer.** (A) $20\ \mathrm{\mu g}$

**🔍 Does it make sense?** $2\times10^{-8}$ kg $=2\times10^{-5}$ g ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $c$ instead of $c^2$, or losing a zero when changing to $\mathrm{\mu g}$.
- **Remember:** $c^2=9\times10^{16}$.

> For one single nucleus this energy is far too large (real values are near $10^{-10}$ J). The method is what counts here.

</details>

---

<a id="jm7"></a>
### JM7 · Two doors

`JEE Main 2022 · 26 June, Shift 2` · single correct · ★☆☆

![JM7 Two doors](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A nucleus can decay in two ways. The half-life of the first is $3.0$ h, of the second $4.5$ h. The effective half-life is

- **(A)** $3.75$ hours
- **(B)** $0.56$ hours
- **(C)** $0.26$ hours
- **(D)** $1.80$ hours

**What it tests:** Two doors empty a room faster.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Both ways are open at the same time. So the sample decays faster than with each way alone.

**2. What do the words tell me?**

- two ways → the rates add
- effective → shorter than the shortest one

**3. What do I want, and what is equal to what?**

- I want: $T$.
- **My strategy:** **Add the reciprocals, like resistors in parallel.**

**4. Which concept, and why?**

- $\lambda=\lambda_1+\lambda_2$, $\ \dfrac1T=\dfrac1{T_1}+\dfrac1{T_2}$: Two ways to decay at the same time: the rates add.

📖 **Not clear yet? Read:** [Lesson 11: Two doors, and chains](./00-learn.md#11-two-doors-and-chains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Add the reciprocals, like resistors in parallel.**

**Step 1.** Together:

$$T=\dfrac{\underbrace{3.0\cdot4.5}_{\text{product}}}{\underbrace{3.0+4.5}_{\text{sum}}}=\dfrac{13.5}{7.5}=1.8\ \mathrm h$$

**✅ Answer.** (D) $1.80$ hours

**🔍 Does it make sense?** Shorter than $3$ h ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the average: $3.75$, option (A).
- **Remember:** Two ways: $\lambda$ adds.

</details>

---

<a id="jm8"></a>
### JM8 · Half of the time

`JEE Main 2020 · 3 September, Shift 1` · single correct · ★☆☆

![JM8 Half of the time](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

After the time $t$ the fraction $\frac9{16}$ of a radioactive material is left. Which fraction was left after $\frac t2$?

- **(A)** $\dfrac34$
- **(B)** $\dfrac45$
- **(C)** $\dfrac35$
- **(D)** $\dfrac78$

**What it tests:** The same factor twice.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** In equal times the rest shrinks by the same factor. Two halves of the time: the factor works twice.

**2. What do the words tell me?**

- after $t$ → factor $\frac9{16}$
- after $\frac t2$ → root of it

**3. What do I want, and what is equal to what?**

- I want: The factor for half of the time.
- **My strategy:** **Which number gives $\frac9{16}$ when it is multiplied by itself?**

**4. Which concept, and why?**

- $N=N_0e^{-\lambda t}$, $\ \lambda=\dfrac{\ln2}T$: For any time. $\frac1\lambda$ is the mean life.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Which number gives $\frac9{16}$ when it is multiplied by itself?**

**Step 1.** Twice the same:

$$\underbrace{x}_{\text{first half}}\cdot\underbrace{x}_{\text{second half}}=\dfrac9{16}\quad\Rightarrow\quad x=\dfrac34$$

**✅ Answer.** (A) $\dfrac34$

**🔍 Does it make sense?** More than $\frac9{16}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the middle between $1$ and $\frac9{16}$.
- **Remember:** Half the time: root of the factor.

</details>

---

<a id="jm9"></a>
### JM9 · Half-life against mean life

`JEE Main 2021 · 1 September, Shift 2` · single correct · ★★☆

![JM9 Half-life against mean life](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The half-life of the element $x$ is equal to the mean life of the element $y$. At the start both have the same number of atoms. Then

- **(A)** $x$ decays faster than $y$
- **(B)** $y$ decays faster than $x$
- **(C)** both decay equally fast at first, later differently
- **(D)** both decay equally fast always

**What it tests:** Two different times.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The mean life is longer than the half-life. If the half-life of $x$ is as long as the mean life of $y$, then $y$ must be the quicker one.

**2. What do the words tell me?**

- half-life → $\frac{0.693}\lambda$
- mean life → $\frac1\lambda$
- same number → compare only $\lambda$

**3. What do I want, and what is equal to what?**

- I want: Which $\lambda$ is larger.
- **My strategy:** **Set the two times equal and compare the $\lambda$.**

**4. Which concept, and why?**

- $N=N_0e^{-\lambda t}$, $\ \lambda=\dfrac{\ln2}T$: For any time. $\frac1\lambda$ is the mean life.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Set the two times equal and compare the $\lambda$.**

**Step 1.** Equal times:

$$\underbrace{\dfrac{0.693}{\lambda_x}}_{\text{half-life of x}}=\underbrace{\dfrac1{\lambda_y}}_{\text{mean life of y}}\quad\Rightarrow\quad\lambda_x=0.693\thinspace \lambda_y$$

**Step 2.** $\lambda_y$ is larger: $y$ decays faster.

**✅ Answer.** (B) $y$ decays faster than $x$

**🔍 Does it make sense?** With $T_x=1$ h the half-life of $y$ is $0.69$ h ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that both times are the same thing.
- **Remember:** Half-life = $0.693$ × mean life.

</details>

---

<a id="jm10"></a>
### JM10 · Until the ratio is e

`JEE Main 2022 · 29 July, Shift 2` · numerical value · ★★☆

![JM10 Until the ratio is e](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

Two materials $A$ and $B$ have the decay constants $25\lambda$ and $16\lambda$ and the same number of nuclei at the start. After the time $\frac1{a\lambda}$ the ratio of the nuclei of $B$ to those of $A$ is $e$. Find $a$.

**What it tests:** Difference in the exponent.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** $A$ decays faster, so in the course of time $B$ has more and more nuclei compared with $A$.

**2. What do the words tell me?**

- same number at the start → $N_0$ cancels
- ratio $e$ → exponent equal to $1$
- $B$ to $A$ → larger over smaller

**3. What do I want, and what is equal to what?**

- I want: $t$.
- **My strategy:** **Divide the two exponential laws: the exponents are subtracted.**

**4. Which concept, and why?**

- $N=N_0e^{-\lambda t}$, $\ \lambda=\dfrac{\ln2}T$: For any time. $\frac1\lambda$ is the mean life.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Divide the two exponential laws: the exponents are subtracted.**

**Step 1.** Ratio:

$$\dfrac{N_B}{N_A}=\dfrac{\underbrace{e^{-16\lambda t}}_{\text{B}}}{\underbrace{e^{-25\lambda t}}_{\text{A}}}=e^{9\lambda t}=e^1\quad\Rightarrow\quad t=\dfrac1{9\lambda}$$

**✅ Answer.** $a=9$

**🔍 Does it make sense?** $25-16=9$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing the constants instead of subtracting them.
- **Remember:** Quotient of powers: subtract the exponents.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Third and seventh half-life

`JEE Advanced 2023 · Paper 2` · numerical value · ★☆☆

![JA1 Third and seventh half-life](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Two radioactive sources have the same activity at $t=0$. $A_1$ is the activity of the first when it has just completed its third half-life, $A_2$ that of the second when it has just completed its seventh. Find $\frac{A_1}{A_2}$.

**What it tests:** Count the halvings.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The two half-lives may be different. This does not matter: only the number of halvings is asked.

**2. What do the words tell me?**

- same activity → $A_0$ cancels
- third, seventh → $\frac1{2^3}$ and $\frac1{2^7}$

**3. What do I want, and what is equal to what?**

- I want: The ratio.
- **My strategy:** **Compare the numbers of halvings.**

**4. Which concept, and why?**

- $A=\dfrac{A_0}{2^k}$: After $k$ half-lives. Activity falls like the number.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving) · [Lesson 9: Clicks per second](./00-learn.md#9-clicks-per-second)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Compare the numbers of halvings.**

**Step 1.** Ratio:

$$\dfrac{A_1}{A_2}=\dfrac{\underbrace{1/2^3}_{\text{three}}}{\underbrace{1/2^7}_{\text{seven}}}=2^4=16$$

**✅ Answer.** $16$

**🔍 Does it make sense?** Four halvings of difference ✓.

**🩺 Postmortem**

- **Where students slip:** Searching for the half-lives. They are not needed.
- **Remember:** Halvings: only the difference counts.

</details>

---

<a id="ja2"></a>
### JA2 · Alpha or beta

`JEE Advanced 2021 · Paper 1` · single correct · ★☆☆

![JA2 Alpha or beta](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A nucleus with the half-life $20$ minutes decays with a probability of $60\thinspace \%$ by alpha decay and of $40\thinspace \%$ by beta decay. At first there are $1000$ nuclei. The number of alpha decays in the first hour is

- **(A)** $50$
- **(B)** $75$
- **(C)** $350$
- **(D)** $525$

**What it tests:** First all decays, then the share.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The half-life $20$ minutes already belongs to both ways together. So we first count all decays, then divide them up.

**2. What do the words tell me?**

- $20$ min, one hour → three half-lives
- $1000$ nuclei → $125$ are left
- $60\thinspace \%$ → share of the **decayed** ones

**3. What do I want, and what is equal to what?**

- I want: The number of alpha decays.
- **My strategy:** **Decayed nuclei × share.**

**4. Which concept, and why?**

- $\dfrac N{N_0}=\left(\dfrac12\right)^{t/T}$: $T$ is the half-life. After each half-life half is left.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving) · [Lesson 11: Two doors, and chains](./00-learn.md#11-two-doors-and-chains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Decayed nuclei × share.**

**Step 1.** Alpha:

$$\underbrace{(1000-125)}_{\text{decayed}}\cdot\underbrace{0.6}_{\text{share}}=525$$

**✅ Answer.** (D) $525$

**🔍 Does it make sense?** Beta: $350$. Together $875$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $60\thinspace \%$ of the rest: $75$, option (B).
- **Remember:** Share of the decayed nuclei, not of the rest.

</details>

---

<a id="ja3"></a>
### JA3 · The clock in the rock

`JEE Advanced 2019 · Paper 1` · single correct · ★★☆

![JA3 The clock in the rock](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Potassium-40 decays into stable calcium-40 with the decay constant $4.5\times10^{-10}$ per year, or into stable argon-40 with $0.5\times10^{-10}$ per year. All calcium-40 and argon-40 of the sample come from potassium. After $t\times10^9$ years the ratio of the stable nuclei to the potassium nuclei is $99$. $t$ is ($\ln10=2.3$)

- **(A)** $9.2$
- **(B)** $1.15$
- **(C)** $4.6$
- **(D)** $2.3$

**What it tests:** $99$ to $1$ means $1$ of $100$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Every decayed potassium nucleus is now calcium or argon. So the stable nuclei count the decayed ones.

**2. What do the words tell me?**

- two ways → constants add: $5\times10^{-10}$
- ratio $99$ → one of $100$ is left
- $\ln10=2.3$ → $\ln100=4.6$

**3. What do I want, and what is equal to what?**

- I want: $t$.
- **My strategy:** **Rest = $\frac1{100}$. Solve the exponential law for the time.**

**4. Which concept, and why?**

- $\lambda=\lambda_1+\lambda_2$, $\ \dfrac1T=\dfrac1{T_1}+\dfrac1{T_2}$: Two ways to decay at the same time: the rates add.
- $N=N_0e^{-\lambda t}$, $\ \lambda=\dfrac{\ln2}T$: For any time. $\frac1\lambda$ is the mean life.

📖 **Not clear yet? Read:** [Lesson 11: Two doors, and chains](./00-learn.md#11-two-doors-and-chains) · [Lesson 13: Clocks for millions of years](./00-learn.md#13-clocks-for-millions-of-years)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Rest = $\frac1{100}$. Solve the exponential law for the time.**

**Step 1.** Time:

$$t=\dfrac{\underbrace{\ln100}_{\text{rest 1/100}}}{\underbrace{5\times10^{-10}}_{\text{both ways}}}=\dfrac{4.6}{5\times10^{-10}}=9.2\times10^9\ \text{years}$$

**✅ Answer.** (A) $9.2$

**🔍 Does it make sense?** Half-life $1.4\times10^9$ years, $6.6$ halvings: $2^{6.6}\approx100$ ✓.

**🩺 Postmortem**

- **Where students slip:** Setting the rest to $\frac1{99}$, or using $\ln10$: $4.6$, option (C).
- **Remember:** Daughter over mother $=k$: rest $\frac1{k+1}$.

</details>

---

<a id="ja4"></a>
### JA4 · Which particles left?

`JEE Advanced 2023 · Paper 1` · matching list · ★☆☆

![JA4 Which particles left?](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

Match the decay with the particles that can be sent out: P: $^{238}_{92}\mathrm U\to{}^{234}_{91}\mathrm{Pa}$; Q: $^{214}_{82}\mathrm{Pb}\to{}^{210}_{82}\mathrm{Pb}$; R: $^{210}_{81}\mathrm{Tl}\to{}^{206}_{82}\mathrm{Pb}$; S: $^{228}_{91}\mathrm{Pa}\to{}^{224}_{88}\mathrm{Ra}$. (1) one $\alpha$, one $\beta^+$; (2) three $\beta^-$, one $\alpha$; (3) two $\beta^-$, one $\alpha$; (4) one $\alpha$, one $\beta^-$; (5) one $\alpha$, two $\beta^+$

- **(A)** P→4, Q→3, R→2, S→1
- **(B)** P→4, Q→1, R→2, S→5
- **(C)** P→5, Q→3, R→1, S→4
- **(D)** P→5, Q→1, R→3, S→2

**What it tests:** Two accounts: above and below.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Only alpha changes the upper number. So it tells the number of alphas. The lower number then tells the betas.

**2. What do the words tell me?**

- upper number → each $\alpha$: $-4$
- lower number → $\alpha$: $-2$, $\ \beta^-$: $+1$, $\ \beta^+$: $-1$

**3. What do I want, and what is equal to what?**

- I want: The number of $\alpha$ and $\beta$.
- **My strategy:** **Upper number first → alphas. Then balance the lower number.**

**4. Which concept, and why?**

- $\alpha$: $(-4,-2)$, $\ \beta^-$: $(0,+1)$, $\ \beta^+$: $(0,-1)$: Change of the upper and the lower number.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of rays](./00-learn.md#7-three-kinds-of-rays)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Upper number first → alphas. Then balance the lower number.**

**Step 1.** Everywhere the upper number falls by $4$: one $\alpha$ each.

**Step 2.** P:

$$\underbrace{92-2}_{\text{after alpha}}=\underbrace{90}_{\text{needed: 91}}\quad\Rightarrow\quad\text{one }\beta^-,\ \text{P}\to4$$

**Step 3.** Q: $82-2=80$, needed $82$: two $\beta^-$, 3. $\ $ R: $81-2=79$, needed $82$: three $\beta^-$, 2.

**Step 4.** S: $91-2=89$, needed $88$: one $\beta^+$, 1.

**✅ Answer.** (A) P→4, Q→3, R→2, S→1

**🔍 Does it make sense?** All four numbers are different ✓.

**🩺 Postmortem**

- **Where students slip:** Giving $\beta^-$ the change $-1$: the nucleus loses a minus, so its charge grows.
- **Remember:** $\beta^-$: lower number $+1$.

</details>

---

<a id="ja5"></a>
### JA5 · Counting alpha particles

`JEE Advanced 2020 · Paper 1 (Chemistry)` · numerical value · ★★☆

![JA5 Counting alpha particles](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

Uranium-238 decays by alpha and beta particles to lead-206. A rock had $68\times10^{-6}$ g of uranium-238 at first. The number of alpha particles in three half-lives is $Z\times10^{18}$. Find $Z$. ($N_A=6.022\times10^{23}$)

**What it tests:** Eight for each nucleus.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** One uranium nucleus sends out several alpha particles on its long way to lead. We count them with the upper number.

**2. What do the words tell me?**

- $238\to206$ → $32$ less: $8$ alphas
- three half-lives → $\frac78$ decayed
- $68\times10^{-6}$ g → number $\frac m{238}N_A$

**3. What do I want, and what is equal to what?**

- I want: The number of alphas.
- **My strategy:** **Nuclei at the start × part decayed × alphas per nucleus.**

**4. Which concept, and why?**

- $N_0=\dfrac mMN_A$: Number of nuclei.
- $\dfrac N{N_0}=\left(\dfrac12\right)^{t/T}$: $T$ is the half-life. After each half-life half is left.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of rays](./00-learn.md#7-three-kinds-of-rays) · [Lesson 8: Halving](./00-learn.md#8-halving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Nuclei at the start × part decayed × alphas per nucleus.**

**Step 1.** $N_0=\dfrac{68\times10^{-6}}{238}\cdot6.022\times10^{23}=1.72\times10^{17}$.

**Step 2.** Alphas:

$$\underbrace{1.72\times10^{17}}_{\text{start}}\cdot\underbrace{\dfrac78}_{\text{decayed}}\cdot\underbrace{8}_{\text{each}}=1.2\times10^{18}$$

**✅ Answer.** $Z=1.2$

**🔍 Does it make sense?** $\frac78\cdot8=7$ alphas per nucleus on average ✓.

**🩺 Postmortem**

- **Where students slip:** Counting only one alpha per nucleus.
- **Remember:** Number of alphas: difference of the upper numbers over $4$.

> All steps after uranium are very fast compared with its half-life. So every decayed uranium nucleus is practically at once lead.

</details>

---

<a id="ja6"></a>
### JA6 · Two pieces fly apart

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★☆

![JA6 Two pieces fly apart](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A heavy nucleus $N$ at rest splits into $P$ and $Q$. $\delta=M_N-M_P-M_Q$. $E_P$, $E_Q$ are the kinetic energies, $v_P$, $v_Q$ the speeds. Which statements are true?

- **(A)** $E_P+E_Q=c^2\delta$
- **(B)** $E_P=\left(\dfrac{M_P}{M_P+M_Q}\right)c^2\delta$
- **(C)** $\dfrac{v_P}{v_Q}=\dfrac{M_Q}{M_P}$
- **(D)** The momentum of $P$ and of $Q$ has the size $c\sqrt{2\mu\delta}$ with $\mu=\dfrac{M_PM_Q}{M_P+M_Q}$.

**What it tests:** Equal momenta, unequal energies.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The nucleus was at rest. So the two pieces fly in opposite directions with equal momenta. The lighter one is faster and gets more energy.

**2. What do the words tell me?**

- at rest → momenta equal in size
- $\delta$ → energy $\delta c^2$ is set free
- two pieces → share it

**3. What do I want, and what is equal to what?**

- I want: $E$, $v$ and $p$.
- **My strategy:** **Momentum equal, energy sum known.** Write the energies with $p$.

**4. Which concept, and why?**

- $E=\dfrac{p^2}{2M}$: Same $p$: the lighter piece has more energy.
- $E_P+E_Q=\delta c^2$: Missing mass becomes motion.

📖 **Not clear yet? Read:** [Lesson 5: Splitting](./00-learn.md#5-splitting) · [Lesson 10: Who gets the energy?](./00-learn.md#10-who-gets-the-energy) · [Class 11 Rotation, Lesson 2: Only outside forces can move it](../../../class-11/physics/05-rotational-motion/00-learn.md#2-only-outside-forces-can-move-it)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Momentum equal, energy sum known.** Write the energies with $p$.

**Step 1.** Sum: **(A) true.** Equal momenta $M_Pv_P=M_Qv_Q$: $\dfrac{v_P}{v_Q}=\dfrac{M_Q}{M_P}$, **(C) true.**

**Step 2.** Energy:

$$\underbrace{\dfrac{p^2}{2M_P}+\dfrac{p^2}{2M_Q}}_{\text{both pieces}}=\dfrac{p^2}{2\mu}=\underbrace{\delta c^2}_{\text{released}}\quad\Rightarrow\quad p=c\sqrt{2\mu\delta}$$

**(D) true.**

**Step 3.** $E_P=\dfrac{M_Q}{M_P+M_Q}\thinspace \delta c^2$: above stands the **other** mass. **(B) false.**

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** $P$ very heavy: $E_P\to0$, like a gun with its bullet ✓.

**🩺 Postmortem**

- **Where students slip:** Giving the heavier piece more energy.
- **Remember:** Splitting from rest: energy goes to the light one.

</details>

---

<a id="ja7"></a>
### JA7 · How much blood is in a body?

`JEE Advanced 2017 · Paper 1` · numerical value · ★★☆

![JA7 How much blood is in a body?](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

Iodine-131 (half-life $8$ days) with the activity $2.4\times10^5$ Bq is injected into the blood and spreads evenly. After $11.5$ hours $2.5$ ml of blood have the activity $115$ Bq. How many litres of blood are there? ($e^x\approx1+x$ for small $x$, $\ln2\approx0.7$)

**What it tests:** First decay, then share out.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** In $11.5$ hours a little of the iodine has decayed. The rest is spread over the whole blood. The small sample shows how strongly it is thinned.

**2. What do the words tell me?**

- $11.5$ h of $8$ days → small: use $1-\lambda t$
- spreads evenly → activity proportional to volume
- $2.5$ ml: $115$ Bq → $46$ Bq per ml

**3. What do I want, and what is equal to what?**

- I want: The volume.
- **My strategy:** **Whole activity now over activity per ml.**

**4. Which concept, and why?**

- $A=A_0e^{-\lambda t}\approx A_0(1-\lambda t)$: For short times.

📖 **Not clear yet? Read:** [Lesson 9: Clicks per second](./00-learn.md#9-clicks-per-second)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Whole activity now over activity per ml.**

**Step 1.** $\lambda t=\dfrac{0.7\cdot11.5}{8\cdot24}=0.042$, so $A=2.4\times10^5\cdot0.958=2.3\times10^5$ Bq.

**Step 2.** Volume:

$$V=\dfrac{\underbrace{2.3\times10^5}_{\text{whole blood}}}{\underbrace{46}_{\text{per ml}}}=5000\ \mathrm{ml}=5\ \text{litres}$$

**✅ Answer.** $5$ litres

**🔍 Does it make sense?** This is the usual value for an adult ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to use the same unit for $11.5$ h and $8$ days.
- **Remember:** Thinning: whole activity over activity per volume.

</details>

---

<a id="ja8"></a>
### JA8 · Lead in uranium

`JEE Advanced 2024 · Paper 2 (Chemistry)` · numerical value · ★★☆

![JA8 Lead in uranium](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A sample was pure uranium-238 at first. In the course of time a part became lead-206. At the age of $P\times10^8$ years the ratio of the **mass** of lead to that of uranium is $7$. Find $P$. (Half-life $4.5\times10^9$ years)

**What it tests:** Mass is not number.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The law of decay counts nuclei. The question gives masses. A lead nucleus is lighter, so $7$ g of lead contain more than $7$ times as many nuclei as $1$ g of uranium.

**2. What do the words tell me?**

- ratio of masses $7$ → ratio of numbers $7\cdot\frac{238}{206}$
- pure at first → each lead nucleus was uranium
- age → $t=\frac T{\ln2}\ln\frac{N_0}N$

**3. What do I want, and what is equal to what?**

- I want: $t$.
- **My strategy:** **Masses → numbers → $\frac{N_0}N$ → time.**

**4. Which concept, and why?**

- $N=N_0e^{-\lambda t}$, $\ \lambda=\dfrac{\ln2}T$: For any time. $\frac1\lambda$ is the mean life.

📖 **Not clear yet? Read:** [Lesson 8: Halving](./00-learn.md#8-halving) · [Lesson 13: Clocks for millions of years](./00-learn.md#13-clocks-for-millions-of-years)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Masses → numbers → $\frac{N_0}N$ → time.**

**Step 1.** Numbers:

$$\dfrac{N_{Pb}}{N_U}=\underbrace{7}_{\text{masses}}\cdot\underbrace{\dfrac{238}{206}}_{\text{per nucleus}}=8.09\quad\Rightarrow\quad\dfrac{N_0}{N_U}=9.09$$

**Step 2.** $t=\dfrac{4.5\times10^9}{0.693}\cdot\ln9.09=\dfrac{4.5\times10^9\cdot2.207}{0.693}=143\times10^8$ years.

**✅ Answer.** $P\approx143$

**🔍 Does it make sense?** With $\frac{N_0}N=8$ it would be three half-lives, $135$. Here a little more ✓.

**🩺 Postmortem**

- **Where students slip:** Setting $\frac{N_0}N=8$ directly from the masses: $135$.
- **Remember:** Decay law: numbers, never masses of different nuclei.

</details>

---

<a id="ja9"></a>
### JA9 · A reactor heats water

`JEE Advanced 2026 · Paper 2` · single correct · ★★☆

![JA9 A reactor heats water](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A reactor produces a radioactive nuclide $X$ from $t=0$ on, $\alpha$ nuclei per second. Each decay gives the energy $E_0$, which heats a liquid (mass $m$, specific heat $s$). The decay constant is $\lambda$, no heat is lost. The rate at which the temperature rises is

- **(A)** $\dfrac{\alpha E_0}{ms}\left(1-e^{-\lambda t}\right)$
- **(B)** $\dfrac{\alpha E_0}{ms}\left(e^{\lambda t}-1\right)$
- **(C)** $\dfrac{\lambda E_0}{ms}\left(1-e^{-\lambda t}\right)$
- **(D)** $\dfrac{E_0}{ms}\left(\alpha-\lambda e^{-\lambda t}\right)$

**What it tests:** In and out.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** At first there are no nuclei, so there is no heat. The number grows, and with it the number of decays. In the end as many decay as are produced.

**2. What do the words tell me?**

- $\alpha$ per second → what comes in
- decays → $\lambda N$, what goes out, gives heat
- rate of temperature → power over $ms$

**3. What do I want, and what is equal to what?**

- I want: $\frac{dT}{dt}$.
- **My strategy:** **Number of decays per second × $E_0$ = $ms$ × rate of temperature.**

**4. Which concept, and why?**

- $\dfrac{dN}{dt}=\alpha-\lambda N$: In minus out.
- $\lambda N=\alpha\left(1-e^{-\lambda t}\right)$: Solution with $N=0$ at the start.

📖 **Not clear yet? Read:** [Lesson 12: A factory of nuclei](./00-learn.md#12-a-factory-of-nuclei)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Number of decays per second × $E_0$ = $ms$ × rate of temperature.**

**Step 1.** Power:

$$\underbrace{\alpha\left(1-e^{-\lambda t}\right)}_{\text{decays per second}}E_0=\underbrace{m\thinspace s\thinspace \dfrac{dT}{dt}}_{\text{heating}}\quad\Rightarrow\quad\dfrac{dT}{dt}=\dfrac{\alpha E_0}{ms}\left(1-e^{-\lambda t}\right)$$

**✅ Answer.** (A) $\dfrac{\alpha E_0}{ms}\left(1-e^{-\lambda t}\right)$

**🔍 Does it make sense?** $t=0$: no heating. Very late: $\frac{\alpha E_0}{ms}$, all that is produced decays ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\alpha E_0$ from the beginning.
- **Remember:** Test the options at $t=0$ and $t\to\infty$.

</details>

---

<a id="ja10"></a>
### JA10 · Protons are bound less

`JEE Advanced 2022 · Paper 1` · one or more correct · ★★★

![JA10 Protons are bound less](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

The electric repulsion of the protons changes the binding energy in a nucleus. All nucleons are spread evenly. $E_b^p$ is the binding energy of a proton, $E_b^n$ that of a neutron. Which statements are true?

- **(A)** $E_b^p-E_b^n$ is proportional to $Z(Z-1)$.
- **(B)** $E_b^p-E_b^n$ is proportional to $A^{-1/3}$.
- **(C)** $E_b^p-E_b^n$ is positive.
- **(D)** $E_b^p$ grows if the nucleus sends out a positron.

**What it tests:** What do protons have in addition?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The nuclear force treats protons and neutrons alike. Only protons repel each other. This makes their binding weaker.

**2. What do the words tell me?**

- repulsion of pairs → number of pairs $\frac{Z(Z-1)}2$
- spread evenly → distance grows with the radius, $R\propto A^{1/3}$
- positron sent out → one proton becomes a neutron

**3. What do I want, and what is equal to what?**

- I want: The difference $E_b^p-E_b^n$.
- **My strategy:** **The difference is just the electric energy, with a minus.**

**4. Which concept, and why?**

- $E_{el}\propto\dfrac{Z(Z-1)}{A^{1/3}}$: Pairs of protons over the radius.

📖 **Not clear yet? Read:** [Lesson 1: A drop of nuclear water](./00-learn.md#1-a-drop-of-nuclear-water) · [Lesson 3: The mountain of iron](./00-learn.md#3-the-mountain-of-iron)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **The difference is just the electric energy, with a minus.**

**Step 1.** Difference:

$$E_b^p-E_b^n\propto-\dfrac{\underbrace{Z(Z-1)}_{\text{pairs}}}{\underbrace{A^{1/3}}_{\text{radius}}}$$

**(A) true, (B) true.**

**Step 2.** It is negative: protons are bound less strongly. **(C) false.**

**Step 3.** Positron sent out: $Z$ becomes smaller by one, less repulsion, so $E_b^p$ grows. **(D) true.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** This is why heavy nuclei need more neutrons than protons ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the minus and ticking (C).
- **Remember:** Repulsion weakens the binding.

> Here $E_b^p$ stands for the electric energy of all protons together. For one single proton the factor would be $(Z-1)$. As far as we know, the official answer is (A), (B), (D).

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Nuclear Physics, papers 2020 to 2025. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2020 Paper 1, 2021 Papers 1 and 2, 2022 Paper 1, 2023 Papers 1 and 2, 2024 Paper 2, 2026 Paper 2. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. Two older ones (2017 Paper 1, 2019 Paper 1) are retold from published copies of the papers; the published answers agree. The answer of 2026 is printed in the official paper and agrees. For 2020 to 2024 we rely on our own calculation.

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
