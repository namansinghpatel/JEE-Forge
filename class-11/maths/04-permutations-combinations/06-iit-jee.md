# Permutations and Combinations — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) First to win five · [JM2](#jm2) Sixteen oranges · [JM3](#jm3) Triangles and five points on a line · [JM4](#jm4) No neighbours in the set · [JM5](#jm5) M stands in the middle · [JM6](#jm6) Books into bags · [JM7](#jm7) How often does it divide? · [JM8](#jm8) A hundred switches · [JM9](#jm9) Three vowels, not all together · [JM10](#jm10) Page 440 of a dictionary

**🟥 JEE Advanced** — [JA1](#ja1) A team with a captain · [JA2](#ja2) Hats in a circle · [JA3](#ja3) Visits with a break · [JA4](#ja4) Six guests, four rooms · [JA5](#ja5) Numbers between two limits · [JA6](#ja6) Ten balls from four boxes · [JA7](#ja7) Numbers from a small bag · [JA8](#ja8) Two students with wishes · [JA9](#ja9) At least one digit exactly twice · [JA10](#ja10) Red pens decide everything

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
| at least one | all minus none |
| order fixed (alphabetical, increasing) | only choose |
| never neighbours | place the others, choose gaps |
| together | glue to one block |
| equal things to persons | stars and bars |
| must not, must not | all $-$ first $-$ second $+$ both |
| at most $m$ each | give $m+1$ first, subtract |
| stops at the fifth win | last step fixed |

Before you count, write **one example** and ask: does the order matter, may things repeat, is anything fixed?

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · First to win five

`JEE Main 2026 · 5 April, Shift 1` · numerical value · ★★☆

![JM1 First to win five](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A and B play games of badminton without draws. Who wins $5$ games first wins the series. In how many ways can A win the series?

**What it tests:** The last game is fixed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The series stops at the fifth win of A. So the last game is won by A. Only the games before are free.

**2. What do the words tell me?**

- first to win $5$ → last game: A wins
- B wins $0$ to $4$ games → five cases

**3. What do I want, and what is equal to what?**

- I want: Number of courses.
- **My strategy:** **Before the last game: $4$ wins of A, $k$ wins of B.**

**4. Which concept, and why?**

- choose: $\binom nk=\frac{n!}{k!(n-k)!}$: the order does not matter.

📖 **Not clear yet? Read:** [Lesson 3: Choosing: the order falls away](./00-learn.md#3-choosing-the-order-falls-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Before the last game: $4$ wins of A, $k$ wins of B.**

**Step 1.** Cases:

$$\underbrace{\binom44}_{\text{B wins 0}}+\underbrace{\binom54}_{\text{1}}+\underbrace{\binom64}_{\text{2}}+\underbrace{\binom74}_{\text{3}}+\underbrace{\binom84}_{\text{4}}=1+5+15+35+70=126$$

**✅ Answer.** $126$

**🔍 Does it make sense?** Hockey stick: the sum is $\binom95=126$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $\binom95$ without knowing why, or letting B win the last game.
- **Remember:** Stops at an event: the last step is fixed.

</details>

---

<a id="jm2"></a>
### JM2 · Sixteen oranges

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★☆☆

![JM2 Sixteen oranges](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $16$ (equal) oranges be given to four children so that each child gets at least one?

- **(A)** $384$
- **(B)** $403$
- **(C)** $429$
- **(D)** $455$

**What it tests:** Put walls between the oranges.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Lay the oranges in a row. Three walls between them make four parts. A wall stands in a gap, and no gap gets two walls.

**2. What do the words tell me?**

- at least one → no empty part
- equal oranges → only the numbers count

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **$15$ gaps, choose $3$.**

**4. Which concept, and why?**

- stars and bars: $n$ equal things to $k$ persons: $\binom{n+k-1}{k-1}$. Each at least one: $\binom{n-1}{k-1}$.

📖 **Not clear yet? Read:** [Lesson 9: Stars and bars](./00-learn.md#9-stars-and-bars)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$15$ gaps, choose $3$.**

**Step 1.** Gaps:

$$\binom{15}3=\underbrace{\frac{15\cdot14\cdot13}{6}}_{\text{15 gaps, 3 walls}}=455$$

**✅ Answer.** (D) $455$

**🔍 Does it make sense?** Give one to each first: $12$ left, $\binom{15}3$ again ✓.

**🩺 Postmortem**

- **Where students slip:** $4^{16}$: that is for different oranges.
- **Remember:** Equal things, each at least one: gaps.

</details>

---

<a id="jm3"></a>
### JM3 · Triangles and five points on a line

`JEE Main 2025 · 8 April, Shift 2` · single correct · ★☆☆

![JM3 Triangles and five points on a line](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

Of $12$ points in a plane, $5$ lie on one line, otherwise no three are on a line. The number of triangles with vertices at these points is

- **(A)** $230$
- **(B)** $210$
- **(C)** $200$
- **(D)** $220$

**What it tests:** Take away the flat ones.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Any three points make a triangle, unless they lie on one line.

**2. What do the words tell me?**

- five on a line → their triples are no triangles

**3. What do I want, and what is equal to what?**

- I want: Number of triangles.
- **My strategy:** **All triples minus flat triples.**

**4. Which concept, and why?**

- choose: $\binom nk=\frac{n!}{k!(n-k)!}$: the order does not matter.
- the opposite: Wanted = all $-$ unwanted.

📖 **Not clear yet? Read:** [Lesson 8: Points, lines, paths](./00-learn.md#8-points-lines-paths)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **All triples minus flat triples.**

**Step 1.** Count:

$$\underbrace{\binom{12}3}_{\text{all}}-\underbrace{\binom53}_{\text{on the line}}=220-10=210$$

**✅ Answer.** (B) $210$

**🔍 Does it make sense?** Direct: $\binom73+\binom72\cdot5+7\binom52=35+105+70=210$ ✓.

**🩺 Postmortem**

- **Where students slip:** Subtracting $\binom52$.
- **Remember:** Triangles: subtract triples on lines.

</details>

---

<a id="jm4"></a>
### JM4 · No neighbours in the set

`JEE Main 2025 · 7 April, Shift 1` · numerical value · ★★☆

![JM4 No neighbours in the set](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$S_n$ is the set of all subsets of $\{1,2,\ldots,n\}$ that contain no two consecutive numbers. Find $n(S_5)$.

**What it tests:** Gaps, or a rule from before.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Choose $k$ numbers of $5$ without neighbours: put the $5-k$ others down and choose gaps.

**2. What do the words tell me?**

- no two consecutive → gaps
- all subsets → also the empty one

**3. What do I want, and what is equal to what?**

- I want: Number of subsets.
- **My strategy:** **Sum over the size $k$.**

**4. Which concept, and why?**

- gaps: Never neighbours: put the others down first, then choose gaps.

📖 **Not clear yet? Read:** [Lesson 5: Together or apart](./00-learn.md#5-together-or-apart)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Sum over the size $k$.**

**Step 1.** Sizes $0,1,2,3$:

$$\underbrace{1}_{\text{empty}}+\underbrace{5}_{\text{one}}+\underbrace{\binom42}_{\text{two}}+\underbrace{\binom33}_{\text{three: 1, 3, 5}}=13$$

**✅ Answer.** $13$

**🔍 Does it make sense?** Rule: $S_n=S_{n-1}+S_{n-2}$: $2,3,5,8,13$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the empty set.
- **Remember:** $k$ of $n$ without neighbours: $\binom{n-k+1}k$.

</details>

---

<a id="jm5"></a>
### JM5 · M stands in the middle

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★☆☆

![JM5 M stands in the middle](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

Five different letters of the English alphabet are chosen and arranged in alphabetical order. In how many ways is the middle letter M?

- **(A)** $6084$
- **(B)** $5148$
- **(C)** $14950$
- **(D)** $4356$

**What it tests:** Order is given: only choose.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Two letters stand before M, two after. As the order is fixed, choosing is enough.

**2. What do the words tell me?**

- alphabetical order → no factor $5!$
- M is number $13$ → $12$ before, $13$ after

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Two of $12$ times two of $13$.**

**4. Which concept, and why?**

- choose: $\binom nk=\frac{n!}{k!(n-k)!}$: the order does not matter.

📖 **Not clear yet? Read:** [Lesson 3: Choosing: the order falls away](./00-learn.md#3-choosing-the-order-falls-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Two of $12$ times two of $13$.**

**Step 1.** Count:

$$\underbrace{\binom{12}2}_{\text{A to L}}\cdot\underbrace{\binom{13}2}_{\text{N to Z}}=66\cdot78=5148$$

**✅ Answer.** (B) $5148$

**🔍 Does it make sense?** $12+1+13=26$ ✓.

**🩺 Postmortem**

- **Where students slip:** $\binom{12}2\cdot\binom{12}2=4356$, option (D).
- **Remember:** Fixed order: choosing is all.

</details>

---

<a id="jm6"></a>
### JM6 · Books into bags

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★★☆

![JM6 Books into bags](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A person puts four different books into three different bags so that no bag is empty. The number of ways is

- **(A)** $18$
- **(B)** $36$
- **(C)** $39$
- **(D)** $72$

**What it tests:** One bag gets two books.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Four books, three bags, none empty: the only pattern is $2,1,1$. So first decide which two books go together.

**2. What do the words tell me?**

- no bag empty → pattern $2,1,1$
- different bags → arrange the three packets

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Choose the pair, then arrange three packets.**

**4. Which concept, and why?**

- choose: $\binom nk=\frac{n!}{k!(n-k)!}$: the order does not matter.
- onto: Also: $3^4-3\cdot2^4+3\cdot1^4$.

📖 **Not clear yet? Read:** [Lesson 10: Different things into groups](./00-learn.md#10-different-things-into-groups) · [Lesson 11: Everything in the wrong place](./00-learn.md#11-everything-in-the-wrong-place)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Choose the pair, then arrange three packets.**

**Step 1.** Count:

$$\underbrace{\binom42}_{\text{the pair}}\cdot\underbrace{3!}_{\text{three packets in three bags}}=6\cdot6=36$$

**✅ Answer.** (B) $36$

**🔍 Does it make sense?** $81-48+3=36$ ✓.

**🩺 Postmortem**

- **Where students slip:** One book in each bag first, then the last one anywhere: $24\cdot3=72$ counts each way twice, option (D).
- **Remember:** Different into different, none empty: onto functions.

</details>

---

<a id="jm7"></a>
### JM7 · How often does it divide?

`JEE Main 2026 · 24 January, Shift 2` · single correct · ★★☆

![JM7 How often does it divide?](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The largest $n$ for which $40^n$ divides $60!$ is

- **(A)** $14$
- **(B)** $13$
- **(C)** $11$
- **(D)** $12$

**What it tests:** Look at the primes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** $40=2^3\cdot5$. Count the fives and the twos inside $60!$. The scarcer one decides.

**2. What do the words tell me?**

- $40^n$ → needs $3n$ twos and $n$ fives

**3. What do I want, and what is equal to what?**

- I want: Largest $n$.
- **My strategy:** **Count the prime factors of $60!$.**

**4. Which concept, and why?**

- prime $p$ in $N!$: $[N/p]+[N/p^2]+\cdots$

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#12-what-sits-inside-a-number)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Count the prime factors of $60!$.**

**Step 1.** Fives:

$$\underbrace{12}_{\text{60/5}}+\underbrace{2}_{\text{60/25}}=14\qquad\text{Twos: }30+15+7+3+1=56$$

**Step 2.** Twos allow $56/3=18$, fives only $14$.

**✅ Answer.** (A) $14$

**🔍 Does it make sense?** $25$ and $50$ bring two fives each ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the second five in $25$ and $50$: $12$, option (D).
- **Remember:** The scarce prime decides, but check both.

</details>

---

<a id="jm8"></a>
### JM8 · A hundred switches

`JEE Main 2025 · 24 January, Shift 2` · numerical value · ★☆☆

![JM8 A hundred switches](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

How many functions $f:\{1,2,\ldots,100\}\to\{0,1\}$ give the value $1$ to exactly one of the integers $\le98$?

**What it tests:** Bound and free.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Among the first $98$ exactly one gets a $1$. The numbers $99$ and $100$ are free.

**2. What do the words tell me?**

- exactly one of $\le98$ → $98$ ways
- $99$ and $100$ → $0$ or $1$ each

**3. What do I want, and what is equal to what?**

- I want: Number of functions.
- **My strategy:** **Bound part times free part.**

**4. Which concept, and why?**

- and means times: Independent decisions are multiplied.

📖 **Not clear yet? Read:** [Lesson 1: And means times, or means plus](./00-learn.md#1-and-means-times-or-means-plus) · [Sets Relations Functions, Lesson 10: One-one, onto, and how many functions](../01-sets-relations-functions/00-learn.md#10-one-one-onto-and-how-many-functions)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Bound part times free part.**

**Step 1.** Count:

$$\underbrace{98}_{\text{place of the one}}\cdot\underbrace{2^2}_{\text{99 and 100}}=392$$

**✅ Answer.** $392$

**🔍 Does it make sense?** All functions: $2^{100}$, so the condition is very strong ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $99$ and $100$: answer $98$.
- **Remember:** Ask for each element: bound or free?

</details>

---

<a id="jm9"></a>
### JM9 · Three vowels, not all together

`JEE Main 2025 · 23 January, Shift 1` · single correct · ★★☆

![JM9 Three vowels, not all together](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The number of words with all letters of DAUGHTER in which the vowels **never** come all together is

- **(A)** $34000$
- **(B)** $37000$
- **(C)** $35000$
- **(D)** $36000$

**What it tests:** All minus together.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The vowels A, U, E as one block are easy to count. So count the opposite.

**2. What do the words tell me?**

- never all together → all $-$ block
- eight different letters → $8!$

**3. What do I want, and what is equal to what?**

- I want: Number of words.
- **My strategy:** **$8!$ minus the words with a block.**

**4. Which concept, and why?**

- glue: Together: take the group as one block, times the orders inside.
- the opposite: Wanted = all $-$ unwanted.

📖 **Not clear yet? Read:** [Lesson 5: Together or apart](./00-learn.md#5-together-or-apart)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$8!$ minus the words with a block.**

**Step 1.** Count:

$$\underbrace{8!}_{\text{all}}-\underbrace{6!}_{\text{block and 5 consonants}}\cdot\underbrace{3!}_{\text{inside the block}}=40320-4320=36000$$

**✅ Answer.** (D) $36000$

**🔍 Does it make sense?** With the block: about one word in nine ✓.

**🩺 Postmortem**

- **Where students slip:** Reading: no two vowels together. That is another question: $5!\cdot6\cdot5\cdot4=14400$.
- **Remember:** Not all together is not the same as no two together.

</details>

---

<a id="jm10"></a>
### JM10 · Page 440 of a dictionary

`JEE Main 2025 · 29 January, Shift 2` · single correct · ★★☆

![JM10 Page 440 of a dictionary](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

All words with the letters of KANPUR are listed as in a dictionary. The word at position $440$ is

- **(A)** PRNAKU
- **(B)** PRKAUN
- **(C)** PRKANU
- **(D)** PRNAUK

**What it tests:** Turn the pages in blocks.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Sort the letters: A, K, N, P, R, U. Each first letter fills $5!=120$ places. Jump over whole blocks.

**2. What do the words tell me?**

- position $440$ → how many full blocks before?

**3. What do I want, and what is equal to what?**

- I want: The word.
- **My strategy:** **Divide by $120$, then $24$, $6$, $2$.**

**4. Which concept, and why?**

- blocks: First letter fixed: $120$ words. First two: $24$. Then $6$, $2$, $1$.

📖 **Not clear yet? Read:** [Lesson 2: Standing in a row](./00-learn.md#2-standing-in-a-row)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Divide by $120$, then $24$, $6$, $2$.**

**Step 1.** First letter:

$$440=\underbrace{3\cdot120}_{\text{A, K, N}}+80\ \Rightarrow\ \mathrm P$$

**Step 2.** Second (A, K, N, R, U):

$$80=\underbrace{3\cdot24}_{\text{A, K, N}}+8\ \Rightarrow\ \mathrm R$$

**Step 3.** Third (A, K, N, U):

$$8=\underbrace{6}_{\text{A}}+2\ \Rightarrow\ \mathrm K$$

Second word of PRK…: with A first (N, U left): PRKANU, then **PRKAUN**.

**✅ Answer.** (B) PRKAUN

**🔍 Does it make sense?** PRKANU is number $439$: option (C) is the neighbour ✓.

**🩺 Postmortem**

- **Where students slip:** An error by one at the end.
- **Remember:** Subtract whole blocks, keep a rest of at least $1$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A team with a captain

`JEE Advanced 2016 · Paper 1` · single correct · ★★☆

![JA1 A team with a captain](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A debate club has $6$ girls and $4$ boys. A team of four is chosen, including a captain from among these four. The team has at most one boy. The number of ways is

- **(A)** $380$
- **(B)** $320$
- **(C)** $260$
- **(D)** $95$

**What it tests:** First the team, then the captain.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** At most one boy: none or one. After the four are chosen, any of them can be captain.

**2. What do the words tell me?**

- at most one boy → two cases
- captain among them → times $4$

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Cases for the boys, then times $4$.**

**4. Which concept, and why?**

- choose: $\binom nk=\frac{n!}{k!(n-k)!}$: the order does not matter.

📖 **Not clear yet? Read:** [Lesson 7: Teams with wishes](./00-learn.md#7-teams-with-wishes) · [Lesson 3: Choosing: the order falls away](./00-learn.md#3-choosing-the-order-falls-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Cases for the boys, then times $4$.**

**Step 1.** Teams:

$$\underbrace{\binom64}_{\text{no boy}}+\underbrace{\binom41\binom63}_{\text{one boy}}=15+80=95$$

**Step 2.** Captain: $95\cdot4=380$

**✅ Answer.** (A) $380$

**🔍 Does it make sense?** (D) $95$ is the answer without the captain ✓.

**🩺 Postmortem**

- **Where students slip:** Choosing the captain first from all $10$ and then the rest: careful with the cases.
- **Remember:** Role inside a team: choose the team, then the role.

</details>

---

<a id="ja2"></a>
### JA2 · Hats in a circle

`JEE Advanced 2019 · Paper 2` · numerical value · ★★★

![JA2 Hats in a circle](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Five persons A, B, C, D, E sit in a circle. Each gets a hat in red, blue or green. Neighbours must have different colours. In how many ways?

**What it tests:** Close the ring.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** In a row it is easy: $3\cdot2\cdot2\cdot2\cdot2$. But in a ring the last must also differ from the first. The bad rows have equal ends, and then the ends melt into one person.

**2. What do the words tell me?**

- circle → last and first are neighbours too
- named persons → turning counts as new

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Row minus rows with equal ends. This is a ring with one person less.**

**4. Which concept, and why?**

- ring: $R_n=3\cdot2^{n-1}-R_{n-1}$, start $R_2=6$.

📖 **Not clear yet? Read:** [Lesson 6: Around a table](./00-learn.md#6-around-a-table) · [Lesson 1: And means times, or means plus](./00-learn.md#1-and-means-times-or-means-plus)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Row minus rows with equal ends. This is a ring with one person less.**

**Step 1.** Rings:

$$R_3=\underbrace{12-6}_{\text{row minus equal ends}}=6,\quad R_4=\underbrace{24-6}_{\text{= 18}},\quad R_5=\underbrace{48-18}_{\text{= 30}}$$

**✅ Answer.** $30$

**🔍 Does it make sense?** Other way: with $5$ persons the colours are used $2,2,1$ times: $5$ places for the single one, $3$ colours for it, $2$ ways for the rest: $30$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $48$, the row.
- **Remember:** Ring = row $-$ smaller ring.

</details>

---

<a id="ja3"></a>
### JA3 · Visits with a break

`JEE Advanced 2020 · Paper 2` · numerical value · ★☆☆

![JA3 Visits with a break](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

An engineer must visit a factory on exactly four of the days $1$ to $15$ June, never on two consecutive days. In how many ways?

**What it tests:** Place the free days first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Lay down the $11$ days without a visit. The visits go into the gaps, at most one into each.

**2. What do the words tell me?**

- no two consecutive → gaps
- $15-4=11$ free days → $12$ gaps with the ends

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Choose $4$ of $12$ gaps.**

**4. Which concept, and why?**

- gaps: Never neighbours: put the others down first, then choose gaps.

📖 **Not clear yet? Read:** [Lesson 5: Together or apart](./00-learn.md#5-together-or-apart)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Choose $4$ of $12$ gaps.**

**Step 1.** Gaps:

$$\binom{\underbrace{11+1}_{\text{gaps}}}{4}=\frac{12\cdot11\cdot10\cdot9}{24}=495$$

**✅ Answer.** $495$

**🔍 Does it make sense?** Formula $\binom{n-k+1}k=\binom{12}4$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting all $\binom{15}4$ and trying to subtract the bad ones.
- **Remember:** Never neighbours: the others make the gaps.

</details>

---

<a id="ja4"></a>
### JA4 · Six guests, four rooms

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA4 Six guests, four rooms](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

Six persons are to be put into four rooms so that each room has at least one and at most two persons. In how many ways?

**What it tests:** Only one pattern.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Six in four rooms with one or two each: two rooms with two, two rooms with one.

**2. What do the words tell me?**

- at least one, at most two → pattern $2,2,1,1$
- rooms are different → which rooms are doubles?

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Choose the double rooms, then fill.**

**4. Which concept, and why?**

- filling named rooms: $\frac{6!}{2!\thinspace 2!\thinspace 1!\thinspace 1!}$

📖 **Not clear yet? Read:** [Lesson 10: Different things into groups](./00-learn.md#10-different-things-into-groups)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Choose the double rooms, then fill.**

**Step 1.** Count:

$$\underbrace{\binom42}_{\text{double rooms}}\cdot\underbrace{\frac{6!}{2!\thinspace 2!}}_{\text{fill the rooms}}=6\cdot180=1080$$

**✅ Answer.** $1080$

**🔍 Does it make sense?** $\binom62\binom42\cdot2=180$ for fixed rooms ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing once more by $2!\thinspace 2!$: the rooms are different.
- **Remember:** Pattern first, then named or unnamed groups.

</details>

---

<a id="ja5"></a>
### JA5 · Numbers between two limits

`JEE Advanced 2022 · Paper 1` · numerical value · ★★☆

![JA5 Numbers between two limits](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

How many $4$-digit integers in $[2022,4482]$ can be formed with the digits $0,2,3,4,6,7$ (repetition allowed)?

**What it tests:** Walk along the borders.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** Between the borders all is free: $6$ choices per place. Only the numbers that begin like $2022$ or like $4482$ need care.

**2. What do the words tell me?**

- closed interval → both ends count if they fit
- digits $0,2,3,4,6,7$ → six choices, no $1$, $5$, $8$, $9$

**3. What do I want, and what is equal to what?**

- I want: Number of integers.
- **My strategy:** **First digit $2$, $3$, $4$. For $2$ and $4$ go digit by digit.**

**4. Which concept, and why?**

- free place: $6$ choices.

📖 **Not clear yet? Read:** [Lesson 1: And means times, or means plus](./00-learn.md#1-and-means-times-or-means-plus) · [Lesson 2: Standing in a row](./00-learn.md#2-standing-in-a-row)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **First digit $2$, $3$, $4$. For $2$ and $4$ go digit by digit.**

**Step 1.** Begins with $2$:

$$\underbrace{216}_{\text{all 2xxx}}-\underbrace{6}_{\text{200x}}-\underbrace{1}_{\text{2020}}=209$$

**Step 2.** Begins with $3$: $216$.

**Step 3.** Begins with $4$:

$$\underbrace{3\cdot36}_{\text{40xx, 42xx, 43xx}}+\underbrace{36}_{\text{44xx: all below 4482}}=144$$

**Step 4.** Sum: $209+216+144=569$

**✅ Answer.** $569$

**🔍 Does it make sense?** $4477$ is the largest number with $44$ in front: the limit $4482$ cuts nothing away ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that $2020$ is below $2022$.
- **Remember:** Limits: free blocks plus a few border cases.

</details>

---

<a id="ja6"></a>
### JA6 · Ten balls from four boxes

`JEE Advanced 2022 · Paper 2` · single correct · ★★★

![JA6 Ten balls from four boxes](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

Each of $4$ boxes holds $3$ red and $2$ blue balls, all $20$ balls distinct. In how many ways can $10$ balls be chosen so that from each box at least one red and one blue ball are taken?

- **(A)** $21816$
- **(B)** $85536$
- **(C)** $12096$
- **(D)** $156816$

**What it tests:** How many from each box?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Each box gives at least two. That makes eight. Two more are spread: either both in one box, or in two boxes.

**2. What do the words tell me?**

- at least one of each → $2$ to $5$ balls per box
- ten in total → patterns $4,2,2,2$ and $3,3,2,2$

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Ways for a box with $2$, $3$, $4$ balls. Then the two patterns.**

**4. Which concept, and why?**

- choose: $\binom nk=\frac{n!}{k!(n-k)!}$: the order does not matter.

📖 **Not clear yet? Read:** [Lesson 10: Different things into groups](./00-learn.md#10-different-things-into-groups) · [Lesson 3: Choosing: the order falls away](./00-learn.md#3-choosing-the-order-falls-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Ways for a box with $2$, $3$, $4$ balls. Then the two patterns.**

**Step 1.** One box:

$$\underbrace{3\cdot2=6}_{\text{2 balls}}\qquad\underbrace{3\cdot2+3\cdot1=9}_{\text{3 balls}}\qquad\underbrace{1\cdot2+3\cdot1=5}_{\text{4 balls}}$$

**Step 2.** Patterns:

$$\underbrace{4\cdot5\cdot6^3}_{\text{4, 2, 2, 2}}+\underbrace{6\cdot9^2\cdot6^2}_{\text{3, 3, 2, 2}}=4320+17496=21816$$

**✅ Answer.** (A) $21816$

**🔍 Does it make sense?** $6=\binom42$: which two boxes give three ✓.

**🩺 Postmortem**

- **Where students slip:** Taking one red and one blue per box first and then any two of the rest: it counts many choices several times.
- **Remember:** At least one of each: work with exact numbers per box.

</details>

---

<a id="ja7"></a>
### JA7 · Numbers from a small bag

`JEE Advanced 2023 · Paper 2` · numerical value · ★★★

![JA7 Numbers from a small bag](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$X$ is the set of all five-digit numbers formed with digits taken from $1,2,2,2,4,4,0$. One is chosen at random. $p$ is the probability that it is a multiple of $20$, given that it is a multiple of $5$. Find $38p$.

**What it tests:** Given: the last digit is known.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** There is no $5$ in the bag. So a multiple of $5$ ends in $0$. It is a multiple of $20$ if the digit before is even. Only the digit $1$ spoils it.

**2. What do the words tell me?**

- given that → new total: numbers ending in $0$
- multiple of $20$ → last two digits $20$ or $40$

**3. What do I want, and what is equal to what?**

- I want: $38p$.
- **My strategy:** **Count the first four digits from $1,2,2,2,4,4$. Subtract those with $1$ at the end.**

**4. Which concept, and why?**

- repeated digits: $\frac{4!}{a!\thinspace b!\cdots}$ for each choice of digits.

📖 **Not clear yet? Read:** [Lesson 4: Twins in the row](./00-learn.md#4-twins-in-the-row) · [Statistics Probability, Lesson 7: What is a chance?](../10-statistics-probability/00-learn.md#7-what-is-a-chance)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Count the first four digits from $1,2,2,2,4,4$. Subtract those with $1$ at the end.**

**Step 1.** All with $0$ at the end:

$$\underbrace{4+6}_{\text{no 1: 2224, 2244}}+\underbrace{4+12+12}_{\text{with 1: 1222, 1224, 1244}}=38$$

**Step 2.** With $1$ in the fourth place, three from $2,2,2,4,4$:

$$1+3+3=7\ \Rightarrow\ p=\frac{38-7}{38}$$

**✅ Answer.** $31$

**🔍 Does it make sense?** The $38$ in the question confirms the total ✓.

**🩺 Postmortem**

- **Where students slip:** Counting all five-digit numbers: not needed.
- **Remember:** The question often contains the total: $38p$.

</details>

---

<a id="ja8"></a>
### JA8 · Two students with wishes

`JEE Advanced 2024 · Paper 1` · numerical value · ★★☆

![JA8 Two students with wishes](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

Nine students $s_1,\ldots,s_9$ are divided into teams $X,Y,Z$ of sizes $2,3,4$. $s_1$ must not be in $X$, $s_2$ not in $Y$. In how many ways?

**What it tests:** All, minus, minus, plus.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Without wishes it is one formula. Each wish forbids something, and one case is forbidden twice.

**2. What do the words tell me?**

- must not → prohibition: subtract
- both broken → was subtracted twice: add

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **Inclusion and exclusion.**

**4. Which concept, and why?**

- two prohibitions: All $-$ first $-$ second $+$ both.
- named teams: $\frac{9!}{2!\thinspace 3!\thinspace 4!}$

📖 **Not clear yet? Read:** [Lesson 7: Teams with wishes](./00-learn.md#7-teams-with-wishes) · [Lesson 11: Everything in the wrong place](./00-learn.md#11-everything-in-the-wrong-place) · [Lesson 10: Different things into groups](./00-learn.md#10-different-things-into-groups)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Inclusion and exclusion.**

**Step 1.** Count:

$$\underbrace{\frac{9!}{2!3!4!}}_{\text{all: 1260}}-\underbrace{\frac{8!}{1!3!4!}}_{\text{s1 in X: 280}}-\underbrace{\frac{8!}{2!2!4!}}_{\text{s2 in Y: 420}}+\underbrace{\frac{7!}{1!2!4!}}_{\text{both: 105}}=665$$

**✅ Answer.** $665$

**🔍 Does it make sense?** $s_1$ is in $X$ in $\frac29$ of all cases: $1260\cdot\frac29=280$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to add the $105$.
- **Remember:** Two prohibitions: $-\thinspace -\thinspace +$.

</details>

---

<a id="ja9"></a>
### JA9 · At least one digit exactly twice

`JEE Advanced 2025 · Paper 1` · numerical value · ★★★

![JA9 At least one digit exactly twice](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of all seven-digit numbers with digits $0,1,2$ (the first digit is not $0$). In how many elements of $S$ does at least one of the digits $0$ and $1$ appear exactly twice?

**What it tests:** Or means: minus both.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Two events: exactly two zeros, exactly two ones. Add, and take away the overlap. Watch the first digit.

**2. What do the words tell me?**

- at least one of → $|P|+|Q|-|P\cap Q|$
- first digit → $1$ or $2$

**3. What do I want, and what is equal to what?**

- I want: Number of elements.
- **My strategy:** **Zeros twice, ones twice, both.**

**4. Which concept, and why?**

- choose: $\binom nk=\frac{n!}{k!(n-k)!}$: the order does not matter.
- or: Do not count twice.

📖 **Not clear yet? Read:** [Lesson 4: Twins in the row](./00-learn.md#4-twins-in-the-row) · [Lesson 1: And means times, or means plus](./00-learn.md#1-and-means-times-or-means-plus) · [Sets Relations Functions, Lesson 3: Counting without counting twice](../01-sets-relations-functions/00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Zeros twice, ones twice, both.**

**Step 1.** Zeros:

$$\underbrace{\binom62}_{\text{places, not the first}}\cdot\underbrace{2^5}_{\text{others 1 or 2}}=480$$

**Step 2.** Ones:

$$\underbrace{6\cdot2^5}_{\text{1 first, one more}}+\underbrace{\binom62\cdot2^4}_{\text{2 first}}=192+240=432$$

**Step 3.** Both:

$$\underbrace{\binom62}_{\text{zeros}}\cdot\underbrace{\binom52}_{\text{ones among the rest}}=150\ \Rightarrow\ 480+432-150=762$$

**✅ Answer.** $762$

**🔍 Does it make sense?** For the ones: if $2$ stands first, both ones are among six places ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the two digits as equal: $0$ must not stand first.
- **Remember:** Zero is special: treat it alone.

</details>

---

<a id="ja10"></a>
### JA10 · Red pens decide everything

`JEE Advanced 2026 · Paper 1` · numerical value · ★★☆

![JA10 Red pens decide everything](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $10$ identical red and $14$ identical blue pens be given to four persons so that each gets $6$ pens?

**What it tests:** One colour is enough.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** If a person has $r$ red pens, the blue ones are $6-r$. So only the red pens need to be shared, with at most $6$ each.

**2. What do the words tell me?**

- each gets $6$ → blue is fixed by red
- at most $6$ red → subtract those with $7$ or more

**3. What do I want, and what is equal to what?**

- I want: Number of ways.
- **My strategy:** **$r_1+r_2+r_3+r_4=10$ with $0\le r_i\le6$.**

**4. Which concept, and why?**

- stars and bars: $n$ equal things to $k$ persons: $\binom{n+k-1}{k-1}$. Each at least one: $\binom{n-1}{k-1}$.
- the opposite: Wanted = all $-$ unwanted.

📖 **Not clear yet? Read:** [Lesson 9: Stars and bars](./00-learn.md#9-stars-and-bars)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$r_1+r_2+r_3+r_4=10$ with $0\le r_i\le6$.**

**Step 1.** All:

$$\underbrace{\binom{13}3}_{\text{10 stars, 3 bars}}=286$$

**Step 2.** One person has $7$ or more: give $7$ first, $3$ are left:

$$4\cdot\underbrace{\binom63}_{\text{3 stars, 3 bars}}=80\ \Rightarrow\ 286-80=206$$

**✅ Answer.** $206$

**🔍 Does it make sense?** Two persons with $7$ would need $14$ red pens: impossible ✓.

**🩺 Postmortem**

- **Where students slip:** Counting the blue pens as well and multiplying.
- **Remember:** Upper limit: give the forbidden amount first, subtract.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2016 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The questions of 2016 and 2019 are not in our paper folder and are retold from well-known versions. The papers up to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
