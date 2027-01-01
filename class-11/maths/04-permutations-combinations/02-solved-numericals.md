# Permutations and Combinations — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** people, books and letters in different envelopes are always different; balls called "identical" are not. "Row" has two ends, "round table" has none.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Two steps · [B2](#b2) Or · [B3](#b3) Factorials · [B4](#b4) Three-digit numbers · [B5](#b5) Repetition allowed · [B6](#b6) Arranging in a row · [B7](#b7) Arranging some of them · [B8](#b8) Choosing · [B9](#b9) Word with equal letters · [B10](#b10) Round table · [B11](#b11) Handshakes · [B12](#b12) Diagonals · [B13](#b13) Subsets · [B14](#b14) Symmetry · [B15](#b15) Committee

**🟡 Medium** — [M1](#m1) Even numbers with zero · [M2](#m2) Never together · [M3](#m3) Always together · [M4](#m4) At least two women · [M5](#m5) Rank of a word · [M6](#m6) Committee with conditions · [M7](#m7) Points and lines · [M8](#m8) Identical balls · [M9](#m9) Different prizes · [M10](#m10) Groups · [M11](#m11) Alternating · [M12](#m12) Divisors · [M13](#m13) Zeros at the end · [M14](#m14) Sum of all numbers · [M15](#m15) Choosing from equal letters

**🔴 Advanced** — [A1](#a1) Nobody gets the right one · [A2](#a2) Paths on a grid · [A3](#a3) Equation with limits · [A4](#a4) Statements about binomial coefficients · [A5](#a5) Numbers divisible by three · [A6](#a6) Couples at a round table · [A7](#a7) Necklace · [A8](#a8) Matching: distributions · [A9](#a9) Grid rectangles · [A10](#a10) Greatest number of crossings · [A11](#a11) Mind the borders · [A12](#a12) Selecting without neighbours · [A13](#a13) Highest power · [A14](#a14) Onto functions · [A15](#a15) Sum of products

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Two steps

![B1 Two steps](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A shop has $4$ kinds of soup and $5$ main courses. How many menus of one soup and one main course are there?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- one soup **and** one main course → multiply

**2. Which idea, and why?** **Each** soup goes with every main course.

📖 **Not clear yet? Read:** [Lesson 1: And means times, or means plus](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** First step $4$ ways, then $5$ ways each time: multiply.

**✅ Answer.** $20$

**🔍 Does it make sense?** For one soup: $5$ menus. ✓

</details>

---

<a id="b2"></a>
### B2 · Or

![B2 Or](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$6$ trains and $3$ flights go from Delhi to Mumbai. In how many ways can you travel (one way)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- train **or** flight → add

**2. Which idea, and why?** You take only one of them.

📖 **Not clear yet? Read:** [Lesson 1: And means times, or means plus](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** Train **or** flight: add.

**✅ Answer.** $9$

**🔍 Does it make sense?** There and back would be $9\cdot9$. ✓

**🩺 Where students slip.** $6\cdot3=18$.

</details>

---

<a id="b3"></a>
### B3 · Factorials

![B3 Factorials](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find $\dfrac{8!}{6!}$ and $\dfrac{7!}{3!\thinspace 4!}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- factorials in a fraction → cancel

**2. Which idea, and why?** $8!=8\cdot7\cdot6!$.

📖 **Not clear yet? Read:** [Lesson 2: Standing in a row](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $8\cdot7=56$.

**Step 2.** $\dfrac{7\cdot6\cdot5\cdot4!}{6\cdot4!}=35$.

**✅ Answer.** $56$ and $35$

**🔍 Does it make sense?** The second is $\binom73$. ✓

</details>

---

<a id="b4"></a>
### B4 · Three-digit numbers

![B4 Three-digit numbers](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

How many three-digit numbers with different digits can be made from $1,2,3,4,5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "different digits" → one choice less each time

**2. Which idea, and why?** **Place by place.**

📖 **Not clear yet? Read:** [Lesson 2: Standing in a row](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $5$ choices, then $4$, then $3$.

**✅ Answer.** $60$

**🔍 Does it make sense?** ${}^5P_3$. ✓

</details>

---

<a id="b5"></a>
### B5 · Repetition allowed

![B5 Repetition allowed](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

How many three-digit numbers can be made from $1,2,3,4,5$ if digits may repeat?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "may repeat" → the same number of choices each time

**2. Which idea, and why?** Nothing is used up.

📖 **Not clear yet? Read:** [Lesson 1: And means times, or means plus](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $5$ choices at each place.

**✅ Answer.** $125$

**🔍 Does it make sense?** More than $60$. ✓

</details>

---

<a id="b6"></a>
### B6 · Arranging in a row

![B6 Arranging in a row](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $6$ people stand in a row?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- all people in a row → $n!$

**2. Which idea, and why?** First place $6$, then $5$, …

📖 **Not clear yet? Read:** [Lesson 2: Standing in a row](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $6!=720$.

**✅ Answer.** $720$

**🔍 Does it make sense?** $3$ people: $6$ ways. ✓

</details>

---

<a id="b7"></a>
### B7 · Arranging some of them

![B7 Arranging some of them](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

In how many ways can president, secretary and treasurer be chosen from $8$ people?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- three different posts → order counts

**2. Which idea, and why?** Exchange two people: a new result.

📖 **Not clear yet? Read:** [Lesson 2: Standing in a row](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** The posts are different: order counts. ${}^8P_3=8\cdot7\cdot6$.

**✅ Answer.** $336$

**🔍 Does it make sense?** $\binom83\cdot3!=56\cdot6$. ✓

</details>

---

<a id="b8"></a>
### B8 · Choosing

![B8 Choosing](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $3$ students be chosen from $8$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "chosen", no posts → order falls away

**2. Which idea, and why?** Each group of $3$ was counted $3!$ times.

📖 **Not clear yet? Read:** [Lesson 3: Choosing: the order falls away](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** No order: $\binom83=\dfrac{336}{3!}$.

**✅ Answer.** $56$

**🔍 Does it make sense?** $\binom85=56$ too. ✓

</details>

---

<a id="b9"></a>
### B9 · Word with equal letters

![B9 Word with equal letters](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

How many different arrangements has the word BALLOON?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- equal letters → divide

**2. Which idea, and why?** Exchanging the two L gives the same word.

📖 **Not clear yet? Read:** [Lesson 4: Twins in the row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $7$ letters, L twice, O twice: $\dfrac{7!}{2!\thinspace 2!}$.

**✅ Answer.** $1260$

**🔍 Does it make sense?** $4\cdot1260=7!$. ✓

</details>

---

<a id="b10"></a>
### B10 · Round table

![B10 Round table](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $6$ people sit around a round table?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "round" → turning changes nothing

**2. Which idea, and why?** **Fix one person**, seat the others in a row.

📖 **Not clear yet? Read:** [Lesson 6: Around a table](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Turning the table changes nothing. Fix one person: $5!$.

**✅ Answer.** $120$

**🔍 Does it make sense?** $\dfrac{6!}6$. ✓

**🩺 Where students slip.** $6!$.

</details>

---

<a id="b11"></a>
### B11 · Handshakes

![B11 Handshakes](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

$12$ people all shake hands with each other once. How many handshakes?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- each pair once → choose $2$

**2. Which idea, and why?** A with B is B with A.

📖 **Not clear yet? Read:** [Lesson 3: Choosing: the order falls away](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** Each pair once: $\binom{12}2$.

**✅ Answer.** $66$

**🔍 Does it make sense?** $3$ people: $3$ handshakes. ✓

</details>

---

<a id="b12"></a>
### B12 · Diagonals

![B12 Diagonals](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

How many diagonals has a decagon ($10$ corners)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "diagonals" → lines without sides

**2. Which idea, and why?** **Two corners** give a line.

📖 **Not clear yet? Read:** [Lesson 8: Points, lines, paths](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** All connecting lines minus the sides: $\binom{10}2-10$.

**✅ Answer.** $35$

**🔍 Does it make sense?** Square: $6-4=2$. ✓

</details>

---

<a id="b13"></a>
### B13 · Subsets

![B13 Subsets](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

How many subsets has a set of $7$ elements? How many of them have exactly $2$ elements?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "subsets" → each element in or out

**2. Which idea, and why?** $2$ choices for each of $7$.

📖 **Not clear yet? Read:** [Lesson 1: And means times, or means plus](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** Each element in or out: $2^7$.

**Step 2.** $\binom72$.

**✅ Answer.** $128$; $21$

**🔍 Does it make sense?** $n=2$: $4$ subsets. ✓

</details>

---

<a id="b14"></a>
### B14 · Symmetry

![B14 Symmetry](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$\binom n8=\binom n6$. Find $n$ and $\binom n2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- equal binomials, different numbers below → they add to $n$

**2. Which idea, and why?** **Choosing** $8$ is leaving $n-8$.

📖 **Not clear yet? Read:** [Lesson 3: Choosing: the order falls away](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\binom nr=\binom n{n-r}$: $8+6=n$.

**✅ Answer.** $14$; $91$

**🔍 Does it make sense?** $14-8=6$. ✓

</details>

---

<a id="b15"></a>
### B15 · Committee

![B15 Committee](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

A committee of $2$ men and $3$ women is chosen from $5$ men and $6$ women. In how many ways?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "$2$ men **and** $3$ women" → multiply

**2. Which idea, and why?** Two choices, one after the other.

📖 **Not clear yet? Read:** [Lesson 3: Choosing: the order falls away](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $\binom52\cdot\binom63=10\cdot20$.

**✅ Answer.** $200$

**🔍 Does it make sense?** All committees of $5$: $\binom{11}5=462\gt200$. ✓

**🩺 Where students slip.** Adding: $30$.

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Even numbers with zero

![M1 Even numbers with zero](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

How many even four-digit numbers with different digits can be made from $0,1,2,3,4,5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "even" → last place
- "four-digit" → first place not $0$

**2. Which idea, and why?** **The zero** disturbs both places.

**3. My strategy.** Cases: last digit $0$; last digit $2$ or $4$.

📖 **Not clear yet? Read:** [Lesson 2: Standing in a row](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Two places have conditions: the first is not $0$, the last is even. Treat last digit $0$ separately.

**Step 1.** Last digit $0$: $5\cdot4\cdot3=60$.

**Step 2.** Last digit $2$ or $4$: first digit $4$ ways (no $0$), then $4\cdot3$: $2\cdot4\cdot12=96$.

**✅ Answer.** $156$

**🔍 Does it make sense?** Odd: $3\cdot4\cdot4\cdot3=144$; all: $5\cdot5\cdot4\cdot3=300=156+144$. ✓

**🩺 Where students slip.** Counting numbers that begin with $0$.

</details>

---

<a id="m2"></a>
### M2 · Never together

![M2 Never together](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $5$ boys and $3$ girls stand in a row so that no two girls are next to each other?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "no two girls next to each other" → gaps

**2. Which idea, and why?** **Boys make the gaps**, each gap takes at most one girl.

**3. My strategy.** Arrange the boys, choose gaps with order.

📖 **Not clear yet? Read:** [Lesson 5: Together or apart](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** First the boys. Then put the girls into the gaps.

**Step 1.** Boys: $5!=120$. This makes $6$ gaps (ends too).

**Step 2.** Girls: $6\cdot5\cdot4=120$.

**✅ Answer.** $14400$

**🔍 Does it make sense?** Less than $8!=40320$. ✓

**🩺 Where students slip.** Calculating 'all minus all three together'. That still allows two girls together.

</details>

---

<a id="m3"></a>
### M3 · Always together

![M3 Always together](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

In how many arrangements of the letters of DAUGHTER are the vowels together?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "together" → parcel

**2. Which idea, and why?** **The parcel** counts as one letter.

**3. My strategy.** Arrange parcel + rest, then the inside.

📖 **Not clear yet? Read:** [Lesson 5: Together or apart](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Tie the vowels A, U, E into one parcel.

**Step 1.** Parcel and $5$ other letters: $6!$.

**Step 2.** Inside the parcel: $3!$.

**✅ Answer.** $4320$

**🔍 Does it make sense?** $\dfrac{4320}{8!}=\dfrac3{28}$: plausible. ✓

**🩺 Where students slip.** Forgetting to arrange inside the parcel.

</details>

---

<a id="m4"></a>
### M4 · At least two women

![M4 At least two women](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A team of $5$ is chosen from $6$ men and $4$ women with at least $2$ women. In how many ways?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "at least $2$" → only $0$ and $1$ are unwanted

**2. Which idea, and why?** **Subtracting** is shorter here.

**3. My strategy.** All − none − exactly one.

📖 **Not clear yet? Read:** [Lesson 7: Teams with wishes](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Add the cases, or subtract the unwanted ones.

**Step 1.** All: $\binom{10}5=252$. No woman: $\binom65=6$. One woman: $4\binom64=60$.

**Step 2.** $252-66$.

**✅ Answer.** $186$

**🔍 Does it make sense?** Direct: $6\cdot20+4\cdot15+1\cdot6=186$. ✓

**🩺 Where students slip.** Choosing $2$ women first and then any $3$: $\binom42\binom83$ counts teams several times.

</details>

---

<a id="m5"></a>
### M5 · Rank of a word

![M5 Rank of a word](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

The letters of the word MOTHER are arranged like in a dictionary. What is the rank of MOTHER?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "rank in a dictionary" → count the words before

**2. Which idea, and why?** **Place by place:** how many letters come earlier?

**3. My strategy.** For each letter: (earlier letters still free) × (rest)!.

📖 **Not clear yet? Read:** [Lesson 4: Twins in the row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Alphabetical order: E, H, M, O, R, T. Count all words that come before.

**Step 1.** First letter E or H: $2\cdot5!=240$. Then M; second letter E or H: $2\cdot4!=48$. Then O.

**Step 2.** Third letter before T: E, H, R: $3\cdot3!=18$. Then T; fourth letter E before H: $2!=2$. Then H, E, R: nothing before.

**✅ Answer.** $240+48+18+2+1=309$

**🔍 Does it make sense?** Between $241$ and $360$ (words with M). ✓

**🩺 Where students slip.** Forgetting to add $1$ for the word itself.

</details>

---

<a id="m6"></a>
### M6 · Committee with conditions

![M6 Committee with conditions](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

From $8$ people a committee of $4$ is formed. A and B refuse to serve together. In how many ways?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "refuse to serve together" → unwanted: both in it

**2. Which idea, and why?** **All − both.**

**3. My strategy.** With A and B fixed choose $2$ of the other $6$.

📖 **Not clear yet? Read:** [Lesson 7: Teams with wishes](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** All minus those with both.

**Step 1.** $\binom84=70$. With A and B: $\binom62=15$.

**✅ Answer.** $55$

**🔍 Does it make sense?** None: $15$; only A: $20$; only B: $20$: $55$. ✓

**🩺 Where students slip.** Subtracting only $1$.

</details>

---

<a id="m7"></a>
### M7 · Points and lines

![M7 Points and lines](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$12$ points lie in a plane, $5$ of them on one line, otherwise no three on a line. How many lines and how many triangles do they give?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "$5$ of them on one line" → repair

**2. Which idea, and why?** **Two points** make a line, three a triangle.

**3. My strategy.** Count all, take away the wrong ones, add the one line.

📖 **Not clear yet? Read:** [Lesson 8: Points, lines, paths](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Count as if nothing were special, then repair.

**Step 1.** Lines: $\binom{12}2-\binom52+1=66-10+1$.

**Step 2.** Triangles: $\binom{12}3-\binom53=220-10$.

**✅ Answer.** $57$ lines, $210$ triangles

**🔍 Does it make sense?** The $10$ pairs on the line all give one and the same line. ✓

**🩺 Where students slip.** Forgetting to add the one common line again.

</details>

---

<a id="m8"></a>
### M8 · Identical balls

![M8 Identical balls](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $10$ identical balls be put into $4$ different boxes (a) without condition (b) with no box empty?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "identical" balls, "different" boxes → stars and bars

**2. Which idea, and why?** **Only the numbers** in the boxes matter.

**3. My strategy.** $3$ walls among $13$ places; for (b) first one ball each.

📖 **Not clear yet? Read:** [Lesson 9: Stars and bars](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Stars and bars: $10$ balls and $3$ walls.

**Step 1.** (a) $\binom{10+3}3$.

**Step 2.** (b) First one ball into each box, $6$ remain: $\binom{6+3}3$.

**✅ Answer.** $286$; $84$

**🔍 Does it make sense?** (b) also $\binom{10-1}{3}=84$. ✓

**🩺 Where students slip.** Using $4^{10}$. That is for **different** balls.

</details>

---

<a id="m9"></a>
### M9 · Different prizes

![M9 Different prizes](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $5$ different prizes be given to $3$ students so that each student gets at least one?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "different prizes" → each prize chooses
- "each at least one" → inclusion–exclusion

**2. Which idea, and why?** **Remove** results where somebody has nothing.

**3. My strategy.** All − one misses + two miss.

📖 **Not clear yet? Read:** [Lesson 10: Different things into groups](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Every prize chooses a student: $3^5$. Then inclusion–exclusion for students without a prize.

**Step 1.** $3^5-3\cdot2^5+3\cdot1^5=243-96+3$.

**✅ Answer.** $150$

**🔍 Does it make sense?** Patterns $3,1,1$: $60$; $2,2,1$: $90$. ✓

**🩺 Where students slip.** Giving one prize to each first ($60$) and the rest freely ($9$): $540$ counts the same result several times. A poster has this mistake.

</details>

---

<a id="m10"></a>
### M10 · Groups

![M10 Groups](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

In how many ways can $12$ different books be divided (a) into three parcels of $4$ for A, B, C (b) into three equal heaps?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "for A, B, C" or "heaps" → names or not

**2. Which idea, and why?** Without names the same split is counted $3!$ times.

**3. My strategy.** Multinomial, then ÷ $3!$.

📖 **Not clear yet? Read:** [Lesson 10: Different things into groups](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** Do the parcels have names?

**Step 1.** (a) $\dfrac{12!}{(4!)^3}$.

**Step 2.** (b) The heaps have no names: divide by $3!$.

**✅ Answer.** (a) $34650$ (b) $5775$

**🔍 Does it make sense?** Ratio $6$. ✓

**🩺 Where students slip.** Not dividing by $3!$ in (b).

</details>

---

<a id="m11"></a>
### M11 · Alternating

![M11 Alternating](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$4$ boys and $4$ girls stand in a row, boys and girls alternating. In how many ways? And around a round table?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "alternating" → pattern first

**2. Which idea, and why?** A row may start with boy or girl. A circle has no start.

**3. My strategy.** Row: patterns × boys × girls. Table: fix one boy.

📖 **Not clear yet? Read:** [Lesson 5: Together or apart](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** In a row there are two patterns. At a round table first fix one boy.

**Step 1.** Row: $2\cdot4!\cdot4!$.

**Step 2.** Table: boys $3!$, girls into the $4$ gaps: $4!$.

**✅ Answer.** $1152$; $144$

**🔍 Does it make sense?** $\dfrac{1152}8=144$: $8$ turns. ✓

**🩺 Where students slip.** Forgetting the factor $2$ in the row.

</details>

---

<a id="m12"></a>
### M12 · Divisors

![M12 Divisors](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

How many divisors has $720$? How many of them are even?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "divisors" → prime factors

**2. Which idea, and why?** **A divisor** chooses an exponent for each prime.

**3. My strategy.** (exponent + $1$) multiplied; even: at least one $2$.

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $720=2^4\cdot3^2\cdot5$. A divisor chooses its exponents.

**Step 1.** $5\cdot3\cdot2=30$.

**Step 2.** Even: exponent of $2$ is $1$ to $4$: $4\cdot3\cdot2$.

**✅ Answer.** $30$; $24$

**🔍 Does it make sense?** Odd divisors of $45$: $6=30-24$. ✓

**🩺 Where students slip.** Multiplying the exponents themselves: $4\cdot2\cdot1$.

</details>

---

<a id="m13"></a>
### M13 · Zeros at the end

![M13 Zeros at the end](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

With how many zeros does $100!$ end?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- zeros at the end → factors $10=2\cdot5$

**2. Which idea, and why?** **Fives** are rarer than twos.

**3. My strategy.** Multiples of $5$, then of $25$.

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** A zero needs a $2$ and a $5$. There are fewer fives.

**Step 1.** $\left[\dfrac{100}5\right]+\left[\dfrac{100}{25}\right]=20+4$.

**✅ Answer.** $24$

**🔍 Does it make sense?** $25!$: $5+1=6$ zeros. ✓

**🩺 Where students slip.** Forgetting that $25,50,75,100$ give two fives each.

</details>

---

<a id="m14"></a>
### M14 · Sum of all numbers

![M14 Sum of all numbers](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Find the sum of all four-digit numbers made from $1,2,3,4$ without repetition.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "sum of all" → look at one place

**2. Which idea, and why?** **Each digit** stands equally often at each place.

**3. My strategy.** Contribution of one place × $1111$.

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** In how many numbers does each digit stand at a fixed place?

**Step 1.** $3!=6$ times each: each place contributes $6(1+2+3+4)=60$.

**Step 2.** $60\cdot1111$.

**✅ Answer.** $66660$

**🔍 Does it make sense?** Mean $2777.5$ times $24=66660$. ✓

**🩺 Where students slip.** Adding only the units place.

</details>

---

<a id="m15"></a>
### M15 · Choosing from equal letters

![M15 Choosing from equal letters](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

How many four-letter words (with or without meaning) can be made from the letters of EXAMINATION?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- four of $11$ letters with pairs → cases

**2. Which idea, and why?** The formula with $\dfrac{n!}{\dots}$ needs **all** letters.

**3. My strategy.** Patterns: all different, one pair, two pairs.

📖 **Not clear yet? Read:** [Lesson 4: Twins in the row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** A, I, N occur twice; E, X, M, T, O once. Split by the pattern of the four letters.

**Step 1.** All different: $8\cdot7\cdot6\cdot5=1680$.

**Step 2.** One pair: $3\cdot\binom72\cdot\dfrac{4!}{2!}=756$.

**Step 3.** Two pairs: $\binom32\cdot\dfrac{4!}{2!\thinspace 2!}=18$.

**✅ Answer.** $2454$

**🔍 Does it make sense?** No letter occurs three times. ✓

**🩺 Where students slip.** Using $\dfrac{11!}{\dots}$. That arranges **all** letters.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Nobody gets the right one

![A1 Nobody gets the right one](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Five letters are put at random into five addressed envelopes. In how many ways is **no** letter in the right envelope? In how many ways is exactly one right?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Letters and envelopes are mixed up. We count the total confusion.

**2. What do the words tell me?**

- "no letter right" → derangement
- "exactly one right" → choose it, the rest is a derangement

**3. What do I want, and what is my plan?**

- I want: Two numbers.
- **My strategy:** $D_5$ from the alternating sum, then $5D_4$.

**4. Which idea, and why?** **Inclusion–exclusion.**

📖 **Not clear yet? Read:** [Lesson 11: Everything in the wrong place](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Derangements by inclusion–exclusion.

**Step 1.** $D_5=5!\left(1-1+\dfrac12-\dfrac16+\dfrac1{24}-\dfrac1{120}\right)=44$.

**Step 2.** Exactly one: choose it ($5$), the other four all wrong: $D_4=9$.

**✅ Answer.** $44$; $45$

**🔍 Does it make sense?** $D_5=5D_4-1=44$. ✓

**🩺 Where students slip.** Taking $4^5$ or $5!-1$.

</details>

---

<a id="a2"></a>
### A2 · Paths on a grid

![A2 Paths on a grid](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* You walk from $(0,0)$ to $(6,4)$ on a grid, only right or up. How many ways are there? How many go through $(3,2)$? The figure shows one path. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A walk of ten steps, six to the right and four up.

**2. What do the words tell me?**

- "only right or up" → word of R and U

**3. What do I want, and what is my plan?**

- I want: All paths, and those through a point.
- **My strategy:** Choose the places of U; for the point multiply both parts.

**4. Which idea, and why?** **Every word is one path.**

📖 **Not clear yet? Read:** [Lesson 8: Points, lines, paths](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** A path is a word with $6$ R and $4$ U.

**Step 1.** $\binom{10}4=210$.

**Step 2.** To $(3,2)$: $\binom52=10$; from there to $(6,4)$: $3$ R, $2$ U: $10$.

**Step 3.** $100$.

**✅ Answer.** $210$; $100$

**🔍 Does it make sense?** $100\lt210$. ✓

**🩺 Where students slip.** Adding the two parts instead of multiplying.

</details>

---

<a id="a3"></a>
### A3 · Equation with limits

![A3 Equation with limits](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the number of integer solutions of $x+y+z=15$ with $1\le x,y,z\le6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Three dice should show $15$ together.

**2. What do the words tell me?**

- lower and upper limits → shift, then remove

**3. What do I want, and what is my plan?**

- I want: Number of solutions.
- **My strategy:** Subtract $1$ each, stars and bars, inclusion–exclusion.

**4. Which idea, and why?** **Too large** means: take $6$ away from this variable.

📖 **Not clear yet? Read:** [Lesson 9: Stars and bars](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** First subtract the lower limits. Then remove solutions that are too large.

**Step 1.** $x'+y'+z'=12$ with $0\le x',y',z'\le5$: $\binom{14}2=91$ without the upper limit.

**Step 2.** One variable $\ge6$: $3\binom82=84$. Two variables $\ge6$: $3\binom22=3$.

**Step 3.** $91-84+3$.

**✅ Answer.** $10$

**🔍 Does it make sense?** $663$: $3$, $654$: $6$, $555$: $1$. ✓

**🩺 Where students slip.** Forgetting to add the case of two large variables.

</details>

---

<a id="a4"></a>
### A4 · Statements about binomial coefficients

![A4 Statements about binomial coefficients](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* Which are true for $1\le r\le n$?<br>(A) $\binom nr+\binom n{r-1}=\binom{n+1}r$<br>(B) $r\binom nr=n\binom{n-1}{r-1}$<br>(C) ${}^nP_r=r\cdot{}^nC_r$<br>(D) $\binom n0+\binom n1+\dots+\binom nn=2^n$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Four rules about $\binom nr$.

**2. What do the words tell me?**

- "true for $1\le r\le n$" → one counterexample is enough

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Small numbers, then a counting story.

**4. Which idea, and why?** **Counting in two ways** proves a rule.

📖 **Not clear yet? Read:** [Lesson 3: Choosing: the order falls away](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Test with $n=3$, $r=2$ or count in two ways.

**Step 1.** **(A) true.** Pascal: the new element is in or not.

**Step 2.** **(B) true.** Team with a captain.

**Step 3.** **(C) false.** It is $r!\cdot{}^nC_r$.

**Step 4.** **(D) true.** All subsets.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** $r!=r$ only for $r=1,2$. ✓

**🩺 Where students slip.** Reading $r$ and $r!$ as the same.

</details>

---

<a id="a5"></a>
### A5 · Numbers divisible by three

![A5 Numbers divisible by three](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many five-digit numbers divisible by $3$ can be made from $0,1,2,3,4,5$ without repetition?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Five of six digits are used. Which one may be left out?

**2. What do the words tell me?**

- "divisible by $3$" → sum of the digits

**3. What do I want, and what is my plan?**

- I want: How many numbers.
- **My strategy:** Find the digit to leave out, then count each case.

**4. Which idea, and why?** $15-$ (left out) must be divisible by $3$.

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Sum of the digits divisible by $3$. All six digits add up to $15$: leave out $0$ or $3$.

**Step 1.** Without $0$: $1,2,3,4,5$: $5!=120$.

**Step 2.** Without $3$: $0,1,2,4,5$: $4\cdot4!=96$.

**✅ Answer.** $216$

**🔍 Does it make sense?** Leave $0$ or $3$ only: $15$ and $12$. ✓

**🩺 Where students slip.** Counting $5!$ in the second case too.

</details>

---

<a id="a6"></a>
### A6 · Couples at a round table

![A6 Couples at a round table](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Four married couples sit around a round table. In how many ways (a) if every couple sits together (b) if no restriction holds for couples but men and women alternate?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Four couples at a round table, two different wishes.

**2. What do the words tell me?**

- "round" → fix one
- "every couple together" → parcels, each with $2$ orders

**3. What do I want, and what is my plan?**

- I want: Two numbers.
- **My strategy:** (a) parcels in a circle × $2^4$. (b) men in a circle, women in gaps.

**4. Which idea, and why?** **Parcels and gaps**, but without ends.

📖 **Not clear yet? Read:** [Lesson 6: Around a table](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** (a) Four parcels in a circle. (b) Fix one man.

**Step 1.** (a) $3!\cdot2^4$.

**Step 2.** (b) $3!\cdot4!$.

**✅ Answer.** (a) $96$ (b) $144$

**🔍 Does it make sense?** All seatings: $7!=5040$. ✓

**🩺 Where students slip.** Using $4!$ for the parcels in a circle.

</details>

---

<a id="a7"></a>
### A7 · Necklace

![A7 Necklace](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* In how many ways can $6$ different beads be strung on a ring (it can be turned over)? How many different rings are there with $3$ red and $3$ blue beads?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A ring can be turned and also flipped over.

**2. What do the words tell me?**

- "can be turned over" → halve for different beads
- equal beads → draw the patterns

**3. What do I want, and what is my plan?**

- I want: Two numbers.
- **My strategy:** $\dfrac{(n-1)!}2$; then gaps between red beads.

**4. Which idea, and why?** **Equal beads** make some arrangements symmetric, so no simple division works.

📖 **Not clear yet? Read:** [Lesson 6: Around a table](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Different beads: circle, then halve. Equal beads: draw them, no formula works.

**Step 1.** $\dfrac{5!}2=60$.

**Step 2.** Gaps between the red beads add up to $3$ blue ones: $3+0+0$, $2+1+0$, $1+1+1$: up to turning and flipping three patterns.

**✅ Answer.** $60$; $3$

**🔍 Does it make sense?** $(2,1,0)$ and $(2,0,1)$ are mirror images: one ring. ✓

**🩺 Where students slip.** Using $\dfrac{5!}{3!\thinspace 3!}$. It is not even an integer: $\dfrac{10}3$. A poster gives $20$.

</details>

---

<a id="a8"></a>
### A8 · Matching: distributions

![A8 Matching: distributions](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* $5$ objects are put into $3$ boxes. Match.

| Objects and boxes | Number |
|---|---|
| (P) different objects, different boxes | (1) $21$ |
| (Q) equal objects, different boxes | (2) $5$ |
| (R) equal objects, equal boxes | (3) $6$ |
| (S) equal objects, different boxes, none empty | (4) $243$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Five things, three boxes, four meanings.

**2. What do the words tell me?**

- different or equal → things first, then boxes

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Choose the method for each line.

**4. Which idea, and why?** **Different things** choose a box. **Equal things** are only numbers.

📖 **Not clear yet? Read:** [Lesson 10: Different things into groups](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Boxes may be empty except in S.

**Step 1.** P: $3^5$. Q: $\binom72$. S: $\binom42$.

**Step 2.** R: $5$, $4+1$, $3+2$, $3+1+1$, $2+2+1$.

**✅ Answer.** P→4, Q→1, R→2, S→3

**🔍 Does it make sense?** S: $3+1+1$: $3$ ways, $2+2+1$: $3$ ways. ✓

**🩺 Where students slip.** Using stars and bars for equal boxes.

</details>

---

<a id="a9"></a>
### A9 · Grid rectangles

![A9 Grid rectangles](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many rectangles are on a chessboard ($8\times8$)? How many of them are squares?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Rectangles of all sizes on a board.

**2. What do the words tell me?**

- "rectangles" → choose border lines

**3. What do I want, and what is my plan?**

- I want: All rectangles, all squares.
- **My strategy:** Two of $9$ and two of $9$ lines. Squares by size.

**4. Which idea, and why?** **Four lines** fix one rectangle.

📖 **Not clear yet? Read:** [Lesson 8: Points, lines, paths](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** A rectangle is given by two of $9$ vertical and two of $9$ horizontal lines.

**Step 1.** $\binom92^2=36^2$.

**Step 2.** Squares: $8^2+7^2+\dots+1^2$.

**✅ Answer.** $1296$; $204$

**🔍 Does it make sense?** $2\times2$ board: $9$ rectangles, $5$ squares. ✓

**🩺 Where students slip.** Counting only the $64$ small squares.

</details>

---

<a id="a10"></a>
### A10 · Greatest number of crossings

![A10 Greatest number of crossings](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $10$ points lie on a circle, all are joined. In how many points inside do the chords cross at most? How many triangles have their corners in these $10$ points but share no side with the decagon?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Many chords in a circle. Each crossing belongs to a quadrilateral.

**2. What do the words tell me?**

- "cross inside" → $4$ points, diagonals
- "share no side" → subtract the ones with sides

**3. What do I want, and what is my plan?**

- I want: Two numbers.
- **My strategy:** $\binom{10}4$; then all triangles − one side − two sides.

**4. Which idea, and why?** **One crossing** for every four points.

📖 **Not clear yet? Read:** [Lesson 8: Points, lines, paths](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Each crossing belongs to exactly four points.

**Step 1.** $\binom{10}4=210$.

**Step 2.** Triangles: all $120$; with exactly one side $10\cdot6=60$; with two sides $10$.

**✅ Answer.** $210$; $50$

**🔍 Does it make sense?** Hexagon: $20-12-6=2$. ✓

**🩺 Where students slip.** Counting pairs of chords. Most pairs do not cross inside.

</details>

---

<a id="a11"></a>
### A11 · Mind the borders

![A11 Mind the borders](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many numbers greater than $1000$ but at most $4000$ can be made from $0,1,2,3,4$ with repetition?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Look at the two ends: is $1000$ allowed, is $4000$ allowed?

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** First digit $1,2,3$, then correct both ends.

> **Key idea.** Four digits, first digit $1,2,3$, plus the border case.

**Step 1.** First digit $1,2,3$: $3\cdot5^3=375$. This contains $1000$ itself: $374$.

**Step 2.** $4000$ is allowed: $+1$.

**✅ Answer.** $375$

**🔍 Does it make sense?** With first digit $4$ only $4000$ itself fits. ✓

**🩺 Where students slip.** Overlooking the borders $1000$ and $4000$.

</details>

---

<a id="a12"></a>
### A12 · Selecting without neighbours

![A12 Selecting without neighbours](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* In how many ways can $4$ of $12$ books on a shelf be chosen so that no two of them stand side by side?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Do not look at the chosen books. What about the ones that stay on the shelf?

📖 **Not clear yet? Read:** [Lesson 5: Together or apart](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $8$ books, gaps, choose $4$ gaps.

> **Key idea.** Look at the $8$ books that stay. They make gaps.

**Step 1.** $8$ books: $9$ gaps, choose $4$: $\binom94$.

**✅ Answer.** $126$

**🔍 Does it make sense?** $2$ of $4$: $\binom32=3$: $13,14,24$. ✓

**🩺 Where students slip.** Subtracting from $\binom{12}4$ case by case.

</details>

---

<a id="a13"></a>
### A13 · Highest power

![A13 Highest power](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the greatest $n$ with $12^n\mid50!$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

$12$ is not prime. Which primes does it need, and how many of each?

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Count twos (in pairs) and threes, take the smaller.

> **Key idea.** $12=2^2\cdot3$. Count twos and threes.

**Step 1.** Twos: $25+12+6+3+1=47$, gives $23$ pairs.

**Step 2.** Threes: $16+5+1=22$.

**✅ Answer.** $22$

**🔍 Does it make sense?** The threes run out first. ✓

**🩺 Where students slip.** Dividing by $12$ again and again. That works only for primes.

</details>

---

<a id="a14"></a>
### A14 · Onto functions

![A14 Onto functions](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $A=\lbrace 1,\dots,6\rbrace$. How many functions $f:A\to A$ satisfy $f(x)\ge x$ for all $x$? How many of these are one-one?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Start with the number that has the least freedom.

📖 **Not clear yet? Read:** [Lesson 10: Different things into groups](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** $f(6)$, then $f(5)$, … multiply.

> **Key idea.** $f(6)$ has one choice, $f(5)$ two, …

**Step 1.** $1\cdot2\cdot3\cdot4\cdot5\cdot6$.

**Step 2.** One-one: $f(6)=6$, then $f(5)=5$, and so on.

**✅ Answer.** $720$; $1$

**🔍 Does it make sense?** $A=\lbrace1,2\rbrace$: $2$ functions, $1$ one-one. ✓

**🩺 Where students slip.** Multiplying in the one-one case as well.

</details>

---

<a id="a15"></a>
### A15 · Sum of products

![A15 Sum of products](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\sum_{k=0}^{5}\binom5k\binom7{5-k}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

$\binom5k$ and $\binom7{5-k}$: who is being chosen here, and how many people in all?

📖 **Not clear yet? Read:** [Lesson 12: What sits inside a number](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Tell a story with $5$ men and $7$ women.

> **Key idea.** Read it as choosing people from two groups.

**Step 1.** $5$ men, $7$ women, choose $5$ people: $k$ men and $5-k$ women.

**✅ Answer.** $\binom{12}5=792$

**🔍 Does it make sense?** $21+175+350+210+35+1=792$. ✓

**🩺 Where students slip.** Calculating all six products. Correct, but slow.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
