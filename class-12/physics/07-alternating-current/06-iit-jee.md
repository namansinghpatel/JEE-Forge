# Alternating Current — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Direct and alternating together · [JM2](#jm2) A capacitor lets current pass · [JM3](#jm3) From the peak to the rms value · [JM4](#jm4) Reactance at resonance · [JM5](#jm5) Power with a phase angle · [JM6](#jm6) The capacitor helps · [JM7](#jm7) A coil on two sources · [JM8](#jm8) An electric swing · [JM9](#jm9) Loads of a transformer · [JM10](#jm10) A lamp for half the voltage

**🟥 JEE Advanced** — [JA1](#ja1) A three-phase voltmeter · [JA2](#ja2) Which frequency is right? · [JA3](#ja3) Fill the capacitor · [JA4](#ja4) Lamp and capacitor · [JA5](#ja5) Two branches · [JA6](#ja6) Four numbers of a resonance · [JA7](#ja7) Load the coil, then let it swing · [JA8](#ja8) A swing pushed by a field · [JA9](#ja9) Power for a town · [JA10](#ja10) A coil inside a coil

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
| number in front of $t$ | this is $\omega$ |
| peak or rms? | peak $=\sqrt2$ rms |
| direct current through a coil | measures $R$ |
| alternating current | measures $Z$ |
| in phase, power factor $1$ | resonance |
| voltages in series | Pythagoras |
| currents in parallel | pointers |
| coil and capacitor alone | energy swings: $\frac12LI^2=\frac12CV^2$ |

Draw one triangle: **$R$ to the right, $X_L-X_C$ upwards, $Z$ is the long side.** Nearly every question asks for one side or for the angle.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Direct and alternating together

`JEE Main 2024 · 4 April, Shift 1` · numerical value · ★☆☆

![JM1 Direct and alternating together](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A current is $i=6+\sqrt{56}\sin\left(100\pi t+\frac\pi3\right)$ ampere. Find its rms value.

**What it tests:** Heat adds, not current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Two currents flow in the same wire: a steady one and a swinging one. The rms value asks: which steady current makes the same heat?

**2. What do the words tell me?**

- $6$ → direct part: heat like $6^2=36$
- $\sqrt{56}\sin$ → swinging part: heat like $\frac{56}2=28$
- rms → root of the sum of the squares

**3. What do I want, and what is equal to what?**

- I want: $I_{rms}$.
- **My strategy:** **Add the squares, then the root.**

**4. Which concept, and why?**

- $I_{rms}=\sqrt{I_{dc}^2+\dfrac{I_0^2}2}$: The mixed part averages to zero.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#1-220-volts-are-not-the-top) · [Lesson 10: Other shapes, and AC on DC](./00-learn.md#10-other-shapes-and-ac-on-dc)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Add the squares, then the root.**

**Step 1.** Sum:

$$I_{rms}=\sqrt{\underbrace{36}_{\text{steady}}+\underbrace{28}_{\text{swinging}}}=8\ \mathrm A$$

**✅ Answer.** $8$ A

**🔍 Does it make sense?** More than $6$, but less than $6+5.3$. ✓

**🩺 Postmortem**

- **Where students slip:** Adding $6$ and $\sqrt{28}$ directly.
- **Remember:** rms values of different kinds: Pythagoras.

</details>

---

<a id="jm2"></a>
### JM2 · A capacitor lets current pass

`JEE Main 2024 · 8 April, Shift 2` · numerical value · ★☆☆

![JM2 A capacitor lets current pass](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A source $E=110\sqrt2\sin100t$ (volt) is connected to a capacitor of $2\ \mathrm{\mu F}$. Find the rms current in mA.

**What it tests:** Read the formula of the source.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The capacitor is filled and emptied all the time. So a current flows to and fro in the wires.

**2. What do the words tell me?**

- $110\sqrt2$ → peak; rms is $110$ V
- $100t$ → $\omega=100$, not $100\pi$
- capacitor alone → only $X_C$

**3. What do I want, and what is equal to what?**

- I want: $I_{rms}$.
- **My strategy:** **rms voltage over $X_C$**, which is rms voltage times $\omega C$.

**4. Which concept, and why?**

- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#1-220-volts-are-not-the-top) · [Lesson 3: The capacitor: always early](./00-learn.md#3-the-capacitor-always-early)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **rms voltage over $X_C$**, which is rms voltage times $\omega C$.

**Step 1.** Current:

$$I=\underbrace{110}_{\text{rms voltage}}\cdot\underbrace{100\cdot2\times10^{-6}}_{\text{one over reactance}}=0.022\ \mathrm A$$

**✅ Answer.** $22$ mA

**🔍 Does it make sense?** $X_C=5000\ \Omega$: a small capacitor at a low frequency blocks well. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $\omega=2\pi\cdot100$.
- **Remember:** The number in front of $t$ is $\omega$.

</details>

---

<a id="jm3"></a>
### JM3 · From the peak to the rms value

`JEE Main 2021 · 25 July, Shift 2` · single correct · ★☆☆

![JM3 From the peak to the rms value](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A resistor of $10\ \Omega$ is connected to $220$ V, $50$ Hz. How long does the current take from its largest value to its rms value?

- **(A)** $2.5$ ms
- **(B)** $1.5$ ms
- **(C)** $3.0$ ms
- **(D)** $4.5$ ms

**What it tests:** An angle becomes a time.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The current swings like a turning pointer. From the top down to $\frac1{\sqrt2}$ of the top the pointer turns by $45^\circ$.

**2. What do the words tell me?**

- largest value → start at the top: cosine
- rms value → $\cos\theta=\frac1{\sqrt2}$, so $45^\circ$
- $50$ Hz → full round in $20$ ms

**3. What do I want, and what is equal to what?**

- I want: The time.
- **My strategy:** **Part of the round = part of the period.**

**4. Which concept, and why?**

- $I_{rms}=\dfrac{I_0}{\sqrt2}$: Sine current with the peak $I_0$. Same heat as this direct current.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#1-220-volts-are-not-the-top)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Part of the round = part of the period.**

**Step 1.** Time:

$$t=\underbrace{\dfrac{45^\circ}{360^\circ}}_{\text{part of the round}}\cdot\underbrace{20\ \mathrm{ms}}_{\text{period}}=2.5\ \mathrm{ms}$$

**✅ Answer.** (A) $2.5$ ms

**🔍 Does it make sense?** From the top to zero it takes $5$ ms. Half of the angle, half of the time. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking the fall is even with time: the first $29\thinspace \%$ of the fall take half of the time.
- **Remember:** Always change values into angles first.

</details>

---

<a id="jm4"></a>
### JM4 · Reactance at resonance

`JEE Main 2026 · 5 April, Shift 2` · numerical value · ★☆☆

![JM4 Reactance at resonance](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A series circuit has $R=20\ \Omega$, $L=1.6$ H, $C=40\ \mathrm{\mu F}$. Find the reactance of the coil at the resonance frequency in $\Omega$.

**What it tests:** No need for the frequency.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** At resonance coil and capacitor have the same reactance. It depends only on $L$ and $C$.

**2. What do the words tell me?**

- resonance → $X_L=X_C$
- $R=20$ → not needed
- $L$ and $C$ → $X_L\cdot X_C=\frac LC$ at every frequency

**3. What do I want, and what is equal to what?**

- I want: $X_L$.
- **My strategy:** **$X_L=\sqrt{\frac LC}$**, because both are equal and their product is $\frac LC$.

**4. Which concept, and why?**

- $\omega_0=\dfrac1{\sqrt{LC}}$: Resonance: coil and capacitor cancel each other.
- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.

📖 **Not clear yet? Read:** [Lesson 5: Resonance: the right rhythm](./00-learn.md#5-resonance-the-right-rhythm)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$X_L=\sqrt{\frac LC}$**, because both are equal and their product is $\frac LC$.

**Step 1.** Root:

$$X_L=\sqrt{\dfrac{\underbrace{1.6}_{\text{L}}}{\underbrace{40\times10^{-6}}_{\text{C}}}}=\sqrt{40\thinspace 000}=200\ \Omega$$

**✅ Answer.** $200\ \Omega$

**🔍 Does it make sense?** $\omega_0=125$ per second, times $1.6$ H: $200$. ✓

**🩺 Postmortem**

- **Where students slip:** Mixing up $\sqrt{\frac LC}$ (ohm) and $\frac1{\sqrt{LC}}$ (per second).
- **Remember:** $\sqrt{L/C}$ is a resistance.

</details>

---

<a id="jm5"></a>
### JM5 · Power with a phase angle

`JEE Main 2024 · 31 January, Shift 2` · single correct · ★☆☆

![JM5 Power with a phase angle](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

The voltage $V=20\sin200\pi t$ drives the current $I=10\sin\left(200\pi t+\frac\pi3\right)$ in a series LCR circuit. The mean power is

- **(A)** $21.6$ W
- **(B)** $200$ W
- **(C)** $173.2$ W
- **(D)** $50$ W

**What it tests:** Peaks, then the angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Voltage and current are not in step. For a part of the time the circuit gives energy back to the source. So the mean power is smaller.

**2. What do the words tell me?**

- $20$ and $10$ → peak values: product halved
- $\frac\pi3$ → $\cos60^\circ=\frac12$
- LCR → the details do not matter

**3. What do I want, and what is equal to what?**

- I want: The mean power.
- **My strategy:** **Half of the product of the peaks, times $\cos\phi$.**

**4. Which concept, and why?**

- $P=V_{rms}I_{rms}\cos\phi$: Only the part of the current in step with the voltage gives power.

📖 **Not clear yet? Read:** [Lesson 7: Who pays? Power](./00-learn.md#7-who-pays-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Half of the product of the peaks, times $\cos\phi$.**

**Step 1.** Power:

$$P=\underbrace{\dfrac{20\cdot10}2}_{\text{rms times rms}}\cdot\underbrace{\cos60^\circ}_{\text{out of step}}=50\ \mathrm W$$

**✅ Answer.** (D) $50$ W

**🔍 Does it make sense?** In step it would be $100$ W. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the $\frac12$ for the peak values: $100$ W.
- **Remember:** $P=\frac12V_0I_0\cos\phi$.

</details>

---

<a id="jm6"></a>
### JM6 · The capacitor helps

`JEE Main 2023 · 30 January, Shift 1` · single correct · ★☆☆

![JM6 The capacitor helps](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

In a series circuit of $L$ and $R$ with $X_L=R$ the power factor is $P_1$. A capacitor with $X_C=X_L$ is added in series: $P_2$. $P_1:P_2$ is

- **(A)** $1:\sqrt2$
- **(B)** $1:3$
- **(C)** $1:2$
- **(D)** $1:1$

**What it tests:** Resonance makes the factor one.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The coil puts the current behind the voltage. The capacitor pulls it forward by the same amount. Then both are in step.

**2. What do the words tell me?**

- $X_L=R$ → angle $45^\circ$
- $X_C=X_L$ → both cancel: only $R$ is left
- power factor → $\cos\phi=\frac RZ$

**3. What do I want, and what is equal to what?**

- I want: $P_1:P_2$.
- **My strategy:** **$\cos\phi=\frac RZ$ before and after.**

**4. Which concept, and why?**

- $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\ I=\dfrac VZ$: Series circuit: resistance and reactance add at a right angle.

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#4-all-three-in-a-row) · [Lesson 7: Who pays? Power](./00-learn.md#7-who-pays-power) · [Lesson 12: Helping a motor](./00-learn.md#12-helping-a-motor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$\cos\phi=\frac RZ$ before and after.**

**Step 1.** Before:

$$P_1=\dfrac{R}{\underbrace{\sqrt{R^2+R^2}}_{\text{R and coil}}}=\dfrac1{\sqrt2}$$

**Step 2.** After: $Z=R$, so $P_2=1$.

**✅ Answer.** (A) $1:\sqrt2$

**🔍 Does it make sense?** The largest possible power factor is $1$. ✓

**🩺 Postmortem**

- **Where students slip:** Adding $R+X_L=2R$ directly: this gives $1:2$, option (C).
- **Remember:** Power factor $1$ = resonance.

</details>

---

<a id="jm7"></a>
### JM7 · A coil on two sources

`JEE Main 2024 · 9 April, Shift 1` · numerical value · ★★☆

![JM7 A coil on two sources](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A coil draws $5$ A from a direct source of $20$ V. From an alternating source of $20$ V, $50$ Hz it draws $4$ A. Find its inductance in mH ($\pi=3$).

**What it tests:** Two measurements, two unknowns.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** For direct current the coil is only a wire with a resistance. For alternating current its reactance comes in addition.

**2. What do the words tell me?**

- direct, $5$ A → $R=\frac{20}5=4\ \Omega$
- alternating, $4$ A → $Z=\frac{20}4=5\ \Omega$
- $\pi=3$ → $\omega=300$

**3. What do I want, and what is equal to what?**

- I want: $L$.
- **My strategy:** **$R$ from the first, $Z$ from the second. Pythagoras gives $X_L$.**

**4. Which concept, and why?**

- $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\ I=\dfrac VZ$: Series circuit: resistance and reactance add at a right angle.
- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.

📖 **Not clear yet? Read:** [Lesson 2: The coil: always late](./00-learn.md#2-the-coil-always-late) · [Lesson 4: All three in a row](./00-learn.md#4-all-three-in-a-row)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **$R$ from the first, $Z$ from the second. Pythagoras gives $X_L$.**

**Step 1.** Triangle:

$$X_L=\sqrt{\underbrace{5^2}_{\text{Z}}-\underbrace{4^2}_{\text{R}}}=3\ \Omega$$

**Step 2.** $L=\dfrac3{300}=0.01$ H.

**✅ Answer.** $10$ mH

**🔍 Does it make sense?** $3,4,5$: the numbers were chosen for it. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $X_L=5-4=1$.
- **Remember:** Direct current measures $R$, alternating current measures $Z$.

</details>

---

<a id="jm8"></a>
### JM8 · An electric swing

`JEE Main 2024 · 29 January, Shift 1` · single correct · ★☆☆

![JM8 An electric swing](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A capacitor of $100\ \mathrm{\mu F}$ is charged to $12$ V and connected to a coil of $6.4$ mH. The largest current is

- **(A)** $2.0$ A
- **(B)** $3.2$ A
- **(C)** $1.5$ A
- **(D)** $1.2$ A

**What it tests:** Energy moves to and fro.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The energy swings between capacitor and coil. When the capacitor is empty, all the energy is in the coil: the current is largest.

**2. What do the words tell me?**

- charged to $12$ V → energy $\frac12CV^2$
- largest current → all energy in the coil: $\frac12LI^2$
- no resistance named → nothing is lost

**3. What do I want, and what is equal to what?**

- I want: $I$.
- **My strategy:** **Energy of the full capacitor = energy of the coil.**

**4. Which concept, and why?**

- $\frac12CV^2=\frac12LI^2$: So $I=V\sqrt{\dfrac CL}$.

📖 **Not clear yet? Read:** [Lesson 9: A swing made of electricity](./00-learn.md#9-a-swing-made-of-electricity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Energy of the full capacitor = energy of the coil.**

**Step 1.** Energy:

$$\underbrace{100\times10^{-6}\cdot12^2}_{\text{capacitor}}=\underbrace{6.4\times10^{-3}\cdot I^2}_{\text{coil}}\quad\Rightarrow\quad I^2=2.25$$

**Step 2.** $I=1.5$ A.

**✅ Answer.** (C) $1.5$ A

**🔍 Does it make sense?** $\sqrt{\frac LC}=8\ \Omega$, and $\frac{12}8=1.5$. ✓

**🩺 Postmortem**

- **Where students slip:** Turning $\frac CL$ round.
- **Remember:** Swing: $I_0=\dfrac{V_0}{\sqrt{L/C}}$.

</details>

---

<a id="jm9"></a>
### JM9 · Loads of a transformer

`JEE Main 2022 · 28 July, Shift 2` · single correct · ★★☆

![JM9 Loads of a transformer](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

An ideal transformer ($8$ kV to $160$ V) feeds a load of $80$ kW with power factor $1$. The loads seen in the primary and in the secondary circuit are

- **(A)** $800\ \Omega$ and $1.06\ \Omega$
- **(B)** $10\ \Omega$ and $500\ \Omega$
- **(C)** $800\ \Omega$ and $0.32\ \Omega$
- **(D)** $1.06\ \Omega$ and $500\ \Omega$

**What it tests:** Same power, different voltage.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** An ideal transformer loses nothing. The same power flows with a high voltage and a small current, or with a low voltage and a large current.

**2. What do the words tell me?**

- ideal → power in = power out = $80$ kW
- power factor $1$ → behaves like a resistor
- loads → voltage over current on each side

**3. What do I want, and what is equal to what?**

- I want: Two resistances.
- **My strategy:** **$R=\frac{V^2}P$ on each side.**

**4. Which concept, and why?**

- $P=\dfrac{V^2}R$: Resistor at the rms voltage $V$.

📖 **Not clear yet? Read:** [Lesson 8: The transformer](./00-learn.md#8-the-transformer)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$R=\frac{V^2}P$ on each side.**

**Step 1.** Both sides:

$$R_1=\dfrac{\underbrace{8000^2}_{\text{primary}}}{80\thinspace 000}=800\ \Omega,\qquad R_2=\dfrac{\underbrace{160^2}_{\text{secondary}}}{80\thinspace 000}=0.32\ \Omega$$

**✅ Answer.** (C) $800\ \Omega$ and $0.32\ \Omega$

**🔍 Does it make sense?** Voltages $50:1$, resistances $2500:1$. ✓

**🩺 Postmortem**

- **Where students slip:** Using the ratio $50$ for the resistances too. It goes with the square.
- **Remember:** Seen through a transformer: resistance times the ratio squared.

</details>

---

<a id="jm10"></a>
### JM10 · A lamp for half the voltage

`JEE Main 2022 · 27 July, Shift 1` · numerical value · ★★☆

![JM10 A lamp for half the voltage](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A lamp ($50$ W, $100$ V) shall burn normally at $200$ V, $50$ Hz. For this a capacitor of $\dfrac{50}{\pi\sqrt x}\ \mathrm{\mu F}$ is put in series. Find $x$.

**What it tests:** The capacitor takes voltage, not power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The capacitor takes the voltage that is too much. It does not get warm, so nothing is wasted. But its voltage is not in step with that of the lamp.

**2. What do the words tell me?**

- $50$ W, $100$ V → $0.5$ A, $R=200\ \Omega$
- $200$ V → $Z=\frac{200}{0.5}=400\ \Omega$
- in series → same current

**3. What do I want, and what is equal to what?**

- I want: $X_C$, then $x$.
- **My strategy:** **Current of the lamp → $Z$ → $X_C$ by Pythagoras.**

**4. Which concept, and why?**

- $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\ I=\dfrac VZ$: Series circuit: resistance and reactance add at a right angle.
- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.

📖 **Not clear yet? Read:** [Lesson 3: The capacitor: always early](./00-learn.md#3-the-capacitor-always-early) · [Lesson 4: All three in a row](./00-learn.md#4-all-three-in-a-row)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Current of the lamp → $Z$ → $X_C$ by Pythagoras.**

**Step 1.** Triangle:

$$X_C=\sqrt{\underbrace{400^2}_{\text{Z}}-\underbrace{200^2}_{\text{R}}}=200\sqrt3\ \Omega$$

**Step 2.** $C=\dfrac1{100\pi\cdot200\sqrt3}=\dfrac{10^6}{20\thinspace 000\pi\sqrt3}\ \mathrm{\mu F}=\dfrac{50}{\pi\sqrt3}\ \mathrm{\mu F}$.

**✅ Answer.** $x=3$

**🔍 Does it make sense?** The capacitor has $173$ V, the lamp $100$ V: $\sqrt{173^2+100^2}=200$ ✓.

**🩺 Postmortem**

- **Where students slip:** Subtracting $200-100=100$ V for the capacitor.
- **Remember:** $R$ and $X$: always Pythagoras.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A three-phase voltmeter

`JEE Advanced 2017 · Paper 2` · one or more correct · ★★☆

![JA1 A three-phase voltmeter](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Three terminals have the voltages $V_X=V_0\sin\omega t$, $V_Y=V_0\sin\left(\omega t+\frac{2\pi}3\right)$, $V_Z=V_0\sin\left(\omega t+\frac{4\pi}3\right)$. An ideal voltmeter shows the rms value between $X$ and $Y$, then between $Y$ and $Z$. Which are correct?

- **(A)** $V_{XY}=V_0\sqrt{\dfrac32}$
- **(B)** $V_{YZ}=V_0\sqrt{\dfrac12}$
- **(C)** $V_{XY}=V_0$
- **(D)** the reading does not depend on the choice of the two terminals

**What it tests:** Difference of two pointers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Each voltage is a pointer. The three pointers stand at $120^\circ$ to each other. The voltmeter measures the difference of two, the side of a triangle.

**2. What do the words tell me?**

- between $X$ and $Y$ → difference of two pointers
- $\frac{2\pi}3$ → angle $120^\circ$
- rms → divide the peak by $\sqrt2$

**3. What do I want, and what is equal to what?**

- I want: The reading.
- **My strategy:** **Length of the difference of two pointers with $120^\circ$ between them.**

**4. Which concept, and why?**

- $d=2V_0\sin\dfrac\theta2$: Third side of a triangle with two equal sides $V_0$.
- $I_{rms}=\dfrac{I_0}{\sqrt2}$: Sine current with the peak $I_0$. Same heat as this direct current.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#1-220-volts-are-not-the-top) · [Lesson 13: The tool for everything](./00-learn.md#13-the-tool-for-everything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Length of the difference of two pointers with $120^\circ$ between them.**

**Step 1.** Difference:

$$d=\underbrace{2V_0\sin60^\circ}_{\text{third side}}=\sqrt3\thinspace V_0$$

**Step 2.** rms: $\dfrac{\sqrt3V_0}{\sqrt2}=V_0\sqrt{\dfrac32}$. **(A) true, (C) false.**

**Step 3.** All pairs stand at $120^\circ$, so all readings are equal. **(D) true, (B) false.**

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** This is why $230$ V become $400$ V between two phases: factor $\sqrt3$. ✓

**🩺 Postmortem**

- **Where students slip:** Subtracting the peaks: $V_0-V_0=0$.
- **Remember:** Between two phases: $\sqrt3$ times the voltage of one.

</details>

---

<a id="ja2"></a>
### JA2 · Which frequency is right?

`JEE Advanced 2017 · Paper 1` · one or more correct · ★☆☆

![JA2 Which frequency is right?](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$L=1\ \mathrm{\mu H}$, $C=1\ \mathrm{\mu F}$ and $R=1\ \mathrm{k\Omega}$ are in series with a source $V_0\sin\omega t$. Which are correct?

- **(A)** current and voltage are in phase at $\omega=10^4$ per second
- **(B)** the frequency at which they are in phase does not depend on $R$
- **(C)** near $\omega=0$ the current is nearly zero
- **(D)** for $\omega$ much larger than $10^6$ per second the circuit behaves like a capacitor

**What it tests:** Low, right and high frequency.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** At a very low frequency the capacitor blocks. At a very high one the coil blocks. In between there is one frequency where both cancel.

**2. What do the words tell me?**

- in phase → resonance: $X_L=X_C$
- $\omega$ near $0$ → $X_C$ is huge
- $\omega$ very large → $X_L$ is huge

**3. What do I want, and what is equal to what?**

- I want: The behaviour at each frequency.
- **My strategy:** **Find the resonance frequency.** Below it: like a capacitor. Above it: like a coil.

**4. Which concept, and why?**

- $\omega_0=\dfrac1{\sqrt{LC}}$: Resonance: coil and capacitor cancel each other.
- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#4-all-three-in-a-row) · [Lesson 5: Resonance: the right rhythm](./00-learn.md#5-resonance-the-right-rhythm)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Find the resonance frequency.** Below it: like a capacitor. Above it: like a coil.

**Step 1.** Resonance:

$$\omega_0=\dfrac1{\sqrt{\underbrace{10^{-6}\cdot10^{-6}}_{\text{L times C}}}}=10^6\ \text{per second}$$

**(A) false.**

**Step 2.** $R$ does not appear in it. **(B) true.**

**Step 3.** $\omega$ near $0$: $X_C\to\infty$, the current dies. **(C) true.**

**Step 4.** $\omega$ much larger than $10^6$: like a coil. **(D) false.**

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** A direct current ($\omega=0$) cannot pass a capacitor. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $\sqrt{10^{-12}}$ as $10^{-4}$: this gives option (A).
- **Remember:** $R$ decides how high and how wide, not where.

</details>

---

<a id="ja3"></a>
### JA3 · Fill the capacitor

`IIT-JEE 2011 · Paper 2` · one or more correct · ★★☆

![JA3 Fill the capacitor](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A series circuit of $R$ and $C$ is connected to an alternating source. Case A: the capacitor has no dielectric. Case B: it is filled with a material of the dielectric constant $4$. Compare the current $I_R$ and the capacitor voltage $V_C$.

- **(A)** $I_R^A\gt I_R^B$
- **(B)** $I_R^A\lt I_R^B$
- **(C)** $V_C^A\gt V_C^B$
- **(D)** $V_C^A\lt V_C^B$

**What it tests:** More capacity, less reactance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The filled capacitor has more room, so it blocks less. More current flows. The resistor then takes more of the voltage, and less is left for the capacitor.

**2. What do the words tell me?**

- constant $4$ → $C$ four times, $X_C$ a quarter
- same source → $V$ stays
- series → $V_R$ and $V_C$ share by Pythagoras

**3. What do I want, and what is equal to what?**

- I want: Larger or smaller?
- **My strategy:** **Follow the chain:** $C$ up → $X_C$ down → $Z$ down → $I$ up → $V_R$ up → $V_C$ down.

**4. Which concept, and why?**

- $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\ I=\dfrac VZ$: Series circuit: resistance and reactance add at a right angle.
- $V^2=V_R^2+V_C^2$: The two voltages are at a right angle.

📖 **Not clear yet? Read:** [Lesson 3: The capacitor: always early](./00-learn.md#3-the-capacitor-always-early) · [Lesson 4: All three in a row](./00-learn.md#4-all-three-in-a-row) · [Potential and Capacitance, Lesson 12: Filling the gap: dielectrics](../02-electrostatic-potential-capacitance/00-learn.md#12-filling-the-gap-dielectrics)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Follow the chain:** $C$ up → $X_C$ down → $Z$ down → $I$ up → $V_R$ up → $V_C$ down.

**Step 1.** Current:

$$I=\dfrac V{\sqrt{R^2+\underbrace{X_C^2}_{\text{smaller in B}}}}$$

larger in B. **(B) true, (A) false.**

**Step 2.** $V_R=IR$ is larger in B, so $V_C$ must be smaller in B. **(C) true, (D) false.**

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** Extreme case: a giant capacitor is like a wire, it has no voltage at all. ✓

**🩺 Postmortem**

- **Where students slip:** Looking only at $V_C=IX_C$: $I$ grows, $X_C$ falls, and one gets stuck. Use $V_R$.
- **Remember:** Voltages in series: what one gets more, the other gets less.

</details>

---

<a id="ja4"></a>
### JA4 · Lamp and capacitor

`JEE Advanced 2021 · Paper 2` · numerical value · ★★☆

![JA4 Lamp and capacitor](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A lamp is in series with a capacitor of $C\ \mathrm{\mu F}$ on $200$ V, $50$ Hz. The lamp takes $500$ W at $100$ V. Find $C$ and the angle $\varphi$ between current and source voltage (take $\pi\sqrt3\approx5$).

**What it tests:** A triangle of voltages.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Lamp and capacitor have the same current, but their voltages are a quarter turn apart. So the three voltages form a right triangle.

**2. What do the words tell me?**

- $500$ W at $100$ V → current $5$ A
- $200$ V in all → the long side of the triangle
- angle → $\cos\varphi=\frac{100}{200}$

**3. What do I want, and what is equal to what?**

- I want: $C$ and $\varphi$.
- **My strategy:** **Triangle first:** capacitor voltage, then its reactance.

**4. Which concept, and why?**

- $V^2=V_R^2+V_C^2$: Right triangle.
- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#4-all-three-in-a-row) · [Lesson 7: Who pays? Power](./00-learn.md#7-who-pays-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Triangle first:** capacitor voltage, then its reactance.

**Step 1.** Triangle:

$$V_C=\sqrt{\underbrace{200^2}_{\text{source}}-\underbrace{100^2}_{\text{lamp}}}=100\sqrt3\ \mathrm V$$

**Step 2.** $X_C=\dfrac{100\sqrt3}5=20\sqrt3\ \Omega$, so $C=\dfrac1{100\pi\cdot20\sqrt3}=\dfrac1{2000\cdot5}=10^{-4}$ F.

**Step 3.** $\cos\varphi=\frac12$, so $\varphi=60^\circ$.

**✅ Answer.** $C=100$ ($\mathrm{\mu F}$), $\varphi=60^\circ$

**🔍 Does it make sense?** Power: $200\cdot5\cdot\cos60^\circ=500$ W ✓.

**🩺 Postmortem**

- **Where students slip:** Giving the capacitor $100$ V.
- **Remember:** Same task as with the $50$ W lamp of the Main exam. Know one, know both.

</details>

---

<a id="ja5"></a>
### JA5 · Two branches

`IIT-JEE 2012 · Paper 2` · one or more correct · ★★★

![JA5 Two branches](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A source ($20$ V rms, $\omega=100$ per second) feeds two parallel branches: $100\ \mathrm{\mu F}$ with $100\ \Omega$, and $0.5$ H with $50\ \Omega$. Which are correct?

- **(A)** the total current is $0.3$ A
- **(B)** the total current is $0.3\sqrt2$ A
- **(C)** the voltage at $100\ \Omega$ is $10\sqrt2$ V
- **(D)** the voltage at $50\ \Omega$ is $10$ V

**What it tests:** Two currents, not in step.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** Each branch has its own current. One runs ahead of the voltage, the other lags behind. The total is the sum of two pointers, not of two numbers.

**2. What do the words tell me?**

- $100\ \mathrm{\mu F}$ at $\omega=100$ → $X_C=100\ \Omega$, equal to $R$: $45^\circ$ ahead
- $0.5$ H → $X_L=50\ \Omega$, equal to $R$: $45^\circ$ behind
- parallel → both have $20$ V

**3. What do I want, and what is equal to what?**

- I want: The currents and the voltages at the resistors.
- **My strategy:** **Each branch alone.** Then add the pointers: here they are at a right angle.

**4. Which concept, and why?**

- $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\ I=\dfrac VZ$: Series circuit: resistance and reactance add at a right angle.
- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.

📖 **Not clear yet? Read:** [Lesson 11: Side by side](./00-learn.md#11-side-by-side) · [Lesson 13: The tool for everything](./00-learn.md#13-the-tool-for-everything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Each branch alone.** Then add the pointers: here they are at a right angle.

**Step 1.** Upper: $Z=100\sqrt2$, $I_1=\dfrac{20}{100\sqrt2}=0.141$ A. At $100\ \Omega$: $14.1$ V $=10\sqrt2$ V. **(C) true.**

**Step 2.** Lower: $Z=50\sqrt2$, $I_2=0.283$ A. At $50\ \Omega$: also $10\sqrt2$ V. **(D) false.**

**Step 3.** Total:

$$I=\sqrt{\underbrace{0.141^2}_{\text{ahead}}+\underbrace{0.283^2}_{\text{behind}}}=0.316\ \mathrm A\approx0.3\ \mathrm A$$

**(A) true, (B) false.**

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $45^\circ$ ahead and $45^\circ$ behind: together $90^\circ$, so Pythagoras. ✓

**🩺 Postmortem**

- **Where students slip:** Adding $0.141+0.283=0.424=0.3\sqrt2$: this is exactly option (B).
- **Remember:** Parallel: add currents as pointers.

</details>

---

<a id="ja6"></a>
### JA6 · Four numbers of a resonance

`JEE Advanced 2023 · Paper 1` · matching list · ★★★

![JA6 Four numbers of a resonance](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A series LCR circuit with $L=50$ mH on $45\sin\omega t$ volt has the resonance at $\omega_0=10^5$ per second with the current amplitude $I_0$. At $8\times10^4$ per second the amplitude is only $0.05I_0$. Find P: $I_0$ in mA, Q: the quality factor, R: the bandwidth (per second), S: the peak power at resonance in W. Values: (1) $44.4$, (2) $18$, (3) $400$, (4) $2250$, (5) $500$

- **(A)** P→2, Q→3, R→5, S→1
- **(B)** P→3, Q→1, R→4, S→2
- **(C)** P→4, Q→5, R→3, S→1
- **(D)** P→4, Q→2, R→1, S→5

**What it tests:** Find $R$, then everything follows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Beside the resonance coil and capacitor no longer cancel. There the current is $20$ times smaller, so $Z$ is $20$ times $R$. This is nearly all reactance.

**2. What do the words tell me?**

- $0.05I_0$ → $Z=20R$
- $8\times10^4$ → $X_L=4000$, $X_C=6250\ \Omega$
- quality factor → $\frac{\omega_0L}R$, how sharp

**3. What do I want, and what is equal to what?**

- I want: $R$, then P, Q, R, S.
- **My strategy:** **Reactance at $8\times10^4$ = $20R$.**

**4. Which concept, and why?**

- $X_L=\omega L$, $\ X_C=\dfrac1{\omega C}$: Coil: grows with the frequency. Capacitor: falls.
- $Q=\dfrac{\omega_0L}R$, bandwidth $=\dfrac RL$: Sharp resonance: small $R$.

📖 **Not clear yet? Read:** [Lesson 5: Resonance: the right rhythm](./00-learn.md#5-resonance-the-right-rhythm) · [Lesson 6: Sharp or broad](./00-learn.md#6-sharp-or-broad)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Reactance at $8\times10^4$ = $20R$.**

**Step 1.** At resonance $X_L=X_C=10^5\cdot0.05=5000\ \Omega$. At $0.8\thinspace \omega_0$: $X_L=4000$, $X_C=\dfrac{5000}{0.8}=6250$.

**Step 2.** Beside:

$$\underbrace{6250-4000}_{\text{reactance}}=2250\approx\underbrace{20R}_{\text{Z}}\quad\Rightarrow\quad R=112.5\ \Omega$$

**Step 3.** $I_0=\dfrac{45}{112.5}=0.4$ A (3). $Q=\dfrac{5000}{112.5}=44.4$ (1).

**Step 4.** Bandwidth $\dfrac{112.5}{0.05}=2250$ (4). Power $45\cdot0.4=18$ W (2).

**✅ Answer.** (B) P→3, Q→1, R→4, S→2

**🔍 Does it make sense?** $\frac{\omega_0}{Q}=\frac{10^5}{44.4}=2250$: the bandwidth again ✓. Exactly, $R=112.6$: the neglected $R^2$ hardly matters.

**🩺 Postmortem**

- **Where students slip:** Using $X=0.05R$ or $R=0.05X$ without thinking which one is larger.
- **Remember:** $\omega=k\omega_0$: $X_L$ times $k$, $X_C$ divided by $k$.

</details>

---

<a id="ja7"></a>
### JA7 · Load the coil, then let it swing

`JEE Advanced 2024 · Paper 1` · matching list · ★★☆

![JA7 Load the coil, then let it swing](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A battery of $20$ V, $R_0=5\ \Omega$ and a coil of $25$ mH are joined by the key $K_1$. P: current $I_1$ right after closing $K_1$. Q: current $I_2$ after a long time. Then $K_1$ is opened and at the same time $K_2$ connects the coil to an empty capacitor of $10\ \mathrm{\mu F}$. R: $\omega_0$ of the swing in $10^3$ per second. S: amplitude $V_0$ of the capacitor voltage. Values: (1) $0$, (2) $2$, (3) $4$, (4) $20$, (5) $200$

- **(A)** P→1, Q→3, R→2, S→5
- **(B)** P→1, Q→2, R→3, S→5
- **(C)** P→1, Q→3, R→2, S→4
- **(D)** P→2, Q→5, R→3, S→4

**What it tests:** Three moments of a coil.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The coil first blocks, then lets the full current pass, and finally gives its energy to the capacitor. The energy swings to and fro.

**2. What do the words tell me?**

- right after closing → a coil lets no jump of the current happen
- after a long time → coil = wire
- $K_1$ open, $K_2$ closed → only coil and capacitor: a swing

**3. What do I want, and what is equal to what?**

- I want: Four values.
- **My strategy:** **Go through the moments in order.** At the end: energy of the coil = energy of the capacitor.

**4. Which concept, and why?**

- $\omega_0=\dfrac1{\sqrt{LC}}$: Resonance: coil and capacitor cancel each other.
- $\frac12LI^2=\frac12CV^2$: All the energy from one to the other.

📖 **Not clear yet? Read:** [Lesson 9: A swing made of electricity](./00-learn.md#9-a-swing-made-of-electricity) · [Induction, Lesson 11: The current needs time](../06-electromagnetic-induction/00-learn.md#11-the-current-needs-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Go through the moments in order.** At the end: energy of the coil = energy of the capacitor.

**Step 1.** P: $I_1=0$ (1). Q: $I_2=\dfrac{20}5=4$ A (3).

**Step 2.** R: $\omega_0=\dfrac1{\sqrt{25\times10^{-3}\cdot10^{-5}}}=\dfrac1{5\times10^{-4}}=2000$ (2).

**Step 3.** S:

$$V_0=\underbrace{4}_{\text{current at the start}}\cdot\underbrace{\sqrt{\dfrac{25\times10^{-3}}{10^{-5}}}}_{\text{root of L over C}}=4\cdot50=200\ \mathrm V$$

This is (5).

**✅ Answer.** (A) P→1, Q→3, R→2, S→5

**🔍 Does it make sense?** $200$ V from a $20$ V battery: sparks when you switch off a coil come from this. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $20$ V for $V_0$. The battery is no longer connected.
- **Remember:** Swing: $V_0=I_0\sqrt{\frac LC}$.

</details>

---

<a id="ja8"></a>
### JA8 · A swing pushed by a field

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA8 A swing pushed by a field](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A circuit of $L=0.1$ H and $C=10^{-3}$ F (no resistance) encloses $1\ \mathrm{m^2}$. A field at right angles is constant at first. From $t=0$ it grows as $B_0+\beta t$ with $\beta=0.04$ T/s. Find the largest current in mA.

**What it tests:** A constant voltage switched on.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The growing field acts like a battery with a constant voltage that is switched on at $t=0$. Coil and capacitor begin to swing around a new middle position.

**2. What do the words tell me?**

- grows evenly → constant voltage $\varepsilon=\beta A$
- no resistance → it swings for ever
- largest current → when the capacitor has exactly the voltage $\varepsilon$

**3. What do I want, and what is equal to what?**

- I want: $I_{max}$.
- **My strategy:** **Swing around the charge $C\varepsilon$ with this amplitude.** Then $I_{max}=\omega_0\cdot C\varepsilon$.

**4. Which concept, and why?**

- $\varepsilon=A\dfrac{dB}{dt}$: Faraday.
- $\omega_0=\dfrac1{\sqrt{LC}}$: Resonance: coil and capacitor cancel each other.
- $I_{max}=\omega_0q_{max}=\varepsilon\sqrt{\dfrac CL}$: Like the largest speed $\omega A$ of a swing.

📖 **Not clear yet? Read:** [Lesson 9: A swing made of electricity](./00-learn.md#9-a-swing-made-of-electricity) · [Induction, Lesson 2: A change makes a voltage](../06-electromagnetic-induction/00-learn.md#2-a-change-makes-a-voltage) · [Class 11 Oscillations, Lesson 4: Who is ahead? The phase](../../../class-11/physics/12-oscillations/00-learn.md#4-who-is-ahead-the-phase)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Swing around the charge $C\varepsilon$ with this amplitude.** Then $I_{max}=\omega_0\cdot C\varepsilon$.

**Step 1.** $\varepsilon=1\cdot0.04=0.04$ V.

**Step 2.** Current:

$$I_{max}=\underbrace{0.04}_{\text{voltage}}\cdot\underbrace{\sqrt{\dfrac{10^{-3}}{0.1}}}_{\text{root of C over L}}=0.04\cdot0.1=0.004\ \mathrm A$$

**✅ Answer.** $4$ mA

**🔍 Does it make sense?** Energy: the source gives $\varepsilon\cdot C\varepsilon$, half of it is in the capacitor, half in the coil: $\frac12LI^2=\frac12C\varepsilon^2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Saying the final current is zero or infinite. Without resistance there is no final state.
- **Remember:** Constant push on a swing: new middle, amplitude = shift.

</details>

---

<a id="ja9"></a>
### JA9 · Power for a town

`JEE Advanced 2013 · Paper 2` · single correct · ★★☆

![JA9 Power for a town](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A power plant sends $600$ kW at $4000$ V to a town $20$ km away. The cables have $0.4\ \Omega$ per km. Power factor $1$. (i) Sent directly: which part of the power is lost in the cables? (ii) With transformers: up by $1:10$ at the plant, and down to $200$ V in the town. What is the ratio of the turns of the step-down transformer (no loss counted)?

- **(A)** (i) $20\thinspace \%$ · (ii) $200:1$
- **(B)** (i) $30\thinspace \%$ · (ii) $150:1$
- **(C)** (i) $40\thinspace \%$ · (ii) $100:1$
- **(D)** (i) $50\thinspace \%$ · (ii) $50:1$

**What it tests:** High voltage saves power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The same power at a higher voltage needs less current. The loss goes with the square of the current. So one sends power with high voltage.

**2. What do the words tell me?**

- $600$ kW at $4000$ V → $150$ A
- $20$ km, $0.4\ \Omega$ per km → $8\ \Omega$
- up by $1:10$ → $40\thinspace 000$ V in the line

**3. What do I want, and what is equal to what?**

- I want: Loss in percent, ratio of turns.
- **My strategy:** **(i) Loss = $I^2R$. (ii) Turns ratio = voltage ratio.**

**4. Which concept, and why?**

- $I=\dfrac PV$, loss $=I^2R$: Heat in the cables.
- $\dfrac{N_1}{N_2}=\dfrac{V_1}{V_2}$: Ideal transformer.

📖 **Not clear yet? Read:** [Lesson 8: The transformer](./00-learn.md#8-the-transformer)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **(i) Loss = $I^2R$. (ii) Turns ratio = voltage ratio.**

**Step 1.** Loss:

$$\underbrace{150^2}_{\text{current squared}}\cdot\underbrace{8}_{\text{cables}}=180\thinspace 000\ \mathrm W=30\thinspace \%\text{ of }600\ \mathrm{kW}$$

**Step 2.** Ratio: $\dfrac{40\thinspace 000}{200}=200$.

**✅ Answer.** (i) (B) $30\thinspace \%$, (ii) (A) $200:1$

**🔍 Does it make sense?** With $40\thinspace 000$ V the current is ten times smaller, the loss a hundred times: $0.3\thinspace \%$. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\frac{V^2}R$ with $4000$ V: this voltage is not between the ends of the cable.
- **Remember:** Loss in a line: $I^2R$, with the current of the line.

> In the paper these are two questions with four options each. Here each line shows option A, B, C, D of both.

</details>

---

<a id="ja10"></a>
### JA10 · A coil inside a coil

`JEE Advanced 2026 · Paper 1` · single correct · ★★★

![JA10 A coil inside a coil](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A long coil ($N$ turns per length, area $S$, length $d$, inductance $L$) is in series with a capacitor $C$. Inside it lies a second coil: length $\frac d2$, area $\frac S2$, $2N$ turns per length, its ends joined. No resistance. The resonance angular frequency is

- **(A)** $\dfrac4{\sqrt{15LC}}$
- **(B)** $\dfrac6{\sqrt{5LC}}$
- **(C)** $\dfrac2{\sqrt{3LC}}$
- **(D)** $\sqrt{\dfrac2{3LC}}$

**What it tests:** The inner coil fights back.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The inner coil is short-circuited and has no resistance. So its flux cannot change: it makes a current that cancels the change. This takes away a part of the inductance of the outer coil.

**2. What do the words tell me?**

- ends joined, no resistance → flux through the inner coil stays zero
- inner coil → own inductance $L_2$, mutual $M$
- resonance → $\frac1{\sqrt{L_{eff}C}}$

**3. What do I want, and what is equal to what?**

- I want: $L_{eff}$.
- **My strategy:** **First $L_2$ and $M$ as parts of $L$.** Then the flux condition.

**4. Which concept, and why?**

- $L=\mu_0N^2Sd$, $\ M=\mu_0N_1N_2\cdot$(inner volume): Long coils; the field of the outer one fills the inner one.
- $L_{eff}=L-\dfrac{M^2}{L_2}$: From $L_2I_2+MI_1=0$ and flux $=LI_1+MI_2$.

📖 **Not clear yet? Read:** [Lesson 5: Resonance: the right rhythm](./00-learn.md#5-resonance-the-right-rhythm) · [Lesson 9: A swing made of electricity](./00-learn.md#9-a-swing-made-of-electricity) · [Induction, Lesson 9: A coil does not like changes](../06-electromagnetic-induction/00-learn.md#9-a-coil-does-not-like-changes) · [Induction, Lesson 10: Two coils](../06-electromagnetic-induction/00-learn.md#10-two-coils)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **First $L_2$ and $M$ as parts of $L$.** Then the flux condition.

**Step 1.** $L_2=\mu_0(2N)^2\dfrac S2\cdot\dfrac d2=L$. $\ M=\mu_0\cdot N\cdot2N\cdot\dfrac S2\cdot\dfrac d2=\dfrac L2$.

**Step 2.** Together:

$$L_{eff}=\underbrace{L}_{\text{outer coil}}-\underbrace{\dfrac{(L/2)^2}{L}}_{\text{taken by the inner coil}}=\dfrac34L$$

**Step 3.** $\omega=\dfrac1{\sqrt{\frac34LC}}=\dfrac2{\sqrt{3LC}}$.

**✅ Answer.** (C) $\dfrac2{\sqrt{3LC}}$

**🔍 Does it make sense?** Less inductance, faster swing. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the inner coil, because it is not connected to anything.
- **Remember:** Short-circuited neighbour: $L-\frac{M^2}{L_2}$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Alternating Current, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2011 Paper 2 and 2012 Paper 2 (IIT-JEE), 2013 Paper 2, 2017 Papers 1 and 2, 2021 Paper 2, 2022 Paper 1, 2023 Paper 1, 2024 Paper 1, 2026 Paper 1. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The answer of 2026 is printed in the official paper and agrees. The papers of 2020 to 2024 print no answers; there we rely on our own calculation. The questions of 2011 to 2017 are retold from public collections, so the order of the options can differ.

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
