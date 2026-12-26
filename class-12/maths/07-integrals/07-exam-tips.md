# Integrals — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Integrals: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Before you integrate: **look at the limits**. In most questions they tell you the trick.

## How the exam asks

- 🟦 **JEE Main:** Mirror, odd and even, steps, moving limits, one clever substitution.
- 🟥 **JEE Advanced:** Unknown functions, symmetric partners, areas instead of formulas.

## Ideas beyond the school book

1. Symmetric partner on limits with sum $\frac\pi2$: $\sin^2x$ becomes $\frac12$. → [JA3](./06-iit-jee.md#ja3) [JA8](./06-iit-jee.md#ja8)
2. Mirror sum constant: value in the middle times length. → [JA10](./06-iit-jee.md#ja10) [JM3](./06-iit-jee.md#jm3)
3. $\int f+\int f^{-1}$: rectangles. → [JA6](./06-iit-jee.md#ja6)
4. Rising staircase: add the lengths "at least $k$". → [JA5](./06-iit-jee.md#ja5)
5. Unknown $f$: test the result with $f=1$. → [JM7](./06-iit-jee.md#jm7)
6. Integral zero: the function has a zero. → [JA4](./06-iit-jee.md#ja4)
7. Limits $\frac1a$ and $a$: $x\to\frac1x$. → [JA9](./06-iit-jee.md#ja9) [JM1](./06-iit-jee.md#jm1)

## Read the words, write the equations

| The question says | You write |
|---|---|
| limits $a$ and $b$, two similar terms | mirror $x\to a+b-x$ |
| limits $-a$ and $a$ | odd part $0$, even part double |
| limits $\frac1a$ and $a$, or $0$ and $\infty$ | $x\to\frac1x$ |
| $[\ldots]$ | cut at the integers |
| moving limit | differentiate; put in the lower limit for a start value |
| $e^x(\ldots)$ | $F+F^\prime$ |
| function and inverse | big rectangle minus small one |
| $\sqrt{bx-x^2}$ | half circle |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | A logarithm over infinity | $\int_0^\infty$ with $x^2$ and a logarithm: $t\to\frac1t$. |
| [JM2](./06-iit-jee.md#jm2) | First find the function | Function of an expression: rename first. |
| [JM3](./06-iit-jee.md#jm3) | Half the length | Mirror sum is $a+b$ of the limits. |
| [JM4](./06-iit-jee.md#jm4) | Odd part thrown away | Symmetric limits: odd part first. |
| [JM5](./06-iit-jee.md#jm5) | Fourth roots | Top degree not smaller: divide first. |
| [JM6](./06-iit-jee.md#jm6) | e to the x and a function with its slope | $e^x$ times a long bracket: $F+F^\prime$. |
| [JM7](./06-iit-jee.md#jm7) | Two integrals of an unknown function | Unknown function: test the result with $f=1$. |
| [JM8](./06-iit-jee.md#jm8) | Steps that end early | After $x=1$ the bracket is $0$. |
| [JM9](./06-iit-jee.md#jm9) | By parts twice | $x^nF^{(n)}$ under the integral: by parts, step by step. |
| [JM10](./06-iit-jee.md#jm10) | Differentiate the equation | Put the lower limit in for $x$: the integral vanishes. |
| [JA1](./06-iit-jee.md#ja1) | Estimate or calculate | Inequality with an integral: compare the functions. |
| [JA2](./06-iit-jee.md#ja2) | Two unknown integrals cancel | Unknown integral twice with opposite signs: do not calculate it. |
| [JA3](./06-iit-jee.md#ja3) | A symmetric partner for sine squared | $\sin^2$ on limits with sum $\frac\pi2$: $\frac12$. |
| [JA4](./06-iit-jee.md#ja4) | Mean values without the function | Unknown function: mean value and small $x$ are your tools. |
| [JA5](./06-iit-jee.md#ja5) | Staircase of a root | "At least" lengths: no subtraction of neighbours needed. |
| [JA6](./06-iit-jee.md#ja6) | A function and its way back | Two strange integrals with fitting limits: inverse functions. |
| [JA7](./06-iit-jee.md#ja7) | A zigzag line | Heavy formula: calculate three values and draw. |
| [JA8](./06-iit-jee.md#ja8) | Sine squared under a half circle | Root of a quadratic: think of a circle. |
| [JA9](./06-iit-jee.md#ja9) | Turn x over | Coefficients symmetric and limits $\frac1a,a$: turn over. |
| [JA10](./06-iit-jee.md#ja10) | Three to the x | Quick value: middle times length for such pairs. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Trying by parts: it goes round in circles. |
| [JM2](./06-iit-jee.md#jm2) | Integrating $x^4+5x^2+2$ directly. |
| [JM3](./06-iit-jee.md#jm3) | Taking $\frac\pi2-x$: the limits do not fit. |
| [JM4](./06-iit-jee.md#jm4) | Forgetting to shift the limits: $u=x+\frac\pi6$. |
| [JM5](./06-iit-jee.md#jm5) | Forgetting the constant $-6$. |
| [JM6](./06-iit-jee.md#jm6) | Integrating three terms one by one. |
| [JM7](./06-iit-jee.md#jm7) | Forgetting the factor $\frac12$ from $dx$. |
| [JM8](./06-iit-jee.md#jm8) | Being afraid of the limit $e^3$. |
| [JM9](./06-iit-jee.md#jm9) | Using $F(2)=1$ instead of $2$. |
| [JM10](./06-iit-jee.md#jm10) | Forgetting the start value that is hidden in the equation. |
| [JA1](./06-iit-jee.md#ja1) | (C): not seeing that $\frac13$ is already too small. |
| [JA2](./06-iit-jee.md#ja2) | Sign of the border: $f(\pi)\cos\pi=+6$. |
| [JA3](./06-iit-jee.md#ja3) | Splitting the bars and integrating by parts. |
| [JA4](./06-iit-jee.md#ja4) | (D): copying the sign from (C). |
| [JA5](./06-iit-jee.md#ja5) | Using the values $1,2,3$ with wrong pieces. |
| [JA6](./06-iit-jee.md#ja6) | Trying to integrate $\log_2(x^3+1)$. |
| [JA7](./06-iit-jee.md#ja7) | Counting $x=1$: it does not belong to $(1,8]$. |
| [JA8](./06-iit-jee.md#ja8) | Substituting $x=\frac\pi4+\frac\pi4\sin t$: right, but not needed. |
| [JA9](./06-iit-jee.md#ja9) | By parts: the arctangent stays. |
| [JA10](./06-iit-jee.md#ja10) | Substituting $t=3^x$: right, but long. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
