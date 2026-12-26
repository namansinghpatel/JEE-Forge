# Matrices — Concepts

> **Class 12 · Maths · Chapter 3** — tables of numbers that can be added, multiplied and undone: order, types, the row times column rule, powers, transpose, symmetric parts, inverse and row operations, then the Cayley–Hamilton rule, special matrices and maps of the plane
> **Prerequisites:** linear equations, sums of products. For powers: the binomial theorem (Class 11, Ch 8), addition formulas (Class 11, Ch 3)
> **JEE weightage:** Very high together with Determinants: two questions in most JEE Main papers (powers, number of matrices, symmetric parts, inverse). In Advanced: large powers, trace of $AA^T$, statements about symmetric and skew matrices.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

<a id="1-table-and-order"></a>
## 1. Table and order

![1. Table and order](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A=[a_{ij}]_{m\times n}$: $m$ rows, $n$ columns, $mn$ elements. $a_{23}$: row $2$, column $3$.

With $k$ choices for each element: $k^{mn}$ matrices.

</details>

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

---

<a id="3-equal-sum-multiple"></a>
## 3. Equal, sum, multiple

![3. Equal, sum, multiple](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Equal: same order and every element equal. $A+B$: same order, element by element. $kA$: **every** element times $k$.

</details>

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

---

<a id="9-trace"></a>
## 9. Trace

![9. Trace](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Sum of the diagonal. $\mathrm{tr}(AB)=\mathrm{tr}(BA)$, $\mathrm{tr}(A^T)=\mathrm{tr}A$, and
$$\boxed{\mathrm{tr}(AA^T)=\text{sum of the squares of all elements}}$$

</details>

---

<a id="10-inverse"></a>
## 10. Inverse

![10. Inverse](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$AB=BA=I$: $B=A^{-1}$. Only square, only if $\lvert A\rvert\ne0$, only **one**.

$$\boxed{\begin{pmatrix}a&b\cr c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\cr -c&a\end{pmatrix}}$$

$(AB)^{-1}=B^{-1}A^{-1}$, $(A^T)^{-1}=(A^{-1})^T$, $(kA)^{-1}=\frac1kA^{-1}$. $AX=B\Rightarrow X=A^{-1}B$.

</details>

---

<a id="11-row-operations"></a>
## 11. Row operations

![11. Row operations](./assets/cards/c11.webp)

🎬 **Moving picture.** Three kinds of steps turn the left side into I. The right side becomes the inverse.

![Moving picture: rowop](./assets/anim/rowop.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Swap two rows; multiply a row by $k\ne0$; add $k$ times a row to another. From $(A\mid I)$ to $(I\mid A^{-1})$. **Only rows**, all the way.

</details>

---

<a id="12-every-matrix-solves-its-own"></a>
## 12. Every matrix solves its own equation

![12. Every matrix solves its own equation](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $2\times2$ with $t=a+d$, $D=ad-bc$:
$$\boxed{A^2-tA+DI=O}$$

So high powers come down to $A$ and $I$, and $A^{-1}=\frac1D(tI-A)$.

</details>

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

---

<a id="14-large-powers"></a>
## 14. Large powers

![14. Large powers](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$I$ commutes with all: $(I+N)^n=I+nN+\frac{n(n-1)}2N^2+\ldots$ It stops if $N$ is nilpotent.
$Q=PAP^T$ with $PP^T=I$: $Q^n=PA^nP^T$.

</details>

---

<a id="15-products-of-symmetric-matric"></a>
## 15. Products of symmetric matrices

![15. Products of symmetric matrices](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A,B$ symmetric: $AB$ is symmetric $\iff AB=BA$. $AB+BA$ symmetric, $AB-BA$ **skew**, $ABA$ symmetric.
$A$ skew: $A^{odd}$ skew, $A^{even}$ symmetric.

</details>

---

<a id="16-counting"></a>
## 16. Counting

![16. Counting](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Symmetric $n\times n$ with $k$ choices: $k^{n(n+1)/2}$. Given $\mathrm{tr}(AA^T)=s$: how can $s$ be a sum of squares of the elements?

</details>

---

<a id="17-matrices-move-the-plane"></a>
## 17. Matrices move the plane

![17. Matrices move the plane](./assets/cards/c17.webp)

🎬 **Moving picture.** The two columns are the new places of the unit arrows. The whole square follows.

![Moving picture: map](./assets/anim/map.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The columns show where $(1,0)$ and $(0,1)$ go. $AB$: **first** $B$, then $A$.

</details>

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
