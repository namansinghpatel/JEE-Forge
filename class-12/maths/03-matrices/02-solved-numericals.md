# Matrices — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $A=[a_{ij}]$: $i$ row, $j$ column. $A^T$ (also $A'$) transpose, $I$ unit matrix, $O$ zero matrix, $\mathrm{tr}$ trace. $\lvert A\rvert=ad-bc$ for $2\times2$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Orders · [B2](#b2) From a rule · [B3](#b3) Equal · [B4](#b4) Combine · [B5](#b5) Two unknown matrices · [B6](#b6) Product · [B7](#b7) Does it go? · [B8](#b8) Put it in · [B9](#b9) Turned · [B10](#b10) Make it symmetric · [B11](#b11) Split · [B12](#b12) Inverse · [B13](#b13) Solve · [B14](#b14) By rows · [B15](#b15) Trace

**🟡 Medium** — [M1](#m1) Turn twelve times · [M2](#m2) Hundred · [M3](#m3) Year power · [M4](#m4) Zero product · [M5](#m5) Like numbers · [M6](#m6) How many? · [M7](#m7) Which kind? · [M8](#m8) Idempotent · [M9](#m9) Own equation · [M10](#m10) Inverse of a product · [M11](#m11) Orthogonal · [M12](#m12) Row, table, column · [M13](#m13) Square is I · [M14](#m14) Two bonds · [M15](#m15) Sum of squares

**🔴 Advanced** — [A1](#a1) Fifty times · [A2](#a2) Find K · [A3](#a3) Signs · [A4](#a4) Skew or not · [A5](#a5) Square zero, square one · [A6](#a6) Sum five · [A7](#a7) Nilpotent · [A8](#a8) Sandwich · [A9](#a9) Friends · [A10](#a10) Sum of powers · [A11](#a11) Round trip · [A12](#a12) Rabbits · [A13](#a13) Three by three · [A14](#a14) Two that copy · [A15](#a15) True?

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Orders

![B1 Orders](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A matrix has $12$ elements. Which orders are possible? How many $2\times2$ matrices can be made with the elements $0$ and $1$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "$12$ elements" → factor pairs

**2. Which idea, and why?** Order means rows times columns.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Pairs with the product $12$; $2^4$.

**✅ Answer.** $1\times12,2\times6,3\times4$ and the three turned ones; $16$

**🔍 Does it make sense?** $6$ orders; four places, two choices each. ✓

</details>

---

<a id="b2"></a>
### B2 · From a rule

![B2 From a rule](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Write the $2\times2$ matrix with $a_{ij}=\frac{(i+2j)^2}2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- rule $a_{ij}$ → put in $i$ and $j$

**2. Which idea, and why?** Each place has its own numbers.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $i$ row, $j$ column.

**✅ Answer.** $\begin{pmatrix}\frac92&\frac{25}2\cr 8&18\end{pmatrix}$

**🔍 Does it make sense?** $a_{11}=\dfrac{9}2$; $a_{21}=\dfrac{16}2=8$. ✓

</details>

---

<a id="b3"></a>
### B3 · Equal

![B3 Equal](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

$\begin{pmatrix}x+y&2\cr 5&xy\end{pmatrix}=\begin{pmatrix}6&2\cr 5&8\end{pmatrix}$. Find $x,y$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- equal matrices → place by place

**2. Which idea, and why?** Sum $6$, product $8$.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $t^2-6t+8=0$.

**✅ Answer.** $2$ and $4$ (or $4$ and $2$)

**🔍 Does it make sense?** $2+4=6$, $2\cdot4=8$. ✓

</details>

---

<a id="b4"></a>
### B4 · Combine

![B4 Combine](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}2&-1\cr 4&2\end{pmatrix}$, $B=\begin{pmatrix}1&3\cr -2&5\end{pmatrix}$. Find $3A-2B$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- $3A-2B$ → every element

**2. Which idea, and why?** No product of matrices here.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** Element by element.

**✅ Answer.** $\begin{pmatrix}4&-9\cr 16&-4\end{pmatrix}$

**🔍 Does it make sense?** $3\cdot2-2\cdot1=4$; $12+4=16$. ✓

</details>

---

<a id="b5"></a>
### B5 · Two unknown matrices

![B5 Two unknown matrices](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

$X+Y=\begin{pmatrix}7&0\cr 2&5\end{pmatrix}$, $X-Y=\begin{pmatrix}3&0\cr 0&3\end{pmatrix}$. Find $X$ and $Y$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- sum and difference → add, subtract

**2. Which idea, and why?** Like two equations with two unknowns.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Add, halve.

**✅ Answer.** $X=\begin{pmatrix}5&0\cr 1&4\end{pmatrix}$, $Y=\begin{pmatrix}2&0\cr 1&1\end{pmatrix}$

**🔍 Does it make sense?** $5+2=7$, $5-2=3$. ✓

</details>

---

<a id="b6"></a>
### B6 · Product

![B6 Product](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&-2&3\cr -4&2&5\end{pmatrix}$, $B=\begin{pmatrix}2&3\cr 4&5\cr 2&1\end{pmatrix}$. Find $AB$ and $BA$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- both orders asked → two different sizes

**2. Which idea, and why?** $2\times2$ and $3\times3$.

📖 **Not clear yet? Read:** [Lesson 2: Row meets column](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $2\times3$ times $3\times2$, then the other way.

**✅ Answer.** $AB=\begin{pmatrix}0&-4\cr 10&3\end{pmatrix}$; $BA=\begin{pmatrix}-10&2&21\cr -16&2&37\cr -2&-2&11\end{pmatrix}$

**🔍 Does it make sense?** $2-8+6=0$; traces $0+3=3$ and $-10+2+11=3$. ✓

</details>

---

<a id="b7"></a>
### B7 · Does it go?

![B7 Does it go?](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$A$ is $2\times3$, $B$ is $3\times4$. Orders of $AB$, $BA$, $A^TA$, $BB^T$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- orders → write them side by side

**2. Which idea, and why?** $(2\times3)(3\times4)$.

📖 **Not clear yet? Read:** [Lesson 2: Row meets column](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** Inner numbers must agree.

**✅ Answer.** $2\times4$; not defined; $3\times3$; $3\times3$

**🔍 Does it make sense?** $(3\times4)(2\times3)$: $4\ne2$. ✓

</details>

---

<a id="b8"></a>
### B8 · Put it in

![B8 Put it in](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}3&1\cr -1&2\end{pmatrix}$, $f(x)=x^2-5x+7$. Find $f(A)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- $f(A)$ → $7$ becomes $7I$

**2. Which idea, and why?** A number cannot be added to a matrix.

📖 **Not clear yet? Read:** [Lesson 4: Again and again](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $A^2=\begin{pmatrix}8&5\cr -5&3\end{pmatrix}$; $7$ becomes $7I$.

**✅ Answer.** $O$

**🔍 Does it make sense?** $8-15+7=0$; $5-5=0$. ✓

</details>

---

<a id="b9"></a>
### B9 · Turned

![B9 Turned](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}-1\cr 2\cr 3\end{pmatrix}$, $B=(-2\ \ -1\ \ -4)$. Find $(AB)^T$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $(AB)^T$ → $B^TA^T$

**2. Which idea, and why?** Or calculate $AB$ and turn it over.

📖 **Not clear yet? Read:** [Lesson 5: Turn over](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $AB$ is $3\times3$; or $B^TA^T$.

**✅ Answer.** $\begin{pmatrix}2&-4&-6\cr 1&-2&-3\cr 4&-8&-12\end{pmatrix}$

**🔍 Does it make sense?** First element: $(-1)(-2)=2$. ✓

</details>

---

<a id="b10"></a>
### B10 · Make it symmetric

![B10 Make it symmetric](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$\begin{pmatrix}4&x+2\cr 2x-3&x+1\end{pmatrix}$ is symmetric. $x$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "symmetric" → mirror elements equal

**2. Which idea, and why?** $a_{12}=a_{21}$.

📖 **Not clear yet? Read:** [Lesson 6: Mirror part and turning part](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $x+2=2x-3$.

**✅ Answer.** $5$

**🔍 Does it make sense?** $7=7$. ✓

</details>

---

<a id="b11"></a>
### B11 · Split

![B11 Split](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Write $\begin{pmatrix}3&5\cr 1&-1\end{pmatrix}$ as symmetric plus skew.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "symmetric plus skew" → half sum, half difference

**2. Which idea, and why?** This splitting always works, only one way.

📖 **Not clear yet? Read:** [Lesson 6: Mirror part and turning part](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\frac12(A\pm A^T)$.

**✅ Answer.** $\begin{pmatrix}3&3\cr 3&-1\end{pmatrix}+\begin{pmatrix}0&2\cr -2&0\end{pmatrix}$

**🔍 Does it make sense?** $3+2=5$, $3-2=1$. ✓

</details>

---

<a id="b12"></a>
### B12 · Inverse

![B12 Inverse](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Inverse of $\begin{pmatrix}2&5\cr 1&3\end{pmatrix}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- inverse $2\times2$ → swap, signs, divide

**2. Which idea, and why?** $6-5=1$.

📖 **Not clear yet? Read:** [Lesson 7: Undo](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $ad-bc=1$.

**✅ Answer.** $\begin{pmatrix}3&-5\cr -1&2\end{pmatrix}$

**🔍 Does it make sense?** $2\cdot3+5\cdot(-1)=1$. ✓

</details>

---

<a id="b13"></a>
### B13 · Solve

![B13 Solve](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Solve with a matrix: $5x+2y=4$, $7x+3y=5$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "with a matrix" → $X=A^{-1}B$

**2. Which idea, and why?** $15-14=1$.

📖 **Not clear yet? Read:** [Lesson 7: Undo](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\lvert A\rvert=1$, $A^{-1}=\begin{pmatrix}3&-2\cr -7&5\end{pmatrix}$.

**✅ Answer.** $x=2$, $y=-3$

**🔍 Does it make sense?** $10-6=4$; $14-9=5$. ✓

</details>

---

<a id="b14"></a>
### B14 · By rows

![B14 By rows](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find the inverse of $\begin{pmatrix}1&2\cr 2&-1\end{pmatrix}$ with row operations.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "row operations" → $(A\mid I)$

**2. Which idea, and why?** What makes $I$ from $A$ makes $A^{-1}$ from $I$.

📖 **Not clear yet? Read:** [Lesson 8: Step by step to I](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $R_2-2R_1$, $R_2/(-5)$, $R_1-2R_2$.

**✅ Answer.** $\frac15\begin{pmatrix}1&2\cr 2&-1\end{pmatrix}$

**🔍 Does it make sense?** $\dfrac15(1+4)=1$. ✓

</details>

---

<a id="b15"></a>
### B15 · Trace

![B15 Trace](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

$\mathrm{tr}A=5$, $\mathrm{tr}B=3$. Find $\mathrm{tr}(2A-3B)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- trace of a combination → rule for sums

**2. Which idea, and why?** The diagonal is added place by place.

📖 **Not clear yet? Read:** [Lesson 6: Mirror part and turning part](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Trace of a sum: sum of the traces.

**✅ Answer.** $1$

**🔍 Does it make sense?** $10-9=1$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Turn twelve times

![M1 Turn twelve times](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}\cos\theta&-\sin\theta\cr \sin\theta&\cos\theta\end{pmatrix}$ with $\theta=30^\circ$. Find $A^3$ and $A^{12}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- cos and sin in this pattern → turning

**2. Which idea, and why?** Turning twice adds the angles.

**3. My strategy.** Angle times exponent.

📖 **Not clear yet? Read:** [Lesson 4: Again and again](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Angles add.

**Step 1.** $A$ turns the plane by $30^\circ$. $A^n$ turns by $n\cdot30^\circ$.

**Step 2.** $A^3$: $90^\circ$: $\cos=0$, $\sin=1$.

**Step 3.** $A^{12}$: $360^\circ$: nothing has changed: $I$.

**✅ Answer.** $\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}$; $I$

**🔍 Does it make sense?** $A^3$ sends $(1,0)$ to $(0,1)$. ✓

**🩺 Where students slip.** Powers of the single elements.

</details>

---

<a id="m2"></a>
### M2 · Hundred

![M2 Hundred](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$. Find $A^{100}$ and $A+A^2+\ldots+A^{100}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- $A^{100}$ and a sum → pattern

**2. Which idea, and why?** Only one place changes.

**3. My strategy.** $A^2$, $A^3$, general $n$, then add.

📖 **Not clear yet? Read:** [Lesson 4: Again and again](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Pattern.

**Step 1.** $\begin{pmatrix}1&n\cr 0&1\end{pmatrix}$; $\sum n=5050$.

**✅ Answer.** $\begin{pmatrix}1&100\cr 0&1\end{pmatrix}$; $\begin{pmatrix}100&5050\cr 0&100\end{pmatrix}$

**🔍 Does it make sense?** $\dfrac{100\cdot101}2=5050$. ✓

**🩺 Where students slip.** $1^{100}$ everywhere.

</details>

---

<a id="m3"></a>
### M3 · Year power

![M3 Year power](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}0&1\cr -1&0\end{pmatrix}$. Find $A^{2026}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- exponent of a year → cycle

**2. Which idea, and why?** Only the remainder counts.

**3. My strategy.** First powers, length of the cycle, remainder.

📖 **Not clear yet? Read:** [Lesson 4: Again and again](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $A^2=-I$.

**Step 1.** $A^2=\begin{pmatrix}-1&0\cr0&-1\end{pmatrix}=-I$.

**Step 2.** $A^4=I$: everything repeats after four.

**Step 3.** $2026=4\cdot506+2$: $A^{2026}=A^2=-I$.

**✅ Answer.** $-I$

**🔍 Does it make sense?** $4\cdot506=2024$. ✓

**🩺 Where students slip.** $A$.

</details>

---

<a id="m4"></a>
### M4 · Zero product

![M4 Zero product](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&2\cr 2&4\end{pmatrix}$, $B=\begin{pmatrix}2&x\cr -1&3\end{pmatrix}$. For which $x$ is $AB=O$? Is then $BA=O$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- $AB=O$ → every element zero

**2. Which idea, and why?** One condition appears twice.

**3. My strategy.** Product, solve, then the other order.

📖 **Not clear yet? Read:** [Lesson 3: First socks, then shoes](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Row times column.

**Step 1.** $x+6=0$. $BA=\begin{pmatrix}-10&-20\cr 5&10\end{pmatrix}$.

**✅ Answer.** $-6$; no

**🔍 Does it make sense?** Second row: $4-4=0$ and $2x+12=0$: the same $x$. ✓

**🩺 Where students slip.** $AB=O$, so $BA=O$.

</details>

---

<a id="m5"></a>
### M5 · Like numbers

![M5 Like numbers](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&-1\cr 2&-1\end{pmatrix}$, $B=\begin{pmatrix}a&1\cr b&-1\end{pmatrix}$ and $(A+B)^2=A^2+B^2$. Find $a,b$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $(A+B)^2=A^2+B^2$ → $AB+BA=O$

**2. Which idea, and why?** The mixed terms must cancel.

**3. My strategy.** Both products, add, four equations.

📖 **Not clear yet? Read:** [Lesson 3: First socks, then shoes](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $AB+BA=O$.

**Step 1.** $AB=\begin{pmatrix}a-b&2\cr 2a-b&3\end{pmatrix}$, $BA=\begin{pmatrix}a+2&-a-1\cr b-2&-b+1\end{pmatrix}$.

**✅ Answer.** $a=1$, $b=4$

**🔍 Does it make sense?** $a=1,b=4$: $2a-b+2=0$; $2a-b+b-2=0$. ✓

**🩺 Where students slip.** $2AB=O$.

</details>

---

<a id="m6"></a>
### M6 · How many?

![M6 How many?](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

How many $3\times3$ matrices (a) symmetric with elements $0$ or $1$, (b) skew with elements $-1,0,1$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- symmetric / skew → free places

**2. Which idea, and why?** The mirror places follow by themselves.

**3. My strategy.** Count free places, power.

📖 **Not clear yet? Read:** [Lesson 13: Counting and proving](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Free places.

**Step 1.** (a) Symmetric: diagonal ($3$) and the places above ($3$) are free: $2^6=64$.

**Step 2.** (b) Skew: diagonal is zero; only the $3$ places above are free: $3^3=27$.

**✅ Answer.** (a) $64$; (b) $27$

**🔍 Does it make sense?** $3+3+3=9$ places. ✓

**🩺 Where students slip.** $2^9$.

</details>

---

<a id="m7"></a>
### M7 · Which kind?

![M7 Which kind?](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$A$, $B$ symmetric, of the same order. Symmetric, skew or neither: $AB+BA$, $AB-BA$, $ABA$, $AB$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "which kind" → transpose

**2. Which idea, and why?** Order is turned round.

**3. My strategy.** Transpose each, compare.

📖 **Not clear yet? Read:** [Lesson 6: Mirror part and turning part](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Transpose each.

**Step 1.** $(AB)^T=B^TA^T=BA$.

**Step 2.** $(AB+BA)^T=BA+AB$: same: symmetric.

**Step 3.** $(AB-BA)^T=BA-AB$: minus: skew.

**Step 4.** $(ABA)^T=ABA$: symmetric. $AB$: becomes $BA$: in general neither.

**✅ Answer.** symmetric; skew; symmetric; in general neither

**🔍 Does it make sense?** $A=B$: $AB-BA=O$: both kinds. ✓

**🩺 Where students slip.** $AB$ symmetric.

</details>

---

<a id="m8"></a>
### M8 · Idempotent

![M8 Idempotent](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

$A^2=A$. Simplify $(I+A)^3-7A$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- $A^2=A$ → all powers are $A$

**2. Which idea, and why?** The binomial formula is allowed with $I$.

**3. My strategy.** Expand, replace powers, subtract.

📖 **Not clear yet? Read:** [Lesson 10: Matrices with character](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** $I$ commutes with $A$.

**Step 1.** $I$ commutes with $A$: $(I+A)^3=I+3A+3A^2+A^3$.

**Step 2.** $A^2=A$, so $A^3=A$: $=I+7A$.

**Step 3.** Minus $7A$: $I$.

**✅ Answer.** $I$

**🔍 Does it make sense?** $A=I$: $8I-7I=I$. ✓

**🩺 Where students slip.** $(I+A)^3=I+A^3$.

</details>

---

<a id="m9"></a>
### M9 · Own equation

![M9 Own equation](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&2&2\cr 2&1&2\cr 2&2&1\end{pmatrix}$. Show $A^2-4A-5I=O$ and find $A^{-1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- equation for $A$ is given → gives the inverse

**2. Which idea, and why?** One multiplication replaces nine cofactors.

**3. My strategy.** Check, multiply by $A^{-1}$, solve.

📖 **Not clear yet? Read:** [Lesson 9: A matrix obeys its own equation](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Multiply by $A^{-1}$.

**Step 1.** $A^2$: diagonal $1+4+4=9$, others $2+2+4=8$.

**Step 2.** $A^2-4A-5I$: diagonal $9-4-5=0$, others $8-8=0$.

**Step 3.** Times $A^{-1}$: $A-4I-5A^{-1}=O$: $A^{-1}=\dfrac15(A-4I)$.

**Step 4.** Diagonal $1-4=-3$, others $2$.

**✅ Answer.** $\frac15\begin{pmatrix}-3&2&2\cr 2&-3&2\cr 2&2&-3\end{pmatrix}$

**🔍 Does it make sense?** $\dfrac15(-3+4+4)=1$. ✓

**🩺 Where students slip.** Nine cofactors.

</details>

---

<a id="m10"></a>
### M10 · Inverse of a product

![M10 Inverse of a product](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}3&2\cr 7&5\end{pmatrix}$, $B=\begin{pmatrix}6&7\cr 8&9\end{pmatrix}$. Find $(AB)^{-1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- $(AB)^{-1}$ → order reversed

**2. Which idea, and why?** First off what came last.

**3. My strategy.** Both inverses, then $B^{-1}A^{-1}$.

📖 **Not clear yet? Read:** [Lesson 7: Undo](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $B^{-1}A^{-1}$.

**Step 1.** $B^{-1}=\frac1{-2}\begin{pmatrix}9&-7\cr -8&6\end{pmatrix}$, $A^{-1}=\begin{pmatrix}5&-2\cr -7&3\end{pmatrix}$.

**✅ Answer.** $\begin{pmatrix}-47&\frac{39}2\cr 41&-17\end{pmatrix}$

**🔍 Does it make sense?** $\dfrac{9\cdot5+7\cdot7}{-2}=-47$. ✓

**🩺 Where students slip.** $A^{-1}B^{-1}$.

</details>

---

<a id="m11"></a>
### M11 · Orthogonal

![M11 Orthogonal](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$A=\frac13\begin{pmatrix}1&2&2\cr 2&1&-2\cr x&2&y\end{pmatrix}$ with $AA^T=I$. Find $x,y$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $AA^T=I$ → rows at right angles

**2. Which idea, and why?** Two conditions are linear: easy.

**3. My strategy.** Two scalar products, solve, check the length.

📖 **Not clear yet? Read:** [Lesson 10: Matrices with character](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Rows at right angles.

**Step 1.** $AA^T=I$: rows have length $1$ and stand at right angles.

**Step 2.** Row $1$ · row $3$: $x+4+2y=0$. Row $2$ · row $3$: $2x+2-2y=0$.

**Step 3.** Add: $3x+6=0$: $x=-2$, $y=-1$.

**✅ Answer.** $x=-2$, $y=-1$

**🔍 Does it make sense?** $4+4+1=9$. ✓

**🩺 Where students slip.** Only the lengths are used: signs open.

</details>

---

<a id="m12"></a>
### M12 · Row, table, column

![M12 Row, table, column](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$(1\ \ x\ \ 1)\begin{pmatrix}1&3&2\cr 2&5&1\cr 15&3&2\end{pmatrix}\begin{pmatrix}1\cr 2\cr x\end{pmatrix}=0$. Find $x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- row · table · column → one number

**2. Which idea, and why?** Multiply from left to right, keep the order.

**3. My strategy.** Row times table, then column, quadratic.

📖 **Not clear yet? Read:** [Lesson 2: Row meets column](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** From the left.

**Step 1.** $(2x+16,\ 5x+6,\ x+4)$.

**Step 2.** $x^2+16x+28=0$.

**✅ Answer.** $-2$ or $-14$

**🔍 Does it make sense?** $x=-2$: $12-8-4=0$. ✓

**🩺 Where students slip.** Order of the factors changed.

</details>

---

<a id="m13"></a>
### M13 · Square is I

![M13 Square is I](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}\alpha&\beta\cr \gamma&-\alpha\end{pmatrix}$ and $A^2=I$. Condition? How many such matrices with integers?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- $A^2=I$ → multiply out

**2. Which idea, and why?** The mixed places cancel by themselves.

**3. My strategy.** Square, one condition, look for a family.

📖 **Not clear yet? Read:** [Lesson 7: Undo](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $A^2=(\alpha^2+\beta\gamma)I$.

**Step 1.** $A^2=\begin{pmatrix}\alpha^2+\beta\gamma&0\cr0&\alpha^2+\beta\gamma\end{pmatrix}$.

**Step 2.** $=I$ needs $\alpha^2+\beta\gamma=1$.

**Step 3.** Example: $\alpha=1$, $\beta=0$, $\gamma$ any integer: infinitely many.

**✅ Answer.** $\alpha^2+\beta\gamma=1$; infinitely many

**🔍 Does it make sense?** $\alpha=2$, $\beta=3$, $\gamma=-1$: $4-3=1$. ✓

**🩺 Where students slip.** Only $\pm I$.

</details>

---

<a id="m14"></a>
### M14 · Two bonds

![M14 Two bonds](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

$30\thinspace 000$ rupees are put into two bonds with $5\%$ and $7\%$ interest. How to divide for a yearly interest of (a) $1800$, (b) $2000$ rupees?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- two amounts, two rates → row times column

**2. Which idea, and why?** One product gives the whole interest.

**3. My strategy.** Set up, solve twice.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $(x\ \ 30\thinspace 000-x)\begin{pmatrix}0.05\cr 0.07\end{pmatrix}$.

**Step 1.** $x$ at $5\%$, $30000-x$ at $7\%$: $0.05x+0.07(30000-x)=2100-0.02x$.

**Step 2.** (a) $=1800$: $x=15000$.

**Step 3.** (b) $=2000$: $x=5000$, the rest $25000$.

**✅ Answer.** (a) $15\thinspace 000$ each; (b) $5\thinspace 000$ and $25\thinspace 000$

**🔍 Does it make sense?** $750+1050=1800$; $250+1750=2000$. ✓

**🩺 Where students slip.** Percent as whole numbers.

</details>

---

<a id="m15"></a>
### M15 · Sum of squares

![M15 Sum of squares](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

How many $3\times3$ matrices with elements from $\lbrace -1,0,1\rbrace$ have $\mathrm{tr}(AA^T)=3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- $\mathrm{tr}(AA^T)$ → sum of all squares

**2. Which idea, and why?** Each $\pm1$ gives $1$, each $0$ nothing.

**3. My strategy.** Choose the places, then the signs.

📖 **Not clear yet? Read:** [Lesson 6: Mirror part and turning part](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Sum of all squares.

**Step 1.** Three elements $\pm1$: $\binom93\cdot2^3$.

**✅ Answer.** $672$

**🔍 Does it make sense?** $84\cdot8=672$. ✓

**🩺 Where students slip.** $84$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Fifty times

![A1 Fifty times](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

$P=\begin{pmatrix}1&0&0\cr 4&1&0\cr 16&4&1\end{pmatrix}$, $Q=[q_{ij}]=P^{50}$. Find $\frac{q_{31}+q_{32}}{q_{21}}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A matrix is $I$ plus a small rest that dies out.

**2. What do the words tell me?**

- ones on the diagonal, zeros above → $I+N$

**3. What do I want, and what is my plan?**

- I want: Three elements.
- **My strategy:** $N^2$, $N^3$, binomial with three terms.

**4. Which idea, and why?** $N^3=O$ **cuts** the long formula.

📖 **Not clear yet? Read:** [Lesson 11: To the power fifty](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $P=I+N$, $N^3=O$.

**Step 1.** $P^{50}=I+50N+1225N^2$, $N^2$ has only $16$ at $(3,1)$.

**Step 2.** $q_{21}=q_{32}=200$, $q_{31}=800+19\thinspace 600$.

**✅ Answer.** $103$

**🔍 Does it make sense?** $\dfrac{20400+200}{200}=103$. ✓

**🩺 Where students slip.** $N^2$ forgotten: $5$.

</details>

---

<a id="a2"></a>
### A2 · Find K

![A2 Find K](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}0&2\cr K&-1\end{pmatrix}$ and $A(A^3+3I)=2I$. $K$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A high power must fit a simple equation.

**2. What do the words tell me?**

- $A^4$, $2\times2$ → own equation

**3. What do I want, and what is my plan?**

- I want: $K$.
- **My strategy:** $A^2$, then $A^4$, sort by $A$ and $I$.

**4. Which idea, and why?** $A$ is no multiple of $I$: **both** brackets are zero.

📖 **Not clear yet? Read:** [Lesson 9: A matrix obeys its own equation](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** $A^2=-A+2KI$.

**Step 1.** $A^4=-(1+4K)A+(2K+4K^2)I$.

**Step 2.** $(2-4K)A+(2K+4K^2-2)I=O$.

**✅ Answer.** $\frac12$

**🔍 Does it make sense?** $2-2=0$; $1+1-2=0$. ✓

**🩺 Where students slip.** Only one of the two conditions.

</details>

---

<a id="a3"></a>
### A3 · Signs

![A3 Signs](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

$A$ symmetric, $B$ skew, $(A+B)(A-B)=(A-B)(A+B)$. $(AB)^T=(-1)^kAB$: which $k$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A condition hides that two matrices commute.

**2. What do the words tell me?**

- two products equal → multiply out

**3. What do I want, and what is my plan?**

- I want: $k$.
- **My strategy:** First $AB=BA$, then transpose.

**4. Which idea, and why?** One sign comes from the **skew** one.

📖 **Not clear yet? Read:** [Lesson 13: Counting and proving](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** First: $AB=BA$.

**Step 1.** $(A+B)(A-B)=A^2-AB+BA-B^2$; the other: $A^2+AB-BA-B^2$.

**Step 2.** Equal: $AB=BA$.

**Step 3.** $(AB)^T=B^TA^T=(-B)A=-BA=-AB$.

**Step 4.** $(-1)^k=-1$: $k$ odd.

**✅ Answer.** all odd $k$

**🔍 Does it make sense?** $k=1,3,5,\ldots$ ✓

**🩺 Where students slip.** Even.

</details>

---

<a id="a4"></a>
### A4 · Skew or not

![A4 Skew or not](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* $X,Y$ skew, $Z$ symmetric ($3\times3$). Which are skew: (A) $Y^3Z^4-Z^4Y^3$, (B) $X^{44}+Y^{44}$, (C) $X^4Z^3-Z^3X^4$, (D) $X^{23}+Y^{23}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Powers of skew and symmetric matrices are mixed.

**2. What do the words tell me?**

- "skew" → transpose gives minus

**3. What do I want, and what is my plan?**

- I want: Skew ones.
- **My strategy:** Sign of each power, then the order turns.

**4. Which idea, and why?** $(-1)^{\text{power}}$ and **reversed order** work together.

📖 **Not clear yet? Read:** [Lesson 13: Counting and proving](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Transpose.

**Step 1.** Odd powers of skew: skew. Even: symmetric.

**✅ Answer.** (C), (D)

**🔍 Does it make sense?** (A): $(-1)(Z^4Y^3)+Y^3Z^4$: the same. ✓

**🩺 Where students slip.** (A): it is symmetric.

</details>

---

<a id="a5"></a>
### A5 · Square zero, square one

![A5 Square zero, square one](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

Describe all real $2\times2$ matrices with (a) $A^2=O$, (b) $A^2=I$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** What can become zero or one when squared?

**2. What do the words tell me?**

- all $2\times2$ → use trace and determinant

**3. What do I want, and what is my plan?**

- I want: All solutions.
- **My strategy:** $A^2=tA-DI$, two cases for $t$.

**4. Which idea, and why?** If $t\ne0$, then $A$ is a **multiple of $I$**.

📖 **Not clear yet? Read:** [Lesson 12: Matrices move pictures](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $A^2=tA-DI$.

**Step 1.** (a) $tA=DI$: $t=0$, $D=0$. (b) $tA=(1+D)I$: $A=kI$ or $t=0$, $D=-1$.

**✅ Answer.** (a) $\begin{pmatrix}a&b\cr c&-a\end{pmatrix}$ with $a^2+bc=0$; (b) $\pm I$ and $\begin{pmatrix}a&b\cr c&-a\end{pmatrix}$ with $a^2+bc=1$

**🔍 Does it make sense?** $\begin{pmatrix}0&1\cr0&0\end{pmatrix}^2=O$. ✓

**🩺 Where students slip.** Only $O$, only $\pm I$.

</details>

---

<a id="a6"></a>
### A6 · Sum five

![A6 Sum five](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

How many $3\times3$ matrices $M$ with elements from $\lbrace 0,1,2\rbrace$ have the diagonal sum of $M^TM$ equal to $5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Nine squares must add to five.

**2. What do the words tell me?**

- diagonal sum of $M^TM$ → squares

**3. What do I want, and what is my plan?**

- I want: Number.
- **My strategy:** Split $5$, count each way.

**4. Which idea, and why?** The places are **different**, so order counts.

📖 **Not clear yet? Read:** [Lesson 13: Counting and proving](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $5=1+1+1+1+1=4+1$.

**Step 1.** $\mathrm{tr}(M^TM)$ is the sum of all nine squares; possible squares: $0,1,4$.

**Step 2.** $5=1+1+1+1+1$: $\dbinom95=126$.

**Step 3.** $5=4+1$: place for $2$: $9$, for $1$: $8$: $72$.

**Step 4.** $126+72=198$.

**✅ Answer.** $198$

**🔍 Does it make sense?** $4+1=5$ uses two places. ✓

**🩺 Where students slip.** $126$.

</details>

---

<a id="a7"></a>
### A7 · Nilpotent

![A7 Nilpotent](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

$N=\begin{pmatrix}0&2&1\cr 0&0&3\cr 0&0&0\end{pmatrix}$. Find $(I-N)^{-1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A short geometric series gives the inverse.

**2. What do the words tell me?**

- zeros on and below the diagonal → $N^3=O$

**3. What do I want, and what is my plan?**

- I want: Inverse.
- **My strategy:** Powers of $N$, then the sum.

**4. Which idea, and why?** $(1-x)(1+x+x^2)=1-x^3$ works **also here**.

📖 **Not clear yet? Read:** [Lesson 10: Matrices with character](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $N^3=O$.

**Step 1.** $N^2$: only at $(1,3)$: $2\cdot3=6$. $N^3=O$.

**Step 2.** $(I-N)(I+N+N^2)=I-N^3=I$.

**Step 3.** So $(I-N)^{-1}=I+N+N^2$: place $(1,3)$: $1+6=7$.

**✅ Answer.** $\begin{pmatrix}1&2&7\cr 0&1&3\cr 0&0&1\end{pmatrix}$

**🔍 Does it make sense?** $(1,3)$: $7-2\cdot3-1=0$. ✓

**🩺 Where students slip.** $I+N$.

</details>

---

<a id="a8"></a>
### A8 · Sandwich

![A8 Sandwich](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

$P=\begin{pmatrix}\frac{\sqrt3}2&\frac12\cr -\frac12&\frac{\sqrt3}2\end{pmatrix}$, $A=\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$, $Q=PAP^T$. Find $P^TQ^{2005}P$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Outer pieces cancel in a long chain.

**2. What do the words tell me?**

- $PAP^T$ → sandwich

**3. What do I want, and what is my plan?**

- I want: The inner part.
- **My strategy:** $P^TP$ first, then the chain.

**4. Which idea, and why?** Between two factors always stands **$I$**.

📖 **Not clear yet? Read:** [Lesson 11: To the power fifty](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** $P^TP=I$.

**Step 1.** $P$ is a turning matrix: $P^TP=I$.

**Step 2.** $Q^2=PAP^TPAP^T=PA^2P^T$, so $Q^{2005}=PA^{2005}P^T$.

**Step 3.** $P^TQ^{2005}P=A^{2005}=\begin{pmatrix}1&2005\cr0&1\end{pmatrix}$.

**✅ Answer.** $\begin{pmatrix}1&2005\cr 0&1\end{pmatrix}$

**🔍 Does it make sense?** $\left(\dfrac{\sqrt3}2\right)^2+\left(\dfrac12\right)^2=1$. ✓

**🩺 Where students slip.** Calculating $Q$.

</details>

---

<a id="a9"></a>
### A9 · Friends

![A9 Friends](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

Find all $2\times2$ matrices that commute with $\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Which matrices get on with the shear?

**2. What do the words tell me?**

- "commute" → $XB=BX$

**3. What do I want, and what is my plan?**

- I want: All of them.
- **My strategy:** Take $I$ away, two products, compare.

**4. Which idea, and why?** $I$ commutes with everything: it gives **no** condition.

📖 **Not clear yet? Read:** [Lesson 12: Matrices move pictures](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Only $N=\begin{pmatrix}0&1\cr 0&0\end{pmatrix}$ matters.

**Step 1.** $\begin{pmatrix}c&d\cr 0&0\end{pmatrix}=\begin{pmatrix}0&a\cr 0&c\end{pmatrix}$.

**✅ Answer.** $\begin{pmatrix}a&b\cr 0&a\end{pmatrix}$

**🔍 Does it make sense?** $B$ itself has this form. ✓

**🩺 Where students slip.** Only $kI$.

</details>

---

<a id="a10"></a>
### A10 · Sum of powers

![A10 Sum of powers](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&2\cr 0&1\end{pmatrix}$, $S=A+A^2+\ldots+A^{20}$. Find $S$ and the sum of its elements.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Twenty powers are added.

**2. What do the words tell me?**

- shear → only one place grows

**3. What do I want, and what is my plan?**

- I want: $S$ and its elements.
- **My strategy:** Pattern, add place by place.

**4. Which idea, and why?** Each place is an **own** sum.

📖 **Not clear yet? Read:** [Lesson 11: To the power fifty](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $A^n=\begin{pmatrix}1&2n\cr 0&1\end{pmatrix}$.

**Step 1.** $A^n=\begin{pmatrix}1&2n\cr0&1\end{pmatrix}$.

**Step 2.** Sum for $n=1$ to $20$: diagonal $20$; upper place $2\cdot\dfrac{20\cdot21}2=420$.

**Step 3.** Elements: $20+420+0+20=460$.

**✅ Answer.** $\begin{pmatrix}20&420\cr 0&20\end{pmatrix}$; $460$

**🔍 Does it make sense?** $1+2+\ldots+20=210$. ✓

**🩺 Where students slip.** $A\cdot20$.

</details>

---

<a id="a11"></a>
### A11 · Round trip

![A11 Round trip](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

$R$ turns by $30^\circ$. Find $I+R+R^2+\ldots+R^{11}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

What do twelve arrows look like, each turned by $30^\circ$?

📖 **Not clear yet? Read:** [Lesson 12: Matrices move pictures](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Multiply by $R-I$ like a geometric series.

> **Key idea.** Multiply by $R-I$.

**Step 1.** $(R-I)S=R^{12}-I=O$ and $\lvert R-I\rvert\ne0$.

**✅ Answer.** $O$

**🔍 Does it make sense?** Twelve arrows close to a circle: sum zero. ✓

**🩺 Where students slip.** $12R$.

</details>

---

<a id="a12"></a>
### A12 · Rabbits

![A12 Rabbits](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

$F=\begin{pmatrix}1&1\cr 1&0\end{pmatrix}$. Use $F^2=F+I$ to find $F^{10}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Replace $F^2$ again and again. Which numbers stand in front?

📖 **Not clear yet? Read:** [Lesson 9: A matrix obeys its own equation](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Pattern of the numbers, then put in $F$.

> **Key idea.** $F^n=f_nF+f_{n-1}I$.

**Step 1.** $F^3=F\cdot F^2=F^2+F=2F+I$; $F^4=3F+2I$: the Fibonacci numbers.

**Step 2.** $F^n=f_nF+f_{n-1}I$: $F^{10}=55F+34I$.

**Step 3.** $\begin{pmatrix}55+34&55\cr55&34\end{pmatrix}$.

**✅ Answer.** $\begin{pmatrix}89&55\cr 55&34\end{pmatrix}$

**🔍 Does it make sense?** $\lvert F^{10}\rvert=89\cdot34-55^2=1$. ✓

**🩺 Where students slip.** $F^{10}=10F$.

</details>

---

<a id="a13"></a>
### A13 · Three by three

![A13 Three by three](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

Find the inverse of $\begin{pmatrix}0&1&2\cr 1&2&3\cr 3&1&1\end{pmatrix}$ by row operations.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

The corner is zero. What is the first legal step?

📖 **Not clear yet? Read:** [Lesson 8: Step by step to I](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Swap, clear column by column, divide.

> **Key idea.** First swap $R_1$, $R_2$.

**Step 1.** $R_3-3R_1$; $R_1-2R_2$, $R_3+5R_2$; $\frac12R_3$; $R_1+R_3$, $R_2-2R_3$.

**✅ Answer.** $\frac12\begin{pmatrix}1&-1&1\cr -8&6&-2\cr 5&-3&1\end{pmatrix}$

**🔍 Does it make sense?** Row $1$ of $A$ · column $1$: $\dfrac12(-8+10)=1$. ✓

**🩺 Where students slip.** Zero stays in the corner.

</details>

---

<a id="a14"></a>
### A14 · Two that copy

![A14 Two that copy](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

$AB=A$ and $BA=B$. Show $A^2=A$, $B^2=B$ and find $(A+B)^7$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Write $A^2$ and replace one $A$ by $AB$.

📖 **Not clear yet? Read:** [Lesson 10: Matrices with character](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Squares, then $(A+B)^2$, then the pattern.

> **Key idea.** $A^2=(AB)A=A(BA)=AB$.

**Step 1.** $A^2=(AB)A=A(BA)=AB=A$. In the same way $B^2=(BA)B=B(AB)=BA=B$.

**Step 2.** $(A+B)^2=A^2+AB+BA+B^2=2A+2B$.

**Step 3.** Each further factor doubles: $(A+B)^7=2^6(A+B)=64(A+B)$.

**✅ Answer.** $64(A+B)$

**🔍 Does it make sense?** $A=B=I$: $(2I)^7=128I=64\cdot2I$. ✓

**🩺 Where students slip.** $A^7+B^7$.

</details>

---

<a id="a15"></a>
### A15 · True?

![A15 True?](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* (A) $A^TA$ is symmetric for every $A$. (B) $A^2=O$ gives $A=O$. (C) $A,B$ symmetric: $AB$ is symmetric only if $AB=BA$. (D) For real $A$: $A^TA=O$ gives $A=O$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

For each sentence: prove it, or find one small counterexample.

📖 **Not clear yet? Read:** [Lesson 13: Counting and proving](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Transpose, example, trace.

> **Key idea.** Trace of $A^TA$.

**Step 1.** (A) $(A^TA)^T=A^TA$: true.

**Step 2.** (B) $\begin{pmatrix}0&1\cr0&0\end{pmatrix}$ has the square $O$: false.

**Step 3.** (C) $(AB)^T=BA$: symmetric exactly if $AB=BA$: true.

**Step 4.** (D) The trace of $A^TA$ is the sum of all squares: $0$ only for $A=O$: true.

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** Counterexample for (B) has one $1$ only. ✓

**🩺 Where students slip.** (B).

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
