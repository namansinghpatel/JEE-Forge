# Continuity and Differentiability — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\ln$ = natural logarithm (NCERT writes $\log$). $f'(a^-)$, $f'(a^+)$: derivative from the left and from the right. $y_1=\frac{dy}{dx}$, $y_2=\frac{d^2y}{dx^2}$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) A simple joint · [B2](#b2) Fill the hole · [B3](#b3) Which kind of break? · [B4](#b4) From the definition · [B5](#b5) The corner · [B6](#b6) Product with a bar · [B7](#b7) Three layers · [B8](#b8) Root and logarithm · [B9](#b9) Mixed equation · [B10](#b10) Variable in the exponent · [B11](#b11) Parabola with a parameter · [B12](#b12) One against the other · [B13](#b13) A differential equation · [B14](#b14) Two constants · [B15](#b15) First simplify

**🟡 Medium** — [M1](#m1) Cosine at the joint · [M2](#m2) Three to the x · [M3](#m3) Shifted steps · [M4](#m4) How many corners? · [M5](#m5) Sine and cosine mixed · [M6](#m6) Endless root · [M7](#m7) Powers on both sides · [M8](#m8) Cycloid · [M9](#m9) Arctangent against arcsine · [M10](#m10) Second derivative relation · [M11](#m11) Smooth joint · [M12](#m12) The larger one · [M13](#m13) Arcsine beyond one · [M14](#m14) Without the inverse · [M15](#m15) Parallel to the chord

**🔴 Advanced** — [A1](#a1) Two constants, three pieces · [A2](#a2) A rule for sums · [A3](#a3) Where is it smooth? · [A4](#a4) Smooth exponential · [A5](#a5) Match the derivative · [A6](#a6) Floor of a square · [A7](#a7) Which statements hold? · [A8](#a8) Implicit, twice · [A9](#a9) Sum of powers · [A10](#a10) Circle with a parameter · [A11](#a11) Derivative of the inverse · [A12](#a12) Derivative number 100 · [A13](#a13) At least one · [A14](#a14) How far can it get? · [A15](#a15) A comet near the Sun

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · A simple joint

![B1 A simple joint](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=2x+3$ for $x\le2$ and $f(x)=2x-3$ for $x\gt2$. Is $f$ continuous at $x=2$?

**Step 1.** Left: $7$. Right: $1$.

**✅ Answer.** No, a jump of height $6$

</details>

---

<a id="b2"></a>
### B2 · Fill the hole

![B2 Fill the hole](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\dfrac{x^2-9}{x-3}$ for $x\ne3$, $f(3)=k$. Find $k$ so that $f$ is continuous.

**Step 1.** $x+3\to6$.

**✅ Answer.** $k=6$

</details>

---

<a id="b3"></a>
### B3 · Which kind of break?

![B3 Which kind of break?](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Name the break at $x=0$: (a) $\dfrac{|x|}x$ (b) $\dfrac{\sin x}x$ (c) $\dfrac1{x^2}$ (d) $\sin\dfrac1x$.

**Step 1.** (a) $-1$ and $1$ (b) limit $1$, value missing.

**✅ Answer.** (a) jump (b) removable (c) infinite (d) oscillating

</details>

---

<a id="b4"></a>
### B4 · From the definition

![B4 From the definition](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $f'(3)$ for $f(x)=x^2$ from the definition.

**Step 1.** $\dfrac{(3+h)^2-9}h=6+h$.

**✅ Answer.** $6$

</details>

---

<a id="b5"></a>
### B5 · The corner

![B5 The corner](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $f(x)=|x-2|$ is continuous but not differentiable at $x=2$.

**Step 1.** Limits and value: $0$.

**Step 2.** Slope left $-1$, right $+1$.

**✅ Answer.** Continuous, not differentiable

</details>

---

<a id="b6"></a>
### B6 · Product with a bar

![B6 Product with a bar](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Is $f(x)=x|x|$ differentiable at $0$?

**Step 1.** $\dfrac{h|h|}h=|h|\to0$.

**✅ Answer.** Yes, $f'(0)=0$

</details>

---

<a id="b7"></a>
### B7 · Three layers

![B7 Three layers](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Differentiate $\sin^3(x^2)$.

**Step 1.** Power, sine, square: three factors.

**✅ Answer.** $6x\sin^2(x^2)\cos(x^2)$

</details>

---

<a id="b8"></a>
### B8 · Root and logarithm

![B8 Root and logarithm](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Differentiate (a) $\sqrt{x^2+1}$ (b) $\ln(\sin x)$ (c) $e^{\tan x}$.

**Step 1.** Chain rule.

**✅ Answer.** (a) $\dfrac x{\sqrt{x^2+1}}$ (b) $\cot x$ (c) $e^{\tan x}\sec^2x$

</details>

---

<a id="b9"></a>
### B9 · Mixed equation

![B9 Mixed equation](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x^2+xy+y^2=7$. Find $\dfrac{dy}{dx}$ at the point $(1,2)$.

**Step 1.** $2x+y+xy'+2yy'=0$.

**Step 2.** $2+2+y'+4y'=0$.

**✅ Answer.** $-\dfrac45$

</details>

---

<a id="b10"></a>
### B10 · Variable in the exponent

![B10 Variable in the exponent](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Differentiate $y=x^{\sin x}$ for $x\gt0$.

**Step 1.** $\ln y=\sin x\ln x$.

**✅ Answer.** $x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}x\right)$

</details>

---

<a id="b11"></a>
### B11 · Parabola with a parameter

![B11 Parabola with a parameter](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x=at^2$, $y=2at$. Find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$.

**Step 1.** $\dfrac{2a}{2at}=\dfrac1t$.

**Step 2.** $-\dfrac1{t^2}\cdot\dfrac1{2at}$.

**✅ Answer.** $\dfrac1t$; $-\dfrac1{2at^3}$

</details>

---

<a id="b12"></a>
### B12 · One against the other

![B12 One against the other](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the derivative of $\sin^2x$ with respect to $e^{\cos x}$.

**Step 1.** $\dfrac{2\sin x\cos x}{-\sin x\cdot e^{\cos x}}$.

**✅ Answer.** $-2\cos x\cdot e^{-\cos x}$

</details>

---

<a id="b13"></a>
### B13 · A differential equation

![B13 A differential equation](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y=3\cos x+4\sin x$. Show that $y''+y=0$.

**Step 1.** $y'=-3\sin x+4\cos x$, $y''=-3\cos x-4\sin x$.

**✅ Answer.** $y''=-y$

</details>

---

<a id="b14"></a>
### B14 · Two constants

![B14 Two constants](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=x^2$ for $x\le1$, $f(x)=ax+b$ for $x\gt1$ is differentiable at $1$. Find $a$ and $b$.

**Step 1.** $a+b=1$, $a=2$.

**✅ Answer.** $a=2$, $b=-1$

</details>

---

<a id="b15"></a>
### B15 · First simplify

![B15 First simplify](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Differentiate $\tan^{-1}\dfrac{2x}{1-x^2}$ for $|x|\lt1$.

**Step 1.** $=2\tan^{-1}x$.

**✅ Answer.** $\dfrac2{1+x^2}$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Cosine at the joint

![M1 Cosine at the joint](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\dfrac{1-\cos4x}{x^2}$ for $x\lt0$, $f(0)=a$, $f(x)=\dfrac{\sqrt x}{\sqrt{16+\sqrt x}-4}$ for $x\gt0$. Find $a$ so that $f$ is continuous.

> [!TIP]
> 🧭 **Think first.** Two limits and one value.

**Step 1.** Left: $\dfrac{4^2}2=8$.

**Step 2.** Right: multiply by the conjugate: $\sqrt{16+\sqrt x}+4\to8$.

**✅ Answer.** $a=8$

> [!WARNING]
> **Trap.** Testing only one side.

</details>

---

<a id="m2"></a>
### M2 · Three to the x

![M2 Three to the x](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\dfrac{(3^x-1)^2}{\sin x\cdot\ln(1+x)}$ for $x\ne0$. Which value $f(0)$ makes $f$ continuous?

> [!TIP]
> 🧭 **Think first.** Divide above and below by $x^2$.

**Step 1.** $\left(\dfrac{3^x-1}x\right)^2\to(\ln3)^2$; the denominator $\to1$.

**✅ Answer.** $(\ln3)^2$

> [!WARNING]
> **Trap.** $2\ln3$, the logarithm of the square.

</details>

---

<a id="m3"></a>
### M3 · Shifted steps

![M3 Shifted steps](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f$ is differentiable at $2$ with $f'(2)=5$. Find $\displaystyle\lim_{h\to0}\frac{f(2+3h)-f(2-h)}h$.

> [!TIP]
> 🧭 **Think first.** Insert $f(2)$.

**Step 1.** $3f'(2)+f'(2)$.

**✅ Answer.** $20$

> [!WARNING]
> **Trap.** Answering $5$ or $10$.

</details>

---

<a id="m4"></a>
### M4 · How many corners?

![M4 How many corners?](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** At how many points is $f(x)=|x^2-4|x|+3|$ not differentiable?

> [!TIP]
> 🧭 **Think first.** Draw: $x^2-4x+3$ for $x\ge0$, mirror, fold.

**Step 1.** Zeros $\pm1,\pm3$, slope there not $0$: four corners.

**Step 2.** At $0$: slopes $\pm4$: one more.

**✅ Answer.** $5$

> [!WARNING]
> **Trap.** Forgetting the corner on the $y$-axis.

</details>

---

<a id="m5"></a>
### M5 · Sine and cosine mixed

![M5 Sine and cosine mixed](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\sin y=x\sin(a+y)$. Show that $\dfrac{dy}{dx}=\dfrac{\sin^2(a+y)}{\sin a}$.

> [!TIP]
> 🧭 **Think first.** Solve for $x$, differentiate by $y$.

**Step 1.** $x=\dfrac{\sin y}{\sin(a+y)}$.

**Step 2.** $\dfrac{dx}{dy}=\dfrac{\cos y\sin(a+y)-\sin y\cos(a+y)}{\sin^2(a+y)}=\dfrac{\sin a}{\sin^2(a+y)}$.

**✅ Answer.** Turn the fraction over

> [!WARNING]
> **Trap.** Differentiating by $x$ and getting lost.

</details>

---

<a id="m6"></a>
### M6 · Endless root

![M6 Endless root](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y=\sqrt{\sin x+\sqrt{\sin x+\sqrt{\sin x+\ldots}}}$. Find $\dfrac{dy}{dx}$.

> [!TIP]
> 🧭 **Think first.** The inside of the first root contains $y$ again.

**Step 1.** $y^2=\sin x+y$: $2yy'=\cos x+y'$.

**✅ Answer.** $\dfrac{\cos x}{2y-1}$

> [!WARNING]
> **Trap.** Trying to differentiate root by root.

</details>

---

<a id="m7"></a>
### M7 · Powers on both sides

![M7 Powers on both sides](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x^y=e^{x-y}$. Show that $\dfrac{dy}{dx}=\dfrac{\ln x}{(1+\ln x)^2}$.

> [!TIP]
> 🧭 **Think first.** Take $\ln$, solve for $y$.

**Step 1.** $y\ln x=x-y$: $y=\dfrac x{1+\ln x}$.

**Step 2.** $\dfrac{1+\ln x-x\cdot\frac1x}{(1+\ln x)^2}$.

**✅ Answer.** $\dfrac{\ln x}{(1+\ln x)^2}$

> [!WARNING]
> **Trap.** Differentiating $x^y$ like $x^n$.

</details>

---

<a id="m8"></a>
### M8 · Cycloid

![M8 Cycloid](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x=a(\theta-\sin\theta)$, $y=a(1-\cos\theta)$. Find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$ at $\theta=\dfrac\pi2$.

> [!TIP]
> 🧭 **Think first.** Half angles.

**Step 1.** $\dfrac{\sin\theta}{1-\cos\theta}=\cot\dfrac\theta2$: $1$.

**Step 2.** $-\dfrac12\mathrm{cosec}^2\dfrac\theta2\cdot\dfrac1{a(1-\cos\theta)}=-\dfrac12\cdot2\cdot\dfrac1a$.

**✅ Answer.** $1$; $-\dfrac1a$

> [!WARNING]
> **Trap.** Forgetting the factor $\frac{d\theta}{dx}$.

</details>

---

<a id="m9"></a>
### M9 · Arctangent against arcsine

![M9 Arctangent against arcsine](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the derivative of $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}x$ with respect to $\tan^{-1}x$.

> [!TIP]
> 🧭 **Think first.** Simplify with $x=\tan\theta$.

**Step 1.** $u=\dfrac12\tan^{-1}x$.

**✅ Answer.** $\dfrac12$

> [!WARNING]
> **Trap.** Using the quotient rule on the monster.

</details>

---

<a id="m10"></a>
### M10 · Second derivative relation

![M10 Second derivative relation](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $y=\left(x+\sqrt{x^2+1}\right)^m$. Show that $(x^2+1)y_2+xy_1-m^2y=0$.

> [!TIP]
> 🧭 **Think first.** $y_1$ contains $y$ again.

**Step 1.** $y_1=\dfrac{my}{\sqrt{x^2+1}}$: $(x^2+1)y_1^2=m^2y^2$.

**Step 2.** Differentiate: $2xy_1^2+2(x^2+1)y_1y_2=2m^2yy_1$. Divide by $2y_1$.

**✅ Answer.** As claimed

> [!WARNING]
> **Trap.** Differentiating with the root left in.

</details>

---

<a id="m11"></a>
### M11 · Smooth joint

![M11 Smooth joint](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=ae^x+be^{-x}$ for $x\lt0$ and $f(x)=x^2+3x+2$ for $x\ge0$ is differentiable at $0$. Find $a$ and $b$.

> [!TIP]
> 🧭 **Think first.** Value and slope at $0$.

**Step 1.** $a+b=2$, $a-b=3$.

**✅ Answer.** $a=\dfrac52$, $b=-\dfrac12$

> [!WARNING]
> **Trap.** Using only the slope.

</details>

---

<a id="m12"></a>
### M12 · The larger one

![M12 The larger one](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\max(x,\ x^2)$ on $\mathbb R$. Where is $f$ not differentiable?

> [!TIP]
> 🧭 **Think first.** Where do the graphs cross?

**Step 1.** $x\lt0$: $x^2$. $0\le x\le1$: $x$. $x\gt1$: $x^2$.

**Step 2.** At $0$: $0$ and $1$. At $1$: $1$ and $2$.

**✅ Answer.** At $0$ and $1$

> [!WARNING]
> **Trap.** Testing only $x=1$.

</details>

---

<a id="m13"></a>
### M13 · Arcsine beyond one

![M13 Arcsine beyond one](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\sin^{-1}\dfrac{2x}{1+x^2}$. Find $f'\left(\dfrac12\right)$ and $f'(2)$.

> [!TIP]
> 🧭 **Think first.** For $x\gt1$: $\pi-2\tan^{-1}x$.

**Step 1.** $\dfrac2{1+\frac14}$.

**Step 2.** $-\dfrac2{1+4}$.

**✅ Answer.** $\dfrac85$; $-\dfrac25$

> [!WARNING]
> **Trap.** The same formula on both sides of $1$.

</details>

---

<a id="m14"></a>
### M14 · Without the inverse

![M14 Without the inverse](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=x^3+2x-1$, $g=f^{-1}$. Find $g'(2)$.

> [!TIP]
> 🧭 **Think first.** Which $x$ gives $2$?

**Step 1.** $f(1)=2$, $f'(1)=5$.

**✅ Answer.** $\dfrac15$

> [!WARNING]
> **Trap.** Calculating $\dfrac1{f'(2)}=\dfrac1{14}$.

</details>

---

<a id="m15"></a>
### M15 · Parallel to the chord

![M15 Parallel to the chord](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the $c$ of Lagrange's theorem for $f(x)=x^3-3x$ on $[0,3]$.

> [!TIP]
> 🧭 **Think first.** $f'(c)$ = slope of the chord.

**Step 1.** $\dfrac{18-0}3=6$: $3c^2-3=6$.

**✅ Answer.** $c=\sqrt3$

> [!WARNING]
> **Trap.** Taking $c=-\sqrt3$ as well. It is outside.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Two constants, three pieces

![A1 Two constants, three pieces](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=\dfrac{\sin(a+1)x+\sin x}x$ for $x\lt0$, $f(0)=c$, $f(x)=\dfrac{\sqrt{x+bx^2}-\sqrt x}{b\thinspace x^{3/2}}$ for $x\gt0$ ($b\ne0$) is continuous at $0$. Find $a$ and $c$. What about $b$?

> [!TIP]
> 🧭 **Think first.** Left limit, right limit, value.

**Step 1.** Left: $a+1+1$.

**Step 2.** Right: $\dfrac{\sqrt{1+bx}-1}{bx}\to\dfrac12$, for every $b$.

**Step 3.** $c=\frac12$, $a+2=\frac12$.

**✅ Answer.** $a=-\dfrac32$, $c=\dfrac12$, $b\ne0$ arbitrary

> [!WARNING]
> **Trap.** Looking for a value of $b$.

</details>

---

<a id="a2"></a>
### A2 · A rule for sums

![A2 A rule for sums](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x+y)=f(x)+f(y)+2xy$ for all real $x,y$ and $f'(0)=3$. Find $f(4)$.

> [!TIP]
> 🧭 **Think first.** Difference quotient with the rule.

**Step 1.** $f(0)=0$. $\dfrac{f(x+h)-f(x)}h=\dfrac{f(h)}h+2x\to3+2x$.

**Step 2.** $f(x)=x^2+3x$.

**✅ Answer.** $28$

> [!WARNING]
> **Trap.** Forgetting that $f(0)=0$ fixes the constant.

</details>

---

<a id="a3"></a>
### A3 · Where is it smooth?

![A3 Where is it smooth?](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f(x)=(x^2-1)|x^2-3x+2|+\cos|x|$. $f$ is not differentiable at (A) $-1$ (B) $0$ (C) $1$ (D) $2$.

> [!TIP]
> 🧭 **Think first.** $g(x)|x-a|$ is smooth only if $g(a)=0$.

**Step 1.** $|x^2-3x+2|=|x-1||x-2|$.

**Step 2.** $x=1$: factor $x^2-1=0$: smooth. $x=2$: factor $3$: corner.

**Step 3.** $\cos|x|=\cos x$.

**✅ Answer.** **D**

> [!WARNING]
> **Trap.** Choosing C and B, too, because bars appear there.

</details>

---

<a id="a4"></a>
### A4 · Smooth exponential

![A4 Smooth exponential](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=\dfrac{e^{x}-1}x$ for $x\ne0$, $f(0)=1$. Find $f'(0)$.

> [!TIP]
> 🧭 **Think first.** Definition, then the series or L'Hospital.

**Step 1.** $\dfrac{\frac{e^h-1}h-1}h=\dfrac{e^h-1-h}{h^2}\to\dfrac12$.

**✅ Answer.** $\dfrac12$

> [!WARNING]
> **Trap.** Saying $f'(0)=0$, because $f(0)$ is a constant.

</details>

---

<a id="a5"></a>
### A5 · Match the derivative

![A5 Match the derivative](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* For $0\lt x\lt\frac12$ find the derivative of (P) $\sin^{-1}(3x-4x^3)$ (Q) $\cos^{-1}(2x^2-1)$ (R) $\sin^{-1}\sqrt{1-x^2}$ (S) $\tan^{-1}\dfrac{\sqrt{1-x^2}}x$, as $\dfrac k{\sqrt{1-x^2}}$ — with (1) $k=-1$ (2) $k=-2$ (3) $k=3$.

> [!TIP]
> 🧭 **Think first.** $x=\sin\theta$ or $\cos\theta$.

**Step 1.** P: $3\sin^{-1}x$. Q: $2\cos^{-1}x$.

**Step 2.** R and S: $\cos^{-1}x$.

**✅ Answer.** **P→3, Q→2, R→1, S→1**

> [!WARNING]
> **Trap.** Taking $R$ as $+1$. $\sqrt{1-x^2}$ falls.

</details>

---

<a id="a6"></a>
### A6 · Floor of a square

![A6 Floor of a square](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* At how many points of $(0,2)$ is $f(x)=[x^2]$ discontinuous? And $g(x)=[x^2-2x+1]$?

> [!TIP]
> 🧭 **Think first.** Where is the inside a whole number, and does it pass through?

**Step 1.** $x^2=1,2,3$: three jumps.

**Step 2.** $g=[(x-1)^2]$: on $(0,2)$ the inside lies in $[0,1)$: always $0$.

**✅ Answer.** $3$; $0$

> [!WARNING]
> **Trap.** Counting $x=1$ for $g$: there is the lowest point, no passage.

</details>

---

<a id="a7"></a>
### A7 · Which statements hold?

![A7 Which statements hold?](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f(x)=x^2\sin\dfrac1x$ for $x\ne0$, $f(0)=0$. (A) $f$ is continuous at $0$ (B) $f'(0)=0$ (C) $f'$ is continuous at $0$ (D) $f$ has infinitely many zeros in $(0,1)$.

> [!TIP]
> 🧭 **Think first.** Definition at $0$, rules elsewhere.

**Step 1.** $|f|\le x^2$: A. $h\sin\frac1h\to0$: B.

**Step 2.** $f'(x)=2x\sin\frac1x-\cos\frac1x$: no limit. $x=\frac1{n\pi}$: D.

**✅ Answer.** **A, B, D**

> [!WARNING]
> **Trap.** Concluding from C that $f'(0)$ does not exist.

</details>

---

<a id="a8"></a>
### A8 · Implicit, twice

![A8 Implicit, twice](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $e^y+xy=e$. Find $\dfrac{d^2y}{dx^2}$ at $x=0$.

> [!TIP]
> 🧭 **Think first.** First $y(0)$, then $y'$, then $y''$.

**Step 1.** $y=1$. $e^yy'+y+xy'=0$: $y'=-\dfrac1e$.

**Step 2.** $e^yy'^2+e^yy''+2y'+xy''=0$: $\dfrac1e+ey''-\dfrac2e=0$.

**✅ Answer.** $\dfrac1{e^2}$

> [!WARNING]
> **Trap.** Putting $x=0$ in before differentiating the second time.

</details>

---

<a id="a9"></a>
### A9 · Sum of powers

![A9 Sum of powers](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $x^y+y^x=2$ ($x,y\gt0$). Find $\dfrac{dy}{dx}$ at $(1,1)$.

> [!TIP]
> 🧭 **Think first.** Each term alone with its logarithm.

**Step 1.** $(x^y)'=x^y\left(y'\ln x+\dfrac yx\right)=1$ at $(1,1)$.

**Step 2.** $(y^x)'=y^x\left(\ln y+\dfrac xyy'\right)=y'$.

**✅ Answer.** $-1$

> [!WARNING]
> **Trap.** Taking the logarithm of the sum.

</details>

---

<a id="a10"></a>
### A10 · Circle with a parameter

![A10 Circle with a parameter](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $x=a\left(\cos t+\ln\tan\dfrac t2\right)$, $y=a\sin t$. Find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$ at $t=\dfrac\pi4$.

> [!TIP]
> 🧭 **Think first.** $\left(\ln\tan\frac t2\right)'=\dfrac1{\sin t}$.

**Step 1.** $\dot x=a\left(-\sin t+\dfrac1{\sin t}\right)=\dfrac{a\cos^2t}{\sin t}$.

**Step 2.** $y'=\tan t$. $y''=\sec^2t\cdot\dfrac{\sin t}{a\cos^2t}=\dfrac{\sin t}{a\cos^4t}$.

**✅ Answer.** $1$; $\dfrac{2\sqrt2}a$

> [!WARNING]
> **Trap.** $\ddot y/\ddot x$.

</details>

---

<a id="a11"></a>
### A11 · Derivative of the inverse

![A11 Derivative of the inverse](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=x+\tan x$ on $\left(-\frac\pi2,\frac\pi2\right)$, $g=f^{-1}$. Find $g'\left(1+\dfrac\pi4\right)$ and $g''\left(1+\dfrac\pi4\right)$.

> [!TIP]
> 🧭 **Think first.** $g'=\dfrac1{f'}$, $g''=-\dfrac{f''}{f'^3}$ at $x=\frac\pi4$.

**Step 1.** $f'=1+\sec^2x=3$. $f''=2\sec^2x\tan x=4$.

**✅ Answer.** $\dfrac13$; $-\dfrac4{27}$

> [!WARNING]
> **Trap.** $g''=\dfrac1{f''}$.

</details>

---

<a id="a12"></a>
### A12 · Derivative number 100

![A12 Derivative number 100](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* (a) Find $f^{(100)}(0)$ for $f(x)=\dfrac1{1-x^2}$, divided by $100!$. (b) Find the value of the fiftieth derivative of $x^2e^x$ at $0$.

> [!TIP]
> 🧭 **Think first.** (a) partial fractions (b) Leibniz.

**Step 1.** (a) $\dfrac12\left(\dfrac1{1-x}+\dfrac1{1+x}\right)$: hundredth derivative at $0$: $\frac12(100!+100!)$.

**Step 2.** (b) $\dbinom{50}2\cdot2\cdot1$.

**✅ Answer.** (a) $1$ (b) $2450$

> [!WARNING]
> **Trap.** (b) forgetting that $x^2$ has only two derivatives that are not zero.

</details>

---

<a id="a13"></a>
### A13 · At least one

![A13 At least one](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f$ is twice differentiable on $\mathbb R$ with $f(1)=1$, $f(2)=4$, $f(3)=9$. Then (A) $f'(x)=3$ somewhere in $(1,2)$ (B) $f'(x)=5$ somewhere in $(2,3)$ (C) $f''(x)=2$ somewhere in $(1,3)$ (D) $f''(x)=2$ for all $x$ in $(1,3)$.

> [!TIP]
> 🧭 **Think first.** Helper function $g=f-x^2$ with three zeros.

**Step 1.** Lagrange: A, B.

**Step 2.** $g'$ has two zeros, so $g''=f''-2$ has one: C.

**✅ Answer.** **A, B, C**

> [!WARNING]
> **Trap.** Choosing D. $f$ need not be $x^2$.

</details>

---

<a id="a14"></a>
### A14 · How far can it get?

![A14 How far can it get?](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Passage)* $f$ is differentiable on $[0,6]$, $f(0)=-3$ and $f'(x)\le5$. (1) Find the largest possible $f(2)$. (2) For which $c$ holds Lagrange, if $f(x)=x^2+x-3$ on $[0,6]$? (3) How many real solutions has $x^5+5x-3=0$?

> [!TIP]
> 🧭 **Think first.** Lagrange, and Rolle for counting.

**Step 1.** (1) $f(2)-f(0)=2f'(c)\le10$.

**Step 2.** (2) $\frac{39+3}6=7=2c+1$.

**Step 3.** (3) $f'=5x^4+5\gt0$: at most one; odd degree: at least one.

**✅ Answer.** (1) $7$ (2) $3$ (3) one

> [!WARNING]
> **Trap.** (1) forgetting the starting value.

</details>

---

<a id="a15"></a>
### A15 · A comet near the Sun

![A15 A comet near the Sun](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Place and time on an orbit: $M=E-e\sin E$ with $e=0.9$, $M$ grows evenly. (a) Find $\dfrac{dE}{dM}$ for $E=0$ and $E=\pi$. (b) The distance is $r=a(1-e\cos E)$. Find $\dfrac{dr}{dM}$ at $E=\frac\pi2$. (c) Where is $\dfrac{dr}{dM}=0$?

> [!TIP]
> 🧭 **Think first.** Implicit differentiation, then the chain rule.

**Step 1.** (a) $\dfrac1{1-0.9}$, $\dfrac1{1+0.9}$.

**Step 2.** (b) $\dfrac{ae\sin E}{1-e\cos E}=0.9a$.

**✅ Answer.** (a) $10$; $0.53$ (b) $0.9a$ (c) at the nearest and the farthest point, $E=0,\pi$

> [!WARNING]
> **Trap.** Treating $E$ as proportional to time.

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
