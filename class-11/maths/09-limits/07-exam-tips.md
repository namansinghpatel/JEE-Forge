# Limits and Derivatives — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Limits and Derivatives: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** First ask: **which power of $x$ is below?** Expand everything exactly that far, not further.

## How the exam asks

- 🟦 **JEE Main:** One expansion, or $1^\infty$. Unknown numbers from a finite limit.
- 🟥 **JEE Advanced:** A mask first: sum formulas, a sum of $n$ terms, a log race. Then a short expansion.

## Ideas beyond the school book

1. $n$ fractions and an $n$ in front: give each fraction a $1$. → [JA6](./06-iit-jee.md#ja6)
2. $f^g$ minus its limit: take the logarithm and one more term. → [JA2](./06-iit-jee.md#ja2)
3. Border case: the logarithm decides only when the power is $0$. → [JA8](./06-iit-jee.md#ja8)
4. Expand under the integral. → [JA9](./06-iit-jee.md#ja9)
5. Coefficients that all go to $0$: only their ratio counts. → [JM4](./06-iit-jee.md#jm4)
6. A factor inside a log is only a constant. → [JA4](./06-iit-jee.md#ja4)
7. Use the equation of $x_0$, not its value. → [JA10](./06-iit-jee.md#ja10)

## Read the words, write the equations

| The question says | You write |
|---|---|
| finite, nonzero limit | same order above and below |
| unknown $a,b$ | one equation for each power that must vanish |
| base $\to1$, exponent $\to\infty$ | $e^{\lim g(f-1)}$ |
| only products | replace by first terms |
| sums that cancel | one more term |
| $x\to\infty$ with $\ln x$ | power of $x$ first, log only at $0$ |
| $n$ terms, $n\to\infty$ | Riemann sum |
| limit at $a$ | $u=x-a$ |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Both ends squeezed | First terms cancel: take the next. |
| [JM2](./06-iit-jee.md#jm2) | Find a, b and the limit | Denominator like $u^2$: numerator needs a double zero. |
| [JM3](./06-iit-jee.md#jm3) | Four orders must fit | Write one equation per power of $x$. |
| [JM4](./06-iit-jee.md#jm4) | Coefficients that go to zero together | $0:0$ in coefficients: only the ratio counts. |
| [JM5](./06-iit-jee.md#jm5) | Tangent over x, squared exponent | $1^\infty$ is not $1$. |
| [JM6](./06-iit-jee.md#jm6) | A large exponent at infinity | Same exponent above and below: one fraction. |
| [JM7](./06-iit-jee.md#jm7) | Four functions, four powers | Products: replace. Sums: be careful, terms may cancel. |
| [JM8](./06-iit-jee.md#jm8) | Two roots, one difference | Only the lowest order survives. |
| [JM9](./06-iit-jee.md#jm9) | Third order at one | Limit at $a$: first $u=x-a$. |
| [JM10](./06-iit-jee.md#jm10) | From a limit to a curve | Meets the axis: different zeros. |
| [JA1](./06-iit-jee.md#ja1) | Six times a sum | Know the order of the top, then force the bottom. |
| [JA2](./06-iit-jee.md#ja2) | Which power survives? | $f^g$ minus its limit: logarithm and one more term. |
| [JA3](./06-iit-jee.md#ja3) | Trigonometry before the limit | Trigonometric limit: first look for the common factor. |
| [JA4](./06-iit-jee.md#ja4) | Logs race against each other | Name the small quantity $u$. |
| [JA5](./06-iit-jee.md#ja5) | Cube roots and square roots | Look at the lowest power below. Expand only that far. |
| [JA6](./06-iit-jee.md#ja6) | A sum turns into an area | Growing number of terms: Riemann sum. |
| [JA7](./06-iit-jee.md#ja7) | A sine inside a sine | Exponent $\frac cx$: only first order counts. |
| [JA8](./06-iit-jee.md#ja8) | Power against logarithm | Border case: the second strongest decides. |
| [JA9](./06-iit-jee.md#ja9) | An integral below a limit | Integral from $0$ to small $x$: expand inside. |
| [JA10](./06-iit-jee.md#ja10) | A number nobody can write down | Unknown number with an equation: use the equation. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Setting $\sin x=x$ everywhere: $0$ below. |
| [JM2](./06-iit-jee.md#jm2) | Demanding only $P(2)=0$. |
| [JM3](./06-iit-jee.md#jm3) | Forgetting $(4x)^2=16x^2$. |
| [JM4](./06-iit-jee.md#jm4) | Saying: $0x^2+0x+0=0$, everything is a solution. |
| [JM5](./06-iit-jee.md#jm5) | Answering $1$ because the base goes to $1$. |
| [JM6](./06-iit-jee.md#jm6) | Forgetting the half in the exponent: $\frac2{3e}$. |
| [JM7](./06-iit-jee.md#jm7) | Forgetting to square the $3$ below. |
| [JM8](./06-iit-jee.md#jm8) | Losing the sign. |
| [JM9](./06-iit-jee.md#jm9) | Sign of $\sin(1-x)$. |
| [JM10](./06-iit-jee.md#jm10) | Counting the double zero twice. |
| [JA1](./06-iit-jee.md#ja1) | L’Hôpital three times: possible, slower. |
| [JA2](./06-iit-jee.md#ja2) | Thinking that the difference is $0$. |
| [JA3](./06-iit-jee.md#ja3) | L’Hôpital at once: two rounds with half angles. |
| [JA4](./06-iit-jee.md#ja4) | L’Hôpital with $\sqrt x$ and $e^{\sqrt x}$: long. |
| [JA5](./06-iit-jee.md#ja5) | Sign of the cube root: $-(1-\frac{x^3}3)$. |
| [JA6](./06-iit-jee.md#ja6) | Letting each fraction go to $-1$ and saying $n-n=0$. |
| [JA7](./06-iit-jee.md#ja7) | Taking $\cos x\approx1+x$. |
| [JA8](./06-iit-jee.md#ja8) | (D): forgetting the logarithm when the power is $0$. |
| [JA9](./06-iit-jee.md#ja9) | Integrating to a logarithm first: right, but longer. |
| [JA10](./06-iit-jee.md#ja10) | Calculating $x_0$ numerically. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
