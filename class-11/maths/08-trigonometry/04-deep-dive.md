# Trigonometry — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [All formulas from one](#1-all-formulas-from-one)
2. [Proving an identity: a plan](#2-proving-an-identity-a-plan)
3. [Choosing the way for an equation](#3-choosing-the-way-for-an-equa)
4. [Counting solutions with a graph](#4-counting-solutions-with-a-gr)
5. [The unclear case, step by step](#5-the-unclear-case-step-by-ste)
6. [Extreme values: four tools](#6-extreme-values-four-tools)
7. [Trigonometry in physics](#7-trigonometry-in-physics)
8. [How astronomers use trigonometry](#8-how-astronomers-use-trigonom)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-all-formulas-from-one"></a>
## 1. All formulas from one

![1. All formulas from one](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Only $\cos(A-B)=\cos A\cos B+\sin A\sin B$ has to be proved (distance of two points on the unit circle, measured in two ways). The rest follows:

| From | You get |
|---|---|
| $B\to-B$ | $\cos(A+B)$ |
| $A\to90^\circ-A$ | $\sin(A\pm B)$ |
| divide | $\tan(A\pm B)$ |
| $B=A$ | double angle |
| $B=2A$ | triple angle |
| $\theta\to\frac\theta2$ | half angle |
| add and subtract | product to sum, sum to product |

> [!TIP]
> If you forget a formula in the exam, go back to $A\pm B$. It takes twenty seconds.

</details>

---

<a id="2-proving-an-identity-a-plan"></a>
## 2. Proving an identity: a plan

![2. Proving an identity: a plan](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Look for squares: $\sin^2+\cos^2$, $\sec^2-\tan^2$.
2. Different angles? Bring them to the same angle.
3. Sums of sines or cosines? Make products.
4. A lonely $1$ next to a cosine? Half angle.
5. Tangents and cotangents? Go to $\sin$ and $\cos$.

> [!WARNING]
> Never move terms across the equals sign as if the identity were already true. Change one side until it is the other.

</details>

---

<a id="3-choosing-the-way-for-an-equa"></a>
## 3. Choosing the way for an equation

![3. Choosing the way for an equation](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | Do |
|---|---|
| $\sin^2$ and $\cos$, or $\cos^2$ and $\sin$ | one function, quadratic |
| $a\cos x+b\sin x=c$ | divide by $\sqrt{a^2+b^2}$ |
| $\sin5x+\sin3x+\dots=0$ | sum to product |
| only degree $2$ in $\sin$ and $\cos$ | divide by $\cos^2x$ (after testing $\cos x=0$) |
| $\sin x+\cos x$ and $\sin x\cos x$ | $t=\sin x+\cos x$, $\sin x\cos x=\dfrac{t^2-1}2$ |
| a sum equal to its greatest possible value | every part must be at its maximum |

**Example of the last row:** $\sin x+\cos4x=2$ needs $\sin x=1$ **and** $\cos4x=1$. $x=\dfrac\pi2$: $\cos2\pi=1$. Solution $2n\pi+\dfrac\pi2$.

</details>

---

<a id="4-counting-solutions-with-a-gr"></a>
## 4. Counting solutions with a graph

![4. Counting solutions with a graph](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For equations like $\sin x=\dfrac x{10}$ there is no exact solution. Draw both sides.

1. Where can a solution be? $|\sin x|\le1$ gives $|x|\le10$.
2. Count the arches in this interval.
3. Look carefully at the last arch: does the line still reach it?
4. Use symmetry. Do not forget $x=0$.

> [!TIP]
> In $[0,2\pi]$ an equation in $\sin(kx)$ usually has $2k$ solutions for a value between $-1$ and $1$ (not $0$).

</details>

---

<a id="5-the-unclear-case-step-by-ste"></a>
## 5. The unclear case, step by step

![5. The unclear case, step by step](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Given $a$, $b$ and the acute angle $A$. The height from $C$ is $h=b\sin A$.

| Condition | Triangles |
|---|---|
| $a<h$ | $0$ |
| $a=h$ | $1$ (right angle) |
| $h<a<b$ | $2$ |
| $a\ge b$ | $1$ |

> [!TIP]
> Quadratic way: $a^2=b^2+c^2-2bc\cos A$ is a quadratic in $c$. Count its positive roots.

</details>

---

<a id="6-extreme-values-four-tools"></a>
## 6. Extreme values: four tools

![6. Extreme values: four tools](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. $a\cos x+b\sin x$: $\pm\sqrt{a^2+b^2}$
2. Quadratic in $\sin x$ or $\cos x$: complete the square, and remember $-1\le t\le1$
3. $a^2\tan^2x+b^2\cot^2x\ge2ab$: AM and GM
4. $a^2\sec^2x+b^2\operatorname{cosec}^2x\ge(a+b)^2$: write $\sec^2=1+\tan^2$, then tool 3

> [!WARNING]
> $\sin^2x+\operatorname{cosec}^2x\ge2$, but $\sin x+\operatorname{cosec}x$ can be negative: AM–GM needs positive numbers.

</details>

---

<a id="7-trigonometry-in-physics"></a>
## 7. Trigonometry in physics

![7. Trigonometry in physics](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Topic | Formula used |
|---|---|
| projectile range $\dfrac{u^2\sin2\theta}g$ | $2\sin\theta\cos\theta$; equal for $\theta$ and $90^\circ-\theta$ |
| adding two waves | $\sin C+\sin D$ |
| beats | the slow factor $\cos\dfrac{C-D}2$ |
| resultant of two forces | cosine rule with the angle between them |
| small angles | $\sin\theta\approx\tan\theta\approx\theta$ (radians) |

> [!NOTE]
> Resultant: $R^2=P^2+Q^2+2PQ\cos\theta$. The plus sign: here $\theta$ is the angle between the arrows at **one** starting point. In the force triangle the angle is $180^\circ-\theta$.

</details>

---

<a id="8-how-astronomers-use-trigonom"></a>
## 8. How astronomers use trigonometry

![8. How astronomers use trigonometry](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Aristarchus** (about 270 BC) measured the angle between Sun and Moon at half moon, when the triangle Earth–Moon–Sun has a right angle at the Moon. The idea was right. The angle is $89.85^\circ$, but he took $87^\circ$, and his Sun came out about twenty times too near.

**Parallax.** In half a year the Earth moves from one side of its orbit to the other. A near star shifts against the far ones. With half of the shift $p$:
$$d=\frac{1\text{ AU}}{\tan p}\approx\frac{1\text{ AU}}p$$

For $p=1$ arcsecond $d$ is one **parsec** $=3.26$ light years $\approx206265$ AU. The satellite Gaia measured such angles for more than a billion stars.

**Aryabhata** (born 476) gave a table of half chords, *ardha-jya*. The word travelled through Arabic into Latin, and there *jya* became *sinus*: our sine is an Indian idea.

> [!TIP]
> Height of the Pole Star above the horizon $\approx$ your latitude. In Gurugram about $28^\circ$.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Radians in $l=r\theta$.
- [ ] Quadrant decides the sign.
- [ ] $\sin(A+B)\ne\sin A+\sin B$.
- [ ] $\cos C-\cos D$: minus sign.
- [ ] Do not divide by $\sin x$ or $\cos x$.
- [ ] $|\sin x|\le1$: throw away impossible values.
- [ ] Check after squaring.
- [ ] $\sin x=\sin\alpha$ has two families in one turn.
- [ ] Two sides and a not enclosed angle: up to two triangles.
- [ ] $\sin^{-1}x$ is an angle, not $\dfrac1{\sin x}$.

</details>

---

