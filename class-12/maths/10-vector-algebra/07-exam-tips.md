# Vector Algebra — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Vector Algebra: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** Stay with the arrows as long as you can. **Components come last**, and often they are not needed.

## How the exam asks

- 🟦 **JEE Main:** Unknown vector in a cross product, projections, lengths of sums.
- 🟥 **JEE Advanced:** Vector equations read without components, volumes, statements.

## Ideas beyond the school book

1. Two vectors of the same length: sum and difference are at right angles. → [JM2](./06-iit-jee.md#jm2) [JA4](./06-iit-jee.md#ja4)
2. $[\vec u\thinspace \vec v\thinspace \vec w]^2$ is the determinant of the dot products. → [JA3](./06-iit-jee.md#ja3)
3. Skew symmetric matrix times $\vec b$ is a cross product. → [JA5](./06-iit-jee.md#ja5)
4. Kill unwanted parts with a dot product. → [JA7](./06-iit-jee.md#ja7) [JM6](./06-iit-jee.md#jm6)
5. Both diagonals: subtract gives $4\thinspace \vec a\cdot\vec b$. → [JA10](./06-iit-jee.md#ja10)
6. $\sum\lvert AG\rvert^2=\frac13$ of the squared sides. → [JM10](./06-iit-jee.md#jm10)
7. $p^3+q^3+r^3=3pqr$: $p+q+r=0$ or all equal. → [JA9](./06-iit-jee.md#ja9)

## Read the words, write the equations

| The question says | You write |
|---|---|
| $\vec p\times\vec q=\vec0$ | $\vec q=\lambda\vec p$ |
| $\vec a\times\vec b=\vec a\times\vec c$ | factor: $\vec a\times(\vec b-\vec c)=\vec0$, never cancel |
| length of a sum | square it |
| $\lvert\vec a\times\vec b\rvert$, dot known | Lagrange |
| one coefficient asked | dot with a perpendicular vector |
| only dot products known, volume asked | determinant of dot products |
| in one plane | determinant $0$ |
| unit vectors with extreme sum | their sum is $\vec0$ |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Factor the cross product | Unknown vector in a cross product: write it with one unknown number. |
| [JM2](./06-iit-jee.md#jm2) | Two lengths, one angle | Same length: rhombus. |
| [JM3](./06-iit-jee.md#jm3) | Three unit vectors | Extreme value given: it fixes the picture. |
| [JM4](./06-iit-jee.md#jm4) | Parallel, but how long? | Never cancel in a cross product: factor. |
| [JM5](./06-iit-jee.md#jm5) | Lambda, then a projection | Test a cross product with one dot product. |
| [JM6](./06-iit-jee.md#jm6) | Unit vectors and their cross product | Dot with $\hat a$ kills $\hat a\times\hat b$. |
| [JM7](./06-iit-jee.md#jm7) | Same cross product | Length of a cross product, dot known: Lagrange. |
| [JM8](./06-iit-jee.md#jm8) | Pythagoras for areas | Right corner: areas add like squares of sides. |
| [JM9](./06-iit-jee.md#jm9) | Shadow as an arrow | Projection arrow: one number times $\vec a$. |
| [JM10](./06-iit-jee.md#jm10) | Medians without points | Quick test: equilateral with side $1$. Each $\lvert AG\rvert^2=\frac13$, the sum is $1=\frac33$. |
| [JA1](./06-iit-jee.md#ja1) | Close the triangle | Closed triangle: remove one arrow. |
| [JA2](./06-iit-jee.md#ja2) | Two shadows as long as the stick | Sum with bars: larger number. |
| [JA3](./06-iit-jee.md#ja3) | Volume from dot products | Only dot products known: this determinant. |
| [JA4](./06-iit-jee.md#ja4) | Right angle in disguise | Test given vectors first: equal length? right angle? |
| [JA5](./06-iit-jee.md#ja5) | A matrix that is a cross product | Skew symmetric $3\times3$ matrix: cross product. |
| [JA6](./06-iit-jee.md#ja6) | Two diagonals meet | Fractions with $5$ in the data: the ratio contains $5$. |
| [JA7](./06-iit-jee.md#ja7) | Only the third axis counts | Want one coefficient: kill the others. |
| [JA8](./06-iit-jee.md#ja8) | Three arrows like axes | Symmetric equations: add all, subtract two. |
| [JA9](./06-iit-jee.md#ja9) | A famous factorisation | New vectors as mixes: determinant of the coefficients. |
| [JA10](./06-iit-jee.md#ja10) | Diagonals tell everything | Two diagonals: squares, plus and minus. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Sign when exchanging $\vec a\times\vec b$. |
| [JM2](./06-iit-jee.md#jm2) | Taking each length at its maximum: $3\cdot12+4\cdot12=84$ is impossible. |
| [JM3](./06-iit-jee.md#jm3) | Taking $k=-1$: not positive. |
| [JM4](./06-iit-jee.md#jm4) | Cancelling $\vec a$: $\vec b=2\vec c$ would give the angle $0$. |
| [JM5](./06-iit-jee.md#jm5) | Sign of the middle component of the cross product. |
| [JM6](./06-iit-jee.md#jm6) | Carrying the term with $9$ along. |
| [JM7](./06-iit-jee.md#jm7) | Writing $\vec b=\vec c$. |
| [JM8](./06-iit-jee.md#jm8) | Adding the areas. |
| [JM9](./06-iit-jee.md#jm9) | Using the length of the projection where the arrow is needed. |
| [JM10](./06-iit-jee.md#jm10) | Calculating the points $A,B,C$ first. |
| [JA1](./06-iit-jee.md#ja1) | Sign: $\vec a$ and $\vec b$ run one after the other, not from one point. |
| [JA2](./06-iit-jee.md#ja2) | Forgetting the bars and getting only $a\ge b$. |
| [JA3](./06-iit-jee.md#ja3) | Choosing components for the vectors: possible, but long. |
| [JA4](./06-iit-jee.md#ja4) | Working with components all the time. |
| [JA5](./06-iit-jee.md#ja5) | Solving for $c_1,c_2,c_3$. |
| [JA6](./06-iit-jee.md#ja6) | Exchanging $5$ and $4$: the $5$ stands with the far point $R$. |
| [JA7](./06-iit-jee.md#ja7) | Solving three equations for $\alpha,\beta,\gamma$. |
| [JA8](./06-iit-jee.md#ja8) | Forgetting the condition $\vec u\cdot\vec w=0$. |
| [JA9](./06-iit-jee.md#ja9) | Calculating the nine components of $\vec X,\vec Y,\vec Z$. |
| [JA10](./06-iit-jee.md#ja10) | Taking the whole parallelogram: $3\sqrt3$. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
