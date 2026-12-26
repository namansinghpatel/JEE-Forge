# Oscillations — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Halfway, but not half the time · [JM2](#jm2) Three numbers at one moment · [JM3](#jm3) A sudden push · [JM4](#jm4) The bobbing cube · [JM5](#jm5) Three kilograms more · [JM6](#jm6) A valley instead of a spring · [JM7](#jm7) Two blocks run apart · [JM8](#jm8) A pendulum on the slope · [JM9](#jm9) The ring on a nail · [JM10](#jm10) A mass lands in the middle

**🟥 JEE Advanced** — [JA1](#ja1) A spring with two faces · [JA2](#ja2) The turning pair · [JA3](#ja3) Which springs count? · [JA4](#ja4) The bounce at the wall · [JA5](#ja5) Two pictures of motion · [JA6](#ja6) Added in the middle or at the end · [JA7](#ja7) The third particle · [JA8](#ja8) A disc in a ring · [JA9](#ja9) A rod in two liquids · [JA10](#ja10) Glued or free disc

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
| time between two positions | angle on the circle: $\frac A2$ is $30^\circ$ from the middle |
| position and speed known | $A^2=x^2+\frac{v^2}{\omega^2}$ |
| small oscillations | bring it to $F=-kx$ or torque $=-C\theta$ |
| floating, U-tube, valley of $U$ | find the hidden $k$ |
| sudden push | $x$ stays, $v$ jumps |
| mass added in the middle | momentum is kept, the amplitude falls |
| mass added at the end point | the amplitude stays, the period changes |
| lift, car, slope | pendulum with the gravity felt inside |

Every oscillation needs two things: a **pull back** and a **laziness**. Find both, and $\omega=\sqrt{\text{pull back}/\text{laziness}}$.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Halfway, but not half the time

`JEE Main 2023 · 25 January, Shift 2` · single correct · ★☆☆

![JM1 Halfway, but not half the time](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A particle oscillates harmonically between $x=-A$ and $x=+A$. From $x=0$ to $x=\dfrac A2$ it needs $2$ s. From $x=\dfrac A2$ to $x=A$ it needs

- **(A)** $4$ s
- **(B)** $1.5$ s
- **(C)** $3$ s
- **(D)** $2$ s

**What it tests:** Is half of the way also half of the time?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The particle is fast in the middle and slow near the end. So the outer half of the way takes longer than the inner half.

**2. What do the words tell me?**

- harmonically → behind it there is a point running round a circle with constant speed
- from $0$ to $\frac A2$: $2$ s → this gives the time scale
- to $x=A$ → the end point, reached after a quarter of the period

**3. What do I want, and what is equal to what?**

- I want: The time from $\frac A2$ to $A$.
- **My strategy:** **Time = angle on the circle.** The circle runs evenly. So find both angles and compare them.

**4. Which concept, and why?**

- $x=A\sin\theta$, $\ \theta=\omega t$: The shadow of the circling point. Equal angles need equal times.

📖 **Not clear yet? Read:** [Lesson 2: The circle behind it](./00-learn.md#2-the-circle-behind-it) · [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#3-fast-in-the-middle-pushed-at-the-ends)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Time = angle on the circle.** The circle runs evenly. So find both angles and compare them.

**Step 1.** $x=\dfrac A2$: $\ \sin\theta=\dfrac12$, so $\theta=30^\circ$. $x=A$: $\ \theta=90^\circ$.

**Step 2.** Compare:

$$\underbrace{30^\circ}_{\text{inner half}}\to2\ \mathrm s\qquad\underbrace{90^\circ-30^\circ=60^\circ}_{\text{outer half}}\to4\ \mathrm s$$

**✅ Answer.** (A) $4$ s

**🔍 Does it make sense?** The outer half takes twice as long, although it is the same distance. It is slow there. ✓

**🩺 Postmortem**

- **Where students slip:** Answering $2$ s (same distance, same time). The speed is not constant.
- **Remember:** From the middle: $\frac A2$ after $\frac T{12}$, $A$ after $\frac T4$.

**One step further.** What is the period? → $360^\circ$ need $12\times2=24$ s

</details>

---

<a id="jm2"></a>
### JM2 · Three numbers at one moment

`JEE Main 2024 · 9 April, Shift 1` · numerical value · ★☆☆

![JM2 Three numbers at one moment](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

At one moment the position, velocity and acceleration of a harmonic oscillator have the sizes $4$ m, $2$ m/s and $16\ \mathrm{m/s^2}$. The amplitude is $\sqrt x$ m. Find $x$.

**What it tests:** Which number gives $\omega$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** We take a snapshot of an oscillating body: where it is, how fast it is, how strongly it is pulled back. From this one picture we find how far it will go.

**2. What do the words tell me?**

- acceleration and position → together they give $\omega$, because $a=\omega^2x$
- velocity → tells how much farther it will still go
- sizes → signs do not matter here

**3. What do I want, and what is equal to what?**

- I want: The amplitude $A$.
- **My strategy:** Two steps: **position and acceleration give $\omega$; then position and speed give $A$.**

**4. Which concept, and why?**

- $a=-\omega^2x$: The law of every harmonic oscillation: the farther out, the stronger it is pulled back. Then $T=\dfrac{2\pi}\omega$.
- $v^2=\omega^2(A^2-x^2)$: From energy: what is missing in $x$ is speed. At $x=\pm A$ the speed is zero.

📖 **Not clear yet? Read:** [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#3-fast-in-the-middle-pushed-at-the-ends) · [Lesson 6: Energy to and fro](./00-learn.md#6-energy-to-and-fro)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** Two steps: **position and acceleration give $\omega$; then position and speed give $A$.**

**Step 1.** $\omega^2=\dfrac ax=\dfrac{16}4=4\ \mathrm{s^{-2}}$.

**Step 2.** Solve $v^2=\omega^2(A^2-x^2)$ for $A^2$:

$$A^2=\underbrace{4^2}_{\text{already out}}+\underbrace{\dfrac{2^2}4}_{\text{still to come, from the speed}}=17$$

**Step 3.** $A=\sqrt{17}$ m.

**✅ Answer.** $x=17$

**🔍 Does it make sense?** $A=4.12$ m is a little more than $4$ m: the body is nearly at its end, and it is slow ($2$ m/s of at most $\omega A=8.2$). ✓

**🩺 Postmortem**

- **Where students slip:** Using $\omega=4$ instead of $\omega^2=4$.
- **Remember:** $A^2=x^2+\dfrac{v^2}{\omega^2}$.

</details>

---

<a id="jm3"></a>
### JM3 · A sudden push

`JEE Main 2024 · 31 January, Shift 1` · numerical value · ★★☆

![JM3 A sudden push](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A particle oscillates harmonically with the amplitude $A$. At the displacement $\dfrac{2A}3$ its speed is suddenly made **three times** as large. The new amplitude is $\dfrac{nA}3$. Find $n$.

**What it tests:** What changes in a push, and what does not?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The body gets a kick at one point. In this moment it does not move away: only its speed changes. With more energy it now goes farther out.

**2. What do the words tell me?**

- suddenly → the position $\frac{2A}3$ is the same just before and just after
- speed three times → $v^2$ becomes nine times
- same spring → $\omega$ does not change

**3. What do I want, and what is equal to what?**

- I want: The new amplitude.
- **My strategy:** Look at the moment of the kick: **same place, same $\omega$, new speed.** Write $v^2=\omega^2(A^2-x^2)$ before and after.

**4. Which concept, and why?**

- $v^2=\omega^2(A^2-x^2)$: From energy: what is missing in $x$ is speed. At $x=\pm A$ the speed is zero.

📖 **Not clear yet? Read:** [Lesson 6: Energy to and fro](./00-learn.md#6-energy-to-and-fro) · [Lesson 13: Something changes on the way](./00-learn.md#13-something-changes-on-the-way)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** Look at the moment of the kick: **same place, same $\omega$, new speed.** Write $v^2=\omega^2(A^2-x^2)$ before and after.

**Step 1.** Before: $\ v^2=\omega^2\left(A^2-\dfrac49A^2\right)=\dfrac59\omega^2A^2$.

**Step 2.** After, with the new amplitude $B$:

$$B^2=\underbrace{\tfrac49A^2}_{\text{same place}}+\underbrace{9\cdot\tfrac59A^2}_{\text{nine times the old v squared}}=\tfrac{49}9A^2$$

**Step 3.** $B=\dfrac73A$, so $n=7$.

**✅ Answer.** $n=7$

**🔍 Does it make sense?** The amplitude grew ($\frac73\gt1$), but not three times: at the kick a part of the energy was already in the spring. ✓

**🩺 Postmortem**

- **Where students slip:** Multiplying the amplitude by $3$. This is right only for a kick in the middle ($x=0$).
- **Remember:** Kick: $x$ stays, $v$ jumps. Change of the spring or mass: $\omega$ jumps.

</details>

---

<a id="jm4"></a>
### JM4 · The bobbing cube

`JEE Main 2025 · 23 January, Shift 1` · single correct · ★★☆

![JM4 The bobbing cube](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A light hollow cube with the side $10$ cm and the mass $10$ g floats in water. It is pushed down a little and released. The period of its oscillation is $y\pi\times10^{-2}$ s. Find $y$. ($g=10\ \mathrm{m/s^2}$, water $10^3\ \mathrm{kg/m^3}$)

**What it tests:** Water as a spring.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** We push the cube a little deeper. Now it displaces more water, so the water pushes it up more strongly. When it is too high, the weight wins and pulls it down.

**2. What do the words tell me?**

- floats → at rest: buoyancy $=$ weight. Both cancel, only the **extra** depth counts
- pushed down a little → the extra displaced water is a flat slab: area $\times x$
- side $10$ cm → area $0.1\times0.1=0.01\ \mathrm{m^2}$

**3. What do I want, and what is equal to what?**

- I want: The period $T$.
- **My strategy:** Find the pull back for an extra depth $x$. **Extra buoyancy = weight of the extra displaced water.** This is like a spring force $kx$.

**4. Which concept, and why?**

- buoyancy $=\rho g\times$ displaced volume: Archimedes.
- $\omega=\sqrt{\dfrac km}$: Stiff spring: fast. Large mass: slow.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything) · [Lesson 1: Why does it swing at all?](./00-learn.md#1-why-does-it-swing-at-all)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** Find the pull back for an extra depth $x$. **Extra buoyancy = weight of the extra displaced water.** This is like a spring force $kx$.

**Step 1.** Push back for the extra depth $x$:

$$\underbrace{\rho g\cdot0.01\cdot x}_{\text{extra buoyancy}}=\underbrace{100\thinspace x}_{\text{like a spring}}\quad\Rightarrow\quad k=100\ \mathrm{N/m}$$

**Step 2.** $\omega=\sqrt{\dfrac km}=\sqrt{\dfrac{100}{0.01}}=100$ rad/s.

**Step 3.** $T=\dfrac{2\pi}{100}=2\pi\times10^{-2}$ s, so $y=2$.

**✅ Answer.** $y=2$

**🔍 Does it make sense?** Very fast ($0.06$ s), because the cube is very light but the water pushes strongly. It swims only $1$ mm deep. ✓

**🩺 Postmortem**

- **Where students slip:** Using the whole weight as the pull back. In balance it is already cancelled.
- **Remember:** Every floating upright body: $k=\rho gA$.

</details>

---

<a id="jm5"></a>
### JM5 · Three kilograms more

`JEE Main 2023 · 24 January, Shift 2` · numerical value · ★☆☆

![JM5 Three kilograms more](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A mass $m$ on a spring oscillates with the period $1$ s. If the mass is made $3$ kg larger, the period grows **by** $1$ s. Find $m$ (in kg).

**What it tests:** "By" or "to"?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The same spring, a heavier body: it swings more slowly. The period goes from $1$ s to $2$ s.

**2. What do the words tell me?**

- grows by $1$ s → from $1$ s to $2$ s: it doubles
- same spring → $k$ is the same, it cancels in a ratio
- $3$ kg larger → $m\to m+3$

**3. What do I want, and what is equal to what?**

- I want: $m$.
- **My strategy:** **Compare the two periods.** In the ratio the unknown spring disappears.

**4. Which concept, and why?**

- $T=2\pi\sqrt{\dfrac mk}$: So $T^2\propto m$. Twice the period needs four times the mass.

📖 **Not clear yet? Read:** [Lesson 5: How long is one swing? It does not matter how far](./00-learn.md#5-how-long-is-one-swing-it-does-not-matter-how-far)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Compare the two periods.** In the ratio the unknown spring disappears.

**Step 1.** Ratio of the squares:

$$\underbrace{\left(\dfrac21\right)^2}_{\text{periods}}=\underbrace{\dfrac{m+3}m}_{\text{masses}}$$

**Step 2.** $4m=m+3$, so $m=1$ kg.

**✅ Answer.** $1$ kg

**🔍 Does it make sense?** $1$ kg and $4$ kg: four times the mass, twice the period. ✓

**🩺 Postmortem**

- **Where students slip:** Writing $2=\frac{m+3}m$ without the square: $m=3$.
- **Remember:** Unknown spring: use ratios.

</details>

---

<a id="jm6"></a>
### JM6 · A valley instead of a spring

`JEE Main 2022 · 28 July, Shift 2` · numerical value · ★★☆

![JM6 A valley instead of a spring](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A particle of mass $4$ kg moves along the $x$ axis with the potential energy $U=4(1-\cos4x)$ J. The period of small oscillations is $\dfrac\pi K$ s. Find $K$.

**What it tests:** Where is the hidden spring in $U$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The potential energy has a valley at $x=0$. The particle lies there like a ball in a bowl. A little push, and it rolls to and fro.

**2. What do the words tell me?**

- small oscillations → $x$ is small, so $\sin4x\approx4x$
- $U$ given → the force is the downhill slope of $U$
- $4$ kg → the mass for $\omega=\sqrt{k/m}$

**3. What do I want, and what is equal to what?**

- I want: The period.
- **My strategy:** **Bring the force to the form $F=-kx$.** Slope of $U$ gives $F$; for small $x$ it becomes a straight line.

**4. Which concept, and why?**

- $F=-\dfrac{dU}{dx}$: The force points downhill in the energy picture. The steeper, the stronger.
- $\omega=\sqrt{\dfrac km}$: Stiff spring: fast. Large mass: slow.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything) · [Lesson 6: Energy to and fro](./00-learn.md#6-energy-to-and-fro)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Bring the force to the form $F=-kx$.** Slope of $U$ gives $F$; for small $x$ it becomes a straight line.

**Step 1.** Slope: $\ F=-4\cdot4\sin4x=-16\sin4x$.

**Step 2.** Small $x$:

$$F=-16\cdot\underbrace{4x}_{\text{small angle}}=-\underbrace{64}_{\text{k, the hidden spring}}\thinspace x$$

**Step 3.** $\omega=\sqrt{\dfrac{64}4}=4$ rad/s, $\ T=\dfrac{2\pi}4=\dfrac\pi2$ s.

**✅ Answer.** $K=2$

**🔍 Does it make sense?** For small $x$: $U\approx4\cdot\frac{(4x)^2}2=32x^2=\frac12\cdot64x^2$. The same $k=64$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting one factor $4$: it comes twice, once from the slope and once from $\sin4x\approx4x$.
- **Remember:** Near every valley: $k=$ curvature of $U$ (its second derivative).

</details>

---

<a id="jm7"></a>
### JM7 · Two blocks run apart

`JEE Main 2022 · 26 July, Shift 1` · single correct · ★★☆

![JM7 Two blocks run apart](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

Two blocks of $250$ g each are joined by a spring with $k=2$ N/m on a smooth table. Both get the speed $v$ in **opposite** directions. The greatest extension of the spring is

- **(A)** $\dfrac v{2\sqrt2}$
- **(B)** $\dfrac v2$
- **(C)** $\dfrac v4$
- **(D)** $\dfrac v{\sqrt2}$

**What it tests:** How much moving energy is there, and where does it go?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The blocks run away from each other and stretch the spring. The spring brakes them. At the greatest extension both stand still for a moment.

**2. What do the words tell me?**

- opposite directions, equal masses → the total momentum is zero: the centre of mass stays at rest
- greatest extension → both blocks have stopped: no moving energy left
- smooth → no energy is lost

**3. What do I want, and what is equal to what?**

- I want: The largest extension $x$.
- **My strategy:** **All moving energy of both blocks = energy in the spring.** This is allowed because the centre of mass does not move, so both stop at the same moment.

**4. Which concept, and why?**

- spring energy $\frac12kx^2$: $x$ is the extension of the whole spring.

📖 **Not clear yet? Read:** [Lesson 7: Two springs, one block](./00-learn.md#7-two-springs-one-block) · [Lesson 6: Energy to and fro](./00-learn.md#6-energy-to-and-fro) · [Work and Energy, Lesson 12: Two bodies, one spring: split the energy](../04-work-energy-power/00-learn.md#12-two-bodies-one-spring-split-the-energy)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **All moving energy of both blocks = energy in the spring.** This is allowed because the centre of mass does not move, so both stop at the same moment.

**Step 1.** Energy:

$$\underbrace{2\cdot\tfrac12mv^2}_{\text{both blocks}}=\underbrace{\tfrac12kx^2}_{\text{stretched spring}}\quad\Rightarrow\quad x=v\sqrt{\dfrac{2m}k}$$

**Step 2.** $x=v\sqrt{\dfrac{2\times0.25}2}=v\sqrt{\dfrac14}=\dfrac v2$.

**✅ Answer.** (B) $\dfrac v2$

**🔍 Does it make sense?** More speed or a softer spring: more extension. The formula says so. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the energy of only one block.
- **Remember:** If the blocks had different speeds, first subtract the motion of the centre of mass.

</details>

---

<a id="jm8"></a>
### JM8 · A pendulum on the slope

`JEE Main 2022 · 29 July, Shift 1` · single correct · ★★★

![JM8 A pendulum on the slope](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A simple pendulum of length $L$ hangs from the roof of a car. The car rolls **without friction** down a slope of the angle $\alpha$. The period of the pendulum is

- **(A)** $2\pi\sqrt{\dfrac L{g\cos\alpha}}$
- **(B)** $2\pi\sqrt{\dfrac L{g\sin\alpha}}$
- **(C)** $2\pi\sqrt{\dfrac Lg}$
- **(D)** $2\pi\sqrt{\dfrac L{g\tan\alpha}}$

**What it tests:** What does gravity feel like inside the car?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The car speeds up down the slope, and everything in it too. A passenger does not feel the part of gravity that points down the slope. He feels only the rest.

**2. What do the words tell me?**

- without friction → the car has the acceleration $g\sin\alpha$ down the slope
- hangs from the roof → the pendulum is inside the accelerated car
- period → $2\pi\sqrt{L/g_{eff}}$ with the gravity felt **inside**

**3. What do I want, and what is equal to what?**

- I want: The period, so the felt gravity $g_{eff}$.
- **My strategy:** **Felt gravity = real gravity $-$ acceleration of the car** (as arrows). Split $g$ along the slope and at right angles to it.

**4. Which concept, and why?**

- parts of $g$: Along the slope $g\sin\alpha$, at right angles $g\cos\alpha$.
- $T=2\pi\sqrt{\dfrac L{g_{eff}}}$: The pendulum needs only the gravity it feels.

📖 **Not clear yet? Read:** [Lesson 9: A pendulum in a lift, a bus, on a slope](./00-learn.md#9-a-pendulum-in-a-lift-a-bus-on-a-slope) · [Lesson 8: The pendulum](./00-learn.md#8-the-pendulum)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Felt gravity = real gravity $-$ acceleration of the car** (as arrows). Split $g$ along the slope and at right angles to it.

**Step 1.** Inside the car:

$$\underbrace{g\sin\alpha-g\sin\alpha=0}_{\text{along the slope}}\qquad\underbrace{g\cos\alpha}_{\text{at right angles: remains}}$$

**Step 2.** So $g_{eff}=g\cos\alpha$, and $T=2\pi\sqrt{\dfrac L{g\cos\alpha}}$.

**✅ Answer.** (A) $2\pi\sqrt{\dfrac L{g\cos\alpha}}$

**🔍 Does it make sense?** Flat road ($\alpha=0$): the usual period. Vertical slope ($90^\circ$): free fall, no felt gravity, $T\to\infty$. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $2\pi\sqrt{L/g}$, because "the car is free". Or $g\sin\alpha$: this is exactly the part that vanishes.
- **Remember:** With **friction** so strong that the car does not speed up, the period would be the usual one.

</details>

---

<a id="jm9"></a>
### JM9 · The ring on a nail

`JEE Main 2020 · 5 September, Shift 2` · single correct · ★★★

![JM9 The ring on a nail](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A ring hangs on a nail. Without slipping it can swing (i) in its own plane with the period $T_1$, and (ii) back and forth at right angles to its plane with the period $T_2$. The ratio $\dfrac{T_1}{T_2}$ is

- **(A)** $\dfrac23$
- **(B)** $\dfrac2{\sqrt3}$
- **(C)** $\dfrac{\sqrt2}3$
- **(D)** $\dfrac3{\sqrt2}$

**What it tests:** The same body, two axes: what differs?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The ring swings like a pendulum. Its centre is always at the distance $R$ below the nail. But in the two cases it turns about different axes, so it resists turning differently.

**2. What do the words tell me?**

- ring → about its own axis $mR^2$, about a diameter $\frac12mR^2$
- in its plane → the axis is at right angles to the ring
- back and forth → the axis lies in the plane of the ring and touches it: a tangent

**3. What do I want, and what is equal to what?**

- I want: $T_1:T_2$.
- **My strategy:** Both times: same weight, same distance $R$. **Only the moment of inertia differs.** So the ratio of the periods is the root of the ratio of $I$.

**4. Which concept, and why?**

- $T=2\pi\sqrt{\dfrac I{mgd}}$: Swinging body: $I$ about the nail, $d$ from the nail to the centre of mass.
- parallel axis: $+mR^2$: From the centre to the nail.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything) · [Rotation, Lesson 6: What resists turning?](../05-rotational-motion/00-learn.md#6-what-resists-turning) · [Rotation, Lesson 7: Rings, discs, rods: one idea instead of a table](../05-rotational-motion/00-learn.md#7-rings-discs-rods-one-idea-instead-of-a-table)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** Both times: same weight, same distance $R$. **Only the moment of inertia differs.** So the ratio of the periods is the root of the ratio of $I$.

**Step 1.** (i) $\ I_1=mR^2+mR^2=2mR^2$.

**Step 2.** (ii) $\ I_2=\frac12mR^2+mR^2=\frac32mR^2$.

**Step 3.** Ratio:

$$\dfrac{T_1}{T_2}=\sqrt{\dfrac{\underbrace{2}_{\text{in its plane}}}{\underbrace{3/2}_{\text{back and forth}}}}=\sqrt{\dfrac43}=\dfrac2{\sqrt3}$$

**✅ Answer.** (B) $\dfrac2{\sqrt3}$

**🔍 Does it make sense?** In its plane all of the mass is at the full distance $R$ from the centre: harder to turn, slower. So $T_1\gt T_2$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the parallel axis: then the ratio would be $\sqrt2$.
- **Remember:** Swinging bodies: write $I$ about the **support** first.

</details>

---

<a id="jm10"></a>
### JM10 · A mass lands in the middle

`JEE Main 2022 · 27 July, Shift 1` · numerical value · ★★★

![JM10 A mass lands in the middle](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A mass of $0.9$ kg on a horizontal spring oscillates with the amplitude $A_1$. When it passes the **middle**, a mass of $124$ g is put on it, and both go on together with the amplitude $A_2$. If $\dfrac{A_1}{A_2}=\dfrac\alpha{\alpha-1}$, find $\alpha$.

**What it tests:** What is kept when the mass lands?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The moving block gets a passenger that was at rest. They stick together, so the block must share its momentum and becomes slower. Also the total mass is now larger.

**2. What do the words tell me?**

- put on it, go on together → a sticking collision: energy is **not** kept, momentum is
- at the middle → the spring gives no force there, so it does not disturb the momentum. And the speed is the largest speed $\omega A$
- $124$ g → $900+124=1024=32^2$, and $900=30^2$: made for a root

**3. What do I want, and what is equal to what?**

- I want: $A_1:A_2$.
- **My strategy:** At the middle the speed is $\omega A$. So: **momentum before = momentum after**, with $v=\omega A$ on both sides and a different $\omega$.

**4. Which concept, and why?**

- largest speed $v=\omega A$: In the middle.
- $\omega=\sqrt{\dfrac km}$: Stiff spring: fast. Large mass: slow.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#13-something-changes-on-the-way) · [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#3-fast-in-the-middle-pushed-at-the-ends) · [Work and Energy, Lesson 10: Crash and stick together](../04-work-energy-power/00-learn.md#10-crash-and-stick-together)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** At the middle the speed is $\omega A$. So: **momentum before = momentum after**, with $v=\omega A$ on both sides and a different $\omega$.

**Step 1.** Momentum at the middle:

$$\underbrace{m_1\thinspace \omega_1A_1}_{\text{before}}=\underbrace{m_2\thinspace \omega_2A_2}_{\text{after, with passenger}}$$

**Step 2.** With $\omega=\sqrt{\frac km}$: $\ m\thinspace \omega=\sqrt{km}$. So $\ \sqrt{m_1}\thinspace A_1=\sqrt{m_2}\thinspace A_2$.

**Step 3.** $\dfrac{A_1}{A_2}=\sqrt{\dfrac{1024}{900}}=\dfrac{32}{30}=\dfrac{16}{15}$, so $\alpha=16$.

**✅ Answer.** $\alpha=16$

**🔍 Does it make sense?** The amplitude gets smaller: the sticking costs energy. ✓

**🩺 Postmortem**

- **Where students slip:** Keeping the energy: then $A_1=A_2$. Rubbing until both move together makes heat.
- **Remember:** Mass added in the middle: $A\propto\frac1{\sqrt m}$. Added at the end point (at rest): the amplitude stays.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A spring with two faces

`JEE Advanced 2022 · Paper 2` · numerical value · ★☆☆

![JA1 A spring with two faces](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

On a smooth table a bob of $0.1$ kg is fixed to a spring of natural length $l_0=0.1$ m. Stretched, the spring has $k_1=0.009$ N/m; squeezed, it has $k_2=0.016$ N/m. The bob is released at $l=0.15$ m. The period of the full oscillation is $T=n\pi$ s. Which integer is closest to $n$?

**What it tests:** Cut the motion into two halves.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** On the one side the spring is soft, on the other side it is stiff. The bob swings through both sides again and again.

**2. What do the words tell me?**

- stretched $k_1$, squeezed $k_2$ → two different springs, one for each side
- full oscillation → one half on each side of $l_0$
- released at $0.15$ m → the amplitude. The period does not depend on it: a decoy

**3. What do I want, and what is equal to what?**

- I want: The period $T$.
- **My strategy:** **Period = half a period of spring 1 + half a period of spring 2.** On each side the motion is a normal half swing.

**4. Which concept, and why?**

- half a period: $\pi\sqrt{\dfrac mk}$: From the middle out and back to the middle, whatever the amplitude is.

📖 **Not clear yet? Read:** [Lesson 5: How long is one swing? It does not matter how far](./00-learn.md#5-how-long-is-one-swing-it-does-not-matter-how-far) · [Lesson 7: Two springs, one block](./00-learn.md#7-two-springs-one-block)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Period = half a period of spring 1 + half a period of spring 2.** On each side the motion is a normal half swing.

**Step 1.** Add the halves:

$$T=\underbrace{\pi\sqrt{\dfrac{0.1}{0.009}}}_{\text{stretched side}}+\underbrace{\pi\sqrt{\dfrac{0.1}{0.016}}}_{\text{squeezed side}}=\pi\left(\dfrac{10}3+\dfrac{10}4\right)$$

**Step 2.** $n=3.33+2.5=5.83$. The closest integer is $6$.

**✅ Answer.** $6$

**🔍 Does it make sense?** With only spring 1 we would get $6.7\pi$, with only spring 2 $5\pi$. Our value lies between. ✓

**🩺 Postmortem**

- **Where students slip:** Using a mean value of the two spring constants.
- **Remember:** If the law changes at the middle, add half periods.

</details>

---

<a id="ja2"></a>
### JA2 · The turning pair

`JEE Advanced 2023 · Paper 1` · numerical value · ★☆☆

![JA2 The turning pair](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Two small bodies of $20$ g and $30$ g sit at the ends of a light rod of $10$ cm. The rod hangs horizontally on a thin wire fixed at its **centre of mass**. The wire twists back with the constant $1.2\times10^{-8}$ N m/rad. The angular frequency of small oscillations is $n\times10^{-3}$ rad/s. Find $n$.

**What it tests:** The turning copy of mass and spring.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** We turn the rod a little about the wire and let it go. The twisted wire turns it back, it goes too far, and so on.

**2. What do the words tell me?**

- fixed at the centre of mass → the two distances are not equal: the heavier body is closer
- twist constant $C$ → torque back $=C\times$ angle: this is the "spring constant"
- light rod → only the two bodies count for $I$

**3. What do I want, and what is equal to what?**

- I want: $\omega$.
- **My strategy:** Copy the spring formula: **$k\to C$ and $m\to I$.** So we need $I$ about the centre of mass.

**4. Which concept, and why?**

- $\omega=\sqrt{\dfrac CI}$: The turning version of $\sqrt{k/m}$.
- $I=\dfrac{m_1m_2}{m_1+m_2}\thinspace L^2$: Two bodies about their common centre of mass (reduced mass).

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything) · [Rotation, Lesson 6: What resists turning?](../05-rotational-motion/00-learn.md#6-what-resists-turning)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** Copy the spring formula: **$k\to C$ and $m\to I$.** So we need $I$ about the centre of mass.

**Step 1.** Moment of inertia:

$$I=\underbrace{\dfrac{20\times30}{50}=12\ \mathrm g}_{\text{reduced mass}}\times\underbrace{(0.1\ \mathrm m)^2}_{\text{length squared}}=1.2\times10^{-4}\ \mathrm{kg\thinspace m^2}$$

**Step 2.** $\omega=\sqrt{\dfrac{1.2\times10^{-8}}{1.2\times10^{-4}}}=\sqrt{10^{-4}}=10^{-2}=10\times10^{-3}$ rad/s.

**✅ Answer.** $n=10$

**🔍 Does it make sense?** Directly: distances $6$ cm and $4$ cm. $0.02\cdot0.06^2+0.03\cdot0.04^2=7.2\times10^{-5}+4.8\times10^{-5}=1.2\times10^{-4}$. ✓

**🩺 Postmortem**

- **Where students slip:** Putting the wire at the middle of the rod ($5$ cm each).
- **Remember:** Every oscillation has a "pull back" and a "laziness". $\omega=\sqrt{\text{pull back}/\text{laziness}}$.

</details>

---

<a id="ja3"></a>
### JA3 · Which springs count?

`JEE Advanced 2025 · Paper 2` · single correct · ★★☆

![JA3 Which springs count?](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A uniform rod of length $l$ is hinged at its lower end and held upright by two equal springs. In case 1 one spring is fixed at the **middle** and one at the **top** of the rod; in case 2 **both** are at the middle. For small oscillations (no gravity) the frequencies are $f_1$ and $f_2$. The ratio $\dfrac{f_1}{f_2}$ is

- **(A)** $2$
- **(B)** $\sqrt2$
- **(C)** $\sqrt{\dfrac52}$
- **(D)** $\sqrt{\dfrac25}$

**What it tests:** A spring works better far from the hinge.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The rod tips a little, the springs pull it back. A spring at the top is stretched more and also has a longer arm than one in the middle.

**2. What do the words tell me?**

- hinged at the lower end → the rod turns: we need torques, not forces
- small → at the distance $r$ the spring is stretched by $r\theta$
- no gravity → only the springs turn it back

**3. What do I want, and what is equal to what?**

- I want: $f_1:f_2$.
- **My strategy:** The rod is the same, so $I$ is the same. **Only the torque back per angle differs.** Find for each spring what it gives, then compare.

**4. Which concept, and why?**

- torque of a spring at the distance $r$: $\ kr\theta\cdot r=kr^2\theta$: The distance counts twice: once for the stretch, once for the arm.
- $\omega=\sqrt{\dfrac{\text{torque per angle}}I}$: Turning version of $\sqrt{k/m}$.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything) · [Lesson 7: Two springs, one block](./00-learn.md#7-two-springs-one-block)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** The rod is the same, so $I$ is the same. **Only the torque back per angle differs.** Find for each spring what it gives, then compare.

**Step 1.** A spring in the middle gives $\dfrac{kl^2}4$, a spring at the top $kl^2$.

**Step 2.** Compare:

$$\left(\dfrac{f_1}{f_2}\right)^2=\dfrac{\underbrace{\tfrac14+1}_{\text{middle and top}}}{\underbrace{\tfrac14+\tfrac14}_{\text{both in the middle}}}=\dfrac52$$

**Step 3.** $\dfrac{f_1}{f_2}=\sqrt{\dfrac52}$.

**✅ Answer.** (C) $\sqrt{\dfrac52}$

**🔍 Does it make sense?** The top spring makes the system stiffer, so $f_1\gt f_2$. ✓

**🩺 Postmortem**

- **Where students slip:** Counting the distance only once: this gives $\frac{3/2}1$.
- **Remember:** Springs on a turning rod count with $r^2$, like masses in $I$.

</details>

---

<a id="ja4"></a>
### JA4 · The bounce at the wall

`JEE Advanced 2013 · Paper 2` · one or more correct · ★★☆

![JA4 The bounce at the wall](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A particle of mass $m$ is fixed to a spring $k$ on a smooth table. At $t=0$ it leaves the middle position with the speed $u_0$. When its speed is $0.5u_0$, it hits a rigid wall **elastically**. Which are correct?

- **(A)** When it returns to the middle, its speed is $u_0$.
- **(B)** It passes the middle for the first time at $t=\pi\sqrt{\frac mk}$.
- **(C)** The greatest squeeze of the spring is at $t=\frac{4\pi}3\sqrt{\frac mk}$.
- **(D)** It passes the middle for the second time at $t=\frac{5\pi}3\sqrt{\frac mk}$.

**What it tests:** A mirror in the middle of an oscillation.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The particle swings out, but before it reaches its end point there is a wall. It bounces off with the same speed and goes back the way it came.

**2. What do the words tell me?**

- elastically, rigid wall → the speed keeps its size and only turns round
- speed $0.5u_0$ → this tells where on the circle it is: $\cos\theta=\frac12$
- leaves the middle → $x=A\sin\omega t$, $v=u_0\cos\omega t$

**3. What do I want, and what is equal to what?**

- I want: Speed at the return, and three times.
- **My strategy:** Think of the circle: **the wall cuts out a piece.** Find the angle to the wall; the way back takes the same time.

**4. Which concept, and why?**

- $v=u_0\cos\omega t$: Fastest in the middle.
- $\omega=\sqrt{\dfrac km}$: So the time is $t=\theta\sqrt{\dfrac mk}$.

📖 **Not clear yet? Read:** [Lesson 2: The circle behind it](./00-learn.md#2-the-circle-behind-it) · [Lesson 13: Something changes on the way](./00-learn.md#13-something-changes-on-the-way)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** Think of the circle: **the wall cuts out a piece.** Find the angle to the wall; the way back takes the same time.

**Step 1.** Energy is kept, so back in the middle the speed is $u_0$ again. **(A) true.**

**Step 2.** To the wall: $\ \cos\theta=\frac12$, $\theta=\frac\pi3$.

**Step 3.** Back in the middle:

$$\underbrace{\dfrac\pi3}_{\text{to the wall}}+\underbrace{\dfrac\pi3}_{\text{and back}}=\dfrac{2\pi}3$$

not $\pi$. **(B) false.**

**Step 4.** Greatest squeeze: a quarter period later, $\ \frac{2\pi}3+\frac\pi2=\frac{7\pi}6$, not $\frac{4\pi}3$. **(C) false.**

**Step 5.** Second time in the middle: half a period after the first, $\ \frac{2\pi}3+\pi=\frac{5\pi}3$. **(D) true.**

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** With the wall everything on this side is shorter: $\frac{2\pi}3$ instead of $\pi$. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking that half the speed is half the way. At $\theta=60^\circ$ it is already at $0.87A$.
- **Remember:** Walls in oscillations: keep the circle, cut out the forbidden angle.

</details>

---

<a id="ja5"></a>
### JA5 · Two pictures of motion

`JEE Advanced 2015 · Paper 1` · one or more correct · ★★★

![JA5 Two pictures of motion](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

Two oscillators of equal mass have the angular frequencies $\omega_1$, $\omega_2$ and the energies $E_1$, $E_2$. The pictures show momentum $p$ against position $x$: for the first an ellipse with the half axes $a$ (along $x$) and $b$ (along $p$), for the second a circle of radius $R$. If $\dfrac ab=n^2$ and $\dfrac aR=n$, which are correct?

- **(A)** $E_1\omega_1=E_2\omega_2$
- **(B)** $\dfrac{\omega_2}{\omega_1}=n^2$
- **(C)** $\omega_1\omega_2=n^2$
- **(D)** $\dfrac{E_1}{\omega_1}=\dfrac{E_2}{\omega_2}$

**What it tests:** Read amplitude and largest momentum from a picture.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** While a body oscillates, its position and momentum go round a closed curve. The curve cuts the $x$ axis at the amplitude and the $p$ axis at the largest momentum.

**2. What do the words tell me?**

- half axis along $x$ → the amplitude $A$
- half axis along $p$ → the largest momentum $m\omega A$
- $\frac ab=n^2$, $\frac aR=n$ → so $b=\frac a{n^2}$ and $R=\frac an$: express all with $a$ and $n$

**3. What do I want, and what is equal to what?**

- I want: Relations between $\omega_1,\omega_2$ and $E_1,E_2$.
- **My strategy:** **Height of the curve : width of the curve $=m\omega$.** This gives both frequencies. The energy comes from the largest momentum.

**4. Which concept, and why?**

- $p_{max}=m\omega A$: Largest momentum $=$ mass $\times$ largest speed.
- $E=\dfrac{p_{max}^2}{2m}$: In the middle all energy is moving energy.

📖 **Not clear yet? Read:** [Lesson 2: The circle behind it](./00-learn.md#2-the-circle-behind-it) · [Lesson 6: Energy to and fro](./00-learn.md#6-energy-to-and-fro)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Height of the curve : width of the curve $=m\omega$.** This gives both frequencies. The energy comes from the largest momentum.

**Step 1.** Frequencies:

$$m\omega_1=\underbrace{\dfrac ba=\dfrac1{n^2}}_{\text{ellipse}}\qquad m\omega_2=\underbrace{\dfrac RR=1}_{\text{circle}}\quad\Rightarrow\quad\dfrac{\omega_2}{\omega_1}=n^2$$

**(B) true**, (C) false.

**Step 2.** Energy over frequency: $\ \dfrac E\omega=\dfrac{p_{max}^2}{2m\omega}=\dfrac{p_{max}A}2$: half height times half width.

**Step 3.** First: $\ \dfrac{ab}2=\dfrac{a^2}{2n^2}$. Second: $\ \dfrac{R^2}2=\dfrac{a^2}{2n^2}$. Equal. **(D) true**, (A) false.

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** $\frac E\omega$ is the area of the curve divided by $2\pi$. Ellipse and circle have the same area here. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the height as the speed. It is the momentum, so $m$ belongs to it.
- **Remember:** In the $x$-$p$ picture: width $=A$, height $=m\omega A$, area $=2\pi\dfrac E\omega$.

</details>

---

<a id="ja6"></a>
### JA6 · Added in the middle or at the end

`JEE Advanced 2016 · Paper 2` · one or more correct · ★★☆

![JA6 Added in the middle or at the end](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A block of mass $M$ on a spring (constant $k$) oscillates on a smooth table with the amplitude $A$ about $x_0$. A mass $m$ ($\lt M$) is put on it softly and sticks: (i) when the block is at $x_0$, (ii) when it is at $x_0+A$. Which are correct?

- **(A)** In (i) the amplitude changes by the factor $\sqrt{\frac M{m+M}}$, in (ii) it stays the same.
- **(B)** The final period is the same in both cases.
- **(C)** The total energy decreases in both cases.
- **(D)** The speed at $x_0$ decreases in both cases.

**What it tests:** The same act at two different moments.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** In case (i) the block is at full speed when it gets the passenger. In case (ii) it stands still for a moment. This makes the difference.

**2. What do the words tell me?**

- sticks, put softly → the passenger has no horizontal speed: a sticking collision
- at $x_0$ → largest speed. Momentum is shared, energy is lost
- at $x_0+A$ → speed zero: nothing to share. The position stays the end point

**3. What do I want, and what is equal to what?**

- I want: Amplitude, period, energy and speed in both cases.
- **My strategy:** For each case ask: **what is kept at the moment of the act?** (i) momentum, (ii) the position with zero speed.

**4. Which concept, and why?**

- $v_{max}=\omega A$, $\ \omega=\sqrt{\dfrac kM}$: Largest speed in the middle.
- $E=\frac12kA^2$: The energy depends only on $k$ and the amplitude.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#13-something-changes-on-the-way) · [Lesson 6: Energy to and fro](./00-learn.md#6-energy-to-and-fro)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** For each case ask: **what is kept at the moment of the act?** (i) momentum, (ii) the position with zero speed.

**Step 1.** Case (i), momentum:

$$\underbrace{M\omega A}_{\text{before}}=\underbrace{(M+m)\thinspace \omega'A'}_{\text{after}}\quad\Rightarrow\quad A'=A\sqrt{\dfrac M{M+m}}$$

**Step 2.** Case (ii): at rest at the end point, so the amplitude stays $A$. **(A) true.**

**Step 3.** Period: in both cases $2\pi\sqrt{\frac{M+m}k}$. **(B) true.**

**Step 4.** Energy $\frac12kA^2$: smaller in (i), unchanged in (ii). **(C) false.**

**Step 5.** Speed at $x_0$: (i) shared momentum, smaller. (ii) same energy but more mass, smaller. **(D) true.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** In (ii) no energy is lost, because the block stands still when it gets the passenger: nothing rubs. ✓

**🩺 Postmortem**

- **Where students slip:** Saying "energy is always lost". In (ii) there is no speed to lose.
- **Remember:** Changes in the middle change the amplitude. Changes at the end point do not.

</details>

---

<a id="ja7"></a>
### JA7 · The third particle

`JEE Advanced 2024 · Paper 2 (paragraph)` · paragraph, two questions · ★★★

![JA7 The third particle](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

Particles 1 (right) and 2 (left), each of mass $m$, are joined by a light spring on a smooth table. Their centre of mass rests, and they oscillate: particle 1 with $+a\sin\omega t$, particle 2 with $-a\sin\omega t$ about their rest places. Particle 3 (mass $m$) comes from the left with $u_0=\dfrac{a\omega}2$ and hits particle 2 **elastically** at the time $t_0$. After that 1 and 2 have the centre of mass speed $v_{cm}$ and the amplitude $b$. **(i)** $t_0=0$: find $\dfrac{v_{cm}}{a\omega}$. **(ii)** $t_0=\dfrac\pi{2\omega}$: find $\dfrac{4b^2}{a^2}$.

**What it tests:** Equal masses, elastic hit: a known trick.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Particle 3 comes and hits particle 2. Equal masses exchange their velocities in an elastic hit. Particle 1 notices nothing at this moment, it is only joined by the spring.

**2. What do the words tell me?**

- elastically, equal masses → 2 and 3 **swap** velocities. Then 2 has $\frac{a\omega}2$ to the right
- $t_0=0$ → both particles are at their rest places, with full speed $a\omega$
- $t_0=\frac\pi{2\omega}$ → both are at their end points, at rest. The spring is stretched

**3. What do I want, and what is equal to what?**

- I want: (i) $v_{cm}$. (ii) The new amplitude $b$.
- **My strategy:** **Just after the hit:** write the velocities of 1 and 2. Their mean value is $v_{cm}$. What is left (velocity minus $v_{cm}$) belongs to the oscillation.

**4. Which concept, and why?**

- $v_{cm}=\dfrac{v_1+v_2}2$: Equal masses.
- $b^2=x^2+\dfrac{v^2}{\omega^2}$: Amplitude from position $x$ and velocity $v$, both measured from the centre of mass.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#13-something-changes-on-the-way) · [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#3-fast-in-the-middle-pushed-at-the-ends) · [Work and Energy, Lesson 11: Bounce: ride with the centre of mass](../04-work-energy-power/00-learn.md#11-bounce-ride-with-the-centre-of-mass) · [Work and Energy, Lesson 12: Two bodies, one spring: split the energy](../04-work-energy-power/00-learn.md#12-two-bodies-one-spring-split-the-energy)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Just after the hit:** write the velocities of 1 and 2. Their mean value is $v_{cm}$. What is left (velocity minus $v_{cm}$) belongs to the oscillation.

**Step 1.** (i) At $t_0=0$: $v_1=+a\omega$.

$$v_{cm}=\tfrac12\Big(\underbrace{a\omega}_{\text{particle 1}}+\underbrace{\tfrac{a\omega}2}_{\text{particle 2, swapped}}\Big)=\tfrac34a\omega$$

**Step 2.** (ii) At $t_0=\frac\pi{2\omega}$: $v_1=0$, $v_2=\frac{a\omega}2$, so $v_{cm}=\frac{a\omega}4$.

**Step 3.** Seen from the centre of mass: particle 1 has the position $a$ and the velocity $-\frac{a\omega}4$.

**Step 4.** Amplitude:

$$b^2=\underbrace{a^2}_{\text{position}}+\underbrace{\left(\tfrac a4\right)^2}_{\text{velocity}}=\tfrac{17}{16}a^2\quad\Rightarrow\quad\dfrac{4b^2}{a^2}=4.25$$

**✅ Answer.** (i) $0.75$; (ii) $4.25$

**🔍 Does it make sense?** In (ii) the oscillation gets a little stronger ($b=1.03a$), and the pair also moves away. ✓

**🩺 Postmortem**

- **Where students slip:** In (ii) using the whole $\frac{a\omega}2$ for the oscillation. A part goes into the motion of the centre of mass.
- **Remember:** Hit on one of two joined bodies: first the hit alone, then split into "together" and "against each other".

</details>

---

<a id="ja8"></a>
### JA8 · A disc in a ring

`JEE Advanced 2025 · Paper 1` · single correct · ★★★

![JA8 A disc in a ring](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A disc (mass $m$, radius $r$) rolls without slipping inside a fixed ring of radius $R\gt r$. Its centre is joined to a spring $k$ that runs along the ring. In balance the disc is at the lowest point. For small oscillations of its centre, $\omega$ is

- **(A)** $\sqrt{\dfrac23\left(\dfrac g{R-r}+\dfrac km\right)}$
- **(B)** $\sqrt{\dfrac{2g}{3(R-r)}+\dfrac km}$
- **(C)** $\sqrt{\dfrac16\left(\dfrac g{R-r}+\dfrac km\right)}$
- **(D)** $\sqrt{\dfrac14\left(\dfrac g{R-r}+\dfrac km\right)}$

**What it tests:** Two pull-backs and one hidden extra mass.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The disc rolls to and fro at the bottom of the ring. Gravity pulls it back like a pendulum, the spring pulls it back too. Because it rolls, it must also turn.

**2. What do the words tell me?**

- rolls without slipping → moving **and** turning: energy $\frac34mv^2$
- inside the ring → its centre runs on a circle of the radius $R-r$: like a pendulum of this length
- spring along the ring → stretched by the way $s$ of the centre

**3. What do I want, and what is equal to what?**

- I want: $\omega$.
- **My strategy:** Use energy with the way $s$ of the centre: **write everything as $\frac12m_{eff}v^2$ and $\frac12k_{eff}s^2$.** Then $\omega=\sqrt{k_{eff}/m_{eff}}$.

**4. Which concept, and why?**

- $m_{eff}=\frac32m$: From $\frac34mv^2=\frac12\cdot\frac32mv^2$. The turning acts like half a mass more.
- gravity: $\dfrac{mg}{R-r}$: As for a pendulum of the length $R-r$: pull back $mg\dfrac s{R-r}$.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything) · [Lesson 8: The pendulum](./00-learn.md#8-the-pendulum) · [Rotation, Lesson 10: Rolling is moving plus turning](../05-rotational-motion/00-learn.md#10-rolling-is-moving-plus-turning)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** Use energy with the way $s$ of the centre: **write everything as $\frac12m_{eff}v^2$ and $\frac12k_{eff}s^2$.** Then $\omega=\sqrt{k_{eff}/m_{eff}}$.

**Step 1.** Pull back for the way $s$:

$$k_{eff}=\underbrace{\dfrac{mg}{R-r}}_{\text{gravity, like a pendulum}}+\underbrace{k}_{\text{spring}}$$

**Step 2.** Divide by $m_{eff}=\frac32m$:

$$\omega^2=\dfrac{k_{eff}}{\frac32m}=\dfrac23\left(\dfrac g{R-r}+\dfrac km\right)$$

**✅ Answer.** (A) $\sqrt{\dfrac23\left(\dfrac g{R-r}+\dfrac km\right)}$

**🔍 Does it make sense?** Without rolling (smooth ring) the factor would be $1$. Rolling makes it slower: $\frac23\lt1$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the turning. Or using $R$ instead of $R-r$ for the path of the centre.
- **Remember:** Rolling disc: replace $m$ by $\frac32m$. Rolling ball: $\frac75m$.

</details>

---

<a id="ja9"></a>
### JA9 · A rod in two liquids

`JEE Advanced 2026 · Paper 1` · numerical value · ★★★

![JA9 A rod in two liquids](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A tank holds two liquids that do not mix: density $6\rho$ up to the height $\dfrac L2$, above it $2\rho$. A thin rod (density $\rho$, length $L$) is completely under the surface and hinged at the **bottom**. A little pushed aside, it oscillates with the period $\dfrac{2\pi}n\sqrt{\dfrac Lg}$. Find $n$. (No friction, only the buoyancy counts.)

**What it tests:** A pendulum that stands on its head.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The rod is lighter than both liquids, so they push it up. It stands upright like a balloon on a string. Pushed aside, the buoyancy brings it back.

**2. What do the words tell me?**

- density $\rho$, liquids $6\rho$ and $2\rho$ → each half gets a different push up
- hinged at the bottom → torque about the bottom, $I=\frac13ML^2$
- a little → arm of each force $=$ height of its point $\times\theta$

**3. What do I want, and what is equal to what?**

- I want: $n$, so $\omega=n\sqrt{\frac gL}$.
- **My strategy:** Torque about the hinge: **buoyancy of the lower half + buoyancy of the upper half $-$ weight.** Each force acts in the middle of its part.

**4. Which concept, and why?**

- buoyancy $=$ density of the liquid $\times g\times$ volume: With $M$ as the mass of the rod: lower half $6\cdot\frac M2g=3Mg$, upper half $2\cdot\frac M2g=Mg$.
- heights of the points: Lower half $\frac L4$, upper half $\frac{3L}4$, weight $\frac L2$.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** Torque about the hinge: **buoyancy of the lower half + buoyancy of the upper half $-$ weight.** Each force acts in the middle of its part.

**Step 1.** Torque back per angle:

$$\underbrace{3Mg\cdot\tfrac L4}_{\text{lower liquid}}+\underbrace{Mg\cdot\tfrac{3L}4}_{\text{upper liquid}}-\underbrace{Mg\cdot\tfrac L2}_{\text{weight}}=MgL$$

**Step 2.** $\omega^2=\dfrac{MgL}{\frac13ML^2}=\dfrac{3g}L$.

**Step 3.** So $n=\sqrt3\approx1.73$.

**✅ Answer.** $n\approx1.73$

**🔍 Does it make sense?** The result is positive: the rod really stands upright. With liquids lighter than the rod it would tip over. ✓

**🩺 Postmortem**

- **Where students slip:** Putting the whole buoyancy at the middle of the rod. The two halves have different densities.
- **Remember:** Upside-down pendulum: the same method, only the signs change.

</details>

---

<a id="ja10"></a>
### JA10 · Glued or free disc

`IIT-JEE 2011 · Paper 1` · one or more correct · ★★☆

![JA10 Glued or free disc](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A metal rod (length $L$, mass $m$) is hinged at one end. A thin disc (mass $M$, radius $R\lt L$) is fixed with its centre at the free end. Case $A$: the disc is **glued** to the rod. Case $B$: the disc can **turn freely** about its centre. Both swing in a vertical plane from the same displaced position. Which are correct?

- **(A)** Restoring torque in case $A$ $=$ restoring torque in case $B$
- **(B)** Restoring torque in case $A$ $\lt$ restoring torque in case $B$
- **(C)** Angular frequency for case $A$ $\gt$ angular frequency for case $B$
- **(D)** Angular frequency for case $A$ $\lt$ angular frequency for case $B$

**What it tests:** Does the disc have to turn with the rod?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The rod with the disc swings like a clock pendulum. If the disc is glued, it must turn together with the rod. If it is free, it only moves along and never turns.

**2. What do the words tell me?**

- glued → the disc turns with the rod: extra $\frac12MR^2$ in $I$
- turns freely → no torque on the disc about its centre: it does not turn, it only moves
- same displaced position → the same weights with the same arms

**3. What do I want, and what is equal to what?**

- I want: Compare the torques and the frequencies.
- **My strategy:** Two questions: **Is the torque back the same? Is the moment of inertia the same?** The first is about weights, the second about turning.

**4. Which concept, and why?**

- $\omega=\sqrt{\dfrac{\text{torque per angle}}I}$: More $I$, slower.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#10-find-the-period-of-anything) · [Lesson 8: The pendulum](./00-learn.md#8-the-pendulum) · [Rotation, Lesson 6: What resists turning?](../05-rotational-motion/00-learn.md#6-what-resists-turning)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** Two questions: **Is the torque back the same? Is the moment of inertia the same?** The first is about weights, the second about turning.

**Step 1.** Torque: $\ \left(mg\frac L2+MgL\right)\sin\theta$ in both cases. The disc being free changes nothing. **(A) true**, (B) false.

**Step 2.** Moment of inertia:

$$I_A=\underbrace{\tfrac13mL^2+ML^2}_{\text{rod and moving disc}}+\underbrace{\tfrac12MR^2}_{\text{disc turns too}}\qquad I_B=\underbrace{\tfrac13mL^2+ML^2}_{\text{disc only moves}}$$

**Step 3.** $I_A\gt I_B$, so $\omega_A\lt\omega_B$. **(D) true**, (C) false.

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** In case $A$ a part of the energy goes into turning the disc, so it swings more slowly. ✓

**🩺 Postmortem**

- **Where students slip:** "The torque is smaller, because the disc is loose." The weight of the disc pulls just as before.
- **Remember:** A freely pivoted body counts as a point mass.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Simple Harmonic Motion, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2013 Paper 2, 2015 Paper 1, 2016 Paper 2, 2022 Paper 2, 2023 Paper 1, 2024 Paper 2, 2025 Paper 1 and 2, 2026 Paper 1; one question from IIT-JEE 2011 Paper 1. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. JA3, JA8 and JA9 also agree with the official keys of 2025 and 2026. For the years before 2025 the official papers print no answers; there we rely on our own calculation. The questions of 2011 to 2016 are retold from well-known collections, not from the paper itself.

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
