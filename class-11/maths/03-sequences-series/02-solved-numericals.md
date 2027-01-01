# Sequences and Series — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $a$ is the first term, $d$ the common difference, $r$ the common ratio, $S_n$ the sum of the first $n$ terms.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) nth term of an AP · [B2](#b2) Which term? · [B3](#b3) Sum of an AP · [B4](#b4) nth term of a GP · [B5](#b5) Sum of a GP · [B6](#b6) Infinite GP · [B7](#b7) Arithmetic mean · [B8](#b8) Geometric mean · [B9](#b9) From sum to term · [B10](#b10) AP, GP or neither? · [B11](#b11) Three terms · [B12](#b12) Harmonic progression · [B13](#b13) Sum of squares · [B14](#b14) Sum of cubes · [B15](#b15) Means between two numbers

**🟡 Medium** — [M1](#m1) Two terms given · [M2](#m2) Largest sum · [M3](#m3) Equal sums · [M4](#m4) Three numbers in GP · [M5](#m5) Ratio of sums · [M6](#m6) Repeating decimal · [M7](#m7) Sum of nines · [M8](#m8) AM and GM · [M9](#m9) Telescoping · [M10](#m10) Sum of products · [M11](#m11) AGP · [M12](#m12) AP between three terms · [M13](#m13) Least value · [M14](#m14) Bouncing ball · [M15](#m15) Common terms

**🔴 Advanced** — [A1](#a1) Sum of the first terms equal · [A2](#a2) Ratio of sums to ratio of terms · [A3](#a3) Infinite AGP · [A4](#a4) Statements about means · [A5](#a5) Four numbers · [A6](#a6) Method of differences · [A7](#a7) Three in the denominator · [A8](#a8) Matching: sums · [A9](#a9) Greatest product · [A10](#a10) Logarithms in AP · [A11](#a11) Rows of odd numbers · [A12](#a12) Sum of odd places · [A13](#a13) Square of the sum · [A14](#a14) Triangles in triangles · [A15](#a15) AP inside a condition

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · nth term of an AP

![B1 nth term of an AP](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find the $20^{\text{th}}$ term of $5,8,11,\dots$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- $5,8,11$ → equal differences
- "$20$th term" → $19$ steps

**2. Which idea, and why?** **Stairs:** start + steps.

📖 **Not clear yet? Read:** [Lesson 1: Stairs with equal steps](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $a=5$, $d=3$.

**Step 2.** $a_{20}=5+19\cdot3$.

**✅ Answer.** $62$

**🔍 Does it make sense?** $a_{10}=32$, ten more steps: $+30$. ✓

**🩺 Where students slip.** $20$ steps: $65$.

</details>

---

<a id="b2"></a>
### B2 · Which term?

![B2 Which term?](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Which term of $4,9,14,\dots$ is $249$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "which term" → $n$ is unknown

**2. Which idea, and why?** $a_n=a+(n-1)d$.

📖 **Not clear yet? Read:** [Lesson 1: Stairs with equal steps](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $4+(n-1)5=249$.

**Step 2.** $n-1=49$.

**✅ Answer.** The $50^{\text{th}}$

**🔍 Does it make sense?** $4+49\cdot5=249$. ✓

</details>

---

<a id="b3"></a>
### B3 · Sum of an AP

![B3 Sum of an AP](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find $1+4+7+\dots+58$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- first and last are known → count the terms first

**2. Which idea, and why?** **Gauss:** pairs with the same sum.

📖 **Not clear yet? Read:** [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** Number of terms: $1+(n-1)3=58$, $n=20$.

**Step 2.** $S=\dfrac n2(\text{first}+\text{last})=10\cdot59$.

**✅ Answer.** $590$

**🔍 Does it make sense?** Mean $29.5$ times $20$. ✓

</details>

---

<a id="b4"></a>
### B4 · nth term of a GP

![B4 nth term of a GP](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find the $8^{\text{th}}$ term of $3,6,12,\dots$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- equal factors → GP

**2. Which idea, and why?** $a_n=ar^{n-1}$.

📖 **Not clear yet? Read:** [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $a=3$, $r=2$.

**Step 2.** $a_8=3\cdot2^7$.

**✅ Answer.** $384$

**🔍 Does it make sense?** $a_4=24$, four more steps: $\cdot16=384$. ✓

**🩺 Where students slip.** $2^8$.

</details>

---

<a id="b5"></a>
### B5 · Sum of a GP

![B5 Sum of a GP](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find $2+6+18+\dots$ ($6$ terms).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- GP with $6$ terms → sum formula

**2. Which idea, and why?** $S_n=\dfrac{a(r^n-1)}{r-1}$.

📖 **Not clear yet? Read:** [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $S_6=\dfrac{2(3^6-1)}{3-1}=3^6-1$.

**✅ Answer.** $728$

**🔍 Does it make sense?** $2+6+18+54+162+486=728$. ✓

</details>

---

<a id="b6"></a>
### B6 · Infinite GP

![B6 Infinite GP](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find $1+\dfrac13+\dfrac19+\dots$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "…" without end → infinite GP

**2. Which idea, and why?** $|r|\lt1$: the rest becomes zero.

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $|r|=\frac13<1$, so the sum exists.

**Step 2.** $S=\dfrac1{1-\frac13}$.

**✅ Answer.** $\dfrac32$

**🔍 Does it make sense?** $1+0.333+0.111+0.037=1.48$. ✓

</details>

---

<a id="b7"></a>
### B7 · Arithmetic mean

![B7 Arithmetic mean](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$x$ is the arithmetic mean of $7$ and $19$. Find $x$ and check that $7,x,19$ is an AP.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "arithmetic mean" → half the sum

**2. Which idea, and why?** It lies in the middle.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $x=\dfrac{7+19}2$.

**Step 2.** Differences $6$ and $6$.

**✅ Answer.** $13$

**🔍 Does it make sense?** $2\cdot13=7+19$. ✓

</details>

---

<a id="b8"></a>
### B8 · Geometric mean

![B8 Geometric mean](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find the (positive) geometric mean of $4$ and $25$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "geometric mean" → root of the product

**2. Which idea, and why?** $4,G,25$ is a GP.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\sqrt{4\cdot25}$.

**✅ Answer.** $10$

**🔍 Does it make sense?** Ratios $2.5$ and $2.5$. ✓

</details>

---

<a id="b9"></a>
### B9 · From sum to term

![B9 From sum to term](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

$S_n=3n^2+2n$. Find $a_1$, $a_2$ and $a_n$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $S_n$ given → difference of two sums

**2. Which idea, and why?** **Sum to $n$ minus sum to $n-1$** leaves the last term.

📖 **Not clear yet? Read:** [Lesson 3: From the sum back to the term](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $a_1=S_1=5$, $a_2=S_2-S_1=16-5$.

**Step 2.** $a_n=S_n-S_{n-1}=6n-1$.

**✅ Answer.** $5$, $11$, $6n-1$

**🔍 Does it make sense?** $n=1$: $5$. $n=2$: $11$. ✓

</details>

---

<a id="b10"></a>
### B10 · AP, GP or neither?

![B10 AP, GP or neither?](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

(i) $2,5,8,11$ (ii) $16,-8,4,-2$ (iii) $1,4,9,16$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "AP, GP or neither" → differences, then ratios

**2. Which idea, and why?** **All** must be equal.

📖 **Not clear yet? Read:** [Lesson 3: From the sum back to the term](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** (i) difference $3$. (ii) ratio $-\frac12$.

**Step 2.** (iii) differences $3,5,7$; ratios $4,\frac94$.

**✅ Answer.** (i) AP (ii) GP (iii) neither

**🔍 Does it make sense?** (iii) are the square numbers. ✓

</details>

---

<a id="b11"></a>
### B11 · Three terms

![B11 Three terms](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Three numbers in AP have the sum $24$ and the product $440$. Find them.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "three numbers in AP" → $a-d,a,a+d$

**2. Which idea, and why?** **The sum** gives the middle at once.

📖 **Not clear yet? Read:** [Lesson 4: Choose the unknowns cleverly](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** Take $a-d,a,a+d$: $3a=24$, $a=8$.

**Step 2.** $8(64-d^2)=440$, $d^2=9$.

**✅ Answer.** $5,8,11$ (or backwards)

**🔍 Does it make sense?** $5\cdot8\cdot11=440$. ✓

</details>

---

<a id="b12"></a>
### B12 · Harmonic progression

![B12 Harmonic progression](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find the $5^{\text{th}}$ term of the HP $\dfrac12,\dfrac15,\dfrac18,\dots$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "HP" → reciprocals

**2. Which idea, and why?** **Turned over** it is an AP.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** The reciprocals $2,5,8,\dots$ form an AP: $2+4\cdot3=14$.

**✅ Answer.** $\dfrac1{14}$

**🔍 Does it make sense?** $14$ is the fifth: $2,5,8,11,14$. ✓

</details>

---

<a id="b13"></a>
### B13 · Sum of squares

![B13 Sum of squares](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Find $1^2+2^2+\dots+10^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- sum of squares → formula

**2. Which idea, and why?** $\dfrac{n(n+1)(2n+1)}6$.

📖 **Not clear yet? Read:** [Lesson 8: Sums of squares and cubes](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\dfrac{n(n+1)(2n+1)}6=\dfrac{10\cdot11\cdot21}6$.

**✅ Answer.** $385$

**🔍 Does it make sense?** $n=2$: $\dfrac{2\cdot3\cdot5}6=5=1+4$. ✓

</details>

---

<a id="b14"></a>
### B14 · Sum of cubes

![B14 Sum of cubes](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find $1^3+2^3+\dots+10^3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- sum of cubes → square of $1+2+\dots+n$

**2. Which idea, and why?** $\left(\dfrac{n(n+1)}2\right)^2$.

📖 **Not clear yet? Read:** [Lesson 8: Sums of squares and cubes](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\left(\dfrac{n(n+1)}2\right)^2=55^2$.

**✅ Answer.** $3025$

**🔍 Does it make sense?** $n=2$: $3^2=9=1+8$. ✓

</details>

---

<a id="b15"></a>
### B15 · Means between two numbers

![B15 Means between two numbers](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Put three arithmetic means between $3$ and $19$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "three means between" → $5$ terms, $4$ steps

**2. Which idea, and why?** $n$ means: $n+1$ steps.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Five terms: $3+4d=19$, $d=4$.

**✅ Answer.** $7,11,15$

**🔍 Does it make sense?** $15+4=19$. ✓

**🩺 Where students slip.** Dividing by $3$.

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two terms given

![M1 Two terms given](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

In an AP $a_7=25$ and $a_{15}=57$. Find $a$, $d$ and $S_{20}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- two terms of an AP → their difference

**2. Which idea, and why?** From the $7$th to the $15$th: $8$ steps.

**3. My strategy.** $d$, back to $a$, then the sum.

📖 **Not clear yet? Read:** [Lesson 1: Stairs with equal steps](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** The difference of two terms is a multiple of $d$.

**Step 1.** $d=\dfrac{32}8=4$.

**Step 2.** $a=25-6\cdot4=1$.

**Step 3.** $S_{20}=10(2\cdot1+19\cdot4)=780$.

**✅ Answer.** $a=1$, $d=4$, $S_{20}=780$

**🔍 Does it make sense?** $a_{15}=1+56=57$. ✓

**🩺 Where students slip.** Using $7d$ for the $7^{\text{th}}$ term. It is $6d$.

</details>

---

<a id="m2"></a>
### M2 · Largest sum

![M2 Largest sum](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

The AP $40,37,34,\dots$: how many terms give the largest sum, and how large is it?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- falling AP, "largest sum" → stop before the terms get negative

**2. Which idea, and why?** **A negative term** makes the sum smaller.

**3. My strategy.** Last positive term, then the sum.

📖 **Not clear yet? Read:** [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Add as long as the terms are positive.

**Step 1.** $40-3(n-1)\ge0\Rightarrow n\le14.3$.

**Step 2.** $a_{14}=1$, $S_{14}=7(40+1)$.

**✅ Answer.** $14$ terms, $287$

**🔍 Does it make sense?** $a_{15}=-2$. ✓

**🩺 Where students slip.** Going on with negative terms.

</details>

---

<a id="m3"></a>
### M3 · Equal sums

![M3 Equal sums](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

In an AP $S_{10}=S_{20}$. Find $S_{30}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- two sums are equal → $S_n=An^2+Bn$

**2. Which idea, and why?** **A parabola through $0$:** symmetric.

**3. My strategy.** Write both, find $B$, put $30$.

📖 **Not clear yet? Read:** [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $S_n=An^2+Bn$ is a quadratic in $n$ without constant term.

**Step 1.** $100A+10B=400A+20B\Rightarrow B=-30A$.

**Step 2.** $S_{30}=900A-900A$.

**✅ Answer.** $0$

**🔍 Does it make sense?** The axis lies at $n=15$: $S_0=S_{30}=0$. ✓

**🩺 Where students slip.** Assuming that all terms from $11$ to $20$ are $0$. Only their sum is $0$.

</details>

---

<a id="m4"></a>
### M4 · Three numbers in GP

![M4 Three numbers in GP](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Three numbers in GP have the product $216$ and the sum $19$. Find them.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "GP" with product → $\dfrac ar,a,ar$

**2. Which idea, and why?** $r$ cancels in the product.

**3. My strategy.** $a$ from the product, $r$ from the sum.

📖 **Not clear yet? Read:** [Lesson 4: Choose the unknowns cleverly](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Take $\dfrac ar,a,ar$: the product is $a^3$.

**Step 1.** $a=6$.

**Step 2.** $\dfrac6r+6r=13\Rightarrow6r^2-13r+6=0$.

**Step 3.** $r=\dfrac32$ or $\dfrac23$.

**✅ Answer.** $4,6,9$ (or backwards)

**🔍 Does it make sense?** $4+6+9=19$. ✓

**🩺 Where students slip.** Taking $a,ar,ar^2$. It works, but the calculation is longer.

</details>

---

<a id="m5"></a>
### M5 · Ratio of sums

![M5 Ratio of sums](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

In a GP $S_6=9S_3$. Find $r$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $S_6$ and $S_3$ → split six terms into two threes

**2. Which idea, and why?** Terms $4$ to $6$ are $r^3$ times terms $1$ to $3$.

**3. My strategy.** Divide by $S_3$.

📖 **Not clear yet? Read:** [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $S_6=S_3+r^3S_3$.

**Step 1.** $S_6=S_3(1+r^3)$.

**Step 2.** $r^3=8$: $r=2$.

**✅ Answer.** $r=2$

**🔍 Does it make sense?** $1,2,4$: $7$; $63=9\cdot7$. ✓

**🩺 Where students slip.** Forgetting that the second three terms are $r^3$ times the first three.

</details>

---

<a id="m6"></a>
### M6 · Repeating decimal

![M6 Repeating decimal](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Write $0.2\overline{36}$ (that is $0.2363636\dots$) as a fraction.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- block $36$ repeats, $2$ does not → separate the $2$

**2. Which idea, and why?** **Infinite GP** with $r=\dfrac1{100}$.

**3. My strategy.** $0.2$ + GP.

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** An infinite GP starts after the first digit.

**Step 1.** $\dfrac2{10}+\dfrac{36}{1000}\left(1+\dfrac1{100}+\cdots\right)=\dfrac15+\dfrac{36}{990}$.

**Step 2.** $=\dfrac15+\dfrac2{55}$.

**✅ Answer.** $\dfrac{13}{55}$

**🔍 Does it make sense?** $13:55=0.23636$. ✓

**🩺 Where students slip.** Treating the $2$ as part of the repeating block.

</details>

---

<a id="m7"></a>
### M7 · Sum of nines

![M7 Sum of nines](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find $9+99+999+\dots$ to $n$ terms.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- $9,99,999$ → one less than powers of ten

**2. Which idea, and why?** **Split** each term into two simple ones.

**3. My strategy.** GP of tens − number of terms.

📖 **Not clear yet? Read:** [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $9=10-1$, $99=10^2-1$, …

**Step 1.** $(10+10^2+\dots+10^n)-n$.

**✅ Answer.** $\dfrac{10(10^n-1)}9-n$

**🔍 Does it make sense?** $n=2$: $110-2=108=9+99$. ✓

**🩺 Where students slip.** Looking for a common ratio. It is not a GP.

</details>

---

<a id="m8"></a>
### M8 · AM and GM

![M8 AM and GM](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Two positive numbers have AM $10$ and GM $8$. Find the numbers and their HM.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- AM and GM → sum and product

**2. Which idea, and why?** **Numbers from sum and product:** quadratic.

**3. My strategy.** $x^2-20x+64=0$, then HM.

📖 **Not clear yet? Read:** [Lesson 12: Greatest and least with AM and GM](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Sum $20$, product $64$. And $\text{GM}^2=\text{AM}\cdot\text{HM}$.

**Step 1.** $x^2-20x+64=0$: $16$ and $4$.

**Step 2.** $\text{HM}=\dfrac{64}{10}$.

**✅ Answer.** $16$, $4$; HM $6.4$

**🔍 Does it make sense?** $\dfrac{2\cdot64}{20}=6.4$. ✓

**🩺 Where students slip.** Taking the sum as $10$.

</details>

---

<a id="m9"></a>
### M9 · Telescoping

![M9 Telescoping](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find $\dfrac1{1\cdot2}+\dfrac1{2\cdot3}+\dots+\dfrac1{99\cdot100}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $\dfrac1{k(k+1)}$ → difference of two fractions

**2. Which idea, and why?** **Telescope:** the middle cancels.

**3. My strategy.** Split, write the first two and the last, cancel.

📖 **Not clear yet? Read:** [Lesson 9: The telescope](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$. Neighbours cancel.

**Step 1.** Only the first and the last part remain: $1-\dfrac1{100}$.

**✅ Answer.** $\dfrac{99}{100}$

**🔍 Does it make sense?** Two terms: $\dfrac12+\dfrac16=\dfrac23$. ✓

**🩺 Where students slip.** Losing the sign of the last part.

</details>

---

<a id="m10"></a>
### M10 · Sum of products

![M10 Sum of products](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Find $1\cdot2+2\cdot3+3\cdot4+\dots+n(n+1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- products of neighbours → $k^2+k$

**2. Which idea, and why?** **Known sums.**

**3. My strategy.** Split, add, factor out.

📖 **Not clear yet? Read:** [Lesson 8: Sums of squares and cubes](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $k(k+1)=k^2+k$.

**Step 1.** $\dfrac{n(n+1)(2n+1)}6+\dfrac{n(n+1)}2$.

**Step 2.** Take out $\dfrac{n(n+1)}6$: $(2n+1)+3$.

**✅ Answer.** $\dfrac{n(n+1)(n+2)}3$

**🔍 Does it make sense?** $n=2$: $2+6=8=\dfrac{24}3$. ✓

**🩺 Where students slip.** Not testing the result with $n=1$: $\dfrac{1\cdot2\cdot3}3=2$.

</details>

---

<a id="m11"></a>
### M11 · AGP

![M11 AGP](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Find $S=1+2\cdot2+3\cdot2^2+4\cdot2^3+\dots+10\cdot2^9$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $1,2,3$ times powers of $2$ → AGP

**2. Which idea, and why?** **Shift and subtract:** an ordinary GP remains.

**3. My strategy.** $S-2S$, GP of ten terms, last term.

📖 **Not clear yet? Read:** [Lesson 11: AP times GP](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Multiply by the ratio, write it one place to the right, subtract.

**Step 1.** $S-2S=1+2+2^2+\dots+2^9-10\cdot2^{10}$.

**Step 2.** $-S=1023-10240$.

**✅ Answer.** $9217$

**🔍 Does it make sense?** $n=2$: $1+4=5$: $(n-1)2^n+1=5$. ✓

**🩺 Where students slip.** Forgetting the last term $-10\cdot2^{10}$.

</details>

---

<a id="m12"></a>
### M12 · AP between three terms

![M12 AP between three terms](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$a,b,c$ are in AP and $a^2,b^2,c^2$ too. What follows?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "AP" twice → $2b=a+c$, $2b^2=a^2+c^2$

**2. Which idea, and why?** **Two equations** for the same $b$.

**3. My strategy.** Square the first, compare with the second.

📖 **Not clear yet? Read:** [Lesson 4: Choose the unknowns cleverly](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Write both conditions with $b=\dfrac{a+c}2$.

**Step 1.** $2b^2=a^2+c^2$ and $4b^2=a^2+2ac+c^2$.

**Step 2.** $2(a^2+c^2)=a^2+2ac+c^2\Rightarrow(a-c)^2=0$.

**✅ Answer.** $a=b=c$

**🔍 Does it make sense?** $1,2,3$: $1,4,9$ is no AP. ✓

**🩺 Where students slip.** Trying only one example.

</details>

---

<a id="m13"></a>
### M13 · Least value

![M13 Least value](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$x,y>0$ and $xy=36$. Find the least value of $x+4y$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- $xy$ fixed, "least" of a sum → AM $\ge$ GM

**2. Which idea, and why?** The two parts $x$ and $4y$ have the fixed product $144$.

**3. My strategy.** Bound, then equality.

📖 **Not clear yet? Read:** [Lesson 12: Greatest and least with AM and GM](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** AM $\ge$ GM for the two numbers $x$ and $4y$: their product is fixed.

**Step 1.** $x+4y\ge2\sqrt{4xy}=2\cdot12$.

**Step 2.** Equality for $x=4y$: $x=12$, $y=3$.

**✅ Answer.** $24$

**🔍 Does it make sense?** $x=y=6$: $30\gt24$. ✓

**🩺 Where students slip.** Using $x+y\ge2\sqrt{xy}$ and forgetting the $4$.

</details>

---

<a id="m14"></a>
### M14 · Bouncing ball

![M14 Bouncing ball](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A ball falls from $10$ m and rises each time to $\dfrac35$ of the last height. What total distance does it travel?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "rises to $\dfrac35$", again and again → infinite GP

**2. Which idea, and why?** **Up and down:** each height twice, except the first.

**3. My strategy.** $10+2\times$ sum.

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Down once from $10$ m. After that each height counts **twice**.

**Step 1.** $10+2(6+3.6+\cdots)=10+2\cdot\dfrac6{1-0.6}$.

**✅ Answer.** $40$ m

**🔍 Does it make sense?** After two jumps: $10+12+7.2=29.2\lt40$. ✓

**🩺 Where students slip.** Counting every height only once ($25$ m).

</details>

---

<a id="m15"></a>
### M15 · Common terms

![M15 Common terms](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

How many common terms have $3,7,11,\dots,407$ and $2,9,16,\dots,709$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "common terms" of two APs → again an AP

**2. Which idea, and why?** **Common step:** LCM.

**3. My strategy.** First common number, step $28$, smaller end.

📖 **Not clear yet? Read:** [Lesson 1: Stairs with equal steps](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** The common terms form an AP with the difference LCM $(4,7)=28$.

**Step 1.** First common term: $23$.

**Step 2.** $23+28(n-1)\le407\Rightarrow n-1\le13.7$.

**✅ Answer.** $14$

**🔍 Does it make sense?** Last: $23+364=387\le407$. ✓

**🩺 Where students slip.** Taking $709$ as the limit. The smaller last term counts.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Sum of the first terms equal

![A1 Sum of the first terms equal](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* In an AP $S_p=q$ and $S_q=p$ with $p\ne q$. Find $S_{p+q}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two sums have exchanged values. What is the sum with both numbers together?

**2. What do the words tell me?**

- sums at $p$ and $q$ → $S_n=An^2+Bn$

**3. What do I want, and what is my plan?**

- I want: $S_{p+q}$.
- **My strategy:** Subtract, divide by $p-q$, recognise the bracket.

**4. Which idea, and why?** **No $a$ and $d$** are needed.

📖 **Not clear yet? Read:** [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $S_n=An^2+Bn$. Subtract the two conditions.

**Step 1.** $A(p^2-q^2)+B(p-q)=q-p\Rightarrow A(p+q)+B=-1$.

**Step 2.** $S_{p+q}=(p+q)\bigl(A(p+q)+B\bigr)$.

**✅ Answer.** $-(p+q)$

**🔍 Does it make sense?** $p=1$, $q=2$: $S_1=2$, $S_2=1$: terms $2,-1,-4$: $S_3=-3$. ✓

**🩺 Where students slip.** Writing out $a$ and $d$. It works, but takes a page.

</details>

---

<a id="a2"></a>
### A2 · Ratio of sums to ratio of terms

![A2 Ratio of sums to ratio of terms](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The sums of $n$ terms of two APs are in the ratio $(7n+1):(4n+27)$. Find the ratio of their $11^{\text{th}}$ terms.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** We know the ratio of sums and want the ratio of single terms.

**2. What do the words tell me?**

- "$11$th terms" → middle of $21$ terms

**3. What do I want, and what is my plan?**

- I want: The ratio.
- **My strategy:** $a_m=\dfrac{S_{2m-1}}{2m-1}$; put $n=21$.

**4. Which idea, and why?** **The mean of an AP** is its middle term.

📖 **Not clear yet? Read:** [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** The $m^{\text{th}}$ term is the middle term of $2m-1$ terms: $S_{2m-1}=(2m-1)a_m$.

**Step 1.** $7\cdot21+1=148$, $4\cdot21+27=111$.

**Step 2.** $\dfrac{148}{111}=\dfrac43$.

**✅ Answer.** $4:3$

**🔍 Does it make sense?** $148=4\cdot37$, $111=3\cdot37$. ✓

**🩺 Where students slip.** Putting $n=11$.

</details>

---

<a id="a3"></a>
### A3 · Infinite AGP

![A3 Infinite AGP](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $1+\dfrac45+\dfrac7{25}+\dfrac{10}{125}+\cdots$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Numbers of an AP over powers of five, without end.

**2. What do the words tell me?**

- $1,4,7,10$ and $1,5,25$ → AGP

**3. What do I want, and what is my plan?**

- I want: The sum.
- **My strategy:** $S-\dfrac S5$, then an infinite GP.

**4. Which idea, and why?** **After subtracting** all numerators are $3$.

📖 **Not clear yet? Read:** [Lesson 11: AP times GP](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Numerators AP ($d=3$), denominators GP ($r=\frac15$).

**Step 1.** $S-\dfrac S5=1+\dfrac35+\dfrac3{25}+\cdots=1+\dfrac{3/5}{4/5}$.

**Step 2.** $\dfrac45S=\dfrac74$.

**✅ Answer.** $\dfrac{35}{16}$

**🔍 Does it make sense?** $1+0.8+0.28+0.08+0.02=2.18$; $\dfrac{35}{16}=2.19$. ✓

**🩺 Where students slip.** Shifting by the wrong place before subtracting.

</details>

---

<a id="a4"></a>
### A4 · Statements about means

![A4 Statements about means](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $a,b$ are positive and different, $A,G,H$ their means. Which are true?<br>(A) $A>G>H$<br>(B) $G^2=AH$<br>(C) $A,G,H$ are in GP<br>(D) $A+H=2G$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Three means of two numbers, four statements.

**2. What do the words tell me?**

- "positive and different" → strict signs

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Write the formulas, multiply, compare.

**4. Which idea, and why?** $AH=ab=G^2$.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $A=\dfrac{a+b}2$, $G=\sqrt{ab}$, $H=\dfrac{2ab}{a+b}$.

**Step 1.** **(A) true.** $A-G=\dfrac{(\sqrt a-\sqrt b)^2}2>0$, and $H=\dfrac{G^2}A<G$.

**Step 2.** **(B) true.** $AH=ab$.

**Step 3.** **(C) true.** The same as (B).

**Step 4.** **(D) false.** $A+H>2\sqrt{AH}=2G$.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $2,8$: $5,4,3.2$: $8.2\gt8$. ✓

**🩺 Where students slip.** Mixing up 'GP' and 'AP' for $A,G,H$.

</details>

---

<a id="a5"></a>
### A5 · Four numbers

![A5 Four numbers](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Four numbers: the first three are in GP, the last three in AP with difference $6$. The first equals the last. Find them.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Four numbers with two rules that overlap.

**2. What do the words tell me?**

- "AP with difference $6$" → name these three first

**3. What do I want, and what is my plan?**

- I want: All four.
- **My strategy:** $x-6,x,x+6$; the first number is $x+6$.

**4. Which idea, and why?** **Choose unknowns** so that one condition is already fulfilled.

📖 **Not clear yet? Read:** [Lesson 4: Choose the unknowns cleverly](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Start with the AP part: $x-6$, $x$, $x+6$. The first is $x+6$.

**Step 1.** $(x+6),(x-6),x$ in GP: $(x-6)^2=x(x+6)$.

**Step 2.** $-12x+36=6x$, $x=2$.

**✅ Answer.** $8,-4,2,8$

**🔍 Does it make sense?** Ratios: $-\dfrac12$, $-\dfrac12$. ✓

**🩺 Where students slip.** Forgetting that a GP may have a negative ratio.

</details>

---

<a id="a6"></a>
### A6 · Method of differences

![A6 Method of differences](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the $n^{\text{th}}$ term and the sum of $n$ terms of $3,7,13,21,31,\dots$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** The steps grow evenly: $4,6,8,10$.

**2. What do the words tell me?**

- differences in AP → $a_n$ quadratic

**3. What do I want, and what is my plan?**

- I want: $a_n$ and $S_n$.
- **My strategy:** First term + $n-1$ differences; then known sums.

**4. Which idea, and why?** **Method of differences.**

📖 **Not clear yet? Read:** [Lesson 10: Look at the differences](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** The differences $4,6,8,10$ form an AP, so $a_n$ is quadratic in $n$.

**Step 1.** $a_n=3+(4+6+\dots+2n)=n^2+n+1$.

**Step 2.** $S_n=\sum n^2+\sum n+n=\dfrac{n(n+1)(n+2)}3+n$.

**✅ Answer.** $a_n=n^2+n+1$; $S_n=\dfrac{n(n^2+3n+5)}3$

**🔍 Does it make sense?** $n=3$: $20+3=23=3+7+13$. ✓

**🩺 Where students slip.** Adding $n$ differences instead of $n-1$.

</details>

---

<a id="a7"></a>
### A7 · Three in the denominator

![A7 Three in the denominator](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\sum_{k=1}^{\infty}\dfrac1{k(k+1)(k+2)}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Three neighbours stand in each denominator. Still it telescopes.

**2. What do the words tell me?**

- $k(k+1)(k+2)$ → difference of two products

**3. What do I want, and what is my plan?**

- I want: The infinite sum.
- **My strategy:** Show the splitting with factor $\dfrac12$, cancel.

**4. Which idea, and why?** $\dfrac{(k+2)-k}{k(k+1)(k+2)}$.

📖 **Not clear yet? Read:** [Lesson 9: The telescope](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $\dfrac1{k(k+1)}-\dfrac1{(k+1)(k+2)}=\dfrac2{k(k+1)(k+2)}$.

**Step 1.** $\dfrac12\left[\dfrac1{k(k+1)}-\dfrac1{(k+1)(k+2)}\right]$.

**Step 2.** Only the first part stays: $\dfrac12\cdot\dfrac12=\dfrac14$.

**✅ Answer.** $\dfrac14$

**🔍 Does it make sense?** $\dfrac16+\dfrac1{24}+\dfrac1{60}=0.225$. ✓

**🩺 Where students slip.** Forgetting the factor $\frac12$.

</details>

---

<a id="a8"></a>
### A8 · Matching: sums

![A8 Matching: sums](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match each infinite sum with its value.

| Sum | Value |
|---|---|
| (P) $1-\frac12+\frac14-\cdots$ | (1) $\frac34$ |
| (Q) $\frac1{1\cdot3}+\frac1{3\cdot5}+\cdots$ | (2) $\frac23$ |
| (R) $\frac1{1\cdot3}+\frac1{2\cdot4}+\cdots$ | (3) $4$ |
| (S) $1+\frac22+\frac34+\frac48+\cdots$ | (4) $\frac12$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Four endless sums, three methods.

**2. What do the words tell me?**

- alternating, products, $n$ over $2^{n-1}$ → GP, telescope, AGP

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Name the type first.

**4. Which idea, and why?** **The type decides the tool.**

📖 **Not clear yet? Read:** [Lesson 8: Sums of squares and cubes](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** P: GP. Q, R: telescoping. S: AGP.

**Step 1.** P: $\dfrac1{1+1/2}$. Q: $\dfrac12\left(1-\dfrac13+\dfrac13-\cdots\right)$.

**Step 2.** R: $\dfrac12\left(1+\dfrac12\right)$, two parts remain. S: $\dfrac1{(1-1/2)^2}$.

**✅ Answer.** P→2, Q→4, R→1, S→3

**🔍 Does it make sense?** Q: $0.333+0.067+0.029=0.43$, grows to $0.5$. ✓

**🩺 Where students slip.** In R keeping only one part at the start.

</details>

---

<a id="a9"></a>
### A9 · Greatest product

![A9 Greatest product](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $x,y,z>0$ and $x+y+z=18$. Find the greatest value of $x\thinspace y^2z^3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A fixed amount is shared, and the third part counts with power three.

**2. What do the words tell me?**

- powers $1,2,3$ → split the sum into $6$ parts

**3. What do I want, and what is my plan?**

- I want: The greatest product.
- **My strategy:** $x,\dfrac y2,\dfrac y2,\dfrac z3,\dfrac z3,\dfrac z3$; equality.

**4. Which idea, and why?** **AM $\ge$ GM** for equal parts.

📖 **Not clear yet? Read:** [Lesson 12: Greatest and least with AM and GM](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Split the sum into $6$ parts: $x$, $\frac y2,\frac y2$, $\frac z3,\frac z3,\frac z3$.

**Step 1.** AM $=3\ge\left(x\cdot\dfrac{y^2}4\cdot\dfrac{z^3}{27}\right)^{1/6}$.

**Step 2.** $xy^2z^3\le3^6\cdot108$. Equality: $x=3$, $y=6$, $z=9$.

**✅ Answer.** $78732$

**🔍 Does it make sense?** $3\cdot36\cdot729=78732$. ✓

**🩺 Where students slip.** Taking $x=y=z=6$. That gives only $46656$.

</details>

---

<a id="a10"></a>
### A10 · Logarithms in AP

![A10 Logarithms in AP](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\log_32$, $\log_3(2^x-5)$ and $\log_3\left(2^x-\frac72\right)$ are in AP. Find $x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Three logarithms with equal steps.

**2. What do the words tell me?**

- "logarithms in AP" → numbers in GP
- logarithm → numbers must be positive

**3. What do I want, and what is my plan?**

- I want: $x$.
- **My strategy:** $b^2=ac$ with $t=2^x$; check.

**4. Which idea, and why?** $2\log b=\log a+\log c$.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Logarithms in AP means the numbers are in GP.

**Step 1.** $(2^x-5)^2=2\left(2^x-\dfrac72\right)$. With $t=2^x$: $t^2-12t+32=0$.

**Step 2.** $t=8$ or $4$. $t=4$ gives $\log_3(-1)$: not allowed.

**✅ Answer.** $x=3$

**🔍 Does it make sense?** $2,3,4.5$: ratio $1.5$. ✓

**🩺 Where students slip.** Keeping $x=2$ without checking.

</details>

---

<a id="a11"></a>
### A11 · Rows of odd numbers

![A11 Rows of odd numbers](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Write the odd numbers in groups: $(1),(3,5),(7,9,11),\dots$ Find the sum of the numbers in the $n^{\text{th}}$ group.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

How many numbers stand in the first $n-1$ groups together? And what is the mean of group $n$?

📖 **Not clear yet? Read:** [Lesson 8: Sums of squares and cubes](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** First number of the group, last number, mean × $n$.

> **Key idea.** How many numbers are in the groups before?

**Step 1.** Before: $\dfrac{n(n-1)}2$ numbers. First number of group $n$: $n(n-1)+1$.

**Step 2.** Group $n$: $n$ terms, last $n(n-1)+2n-1=n^2+n-1$. The mean is $n^2$.

**✅ Answer.** $n^3$

**🔍 Does it make sense?** $1$, $8$, $27$. ✓

**🩺 Where students slip.** Starting group $n$ at the number $2n-1$.

</details>

---

<a id="a12"></a>
### A12 · Sum of odd places

![A12 Sum of odd places](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A GP with an even number of terms has the total sum $5$ times the sum of the terms in odd places. Find $r$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Compare the first term with the second, the third with the fourth. What is the factor?

📖 **Not clear yet? Read:** [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Even places $=r\times$ odd places.

> **Key idea.** The even places are $r$ times the odd places.

**Step 1.** $O(1+r)=5O$.

**Step 2.** $r=4$.

**✅ Answer.** $r=4$

**🔍 Does it make sense?** $1,4$: $5=5\cdot1$. ✓

**🩺 Where students slip.** Taking $r=5$.

</details>

---

<a id="a13"></a>
### A13 · Square of the sum

![A13 Square of the sum](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* An infinite GP has the sum $3$. The squares of its terms have the sum $\dfrac92$. Find $a$ and $r$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

What kind of sequence are the squares of a GP? Write both sums.

📖 **Not clear yet? Read:** [Lesson 8: Sums of squares and cubes](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Divide the second sum by the square of the first.

> **Key idea.** The squares form a GP with $a^2$ and $r^2$.

**Step 1.** $\dfrac a{1-r}=3$, $\dfrac{a^2}{1-r^2}=\dfrac92$.

**Step 2.** $\dfrac{9(1-r)^2}{(1-r)(1+r)}=\dfrac92\Rightarrow2(1-r)=1+r$.

**✅ Answer.** $r=\dfrac13$, $a=2$

**🔍 Does it make sense?** $\dfrac4{1-1/9}=\dfrac92$. ✓

**🩺 Where students slip.** Squaring the sum: $9\ne\frac92$.

</details>

---

<a id="a14"></a>
### A14 · Triangles in triangles

![A14 Triangles in triangles](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The midpoints of the sides of an equilateral triangle with side $8$ cm are joined, again and again without end (figure). Find the sum of all perimeters and of all areas. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

How does a side change from one triangle to the next? And the area?

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Two infinite GPs with ratios $\dfrac12$ and $\dfrac14$.

> **Key idea.** Each side is half of the one before. What happens to the area?

**Step 1.** Perimeters $24,12,6,\dots$: $\dfrac{24}{1-1/2}$.

**Step 2.** Areas $16\sqrt3,4\sqrt3,\dots$, ratio $\dfrac14$: $\dfrac{16\sqrt3}{3/4}$.

**✅ Answer.** $48$ cm; $\dfrac{64\sqrt3}3\ \mathrm{cm^2}$

**🔍 Does it make sense?** Four small triangles fill the large one. ✓

**🩺 Where students slip.** Using the ratio $\frac12$ for the areas.

</details>

---

<a id="a15"></a>
### A15 · AP inside a condition

![A15 AP inside a condition](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $a_1,a_2,\dots$ is an AP of positive terms with $a_1=1$ and $\displaystyle\sum_{k=1}^{10}\dfrac1{a_ka_{k+1}}=\dfrac{10}{31}$. Find $d$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Each denominator is a product of neighbours. How can you split such a fraction?

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Telescope with $\dfrac1d$, then $a_{11}$.

> **Key idea.** $\dfrac1{a_ka_{k+1}}=\dfrac1d\left(\dfrac1{a_k}-\dfrac1{a_{k+1}}\right)$.

**Step 1.** Sum $=\dfrac1d\left(\dfrac1{a_1}-\dfrac1{a_{11}}\right)=\dfrac{10}{a_1a_{11}}$.

**Step 2.** $a_{11}=31=1+10d$.

**✅ Answer.** $d=3$

**🔍 Does it make sense?** $\dfrac1{1\cdot4}+\dfrac1{4\cdot7}=\dfrac27=\dfrac2{a_1a_3}$. ✓

**🩺 Where students slip.** Forgetting that the sum ends at $a_{11}$, not $a_{10}$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
