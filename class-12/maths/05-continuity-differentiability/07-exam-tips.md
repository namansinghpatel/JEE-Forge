# Continuity and Differentiability — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Continuity and Differentiability: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Make a **list of suspicious points** first: joints, integers in brackets, zeros in bars. Then test each point only once.

## How the exam asks

- 🟦 **JEE Main:** Find the letter, count jumps and corners, join two pieces.
- 🟥 **JEE Advanced:** Products with an arbitrary function, wild functions, brackets repaired by zeros.

## Ideas beyond the school book

1. A zero factor repairs a jump; a double zero also repairs the slope. → [JA3](./06-iit-jee.md#ja3) [JA10](./06-iit-jee.md#ja10)
2. Zero factor and an unknown function: use the definition of the slope. → [JA1](./06-iit-jee.md#ja1) [JA8](./06-iit-jee.md#ja8)
3. Even function: smooth at $0$ only with slope $0$. → [JM4](./06-iit-jee.md#jm4)
4. A maximum needs no falling side: $x^2\sin\frac1x$. → [JA6](./06-iit-jee.md#ja6)
5. Zeros $\frac1{\sqrt n}$: count $n$ instead of $x$. → [JA5](./06-iit-jee.md#ja5)
6. Divide by $x$ and use the picture of $\frac{\sin x}x$. → [JA7](./06-iit-jee.md#ja7)
7. Limit exists is less than continuous. → [JA8](./06-iit-jee.md#ja8)

## Read the words, write the equations

| The question says | You write |
|---|---|
| continuous at the joint | left limit $=$ right limit $=$ value |
| differentiable at the joint | values **and** slopes agree |
| $[u]$ | jump where $u$ is an integer, if nothing is zero there |
| $\lvert u\rvert$ | corner where $u$ passes $0$, if nothing is zero there |
| $f(\lvert x\rvert)$, $\lvert f(x)\rvert$ | mirror the right side; turn up the lower part |
| $x\cdot f(x)$ at $0$ | slope is $\lim f$, the value $f(0)$ is not used |
| $x^2\sin\frac1x$ | slope $0$ at $0$, beside it wild |
| arbitrary function | look for a strange example |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Count the steps | Inside monotonic: only count integers. |
| [JM2](./06-iit-jee.md#jm2) | Bars and a fraction | Top even, bottom odd: the limit can only be $0$. |
| [JM3](./06-iit-jee.md#jm3) | Six points, one smaller function | Minimum of two: change at the crossing $x=\sqrt2$. |
| [JM4](./06-iit-jee.md#jm4) | A corner that is not there | Even function: test the slope at $0^+$. |
| [JM5](./06-iit-jee.md#jm5) | Bars inside and outside | Not continuous means also not differentiable. |
| [JM6](./06-iit-jee.md#jm6) | Join two pieces smoothly | The $17$ in the solution explains the $34$ in the question. |
| [JM7](./06-iit-jee.md#jm7) | Tangent of tangent | Difference of two similar functions: next term. |
| [JM8](./06-iit-jee.md#jm8) | Three pieces, three letters | Read what is asked: often a letter is not needed alone. |
| [JM9](./06-iit-jee.md#jm9) | Sine on the left, logarithm on the right | $\ln\frac{2+ax}{2+bx}$: divide by $2$ first. |
| [JM10](./06-iit-jee.md#jm10) | Smaller of two staircases | Pieces first, drawing second, counting third. |
| [JA1](./06-iit-jee.md#ja1) | A factor that is zero | Factor zero at the point: go back to the definition. |
| [JA2](./06-iit-jee.md#ja2) | The same picture twice | Composition with $x-[x]$: repeat one period. |
| [JA3](./06-iit-jee.md#ja3) | Which jumps are repaired? | Jump times zero: count how often the zero appears. |
| [JA4](./06-iit-jee.md#ja4) | One formula with four switches | Letters $0$ and $1$ are switches: go case by case. |
| [JA5](./06-iit-jee.md#ja5) | Zeros that crowd together | Wild zeros: count with $n$. |
| [JA6](./06-iit-jee.md#ja6) | A top without a slope to it | $x^2\sin\frac1x$: differentiable, but the slope is not continuous. |
| [JA7](./06-iit-jee.md#ja7) | Hills and valleys of sin x over x | Reduce to one well known function. |
| [JA8](./06-iit-jee.md#ja8) | x times anything | Compare (C) and (D): the whole question is this difference. |
| [JA9](./06-iit-jee.md#ja9) | Bars and a bracket together | Corner times a zero: smooth. |
| [JA10](./06-iit-jee.md#ja10) | Fifty-three cube roots | Jump times zero is no jump. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Counting the ends too. Here the ends are no integers. |
| [JM2](./06-iit-jee.md#jm2) | Only the right side: then $a$ stays open. |
| [JM3](./06-iit-jee.md#jm3) | Taking $x^2$ at $\sqrt3$. |
| [JM4](./06-iit-jee.md#jm4) | Seeing $\lvert x\rvert$ and saying at once "not differentiable". |
| [JM5](./06-iit-jee.md#jm5) | Forgetting that a jump also counts for "not differentiable". |
| [JM6](./06-iit-jee.md#jm6) | Using only the slope: one equation for two unknowns. |
| [JM7](./06-iit-jee.md#jm7) | Using L'Hôpital three times with these functions. |
| [JM8](./06-iit-jee.md#jm8) | Calculating $a=\ln3$: the question wants $e^a$. |
| [JM9](./06-iit-jee.md#jm9) | Forgetting the $2$ inside the logarithm: $\ln(1+\frac{k_1x}2)$. |
| [JM10](./06-iit-jee.md#jm10) | Forgetting the point $x=2$, where $[x]$ is already $2$. |
| [JA1](./06-iit-jee.md#ja1) | Using the product rule: it needs $g^\prime$, which may not exist. |
| [JA2](./06-iit-jee.md#ja2) | Forgetting that the jump counts in $d$ too. |
| [JA3](./06-iit-jee.md#ja3) | (D): $-\frac1{512}$ comes from the middle $u=\frac18$. The minimum is not in the middle. |
| [JA4](./06-iit-jee.md#ja4) | R: forgetting $g(0)=1$, so $h(0)=-1$. |
| [JA5](./06-iit-jee.md#ja5) | Mixing up which end of $x$ gives the large $n$. |
| [JA6](./06-iit-jee.md#ja6) | (B): thinking that a function must fall after its maximum. |
| [JA7](./06-iit-jee.md#ja7) | Differentiating the original fraction: long, and the counting stays difficult. |
| [JA8](./06-iit-jee.md#ja8) | (C): limit exists is not yet continuous. The value must fit too. |
| [JA9](./06-iit-jee.md#ja9) | Counting $0$ as a corner. |
| [JA10](./06-iit-jee.md#ja10) | Counting $27$ or $-27$: the ends do not belong to the interval. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
