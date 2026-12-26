# Binomial Theorem — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Binomial Theorem: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Never multiply out. Either catch **one term** with $r$, or change the sum until it is a full row.

## How the exam asks

- 🟦 **JEE Main:** One term with $r$, a remainder, or one identity.
- 🟥 **JEE Advanced:** A sum of products that turns into one binomial. Cancel factorials first.

## Ideas beyond the school book

1. Sum of products: turn one factor around, then choose from two bags. → [JA1](./06-iit-jee.md#ja1) [JA6](./06-iit-jee.md#ja6) [JA8](./06-iit-jee.md#ja8)
2. Look at the first index: $r=0$ or $r=1$ changes the answer. → [JA1](./06-iit-jee.md#ja1)
3. Coefficient = number of ways to write the exponent. → [JA3](./06-iit-jee.md#ja3) [JA4](./06-iit-jee.md#ja4)
4. $\frac1{r+1}\binom nr$: one row down. → [JM8](./06-iit-jee.md#jm8) [JA7](./06-iit-jee.md#ja7)
5. $(2+\sqrt3)^8$: square three times. → [JM3](./06-iit-jee.md#jm3)
6. Hockey stick for the $x^2$ of many brackets. → [JA5](./06-iit-jee.md#ja5)
7. Strange numbers in the question cancel at the end. → [JA9](./06-iit-jee.md#ja9)

## Read the words, write the equations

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

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Catch the square | Exponent $\to r\to$ number with all factors. |
| [JM2](./06-iit-jee.md#jm2) | Whole numbers among the roots | From $0$ to $N$ in steps of $k$: $\frac Nk+1$. |
| [JM3](./06-iit-jee.md#jm3) | Only the rational part | $(a+\sqrt b)^n$: square again and again. |
| [JM4](./06-iit-jee.md#jm4) | Two middles are equal | Ratio of binomials: cancel the factorials first. |
| [JM5](./06-iit-jee.md#jm5) | The last two digits | Last digits: write the base as (round number) $\pm1$. |
| [JM6](./06-iit-jee.md#jm6) | A remainder with 23 | Look for small rests such as $1$, $-1$, $2$, $3$. |
| [JM7](./06-iit-jee.md#jm7) | Pascal three times | Factors from the Pascal triangle: multiply by $(1+x)^k$. |
| [JM8](./06-iit-jee.md#jm8) | Half of a row, divided | Denominator $r+1$: go one row down. |
| [JM9](./06-iit-jee.md#jm9) | Two brackets, two hints | Collect to $(p-q)^2$ and $p+q$. |
| [JM10](./06-iit-jee.md#jm10) | Three in equal steps | Term number minus one is $r$. |
| [JA1](./06-iit-jee.md#ja1) | Three expansions together | Look at the first index of a sum. |
| [JA2](./06-iit-jee.md#ja2) | Ratio of three neighbours | Neighbours: $\frac{N-r+1}r$. |
| [JA3](./06-iit-jee.md#ja3) | Eleven from three brackets | Start with the variable that has the fewest choices. |
| [JA4](./06-iit-jee.md#ja4) | Nine as a sum of different numbers | Coefficient = number of ways to write a sum. |
| [JA5](./06-iit-jee.md#ja5) | A hockey stick with a last step | $\binom{50}3=\frac{48}3\binom{50}2$: take a common factor. |
| [JA6](./06-iit-jee.md#ja6) | Squares with a weight | Weight $r$: one row up. Product: two bags. |
| [JA7](./06-iit-jee.md#ja7) | A determinant that is zero | Learn the four standard sums: $1$, $k$, $k^2$, $\frac1{k+1}$. |
| [JA8](./06-iit-jee.md#ja8) | A monster that becomes 2 to the m+n | Factorials: write, cancel, recognise. |
| [JA9](./06-iit-jee.md#ja9) | Two coefficients agree | Strange numbers ($\frac{70}{27}$) cancel at the end. |
| [JA10](./06-iit-jee.md#ja10) | The mountain has a top | Largest term: ratio $\ge1$, take the last integer. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Forgetting the factor $2^4$. |
| [JM2](./06-iit-jee.md#jm2) | Forgetting $r=0$: $127$, option (A). |
| [JM3](./06-iit-jee.md#jm3) | Adding $\binom8r2^{8-r}3^{r/2}$ is also possible, but longer. |
| [JM4](./06-iit-jee.md#jm4) | Calculating the huge numbers. |
| [JM5](./06-iit-jee.md#jm5) | Taking $+1$: the exponent is odd. |
| [JM6](./06-iit-jee.md#jm6) | Calculating the power itself. |
| [JM7](./06-iit-jee.md#jm7) | Taking only one Pascal step: $31$. |
| [JM8](./06-iit-jee.md#jm8) | Taking the full row: $2^{101}$, option (A). |
| [JM9](./06-iit-jee.md#jm9) | Forgetting the mixed term. |
| [JM10](./06-iit-jee.md#jm10) | Taking $r=5,6,7$ for the terms $5,6,7$. |
| [JA1](./06-iit-jee.md#ja1) | Overlooking that the sum starts at $1$. |
| [JA2](./06-iit-jee.md#ja2) | Answering $11$: the exponent is $n+5$. |
| [JA3](./06-iit-jee.md#ja3) | Missing one of the four solutions. |
| [JA4](./06-iit-jee.md#ja4) | Counting $3+3+3$ or $4+4+1$: parts must differ. |
| [JA5](./06-iit-jee.md#ja5) | Leaving out the last bracket in the hockey stick. |
| [JA6](./06-iit-jee.md#ja6) | Using $\binom{20}{10}$ without the weight. |
| [JA7](./06-iit-jee.md#ja7) | Writing $k^2$ as $n^2$. |
| [JA8](./06-iit-jee.md#ja8) | Testing with small numbers only is allowed as a check, not as a proof. But it finds the wrong option quickly. |
| [JA9](./06-iit-jee.md#ja9) | A minus sign in the second: $r=4$ is even, so it is plus. |
| [JA10](./06-iit-jee.md#ja10) | Answering $7$ by rounding. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
