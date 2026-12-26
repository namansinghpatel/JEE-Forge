# Probability — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Probability: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Read the condition twice. Most wrong options are the answer **without** the condition.

## How the exam asks

- 🟦 **JEE Main:** Looking back in a tree, two events, a small distribution, binomial.
- 🟥 **JEE Advanced:** Games until an end, limits for probabilities, mean and variance with letters.

## Ideas beyond the school book

1. Bayes with $100$ pieces is only counting. → [JA8](./06-iit-jee.md#ja8) [JM1](./06-iit-jee.md#jm1)
2. Until: waiting rolls cancel. → [JA1](./06-iit-jee.md#ja1) [JA5](./06-iit-jee.md#ja5)
3. Two equal players: half of "not equal". → [JA3](./06-iit-jee.md#ja3)
4. Lost card: think of the unseen cards. → [JM6](./06-iit-jee.md#jm6)
5. Two events: fill the four fields. → [JM8](./06-iit-jee.md#jm8) [JM7](./06-iit-jee.md#jm7)
6. Same share in both boxes: independent. → [JA9](./06-iit-jee.md#ja9)
7. $1+2r+3r^2+\ldots=\frac1{(1-r)^2}$ → [JM9](./06-iit-jee.md#jm9)

## Read the words, write the equations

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

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Late at the exam | Make whole numbers first: then only a ratio is left. |
| [JM2](./06-iit-jee.md#jm2) | Two letters on an envelope | Both towns are equally likely before: the halves cancel. |
| [JM3](./06-iit-jee.md#jm3) | What is in the bag? | Sum of binomials along a diagonal: one step down. |
| [JM4](./06-iit-jee.md#jm4) | At least seven | Rare cases: two terms are enough. |
| [JM5](./06-iit-jee.md#jm5) | One ball travels | Mean number of white balls over all balls gives the same. |
| [JM6](./06-iit-jee.md#jm6) | The lost card | Think of the unseen cards. |
| [JM7](./06-iit-jee.md#jm7) | Two conditional chances | Say it in words: not both, none. |
| [JM8](./06-iit-jee.md#jm8) | Given: A or not B | Four fields solve every question with two events. |
| [JM9](./06-iit-jee.md#jm9) | Infinitely many values | At least: opposite. |
| [JM10](./06-iit-jee.md#jm10) | Tail after head | Values $0$ and $1$: variance $p(1-p)$. |
| [JA1](./06-iit-jee.md#ja1) | Until something happens | "Until": only the results that end the game count. |
| [JA2](./06-iit-jee.md#ja2) | Limits for probabilities | Union has an upper limit, so "none" has a lower limit. |
| [JA3](./06-iit-jee.md#ja3) | A fair game | Two equal players: half of "not equal". |
| [JA4](./06-iit-jee.md#ja4) | Four boxes | First check: is the event already inside the condition? |
| [JA5](./06-iit-jee.md#ja5) | Two equal in a row | Alternating game: pairs give the ratio. |
| [JA6](./06-iit-jee.md#ja6) | Chances on a straight line | Distribution with letters: total $1$ is always the first equation. |
| [JA7](./06-iit-jee.md#ja7) | Nobody solves it | Work with "cannot": it splits cleanly. |
| [JA8](./06-iit-jee.md#ja8) | The third machine | Percent and Bayes: take $100$ pieces. |
| [JA9](./06-iit-jee.md#ja9) | Same share of red | Independent: same share in every part. |
| [JA10](./06-iit-jee.md#ja10) | Books on a shelf | Check the table: the ways must add up to all ways. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Answering $\frac2{25}$: this is "bus **and** late". |
| [JM2](./06-iit-jee.md#jm2) | Counting letters instead of pairs. |
| [JM3](./06-iit-jee.md#jm3) | Forgetting $k=0$ in the sum. |
| [JM4](./06-iit-jee.md#jm4) | Forgetting $\binom87$: the good bulb can come at any place. |
| [JM5](./06-iit-jee.md#jm5) | Leaving $17$ balls in bag A. |
| [JM6](./06-iit-jee.md#jm6) | Writing Bayes with binomials: right, but ten times as long. |
| [JM7](./06-iit-jee.md#jm7) | Mixing up $\bar A\cup\bar B$ and $\bar A\cap\bar B$. |
| [JM8](./06-iit-jee.md#jm8) | Dividing $P(B)=0.4$ by $0.8$: the part "only $B$" is not in the condition. |
| [JM9](./06-iit-jee.md#jm9) | Using the simple geometric sum $\frac1{1-r}$. |
| [JM10](./06-iit-jee.md#jm10) | Counting HTH twice because of TH. |
| [JA1](./06-iit-jee.md#ja1) | Calculating the long series with waiting rolls and primes. |
| [JA2](./06-iit-jee.md#ja2) | (D): the limit goes in the other direction. |
| [JA3](./06-iit-jee.md#ja3) | Forgetting the $6$ orders of win, lose, equal. |
| [JA4](./06-iit-jee.md#ja4) | Stopping at $\frac{15}{256}$. |
| [JA5](./06-iit-jee.md#ja5) | Forgetting the sequences that begin with T. |
| [JA6](./06-iit-jee.md#ja6) | Forgetting to subtract the squared mean. |
| [JA7](./06-iit-jee.md#ja7) | Assuming that the students are independent: the question does not say it. |
| [JA8](./06-iit-jee.md#ja8) | Dividing $6$ by $100$. |
| [JA9](./06-iit-jee.md#ja9) | (D): comparing red with red instead of red with green. |
| [JA10](./06-iit-jee.md#ja10) | Beginning with $m=0$: there are only $5$ physics books. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
