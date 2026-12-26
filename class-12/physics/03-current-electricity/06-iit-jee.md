# Current Electricity — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) The slow march · [JM2](#jm2) Longer and thinner · [JM3](#jm3) Triangle and square · [JM4](#jm4) How hot is the toaster? · [JM5](#jm5) Lost inside the battery · [JM6](#jm6) Two heating coils · [JM7](#jm7) The meter disturbs · [JM8](#jm8) Three roads, one crossing · [JM9](#jm9) Cells in line and side by side · [JM10](#jm10) The potentiometer finds the inside

**🟥 JEE Advanced** — [JA1](#ja1) Metal wire at a real battery · [JA2](#ja2) A capacitor waits · [JA3](#ja3) The bridge gets warm · [JA4](#ja4) Half the deflection · [JA5](#ja5) A bridge for a battery · [JA6](#ja6) One galvanometer, two jobs · [JA7](#ja7) Iron in aluminium · [JA8](#ja8) Ohm’s law with real meters · [JA9](#ja9) Four branches and a key · [JA10](#ja10) Eight resistors, two batteries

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
| drift speed | $I=n_eeAv$ |
| stretched, melted, bent | $R=\frac{\rho L}A$, with factors |
| real voltmeter | a resistor in parallel |
| real battery | $E$ minus $Ir$ |
| same current | $P=I^2R$ |
| same voltage | $P=\frac{V^2}R$ |
| null point, balanced | no current in the side branch |
| capacitor, long time | open gap: take it out |

For every circuit: **redraw it with points.** Ask which points have the same potential. Give the unknown point the name $x$ and write: current in = current out.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · The slow march

`JEE Main 2023 · 8 April, Shift 2` · numerical value · ★☆☆

![JM1 The slow march](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

Copper has $8\times10^{28}$ free electrons per $\mathrm{m^3}$. A copper wire with the cross-section $2\times10^{-6}\ \mathrm{m^2}$ carries $3.2$ A. The drift speed is $n\times10^{-6}$ m/s. Find $n$.

**What it tests:** Count the electrons that pass.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The current is a crowd of electrons moving slowly. So many electrons are in the wire that a slow walk is enough.

**2. What do the words tell me?**

- free electrons per $\mathrm{m^3}$ → $n_e$: how crowded
- cross-section → width of the road $A$
- $3.2$ A → charge that passes per second

**3. What do I want, and what is equal to what?**

- I want: $v$.
- **My strategy:** **Charge per second = crowd × charge × road × speed.**

**4. Which concept, and why?**

- $I=n_e\thinspace e\thinspace A\thinspace v$: In one second all electrons in a piece of the length $v$ pass.

📖 **Not clear yet? Read:** [Lesson 2: The slow march of the electrons](./00-learn.md#2-the-slow-march-of-the-electrons)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Charge per second = crowd × charge × road × speed.**

**Step 1.** Solve for $v$:

$$v=\dfrac{\underbrace{3.2}_{\text{current}}}{\underbrace{8\times10^{28}\cdot1.6\times10^{-19}\cdot2\times10^{-6}}_{\text{crowd, charge, road}}}=1.25\times10^{-4}\ \mathrm{m/s}$$

**✅ Answer.** $n=125$

**🔍 Does it make sense?** A tenth of a millimetre per second: slower than a snail. Typical. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $1.25$: the answer is asked in $10^{-6}$ m/s.
- **Remember:** $v=\dfrac I{n_eeA}$.

</details>

---

<a id="jm2"></a>
### JM2 · Longer and thinner

`JEE Main 2023 · 6 April, Shift 1` · numerical value · ★☆☆

![JM2 Longer and thinner](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The length of a metal wire is increased by $20\thinspace \%$ and its cross-section is reduced by $4\thinspace \%$. By how many percent does the resistance change?

**What it tests:** Two factors.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** A longer road and a narrower road: both make it harder for the electrons.

**2. What do the words tell me?**

- length $+20\thinspace \%$ → factor $1.20$
- cross-section $-4\thinspace \%$ → factor $0.96$, it stands below
- same metal → $\rho$ stays

**3. What do I want, and what is equal to what?**

- I want: The change in percent.
- **My strategy:** **Factor of the length over factor of the area.**

**4. Which concept, and why?**

- $R=\dfrac{\rho L}A$: Long wire: more resistance. Thick wire: less.

📖 **Not clear yet? Read:** [Lesson 3: Why wires resist](./00-learn.md#3-why-wires-resist)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Factor of the length over factor of the area.**

**Step 1.** Factor:

$$\dfrac{\underbrace{1.20}_{\text{length}}}{\underbrace{0.96}_{\text{area}}}=1.25$$

**✅ Answer.** $25\thinspace \%$

**🔍 Does it make sense?** A little more than $20+4$. ✓

**🩺 Postmortem**

- **Where students slip:** Subtracting the percents: $20-4=16$. A smaller area makes the resistance **larger**.
- **Remember:** Calculate with factors, not with percents.

</details>

---

<a id="jm3"></a>
### JM3 · Triangle and square

`JEE Main 2025 · 28 January, Shift 1` · single correct · ★☆☆

![JM3 Triangle and square](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A wire of the resistance $R$ is bent into an equilateral triangle, an equal wire into a square. Compare the resistances between the two ends of one side. Triangle : square is

- **(A)** $\dfrac89$
- **(B)** $\dfrac98$
- **(C)** $\dfrac{32}{27}$
- **(D)** $\dfrac{27}{32}$

**What it tests:** Two ways round.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Between two corners the current has two roads: the short one along one side and the long one around the rest.

**2. What do the words tell me?**

- triangle → roads $\frac R3$ and $\frac{2R}3$
- square → roads $\frac R4$ and $\frac{3R}4$
- two ends of one side → both roads in parallel

**3. What do I want, and what is equal to what?**

- I want: The ratio.
- **My strategy:** **Product over sum** for both figures. The sum is always $R$.

**4. Which concept, and why?**

- in parallel: $R=\dfrac{R_1R_2}{R_1+R_2}$: Side by side: the same voltage, the currents add.

📖 **Not clear yet? Read:** [Lesson 5: One after the other, side by side](./00-learn.md#5-one-after-the-other-side-by-side)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Product over sum** for both figures. The sum is always $R$.

**Step 1.** Ratio:

$$\dfrac{\underbrace{\frac13\cdot\frac23}_{\text{triangle}}}{\underbrace{\frac14\cdot\frac34}_{\text{square}}}=\dfrac{2/9}{3/16}=\dfrac{32}{27}$$

**✅ Answer.** (C) $\dfrac{32}{27}$

**🔍 Does it make sense?** In the square the direct road is shorter, so its resistance is smaller. ✓

**🩺 Postmortem**

- **Where students slip:** Turning the ratio round: $\frac{27}{32}$, option (D).
- **Remember:** Closed wire: parts $x$ and $1-x$ give $x(1-x)R$.

</details>

---

<a id="jm4"></a>
### JM4 · How hot is the toaster?

`JEE Main 2024 · 30 January, Shift 1` · single correct · ★☆☆

![JM4 How hot is the toaster?](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A toaster has $60\ \Omega$ at $27^\circ\mathrm C$. At $220$ V the current settles at $2.75$ A. With $\alpha=2\times10^{-4}$ per $^\circ\mathrm C$ its temperature is about

- **(A)** $1235^\circ\mathrm C$
- **(B)** $1667^\circ\mathrm C$
- **(C)** $694^\circ\mathrm C$
- **(D)** $1694^\circ\mathrm C$

**What it tests:** Resistance as a thermometer.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The hot wire has more resistance than the cold one. From the resistance we can read the temperature.

**2. What do the words tell me?**

- $220$ V, $2.75$ A → hot resistance
- $60\ \Omega$ at $27^\circ\mathrm C$ → start of the count
- $\alpha$ → part of growth per degree

**3. What do I want, and what is equal to what?**

- I want: The temperature.
- **My strategy:** **Hot resistance from Ohm, then the growth gives the degrees.**

**4. Which concept, and why?**

- $V=IR$: Ohm’s law, for each part of the circuit.
- $R=R_0(1+\alpha\thinspace \Delta T)$: $\Delta T$ counts from $27^\circ\mathrm C$.

📖 **Not clear yet? Read:** [Lesson 4: Hot wires and bent graphs](./00-learn.md#4-hot-wires-and-bent-graphs)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Hot resistance from Ohm, then the growth gives the degrees.**

**Step 1.** Hot: $R=\dfrac{220}{2.75}=80\ \Omega$.

**Step 2.** Growth:

$$\underbrace{\dfrac{80}{60}-1}_{\text{growth: one third}}=\underbrace{2\times10^{-4}\thinspace \Delta T}_{\text{per degree times degrees}}\quad\Rightarrow\quad\Delta T=1667$$

**Step 3.** $T=27+1667=1694^\circ\mathrm C$.

**✅ Answer.** (D) $1694^\circ\mathrm C$

**🔍 Does it make sense?** Very hot, but this is only a number for the task: a real toaster glows at about $800^\circ\mathrm C$. The method is right. ✓

**🩺 Postmortem**

- **Where students slip:** Stopping at $1667$, option (B): this is the **rise**.
- **Remember:** $\Delta T$ first, then add the start.

</details>

---

<a id="jm5"></a>
### JM5 · Lost inside the battery

`JEE Main 2020 · 4 September, Shift 1` · single correct · ★☆☆

![JM5 Lost inside the battery](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A battery of $3.0$ V feeds a resistor that takes $0.5$ W. The voltage at the terminals is $2.5$ V. The power lost in the internal resistance is

- **(A)** $0.50$ W
- **(B)** $0.072$ W
- **(C)** $0.10$ W
- **(D)** $0.125$ W

**What it tests:** Same current inside and outside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The battery makes $3.0$ V. Outside only $2.5$ V arrive. The rest is used up inside the battery itself.

**2. What do the words tell me?**

- $3.0$ V and $2.5$ V → $0.5$ V are lost inside
- $0.5$ W at $2.5$ V → gives the current
- one circuit → same current inside

**3. What do I want, and what is equal to what?**

- I want: The power inside.
- **My strategy:** **The powers are shared like the voltages**, because the current is the same.

**4. Which concept, and why?**

- $P=VI=I^2R=\dfrac{V^2}R$: Same current: use $I^2R$. Same voltage: use $\frac{V^2}R$.

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#6-heat-and-light) · [Lesson 7: The real cell](./00-learn.md#7-the-real-cell)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **The powers are shared like the voltages**, because the current is the same.

**Step 1.** Current:

$$I=\underbrace{\dfrac{0.5}{2.5}}_{\text{power over voltage outside}}=0.2\ \mathrm A$$

**Step 2.** Inside: $P=0.5\ \mathrm V\cdot0.2\ \mathrm A=0.10$ W.

**✅ Answer.** (C) $0.10$ W

**🔍 Does it make sense?** Voltages $0.5:2.5=1:5$, powers $0.1:0.5=1:5$. ✓

**🩺 Postmortem**

- **Where students slip:** Using $3.0$ V for the resistor outside.
- **Remember:** Lost inside: $(E-V)\thinspace I$.

</details>

---

<a id="jm6"></a>
### JM6 · Two heating coils

`JEE Main 2022 · 29 June, Shift 1` · numerical value · ★☆☆

![JM6 Two heating coils](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

Two coils need $20$ min and $60$ min to give the same heat when each is connected alone to the same source. How many minutes do they need together in parallel?

**What it tests:** Powers add, not times.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Both work side by side, each as if alone. Like two taps that fill one tub.

**2. What do the words tell me?**

- same source, parallel → each coil works as before
- $20$ min → in one minute $\frac1{20}$ of the heat
- $60$ min → in one minute $\frac1{60}$

**3. What do I want, and what is equal to what?**

- I want: The common time.
- **My strategy:** **Add the parts per minute.**

**4. Which concept, and why?**

- $P=\dfrac{V^2}R$: Same voltage: each keeps its power.

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#6-heat-and-light)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Add the parts per minute.**

**Step 1.** Per minute:

$$\underbrace{\dfrac1{20}}_{\text{coil 1}}+\underbrace{\dfrac1{60}}_{\text{coil 2}}=\dfrac4{60}=\dfrac1{15}$$

**✅ Answer.** $15$ min

**🔍 Does it make sense?** Faster than the better coil alone. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the mean, $40$ min. Two coils can only be faster.
- **Remember:** Parallel: $\frac1t=\frac1{t_1}+\frac1{t_2}$. In series the times add: $80$ min.

</details>

---

<a id="jm7"></a>
### JM7 · The meter disturbs

`JEE Main 2026 · 24 January, Shift 1` · single correct · ★★☆

![JM7 The meter disturbs](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

Two resistors of $100\ \Omega$ are connected in series to $9$ V. A voltmeter with $400\ \Omega$ is connected across one of them. It shows

- **(A)** $3$
- **(B)** $2$
- **(C)** $4$
- **(D)** $4.5$

**What it tests:** A real voltmeter is a resistor.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Without the meter each resistor has $4.5$ V. But the meter itself lets some current through. The pair of resistor and meter is weaker than $100\ \Omega$ and gets less voltage.

**2. What do the words tell me?**

- voltmeter with $400\ \Omega$ → a resistor in parallel
- across one of them → $100$ and $400$ in parallel
- it shows → the voltage of the pair

**3. What do I want, and what is equal to what?**

- I want: The voltage across the pair.
- **My strategy:** **First the pair, then share the $9$ V** like the resistances.

**4. Which concept, and why?**

- in parallel: $R=\dfrac{R_1R_2}{R_1+R_2}$: Side by side: the same voltage, the currents add.
- $V_1=V\dfrac{R_1}{R_1+R_2}$: In series the voltage is shared like the resistances.

📖 **Not clear yet? Read:** [Lesson 5: One after the other, side by side](./00-learn.md#5-one-after-the-other-side-by-side) · [Lesson 11: Meters that do not disturb](./00-learn.md#11-meters-that-do-not-disturb)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **First the pair, then share the $9$ V** like the resistances.

**Step 1.** Pair: $\dfrac{100\cdot400}{500}=80\ \Omega$.

**Step 2.** Share:

$$V=9\cdot\dfrac{\underbrace{80}_{\text{pair}}}{\underbrace{80+100}_{\text{all}}}=4\ \mathrm V$$

**✅ Answer.** (C) $4$

**🔍 Does it make sense?** A little less than the $4.5$ V without the meter. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $4.5$, option (D): that is for an ideal meter.
- **Remember:** A good voltmeter has a much larger resistance than the part it measures.

</details>

---

<a id="jm8"></a>
### JM8 · Three roads, one crossing

`JEE Main 2023 · 6 April, Shift 2` · single correct · ★★☆

![JM8 Three roads, one crossing](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

Three resistors meet in one point: $10\ \Omega$ leads to $a$ with $30$ V, $20\ \Omega$ to $b$ with $12$ V, $30\ \Omega$ to $c$ with $2$ V. The current through the $20\ \Omega$ resistor is

- **(A)** $0.2$ A
- **(B)** $0.6$ A
- **(C)** $0.4$ A
- **(D)** $1.0$ A

**What it tests:** One unknown potential.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Current flows from high to low potential, like water. It comes from $a$ and leaves to $b$ and $c$. The crossing has some potential $x$ in between.

**2. What do the words tell me?**

- meet in one point → one unknown: its potential $x$
- $30$, $12$, $2$ V → heights of the three ends
- no battery drawn → only the differences count

**3. What do I want, and what is equal to what?**

- I want: The current to $b$.
- **My strategy:** **Current in from $a$ = currents out to $b$ and $c$.** Solve for $x$.

**4. Which concept, and why?**

- current in = current out: At a point of a circuit nothing piles up (Kirchhoff).
- $V=IR$: Ohm’s law, for each part of the circuit.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#9-kirchhoff-walk-around-once)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Current in from $a$ = currents out to $b$ and $c$.** Solve for $x$.

**Step 1.** At the crossing:

$$\underbrace{\dfrac{30-x}{10}}_{\text{from a}}=\underbrace{\dfrac{x-12}{20}}_{\text{to b}}+\underbrace{\dfrac{x-2}{30}}_{\text{to c}}$$

**Step 2.** Times $60$: $180-6x=3x-36+2x-4$, so $x=20$ V.

**Step 3.** Through $20\ \Omega$: $\dfrac{20-12}{20}=0.4$ A.

**✅ Answer.** (C) $0.4$ A

**🔍 Does it make sense?** In: $1$ A. Out: $0.4+0.6=1$ A. ✓

**🩺 Postmortem**

- **Where students slip:** Calculating $\frac{30-12}{20}$ directly: the $10\ \Omega$ lies in between.
- **Remember:** Crossing: call its potential $x$.

</details>

---

<a id="jm9"></a>
### JM9 · Cells in line and side by side

`JEE Main 2025 · 3 April, Shift 2` · numerical value · ★★☆

![JM9 Cells in line and side by side](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

Two cells, $1$ V with $2\ \Omega$ and $2$ V with $1\ \Omega$ inside, feed a resistor of $6\ \Omega$. In series the current is $I_1$, in parallel $I_2$. $\dfrac{I_1}{I_2}=\dfrac x3$. Find $x$.

**What it tests:** Replace the pair by one cell.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** In series the voltages add, but the inner resistances too. In parallel the pair acts like one cell with a voltage between $1$ and $2$ V.

**2. What do the words tell me?**

- series → $3$ V, $3\ \Omega$ inside
- parallel → weighted mean of the voltages
- $6\ \Omega$ → the same outside

**3. What do I want, and what is equal to what?**

- I want: $I_1:I_2$.
- **My strategy:** **Find the one cell that replaces the pair**, for both cases.

**4. Which concept, and why?**

- $E=\dfrac{\frac{E_1}{r_1}+\frac{E_2}{r_2}}{\frac1{r_1}+\frac1{r_2}}$, $\ r=\dfrac{r_1r_2}{r_1+r_2}$: Two cells in parallel, equal poles together.

📖 **Not clear yet? Read:** [Lesson 8: Cells in a team](./00-learn.md#8-cells-in-a-team)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Find the one cell that replaces the pair**, for both cases.

**Step 1.** Series: $I_1=\dfrac{3}{3+6}=\dfrac13$ A.

**Step 2.** Parallel:

$$E=\dfrac{\underbrace{\frac12+\frac21}_{\text{each E over r}}}{\underbrace{\frac12+\frac11}_{\text{each 1 over r}}}=\dfrac53\ \mathrm V,\quad r=\dfrac23\ \Omega$$

**Step 3.** $I_2=\dfrac{5/3}{2/3+6}=\dfrac{5/3}{20/3}=\dfrac14$ A. Ratio $\dfrac43$.

**✅ Answer.** $x=4$

**🔍 Does it make sense?** $\frac53$ V lies between $1$ and $2$ V, nearer to the cell with the smaller inner resistance. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the plain mean $1.5$ V.
- **Remember:** Cells in parallel: weights $\frac1r$.

</details>

---

<a id="jm10"></a>
### JM10 · The potentiometer finds the inside

`JEE Main 2022 · 27 June, Shift 1` · numerical value · ★★☆

![JM10 The potentiometer finds the inside](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A cell with a resistor of $8\ \Omega$ across it is balanced by $3$ m of a potentiometer wire. With $4\ \Omega$ across it, $2$ m are enough. Find the internal resistance of the cell in $\Omega$.

**What it tests:** Length instead of voltage.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The balanced length measures the voltage at the terminals. With a smaller resistor more current flows, more is lost inside, and the terminal voltage falls.

**2. What do the words tell me?**

- balanced by $3$ m, $2$ m → terminal voltages like $3:2$
- $8\ \Omega$, $4\ \Omega$ across it → terminal voltage $\frac{ER}{R+r}$
- same cell → $E$ and $r$ stay

**3. What do I want, and what is equal to what?**

- I want: $r$.
- **My strategy:** **Ratio of the terminal voltages = ratio of the lengths.**

**4. Which concept, and why?**

- $V=E\thinspace \dfrac R{R+r}$: What is left outside.

📖 **Not clear yet? Read:** [Lesson 7: The real cell](./00-learn.md#7-the-real-cell) · [Lesson 11: Meters that do not disturb](./00-learn.md#11-meters-that-do-not-disturb)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Ratio of the terminal voltages = ratio of the lengths.**

**Step 1.** Ratio:

$$\dfrac{\underbrace{\frac8{8+r}}_{\text{first}}}{\underbrace{\frac4{4+r}}_{\text{second}}}=\dfrac32$$

**Step 2.** $2\cdot8\thinspace (4+r)=3\cdot4\thinspace (8+r)$: $64+16r=96+12r$, so $r=8$.

**✅ Answer.** $8\ \Omega$

**🔍 Does it make sense?** Voltages: $\frac12E$ and $\frac13E$, ratio $3:2$. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking the length measures $E$. That is so only without a resistor across the cell.
- **Remember:** Potentiometer: length ∝ voltage at the terminals.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Metal wire at a real battery

`JEE Advanced 2026 · Paper 2` · single correct · ★★☆

![JA1 Metal wire at a real battery](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A metal wire ($0.5\ \mathrm{mm^2}$, $100$ m, conductivity $2\times10^8\ \mathrm{(\Omega\thinspace m)^{-1}}$) is connected to $2$ V with $1\ \Omega$ inside. Density $6.35\times10^3\ \mathrm{kg/m^3}$, atomic mass $63.5$ g/mol, one free electron per atom. The drift speed in mm/s is ($N_A=6\times10^{23}$, $e=1.6\times10^{-19}$ C)

- **(A)** $0.052$
- **(B)** $0.104$
- **(C)** $0.208$
- **(D)** $0.156$

**What it tests:** Three small tasks in one.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** We need the current and the crowd of electrons. The current comes from the circuit, the crowd from density and atomic mass.

**2. What do the words tell me?**

- conductivity → one over $\rho$: gives the resistance
- $1\ \Omega$ inside → adds to the wire
- one electron per atom → electrons per $\mathrm{m^3}$ = atoms per $\mathrm{m^3}$

**3. What do I want, and what is equal to what?**

- I want: $v$.
- **My strategy:** **Resistance → current → speed.** The crowd of electrons separately.

**4. Which concept, and why?**

- $R=\dfrac L{\sigma A}$: $\sigma$: conductivity.
- $n_e=\dfrac{\text{density}}{\text{molar mass}}N_A$: Moles per $\mathrm{m^3}$ times $N_A$.
- $I=n_eeAv$: Current as a slow crowd.

📖 **Not clear yet? Read:** [Lesson 2: The slow march of the electrons](./00-learn.md#2-the-slow-march-of-the-electrons) · [Lesson 3: Why wires resist](./00-learn.md#3-why-wires-resist) · [Lesson 7: The real cell](./00-learn.md#7-the-real-cell)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Resistance → current → speed.** The crowd of electrons separately.

**Step 1.** $R=\dfrac{100}{2\times10^8\cdot0.5\times10^{-6}}=1\ \Omega$, so $I=\dfrac2{1+1}=1$ A.

**Step 2.** $n_e=\dfrac{6.35\times10^3}{63.5\times10^{-3}}\cdot6\times10^{23}=6\times10^{28}$.

**Step 3.** Speed:

$$v=\dfrac{\underbrace{1}_{\text{current}}}{\underbrace{6\times10^{28}\cdot1.6\times10^{-19}\cdot0.5\times10^{-6}}_{\text{crowd, charge, road}}}=2.08\times10^{-4}\ \mathrm{m/s}$$

**✅ Answer.** (C) $0.208$

**🔍 Does it make sense?** A fraction of a millimetre per second, as always. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the $1\ \Omega$ inside the battery: twice the current, $0.416$.
- **Remember:** $\mathrm{mm^2}$ → $10^{-6}\ \mathrm{m^2}$, g/mol → $10^{-3}$ kg/mol.

</details>

---

<a id="ja2"></a>
### JA2 · A capacitor waits

`JEE Advanced 2021 · Paper 1` · numerical value · ★★☆

![JA2 A capacitor waits](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

The switch is at $P$ for a long time: charge $q_1$ on the capacitor of $1\ \mathrm{\mu F}$. Then it is turned to $Q$. After a long time the charge is $q_2$. Find both in $\mathrm{\mu C}$.

**What it tests:** A full capacitor lets nothing through.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** After a long time the capacitor is full. No current goes into it any more. So we take it out in our mind and find the voltage at its place.

**2. What do the words tell me?**

- for a long time → no current in the capacitor branch
- switch at $P$ → two batteries, $1$ V and $2$ V
- switch at $Q$ → the left battery is out, only a wire

**3. What do I want, and what is equal to what?**

- I want: The voltage at the middle point.
- **My strategy:** **Take the capacitor out, find the potential $x$ of the middle point.** Then $q=Cx$.

**4. Which concept, and why?**

- current in = current out: At a point of a circuit nothing piles up (Kirchhoff).
- $q=CV$: With $1\ \mathrm{\mu F}$: charge in $\mathrm{\mu C}$ = voltage in V.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#9-kirchhoff-walk-around-once) · [Lesson 13: A capacitor joins the circuit](./00-learn.md#13-a-capacitor-joins-the-circuit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Take the capacitor out, find the potential $x$ of the middle point.** Then $q=Cx$.

**Step 1.** At $P$:

$$\underbrace{\dfrac{x-1}1}_{\text{to the 1 V battery}}=\underbrace{\dfrac{2-x}2}_{\text{from the 2 V battery}}\quad\Rightarrow\quad x=\dfrac43$$

**Step 2.** $q_1=1.33\ \mathrm{\mu C}$.

**Step 3.** At $Q$: $\dfrac{x-0}1=\dfrac{2-x}2$, so $x=\dfrac23$ and $q_2=0.67\ \mathrm{\mu C}$.

**✅ Answer.** $q_1\approx1.33$, $q_2\approx0.67$

**🔍 Does it make sense?** $x$ lies between the two ends each time: between $1$ and $2$, between $0$ and $2$. ✓

**🩺 Postmortem**

- **Where students slip:** Letting current flow through the full capacitor.
- **Remember:** Long time: capacitor = open gap.

</details>

---

<a id="ja3"></a>
### JA3 · The bridge gets warm

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA3 The bridge gets warm](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A bridge is balanced: $R_1=60$, $R_2=100$, $R_3=300$, $R_4=500\ \Omega$, battery $50$ V. $R_3$ has the temperature coefficient $0.0004$ per $^\circ\mathrm C$ and is heated by $100^\circ\mathrm C$. Find the voltage between $S$ and $T$.

**What it tests:** Two voltage dividers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Left and right are two pairs of resistors, both across the $50$ V. In balance both middle points have the same height. Now the left one moves a little.

**2. What do the words tell me?**

- balanced → at first $V_S=V_T$
- heated by $100^\circ\mathrm C$ → $R_3$ grows by $4\thinspace \%$: $312\ \Omega$
- voltmeter between $S$ and $T$ → ideal: takes no current

**3. What do I want, and what is equal to what?**

- I want: $V_S-V_T$.
- **My strategy:** **Potential of $S$ and of $T$ separately**, then the difference.

**4. Which concept, and why?**

- $V_S=V\dfrac{R_3}{R_1+R_3}$: Voltage is shared like the resistances.

📖 **Not clear yet? Read:** [Lesson 4: Hot wires and bent graphs](./00-learn.md#4-hot-wires-and-bent-graphs) · [Lesson 10: The bridge: looking for zero](./00-learn.md#10-the-bridge-looking-for-zero)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Potential of $S$ and of $T$ separately**, then the difference.

**Step 1.** $R_3=300\thinspace (1+0.0004\cdot100)=312\ \Omega$.

**Step 2.** Difference:

$$\underbrace{50\cdot\dfrac{312}{372}}_{\text{S}}-\underbrace{50\cdot\dfrac{500}{600}}_{\text{T}}=41.94-41.67=0.27\ \mathrm V$$

**✅ Answer.** $0.27$ V

**🔍 Does it make sense?** $4\thinspace \%$ change of one resistor, a small voltage: this is how electric thermometers work. ✓

**🩺 Postmortem**

- **Where students slip:** Rounding too early: the difference of two nearly equal numbers needs enough digits.
- **Remember:** Bridge = two dividers side by side.

</details>

---

<a id="ja4"></a>
### JA4 · Half the deflection

`JEE Advanced 2026 · Paper 2` · numerical value · ★★☆

![JA4 Half the deflection](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A galvanometer ($6\ \Omega$) is in series with $R_1$ and $10$ V. With the key closed, $R_2=4\ \Omega$ lies parallel to the galvanometer, and its deflection becomes half. Find the current through $R_1$ in this state, in mA.

**What it tests:** Deflection means current through G.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Closing the key opens a side road. Part of the current goes through $R_2$. At the same time the whole current grows a little, because the pair has less resistance.

**2. What do the words tell me?**

- half → current through G is half of before
- key open → $\frac{10}{R_1+6}$
- key closed → pair $\frac{6\cdot4}{10}=2.4\ \Omega$

**3. What do I want, and what is equal to what?**

- I want: $R_1$, then the current.
- **My strategy:** **Current through G closed = half of the current through G open.**

**4. Which concept, and why?**

- in parallel: $R=\dfrac{R_1R_2}{R_1+R_2}$: Side by side: the same voltage, the currents add.
- part through G $=\dfrac{R_2}{R_2+G}$: The smaller resistance gets the larger part.

📖 **Not clear yet? Read:** [Lesson 5: One after the other, side by side](./00-learn.md#5-one-after-the-other-side-by-side) · [Lesson 11: Meters that do not disturb](./00-learn.md#11-meters-that-do-not-disturb)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Current through G closed = half of the current through G open.**

**Step 1.** Half:

$$\underbrace{\dfrac{10}{R_1+2.4}\cdot\dfrac4{10}}_{\text{G, key closed}}=\underbrace{\dfrac12\cdot\dfrac{10}{R_1+6}}_{\text{half of G, key open}}$$

**Step 2.** $0.8\thinspace (R_1+6)=R_1+2.4$, so $R_1=12\ \Omega$.

**Step 3.** $I=\dfrac{10}{12+2.4}=0.694$ A.

**✅ Answer.** $694$ mA (accepted: $690$ to $710$)

**🔍 Does it make sense?** Open: $\frac{10}{18}=0.556$ A. Closed through G: $0.4\cdot0.694=0.278$ A, exactly half. ✓

**🩺 Postmortem**

- **Where students slip:** Assuming the total current stays the same. That is true only for a very large $R_1$.
- **Remember:** Half deflection: $G=\frac{R_1R_2}{R_1-R_2}=\frac{48}8=6$.

</details>

---

<a id="ja5"></a>
### JA5 · A bridge for a battery

`JEE Advanced 2021 · Paper 2` · numerical value · ★★★

![JA5 A bridge for a battery](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A cell $E$ with the unknown inner resistance $r_1$, a resistor of $25\ \Omega$ and a wire of $100$ cm and $50\ \Omega$ form one loop. A second cell $\dfrac E2$ with a galvanometer leads from the point behind $r_1$ to the wire. No current flows there when it touches at $72$ cm (from the side of $E$). Find $r_1$.

**What it tests:** No current in the side branch.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The galvanometer shows zero. So the second cell is like a measuring stick: it says that the voltage between the two points is exactly $\frac E2$.

**2. What do the words tell me?**

- null point → the inner resistance $r$ of the second cell does not matter
- one loop → one current $I=\frac E{r_1+25+50}$
- $72$ of $100$ cm → $36\ \Omega$ of the wire

**3. What do I want, and what is equal to what?**

- I want: $r_1$.
- **My strategy:** **Voltage between the two points = $\frac E2$.** Walk through the cell $E$, $r_1$ and $36\ \Omega$.

**4. Which concept, and why?**

- $E-I\thinspace (r_1+36)$: The cell lifts by $E$, the resistances take away.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#9-kirchhoff-walk-around-once) · [Lesson 10: The bridge: looking for zero](./00-learn.md#10-the-bridge-looking-for-zero)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Voltage between the two points = $\frac E2$.** Walk through the cell $E$, $r_1$ and $36\ \Omega$.

**Step 1.** Between the points:

$$\underbrace{E}_{\text{cell}}-\underbrace{\dfrac{E\thinspace (r_1+36)}{r_1+75}}_{\text{lost on the way}}=\dfrac E2$$

**Step 2.** So $\dfrac{r_1+36}{r_1+75}=\dfrac12$: $\ 2r_1+72=r_1+75$.

**Step 3.** $r_1=3\ \Omega$.

**✅ Answer.** $3\ \Omega$

**🔍 Does it make sense?** Half of the total $78\ \Omega$ is $39=3+36$. ✓

**🩺 Postmortem**

- **Where students slip:** Bringing in the inner resistance of the second cell. Without current it takes nothing.
- **Remember:** Null point: the side branch carries no current.

</details>

---

<a id="ja6"></a>
### JA6 · One galvanometer, two jobs

`JEE Advanced 2014 · Paper 1` · numerical value · ★★☆

![JA6 One galvanometer, two jobs](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A galvanometer needs $0.006$ A for the full deflection. With $4990\ \Omega$ in series it becomes a voltmeter for $0$ to $30$ V. With $\dfrac{2n}{249}\ \Omega$ in parallel it becomes an ammeter for $0$ to $1.5$ A. Find $n$.

**What it tests:** Series for volt, parallel for ampere.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** As a voltmeter a large resistor in front keeps the current small. As an ammeter a tiny resistor beside it carries nearly all the current.

**2. What do the words tell me?**

- full deflection → always $0.006$ A through G
- $30$ V → total resistance $\frac{30}{0.006}=5000\ \Omega$
- $1.5$ A → $1.494$ A go past G

**3. What do I want, and what is equal to what?**

- I want: $G$, then the small resistor.
- **My strategy:** **First $G$ from the voltmeter, then equal voltage for G and the small resistor.**

**4. Which concept, and why?**

- $V=IR$: Ohm’s law, for each part of the circuit.
- $I_gG=(I-I_g)S$: In parallel: same voltage.

📖 **Not clear yet? Read:** [Lesson 11: Meters that do not disturb](./00-learn.md#11-meters-that-do-not-disturb)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **First $G$ from the voltmeter, then equal voltage for G and the small resistor.**

**Step 1.** $G=5000-4990=10\ \Omega$.

**Step 2.** Same voltage:

$$\underbrace{0.006\cdot10}_{\text{G}}=\underbrace{1.494\cdot S}_{\text{past G}}\quad\Rightarrow\quad S=\dfrac{60}{1494}=\dfrac{10}{249}$$

**Step 3.** $2n=10$.

**✅ Answer.** $n=5$

**🔍 Does it make sense?** $S\approx0.04\ \Omega$: tiny, as it should be. ✓

**🩺 Postmortem**

- **Where students slip:** Using $1.5$ A for the small resistor. $0.006$ A take the other way.
- **Remember:** Voltmeter: large in series. Ammeter: small in parallel.

</details>

---

<a id="ja7"></a>
### JA7 · Iron in aluminium

`JEE Advanced 2015 · Paper 2` · single correct · ★★☆

![JA7 Iron in aluminium](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

An aluminium bar of $50$ mm length has a square cross-section of $7\times7\ \mathrm{mm^2}$. A square hole of $2\times2\ \mathrm{mm^2}$ along the whole bar is filled with iron. $\rho_{Al}=2.7\times10^{-8}$, $\rho_{Fe}=1.0\times10^{-7}\ \Omega\mathrm m$. The resistance between the two ends in $\mathrm{\mu\Omega}$ is

- **(A)** $\dfrac{2475}{64}$
- **(B)** $\dfrac{1875}{64}$
- **(C)** $\dfrac{1875}{49}$
- **(D)** $\dfrac{2475}{132}$

**What it tests:** Two bars side by side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The current can go through the aluminium or through the iron. Both reach from one end to the other. So they are parallel.

**2. What do the words tell me?**

- along the whole bar → both have $50$ mm
- $7\times7$ with a hole $2\times2$ → aluminium area $49-4=45\ \mathrm{mm^2}$
- iron → area $4\ \mathrm{mm^2}$

**3. What do I want, and what is equal to what?**

- I want: The total resistance.
- **My strategy:** **Resistance of each metal, then parallel.**

**4. Which concept, and why?**

- $R=\dfrac{\rho L}A$: Long wire: more resistance. Thick wire: less.
- in parallel: $R=\dfrac{R_1R_2}{R_1+R_2}$: Side by side: the same voltage, the currents add.

📖 **Not clear yet? Read:** [Lesson 3: Why wires resist](./00-learn.md#3-why-wires-resist) · [Lesson 5: One after the other, side by side](./00-learn.md#5-one-after-the-other-side-by-side)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Resistance of each metal, then parallel.**

**Step 1.** Al: $\dfrac{2.7\times10^{-8}\cdot0.05}{45\times10^{-6}}=30\ \mathrm{\mu\Omega}$. Fe: $\dfrac{10^{-7}\cdot0.05}{4\times10^{-6}}=1250\ \mathrm{\mu\Omega}$.

**Step 2.** Parallel:

$$R=\dfrac{\underbrace{30\cdot1250}_{\text{product}}}{\underbrace{30+1250}_{\text{sum}}}=\dfrac{37500}{1280}=\dfrac{1875}{64}$$

**✅ Answer.** (B) $\dfrac{1875}{64}$

**🔍 Does it make sense?** About $29.3$: a little less than the aluminium alone. ✓

**🩺 Postmortem**

- **Where students slip:** Using $49\ \mathrm{mm^2}$ for the aluminium: the hole is missing.
- **Remember:** Same ends = parallel.

</details>

---

<a id="ja8"></a>
### JA8 · Ohm’s law with real meters

`JEE Advanced 2019 · Paper 1` · one or more correct · ★★☆

![JA8 Ohm’s law with real meters](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

Two equal galvanometers ($10\ \Omega$, full deflection at $2\ \mathrm{\mu A}$) become a voltmeter for $100$ mV and an ammeter for $1$ mA. With them and an ideal cell the resistance of $R=1000\ \Omega$ is measured (voltmeter across $R$, ammeter in series). Which are correct?

- **(A)** the measured value lies between $978$ and $982\ \Omega$
- **(B)** the voltmeter has $100\ \mathrm{k\Omega}$
- **(C)** the ammeter has $0.02\ \Omega$ (rounded)
- **(D)** with a cell of $5\ \Omega$ inner resistance the measured value is more than $1000\ \Omega$

**What it tests:** Meters are part of the circuit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The voltmeter is a second road beside $R$. The ammeter counts the current of both roads. So the calculated resistance is a little too small.

**2. What do the words tell me?**

- full deflection $2\ \mathrm{\mu A}$ → the same in both meters
- voltmeter across $R$ → parallel to $R$
- measured value → voltmeter reading over ammeter reading

**3. What do I want, and what is equal to what?**

- I want: The resistances of the meters and the measured value.
- **My strategy:** **Measured value = $R$ parallel to the voltmeter.**

**4. Which concept, and why?**

- $R_V=\dfrac{100\ \mathrm{mV}}{2\ \mathrm{\mu A}}$: Full voltage over full current.
- $S=\dfrac{I_gG}{I-I_g}$: Small resistor of the ammeter.
- in parallel: $R=\dfrac{R_1R_2}{R_1+R_2}$: Side by side: the same voltage, the currents add.

📖 **Not clear yet? Read:** [Lesson 11: Meters that do not disturb](./00-learn.md#11-meters-that-do-not-disturb)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Measured value = $R$ parallel to the voltmeter.**

**Step 1.** $R_V=\dfrac{0.1}{2\times10^{-6}}=50\ 000\ \Omega=50\ \mathrm{k\Omega}$. **(B) false.**

**Step 2.** $S=\dfrac{2\times10^{-6}\cdot10}{0.998\times10^{-3}}=0.02\ \Omega$, and with G beside it still $0.02\ \Omega$. **(C) true.**

**Step 3.** Measured:

$$\dfrac{\underbrace{1000\cdot50\thinspace 000}_{\text{R times voltmeter}}}{\underbrace{51\thinspace 000}_{\text{sum}}}=980\ \Omega$$

**(A) true.**

**Step 4.** A cell with $5\ \Omega$ inside makes both readings smaller by the same factor. The ratio stays. **(D) false.**

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $2\thinspace \%$ too small, because the voltmeter takes $2\thinspace \%$ of the current. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking that the inner resistance of the cell spoils the result. Only what lies between the meters does.
- **Remember:** Measured value = voltage reading over current reading.

</details>

---

<a id="ja9"></a>
### JA9 · Four branches and a key

`JEE Advanced 2023 · Paper 1` · one or more correct · ★★★

![JA9 Four branches and a key](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

Between two rails there are four branches: $15$ V with $R$; $5$ V with $1\ \Omega$; $3\ \Omega$ alone (current $I_1$); and a capacitor of $2\ \mathrm{\mu F}$ with $3\ \Omega$ and a key. With the key open, $1$ A flows through the $1\ \Omega$ resistor. At $t_0$ the key is closed. Which are correct? ($e^{-1}=0.36$)

- **(A)** $R=3\ \Omega$
- **(B)** before $t_0$: $I_1=2$ A
- **(C)** at $t_0+7.2\ \mathrm{\mu s}$ the capacitor current is $0.6$ A
- **(D)** after a long time the capacitor has $12\ \mathrm{\mu C}$

**What it tests:** One voltage for all branches.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** All branches hang between the same two rails. Find the voltage $x$ of the rails and everything else follows. The strong $15$ V battery pushes current backwards into the $5$ V battery.

**2. What do the words tell me?**

- two rails → one unknown voltage $x$
- $1$ A through $1\ \Omega$ → $x=5+1\cdot1=6$ V
- key closed → the capacitor fills with its own time

**3. What do I want, and what is equal to what?**

- I want: $x$, $R$, then the filling.
- **My strategy:** **Find $x$. Then replace all branches without the capacitor by one battery with one resistance.**

**4. Which concept, and why?**

- current in = current out: At a point of a circuit nothing piles up (Kirchhoff).
- $I=\dfrac{V_0}{R_{all}}e^{-t/\tau}$ with $\tau=R_{all}C$: Filling a capacitor.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#9-kirchhoff-walk-around-once) · [Lesson 13: A capacitor joins the circuit](./00-learn.md#13-a-capacitor-joins-the-circuit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Find $x$. Then replace all branches without the capacitor by one battery with one resistance.**

**Step 1.** $x=6$ V, so $I_1=\dfrac63=2$ A. **(B) true.**

**Step 2.** The $15$ V branch gives $1+2=3$ A: $\dfrac{15-6}R=3$, $R=3\ \Omega$. **(A) true.**

**Step 3.** One battery: $6$ V with $3$, $1$, $3\ \Omega$ in parallel $=0.6\ \Omega$.

$$\tau=(\underbrace{0.6}_{\text{three branches}}+\underbrace{3}_{\text{with the capacitor}})\cdot2\ \mathrm{\mu F}=7.2\ \mathrm{\mu s}$$

**Step 4.** At $7.2\ \mathrm{\mu s}$: $\dfrac6{3.6}\cdot0.36=0.6$ A. **(C) true.**

**Step 5.** After a long time: $q=2\cdot6=12\ \mathrm{\mu C}$. **(D) true.**

**✅ Answer.** (A), (B), (C), (D)

**🔍 Does it make sense?** $3$ A in, $1+2$ A out at the rail. ✓

**🩺 Postmortem**

- **Where students slip:** Using only the $3\ \Omega$ of the capacitor branch for $\tau$. The other branches count too.
- **Remember:** Voltage without the capacitor, resistance seen by the capacitor: these two are enough.

> The paper does not say in which direction the $1$ A flows. If it came out of the $5$ V battery, $x$ would be $4$ V and $R=33\ \Omega$. None of the four statements would fit then, so the paper means the first case.

</details>

---

<a id="ja10"></a>
### JA10 · Eight resistors, two batteries

`JEE Advanced 2022 · Paper 1` · one or more correct · ★★★

![JA10 Eight resistors, two batteries](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

All eight resistors have $1\ \Omega$, the ideal batteries $\varepsilon_1=12$ V and $\varepsilon_2=6$ V (both push to the same side). Which are correct?

- **(A)** the current through $R_1$ is $7.2$ A
- **(B)** the current through $R_2$ is $1.2$ A
- **(C)** the current through $R_3$ is $4.8$ A
- **(D)** the current through $R_5$ is $2.4$ A

**What it tests:** Symmetry first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The upper and the lower half are equal. So the top point and the bottom point have the same potential. We may fold the picture along the middle line.

**2. What do the words tell me?**

- upper half = lower half → top and bottom have the same potential
- folded → $R_2\thinspace R_4$, $R_5\thinspace R_6$, $R_7\thinspace R_8$ in parallel: $0.5\ \Omega$ each
- two batteries → two loops are left

**3. What do I want, and what is equal to what?**

- I want: The currents.
- **My strategy:** **Fold, then two loops with two unknown currents.**

**4. Which concept, and why?**

- around a loop: sum of the batteries = sum of all $IR$: Kirchhoff’s loop rule.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#9-kirchhoff-walk-around-once) · [Lesson 12: Networks that look terrible](./00-learn.md#12-networks-that-look-terrible)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Fold, then two loops with two unknown currents.**

**Step 1.** Loop right ($I_1$) and loop left ($I_3$):

$$12=\underbrace{I_1(1+0.5)}_{\text{own resistors}}+\underbrace{0.5\thinspace (I_1-I_3)}_{\text{middle}}$$

**Step 2.** $6=I_3(1+0.5)-0.5\thinspace (I_1-I_3)$.

**Step 3.** So $24=4I_1-I_3$ and $12=4I_3-I_1$. Result: $I_1=7.2$ A, $I_3=4.8$ A. **(A), (C) true.**

**Step 4.** Middle: $7.2-4.8=2.4$ A, shared by $R_2$ and $R_4$: $1.2$ A each. **(B) true.** $I_3$ is shared by $R_5$ and $R_6$: $2.4$ A each. **(D) true.**

**✅ Answer.** (A), (B), (C), (D)

**🔍 Does it make sense?** Outer round: $18=1.5\cdot7.2+1.5\cdot4.8$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing eight unknown currents. The symmetry leaves two.
- **Remember:** Equal halves: points on the mirror sides have equal potential, fold them together.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Current Electricity, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2014 Paper 1, 2015 Paper 2, 2019 Paper 1, 2020 Paper 2, 2021 Papers 1 and 2, 2022 Paper 1, 2023 Paper 1, 2026 Paper 2. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The two answers of 2026 are printed in the official paper and agree. The papers of 2020 to 2024 print no answers; there we rely on our own calculation. The questions of 2014, 2015 and 2019 are retold from public collections, so the order of the options can differ.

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
