# Probability — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $P(A\mid B)$: probability of $A$ if $B$ has happened. $A'$: not $A$. $AB$: both. $E(X)=\mu$ mean, $\mathrm{Var}(X)=\sigma^2$. $q=1-p$. $\binom nr$ = number of choices.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Both ways · [B2](#b2) Two children · [B3](#b3) Red and black die · [B4](#b4) Cards · [B5](#b5) One die · [B6](#b6) Find p · [B7](#b7) Two try · [B8](#b8) Two bags · [B9](#b9) Three machines · [B10](#b10) Find k · [B11](#b11) Three coins · [B12](#b12) One die again · [B13](#b13) Six throws · [B14](#b14) Back to n and p · [B15](#b15) At least one six

**🟡 Medium** — [M1](#m1) Rare disease · [M2](#m2) The truth · [M3](#m3) Lost card · [M4](#m4) How often? · [M5](#m5) In turn · [M6](#m6) Hits · [M7](#m7) The larger one · [M8](#m8) Two unknowns · [M9](#m9) Two more · [M10](#m10) Most likely · [M11](#m11) Bulbs · [M12](#m12) Squares · [M13](#m13) Three independent · [M14](#m14) Pairs only · [M15](#m15) Given one head

**🔴 Advanced** — [A1](#a1) Four solvers · [A2](#a2) Two urns · [A3](#a3) Three friends · [A4](#a4) No two heads · [A5](#a5) Meeting · [A6](#a6) Broken stick · [A7](#a7) Wrong envelopes · [A8](#a8) Which bag? · [A9](#a9) Two matches · [A10](#a10) Different faces · [A11](#a11) Waiting for a pattern · [A12](#a12) Six before seven · [A13](#a13) True? · [A14](#a14) Three numbers · [A15](#a15) Which coin?

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Both ways

![B1 Both ways](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

$P(A)=0.6$, $P(B)=0.3$, $P(A\cap B)=0.2$. $P(A\mid B)$ and $P(B\mid A)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- $A\mid B$ → divide by $P(B)$

**2. Which idea, and why?** $B$ is the new whole.

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Divide by the given one.

**✅ Answer.** $\frac23$; $\frac13$

**🔍 Does it make sense?** $0.2=\dfrac23\cdot0.3$. ✓

</details>

---

<a id="b2"></a>
### B2 · Two children

![B2 Two children](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

A family has two children. Probability of two girls, if (a) at least one is a girl, (b) the elder is a girl?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "at least one", "the elder" → two different worlds

**2. Which idea, and why?** $3$ cases are left, or $2$.

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** GG, GB, BG; GG, GB.

**✅ Answer.** (a) $\frac13$; (b) $\frac12$

**🔍 Does it make sense?** $\dfrac{1/4}{3/4}=\dfrac13$. ✓

**🩺 Where students slip.** The same answer for both.

</details>

---

<a id="b3"></a>
### B3 · Red and black die

![B3 Red and black die](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

A red and a black die are thrown. Probability of the sum $8$, if the red one shows less than $4$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "if the red one …" → $3\cdot6$ cases

**2. Which idea, and why?** The red die has only three values.

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $18$ cases; $(2,6)$, $(3,5)$.

**✅ Answer.** $\frac19$

**🔍 Does it make sense?** $\dfrac2{18}=\dfrac19$. ✓

</details>

---

<a id="b4"></a>
### B4 · Cards

![B4 Cards](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Three cards without putting back. Probability of king, king, ace in this order?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "without putting back" → the bag changes

**2. Which idea, and why?** $52$, $51$, $50$.

📖 **Not clear yet? Read:** [Lesson 2: Trees](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\frac4{52}\cdot\frac3{51}\cdot\frac4{50}$.

**✅ Answer.** $\frac2{5525}$

**🔍 Does it make sense?** $\dfrac{48}{132600}=\dfrac2{5525}$. ✓

</details>

---

<a id="b5"></a>
### B5 · One die

![B5 One die](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

One die: $E$ a multiple of $3$, $F$ even. Independent?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "independent?" → compare $P(EF)$ with the product

**2. Which idea, and why?** That is the definition.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $\frac13\cdot\frac12$; both: only $6$.

**✅ Answer.** yes: $\frac16=\frac16$

**🔍 Does it make sense?** $\dfrac26\cdot\dfrac36=\dfrac16$. ✓

</details>

---

<a id="b6"></a>
### B6 · Find p

![B6 Find p](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$P(A)=\frac12$, $P(A\cup B)=\frac35$, $P(B)=p$. $p$, if $A,B$ are (a) exclusive, (b) independent?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- exclusive / independent → $P(AB)=0$ / product

**2. Which idea, and why?** Only this term differs.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $\frac35=\frac12+p$; $\frac35=\frac12+p-\frac p2$.

**✅ Answer.** (a) $\frac1{10}$; (b) $\frac15$

**🔍 Does it make sense?** $\dfrac12+\dfrac15-\dfrac1{10}=\dfrac35$. ✓

</details>

---

<a id="b7"></a>
### B7 · Two try

![B7 Two try](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$A$ solves a problem with $\frac12$, $B$ with $\frac13$, independently. (a) The problem is solved, (b) exactly one solves it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "solved" → at least one

**2. Which idea, and why?** $1-$ none is shortest.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $1-\frac12\cdot\frac23$; $\frac12\cdot\frac23+\frac12\cdot\frac13$.

**✅ Answer.** (a) $\frac23$; (b) $\frac12$

**🔍 Does it make sense?** $\dfrac12+\dfrac16=\dfrac23$ (exactly one + both). ✓

</details>

---

<a id="b8"></a>
### B8 · Two bags

![B8 Two bags](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Bag I: $3$ red, $4$ black. Bag II: $5$ red, $6$ black. A bag is chosen at random, one ball drawn. (a) It is red. (b) It is red: from bag II?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- bag, then ball → two branches
- "from II?" → backwards

**2. Which idea, and why?** One branch divided by all.

📖 **Not clear yet? Read:** [Lesson 2: Trees](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\frac12\left(\frac37+\frac5{11}\right)$.

**✅ Answer.** (a) $\frac{34}{77}$; (b) $\frac{35}{68}$

**🔍 Does it make sense?** $\dfrac{33+35}{77}\cdot\dfrac12=\dfrac{34}{77}$. ✓

</details>

---

<a id="b9"></a>
### B9 · Three machines

![B9 Three machines](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Machines $A,B,C$ make $25\%,35\%,40\%$ of the bolts; $5\%,4\%,2\%$ of them are bad. A bolt is bad. From $B$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- shares and bad rates → count bolts

**2. Which idea, and why?** Whole numbers are easier than fractions.

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $125+140+80=345$ of $10\thinspace 000$.

**✅ Answer.** $\frac{28}{69}$

**🔍 Does it make sense?** $\dfrac{140}{345}=\dfrac{28}{69}$. ✓

</details>

---

<a id="b10"></a>
### B10 · Find k

![B10 Find k](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$X=0,1,2,\ldots,7$ with $P=0,k,2k,2k,3k,k^2,2k^2,7k^2+k$. Find $k$ and $P(X\lt3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- table with $k$ → sum $1$

**2. Which idea, and why?** Something must happen.

📖 **Not clear yet? Read:** [Lesson 5: A number that depends on luck](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $10k^2+9k-1=0$.

**✅ Answer.** $k=\frac1{10}$; $\frac3{10}$

**🔍 Does it make sense?** $\dfrac{10}{100}+\dfrac9{10}=1$. ✓

**🩺 Where students slip.** $k=-1$ is not allowed.

</details>

---

<a id="b11"></a>
### B11 · Three coins

![B11 Three coins](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Distribution and mean of the number of heads with three coins?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- number of heads → count the eight cases

**2. Which idea, and why?** All are equally likely.

📖 **Not clear yet? Read:** [Lesson 5: A number that depends on luck](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $1,3,3,1$ of $8$.

**✅ Answer.** $\frac18,\frac38,\frac38,\frac18$; $1.5$

**🔍 Does it make sense?** $\dfrac{0+3+6+3}8=1.5$. ✓

</details>

---

<a id="b12"></a>
### B12 · One die again

![B12 One die again](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Mean and variance of one die? $\sigma$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- variance → $E(X^2)-\mu^2$

**2. Which idea, and why?** $E(X^2)=\dfrac{91}6$.

📖 **Not clear yet? Read:** [Lesson 7: How wide?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\frac{91}6-\frac{49}4$.

**✅ Answer.** $3.5$; $\frac{35}{12}$; $1.71$

**🔍 Does it make sense?** $\dfrac{182-147}{12}=\dfrac{35}{12}$. ✓

</details>

---

<a id="b13"></a>
### B13 · Six throws

![B13 Six throws](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

A die is thrown $6$ times, odd = success. Probability of (a) $5$ successes, (b) at least $5$, (c) at most $5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- same trial $6$ times → binomial, $p=\dfrac12$

**2. Which idea, and why?** All have the factor $\dfrac1{64}$.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\frac6{64}$; $\frac{6+1}{64}$; $1-\frac1{64}$.

**✅ Answer.** (a) $\frac3{32}$; (b) $\frac7{64}$; (c) $\frac{63}{64}$

**🔍 Does it make sense?** $\dfrac6{64}=\dfrac3{32}$. ✓

</details>

---

<a id="b14"></a>
### B14 · Back to n and p

![B14 Back to n and p](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

A binomial distribution has mean $6$ and variance $4$. $n$, $p$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- mean and variance → divide

**2. Which idea, and why?** $\dfrac{npq}{np}=q$.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $q=\frac46$.

**✅ Answer.** $18$; $\frac13$

**🔍 Does it make sense?** $18\cdot\dfrac13\cdot\dfrac23=4$. ✓

</details>

---

<a id="b15"></a>
### B15 · At least one six

![B15 At least one six](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Four throws of a die. At least one six?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "at least one" → $1-$ none

**2. Which idea, and why?** One case instead of four.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $1-\left(\frac56\right)^4$.

**✅ Answer.** $\frac{671}{1296}$

**🔍 Does it make sense?** $1296-625=671$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Rare disease

![M1 Rare disease](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

$0.1\%$ of the people have a disease. A test finds $90\%$ of the sick and calls $1\%$ of the healthy sick. A person is tested positive. Sick?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- rare cause, known test → Bayes by counting

**2. Which idea, and why?** The many healthy people give many false alarms.

**3. My strategy.** Count, positives, divide.

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Count $100\thinspace 000$ people.

**Step 1.** $100\thinspace000$ people: $100$ sick, $99\thinspace900$ healthy.

**Step 2.** Positive: $0.9\cdot100=90$ sick and $0.01\cdot99\thinspace900=999$ healthy.

**Step 3.** $\dfrac{90}{90+999}=\dfrac{90}{1089}\approx8.3\%$.

**✅ Answer.** $\frac{90}{1089}\approx8.3\%$

**🔍 Does it make sense?** $90+999=1089$. ✓

**🩺 Where students slip.** $90\%$.

</details>

---

<a id="m2"></a>
### M2 · The truth

![M2 The truth](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

A man speaks the truth in $3$ of $4$ cases. He throws a die and says: six. Was it a six?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "he says six" → two ways

**2. Which idea, and why?** The report can come from a six or from a lie.

**3. My strategy.** Two branches, one ÷ both.

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** He lies by saying six when it is none.

**Step 1.** Six and truth: $\dfrac16\cdot\dfrac34=\dfrac3{24}$.

**Step 2.** No six and lie: $\dfrac56\cdot\dfrac14=\dfrac5{24}$.

**Step 3.** $\dfrac3{3+5}=\dfrac38$.

**✅ Answer.** $\frac38$

**🔍 Does it make sense?** $\dfrac3{24}+\dfrac5{24}=\dfrac13$. ✓

**🩺 Where students slip.** $\frac34$.

</details>

---

<a id="m3"></a>
### M3 · Lost card

![M3 Lost card](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

One card is lost from a pack of $52$. Two cards are drawn: both diamonds. Was the lost one a diamond?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- a hidden first step, a later result → Bayes

**2. Which idea, and why?** Both cases have the same $\binom{51}2$ below: it cancels.

**3. My strategy.** Two cases, pairs, ratio.

📖 **Not clear yet? Read:** [Lesson 4: Looking back](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Four cases or two.

**Step 1.** Lost one a diamond ($\dfrac14$): $12$ diamonds left: $\binom{12}2=66$ pairs.

**Step 2.** Not a diamond ($\dfrac34$): $13$ left: $\binom{13}2=78$ pairs.

**Step 3.** Ratio $1\cdot66:3\cdot78=66:234$.

**Step 4.** $\dfrac{66}{300}=\dfrac{11}{50}$.

**✅ Answer.** $\frac{11}{50}$

**🔍 Does it make sense?** $\dfrac{11}{50}\lt\dfrac14$: seeing diamonds makes it less likely. ✓

**🩺 Where students slip.** $\frac14$.

</details>

---

<a id="m4"></a>
### M4 · How often?

![M4 How often?](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

How many tosses of a coin are needed so that at least one head comes with more than $90\%$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "at least one", how many → $1-q^n$

**2. Which idea, and why?** Only "none" must be rare.

**3. My strategy.** Inequality, powers.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $1-\frac1{2^n}$.

**Step 1.** At least one head: $1-\dfrac1{2^n}\gt0.9$.

**Step 2.** $\dfrac1{2^n}\lt0.1$: $2^n\gt10$.

**Step 3.** $2^3=8$, $2^4=16$: $n=4$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $1-\dfrac1{16}=0.9375$; $1-\dfrac18=0.875$. ✓

**🩺 Where students slip.** $2$.

</details>

---

<a id="m5"></a>
### M5 · In turn

![M5 In turn](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$A$ and $B$ throw a die in turn, $A$ first; the first six wins. Chances?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "in turn, first six wins" → geometric series

**2. Which idea, and why?** After two misses the game starts again.

**3. My strategy.** $A$'s throws, sum, rest for $B$.

📖 **Not clear yet? Read:** [Lesson 9: Who is first?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $\frac1{1+q}$.

**Step 1.** $A$ wins in throw $1,3,5,\ldots$: $p+q^2p+q^4p+\ldots=\dfrac p{1-q^2}$.

**Step 2.** $=\dfrac{1/6}{1-25/36}=\dfrac{1/6}{11/36}=\dfrac6{11}$.

**Step 3.** $B$: $1-\dfrac6{11}=\dfrac5{11}$.

**✅ Answer.** $\frac6{11}$; $\frac5{11}$

**🔍 Does it make sense?** $\dfrac5{11}=\dfrac56\cdot\dfrac6{11}$: $B$ is first after one miss. ✓

**🩺 Where students slip.** $\frac12$ each.

</details>

---

<a id="m6"></a>
### M6 · Hits

![M6 Hits](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

A gun hits with $\frac34$. How many shots at least, so that the target is hit with more than $99\%$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "hit with more than" → $1-$ no hit

**2. Which idea, and why?** Only all misses are bad.

**3. My strategy.** Inequality, powers.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $\left(\frac14\right)^n\lt0.01$.

**Step 1.** At least one hit: $1-\left(\dfrac14\right)^n\gt0.99$.

**Step 2.** $\left(\dfrac14\right)^n\lt\dfrac1{100}$: $4^n\gt100$.

**Step 3.** $4^3=64$, $4^4=256$: $n=4$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $1-\dfrac1{256}\approx0.996$. ✓

**🩺 Where students slip.** $2$.

</details>

---

<a id="m7"></a>
### M7 · The larger one

![M7 The larger one](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Two dice. $X$: the larger number (or the common one). $P(X=k)$, $E(X)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "the larger" → "at most $k$" first

**2. Which idea, and why?** At most means both, that is easy.

**3. My strategy.** $P(X\le k)$, difference, mean.

📖 **Not clear yet? Read:** [Lesson 6: The balance point](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $P(X\le k)=\frac{k^2}{36}$.

**Step 1.** $X\le k$: both at most $k$: $k^2$ of $36$.

**Step 2.** $P(X=k)=\dfrac{k^2-(k-1)^2}{36}=\dfrac{2k-1}{36}$.

**Step 3.** $E(X)=\dfrac1{36}(1+6+15+28+45+66)=\dfrac{161}{36}$.

**✅ Answer.** $\frac{2k-1}{36}$; $\frac{161}{36}\approx4.47$

**🔍 Does it make sense?** $1+3+5+7+9+11=36$. ✓

**🩺 Where students slip.** $E=6$.

</details>

---

<a id="m8"></a>
### M8 · Two unknowns

![M8 Two unknowns](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

$A,B$ independent, $P(AB)=\frac16$, $P(\text{neither})=\frac13$, $P(A)\gt P(B)$. Find both.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- independent, both and neither known → sum and product

**2. Which idea, and why?** Sum and product give a quadratic.

**3. My strategy.** Two equations, quadratic, order.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Sum and product.

**Step 1.** Neither: $1-(a+b)+ab=\dfrac13$ with $ab=\dfrac16$.

**Step 2.** $a+b=\dfrac56$.

**Step 3.** $t^2-\dfrac56t+\dfrac16=0$: $6t^2-5t+1=0$: $t=\dfrac12,\dfrac13$.

**✅ Answer.** $\frac12$, $\frac13$

**🔍 Does it make sense?** $\dfrac12\cdot\dfrac23=\dfrac13$. ✓

**🩺 Where students slip.** $1-a-b=\frac13$.

</details>

---

<a id="m9"></a>
### M9 · Two more

![M9 Two more](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

An urn has $5$ red, $5$ black balls. One is drawn and put back with $2$ more of its colour. Now a second one: red?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- the first colour is **not** told → both branches

**2. Which idea, and why?** The second chance depends on the first colour.

**3. My strategy.** Tree, add.

📖 **Not clear yet? Read:** [Lesson 2: Trees](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Two branches.

**Step 1.** First red ($\dfrac12$): now $7$ red of $12$.

**Step 2.** First black ($\dfrac12$): still $5$ red of $12$.

**Step 3.** $\dfrac12\cdot\dfrac7{12}+\dfrac12\cdot\dfrac5{12}=\dfrac12$.

**✅ Answer.** $\frac12$

**🔍 Does it make sense?** $7+5=12$: red and black play the same role. ✓

**🩺 Where students slip.** $\frac7{12}$.

</details>

---

<a id="m10"></a>
### M10 · Most likely

![M10 Most likely](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Most likely number of successes: $n=11$, $p=\frac13$; and $n=10$, $p=\frac14$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "most likely" → compare neighbours

**2. Which idea, and why?** The values grow up to $(n+1)p$, then fall.

**3. My strategy.** $(n+1)p$, whole or not.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $(n+1)p$.

**Step 1.** $\dfrac{P(r)}{P(r-1)}=\dfrac{n-r+1}r\cdot\dfrac pq\ge1$ exactly if $r\le(n+1)p$.

**Step 2.** $n=11$, $p=\dfrac13$: $(n+1)p=4$: whole: $3$ and $4$ are equal.

**Step 3.** $n=10$, $p=\dfrac14$: $2.75$: $2$.

**✅ Answer.** $3$ and $4$; $2$

**🔍 Does it make sense?** $\dfrac{11-4+1}4\cdot\dfrac12=1$. ✓

**🩺 Where students slip.** Only $4$.

</details>

---

<a id="m11"></a>
### M11 · Bulbs

![M11 Bulbs](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$6$ of $30$ bulbs are bad. $4$ are drawn (each put back). Distribution of the number of bad ones? Mean?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "put back" → the same chance each time

**2. Which idea, and why?** So it is binomial.

**3. My strategy.** $p$, formula, mean.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** $p=\frac15$.

**Step 1.** $p=\dfrac6{30}=\dfrac15$, $q=\dfrac45$, $n=4$.

**Step 2.** $P(r)=\binom4r\dfrac{4^{4-r}}{625}$: $256,\ 4\cdot64,\ 6\cdot16,\ 4\cdot4,\ 1$ of $625$.

**Step 3.** Mean $np=0.8$.

**✅ Answer.** $\frac{256}{625},\frac{256}{625},\frac{96}{625},\frac{16}{625},\frac1{625}$; $0.8$

**🔍 Does it make sense?** $256+256+96+16+1=625$. ✓

**🩺 Where students slip.** Without putting back: not binomial.

</details>

---

<a id="m12"></a>
### M12 · Squares

![M12 Squares](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$E(X)=2$, $\mathrm{Var}(X)=3$. $E\left((2X-1)^2\right)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- mean of a square → $E(X^2)$

**2. Which idea, and why?** Means of sums can be split.

**3. My strategy.** $E(X^2)$, multiply out.

📖 **Not clear yet? Read:** [Lesson 7: How wide?](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $E(X^2)=7$.

**Step 1.** $E(X^2)=\mathrm{Var}+\mu^2=3+4=7$.

**Step 2.** $(2X-1)^2=4X^2-4X+1$.

**Step 3.** $4\cdot7-4\cdot2+1=21$.

**✅ Answer.** $21$

**🔍 Does it make sense?** $\mathrm{Var}(2X-1)+3^2=12+9=21$. ✓

**🩺 Where students slip.** $(2\cdot2-1)^2=9$.

</details>

---

<a id="m13"></a>
### M13 · Three independent

![M13 Three independent](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Three independent events have $\frac12,\frac13,\frac14$. (a) At least one, (b) exactly one?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "at least one", "exactly one" → none; three branches

**2. Which idea, and why?** Independent: multiply.

**3. My strategy.** None, then one success and two misses.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** None: $\frac12\cdot\frac23\cdot\frac34$.

**Step 1.** None: $\dfrac12\cdot\dfrac23\cdot\dfrac34=\dfrac14$: at least one $\dfrac34$.

**Step 2.** Only the first: $\dfrac12\cdot\dfrac23\cdot\dfrac34=\dfrac6{24}$.

**Step 3.** Only the second: $\dfrac12\cdot\dfrac13\cdot\dfrac34=\dfrac3{24}$; only the third: $\dfrac12\cdot\dfrac23\cdot\dfrac14=\dfrac2{24}$.

**Step 4.** Together $\dfrac{11}{24}$.

**✅ Answer.** (a) $\frac34$; (b) $\frac{11}{24}$

**🔍 Does it make sense?** $\dfrac{11}{24}\lt\dfrac34$. ✓

**🩺 Where students slip.** Adding: $\frac{13}{12}$.

</details>

---

<a id="m14"></a>
### M14 · Pairs only

![M14 Pairs only](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Two coins. $A$: first is head, $B$: second is head, $C$: both equal. Independent in pairs? All three?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "in pairs", "all three" → four checks

**2. Which idea, and why?** The third is fixed by the other two.

**3. My strategy.** Write four cases, products.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Check all products.

**Step 1.** $P(AB)=P(BC)=P(CA)=\frac14$, $P(ABC)=\frac14$.

**✅ Answer.** pairs yes, all three no

**🔍 Does it make sense?** $\dfrac12\cdot\dfrac12=\dfrac14$, but $\dfrac12\cdot\dfrac12\cdot\dfrac12=\dfrac18$. ✓

**🩺 Where students slip.** Pairs are enough.

</details>

---

<a id="m15"></a>
### M15 · Given one head

![M15 Given one head](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Five tosses. Exactly four heads, if there is at least one head?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "if there is at least one" → smaller world

**2. Which idea, and why?** Only TTTTT falls out.

**3. My strategy.** Count the new whole, the good ones.

📖 **Not clear yet? Read:** [Lesson 8: The same trial, many times](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $\frac5{32}:\frac{31}{32}$.

**Step 1.** At least one head: $32-1=31$ cases.

**Step 2.** Exactly four heads: $\binom54=5$ cases, all of them inside.

**Step 3.** $\dfrac5{31}$.

**✅ Answer.** $\frac5{31}$

**🔍 Does it make sense?** $\dfrac5{32}\cdot\dfrac{32}{31}=\dfrac5{31}$. ✓

**🩺 Where students slip.** $\frac5{32}$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Four solvers

![A1 Four solvers](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

Four persons solve a problem independently with $\frac12,\frac34,\frac14,\frac18$. Probability that at least one solves it?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Four people try at once.

**2. What do the words tell me?**

- "at least one" → none

**3. What do I want, and what is my plan?**

- I want: One chance.
- **My strategy:** Misses, product, rest.

**4. Which idea, and why?** "None" is **one** case, "at least one" has fifteen.

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $1-$ none.

**Step 1.** Misses: $\dfrac12,\dfrac14,\dfrac34,\dfrac78$.

**Step 2.** None: $\dfrac12\cdot\dfrac14\cdot\dfrac34\cdot\dfrac78=\dfrac{21}{256}$.

**Step 3.** $1-\dfrac{21}{256}=\dfrac{235}{256}$.

**✅ Answer.** $\frac{235}{256}$

**🔍 Does it make sense?** Larger than $\dfrac34$, the best single one. ✓

**🩺 Where students slip.** Sum.

</details>

---

<a id="a2"></a>
### A2 · Two urns

![A2 Two urns](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

$U_1$: $3$ white, $2$ red. $U_2$: $1$ white. Coin: head: one ball goes from $U_1$ to $U_2$; tail: two balls. Then one ball is drawn from $U_2$. (a) White? (b) White: was it head?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A coin decides how much is moved.

**2. What do the words tell me?**

- two stages → tree with branches in branches

**3. What do I want, and what is my plan?**

- I want: White; then backwards.
- **My strategy:** Each branch: what moved, what is in $U_2$ now; add; divide.

**4. Which idea, and why?** The second urn **changes** with what was moved.

📖 **Not clear yet? Read:** [Lesson 11: One proof after the other](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Two steps in each branch.

**Step 1.** Head: $\frac12\left(\frac35+\frac25\cdot\frac12\right)=\frac25$.

**Step 2.** Tail: $\frac12\left(\frac3{10}+\frac6{10}\cdot\frac23+\frac1{10}\cdot\frac13\right)=\frac{11}{30}$.

**✅ Answer.** (a) $\frac{23}{30}$; (b) $\frac{12}{23}$

**🔍 Does it make sense?** $\dfrac{12}{30}+\dfrac{11}{30}=\dfrac{23}{30}$. ✓

**🩺 Where students slip.** (b) $\frac12$.

</details>

---

<a id="a3"></a>
### A3 · Three friends

![A3 Three friends](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

$A,B,C$ throw a ball, each time to one of the two others with equal chance. $A$ starts. Probability that $A$ has it after $n$ throws?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A ball goes round three friends.

**2. What do the words tell me?**

- "after $n$ throws" → last step

**3. What do I want, and what is my plan?**

- I want: A formula.
- **My strategy:** Equation with the step before, fixed value, factor.

**4. Which idea, and why?** Only the **last** throw matters.

📖 **Not clear yet? Read:** [Lesson 10: Only the last step](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $p_n=\frac12(1-p_{n-1})$.

**Step 1.** $A$ has it after $n$ throws only if he did **not** have it before: then $\dfrac12$: $p_n=\dfrac12(1-p_{n-1})$.

**Step 2.** Fixed value: $p=\dfrac12(1-p)$: $p=\dfrac13$.

**Step 3.** $p_n-\dfrac13=-\dfrac12\left(p_{n-1}-\dfrac13\right)$, $p_0=1$.

**Step 4.** $p_n=\dfrac13+\dfrac23\left(-\dfrac12\right)^n$.

**✅ Answer.** $\frac13+\frac23\left(-\frac12\right)^n$

**🔍 Does it make sense?** $n=1$: $0$; $n=2$: $\dfrac13+\dfrac16=\dfrac12$. ✓

**🩺 Where students slip.** $\frac13$ always.

</details>

---

<a id="a4"></a>
### A4 · No two heads

![A4 No two heads](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

Ten tosses. Probability that two heads never follow each other?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Heads must stay apart.

**2. What do the words tell me?**

- "never follow each other" → count rows step by step

**3. What do I want, and what is my plan?**

- I want: Chance.
- **My strategy:** Look at the end of the row, add, divide by $2^{10}$.

**4. Which idea, and why?** After H there must be **T before it**.

📖 **Not clear yet? Read:** [Lesson 10: Only the last step](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $a_n=a_{n-1}+a_{n-2}$.

**Step 1.** $a_n$: rows of length $n$ without HH. Last T: $a_{n-1}$; last TH: $a_{n-2}$.

**Step 2.** $a_1=2$, $a_2=3$, then $5,8,13,21,34,55,89,144$.

**Step 3.** $\dfrac{144}{1024}=\dfrac9{64}$.

**✅ Answer.** $\frac{144}{1024}=\frac9{64}$

**🔍 Does it make sense?** $a_3=5$: TTT, HTT, THT, TTH, HTH. ✓

**🩺 Where students slip.** $\left(\frac34\right)^9$.

</details>

---

<a id="a5"></a>
### A5 · Meeting

![A5 Meeting](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

Two friends come at random between $5$ and $6$; each waits $15$ minutes. Do they meet?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Two people come at random.

**2. What do the words tell me?**

- two random times → a point in a square

**3. What do I want, and what is my plan?**

- I want: Area share.
- **My strategy:** Condition, bad corners, rest.

**4. Which idea, and why?** Every pair of times is **equally likely**.

📖 **Not clear yet? Read:** [Lesson 12: Chance as a field](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Square $60\times60$.

**Step 1.** Times $x$, $y$ in $[0,60]$: meeting: $\lvert x-y\rvert\le15$.

**Step 2.** Bad: two right triangles with side $45$: together $45^2$.

**Step 3.** $1-\dfrac{45^2}{60^2}=1-\dfrac9{16}=\dfrac7{16}$.

**✅ Answer.** $\frac7{16}$

**🔍 Does it make sense?** $\left(\dfrac{45}{60}\right)^2=\dfrac9{16}$. ✓

**🩺 Where students slip.** $\frac14$.

</details>

---

<a id="a6"></a>
### A6 · Broken stick

![A6 Broken stick](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

A stick is broken at two random places. Can the three parts make a triangle?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A stick falls into three parts.

**2. What do the words tell me?**

- triangle → no part too long

**3. What do I want, and what is my plan?**

- I want: Chance.
- **My strategy:** Condition for each part, draw the area.

**4. Which idea, and why?** One side must be shorter than the **other two together**.

📖 **Not clear yet? Read:** [Lesson 12: Chance as a field](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Each part $\lt\frac12$.

**Step 1.** In the square of the two places the good area is $\frac14$.

**✅ Answer.** $\frac14$

**🔍 Does it make sense?** A part longer than $\dfrac12$: $\dfrac14$ for each of the three: $1-\dfrac34$. ✓

**🩺 Where students slip.** $\frac12$.

</details>

---

<a id="a7"></a>
### A7 · Wrong envelopes

![A7 Wrong envelopes](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

Four letters are put at random into four envelopes. (a) All wrong, (b) exactly one right, (c) mean number of right ones?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Letters and envelopes are mixed up.

**2. What do the words tell me?**

- "all wrong" → derangements

**3. What do I want, and what is my plan?**

- I want: Two chances, one mean.
- **My strategy:** Count; choose and mix the rest; add $0$–$1$ counts.

**4. Which idea, and why?** The letters are **not independent**.

📖 **Not clear yet? Read:** [Lesson 13: Count with zeros and ones](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $D_4=9$, $D_3=2$.

**Step 1.** All orders: $24$. All wrong: $D_4=9$: $\dfrac9{24}=\dfrac38$.

**Step 2.** Exactly one right: choose it ($4$), the other three all wrong ($D_3=2$): $\dfrac8{24}=\dfrac13$.

**Step 3.** Each letter is right with $\dfrac14$: mean $4\cdot\dfrac14=1$.

**✅ Answer.** (a) $\frac38$; (b) $\frac13$; (c) $1$

**🔍 Does it make sense?** $9+8+6+0+1=24$. ✓

**🩺 Where students slip.** (a) $\left(\frac34\right)^4$.

</details>

---

<a id="a8"></a>
### A8 · Which bag?

![A8 Which bag?](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

A bag has $4$ balls; each number of white ones from $0$ to $4$ is equally likely. Two balls are drawn: both white. Are all four white?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Two drawn balls tell about the whole bag.

**2. What do the words tell me?**

- result known, bag asked → backwards

**3. What do I want, and what is my plan?**

- I want: All white?
- **My strategy:** Pairs for each bag, one ÷ all.

**4. Which idea, and why?** The result is **likelier** from the white bag.

📖 **Not clear yet? Read:** [Lesson 11: One proof after the other](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** $\binom w2$ for $w=2,3,4$.

**Step 1.** Each $w$ has the chance $\dfrac15$: it cancels.

**Step 2.** Two white: $\binom w2$ of $6$: $w=2$: $1$; $w=3$: $3$; $w=4$: $6$.

**Step 3.** $\dfrac6{1+3+6}=\dfrac35$.

**✅ Answer.** $\frac35$

**🔍 Does it make sense?** $0$ or $1$ white ball cannot give two. ✓

**🩺 Where students slip.** $\frac13$.

</details>

---

<a id="a9"></a>
### A9 · Two matches

![A9 Two matches](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

$T_1$ plays twice against $T_2$: wins with $\frac12$, draws with $\frac16$, loses with $\frac13$. Win $3$ points, draw $1$. $X,Y$: points of $T_1,T_2$. $P(X\gt Y)$, $P(X=Y)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Two matches, points are added.

**2. What do the words tell me?**

- few results → list all pairs

**3. What do I want, and what is my plan?**

- I want: Two chances.
- **My strategy:** List the pairs, multiply, add; both orders.

**4. Which idea, and why?** WD and DW are **different** ways.

📖 **Not clear yet? Read:** [Lesson 13: Count with zeros and ones](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Write the pairs.

**Step 1.** WW, WD, DW: $\frac14+\frac16$; DD, WL, LW: $\frac1{36}+\frac13$.

**✅ Answer.** $\frac5{12}$; $\frac{13}{36}$

**🔍 Does it make sense?** $X\lt Y$: $\dfrac19+2\cdot\dfrac1{18}=\dfrac29$; $\dfrac{15+13+8}{36}=1$. ✓

**🩺 Where students slip.** Order of the matches forgotten.

</details>

---

<a id="a10"></a>
### A10 · Different faces

![A10 Different faces](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

A die is thrown $6$ times. Mean number of different faces?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Six throws, some faces repeat.

**2. What do the words tell me?**

- "mean **number** of" → one count for each face

**3. What do I want, and what is my plan?**

- I want: Mean.
- **My strategy:** One face, its chance, times six.

**4. Which idea, and why?** Means add even if the counts are **not independent**.

📖 **Not clear yet? Read:** [Lesson 13: Count with zeros and ones](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** One $0$–$1$ count for each face.

**Step 1.** $I_k=1$ if the face $k$ appears, else $0$.

**Step 2.** $E(I_k)=1-\left(\dfrac56\right)^6$.

**Step 3.** Sum over six faces: $6\left(1-\left(\dfrac56\right)^6\right)\approx3.99$.

**✅ Answer.** $6\left(1-\left(\frac56\right)^6\right)\approx3.99$

**🔍 Does it make sense?** $\left(\dfrac56\right)^6\approx0.335$; $6\cdot0.665=3.99$. ✓

**🩺 Where students slip.** $6$.

</details>

---

<a id="a11"></a>
### A11 · Waiting for a pattern

![A11 Waiting for a pattern](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

A coin is tossed until (a) head, head, (b) head, tail appear one after the other. Mean number of tosses?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

What is lost if the second toss is wrong? Compare the two patterns.

📖 **Not clear yet? Read:** [Lesson 10: Only the last step](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** States: start, last was H; equations for the means.

> **Key idea.** $E$ from the state after the last toss.

**Step 1.** (a) $E=1+\frac12E_H+\frac12E$, $E_H=1+\frac12E$. (b) $E_H=1+\frac12E_H$.

**✅ Answer.** (a) $6$; (b) $4$

**🔍 Does it make sense?** (a) $E=1.5+0.75E$: $6$. (b) $E_H=2$: $E=4$. ✓

**🩺 Where students slip.** Both $4$.

</details>

---

<a id="a12"></a>
### A12 · Six before seven

![A12 Six before seven](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

$A$ and $B$ throw two dice in turn, $A$ first. $A$ wins with the sum $6$, $B$ with the sum $7$. Probability that $A$ wins?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

When does the game start again from the beginning? With which chance?

📖 **Not clear yet? Read:** [Lesson 9: Who is first?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Both chances, one full round, series.

> **Key idea.** $\frac{p_1}{1-q_1q_2}$.

**Step 1.** Sum $6$: $5$ of $36$; sum $7$: $6$ of $36$.

**Step 2.** $A$: $p_1+q_1q_2p_1+\ldots=\dfrac{p_1}{1-q_1q_2}$.

**Step 3.** $=\dfrac{5/36}{1-\frac{31\cdot30}{1296}}=\dfrac{180}{1296-930}=\dfrac{180}{366}=\dfrac{30}{61}$.

**✅ Answer.** $\frac{30}{61}$

**🔍 Does it make sense?** $B$: $\dfrac{31\cdot6}{366}=\dfrac{31}{61}$. ✓

**🩺 Where students slip.** $\frac5{11}$.

</details>

---

<a id="a13"></a>
### A13 · True?

![A13 True?](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* $A,B$ independent, both probabilities between $0$ and $1$. (A) $A$ and $B'$ are independent. (B) $A'$ and $B'$ are independent. (C) $P(A\mid B)+P(A'\mid B)=1$. (D) $P(A\mid B)+P(A\mid B')=1$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

What does independence say about $P(A\mid B)$ and $P(A\mid B')$?

📖 **Not clear yet? Read:** [Lesson 3: One tells nothing about the other](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Definition for each; numbers as a test.

> **Key idea.** (D): both are $P(A)$.

**Step 1.** (A) $P(AB')=P(A)-P(A)P(B)=P(A)P(B')$: true.

**Step 2.** (B) The same step once more: true.

**Step 3.** (C) In the world $B$ either $A$ or $A'$ happens: true.

**Step 4.** (D) Both are $P(A)$: sum $2P(A)$, not always $1$: false.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $P(A)=0.3$: (D) gives $0.6$. ✓

**🩺 Where students slip.** (D).

</details>

---

<a id="a14"></a>
### A14 · Three numbers

![A14 Three numbers](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

Three different numbers from $1$ to $10$. (a) The smallest is $3$, if the largest is $7$. (b) The smallest is $3$ or the largest is $7$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

(a) Which numbers are still free? (b) Which triples are counted twice?

📖 **Not clear yet? Read:** [Lesson 1: The world gets smaller](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** (a) Small world. (b) Add, take away the double ones.

> **Key idea.** Count.

**Step 1.** (a) $3$ of $\binom62=15$. (b) $\frac{21+15-3}{120}$.

**✅ Answer.** (a) $\frac15$; (b) $\frac{11}{40}$

**🔍 Does it make sense?** $21+15-3=33$; $\dfrac{33}{120}=\dfrac{11}{40}$. ✓

**🩺 Where students slip.** (a) $\frac3{120}$.

</details>

---

<a id="a15"></a>
### A15 · Which coin?

![A15 Which coin?](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

One coin is normal, one has two heads. One is chosen and tossed $5$ times: always head. Is it the false one? How many heads in a row are needed for more than $99\%$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

How does one head change the odds between the two coins?

📖 **Not clear yet? Read:** [Lesson 11: One proof after the other](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Odds, doubling, inequality.

> **Key idea.** Odds $1:1$, each head doubles.

**Step 1.** False coin: $1$; normal one: $\dfrac1{32}$: odds $32:1$.

**Step 2.** Probability $\dfrac{32}{33}$.

**Step 3.** $\dfrac{2^n}{2^n+1}\gt0.99$: $2^n\gt99$: $n=7$.

**✅ Answer.** $\frac{32}{33}$; $7$

**🔍 Does it make sense?** $2^6=64$, $2^7=128$. ✓

**🩺 Where students slip.** $\frac12$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
