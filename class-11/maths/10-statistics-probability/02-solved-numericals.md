# Statistics and Probability — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** the variance is taken with division by $n$ (as in NCERT and JEE). Dice and coins are fair, "at random" means all cases are equally likely. A pack has $52$ cards.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Mean and median · [B2](#b2) Missing number · [B3](#b3) Mean from a table · [B4](#b4) Mean deviation · [B5](#b5) Variance · [B6](#b6) Short formula · [B7](#b7) Adding and multiplying · [B8](#b8) Sample space · [B9](#b9) One die · [B10](#b10) Two dice · [B11](#b11) Cards · [B12](#b12) Complement · [B13](#b13) Addition rule · [B14](#b14) Balls · [B15](#b15) At least one

**🟡 Medium** — [M1](#m1) Grouped mean · [M2](#m2) Median of classes · [M3](#m3) Mean deviation about the median · [M4](#m4) Variance from a table · [M5](#m5) Two wrong entries · [M6](#m6) Two unknown values · [M7](#m7) First n numbers · [M8](#m8) Which group varies more? · [M9](#m9) Letters · [M10](#m10) Committee · [M11](#m11) Numbers · [M12](#m12) Odds · [M13](#m13) Three events · [M14](#m14) Both draw · [M15](#m15) Independent shots

**🔴 Advanced** — [A1](#a1) Two groups together · [A2](#a2) Shifted sums · [A3](#a3) Mean and median of an AP · [A4](#a4) Statements about spread · [A5](#a5) Leaving out a value · [A6](#a6) Dice with a condition · [A7](#a7) Matching: probabilities · [A8](#a8) Letters in envelopes · [A9](#a9) Birthday · [A10](#a10) Until the first success · [A11](#a11) Exactly k times · [A12](#a12) Geometric probability · [A13](#a13) Quadratic with dice · [A14](#a14) Three corners · [A15](#a15) Best use of three tries

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Mean and median

![B1 Mean and median](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find mean, median and mode of $4,7,3,7,9,6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "median" → first put in order
- even number of values → mean of the two middle ones

**2. Which idea, and why?** Three kinds of "middle" with three rules.

📖 **Not clear yet? Read:** [Lesson 2: The one in the middle, and the most frequent](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Mean $\dfrac{36}6$.

**Step 2.** In order: $3,4,6,7,7,9$. The middle lies between $6$ and $7$.

**✅ Answer.** $6$; $6.5$; $7$

**🔍 Does it make sense?** $3+4+6+7+7+9=36$. ✓

</details>

---

<a id="b2"></a>
### B2 · Missing number

![B2 Missing number](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

The mean of $5,8,x,11,14$ is $10$. Find $x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- mean and number → the sum is known

**2. Which idea, and why?** Sum = mean × number.

📖 **Not clear yet? Read:** [Lesson 1: The mean is the balance point](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** Sum $=50$, the known numbers give $38$.

**✅ Answer.** $12$

**🔍 Does it make sense?** $\dfrac{5+8+12+11+14}5=10$. ✓

</details>

---

<a id="b3"></a>
### B3 · Mean from a table

![B3 Mean from a table](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

$x$: $1,2,3,4$ with the frequencies $2,5,2,1$. Find the mean.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- frequencies → each value counts $f$ times

**2. Which idea, and why?** $\sum f=10$, not $4$.

📖 **Not clear yet? Read:** [Lesson 1: The mean is the balance point](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\dfrac{\sum f_ix_i}{\sum f_i}=\dfrac{2+10+6+4}{10}$.

**✅ Answer.** $2.2$

**🔍 Does it make sense?** $\dfrac{22}{10}$, near $2$, the most frequent value. ✓

**🩺 Where students slip.** Dividing by $4$.

</details>

---

<a id="b4"></a>
### B4 · Mean deviation

![B4 Mean deviation](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find the mean deviation about the mean of $4,7,8,9,10,12,13,17$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "mean deviation" → distances without sign

**2. Which idea, and why?** With signs the sum would be $0$.

📖 **Not clear yet? Read:** [Lesson 3: How far away on average?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** Mean $\dfrac{80}8=10$.

**Step 2.** Distances $6,3,2,1,0,2,3,7$: sum $24$.

**✅ Answer.** $3$

**🔍 Does it make sense?** $\dfrac{24}8=3$. ✓

</details>

---

<a id="b5"></a>
### B5 · Variance

![B5 Variance](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find variance and standard deviation of $2,4,6,8,10$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "variance" → squares of the deviations, then the mean

**2. Which idea, and why?** Squares instead of bars.

📖 **Not clear yet? Read:** [Lesson 4: Variance: squares instead of bars](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Mean $6$. Squares of the deviations: $16,4,0,4,16$.

**Step 2.** $\sigma^2=\dfrac{40}5$.

**✅ Answer.** $8$; $2\sqrt2$

**🔍 Does it make sense?** $\dfrac{4+16+36+64+100}5-36=44-36=8$. ✓

</details>

---

<a id="b6"></a>
### B6 · Short formula

![B6 Short formula](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$n=10$, $\sum x=50$, $\sum x^2=290$. Find the variance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $\sum x$, $\sum x^2$ → short formula

**2. Which idea, and why?** Mean of the squares minus square of the mean.

📖 **Not clear yet? Read:** [Lesson 4: Variance: squares instead of bars](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $\sigma^2=\dfrac{\sum x^2}n-\bar x^2=29-25$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $\sigma=2$. ✓

**🩺 Where students slip.** $29-5$.

</details>

---

<a id="b7"></a>
### B7 · Adding and multiplying

![B7 Adding and multiplying](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Data have mean $12$ and standard deviation $3$. What are they after each value is doubled and then $5$ is added?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "doubled and $5$ added" → $y=2x+5$

**2. Which idea, and why?** A shift moves all values, the distances stay.

📖 **Not clear yet? Read:** [Lesson 5: Shift and stretch](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** Mean: $2\cdot12+5$. Spread: only the factor counts.

**✅ Answer.** Mean $29$, standard deviation $6$

**🔍 Does it make sense?** Values $9$ and $15$ become $23$ and $35$: distance $6$ to $12$. ✓

**🩺 Where students slip.** $\sigma=11$.

</details>

---

<a id="b8"></a>
### B8 · Sample space

![B8 Sample space](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Two coins are tossed. Write the sample space and the event 'at least one head'.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- two coins → $2\cdot2$ cases

**2. Which idea, and why?** The coins are two different things.

📖 **Not clear yet? Read:** [Lesson 7: What is a chance?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Order counts: HT and TH are different.

**✅ Answer.** $\lbrace HH,HT,TH,TT\rbrace$; $\lbrace HH,HT,TH\rbrace$

**🔍 Does it make sense?** $3$ of $4$. ✓

</details>

---

<a id="b9"></a>
### B9 · One die

![B9 One die](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

A fair die is thrown. Find the probability of a prime number.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "prime" → list them

**2. Which idea, and why?** $1$ is not a prime, $2$ is.

📖 **Not clear yet? Read:** [Lesson 7: What is a chance?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $2,3,5$: three of six.

**✅ Answer.** $\dfrac12$

**🔍 Does it make sense?** $2,3,5$. ✓

</details>

---

<a id="b10"></a>
### B10 · Two dice

![B10 Two dice](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Two dice are thrown. Find the probability of the sum $8$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- two dice → $36$ ordered cases

**2. Which idea, and why?** $(2,6)$ and $(6,2)$ both count.

📖 **Not clear yet? Read:** [Lesson 7: What is a chance?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $(2,6),(3,5),(4,4),(5,3),(6,2)$: $5$ of $36$.

**✅ Answer.** $\dfrac5{36}$

**🔍 Does it make sense?** Sum $7$ has $6$, sum $8$ has $5$. ✓

**🩺 Where students slip.** $3$ cases without order.

</details>

---

<a id="b11"></a>
### B11 · Cards

![B11 Cards](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

One card is drawn from $52$. Find the probability of a king or a heart.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "or" → add, subtract both

**2. Which idea, and why?** The king of hearts is in both groups.

📖 **Not clear yet? Read:** [Lesson 7: What is a chance?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $4+13-1=16$ cards. The king of hearts counts only once.

**✅ Answer.** $\dfrac4{13}$

**🔍 Does it make sense?** $\dfrac{16}{52}=\dfrac4{13}$. ✓

</details>

---

<a id="b12"></a>
### B12 · Complement

![B12 Complement](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

$P(A)=0.35$. Find $P(\text{not }A)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "not" → complement

**2. Which idea, and why?** Both together are certain.

📖 **Not clear yet? Read:** [Lesson 9: At least one: ask for the opposite](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $1-0.35$.

**✅ Answer.** $0.65$

**🔍 Does it make sense?** $0.35+0.65=1$. ✓

</details>

---

<a id="b13"></a>
### B13 · Addition rule

![B13 Addition rule](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

$P(A)=0.6$, $P(B)=0.5$, $P(A\cap B)=0.2$. Find $P(A\cup B)$ and $P(\text{neither})$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "$\cup$", "neither" → addition rule, complement

**2. Which idea, and why?** The overlap was counted twice.

📖 **Not clear yet? Read:** [Lesson 8: Or: do not count twice](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $0.6+0.5-0.2$.

**Step 2.** $1-0.9$.

**✅ Answer.** $0.9$; $0.1$

**🔍 Does it make sense?** Only A $0.4$, only B $0.3$, both $0.2$, neither $0.1$: $1$. ✓

</details>

---

<a id="b14"></a>
### B14 · Balls

![B14 Balls](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

A bag has $4$ red and $6$ blue balls. Two are drawn together. Find the probability that both are red.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "drawn together" → choose without order

**2. Which idea, and why?** Good pairs ÷ all pairs.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\dfrac{\binom42}{\binom{10}2}=\dfrac6{45}$.

**✅ Answer.** $\dfrac2{15}$

**🔍 Does it make sense?** $\dfrac4{10}\cdot\dfrac39=\dfrac2{15}$. ✓

</details>

---

<a id="b15"></a>
### B15 · At least one

![B15 At least one](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

A coin is tossed three times. Find the probability of at least one head.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "at least one" → opposite: none

**2. Which idea, and why?** One case is easier to count than seven.

📖 **Not clear yet? Read:** [Lesson 9: At least one: ask for the opposite](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** The opposite is TTT: $\dfrac18$.

**✅ Answer.** $\dfrac78$

**🔍 Does it make sense?** $8-1=7$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Grouped mean

![M1 Grouped mean](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Classes $0$–$10$, $10$–$20$, $20$–$30$, $30$–$40$, $40$–$50$ with the frequencies $3,8,12,7,5$. Find the mean with step deviations.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- classes → class marks
- "step deviations" → small numbers $u$

**2. Which idea, and why?** Shift and stretch make the arithmetic easy.

**3. My strategy.** $u$, $\sum fu$, back with $A+h\bar u$.

📖 **Not clear yet? Read:** [Lesson 1: The mean is the balance point](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Class marks $5,15,25,35,45$. Take $A=25$, $h=10$, $u=\dfrac{x-25}{10}$.

**Step 1.** $\sum fu=-6-8+0+7+10=3$, $N=35$.

**Step 2.** $\bar x=25+10\cdot\dfrac3{35}$.

**✅ Answer.** $\approx25.86$

**🔍 Does it make sense?** Slightly above the middle $25$, since $5+7+\dots$ weighs a little more. ✓

**🩺 Where students slip.** Forgetting to multiply by $h$ at the end.

</details>

---

<a id="m2"></a>
### M2 · Median of classes

![M2 Median of classes](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Classes $0$–$10,\dots,40$–$50$ with the frequencies $5,9,17,20,9$. Find the median.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "median" of classes → where is the value number $\dfrac N2$?

**2. Which idea, and why?** Inside the class the values are taken as evenly spread.

**3. My strategy.** Cumulative frequencies, class, formula.

📖 **Not clear yet? Read:** [Lesson 2: The one in the middle, and the most frequent](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $M=L+\dfrac{\frac N2-c}f\cdot h$: $c$ is the cumulative frequency **before** the median class.

**Step 1.** $N=60$, cumulative $5,14,31$: median class $20$–$30$.

**Step 2.** $20+\dfrac{30-14}{17}\cdot10$.

**✅ Answer.** $\approx29.4$

**🔍 Does it make sense?** $16$ of $17$ steps into the class $20$–$30$. ✓

**🩺 Where students slip.** Taking $c=31$.

</details>

---

<a id="m3"></a>
### M3 · Mean deviation about the median

![M3 Mean deviation about the median](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find the mean deviation about the median of $3,9,5,3,12,10,18,4,7,19,21$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "about the median" → order, then distances

**2. Which idea, and why?** The median needs the ordered list.

**3. My strategy.** Order, sixth value, distances, mean.

📖 **Not clear yet? Read:** [Lesson 3: How far away on average?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** First put the data in order. $11$ values: the $6^{\text{th}}$ is the median.

**Step 1.** $3,3,4,5,7,9,10,12,18,19,21$: median $9$.

**Step 2.** Distances $6,6,5,4,2,0,1,3,9,10,12$: sum $58$.

**✅ Answer.** $\dfrac{58}{11}\approx5.27$

**🔍 Does it make sense?** Five values on each side of $9$. ✓

**🩺 Where students slip.** Taking the $6^{\text{th}}$ number of the unordered list.

</details>

---

<a id="m4"></a>
### M4 · Variance from a table

![M4 Variance from a table](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

$x$: $4,8,11,17,20,24,32$ with $f$: $3,5,9,5,4,3,1$. Find the variance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- table with $f$ → weighted

**2. Which idea, and why?** $N=\sum f=30$.

**3. My strategy.** Mean, squares of the deviations times $f$, divide by $N$.

📖 **Not clear yet? Read:** [Lesson 4: Variance: squares instead of bars](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $\sigma^2=\dfrac{\sum fx^2}N-\bar x^2$.

**Step 1.** $N=30$, $\sum fx=420$, $\bar x=14$.

**Step 2.** $\sum f(x-14)^2=300+180+81+45+144+300+324=1374$.

**✅ Answer.** $45.8$

**🔍 Does it make sense?** $\dfrac{1374}{30}=45.8$. ✓

**🩺 Where students slip.** Dividing by the number of rows ($7$) instead of $30$.

</details>

---

<a id="m5"></a>
### M5 · Two wrong entries

![M5 Two wrong entries](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$100$ observations have mean $40$ and standard deviation $5.1$. One value was read as $50$ instead of $40$. Find the correct mean and standard deviation.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "was read as" → repair the sums

**2. Which idea, and why?** $\sum x$ and $\sum x^2$ can be corrected, $\sigma$ cannot directly.

**3. My strategy.** Back to both sums, exchange the value, calculate anew.

📖 **Not clear yet? Read:** [Lesson 6: Repair and combine](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Go back to $\sum x$ and $\sum x^2$, repair, calculate again.

**Step 1.** $\sum x=4000-50+40=3990$.

**Step 2.** $\sum x^2=100(26.01+1600)-2500+1600=161701$.

**Step 3.** $\sigma^2=1617.01-39.9^2=25$.

**✅ Answer.** $39.9$; $5$

**🔍 Does it make sense?** $39.9^2=1592.01$; $1617.01-1592.01=25$. ✓

**🩺 Where students slip.** Correcting only the mean.

</details>

---

<a id="m6"></a>
### M6 · Two unknown values

![M6 Two unknown values](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Five observations have mean $4.4$ and variance $8.24$. Three of them are $1,2,6$. Find the other two.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- two unknowns, mean and variance → two equations

**2. Which idea, and why?** Mean gives $\sum x$, variance gives $\sum x^2$.

**3. My strategy.** $x+y$, $x^2+y^2$, then $xy$.

📖 **Not clear yet? Read:** [Lesson 4: Variance: squares instead of bars](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Two equations: from $\sum x$ and from $\sum x^2$.

**Step 1.** $x+y=22-9=13$.

**Step 2.** $\sum x^2=5(8.24+19.36)=138$: $x^2+y^2=97$.

**Step 3.** $xy=\dfrac{169-97}2=36$.

**✅ Answer.** $4$ and $9$

**🔍 Does it make sense?** $1+2+6+4+9=22$; $1+4+36+16+81=138$. ✓

**🩺 Where students slip.** Forgetting to add $\bar x^2$ to the variance.

</details>

---

<a id="m7"></a>
### M7 · First n numbers

![M7 First n numbers](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find mean and variance of the first $n$ natural numbers. For which $n$ is the variance $10$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "first $n$ natural numbers" → known sums

**2. Which idea, and why?** $\dfrac{\sum k^2}n-\left(\dfrac{\sum k}n\right)^2$.

**3. My strategy.** Factor out $\dfrac{n+1}{12}$.

📖 **Not clear yet? Read:** [Lesson 5: Shift and stretch](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Use $\sum k$ and $\sum k^2$.

**Step 1.** Mean $\dfrac{n+1}2$.

**Step 2.** $\sigma^2=\dfrac{(n+1)(2n+1)}6-\dfrac{(n+1)^2}4=\dfrac{n^2-1}{12}$.

**✅ Answer.** $\dfrac{n+1}2$, $\dfrac{n^2-1}{12}$; $n=11$

**🔍 Does it make sense?** $n=3$: $1,2,3$: $\dfrac23=\dfrac8{12}$. ✓

**🩺 Where students slip.** Subtracting $\bar x$ instead of $\bar x^2$.

</details>

---

<a id="m8"></a>
### M8 · Which group varies more?

![M8 Which group varies more?](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Group A: mean $60$, standard deviation $6$. Group B: mean $40$, standard deviation $5$. Which one varies more relative to its mean?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "relative to its mean" → divide

**2. Which idea, and why?** $5$ on $40$ is more than $6$ on $60$.

**3. My strategy.** $\dfrac\sigma{\bar x}$ for both.

📖 **Not clear yet? Read:** [Lesson 5: Shift and stretch](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Coefficient of variation $\dfrac\sigma{\bar x}\cdot100\thinspace \%$.

**Step 1.** A: $10\thinspace \%$. B: $12.5\thinspace \%$.

**✅ Answer.** B

**🔍 Does it make sense?** $0.125\gt0.10$. ✓

**🩺 Where students slip.** Comparing only $6$ and $5$.

</details>

---

<a id="m9"></a>
### M9 · Letters

![M9 Letters](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

The letters of the word SOCIETY are put in a random order. Find the probability that the three vowels stand together.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "stand together" → parcel

**2. Which idea, and why?** Good orders ÷ all orders.

**3. My strategy.** Parcel with the others, inside, divide by $7!$.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Parcel, as in Chapter 4.

**Step 1.** $\dfrac{5!\cdot3!}{7!}=\dfrac{720}{5040}$.

**✅ Answer.** $\dfrac17$

**🔍 Does it make sense?** Also $\dfrac{5}{\binom73}=\dfrac5{35}$: places for the block. ✓

**🩺 Where students slip.** Forgetting $3!$ inside the parcel.

</details>

---

<a id="m10"></a>
### M10 · Committee

![M10 Committee](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

A committee of $4$ is chosen at random from $6$ men and $4$ women. Find the probability of (a) exactly two women (b) at least one woman.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "committee" → without order
- "at least one" → all minus none

**2. Which idea, and why?** Each group of $4$ has the same chance.

**3. My strategy.** Choose women and men separately.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** All committees are equally likely: $\binom{10}4=210$.

**Step 1.** (a) $\binom42\binom62=90$.

**Step 2.** (b) All minus only men: $210-\binom64=195$.

**✅ Answer.** (a) $\dfrac37$ (b) $\dfrac{13}{14}$

**🔍 Does it make sense?** $15+80+90+24+1=210$. ✓

**🩺 Where students slip.** Multiplying single probabilities without thinking about the order.

</details>

---

<a id="m11"></a>
### M11 · Numbers

![M11 Numbers](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

An integer from $1$ to $100$ is chosen at random. Find the probability that it is divisible by $4$ or by $6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "or", divisible → subtract the common multiples

**2. Which idea, and why?** Divisible by $4$ and $6$: by the LCM $12$.

**3. My strategy.** Count three times, divide.

📖 **Not clear yet? Read:** [Lesson 7: What is a chance?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Both means divisible by the LCM.

**Step 1.** $25+16-8$ (multiples of $12$).

**✅ Answer.** $\dfrac{33}{100}$

**🔍 Does it make sense?** $\dfrac{100}{12}=8.3$: $8$. ✓

**🩺 Where students slip.** Subtracting the multiples of $24$.

</details>

---

<a id="m12"></a>
### M12 · Odds

![M12 Odds](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

The odds in favour of an event are $3:5$. Find its probability. The odds against another event are $4:3$. Find its probability.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "odds in favour", "odds against" → parts of a whole

**2. Which idea, and why?** $3$ good and $5$ bad parts: $8$ in all.

**3. My strategy.** Good part ÷ sum.

📖 **Not clear yet? Read:** [Lesson 7: What is a chance?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** In favour $a:b$ means $P=\dfrac a{a+b}$. Against $a:b$ means $P=\dfrac b{a+b}$.

**Step 1.** $\dfrac38$; $\dfrac37$.

**✅ Answer.** $\dfrac38$; $\dfrac37$

**🔍 Does it make sense?** $\dfrac38:\dfrac58=3:5$; $\dfrac47:\dfrac37=4:3$. ✓

**🩺 Where students slip.** Writing $\dfrac35$.

</details>

---

<a id="m13"></a>
### M13 · Three events

![M13 Three events](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$P(A)=P(B)=P(C)=\dfrac14$, $P(A\cap B)=P(B\cap C)=0$, $P(A\cap C)=\dfrac18$. Find the probability that at least one happens.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- three events, "at least one" → inclusion–exclusion

**2. Which idea, and why?** The triple lies inside $A\cap B$.

**3. My strategy.** Sum − pairs + triple.

📖 **Not clear yet? Read:** [Lesson 8: Or: do not count twice](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $A\cap B=\varnothing$ in probability, so the triple is $0$ too.

**Step 1.** $\dfrac34-\dfrac18+0$.

**✅ Answer.** $\dfrac58$

**🔍 Does it make sense?** $\dfrac58\le1$. ✓

**🩺 Where students slip.** Asking for $P(A\cap B\cap C)$. It is not larger than $P(A\cap B)=0$.

</details>

---

<a id="m14"></a>
### M14 · Both draw

![M14 Both draw](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A bag has $5$ white and $3$ black balls. Two are drawn one after the other (a) with (b) without putting back. Find the probability of two white ones.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "with" or "without putting back" → does the bag change?

**2. Which idea, and why?** Multiply the chances along the path.

**3. My strategy.** Second factor: the same or one ball less.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Multiply along the path.

**Step 1.** (a) $\dfrac58\cdot\dfrac58$.

**Step 2.** (b) $\dfrac58\cdot\dfrac47$.

**✅ Answer.** (a) $\dfrac{25}{64}$ (b) $\dfrac5{14}$

**🔍 Does it make sense?** (b) $\dfrac{\binom52}{\binom82}=\dfrac{10}{28}$. ✓

**🩺 Where students slip.** Leaving the denominator at $8$ in (b).

</details>

---

<a id="m15"></a>
### M15 · Independent shots

![M15 Independent shots](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

A hits the target with probability $\dfrac23$, B with $\dfrac34$, independently. Find the probability that the target is hit, and that exactly one hits.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "independently" → multiply
- "the target is hit" → at least one

**2. Which idea, and why?** The opposite is: both miss.

**3. My strategy.** $1-$ both miss; then two paths for exactly one.

📖 **Not clear yet? Read:** [Lesson 11: Independent, and again and again](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Hit = not both miss.

**Step 1.** $1-\dfrac13\cdot\dfrac14$.

**Step 2.** $\dfrac23\cdot\dfrac14+\dfrac13\cdot\dfrac34$.

**✅ Answer.** $\dfrac{11}{12}$; $\dfrac5{12}$

**🔍 Does it make sense?** Both hit $\dfrac12$: $\dfrac12+\dfrac5{12}=\dfrac{11}{12}$. ✓

**🩺 Where students slip.** Adding $\dfrac23+\dfrac34>1$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Two groups together

![A1 Two groups together](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Group 1: $100$ items, mean $15$, standard deviation $3$. Both groups together: $250$ items, mean $15.6$, standard deviation $\sqrt{13.44}$. Find mean and standard deviation of group 2.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two groups become one. The data of one group can be taken out again.

**2. What do the words tell me?**

- "both groups together" → sums are added

**3. What do I want, and what is my plan?**

- I want: $\bar x$ and $\sigma$ of group 2.
- **My strategy:** $\sum x$ and $\sum x^2$ for all and for group 1, subtract.

**4. Which idea, and why?** **Sums add up,** means and $\sigma$ do not.

📖 **Not clear yet? Read:** [Lesson 6: Repair and combine](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Work with sums and sums of squares: these can simply be added.

**Step 1.** $\sum x$: $3900-1500=2400$ for $150$ items: mean $16$.

**Step 2.** $\sum x^2$: $250(13.44+243.36)=64200$; group 1: $100(9+225)=23400$; rest $40800$.

**Step 3.** $\sigma^2=\dfrac{40800}{150}-256=16$.

**✅ Answer.** $16$; $4$

**🔍 Does it make sense?** $\dfrac{100\cdot15+150\cdot16}{250}=15.6$. ✓

**🩺 Where students slip.** Averaging the standard deviations.

</details>

---

<a id="a2"></a>
### A2 · Shifted sums

![A2 Shifted sums](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\displaystyle\sum_{i=1}^{10}(x_i-5)=10$ and $\displaystyle\sum_{i=1}^{10}(x_i-5)^2=50$. Find mean and variance of $x_i$, and the mean of $(x_i-3)^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** All data are measured from $5$.

**2. What do the words tell me?**

- $x_i-5$ → new variable $y$

**3. What do I want, and what is my plan?**

- I want: Three numbers.
- **My strategy:** Mean and variance of $y$, shift back.

**4. Which idea, and why?** **A shift** moves the mean, not the spread.

📖 **Not clear yet? Read:** [Lesson 5: Shift and stretch](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Put $y=x-5$. The variance does not change by a shift.

**Step 1.** $\bar y=1$, $\bar x=6$. $\sigma^2=5-1=4$.

**Step 2.** Mean of $(x-3)^2=\sigma^2+(\bar x-3)^2=4+9$.

**✅ Answer.** $6$; $4$; $13$

**🔍 Does it make sense?** With $c=5$: $4+1=5=\dfrac{50}{10}$. ✓

**🩺 Where students slip.** Taking $\dfrac{50}{10}=5$ as the variance.

</details>

---

<a id="a3"></a>
### A3 · Mean and median of an AP

![A3 Mean and median of an AP](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The mean deviation about the mean of the AP $a,a+d,\dots,a+100d$ is $255$. Find $|d|$ and the variance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** $101$ evenly spaced values around their middle.

**2. What do the words tell me?**

- $a$ to $a+100d$ → $101$ terms

**3. What do I want, and what is my plan?**

- I want: $|d|$, variance.
- **My strategy:** Distances $d,2d,\dots,50d$ on both sides.

**4. Which idea, and why?** The mean of an AP is its middle term.

📖 **Not clear yet? Read:** [Lesson 5: Shift and stretch](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $101$ terms, the mean is the middle term $a+50d$.

**Step 1.** Sum of the distances: $2|d|(1+2+\dots+50)=2550|d|$. $\dfrac{2550|d|}{101}=255$.

**Step 2.** $|d|=10.1$. Variance $d^2\cdot\dfrac{101^2-1}{12}=850\thinspace d^2$.

**✅ Answer.** $|d|=10.1$; $86708.5$

**🔍 Does it make sense?** $\dfrac{10200}{12}=850$; $850\cdot102.01=86708.5$. ✓

**🩺 Where students slip.** Dividing by $100$ instead of $101$.

</details>

---

<a id="a4"></a>
### A4 · Statements about spread

![A4 Statements about spread](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* Which are true for every set of data?<br>(A) $\sigma^2\ge0$, and $\sigma=0$ only if all values are equal.<br>(B) Adding $10$ to each value raises $\sigma$ by $10$.<br>(C) $\dfrac{\sum x^2}n\ge\bar x^2$.<br>(D) $\sum(x-\bar x)=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Four sentences about spread.

**2. What do the words tell me?**

- "for every set of data" → proof or counterexample

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Write each as a formula.

**4. Which idea, and why?** **Variance** is a mean of squares.

📖 **Not clear yet? Read:** [Lesson 6: Repair and combine](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Variance is a mean of squares.

**Step 1.** **(A) true.** A sum of squares.

**Step 2.** **(B) false.** The distances do not change.

**Step 3.** **(C) true.** The difference is $\sigma^2$.

**Step 4.** **(D) true.** $\sum x-n\bar x=0$.

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** $1,3$ and $11,13$: both $\sigma=1$. ✓

**🩺 Where students slip.** Thinking that a shift changes the spread.

</details>

---

<a id="a5"></a>
### A5 · Leaving out a value

![A5 Leaving out a value](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $20$ observations have mean $10$ and variance $4$. One observation, $8$, is found to be wrong and is left out. Find the new variance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** One value leaves. Number, sum and sum of squares change.

**2. What do the words tell me?**

- "is left out" → $n=19$

**3. What do I want, and what is my plan?**

- I want: The new variance.
- **My strategy:** Repair both sums, divide by $19$.

**4. Which idea, and why?** **Everything** follows from three numbers: $n$, $\sum x$, $\sum x^2$.

📖 **Not clear yet? Read:** [Lesson 6: Repair and combine](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Repair both sums. Then divide by $19$.

**Step 1.** $\sum x=200-8=192$, $\sum x^2=20\cdot104-64=2016$.

**Step 2.** $\sigma^2=\dfrac{2016}{19}-\dfrac{192^2}{361}=\dfrac{38304-36864}{361}$.

**✅ Answer.** $\dfrac{1440}{361}\approx3.99$

**🔍 Does it make sense?** $2016\cdot19=38304$. ✓

**🩺 Where students slip.** Dividing by $20$ again.

</details>

---

<a id="a6"></a>
### A6 · Dice with a condition

![A6 Dice with a condition](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Three dice are thrown. Find the probability that (a) all numbers are different (b) the sum is $15$ (c) the greatest number is exactly $4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Three dice, three questions with different tricks.

**2. What do the words tell me?**

- "greatest exactly $4$" → at most $4$ minus at most $3$

**3. What do I want, and what is my plan?**

- I want: Three probabilities.
- **My strategy:** Choices in a row; mirror $7-x$; difference of two cubes.

**4. Which idea, and why?** $216$ ordered cases below.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** (c): greatest $\le4$ minus greatest $\le3$.

**Step 1.** (a) $\dfrac{6\cdot5\cdot4}{216}$. (b) By $7-x$ the sum becomes $6$: $\binom52=10$ cases.

**Step 2.** (c) $\dfrac{4^3-3^3}{216}$.

**✅ Answer.** (a) $\dfrac59$ (b) $\dfrac5{108}$ (c) $\dfrac{37}{216}$

**🔍 Does it make sense?** Sum $15$: $663$: $3$, $654$: $6$, $555$: $1$: $10$. ✓

**🩺 Where students slip.** Counting sums without order: the $216$ cases are ordered.

</details>

---

<a id="a7"></a>
### A7 · Matching: probabilities

![A7 Matching: probabilities](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Two dice are thrown. Match.

| Event | Probability |
|---|---|
| (P) sum $7$ | (1) $\frac{11}{36}$ |
| (Q) at least one six | (2) $\frac5{12}$ |
| (R) first number greater than the second | (3) $\frac16$ |
| (S) product odd | (4) $\frac14$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Four events in one table of $36$ cells.

**2. What do the words tell me?**

- two dice → $6\times6$ table

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Count the cells for each.

**4. Which idea, and why?** **Each cell** has the same chance.

📖 **Not clear yet? Read:** [Lesson 12: Games without end, and chance as area](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Draw the $6\times6$ table.

**Step 1.** P: $6$ cells. Q: $36-25=11$.

**Step 2.** R: $\dfrac{36-6}2=15$. S: both odd: $9$.

**✅ Answer.** P→3, Q→1, R→2, S→4

**🔍 Does it make sense?** R: $15$ above, $15$ below, $6$ on the diagonal. ✓

**🩺 Where students slip.** Counting $(6,6)$ twice in Q.

</details>

---

<a id="a8"></a>
### A8 · Letters in envelopes

![A8 Letters in envelopes](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Four letters are put at random into four addressed envelopes. Find the probability that (a) all are right (b) none is right (c) exactly two are right.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Letters and envelopes are mixed at random.

**2. What do the words tell me?**

- "none is right" → derangement

**3. What do I want, and what is my plan?**

- I want: Three probabilities.
- **My strategy:** Good cases with $D_k$, divide by $4!$.

**4. Which idea, and why?** The right ones are chosen, the others must all be wrong.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Derangements from Chapter 4: $D_2=1$, $D_4=9$.

**Step 1.** (a) $\dfrac1{24}$. (b) $\dfrac9{24}$.

**Step 2.** (c) $\binom42D_2=6$.

**✅ Answer.** (a) $\dfrac1{24}$ (b) $\dfrac38$ (c) $\dfrac14$

**🔍 Does it make sense?** Right letters $0,1,2,4$: $9+8+6+1=24$. ✓

**🩺 Where students slip.** Looking for 'exactly three right'. It is impossible.

</details>

---

<a id="a9"></a>
### A9 · Birthday

![A9 Birthday](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Five friends choose independently one of $10$ numbers. Find the probability that at least two choose the same number.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Five people choose. Do two of them agree?

**2. What do the words tell me?**

- "at least two the same" → opposite: all different

**3. What do I want, and what is my plan?**

- I want: The probability.
- **My strategy:** Choices in a row ÷ $10^5$, then the complement.

**4. Which idea, and why?** One simple opposite instead of many cases.

📖 **Not clear yet? Read:** [Lesson 9: At least one: ask for the opposite](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** The opposite: all different.

**Step 1.** $\dfrac{10\cdot9\cdot8\cdot7\cdot6}{10^5}=0.3024$.

**✅ Answer.** $0.6976$

**🔍 Does it make sense?** $30240$ of $100000$. ✓

**🩺 Where students slip.** Counting the pairs directly. Many cases overlap.

</details>

---

<a id="a10"></a>
### A10 · Until the first success

![A10 Until the first success](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A and B throw a die in turn, A begins. Who first throws a six wins. Find the probability that A wins.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** The dice go round and round until a six appears.

**2. What do the words tell me?**

- "in turn", no end → the game repeats itself

**3. What do I want, and what is my plan?**

- I want: $P(\text{A wins})$.
- **My strategy:** First throw, or both fail and start again.

**4. Which idea, and why?** After one full round everything is as at the beginning.

📖 **Not clear yet? Read:** [Lesson 12: Games without end, and chance as area](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** A wins in round $1$, or both fail and the game starts anew.

**Step 1.** $p=\dfrac16+\left(\dfrac56\right)^2p$.

**Step 2.** $p\left(1-\dfrac{25}{36}\right)=\dfrac16$.

**✅ Answer.** $\dfrac6{11}$

**🔍 Does it make sense?** B: $\dfrac56\cdot\dfrac6{11}=\dfrac5{11}$: sum $1$. ✓

**🩺 Where students slip.** Saying $\dfrac12$, because both have the same die.

</details>

---

<a id="a11"></a>
### A11 · Exactly k times

![A11 Exactly k times](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A fair coin is tossed $8$ times. Find the probability of (a) exactly $3$ heads (b) more heads than tails.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

How many rows of $8$ tosses have exactly $3$ heads? And what does symmetry say about "more heads" and "more tails"?

📖 **Not clear yet? Read:** [Lesson 11: Independent, and again and again](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** $\binom83$ over $2^8$; then (all − equal) ÷ $2$.

> **Key idea.** Choose the places of the heads. For (b) use symmetry.

**Step 1.** (a) $\dfrac{\binom83}{2^8}=\dfrac{56}{256}$.

**Step 2.** (b) Equal: $\dfrac{\binom84}{256}=\dfrac{70}{256}$. The rest is divided equally: $\dfrac{256-70}{2\cdot256}$.

**✅ Answer.** (a) $\dfrac7{32}$ (b) $\dfrac{93}{256}$

**🔍 Does it make sense?** $56+28+8+1=93$. ✓

**🩺 Where students slip.** Answering $\dfrac12$ in (b) and forgetting the draw.

</details>

---

<a id="a12"></a>
### A12 · Geometric probability

![A12 Geometric probability](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Two friends arrive independently at a random moment between $5$ and $6$ o'clock. Each waits $20$ minutes. Find the probability that they meet. The figure shows the good region. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Draw both times as one point in a square. Where do they meet?

📖 **Not clear yet? Read:** [Lesson 12: Games without end, and chance as area](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Strip along the diagonal: whole square minus two triangles.

> **Key idea.** Point $(x,y)$ in a square with side $60$. Condition $|x-y|\le20$.

**Step 1.** The two white triangles have the legs $40$: together $1600$.

**Step 2.** $1-\dfrac{1600}{3600}$.

**✅ Answer.** $\dfrac59$

**🔍 Does it make sense?** $\left(\dfrac{40}{60}\right)^2=\dfrac49$ for not meeting. ✓

**🩺 Where students slip.** Answering $\dfrac{20}{60}$.

</details>

---

<a id="a13"></a>
### A13 · Quadratic with dice

![A13 Quadratic with dice](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $b$ and $c$ are the numbers of two dice. Find the probability that $x^2+bx+c=0$ has real roots.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Which condition on $b$ and $c$ makes the roots real? Go through the values of $b$.

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $c\le\dfrac{b^2}4$, count for each $b$ up to $6$.

> **Key idea.** $b^2\ge4c$. Go through $b=1,\dots,6$.

**Step 1.** Good $c$: $b=2$: $1$; $b=3$: $2$; $b=4$: $4$; $b=5$: $6$; $b=6$: $6$.

**Step 2.** $19$ of $36$.

**✅ Answer.** $\dfrac{19}{36}$

**🔍 Does it make sense?** $0+1+2+4+6+6=19$. ✓

**🩺 Where students slip.** Allowing $c$ greater than $6$ for $b=5,6$.

</details>

---

<a id="a14"></a>
### A14 · Three corners

![A14 Three corners](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Three corners of a regular hexagon are chosen at random. Find the probability that the triangle is (a) equilateral (b) right-angled.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

When is an angle in a circle a right angle?

📖 **Not clear yet? Read:** [Lesson 10: Probability by counting](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Diameters × third corners; equilateral: every second corner.

> **Key idea.** A right angle needs a diameter as one side.

**Step 1.** All: $\binom63=20$. Equilateral: $2$.

**Step 2.** $3$ diameters, each with $4$ third corners: $12$.

**✅ Answer.** (a) $\dfrac1{10}$ (b) $\dfrac35$

**🔍 Does it make sense?** $2+12+6=20$: the other $6$ are obtuse. ✓

**🩺 Where students slip.** Counting $6$ equilateral triangles.

</details>

---

<a id="a15"></a>
### A15 · Best use of three tries

![A15 Best use of three tries](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A machine makes $10\thinspace \%$ faulty parts. Three parts are tested. Find the probability that (a) none is faulty (b) exactly one (c) how many parts must be tested so that at least one faulty part is found with more than $50\thinspace \%$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

For (c): what is the opposite of "at least one faulty part"?

📖 **Not clear yet? Read:** [Lesson 12: Games without end, and chance as area](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $0.9^n$; try $n$ until it is below one half.

> **Key idea.** Independent: multiply. (c): $0.9^n<0.5$.

**Step 1.** (a) $0.9^3$. (b) $3\cdot0.1\cdot0.81$.

**Step 2.** (c) $0.9^6=0.531$, $0.9^7=0.478$.

**✅ Answer.** (a) $0.729$ (b) $0.243$ (c) $7$

**🔍 Does it make sense?** $0.729+0.243=0.972\lt1$. ✓

**🩺 Where students slip.** Answering $5$, because $5\cdot10\thinspace \%=50\thinspace \%$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
