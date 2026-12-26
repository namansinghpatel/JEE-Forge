# Semiconductor Electronics — IIT-JEE Zone

> **10 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (0), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Warmer semiconductor · [JM2](#jm2) On which side is it wider? · [JM3](#jm3) Which light wakes the photodiode? · [JM4](#jm4) Many holes, few electrons · [JM5](#jm5) Protect the diode · [JM6](#jm6) Which diode is open? · [JM7](#jm7) Two diodes with a resistance · [JM8](#jm8) A resistor for the Zener diode · [JM9](#jm9) Four times the same gate · [JM10](#jm10) Over the barrier

**🟥 JEE Advanced** — **No JEE Advanced questions here, and this is correct.** The current syllabus of JEE Advanced does not list semiconductor electronics as far as we know, and in all fourteen papers of 2020 to 2026 we found no question on it. For JEE Main the chapter is important: it is asked almost in every shift, and the questions are short. Please compare with the official syllabus of your own year on the site jeeadv.ac.in.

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
| usual silicon diode | open: $0.7$ V, blocked: no current |
| ideal diode | open: wire, blocked: cut |
| doped | $n_en_h=n_i^2$ |
| weakly doped side | wide depletion region |
| longest wavelength for a photodiode | $E_g=\frac{hc}\lambda$ |
| Zener diode | voltage fixed, $I_{max}=\frac PV$ |
| both inputs connected | NAND or NOR becomes NOT |
| warmer semiconductor | more carriers, less resistance |

Diode circuits: **direction first** (which branch is open?), then calculate. Gates: **write the signal on every wire**.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Warmer semiconductor

`JEE Main 2023 · 31 January, Shift 1` · single correct · ★☆☆

![JM1 Warmer semiconductor](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The temperature of a semiconductor rises. What happens to the number $n_e$ of electrons in the conduction band and to the resistance?

- **(A)** $n_e$ decreases, the resistance increases
- **(B)** both increase
- **(C)** $n_e$ increases, the resistance decreases
- **(D)** both decrease

**What it tests:** Opposite to a metal.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** In a cold semiconductor almost all electrons are bound. Heat sets some of them free. More free electrons carry the current more easily.

**2. What do the words tell me?**

- temperature rises → more electrons jump over the gap
- conduction band → the free electrons
- resistance → falls when there are more carriers

**3. What do I want, and what is equal to what?**

- I want: The direction of both changes.
- **My strategy:** **First the number, then the resistance from it.**

**4. Which concept, and why?**

- $\sigma=e(n_e\mu_e+n_h\mu_h)$: More carriers, better conduction.

📖 **Not clear yet? Read:** [Lesson 1: Can the electron move?](./00-learn.md#1-can-the-electron-move) · [Lesson 3: How well does it conduct?](./00-learn.md#3-how-well-does-it-conduct)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **First the number, then the resistance from it.**

**Step 1.** Chain:

$$\underbrace{T\uparrow}_{\text{heat}}\ \Rightarrow\ \underbrace{n_e\uparrow}_{\text{more free}}\ \Rightarrow\ \underbrace{R\downarrow}_{\text{easier way}}$$

**✅ Answer.** (C) $n_e$ increases, the resistance decreases

**🔍 Does it make sense?** A metal does the opposite: there all electrons are free already, heat only disturbs them ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking of a metal wire.
- **Remember:** Semiconductor: warm means better.

</details>

---

<a id="jm2"></a>
### JM2 · On which side is it wider?

`JEE Main 2026 · 5 April, Shift 2` · single correct · ★☆☆

![JM2 On which side is it wider?](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

In a p-n diode the p side has $10^{15}$ foreign atoms per $\mathrm{cm^3}$, the n side $10^{18}$. Which statement is true?

- **(A)** The depletion region is equally wide on both sides.
- **(B)** The depletion region is wider on the p side than on the n side.
- **(C)** The depletion region is wider on the n side than on the p side.
- **(D)** There is no depletion region, as the sides are not doped equally.

**What it tests:** Few atoms need more room.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** On both sides the same amount of charge stays behind, with opposite signs. Where there are few charged atoms per volume, a wider strip is needed.

**2. What do the words tell me?**

- depletion region → zone without free carriers
- $10^{15}$ and $10^{18}$ → p side has a thousand times fewer
- same charge → the whole diode stays neutral

**3. What do I want, and what is equal to what?**

- I want: The wider side.
- **My strategy:** **Same charge on both sides: number per volume × width is equal.**

**4. Which concept, and why?**

- $N_Ax_p=N_Dx_n$: Charge left behind on the p side = on the n side.

📖 **Not clear yet? Read:** [Lesson 4: Where p meets n](./00-learn.md#4-where-p-meets-n)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Same charge on both sides: number per volume × width is equal.**

**Step 1.** Balance:

$$\underbrace{10^{15}\cdot x_p}_{\text{p side}}=\underbrace{10^{18}\cdot x_n}_{\text{n side}}\quad\Rightarrow\quad x_p=1000\thinspace x_n$$

**✅ Answer.** (B) wider on the p side

**🔍 Does it make sense?** Almost the whole zone lies in the weakly doped side ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that more atoms make a wider zone.
- **Remember:** Weakly doped: wide.

</details>

---

<a id="jm3"></a>
### JM3 · Which light wakes the photodiode?

`JEE Main 2024 · 1 February, Shift 2` · single correct · ★☆☆

![JM3 Which light wakes the photodiode?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The conductivity of a photodiode changes only when the wavelength of the light is shorter than $660$ nm. Its band gap is $\frac X8$ eV. Find $X$. ($h=6.6\times10^{-34}$ J s, $e=1.6\times10^{-19}$ C)

- **(A)** $11$
- **(B)** $13$
- **(C)** $15$
- **(D)** $21$

**What it tests:** The photon must pay the gap.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Light with $660$ nm has just enough energy to lift an electron over the gap. Longer waves have too little.

**2. What do the words tell me?**

- only below $660$ nm → photon energy at $660$ nm = gap
- $\frac X8$ eV → answer in eV: divide by $e$

**3. What do I want, and what is equal to what?**

- I want: $E_g$.
- **My strategy:** **Gap = energy of the photon at the limit.**

**4. Which concept, and why?**

- $E_g=\dfrac{hc}\lambda$: Limit of the wavelength.

📖 **Not clear yet? Read:** [Lesson 9: Light in, light out](./00-learn.md#9-light-in-light-out) · [Dual Nature, Lesson 1: Light comes in packets](../11-dual-nature/00-learn.md#1-light-comes-in-packets)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Gap = energy of the photon at the limit.**

**Step 1.** Gap:

$$E_g=\dfrac{\underbrace{6.6\times10^{-34}\cdot3\times10^8}_{\text{h c}}}{\underbrace{660\times10^{-9}\cdot1.6\times10^{-19}}_{\text{wavelength, into eV}}}=\dfrac3{1.6}=\dfrac{15}8\ \mathrm{eV}$$

**✅ Answer.** (C) $15$

**🔍 Does it make sense?** $1.9$ eV, red light ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to divide by $e$.
- **Remember:** Quick: $\frac{1240}{\lambda}$ with $\lambda$ in nm.

</details>

---

<a id="jm4"></a>
### JM4 · Many holes, few electrons

`JEE Main 2021 · 25 July, Shift 2` · numerical value · ★☆☆

![JM4 Many holes, few electrons](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A semiconductor has $1.5\times10^{16}$ carriers per $\mathrm{m^3}$ in the pure state. After doping, the density of holes is $4.5\times10^{22}$ per $\mathrm{m^3}$. The density of electrons is $x\times10^9$ per $\mathrm{m^3}$. Find $x$.

**What it tests:** The product stays.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** More holes mean that electrons find a partner more often and disappear. The product of both numbers stays the same at a fixed temperature.

**2. What do the words tell me?**

- pure state → $n_i$, electrons = holes
- after doping → holes given
- same temperature → $n_en_h=n_i^2$

**3. What do I want, and what is equal to what?**

- I want: $n_e$.
- **My strategy:** **Square of the pure value over the number of holes.**

**4. Which concept, and why?**

- $n_e\thinspace n_h=n_i^2$: Law of mass action.

📖 **Not clear yet? Read:** [Lesson 2: One foreign atom in a million](./00-learn.md#2-one-foreign-atom-in-a-million)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Square of the pure value over the number of holes.**

**Step 1.** Electrons:

$$n_e=\dfrac{\underbrace{(1.5\times10^{16})^2}_{\text{pure, squared}}}{\underbrace{4.5\times10^{22}}_{\text{holes}}}=\dfrac{2.25\times10^{32}}{4.5\times10^{22}}=5\times10^9$$

**✅ Answer.** $x=5$

**🔍 Does it make sense?** Far fewer electrons than before: p type ✓.

**🩺 Postmortem**

- **Where students slip:** Subtracting instead of using the product.
- **Remember:** One rises by a factor, the other falls by it.

</details>

---

<a id="jm5"></a>
### JM5 · Protect the diode

`JEE Main 2020 · 3 September, Shift 1` · single correct · ★☆☆

![JM5 Protect the diode](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A diode in forward direction has a voltage of $0.5$ V. It stands at most $10$ mA. The battery has $1.5$ V. The smallest resistance in series with the diode that keeps the current safe is

- **(A)** $50\ \Omega$
- **(B)** $200\ \Omega$
- **(C)** $300\ \Omega$
- **(D)** $100\ \Omega$

**What it tests:** The rest falls on the resistor.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The diode takes its fixed $0.5$ V. The remaining voltage falls on the resistor and decides the current.

**2. What do the words tell me?**

- $0.5$ V → taken by the diode
- at most $10$ mA → largest current
- smallest resistance → just at the limit

**3. What do I want, and what is equal to what?**

- I want: $R$.
- **My strategy:** **Remaining voltage over largest current.**

**4. Which concept, and why?**

- $V_{battery}=V_{diode}+IR$: Once around the circuit.

📖 **Not clear yet? Read:** [Lesson 5: A one-way street](./00-learn.md#5-a-one-way-street) · [Lesson 6: Diodes in a circuit](./00-learn.md#6-diodes-in-a-circuit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Remaining voltage over largest current.**

**Step 1.** Resistance:

$$R=\dfrac{\underbrace{1.5-0.5}_{\text{rest in volt}}}{\underbrace{0.010}_{\text{limit in ampere}}}=100\ \Omega$$

**✅ Answer.** (D) $100\ \Omega$

**🔍 Does it make sense?** Larger resistors are safe too, the current is only smaller ✓.

**🩺 Postmortem**

- **Where students slip:** Using the full $1.5$ V: $150\ \Omega$. It is not among the options.
- **Remember:** First subtract the voltage of the diode.

</details>

---

<a id="jm6"></a>
### JM6 · Which diode is open?

`JEE Main 2021 · 25 February, Shift 1` · single correct · ★☆☆

![JM6 Which diode is open?](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A battery of $5$ V is connected to $X$ and $Y$, plus to $X$. $D_1$ and $D_2$ are usual silicon diodes. The current from the battery is about

- **(A)** $0.5$ A
- **(B)** $1.5$ A
- **(C)** $0.43$ A
- **(D)** $0.86$ A

**What it tests:** Follow the arrow.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The arrow of a diode shows the way in which it lets the current through. One of the two branches is blocked. Its resistor does not matter.

**2. What do the words tell me?**

- plus to $X$ → current comes from the left
- $D_1$ and $D_2$ → point in opposite directions
- silicon → open: about $0.7$ V

**3. What do I want, and what is equal to what?**

- I want: $I$.
- **My strategy:** **Remove the blocked branch.** Then take $0.7$ V away.

**4. Which concept, and why?**

- $I=\dfrac{V-0.7}R$: One open silicon diode in the branch.

📖 **Not clear yet? Read:** [Lesson 5: A one-way street](./00-learn.md#5-a-one-way-street) · [Lesson 6: Diodes in a circuit](./00-learn.md#6-diodes-in-a-circuit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Remove the blocked branch.** Then take $0.7$ V away.

**Step 1.** From the left: $D_1$ points to the right, open. $D_2$ points to the left, blocked.

**Step 2.** Current:

$$I=\dfrac{\underbrace{5-0.7}_{\text{rest}}}{\underbrace{10}_{\text{branch of D1}}}=0.43\ \mathrm A$$

**✅ Answer.** (C) $0.43$ A

**🔍 Does it make sense?** With plus on $Y$ the other branch would carry $\frac{4.3}5=0.86$ A, option (D) ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the $0.7$ V: $0.5$ A, option (A).
- **Remember:** "Usual silicon diode" means $0.7$ V.

</details>

---

<a id="jm7"></a>
### JM7 · Two diodes with a resistance

`JEE Main 2021 · 26 February, Shift 1` · numerical value · ★☆☆

![JM7 Two diodes with a resistance](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

Each diode has the resistance $50\ \Omega$ in forward direction and lets nothing through in the other direction. The battery has $6$ V. Find the current through the $120\ \Omega$ in mA.

**What it tests:** One branch falls away.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The battery pushes the current out of its plus pole. We follow it round and see which diode lets it pass.

**2. What do the words tell me?**

- nothing in the other direction → this branch is cut
- $50\ \Omega$ → open diode is a small resistor
- $120\ \Omega$ → carries the whole current

**3. What do I want, and what is equal to what?**

- I want: $I$.
- **My strategy:** **Cut the blocked branch. The rest is in series.**

**4. Which concept, and why?**

- $I=\dfrac V{R_1+R_2+R_3}$: Series circuit.

📖 **Not clear yet? Read:** [Lesson 6: Diodes in a circuit](./00-learn.md#6-diodes-in-a-circuit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Cut the blocked branch. The rest is in series.**

**Step 1.** Plus is on the left. The current goes up on the left and to the right through $D_1$. $D_2$ is blocked.

**Step 2.** Current:

$$I=\dfrac6{\underbrace{50}_{\text{diode}}+\underbrace{130}_{\text{upper resistor}}+\underbrace{120}_{\text{lower resistor}}}=\dfrac6{300}=0.020\ \mathrm A$$

**✅ Answer.** $20$ mA

**🔍 Does it make sense?** Round number: the resistances were chosen for it ✓.

**🩺 Postmortem**

- **Where students slip:** Counting both branches in parallel.
- **Remember:** First the direction, then calculate.

</details>

---

<a id="jm8"></a>
### JM8 · A resistor for the Zener diode

`JEE Main 2026 · 4 April, Shift 2` · numerical value · ★★☆

![JM8 A resistor for the Zener diode](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A Zener diode has the voltage $10$ V and stands at most $0.5$ W. It is connected to $25$ V. Which resistance in series (in $\Omega$) is needed at least?

**What it tests:** Power gives the current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The Zener diode holds its $10$ V. The rest of the voltage falls on the resistor. The power limit tells how much current is allowed.

**2. What do the words tell me?**

- $0.5$ W at $10$ V → largest current $\frac PV$
- $25$ V → $15$ V are left for the resistor
- at least → at the largest current

**3. What do I want, and what is equal to what?**

- I want: $R$.
- **My strategy:** **Largest current from the power. Then remaining voltage over current.**

**4. Which concept, and why?**

- $P=VI$: Power of the diode.
- $V=V_Z+IR$: Once around the circuit.

📖 **Not clear yet? Read:** [Lesson 8: A voltage that does not move](./00-learn.md#8-a-voltage-that-does-not-move)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Largest current from the power. Then remaining voltage over current.**

**Step 1.** $I_{max}=\dfrac{0.5}{10}=0.05$ A.

**Step 2.** Resistance:

$$R=\dfrac{\underbrace{25-10}_{\text{rest}}}{\underbrace{0.05}_{\text{largest current}}}=300\ \Omega$$

**✅ Answer.** $300\ \Omega$

**🔍 Does it make sense?** Power in the resistor: $0.75$ W, more than in the diode ✓.

**🩺 Postmortem**

- **Where students slip:** Using the power formula with $25$ V.
- **Remember:** Zener: voltage fixed, current limited.

</details>

---

<a id="jm9"></a>
### JM9 · Four times the same gate

`JEE Main 2021 · 17 March, Shift 1` · single correct · ★★☆

![JM9 Four times the same gate](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

Four NOR gates are connected as shown. The whole circuit works like

- **(A)** AND gate
- **(B)** NOR gate
- **(C)** NAND gate
- **(D)** XOR gate

**What it tests:** Name every wire.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** If both inputs of a NOR gate are connected, it just turns the signal round: a NOT gate. We write the signal on each wire, from left to right.

**2. What do the words tell me?**

- both inputs connected → NOT
- middle gate → NOR of $\bar A$ and $\bar B$
- last gate → NOT again

**3. What do I want, and what is equal to what?**

- I want: $Y$ from $A$ and $B$.
- **My strategy:** **Go from left to right and write down each signal.**

**4. Which concept, and why?**

- $\overline{\bar A+\bar B}=A\cdot B$: De Morgan: turn round, and "or" becomes "and".

📖 **Not clear yet? Read:** [Lesson 10: Machines that say yes or no](./00-learn.md#10-machines-that-say-yes-or-no)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Go from left to right and write down each signal.**

**Step 1.** Left: $\bar A$ and $\bar B$.

**Step 2.** Middle:

$$\overline{\underbrace{\bar A+\bar B}_{\text{NOR inputs}}}=A\cdot B\quad\Rightarrow\quad Y=\underbrace{\overline{A\cdot B}}_{\text{last gate: NOT}}$$

**✅ Answer.** (C) NAND gate

**🔍 Does it make sense?** Test $A=B=1$: left $0,0$; middle $1$; end $0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping before the last gate: AND, option (A).
- **Remember:** Check the result with one line of the table.

</details>

---

<a id="jm10"></a>
### JM10 · Over the barrier

`JEE Main 2022 · 29 June, Shift 2` · numerical value · ★★☆

![JM10 Over the barrier](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

At a p-n junction there is a barrier of $0.4$ V. An electron enters it from the n side with $6.0\times10^5$ m/s. It reaches the p side with $\frac x3\times10^5$ m/s. Find $x$. ($m=9\times10^{-31}$ kg, $e=1.6\times10^{-19}$ C)

**What it tests:** A ball rolls up a hill.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The barrier slows the electron down. It pays $0.4$ eV of its kinetic energy.

**2. What do the words tell me?**

- barrier $0.4$ V → costs $eV=0.64\times10^{-19}$ J
- from the n side → against the field for electrons: slower
- $\frac x3$ → thirds will come out

**3. What do I want, and what is equal to what?**

- I want: The speed after the barrier.
- **My strategy:** **Energy before $-$ price = energy after.**

**4. Which concept, and why?**

- $\dfrac12mv_1^2-eV=\dfrac12mv_2^2$: Energy account.

📖 **Not clear yet? Read:** [Lesson 4: Where p meets n](./00-learn.md#4-where-p-meets-n) · [Potential and Capacitance, Lesson 2: From volts to speed](../02-electrostatic-potential-capacitance/00-learn.md#2-from-volts-to-speed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Energy before $-$ price = energy after.**

**Step 1.** Before: $\frac12\cdot9\times10^{-31}\cdot36\times10^{10}=1.62\times10^{-19}$ J.

**Step 2.** After:

$$\underbrace{1.62}_{\text{before}}-\underbrace{0.64}_{\text{price}}=0.98\quad(\times10^{-19}\ \mathrm J)$$

**Step 3.** $v_2=\sqrt{\dfrac{2\cdot0.98\times10^{-19}}{9\times10^{-31}}}=\dfrac{14}3\times10^5$ m/s.

**✅ Answer.** $x=14$

**🔍 Does it make sense?** $4.7\times10^5$: slower than before ✓.

**🩺 Postmortem**

- **Where students slip:** Subtracting the speeds instead of the energies.
- **Remember:** Energies are subtracted, never speeds.

</details>

---

## 🟥 JEE Advanced

**No JEE Advanced questions here, and this is correct.** The current syllabus of JEE Advanced does not list semiconductor electronics as far as we know, and in all fourteen papers of 2020 to 2026 we found no question on it. For JEE Main the chapter is important: it is asked almost in every shift, and the questions are short. Please compare with the official syllabus of your own year on the site jeeadv.ac.in.

---

## 📚 Where the questions come from

- **JEE Main:** chapter Semiconductors and Electronic Devices, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** we looked through all fourteen papers of 2020 to 2026 and found no question on this chapter. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program.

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
