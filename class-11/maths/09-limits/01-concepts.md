# Limits and Derivatives — Concepts

> **Class 11 · Maths · Chapter 9** — what a limit is, 0/0, standard limits, infinity, 1 to the infinity, squeeze, first derivatives
> **Prerequisites:** factorising, trigonometric identities, exponent and logarithm, binomial series
> **JEE weightage:** High: one question a year in JEE Main directly, and the entrance to all of calculus in Class 12.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [What a limit is](#1-what-a-limit-is)
2. [From the left and from the right](#2-from-the-left-and-from-the-r)
3. [Rules and forms](#3-rules-and-forms)
4. [Zero over zero with algebra](#4-zero-over-zero-with-algebra)
5. [The sine limit](#5-the-sine-limit)
6. [Exponential and logarithm](#6-exponential-and-logarithm)
7. [x goes to infinity](#7-x-goes-to-infinity)
8. [The squeeze](#8-the-squeeze)
9. [The derivative: slope at one point](#9-the-derivative-slope-at-one)
10. [First rules of derivatives](#10-first-rules-of-derivatives)

**Advanced (JEE Main & Advanced depth):**

11. [One to the infinity](#11-one-to-the-infinity)
12. [Series: when everything cancels](#12-series-when-everything-cance)
13. [L'Hôpital's rule](#13-l-h-pital-s-rule)
14. [Limits of sums and of sequences](#14-limits-of-sums-and-of-sequen)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Limits and Derivatives concept map](./assets/cards/c0.webp)

---

<a id="1-what-a-limit-is"></a>
## 1. What a limit is

![1. What a limit is](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\lim_{x\to a}f(x)=L$$
means: if $x$ comes close to $a$ (but is **not** $a$), $f(x)$ comes as close to $L$ as you like.

The limit does not ask what happens **at** $a$. $f(a)$ may be missing or may have another value.

**Example:** $f(x)=\dfrac{x^2-9}{x-3}$ has no value at $3$. But near $3$ it is $x+3$, so the limit is $6$.

> [!TIP]
> First step always: put $x=a$ in. If a normal number comes out of a normal formula, that is the limit.

</details>

---

<a id="2-from-the-left-and-from-the-r"></a>
## 2. From the left and from the right

![2. From the left and from the right](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\displaystyle\lim_{x\to a^-}$: only $x<a$. $\displaystyle\lim_{x\to a^+}$: only $x>a$.
$$\boxed{\text{The limit exists}\iff\text{left limit}=\text{right limit (finite)}}$$

**When must you look at both sides?**

- $|x|$ at the point where the inside is $0$
- $[x]$ and $\lbrace x\rbrace$ at integers
- different formulas left and right
- $\dfrac1x$, $2^{1/x}$ at $0$

> [!TIP]
> Put $x=a-h$ and $x=a+h$ with $h>0$, $h\to0$.

</details>

---

<a id="3-rules-and-forms"></a>
## 3. Rules and forms

![3. Rules and forms](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If both limits exist (finite): the limit of a sum, product, quotient is the sum, product, quotient of the limits (denominator limit $\ne0$).

**Indeterminate forms:** here you can say nothing yet, you must work:
$$\frac00,\quad\frac\infty\infty,\quad0\cdot\infty,\quad\infty-\infty,\quad1^\infty,\quad0^0,\quad\infty^0$$

| Not indeterminate | Result |
|---|---|
| $\dfrac{5}{\infty}$ | $0$ |
| $\dfrac{5}{0}$ | $\pm\infty$ or none: look at the signs |
| $\dfrac0\infty$ | $0$ |

> [!WARNING]
> $\frac00$ is not $0$ and not $1$. It is the message "do something first".

</details>

---

<a id="4-zero-over-zero-with-algebra"></a>
## 4. Zero over zero with algebra

![4. Zero over zero with algebra](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | Do |
|---|---|
| polynomials | take out $(x-a)$ from both |
| square roots | multiply by the conjugate |
| $x^n-a^n$ | the power limit |
| fractions in fractions | one common denominator |

$$\boxed{\lim_{x\to a}\frac{x^n-a^n}{x-a}=na^{n-1}}$$

**Example:** $\dfrac{x^5-32}{x-2}\to5\cdot2^4=80$.

> [!IMPORTANT]
> Unknown constants: if the denominator goes to $0$ and the limit is finite, the numerator must go to $0$ too. That is your first equation.

</details>

---

<a id="5-the-sine-limit"></a>
## 5. The sine limit

![5. The sine limit](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lim_{x\to0}\frac{\sin x}x=1}$$
$$\boxed{\lim_{x\to0}\frac{\tan x}x=1}$$
$$\boxed{\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12}$$

The same angle must stand above and below: $\dfrac{\sin5x}x=5\cdot\dfrac{\sin5x}{5x}\to5$.

If $x\to a$, put $x=a+h$ first.

> [!WARNING]
> $\displaystyle\lim_{x\to\infty}\frac{\sin x}x=0$, not $1$. And with degrees $\dfrac{\sin x^\circ}x\to\dfrac\pi{180}$.

</details>

---

<a id="6-exponential-and-logarithm"></a>
## 6. Exponential and logarithm

![6. Exponential and logarithm](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lim_{x\to0}\frac{e^x-1}x=1,\qquad\lim_{x\to0}\frac{a^x-1}x=\ln a,\qquad\lim_{x\to0}\frac{\ln(1+x)}x=1}$$

Again: exactly the same expression above and below, and it must go to $0$.

**Example:** $\dfrac{3^x-2^x}x=\dfrac{3^x-1}x-\dfrac{2^x-1}x\to\ln\dfrac32$.

> [!TIP]
> Subtract and add $1$: the most useful trick with exponentials.

</details>

---

<a id="7-x-goes-to-infinity"></a>
## 7. x goes to infinity

![7. x goes to infinity](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Divide numerator and denominator by the **highest power** of the denominator. $\dfrac1x,\dfrac1{x^2}\to0$.

| Degrees | Limit for $x\to\infty$ |
|---|---|
| above $<$ below | $0$ |
| equal | ratio of the leading coefficients |
| above $>$ below | $\pm\infty$ |

- $\infty-\infty$ with roots: conjugate. $\sqrt{x^2+6x}-x\to3$.
- Exponentials: divide by the largest base.
- **Who wins?** For $x\to\infty$: $\ln x\ll x^n\ll e^x$.

> [!WARNING]
> $x\to-\infty$: $\sqrt{x^2}=-x$. Or put $x=-t$ with $t\to+\infty$.

</details>

---

<a id="8-the-squeeze"></a>
## 8. The squeeze

![8. The squeeze](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If $g(x)\le f(x)\le h(x)$ near $a$ and $g,h\to L$, then $f\to L$ too.

- (goes to $0$) $\times$ (bounded) $\to0$: $x\sin\dfrac1x\to0$
- Greatest integer: $u-1<[u]\le u$, so $x\left[\dfrac1x\right]\to1$

> [!TIP]
> $\sin$ and $\cos$ of something wild are still between $-1$ and $1$.

</details>

---

<a id="9-the-derivative-slope-at-one"></a>
## 9. The derivative: slope at one point

![9. The derivative: slope at one point](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The secant through two points has the slope $\dfrac{f(a+h)-f(a)}h$. Let $h\to0$:
$$\boxed{f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h}$$

This is the slope of the **tangent**, and the **speed** if $f$ is a way and $x$ the time.

**Example** $f=x^2$: $\dfrac{(x+h)^2-x^2}h=2x+h\to2x$.

> [!NOTE]
> $|x|$ has no derivative at $0$: left slope $-1$, right slope $1$.

</details>

---

<a id="10-first-rules-of-derivatives"></a>
## 10. First rules of derivatives

![10. First rules of derivatives](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $f$ | $f'$ | $f$ | $f'$ |
|---|---|---|---|
| $c$ | $0$ | $\sin x$ | $\cos x$ |
| $x^n$ | $nx^{n-1}$ | $\cos x$ | $-\sin x$ |
| $e^x$ | $e^x$ | $\tan x$ | $\sec^2x$ |
| $\ln x$ | $\dfrac1x$ | $\sqrt x$ | $\dfrac1{2\sqrt x}$ |

$$\boxed{(uv)'=u'v+uv',\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}}$$

Sums: term by term. A factor stays: $(5f)'=5f'$.

**Tangent** at $x=a$: $y-f(a)=f'(a)(x-a)$.

> [!WARNING]
> $(uv)'$ is not $u'v'$. In the quotient rule the order in the numerator matters.

</details>

---

<a id="11-one-to-the-infinity"></a>
## 11. One to the infinity

![11. One to the infinity](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f\to1$ and $g\to\infty$:
$$\boxed{\lim f^{\thinspace g}=e^{\lim(f-1)\thinspace g}}$$

The model: $\displaystyle\lim_{x\to0}(1+x)^{1/x}=e$ and $\displaystyle\lim_{n\to\infty}\left(1+\frac kn\right)^n=e^k$.

**Example:** $\left(\dfrac{x+3}{x-1}\right)^x$: $(f-1)g=\dfrac{4x}{x-1}\to4$, so $e^4$.

> [!WARNING]
> Check first that the base really goes to $1$. $(2+x)^{1/x}$ is not of this kind.

> [!TIP]
> $0^0$ and $\infty^0$: write $f^g=e^{g\ln f}$.

</details>

---

<a id="12-series-when-everything-cance"></a>
## 12. Series: when everything cancels

![12. Series: when everything cancels](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Function | Near $0$ |
|---|---|
| $\sin x$ | $x-\dfrac{x^3}6+\cdots$ |
| $\cos x$ | $1-\dfrac{x^2}2+\dfrac{x^4}{24}-\cdots$ |
| $\tan x$ | $x+\dfrac{x^3}3+\cdots$ |
| $e^x$ | $1+x+\dfrac{x^2}2+\dfrac{x^3}6+\cdots$ |
| $\ln(1+x)$ | $x-\dfrac{x^2}2+\dfrac{x^3}3-\cdots$ |
| $(1+x)^n$ | $1+nx+\dfrac{n(n-1)}2x^2+\cdots$ |

Look at the power in the denominator. Go **up to this power** in the numerator.

**Example:** $\dfrac{x-\sin x}{x^3}=\dfrac{\frac{x^3}6-\cdots}{x^3}\to\dfrac16$.

> [!IMPORTANT]
> In a **product** you may replace $\sin x$ by $x$. In a **difference** you may not: $\tan x-\sin x$ would become $0$.

</details>

---

<a id="13-l-h-pital-s-rule"></a>
## 13. L'Hôpital's rule

![13. L'Hôpital's rule](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If $\dfrac fg$ has the form $\dfrac00$ or $\dfrac\infty\infty$ and the limit on the right exists (or is $\pm\infty$):
$$\boxed{\lim\frac fg=\lim\frac{f'}{g'}}$$

Differentiate above and below **separately**. Repeat if it is still $\frac00$.

**Example:** $\dfrac{e^x-1-x}{x^2}\to\dfrac{e^x-1}{2x}\to\dfrac{e^x}2\to\dfrac12$.

> [!WARNING]
> Check the form **before every step**. $\dfrac{1+x}x$ at $0$ is not $\frac00$, the rule does not apply.

</details>

---

<a id="14-limits-of-sums-and-of-sequen"></a>
## 14. Limits of sums and of sequences

![14. Limits of sums and of sequences](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The number of terms grows with $n$: first write **one** formula, then take the limit.

| Sum | Limit |
|---|---|
| $\dfrac{1+2+\dots+n}{n^2}$ | $\dfrac12$ |
| $\dfrac{1^2+2^2+\dots+n^2}{n^3}$ | $\dfrac13$ |
| $\dfrac{1^3+2^3+\dots+n^3}{n^4}$ | $\dfrac14$ |
| $\displaystyle\sum\dfrac1{k(k+1)}$ | $1$ |
| infinite GP, $\lvert r\rvert<1$ | $\dfrac a{1-r}$ |

> [!WARNING]
> "Every term goes to $0$, so the sum goes to $0$" is wrong if the number of terms grows.

</details>

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Put in, factorise | [B1](./02-solved-numericals.md#b1--just-put-it-in), [B2](./02-solved-numericals.md#b2--factorise), [B7](./02-solved-numericals.md#b7--power-form) | [M8](./02-solved-numericals.md#m8--find-the-constants), [P22](./03-practice.md#p22--constants) | [A9](./02-solved-numericals.md#a9--hidden-derivative) |
| Conjugate | [B3](./02-solved-numericals.md#b3--conjugate), [P8](./03-practice.md#p8--root) | [P18](./03-practice.md#p18--two-roots), [P24](./03-practice.md#p24--difference-of-roots) | [P43](./03-practice.md#p43--nested-roots) |
| Left and right | [B4](./02-solved-numericals.md#b4--left-and-right) | [M9](./02-solved-numericals.md#m9--piecewise-function), [M10](./02-solved-numericals.md#m10--greatest-integer) | [A4](./02-solved-numericals.md#a4--statements-about-one-sided-limits), [A10](./02-solved-numericals.md#a10--fractional-part) |
| Sine limits | [B5](./02-solved-numericals.md#b5--standard-sine), [B6](./02-solved-numericals.md#b6--sine-over-sine) | [M1](./02-solved-numericals.md#m1--one-minus-cosine), [M2](./02-solved-numericals.md#m2--tangent-minus-sine), [M3](./02-solved-numericals.md#m3--move-to-zero), [M4](./02-solved-numericals.md#m4--degrees) | [A1](./02-solved-numericals.md#a1--cosine-of-a-cosine), [P31](./03-practice.md#p31--third-order) |
| Exponential | [B9](./02-solved-numericals.md#b9--exponential), [B10](./02-solved-numericals.md#b10--logarithm) | [M11](./02-solved-numericals.md#m11--exponentials-with-different-bases), [P20](./03-practice.md#p20--quotient) | [P38](./03-practice.md#p38--logarithm) |
| Infinity | [B8](./02-solved-numericals.md#b8--infinity), [P7](./03-practice.md#p7--at-infinity) | [M5](./02-solved-numericals.md#m5--difference-of-roots-at-infinity) | [A12](./02-solved-numericals.md#a12--root-at-infinity-with-a-sign), [P41](./03-practice.md#p41--left-minus-infinity) |
| One to the infinity | [P21](./03-practice.md#p21--power-of-a-sum) | [M6](./02-solved-numericals.md#m6--one-to-the-infinity), [M7](./02-solved-numericals.md#m7--fraction-to-the-power) | [A5](./02-solved-numericals.md#a5--mean-of-powers), [P37](./03-practice.md#p37--one-to-infinity) |
| Squeeze | [B15](./02-solved-numericals.md#b15--zero-times-bounded) | [P35](./03-practice.md#p35--which-are-true) | [A14](./02-solved-numericals.md#a14--squeeze-with-the-greatest-integer) |
| Series, L'Hôpital | [P32](./03-practice.md#p32--second-order) | [P33](./03-practice.md#p33--cotangent) | [A2](./02-solved-numericals.md#a2--series-needed), [A3](./02-solved-numericals.md#a3--three-constants) |
| Sums | [P29](./03-practice.md#p29--sum-over-square) | [M15](./02-solved-numericals.md#m15--sum-in-the-numerator), [P28](./03-practice.md#p28--geometric-sum) | [A11](./02-solved-numericals.md#a11--product-of-cosines), [P42](./03-practice.md#p42--sum-of-fractions) |
| Derivative as a limit | [B12](./02-solved-numericals.md#b12--first-principle) | [M13](./02-solved-numericals.md#m13--derivative-of-sine), [M14](./02-solved-numericals.md#m14--limit-as-a-derivative) | [P39](./03-practice.md#p39--hidden-derivative), [P40](./03-practice.md#p40--product-at-one) |
| Rules | [B13](./02-solved-numericals.md#b13--differentiate-a-polynomial), [B14](./02-solved-numericals.md#b14--tangent) | [M12](./02-solved-numericals.md#m12--product-rule), [P26](./03-practice.md#p26--quotient-rule) | [A13](./02-solved-numericals.md#a13--function-from-its-limit), [P44](./03-practice.md#p44--tangent-through-a-point) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> Put the number in. If $\frac00$ appears: factorise, use the conjugate, or make $\frac{\sin u}u$, $\frac{e^u-1}u$ with the same $u$. At infinity divide by the highest power. $1^\infty$ gives $e^{\lim(f-1)g}$. If everything cancels, use series. The derivative is the limit of the slope of the secant.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
