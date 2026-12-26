# Straight Lines — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Centre of an equilateral triangle · [JM2](#jm2) Build the triangle from its centres · [JM3](#jm3) A height that is a grid line · [JM4](#jm4) A line known by its normal · [JM5](#jm5) Equilateral between two rails · [JM6](#jm6) The line farthest from home · [JM7](#jm7) A vertical cut through a triangle · [JM8](#jm8) Cut a rectangle into equal halves · [JM9](#jm9) Two statements about one point · [JM10](#jm10) Where do the midpoints run?

**🟥 JEE Advanced** — [JA1](#ja1) Equal areas around a point · [JA2](#ja2) Is the reason really a reason? · [JA3](#ja3) Three points full of angles · [JA4](#ja4) Sixty degrees to a line · [JA5](#ja5) Two distances add up · [JA6](#ja6) From the orthocentre to the circle · [JA7](#ja7) A product of distances · [JA8](#ja8) The perpendicular partner · [JA9](#ja9) A circle in a corner · [JA10](#ja10) A point with weights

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
| orthocentre | two heights; product of slopes $-1$ |
| centroid | mean of the corners |
| halves a rectangle or circle | through the centre |
| parameter in the equation | sort: all lines pass one point |
| farthest line through $P$ | perpendicular to $OP$ |
| locus | name $(h,k)$, one equation |
| makes the angle $\theta$ with a line | two directions, a hint excludes one |
| ratio on a side, bisector | ratio of the neighbour sides |

Make a **rough picture** with the corners first. Half of the questions are then only reading.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Centre of an equilateral triangle

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★☆☆

![JM1 Centre of an equilateral triangle](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

In the equilateral triangle $PQR$ the corner is $P(3,5)$ and $QR$ lies on $x+y=4$. The orthocentre is $(\alpha,\beta)$. Then $9(\alpha+\beta)$ is

- **(A)** $16$
- **(B)** $27$
- **(C)** $36$
- **(D)** $48$

**What it tests:** All centres fall together.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** In an equilateral triangle the orthocentre is also the centroid. It lies on the way from $P$ to the foot on $QR$, after two thirds.

**2. What do the words tell me?**

- equilateral → orthocentre = centroid
- $QR$ on a line → foot of the perpendicular from $P$

**3. What do I want, and what is equal to what?**

- I want: $9(\alpha+\beta)$.
- **My strategy:** **Foot of $P$, then two thirds of the way.**

**4. Which concept, and why?**

- centroid: Mean of the three corners. It divides each median $2:1$.
- foot: Walk from $P$ along $(a,b)$ until the line is reached.

📖 **Not clear yet? Read:** [Lesson 8: Foot and mirror image](./00-learn.md#8-foot-and-mirror-image) · [Lesson 10: The centres of a triangle](./00-learn.md#10-the-centres-of-a-triangle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Foot of $P$, then two thirds of the way.**

**Step 1.** Foot:

$$(3,5)-\underbrace{\frac{3+5-4}2}_{\text{steps}}(1,1)=(1,3)$$

**Step 2.** Two thirds:

$$(3,5)+\tfrac23(-2,-2)=\Big(\underbrace{\tfrac53}_{\text{x}},\ \underbrace{\tfrac{11}3}_{\text{y}}\Big)\ \Rightarrow\ 9\cdot\tfrac{16}3=48$$

**✅ Answer.** (D) $48$

**🔍 Does it make sense?** $\alpha+\beta=\frac{16}3$ lies between $8$ (at $P$) and $4$ (on $QR$) ✓.

**🩺 Postmortem**

- **Where students slip:** Taking one third from $P$.
- **Remember:** Centroid: two thirds from the corner.

</details>

---

<a id="jm2"></a>
### JM2 · Build the triangle from its centres

`JEE Main 2026 · 4 April, Shift 1` · single correct · ★★☆

![JM2 Build the triangle from its centres](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$A(1,2)$, the midpoint of $AB$ is $(5,-1)$, the centroid is $(3,4)$. The circumcentre is $(\alpha,\beta)$. Then $21(\alpha+\beta)$ is

- **(A)** $309$
- **(B)** $403$
- **(C)** $497$
- **(D)** $524$

**What it tests:** First the corners.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Midpoint gives $B$, centroid gives $C$. Then two perpendicular bisectors.

**2. What do the words tell me?**

- midpoint → $B=2M-A$
- centroid → $C=3G-A-B$

**3. What do I want, and what is equal to what?**

- I want: Circumcentre.
- **My strategy:** **$B$, $C$, two bisectors.**

**4. Which concept, and why?**

- centroid: Mean of the three corners. It divides each median $2:1$.
- circumcentre: Equally far from all corners: meeting point of the perpendicular bisectors.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#10-the-centres-of-a-triangle) · [Lesson 1: Every point has an address](./00-learn.md#1-every-point-has-an-address)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$B$, $C$, two bisectors.**

**Step 1.** Corners:

$$B=\underbrace{(9,-4)}_{\text{2M - A}},\qquad C=\underbrace{(-1,14)}_{\text{3G - A - B}}$$

**Step 2.** Bisectors:

$$\underbrace{4x-3y=23}_{\text{of AB}}\qquad\underbrace{x-6y=-48}_{\text{of AC}}\ \Rightarrow\ \Big(\tfrac{282}{21},\tfrac{215}{21}\Big)$$

**Step 3.** $21(\alpha+\beta)=497$

**✅ Answer.** (C) $497$

**🔍 Does it make sense?** The $21$ of the question appears below: a good sign ✓.

**🩺 Postmortem**

- **Where students slip:** Using the slope of $AB$ instead of the perpendicular one.
- **Remember:** Bisector: through the midpoint, direction of the side as normal.

</details>

---

<a id="jm3"></a>
### JM3 · A height that is a grid line

`JEE Main 2025 · 7 April, Shift 1` · single correct · ★☆☆

![JM3 A height that is a grid line](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

In triangle $ABC$ the sides $AB$ and $AC$ lie on $3y-x=2$ and $x+y=2$, and $B$, $C$ lie on the $x$-axis. $P$ is the orthocentre. The area of triangle $PBC$ is

- **(A)** $8$
- **(B)** $4$
- **(C)** $10$
- **(D)** $6$

**What it tests:** Use the horizontal side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** $BC$ is the $x$-axis. So the height from $A$ is a vertical line: half of the work is done.

**2. What do the words tell me?**

- $B$, $C$ on the axis → put $y=0$
- orthocentre → one more height

**3. What do I want, and what is equal to what?**

- I want: Area of $PBC$.
- **My strategy:** **Corners, vertical height, one more height.**

**4. Which concept, and why?**

- orthocentre: Meeting point of the three heights. Each height is perpendicular to a side and passes through the opposite corner.
- perpendicular: Slopes: $m_1m_2=-1$.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#10-the-centres-of-a-triangle) · [Lesson 2: Area from the coordinates](./00-learn.md#2-area-from-the-coordinates)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Corners, vertical height, one more height.**

**Step 1.** Corners:

$$A(1,1),\quad B(-2,0),\quad C(2,0)$$

**Step 2.** Heights:

$$\underbrace{x=1}_{\text{from A}}\qquad\underbrace{y=x+2}_{\text{from B, perpendicular to AC}}\ \Rightarrow\ P(1,3)$$

**Step 3.** Area: $\frac12\cdot4\cdot3=6$

**✅ Answer.** (D) $6$

**🔍 Does it make sense?** $P$ is above $A$: the triangle has an obtuse angle at $A$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking area $ABC=2$.
- **Remember:** Side on an axis: height is parallel to the other axis.

</details>

---

<a id="jm4"></a>
### JM4 · A line known by its normal

`JEE Main 2025 · 2 April, Shift 2` · single correct · ★★☆

![JM4 A line known by its normal](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The line $x+by+c=0$ forms with the axes a triangle of area $48$. The perpendicular from the origin makes $45^\circ$ with the positive $x$-axis. Then $b^2+c^2$ is

- **(A)** $90$
- **(B)** $83$
- **(C)** $93$
- **(D)** $97$

**What it tests:** The arrow (1, b).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The arrow of the coefficients $(1,b)$ is perpendicular to the line. If it points along $45^\circ$, then $b=1$.

**2. What do the words tell me?**

- perpendicular at $45^\circ$ → $(1,b)$ has slope $1$
- area $48$ → half of the product of the intercepts

**3. What do I want, and what is equal to what?**

- I want: $b^2+c^2$.
- **My strategy:** **$b$ from the direction, $c$ from the area.**

**4. Which concept, and why?**

- normal arrow: $ax+by+c=0$ has the perpendicular arrow $(a,b)$.

📖 **Not clear yet? Read:** [Lesson 7: The arrow (a, b)](./00-learn.md#7-the-arrow-a-b) · [Lesson 4: The equation is a test](./00-learn.md#4-the-equation-is-a-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$b$ from the direction, $c$ from the area.**

**Step 1.** Direction: $b=1$. Intercepts $-c$ and $-c$:

$$\tfrac12\underbrace{c^2}_{\text{both intercepts}}=48\ \Rightarrow\ c^2=96$$

**Step 2.** 

$$b^2+c^2=97$$

**✅ Answer.** (D) $97$

**🔍 Does it make sense?** With $45^\circ$ the triangle is isosceles ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $45^\circ$ as the angle of the **line**.
- **Remember:** Read: which one has the angle, the line or its normal?

</details>

---

<a id="jm5"></a>
### JM5 · Equilateral between two rails

`JEE Main 2025 · 22 January, Shift 2` · numerical value · ★★★

![JM5 Equilateral between two rails](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

Two parallel lines are $5$ units apart. $P$ lies between them, one unit from one of them. $PQR$ is equilateral, $Q$ on one line and $R$ on the other. Find $(QR)^2$.

**What it tests:** Angles and one side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $PQ$ goes up by $1$ to one rail, $PR$ goes down by $4$ to the other. Between them there are $60^\circ$. So if $PQ$ rises with the angle $\theta$, then $PR$ falls with $60^\circ-\theta$.

**2. What do the words tell me?**

- distances $1$ and $4$ → heights of $PQ$ and $PR$
- equilateral → same length $s$, $60^\circ$ between

**3. What do I want, and what is equal to what?**

- I want: $s^2$.
- **My strategy:** **$s\sin\theta=1$ and $s\sin(60^\circ-\theta)=4$.**

**4. Which concept, and why?**

- $\sin(60^\circ-\theta)$: $=\frac{\sqrt3}2\cos\theta-\frac12\sin\theta$

📖 **Not clear yet? Read:** [Lesson 5: The angle between two lines](./00-learn.md#5-the-angle-between-two-lines) · [Lesson 6: Walking along the line](./00-learn.md#6-walking-along-the-line)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$s\sin\theta=1$ and $s\sin(60^\circ-\theta)=4$.**

**Step 1.** Second:

$$\underbrace{\tfrac{\sqrt3}2s\cos\theta}_{\text{unknown}}-\underbrace{\tfrac12s\sin\theta}_{\text{= 1/2}}=4\ \Rightarrow\ s\cos\theta=\frac9{\sqrt3}=3\sqrt3$$

**Step 2.** Pythagoras:

$$s^2=\underbrace{1}_{\text{sine part}}+\underbrace{27}_{\text{cosine part}}=28$$

**✅ Answer.** $28$

**🔍 Does it make sense?** Formula for distances $a,b$: $s^2=\frac43(a^2+ab+b^2)=\frac43\cdot21=28$ ✓.

**🩺 Postmortem**

- **Where students slip:** Setting up coordinates for all three points: more unknowns.
- **Remember:** Two heights and the angle between: use $\theta$ and $60^\circ-\theta$.

</details>

---

<a id="jm6"></a>
### JM6 · The line farthest from home

`JEE Main 2025 · 3 April, Shift 2` · single correct · ★★☆

![JM6 The line farthest from home](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

All lines $x(3\lambda+1)+y(7\lambda+2)=17\lambda+5$ pass through a point $P$. $L$ is the one farthest from the origin. $d$ is the distance of $L$ from $(3,6)$. Then $d^2$ is

- **(A)** $10$
- **(B)** $20$
- **(C)** $15$
- **(D)** $30$

**What it tests:** Which line through P is farthest?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Sort by $\lambda$: two lines, they meet in $P$. The distance from the origin can never be larger than $OP$. It is equal when the line is perpendicular to $OP$.

**2. What do the words tell me?**

- parameter $\lambda$ → terms with and without $\lambda$
- farthest from the origin → perpendicular to $OP$

**3. What do I want, and what is equal to what?**

- I want: $d^2$.
- **My strategy:** **$P$, then the line perpendicular to $OP$.**

**4. Which concept, and why?**

- all lines through one point: $L_1+\lambda L_2=0$: every line passes the point where $L_1$ and $L_2$ meet.
- distance from a line: $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$

📖 **Not clear yet? Read:** [Lesson 9: All lines through one point](./00-learn.md#9-all-lines-through-one-point) · [Lesson 8: Foot and mirror image](./00-learn.md#8-foot-and-mirror-image) · [Lesson 14: Which tool? Least and greatest](./00-learn.md#14-which-tool-least-and-greatest)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$P$, then the line perpendicular to $OP$.**

**Step 1.** Point:

$$\underbrace{3x+7y=17}_{\text{with lambda}},\quad\underbrace{x+2y=5}_{\text{without}}\ \Rightarrow\ P(1,2)$$

**Step 2.** Line:

$$\underbrace{1}_{\text{x of P}}\cdot x+\underbrace{2}_{\text{y of P}}\cdot y=5\ \Rightarrow\ d=\frac{|3+12-5|}{\sqrt5}=2\sqrt5$$

**✅ Answer.** (B) $20$

**🔍 Does it make sense?** $x+2y=5$ belongs to $\lambda=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Minimising with calculus: long and not needed.
- **Remember:** Farthest line through $P$: normal is $OP$.

</details>

---

<a id="jm7"></a>
### JM7 · A vertical cut through a triangle

`JEE Main 2025 · 24 January, Shift 2` · single correct · ★★☆

![JM7 A vertical cut through a triangle](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The points $(\frac{11}2,\alpha)$ lie on or inside the triangle with the sides $x+y=11$, $x+2y=16$, $2x+3y=29$. The product of the smallest and the largest $\alpha$ is

- **(A)** $22$
- **(B)** $33$
- **(C)** $55$
- **(D)** $44$

**What it tests:** Enter and leave.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The points stand on the vertical line $x=5.5$. It enters the triangle through one side and leaves through another. The third side is not touched there.

**2. What do the words tell me?**

- $(\frac{11}2,\alpha)$ → vertical line $x=5.5$
- three sides → three heights: which two belong to the triangle?

**3. What do I want, and what is equal to what?**

- I want: Product.
- **My strategy:** **Corners first, then the two sides at $x=5.5$.**

**4. Which concept, and why?**

- inside a triangle: Between two sides, on the vertical line.

📖 **Not clear yet? Read:** [Lesson 4: The equation is a test](./00-learn.md#4-the-equation-is-a-test) · [Lesson 14: Which tool? Least and greatest](./00-learn.md#14-which-tool-least-and-greatest)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Corners first, then the two sides at $x=5.5$.**

**Step 1.** Corners:

$$\underbrace{(6,5)}_{\text{lines 1 and 2}}\quad\underbrace{(4,7)}_{\text{lines 1 and 3}}\quad\underbrace{(10,3)}_{\text{lines 2 and 3}}$$

**Step 2.** At $x=5.5$, left of $6$: only the sides at $(4,7)$:

$$\underbrace{\alpha=5.5}_{\text{x + y = 11}}\qquad\underbrace{\alpha=6}_{\text{2x + 3y = 29}}\ \Rightarrow\ 33$$

**✅ Answer.** (B) $33$

**🔍 Does it make sense?** $x+2y=16$ gives $5.25$: outside, below the triangle ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the smallest and the largest of the three heights.
- **Remember:** Draw the corners: which sides stand above this $x$?

</details>

---

<a id="jm8"></a>
### JM8 · Cut a rectangle into equal halves

`JEE Main 2026 · 23 January, Shift 1` · single correct · ★☆☆

![JM8 Cut a rectangle into equal halves](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A rectangle is bounded by $x=0$, $y=0$, $x=3$, $y=4$. The line $L$ is perpendicular to $3x+y+6=0$ and halves the area. The distance of $(\frac12,-5)$ from $L$ is

- **(A)** $\sqrt{10}$
- **(B)** $2\sqrt5$
- **(C)** $2\sqrt{10}$
- **(D)** $3\sqrt{10}$

**What it tests:** Through the centre.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** A line halves a rectangle exactly when it passes the centre.

**2. What do the words tell me?**

- two equal parts → through $(\frac32,2)$
- perpendicular → slope $\frac13$

**3. What do I want, and what is equal to what?**

- I want: Distance.
- **My strategy:** **Centre and slope give $L$.**

**4. Which concept, and why?**

- perpendicular: Slopes: $m_1m_2=-1$.
- distance from a line: $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$

📖 **Not clear yet? Read:** [Lesson 4: The equation is a test](./00-learn.md#4-the-equation-is-a-test) · [Lesson 14: Which tool? Least and greatest](./00-learn.md#14-which-tool-least-and-greatest)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Centre and slope give $L$.**

**Step 1.** Line:

$$\underbrace{x-3y}_{\text{perpendicular to 3x + y}}=\underbrace{\tfrac32-6}_{\text{centre put in}}\ \Rightarrow\ x-3y+\tfrac92=0$$

**Step 2.** Distance:

$$\frac{|\frac12+15+\frac92|}{\sqrt{10}}=\frac{20}{\sqrt{10}}=2\sqrt{10}$$

**✅ Answer.** (C) $2\sqrt{10}$

**🔍 Does it make sense?** The centre has the distance $0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating areas on both sides.
- **Remember:** Halving a rectangle, circle, parallelogram: through the centre.

</details>

---

<a id="jm9"></a>
### JM9 · Two statements about one point

`JEE Main 2026 · 22 January, Shift 2` · single correct · ★★☆

![JM9 Two statements about one point](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

S1: If $A(5,-1)$ and $B(-2,3)$ are two corners of a triangle with the orthocentre $(0,0)$, then the third corner is $(-4,-7)$. S2: If $2a,b,c$ are three consecutive terms of an A.P., then the lines $ax+by+c=0$ all pass through $(2,-2)$. What is right?

- **(A)** both are incorrect
- **(B)** only S2 is correct
- **(C)** both are correct
- **(D)** only S1 is correct

**What it tests:** Test, do not search.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Both statements give the result. So only check: perpendicular or not, zero or not.

**2. What do the words tell me?**

- orthocentre at the origin → $OC\perp AB$ and $OA\perp BC$
- A.P. → $2b=2a+c$

**3. What do I want, and what is equal to what?**

- I want: True or false, twice.
- **My strategy:** **Put the given points in.**

**4. Which concept, and why?**

- orthocentre: Meeting point of the three heights. Each height is perpendicular to a side and passes through the opposite corner.
- perpendicular: Arrows: product of the coordinates adds to $0$.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#10-the-centres-of-a-triangle) · [Lesson 9: All lines through one point](./00-learn.md#9-all-lines-through-one-point)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Put the given points in.**

**Step 1.** S1:

$$\underbrace{(-4,-7)\cdot(7,-4)=0}_{\text{OC and AB}}\qquad\underbrace{(5,-1)\cdot(2,10)=0}_{\text{OA and BC}}$$

True.

**Step 2.** S2:

$$2a-2b+c=\underbrace{0}_{\text{from 2b = 2a + c}}$$

True.

**✅ Answer.** (C) both are correct

**🔍 Does it make sense?** Two heights are enough, the third follows ✓.

**🩺 Postmortem**

- **Where students slip:** Solving for $C$ from the beginning: right, but three times as long.
- **Remember:** Result given: insert it.

</details>

---

<a id="jm10"></a>
### JM10 · Where do the midpoints run?

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★★☆

![JM10 Where do the midpoints run?](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A line through the meeting point of $4x+3y-1=0$ and $3x+4y-1=0$ cuts the axes in $P$ and $Q$. The locus of the midpoint of $PQ$ is

- **(A)** $x+y-7=0$
- **(B)** $x+y-14xy=0$
- **(C)** $2x+y+14xy=0$
- **(D)** $x+2y-14xy=0$

**What it tests:** Name the midpoint.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** If the midpoint is $(h,k)$, the intercepts are $2h$ and $2k$. Then the line is known, and it must pass the meeting point.

**2. What do the words tell me?**

- locus → equation between $h$ and $k$
- cuts the axes → intercept form

**3. What do I want, and what is equal to what?**

- I want: Equation for $(h,k)$.
- **My strategy:** **$\frac x{2h}+\frac y{2k}=1$ through $(\frac17,\frac17)$.**

**4. Which concept, and why?**

- locus: Name the point $(h,k)$, write the condition, rename to $x,y$.

📖 **Not clear yet? Read:** [Lesson 13: The path of a moving point](./00-learn.md#13-the-path-of-a-moving-point) · [Lesson 4: The equation is a test](./00-learn.md#4-the-equation-is-a-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **$\frac x{2h}+\frac y{2k}=1$ through $(\frac17,\frac17)$.**

**Step 1.** Meeting point:

$$\underbrace{\big(\tfrac17,\tfrac17\big)}_{\text{by symmetry x = y}}$$

**Step 2.** Condition:

$$\frac1{14h}+\frac1{14k}=1\ \Rightarrow\ h+k=14hk$$

**✅ Answer.** (B) $x+y-14xy=0$

**🔍 Does it make sense?** Midpoint for the line $x+y=\frac27$: $(\frac17,\frac17)$: $\frac27=\frac{14}{49}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the factor $2$ in the intercepts.
- **Remember:** Midpoint on the axes: intercepts $2h$, $2k$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Equal areas around a point

`IIT-JEE 2007` · single correct · ★☆☆

![JA1 Equal areas around a point](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$O(0,0)$, $P(3,4)$, $Q(6,0)$ are the corners of a triangle. $R$ lies inside, and the triangles $OPR$, $PQR$, $OQR$ have equal areas. The coordinates of $R$ are

- **(A)** $(\frac43,3)$
- **(B)** $(3,\frac23)$
- **(C)** $(3,\frac43)$
- **(D)** $(\frac43,\frac23)$

**What it tests:** Which centre is it?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Three equal parts: each is a third of the whole. Over the base $OQ$ the height is then one third of $4$. That is the centroid.

**2. What do the words tell me?**

- equal areas → each one third
- inside → only one point

**3. What do I want, and what is equal to what?**

- I want: $R$.
- **My strategy:** **Mean of the corners.**

**4. Which concept, and why?**

- centroid: Mean of the three corners. It divides each median $2:1$.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#10-the-centres-of-a-triangle) · [Lesson 2: Area from the coordinates](./00-learn.md#2-area-from-the-coordinates)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Mean of the corners.**

**Step 1.** Mean:

$$R=\Big(\underbrace{\tfrac{0+3+6}3}_{\text{x}},\ \underbrace{\tfrac{0+4+0}3}_{\text{y}}\Big)=\Big(3,\tfrac43\Big)$$

**✅ Answer.** (C) $(3,\frac43)$

**🔍 Does it make sense?** Area $OQR=\frac12\cdot6\cdot\frac43=4$, a third of $12$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating three areas with unknown coordinates.
- **Remember:** Three equal areas: centroid.

</details>

---

<a id="ja2"></a>
### JA2 · Is the reason really a reason?

`IIT-JEE 2007` · single correct · ★★☆

![JA2 Is the reason really a reason?](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$L_1:y-x=0$ and $L_2:2x+y=0$ meet $L_3:y+2=0$ in $P$ and $Q$. The bisector of the acute angle between $L_1$ and $L_2$ meets $L_3$ in $R$. Statement 1: $PR:RQ=2\sqrt2:\sqrt5$. Statement 2: In any triangle the bisector of an angle divides the triangle into two similar triangles. What is right?

- **(A)** both true, 2 explains 1
- **(B)** both true, 2 does not explain 1
- **(C)** 1 true, 2 false
- **(D)** 1 false, 2 true

**What it tests:** Bisector theorem.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** In the triangle $OPQ$ the bisector from $O$ divides the side $PQ$ in the ratio of the neighbour sides $OP:OQ$.

**2. What do the words tell me?**

- bisector meets the side → ratio $OP:OQ$
- any triangle … similar → test a simple triangle

**3. What do I want, and what is equal to what?**

- I want: True or false, twice.
- **My strategy:** **Lengths $OP$ and $OQ$. Then test statement 2.**

**4. Which concept, and why?**

- bisector: Divides the opposite side like the two sides beside it.

📖 **Not clear yet? Read:** [Lesson 11: Exactly in the middle: bisectors](./00-learn.md#11-exactly-in-the-middle-bisectors) · [Lesson 1: Every point has an address](./00-learn.md#1-every-point-has-an-address)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Lengths $OP$ and $OQ$. Then test statement 2.**

**Step 1.** Points: $P(-2,-2)$, $Q(1,-2)$.

$$PR:RQ=\underbrace{2\sqrt2}_{\text{OP}}:\underbrace{\sqrt5}_{\text{OQ}}$$

Statement 1 true.

**Step 2.** The angle at $O$ is acute, since $(-2)(1)+(-2)(-2)=2\gt0$: so the inner bisector is meant.

**Step 3.** Statement 2: the two parts have different angles in general: false.

**✅ Answer.** (C) Statement 1 true, statement 2 false

**🔍 Does it make sense?** Similar parts would need $\angle P=\angle Q$ ✓.

**🩺 Postmortem**

- **Where students slip:** Mixing up similar and in the ratio of the sides.
- **Remember:** Bisector: ratio of the sides, not similar parts.

</details>

---

<a id="ja3"></a>
### JA3 · Three points full of angles

`IIT-JEE 2008` · single correct · ★★★

![JA3 Three points full of angles](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$P=(-\sin(\beta-\alpha),-\cos\beta)$, $Q=(\cos(\beta-\alpha),\sin\beta)$, $R=(\cos(\beta-\alpha+\theta),\sin(\beta-\theta))$ with $0\lt\alpha,\beta,\theta\lt\frac\pi4$. Then

- **(A)** $P$ lies on the segment $RQ$
- **(B)** $Q$ lies on the segment $PR$
- **(C)** $R$ lies on the segment $QP$
- **(D)** $P,Q,R$ are non-collinear

**What it tests:** Write R with P and Q.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Open the sums in $R$: then $P$ and $Q$ appear. A point $mQ+nP$ lies on the line $PQ$ only if $m+n=1$.

**2. What do the words tell me?**

- positions on a line → factors must add to $1$

**3. What do I want, and what is equal to what?**

- I want: Do the three points lie on one line?
- **My strategy:** **$R=\cos\theta\cdot Q+\sin\theta\cdot P$.**

**4. Which concept, and why?**

- line through two points: $mQ+nP$ with $m+n=1$.
- $\cos\theta+\sin\theta$: Greater than $1$ for $0\lt\theta\lt\frac\pi2$.

📖 **Not clear yet? Read:** [Lesson 6: Walking along the line](./00-learn.md#6-walking-along-the-line) · [Lesson 2: Area from the coordinates](./00-learn.md#2-area-from-the-coordinates) · [Trigonometry, Lesson 6: Adding angles](../08-trigonometry/00-learn.md#6-adding-angles)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **$R=\cos\theta\cdot Q+\sin\theta\cdot P$.**

**Step 1.** Open:

$$\underbrace{\cos(\beta-\alpha)\cos\theta-\sin(\beta-\alpha)\sin\theta}_{\text{x of R}}\qquad\underbrace{\sin\beta\cos\theta-\cos\beta\sin\theta}_{\text{y of R}}$$

**Step 2.** Compare:

$$R=\underbrace{\cos\theta}_{\text{factor of Q}}\thinspace Q+\underbrace{\sin\theta}_{\text{factor of P}}\thinspace P,\qquad\cos\theta+\sin\theta\gt1$$

**✅ Answer.** (D) $P,Q,R$ are not on one line

**🔍 Does it make sense?** $\theta=0$ gives $R=Q$: but $0$ is excluded ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating a determinant with six angles.
- **Remember:** Many angles: open the brackets, recognise the old points.

</details>

---

<a id="ja4"></a>
### JA4 · Sixty degrees to a line

`IIT-JEE 2011` · single correct · ★★☆

![JA4 Sixty degrees to a line](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A line $L$ through $(3,-2)$ makes $60^\circ$ with $\sqrt3x+y=1$. $L$ also meets the $x$-axis. The equation of $L$ is

- **(A)** $y+\sqrt3x+2-3\sqrt3=0$
- **(B)** $y-\sqrt3x+2+3\sqrt3=0$
- **(C)** $\sqrt3y-x+3+2\sqrt3=0$
- **(D)** $\sqrt3y+x-3+2\sqrt3=0$

**What it tests:** Two lines are possible, one is excluded.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The given line has the direction $120^\circ$. Sixty degrees more or less gives $180^\circ$ or $60^\circ$. One of them never meets the $x$-axis.

**2. What do the words tell me?**

- makes $60^\circ$ → two directions
- also meets the $x$-axis → not horizontal

**3. What do I want, and what is equal to what?**

- I want: Equation.
- **My strategy:** **Think in directions, not in the formula.**

**4. Which concept, and why?**

- slope: $m=\tan$ of the direction angle.

📖 **Not clear yet? Read:** [Lesson 5: The angle between two lines](./00-learn.md#5-the-angle-between-two-lines) · [Lesson 3: Slope: how steep?](./00-learn.md#3-slope-how-steep) · [Lesson 4: The equation is a test](./00-learn.md#4-the-equation-is-a-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Think in directions, not in the formula.**

**Step 1.** Directions:

$$\underbrace{120^\circ+60^\circ=180^\circ}_{\text{horizontal: out}}\qquad\underbrace{120^\circ-60^\circ=60^\circ}_{\text{slope root 3}}$$

**Step 2.** Line:

$$y+2=\sqrt3(x-3)\ \Rightarrow\ y-\sqrt3x+2+3\sqrt3=0$$

**✅ Answer.** (B)

**🔍 Does it make sense?** $(3,-2)$: $-2-3\sqrt3+2+3\sqrt3=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the second line, or not using the last hint.
- **Remember:** Extra words in the question exclude one of two answers.

</details>

---

<a id="ja5"></a>
### JA5 · Two distances add up

`JEE Advanced 2014 · Paper 1` · numerical value · ★★★

![JA5 Two distances add up](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$d_1(P)$ and $d_2(P)$ are the distances of a point $P$ from the lines $x-y=0$ and $x+y=0$. Find the area of the region of all points $P$ in the first quadrant with $2\le d_1(P)+d_2(P)\le4$.

**What it tests:** Remove the bars.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** In the first quadrant $x+y$ is positive. Only $|x-y|$ has two cases. In each case the sum becomes very simple.

**2. What do the words tell me?**

- first quadrant → $x,y\ge0$
- $d_1+d_2$ → $\frac{|x-y|+x+y}{\sqrt2}$

**3. What do I want, and what is equal to what?**

- I want: Area.
- **My strategy:** **$|x-y|+x+y$ is twice the larger of $x$ and $y$.**

**4. Which concept, and why?**

- distance from a line: $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$
- bigger of two: $|x-y|+x+y=2\max(x,y)$

📖 **Not clear yet? Read:** [Lesson 8: Foot and mirror image](./00-learn.md#8-foot-and-mirror-image) · [Lesson 14: Which tool? Least and greatest](./00-learn.md#14-which-tool-least-and-greatest)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **$|x-y|+x+y$ is twice the larger of $x$ and $y$.**

**Step 1.** Sum:

$$d_1+d_2=\underbrace{\sqrt2\thinspace \max(x,y)}_{\text{twice the larger, over root 2}}\ \Rightarrow\ \sqrt2\le\max(x,y)\le2\sqrt2$$

**Step 2.** Area between two squares:

$$\underbrace{(2\sqrt2)^2}_{\text{large}}-\underbrace{(\sqrt2)^2}_{\text{small}}=8-2=6$$

**✅ Answer.** $6$

**🔍 Does it make sense?** The lines are perpendicular: in turned axes it is $|u|+|v|$ ✓.

**🩺 Postmortem**

- **Where students slip:** Drawing the region with four lines and losing corners.
- **Remember:** $\max(x,y)\le k$ in the first quadrant: a square.

</details>

---

<a id="ja6"></a>
### JA6 · From the orthocentre to the circle

`JEE Advanced 2021 · Paper 1` · single correct · ★★★

![JA6 From the orthocentre to the circle](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

Two sides of a triangle lie on the $x$-axis and on the line $x+y+1=0$. The orthocentre is $(1,1)$. The circle through the corners is

- **(A)** $x^2+y^2-3x+y=0$
- **(B)** $x^2+y^2+x+3y=0$
- **(C)** $x^2+y^2+2y-1=0$
- **(D)** $x^2+y^2+x+y=0$

**What it tests:** Walk backwards along the heights.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The height through $(1,1)$ perpendicular to the $x$-axis is $x=1$. Where it meets the **other** side, there is a corner. The same again with the second side.

**2. What do the words tell me?**

- orthocentre → both heights pass it
- circle through the corners → three points

**3. What do I want, and what is equal to what?**

- I want: Circle.
- **My strategy:** **Three corners from two heights, then insert.**

**4. Which concept, and why?**

- orthocentre: Meeting point of the three heights. Each height is perpendicular to a side and passes through the opposite corner.
- perpendicular: Slopes: $m_1m_2=-1$.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#10-the-centres-of-a-triangle) · [Lesson 4: The equation is a test](./00-learn.md#4-the-equation-is-a-test) · [Conic Sections, Lesson 2: The circle: Pythagoras, always](../07-conic-sections/00-learn.md#2-the-circle-pythagoras-always)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Three corners from two heights, then insert.**

**Step 1.** Corners:

$$\underbrace{(-1,0)}_{\text{both sides meet}}\quad\underbrace{(1,-2)}_{\text{x = 1 on the second side}}\quad\underbrace{(0,0)}_{\text{y = x on the x-axis}}$$

**Step 2.** Circle through $(0,0)$ and $(-1,0)$: $x^2+y^2+x+ky=0$. Insert $(1,-2)$:

$$\underbrace{1+4+1}_{\text{without k}}-2k=0\ \Rightarrow\ k=3$$

**✅ Answer.** (B) $x^2+y^2+x+3y=0$

**🔍 Does it make sense?** All options but (C) pass $(0,0)$; only (B) passes $(1,-2)$ and $(-1,0)$ ✓.

**🩺 Postmortem**

- **Where students slip:** Putting the corner on the wrong side: the height from $C$ meets $AB$ at its foot, not at a corner.
- **Remember:** Height perpendicular to one side starts at a corner on the other side.

</details>

---

<a id="ja7"></a>
### JA7 · A product of distances

`JEE Advanced 2021 · Paper 1` · numerical value · ★★★

![JA7 A product of distances](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$L_1:x\sqrt2+y-1=0$, $L_2:x\sqrt2-y+1=0$. $C$ is the locus of all points for which the product of the distances from $L_1$ and $L_2$ is $\lambda^2$. The line $y=2x+1$ meets $C$ in two points $R$ and $S$ with distance $\sqrt{270}$. Find $\lambda^2$.

**What it tests:** Difference of squares.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** In both lines $y-1$ appears, once with plus, once with minus. The product is a difference of squares. On the line $y=2x+1$ is $y-1=2x$: all becomes a number times $x^2$.

**2. What do the words tell me?**

- product of distances → $\frac{|2x^2-(y-1)^2|}3=\lambda^2$
- on $y=2x+1$ → $y-1=2x$

**3. What do I want, and what is equal to what?**

- I want: $\lambda^2$.
- **My strategy:** **Insert the line. Then $RS$ from the two values of $x$.**

**4. Which concept, and why?**

- distance from a line: $\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$
- length on a line: $\Delta x\cdot\sqrt{1+m^2}$

📖 **Not clear yet? Read:** [Lesson 8: Foot and mirror image](./00-learn.md#8-foot-and-mirror-image) · [Lesson 13: The path of a moving point](./00-learn.md#13-the-path-of-a-moving-point) · [Lesson 6: Walking along the line](./00-learn.md#6-walking-along-the-line)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Insert the line. Then $RS$ from the two values of $x$.**

**Step 1.** Insert:

$$\frac{|2x^2-\underbrace{4x^2}_{\text{(y-1) squared}}|}3=\frac{2x^2}3=\lambda^2$$

**Step 2.** Length:

$$RS=\underbrace{2|x|}_{\text{difference of x}}\sqrt5=\sqrt{270}\ \Rightarrow\ x^2=\frac{270}{20}=13.5\ \Rightarrow\ \lambda^2=9$$

**✅ Answer.** $9$

**🔍 Does it make sense?** $\sqrt{270}$ was chosen so that $\lambda=3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $\sqrt{1+m^2}$.
- **Remember:** Two points on a line: distance $=\Delta x\sqrt{1+m^2}$.

</details>

---

<a id="ja8"></a>
### JA8 · The perpendicular partner

`JEE Advanced 2021 · Paper 1` · numerical value · ★★★

![JA8 The perpendicular partner](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

With $C$ and $R,S$ from JA7: the perpendicular bisector of $RS$ meets $C$ in two points $R^\prime$ and $S^\prime$. $D$ is the square of the distance $R^\prime S^\prime$. Find $D$ (two decimals).

**What it tests:** The same work with another slope.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** $R$ and $S$ have opposite $x$. So the midpoint is $(0,1)$. The bisector has the slope $-\frac12$ and passes it: again $y-1$ is a multiple of $x$.

**2. What do the words tell me?**

- perpendicular bisector → through $(0,1)$, slope $-\frac12$

**3. What do I want, and what is equal to what?**

- I want: $D$.
- **My strategy:** **$y-1=-\frac x2$ into the equation of $C$.**

**4. Which concept, and why?**

- perpendicular: Slopes: $m_1m_2=-1$.

📖 **Not clear yet? Read:** [Lesson 3: Slope: how steep?](./00-learn.md#3-slope-how-steep) · [Lesson 8: Foot and mirror image](./00-learn.md#8-foot-and-mirror-image) · [Lesson 13: The path of a moving point](./00-learn.md#13-the-path-of-a-moving-point)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **$y-1=-\frac x2$ into the equation of $C$.**

**Step 1.** Insert:

$$\frac{|2x^2-\underbrace{\tfrac{x^2}4}_{\text{(y-1) squared}}|}3=9\ \Rightarrow\ x^2=\frac{27\cdot4}7=\frac{108}7$$

**Step 2.** Square of the distance:

$$D=\underbrace{4x^2}_{\text{delta x squared}}\cdot\underbrace{\tfrac54}_{\text{1 + m squared}}=5\cdot\frac{108}7=77.14$$

**✅ Answer.** $77.14$

**🔍 Does it make sense?** The method of JA7 without change ✓.

**🩺 Postmortem**

- **Where students slip:** Rounding $x$ early.
- **Remember:** Second question of a pair: reuse the equation.

</details>

---

<a id="ja9"></a>
### JA9 · A circle in a corner

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA9 A circle in a corner](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

In the triangle $ABC$ is $AB=1$, $AC=3$ and $\angle BAC=\frac\pi2$. A circle of radius $r\gt0$ touches the sides $AB$ and $AC$ and touches the circumcircle of the triangle from inside. Find $r$.

**What it tests:** Put the right angle at the origin.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Then the circle touches both axes: its centre is $(r,r)$. The circumcentre is the middle of the hypotenuse.

**2. What do the words tell me?**

- touches both sides → centre $(r,r)$
- touches from inside → centre distance $=R-r$

**3. What do I want, and what is equal to what?**

- I want: $r$.
- **My strategy:** **One equation: distance of the centres.**

**4. Which concept, and why?**

- right triangle: Circumcentre = middle of the hypotenuse, $R$ = half of it.

📖 **Not clear yet? Read:** [Lesson 1: Every point has an address](./00-learn.md#1-every-point-has-an-address) · [Lesson 14: Which tool? Least and greatest](./00-learn.md#14-which-tool-least-and-greatest) · [Conic Sections, Lesson 4: Two circles](../07-conic-sections/00-learn.md#4-two-circles)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **One equation: distance of the centres.**

**Step 1.** Centres:

$$\underbrace{\big(r-\tfrac12\big)^2+\big(r-\tfrac32\big)^2}_{\text{distance squared}}=\underbrace{\Big(\tfrac{\sqrt{10}}2-r\Big)^2}_{\text{R - r, squared}}$$

**Step 2.** Sort: $2r^2-4r=r^2-\sqrt{10}\thinspace r$, so

$$r=4-\sqrt{10}=0.84$$

**✅ Answer.** $0.84$

**🔍 Does it make sense?** The incircle has $r=\frac{1+3-\sqrt{10}}2=0.42$: exactly half ✓.

**🩺 Postmortem**

- **Where students slip:** Using $R+r$.
- **Remember:** Inside touching: $R-r$.

</details>

---

<a id="ja10"></a>
### JA10 · A point with weights

`JEE Advanced 2025 · Paper 1` · numerical value · ★★☆

![JA10 A point with weights](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$S$ is a point inside the triangle $PQR$ with $\vec{SP}+5\thinspace \vec{SQ}+6\thinspace \vec{SR}=\vec0$. $E$ and $F$ are the midpoints of $PR$ and $QR$. Find $\dfrac{EF}{ES}$.

**What it tests:** Split the six.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $6=1+5$. So $\vec{SR}$ can be given once to $P$ and five times to $Q$. Then midpoints appear.

**2. What do the words tell me?**

- midpoint $E$ of $PR$ → $\vec{SP}+\vec{SR}=2\vec{SE}$
- $F$ of $QR$ → $\vec{SQ}+\vec{SR}=2\vec{SF}$

**3. What do I want, and what is equal to what?**

- I want: Ratio.
- **My strategy:** **Group in pairs.**

**4. Which concept, and why?**

- midpoint: Two arrows to the ends add to twice the arrow to the middle.

📖 **Not clear yet? Read:** [Lesson 2: Area from the coordinates](./00-learn.md#2-area-from-the-coordinates) · [Lesson 10: The centres of a triangle](./00-learn.md#10-the-centres-of-a-triangle) · [Vector Algebra, Lesson 3: Points between points](../../../class-12/maths/10-vector-algebra/00-learn.md#3-points-between-points)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Group in pairs.**

**Step 1.** Group:

$$\underbrace{(\vec{SP}+\vec{SR})}_{\text{2 SE}}+5\underbrace{(\vec{SQ}+\vec{SR})}_{\text{2 SF}}=\vec0\ \Rightarrow\ \vec{SE}=-5\thinspace \vec{SF}$$

**Step 2.** So $S$ lies between $E$ and $F$: $ES=5$ parts, $SF=1$ part.

$$\frac{EF}{ES}=\frac65=1.2$$

**✅ Answer.** $1.20$

**🔍 Does it make sense?** The paper accepts $1.15$ to $1.25$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $\frac{ES}{SF}=5$.
- **Remember:** Weights: split the largest so that pairs arise.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2007 to 2025. Pure line questions are rare in the recent papers, so four older ones of IIT-JEE are included. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The questions up to 2014 are not in our paper folder and are retold from well-known versions. The papers of 2021 and 2022 were printed without answers, so these answers are our own work; for 2025 they were compared with the answer printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (coaching sheets, PYQs, test series). I'll add a
> full **🧭 Strategy + step-by-step solution** in this style and tag each with its difficulty and sub-topic
> (slope / forms / distance / family / bisector / pair-of-lines).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will be solved
> and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
