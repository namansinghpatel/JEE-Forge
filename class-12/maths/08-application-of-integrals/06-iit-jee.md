# Application of Integrals — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) One line, one parabola · [JM2](#jm2) Lay the strips flat · [JM3](#jm3) Which roof is lower? · [JM4](#jm4) The larger of sine and cosine · [JM5](#jm5) Cut the region with a line · [JM6](#jm6) Two lines make the roof · [JM7](#jm7) Root above, bars below · [JM8](#jm8) The lower of two roofs, even · [JM9](#jm9) A corner cuts a circle · [JM10](#jm10) Quarter circles minus a parabola

**🟥 JEE Advanced** — [JA1](#ja1) A function that is zero on one side · [JA2](#ja2) A polygon in disguise · [JA3](#ja3) Bowl under a tent · [JA4](#ja4) Red, green and a moving line · [JA5](#ja5) Three triangles in one function · [JA6](#ja6) The line passes through the crossing · [JA7](#ja7) Two lines over a hyperbola · [JA8](#ja8) Chords that cut equal areas · [JA9](#ja9) A wave that dies out · [JA10](#ja10) Two crossed ellipses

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
| $f\le y\le g$ | $\int(g-f)$ between the crossings |
| $y\le\min\{f,g\}$ | the lower roof; cut where they cross |
| parabola and line | $\frac{\lvert a\rvert}6(x_2-x_1)^3$ |
| curves with $y^2$ | strips along $y$ |
| bars, straight pieces | triangles |
| circle, ellipse | quarter circles; stretch the ellipse |
| exchange $x$ and $y$ changes nothing | mirror line $y=x$: equal parts |
| area with the axis | cut at the zeros, all parts positive |

**Sketch first.** Then ask for every $x$: what is the roof, what is the floor? Most mistakes are made before the integral.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · One line, one parabola

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★☆☆

![JM1 One line, one parabola](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The area of the region $\{(x,y):x^2-8x\le y\le-x\}$ is

- **(A)** $\frac{343}6$
- **(B)** $\frac{637}6$
- **(C)** $\frac{437}6$
- **(D)** $\frac{523}6$

**What it tests:** Only the two crossing points matter.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The region lies below the line and above the parabola. Find where they meet. Then the one sixth rule gives the area at once.

**2. What do the words tell me?**

- between two curves → set them equal for the borders

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Crossings, then $\frac{(x_2-x_1)^3}6$.**

**4. Which concept, and why?**

- strips: Area $=\int(\text{top}-\text{bottom})\thinspace dx$ or $\int(\text{right}-\text{left})\thinspace dy$.
- one sixth rule: A parabola $y=ax^2+\ldots$ and a line that meet at $x_1,x_2$ enclose $\frac{\lvert a\rvert}6(x_2-x_1)^3$.

📖 **Not clear yet? Read:** [Lesson 3: Between two curves](./00-learn.md#3-between-two-curves) · [Lesson 7: Parabolas: learn three results](./00-learn.md#7-parabolas-learn-three-results)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Crossings, then $\frac{(x_2-x_1)^3}6$.**

**Step 1.** Crossings: $x^2-8x=-x$ gives $x=0$ and $x=7$.

**Step 2.** Area:

$$\int_0^7(\underbrace{-x}_{\text{top}}-\underbrace{(x^2-8x)}_{\text{bottom}})dx=\frac{7^3}6=\frac{343}6$$

**✅ Answer.** (A) $\frac{343}6$

**🔍 Does it make sense?** $\frac72\cdot49-\frac{343}3=\frac{343}6$ ✓.

**🩺 Postmortem**

- **Where students slip:** Splitting at the $x$ axis: not necessary.
- **Remember:** Parabola and line: $\frac16$ times the third power of the width.

</details>

---

<a id="jm2"></a>
### JM2 · Lay the strips flat

`JEE Main 2026 · 4 April, Shift 2` · single correct · ★☆☆

![JM2 Lay the strips flat](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The area of the region bounded by $x+3y^2=0$ and $x+4y^2=1$ is

- **(A)** $\frac13$
- **(B)** $\frac23$
- **(C)** $\frac43$
- **(D)** $\frac53$

**What it tests:** Both curves are given as $x=\ldots$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Two parabolas lying on their side. So use flat strips: right minus left, integrated over $y$.

**2. What do the words tell me?**

- $x$ as a function of $y$ → strips along $y$

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Crossings in $y$, then right minus left.**

**4. Which concept, and why?**

- strips: Area $=\int(\text{top}-\text{bottom})\thinspace dx$ or $\int(\text{right}-\text{left})\thinspace dy$.

📖 **Not clear yet? Read:** [Lesson 4: Lay the strips flat](./00-learn.md#4-lay-the-strips-flat)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Crossings in $y$, then right minus left.**

**Step 1.** Crossings: $-3y^2=1-4y^2$ gives $y=\pm1$.

**Step 2.** Area:

$$\int_{-1}^1\big(\underbrace{1-4y^2}_{\text{right}}-\underbrace{(-3y^2)}_{\text{left}}\big)dy=\int_{-1}^1(1-y^2)dy=\frac43$$

**✅ Answer.** (C) $\frac43$

**🔍 Does it make sense?** One sixth rule with width $2$: $\frac86$ ✓.

**🩺 Postmortem**

- **Where students slip:** Solving for $y$: two roots and three pieces.
- **Remember:** Curves with $y^2$: strips along $y$.

</details>

---

<a id="jm3"></a>
### JM3 · Which roof is lower?

`JEE Main 2026 · 4 April, Shift 1` · single correct · ★★☆

![JM3 Which roof is lower?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The area of the region $\{(x,y):y\le\pi-\lvert x\rvert,\ y\le\lvert x\sin x\rvert,\ y\ge0\}$ is

- **(A)** $1+\frac{\pi^2}8$
- **(B)** $2+\frac{\pi^2}4$
- **(C)** $\frac{\pi^2}8-1$
- **(D)** $4+\frac{\pi^2}2$

**What it tests:** Two roofs: the lower one counts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Everything is symmetric, so take $x\gt0$ and double. The roofs meet at $x=\frac\pi2$: both have height $\frac\pi2$. Before that $x\sin x$ is lower, after that the straight line.

**2. What do the words tell me?**

- $y\le f$ and $y\le g$ → $y\le\min(f,g)$

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Right half: integral up to $\frac\pi2$, then a triangle.**

**4. Which concept, and why?**

- min and max: $y\le\min$: the lower curve is the roof. Find where they change places.
- by parts: $\int x\sin x\thinspace dx=-x\cos x+\sin x$

📖 **Not clear yet? Read:** [Lesson 5: Sketch, corners, symmetry](./00-learn.md#5-sketch-corners-symmetry) · [Lesson 8: Bars: triangles and squares](./00-learn.md#8-bars-triangles-and-squares)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Right half: integral up to $\frac\pi2$, then a triangle.**

**Step 1.** Right half:

$$\underbrace{\int_0^{\pi/2}x\sin x\thinspace dx}_{\text{1}}+\underbrace{\tfrac12\cdot\tfrac\pi2\cdot\tfrac\pi2}_{\text{triangle}}=1+\frac{\pi^2}8$$

**Step 2.** Double: $2+\frac{\pi^2}4$

**✅ Answer.** (B) $2+\frac{\pi^2}4$

**🔍 Does it make sense?** $\sin x\le1$ gives $x\sin x\le x\le\pi-x$ before $\frac\pi2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the left half: (A).
- **Remember:** Sketch, then ask at each $x$: which roof is lower?

</details>

---

<a id="jm4"></a>
### JM4 · The larger of sine and cosine

`JEE Main 2026 · 23 January, Shift 1` · numerical value · ★★☆

![JM4 The larger of sine and cosine](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$A$ is the area bounded by $y=\max\{\sin x,\cos x\}$, $x=0$, $x=\frac{3\pi}2$ and the $x$ axis. Find $A+A^2$.

**What it tests:** Who is larger, and is it above or below?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The larger one changes at $\frac\pi4$ and $\frac{5\pi}4$. After $\pi$ also the larger one is negative: this part counts with a plus sign as area.

**2. What do the words tell me?**

- bounded with the $x$ axis → area below the axis counts positive

**3. What do I want, and what is equal to what?**

- I want: $A+A^2$.
- **My strategy:** **Cut at $\frac\pi4,\pi,\frac{5\pi}4$. Four pieces.**

**4. Which concept, and why?**

- min and max: $y\le\min$: the lower curve is the roof. Find where they change places.
- area below: take the size of the integral.

📖 **Not clear yet? Read:** [Lesson 2: Below the axis](./00-learn.md#2-below-the-axis) · [Lesson 10: Curves that change places](./00-learn.md#10-curves-that-change-places)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Cut at $\frac\pi4,\pi,\frac{5\pi}4$. Four pieces.**

**Step 1.** Pieces, with $s=\frac{\sqrt2}2$:

$$\underbrace{s}_{\text{cos to pi/4}}+\underbrace{1+s}_{\text{sin to pi}}+\underbrace{1-s}_{\text{sin below}}+\underbrace{1-s}_{\text{cos below}}=3$$

**Step 2.** $3+9=12$

**✅ Answer.** $12$

**🔍 Does it make sense?** The roots cancel: a good sign ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating without sign: the part after $\pi$ is subtracted.
- **Remember:** Area with the axis: cut at the zeros.

</details>

---

<a id="jm5"></a>
### JM5 · Cut the region with a line

`JEE Main 2026 · 22 January, Shift 1` · single correct · ★★☆

![JM5 Cut the region with a line](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

The line $x=-1$ divides the area of $\{(x,y):1+x^2\le y\le3-x\}$ in the ratio $m:n$ with $\gcd(m,n)=1$. Then $m+n$ is

- **(A)** $27$
- **(B)** $28$
- **(C)** $25$
- **(D)** $26$

**What it tests:** Whole area by the rule, one part by integral.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** You need only one part. The rest is whole minus part.

**2. What do the words tell me?**

- ratio of areas → part and remainder

**3. What do I want, and what is equal to what?**

- I want: $m+n$.
- **My strategy:** **Whole: one sixth rule. Left part: integral from $-2$ to $-1$.**

**4. Which concept, and why?**

- one sixth rule: A parabola $y=ax^2+\ldots$ and a line that meet at $x_1,x_2$ enclose $\frac{\lvert a\rvert}6(x_2-x_1)^3$.
- strips: Area $=\int(\text{top}-\text{bottom})\thinspace dx$ or $\int(\text{right}-\text{left})\thinspace dy$.

📖 **Not clear yet? Read:** [Lesson 3: Between two curves](./00-learn.md#3-between-two-curves) · [Lesson 7: Parabolas: learn three results](./00-learn.md#7-parabolas-learn-three-results)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Whole: one sixth rule. Left part: integral from $-2$ to $-1$.**

**Step 1.** Crossings: $x^2+x-2=0$: $-2$ and $1$. Whole: $\frac{27}6$.

**Step 2.** Left part:

$$\int_{-2}^{-1}(\underbrace{2-x-x^2}_{\text{top minus bottom}})dx=2+\tfrac32-\tfrac73=\tfrac76$$

**Step 3.** Rest: $\frac{20}6$. Ratio $7:20$, sum $27$.

**✅ Answer.** (A) $27$

**🔍 Does it make sense?** The left piece is the narrow end: smaller ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating both parts: more work, more mistakes.
- **Remember:** Parts over the same denominator: read the ratio.

</details>

---

<a id="jm6"></a>
### JM6 · Two lines make the roof

`JEE Main 2025 · 7 April, Shift 2` · single correct · ★★☆

![JM6 Two lines make the roof](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The area of $\{(x,y):1+x^2\le y\le\min\{x+7,\ 11-3x\}\}$ is $A$. Then $3A$ is

- **(A)** $50$
- **(B)** $46$
- **(C)** $49$
- **(D)** $47$

**What it tests:** Where do the lines change?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** $x+7$ rises, $11-3x$ falls. They cross at $x=1$. Left of it the first line is lower, right of it the second.

**2. What do the words tell me?**

- $\min$ → the lower line is the roof

**3. What do I want, and what is equal to what?**

- I want: $3A$.
- **My strategy:** **Cut at $x=1$. Find the outer crossings.**

**4. Which concept, and why?**

- min and max: $y\le\min$: the lower curve is the roof. Find where they change places.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#9-regions-given-by-conditions) · [Lesson 10: Curves that change places](./00-learn.md#10-curves-that-change-places)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Cut at $x=1$. Find the outer crossings.**

**Step 1.** Crossings: $x^2-x-6=0$: $x=-2$. $x^2+3x-10=0$: $x=2$.

**Step 2.** Area:

$$\underbrace{\int_{-2}^1(6+x-x^2)dx}_{\text{27/2}}+\underbrace{\int_1^2(10-3x-x^2)dx}_{\text{19/6}}=\frac{50}3$$

**Step 3.** $3A=50$

**✅ Answer.** (A) $50$

**🔍 Does it make sense?** At $x=1$ both lines have height $8$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using $x=3$ from the first line: there it is no longer the roof.
- **Remember:** Take only crossings where the curve is really the border.

</details>

---

<a id="jm7"></a>
### JM7 · Root above, bars below

`JEE Main 2025 · 4 April, Shift 1` · numerical value · ★★☆

![JM7 Root above, bars below](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The area of $\{(x,y):\lvert x-5\rvert\le y\le4\sqrt x\}$ is $A$. Find $3A$.

**What it tests:** Under the bars are two triangles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Area below the root, minus the area below the bars. The second one needs no integral.

**2. What do the words tell me?**

- $\lvert x-5\rvert$ → two triangles with the corner at $5$

**3. What do I want, and what is equal to what?**

- I want: $3A$.
- **My strategy:** **Crossings with $\sqrt x$. Then integral minus triangles.**

**4. Which concept, and why?**

- bars: triangles instead of integrals
- strips: Area $=\int(\text{top}-\text{bottom})\thinspace dx$ or $\int(\text{right}-\text{left})\thinspace dy$.

📖 **Not clear yet? Read:** [Lesson 8: Bars: triangles and squares](./00-learn.md#8-bars-triangles-and-squares)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Crossings with $\sqrt x$. Then integral minus triangles.**

**Step 1.** Crossings: $5-x=4\sqrt x$: $x=1$. $x-5=4\sqrt x$: $x=25$.

**Step 2.** Area:

$$\underbrace{\tfrac83(125-1)}_{\text{under the root}}-\underbrace{\tfrac{4^2}2}_{\text{left}}-\underbrace{\tfrac{20^2}2}_{\text{right}}=\tfrac{992}3-208$$

**Step 3.** $3A=992-624=368$

**✅ Answer.** $368$

**🔍 Does it make sense?** $\sqrt x=5$: $25-5=20=4\cdot5$ ✓.

**🩺 Postmortem**

- **Where students slip:** Squaring and taking wrong solutions: test each one.
- **Remember:** Bars: count triangles.

</details>

---

<a id="jm8"></a>
### JM8 · The lower of two roofs, even

`JEE Main 2025 · 28 January, Shift 1` · single correct · ★★☆

![JM8 The lower of two roofs, even](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

The area of $\{(x,y):0\le y\le2\lvert x\rvert+1,\ 0\le y\le x^2+1,\ \lvert x\rvert\le3\}$ is

- **(A)** $\frac{32}3$
- **(B)** $\frac{64}3$
- **(C)** $\frac{17}3$
- **(D)** $\frac{80}3$

**What it tests:** Even picture: right half, doubled.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Compare $2x+1$ with $x^2+1$: equal at $0$ and $2$. Before $2$ the parabola is lower, after $2$ the line.

**2. What do the words tell me?**

- both conditions → roof is the minimum

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Cut at $2$, right half, double.**

**4. Which concept, and why?**

- min and max: $y\le\min$: the lower curve is the roof. Find where they change places.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#9-regions-given-by-conditions) · [Lesson 5: Sketch, corners, symmetry](./00-learn.md#5-sketch-corners-symmetry)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Cut at $2$, right half, double.**

**Step 1.** Right half:

$$\underbrace{\int_0^2(x^2+1)dx}_{\text{14/3}}+\underbrace{\int_2^3(2x+1)dx}_{\text{6}}=\frac{32}3$$

**Step 2.** Double: $\frac{64}3$

**✅ Answer.** (B) $\frac{64}3$

**🔍 Does it make sense?** At $x=1$: $2$ against $3$: the parabola is lower ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to double: (A).
- **Remember:** Even functions: half the work.

</details>

---

<a id="jm9"></a>
### JM9 · A corner cuts a circle

`JEE Main 2025 · 23 January, Shift 1` · numerical value · ★★★

![JM9 A corner cuts a circle](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The area of the larger portion bounded between $x^2+y^2=25$ and $y=\lvert x-1\rvert$ is $\frac14(b\pi+c)$ with $b,c\in\mathbb N$. Find $b+c$.

**What it tests:** The two points and the centre make a right angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The crossing points are $(4,3)$ and $(-3,4)$. Their arrows from the centre are at right angles. So the smaller portion is a quarter circle with small corrections by triangles.

**2. What do the words tell me?**

- larger portion → circle minus the smaller part

**3. What do I want, and what is equal to what?**

- I want: $b+c$.
- **My strategy:** **Smaller part: integral over the circle minus two triangles.**

**4. Which concept, and why?**

- circle integral: $\int\sqrt{r^2-x^2}dx=\frac x2\sqrt{r^2-x^2}+\frac{r^2}2\sin^{-1}\frac xr$
- bars: triangles instead of integrals

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#6-circle-and-ellipse) · [Lesson 8: Bars: triangles and squares](./00-learn.md#8-bars-triangles-and-squares)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Smaller part: integral over the circle minus two triangles.**

**Step 1.** Under the arc:

$$\underbrace{\tfrac{4\cdot3}2+\tfrac{3\cdot4}2}_{\text{12}}+\tfrac{25}2\Big(\underbrace{\sin^{-1}\tfrac45+\sin^{-1}\tfrac35}_{\text{pi/2}}\Big)=12+\tfrac{25\pi}4$$

**Step 2.** Under the bars: $\frac{4\cdot4}2+\frac{3\cdot3}2=\frac{25}2$. Smaller part: $\frac{25\pi}4-\frac12$.

**Step 3.** Larger:

$$25\pi-\tfrac{25\pi}4+\tfrac12=\tfrac14(75\pi+2)\ \Rightarrow\ 77$$

**✅ Answer.** $77$

**🔍 Does it make sense?** $4\cdot(-3)+3\cdot4=0$: right angle ✓.

**🩺 Postmortem**

- **Where students slip:** Giving the smaller part.
- **Remember:** Points on a circle: test for a right angle at the centre.

</details>

---

<a id="jm10"></a>
### JM10 · Quarter circles minus a parabola

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★★☆

![JM10 Quarter circles minus a parabola](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

The area of the region inside the circle $(x-2\sqrt3)^2+y^2=12$ and outside the parabola $y^2=2\sqrt3\thinspace x$ is

- **(A)** $3\pi-8$
- **(B)** $6\pi-8$
- **(C)** $3\pi+8$
- **(D)** $6\pi-16$

**What it tests:** They meet exactly above and below the centre.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The circle goes through the origin with radius $2\sqrt3$. The crossing is at $x=2\sqrt3$, the centre. So the region left of the centre is a half circle minus the piece of the parabola.

**2. What do the words tell me?**

- inside the circle, outside the parabola → circle part minus parabola part

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Half circle minus parabola piece.**

**4. Which concept, and why?**

- quarter circle: area $\frac{\pi r^2}4$
- parabola piece: two thirds of the rectangle around it.

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#6-circle-and-ellipse) · [Lesson 7: Parabolas: learn three results](./00-learn.md#7-parabolas-learn-three-results)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Half circle minus parabola piece.**

**Step 1.** Crossing: $x^2-4\sqrt3x+2\sqrt3x=0$: $x=2\sqrt3$, $y=\pm2\sqrt3$.

**Step 2.** Area:

$$\underbrace{\tfrac12\pi\cdot12}_{\text{half circle}}-\underbrace{\tfrac23\cdot2\sqrt3\cdot4\sqrt3}_{\text{parabola piece}}=6\pi-16$$

**✅ Answer.** (D) $6\pi-16$

**🔍 Does it make sense?** $2.85$: two thin pieces, sensible ✓.

**🩺 Postmortem**

- **Where students slip:** Taking only the upper half: $3\pi-8$ is option (A).
- **Remember:** Parabola in a rectangle: two thirds.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A function that is zero on one side

`JEE Advanced 2020 · Paper 1` · single correct · ★★★

![JA1 A function that is zero on one side](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=e^{x-1}-e^{-\lvert x-1\rvert}$ and $g(x)=\frac12(e^{x-1}+e^{1-x})$. The area in the first quadrant bounded by $y=f(x)$, $y=g(x)$ and $x=0$ is

- **(A)** $(2-\sqrt3)+\frac12(e-e^{-1})$
- **(B)** $(2+\sqrt3)+\frac12(e-e^{-1})$
- **(C)** $(2-\sqrt3)+\frac12(e+e^{-1})$
- **(D)** $(2+\sqrt3)+\frac12(e+e^{-1})$

**What it tests:** Remove the bars with $u=x-1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** For $u\le0$ both terms of $f$ are equal: $f=0$. For $u\gt0$: $f=e^u-e^{-u}$. And $g=\frac12(e^u+e^{-u})$. So one integral of $g$, minus one of $f$.

**2. What do the words tell me?**

- $x=0$ → $u=-1$
- $e^u=t$ → the crossing becomes a simple equation

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **$u=x-1$. Crossing. Then $\int g-\int f$.**

**4. Which concept, and why?**

- strips: Area $=\int(\text{top}-\text{bottom})\thinspace dx$ or $\int(\text{right}-\text{left})\thinspace dy$.
- sum and difference: With $S=e^u+e^{-u}$ and $D=e^u-e^{-u}$: each is the slope of the other.

📖 **Not clear yet? Read:** [Lesson 3: Between two curves](./00-learn.md#3-between-two-curves) · [Lesson 10: Curves that change places](./00-learn.md#10-curves-that-change-places)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **$u=x-1$. Crossing. Then $\int g-\int f$.**

**Step 1.** Crossing:

$$e^u-e^{-u}=\tfrac12(e^u+e^{-u})\ \Rightarrow\ e^{2u}=3,\ e^u=\sqrt3$$

**Step 2.** 

$$\int_{-1}^{u}g=\tfrac12\big[e^u-e^{-u}\big]=\underbrace{\tfrac1{\sqrt3}}_{\text{upper end}}+\underbrace{\tfrac12(e-e^{-1})}_{\text{lower end}}$$

**Step 3.** 

$$\int_0^uf=\big[e^u+e^{-u}\big]_0=\tfrac4{\sqrt3}-2$$

**Step 4.** Difference: $2-\frac3{\sqrt3}+\frac12(e-e^{-1})$

**✅ Answer.** (A) $(2-\sqrt3)+\frac12(e-e^{-1})$

**🔍 Does it make sense?** Value $1.44$; width $1.55$ and heights from $1.54$ to $0$: sensible ✓.

**🩺 Postmortem**

- **Where students slip:** Not seeing that $f=0$ left of $1$.
- **Remember:** Bars in the exponent: two cases at once.

</details>

---

<a id="ja2"></a>
### JA2 · A polygon in disguise

`JEE Advanced 2021 · Paper 1` · single correct · ★☆☆

![JA2 A polygon in disguise](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

The area of the region $\{(x,y):0\le x\le\frac94,\ 0\le y\le1,\ x\ge3y,\ x+y\ge2\}$ is

- **(A)** $\frac{11}{32}$
- **(B)** $\frac{35}{96}$
- **(C)** $\frac{37}{96}$
- **(D)** $\frac{13}{32}$

**What it tests:** Only straight lines: no integral.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Find the corners and use a triangle or two. Draw first: some conditions may be useless.

**2. What do the words tell me?**

- four conditions → corners are crossings of lines

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Corners, then triangles.**

**4. Which concept, and why?**

- difference of triangles: big triangle minus small triangle.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#9-regions-given-by-conditions) · [Lesson 8: Bars: triangles and squares](./00-learn.md#8-bars-triangles-and-squares)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Corners, then triangles.**

**Step 1.** Corners: $(2,0)$, $(\frac94,0)$, $(\frac94,\frac34)$, $(\frac32,\frac12)$. The condition $y\le1$ is not needed.

**Step 2.** Under $y=\frac x3$ up to $\frac94$ minus the triangle left of the falling line:

$$\underbrace{\tfrac12\cdot\tfrac94\cdot\tfrac34}_{\text{big triangle}}-\underbrace{\tfrac12\cdot2\cdot\tfrac12}_{\text{triangle (0,0), (2,0), (3/2,1/2)}}=\tfrac{27}{32}-\tfrac12=\tfrac{11}{32}$$

**✅ Answer.** (A) $\frac{11}{32}$

**🔍 Does it make sense?** $\frac32+\frac12=2$ and $\frac32=3\cdot\frac12$ ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating with wrong pieces instead of drawing.
- **Remember:** Lines only: corners.

</details>

---

<a id="ja3"></a>
### JA3 · Bowl under a tent

`JEE Advanced 2022 · Paper 2` · numerical value · ★★☆

![JA3 Bowl under a tent](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^2+\frac5{12}$; $g(x)=2\big(1-\frac{4\lvert x\rvert}3\big)$ for $\lvert x\rvert\le\frac34$, else $0$. $\alpha$ is the area of $\{(x,y):\lvert x\rvert\le\frac34,\ 0\le y\le\min\{f(x),g(x)\}\}$. Find $9\alpha$.

**What it tests:** Symmetric: right half only.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The tent falls from $2$ to $0$, the bowl rises from $\frac5{12}$. Before the crossing the bowl is lower, after it the tent. The tent part is a triangle.

**2. What do the words tell me?**

- $\min\{f,g\}$ → the lower roof

**3. What do I want, and what is equal to what?**

- I want: $9\alpha$.
- **My strategy:** **Crossing. Integral of the bowl plus a triangle.**

**4. Which concept, and why?**

- min and max: $y\le\min$: the lower curve is the roof. Find where they change places.

📖 **Not clear yet? Read:** [Lesson 10: Curves that change places](./00-learn.md#10-curves-that-change-places) · [Lesson 8: Bars: triangles and squares](./00-learn.md#8-bars-triangles-and-squares)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Crossing. Integral of the bowl plus a triangle.**

**Step 1.** Crossing: $x^2+\frac5{12}=2-\frac{8x}3$, so $12x^2+32x-19=0$ and $x=\frac12$.

**Step 2.** Right half:

$$\underbrace{\int_0^{1/2}\Big(x^2+\tfrac5{12}\Big)dx}_{\text{1/24 + 5/24}}+\underbrace{\tfrac12\cdot\tfrac14\cdot\tfrac23}_{\text{triangle}}=\tfrac14+\tfrac1{12}=\tfrac13$$

**Step 3.** $\alpha=\frac23$, $9\alpha=6$

**✅ Answer.** $6$

**🔍 Does it make sense?** At $\frac12$: $\frac14+\frac5{12}=\frac23$ and $2-\frac43=\frac23$ ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating the tent instead of using the triangle.
- **Remember:** Straight pieces: geometry.

</details>

---

<a id="ja4"></a>
### JA4 · Red, green and a moving line

`JEE Advanced 2023 · Paper 1` · one or more correct · ★★★

![JA4 Red, green and a moving line](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$f:[0,1]\to[0,1]$, $f(x)=\frac{x^3}3-x^2+\frac{5x}9+\frac{17}{36}$. In the unit square the part above the graph is green, below it is red. $L_h$ is the horizontal line at height $h$. For which statements is there an $h\in[\frac14,\frac23]$?

- **(A)** Green above $L_h$ equals green below $L_h$
- **(B)** Red above $L_h$ equals red below $L_h$
- **(C)** Green above $L_h$ equals red below $L_h$
- **(D)** Red above $L_h$ equals green below $L_h$

**What it tests:** Both colours have area $\frac12$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** You do not need formulas for the parts. Compare them at both ends $h=\frac14$ and $h=\frac23$. The graph lies between $0.36$ and $0.56$, so at both ends the line does not cut the graph. If one is larger first and smaller later, they are equal somewhere.

**2. What do the words tell me?**

- there is an $h$ → a sign change between the two ends
- two equal parts of one colour → each $\frac14$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Areas at $h=\frac14$ and at $h=\frac23$. Then continuity.**

**4. Which concept, and why?**

- between two values: a continuous difference that changes its sign has a zero.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#9-regions-given-by-conditions) · [Lesson 11: Areas with an unknown number](./00-learn.md#11-areas-with-an-unknown-number)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Areas at $h=\frac14$ and at $h=\frac23$. Then continuity.**

**Step 1.** Red area:

$$\int_0^1f=\tfrac1{12}-\tfrac13+\tfrac5{18}+\tfrac{17}{36}=\tfrac12$$

The slope is zero at $\frac13$: $f$ is between $0.36$ and $0.56$.

**Step 2.** (B) $h=\frac14$: red below is $\frac14$, red above is $\frac14$: yes.

**Step 3.** (A) green above $L_h$ is at least $1-\frac23=\frac13\gt\frac14$: no.

**Step 4.** (C) green above against red below:

$$\underbrace{\tfrac12\gt\tfrac14}_{\text{h = 1/4}},\quad\underbrace{\tfrac13\lt\tfrac12}_{\text{h = 2/3}}:\ \text{yes}$$

**Step 5.** (D) red above against green below: $\frac14\gt0$, then $0\lt\frac16$: yes.

**✅ Answer.** (B), (C), (D)

**🔍 Does it make sense?** Green below at $\frac23$: $\frac12-\frac13=\frac16$ ✓.

**🩺 Postmortem**

- **Where students slip:** (B): thinking that $h$ must be inside the graph.
- **Remember:** "There is an $h$": compare the ends of the interval.

</details>

---

<a id="ja5"></a>
### JA5 · Three triangles in one function

`JEE Advanced 2023 · Paper 1` · numerical value · ★★☆

![JA5 Three triangles in one function](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$n\ge2$ is natural. $f$ on $[0,1]$: $n(1-2nx)$ for $0\le x\le\frac1{2n}$; $2n(2nx-1)$ for $\frac1{2n}\le x\le\frac3{4n}$; $4n(1-nx)$ for $\frac3{4n}\le x\le\frac1n$; $\frac n{n-1}(nx-1)$ for $\frac1n\le x\le1$. The area bounded by $x=0$, $x=1$, $y=0$ and $y=f(x)$ is $4$. Find the maximum value of $f$.

**What it tests:** Four formulas, one zigzag.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** All pieces are straight. So put in only the end points. You get the heights $n,0,n,0,n$. The rest are triangles.

**2. What do the words tell me?**

- long definition in pieces → values at the end points

**3. What do I want, and what is equal to what?**

- I want: The largest value.
- **My strategy:** **Heights at the end points. Add triangles.**

**4. Which concept, and why?**

- triangle: half of base times height

📖 **Not clear yet? Read:** [Lesson 8: Bars: triangles and squares](./00-learn.md#8-bars-triangles-and-squares) · [Lesson 11: Areas with an unknown number](./00-learn.md#11-areas-with-an-unknown-number)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Heights at the end points. Add triangles.**

**Step 1.** Heights: $f(0)=n$, $f(\frac1{2n})=0$, $f(\frac3{4n})=n$, $f(\frac1n)=0$, $f(1)=n$.

**Step 2.** Area:

$$\underbrace{\tfrac12\cdot\tfrac1{2n}\cdot n}_{\text{1/4}}+\underbrace{\tfrac12\cdot\tfrac1{2n}\cdot n}_{\text{1/4}}+\underbrace{\tfrac12\Big(1-\tfrac1n\Big)n}_{\text{(n-1)/2}}=\frac n2=4$$

**Step 3.** $n=8$ and the maximum is $n=8$.

**✅ Answer.** $8$

**🔍 Does it make sense?** All three tops have the same height ✓.

**🩺 Postmortem**

- **Where students slip:** Being afraid of the formulas.
- **Remember:** Straight pieces: only corners count.

</details>

---

<a id="ja6"></a>
### JA6 · The line passes through the crossing

`JEE Advanced 2024 · Paper 2` · single correct · ★★☆

![JA6 The line passes through the crossing](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$S=\{(x,y):x\ge0,\ y\ge0,\ y^2\le4x,\ y^2\le12-2x,\ 3y+\sqrt8\thinspace x\le5\sqrt8\}$ has the area $\alpha\sqrt2$. Then $\alpha$ is

- **(A)** $\frac{17}2$
- **(B)** $\frac{17}3$
- **(C)** $\frac{17}4$
- **(D)** $\frac{17}5$

**What it tests:** One condition is decoration.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The two parabolas meet at $x=2$, $y=2\sqrt2$. The line goes exactly through this point and then down to $x=5$. It stays below the second parabola. So the second parabola is never the border.

**2. What do the words tell me?**

- three roofs → always the lowest one counts

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **Up to $2$ the parabola, then a triangle.**

**4. Which concept, and why?**

- min and max: $y\le\min$: the lower curve is the roof. Find where they change places.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#9-regions-given-by-conditions) · [Lesson 10: Curves that change places](./00-learn.md#10-curves-that-change-places)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Up to $2$ the parabola, then a triangle.**

**Step 1.** Line at $x=2$: $3y=\sqrt8\cdot3$, $y=\sqrt8$: the same point.

**Step 2.** Area:

$$\underbrace{\int_0^22\sqrt x\thinspace dx}_{\text{(4/3) 2 root 2}}+\underbrace{\tfrac12\cdot3\cdot2\sqrt2}_{\text{triangle}}=\tfrac{8\sqrt2}3+3\sqrt2=\tfrac{17}3\sqrt2$$

**✅ Answer.** (B) $\frac{17}3$

**🔍 Does it make sense?** At $x=4$: line $0.94$, parabola $2$: the line is lower ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating the second parabola up to $6$.
- **Remember:** Test each condition at one point: is it needed?

</details>

---

<a id="ja7"></a>
### JA7 · Two lines over a hyperbola

`JEE Advanced 2025 · Paper 2` · single correct · ★★☆

![JA7 Two lines over a hyperbola](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

The area of the region $\{(x,y):x\gt0,\ y\gt\frac1x,\ 5x-4y-1\gt0,\ 4x+4y-17\lt0\}$ is

- **(A)** $\frac{17}{16}-\log_e4$
- **(B)** $\frac{33}8-\log_e4$
- **(C)** $\frac{57}8-\log_e4$
- **(D)** $\frac{17}2-\log_e4$

**What it tests:** A roof of two lines, a floor of $\frac1x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Both lines say: $y$ is smaller than something. So they make the roof. The rising one counts first, then the falling one.

**2. What do the words tell me?**

- $5x-4y-1\gt0$ → $y\lt\frac{5x-1}4$
- $4x+4y-17\lt0$ → $y\lt\frac{17-4x}4$

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Three crossings: $1$, $2$, $4$. Two lines minus one logarithm.**

**4. Which concept, and why?**

- min and max: $y\le\min$: the lower curve is the roof. Find where they change places.
- strips: Area $=\int(\text{top}-\text{bottom})\thinspace dx$ or $\int(\text{right}-\text{left})\thinspace dy$.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#9-regions-given-by-conditions) · [Lesson 3: Between two curves](./00-learn.md#3-between-two-curves)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Three crossings: $1$, $2$, $4$. Two lines minus one logarithm.**

**Step 1.** Crossings: $5x^2-x-4=0$: $x=1$. Lines: $x=2$. $4x^2-17x+4=0$: $x=4$.

**Step 2.** Roof:

$$\underbrace{\int_1^2\tfrac{5x-1}4dx}_{\text{13/8}}+\underbrace{\int_2^4\tfrac{17-4x}4dx}_{\text{5/2}}=\tfrac{33}8$$

**Step 3.** Floor: $\int_1^4\frac{dx}x=\log_e4$

**✅ Answer.** (B) $\frac{33}8-\log_e4$

**🔍 Does it make sense?** At $x=2$ both lines have height $\frac94$ ✓. The paper prints B.

**🩺 Postmortem**

- **Where students slip:** Sign: dividing by $-4$ turns the inequality.
- **Remember:** Write every condition as $y\lt$ or $y\gt$.

</details>

---

<a id="ja8"></a>
### JA8 · Chords that cut equal areas

`JEE Advanced 2025 · Paper 2` · one or more correct · ★★★

![JA8 Chords that cut equal areas](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$S$ is the locus of the midpoints of those chords of $y^2=x$ for which the area between parabola and chord is $\frac43$. $\mathcal R$ is the region in the first quadrant enclosed by $y^2=x$, $S$, $x=1$ and $x=4$. Which are true?

- **(A)** $(4,\sqrt3)\in S$
- **(B)** $(5,\sqrt2)\in S$
- **(C)** Area of $\mathcal R$ is $\frac{14}3-2\sqrt3$
- **(D)** Area of $\mathcal R$ is $\frac{14}3-\sqrt3$

**What it tests:** The area depends only on the height difference.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** One sixth rule along $y$: area $\frac16\lvert y_1-y_2\rvert^3$. So all these chords have $\lvert y_1-y_2\rvert=2$. Then the midpoint has a simple equation.

**2. What do the words tell me?**

- area $\frac43$ → $\lvert y_1-y_2\rvert^3=8$
- midpoint → $k=\frac{y_1+y_2}2$, $h=\frac{y_1^2+y_2^2}2$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Difference $2$, so $y_{1,2}=k\pm1$. Then the area.**

**4. Which concept, and why?**

- one sixth rule: A parabola $y=ax^2+\ldots$ and a line that meet at $x_1,x_2$ enclose $\frac{\lvert a\rvert}6(x_2-x_1)^3$.
- strips: Area $=\int(\text{top}-\text{bottom})\thinspace dx$ or $\int(\text{right}-\text{left})\thinspace dy$.

📖 **Not clear yet? Read:** [Lesson 7: Parabolas: learn three results](./00-learn.md#7-parabolas-learn-three-results) · [Lesson 13: Curves with a parameter, and the way back](./00-learn.md#13-curves-with-a-parameter-and-the-way-back)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Difference $2$, so $y_{1,2}=k\pm1$. Then the area.**

**Step 1.** Points $k+1$ and $k-1$:

$$h=\frac{(k+1)^2+(k-1)^2}2=k^2+1\ \Rightarrow\ S:\ y^2=x-1$$

**Step 2.** (A) $3=4-1$: yes. (B) $2=5-1$: no.

**Step 3.** Area:

$$\underbrace{\int_1^4\sqrt x\thinspace dx}_{\text{14/3}}-\underbrace{\int_1^4\sqrt{x-1}\thinspace dx}_{\text{(2/3) 3 root 3}}=\tfrac{14}3-2\sqrt3$$

(C) yes, (D) no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** The paper prints A, C ✓.

**🩺 Postmortem**

- **Where students slip:** Starting with a general chord with slope $m$: long.
- **Remember:** Parabola $y^2=x$: use the heights $y_1,y_2$.

</details>

---

<a id="ja9"></a>
### JA9 · A wave that dies out

`JEE Advanced 2026 · Paper 2` · numerical value · ★★★

![JA9 A wave that dies out](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$C_1$: $y=e^{-x}$ and $C_2$: $y=e^{-x}(\sin x+\cos x)$ for $x\in[0,10\pi]$. They meet at $n$ points with $\alpha_1\lt\alpha_2\lt\ldots\lt\alpha_n$. $\beta$ is the area between $C_1$ and $C_2$ from $x=\alpha_1$ to $x=\alpha_4$. Find $n$ and $-\frac1\pi\log_e\big(\beta-2e^{-\pi/2}\big)$.

**What it tests:** They meet where $\sin x+\cos x=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The difference is $e^{-x}(\sin x+\cos x-1)$. Its integral is simple: guess $e^{-x}(1-\cos x)$ and test by differentiating. Then the area is a sum of jumps between the crossing points.

**2. What do the words tell me?**

- area between the curves → change the sign at every crossing

**3. What do I want, and what is equal to what?**

- I want: Two numbers.
- **My strategy:** **Crossings, one integral $F$, then add the sizes.**

**4. Which concept, and why?**

- test by differentiating: $\big(e^{-x}(1-\cos x)\big)^\prime=e^{-x}(\sin x+\cos x-1)$

📖 **Not clear yet? Read:** [Lesson 10: Curves that change places](./00-learn.md#10-curves-that-change-places) · [Lesson 3: Between two curves](./00-learn.md#3-between-two-curves)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Crossings, one integral $F$, then add the sizes.**

**Step 1.** Crossings:

$$\underbrace{0,2\pi,\ldots,10\pi}_{\text{6 points}},\quad\underbrace{\tfrac\pi2,\tfrac{5\pi}2,\ldots,\tfrac{17\pi}2}_{\text{5 points}}\ \Rightarrow\ n=11$$

**Step 2.** $F=e^{-x}(1-\cos x)$ at $0,\frac\pi2,2\pi,\frac{5\pi}2$: $0,\ e^{-\pi/2},\ 0,\ e^{-5\pi/2}$.

**Step 3.** Area:

$$\beta=\underbrace{e^{-\pi/2}}_{\text{up}}+\underbrace{e^{-\pi/2}}_{\text{down}}+\underbrace{e^{-5\pi/2}}_{\text{up}}$$

**Step 4.** So $\beta-2e^{-\pi/2}=e^{-5\pi/2}$, and the answer is $\frac52$.

**✅ Answer.** $n=11$ and $2.5$

**🔍 Does it make sense?** The paper prints $11$ and $2.4$ to $2.6$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the end $10\pi$ as a crossing.
- **Remember:** The final expression tells you what must be left over.

> In the paper these were two questions with one stem.

</details>

---

<a id="ja10"></a>
### JA10 · Two crossed ellipses

`JEE Advanced 2026 · Paper 2` · numerical value · ★★★

![JA10 Two crossed ellipses](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

The ellipses $x^2+4y^2=1$ and $4x^2+y^2=1$ meet at $P$ in the first quadrant. $\theta$ is the acute angle between the tangents at $P$. $\alpha$ is the area common to both ellipses. Find $4\tan\theta$ and $\cot\alpha$.

**What it tests:** Mirror line $y=x$: eight equal parts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The two ellipses change places when you exchange $x$ and $y$. So $P$ lies on $y=x$, and the common region has eight equal parts. One part is bounded by the axis, the line $y=x$ and the narrow ellipse.

**2. What do the words tell me?**

- $\cot$ of an area → the area will be an arctangent

**3. What do I want, and what is equal to what?**

- I want: Two numbers.
- **My strategy:** **Slopes at $P$. Then one of eight parts.**

**4. Which concept, and why?**

- ellipse stretched: Stretch the narrow ellipse: $2x=u$ makes it a unit circle. Areas double.
- double angle: $\tan2t=\frac{2\tan t}{1-\tan^2t}$

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#6-circle-and-ellipse) · [Lesson 5: Sketch, corners, symmetry](./00-learn.md#5-sketch-corners-symmetry)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Slopes at $P$. Then one of eight parts.**

**Step 1.** Slopes at $x=y$: $-\frac x{4y}=-\frac14$ and $-\frac{4x}y=-4$.

$$4\tan\theta=4\cdot\frac{4-\frac14}{\underbrace{1+1}_{\text{1 + product}}}=\frac{15}2$$

**Step 2.** One part: with $u=2x$ it is a sector of the unit circle up to the line $y=\frac u2$:

$$\underbrace{\tfrac12}_{\text{stretch back}}\cdot\underbrace{\tfrac12\tan^{-1}\tfrac12}_{\text{sector}}=\tfrac14\tan^{-1}\tfrac12$$

**Step 3.** Eight parts:

$$\alpha=2\tan^{-1}\tfrac12,\ \tan\alpha=\frac1{1-\frac14}=\frac43\ \Rightarrow\ \cot\alpha=\frac34$$

**✅ Answer.** $7.5$ and $0.75$

**🔍 Does it make sense?** The paper prints $7.4$ to $7.6$ and $0.74$ to $0.76$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the wide ellipse as the border near the $x$ axis.
- **Remember:** Ellipse: stretch it into a circle.

> In the paper these were two questions with one stem.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers of 2020 to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
