# Quadratic Equations — Concepts

> **Class 11 · Maths · Chapter 2** — roots, discriminant, sum and product, parabola, sign, inequalities, position of the roots
> **Prerequisites:** factorising and simple equations from Class 10
> **JEE weightage:** High: one or two direct questions a year in JEE Main. The discriminant and the sign of a quadratic return in nearly every other chapter.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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
