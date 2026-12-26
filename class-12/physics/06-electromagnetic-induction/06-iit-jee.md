# Electromagnetic Induction — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Flux by formula · [JM2](#jm2) The field dies · [JM3](#jm3) How fast is the rod? · [JM4](#jm4) Current turns its direction · [JM5](#jm5) Energy in the coil · [JM6](#jm6) A solenoid against the change · [JM7](#jm7) The fan in the field of the Earth · [JM8](#jm8) A swinging wire · [JM9](#jm9) Pull the loop out · [JM10](#jm10) Small square in a large square

**🟥 JEE Advanced** — [JA1](#ja1) A kick by a discharge · [JA2](#ja2) Falling rod: four values · [JA3](#ja3) Leaving the wire at a slant · [JA4](#ja4) A bent rod charges a capacitor · [JA5](#ja5) The loop runs into the field · [JA6](#ja6) Triangle through triangle · [JA7](#ja7) A flap in a changing field · [JA8](#ja8) Turning sectors · [JA9](#ja9) A loop that never forgets · [JA10](#ja10) Two coils help each other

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
| flux given as a formula | derivative first |
| evenly in $t$ seconds | whole change over whole time |
| rod moves | $Bvl$ |
| rod turns about one end | $\frac12B\omega l^2$ |
| bent wire | straight line between its ends |
| pulled out slowly | work = heat |
| final speed | magnetic brake = weight |
| long time after closing | coil = plain wire |

Always ask: **what changes?** The field, the area or the angle. Then: how much per second? If the flux stays the same, there is no voltage, no current and no force.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Flux by formula

`JEE Main 2024 · 31 January, Shift 2` · numerical value · ★☆☆

![JM1 Flux by formula](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The flux through a circuit of $8\ \Omega$ is $\Phi=5t^2-36t+1$ (weber, seconds). Find the size of the current at $t=2$ s in ampere.

**What it tests:** Not the flux, its change.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** A flux alone makes no current. Only its change per second does. We need the slope at the moment $2$ s.

**2. What do the words tell me?**

- $\Phi(t)$ → take the derivative
- at $t=2$ s → put in after the derivative
- $8\ \Omega$ → voltage to current

**3. What do I want, and what is equal to what?**

- I want: $I$ at $2$ s.
- **My strategy:** **Slope of the flux = voltage.** Then divide by $R$.

**4. Which concept, and why?**

- $\varepsilon=\left|\dfrac{\Delta\Phi}{\Delta t}\right|$ with $\Phi=BA\cos\theta$: Faraday: the voltage is the change of the flux per second. $N$ turns: times $N$.
- $I=\dfrac\varepsilon R$: Ohm’s law with the induced voltage.

📖 **Not clear yet? Read:** [Lesson 2: A change makes a voltage](./00-learn.md#2-a-change-makes-a-voltage)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Slope of the flux = voltage.** Then divide by $R$.

**Step 1.** Slope:

$$\varepsilon=\big|\underbrace{10t-36}_{\text{derivative}}\big|_{t=2}=16\ \mathrm V$$

**Step 2.** $I=\dfrac{16}8=2$ A.

**✅ Answer.** $2$ A

**🔍 Does it make sense?** At $3.6$ s the slope is zero: there the current changes its direction. ✓

**🩺 Postmortem**

- **Where students slip:** Putting $t=2$ into $\Phi$ itself: $-51$.
- **Remember:** Derivative first, then the number.

</details>

---

<a id="jm2"></a>
### JM2 · The field dies

`JEE Main 2023 · 24 January, Shift 1` · single correct · ★☆☆

![JM2 The field dies](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A circular loop of the radius $\dfrac{10}{\sqrt\pi}$ cm stands at right angles to a field of $0.5$ T. The field falls evenly to zero in $0.5$ s. The induced voltage at $0.25$ s is

- **(A)** $10$ mV
- **(B)** $5$ mV
- **(C)** $100$ mV
- **(D)** $1$ mV

**What it tests:** An even change gives a constant voltage.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The number of field lines through the loop falls evenly. So the voltage is the same all the time, at $0.25$ s too.

**2. What do the words tell me?**

- radius $\frac{10}{\sqrt\pi}$ cm → area $\pi r^2=100\ \mathrm{cm^2}=0.01\ \mathrm{m^2}$
- evenly → constant rate
- at $0.25$ s → any moment gives the same

**3. What do I want, and what is equal to what?**

- I want: The voltage.
- **My strategy:** **Whole change over whole time.**

**4. Which concept, and why?**

- $\varepsilon=\left|\dfrac{\Delta\Phi}{\Delta t}\right|$ with $\Phi=BA\cos\theta$: Faraday: the voltage is the change of the flux per second. $N$ turns: times $N$.

📖 **Not clear yet? Read:** [Lesson 1: Counting lines](./00-learn.md#1-counting-lines) · [Lesson 2: A change makes a voltage](./00-learn.md#2-a-change-makes-a-voltage)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Whole change over whole time.**

**Step 1.** Rate:

$$\varepsilon=\dfrac{\underbrace{0.5\cdot0.01}_{\text{flux at the start}}}{\underbrace{0.5}_{\text{time}}}=0.01\ \mathrm V$$

**✅ Answer.** (A) $10$ mV

**🔍 Does it make sense?** The $\sqrt\pi$ was chosen to give a round area. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting that $100\ \mathrm{cm^2}$ is $0.01\ \mathrm{m^2}$, not $1$.
- **Remember:** $1\ \mathrm{cm^2}=10^{-4}\ \mathrm{m^2}$.

</details>

---

<a id="jm3"></a>
### JM3 · How fast is the rod?

`JEE Main 2023 · 8 April, Shift 2` · single correct · ★☆☆

![JM3 How fast is the rod?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A metal rod of $10$ cm moves at right angles to a field of $0.4$ T. A voltage of $0.08$ V appears between its ends. Its speed is

- **(A)** $20$ m/s
- **(B)** $2$ m/s
- **(C)** $3.2$ m/s
- **(D)** $0.5$ m/s

**What it tests:** One formula, solved for $v$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The rod cuts field lines. The faster it goes, the more lines it cuts per second, the larger the voltage.

**2. What do the words tell me?**

- at right angles → the simple form $Bvl$
- $10$ cm → $0.1$ m
- $0.08$ V → the induced voltage

**3. What do I want, and what is equal to what?**

- I want: $v$.
- **My strategy:** **Solve $\varepsilon=Bvl$ for $v$.**

**4. Which concept, and why?**

- $\varepsilon=Bvl$: A wire of the length $l$ that cuts straight across the field lines.

📖 **Not clear yet? Read:** [Lesson 4: A wire that flies](./00-learn.md#4-a-wire-that-flies)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Solve $\varepsilon=Bvl$ for $v$.**

**Step 1.** Speed:

$$v=\dfrac{\underbrace{0.08}_{\text{voltage}}}{\underbrace{0.4\cdot0.1}_{\text{field, length}}}=2\ \mathrm{m/s}$$

**✅ Answer.** (B) $2$ m/s

**🔍 Does it make sense?** Walking speed and a strong magnet: some hundredths of a volt. ✓

**🩺 Postmortem**

- **Where students slip:** Using $10$ for the length.
- **Remember:** $\varepsilon=Bvl$: all three at right angles to each other.

</details>

---

<a id="jm4"></a>
### JM4 · Current turns its direction

`JEE Main 2024 · 6 April, Shift 2` · single correct · ★☆☆

![JM4 Current turns its direction](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

In a coil the current changes from $-2$ A to $+2$ A in $0.2$ s. This induces $0.1$ V. The self inductance is

- **(A)** $4$ mH
- **(B)** $2.5$ mH
- **(C)** $1$ mH
- **(D)** $5$ mH

**What it tests:** Size of the change.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The current first dies, then grows in the other direction. For the coil this is one large change.

**2. What do the words tell me?**

- from $-2$ to $+2$ → change $4$ A
- $0.2$ s → rate $20$ A/s
- self inductance → voltage per rate

**3. What do I want, and what is equal to what?**

- I want: $L$.
- **My strategy:** **Voltage over rate of change.**

**4. Which concept, and why?**

- $\varepsilon=L\left|\dfrac{\Delta I}{\Delta t}\right|$: A coil makes a voltage against every change of its current.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#9-a-coil-does-not-like-changes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Voltage over rate of change.**

**Step 1.** Solve:

$$L=\dfrac{\underbrace{0.1}_{\text{voltage}}}{\underbrace{4/0.2}_{\text{rate}}}=0.005\ \mathrm H$$

**✅ Answer.** (D) $5$ mH

**🔍 Does it make sense?** A small coil has some millihenry. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the change as $0$ or $2$ A.
- **Remember:** Change = end minus start, with signs.

</details>

---

<a id="jm5"></a>
### JM5 · Energy in the coil

`JEE Main 2023 · 11 April, Shift 2` · numerical value · ★☆☆

![JM5 Energy in the coil](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A coil with $2$ H and $4\ \Omega$ is connected to $10$ V. When the current has reached its final value, the energy in the magnetic field is $n\times10^{-2}$ J. Find $n$.

**What it tests:** After a long time only R counts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** At first the coil resists the change. In the end the current is steady and the coil acts like a plain wire with its resistance.

**2. What do the words tell me?**

- final value → no more change: no voltage of the coil
- $4\ \Omega$, $10$ V → final current
- magnetic field → energy $\frac12LI^2$

**3. What do I want, and what is equal to what?**

- I want: The energy.
- **My strategy:** **Final current from Ohm, then the energy.**

**4. Which concept, and why?**

- $I=\dfrac\varepsilon R$: Ohm’s law with the induced voltage.
- $U=\frac12LI^2$: Energy in the field of a coil.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#9-a-coil-does-not-like-changes) · [Lesson 11: The current needs time](./00-learn.md#11-the-current-needs-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Final current from Ohm, then the energy.**

**Step 1.** Energy:

$$U=\tfrac12\cdot\underbrace{2}_{\text{L}}\cdot\underbrace{\Big(\dfrac{10}4\Big)^2}_{\text{final current squared}}=6.25\ \mathrm J$$

**✅ Answer.** $n=625$

**🔍 Does it make sense?** Enough to lift $1$ kg by $62$ cm. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the square.
- **Remember:** Long time: coil = wire. First moment: coil = gap.

</details>

---

<a id="jm6"></a>
### JM6 · A solenoid against the change

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★★☆

![JM6 A solenoid against the change](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A solenoid of $30$ cm length has $10$ turns per cm and the area $5\ \mathrm{cm^2}$. Its current grows from $2$ A to $4$ A in $3.14$ s. The induced voltage is $\alpha\times10^{-5}$ V. $\alpha$ is

- **(A)** $60$
- **(B)** $12$
- **(C)** $120$
- **(D)** $34$

**What it tests:** First $L$, then the voltage.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The coil makes a field, and this field goes through the coil itself. When the current grows, the coil fights back.

**2. What do the words tell me?**

- $10$ turns per cm → $n=1000$ per metre
- $30$ cm, $5\ \mathrm{cm^2}$ → volume of the coil
- $2$ to $4$ A in $3.14$ s → rate $\frac2\pi$ A/s

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **$L$ from the geometry, then $L$ × rate.** The $\pi$ cancels.

**4. Which concept, and why?**

- $L=\mu_0n^2Al$: Long coil; $n$: turns per metre.
- $\varepsilon=L\left|\dfrac{\Delta I}{\Delta t}\right|$: A coil makes a voltage against every change of its current.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#9-a-coil-does-not-like-changes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$L$ from the geometry, then $L$ × rate.** The $\pi$ cancels.

**Step 1.** $L=4\pi\times10^{-7}\cdot10^6\cdot5\times10^{-4}\cdot0.3=6\pi\times10^{-5}$ H.

**Step 2.** Voltage:

$$\varepsilon=\underbrace{6\pi\times10^{-5}}_{\text{L}}\cdot\underbrace{\dfrac2\pi}_{\text{rate}}=12\times10^{-5}\ \mathrm V$$

**✅ Answer.** (B) $12$

**🔍 Does it make sense?** $3.14$ s in the text is the hint: $\pi$ will cancel. ✓

**🩺 Postmortem**

- **Where students slip:** Using $10$ turns instead of $1000$ per metre.
- **Remember:** $n$ always per metre, and squared.

</details>

---

<a id="jm7"></a>
### JM7 · The fan in the field of the Earth

`JEE Main 2024 · 30 January, Shift 1` · numerical value · ★★☆

![JM7 The fan in the field of the Earth](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A ceiling fan with blades of $80$ cm turns with $1200$ rounds per minute. The magnetic field of the Earth there is $0.5$ G, the angle of dip $30^\circ$. The voltage between the axis and the tip of a blade is $N\pi\times10^{-5}$ V. Find $N$.

**What it tests:** Which part of the field is cut?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The blades turn in a horizontal plane. They cut only the lines that go down. The part of the field along the ground slides past.

**2. What do the words tell me?**

- ceiling fan → horizontal plane: only the vertical part counts
- dip $30^\circ$ → vertical part $B\sin30^\circ$
- $1200$ per minute → $20$ per second, $\omega=40\pi$
- $3$ blades → side by side: same voltage

**3. What do I want, and what is equal to what?**

- I want: $N$.
- **My strategy:** **Vertical part of the field, then the formula of the turning rod.**

**4. Which concept, and why?**

- $\varepsilon=\frac12B\omega l^2$: Rod that turns about one end: the mean speed is $\frac12\omega l$.
- $B_V=B\sin\delta$: $\delta$: angle of dip below the horizontal.

📖 **Not clear yet? Read:** [Lesson 6: Turning rods and discs](./00-learn.md#6-turning-rods-and-discs) · [Magnetism, Lesson 11: The Earth is a magnet](../05-magnetism-matter/00-learn.md#11-the-earth-is-a-magnet)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Vertical part of the field, then the formula of the turning rod.**

**Step 1.** Voltage:

$$\varepsilon=\tfrac12\cdot\underbrace{0.25\times10^{-4}}_{\text{vertical field}}\cdot\underbrace{40\pi}_{\text{omega}}\cdot\underbrace{0.8^2}_{\text{length squared}}=32\pi\times10^{-5}\ \mathrm V$$

**✅ Answer.** $N=32$

**🔍 Does it make sense?** About one millivolt: nobody notices it. ✓

**🩺 Postmortem**

- **Where students slip:** Multiplying by $3$ for the three blades. They are parallel, like equal batteries side by side.
- **Remember:** Turning in a horizontal plane: vertical field.

</details>

---

<a id="jm8"></a>
### JM8 · A swinging wire

`JEE Main 2026 · 23 January, Shift 1` · numerical value · ★★☆

![JM8 A swinging wire](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A pendulum consists of a bob of $10$ g on a metal wire of $10$ cm. It swings at right angles to a field of $2$ T and is released at $60^\circ$ to the vertical. The largest voltage between the point of suspension and the bob is, in mV,

**What it tests:** Energy first, then induction.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The wire turns about its upper end and cuts field lines. It is fastest at the lowest point. There the voltage is largest.

**2. What do the words tell me?**

- released at $60^\circ$ → falls by $l(1-\cos60^\circ)=\frac l2$
- largest → at the lowest point
- point of suspension → rod that turns about one end

**3. What do I want, and what is equal to what?**

- I want: The largest voltage.
- **My strategy:** **Speed at the lowest point from energy.** Then the turning rod.

**4. Which concept, and why?**

- $v=\sqrt{2gh}$: From height to speed.
- $\varepsilon=\frac12Bvl$: Turning rod with the speed $v$ at its end.

📖 **Not clear yet? Read:** [Lesson 6: Turning rods and discs](./00-learn.md#6-turning-rods-and-discs) · [Class 11 Work and Energy, Lesson 4: Energy that waits: potential energy](../../../class-11/physics/04-work-energy-power/00-learn.md#4-energy-that-waits-potential-energy)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Speed at the lowest point from energy.** Then the turning rod.

**Step 1.** $h=\frac{0.1}2=0.05$ m, so $v=\sqrt{2\cdot10\cdot0.05}=1$ m/s.

**Step 2.** Voltage:

$$\varepsilon=\underbrace{\dfrac12}_{\text{mean speed is half}}\cdot2\cdot1\cdot0.1=0.1\ \mathrm V$$

**✅ Answer.** $100$ mV

**🔍 Does it make sense?** The mass of $10$ g was not needed: it cancels. ✓

**🩺 Postmortem**

- **Where students slip:** Using $Bvl$ with the speed of the end for the whole wire: $200$ mV. The upper parts are slower.
- **Remember:** Turning: mean speed, factor $\frac12$.

</details>

---

<a id="jm9"></a>
### JM9 · Pull the loop out

`JEE Main 2023 · 29 January, Shift 2` · single correct · ★★☆

![JM9 Pull the loop out](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A square loop of $25\ \mathrm{cm^2}$ and $10\ \Omega$ stands at right angles to a field of $40$ T. It is pulled out of the field evenly in $1.0$ s. The work needed is

- **(A)** $1.0\times10^{-3}$ J
- **(B)** $5\times10^{-3}$ J
- **(C)** $2.5\times10^{-3}$ J
- **(D)** $1.0\times10^{-4}$ J

**What it tests:** Our work becomes heat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** While the loop leaves the field, a current flows, and the field holds the loop back. We must pull. All our work turns into heat in the wire.

**2. What do the words tell me?**

- evenly in $1.0$ s → constant voltage
- slowly → no kinetic energy
- $10\ \Omega$ → heat $\frac{\varepsilon^2}Rt$

**3. What do I want, and what is equal to what?**

- I want: The work.
- **My strategy:** **Work = heat in the loop.**

**4. Which concept, and why?**

- $\varepsilon=\left|\dfrac{\Delta\Phi}{\Delta t}\right|$ with $\Phi=BA\cos\theta$: Faraday: the voltage is the change of the flux per second. $N$ turns: times $N$.
- $W=\dfrac{\varepsilon^2}R\thinspace t$: Heat in a resistance.

📖 **Not clear yet? Read:** [Lesson 3: Against the change](./00-learn.md#3-against-the-change) · [Lesson 5: On rails](./00-learn.md#5-on-rails)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Work = heat in the loop.**

**Step 1.** $\varepsilon=\dfrac{40\cdot25\times10^{-4}}{1}=0.1$ V.

**Step 2.** Heat:

$$W=\dfrac{\underbrace{0.1^2}_{\text{voltage squared}}}{\underbrace{10}_{\text{resistance}}}\cdot1=10^{-3}\ \mathrm J$$

**✅ Answer.** (A) $1.0\times10^{-3}$ J

**🔍 Does it make sense?** Pulling twice as fast: double voltage, half the time, double work. ✓

**🩺 Postmortem**

- **Where students slip:** Looking for the force on each side. Energy is much shorter.
- **Remember:** Induction: work of the hand = heat.

</details>

---

<a id="jm10"></a>
### JM10 · Small square in a large square

`JEE Main 2024 · 31 January, Shift 1` · numerical value · ★★☆

![JM10 Small square in a large square](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A small square loop with the side $l$ lies in the centre of a large square loop with the side $L=l^2$, in the same plane. The mutual inductance is $\sqrt x\times10^{-7}$ H. Find $x$.

**What it tests:** Field of the large one, area of the small one.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Send a current through the large loop. The small loop catches some of its lines. It is so small that the field is the same all over it.

**2. What do the words tell me?**

- mutual inductance → flux in one per ampere in the other
- small → field as at the centre
- $L=l^2$ → $\frac{l^2}L=1$

**3. What do I want, and what is equal to what?**

- I want: $x$.
- **My strategy:** **Field at the centre of the large square × small area.** Divide by the current.

**4. Which concept, and why?**

- $B=\dfrac{2\sqrt2\thinspace \mu_0I}{\pi L}$: Centre of a square: four sides, each at the distance $\frac L2$ with $45^\circ$ on both ends.
- $M=\dfrac{\Phi}I$: It is the same in both directions. So choose the easy one.

📖 **Not clear yet? Read:** [Lesson 10: Two coils](./00-learn.md#10-two-coils) · [Moving Charges, Lesson 6: A current makes a field](../04-moving-charges-magnetism/00-learn.md#6-a-current-makes-a-field)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Field at the centre of the large square × small area.** Divide by the current.

**Step 1.** Flux per ampere:

$$M=\underbrace{\dfrac{2\sqrt2\cdot4\pi\times10^{-7}}{\pi L}}_{\text{field per ampere}}\cdot\underbrace{l^2}_{\text{small area}}=8\sqrt2\times10^{-7}$$

**Step 2.** $8\sqrt2=\sqrt{64\cdot2}=\sqrt{128}$.

**✅ Answer.** $x=128$

**🔍 Does it make sense?** One side: $\frac{\mu_0I}{4\pi\frac L2}\cdot2\sin45^\circ=\frac{\mu_0I}{\sqrt2\thinspace \pi L}$, times four ✓.

**🩺 Postmortem**

- **Where students slip:** Sending the current through the small loop: its field over the large area is hard to add.
- **Remember:** Mutual inductance: current in the large one, flux in the small one.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A kick by a discharge

`JEE Advanced 2020 · Paper 1` · single correct · ★☆☆

![JA1 A kick by a discharge](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A coil ($N$ turns, radius $R$, no resistance) hangs with its plane vertical. A horizontal field $B_0$ runs parallel to its plane. A capacitor with the charge $Q$ is discharged through it in a very short time. The coil hardly turns during this time. The angular momentum it gets is

- **(A)** $\dfrac\pi2NQB_0R^2$
- **(B)** $\pi NQB_0R^2$
- **(C)** $2\pi NQB_0R^2$
- **(D)** $4\pi NQB_0R^2$

**What it tests:** Torque times time.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** While the charge rushes through, the field turns the coil. The push is short but strong. We do not know the current at each moment, but we know the total charge.

**2. What do the words tell me?**

- very short time → angular momentum = sum of torque × time
- field parallel to the plane → right angle to the moment: full torque
- charge $Q$ → sum of current × time

**3. What do I want, and what is equal to what?**

- I want: The angular momentum.
- **My strategy:** **Torque ∝ current. So the sum over time ∝ charge.**

**4. Which concept, and why?**

- $\tau=NIAB_0$: Coil with its plane along the field.
- $\int I\thinspace dt=Q$: All the charge of the capacitor.

📖 **Not clear yet? Read:** [Moving Charges, Lesson 10: A loop wants to turn](../04-moving-charges-magnetism/00-learn.md#10-a-loop-wants-to-turn) · [Class 11 Rotation, Lesson 7: Rings, discs, rods: one idea instead of a table](../../../class-11/physics/05-rotational-motion/00-learn.md#7-rings-discs-rods-one-idea-instead-of-a-table)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Torque ∝ current. So the sum over time ∝ charge.**

**Step 1.** Sum:

$$L=\int\tau\thinspace dt=\underbrace{N\thinspace \pi R^2B_0}_{\text{coil and field}}\cdot\underbrace{\int I\thinspace dt}_{\text{all the charge}}=\pi NQB_0R^2$$

**✅ Answer.** (B) $\pi NQB_0R^2$

**🔍 Does it make sense?** How fast the discharge goes does not matter, as long as it is short. ✓

**🩺 Postmortem**

- **Where students slip:** Trying to find $I(t)$ first. It is not needed.
- **Remember:** Short push: work with the total charge.

</details>

---

<a id="ja2"></a>
### JA2 · Falling rod: four values

`JEE Advanced 2023 · Paper 1` · matching list · ★★☆

![JA2 Falling rod: four values](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A rod ($20$ g, $25$ cm, $10\ \Omega$) slides down without friction on vertical rails that are joined at the top. A field of $4$ T is at right angles to the plane. It starts from rest. ($g=10$, $e^{-1}=0.4$) Find, at $0.2$ s, P: the voltage, Q: the magnetic force (N), R: the heat per second (W), and S: the final speed (m/s). Values: (1) $0.07$, (2) $0.14$, (3) $1.20$, (4) $0.12$, (5) $2.00$

- **(A)** P→5, Q→2, R→3, S→1
- **(B)** P→3, Q→1, R→4, S→5
- **(C)** P→4, Q→3, R→1, S→2
- **(D)** P→3, Q→4, R→2, S→5

**What it tests:** A fall with a brake.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The faster the rod falls, the larger the current, the stronger the magnetic brake. In the end brake and weight are equal and the speed stays.

**2. What do the words tell me?**

- final speed → brake = weight
- at $0.2$ s → exactly one time constant
- rails without resistance → only the $10\ \Omega$ of the rod

**3. What do I want, and what is equal to what?**

- I want: Speed at $0.2$ s, then the rest.
- **My strategy:** **First the final speed and the time constant.** Then $v$ at $0.2$ s gives all.

**4. Which concept, and why?**

- $F=\dfrac{B^2l^2v}R$: Brake: voltage $Blv$, current $\frac{Blv}R$, force $BIl$.
- $v=v_e(1-e^{-t/\tau})$, $\ \tau=\dfrac{mR}{B^2l^2}$: Fall with a brake that grows with $v$.

📖 **Not clear yet? Read:** [Lesson 5: On rails](./00-learn.md#5-on-rails) · [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#13-free-rods-and-currents-that-cannot-jump)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **First the final speed and the time constant.** Then $v$ at $0.2$ s gives all.

**Step 1.** $Bl=4\cdot0.25=1$. Final: $\dfrac{1\cdot v_e}{10}=0.2$ N, so $v_e=2$ m/s. S: (5).

**Step 2.** $\tau=\dfrac{0.02\cdot10}{1}=0.2$ s.

**Step 3.** At $0.2$ s:

$$v=2\cdot(\underbrace{1-0.4}_{\text{after one time constant}})=1.2\ \mathrm{m/s}$$

**Step 4.** P: $\varepsilon=1\cdot1.2=1.2$ V, (3). Q: $I=0.12$ A, $F=0.12$ N, (4). R: $1.2\cdot0.12=0.144$ W, (2).

**✅ Answer.** (D) P→3, Q→4, R→2, S→5

**🔍 Does it make sense?** Brake $0.12$ N, weight $0.20$ N: it is still getting faster. ✓

**🩺 Postmortem**

- **Where students slip:** Using $v=gt=2$ m/s: this forgets the brake.
- **Remember:** Look at the time: it is often one time constant.

</details>

---

<a id="ja3"></a>
### JA3 · Leaving the wire at a slant

`JEE Advanced 2023 · Paper 2` · numerical value · ★★☆

![JA3 Leaving the wire at a slant](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A long wire along $x$ carries $10$ A. A rectangular loop ($2$ cm along $x$, $4$ cm along $y$, $0.1\ \Omega$) moves with the speed $v$ in the direction $30^\circ$ above the $x$ axis. When its lower side is $4$ cm from the wire, $10\ \mathrm{\mu A}$ flow. Find $v$.

**What it tests:** Only the way away from the wire counts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Along the wire the field stays the same. Only the motion away from the wire changes the flux. The near side cuts a stronger field than the far side.

**2. What do the words tell me?**

- $30^\circ$ above $x$ → $v_y=v\sin30^\circ=\frac v2$
- $4$ cm and $4+4=8$ cm → distances of the two sides
- $10\ \mathrm{\mu A}$, $0.1\ \Omega$ → voltage $10^{-6}$ V

**3. What do I want, and what is equal to what?**

- I want: $v$.
- **My strategy:** **Voltage of the near side minus voltage of the far side.**

**4. Which concept, and why?**

- $B=2\times10^{-7}\thinspace \dfrac Ir$: Field of the long wire.
- $\varepsilon=Bvl$: A wire of the length $l$ that cuts straight across the field lines.

📖 **Not clear yet? Read:** [Lesson 4: A wire that flies](./00-learn.md#4-a-wire-that-flies) · [Moving Charges, Lesson 6: A current makes a field](../04-moving-charges-magnetism/00-learn.md#6-a-current-makes-a-field)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Voltage of the near side minus voltage of the far side.**

**Step 1.** Both sides:

$$10^{-6}=\underbrace{0.02\cdot\dfrac v2}_{\text{length, speed away}}\cdot\Big(\underbrace{5\times10^{-5}}_{\text{at 4 cm}}-\underbrace{2.5\times10^{-5}}_{\text{at 8 cm}}\Big)$$

**Step 2.** $10^{-6}=2.5\times10^{-7}\thinspace v$, so $v=4$ m/s.

**✅ Answer.** $4$ m/s

**🔍 Does it make sense?** With only the near side it would be $2$ m/s: the far side works against it. ✓

**🩺 Postmortem**

- **Where students slip:** Using $v$ instead of $v\sin30^\circ$.
- **Remember:** Loop near a wire: difference of two sides.

</details>

---

<a id="ja4"></a>
### JA4 · A bent rod charges a capacitor

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★☆

![JA4 A bent rod charges a capacitor](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

Beside a long wire with $2$ A two rails run parallel to it, $1$ cm and $4$ cm away. A half ring slides on them with $3$ m/s along the wire. The rails are joined by $1.4\ \Omega$ and a capacitor of $5\ \mathrm{\mu F}$ in series, empty at $t=0$. ($\ln2=0.7$) Which are correct?

- **(A)** largest current $1.2\times10^{-6}$ A
- **(B)** largest current $3.8\times10^{-6}$ A
- **(C)** largest charge $8.4\times10^{-12}$ C
- **(D)** largest charge $2.4\times10^{-12}$ C

**What it tests:** The form of the rod does not matter.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** What counts is the width across the motion, from $1$ cm to $4$ cm. A straight rod between the rails cuts the same lines. The field gets weaker with the distance, so we must add.

**2. What do the words tell me?**

- half ring → same voltage as a straight rod
- $1$ cm to $4$ cm → add $Bv\thinspace dr$: a logarithm
- capacitor in series → current largest at the start, charge largest at the end

**3. What do I want, and what is equal to what?**

- I want: Largest current, largest charge.
- **My strategy:** **Voltage first.** Start: all of it at $R$. End: all of it at $C$.

**4. Which concept, and why?**

- $\varepsilon=\dfrac{\mu_0Iv}{2\pi}\ln\dfrac{r_2}{r_1}$: Sum of $Bv\thinspace dr$ with $B=\frac{\mu_0I}{2\pi r}$.

📖 **Not clear yet? Read:** [Lesson 4: A wire that flies](./00-learn.md#4-a-wire-that-flies) · [Lesson 5: On rails](./00-learn.md#5-on-rails) · [Current, Lesson 13: A capacitor joins the circuit](../03-current-electricity/00-learn.md#13-a-capacitor-joins-the-circuit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Voltage first.** Start: all of it at $R$. End: all of it at $C$.

**Step 1.** Voltage:

$$\varepsilon=\underbrace{2\times10^{-7}\cdot2\cdot3}_{\text{wire and speed}}\cdot\underbrace{\ln4}_{\text{1.4}}=1.68\times10^{-6}\ \mathrm V$$

**Step 2.** Start: $I=\dfrac{1.68\times10^{-6}}{1.4}=1.2\times10^{-6}$ A. **(A) true, (B) false.**

**Step 3.** End: $Q=5\times10^{-6}\cdot1.68\times10^{-6}=8.4\times10^{-12}$ C. **(C) true, (D) false.**

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $\ln4=2\ln2$: this is why $\ln2$ is given. ✓

**🩺 Postmortem**

- **Where students slip:** Using the length of the half ring, $\pi\cdot1.5$ cm.
- **Remember:** Bent rod = straight line between its ends.

</details>

---

<a id="ja5"></a>
### JA5 · The loop runs into the field

`JEE Advanced 2025 · Paper 1` · one or more correct · ★★★

![JA5 The loop runs into the field](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A square loop ($L$, $M$, $R$) enters the region $y\ge0$ with the field $B_0\hat k$, with the speed $v_0$ along $y$. $K=\dfrac{B_0^2L^2}{RM}$. Which are correct?

- **(A)** for $v_0=1.5KL$ it stops before it is completely inside
- **(B)** completely inside, the force on it is zero
- **(C)** for $v_0=\dfrac{KL}{10}$ it comes to rest at $t=\dfrac1K\ln\dfrac52$
- **(D)** for $v_0=3KL$ it is completely inside at $t=\dfrac1K\ln\dfrac32$

**What it tests:** Speed falls with the way.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** While it enters, a current flows in the front side and the field brakes. Once the loop is completely inside, the flux does not change any more: no current, no brake.

**2. What do the words tell me?**

- enters → brake $\frac{B_0^2L^2v}R$
- completely inside → flux constant, force zero
- $K$ → the brake per mass and speed

**3. What do I want, and what is equal to what?**

- I want: Does it stop? When is it inside?
- **My strategy:** **Speed against way first:** $v$ falls evenly with the way. For the time: exponential.

**4. Which concept, and why?**

- $M\dfrac{dv}{dt}=-\dfrac{B_0^2L^2}Rv$, so $\dfrac{dv}{dt}=-Kv$: Newton with the magnetic brake.
- $v=v_0-Kx$ and $x=\dfrac{v_0}K(1-e^{-Kt})$: First: because $dv=-K\thinspace v\thinspace dt=-K\thinspace dx$.

📖 **Not clear yet? Read:** [Lesson 3: Against the change](./00-learn.md#3-against-the-change) · [Lesson 5: On rails](./00-learn.md#5-on-rails) · [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#13-free-rods-and-currents-that-cannot-jump)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Speed against way first:** $v$ falls evenly with the way. For the time: exponential.

**Step 1.** Way until it would stop:

$$x_{stop}=\underbrace{\dfrac{v_0}K}_{\text{from v = 0}}\quad\text{compare with }L$$

**Step 2.** $v_0=1.5KL$: $1.5L$, more than $L$: it gets in. **(A) false.**

**Step 3.** Inside: no current, no force. **(B) true.**

**Step 4.** $v_0=\frac{KL}{10}$: it stops after $\frac L{10}$, but an exponential never reaches zero in finite time. **(C) false.**

**Step 5.** $v_0=3KL$: $L=3L(1-e^{-Kt})$, so $e^{-Kt}=\frac23$, $t=\frac1K\ln\frac32$. **(D) true.**

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** The border case is $v_0=KL$: then it comes to rest just at the edge. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking that the brake goes on inside.
- **Remember:** Brake ∝ speed: $v$ falls evenly with the way, exponentially with time.

</details>

---

<a id="ja6"></a>
### JA6 · Triangle through triangle

`JEE Advanced 2024 · Paper 2` · single correct · ★★★

![JA6 Triangle through triangle](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

The field fills an equilateral triangle of the height $L$. An equal wire triangle, turned upside down, moves with constant speed into it (picture). $x$ is the way since the tips met. Which graph shows the induced voltage?

- **(A)** graph A
- **(B)** graph B
- **(C)** graph C
- **(D)** graph D

**What it tests:** How does the common area change?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The voltage is the change of the common area per second. At first the common area grows faster and faster. Then parts leave the field, and it shrinks.

**2. What do the words tell me?**

- constant speed → voltage ∝ change of area per way
- tips meet at $x=0$ → first a small rhombus
- from $x=L$ on → the lower tip leaves the field at the bottom

**3. What do I want, and what is equal to what?**

- I want: The graph.
- **My strategy:** **Area as a function of $x$ in two parts, then its slope.**

**4. Which concept, and why?**

- $\varepsilon=\left|\dfrac{\Delta\Phi}{\Delta t}\right|$ with $\Phi=BA\cos\theta$: Faraday: the voltage is the change of the flux per second. $N$ turns: times $N$.
- width at the height $s$: $\dfrac{2s}{\sqrt3}$: Equilateral triangle, $s$ counted from its tip.

📖 **Not clear yet? Read:** [Lesson 1: Counting lines](./00-learn.md#1-counting-lines) · [Lesson 2: A change makes a voltage](./00-learn.md#2-a-change-makes-a-voltage)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Area as a function of $x$ in two parts, then its slope.**

**Step 1.** $x$ up to $L$: the common part is a rhombus of the height $x$, area ∝ $x^2$. Slope ∝ $x$: the voltage grows evenly, to $\frac{L}{\sqrt3}Bv$.

**Step 2.** From $L$ to $2L$:

$$A=\dfrac2{\sqrt3}\Big(\underbrace{\dfrac{x^2}4}_{\text{rhombus}}-\underbrace{(x-L)^2}_{\text{parts outside}}\Big)$$

Slope: $\dfrac2{\sqrt3}\left(2L-\dfrac{3x}2\right)$.

**Step 3.** Zero at $x=\frac43L$. At $2L$: $-\frac{2L}{\sqrt3}$, twice as large as at $L$ and with the opposite sign.

**Step 4.** This is graph (A): zero before $\frac32L$, and double height at the end.

**✅ Answer.** (A)

**🔍 Does it make sense?** Areas under the graph: $\frac12\cdot\frac43L\cdot1=\frac23L$ and $\frac12\cdot\frac23L\cdot2=\frac23L$, equal ✓. The flux starts and ends with zero.

**🩺 Postmortem**

- **Where students slip:** Choosing (B), the symmetric graph. Then both areas would also be equal, but the area does not shrink that way.
- **Remember:** Induced voltage: the areas above and below the axis are equal if the flux is the same before and after.

</details>

---

<a id="ja7"></a>
### JA7 · A flap in a changing field

`JEE Advanced 2025 · Paper 1` · single correct · ★★☆

![JA7 A flap in a changing field](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A square loop (side $L$) is hinged on the $x$ axis and stands upright at $t=0$. It turns with $\omega$ about the $x$ axis, first towards $+y$. Only for $y\ge0$ there is a field $B_0\cos\omega t$ along $z$. The voltage as a function of time is

- **(A)** graph A
- **(B)** graph B
- **(C)** graph C
- **(D)** graph D

**What it tests:** Two changes at the same time.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The loop turns, and the field swings too. Both have the same rhythm. After half a turn the loop is on the side without a field.

**2. What do the words tell me?**

- upright at $t=0$ → field along the loop: flux zero
- turns with $\omega$ → area seen by the field $L^2\sin\omega t$
- only for $y\ge0$ → from $\frac\pi\omega$ to $\frac{2\pi}\omega$: nothing

**3. What do I want, and what is equal to what?**

- I want: The form of the graph.
- **My strategy:** **Write the flux as one product, then the slope.**

**4. Which concept, and why?**

- $\sin\omega t\cos\omega t=\frac12\sin2\omega t$: Two equal rhythms make the double one.
- $V=-\dfrac{d\Phi}{dt}$: With the sign.

📖 **Not clear yet? Read:** [Lesson 1: Counting lines](./00-learn.md#1-counting-lines) · [Lesson 2: A change makes a voltage](./00-learn.md#2-a-change-makes-a-voltage) · [Lesson 7: The generator](./00-learn.md#7-the-generator)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Write the flux as one product, then the slope.**

**Step 1.** Flux:

$$\Phi=\underbrace{B_0\cos\omega t}_{\text{field}}\cdot\underbrace{L^2\sin\omega t}_{\text{area}}=\dfrac{B_0L^2}2\sin2\omega t$$

**Step 2.** $V=-B_0L^2\omega\cos2\omega t$: starts at the **lowest** value, and makes a full wave until $\frac\pi\omega$.

**Step 3.** Then zero until $\frac{2\pi}\omega$, then again. Only (A) shows this.

**✅ Answer.** (A)

**🔍 Does it make sense?** (D) starts at zero, (B) and (C) have no pause. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the minus sign or the pause.
- **Remember:** Product of sine and cosine: double frequency.

</details>

---

<a id="ja8"></a>
### JA8 · Turning sectors

`JEE Advanced 2026 · Paper 1` · matching list · ★★☆

![JA8 Turning sectors](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

Four flat loops turn clockwise about $O$ with the period $T$. The field fills the right half. P: half disc on the left. Q: two sectors of $60^\circ$ on the left, one at the top, one at the bottom. R: one sector of $60^\circ$ at the top left. S: a sector at the top right and one at the bottom left. Match the current with the graphs $1$ to $5$.

- **(A)** P→5, Q→4, R→1, S→3
- **(B)** P→3, Q→2, R→5, S→4
- **(C)** P→3, Q→2, R→1, S→4
- **(D)** P→5, Q→1, R→2, S→3

**What it tests:** Area per second is constant.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** An edge from the centre outwards sweeps equal areas in equal times. So the current is constant while a sector enters, and the opposite while it leaves.

**2. What do the words tell me?**

- constant turning → constant steps of current, no slopes
- sector $60^\circ$ → enters for $\frac T6$, leaves half a turn later
- S → when one part leaves, the other enters

**3. What do I want, and what is equal to what?**

- I want: The graph for each loop.
- **My strategy:** **Follow each straight edge: when does it cross the $y$ axis?**

**4. Which concept, and why?**

- $\dfrac{dA}{dt}=\frac12R^2\omega$: Area that a radius sweeps per second: constant.

📖 **Not clear yet? Read:** [Lesson 1: Counting lines](./00-learn.md#1-counting-lines) · [Lesson 2: A change makes a voltage](./00-learn.md#2-a-change-makes-a-voltage) · [Lesson 6: Turning rods and discs](./00-learn.md#6-turning-rods-and-discs)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Follow each straight edge: when does it cross the $y$ axis?**

**Step 1.** P: enters for $\frac T2$, then leaves for $\frac T2$: graph (3).

**Step 2.** R:

$$\underbrace{0\to\tfrac T6}_{\text{enters}},\quad\underbrace{\tfrac T2\to\tfrac T2+\tfrac T6}_{\text{leaves}}$$

between them zero: graph (1).

**Step 3.** Q: the upper sector as in R. The lower one enters $\frac T3$ later: from $\frac T3$ to $\frac T2$. Two steps up, two steps down: graph (2).

**Step 4.** S: what leaves at the bottom enters at the top. The flux stays: graph (4), zero.

**✅ Answer.** (C) P→3, Q→2, R→1, S→4

**🔍 Does it make sense?** Graph (5) with slopes fits nothing: a slope would need a sector that changes its form. ✓

**🩺 Postmortem**

- **Where students slip:** Looking at the area inside instead of its change.
- **Remember:** Current ∝ change of the area.

</details>

---

<a id="ja9"></a>
### JA9 · A loop that never forgets

`JEE Advanced 2021 · Paper 2` · single correct · ★★☆

![JA9 A loop that never forgets](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A loop without any resistance keeps its flux constant: every flux from outside is compensated by its own current. A small magnet $m$ is brought along its axis from very far to the distance $r$ (much larger than the loop). (i) The current in the loop is proportional to …; (ii) the work done is proportional to …

- **(A)** (i) $\frac m{r^3}$ · (ii) $\frac m{r^5}$
- **(B)** (i) $\frac{m^2}{r^2}$ · (ii) $\frac{m^2}{r^5}$
- **(C)** (i) $\frac m{r^2}$ · (ii) $\frac{m^2}{r^6}$
- **(D)** (i) $\frac{m^2}r$ · (ii) $\frac{m^2}{r^7}$

**What it tests:** Flux, force, work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The magnet sends lines through the loop. The loop answers with a current that sends the same number back. This current makes the loop a magnet itself, which pushes the first one away. We must work against this push.

**2. What do the words tell me?**

- without resistance → own flux = flux of the magnet
- $r$ much larger → field of a small magnet $\propto\frac m{r^3}$
- work → sum of force × way

**3. What do I want, and what is equal to what?**

- I want: Powers of $m$ and $r$.
- **My strategy:** **Current ∝ field of the magnet. Force = moment × slope of the field.**

**4. Which concept, and why?**

- $LI=B\cdot\pi a^2$ with $B\propto\dfrac m{r^3}$: Both fluxes are equal.
- $F\propto(\text{moment of the loop})\cdot\dfrac{m}{r^4}$: Force between two small magnets on one axis.

📖 **Not clear yet? Read:** [Lesson 3: Against the change](./00-learn.md#3-against-the-change) · [Lesson 9: A coil does not like changes](./00-learn.md#9-a-coil-does-not-like-changes) · [Magnetism, Lesson 2: The field around a magnet](../05-magnetism-matter/00-learn.md#2-the-field-around-a-magnet)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Current ∝ field of the magnet. Force = moment × slope of the field.**

**Step 1.** Current:

$$I\propto\underbrace{\dfrac m{r^3}}_{\text{field at the loop}}$$

(i) is (A).

**Step 2.** Force: $F\propto\dfrac m{r^3}\cdot\dfrac m{r^4}=\dfrac{m^2}{r^7}$.

**Step 3.** Work: sum from far away, one power less: $W\propto\dfrac{m^2}{r^6}$. (ii) is (C).

**✅ Answer.** (i) (A) $\dfrac m{r^3}$, (ii) (C) $\dfrac{m^2}{r^6}$

**🔍 Does it make sense?** Energy in the loop: $\frac12LI^2\propto\left(\frac m{r^3}\right)^2$: the same. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the work ∝ $m$. The answer of the loop is also ∝ $m$, so $m^2$.
- **Remember:** The quick way: work = $\frac12LI^2$.

> In the paper these are two questions with four options each. Here each line shows option A, B, C, D of both.

</details>

---

<a id="ja10"></a>
### JA10 · Two coils help each other

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA10 Two coils help each other](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

Two circuits stand side by side: $5$ V, $5\ \Omega$, $10$ mH and $20$ V, $10\ \Omega$, $20$ mH. The mutual inductance of the coils is $5$ mH. Both switches are closed at the same time. How much work do the batteries do against the induced voltages until the currents are steady (in mJ)? The two fluxes support each other.

**What it tests:** Energy of two linked coils.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Work against induced voltages is not lost. It is stored in the magnetic field. So we only need the energy of the field at the end.

**2. What do the words tell me?**

- until steady → final currents from Ohm
- against the induced voltages → = energy of the field
- mutual inductance → one more part $MI_1I_2$

**3. What do I want, and what is equal to what?**

- I want: The energy in mJ.
- **My strategy:** **Energy of coil 1 + energy of coil 2 + common part.**

**4. Which concept, and why?**

- $U=\frac12L_1I_1^2+\frac12L_2I_2^2+MI_1I_2$: The common part is positive if the fluxes support each other.

📖 **Not clear yet? Read:** [Lesson 9: A coil does not like changes](./00-learn.md#9-a-coil-does-not-like-changes) · [Lesson 10: Two coils](./00-learn.md#10-two-coils) · [Lesson 11: The current needs time](./00-learn.md#11-the-current-needs-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Energy of coil 1 + energy of coil 2 + common part.**

**Step 1.** $I_1=\dfrac55=1$ A, $I_2=\dfrac{20}{10}=2$ A.

**Step 2.** Energy in mJ:

$$\underbrace{\tfrac12\cdot10\cdot1}_{\text{coil 1}}+\underbrace{\tfrac12\cdot20\cdot4}_{\text{coil 2}}+\underbrace{5\cdot1\cdot2}_{\text{common}}=5+40+10=55$$

**✅ Answer.** $55$ mJ

**🔍 Does it make sense?** Without the coupling it would be $45$ mJ. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the common part, or giving it the factor $\frac12$.
- **Remember:** $MI_1I_2$ without $\frac12$: it belongs to both coils.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Electromagnetic Induction, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2020 Papers 1 and 2, 2021 Papers 1 and 2, 2023 Papers 1 and 2, 2024 Paper 2, 2025 Paper 1, 2026 Paper 1. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. All ten are retold from the official papers. The answers of 2025 and 2026 are printed there and agree. The papers of 2020 to 2024 print no answers; there we rely on our own calculation.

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
