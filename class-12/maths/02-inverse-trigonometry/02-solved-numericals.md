# Inverse Trigonometric Functions — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\sin^{-1}x$ (also written $\arcsin x$) is an **angle** in radians, never $\frac1{\sin x}$. Ranges as in NCERT: $\cot^{-1}$ in $(0,\pi)$, $\sec^{-1}$ in $[0,\pi]\setminus\lbrace \frac\pi2\rbrace$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) First values · [B2](#b2) Negative inputs · [B3](#b3) Less common ones · [B4](#b4) Domain · [B5](#b5) Back into the range · [B6](#b6) Three times outside · [B7](#b7) Partners · [B8](#b8) With a triangle · [B9](#b9) Sine of an arctangent · [B10](#b10) Double angle · [B11](#b11) Two arctangents · [B12](#b12) With correction · [B13](#b13) Simplify · [B14](#b14) Half angle · [B15](#b15) Short equation

**🟡 Medium** — [M1](#m1) Domain of a quotient · [M2](#m2) Radians without pi · [M3](#m3) Mixed inside · [M4](#m4) Ratio of sums · [M5](#m5) Two triangles · [M6](#m6) Nested · [M7](#m7) Three angles make 180° · [M8](#m8) Fractions · [M9](#m9) Square roots · [M10](#m10) Roots of sine · [M11](#m11) Equation with a false solution · [M12](#m12) Neighbours · [M13](#m13) Two arcsines · [M14](#m14) Everything at its maximum · [M15](#m15) First telescope

**🔴 Advanced** — [A1](#a1) A zigzag equation · [A2](#a2) Which are true? · [A3](#a3) The same angle? · [A4](#a4) Squares of angles · [A5](#a5) Squares and a sum · [A6](#a6) Matching: values · [A7](#a7) Sum with a letter · [A8](#a8) Difference of arccosines · [A9](#a9) Range of a sum · [A10](#a10) Discriminant · [A11](#a11) Half and half · [A12](#a12) Side of a triangle · [A13](#a13) Three false friends · [A14](#a14) Sum with squares · [A15](#a15) How large is the Moon?

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · First values

![B1 First values](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin^{-1}\dfrac12$, $\cos^{-1}\dfrac{\sqrt3}2$ and $\tan^{-1}\sqrt3$.

**Step 1.** Which angle in the range has this value?

**✅ Answer.** $\dfrac\pi6$, $\dfrac\pi6$, $\dfrac\pi3$

</details>

---

<a id="b2"></a>
### B2 · Negative inputs

![B2 Negative inputs](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin^{-1}\left(-\dfrac{\sqrt3}2\right)$, $\cos^{-1}\left(-\dfrac{\sqrt3}2\right)$ and $\tan^{-1}(-1)$.

**Step 1.** $\sin^{-1}$, $\tan^{-1}$: minus in front. $\cos^{-1}$: $\pi-\dfrac\pi6$.

**✅ Answer.** $-\dfrac\pi3$, $\dfrac{5\pi}6$, $-\dfrac\pi4$

</details>

---

<a id="b3"></a>
### B3 · Less common ones

![B3 Less common ones](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sec^{-1}(-2)$, $\mathrm{cosec}^{-1}(-\sqrt2)$ and $\cot^{-1}(-\sqrt3)$.

**Step 1.** $\sec^{-1}(-2)=\cos^{-1}\left(-\dfrac12\right)$.

**Step 2.** $\mathrm{cosec}^{-1}(-\sqrt2)=\sin^{-1}\left(-\dfrac1{\sqrt2}\right)$.

**Step 3.** $\cot^{-1}(-\sqrt3)=\pi-\dfrac\pi6$.

**✅ Answer.** $\dfrac{2\pi}3$, $-\dfrac\pi4$, $\dfrac{5\pi}6$

</details>

---

<a id="b4"></a>
### B4 · Domain

![B4 Domain](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the domain of $\sin^{-1}(2x-3)$.

**Step 1.** $-1\le2x-3\le1$.

**✅ Answer.** $[1,2]$

</details>

---

<a id="b5"></a>
### B5 · Back into the range

![B5 Back into the range](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin^{-1}\left(\sin\dfrac{3\pi}5\right)$.

**Step 1.** $\dfrac{3\pi}5\gt\dfrac\pi2$. Same sine: $\pi-\dfrac{3\pi}5$.

**✅ Answer.** $\dfrac{2\pi}5$

</details>

---

<a id="b6"></a>
### B6 · Three times outside

![B6 Three times outside](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\cos^{-1}\left(\cos\dfrac{7\pi}6\right)$ and $\tan^{-1}\left(\tan\dfrac{3\pi}4\right)$.

**Step 1.** $2\pi-\dfrac{7\pi}6$ lies in $[0,\pi]$.

**Step 2.** $\dfrac{3\pi}4-\pi$.

**✅ Answer.** $\dfrac{5\pi}6$; $-\dfrac\pi4$

</details>

---

<a id="b7"></a>
### B7 · Partners

![B7 Partners](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin\left(\sin^{-1}\dfrac15+\cos^{-1}\dfrac15\right)$.

**Step 1.** The sum is $\dfrac\pi2$.

**✅ Answer.** $1$

</details>

---

<a id="b8"></a>
### B8 · With a triangle

![B8 With a triangle](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\tan\left(\cos^{-1}\dfrac45\right)$.

**Step 1.** Adjacent $4$, hypotenuse $5$: opposite $3$.

**✅ Answer.** $\dfrac34$

</details>

---

<a id="b9"></a>
### B9 · Sine of an arctangent

![B9 Sine of an arctangent](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $\sin(\tan^{-1}x)$ without trigonometric functions.

**Step 1.** Opposite $x$, adjacent $1$, hypotenuse $\sqrt{1+x^2}$.

**✅ Answer.** $\dfrac x{\sqrt{1+x^2}}$

</details>

---

<a id="b10"></a>
### B10 · Double angle

![B10 Double angle](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\cos\left(2\sin^{-1}\dfrac13\right)$.

**Step 1.** $\cos2\theta=1-2\sin^2\theta$.

**✅ Answer.** $\dfrac79$

</details>

---

<a id="b11"></a>
### B11 · Two arctangents

![B11 Two arctangents](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $\tan^{-1}\dfrac12+\tan^{-1}\dfrac13=\dfrac\pi4$.

**Step 1.** $xy=\dfrac16\lt1$: $\tan^{-1}\dfrac{5/6}{1-1/6}=\tan^{-1}1$.

**✅ Answer.** $\dfrac\pi4$

</details>

---

<a id="b12"></a>
### B12 · With correction

![B12 With correction](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\tan^{-1}2+\tan^{-1}3$.

**Step 1.** $xy=6\gt1$: $\pi+\tan^{-1}\dfrac5{-5}$.

**✅ Answer.** $\dfrac{3\pi}4$

</details>

---

<a id="b13"></a>
### B13 · Simplify

![B13 Simplify](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Simplify $\tan^{-1}\dfrac x{\sqrt{1-x^2}}$ for $|x|\lt1$.

**Step 1.** $x=\sin\theta$: $\tan^{-1}(\tan\theta)$.

**✅ Answer.** $\sin^{-1}x$

</details>

---

<a id="b14"></a>
### B14 · Half angle

![B14 Half angle](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Simplify $\tan^{-1}\sqrt{\dfrac{1-\cos x}{1+\cos x}}$ for $0\lt x\lt\pi$.

**Step 1.** $\sqrt{\tan^2\dfrac x2}=\tan\dfrac x2$, positive.

**✅ Answer.** $\dfrac x2$

</details>

---

<a id="b15"></a>
### B15 · Short equation

![B15 Short equation](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $\sin^{-1}x-\cos^{-1}x=\dfrac\pi6$.

**Step 1.** $\sin^{-1}x+\cos^{-1}x=\dfrac\pi2$. Add: $2\sin^{-1}x=\dfrac{2\pi}3$.

**✅ Answer.** $x=\dfrac{\sqrt3}2$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Domain of a quotient

![M1 Domain of a quotient](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the domain of $f(x)=\sin^{-1}\dfrac{x-3}2+\log_{10}(4-x)$.

> [!TIP]
> 🧭 **Think first.** Two conditions, common part.

**Step 1.** $-2\le x-3\le2$: $1\le x\le5$.

**Step 2.** $x\lt4$.

**✅ Answer.** $[1,4)$

> [!WARNING]
> **Trap.** Forgetting the logarithm.

</details>

---

<a id="m2"></a>
### M2 · Radians without pi

![M2 Radians without pi](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin^{-1}(\sin10)$ and $\cos^{-1}(\cos10)$.

> [!TIP]
> 🧭 **Think first.** $10$ lies between $3\pi=9.42$ and $\dfrac{7\pi}2=11.0$.

**Step 1.** $\sin10=\sin(3\pi-10)$, and $3\pi-10=-0.58$ is in the range.

**Step 2.** $\cos10=\cos(4\pi-10)$, and $4\pi-10=2.57$ is in $[0,\pi]$.

**✅ Answer.** $3\pi-10$; $4\pi-10$

> [!WARNING]
> **Trap.** Answering $10$, or taking $10$ as degrees.

</details>

---

<a id="m3"></a>
### M3 · Mixed inside

![M3 Mixed inside](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin^{-1}(\cos3)$ (radians).

> [!TIP]
> 🧭 **Think first.** Write cosine as a sine: $\cos3=\sin\left(\dfrac\pi2-3\right)$.

**Step 1.** $\dfrac\pi2-3=-1.43$ lies in the range.

**✅ Answer.** $\dfrac\pi2-3$

> [!WARNING]
> **Trap.** Giving $3-\dfrac\pi2$. $\cos3$ is negative.

</details>

---

<a id="m4"></a>
### M4 · Ratio of sums

![M4 Ratio of sums](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\sin^{-1}x+\sin^{-1}y=\dfrac{2\pi}3$. Find $\cos^{-1}x+\cos^{-1}y$.

> [!TIP]
> 🧭 **Think first.** Replace each by $\dfrac\pi2-\ldots$

**Step 1.** $\pi-\dfrac{2\pi}3$.

**✅ Answer.** $\dfrac\pi3$

> [!WARNING]
> **Trap.** Taking $\dfrac\pi2-\dfrac{2\pi}3$: there are two partners.

</details>

---

<a id="m5"></a>
### M5 · Two triangles

![M5 Two triangles](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin\left(\sin^{-1}\dfrac35+\cos^{-1}\dfrac{12}{13}\right)$.

> [!TIP]
> 🧭 **Think first.** $\sin(A+B)$ with two triangles.

**Step 1.** $\sin A=\frac35$, $\cos A=\frac45$, $\cos B=\frac{12}{13}$, $\sin B=\frac5{13}$.

**Step 2.** $\dfrac{36+20}{65}$.

**✅ Answer.** $\dfrac{56}{65}$

> [!WARNING]
> **Trap.** Adding the numbers $\dfrac35$ and $\dfrac{12}{13}$.

</details>

---

<a id="m6"></a>
### M6 · Nested

![M6 Nested](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\cos\left(\tan^{-1}\left(\sin\left(\cot^{-1}x\right)\right)\right)$.

> [!TIP]
> 🧭 **Think first.** From inside to outside, one triangle after the other.

**Step 1.** $\sin(\cot^{-1}x)=\dfrac1{\sqrt{1+x^2}}$.

**Step 2.** $\cos(\tan^{-1}u)=\dfrac1{\sqrt{1+u^2}}$ with $u^2=\dfrac1{1+x^2}$.

**✅ Answer.** $\sqrt{\dfrac{x^2+1}{x^2+2}}$

> [!WARNING]
> **Trap.** Working from outside to inside.

</details>

---

<a id="m7"></a>
### M7 · Three angles make 180°

![M7 Three angles make 180°](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $\tan^{-1}1+\tan^{-1}2+\tan^{-1}3=\pi$.

> [!TIP]
> 🧭 **Think first.** First $2$ and $3$, with correction.

**Step 1.** $\tan^{-1}2+\tan^{-1}3=\dfrac{3\pi}4$.

**Step 2.** $+\dfrac\pi4$.

**✅ Answer.** $\pi$

> [!WARNING]
> **Trap.** Without the correction one gets $0$. Three positive angles cannot add to $0$.

</details>

---

<a id="m8"></a>
### M8 · Fractions

![M8 Fractions](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\tan^{-1}\dfrac17+2\tan^{-1}\dfrac13$.

> [!TIP]
> 🧭 **Think first.** First double the angle.

**Step 1.** $2\tan^{-1}\frac13=\tan^{-1}\dfrac{2/3}{8/9}=\tan^{-1}\frac34$.

**Step 2.** $\dfrac{\frac17+\frac34}{1-\frac3{28}}=\dfrac{25/28}{25/28}=1$.

**✅ Answer.** $\dfrac\pi4$

> [!WARNING]
> **Trap.** Doubling the input: $\tan^{-1}\frac23$.

</details>

---

<a id="m9"></a>
### M9 · Square roots

![M9 Square roots](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Simplify $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}x$ for $x\ne0$.

> [!TIP]
> 🧭 **Think first.** $x=\tan\theta$.

**Step 1.** $\dfrac{\sec\theta-1}{\tan\theta}=\dfrac{1-\cos\theta}{\sin\theta}=\tan\dfrac\theta2$.

**Step 2.** $\dfrac\theta2$ lies in $\left(-\frac\pi4,\frac\pi4\right)$.

**✅ Answer.** $\dfrac12\tan^{-1}x$

> [!WARNING]
> **Trap.** Forgetting to check that $\frac\theta2$ is in the range.

</details>

---

<a id="m10"></a>
### M10 · Roots of sine

![M10 Roots of sine](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Simplify $\cot^{-1}\dfrac{\sqrt{1+\sin x}+\sqrt{1-\sin x}}{\sqrt{1+\sin x}-\sqrt{1-\sin x}}$ for $0\lt x\lt\dfrac\pi2$.

> [!TIP]
> 🧭 **Think first.** $1\pm\sin x=\left(\cos\dfrac x2\pm\sin\dfrac x2\right)^2$.

**Step 1.** For $0\lt x\lt\frac\pi2$ is $\cos\frac x2\gt\sin\frac x2$: no bars left.

**Step 2.** $\cot^{-1}\dfrac{2\cos\frac x2}{2\sin\frac x2}$.

**✅ Answer.** $\dfrac x2$

> [!WARNING]
> **Trap.** $\sqrt{a^2}=a$ without looking at the sign.

</details>

---

<a id="m11"></a>
### M11 · Equation with a false solution

![M11 Equation with a false solution](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $\tan^{-1}2x+\tan^{-1}3x=\dfrac\pi4$.

> [!TIP]
> 🧭 **Think first.** Take the tangent, then test.

**Step 1.** $\dfrac{5x}{1-6x^2}=1$: $6x^2+5x-1=0$: $x=\frac16$ or $x=-1$.

**Step 2.** $x=-1$: both angles are negative.

**✅ Answer.** $x=\dfrac16$

> [!WARNING]
> **Trap.** Giving both.

</details>

---

<a id="m12"></a>
### M12 · Neighbours

![M12 Neighbours](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $\tan^{-1}\dfrac{x-1}{x-2}+\tan^{-1}\dfrac{x+1}{x+2}=\dfrac\pi4$.

> [!TIP]
> 🧭 **Think first.** $\dfrac{A+B}{1-AB}=1$ with fractions.

**Step 1.** $\dfrac{(x-1)(x+2)+(x+1)(x-2)}{(x^2-4)-(x^2-1)}=\dfrac{2x^2-4}{-3}=1$.

**Step 2.** $x^2=\dfrac12$. Test: both work.

**✅ Answer.** $x=\pm\dfrac1{\sqrt2}$

> [!WARNING]
> **Trap.** A sign mistake in the denominator.

</details>

---

<a id="m13"></a>
### M13 · Two arcsines

![M13 Two arcsines](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $\sin^{-1}\dfrac45+\sin^{-1}\dfrac5{13}+\sin^{-1}\dfrac{16}{65}=\dfrac\pi2$.

> [!TIP]
> 🧭 **Think first.** Show that the first two are the partner of the third.

**Step 1.** $\sin(A+B)=\frac45\cdot\frac{12}{13}+\frac35\cdot\frac5{13}=\frac{63}{65}$.

**Step 2.** $\left(\frac45\right)^2+\left(\frac5{13}\right)^2=0.788\lt1$: $A+B=\sin^{-1}\frac{63}{65}=\cos^{-1}\frac{16}{65}$.

**✅ Answer.** $\dfrac\pi2$

> [!WARNING]
> **Trap.** Not testing whether $A+B$ is below $\dfrac\pi2$.

</details>

---

<a id="m14"></a>
### M14 · Everything at its maximum

![M14 Everything at its maximum](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\sin^{-1}x+\sin^{-1}y+\sin^{-1}z=\dfrac{3\pi}2$. Find $x^{100}+y^{100}+z^{100}-\dfrac9{x^{101}+y^{101}+z^{101}}$.

> [!TIP]
> 🧭 **Think first.** What is the largest value of each term?

**Step 1.** Each is at most $\frac\pi2$, so all are $\frac\pi2$: $x=y=z=1$.

**Step 2.** $3-\dfrac93$.

**✅ Answer.** $0$

> [!WARNING]
> **Trap.** Looking for a calculation.

</details>

---

<a id="m15"></a>
### M15 · First telescope

![M15 First telescope](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\sum_{n=1}^{\infty}\tan^{-1}\dfrac1{1+n+n^2}$.

> [!TIP]
> 🧭 **Think first.** $1+n(n+1)$, and the difference of the factors is $1$.

**Step 1.** Term: $\tan^{-1}(n+1)-\tan^{-1}n$.

**Step 2.** Sum to $N$: $\tan^{-1}(N+1)-\tan^{-1}1$.

**✅ Answer.** $\dfrac\pi4$

> [!WARNING]
> **Trap.** Answering $\dfrac\pi2$: the first term $\tan^{-1}1$ is left.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · A zigzag equation

![A1 A zigzag equation](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many solutions has $\sin^{-1}(\sin x)=\dfrac x5$?

> [!TIP]
> 🧭 **Think first.** Zigzag with height $\frac\pi2$ against a straight line.

**Step 1.** $\left|\dfrac x5\right|\le\dfrac\pi2$: $|x|\le7.85=\dfrac{5\pi}2$. There the zigzag has its maximum: the line hits exactly the peak.

**Step 2.** Right side: $x=0$; $\pi-x=\frac x5$: $x=\frac{5\pi}6$; $x-2\pi=\frac x5$: $x=\frac{5\pi}2$.

**Step 3.** Symmetric to the left.

**✅ Answer.** $5$: $0,\ \pm\dfrac{5\pi}6,\ \pm\dfrac{5\pi}2$

> [!WARNING]
> **Trap.** Missing the solution at the peak.

</details>

---

<a id="a2"></a>
### A2 · Which are true?

![A2 Which are true?](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* (A) $\tan^{-1}2+\tan^{-1}3=\dfrac{3\pi}4$ (B) $\tan^{-1}(-2)+\tan^{-1}\left(-\dfrac12\right)=\dfrac\pi2$ (C) $\cot^{-1}(-1)=\dfrac{3\pi}4$ (D) $\sin^{-1}(\sin3)=\pi-3$.

> [!TIP]
> 🧭 **Think first.** Signs and ranges.

**Step 1.** B: two negative angles: $-\frac\pi2$.

**Step 2.** D: $\pi-3=0.14$ is in the range.

**✅ Answer.** **A, C, D**

> [!WARNING]
> **Trap.** Taking $\cot^{-1}(-1)=-\dfrac\pi4$.

</details>

---

<a id="a3"></a>
### A3 · The same angle?

![A3 The same angle?](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=2\tan^{-1}x+\sin^{-1}\dfrac{2x}{1+x^2}$. Find $f(5)$ and $f\left(\dfrac1{\sqrt3}\right)$.

> [!TIP]
> 🧭 **Think first.** Is $|x|$ below or above $1$?

**Step 1.** $x=5\gt1$: $\sin^{-1}(\ldots)=\pi-2\tan^{-1}5$. Sum $\pi$.

**Step 2.** $\frac1{\sqrt3}\lt1$: $4\tan^{-1}\frac1{\sqrt3}=4\cdot\frac\pi6$.

**✅ Answer.** $\pi$; $\dfrac{2\pi}3$

> [!WARNING]
> **Trap.** $f(x)=4\tan^{-1}x$ for all $x$.

</details>

---

<a id="a4"></a>
### A4 · Squares of angles

![A4 Squares of angles](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $S=(\sin^{-1}x)^2+(\cos^{-1}x)^2$. (A) The smallest value is $\dfrac{\pi^2}8$ (B) the largest value is $\dfrac{5\pi^2}4$ (C) the largest value is at $x=1$ (D) the smallest value is at $x=\dfrac1{\sqrt2}$.

> [!TIP]
> 🧭 **Think first.** $u=\sin^{-1}x$, complete the square.

**Step 1.** $S=2\left(u-\frac\pi4\right)^2+\frac{\pi^2}8$.

**Step 2.** $u=\frac\pi4$: smallest. $u=-\frac\pi2$, $x=-1$: $2\cdot\frac{9\pi^2}{16}+\frac{\pi^2}8$.

**✅ Answer.** **A, B, D**

> [!WARNING]
> **Trap.** Testing only $x=1$ and $x=0$.

</details>

---

<a id="a5"></a>
### A5 · Squares and a sum

![A5 Squares and a sum](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $(\tan^{-1}x)^2+(\cot^{-1}x)^2=\dfrac{5\pi^2}8$. Find $x$.

> [!TIP]
> 🧭 **Think first.** $a+b=\frac\pi2$, $a^2+b^2$ is given.

**Step 1.** $2a^2-\pi a+\frac{\pi^2}4=\frac{5\pi^2}8$: $a^2-\frac\pi2a-\frac{3\pi^2}{16}=0$.

**Step 2.** $a=\frac{3\pi}4$ or $-\frac\pi4$. The first is outside the range.

**✅ Answer.** $x=-1$

> [!WARNING]
> **Trap.** Not throwing away $\dfrac{3\pi}4$.

</details>

---

<a id="a6"></a>
### A6 · Matching: values

![A6 Matching: values](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* (P) $\sin^{-1}(\sin5)$ (Q) $\cos^{-1}(\cos5)$ (R) $\tan^{-1}(\tan5)$ (S) $\cot^{-1}(\cot5)$ — with (1) $5-\pi$ (2) $5-2\pi$ (3) $2\pi-5$.

> [!TIP]
> 🧭 **Think first.** $5$ rad is in the fourth quadrant, $286^\circ$.

**Step 1.** P: $5-2\pi=-1.28$. Q: $2\pi-5=1.28$.

**Step 2.** R: period $\pi$: $5-2\pi$. S: range $(0,\pi)$: $5-\pi=1.86$.

**✅ Answer.** **P→2, Q→3, R→2, S→1**

> [!WARNING]
> **Trap.** Using the same range for tangent and cotangent.

</details>

---

<a id="a7"></a>
### A7 · Sum with a letter

![A7 Sum with a letter](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $\tan^{-1}x+\tan^{-1}y+\tan^{-1}z=\pi$ with $x,y,z\gt0$. Then (A) $x+y+z=xyz$ (B) $xy+yz+zx=1$ (C) $\dfrac1{xy}+\dfrac1{yz}+\dfrac1{zx}=1$ (D) at least one of $xy$, $yz$, $zx$ is larger than $1$.

> [!TIP]
> 🧭 **Think first.** $\tan^{-1}x+\tan^{-1}y=\pi-\tan^{-1}z$: take the tangent.

**Step 1.** $\dfrac{x+y}{1-xy}=-z$: A. Divide by $xyz$: C.

**Step 2.** $\tan^{-1}x+\tan^{-1}y=\pi-\tan^{-1}z\gt\frac\pi2$: $xy\gt1$, for every pair: D.

**✅ Answer.** **A, C, D**

> [!WARNING]
> **Trap.** Confusing with the sum $\dfrac\pi2$ (B).

</details>

---

<a id="a8"></a>
### A8 · Difference of arccosines

![A8 Difference of arccosines](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $\cos^{-1}x-\cos^{-1}\dfrac y2=\alpha$. Express $4x^2-4xy\cos\alpha+y^2$ by $\alpha$.

> [!TIP]
> 🧭 **Think first.** $\cos\alpha=\cos(A-B)$.

**Step 1.** $\cos\alpha=\dfrac{xy}2+\sqrt{1-x^2}\sqrt{1-\frac{y^2}4}$.

**Step 2.** $\left(\cos\alpha-\frac{xy}2\right)^2=(1-x^2)\left(1-\frac{y^2}4\right)$.

**Step 3.** $\cos^2\alpha-xy\cos\alpha=1-x^2-\frac{y^2}4$, times $4$.

**✅ Answer.** $4\sin^2\alpha$

> [!WARNING]
> **Trap.** Dropping the mixed term when squaring.

</details>

---

<a id="a9"></a>
### A9 · Range of a sum

![A9 Range of a sum](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the range of $f(x)=\sin^{-1}x+\cos^{-1}x+\tan^{-1}x$.

> [!TIP]
> 🧭 **Think first.** The domain is only $[-1,1]$.

**Step 1.** $f=\frac\pi2+\tan^{-1}x$, rising from $x=-1$ to $1$.

**✅ Answer.** $\left[\dfrac\pi4,\dfrac{3\pi}4\right]$

> [!WARNING]
> **Trap.** Letting $\tan^{-1}x$ run through its whole range.

</details>

---

<a id="a10"></a>
### A10 · Discriminant

![A10 Discriminant](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* For which $k$ has $(\sin^{-1}x)^2-(\cos^{-1}x)^2=k\pi^2$ a solution?

> [!TIP]
> 🧭 **Think first.** Third binomial formula and partner.

**Step 1.** $\frac\pi2\left(2u-\frac\pi2\right)$ with $u=\sin^{-1}x$.

**Step 2.** $u=-\frac\pi2$: $-\frac{3\pi^2}4$. $u=\frac\pi2$: $\frac{\pi^2}4$.

**✅ Answer.** $-\dfrac34\le k\le\dfrac14$

> [!WARNING]
> **Trap.** Taking $u$ only from $0$.

</details>

---

<a id="a11"></a>
### A11 · Half and half

![A11 Half and half](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Passage)* $g(x)=\cos^{-1}\dfrac{1-x^2}{1+x^2}$ for all real $x$. (1) Find $g(-\sqrt3)$. (2) Where is $g$ not differentiable? (3) How many solutions has $g(x)=\dfrac\pi2$?

> [!TIP]
> 🧭 **Think first.** $x=\tan\theta$: $\cos^{-1}(\cos2\theta)=|2\theta|$.

**Step 1.** $g(x)=2|\tan^{-1}x|$.

**Step 2.** (1) $2\cdot\frac\pi3$. (2) corner at $0$. (3) $|\tan^{-1}x|=\frac\pi4$.

**✅ Answer.** (1) $\dfrac{2\pi}3$ (2) at $x=0$ (3) two, $x=\pm1$

> [!WARNING]
> **Trap.** $g(x)=2\tan^{-1}x$ also for negative $x$.

</details>

---

<a id="a12"></a>
### A12 · Side of a triangle

![A12 Side of a triangle](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A picture of height $1.4$ m hangs so that its lower edge is $1.8$ m above the eye. From which horizontal distance does it look largest?

> [!TIP]
> 🧭 **Think first.** Angle $\tan^{-1}\frac{3.2}x-\tan^{-1}\frac{1.8}x$.

**Step 1.** $\tan\alpha=\dfrac{1.4x}{x^2+5.76}=\dfrac{1.4}{x+5.76/x}$.

**Step 2.** $x+\frac{5.76}x$ is smallest for $x=\sqrt{5.76}$.

**✅ Answer.** $2.4$ m

> [!WARNING]
> **Trap.** Going as near as possible.

</details>

---

<a id="a13"></a>
### A13 · Three false friends

![A13 Three false friends](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Solve $\sin^{-1}(1-x)-2\sin^{-1}x=\dfrac\pi2$.

> [!TIP]
> 🧭 **Think first.** $\sin^{-1}(1-x)=\frac\pi2+2\sin^{-1}x$, take the sine.

**Step 1.** $1-x=\cos(2\sin^{-1}x)=1-2x^2$: $x=0$ or $x=\frac12$.

**Step 2.** $x=\frac12$: $\frac\pi6-\frac\pi3\ne\frac\pi2$.

**✅ Answer.** $x=0$

> [!WARNING]
> **Trap.** Giving $x=\dfrac12$, too.

</details>

---

<a id="a14"></a>
### A14 · Sum with squares

![A14 Sum with squares](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\sum_{n=1}^{\infty}\tan^{-1}\frac1{2n^2}$.

> [!TIP]
> 🧭 **Think first.** $\dfrac1{2n^2}=\dfrac2{4n^2}=\dfrac2{1+(4n^2-1)}$.

**Step 1.** Term: $\tan^{-1}(2n+1)-\tan^{-1}(2n-1)$.

**Step 2.** $\frac\pi2-\tan^{-1}1$.

**✅ Answer.** $\dfrac\pi4$

> [!WARNING]
> **Trap.** Splitting into $n$ and $n+1$. The difference would be $1$, not $2$.

</details>

---

<a id="a15"></a>
### A15 · How large is the Moon?

![A15 How large is the Moon?](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* (a) The Moon (diameter $3476$ km) is $384\thinspace 400$ km away. Which angle does it fill? (b) Day length: half the day arc is $\cos^{-1}(-\tan\varphi\tan\delta)$. Delhi: $\varphi=28.6^\circ$, longest day $\delta=23.4^\circ$. How many hours is the longest day ($15^\circ$ = $1$ h)? (c) From which latitude does the Sun not set on this day?

> [!TIP]
> 🧭 **Think first.** (c) The input of $\cos^{-1}$ must reach $-1$.

**Step 1.** (a) $2\tan^{-1}\dfrac{1738}{384400}$.

**Step 2.** (b) $\cos^{-1}(-0.545\cdot0.433)=\cos^{-1}(-0.236)=103.6^\circ$. Whole arc $207.3^\circ$.

**Step 3.** (c) $\tan\varphi\tan\delta=1$: $\varphi=90^\circ-\delta$.

**✅ Answer.** (a) $0.52^\circ$ (b) $13.8$ h (c) $66.6^\circ$

> [!WARNING]
> **Trap.** Taking $\cos^{-1}(-0.236)$ as $-76.4^\circ$.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
