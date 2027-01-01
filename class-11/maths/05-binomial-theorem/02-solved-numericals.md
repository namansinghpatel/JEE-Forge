# Binomial Theorem — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\binom nr$ and ${}^nC_r$ mean the same. In sums $C_r=\binom nr$. $n$ is a natural number unless the question says "any exponent".

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Expand · [B2](#b2) With a minus · [B3](#b3) Number of terms · [B4](#b4) A general term · [B5](#b5) Coefficient · [B6](#b6) Middle term · [B7](#b7) Two middle terms · [B8](#b8) Constant term · [B9](#b9) Sum of the coefficients · [B10](#b10) Sum of binomial numbers · [B11](#b11) A power by hand · [B12](#b12) Sum and difference · [B13](#b13) Unknown exponent · [B14](#b14) Remainder · [B15](#b15) Which is larger?

**🟡 Medium** — [M1](#m1) Coefficient with a negative power · [M2](#m2) Terms with integers · [M3](#m3) Product of two brackets · [M4](#m4) Three coefficients in AP · [M5](#m5) Three terms known · [M6](#m6) Greatest term · [M7](#m7) Divisibility · [M8](#m8) Last digits · [M9](#m9) Remainder with small numbers · [M10](#m10) Weighted sum · [M11](#m11) Coefficients with alternating signs · [M12](#m12) Two unknowns · [M13](#m13) Any power · [M14](#m14) Approximation · [M15](#m15) Constant in a product

**🔴 Advanced** — [A1](#a1) Integer and fractional part · [A2](#a2) Sum of products · [A3](#a3) Trinomial · [A4](#a4) Statements about coefficients · [A5](#a5) Fractions of coefficients · [A6](#a6) Greatest coefficient · [A7](#a7) Matching: values · [A8](#a8) A telescoping of powers · [A9](#a9) Series of geometric type · [A10](#a10) Remainder of a large power · [A11](#a11) Irrational terms · [A12](#a12) Differentiated sum · [A13](#a13) Condition on the exponent · [A14](#a14) Sum with powers of two · [A15](#a15) Digits at the end

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Expand

![B1 Expand](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Expand $(x+2)^4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- power $4$ → row $4$ of Pascal

**2. Which idea, and why?** **Powers of $x$ fall**, powers of $2$ rise.

📖 **Not clear yet? Read:** [Lesson 1: Pascal's triangle](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Coefficients $1,4,6,4,1$.

**Step 2.** $x^4+4x^3\cdot2+6x^2\cdot4+4x\cdot8+16$.

**✅ Answer.** $x^4+8x^3+24x^2+32x+16$

**🔍 Does it make sense?** $x=1$: $81=3^4$. ✓

</details>

---

<a id="b2"></a>
### B2 · With a minus

![B2 With a minus](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Expand $(2x-3)^3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- minus inside → $b=-3$

**2. Which idea, and why?** **Odd powers** of $b$ are negative.

📖 **Not clear yet? Read:** [Lesson 1: Pascal's triangle](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $(2x)^3+3(2x)^2(-3)+3(2x)(-3)^2+(-3)^3$.

**✅ Answer.** $8x^3-36x^2+54x-27$

**🔍 Does it make sense?** $x=1$: $8-36+54-27=-1=(-1)^3$. ✓

</details>

---

<a id="b3"></a>
### B3 · Number of terms

![B3 Number of terms](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

How many terms has $(x+y)^{20}$? And $(x+y)^{20}+(x-y)^{20}$ after simplifying?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- number of terms → $n+1$
- sum of partner brackets → odd powers cancel

**2. Which idea, and why?** $r$ runs from $0$ to $n$.

📖 **Not clear yet? Read:** [Lesson 2: Why "choose" stands there](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $n+1$ terms.

**Step 2.** In the sum all odd powers of $y$ cancel: $0,2,\dots,20$ remain.

**✅ Answer.** $21$; $11$

**🔍 Does it make sense?** $(x+y)^2+(x-y)^2=2x^2+2y^2$: $2$ terms. ✓

</details>

---

<a id="b4"></a>
### B4 · A general term

![B4 A general term](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find the $4^{\text{th}}$ term of $(x-2y)^{12}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "$4$th term" → $r=3$

**2. Which idea, and why?** $T_{r+1}=\binom nra^{n-r}b^r$.

📖 **Not clear yet? Read:** [Lesson 2: Why "choose" stands there](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $T_{r+1}=\binom{12}rx^{12-r}(-2y)^r$ with $r=3$.

**Step 2.** $220\cdot(-8)$.

**✅ Answer.** $-1760\thinspace x^9y^3$

**🔍 Does it make sense?** Exponents: $9+3=12$. ✓

**🩺 Where students slip.** $r=4$.

</details>

---

<a id="b5"></a>
### B5 · Coefficient

![B5 Coefficient](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the coefficient of $x^5$ in $(x+3)^8$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "coefficient of $x^5$" → $r=3$

**2. Which idea, and why?** The rest of the exponent goes to $3$.

📖 **Not clear yet? Read:** [Lesson 3: Catch a certain power](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $x^5$ needs $3^3$: $\binom83\cdot27$.

**✅ Answer.** $1512$

**🔍 Does it make sense?** $5+3=8$. ✓

</details>

---

<a id="b6"></a>
### B6 · Middle term

![B6 Middle term](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find the middle term of $\left(x+\dfrac1x\right)^{8}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $n=8$ even → one middle term

**2. Which idea, and why?** Position $\dfrac n2+1=5$.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $9$ terms, the middle one is the $5^{\text{th}}$: $r=4$.

**Step 2.** $\binom84x^4\cdot\dfrac1{x^4}$.

**✅ Answer.** $70$

**🔍 Does it make sense?** So it is also the constant term. ✓

</details>

---

<a id="b7"></a>
### B7 · Two middle terms

![B7 Two middle terms](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Find the middle terms of $(1+x)^7$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- $n=7$ odd → two middle terms

**2. Which idea, and why?** $8$ terms have no single middle.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $8$ terms: the $4^{\text{th}}$ and the $5^{\text{th}}$.

**✅ Answer.** $35x^3$ and $35x^4$

**🔍 Does it make sense?** $\binom73=\binom74$. ✓

</details>

---

<a id="b8"></a>
### B8 · Constant term

![B8 Constant term](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find the term without $x$ in $\left(x^2+\dfrac1x\right)^{9}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "without $x$" → exponent $0$

**2. Which idea, and why?** **Collect** the power of $x$.

📖 **Not clear yet? Read:** [Lesson 3: Catch a certain power](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $T_{r+1}=\binom9rx^{18-2r-r}$.

**Step 2.** $18-3r=0$, $r=6$.

**✅ Answer.** $\binom96=84$

**🔍 Does it make sense?** $(x^2)^3\cdot x^{-6}=1$. ✓

</details>

---

<a id="b9"></a>
### B9 · Sum of the coefficients

![B9 Sum of the coefficients](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Find the sum of all coefficients of $(3x-2)^{10}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "sum of all coefficients" → $x=1$

**2. Which idea, and why?** Every power of $1$ is $1$.

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $(3-2)^{10}=1$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $(3x-2)^2=9x^2-12x+4$: sum $1$. ✓

</details>

---

<a id="b10"></a>
### B10 · Sum of binomial numbers

![B10 Sum of binomial numbers](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find $\binom{10}0+\binom{10}1+\dots+\binom{10}{10}$ and $\binom{10}0+\binom{10}2+\dots+\binom{10}{10}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- whole row; every second one → $2^n$; half

**2. Which idea, and why?** $x=1$ and $x=-1$.

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $x=1$ in $(1+x)^{10}$: $2^{10}$.

**Step 2.** Even and odd places have equal sums: half of it.

**✅ Answer.** $1024$; $512$

**🔍 Does it make sense?** $n=2$: $1+1=2=2^1$. ✓

</details>

---

<a id="b11"></a>
### B11 · A power by hand

![B11 A power by hand](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find $101^4$ with the binomial theorem.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $101=100+1$ → theorem with easy powers

**2. Which idea, and why?** Powers of $100$ only move the digits.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $(100+1)^4=100^4+4\cdot100^3+6\cdot100^2+4\cdot100+1$.

**✅ Answer.** $104060401$

**🔍 Does it make sense?** Digits $1,04,06,04,01$: row $4$. ✓

</details>

---

<a id="b12"></a>
### B12 · Sum and difference

![B12 Sum and difference](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find $(\sqrt2+1)^4+(\sqrt2-1)^4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $+$ and $-$ partner → half of the terms cancel

**2. Which idea, and why?** **Even powers of $1$** remain, doubled.

📖 **Not clear yet? Read:** [Lesson 7: The partner with the minus](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** The odd powers of $1$ cancel: $2\left(\binom40\cdot4+\binom42\cdot2+\binom44\right)$.

**Step 2.** $2(4+12+1)$.

**✅ Answer.** $34$

**🔍 Does it make sense?** $2.414^4+0.414^4=33.97+0.03=34$. ✓

</details>

---

<a id="b13"></a>
### B13 · Unknown exponent

![B13 Unknown exponent](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

The coefficients of the $5^{\text{th}}$ and the $9^{\text{th}}$ term of $(1+x)^n$ are equal. Find $n$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "$5$th and $9$th" → $r=4$ and $8$

**2. Which idea, and why?** $\binom nr=\binom n{n-r}$.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\binom n4=\binom n8$: $4+8=n$.

**✅ Answer.** $12$

**🔍 Does it make sense?** $\binom{12}4=\binom{12}8=495$. ✓

**🩺 Where students slip.** $5+9=14$.

</details>

---

<a id="b14"></a>
### B14 · Remainder

![B14 Remainder](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find the remainder when $7^{10}$ is divided by $6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- $7=6+1$ → all terms but one contain $6$

**2. Which idea, and why?** **Theorem** for remainders.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $7^{10}=(6+1)^{10}$: every term except the last contains $6$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $7^2=49=48+1$. ✓

</details>

---

<a id="b15"></a>
### B15 · Which is larger?

![B15 Which is larger?](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Which is larger, $1.01^{1000}$ or $10$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- $1.01=1+0.01$, huge power → first two terms

**2. Which idea, and why?** All terms are positive.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $(1+0.01)^{1000}=1+1000\cdot0.01+\dots=1+10+\text{positive terms}$.

**✅ Answer.** $1.01^{1000}>11>10$

**🔍 Does it make sense?** In fact about $21000$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Coefficient with a negative power

![M1 Coefficient with a negative power](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find the coefficient of $x^{-7}$ in $\left(2x-\dfrac1{3x^2}\right)^{11}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- $x$ in both parts → general term

**2. Which idea, and why?** **One formula** for the exponent of $x$.

**3. My strategy.** Exponent $=-7$ → $r$ → numbers with sign.

📖 **Not clear yet? Read:** [Lesson 3: Catch a certain power](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Write the general term and collect the power of $x$.

**Step 1.** $T_{r+1}=\binom{11}r2^{11-r}\left(-\dfrac13\right)^rx^{11-3r}$.

**Step 2.** $11-3r=-7$, $r=6$: $462\cdot2^5\cdot\dfrac1{3^6}$.

**✅ Answer.** $\dfrac{14784}{729}=\dfrac{4928}{243}$

**🔍 Does it make sense?** $r$ even: positive. ✓

**🩺 Where students slip.** Losing the sign or the power of $\frac13$.

</details>

---

<a id="m2"></a>
### M2 · Terms with integers

![M2 Terms with integers](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

How many terms of $\left(\sqrt3+\sqrt[4]5\right)^{124}$ are integers?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- roots, "integers" → both exponents whole

**2. Which idea, and why?** $3$ and $5$ cannot help each other.

**3. My strategy.** Conditions on $r$, join them, count.

📖 **Not clear yet? Read:** [Lesson 9: Which terms are whole or rational?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Both exponents must be integers.

**Step 1.** $T_{r+1}=\binom{124}r3^{(124-r)/2}5^{r/4}$.

**Step 2.** $r$ divisible by $4$; then $124-r$ is even: $r=0,4,\dots,124$.

**✅ Answer.** $32$

**🔍 Does it make sense?** $r=124$: $5^{31}$. ✓

**🩺 Where students slip.** Counting $\dfrac{124}4=31$ and forgetting $r=0$.

</details>

---

<a id="m3"></a>
### M3 · Product of two brackets

![M3 Product of two brackets](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find the coefficient of $x^4$ in $(1+x)^5(1-x)^4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- $(1+x)$ and $(1-x)$ → join to $1-x^2$

**2. Which idea, and why?** **Less terms**, less work.

**3. My strategy.** Four pairs, one $(1+x)$ remains.

📖 **Not clear yet? Read:** [Lesson 6: Two brackets, three terms](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Join what can be joined: $(1-x^2)^4(1+x)$.

**Step 1.** $(1-x^2)^4(1+x)$.

**Step 2.** $x^4$: $\binom42\cdot1$; with $x$ it would need $x^3$: impossible.

**Step 3.** $6$.

**✅ Answer.** $6$

**🔍 Does it make sense?** $x^5$ has the same: $6$. ✓

**🩺 Where students slip.** Expanding both brackets completely.

</details>

---

<a id="m4"></a>
### M4 · Three coefficients in AP

![M4 Three coefficients in AP](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

The coefficients of the $2^{\text{nd}}$, $3^{\text{rd}}$ and $4^{\text{th}}$ term of $(1+x)^n$ are in AP. Find $n$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "$2$nd, $3$rd, $4$th" → $\binom n1,\binom n2,\binom n3$
- "in AP" → twice the middle = sum

**2. Which idea, and why?** **Divide by $n$**, a quadratic remains.

**3. My strategy.** Equation, solve, test.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $2\binom n2=\binom n1+\binom n3$.

**Step 1.** Divide by $n$: $n-1=1+\dfrac{(n-1)(n-2)}6$.

**Step 2.** $n^2-9n+14=0$: $n=7$ or $2$.

**✅ Answer.** $7$

**🔍 Does it make sense?** $7,21,35$: steps $14$. ✓

**🩺 Where students slip.** Keeping $n=2$: there is no $4^{\text{th}}$ term.

</details>

---

<a id="m5"></a>
### M5 · Three terms known

![M5 Three terms known](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Three terms in a row of $(1+x)^n$ have the coefficients $165,330,462$. Find $n$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- three neighbours → two ratios

**2. Which idea, and why?** $\dfrac{n-r}{r+1}$ is free of factorials.

**3. My strategy.** Two equations for $n$ and $r$.

📖 **Not clear yet? Read:** [Lesson 2: Why "choose" stands there](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Ratio of neighbours: $\dfrac{\binom n{r+1}}{\binom nr}=\dfrac{n-r}{r+1}$.

**Step 1.** $\dfrac{n-r}{r+1}=2$, $\dfrac{n-r-1}{r+2}=\dfrac75$.

**Step 2.** $n=3r+2$, $5(2r+1)=7(r+2)$, $r=3$.

**✅ Answer.** $11$

**🔍 Does it make sense?** $\binom{11}3=165$, $\binom{11}4=330$, $\binom{11}5=462$. ✓

**🩺 Where students slip.** Guessing $n$ without using both ratios.

</details>

---

<a id="m6"></a>
### M6 · Greatest term

![M6 Greatest term](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find the greatest term of $(1+2x)^{10}$ for $x=\dfrac12$, and the greatest term of $(2+3)^{10}$ (written as terms $\binom{10}r2^{10-r}3^r$).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "greatest term" → ratio of neighbours

**2. Which idea, and why?** Terms grow until the ratio drops below $1$.

**3. My strategy.** Solve for $r$, take the largest whole $r$.

📖 **Not clear yet? Read:** [Lesson 10: The greatest term](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $\dfrac{T_{r+1}}{T_r}=\dfrac{n-r+1}r\cdot\left|\dfrac ba\right|\ge1$.

**Step 1.** First: $2x=1$, all terms $\binom{10}r$: greatest $\binom{10}5=252$.

**Step 2.** Second: $\dfrac{11-r}r\cdot\dfrac32\ge1\Rightarrow r\le6.6$: $T_7=\binom{10}62^43^6$.

**✅ Answer.** $252$; $210\cdot16\cdot729=2449440$

**🔍 Does it make sense?** $T_8=120\cdot8\cdot2187=2099520$: smaller. ✓

**🩺 Where students slip.** Taking the middle term without comparing $a$ and $b$.

</details>

---

<a id="m7"></a>
### M7 · Divisibility

![M7 Divisibility](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Show that $6^n-5n$ always leaves the remainder $1$ on division by $25$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- $25=5^2$, $6=1+5$ → theorem

**2. Which idea, and why?** From the third term on all contain $25$.

**3. My strategy.** First two terms, subtract $5n$.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $6=1+5$.

**Step 1.** $(1+5)^n=1+5n+25\left(\binom n2+5\binom n3+\cdots\right)$.

**Step 2.** $6^n-5n=1+25k$.

**✅ Answer.** Remainder $1$

**🔍 Does it make sense?** $n=2$: $36-10=26=25+1$. ✓

**🩺 Where students slip.** Testing only $n=1,2,3$.

</details>

---

<a id="m8"></a>
### M8 · Last digits

![M8 Last digits](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find the last two digits of $3^{100}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "last two digits" → modulo $100$

**2. Which idea, and why?** $9=10-1$: high terms end with $00$.

**3. My strategy.** $3^{100}=9^{50}$, last two terms of the expansion.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** $3^{100}=9^{50}=(10-1)^{50}$.

**Step 1.** All terms with $10^2$ and higher end with $00$.

**Step 2.** $-\binom{50}1\cdot10+1=-499$: $\bmod100$ this is $1$.

**✅ Answer.** $01$

**🔍 Does it make sense?** $3^{20}=3486784401$: ends with $01$; $100=5\cdot20$. ✓

**🩺 Where students slip.** Using only the last digit.

</details>

---

<a id="m9"></a>
### M9 · Remainder with small numbers

![M9 Remainder with small numbers](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find the remainder when $2^{100}$ is divided by $7$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- divide by $7$ → a power next to a multiple of $7$

**2. Which idea, and why?** $8=7+1$ leaves $1$ for every power.

**3. My strategy.** $100=3\cdot33+1$.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Look for a power near a multiple of $7$: $2^3=8=7+1$.

**Step 1.** $2^{100}=2\cdot8^{33}=2(7+1)^{33}$.

**Step 2.** $=2(7k+1)$.

**✅ Answer.** $2$

**🔍 Does it make sense?** $2^4=16=14+2$. ✓

**🩺 Where students slip.** Taking $2^{100}=(7-5)^{100}$: that does not help.

</details>

---

<a id="m10"></a>
### M10 · Weighted sum

![M10 Weighted sum](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\sum_{r=0}^{10}r\binom{10}r$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- factor $r$ → absorb it

**2. Which idea, and why?** $r\binom nr=n\binom{n-1}{r-1}$.

**3. My strategy.** Take out $10$, a full row $9$ remains.

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $r\binom nr=n\binom{n-1}{r-1}$, or differentiate $(1+x)^{10}$.

**Step 1.** $10\sum\binom9{r-1}=10\cdot2^9$.

**✅ Answer.** $5120$

**🔍 Does it make sense?** Mean of $r$ is $5$: $5\cdot1024$. ✓

**🩺 Where students slip.** Taking $\frac{10\cdot11}2\cdot2^{10}$.

</details>

---

<a id="m11"></a>
### M11 · Coefficients with alternating signs

![M11 Coefficients with alternating signs](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$(1+x-2x^2)^6=a_0+a_1x+\dots+a_{12}x^{12}$. Find $a_0+a_2+a_4+\dots+a_{12}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "$a_0+a_2+\dots$" → $x=1$ and $x=-1$

**2. Which idea, and why?** Adding kills the odd ones.

**3. My strategy.** Two values, half of the sum.

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Put $x=1$ and $x=-1$ and add.

**Step 1.** $x=1$: $0$. $x=-1$: $(-2)^6=64$.

**Step 2.** Half of the sum.

**✅ Answer.** $32$

**🔍 Does it make sense?** So the odd ones add up to $-32$. ✓

**🩺 Where students slip.** Forgetting to halve.

</details>

---

<a id="m12"></a>
### M12 · Two unknowns

![M12 Two unknowns](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

In $(1+ax)^n$ the first three terms are $1+12x+64x^2$. Find $a$ and $n$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- first three terms → two equations

**2. Which idea, and why?** Coefficients: $na$ and $\dfrac{n(n-1)}2a^2$.

**3. My strategy.** Square the first, compare with the second.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $na=12$ and $\dfrac{n(n-1)}2a^2=64$.

**Step 1.** $n^2a^2-na^2=128$: $144-12a=128$.

**Step 2.** $a=\dfrac43$, $n=9$.

**✅ Answer.** $a=\dfrac43$, $n=9$

**🔍 Does it make sense?** $36\cdot\dfrac{16}9=64$. ✓

**🩺 Where students slip.** Forgetting to square $a$.

</details>

---

<a id="m13"></a>
### M13 · Any power

![M13 Any power](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Expand $(1-2x)^{-1/2}$ up to $x^2$. For which $x$ is this allowed?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- power $-\dfrac12$ → series without end

**2. Which idea, and why?** $1+nz+\dfrac{n(n-1)}2z^2$, here $z=-2x$.

**3. My strategy.** Put in, then the condition $|z|\lt1$.

📖 **Not clear yet? Read:** [Lesson 12: Any exponent at all](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $(1+z)^n=1+nz+\dfrac{n(n-1)}2z^2+\cdots$ with $z=-2x$, $n=-\frac12$.

**Step 1.** $nz=x$.

**Step 2.** $\dfrac{(-\frac12)(-\frac32)}2\cdot4x^2=\dfrac32x^2$.

**Step 3.** $|x|\lt\dfrac12$.

**✅ Answer.** $1+x+\dfrac32x^2+\cdots$, for $|x|<\dfrac12$

**🔍 Does it make sense?** $x=0.1$: $0.8^{-1/2}=1.118$; $1.115$. ✓

**🩺 Where students slip.** Forgetting the condition $|z|<1$.

</details>

---

<a id="m14"></a>
### M14 · Approximation

![M14 Approximation](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Find an approximate value of $\sqrt[3]{1003}$ (four decimal places).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $1003$ near $1000$ → take $10$ out

**2. Which idea, and why?** $1+$ small number.

**3. My strategy.** $10(1+0.003)^{1/3}$, two terms.

📖 **Not clear yet? Read:** [Lesson 12: Any exponent at all](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $\sqrt[3]{1003}=10(1+0.003)^{1/3}$.

**Step 1.** $\approx10\left(1+\dfrac{0.003}3\right)$, the next term is about $-10^{-5}$.

**✅ Answer.** $10.0100$

**🔍 Does it make sense?** $10.01^3=1003.003$. ✓

**🩺 Where students slip.** Writing $\sqrt[3]{1000}+\sqrt[3]3$.

</details>

---

<a id="m15"></a>
### M15 · Constant in a product

![M15 Constant in a product](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Find the constant term in $\left(1+x+2x^3\right)\left(\dfrac32x^2-\dfrac1{3x}\right)^9$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- product with three terms → three possible partners

**2. Which idea, and why?** $1\cdot x^0$, $x\cdot x^{-1}$, $2x^3\cdot x^{-3}$.

**3. My strategy.** General term, find $r$ for each, add.

📖 **Not clear yet? Read:** [Lesson 6: Two brackets, three terms](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** The second bracket must deliver $x^0$, $x^{-1}$ and $x^{-3}$.

**Step 1.** $T_{r+1}=\binom9r\left(\dfrac32\right)^{9-r}\left(-\dfrac13\right)^rx^{18-3r}$. $x^0$: $r=6$: $84\cdot\dfrac{27}8\cdot\dfrac1{729}=\dfrac7{18}$. $x^{-1}$: impossible.

**Step 2.** $x^{-3}$: $r=7$: $-36\cdot\dfrac94\cdot\dfrac1{2187}=-\dfrac1{27}$.

**Step 3.** $\dfrac7{18}+2\cdot\left(-\dfrac1{27}\right)$.

**✅ Answer.** $\dfrac{17}{54}$

**🔍 Does it make sense?** Common denominator $54$. ✓

**🩺 Where students slip.** Taking only the first of the three contributions.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Integer and fractional part

![A1 Integer and fractional part](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $R=(5+2\sqrt6)^n$, $I=[R]$ and $f=R-I$. Find $R(1-f)$ and show that $I$ is odd.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A large irrational number has a tiny partner. Together they are a whole number.

**2. What do the words tell me?**

- "$[R]$", root → partner with minus

**3. What do I want, and what is my plan?**

- I want: $R(1-f)$, parity of $I$.
- **My strategy:** $R+G$ even → $f+G=1$ → product.

**4. Which idea, and why?** **Roots cancel** in the sum.

📖 **Not clear yet? Read:** [Lesson 7: The partner with the minus](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Look at $G=(5-2\sqrt6)^n$, which lies between $0$ and $1$.

**Step 1.** $R+G$ is an even integer: the roots cancel, the rest is doubled.

**Step 2.** $I+f+G$ integer with $0<f+G<2$: $f+G=1$. So $G=1-f$ and $I=$ even $-1$.

**Step 3.** $R\thinspace G=(25-24)^n$.

**✅ Answer.** $R(1-f)=1$; $I$ is odd

**🔍 Does it make sense?** $n=1$: $9.899$: $I=9$. ✓

**🩺 Where students slip.** Calculating $R$ for small $n$ only.

</details>

---

<a id="a2"></a>
### A2 · Sum of products

![A2 Sum of products](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\binom{10}0\binom{10}1+\binom{10}1\binom{10}2+\dots+\binom{10}9\binom{10}{10}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Products of neighbours in one row of Pascal.

**2. What do the words tell me?**

- product of two binomials → choose from two groups

**3. What do I want, and what is my plan?**

- I want: The sum.
- **My strategy:** Turn one factor round, add the lower numbers.

**4. Which idea, and why?** **Coefficient in** $(1+x)^{10}(1+x)^{10}$.

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** $\binom{10}{r}=\binom{10}{10-r}$. Then it is a coefficient in $(1+x)^{20}$.

**Step 1.** $\sum\binom{10}{10-r}\binom{10}{r+1}$: the lower numbers add up to $11$.

**✅ Answer.** $\binom{20}{11}=\binom{20}9=167960$

**🔍 Does it make sense?** $n=2$: $1\cdot2+2\cdot1=4=\binom43$. ✓

**🩺 Where students slip.** Writing $\binom{20}{10}$. That is the sum of the squares.

</details>

---

<a id="a3"></a>
### A3 · Trinomial

![A3 Trinomial](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the coefficient of $x^4$ in $(1+x+x^2)^{10}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Ten brackets, each gives $1$, $x$ or $x^2$.

**2. What do the words tell me?**

- three terms → how many $x$, how many $x^2$?

**3. What do I want, and what is my plan?**

- I want: Coefficient of $x^4$.
- **My strategy:** Solve $q+2s=4$, count each case.

**4. Which idea, and why?** **Cases** do not overlap, so add.

📖 **Not clear yet? Read:** [Lesson 6: Two brackets, three terms](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** General term $\dfrac{10!}{p!\thinspace q!\thinspace s!}x^{q+2s}$ with $p+q+s=10$.

**Step 1.** $q+2s=4$: $(q,s)=(4,0),(2,1),(0,2)$.

**Step 2.** $\binom{10}4+\dfrac{10!}{7!\thinspace 2!\thinspace 1!}+\binom{10}2=210+360+45$.

**✅ Answer.** $615$

**🔍 Does it make sense?** $n=2$: $x^4$: $1$. ✓

**🩺 Where students slip.** Forgetting one of the three cases.

</details>

---

<a id="a4"></a>
### A4 · Statements about coefficients

![A4 Statements about coefficients](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $(1+x)^n=C_0+C_1x+\dots+C_nx^n$. Which are true?<br>(A) $C_0+C_1+\dots+C_n=2^n$<br>(B) $C_0-C_1+C_2-\dots=0$ for $n\ge1$<br>(C) $C_1+2C_2+\dots+nC_n=n2^{n-1}$<br>(D) $C_0^2+C_1^2+\dots+C_n^2=2^{2n}$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Four rules about a row.

**2. What do the words tell me?**

- "which are true" → test with $1,2,1$

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Small row, then the reason.

**4. Which idea, and why?** $x=1$, $x=-1$, derivative.

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Test with $n=2$: $1,2,1$.

**Step 1.** **(A) true.** $x=1$.

**Step 2.** **(B) true.** $x=-1$.

**Step 3.** **(C) true.** $2+2=4=2\cdot2$.

**Step 4.** **(D) false.** $1+4+1=6=\binom42$, not $16$.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $\sum C_r^2=\binom{2n}n$. ✓

**🩺 Where students slip.** Squaring the sum instead of the terms.

</details>

---

<a id="a5"></a>
### A5 · Fractions of coefficients

![A5 Fractions of coefficients](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\sum_{r=0}^{9}\dfrac1{r+1}\binom9r$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Each number of the row is divided by its position.

**2. What do the words tell me?**

- $\dfrac1{r+1}$ → absorb into the next row

**3. What do I want, and what is my plan?**

- I want: The sum.
- **My strategy:** Row $10$ without its first number.

**4. Which idea, and why?** $\dfrac1{r+1}\binom nr=\dfrac1{n+1}\binom{n+1}{r+1}$.

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $\dfrac1{r+1}\binom nr=\dfrac1{n+1}\binom{n+1}{r+1}$.

**Step 1.** $\dfrac1{10}\left(\binom{10}1+\dots+\binom{10}{10}\right)=\dfrac{2^{10}-1}{10}$.

**✅ Answer.** $\dfrac{1023}{10}$

**🔍 Does it make sense?** $n=1$: $1+\dfrac12=\dfrac32=\dfrac{4-1}2$. ✓

**🩺 Where students slip.** Forgetting to subtract $\binom{10}0$.

</details>

---

<a id="a6"></a>
### A6 · Greatest coefficient

![A6 Greatest coefficient](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the greatest coefficient in $(3+2x)^{15}$. At which power of $x$ does it stand?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** The coefficients grow, reach a top and fall.

**2. What do the words tell me?**

- $3$ and $2$ unequal → not in the middle

**3. What do I want, and what is my plan?**

- I want: The greatest coefficient.
- **My strategy:** Ratio $\ge1$ → largest whole $r$.

**4. Which idea, and why?** **Neighbours** tell where it turns.

📖 **Not clear yet? Read:** [Lesson 10: The greatest term](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Ratio of the coefficients: $\dfrac{15-r+1}r\cdot\dfrac23\ge1$.

**Step 1.** $32-2r\ge3r$, $r\le6.4$.

**Step 2.** $r=6$: $\binom{15}6\cdot3^9\cdot2^6$.

**✅ Answer.** $5005\cdot3^9\cdot2^6$, at $x^6$

**🔍 Does it make sense?** Ratio at $r=7$: $\dfrac97\cdot\dfrac23=0.86\lt1$. ✓

**🩺 Where students slip.** Taking the middle of the row, $r=7$ or $8$.

</details>

---

<a id="a7"></a>
### A7 · Matching: values

![A7 Matching: values](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match each expression with its value.

| Expression | Value |
|---|---|
| (P) constant term of $\left(x+\frac1x\right)^6$ | (1) $32$ |
| (Q) $\binom60+\binom62+\binom64+\binom66$ | (2) $20$ |
| (R) number of terms of $(a+b+c)^5$ | (3) $4$ |
| (S) remainder of $3^4$ divided by $7$ | (4) $21$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Four short tasks from four sections.

**2. What do the words tell me?**

- constant, every second, number of terms, remainder → four tools

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** One line for each.

**4. Which idea, and why?** **Recognise the type.**

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** R: count the solutions of $p+q+s=5$.

**Step 1.** P: $\binom63$. Q: $2^5$.

**Step 2.** R: $\binom72$. S: $81=77+4$.

**✅ Answer.** P→2, Q→1, R→4, S→3

**🔍 Does it make sense?** $(a+b+c)^2$: $\binom42=6$ terms. ✓

**🩺 Where students slip.** Writing $n+1=6$ terms for R.

</details>

---

<a id="a8"></a>
### A8 · A telescoping of powers

![A8 A telescoping of powers](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the coefficient of $x^{50}$ in $(1+x)^{100}+2x(1+x)^{99}$. Write it with $\binom{100}{50}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Two parts give the same power of $x$.

**2. What do the words tell me?**

- factor $x$ in front → one power less is needed

**3. What do I want, and what is my plan?**

- I want: The sum as a multiple of $\binom{100}{50}$.
- **My strategy:** Two coefficients; absorb.

**4. Which idea, and why?** $\binom{99}{49}=\dfrac{50}{100}\binom{100}{50}$.

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Second part: coefficient of $x^{49}$ in $(1+x)^{99}$, doubled.

**Step 1.** $\binom{99}{49}=\dfrac{50}{100}\binom{100}{50}$.

**Step 2.** $\binom{100}{50}+2\cdot\dfrac12\binom{100}{50}$.

**✅ Answer.** $2\binom{100}{50}$

**🔍 Does it make sense?** $(1+x)^2+2x(1+x)$, $x^1$: $2+2=4=2\binom21$. ✓

**🩺 Where students slip.** Reading the coefficient of $x^{50}$ in both parts.

</details>

---

<a id="a9"></a>
### A9 · Series of geometric type

![A9 Series of geometric type](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the coefficient of $x^{5}$ in $(1+x)^{5}+(1+x)^6+\dots+(1+x)^{20}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Many powers of the same bracket are added.

**2. What do the words tell me?**

- $\binom55+\binom65+\dots$ → hockey stick

**3. What do I want, and what is my plan?**

- I want: Coefficient of $x^5$.
- **My strategy:** Add with Pascal's rule from the left.

**4. Which idea, and why?** $\binom55=\binom66$, then $\binom66+\binom65=\binom76$, …

📖 **Not clear yet? Read:** [Lesson 12: Any exponent at all](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Either the hockey stick, or first sum the geometric series.

**Step 1.** $\binom55+\binom65+\dots+\binom{20}5=\binom{21}6$.

**✅ Answer.** $54264$

**🔍 Does it make sense?** $\binom55+\binom65=7=\binom76$. ✓

**🩺 Where students slip.** Forgetting that the first bracket also contributes.

</details>

---

<a id="a10"></a>
### A10 · Remainder of a large power

![A10 Remainder of a large power](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the remainder when $5^{99}$ is divided by $13$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A huge power by $13$. One small power helps.

**2. What do the words tell me?**

- $25=26-1$ → remainder $-1$

**3. What do I want, and what is my plan?**

- I want: The remainder.
- **My strategy:** $99=2\cdot49+1$.

**4. Which idea, and why?** $(26-1)^{49}$ leaves $(-1)^{49}$.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $5^2=25=26-1$.

**Step 1.** $5^{99}=5\cdot25^{49}=5(26-1)^{49}$.

**Step 2.** Remainder of $5\cdot(-1)=-5$.

**✅ Answer.** $8$

**🔍 Does it make sense?** $5^3=125=117+8$: also $8$. ✓

**🩺 Where students slip.** Giving $-5$. A remainder lies between $0$ and $12$.

</details>

---

<a id="a11"></a>
### A11 · Irrational terms

![A11 Irrational terms](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many irrational terms are in $\left(\sqrt[8]5+\sqrt[6]2\right)^{100}$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Which condition must $r$ fulfil so that both exponents are whole?

📖 **Not clear yet? Read:** [Lesson 9: Which terms are whole or rational?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Rational terms first, then $101-$ them.

> **Key idea.** Count the rational ones first.

**Step 1.** $5^{(100-r)/8}2^{r/6}$: $r$ divisible by $6$ and $100-r$ by $8$, so $r\equiv4\pmod8$.

**Step 2.** $r=12,36,60,84$: $4$ terms of $101$.

**✅ Answer.** $97$

**🔍 Does it make sense?** $r=12$: $88=8\cdot11$. ✓

**🩺 Where students slip.** Taking $100$ terms instead of $101$.

</details>

---

<a id="a12"></a>
### A12 · Differentiated sum

![A12 Differentiated sum](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\sum_{r=0}^{8}(-1)^rr^2\binom8r$ and $\displaystyle\sum_{r=0}^8r^2\binom8r$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

How can you write $r^2$ so that it fits to $r(r-1)$?

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $r^2=r(r-1)+r$, absorb twice and once.

> **Key idea.** $r^2=r(r-1)+r$ and $r(r-1)\binom nr=n(n-1)\binom{n-2}{r-2}$.

**Step 1.** Second: $56\cdot2^6+8\cdot2^7=3584+1024$.

**Step 2.** First: the same with alternating signs: $0+0$.

**✅ Answer.** $0$; $4608$

**🔍 Does it make sense?** $n(n+1)2^{n-2}=72\cdot64=4608$. ✓

**🩺 Where students slip.** Squaring the sum $\sum r\binom8r$.

</details>

---

<a id="a13"></a>
### A13 · Condition on the exponent

![A13 Condition on the exponent](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The coefficient of $x^7$ in $\left(ax^2+\dfrac1{bx}\right)^{11}$ equals the coefficient of $x^{-7}$ in $\left(ax-\dfrac1{bx^2}\right)^{11}$. What follows for $a$ and $b$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Write the exponent of $x$ for both brackets. Which $r$ belongs to each?

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Two coefficients, set equal, cancel.

> **Key idea.** Find $r$ in both.

**Step 1.** $22-3r=7$: $r=5$: $\binom{11}5\dfrac{a^6}{b^5}$.

**Step 2.** $11-3r=-7$: $r=6$: $\binom{11}6\dfrac{a^5}{b^6}$.

**✅ Answer.** $ab=1$

**🔍 Does it make sense?** $\binom{11}5=\binom{11}6$. ✓

**🩺 Where students slip.** Sign error: $(-1)^6=+1$.

</details>

---

<a id="a14"></a>
### A14 · Sum with powers of two

![A14 Sum with powers of two](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\binom{12}0+2\binom{12}1+2^2\binom{12}2+\dots+2^{12}\binom{12}{12}$, and with alternating signs.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Which number stands where usually $x$ stands?

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Read it as $(1+x)^{12}$ with $x=2$ and $x=-2$.

> **Key idea.** Read it backwards: which bracket was expanded?

**Step 1.** $(1+2)^{12}$ and $(1-2)^{12}$.

**✅ Answer.** $3^{12}=531441$; $1$

**🔍 Does it make sense?** $n=2$: $1+4+4=9$. ✓

**🩺 Where students slip.** Taking $2^{12}\cdot2^{12}$.

</details>

---

<a id="a15"></a>
### A15 · Digits at the end

![A15 Digits at the end](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the last three digits of $17^{256}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Only the last three digits count. Is there a power of $17$ near a multiple of $10$?

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $(290-1)^{128}$, three terms modulo $1000$.

> **Key idea.** $17^2=289=290-1$. So $17^{256}=(290-1)^{128}$.

**Step 1.** Modulo $1000$: $1-128\cdot290+\binom{128}2\cdot290^2$ (higher terms contain $1000$).

**Step 2.** $128\cdot290=37120$; $8128\cdot84100=683564800$.

**Step 3.** $1-120+800$.

**✅ Answer.** $681$

**🔍 Does it make sense?** Ends with $1$: $17^4$ ends with $1$. ✓

**🩺 Where students slip.** Stopping after the linear term.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
