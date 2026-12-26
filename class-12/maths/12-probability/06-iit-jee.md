# Probability — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Late at the exam · [JM2](#jm2) Two letters on an envelope · [JM3](#jm3) What is in the bag? · [JM4](#jm4) At least seven · [JM5](#jm5) One ball travels · [JM6](#jm6) The lost card · [JM7](#jm7) Two conditional chances · [JM8](#jm8) Given: A or not B · [JM9](#jm9) Infinitely many values · [JM10](#jm10) Tail after head

**🟥 JEE Advanced** — [JA1](#ja1) Until something happens · [JA2](#ja2) Limits for probabilities · [JA3](#ja3) A fair game · [JA4](#ja4) Four boxes · [JA5](#ja5) Two equal in a row · [JA6](#ja6) Chances on a straight line · [JA7](#ja7) Nobody solves it · [JA8](#ja8) The third machine · [JA9](#ja9) Same share of red · [JA10](#ja10) Books on a shelf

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
| given that | new whole: divide by the condition |
| which box did it come from | this branch over all fitting branches |
| with replacement, $n$ times | binomial |
| at least | opposite, or few cases |
| until | only the results that end the game |
| constant $k$ in a distribution | total sum $1$ |
| fair game | $P(X\gt Y)=\frac12(1-P(X=Y))$ |
| percent | take $100$ pieces and count |

Read the condition twice. Most wrong options are the answer **without** the condition.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Late at the exam

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★☆☆

![JM1 Late at the exam](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A candidate goes by bus, scooter or car with probabilities $\frac25,\frac15,\frac25$. The probabilities of being late are $\frac15,\frac13,\frac14$. Given that the candidate was late, the probability that he went by bus is

- **(A)** $\frac{11}{37}$
- **(B)** $\frac{12}{37}$
- **(C)** $\frac{13}{37}$
- **(D)** $\frac{14}{37}$

**What it tests:** Look back in the tree.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** "Given that he was late": only the three late branches count. The bus branch divided by all three.

**2. What do the words tell me?**

- given that → new whole: all late branches

**3. What do I want, and what is equal to what?**

- I want: A conditional probability.
- **My strategy:** **Three branches, then bus over sum.**

**4. Which concept, and why?**

- tree: along a branch multiply, different branches add.
- looking back: $\frac{\text{this branch}}{\text{sum of all fitting branches}}$

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#4-looking-back) · [Lesson 2: Trees](./00-learn.md#2-trees)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Three branches, then bus over sum.**

**Step 1.** Branches:

$$\underbrace{\tfrac25\cdot\tfrac15}_{\text{bus: 2/25}},\quad\underbrace{\tfrac15\cdot\tfrac13}_{\text{scooter: 1/15}},\quad\underbrace{\tfrac25\cdot\tfrac14}_{\text{car: 1/10}}$$

**Step 2.** Times $150$: $12,\ 10,\ 15$.

$$\frac{12}{12+10+15}=\frac{12}{37}$$

**✅ Answer.** (B) $\frac{12}{37}$

**🔍 Does it make sense?** The scooter is most often late, but rarely used ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $\frac2{25}$: this is "bus **and** late".
- **Remember:** Make whole numbers first: then only a ratio is left.

</details>

---

<a id="jm2"></a>
### JM2 · Two letters on an envelope

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★★☆

![JM2 Two letters on an envelope](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A letter came either from KANPUR or from ANANTPUR. On the envelope only two consecutive letters, AN, are visible. The probability that it came from ANANTPUR is

- **(A)** $\frac7{10}$
- **(B)** $\frac{10}{17}$
- **(C)** $\frac{12}{19}$
- **(D)** $\frac7{19}$

**What it tests:** Count neighbouring pairs in each word.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** KANPUR has five neighbouring pairs, ANANTPUR has seven. In how many of them do you read AN?

**2. What do the words tell me?**

- two consecutive letters → pairs of neighbours: word length minus one

**3. What do I want, and what is equal to what?**

- I want: A conditional probability.
- **My strategy:** **Chance of AN in each word, then look back.**

**4. Which concept, and why?**

- looking back: $\frac{\text{this branch}}{\text{sum of all fitting branches}}$

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#4-looking-back)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Chance of AN in each word, then look back.**

**Step 1.** KANPUR: KA, **AN**, NP, PU, UR: $\frac15$. ANANTPUR: **AN**, NA, **AN**, NT, TP, PU, UR: $\frac27$.

**Step 2.** 

$$\frac{\underbrace{\tfrac27}_{\text{ANANTPUR}}}{\tfrac27+\underbrace{\tfrac15}_{\text{KANPUR}}}=\frac{10}{10+7}=\frac{10}{17}$$

**✅ Answer.** (B) $\frac{10}{17}$

**🔍 Does it make sense?** More than one half: AN stands there twice ✓.

**🩺 Postmortem**

- **Where students slip:** Counting letters instead of pairs.
- **Remember:** Both towns are equally likely before: the halves cancel.

</details>

---

<a id="jm3"></a>
### JM3 · What is in the bag?

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★★★

![JM3 What is in the bag?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A bag has $10$ balls, $k$ red and $10-k$ black, $0\le k\le10$ (all $k$ equally likely). Three balls are drawn without replacement and all are black. The probability that the bag has $1$ red and $9$ black balls is

- **(A)** $\frac7{110}$
- **(B)** $\frac7{11}$
- **(C)** $\frac7{55}$
- **(D)** $\frac{14}{55}$

**What it tests:** Eleven branches, but one sum.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** For each $k$ the chance is $\binom{10-k}3$ over $\binom{10}3$. The denominators cancel. The sum of the binomial coefficients has a famous short form.

**2. What do the words tell me?**

- nothing is known about $k$ → all values equally likely

**3. What do I want, and what is equal to what?**

- I want: A conditional probability.
- **My strategy:** **$\binom93$ over the sum of all $\binom j3$.**

**4. Which concept, and why?**

- looking back: $\frac{\text{this branch}}{\text{sum of all fitting branches}}$
- hockey stick: $\binom33+\binom43+\ldots+\binom n3=\binom{n+1}4$

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#4-looking-back)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **$\binom93$ over the sum of all $\binom j3$.**

**Step 1.** 

$$\frac{\binom93}{\underbrace{\binom{10}3+\binom93+\ldots+\binom33}_{\text{hockey stick}}}=\frac{84}{\binom{11}4}=\frac{84}{330}=\frac{14}{55}$$

**✅ Answer.** (D) $\frac{14}{55}$

**🔍 Does it make sense?** For $k=0$: $\frac{120}{330}=\frac4{11}$, larger, as expected ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $k=0$ in the sum.
- **Remember:** Sum of binomials along a diagonal: one step down.

</details>

---

<a id="jm4"></a>
### JM4 · At least seven

`JEE Main 2026 · 24 January, Shift 1` · single correct · ★☆☆

![JM4 At least seven](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

From a lot with $10$ defective and $90$ good bulbs, $8$ bulbs are taken one by one with replacement. The probability of at least $7$ defective bulbs is

- **(A)** $\frac{73}{10^8}$
- **(B)** $\frac{67}{10^8}$
- **(C)** $\frac7{10^7}$
- **(D)** $\frac{81}{10^8}$

**What it tests:** Seven or eight.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** With replacement the chance stays $\frac1{10}$. So it is the same trial eight times. Two cases.

**2. What do the words tell me?**

- with replacement → same chance each time: binomial
- at least $7$ → $7$ or $8$

**3. What do I want, and what is equal to what?**

- I want: The probability.
- **My strategy:** **Two terms of the binomial distribution.**

**4. Which concept, and why?**

- the same trial many times: $P(X=r)=\binom nr p^r(1-p)^{n-r}$

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#8-the-same-trial-many-times)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Two terms of the binomial distribution.**

**Step 1.** 

$$\underbrace{\binom87\Big(\tfrac1{10}\Big)^7\tfrac9{10}}_{\text{exactly 7: 72}}+\underbrace{\Big(\tfrac1{10}\Big)^8}_{\text{exactly 8: 1}}=\frac{73}{10^8}$$

**✅ Answer.** (A) $\frac{73}{10^8}$

**🔍 Does it make sense?** $72+1=73$ parts of $10^8$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $\binom87$: the good bulb can come at any place.
- **Remember:** Rare cases: two terms are enough.

</details>

---

<a id="jm5"></a>
### JM5 · One ball travels

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★☆☆

![JM5 One ball travels](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

Bag A has $9$ white and $8$ black balls, bag B has $6$ white and $4$ black balls. One ball from B is put into A. Then a ball is drawn from A. The probability that it is white is $\frac pq$ with $\gcd(p,q)=1$. Then $p+q$ is

- **(A)** $24$
- **(B)** $22$
- **(C)** $23$
- **(D)** $21$

**What it tests:** Two branches: which ball travelled?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** After the transfer A has $18$ balls: $10$ white or $9$ white. Weight both cases.

**2. What do the words tell me?**

- transferred ball unknown → tree with two branches

**3. What do I want, and what is equal to what?**

- I want: $p+q$.
- **My strategy:** **Tree: white or black travelled.**

**4. Which concept, and why?**

- tree: along a branch multiply, different branches add.

📖 **Not clear yet? Read:** [Lesson 2: Trees](./00-learn.md#2-trees)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Tree: white or black travelled.**

**Step 1.** 

$$\underbrace{\tfrac6{10}\cdot\tfrac{10}{18}}_{\text{white travelled}}+\underbrace{\tfrac4{10}\cdot\tfrac9{18}}_{\text{black travelled}}=\frac{96}{180}=\frac8{15}$$

**Step 2.** $8+15=23$

**✅ Answer.** (C) $23$

**🔍 Does it make sense?** Short way: mean number of white balls $9.6$ out of $18$ ✓.

**🩺 Postmortem**

- **Where students slip:** Leaving $17$ balls in bag A.
- **Remember:** Mean number of white balls over all balls gives the same.

</details>

---

<a id="jm6"></a>
### JM6 · The lost card

`JEE Main 2025 · 4 April, Shift 2` · numerical value · ★★☆

![JM6 The lost card](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A card of a pack of $52$ is lost. From the remaining $51$ cards $n$ are drawn, all are spades. The probability that the lost card is a spade is $\frac{11}{50}$. Find $n$.

**What it tests:** The lost card is one of the unseen cards.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** You have seen $n$ spades. Unseen are $52-n$ cards, with $13-n$ spades. The lost card is just any of the unseen ones. No long Bayes formula.

**2. What do the words tell me?**

- all $n$ are spades → $13-n$ spades are unseen

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **Unseen spades over unseen cards.**

**4. Which concept, and why?**

- symmetry: Before you look, every unseen place is equal.

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#4-looking-back) · [Lesson 1: The world gets smaller](./00-learn.md#1-the-world-gets-smaller)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Unseen spades over unseen cards.**

**Step 1.** 

$$\frac{\underbrace{13-n}_{\text{unseen spades}}}{\underbrace{52-n}_{\text{unseen cards}}}=\frac{11}{50}\ \Rightarrow\ 650-50n=572-11n\ \Rightarrow\ n=2$$

**✅ Answer.** $2$

**🔍 Does it make sense?** $\frac{11}{50}$ with $n=2$ at once ✓.

**🩺 Postmortem**

- **Where students slip:** Writing Bayes with binomials: right, but ten times as long.
- **Remember:** Think of the unseen cards.

</details>

---

<a id="jm7"></a>
### JM7 · Two conditional chances

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM7 Two conditional chances](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$P(A\cap B)=0.1$, and $P(A\mid B)$, $P(B\mid A)$ are the roots of $12x^2-7x+1=0$. Then $\frac{P(\bar A\cup\bar B)}{P(\bar A\cap\bar B)}$ is

- **(A)** $\frac43$
- **(B)** $\frac74$
- **(C)** $\frac94$
- **(D)** $\frac53$

**What it tests:** Find $P(A)$ and $P(B)$, then the complements.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The roots are $\frac13$ and $\frac14$. Dividing $0.1$ by them gives $0.3$ and $0.4$. Which is which does not matter.

**2. What do the words tell me?**

- $\bar A\cup\bar B$ → not both: $1-P(A\cap B)$
- $\bar A\cap\bar B$ → none: $1-P(A\cup B)$

**3. What do I want, and what is equal to what?**

- I want: A ratio.
- **My strategy:** **Roots, $P(A)$, $P(B)$, then "not both" over "none".**

**4. Which concept, and why?**

- smaller world: $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$: only $B$ counts as the whole.
- opposites: "not both" and "none" are different.

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#1-the-world-gets-smaller)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Roots, $P(A)$, $P(B)$, then "not both" over "none".**

**Step 1.** 

$$P(B)=\frac{0.1}{1/3}=0.3,\qquad P(A)=\frac{0.1}{1/4}=0.4$$

**Step 2.** 

$$\frac{\underbrace{1-0.1}_{\text{not both}}}{\underbrace{1-(0.3+0.4-0.1)}_{\text{none}}}=\frac{0.9}{0.4}=\frac94$$

**✅ Answer.** (C) $\frac94$

**🔍 Does it make sense?** "Not both" is more likely than "none": ratio above $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Mixing up $\bar A\cup\bar B$ and $\bar A\cap\bar B$.
- **Remember:** Say it in words: not both, none.

</details>

---

<a id="jm8"></a>
### JM8 · Given: A or not B

`JEE Main 2025 · 8 April, Shift 2` · single correct · ★★☆

![JM8 Given: A or not B](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$P(A)=0.7$, $P(B)=0.4$, $P(A\cap\bar B)=0.5$. Then $P\big(B\mid(A\cup\bar B)\big)$ is

- **(A)** $\frac13$
- **(B)** $\frac12$
- **(C)** $\frac14$
- **(D)** $\frac16$

**What it tests:** Draw the four fields.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Two circles make four fields. Fill in the numbers. The condition "$A$ or not $B$" covers three of them.

**2. What do the words tell me?**

- $A\cup\bar B$ → everything except "only $B$"

**3. What do I want, and what is equal to what?**

- I want: A conditional probability.
- **My strategy:** **Fields: only $A$, both, only $B$, none.**

**4. Which concept, and why?**

- smaller world: $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$: only $B$ counts as the whole.

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#1-the-world-gets-smaller)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Fields: only $A$, both, only $B$, none.**

**Step 1.** Fields:

$$\underbrace{0.5}_{\text{only A}},\quad\underbrace{0.2}_{\text{both}},\quad\underbrace{0.2}_{\text{only B}},\quad\underbrace{0.1}_{\text{none}}$$

**Step 2.** Condition: $1-0.2=0.8$. In it $B$ has only the field "both":

$$\frac{0.2}{0.8}=\frac14$$

**✅ Answer.** (C) $\frac14$

**🔍 Does it make sense?** $0.5+0.2+0.2+0.1=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing $P(B)=0.4$ by $0.8$: the part "only $B$" is not in the condition.
- **Remember:** Four fields solve every question with two events.

</details>

---

<a id="jm9"></a>
### JM9 · Infinitely many values

`JEE Main 2025 · 3 April, Shift 2` · single correct · ★★☆

![JM9 Infinitely many values](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$P(X=x)=k(x+1)3^{-x}$ for $x=0,1,2,3,\ldots$ with a constant $k$. Then $P(X\ge3)$ is

- **(A)** $\frac19$
- **(B)** $\frac8{27}$
- **(C)** $\frac7{27}$
- **(D)** $\frac49$

**What it tests:** The sum of all chances is $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** First $k$ from an infinite sum. Then "at least $3$" by the opposite: only $x=0,1,2$.

**2. What do the words tell me?**

- constant $k$ → total sum $1$
- $X\ge3$ → $1-P(0,1,2)$

**3. What do I want, and what is equal to what?**

- I want: The probability.
- **My strategy:** **$k$ from the sum, then the opposite.**

**4. Which concept, and why?**

- sum with a counting factor: $1+2r+3r^2+\ldots=\frac1{(1-r)^2}$

📖 **Not clear yet? Read:** [Lesson 5: A number that depends on luck](./00-learn.md#5-a-number-that-depends-on-luck)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$k$ from the sum, then the opposite.**

**Step 1.** 

$$k\cdot\underbrace{\frac1{(1-\frac13)^2}}_{\text{9/4}}=1\ \Rightarrow\ k=\tfrac49$$

**Step 2.** 

$$P(X\le2)=\tfrac49\Big(\underbrace{1+\tfrac23+\tfrac39}_{\text{= 2}}\Big)=\tfrac89\ \Rightarrow\ \tfrac19$$

**✅ Answer.** (A) $\frac19$

**🔍 Does it make sense?** $x=3$ alone: $\frac49\cdot\frac4{27}=0.066$, less than $\frac19$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using the simple geometric sum $\frac1{1-r}$.
- **Remember:** At least: opposite.

</details>

---

<a id="jm10"></a>
### JM10 · Tail after head

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★☆☆

![JM10 Tail after head](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A coin is tossed three times. $X$ is the number of times a tail follows a head. $\mu$ and $\sigma^2$ are mean and variance of $X$. Then $64(\mu+\sigma^2)$ is

- **(A)** $64$
- **(B)** $32$
- **(C)** $51$
- **(D)** $48$

**What it tests:** Eight outcomes: write them down.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** With three tosses HT can appear at most once. So $X$ is $0$ or $1$. Count.

**2. What do the words tell me?**

- tail follows head → HT side by side

**3. What do I want, and what is equal to what?**

- I want: A number.
- **My strategy:** **List, count, mean, variance.**

**4. Which concept, and why?**

- variance: $E(X^2)-\big(E(X)\big)^2$
- only $0$ and $1$: mean $p$, variance $p(1-p)$

📖 **Not clear yet? Read:** [Lesson 5: A number that depends on luck](./00-learn.md#5-a-number-that-depends-on-luck) · [Lesson 7: How wide?](./00-learn.md#7-how-wide)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **List, count, mean, variance.**

**Step 1.** With HT: HHT, HTH, HTT, THT: four of eight. $p=\frac12$.

**Step 2.** 

$$64\Big(\underbrace{\tfrac12}_{\text{mean}}+\underbrace{\tfrac14}_{\text{variance}}\Big)=48$$

**✅ Answer.** (D) $48$

**🔍 Does it make sense?** Without HT: HHH, THH, TTH, TTT ✓.

**🩺 Postmortem**

- **Where students slip:** Counting HTH twice because of TH.
- **Remember:** Values $0$ and $1$: variance $p(1-p)$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Until something happens

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA1 Until something happens](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Two fair dice are rolled together again and again until the sum is a prime number or a perfect square. Suppose the sum is a perfect square before it is a prime number. $p$ is the probability that this perfect square is odd. Find $14p$.

**What it tests:** Everything else is only waiting.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** We know: the last roll is a perfect square, so $4$ or $9$. The rolls before do not matter. Compare the two sums only.

**2. What do the words tell me?**

- square before prime → the world is only $\{4,9\}$

**3. What do I want, and what is equal to what?**

- I want: $14p$.
- **My strategy:** **Ways for $4$ and ways for $9$.**

**4. Which concept, and why?**

- only the last step: Waiting rolls cancel. Compare the chances of the final results.

📖 **Not clear yet? Read:** [Lesson 10: Only the last step](./00-learn.md#10-only-the-last-step) · [Lesson 1: The world gets smaller](./00-learn.md#1-the-world-gets-smaller)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Ways for $4$ and ways for $9$.**

**Step 1.** Sum $4$: $3$ ways. Sum $9$: $4$ ways.

$$p=\frac{\underbrace{4}_{\text{odd square 9}}}{\underbrace{3+4}_{\text{all squares}}}=\frac47$$

**Step 2.** $14p=8$

**✅ Answer.** $8$

**🔍 Does it make sense?** The factor $14$ is made for the $7$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the long series with waiting rolls and primes.
- **Remember:** "Until": only the results that end the game count.

</details>

---

<a id="ja2"></a>
### JA2 · Limits for probabilities

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★★

![JA2 Limits for probabilities](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$P(E)=\frac18$, $P(F)=\frac16$, $P(G)=\frac14$, $P(E\cap F\cap G)=\frac1{10}$. $H^c$ is the complement of $H$. Which are true?

- **(A)** $P(E\cap F\cap G^c)\le\frac1{40}$
- **(B)** $P(E^c\cap F\cap G)\le\frac1{15}$
- **(C)** $P(E\cup F\cup G)\le\frac{13}{24}$
- **(D)** $P(E^c\cap F^c\cap G^c)\le\frac5{12}$

**What it tests:** You cannot know the fields, only their limits.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** A cut of two events is not larger than the smaller event. Take away the common part $\frac1{10}$. For the union use the sum as an upper limit.

**2. What do the words tell me?**

- $E\cap F\cap G^c$ → $P(E\cap F)-P(E\cap F\cap G)$

**3. What do I want, and what is equal to what?**

- I want: Check four inequalities.
- **My strategy:** **Largest possible value of each field.**

**4. Which concept, and why?**

- limits: $P(E\cap F)\le\min$, and $P(E\cup F\cup G)\le$ sum.

📖 **Not clear yet? Read:** [Lesson 11: One proof after the other](./00-learn.md#11-one-proof-after-the-other) · [Lesson 1: The world gets smaller](./00-learn.md#1-the-world-gets-smaller)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Largest possible value of each field.**

**Step 1.** (A)

$$P(E\cap F)-\tfrac1{10}\le\underbrace{\tfrac18}_{\text{smaller event E}}-\tfrac1{10}=\tfrac1{40}:\ \text{yes}$$

**Step 2.** (B)

$$P(F\cap G)-\tfrac1{10}\le\tfrac16-\tfrac1{10}=\tfrac1{15}:\ \text{yes}$$

**Step 3.** (C) sum $\frac18+\frac16+\frac14=\frac{13}{24}$: yes.

**Step 4.** (D) none of them: $1-P(\text{union})\ge\frac{11}{24}\gt\frac5{12}$: no.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $\frac{11}{24}$ against $\frac{10}{24}$: a narrow trap ✓.

**🩺 Postmortem**

- **Where students slip:** (D): the limit goes in the other direction.
- **Remember:** Union has an upper limit, so "none" has a lower limit.

</details>

---

<a id="ja3"></a>
### JA3 · A fair game

`JEE Advanced 2022 · Paper 1` · matching list · ★★★

![JA3 A fair game](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Two players roll one fair die each in every round. The larger number gets $5$ points, the other $0$; if equal, both get $2$. $X_i$, $Y_i$ are the total scores of the players after round $i$. (I) $P(X_2\ge Y_2)$, (II) $P(X_2\gt Y_2)$, (III) $P(X_3=Y_3)$, (IV) $P(X_3\gt Y_3)$. Match with P: $\frac38$, Q: $\frac{11}{16}$, R: $\frac5{16}$, S: $\frac{355}{864}$, T: $\frac{77}{432}$.

- **(A)** I-Q, II-R, III-T, IV-S
- **(B)** I-Q, II-R, III-T, IV-T
- **(C)** I-P, II-R, III-Q, IV-S
- **(D)** I-P, II-R, III-Q, IV-T

**What it tests:** Symmetry: calculate only the draws.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Both players are equal. So "larger" and "smaller" have the same chance: (1 minus draw) over $2$. So find the chance of equal total after two and three rounds.

**2. What do the words tell me?**

- fair game → $P(X\gt Y)=\frac{1-P(X=Y)}2$

**3. What do I want, and what is equal to what?**

- I want: The right matching.
- **My strategy:** **One round: win $\frac5{12}$, equal $\frac16$, lose $\frac5{12}$. Then equal totals.**

**4. Which concept, and why?**

- tree: along a branch multiply, different branches add.
- symmetry: exchange the players: nothing changes.

📖 **Not clear yet? Read:** [Lesson 2: Trees](./00-learn.md#2-trees) · [Lesson 3: One tells nothing about the other](./00-learn.md#3-one-tells-nothing-about-the-other)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **One round: win $\frac5{12}$, equal $\frac16$, lose $\frac5{12}$. Then equal totals.**

**Step 1.** Two rounds equal:

$$\underbrace{\tfrac16\cdot\tfrac16}_{\text{both equal}}+\underbrace{2\cdot\tfrac5{12}\cdot\tfrac5{12}}_{\text{one win each}}=\tfrac38$$

(II) $\frac{1-3/8}2=\frac5{16}$: R. (I) $\frac5{16}+\frac38=\frac{11}{16}$: Q.

**Step 2.** Three rounds equal:

$$\underbrace{\tfrac1{216}}_{\text{three draws}}+\underbrace{6\cdot\tfrac5{12}\cdot\tfrac5{12}\cdot\tfrac16}_{\text{win, lose, equal}}=\tfrac{77}{432}$$

T. (IV) $\frac12\big(1-\frac{77}{432}\big)=\frac{355}{864}$: S.

**✅ Answer.** (A)

**🔍 Does it make sense?** $\frac5{12}+\frac16+\frac5{12}=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the $6$ orders of win, lose, equal.
- **Remember:** Two equal players: half of "not equal".

</details>

---

<a id="ja4"></a>
### JA4 · Four boxes

`JEE Advanced 2022 · Paper 2` · single correct · ★★☆

![JA4 Four boxes](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

Box I: $8$ red, $3$ blue, $5$ green. Box II: $24$ red, $9$ blue, $15$ green. Box III: $1$ blue, $12$ green, $3$ yellow. Box IV: $10$ green, $16$ orange, $6$ white. A ball is drawn from Box I. If it is red, the second ball comes from Box II, if blue from Box III, if green from Box IV. The probability that one of the balls is white, given that at least one is green, is

- **(A)** $\frac{15}{256}$
- **(B)** $\frac3{16}$
- **(C)** $\frac5{52}$
- **(D)** $\frac18$

**What it tests:** White is possible in one branch only.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** White is only in Box IV, and Box IV is opened only after green. So "white" already contains "green". Then divide by all ways with a green ball.

**2. What do the words tell me?**

- given at least one green → red-green, blue-green, or green first

**3. What do I want, and what is equal to what?**

- I want: A conditional probability.
- **My strategy:** **Tree with three branches.**

**4. Which concept, and why?**

- tree: along a branch multiply, different branches add.
- smaller world: $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$: only $B$ counts as the whole.

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#1-the-world-gets-smaller) · [Lesson 2: Trees](./00-learn.md#2-trees) · [Lesson 4: Looking back](./00-learn.md#4-looking-back)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Tree with three branches.**

**Step 1.** White: $\frac5{16}\cdot\frac6{32}=\frac{15}{256}$.

**Step 2.** At least one green:

$$\underbrace{\tfrac8{16}\cdot\tfrac{15}{48}}_{\text{red: 10/64}}+\underbrace{\tfrac3{16}\cdot\tfrac{12}{16}}_{\text{blue: 9/64}}+\underbrace{\tfrac5{16}}_{\text{green first: 20/64}}=\tfrac{39}{64}$$

**Step 3.** 

$$\frac{15}{256}:\frac{39}{64}=\frac{15}{156}=\frac5{52}$$

**✅ Answer.** (C) $\frac5{52}$

**🔍 Does it make sense?** (A) $\frac{15}{256}$ is the answer without the condition: a prepared trap ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at $\frac{15}{256}$.
- **Remember:** First check: is the event already inside the condition?

</details>

---

<a id="ja5"></a>
### JA5 · Two equal in a row

`JEE Advanced 2023 · Paper 2` · single correct · ★★★

![JA5 Two equal in a row](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A coin with $P(\text{head})=\frac13$ is tossed until two consecutive tosses are equal. The probability that the experiment stops with heads is

- **(A)** $\frac13$
- **(B)** $\frac5{21}$
- **(C)** $\frac4{21}$
- **(D)** $\frac27$

**What it tests:** Until the end the results alternate.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** So there are only two kinds of sequences that end with HH: starting with H or with T. Each is a geometric series with the ratio $P(H)P(T)$.

**2. What do the words tell me?**

- stops with heads → ends with HH, before that alternating

**3. What do I want, and what is equal to what?**

- I want: The probability.
- **My strategy:** **Two series: HH, THH and longer ones with pairs in front.**

**4. Which concept, and why?**

- geometric series: $\frac{\text{first}}{1-\text{ratio}}$
- tree: along a branch multiply, different branches add.

📖 **Not clear yet? Read:** [Lesson 9: Who is first?](./00-learn.md#9-who-is-first) · [Lesson 10: Only the last step](./00-learn.md#10-only-the-last-step)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Two series: HH, THH and longer ones with pairs in front.**

**Step 1.** 

$$\frac{\underbrace{\tfrac13\cdot\tfrac13}_{\text{HH}}+\underbrace{\tfrac23\cdot\tfrac13\cdot\tfrac13}_{\text{THH}}}{1-\underbrace{\tfrac13\cdot\tfrac23}_{\text{one more pair}}}=\frac{\frac5{27}}{\frac79}=\frac5{21}$$

**✅ Answer.** (B) $\frac5{21}$

**🔍 Does it make sense?** Tails: $\frac{\frac49+\frac4{27}}{\frac79}=\frac{16}{21}$, together $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the sequences that begin with T.
- **Remember:** Alternating game: pairs give the ratio.

</details>

---

<a id="ja6"></a>
### JA6 · Chances on a straight line

`JEE Advanced 2024 · Paper 1` · numerical value · ★★☆

![JA6 Chances on a straight line](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$X$ takes the values $0,1,2,3,4$. The points $(x,P(X=x))$ lie on one straight line. The mean of $X$ is $\frac52$, the variance is $\alpha$. Find $24\alpha$.

**What it tests:** Two letters, two conditions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** $P(X=x)=ax+b$. The total is $1$ and the mean is $\frac52$: this gives $a$ and $b$.

**2. What do the words tell me?**

- on a straight line → $P(X=x)=ax+b$

**3. What do I want, and what is equal to what?**

- I want: $24\alpha$.
- **My strategy:** **Sum $1$, mean $\frac52$, then the variance.**

**4. Which concept, and why?**

- variance: $E(X^2)-\big(E(X)\big)^2$
- sums: $0+\ldots+4=10$, squares $30$, cubes $100$

📖 **Not clear yet? Read:** [Lesson 5: A number that depends on luck](./00-learn.md#5-a-number-that-depends-on-luck) · [Lesson 6: The balance point](./00-learn.md#6-the-balance-point) · [Lesson 7: How wide?](./00-learn.md#7-how-wide)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Sum $1$, mean $\frac52$, then the variance.**

**Step 1.** 

$$\underbrace{10a+5b=1}_{\text{total}},\qquad\underbrace{30a+10b=\tfrac52}_{\text{mean}}\ \Rightarrow\ a=\tfrac1{20},\ b=\tfrac1{10}$$

**Step 2.** 

$$E(X^2)=\underbrace{100a}_{\text{cubes}}+\underbrace{30b}_{\text{squares}}=5+3=8$$

**Step 3.** $\alpha=8-\frac{25}4=\frac74$: $24\alpha=42$

**✅ Answer.** $42$

**🔍 Does it make sense?** Chances $\frac2{20},\frac3{20},\frac4{20},\frac5{20},\frac6{20}$: sum $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to subtract the squared mean.
- **Remember:** Distribution with letters: total $1$ is always the first equation.

</details>

---

<a id="ja7"></a>
### JA7 · Nobody solves it

`JEE Advanced 2025 · Paper 1` · single correct · ★★☆

![JA7 Nobody solves it](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

Three students $S_1,S_2,S_3$ get a problem. $U$: at least one can solve it. $V$: $S_1$ can solve it, given that neither $S_2$ nor $S_3$ can. $W$: $S_2$ can solve it and $S_3$ cannot. $T$: $S_3$ can solve it. $P(U)=\frac12$, $P(V)=\frac1{10}$, $P(W)=\frac1{12}$. Then $P(T)$ is

- **(A)** $\frac{13}{36}$
- **(B)** $\frac13$
- **(C)** $\frac{19}{60}$
- **(D)** $\frac14$

**What it tests:** Ask for the opposite of $T$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** "$S_3$ cannot" splits into two parts: $S_2$ can (that is $W$), or $S_2$ cannot either. The second part comes from $U$ and $V$.

**2. What do the words tell me?**

- at least one → opposite: nobody
- given that neither → $P(S_1\text{ cannot}\mid\ldots)=\frac9{10}$

**3. What do I want, and what is equal to what?**

- I want: $P(T)$.
- **My strategy:** **Nobody $=\frac12$. Go back to "neither $S_2$ nor $S_3$".**

**4. Which concept, and why?**

- smaller world: $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$: only $B$ counts as the whole.

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#1-the-world-gets-smaller) · [Lesson 11: One proof after the other](./00-learn.md#11-one-proof-after-the-other)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Nobody $=\frac12$. Go back to "neither $S_2$ nor $S_3$".**

**Step 1.** 

$$\underbrace{\tfrac12}_{\text{nobody}}=\tfrac9{10}\cdot P(\text{neither }S_2\text{ nor }S_3)\ \Rightarrow\ \tfrac59$$

**Step 2.** 

$$P(S_3\text{ cannot})=\underbrace{\tfrac59}_{\text{S2 cannot}}+\underbrace{\tfrac1{12}}_{\text{S2 can: W}}=\tfrac{23}{36}$$

**Step 3.** $P(T)=\frac{13}{36}$

**✅ Answer.** (A) $\frac{13}{36}$

**🔍 Does it make sense?** No independence was needed ✓. The paper prints A.

**🩺 Postmortem**

- **Where students slip:** Assuming that the students are independent: the question does not say it.
- **Remember:** Work with "cannot": it splits cleanly.

</details>

---

<a id="ja8"></a>
### JA8 · The third machine

`JEE Advanced 2025 · Paper 2` · numerical value · ★★☆

![JA8 The third machine](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

Units $M_1,M_2,M_3$ make bulbs in the ratio $2:2:1$. Of all bulbs $20\%$ are defective, of the bulbs of $M_1$ $15\%$. If a random bulb is defective, the probability that it is from $M_2$ is $\frac25$. Find the probability that a bulb from $M_3$ is defective.

**What it tests:** Take $100$ bulbs.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** With $100$ bulbs all sentences become whole numbers: $40,40,20$ bulbs and $20$ defective ones. Then only subtract.

**2. What do the words tell me?**

- $20\%$ of all → $20$ defective bulbs
- $\frac25$ of the defective ones → $8$ from $M_2$

**3. What do I want, and what is equal to what?**

- I want: A probability.
- **My strategy:** **Count defective bulbs of each unit.**

**4. Which concept, and why?**

- count instead of formula: Bayes with $100$ or $1000$ pieces is only counting.

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#4-looking-back)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Count defective bulbs of each unit.**

**Step 1.** 

$$\underbrace{20}_{\text{all defective}}-\underbrace{6}_{\text{15 percent of 40}}-\underbrace{8}_{\text{2/5 of 20}}=6$$

**Step 2.** $M_3$ made $20$ bulbs: $\frac6{20}=0.3$.

**✅ Answer.** $0.3$

**🔍 Does it make sense?** The paper prints $0.27$ to $0.33$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing $6$ by $100$.
- **Remember:** Percent and Bayes: take $100$ pieces.

</details>

---

<a id="ja9"></a>
### JA9 · Same share of red

`JEE Advanced 2026 · Paper 1` · one or more correct · ★☆☆

![JA9 Same share of red](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

Box I has $6$ red and $9$ green balls, Box II $8$ red and $12$ green balls. All are mixed and one ball is drawn. $E_1$, $E_2$: it belonged to Box I, Box II. $F_1$, $F_2$: it is red, green. Which are true?

- **(A)** $E_1$ and $F_1$ are independent
- **(B)** $E_2$ and $F_2$ are dependent
- **(C)** $P(F_1\mid E_1)=P(F_1\mid E_2)$
- **(D)** $P(F_1\mid E_1)\gt P(F_2\mid E_2)$

**What it tests:** Compare the shares.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** In both boxes the share of red is $\frac25$. So the colour tells nothing about the box: independent. This answers all four.

**2. What do the words tell me?**

- independent → the same share in both boxes

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Share of red: $\frac6{15}$ and $\frac8{20}$.**

**4. Which concept, and why?**

- independent: $P(A\cap B)=P(A)\thinspace P(B)$
- smaller world: $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$: only $B$ counts as the whole.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#3-one-tells-nothing-about-the-other)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Share of red: $\frac6{15}$ and $\frac8{20}$.**

**Step 1.** 

$$\underbrace{\tfrac6{15}}_{\text{Box I}}=\underbrace{\tfrac8{20}}_{\text{Box II}}=\tfrac{14}{35}=\tfrac25$$

**Step 2.** (A) yes. (B) also $E_2,F_2$ are independent: no. (C) $\frac25=\frac25$: yes. (D) $\frac25\gt\frac35$: no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** The paper prints A, C ✓.

**🩺 Postmortem**

- **Where students slip:** (D): comparing red with red instead of red with green.
- **Remember:** Independent: same share in every part.

</details>

---

<a id="ja10"></a>
### JA10 · Books on a shelf

`JEE Advanced 2026 · Paper 2` · numerical value · ★★☆

![JA10 Books on a shelf](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

From $6$ different mathematics books and $5$ different physics books $6$ are chosen at random. $X$ is the absolute value of the difference between the numbers of mathematics and physics books chosen. $\alpha$ is the mean of $X$. Find $77\alpha$.

**What it tests:** One letter describes everything.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** With $m$ mathematics books there are $6-m$ physics books: $X=\lvert2m-6\rvert$. Make a table with the number of ways.

**2. What do the words tell me?**

- mean → value times ways, divided by all ways

**3. What do I want, and what is equal to what?**

- I want: $77\alpha$.
- **My strategy:** **Table for $m=1,\ldots,6$.**

**4. Which concept, and why?**

- mean: $E(X)=\sum x\thinspace P(X=x)$

📖 **Not clear yet? Read:** [Lesson 6: The balance point](./00-learn.md#6-the-balance-point) · [Lesson 5: A number that depends on luck](./00-learn.md#5-a-number-that-depends-on-luck)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Table for $m=1,\ldots,6$.**

| $m$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| ways | $6$ | $75$ | $200$ | $150$ | $30$ | $1$ |
| $X$ | $4$ | $2$ | $0$ | $2$ | $4$ | $6$ |

**Step 1.** All ways: $\binom{11}6=462$. The table gives the ways and $X$.

**Step 2.** 

$$\alpha=\frac{\underbrace{4\cdot36}_{\text{m = 1, 5}}+\underbrace{2\cdot225}_{\text{m = 2, 4}}+\underbrace{6\cdot1}_{\text{m = 6}}}{462}=\frac{600}{462}=\frac{100}{77}$$

**Step 3.** $77\alpha=100$

**✅ Answer.** $100$

**🔍 Does it make sense?** $6+75+200+150+30+1=462$ ✓. The paper prints $99$ to $101$.

**🩺 Postmortem**

- **Where students slip:** Beginning with $m=0$: there are only $5$ physics books.
- **Remember:** Check the table: the ways must add up to all ways.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers of 2020 to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
