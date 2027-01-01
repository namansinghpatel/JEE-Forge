# Matrices — Concepts

> **Class 12 · Maths · Chapter 3** — tables of numbers that can be added, multiplied and undone: order, types, the row times column rule, powers, transpose, symmetric parts, inverse and row operations, then the Cayley–Hamilton rule, special matrices and maps of the plane
> **Prerequisites:** linear equations, sums of products. For powers: the binomial theorem (Class 11, Ch 8), addition formulas (Class 11, Ch 3)
> **JEE weightage:** Very high together with Determinants: two questions in most JEE Main papers (powers, number of matrices, symmetric parts, inverse). In Advanced: large powers, trace of $AA^T$, statements about symmetric and skew matrices.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Table and order](#1-table-and-order)
2. [Types](#2-types)
3. [Equal, sum, multiple](#3-equal-sum-multiple)
4. [Row times column](#4-row-times-column)
5. [Strange laws](#5-strange-laws)
6. [Powers](#6-powers)
7. [Transpose](#7-transpose)
8. [Symmetric and skew](#8-symmetric-and-skew)
9. [Trace](#9-trace)
10. [Inverse](#10-inverse)
11. [Row operations](#11-row-operations)

**Advanced (JEE Main & Advanced depth):**

12. [Every matrix solves its own equation](#12-every-matrix-solves-its-own)
13. [Special matrices](#13-special-matrices)
14. [Large powers](#14-large-powers)
15. [Products of symmetric matrices](#15-products-of-symmetric-matric)
16. [Counting](#16-counting)
17. [Matrices move the plane](#17-matrices-move-the-plane)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Matrices concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "order", "how many elements" | rows × columns | [1](#1-table-and-order) |
| names: diagonal, scalar, unit, triangular | where are the zeros? | [2](#2-types) |
| two equal matrices, $X+Y$ and $X-Y$ | element by element | [3](#3-equal-sum-multiple) |
| a product | inner numbers equal; row times column | [4](#4-row-times-column) |
| "$(A+B)^2$", "$AB=O$" | keep the order: $AB\ne BA$ | [5](#5-strange-laws) |
| $A^{100}$, $A^{2026}$ | $A^2,A^3$: find the pattern or the cycle | [6](#6-powers) |
| $A^T$, $(AB)^T$ | turn over, order reversed: $B^TA^T$ | [7](#7-transpose) |
| symmetric, skew | transpose it: same or minus? | [8](#8-symmetric-and-skew) |
| trace, $\mathrm{tr}(AA^T)$ | diagonal; sum of all squares | [9](#9-trace) |
| inverse of $2\times2$, equations | swap, change signs, divide by $ad-bc$ | [10](#10-inverse) |
| "by row operations" | $(A\mid I)\to(I\mid A^{-1})$ | [11](#11-row-operations) |
| $A^2-tA+DI=O$ | $A^{-1}$ and high powers from it | [12](#12-every-matrix-solves-its-own) |
| $A^2=A$, $A^2=I$, $AA^T=I$, $N^3=O$ | use the property, do not calculate | [13](#13-special-matrices) |
| $(I+N)^n$, $PAP^T$ | binomial, sandwich | [14](#14-large-powers) |
| $A$, $B$ symmetric, kind of $AB$ | transpose and compare | [15](#15-products-of-symmetric-matric) |
| "how many matrices" | count the free places | [16](#16-counting) |
| turning, shearing | what happens to $(1,0)$ and $(0,1)$? | [17](#17-matrices-move-the-plane) |

</details>

---

<a id="1-table-and-order"></a>
## 1. Table and order

![1. Table and order](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A=[a_{ij}]_{m\times n}$: $m$ rows, $n$ columns, $mn$ elements. $a_{23}$: row $2$, column $3$.

With $k$ choices for each element: $k^{mn}$ matrices.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Size of a matrix.

**When does it fail?** $2\times6$ is not $6\times2$.

**Do not mix it up with.** First row, then column.

**Small example.** $7$ elements: orders?

$1\times7$, $7\times1$.

**30-second question.** $a_{21}$ stands where?

<details><summary>Answer</summary>

Row $2$, column $1$.

</details>

</details>

📖 [Lesson 1: A table with an address](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="2-types"></a>
## 2. Types

![2. Types](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Type | Sign |
|---|---|
| row, column | $1\times n$, $m\times1$ |
| square | $m=n$ |
| diagonal | $a_{ij}=0$ for $i\ne j$ |
| scalar | diagonal, all equal: $kI$ |
| unit $I$ | $k=1$ |
| upper triangular | $a_{ij}=0$ for $i\gt j$ |
| zero $O$ | all $0$, **any** order |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Names.

**When does it fail?** A diagonal matrix may have zeros on the diagonal.

**Do not mix it up with.** Scalar: $kI$. Unit: $I$.

**Small example.** Upper triangular?

Zeros below.

**30-second question.** Is $O$ diagonal (square)?

<details><summary>Answer</summary>

Yes.

</details>

</details>

📖 [Lesson 1: A table with an address](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="3-equal-sum-multiple"></a>
## 3. Equal, sum, multiple

![3. Equal, sum, multiple](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Equal: same order and every element equal. $A+B$: same order, element by element. $kA$: **every** element times $k$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Adding, multiples, equations between matrices.

**When does it fail?** Only same orders can be added.

**Do not mix it up with.** A number times a matrix: **every** element.

**Small example.** $2A=A+B$?

$A=B$.

**30-second question.** $X+Y$, $X-Y$ known?

<details><summary>Answer</summary>

Add, halve.

</details>

</details>

📖 [Lesson 1: A table with an address](./00-learn.md#l1) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="4-row-times-column"></a>
## 4. Row times column

![4. Row times column](./assets/cards/c4.webp)

🎬 **Moving picture.** Row runs along column: one element of the product after the other.

![Moving picture: mult](./assets/anim/mult.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{(AB)_{ij}=\sum_k a_{ik}b_{kj}}$$

$(m\times n)(n\times p)=m\times p$.

Row $i$ of the first, column $j$ of the second.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Product.

**When does it fail?** Not element times element.

**Do not mix it up with.** $(m\times n)(n\times p)=m\times p$.

**Small example.** $(1\ 2)\begin{pmatrix}3\cr4\end{pmatrix}$?

$11$.

**30-second question.** The other way round?

<details><summary>Answer</summary>

A $2\times2$ matrix.

</details>

</details>

📖 [Lesson 2: Row meets column](./00-learn.md#l2) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M12](./02-solved-numericals.md#m12) [M14](./02-solved-numericals.md#m14) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA7](./06-iit-jee.md#ja7) [JA10](./06-iit-jee.md#ja10)

---

<a id="5-strange-laws"></a>
## 5. Strange laws

![5. Strange laws](./assets/cards/c5.webp)

🎬 **Moving picture.** First turn, then mirror. Or first mirror, then turn. Two results.

![Moving picture: commute](./assets/anim/commute.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Holds | Does **not** hold |
|---|---|
| $(AB)C=A(BC)$ | $AB=BA$ |
| $A(B+C)=AB+AC$ | $AB=O\Rightarrow A=O$ or $B=O$ |
| $AI=IA=A$ | $AB=AC\Rightarrow B=C$ |

So $(A+B)^2=A^2+AB+BA+B^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Laws of numbers are used.

**When does it fail?** $AB=O$ does not give $A=O$ or $B=O$.

**Do not mix it up with.** $(A+B)^2=A^2+AB+BA+B^2$.

**Small example.** $(A+I)^2$?

$A^2+2A+I$: $I$ commutes.

**30-second question.** $AB=AC$: $B=C$?

<details><summary>Answer</summary>

Only if $A^{-1}$ exists.

</details>

</details>

📖 [Lesson 3: First socks, then shoes](./00-learn.md#l3) · ✏️ [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5)

---

<a id="6-powers"></a>
## 6. Powers

![6. Powers](./assets/cards/c6.webp)

🎬 **Moving picture.** The same push again and again: 1, 2, 3 times a.

![Moving picture: power](./assets/anim/power.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\begin{pmatrix}1&a\cr 0&1\end{pmatrix}^n=\begin{pmatrix}1&na\cr 0&1\end{pmatrix},\quad\begin{pmatrix}\cos\theta&-\sin\theta\cr \sin\theta&\cos\theta\end{pmatrix}^n=\begin{pmatrix}\cos{n\theta}&-\sin{n\theta}\cr \sin{n\theta}&\cos{n\theta}\end{pmatrix}}$$

Diagonal: each element to the power $n$. Else: find $A^2$, $A^3$ and look for a pattern.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- High powers.

**When does it fail?** Not the power of each element.

**Do not mix it up with.** Pattern (grows) or cycle (repeats).

**Small example.** $A^2=-I$: $A^4$?

$I$.

**30-second question.** Turning matrix, $n$ times?

<details><summary>Answer</summary>

Angle $n\theta$.

</details>

</details>

📖 [Lesson 4: Again and again](./00-learn.md#l4) · ✏️ [B8](./02-solved-numericals.md#b8) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A10](./02-solved-numericals.md#a10)

---

<a id="7-transpose"></a>
## 7. Transpose

![7. Transpose](./assets/cards/c7.webp)

🎬 **Moving picture.** The table turns over its diagonal.

![Moving picture: flip](./assets/anim/flip.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Rows become columns: $(A^T)_{ij}=a_{ji}$.

$$\boxed{(AB)^T=B^TA^T}$$

$(A^T)^T=A$, $(A+B)^T=A^T+B^T$, $(kA)^T=kA^T$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Transpose.

**When does it fail?** $(AB)^T\ne A^TB^T$.

**Do not mix it up with.** $(A+B)^T=A^T+B^T$.

**Small example.** Order of $A^T$, $A$ is $2\times5$?

$5\times2$.

**30-second question.** $(A^T)^T$?

<details><summary>Answer</summary>

$A$.

</details>

</details>

📖 [Lesson 5: Turn over](./00-learn.md#l5) · ✏️ [B9](./02-solved-numericals.md#b9) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM8](./06-iit-jee.md#jm8) [JA6](./06-iit-jee.md#ja6)

---

<a id="8-symmetric-and-skew"></a>
## 8. Symmetric and skew

![8. Symmetric and skew](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Symmetric | Skew |
|---|---|---|
| means | $A^T=A$ | $A^T=-A$ |
| diagonal | free | all $0$ |
| free elements | $\frac{n(n+1)}2$ | $\frac{n(n-1)}2$ |

$$\boxed{A=\tfrac12(A+A^T)+\tfrac12(A-A^T)}$$

$AA^T$, $A^TA$ are always symmetric.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Symmetric or skew.

**When does it fail?** Skew: the diagonal **must** be zero.

**Do not mix it up with.** $A=\dfrac12(A+A^T)+\dfrac12(A-A^T)$.

**Small example.** $\begin{pmatrix}0&3\cr-3&0\end{pmatrix}$?

Skew.

**30-second question.** Skew squared?

<details><summary>Answer</summary>

Symmetric.

</details>

</details>

📖 [Lesson 6: Mirror part and turning part](./00-learn.md#l6) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M6](./02-solved-numericals.md#m6) [M7](./02-solved-numericals.md#m7) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA5](./06-iit-jee.md#ja5)

---

<a id="9-trace"></a>
## 9. Trace

![9. Trace](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Sum of the diagonal. $\mathrm{tr}(AB)=\mathrm{tr}(BA)$, $\mathrm{tr}(A^T)=\mathrm{tr}A$, and
$$\boxed{\mathrm{tr}(AA^T)=\text{sum of the squares of all elements}}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "Sum of the diagonal".

**When does it fail?** $\mathrm{tr}(AB)\ne\mathrm{tr}A\cdot\mathrm{tr}B$.

**Do not mix it up with.** $\mathrm{tr}(AB)=\mathrm{tr}(BA)$.

**Small example.** $\mathrm{tr}(3I)$, $3\times3$?

$9$.

**30-second question.** $\mathrm{tr}(AA^T)=0$, real?

<details><summary>Answer</summary>

$A=O$.

</details>

</details>

📖 [Lesson 5: Turn over](./00-learn.md#l5) · ✏️ [B15](./02-solved-numericals.md#b15) [M15](./02-solved-numericals.md#m15) [A6](./02-solved-numericals.md#a6) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM8](./06-iit-jee.md#jm8) [JA6](./06-iit-jee.md#ja6)

---

<a id="10-inverse"></a>
## 10. Inverse

![10. Inverse](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$AB=BA=I$: $B=A^{-1}$. Only square, only if $\lvert A\rvert\ne0$, only **one**.

$$\boxed{\begin{pmatrix}a&b\cr c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\cr -c&a\end{pmatrix}}$$

$(AB)^{-1}=B^{-1}A^{-1}$, $(A^T)^{-1}=(A^{-1})^T$, $(kA)^{-1}=\frac1kA^{-1}$. $AX=B\Rightarrow X=A^{-1}B$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Inverse, system of equations.

**When does it fail?** $ad-bc=0$: no inverse.

**Do not mix it up with.** $(AB)^{-1}=B^{-1}A^{-1}$.

**Small example.** $\begin{pmatrix}1&1\cr0&1\end{pmatrix}^{-1}$?

$\begin{pmatrix}1&-1\cr0&1\end{pmatrix}$.

**30-second question.** $AX=B$?

<details><summary>Answer</summary>

$X=A^{-1}B$, from the left.

</details>

</details>

📖 [Lesson 7: Undo](./00-learn.md#l7) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [M10](./02-solved-numericals.md#m10) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA4](./06-iit-jee.md#ja4) [JA8](./06-iit-jee.md#ja8)

---

<a id="11-row-operations"></a>
## 11. Row operations

![11. Row operations](./assets/cards/c11.webp)

🎬 **Moving picture.** Three kinds of steps turn the left side into I. The right side becomes the inverse.

![Moving picture: rowop](./assets/anim/rowop.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Swap two rows; multiply a row by $k\ne0$; add $k$ times a row to another. From $(A\mid I)$ to $(I\mid A^{-1})$. **Only rows**, all the way.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Gauss method.

**When does it fail?** Do not mix row and column steps.

**Do not mix it up with.** Every step on both halves.

**Small example.** $0$ in the corner?

Swap rows.

**30-second question.** A row of zeros on the left?

<details><summary>Answer</summary>

No inverse.

</details>

</details>

📖 [Lesson 8: Step by step to I](./00-learn.md#l8) · ✏️ [B14](./02-solved-numericals.md#b14) [A13](./02-solved-numericals.md#a13) · 🎓 [JA8](./06-iit-jee.md#ja8)

---

<a id="12-every-matrix-solves-its-own"></a>
## 12. Every matrix solves its own equation

![12. Every matrix solves its own equation](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $2\times2$ with $t=a+d$, $D=ad-bc$:
$$\boxed{A^2-tA+DI=O}$$

So high powers come down to $A$ and $I$, and $A^{-1}=\frac1D(tI-A)$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A quadratic equation for $A$.

**When does it fail?** The number becomes number $\cdot I$.

**Do not mix it up with.** $2\times2$: $A^2-\mathrm{tr}A\cdot A+\lvert A\rvert I=O$.

**Small example.** $A^2=3A-2I$: $A^{-1}$?

$\dfrac12(3I-A)$.

**30-second question.** $A^3$?

<details><summary>Answer</summary>

Multiply by $A$, replace $A^2$.

</details>

</details>

📖 [Lesson 9: A matrix obeys its own equation](./00-learn.md#l9) · ✏️ [M9](./02-solved-numericals.md#m9) [A2](./02-solved-numericals.md#a2) [A5](./02-solved-numericals.md#a5) [A12](./02-solved-numericals.md#a12) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM10](./06-iit-jee.md#jm10)

---

<a id="13-special-matrices"></a>
## 13. Special matrices

![13. Special matrices](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Name | Rule | Then |
|---|---|---|
| idempotent | $A^2=A$ | $A^n=A$, $(I+A)^n=I+(2^n-1)A$ |
| involutory | $A^2=I$ | $A^{-1}=A$ |
| nilpotent | $A^k=O$ | $(I-A)^{-1}=I+A+\ldots+A^{k-1}$ |
| orthogonal | $AA^T=I$ | $A^{-1}=A^T$, rows are unit vectors at right angles |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A special property is given.

**When does it fail?** $A^2=A$ does not mean $A=I$ or $O$.

**Do not mix it up with.** Orthogonal: $A^{-1}=A^T$.

**Small example.** $A^2=A$: $A^7$?

$A$.

**30-second question.** Rows of an orthogonal matrix?

<details><summary>Answer</summary>

Length $1$, at right angles.

</details>

</details>

📖 [Lesson 10: Matrices with character](./00-learn.md#l10) · ✏️ [M8](./02-solved-numericals.md#m8) [M11](./02-solved-numericals.md#m11) [M13](./02-solved-numericals.md#m13) [A5](./02-solved-numericals.md#a5) [A7](./02-solved-numericals.md#a7) [A14](./02-solved-numericals.md#a14) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM7](./06-iit-jee.md#jm7) [JA1](./06-iit-jee.md#ja1)

---

<a id="14-large-powers"></a>
## 14. Large powers

![14. Large powers](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$I$ commutes with all: $(I+N)^n=I+nN+\frac{n(n-1)}2N^2+\ldots$ It stops if $N$ is nilpotent.
$Q=PAP^T$ with $PP^T=I$: $Q^n=PA^nP^T$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Exponent $50$ or $2005$.

**When does it fail?** The binomial formula needs commuting parts.

**Do not mix it up with.** $N^3=O$: only three terms.

**Small example.** $(PAP^T)^2$, $P^TP=I$?

$PA^2P^T$.

**30-second question.** $(I-N)^{-1}$?

<details><summary>Answer</summary>

$I+N+N^2+\ldots$

</details>

</details>

📖 [Lesson 11: To the power fifty](./00-learn.md#l11) · ✏️ [A1](./02-solved-numericals.md#a1) [A8](./02-solved-numericals.md#a8) [A10](./02-solved-numericals.md#a10) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM7](./06-iit-jee.md#jm7)

---

<a id="15-products-of-symmetric-matric"></a>
## 15. Products of symmetric matrices

![15. Products of symmetric matrices](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A,B$ symmetric: $AB$ is symmetric $\iff AB=BA$. $AB+BA$ symmetric, $AB-BA$ **skew**, $ABA$ symmetric.
$A$ skew: $A^{odd}$ skew, $A^{even}$ symmetric.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- "Symmetric, skew or neither".

**When does it fail?** $AB$ of two symmetric ones is not always symmetric.

**Do not mix it up with.** $AB+BA$: symmetric. $AB-BA$: skew.

**Small example.** $B^TAB$, $A$ symmetric?

Symmetric.

**30-second question.** When is $AB$ symmetric?

<details><summary>Answer</summary>

If $AB=BA$.

</details>

</details>

📖 [Lesson 13: Counting and proving](./00-learn.md#l13) · ✏️ [M7](./02-solved-numericals.md#m7) [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) [A15](./02-solved-numericals.md#a15) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5) [JM9](./06-iit-jee.md#jm9)

---

<a id="16-counting"></a>
## 16. Counting

![16. Counting](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Symmetric $n\times n$ with $k$ choices: $k^{n(n+1)/2}$. Given $\mathrm{tr}(AA^T)=s$: how can $s$ be a sum of squares of the elements?

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Counting.

**When does it fail?** In a symmetric matrix not all places are free.

**Do not mix it up with.** $3\times3$: symmetric $6$, skew $3$ free.

**Small example.** $2\times2$ symmetric from $\lbrace0,1\rbrace$?

$8$.

**30-second question.** Sum of squares given?

<details><summary>Answer</summary>

Split the number into squares.

</details>

</details>

📖 [Lesson 13: Counting and proving](./00-learn.md#l13) · ✏️ [M6](./02-solved-numericals.md#m6) [M15](./02-solved-numericals.md#m15) [A6](./02-solved-numericals.md#a6) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5) [JM9](./06-iit-jee.md#jm9)

---

<a id="17-matrices-move-the-plane"></a>
## 17. Matrices move the plane

![17. Matrices move the plane](./assets/cards/c17.webp)

🎬 **Moving picture.** The two columns are the new places of the unit arrows. The whole square follows.

![Moving picture: map](./assets/anim/map.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The columns show where $(1,0)$ and $(0,1)$ go. $AB$: **first** $B$, then $A$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- Pictures are moved.

**When does it fail?** The right matrix acts first.

**Do not mix it up with.** The columns are the images of $(1,0)$ and $(0,1)$.

**Small example.** Mirror at the $x$-axis?

$\begin{pmatrix}1&0\cr0&-1\end{pmatrix}$.

**30-second question.** $12$ turns by $30^\circ$?

<details><summary>Answer</summary>

$I$.

</details>

</details>

📖 [Lesson 12: Matrices move pictures](./00-learn.md#l12) · ✏️ [M1](./02-solved-numericals.md#m1) [A9](./02-solved-numericals.md#a9) [A11](./02-solved-numericals.md#a11) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA10](./06-iit-jee.md#ja10)

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Table and order | [B1](./02-solved-numericals.md#b1--orders), [B2](./02-solved-numericals.md#b2--from-a-rule), [P1](./03-practice.md#p1--place) | [M6](./02-solved-numericals.md#m6--how-many), [P16](./03-practice.md#p16--two-orders) |  |
| Types | [P2](./03-practice.md#p2--name), [P3](./03-practice.md#p3--triangle) | [P17](./03-practice.md#p17--rule) |  |
| Equal, sum | [B3](./02-solved-numericals.md#b3--equal), [B4](./02-solved-numericals.md#b4--combine), [B5](./02-solved-numericals.md#b5--two-unknown-matrices), [P4](./03-practice.md#p4--missing) | [M14](./02-solved-numericals.md#m14--two-bonds), [P18](./03-practice.md#p18--two-equations) |  |
| Row times column | [B6](./02-solved-numericals.md#b6--product), [B7](./02-solved-numericals.md#b7--does-it-go), [P5](./03-practice.md#p5--row-times-column), [P6](./03-practice.md#p6--the-other-way) | [M12](./02-solved-numericals.md#m12--row-table-column), [P19](./03-practice.md#p19--column-picks) |  |
| Strange laws | [P7](./03-practice.md#p7--expand) | [M4](./02-solved-numericals.md#m4--zero-product), [M5](./02-solved-numericals.md#m5--like-numbers), [P20](./03-practice.md#p20--cancel) |  |
| Powers | [B8](./02-solved-numericals.md#b8--put-it-in), [P8](./03-practice.md#p8--diagonal), [P9](./03-practice.md#p9--own-square) | [M1](./02-solved-numericals.md#m1--turn-twelve-times), [M2](./02-solved-numericals.md#m2--hundred), [M3](./02-solved-numericals.md#m3--year-power), [P21](./03-practice.md#p21--third-power), [P22](./03-practice.md#p22--all-ones) |  |
| Transpose | [B9](./02-solved-numericals.md#b9--turned), [P10](./03-practice.md#p10--three-factors) | [P23](./03-practice.md#p23--turned-product) |  |
| Symmetric and skew | [B10](./02-solved-numericals.md#b10--make-it-symmetric), [B11](./02-solved-numericals.md#b11--split), [P11](./03-practice.md#p11--both) | [M7](./02-solved-numericals.md#m7--which-kind), [P24](./03-practice.md#p24--skew), [P25](./03-practice.md#p25--sum) |  |
| Trace | [B15](./02-solved-numericals.md#b15--trace), [P12](./03-practice.md#p12--same-trace) | [M15](./02-solved-numericals.md#m15--sum-of-squares), [P26](./03-practice.md#p26--trace-zero) |  |
| Inverse | [B12](./02-solved-numericals.md#b12--inverse), [B13](./02-solved-numericals.md#b13--solve), [P13](./03-practice.md#p13--no-inverse), [P14](./03-practice.md#p14--scale) | [M10](./02-solved-numericals.md#m10--inverse-of-a-product), [M13](./02-solved-numericals.md#m13--square-is-i), [P27](./03-practice.md#p27--undo), [P28](./03-practice.md#p28--from-the-equation) |  |
| Row operations | [B14](./02-solved-numericals.md#b14--by-rows), [P15](./03-practice.md#p15--step) | [P29](./03-practice.md#p29--multiply-from-the-left), [P30](./03-practice.md#p30--dead-end) | [A13](./02-solved-numericals.md#a13--three-by-three) |
| Own equation |  | [M9](./02-solved-numericals.md#m9--own-equation) | [A2](./02-solved-numericals.md#a2--find-k), [A12](./02-solved-numericals.md#a12--rabbits), [P31](./03-practice.md#p31--read-off), [P32](./03-practice.md#p32--fourth-power), [P33](./03-practice.md#p33--trace-and-square) |
| Special matrices |  | [M8](./02-solved-numericals.md#m8--idempotent), [M11](./02-solved-numericals.md#m11--orthogonal) | [A7](./02-solved-numericals.md#a7--nilpotent), [A14](./02-solved-numericals.md#a14--two-that-copy), [P34](./03-practice.md#p34--mirror), [P35](./03-practice.md#p35--length), [P36](./03-practice.md#p36--half) |
| Large powers |  |  | [A1](./02-solved-numericals.md#a1--fifty-times), [A8](./02-solved-numericals.md#a8--sandwich), [A10](./02-solved-numericals.md#a10--sum-of-powers), [P37](./03-practice.md#p37--binomial), [P38](./03-practice.md#p38--conjugate) |
| Products of symmetric |  |  | [A3](./02-solved-numericals.md#a3--signs), [A4](./02-solved-numericals.md#a4--skew-or-not), [A15](./02-solved-numericals.md#a15--true), [P39](./03-practice.md#p39--commute), [P40](./03-practice.md#p40--cube-of-skew) |
| Counting |  |  | [A6](./02-solved-numericals.md#a6--sum-five), [P41](./03-practice.md#p41--count), [P42](./03-practice.md#p42--count-symmetric) |
| Maps |  |  | [A5](./02-solved-numericals.md#a5--square-zero-square-one), [A9](./02-solved-numericals.md#a9--friends), [A11](./02-solved-numericals.md#a11--round-trip), [P43](./03-practice.md#p43--where-does-it-go), [P44](./03-practice.md#p44--mirror-matrix), [P45](./03-practice.md#p45--two-turns) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Row times column; $AB\ne BA$; $AB=O$ does not mean $A=O$. $(AB)^T=B^TA^T$, $(AB)^{-1}=B^{-1}A^{-1}$. Symmetric part $\frac12(A+A^T)$. $\mathrm{tr}(AA^T)$ = sum of squares. $2\times2$: $A^2-tA+DI=O$. $(I+N)^n$ by the binomial theorem. Turning: angles add.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
