# Relations and Functions — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\mathbb R$ real numbers, $\mathbb N=\lbrace 1,2,3,\ldots\rbrace$, $\mathbb Z$ whole numbers. $[x]$ greatest whole number $\le x$, $\lbrace x\rbrace =x-[x]$. $f\circ g$ means: first $g$, then $f$. $n(A)$ number of elements.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) How many relations? · [B2](#b2) Three tests · [B3](#b3) Remainders · [B4](#b4) Perpendicular lines · [B5](#b5) Straight line · [B6](#b6) Next number · [B7](#b7) Order matters · [B8](#b8) Inverse of a fraction · [B9](#b9) Counting functions · [B10](#b10) Onto two · [B11](#b11) Even or odd? · [B12](#b12) Common period · [B13](#b13) Domain · [B14](#b14) Three times · [B15](#b15) Range of a parabola

**🟡 Medium** — [M1](#m1) Nearly an equivalence · [M2](#m2) Smallest equivalence · [M3](#m3) Counting boxes · [M4](#m4) Squeezed line · [M5](#m5) Cubic without a turn · [M6](#m6) Onto three · [M7](#m7) Domain of a double root · [M8](#m8) Inverse with a logarithm · [M9](#m9) Swap x and 1/x · [M10](#m10) Adding up · [M11](#m11) Range with D · [M12](#m12) Hidden periods · [M13](#m13) Find the outer function · [M14](#m14) Quadratic with [x] · [M15](#m15) Nobody at home

**🔴 Advanced** — [A1](#a1) Meeting its inverse · [A2](#a2) Pairs that add to one · [A3](#a3) Polynomial with a mirror · [A4](#a4) Twice gives back · [A5](#a5) Bent line · [A6](#a6) Matching: relations · [A7](#a7) Pieces inside pieces · [A8](#a8) Two shifted arguments · [A9](#a9) Two thousand times · [A10](#a10) Line plus half circle · [A11](#a11) Whole and rest · [A12](#a12) Between two mirrors · [A13](#a13) Not quite · [A14](#a14) Line with waves · [A15](#a15) How bright is the Sun?

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · How many relations?

![B1 How many relations?](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

$A$ has $3$ and $B$ has $2$ elements. How many relations from $A$ to $B$ are there?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "how many relations" → in or out

**2. Which idea, and why?** Each pair is a free decision.

📖 **Not clear yet? Read:** [Lesson 1: A relation is a table of ticks](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $A\times B$ has $6$ pairs. Each one is in or out.

**✅ Answer.** $2^6=64$

**🔍 Does it make sense?** $3\cdot2=6$; $2^6=64$. ✓

</details>

---

<a id="b2"></a>
### B2 · Three tests

![B2 Three tests](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$R=\lbrace (1,1),(2,2),(3,3),(1,2),(2,3)\rbrace$ on $\lbrace 1,2,3\rbrace$. Is it reflexive, symmetric, transitive?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- list of pairs → three tests

**2. Which idea, and why?** Loops, back ways, short cuts.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** All loops are there. $(2,1)$ is missing.

**Step 2.** $(1,2)$ and $(2,3)$ need $(1,3)$: missing.

**✅ Answer.** Only reflexive

**🔍 Does it make sense?** One missing pair is enough each time. ✓

</details>

---

<a id="b3"></a>
### B3 · Remainders

![B3 Remainders](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

On $\mathbb Z$: $aRb$ if $a-b$ is divisible by $5$. How many classes are there? Write the class of $7$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "difference divisible by $5$" → same remainder

**2. Which idea, and why?** $5$ possible remainders.

📖 **Not clear yet? Read:** [Lesson 3: Equivalence: sorting into boxes](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** Same remainder, same class: remainders $0$ to $4$.

**✅ Answer.** $5$ classes; $\lbrace \ldots,-3,2,7,12,\ldots\rbrace$

**🔍 Does it make sense?** $7-2=5$, $12-7=5$. ✓

</details>

---

<a id="b4"></a>
### B4 · Perpendicular lines

![B4 Perpendicular lines](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

On the lines of a plane: $aRb$ if $a\perp b$. Which properties has $R$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- $\perp$ → try one, two, three lines

**2. Which idea, and why?** Turning by $90^\circ$ twice gives parallel.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** No line is perpendicular to itself.

**Step 2.** $a\perp b$, $b\perp c$: then $a\parallel c$.

**✅ Answer.** Only symmetric

**🔍 Does it make sense?** The corner of a square shows it. ✓

</details>

---

<a id="b5"></a>
### B5 · Straight line

![B5 Straight line](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Show that $f:\mathbb R\to\mathbb R$, $f(x)=2x+3$ is bijective and find $f^{-1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "bijective" → one-one and onto

**2. Which idea, and why?** Every $y$ must have exactly one $x$.

📖 **Not clear yet? Read:** [Lesson 6: Onto: is everything reached?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $2x_1+3=2x_2+3\Rightarrow x_1=x_2$.

**Step 2.** $y=2x+3$ has the solution $x=\dfrac{y-3}2$ for every $y$.

**✅ Answer.** $f^{-1}(x)=\dfrac{x-3}2$

**🔍 Does it make sense?** $f^{-1}(f(1))=\dfrac{5-3}2=1$. ✓

</details>

---

<a id="b6"></a>
### B6 · Next number

![B6 Next number](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb N\to\mathbb N$, $f(n)=n+1$. One-one? Onto?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $\mathbb N$ as target → is $1$ reached?

**2. Which idea, and why?** Onto depends on the target set.

📖 **Not clear yet? Read:** [Lesson 5: One-one: no collision](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Different numbers have different successors.

**Step 2.** $1$ is not the successor of any number.

**✅ Answer.** One-one, not onto

**🔍 Does it make sense?** $f(n)=1$ needs $n=0$. ✓

</details>

---

<a id="b7"></a>
### B7 · Order matters

![B7 Order matters](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^2$, $g(x)=x+1$. Find $(f\circ g)(x)$ and $(g\circ f)(x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- $f\circ g$ → $g$ first

**2. Which idea, and why?** The right one meets $x$ first.

📖 **Not clear yet? Read:** [Lesson 8: Two machines in a row](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $f(g(x))$: first $+1$, then square.

**✅ Answer.** $(x+1)^2$; $x^2+1$

**🔍 Does it make sense?** $x=1$: $4$ and $2$: different. ✓

</details>

---

<a id="b8"></a>
### B8 · Inverse of a fraction

![B8 Inverse of a fraction](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find the inverse of $f(x)=\dfrac{2x+1}{x-3}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- inverse of a fraction → solve for $x$

**2. Which idea, and why?** Collect all $x$ on one side.

📖 **Not clear yet? Read:** [Lesson 10: The way back: inverse function](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $y(x-3)=2x+1$.

**Step 2.** $x(y-2)=3y+1$.

**✅ Answer.** $f^{-1}(x)=\dfrac{3x+1}{x-2}$

**🔍 Does it make sense?** $f(4)=9$; $f^{-1}(9)=\dfrac{28}7=4$. ✓

</details>

---

<a id="b9"></a>
### B9 · Counting functions

![B9 Counting functions](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

How many functions go from a set with $3$ elements to one with $5$? How many of them are one-one?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- functions / one-one → choices with / without repetition

**2. Which idea, and why?** Each start element chooses once.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** Each of the $3$ has $5$ choices: $5^3$.

**Step 2.** One-one: $5\cdot4\cdot3$.

**✅ Answer.** $125$; $60$

**🔍 Does it make sense?** $60\lt125$. ✓

**🩺 Where students slip.** $3^5$.

</details>

---

<a id="b10"></a>
### B10 · Onto two

![B10 Onto two](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

How many onto functions go from $4$ elements to $2$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "onto" two → take away the bad ones

**2. Which idea, and why?** Bad: only one target is used.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** All: $2^4$. Not onto: all to one of the two.

**✅ Answer.** $14$

**🔍 Does it make sense?** $16-2=14$. ✓

</details>

---

<a id="b11"></a>
### B11 · Even or odd?

![B11 Even or odd?](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Even, odd or neither: (a) $x^3+\sin x$ (b) $x^2+\cos x$ (c) $x+1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- even, odd → put in $-x$

**2. Which idea, and why?** Odd + odd is odd, even + even is even.

📖 **Not clear yet? Read:** [Lesson 12: Even, odd, periodic: symmetry works for you](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** Put in $-x$.

**✅ Answer.** (a) odd (b) even (c) neither

**🔍 Does it make sense?** $-x+1$ is neither $x+1$ nor $-(x+1)$. ✓

</details>

---

<a id="b12"></a>
### B12 · Common period

![B12 Common period](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find the period of $\sin3x+\cos2x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- sum of two waves → common multiple

**2. Which idea, and why?** Both must start again together.

📖 **Not clear yet? Read:** [Lesson 12: Even, odd, periodic: symmetry works for you](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\dfrac{2\pi}3$ and $\pi$: smallest common multiple.

**✅ Answer.** $2\pi$

**🔍 Does it make sense?** $3\cdot\dfrac{2\pi}3=2\cdot\pi$. ✓

</details>

---

<a id="b13"></a>
### B13 · Domain

![B13 Domain](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Find the domain of $\sqrt{x-2}+\dfrac1{x-5}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- root and denominator → two conditions

**2. Which idea, and why?** Both must be fulfilled.

📖 **Not clear yet? Read:** [Lesson 8: Two machines in a row](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $x\ge2$ and $x\ne5$.

**✅ Answer.** $[2,5)\cup(5,\infty)$

**🔍 Does it make sense?** $x=2$: $0-\dfrac13$ exists. ✓

</details>

---

<a id="b14"></a>
### B14 · Three times

![B14 Three times](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\dfrac1{1-x}$. Find $f(f(x))$ and $f(f(f(x)))$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- $f(f(x))$ → put the whole fraction in

**2. Which idea, and why?** Then clear the double fraction.

📖 **Not clear yet? Read:** [Lesson 9: Pieces and repetition](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $f(f(x))=\dfrac1{1-\frac1{1-x}}=\dfrac{1-x}{-x}$.

**Step 2.** Put this into $f$ again.

**✅ Answer.** $\dfrac{x-1}x$; $x$

**🔍 Does it make sense?** $x=2$: $-1$, $\dfrac12$, $2$. ✓

</details>

---

<a id="b15"></a>
### B15 · Range of a parabola

![B15 Range of a parabola](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Find the range of $x^2-4x+7$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- range of a quadratic → complete the square

**2. Which idea, and why?** A square is never negative.

📖 **Not clear yet? Read:** [Lesson 13: Greatest integer and range](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $(x-2)^2+3$.

**✅ Answer.** $[3,\infty)$

**🔍 Does it make sense?** $x=2$ gives $4-8+7=3$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Nearly an equivalence

![M1 Nearly an equivalence](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

On $\mathbb R$: $aRb$ if $1+ab\gt0$. Reflexive, symmetric, transitive?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- rule with a product → try different signs

**2. Which idea, and why?** Transitive fails at a change of sign.

**3. My strategy.** Two easy tests, then search a chain.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Look for a chain that jumps from positive to negative.

**Step 1.** $1+a^2\gt0$: reflexive. $ab=ba$: symmetric.

**Step 2.** $1,\ -\frac12,\ -\frac32$: $1-\frac12\gt0$, $1+\frac34\gt0$, but $1-\frac32\lt0$.

**✅ Answer.** Reflexive and symmetric, **not** transitive

**🔍 Does it make sense?** $1,-\dfrac12,-\dfrac32$: yes, yes, no. ✓

**🩺 Where students slip.** Testing only positive numbers.

</details>

---

<a id="m2"></a>
### M2 · Smallest equivalence

![M2 Smallest equivalence](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find the smallest equivalence relation on $\lbrace 1,2,3,4\rbrace$ that contains $(1,2)$ and $(2,3)$. How many pairs has it?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "smallest equivalence" → boxes

**2. Which idea, and why?** Elements that are linked lie in one box.

**3. My strategy.** Join, then add the squares of the sizes.

📖 **Not clear yet? Read:** [Lesson 3: Equivalence: sorting into boxes](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Join boxes: $1,2,3$ belong together.

**Step 1.** Classes $\lbrace 1,2,3\rbrace$ and $\lbrace 4\rbrace$.

**Step 2.** $3^2+1^2$ pairs.

**✅ Answer.** $10$ pairs

**🔍 Does it make sense?** $9+1=10$. ✓

**🩺 Where students slip.** Adding only $(1,3)$ and the reversed pairs, and forgetting $(4,4)$.

</details>

---

<a id="m3"></a>
### M3 · Counting boxes

![M3 Counting boxes](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

How many equivalence relations are there on $\lbrace 1,2,3,4\rbrace$? How many of them contain $(1,2)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "how many equivalence relations" → ways to make boxes

**2. Which idea, and why?** Each sorting is one relation.

**3. My strategy.** Go through the sizes; then glue $1,2$.

📖 **Not clear yet? Read:** [Lesson 4: How many relations of each kind?](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Count the ways to sort into boxes.

**Step 1.** Sizes $4$: $1$; $3+1$: $4$; $2+2$: $3$; $2+1+1$: $6$; $1+1+1+1$: $1$.

**Step 2.** With $1,2$ glued together: $3$ objects, $5$ ways.

**✅ Answer.** $15$; $5$

**🔍 Does it make sense?** $1+4+3+6+1=15$. ✓

**🩺 Where students slip.** Counting $2+2$ six times. The two boxes have no names.

</details>

---

<a id="m4"></a>
### M4 · Squeezed line

![M4 Squeezed line](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$, $f(x)=\dfrac x{1+|x|}$. One-one? Onto? Find the range.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- $\lvert x\rvert$ → two cases

**2. Which idea, and why?** The function is odd: one half is enough.

**3. My strategy.** Rising? Limits? Then mirror.

📖 **Not clear yet? Read:** [Lesson 6: Onto: is everything reached?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Two cases, $x\ge0$ and $x\lt0$.

**Step 1.** $x\ge0$: $1-\dfrac1{1+x}$ rises from $0$ towards $1$.

**Step 2.** Odd function: the other half from $0$ down towards $-1$.

**✅ Answer.** One-one; range $(-1,1)$, so not onto $\mathbb R$

**🔍 Does it make sense?** $f(1)=\dfrac12$, $f(-1)=-\dfrac12$. ✓

**🩺 Where students slip.** Saying many-one because $|x|$ appears.

</details>

---

<a id="m5"></a>
### M5 · Cubic without a turn

![M5 Cubic without a turn](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

For which $a$ is $f(x)=x^3+ax^2+3x+5$ one-one on $\mathbb R$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- cubic, one-one → never turns

**2. Which idea, and why?** A turn would give equal values.

**3. My strategy.** $f'$, discriminant.

📖 **Not clear yet? Read:** [Lesson 5: One-one: no collision](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $f'(x)\ge0$ everywhere.

**Step 1.** $f'(x)=3x^2+2ax+3$. One-one: $f'\ge0$ for all $x$.

**Step 2.** The parabola opens upwards: no two zeros: $D\le0$.

**Step 3.** $4a^2-36\le0$: $a^2\le9$: $-3\le a\le3$.

**✅ Answer.** $-3\le a\le3$

**🔍 Does it make sense?** $a=3$: $f'=3(x+1)^2\ge0$. ✓

**🩺 Where students slip.** Excluding $a=\pm3$. A single zero of $f'$ does no harm.

</details>

---

<a id="m6"></a>
### M6 · Onto three

![M6 Onto three](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

How many onto functions go from $5$ elements to $3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "onto $3$" → inclusion and exclusion

**2. Which idea, and why?** Bad cases overlap.

**3. My strategy.** All − miss one + miss two.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** All, minus those that miss one, plus those that miss two.

**Step 1.** All functions: $3^5=243$.

**Step 2.** One fixed target is missed: $2^5=32$, three choices: $96$.

**Step 3.** Two are missed: counted twice, give back $3\cdot1$.

**Step 4.** $243-96+3=150$.

**✅ Answer.** $150$

**🔍 Does it make sense?** $150=3!\cdot25$. ✓

**🩺 Where students slip.** Choosing three elements first ($5\cdot4\cdot3$) and then the rest: counts many functions several times.

</details>

---

<a id="m7"></a>
### M7 · Domain of a double root

![M7 Domain of a double root](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\sqrt{x-1}$. Find the domain of $f(f(x))$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- $f(f(x))$, domain → from inside to outside

**2. Which idea, and why?** The inner value must lie in the domain of $f$.

**3. My strategy.** Two conditions, take the stronger.

📖 **Not clear yet? Read:** [Lesson 8: Two machines in a row](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** First the inner function, then the outer one.

**Step 1.** $f(f(x))=\sqrt{\sqrt{x-1}-1}$.

**Step 2.** Inner root: $x\ge1$.

**Step 3.** Outer root: $\sqrt{x-1}\ge1$, so $x-1\ge1$: $x\ge2$.

**✅ Answer.** $[2,\infty)$

**🔍 Does it make sense?** $x=2$: $f(f(2))=0$. ✓

**🩺 Where students slip.** Stopping at $x\ge1$.

</details>

---

<a id="m8"></a>
### M8 · Inverse with a logarithm

![M8 Inverse with a logarithm](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find the inverse of $f(x)=\dfrac{e^x-e^{-x}}2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- $e^x$ and $e^{-x}$ → $t=e^x$

**2. Which idea, and why?** Times $t$ gives a quadratic.

**3. My strategy.** Quadratic in $t$, choose $t\gt0$, then $\ln$.

📖 **Not clear yet? Read:** [Lesson 10: The way back: inverse function](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Put $t=e^x$: a quadratic equation.

**Step 1.** $t^2-2yt-1=0$: $t=y\pm\sqrt{y^2+1}$.

**Step 2.** $t\gt0$: only $+$.

**✅ Answer.** $f^{-1}(x)=\ln\left(x+\sqrt{x^2+1}\right)$

**🔍 Does it make sense?** $x=0$: $\ln1=0=f(0)$. ✓

**🩺 Where students slip.** Keeping both signs.

</details>

---

<a id="m9"></a>
### M9 · Swap x and 1/x

![M9 Swap x and 1/x](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

$f(x)+2f\left(\dfrac1x\right)=3x$ for $x\ne0$. Find $f(x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $x$ and $\dfrac1x$ → swap them

**2. Which idea, and why?** Two equations for two unknown values.

**3. My strategy.** Second equation, then remove $f\left(\dfrac1x\right)$.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Replace $x$ by $\dfrac1x$: a second equation.

**Step 1.** $f\left(\frac1x\right)+2f(x)=\dfrac3x$.

**Step 2.** Twice the second minus the first: $3f(x)=\dfrac6x-3x$.

**✅ Answer.** $f(x)=\dfrac2x-x$

**🔍 Does it make sense?** $f(1)=1$: $1+2=3$. ✓

**🩺 Where students slip.** Trying $f(x)=ax$ only.

</details>

---

<a id="m10"></a>
### M10 · Adding up

![M10 Adding up](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

$f(x+y)=f(x)+f(y)$ for all real $x,y$ and $f(1)=3$. Find $\displaystyle\sum_{n=1}^{10}f(n)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- $f(x+y)=f(x)+f(y)$ → multiples of $f(1)$

**2. Which idea, and why?** Each step adds $f(1)$.

**3. My strategy.** Pattern, then the sum formula.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $f(2)=f(1)+f(1)$, and so on.

**Step 1.** $f(2)=f(1)+f(1)=6$, $f(3)=f(2)+f(1)=9$: $f(n)=3n$.

**Step 2.** Sum: $3(1+2+\ldots+10)=3\cdot55=165$.

**✅ Answer.** $165$

**🔍 Does it make sense?** $\dfrac{10\cdot11}2=55$. ✓

**🩺 Where students slip.** Taking $f(n)=3^n$. That belongs to $f(x+y)=f(x)f(y)$.

</details>

---

<a id="m11"></a>
### M11 · Range with D

![M11 Range with D](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Find the range of $y=\dfrac{x^2+x+1}{x^2-x+1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- quadratic by quadratic → $y$ as parameter

**2. Which idea, and why?** $y$ is reached if a real $x$ exists.

**3. My strategy.** Equation in $x$, $D\ge0$, check $y=1$.

📖 **Not clear yet? Read:** [Lesson 13: Greatest integer and range](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Write it as a quadratic equation for $x$. Real solutions are needed.

**Step 1.** $(y-1)x^2-(y+1)x+(y-1)=0$.

**Step 2.** $(y+1)^2-4(y-1)^2\ge0$: $(3-y)(3y-1)\ge0$.

**✅ Answer.** $\left[\dfrac13,3\right]$

**🔍 Does it make sense?** $x=1$: $3$. $x=-1$: $\dfrac13$. ✓

**🩺 Where students slip.** Forgetting to check $y=1$ (it is reached at $x=0$).

</details>

---

<a id="m12"></a>
### M12 · Hidden periods

![M12 Hidden periods](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

Find the period of (a) $|\sin x|+|\cos x|$ (b) a function with $f(x+2)=-f(x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- sum of two $\lvert\ \rvert$; sign change → test, apply twice

**2. Which idea, and why?** The shortest shift counts.

**3. My strategy.** (a) shift by $\dfrac\pi2$; (b) rule twice.

📖 **Not clear yet? Read:** [Lesson 12: Even, odd, periodic: symmetry works for you](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** (a) test a shift by $\dfrac\pi2$ (b) apply the rule twice.

**Step 1.** (a) sine and cosine change places.

**Step 2.** (b) $f(x+4)=-f(x+2)=f(x)$.

**✅ Answer.** (a) $\dfrac\pi2$ (b) $4$

**🔍 Does it make sense?** (a) $x=0$: $1$; $x=\dfrac\pi4$: $\sqrt2$; not constant. ✓

**🩺 Where students slip.** (a) taking $\pi$, the period of each part.

</details>

---

<a id="m13"></a>
### M13 · Find the outer function

![M13 Find the outer function](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$f(x)=2x+1$ and $g(f(x))=4x^2+4x+5$. Find $g(x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- $g(f(x))$ known → new letter for $f(x)$

**2. Which idea, and why?** $g$ sees only $t$.

**3. My strategy.** Square $t$, compare.

📖 **Not clear yet? Read:** [Lesson 8: Two machines in a row](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Write the right side with $t=2x+1$.

**Step 1.** $t=2x+1$: $t^2=4x^2+4x+1$.

**Step 2.** $4x^2+4x+5=t^2+4$.

**Step 3.** $g(t)=t^2+4$, so $g(x)=x^2+4$.

**✅ Answer.** $g(x)=x^2+4$

**🔍 Does it make sense?** $x=0$: $f=1$, $g(1)=5$. ✓

**🩺 Where students slip.** Putting $f$ into the wrong place: $f(g(x))$.

</details>

---

<a id="m14"></a>
### M14 · Quadratic with [x]

![M14 Quadratic with [x]](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Solve $[x]^2-5[x]+6=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $[x]$ in a quadratic → first solve for $[x]$

**2. Which idea, and why?** Each whole number means an interval.

**3. My strategy.** Factor, translate, join.

📖 **Not clear yet? Read:** [Lesson 13: Greatest integer and range](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** First solve for $[x]$, then translate back.

**Step 1.** $[x]=2$ or $[x]=3$.

**Step 2.** $2\le x\lt3$ or $3\le x\lt4$.

**✅ Answer.** $[2,4)$

**🔍 Does it make sense?** $x=2.5$: $4-10+6=0$. ✓

**🩺 Where students slip.** Answering $x=2$ and $x=3$.

</details>

---

<a id="m15"></a>
### M15 · Nobody at home

![M15 Nobody at home](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

How many bijections $f$ of $\lbrace 1,2,3,4\rbrace$ to itself have $f(i)\ne i$ for all $i$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "nobody in the own place" → derangements

**2. Which idea, and why?** Fixed points overlap.

**3. My strategy.** Inclusion and exclusion over the fixed ones.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Inclusion and exclusion for the fixed points.

**Step 1.** Start with all: $4!=24$.

**Step 2.** One fixed: $4\cdot3!=24$; two: $6\cdot2!=12$; three: $4\cdot1=4$; four: $1$.

**Step 3.** $24-24+12-4+1=9$.

**✅ Answer.** $9$

**🔍 Does it make sense?** $4$-cycles $6$ + two swaps $3$ = $9$. ✓

**🩺 Where students slip.** Calculating $3\cdot3\cdot2\cdot1$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Meeting its inverse

![A1 Meeting its inverse](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f:[1,\infty)\to[1,\infty)$, $f(x)=x^2-2x+2$. Solve $f(x)=f^{-1}(x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A graph and its mirror image meet.

**2. What do the words tell me?**

- $f=f^{-1}$, rising → on $y=x$

**3. What do I want, and what is my plan?**

- I want: The $x$.
- **My strategy:** Show that $f$ rises, solve $f(x)=x$.

**4. Which idea, and why?** For a rising $f$ no meeting point lies **off** the line.

📖 **Not clear yet? Read:** [Lesson 10: The way back: inverse function](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $f$ rises: the graphs meet only on $y=x$.

**Step 1.** $f(x)=(x-1)^2+1$ rises on $[1,\infty)$.

**Step 2.** $x^2-3x+2=0$.

**✅ Answer.** $x=1$ and $x=2$

**🔍 Does it make sense?** $f(1)=1$, $f(2)=2$. ✓

**🩺 Where students slip.** Calculating $f^{-1}$ and solving an equation of degree four.

</details>

---

<a id="a2"></a>
### A2 · Pairs that add to one

![A2 Pairs that add to one](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=\dfrac{4^x}{4^x+2}$. Find $\displaystyle\sum_{k=1}^{2026}f\left(\frac k{2027}\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A long sum whose ends fit together.

**2. What do the words tell me?**

- $\dfrac k{2027}$ and $1-\dfrac k{2027}$ → pairs

**3. What do I want, and what is my plan?**

- I want: The sum.
- **My strategy:** $f(x)+f(1-x)$, then count pairs.

**4. Which idea, and why?** The first and the last term are **partners**.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Calculate $f(x)+f(1-x)$.

**Step 1.** $f(1-x)=\dfrac{4/4^x}{4/4^x+2}=\dfrac2{2+4^x}$. Sum: $1$.

**Step 2.** $2026$ terms are $1013$ pairs.

**✅ Answer.** $1013$

**🔍 Does it make sense?** $f\left(\dfrac12\right)=\dfrac12$. ✓

**🩺 Where students slip.** Forgetting a middle term. Here the number of terms is even, so there is none.

</details>

---

<a id="a3"></a>
### A3 · Polynomial with a mirror

![A3 Polynomial with a mirror](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A polynomial satisfies $f(x)f\left(\dfrac1x\right)=f(x)+f\left(\dfrac1x\right)$ and $f(3)=28$. Find $f(4)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A polynomial and its mirror at $\dfrac1x$ are linked.

**2. What do the words tell me?**

- $ab=a+b$ → add $1$ on both sides

**3. What do I want, and what is my plan?**

- I want: $f(4)$.
- **My strategy:** Factor, find the form, use $f(3)$.

**4. Which idea, and why?** Only a **single power** has a polynomial partner.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $(f(x)-1)\left(f\left(\frac1x\right)-1\right)=1$, so $f(x)=1\pm x^n$.

**Step 1.** Rule: $ab=a+b$ with $a=f(x)$, $b=f\left(\frac1x\right)$: $(a-1)(b-1)=1$.

**Step 2.** So $g=f-1$ satisfies $g(x)g\left(\frac1x\right)=1$: for a polynomial only $g=\pm x^n$.

**Step 3.** $f(3)=28$: $g(3)=27=3^3$: $f(x)=1+x^3$.

**Step 4.** $f(4)=1+64=65$.

**✅ Answer.** $65$

**🔍 Does it make sense?** $2\cdot2=2+2$ at $x=1$. ✓

**🩺 Where students slip.** Forgetting the version $1-x^n$. It would give $f(3)\lt1$.

</details>

---

<a id="a4"></a>
### A4 · Twice gives back

![A4 Twice gives back](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many functions $f$ of $\lbrace 1,2,3,4,5\rbrace$ to itself satisfy $f(f(x))=x$ for all $x$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Doing it twice brings everybody home.

**2. What do the words tell me?**

- $f(f(x))=x$ → stay or swap

**3. What do I want, and what is my plan?**

- I want: Number.
- **My strategy:** Count by the number of swapped pairs.

**4. Which idea, and why?** If $a$ goes to $b$, then $b$ **must** go to $a$.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Every element stays or changes places with a partner.

**Step 1.** No pair: $1$. One pair: $\dbinom52=10$. Two pairs: $\dfrac{1}{2}\dbinom52\dbinom32=15$.

**✅ Answer.** $26$

**🔍 Does it make sense?** $1+10+15=26$. ✓

**🩺 Where students slip.** Counting two pairs twice.

</details>

---

<a id="a5"></a>
### A5 · Bent line

![A5 Bent line](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f:\mathbb R\to\mathbb R$, $f(x)=x|x|$. (A) one-one (B) onto (C) even (D) $f^{-1}(-9)=-3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A parabola is folded to an S-shape.

**2. What do the words tell me?**

- $x\lvert x\rvert$ → two pieces

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** Draw the pieces, test four statements.

**4. Which idea, and why?** The left half is turned **down**.

📖 **Not clear yet? Read:** [Lesson 5: One-one: no collision](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $x\ge0$: $x^2$. $x\lt0$: $-x^2$.

**Step 1.** Rises everywhere, from $-\infty$ to $\infty$: A, B.

**Step 2.** $f(-x)=-f(x)$: odd.

**Step 3.** $f(-3)=-9$: D.

**✅ Answer.** **A, B, D**

**🔍 Does it make sense?** $-3\cdot3=-9$. ✓

**🩺 Where students slip.** Thinking of $x^2$ and saying many-one.

</details>

---

<a id="a6"></a>
### A6 · Matching: relations

![A6 Matching: relations](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* On $\mathbb Z$: (P) $a\le b$ (Q) $|a-b|\le1$ (R) $a+b$ even (S) $ab\gt0$ — with (1) equivalence relation (2) reflexive and transitive, not symmetric (3) reflexive and symmetric, not transitive (4) symmetric and transitive, not reflexive.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Four rules look for their properties.

**2. What do the words tell me?**

- one partner each → search the weak point

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Three tests for each, with critical numbers.

**4. Which idea, and why?** Each false property has a **small** counterexample.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Test the critical elements: $0$, neighbours, signs.

**Step 1.** Q: $1,2,3$ breaks transitive.

**Step 2.** S: $0$ is not related to itself.

**✅ Answer.** **P→2, Q→3, R→1, S→4**

**🔍 Does it make sense?** $0\cdot0\gt0$ is wrong. ✓

**🩺 Where students slip.** Overlooking the $0$ in S.

</details>

---

<a id="a7"></a>
### A7 · Pieces inside pieces

![A7 Pieces inside pieces](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=1+x$ for $0\le x\le2$ and $f(x)=3-x$ for $2\lt x\le3$. Find $f(f(x))$ on $[0,3]$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** The output of the first round decides the piece of the second.

**2. What do the words tell me?**

- pieces in $f(f(x))$ → compare $f(x)$ with $2$

**3. What do I want, and what is my plan?**

- I want: Three formulas.
- **My strategy:** Split $[0,3]$ where $f(x)$ passes $2$ and at $x=2$.

**4. Which idea, and why?** The limit $2$ is meant for the **inner value**.

📖 **Not clear yet? Read:** [Lesson 9: Pieces and repetition](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Where is $f(x)\le2$, where is it larger?

**Step 1.** $0\le x\le1$: $f=1+x\in[1,2]$: $1+(1+x)$.

**Step 2.** $1\lt x\le2$: $f\in(2,3]$: $3-(1+x)$.

**Step 3.** $2\lt x\le3$: $f=3-x\in[0,1)$: $1+(3-x)$.

**✅ Answer.** $2+x$ on $[0,1]$; $2-x$ on $(1,2]$; $4-x$ on $(2,3]$

**🔍 Does it make sense?** $x=1$: $f=2$, $f(2)=3=2+1$. ✓

**🩺 Where students slip.** Using the same case limits for the inner and the outer function.

</details>

---

<a id="a8"></a>
### A8 · Two shifted arguments

![A8 Two shifted arguments](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f$ is defined on $\mathbb R$, not everywhere zero, and $f(x+y)+f(x-y)=2f(x)f(y)$. Then (A) $f(0)=1$ (B) $f$ is even (C) $f$ is odd (D) $f(2x)=2f(x)^2-1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** One rule holds for all $x$ and $y$.

**2. What do the words tell me?**

- "for all" → choose special values

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** $y=0$, $x=0$, $y=x$.

**4. Which idea, and why?** Each choice opens **one** property.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Put in $y=0$, then $x=0$, then $y=x$.

**Step 1.** $y=0$: $2f(x)=2f(x)f(0)$, so $f(0)=1$.

**Step 2.** $x=0$: $f(y)+f(-y)=2f(y)$: even.

**Step 3.** $y=x$: $f(2x)+1=2f(x)^2$.

**✅ Answer.** **A, B, D** (like cosine)

**🔍 Does it make sense?** Cosine: $\cos2x=2\cos^2x-1$. ✓

**🩺 Where students slip.** Taking $f(0)=0$ from the equation at one point only.

</details>

---

<a id="a9"></a>
### A9 · Two thousand times

![A9 Two thousand times](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Passage)* $f_1(x)=\dfrac1{1-x}$, $f_{n+1}(x)=f_1(f_n(x))$. (1) Find $f_3(x)$. (2) Find $f_{2027}(x)$. (3) Find the product $f_1f_2f_3$ at $x=5$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A function runs in a circle of three.

**2. What do the words tell me?**

- $2027$ times → look for a cycle

**3. What do I want, and what is my plan?**

- I want: Three answers.
- **My strategy:** First three functions, then the remainder by $3$.

**4. Which idea, and why?** After a full circle one is back at $x$.

📖 **Not clear yet? Read:** [Lesson 9: Pieces and repetition](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** The cycle has the length $3$.

**Step 1.** $f_2=\dfrac{x-1}x$, $f_3=x$.

**Step 2.** $2027=3\cdot675+2$: $f_{2027}=f_2$.

**Step 3.** $\dfrac1{1-x}\cdot\dfrac{x-1}x\cdot x=-1$.

**✅ Answer.** (1) $x$ (2) $\dfrac{x-1}x$ (3) $-1$

**🔍 Does it make sense?** $x=5$: $-\dfrac14\cdot\dfrac45\cdot5=-1$. ✓

**🩺 Where students slip.** Reading $f_2$ as $f(x)^2$.

</details>

---

<a id="a10"></a>
### A10 · Line plus half circle

![A10 Line plus half circle](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the range of $f(x)=x+\sqrt{4-x^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A line and a half circle are added.

**2. What do the words tell me?**

- $\sqrt{4-x^2}$ → $x=2\sin\theta$

**3. What do I want, and what is my plan?**

- I want: Range.
- **My strategy:** One wave, then the allowed angles.

**4. Which idea, and why?** The root is never negative: **half** the circle only.

📖 **Not clear yet? Read:** [Lesson 13: Greatest integer and range](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $x=2\sin\theta$ with $-90^\circ\le\theta\le90^\circ$, so the root is $2\cos\theta\ge0$.

**Step 1.** $f=2\sqrt2\sin(\theta+45^\circ)$.

**Step 2.** The angle runs from $-45^\circ$ to $135^\circ$: sine from $-\dfrac1{\sqrt2}$ to $1$.

**✅ Answer.** $\left[-2,\ 2\sqrt2\right]$

**🔍 Does it make sense?** $x=-2$: $-2$; $x=\sqrt2$: $2\sqrt2$. ✓

**🩺 Where students slip.** Answering $\left[-2\sqrt2,2\sqrt2\right]$. The root cannot be negative.

</details>

---

<a id="a11"></a>
### A11 · Whole and rest

![A11 Whole and rest](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Solve $4\lbrace x\rbrace =x+[x]$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Write $x$ with a whole part and a rest. What do you know about the rest?

📖 **Not clear yet? Read:** [Lesson 13: Greatest integer and range](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Equation for $f$, then its limits.

> **Key idea.** $x=I+f$ with $0\le f\lt1$.

**Step 1.** $4f=2I+f$: $f=\dfrac{2I}3$.

**Step 2.** $0\le\dfrac{2I}3\lt1$: $I=0$ or $1$.

**✅ Answer.** $x=0$ and $x=\dfrac53$

**🔍 Does it make sense?** $x=\dfrac53$: $4\cdot\dfrac23=\dfrac83=\dfrac53+1$. ✓

**🩺 Where students slip.** Forgetting the limits for $f$.

</details>

---

<a id="a12"></a>
### A12 · Between two mirrors

![A12 Between two mirrors](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f$ is defined on $\mathbb R$ with $f(2+x)=f(2-x)$ and $f(7+x)=f(7-x)$, and $f(0)=0$. How many zeros has $f$ at least in $[-30,30]$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

What do two mirrors together do with a point?

📖 **Not clear yet? Read:** [Lesson 12: Even, odd, periodic: symmetry works for you](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Period, mirror the zero, count both rows.

> **Key idea.** Two mirror lines, $2$ and $7$: period $10$.

**Step 1.** Mirror of $0$ in $x=2$: $f(4)=0$.

**Step 2.** Zeros at $10k$ and $10k+4$.

**Step 3.** $-30,\ldots,30$: $7$. $-26,\ldots,24$: $6$.

**✅ Answer.** $13$

**🔍 Does it make sense?** $7+6=13$. ✓

**🩺 Where students slip.** Counting only $0,\pm10,\ldots$

</details>

---

<a id="a13"></a>
### A13 · Not quite

![A13 Not quite](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many relations on $\lbrace 1,2,3\rbrace$ are reflexive and symmetric, but not transitive?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Which pairs are fixed, which can still be chosen?

📖 **Not clear yet? Read:** [Lesson 4: How many relations of each kind?](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Count reflexive and symmetric ones, take away the equivalences.

> **Key idea.** Reflexive and symmetric: only the three mirror pairs are free.

**Step 1.** $2^3=8$. Of these $5$ are equivalence relations.

**✅ Answer.** $3$ (exactly two of the three pairs)

**🔍 Does it make sense?** $8-5=3$. ✓

**🩺 Where students slip.** Counting all pairs as free: $2^6$.

</details>

---

<a id="a14"></a>
### A14 · Line with waves

![A14 Line with waves](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $a$ is $f(x)=ax+\sin x$ one-one on $\mathbb R$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

When does a differentiable function never turn?

📖 **Not clear yet? Read:** [Lesson 5: One-one: no collision](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** $f'$ never changes sign: two cases.

> **Key idea.** $f'(x)=a+\cos x$ must not change its sign.

**Step 1.** $a+\cos x\ge0$ for all $x$: $a\ge1$.

**Step 2.** $\le0$ for all $x$: $a\le-1$.

**✅ Answer.** $a\le-1$ or $a\ge1$

**🔍 Does it make sense?** $-1\le\cos x\le1$. ✓

**🩺 Where students slip.** Excluding $a=\pm1$. There $f'$ is zero only at single points.

</details>

---

<a id="a15"></a>
### A15 · How bright is the Sun?

![A15 How bright is the Sun?](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Astronomers use $m=-2.5\lg\dfrac F{F_0}$. (a) Find the inverse function. (b) Two stars differ by $5$ magnitudes: ratio of the light? (c) The Sun has $m=-26.7$, Sirius $-1.5$. How many times more light comes from the Sun?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

A logarithm is undone by a power. What becomes of a difference?

📖 **Not clear yet? Read:** [Lesson 10: The way back: inverse function](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Solve for the ratio; then put the differences in.

> **Key idea.** Solve for $\dfrac F{F_0}$, then differences become ratios.

**Step 1.** (a) $\dfrac F{F_0}=10^{-0.4m}$.

**Step 2.** (b) $10^{0.4\cdot5}$.

**Step 3.** (c) $10^{0.4\cdot25.2}=10^{10.08}$.

**✅ Answer.** (a) $10^{-0.4m}$ (b) $100$ (c) $1.2\times10^{10}$

**🔍 Does it make sense?** $-1.5-(-26.7)=25.2$. ✓

**🩺 Where students slip.** Thinking that a larger magnitude means brighter.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
