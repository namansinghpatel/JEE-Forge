# Determinants — Concepts

> **Class 12 · Maths · Chapter 4** — one number for a square table: is it zero or not? Value, minors, properties, area, adjoint and inverse, linear systems, then standard determinants, products, functions inside a determinant and adjoint chains
> **Prerequisites:** matrices (Chapter 3), straight lines (Class 11, Ch 9). For the hard tools: derivatives (Chapter 5), complex cube roots of unity (Class 11, Ch 4)
> **JEE weightage:** Very high together with Matrices: two or three questions in every JEE Main paper (systems with $\lambda,\mu$, $\lvert\mathrm{adj}\thinspace A\rvert$, values). In Advanced: adjoints, parameters, statements.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

---

<a id="4-fast"></a>
## 4. Fast

![4. Fast](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Look for equal or proportional rows, a common factor.
2. Add all columns: often a common factor comes out.
3. Make two zeros in one line, then expand there.

</details>

---

<a id="5-products"></a>
## 5. Products

![5. Products](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lvert AB\rvert=\lvert A\rvert\lvert B\rvert,\quad\lvert kA\rvert=k^n\lvert A\rvert,\quad\lvert A^{-1}\rvert=\frac1{\lvert A\rvert},\quad\lvert A^m\rvert=\lvert A\rvert^m}$$

$\lvert A+B\rvert\ne\lvert A\rvert+\lvert B\rvert$.

</details>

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

---

<a id="7-adjoint-and-inverse"></a>
## 7. Adjoint and inverse

![7. Adjoint and inverse](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{adj}\thinspace A$: matrix of the cofactors, **turned over**.

$$\boxed{A\thinspace (\mathrm{adj}\thinspace A)=\lvert A\rvert I,\qquad A^{-1}=\frac{\mathrm{adj}\thinspace A}{\lvert A\rvert}}$$

$\lvert A\rvert=0$: singular, no inverse. $2\times2$: $\mathrm{adj}\begin{pmatrix}a&b\cr c&d\end{pmatrix}=\begin{pmatrix}d&-b\cr -c&a\end{pmatrix}$.

</details>

---

<a id="8-rules-for-the-adjoint"></a>
## 8. Rules for the adjoint

![8. Rules for the adjoint](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^{n-1},\quad\mathrm{adj}(kA)=k^{n-1}\mathrm{adj}\thinspace A,\quad\mathrm{adj}(AB)=\mathrm{adj}B\thinspace \mathrm{adj}A}$$

</details>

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

---

<a id="10-right-side-zero"></a>
## 10. Right side zero

![10. Right side zero](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$AX=O$ always has $(0,0,0)$. Another solution exists $\iff\boxed{\Delta=0}$.

</details>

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

---

<a id="12-reading-a-product"></a>
## 12. Reading a product

![12. Reading a product](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Elements like $\cos(A-P)$ or $1+\alpha^i\beta^j$ are sums of products: write $\Delta=\lvert M\rvert\cdot\lvert N\rvert$. If the sums have only two terms, one column is $0$: $\Delta=0$.

</details>

---

<a id="13-skew-and-complex"></a>
## 13. Skew and complex

![13. Skew and complex](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Skew, **odd** order: $\Delta=0$. Even order: a perfect square. With $\omega$: use $1+\omega+\omega^2=0$: add the columns.

</details>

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

---

<a id="15-adjoint-chains"></a>
## 15. Adjoint chains

![15. Adjoint chains](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{adj}(\mathrm{adj}\thinspace A)=\lvert A\rvert^{n-2}A$, $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert=\lvert A\rvert^{(n-1)^2}$. From inside to outside, each number $k$ gives $k^n$.

</details>

---

<a id="16-systems-with-two-parameters"></a>
## 16. Systems with two parameters

![16. Systems with two parameters](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

First $\Delta=0$: gives $\lambda$. Then put it in and compare the equations: gives $\mu$.

</details>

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
