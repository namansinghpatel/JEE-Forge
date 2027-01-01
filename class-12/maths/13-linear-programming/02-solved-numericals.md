# Linear Programming — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $Z=ax+by$: objective function (what we want large or small). Constraints: the conditions. Feasible: allowed. LPP: linear programming problem.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Tables and chairs · [B2](#b2) Which side? · [B3](#b3) Linear? · [B4](#b4) First one · [B5](#b5) Two conditions · [B6](#b6) Both signs · [B7](#b7) Many points · [B8](#b8) No minimum · [B9](#b9) No region · [B10](#b10) Fractions · [B11](#b11) Find the corners · [B12](#b12) Diet · [B13](#b13) Cakes · [B14](#b14) Slope of the goal · [B15](#b15) Allowed or not

**🟡 Medium** — [M1](#m1) Minimum in an open region · [M2](#m2) Real corners · [M3](#m3) Two at least · [M4](#m4) Large numbers · [M5](#m5) One is not needed · [M6](#m6) Lamps · [M7](#m7) Screws · [M8](#m8) The same at two corners · [M9](#m9) Does it stop? · [M10](#m10) Against each other · [M11](#m11) Transport · [M12](#m12) Air tickets · [M13](#m13) Fertiliser · [M14](#m14) Both ends · [M15](#m15) Trips

**🔴 Advanced** — [A1](#a1) For which goal? · [A2](#a2) Whole plan · [A3](#a3) Nearest and farthest · [A4](#a4) Proof without a picture · [A5](#a5) Square on its corner · [A6](#a6) Find the limit · [A7](#a7) Slope as a goal · [A8](#a8) Count them · [A9](#a9) Area of the region · [A10](#a10) The weaker side · [A11](#a11) Price of an hour · [A12](#a12) Distances with corners · [A13](#a13) Powers · [A14](#a14) Known sums · [A15](#a15) Three unknowns

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Tables and chairs

![B1 Tables and chairs](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A dealer has $50\thinspace 000$ rupees and place for $60$ pieces. A table costs $2500$, a chair $500$. Profit: $250$ on a table, $75$ on a chair. How many of each?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- money and place → two conditions

**2. Which idea, and why?** Each limit gives one line.

📖 **Not clear yet? Read:** [Lesson 1: From words to signs](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $5x+y\le100$, $x+y\le60$, $Z=250x+75y$.

**Step 2.** $(20,0)$: $5000$; $(10,50)$: $6250$; $(0,60)$: $4500$.

**✅ Answer.** $10$ tables, $50$ chairs: $6250$

**🔍 Does it make sense?** $10\cdot2500+50\cdot500=50\thinspace000$. ✓

</details>

---

<a id="b2"></a>
### B2 · Which side?

![B2 Which side?](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$2x+3y\ge12$: are $(0,0)$ and $(3,3)$ in it?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "in it?" → put in

**2. Which idea, and why?** No drawing needed.

📖 **Not clear yet? Read:** [Lesson 2: One line cuts the world](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $0$; $15$.

**✅ Answer.** no; yes

**🔍 Does it make sense?** $6+9=15\ge12$. ✓

</details>

---

<a id="b3"></a>
### B3 · Linear?

![B3 Linear?](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Which can stand in an LPP: (a) $Z=xy$, (b) $Z=3x-2y$, (c) $x^2+y\le4$, (d) $x\ge2y$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- linear → first powers only

**2. Which idea, and why?** Otherwise the corner theorem is not valid.

📖 **Not clear yet? Read:** [Lesson 1: From words to signs](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** Only first powers, no products.

**✅ Answer.** (b) and (d)

**🔍 Does it make sense?** $x\ge2y$ is $x-2y\ge0$. ✓

</details>

---

<a id="b4"></a>
### B4 · First one

![B4 First one](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=3x+4y$; $x+y\le4$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- triangle region → three corners

**2. Which idea, and why?** The maximum is at a corner.

📖 **Not clear yet? Read:** [Lesson 4: Slide to the last corner](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $(0,0),(4,0),(0,4)$: $0,12,16$.

**✅ Answer.** $16$ at $(0,4)$

**🔍 Does it make sense?** $4\cdot4=16\gt12$. ✓

</details>

---

<a id="b5"></a>
### B5 · Two conditions

![B5 Two conditions](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=4x+y$; $x+y\le50$, $3x+y\le90$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- two conditions → crossing and smaller cuts

**2. Which idea, and why?** The smaller cut on each axis counts.

📖 **Not clear yet? Read:** [Lesson 4: Slide to the last corner](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $(30,0)$: $120$; $(20,30)$: $110$; $(0,50)$: $50$.

**✅ Answer.** $120$ at $(30,0)$

**🔍 Does it make sense?** $(20,30)$: $50$ and $90$. ✓

</details>

---

<a id="b6"></a>
### B6 · Both signs

![B6 Both signs](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Minimum of $Z=200x+500y$; $x+2y\ge10$, $3x+4y\le24$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- one $\ge$, one $\le$ → the strip between

**2. Which idea, and why?** Small triangle with three corners.

📖 **Not clear yet? Read:** [Lesson 4: Slide to the last corner](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $(0,5)$: $2500$; $(4,3)$: $2300$; $(0,6)$: $3000$.

**✅ Answer.** $2300$ at $(4,3)$

**🔍 Does it make sense?** $(4,3)$: $10$ and $24$. ✓

</details>

---

<a id="b7"></a>
### B7 · Many points

![B7 Many points](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Minimum and maximum of $Z=3x+9y$; $x+3y\le60$, $x+y\ge10$, $x\le y$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- equal value at two corners → whole edge

**2. Which idea, and why?** $3x+9y=3(x+3y)$ is parallel to the first line.

📖 **Not clear yet? Read:** [Lesson 5: A whole edge is best](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $(0,10)$: $90$; $(5,5)$: $60$; $(15,15)$ and $(0,20)$: $180$.

**✅ Answer.** min $60$ at $(5,5)$; max $180$ on the whole edge from $(15,15)$ to $(0,20)$

**🔍 Does it make sense?** $3\cdot60=180$. ✓

</details>

---

<a id="b8"></a>
### B8 · No minimum

![B8 No minimum](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Minimum of $Z=-50x+20y$; $2x-y\ge-5$, $3x+y\ge3$, $2x-3y\le12$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- minus in the goal, open region → test

**2. Which idea, and why?** With growing $x$ the value falls.

📖 **Not clear yet? Read:** [Lesson 6: The open field](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Corners $(0,5),(0,3),(1,0),(6,0)$; smallest $-300$.

**Step 2.** $-50x+20y\lt-300$ has feasible points, e.g. $(9,2)$: $-410$.

**✅ Answer.** no minimum

**🔍 Does it make sense?** $(9,2)$: $16\ge-5$, $29\ge3$, $12\le12$. ✓

**🩺 Where students slip.** $-300$.

</details>

---

<a id="b9"></a>
### B9 · No region

![B9 No region](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Minimum of $Z=3x+2y$; $x+y\ge8$, $3x+5y\le15$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $\ge8$ and $\le15$ → do they fight?

**2. Which idea, and why?** $3x+5y$ is at least $3(x+y)$.

📖 **Not clear yet? Read:** [Lesson 3: All laws together](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $3x+5y\ge3(x+y)\ge24$.

**✅ Answer.** no solution

**🔍 Does it make sense?** $24\gt15$. ✓

</details>

---

<a id="b10"></a>
### B10 · Fractions

![B10 Fractions](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=5x+3y$; $3x+5y\le15$, $5x+2y\le10$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- crossing with fractions → solve exactly

**2. Which idea, and why?** Reading from a drawing is not enough.

📖 **Not clear yet? Read:** [Lesson 4: Slide to the last corner](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Crossing: $\left(\frac{20}{19},\frac{45}{19}\right)$.

**✅ Answer.** $\frac{235}{19}$

**🔍 Does it make sense?** $\dfrac{100+135}{19}=\dfrac{235}{19}\gt10$. ✓

</details>

---

<a id="b11"></a>
### B11 · Find the corners

![B11 Find the corners](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

All corners of $x+y\le5$, $x\le3$, $y\le4$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- corners → cross pairs, test all

**2. Which idea, and why?** Some crossings lie outside.

📖 **Not clear yet? Read:** [Lesson 3: All laws together](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $(3,4)$ is **not** one: $7\gt5$.

**✅ Answer.** $(0,0),(3,0),(3,2),(1,4),(0,4)$

**🔍 Does it make sense?** $(3,2)$ and $(1,4)$: sum $5$. ✓

</details>

---

<a id="b12"></a>
### B12 · Diet

![B12 Diet](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Food P: $60$ rupees per kg, $3$ units A, $5$ units B. Food Q: $80$ rupees, $4$ units A, $2$ units B. Needed: at least $8$ A, $11$ B. Cheapest mixture?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "at least", cheapest → minimum

**2. Which idea, and why?** $Z=20(3x+4y)$ is parallel to the first line.

📖 **Not clear yet? Read:** [Lesson 7: A real plan](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $3x+4y\ge8$, $5x+2y\ge11$, $Z=60x+80y$.

**Step 2.** $\left(\frac83,0\right)$: $160$; $\left(2,\frac12\right)$: $160$; $\left(0,\frac{11}2\right)$: $440$.

**✅ Answer.** $160$; all points between $\left(\frac83,0\right)$ and $\left(2,\frac12\right)$

**🔍 Does it make sense?** $20\cdot8=160$. ✓

</details>

---

<a id="b13"></a>
### B13 · Cakes

![B13 Cakes](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Cake I needs $200$ g flour, $25$ g fat; cake II $100$ g flour, $50$ g fat. There are $5$ kg flour, $1$ kg fat. Largest number of cakes?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- kg and g → one unit

**2. Which idea, and why?** $5000$ g $:100$, $1000$ g $:25$.

📖 **Not clear yet? Read:** [Lesson 7: A real plan](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $2x+y\le50$, $x+2y\le40$.

**✅ Answer.** $30$ ($20$ and $10$)

**🔍 Does it make sense?** $40+10=50$; $20+20=40$. ✓

</details>

---

<a id="b14"></a>
### B14 · Slope of the goal

![B14 Slope of the goal](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$Z=3x+5y$: slope of the lines of equal $Z$? In which direction does $Z$ grow?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- slope of $Z$ → solve for $y$

**2. Which idea, and why?** All these lines are parallel.

📖 **Not clear yet? Read:** [Lesson 4: Slide to the last corner](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $y=-\frac35x+\frac Z5$.

**✅ Answer.** $-\frac35$; away from the origin, to the upper right

**🔍 Does it make sense?** $-\dfrac35\cdot5=-3$. ✓

</details>

---

<a id="b15"></a>
### B15 · Allowed or not

![B15 Allowed or not](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

$x+2y\le8$, $3x+2y\le12$: which of $(2,3),(3,1),(4,0),(3,2)$ are feasible?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- feasible → both conditions

**2. Which idea, and why?** One miss is enough to be out.

📖 **Not clear yet? Read:** [Lesson 2: One line cuts the world](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $(3,2)$: $9+4=13$.

**✅ Answer.** all but $(3,2)$

**🔍 Does it make sense?** $(2,3)$: $8$ and $12$: on both lines. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Minimum in an open region

![M1 Minimum in an open region](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Minimum of $Z=2x+3y$; $x+2y\ge6$, $x\ge1$, $y\ge1$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- only $\ge$ → open region

**2. Which idea, and why?** The minimum can exist, but must be tested.

**3. My strategy.** Corners, smallest value, test the line.

📖 **Not clear yet? Read:** [Lesson 6: The open field](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Test the corners: is $(1,1)$ one?

**Step 1.** $\left(1,\frac52\right)$: $9.5$; $(4,1)$: $11$. $2x+3y\lt9.5$ has no feasible point.

**✅ Answer.** $9.5$ at $\left(1,\frac52\right)$

**🔍 Does it make sense?** $2x+3y=\tfrac32(x+2y)+\tfrac12x\ge9+\tfrac12=9.5$. ✓

**🩺 Where students slip.** $(1,1)$: $1+2\lt6$.

</details>

---

<a id="m2"></a>
### M2 · Real corners

![M2 Real corners](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=50x+40y$; $2x+y\le100$, $x+2y\le80$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- two $\le$ → smaller cuts, crossing

**2. Which idea, and why?** Both must hold.

**3. My strategy.** Cuts, crossing, table.

📖 **Not clear yet? Read:** [Lesson 4: Slide to the last corner](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** On the axes: the smaller cuts.

**Step 1.** $(50,0)$: $2500$; $(40,20)$: $2800$; $(0,40)$: $1600$.

**✅ Answer.** $2800$ at $(40,20)$

**🔍 Does it make sense?** $(40,20)$: $100$ and $80$. ✓

**🩺 Where students slip.** $(0,80)$ or $(20,40)$.

</details>

---

<a id="m3"></a>
### M3 · Two at least

![M3 Two at least](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Minimum of $Z=10x+12y$; $4x+2y\ge40$, $2x+5y\ge50$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- two $\ge$ → larger cuts

**2. Which idea, and why?** Both must hold.

**3. My strategy.** Cuts, crossing, table, positive goal: minimum exists.

📖 **Not clear yet? Read:** [Lesson 6: The open field](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** On the axes: the larger cuts.

**Step 1.** $(0,20)$: $240$; $(6.25,7.5)$: $152.5$; $(25,0)$: $250$.

**✅ Answer.** $152.5$ at $(6.25,7.5)$

**🔍 Does it make sense?** $25+15=40$; $12.5+37.5=50$. ✓

**🩺 Where students slip.** $(10,0)$: $20\lt50$.

</details>

---

<a id="m4"></a>
### M4 · Large numbers

![M4 Large numbers](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=3000x+5000y$; $2x+y\le100$, $x+3y\le180$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- large numbers → solve, do not draw

**2. Which idea, and why?** A small error in the drawing costs the corner.

**3. My strategy.** Crossing, cuts, table.

📖 **Not clear yet? Read:** [Lesson 4: Slide to the last corner](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Solve both equations.

**Step 1.** $(50,0)$: $150\thinspace 000$; $(24,52)$: $332\thinspace 000$; $(0,60)$: $300\thinspace 000$.

**✅ Answer.** $332\thinspace 000$ at $(24,52)$

**🔍 Does it make sense?** $48+52=100$; $24+156=180$. ✓

**🩺 Where students slip.** $(36,48)$: $72+48\gt100$.

</details>

---

<a id="m5"></a>
### M5 · One is not needed

![M5 One is not needed](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Minimum of $Z=10x+12y$; $2x+y\ge4$, $3x+2y\ge5$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- two $\ge$ → does one do all the work?

**2. Which idea, and why?** A condition may be there for nothing.

**3. My strategy.** Draw both, drop the useless one.

📖 **Not clear yet? Read:** [Lesson 6: The open field](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Does the second line cut anything?

**Step 1.** $(0,4)$: $48$; $(2,0)$: $20$. Both obey $3x+2y\ge5$.

**✅ Answer.** $20$ at $(2,0)$

**🔍 Does it make sense?** $3x+2y\ge\tfrac32(2x+y)\ge6$. ✓

**🩺 Where students slip.** $(0,2.5)$.

</details>

---

<a id="m6"></a>
### M6 · Lamps

![M6 Lamps](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Lamp: $2$ h grinding, $3$ h spraying. Shade: $1$ h, $2$ h. Per day at most $12$ h grinding, $20$ h spraying. Profit $5$ and $3$. Best plan?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- hours per piece → two conditions

**2. Which idea, and why?** Each machine has its own limit.

**3. My strategy.** Table, signs, corners.

📖 **Not clear yet? Read:** [Lesson 7: A real plan](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $2x+y\le12$, $3x+2y\le20$.

**Step 1.** $x$ lamps, $y$ shades: $2x+y\le12$, $3x+2y\le20$, $Z=5x+3y$.

**Step 2.** Crossing: $y=12-2x$: $3x+24-4x=20$: $x=4$, $y=4$.

**Step 3.** $(6,0)$: $30$; $(4,4)$: $32$; $(0,10)$: $30$; $(0,0)$: $0$.

**Step 4.** $4$ lamps and $4$ shades: $32$.

**✅ Answer.** $4$ and $4$: $32$

**🔍 Does it make sense?** $8+4=12$; $12+8=20$. ✓

**🩺 Where students slip.** $(0,12)$: $24\gt20$.

</details>

---

<a id="m7"></a>
### M7 · Screws

![M7 Screws](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Packet A: $4$ min on the automatic, $6$ min on the hand machine; packet B: $6$ and $3$ min. Each machine runs $4$ h. Profit $0.70$ and $1.00$. Largest profit?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- minutes and hours → one unit

**2. Which idea, and why?** $4$ h $=240$ min.

**3. My strategy.** Table, signs, corners.

📖 **Not clear yet? Read:** [Lesson 7: A real plan](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $4$ h $=240$ min.

**Step 1.** $(40,0)$: $28$; $(30,20)$: $41$; $(0,40)$: $40$.

**✅ Answer.** $30$ of A, $20$ of B: $41$

**🔍 Does it make sense?** $120+120=240$; $180+60=240$; $21+20=41$. ✓

**🩺 Where students slip.** $4x+6y\le4$.

</details>

---

<a id="m8"></a>
### M8 · The same at two corners

![M8 The same at two corners](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Corners $(0,0),(5,0),(3,4),(0,5)$. $Z=px+qy$ with $p,q\gt0$ has its maximum at both $(3,4)$ and $(0,5)$. Relation of $p,q$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- maximum at two corners → equal values

**2. Which idea, and why?** $Z$ is parallel to this edge.

**3. My strategy.** Put in both, set equal, test the others.

📖 **Not clear yet? Read:** [Lesson 5: A whole edge is best](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Set equal.

**Step 1.** $Z(3,4)=3p+4q$, $Z(0,5)=5q$.

**Step 2.** Equal: $3p=q$.

**Step 3.** Test: $Z(5,0)=5p\lt5q=15p$: smaller.

**✅ Answer.** $q=3p$

**🔍 Does it make sense?** Edge slope $-\dfrac13$ and $-\dfrac pq=-\dfrac13$. ✓

**🩺 Where students slip.** $p=3q$.

</details>

---

<a id="m9"></a>
### M9 · Does it stop?

![M9 Does it stop?](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=-x+2y$; $x\ge3$, $x+y\ge5$, $x+2y\ge6$; $y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- only $\ge$, maximum asked → test

**2. Which idea, and why?** $y$ can grow without end.

**3. My strategy.** Corners, then look for a better point.

📖 **Not clear yet? Read:** [Lesson 6: The open field](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Largest corner value is $1$ at $(3,2)$. More possible?

**Step 1.** Corners $(6,0),(4,1),(3,2)$: $Z=-6,-2,1$.

**Step 2.** Open region: does $-x+2y\gt1$ have feasible points?

**Step 3.** $(3,10)$: $17$, and with larger $y$ always more: no maximum.

**✅ Answer.** no maximum

**🔍 Does it make sense?** $(3,10)$: $3$, $13$, $23$: all allowed. ✓

**🩺 Where students slip.** $1$.

</details>

---

<a id="m10"></a>
### M10 · Against each other

![M10 Against each other](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=x+y$; $x-y\le-1$, $-x+y\le0$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- almost the same left sides → compare

**2. Which idea, and why?** Two parallel lines, looking away from each other.

**3. My strategy.** Solve for $y$, compare.

📖 **Not clear yet? Read:** [Lesson 3: All laws together](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $y\ge x+1$ and $y\le x$.

**Step 1.** $x-y\le-1$ means $y\ge x+1$.

**Step 2.** $-x+y\le0$ means $y\le x$.

**Step 3.** No $y$ is at least $x+1$ and at most $x$: empty.

**✅ Answer.** no solution

**🔍 Does it make sense?** Added: $0\le-1$: wrong. ✓

**🩺 Where students slip.** Drawing only one.

</details>

---

<a id="m11"></a>
### M11 · Transport

![M11 Transport](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$P$ has $8$ units, $Q$ has $6$. $A,B,C$ need $5,5,4$. Costs per unit from $P$: $160,100,150$; from $Q$: $100,120,100$. Cheapest plan?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- supply and need → two letters are enough

**2. Which idea, and why?** The rest follows from the sums.

**3. My strategy.** All six amounts, all $\ge0$, cost, corners.

📖 **Not clear yet? Read:** [Lesson 7: A real plan](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** $x$ from $P$ to $A$, $y$ from $P$ to $B$; all others follow.

**Step 1.** $x+y\le8$, $x+y\ge4$, $x\le5$, $y\le5$; $Z=10x-70y+1900$.

**Step 2.** Best at $(0,5)$.

**✅ Answer.** $P$: $0,5,3$; $Q$: $5,0,1$; cost $1550$

**🔍 Does it make sense?** $500+450+500+100=1550$. ✓

**🩺 Where students slip.** Forgetting $8-x-y\le4$.

</details>

---

<a id="m12"></a>
### M12 · Air tickets

![M12 Air tickets](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

A plane has $200$ seats. Profit: executive $1000$, economy $600$. At least $20$ executive; economy at least $4$ times executive. Largest profit?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "at least $4$ times" → $y\ge4x$

**2. Which idea, and why?** Economy is the larger one.

**3. My strategy.** Three conditions, triangle, table.

📖 **Not clear yet? Read:** [Lesson 1: From words to signs](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $x\ge20$, $y\ge4x$, $x+y\le200$.

**Step 1.** $(20,80)$: $68\thinspace 000$; $(20,180)$: $128\thinspace 000$; $(40,160)$: $136\thinspace 000$.

**✅ Answer.** $40$ and $160$: $136\thinspace 000$

**🔍 Does it make sense?** $160=4\cdot40$; $200$ seats. ✓

**🩺 Where students slip.** $x\ge4y$.

</details>

---

<a id="m13"></a>
### M13 · Fertiliser

![M13 Fertiliser](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$F_1$: $10\%$ nitrogen, $6\%$ phosphoric acid, $6$ rupees per kg. $F_2$: $5\%$, $10\%$, $5$ rupees. At least $14$ kg of each are needed. Smallest cost?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- percent → decimal numbers

**2. Which idea, and why?** $10\%$ of $x$ kg is $0.1x$ kg.

**3. My strategy.** Two $\ge$, larger cuts, crossing.

📖 **Not clear yet? Read:** [Lesson 7: A real plan](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $0.1x+0.05y\ge14$; $0.06x+0.1y\ge14$.

**Step 1.** $(0,280)$: $1400$; $(100,80)$: $1000$; $\left(\frac{700}3,0\right)$: $1400$.

**✅ Answer.** $100$ kg and $80$ kg: $1000$

**🔍 Does it make sense?** $10+4=14$; $6+8=14$. ✓

**🩺 Where students slip.** $10x+5y\ge14$.

</details>

---

<a id="m14"></a>
### M14 · Both ends

![M14 Both ends](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Minimum and maximum of $Z=x+2y$; $x+2y\ge100$, $2x-y\le0$, $2x+y\le200$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- goal like the first condition → edge

**2. Which idea, and why?** $x+2y=100$ is the smallest value at all.

**3. My strategy.** Four corners, table, edge.

📖 **Not clear yet? Read:** [Lesson 5: A whole edge is best](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $Z$ is parallel to the first line.

**Step 1.** $(0,50)$: $100$; $(20,40)$: $100$; $(50,100)$: $250$; $(0,200)$: $400$.

**✅ Answer.** min $100$ on the edge from $(0,50)$ to $(20,40)$; max $400$ at $(0,200)$

**🔍 Does it make sense?** $20+80=100$; $(20,40)$: $2x=y$. ✓

**🩺 Where students slip.** Only one point for the minimum.

</details>

---

<a id="m15"></a>
### M15 · Trips

![M15 Trips](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Van I carries $3$ t for $6$ per trip, van II $5$ t for $8$. At least $15$ trips and at least $70$ t. Smallest cost? With whole trips?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "whole trips" → second answer

**2. Which idea, and why?** Half a trip does not exist.

**3. My strategy.** Corner, then whole points near it.

📖 **Not clear yet? Read:** [Lesson 7: A real plan](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $x+y\ge15$, $3x+5y\ge70$.

**Step 1.** $(0,15)$: $120$; $(2.5,12.5)$: $115$; $\left(\frac{70}3,0\right)$: $140$.

**Step 2.** Whole points near it: $(2,13)$: $116$.

**✅ Answer.** $115$; whole trips: $116$ at $(2,13)$

**🔍 Does it make sense?** $6+65=71\ge70$; $6x+8y$ is even: $115$ is impossible. ✓

**🩺 Where students slip.** $(15,0)$: only $45$ t.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · For which goal?

![A1 For which goal?](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

Region: $x+2y\le10$, $3x+y\le15$; $x,y\ge0$. For which $a$ has $Z=ax+y$ its maximum at $(4,3)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** The goal line is turned until another corner wins.

**2. What do the words tell me?**

- "for which $a$" → compare with the neighbours

**3. What do I want, and what is my plan?**

- I want: A range.
- **My strategy:** Corner value against both neighbours.

**4. Which idea, and why?** The winner changes exactly when $Z$ is **parallel to an edge**.

📖 **Not clear yet? Read:** [Lesson 8: Which corner wins?](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Slopes of the two edges.

**Step 1.** Value at $(4,3)$: $4a+3$.

**Step 2.** Neighbour $(5,0)$: $5a\le4a+3$: $a\le3$.

**Step 3.** Neighbour $(0,5)$: $5\le4a+3$: $a\ge\dfrac12$.

**Step 4.** $\dfrac12\le a\le3$.

**✅ Answer.** $\frac12\le a\le3$

**🔍 Does it make sense?** $a=1$: $7\gt5$, $7\gt5$. ✓

**🩺 Where students slip.** Only one side.

</details>

---

<a id="a2"></a>
### A2 · Whole plan

![A2 Whole plan](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

Maximum of $Z=5x+4y$; $6x+4y\le24$, $x+2y\le6$; $x,y\ge0$: (a) all numbers, (b) whole numbers?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** The best corner is not a whole point.

**2. What do the words tell me?**

- "whole numbers" → no rounding

**3. What do I want, and what is my plan?**

- I want: Two maxima.
- **My strategy:** Corner; upper limit; test whole points.

**4. Which idea, and why?** The best whole point can be **far** from the corner.

📖 **Not clear yet? Read:** [Lesson 9: Whole numbers only](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Do not round.

**Step 1.** (a) $\left(3,\frac32\right)$. (b) $(3,1)$: $19$; $(2,2)$: $18$; $(4,0)$: $20$.

**✅ Answer.** (a) $21$; (b) $20$ at $(4,0)$

**🔍 Does it make sense?** $6\cdot4=24\le24$; more than $20$ would need $21$, only at the corner. ✓

**🩺 Where students slip.** $(3,1)$: $19$.

</details>

---

<a id="a3"></a>
### A3 · Nearest and farthest

![A3 Nearest and farthest](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

$x+2y\ge5$, $2x+y\ge4$, $x+y\le6$; $x,y\ge0$. Smallest and largest value of $x^2+y^2$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Circles grow from the origin into a region.

**2. What do the words tell me?**

- $x^2+y^2$ → distance squared

**3. What do I want, and what is my plan?**

- I want: Both ends.
- **My strategy:** Foot on the edges, test; farthest corner.

**4. Which idea, and why?** Nearest can be **on an edge**, farthest is a corner.

📖 **Not clear yet? Read:** [Lesson 10: Other goals](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Square of the distance from the origin.

**Step 1.** Foot on $x+2y=5$: $(1,2)$, feasible: $5$.

**Step 2.** Corners $(6,0)$ and $(0,6)$: $36$.

**✅ Answer.** $5$; $36$

**🔍 Does it make sense?** $1+4=5$; $2\cdot1+2=4\ge4$. ✓

**🩺 Where students slip.** Foot on $2x+y=4$: not feasible.

</details>

---

<a id="a4"></a>
### A4 · Proof without a picture

![A4 Proof without a picture](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

Show with the conditions only: $2x+y\le100$, $x+2y\le80$ give $50x+40y\le2800$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** The maximum is proved without a drawing.

**2. What do the words tell me?**

- conditions given, limit wanted → combine them

**3. What do I want, and what is my plan?**

- I want: Proof.
- **My strategy:** Two multipliers, two equations, add.

**4. Which idea, and why?** Multipliers $\ge0$ **keep the sign** $\le$.

📖 **Not clear yet? Read:** [Lesson 11: Proof without a picture](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Multipliers $u,v$: $2u+v=50$, $u+2v=40$.

**Step 1.** Wanted: $u(2x+y)+v(x+2y)=50x+40y$.

**Step 2.** $2u+v=50$, $u+2v=40$: $u=20$, $v=10$.

**Step 3.** $50x+40y\le20\cdot100+10\cdot80=2800$.

**Step 4.** Equality needs both: $(40,20)$.

**✅ Answer.** $20\cdot$ I $+10\cdot$ II; equality at $(40,20)$

**🔍 Does it make sense?** $2000+800=2800$. ✓

**🩺 Where students slip.** Negative multipliers.

</details>

---

<a id="a5"></a>
### A5 · Square on its corner

![A5 Square on its corner](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

$\lvert x\rvert+\lvert y\rvert\le4$. Largest value of $3x-5y$? Area of the region?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A square stands on its corner.

**2. What do the words tell me?**

- $\lvert x\rvert+\lvert y\rvert$ → corners on the axes

**3. What do I want, and what is my plan?**

- I want: Maximum and area.
- **My strategy:** Four corners, table, diagonals.

**4. Which idea, and why?** $3x-5y\le5(\lvert x\rvert+\lvert y\rvert)$.

📖 **Not clear yet? Read:** [Lesson 10: Other goals](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Corners on the axes.

**Step 1.** Corners $(\pm4,0)$, $(0,\pm4)$.

**Step 2.** $3x-5y$: $12,-12,-20,20$: largest $20$ at $(0,-4)$.

**Step 3.** Area: half the product of the diagonals: $\dfrac{8\cdot8}2=32$.

**✅ Answer.** $20$; $32$

**🔍 Does it make sense?** $5\cdot4=20$. ✓

**🩺 Where students slip.** $8\cdot4=32$ as $3\cdot4+5\cdot4$.

</details>

---

<a id="a6"></a>
### A6 · Find the limit

![A6 Find the limit](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

$x+y\ge k$, $x+2y\ge8$; $x,y\ge0$. The minimum of $2x+3y$ is $14$. $k$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A limit moves until the minimum is right.

**2. What do the words tell me?**

- unknown in a condition → corner with $k$

**3. What do I want, and what is my plan?**

- I want: $k$.
- **My strategy:** Corner with $k$, value, equation, test the case.

**4. Which idea, and why?** Which corner wins **depends on** $k$.

📖 **Not clear yet? Read:** [Lesson 8: Which corner wins?](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** For $4\le k\le8$ the corner is $(2k-8,8-k)$.

**Step 1.** $2(2k-8)+3(8-k)=k+8$. For $k\lt4$: $12$; for $k\gt8$: $2k\gt16$.

**✅ Answer.** $k=6$

**🔍 Does it make sense?** $k=6$: $(4,2)$: $8+6=14$. ✓

**🩺 Where students slip.** $k=7$ from $2k=14$.

</details>

---

<a id="a7"></a>
### A7 · Slope as a goal

![A7 Slope as a goal](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

$x+y\le4$, $x\ge1$, $y\ge0$. Range of $\frac{y+2}{x+1}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A line turns about a fixed point over a triangle.

**2. What do the words tell me?**

- fraction of this kind → slope

**3. What do I want, and what is my plan?**

- I want: Range.
- **My strategy:** Fixed point, corners, smallest and largest slope.

**4. Which idea, and why?** A turning line leaves the region at a **corner**.

📖 **Not clear yet? Read:** [Lesson 10: Other goals](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Slope from $(-1,-2)$ to the point.

**Step 1.** Corners of the region: $(1,0),(4,0),(1,3)$.

**Step 2.** $\dfrac{y+2}{x+1}$ is the slope of the line from $(-1,-2)$.

**Step 3.** Corners: $\dfrac22=1$, $\dfrac25$, $\dfrac52$.

**Step 4.** The line turns from the lowest to the highest corner: $\dfrac25$ to $\dfrac52$.

**✅ Answer.** from $\frac25$ to $\frac52$

**🔍 Does it make sense?** Every $m$ between is reached. ✓

**🩺 Where students slip.** Not linear, so not at corners.

</details>

---

<a id="a8"></a>
### A8 · Count them

![A8 Count them](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

How many whole-number points has $3x+2y\le12$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Points of a grid in a triangle.

**2. What do the words tell me?**

- "how many" → column by column

**3. What do I want, and what is my plan?**

- I want: Number.
- **My strategy:** For each $x$: largest whole $y$, plus one.

**4. Which idea, and why?** $y=0$ **counts**, too.

📖 **Not clear yet? Read:** [Lesson 9: Whole numbers only](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Column by column.

**Step 1.** $y\le\dfrac{12-3x}2$.

**Step 2.** $x=0$: $0$ to $6$: $7$. $x=1$: to $4$: $5$. $x=2$: to $3$: $4$.

**Step 3.** $x=3$: to $1$: $2$. $x=4$: $1$.

**Step 4.** Sum $19$.

**✅ Answer.** $19$

**🔍 Does it make sense?** $7+5+4+2+1=19$. ✓

**🩺 Where students slip.** Area $12$.

</details>

---

<a id="a9"></a>
### A9 · Area of the region

![A9 Area of the region](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

Area of $x+2y\le10$, $3x+y\le15$; $x,y\ge0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A four-sided region.

**2. What do the words tell me?**

- area → corners

**3. What do I want, and what is my plan?**

- I want: Area.
- **My strategy:** Corners, two triangles, add.

**4. Which idea, and why?** Each triangle has one side **on an axis**.

📖 **Not clear yet? Read:** [Lesson 10: Other goals](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Corners $(0,0),(5,0),(4,3),(0,5)$.

**Step 1.** Cut the region from $O$: triangle $(0,0),(5,0),(4,3)$: $\dfrac12\cdot5\cdot3=7.5$.

**Step 2.** Triangle $(0,0),(4,3),(0,5)$: $\dfrac12\cdot5\cdot4=10$.

**Step 3.** Together $17.5$.

**✅ Answer.** $17.5$

**🔍 Does it make sense?** $15+20=35$, half of it. ✓

**🩺 Where students slip.** $5\cdot5$.

</details>

---

<a id="a10"></a>
### A10 · The weaker side

![A10 The weaker side](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

$x+y\le10$; $x,y\ge0$. Make the **smaller** of $x+2y$ and $3x+y$ as large as possible.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Two goals pull in different directions.

**2. What do the words tell me?**

- "the smaller as large as possible" → equal

**3. What do I want, and what is my plan?**

- I want: Point and value.
- **My strategy:** Edge, one letter, set equal.

**4. Which idea, and why?** If one is smaller, we can still **help it**.

📖 **Not clear yet? Read:** [Lesson 12: Two goals, three unknowns](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** On $x+y=10$ one grows, one falls.

**Step 1.** On $x+y=10$: $x+2y=20-x$, $3x+y=10+2x$.

**Step 2.** One falls, one grows: best where they are equal: $x=\dfrac{10}3$.

**Step 3.** $y=\dfrac{20}3$, value $\dfrac{50}3$.

**Step 4.** No better point: $2(x+2y)+(3x+y)=5(x+y)\le50$.

**✅ Answer.** $\frac{50}3$ at $\left(\frac{10}3,\frac{20}3\right)$

**🔍 Does it make sense?** $\dfrac{10}3+\dfrac{40}3=\dfrac{50}3$; $10+\dfrac{20}3=\dfrac{50}3$. ✓

**🩺 Where students slip.** Best of only one.

</details>

---

<a id="a11"></a>
### A11 · Price of an hour

![A11 Price of an hour](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

Lamps again: $2x+y\le12$, $3x+2y\le20$, $Z=5x+3y$ (maximum $32$). What is one more hour of grinding worth? Of spraying?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Prove the maximum $32$ with multipliers. What do the multipliers tell?

📖 **Not clear yet? Read:** [Lesson 11: Proof without a picture](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Two equations for $u,v$; test with one hour more.

> **Key idea.** Multipliers: $2u+3v=5$, $u+2v=3$.

**Step 1.** $u=v=1$.

**Step 2.** Check: $13,20$: $(6,1)$: $33$; $12,21$: $(3,6)$: $33$.

**✅ Answer.** $1$ each

**🔍 Does it make sense?** $12+20=32$; $30+3=33$; $15+18=33$. ✓

**🩺 Where students slip.** $5$ or $3$.

</details>

---

<a id="a12"></a>
### A12 · Distances with corners

![A12 Distances with corners](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

Smallest value of $\lvert x-2\rvert+\lvert y-3\rvert$, if $x+y\ge9$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Can you take away the bars with an inequality that is always true?

📖 **Not clear yet? Read:** [Lesson 10: Other goals](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Inequality, condition, equality.

> **Key idea.** $\lvert u\rvert\ge u$.

**Step 1.** $\lvert x-2\rvert\ge x-2$, $\lvert y-3\rvert\ge y-3$.

**Step 2.** Sum $\ge x+y-5\ge9-5=4$.

**Step 3.** Equality for $x\ge2$, $y\ge3$, $x+y=9$, for example $(4,5)$.

**✅ Answer.** $4$, e.g. at $(4,5)$

**🔍 Does it make sense?** $2+2=4$. ✓

**🩺 Where students slip.** $\frac4{\sqrt2}$ (straight distance).

</details>

---

<a id="a13"></a>
### A13 · Powers

![A13 Powers](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

$x+2y\le8$, $3x+2y\le12$; $x,y\ge0$. Largest value of $4^x\cdot8^y$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Write everything with one base. What is the real goal then?

📖 **Not clear yet? Read:** [Lesson 10: Other goals](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Base $2$, corners for the exponent, power.

> **Key idea.** $2^{2x+3y}$.

**Step 1.** $4^x\cdot8^y=2^{2x}\cdot2^{3y}=2^{2x+3y}$.

**Step 2.** Corners $(0,0),(4,0),(2,3),(0,4)$: $2x+3y=0,8,13,12$.

**Step 3.** Largest: $2^{13}=8192$.

**✅ Answer.** $2^{13}=8192$

**🔍 Does it make sense?** $16\cdot512=8192$. ✓

**🩺 Where students slip.** $4^4$.

</details>

---

<a id="a14"></a>
### A14 · Known sums

![A14 Known sums](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

$1\le x+y\le3$ and $-1\le x-y\le4$. Range of $4x+2y$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Build $4x+2y$ from the two known sums only.

📖 **Not clear yet? Read:** [Lesson 11: Proof without a picture](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Two multipliers, then the limits.

> **Key idea.** Write it as $u(x+y)+v(x-y)$.

**Step 1.** $4x+2y=u(x+y)+v(x-y)$: $u+v=4$, $u-v=2$: $u=3$, $v=1$.

**Step 2.** Smallest: $3\cdot1+(-1)=2$.

**Step 3.** Largest: $3\cdot3+4=13$.

**✅ Answer.** from $2$ to $13$

**🔍 Does it make sense?** $x+y=3$, $x-y=4$: $(3.5,-0.5)$: $14-1=13$. ✓

**🩺 Where students slip.** First ranges of $x$ and of $y$: too wide.

</details>

---

<a id="a15"></a>
### A15 · Three unknowns

![A15 Three unknowns](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

$x+y+z=10$, $x\le4$, $y\le5$; $x,y,z\ge0$. Smallest value of $2x+3y+4z$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

One unknown is superfluous. What does its sign say then?

📖 **Not clear yet? Read:** [Lesson 12: Two goals, three unknowns](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Remove $z$, new goal, corners.

> **Key idea.** $z=10-x-y$.

**Step 1.** $z=10-x-y\ge0$: $x+y\le10$: always true here.

**Step 2.** Goal: $2x+3y+40-4x-4y=40-2x-y$.

**Step 3.** $x$ and $y$ as large as possible: $x=4$, $y=5$: $z=1$.

**Step 4.** $40-8-5=27$.

**✅ Answer.** $27$

**🔍 Does it make sense?** $8+15+4=27$. ✓

**🩺 Where students slip.** $x=10$: not allowed.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
