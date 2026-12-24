# Limits and Derivatives — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** angles are in radians. $[x]$ is the greatest integer $\le x$, $\lbrace x\rbrace$ the fractional part where the question says so. $\ln$ is the logarithm to the base $e$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Just put it in · [B2](#b2) Factorise · [B3](#b3) Conjugate · [B4](#b4) Left and right · [B5](#b5) Standard sine · [B6](#b6) Sine over sine · [B7](#b7) Power form · [B8](#b8) Infinity · [B9](#b9) Exponential · [B10](#b10) Logarithm · [B11](#b11) A limit without the value · [B12](#b12) First principle · [B13](#b13) Differentiate a polynomial · [B14](#b14) Tangent · [B15](#b15) Zero times bounded

**🟡 Medium** — [M1](#m1) One minus cosine · [M2](#m2) Tangent minus sine · [M3](#m3) Move to zero · [M4](#m4) Degrees · [M5](#m5) Difference of roots at infinity · [M6](#m6) One to the infinity · [M7](#m7) Fraction to the power · [M8](#m8) Find the constants · [M9](#m9) Piecewise function · [M10](#m10) Greatest integer · [M11](#m11) Exponentials with different bases · [M12](#m12) Product rule · [M13](#m13) Derivative of sine · [M14](#m14) Limit as a derivative · [M15](#m15) Sum in the numerator

**🔴 Advanced** — [A1](#a1) Cosine of a cosine · [A2](#a2) Series needed · [A3](#a3) Three constants · [A4](#a4) Statements about one-sided limits · [A5](#a5) Mean of powers · [A6](#a6) Factorial ratio · [A7](#a7) Matching: forms · [A8](#a8) Triangle in a circle · [A9](#a9) Hidden derivative · [A10](#a10) Fractional part · [A11](#a11) Product of cosines · [A12](#a12) Root at infinity with a sign · [A13](#a13) Function from its limit · [A14](#a14) Squeeze with the greatest integer · [A15](#a15) Speed at one moment

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Just put it in

![B1 Just put it in](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 2}(x^2+3x)$.

**Step 1.** A polynomial has no gaps: put $x=2$.

**✅ Answer.** $10$

</details>

---

<a id="b2"></a>
### B2 · Factorise

![B2 Factorise](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 3}\dfrac{x^2-9}{x-3}$.

**Step 1.** $\frac00$: take out $x-3$.

**Step 2.** $\displaystyle\lim_{x\to 3}(x+3)$.

**✅ Answer.** $6$

</details>

---

<a id="b3"></a>
### B3 · Conjugate

![B3 Conjugate](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{\sqrt{1+x}-1}x$.

**Step 1.** Multiply top and bottom by $\sqrt{1+x}+1$.

**Step 2.** $\dfrac x{x(\sqrt{1+x}+1)}=\dfrac1{\sqrt{1+x}+1}$.

**✅ Answer.** $\dfrac12$

</details>

---

<a id="b4"></a>
### B4 · Left and right

![B4 Left and right](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\dfrac{|x|}x$. Find the left and the right limit at $0$. Does the limit exist?

**Step 1.** $x>0$: $f=1$. $x<0$: $f=-1$.

**✅ Answer.** $-1$ and $1$: no limit

</details>

---

<a id="b5"></a>
### B5 · Standard sine

![B5 Standard sine](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{\sin5x}x$.

**Step 1.** $5\cdot\dfrac{\sin5x}{5x}$.

**✅ Answer.** $5$

</details>

---

<a id="b6"></a>
### B6 · Sine over sine

![B6 Sine over sine](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{\sin3x}{\sin7x}$.

**Step 1.** Divide top and bottom by $x$: $\dfrac37$.

**✅ Answer.** $\dfrac37$

</details>

---

<a id="b7"></a>
### B7 · Power form

![B7 Power form](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 2}\dfrac{x^5-32}{x-2}$.

**Step 1.** $\displaystyle\lim_{x\to a}\dfrac{x^n-a^n}{x-a}=na^{n-1}$: $5\cdot2^4$.

**✅ Answer.** $80$

</details>

---

<a id="b8"></a>
### B8 · Infinity

![B8 Infinity](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to \infty}\dfrac{3x^2+5x}{2x^2-7}$.

**Step 1.** Divide by $x^2$: $\dfrac{3+\frac5x}{2-\frac7{x^2}}$.

**✅ Answer.** $\dfrac32$

</details>

---

<a id="b9"></a>
### B9 · Exponential

![B9 Exponential](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{e^{4x}-1}x$.

**Step 1.** $4\cdot\dfrac{e^{4x}-1}{4x}$.

**✅ Answer.** $4$

</details>

---

<a id="b10"></a>
### B10 · Logarithm

![B10 Logarithm](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{\ln(1+3x)}{2x}$.

**Step 1.** $\dfrac32\cdot\dfrac{\ln(1+3x)}{3x}$.

**✅ Answer.** $\dfrac32$

</details>

---

<a id="b11"></a>
### B11 · A limit without the value

![B11 A limit without the value](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=x+1$ for $x\ne2$ and $f(2)=7$. Find $\displaystyle\lim_{x\to 2}f(x)$ and $f(2)$.

**Step 1.** The limit looks only at the neighbours of $2$.

**✅ Answer.** $3$ and $7$

</details>

---

<a id="b12"></a>
### B12 · First principle

![B12 First principle](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the derivative of $f(x)=x^2$ at $x=3$ from the definition.

**Step 1.** $\dfrac{(3+h)^2-9}h=6+h$.

**Step 2.** $h\to0$.

**✅ Answer.** $6$

</details>

---

<a id="b13"></a>
### B13 · Differentiate a polynomial

![B13 Differentiate a polynomial](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Differentiate $4x^3-5x^2+7x-2$.

**Step 1.** $(x^n)'=nx^{n-1}$, constants vanish.

**✅ Answer.** $12x^2-10x+7$

</details>

---

<a id="b14"></a>
### B14 · Tangent

![B14 Tangent](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the slope of $y=x^3$ at $x=2$ and the tangent there.

**Step 1.** $y'=3x^2=12$, point $(2,8)$.

**Step 2.** $y-8=12(x-2)$.

**✅ Answer.** $12$; $y=12x-16$

</details>

---

<a id="b15"></a>
### B15 · Zero times bounded

![B15 Zero times bounded](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}x\sin\dfrac1x$.

**Step 1.** $-|x|\le x\sin\dfrac1x\le|x|$: squeezed between two things that go to $0$.

**✅ Answer.** $0$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · One minus cosine

![M1 One minus cosine](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{1-\cos4x}{x^2}$.

> [!TIP]
> 🧭 **Think first.** $1-\cos\theta=2\sin^2\dfrac\theta2$.

**Step 1.** $\dfrac{2\sin^22x}{x^2}=2\cdot4\cdot\left(\dfrac{\sin2x}{2x}\right)^2$.

**✅ Answer.** $8$

> [!WARNING]
> **Trap.** Taking $1-\cos4x\approx4x$. It goes like $x^2$.

</details>

---

<a id="m2"></a>
### M2 · Tangent minus sine

![M2 Tangent minus sine](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{\tan x-\sin x}{x^3}$.

> [!TIP]
> 🧭 **Think first.** Do not replace $\tan x$ and $\sin x$ by $x$: the difference would be $0$. Take out a factor.

**Step 1.** $\tan x-\sin x=\tan x(1-\cos x)$.

**Step 2.** $\dfrac{\tan x}x\cdot\dfrac{1-\cos x}{x^2}\to1\cdot\dfrac12$.

**✅ Answer.** $\dfrac12$

> [!WARNING]
> **Trap.** Writing $\dfrac{x-x}{x^3}=0$.

</details>

---

<a id="m3"></a>
### M3 · Move to zero

![M3 Move to zero](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to \frac\pi2}\dfrac{\cos x}{\frac\pi2-x}$.

> [!TIP]
> 🧭 **Think first.** Put $h=\dfrac\pi2-x$, then $h\to0$.

**Step 1.** $\cos\left(\dfrac\pi2-h\right)=\sin h$.

**Step 2.** $\dfrac{\sin h}h$.

**✅ Answer.** $1$

> [!WARNING]
> **Trap.** Using $\frac{\sin x}x\to1$ for $x\to\frac\pi2$.

</details>

---

<a id="m4"></a>
### M4 · Degrees

![M4 Degrees](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{\sin x^\circ}x$.

> [!TIP]
> 🧭 **Think first.** The standard limit needs radians.

**Step 1.** $x^\circ=\dfrac{\pi x}{180}$.

**✅ Answer.** $\dfrac\pi{180}$

> [!WARNING]
> **Trap.** Answering $1$.

</details>

---

<a id="m5"></a>
### M5 · Difference of roots at infinity

![M5 Difference of roots at infinity](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to \infty}\left(\sqrt{x^2+6x}-x\right)$.

> [!TIP]
> 🧭 **Think first.** $\infty-\infty$: use the conjugate.

**Step 1.** $\dfrac{6x}{\sqrt{x^2+6x}+x}=\dfrac6{\sqrt{1+\frac6x}+1}$.

**✅ Answer.** $3$

> [!WARNING]
> **Trap.** Saying $\infty-\infty=0$.

</details>

---

<a id="m6"></a>
### M6 · One to the infinity

![M6 One to the infinity](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}(1+3x)^{2/x}$.

> [!TIP]
> 🧭 **Think first.** Form $1^\infty$: the limit is $e^{\lim(f-1)g}$.

**Step 1.** $(f-1)g=3x\cdot\dfrac2x=6$.

**✅ Answer.** $e^6$

> [!WARNING]
> **Trap.** Answering $1$, because $1$ to any power is $1$.

</details>

---

<a id="m7"></a>
### M7 · Fraction to the power

![M7 Fraction to the power](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to \infty}\left(\dfrac{x+3}{x-1}\right)^{x}$.

> [!TIP]
> 🧭 **Think first.** $1^\infty$ again.

**Step 1.** $f-1=\dfrac4{x-1}$, times $x$: $\to4$.

**✅ Answer.** $e^4$

> [!WARNING]
> **Trap.** Taking $e^3$.

</details>

---

<a id="m8"></a>
### M8 · Find the constants

![M8 Find the constants](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\displaystyle\lim_{x\to 2}\dfrac{x^2+ax+b}{x-2}=7$. Find $a$ and $b$.

> [!TIP]
> 🧭 **Think first.** The denominator goes to $0$. If the limit is finite, the numerator must go to $0$ too.

**Step 1.** $x^2+ax+b=(x-2)(x+k)$ with $2+k=7$.

**Step 2.** $k=5$: $x^2+3x-10$.

**✅ Answer.** $a=3$, $b=-10$

> [!WARNING]
> **Trap.** Forgetting the first condition $4+2a+b=0$.

</details>

---

<a id="m9"></a>
### M9 · Piecewise function

![M9 Piecewise function](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=2x+3$ for $x\le0$ and $f(x)=3(x+1)$ for $x>0$. Find the limits at $0$ and at $1$.

> [!TIP]
> 🧭 **Think first.** At $0$ use both rules, at $1$ only the second one.

**Step 1.** At $0$: left $3$, right $3$.

**Step 2.** At $1$: $3\cdot2$.

**✅ Answer.** $3$ and $6$

> [!WARNING]
> **Trap.** Using both rules at $x=1$.

</details>

---

<a id="m10"></a>
### M10 · Greatest integer

![M10 Greatest integer](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 2^-}[x]$, $\displaystyle\lim_{x\to 2^+}[x]$ and $\displaystyle\lim_{x\to 2}\left([x]+[-x]\right)$.

> [!TIP]
> 🧭 **Think first.** For a non-integer $x$: $[x]+[-x]=-1$.

**Step 1.** Left of $2$: $1$. Right: $2$.

**Step 2.** Near $2$ (not at $2$) $x$ is no integer: $-1$ on both sides.

**✅ Answer.** $1$, $2$, $-1$

> [!WARNING]
> **Trap.** Saying that the last limit does not exist, because the single ones do not.

</details>

---

<a id="m11"></a>
### M11 · Exponentials with different bases

![M11 Exponentials with different bases](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{x\to 0}\dfrac{3^x-2^x}{x}$.

> [!TIP]
> 🧭 **Think first.** Subtract and add $1$.

**Step 1.** $\dfrac{3^x-1}x-\dfrac{2^x-1}x\to\ln3-\ln2$.

**✅ Answer.** $\ln\dfrac32$

> [!WARNING]
> **Trap.** Writing $\ln(3-2)=0$.

</details>

---

<a id="m12"></a>
### M12 · Product rule

![M12 Product rule](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Differentiate $x^2\sin x$ and $\dfrac{x}{1+x^2}$.

> [!TIP]
> 🧭 **Think first.** $(uv)'=u'v+uv'$, $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.

**Step 1.** $2x\sin x+x^2\cos x$.

**Step 2.** $\dfrac{(1+x^2)-x\cdot2x}{(1+x^2)^2}$.

**✅ Answer.** $2x\sin x+x^2\cos x$; $\dfrac{1-x^2}{(1+x^2)^2}$

> [!WARNING]
> **Trap.** Differentiating numerator and denominator separately.

</details>

---

<a id="m13"></a>
### M13 · Derivative of sine

![M13 Derivative of sine](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the derivative of $\sin x$ from the definition.

> [!TIP]
> 🧭 **Think first.** $\sin(x+h)-\sin x=2\cos\left(x+\dfrac h2\right)\sin\dfrac h2$.

**Step 1.** Divide by $h$: $\cos\left(x+\dfrac h2\right)\cdot\dfrac{\sin\frac h2}{\frac h2}$.

**Step 2.** $h\to0$.

**✅ Answer.** $\cos x$

> [!WARNING]
> **Trap.** Using the result ($\sin'=\cos$) inside the proof.

</details>

---

<a id="m14"></a>
### M14 · Limit as a derivative

![M14 Limit as a derivative](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(2)=5$, $f'(2)=3$. Find $\displaystyle\lim_{x\to 2}\dfrac{xf(2)-2f(x)}{x-2}$.

> [!TIP]
> 🧭 **Think first.** Add and subtract $2f(2)$ in the numerator.

**Step 1.** $\dfrac{(x-2)f(2)-2(f(x)-f(2))}{x-2}=f(2)-2\cdot\dfrac{f(x)-f(2)}{x-2}$.

**✅ Answer.** $5-6=-1$

> [!WARNING]
> **Trap.** Putting $x=2$ and writing $\frac00=0$.

</details>

---

<a id="m15"></a>
### M15 · Sum in the numerator

![M15 Sum in the numerator](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\lim_{n\to\infty}\dfrac{1^2+2^2+\dots+n^2}{n^3}$.

> [!TIP]
> 🧭 **Think first.** The number of terms grows. First write the sum as one formula.

**Step 1.** $\dfrac{n(n+1)(2n+1)}{6n^3}=\dfrac{\left(1+\frac1n\right)\left(2+\frac1n\right)}6$.

**✅ Answer.** $\dfrac13$

> [!WARNING]
> **Trap.** Taking the limit of each term ($0$) and adding zeros.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Cosine of a cosine

![A1 Cosine of a cosine](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{x\to 0}\dfrac{1-\cos(1-\cos2x)}{x^4}$.

> [!TIP]
> 🧭 **Think first.** $1-\cos u\approx\dfrac{u^2}2$ for small $u$. Use it twice.

**Step 1.** $u=1-\cos2x\approx\dfrac{(2x)^2}2=2x^2$.

**Step 2.** $\dfrac{u^2}2=2x^4$.

**✅ Answer.** $2$

> [!WARNING]
> **Trap.** Losing the square of the inner factor.

</details>

---

<a id="a2"></a>
### A2 · Series needed

![A2 Series needed](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{x\to 0}\dfrac{e^x-e^{-x}-2x}{x-\sin x}$.

> [!TIP]
> 🧭 **Think first.** All terms of order $x$ cancel. Go to $x^3$.

**Step 1.** $e^x-e^{-x}=2\left(x+\dfrac{x^3}6+\cdots\right)$: numerator $\dfrac{x^3}3$.

**Step 2.** $x-\sin x=\dfrac{x^3}6-\cdots$.

**✅ Answer.** $2$

> [!WARNING]
> **Trap.** Stopping the series too early: $\frac00$ remains.

</details>

---

<a id="a3"></a>
### A3 · Three constants

![A3 Three constants](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $\displaystyle\lim_{x\to 0}\dfrac{ae^x-b\cos x+ce^{-x}}{x\sin x}=2$. Find $a,b,c$.

> [!TIP]
> 🧭 **Think first.** Denominator $\approx x^2$. The numerator may have no constant and no linear part.

**Step 1.** Constant: $a-b+c=0$. Linear: $a-c=0$.

**Step 2.** Quadratic: $\dfrac{a+b+c}2=2$.

**✅ Answer.** $a=1$, $b=2$, $c=1$

> [!WARNING]
> **Trap.** Using only the condition for the constant part.

</details>

---

<a id="a4"></a>
### A4 · Statements about one-sided limits

![A4 Statements about one-sided limits](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f(x)=\dfrac1{1+2^{1/x}}$ for $x\ne0$. Which are true?<br>(A) The right limit at $0$ is $0$.<br>(B) The left limit at $0$ is $1$.<br>(C) The limit at $0$ exists.<br>(D) The limit for $x\to\infty$ is $\dfrac12$.

> [!TIP]
> 🧭 **Think first.** Where does $\dfrac1x$ go from the right and from the left?

**Step 1.** **(A) true.** $\dfrac1x\to+\infty$, $2^{1/x}\to\infty$.

**Step 2.** **(B) true.** $\dfrac1x\to-\infty$, $2^{1/x}\to0$.

**Step 3.** **(C) false.** $0\ne1$.

**Step 4.** **(D) true.** $2^0=1$.

**✅ Answer.** (A), (B), (D)

> [!WARNING]
> **Trap.** Putting $2^{1/x}\to\infty$ on both sides.

</details>

---

<a id="a5"></a>
### A5 · Mean of powers

![A5 Mean of powers](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{x\to 0}\left(\dfrac{1^x+2^x+4^x}3\right)^{3/x}$.

> [!TIP]
> 🧭 **Think first.** Form $1^\infty$.

**Step 1.** Exponent: $\dfrac3x\cdot\dfrac{(2^x-1)+(4^x-1)}3\to\ln2+\ln4$.

**Step 2.** $e^{\ln8}$.

**✅ Answer.** $8$

> [!WARNING]
> **Trap.** Forgetting that $1^x-1=0$.

</details>

---

<a id="a6"></a>
### A6 · Factorial ratio

![A6 Factorial ratio](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{n\to\infty}\dfrac{(n+2)!+(n+1)!}{(n+2)!-(n+1)!}$ and $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n+1}-\left[\sqrt{n^2+n+1}\right]\right)$ (greatest integer).

> [!TIP]
> 🧭 **Think first.** First: take out $(n+1)!$. Second: between which integers does the root lie?

**Step 1.** $\dfrac{(n+2)+1}{(n+2)-1}=\dfrac{n+3}{n+1}\to1$.

**Step 2.** $n^2<n^2+n+1<(n+1)^2$ for $n\ge1$: integer part $n$.

**Step 3.** $\sqrt{n^2+n+1}-n=\dfrac{n+1}{\sqrt{n^2+n+1}+n}$.

**✅ Answer.** $1$; $\dfrac12$

> [!WARNING]
> **Trap.** Taking $n+1$ as the integer part.

</details>

---

<a id="a7"></a>
### A7 · Matching: forms

![A7 Matching: forms](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match each limit with its value.
>
> | Limit | Value |
> |---|---|
> | (P) $\lim_{x\to0}\frac{\tan2x}{x}$ | (1) $0$ |
> | (Q) $\lim_{x\to\infty}\frac{\sin x}{x}$ | (2) $2$ |
> | (R) $\lim_{x\to1}\frac{x^4-1}{x^2-1}\cdot\frac12$ | (3) $e$ |
> | (S) $\lim_{x\to\infty}\left(1+\frac1x\right)^x$ | (4) $1$ |

> [!TIP]
> 🧭 **Think first.** Q is not $\frac00$.

**Step 1.** P: $2$. Q: bounded over infinity.

**Step 2.** R: $\dfrac12(x^2+1)\to1$. S: definition of $e$.

**✅ Answer.** P→2, Q→1, R→4, S→3

> [!WARNING]
> **Trap.** Giving Q the value $1$. That is for $x\to0$.

</details>

---

<a id="a8"></a>
### A8 · Triangle in a circle

![A8 Triangle in a circle](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A regular $n$-gon is drawn in a circle with radius $1$ (figure). Write its area with $n$ and find the limit for $n\to\infty$. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** Cut it into $n$ equal triangles with the angle $\dfrac{2\pi}n$.

**Step 1.** $A_n=\dfrac n2\sin\dfrac{2\pi}n$.

**Step 2.** $=\pi\cdot\dfrac{\sin\frac{2\pi}n}{\frac{2\pi}n}$.

**✅ Answer.** $A_n=\dfrac n2\sin\dfrac{2\pi}n\to\pi$

> [!WARNING]
> **Trap.** Writing $\sin0=0$ and $\infty\cdot0=0$.

</details>

---

<a id="a9"></a>
### A9 · Hidden derivative

![A9 Hidden derivative](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{x\to 1}\dfrac{x+x^2+x^3+\dots+x^{10}-10}{x-1}$.

> [!TIP]
> 🧭 **Think first.** Give each power its own $-1$.

**Step 1.** $\sum\dfrac{x^k-1}{x-1}\to\sum k$.

**✅ Answer.** $55$

> [!WARNING]
> **Trap.** Summing the geometric series first. It works, but is long.

</details>

---

<a id="a10"></a>
### A10 · Fractional part

![A10 Fractional part](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the left and the right limit of $\dfrac{\sin\lbrace x\rbrace }{\lbrace x\rbrace }$ at $x=0$, $\lbrace x\rbrace$ is the fractional part.

> [!TIP]
> 🧭 **Think first.** Left of $0$ the fractional part is not near $0$.

**Step 1.** Right: $\lbrace x\rbrace =x\to0$.

**Step 2.** Left: $\lbrace x\rbrace =x+1\to1$.

**✅ Answer.** Left $\sin1$, right $1$

> [!WARNING]
> **Trap.** Using $\dfrac{\sin u}u\to1$ on both sides.

</details>

---

<a id="a11"></a>
### A11 · Product of cosines

![A11 Product of cosines](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{n\to\infty}\cos\dfrac x2\cos\dfrac x4\cos\dfrac x8\cdots\cos\dfrac x{2^n}$ for $x\ne0$.

> [!TIP]
> 🧭 **Think first.** Multiply by $2^n\sin\dfrac x{2^n}$ (doubling formula).

**Step 1.** Product $=\dfrac{\sin x}{2^n\sin\frac x{2^n}}$.

**Step 2.** $2^n\sin\dfrac x{2^n}\to x$.

**✅ Answer.** $\dfrac{\sin x}x$

> [!WARNING]
> **Trap.** Saying: each factor goes to $1$, so the product too. The number of factors grows.

</details>

---

<a id="a12"></a>
### A12 · Root at infinity with a sign

![A12 Root at infinity with a sign](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{x\to -\infty}\dfrac{\sqrt{4x^2+x}}{3x-1}$.

> [!TIP]
> 🧭 **Think first.** $\sqrt{x^2}=|x|=-x$ for negative $x$.

**Step 1.** $\dfrac{-x\sqrt{4+\frac1x}}{x\left(3-\frac1x\right)}$.

**✅ Answer.** $-\dfrac23$

> [!WARNING]
> **Trap.** Writing $\sqrt{x^2}=x$ and getting $+\frac23$.

</details>

---

<a id="a13"></a>
### A13 · Function from its limit

![A13 Function from its limit](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f$ is a polynomial of degree $4$ with $\displaystyle\lim_{x\to 0}\dfrac{f(x)}{x^2}=3$, and $f$ has extreme values at $x=1$ and $x=2$, so $f'(1)=f'(2)=0$. Find $f(x)$.

> [!TIP]
> 🧭 **Think first.** A finite limit forces $f(x)$ to start with $3x^2$.

**Step 1.** $f=3x^2+px^3+qx^4$, $f'=6x+3px^2+4qx^3$.

**Step 2.** $f'(1)$: $6+3p+4q=0$. $f'(2)$: $12+12p+32q=0$.

**Step 3.** $q=\dfrac34$, $p=-3$.

**✅ Answer.** $3x^2-3x^3+\dfrac34x^4$

> [!WARNING]
> **Trap.** Leaving a constant or a linear part in $f$.

</details>

---

<a id="a14"></a>
### A14 · Squeeze with the greatest integer

![A14 Squeeze with the greatest integer](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\lim_{x\to 0}\thickspace x\left[\dfrac1x\right]$ and $\displaystyle\lim_{n\to\infty}\dfrac{[x]+[2x]+\dots+[nx]}{n^2}$.

> [!TIP]
> 🧭 **Think first.** $u-1<[u]\le u$.

**Step 1.** $x>0$: $1-x<x\left[\dfrac1x\right]\le1$; for $x<0$ the signs turn round, the limit is the same.

**Step 2.** Sum between $\sum(kx-1)$ and $\sum kx$: $\dfrac{x\frac{n(n+1)}2}{n^2}\to\dfrac x2$, and $\dfrac n{n^2}\to0$.

**✅ Answer.** $1$; $\dfrac x2$

> [!WARNING]
> **Trap.** Replacing $[u]$ by $u$ without a reason.

</details>

---

<a id="a15"></a>
### A15 · Speed at one moment

![A15 Speed at one moment](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A stone falls $s=4.9t^2$ metres. Find the mean speed between $t=2$ and $t=2+h$, and the speed at $t=2$. At which $t$ is the speed equal to the mean speed of the first $4$ seconds?

> [!TIP]
> 🧭 **Think first.** Mean speed = difference quotient, speed at a moment = its limit.

**Step 1.** $\dfrac{4.9((2+h)^2-4)}h=19.6+4.9h$.

**Step 2.** Limit $19.6$. Mean speed $0$ to $4$ s: $\dfrac{78.4}4=19.6$; $9.8t=19.6$.

**✅ Answer.** $19.6+4.9h$; $19.6$ m/s; $t=2$ s

> [!WARNING]
> **Trap.** Taking $\dfrac st$ as the speed at the moment $t$.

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
