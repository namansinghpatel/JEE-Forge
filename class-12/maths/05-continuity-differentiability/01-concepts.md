# Continuity and Differentiability — Concepts

> **Class 12 · Maths · Chapter 5** — breaks and corners, all rules of differentiation, implicit, logarithmic and parametric form, second derivative, Rolle and Lagrange
> **Prerequisites:** limits and derivatives (Class 11, Ch 9), composition and inverse (Class 12, Ch 1), inverse trigonometric functions (Class 12, Ch 2)
> **JEE weightage:** Very high: two or three questions in every JEE Main paper (constants of a function in pieces, points without derivative, $\frac{dy}{dx}$ of a clever expression). In Advanced: $|x|$, $[x]$, equations with $f$, Rolle and Lagrange.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Continuity at a point](#1-continuity-at-a-point)
2. [Kinds of breaks](#2-kinds-of-breaks)
3. [Which functions are continuous?](#3-which-functions-are-continuo)
4. [Derivative at a point](#4-derivative-at-a-point)
5. [Differentiable means smooth](#5-differentiable-means-smooth)
6. [Table of derivatives](#6-table-of-derivatives)
7. [Product, quotient, chain](#7-product-quotient-chain)
8. [Implicit differentiation](#8-implicit-differentiation)
9. [Logarithmic differentiation](#9-logarithmic-differentiation)
10. [Parameter](#10-parameter)
11. [Second derivative](#11-second-derivative)

**Advanced (JEE Main & Advanced depth):**

12. [Functions in pieces: find the constants](#12-functions-in-pieces-find-the)
13. [Bars, brackets, max and min](#13-bars-brackets-max-and-min)
14. [Clever substitution](#14-clever-substitution)
15. [Many derivatives](#15-many-derivatives)
16. [Rolle and Lagrange](#16-rolle-and-lagrange)
17. [Equations with f'](#17-equations-with-f)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 🗺️ Concept map

![Continuity and Differentiability concept map](./assets/cards/c0.webp)

---

<a id="1-continuity-at-a-point"></a>
## 1. Continuity at a point

![1. Continuity at a point](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)}$$

Three numbers must be equal: limit from the left, limit from the right, value.

- on $[a,b]$: at the ends only the side from inside counts
- in pictures: the graph has no break at $a$

> [!TIP]
> Test only the **joints** of a function in pieces and the points where something is not defined. Everywhere else the known functions do it for you.

</details>

---

<a id="2-kinds-of-breaks"></a>
## 2. Kinds of breaks

![2. Kinds of breaks](./assets/cards/c2.webp)

🎬 **Moving picture.** Two points walk to x = a from both sides. Left the graph meets, in the middle a hole, right a jump.

![Moving picture: approach](./assets/anim/approach.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Kind | What happens | Repair? |
|---|---|---|
| removable (hole) | limit exists, but $f(a)$ is missing or different | yes: set $f(a)$ = limit |
| jump | left limit $\ne$ right limit, both finite | no |
| infinite | at least one side runs to $\pm\infty$ | no |
| oscillating | $\sin\frac1x$ at $0$: no limit at all | no |

**Jump height** = $|\text{right}-\text{left}|$.

</details>

---

<a id="3-which-functions-are-continuo"></a>
## 3. Which functions are continuous?

![3. Which functions are continuous?](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

On their whole domain: polynomials, $\sin$, $\cos$, $\tan$, $e^x$, $\ln x$, $\sqrt x$, $|x|$, inverse trigonometric functions.

- $f,g$ continuous $\Rightarrow$ $f\pm g$, $fg$, $\dfrac fg$ ($g\ne0$), $f\circ g$ continuous
- $[x]$: jumps at every whole number. $\lbrace x\rbrace$ too
- continuous $+$ discontinuous = discontinuous. Two discontinuous ones: anything can happen

**Intermediate values:** $f$ continuous on $[a,b]$, $f(a)$ and $f(b)$ with different signs $\Rightarrow$ a zero in between.

</details>

---

<a id="4-derivative-at-a-point"></a>
## 4. Derivative at a point

![4. Derivative at a point](./assets/cards/c4.webp)

🎬 **Moving picture.** The second point comes nearer and nearer. The secant turns into the tangent.

![Moving picture: secant](./assets/anim/secant.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h}$$

- slope of the tangent in $(a,f(a))$
- left: $f'(a^-)$ with $h\to0^-$. Right: $f'(a^+)$ with $h\to0^+$
- **differentiable** at $a$: both exist, are finite and equal

**Useful:** $\displaystyle\lim_{h\to0}\frac{f(a+mh)-f(a+nh)}h=(m-n)f'(a)$.

</details>

---

<a id="5-differentiable-means-smooth"></a>
## 5. Differentiable means smooth

![5. Differentiable means smooth](./assets/cards/c5.webp)

🎬 **Moving picture.** Look closer and closer. The smooth curve becomes a straight line, the corner stays a corner.

![Moving picture: zoom](./assets/anim/zoom.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{differentiable}\Rightarrow\text{continuous}\qquad\text{not the other way round}}$$

**Continuous, but no derivative:** corner ($|x|$ at $0$), cusp ($x^{2/3}$ at $0$), vertical tangent ($x^{1/3}$ at $0$).

> [!WARNING]
> $[x]$ **is** differentiable at every point that is not a whole number: $f'(x)=0$ there.

</details>

---

<a id="6-table-of-derivatives"></a>
## 6. Table of derivatives

![6. Table of derivatives](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $f$ | $f'$ | $f$ | $f'$ |
|---|---|---|---|
| $x^n$ | $nx^{n-1}$ | $\sin^{-1}x$ | $\dfrac1{\sqrt{1-x^2}}$ |
| $e^x$ | $e^x$ | $\cos^{-1}x$ | $-\dfrac1{\sqrt{1-x^2}}$ |
| $a^x$ | $a^x\ln a$ | $\tan^{-1}x$ | $\dfrac1{1+x^2}$ |
| $\ln\lvert x\rvert$ | $\dfrac1x$ | $\cot^{-1}x$ | $-\dfrac1{1+x^2}$ |
| $\sin x$ | $\cos x$ | $\sec^{-1}x$ | $\dfrac1{\lvert x\rvert\sqrt{x^2-1}}$ |
| $\cos x$ | $-\sin x$ | $\mathrm{cosec}^{-1}x$ | $-\dfrac1{\lvert x\rvert\sqrt{x^2-1}}$ |
| $\tan x$ | $\sec^2x$ | $\sec x$ | $\sec x\tan x$ |
| $\cot x$ | $-\mathrm{cosec}^2x$ | $\mathrm{cosec}\thinspace x$ | $-\mathrm{cosec}\thinspace x\cot x$ |

> [!TIP]
> All "co"-functions get a minus.

</details>

---

<a id="7-product-quotient-chain"></a>
## 7. Product, quotient, chain

![7. Product, quotient, chain](./assets/cards/c7.webp)

🎬 **Moving picture.** Three wheels. Each turns the next one faster: the factors are multiplied.

![Moving picture: gears](./assets/anim/gears.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$(uv)'=u'v+uv'\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$$

$$\boxed{\frac d{dx}f(g(x))=f'(g(x))\cdot g'(x)}$$

From outside to inside, layer by layer: $\left(\sin^3(x^2)\right)'=3\sin^2(x^2)\cdot\cos(x^2)\cdot2x$.

$|u|'=\dfrac{u}{|u|}u'$ for $u\ne0$.

</details>

---

<a id="8-implicit-differentiation"></a>
## 8. Implicit differentiation

![8. Implicit differentiation](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$x$ and $y$ mixed in one equation: differentiate both sides with respect to $x$. Every $y$ brings a factor $\dfrac{dy}{dx}$.

**Example:** $x^2+y^2=25$: $2x+2y\dfrac{dy}{dx}=0$, $\dfrac{dy}{dx}=-\dfrac xy$.

**Shortcut** for $F(x,y)=0$: $\dfrac{dy}{dx}=-\dfrac{F_x}{F_y}$ ($F_x$: treat $y$ as a number, $F_y$: treat $x$ as a number).

> [!NOTE]
> Endless roots: $y=\sqrt{f+\sqrt{f+\ldots}}$ means $y^2=f+y$, so $y'=\dfrac{f'}{2y-1}$.

</details>

---

<a id="9-logarithmic-differentiation"></a>
## 9. Logarithmic differentiation

![9. Logarithmic differentiation](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $u^v$ and for long products: first $\ln$, then differentiate.
$$\boxed{y=u^v:\quad y'=u^v\left(v'\ln u+\frac{vu'}u\right)}$$

$x^x$: $y'=x^x(1+\ln x)$.

> [!WARNING]
> $x^x$ is neither $x^n$ nor $a^x$. $\ln(u+v)$ cannot be split: a sum $x^x+x^{\sin x}$ is done **term by term**.

</details>

---

<a id="10-parameter"></a>
## 10. Parameter

![10. Parameter](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$x=x(t)$, $y=y(t)$:
$$\boxed{\frac{dy}{dx}=\frac{dy/dt}{dx/dt}\qquad\frac{d^2y}{dx^2}=\frac d{dt}\left(\frac{dy}{dx}\right)\cdot\frac{dt}{dx}}$$

**Derivative of $u$ with respect to $v$:** $\dfrac{du}{dv}=\dfrac{u'}{v'}$.

> [!WARNING]
> $\dfrac{d^2y}{dx^2}$ is **not** $\dfrac{d^2y/dt^2}{d^2x/dt^2}$.

</details>

---

<a id="11-second-derivative"></a>
## 11. Second derivative

![11. Second derivative](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Derivative of the derivative. Motion: place, speed, acceleration.

**Proof questions** ("show that $(1-x^2)y_2-xy_1=0$"):

1. differentiate once
2. remove the root: bring it to the other side, square if necessary
3. differentiate again, divide

**Example:** $y=\sin^{-1}x$: $\sqrt{1-x^2}\thinspace y_1=1$, $(1-x^2)y_1^2=1$, so $(1-x^2)y_2-xy_1=0$.

</details>

---

<a id="12-functions-in-pieces-find-the"></a>
## 12. Functions in pieces: find the constants

![12. Functions in pieces: find the constants](./assets/cards/c12.webp)

🎬 **Moving picture.** First the right piece is moved until it meets, then turned until it has the same slope.

![Moving picture: joint](./assets/anim/joint.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At the joint $a$:

1. **continuous:** left limit = right limit = $f(a)$. One equation
2. **differentiable:** also left slope = right slope. Second equation

**Example:** $f(x)=x^2$ for $x\le1$, $ax+b$ for $x\gt1$: $1=a+b$ and $2=a$: $a=2$, $b=-1$.

> [!WARNING]
> First continuity, then slopes. With slopes alone one could join two parallel pieces that do not meet.

</details>

---

<a id="13-bars-brackets-max-and-min"></a>
## 13. Bars, brackets, max and min

![13. Bars, brackets, max and min](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $|f(x)|$: corner where $f$ **changes its sign with slope** $\ne0$. Double zero: no corner
- $(x-a)|x-a|$: differentiable at $a$, derivative $0$. $|x-a|$ alone: not
- $g(x)|x-a|$ is differentiable at $a$ $\iff$ $g(a)=0$ ($g$ continuous)
- $\max(f,g)$, $\min(f,g)$: corner where the graphs cross
- $[f(x)]$: test where $f(x)$ is a whole number. At an extremum it may still be continuous

> [!TIP]
> $x^n\sin\frac1x$ with $f(0)=0$: continuous at $0$ for $n\ge1$, differentiable for $n\ge2$, derivative continuous for $n\ge3$ (whole $n$).

</details>

---

<a id="14-clever-substitution"></a>
## 14. Clever substitution

![14. Clever substitution](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Before differentiating a monster, simplify.

| Seen | Put |
|---|---|
| $\sin^{-1}\frac{2x}{1+x^2}$, $\cos^{-1}\frac{1-x^2}{1+x^2}$, $\tan^{-1}\frac{2x}{1-x^2}$ | $x=\tan\theta$ |
| $\sin^{-1}(2x\sqrt{1-x^2})$, $\sin^{-1}(3x-4x^3)$ | $x=\sin\theta$ |
| $\tan^{-1}\frac{\sqrt{1+x^2}-1}x$ | $x=\tan\theta$ |
| $\tan^{-1}\frac{a+x}{1-ax}$ | $\tan^{-1}a+\tan^{-1}x$ |

**Inverse function:** $(f^{-1})'(b)=\dfrac1{f'(a)}$ with $b=f(a)$.

</details>

---

<a id="15-many-derivatives"></a>
## 15. Many derivatives

![15. Many derivatives](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $y$ | $n$-th derivative |
|---|---|
| $e^{ax}$ | $a^ne^{ax}$ |
| $\sin(ax+b)$ | $a^n\sin\left(ax+b+\frac{n\pi}2\right)$ |
| $\dfrac1{x+a}$ | $\dfrac{(-1)^nn!}{(x+a)^{n+1}}$ |
| $x^n$ | $n!$ |

**Leibniz:** $(uv)''=u''v+2u'v'+uv''$, coefficients as in the binomial theorem.

**Polynomial with a double zero** at $a$: $P(a)=P'(a)=0$. Triple: $P''(a)=0$ as well.

</details>

---

<a id="16-rolle-and-lagrange"></a>
## 16. Rolle and Lagrange

![16. Rolle and Lagrange](./assets/cards/c16.webp)

🎬 **Moving picture.** The tangent runs along the curve. At one place it is parallel to the chord.

![Moving picture: mean](./assets/anim/mean.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f$ continuous on $[a,b]$, differentiable on $(a,b)$.

$$\boxed{\text{Rolle: }f(a)=f(b)\Rightarrow f'(c)=0\qquad\text{Lagrange: }f'(c)=\frac{f(b)-f(a)}{b-a}}$$

for at least one $c$ in $(a,b)$.

- between two zeros of $f$ lies at least one zero of $f'$
- so: $f'$ has at most $k$ zeros $\Rightarrow$ $f$ has at most $k+1$
- $|f'(x)|\le M$ $\Rightarrow$ $|f(b)-f(a)|\le M|b-a|$

> [!WARNING]
> $f(x)=|x|$ on $[-1,1]$: equal ends, but no $c$. The corner breaks the condition.

</details>

---

<a id="17-equations-with-f"></a>
## 17. Equations with f'

![17. Equations with f'](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Pattern:** $f(x+y)=\ldots$ and $f'(0)$ given:
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h\quad\text{and put in the rule for }f(x+h)$$

| Rule | Solution |
|---|---|
| $f(x+y)=f(x)+f(y)$ | $f'(0)\cdot x$ |
| $f(x+y)=f(x)f(y)$ | $e^{f'(0)x}$ |
| $f(xy)=f(x)+f(y)$ | $f'(1)\ln x$ |

$|f(x)-f(y)|\le(x-y)^2$ for all $x,y$: divide by $|x-y|$: $f'=0$, $f$ constant.

**L'Hospital** ($\frac00$ or $\frac\infty\infty$): $\lim\dfrac fg=\lim\dfrac{f'}{g'}$, if the right side exists.

</details>

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Continuity at a point | [B1](./02-solved-numericals.md#b1), [B2](./02-solved-numericals.md#b2), [P1](./03-practice.md#p1), [P2](./03-practice.md#p2), [P3](./03-practice.md#p3) | [M1](./02-solved-numericals.md#m1), [P16](./03-practice.md#p16) | [A1](./02-solved-numericals.md#a1) |
| Kinds of breaks | [B3](./02-solved-numericals.md#b3), [P4](./03-practice.md#p4) | [P17](./03-practice.md#p17) | [P31](./03-practice.md#p31) |
| Continuous functions | [P3](./03-practice.md#p3) | [M2](./02-solved-numericals.md#m2), [P18](./03-practice.md#p18) | [A6](./02-solved-numericals.md#a6), [P32](./03-practice.md#p32) |
| Derivative from the definition | [B4](./02-solved-numericals.md#b4), [P5](./03-practice.md#p5) | [M3](./02-solved-numericals.md#m3), [P19](./03-practice.md#p19) | [A2](./02-solved-numericals.md#a2), [P33](./03-practice.md#p33) |
| Corners, smoothness | [B5](./02-solved-numericals.md#b5), [B6](./02-solved-numericals.md#b6), [P6](./03-practice.md#p6) | [M4](./02-solved-numericals.md#m4), [P20](./03-practice.md#p20) | [A3](./02-solved-numericals.md#a3), [A7](./02-solved-numericals.md#a7), [P34](./03-practice.md#p34) |
| Rules and chain | [B7](./02-solved-numericals.md#b7), [B8](./02-solved-numericals.md#b8), [P7](./03-practice.md#p7), [P8](./03-practice.md#p8), [P9](./03-practice.md#p9) | [P21](./03-practice.md#p21) | [P35](./03-practice.md#p35) |
| Implicit | [B9](./02-solved-numericals.md#b9), [P10](./03-practice.md#p10) | [M5](./02-solved-numericals.md#m5), [M6](./02-solved-numericals.md#m6), [P22](./03-practice.md#p22) | [A8](./02-solved-numericals.md#a8), [P36](./03-practice.md#p36) |
| Logarithmic | [B10](./02-solved-numericals.md#b10), [P11](./03-practice.md#p11) | [M7](./02-solved-numericals.md#m7), [P23](./03-practice.md#p23) | [A9](./02-solved-numericals.md#a9), [P37](./03-practice.md#p37) |
| Parameter, u against v | [B11](./02-solved-numericals.md#b11), [B12](./02-solved-numericals.md#b12), [P12](./03-practice.md#p12), [P13](./03-practice.md#p13) | [M8](./02-solved-numericals.md#m8), [M9](./02-solved-numericals.md#m9), [P24](./03-practice.md#p24) | [A10](./02-solved-numericals.md#a10), [P38](./03-practice.md#p38) |
| Second derivative | [B13](./02-solved-numericals.md#b13), [P14](./03-practice.md#p14) | [M10](./02-solved-numericals.md#m10), [P25](./03-practice.md#p25) | [A8](./02-solved-numericals.md#a8), [A10](./02-solved-numericals.md#a10) |
| Constants of the pieces | [B14](./02-solved-numericals.md#b14) | [M11](./02-solved-numericals.md#m11), [P26](./03-practice.md#p26) | [A1](./02-solved-numericals.md#a1), [A4](./02-solved-numericals.md#a4), [P39](./03-practice.md#p39) |
| Bars, brackets, max |  | [M4](./02-solved-numericals.md#m4), [M12](./02-solved-numericals.md#m12), [P27](./03-practice.md#p27) | [A3](./02-solved-numericals.md#a3), [A6](./02-solved-numericals.md#a6), [A7](./02-solved-numericals.md#a7), [P34](./03-practice.md#p34), [P40](./03-practice.md#p40) |
| Substitution, inverse function | [B15](./02-solved-numericals.md#b15), [P15](./03-practice.md#p15) | [M13](./02-solved-numericals.md#m13), [M14](./02-solved-numericals.md#m14), [P28](./03-practice.md#p28) | [A5](./02-solved-numericals.md#a5), [A11](./02-solved-numericals.md#a11), [P41](./03-practice.md#p41) |
| Many derivatives |  | [P29](./03-practice.md#p29) | [A12](./02-solved-numericals.md#a12), [P42](./03-practice.md#p42) |
| Rolle and Lagrange |  | [M15](./02-solved-numericals.md#m15), [P30](./03-practice.md#p30) | [A13](./02-solved-numericals.md#a13), [A14](./02-solved-numericals.md#a14), [P43](./03-practice.md#p43) |
| Equations with f' |  |  | [A2](./02-solved-numericals.md#a2), [A15](./02-solved-numericals.md#a15), [P44](./03-practice.md#p44), [P45](./03-practice.md#p45) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Continuous: left limit = right limit = value. Differentiable: left slope = right slope, both finite; then also continuous. Chain rule: outside times inside. $y=u^v$: take $\ln$. Parameter: $\frac{dy}{dx}=\frac{\dot y}{\dot x}$, second derivative: once more by $t$, times $\frac{dt}{dx}$. Joint: first meet, then same slope. $g(x)|x-a|$ smooth only for $g(a)=0$. Lagrange: somewhere the tangent is parallel to the chord.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
