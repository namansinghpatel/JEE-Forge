# Determinants — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\lvert A\rvert$, $\det A$, $\Delta$: determinant. $M_{ij}$ minor, $A_{ij}$ cofactor. $R_i$ row, $C_j$ column. $n$: order.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Two by two · [B2](#b2) Three by three · [B3](#b3) Equal values · [B4](#b4) One cofactor · [B5](#b5) By the second row · [B6](#b6) From four · [B7](#b7) Triangle · [B8](#b8) Given area · [B9](#b9) Line · [B10](#b10) Adjoint · [B11](#b11) Inverse · [B12](#b12) Cramer · [B13](#b13) Three equations · [B14](#b14) Without expanding · [B15](#b15) Look first

**🟡 Medium** — [M1](#m1) Common sum · [M2](#m2) Three differences · [M3](#m3) Hidden twin · [M4](#m4) Adjoint numbers · [M5](#m5) All cases · [M6](#m6) More than zero · [M7](#m7) One root is known · [M8](#m8) Between · [M9](#m9) Given product · [M10](#m10) Sign · [M11](#m11) Ones and more · [M12](#m12) Geometric · [M13](#m13) Back to A · [M14](#m14) At the market · [M15](#m15) Sum of determinants

**🔴 Advanced** — [A1](#a1) Limit · [A2](#a2) Powers of roots · [A3](#a3) Long chain · [A4](#a4) Largest · [A5](#a5) Omega · [A6](#a6) Angles · [A7](#a7) Third derivative · [A8](#a8) Perfect cube · [A9](#a9) Skew · [A10](#a10) Two matrices · [A11](#a11) Meet in one point · [A12](#a12) Cosines · [A13](#a13) Infinitely many · [A14](#a14) One letter · [A15](#a15) True?

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Two by two

![B1 Two by two](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Values: (a) $\begin{vmatrix}2&4\cr -1&2\end{vmatrix}$, (b) $\begin{vmatrix}\cos\theta&-\sin\theta\cr \sin\theta&\cos\theta\end{vmatrix}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- bars around $2\times2$ → cross products

**2. Which idea, and why?** Main diagonal minus the other.

📖 **Not clear yet? Read:** [Lesson 1: One number for a table](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $ad-bc$.

**✅ Answer.** (a) $8$; (b) $1$

**🔍 Does it make sense?** $4+4=8$; $\cos^2+\sin^2=1$. ✓

</details>

---

<a id="b2"></a>
### B2 · Three by three

![B2 Three by three](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}3&-1&-2\cr 0&0&-1\cr 3&-5&0\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- a row with two zeros → use it

**2. Which idea, and why?** Only one product is left.

📖 **Not clear yet? Read:** [Lesson 1: One number for a table](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** Second row: only $-1$ at place $(2,3)$, sign minus.

**✅ Answer.** $-12$

**🔍 Does it make sense?** $-(-1)\cdot(3\cdot(-5)-(-1)\cdot3)=-12$. ✓

</details>

---

<a id="b3"></a>
### B3 · Equal values

![B3 Equal values](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}2&4\cr 5&1\end{vmatrix}=\begin{vmatrix}2x&4\cr 6&x\end{vmatrix}$. $x$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- two determinants equal → two numbers equal

**2. Which idea, and why?** Then an ordinary equation.

📖 **Not clear yet? Read:** [Lesson 1: One number for a table](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $-18=2x^2-24$.

**✅ Answer.** $\pm\sqrt3$

**🔍 Does it make sense?** $2\cdot3-24=-18$. ✓

</details>

---

<a id="b4"></a>
### B4 · One cofactor

![B4 One cofactor](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

$\Delta=\begin{vmatrix}5&3&8\cr 2&0&1\cr 1&2&3\end{vmatrix}$. Minor and cofactor of $a_{23}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- $a_{23}$ → cross out row $2$, column $3$

**2. Which idea, and why?** $2+3$ is odd: minus.

📖 **Not clear yet? Read:** [Lesson 2: The finger that crosses out](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\begin{vmatrix}5&3\cr 1&2\end{vmatrix}=7$, sign minus.

**✅ Answer.** $7$; $-7$

**🔍 Does it make sense?** $10-3=7$. ✓

</details>

---

<a id="b5"></a>
### B5 · By the second row

![B5 By the second row](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find $\Delta=\begin{vmatrix}5&3&8\cr 2&0&1\cr 1&2&3\end{vmatrix}$ with the cofactors of the second row.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "with the cofactors of the second row" → elements times cofactors

**2. Which idea, and why?** Any row gives the same value.

📖 **Not clear yet? Read:** [Lesson 2: The finger that crosses out](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $A_{21}=7$, $A_{22}=7$, $A_{23}=-7$.

**✅ Answer.** $7$

**🔍 Does it make sense?** $2\cdot7+0+1\cdot(-7)=7$. ✓

</details>

---

<a id="b6"></a>
### B6 · From four

![B6 From four](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$A$ of order $3$, $\lvert A\rvert=4$. $\lvert2A\rvert$, $\lvert A^T\rvert$, $\lvert A^{-1}\rvert$, $\lvert A^2\rvert$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- order $3$ → factor $2^3$

**2. Which idea, and why?** $2$ leaves every row once.

📖 **Not clear yet? Read:** [Lesson 4: The number you can see](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $2^3$.

**✅ Answer.** $32$, $4$, $\frac14$, $16$

**🔍 Does it make sense?** $8\cdot4=32$. ✓

**🩺 Where students slip.** $8$.

</details>

---

<a id="b7"></a>
### B7 · Triangle

![B7 Triangle](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Area of the triangle $(3,8)$, $(-4,2)$, $(5,1)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- three points → half the determinant

**2. Which idea, and why?** The value may be negative, the area not.

📖 **Not clear yet? Read:** [Lesson 6: Three points](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\frac12\lvert3(2-1)-8(-4-5)+1(-4-10)\rvert$.

**✅ Answer.** $\frac{61}2$

**🔍 Does it make sense?** $3+72-14=61$. ✓

</details>

---

<a id="b8"></a>
### B8 · Given area

![B8 Given area](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

The triangle $(k,0)$, $(4,0)$, $(0,2)$ has the area $4$. $k$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- area given → $\pm$

**2. Which idea, and why?** The bars allow two values.

📖 **Not clear yet? Read:** [Lesson 6: Three points](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\lvert8-2k\rvert=8$.

**✅ Answer.** $0$ or $8$

**🔍 Does it make sense?** $k=0$: $\dfrac12\cdot4\cdot2=4$. ✓

</details>

---

<a id="b9"></a>
### B9 · Line

![B9 Line](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Line through $(1,2)$ and $(3,6)$ with a determinant?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- line by determinant → area zero

**2. Which idea, and why?** $(x,y)$ lies on the line with the two points.

📖 **Not clear yet? Read:** [Lesson 6: Three points](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $\begin{vmatrix}x&y&1\cr 1&2&1\cr 3&6&1\end{vmatrix}=-4x+2y$.

**✅ Answer.** $y=2x$

**🔍 Does it make sense?** $2=2\cdot1$, $6=2\cdot3$. ✓

</details>

---

<a id="b10"></a>
### B10 · Adjoint

![B10 Adjoint](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{adj}\begin{pmatrix}1&2\cr 3&4\end{pmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- adj of $2\times2$ → swap and signs

**2. Which idea, and why?** Cofactors turned over.

📖 **Not clear yet? Read:** [Lesson 7: The inverse from cofactors](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Swap, change signs.

**✅ Answer.** $\begin{pmatrix}4&-2\cr -3&1\end{pmatrix}$

**🔍 Does it make sense?** $1\cdot4+2\cdot(-3)=-2=\Delta$. ✓

</details>

---

<a id="b11"></a>
### B11 · Inverse

![B11 Inverse](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Inverse of $\begin{pmatrix}1&3&3\cr 1&4&3\cr 1&3&4\end{pmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- inverse $3\times3$ → nine cofactors

**2. Which idea, and why?** $\Delta=1$: nothing to divide.

📖 **Not clear yet? Read:** [Lesson 7: The inverse from cofactors](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\Delta=1$: cofactors, turned over.

**✅ Answer.** $\begin{pmatrix}7&-3&-3\cr -1&1&0\cr -1&0&1\end{pmatrix}$

**🔍 Does it make sense?** $7-3-3=1$. ✓

</details>

---

<a id="b12"></a>
### B12 · Cramer

![B12 Cramer](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

$2x-y=-2$, $3x+4y=3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "Cramer" → replace a column

**2. Which idea, and why?** The right side takes the place of $x$ or $y$.

📖 **Not clear yet? Read:** [Lesson 9: Equations: one, none, many](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\Delta=11$, $\Delta_1=-5$, $\Delta_2=12$.

**✅ Answer.** $x=-\frac5{11}$, $y=\frac{12}{11}$

**🔍 Does it make sense?** $-\dfrac{10}{11}-\dfrac{12}{11}=-2$. ✓

</details>

---

<a id="b13"></a>
### B13 · Three equations

![B13 Three equations](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

$3x-2y+3z=8$, $2x+y-z=1$, $4x-3y+2z=4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- three equations → four determinants

**2. Which idea, and why?** All have the same $\Delta$ below.

📖 **Not clear yet? Read:** [Lesson 9: Equations: one, none, many](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\Delta=-17$, $\Delta_1=-17$, $\Delta_2=-34$, $\Delta_3=-51$.

**✅ Answer.** $(1,2,3)$

**🔍 Does it make sense?** $3-4+9=8$; $2+2-3=1$; $4-6+6=4$. ✓

</details>

---

<a id="b14"></a>
### B14 · Without expanding

![B14 Without expanding](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}a-b&b-c&c-a\cr b-c&c-a&a-b\cr c-a&a-b&b-c\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "without expanding" → look at the sums

**2. Which idea, and why?** All differences cancel.

📖 **Not clear yet? Read:** [Lesson 3: What may you do with the rows?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** Add all columns: zero column.

**✅ Answer.** $0$

**🔍 Does it make sense?** $(a-b)+(b-c)+(c-a)=0$. ✓

</details>

---

<a id="b15"></a>
### B15 · Look first

![B15 Look first](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}102&18&36\cr 1&3&4\cr 17&3&6\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- large numbers → search a multiple

**2. Which idea, and why?** Proportional rows give zero.

📖 **Not clear yet? Read:** [Lesson 3: What may you do with the rows?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $R_1=6R_3$.

**✅ Answer.** $0$

**🔍 Does it make sense?** $6\cdot17=102$, $6\cdot3=18$, $6\cdot6=36$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Common sum

![M1 Common sum](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Show $\begin{vmatrix}x+4&2x&2x\cr 2x&x+4&2x\cr 2x&2x&x+4\end{vmatrix}=(5x+4)(4-x)^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- same elements in every row → equal sums

**2. Which idea, and why?** The sum becomes a common factor.

**3. My strategy.** Add, take out, make zeros.

📖 **Not clear yet? Read:** [Lesson 3: What may you do with the rows?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Add the columns.

**Step 1.** $5x+4$ out of $C_1$; $R_2-R_1$, $R_3-R_1$: triangular.

**✅ Answer.** $(5x+4)(4-x)^2$

**🔍 Does it make sense?** $x=0$: $4^3=64=4\cdot16$. ✓

**🩺 Where students slip.** $5x+4$ taken out of every column.

</details>

---

<a id="m2"></a>
### M2 · Three differences

![M2 Three differences](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}1&a&a^2\cr 1&b&b^2\cr 1&c&c^2\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- $1,a,a^2$ → differences of rows

**2. Which idea, and why?** Each difference has a factor.

**3. My strategy.** Two differences, take out, expand by the first column.

📖 **Not clear yet? Read:** [Lesson 5: Fast hands](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $R_1-R_2$, $R_2-R_3$.

**Step 1.** $(a-b)(b-c)\begin{vmatrix}0&1&a+b\cr 0&1&b+c\cr 1&c&c^2\end{vmatrix}$.

**✅ Answer.** $(a-b)(b-c)(c-a)$

**🔍 Does it make sense?** $0,1,2$: $2=(-1)(-1)(2)$. ✓

**🩺 Where students slip.** $(a-b)(b-c)(a-c)$.

</details>

---

<a id="m3"></a>
### M3 · Hidden twin

![M3 Hidden twin](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}1&a&bc\cr 1&b&ca\cr 1&c&ab\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- $bc,ca,ab$ → times $a,b,c$ gives $abc$

**2. Which idea, and why?** Then the last column is constant.

**3. My strategy.** Multiply rows, divide outside, order the columns.

📖 **Not clear yet? Read:** [Lesson 5: Fast hands](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Rows times $a,b,c$; take $abc$ out of the last column.

**Step 1.** $\frac{abc}{abc}\begin{vmatrix}a&a^2&1\cr b&b^2&1\cr c&c^2&1\end{vmatrix}$, two swaps.

**✅ Answer.** $(a-b)(b-c)(c-a)$

**🔍 Does it make sense?** $0,1,2$: $2=(-1)(-1)(2)$. ✓

**🩺 Where students slip.** Forgetting to divide by $abc$.

</details>

---

<a id="m4"></a>
### M4 · Adjoint numbers

![M4 Adjoint numbers](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Order $3$, $\lvert A\rvert=5$. $\lvert\mathrm{adj}A\rvert$, $\lvert A\thinspace \mathrm{adj}A\rvert$, $\lvert2A^{-1}\rvert$, $\lvert\mathrm{adj}(\mathrm{adj}A)\rvert$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- order $3$ → powers $3$ and $2$

**2. Which idea, and why?** A number leaves with the power $n$, adj with $n-1$.

**3. My strategy.** One rule for each.

📖 **Not clear yet? Read:** [Lesson 8: Adjoint of the adjoint](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $n-1=2$.

**Step 1.** $\lvert\mathrm{adj}A\rvert=\lvert A\rvert^{2}=25$.

**Step 2.** $A\thinspace \mathrm{adj}A=5I$: $5^3=125$.

**Step 3.** $\lvert2A^{-1}\rvert=2^3\cdot\dfrac15=\dfrac85$.

**Step 4.** $\lvert\mathrm{adj}(\mathrm{adj}A)\rvert=25^2=625$.

**✅ Answer.** $25$, $125$, $\frac85$, $625$

**🔍 Does it make sense?** $5\cdot25=125$. ✓

**🩺 Where students slip.** $\lvert2A^{-1}\rvert=\frac25$.

</details>

---

<a id="m5"></a>
### M5 · All cases

![M5 All cases](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$x+y+z=6$, $x+2y+3z=10$, $x+2y+\lambda z=\mu$. For which $\lambda,\mu$: one, none, infinitely many solutions?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "which $\lambda,\mu$" → bring it to one line

**2. Which idea, and why?** The last line decides.

**3. My strategy.** Subtract, then three cases.

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Third minus second.

**Step 1.** Third minus second: $(\lambda-3)z=\mu-10$.

**Step 2.** $\lambda\ne3$: one $z$, then one $y$ and one $x$.

**Step 3.** $\lambda=3$: left $0$: if $\mu\ne10$ impossible; if $\mu=10$ true for all $z$.

**✅ Answer.** one: $\lambda\ne3$; none: $\lambda=3$, $\mu\ne10$; infinitely many: $\lambda=3$, $\mu=10$

**🔍 Does it make sense?** $\lambda=3,\mu=10$: second and third equation are equal. ✓

**🩺 Where students slip.** $\lambda=3$ always none.

</details>

---

<a id="m6"></a>
### M6 · More than zero

![M6 More than zero](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

$x+ky+3z=0$, $3x+ky-2z=0$, $2x+4y-3z=0$ has a solution not zero. $k$? $\frac{xz}{y^2}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "solution not zero", right sides zero → $\Delta=0$

**2. Which idea, and why?** Then only the ratio is fixed.

**3. My strategy.** $k$, ratio, then the fraction.

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $\Delta=44-4k$.

**Step 1.** $\Delta=1(-3k+8)-k(-9+4)+3(12-2k)=44-4k=0$: $k=11$.

**Step 2.** First two equations: subtract: $2x-5z=0$: $x=\dfrac52z$.

**Step 3.** $11y=-x-3z=-\dfrac{11}2z$: $y=-\dfrac z2$. So $x:y:z=5:-1:2$.

**Step 4.** $\dfrac{xz}{y^2}=\dfrac{5\cdot2}1=10$.

**✅ Answer.** $11$; $10$

**🔍 Does it make sense?** Third equation: $10-4-6=0$. ✓

**🩺 Where students slip.** Trying to find $x,y,z$ themselves.

</details>

---

<a id="m7"></a>
### M7 · One root is known

![M7 One root is known](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}x&3&7\cr 2&x&2\cr 7&6&x\end{vmatrix}=0$ has the root $-9$. The others?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- a root is given → its factor

**2. Which idea, and why?** $x+9$ must come out somewhere.

**3. My strategy.** Row sum, rest as a quadratic.

📖 **Not clear yet? Read:** [Lesson 11: Zeros tell the factors](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Add the rows: $x+9$ comes out.

**Step 1.** Add all rows: every element of the sum row is $x+9$: take it out.

**Step 2.** Left: $(x+9)(x^2-9x+14)=0$.

**Step 3.** $x^2-9x+14=(x-2)(x-7)$.

**✅ Answer.** $2$ and $7$

**🔍 Does it make sense?** Sum of the roots: $-9+2+7=0$: no $x^2$ term. ✓

**🩺 Where students slip.** Expanding with cubic guessing.

</details>

---

<a id="m8"></a>
### M8 · Between

![M8 Between](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Values of $\Delta(\theta)=\begin{vmatrix}1&\sin\theta&1\cr -\sin\theta&1&\sin\theta\cr -1&-\sin\theta&1\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "values of $\Delta(\theta)$" → expand, then range

**2. Which idea, and why?** Only $\sin^2$ is left.

**3. My strategy.** Value, limits of $\sin^2$.

📖 **Not clear yet? Read:** [Lesson 13: Determinants in motion](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Expand.

**Step 1.** First row: $1(1+\sin^2\theta)-\sin\theta(-\sin\theta+\sin\theta)+1(\sin^2\theta+1)$.

**Step 2.** $=2+2\sin^2\theta$.

**Step 3.** $0\le\sin^2\theta\le1$: from $2$ to $4$.

**✅ Answer.** from $2$ to $4$

**🔍 Does it make sense?** $\theta=0$: $2$; $\theta=90^\circ$: $4$. ✓

**🩺 Where students slip.** From $0$ to $4$.

</details>

---

<a id="m9"></a>
### M9 · Given product

![M9 Given product](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&-1&2\cr 0&2&-3\cr 3&-2&4\end{pmatrix}$, $B=\begin{pmatrix}-2&0&1\cr 9&2&-3\cr 6&1&-2\end{pmatrix}$. Find $AB$ and solve $x-y+2z=1$, $2y-3z=1$, $3x-2y+4z=2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $AB$ first, then a system with the same $A$ → inverse for free

**2. Which idea, and why?** $AB=I$ means $B=A^{-1}$.

**3. My strategy.** Multiply, then $X=B\cdot$ right side.

📖 **Not clear yet? Read:** [Lesson 7: The inverse from cofactors](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $AB=I$: $A^{-1}=B$.

**Step 1.** $X=B\begin{pmatrix}1\cr 1\cr 2\end{pmatrix}$.

**✅ Answer.** $I$; $(0,5,3)$

**🔍 Does it make sense?** $0-5+6=1$; $10-9=1$; $-10+12=2$. ✓

**🩺 Where students slip.** New calculation of $A^{-1}$.

</details>

---

<a id="m10"></a>
### M10 · Sign

![M10 Sign](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

$a,b,c$ positive, not all equal. Sign of $\begin{vmatrix}a&b&c\cr b&c&a\cr c&a&b\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- $a,b,c$ in a circle → known formula

**2. Which idea, and why?** A sum of squares shows the sign.

**3. My strategy.** Formula, factor, sign.

📖 **Not clear yet? Read:** [Lesson 11: Zeros tell the factors](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $-(a+b+c)\cdot\frac12\sum(a-b)^2$.

**Step 1.** Value: $-(a^3+b^3+c^3-3abc)=-(a+b+c)\cdot\dfrac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$.

**Step 2.** The sum is positive, the bracket is positive (not all equal).

**Step 3.** With the minus: negative.

**✅ Answer.** negative

**🔍 Does it make sense?** $1,1,2$: $-(1+1+8-6)=-4$. ✓

**🩺 Where students slip.** Positive, because all numbers are.

</details>

---

<a id="m11"></a>
### M11 · Ones and more

![M11 Ones and more](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}1+a&1&1\cr 1&1+b&1\cr 1&1&1+c\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $1$ everywhere, letters on the diagonal → equal sums after taking out

**2. Which idea, and why?** Then one factor holds all letters.

**3. My strategy.** Out, add, out, zeros.

📖 **Not clear yet? Read:** [Lesson 11: Zeros tell the factors](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Take $a,b,c$ out of the rows.

**Step 1.** Take $a,b,c$ out of the rows: $abc\begin{vmatrix}1+\frac1a&\frac1a&\frac1a\cr\frac1b&1+\frac1b&\frac1b\cr\frac1c&\frac1c&1+\frac1c\end{vmatrix}$.

**Step 2.** Add all rows: every element is $1+\dfrac1a+\dfrac1b+\dfrac1c$.

**Step 3.** Take it out; the rest becomes $1$.

**Step 4.** $abc\left(1+\dfrac1a+\dfrac1b+\dfrac1c\right)=abc+bc+ca+ab$.

**✅ Answer.** $abc+ab+bc+ca$

**🔍 Does it make sense?** $a=b=c=1$: $4$. ✓

**🩺 Where students slip.** $abc$ only.

</details>

---

<a id="m12"></a>
### M12 · Geometric

![M12 Geometric](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$a,b,c$ are the $p$-th, $q$-th, $r$-th term of a geometric sequence (all positive). $\begin{vmatrix}\ln{a}&p&1\cr \ln{b}&q&1\cr \ln{c}&r&1\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- logarithms of a geometric sequence → arithmetic

**2. Which idea, and why?** The first column depends on the other two.

**3. My strategy.** Write the logarithm, see the mixture.

📖 **Not clear yet? Read:** [Lesson 13: Determinants in motion](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $\ln a=\ln A+(p-1)\ln R$.

**Step 1.** First column is a mixture of the other two.

**✅ Answer.** $0$

**🔍 Does it make sense?** $\ln a=p\ln R+1\cdot(\ln A-\ln R)$. ✓

**🩺 Where students slip.** Expanding with logarithms.

</details>

---

<a id="m13"></a>
### M13 · Back to A

![M13 Back to A](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Order $3$: $\lvert\mathrm{adj}A\rvert=64$. $\lvert A\rvert$? $\lvert(3A)^{-1}\rvert$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- $\lvert\mathrm{adj}A\rvert$ given → root with $\pm$

**2. Which idea, and why?** A square hides the sign.

**3. My strategy.** Root, then $3^3$, then the reciprocal.

📖 **Not clear yet? Read:** [Lesson 8: Adjoint of the adjoint](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $\lvert A\rvert^2=64$.

**Step 1.** $\lvert A\rvert^2=64$: $\lvert A\rvert=\pm8$.

**Step 2.** $\lvert(3A)^{-1}\rvert=\dfrac1{\lvert3A\rvert}=\dfrac1{27\cdot(\pm8)}=\pm\dfrac1{216}$.

**✅ Answer.** $\pm8$; $\pm\frac1{216}$

**🔍 Does it make sense?** $27\cdot8=216$. ✓

**🩺 Where students slip.** Only $+8$.

</details>

---

<a id="m14"></a>
### M14 · At the market

![M14 At the market](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

$4$ kg onions, $3$ kg wheat, $2$ kg rice cost $60$; $2,4,6$ kg cost $90$; $6,2,3$ kg cost $70$ rupees. Prices?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- three shopping lists → three equations

**2. Which idea, and why?** One row for each list.

**3. My strategy.** Set up, $\Delta$, prices.

📖 **Not clear yet? Read:** [Lesson 9: Equations: one, none, many](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $AX=B$, $\Delta=50$.

**Step 1.** $4x+3y+2z=60$, $2x+4y+6z=90$, $6x+2y+3z=70$.

**Step 2.** $\Delta=4(12-12)-3(6-36)+2(4-24)=90-40=50$.

**Step 3.** $\Delta_1=60\cdot0-3(270-420)+2(180-280)=250$: $x=5$.

**Step 4.** In the same way $\Delta_2=\Delta_3=400$: $y=z=8$.

**✅ Answer.** $5$, $8$, $8$ rupees per kg

**🔍 Does it make sense?** $20+24+16=60$; $10+32+48=90$. ✓

**🩺 Where students slip.** Rows and columns mixed.

</details>

---

<a id="m15"></a>
### M15 · Sum of determinants

![M15 Sum of determinants](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

$\Delta_r=\begin{vmatrix}r&x&\frac{n(n+1)}2\cr 2r-1&y&n^2\cr 3r-2&z&\frac{n(3n-1)}2\end{vmatrix}$. $\sum_{r=1}^n\Delta_r$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- sum over $r$, one column with $r$ → add inside this column

**2. Which idea, and why?** The other columns are common.

**3. My strategy.** Three sums, compare the columns.

📖 **Not clear yet? Read:** [Lesson 13: Determinants in motion](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Only the first column contains $r$.

**Step 1.** Its sums are exactly the third column.

**✅ Answer.** $0$

**🔍 Does it make sense?** $\sum(2r-1)=n^2$. ✓

**🩺 Where students slip.** Adding the determinants one by one.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Limit

![A1 Limit](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\begin{vmatrix}\cos{x}&x&1\cr 2\sin{x}&x^2&2x\cr \tan{x}&x&1\end{vmatrix}$. $\lim_{x\to0}\frac{f(x)}{x^2}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two rows are nearly the same.

**2. What do the words tell me?**

- limit with $x^2$ below → factor $x^2$

**3. What do I want, and what is my plan?**

- I want: The limit.
- **My strategy:** Zeros first, expand, divide.

**4. Which idea, and why?** $0$ over $0$ must be **cancelled** first.

📖 **Not clear yet? Read:** [Lesson 13: Determinants in motion](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $R_1-R_3$.

**Step 1.** $R_1-R_3$: $(\cos x-\tan x,\ 0,\ 0)$.

**Step 2.** Expand: $f=(\cos x-\tan x)(x^2\cdot1-2x\cdot x)=-(\cos x-\tan x)x^2$.

**Step 3.** $\dfrac{f}{x^2}=-(\cos x-\tan x)\to-1$.

**✅ Answer.** $-1$

**🔍 Does it make sense?** $\cos0-\tan0=1$. ✓

**🩺 Where students slip.** $0$: only the values at $0$.

</details>

---

<a id="a2"></a>
### A2 · Powers of roots

![A2 Powers of roots](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$: roots of a quadratic, $f(n)=\alpha^n+\beta^n$. $\begin{vmatrix}3&1+f(1)&1+f(2)\cr 1+f(1)&1+f(2)&1+f(3)\cr 1+f(2)&1+f(3)&1+f(4)\end{vmatrix}=K(1-\alpha)^2(1-\beta)^2(\alpha-\beta)^2$. $K$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Sums of powers hide a product.

**2. What do the words tell me?**

- $1+\alpha^k+\beta^k$ → $1\cdot1+\alpha^i\alpha^j+\beta^i\beta^j$

**3. What do I want, and what is my plan?**

- I want: $K$.
- **My strategy:** Find $M$, square its known value.

**4. Which idea, and why?** Each element is **row times column**.

📖 **Not clear yet? Read:** [Lesson 12: Hidden products](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** $1+\alpha^k+\beta^k$: row times column of $\begin{vmatrix}1&1&1\cr 1&\alpha&\beta\cr 1&\alpha^2&\beta^2\end{vmatrix}$.

**Step 1.** $\Delta=\lvert M\rvert\lvert M^T\rvert=\lvert M\rvert^2$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $3=1+1+1$ at the corner. ✓

**🩺 Where students slip.** Expanding.

</details>

---

<a id="a3"></a>
### A3 · Long chain

![A3 Long chain](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

Order $3$, $\lvert A\rvert\ne0$: $\lvert\mathrm{adj}(24A)\rvert=\lvert\mathrm{adj}(3\thinspace \mathrm{adj}(2A))\rvert$. $\lvert A\rvert^2$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Numbers must be carried out of a long chain.

**2. What do the words tell me?**

- $24$, $3$, $2$ inside → each with its power

**3. What do I want, and what is my plan?**

- I want: $\lvert A\rvert^2$.
- **My strategy:** Take off the outer adj on both sides, then numbers.

**4. Which idea, and why?** Equal squares: the insides are equal **up to the sign**.

📖 **Not clear yet? Read:** [Lesson 8: Adjoint of the adjoint](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $\lvert\mathrm{adj}X\rvert=\lvert X\rvert^2$.

**Step 1.** $24^3\lvert A\rvert=\pm27\cdot(8\lvert A\rvert)^2$.

**✅ Answer.** $64$

**🔍 Does it make sense?** $\dfrac{24^3}{27\cdot64}=8$. ✓

**🩺 Where students slip.** Numbers taken out without the power.

</details>

---

<a id="a4"></a>
### A4 · Largest

![A4 Largest](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

Largest determinant of order $3$ with elements (a) $0,1$, (b) $-1,0,1$? How many $2\times2$ matrices with elements $0,1$ have $\Delta\ne0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Small numbers, how large can it get?

**2. What do the words tell me?**

- "largest" → how many products can be $+1$?

**3. What do I want, and what is my plan?**

- I want: Two values, a count.
- **My strategy:** Six products with signs; then count $ad\ne bc$.

**4. Which idea, and why?** The six products **share** the same elements.

📖 **Not clear yet? Read:** [Lesson 13: Determinants in motion](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Six products with signs.

**Step 1.** (b) not all six can be $+1$: their product would be wrong.

**✅ Answer.** (a) $2$; (b) $4$; $6$

**🔍 Does it make sense?** $ad=1,bc=0$: $3$; the other way: $3$. ✓

**🩺 Where students slip.** $6$.

</details>

---

<a id="a5"></a>
### A5 · Omega

![A5 Omega](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

$\omega=\frac{-1+i\sqrt3}2$. $\begin{vmatrix}1&1&1\cr 1&-1-\omega^2&\omega^2\cr 1&\omega^2&\omega^7\end{vmatrix}=3k$. $k$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Complex numbers of the circle stand in a table.

**2. What do the words tell me?**

- $\omega$ → $1+\omega+\omega^2=0$

**3. What do I want, and what is my plan?**

- I want: $k$.
- **My strategy:** Simplify the elements, add columns, expand.

**4. Which idea, and why?** Two of the sums **vanish**.

📖 **Not clear yet? Read:** [Lesson 12: Hidden products](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $-1-\omega^2=\omega$, $\omega^7=\omega$.

**Step 1.** $C_1$: add all columns: $(3,0,0)$; $3(\omega^2-\omega^4)$.

**✅ Answer.** $\omega^2-\omega=-i\sqrt3$

**🔍 Does it make sense?** $\omega^4=\omega$: $3(\omega^2-\omega)$. ✓

**🩺 Where students slip.** $i\sqrt3$.

</details>

---

<a id="a6"></a>
### A6 · Angles

![A6 Angles](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

$x\sin3\theta-y+z=0$, $x\cos2\theta+4y+3z=0$, $2x+7y+7z=0$ has more than the zero solution. $\theta$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** An angle decides about extra solutions.

**2. What do the words tell me?**

- right sides zero, more than zero → $\Delta=0$

**3. What do I want, and what is my plan?**

- I want: $\theta$.
- **My strategy:** $\Delta$, all in $s=\sin\theta$, throw out the impossible.

**4. Which idea, and why?** $\sin\theta$ stays **between** $-1$ and $1$.

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $\Delta=0$.

**Step 1.** $7\sin3\theta+14\cos2\theta-14=0$.

**Step 2.** $3s-4s^3-4s^2=0$: $s=0$, $\frac12$ ($-\frac32$ no).

**✅ Answer.** $n\pi$ or $n\pi+(-1)^n\frac\pi6$

**🔍 Does it make sense?** $3\cdot\dfrac12-4\cdot\dfrac18-4\cdot\dfrac14=0$. ✓

**🩺 Where students slip.** $s=-\frac32$ taken along.

</details>

---

<a id="a7"></a>
### A7 · Third derivative

![A7 Third derivative](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\begin{vmatrix}x^3&\sin{x}&\cos{x}\cr 6&-1&0\cr p&p^2&p^3\end{vmatrix}$, $p$ constant. $f'''(0)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Only one row moves, three times.

**2. What do the words tell me?**

- $p$ constant → constant rows

**3. What do I want, and what is my plan?**

- I want: $f'''(0)$.
- **My strategy:** Derive row $1$, put in $0$, look.

**4. Which idea, and why?** Two **equal** rows give zero.

📖 **Not clear yet? Read:** [Lesson 13: Determinants in motion](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Only the first row moves.

**Step 1.** Rows $2$ and $3$ are constant: derive only row $1$.

**Step 2.** Three times: $(x^3)'''=6$, $(\sin x)'''=-\cos x$, $(\cos x)'''=\sin x$.

**Step 3.** At $0$: $(6,-1,0)$: equal to row $2$: value $0$.

**✅ Answer.** $0$

**🔍 Does it make sense?** $-\cos0=-1$, $\sin0=0$. ✓

**🩺 Where students slip.** Three determinants with the constant rows.

</details>

---

<a id="a8"></a>
### A8 · Perfect cube

![A8 Perfect cube](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}1+a^2-b^2&2ab&-2b\cr 2ab&1-a^2+b^2&2a\cr 2b&-2a&1-a^2-b^2\end{vmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A wild table turns into a cube.

**2. What do the words tell me?**

- $2b$, $2a$ in the last column → use it on the others

**3. What do I want, and what is my plan?**

- I want: Factored value.
- **My strategy:** Two column steps, two factors, short expansion.

**4. Which idea, and why?** The steps are chosen so that $2ab$ **disappears**.

📖 **Not clear yet? Read:** [Lesson 11: Zeros tell the factors](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** $C_1-bC_3$, $C_2+aC_3$.

**Step 1.** Write $s=1+a^2+b^2$. $C_1\to C_1-bC_3$: $(s,\ 0,\ bs)$.

**Step 2.** $C_2\to C_2+aC_3$: $(0,\ s,\ -as)$.

**Step 3.** Take $s$ out twice: $s^2\begin{vmatrix}1&0&-2b\cr0&1&2a\cr b&-a&1-a^2-b^2\end{vmatrix}$.

**Step 4.** Rest: $1-a^2-b^2+2a^2+2b^2=s$: $s^3$.

**✅ Answer.** $(1+a^2+b^2)^3$

**🔍 Does it make sense?** $a=b=0$: $1$. ✓

**🩺 Where students slip.** $(1+a^2+b^2)^2$.

</details>

---

<a id="a9"></a>
### A9 · Skew

![A9 Skew](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}0&a&b\cr -a&0&c\cr -b&-c&0\end{pmatrix}$, real. $\lvert A\rvert$? $\lvert I+A\rvert$? Can $I+A$ be singular?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Skew alone is flat, with $I$ it is never flat.

**2. What do the words tell me?**

- skew, order $3$ → odd

**3. What do I want, and what is my plan?**

- I want: Two values, yes or no.
- **My strategy:** Transpose trick, then expand.

**4. Which idea, and why?** The mixed terms $abc$ **cancel**.

📖 **Not clear yet? Read:** [Lesson 12: Hidden products](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $\lvert A\rvert=\lvert A^T\rvert=(-1)^3\lvert A\rvert$.

**Step 1.** $\lvert A\rvert=\lvert A^T\rvert=\lvert-A\rvert=(-1)^3\lvert A\rvert$: $\lvert A\rvert=0$.

**Step 2.** $\lvert I+A\rvert=1(1+c^2)-a(-a+bc)+b(ac+b)=1+a^2+b^2+c^2$.

**Step 3.** This is at least $1$: never singular.

**✅ Answer.** $0$; $1+a^2+b^2+c^2$; no

**🔍 Does it make sense?** $a=b=c=0$: $1$. ✓

**🩺 Where students slip.** $1$.

</details>

---

<a id="a10"></a>
### A10 · Two matrices

![A10 Two matrices](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

$P\ne Q$, order $3$, $P^3=Q^3$, $P^2Q=Q^2P$. $\lvert P^2+Q^2\rvert$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Two different matrices obey two rules.

**2. What do the words tell me?**

- $P\ne Q$ → $P-Q$ is not zero

**3. What do I want, and what is my plan?**

- I want: The determinant.
- **My strategy:** Product with $P-Q$, use the rules.

**4. Which idea, and why?** If it had an inverse, $P-Q$ would be **$O$**.

📖 **Not clear yet? Read:** [Lesson 8: Adjoint of the adjoint](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Factor out $P-Q$.

**Step 1.** $(P^2+Q^2)(P-Q)=P^3-P^2Q+Q^2P-Q^3=O$.

**✅ Answer.** $0$

**🔍 Does it make sense?** $P^3-Q^3=O$ and $Q^2P-P^2Q=O$. ✓

**🩺 Where students slip.** $P^2+Q^2=O$.

</details>

---

<a id="a11"></a>
### A11 · Meet in one point

![A11 Meet in one point](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

When do $ax+by+c=0$, $bx+cy+a=0$, $cx+ay+b=0$ (three different lines) meet in one point?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Three lines through one point: how many solutions have three equations for two unknowns?

📖 **Not clear yet? Read:** [Lesson 6: Three points](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** $\Delta=0$, factor, then look at each factor.

> **Key idea.** $\Delta=0$.

**Step 1.** $(a+b+c)(a^2+b^2+c^2-ab-bc-ca)=0$.

**✅ Answer.** $a+b+c=0$ (the other factor means $a=b=c$: one line)

**🔍 Does it make sense?** $a+b+c=0$: the point $(1,1)$ lies on all. ✓

**🩺 Where students slip.** $a=b=c$.

</details>

---

<a id="a12"></a>
### A12 · Cosines

![A12 Cosines](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

$\begin{vmatrix}\cos(A-P)&\cos(A-Q)&\cos(A-R)\cr \cos(B-P)&\cos(B-Q)&\cos(B-R)\cr \cos(C-P)&\cos(C-Q)&\cos(C-R)\end{vmatrix}$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Write $\cos(A-P)$ with the addition formula. What does each element look like?

📖 **Not clear yet? Read:** [Lesson 12: Hidden products](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Row times column with a third number $0$.

> **Key idea.** $\cos A\cos P+\sin A\sin P+0$.

**Step 1.** Two factors with a zero column each.

**✅ Answer.** $0$

**🔍 Does it make sense?** Only two summands for order $3$. ✓

**🩺 Where students slip.** Expanding.

</details>

---

<a id="a13"></a>
### A13 · Infinitely many

![A13 Infinitely many](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

$x+y+z=2$, $2x+4y-z=6$, $3x+2y+\lambda z=\mu$ has infinitely many solutions. $\lambda,\mu$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

When is the third equation superfluous?

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Find $p,q$ from $x$ and $y$, use them for $z$ and the right side.

> **Key idea.** Third row = mixture of the first two.

**Step 1.** Third row as a mixture $p\cdot$first $+\thinspace q\cdot$second.

**Step 2.** $x$: $p+2q=3$; $y$: $p+4q=2$: $q=-\dfrac12$, $p=4$.

**Step 3.** $z$: $\lambda=p-q=\dfrac92$.

**Step 4.** Right side: $\mu=2p+6q=8-3=5$.

**✅ Answer.** $\lambda=\frac92$, $\mu=5$

**🔍 Does it make sense?** $4+\dfrac12=\dfrac92$. ✓

**🩺 Where students slip.** Only $\Delta=0$ used.

</details>

---

<a id="a14"></a>
### A14 · One letter

![A14 One letter](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

$kx+y+z=1$, $x+ky+z=k$, $x+y+kz=k^2$. For which $k$: no solution, infinitely many?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

$\Delta=0$ has two different solutions. Test each one in the equations.

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Factor $\Delta$, put in both values.

> **Key idea.** $\Delta=(k+2)(k-1)^2$.

**Step 1.** $\Delta=(k+2)(k-1)^2$.

**Step 2.** $k=1$: three times $x+y+z=1$: infinitely many.

**Step 3.** $k=-2$: add all three: left $0$, right $1-2+4=3$: no solution.

**✅ Answer.** none: $-2$; infinitely many: $1$

**🔍 Does it make sense?** $k=-2$: each column sum is $-2+1+1=0$. ✓

**🩺 Where students slip.** Both values the same case.

</details>

---

<a id="a15"></a>
### A15 · True?

![A15 True?](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* Order $n$: (A) $\lvert A\thinspace \mathrm{adj}A\rvert=\lvert A\rvert^n$. (B) $\lvert A\rvert=0$ means $AX=B$ has no solution. (C) $A$ with whole numbers and $\lvert A\rvert=\pm1$: $A^{-1}$ has whole numbers. (D) $\lvert A\rvert=0$ and $(\mathrm{adj}A)B\ne O$: $AX=B$ has no solution.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Multiply $AX=B$ by $\mathrm{adj}A$ from the left.

📖 **Not clear yet? Read:** [Lesson 13: Determinants in motion](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Test each sentence with one formula.

> **Key idea.** $(\mathrm{adj}A)AX=\lvert A\rvert X$.

**Step 1.** (A) $A\thinspace \mathrm{adj}A=\lvert A\rvert I$: value $\lvert A\rvert^n$: true.

**Step 2.** (B) With $B=O$ there is always a solution: false.

**Step 3.** (C) $A^{-1}=\pm\mathrm{adj}A$, and cofactors of whole numbers are whole: true.

**Step 4.** (D) $AX=B$ gives $(\mathrm{adj}A)B=\lvert A\rvert X=O$: against the condition: true.

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** Two equal lines: $\Delta=0$, but many solutions. ✓

**🩺 Where students slip.** (B).

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
