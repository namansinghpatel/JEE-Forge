# Binomial Theorem — Concepts

> **Class 11 · Maths · Chapter 5** — Pascal's triangle, general term, middle and greatest term, sums of coefficients, divisibility, any exponent
> **Prerequisites:** $\binom nr$ from Chapter 4, powers, geometric series
> **JEE weightage:** High: one question nearly every time in JEE Main (coefficient, constant term, sum of coefficients, remainder).

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [The pattern: Pascal's triangle](#1-the-pattern-pascal-s-triangl)
2. [The theorem](#2-the-theorem)
3. [The general term](#3-the-general-term)
4. [A certain power of x](#4-a-certain-power-of-x)
5. [Middle terms](#5-middle-terms)
6. [Sums by clever values](#6-sums-by-clever-values)
7. [Adding and subtracting two expansions](#7-adding-and-subtracting-two-e)
8. [Remainders and last digits](#8-remainders-and-last-digits)
9. [Rational and integer terms](#9-rational-and-integer-terms)

**Advanced (JEE Main & Advanced depth):**

10. [The greatest term](#10-the-greatest-term)
11. [Sums with weights](#11-sums-with-weights)
12. [More than two terms](#12-more-than-two-terms)
13. [Any exponent](#13-any-exponent)
14. [🔭 Go deeper: which problem trains which idea](#14-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Binomial Theorem concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| small power, "expand" | row of Pascal's triangle | [1](#1-the-pattern-pascal-s-triangl) |
| "expand $(a+b)^n$", numbers like $101^4$ | the theorem, sign stays with $b$ | [2](#2-the-theorem) |
| "the $4$th term" | $T_{r+1}=\binom nra^{n-r}b^r$, so $r=3$ | [3](#3-the-general-term) |
| "coefficient of $x^5$", "term without $x$" | collect the power of $x$, set it equal | [4](#4-a-certain-power-of-x) |
| "middle term" | $n$ even: one; $n$ odd: two | [5](#5-middle-terms) |
| "sum of all coefficients" | put $x=1$; also $x=-1$ | [6](#6-sums-by-clever-values) |
| $(a+b)^n\pm(a-b)^n$, integer part of $(5+2\sqrt6)^n$ | odd or even terms cancel; partner | [7](#7-adding-and-subtracting-two-e) |
| "remainder", "last digits" | write the base as (multiple) $\pm1$ | [8](#8-remainders-and-last-digits) |
| "how many integer / rational terms" | exponents must be whole numbers | [9](#9-rational-and-integer-terms) |
| "greatest term" | ratio of neighbours $\ge1$ | [10](#10-the-greatest-term) |
| $\sum r\binom nr$, $\sum\frac1{r+1}\binom nr$, products of two | absorb the factor; read as one coefficient | [11](#11-sums-with-weights) |
| three terms in the bracket, two brackets | split into cases | [12](#12-more-than-two-terms) |
| exponent negative or a fraction, "approximately" | $1+nz+\frac{n(n-1)}2z^2$, $\lvert z\rvert\lt 1$ | [13](#13-any-exponent) |

</details>

---

<a id="1-the-pattern-pascal-s-triangl"></a>
## 1. The pattern: Pascal's triangle

![1. The pattern: Pascal's triangle](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$(a+b)^2=a^2+2ab+b^2,\qquad(a+b)^3=a^3+3a^2b+3ab^2+b^3$$

Each number is the **sum of the two above it**: $\binom nr+\binom n{r-1}=\binom{n+1}r$.

> [!TIP]
> Up to $n=6$ write the row from memory: $1,6,15,20,15,6,1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- $n$ is small, or neighbours are added.

**When does it fail?** Row $n$ begins with $n=0$: row $4$ is $1,4,6,4,1$.

**Do not mix it up with.** $\binom nr+\binom n{r-1}=\binom{n+1}r$.

**Small example.** Row $5$?

$1,5,10,10,5,1$.

**30-second question.** Sum of row $5$?

<details><summary>Answer</summary>

$32$.

</details>

</details>

📖 [Lesson 1: Pascal's triangle](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [A9](./02-solved-numericals.md#a9) · 🎓 [JM7](./06-iit-jee.md#jm7)

---

<a id="2-the-theorem"></a>
## 2. The theorem

![2. The theorem](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{(a+b)^n=\binom n0a^n+\binom n1a^{n-1}b+\binom n2a^{n-2}b^2+\dots+\binom nnb^n}$$

**Why $\binom nr$?** Multiply $n$ brackets. For $a^{n-r}b^r$ choose the $r$ brackets that give $b$.

- $n+1$ terms. The exponents add up to $n$ in every term.
- The coefficients are symmetric: $\binom nr=\binom n{n-r}$.
- $(a-b)^n$: signs alternate $+,-,+,\dots$

> [!WARNING]
> $(2x-3)^3$: the whole $2x$ gets the power. $(2x)^3=8x^3$, not $2x^3$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- "Expand", numbers near a round one.

**When does it fail?** The minus and the factor belong to the power: $(-3)^3$, $(2x)^2$.

**Do not mix it up with.** $n+1$ terms, exponents add up to $n$.

**Small example.** $99^2$?

$10000-200+1=9801$.

**30-second question.** $(1+0.01)^{5}$, first two terms?

<details><summary>Answer</summary>

$1.05$.

</details>

</details>

📖 [Lesson 2: Why "choose" stands there](./00-learn.md#l2) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [B11](./02-solved-numericals.md#b11) [B15](./02-solved-numericals.md#b15) · 🎓 [JA4](./06-iit-jee.md#ja4)

---

<a id="3-the-general-term"></a>
## 3. The general term

![3. The general term](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{T_{r+1}=\binom nra^{n-r}b^r}$$

The $r$ starts at $0$. So the $4^{\text{th}}$ term has $r=3$.

- $k^{\text{th}}$ term from the end = $(n-k+2)^{\text{th}}$ term from the start.

**Example:** $4^{\text{th}}$ term of $(x-2y)^{12}$: $\binom{12}3x^9(-2y)^3=-1760x^9y^3$.

> [!IMPORTANT]
> "Binomial coefficient" is only $\binom nr$. "Coefficient" is the whole number in front, with signs and powers of $2$ or $3$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A numbered term, or coefficients of neighbours.

**When does it fail?** The $5$th term has $r=4$.

**Do not mix it up with.** $\dfrac{T_{r+1}}{T_r}$ contains $\dfrac{n-r+1}r$.

**Small example.** $3$rd term of $(x+2)^5$?

$10x^3\cdot4=40x^3$.

**30-second question.** $\binom n3=\binom n7$: $n$?

<details><summary>Answer</summary>

$10$.

</details>

</details>

📖 [Lesson 3: Catch a certain power](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [B13](./02-solved-numericals.md#b13) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [M12](./02-solved-numericals.md#m12) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA3](./06-iit-jee.md#ja3) [JA4](./06-iit-jee.md#ja4)

---

<a id="4-a-certain-power-of-x"></a>
## 4. A certain power of x

![4. A certain power of x](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Write $T_{r+1}$.
2. Collect **all** powers of $x$ in one exponent.
3. Set the exponent equal to the wanted number, solve for $r$.
4. Is $r$ an integer from $0$ to $n$? If not, the coefficient is $0$.
5. Put $r$ into the number part.

**Constant term** means exponent $0$.

**Example:** $\left(x^2+\dfrac1x\right)^9$: exponent $18-3r=0$, $r=6$, term $84$.

> [!TIP]
> Shortcut for $\left(x^p+\dfrac1{x^q}\right)^n$: exponent of $x^m$ needs $r=\dfrac{np-m}{p+q}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "Coefficient of", "independent of $x$".

**When does it fail?** The coefficient includes the powers of the numbers.

**Do not mix it up with.** First the exponent of $x$ as a formula in $r$.

**Small example.** $\left(x+\dfrac1x\right)^4$: constant?

$4-2r=0$: $\binom42=6$.

**30-second question.** $r$ comes out as $2.5$. Meaning?

<details><summary>Answer</summary>

There is no such term.

</details>

</details>

📖 [Lesson 3: Catch a certain power](./00-learn.md#l3) · ✏️ [B5](./02-solved-numericals.md#b5) [B8](./02-solved-numericals.md#b8) [M1](./02-solved-numericals.md#m1) [M15](./02-solved-numericals.md#m15) [A13](./02-solved-numericals.md#a13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA3](./06-iit-jee.md#ja3) [JA4](./06-iit-jee.md#ja4)

---

<a id="5-middle-terms"></a>
## 5. Middle terms

![5. Middle terms](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $n$ | Number of terms | Middle |
|---|---|---|
| even | odd | one: $T_{\frac n2+1}$ |
| odd | even | two: $T_{\frac{n+1}2}$ and $T_{\frac{n+3}2}$ |

The greatest **binomial coefficient** stands in the middle.

**Neighbours:**
$$\boxed{\frac{\binom nr}{\binom n{r-1}}=\frac{n-r+1}r}$$

This helps whenever coefficients of neighbouring terms are given (ratio, AP).

> [!WARNING]
> The middle term need not be the greatest **term**. That is certain only if $a$ and $b$ are equally large (see section 10).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- "Middle".

**When does it fail?** The middle term is not always the greatest.

**Do not mix it up with.** $n$ even: $r=\dfrac n2$. $n$ odd: $r=\dfrac{n\mp1}2$.

**Small example.** $(1+x)^6$?

$20x^3$.

**30-second question.** How many middle terms has $(a+b)^{9}$?

<details><summary>Answer</summary>

Two.

</details>

</details>

📖 [Lesson 4: Neighbours and the middle](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2)

---

<a id="6-sums-by-clever-values"></a>
## 6. Sums by clever values

![6. Sums by clever values](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$(1+x)^n=C_0+C_1x+C_2x^2+\dots+C_nx^n$ holds for **every** $x$. Put in a value:

| $x$ | Result |
|---|---|
| $1$ | $C_0+C_1+\dots+C_n=2^n$ |
| $-1$ | $C_0-C_1+C_2-\dots=0$ |
| both, added | $C_0+C_2+C_4+\dots=2^{n-1}$ |
| $2$ | $C_0+2C_1+4C_2+\dots=3^n$ |

**Sum of the coefficients** of any polynomial: put all variables equal to $1$.

**Only even powers:** $\dfrac{f(1)+f(-1)}2$. **Only odd:** $\dfrac{f(1)-f(-1)}2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Sums over all coefficients.

**When does it fail?** $x=1$ must be put into the **whole** bracket.

**Do not mix it up with.** $x=1$: all. $x=-1$: alternating. Half the sum: even places.

**Small example.** $(1+4x)^3$: sum of coefficients?

$125$.

**30-second question.** $\binom71+\binom73+\binom75+\binom77$?

<details><summary>Answer</summary>

$2^6=64$.

</details>

</details>

📖 [Lesson 5: Sums without adding](./00-learn.md#l5) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M11](./02-solved-numericals.md#m11) [A4](./02-solved-numericals.md#a4) [A14](./02-solved-numericals.md#a14) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JA1](./06-iit-jee.md#ja1)

---

<a id="7-adding-and-subtracting-two-e"></a>
## 7. Adding and subtracting two expansions

![7. Adding and subtracting two expansions](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$(a+b)^n+(a-b)^n=2\left(\binom n0a^n+\binom n2a^{n-2}b^2+\cdots\right)$: only **even** powers of $b$.

$(a+b)^n-(a-b)^n$: only **odd** powers of $b$.

**Example:** $(\sqrt2+1)^4+(\sqrt2-1)^4=2(4+12+1)=34$.

| Number of terms after simplifying | Sum | Difference |
|---|---|---|
| $n$ even | $\frac n2+1$ | $\frac n2$ |
| $n$ odd | $\frac{n+1}2$ | $\frac{n+1}2$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Two brackets with $+$ and $-$, or "integer part".

**When does it fail?** The partner must lie between $0$ and $1$.

**Do not mix it up with.** Sum: odd powers vanish. Difference: even powers vanish.

**Small example.** $(1+x)^3+(1-x)^3$?

$2+6x^2$.

**30-second question.** $(2+\sqrt3)(2-\sqrt3)$?

<details><summary>Answer</summary>

$1$.

</details>

</details>

📖 [Lesson 7: The partner with the minus](./00-learn.md#l7) · ✏️ [B3](./02-solved-numericals.md#b3) [B12](./02-solved-numericals.md#b12) [A1](./02-solved-numericals.md#a1) · 🎓 [JM3](./06-iit-jee.md#jm3)

---

<a id="8-remainders-and-last-digits"></a>
## 8. Remainders and last digits

![8. Remainders and last digits](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write the number as (multiple of the divisor) $\pm1$:
$$(km\pm1)^n=\text{multiple of }m\ +(\pm1)^n$$

| Question | Idea |
|---|---|
| $2^{100}$ by $7$ | $2\cdot8^{33}=2(7+1)^{33}$, remainder $2$ |
| $5^{99}$ by $13$ | $5\cdot(26-1)^{49}$, $-5$, so $8$ |
| last two digits of $3^{100}$ | $(10-1)^{50}$: only the last two terms count |
| $6^n-5n$ by $25$ | $(1+5)^n$: two terms, then $25$ |

> [!WARNING]
> A remainder is never negative. Add the divisor.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "Remainder", "last two digits", "divisible by".

**When does it fail?** A negative remainder is not the final answer.

**Do not mix it up with.** Last two digits: modulo $100$.

**Small example.** $8^{15}$ by $7$?

$(7+1)^{15}$: $1$.

**30-second question.** Remainder $-2$ by $9$ means?

<details><summary>Answer</summary>

$7$.

</details>

</details>

📖 [Lesson 8: Remainders of giants](./00-learn.md#l8) · ✏️ [B14](./02-solved-numericals.md#b14) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [A10](./02-solved-numericals.md#a10) [A15](./02-solved-numericals.md#a15) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="9-rational-and-integer-terms"></a>
## 9. Rational and integer terms

![9. Rational and integer terms](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In $\left(\sqrt3+\sqrt[4]5\right)^{124}$ a term is rational if **both** exponents $\dfrac{124-r}2$ and $\dfrac r4$ are integers.

1. Find the condition for $r$ from each root.
2. Take the common values from $0$ to $n$.
3. Count them, and do not forget $r=0$.

> [!TIP]
> Irrational terms = $(n+1)$ minus rational terms.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Roots in the bracket.

**When does it fail?** Do not forget $r=0$.

**Do not mix it up with.** Irrational terms = all − rational.

**Small example.** $(\sqrt2+\sqrt3)^4$: rational terms?

$r=0,2,4$: $3$.

**30-second question.** How many terms in all for $n=100$?

<details><summary>Answer</summary>

$101$.

</details>

</details>

📖 [Lesson 9: Which terms are whole or rational?](./00-learn.md#l9) · ✏️ [M2](./02-solved-numericals.md#m2) [A11](./02-solved-numericals.md#a11) · 🎓 [JM2](./06-iit-jee.md#jm2)

---

<a id="10-the-greatest-term"></a>
## 10. The greatest term

![10. The greatest term](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\frac{T_{r+1}}{T_r}=\frac{n-r+1}r\cdot\left|\frac ba\right|\ge1$$
$$\boxed{r\le\frac{(n+1)\thinspace |b|}{|a|+|b|}}$$

- Right side not an integer: take the integer part $r$, the greatest term is $T_{r+1}$.
- Right side an integer $k$: two equal greatest terms, $T_k$ and $T_{k+1}$.

For the greatest **coefficient** put $x=1$ first.

**Example:** $(3+2x)^{15}$: $r\le\dfrac{16\cdot2}5=6.4$: $\binom{15}63^92^6$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- "Greatest term", "greatest coefficient".

**When does it fail?** It is the middle one only if $|a|=|b|$.

**Do not mix it up with.** Terms grow as long as $\dfrac{n-r+1}r\left|\dfrac ba\right|\ge1$.

**Small example.** $(1+1)^6$: greatest?

$\binom63=20$.

**30-second question.** The ratio is exactly $1$. What then?

<details><summary>Answer</summary>

Two equal greatest terms.

</details>

</details>

📖 [Lesson 10: The greatest term](./00-learn.md#l10) · ✏️ [M6](./02-solved-numericals.md#m6) [A6](./02-solved-numericals.md#a6) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2) [JA10](./06-iit-jee.md#ja10)

---

<a id="11-sums-with-weights"></a>
## 11. Sums with weights

![11. Sums with weights](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Sum | Value | Trick |
|---|---|---|
| $\sum rC_r$ | $n2^{n-1}$ | $r\binom nr=n\binom{n-1}{r-1}$ |
| $\sum r^2C_r$ | $n(n+1)2^{n-2}$ | $r^2=r(r-1)+r$ |
| $\sum\dfrac{C_r}{r+1}$ | $\dfrac{2^{n+1}-1}{n+1}$ | $\frac1{r+1}\binom nr=\frac1{n+1}\binom{n+1}{r+1}$ |
| $\sum C_r^2$ | $\binom{2n}n$ | choose $n$ from $n+n$ |
| $\sum C_rC_{r+1}$ | $\binom{2n}{n-1}$ | the same idea |
| $\sum_{k=r}^n\binom kr$ | $\binom{n+1}{r+1}$ | hockey stick |

> [!TIP]
> With calculus: $rC_r$ comes from differentiating $(1+x)^n$, $\dfrac{C_r}{r+1}$ from integrating.

> [!IMPORTANT]
> Test every sum formula with $n=2$: $C=1,2,1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A factor $r$, $r^2$ or $\dfrac1{r+1}$ stands before $\binom nr$.

**When does it fail?** $\sum C_r^2$ is not $\left(\sum C_r\right)^2$.

**Do not mix it up with.** $r\binom nr=n\binom{n-1}{r-1}$.

**Small example.** $\sum r\binom4r$?

$4\cdot2^3=32$.

**30-second question.** $\sum\binom nr^2$?

<details><summary>Answer</summary>

$\binom{2n}n$.

</details>

</details>

📖 [Lesson 11: Sums with weights](./00-learn.md#l11) · ✏️ [M10](./02-solved-numericals.md#m10) [A2](./02-solved-numericals.md#a2) [A4](./02-solved-numericals.md#a4) [A5](./02-solved-numericals.md#a5) [A12](./02-solved-numericals.md#a12) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA6](./06-iit-jee.md#ja6) [JA7](./06-iit-jee.md#ja7)

---

<a id="12-more-than-two-terms"></a>
## 12. More than two terms

![12. More than two terms](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

General term of $(a+b+c)^n$:
$$\boxed{\frac{n!}{p!\thinspace q!\thinspace s!}\thinspace a^pb^qc^s,\qquad p+q+s=n}$$

- Number of terms: $\binom{n+2}2$ (three letters), $\binom{n+k-1}{k-1}$ ($k$ letters).
- Coefficient of $x^4$ in $(1+x+x^2)^{10}$: list all $(q,s)$ with $q+2s=4$.

**First try to factorise:** $1+x+x^2+x^3=(1+x)(1+x^2)$, and $(1+x)^5(1-x)^4=(1-x^2)^4(1+x)$.

> [!TIP]
> $1+x+x^2=\dfrac{1-x^3}{1-x}$ is useful for large exponents.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- $(1+x+x^2)^n$, or a product of brackets.

**When does it fail?** Several ways may give the same power: add them all.

**Do not mix it up with.** Same factors first: $(1+x)(1-x)=1-x^2$.

**Small example.** $(1+x)^3(1+x^2)$: $x^2$?

$3+1=4$.

**30-second question.** Terms of $(a+b+c)^2$?

<details><summary>Answer</summary>

$6$.

</details>

</details>

📖 [Lesson 6: Two brackets, three terms](./00-learn.md#l6) · ✏️ [M3](./02-solved-numericals.md#m3) [M15](./02-solved-numericals.md#m15) [A3](./02-solved-numericals.md#a3) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA3](./06-iit-jee.md#ja3) [JA5](./06-iit-jee.md#ja5)

---

<a id="13-any-exponent"></a>
## 13. Any exponent

![13. Any exponent](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For **every** real $n$ and $|x|<1$:
$$\boxed{(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\cdots}$$

If $n$ is not a natural number, the series never ends.

| Function | Series, $\lvert x\rvert<1$ |
|---|---|
| $(1+x)^{-1}$ | $1-x+x^2-x^3+\cdots$ |
| $(1-x)^{-1}$ | $1+x+x^2+x^3+\cdots$ |
| $(1-x)^{-2}$ | $1+2x+3x^2+4x^3+\cdots$ |
| $(1+x)^{1/2}$ | $1+\frac x2-\frac{x^2}8+\cdots$ |

**Small $x$:** $(1+x)^n\approx1+nx$. Physics uses this all the time.

> [!WARNING]
> First make the first number $1$: $\sqrt{26}=5\left(1+\frac1{25}\right)^{1/2}$. And check $|x|<1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- $n$ is not a natural number.

**When does it fail?** Without $|z|\lt1$ the series has no value.

**Do not mix it up with.** The first number must be $1$: take the rest out.

**Small example.** $\sqrt{4.04}$?

$2(1+0.01)^{1/2}\approx2.01$.

**30-second question.** $\dfrac1{1-x}$?

<details><summary>Answer</summary>

$1+x+x^2+\dots$

</details>

</details>

📖 [Lesson 12: Any exponent at all](./00-learn.md#l12) · ✏️ [M13](./02-solved-numericals.md#m13) [M14](./02-solved-numericals.md#m14)

---

<a id="14-go-deeper-which-problem-trai"></a>
## 14. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Expanding | [B1](./02-solved-numericals.md#b1--expand), [B2](./02-solved-numericals.md#b2--with-a-minus), [B11](./02-solved-numericals.md#b11--a-power-by-hand) | [P19](./03-practice.md#p19--two-brackets) | [P31](./03-practice.md#p31--fraction-bracket) |
| General term | [B4](./02-solved-numericals.md#b4--a-general-term), [B5](./02-solved-numericals.md#b5--coefficient), [P6](./03-practice.md#p6--term-from-the-end) | [M1](./02-solved-numericals.md#m1--coefficient-with-a-negative-power), [M3](./02-solved-numericals.md#m3--product-of-two-brackets) | [A13](./02-solved-numericals.md#a13--condition-on-the-exponent) |
| Constant term | [B8](./02-solved-numericals.md#b8--constant-term), [P7](./03-practice.md#p7--constant) | [P17](./03-practice.md#p17--term-without-x) | [M15](./02-solved-numericals.md#m15--constant-in-a-product) |
| Middle and greatest | [B6](./02-solved-numericals.md#b6--middle-term), [B7](./02-solved-numericals.md#b7--two-middle-terms) | [M6](./02-solved-numericals.md#m6--greatest-term) | [A6](./02-solved-numericals.md#a6--greatest-coefficient), [P41](./03-practice.md#p41--largest-term) |
| Neighbours | [B13](./02-solved-numericals.md#b13--unknown-exponent) | [M4](./02-solved-numericals.md#m4--three-coefficients-in-ap), [M5](./02-solved-numericals.md#m5--three-terms-known), [P20](./03-practice.md#p20--ratio) | [A8](./02-solved-numericals.md#a8--a-telescoping-of-powers) |
| Sums by values | [B9](./02-solved-numericals.md#b9--sum-of-the-coefficients), [B10](./02-solved-numericals.md#b10--sum-of-binomial-numbers) | [M11](./02-solved-numericals.md#m11--coefficients-with-alternating-signs), [P30](./03-practice.md#p30--alternate-sum) | [A4](./02-solved-numericals.md#a4--statements-about-coefficients), [A14](./02-solved-numericals.md#a14--sum-with-powers-of-two) |
| Two expansions | [B12](./02-solved-numericals.md#b12--sum-and-difference), [P13](./03-practice.md#p13--roots-cancel) | [P37](./03-practice.md#p37--integer-part) | [A1](./02-solved-numericals.md#a1--integer-and-fractional-part) |
| Remainders | [B14](./02-solved-numericals.md#b14--remainder), [P14](./03-practice.md#p14--small-remainder) | [M7](./02-solved-numericals.md#m7--divisibility), [M8](./02-solved-numericals.md#m8--last-digits), [M9](./02-solved-numericals.md#m9--remainder-with-small-numbers) | [A10](./02-solved-numericals.md#a10--remainder-of-a-large-power), [A15](./02-solved-numericals.md#a15--digits-at-the-end), [P43](./03-practice.md#p43--remainder-nine) |
| Rational terms | [P21](./03-practice.md#p21--rational-terms) | [M2](./02-solved-numericals.md#m2--terms-with-integers) | [A11](./02-solved-numericals.md#a11--irrational-terms) |
| Weighted sums | [P33](./03-practice.md#p33--weighted) | [M10](./02-solved-numericals.md#m10--weighted-sum) | [A2](./02-solved-numericals.md#a2--sum-of-products), [A5](./02-solved-numericals.md#a5--fractions-of-coefficients), [A12](./02-solved-numericals.md#a12--differentiated-sum) |
| More terms | [P29](./03-practice.md#p29--number-of-terms) | [P39](./03-practice.md#p39--three-factors) | [A3](./02-solved-numericals.md#a3--trinomial), [P40](./03-practice.md#p40--with-numbers-in-it) |
| Any exponent | [P27](./03-practice.md#p27--negative-power) | [M13](./02-solved-numericals.md#m13--any-power), [M14](./02-solved-numericals.md#m14--approximation) | [P45](./03-practice.md#p45--small-redshift) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c15.webp)

> $T_{r+1}=\binom nra^{n-r}b^r$ answers most questions: collect the powers of $x$, find $r$, put it in. Sums of coefficients: put $x=1$ or $x=-1$. Remainders: write the number as a multiple $\pm1$. For any exponent and small $x$: $(1+x)^n\approx1+nx$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
