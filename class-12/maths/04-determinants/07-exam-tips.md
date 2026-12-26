# Determinants — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Determinants: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Expand last. First look: **equal rows, zeros, a mix of rows that is zero, symmetry**.

## How the exam asks

- 🟦 **JEE Main:** Systems with letters, adjoint rules, row steps, counting singular matrices.
- 🟥 **JEE Advanced:** Matrix algebra without numbers, given adjoint, counting with a short formula.

## Ideas beyond the school book

1. Rows in equal steps: $R_1-2R_2+R_3=0$, also on the right side. → [JA3](./06-iit-jee.md#ja3) [JM9](./06-iit-jee.md#jm9)
2. Bring the system to $kz=m$ and read all cases. → [JA8](./06-iit-jee.md#ja8)
3. Test matrix rules with plain numbers first. → [JA5](./06-iit-jee.md#ja5)
4. Maximum of a determinant: limit and example. → [JA1](./06-iit-jee.md#ja1)
5. $(a,b,c)$ in all rows plus $1$ on the diagonal: $1+a+b+c$. → [JM8](./06-iit-jee.md#jm8)
6. Frightening elements: look for skew symmetry. → [JA6](./06-iit-jee.md#ja6)
7. $ad=bc$: list products, square the number of ways. → [JM10](./06-iit-jee.md#jm10) [JA9](./06-iit-jee.md#ja9)

## Read the words, write the equations

| The question says | You write |
|---|---|
| unique solution | $\lvert A\rvert\ne0$ |
| no solution or infinitely many | $\lvert A\rvert=0$, then test the right side with the same mix |
| non-trivial solution | $\lvert A\rvert=0$ |
| $\mathrm{adj}(\mathrm{adj}\thinspace A)$, size $3$ | $\lvert A\rvert A$, determinant $\lvert A\rvert^4$ |
| factor $2^{i+j}$ | pull out by rows and by columns |
| skew symmetric, size $3$ | $\lvert A\rvert=0$ |
| polynomial of $A$ singular | factor, one factor has determinant $0$ |
| number of invertible matrices | all minus those with $ad=bc$ |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Powers of two everywhere | Power with $i+j$: rows and columns separately. |
| [JM2](./06-iit-jee.md#jm2) | Only the adjoint is given | $\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^2$ gives $\lvert A\rvert$ only up to the sign. |
| [JM3](./06-iit-jee.md#jm3) | When is zero not alone? | Expand along the column with the letters. |
| [JM4](./06-iit-jee.md#jm4) | A function hidden in a determinant | "For all $t$": an identity gives a formula. |
| [JM5](./06-iit-jee.md#jm5) | Four times the second row | First look for rows that are nearly multiples. |
| [JM6](./06-iit-jee.md#jm6) | A die decides | Pull out factors before you expand. |
| [JM7](./06-iit-jee.md#jm7) | Adjoint twice, trace once | Determinant: factor to the power $3$. Trace: factor once. |
| [JM8](./06-iit-jee.md#jm8) | Three rows, nearly equal | Equal rows plus $1$: $1+$ sum. |
| [JM9](./06-iit-jee.md#jm9) | Find the mix of three lines | $R_3+pR_2+qR_1=0$: solve with the first two columns. |
| [JM10](./06-iit-jee.md#jm10) | Singular matrices from four numbers | Two equal products: count ways, square, add. |
| [JA1](./06-iit-jee.md#ja1) | The largest determinant | Maximum: limit and example. |
| [JA2](./06-iit-jee.md#ja2) | Read the adjoint backwards | Adjoint given: start with $\lvert M\rvert$. |
| [JA3](./06-iit-jee.md#ja3) | Consistent means one plane | Numbers in equal steps: $R_1-2R_2+R_3=0$. |
| [JA4](./06-iit-jee.md#ja4) | P only swaps | First calculate the determinant of given matrices: often $0$. |
| [JA5](./06-iit-jee.md#ja5) | Algebra without numbers | Test a matrix rule first with numbers: what fails there, is wrong. |
| [JA6](./06-iit-jee.md#ja6) | A frightening determinant that is zero | Strange elements: look for symmetry before you calculate. |
| [JA7](./06-iit-jee.md#ja7) | A polynomial of a matrix | Polynomial of one matrix: factor like numbers. |
| [JA8](./06-iit-jee.md#ja8) | Three planes, four cases | Parameters: eliminate until one line is left. |
| [JA9](./06-iit-jee.md#ja9) | Primes and one zero | Primes in a counting question: products are unique. |
| [JA10](./06-iit-jee.md#ja10) | Zeros and ones | Differences of zeros and ones: count sums. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Pulling out only the rows: $\det P=16$. |
| [JM2](./06-iit-jee.md#jm2) | Dividing by $100$ instead of $10$. |
| [JM3](./06-iit-jee.md#jm3) | Dividing by $c$ and losing $c=0$: answer $2\pi$ is option (B). |
| [JM4](./06-iit-jee.md#jm4) | Sign of the middle term in the expansion. |
| [JM5](./06-iit-jee.md#jm5) | Starting with the full determinant: longer. |
| [JM6](./06-iit-jee.md#jm6) | Adding only the values: $18$. |
| [JM7](./06-iit-jee.md#jm7) | Writing $\lvert8A\rvert=8\lvert A\rvert$. |
| [JM8](./06-iit-jee.md#jm8) | Taking $m=2$. |
| [JM9](./06-iit-jee.md#jm9) | Testing only the determinant and forgetting the right side. |
| [JM10](./06-iit-jee.md#jm10) | Missing that $2\cdot9=3\cdot6$. |
| [JA1](./06-iit-jee.md#ja1) | Answering $6$ without an example. |
| [JA2](./06-iit-jee.md#ja2) | Forgetting the transpose: place $(1,2)$ of the adjoint is the cofactor of $m_{21}$. |
| [JA3](./06-iit-jee.md#ja3) | Forgetting the $-1$ in $\gamma-1$. |
| [JA4](./06-iit-jee.md#ja4) | (B): in general $\lvert X+Y\rvert\ne\lvert X\rvert+\lvert Y\rvert$. Here it is true only because everything is $0$. |
| [JA5](./06-iit-jee.md#ja5) | Exchanging $EF$ with $FE$. |
| [JA6](./06-iit-jee.md#ja6) | Trying to expand the second determinant. |
| [JA7](./06-iit-jee.md#ja7) | Calculating $A^5$. |
| [JA8](./06-iit-jee.md#ja8) | R could look like 4 or 5: but there $z\ne0$. |
| [JA9](./06-iit-jee.md#ja9) | Forgetting that $(b,c)$ can be $(a,d)$ or $(d,a)$. |
| [JA10](./06-iit-jee.md#ja10) | Sums: $0$ in one way, $1$ in two ways, $2$ in one way. Students take all as one. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
