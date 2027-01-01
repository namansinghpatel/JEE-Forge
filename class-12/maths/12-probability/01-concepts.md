# Probability — Concepts

> **Class 12 · Maths · Chapter 12** — what new knowledge does to a chance: conditional probability, independence, total probability and Bayes, random variables, mean and variance, the binomial distribution, then endless games, recursion, geometry and expected values
> **Prerequisites:** basic probability, events and counting (Class 11, Ch 7 and 14), geometric series (Class 11, Ch 9)
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (Bayes, distribution with mean and variance). In Advanced: two-step experiments, games, conditional probability with counting. The binomial distribution is no longer in the NCERT book, but it helps with many questions; check the syllabus of your exam year.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Given that …](#1-given-that)
2. [One after the other](#2-one-after-the-other)
3. [Independent](#3-independent)
4. [All ways together](#4-all-ways-together)
5. [Looking back: Bayes](#5-looking-back-bayes)
6. [Random variable](#6-random-variable)
7. [Mean](#7-mean)
8. [Variance](#8-variance)
9. [Binomial distribution](#9-binomial-distribution)

**Advanced (JEE Main & Advanced depth):**

10. [Endless turns](#10-endless-turns)
11. [Step by step equations](#11-step-by-step-equations)
12. [Evidence again and again](#12-evidence-again-and-again)
13. [Chance as an area](#13-chance-as-an-area)
14. [Matching and drawing](#14-matching-and-drawing)
15. [Mean by parts](#15-mean-by-parts)
16. [🔭 Go deeper: which problem trains which idea](#16-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Probability concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "given that", "if", "it is known" | count in the smaller world | [1](#1-given-that) |
| one after the other, without putting back | multiply along the branch | [2](#2-one-after-the-other) |
| "independently", "at least one" | products; $1-$ none | [3](#3-independent) |
| several ways to the event | add all branches | [4](#4-all-ways-together) |
| the result is known, the cause asked | Bayes: one branch ÷ all | [5](#5-looking-back-bayes) |
| table with $k$ | sum of all $=1$ | [6](#6-random-variable) |
| mean, "on average" | $\sum xP$ | [7](#7-mean) |
| variance, $E(X^2)$ | $E(X^2)-\mu^2$ | [8](#8-variance) |
| the same trial $n$ times | $\binom nr p^rq^{n-r}$ | [9](#9-binomial-distribution) |
| "in turn until someone wins" | endless geometric series | [10](#10-endless-turns) |
| "after $n$ throws", "never two in a row" | equation with the step before | [11](#11-step-by-step-equations) |
| tests, several proofs | odds multiply | [12](#12-evidence-again-and-again) |
| random times or places | area ÷ area | [13](#13-chance-as-an-area) |
| letters in envelopes, lost card | count all orders | [14](#14-matching-and-drawing) |
| mean of a **number** of things | $0$–$1$ counts, add the means | [15](#15-mean-by-parts) |

</details>

---

<a id="1-given-that"></a>
## 1. Given that …

![1. Given that …](./assets/cards/c1.webp)

🎬 **Moving picture.** The world shrinks to B. Now count A only there.

![Moving picture: cond](./assets/anim/cond.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(A\mid B)=\frac{P(A\cap B)}{P(B)}}$$

$B$ has happened: $B$ is the new whole. $P(A'\mid B)=1-P(A\mid B)$. In general $P(A\mid B)\ne P(B\mid A)$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Something is already known.

**When does it fail?** $P(A\mid B)$ is not $P(B\mid A)$.

**Do not mix it up with.** $P(A\mid B)=\dfrac{P(AB)}{P(B)}$.

**Small example.** One die, even: a $6$?

$\dfrac13$.

**30-second question.** Divide by?

<details><summary>Answer</summary>

The **given** event.

</details>

</details>

📖 [Lesson 1: The world gets smaller](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M15](./02-solved-numericals.md#m15) [A14](./02-solved-numericals.md#a14) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="2-one-after-the-other"></a>
## 2. One after the other

![2. One after the other](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(A\cap B)=P(A)\thinspace P(B\mid A)}$$

Three: $P(ABC)=P(A)P(B\mid A)P(C\mid AB)$.

Without replacement: numbers go down in every step.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Steps one after the other.

**When does it fail?** The second factor is for the **changed** bag.

**Do not mix it up with.** $P(AB)=P(A)\thinspace P(B\mid A)$.

**Small example.** $2$ red, $1$ black, two drawn: both red?

$\dfrac23\cdot\dfrac12=\dfrac13$.

**30-second question.** With putting back?

<details><summary>Answer</summary>

$\dfrac49$.

</details>

</details>

📖 [Lesson 2: Trees](./00-learn.md#l2) · ✏️ [B4](./02-solved-numericals.md#b4) [M9](./02-solved-numericals.md#m9) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JA3](./06-iit-jee.md#ja3)

---

<a id="3-independent"></a>
## 3. Independent

![3. Independent](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(A\cap B)=P(A)P(B)}$$

The same as $P(A\mid B)=P(A)$.

- then also $A,B'$; $A',B$; $A',B'$
- at least one of them: $1-P(A')P(B')P(C')\ldots$
- three events: all pairs **and** the triple
- **exclusive is not independent**: exclusive means $P(A\mid B)=0$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- One does not change the other.

**When does it fail?** Exclusive is not independent.

**Do not mix it up with.** Independent: $P(AB)=P(A)P(B)$.

**Small example.** $\dfrac12$ and $\dfrac12$: at least one?

$\dfrac34$.

**30-second question.** Pairs are enough for three?

<details><summary>Answer</summary>

No: check the triple, too.

</details>

</details>

📖 [Lesson 3: One tells nothing about the other](./00-learn.md#l3) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M8](./02-solved-numericals.md#m8) [M13](./02-solved-numericals.md#m13) [M14](./02-solved-numericals.md#m14) [A1](./02-solved-numericals.md#a1) [A13](./02-solved-numericals.md#a13) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA9](./06-iit-jee.md#ja9)

---

<a id="4-all-ways-together"></a>
## 4. All ways together

![4. All ways together](./assets/cards/c4.webp)

🎬 **Moving picture.** A thousand balls roll down the two branches.

![Moving picture: tree](./assets/anim/tree.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$E_1,E_2,\ldots$: exactly one of them happens.
$$\boxed{P(A)=P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)+\ldots}$$

Along a branch: multiply. Branches to the same end: add.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Several ways lead to the event.

**When does it fail?** First step **times** second, then add.

**Do not mix it up with.** The first probabilities add to $1$.

**Small example.** Bags $\dfrac12$ each, red $\dfrac14$ and $\dfrac34$?

$\dfrac12$.

**30-second question.** A way forgotten?

<details><summary>Answer</summary>

The result is too small.

</details>

</details>

📖 [Lesson 2: Trees](./00-learn.md#l2) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M9](./02-solved-numericals.md#m9) [A2](./02-solved-numericals.md#a2) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JA3](./06-iit-jee.md#ja3)

---

<a id="5-looking-back-bayes"></a>
## 5. Looking back: Bayes

![5. Looking back: Bayes](./assets/cards/c5.webp)

🎬 **Moving picture.** A thousand people are tested. Who stands in the group "positive"?

![Moving picture: bayes](./assets/anim/bayes.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(E_i\mid A)=\frac{P(E_i)P(A\mid E_i)}{\sum P(E_j)P(A\mid E_j)}}$$

In words: this branch divided by all branches to $A$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Backwards from result to cause.

**When does it fail?** Forgetting how **rare** the cause is.

**Do not mix it up with.** Count $10\thinspace000$ cases instead of fractions.

**Small example.** Branches $0.1$ and $0.3$: the first?

$\dfrac14$.

**30-second question.** Below stands?

<details><summary>Answer</summary>

The sum of all branches.

</details>

</details>

📖 [Lesson 4: Looking back](./00-learn.md#l4) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A2](./02-solved-numericals.md#a2) [A8](./02-solved-numericals.md#a8) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3)

---

<a id="6-random-variable"></a>
## 6. Random variable

![6. Random variable](./assets/cards/c6.webp)

🎬 **Moving picture.** Two dice, the sum: the columns grow to their shape.

![Moving picture: dist](./assets/anim/dist.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A number for each result. **Distribution:** all values with their probabilities, sum $1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A number depends on luck.

**When does it fail?** $k$ may not be negative.

**Do not mix it up with.** Table: value, probability; sum $1$.

**Small example.** $k,2k,2k$?

$k=\dfrac15$.

**30-second question.** $P(X\lt3)$ contains $3$?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 5: A number that depends on luck](./00-learn.md#l5) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M7](./02-solved-numericals.md#m7) [M11](./02-solved-numericals.md#m11) [A9](./02-solved-numericals.md#a9) · 🎓 [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10) [JA6](./06-iit-jee.md#ja6)

---

<a id="7-mean"></a>
## 7. Mean

![7. Mean](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{E(X)=\sum x_ip_i}$$

$E(aX+b)=aE(X)+b$, $E(X+Y)=E(X)+E(Y)$ (**always**).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Average of many trials.

**When does it fail?** The mean need not be a possible value.

**Do not mix it up with.** $E(aX+b)=aE(X)+b$.

**Small example.** $0$ or $10$, half each?

$5$.

**30-second question.** $E(X+Y)$?

<details><summary>Answer</summary>

$E(X)+E(Y)$, always.

</details>

</details>

📖 [Lesson 6: The balance point](./00-learn.md#l6) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M7](./02-solved-numericals.md#m7) [M12](./02-solved-numericals.md#m12) · 🎓 [JA6](./06-iit-jee.md#ja6) [JA10](./06-iit-jee.md#ja10)

---

<a id="8-variance"></a>
## 8. Variance

![8. Variance](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\mathrm{Var}(X)=E(X^2)-\bigl(E(X)\bigr)^2}$$

$\sigma=\sqrt{\mathrm{Var}(X)}$.

$\mathrm{Var}(aX+b)=a^2\thinspace \mathrm{Var}(X)$. $\mathrm{Var}(X+Y)=\mathrm{Var}X+\mathrm{Var}Y$ if **independent**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Spread.

**When does it fail?** $E(X^2)\ne E(X)^2$.

**Do not mix it up with.** $\mathrm{Var}(aX+b)=a^2\thinspace \mathrm{Var}(X)$.

**Small example.** $E(X^2)=5$, $\mu=2$?

$\mathrm{Var}=1$.

**30-second question.** Can it be negative?

<details><summary>Answer</summary>

Never.

</details>

</details>

📖 [Lesson 7: How wide?](./00-learn.md#l7) · ✏️ [B12](./02-solved-numericals.md#b12) [M12](./02-solved-numericals.md#m12) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA6](./06-iit-jee.md#ja6)

---

<a id="9-binomial-distribution"></a>
## 9. Binomial distribution

![9. Binomial distribution](./assets/cards/c9.webp)

🎬 **Moving picture.** The chance p slides from left to right, and the hill goes with it.

![Moving picture: bino](./assets/anim/bino.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n$ equal independent trials, chance $p$ each:
$$\boxed{P(X=r)=\binom nrp^rq^{n-r}}$$

Mean $np$, variance $npq$ (so variance $\lt$ mean). Most likely: whole part of $(n+1)p$; if $(n+1)p$ is whole: also one less.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- $n$ equal independent trials.

**When does it fail?** Not without putting back.

**Do not mix it up with.** Mean $np$, variance $npq$.

**Small example.** Two coins: one head?

$\dfrac12$.

**30-second question.** "At least one"?

<details><summary>Answer</summary>

$1-q^n$.

</details>

</details>

📖 [Lesson 8: The same trial, many times](./00-learn.md#l8) · ✏️ [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [M4](./02-solved-numericals.md#m4) [M6](./02-solved-numericals.md#m6) [M10](./02-solved-numericals.md#m10) [M11](./02-solved-numericals.md#m11) · 🎓 [JM4](./06-iit-jee.md#jm4)

---

<a id="10-endless-turns"></a>
## 10. Endless turns

![10. Endless turns](./assets/cards/c10.webp)

🎬 **Moving picture.** A and B throw in turn. Each round takes the same part of what is left.

![Moving picture: turns](./assets/anim/turns.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two take turns, chance $p$ each time:
$$\boxed{P(\text{first wins})=\frac p{1-q^2}=\frac1{1+q}}$$

Different chances $p_1,p_2$: $\frac{p_1}{1-q_1q_2}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- In turn until success.

**When does it fail?** The first has a better chance.

**Do not mix it up with.** First: $\dfrac p{1-q^2}=\dfrac1{1+q}$.

**Small example.** Coin, first head wins: first player?

$\dfrac23$.

**30-second question.** Different chances?

<details><summary>Answer</summary>

$\dfrac{p_1}{1-q_1q_2}$.

</details>

</details>

📖 [Lesson 9: Who is first?](./00-learn.md#l9) · ✏️ [M5](./02-solved-numericals.md#m5) [A12](./02-solved-numericals.md#a12) · 🎓 [JA5](./06-iit-jee.md#ja5)

---

<a id="11-step-by-step-equations"></a>
## 11. Step by step equations

![11. Step by step equations](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$p_n$ from $p_{n-1}$: write the last step only.
$$p_n=a\thinspace p_{n-1}+b\ \Rightarrow\ p_n=c+(p_0-c)a^n,\quad c=\frac b{1-a}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Step $n$ depends on step $n-1$.

**When does it fail?** Do not write out all ways.

**Do not mix it up with.** Ask: what was the **last** step?

**Small example.** $p_n=\dfrac12(1-p_{n-1})$: fixed value?

$\dfrac13$.

**30-second question.** Test?

<details><summary>Answer</summary>

$n=1$ and $n=2$ by hand.

</details>

</details>

📖 [Lesson 10: Only the last step](./00-learn.md#l10) · ✏️ [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) [A11](./02-solved-numericals.md#a11) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA5](./06-iit-jee.md#ja5)

---

<a id="12-evidence-again-and-again"></a>
## 12. Evidence again and again

![12. Evidence again and again](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

After the first evidence the new chances are the start for the next. Odds form:
$$\frac{P(E_1\mid A)}{P(E_2\mid A)}=\frac{P(E_1)}{P(E_2)}\cdot\frac{P(A\mid E_1)}{P(A\mid E_2)}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Evidence comes again.

**When does it fail?** Odds are not probabilities.

**Do not mix it up with.** Odds $a:b$: probability $\dfrac a{a+b}$.

**Small example.** $1:1$, then three times factor $2$?

$8:1$.

**30-second question.** As probability?

<details><summary>Answer</summary>

$\dfrac89$.

</details>

</details>

📖 [Lesson 11: One proof after the other](./00-learn.md#l11) · ✏️ [M1](./02-solved-numericals.md#m1) [A15](./02-solved-numericals.md#a15) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA7](./06-iit-jee.md#ja7)

---

<a id="13-chance-as-an-area"></a>
## 13. Chance as an area

![13. Chance as an area](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$P=\frac{\text{good area}}{\text{whole area}}$. Two times $x,y$: a square; $\lvert x-y\rvert\le w$: a strip.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Time or place is random.

**When does it fail?** Count areas, not points.

**Do not mix it up with.** Good area ÷ whole area.

**Small example.** $x+y\lt1$ in the unit square?

$\dfrac12$.

**30-second question.** $\lvert x-y\rvert\lt t$?

<details><summary>Answer</summary>

A strip along the diagonal.

</details>

</details>

📖 [Lesson 12: Chance as a field](./00-learn.md#l12) · ✏️ [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6)

---

<a id="14-matching-and-drawing"></a>
## 14. Matching and drawing

![14. Matching and drawing](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- nobody gets his own ($n$ things): $1-1+\frac1{2!}-\frac1{3!}+\ldots$
- $k$ good among the drawn: $\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Pairs are mixed, cards are lost.

**When does it fail?** Places are not independent.

**Do not mix it up with.** $D_3=2$, $D_4=9$.

**Small example.** Three letters, all wrong?

$\dfrac26=\dfrac13$.

**30-second question.** Exactly $n-1$ right?

<details><summary>Answer</summary>

Impossible.

</details>

</details>

📖 [Lesson 1: The world gets smaller](./00-learn.md#l1), [Lesson 13: Count with zeros and ones](./00-learn.md#l13) · ✏️ [M3](./02-solved-numericals.md#m3) [A7](./02-solved-numericals.md#a7) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="15-mean-by-parts"></a>
## 15. Mean by parts

![15. Mean by parts](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Count with $0$ and $1$: $X=X_1+X_2+\ldots$, $E(X_i)=P(\text{part }i)$. Dependence does not matter.
Waiting for a chance $p$: $\boxed{E=\frac1p}$ trials.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Mean number of things.

**When does it fail?** No independence needed.

**Do not mix it up with.** One $0$–$1$ count for each thing.

**Small example.** $10$ letters: mean right ones?

$10\cdot\dfrac1{10}=1$.

**30-second question.** Mean of a $0$–$1$ count?

<details><summary>Answer</summary>

Its probability.

</details>

</details>

📖 [Lesson 13: Count with zeros and ones](./00-learn.md#l13) · ✏️ [A7](./02-solved-numericals.md#a7) [A10](./02-solved-numericals.md#a10)

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Given that | [B1](./02-solved-numericals.md#b1--both-ways), [B2](./02-solved-numericals.md#b2--two-children), [B3](./02-solved-numericals.md#b3--red-and-black-die), [P1](./03-practice.md#p1--smaller-world), [P2](./03-practice.md#p2--rest) | [P16](./03-practice.md#p16--sum-and-one) | [A14](./02-solved-numericals.md#a14--three-numbers) |
| One after the other | [B4](./02-solved-numericals.md#b4--cards), [P3](./03-practice.md#p3--two-reds) | [P17](./03-practice.md#p17--good-pack) |  |
| Independent | [B5](./02-solved-numericals.md#b5--one-die), [B6](./02-solved-numericals.md#b6--find-p), [B7](./02-solved-numericals.md#b7--two-try), [P4](./03-practice.md#p4--independent), [P5](./03-practice.md#p5--neither) | [M8](./02-solved-numericals.md#m8--two-unknowns), [M13](./02-solved-numericals.md#m13--three-independent), [M14](./02-solved-numericals.md#m14--pairs-only), [P18](./03-practice.md#p18--both), [P19](./03-practice.md#p19--three-shots) | [A1](./02-solved-numericals.md#a1--four-solvers), [A13](./02-solved-numericals.md#a13--true) |
| All ways | [B8](./02-solved-numericals.md#b8--two-bags), [P6](./03-practice.md#p6--two-ways) | [M9](./02-solved-numericals.md#m9--two-more), [P20](./03-practice.md#p20--two-boxes) |  |
| Bayes | [B9](./02-solved-numericals.md#b9--three-machines), [P7](./03-practice.md#p7--back), [P8](./03-practice.md#p8--which-factory) | [M1](./02-solved-numericals.md#m1--rare-disease), [M2](./02-solved-numericals.md#m2--the-truth), [M3](./02-solved-numericals.md#m3--lost-card), [P21](./03-practice.md#p21--three-coins-in-a-box), [P22](./03-practice.md#p22--drivers), [P23](./03-practice.md#p23--know-or-guess) |  |
| Random variable | [B10](./02-solved-numericals.md#b10--find-k), [B11](./02-solved-numericals.md#b11--three-coins), [P9](./03-practice.md#p9--missing-value) | [P24](./03-practice.md#p24--difference) |  |
| Mean | [P10](./03-practice.md#p10--fair-game), [P11](./03-practice.md#p11--shift) | [M7](./02-solved-numericals.md#m7--the-larger-one), [P25](./03-practice.md#p25--two-balls) |  |
| Variance | [B12](./02-solved-numericals.md#b12--one-die-again), [P12](./03-practice.md#p12--stretch) | [M12](./02-solved-numericals.md#m12--squares), [P26](./03-practice.md#p26--two-values), [P27](./03-practice.md#p27--two-dice) |  |
| Binomial | [B13](./02-solved-numericals.md#b13--six-throws), [B14](./02-solved-numericals.md#b14--back-to-n-and-p), [B15](./02-solved-numericals.md#b15--at-least-one-six), [P13](./03-practice.md#p13--three-heads), [P14](./03-practice.md#p14--mean-and-spread), [P15](./03-practice.md#p15--one-question) | [M4](./02-solved-numericals.md#m4--how-often), [M6](./02-solved-numericals.md#m6--hits), [M10](./02-solved-numericals.md#m10--most-likely), [M11](./02-solved-numericals.md#m11--bulbs), [M15](./02-solved-numericals.md#m15--given-one-head), [P28](./03-practice.md#p28--equal-neighbours), [P29](./03-practice.md#p29--possible), [P30](./03-practice.md#p30--odd-number) |  |
| Endless turns |  | [M5](./02-solved-numericals.md#m5--in-turn) | [A12](./02-solved-numericals.md#a12--six-before-seven), [P31](./03-practice.md#p31--three-players), [P32](./03-practice.md#p32--second-one) |
| Step by step |  |  | [A3](./02-solved-numericals.md#a3--three-friends), [A4](./02-solved-numericals.md#a4--no-two-heads), [A11](./02-solved-numericals.md#a11--waiting-for-a-pattern), [P33](./03-practice.md#p33--long-run), [P34](./03-practice.md#p34--weather) |
| Evidence again |  |  | [A2](./02-solved-numericals.md#a2--two-urns), [A8](./02-solved-numericals.md#a8--which-bag), [A15](./02-solved-numericals.md#a15--which-coin), [P35](./03-practice.md#p35--twice-positive), [P36](./03-practice.md#p36--two-witnesses) |
| Area |  |  | [A5](./02-solved-numericals.md#a5--meeting), [A6](./02-solved-numericals.md#a6--broken-stick), [P37](./03-practice.md#p37--point-in-a-circle), [P38](./03-practice.md#p38--sum-below), [P39](./03-practice.md#p39--real-roots) |
| Matching |  |  | [A7](./02-solved-numericals.md#a7--wrong-envelopes), [P40](./03-practice.md#p40--three-hats), [P41](./03-practice.md#p41--two-aces), [P42](./03-practice.md#p42--same-birthday) |
| Mean by parts |  |  | [A9](./02-solved-numericals.md#a9--two-matches), [A10](./02-solved-numericals.md#a10--different-faces), [P43](./03-practice.md#p43--waiting), [P44](./03-practice.md#p44--right-hats), [P45](./03-practice.md#p45--runs) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> $P(A\mid B)=\frac{P(AB)}{P(B)}$. Branch: multiply, ends: add. Bayes: this branch by all branches. Independent: $P(AB)=P(A)P(B)$; at least one: $1-$ none. $E=\sum xp$, $\mathrm{Var}=E(X^2)-E^2$. Binomial: $\binom nrp^rq^{n-r}$, $np$, $npq$. In turns: $\frac1{1+q}$. Means always add.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
