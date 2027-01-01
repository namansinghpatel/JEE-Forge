# Quadratic Equations — Concepts

> **Class 11 · Maths · Chapter 2** — roots, discriminant, sum and product, parabola, sign, inequalities, position of the roots
> **Prerequisites:** factorising and simple equations from Class 10
> **JEE weightage:** High: one or two direct questions a year in JEE Main. The discriminant and the sign of a quadratic return in nearly every other chapter.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [What is a quadratic equation?](#1-what-is-a-quadratic-equation)
2. [Three ways to solve](#2-three-ways-to-solve)
3. [The discriminant](#3-the-discriminant)
4. [Sum and product of the roots](#4-sum-and-product-of-the-roots)
5. [Building an equation, changing the roots](#5-building-an-equation-changin)
6. [The parabola](#6-the-parabola)
7. [Greatest and least value](#7-greatest-and-least-value)
8. [The sign of a quadratic](#8-the-sign-of-a-quadratic)
9. [Quadratic and rational inequalities](#9-quadratic-and-rational-inequ)
10. [Equations that hide a quadratic](#10-equations-that-hide-a-quadra)

**Advanced (JEE Main & Advanced depth):**

11. [Where do the roots lie?](#11-where-do-the-roots-lie)
12. [Common roots](#12-common-roots)
13. [Range of a quotient](#13-range-of-a-quotient)
14. [Cubic equations](#14-cubic-equations)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Quadratic Equations concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| is it quadratic, does a value fit | put it in; $a\ne0$ | [1](#1-what-is-a-quadratic-equation) |
| "solve" | factorise, complete the square, or formula | [2](#2-three-ways-to-solve) |
| "equal roots", "real", "nature of the roots" | $D=b^2-4ac$ | [3](#3-the-discriminant) |
| $\alpha^2+\beta^2$, "ratio", "differ by" | $s=-\frac ba$, $p=\frac ca$ | [4](#4-sum-and-product-of-the-roots) |
| "equation with the roots", roots $2\alpha+1$ | $x^2-sx+p$; replace $x$ by the inverse | [5](#5-building-an-equation-changin) |
| a graph, "vertex", signs of $a$, $b$, $c$ | $x=-\frac b{2a}$, $f(0)$, $f(1)$ | [6](#6-the-parabola) |
| "greatest", "least" | complete the square; check that it is reached | [7](#7-greatest-and-least-value) |
| "positive for all real $x$" | $a\gt 0$ and $D\lt 0$ | [8](#8-the-sign-of-a-quadratic) |
| $\lt $, $\ge$, a fraction | one side zero, sign line | [9](#9-quadratic-and-rational-inequ) |
| $x^4$, $4^x$, $\lvert x\rvert$, $x+\frac1x$, roots | substitute $t$; check at the end | [10](#10-equations-that-hide-a-quadra) |
| "both roots greater than", "lies between" | $D$, vertex, $f(k)$ | [11](#11-where-do-the-roots-lie) |
| "common root" | subtract the equations | [12](#12-common-roots) |
| "range" of a quotient | quadratic in $x$, $D\ge0$ | [13](#13-range-of-a-quotient) |
| cubic, sums of powers | Vieta with signs $-,+,-$; Newton | [14](#14-cubic-equations) |

</details>

---

<a id="1-what-is-a-quadratic-equation"></a>
## 1. What is a quadratic equation?

![1. What is a quadratic equation?](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{ax^2+bx+c=0,\qquad a\ne0}$$

A **root** is a value of $x$ that makes the equation true. There are at most two real roots.

| Form | Shows at once |
|---|---|
| $ax^2+bx+c$ | the height $c$ at $x=0$ |
| $a(x-\alpha)(x-\beta)$ | the roots |
| $a(x-h)^2+k$ | the vertex $(h,k)$ |

> [!WARNING]
> If a letter stands in front of $x^2$, for example $(k-1)x^2+\dots$, ask first: can it be $0$? Then the equation is linear.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- The highest power is $2$, or a number should be a root.

**When does it fail?** If $a$ can be $0$, it may be linear: look at this case alone.

**Do not mix it up with.** **Root:** makes it zero. **Solution set:** all roots.

**Small example.** Is $2$ a root of $x^2-3x+2$?

$4-6+2=0$: yes.

**30-second question.** How many roots at most?

<details><summary>Answer</summary>

Two.

</details>

</details>

📖 [Lesson 1: Complete the square](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA2](./06-iit-jee.md#ja2) [JA10](./06-iit-jee.md#ja10)

---

<a id="2-three-ways-to-solve"></a>
## 2. Three ways to solve

![2. Three ways to solve](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**1. Factorise.** Find two numbers with product $ac$ and sum $b$. $6x^2+x-2$: $4$ and $-3$.

**2. Complete the square.** $x^2-6x+7=(x-3)^2-2$. Half of the middle number goes into the bracket.

**3. The formula** always works:
$$\boxed{x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}}$$

> [!TIP]
> Try to factorise for ten seconds. If it does not work, use the formula.

> [!WARNING]
> $x^2=4x$: do not divide by $x$. You would lose the root $0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- "Solve".

**When does it fail?** Never divide by $x$: you lose the root $0$.

**Do not mix it up with.** Small whole numbers: factorise. Otherwise: formula.

**Small example.** $x^2=5x$?

$x(x-5)=0$: $0$, $5$.

**30-second question.** $x^2+6x$: what completes the square?

<details><summary>Answer</summary>

$9$.

</details>

</details>

📖 [Lesson 1: Complete the square](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA2](./06-iit-jee.md#ja2) [JA10](./06-iit-jee.md#ja10)

---

<a id="3-the-discriminant"></a>
## 3. The discriminant

![3. The discriminant](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{D=b^2-4ac}$$

| $D$ | Roots ($a,b,c$ real) |
|---|---|
| $D>0$ | two different real roots |
| $D=0$ | two equal real roots, $x=-\dfrac b{2a}$ |
| $D<0$ | no real roots; two conjugate complex ones |

For **rational** $a,b,c$: the roots are rational exactly when $D$ is the square of a rational number. Otherwise irrational roots come in pairs $p\pm\sqrt q$.

> [!TIP]
> $a$ and $c$ with opposite signs: $D>0$ without calculation.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- "Equal", "real", "rational", "no real roots".

**When does it fail?** $D$ tells the kind of roots, not their sign.

**Do not mix it up with.** $D\gt0$: two. $D=0$: one double. $D\lt0$: none real.

**Small example.** $x^2-6x+k$ with equal roots?

$36=4k$: $k=9$.

**30-second question.** $D=49$, rational coefficients: roots?

<details><summary>Answer</summary>

Rational.

</details>

</details>

📖 [Lesson 2: The judge under the root](./00-learn.md#l2) · ✏️ [B5](./02-solved-numericals.md#b5) [B9](./02-solved-numericals.md#b9) [M6](./02-solved-numericals.md#m6) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM9](./06-iit-jee.md#jm9) [JA1](./06-iit-jee.md#ja1)

---

<a id="4-sum-and-product-of-the-roots"></a>
## 4. Sum and product of the roots

![4. Sum and product of the roots](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\alpha+\beta=-\frac ba,\qquad\alpha\beta=\frac ca}$$

**Why?** $a(x-\alpha)(x-\beta)=ax^2-a(\alpha+\beta)x+a\alpha\beta$. Compare the coefficients.

With $s=\alpha+\beta$ and $p=\alpha\beta$:

| Wanted | Formula |
|---|---|
| $\alpha^2+\beta^2$ | $s^2-2p$ |
| $\alpha^3+\beta^3$ | $s^3-3ps$ |
| $(\alpha-\beta)^2$ | $s^2-4p$ |
| $\dfrac1\alpha+\dfrac1\beta$ | $\dfrac sp$ |
| $\dfrac\alpha\beta+\dfrac\beta\alpha$ | $\dfrac{s^2-2p}p$ |

> [!IMPORTANT]
> "Without solving" means: write the expression with $s$ and $p$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Expressions with $\alpha$ and $\beta$.

**When does it fail?** Do not solve the equation first.

**Do not mix it up with.** $\alpha^2+\beta^2=s^2-2p$. $(\alpha-\beta)^2=s^2-4p$.

**Small example.** $x^2-3x+1$: $\dfrac1\alpha+\dfrac1\beta$?

$\dfrac sp=3$.

**30-second question.** $\alpha^3+\beta^3$?

<details><summary>Answer</summary>

$s^3-3ps$.

</details>

</details>

📖 [Lesson 3: Sum and product: roots without solving](./00-learn.md#l3) · ✏️ [B6](./02-solved-numericals.md#b6) [B8](./02-solved-numericals.md#b8) [M1](./02-solved-numericals.md#m1) [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4) [A9](./02-solved-numericals.md#a9) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7)

---

<a id="5-building-an-equation-changin"></a>
## 5. Building an equation, changing the roots

![5. Building an equation, changing the roots](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

From the roots: $x^2-sx+p=0$.

New roots from old ones: call the new root $y$, solve for the old $x$, and put it in.

| New roots | Replace $x$ by |
|---|---|
| $\alpha+k,\ \beta+k$ | $x-k$ |
| $k\alpha,\ k\beta$ | $\dfrac xk$ |
| $\dfrac1\alpha,\ \dfrac1\beta$ | $\dfrac1x$ (coefficients backwards) |
| $-\alpha,\ -\beta$ | $-x$ |

> [!WARNING]
> Use the **inverse**. Roots $2$ larger: replace $x$ by $x-2$, not $x+2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- New roots are made from old ones.

**When does it fail?** For $y=2x+1$ put in $x=\dfrac{y-1}2$, not $2x+1$.

**Do not mix it up with.** The sum has a **minus** in $x^2-sx+p$.

**Small example.** Roots $3$ times as large: $x^2-4x+1$?

$x^2-12x+9$.

**30-second question.** Reciprocal roots of $ax^2+bx+c$?

<details><summary>Answer</summary>

$cx^2+bx+a$.

</details>

</details>

📖 [Lesson 4: New equations from old ones](./00-learn.md#l4) · ✏️ [B7](./02-solved-numericals.md#b7) [M2](./02-solved-numericals.md#m2) [M14](./02-solved-numericals.md#m14) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA3](./06-iit-jee.md#ja3) [JA9](./06-iit-jee.md#ja9)

---

<a id="6-the-parabola"></a>
## 6. The parabola

![6. The parabola](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y=ax^2+bx+c$ is a parabola. $a>0$: open upward. $a<0$: open downward. A large $|a|$ makes it narrow.
$$\boxed{\text{vertex}\ \left(-\frac b{2a},\ -\frac D{4a}\right)}$$

- Axis: $x=-\dfrac b{2a}$, exactly in the middle between the roots.
- $c$ is the height at $x=0$, and $a+b+c$ is the height at $x=1$.

> [!TIP]
> Sign of $b$: vertex right of the $y$-axis means $a$ and $b$ have **opposite** signs. Vertex left: the same sign.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A picture, or signs of coefficients.

**When does it fail?** The sign of $b$ comes from the vertex **and** $a$.

**Do not mix it up with.** $c$: height at $0$. $a+b+c$: height at $1$.

**Small example.** Vertex of $x^2-2x+5$?

$(1,4)$.

**30-second question.** Opens down, no real roots: sign of $y$?

<details><summary>Answer</summary>

Always negative.

</details>

</details>

📖 [Lesson 5: The parabola and its three numbers](./00-learn.md#l5) · ✏️ [B10](./02-solved-numericals.md#b10) [A3](./02-solved-numericals.md#a3) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-greatest-and-least-value"></a>
## 7. Greatest and least value

![7. Greatest and least value](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For all real $x$ the extreme value is at the vertex:

| | Value at $x=-\dfrac b{2a}$ |
|---|---|
| $a>0$ | **least** value $-\dfrac D{4a}$, no greatest |
| $a<0$ | **greatest** value $-\dfrac D{4a}$, no least |

**On an interval** $[p,q]$: compare the two ends, and the vertex if it lies inside.

**Example:** $x^2-4x+7$ on $[0,3]$: least $3$ at $x=2$, greatest $7$ at $x=0$.

> [!TIP]
> Sum fixed → product greatest for equal parts. With sum $s$: at most $\dfrac{s^2}4$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- "Greatest", "least", "largest area".

**When does it fail?** If $x$ is limited, the vertex may lie outside: then look at the ends.

**Do not mix it up with.** $a\gt0$: least value. $a\lt0$: greatest.

**Small example.** Greatest of $6x-x^2$?

$9-(x-3)^2$: $9$.

**30-second question.** Where is it reached?

<details><summary>Answer</summary>

At the vertex.

</details>

</details>

📖 [Lesson 6: Greatest and least](./00-learn.md#l6) · ✏️ [B11](./02-solved-numericals.md#b11) [M13](./02-solved-numericals.md#m13) [A8](./02-solved-numericals.md#a8) [A15](./02-solved-numericals.md#a15) · 🎓 [JM7](./06-iit-jee.md#jm7)

---

<a id="8-the-sign-of-a-quadratic"></a>
## 8. The sign of a quadratic

![8. The sign of a quadratic](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Outside** the roots $ax^2+bx+c$ has the sign of $a$. **Between** the roots it has the opposite sign.

| Always, for every real $x$ | Condition |
|---|---|
| $ax^2+bx+c>0$ | $a>0$ and $D<0$ |
| $ax^2+bx+c\ge0$ | $a>0$ and $D\le0$ |
| $ax^2+bx+c<0$ | $a<0$ and $D<0$ |

$$\boxed{D<0:\ \text{the sign of } a \text{ everywhere}}$$

> [!WARNING]
> "Always positive" needs $D<0$, not $D>0$. The parabola must not touch the axis.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "For every real $x$".

**When does it fail?** $D\gt0$ is wrong here: then the curve cuts the axis.

**Do not mix it up with.** Always positive: $a\gt0$, $D\lt0$. Always negative: $a\lt0$, $D\lt0$.

**Small example.** $x^2+x+1$?

$D=-3$: always positive.

**30-second question.** $x^2-4x+4\gt0$ for all $x$?

<details><summary>Answer</summary>

No, zero at $2$.

</details>

</details>

📖 [Lesson 7: Where is it positive?](./00-learn.md#l7) · ✏️ [B14](./02-solved-numericals.md#b14) [M6](./02-solved-numericals.md#m6) [A10](./02-solved-numericals.md#a10) · 🎓 [JA6](./06-iit-jee.md#ja6) [JA8](./06-iit-jee.md#ja8)

---

<a id="9-quadratic-and-rational-inequ"></a>
## 9. Quadratic and rational inequalities

![9. Quadratic and rational inequalities](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Bring everything to one side.
2. Factorise. Mark the zeros of numerator and denominator on a number line.
3. Find the signs from right to left. At an even power the sign stays.
4. $\ge$ or $\le$: zeros of the numerator belong to it, zeros of the denominator never.

**Example:** $\dfrac{x+1}{x-2}\ge2\Rightarrow\dfrac{5-x}{x-2}\ge0\Rightarrow2<x\le5$.

> [!WARNING]
> Do not multiply by $x-2$: its sign is unknown. You may multiply by an expression that is always positive, such as $x^2-x+1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- An inequality sign and a quadratic or a fraction.

**When does it fail?** Never multiply by something whose sign you do not know.

**Do not mix it up with.** Opens upward: negative **between** the roots, positive outside.

**Small example.** $x^2\lt16$?

$-4\lt x\lt4$.

**30-second question.** Is a zero of the denominator ever allowed?

<details><summary>Answer</summary>

Never.

</details>

</details>

📖 [Lesson 7: Where is it positive?](./00-learn.md#l7), [Lesson 8: The wavy line](./00-learn.md#l8) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [M9](./02-solved-numericals.md#m9) [A10](./02-solved-numericals.md#a10) · 🎓 [JA6](./06-iit-jee.md#ja6) [JA8](./06-iit-jee.md#ja8)

---

<a id="10-equations-that-hide-a-quadra"></a>
## 10. Equations that hide a quadratic

![10. Equations that hide a quadratic](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Equation | Put |
|---|---|
| $x^4-5x^2+4=0$ | $t=x^2\ge0$ |
| $9^x-4\cdot3^x+3=0$ | $t=3^x>0$ |
| $x^2-5\lvert x\rvert+6=0$ | $t=\lvert x\rvert\ge0$ |
| with $x^2+\frac1{x^2}$ and $x+\frac1x$ | $t=x+\frac1x$; $x^2+\frac1{x^2}=t^2-2$ |
| $(x+1)(x+2)(x+3)(x+4)=24$ | $t=x^2+5x$ (outer pair, inner pair) |
| $\sqrt{2x+3}=x$ | square, then **check** |

> [!WARNING]
> Go back from $t$ to $x$. And throw away values of $t$ that are not allowed.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- One expression appears twice.

**When does it fail?** $t$ is not the answer. Go back to $x$.

**Do not mix it up with.** Limits: $x^2\ge0$, $2^x\gt0$, $|x|\ge0$.

**Small example.** $x-5\sqrt x+6=0$?

$t=2,3$: $x=4,9$.

**30-second question.** When must you check?

<details><summary>Answer</summary>

After squaring.

</details>

</details>

📖 [Lesson 9: Quadratics in disguise](./00-learn.md#l9) · ✏️ [B15](./02-solved-numericals.md#b15) [M10](./02-solved-numericals.md#m10) [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [A6](./02-solved-numericals.md#a6) [A13](./02-solved-numericals.md#a13) [A14](./02-solved-numericals.md#a14) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JM8](./06-iit-jee.md#jm8)

---

<a id="11-where-do-the-roots-lie"></a>
## 11. Where do the roots lie?

![11. Where do the roots lie?](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f(x)=ax^2+bx+c$ with $a>0$. Draw the parabola and read off the conditions:

| Both roots (real) | Conditions |
|---|---|
| greater than $k$ | $D\ge0$, $-\dfrac b{2a}>k$, $f(k)>0$ |
| less than $k$ | $D\ge0$, $-\dfrac b{2a}<k$, $f(k)>0$ |
| between $k_1$ and $k_2$ | $D\ge0$, $k_1<-\dfrac b{2a}<k_2$, $f(k_1)>0$, $f(k_2)>0$ |
| $k$ lies **between** the roots | only $f(k)<0$ |
| exactly one root in $(k_1,k_2)$ | $f(k_1)\cdot f(k_2)<0$, and check the ends |

> [!IMPORTANT]
> For $a<0$ first divide by $a$. If $k$ lies between the roots, $D>0$ is automatic.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Roots compared with a number.

**When does it fail?** $f(k)\gt0$ alone is not enough for "both greater than $k$".

**Do not mix it up with.** $k$ **between** the roots: only $a\thinspace f(k)\lt0$.

**Small example.** Both roots of $x^2-6x+c$ greater than $1$: conditions?

$36-4c\ge0$, $3\gt1$, $c-5\gt0$: $5\lt c\le9$.

**30-second question.** Opposite signs: condition?

<details><summary>Answer</summary>

Product negative.

</details>

</details>

📖 [Lesson 10: Where do the roots lie?](./00-learn.md#l10) · ✏️ [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) [A11](./02-solved-numericals.md#a11) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="12-common-roots"></a>
## 12. Common roots

![12. Common roots](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$a_1x^2+b_1x+c_1=0$ and $a_2x^2+b_2x+c_2=0$

- **Both roots common:** $\dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}=\dfrac{c_1}{c_2}$
- **One common root:** $(c_1a_2-c_2a_1)^2=(b_1c_2-b_2c_1)(a_1b_2-a_2b_1)$

**In practice:** solve the easier equation, or subtract so that $x^2$ disappears.

> [!TIP]
> Rational coefficients and no rational roots ($D$ not a square): one common root means both are common. The same for real coefficients and $D<0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Two equations, "a common root".

**When does it fail?** The common root need not be the only root of each.

**Do not mix it up with.** One root common: subtract. Both common: coefficients proportional.

**Small example.** $x^2-3x+2$ and $x^2-5x+4$?

$2x-2=0$: $x=1$.

**30-second question.** How do you check?

<details><summary>Answer</summary>

Put it into both.

</details>

</details>

📖 [Lesson 11: One root in common](./00-learn.md#l11) · ✏️ [M5](./02-solved-numericals.md#m5) [A12](./02-solved-numericals.md#a12)

---

<a id="13-range-of-a-quotient"></a>
## 13. Range of a quotient

![13. Range of a quotient](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y=\dfrac{\text{quadratic}}{\text{quadratic}}$: which $y$ belong to a real $x$?

1. Look for common factors first.
2. Multiply out: a quadratic in $x$ with $y$ in its coefficients.
3. $D\ge0$ gives an inequality for $y$.
4. Check the $y$ that makes the $x^2$ term vanish.

**Example:** $y=\dfrac{x^2-3x+4}{x^2+3x+4}$: $(7y-1)(7-y)\ge0$, so $\dfrac17\le y\le7$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Quadratic over quadratic, "which values".

**When does it fail?** The value $y$ that removes $x^2$ needs its own look.

**Do not mix it up with.** $D(y)\ge0$ gives the range of $y$.

**Small example.** $\dfrac1{x^2+1}$?

$(0,1]$.

**30-second question.** Why $D\ge0$?

<details><summary>Answer</summary>

A real $x$ must exist.

</details>

</details>

📖 [Lesson 12: Range of a fraction](./00-learn.md#l12) · ✏️ [A4](./02-solved-numericals.md#a4)

---

<a id="14-cubic-equations"></a>
## 14. Cubic equations

![14. Cubic equations](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $ax^3+bx^2+cx+d=0$ with roots $\alpha,\beta,\gamma$:
$$\boxed{\sum\alpha=-\frac ba,\qquad\sum\alpha\beta=\frac ca,\qquad\alpha\beta\gamma=-\frac da}$$

The signs change: $-,+,-$.

- $\alpha^2+\beta^2+\gamma^2=\left(\sum\alpha\right)^2-2\sum\alpha\beta$
- If $\alpha+\beta+\gamma=0$: $\alpha^3+\beta^3+\gamma^3=3\alpha\beta\gamma$
- A cubic with real coefficients has at least one real root.

> [!TIP]
> Rational roots of $x^3+\dots$ with integer coefficients are divisors of the constant term. Try $\pm1$ first.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Three roots, or $\alpha^n$ with large $n$.

**When does it fail?** The middle sum has a **plus**: $\sum\alpha\beta=\dfrac ca$.

**Do not mix it up with.** Product: $-\dfrac da$.

**Small example.** $x^3-2x^2+5x-4$: product?

$4$.

**30-second question.** $x^2=x+1$: $x^3$?

<details><summary>Answer</summary>

$x^2+x=2x+1$.

</details>

</details>

📖 [Lesson 13: Cubics, and sums of high powers](./00-learn.md#l13) · ✏️ [M15](./02-solved-numericals.md#m15) [A5](./02-solved-numericals.md#a5) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Solving | [B1](./02-solved-numericals.md#b1--factorising), [B3](./02-solved-numericals.md#b3--completing-the-square), [B4](./02-solved-numericals.md#b4--the-formula) | [M10](./02-solved-numericals.md#m10--root-equation), [M11](./02-solved-numericals.md#m11--exponential-in-disguise) | [A6](./02-solved-numericals.md#a6--equation-with-modulus), [A13](./02-solved-numericals.md#a13--nested-roots) |
| Discriminant | [B5](./02-solved-numericals.md#b5--nature-of-the-roots), [B9](./02-solved-numericals.md#b9--equal-roots) | [M6](./02-solved-numericals.md#m6--real-for-all), [P20](./03-practice.md#p20--real-roots) | [A10](./02-solved-numericals.md#a10--two-conditions-on-a-parameter) |
| Sum and product | [B6](./02-solved-numericals.md#b6--sum-and-product), [B8](./02-solved-numericals.md#b8--sum-of-squares) | [M1](./02-solved-numericals.md#m1--cubes-and-reciprocals), [M3](./02-solved-numericals.md#m3--ratio-of-roots), [M4](./02-solved-numericals.md#m4--difference-of-roots) | [A5](./02-solved-numericals.md#a5--newtons-trick), [A15](./02-solved-numericals.md#a15--smallest-sum-of-squares) |
| New roots | [B7](./02-solved-numericals.md#b7--equation-from-roots) | [M2](./02-solved-numericals.md#m2--new-roots), [P17](./03-practice.md#p17--reciprocal-roots) | [P41](./03-practice.md#p41--integer-roots) |
| Parabola and vertex | [B10](./02-solved-numericals.md#b10--vertex), [B11](./02-solved-numericals.md#b11--smallest-value) | [M13](./02-solved-numericals.md#m13--largest-area) | [A3](./02-solved-numericals.md#a3--statements-from-a-graph), [P44](./03-practice.md#p44--least-value-in-an-interval) |
| Sign and inequalities | [B12](./02-solved-numericals.md#b12--inequality), [B14](./02-solved-numericals.md#b14--always-positive) | [M9](./02-solved-numericals.md#m9--rational-inequality), [P22](./03-practice.md#p22--double-inequality) | [A10](./02-solved-numericals.md#a10--two-conditions-on-a-parameter), [P43](./03-practice.md#p43--both-conditions) |
| Position of the roots | [P31](./03-practice.md#p31--between-the-roots) | [M7](./02-solved-numericals.md#m7--both-roots-positive), [M8](./02-solved-numericals.md#m8--opposite-signs) | [A1](./02-solved-numericals.md#a1--between-two-numbers), [A2](./02-solved-numericals.md#a2--three-between-two), [A11](./02-solved-numericals.md#a11--roots-larger-than-a-number) |
| Common roots | [B1](./02-solved-numericals.md#b1--factorising) | [M5](./02-solved-numericals.md#m5--common-root) | [A12](./02-solved-numericals.md#a12--common-root-in-general) |
| Range | [P33](./03-practice.md#p33--range) | [A4](./02-solved-numericals.md#a4--range-of-a-quotient) | [A8](./02-solved-numericals.md#a8--greatest-of-a-product) |
| Cubic | [B6](./02-solved-numericals.md#b6--sum-and-product) | [P27](./03-practice.md#p27--cubic-relations) | [M15](./02-solved-numericals.md#m15--three-relations) |
| Hidden quadratics | [B15](./02-solved-numericals.md#b15--hidden-quadratic) | [M12](./02-solved-numericals.md#m12--reciprocal-equation) | [A8](./02-solved-numericals.md#a8--greatest-of-a-product), [A14](./02-solved-numericals.md#a14--how-many-solutions), [P40](./03-practice.md#p40--product-of-four) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $D$ tells the kind of roots, $-\frac ba$ and $\frac ca$ give sum and product without solving. The graph is a parabola with the vertex at $-\frac b{2a}$. Outside the roots the expression has the sign of $a$. For the position of roots draw the parabola and read off $D$, vertex and the values at the borders.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
