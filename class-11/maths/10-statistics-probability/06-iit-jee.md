# Statistics and Probability — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Two sets become one · [JM2](#jm2) Two shifted sums · [JM3](#jm3) A thousand equal steps · [JM4](#jm4) A copying mistake · [JM5](#jm5) Add the place number · [JM6](#jm6) Variance of equal steps · [JM7](#jm7) Three dates in a row of equal steps · [JM8](#jm8) Who throws first? · [JM9](#jm9) Exactly thirty points · [JM10](#jm10) Two squares without a common side

**🟥 JEE Advanced** — [JA1](#ja1) Three boxes of numbers · [JA2](#ja2) The largest of three · [JA3](#ja3) The smallest of three · [JA4](#ja4) Multiples of three or seven · [JA5](#ja5) Integer area · [JA6](#ja6) Mean, median and two deviations · [JA7](#ja7) Friends on a grid · [JA8](#ja8) Are the two friends? · [JA9](#ja9) A table with two unknowns · [JA10](#ja10) Two more observations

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
| mean and variance given | $\sum x$ and $\sum x^2$ |
| same number added | $\sigma$ stays |
| equal steps $d$ | $\sigma^2=d^2\frac{n^2-1}{12}$ |
| maximum at least, minimum at most | $1-P(\text{all}\ldots)$ |
| or | plus, plus, minus both |
| given that | new total |
| in turn, until | first round, then again |
| median with one value | count how many are below |

In statistics go back to **sums**, in probability to **counting**. The formulas then need no thinking.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Two sets become one

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★★☆

![JM1 Two sets become one](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

Four observations have mean $1$ and variance $13$. Six others have mean $2$ and variance $1$. The variance of all ten is

- **(A)** $5.96$
- **(B)** $6.14$
- **(C)** $6.04$
- **(D)** $6.24$

**What it tests:** Go back to the sums.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Means and variances cannot be averaged. Sums can be added: $\sum x$ and $\sum x^2$.

**2. What do the words tell me?**

- mean and variance → $\sum x=n\bar x$, $\sum x^2=n(\sigma^2+\bar x^2)$

**3. What do I want, and what is equal to what?**

- I want: Common variance.
- **My strategy:** **Both sums, then the formula.**

**4. Which concept, and why?**

- variance: $\sigma^2=\frac{\sum x_i^2}n-\bar x^2$: mean of the squares minus square of the mean.

📖 **Not clear yet? Read:** [Lesson 6: Repair and combine](./00-learn.md#6-repair-and-combine) · [Lesson 4: Variance: squares instead of bars](./00-learn.md#4-variance-squares-instead-of-bars)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Both sums, then the formula.**

**Step 1.** Sums:

$$\sum x=\underbrace{4}_{\text{4 times 1}}+\underbrace{12}_{\text{6 times 2}}=16,\qquad\sum x^2=\underbrace{56}_{\text{4 times 14}}+\underbrace{30}_{\text{6 times 5}}=86$$

**Step 2.** Variance:

$$8.6-1.6^2=6.04$$

**✅ Answer.** (C) $6.04$

**🔍 Does it make sense?** Weighted mean of the variances $5.8$, plus a little for the different means: $0.24$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $5.8$.
- **Remember:** Combine: always over $\sum x$ and $\sum x^2$.

</details>

---

<a id="jm2"></a>
### JM2 · Two shifted sums

`JEE Main 2026 · 4 April, Shift 2` · single correct · ★★☆

![JM2 Two shifted sums](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

For ten observations $\sum(x_i+2)^2=180$ and $\sum(x_i-1)^2=90$. The standard deviation is

- **(A)** $2$
- **(B)** $\sqrt3$
- **(C)** $2\sqrt2$
- **(D)** $3$

**What it tests:** Open the brackets.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Two unknowns: $\sum x$ and $\sum x^2$. Two equations.

**2. What do the words tell me?**

- sum of squares of brackets → multiply out

**3. What do I want, and what is equal to what?**

- I want: $\sigma$.
- **My strategy:** **Subtract the equations.**

**4. Which concept, and why?**

- variance: $\sigma^2=\frac{\sum x_i^2}n-\bar x^2$: mean of the squares minus square of the mean.

📖 **Not clear yet? Read:** [Lesson 4: Variance: squares instead of bars](./00-learn.md#4-variance-squares-instead-of-bars) · [Lesson 5: Shift and stretch](./00-learn.md#5-shift-and-stretch)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Subtract the equations.**

**Step 1.** Subtract:

$$\underbrace{6\sum x}_{\text{4 + 2}}+\underbrace{30}_{\text{40 - 10}}=90\ \Rightarrow\ \sum x=10,\ \bar x=1$$

**Step 2.** Second equation is already the variance:

$$\sigma^2=\frac{90}{10}=9\ \Rightarrow\ \sigma=3$$

**✅ Answer.** (D) $3$

**🔍 Does it make sense?** The brackets $(x_i-1)$ are the distances from the mean ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $9$.
- **Remember:** Mean equals the shift: the sum is $n\sigma^2$.

</details>

---

<a id="jm3"></a>
### JM3 · A thousand equal steps

`JEE Main 2026 · 22 January, Shift 2` · single correct · ★☆☆

![JM3 A thousand equal steps](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The mean deviation about the median of $k,2k,3k,\ldots,1000k$ is $500$. Then $k^2$ is

- **(A)** $1$
- **(B)** $16$
- **(C)** $9$
- **(D)** $4$

**What it tests:** Symmetric to the middle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The median is $500.5k$. The distances are $0.5k,1.5k,\ldots,499.5k$, each twice. Their mean is the middle of this row.

**2. What do the words tell me?**

- equal steps → median = mean

**3. What do I want, and what is equal to what?**

- I want: $k^2$.
- **My strategy:** **Mean of $0.5$ and $499.5$.**

**4. Which concept, and why?**

- mean deviation: Mean of the distances $|x_i-m|$. Smallest when $m$ is the median.

📖 **Not clear yet? Read:** [Lesson 3: How far away on average?](./00-learn.md#3-how-far-away-on-average) · [Lesson 2: The one in the middle, and the most frequent](./00-learn.md#2-the-one-in-the-middle-and-the-most-frequent)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Mean of $0.5$ and $499.5$.**

**Step 1.** Mean distance:

$$\underbrace{\frac{0.5+499.5}2}_{\text{AP: mean of the ends}}\thinspace k=250k=500\ \Rightarrow\ k=2$$

**Step 2.** $k^2=4$

**✅ Answer.** (D) $4$

**🔍 Does it make sense?** For $n$ equal steps ($n$ even): $\frac n4k$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $k=2$.
- **Remember:** Mean deviation of $1$ to $n$: about $\frac n4$.

</details>

---

<a id="jm4"></a>
### JM4 · A copying mistake

`JEE Main 2025 · 7 April, Shift 1` · single correct · ★★☆

![JM4 A copying mistake](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$100$ observations have mean $40$ and standard deviation $5.1$. By mistake $50$ was taken instead of $40$. With the correct mean $\mu$ and standard deviation $\sigma$, $10(\mu+\sigma)$ is

- **(A)** $447$
- **(B)** $445$
- **(C)** $449$
- **(D)** $451$

**What it tests:** Repair both sums.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Take the wrong number out and put the right one in, in $\sum x$ and in $\sum x^2$.

**2. What do the words tell me?**

- taken by mistake → minus wrong, plus right

**3. What do I want, and what is equal to what?**

- I want: $10(\mu+\sigma)$.
- **My strategy:** **Two repaired sums.**

**4. Which concept, and why?**

- variance: $\sigma^2=\frac{\sum x_i^2}n-\bar x^2$: mean of the squares minus square of the mean.

📖 **Not clear yet? Read:** [Lesson 6: Repair and combine](./00-learn.md#6-repair-and-combine)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Two repaired sums.**

**Step 1.** Sums:

$$\sum x=4000\underbrace{-50+40}_{\text{repair}}=3990,\qquad\sum x^2=\underbrace{162601}_{\text{100 (26.01 + 1600)}}\underbrace{-2500+1600}_{\text{repair}}=161701$$

**Step 2.** 

$$\mu=39.9,\qquad\sigma^2=1617.01-\underbrace{1592.01}_{\text{39.9 squared}}=25\ \Rightarrow\ 10(39.9+5)=449$$

**✅ Answer.** (C) $449$

**🔍 Does it make sense?** An extreme value leaves: $\sigma$ becomes smaller ✓.

**🩺 Postmortem**

- **Where students slip:** Changing only the mean.
- **Remember:** Repair $\sum x$ and $\sum x^2$, then start again.

</details>

---

<a id="jm5"></a>
### JM5 · Add the place number

`JEE Main 2025 · 3 April, Shift 2` · single correct · ★★☆

![JM5 Add the place number](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$x_1=1,x_2=3,x_3=a,x_4=7,x_5=b$ with $a\gt b$ have mean $5$ and variance $10$. The variance of $n+x_n$, $n=1,\ldots,5$, is

- **(A)** $17$
- **(B)** $16$
- **(C)** $16.4$
- **(D)** $17.4$

**What it tests:** First a and b.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Sum and sum of squares give $a$ and $b$. The numbers $n$ are different: this is no simple shift.

**2. What do the words tell me?**

- $a\gt b$ → which one stands at place $3$?

**3. What do I want, and what is equal to what?**

- I want: New variance.
- **My strategy:** **$a$, $b$, new list, variance.**

**4. Which concept, and why?**

- variance: $\sigma^2=\frac{\sum x_i^2}n-\bar x^2$: mean of the squares minus square of the mean.

📖 **Not clear yet? Read:** [Lesson 4: Variance: squares instead of bars](./00-learn.md#4-variance-squares-instead-of-bars) · [Lesson 5: Shift and stretch](./00-learn.md#5-shift-and-stretch)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$a$, $b$, new list, variance.**

**Step 1.** Sums: $a+b=14$ and $a^2+b^2=\underbrace{175}_{\text{5 (10 + 25)}}-59=116$, so $a=10$, $b=4$.

**Step 2.** New list $2,5,13,11,9$:

$$\underbrace{80}_{\text{400 over 5}}-\underbrace{64}_{\text{8 squared}}=16$$

**✅ Answer.** (B) $16$

**🔍 Does it make sense?** $100+16=116$ ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that adding does not change the variance: only the **same** number for all.
- **Remember:** Different numbers added: calculate again.

</details>

---

<a id="jm6"></a>
### JM6 · Variance of equal steps

`JEE Main 2025 · 23 January, Shift 2` · numerical value · ★★☆

![JM6 Variance of equal steps](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

Find the variance of $8,21,34,47,\ldots,320$.

**What it tests:** Count, then a formula.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Equal steps of $13$. The start does not matter for the variance. So take $1,2,\ldots,n$ and stretch by $13$.

**2. What do the words tell me?**

- step $13$ → factor $13^2$
- from $8$ to $320$ → number of terms

**3. What do I want, and what is equal to what?**

- I want: Variance.
- **My strategy:** **$n$, then $\frac{n^2-1}{12}\cdot13^2$.**

**4. Which concept, and why?**

- shift and stretch: Adding a number changes nothing in $\sigma$. Multiplying by $k$: $\sigma\to|k|\sigma$.
- $1$ to $n$: Variance $\frac{n^2-1}{12}$

📖 **Not clear yet? Read:** [Lesson 5: Shift and stretch](./00-learn.md#5-shift-and-stretch) · [Lesson 4: Variance: squares instead of bars](./00-learn.md#4-variance-squares-instead-of-bars)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$n$, then $\frac{n^2-1}{12}\cdot13^2$.**

**Step 1.** Number:

$$n=\frac{320-8}{13}+1=25$$

**Step 2.** Variance:

$$\underbrace{169}_{\text{13 squared}}\cdot\underbrace{\frac{624}{12}}_{\text{1 to 25}}=8788$$

**✅ Answer.** $8788$

**🔍 Does it make sense?** $\sigma\approx94$, the row is $312$ long ✓.

**🩺 Postmortem**

- **Where students slip:** $n=24$.
- **Remember:** AP: $\sigma^2=d^2\frac{n^2-1}{12}$.

</details>

---

<a id="jm7"></a>
### JM7 · Three dates in a row of equal steps

`JEE Main 2026 · 4 April, Shift 2` · numerical value · ★★☆

![JM7 Three dates in a row of equal steps](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

Three different dates are chosen at random from a month of $31$ days. The probability that they are in an increasing A.P. is $\frac ab$ with $\gcd(a,b)=1$. Find $a+b$.

**What it tests:** First and last decide.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** In an AP the middle is the mean of the ends. It is a whole number only if both ends are odd or both even.

**2. What do the words tell me?**

- A.P. of three → ends of equal parity
- chosen → order does not matter

**3. What do I want, and what is equal to what?**

- I want: Probability.
- **My strategy:** **Choose the ends.**

**4. Which concept, and why?**

- counting: $P=\frac{\text{good}}{\text{all}}$, when all cases are equally likely.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#10-probability-by-counting) · [Permutations Combinations, Lesson 3: Choosing: the order falls away](../04-permutations-combinations/00-learn.md#3-choosing-the-order-falls-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Choose the ends.**

**Step 1.** Good:

$$\underbrace{\binom{16}2}_{\text{odd days}}+\underbrace{\binom{15}2}_{\text{even days}}=120+105=225$$

**Step 2.** All: $\binom{31}3=4495$.

$$\frac{225}{4495}=\frac{45}{899}\ \Rightarrow\ 944$$

**✅ Answer.** $944$

**🔍 Does it make sense?** $899=29\cdot31$: nothing more cancels ✓.

**🩺 Postmortem**

- **Where students slip:** Counting for each step $d$: also right, longer.
- **Remember:** Three in AP: choose two ends of equal parity.

</details>

---

<a id="jm8"></a>
### JM8 · Who throws first?

`JEE Main 2025 · 24 January, Shift 1` · single correct · ★★☆

![JM8 Who throws first?](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A and B throw a pair of dice in turn, A first. A wins with the sum $5$ before B gets $8$, B wins with $8$ before A gets $5$. The probability that A wins is

- **(A)** $\frac8{19}$
- **(B)** $\frac9{19}$
- **(C)** $\frac8{17}$
- **(D)** $\frac9{17}$

**What it tests:** After one round everything is as before.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** A wins at once, or both fail and the game starts again.

**2. What do the words tell me?**

- in turn, until → endless GP

**3. What do I want, and what is equal to what?**

- I want: $P(\text{A wins})$.
- **My strategy:** **$P=p+(\text{both fail})\cdot P$.**

**4. Which concept, and why?**

- repeat: $P=\frac{p}{1-\text{both fail}}$

📖 **Not clear yet? Read:** [Lesson 12: Games without end, and chance as area](./00-learn.md#12-games-without-end-and-chance-as-area)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$P=p+(\text{both fail})\cdot P$.**

**Step 1.** Chances:

$$\underbrace{p=\tfrac4{36}}_{\text{sum 5}}\qquad\underbrace{q=\tfrac5{36}}_{\text{sum 8}}$$

**Step 2.** 

$$P=\frac{1/9}{1-\underbrace{\frac89\cdot\frac{31}{36}}_{\text{both fail}}}=\frac{36}{324-248}=\frac9{19}$$

**✅ Answer.** (B) $\frac9{19}$

**🔍 Does it make sense?** Nearly one half: A has the worse number but begins ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\frac{p}{p+q}=\frac49$: this forgets who begins.
- **Remember:** Game without end: first round, then again.

</details>

---

<a id="jm9"></a>
### JM9 · Exactly thirty points

`JEE Main 2026 · 2 April, Shift 2` · single correct · ★★★

![JM9 Exactly thirty points](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A fair coin is thrown again and again. Head gives $10$ points, tail $5$. The probability that he gets exactly $30$ points at some time is $\frac mn$ with $\gcd(m,n)=1$. Then $m+n$ is

- **(A)** $53$
- **(B)** $55$
- **(C)** $107$
- **(D)** $105$

**What it tests:** All ways to thirty.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** In units of $5$: head $2$, tail $1$, target $6$. The number of throws is not fixed. Add over the number of heads.

**2. What do the words tell me?**

- exactly $30$ points → $2h+t=6$
- repeatedly → different numbers of throws

**3. What do I want, and what is equal to what?**

- I want: $\frac mn$.
- **My strategy:** **$h=0,1,2,3$: arrangements times $\frac1{2^{\text{throws}}}$.**

**4. Which concept, and why?**

- arrangements: $\binom{h+t}h$

📖 **Not clear yet? Read:** [Lesson 11: Independent, and again and again](./00-learn.md#11-independent-and-again-and-again) · [Lesson 10: Probability by counting](./00-learn.md#10-probability-by-counting)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$h=0,1,2,3$: arrangements times $\frac1{2^{\text{throws}}}$.**

**Step 1.** Sum:

$$\underbrace{\tfrac1{64}}_{\text{0 heads}}+\underbrace{\tfrac5{32}}_{\text{1 of 5}}+\underbrace{\tfrac6{16}}_{\text{2 of 4}}+\underbrace{\tfrac18}_{\text{3 of 3}}=\frac{1+10+24+8}{64}=\frac{43}{64}$$

**Step 2.** $43+64=107$

**✅ Answer.** (C) $107$

**🔍 Does it make sense?** The mean step is $1.5$: in the long run $\frac23$ of all scores are hit, $0.672$ ✓.

**🩺 Postmortem**

- **Where students slip:** Fixing the number of throws.
- **Remember:** Rule: $p_n=\frac12p_{n-1}+\frac12p_{n-2}$ gives the same.

</details>

---

<a id="jm10"></a>
### JM10 · Two squares without a common side

`JEE Main 2025 · 23 January, Shift 2` · single correct · ★☆☆

![JM10 Two squares without a common side](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

Two of the $16$ squares of a $4\times4$ board are chosen at random. The probability that they have no side in common is

- **(A)** $\frac35$
- **(B)** $\frac45$
- **(C)** $\frac{23}{30}$
- **(D)** $\frac7{10}$

**What it tests:** Count the common sides.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The opposite is easy: pairs with a common side. Each inner edge is one such pair.

**2. What do the words tell me?**

- no side in common → $1-$ neighbours

**3. What do I want, and what is equal to what?**

- I want: Probability.
- **My strategy:** **Inner edges, then the opposite.**

**4. Which concept, and why?**

- opposite: $P(\text{at least one})=1-P(\text{none})$
- counting: $P=\frac{\text{good}}{\text{all}}$, when all cases are equally likely.

📖 **Not clear yet? Read:** [Lesson 9: At least one: ask for the opposite](./00-learn.md#9-at-least-one-ask-for-the-opposite) · [Lesson 10: Probability by counting](./00-learn.md#10-probability-by-counting)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Inner edges, then the opposite.**

**Step 1.** Neighbours:

$$\underbrace{4\cdot3}_{\text{in rows}}+\underbrace{4\cdot3}_{\text{in columns}}=24$$

**Step 2.** 

$$1-\frac{24}{\binom{16}2}=1-\frac{24}{120}=\frac45$$

**✅ Answer.** (B) $\frac45$

**🔍 Does it make sense?** On an $n\times n$ board: $2n(n-1)$ neighbour pairs ✓.

**🩺 Postmortem**

- **Where students slip:** Adding corners that touch: only sides count.
- **Remember:** Neighbours on a board: count edges.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Three boxes of numbers

`JEE Advanced 2021 · Paper 1` · single correct · ★★★

![JA1 Three boxes of numbers](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$E_1=\{1,2,3\}$, $F_1=\{1,3,4\}$, $G_1=\{2,3,4,5\}$. Two elements are drawn from $E_1$ (set $S_1$); $E_2=E_1-S_1$, $F_2=F_1\cup S_1$. Two are drawn from $F_2$ (set $S_2$); $G_2=G_1\cup S_2$. Two are drawn from $G_2$ (set $S_3$); $E_3=E_2\cup S_3$. Given $E_1=E_3$, what is the probability of $S_1=\{1,2\}$?

- **(A)** $\frac15$
- **(B)** $\frac35$
- **(C)** $\frac12$
- **(D)** $\frac25$

**What it tests:** What must come back?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** $E_1$ lost $S_1$. So $E_3=E_1$ means: $S_3$ is exactly $S_1$. Go through the three cases for $S_1$. The number $1$ is the difficult one: it reaches $G$ only through $S_2$.

**2. What do the words tell me?**

- given $E_1=E_3$ → $S_3=S_1$
- sets → equal elements melt together

**3. What do I want, and what is equal to what?**

- I want: Conditional probability.
- **My strategy:** **Three paths, each: draw $S_1$, does $1$ travel?, draw $S_3$.**

**4. Which concept, and why?**

- given that: $P(A|B)=\frac{P(A\cap B)}{P(B)}$

📖 **Not clear yet? Read:** [Lesson 11: Independent, and again and again](./00-learn.md#11-independent-and-again-and-again) · [Lesson 10: Probability by counting](./00-learn.md#10-probability-by-counting) · [Probability, Lesson 6: The balance point](../../../class-12/maths/12-probability/00-learn.md#6-the-balance-point)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Three paths, each: draw $S_1$, does $1$ travel?, draw $S_3$.**

**Step 1.** $S_1=\{1,2\}$, $F_2=\{1,2,3,4\}$:

$$\tfrac13\cdot\underbrace{\tfrac12}_{\text{1 is in S2}}\cdot\underbrace{\tfrac1{10}}_{\text{from 5}}=\tfrac1{60}$$

**Step 2.** $S_1=\{1,3\}$, $F_2=\{1,3,4\}$:

$$\tfrac13\cdot\tfrac23\cdot\tfrac1{10}=\tfrac1{45}$$

**Step 3.** $S_1=\{2,3\}$:

$$\tfrac13\Big(\underbrace{\tfrac12\cdot\tfrac1{10}}_{\text{1 travels: G has 5}}+\underbrace{\tfrac12\cdot\tfrac16}_{\text{not: G has 4}}\Big)=\tfrac2{45}$$

**Step 4.** 

$$P=\frac{1/60}{1/60+1/45+2/45}=\frac{1/60}{5/60}=\frac15$$

**✅ Answer.** (A) $\frac15$

**🔍 Does it make sense?** $\frac1{45}+\frac2{45}=\frac1{15}=\frac4{60}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that $G_2$ has $4$ or $5$ elements.
- **Remember:** Several stages: write a tree, cut the paths that do not fit.

</details>

---

<a id="ja2"></a>
### JA2 · The largest of three

`JEE Advanced 2021 · Paper 1` · numerical value · ★★☆

![JA2 The largest of three](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Three numbers are chosen one after another with replacement from $\{1,2,\ldots,100\}$. $p_1$ is the probability that the maximum is at least $81$. Find $\frac{625}4p_1$.

**What it tests:** Opposite: all small.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The maximum is at least $81$ if one number is at least $81$. The opposite: all three are at most $80$.

**2. What do the words tell me?**

- maximum at least → $1-P(\text{all below})$
- with replacement → independent

**3. What do I want, and what is equal to what?**

- I want: $\frac{625}4p_1$.
- **My strategy:** **$1-0.8^3$.**

**4. Which concept, and why?**

- opposite: $P(\text{at least one})=1-P(\text{none})$

📖 **Not clear yet? Read:** [Lesson 9: At least one: ask for the opposite](./00-learn.md#9-at-least-one-ask-for-the-opposite) · [Lesson 11: Independent, and again and again](./00-learn.md#11-independent-and-again-and-again)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **$1-0.8^3$.**

**Step 1.** Value:

$$p_1=1-\underbrace{\Big(\tfrac45\Big)^3}_{\text{all at most 80}}=\frac{61}{125},\qquad\frac{625}4\cdot\frac{61}{125}=76.25$$

**✅ Answer.** $76.25$

**🔍 Does it make sense?** $p_1=0.488$ ✓.

**🩺 Postmortem**

- **Where students slip:** Adding the cases one, two, three large numbers: right, longer.
- **Remember:** Maximum: think of all.

</details>

---

<a id="ja3"></a>
### JA3 · The smallest of three

`JEE Advanced 2021 · Paper 1` · numerical value · ★★☆

![JA3 The smallest of three](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

In the same experiment $p_2$ is the probability that the minimum is at most $40$. Find $\frac{125}4p_2$.

**What it tests:** Opposite again.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The minimum is at most $40$ if some number is at most $40$. The opposite: all three are above $40$.

**2. What do the words tell me?**

- minimum at most → $1-P(\text{all above})$

**3. What do I want, and what is equal to what?**

- I want: $\frac{125}4p_2$.
- **My strategy:** **$1-0.6^3$.**

**4. Which concept, and why?**

- opposite: $P(\text{at least one})=1-P(\text{none})$

📖 **Not clear yet? Read:** [Lesson 9: At least one: ask for the opposite](./00-learn.md#9-at-least-one-ask-for-the-opposite) · [Lesson 11: Independent, and again and again](./00-learn.md#11-independent-and-again-and-again)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **$1-0.6^3$.**

**Step 1.** Value:

$$p_2=1-\underbrace{\Big(\tfrac35\Big)^3}_{\text{all above 40}}=\frac{98}{125},\qquad\frac{125}4\cdot\frac{98}{125}=24.5$$

**✅ Answer.** $24.50$

**🔍 Does it make sense?** $41$ to $100$ are $60$ numbers ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $59$ numbers above $40$.
- **Remember:** Minimum: also think of all.

</details>

---

<a id="ja4"></a>
### JA4 · Multiples of three or seven

`JEE Advanced 2021 · Paper 2` · numerical value · ★☆☆

![JA4 Multiples of three or seven](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A number is chosen at random from $\{1,\ldots,2000\}$. $p$ is the probability that it is a multiple of $3$ or of $7$. Find $500p$.

**What it tests:** Or: do not count twice.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Multiples of $21$ are in both groups.

**2. What do the words tell me?**

- or → plus, plus, minus both

**3. What do I want, and what is equal to what?**

- I want: $500p$.
- **My strategy:** **Three divisions.**

**4. Which concept, and why?**

- or: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$

📖 **Not clear yet? Read:** [Lesson 8: Or: do not count twice](./00-learn.md#8-or-do-not-count-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Three divisions.**

**Step 1.** Count:

$$\underbrace{666}_{\text{of 3}}+\underbrace{285}_{\text{of 7}}-\underbrace{95}_{\text{of 21}}=856\ \Rightarrow\ 500\cdot\frac{856}{2000}=214$$

**✅ Answer.** $214$

**🔍 Does it make sense?** About $\frac13+\frac17-\frac1{21}=0.43$ ✓.

**🩺 Postmortem**

- **Where students slip:** Rounding up.
- **Remember:** Multiples up to $N$: round down.

</details>

---

<a id="ja5"></a>
### JA5 · Integer area

`JEE Advanced 2023 · Paper 1` · single correct · ★★★

![JA5 Integer area](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$X=\{(x,y)\in\mathbb Z\times\mathbb Z:\frac{x^2}8+\frac{y^2}{20}\lt1,\ y^2\lt5x\}$. Three distinct points of $X$ are chosen at random. The probability that they form a triangle whose area is a positive integer is

- **(A)** $\frac{71}{220}$
- **(B)** $\frac{73}{220}$
- **(C)** $\frac{79}{220}$
- **(D)** $\frac{83}{220}$

**What it tests:** Write down all points.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The region is small. $x$ can only be $1$ or $2$. So all points stand on two vertical lines at distance $1$. A triangle has two points on one line: area $=\frac12\cdot$ their distance.

**2. What do the words tell me?**

- $y^2\lt5x$ → $x\gt0$
- area is an integer → even distance

**3. What do I want, and what is equal to what?**

- I want: Probability.
- **My strategy:** **List the points. Count pairs with even distance.**

**4. Which concept, and why?**

- counting: $P=\frac{\text{good}}{\text{all}}$, when all cases are equally likely.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#10-probability-by-counting) · [Straight Lines, Lesson 2: Area from the coordinates](../06-straight-lines/00-learn.md#2-area-from-the-coordinates)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **List the points. Count pairs with even distance.**

**Step 1.** Points:

$$\underbrace{x=1:\ y=-2,\ldots,2}_{\text{5 points}}\qquad\underbrace{x=2:\ y=-3,\ldots,3}_{\text{7 points}}$$

**Step 2.** Pairs with even distance: on $x=1$: $3+1=4$, on $x=2$: $3+6=9$.

$$\frac{\underbrace{4\cdot7}_{\text{base on x = 1}}+\underbrace{9\cdot5}_{\text{base on x = 2}}}{\binom{12}3}=\frac{73}{220}$$

**✅ Answer.** (B) $\frac{73}{220}$

**🔍 Does it make sense?** $x=2$: $\frac{y^2}{20}\lt\frac12$ and $y^2\lt10$: both give $|y|\le3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking three points on one line: area $0$ is not positive.
- **Remember:** Lattice points: list them, it is short.

</details>

---

<a id="ja6"></a>
### JA6 · Mean, median and two deviations

`JEE Advanced 2023 · Paper 1` · matching list · ★★☆

![JA6 Mean, median and two deviations](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

Values $3,8,11,10,5,4$ have the frequencies $5,2,3,2,4,4$. Match: P mean, Q median, R mean deviation about the mean, S mean deviation about the median with 1: $2.5$, 2: $5$, 3: $6$, 4: $2.7$, 5: $2.4$.

- **(A)** P-3, Q-2, R-4, S-5
- **(B)** P-3, Q-2, R-1, S-5
- **(C)** P-2, Q-3, R-4, S-1
- **(D)** P-3, Q-3, R-5, S-5

**What it tests:** Sort first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The values are not in order. For the median sort them: $3,4,5,8,10,11$.

**2. What do the words tell me?**

- frequencies → $20$ values in all
- median of $20$ → between number $10$ and $11$

**3. What do I want, and what is equal to what?**

- I want: Four numbers.
- **My strategy:** **A small table.**

**4. Which concept, and why?**

- mean deviation: Mean of the distances $|x_i-m|$. Smallest when $m$ is the median.

📖 **Not clear yet? Read:** [Lesson 2: The one in the middle, and the most frequent](./00-learn.md#2-the-one-in-the-middle-and-the-most-frequent) · [Lesson 3: How far away on average?](./00-learn.md#3-how-far-away-on-average)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **A small table.**

| $x$ | $3$ | $4$ | $5$ | $8$ | $10$ | $11$ |
|---|---|---|---|---|---|---|
| $f$ | $5$ | $4$ | $4$ | $2$ | $2$ | $3$ |
| $\lvert x-6\rvert$ | $3$ | $2$ | $1$ | $2$ | $4$ | $5$ |
| $\lvert x-5\rvert$ | $2$ | $1$ | $0$ | $3$ | $5$ | $6$ |

**Step 1.** Mean: $\frac{120}{20}=6$. Median: $5+4=9$ values up to $4$, so number $10$ and $11$ are $5$.

**Step 2.** Deviations:

$$\underbrace{\tfrac{15+8+4+4+8+15}{20}=2.7}_{\text{about 6}}\qquad\underbrace{\tfrac{10+4+0+6+10+18}{20}=2.4}_{\text{about 5}}$$

**✅ Answer.** (A) P-3, Q-2, R-4, S-5

**🔍 Does it make sense?** The deviation about the median is the smaller one ✓.

**🩺 Postmortem**

- **Where students slip:** Median of the unsorted table.
- **Remember:** About the median the mean deviation is smallest.

</details>

---

<a id="ja7"></a>
### JA7 · Friends on a grid

`JEE Advanced 2023 · Paper 2` · numerical value · ★★☆

![JA7 Friends on a grid](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A $6\times6$ square grid has $49$ crossing points. Two points are friends if they are neighbours in a row or a column. A point is chosen at random, $X$ is the number of its friends. Find $7E(X)$.

**What it tests:** Corners, edges, inside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** A corner has two friends, a point on an edge three, a point inside four.

**2. What do the words tell me?**

- $E(X)$ → mean number of friends

**3. What do I want, and what is equal to what?**

- I want: $7E(X)$.
- **My strategy:** **Count the points of each kind.**

**4. Which concept, and why?**

- expected value: Sum of (value $\times$ probability).

📖 **Not clear yet? Read:** [Lesson 1: The mean is the balance point](./00-learn.md#1-the-mean-is-the-balance-point) · [Lesson 10: Probability by counting](./00-learn.md#10-probability-by-counting)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Count the points of each kind.**

**Step 1.** Mean:

$$E(X)=\frac{\underbrace{4\cdot2}_{\text{corners}}+\underbrace{20\cdot3}_{\text{edges}}+\underbrace{25\cdot4}_{\text{inside}}}{49}=\frac{168}{49}\ \Rightarrow\ 7E(X)=24$$

**✅ Answer.** $24$

**🔍 Does it make sense?** $4+20+25=49$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $36$ points: the grid has $7$ points on each side.
- **Remember:** $n$ squares: $n+1$ points.

</details>

---

<a id="ja8"></a>
### JA8 · Are the two friends?

`JEE Advanced 2023 · Paper 2` · numerical value · ★★☆

![JA8 Are the two friends?](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

On the grid of JA7 two distinct points are chosen at random. $p$ is the probability that they are friends. Find $7p$.

**What it tests:** Each friendship is an edge.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Count edges: $6$ in each of the $7$ rows and $7$ columns. Or use JA7: $168$ friends, each friendship counted twice.

**2. What do the words tell me?**

- two distinct points → $\binom{49}2$

**3. What do I want, and what is equal to what?**

- I want: $7p$.
- **My strategy:** **Edges over pairs.**

**4. Which concept, and why?**

- counting: $P=\frac{\text{good}}{\text{all}}$, when all cases are equally likely.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#10-probability-by-counting)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Edges over pairs.**

**Step 1.** Value:

$$p=\frac{\underbrace{2\cdot7\cdot6}_{\text{edges}}}{\underbrace{\tfrac{49\cdot48}2}_{\text{pairs}}}=\frac{84}{1176}=\frac1{14}\ \Rightarrow\ 7p=0.5$$

**✅ Answer.** $0.50$

**🔍 Does it make sense?** $\frac{168}2=84$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using ordered pairs only above or only below.
- **Remember:** Same way of counting above and below.

</details>

---

<a id="ja9"></a>
### JA9 · A table with two unknowns

`JEE Advanced 2025 · Paper 1` · matching list · ★★★

![JA9 A table with two unknowns](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

Values $4,5,8,9,6,12,11$ have the frequencies $5,f_1,f_2,2,1,1,3$. The sum of the frequencies is $19$, the median $6$. $\alpha$ is the mean deviation about the mean, $\beta$ about the median, $\sigma^2$ the variance. Match: P $7f_1+9f_2$, Q $19\alpha$, R $19\beta$, S $19\sigma^2$ with 1: $146$, 2: $47$, 3: $48$, 4: $145$, 5: $55$.

- **(A)** P-5, Q-3, R-2, S-4
- **(B)** P-5, Q-2, R-3, S-1
- **(C)** P-5, Q-3, R-2, S-1
- **(D)** P-3, Q-2, R-5, S-4

**What it tests:** The median gives the frequencies.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Sort. The median is value number $10$. There is only one $6$. So exactly nine values are smaller.

**2. What do the words tell me?**

- median $6$, frequency $1$ → nine values below
- $19$ values → $f_1+f_2=7$

**3. What do I want, and what is equal to what?**

- I want: Four numbers.
- **My strategy:** **$f_1$, $f_2$, mean, then three sums.**

**4. Which concept, and why?**

- mean deviation: Mean of the distances $|x_i-m|$. Smallest when $m$ is the median.
- variance: $\sigma^2=\frac{\sum x_i^2}n-\bar x^2$: mean of the squares minus square of the mean.

📖 **Not clear yet? Read:** [Lesson 2: The one in the middle, and the most frequent](./00-learn.md#2-the-one-in-the-middle-and-the-most-frequent) · [Lesson 3: How far away on average?](./00-learn.md#3-how-far-away-on-average) · [Lesson 4: Variance: squares instead of bars](./00-learn.md#4-variance-squares-instead-of-bars)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **$f_1$, $f_2$, mean, then three sums.**

**Step 1.** Below $6$: $5+f_1=9$, so $f_1=4$, $f_2=3$. P: $28+27=55$.

**Step 2.** Mean: $\frac{20+20+6+24+18+33+12}{19}=7$.

**Step 3.** Sums:

$$\underbrace{15+8+1+3+4+12+5=48}_{\text{about 7: Q}}\quad\underbrace{10+4+0+6+6+15+6=47}_{\text{about 6: R}}$$



$$\underbrace{45+16+1+3+8+48+25=146}_{\text{squares about 7: S}}$$

**✅ Answer.** (C) P-5, Q-3, R-2, S-1

**🔍 Does it make sense?** $47\lt48$: about the median it is smaller ✓.

**🩺 Postmortem**

- **Where students slip:** Mixing Q and R: (B) is this trap.
- **Remember:** Median with a single value: count the values below it.

</details>

---

<a id="ja10"></a>
### JA10 · Two more observations

`JEE Advanced 2026 · Paper 2` · numerical value · ★★☆

![JA10 Two more observations](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

Ten observations have mean $5$ and variance $7$. The first eight have mean $4$ and variance $3.5$. $x_9\lt x_{10}$. Find $3x_9+2x_{10}$.

**What it tests:** All minus the first eight.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Subtract the sums: then you know the sum and the sum of squares of the last two.

**2. What do the words tell me?**

- mean and variance → $\sum x$ and $\sum x^2$

**3. What do I want, and what is equal to what?**

- I want: $3x_9+2x_{10}$.
- **My strategy:** **Two differences, then two numbers.**

**4. Which concept, and why?**

- variance: $\sigma^2=\frac{\sum x_i^2}n-\bar x^2$: mean of the squares minus square of the mean.

📖 **Not clear yet? Read:** [Lesson 6: Repair and combine](./00-learn.md#6-repair-and-combine) · [Lesson 4: Variance: squares instead of bars](./00-learn.md#4-variance-squares-instead-of-bars)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Two differences, then two numbers.**

**Step 1.** Sums:

$$x_9+x_{10}=\underbrace{50-32}_{\text{sum}}=18,\qquad x_9^2+x_{10}^2=\underbrace{320-156}_{\text{squares}}=164$$

**Step 2.** Difference:

$$(x_{10}-x_9)^2=2\cdot164-18^2=4\ \Rightarrow\ 8\text{ and }10$$

**Step 3.** $3\cdot8+2\cdot10=44$

**✅ Answer.** $44$

**🔍 Does it make sense?** $64+100=164$ ✓.

**🩺 Postmortem**

- **Where students slip:** Exchanging the two: $46$.
- **Remember:** Sum and sum of squares known: $(u-v)^2=2(u^2+v^2)-(u+v)^2$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2021 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers of 2021 and 2023 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
