# Kinematics — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Half the way, half the time · [JM2](#jm2) Drops from a tap · [JM3](#jm3) The middle of the train · [JM4](#jm4) Time as a function of the way · [JM5](#jm5) Speed up, then brake · [JM6](#jm6) Two marks on the way down · [JM7](#jm7) Twice at the same height · [JM8](#jm8) From 60 to 45 degrees · [JM9](#jm9) Hit the jet · [JM10](#jm10) Down the stairs

**🟥 JEE Advanced** — [JA1](#ja1) Block on a film of oil · [JA2](#ja2) Two arrows, one turns · [JA3](#ja3) Weaker gravity on the way down · [JA4](#ja4) Position given as a vector · [JA5](#ja5) Catch the ball in the train · [JA6](#ja6) Two planes, just escaped · [JA7](#ja7) It breaks at the top · [JA8](#ja8) Through a thick medium · [JA9](#ja9) A ball that keeps bouncing · [JA10](#ja10) A growing ball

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
| average speed | whole distance $:$ whole time |
| time not given | $v^2=u^2+2as$ |
| from rest, equal times | ways $1:3:5:7$, total $1:4:9:16$ |
| projectile, any question | horizontal speed stays, vertical alone |
| same height twice | symmetry: the top is in the middle |
| seen from | subtract the velocity of the observer |
| acceleration changes | integrate: $a\to v\to x$ |
| breaks in flight | momentum at that point, then two flights |

Ask first: **is the acceleration steady?** Yes: the three equations. No: integrate or use the graph. Two directions: treat each one alone.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Half the way, half the time

`JEE Main 2024 · 9 April, Shift 1` · single correct · ★☆☆

![JM1 Half the way, half the time](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A particle covers **half of the distance** with $6$ m/s. The other half it covers in two equal **times** with $9$ m/s and $15$ m/s. The average speed for the whole way is

- **(A)** $9.2$ m/s
- **(B)** $8.8$ m/s
- **(C)** $10$ m/s
- **(D)** $8$ m/s

**What it tests:** When may we take the simple mean?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The way has two equal parts. In the second part the particle moves first slower, then faster, for equal times.

**2. What do the words tell me?**

- two equal times → here the simple mean is right: $\frac{9+15}2$
- two equal distances → here it is not: on the slow half it spends more time
- average speed → whole distance $:$ whole time

**3. What do I want, and what is equal to what?**

- I want: The average speed.
- **My strategy:** First the mean of the second half. Then **whole distance / whole time**, with half a distance as the unit.

**4. Which concept, and why?**

- mean speed $=\dfrac{\text{distance}}{\text{time}}$: Always start from this.

📖 **Not clear yet? Read:** [Lesson 1: How far did you go, and where are you now?](./00-learn.md#1-how-far-did-you-go-and-where-are-you-now)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** First the mean of the second half. Then **whole distance / whole time**, with half a distance as the unit.

**Step 1.** Second half: $\dfrac{9+15}2=12$ m/s.

**Step 2.** Each half is one unit long:

$$v=\dfrac{\underbrace{2}_{\text{two halves}}}{\underbrace{\frac16+\frac1{12}}_{\text{times for each half}}}=\dfrac2{3/12}=8\ \mathrm{m/s}$$

**✅ Answer.** (D) $8$ m/s

**🔍 Does it make sense?** Nearer to $6$ than to $12$, because the slow half takes longer. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $\frac{6+12}2=9$.
- **Remember:** Equal times: simple mean. Equal distances: $\dfrac{2v_1v_2}{v_1+v_2}$.

</details>

---

<a id="jm2"></a>
### JM2 · Drops from a tap

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★☆☆

![JM2 Drops from a tap](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

Water drops fall from a tap at equal time intervals to the floor $5$ m below. The first drop hits the floor just when the **sixth** drop begins to fall. How high above the floor is the fourth drop at this moment? ($g=10\ \mathrm{m/s^2}$)

- **(A)** $3.8$ m
- **(B)** $4.0$ m
- **(C)** $4.2$ m
- **(D)** $2.5$ m

**What it tests:** Count intervals, not drops.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** At one moment several drops hang in the air, like a photo of one falling drop at different times. The later a drop started, the less it has fallen.

**2. What do the words tell me?**

- $5$ m → a full fall takes $1$ s
- sixth begins when the first lands → $5$ intervals in $1$ s: $0.2$ s each
- fourth drop → it started $2$ intervals before the sixth

**3. What do I want, and what is equal to what?**

- I want: The height of drop 4.
- **My strategy:** **How long has drop 4 been falling?** Then its way, then the height.

**4. Which concept, and why?**

- $s=\frac12gt^2$: Falling from rest.

📖 **Not clear yet? Read:** [Lesson 6: Up and down again: free fall](./00-learn.md#6-up-and-down-again-free-fall)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **How long has drop 4 been falling?** Then its way, then the height.

**Step 1.** Drop 4 has fallen for $2\times0.2=0.4$ s.

**Step 2.** Height:

$$h=\underbrace{5}_{\text{height of the tap}}-\underbrace{\tfrac12\cdot10\cdot0.4^2=0.8}_{\text{fallen so far}}=4.2\ \mathrm m$$

**✅ Answer.** (C) $4.2$ m

**🔍 Does it make sense?** The drops $6,5,4,3,2,1$ have fallen $0,0.2,0.8,1.8,3.2,5$ m: farther and farther apart. ✓

**🩺 Postmortem**

- **Where students slip:** Counting six intervals for six drops.
- **Remember:** From rest: ways after equal times go like $1:4:9:16:25$.

</details>

---

<a id="jm3"></a>
### JM3 · The middle of the train

`JEE Main 2021 · 25 February, Shift 1` · single correct · ★☆☆

![JM3 The middle of the train](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A train moves with steady acceleration. Its engine passes a signal with the speed $u$, its last carriage with the speed $v$. With which speed does the **middle** of the train pass the signal?

- **(A)** $\dfrac{u+v}2$
- **(B)** $\sqrt{\dfrac{v^2-u^2}2}$
- **(C)** $\dfrac{v-u}2$
- **(D)** $\sqrt{\dfrac{u^2+v^2}2}$

**What it tests:** Middle of the way is not middle of the time.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The train gets faster while it passes the signal. The first half passes slowly and takes longer, the second half passes faster.

**2. What do the words tell me?**

- steady acceleration → the three equations hold
- middle of the **train** → half of the length: a half **way**
- no time given → use $v^2=u^2+2as$

**3. What do I want, and what is equal to what?**

- I want: The speed $w$ at half of the length.
- **My strategy:** **Equal ways give equal gains of $v^2$.** So $w^2$ lies exactly in the middle of $u^2$ and $v^2$.

**4. Which concept, and why?**

- $v^2=u^2+2as$: Steady acceleration, when the time is not asked.

📖 **Not clear yet? Read:** [Lesson 5: The three equations, made from one picture](./00-learn.md#5-the-three-equations-made-from-one-picture)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Equal ways give equal gains of $v^2$.** So $w^2$ lies exactly in the middle of $u^2$ and $v^2$.

**Step 1.** Both halves gain the same:

$$\underbrace{w^2-u^2}_{\text{first half}}=\underbrace{v^2-w^2}_{\text{second half}}\quad\Rightarrow\quad w^2=\dfrac{u^2+v^2}2$$

**Step 2.** $w=\sqrt{\dfrac{u^2+v^2}2}$.

**✅ Answer.** (D) $\sqrt{\dfrac{u^2+v^2}2}$

**🔍 Does it make sense?** Test $u=0$, $v=10$: $w=7.1$, more than $5$. At half the way it already has more than half the speed. ✓

**🩺 Postmortem**

- **Where students slip:** Answering $\frac{u+v}2$. This is the speed at half the **time**.
- **Remember:** Half time: mean of $v$. Half way: mean of $v^2$.

</details>

---

<a id="jm4"></a>
### JM4 · Time as a function of the way

`JEE Main 2024 · 31 January, Shift 1` · single correct · ★★☆

![JM4 Time as a function of the way](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

For a moving body $t=\alpha x^2+\beta x$ with constants $\alpha$, $\beta$. The relation between acceleration $a$ and velocity $v$ is

- **(A)** $a=-5\alpha v^5$
- **(B)** $a=-3\alpha v^2$
- **(C)** $a=-2\alpha v^3$
- **(D)** $a=-4\alpha v^4$

**What it tests:** Turn the usual order round.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Usually the way is given for every time. Here it is the other way round: for each place we know when the body is there.

**2. What do the words tell me?**

- $t$ given with $x$ → differentiate by $x$: this gives $\frac{dt}{dx}=\frac1v$
- acceleration with velocity → at the end $x$ must be gone

**3. What do I want, and what is equal to what?**

- I want: $a$, written with $v$.
- **My strategy:** First **$\dfrac1v=\dfrac{dt}{dx}$**. Then differentiate once more, by the time.

**4. Which concept, and why?**

- $a=\dfrac{dv}{dt}$: By the chain rule also $a=v\dfrac{dv}{dx}$.

📖 **Not clear yet? Read:** [Lesson 11: When the acceleration changes](./00-learn.md#11-when-the-acceleration-changes) · [Lesson 2: How fast, right now?](./00-learn.md#2-how-fast-right-now)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** First **$\dfrac1v=\dfrac{dt}{dx}$**. Then differentiate once more, by the time.

**Step 1.** $\dfrac1v=2\alpha x+\beta$.

**Step 2.** Differentiate both sides by $t$:

$$\underbrace{-\dfrac1{v^2}\cdot a}_{\text{left side}}=\underbrace{2\alpha\cdot v}_{\text{right side}}\quad\Rightarrow\quad a=-2\alpha v^3$$

**✅ Answer.** (C) $a=-2\alpha v^3$

**🔍 Does it make sense?** For $\alpha\gt0$ the times between equal ways get longer: it slows down, so minus is right. ✓

**🩺 Postmortem**

- **Where students slip:** Solving for $x$ with the quadratic formula. It works, but it is long.
- **Remember:** $t(x)$ given: start with $\dfrac1v=\dfrac{dt}{dx}$.

</details>

---

<a id="jm5"></a>
### JM5 · Speed up, then brake

`JEE Main 2021 · 17 March, Shift 1` · single correct · ★★☆

![JM5 Speed up, then brake](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A car speeds up from rest with $\alpha$ and then brakes with $\beta$ until it stands. The whole time is $t$. The whole distance is

- **(A)** $\dfrac{4\alpha\beta}{\alpha+\beta}t^2$
- **(B)** $\dfrac{2\alpha\beta}{\alpha+\beta}t^2$
- **(C)** $\dfrac{\alpha\beta}{2(\alpha+\beta)}t^2$
- **(D)** $\dfrac{\alpha\beta}{4(\alpha+\beta)}t^2$

**What it tests:** A triangle tells everything.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The speed grows evenly to a highest value and then falls evenly to zero. In the picture of speed against time this is a triangle.

**2. What do the words tell me?**

- from rest, until it stands → the triangle starts and ends on the time axis
- $\alpha$ and $\beta$ → the slopes of the two sides
- whole time $t$ → the base of the triangle

**3. What do I want, and what is equal to what?**

- I want: The area of the triangle.
- **My strategy:** First the **height** $v$ (top speed) from the two times. Then **area = $\frac12\times$ base $\times$ height**.

**4. Which concept, and why?**

- time to reach $v$: $\dfrac v\alpha$, to stop: $\dfrac v\beta$: Speed divided by its change per second.

📖 **Not clear yet? Read:** [Lesson 4: Reading motion from a graph](./00-learn.md#4-reading-motion-from-a-graph) · [Lesson 5: The three equations, made from one picture](./00-learn.md#5-the-three-equations-made-from-one-picture)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** First the **height** $v$ (top speed) from the two times. Then **area = $\frac12\times$ base $\times$ height**.

**Step 1.** Times add up:

$$\underbrace{\dfrac v\alpha}_{\text{speeding up}}+\underbrace{\dfrac v\beta}_{\text{braking}}=t\quad\Rightarrow\quad v=\dfrac{\alpha\beta}{\alpha+\beta}\thinspace t$$

**Step 2.** Distance: $\ \dfrac12\thinspace t\thinspace v=\dfrac{\alpha\beta}{2(\alpha+\beta)}\thinspace t^2$.

**✅ Answer.** (C) $\dfrac{\alpha\beta}{2(\alpha+\beta)}t^2$

**🔍 Does it make sense?** For $\alpha=\beta$: $\frac\alpha4t^2$, the same as twice $\frac12\alpha\left(\frac t2\right)^2$. ✓

**🩺 Postmortem**

- **Where students slip:** Writing three equations for each part. The triangle needs one line.
- **Remember:** Start and stop at rest: $v_{max}=\dfrac{\alpha\beta t}{\alpha+\beta}$.

</details>

---

<a id="jm6"></a>
### JM6 · Two marks on the way down

`JEE Main 2024 · 27 January, Shift 2` · numerical value · ★★☆

![JM6 Two marks on the way down](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A body falls from rest. It passes two points $A$ and $B$, $80$ m apart, within $2$ s. How far (in m) is the upper point $A$ below the start? ($g=10\ \mathrm{m/s^2}$)

**What it tests:** First the piece between the marks.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The body is already fast when it comes to $A$. From the $80$ m in $2$ s we learn how fast. Then we ask from which height this speed comes.

**2. What do the words tell me?**

- $80$ m in $2$ s → mean speed $40$ m/s
- falls from rest → start speed zero, so $v_A^2=2gh$

**3. What do I want, and what is equal to what?**

- I want: The way from the start to $A$.
- **My strategy:** **$A\to B$ gives the speed at $A$. The speed at $A$ gives the height above it.**

**4. Which concept, and why?**

- $s=ut+\frac12at^2$: Steady acceleration, when the time is known.
- $v^2=u^2+2as$: Steady acceleration, when the time is not asked.

📖 **Not clear yet? Read:** [Lesson 6: Up and down again: free fall](./00-learn.md#6-up-and-down-again-free-fall) · [Lesson 5: The three equations, made from one picture](./00-learn.md#5-the-three-equations-made-from-one-picture)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$A\to B$ gives the speed at $A$. The speed at $A$ gives the height above it.**

**Step 1.** From $A$ to $B$:

$$80=\underbrace{v_A\cdot2}_{\text{with the speed at A}}+\underbrace{\tfrac12\cdot10\cdot2^2}_{\text{extra from gravity}}\quad\Rightarrow\quad v_A=30\ \mathrm{m/s}$$

**Step 2.** $h=\dfrac{v_A^2}{2g}=\dfrac{900}{20}=45$ m.

**✅ Answer.** $45$ m

**🔍 Does it make sense?** $3$ s to $A$ ($45$ m), $5$ s to $B$ ($125$ m). Difference $80$ m. ✓

**🩺 Postmortem**

- **Where students slip:** Starting the $2$ s at the start of the fall.
- **Remember:** Mean speed on $AB$ $=$ speed at the half **time**: $40=v_A+10$.

</details>

---

<a id="jm7"></a>
### JM7 · Twice at the same height

`JEE Main 2023 · 11 April, Shift 1` · numerical value · ★☆☆

![JM7 Twice at the same height](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A projectile is fired at $30^\circ$ to the ground. It is at the same height at $3$ s and at $5$ s after the start. Find the start speed in m/s. ($g=10\ \mathrm{m/s^2}$)

**What it tests:** The flight is symmetric.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The way up and the way down are mirror images. If it is at the same height at $3$ s and $5$ s, the highest point lies exactly in between.

**2. What do the words tell me?**

- same height at $3$ and $5$ s → highest point at $4$ s
- highest point → the vertical speed is zero there
- $30^\circ$ → vertical part $u\sin30^\circ=\frac u2$

**3. What do I want, and what is equal to what?**

- I want: $u$.
- **My strategy:** **Vertical speed at the start = $g\times$ time to the top.**

**4. Which concept, and why?**

- horizontal: $v_x$ stays; vertical: $v_y=u_y-gt$: Two motions at the same time. They do not disturb each other.

📖 **Not clear yet? Read:** [Lesson 8: Throwing far: the projectile](./00-learn.md#8-throwing-far-the-projectile) · [Lesson 6: Up and down again: free fall](./00-learn.md#6-up-and-down-again-free-fall)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Vertical speed at the start = $g\times$ time to the top.**

**Step 1.** Up to the top:

$$\underbrace{u\sin30^\circ}_{\text{vertical start speed}}=\underbrace{10\cdot4}_{\text{lost in 4 s}}\quad\Rightarrow\quad u=80\ \mathrm{m/s}$$

**✅ Answer.** $80$ m/s

**🔍 Does it make sense?** Whole flight $8$ s: $3+5$. ✓

**🩺 Postmortem**

- **Where students slip:** Putting $3$ s and $5$ s into two equations. Symmetry is faster.
- **Remember:** Same height at $t_1$ and $t_2$: $t_1+t_2=$ whole flight time.

</details>

---

<a id="jm8"></a>
### JM8 · From 60 to 45 degrees

`JEE Main 2026 · 22 January, Shift 1` · single correct · ★★☆

![JM8 From 60 to 45 degrees](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A projectile starts at $60^\circ$ to the horizontal. When it moves at $45^\circ$, its speed is $20$ m/s. The start speed in m/s is

- **(A)** $20\sqrt3$
- **(B)** $20\sqrt2$
- **(C)** $40$
- **(D)** $40\sqrt2$

**What it tests:** What does not change on the whole flight?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** While it flies, the direction turns from steep to flat. Gravity changes only the vertical part. The horizontal part stays as it was.

**2. What do the words tell me?**

- moves at $45^\circ$ → horizontal and vertical parts are equal
- $20$ m/s there → horizontal part $20\cos45^\circ$
- starts at $60^\circ$ → horizontal part $u\cos60^\circ$

**3. What do I want, and what is equal to what?**

- I want: $u$.
- **My strategy:** **Horizontal speed at the start = horizontal speed later.**

**4. Which concept, and why?**

- horizontal: $v_x$ stays; vertical: $v_y=u_y-gt$: Two motions at the same time. They do not disturb each other.

📖 **Not clear yet? Read:** [Lesson 8: Throwing far: the projectile](./00-learn.md#8-throwing-far-the-projectile) · [Lesson 7: Two motions at the same time](./00-learn.md#7-two-motions-at-the-same-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Horizontal speed at the start = horizontal speed later.**

**Step 1.** Horizontal parts:

$$\underbrace{u\cos60^\circ}_{\text{start}}=\underbrace{20\cos45^\circ}_{\text{later}}\quad\Rightarrow\quad\dfrac u2=10\sqrt2$$

**Step 2.** $u=20\sqrt2=28.3$ m/s.

**✅ Answer.** (B) $20\sqrt2$

**🔍 Does it make sense?** It is slower later, because it has climbed. $28.3\gt20$ ✓

**🩺 Postmortem**

- **Where students slip:** Using the whole speeds or the vertical parts.
- **Remember:** Two directions, one flight: compare $v\cos$.

</details>

---

<a id="jm9"></a>
### JM9 · Hit the jet

`JEE Main 2022 · 26 June, Shift 1` · numerical value · ★★☆

![JM9 Hit the jet](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A jet flies horizontally with $200$ m/s. Exactly when it is above a gun, a bullet is fired with $400$ m/s at the angle $\theta$ to the horizontal and hits the jet. Find $\theta$ in degrees.

**What it tests:** Always straight below the jet.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The jet is right above the gun when the bullet starts. To hit it, the bullet must stay straight below the jet all the time while it climbs.

**2. What do the words tell me?**

- above the gun at the start → same horizontal place at $t=0$
- hits the jet → same horizontal place later too
- altitude not given → it is not needed

**3. What do I want, and what is equal to what?**

- I want: $\theta$.
- **My strategy:** **Horizontal speed of the bullet = speed of the jet.** Seen from the jet, the bullet comes straight up.

**4. Which concept, and why?**

- horizontal: $v_x$ stays; vertical: $v_y=u_y-gt$: Two motions at the same time. They do not disturb each other.

📖 **Not clear yet? Read:** [Lesson 9: Sit on the other one: relative velocity](./00-learn.md#9-sit-on-the-other-one-relative-velocity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Horizontal speed of the bullet = speed of the jet.** Seen from the jet, the bullet comes straight up.

**Step 1.** Horizontal:

$$\underbrace{400\cos\theta}_{\text{bullet}}=\underbrace{200}_{\text{jet}}\quad\Rightarrow\quad\cos\theta=\dfrac12,\ \theta=60^\circ$$

**✅ Answer.** $60^\circ$

**🔍 Does it make sense?** A slower bullet than $200$ m/s could never hit. ✓

**🩺 Postmortem**

- **Where students slip:** Aiming straight at the jet. It has flown on when the bullet arrives.
- **Remember:** Hit something that is above you: equal horizontal speeds.

</details>

---

<a id="jm10"></a>
### JM10 · Down the stairs

`JEE Main 2024 · 29 January, Shift 1` · numerical value · ★★★

![JM10 Down the stairs](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A ball rolls off the top of a stairway with the horizontal speed $u$. The steps are $0.1$ m high and $0.1$ m wide. The smallest $u$ with which it just reaches step $5$ is $\sqrt x$ m/s. Find $x$. ($g=10\ \mathrm{m/s^2}$)

**What it tests:** Which corner is in the way?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The ball flies in an arc over the steps. To land on step 5 it must fly over the edge of step 4.

**2. What do the words tell me?**

- step $5$ just hit → the arc touches the **edge of step $4$**
- steps $0.1$ and $0.1$ → this edge is $0.4$ m away and $0.4$ m lower
- horizontal speed → no vertical speed at the start

**3. What do I want, and what is equal to what?**

- I want: $u$.
- **My strategy:** Time from the fall to the edge of step 4, then **horizontal way = $u\times$ time.**

**4. Which concept, and why?**

- $h=\frac12gt^2$, $\ x=ut$: Horizontal throw.

📖 **Not clear yet? Read:** [Lesson 7: Two motions at the same time](./00-learn.md#7-two-motions-at-the-same-time) · [Lesson 8: Throwing far: the projectile](./00-learn.md#8-throwing-far-the-projectile)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** Time from the fall to the edge of step 4, then **horizontal way = $u\times$ time.**

**Step 1.** Through the edge of step 4:

$$\underbrace{t^2=\dfrac{2\cdot0.4}{10}=0.08}_{\text{fall by 0.4 m}}\qquad\underbrace{u^2=\dfrac{0.4^2}{0.08}=2}_{\text{0.4 m forward}}$$

**Step 2.** $u=\sqrt2$ m/s, so $x=2$.

**✅ Answer.** $x=2$

**🔍 Does it make sense?** With this speed the ball just touches the edge of step 4 and lands on step 5. ✓

**🩺 Postmortem**

- **Where students slip:** Using $5$ steps: $u^2=2.5$. This is the largest speed for step 5.
- **Remember:** "Just reaches step $n$": the arc goes through the edge of step $n-1$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Block on a film of oil

`JEE Advanced 2018 · Paper 2` · numerical value · ★☆☆

![JA1 Block on a film of oil](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A block of $0.4$ kg rests on an oily floor. At $t=0$ it gets the impulse $1.0$ N s. Then its speed falls as $v=v_0e^{-t/\tau}$ with $\tau=4$ s. Find its displacement in m at $t=\tau$. (Take $e^{-1}=0.37$)

**What it tests:** From a push to a speed to a way.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The push gives the block a speed. The oil brakes it, first strongly, later weakly. We add up all the small ways.

**2. What do the words tell me?**

- impulse $1.0$ N s → $v_0=\frac Jm$
- $v=v_0e^{-t/\tau}$ → the speed changes: integrate
- $t=\tau$ → then $e^{-t/\tau}=e^{-1}$

**3. What do I want, and what is equal to what?**

- I want: The displacement.
- **My strategy:** **Displacement = area under the speed curve.**

**4. Which concept, and why?**

- $x=\displaystyle\int v\thinspace dt=v_0\tau\left(1-e^{-t/\tau}\right)$: The integral of the exponential function.

📖 **Not clear yet? Read:** [Lesson 11: When the acceleration changes](./00-learn.md#11-when-the-acceleration-changes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Displacement = area under the speed curve.**

**Step 1.** $v_0=\dfrac{1.0}{0.4}=2.5$ m/s.

**Step 2.** Way:

$$x=\underbrace{2.5\cdot4=10}_{\text{way in all, after a long time}}\cdot\underbrace{(1-0.37)}_{\text{part until now}}=6.3\ \mathrm m$$

**✅ Answer.** $6.3$ m

**🔍 Does it make sense?** With steady speed it would be $10$ m. Less is right. ✓

**🩺 Postmortem**

- **Where students slip:** Using $v_0t$ or the speed at the end.
- **Remember:** Speed that dies out: whole way $=v_0\tau$, after one $\tau$ already $63\thinspace \%$.

</details>

---

<a id="ja2"></a>
### JA2 · Two arrows, one turns

`JEE Advanced 2018 · Paper 1` · numerical value · ★☆☆

![JA2 Two arrows, one turns](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$\vec A=a\thinspace \hat i$ and $\vec B=a(\cos\omega t\thinspace \hat i+\sin\omega t\thinspace \hat j)$ with $\omega=\dfrac\pi6$ rad/s. At $t=\tau$ for the first time $|\vec A+\vec B|=\sqrt3\thinspace |\vec A-\vec B|$. Find $\tau$ in s.

**What it tests:** Sum and difference of equal arrows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Two arrows of the same length start in the same direction. One stays, the other turns. The sum gets shorter, the difference gets longer.

**2. What do the words tell me?**

- same length $a$ → the two arrows form a rhombus: sum and difference are its diagonals
- angle $\omega t$ → grows evenly
- for the first time → take the smallest angle

**3. What do I want, and what is equal to what?**

- I want: The angle, then $\tau$.
- **My strategy:** **Diagonals of a rhombus: sum $=2a\cos\frac\theta2$, difference $=2a\sin\frac\theta2$.**

**4. Which concept, and why?**

- $\dfrac{|\vec A+\vec B|}{|\vec A-\vec B|}=\dfrac1{\tan\frac\theta2}$: From the two diagonals.

📖 **Not clear yet? Read:** [Lesson 7: Two motions at the same time](./00-learn.md#7-two-motions-at-the-same-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Diagonals of a rhombus: sum $=2a\cos\frac\theta2$, difference $=2a\sin\frac\theta2$.**

**Step 1.** Condition:

$$\underbrace{2a\cos\tfrac\theta2}_{\text{sum}}=\sqrt3\cdot\underbrace{2a\sin\tfrac\theta2}_{\text{difference}}\quad\Rightarrow\quad\tan\dfrac\theta2=\dfrac1{\sqrt3}$$

**Step 2.** $\dfrac\theta2=30^\circ$, so $\theta=60^\circ=\dfrac\pi3$.

**Step 3.** $\tau=\dfrac{\pi/3}{\pi/6}=2$ s.

**✅ Answer.** $2$ s

**🔍 Does it make sense?** $60^\circ$: sum $\sqrt3a$, difference $a$. ✓

**🩺 Postmortem**

- **Where students slip:** Squaring everything with components. It works, but takes longer.
- **Remember:** Equal arrows: $2a\cos\frac\theta2$ and $2a\sin\frac\theta2$.

</details>

---

<a id="ja3"></a>
### JA3 · Weaker gravity on the way down

`JEE Advanced 2022 · Paper 1` · numerical value · ★★☆

![JA3 Weaker gravity on the way down](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A projectile has the range $d$ with gravity $g$. Now it enters, exactly at its highest point, a region with $g'=\dfrac g{0.81}$. The new range is $d'=nd$. Find $n$.

**What it tests:** Only the second half changes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The way up is as before. From the top on, gravity is stronger, so the projectile falls down faster and does not get as far.

**2. What do the words tell me?**

- at the highest point → the first half $\frac d2$ is unchanged
- $g$ over $0.81$ → stronger gravity; $0.81=0.9^2$
- horizontal speed → stays the same

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** Second half: **same height, same horizontal speed, other falling time.**

**4. Which concept, and why?**

- falling time $t=\sqrt{\dfrac{2H}g}$: So $t\propto\dfrac1{\sqrt g}$.

📖 **Not clear yet? Read:** [Lesson 8: Throwing far: the projectile](./00-learn.md#8-throwing-far-the-projectile)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** Second half: **same height, same horizontal speed, other falling time.**

**Step 1.** New range:

$$d'=\underbrace{\dfrac d2}_{\text{way up}}+\underbrace{\dfrac d2\cdot\sqrt{0.81}}_{\text{way down, 0.9 of the time}}=0.95\thinspace d$$

**✅ Answer.** $n=0.95$

**🔍 Does it make sense?** Stronger gravity, shorter range: less than $1$. ✓

**🩺 Postmortem**

- **Where students slip:** Using the formula $\frac{u^2\sin2\theta}g$ with the new $g$ for the whole flight.
- **Remember:** Something changes on the way: cut the flight there.

</details>

---

<a id="ja4"></a>
### JA4 · Position given as a vector

`JEE Advanced 2016 · Paper 1` · one or more correct · ★★☆

![JA4 Position given as a vector](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A particle of $0.1$ kg has the position $\vec r=\alpha t^3\thinspace \hat i+\beta t^2\thinspace \hat j$ with $\alpha=\dfrac{10}3\ \mathrm{m/s^3}$ and $\beta=5\ \mathrm{m/s^2}$. Which are correct for $t=1$ s (about the origin)?

- **(A)** $\vec v=(10\hat i+10\hat j)$ m/s
- **(B)** $\vec L=-\frac53\hat k$ N m s
- **(C)** $\vec F=(\hat i+2\hat j)$ N
- **(D)** $\vec\tau=-\frac{20}3\hat k$ N m

**What it tests:** Differentiate twice, then two cross products.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The place of the particle is given for every time. From it we get the velocity, then the force, and how strongly the motion and the force "turn" about the origin.

**2. What do the words tell me?**

- $\vec r(t)$ given → velocity and acceleration by differentiating each part
- about the origin → $\vec L=\vec r\times m\vec v$, $\ \vec\tau=\vec r\times\vec F$
- $t=1$ s → put in at the end

**3. What do I want, and what is equal to what?**

- I want: $\vec v$, $\vec L$, $\vec F$, $\vec\tau$.
- **My strategy:** **$\vec r\to\vec v\to\vec a$, then the products.** In a plane: $z$ part $=x\thinspace b_y-y\thinspace b_x$.

**4. Which concept, and why?**

- $\vec v=\dfrac{d\vec r}{dt}$, $\ \vec F=m\dfrac{d\vec v}{dt}$: Part by part.

📖 **Not clear yet? Read:** [Lesson 3: Changing the velocity: acceleration](./00-learn.md#3-changing-the-velocity-acceleration) · [Lesson 7: Two motions at the same time](./00-learn.md#7-two-motions-at-the-same-time) · [Rotation, Lesson 12: The thing that stays: angular momentum](../05-rotational-motion/00-learn.md#12-the-thing-that-stays-angular-momentum)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **$\vec r\to\vec v\to\vec a$, then the products.** In a plane: $z$ part $=x\thinspace b_y-y\thinspace b_x$.

**Step 1.** At $t=1$: $\ \vec r=\left(\frac{10}3,5\right)$, $\ \vec v=(3\alpha,2\beta)=(10,10)$ m/s. **(A) true.**

**Step 2.** Angular momentum:

$$L=0.1\Big(\underbrace{\tfrac{10}3\cdot10}_{\text{x times vy}}-\underbrace{5\cdot10}_{\text{y times vx}}\Big)=-\tfrac53$$

**(B) true.**

**Step 3.** $\vec a=(6\alpha,2\beta)=(20,10)$, so $\vec F=(2,1)$ N, not $(1,2)$. **(C) false.**

**Step 4.** $\tau=\frac{10}3\cdot1-5\cdot2=-\frac{20}3$ N m. **(D) true.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** Test: $\tau=\frac{dL}{dt}$. $L=-\frac53t^4$, so $\frac{dL}{dt}=-\frac{20}3$ at $t=1$. ✓

**🩺 Postmortem**

- **Where students slip:** Mixing up the order in the cross product: this changes the sign.
- **Remember:** $\hat k$ part: $x\thinspace b_y-y\thinspace b_x$.

</details>

---

<a id="ja5"></a>
### JA5 · Catch the ball in the train

`IIT-JEE 2011` · integer answer · ★★☆

![JA5 Catch the ball in the train](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A train moves on a straight track with steady acceleration. A boy in it throws a ball forward with $10$ m/s at $60^\circ$ to the horizontal (seen in the train). He must run $1.15$ m **forward** in the train to catch it at the start height. Find the acceleration in $\mathrm{m/s^2}$. ($g=10$, $\sqrt3=1.73$)

**What it tests:** The ball does not speed up with the train.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** While the ball is in the air, the train gets faster under it. Seen from the train, the ball stays a bit behind. So it lands not as far forward as usual.

**2. What do the words tell me?**

- accelerated train → seen from it, the ball has the acceleration $-a$ horizontally
- $10$ m/s at $60^\circ$ → parts $5$ and $5\sqrt3$
- $1.15$ m forward → where it lands, seen in the train

**3. What do I want, and what is equal to what?**

- I want: $a$.
- **My strategy:** Flight time from the vertical motion. Then **way forward without acceleration $-$ $\frac12at^2=1.15$.**

**4. Which concept, and why?**

- horizontal: $v_x$ stays; vertical: $v_y=u_y-gt$: Two motions at the same time. They do not disturb each other.
- $s=ut+\frac12at^2$: Steady acceleration, when the time is known.

📖 **Not clear yet? Read:** [Lesson 9: Sit on the other one: relative velocity](./00-learn.md#9-sit-on-the-other-one-relative-velocity) · [Lesson 8: Throwing far: the projectile](./00-learn.md#8-throwing-far-the-projectile) · [Laws of Motion, Lesson 12: Seen from a moving seat: pseudo force](../03-laws-of-motion/00-learn.md#12-seen-from-a-moving-seat-pseudo-force)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** Flight time from the vertical motion. Then **way forward without acceleration $-$ $\frac12at^2=1.15$.**

**Step 1.** Flight time: $\ t=\dfrac{2\cdot5\sqrt3}{10}=\sqrt3$ s.

**Step 2.** In the train:

$$\underbrace{5\cdot\sqrt3=8.65}_{\text{without acceleration}}-\underbrace{\tfrac12a\cdot3}_{\text{stays behind}}=1.15\quad\Rightarrow\quad a=5$$

**✅ Answer.** $a=5$

**🔍 Does it make sense?** $8.65-7.5=1.15$. ✓

**🩺 Postmortem**

- **Where students slip:** Adding $\frac12at^2$. The train runs away, the ball stays behind.
- **Remember:** Accelerated frame: give every free body the extra acceleration $-a$.

</details>

---

<a id="ja6"></a>
### JA6 · Two planes, just escaped

`JEE Advanced 2014 · Paper 1` · integer answer · ★★☆

![JA6 Two planes, just escaped](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

Two planes $A$ and $B$ fly in the same vertical plane with constant velocities at $30^\circ$ and $60^\circ$ to the horizontal. $A$ has $100\sqrt3$ m/s. At $t=0$ a person in $A$ sees $B$ at the distance $500$ m, and $B$ moves (seen from $A$) at right angles to the direction of flight of $A$. At $t_0$ $A$ just escapes being hit. Find $t_0$ in s.

**What it tests:** What does "at right angles" say about B?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Seen from $A$, plane $B$ comes straight across, not from ahead or behind. So along the line of $A$ both have the same speed. Only the sideways part brings them together.

**2. What do the words tell me?**

- seen from $A$ at right angles → the part of $v_B$ along $A$ equals $v_A$
- $30^\circ$ and $60^\circ$ → angle between the directions: $30^\circ$
- just escapes → the $500$ m are used up

**3. What do I want, and what is equal to what?**

- I want: $t_0$.
- **My strategy:** First $v_B$ from **equal parts along $A$**. Then the part across, then **time = distance / speed across**.

**4. Which concept, and why?**

- $\vec v_{BA}=\vec v_B-\vec v_A$: Velocity of $B$ seen from $A$.

📖 **Not clear yet? Read:** [Lesson 9: Sit on the other one: relative velocity](./00-learn.md#9-sit-on-the-other-one-relative-velocity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** First $v_B$ from **equal parts along $A$**. Then the part across, then **time = distance / speed across**.

**Step 1.** Along $A$:

$$\underbrace{v_B\cos30^\circ}_{\text{part of B}}=\underbrace{100\sqrt3}_{\text{A}}\quad\Rightarrow\quad v_B=200\ \mathrm{m/s}$$

**Step 2.** Across: $\ v_B\sin30^\circ=100$ m/s.

**Step 3.** $t_0=\dfrac{500}{100}=5$ s.

**✅ Answer.** $5$ s

**🔍 Does it make sense?** Relative speed $100$ m/s: at this speed $500$ m are flown in $5$ s. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the difference of the speeds without the directions.
- **Remember:** Relative motion: split along and across the line of the observer.

</details>

---

<a id="ja7"></a>
### JA7 · It breaks at the top

`JEE Advanced 2021 · Paper 1 (question stem)` · stem, two questions · ★★☆

![JA7 It breaks at the top](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A projectile starts from $O$ at $45^\circ$ with $5\sqrt2$ m/s. At the highest point it breaks into two equal parts. One part falls straight down and lands $0.5$ s later. The other part lands $t$ seconds after the break at the distance $x$ from $O$. **(i)** Find $t$. **(ii)** Find $x$. ($g=10\ \mathrm{m/s^2}$)

**What it tests:** Momentum at the top, then two falls.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** At the top the projectile flies exactly forward. After the break one part has no forward speed any more. The other part must have taken all of it.

**2. What do the words tell me?**

- falls straight down, $0.5$ s → it starts from rest: $\frac12g\cdot0.25=1.25$ m is the height of the top
- two equal parts → half of the mass gets the whole momentum: double speed
- from $O$ → add the way to the top

**3. What do I want, and what is equal to what?**

- I want: (i) $t$, (ii) $x$.
- **My strategy:** **Momentum forward is kept. The vertical motion of both parts is the same**, because the second part has no vertical speed either.

**4. Which concept, and why?**

- momentum before $=$ momentum after: The break is an inner force.
- horizontal: $v_x$ stays; vertical: $v_y=u_y-gt$: Two motions at the same time. They do not disturb each other.

📖 **Not clear yet? Read:** [Lesson 8: Throwing far: the projectile](./00-learn.md#8-throwing-far-the-projectile) · [Rotation, Lesson 2: Only outside forces can move it](../05-rotational-motion/00-learn.md#2-only-outside-forces-can-move-it)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Momentum forward is kept. The vertical motion of both parts is the same**, because the second part has no vertical speed either.

**Step 1.** (i) Both fall from the same height with no vertical speed: $t=0.5$ s.

**Step 2.** Forward:

$$\underbrace{m\cdot5}_{\text{before}}=\underbrace{\tfrac m2\cdot0}_{\text{part 1}}+\underbrace{\tfrac m2\cdot v}_{\text{part 2}}\quad\Rightarrow\quad v=10\ \mathrm{m/s}$$

**Step 3.** (ii) To the top: $5\cdot0.5=2.5$ m. Then $10\cdot0.5=5$ m. $x=7.5$ m.

**✅ Answer.** (i) $0.5$; (ii) $7.5$

**🔍 Does it make sense?** The centre of mass lands at $5$ m, as if nothing had happened: $\frac{2.5+7.5}2=5$. ✓

**🩺 Postmortem**

- **Where students slip:** Giving part 2 a vertical speed. Part 1 fell from rest, so part 2 has none.
- **Remember:** Break in flight: the centre of mass flies on along the old arc.

</details>

---

<a id="ja8"></a>
### JA8 · Through a thick medium

`JEE Advanced 2025 · Paper 2` · numerical value · ★★★

![JA8 Through a thick medium](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A projectile of $200$ g starts at $60^\circ$ with $270$ m/s in a medium that brakes it with $\vec F=-c\vec v$, $c=0.1$ kg/s. After $2$ s it hits a vertical wall. How far (in m) is the wall? (Take $e=2.7$)

**What it tests:** Only the horizontal part is needed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The medium brakes the projectile all the time. The faster it is, the stronger. Gravity acts only downwards, so the horizontal motion can be calculated alone.

**2. What do the words tell me?**

- $\vec F=-c\vec v$ → each part of the velocity is braked on its own
- horizontal distance → gravity is not needed
- $e=2.7$ → an exponential function will come

**3. What do I want, and what is equal to what?**

- I want: The horizontal way in $2$ s.
- **My strategy:** Horizontal: **$m\dfrac{dv_x}{dt}=-cv_x$**, so $v_x$ dies out with the time $\tau=\dfrac mc$. Then add up the way.

**4. Which concept, and why?**

- $v_x=v_{0x}e^{-t/\tau}$, $\ x=v_{0x}\tau\left(1-e^{-t/\tau}\right)$: As for the block on oil.

📖 **Not clear yet? Read:** [Lesson 11: When the acceleration changes](./00-learn.md#11-when-the-acceleration-changes) · [Lesson 7: Two motions at the same time](./00-learn.md#7-two-motions-at-the-same-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** Horizontal: **$m\dfrac{dv_x}{dt}=-cv_x$**, so $v_x$ dies out with the time $\tau=\dfrac mc$. Then add up the way.

**Step 1.** $\tau=\dfrac{0.2}{0.1}=2$ s, $\ v_{0x}=270\cos60^\circ=135$ m/s.

**Step 2.** At $t=2$ s $=\tau$:

$$x=\underbrace{135\cdot2=270}_{\text{way without end}}\cdot\underbrace{\left(1-\dfrac1{2.7}\right)}_{\text{part until 2 s}}=170\ \mathrm m$$

**✅ Answer.** $170$ m (accepted $167$ to $171$)

**🔍 Does it make sense?** Without the medium it would be $270$ m. ✓

**🩺 Postmortem**

- **Where students slip:** Putting gravity into the horizontal motion.
- **Remember:** Force $-c\vec v$: horizontal and vertical motion stay separate.

</details>

---

<a id="ja9"></a>
### JA9 · A ball that keeps bouncing

`JEE Advanced 2019 · Paper 2` · numerical value · ★★★

![JA9 A ball that keeps bouncing](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A ball is thrown from the ground with $u_0$ at the angle $\theta_0$. The mean velocity of the first flight is $V_1$. After each bounce it rises at the **same angle** $\theta_0$ with a speed that is $\alpha$ times smaller than before. For a very long time the mean velocity of the whole motion is $0.8V_1$. Find $\alpha$.

**What it tests:** Two series: ways and times.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The ball makes smaller and smaller hops of the same shape. The ways get short quickly, the times not as quickly. So on average the ball gets slower.

**2. What do the words tell me?**

- same angle, speed $\frac1\alpha$ → range goes with $u^2$, flight time with $u$
- very long time → add infinitely many hops
- mean velocity → whole way $:$ whole time

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **Whole way / whole time**, both as geometric series.

**4. Which concept, and why?**

- $1+q+q^2+\dots=\dfrac1{1-q}$: For the way $q=\frac1{\alpha^2}$, for the time $q=\frac1\alpha$.

📖 **Not clear yet? Read:** [Lesson 8: Throwing far: the projectile](./00-learn.md#8-throwing-far-the-projectile) · [Lesson 1: How far did you go, and where are you now?](./00-learn.md#1-how-far-did-you-go-and-where-are-you-now)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Whole way / whole time**, both as geometric series.

**Step 1.** Mean velocity:

$$V=\dfrac{\underbrace{R\thinspace /\thinspace (1-\frac1{\alpha^2})}_{\text{all ways}}}{\underbrace{T\thinspace /\thinspace (1-\frac1\alpha)}_{\text{all times}}}=V_1\thinspace \dfrac{1-\frac1\alpha}{1-\frac1{\alpha^2}}=\dfrac{V_1}{1+\frac1\alpha}$$

**Step 2.** $\dfrac1{1+\frac1\alpha}=0.8$, so $\dfrac1\alpha=0.25$ and $\alpha=4$.

**✅ Answer.** $\alpha=4$

**🔍 Does it make sense?** No loss ($\alpha=1$) would give $0.5$: this case never ends, the series do not hold. For large $\alpha$ only the first hop counts: $V\to V_1$. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the mean of the mean velocities of the hops.
- **Remember:** Mean velocity: always (sum of ways) $:$ (sum of times).

</details>

---

<a id="ja10"></a>
### JA10 · A growing ball

`JEE Advanced 2017 · Paper 2` · single correct · ★★★

![JA10 A growing ball](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A ball grows so that its density is at each moment the same everywhere inside, and its mass $M$ stays the same. The rate of the relative change of the density $\dfrac1\rho\dfrac{d\rho}{dt}$ is constant. The speed $v$ of a point on its surface is proportional to

- **(A)** $R^{2/3}$
- **(B)** $R$
- **(C)** $R^3$
- **(D)** $\dfrac1R$

**What it tests:** Two quantities, one constant mass.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The ball swells like dough. The mass stays, the volume grows, so the density falls. We ask how fast the surface moves outwards.

**2. What do the words tell me?**

- mass stays → $\rho R^3$ is constant
- point on the surface → its speed is $v=\frac{dR}{dt}$
- relative change constant → $\frac1\rho\frac{d\rho}{dt}$ has the same value at all times

**3. What do I want, and what is equal to what?**

- I want: How $v$ depends on $R$.
- **My strategy:** Differentiate $\rho R^3=$ constant: **relative change of $\rho$ $+$ three times relative change of $R$ $=0$.**

**4. Which concept, and why?**

- $\ln\rho+3\ln R=$ constant: Take the logarithm first, then differentiate.

📖 **Not clear yet? Read:** [Lesson 11: When the acceleration changes](./00-learn.md#11-when-the-acceleration-changes) · [Lesson 12: Tied together: ropes, ladders and meeting ships](./00-learn.md#12-tied-together-ropes-ladders-and-meeting-ships)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** Differentiate $\rho R^3=$ constant: **relative change of $\rho$ $+$ three times relative change of $R$ $=0$.**

**Step 1.** Differentiate:

$$\underbrace{\dfrac1\rho\dfrac{d\rho}{dt}}_{\text{constant}}+\underbrace{\dfrac3R\dfrac{dR}{dt}}_{\text{so this is constant too}}=0\quad\Rightarrow\quad\dfrac vR=\text{constant}$$

**Step 2.** So $v\propto R$.

**✅ Answer.** (B) $R$

**🔍 Does it make sense?** The universe grows like this: twice the distance, twice the speed. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking that constant means constant speed.
- **Remember:** Product constant: logarithm, then differentiate.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapters Rectilinear Motion, and Projectile Motion and Relative Motion, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2014 Paper 1, 2016 Paper 1, 2017 Paper 2, 2018 Paper 1 and 2, 2019 Paper 2, 2021 Paper 1, 2022 Paper 1, 2025 Paper 2; one question from IIT-JEE 2011. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. JA8 also agrees with the official key of 2025. For the years before 2025 the official papers print no answers; there we rely on our own calculation. The questions of 2011 to 2019 are retold from public collections, not from the paper itself, so the order of the options can differ.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (rectilinear / projectile / relative).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
