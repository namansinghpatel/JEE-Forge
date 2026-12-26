# Statistics and Probability — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Statistics and Probability: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** In statistics go back to **sums**, in probability to **counting**. The formulas then need no thinking.

## How the exam asks

- 🟦 **JEE Main:** Repair a sum, combine two sets, count good cases.
- 🟥 **JEE Advanced:** Small tables, trees with several stages, points on a grid.

## Ideas beyond the school book

1. Several stages: a tree. Cut the paths that do not fit the given fact. → [JA1](./06-iit-jee.md#ja1)
2. Maximum and minimum: ask for all three numbers. → [JA2](./06-iit-jee.md#ja2) [JA3](./06-iit-jee.md#ja3)
3. Lattice points: list them. Even distance gives an integer area. → [JA5](./06-iit-jee.md#ja5)
4. Friendships are edges: count them once. → [JA8](./06-iit-jee.md#ja8)
5. The mean deviation is smallest about the median. → [JA6](./06-iit-jee.md#ja6) [JA9](./06-iit-jee.md#ja9)
6. AP of three: choose two ends of equal parity. → [JM7](./06-iit-jee.md#jm7)
7. Points at some time: sum over different numbers of throws. → [JM9](./06-iit-jee.md#jm9)

## Read the words, write the equations

| The question says | You write |
|---|---|
| mean and variance given | $\sum x$ and $\sum x^2$ |
| same number added | $\sigma$ stays |
| equal steps $d$ | $\sigma^2=d^2\frac{n^2-1}{12}$ |
| maximum at least, minimum at most | $1-P(\text{all}\ldots)$ |
| or | plus, plus, minus both |
| given that | new total |
| in turn, until | first round, then again |
| median with one value | count how many are below |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Two sets become one | Combine: always over $\sum x$ and $\sum x^2$. |
| [JM2](./06-iit-jee.md#jm2) | Two shifted sums | Mean equals the shift: the sum is $n\sigma^2$. |
| [JM3](./06-iit-jee.md#jm3) | A thousand equal steps | Mean deviation of $1$ to $n$: about $\frac n4$. |
| [JM4](./06-iit-jee.md#jm4) | A copying mistake | Repair $\sum x$ and $\sum x^2$, then start again. |
| [JM5](./06-iit-jee.md#jm5) | Add the place number | Different numbers added: calculate again. |
| [JM6](./06-iit-jee.md#jm6) | Variance of equal steps | AP: $\sigma^2=d^2\frac{n^2-1}{12}$. |
| [JM7](./06-iit-jee.md#jm7) | Three dates in a row of equal steps | Three in AP: choose two ends of equal parity. |
| [JM8](./06-iit-jee.md#jm8) | Who throws first? | Game without end: first round, then again. |
| [JM9](./06-iit-jee.md#jm9) | Exactly thirty points | Rule: $p_n=\frac12p_{n-1}+\frac12p_{n-2}$ gives the same. |
| [JM10](./06-iit-jee.md#jm10) | Two squares without a common side | Neighbours on a board: count edges. |
| [JA1](./06-iit-jee.md#ja1) | Three boxes of numbers | Several stages: write a tree, cut the paths that do not fit. |
| [JA2](./06-iit-jee.md#ja2) | The largest of three | Maximum: think of all. |
| [JA3](./06-iit-jee.md#ja3) | The smallest of three | Minimum: also think of all. |
| [JA4](./06-iit-jee.md#ja4) | Multiples of three or seven | Multiples up to $N$: round down. |
| [JA5](./06-iit-jee.md#ja5) | Integer area | Lattice points: list them, it is short. |
| [JA6](./06-iit-jee.md#ja6) | Mean, median and two deviations | About the median the mean deviation is smallest. |
| [JA7](./06-iit-jee.md#ja7) | Friends on a grid | $n$ squares: $n+1$ points. |
| [JA8](./06-iit-jee.md#ja8) | Are the two friends? | Same way of counting above and below. |
| [JA9](./06-iit-jee.md#ja9) | A table with two unknowns | Median with a single value: count the values below it. |
| [JA10](./06-iit-jee.md#ja10) | Two more observations | Sum and sum of squares known: $(u-v)^2=2(u^2+v^2)-(u+v)^2$. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Answering $5.8$. |
| [JM2](./06-iit-jee.md#jm2) | Answering $9$. |
| [JM3](./06-iit-jee.md#jm3) | Answering $k=2$. |
| [JM4](./06-iit-jee.md#jm4) | Changing only the mean. |
| [JM5](./06-iit-jee.md#jm5) | Thinking that adding does not change the variance: only the **same** number for all. |
| [JM6](./06-iit-jee.md#jm6) | $n=24$. |
| [JM7](./06-iit-jee.md#jm7) | Counting for each step $d$: also right, longer. |
| [JM8](./06-iit-jee.md#jm8) | Taking $\frac{p}{p+q}=\frac49$: this forgets who begins. |
| [JM9](./06-iit-jee.md#jm9) | Fixing the number of throws. |
| [JM10](./06-iit-jee.md#jm10) | Adding corners that touch: only sides count. |
| [JA1](./06-iit-jee.md#ja1) | Forgetting that $G_2$ has $4$ or $5$ elements. |
| [JA2](./06-iit-jee.md#ja2) | Adding the cases one, two, three large numbers: right, longer. |
| [JA3](./06-iit-jee.md#ja3) | Counting $59$ numbers above $40$. |
| [JA4](./06-iit-jee.md#ja4) | Rounding up. |
| [JA5](./06-iit-jee.md#ja5) | Taking three points on one line: area $0$ is not positive. |
| [JA6](./06-iit-jee.md#ja6) | Median of the unsorted table. |
| [JA7](./06-iit-jee.md#ja7) | Taking $36$ points: the grid has $7$ points on each side. |
| [JA8](./06-iit-jee.md#ja8) | Using ordered pairs only above or only below. |
| [JA9](./06-iit-jee.md#ja9) | Mixing Q and R: (B) is this trap. |
| [JA10](./06-iit-jee.md#ja10) | Exchanging the two: $46$. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
