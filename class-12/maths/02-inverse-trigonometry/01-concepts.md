# Inverse Trigonometric Functions — Concepts

> **Class 12 · Maths · Chapter 2** — principal values, the zigzag graphs, conversions, sums with the $\pi$ correction, equations and series
> **Prerequisites:** trigonometry (Class 11, Ch 8), inverse of a function (Class 12, Ch 1)
> **JEE weightage:** High: one question in almost every JEE Main paper (domain, sum of a series, equation). In Advanced often inside limits, integrals and range questions.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [What is it?](#1-what-is-it)
2. [Domain and range](#2-domain-and-range)
3. [Negative inputs](#3-negative-inputs)
4. [There and back](#4-there-and-back)
5. [Partners that add to 90°](#5-partners-that-add-to-90)
6. [One over x](#6-one-over-x)
7. [Changing the function: draw the triangle](#7-changing-the-function-draw-t)
8. [Adding two arctangents](#8-adding-two-arctangents)
9. [Double angles](#9-double-angles)
10. [Simplify by substitution](#10-simplify-by-substitution)

**Advanced (JEE Main & Advanced depth):**

11. [Zigzag graphs](#11-zigzag-graphs)
12. [Outside the usual range](#12-outside-the-usual-range)
13. [Adding sines and cosines](#13-adding-sines-and-cosines)
14. [Three angles](#14-three-angles)
15. [Equations](#15-equations)
16. [Telescoping series](#16-telescoping-series)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Inverse Trigonometric Functions concept map](./assets/cards/c0.webp)

---

<a id="1-what-is-it"></a>
## 1. What is it?

![1. What is it?](./assets/cards/c1.webp)

🎬 **Moving picture.** A point runs round the circle. The same height comes twice in each round. Only the right half belongs to the inverse sine.

![Moving picture: wheel](./assets/anim/wheel.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\sin^{-1}x$ = **the angle whose sine is** $x$.

$\sin\theta=\frac12$ has endless solutions. For a function we may keep only **one**: cut out a piece where sine is one-one and reaches all values from $-1$ to $1$.

> [!WARNING]
> $\sin^{-1}x\ne\dfrac1{\sin x}$. The $-1$ means "back", as in $f^{-1}$.

</details>

---

<a id="2-domain-and-range"></a>
## 2. Domain and range

![2. Domain and range](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Function | Domain | Range (principal values) | Runs |
|---|---|---|---|
| $\sin^{-1}x$ | $[-1,1]$ | $\left[-\frac\pi2,\frac\pi2\right]$ | up |
| $\cos^{-1}x$ | $[-1,1]$ | $[0,\pi]$ | down |
| $\tan^{-1}x$ | $\mathbb R$ | $\left(-\frac\pi2,\frac\pi2\right)$ | up |
| $\cot^{-1}x$ | $\mathbb R$ | $(0,\pi)$ | down |
| $\sec^{-1}x$ | $\lvert x\rvert\ge1$ | $[0,\pi]\setminus\left\lbrace \frac\pi2\right\rbrace$ | up on each piece |
| $\mathrm{cosec}^{-1}x$ | $\lvert x\rvert\ge1$ | $\left[-\frac\pi2,\frac\pi2\right]\setminus\lbrace 0\rbrace$ | down on each piece |

> [!TIP]
> Two families: $\sin,\tan,\mathrm{cosec}$ live around $0$. $\cos,\cot,\sec$ live between $0$ and $\pi$.

</details>

---

<a id="3-negative-inputs"></a>
## 3. Negative inputs

![3. Negative inputs](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sin^{-1}(-x)=-\sin^{-1}x\qquad\cos^{-1}(-x)=\pi-\cos^{-1}x}$$

- like sine: $\tan^{-1}$, $\mathrm{cosec}^{-1}$ (odd)
- like cosine: $\cot^{-1}$, $\sec^{-1}$ (take from $\pi$)

**Example:** $\cos^{-1}\left(-\frac12\right)=\pi-\frac\pi3=\frac{2\pi}3$.

</details>

---

<a id="4-there-and-back"></a>
## 4. There and back

![4. There and back](./assets/cards/c4.webp)

🎬 **Moving picture.** The angle grows and grows. But the inverse sine of its sine only climbs up and down between -90° and 90°.

![Moving picture: saw](./assets/anim/saw.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Always:** $\sin(\sin^{-1}x)=x$ for $x$ in the domain.

**The other way round only inside the range:**
$$\boxed{\sin^{-1}(\sin\theta)=\theta\iff-\tfrac\pi2\le\theta\le\tfrac\pi2}$$

Otherwise look for the angle **with the same sine inside the range**.

**Example:** $\sin^{-1}\left(\sin\frac{2\pi}3\right)=\frac\pi3$, because $\sin\frac{2\pi}3=\sin\frac\pi3$.

> [!WARNING]
> The input may be in radians without $\pi$: $\cos^{-1}(\cos5)=2\pi-5$, not $5$.

</details>

---

<a id="5-partners-that-add-to-90"></a>
## 5. Partners that add to 90°

![5. Partners that add to 90°](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sin^{-1}x+\cos^{-1}x=\frac\pi2\qquad\tan^{-1}x+\cot^{-1}x=\frac\pi2\qquad\sec^{-1}x+\mathrm{cosec}^{-1}x=\frac\pi2}$$

True for every $x$ of the domain. In a right triangle: sine of one acute angle = cosine of the other.

> [!TIP]
> Sine and cosine mixed in one equation? Replace $\cos^{-1}x$ by $\frac\pi2-\sin^{-1}x$.

</details>

---

<a id="6-one-over-x"></a>
## 6. One over x

![6. One over x](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $\sec^{-1}x=\cos^{-1}\dfrac1x$, $\quad\mathrm{cosec}^{-1}x=\sin^{-1}\dfrac1x$ for $|x|\ge1$
- $\cot^{-1}x=\tan^{-1}\dfrac1x$ for $x\gt0$, but $\pi+\tan^{-1}\dfrac1x$ for $x\lt0$

$$\boxed{\tan^{-1}x+\tan^{-1}\frac1x=\begin{cases}\ \ \frac\pi2&x\gt0\\-\frac\pi2&x\lt0\end{cases}}$$

</details>

---

<a id="7-changing-the-function-draw-t"></a>
## 7. Changing the function: draw the triangle

![7. Changing the function: draw the triangle](./assets/cards/c7.webp)

🎬 **Moving picture.** x grows. The triangle shows sine, cosine and tangent of the same angle.

![Moving picture: triangle](./assets/anim/triangle.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\theta=\sin^{-1}x$ with $0\le x\lt1$: opposite $x$, hypotenuse $1$, so adjacent $\sqrt{1-x^2}$.
$$\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}=\tan^{-1}\frac x{\sqrt{1-x^2}}$$

- $\cos(\sin^{-1}x)=\sqrt{1-x^2}$ for **all** $x$ in $[-1,1]$
- $\sin(\tan^{-1}x)=\dfrac x{\sqrt{1+x^2}}$, $\ \cos(\tan^{-1}x)=\dfrac1{\sqrt{1+x^2}}$

> [!WARNING]
> $\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}$ fails for negative $x$: left negative, right positive.

</details>

---

<a id="8-adding-two-arctangents"></a>
## 8. Adding two arctangents

![8. Adding two arctangents](./assets/cards/c8.webp)

🎬 **Moving picture.** Two angles are put together. As soon as they pass 90°, the formula shows an angle that is 180° too small.

![Moving picture: sum](./assets/anim/sum.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}+\begin{cases}0&xy\lt1\\\ \ \pi&xy\gt1,\ x,y\gt0\\-\pi&xy\gt1,\ x,y\lt0\end{cases}}$$

$$\tan^{-1}x-\tan^{-1}y=\tan^{-1}\frac{x-y}{1+xy}\qquad(xy\gt-1)$$

$xy=1$: the sum is $\pm\frac\pi2$.

**Example:** $\tan^{-1}2+\tan^{-1}3=\pi+\tan^{-1}(-1)=\dfrac{3\pi}4$.

> [!TIP]
> Estimate first: both angles are above $45^\circ$, so the sum is above $90^\circ$. A negative result cannot be right.

</details>

---

<a id="9-double-angles"></a>
## 9. Double angles

![9. Double angles](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $|x|\lt1$:
$$2\tan^{-1}x=\tan^{-1}\frac{2x}{1-x^2}=\sin^{-1}\frac{2x}{1+x^2}$$

$$2\tan^{-1}x=\cos^{-1}\frac{1-x^2}{1+x^2}\quad(x\ge0)$$

- $2\sin^{-1}x=\sin^{-1}\left(2x\sqrt{1-x^2}\right)$ for $|x|\le\frac1{\sqrt2}$
- $3\sin^{-1}x=\sin^{-1}(3x-4x^3)$ for $|x|\le\frac12$
- $3\tan^{-1}x=\tan^{-1}\dfrac{3x-x^3}{1-3x^2}$ for $|x|\lt\frac1{\sqrt3}$

</details>

---

<a id="10-simplify-by-substitution"></a>
## 10. Simplify by substitution

![10. Simplify by substitution](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Seen | Put |
|---|---|
| $1-x^2$, $\sqrt{a^2-x^2}$ | $x=\sin\theta$, $a\sin\theta$ |
| $1+x^2$, $\sqrt{a^2+x^2}$ | $x=\tan\theta$, $a\tan\theta$ |
| $\sqrt{x^2-1}$ | $x=\sec\theta$ |
| $\sqrt{\dfrac{1-x}{1+x}}$ | $x=\cos2\theta$ |

**Example:** $\tan^{-1}\dfrac{\cos x}{1-\sin x}=\dfrac\pi4+\dfrac x2$ for $-\frac{3\pi}2\lt x\lt\frac\pi2$.

</details>

---

<a id="11-zigzag-graphs"></a>
## 11. Zigzag graphs

![11. Zigzag graphs](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Reading a value:** in which piece lies $\theta$?

| $\theta$ in | $\sin^{-1}(\sin\theta)$ |
|---|---|
| $\left[-\frac\pi2,\frac\pi2\right]$ | $\theta$ |
| $\left[\frac\pi2,\frac{3\pi}2\right]$ | $\pi-\theta$ |
| $\left[\frac{3\pi}2,\frac{5\pi}2\right]$ | $\theta-2\pi$ |

- $\cos^{-1}(\cos\theta)$: $\theta$ on $[0,\pi]$, $2\pi-\theta$ on $[\pi,2\pi]$, period $2\pi$
- $\tan^{-1}(\tan\theta)=\theta-n\pi$: subtract the nearest whole multiple of $\pi$

> [!TIP]
> In numbers: $\frac\pi2=1.57$, $\pi=3.14$, $\frac{3\pi}2=4.71$, $2\pi=6.28$, $\frac{5\pi}2=7.85$, $3\pi=9.42$.

</details>

---

<a id="12-outside-the-usual-range"></a>
## 12. Outside the usual range

![12. Outside the usual range](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Expression | For $x\gt1$ | For $x\lt-1$ |
|---|---|---|
| $\tan^{-1}\frac{2x}{1-x^2}$ | $2\tan^{-1}x-\pi$ | $2\tan^{-1}x+\pi$ |
| $\sin^{-1}\frac{2x}{1+x^2}$ | $\pi-2\tan^{-1}x$ | $-\pi-2\tan^{-1}x$ |

$$\cos^{-1}\frac{1-x^2}{1+x^2}=2|\tan^{-1}x|$$

**Reason:** with $x=\tan\theta$ it is $\sin^{-1}(\sin2\theta)$: a zigzag. For $x\gt1$ lies $2\theta$ beyond $\frac\pi2$.

> [!NOTE]
> So $2\tan^{-1}x+\sin^{-1}\dfrac{2x}{1+x^2}=\pi$ is **constant** for all $x\ge1$.

</details>

---

<a id="13-adding-sines-and-cosines"></a>
## 13. Adding sines and cosines

![13. Adding sines and cosines](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\cos^{-1}x+\cos^{-1}y=\cos^{-1}\left(xy-\sqrt{1-x^2}\sqrt{1-y^2}\right)\qquad(x+y\ge0)$$

$$\sin^{-1}x+\sin^{-1}y=\sin^{-1}\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right)\qquad(x^2+y^2\le1\text{ or }xy\le0)$$

If $x,y\gt0$ and $x^2+y^2\gt1$: the sum is above $\frac\pi2$, and it is $\pi-\sin^{-1}(\ldots)$.

> [!TIP]
> Safer: change both to $\tan^{-1}$ with triangles, then add.

</details>

---

<a id="14-three-angles"></a>
## 14. Three angles

![14. Three angles](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\tan^{-1}x+\tan^{-1}y+\tan^{-1}z$:

| Sum | Condition |
|---|---|
| $\pi$ | $x+y+z=xyz$ (all positive) |
| $\frac\pi2$ | $xy+yz+zx=1$ (all positive) |

**Known:** $\tan^{-1}1+\tan^{-1}2+\tan^{-1}3=\pi$, $\ \tan^{-1}1+\tan^{-1}\frac12+\tan^{-1}\frac13=\frac\pi2$.

$\sin^{-1}x+\sin^{-1}y+\sin^{-1}z=\dfrac{3\pi}2$: each has its **maximum**, so $x=y=z=1$.

</details>

---

<a id="15-equations"></a>
## 15. Equations

![15. Equations](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Domain.
2. Bring it to one kind, take $\tan$, $\sin$ or $\cos$ of both sides.
3. Solve.
4. **Test every solution**: taking the sine can bring in false ones.

**Example:** $\tan^{-1}2x+\tan^{-1}3x=\dfrac\pi4$: $\dfrac{5x}{1-6x^2}=1$, $x=\dfrac16$ or $-1$. For $x=-1$ the left side is negative: false.

> [!WARNING]
> This last step is where most marks are lost.

</details>

---

<a id="16-telescoping-series"></a>
## 16. Telescoping series

![16. Telescoping series](./assets/cards/c16.webp)

🎬 **Moving picture.** Thin angles are put one on another. Together they fill exactly 45°.

![Moving picture: stairs](./assets/anim/stairs.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write each term as a difference:
$$\boxed{\tan^{-1}\frac{b-a}{1+ab}=\tan^{-1}b-\tan^{-1}a}$$

**Example:** $\tan^{-1}\dfrac1{1+n+n^2}=\tan^{-1}(n+1)-\tan^{-1}n$. Sum from $n=1$ to $\infty$: $\frac\pi2-\frac\pi4=\frac\pi4$.

> [!TIP]
> First make the denominator $1+\ldots$. Then split the rest into two factors whose difference is the numerator.

</details>

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Principal values | [B1](./02-solved-numericals.md#b1--first-values), [B2](./02-solved-numericals.md#b2--negative-inputs), [B3](./02-solved-numericals.md#b3--less-common-ones), [P1](./03-practice.md#p1--arccosine), [P2](./03-practice.md#p2--three-at-once), [P3](./03-practice.md#p3--difference) | [P16](./03-practice.md#p16--inside-an-arcsine) | [P31](./03-practice.md#p31--two-roots) |
| Domain and range | [B4](./02-solved-numericals.md#b4--domain), [P4](./03-practice.md#p4--allowed-inputs) | [M1](./02-solved-numericals.md#m1--domain-of-a-quotient), [P17](./03-practice.md#p17--quadratic-inside), [P18](./03-practice.md#p18--range-of-a-multiple) | [A4](./02-solved-numericals.md#a4--squares-of-angles), [A9](./02-solved-numericals.md#a9--range-of-a-sum), [P32](./03-practice.md#p32--range-of-a-quadratic) |
| There and back, zigzag | [B5](./02-solved-numericals.md#b5--back-into-the-range), [B6](./02-solved-numericals.md#b6--three-times-outside), [P5](./03-practice.md#p5--back-to-the-range), [P6](./03-practice.md#p6--cosine-of-13π6) | [M2](./02-solved-numericals.md#m2--radians-without-pi), [M3](./02-solved-numericals.md#m3--mixed-inside), [P19](./03-practice.md#p19--radians), [P20](./03-practice.md#p20--tangent-of-4) | [A1](./02-solved-numericals.md#a1--a-zigzag-equation), [A6](./02-solved-numericals.md#a6--matching-values), [P33](./03-practice.md#p33--number-of-solutions) |
| Negative and partners | [B7](./02-solved-numericals.md#b7--partners), [P7](./03-practice.md#p7--the-other-partner), [P8](./03-practice.md#p8--opposite-numbers) | [M4](./02-solved-numericals.md#m4--ratio-of-sums), [P21](./03-practice.md#p21--mixed-sum) | [A4](./02-solved-numericals.md#a4--squares-of-angles), [A10](./02-solved-numericals.md#a10--discriminant), [P34](./03-practice.md#p34--inequality) |
| Triangle, conversions | [B8](./02-solved-numericals.md#b8--with-a-triangle), [B9](./02-solved-numericals.md#b9--sine-of-an-arctangent), [B10](./02-solved-numericals.md#b10--double-angle), [P9](./03-practice.md#p9--small-triangle), [P10](./03-practice.md#p10--cotangent), [P11](./03-practice.md#p11--without-trigonometry) | [M5](./02-solved-numericals.md#m5--two-triangles), [M6](./02-solved-numericals.md#m6--nested), [P22](./03-practice.md#p22--two-triangles), [P23](./03-practice.md#p23--half-of-an-angle) | [A12](./02-solved-numericals.md#a12--side-of-a-triangle), [P35](./03-practice.md#p35--chain) |
| Sum of arctangents | [B11](./02-solved-numericals.md#b11--two-arctangents), [B12](./02-solved-numericals.md#b12--with-correction), [P12](./03-practice.md#p12--sum), [P13](./03-practice.md#p13--reciprocal) | [M7](./02-solved-numericals.md#m7--three-angles-make-180), [M8](./02-solved-numericals.md#m8--fractions), [P24](./03-practice.md#p24--four-fractions) | [A2](./02-solved-numericals.md#a2--which-are-true), [A7](./02-solved-numericals.md#a7--sum-with-a-letter), [P36](./03-practice.md#p36--machin), [P37](./03-practice.md#p37--right-triangle) |
| Double angles, substitution | [B13](./02-solved-numericals.md#b13--simplify), [B14](./02-solved-numericals.md#b14--half-angle), [P14](./03-practice.md#p14--sine-and-cosine) | [M9](./02-solved-numericals.md#m9--square-roots), [M10](./02-solved-numericals.md#m10--roots-of-sine), [P25](./03-practice.md#p25--root-with-a), [P26](./03-practice.md#p26--triple-angle) | [A3](./02-solved-numericals.md#a3--the-same-angle), [A11](./02-solved-numericals.md#a11--half-and-half), [P38](./03-practice.md#p38--true-for-which-x), [P39](./03-practice.md#p39--with-a-minus) |
| Equations | [B15](./02-solved-numericals.md#b15--short-equation), [P15](./03-practice.md#p15--easy-equation) | [M11](./02-solved-numericals.md#m11--equation-with-a-false-solution), [M12](./02-solved-numericals.md#m12--neighbours), [P27](./03-practice.md#p27--sum-45), [P28](./03-practice.md#p28--tangent-and-cosine) | [A5](./02-solved-numericals.md#a5--squares-and-a-sum), [A13](./02-solved-numericals.md#a13--three-false-friends), [P40](./03-practice.md#p40--product-equation), [P41](./03-practice.md#p41--integers) |
| Sines and cosines, three angles |  | [M13](./02-solved-numericals.md#m13--two-arcsines), [M14](./02-solved-numericals.md#m14--everything-at-its-maximum), [P29](./03-practice.md#p29--above-90) | [A8](./02-solved-numericals.md#a8--difference-of-arccosines), [P42](./03-practice.md#p42--three-arccosines) |
| Series |  | [M15](./02-solved-numericals.md#m15--first-telescope), [P30](./03-practice.md#p30--finite-telescope) | [A14](./02-solved-numericals.md#a14--sum-with-squares), [A15](./02-solved-numericals.md#a15--how-large-is-the-moon), [P43](./03-practice.md#p43--powers-of-two), [P44](./03-practice.md#p44--cotangent-series), [P45](./03-practice.md#p45--half-as-wide) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $\sin^{-1}$ in $[-\frac\pi2,\frac\pi2]$, $\cos^{-1}$ in $[0,\pi]$, $\tan^{-1}$ in $(-\frac\pi2,\frac\pi2)$. $\sin^{-1}(-x)=-\sin^{-1}x$, $\cos^{-1}(-x)=\pi-\cos^{-1}x$. $\sin^{-1}x+\cos^{-1}x=\frac\pi2$. $\sin^{-1}(\sin\theta)=\theta$ only in the range. $\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}$, add $\pi$ if $x,y\gt0$ and $xy\gt1$. Equations: test the solutions. Series: $\tan^{-1}\frac{b-a}{1+ab}=\tan^{-1}b-\tan^{-1}a$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
