# Units and Measurements — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Which reading is possible? · [JM2](#jm2) Letters in a gas equation · [JM3](#jm3) Closed, but not at zero · [JM4](#jm4) The screw shows too little · [JM5](#jm5) How good is this g? · [JM6](#jm6) Density without mass · [JM7](#jm7) A drop that trembles · [JM8](#jm8) A mass out of c, G and h · [JM9](#jm9) How many digits are honest? · [JM10](#jm10) The skin of a wire

**🟥 JEE Advanced** — [JA1](#ja1) Three lengths, one volume · [JA2](#ja2) The mysterious S · [JA3](#ja3) Stiffness out of constants · [JA4](#ja4) Read two pictures · [JA5](#ja5) A lens with an error · [JA6](#ja6) Everything from one X · [JA7](#ja7) Current from heat · [JA8](#ja8) Two readings of a wire · [JA9](#ja9) Energy of two capacitors · [JA10](#ja10) A magnetic field from four constants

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
| added or subtracted | same dimension |
| expressed by $F$, $V$, $T$ | build length $=VT$ and mass $=\frac{FT}V$ |
| electrical quantities | use $\mathrm{V\cdot A=W}$ |
| product, power | relative errors add, power in front |
| $\frac1x+\frac1y$ | errors $\frac{\Delta x}{x^2}+\frac{\Delta y}{y^2}$ |
| zero to the right | shows too much: subtract |
| zero to the left | shows too little: add |
| pitch | way of one full turn |

Two kinds of tasks: **dimensions** (compare the powers, begin with the letter that occurs least) and **readings** (least count, reading, zero error, in this order).

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Which reading is possible?

`JEE Main 2020 · 3 September, Shift 1` · single correct · ★☆☆

![JM1 Which reading is possible?](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A screw gauge has the pitch $0.1$ cm and $50$ divisions on the circle. The thickness of a body is measured. Which value can be the correct record?

- **(A)** $2.123$ cm
- **(B)** $2.124$ cm
- **(C)** $2.125$ cm
- **(D)** $2.121$ cm

**What it tests:** An instrument knows only its own steps.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The instrument counts in steps of one circle division. A value between two steps cannot be read.

**2. What do the words tell me?**

- pitch $0.1$ cm → one full turn moves the screw by $0.1$ cm
- $50$ divisions → one turn is cut into $50$ steps
- correct record → a whole number of steps

**3. What do I want, and what is equal to what?**

- I want: The value that fits the steps.
- **My strategy:** Find the step (least count). **The reading must be a whole number of steps.**

**4. Which concept, and why?**

- least count $=\dfrac{\text{pitch}}{\text{divisions on the circle}}$: One small division on the circle: the smallest step.

📖 **Not clear yet? Read:** [Lesson 12: The screw: a turn becomes a tiny step](./00-learn.md#12-the-screw-a-turn-becomes-a-tiny-step)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** Find the step (least count). **The reading must be a whole number of steps.**

**Step 1.** Step:

$$\dfrac{\underbrace{0.1\ \mathrm{cm}}_{\text{one turn}}}{\underbrace{50}_{\text{divisions}}}=0.002\ \mathrm{cm}$$

**Step 2.** Steps of $0.002$: the last digit is even. Only $2.124$ fits.

**✅ Answer.** (B) $2.124$ cm

**🔍 Does it make sense?** $\frac{2.124}{0.002}=1062$, a whole number. ✓

**🩺 Postmortem**

- **Where students slip:** Checking only the number of decimals. All four have three.
- **Remember:** A reading is always a multiple of the least count.

</details>

---

<a id="jm2"></a>
### JM2 · Letters in a gas equation

`JEE Main 2024 · 5 April, Shift 2` · single correct · ★☆☆

![JM2 Letters in a gas equation](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

In $\left(P+\dfrac a{V^2}\right)(V-b)=RT$ the letters have their usual meaning. The dimensional formula of $ab^{-1}$ is

- **(A)** $[M^6L^7T^4]$
- **(B)** $[M^{-1}L^5T^3]$
- **(C)** $[M^0L^3T^{-2}]$
- **(D)** $[ML^2T^{-2}]$

**What it tests:** Only equal things can be added.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** $\frac a{V^2}$ is added to a pressure. So it must be a pressure. $b$ is subtracted from a volume. So it must be a volume.

**2. What do the words tell me?**

- $P+\frac a{V^2}$ → $\frac a{V^2}$ is a pressure
- $V-b$ → $b$ is a volume
- $ab^{-1}$ → $\frac ab$

**3. What do I want, and what is equal to what?**

- I want: The dimension of $\frac ab$.
- **My strategy:** **What is added has the same dimension.** Get $a$ and $b$ from this, then divide.

**4. Which concept, and why?**

- $[a]=[PV^2]$ and $[b]=[V]$: Read from the plus and the minus.

📖 **Not clear yet? Read:** [Lesson 3: Test an equation in ten seconds](./00-learn.md#3-test-an-equation-in-ten-seconds)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **What is added has the same dimension.** Get $a$ and $b$ from this, then divide.

**Step 1.** Divide:

$$\left[\dfrac ab\right]=\dfrac{\underbrace{[PV^2]}_{\text{a}}}{\underbrace{[V]}_{\text{b}}}=[PV]$$

**Step 2.** $PV$ is work (energy): $[ML^2T^{-2}]$.

**✅ Answer.** (D) $[ML^2T^{-2}]$

**🔍 Does it make sense?** The right side $RT$ (for one mole) is also an energy. ✓

**🩺 Postmortem**

- **Where students slip:** Multiplying out everything. The plus and the minus give the answer at once.
- **Remember:** Pressure times volume = energy.

</details>

---

<a id="jm3"></a>
### JM3 · Closed, but not at zero

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★☆☆

![JM3 Closed, but not at zero](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The jaws of a vernier calliper touch: the vernier zero stands to the **right** of the main zero, and vernier mark $4$ meets a main mark. With a cylinder between the jaws: $15$ main divisions, and vernier mark $5$ meets. Least count $0.1$ mm. (Take $1$ main division $=1$ mm.) The length in mm is

- **(A)** $15.5$
- **(B)** $15.4$
- **(C)** $15.9$
- **(D)** $15.1$

**What it tests:** Zero error and its sign.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** With closed jaws the calliper already shows something, although nothing is inside. This extra is in every reading.

**2. What do the words tell me?**

- right of the main zero → it shows too much: positive zero error
- mark $4$ meets → too much by $4\times0.1$ mm
- $15$ divisions, mark $5$ → reading $15+5\times0.1$ mm

**3. What do I want, and what is equal to what?**

- I want: The true length.
- **My strategy:** **True length = reading $-$ zero error.**

**4. Which concept, and why?**

- true value $=$ reading $-$ zero error: What the closed instrument shows already is not part of the body.

📖 **Not clear yet? Read:** [Lesson 11: The vernier: reading between the lines](./00-learn.md#11-the-vernier-reading-between-the-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **True length = reading $-$ zero error.**

**Step 1.** Subtract:

$$\underbrace{(15+0.5)}_{\text{reading}}-\underbrace{0.4}_{\text{zero error}}=15.1\ \mathrm{mm}$$

**✅ Answer.** (D) $15.1$

**🔍 Does it make sense?** The calliper shows too much, so the truth is smaller than $15.5$. ✓

**🩺 Postmortem**

- **Where students slip:** Adding the zero error: $15.9$, option (C).
- **Remember:** Shows too much: subtract. Shows too little: add.

</details>

---

<a id="jm4"></a>
### JM4 · The screw shows too little

`JEE Main 2022 · 29 July, Shift 1` · single correct · ★☆☆

![JM4 The screw shows too little](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

Screw gauge: one turn moves $0.5$ mm; $50$ divisions on the circle; main scale reading $2.5$ mm; circle division $45$ on the line; **negative** zero error of $0.03$ mm. The diameter of the wire is

- **(A)** $2.92$ mm
- **(B)** $2.54$ mm
- **(C)** $2.98$ mm
- **(D)** $3.45$ mm

**What it tests:** Three parts of one reading.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The main scale gives the large part, the circle the small part. The instrument shows a little too little.

**2. What do the words tell me?**

- $0.5$ mm, $50$ divisions → least count $0.01$ mm
- division $45$ → $45\times0.01=0.45$ mm
- negative error → shows too little: the truth is larger

**3. What do I want, and what is equal to what?**

- I want: The diameter.
- **My strategy:** **Main scale + circle $-$ zero error.** The error is $-0.03$, so minus minus gives plus.

**4. Which concept, and why?**

- least count $=\dfrac{\text{pitch}}{\text{divisions on the circle}}$: One small division on the circle: the smallest step.
- true value $=$ reading $-$ zero error: What the closed instrument shows already is not part of the body.

📖 **Not clear yet? Read:** [Lesson 12: The screw: a turn becomes a tiny step](./00-learn.md#12-the-screw-a-turn-becomes-a-tiny-step)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Main scale + circle $-$ zero error.** The error is $-0.03$, so minus minus gives plus.

**Step 1.** Together:

$$\underbrace{2.5}_{\text{main scale}}+\underbrace{0.45}_{\text{circle}}-\underbrace{(-0.03)}_{\text{zero error}}=2.98\ \mathrm{mm}$$

**✅ Answer.** (C) $2.98$ mm

**🔍 Does it make sense?** A little more than the $2.95$ mm that we read. ✓

**🩺 Postmortem**

- **Where students slip:** Subtracting $0.03$: this gives $2.92$, option (A).
- **Remember:** Reading $-$ (zero error with its sign).

</details>

---

<a id="jm5"></a>
### JM5 · How good is this g?

`JEE Main 2020 · 8 January, Shift 2` · single correct · ★★☆

![JM5 How good is this g?](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$g$ is measured with a simple pendulum of the length $25.0$ cm. A stop watch with $1$ s resolution shows $50$ s for $40$ swings. The accuracy of $g$ is

- **(A)** $4.40\thinspace \%$
- **(B)** $3.40\thinspace \%$
- **(C)** $2.40\thinspace \%$
- **(D)** $5.40\thinspace \%$

**What it tests:** Errors of a formula with a square.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Two things are measured: a length and a time. Both are a little uncertain. The time is squared, so its error counts twice.

**2. What do the words tell me?**

- $25.0$ cm → last digit: error $0.1$ cm
- $1$ s resolution → error $1$ s in the measured $50$ s
- $40$ swings → exact number, no error

**3. What do I want, and what is equal to what?**

- I want: $\frac{\Delta g}g$ in percent.
- **My strategy:** Write $g$ as a formula. **Add the relative errors, the squared one twice.**

**4. Which concept, and why?**

- $T=2\pi\sqrt{\dfrac Lg}$, so $g=\dfrac{4\pi^2L}{T^2}$: Simple pendulum.
- $\dfrac{\Delta X}X=a\dfrac{\Delta A}A+b\dfrac{\Delta B}B$ for $X=A^aB^b$: Relative errors add, the power stands in front. Also for division: we want the worst case.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#9-multiplying-relative-errors-add)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** Write $g$ as a formula. **Add the relative errors, the squared one twice.**

**Step 1.** Add:

$$\dfrac{\Delta g}g=\underbrace{\dfrac{0.1}{25.0}}_{\text{length}}+2\cdot\underbrace{\dfrac1{50}}_{\text{time}}=0.004+0.040$$

**Step 2.** $0.044=4.4\thinspace \%$.

**✅ Answer.** (A) $4.40\thinspace \%$

**🔍 Does it make sense?** Nearly all of it comes from the time. Measure more swings and it gets better. ✓

**🩺 Postmortem**

- **Where students slip:** Dividing the $1$ s by $40$ but not the $50$ s. The relative error is the same for one swing and for all: $\frac1{50}$.
- **Remember:** Use the time that was really measured.

</details>

---

<a id="jm6"></a>
### JM6 · Density without mass

`JEE Main 2023 · 11 April, Shift 2` · single correct · ★★☆

![JM6 Density without mass](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

Force $F$, velocity $V$ and time $T$ are taken as fundamental quantities. The dimensional formula of density is

- **(A)** $FV^{-2}T^2$
- **(B)** $FV^4T^{-6}$
- **(C)** $F^2V^{-2}T^6$
- **(D)** $FV^{-4}T^{-2}$

**What it tests:** Building mass and length from new blocks.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Density needs a mass and a length. We do not have them. But we can build both from $F$, $V$ and $T$.

**2. What do the words tell me?**

- density → $\frac{\text{mass}}{\text{length}^3}$
- $V$ and $T$ → length $=V\cdot T$
- $F$ → mass $=\frac{\text{force}}{\text{acceleration}}$, acceleration $=\frac VT$

**3. What do I want, and what is equal to what?**

- I want: Density with $F$, $V$, $T$.
- **My strategy:** **First build the length and the mass**, then put them into the density.

**4. Which concept, and why?**

- $F=ma$ with $a=\dfrac VT$: So $m=\dfrac{FT}V$.

📖 **Not clear yet? Read:** [Lesson 5: A new system of units](./00-learn.md#5-a-new-system-of-units)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **First build the length and the mass**, then put them into the density.

**Step 1.** Put in:

$$[\rho]=\dfrac{\underbrace{FTV^{-1}}_{\text{mass}}}{\underbrace{(VT)^3}_{\text{length cubed}}}=FV^{-4}T^{-2}$$

**✅ Answer.** (D) $FV^{-4}T^{-2}$

**🔍 Does it make sense?** Known formula: pressure $=\rho V^2$. $\frac{F}{(VT)^2}\cdot\frac1{V^2}=FV^{-4}T^{-2}$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the cube on the $T$ in $(VT)^3$.
- **Remember:** Length $=VT$, mass $=\frac{FT}V$.

</details>

---

<a id="jm7"></a>
### JM7 · A drop that trembles

`JEE Main 2023 · 24 January, Shift 2` · single correct · ★★☆

![JM7 A drop that trembles](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The frequency of a vibrating liquid drop may depend on its radius $r$, the density $\rho$ and the surface tension $s$: $\nu=r^a\rho^bs^c$. The values of $a$, $b$, $c$ are

- **(A)** $\left(\frac32,\frac12,-\frac12\right)$
- **(B)** $\left(-\frac32,-\frac12,\frac12\right)$
- **(C)** $\left(\frac32,-\frac12,\frac12\right)$
- **(D)** $\left(-\frac32,\frac12,\frac12\right)$

**What it tests:** Compare the powers on both sides.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The surface pulls the drop back into a ball: this makes it fast. The mass is lazy: this makes it slow.

**2. What do the words tell me?**

- frequency → $[T^{-1}]$
- density → $[ML^{-3}]$
- surface tension → force per length $[MT^{-2}]$

**3. What do I want, and what is equal to what?**

- I want: $a$, $b$, $c$.
- **My strategy:** **The powers of $M$, $L$, $T$ must agree on both sides.** Start with the letter that occurs only once: $T$.

**4. Which concept, and why?**

- Both sides must have the same $M$, $L$ and $T$.: You cannot set metres equal to seconds.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#4-find-a-formula-without-theory)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **The powers of $M$, $L$, $T$ must agree on both sides.** Start with the letter that occurs only once: $T$.

**Step 1.** Dimensions:

$$\underbrace{T^{-1}}_{\text{frequency}}=\underbrace{L^a}_{\text{r}}\cdot\underbrace{(ML^{-3})^b}_{\text{density}}\cdot\underbrace{(MT^{-2})^c}_{\text{surface tension}}$$

**Step 2.** $T$: $-1=-2c$, so $c=\frac12$.

**Step 3.** $M$: $0=b+c$, so $b=-\frac12$.

**Step 4.** $L$: $0=a-3b$, so $a=-\frac32$.

**✅ Answer.** (B) $\left(-\frac32,-\frac12,\frac12\right)$

**🔍 Does it make sense?** Larger or heavier drop: slower (minus). Stronger surface: faster (plus). ✓

**🩺 Postmortem**

- **Where students slip:** Taking the surface tension as a force. It is force **per length**.
- **Remember:** $\nu\propto\sqrt{\dfrac s{\rho r^3}}$.

</details>

---

<a id="jm8"></a>
### JM8 · A mass out of c, G and h

`JEE Main 2023 · 1 February, Shift 2` · single correct · ★★☆

![JM8 A mass out of c, G and h](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

The speed of light $c$, the gravitational constant $G$ and Planck’s constant $h$ are taken as fundamental. The dimension of mass is then

- **(A)** $[h^1c^1G^{-1}]$
- **(B)** $[h^{-1/2}c^{1/2}G^{1/2}]$
- **(C)** $[h^{1/2}c^{1/2}G^{-1/2}]$
- **(D)** $[h^{1/2}c^{-1/2}G^1]$

**What it tests:** Finding a clever combination.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** We mix three constants so that metres and seconds disappear and only kilograms remain.

**2. What do the words tell me?**

- $G$ → from $F=\frac{Gm^2}{r^2}$: $[M^{-1}L^3T^{-2}]$
- $h$ → energy times time $[ML^2T^{-1}]$
- $c$ → $[LT^{-1}]$

**3. What do I want, and what is equal to what?**

- I want: Mass with $h$, $c$, $G$.
- **My strategy:** **Make $L$ and $T$ cancel.** $hc$ and $G$ both contain $L^3T^{-2}$: divide them.

**4. Which concept, and why?**

- Both sides must have the same $M$, $L$ and $T$.: You cannot set metres equal to seconds.

📖 **Not clear yet? Read:** [Lesson 5: A new system of units](./00-learn.md#5-a-new-system-of-units)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Make $L$ and $T$ cancel.** $hc$ and $G$ both contain $L^3T^{-2}$: divide them.

**Step 1.** Divide:

$$\dfrac{hc}G=\dfrac{\underbrace{ML^3T^{-2}}_{\text{h times c}}}{\underbrace{M^{-1}L^3T^{-2}}_{\text{G}}}=M^2$$

**Step 2.** Take the root: $M=h^{1/2}c^{1/2}G^{-1/2}$.

**✅ Answer.** (C) $[h^{1/2}c^{1/2}G^{-1/2}]$

**🔍 Does it make sense?** Put the powers back: $L$: $\frac22+\frac12-\frac32=0$, $T$: $-\frac12-\frac12+1=0$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the root: $\frac{hc}G$ is a mass **squared**.
- **Remember:** $m=\sqrt{\dfrac{hc}G}$, the Planck mass.

</details>

---

<a id="jm9"></a>
### JM9 · How many digits are honest?

`JEE Main 2020 · 6 September, Shift 2` · single correct · ★★☆

![JM9 How many digits are honest?](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The diameter of a pencil is measured with a vernier: $5.50$, $5.55$, $5.45$, $5.65$ mm. The calculator gives the mean $5.5375$ mm and the standard deviation $0.07395$ mm. The diameter should be recorded as

- **(A)** $(5.54\pm0.07)$ mm
- **(B)** $(5.5375\pm0.0740)$ mm
- **(C)** $(5.5375\pm0.0739)$ mm
- **(D)** $(5.538\pm0.074)$ mm

**What it tests:** Rounding to what we really know.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The calculator prints many digits. But the readings are uncertain already in the second decimal. More digits would be a false promise.

**2. What do the words tell me?**

- $5.50,\ 5.55,\ \dots$ → readings with two decimals
- standard deviation → how much the readings scatter: the error
- recorded as → mean and error with the same decimals

**3. What do I want, and what is equal to what?**

- I want: The honest form of mean $\pm$ error.
- **My strategy:** **The result keeps as many decimals as the readings**, and so does the error.

**4. Which concept, and why?**

- Mean $\pm$ error, both rounded to the same decimal: The error decides the last useful digit.

📖 **Not clear yet? Read:** [Lesson 6: How many digits are honest?](./00-learn.md#6-how-many-digits-are-honest) · [Lesson 7: Every measurement has an error](./00-learn.md#7-every-measurement-has-an-error)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **The result keeps as many decimals as the readings**, and so does the error.

**Step 1.** Round:

$$\underbrace{5.5375\to5.54}_{\text{mean}}\qquad\underbrace{0.07395\to0.07}_{\text{error}}$$

**✅ Answer.** (A) $(5.54\pm0.07)$ mm

**🔍 Does it make sense?** The second decimal is already uncertain. A third one would say nothing. ✓

**🩺 Postmortem**

- **Where students slip:** Copying all digits from the calculator.
- **Remember:** A mean of readings with two decimals has two decimals.

</details>

---

<a id="jm10"></a>
### JM10 · The skin of a wire

`JEE Main 2022 · 26 July, Shift 1` · single correct · ★★☆

![JM10 The skin of a wire](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A screw gauge (pitch $0.5$ mm, $50$ divisions) measures the diameter of a wire of the length $6.8$ cm: main scale $1.5$ mm, circle $7$. The curved surface of the wire, with the proper number of digits, is

- **(A)** $6.8\ \mathrm{cm^2}$
- **(B)** $3.4\ \mathrm{cm^2}$
- **(C)** $3.9\ \mathrm{cm^2}$
- **(D)** $2.4\ \mathrm{cm^2}$

**What it tests:** Reading, area, digits.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Cut the wire open along its length and unroll the surface: a rectangle. One side is the length, the other is the way around.

**2. What do the words tell me?**

- pitch $0.5$ mm, $50$ divisions → least count $0.01$ mm
- curved surface → $\pi d\cdot\ell$, without the ends
- $6.8$ cm → only two honest digits

**3. What do I want, and what is equal to what?**

- I want: The area in $\mathrm{cm^2}$ with two digits.
- **My strategy:** Read $d$. **Area = way around × length.** Round to the fewest digits.

**4. Which concept, and why?**

- least count $=\dfrac{\text{pitch}}{\text{divisions on the circle}}$: One small division on the circle: the smallest step.
- $A=\pi d\ell$: Unrolled: a rectangle.

📖 **Not clear yet? Read:** [Lesson 6: How many digits are honest?](./00-learn.md#6-how-many-digits-are-honest) · [Lesson 12: The screw: a turn becomes a tiny step](./00-learn.md#12-the-screw-a-turn-becomes-a-tiny-step)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** Read $d$. **Area = way around × length.** Round to the fewest digits.

**Step 1.** $d=1.5+7\times0.01=1.57$ mm $=0.157$ cm.

**Step 2.** Area:

$$A=\underbrace{3.14\cdot0.157}_{\text{way around}}\cdot\underbrace{6.8}_{\text{length}}=3.35\ \mathrm{cm^2}$$

**Step 3.** Two digits: $3.4\ \mathrm{cm^2}$.

**✅ Answer.** (B) $3.4\ \mathrm{cm^2}$

**🔍 Does it make sense?** About half a centimetre around, about $7$ cm long: about $3.5\ \mathrm{cm^2}$. ✓

**🩺 Postmortem**

- **Where students slip:** Mixing mm and cm.
- **Remember:** Multiply: the factor with the fewest digits decides.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Three lengths, one volume

`JEE Advanced 2024 · Paper 2` · numerical value · ★☆☆

![JA1 Three lengths, one volume](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A cone is measured with a scale of the least count $2$ mm. The diameter of the base and the height are both $20.0$ cm. Find the largest error of the volume in percent.

**What it tests:** Which quantity counts twice?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The volume uses the diameter twice and the height once. So the same small error enters three times.

**2. What do the words tell me?**

- least count $2$ mm → error $0.2$ cm in each length
- diameter → squared in the volume: counts twice
- largest error → all errors in the same direction: add

**3. What do I want, and what is equal to what?**

- I want: $\frac{\Delta V}V$ in percent.
- **My strategy:** **Twice the relative error of $d$, plus the one of $h$.**

**4. Which concept, and why?**

- $V=\dfrac{\pi}{12}d^2h$: $\frac13$ base times height. $\pi$ and $12$ have no error.
- $\dfrac{\Delta X}X=a\dfrac{\Delta A}A+b\dfrac{\Delta B}B$ for $X=A^aB^b$: Relative errors add, the power stands in front. Also for division: we want the worst case.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#9-multiplying-relative-errors-add)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Twice the relative error of $d$, plus the one of $h$.**

**Step 1.** Add:

$$\dfrac{\Delta V}V=2\cdot\underbrace{\dfrac{0.2}{20}}_{\text{diameter}}+\underbrace{\dfrac{0.2}{20}}_{\text{height}}=0.03$$

**✅ Answer.** $3\thinspace \%$

**🔍 Does it make sense?** Three lengths with $1\thinspace \%$ each. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the radius as $10$ cm with the error $0.2$ cm. The diameter was measured: its error is $1\thinspace \%$, and so is that of the radius.
- **Remember:** Use the errors of what was really measured.

</details>

---

<a id="ja2"></a>
### JA2 · The mysterious S

`JEE Advanced 2021 · Paper 2` · one or more correct · ★☆☆

![JA2 The mysterious S](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$\vec S=\dfrac{\vec E\times\vec B}{\mu_0}$ with the electric field $\vec E$, the magnetic field $\vec B$ and the permeability $\mu_0$. Which quantities have the same dimensions as $\vec S$?

- **(A)** $\dfrac{\text{energy}}{\text{charge}\times\text{current}}$
- **(B)** $\dfrac{\text{force}}{\text{length}\times\text{time}}$
- **(C)** $\dfrac{\text{energy}}{\text{volume}}$
- **(D)** $\dfrac{\text{power}}{\text{area}}$

**What it tests:** Use a formula that you know.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** In electromagnetic waves, $\vec S$ tells how much energy flows through each square metre in each second. Even without knowing this we can find it from units.

**2. What do the words tell me?**

- $E$ → volt per metre
- $\frac B{\mu_0}$ → ampere per metre (long coil: $B=\mu_0nI$)
- cross product → units are multiplied

**3. What do I want, and what is equal to what?**

- I want: The unit of $S$, then compare.
- **My strategy:** **Use units that belong together:** volt times ampere = watt.

**4. Which concept, and why?**

- $B=\mu_0nI$: $n$: turns per metre. So $\frac B{\mu_0}$ is a current per length.
- $\mathrm{V\cdot A=W}$: Electric power $P=UI$.

📖 **Not clear yet? Read:** [Lesson 2: Dimensions: what is it made of?](./00-learn.md#2-dimensions-what-is-it-made-of) · [Lesson 3: Test an equation in ten seconds](./00-learn.md#3-test-an-equation-in-ten-seconds)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Use units that belong together:** volt times ampere = watt.

**Step 1.** Multiply:

$$[S]=\underbrace{\mathrm{\dfrac Vm}}_{\text{E}}\cdot\underbrace{\mathrm{\dfrac Am}}_{\text{B over mu}}=\mathrm{\dfrac W{m^2}}$$

**Step 2.** Power per area. **(D) true.**

**Step 3.** $\frac{\text{force}}{\text{length}\cdot\text{time}}$: multiply above and below by a length: $\frac{\text{energy}}{\text{area}\cdot\text{time}}$, the same. **(B) true.**

**Step 4.** (A) is $\frac{\text{volt}}{\text{ampere}}$, a resistance. (C) lacks a speed. **Both false.**

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** Sunlight brings about $1000\ \mathrm{W/m^2}$: the same kind of quantity. ✓

**🩺 Postmortem**

- **Where students slip:** Writing out $M$, $L$, $T$, $A$ for all. It works, but it takes long and errors slip in.
- **Remember:** Volt per metre times ampere per metre = watt per square metre.

</details>

---

<a id="ja3"></a>
### JA3 · Stiffness out of constants

`JEE Advanced 2023 · Paper 2` · single correct · ★★☆

![JA3 Stiffness out of constants](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

The Young modulus is written as $Y=c^\alpha h^\beta G^\gamma$ with the speed of light $c$, Planck’s constant $h$ and the gravitational constant $G$. Which option is correct?

- **(A)** $\alpha=7$, $\beta=-1$, $\gamma=-2$
- **(B)** $\alpha=-7$, $\beta=-1$, $\gamma=-2$
- **(C)** $\alpha=7$, $\beta=-1$, $\gamma=2$
- **(D)** $\alpha=-7$, $\beta=1$, $\gamma=-2$

**What it tests:** Three equations for three powers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** We look for the only mixture of the three constants that has the dimension of a pressure.

**2. What do the words tell me?**

- Young modulus → force per area $[ML^{-1}T^{-2}]$
- $h$ → $[ML^2T^{-1}]$
- $G$ → $[M^{-1}L^3T^{-2}]$

**3. What do I want, and what is equal to what?**

- I want: $\alpha$, $\beta$, $\gamma$.
- **My strategy:** **Compare the powers of $M$, $L$ and $T$.** Adding the lines for $L$ and $T$ throws $\alpha$ out.

**4. Which concept, and why?**

- Both sides must have the same $M$, $L$ and $T$.: You cannot set metres equal to seconds.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#4-find-a-formula-without-theory) · [Lesson 5: A new system of units](./00-learn.md#5-a-new-system-of-units)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Compare the powers of $M$, $L$ and $T$.** Adding the lines for $L$ and $T$ throws $\alpha$ out.

**Step 1.** Dimensions:

$$\underbrace{ML^{-1}T^{-2}}_{\text{Y}}=\underbrace{(LT^{-1})^\alpha}_{\text{c}}\underbrace{(ML^2T^{-1})^\beta}_{\text{h}}\underbrace{(M^{-1}L^3T^{-2})^\gamma}_{\text{G}}$$

**Step 2.** $M$: $\beta-\gamma=1$.

**Step 3.** $L$: $\alpha+2\beta+3\gamma=-1$, and $T$: $-\alpha-\beta-2\gamma=-2$. The sum: $\beta+\gamma=-3$.

**Step 4.** So $\beta=-1$, $\gamma=-2$. From $L$: $\alpha=-1+2+6=7$.

**✅ Answer.** (A) $\alpha=7$, $\beta=-1$, $\gamma=-2$

**🔍 Does it make sense?** Check with $T$: $-7+1+4=-2$. ✓

**🩺 Postmortem**

- **Where students slip:** Sign errors with the negative powers of $G$. Always test the result with the line you did not use.
- **Remember:** $Y$, pressure, stress and energy per volume: all $[ML^{-1}T^{-2}]$.

</details>

---

<a id="ja4"></a>
### JA4 · Read two pictures

`JEE Advanced 2021 · Paper 1` · single correct · ★★☆

![JA4 Read two pictures](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

The smallest main division of a vernier calliper is $0.1$ cm. Ten vernier divisions equal nine main divisions. The upper picture shows the closed jaws, the lower one a sphere between the jaws. The diameter is

- **(A)** $3.07$ cm
- **(B)** $3.11$ cm
- **(C)** $3.15$ cm
- **(D)** $3.17$ cm

**What it tests:** A zero error to the left.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** With closed jaws the vernier zero stands to the left of the main zero. The calliper starts below zero, so it always shows too little.

**2. What do the words tell me?**

- $10$ equal $9$ → least count $0.01$ cm
- closed: zero to the left → negative zero error
- which mark meets → read it in each picture

**3. What do I want, and what is equal to what?**

- I want: The true diameter.
- **My strategy:** Read both pictures. **Diameter = second reading $-$ first reading.**

**4. Which concept, and why?**

- least count $=1$ main division $-\ 1$ vernier division: The vernier divisions are a little shorter. This small difference is what we count.
- true value $=$ reading $-$ zero error: What the closed instrument shows already is not part of the body.

📖 **Not clear yet? Read:** [Lesson 11: The vernier: reading between the lines](./00-learn.md#11-the-vernier-reading-between-the-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** Read both pictures. **Diameter = second reading $-$ first reading.**

**Step 1.** Closed: vernier mark $6$ meets a main mark. Counted from the left: $-0.1+6\times0.01=-0.04$ cm.

**Step 2.** Sphere: the zero is just behind $3.1$ and mark $1$ meets: $3.1+0.01=3.11$ cm.

**Step 3.** Difference:

$$\underbrace{3.11}_{\text{with sphere}}-\underbrace{(-0.04)}_{\text{closed}}=3.15\ \mathrm{cm}$$

**✅ Answer.** (C) $3.15$ cm

**🔍 Does it make sense?** The calliper shows too little, so the truth is larger than $3.11$. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the zero error as $-0.06$, because mark $6$ meets: this gives $3.17$, option (D).
- **Remember:** Left of zero: error $=-(10-\text{mark})\times$ least count.

</details>

---

<a id="ja5"></a>
### JA5 · A lens with an error

`JEE Advanced 2023 · Paper 1` · numerical value · ★★☆

![JA5 A lens with an error](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A thin convex lens: the object is $10\pm0.1$ cm away from the lens, the real image $20\pm0.2$ cm. The error of the focal length is $n\thinspace \%$. Find $n$.

**What it tests:** Errors in a sum of fractions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The focal length does not come from a simple product. It comes from $\frac1u+\frac1v$. So the rule “add the relative errors” does not fit directly.

**2. What do the words tell me?**

- $10\pm0.1$ → $u=10$, $\Delta u=0.1$
- $20\pm0.2$ → $v=20$, $\Delta v=0.2$
- real image → on the other side: $\frac1f=\frac1u+\frac1v$ with distances

**3. What do I want, and what is equal to what?**

- I want: $\frac{\Delta f}f$ in percent.
- **My strategy:** **The error of $\frac1x$ is $\frac{\Delta x}{x^2}$.** Add these errors, as always in a sum.

**4. Which concept, and why?**

- $\dfrac1f=\dfrac1u+\dfrac1v$: Lens formula with positive distances.
- $\dfrac{\Delta f}{f^2}=\dfrac{\Delta u}{u^2}+\dfrac{\Delta v}{v^2}$: Error of each fraction, then added.

📖 **Not clear yet? Read:** [Lesson 10: Harder: a letter that appears twice](./00-learn.md#10-harder-a-letter-that-appears-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **The error of $\frac1x$ is $\frac{\Delta x}{x^2}$.** Add these errors, as always in a sum.

**Step 1.** $\frac1f=\frac1{10}+\frac1{20}=\frac3{20}$, so $f=\frac{20}3$ cm.

**Step 2.** Errors:

$$\dfrac{\Delta f}{f^2}=\underbrace{\dfrac{0.1}{100}}_{\text{object}}+\underbrace{\dfrac{0.2}{400}}_{\text{image}}=0.0015$$

**Step 3.** $\dfrac{\Delta f}f=0.0015\cdot\dfrac{20}3=0.01$.

**✅ Answer.** $n=1$

**🔍 Does it make sense?** Both distances have $1\thinspace \%$. If both are $1\thinspace \%$ too long, everything is $1\thinspace \%$ larger, $f$ too. ✓

**🩺 Postmortem**

- **Where students slip:** Using $f=\frac{uv}{u+v}$ and adding all relative errors: $u$ and $v$ occur twice, and the result is too large ($3\thinspace \%$).
- **Remember:** A letter that occurs twice: change the formula first.

</details>

---

<a id="ja6"></a>
### JA6 · Everything from one X

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★☆

![JA6 Everything from one X](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

In a special system of units everything is expressed by one quantity $X$: position $[X^\alpha]$, speed $[X^\beta]$, acceleration $[X^p]$, momentum $[X^q]$, force $[X^r]$. Then

- **(A)** $\alpha+p=2\beta$
- **(B)** $p+q-r=\beta$
- **(C)** $p-q+r=\alpha$
- **(D)** $p+q+r=\beta$

**What it tests:** Physics relations as sums of powers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The usual relations still hold: speed is position per time, force is momentum per time. With powers of $X$, dividing means subtracting the powers.

**2. What do the words tell me?**

- position, speed → time $=\frac{\text{position}}{\text{speed}}$: power $\alpha-\beta$
- acceleration → speed per time
- force → momentum per time

**3. What do I want, and what is equal to what?**

- I want: Relations between $\alpha$, $\beta$, $p$, $q$, $r$.
- **My strategy:** **First the power of time.** Then write acceleration and force with it.

**4. Which concept, and why?**

- $\dfrac{X^m}{X^n}=X^{m-n}$: Dividing subtracts the powers.

📖 **Not clear yet? Read:** [Lesson 5: A new system of units](./00-learn.md#5-a-new-system-of-units)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **First the power of time.** Then write acceleration and force with it.

**Step 1.** Acceleration:

$$p=\underbrace{\beta}_{\text{speed}}-\underbrace{(\alpha-\beta)}_{\text{time}}\quad\Rightarrow\quad\alpha+p=2\beta$$

**Step 2.** **(A) true.**

**Step 3.** Force: $r=q-(\alpha-\beta)$, so $q-r=\alpha-\beta$.

**Step 4.** Add $p=2\beta-\alpha$: $p+q-r=\beta$. **(B) true.**

**Step 5.** (C): $p-q+r=(2\beta-\alpha)-(\alpha-\beta)=3\beta-2\alpha$, in general not $\alpha$. (D) contains $q$ and $r$ with the same sign, so the momentum does not cancel. **Both false.**

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** (A) is only $v^2=2as$ in powers: speed twice = acceleration + position. ✓

**🩺 Postmortem**

- **Where students slip:** Looking for the numbers of $\alpha$, $\beta$, … They cannot be found, only their relations.
- **Remember:** Every law becomes a sum of powers.

</details>

---

<a id="ja7"></a>
### JA7 · Current from heat

`JEE Advanced 2025 · Paper 2` · single correct · ★★☆

![JA7 Current from heat](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

In some materials a temperature difference makes a voltage. $S$ is the voltage per temperature difference, $\sigma$ the electrical and $\kappa$ the thermal conductivity. The dimensional formula of $Z=\dfrac{S^2\sigma}\kappa$ is

- **(A)** $[M^0L^0T^0I^0K^0]$
- **(B)** $[M^0L^0T^0I^0K^{-1}]$
- **(C)** $[M^1L^2T^{-2}I^{-1}K^{-1}]$
- **(D)** $[M^1L^2T^{-4}I^{-1}K^{-1}]$

**What it tests:** Smart units instead of long powers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Three quantities of a material. Written in volt, ampere and watt, nearly everything cancels.

**2. What do the words tell me?**

- $S$ → $\mathrm{\frac VK}$
- $\sigma$ → $\mathrm{\frac A{V\thinspace m}}$ (one over ohm metre)
- $\kappa$ → $\mathrm{\frac W{m\thinspace K}}$

**3. What do I want, and what is equal to what?**

- I want: The unit of $Z$.
- **My strategy:** Put in the units and use **volt times ampere = watt.**

**4. Which concept, and why?**

- $\sigma=\dfrac{\ell}{RA}$: Unit $\mathrm{\frac1{\Omega\thinspace m}}$ with $\mathrm{\Omega=\frac VA}$.
- $\dfrac Qt=\dfrac{\kappa A\Delta T}\ell$: Heat flow: gives the unit of $\kappa$.

📖 **Not clear yet? Read:** [Lesson 2: Dimensions: what is it made of?](./00-learn.md#2-dimensions-what-is-it-made-of)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** Put in the units and use **volt times ampere = watt.**

**Step 1.** Above:

$$\underbrace{\mathrm{\dfrac{V^2}{K^2}}}_{\text{S squared}}\cdot\underbrace{\mathrm{\dfrac A{V\thinspace m}}}_{\text{sigma}}=\mathrm{\dfrac{V\thinspace A}{K^2\thinspace m}=\dfrac W{K^2\thinspace m}}$$

**Step 2.** Divide by $\mathrm{\frac W{m\thinspace K}}$: only $\mathrm{\frac1K}$ is left.

**✅ Answer.** (B) $[M^0L^0T^0I^0K^{-1}]$

**🔍 Does it make sense?** Engineers use the product $Z\cdot T$: a pure number. ✓

**🩺 Postmortem**

- **Where students slip:** Here $K$ in the options is the dimension of temperature, not a conductivity.
- **Remember:** With electrical quantities: calculate in V, A, W, not in $M$, $L$, $T$.

</details>

---

<a id="ja8"></a>
### JA8 · Two readings of a wire

`JEE Advanced 2022 · Paper 2` · single correct · ★★★

![JA8 Two readings of a wire](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

Screw gauge: a main division is $0.5$ mm, the circle has $100$ divisions, and one full turn moves the main scale by **two** divisions. Closed: main $0$, circle $4$. With the wire: first main $4$, circle $20$; then main $4$, circle $16$. Find the diameter and the area of the cross-section.

- **(A)** $2.22\pm0.02$ mm, $\pi(1.23\pm0.02)\ \mathrm{mm^2}$
- **(B)** $2.22\pm0.01$ mm, $\pi(1.23\pm0.01)\ \mathrm{mm^2}$
- **(C)** $2.14\pm0.02$ mm, $\pi(1.14\pm0.02)\ \mathrm{mm^2}$
- **(D)** $2.14\pm0.01$ mm, $\pi(1.14\pm0.01)\ \mathrm{mm^2}$

**What it tests:** Least count, zero error, mean, error of an area.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The wire is measured twice, with slightly different results. The mean is our best value. The scatter is the error.

**2. What do the words tell me?**

- two divisions per turn → pitch $2\times0.5=1$ mm, least count $0.01$ mm
- closed: circle $4$ → zero error $+0.04$ mm
- two attempts → mean value and deviation

**3. What do I want, and what is equal to what?**

- I want: $d\pm\Delta d$ and $A\pm\Delta A$.
- **My strategy:** **Correct each reading, take the mean, then the error.** For the area the relative error counts twice.

**4. Which concept, and why?**

- least count $=\dfrac{\text{pitch}}{\text{divisions on the circle}}$: One small division on the circle: the smallest step.
- true value $=$ reading $-$ zero error: What the closed instrument shows already is not part of the body.
- $A=\dfrac\pi4d^2$, so $\dfrac{\Delta A}A=2\dfrac{\Delta d}d$: Squared: twice.

📖 **Not clear yet? Read:** [Lesson 7: Every measurement has an error](./00-learn.md#7-every-measurement-has-an-error) · [Lesson 9: Multiplying: relative errors add](./00-learn.md#9-multiplying-relative-errors-add) · [Lesson 12: The screw: a turn becomes a tiny step](./00-learn.md#12-the-screw-a-turn-becomes-a-tiny-step)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Correct each reading, take the mean, then the error.** For the area the relative error counts twice.

**Step 1.** First and second:

$$\underbrace{2.00+0.20}_{\text{reading 1}}-0.04=2.16\qquad\underbrace{2.00+0.16}_{\text{reading 2}}-0.04=2.12$$

**Step 2.** Mean $2.14$ mm, each is $0.02$ away: $d=2.14\pm0.02$ mm.

**Step 3.** $\dfrac{d^2}4=\dfrac{2.14^2}4=1.14$, and $\Delta=1.14\cdot2\cdot\dfrac{0.02}{2.14}=0.02$.

**✅ Answer.** (C) $2.14\pm0.02$ mm, $\pi(1.14\pm0.02)\ \mathrm{mm^2}$

**🔍 Does it make sense?** Radius $1.07$ mm, squared $1.14$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the zero error: $2.18$ mm. Or taking the pitch as $0.5$ mm: read how far one turn goes.
- **Remember:** Pitch = way per turn, not one main division.

</details>

---

<a id="ja9"></a>
### JA9 · Energy of two capacitors

`JEE Advanced 2020 · Paper 2` · numerical value · ★★★

![JA9 Energy of two capacitors](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

Two capacitors, $C_1=2000\pm10$ pF and $C_2=3000\pm15$ pF, are connected in series to $V=5.00\pm0.02$ V. Find the error of the stored energy in percent.

**What it tests:** First the pair, then the energy.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** In series the two act like one smaller capacitor. Its error comes from both. Then the voltage adds its own error, twice, because it is squared.

**2. What do the words tell me?**

- in series → $\frac1C=\frac1{C_1}+\frac1{C_2}$
- $\pm10$, $\pm15$ → both are $0.5\thinspace \%$
- energy → $\frac12CV^2$: the voltage counts twice

**3. What do I want, and what is equal to what?**

- I want: $\frac{\Delta U}U$ in percent.
- **My strategy:** **Error of $C$ as with the lens (fractions), then add twice the error of $V$.**

**4. Which concept, and why?**

- $\dfrac{\Delta C}{C^2}=\dfrac{\Delta C_1}{C_1^2}+\dfrac{\Delta C_2}{C_2^2}$: Error of a sum of fractions.
- $U=\frac12CV^2$, so $\dfrac{\Delta U}U=\dfrac{\Delta C}C+2\dfrac{\Delta V}V$: Relative errors add.

📖 **Not clear yet? Read:** [Lesson 9: Multiplying: relative errors add](./00-learn.md#9-multiplying-relative-errors-add) · [Lesson 10: Harder: a letter that appears twice](./00-learn.md#10-harder-a-letter-that-appears-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Error of $C$ as with the lens (fractions), then add twice the error of $V$.**

**Step 1.** $C=\dfrac{2000\cdot3000}{5000}=1200$ pF.

**Step 2.** $\Delta C=1200^2\left(\dfrac{10}{2000^2}+\dfrac{15}{3000^2}\right)=6$ pF, so $\dfrac{\Delta C}C=0.5\thinspace \%$.

**Step 3.** Energy:

$$\underbrace{0.5\thinspace \%}_{\text{capacitors}}+2\cdot\underbrace{0.4\thinspace \%}_{\text{voltage}}=1.3\thinspace \%$$

**✅ Answer.** $1.3\thinspace \%$

**🔍 Does it make sense?** Both capacitors have $0.5\thinspace \%$, so the pair has $0.5\thinspace \%$ too. ✓

**🩺 Postmortem**

- **Where students slip:** Adding $0.5+0.5$ for the two capacitors: this gives $1.8$. In series they do not multiply.
- **Remember:** Same percent in both: the pair has this percent.

</details>

---

<a id="ja10"></a>
### JA10 · A magnetic field from four constants

`JEE Advanced 2022 · Paper 2` · numerical value · ★★★

![JA10 A magnetic field from four constants](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

In a special system everything is expressed by the charge $e$ and the mass $m_e$ of the electron, Planck’s constant $h$ and Coulomb’s constant $k=\dfrac1{4\pi\epsilon_0}$. The magnetic field is $[B]=[e]^\alpha[m_e]^\beta[h]^\gamma[k]^\delta$. Find $\alpha+\beta+\gamma+\delta$.

**What it tests:** Four unknown powers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Four building blocks and four basic dimensions (mass, length, time, charge). So there is exactly one solution.

**2. What do the words tell me?**

- $B$ → from $F=qvB$: $[MT^{-1}Q^{-1}]$ ($Q$: charge)
- $k$ → from $F=\frac{kq^2}{r^2}$: $[ML^3T^{-2}Q^{-2}]$
- $h$ → $[ML^2T^{-1}]$

**3. What do I want, and what is equal to what?**

- I want: The four powers and their sum.
- **My strategy:** **Compare the powers.** Begin with $L$ and $T$: they contain only $h$ and $k$.

**4. Which concept, and why?**

- Both sides must have the same $M$, $L$ and $T$.: You cannot set metres equal to seconds.

📖 **Not clear yet? Read:** [Lesson 4: Find a formula without theory](./00-learn.md#4-find-a-formula-without-theory) · [Lesson 5: A new system of units](./00-learn.md#5-a-new-system-of-units)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Compare the powers.** Begin with $L$ and $T$: they contain only $h$ and $k$.

**Step 1.** Dimensions:

$$\underbrace{MT^{-1}Q^{-1}}_{\text{B}}=\underbrace{Q^\alpha}_{\text{e}}\underbrace{M^\beta}_{\text{mass}}\underbrace{(ML^2T^{-1})^\gamma}_{\text{h}}\underbrace{(ML^3T^{-2}Q^{-2})^\delta}_{\text{k}}$$

**Step 2.** $L$: $2\gamma+3\delta=0$. $T$: $\gamma+2\delta=1$. So $\delta=2$, $\gamma=-3$.

**Step 3.** $M$: $\beta+\gamma+\delta=1$, so $\beta=2$. $Q$: $\alpha-2\delta=-1$, so $\alpha=3$.

**Step 4.** Sum: $3+2-3+2=4$.

**✅ Answer.** $4$

**🔍 Does it make sense?** Test $L$: $2(-3)+3\cdot2=0$ ✓, and $T$: $3-4=-1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Working with ampere here. The charge $e$ is given, so the charge is the easier basic dimension.
- **Remember:** Find each dimension from a force law that you know.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapters Units, Dimensions and Errors and Experimental Skills, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2020 Papers 1 and 2, 2021 Papers 1 and 2, 2022 Paper 2, 2023 Papers 1 and 2, 2024 Paper 2, 2025 Paper 2. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The official Advanced papers before 2025 print no answers; there we rely on our own calculation. The answer of 2025 is printed in the paper and agrees.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (coaching sheets, PYQs, test series). I'll add a
> full **🧭 Strategy + step-by-step solution** in this style and tag each with its difficulty and sub-topic
> (dimensions / homogeneity / sig-fig / error-propagation / dimensional-method).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will be solved
> and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
