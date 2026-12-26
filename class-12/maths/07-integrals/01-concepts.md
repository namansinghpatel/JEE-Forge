# Integrals — Concepts

> **Class 12 · Maths · Chapter 7** — from the backwards derivative to substitution, partial fractions, by parts, definite integrals and their tricks
> **Prerequisites:** all rules of differentiation (Class 12, Ch 5), trigonometric identities (Class 11), completing the square, inverse trigonometric functions (Class 12, Ch 2)
> **JEE weightage:** Very high: two or three questions in every JEE Main paper, mostly **definite** integrals with a property. In Advanced: limits of sums, functions defined by an integral, estimates, clever substitutions.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [The way back](#1-the-way-back)
2. [The table](#2-the-table)
3. [Substitution](#3-substitution)
4. [Powers of sine and cosine](#4-powers-of-sine-and-cosine)
5. [Quadratic forms](#5-quadratic-forms)
6. [Partial fractions](#6-partial-fractions)
7. [By parts](#7-by-parts)
8. [The definite integral](#8-the-definite-integral)
9. [Properties that save work](#9-properties-that-save-work)
10. [Which method?](#10-which-method)

**Advanced (JEE Main & Advanced depth):**

11. [Derivative of an integral](#11-derivative-of-an-integral)
12. [Limit of a sum](#12-limit-of-a-sum)
13. [Bars, brackets, periods](#13-bars-brackets-periods)
14. [Reduction formulas](#14-reduction-formulas)
15. [Special substitutions](#15-special-substitutions)
16. [Estimates](#16-estimates)
17. [Inverse function, infinite limits](#17-inverse-function-infinite-li)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Integrals concept map](./assets/cards/c0.webp)

---

<a id="1-the-way-back"></a>
## 1. The way back

![1. The way back](./assets/cards/c1.webp)

🎬 **Moving picture.** All curves have the same slope at the same place. Only C moves them up or down.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\int f(x)dx=F(x)+C\quad\Leftrightarrow\quad F'(x)=f(x)}$$

- sums and constant factors may be taken apart
- products and quotients may **not**
- one given point fixes $C$

> [!TIP]
> Test every answer: differentiate it.

</details>

---

<a id="2-the-table"></a>
## 2. The table

![2. The table](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $f$ | $\int f\thinspace dx$ | $f$ | $\int f\thinspace dx$ |
|---|---|---|---|
| $x^n,\ n\ne-1$ | $\frac{x^{n+1}}{n+1}$ | $\frac1x$ | $\ln\lvert x\rvert$ |
| $e^x$ | $e^x$ | $a^x$ | $\frac{a^x}{\ln a}$ |
| $\sin x$ | $-\cos x$ | $\cos x$ | $\sin x$ |
| $\sec^2x$ | $\tan x$ | $\mathrm{cosec}^2x$ | $-\cot x$ |
| $\sec x\tan x$ | $\sec x$ | $\mathrm{cosec}\thinspace x\cot x$ | $-\mathrm{cosec}\thinspace x$ |
| $\tan x$ | $-\ln\lvert\cos x\rvert$ | $\cot x$ | $\ln\lvert\sin x\rvert$ |
| $\sec x$ | $\ln\lvert\sec x+\tan x\rvert$ | $\mathrm{cosec}\thinspace x$ | $\ln\lvert\mathrm{cosec}\thinspace x-\cot x\rvert$ |

**Inside a linear term:** $\int f(ax+b)dx=\frac1aF(ax+b)+C$.

</details>

---

<a id="3-substitution"></a>
## 3. Substitution

![3. Substitution](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\int f(g(x))\thinspace g'(x)\thinspace dx=\int f(t)\thinspace dt,\qquad t=g(x)}$$

Look for a part whose **derivative** stands beside it.

- $\int\frac{g'}g dx=\ln|g|$, $\int\frac{g'}{\sqrt g}dx=2\sqrt g$, $\int g'e^gdx=e^g$
- roots $\sqrt{ax+b}$: put $t^2=ax+b$

> [!WARNING]
> $dx$ must be replaced, too. No $x$ may stay.

</details>

---

<a id="4-powers-of-sine-and-cosine"></a>
## 4. Powers of sine and cosine

![4. Powers of sine and cosine](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Form | Way |
|---|---|
| an odd power | keep one factor, change the rest with $\sin^2+\cos^2=1$ |
| both even | $\sin^2x=\frac{1-\cos2x}2$, $\cos^2x=\frac{1+\cos2x}2$ |
| $\sin ax\cos bx$ | product into a sum |
| $\tan^2x$ | $\sec^2x-1$ |
| $\sec^4x$ | $\sec^2x(1+\tan^2x)$, $t=\tan x$ |
| $\frac1{a\sin^2x+b\cos^2x}$ | divide by $\cos^2x$, $t=\tan x$ |

</details>

---

<a id="5-quadratic-forms"></a>
## 5. Quadratic forms

![5. Quadratic forms](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Integral | Result |
|---|---|
| $\int\frac{dx}{x^2+a^2}$ | $\frac1a\tan^{-1}\frac xa$ |
| $\int\frac{dx}{x^2-a^2}$ | $\frac1{2a}\ln\left\lvert\frac{x-a}{x+a}\right\rvert$ |
| $\int\frac{dx}{a^2-x^2}$ | $\frac1{2a}\ln\left\lvert\frac{a+x}{a-x}\right\rvert$ |
| $\int\frac{dx}{\sqrt{a^2-x^2}}$ | $\sin^{-1}\frac xa$ |
| $\int\frac{dx}{\sqrt{x^2\pm a^2}}$ | $\ln\lvert x+\sqrt{x^2\pm a^2}\rvert$ |
| $\int\sqrt{a^2-x^2}dx$ | $\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\sin^{-1}\frac xa$ |
| $\int\sqrt{x^2\pm a^2}dx$ | $\frac x2\sqrt{x^2\pm a^2}\pm\frac{a^2}2\ln\lvert x+\sqrt{x^2\pm a^2}\rvert$ |

First complete the square. **Linear term above:** $px+q=\lambda\cdot(\text{derivative of the quadratic})+\mu$.

</details>

---

<a id="6-partial-fractions"></a>
## 6. Partial fractions

![6. Partial fractions](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Degree above must be **smaller**; else divide first.

| Factor below | Terms |
|---|---|
| $(x-a)$ | $\frac A{x-a}$ |
| $(x-a)^2$ | $\frac A{x-a}+\frac B{(x-a)^2}$ |
| $x^2+bx+c$ without real zeros | $\frac{Ax+B}{x^2+bx+c}$ |

> [!TIP]
> **Cover up:** for $\frac{x}{(x-1)(x-2)}$ cover $(x-1)$, put $x=1$: $A=-1$. Cover $(x-2)$, put $x=2$: $B=2$.

Only $x^2$ inside: put $y=x^2$ for the splitting (not for the integration).

</details>

---

<a id="7-by-parts"></a>
## 7. By parts

![7. By parts](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\int u\thinspace v'dx=u\thinspace v-\int u'\thinspace v\thinspace dx}$$

Choose $u$ in the order **I L A T E**: inverse, logarithm, algebraic, trigonometric, exponential.

- alone: $\ln x$, $\tan^{-1}x$: take $v'=1$
- $e^{ax}\sin bx$: twice, then solve for the integral

$$\int e^{ax}\sin bx\thinspace dx=\frac{e^{ax}}{a^2+b^2}(a\sin bx-b\cos bx)$$

$$\boxed{\int e^x\left(f+f'\right)dx=e^xf+C}$$

</details>

---

<a id="8-the-definite-integral"></a>
## 8. The definite integral

![8. The definite integral](./assets/cards/c8.webp)

🎬 **Moving picture.** The right edge moves. The area grows with the height of the curve. Below the axis it shrinks.

![Moving picture: sweep](./assets/anim/sweep.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\int_a^bf(x)dx=F(b)-F(a)}$$

- it is a **number**: area above the axis minus area below
- $\int_a^a=0$, $\int_b^a=-\int_a^b$, $\int_a^b=\int_a^c+\int_c^b$
- the name of the variable does not matter

**Substitution:** change the limits, too, and never go back to $x$.

> [!WARNING]
> $\int_{-1}^1\frac{dx}{x^2}\ne-2$: the function has a gap at $0$.

</details>

---

<a id="9-properties-that-save-work"></a>
## 9. Properties that save work

![9. Properties that save work](./assets/cards/c9.webp)

🎬 **Moving picture.** The curve is turned over at the middle. The area stays the same, and both together make a rectangle.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\int_a^bf(x)dx=\int_a^bf(a+b-x)dx}$$

- write $I$ twice, **add**: often the sum is simple
- $\int_{-a}^a$: odd gives $0$; even gives $2\int_0^a$
- $\int_0^{2a}f=2\int_0^af$ if $f(2a-x)=f(x)$; $0$ if $f(2a-x)=-f(x)$
- $\int_a^b\dfrac{f(x)}{f(x)+f(a+b-x)}dx=\dfrac{b-a}2$

</details>

---

<a id="10-which-method"></a>
## 10. Which method?

![10. Which method?](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | Try |
|---|---|
| a function and its derivative | substitution |
| a fraction of polynomials | divide, then partial fractions |
| a quadratic, root of it | complete the square |
| two different kinds multiplied | by parts |
| $\sin$, $\cos$ only | identities, then $t=\tan x$ or $t=\tan\frac x2$ |
| limits that fit together ($0,\frac\pi2$; $-a,a$) | property with $a+b-x$ |

</details>

---

<a id="11-derivative-of-an-integral"></a>
## 11. Derivative of an integral

![11. Derivative of an integral](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac d{dx}\int_{u(x)}^{v(x)}f(t)dt=f(v)\thinspace v'-f(u)\thinspace u'}$$

- $\frac00$ with an integral above: L'Hôpital with this rule
- equation with $\int_0^xf$: differentiate it, and use $x=0$ for the constant
- $\int_0^1f(t)dt$ is a **number**: call it $c$

</details>

---

<a id="12-limit-of-a-sum"></a>
## 12. Limit of a sum

![12. Limit of a sum](./assets/cards/c12.webp)

🎬 **Moving picture.** More and thinner bars. Their sum comes nearer and nearer to the area.

![Moving picture: sumbars](./assets/anim/sumbars.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lim_{n\to\infty}\frac1n\sum_{r=1}^{n}f\left(\frac rn\right)=\int_0^1f(x)dx}$$

$\frac rn\to x$, $\frac1n\to dx$. Limits: first and last value of $\frac rn$. Products: take $\ln$ first.

</details>

---

<a id="13-bars-brackets-periods"></a>
## 13. Bars, brackets, periods

![13. Bars, brackets, periods](./assets/cards/c13.webp)

🎬 **Moving picture.** The absolute value folds the lower part up. Now all areas count plus.

![Moving picture: flip](./assets/anim/flip.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $|f|$: cut at the zeros of $f$
- $[f]$: cut where $f$ is a whole number
- $f$ with period $T$: $\int_0^{nT}f=n\int_0^Tf$ and $\int_a^{a+T}f=\int_0^Tf$
- $\int_0^n\lbrace x\rbrace dx=\frac n2$

</details>

---

<a id="14-reduction-formulas"></a>
## 14. Reduction formulas

![14. Reduction formulas](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\int_0^{\pi/2}\sin^nx\thinspace dx=\int_0^{\pi/2}\cos^nx\thinspace dx=\frac{n-1}n\cdot\frac{n-3}{n-2}\cdots$$

ends with $\frac\pi2$ for even $n$, with $1$ for odd $n$.
$$\int_0^{\pi/2}\sin^mx\cos^nx\thinspace dx=\frac{(m-1)(m-3)\cdots(n-1)(n-3)\cdots}{(m+n)(m+n-2)\cdots}\cdot\left(\frac\pi2\text{ if both even}\right)$$

$I_n=\int_0^{\pi/4}\tan^nx\thinspace dx$: $I_n+I_{n-2}=\frac1{n-1}$.

</details>

---

<a id="15-special-substitutions"></a>
## 15. Special substitutions

![15. Special substitutions](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Form | Put |
|---|---|
| $\frac1{a+b\cos x+c\sin x}$ | $t=\tan\frac x2$: $\sin x=\frac{2t}{1+t^2}$, $\cos x=\frac{1-t^2}{1+t^2}$, $dx=\frac{2dt}{1+t^2}$ |
| $\frac{x^2\pm1}{x^4+kx^2+1}$ | divide by $x^2$, $t=x\mp\frac1x$ |
| $\frac1{x(x^n+1)}$ | times $\frac{x^{n-1}}{x^{n-1}}$, $t=x^n$ |
| $x^{1/2},x^{1/3}$ together | $x=t^6$ |
| $\sin x\pm\cos x$ above, $\sin2x$ below | $t=\sin x\mp\cos x$, $\sin2x=\pm(1-t^2)$ |
| $\frac{p\sin x+q\cos x}{a\sin x+b\cos x}$ | above $=\lambda\cdot$ below $+\mu\cdot$ (below)$'$ |

</details>

---

<a id="16-estimates"></a>
## 16. Estimates

![16. Estimates](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$m\le f\le M$ on $[a,b]$:
$$\boxed{m(b-a)\le\int_a^bf\thinspace dx\le M(b-a)}$$

- $f\le g$ gives $\int f\le\int g$
- $\left|\int f\right|\le\int|f|$
- mean value: $\frac1{b-a}\int_a^bf=f(c)$ for some $c$ (continuous $f$)

</details>

---

<a id="17-inverse-function-infinite-li"></a>
## 17. Inverse function, infinite limits

![17. Inverse function, infinite limits](./assets/cards/c17.webp)

🎬 **Moving picture.** The area under the curve and the area beside it together fill the rectangle.

![Moving picture: rect](./assets/anim/rect.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For rising $f$ with inverse $g$:
$$\boxed{\int_a^bf(x)dx+\int_{f(a)}^{f(b)}g(y)dy=b\thinspace f(b)-a\thinspace f(a)}$$

**Infinite:** $\int_a^\infty f=\lim_{R\to\infty}\int_a^Rf$. $\int_1^\infty\frac{dx}{x^p}$ is finite only for $p\gt1$. Often useful: $x\to\frac1x$.

</details>

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Way back, table | [B1](./02-solved-numericals.md#b1--powers), [B2](./02-solved-numericals.md#b2--from-the-table), [B3](./02-solved-numericals.md#b3--divide-first), [B4](./02-solved-numericals.md#b4--split-a-fraction), [P1](./03-practice.md#p1--square-of-roots), [P2](./03-practice.md#p2--secant), [P3](./03-practice.md#p3--shorten), [P4](./03-practice.md#p4--find-c) |  |  |
| Substitution | [B5](./02-solved-numericals.md#b5--derivative-above), [B6](./02-solved-numericals.md#b6--logarithm-inside), [P5](./03-practice.md#p5--root), [P6](./03-practice.md#p6--exponent) | [M8](./02-solved-numericals.md#m8--two-roots) | [P31](./03-practice.md#p31--fourth-power-under-the-root) |
| Powers of sine and cosine | [B7](./02-solved-numericals.md#b7--sine-squared), [P7](./03-practice.md#p7--odd-power), [P8](./03-practice.md#p8--product) | [M1](./02-solved-numericals.md#m1--fourth-power), [P16](./03-practice.md#p16--tangent-to-the-fourth), [P17](./03-practice.md#p17--one-plus-tangent), [P18](./03-practice.md#p18--wrong-in-the-album) | [P33](./03-practice.md#p33--album-part-18) |
| Quadratic forms | [B8](./02-solved-numericals.md#b8--difference-of-squares), [B9](./02-solved-numericals.md#b9--inverse-sine), [P9](./03-practice.md#p9--sum-of-squares), [P10](./03-practice.md#p10--complete-the-square) | [M3](./02-solved-numericals.md#m3--linear-over-a-root), [P19](./03-practice.md#p19--quadratic-under-the-root), [P21](./03-practice.md#p21--root-of-a-quadratic) |  |
| Partial fractions | [B10](./02-solved-numericals.md#b10--split), [P11](./03-practice.md#p11--cover-up) | [M2](./02-solved-numericals.md#m2--only-squares), [P20](./03-practice.md#p20--double-factor) |  |
| By parts | [B11](./02-solved-numericals.md#b11--by-parts), [B12](./02-solved-numericals.md#b12--function-and-derivative), [P12](./03-practice.md#p12--logarithm-alone) | [M4](./02-solved-numericals.md#m4--hidden-derivative), [M5](./02-solved-numericals.md#m5--inverse-first), [M6](./02-solved-numericals.md#m6--twice-by-parts), [P22](./03-practice.md#p22--pattern), [P23](./03-practice.md#p23--logarithm-squared) |  |
| Definite integral | [B13](./02-solved-numericals.md#b13--with-limits), [B14](./02-solved-numericals.md#b14--new-limits), [P13](./03-practice.md#p13--simple-limits), [P14](./03-practice.md#p14--cosine-squared) | [P24](./03-practice.md#p24--pattern-with-limits), [P25](./03-practice.md#p25--double-angle) |  |
| Properties | [B15](./02-solved-numericals.md#b15--odd-and-even), [P15](./03-practice.md#p15--no-work) | [M9](./02-solved-numericals.md#m9--add-to-itself), [M10](./02-solved-numericals.md#m10--get-rid-of-x), [P27](./03-practice.md#p27--add-to-itself), [P28](./03-practice.md#p28--half-the-length) | [A5](./02-solved-numericals.md#a5--logarithm-of-the-sine), [A6](./02-solved-numericals.md#a6--tangent-substitution), [A8](./02-solved-numericals.md#a8--exponential-below), [P36](./03-practice.md#p36--remove-x), [P37](./03-practice.md#p37--known-result) |
| Which method? |  | [M7](./02-solved-numericals.md#m7--a-clever-factor) | [A4](./02-solved-numericals.md#a4--two-shifted-sines) |
| Derivative of an integral |  | [M13](./02-solved-numericals.md#m13--two-moving-limits), [P29](./03-practice.md#p29--upper-limit) | [A9](./02-solved-numericals.md#a9--unknown-function), [A10](./02-solved-numericals.md#a10--limit-with-an-integral), [P40](./03-practice.md#p40--x-and-1x), [P43](./03-practice.md#p43--number-in-the-equation), [P44](./03-practice.md#p44--extremum) |
| Limit of a sum |  | [M14](./02-solved-numericals.md#m14--sum-as-an-integral), [P30](./03-practice.md#p30--cubes) | [A11](./02-solved-numericals.md#a11--limit-of-a-product), [P42](./03-practice.md#p42--roots) |
| Bars, brackets, periods |  | [M11](./02-solved-numericals.md#m11--absolute-value), [M12](./02-solved-numericals.md#m12--greatest-integer), [P26](./03-practice.md#p26--two-triangles) | [A7](./02-solved-numericals.md#a7--a-hundred-arches), [P38](./03-practice.md#p38--sign-changes), [P39](./03-practice.md#p39--fraction-part) |
| Reduction |  | [M15](./02-solved-numericals.md#m15--wallis) | [A14](./02-solved-numericals.md#a14--powers-of-the-tangent), [P41](./03-practice.md#p41--both-even) |
| Special substitutions |  |  | [A1](./02-solved-numericals.md#a1--root-of-the-tangent), [A2](./02-solved-numericals.md#a2--fourth-power-below), [A3](./02-solved-numericals.md#a3--take-the-power-out), [P32](./03-practice.md#p32--album-part-27), [P34](./03-practice.md#p34--divide-by-the-square), [P35](./03-practice.md#p35--half-angle) |
| Estimates |  |  | [A12](./02-solved-numericals.md#a12--without-a-formula), [A15](./02-solved-numericals.md#a15--pi-and-a-fraction) |
| Inverse function, infinite |  |  | [A13](./02-solved-numericals.md#a13--inverse-function), [P45](./03-practice.md#p45--to-infinity) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> $\int f=F+C$, test by differentiating. Substitution: function and its derivative. Fraction: divide, split. Quadratic: complete the square. Product: $\int uv'=uv-\int u'v$. $\int e^x(f+f')=e^xf$. $\int_a^bf=F(b)-F(a)=\int_a^bf(a+b-x)dx$. Odd: $0$. $\frac d{dx}\int_u^vf=f(v)v'-f(u)u'$. $\frac1n\sum f(\frac rn)\to\int_0^1f$. $|f|$, $[f]$: cut into pieces.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
