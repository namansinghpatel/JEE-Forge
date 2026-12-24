# Limits and Derivatives — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Why sine x over x goes to 1](#1-why-sine-x-over-x-goes-to-1)
2. [A route through every limit question](#2-a-route-through-every-limit)
3. [Three ways for one limit](#3-three-ways-for-one-limit)
4. [Small quantities: what may be replaced](#4-small-quantities-what-may-be)
5. [Constants from a given limit](#5-constants-from-a-given-limit)
6. [Continuous or not?](#6-continuous-or-not)
7. [Limits in physics](#7-limits-in-physics)
8. [Area of the circle by limits](#8-area-of-the-circle-by-limits)
9. [How astronomers use limits](#9-how-astronomers-use-limits)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-sine-x-over-x-goes-to-1"></a>
## 1. Why sine x over x goes to 1

![1. Why sine x over x goes to 1](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Compare three areas in the unit circle for $0<x<\dfrac\pi2$:

- small triangle: $\frac12\sin x$
- sector: $\frac12x$
- large triangle: $\frac12\tan x$

$$\frac12\sin x<\frac12x<\frac12\tan x$$

Divide by $\frac12\sin x$ and turn over: $\cos x<\dfrac{\sin x}x<1$. Now squeeze: $\cos x\to1$.

> [!NOTE]
> The sector has the area $\frac12x$ only if $x$ is in radians. This is why calculus uses radians.

</details>

---

<a id="2-a-route-through-every-limit"></a>
## 2. A route through every limit question

![2. A route through every limit question](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Put $x=a$ in. Finished?
2. Which form? $\frac00$, $\frac\infty\infty$, $\infty-\infty$, $1^\infty$, …
3. $x\to a$ with trigonometry: $x=a+h$.
4. Take out factors that have a normal limit (they are harmless).
5. Make the standard limits.
6. Everything cancels? Series or L'Hôpital.
7. $|\cdot|$, $[\cdot]$, $\lbrace \cdot\rbrace$ in it? Left and right separately.

> [!TIP]
> Step 4 saves the most time. In $\dfrac{(\tan x-\sin x)\cos x}{x^3}$ the factor $\cos x\to1$ can be dropped at once.

</details>

---

<a id="3-three-ways-for-one-limit"></a>
## 3. Three ways for one limit

![3. Three ways for one limit](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$

- **Factor:** $\dfrac{\tan x}x\cdot\dfrac{1-\cos x}{x^2}\to\dfrac12$
- **Series:** $\left(x+\dfrac{x^3}3\right)-\left(x-\dfrac{x^3}6\right)=\dfrac{x^3}2$
- **L'Hôpital:** three times, long

> [!IMPORTANT]
> Choose the shortest way, use a second one to check.

</details>

---

<a id="4-small-quantities-what-may-be"></a>
## 4. Small quantities: what may be replaced

![4. Small quantities: what may be replaced](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $u\to0$ inside a **product or quotient**:

| Replace | By |
|---|---|
| $\sin u$, $\tan u$, $e^u-1$, $\ln(1+u)$ | $u$ |
| $1-\cos u$ | $\dfrac{u^2}2$ |
| $(1+u)^n-1$ | $nu$ |
| $a^u-1$ | $u\ln a$ |

**Example:** $\dfrac{1-\cos(1-\cos2x)}{x^4}$: inside $u=1-\cos2x\approx2x^2$, outside $\dfrac{u^2}2=2x^4$. Limit $2$.

> [!WARNING]
> In sums and differences first check that the leading parts do not cancel.

</details>

---

<a id="5-constants-from-a-given-limit"></a>
## 5. Constants from a given limit

![5. Constants from a given limit](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\displaystyle\lim_{x\to0}\frac{ae^x-b\cos x+ce^{-x}}{x\sin x}=2$

Write the numerator in powers of $x$:
$$(a-b+c)+(a-c)x+\frac{a+b+c}2x^2+\cdots$$

The denominator is like $x^2$. So the first two brackets are $0$, the third part gives $2$: $a=1,b=2,c=1$.

> [!TIP]
> Denominator $x^k$: all parts below $x^k$ must be $0$.

</details>

---

<a id="6-continuous-or-not"></a>
## 6. Continuous or not?

![6. Continuous or not?](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f$ is **continuous** at $a$ if $\displaystyle\lim_{x\to a}f(x)=f(a)$: you can draw it without lifting the pen.

| Kind of gap | Example |
|---|---|
| hole (can be repaired) | $\dfrac{x^2-9}{x-3}$ at $3$: put $f(3)=6$ |
| jump | $[x]$ at integers |
| runs away | $\dfrac1x$ at $0$ |
| wild | $\sin\dfrac1x$ at $0$ |

Differentiable implies continuous. The other way is wrong: $|x|$ at $0$.

> [!NOTE]
> This is the first topic of calculus in Class 12.

</details>

---

<a id="7-limits-in-physics"></a>
## 7. Limits in physics

![7. Limits in physics](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Quantity | Limit |
|---|---|
| speed | $\displaystyle\lim_{\Delta t\to0}\frac{\Delta x}{\Delta t}$ |
| acceleration | $\displaystyle\lim_{\Delta t\to0}\frac{\Delta v}{\Delta t}$ |
| density at a point | mass over volume of a smaller and smaller piece |
| current | charge over time, $\Delta t\to0$ |

**Terminal speed:** $v=v_T\left(1-e^{-kt}\right)\to v_T$ for $t\to\infty$. For small $t$: $v\approx v_Tkt$, as in free fall with $g=v_Tk$.

> [!TIP]
> Check a physics formula at its limits: very small, very large, zero friction. This finds many mistakes.

</details>

---

<a id="8-area-of-the-circle-by-limits"></a>
## 8. Area of the circle by limits

![8. Area of the circle by limits](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A regular $n$-gon in a circle with radius $r$: area $\dfrac n2r^2\sin\dfrac{2\pi}n$.

| $n$ | Area for $r=1$ |
|---|---|
| $6$ | $2.598$ |
| $12$ | $3.000$ |
| $96$ | $3.1394$ |
| $n\to\infty$ | $\pi=3.14159\dots$ |

Archimedes worked with $96$ sides inside and outside, and got $3\frac{10}{71}<\pi<3\frac17$.

> [!NOTE]
> Around the year 1400 Madhava of Sangamagrama in Kerala found **series** for $\pi$, sine and cosine, long before Europe.

</details>

---

<a id="9-how-astronomers-use-limits"></a>
## 9. How astronomers use limits

![9. How astronomers use limits](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Small angles.** Objects in the sky are far away, their angles $\theta$ are tiny. Then $\sin\theta\approx\tan\theta\approx\theta$, and size = distance $\times$ angle. For the Sun: $1.5\cdot10^{11}\cdot0.0093\approx1.4\cdot10^9$ m.

**Speed of a planet.** Kepler's second law speaks about area per time. Taken as a limit for a very short time it is the statement: $\frac12r^2\omega$ is constant. So a planet moves fastest when it is nearest to the Sun.

**Escape speed.** To go from height to height costs energy. The total to infinity is a **finite** limit: $\dfrac{GMm}R$. From it follows $v=\sqrt{\dfrac{2GM}R}$, for the Earth $11.2$ km/s. If this limit were infinite, no spacecraft could leave.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Same expression above and below in $\frac{\sin u}u$, and $u\to0$.
- [ ] $x\to\infty$: $\frac{\sin x}x\to0$.
- [ ] $x\to-\infty$: $\sqrt{x^2}=-x$.
- [ ] $1^\infty$ is not $1$.
- [ ] Do not replace inside a difference.
- [ ] $[x]$, $\lbrace x\rbrace$, $|x|$: both sides.
- [ ] Limit exists even if $f(a)$ does not.
- [ ] L'Hôpital only for $\frac00$ and $\frac\infty\infty$.
- [ ] Quotient rule: $u'v-uv'$ in this order.
- [ ] Degrees: factor $\frac\pi{180}$.

</details>

---

