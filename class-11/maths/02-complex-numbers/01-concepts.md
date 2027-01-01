# Complex Numbers — Concepts

> **Class 11 · Maths · Chapter 2** — the number $i$, plane, modulus, argument, De Moivre, cube roots of unity, rotation, loci
> **Prerequisites:** roots of a quadratic equation, sine and cosine, distance between two points
> **JEE weightage:** High: two or three questions a year in JEE Main, and a favourite of JEE Advanced (loci, rotation, roots of unity).

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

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

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| $i^{2026}$, root of a negative number | remainder of the exponent by $4$; first write $i$ | [1](#1-the-number-i) |
| add, multiply, divide, "find real $x$, $y$" | $a+ib$, conjugate below; compare parts | [2](#2-calculating-with-complex-num) |
| $\bar z$, $\lvert z\rvert$, modulus of a long product | $z\bar z=\lvert z\rvert^2$; modulus goes through products | [3](#3-conjugate-and-modulus) |
| "how far apart", points | $\lvert z_1-z_2\rvert$ | [4](#4-the-plane) |
| "principal argument" | quadrant first, then back into $(-\pi,\pi]$ | [5](#5-the-argument) |
| "polar form", product of two polar forms | lengths multiply, angles add | [6](#6-polar-form-and-euler-form) |
| high powers, $\cos3\theta$ | De Moivre | [7](#7-de-moivre-s-theorem) |
| "square root of $a+ib$" | $x^2-y^2$, $2xy$, $x^2+y^2$ | [8](#8-square-roots) |
| $\omega$ | $\omega^3=1$, $1+\omega+\omega^2=0$ | [9](#9-cube-roots-of-unity) |
| real quadratic, one complex root | the conjugate is the other | [10](#10-quadratic-equations-with-com) |
| $z^n=1$, $z^4=-16$, sum of cosines | $n$ equal steps on a circle | [11](#11-nth-roots-of-unity) |
| turned, square, equilateral triangle | multiply the **vector** by $e^{i\theta}$ | [12](#12-multiplying-is-turning) |
| $\lvert z-a\rvert=\dots$ "which curve" | read the bars as distances | [13](#13-curves-from-conditions) |
| "greatest and least $\lvert z\rvert$" | line through the centre; triangle inequality | [14](#14-greatest-and-least-modulus) |

</details>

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Powers of $i$, roots of negative numbers.

**When does it fail?** $\sqrt a\sqrt b=\sqrt{ab}$ is false if both are negative.

**Do not mix it up with.** Remainder $0,1,2,3$: $1,i,-1,-i$.

**Small example.** $i^{35}$?

$35=32+3$: $-i$.

**30-second question.** $i+i^2+i^3+i^4$?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 1: The number i](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B6](./02-solved-numericals.md#b6) [A14](./02-solved-numericals.md#a14) · 🎓 [JA1](./06-iit-jee.md#ja1)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Two complex numbers and $+,-,\times,\div$.

**When does it fail?** There is no "larger" or "smaller" between complex numbers.

**Do not mix it up with.** Divide: multiply by the **conjugate** of the bottom.

**Small example.** $(1+2i)^2$?

$1+4i-4=-3+4i$.

**30-second question.** $a+ib=0$ with real $a,b$?

<details><summary>Answer</summary>

Both are $0$.

</details>

</details>

📖 [Lesson 2: Calculate as with brackets](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [M4](./02-solved-numericals.md#m4) · 🎓 [JA5](./06-iit-jee.md#ja5) [JA8](./06-iit-jee.md#ja8) [JA9](./06-iit-jee.md#ja9)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- $\bar z$, $|z|$ or both appear.

**When does it fail?** $|z+w|=|z|+|w|$ is false in general.

**Do not mix it up with.** $|z|^2=z\bar z$, but $z^2$ is another thing.

**Small example.** $|(3+4i)^3|$?

$5^3=125$.

**30-second question.** $|z|=1$: what is $\dfrac1z$?

<details><summary>Answer</summary>

$\bar z$.

</details>

</details>

📖 [Lesson 3: The mirror image and the length](./00-learn.md#l3) · ✏️ [B5](./02-solved-numericals.md#b5) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [A4](./02-solved-numericals.md#a4) [A9](./02-solved-numericals.md#a9) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7) [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "Distance", "midpoint", "corner".

**When does it fail?** $|z+i|$ is the distance from $-i$.

**Do not mix it up with.** $z_2-z_1$ is the arrow from $z_1$ **to** $z_2$.

**Small example.** Midpoint of $2+4i$ and $6$?

$4+2i$.

**30-second question.** $|z-3|$ means?

<details><summary>Answer</summary>

Distance from $3$.

</details>

</details>

📖 [Lesson 4: Numbers are points and arrows](./00-learn.md#l4) · ✏️ [B13](./02-solved-numericals.md#b13) [A12](./02-solved-numericals.md#a12) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JA1](./06-iit-jee.md#ja1)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- "Argument".

**When does it fail?** $\tan^{-1}\dfrac yx$ alone gives the wrong angle on the left side.

**Do not mix it up with.** Left above: $\pi-\alpha$. Left below: $\alpha-\pi$.

**Small example.** $\arg(-\sqrt3+i)$?

$\pi-\dfrac\pi6=\dfrac{5\pi}6$.

**30-second question.** $\arg(-5)$?

<details><summary>Answer</summary>

$\pi$.

</details>

</details>

📖 [Lesson 5: Direction and length: the polar form](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [M7](./02-solved-numericals.md#m7) [A5](./02-solved-numericals.md#a5) [A15](./02-solved-numericals.md#a15) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7) [JA10](./06-iit-jee.md#ja10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- "Polar form", $e^{i\theta}$.

**When does it fail?** The length $r$ is never negative.

**Do not mix it up with.** Product: lengths **times**, angles **plus**.

**Small example.** $5e^{i\pi}$?

$-5$.

**30-second question.** $|e^{i\theta}|$?

<details><summary>Answer</summary>

$1$.

</details>

</details>

📖 [Lesson 5: Direction and length: the polar form](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7) [JA10](./06-iit-jee.md#ja10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Large powers, multiple angles.

**When does it fail?** The coefficient in front must be $1$; the length is raised too.

**Do not mix it up with.** $(r e^{i\theta})^n=r^ne^{in\theta}$.

**Small example.** $(\sqrt3+i)^6$?

$2^6e^{i\pi}=-64$.

**30-second question.** Which part gives $\cos n\theta$?

<details><summary>Answer</summary>

The real part.

</details>

</details>

📖 [Lesson 7: Powers: turn again and again](./00-learn.md#l7) · ✏️ [B15](./02-solved-numericals.md#b15) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M13](./02-solved-numericals.md#m13) · 🎓 [JM10](./06-iit-jee.md#jm10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Square root of $a+ib$.

**When does it fail?** The signs of $x$ and $y$ are not free: $2xy=b$.

**Do not mix it up with.** The modulus is the third equation.

**Small example.** $\sqrt{3+4i}$?

$\pm(2+i)$.

**30-second question.** How many square roots are there?

<details><summary>Answer</summary>

Two, opposite.

</details>

</details>

📖 [Lesson 8: Square roots without angles](./00-learn.md#l8) · ✏️ [M3](./02-solved-numericals.md#m3) · 🎓 [JM4](./06-iit-jee.md#jm4)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- $\omega$, or a sum with three equal steps.

**When does it fail?** $1+\omega$ is not zero: it is $-\omega^2$.

**Do not mix it up with.** $\omega^2=\bar\omega=\dfrac1\omega$.

**Small example.** $(1+\omega)^3$?

$-\omega^6=-1$.

**30-second question.** $\omega^{50}$?

<details><summary>Answer</summary>

$\omega^2$.

</details>

</details>

📖 [Lesson 10: Omega: a third of a turn](./00-learn.md#l10) · ✏️ [B12](./02-solved-numericals.md#b12) [M8](./02-solved-numericals.md#m8) [A6](./02-solved-numericals.md#a6) [A13](./02-solved-numericals.md#a13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM9](./06-iit-jee.md#jm9) [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- $D\lt0$, or one complex root is given.

**When does it fail?** The conjugate rule needs **real** coefficients.

**Do not mix it up with.** Sum $2\thinspace \mathrm{Re}$, product $|z|^2$.

**Small example.** Roots $1\pm2i$: equation?

$x^2-2x+5=0$.

**30-second question.** Can a real cubic have three non-real roots?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 9: Every quadratic has roots now](./00-learn.md#l9) · ✏️ [B11](./02-solved-numericals.md#b11) [M12](./02-solved-numericals.md#m12) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM8](./06-iit-jee.md#jm8)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- $z^n=$ number.

**When does it fail?** There are always $n$ roots, not one.

**Do not mix it up with.** Angles: $\dfrac{\theta+2k\pi}n$.

**Small example.** $z^3=8$?

$2,2\omega,2\omega^2$.

**30-second question.** Sum of all $n$-th roots of $1$?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 11: The polygon of roots](./00-learn.md#l11) · ✏️ [M14](./02-solved-numericals.md#m14) [A2](./02-solved-numericals.md#a2) [A11](./02-solved-numericals.md#a11) · 🎓 [JA6](./06-iit-jee.md#ja6) [JA10](./06-iit-jee.md#ja10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- "Turned by", squares, equilateral triangles.

**When does it fail?** Only the vector **from the centre** is multiplied.

**Do not mix it up with.** $+i$: anticlockwise $90°$. $-i$: clockwise.

**Small example.** $2$ turned by $90°$ about $1$?

$1+i$.

**30-second question.** Multiplying by $2i$?

<details><summary>Answer</summary>

Turn $90°$ and double.

</details>

</details>

📖 [Lesson 6: Multiplying is turning and stretching](./00-learn.md#l6) · ✏️ [M15](./02-solved-numericals.md#m15) [A1](./02-solved-numericals.md#a1) [A12](./02-solved-numericals.md#a12) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM10](./06-iit-jee.md#jm10) [JA3](./06-iit-jee.md#ja3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- "Which curve", bars on both sides.

**When does it fail?** The sum of distances must be larger than the gap for an ellipse.

**Do not mix it up with.** Equal: line. Ratio: circle. Sum: ellipse.

**Small example.** $|z-4|=|z|$?

$x=2$.

**30-second question.** $\mathrm{Re}\thinspace z=3$?

<details><summary>Answer</summary>

A vertical line.

</details>

</details>

📖 [Lesson 12: Which curve is it?](./00-learn.md#l12) · ✏️ [B14](./02-solved-numericals.md#b14) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A5](./02-solved-numericals.md#a5) [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- "Greatest", "least" of $|z-a|$.

**When does it fail?** Check that the bound is really reached.

**Do not mix it up with.** Centre distance $d$, radius $r$: $d+r$ and $|d-r|$.

**Small example.** $|z-6|\le2$: $|z|$?

$4$ to $8$.

**30-second question.** The origin lies inside the disc: least $|z|$?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 13: Nearest and farthest](./00-learn.md#l13) · ✏️ [M11](./02-solved-numericals.md#m11) [A3](./02-solved-numericals.md#a3) [A10](./02-solved-numericals.md#a10) [A15](./02-solved-numericals.md#a15) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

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
