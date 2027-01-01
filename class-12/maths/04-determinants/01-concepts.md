# Determinants — Concepts

> **Class 12 · Maths · Chapter 4** — one number for a square table: is it zero or not? Value, minors, properties, area, adjoint and inverse, linear systems, then standard determinants, products, functions inside a determinant and adjoint chains
> **Prerequisites:** matrices (Chapter 3), straight lines (Class 11, Ch 9). For the hard tools: derivatives (Chapter 5), complex cube roots of unity (Class 11, Ch 4)
> **JEE weightage:** Very high together with Matrices: two or three questions in every JEE Main paper (systems with $\lambda,\mu$, $\lvert\mathrm{adj}\thinspace A\rvert$, values). In Advanced: adjoints, parameters, statements.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [The value](#1-the-value)
2. [Minors and cofactors](#2-minors-and-cofactors)
3. [Properties](#3-properties)
4. [Fast](#4-fast)
5. [Products](#5-products)
6. [Area](#6-area)
7. [Adjoint and inverse](#7-adjoint-and-inverse)
8. [Rules for the adjoint](#8-rules-for-the-adjoint)
9. [Linear systems](#9-linear-systems)
10. [Right side zero](#10-right-side-zero)

**Advanced (JEE Main & Advanced depth):**

11. [Standard determinants](#11-standard-determinants)
12. [Reading a product](#12-reading-a-product)
13. [Skew and complex](#13-skew-and-complex)
14. [A determinant that moves](#14-a-determinant-that-moves)
15. [Adjoint chains](#15-adjoint-chains)
16. [Systems with two parameters](#16-systems-with-two-parameters)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Determinants concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| a value is asked | $ad-bc$; order $3$: row with most zeros | [1](#1-the-value) |
| minor, cofactor | cross out; sign $(-1)^{i+j}$ | [2](#2-minors-and-cofactors) |
| "$\lvert2A\rvert$", swap, add rows | $k^n$; swap: minus; adding a multiple: no change | [3](#3-properties) |
| equal sums, equal rows | look first, make zeros | [4](#4-fast) |
| $\lvert AB\rvert$, $\lvert A^{-1}\rvert$ | multiply, $\frac1{\lvert A\rvert}$ | [5](#5-products) |
| triangle, three points, line | $\frac12\lvert\ldots\rvert$; on one line: $0$ | [6](#6-area) |
| adj$A$, inverse | cofactors turned over, divided by $\lvert A\rvert$ | [7](#7-adjoint-and-inverse) |
| $\lvert\mathrm{adj}A\rvert$ | $\lvert A\rvert^{n-1}$ | [8](#8-rules-for-the-adjoint) |
| equations with letters: one, none, many | $\Delta\ne0$; $\Delta=0$: test the rest | [9](#9-linear-systems) |
| right side zero, "more than the zero solution" | $\Delta=0$ | [10](#10-right-side-zero) |
| $1,a,a^2$; $a,b,c$ in a circle | known products | [11](#11-standard-determinants) |
| sums like $1+\alpha^k+\beta^k$, cosines of differences | a product of two determinants | [12](#12-reading-a-product) |
| skew of odd order | $0$ | [13](#13-skew-and-complex) |
| letters $x$ inside, limit, derivative | simplify, or derive row by row | [14](#14-a-determinant-that-moves) |
| adj(adj…), numbers inside | each number leaves with a power | [15](#15-adjoint-chains) |
| $\lambda$ and $\mu$ | third row as a mixture of the others | [16](#16-systems-with-two-parameters) |

</details>

---

<a id="1-the-value"></a>
## 1. The value

![1. The value](./assets/cards/c1.webp)

🎬 **Moving picture.** Three diagonals down with plus, three up with minus.

![Moving picture: sarrus](./assets/anim/sarrus.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\begin{vmatrix}a&b\cr c&d\end{vmatrix}=ad-bc}$$

Order $3$, along the first row: $a_1\begin{vmatrix}b_2&b_3\cr c_2&c_3\end{vmatrix}-a_2\begin{vmatrix}b_1&b_3\cr c_1&c_3\end{vmatrix}+a_3\begin{vmatrix}b_1&b_2\cr c_1&c_2\end{vmatrix}$

Only square tables. Along **any** row or column: always the same value.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Just a value.

**When does it fail?** The sign pattern is $+-+$.

**Do not mix it up with.** Bars: a number. Brackets: a table.

**Small example.** $\begin{vmatrix}3&1\cr2&4\end{vmatrix}$?

$10$.

**30-second question.** Triangular?

<details><summary>Answer</summary>

Product of the diagonal.

</details>

</details>

📖 [Lesson 1: One number for a table](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M8](./02-solved-numericals.md#m8) [A4](./02-solved-numericals.md#a4) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1) [JA9](./06-iit-jee.md#ja9)

---

<a id="2-minors-and-cofactors"></a>
## 2. Minors and cofactors

![2. Minors and cofactors](./assets/cards/c2.webp)

🎬 **Moving picture.** The finger crosses out one row and one column. What is left is the minor.

![Moving picture: cof](./assets/anim/cof.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$M_{ij}$: cross out row $i$ and column $j$. $A_{ij}=(-1)^{i+j}M_{ij}$.

- row times **its own** cofactors: $\Delta$
- row times the cofactors of **another** row: $0$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Minor or cofactor.

**When does it fail?** Cofactor $=$ minor with its sign.

**Do not mix it up with.** Row with its **own** cofactors: $\Delta$. With strange ones: $0$.

**Small example.** Sign at $(3,2)$?

Minus.

**30-second question.** $a_{11}A_{21}+a_{12}A_{22}+a_{13}A_{23}$?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 2: The finger that crosses out](./00-learn.md#l2) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA1](./06-iit-jee.md#ja1) [JA3](./06-iit-jee.md#ja3)

---

<a id="3-properties"></a>
## 3. Properties

![3. Properties](./assets/cards/c3.webp)

🎬 **Moving picture.** Add a multiple of one row to the other: the area stays, although the shape leans.

![Moving picture: shear](./assets/anim/shear.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Step | $\Delta$ becomes |
|---|---|
| turn over ($A^T$) | $\Delta$ |
| swap two rows | $-\Delta$ |
| one row times $k$ | $k\Delta$ |
| add $k$ times one row to another | $\Delta$ |
| two rows equal or in proportion, a zero row | $0$ |
| a row is a sum | sum of two determinants |

The same for columns. Triangular: product of the diagonal.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Rows are changed.

**When does it fail?** $\lvert2A\rvert\ne2\lvert A\rvert$.

**Do not mix it up with.** $R_1\to R_1+kR_2$: same. $R_1\to kR_1$: times $k$.

**Small example.** Order $2$, $\lvert A\rvert=3$: $\lvert5A\rvert$?

$75$.

**30-second question.** Two equal rows?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 3: What may you do with the rows?](./00-learn.md#l3) · ✏️ [B6](./02-solved-numericals.md#b6) [B14](./02-solved-numericals.md#b14) [M12](./02-solved-numericals.md#m12) [M15](./02-solved-numericals.md#m15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="4-fast"></a>
## 4. Fast

![4. Fast](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Look for equal or proportional rows, a common factor.
2. Add all columns: often a common factor comes out.
3. Make two zeros in one line, then expand there.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Letters, many equal elements.

**When does it fail?** Take a factor out of **one** row, not of all.

**Do not mix it up with.** First add, then take out, then make zeros.

**Small example.** Every row has the sum $0$?

$\Delta=0$.

**30-second question.** Root known?

<details><summary>Answer</summary>

Its factor comes out.

</details>

</details>

📖 [Lesson 4: The number you can see](./00-learn.md#l4), [Lesson 5: Fast hands](./00-learn.md#l5) · ✏️ [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [M1](./02-solved-numericals.md#m1) [M7](./02-solved-numericals.md#m7) [M11](./02-solved-numericals.md#m11) [A8](./02-solved-numericals.md#a8) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA6](./06-iit-jee.md#ja6) [JA4](./06-iit-jee.md#ja4)

---

<a id="5-products"></a>
## 5. Products

![5. Products](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lvert AB\rvert=\lvert A\rvert\lvert B\rvert,\quad\lvert kA\rvert=k^n\lvert A\rvert,\quad\lvert A^{-1}\rvert=\frac1{\lvert A\rvert},\quad\lvert A^m\rvert=\lvert A\rvert^m}$$

$\lvert A+B\rvert\ne\lvert A\rvert+\lvert B\rvert$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Products, powers, inverse.

**When does it fail?** $\lvert A+B\rvert\ne\lvert A\rvert+\lvert B\rvert$.

**Do not mix it up with.** $\lvert AB\rvert=\lvert A\rvert\lvert B\rvert$.

**Small example.** $\lvert A\rvert=2$: $\lvert A^5\rvert$?

$32$.

**30-second question.** $\lvert A^T\rvert$?

<details><summary>Answer</summary>

$\lvert A\rvert$.

</details>

</details>

📖 [Lesson 5: Fast hands](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [M4](./02-solved-numericals.md#m4) [A10](./02-solved-numericals.md#a10) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5) [JA7](./06-iit-jee.md#ja7)

---

<a id="6-area"></a>
## 6. Area

![6. Area](./assets/cards/c6.webp)

🎬 **Moving picture.** The third point walks. On the line through the others the determinant is zero.

![Moving picture: tri](./assets/anim/tri.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{triangle}=\frac12\left\lvert\begin{vmatrix}x_1&y_1&1\cr x_2&y_2&1\cr x_3&y_3&1\end{vmatrix}\right\rvert}$$

$0$: three points on one line. Line through two points: put $(x,y)$ in the first row, set $=0$. Given area: **two** signs.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Points in the plane.

**When does it fail?** Area given: both signs.

**Do not mix it up with.** Zero area: one line.

**Small example.** $(0,0),(1,1),(2,2)$?

$0$.

**30-second question.** Line through two points?

<details><summary>Answer</summary>

Third row $x,y,1$.

</details>

</details>

📖 [Lesson 6: Three points](./00-learn.md#l6) · ✏️ [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [A11](./02-solved-numericals.md#a11)

---

<a id="7-adjoint-and-inverse"></a>
## 7. Adjoint and inverse

![7. Adjoint and inverse](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{adj}\thinspace A$: matrix of the cofactors, **turned over**.

$$\boxed{A\thinspace (\mathrm{adj}\thinspace A)=\lvert A\rvert I,\qquad A^{-1}=\frac{\mathrm{adj}\thinspace A}{\lvert A\rvert}}$$

$\lvert A\rvert=0$: singular, no inverse. $2\times2$: $\mathrm{adj}\begin{pmatrix}a&b\cr c&d\end{pmatrix}=\begin{pmatrix}d&-b\cr -c&a\end{pmatrix}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Inverse of a $3\times3$.

**When does it fail?** Do not forget to turn over.

**Do not mix it up with.** $A\thinspace \mathrm{adj}A=\lvert A\rvert I$.

**Small example.** $\lvert A\rvert=1$?

$A^{-1}=\mathrm{adj}A$.

**30-second question.** $\lvert A\rvert=0$?

<details><summary>Answer</summary>

No inverse.

</details>

</details>

📖 [Lesson 7: The inverse from cofactors](./00-learn.md#l7) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M9](./02-solved-numericals.md#m9) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA2](./06-iit-jee.md#ja2)

---

<a id="8-rules-for-the-adjoint"></a>
## 8. Rules for the adjoint

![8. Rules for the adjoint](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^{n-1},\quad\mathrm{adj}(kA)=k^{n-1}\mathrm{adj}\thinspace A,\quad\mathrm{adj}(AB)=\mathrm{adj}B\thinspace \mathrm{adj}A}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Values of adjoints.

**When does it fail?** Order $3$: power $2$, not $3$.

**Do not mix it up with.** $\mathrm{adj}(AB)=\mathrm{adj}B\thinspace \mathrm{adj}A$.

**Small example.** Order $2$: $\lvert\mathrm{adj}A\rvert$?

$\lvert A\rvert$.

**30-second question.** $\lvert\mathrm{adj}A\rvert=9$, order $3$?

<details><summary>Answer</summary>

$\lvert A\rvert=\pm3$.

</details>

</details>

📖 [Lesson 8: Adjoint of the adjoint](./00-learn.md#l8) · ✏️ [M4](./02-solved-numericals.md#m4) [M13](./02-solved-numericals.md#m13) [A3](./02-solved-numericals.md#a3) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7)

---

<a id="9-linear-systems"></a>
## 9. Linear systems

![9. Linear systems](./assets/cards/c9.webp)

🎬 **Moving picture.** Two lines turn and slide: one common point, none, all.

![Moving picture: lines](./assets/anim/lines.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$AX=B$. Cramer: $x=\frac{\Delta_1}\Delta$, $y=\frac{\Delta_2}\Delta$, $z=\frac{\Delta_3}\Delta$ ($\Delta_i$: column $i$ replaced by $B$).

| | Solutions |
|---|---|
| $\Delta\ne0$ | exactly one: $X=A^{-1}B$ |
| $\Delta=0$, some $\Delta_i\ne0$ | none |
| $\Delta=0$, all $\Delta_i=0$ | infinitely many **or none**: check |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Systems.

**When does it fail?** $\Delta=0$ alone does not mean "none".

**Do not mix it up with.** Cramer needs $\Delta\ne0$.

**Small example.** $0\cdot z=5$?

None.

**30-second question.** $0\cdot z=0$?

<details><summary>Answer</summary>

Infinitely many.

</details>

</details>

📖 [Lesson 9: Equations: one, none, many](./00-learn.md#l9), [Lesson 10: Letters in the equations](./00-learn.md#l10) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [M5](./02-solved-numericals.md#m5) [M14](./02-solved-numericals.md#m14) [A15](./02-solved-numericals.md#a15) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JM9](./06-iit-jee.md#jm9)

---

<a id="10-right-side-zero"></a>
## 10. Right side zero

![10. Right side zero](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$AX=O$ always has $(0,0,0)$. Another solution exists $\iff\boxed{\Delta=0}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- All right sides are zero.

**When does it fail?** The zero solution always exists.

**Do not mix it up with.** $\Delta\ne0$: only zero.

**Small example.** $x+y=0$, $2x+2y=0$?

Infinitely many.

**30-second question.** Ratio $x:y:z$?

<details><summary>Answer</summary>

From two of the equations.

</details>

</details>

📖 [Lesson 10: Letters in the equations](./00-learn.md#l10) · ✏️ [M6](./02-solved-numericals.md#m6) [A6](./02-solved-numericals.md#a6) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="11-standard-determinants"></a>
## 11. Standard determinants

![11. Standard determinants](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\begin{vmatrix}1&a&a^2\cr 1&b&b^2\cr 1&c&c^2\end{vmatrix}=(a-b)(b-c)(c-a)}$$

| | Value |
|---|---|
| $\begin{vmatrix}1&a&a^3\cr 1&b&b^3\cr 1&c&c^3\end{vmatrix}$ | $(a-b)(b-c)(c-a)(a+b+c)$ |
| $\begin{vmatrix}a&b&c\cr b&c&a\cr c&a&b\end{vmatrix}$ | $-(a^3+b^3+c^3-3abc)$ |
| $\begin{vmatrix}1+a&1&1\cr 1&1+b&1\cr 1&1&1+c\end{vmatrix}$ | $abc\left(1+\frac1a+\frac1b+\frac1c\right)$ |
| $\begin{vmatrix}x&a&a\cr a&x&a\cr a&a&x\end{vmatrix}$ | $(x+2a)(x-a)^2$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Known patterns.

**When does it fail?** Look at the order of the factors: sign.

**Do not mix it up with.** $1,a,a^2$: $(a-b)(b-c)(c-a)$.

**Small example.** $a=b$?

$0$.

**30-second question.** $a,b,c$ in a circle?

<details><summary>Answer</summary>

$-(a^3+b^3+c^3-3abc)$.

</details>

</details>

📖 [Lesson 11: Zeros tell the factors](./00-learn.md#l11) · ✏️ [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M10](./02-solved-numericals.md#m10) [A11](./02-solved-numericals.md#a11) · 🎓 [JA7](./06-iit-jee.md#ja7)

---

<a id="12-reading-a-product"></a>
## 12. Reading a product

![12. Reading a product](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Elements like $\cos(A-P)$ or $1+\alpha^i\beta^j$ are sums of products: write $\Delta=\lvert M\rvert\cdot\lvert N\rvert$. If the sums have only two terms, one column is $0$: $\Delta=0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Every element is a sum of products.

**When does it fail?** Do not expand.

**Do not mix it up with.** Row times column gives each element.

**Small example.** Two summands, order $3$?

$0$: a zero column.

**30-second question.** $\lvert M\rvert\lvert M^T\rvert$?

<details><summary>Answer</summary>

$\lvert M\rvert^2$.

</details>

</details>

📖 [Lesson 12: Hidden products](./00-learn.md#l12) · ✏️ [A2](./02-solved-numericals.md#a2) [A12](./02-solved-numericals.md#a12) · 🎓 [JM8](./06-iit-jee.md#jm8)

---

<a id="13-skew-and-complex"></a>
## 13. Skew and complex

![13. Skew and complex](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Skew, **odd** order: $\Delta=0$. Even order: a perfect square. With $\omega$: use $1+\omega+\omega^2=0$: add the columns.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Skew, or complex numbers.

**When does it fail?** Even order: a square, not zero.

**Do not mix it up with.** $1+\omega+\omega^2=0$, $\omega^3=1$.

**Small example.** Skew $3\times3$?

$0$.

**30-second question.** $\omega^7$?

<details><summary>Answer</summary>

$\omega$.

</details>

</details>

📖 [Lesson 3: What may you do with the rows?](./00-learn.md#l3) · ✏️ [A5](./02-solved-numericals.md#a5) [A9](./02-solved-numericals.md#a9) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="14-a-determinant-that-moves"></a>
## 14. A determinant that moves

![14. A determinant that moves](./assets/cards/c14.webp)

🎬 **Moving picture.** x changes. Each time two rows become equal, the determinant is zero.

![Moving picture: root](./assets/anim/root.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- derivative: differentiate **one row at a time**, add the determinants
- $\sum_r$ or $\int$: allowed if only **one** row (column) contains $r$ or $x$
- $x=a$ makes two rows equal: factor $(x-a)$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- $x$ inside the determinant.

**When does it fail?** Do not derive all rows at the same time.

**Do not mix it up with.** Constant rows give nothing.

**Small example.** Only row $1$ has $x$: $\Delta'$?

Derive row $1$ only.

**30-second question.** Limit $x\to0$?

<details><summary>Answer</summary>

First make it simple.

</details>

</details>

📖 [Lesson 13: Determinants in motion](./00-learn.md#l13) · ✏️ [M8](./02-solved-numericals.md#m8) [A1](./02-solved-numericals.md#a1) [A7](./02-solved-numericals.md#a7) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA6](./06-iit-jee.md#ja6)

---

<a id="15-adjoint-chains"></a>
## 15. Adjoint chains

![15. Adjoint chains](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{adj}(\mathrm{adj}\thinspace A)=\lvert A\rvert^{n-2}A$, $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert=\lvert A\rvert^{(n-1)^2}$. From inside to outside, each number $k$ gives $k^n$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- adj inside adj.

**When does it fail?** $\mathrm{adj}(kA)=k^{n-1}\mathrm{adj}A$.

**Do not mix it up with.** $\lvert\mathrm{adj}(\mathrm{adj}A)\rvert=\lvert A\rvert^{(n-1)^2}$.

**Small example.** $\mathrm{adj}(2A)$, order $3$?

$4\thinspace \mathrm{adj}A$.

**30-second question.** Work from?

<details><summary>Answer</summary>

Outside to inside.

</details>

</details>

📖 [Lesson 8: Adjoint of the adjoint](./00-learn.md#l8) · ✏️ [M4](./02-solved-numericals.md#m4) [A3](./02-solved-numericals.md#a3) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7)

---

<a id="16-systems-with-two-parameters"></a>
## 16. Systems with two parameters

![16. Systems with two parameters](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

First $\Delta=0$: gives $\lambda$. Then put it in and compare the equations: gives $\mu$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Two parameters.

**When does it fail?** First $\lambda$ from $\Delta=0$, then $\mu$.

**Do not mix it up with.** Left and right must be the **same** mixture.

**Small example.** Third row = sum of two?

Right side, too: many.

**30-second question.** Right side not?

<details><summary>Answer</summary>

None.

</details>

</details>

📖 [Lesson 10: Letters in the equations](./00-learn.md#l10) · ✏️ [M5](./02-solved-numericals.md#m5) [A13](./02-solved-numericals.md#a13) [A14](./02-solved-numericals.md#a14) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| The value | [B1](./02-solved-numericals.md#b1--two-by-two), [B2](./02-solved-numericals.md#b2--three-by-three), [B3](./02-solved-numericals.md#b3--equal-values), [P1](./03-practice.md#p1--quick), [P2](./03-practice.md#p2--triangular) | [P16](./03-practice.md#p16--with-x) |  |
| Minors, cofactors | [B4](./02-solved-numericals.md#b4--one-cofactor), [B5](./02-solved-numericals.md#b5--by-the-second-row), [P3](./03-practice.md#p3--sign) | [P17](./03-practice.md#p17--foreign-cofactors) |  |
| Properties | [B14](./02-solved-numericals.md#b14--without-expanding), [B15](./02-solved-numericals.md#b15--look-first), [P4](./03-practice.md#p4--swap-twice), [P5](./03-practice.md#p5--double) | [M1](./02-solved-numericals.md#m1--common-sum), [P18](./03-practice.md#p18--three-numbers), [P19](./03-practice.md#p19--split) |  |
| Fast | [P6](./03-practice.md#p6--same-line) | [M2](./02-solved-numericals.md#m2--three-differences), [M3](./02-solved-numericals.md#m3--hidden-twin), [P20](./03-practice.md#p20--fast) |  |
| Products | [B6](./02-solved-numericals.md#b6--from-four), [P7](./03-practice.md#p7--product) | [P21](./03-practice.md#p21--power) |  |
| Area | [B7](./02-solved-numericals.md#b7--triangle), [B8](./02-solved-numericals.md#b8--given-area), [B9](./02-solved-numericals.md#b9--line), [P8](./03-practice.md#p8--on-a-line), [P9](./03-practice.md#p9--area) | [P22](./03-practice.md#p22--vertex) | [A11](./02-solved-numericals.md#a11--meet-in-one-point) |
| Adjoint, inverse | [B10](./02-solved-numericals.md#b10--adjoint), [B11](./02-solved-numericals.md#b11--inverse), [P10](./03-practice.md#p10--singular), [P11](./03-practice.md#p11--times-adjoint) | [M9](./02-solved-numericals.md#m9--given-product), [P23](./03-practice.md#p23--undo) |  |
| Rules for the adjoint | [P12](./03-practice.md#p12--order-two) | [M4](./02-solved-numericals.md#m4--adjoint-numbers), [M13](./02-solved-numericals.md#m13--back-to-a), [P24](./03-practice.md#p24--scale-inside), [P25](./03-practice.md#p25--from-the-adjoint) |  |
| Linear systems | [B12](./02-solved-numericals.md#b12--cramer), [B13](./02-solved-numericals.md#b13--three-equations), [P13](./03-practice.md#p13--one-solution), [P14](./03-practice.md#p14--how-many) | [M14](./02-solved-numericals.md#m14--at-the-market), [P26](./03-practice.md#p26--which-is-z), [P27](./03-practice.md#p27--curve) |  |
| Right side zero | [P15](./03-practice.md#p15--only-zero) | [M6](./02-solved-numericals.md#m6--more-than-zero), [P28](./03-practice.md#p28--condition) | [A6](./02-solved-numericals.md#a6--angles) |
| Standard ones |  | [M10](./02-solved-numericals.md#m10--sign), [M11](./02-solved-numericals.md#m11--ones-and-more), [P29](./03-practice.md#p29--with-cubes) | [A8](./02-solved-numericals.md#a8--perfect-cube), [P31](./03-practice.md#p31--same-letters), [P32](./03-practice.md#p32--reciprocals) |
| Reading a product |  |  | [A2](./02-solved-numericals.md#a2--powers-of-roots), [A12](./02-solved-numericals.md#a12--cosines), [P33](./03-practice.md#p33--square), [P34](./03-practice.md#p34--sines) |
| Skew, complex |  |  | [A5](./02-solved-numericals.md#a5--omega), [A9](./02-solved-numericals.md#a9--skew), [P35](./03-practice.md#p35--order-four), [P36](./03-practice.md#p36--cube-roots) |
| Moving |  | [M7](./02-solved-numericals.md#m7--one-root-is-known), [M8](./02-solved-numericals.md#m8--between), [M12](./02-solved-numericals.md#m12--geometric), [M15](./02-solved-numericals.md#m15--sum-of-determinants), [P30](./03-practice.md#p30--maximum) | [A1](./02-solved-numericals.md#a1--limit), [A7](./02-solved-numericals.md#a7--third-derivative), [P37](./03-practice.md#p37--slope-of-a-determinant), [P38](./03-practice.md#p38--integral), [P39](./03-practice.md#p39--factor) |
| Chains |  |  | [A3](./02-solved-numericals.md#a3--long-chain), [A10](./02-solved-numericals.md#a10--two-matrices), [P40](./03-practice.md#p40--twice-adjoint), [P41](./03-practice.md#p41--factor-in-the-chain) |
| Parameters |  | [M5](./02-solved-numericals.md#m5--all-cases) | [A4](./02-solved-numericals.md#a4--largest), [A13](./02-solved-numericals.md#a13--infinitely-many), [A14](./02-solved-numericals.md#a14--one-letter), [A15](./02-solved-numericals.md#a15--true), [P42](./03-practice.md#p42--condition-for-one), [P43](./03-practice.md#p43--whole-numbers), [P44](./03-practice.md#p44--never-zero), [P45](./03-practice.md#p45--lambda) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $ad-bc$. Row times own cofactors: $\Delta$, others: $0$. Swap: minus. Row plus $k$ times another: unchanged. $\lvert kA\rvert=k^n\lvert A\rvert$, $\lvert AB\rvert=\lvert A\rvert\lvert B\rvert$. $A\thinspace \mathrm{adj}A=\lvert A\rvert I$, $\lvert\mathrm{adj}A\rvert=\lvert A\rvert^{n-1}$. $\Delta\ne0$: one solution; $AX=O$ needs $\Delta=0$ for more. $\begin{vmatrix}1&a&a^2\cr 1&b&b^2\cr 1&c&c^2\end{vmatrix}=(a-b)(b-c)(c-a)$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
