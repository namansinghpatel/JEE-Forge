# Binomial Theorem — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Catch the square · [JM2](#jm2) Whole numbers among the roots · [JM3](#jm3) Only the rational part · [JM4](#jm4) Two middles are equal · [JM5](#jm5) The last two digits · [JM6](#jm6) A remainder with 23 · [JM7](#jm7) Pascal three times · [JM8](#jm8) Half of a row, divided · [JM9](#jm9) Two brackets, two hints · [JM10](#jm10) Three in equal steps

**🟥 JEE Advanced** — [JA1](#ja1) Three expansions together · [JA2](#ja2) Ratio of three neighbours · [JA3](#ja3) Eleven from three brackets · [JA4](#ja4) Nine as a sum of different numbers · [JA5](#ja5) A hockey stick with a last step · [JA6](#ja6) Squares with a weight · [JA7](#ja7) A determinant that is zero · [JA8](#ja8) A monster that becomes 2 to the m+n · [JA9](#ja9) Two coefficients agree · [JA10](#ja10) The mountain has a top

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
| coefficient of $x^k$ | exponent equation gives $r$ |
| term number $k$ | $r=k-1$ |
| integral or rational terms | exponents must be whole numbers |
| factors $1,3,3,1$ | multiply by $(1+x)^3$ |
| sum of products of binomials | turn one, two bags |
| weight $r$ or $\frac1{r+1}$ | move it into the binomial |
| largest coefficient | ratio of neighbours $\ge1$ |
| last digits, remainder | base = round number $\pm1$ |

Never multiply out. Either catch **one term** with $r$, or change the sum until it is a full row.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Catch the square

`JEE Main 2026 · 5 April, Shift 2` · single correct · ★☆☆

![JM1 Catch the square](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The coefficient of $x^2$ in $\big(2x^2+\frac1x\big)^{10}$ is

- **(A)** $3240$
- **(B)** $3360$
- **(C)** $3480$
- **(D)** $3600$

**What it tests:** Exponent first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Take $\frac1x$ exactly $r$ times. Then the exponent of $x$ is fixed. Solve for $r$.

**2. What do the words tell me?**

- coefficient of $x^2$ → exponent $=2$

**3. What do I want, and what is equal to what?**

- I want: Coefficient.
- **My strategy:** **$2(10-r)-r=2$ gives $r$.**

**4. Which concept, and why?**

- general term: $T_{r+1}=\binom nr a^{n-r}b^r$.

📖 **Not clear yet? Read:** [Lesson 3: Catch a certain power](./00-learn.md#3-catch-a-certain-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **$2(10-r)-r=2$ gives $r$.**

**Step 1.** Exponent:

$$\underbrace{2(10-r)}_{\text{from 2x squared}}-\underbrace{r}_{\text{from 1/x}}=2\ \Rightarrow\ r=6$$

**Step 2.** Coefficient:

$$\binom{10}6\cdot\underbrace{2^4}_{\text{four times 2x squared}}=210\cdot16=3360$$

**✅ Answer.** (B) $3360$

**🔍 Does it make sense?** $x^8\cdot x^{-6}=x^2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the factor $2^4$.
- **Remember:** Exponent $\to r\to$ number with all factors.

</details>

---

<a id="jm2"></a>
### JM2 · Whole numbers among the roots

`JEE Main 2025 · 8 April, Shift 2` · single correct · ★★☆

![JM2 Whole numbers among the roots](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The number of integral terms in $\big(5^{1/2}+7^{1/8}\big)^{1016}$ is

- **(A)** $127$
- **(B)** $128$
- **(C)** $130$
- **(D)** $129$

**What it tests:** When do the roots disappear?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** A term is an integer only if both exponents are whole numbers.

**2. What do the words tell me?**

- integral term → $\frac{1016-r}2$ and $\frac r8$ integers

**3. What do I want, and what is equal to what?**

- I want: Number of terms.
- **My strategy:** **$r$ must be a multiple of $8$. Is the first condition then free?**

**4. Which concept, and why?**

- general term: $T_{r+1}=\binom nr a^{n-r}b^r$.

📖 **Not clear yet? Read:** [Lesson 9: Which terms are whole or rational?](./00-learn.md#9-which-terms-are-whole-or-rational)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$r$ must be a multiple of $8$. Is the first condition then free?**

**Step 1.** Term:

$$\binom{1016}r\underbrace{5^{(1016-r)/2}}_{\text{r even}}\underbrace{7^{r/8}}_{\text{r multiple of 8}}$$

**Step 2.** $r=0,8,16,\ldots,1016$:

$$\frac{1016}8+\underbrace{1}_{\text{r = 0 counts}}=128$$

**✅ Answer.** (B) $128$

**🔍 Does it make sense?** $1016=8\cdot127$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $r=0$: $127$, option (A).
- **Remember:** From $0$ to $N$ in steps of $k$: $\frac Nk+1$.

</details>

---

<a id="jm3"></a>
### JM3 · Only the rational part

`JEE Main 2025 · 3 April, Shift 1` · single correct · ★★☆

![JM3 Only the rational part](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The sum of all rational terms in the expansion of $(2+\sqrt3)^8$ is

- **(A)** $16923$
- **(B)** $18817$
- **(C)** $3763$
- **(D)** $33845$

**What it tests:** Use the partner.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** In $(2-\sqrt3)^8$ the terms with an odd number of roots change their sign. Add both: they vanish, the others are doubled.

**2. What do the words tell me?**

- rational terms → even powers of $\sqrt3$

**3. What do I want, and what is equal to what?**

- I want: Their sum.
- **My strategy:** **Half of $(2+\sqrt3)^8+(2-\sqrt3)^8$. Square three times.**

**4. Which concept, and why?**

- conjugate partner: $(a+\sqrt b)^n+(a-\sqrt b)^n$: all roots cancel.

📖 **Not clear yet? Read:** [Lesson 7: The partner with the minus](./00-learn.md#7-the-partner-with-the-minus)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Half of $(2+\sqrt3)^8+(2-\sqrt3)^8$. Square three times.**

**Step 1.** Squares:

$$(2+\sqrt3)^2=7+4\sqrt3,\quad(\ldots)^4=\underbrace{97+56\sqrt3}_{\text{49+48 and 56}}$$

**Step 2.** Again:

$$(97+56\sqrt3)^2=\underbrace{97^2+3\cdot56^2}_{\text{rational part}}+\cdots=9409+9408=18817$$

**✅ Answer.** (B) $18817$

**🔍 Does it make sense?** $97^2-3\cdot56^2=1$: so the two parts differ by one ✓.

**🩺 Postmortem**

- **Where students slip:** Adding $\binom8r2^{8-r}3^{r/2}$ is also possible, but longer.
- **Remember:** $(a+\sqrt b)^n$: square again and again.

</details>

---

<a id="jm4"></a>
### JM4 · Two middles are equal

`JEE Main 2026 · 6 April, Shift 1` · single correct · ★★☆

![JM4 Two middles are equal](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The coefficients of the middle terms of $(1+\alpha x)^{26}$ and $(1-\alpha x)^{28}$, $\alpha\ne0$, are equal. Then $\alpha$ is

- **(A)** $1$
- **(B)** $\frac{14}{13}$
- **(C)** $\frac{27}{7}$
- **(D)** $\frac7{27}$

**What it tests:** One middle term each.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Even exponents have one middle: number $13$ and number $14$. The minus sign disappears, because $14$ is even.

**2. What do the words tell me?**

- middle term → $r=13$, $r=14$
- $(-\alpha)^{14}$ → positive

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **$\binom{26}{13}\alpha^{13}=\binom{28}{14}\alpha^{14}$.**

**4. Which concept, and why?**

- general term: $T_{r+1}=\binom nr a^{n-r}b^r$.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#4-neighbours-and-the-middle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$\binom{26}{13}\alpha^{13}=\binom{28}{14}\alpha^{14}$.**

**Step 1.** Ratio:

$$\alpha=\frac{\binom{26}{13}}{\binom{28}{14}}=\frac{\underbrace{14\cdot14}_{\text{from 14! twice}}}{\underbrace{28\cdot27}_{\text{from 28!}}}=\frac7{27}$$

**✅ Answer.** (D) $\frac7{27}$

**🔍 Does it make sense?** About $\frac14$: two more factors make the middle about four times larger ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the huge numbers.
- **Remember:** Ratio of binomials: cancel the factorials first.

</details>

---

<a id="jm5"></a>
### JM5 · The last two digits

`JEE Main 2025 · 8 April, Shift 2` · numerical value · ★★☆

![JM5 The last two digits](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

Find the product of the last two digits of $(1919)^{1919}$.

**What it tests:** Only the last two digits matter.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Work with $19=20-1$. In the binomial expansion of $(20-1)^{1919}$ nearly all terms end in $00$.

**2. What do the words tell me?**

- last two digits → remainder after $100$
- $20^2=400$ → ends in $00$

**3. What do I want, and what is equal to what?**

- I want: The product.
- **My strategy:** **$(20-1)^{1919}$: only the last two terms count.**

**4. Which concept, and why?**

- remainders: Replace the base by its rest: $1919\to19$.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#8-remainders-of-giants)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$(20-1)^{1919}$: only the last two terms count.**

**Step 1.** Expand:

$$(20-1)^{1919}\to\underbrace{1919\cdot20}_{\text{ends in 80}}-\underbrace{1}_{\text{odd power}}\ \to\ 79$$

**Step 2.** Product: $7\cdot9=63$

**✅ Answer.** $63$

**🔍 Does it make sense?** $1919\cdot20=38380$, minus $1$: $38379$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $+1$: the exponent is odd.
- **Remember:** Last digits: write the base as (round number) $\pm1$.

</details>

---

<a id="jm6"></a>
### JM6 · A remainder with 23

`JEE Main 2025 · 29 January, Shift 2` · single correct · ★★☆

![JM6 A remainder with 23](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The remainder when $7^{103}$ is divided by $23$ is

- **(A)** $9$
- **(B)** $6$
- **(C)** $14$
- **(D)** $17$

**What it tests:** Find a power close to a multiple.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** $49=46+3$: so $7^2$ leaves $3$. And $3^3=27$ leaves $4$. Small numbers are easy to raise.

**2. What do the words tell me?**

- remainder → replace each number by its rest

**3. What do I want, and what is equal to what?**

- I want: The rest.
- **My strategy:** **$7^{103}=7\cdot(7^2)^{51}\to7\cdot3^{51}=7\cdot(3^3)^{17}\to7\cdot4^{17}$.**

**4. Which concept, and why?**

- rests multiply: Rest of a product: product of the rests.

📖 **Not clear yet? Read:** [Lesson 8: Remainders of giants](./00-learn.md#8-remainders-of-giants)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$7^{103}=7\cdot(7^2)^{51}\to7\cdot3^{51}=7\cdot(3^3)^{17}\to7\cdot4^{17}$.**

**Step 1.** Small steps: $4^2=16$, $4^3=64\to18$, that is $-5$. $4^6\to25\to2$, $4^{12}\to4$,

$$4^{17}=4^{12}\cdot4^3\cdot4^2\to\underbrace{4\cdot(-5)\cdot16}_{\text{= -320}}\to2$$

**Step 2.** $7\cdot2=14$

**✅ Answer.** (C) $14$

**🔍 Does it make sense?** $-320+14\cdot23=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the power itself.
- **Remember:** Look for small rests such as $1$, $-1$, $2$, $3$.

</details>

---

<a id="jm7"></a>
### JM7 · Pascal three times

`JEE Main 2026 · 2 April, Shift 2` · single correct · ★★☆

![JM7 Pascal three times](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

For $3\le r\le30$: $\binom{30}{30-r}+3\binom{30}{31-r}+3\binom{30}{32-r}+\binom{30}{33-r}=\binom mr$. Then $m$ is

- **(A)** $31$
- **(B)** $32$
- **(C)** $33$
- **(D)** $34$

**What it tests:** 1, 3, 3, 1.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The factors $1,3,3,1$ are the third row of the Pascal triangle. So Pascal is used three times.

**2. What do the words tell me?**

- $1,3,3,1$ → $(1+x)^3$
- $\binom{30}{30-r}$ → mirror: $\binom{30}r$

**3. What do I want, and what is equal to what?**

- I want: $m$.
- **My strategy:** **Mirror each, then two bags with $3$ and $30$.**

**4. Which concept, and why?**

- two bags: $\sum_i\binom mi\binom n{p-i}=\binom{m+n}p$: choose $p$ from two bags.
- Pascal: $\binom nr+\binom n{r-1}=\binom{n+1}r$.

📖 **Not clear yet? Read:** [Lesson 1: Pascal's triangle](./00-learn.md#1-pascals-triangle) · [Lesson 5: Sums without adding](./00-learn.md#5-sums-without-adding)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Mirror each, then two bags with $3$ and $30$.**

**Step 1.** Mirror:

$$\binom{30}r+3\binom{30}{r-1}+3\binom{30}{r-2}+\binom{30}{r-3}=\underbrace{\sum_i\binom3i\binom{30}{r-i}}_{\text{r from two bags}}=\binom{33}r$$

**✅ Answer.** (C) $33$

**🔍 Does it make sense?** $(1+x)^3(1+x)^{30}=(1+x)^{33}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking only one Pascal step: $31$.
- **Remember:** Factors from the Pascal triangle: multiply by $(1+x)^k$.

</details>

---

<a id="jm8"></a>
### JM8 · Half of a row, divided

`JEE Main 2026 · 23 January, Shift 1` · single correct · ★★★

![JM8 Half of a row, divided](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$\dfrac{\binom{100}{50}}{51}+\dfrac{\binom{100}{51}}{52}+\cdots+\dfrac{\binom{100}{100}}{101}$ is equal to

- **(A)** $\frac{2^{101}}{101}$
- **(B)** $\frac{2^{100}}{101}$
- **(C)** $\frac{2^{100}}{100}$
- **(D)** $\frac{2^{101}}{100}$

**What it tests:** Move the denominator inside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Each $\frac1{r+1}\binom{100}r$ is $\frac1{101}\binom{101}{r+1}$. Then the sum is the upper half of the row $101$.

**2. What do the words tell me?**

- $\div(r+1)$ → goes up to the next row
- from $51$ to $101$ → exactly half of an odd row

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **Change the terms, then use the symmetry.**

**4. Which concept, and why?**

- move the weight: $r\binom nr=n\binom{n-1}{r-1}$ and $\frac1{r+1}\binom nr=\frac1{n+1}\binom{n+1}{r+1}$.
- odd row: Left half and right half are equal: $2^{n-1}$ each.

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#11-sums-with-weights) · [Lesson 5: Sums without adding](./00-learn.md#5-sums-without-adding)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Change the terms, then use the symmetry.**

**Step 1.** Change:

$$\frac1{101}\Big(\underbrace{\binom{101}{51}+\cdots+\binom{101}{101}}_{\text{upper half of the row}}\Big)=\frac{2^{100}}{101}$$

**✅ Answer.** (B) $\frac{2^{100}}{101}$

**🔍 Does it make sense?** Row $101$ has $102$ numbers, $51$ in each half ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the full row: $2^{101}$, option (A).
- **Remember:** Denominator $r+1$: go one row down.

</details>

---

<a id="jm9"></a>
### JM9 · Two brackets, two hints

`JEE Main 2025 · 23 January, Shift 2` · single correct · ★★☆

![JM9 Two brackets, two hints](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

In $(1+x)^p(1-x)^q$ the coefficients of $x$ and $x^2$ are $1$ and $-2$. Then $p^2+q^2$ is

- **(A)** $8$
- **(B)** $20$
- **(C)** $13$
- **(D)** $18$

**What it tests:** Only small powers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Write each bracket up to $x^2$ and multiply. Two equations for two unknowns.

**2. What do the words tell me?**

- coefficient of $x$ → $p-q$
- coefficient of $x^2$ → two squares and a mixed product

**3. What do I want, and what is equal to what?**

- I want: $p^2+q^2$.
- **My strategy:** **$p-q=1$, then the second equation gives $p+q$.**

**4. Which concept, and why?**

- up to $x^2$: $(1+x)^p=1+px+\frac{p(p-1)}2x^2+\cdots$

📖 **Not clear yet? Read:** [Lesson 6: Two brackets, three terms](./00-learn.md#6-two-brackets-three-terms)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$p-q=1$, then the second equation gives $p+q$.**

**Step 1.** Second:

$$\underbrace{\tfrac{p(p-1)}2}_{\text{first bracket}}+\underbrace{\tfrac{q(q-1)}2}_{\text{second}}-\underbrace{pq}_{\text{mixed}}=\frac{(p-q)^2-(p+q)}2=-2$$

**Step 2.** $1-(p+q)=-4$, so $p+q=5$, $p=3$, $q=2$: $9+4=13$

**✅ Answer.** (C) $13$

**🔍 Does it make sense?** $(1+x)^3(1-x)^2=(1-x^2)^2(1+x)=1+x-2x^2-\cdots$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the mixed term.
- **Remember:** Collect to $(p-q)^2$ and $p+q$.

</details>

---

<a id="jm10"></a>
### JM10 · Three in equal steps

`JEE Main 2025 · 24 January, Shift 1` · single correct · ★★★

![JM10 Three in equal steps](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

For some $n\ne10$ the coefficients of the terms number $5$, $6$ and $7$ of $(1+x)^{n+4}$ are in A.P. The largest coefficient of $(1+x)^{n+4}$ is

- **(A)** $10$
- **(B)** $35$
- **(C)** $70$
- **(D)** $20$

**What it tests:** Terms 5, 6, 7 are r = 4, 5, 6.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Call $N=n+4$. The condition $2\binom N5=\binom N4+\binom N6$ becomes a quadratic when you divide by $\binom N5$.

**2. What do the words tell me?**

- term number $5$ → $r=4$
- $n\ne10$ → one solution is excluded

**3. What do I want, and what is equal to what?**

- I want: Largest coefficient.
- **My strategy:** **Divide by $\binom N5$, use the ratios of neighbours.**

**4. Which concept, and why?**

- neighbours: $\binom nr\big/\binom n{r-1}=\frac{n-r+1}r$.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#4-neighbours-and-the-middle) · [Lesson 10: The greatest term](./00-learn.md#10-the-greatest-term)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Divide by $\binom N5$, use the ratios of neighbours.**

**Step 1.** Divide:

$$2=\underbrace{\frac5{N-4}}_{\text{left neighbour}}+\underbrace{\frac{N-5}6}_{\text{right neighbour}}\ \Rightarrow\ N^2-21N+98=0$$

**Step 2.** $N=7$ or $14$. $n\ne10$ excludes $14$.

**Step 3.** $N=7$: largest $\binom73=35$.

**✅ Answer.** (B) $35$

**🔍 Does it make sense?** $\binom74,\binom75,\binom76=35,21,7$: steps $-14$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $r=5,6,7$ for the terms $5,6,7$.
- **Remember:** Term number minus one is $r$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Three expansions together

`IIT-JEE 2010 · Paper 2` · single correct · ★★★

![JA1 Three expansions together](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$A_r$, $B_r$, $C_r$ are the coefficients of $x^r$ in $(1+x)^{10}$, $(1+x)^{20}$, $(1+x)^{30}$. Then $\sum_{r=1}^{10}A_r(B_{10}B_r-C_{10}A_r)$ is

- **(A)** $B_{10}-C_{10}$
- **(B)** $A_{10}(B_{10}^2-C_{10}A_{10})$
- **(C)** $0$
- **(D)** $C_{10}-B_{10}$

**What it tests:** Two sums with products.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** $B_{10}$ and $C_{10}$ are fixed numbers. So we need $\sum A_rB_r$ and $\sum A_r^2$. Turn one factor around, then both are choices from two bags.

**2. What do the words tell me?**

- sum of products → turn: $A_r=A_{10-r}$
- from $r=1$ → the term $r=0$ is missing: minus $1$

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **Two bags, twice. Then subtract the first term.**

**4. Which concept, and why?**

- two bags: $\sum_i\binom mi\binom n{p-i}=\binom{m+n}p$: choose $p$ from two bags.

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#5-sums-without-adding)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Two bags, twice. Then subtract the first term.**

**Step 1.** Bags:

$$\sum_{r=0}^{10}\underbrace{A_{10-r}B_r}_{\text{10 from bags of 10 and 20}}=C_{10}\qquad\sum_{r=0}^{10}\underbrace{A_{10-r}A_r}_{\text{10 from bags of 10 and 10}}=B_{10}$$

**Step 2.** From $r=1$:

$$B_{10}(\underbrace{C_{10}-1}_{\text{without r = 0}})-C_{10}(\underbrace{B_{10}-1}_{\text{without r = 0}})=C_{10}-B_{10}$$

**✅ Answer.** (D) $C_{10}-B_{10}$

**🔍 Does it make sense?** With $r=0$ included the sum would be $0$: option (C) is the trap ✓.

**🩺 Postmortem**

- **Where students slip:** Overlooking that the sum starts at $1$.
- **Remember:** Look at the first index of a sum.

</details>

---

<a id="ja2"></a>
### JA2 · Ratio of three neighbours

`JEE Advanced 2013` · numerical value · ★★☆

![JA2 Ratio of three neighbours](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

The coefficients of three consecutive terms of $(1+x)^{n+5}$ are in the ratio $5:10:14$. Find $n$.

**What it tests:** Two ratios, two unknowns.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Ratios of neighbours are simple fractions. No factorials needed.

**2. What do the words tell me?**

- $5:10$ → second is twice the first
- $10:14$ → factor $\frac75$

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **$N=n+5$. Use $\frac{N-r+1}r$ twice.**

**4. Which concept, and why?**

- neighbours: $\binom nr\big/\binom n{r-1}=\frac{n-r+1}r$.

📖 **Not clear yet? Read:** [Lesson 4: Neighbours and the middle](./00-learn.md#4-neighbours-and-the-middle) · [Lesson 10: The greatest term](./00-learn.md#10-the-greatest-term)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **$N=n+5$. Use $\frac{N-r+1}r$ twice.**

**Step 1.** Ratios:

$$\underbrace{\frac{N-r+1}r=2}_{\text{10 : 5}}\qquad\underbrace{\frac{N-r}{r+1}=\frac75}_{\text{14 : 10}}$$

**Step 2.** $N=3r-1$, then $5(2r-1)=7(r+1)$: $r=4$, $N=11$, $n=6$

**✅ Answer.** $6$

**🔍 Does it make sense?** $\binom{11}3:\binom{11}4:\binom{11}5=165:330:462=5:10:14$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $11$: the exponent is $n+5$.
- **Remember:** Neighbours: $\frac{N-r+1}r$.

</details>

---

<a id="ja3"></a>
### JA3 · Eleven from three brackets

`JEE Advanced 2014 · Paper 2` · single correct · ★★★

![JA3 Eleven from three brackets](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

The coefficient of $x^{11}$ in $(1+x^2)^4(1+x^3)^7(1+x^4)^{12}$ is

- **(A)** $1051$
- **(B)** $1106$
- **(C)** $1113$
- **(D)** $1120$

**What it tests:** A small equation.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Take $a$ times $x^2$, $b$ times $x^3$, $c$ times $x^4$. The exponents must give $11$. This has only few solutions.

**2. What do the words tell me?**

- coefficient of $x^{11}$ → $2a+3b+4c=11$
- $b$ must be odd → since $11$ is odd

**3. What do I want, and what is equal to what?**

- I want: Coefficient.
- **My strategy:** **All $(a,b,c)$, then add the products.**

**4. Which concept, and why?**

- choices: $\binom4a\binom7b\binom{12}c$ for each solution.

📖 **Not clear yet? Read:** [Lesson 6: Two brackets, three terms](./00-learn.md#6-two-brackets-three-terms) · [Lesson 3: Catch a certain power](./00-learn.md#3-catch-a-certain-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **All $(a,b,c)$, then add the products.**

**Step 1.** Solutions:

$$(a,b,c)=(4,1,0),\ (2,1,1),\ (0,1,2),\ (1,3,0)$$

**Step 2.** Products:

$$\underbrace{1\cdot7\cdot1}_{\text{7}}+\underbrace{6\cdot7\cdot12}_{\text{504}}+\underbrace{1\cdot7\cdot66}_{\text{462}}+\underbrace{4\cdot35\cdot1}_{\text{140}}=1113$$

**✅ Answer.** (C) $1113$

**🔍 Does it make sense?** $8+3$, $4+3+4$, $3+8$, $2+9$: all $11$ ✓.

**🩺 Postmortem**

- **Where students slip:** Missing one of the four solutions.
- **Remember:** Start with the variable that has the fewest choices.

</details>

---

<a id="ja4"></a>
### JA4 · Nine as a sum of different numbers

`JEE Advanced 2015` · numerical value · ★☆☆

![JA4 Nine as a sum of different numbers](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

Find the coefficient of $x^9$ in $(1+x)(1+x^2)(1+x^3)\cdots(1+x^{100})$.

**What it tests:** Translate multiplication.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** From each bracket take $1$ or the power. So $x^9$ arises once for each way to write $9$ as a sum of **different** numbers.

**2. What do the words tell me?**

- each bracket once → each number at most once

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Write the sums in order: one, two, three parts.**

**4. Which concept, and why?**

- product of brackets: Choose one term from each bracket.

📖 **Not clear yet? Read:** [Lesson 2: Why "choose" stands there](./00-learn.md#2-why-choose-stands-there) · [Lesson 3: Catch a certain power](./00-learn.md#3-catch-a-certain-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Write the sums in order: one, two, three parts.**

**Step 1.** List:

$$\underbrace{9}_{\text{one part}}\quad\underbrace{8{+}1,\ 7{+}2,\ 6{+}3,\ 5{+}4}_{\text{two parts}}\quad\underbrace{6{+}2{+}1,\ 5{+}3{+}1,\ 4{+}3{+}2}_{\text{three parts}}$$

**Step 2.** $1+4+3=8$

**✅ Answer.** $8$

**🔍 Does it make sense?** Four different parts need at least $1+2+3+4=10$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $3+3+3$ or $4+4+1$: parts must differ.
- **Remember:** Coefficient = number of ways to write a sum.

</details>

---

<a id="ja5"></a>
### JA5 · A hockey stick with a last step

`JEE Advanced 2016 · Paper 1` · numerical value · ★★★

![JA5 A hockey stick with a last step](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$m$ is the smallest positive integer such that the coefficient of $x^2$ in $(1+x)^2+(1+x)^3+\cdots+(1+x)^{49}+(1+mx)^{50}$ is $(3n+1)\binom{51}3$ for some positive integer $n$. Find $n$.

**What it tests:** Add, compare, find a square.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The first brackets give a hockey stick. The last one brings $m^2$. Then an equation in whole numbers is left.

**2. What do the words tell me?**

- coefficient of $x^2$ → $\binom22+\cdots+\binom{49}2+\binom{50}2m^2$
- smallest $m$ → try $n=1,2,3,\ldots$

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **Everything over $\binom{50}2$.**

**4. Which concept, and why?**

- hockey stick: $\binom22+\binom32+\cdots+\binom n2=\binom{n+1}3$.

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#5-sums-without-adding) · [Lesson 6: Two brackets, three terms](./00-learn.md#6-two-brackets-three-terms)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Everything over $\binom{50}2$.**

**Step 1.** Left:

$$\underbrace{\binom{50}3}_{\text{hockey stick}}+\binom{50}2m^2=\binom{50}2(\underbrace{16}_{\text{48/3}}+m^2)$$

**Step 2.** Right:

$$(3n+1)\binom{50}2\cdot\underbrace{17}_{\text{51/3}}\ \Rightarrow\ m^2=51n+1$$

**Step 3.** $n=1$ to $4$: $52,103,154,205$: no squares. $n=5$: $256=16^2$.

**✅ Answer.** $5$

**🔍 Does it make sense?** $51n=(m-1)(m+1)$: $15\cdot17=255$ ✓.

**🩺 Postmortem**

- **Where students slip:** Leaving out the last bracket in the hockey stick.
- **Remember:** $\binom{50}3=\frac{48}3\binom{50}2$: take a common factor.

</details>

---

<a id="ja6"></a>
### JA6 · Squares with a weight

`JEE Advanced 2018` · numerical value · ★★★

![JA6 Squares with a weight](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$X=\binom{10}1^2+2\binom{10}2^2+3\binom{10}3^2+\cdots+10\binom{10}{10}^2$. Find $\frac X{1430}$.

**What it tests:** Remove the weight.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** $r\binom{10}r=10\binom9{r-1}$. Then one factor has row $9$, the other row $10$: two bags.

**2. What do the words tell me?**

- $r$ in front → move it into the binomial
- product of two → turn one around

**3. What do I want, and what is equal to what?**

- I want: $\frac X{1430}$.
- **My strategy:** **$X=10\sum\binom9{r-1}\binom{10}{10-r}$.**

**4. Which concept, and why?**

- move the weight: $r\binom nr=n\binom{n-1}{r-1}$ and $\frac1{r+1}\binom nr=\frac1{n+1}\binom{n+1}{r+1}$.
- two bags: $\sum_i\binom mi\binom n{p-i}=\binom{m+n}p$: choose $p$ from two bags.

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#11-sums-with-weights) · [Lesson 5: Sums without adding](./00-learn.md#5-sums-without-adding)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **$X=10\sum\binom9{r-1}\binom{10}{10-r}$.**

**Step 1.** Two bags:

$$X=10\sum_r\underbrace{\binom9{r-1}\binom{10}{10-r}}_{\text{9 from bags of 9 and 10}}=10\binom{19}9=923780$$

**Step 2.** $\frac{923780}{1430}=646$

**✅ Answer.** $646$

**🔍 Does it make sense?** $\binom{19}9=92378$, and $1430\cdot646=923780$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using $\binom{20}{10}$ without the weight.
- **Remember:** Weight $r$: one row up. Product: two bags.

</details>

---

<a id="ja7"></a>
### JA7 · A determinant that is zero

`JEE Advanced 2019` · numerical value · ★★★

![JA7 A determinant that is zero](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$\Big(\sum_{k=0}^nk\Big)\Big(\sum_{k=0}^n\binom nk3^k\Big)-\Big(\sum_{k=0}^n\binom nkk^2\Big)\Big(\sum_{k=0}^n\binom nkk\Big)=0$ for some positive integer $n$. Find $\sum_{k=0}^n\frac1{k+1}\binom nk$.

**What it tests:** Four known sums.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Each of the four sums has a short form. The powers of $2$ then cancel, and $n$ is simple.

**2. What do the words tell me?**

- $\sum\binom nk3^k$ → $(1+3)^n$
- weights $k$, $k^2$ → known sums
- $\frac1{k+1}$ → one row down

**3. What do I want, and what is equal to what?**

- I want: $n$, then the last sum.
- **My strategy:** **Replace the four sums, cancel $4^n$.**

**4. Which concept, and why?**

- move the weight: $r\binom nr=n\binom{n-1}{r-1}$ and $\frac1{r+1}\binom nr=\frac1{n+1}\binom{n+1}{r+1}$.
- weights: $\sum k\binom nk=n2^{n-1}$, $\sum k^2\binom nk=n(n+1)2^{n-2}$.

📖 **Not clear yet? Read:** [Lesson 11: Sums with weights](./00-learn.md#11-sums-with-weights)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Replace the four sums, cancel $4^n$.**

**Step 1.** Equation:

$$\underbrace{\frac{n(n+1)}2}_{\text{sum of k}}\cdot4^n=\underbrace{n(n+1)2^{n-2}}_{\text{weight k squared}}\cdot\underbrace{n2^{n-1}}_{\text{weight k}}\ \Rightarrow\ \tfrac12=\tfrac n8\ \Rightarrow\ n=4$$

**Step 2.** Last sum:

$$\frac{\underbrace{2^5-1}_{\text{row 5 without the first}}}5=6.2$$

**✅ Answer.** $6.20$

**🔍 Does it make sense?** $1+\frac42+\frac63+\frac44+\frac15=6.2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $k^2$ as $n^2$.
- **Remember:** Learn the four standard sums: $1$, $k$, $k^2$, $\frac1{k+1}$.

> In the paper the condition is written as a 2 × 2 determinant.

</details>

---

<a id="ja8"></a>
### JA8 · A monster that becomes 2 to the m+n

`JEE Advanced 2020 · Paper 2` · one or more correct · ★★★

![JA8 A monster that becomes 2 to the m+n](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$f(m,n,p)=\sum_{i=0}^p\binom mi\binom{n+i}p\binom{p+n}{p-i}$ and $g(m,n)=\sum_{p=0}^{m+n}\dfrac{f(m,n,p)}{\binom{n+p}p}$ for positive integers $m,n$ ($\binom sr=0$ for $r\gt s$). Which are true for all positive integers $m,n$?

- **(A)** $g(m,n)=g(n,m)$
- **(B)** $g(m,n+1)=g(m+1,n)$
- **(C)** $g(2m,2n)=2g(m,n)$
- **(D)** $g(2m,2n)=(g(m,n))^2$

**What it tests:** Cancel first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Three factors look terrible. But divide the last two by $\binom{n+p}p$ and write factorials: nearly everything cancels.

**2. What do the words tell me?**

- divided by $\binom{n+p}p$ → put it inside the sum

**3. What do I want, and what is equal to what?**

- I want: A short form of $g$.
- **My strategy:** **Simplify one term, then two bags, then a full row.**

**4. Which concept, and why?**

- two bags: $\sum_i\binom mi\binom n{p-i}=\binom{m+n}p$: choose $p$ from two bags.
- full row: $\sum_p\binom Np=2^N$.

📖 **Not clear yet? Read:** [Lesson 5: Sums without adding](./00-learn.md#5-sums-without-adding)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Simplify one term, then two bags, then a full row.**

**Step 1.** One term:

$$\frac{\binom{n+i}p\binom{p+n}{p-i}}{\binom{n+p}p}=\underbrace{\frac{n!}{(p-i)!\thinspace (n-p+i)!}}_{\text{factorials cancel}}=\binom n{p-i}$$

**Step 2.** Sums:

$$\underbrace{\sum_i\binom mi\binom n{p-i}=\binom{m+n}p}_{\text{two bags}}\ \Rightarrow\ g(m,n)=2^{m+n}$$

**Step 3.** (A) **true**. (B) $2^{m+n+1}$ on both sides: **true**. (C) $2^{2m+2n}\ne2\cdot2^{m+n}$: **false**. (D) **true**.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** Test $m=n=1$: $g=4$ and $g(2,2)=16=4^2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Testing with small numbers only is allowed as a check, not as a proof. But it finds the wrong option quickly.
- **Remember:** Factorials: write, cancel, recognise.

</details>

---

<a id="ja9"></a>
### JA9 · Two coefficients agree

`JEE Advanced 2023 · Paper 1` · numerical value · ★★☆

![JA9 Two coefficients agree](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$a,b\ne0$ are real. The coefficient of $x^5$ in $\big(ax^2+\frac{70}{27bx}\big)^4$ equals the coefficient of $x^{-5}$ in $\big(ax-\frac1{bx^2}\big)^7$. Find $2b$.

**What it tests:** Two times: exponent, then number.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** In each bracket find $r$ from the exponent. The number $a$ will cancel.

**2. What do the words tell me?**

- $x^5$ → $8-3r=5$
- $x^{-5}$ → $7-3r=-5$

**3. What do I want, and what is equal to what?**

- I want: $2b$.
- **My strategy:** **$r=1$ and $r=4$, then compare.**

**4. Which concept, and why?**

- general term: $T_{r+1}=\binom nr a^{n-r}b^r$.

📖 **Not clear yet? Read:** [Lesson 3: Catch a certain power](./00-learn.md#3-catch-a-certain-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **$r=1$ and $r=4$, then compare.**

**Step 1.** First, $r=1$:

$$\underbrace{4}_{\text{4 choose 1}}a^3\cdot\frac{70}{27b}\qquad\text{second, }r=4:\ \underbrace{35}_{\text{7 choose 4}}\thinspace \frac{a^3}{b^4}$$

**Step 2.** Equal:

$$\frac{280}{27b}=\frac{35}{b^4}\ \Rightarrow\ b^3=\frac{27}8\ \Rightarrow\ b=\frac32$$

**✅ Answer.** $3$

**🔍 Does it make sense?** $a^3$ cancels, so only $b$ can be asked ✓.

**🩺 Postmortem**

- **Where students slip:** A minus sign in the second: $r=4$ is even, so it is plus.
- **Remember:** Strange numbers ($\frac{70}{27}$) cancel at the end.

</details>

---

<a id="ja10"></a>
### JA10 · The mountain has a top

`JEE Advanced 2025 · Paper 2` · numerical value · ★★☆

![JA10 The mountain has a top](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$\big(1+\frac25x\big)^{23}=\sum_{i=0}^{23}a_ix^i$. $a_r$ is the largest of the numbers $a_j$. Find $r$.

**What it tests:** As long as it grows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The coefficients grow, reach a top and fall. They grow as long as the ratio of a term to the one before is above $1$.

**2. What do the words tell me?**

- largest coefficient → ratio $\frac{a_r}{a_{r-1}}\ge1$

**3. What do I want, and what is equal to what?**

- I want: $r$.
- **My strategy:** **Ratio of neighbours $\ge1$.**

**4. Which concept, and why?**

- neighbours: $\binom nr\big/\binom n{r-1}=\frac{n-r+1}r$.

📖 **Not clear yet? Read:** [Lesson 10: The greatest term](./00-learn.md#10-the-greatest-term) · [Lesson 4: Neighbours and the middle](./00-learn.md#4-neighbours-and-the-middle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Ratio of neighbours $\ge1$.**

**Step 1.** Ratio:

$$\frac{a_r}{a_{r-1}}=\underbrace{\frac{24-r}r}_{\text{binomials}}\cdot\underbrace{\frac25}_{\text{factor}}\ge1\ \Rightarrow\ 48-2r\ge5r\ \Rightarrow\ r\le6.86$$

**✅ Answer.** $6$

**🔍 Does it make sense?** Not in the middle, because $\frac25$ pulls the top to the left ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $7$ by rounding.
- **Remember:** Largest term: ratio $\ge1$, take the last integer.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2010 to 2025. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The questions up to 2019 are not in our paper folder and are retold from well-known versions. The Advanced papers of 2020 and 2023 were printed without answers, so these answers are our own work; for 2025 they were compared with the answers printed in the paper.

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
