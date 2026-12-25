# Probability — Learn It Step by Step

> **Start here if the chapter is new for you.** How sure can you be after you have learned something new? Doctors, judges and card players need exactly this.
> You need only: chance = good cases by all cases, and fractions.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The world gets smaller](#l1) 🎬
2. [Trees](#l2) 🎬
3. [One tells nothing about the other](#l3)
4. [Looking back](#l4) 🎬
5. [A number that depends on luck](#l5) 🎬
6. [The balance point](#l6) 🎬
7. [How wide?](#l7)
8. [The same trial, many times](#l8) 🎬
9. [Who is first?](#l9) 🎬
10. [Only the last step](#l10)
11. [One proof after the other](#l11)
12. [Chance as a field](#l12) 🎬
13. [Count with zeros and ones](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The world gets smaller

![1. The world gets smaller](./assets/learn/l1.webp)

🎬 **Moving picture.** First all dots. Then you learn: B has happened.

![Moving picture: cond](./assets/anim/cond.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Somebody throws a die behind a book. Chance for a six: $\frac16$. He tells you: "It is even." Now only $2,4,6$ are left: $\frac13$. The die did not change. Your knowledge did.


**🤔 Think**

1. $B$ has happened: cross out everything else.
2. What is left of $A$? Only $A\cap B$.
3. Its share: $\frac{P(A\cap B)}{P(B)}$.
4. With equal cases just count: cases of $AB$ by cases of $B$.
5. $P(A\mid B)$ and $P(B\mid A)$ have the same top, another bottom.

**⭐ Result**

$$\boxed{P(A\mid B)=\frac{P(A\cap B)}{P(B)}}$$

**🔍 Test it**

$A=B$: $1$. Exclusive: $0$. Correct.

**⚠️ A common wrong idea**

"Most dogs are animals with four legs, so most animals with four legs are dogs."

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $P(A\mid B)$ always larger than $P(A)$?

*Answer:* No. "Six, if odd": $0$. It can go up, down or stay.

**Step 1 (easy).** Two coins, at least one head. Both heads?

*Answer:* $\mathbf{\frac13}$.

**Step 2 (medium).** One card is red. A king?

*Answer:* $\frac2{26}=\mathbf{\frac1{13}}$ (as before: independent).

**Step 3 (hard).** Two dice, the sum is at least $10$. Two equal numbers?

*Answer:* $(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)$: $\mathbf{\frac13}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--both-ways) · [B2](./02-solved-numericals.md#b2--two-children) · [B3](./02-solved-numericals.md#b3--red-and-black-die) · [P1](./03-practice.md#p1--smaller-world) · [P2](./03-practice.md#p2--rest) · [P16](./03-practice.md#p16--sum-and-one) · [A14](./02-solved-numericals.md#a14--three-numbers)

---

<a id="l2"></a>
## 2. Trees

![2. Trees](./assets/learn/l2.webp)

🎬 **Moving picture.** Balls run down. Count them at the red ends.

![Moving picture: tree](./assets/anim/tree.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Water in a garden: the pipe splits, each arm splits again. How much water reaches the rose? Multiply the shares along each way, add the ways that end at the rose.


**🤔 Think**

1. First step: branches with their chances (together $1$).
2. Second step: chances **if** you are at this node.
3. Along a way: **multiply**. That is $P(E)P(A\mid E)$.
4. All ways to the same end: **add**.
5. Without putting back: the numbers change in every step.

**⭐ Result**

$$\boxed{P(A)=\sum P(E_i)\thinspace P(A\mid E_i)}$$

**🔍 Test it**

All $P(A\mid E_i)$ equal: this is $P(A)$. Correct.

**⚠️ A common wrong idea**

Adding along a way.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two balls without looking at the first. Is the second red with the same chance as the first?

*Answer:* Yes. If you do not know the first one, it changes nothing.

**Step 1 (easy).** $3$ red, $2$ blue, two without putting back: one of each colour?

*Answer:* $\frac35\cdot\frac24+\frac25\cdot\frac34=\mathbf{\frac35}$.

**Step 2 (medium).** Rain with $0.3$. The bus is late with $0.4$ in rain, else with $0.1$. Late?

*Answer:* $0.12+0.07=\mathbf{0.19}$.

**Step 3 (hard).** A die: with $1$ or $2$ take bag I ($1$ red of $4$), else bag II ($3$ red of $5$). Red?

*Answer:* $\frac13\cdot\frac14+\frac23\cdot\frac35=\mathbf{\frac{29}{60}}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--cards) · [B8](./02-solved-numericals.md#b8--two-bags) · [P3](./03-practice.md#p3--two-reds) · [P6](./03-practice.md#p6--two-ways) · [P17](./03-practice.md#p17--good-pack) · [P20](./03-practice.md#p20--two-boxes) · [M9](./02-solved-numericals.md#m9--two-more)

---

<a id="l3"></a>
## 3. One tells nothing about the other

![3. One tells nothing about the other](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Five times red at roulette. "Now black must come!" The ball has no memory. Each turn is new.


**🤔 Think**

1. Independent: $P(A\mid B)=P(A)$. Then $P(AB)=P(A)P(B)$: this is the test.
2. Then also "not": $A$ with $B'$, $A'$ with $B'$.
3. Union: $a+b-ab$.
4. At least one: $1-(1-a)(1-b)\ldots$ Always the short way.
5. Exactly one: each one alone, then add.
6. Three events: also the triple product.

**⭐ Result**

$$\boxed{P(AB)=P(A)P(B)}$$

**🔍 Test it**

One die: "even" and "at most $4$": $\frac12\cdot\frac23=\frac13$; $\{2,4\}$: $\frac13$. Correct: independent.

**⚠️ A common wrong idea**

Exclusive = independent. If $A$ makes $B$ impossible, it tells **a lot** about $B$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can an event be independent of itself?

*Answer:* $p=p^2$: only if $p=0$ or $1$.

**Step 1 (easy).** $0.5$ and $0.4$, independent: at least one?

*Answer:* $\mathbf{0.7}$.

**Step 2 (medium).** Three lamps, each works with $0.9$, one after the other in a row. Light?

*Answer:* $\mathbf{0.729}$.

**Step 3 (hard).** $P(A\cup B)=0.8$, $P(A)=0.5$, independent. $P(B)$?

*Answer:* $0.5+0.5b=0.8$: $\mathbf{0.6}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--one-die) · [B6](./02-solved-numericals.md#b6--find-p) · [B7](./02-solved-numericals.md#b7--two-try) · [P4](./03-practice.md#p4--independent) · [P5](./03-practice.md#p5--neither) · [P18](./03-practice.md#p18--both) · [P19](./03-practice.md#p19--three-shots) · [M8](./02-solved-numericals.md#m8--two-unknowns) · [M13](./02-solved-numericals.md#m13--three-independent) · [M14](./02-solved-numericals.md#m14--pairs-only) · [A1](./02-solved-numericals.md#a1--four-solvers) · [A13](./02-solved-numericals.md#a13--true)

---

<a id="l4"></a>
## 4. Looking back

![4. Looking back](./assets/learn/l4.webp)

🎬 **Moving picture.** Look only at the people with a positive test.

![Moving picture: bayes](./assets/anim/bayes.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The pudding is burnt. Who cooked today: father or the brother? You know how often each cooks and how often each burns it. From the result back to the cause: that is Bayes.


**🤔 Think**

1. Draw the tree forward, as always.
2. $A$ has happened: only the ways to $A$ are left.
3. Share of the way you ask for: this way by all ways.
4. Easy with $1000$ people instead of fractions.
5. Only the **ratio** counts: common factors drop out.

**⭐ Result**

$$\boxed{P(E_i\mid A)=\frac{P(E_i)P(A\mid E_i)}{\text{sum of all ways to }A}}$$

**🔍 Test it**

All results for all causes together: $1$. Correct.

**⚠️ A common wrong idea**

Test $90\%$ right, so $90\%$ sick. For a rare disease most alarms are false.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a second positive test change so much?

*Answer:* The start is no longer "rare": the person comes from the small group of positives.

**Step 1 (easy).** Ways to $A$: $0.2$ and $0.3$. From the first?

*Answer:* $\mathbf{\frac25}$.

**Step 2 (medium).** Father cooks $\frac23$ of the days and burns $\frac1{10}$; brother $\frac13$, burns $\frac12$. Burnt: brother?

*Answer:* $\frac16:\frac1{15}$: $\mathbf{\frac57}$.

**Step 3 (hard).** Box I has $2$ gold coins, II gold and silver, III $2$ silver. One coin is gold. The other one in the box?

*Answer:* $1:\frac12$: gold with $\mathbf{\frac23}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--three-machines) · [P7](./03-practice.md#p7--back) · [P8](./03-practice.md#p8--which-factory) · [P21](./03-practice.md#p21--three-coins-in-a-box) · [P22](./03-practice.md#p22--drivers) · [P23](./03-practice.md#p23--know-or-guess) · [M1](./02-solved-numericals.md#m1--rare-disease) · [M2](./02-solved-numericals.md#m2--the-truth) · [M3](./02-solved-numericals.md#m3--lost-card)

---

<a id="l5"></a>
## 5. A number that depends on luck

![5. A number that depends on luck](./assets/learn/l5.webp)

🎬 **Moving picture.** Each square is one of the 36 results.

![Moving picture: dist](./assets/anim/dist.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Throw two dice, again and again, and pile up a stone on the sum each time. After a while a mountain stands there with its top at $7$.


**🤔 Think**

1. $X$: a rule that gives each result a number.
2. Table: values on top, chances below. Sum of the chances $1$.
3. For each value: collect all results with this number.
4. An unknown $k$: from the sum $1$. Throw away a $k$ that makes a chance negative.

**⭐ Result**

$$\boxed{p_i\ge0,\qquad\sum p_i=1}$$

**🔍 Test it**

$1+2+3+4+5+6+5+4+3+2+1=36$. Correct.

**⚠️ A common wrong idea**

Eleven sums, so $\frac1{11}$ each.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $7$ the most frequent sum?

*Answer:* For every first number there is a fitting second one: $6$ ways.

**Step 1 (easy).** $P(X=x)=kx$ for $x=1,2,3,4$. $k$?

*Answer:* $\mathbf{\frac1{10}}$.

**Step 2 (medium).** Two dice: $P(X\ge10)$?

*Answer:* $\frac{3+2+1}{36}=\mathbf{\frac16}$.

**Step 3 (hard).** Coin until head, at most $3$ tosses. $X$: number of tosses. Distribution?

*Answer:* $\mathbf{\frac12,\frac14,\frac14}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--find-k) · [B11](./02-solved-numericals.md#b11--three-coins) · [P9](./03-practice.md#p9--missing-value) · [P24](./03-practice.md#p24--difference)

---

<a id="l6"></a>
## 6. The balance point

![6. The balance point](./assets/learn/l6.webp)

🎬 **Moving picture.** Weights on a plank. Where must the support stand?

![Moving picture: balance](./assets/anim/balance.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put the weights $p_i$ on a plank at the places $x_i$. It balances exactly at the mean.


**🤔 Think**

1. In many repeats value $x_i$ comes in the share $p_i$ of the cases.
2. So on average: $\sum x_ip_i$.
3. Shift and stretch: $E(aX+b)=aE(X)+b$.
4. Two numbers: means **add**, always, also if one depends on the other.
5. Fair game: mean gain $0$.

**⭐ Result**

$$\boxed{E(X)=\sum x_ip_i}$$

**🔍 Test it**

Two dice: $3.5+3.5=7$. Correct.

**⚠️ A common wrong idea**

The mean must be a possible value: $3.5$ is on no die. And: "$E(X+Y)$ needs independence" (coaching notes): no.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A lottery ticket costs $10$ rupees; one of $1000$ wins $5000$. Good idea?

*Answer:* Mean win $5$ rupees: on average you lose $5$ with each ticket.

**Step 1 (easy).** $X=0,1,2$ with $0.5,0.3,0.2$: mean?

*Answer:* $\mathbf{0.7}$.

**Step 2 (medium).** $E(X)=3$: $E(10-2X)$?

*Answer:* $\mathbf4$.

**Step 3 (hard).** Two numbers from $1,2,3$ without putting back. Mean of the sum?

*Answer:* $2+2=\mathbf4$.

</details>

🎯 **More of this kind:** [P10](./03-practice.md#p10--fair-game) · [P11](./03-practice.md#p11--shift) · [P25](./03-practice.md#p25--two-balls) · [M7](./02-solved-numericals.md#m7--the-larger-one)

---

<a id="l7"></a>
## 7. How wide?

![7. How wide?](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two trains arrive on average at $8{:}00$. One always between $7{:}59$ and $8{:}01$, the other between $7{:}30$ and $8{:}30$. Same mean. Which one do you take to the exam?


**🤔 Think**

1. Distance from the mean, squared, on average: $\mathrm{Var}=E((X-\mu)^2)$.
2. Expand: $E(X^2)-2\mu\cdot\mu+\mu^2$: $E(X^2)-\mu^2$: easier.
3. Shift: no change. Stretch by $a$: $a^2$.
4. $\sigma=\sqrt{\mathrm{Var}}$: back to the unit of $X$.
5. **Independent:** variances add (also for $X-Y$!).

**⭐ Result**

$$\boxed{\mathrm{Var}(X)=E(X^2)-E(X)^2}$$

**🔍 Test it**

$X$ constant: $c^2-c^2=0$. Correct.

**⚠️ A common wrong idea**

$\sigma$ of one die $0.96$ (coaching notes): $\sqrt{2.917}=1.71$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can $E(X^2)$ be smaller than $E(X)^2$?

*Answer:* Never: the difference is a mean of squares.

**Step 1 (easy).** $X=\pm1$ with $\frac12$ each: variance?

*Answer:* $\mathbf1$.

**Step 2 (medium).** $E(X)=4$, $E(X^2)=25$: $\sigma$?

*Answer:* $\mathbf3$.

**Step 3 (hard).** $X,Y$ independent with variances $2$ and $3$: $\mathrm{Var}(2X-Y)$?

*Answer:* $8+3=\mathbf{11}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--one-die-again) · [P12](./03-practice.md#p12--stretch) · [P26](./03-practice.md#p26--two-values) · [P27](./03-practice.md#p27--two-dice) · [M12](./02-solved-numericals.md#m12--squares)

---

<a id="l8"></a>
## 8. The same trial, many times

![8. The same trial, many times](./assets/learn/l8.webp)

🎬 **Moving picture.** Slide p from small to large.

![Moving picture: bino](./assets/anim/bino.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Ten questions, four options each, nothing learned. How many will be right by pure luck? Two or three. Six or more: in only $2$ of $100$ cases.


**🤔 Think**

1. $r$ right, the rest wrong, in a fixed order: $p^rq^{n-r}$.
2. How many orders? $\binom nr$.
3. Mean: $n$ small counters with mean $p$: $np$. Variance: each $pq$: $npq$.
4. From mean and variance: $q=\frac{npq}{np}$.
5. Highest column: neighbours compared: $(n+1)p$, rounded down.
6. At least one: $1-q^n$.

**⭐ Result**

$$\boxed{P(X=r)=\binom nrp^rq^{n-r},\qquad np,\ npq}$$

**🔍 Test it**

Sum over all $r$: $(q+p)^n=1$. Correct.

**⚠️ A common wrong idea**

One question, four options: $\frac14$. Not $\frac{27}{64}$ (coaching notes): that is "one of four".

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Balls drawn **without** putting back: binomial?

*Answer:* No: $p$ changes. (For very many balls nearly.)

**Step 1 (easy).** $3$ throws of a die: exactly one six?

*Answer:* $3\cdot\frac16\cdot\frac{25}{36}=\mathbf{\frac{25}{72}}$.

**Step 2 (medium).** Mean $4$, variance $3$: $n$?

*Answer:* $q=\frac34$: $\mathbf{16}$.

**Step 3 (hard).** $n=5$, $P(X=2)=P(X=3)$: $p$?

*Answer:* $q=p$: $\mathbf{\frac12}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--six-throws) · [B14](./02-solved-numericals.md#b14--back-to-n-and-p) · [B15](./02-solved-numericals.md#b15--at-least-one-six) · [P13](./03-practice.md#p13--three-heads) · [P14](./03-practice.md#p14--mean-and-spread) · [P15](./03-practice.md#p15--one-question) · [P28](./03-practice.md#p28--equal-neighbours) · [P29](./03-practice.md#p29--possible) · [P30](./03-practice.md#p30--odd-number) · [M4](./02-solved-numericals.md#m4--how-often) · [M6](./02-solved-numericals.md#m6--hits) · [M10](./02-solved-numericals.md#m10--most-likely) · [M11](./02-solved-numericals.md#m11--bulbs) · [M15](./02-solved-numericals.md#m15--given-one-head)

---

<a id="l9"></a>
## 9. Who is first?

![9. Who is first?](./assets/learn/l9.webp)

🎬 **Moving picture.** Red for A, blue for B. Each piece is a sixth of the rest.

![Moving picture: turns](./assets/anim/turns.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two brothers throw a die for the last sweet: the first six gets it. The elder says kindly: "You may start second." Is that fair?


**🤔 Think**

1. $A$ wins at once: $p$. Or both miss and $A$ wins: $q^2p$. And so on.
2. Geometric series: $\frac p{1-q^2}=\frac1{1+q}$.
3. Short way: after two misses all is as at the start: $x=p+q^2x$.
4. $B$: the rest, or $q\cdot x$.
5. Different chances: $x=p_1+q_1q_2x$.

**⭐ Result**

$$\boxed{x=p+q^2x\ \Rightarrow\ x=\frac1{1+q}}$$

**🔍 Test it**

Coin: $\frac1{1+\frac12}=\frac23$. $\frac12+\frac18+\frac1{32}\ldots=\frac23$. Correct.

**⚠️ A common wrong idea**

"It goes on for ever, so $\frac12$ each."

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is the advantage of the first one small?

*Answer:* When $p$ is small: $\frac1{1+q}\to\frac12$.

**Step 1 (easy).** $A$ first, each hits with $\frac14$: $A$ wins?

*Answer:* $\mathbf{\frac47}$.

**Step 2 (medium).** $A$ hits with $\frac12$, $B$ with $\frac23$, $A$ first: $A$ wins?

*Answer:* $\frac{1/2}{1-1/6}=\mathbf{\frac35}$.

**Step 3 (hard).** For which $p_2$ is it fair, if $A$ starts with $p_1=\frac13$?

*Answer:* $p_1=q_1p_2$: $\mathbf{\frac12}$.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5--in-turn) · [A12](./02-solved-numericals.md#a12--six-before-seven) · [P31](./03-practice.md#p31--three-players) · [P32](./03-practice.md#p32--second-one)

---

<a id="l10"></a>
## 10. Only the last step

![10. Only the last step](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A frog jumps on a triangle, always to one of the two other corners. Where is he after $100$ jumps? Do not follow $100$ jumps. Ask only: where was he after $99$?


**🤔 Think**

1. $p_n$: chance to be home after $n$ steps.
2. To be home now he was **not** home before: $p_n=\frac12(1-p_{n-1})$.
3. Fixed value: $c=\frac12(1-c)$: $\frac13$.
4. The distance from $c$ is multiplied by $a=-\frac12$ each time.
5. Same idea for **mean waiting times:** $E=1+$ (what is still needed after one step).
6. And for counting words: how can the last letter be?

**⭐ Result**

$$\boxed{p_n=c+(p_0-c)\thinspace a^n}$$

**🔍 Test it**

$p_0=1$, $p_1=\frac13+\frac23\left(-\frac12\right)=0$: after one jump he is away. Correct.

**⚠️ A common wrong idea**

Trying to write down all ways.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the start lose its meaning after long time?

*Answer:* $a^n\to0$: only $c$ stays.

**Step 1 (easy).** $p_n=0.5p_{n-1}+0.1$: long-run value?

*Answer:* $\mathbf{0.2}$.

**Step 2 (medium).** Words of H and T of length $5$ without HH?

*Answer:* $2,3,5,8,\mathbf{13}$.

**Step 3 (hard).** Mean number of throws until a six, with the equation?

*Answer:* $E=1+\frac56E$: $\mathbf6$.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3--three-friends) · [A4](./02-solved-numericals.md#a4--no-two-heads) · [A11](./02-solved-numericals.md#a11--waiting-for-a-pattern) · [P33](./03-practice.md#p33--long-run) · [P34](./03-practice.md#p34--weather)

---

<a id="l11"></a>
## 11. One proof after the other

![11. One proof after the other](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A detective has two suspects. Each new clue makes one a little more likely. He does not start again from zero; he goes on with what he knows.


**🤔 Think**

1. Odds: write causes as a ratio, $1:99$.
2. A clue: multiply each side by its chance for this clue.
3. Next clue: multiply again (if the clues are independent).
4. At the end: share of the sum.
5. "Unknown number of white balls": each number is one cause. Weights: ways to draw what was seen.

**⭐ Result**

$$\boxed{\text{new odds}=\text{old odds}\times\frac{P(\text{clue}\mid E_1)}{P(\text{clue}\mid E_2)}}$$

**🔍 Test it**

False coin: $1:1$, after five heads $1:\frac1{32}=32:1$. Correct.

**⚠️ A common wrong idea**

Starting each time with $50:50$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can clues ever make something $100\%$ sure?

*Answer:* Only if one side becomes $0$: one tail, and the two-headed coin is out.

**Step 1 (easy).** Odds $1:4$, clue three times as likely for the first. New odds?

*Answer:* $\mathbf{3:4}$.

**Step 2 (medium).** Bags: $1$ white of $3$, $2$ white of $3$. With putting back twice white. Second bag?

*Answer:* $1:4$: $\mathbf{\frac45}$.

**Step 3 (hard).** Three coins: head with $\frac14,\frac12,\frac34$. One is chosen: head, head. The third one?

*Answer:* $1:4:9$: $\mathbf{\frac9{14}}$.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--two-urns) · [A8](./02-solved-numericals.md#a8--which-bag) · [A15](./02-solved-numericals.md#a15--which-coin) · [P35](./03-practice.md#p35--twice-positive) · [P36](./03-practice.md#p36--two-witnesses)

---

<a id="l12"></a>
## 12. Chance as a field

![12. Chance as a field](./assets/learn/l12.webp)

🎬 **Moving picture.** Each point is one possible evening.

![Moving picture: meet](./assets/anim/meet.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two friends, no phones: "Between five and six, I wait a quarter of an hour." There are endlessly many times. Counting is impossible, but you can **draw** all evenings: a square.


**🤔 Think**

1. Two random numbers $x,y$: a point in a square.
2. Good points: an inequality: lines as borders.
3. Chance = good area by whole area.
4. Often the bad part is easier: triangles.
5. Three parts of a stick: two break points decide.

**⭐ Result**

$$\boxed{P=\frac{\text{good area}}{\text{whole area}}}$$

**🔍 Test it**

Wait the whole hour: nothing bad: $1$. Correct.

**⚠️ A common wrong idea**

$15$ of $60$ minutes, so $\frac14$.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the chance that both come exactly at the same moment?

*Answer:* $0$: a line has no area. Still it is not impossible.

**Step 1 (easy).** $x$ from $[0,10]$: $x\gt7$?

*Answer:* $\mathbf{0.3}$.

**Step 2 (medium).** $x,y$ from $[0,1]$: $\lvert x-y\rvert\lt\frac12$?

*Answer:* $1-\frac14=\mathbf{\frac34}$.

**Step 3 (hard).** $x,y$ from $[0,1]$: $y\lt x^2$?

*Answer:* $\int_0^1x^2dx=\mathbf{\frac13}$.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5--meeting) · [A6](./02-solved-numericals.md#a6--broken-stick) · [P37](./03-practice.md#p37--point-in-a-circle) · [P38](./03-practice.md#p38--sum-below) · [P39](./03-practice.md#p39--real-roots)

---

<a id="l13"></a>
## 13. Count with zeros and ones

![13. Count with zeros and ones](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A hundred guests, a hundred hats, all mixed up. On average how many get their own? It looks hopeless. The answer is $1$, for every number of guests.


**🤔 Think**

1. One small counter for each guest: $1$ if his hat is right, else $0$.
2. Its mean is its chance: $\frac1n$.
3. Add $n$ of them: $1$. Dependence does not matter.
4. All wrong: in and out counting: $1-1+\frac12-\frac16+\frac1{24}\ldots\to0.368$.
5. Drawing without putting back: choose from the good, choose from the bad, by all choices.

**⭐ Result**

$$\boxed{E(X)=\sum P(\text{part }i)}$$

**🔍 Test it**

Binomial: $n$ counters with $p$: $np$. Correct.

**⚠️ A common wrong idea**

First finding the whole distribution.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Mean number of heads in $10$ tosses, if the coins are glued together in pairs?

*Answer:* Still $5$. Only the spread changes.

**Step 1 (easy).** $10$ cards from $52$: mean number of aces?

*Answer:* $10\cdot\frac1{13}=\mathbf{0.77}$.

**Step 2 (medium).** Three letters, three envelopes: all wrong?

*Answer:* $\mathbf{\frac13}$.

**Step 3 (hard).** $5$ people, random weekdays of birth: mean number of days that occur?

*Answer:* $7\left(1-\left(\frac67\right)^5\right)=\mathbf{3.76}$.

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--wrong-envelopes) · [A9](./02-solved-numericals.md#a9--two-matches) · [A10](./02-solved-numericals.md#a10--different-faces) · [P40](./03-practice.md#p40--three-hats) · [P41](./03-practice.md#p41--two-aces) · [P42](./03-practice.md#p42--same-birthday) · [P43](./03-practice.md#p43--waiting) · [P44](./03-practice.md#p44--right-hats) · [P45](./03-practice.md#p45--runs)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
