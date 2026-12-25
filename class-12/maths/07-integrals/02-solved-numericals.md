# Integrals — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\ln$ = natural logarithm. $C$ is any constant. $[x]$ = greatest integer, $\lbrace x\rbrace =x-[x]$. $\Big[F\Big]_a^b=F(b)-F(a)$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Powers · [B2](#b2) From the table · [B3](#b3) Divide first · [B4](#b4) Split a fraction · [B5](#b5) Derivative above · [B6](#b6) Logarithm inside · [B7](#b7) Sine squared · [B8](#b8) Difference of squares · [B9](#b9) Inverse sine · [B10](#b10) Split · [B11](#b11) By parts · [B12](#b12) Function and derivative · [B13](#b13) With limits · [B14](#b14) New limits · [B15](#b15) Odd and even

**🟡 Medium** — [M1](#m1) Fourth power · [M2](#m2) Only squares · [M3](#m3) Linear over a root · [M4](#m4) Hidden derivative · [M5](#m5) Inverse first · [M6](#m6) Twice by parts · [M7](#m7) A clever factor · [M8](#m8) Two roots · [M9](#m9) Add to itself · [M10](#m10) Get rid of x · [M11](#m11) Absolute value · [M12](#m12) Greatest integer · [M13](#m13) Two moving limits · [M14](#m14) Sum as an integral · [M15](#m15) Wallis

**🔴 Advanced** — [A1](#a1) Root of the tangent · [A2](#a2) Fourth power below · [A3](#a3) Take the power out · [A4](#a4) Two shifted sines · [A5](#a5) Logarithm of the sine · [A6](#a6) Tangent substitution · [A7](#a7) A hundred arches · [A8](#a8) Exponential below · [A9](#a9) Unknown function · [A10](#a10) Limit with an integral · [A11](#a11) Limit of a product · [A12](#a12) Without a formula · [A13](#a13) Inverse function · [A14](#a14) Powers of the tangent · [A15](#a15) Pi and a fraction

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Powers

![B1 Powers](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\left(x^2+\dfrac1{x^2}\right)dx$.

**Step 1.** $\dfrac{x^3}3+\dfrac{x^{-1}}{-1}$.

**✅ Answer.** $\dfrac{x^3}3-\dfrac1x+C$

</details>

---

<a id="b2"></a>
### B2 · From the table

![B2 From the table](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int(2x-3\cos x+e^x)dx$.

**Step 1.** Term by term.

**✅ Answer.** $x^2-3\sin x+e^x+C$

</details>

---

<a id="b3"></a>
### B3 · Divide first

![B3 Divide first](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{x^3+5x^2-4}{x^2}dx$.

**Step 1.** $x+5-4x^{-2}$.

**✅ Answer.** $\dfrac{x^2}2+5x+\dfrac4x+C$

</details>

---

<a id="b4"></a>
### B4 · Split a fraction

![B4 Split a fraction](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{1-\sin x}{\cos^2x}dx$.

**Step 1.** $\sec^2x-\sec x\tan x$.

**✅ Answer.** $\tan x-\sec x+C$

</details>

---

<a id="b5"></a>
### B5 · Derivative above

![B5 Derivative above](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{2x}{1+x^2}dx$.

**Step 1.** $t=1+x^2$, $dt=2x\thinspace dx$.

**✅ Answer.** $\ln(1+x^2)+C$

</details>

---

<a id="b6"></a>
### B6 · Logarithm inside

![B6 Logarithm inside](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{\sin(\ln x)}xdx$.

**Step 1.** $t=\ln x$.

**✅ Answer.** $-\cos(\ln x)+C$

</details>

---

<a id="b7"></a>
### B7 · Sine squared

![B7 Sine squared](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\sin^2(2x+5)dx$.

**Step 1.** $\dfrac{1-\cos(4x+10)}2$.

**✅ Answer.** $\dfrac x2-\dfrac{\sin(4x+10)}8+C$

</details>

---

<a id="b8"></a>
### B8 · Difference of squares

![B8 Difference of squares](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{dx}{x^2-16}$.

**Step 1.** $a=4$.

**✅ Answer.** $\dfrac18\ln\left\lvert\dfrac{x-4}{x+4}\right\rvert+C$

</details>

---

<a id="b9"></a>
### B9 · Inverse sine

![B9 Inverse sine](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{dx}{\sqrt{9-25x^2}}$.

**Step 1.** $t=5x$: $\dfrac15\int\dfrac{dt}{\sqrt{9-t^2}}$.

**✅ Answer.** $\dfrac15\sin^{-1}\dfrac{5x}3+C$

</details>

---

<a id="b10"></a>
### B10 · Split

![B10 Split](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{dx}{(x+1)(x+2)}$.

**Step 1.** $\dfrac1{x+1}-\dfrac1{x+2}$.

**✅ Answer.** $\ln\left\lvert\dfrac{x+1}{x+2}\right\rvert+C$

</details>

---

<a id="b11"></a>
### B11 · By parts

![B11 By parts](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int x\sin x\thinspace dx$.

**Step 1.** $u=x$, $v'=\sin x$: $-x\cos x+\int\cos x\thinspace dx$.

**✅ Answer.** $-x\cos x+\sin x+C$

</details>

---

<a id="b12"></a>
### B12 · Function and derivative

![B12 Function and derivative](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int e^x(\sin x+\cos x)dx$.

**Step 1.** $f=\sin x$, $f'=\cos x$.

**✅ Answer.** $e^x\sin x+C$

</details>

---

<a id="b13"></a>
### B13 · With limits

![B13 With limits](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_0^{\pi/4}\tan x\thinspace dx$.

**Step 1.** $\Big[-\ln\cos x\Big]_0^{\pi/4}=-\ln\dfrac1{\sqrt2}$.

**✅ Answer.** $\dfrac12\ln2$

</details>

---

<a id="b14"></a>
### B14 · New limits

![B14 New limits](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_0^1xe^{x^2}dx$.

**Step 1.** $t=x^2$: $\dfrac12\int_0^1e^tdt$.

**✅ Answer.** $\dfrac{e-1}2$

</details>

---

<a id="b15"></a>
### B15 · Odd and even

![B15 Odd and even](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_{-1}^1(x^3+x^2\sin x+2)dx$.

**Step 1.** The first two terms are odd: $0$.

**✅ Answer.** $4$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Fourth power

![M1 Fourth power](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\sin^4x\thinspace dx$.

> [!TIP]
> 🧭 **Think first.** Halve the angle twice.

**Step 1.** $\sin^4x=\dfrac{(1-\cos2x)^2}4=\dfrac{3-4\cos2x+\cos4x}8$.

**✅ Answer.** $\dfrac{3x}8-\dfrac{\sin2x}4+\dfrac{\sin4x}{32}+C$

> [!WARNING]
> **Trap.** $\cos^22x$ left without $\frac{1+\cos4x}2$.

</details>

---

<a id="m2"></a>
### M2 · Only squares

![M2 Only squares](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{x^2}{(x^2+1)(x^2+4)}dx$.

> [!TIP]
> 🧭 **Think first.** $y=x^2$ for splitting.

**Step 1.** $\dfrac y{(y+1)(y+4)}=-\dfrac{1/3}{y+1}+\dfrac{4/3}{y+4}$.

**✅ Answer.** $-\dfrac13\tan^{-1}x+\dfrac23\tan^{-1}\dfrac x2+C$

> [!WARNING]
> **Trap.** Integrating by $y$ as if $dy=dx$.

</details>

---

<a id="m3"></a>
### M3 · Linear over a root

![M3 Linear over a root](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{x+2}{\sqrt{x^2+5x+6}}dx$.

> [!TIP]
> 🧭 **Think first.** $x+2=\frac12(2x+5)-\frac12$.

**Step 1.** First part: $\sqrt{x^2+5x+6}$.

**Step 2.** Second: $\left(x+\frac52\right)^2-\frac14$.

**✅ Answer.** $\sqrt{x^2+5x+6}-\dfrac12\ln\left\lvert x+\dfrac52+\sqrt{x^2+5x+6}\right\rvert+C$

> [!WARNING]
> **Trap.** Forgetting the rest $-\frac12$.

</details>

---

<a id="m4"></a>
### M4 · Hidden derivative

![M4 Hidden derivative](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int e^x\thinspace \dfrac{1+\sin x}{1+\cos x}dx$.

> [!TIP]
> 🧭 **Think first.** Half angles.

**Step 1.** $\dfrac{1}{2\cos^2\frac x2}+\tan\dfrac x2$: that is $f'+f$ with $f=\tan\dfrac x2$.

**✅ Answer.** $e^x\tan\dfrac x2+C$

> [!WARNING]
> **Trap.** By parts without seeing the pattern: endless.

</details>

---

<a id="m5"></a>
### M5 · Inverse first

![M5 Inverse first](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int x\tan^{-1}x\thinspace dx$.

> [!TIP]
> 🧭 **Think first.** $u=\tan^{-1}x$.

**Step 1.** $\dfrac{x^2}2\tan^{-1}x-\dfrac12\int\dfrac{x^2}{1+x^2}dx$.

**Step 2.** $\dfrac{x^2}{1+x^2}=1-\dfrac1{1+x^2}$.

**✅ Answer.** $\dfrac{x^2+1}2\tan^{-1}x-\dfrac x2+C$

> [!WARNING]
> **Trap.** Choosing $u=x$.

</details>

---

<a id="m6"></a>
### M6 · Twice by parts

![M6 Twice by parts](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int e^{2x}\sin x\thinspace dx$.

> [!TIP]
> 🧭 **Think first.** The integral comes back.

**Step 1.** $I=\dfrac{e^{2x}\sin x}2-\dfrac12\int e^{2x}\cos x\thinspace dx$

**Step 2.** $=\dfrac{e^{2x}\sin x}2-\dfrac{e^{2x}\cos x}4-\dfrac I4$.

**✅ Answer.** $\dfrac{e^{2x}}5(2\sin x-\cos x)+C$

> [!WARNING]
> **Trap.** Changing the choice of $u$ in the second step: gives $I=I$.

</details>

---

<a id="m7"></a>
### M7 · A clever factor

![M7 A clever factor](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{dx}{x(x^5+1)}$.

> [!TIP]
> 🧭 **Think first.** Multiply above and below by $x^4$.

**Step 1.** $t=x^5$: $\dfrac15\int\dfrac{dt}{t(t+1)}$.

**✅ Answer.** $\dfrac15\ln\left\lvert\dfrac{x^5}{x^5+1}\right\rvert+C$

> [!WARNING]
> **Trap.** Partial fractions with $x^5+1$ directly.

</details>

---

<a id="m8"></a>
### M8 · Two roots

![M8 Two roots](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{dx}{\sqrt x+\sqrt[3]x}$.

> [!TIP]
> 🧭 **Think first.** $x=t^6$.

**Step 1.** $\int\dfrac{6t^5}{t^3+t^2}dt=6\int\dfrac{t^3}{t+1}dt$.

**Step 2.** $\dfrac{t^3}{t+1}=t^2-t+1-\dfrac1{t+1}$.

**✅ Answer.** $2\sqrt x-3\sqrt[3]x+6\sqrt[6]x-6\ln(1+\sqrt[6]x)+C$

> [!WARNING]
> **Trap.** Forgetting $dx=6t^5dt$.

</details>

---

<a id="m9"></a>
### M9 · Add to itself

![M9 Add to itself](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_0^{\pi/2}\dfrac{\sqrt{\sin x}}{\sqrt{\sin x}+\sqrt{\cos x}}dx$.

> [!TIP]
> 🧭 **Think first.** $x\to\frac\pi2-x$.

**Step 1.** $I$ with $\sin$ and $\cos$ exchanged; sum $2I=\int_0^{\pi/2}1\thinspace dx$.

**✅ Answer.** $\dfrac\pi4$

> [!WARNING]
> **Trap.** Looking for an antiderivative.

</details>

---

<a id="m10"></a>
### M10 · Get rid of x

![M10 Get rid of x](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_0^\pi\dfrac{x\sin x}{1+\cos^2x}dx$.

> [!TIP]
> 🧭 **Think first.** $x\to\pi-x$ and add.

**Step 1.** $2I=\pi\int_0^\pi\dfrac{\sin x}{1+\cos^2x}dx=\pi\Big[-\tan^{-1}\cos x\Big]_0^\pi=\pi\cdot\dfrac\pi2$.

**✅ Answer.** $\dfrac{\pi^2}4$

> [!WARNING]
> **Trap.** Forgetting the $2$ in $2I$.

</details>

---

<a id="m11"></a>
### M11 · Absolute value

![M11 Absolute value](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_{-5}^5|x+2|dx$.

> [!TIP]
> 🧭 **Think first.** Cut at $-2$.

**Step 1.** Two triangles: $\dfrac{3^2}2+\dfrac{7^2}2$.

**✅ Answer.** $29$

> [!WARNING]
> **Trap.** Integrating $x+2$ over the whole interval: $20$.

</details>

---

<a id="m12"></a>
### M12 · Greatest integer

![M12 Greatest integer](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_0^{1.5}[x^2]dx$.

> [!TIP]
> 🧭 **Think first.** $x^2$ is a whole number at $1$ and $\sqrt2$.

**Step 1.** $0$ on $[0,1)$, $1$ on $[1,\sqrt2)$, $2$ on $[\sqrt2,1.5]$.

**Step 2.** $(\sqrt2-1)+2(1.5-\sqrt2)$.

**✅ Answer.** $2-\sqrt2$

> [!WARNING]
> **Trap.** Cutting only at whole $x$.

</details>

---

<a id="m13"></a>
### M13 · Two moving limits

![M13 Two moving limits](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\dfrac d{dx}\int_{x^2}^{x^3}\ln t\thinspace dt$ for $x\gt0$.

> [!TIP]
> 🧭 **Think first.** Upper minus lower, each times its derivative.

**Step 1.** $3x^2\ln x^3-2x\ln x^2=9x^2\ln x-4x\ln x$.

**✅ Answer.** $(9x^2-4x)\ln x$

> [!WARNING]
> **Trap.** Forgetting $3x^2$ and $2x$.

</details>

---

<a id="m14"></a>
### M14 · Sum as an integral

![M14 Sum as an integral](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\lim\limits_{n\to\infty}\sum\limits_{r=1}^n\dfrac n{n^2+r^2}$.

> [!TIP]
> 🧭 **Think first.** Divide by $n^2$.

**Step 1.** $\dfrac1n\sum\dfrac1{1+(r/n)^2}\to\int_0^1\dfrac{dx}{1+x^2}$.

**✅ Answer.** $\dfrac\pi4$

> [!WARNING]
> **Trap.** Saying each term goes to $0$, so the sum, too.

</details>

---

<a id="m15"></a>
### M15 · Wallis

![M15 Wallis](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int_0^{\pi/2}\sin^6x\thinspace dx$ and $\int_0^{\pi/2}\cos^5x\thinspace dx$.

> [!TIP]
> 🧭 **Think first.** Even: $\frac\pi2$ at the end.

**Step 1.** $\dfrac56\cdot\dfrac34\cdot\dfrac12\cdot\dfrac\pi2$; $\dfrac45\cdot\dfrac23$.

**✅ Answer.** $\dfrac{5\pi}{32}$; $\dfrac8{15}$

> [!WARNING]
> **Trap.** $\frac\pi2$ also for odd powers.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Root of the tangent

![A1 Root of the tangent](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\left(\sqrt{\tan x}+\sqrt{\cot x}\right)dx$ for $0\lt x\lt\frac\pi2$.

> [!TIP]
> 🧭 **Think first.** $t=\sin x-\cos x$.

**Step 1.** $\dfrac{\sin x+\cos x}{\sqrt{\sin x\cos x}}$, $\ \sin x\cos x=\dfrac{1-t^2}2$.

**Step 2.** $\int\dfrac{\sqrt2\thinspace dt}{\sqrt{1-t^2}}$.

**✅ Answer.** $\sqrt2\sin^{-1}(\sin x-\cos x)+C$

> [!WARNING]
> **Trap.** Integrating the two roots separately: much longer.

</details>

---

<a id="a2"></a>
### A2 · Fourth power below

![A2 Fourth power below](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{x^2+1}{x^4+1}dx$.

> [!TIP]
> 🧭 **Think first.** Divide by $x^2$, $t=x-\frac1x$.

**Step 1.** $\int\dfrac{1+\frac1{x^2}}{\left(x-\frac1x\right)^2+2}dx=\int\dfrac{dt}{t^2+2}$.

**✅ Answer.** $\dfrac1{\sqrt2}\tan^{-1}\dfrac{x^2-1}{\sqrt2\thinspace x}+C$

> [!WARNING]
> **Trap.** $t=x+\frac1x$: its derivative is $1-\frac1{x^2}$.

</details>

---

<a id="a3"></a>
### A3 · Take the power out

![A3 Take the power out](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{dx}{x^2(x^4+1)^{3/4}}$, $x\gt0$.

> [!TIP]
> 🧭 **Think first.** Take $x^4$ out of the bracket.

**Step 1.** $\int\dfrac{dx}{x^5(1+x^{-4})^{3/4}}$, $t=1+x^{-4}$, $dt=-4x^{-5}dx$.

**Step 2.** $-\dfrac14\int t^{-3/4}dt$.

**✅ Answer.** $-\left(1+\dfrac1{x^4}\right)^{1/4}+C$

> [!WARNING]
> **Trap.** $t=x^4+1$: no $x^3$ stands there.

</details>

---

<a id="a4"></a>
### A4 · Two shifted sines

![A4 Two shifted sines](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\int\dfrac{dx}{\sin(x-a)\sin(x-b)}$.

> [!TIP]
> 🧭 **Think first.** Multiply by $\frac{\sin(a-b)}{\sin(a-b)}$ and write $a-b=(x-b)-(x-a)$.

**Step 1.** $\dfrac1{\sin(a-b)}\int\left[\cot(x-a)-\cot(x-b)\right]dx$.

**✅ Answer.** $\dfrac1{\sin(a-b)}\ln\left\lvert\dfrac{\sin(x-a)}{\sin(x-b)}\right\rvert+C$

> [!WARNING]
> **Trap.** Product into a sum: leads to a long way.

</details>

---

<a id="a5"></a>
### A5 · Logarithm of the sine

![A5 Logarithm of the sine](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\int_0^{\pi/2}\ln\sin x\thinspace dx$.

> [!TIP]
> 🧭 **Think first.** $x\to\frac\pi2-x$, add, use $\sin2x$.

**Step 1.** $2I=\int_0^{\pi/2}\ln\dfrac{\sin2x}2dx$.

**Step 2.** $\int_0^{\pi/2}\ln\sin2x\thinspace dx=I$ (put $u=2x$, symmetry at $\frac\pi2$).

**✅ Answer.** $-\dfrac\pi2\ln2$

> [!WARNING]
> **Trap.** Being afraid of $\ln0$: the area is finite.

</details>

---

<a id="a6"></a>
### A6 · Tangent substitution

![A6 Tangent substitution](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\int_0^1\dfrac{\ln(1+x)}{1+x^2}dx$.

> [!TIP]
> 🧭 **Think first.** $x=\tan\theta$, then $\theta\to\frac\pi4-\theta$.

**Step 1.** $1+\tan\left(\frac\pi4-\theta\right)=\dfrac2{1+\tan\theta}$.

**Step 2.** $2I=\int_0^{\pi/4}\ln2\thinspace d\theta$.

**✅ Answer.** $\dfrac\pi8\ln2$

> [!WARNING]
> **Trap.** By parts: it never ends.

</details>

---

<a id="a7"></a>
### A7 · A hundred arches

![A7 A hundred arches](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\int_0^{100\pi}\sqrt{1-\cos2x}\thinspace dx$.

> [!TIP]
> 🧭 **Think first.** $\sqrt2\thinspace |\sin x|$ has the period $\pi$.

**Step 1.** $100\sqrt2\int_0^\pi\sin x\thinspace dx$.

**✅ Answer.** $200\sqrt2$

> [!WARNING]
> **Trap.** Leaving out the bars: $0$.

</details>

---

<a id="a8"></a>
### A8 · Exponential below

![A8 Exponential below](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\int_{-\pi/2}^{\pi/2}\dfrac{\sin^2x}{1+2^x}dx$.

> [!TIP]
> 🧭 **Think first.** $x\to-x$: $\frac1{1+2^{-x}}=\frac{2^x}{1+2^x}$.

**Step 1.** $2I=\int_{-\pi/2}^{\pi/2}\sin^2x\thinspace dx=\dfrac\pi2$.

**✅ Answer.** $\dfrac\pi4$

> [!WARNING]
> **Trap.** Calling the function odd or even: it is neither.

</details>

---

<a id="a9"></a>
### A9 · Unknown function

![A9 Unknown function](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f$ is continuous and $\int_0^xf(t)dt=x+\int_x^1t\thinspace f(t)dt$. Find $f(1)$.

> [!TIP]
> 🧭 **Think first.** Differentiate.

**Step 1.** $f(x)=1-x\thinspace f(x)$, so $f(x)=\dfrac1{1+x}$.

**✅ Answer.** $\dfrac12$

> [!WARNING]
> **Trap.** Forgetting the minus sign of the lower limit.

</details>

---

<a id="a10"></a>
### A10 · Limit with an integral

![A10 Limit with an integral](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\lim\limits_{x\to0^+}\dfrac1{x^3}\int_0^{x^2}\sin\sqrt t\thinspace dt$.

> [!TIP]
> 🧭 **Think first.** $\frac00$: L'Hôpital.

**Step 1.** $\dfrac{\sin x\cdot2x}{3x^2}=\dfrac23\cdot\dfrac{\sin x}x$.

**✅ Answer.** $\dfrac23$

> [!WARNING]
> **Trap.** Forgetting the factor $2x$.

</details>

---

<a id="a11"></a>
### A11 · Limit of a product

![A11 Limit of a product](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\lim\limits_{n\to\infty}\dfrac1n\left[(n+1)(n+2)\cdots(2n)\right]^{1/n}$.

> [!TIP]
> 🧭 **Think first.** Take $\ln$.

**Step 1.** $\ln L=\lim\dfrac1n\sum\ln\left(1+\dfrac rn\right)=\int_0^1\ln(1+x)dx=2\ln2-1$.

**✅ Answer.** $\dfrac4e$

> [!WARNING]
> **Trap.** Giving $2\ln2-1$ as the answer.

</details>

---

<a id="a12"></a>
### A12 · Without a formula

![A12 Without a formula](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $I=\int_0^1e^{-x^2}dx$. (A) $I\lt1$ (B) $I\gt\dfrac1e$ (C) $I\gt\dfrac23$ (D) $I\gt\dfrac\pi4$.

> [!TIP]
> 🧭 **Think first.** Compare $e^{-x^2}$ with simple functions.

**Step 1.** $e^{-1}\le e^{-x^2}\le1$: A, B. $e^{-x^2}\ge1-x^2$: C.

**Step 2.** $e^{x^2}\ge1+x^2$ gives $e^{-x^2}\le\dfrac1{1+x^2}$: $I\lt\dfrac\pi4$.

**✅ Answer.** **A, B, C**

> [!WARNING]
> **Trap.** Trying to integrate $e^{-x^2}$.

</details>

---

<a id="a13"></a>
### A13 · Inverse function

![A13 Inverse function](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=x^3+x$ has the inverse $g$. Find $\int_0^2g(y)dy$.

> [!TIP]
> 🧭 **Think first.** $f(1)=2$.

**Step 1.** $1\cdot2-\int_0^1(x^3+x)dx=2-\dfrac34$.

**✅ Answer.** $\dfrac54$

> [!WARNING]
> **Trap.** Solving $x^3+x=y$ for $x$.

</details>

---

<a id="a14"></a>
### A14 · Powers of the tangent

![A14 Powers of the tangent](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $I_n=\int_0^{\pi/4}\tan^nx\thinspace dx$. (A) $I_3+I_5=\dfrac14$ (B) $I_4=\dfrac\pi4-\dfrac23$ (C) $I_n$ falls with $n$ (D) $I_{10}\gt\dfrac1{18}$.

> [!TIP]
> 🧭 **Think first.** $I_n+I_{n+2}=\frac1{n+1}$.

**Step 1.** B: $I_2=1-\dfrac\pi4$, $I_4=\dfrac13-I_2$.

**Step 2.** D: $2I_{10}\lt I_{10}+I_8=\dfrac19$, so $I_{10}\lt\dfrac1{18}$.

**✅ Answer.** **A, B, C**

> [!WARNING]
> **Trap.** In D taking the wrong direction of the estimate.

</details>

---

<a id="a15"></a>
### A15 · Pi and a fraction

![A15 Pi and a fraction](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\int_0^1\dfrac{x^4(1-x)^4}{1+x^2}dx$. What does it say about $\pi$?

> [!TIP]
> 🧭 **Think first.** Divide.

**Step 1.** $x^6-4x^5+5x^4-4x^2+4-\dfrac4{1+x^2}$.

**Step 2.** $\dfrac17-\dfrac23+1-\dfrac43+4-\pi$.

**✅ Answer.** $\dfrac{22}7-\pi$; since the function is positive, $\pi\lt\dfrac{22}7$

> [!WARNING]
> **Trap.** Thinking $\pi=\frac{22}7$.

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
