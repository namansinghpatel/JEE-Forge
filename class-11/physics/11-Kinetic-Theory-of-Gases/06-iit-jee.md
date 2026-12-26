# Kinetic Theory of Gases — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Mean free path in a hotter gas · [JM2](#jm2) Two pistons, two masses · [JM3](#jm3) How much hydrogen, how much oxygen? · [JM4](#jm4) rms speed and average speed · [JM5](#jm5) A molecule that vibrates · [JM6](#jm6) An unusual path · [JM7](#jm7) Bubble in a pool · [JM8](#jm8) A gas that is not ideal · [JM9](#jm9) True statements · [JM10](#jm10) Two gases are mixed

**🟥 JEE Advanced** — [JA1](#ja1) Two gases, one vessel · [JA2](#ja2) What more freedom does · [JA3](#ja3) Hydrogen with helium · [JA4](#ja4) Listening to one atom · [JA5](#ja5) Piston held by a spring · [JA6](#ja6) Squeeze a mixture · [JA7](#ja7) The falling partition · [JA8](#ja8) Gas pushes a spring · [JA9](#ja9) One container, two stories · [JA10](#ja10) Heat leaks through the wall

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

## 🔎 Main or Advanced?

![How the two exams ask](./assets/iit-jee/jguide.webp)

![Read the words, write the equations](./assets/iit-jee/jwalls.webp)

<details><summary>📝 Text version (copy / search)</summary>

| | JEE Main | JEE Advanced |
|---|---|---|
| Ideas in one question | one, at most two | two to four, one after the other |
| Typical start | "The ratio is ...", "The value is ..." | a machine: piston, partition, spring, mixture |
| Answer | one of four, or a number | one **or more** correct, a number, a paragraph, matching lists |
| Wrong options | made from one typical slip | every statement is a small question of its own |
| What decides | speed and formulas by heart | reading: which walls, what is constant, what is conserved |
| Your time | 1 to 2 minutes | 3 to 6 minutes |

| The question says | You write |
|---|---|
| conducting wall | same $T$ on both sides at the end |
| insulated from outside | total $Q=0$, so $\Delta U=-W$ |
| fixed wall | no work at this wall, volume constant |
| free, smooth piston | the forces on it balance |
| free piston against air | pressure constant: heat $nC_P\thinspace\Delta T$ |
| spring | length and natural length: does it pull or push? |
| no leak | $n$ of each part stays the same |
| mixture | average $C_V$ and $M$ (by moles), never $\gamma$ |

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Mean free path in a hotter gas

`JEE Main 2023 · 13 April, Shift 2` · single correct · ★☆☆

![JM1 Mean free path in a hotter gas](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

At STP the mean free path in a gas is $1500\thinspace d$ ($d$ = diameter of a molecule). The gas is heated to $373$ K, and the **pressure stays at its standard value**. The new mean free path is about

- **(A)** $1098\thinspace d$
- **(B)** $2049\thinspace d$
- **(C)** $750\thinspace d$
- **(D)** $1500\thinspace d$

**What it tests:** Which quantity is held fixed, and what does it do to the number of molecules per volume?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** A molecule flies straight until it hits another one. The average straight piece is the **mean free path** $\lambda$. The gas gets hotter while its pressure stays the same. So the gas must take more space.

**2. What do the words tell me?**

- STP → the start is at $0\thinspace \mathrm{^\circ C}$, that is $T_1=273$ K
- pressure stays → $P$ is the same before and after. The **volume** is not fixed
- $1500\thinspace d$ → $d$ is only the unit of length here. The answer will also be "a number times $d$"

**3. What do I want, and what is equal to what?**

- I want: The new $\lambda$ at $T_2=373$ K.
- **My strategy:** The path is long when there are few molecules in each cubic metre. So the real question is: **how does the number of molecules per cubic metre change?** Everything else stays the same.

**4. Which concept, and why?**

- $\lambda=\dfrac1{\sqrt2\thinspace \pi d^2n}$: A flying molecule sweeps a tube with the cross-section $\pi d^2$. The more molecules per $\mathrm{m^3}$ (this is $n$), the earlier it hits one. The $\sqrt2$ is there because the others move too.
- $n=\dfrac P{k_BT}$: This is the gas law $PV=Nk_BT$ divided by $V$, with $n=\dfrac NV$. Careful: here $n$ means molecules per $\mathrm{m^3}$, **not** moles.

📖 **Not clear yet? Read:** [Lesson 10: The mean free path](./00-learn.md#10-the-mean-free-path) · [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** The path is long when there are few molecules in each cubic metre. So the real question is: **how does the number of molecules per cubic metre change?** Everything else stays the same.

**Step 1.** Put the second formula into the first one: $\ \lambda=\dfrac{k_BT}{\sqrt2\thinspace \pi d^2P}$.

**Step 2.** Look at what can change. $k_B$, $d$ and $P$ stay the same. Only $T$ changes. So $\lambda\propto T$.

**Step 3.** New path compared with old path:

$$\underbrace{\dfrac{\lambda_2}{\lambda_1}}_{\text{how much longer}}=\underbrace{\dfrac{T_2}{T_1}}_{\text{how much hotter}}=\dfrac{373}{273}=1.366$$

**Step 4.** $\lambda_2=1.366\times1500\thinspace d=2049\thinspace d$.

**✅ Answer.** (B) about $2049\thinspace d$

**🔍 Does it make sense?** Hotter at the same pressure: the gas expands, the molecules stand farther apart, the path gets **longer**. $2049\gt1500$. ✓

**🩺 Postmortem**

- **Where students slip:** $1098\thinspace d$ comes from the ratio upside down. And if the **volume** were fixed, $\lambda$ would not change at all.
- **Remember:** First ask: is $P$ fixed or is $V$ fixed? $P$ fixed: $\lambda\propto T$. $V$ fixed: $\lambda$ does not change.

**One step further.** Same heating in a closed steel bottle. New $\lambda$? → still $1500\thinspace d$: $n$ is the same

</details>

---

<a id="jm2"></a>
### JM2 · Two pistons, two masses

`IIT-JEE 1998 (today: Main level)` · single correct · ★☆☆

![JM2 Two pistons, two masses](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

Containers $A$ and $B$ hold the **same** ideal gas at the same $T$ and the same volume $V$; the masses are $m_A$ and $m_B$. Both expand **isothermally** to $2V$. The pressure falls by $\Delta p$ in $A$ and by $1.5\thinspace \Delta p$ in $B$. Then

- **(A)** $4m_A=9m_B$
- **(B)** $2m_A=3m_B$
- **(C)** $3m_A=2m_B$
- **(D)** $9m_A=4m_B$

**What it tests:** Is the **change** of $P$ also proportional to the mass?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Two equal boxes, the same gas, the same temperature. Only the **amount** of gas is different. Both are allowed to grow to twice the volume. The pressure falls in both, but more in $B$.

**2. What do the words tell me?**

- same gas → same molar mass $M$. So more mass means more moles, in the same ratio
- isothermally → the temperature does not change during the expansion
- falls **by** $\Delta p$ → this is the **difference** (before minus after), not the pressure itself

**3. What do I want, and what is equal to what?**

- I want: The ratio of the masses, $m_A$ to $m_B$.
- **My strategy:** For each box: **fall of pressure = pressure before $-$ pressure after.** If we write this fall with the number of moles, the two given falls tell us the two amounts of gas.

**4. Which concept, and why?**

- $P=\dfrac{n_{mol}RT}V$: The gas law. With $R$, $T$ and $V$ equal in both boxes, only the number of moles $n_{mol}$ makes a difference.
- $n_{mol}=\dfrac mM$: Moles $=$ mass divided by molar mass. $M$ is the same in both boxes, so moles and mass go together.

📖 **Not clear yet? Read:** [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** For each box: **fall of pressure = pressure before $-$ pressure after.** If we write this fall with the number of moles, the two given falls tell us the two amounts of gas.

| Box | Pressure before | Pressure after | Fall (from the question) |
|---|---|---|---|
| $A$ | $\dfrac{n_ART}V$ | $\dfrac{n_ART}{2V}$ | $\dfrac{n_ART}{2V}=\Delta p$ |
| $B$ | $\dfrac{n_BRT}V$ | $\dfrac{n_BRT}{2V}$ | $\dfrac{n_BRT}{2V}=1.5\thinspace \Delta p$ |

**Step 1.** For each box:

$$\underbrace{\dfrac{n_{mol}RT}V}_{\text{pressure before}}-\underbrace{\dfrac{n_{mol}RT}{2V}}_{\text{pressure after}}=\underbrace{\dfrac{n_{mol}RT}{2V}}_{\text{fall of pressure}}$$

**Step 2.** Divide the line of $B$ by the line of $A$. $R$, $T$ and $V$ cancel: $\ \dfrac{n_B}{n_A}=\dfrac{1.5\thinspace \Delta p}{\Delta p}=\dfrac32$.

**Step 3.** Same gas, so the masses have the same ratio: $\ \dfrac{m_B}{m_A}=\dfrac32$.

**Step 4.** Multiply crosswise: $\ 3m_A=2m_B$.

**✅ Answer.** (C) $3m_A=2m_B$

**🔍 Does it make sense?** $B$ has the larger fall, so it must hold **more** gas: $m_B=1.5\thinspace m_A$. ✓

**🩺 Postmortem**

- **Where students slip:** Reading the ratio the wrong way round: $B$ has the larger fall, so $B$ has **more** gas.
- **Remember:** At constant $T$, twice the volume means half the pressure. The fall is then half of the first pressure, and it grows with the amount of gas.

</details>

---

<a id="jm3"></a>
### JM3 · How much hydrogen, how much oxygen?

`JEE Main 2022 · 27 June, Shift 1` · single correct · ★★☆

![JM3 How much hydrogen, how much oxygen?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A mixture of $\mathrm{H_2}$ and $\mathrm{O_2}$ has volume $2000\ \mathrm{cm^3}$, temperature $300$ K, pressure $100$ kPa and mass $0.76$ g. Find $n(\mathrm{H_2}):n(\mathrm{O_2})$. Take $R=8.3\ \mathrm{J/(mol\thinspace K)}$.

- **(A)** $1:3$
- **(B)** $3:1$
- **(C)** $1:16$
- **(D)** $16:1$

**What it tests:** Two unknowns: which two equations?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Light hydrogen and heavy oxygen are mixed in one bottle. We know the pressure, volume and temperature of the mixture and its total mass. How many moles of each are inside?

**2. What do the words tell me?**

- mixture → both gases fill the whole bottle and have the same $T$
- $100$ kPa → the pressure of **both together**: $10^5$ Pa
- $2000\ \mathrm{cm^3}$ → must become $\mathrm{m^3}$: $1\ \mathrm{cm^3}=10^{-6}\ \mathrm{m^3}$, so $V=2\times10^{-3}\ \mathrm{m^3}$

**3. What do I want, and what is equal to what?**

- I want: $n_1$ (moles of $\mathrm{H_2}$) and $n_2$ (moles of $\mathrm{O_2}$), then their ratio.
- **My strategy:** Two unknowns need **two equations**. We can count the gas in two ways. (1) Moles of $\mathrm{H_2}$ $+$ moles of $\mathrm{O_2}$ $=$ all moles. (2) Mass of $\mathrm{H_2}$ $+$ mass of $\mathrm{O_2}$ $=$ whole mass.

**4. Which concept, and why?**

- $PV=(n_1+n_2)RT$: The gas law only counts molecules. It does not ask whether they are light or heavy. So it gives the total number of moles.
- mass $=$ moles $\times$ molar mass: One mole of $\mathrm{H_2}$ has $2$ g, one mole of $\mathrm{O_2}$ has $32$ g. Here light and heavy **do** matter.

📖 **Not clear yet? Read:** [Lesson 9: Mixtures](./00-learn.md#9-mixtures-weigh-by-moles) · [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** Two unknowns need **two equations**. We can count the gas in two ways. (1) Moles of $\mathrm{H_2}$ $+$ moles of $\mathrm{O_2}$ $=$ all moles. (2) Mass of $\mathrm{H_2}$ $+$ mass of $\mathrm{O_2}$ $=$ whole mass.

**Step 1.** First equation, count the moles:

$$\underbrace{n_1+n_2}_{\text{all moles}}=\underbrace{\dfrac{PV}{RT}}_{\text{what the gas law counts}}=\dfrac{10^5\times2\times10^{-3}}{8.3\times300}\approx0.080$$

**Step 2.** Second equation, weigh the gas (in grams):

$$\underbrace{2n_1}_{\text{mass of hydrogen}}+\underbrace{32n_2}_{\text{mass of oxygen}}=\underbrace{0.76}_{\text{whole mass}}$$

**Step 3.** From step 1: $n_1=0.080-n_2$. Put it into step 2: $\ 2(0.080-n_2)+32n_2=0.76$.

**Step 4.** So $0.16+30n_2=0.76$, $\ 30n_2=0.60$, $\ n_2=0.02$.

**Step 5.** $n_1=0.080-0.02=0.06$. The ratio is $0.06:0.02=3:1$.

**✅ Answer.** (B) $3:1$

**🔍 Does it make sense?** Mass: $0.06\times2+0.02\times32=0.12+0.64=0.76$ g. ✓

**🩺 Postmortem**

- **Where students slip:** $2000\ \mathrm{cm^3}$ is $2\times10^{-3}\ \mathrm{m^3}$, not $2\ \mathrm{m^3}$.
- **Remember:** Mixture with two unknown amounts: count once with the gas law (moles) and once with the balance (mass).

**One step further.** Partial pressure of the oxygen? → $25$ kPa (one mole in four)

</details>

---

<a id="jm4"></a>
### JM4 · rms speed and average speed

`JEE Main 2023 · 13 April, Shift 1` · single correct · ★☆☆

![JM4 rms speed and average speed](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

For oxygen at some temperature $v_{rms}=\left(1+\dfrac5x\right)^{1/2}v$, where $v$ is the **average** speed. With $\pi=\dfrac{22}7$ the value of $x$ is

- **(A)** $4$
- **(B)** $8$
- **(C)** $27$
- **(D)** $28$

**What it tests:** Do you know both speed formulas by heart?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** In a gas the molecules have many different speeds. There are two ways to make one "average speed" out of them. The question compares these two for the same gas.

**2. What do the words tell me?**

- $v_{rms}$ → square all speeds, take the mean, then take the root
- average speed $v$ → the plain mean of all speeds
- some temperature → $T$ is not given, so it must cancel. The same for the kind of gas
- $\pi=\frac{22}7$ → a hint: $\pi$ will stay in the ratio

**3. What do I want, and what is equal to what?**

- I want: The number $x$.
- **My strategy:** We know the ratio $\dfrac{v_{rms}}v$ in two ways: from **our formulas** and from **the question**. Both must be the same number.

**4. Which concept, and why?**

- $v_{rms}=\sqrt{\dfrac{3RT}M}$: It comes from energy: $\frac12Mv_{rms}^2=\frac32RT$ for one mole (three ways to move, each with $\frac12RT$).
- $v=\sqrt{\dfrac{8RT}{\pi M}}$: It comes from the speed curve of Maxwell. The proof is not asked in the exam. Learn it by heart.

📖 **Not clear yet? Read:** [Lesson 5: How fast?](./00-learn.md#5-how-fast)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** We know the ratio $\dfrac{v_{rms}}v$ in two ways: from **our formulas** and from **the question**. Both must be the same number.

**Step 1.** Square the given relation, so that the root disappears: $\ \dfrac{v_{rms}^2}{v^2}=1+\dfrac5x$.

**Step 2.** The same ratio from the formulas; $R$, $T$ and $M$ cancel: $\ \dfrac{3RT/M}{8RT/(\pi M)}=\dfrac{3\pi}8$.

**Step 3.** Both are the same number:

$$\underbrace{1+\dfrac5x}_{\text{from the question}}=\underbrace{\dfrac{3\pi}8}_{\text{from the formulas}}=\dfrac{3\times22}{8\times7}=\dfrac{33}{28}$$

**Step 4.** Split it: $\ \dfrac{33}{28}=\dfrac{28+5}{28}=1+\dfrac5{28}$. So $x=28$.

**✅ Answer.** (D) $x=28$

**🔍 Does it make sense?** $\sqrt{\frac{33}{28}}=1.09$: the rms speed is a little larger than the average speed. This is always so, because squaring gives the fast molecules more weight. ✓

**🩺 Postmortem**

- **Where students slip:** Using $v_{mp}=\sqrt{\frac{2RT}M}$ (the most frequent speed) for the average speed. Then the ratio is $\frac32$ and no option fits.
- **Remember:** Order of the speeds: $v_{mp}$ is the smallest, then $v_{avg}$, then $v_{rms}$. Their squares are as $2:\frac8\pi:3$.

</details>

---

<a id="jm5"></a>
### JM5 · A molecule that vibrates

`JEE Main 2021 · 17 March, Shift 2` · single correct · ★☆☆

![JM5 A molecule that vibrates](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A gas of polyatomic molecules has **two vibrational modes**. The ratio $\beta=\dfrac{C_P}{C_V}$ is

- **(A)** $1.02$
- **(B)** $1.2$
- **(C)** $1.25$
- **(D)** $1.35$

**What it tests:** How many degrees of freedom does **one** vibration give?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** A molecule can store energy in different ways: it can move, turn and shake (vibrate). When the gas is heated, the heat is shared among **all** these ways.

**2. What do the words tell me?**

- polyatomic → three or more atoms. Here we take a bent molecule (not a straight line), so it can turn about $3$ axes
- two vibrational modes → two different ways to shake, like two small springs

**3. What do I want, and what is equal to what?**

- I want: $\beta=\dfrac{C_P}{C_V}$, the same as $\gamma$.
- **My strategy:** $\gamma$ depends on one number only: in how many ways the molecule can store energy. So first **count the ways** ($f$). Then $C_V$, then $C_P$, then the ratio.

**4. Which concept, and why?**

- $C_V=\dfrac f2R$: Each way takes $\frac12R$ per mole for every kelvin.
- one vibration counts $2$: A shaking spring has two energies: the atoms **move**, and the spring is **stretched**. Two energies, two ways.
- $C_P=C_V+R$: At constant pressure the gas also pushes the piston. This work costs $R$ more per mole and kelvin.

📖 **Not clear yet? Read:** [Lesson 7: Degrees of freedom](./00-learn.md#7-degrees-of-freedom-where-energy-can-hide) · [Lesson 8: From freedom to specific heat](./00-learn.md#8-from-freedom-to-specific-heat)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** $\gamma$ depends on one number only: in how many ways the molecule can store energy. So first **count the ways** ($f$). Then $C_V$, then $C_P$, then the ratio.

| Way | How many | Counts | Together |
|---|---|---|---|
| moving ($x$, $y$, $z$) | $3$ | $1$ each | $3$ |
| turning | $3$ | $1$ each | $3$ |
| shaking | $2$ | $2$ each | $4$ |

**Step 1.** Count (see the table): $f=3+3+4=10$.

**Step 2.** $C_V=\dfrac{10}2R=5R$, and with a free piston:

$$C_P=\underbrace{5R}_{\text{10 ways, each R/2}}+\underbrace{R}_{\text{work on the piston}}=6R$$

**Step 3.** $\beta=\dfrac{6R}{5R}=1.2$.

**✅ Answer.** (B) $1.2$

**🔍 Does it make sense?** A polyatomic gas that does not shake has $f=6$ and $\gamma=1.33$. More ways bring $\gamma$ closer to $1$. $1.2\lt1.33$. ✓

**🩺 Postmortem**

- **Where students slip:** $f=8$ (one per vibration) gives $1.25$. It is there as option (C), waiting for you.
- **Remember:** Short formula: $\gamma=1+\dfrac2f$. And: moving $1$ each, turning $1$ each, shaking $2$ each.

**One step further.** $24$ vibrational modes (asked the same day, Shift 1)? → $f=54$, $\gamma=1.037$

</details>

---

<a id="jm6"></a>
### JM6 · An unusual path

`JEE Main 2019 · 10 April, Shift 2` · single correct · ★★☆

![JM6 An unusual path](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal gas follows $P=P_0\left[1-\dfrac12\left(\dfrac{V_0}V\right)^2\right]$. The volume goes from $V_0$ to $2V_0$. The temperature changes by

- **(A)** $\frac14\thinspace \frac{P_0V_0}R$
- **(B)** $\frac54\thinspace \frac{P_0V_0}R$
- **(C)** $\frac12\thinspace \frac{P_0V_0}R$
- **(D)** $\frac34\thinspace \frac{P_0V_0}R$

**What it tests:** Do you panic at a strange formula, or simply use $T=\frac{PV}{R}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** One mole of gas grows from $V_0$ to $2V_0$. On the way the pressure follows a strange formula. The formula tells us the pressure for every volume, nothing more.

**2. What do the words tell me?**

- one mole → the gas law is simply $PV=RT$
- follows $P=\ldots$ → put in any $V$ and you get the $P$ that belongs to it
- temperature changes by → only the difference $T_2-T_1$ is asked, not the way in between

**3. What do I want, and what is equal to what?**

- I want: $T_2-T_1$.
- **My strategy:** **Change of temperature = temperature at the end $-$ temperature at the start.** The temperature depends only on where the gas is now ($P$ and $V$), not on how it came there. So two points are enough.

**4. Which concept, and why?**

- $T=\dfrac{PV}R$: The gas law for one mole, solved for $T$. It holds at every point of every path.

📖 **Not clear yet? Read:** [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases) · [Lesson 12: Hidden processes](./00-learn.md#12-leaks-heights-and-hidden-processes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Change of temperature = temperature at the end $-$ temperature at the start.** The temperature depends only on where the gas is now ($P$ and $V$), not on how it came there. So two points are enough.

**Step 1.** **Start.** $V=V_0$, so $\dfrac{V_0}V=1$. $\ P_1=P_0\left(1-\dfrac12\right)=\dfrac{P_0}2$.

**Step 2.** $T_1=\dfrac{P_1V_0}R=\dfrac12\thinspace \dfrac{P_0V_0}R$.

**Step 3.** **End.** $V=2V_0$, so $\dfrac{V_0}V=\dfrac12$ and its square is $\dfrac14$. $\ P_2=P_0\left(1-\dfrac18\right)=\dfrac78P_0$.

**Step 4.** $T_2=\dfrac{P_2\cdot2V_0}R=\dfrac74\thinspace \dfrac{P_0V_0}R$.

**Step 5.** The strategy in symbols:

$$\underbrace{\dfrac74\thinspace \dfrac{P_0V_0}R}_{\text{temperature at the end}}-\underbrace{\dfrac24\thinspace \dfrac{P_0V_0}R}_{\text{temperature at the start}}=\dfrac54\thinspace \dfrac{P_0V_0}R$$

**✅ Answer.** (B) $\dfrac54\thinspace \dfrac{P_0V_0}R$

**🔍 Does it make sense?** Pressure and volume both grew, so the temperature must rise. Our result is positive. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting that the volume is $2V_0$ in $T_2$: that gives $\frac38$, not an option.
- **Remember:** A strange path is no reason to panic. For $T$ and for $U$ you need only the first and the last point. (For **work** you would need the whole path.)

**One step further.** Is $T$ always rising on this path from $V_0$ on? → yes: $T\propto V-\frac{V_0^2}{2V}$ grows with $V$

</details>

---

<a id="jm7"></a>
### JM7 · Bubble in a pool

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★★☆

![JM7 Bubble in a pool](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

An air bubble of $2.9\ \mathrm{cm^3}$ starts at the bottom of a pool $5$ m deep, where the water has $17\thinspace \mathrm{^\circ C}$. At the surface the water has $27\thinspace \mathrm{^\circ C}$. Volume of the bubble at the surface (in $\mathrm{cm^3}$)? ($g=10\ \mathrm{m/s^2}$, $\rho=10^3\ \mathrm{kg/m^3}$, $1$ atm $=10^5$ Pa.)

- **(A)** $2.0$
- **(B)** $4.2$
- **(C)** $3.0$
- **(D)** $4.5$

**What it tests:** Gas law **and** fluid pressure in one line.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** A bubble leaves the bottom of the pool and rises. On the way the water above it gets less and the water gets warmer. For both reasons the bubble grows.

**2. What do the words tell me?**

- air bubble → no air gets in or out: the number of moles stays the same
- $5$ m deep → at the bottom the water presses **in addition** to the air above the pool
- $17\thinspace \mathrm{^\circ C}$, $27\thinspace \mathrm{^\circ C}$ → gas laws need kelvin: $+273$ gives $290$ K and $300$ K

**3. What do I want, and what is equal to what?**

- I want: The volume $V_2$ at the surface.
- **My strategy:** **Moles at the bottom = moles at the surface.** From the gas law the moles are $\dfrac{PV}{RT}$. $R$ is the same, so $\dfrac{PV}T$ must be the same at both places.

**4. Which concept, and why?**

- $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$: The gas law for the same amount of gas at two moments.
- $P_1=P_{air}+\rho gh$: On every square metre at the depth $h$ lies a column of water with the weight $\rho gh$. The air lies on top of it.

📖 **Not clear yet? Read:** [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Moles at the bottom = moles at the surface.** From the gas law the moles are $\dfrac{PV}{RT}$. $R$ is the same, so $\dfrac{PV}T$ must be the same at both places.

|   | Bottom | Surface |
|---|---|---|
| Pressure | $10^5+\rho gh$ | $10^5$ Pa |
| Volume | $2.9\ \mathrm{cm^3}$ | $V_2=\thinspace ?$ |
| Temperature | $290$ K | $300$ K |

**Step 1.** Pressure of the water: $\ \rho gh=10^3\times10\times5=0.5\times10^5$ Pa. So $P_1=1.5\times10^5$ Pa.

**Step 2.** Same moles at both places:

$$\underbrace{\dfrac{P_1V_1}{T_1}}_{\text{at the bottom}}=\underbrace{\dfrac{P_2V_2}{T_2}}_{\text{at the surface}}\quad\Rightarrow\quad V_2=V_1\times\dfrac{P_1}{P_2}\times\dfrac{T_2}{T_1}$$

**Step 3.** Put in the values: $\ V_2=2.9\times1.5\times\dfrac{300}{290}$.

**Step 4.** $2.9\times\dfrac{300}{290}=3.0$, so $V_2=3.0\times1.5=4.5\ \mathrm{cm^3}$.

**✅ Answer.** (D) $4.5$

**🔍 Does it make sense?** The lower pressure alone makes it $1.5$ times larger ($4.35$). The warmer water adds a little: $4.5$. ✓

**🩺 Postmortem**

- **Where students slip:** Celsius in the ratio: $\frac{27}{17}$ gives nonsense. Kelvin always.
- **Remember:** Bubble problems: same moles, pressure with water at the bottom, temperature in kelvin.

</details>

---

<a id="jm8"></a>
### JM8 · A gas that is not ideal

`JEE Main 2024 · 6 April, Shift 1` · single correct · ★★★

![JM8 A gas that is not ideal](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

One mole of a real gas obeys $PV^2=RT$. Its molar specific heat at constant pressure is

- **(A)** $C_V+R$
- **(B)** $\frac R3+C_V$
- **(C)** $R$
- **(D)** $C_V+\frac R{2V}$

**What it tests:** Do you know **why** $C_P-C_V=R$, or only that it is so?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** One mole of a gas is heated a little at constant pressure. It becomes warmer **and** it expands, so it pushes the piston. But this gas does not obey $PV=RT$. It has its own law, $PV^2=RT$.

**2. What do the words tell me?**

- real gas → do not use $C_P-C_V=R$. This rule belongs to the ideal gas
- obeys $PV^2=RT$ → this law tells us how much the gas expands when it gets warmer
- at constant pressure → $P$ does not change, $V$ does

**3. What do I want, and what is equal to what?**

- I want: $C_P$: the heat for one mole and one kelvin at constant pressure.
- **My strategy:** **Heat given = energy the gas keeps + work it does on the piston.** The kept part is $C_V\thinspace dT$. So the only new thing to find is the work $P\thinspace dV$ for a small rise of temperature $dT$.

**4. Which concept, and why?**

- $C_P\thinspace dT=C_V\thinspace dT+P\thinspace dV$: The first law (energy account) for a small step. "$d$" means "a very small change of".
- Why is the kept part $C_V\thinspace dT$?: At constant volume there is no work, so all heat $C_V\thinspace dT$ stays inside. For this gas the inner energy depends on $T$ only, so it is the same amount here.
- small change of $V^2$ is $2V\thinspace dV$: $(V+dV)^2=V^2+2V\thinspace dV+(dV)^2$. The last term is tiny times tiny, so we drop it. What is new is $2V\thinspace dV$.

📖 **Not clear yet? Read:** [Lesson 12: Hidden processes](./00-learn.md#12-leaks-heights-and-hidden-processes) · [Lesson 8: From freedom to specific heat](./00-learn.md#8-from-freedom-to-specific-heat) · [Thermodynamics, lesson 1: The energy account](../10-thermodynamics/00-learn.md#1-the-energy-account-of-a-gas)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Heat given = energy the gas keeps + work it does on the piston.** The kept part is $C_V\thinspace dT$. So the only new thing to find is the work $P\thinspace dV$ for a small rise of temperature $dT$.

**Step 1.** Take the law $PV^2=RT$ and let $T$ grow by $dT$. $P$ is fixed, so only $V^2$ changes, by $2V\thinspace dV$: $\ P\cdot2V\thinspace dV=R\thinspace dT$.

**Step 2.** We need $P\thinspace dV$. Divide by $2V$: $\ P\thinspace dV=\dfrac R{2V}\thinspace dT$. This is the work.

**Step 3.** Put it into the energy account:

$$\underbrace{C_P\thinspace dT}_{\text{heat given}}=\underbrace{C_V\thinspace dT}_{\text{energy the gas keeps}}+\underbrace{\dfrac R{2V}\thinspace dT}_{\text{work on the piston}}$$

**Step 4.** Divide by $dT$: $\ C_P=C_V+\dfrac R{2V}$.

**✅ Answer.** (D) $C_V+\dfrac R{2V}$

**🔍 Does it make sense?** Try the same steps with the ideal law $PV=RT$: $\ P\thinspace dV=R\thinspace dT$, so $C_P=C_V+R$. The method gives the known result. ✓

**🩺 Postmortem**

- **Where students slip:** $C_V+R$ is right **only** for $PV=RT$.
- **Remember:** $C_P=C_V+$ "work per kelvin". For the ideal gas this work is $R$. For any other law, calculate it from the law.

**One step further.** And if the law were $PV^3=RT$? → $P\cdot3V^2\thinspace dV=R\thinspace dT$, so $C_P=C_V+\dfrac R{3V^2}$

</details>

---

<a id="jm9"></a>
### JM9 · True statements

`JEE Main 2022 · 27 July, Shift 1` · statements, single correct · ★☆☆

![JM9 True statements](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

Two vessels have the same volume, the same gas and the same temperature. The numbers of molecules are in the ratio $1:4$. Which statements are true? **P:** the rms speeds are equal. **Q:** the pressures are as $1:4$. **R:** the pressures are as $1:1$. **S:** the rms speeds are as $1:4$.

- **(A)** P and R only
- **(B)** Q and S only
- **(C)** P and Q only
- **(D)** R and S only

**What it tests:** Does the number of molecules change the speed?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Two equal vessels with the same gas at the same temperature. The second one holds four times as many molecules. What is different, what is the same?

**2. What do the words tell me?**

- same gas → same molar mass $M$
- same temperature → the molecules are equally "lively" in both
- $1:4$ → only the **number** of molecules is different

**3. What do I want, and what is equal to what?**

- I want: Which of the four statements are true. Really there are only two questions: are the **speeds** equal, and how are the **pressures**?
- **My strategy:** For each quantity write its formula and ask one thing: **does the number of molecules $N$ stand in it?** If not, it is equal in both vessels.

**4. Which concept, and why?**

- $v_{rms}=\sqrt{\dfrac{3RT}M}$: Temperature **is** the mean moving energy of one molecule. So the speed needs only $T$ and $M$.
- $P=\dfrac{Nk_BT}V$: Pressure is drumming on the wall. More molecules, more hits.

📖 **Not clear yet? Read:** [Lesson 4: What temperature really is](./00-learn.md#4-what-temperature-really-is) · [Lesson 3: Pressure is drumming](./00-learn.md#3-pressure-is-drumming)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** For each quantity write its formula and ask one thing: **does the number of molecules $N$ stand in it?** If not, it is equal in both vessels.

**Step 1.** Speeds:

$$v_{rms}=\underbrace{\sqrt{\dfrac{3RT}M}}_{\text{no N here: equal in both vessels}}$$

P is true, S is false.

**Step 2.** Pressures:

$$P=\underbrace{N}_{\text{1 : 4}}\cdot\underbrace{\dfrac{k_BT}V}_{\text{equal in both vessels}}$$

So the pressures are as $1:4$. Q is true, R is false.

**✅ Answer.** (C) P and Q only

**🔍 Does it make sense?** Think of rain on a roof: four times as many drops, each one as fast as before. The push is four times as strong. ✓

**🩺 Postmortem**

- **Where students slip:** More molecules do not move faster. They only hit more often.
- **Remember:** Speed belongs to **one** molecule ($T$, $M$). Pressure belongs to the **crowd** ($N$, $V$, $T$).

</details>

---

<a id="jm10"></a>
### JM10 · Two gases are mixed

`JEE Main 2021 · 17 March, Shift 1` · single correct · ★★☆

![JM10 Two gases are mixed](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

Two ideal gases with temperatures $T_1$, $T_2$, numbers of molecules $n_1$, $n_2$, molecular masses $m_1$, $m_2$ and degrees of freedom $F_1$, $F_2$ are mixed without loss of energy. The temperature of the mixture is

- **(A)** $\frac{n_1T_1+n_2T_2}{n_1+n_2}$
- **(B)** $\frac{n_1F_1T_1+n_2F_2T_2}{n_1F_1+n_2F_2}$
- **(C)** $\frac{n_1F_1T_1+n_2F_2T_2}{F_1+F_2}$
- **(D)** $\frac{n_1F_1T_1+n_2F_2T_2}{n_1+n_2}$

**What it tests:** What is conserved: temperature or energy?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Two different gases with different temperatures come together. The molecules hit each other and share energy until both gases have one common temperature.

**2. What do the words tell me?**

- without loss of energy → the energy before is the energy after
- degrees of freedom $F$ → in how many ways one molecule stores energy
- masses $m_1$, $m_2$ → given, but do we need them? We will see

**3. What do I want, and what is equal to what?**

- I want: The common temperature $T$.
- **My strategy:** **Energy of gas 1 + energy of gas 2 (before) = energy of both gases (after, at $T$).** Temperatures cannot be added, energies can.

**4. Which concept, and why?**

- $U=\dfrac F2\thinspace n\thinspace k_BT$: Each way holds $\frac12k_BT$. One molecule has $F$ ways. There are $n$ molecules.

📖 **Not clear yet? Read:** [Lesson 9: Mixtures](./00-learn.md#9-mixtures-weigh-by-moles) · [Lesson 7: Degrees of freedom](./00-learn.md#7-degrees-of-freedom-where-energy-can-hide)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Energy of gas 1 + energy of gas 2 (before) = energy of both gases (after, at $T$).** Temperatures cannot be added, energies can.

|   | Energy before | Energy after |
|---|---|---|
| Gas 1 | $\dfrac{F_1}2n_1k_BT_1$ | $\dfrac{F_1}2n_1k_BT$ |
| Gas 2 | $\dfrac{F_2}2n_2k_BT_2$ | $\dfrac{F_2}2n_2k_BT$ |

**Step 1.** The strategy in symbols:

$$\underbrace{\dfrac{F_1}2n_1k_BT_1+\dfrac{F_2}2n_2k_BT_2}_{\text{energy before}}=\underbrace{\dfrac{F_1}2n_1k_BT+\dfrac{F_2}2n_2k_BT}_{\text{energy after}}$$

**Step 2.** $\dfrac{k_B}2$ stands in every term. Cancel it: $\ n_1F_1T_1+n_2F_2T_2=(n_1F_1+n_2F_2)\thinspace T$.

**Step 3.** Divide by the bracket: $\ T=\dfrac{n_1F_1T_1+n_2F_2T_2}{n_1F_1+n_2F_2}$.

**✅ Answer.** (B) $\dfrac{n_1F_1T_1+n_2F_2T_2}{n_1F_1+n_2F_2}$

**🔍 Does it make sense?** Put $T_1=T_2$: the formula gives $T=T_1$. Two gases of equal temperature stay as they are. ✓ The masses never appeared: they were a decoy.

**🩺 Postmortem**

- **Where students slip:** Leaving out $F$. Option (A) is right only when both gases have the same $F$.
- **Remember:** The final temperature is a mean value, weighted with $nF$: more molecules and more ways to store energy count more.

**One step further.** $1$ mol He at $300$ K and $1$ mol $\mathrm{N_2}$ at $700$ K? → $\frac{3(300)+5(700)}8=550$ K

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Two gases, one vessel

`JEE Advanced 2013 · Paper 1` · single correct · ★☆☆

![JA1 Two gases, one vessel](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Two monatomic ideal gases that do not react share one vessel at constant temperature. Atomic masses as $2:3$, partial pressures as $4:3$. The ratio of their densities is

- **(A)** $1:4$
- **(B)** $1:2$
- **(C)** $6:9$
- **(D)** $8:9$

**What it tests:** Is the gas law with density in your head?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Two gases live together in one vessel. Each one spreads through the whole vessel as if the other were not there. We compare how many kilograms of each gas are in one cubic metre.

**2. What do the words tell me?**

- share one vessel → same $V$ and same $T$ for both
- partial pressure → the pressure this gas would have if it were alone in the vessel
- atomic masses → monatomic, so atomic mass $=$ molar mass: $M_1:M_2=2:3$

**3. What do I want, and what is equal to what?**

- I want: $\rho_1:\rho_2$, the ratio of the densities.
- **My strategy:** **Density = mass of this gas divided by the volume.** The mass follows from the moles, and the moles follow from the partial pressure. So connect density with pressure.

**4. Which concept, and why?**

- $\rho=\dfrac{PM}{RT}$: Not a new law. Take $PV=nRT$, write the moles as $n=\dfrac mM$, so $P=\dfrac mV\cdot\dfrac{RT}M$. And $\dfrac mV$ is the density.

📖 **Not clear yet? Read:** [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases) · [Lesson 9: Mixtures](./00-learn.md#9-mixtures-weigh-by-moles)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Density = mass of this gas divided by the volume.** The mass follows from the moles, and the moles follow from the partial pressure. So connect density with pressure.

|   | Gas 1 | Gas 2 |
|---|---|---|
| Partial pressure $P$ | $4$ | $3$ |
| Molar mass $M$ | $2$ | $3$ |
| $P\times M$ | $8$ | $9$ |

**Step 1.** $R$ and $T$ are the same for both gases. So $\rho\propto P\times M$.

**Step 2.** So multiply the two ratios:

$$\dfrac{\rho_1}{\rho_2}=\underbrace{\dfrac43}_{\text{pressures}}\times\underbrace{\dfrac23}_{\text{molar masses}}=\dfrac89$$

**✅ Answer.** (D) $8:9$

**🔍 Does it make sense?** Gas 1 has more atoms (higher pressure), but they are lighter. The two effects nearly cancel, so a ratio near $1$ is reasonable. ✓

**🩺 Postmortem**

- **Where students slip:** Dividing by the masses gives $2:1$. Heavier atoms make the gas **denser**.
- **Remember:** If you forget $\rho=\dfrac{PM}{RT}$, make it again from $PV=nRT$ in ten seconds.

</details>

---

<a id="ja2"></a>
### JA2 · What more freedom does

`JEE Advanced 2023 · Paper 2, Q 4` · single correct · ★★☆

![JA2 What more freedom does](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A molecule of an ideal gas has $n$ degrees of freedom. $U_n$ is the internal energy of one mole, $v_n$ the speed of sound. At fixed temperature and pressure, which is correct?

- **(A)** $v_3\lt v_6$ and $U_3\gt U_6$
- **(B)** $v_5\gt v_3$ and $U_3\gt U_5$
- **(C)** $v_5\gt v_7$ and $U_5\lt U_7$
- **(D)** $v_6\lt v_7$ and $U_6\lt U_7$

**What it tests:** Two formulas, opposite directions, no numbers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Compare gases whose molecules have more or fewer ways to store energy, at the same temperature. Two things are asked: how much energy is stored, and how fast sound runs.

**2. What do the words tell me?**

- $n$ degrees of freedom → here $n$ is the number of ways to store energy, **not** the number of moles
- one mole → so $U$ depends only on $n$ and $T$
- which is correct → an option is right only if **both** its parts are right

**3. What do I want, and what is equal to what?**

- I want: For two gases: which one has the larger $U$, which one has the larger speed of sound $v$?
- **My strategy:** No numbers are needed. Ask for each quantity: **does it grow or fall when $n$ grows?** (We compare gases of the same molar mass $M$.)

**4. Which concept, and why?**

- $U_n=\dfrac n2RT$: Each way holds $\frac12RT$ per mole. More ways, more energy.
- $v_n=\sqrt{\dfrac{\gamma RT}M}$: Sound squeezes the air so quickly that no heat can flow. This is why $\gamma$ stands in the formula.
- $\gamma=1+\dfrac2n$: From $C_V=\frac n2R$ and $C_P=C_V+R$. When $n$ grows, $\frac2n$ gets smaller, so $\gamma$ falls.

📖 **Not clear yet? Read:** [Lesson 7: Degrees of freedom](./00-learn.md#7-degrees-of-freedom-where-energy-can-hide) · [Lesson 8: From freedom to specific heat](./00-learn.md#8-from-freedom-to-specific-heat) · [Waves, lesson 4: What makes a wave fast?](../13-waves/00-learn.md#4-what-makes-a-wave-fast)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** No numbers are needed. Ask for each quantity: **does it grow or fall when $n$ grows?** (We compare gases of the same molar mass $M$.)

**Step 1.** Write both formulas and look at $n$:

$$\underbrace{U_n=\dfrac n2RT}_{\text{grows with n}}\qquad\qquad\underbrace{v_n=\sqrt{\left(1+\dfrac2n\right)\dfrac{RT}M}}_{\text{falls with n}}$$

**Step 2.** So for the larger $n$ we need: $U$ larger, $v$ smaller.

**Step 3.** (A) $n=3,6$: it says $U_3\gt U_6$. Wrong. (B) $n=3,5$: it says $U_3\gt U_5$. Wrong.

**Step 4.** (C) $n=5,7$: $v_5\gt v_7$ and $U_5\lt U_7$. Both right. (D) $n=6,7$: it says $v_6\lt v_7$. Wrong.

**✅ Answer.** (C)

**🔍 Does it make sense?** With numbers: $\gamma_5=1.40$ and $\gamma_7=1.29$. So $v_5\gt v_7$. ✓

**🩺 Postmortem**

- **Where students slip:** "More energy, so faster sound." The extra energy sits in turning and vibrating, not in moving.
- **Remember:** When a question has no numbers, ask only: grows or falls?

**One step further.** $\dfrac{v_5}{v_7}$ for the same $M$ and $T$? → $\sqrt{\frac{7/5}{9/7}}=1.04$

</details>

---

<a id="ja3"></a>
### JA3 · Hydrogen with helium

`JEE Advanced 2015 · Paper 1` · one or more correct · ★★☆

![JA3 Hydrogen with helium](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A closed vessel holds $1$ mol $\mathrm{H_2}$ and $1$ mol He at temperature $T$ (ideal gases). Which statements are correct?

- **(A)** The mean energy per mole of the mixture is $2RT$.
- **(B)** Speed of sound in the mixture : in He is $\sqrt{6/5}$.
- **(C)** $v_{rms}$ of He : of $\mathrm{H_2}$ is $\frac12$.
- **(D)** $v_{rms}$ of He : of $\mathrm{H_2}$ is $\dfrac1{\sqrt2}$.

**What it tests:** One small mixture, four different formulas.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** One mole of hydrogen and one mole of helium share a vessel at the temperature $T$. A hydrogen molecule moves and turns, a helium atom only moves. We must test four statements about the mixture.

**2. What do the words tell me?**

- $\mathrm{H_2}$ → two atoms: $3$ ways to move $+\ 2$ to turn, $f=5$. Molar mass $2$ g
- He → one atom: only moves, $f=3$. Molar mass $4$ g
- per mole of the mixture → there are $2$ moles in the vessel, so divide by $2$

**3. What do I want, and what is equal to what?**

- I want: True or false for each of the four statements.
- **My strategy:** Statements (A) and (B) speak of the **mixture**: first find its $C_V$, $\gamma$ and $M$. Statements (C) and (D) speak of the **single gases** at the same $T$.

**4. Which concept, and why?**

- mean values by moles: Energies add, and masses add. So $C_V$ and $M$ of a mixture are mean values by moles. $\gamma$ is a ratio: calculate it **after** that.
- $v_{sound}=\sqrt{\dfrac{\gamma RT}M}$: For the mixture use $\gamma$ and $M$ of the mixture.
- $v_{rms}=\sqrt{\dfrac{3RT}M}$: At the same $T$ only $M$ counts. The light gas is faster.

📖 **Not clear yet? Read:** [Lesson 9: Mixtures](./00-learn.md#9-mixtures-weigh-by-moles) · [Lesson 8: From freedom to specific heat](./00-learn.md#8-from-freedom-to-specific-heat) · [Waves, lesson 4: What makes a wave fast?](../13-waves/00-learn.md#4-what-makes-a-wave-fast)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** Statements (A) and (B) speak of the **mixture**: first find its $C_V$, $\gamma$ and $M$. Statements (C) and (D) speak of the **single gases** at the same $T$.

|   | $\mathrm{H_2}$ | He | Mixture, per mole |
|---|---|---|---|
| Moles | $1$ | $1$ |   |
| $C_V$ | $\frac52R$ | $\frac32R$ | $\dfrac{\frac52R+\frac32R}2=2R$ |
| $M$ (g) | $2$ | $4$ | $3$ |

**Step 1.** Energy of all the gas ($2$ moles):

$$U=\underbrace{\tfrac52RT}_{\text{hydrogen, 5 ways}}+\underbrace{\tfrac32RT}_{\text{helium, 3 ways}}=4RT$$

That is $2RT$ per mole. **(A) true.**

**Step 2.** So the mixture has $C_V=2R$ and $C_P=2R+R=3R$. $\ \gamma=\dfrac{3R}{2R}=\dfrac32$. And $M=\dfrac{2+4}2=3$.

**Step 3.** Sound, mixture to helium: $\ \sqrt{\dfrac{\gamma_{mix}}{M_{mix}}\cdot\dfrac{M_{He}}{\gamma_{He}}}=\sqrt{\dfrac{3/2}3\cdot\dfrac4{5/3}}=\sqrt{\dfrac12\cdot\dfrac{12}5}=\sqrt{\dfrac65}$. **(B) true.**

**Step 4.** rms speeds, He to $\mathrm{H_2}$: $3RT$ cancels, $\ \sqrt{\dfrac{M_{H_2}}{M_{He}}}=\sqrt{\dfrac24}=\dfrac1{\sqrt2}$. **(C) false, (D) true.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** $\gamma$ of the mixture must lie between $1.40$ ($\mathrm{H_2}$) and $1.67$ (He). $1.5$ does. ✓

**🩺 Postmortem**

- **Where students slip:** Never average $\gamma$: $\frac12\left(\frac75+\frac53\right)=1.53$ is wrong. Average $C_V$.
- **Remember:** Mixture: first $C_V$ and $M$ (mean by moles), then $C_P=C_V+R$, then $\gamma$.

</details>

---

<a id="ja4"></a>
### JA4 · Listening to one atom

`IIT-JEE 2002 · second round, 5 marks` · written solution, three parts · ★★☆

![JA4 Listening to one atom](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A cube of side $1$ m holds helium at $100\ \mathrm{N/m^2}$. One atom flies with the rms speed parallel to an edge and hits one certain wall $500$ times per second, without meeting other atoms. Find (a) the temperature, (b) the mean kinetic energy of an atom, (c) the mass of the gas. ($R=\frac{25}3\ \mathrm{J/(mol\thinspace K)}$, $k_B=1.38\times10^{-23}$ J/K.)

**What it tests:** From one atom to the whole gas.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** We watch one single helium atom. It flies to and fro between two walls and hits one wall $500$ times in a second. From this one atom we find the temperature and the mass of the whole gas.

**2. What do the words tell me?**

- rms speed → this atom has exactly the speed $v_{rms}$ of the gas
- parallel to an edge → it flies straight to and fro, $1$ m each way
- hits **one certain** wall → between two hits on the same wall it goes there **and back**
- helium → one atom, $M=4\times10^{-3}$ kg/mol

**3. What do I want, and what is equal to what?**

- I want: (a) $T$, (b) mean kinetic energy of one atom, (c) mass of the gas.
- **My strategy:** A chain: **hits $\to$ speed $\to$ temperature $\to$ energy and mass.** Speed is distance divided by time, and we know both.

**4. Which concept, and why?**

- $v_{rms}=\sqrt{\dfrac{3RT}M}$: The bridge from speed to temperature. Squared and solved for $T$: $\ T=\dfrac{Mv_{rms}^2}{3R}$.
- $E=\frac32k_BT$: Mean moving energy of one atom: $3$ directions, $\frac12k_BT$ each.
- $PV=\dfrac mMRT$: The gas law with the mass: moles $=\dfrac mM$.

📖 **Not clear yet? Read:** [Lesson 3: Pressure is drumming](./00-learn.md#3-pressure-is-drumming) · [Lesson 4: What temperature really is](./00-learn.md#4-what-temperature-really-is) · [Lesson 5: How fast?](./00-learn.md#5-how-fast)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** A chain: **hits $\to$ speed $\to$ temperature $\to$ energy and mass.** Speed is distance divided by time, and we know both.

**Step 1.** Speed is the way flown in one second:

$$v_{rms}=\underbrace{500}_{\text{round trips in 1 s}}\times\underbrace{2\ \mathrm m}_{\text{there and back}}=1000\ \mathrm{m/s}$$

**Step 2.** (a) $\ 3R=3\times\frac{25}3=25$. $\ T=\dfrac{4\times10^{-3}\times(1000)^2}{25}=\dfrac{4000}{25}=160$ K.

**Step 3.** (b) $\ E=1.5\times1.38\times10^{-23}\times160=3.31\times10^{-21}$ J.

**Step 4.** (c) $\ m=\dfrac{PVM}{RT}=\dfrac{100\times1\times4\times10^{-3}}{\frac{25}3\times160}=\dfrac{0.4}{1333}=3\times10^{-4}$ kg $=0.3$ g.

**✅ Answer.** $160$ K; $\ 3.31\times10^{-21}$ J; $\ 0.3$ g

**🔍 Does it make sense?** (b) in another way: one atom has the mass $\dfrac{4\times10^{-3}}{6.02\times10^{23}}=6.64\times10^{-27}$ kg, and $\frac12mv^2=3.32\times10^{-21}$ J. The same (small rounding). ✓

**🩺 Postmortem**

- **Where students slip:** Taking $L$ instead of $2L$: then $T$ comes out four times too small.
- **Remember:** "Hits on the same wall": the way is $2L$, never $L$.

**One step further.** How many hits per second at $640$ K? → $1000$: speed $\propto\sqrt T$

</details>

---

<a id="ja5"></a>
### JA5 · Piston held by a spring

`JEE Advanced 2025 · Paper 2` · numerical value · ★★☆

![JA5 Piston held by a spring](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A container of length $L$, insulated from outside, is divided by a **movable** piston (area $A$) that **conducts heat**. Left: $\frac32$ mol of an ideal gas; right: $1$ mol. In the left part a spring (constant $k$, natural length $\frac{2L}5$) joins the wall to the piston. In equilibrium the piston stands in the middle. The pressure on the right is $\dfrac{kL}A\thinspace \alpha$. Find $\alpha$.

**What it tests:** What do the words **conducting** and **movable** give you?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** A piston stands in the middle of a container. The left gas pushes it to the right, the right gas pushes it to the left. On the left there is also a spring. The piston is at rest.

**2. What do the words tell me?**

- conducts heat → after some time both gases have the **same** temperature $T$
- movable, in equilibrium → the pushes to the right and to the left are equal
- in the middle → both volumes are equal: $\frac{AL}2$ each
- natural length $\frac{2L}5$ → the length at which the spring neither pulls nor pushes

**3. What do I want, and what is equal to what?**

- I want: The pressure $P_R$ on the right, written as $\alpha\cdot\dfrac{kL}A$. Then read off $\alpha$.
- **My strategy:** The piston rests, so: **push to the right = push to the left.** First we must know what the spring does: compare its length now with its natural length.

**4. Which concept, and why?**

- force $=P\times A$: Pressure is force per area.
- spring force $=k\times$ (change of length): Longer than natural: it **pulls**. Shorter: it **pushes**.
- $P\propto n$: From $PV=nRT$: here $V$ and $T$ are equal on both sides, so the pressures are as the moles.

📖 **Not clear yet? Read:** [Lesson 11: Pistons and joined vessels](./00-learn.md#11-pistons-and-joined-vessels) · [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases) · [Work and Energy, lesson 4: Potential energy](../04-work-energy-power/00-learn.md#4-energy-that-waits-potential-energy)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

🎬 **The piston finds its place**

![The piston finds its place](./assets/anim/iit-spring.svg)

> **Strategy.** The piston rests, so: **push to the right = push to the left.** First we must know what the spring does: compare its length now with its natural length.

| What acts on the piston | Direction | Size |
|---|---|---|
| left gas | to the right | $P_LA$ |
| right gas | to the left | $P_RA$ |
| spring | pulls to the left | $k\cdot\dfrac L{10}$ |

**Step 1.** Spring: length now $\dfrac L2=0.5L$, natural $\dfrac{2L}5=0.4L$. It is **longer** by $0.1L$, so it pulls the piston to the **left** with $k\cdot\dfrac L{10}$.

**Step 2.** The piston rests:

$$\underbrace{P_LA}_{\text{left gas pushes right}}=\underbrace{P_RA}_{\text{right gas pushes left}}+\underbrace{\dfrac{kL}{10}}_{\text{spring pulls left}}$$

**Step 3.** Two unknown pressures, so we need one more relation: $\ \dfrac{P_L}{P_R}=\dfrac{n_L}{n_R}=\dfrac{3/2}1$, so $P_L=\dfrac32P_R$.

**Step 4.** Put it in: $\ \dfrac32P_RA-P_RA=\dfrac{kL}{10}$, so $\dfrac12P_RA=\dfrac{kL}{10}$.

**Step 5.** $P_R=\dfrac{kL}{5A}=0.2\thinspace \dfrac{kL}A$.

**✅ Answer.** $\alpha=0.20$

**🔍 Does it make sense?** The left side has more gas in the same space, so it pushes harder. Something must help the right gas: the spring pulls to the left. ✓

**🩺 Postmortem**

- **Where students slip:** Letting the spring push. Compare the length with the natural length **before** you draw the arrow.
- **Remember:** Two words, two equations. "Conducting" gives equal $T$. "Movable" gives balanced forces.

**One step further.** Natural length $\frac{3L}5$ instead: can the piston rest in the middle? → no: the spring then pushes right, and the left gas also pushes harder

</details>

---

<a id="ja6"></a>
### JA6 · Squeeze a mixture

`JEE Advanced 2019 · Paper 2` · one or more correct · ★★★

![JA6 Squeeze a mixture](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$5$ mol of a monatomic and $1$ mol of a rigid diatomic gas are mixed: pressure $P_0$, volume $V_0$, temperature $T_0$. The mixture is compressed **adiabatically** to $\dfrac{V_0}4$. Which are correct? ($2^{1.2}=2.3$, $\ 2^{3.2}=9.2$.)

- **(A)** The mixture has $\gamma=1.6$.
- **(B)** The final pressure lies between $9P_0$ and $10P_0$.
- **(C)** The work has the size $13RT_0$.
- **(D)** The mean kinetic energy at the end lies between $18RT_0$ and $19RT_0$.

**What it tests:** Mixture, adiabatic law and energy, one after the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** A mixture of two gases is squeezed to a quarter of its volume, so quickly that no heat gets out. The work we do stays in the gas, and it becomes hot.

**2. What do the words tell me?**

- monatomic → only moves: $C_V=\frac32R$
- rigid diatomic → moves and turns, does not shake: $C_V=\frac52R$
- adiabatically → no heat goes in or out: $Q=0$
- $2^{1.2}$, $2^{3.2}$ given → the examiner tells you which powers will come

**3. What do I want, and what is equal to what?**

- I want: True or false for four statements: $\gamma$, final pressure, work, final energy.
- **My strategy:** Because no heat flows: **work done on the gas = energy gained by the gas.** For the pressure and the temperature we need $\gamma$ of the mixture first.

**4. Which concept, and why?**

- heat capacity of all the gas: To warm all the gas by one kelvin at constant volume: $\ 5\cdot\frac32R+1\cdot\frac52R=7.5R+2.5R=10R$.
- $PV^\gamma$ stays the same: The law of a push without heat. $\gamma$ says how much the pressure rises, because the gas also gets hotter.
- $TV^{\gamma-1}$ stays the same: The same law, with $P=\dfrac{nRT}V$ put in.

📖 **Not clear yet? Read:** [Lesson 9: Mixtures](./00-learn.md#9-mixtures-weigh-by-moles) · [Thermodynamics, lesson 5: The quick push](../10-thermodynamics/00-learn.md#5-no-heat-the-quick-push) · [Thermodynamics, lesson 1: The energy account](../10-thermodynamics/00-learn.md#1-the-energy-account-of-a-gas)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** Because no heat flows: **work done on the gas = energy gained by the gas.** For the pressure and the temperature we need $\gamma$ of the mixture first.

|   | Moles | $C_V$ per mole | Heat for $1$ K |
|---|---|---|---|
| monatomic | $5$ | $\frac32R$ | $7.5R$ |
| diatomic | $1$ | $\frac52R$ | $2.5R$ |
| **all** | $6$ |   | $10R$ |

**Step 1.** All $6$ moles need $10R$ per kelvin, so one mole needs $C_V=\dfrac{10R}6=\dfrac53R$. $\ C_P=C_V+R=\dfrac83R$. $\ \gamma=\dfrac{C_P}{C_V}=\dfrac{8/3}{5/3}=1.6$. **(A) true.**

**Step 2.** $PV^\gamma$ is the same before and after: $\ P\left(\dfrac{V_0}4\right)^{1.6}=P_0V_0^{1.6}$, so $\ P=P_0\cdot4^{1.6}$. As $4=2^2$, this is $P_0\cdot2^{3.2}=9.2P_0$. **(B) true.**

**Step 3.** $TV^{\gamma-1}$ is the same before and after, and $\gamma-1=0.6$: $\ T=T_0\cdot4^{0.6}=T_0\cdot2^{1.2}=2.3T_0$. It rises by $1.3T_0$.

**Step 4.** No heat, so the work becomes energy:

$$\underbrace{10R}_{\text{heat for 1 K, all the gas}}\times\underbrace{1.3T_0}_{\text{rise of temperature}}=\underbrace{13RT_0}_{\text{work}}$$

**(C) true.**

**Step 5.** Energy at the end: $\ 10R\times2.3T_0=23RT_0$. This is not between $18$ and $19$. **(D) false.**

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $\frac14$ of the volume alone gives $4$ times the pressure. The gas is also $2.3$ times hotter: $4\times2.3=9.2$. ✓

**🩺 Postmortem**

- **Where students slip:** In (D) the examiner hopes for $\frac32nRT$: that is $20.7RT_0$. The diatomic gas also **turns**.
- **Remember:** No heat: $|\text{work}|=$ change of energy. And the energy of a mixture is the sum of the energies of its parts.

</details>

---

<a id="ja7"></a>
### JA7 · The falling partition

`JEE Advanced 2020 · Paper 2, Q 6` · numerical value · ★★★

![JA7 The falling partition](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A closed vertical cylinder, $8$ m high, insulated from outside, is divided in the middle by a heat-conducting, frictionless partition of mass $8.3$ kg. Each half holds $0.1$ mol of an ideal gas at $300$ K. The partition is released. No gas leaks. How far from the **top** is it at rest (in m)? ($g=10\ \mathrm{m/s^2}$, $R=8.3\ \mathrm{J/(mol\thinspace K)}$.)

**What it tests:** Weight against a **difference** of pressures.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** A heavy partition is let go in the middle of a tall cylinder. It sinks, squeezes the gas below and gives more room to the gas above. Somewhere the lower gas pushes strongly enough to carry it.

**2. What do the words tell me?**

- heat-conducting partition → both gases have the same temperature
- frictionless → only the two gases and the weight act on the partition
- no gas leaks → each part keeps its $0.1$ mol
- from the **top** → our $x$ is the height of the **upper** part. The lower part is $8-x$

**3. What do I want, and what is equal to what?**

- I want: The distance $x$ from the top, when the partition is at rest.
- **My strategy:** At rest: **push from below = push from above + weight of the partition.** The lower gas carries both.

**4. Which concept, and why?**

- push $=P\times A$: Force of a gas on the partition.
- $P=\dfrac{nRT}V$: With $V=A\times$ height the push becomes $PA=\dfrac{nRT}{\text{height}}$. The unknown area $A$ is gone.

📖 **Not clear yet? Read:** [Lesson 11: Pistons and joined vessels](./00-learn.md#11-pistons-and-joined-vessels) · [Lesson 2: One law for all gases](./00-learn.md#2-one-law-for-all-gases)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

🎬 **The partition falls and comes to rest**

![The partition falls and comes to rest](./assets/anim/iit-fall.svg)

> **Strategy.** At rest: **push from below = push from above + weight of the partition.** The lower gas carries both.

|   | Height | Force on the partition |
|---|---|---|
| upper gas | $x$ | $\dfrac{nRT}x$, down |
| lower gas | $8-x$ | $\dfrac{nRT}{8-x}$, up |
| weight |   | $mg$, down |

**Step 1.** The partition rests:

$$\underbrace{\dfrac{nRT}{8-x}}_{\text{push from below}}=\underbrace{\dfrac{nRT}x}_{\text{push from above}}+\underbrace{mg}_{\text{weight}}$$

**Step 2.** Numbers: $\ nRT=0.1\times8.3\times300=249$ J, $\ mg=8.3\times10=83$ N.

**Step 3.** Divide the equation by $83$ (note $249=3\times83$): $\ \dfrac3{8-x}=\dfrac3x+1$.

**Step 4.** Multiply by $x(8-x)$: $\ 3x=3(8-x)+x(8-x)$.

**Step 5.** Open the brackets: $\ 3x=24-3x+8x-x^2$, so $\ x^2-2x-24=0$.

**Step 6.** Factors: $\ (x-6)(x+4)=0$. A distance cannot be $-4$, so $x=6$ m.

**✅ Answer.** $6$

**🔍 Does it make sense?** From below: $\dfrac{249}2=124.5$ N. From above: $\dfrac{249}6+83=41.5+83=124.5$ N. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the weight of the partition, or putting $x$ on the wrong side. Here $x$ is measured from the **top**.
- **Remember:** Vertical piston: draw three arrows (gas below, gas above, weight). Then use $PA=\dfrac{nRT}{\text{height}}$.

> **Look closer (only for the curious).** The official answer keeps $T=300$ K. But the sinking partition gives its energy to the gas, so $T$ rises a little. For a monatomic gas one then finds $x\approx5.8$ m. In the exam write $6$.

</details>

---

<a id="ja8"></a>
### JA8 · Gas pushes a spring

`JEE Advanced 2015 · Paper 2` · one or more correct · ★★★

![JA8 Gas pushes a spring](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A monatomic ideal gas ($P_1$, $V_1$, $T_1$) sits in a horizontal cylinder behind a frictionless piston. Outside, a spring touches the piston and is **relaxed**. The gas is heated slowly to $P_2$, $V_2$, $T_2$. Which are correct?

- **(A)** $V_2=2V_1$, $T_2=3T_1$: the spring stores $\frac14P_1V_1$.
- **(B)** $V_2=2V_1$, $T_2=3T_1$: $\Delta U=3P_1V_1$.
- **(C)** $V_2=3V_1$, $T_2=4T_1$: the gas does the work $\frac73P_1V_1$.
- **(D)** $V_2=3V_1$, $T_2=4T_1$: the heat given is $\frac{17}6P_1V_1$.

**What it tests:** What stands outside the piston at the start?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** A gas is slowly heated. It pushes a piston outward. Outside there is air, and also a spring. At the start the spring just touches and does nothing. The farther the piston goes, the harder the spring pushes back.

**2. What do the words tell me?**

- spring is relaxed → at the start it gives no force. So the outside air alone balances the gas: the air has the pressure $P_1$
- slowly → at every moment the piston is balanced
- monatomic → inner energy $U=\frac32nRT=\frac32PV$

**3. What do I want, and what is equal to what?**

- I want: Case 1 ($V_2=2V_1$, $T_2=3T_1$): spring energy and $\Delta U$. Case 2 ($V_2=3V_1$, $T_2=4T_1$): work and heat.
- **My strategy:** At every moment: **push of the gas = push of the air + push of the spring.** So the work of the gas has two customers: **work against the air + energy in the spring.** And always: heat given $=\Delta U+$ work.

**4. Which concept, and why?**

- spring force at the end $=(P_2-P_1)A$: The gas pushes with $P_2A$, the air with $P_1A$. The spring makes the difference.
- spring energy $=\frac12\times$ force $\times$ way: The force grows evenly from $0$ to its last value, so the mean force is one half. Force $\times$ way $=(P_2-P_1)(V_2-V_1)$, because $A\times$ way $=$ change of volume.
- work against the air $=P_1(V_2-V_1)$: The air pushes with the same pressure all the time.

📖 **Not clear yet? Read:** [Lesson 11: Pistons and joined vessels](./00-learn.md#11-pistons-and-joined-vessels) · [Thermodynamics, lesson 1: The energy account](../10-thermodynamics/00-learn.md#1-the-energy-account-of-a-gas) · [Thermodynamics, lesson 2: Work is an area](../10-thermodynamics/00-learn.md#2-work-is-an-area) · [Work and Energy, lesson 4: Potential energy](../04-work-energy-power/00-learn.md#4-energy-that-waits-potential-energy)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** At every moment: **push of the gas = push of the air + push of the spring.** So the work of the gas has two customers: **work against the air + energy in the spring.** And always: heat given $=\Delta U+$ work.

|   | $V_2$ | $T_2$ | $P_2=P_1\cdot\dfrac{T_2}{T_1}\cdot\dfrac{V_1}{V_2}$ | $P_2V_2$ |
|---|---|---|---|---|
| Case 1 | $2V_1$ | $3T_1$ | $\frac32P_1$ | $3P_1V_1$ |
| Case 2 | $3V_1$ | $4T_1$ | $\frac43P_1$ | $4P_1V_1$ |

**Step 1.** Find $P_2$ from the gas law, see the table: $\frac32P_1$ in case 1, $\frac43P_1$ in case 2.

**Step 2.** Case 1, spring: $\ \frac12\left(\frac32P_1-P_1\right)(2V_1-V_1)=\frac12\cdot\frac12P_1V_1=\frac14P_1V_1$. **(A) true.**

**Step 3.** Case 1, inner energy: $\ \Delta U=\frac32(P_2V_2-P_1V_1)=\frac32(3-1)P_1V_1=3P_1V_1$. **(B) true.**

**Step 4.** Case 2, work:

$$\underbrace{P_1\cdot2V_1}_{\text{against the air}}+\underbrace{\tfrac12\cdot\tfrac13P_1\cdot2V_1}_{\text{into the spring}}=\left(2+\tfrac13\right)P_1V_1=\tfrac73P_1V_1$$

**(C) true.**

**Step 5.** Case 2, heat:

$$\underbrace{\tfrac32(4-1)P_1V_1}_{\text{the gas gets hotter}}+\underbrace{\tfrac73P_1V_1}_{\text{work}}=\left(\tfrac92+\tfrac73\right)P_1V_1=\tfrac{41}6P_1V_1$$

**(D) false.**

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** (D) says $\frac{17}6\approx2.8$. But $\Delta U$ alone is already $4.5$. So the heat can never be so small. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the outside air. The gas works on the spring **and** on the air.
- **Remember:** Before you start, ask: what stands **outside** the piston? Every force out there takes a part of the work.

**One step further.** Molar heat capacity for the whole second path? → $\frac{41}{18}R$, because $nT_1R=P_1V_1$ and $\Delta T=3T_1$

</details>

---

<a id="ja9"></a>
### JA9 · One container, two stories

`JEE Advanced 2014 · Paper 2 (paragraph)` · paragraph, two questions · ★★★

![JA9 One container, two stories](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

An insulated container has a free, insulated piston on top. A **heat-conducting** partition divides it. Below: $2$ mol monatomic gas at $700$ K. Above: $2$ mol diatomic gas at $400$ K. **(i)** The partition is **fixed**. Final temperature? **(ii)** The partition can **move** without friction. Total work done by the two gases until equilibrium?

**What it tests:** The same picture. Only one word changes: fixed or free.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Hot gas below ($700$ K), cold gas above ($400$ K). Heat goes up through the partition until both have the same temperature. The upper gas can lift the piston. The lower gas can expand or shrink only if the partition may move.

**2. What do the words tell me?**

- insulated → no heat gets lost to the outside
- monatomic, diatomic → one atom: $3$ ways to move. Two atoms: $3$ ways to move $+\ 2$ to turn $=5$
- partition conducts → heat flows until both temperatures are equal
- free piston on top → the pressure of the upper gas stays the same all the time
- partition **fixed** (i) → the volume of the lower gas cannot change
- partition **moves** (ii) → now the lower gas pushes against the upper gas, so its pressure stays the same too

**3. What do I want, and what is equal to what?**

- I want: (i) The common temperature $T$. (ii) The new $T$, and from it the work of both gases.
- **My strategy:** We compare **heat**, not work: **heat given by the lower gas = heat taken by the upper gas.** Nothing gets lost, because the container is insulated.

**4. Which concept, and why?**

- heat $=n\thinspace C\thinspace \Delta T$: Moles, times heat for one mole and one kelvin, times change of temperature.
- $V$ fixed: $C_V$: The heat only raises the energy of the gas. Monatomic ($3$ ways): $\frac32R$. Diatomic ($5$ ways): $\frac52R$.
- $P$ fixed: $C_P=C_V+R$: The gas also lifts something. This work costs $R$ more. So for the upper gas: $\ \frac72R=\underbrace{\tfrac52R}_{\text{5 ways}}+\underbrace{R}_{\text{lifts the piston}}$. It is **derived**, not given. (We take a molecule that does not vibrate, as usual in JEE.)
- work at fixed $P$: $\ W=P\thinspace \Delta V=nR\thinspace \Delta T$: From $PV=nRT$ with $P$ constant.

📖 **Not clear yet? Read:** [Lesson 8: From freedom to specific heat](./00-learn.md#8-from-freedom-to-specific-heat) · [Lesson 11: Pistons and joined vessels](./00-learn.md#11-pistons-and-joined-vessels) · [Thermodynamics, lesson 3: Fixed or free lid](../10-thermodynamics/00-learn.md#3-heating-with-a-fixed-or-a-free-lid) · [Heat, lesson 6: What one loses the other gains](../09-thermal-properties-of-matter/00-learn.md#6-mixing-what-one-loses-the-other-gains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** We compare **heat**, not work: **heat given by the lower gas = heat taken by the upper gas.** Nothing gets lost, because the container is insulated.

**Step 1.** **(i)** The heat for $1$ mole and $1$ K is **not given**. We derive it from the words "monatomic", "diatomic" and "free piston":

$$\text{lower: }\underbrace{\tfrac32R}_{\text{3 ways, lifts nothing}}\qquad\text{upper: }\tfrac72R=\underbrace{\tfrac52R}_{\text{5 ways}}+\underbrace{R}_{\text{lifts the piston}}$$

**Step 2.** The strategy in symbols:

$$\underbrace{2\cdot\tfrac32R\thinspace (700-T)}_{\text{heat given by the lower gas}}=\underbrace{2\cdot\tfrac72R\thinspace (T-400)}_{\text{heat taken by the upper gas}}$$

$3(700-T)=7(T-400)$, so $T=490$ K.

**Step 3.** **(ii)** Now the lower gas pushes the partition too. So it also gets $+R$: $\ \frac32R+R=\frac52R$. The strategy stays the same:

$$\underbrace{2\cdot\tfrac52R\thinspace (700-T)}_{\text{heat given by the lower gas}}=\underbrace{2\cdot\tfrac72R\thinspace (T-400)}_{\text{heat taken by the upper gas}}$$

$5(700-T)=7(T-400)$, so $T=525$ K.

**Step 4.** Work: at constant pressure $1$ mole does the work $R$ for each kelvin it warms.

$$\underbrace{2R\thinspace (525-700)}_{\text{lower gas cools and shrinks}}+\underbrace{2R\thinspace (525-400)}_{\text{upper gas warms and grows}}=-350R+250R=-100R$$

The minus says: all in all the gases shrink, and the outside air does work **on** them.

**✅ Answer.** (i) $490$ K; (ii) $-100R$

**🔍 Does it make sense?** (i) Given $3R\times210=630R$, taken $7R\times90=630R$. ✓ (ii) Given $5R\times175=875R$, taken $7R\times125=875R$. ✓

**🩺 Postmortem**

- **Where students slip:** Using $C_V$ for both gases in (i). Then $T=512.5$ K, and "$513$ K" is an option!
- **Remember:** Ask for **each** gas separately: is its volume fixed or its pressure? Can it move something? Then add $R$. Is everything fixed? Then do not.

**One step further.** In (ii): by how much does the total $U$ change? → $+100R$: the air outside did the work

</details>

---

<a id="ja10"></a>
### JA10 · Heat leaks through the wall

`JEE Advanced 2026 · Paper 1` · numerical value · ★★★

![JA10 Heat leaks through the wall](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

An insulated container has a **fixed**, conducting wall (conductivity $K$, area $A$, thickness $x$) and, on the right, a **free**, insulated piston that keeps the gas at the pressure of the air. Each part holds $1$ mol of a monatomic ideal gas. The temperature difference is $\Delta T_0$ at the start. It falls to $\dfrac{\Delta T_0}2$ after the time $n\thinspace \dfrac{xR}{KA}$. Find $n$. ($\ln2=0.7$.)

**What it tests:** Gas theory, first law and heat conduction in one problem: the newest style.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Heat leaks through a wall from the hot gas into the cold gas. The hot one cools, the cold one warms, the difference gets smaller. The smaller the difference, the slower the leak. After what time is the difference one half?

**2. What do the words tell me?**

- fixed wall → the gas on the left keeps its volume
- free piston → the gas on the right keeps its pressure
- conductivity $K$, area $A$, thickness $x$ → they tell how quickly heat gets through the wall
- monatomic → $C_V=\frac32R$, so $C_P=\frac32R+R=\frac52R$

**3. What do I want, and what is equal to what?**

- I want: The time until the difference is $\frac12\Delta T_0$. Compare it with $n\thinspace \dfrac{xR}{KA}$ and read off $n$. (Here $n$ is only a number, not moles.)
- **My strategy:** Two sentences. (1) **The heat that leaves one gas enters the other.** This tells how much the difference shrinks for a little heat $dQ$. (2) **Heat per second through the wall is proportional to the difference.** This brings in the time.

**4. Which concept, and why?**

- $dT=\dfrac{dQ}C$: Little heat, little change of temperature, for $1$ mole. This is $dQ=C\thinspace dT$, solved for $dT$.
- $\dfrac{dQ}{dt}=\dfrac{KA}x\thinspace \Delta T$: Heat conduction: large area and large difference help, a thick wall hinders.
- half-value time $=\dfrac{\ln2}c$: If something shrinks each second by the part $c$ of what is there, $\frac{d(\Delta T)}{dt}=-c\thinspace \Delta T$, it needs the time $\frac{\ln2}c$ for one half. The same rule as in radioactive decay.

📖 **Not clear yet? Read:** [Lesson 8: From freedom to specific heat](./00-learn.md#8-from-freedom-to-specific-heat) · [Heat, lesson 7: Heat walks through a rod](../09-thermal-properties-of-matter/00-learn.md#7-heat-walks-through-a-rod) · [Thermodynamics, lesson 3: Fixed or free lid](../10-thermodynamics/00-learn.md#3-heating-with-a-fixed-or-a-free-lid)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

🎬 **Two temperatures come together**

![Two temperatures come together](./assets/anim/iit-heat.svg)

> **Strategy.** Two sentences. (1) **The heat that leaves one gas enters the other.** This tells how much the difference shrinks for a little heat $dQ$. (2) **Heat per second through the wall is proportional to the difference.** This brings in the time.

|   | Left gas | Right gas |
|---|---|---|
| Fixed | volume | pressure |
| Heat for $1$ K | $\frac32R$ | $\frac52R$ |
| Change for the heat $dQ$ | $\dfrac23\thinspace \dfrac{dQ}R$ | $\dfrac25\thinspace \dfrac{dQ}R$ |

**Step 1.** Heat for $1$ K and $1$ mole. Left, volume fixed: $\ \frac32R$. Right, pressure fixed: $\ \frac32R+R=\frac52R$ (it lifts the piston).

**Step 2.** Let the left gas be the hot one. For a little heat $dQ$ the difference shrinks from **both** sides:

$$d(\Delta T)=-\Big(\underbrace{\tfrac23}_{\text{hot gas cools}}+\underbrace{\tfrac25}_{\text{cold gas warms}}\Big)\dfrac{dQ}R=-\dfrac{16}{15}\thinspace \dfrac{dQ}R$$

**Step 3.** Put in the heat of a short time $dt$, $\ dQ=\dfrac{KA}x\thinspace \Delta T\thinspace dt$: $\ \dfrac{d(\Delta T)}{dt}=-\dfrac{16}{15}\thinspace \dfrac{KA}{xR}\thinspace \Delta T$.

**Step 4.** So the part per second is $\ c=\dfrac{16}{15}\thinspace \dfrac{KA}{xR}$.

**Step 5.** Time for one half: $\ t=\dfrac{\ln2}c=\dfrac{15}{16}\ln2\cdot\dfrac{xR}{KA}$. Compare: $\ n=\dfrac{15}{16}\times0.7\approx0.66$.

**✅ Answer.** $n=\dfrac{15}{16}\times0.7\approx0.66$

**🔍 Does it make sense?** If the right gas were also at constant volume, we would get $\frac34\ln2=0.52$. Here a part of the heat lifts the piston, the right gas warms less, so it takes **longer**: $0.66\gt0.52$. ✓ (If the right gas is the hot one, both signs change and the result is the same.)

**🩺 Postmortem**

- **Where students slip:** Changing only one temperature. The hot gas cools **and** the cold gas warms.
- **Remember:** "Falls to one half after the time ..." means: find the rate $c$, then $t=\dfrac{\ln2}c$.

**One step further.** Both volumes fixed: $n$? → $\frac34\ln2=0.52$

</details>

---

## 📚 Where the questions come from

- **Official papers:** JEE Advanced: [jeeadv.ac.in](https://jeeadv.ac.in) (Archive). For example [2020 Paper 2](https://jeeadv.ac.in/past_qps/2020_2_English.pdf) has JA7 as Q 6. JEE Main: [jeemain.nta.nic.in](https://jeemain.nta.nic.in).
- **How they were checked:** year and paper of every question were compared with published question collections. Each question was solved here and then compared with the answer published there; they agree (for JA9 part (i) we have only our own calculation). JA5 and JA10 were also compared with the official JEE Advanced keys of 2025 and 2026: correct. JA7 has a remark, see its solution.
- **JM2 and JA4** are from the old IIT-JEE. Until 2012 the IITs had their own exam, the IIT-JEE. JEE Main and JEE Advanced came in 2013. JM2 has the level of today's Main, so it stands there.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> Three questions that were first asked here now stand above in colour: mean free path → [JM1](#jm1) · two pistons → [JM2](#jm2) · piston with a spring → [JA5](#ja5).

> **How to use this section.** Paste your own new problems here (coaching sheets, test series). They get a full solution and, if the exam year is known, a place in the Zone.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
