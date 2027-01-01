# Quadratic Equations — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** all coefficients are real unless the question says otherwise. $D=b^2-4ac$. $\alpha,\beta$ are the roots.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Factorising · [B2](#b2) Splitting the middle term · [B3](#b3) Completing the square · [B4](#b4) The formula · [B5](#b5) Nature of the roots · [B6](#b6) Sum and product · [B7](#b7) Equation from roots · [B8](#b8) Sum of squares · [B9](#b9) Equal roots · [B10](#b10) Vertex · [B11](#b11) Smallest value · [B12](#b12) Inequality · [B13](#b13) Other inequality · [B14](#b14) Always positive? · [B15](#b15) Hidden quadratic

**🟡 Medium** — [M1](#m1) Cubes and reciprocals · [M2](#m2) New roots · [M3](#m3) Ratio of roots · [M4](#m4) Difference of roots · [M5](#m5) Common root · [M6](#m6) Real for all · [M7](#m7) Both roots positive · [M8](#m8) Opposite signs · [M9](#m9) Rational inequality · [M10](#m10) Root equation · [M11](#m11) Exponential in disguise · [M12](#m12) Reciprocal equation · [M13](#m13) Largest area · [M14](#m14) Irrational roots in pairs · [M15](#m15) Three relations

**🔴 Advanced** — [A1](#a1) Between two numbers · [A2](#a2) Three between two · [A3](#a3) Statements from a graph · [A4](#a4) Range of a quotient · [A5](#a5) Newton's trick · [A6](#a6) Equation with modulus · [A7](#a7) Matching: conditions · [A8](#a8) Greatest of a product · [A9](#a9) Integer roots · [A10](#a10) Two conditions on a parameter · [A11](#a11) Roots larger than a number · [A12](#a12) Common root in general · [A13](#a13) Nested roots · [A14](#a14) How many solutions? · [A15](#a15) Smallest sum of squares

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Factorising

![B1 Factorising](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Solve $x^2-7x+12=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- small whole numbers → factorise

**2. Which idea, and why?** **A product is zero** if one factor is zero.

📖 **Not clear yet? Read:** [Lesson 1: Complete the square](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Two numbers with sum $-7$ and product $12$: $-3$ and $-4$.

**Step 2.** $(x-3)(x-4)=0$.

**✅ Answer.** $3$, $4$

**🔍 Does it make sense?** $9-21+12=0$. ✓

</details>

---

<a id="b2"></a>
### B2 · Splitting the middle term

![B2 Splitting the middle term](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Solve $6x^2+x-2=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- $a\ne1$ → split the middle term

**2. Which idea, and why?** Product $ac$, sum $b$.

📖 **Not clear yet? Read:** [Lesson 1: Complete the square](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $ac=-12$. Two numbers with product $-12$ and sum $1$: $4$ and $-3$.

**Step 2.** $6x^2+4x-3x-2=2x(3x+2)-(3x+2)$.

**✅ Answer.** $\dfrac12$, $-\dfrac23$

**🔍 Does it make sense?** $(2x-1)(3x+2)=6x^2+x-2$. ✓

</details>

---

<a id="b3"></a>
### B3 · Completing the square

![B3 Completing the square](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Solve $x^2-6x+7=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- no whole factors, $b$ even → complete the square

**2. Which idea, and why?** $x^2-6x+9=(x-3)^2$.

📖 **Not clear yet? Read:** [Lesson 1: Complete the square](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $(x-3)^2=9-7=2$.

**Step 2.** $x-3=\pm\sqrt2$.

**✅ Answer.** $3\pm\sqrt2$

**🔍 Does it make sense?** Sum $6$, product $9-2=7$. ✓

</details>

---

<a id="b4"></a>
### B4 · The formula

![B4 The formula](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Solve $2x^2-5x+1=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- no easy factors → formula

**2. Which idea, and why?** $x=\dfrac{-b\pm\sqrt D}{2a}$.

📖 **Not clear yet? Read:** [Lesson 1: Complete the square](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $D=25-8=17$.

**Step 2.** $x=\dfrac{5\pm\sqrt{17}}4$.

**✅ Answer.** $\dfrac{5\pm\sqrt{17}}4$

**🔍 Does it make sense?** Sum $\dfrac{10}4=\dfrac52$. ✓

**🩺 Where students slip.** Dividing by $2$ instead of $2a=4$.

</details>

---

<a id="b5"></a>
### B5 · Nature of the roots

![B5 Nature of the roots](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

What kind of roots do these have? (i) $x^2-4x+4=0$ (ii) $x^2+x+1=0$ (iii) $x^2-3x-1=0$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "what kind of roots" → only $D$

**2. Which idea, and why?** **The judge under the root.**

📖 **Not clear yet? Read:** [Lesson 2: The judge under the root](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $D=0$; $D=-3$; $D=13$.

**Step 2.** $13$ is positive but not a perfect square.

**✅ Answer.** (i) two equal real (ii) not real, conjugate (iii) real, different, irrational

**🔍 Does it make sense?** (i) is $(x-2)^2$. ✓

</details>

---

<a id="b6"></a>
### B6 · Sum and product

![B6 Sum and product](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Without solving, find sum and product of the roots of $3x^2-9x+4=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "without solving" → Vieta

**2. Which idea, and why?** Sum $-\dfrac ba$, product $\dfrac ca$.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Sum $=-\dfrac ba=\dfrac93$, product $=\dfrac ca$.

**✅ Answer.** $3$ and $\dfrac43$

**🔍 Does it make sense?** $D=81-48=33\gt0$: the roots are real. ✓

</details>

---

<a id="b7"></a>
### B7 · Equation from roots

![B7 Equation from roots](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Write a quadratic equation with the roots $5$ and $-2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "equation with the roots" → sum and product

**2. Which idea, and why?** $x^2-sx+p=0$.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $x^2-(\text{sum})x+\text{product}=0$: sum $3$, product $-10$.

**✅ Answer.** $x^2-3x-10=0$

**🔍 Does it make sense?** $(x-5)(x+2)$. ✓

**🩺 Where students slip.** $+3x$: the sum has a minus.

</details>

---

<a id="b8"></a>
### B8 · Sum of squares

![B8 Sum of squares](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are the roots of $x^2-5x+3=0$. Find $\alpha^2+\beta^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- $\alpha^2+\beta^2$ → $s^2-2p$

**2. Which idea, and why?** $(\alpha+\beta)^2=\alpha^2+2\alpha\beta+\beta^2$.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\alpha+\beta=5$, $\alpha\beta=3$.

**Step 2.** $\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta=25-6$.

**✅ Answer.** $19$

**🔍 Does it make sense?** Roots about $4.30$ and $0.70$: $18.5+0.5=19$. ✓

</details>

---

<a id="b9"></a>
### B9 · Equal roots

![B9 Equal roots](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

For which $k$ has $x^2+kx+9=0$ equal roots?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "equal roots" → $D=0$

**2. Which idea, and why?** The root disappears from the formula.

📖 **Not clear yet? Read:** [Lesson 2: The judge under the root](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $D=k^2-36=0$.

**✅ Answer.** $k=\pm6$

**🔍 Does it make sense?** $(x+3)^2$ and $(x-3)^2$. ✓

</details>

---

<a id="b10"></a>
### B10 · Vertex

![B10 Vertex](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find the vertex and the axis of $y=2x^2-8x+3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "vertex" → $-\dfrac b{2a}$

**2. Which idea, and why?** **The axis** lies in the middle of the roots.

📖 **Not clear yet? Read:** [Lesson 5: The parabola and its three numbers](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $x=-\dfrac b{2a}=\dfrac84=2$.

**Step 2.** $y(2)=8-16+3=-5$.

**✅ Answer.** Vertex $(2,-5)$, axis $x=2$

**🔍 Does it make sense?** $2(x-2)^2-5$. ✓

</details>

---

<a id="b11"></a>
### B11 · Smallest value

![B11 Smallest value](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find the least value of $x^2+4x+9$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "least value" → square + number

**2. Which idea, and why?** **A square is never negative.**

📖 **Not clear yet? Read:** [Lesson 6: Greatest and least](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $(x+2)^2+5$.

**Step 2.** $5$ at $x=-2$.

**✅ Answer.** $5$, at $x=-2$

**🔍 Does it make sense?** $x=0$: $9\gt5$. ✓

</details>

---

<a id="b12"></a>
### B12 · Inequality

![B12 Inequality](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Solve $x^2-5x+6<0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $\lt0$, opens upward → between the roots

**2. Which idea, and why?** **Look at the picture**, not at the signs alone.

📖 **Not clear yet? Read:** [Lesson 7: Where is it positive?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** Roots $2$ and $3$. The parabola opens upward.

**Step 2.** Below the axis **between** the roots.

**✅ Answer.** $2<x<3$

**🔍 Does it make sense?** $x=2.5$: $-0.25$. ✓

</details>

---

<a id="b13"></a>
### B13 · Other inequality

![B13 Other inequality](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Solve $x^2\ge9$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- $\ge$, opens upward → outside, ends included

**2. Which idea, and why?** $x^2-9\ge0$.

📖 **Not clear yet? Read:** [Lesson 7: Where is it positive?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $x^2-9\ge0$, roots $\pm3$, opens upward: **outside** the roots.

**✅ Answer.** $x\le-3$ or $x\ge3$

**🔍 Does it make sense?** $x=-4$: $16\ge9$. ✓

**🩺 Where students slip.** Writing only $x\ge3$.

</details>

---

<a id="b14"></a>
### B14 · Always positive?

![B14 Always positive?](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Is $x^2-2x+5$ positive for every real $x$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "for every real $x$" → $a$ and $D$

**2. Which idea, and why?** **Above the axis** and never touching.

📖 **Not clear yet? Read:** [Lesson 7: Where is it positive?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $a=1>0$ and $D=4-20=-16<0$.

**Step 2.** The parabola lies completely above the axis.

**✅ Answer.** Yes

**🔍 Does it make sense?** $(x-1)^2+4$. ✓

</details>

---

<a id="b15"></a>
### B15 · Hidden quadratic

![B15 Hidden quadratic](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Solve $x^4-5x^2+4=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- only $x^4$ and $x^2$ → $t=x^2$

**2. Which idea, and why?** **A quadratic in $t$.**

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Put $t=x^2$: $t^2-5t+4=0$, $t=1$ or $4$.

**✅ Answer.** $\pm1$, $\pm2$

**🔍 Does it make sense?** $16-20+4=0$. ✓

**🩺 Where students slip.** Forgetting the negative roots.

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Cubes and reciprocals

![M1 Cubes and reciprocals](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are the roots of $x^2-4x+2=0$. Find $\alpha^3+\beta^3$ and $\dfrac1\alpha+\dfrac1\beta$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- symmetric in $\alpha,\beta$ → $s$ and $p$

**2. Which idea, and why?** **No need to solve.**

**3. My strategy.** Read $s$, $p$; rewrite both expressions.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Write everything with $s=\alpha+\beta$ and $p=\alpha\beta$.

**Step 1.** $s=4$, $p=2$.

**Step 2.** $\alpha^3+\beta^3=s^3-3ps=64-24$.

**Step 3.** $\dfrac1\alpha+\dfrac1\beta=\dfrac sp$.

**✅ Answer.** $40$ and $2$

**🔍 Does it make sense?** $\alpha^3+\beta^3=s(s^2-3p)=4(10)=40$. ✓

**🩺 Where students slip.** $\alpha^3+\beta^3\ne s^3$.

</details>

---

<a id="m2"></a>
### M2 · New roots

![M2 New roots](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are the roots of $2x^2-3x-1=0$. Find the equation with the roots $2\alpha+1$ and $2\beta+1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- new root $2\alpha+1$ → $x=\dfrac{y-1}2$

**2. Which idea, and why?** **The old equation** holds for the old root.

**3. My strategy.** Replace, clear fractions, order.

📖 **Not clear yet? Read:** [Lesson 4: New equations from old ones](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Put $y=2x+1$ and replace $x$ by $\dfrac{y-1}2$.

**Step 1.** $2\cdot\dfrac{(y-1)^2}4-3\cdot\dfrac{y-1}2-1=0$.

**Step 2.** Times $2$: $(y-1)^2-3(y-1)-2=0$.

**✅ Answer.** $x^2-5x+2=0$

**🔍 Does it make sense?** New sum: $2\cdot\dfrac32+2=5$. New product: $4\left(-\dfrac12\right)+3+1=2$. ✓

**🩺 Where students slip.** Putting in $2x+1$ instead of the inverse $\dfrac{x-1}2$.

</details>

---

<a id="m3"></a>
### M3 · Ratio of roots

![M3 Ratio of roots](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

The roots of $x^2-12x+k=0$ are in the ratio $1:3$. Find $k$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "ratio $1:3$" → $r$ and $3r$

**2. Which idea, and why?** **One unknown** instead of two.

**3. My strategy.** Sum gives $r$, product gives $k$.

📖 **Not clear yet? Read:** [Lesson 4: New equations from old ones](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Call the roots $r$ and $3r$.

**Step 1.** $4r=12$, $r=3$.

**Step 2.** $k=3r^2$.

**✅ Answer.** $27$

**🔍 Does it make sense?** $3+9=12$, $3\cdot9=27$. ✓

**🩺 Where students slip.** Forgetting that the product is $3r^2$, not $3r$.

</details>

---

<a id="m4"></a>
### M4 · Difference of roots

![M4 Difference of roots](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

The roots of $x^2+px+8=0$ differ by $2$. Find $p$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "differ by $2$" → $(\alpha-\beta)^2=4$

**2. Which idea, and why?** $(\alpha-\beta)^2=s^2-4p$.

**3. My strategy.** Put in the sum $-p$ and the product $8$.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $(\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta$.

**Step 1.** $4=p^2-32$.

**Step 2.** $p=\pm6$.

**✅ Answer.** $p=\pm6$

**🔍 Does it make sense?** $p=-6$: roots $2,4$. $p=6$: $-2,-4$. ✓

**🩺 Where students slip.** Giving only $p=6$.

</details>

---

<a id="m5"></a>
### M5 · Common root

![M5 Common root](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$x^2-5x+6=0$ and $x^2+mx+3=0$ have a common root. Find $m$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- one equation without $m$ → solve it first

**2. Which idea, and why?** **The common root** is $2$ or $3$.

**3. My strategy.** Put each into the second equation.

📖 **Not clear yet? Read:** [Lesson 11: One root in common](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** The first equation is easy to solve. Try each root.

**Step 1.** Roots $2$ and $3$.

**Step 2.** $x=2$: $4+2m+3=0$. $x=3$: $9+3m+3=0$.

**✅ Answer.** $m=-\dfrac72$ or $m=-4$

**🔍 Does it make sense?** $m=-4$: $x^2-4x+3$: roots $1,3$. ✓

**🩺 Where students slip.** Stopping after the first value.

</details>

---

<a id="m6"></a>
### M6 · Real for all

![M6 Real for all](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

For which real $k$ is $x^2+2kx+(3k+4)>0$ for every real $x$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "$\gt0$ for every real $x$" → $a\gt0$, $D\lt0$

**2. Which idea, and why?** **The curve never reaches the axis.**

**3. My strategy.** $D$ as a quadratic in $k$, solve the inequality.

📖 **Not clear yet? Read:** [Lesson 2: The judge under the root](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Upward parabola that never touches the axis: $D<0$.

**Step 1.** $4k^2-4(3k+4)<0\Rightarrow k^2-3k-4<0$.

**Step 2.** $(k-4)(k+1)<0$.

**✅ Answer.** $-1<k<4$

**🔍 Does it make sense?** $k=0$: $x^2+4$. ✓

**🩺 Where students slip.** Writing $D>0$ because the values must be positive.

</details>

---

<a id="m7"></a>
### M7 · Both roots positive

![M7 Both roots positive](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

For which $k$ are both roots of $x^2-(k+1)x+(k+4)=0$ real and positive?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "real and positive" → $D$, sum, product

**2. Which idea, and why?** **Sum and product** positive, and real.

**3. My strategy.** Three inequalities, intersect.

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Three conditions: $D\ge0$, sum $>0$, product $>0$.

**Step 1.** $D=(k+1)^2-4(k+4)=k^2-2k-15\ge0$: $k\le-3$ or $k\ge5$.

**Step 2.** $k+1>0$ and $k+4>0$: $k>-1$.

**✅ Answer.** $k\ge5$

**🔍 Does it make sense?** $k=5$: $x^2-6x+9$: $3,3$. ✓

**🩺 Where students slip.** Checking only sum and product: for $k=0$ the roots are not real.

</details>

---

<a id="m8"></a>
### M8 · Opposite signs

![M8 Opposite signs](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

For which $m$ has $3x^2-2x+(m^2-5m+6)=0$ roots of opposite sign?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "opposite sign" → product negative

**2. Which idea, and why?** $\dfrac ca\lt0$ makes $D\gt0$ by itself.

**3. My strategy.** One inequality.

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Opposite signs: product negative. Then $D>0$ comes for free.

**Step 1.** $(m-2)(m-3)\lt0$.

**Step 2.** $2\lt m\lt3$.

**✅ Answer.** $2<m<3$

**🔍 Does it make sense?** $m=2.5$: $c=-0.25$. ✓

**🩺 Where students slip.** Testing $D$ as well costs time and gives nothing new.

</details>

---

<a id="m9"></a>
### M9 · Rational inequality

![M9 Rational inequality](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Solve $\dfrac{x+1}{x-2}\ge2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- fraction and $\ge$ → bring to one side

**2. Which idea, and why?** The sign of $x-2$ is **not known**.

**3. My strategy.** One fraction, sign line with $2$ and $5$.

📖 **Not clear yet? Read:** [Lesson 8: The wavy line](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Never multiply by $x-2$. Bring everything to one side.

**Step 1.** $\dfrac{x+1-2x+4}{x-2}\ge0\Rightarrow\dfrac{5-x}{x-2}\ge0$.

**Step 2.** Signs: positive only between $2$ and $5$. $2$ is forbidden, $5$ is allowed.

**✅ Answer.** $2<x\le5$

**🔍 Does it make sense?** $x=3$: $4\ge2$. $x=0$: $-\dfrac12$: no. ✓

**🩺 Where students slip.** Multiplying by $x-2$ and losing the case $x<2$.

</details>

---

<a id="m10"></a>
### M10 · Root equation

![M10 Root equation](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Solve $\sqrt{2x+3}=x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- root = $x$ → square, then check

**2. Which idea, and why?** **Squaring** makes $-1$ and $1$ equal.

**3. My strategy.** Square, solve, test both.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** Squaring can add false solutions. Check at the end.

**Step 1.** $x^2-2x-3=0$: $x=3$ or $x=-1$.

**Step 2.** $x=-1$: $\sqrt1=1\ne-1$. False.

**✅ Answer.** $x=3$

**🔍 Does it make sense?** The right side must be $\ge0$. ✓

**🩺 Where students slip.** Giving $-1$ too.

</details>

---

<a id="m11"></a>
### M11 · Exponential in disguise

![M11 Exponential in disguise](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Solve $4^x-10\cdot2^{x}+16=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $4^x$ and $2^x$ → $t=2^x$

**2. Which idea, and why?** $4^x=(2^x)^2$.

**3. My strategy.** Solve for $t$, then the exponent.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** $4^x=(2^x)^2$. Put $t=2^x>0$.

**Step 1.** $(t-2)(t-8)=0$.

**Step 2.** $2^x=2$: $1$. $2^x=8$: $3$.

**✅ Answer.** $x=1$ or $x=3$

**🔍 Does it make sense?** $x=3$: $64-80+16=0$. ✓

**🩺 Where students slip.** Giving $t$ as the answer instead of $x$.

</details>

---

<a id="m12"></a>
### M12 · Reciprocal equation

![M12 Reciprocal equation](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

Solve $2\left(x^2+\dfrac1{x^2}\right)-9\left(x+\dfrac1x\right)+14=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- $x+\dfrac1x$ and $x^2+\dfrac1{x^2}$ → $t=x+\dfrac1x$

**2. Which idea, and why?** $t^2=x^2+2+\dfrac1{x^2}$.

**3. My strategy.** Quadratic in $t$, then two small equations.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Put $t=x+\dfrac1x$. Then $x^2+\dfrac1{x^2}=t^2-2$.

**Step 1.** $2t^2-9t+10=0$: $t=2$ or $t=\dfrac52$.

**Step 2.** $t=2$: $x=1$. $t=\dfrac52$: $x=2$ or $\dfrac12$.

**✅ Answer.** $1$, $2$, $\dfrac12$

**🔍 Does it make sense?** $x=2$: $8.5-22.5+14=0$. ✓

**🩺 Where students slip.** Writing $x^2+\dfrac1{x^2}=t^2$.

</details>

---

<a id="m13"></a>
### M13 · Largest area

![M13 Largest area](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$40$ m of fence make a rectangular field along a straight wall (the wall needs no fence). What is the largest area?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "wall needs no fence" → three sides only
- "largest" → complete the square

**2. Which idea, and why?** **Area as a function** of one side.

**3. My strategy.** $2x+y=40$, $A=xy$.

📖 **Not clear yet? Read:** [Lesson 6: Greatest and least](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Two sides $x$, one side $40-2x$.

**Step 1.** $A=40x-2x^2$.

**Step 2.** $=200-2(x-10)^2$.

**Step 3.** $10$ m by $20$ m: $200\ \mathrm{m^2}$.

**✅ Answer.** $200\ \mathrm{m^2}$ for $10$ m by $20$ m

**🔍 Does it make sense?** Square: $\left(\dfrac{40}3\right)^2=178$: less. ✓

**🩺 Where students slip.** Taking a square. That is best only with a fence on all four sides.

</details>

---

<a id="m14"></a>
### M14 · Irrational roots in pairs

![M14 Irrational roots in pairs](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

One root of $x^2+ax+b=0$ with rational $a,b$ is $3-\sqrt5$. Find $a$ and $b$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "rational $a,b$", root with $\sqrt5$ → the partner has the other sign

**2. Which idea, and why?** Otherwise the sum would be irrational.

**3. My strategy.** Sum and product.

📖 **Not clear yet? Read:** [Lesson 2: The judge under the root](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** With **rational** coefficients the partner is $3+\sqrt5$.

**Step 1.** Sum $6=-a$, product $9-5=b$.

**✅ Answer.** $a=-6$, $b=4$

**🔍 Does it make sense?** $D=36-16=20$: $\dfrac{6\pm2\sqrt5}2$. ✓

**🩺 Where students slip.** Using the rule when the coefficients are only real, not rational.

</details>

---

<a id="m15"></a>
### M15 · Three relations

![M15 Three relations](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

The roots of $x^3-6x^2+11x-6=0$ are $\alpha,\beta,\gamma$. Find $\alpha^2+\beta^2+\gamma^2$ without solving.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- three roots, "without solving" → Vieta for cubics

**2. Which idea, and why?** $\left(\sum\alpha\right)^2=\sum\alpha^2+2\sum\alpha\beta$.

**3. My strategy.** Read both sums with signs, put in.

📖 **Not clear yet? Read:** [Lesson 13: Cubics, and sums of high powers](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** For $x^3+px^2+qx+r$: sum $=-p$, sum of products in pairs $=q$, product $=-r$.

**Step 1.** $\sum\alpha=6$, $\sum\alpha\beta=11$.

**Step 2.** $36-22$.

**✅ Answer.** $14$

**🔍 Does it make sense?** Roots $1,2,3$: $1+4+9$. ✓

**🩺 Where students slip.** Taking the sign of the middle term wrongly: signs go $-,+,-$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Between two numbers

![A1 Between two numbers](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $k$ do both roots of $x^2-2kx+k^2-1=0$ lie strictly between $-2$ and $4$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two roots must stay inside a window.

**2. What do the words tell me?**

- $k^2-1$ with $-2kx$ → a perfect square hides here

**3. What do I want, and what is my plan?**

- I want: $k$.
- **My strategy:** Find the roots, then the smaller one $\gt-2$, the larger one $\lt4$.

**4. Which idea, and why?** **If the roots are simple**, no conditions on $f$ are needed.

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Here $D$ is a perfect square. Then the roots can simply be written down.

**Step 1.** $(x-k)^2=1$: roots $k-1$ and $k+1$.

**Step 2.** $k-1>-2$ and $k+1<4$.

**✅ Answer.** $-1<k<3$

**🔍 Does it make sense?** $k=0$: $-1,1$. ✓

**🩺 Where students slip.** Using only $f(-2)>0$ and $f(4)>0$. That also allows roots outside.

</details>

---

<a id="a2"></a>
### A2 · Three between two

![A2 Three between two](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $a$ does $3$ lie strictly between the roots of $x^2+(a-1)x+a^2=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** The number $3$ should lie between the roots. So the curve must be below the axis there.

**2. What do the words tell me?**

- "between the roots" → $f(3)\lt0$

**3. What do I want, and what is my plan?**

- I want: $a$.
- **My strategy:** One inequality; look at its discriminant.

**4. Which idea, and why?** $D$ comes for free if $f(3)\lt0$.

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** One single condition: the parabola is below the axis at $x=3$.

**Step 1.** $f(3)<0$: $9+3a-3+a^2<0$.

**Step 2.** $a^2+3a+6$ has $D=9-24<0$: always positive.

**✅ Answer.** No value of $a$

**🔍 Does it make sense?** $a=-1$: $x^2-2x+1$: $f(3)=4$. ✓

**🩺 Where students slip.** Not trusting an empty answer.

</details>

---

<a id="a3"></a>
### A3 · Statements from a graph

![A3 Statements from a graph](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* The figure shows $y=ax^2+bx+c$. Which are true?<br>(A) $a<0$<br>(B) $b>0$<br>(C) $c>0$<br>(D) $a+b+c>0$ *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A graph tells all signs, if one knows where to look.

**2. What do the words tell me?**

- opening, height at $0$, vertex, height at $1$ → $a,c,b,a+b+c$

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** One look for each letter.

**4. Which idea, and why?** **$b$ needs two facts:** $a$ and the vertex.

📖 **Not clear yet? Read:** [Lesson 5: The parabola and its three numbers](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $a$: opening. $c$: height at $x=0$. $b$: from the vertex $x=-\dfrac b{2a}$. $a+b+c$: height at $x=1$.

**Step 1.** **(A) true.** It opens downward.

**Step 2.** **(B) true.** The vertex is right of the $y$-axis: $-\dfrac b{2a}>0$ and $a<0$.

**Step 3.** **(C) true.** The curve crosses the $y$-axis above $0$.

**Step 4.** **(D) true.** At $x=1$ the curve is above the axis.

**✅ Answer.** (A), (B), (C), (D)

**🔍 Does it make sense?** $b$ is also the slope at $x=0$: rising. ✓

**🩺 Where students slip.** Reading the sign of $b$ from the opening alone.

</details>

---

<a id="a4"></a>
### A4 · Range of a quotient

![A4 Range of a quotient](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the range of $y=\dfrac{x^2-3x+4}{x^2+3x+4}$ for real $x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A fraction moves as $x$ runs through all numbers. Which heights does it reach?

**2. What do the words tell me?**

- quadratic over quadratic → discriminant

**3. What do I want, and what is my plan?**

- I want: The range.
- **My strategy:** Quadratic in $x$ with $y$ inside, $D\ge0$, then $y=1$.

**4. Which idea, and why?** **A height $y$ is reached** if a real $x$ exists.

📖 **Not clear yet? Read:** [Lesson 12: Range of a fraction](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** The denominator has $D=9-16<0$, it is never $0$. Set up the quadratic in $x$.

**Step 1.** $(y-1)x^2+3(y+1)x+4(y-1)=0$.

**Step 2.** $9(y+1)^2-16(y-1)^2\ge0\Rightarrow(7y-1)(7-y)\ge0$.

**Step 3.** $y=1$ is reached at $x=0$.

**✅ Answer.** $\left[\dfrac17,7\right]$

**🔍 Does it make sense?** $x=2$: $\dfrac2{14}=\dfrac17$; $x=-2$: $7$. ✓

**🩺 Where students slip.** Not checking $y=1$ separately, where the equation is linear.

</details>

---

<a id="a5"></a>
### A5 · Newton's trick

![A5 Newton's trick](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\alpha,\beta$ are the roots of $x^2-6x-2=0$ and $a_n=\alpha^n-\beta^n$. Find $\dfrac{a_{10}-2a_8}{2a_9}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Tenth powers that nobody should calculate.

**2. What do the words tell me?**

- $a_{10},a_9,a_8$ → three neighbours

**3. What do I want, and what is my plan?**

- I want: The quotient.
- **My strategy:** Multiply the equation by $\alpha^8$, the same for $\beta$, subtract.

**4. Which idea, and why?** **Each root fulfils** $x^2=6x+2$.

📖 **Not clear yet? Read:** [Lesson 13: Cubics, and sums of high powers](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Each root satisfies $\alpha^2-2=6\alpha$. Multiply by $\alpha^8$.

**Step 1.** $\alpha^{10}-2\alpha^8=6\alpha^9$, the same for $\beta$.

**Step 2.** Subtract: $a_{10}-2a_8=6a_9$.

**✅ Answer.** $3$

**🔍 Does it make sense?** Small case: $a_0=0$: $a_2=6a_1$. ✓

**🩺 Where students slip.** Calculating $\alpha^{10}$. This trick needs no powers.

</details>

---

<a id="a6"></a>
### A6 · Equation with modulus

![A6 Equation with modulus](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Solve $x^2-5|x|+6=0$. How many real roots?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** The bars make one equation into two.

**2. What do the words tell me?**

- $|x|$ and $x^2$ → $t=|x|$

**3. What do I want, and what is my plan?**

- I want: Number of roots.
- **My strategy:** Solve for $t\ge0$, then $\pm$.

**4. Which idea, and why?** $x^2=|x|^2$.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $x^2=|x|^2$. Put $t=|x|\ge0$.

**Step 1.** $t^2-5t+6=0$: $t=2$ or $3$.

**Step 2.** Each positive $t$ gives two values of $x$.

**✅ Answer.** $4$ roots: $\pm2$, $\pm3$

**🔍 Does it make sense?** $x=-3$: $9-15+6=0$. ✓

**🩺 Where students slip.** Saying that a quadratic has at most two roots. With $|x|$ it is not a quadratic in $x$.

</details>

---

<a id="a7"></a>
### A7 · Matching: conditions

![A7 Matching: conditions](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* $x^2+bx+c=0$ with real $b,c$. Match the roots with the condition.

| Roots | Condition |
|---|---|
| (P) opposite signs | (1) $b=0,\ c<0$ |
| (Q) same size, opposite signs | (2) $c=1$ |
| (R) product of the roots is $1$ | (3) $c<0$ |
| (S) one root is $0$ | (4) $c=0$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Words about roots become conditions on $b$ and $c$.

**2. What do the words tell me?**

- sum $-b$, product $c$ → translate

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Write each sentence with sum and product.

**4. Which idea, and why?** **Vieta.**

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Sum $=-b$, product $=c$.

**Step 1.** P: product negative. Q: also sum $0$.

**Step 2.** R: $c=1$ (reciprocal roots). S: product $0$.

**✅ Answer.** P→3, Q→1, R→2, S→4

**🔍 Does it make sense?** $x^2-9$: Q. ✓

**🩺 Where students slip.** Giving P the condition (1). It is too strong.

</details>

---

<a id="a8"></a>
### A8 · Greatest of a product

![A8 Greatest of a product](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $x$ is real. Find the least value of $(x-1)(x-2)(x-3)(x-4)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Four factors in a row, equally spaced.

**2. What do the words tell me?**

- $1,2,3,4$ → outer pair, inner pair

**3. What do I want, and what is my plan?**

- I want: The least value.
- **My strategy:** Find the same expression in both, substitute, complete the square.

**4. Which idea, and why?** **Symmetry:** $1+4=2+3$.

📖 **Not clear yet? Read:** [Lesson 6: Greatest and least](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Multiply the outer pair and the inner pair. The same expression appears.

**Step 1.** $(x^2-5x+4)(x^2-5x+6)$. With $t=x^2-5x+5$: $(t-1)(t+1)=t^2-1$.

**Step 2.** $t=0$ is possible: $D=25-20=5>0$.

**✅ Answer.** $-1$

**🔍 Does it make sense?** $x=\dfrac{5-\sqrt5}2\approx1.38$: $0.38(-0.62)(-1.62)(-2.62)=-1.0$. ✓

**🩺 Where students slip.** Not checking whether $t=0$ is reached for a real $x$.

</details>

---

<a id="a9"></a>
### A9 · Integer roots

![A9 Integer roots](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which integers $k$ are both roots of $x^2-kx+k+3=0$ integers?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Both roots should be whole numbers. Only few $k$ allow this.

**2. What do the words tell me?**

- $k$ in sum and product → eliminate $k$

**3. What do I want, and what is my plan?**

- I want: All $k$.
- **My strategy:** $\alpha\beta-\alpha-\beta=3$, add $1$, factorise.

**4. Which idea, and why?** **A product of integers** has few splittings.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $\alpha+\beta=k$, $\alpha\beta=k+3$. Remove $k$ and factorise.

**Step 1.** $\alpha\beta-\alpha-\beta=3\Rightarrow(\alpha-1)(\beta-1)=4$.

**Step 2.** Factors $(1,4),(2,2),(-1,-4),(-2,-2)$: roots $(2,5),(3,3),(0,-3),(-1,-1)$.

**✅ Answer.** $k=7,\ 6,\ -3,\ -2$

**🔍 Does it make sense?** $k=-2$: $x^2+2x+1$: $-1,-1$. ✓

**🩺 Where students slip.** Forgetting the negative factors.

</details>

---

<a id="a10"></a>
### A10 · Two conditions on a parameter

![A10 Two conditions on a parameter](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $a$ is $\dfrac{x^2+ax-2}{x^2-x+1}<2$ for all real $x$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A fraction must stay below $2$ for every $x$.

**2. What do the words tell me?**

- denominator $D=-3$ → always positive, multiply

**3. What do I want, and what is my plan?**

- I want: $a$.
- **My strategy:** One quadratic $\gt0$ for all $x$: $D\lt0$.

**4. Which idea, and why?** **Sign known:** the inequality keeps its direction.

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** The denominator is always positive ($D=-3$). So here multiplying is allowed.

**Step 1.** $x^2+ax-2<2x^2-2x+2\Rightarrow x^2-(a+2)x+4>0$.

**Step 2.** $D<0$: $(a+2)^2<16$.

**✅ Answer.** $-6<a<2$

**🔍 Does it make sense?** $a=0$: $x^2-2x+4\gt0$. ✓

**🩺 Where students slip.** Multiplying by a denominator without checking its sign.

</details>

---

<a id="a11"></a>
### A11 · Roots larger than a number

![A11 Roots larger than a number](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $k$ are both roots of $x^2-6kx+9k^2-2k+2=0$ real and greater than $3$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Draw a parabola with both roots to the right of $3$. Which three things can you read off at once?

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** $D\ge0$, vertex $\gt3$, $f(3)\gt0$.

> **Key idea.** Three conditions: $D\ge0$, vertex right of $3$, $f(3)>0$.

**Step 1.** $D\ge0$: $4(2k-2)\ge0$, so $k\ge1$.

**Step 2.** Vertex $3k>3$: $k>1$.

**Step 3.** $f(3)=9k^2-20k+11=(9k-11)(k-1)>0$: $k<1$ or $k>\dfrac{11}9$.

**✅ Answer.** $k>\dfrac{11}9$

**🔍 Does it make sense?** $k=2$: $x^2-12x+34$: $6\pm\sqrt2\gt3$. ✓

**🩺 Where students slip.** Forgetting the vertex condition: then both roots could be smaller than $3$.

</details>

---

<a id="a12"></a>
### A12 · Common root in general

![A12 Common root in general](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $x^2+ax+b=0$ and $x^2+bx+a=0$ with $a\ne b$ have exactly one common root. Find the root and $a+b$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Both equations are true for the same $x$. What remains if you subtract them?

📖 **Not clear yet? Read:** [Lesson 11: One root in common](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Subtract, divide by $a-b\ne0$, put in.

> **Key idea.** Subtract the equations. The square disappears.

**Step 1.** $(a-b)x+(b-a)=0\Rightarrow x=1$.

**Step 2.** Put in: $1+a+b=0$.

**✅ Answer.** Root $1$, $a+b=-1$

**🔍 Does it make sense?** $a=2$, $b=-3$: $x^2+2x-3$ and $x^2-3x+2$: both have $1$. ✓

**🩺 Where students slip.** Dividing by $a-b$ without the condition $a\ne b$.

</details>

---

<a id="a13"></a>
### A13 · Nested roots

![A13 Nested roots](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $x=\sqrt{6+\sqrt{6+\sqrt{6+\cdots}}}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Cover the first root sign with your hand. What do you see under it?

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $x=\sqrt{6+x}$, square, choose the sign.

> **Key idea.** The part under the first root contains $x$ itself.

**Step 1.** $x=\sqrt{6+x}\Rightarrow x^2-x-6=0$.

**Step 2.** $x=3$ or $x=-2$. A root is not negative.

**✅ Answer.** $3$

**🔍 Does it make sense?** $\sqrt6=2.45$, $\sqrt{8.45}=2.91$, $\sqrt{8.91}=2.98$. ✓

**🩺 Where students slip.** Giving $-2$.

</details>

---

<a id="a14"></a>
### A14 · How many solutions?

![A14 How many solutions?](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $k$ has $|x^2-4x+3|=k$ exactly four real solutions? The figure shows the left side. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Draw the parabola without the bars first. What do the bars do with the part below the axis?

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Height of the fold, then move a horizontal line.

> **Key idea.** The part below the axis is folded up. How high is the fold?

**Step 1.** Vertex of $x^2-4x+3$: $(2,-1)$. Folded up: $(2,1)$.

**Step 2.** A horizontal line meets the curve four times for $0<k<1$.

**✅ Answer.** $0<k<1$

**🔍 Does it make sense?** $k=\dfrac12$: $x^2-4x+3=\pm\dfrac12$: both $D\gt0$. ✓

**🩺 Where students slip.** Including $k=1$ (three solutions) or $k=0$ (two).

</details>

---

<a id="a15"></a>
### A15 · Smallest sum of squares

![A15 Smallest sum of squares](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\alpha,\beta$ are the roots of $x^2-(a-2)x-(a+1)=0$, $a$ real. For which $a$ is $\alpha^2+\beta^2$ least, and how large is it?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Write $\alpha^2+\beta^2$ with sum and product. Which letter is now the variable?

📖 **Not clear yet? Read:** [Lesson 6: Greatest and least](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Complete the square in $a$, check $D$.

> **Key idea.** Write it as a quadratic in $a$. Check that the roots are real.

**Step 1.** $(a-2)^2+2(a+1)=a^2-2a+6=(a-1)^2+5$.

**Step 2.** $D=(a-2)^2+4(a+1)=a^2+8>0$ always.

**✅ Answer.** $a=1$, value $5$

**🔍 Does it make sense?** $a=1$: $x^2+x-2$: $1,-2$: $1+4=5$. ✓

**🩺 Where students slip.** Not checking $D$. Sometimes the vertex is not allowed.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md)
