# Complex Numbers — Concepts

> **Class 11 · Maths · Chapter 2** — the number $i$, plane, modulus, argument, De Moivre, cube roots of unity, rotation, loci
> **Prerequisites:** roots of a quadratic equation, sine and cosine, distance between two points
> **JEE weightage:** High: two or three questions a year in JEE Main, and a favourite of JEE Advanced (loci, rotation, roots of unity).

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [The number i](#1-the-number-i)
2. [Calculating with complex numbers](#2-calculating-with-complex-num)
3. [Conjugate and modulus](#3-conjugate-and-modulus)
4. [The plane](#4-the-plane)
5. [The argument](#5-the-argument)
6. [Polar form and Euler form](#6-polar-form-and-euler-form)
7. [De Moivre's theorem](#7-de-moivre-s-theorem)
8. [Square roots](#8-square-roots)
9. [Cube roots of unity](#9-cube-roots-of-unity)
10. [Quadratic equations with complex roots](#10-quadratic-equations-with-com)

**Advanced (JEE Main & Advanced depth):**

11. [nth roots of unity](#11-nth-roots-of-unity)
12. [Multiplying is turning](#12-multiplying-is-turning)
13. [Curves from conditions](#13-curves-from-conditions)
14. [Greatest and least modulus](#14-greatest-and-least-modulus)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Complex Numbers concept map](./assets/cards/c0.webp)

---

<a id="1-the-number-i"></a>
## 1. The number i

![1. The number i](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

There is no real number with $x^2=-1$. So we invent one and call it $i$:
$$\boxed{i^2=-1}$$

A **complex number** is $z=a+ib$ with real $a$ and $b$. $a=\mathrm{Re}\thinspace z$ is the real part, $b=\mathrm{Im}\thinspace z$ the imaginary part. The imaginary part is the **real** number $b$, without the $i$.

| $i^1$ | $i^2$ | $i^3$ | $i^4$ | $i^5$ |
|---|---|---|---|---|
| $i$ | $-1$ | $-i$ | $1$ | $i$ |

The powers repeat after $4$ steps. Divide the exponent by $4$ and look only at the remainder.

> [!TIP]
> Four powers in a row always add up to $0$.

> [!WARNING]
> $\sqrt{-4}\cdot\sqrt{-9}$ is not $\sqrt{36}$. First write $2i\cdot3i=-6$. The rule $\sqrt a\sqrt b=\sqrt{ab}$ fails if both numbers are negative.

</details>

---

<a id="2-calculating-with-complex-num"></a>
## 2. Calculating with complex numbers

![2. Calculating with complex numbers](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Calculate as with $a+bx$ and replace $i^2$ by $-1$.

| | $z=a+ib$, $w=c+id$ |
|---|---|
| add | $(a+c)+i(b+d)$ |
| multiply | $(ac-bd)+i(ad+bc)$ |
| divide | multiply top and bottom by the conjugate $c-id$ |

**Equal** means: real parts equal **and** imaginary parts equal. One complex equation gives two real equations.

> [!WARNING]
> There is no "larger" or "smaller" for complex numbers. $3+i>2$ has no meaning. Only moduli can be compared.

</details>

---

<a id="3-conjugate-and-modulus"></a>
## 3. Conjugate and modulus

![3. Conjugate and modulus](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Conjugate:** $\bar z=a-ib$. **Modulus:** $|z|=\sqrt{a^2+b^2}$.
$$\boxed{z\bar z=|z|^2}$$

- $z+\bar z=2\mathrm{Re}\thinspace z$ and $z-\bar z=2i\mathrm{Im}\thinspace z$
- $\overline{z+w}=\bar z+\bar w$, $\overline{zw}=\bar z\bar w$
- $|zw|=|z||w|$, $\left|\dfrac zw\right|=\dfrac{|z|}{|w|}$, $|z^n|=|z|^n$
- $\dfrac1z=\dfrac{\bar z}{|z|^2}$. For $|z|=1$: $\dfrac1z=\bar z$.

| $z$ is | Test |
|---|---|
| real | $\bar z=z$ |
| purely imaginary | $\bar z=-z$ and $z\ne0$ |

> [!WARNING]
> $|z+w|$ is in general **not** $|z|+|w|$.

</details>

---

<a id="4-the-plane"></a>
## 4. The plane

![4. The plane](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Every complex number is a **point** $(a,b)$ and at the same time an **arrow** from the origin.

- $|z|$ is the length of the arrow.
- $\bar z$ is the mirror image in the real axis. $-z$ is the opposite point.
- $z+w$: put the arrows one after the other (parallelogram).

$$\boxed{|z-w|=\text{distance between } z \text{ and } w}$$

> [!IMPORTANT]
> Read $|z-2i|$ as "distance from $z$ to $2i$" and $|z+3|$ as "distance from $z$ to $-3$". This one habit solves half of the chapter.

</details>

---

<a id="5-the-argument"></a>
## 5. The argument

![5. The argument](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The **argument** is the angle of the arrow with the positive real axis. The **principal** argument lies in $(-\pi,\pi]$.

Let $\alpha$ be the acute angle with $\tan\alpha=\left|\dfrac ba\right|$.

| Quadrant | $\arg z$ | Example |
|---|---|---|
| I | $\alpha$ | $1+i$: $\frac\pi4$ |
| II | $\pi-\alpha$ | $-1+i$: $\frac{3\pi}4$ |
| III | $-\pi+\alpha$ | $-1-i$: $-\frac{3\pi}4$ |
| IV | $-\alpha$ | $1-i$: $-\frac\pi4$ |

$\arg(zw)=\arg z+\arg w$ and $\arg\dfrac zw=\arg z-\arg w$. If the result leaves $(-\pi,\pi]$, add or subtract $2\pi$.

> [!WARNING]
> $\tan^{-1}\dfrac ba$ alone is right only for $a>0$. Draw the point first. The number $0$ has no argument.

</details>

---

<a id="6-polar-form-and-euler-form"></a>
## 6. Polar form and Euler form

![6. Polar form and Euler form](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{z=r(\cos\theta+i\sin\theta)=re^{i\theta}}$$

| | Best form |
|---|---|
| adding, subtracting | $a+ib$ |
| multiplying, dividing, powers, roots | $re^{i\theta}$ |

$$z_1z_2=r_1r_2\thinspace e^{i(\theta_1+\theta_2)},\qquad \frac{z_1}{z_2}=\frac{r_1}{r_2}\thinspace e^{i(\theta_1-\theta_2)}$$

**Lengths multiply, angles add.**

> [!TIP]
> Know these by heart: $e^{i\pi}=-1$, $e^{i\pi/2}=i$, $1+i=\sqrt2\thinspace e^{i\pi/4}$, $\sqrt3+i=2e^{i\pi/6}$, $1+i\sqrt3=2e^{i\pi/3}$.

</details>

---

<a id="7-de-moivre-s-theorem"></a>
## 7. De Moivre's theorem

![7. De Moivre's theorem](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta}$$

This is just "multiply $n$ times: the angle adds up $n$ times". It holds for every integer $n$.

**What it is good for:**

- large powers: $(1+i)^{20}=(\sqrt2)^{20}e^{5\pi i}=-1024$
- formulas for $\cos n\theta$ and $\sin n\theta$: expand, then compare real and imaginary parts
- for $z=e^{i\theta}$: $z^n+\dfrac1{z^n}=2\cos n\theta$ and $z^n-\dfrac1{z^n}=2i\sin n\theta$

> [!WARNING]
> It works only for $\cos\theta+i\sin\theta$. For $\sin\theta+i\cos\theta$ write $\cos(90^\circ-\theta)+i\sin(90^\circ-\theta)$ first.

</details>

---

<a id="8-square-roots"></a>
## 8. Square roots

![8. Square roots](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

To find $\sqrt{a+ib}$ put it equal to $x+iy$ and square:

- $x^2-y^2=a$
- $2xy=b$: this gives the **signs**
- $x^2+y^2=\sqrt{a^2+b^2}$: this makes it quick

**Example:** $\sqrt{-7-24i}$: $x^2-y^2=-7$, $x^2+y^2=25$, so $x^2=9$, $y^2=16$. $xy<0$: $\pm(3-4i)$.

$$\boxed{\sqrt{re^{i\theta}}=\pm\sqrt r\thinspace e^{i\theta/2}}$$

> [!TIP]
> Check by squaring. It takes five seconds.

</details>

---

<a id="9-cube-roots-of-unity"></a>
## 9. Cube roots of unity

![9. Cube roots of unity](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$z^3=1$ has three solutions: $1$, $\omega$, $\omega^2$ with
$$\omega=\frac{-1+i\sqrt3}2,\qquad\omega^2=\bar\omega=\frac{-1-i\sqrt3}2$$
$$\boxed{1+\omega+\omega^2=0\qquad\omega^3=1}$$

They form an equilateral triangle on the unit circle.

- $1+\omega=-\omega^2$, $1+\omega^2=-\omega$
- $1+\omega^n+\omega^{2n}=3$ if $n$ is a multiple of $3$, otherwise $0$
- $x^2+x+1=(x-\omega)(x-\omega^2)$
- $a^3+b^3+c^3-3abc=(a+b+c)(a+b\omega+c\omega^2)(a+b\omega^2+c\omega)$

> [!TIP]
> If you see $x^2+x+1=0$ or $x+\dfrac1x=-1$, write at once: $x=\omega$ or $\omega^2$.

</details>

---

<a id="10-quadratic-equations-with-com"></a>
## 10. Quadratic equations with complex roots

![10. Quadratic equations with complex roots](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $ax^2+bx+c=0$ with real coefficients and $D<0$:
$$\boxed{x=\frac{-b\pm i\sqrt{|D|}}{2a}}$$

The two roots are **conjugates**. If you know one, you know both.

**Example:** real quadratic with the root $2+i$: the other is $2-i$. Sum $4$, product $5$: $x^2-4x+5=0$.

> [!WARNING]
> The conjugate rule needs **real** coefficients. $x^2-ix=0$ has the roots $0$ and $i$, but not $-i$.

</details>

---

<a id="11-nth-roots-of-unity"></a>
## 11. nth roots of unity

![11. nth roots of unity](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$z^n=1$ has $n$ solutions: $1,\alpha,\alpha^2,\dots,\alpha^{n-1}$ with $\alpha=e^{2\pi i/n}$. They are the corners of a regular $n$-gon.

- Sum: $1+\alpha+\dots+\alpha^{n-1}=0$
- Product: $(-1)^{n-1}$

$$\boxed{(1-\alpha)(1-\alpha^2)\cdots(1-\alpha^{n-1})=n}$$

**Why?** $\dfrac{z^n-1}{z-1}=1+z+\dots+z^{n-1}$ has exactly these roots. Put $z=1$.

**Roots of any number:** $z^n=re^{i\theta}$ has the $n$ solutions $\sqrt[n]r\thinspace e^{i(\theta+2k\pi)/n}$, $k=0,\dots,n-1$.

> [!TIP]
> The **real part** of "sum $=0$" gives sums of cosines, for example $\cos\frac{2\pi}5+\cos\frac{4\pi}5=-\frac12$.

</details>

---

<a id="12-multiplying-is-turning"></a>
## 12. Multiplying is turning

![12. Multiplying is turning](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Multiplying by $e^{i\alpha}$ turns the arrow by $\alpha$ anticlockwise. Multiplying by $i$ turns by $90^\circ$.

About another centre $z_0$ turn the **vector from $z_0$**:
$$\boxed{z'-z_0=(z-z_0)\thinspace e^{i\alpha}}$$

| Figure | Condition |
|---|---|
| equilateral triangle | $z_3-z_1=(z_2-z_1)e^{\pm i\pi/3}$ |
| square, side $AB$ | $D-A=\pm i\thinspace (B-A)$ |
| right angle at $z_1$ | $\dfrac{z_3-z_1}{z_2-z_1}$ purely imaginary |
| three points in one line | the same quotient is real |

> [!IMPORTANT]
> Equilateral triangle in one formula: $z_1^2+z_2^2+z_3^2=z_1z_2+z_2z_3+z_3z_1$.

</details>

---

<a id="13-curves-from-conditions"></a>
## 13. Curves from conditions

![13. Curves from conditions](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Condition | Curve |
|---|---|
| $\lvert z-a\rvert=r$ | circle, centre $a$ |
| $\lvert z-a\rvert=\lvert z-b\rvert$ | perpendicular bisector of $ab$ |
| $\lvert z-a\rvert=k\lvert z-b\rvert$, $k\ne1$ | circle (Apollonius) |
| $\lvert z-a\rvert+\lvert z-b\rvert=2c$, $2c>\lvert a-b\rvert$ | ellipse with foci $a$, $b$ |
| $\bigl\lvert\lvert z-a\rvert-\lvert z-b\rvert\bigr\rvert=2c$, $0<2c<\lvert a-b\rvert$ | hyperbola with foci $a$, $b$ |
| $\arg(z-a)=\theta$ | ray starting at $a$, without $a$ |
| $\arg\dfrac{z-a}{z-b}=\theta$, $0<\theta<\pi$ | **arc** of a circle through $a$, $b$ |

> [!WARNING]
> If the sum of the distances is exactly $|a-b|$, the ellipse shrinks to the segment. And the argument condition gives only **one** arc, never the whole circle.

> [!TIP]
> Picture not clear? Put $z=x+iy$ and square.

</details>

---

<a id="14-greatest-and-least-modulus"></a>
## 14. Greatest and least modulus

![14. Greatest and least modulus](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\bigl||z|-|w|\bigr|\le|z\pm w|\le|z|+|w|}$$

It says: one side of a triangle is shorter than the other two together.

**On a circle** $|z-c|=r$ the distance from a point $p$ lies between $\bigl||p-c|-r\bigr|$ and $|p-c|+r$.

**With** $\left|z-\dfrac kz\right|=m$ ($k,m>0$): $\bigl||z|-\frac k{|z|}\bigr|\le m$ gives $|z|_{\max}=\dfrac{m+\sqrt{m^2+4k}}2$.

> [!IMPORTANT]
> A bound is the greatest value only if it is **reached**. Give one $z$ that does it.

</details>

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Powers of $i$, calculating | [B1](./02-solved-numericals.md#b1--powers-of-i), [B3](./02-solved-numericals.md#b3--divide) | [M1](./02-solved-numericals.md#m1--a-large-power), [M2](./02-solved-numericals.md#m2--smallest-exponent) | [A14](./02-solved-numericals.md#a14--sum-of-a-series-with-i) |
| Conjugate and modulus | [B5](./02-solved-numericals.md#b5--modulus-and-conjugate) | [M5](./02-solved-numericals.md#m5--equation-with-conjugate), [M6](./02-solved-numericals.md#m6--modulus-of-a-long-fraction) | [A4](./02-solved-numericals.md#a4--statements-about-modulus-one), [A9](./02-solved-numericals.md#a9--an-equation-with-modulus) |
| Argument, polar form | [B7](./02-solved-numericals.md#b7--four-arguments), [B8](./02-solved-numericals.md#b8--polar-form) | [M7](./02-solved-numericals.md#m7--argument-of-a-quotient) | [A15](./02-solved-numericals.md#a15--smallest-argument), [P21](./03-practice.md#p21--argument-of-a-power) |
| De Moivre | [B15](./02-solved-numericals.md#b15--de-moivre) | [M13](./02-solved-numericals.md#m13--triple-angle) | [A11](./02-solved-numericals.md#a11--trigonometric-sum), [P39](./03-practice.md#p39--cosines-in-a-row) |
| Square roots | [P17](./03-practice.md#p17--square-root-again) | [M3](./02-solved-numericals.md#m3--square-root) | [P18](./03-practice.md#p18--square-roots-of-i) |
| Cube roots of unity | [B12](./02-solved-numericals.md#b12--powers-of-omega) | [M8](./02-solved-numericals.md#m8--omega-in-brackets), [P22](./03-practice.md#p22--omega-fraction) | [A6](./02-solved-numericals.md#a6--cubic-with-omega), [A13](./02-solved-numericals.md#a13--real-or-not) |
| nth roots | [P24](./03-practice.md#p24--cube-roots) | [M14](./02-solved-numericals.md#m14--fourth-roots) | [A2](./02-solved-numericals.md#a2--sum-of-a-power-chain), [P42](./03-practice.md#p42--product-over-roots) |
| Rotation | [P29](./03-practice.md#p29--turn-by-sixty) | [M15](./02-solved-numericals.md#m15--a-rotation) | [A1](./02-solved-numericals.md#a1--equilateral-triangle), [A12](./02-solved-numericals.md#a12--square-on-a-side) |
| Curves | [B14](./02-solved-numericals.md#b14--which-curve) | [M9](./02-solved-numericals.md#m9--equal-distances), [M10](./02-solved-numericals.md#m10--apollonius) | [A5](./02-solved-numericals.md#a5--angle-condition), [A7](./02-solved-numericals.md#a7--matching-curves) |
| Greatest and least | [P25](./03-practice.md#p25--nearest-and-farthest) | [M11](./02-solved-numericals.md#m11--largest-and-smallest-distance) | [A3](./02-solved-numericals.md#a3--greatest-modulus), [A10](./02-solved-numericals.md#a10--the-nearest-point) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> A complex number is a point and an arrow. $a+ib$ is for adding, $re^{i\theta}$ for multiplying: lengths multiply, angles add. $|z-w|$ is a distance. Roots of unity sit on a regular polygon and add up to zero. Multiplying by $e^{i\alpha}$ turns.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
