# Sequences and Series — Concepts

> **Class 11 · Maths · Chapter 3** — AP, GP, HP, means, infinite sums, special sums, AGP, differences, telescoping, AM–GM
> **Prerequisites:** linear and quadratic equations, powers, logarithms for a few questions
> **JEE weightage:** High: one or two questions a year in JEE Main, often AP and GP mixed, special sums or telescoping.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Sequence, series, general term](#1-sequence-series-general-term)
2. [Arithmetic progression (AP)](#2-arithmetic-progression-ap)
3. [Choosing the unknowns cleverly](#3-choosing-the-unknowns-clever)
4. [Geometric progression (GP)](#4-geometric-progression-gp)
5. [The infinite GP](#5-the-infinite-gp)
6. [Harmonic progression (HP)](#6-harmonic-progression-hp)
7. [The three means](#7-the-three-means)
8. [AP or GP? How to test](#8-ap-or-gp-how-to-test)
9. [Special sums](#9-special-sums)

**Advanced (JEE Main & Advanced depth):**

10. [AGP: arithmetic times geometric](#10-agp-arithmetic-times-geometr)
11. [Method of differences](#11-method-of-differences)
12. [Telescoping](#12-telescoping)
13. [Greatest and least values with AM and GM](#13-greatest-and-least-values-wi)
14. [🔭 Go deeper: which problem trains which idea](#14-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Sequences and Series concept map](./assets/cards/c0.webp)

---

<a id="1-sequence-series-general-term"></a>
## 1. Sequence, series, general term

![1. Sequence, series, general term](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **sequence** is a list in a fixed order: $a_1,a_2,a_3,\dots$. A **series** is its sum. $S_n=a_1+\dots+a_n$.
$$\boxed{a_n=S_n-S_{n-1}\ (n\ge2),\qquad a_1=S_1}$$

A formula for $a_n$ is a machine: put in $n$, get the term.

**Example:** $S_n=3n^2+2n$ gives $a_n=6n-1$ and $a_1=5$.

> [!TIP]
> Test every formula with $n=1$ and $n=2$. This finds most mistakes.

> [!WARNING]
> If $S_n$ has a constant part, for example $S_n=n^2+1$, the first term does not follow the rule: $a_1=2$, but $2n-1=1$.

</details>

---

<a id="2-arithmetic-progression-ap"></a>
## 2. Arithmetic progression (AP)

![2. Arithmetic progression (AP)](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Each step **adds** the same number $d$.
$$\boxed{a_n=a+(n-1)d}$$
$$\boxed{S_n=\frac n2\bigl(2a+(n-1)d\bigr)=\frac n2(\text{first}+\text{last})}$$

- $a_m-a_k=(m-k)d$: two terms give $d$ at once.
- Terms with equal distance from the ends have the same sum: $a_1+a_n=a_2+a_{n-1}=\dots$
- $S_n=An^2+Bn$ always. $a_n$ is linear in $n$.

> [!NOTE]
> Why the sum formula? Write the sum forwards and backwards, one below the other. Every pair has the sum $a+l$. There are $n$ pairs, and you have counted twice.

> [!WARNING]
> The $7^{\text{th}}$ term has $6$ steps, not $7$.

</details>

---

<a id="3-choosing-the-unknowns-clever"></a>
## 3. Choosing the unknowns cleverly

![3. Choosing the unknowns cleverly](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Number of terms | AP | GP |
|---|---|---|
| $3$ | $a-d,\ a,\ a+d$ | $\dfrac ar,\ a,\ ar$ |
| $4$ | $a-3d,\ a-d,\ a+d,\ a+3d$ | $\dfrac a{r^3},\ \dfrac ar,\ ar,\ ar^3$ |
| $5$ | $a-2d,\dots,a+2d$ | $\dfrac a{r^2},\dots,ar^2$ |

If the **sum** (AP) or the **product** (GP) is given, one unknown disappears at once.

> [!WARNING]
> With four terms the difference is $2d$, and the ratio is $r^2$. So this GP choice covers only positive ratios.

</details>

---

<a id="4-geometric-progression-gp"></a>
## 4. Geometric progression (GP)

![4. Geometric progression (GP)](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Each step **multiplies** by the same number $r$.
$$\boxed{a_n=ar^{n-1},\qquad S_n=\frac{a(r^n-1)}{r-1}\quad(r\ne1)}$$

- $r<0$: the signs change. No term is $0$.
- Product of terms with equal distance from the ends is constant.
- Logarithms of a positive GP form an AP.
- The sums of blocks of $k$ terms are again in GP, with ratio $r^k$ (if the block sums are not $0$).

> [!NOTE]
> Why? $rS-S$: everything cancels except the ends, $ar^n-a$.

> [!WARNING]
> For $r=1$ the formula is not allowed. Then $S_n=na$.

</details>

---

<a id="5-the-infinite-gp"></a>
## 5. The infinite GP

![5. The infinite GP](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If $|r|<1$, the terms get smaller and smaller and the sum has a limit:
$$\boxed{S_\infty=\frac a{1-r}\qquad(|r|<1)}$$

**Repeating decimals:** $0.\overline{45}=\dfrac{45}{100}+\dfrac{45}{100^2}+\dots=\dfrac{45}{99}$.

**Bouncing ball,** height $h$, factor $e$: total way $h+2(he+he^2+\cdots)=h\thinspace \dfrac{1+e}{1-e}$.

> [!WARNING]
> For $|r|\ge1$ there is no finite sum (for $a\ne0$). Check $r$ first.

</details>

---

<a id="6-harmonic-progression-hp"></a>
## 6. Harmonic progression (HP)

![6. Harmonic progression (HP)](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Numbers are in HP if their **reciprocals** are in AP: $\dfrac12,\dfrac15,\dfrac18,\dots$

**Method:** turn over, work with the AP, turn back.
$$a_n=\frac1{A+(n-1)D}$$

> [!WARNING]
> There is **no** simple formula for the sum of an HP. A question that seems to need it wants something else.

</details>

---

<a id="7-the-three-means"></a>
## 7. The three means

![7. The three means](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For two positive numbers $a,b$:

| Mean | Formula | $2$ and $8$ |
|---|---|---|
| arithmetic $A$ | $\dfrac{a+b}2$ | $5$ |
| geometric $G$ | $\sqrt{ab}$ | $4$ |
| harmonic $H$ | $\dfrac{2ab}{a+b}$ | $3.2$ |

$$\boxed{A\ge G\ge H,\qquad G^2=AH}$$

Equality only for $a=b$.

**$n$ means between $a$ and $b$:** there are $n+2$ terms, so $n+1$ steps.

- AP: $d=\dfrac{b-a}{n+1}$. The $n$ means together: $n\cdot\dfrac{a+b}2$
- GP: $r=\left(\dfrac ba\right)^{1/(n+1)}$. Their product: $(\sqrt{ab})^n$

</details>

---

<a id="8-ap-or-gp-how-to-test"></a>
## 8. AP or GP? How to test

![8. AP or GP? How to test](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Three numbers $a,b,c$ | Condition |
|---|---|
| AP | $2b=a+c$ |
| GP | $b^2=ac$ (none of them $0$) |
| HP | $b=\dfrac{2ac}{a+c}$ |

**What keeps the type:**

| Change of every term | AP stays AP? | GP stays GP? |
|---|---|---|
| add a number | yes | no |
| multiply by a number $\ne0$ | yes | yes |
| square | no | yes |
| take reciprocals | becomes HP | yes |

> [!TIP]
> To show that $\frac1{b+c},\frac1{c+a},\frac1{a+b}$ are in AP, multiply all by one number or add the same number to all until you see something known.

</details>

---

<a id="9-special-sums"></a>
## 9. Special sums

![9. Special sums](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sum_{k=1}^nk=\frac{n(n+1)}2,\qquad\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6,\qquad\sum_{k=1}^nk^3=\left(\frac{n(n+1)}2\right)^2}$$

- Odd numbers: $1+3+\dots+(2n-1)=n^2$
- Even numbers: $2+4+\dots+2n=n(n+1)$

If $a_k$ is a polynomial, split the sum: $\sum(k^2+3k)=\sum k^2+3\sum k$.

> [!TIP]
> The sum of the cubes is the **square** of the sum of the numbers.

> [!WARNING]
> $\sum_{k=1}^n5=5n$, not $5$.

</details>

---

<a id="10-agp-arithmetic-times-geometr"></a>
## 10. AGP: arithmetic times geometric

![10. AGP: arithmetic times geometric](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$a,\ (a+d)r,\ (a+2d)r^2,\dots$: an AP multiplied by a GP.

**Method:** write $S$, write $rS$ shifted by one place, subtract. A GP remains.
$$\boxed{S_\infty=\frac a{1-r}+\frac{dr}{(1-r)^2}\qquad(|r|<1)}$$

**Example:** $1+2x+3x^2+\dots=\dfrac1{(1-x)^2}$ for $|x|<1$.

> [!TIP]
> Do the subtraction by hand in the exam. It is safer than remembering the formula.

> [!WARNING]
> For a finite sum do not forget the last term, which stands alone after the shift.

</details>

---

<a id="11-method-of-differences"></a>
## 11. Method of differences

![11. Method of differences](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If the terms form neither AP nor GP, look at the **differences** of neighbours.

- Differences in AP → $a_n$ is quadratic: $a_n=An^2+Bn+C$. Find $A,B,C$ from three terms.
- Differences in GP with ratio $r$ → $a_n=A\thinspace r^n+B$

$$a_n=a_1+(\text{sum of the first } n-1 \text{ differences})$$

**Example:** $3,7,13,21$: differences $4,6,8$, so $a_n=n^2+n+1$.

> [!WARNING]
> There are only $n-1$ differences up to $a_n$.

</details>

---

<a id="12-telescoping"></a>
## 12. Telescoping

![12. Telescoping](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write each term as a **difference** of two neighbours of the same kind. Almost everything cancels.

| Term | Split into |
|---|---|
| $\dfrac1{k(k+1)}$ | $\dfrac1k-\dfrac1{k+1}$ |
| $\dfrac1{k(k+m)}$ | $\dfrac1m\left(\dfrac1k-\dfrac1{k+m}\right)$ |
| $\dfrac1{k(k+1)(k+2)}$ | $\dfrac12\left(\dfrac1{k(k+1)}-\dfrac1{(k+1)(k+2)}\right)$ |
| $k(k+1)$ | $\dfrac{k(k+1)(k+2)-(k-1)k(k+1)}3$ |
| $\dfrac1{\sqrt k+\sqrt{k+1}}$ | $\sqrt{k+1}-\sqrt k$ |
| $k\cdot k!$ | $(k+1)!-k!$ |

> [!WARNING]
> With a gap of $m$, **$m$ parts** remain at each end. $\sum\frac1{k(k+2)}$ keeps $\frac11+\frac12$ at the start.

</details>

---

<a id="13-greatest-and-least-values-wi"></a>
## 13. Greatest and least values with AM and GM

![13. Greatest and least values with AM and GM](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For positive numbers:
$$\boxed{\frac{x_1+x_2+\dots+x_n}n\ge\sqrt[n]{x_1x_2\cdots x_n}}$$

Equality only if all are equal.

- **Product fixed** → the sum is least when all parts are equal.
- **Sum fixed** → the product is greatest when all parts are equal.

**Different powers:** for $xy^2z^3$ with $x+y+z$ fixed, split into $x,\frac y2,\frac y2,\frac z3,\frac z3,\frac z3$.

> [!IMPORTANT]
> Three checks: Are all numbers positive? Is the product (or the sum) really constant? Can equality happen?

> [!WARNING]
> For $x<0$: $x+\dfrac1x\le-2$. AM–GM does not work with negative numbers.

</details>

---

<a id="14-go-deeper-which-problem-trai"></a>
## 14. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| General term | [B9](./02-solved-numericals.md#b9--from-sum-to-term) | [P12](./03-practice.md#p12--sum-to-term) | [A6](./02-solved-numericals.md#a6--method-of-differences) |
| AP | [B1](./02-solved-numericals.md#b1--nth-term-of-an-ap), [B3](./02-solved-numericals.md#b3--sum-of-an-ap) | [M1](./02-solved-numericals.md#m1--two-terms-given), [M2](./02-solved-numericals.md#m2--largest-sum) | [A1](./02-solved-numericals.md#a1--sum-of-the-first-terms-equal), [A2](./02-solved-numericals.md#a2--ratio-of-sums-to-ratio-of-terms) |
| GP | [B4](./02-solved-numericals.md#b4--nth-term-of-a-gp), [B5](./02-solved-numericals.md#b5--sum-of-a-gp) | [M4](./02-solved-numericals.md#m4--three-numbers-in-gp), [M5](./02-solved-numericals.md#m5--ratio-of-sums) | [A12](./02-solved-numericals.md#a12--sum-of-odd-places) |
| Infinite GP | [B6](./02-solved-numericals.md#b6--infinite-gp) | [M6](./02-solved-numericals.md#m6--repeating-decimal), [M14](./02-solved-numericals.md#m14--bouncing-ball) | [A13](./02-solved-numericals.md#a13--square-of-the-sum), [A14](./02-solved-numericals.md#a14--triangles-in-triangles) |
| HP and means | [B7](./02-solved-numericals.md#b7--arithmetic-mean), [B8](./02-solved-numericals.md#b8--geometric-mean), [B12](./02-solved-numericals.md#b12--harmonic-progression) | [M8](./02-solved-numericals.md#m8--am-and-gm) | [A4](./02-solved-numericals.md#a4--statements-about-means), [P31](./03-practice.md#p31--ap-from-hp) |
| AP and GP mixed | [B10](./02-solved-numericals.md#b10--ap-gp-or-neither) | [M12](./02-solved-numericals.md#m12--ap-between-three-terms) | [A5](./02-solved-numericals.md#a5--four-numbers), [A10](./02-solved-numericals.md#a10--logarithms-in-ap), [P41](./03-practice.md#p41--ap-and-gp-together) |
| Special sums | [B13](./02-solved-numericals.md#b13--sum-of-squares), [B14](./02-solved-numericals.md#b14--sum-of-cubes) | [M10](./02-solved-numericals.md#m10--sum-of-products) | [A11](./02-solved-numericals.md#a11--rows-of-odd-numbers), [P43](./03-practice.md#p43--integers-left-out) |
| AGP | [P7](./03-practice.md#p7--infinite) | [M11](./02-solved-numericals.md#m11--agp) | [A3](./02-solved-numericals.md#a3--infinite-agp), [P32](./03-practice.md#p32--agp-without-end) |
| Differences | [P37](./03-practice.md#p37--differences-again), [P38](./03-practice.md#p38--differences-in-gp) | [P37](./03-practice.md#p37--differences-again) | [A6](./02-solved-numericals.md#a6--method-of-differences) |
| Telescoping | [P23](./03-practice.md#p23--telescope-with-gap-three) | [M9](./02-solved-numericals.md#m9--telescoping), [P24](./03-practice.md#p24--roots-telescope) | [A7](./02-solved-numericals.md#a7--three-in-the-denominator), [A15](./02-solved-numericals.md#a15--ap-inside-a-condition), [P44](./03-practice.md#p44--long-telescope) |
| AM–GM | [P26](./03-practice.md#p26--least-sum) | [M13](./02-solved-numericals.md#m13--least-value) | [A9](./02-solved-numericals.md#a9--greatest-product), [P39](./03-practice.md#p39--constrained-minimum) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c15.webp)

> AP adds, GP multiplies, HP is an AP of reciprocals. A sum minus the sum before it gives the term: $a_n=S_n-S_{n-1}$. An infinite GP has the sum $\frac a{1-r}$ only for $|r|<1$. For anything else: split into known sums, shift and subtract, look at differences, or telescope.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
