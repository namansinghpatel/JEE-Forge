# Matrices — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Matrices: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Before you multiply: **trace, determinant, $A-I$**. These three tell you nearly always which short way is open.

## How the exam asks

- 🟦 **JEE Main:** High powers, own equation, counting matrices, one element from products.
- 🟥 **JEE Advanced:** Statements about $M$ with adjoint, stretch numbers, orthogonal matrices.

## Ideas beyond the school book

1. Trace $2$ and determinant $1$: $M^n=I+n(M-I)$. → [JA3](./06-iit-jee.md#ja3) [JA9](./06-iit-jee.md#ja9)
2. Trace and determinant play sum and product of two numbers. → [JA2](./06-iit-jee.md#ja2)
3. $QR=RP$: read it column by column. → [JA7](./06-iit-jee.md#ja7)
4. "Always true": try a diagonal matrix with $1,-1,-1$. → [JA1](./06-iit-jee.md#ja1)
5. Check a high power with its trace. → [JM7](./06-iit-jee.md#jm7) [JA3](./06-iit-jee.md#ja3)
6. Sum of coefficients: put $1$ for $A$. → [JM10](./06-iit-jee.md#jm10)
7. Zero not in the set: no skew symmetric matrix. → [JM9](./06-iit-jee.md#jm9)

## Read the words, write the equations

| The question says | You write |
|---|---|
| power $50$, $99$, $2022$ | $A=I+N$ with $N^2=O$: $I+nN$ |
| trace $t$, determinant $d$ | $A^2-tA+dI=O$ |
| $A^2=A$ | $(I+A)^n=I+(2^n-1)A$ |
| trace of $A^TA$ | sum of all squares |
| $PAP^T$ with $P^TP=I$ | powers go to the middle |
| nonzero $X$ with $MX=kX$ | $\det(M-kI)=0$ |
| row sums all zero | determinant $0$ |
| from $I$ by row steps | determinant not $0$ |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Ninety-nine times | Triangular with ones: $I+N$. |
| [JM2](./06-iit-jee.md#jm2) | Trace four, determinant three | Quadratic equation of a $2\times2$ matrix: think trace and determinant. |
| [JM3](./06-iit-jee.md#jm3) | Pull out the power | $\lvert kA\rvert=k^n\lvert A\rvert$. |
| [JM4](./06-iit-jee.md#jm4) | Hundred, then again hundred | Trace $0$ and determinant $0$: the square is zero. |
| [JM5](./06-iit-jee.md#jm5) | Five as a sum of squares | Trace of $A^TA$: all squares added. |
| [JM6](./06-iit-jee.md#jm6) | What does A do to the axes? | One element asked: use only its row. |
| [JM7](./06-iit-jee.md#jm7) | A matrix that is its own square | $A^2=A$: $(I+A)^n=I+(2^n-1)A$. |
| [JM8](./06-iit-jee.md#jm8) | Turn, power, turn back | $P\ldots P^T$: look for $P^TP$ inside. |
| [JM9](./06-iit-jee.md#jm9) | Three kinds of matrices | Read the set first. A missing $0$ is a hint. |
| [JM10](./06-iit-jee.md#jm10) | Down with the powers | Known equation: high powers fall down. |
| [JA1](./06-iit-jee.md#ja1) | Adjoint of the adjoint | "Always" can be broken with one diagonal matrix. |
| [JA2](./06-iit-jee.md#ja2) | Trace of the cube | Trace and determinant play the roles of sum and product. |
| [JA3](./06-iit-jee.md#ja3) | Two thousand and twenty-two | Check a power with trace or determinant. |
| [JA4](./06-iit-jee.md#ja4) | Built by a rule | Words about columns $X$: translate into a determinant. |
| [JA5](./06-iit-jee.md#ja5) | Sums that are zero | Row sums zero: the columns depend on each other. |
| [JA6](./06-iit-jee.md#ja6) | Integers at right angles | Commuting with a diagonal matrix: blocks. |
| [JA7](./06-iit-jee.md#ja7) | Q becomes diagonal | A diagonal partner: use only its numbers. |
| [JA8](./06-iit-jee.md#ja8) | Which one comes from I? | Row steps never make a determinant zero. |
| [JA9](./06-iit-jee.md#ja9) | Power and sum of powers | $I+N$ again: power and sum are both easy. |
| [JA10](./06-iit-jee.md#ja10) | Matrices move the upper half plane | Trace $1$, determinant $1$: period $6$. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Forgetting $\binom{99}2N^2$: the answer would be $2$. |
| [JM2](./06-iit-jee.md#jm2) | Counting $b=c=0$ twice: $20$ is option (A). |
| [JM3](./06-iit-jee.md#jm3) | Writing $\lvert4A\rvert=4\lvert A\rvert$: the $4$ comes out once per row. |
| [JM4](./06-iit-jee.md#jm4) | Calculating $A^2,A^3,\ldots$ and guessing. |
| [JM5](./06-iit-jee.md#jm5) | Forgetting the signs. |
| [JM6](./06-iit-jee.md#jm6) | Calculating all nine elements: three times the work. |
| [JM7](./06-iit-jee.md#jm7) | Writing $256A$ and forgetting that $\binom80$ belongs to $I$. |
| [JM8](./06-iit-jee.md#jm8) | Trying to find $\theta$. |
| [JM9](./06-iit-jee.md#jm9) | Not seeing that $0\notin S$. |
| [JM10](./06-iit-jee.md#jm10) | Forgetting to replace the new $A^3$. |
| [JA1](./06-iit-jee.md#ja1) | (A): from $M^2=I$ does not follow $M=I$. |
| [JA2](./06-iit-jee.md#ja2) | Taking $1$ as the trace of $I$. |
| [JA3](./06-iit-jee.md#ja3) | Adding $1$ in all places. $I$ has ones only on the diagonal. |
| [JA4](./06-iit-jee.md#ja4) | Reading "$i$ divisible by $j+1$": then the matrix is another one. |
| [JA5](./06-iit-jee.md#ja5) | R: from $\det M=0$ alone "no solution" is also possible. You must show one solution. |
| [JA6](./06-iit-jee.md#ja6) | Forgetting $q_{33}=-1$: only $8$, option (B). |
| [JA7](./06-iit-jee.md#ja7) | (D): the sign of $yz$. |
| [JA8](./06-iit-jee.md#ja8) | Trying to do the row steps for all four. |
| [JA9](./06-iit-jee.md#ja9) | (B): $378=27\cdot14$ is close. The sum gives $26+351=377$. |
| [JA10](./06-iit-jee.md#ja10) | (C): testing only $m=8$. The next one is $14$. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
