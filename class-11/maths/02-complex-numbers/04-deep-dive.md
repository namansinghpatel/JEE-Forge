# Complex Numbers — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Why complex numbers are not "imaginary"](#1-why-complex-numbers-are-not)
2. [Which form, when?](#2-which-form-when)
3. [Half-angle trick](#3-half-angle-trick)
4. [Summing cosines and sines](#4-summing-cosines-and-sines)
5. [Picking every third term](#5-picking-every-third-term)
6. [Two unit arrows and three unit arrows](#6-two-unit-arrows-and-three-un)
7. [The angle condition step by step](#7-the-angle-condition-step-by)
8. [Tangents from the origin](#8-tangents-from-the-origin)
9. [How astronomers use complex numbers](#9-how-astronomers-use-complex)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-complex-numbers-are-not"></a>
## 1. Why complex numbers are not "imaginary"

![1. Why complex numbers are not "imaginary"](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Multiplying a number by $-1$ turns the number line by $180^\circ$. Which operation, done **twice**, gives this half turn? A quarter turn. That quarter turn is $i$.

So $i^2=-1$ means only: two quarter turns make a half turn. Nothing mysterious.

> [!NOTE]
> With complex numbers every polynomial of degree $n$ has exactly $n$ roots (counted with repetition). This is the Fundamental Theorem of Algebra.

</details>

---

<a id="2-which-form-when"></a>
## 2. Which form, when?

![2. Which form, when?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The question contains | Do this |
|---|---|
| a high power | polar form |
| "is real", "is purely imaginary" | $\bar z=z$, $\bar z=-z$ |
| $\lvert z\rvert=1$ | replace $\bar z$ by $\dfrac1z$, or $z=e^{i\theta}$ |
| $\lvert z-a\rvert$ | draw distances |
| both $z$ and $\bar z$, no picture | $z=x+iy$, two equations |
| $x^2+x+1$ | $\omega$ |
| a regular polygon, a turn | $e^{i\alpha}$ |

> [!TIP]
> Put $z=x+iy$ only when nothing better is visible. It always works, but it is the longest way.

</details>

---

<a id="3-half-angle-trick"></a>
## 3. Half-angle trick

![3. Half-angle trick](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $1+e^{i\theta}$ take out half the angle:
$$1+e^{i\theta}=2\cos\frac\theta2\thinspace e^{i\theta/2},\qquad1-e^{i\theta}=-2i\sin\frac\theta2\thinspace e^{i\theta/2}$$

The arrow $1+e^{i\theta}$ is the diagonal of a rhombus, so it halves the angle.

**Example:** $\left|1-e^{i\theta}\right|=2\left|\sin\dfrac\theta2\right|$: the length of a chord of the unit circle.

> [!WARNING]
> $2\cos\frac\theta2$ can be negative (for $\pi<\theta<2\pi$ here). Then the argument is $\frac\theta2$ plus or minus $\pi$.

</details>

---

<a id="4-summing-cosines-and-sines"></a>
## 4. Summing cosines and sines

![4. Summing cosines and sines](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$C=\cos\theta+\cos2\theta+\dots+\cos n\theta$ is the real part of $z+z^2+\dots+z^n$ with $z=e^{i\theta}$: a geometric series.

With the half-angle trick:
$$C=\frac{\sin\frac{n\theta}2}{\sin\frac\theta2}\cos\frac{(n+1)\theta}2,\qquad S=\frac{\sin\frac{n\theta}2}{\sin\frac\theta2}\sin\frac{(n+1)\theta}2$$

Here $\theta$ is not a multiple of $2\pi$.

> [!TIP]
> "Sum of cosines" → think "real part of a sum of powers".

</details>

---

<a id="5-picking-every-third-term"></a>
## 5. Picking every third term

![5. Picking every third term](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\omega$ is a filter: $1+\omega^k+\omega^{2k}$ is $3$ for multiples of $3$ and $0$ otherwise.

**Example.** Add every third binomial coefficient: $\binom n0+\binom n3+\binom n6+\cdots$

Put $x=1,\omega,\omega^2$ into $(1+x)^n$ and add:
$$\frac{2^n+(1+\omega)^n+(1+\omega^2)^n}3=\frac{2^n+2\cos\frac{n\pi}3}3$$

Test $n=3$: $\dfrac{8-2}3=2$, and $\binom30+\binom33=2$. Correct.

</details>

---

<a id="6-two-unit-arrows-and-three-un"></a>
## 6. Two unit arrows and three unit arrows

![6. Two unit arrows and three unit arrows](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If $|z_1|=|z_2|=|z_3|=1$ and $z_1+z_2+z_3=0$, the three points form an **equilateral triangle**.

**Why?** $z_1+z_2=-z_3$ has length $1$. Two unit arrows with a sum of length $1$ make an angle of $120^\circ$. The same holds for every pair.

Also: $|z_1+z_2+z_3|=\left|\dfrac1{z_1}+\dfrac1{z_2}+\dfrac1{z_3}\right|$, because $\dfrac1z=\bar z$ on the unit circle.

> [!NOTE]
> Parallelogram law, useful very often: $|z+w|^2+|z-w|^2=2|z|^2+2|w|^2$.

</details>

---

<a id="7-the-angle-condition-step-by"></a>
## 7. The angle condition step by step

![7. The angle condition step by step](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\arg\dfrac{z-a}{z-b}=\theta$: from $z$ the segment $ab$ is seen under the angle $\theta$.

1. All such points lie on an arc through $a$ and $b$ (equal angles over a chord).
2. $\theta=90^\circ$: half circle. $\theta<90^\circ$: the larger arc. $\theta>90^\circ$: the smaller arc.
3. **Which side?** Test one point. For $a=2$, $b=-2$, $\theta>0$ it is the upper side.
4. The end points $a$, $b$ never belong to it.

> [!WARNING]
> With $\theta=0$ you get the line through $a$, $b$ **outside** the segment, with $\theta=\pi$ the open segment between them.

</details>

---

<a id="8-tangents-from-the-origin"></a>
## 8. Tangents from the origin

![8. Tangents from the origin](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For the disc $|z-c|\le r$ with $|c|>r$:

- nearest point: distance $|c|-r$; farthest point: $|c|+r$
- greatest and least argument: the ray **touches** the circle
- tangent length $\sqrt{|c|^2-r^2}$, half angle $\phi$ with $\sin\phi=\dfrac r{|c|}$

> [!IMPORTANT]
> The point with the smallest argument is not the rightmost point of the circle. See [A15](./02-solved-numericals.md#a15--smallest-argument).

</details>

---

<a id="9-how-astronomers-use-complex"></a>
## 9. How astronomers use complex numbers

![9. How astronomers use complex numbers](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Radio telescopes.** A radio wave has a strength and a phase: exactly one complex number $Ae^{i\phi}$. Two dishes that look at the same source record two such numbers. A computer multiplies one with the **conjugate** of the other. The product keeps the phase **difference**, and this tells from which direction the wave came.

**Many dishes, one picture.** The Event Horizon Telescope combined dishes on several continents in this way. The result was the first picture of the shadow of a black hole (galaxy M87, published in 2019).

**Turning a telescope camera.** When a picture has to be turned by an angle $\alpha$, every point $x+iy$ is multiplied by $e^{i\alpha}$.

> [!NOTE]
> Two waves with the same strength and opposite phase cancel: $1+e^{i\pi}=0$.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $\sqrt{-a}\sqrt{-b}=-\sqrt{ab}$ for positive $a$, $b$.
- [ ] $\mathrm{Im}(3-4i)=-4$, not $-4i$.
- [ ] Principal argument in $(-\pi,\pi]$. Quadrant first, then $\tan^{-1}$.
- [ ] $|z+3|$: distance from $-3$.
- [ ] Conjugate roots only with real coefficients.
- [ ] nth roots: there are $n$ of them.
- [ ] $\arg\dfrac{z-a}{z-b}=\theta$: only one arc.
- [ ] Sum of distances: compare with the distance of the foci.
- [ ] A bound must be reached.
- [ ] No $<$ or $>$ between complex numbers.

</details>

---

