# Integrals — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [The same integral, two answers](#2-the-same-integral-two-answer)
3. [Quick table for by parts](#3-quick-table-for-by-parts)
4. [A substitution that goes wrong](#4-a-substitution-that-goes-wro)
5. [Three famous results](#5-three-famous-results)
6. [Functions without a formula](#6-functions-without-a-formula)
7. [Simpson: numbers without a formula](#7-simpson-numbers-without-a-fo)
8. [Integrals in space](#8-integrals-in-space)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Limits there? Test $a+b-x$, odd or even, period **first**.
2. Simplify: identity, division, square.
3. Is a derivative standing beside its function?
4. Quadratic → square. Fraction → split. Product → parts.
5. Indefinite: differentiate the answer. Definite: is the size possible?

</details>

---

<a id="2-the-same-integral-two-answer"></a>
## 2. The same integral, two answers

![2. The same integral, two answers](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\int\sin x\cos x\thinspace dx$: with $t=\sin x$: $\dfrac{\sin^2x}2$. With $\sin2x$: $-\dfrac{\cos2x}4$.

Both are right: $\dfrac{\sin^2x}2=\dfrac14-\dfrac{\cos2x}4$. They differ by a constant. In a multiple-choice question compare the **derivatives**.

</details>

---

<a id="3-quick-table-for-by-parts"></a>
## 3. Quick table for by parts

![3. Quick table for by parts](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\int x^3e^{2x}dx$: differentiate one column, integrate the other, signs change.

| Sign | Derivatives | Integrals |
|---|---|---|
| $+$ | $x^3$ | $e^{2x}$ |
| $-$ | $3x^2$ | $\frac12e^{2x}$ |
| $+$ | $6x$ | $\frac14e^{2x}$ |
| $-$ | $6$ | $\frac18e^{2x}$ |
| | $0$ | $\frac1{16}e^{2x}$ |

Multiply along the diagonals: $e^{2x}\left(\frac{x^3}2-\frac{3x^2}4+\frac{6x}8-\frac6{16}\right)+C$.

</details>

---

<a id="4-a-substitution-that-goes-wro"></a>
## 4. A substitution that goes wrong

![4. A substitution that goes wrong](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\int_0^\pi\dfrac{dx}{1+\cos^2x}$ with $t=\tan x$: limits $0$ and $0$, "result $0$". Impossible: the function is positive!

$\tan x$ jumps at $\frac\pi2$. Right: $2\int_0^{\pi/2}$, then $t$ runs from $0$ to $\infty$: $\dfrac{\pi}{\sqrt2}$.

</details>

---

<a id="5-three-famous-results"></a>
## 5. Three famous results

![5. Three famous results](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Integral | Value | Trick |
|---|---|---|
| $\int_0^{\pi/2}\ln\sin x\thinspace dx$ | $-\frac\pi2\ln2$ | $a+b-x$, then $\sin2x$ |
| $\int_0^{\pi/4}\ln(1+\tan x)dx$ | $\frac\pi8\ln2$ | $a+b-x$ |
| $\int_0^\pi xf(\sin x)dx$ | $\frac\pi2\int_0^\pi f(\sin x)dx$ | $a+b-x$ |

</details>

---

<a id="6-functions-without-a-formula"></a>
## 6. Functions without a formula

![6. Functions without a formula](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$e^{-x^2}$, $\frac{\sin x}x$, $\frac1{\ln x}$, $\sqrt{1+x^3}$ have an integral, but nobody can write it with the known functions. That is proved.

So if such an integral has limits in the exam, look for a **property**, a derivative or an estimate.

</details>

---

<a id="7-simpson-numbers-without-a-fo"></a>
## 7. Simpson: numbers without a formula

![7. Simpson: numbers without a formula](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\int_a^bf\thinspace dx\approx\frac{b-a}6\left(f(a)+4f\left(\frac{a+b}2\right)+f(b)\right)$$

Exact up to degree $3$. $\int_0^1e^{-x^2}dx\approx\frac16(1+4\cdot0.7788+0.3679)=0.747$. True: $0.7468$.

</details>

---

<a id="8-integrals-in-space"></a>
## 8. Integrals in space

![8. Integrals in space](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Escape from the Earth:** the work against gravity is $\int_R^\infty\frac{GMm}{r^2}dr=\frac{GMm}R$. An infinite way, but a finite energy: that is why one can leave at all.

**Rocket:** $dv=-u\frac{dm}m$ gives $v=u\ln\frac{m_0}m$. The logarithm comes from $\int\frac{dm}m$.

**Finding the way without GPS:** a spacecraft measures its acceleration and integrates twice. A constant error $\varepsilon$ becomes $\frac12\varepsilon t^2$: so it must look at the stars from time to time.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $+C$ for every indefinite integral.
- [ ] $\ln|x|$, with the bars.
- [ ] $\frac1a$ for $f(ax+b)$.
- [ ] $\sqrt{x^2}=|x|$, $\sqrt{1-\cos2x}=\sqrt2|\sin x|$.
- [ ] New variable: new limits.
- [ ] Gap inside the interval?
- [ ] A positive function has a positive integral.
- [ ] Number or function? $\int_0^1f(t)dt$ is a number.

</details>

---

