# Continuity and Differentiability — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\ln$ = natural logarithm (NCERT writes $\log$). $f'(a^-)$, $f'(a^+)$: derivative from the left and from the right. $y_1=\frac{dy}{dx}$, $y_2=\frac{d^2y}{dx^2}$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) A simple joint · [B2](#b2) Fill the hole · [B3](#b3) Which kind of break? · [B4](#b4) From the definition · [B5](#b5) The corner · [B6](#b6) Product with a bar · [B7](#b7) Three layers · [B8](#b8) Root and logarithm · [B9](#b9) Mixed equation · [B10](#b10) Variable in the exponent · [B11](#b11) Parabola with a parameter · [B12](#b12) One against the other · [B13](#b13) A differential equation · [B14](#b14) Two constants · [B15](#b15) First simplify

**🟡 Medium** — [M1](#m1) Cosine at the joint · [M2](#m2) Three to the x · [M3](#m3) Shifted steps · [M4](#m4) How many corners? · [M5](#m5) Sine and cosine mixed · [M6](#m6) Endless root · [M7](#m7) Powers on both sides · [M8](#m8) Cycloid · [M9](#m9) Arctangent against arcsine · [M10](#m10) Second derivative relation · [M11](#m11) Smooth joint · [M12](#m12) The larger one · [M13](#m13) Arcsine beyond one · [M14](#m14) Without the inverse · [M15](#m15) Parallel to the chord

**🔴 Advanced** — [A1](#a1) Two constants, three pieces · [A2](#a2) A rule for sums · [A3](#a3) Where is it smooth? · [A4](#a4) Smooth exponential · [A5](#a5) Match the derivative · [A6](#a6) Floor of a square · [A7](#a7) Which statements hold? · [A8](#a8) Implicit, twice · [A9](#a9) Sum of powers · [A10](#a10) Circle with a parameter · [A11](#a11) Derivative of the inverse · [A12](#a12) Derivative number 100 · [A13](#a13) At least one · [A14](#a14) How far can it get? · [A15](#a15) A comet near the Sun

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · A simple joint

![B1 A simple joint](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=2x+3$ for $x\le2$ and $f(x)=2x-3$ for $x\gt2$. Is $f$ continuous at $x=2$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- two formulas, one joint → both limits

**2. Which idea, and why?** The value belongs to one side.

📖 **Not clear yet? Read:** [Lesson 1: Three numbers that must agree](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Left: $7$. Right: $1$.

**✅ Answer.** No, a jump of height $6$

**🔍 Does it make sense?** $2\cdot2+3=7$, $2\cdot2-3=1$. ✓

</details>

---

<a id="b2"></a>
### B2 · Fill the hole

![B2 Fill the hole](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\dfrac{x^2-9}{x-3}$ for $x\ne3$, $f(3)=k$. Find $k$ so that $f$ is continuous.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- hole at $3$ → cancel, then limit

**2. Which idea, and why?** $x^2-9=(x-3)(x+3)$.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $x+3\to6$.

**✅ Answer.** $k=6$

**🔍 Does it make sense?** $3+3=6$. ✓

</details>

---

<a id="b3"></a>
### B3 · Which kind of break?

![B3 Which kind of break?](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Name the break at $x=0$: (a) $\dfrac{|x|}x$ (b) $\dfrac{\sin x}x$ (c) $\dfrac1{x^2}$ (d) $\sin\dfrac1x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- four behaviours → look at both limits

**2. Which idea, and why?** The kind depends on what fails.

📖 **Not clear yet? Read:** [Lesson 2: Four kinds of breaks](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** (a) $-1$ and $1$ (b) limit $1$, value missing.

**✅ Answer.** (a) jump (b) removable (c) infinite (d) oscillating

**🔍 Does it make sense?** (b) can be repaired with $f(0)=1$. ✓

</details>

---

<a id="b4"></a>
### B4 · From the definition

![B4 From the definition](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find $f'(3)$ for $f(x)=x^2$ from the definition.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "from the definition" → $\dfrac{f(3+h)-f(3)}h$

**2. Which idea, and why?** First cancel $h$, then $h\to0$.

📖 **Not clear yet? Read:** [Lesson 4: Derivative: the slope at one point](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\dfrac{(3+h)^2-9}h=6+h$.

**✅ Answer.** $6$

**🔍 Does it make sense?** $2x$ at $3$: $6$. ✓

</details>

---

<a id="b5"></a>
### B5 · The corner

![B5 The corner](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Show that $f(x)=|x-2|$ is continuous but not differentiable at $x=2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- bar with zero at $2$ → two slopes

**2. Which idea, and why?** Left and right are different lines.

📖 **Not clear yet? Read:** [Lesson 5: Smooth or corner?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Limits and value: $0$.

**Step 2.** Slope left $-1$, right $+1$.

**✅ Answer.** Continuous, not differentiable

**🔍 Does it make sense?** $-1\ne1$. ✓

</details>

---

<a id="b6"></a>
### B6 · Product with a bar

![B6 Product with a bar](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Is $f(x)=x|x|$ differentiable at $0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- bar times $x$ → definition

**2. Which idea, and why?** The factor $x$ takes the corner away.

📖 **Not clear yet? Read:** [Lesson 5: Smooth or corner?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $\dfrac{h|h|}h=|h|\to0$.

**✅ Answer.** Yes, $f'(0)=0$

**🔍 Does it make sense?** Left $-x^2$, right $x^2$: both flat at $0$. ✓

</details>

---

<a id="b7"></a>
### B7 · Three layers

![B7 Three layers](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Differentiate $\sin^3(x^2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- power of a sine of a square → three layers

**2. Which idea, and why?** Each layer gives one factor.

📖 **Not clear yet? Read:** [Lesson 6: Rules: product, quotient, chain](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** Power, sine, square: three factors.

**✅ Answer.** $6x\sin^2(x^2)\cos(x^2)$

**🔍 Does it make sense?** $3\cdot2x=6x$. ✓

</details>

---

<a id="b8"></a>
### B8 · Root and logarithm

![B8 Root and logarithm](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Differentiate (a) $\sqrt{x^2+1}$ (b) $\ln(\sin x)$ (c) $e^{\tan x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- function of a function → outer times inner

**2. Which idea, and why?** Chain rule.

📖 **Not clear yet? Read:** [Lesson 6: Rules: product, quotient, chain](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Chain rule.

**✅ Answer.** (a) $\dfrac x{\sqrt{x^2+1}}$ (b) $\cot x$ (c) $e^{\tan x}\sec^2x$

**🔍 Does it make sense?** (b) $\dfrac{\cos x}{\sin x}$. ✓

</details>

---

<a id="b9"></a>
### B9 · Mixed equation

![B9 Mixed equation](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

$x^2+xy+y^2=7$. Find $\dfrac{dy}{dx}$ at the point $(1,2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $x$ and $y$ mixed, a point → implicit

**2. Which idea, and why?** No need to solve for $y$.

📖 **Not clear yet? Read:** [Lesson 8: Hidden functions: implicit](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $2x+y+xy'+2yy'=0$.

**Step 2.** $2+2+y'+4y'=0$.

**✅ Answer.** $-\dfrac45$

**🔍 Does it make sense?** $4+5\cdot\left(-\dfrac45\right)=0$. ✓

</details>

---

<a id="b10"></a>
### B10 · Variable in the exponent

![B10 Variable in the exponent](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Differentiate $y=x^{\sin x}$ for $x\gt0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- $x$ below and above → $\ln$

**2. Which idea, and why?** Neither power rule nor $a^x$ rule fits.

📖 **Not clear yet? Read:** [Lesson 9: Variable below and above: the logarithm](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\ln y=\sin x\ln x$.

**✅ Answer.** $x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}x\right)$

**🔍 Does it make sense?** $x=\dfrac\pi2$: factor $\dfrac2\pi$. ✓

</details>

---

<a id="b11"></a>
### B11 · Parabola with a parameter

![B11 Parabola with a parameter](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

$x=at^2$, $y=2at$. Find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $x(t)$, $y(t)$ → quotient of the speeds

**2. Which idea, and why?** For the second one divide by $\dot x$ again.

📖 **Not clear yet? Read:** [Lesson 10: Two hands of a clock: parameter](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\dfrac{2a}{2at}=\dfrac1t$.

**Step 2.** $-\dfrac1{t^2}\cdot\dfrac1{2at}$.

**✅ Answer.** $\dfrac1t$; $-\dfrac1{2at^3}$

**🔍 Does it make sense?** $y^2=4ax$: $y'=\dfrac{2a}y=\dfrac1t$. ✓

**🩺 Where students slip.** $y''=-\dfrac1{t^2}$.

</details>

---

<a id="b12"></a>
### B12 · One against the other

![B12 One against the other](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find the derivative of $\sin^2x$ with respect to $e^{\cos x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "with respect to" → $\dfrac{u'}{v'}$

**2. Which idea, and why?** $x$ is only the parameter.

📖 **Not clear yet? Read:** [Lesson 10: Two hands of a clock: parameter](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\dfrac{2\sin x\cos x}{-\sin x\cdot e^{\cos x}}$.

**✅ Answer.** $-2\cos x\cdot e^{-\cos x}$

**🔍 Does it make sense?** $\sin x$ cancels. ✓

</details>

---

<a id="b13"></a>
### B13 · A differential equation

![B13 A differential equation](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

$y=3\cos x+4\sin x$. Show that $y''+y=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "show" → derive twice

**2. Which idea, and why?** Sine and cosine come back with a minus.

📖 **Not clear yet? Read:** [Lesson 11: Again and again: higher derivatives](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $y'=-3\sin x+4\cos x$, $y''=-3\cos x-4\sin x$.

**✅ Answer.** $y''=-y$

**🔍 Does it make sense?** $y'(0)=4$, $y''(0)=-3=-y(0)$. ✓

</details>

---

<a id="b14"></a>
### B14 · Two constants

![B14 Two constants](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^2$ for $x\le1$, $f(x)=ax+b$ for $x\gt1$ is differentiable at $1$. Find $a$ and $b$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "differentiable at $1$" → value and slope

**2. Which idea, and why?** Two letters need two equations.

📖 **Not clear yet? Read:** [Lesson 12: Joining two pieces](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $a+b=1$, $a=2$.

**✅ Answer.** $a=2$, $b=-1$

**🔍 Does it make sense?** $2-1=1$. ✓

</details>

---

<a id="b15"></a>
### B15 · First simplify

![B15 First simplify](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Differentiate $\tan^{-1}\dfrac{2x}{1-x^2}$ for $|x|\lt1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- $\dfrac{2x}{1-x^2}$ → double angle

**2. Which idea, and why?** Simplify before you derive.

📖 **Not clear yet? Read:** [Lesson 7: Simplify before you differentiate](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $=2\tan^{-1}x$.

**✅ Answer.** $\dfrac2{1+x^2}$

**🔍 Does it make sense?** $x$ small: $2x$, slope $2$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Cosine at the joint

![M1 Cosine at the joint](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\dfrac{1-\cos4x}{x^2}$ for $x\lt0$, $f(0)=a$, $f(x)=\dfrac{\sqrt x}{\sqrt{16+\sqrt x}-4}$ for $x\gt0$. Find $a$ so that $f$ is continuous.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- three pieces at $0$ → two limits, one value

**2. Which idea, and why?** Each limit needs its own trick.

**3. My strategy.** $1-\cos$ on the left, conjugate on the right.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Two limits and one value.

**Step 1.** Left: $\dfrac{4^2}2=8$.

**Step 2.** Right: multiply by the conjugate: $\sqrt{16+\sqrt x}+4\to8$.

**✅ Answer.** $a=8$

**🔍 Does it make sense?** $8=8$. ✓

**🩺 Where students slip.** Testing only one side.

</details>

---

<a id="m2"></a>
### M2 · Three to the x

![M2 Three to the x](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\dfrac{(3^x-1)^2}{\sin x\cdot\ln(1+x)}$ for $x\ne0$. Which value $f(0)$ makes $f$ continuous?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- $0$ over $0$ with squares → divide by $x^2$

**2. Which idea, and why?** Three known limits appear.

**3. My strategy.** Split into known limits.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Divide above and below by $x^2$.

**Step 1.** $\left(\dfrac{3^x-1}x\right)^2\to(\ln3)^2$; the denominator $\to1$.

**✅ Answer.** $(\ln3)^2$

**🔍 Does it make sense?** $\dfrac{\sin x}x\cdot\dfrac{\ln(1+x)}x\to1$. ✓

**🩺 Where students slip.** $2\ln3$, the logarithm of the square.

</details>

---

<a id="m3"></a>
### M3 · Shifted steps

![M3 Shifted steps](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

$f$ is differentiable at $2$ with $f'(2)=5$. Find $\displaystyle\lim_{h\to0}\frac{f(2+3h)-f(2-h)}h$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- two shifted places → insert $f(2)$

**2. Which idea, and why?** Each part becomes a real difference quotient.

**3. My strategy.** Split, adapt the steps, add.

📖 **Not clear yet? Read:** [Lesson 4: Derivative: the slope at one point](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Insert $f(2)$.

**Step 1.** Insert $f(2)$: $\dfrac{f(2+3h)-f(2)}h+\dfrac{f(2)-f(2-h)}h$.

**Step 2.** First part: $3\cdot\dfrac{f(2+3h)-f(2)}{3h}\to3f'(2)$.

**Step 3.** Second part: $\to f'(2)$.

**Step 4.** $4\cdot5=20$.

**✅ Answer.** $20$

**🔍 Does it make sense?** $f=5x$: $\dfrac{15h+5h}h=20$. ✓

**🩺 Where students slip.** Answering $5$ or $10$.

</details>

---

<a id="m4"></a>
### M4 · How many corners?

![M4 How many corners?](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

At how many points is $f(x)=|x^2-4|x|+3|$ not differentiable?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- bar in a bar → draw

**2. Which idea, and why?** Corners at simple zeros and at the mirror.

**3. My strategy.** Parabola right, mirror, fold up, count.

📖 **Not clear yet? Read:** [Lesson 5: Smooth or corner?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Draw: $x^2-4x+3$ for $x\ge0$, mirror, fold.

**Step 1.** Zeros $\pm1,\pm3$, slope there not $0$: four corners.

**Step 2.** At $0$: slopes $\pm4$: one more.

**✅ Answer.** $5$

**🔍 Does it make sense?** $2+2+1=5$. ✓

**🩺 Where students slip.** Forgetting the corner on the $y$-axis.

</details>

---

<a id="m5"></a>
### M5 · Sine and cosine mixed

![M5 Sine and cosine mixed](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$\sin y=x\sin(a+y)$. Show that $\dfrac{dy}{dx}=\dfrac{\sin^2(a+y)}{\sin a}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $x$ stands alone once → solve for $x$

**2. Which idea, and why?** $\dfrac{dx}{dy}$ is easier here.

**3. My strategy.** Quotient rule in $y$, addition formula, turn over.

📖 **Not clear yet? Read:** [Lesson 8: Hidden functions: implicit](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Solve for $x$, differentiate by $y$.

**Step 1.** $x=\dfrac{\sin y}{\sin(a+y)}$.

**Step 2.** $\dfrac{dx}{dy}=\dfrac{\cos y\sin(a+y)-\sin y\cos(a+y)}{\sin^2(a+y)}=\dfrac{\sin a}{\sin^2(a+y)}$.

**✅ Answer.** Turn the fraction over

**🔍 Does it make sense?** $\sin(a+y-y)=\sin a$. ✓

**🩺 Where students slip.** Differentiating by $x$ and getting lost.

</details>

---

<a id="m6"></a>
### M6 · Endless root

![M6 Endless root](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

$y=\sqrt{\sin x+\sqrt{\sin x+\sqrt{\sin x+\ldots}}}$. Find $\dfrac{dy}{dx}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "endless" → it contains itself

**2. Which idea, and why?** One step less changes nothing.

**3. My strategy.** Equation for $y$, implicit derivative.

📖 **Not clear yet? Read:** [Lesson 8: Hidden functions: implicit](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** The inside of the first root contains $y$ again.

**Step 1.** The inside after the first plus is again $y$: $y=\sqrt{\sin x+y}$.

**Step 2.** Square: $y^2=\sin x+y$.

**Step 3.** Derive: $2yy'=\cos x+y'$, so $y'=\dfrac{\cos x}{2y-1}$.

**✅ Answer.** $\dfrac{\cos x}{2y-1}$

**🔍 Does it make sense?** $y'(2y-1)=\cos x$. ✓

**🩺 Where students slip.** Trying to differentiate root by root.

</details>

---

<a id="m7"></a>
### M7 · Powers on both sides

![M7 Powers on both sides](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$x^y=e^{x-y}$. Show that $\dfrac{dy}{dx}=\dfrac{\ln x}{(1+\ln x)^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- powers on both sides → $\ln$

**2. Which idea, and why?** Then $y$ can be freed.

**3. My strategy.** Logarithm, solve, quotient rule.

📖 **Not clear yet? Read:** [Lesson 9: Variable below and above: the logarithm](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Take $\ln$, solve for $y$.

**Step 1.** $y\ln x=x-y$: $y=\dfrac x{1+\ln x}$.

**Step 2.** $\dfrac{1+\ln x-x\cdot\frac1x}{(1+\ln x)^2}$.

**✅ Answer.** $\dfrac{\ln x}{(1+\ln x)^2}$

**🔍 Does it make sense?** $x=1$: $y=1$, $y'=0$. ✓

**🩺 Where students slip.** Differentiating $x^y$ like $x^n$.

</details>

---

<a id="m8"></a>
### M8 · Cycloid

![M8 Cycloid](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

$x=a(\theta-\sin\theta)$, $y=a(1-\cos\theta)$. Find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$ at $\theta=\dfrac\pi2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- parameter $\theta$ → $\dfrac{\dot y}{\dot x}$, then again

**2. Which idea, and why?** Half angles make both short.

**3. My strategy.** $y'$, derive by $\theta$, divide by $\dot x$.

📖 **Not clear yet? Read:** [Lesson 10: Two hands of a clock: parameter](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Half angles.

**Step 1.** $\dfrac{\sin\theta}{1-\cos\theta}=\cot\dfrac\theta2$: $1$.

**Step 2.** $-\dfrac12\mathrm{cosec}^2\dfrac\theta2\cdot\dfrac1{a(1-\cos\theta)}=-\dfrac12\cdot2\cdot\dfrac1a$.

**✅ Answer.** $1$; $-\dfrac1a$

**🔍 Does it make sense?** $\theta=90^\circ$: $\dfrac1{1-0}=1$. ✓

**🩺 Where students slip.** Forgetting the factor $\frac{d\theta}{dx}$.

</details>

---

<a id="m9"></a>
### M9 · Arctangent against arcsine

![M9 Arctangent against arcsine](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find the derivative of $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}x$ with respect to $\tan^{-1}x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $\sqrt{1+x^2}$ inside $\tan^{-1}$ → $x=\tan\theta$

**2. Which idea, and why?** The monster is half of the partner.

**3. My strategy.** Simplify, then compare $u$ and $v$.

📖 **Not clear yet? Read:** [Lesson 7: Simplify before you differentiate](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Simplify with $x=\tan\theta$.

**Step 1.** $x=\tan\theta$: $\dfrac{\sec\theta-1}{\tan\theta}=\dfrac{1-\cos\theta}{\sin\theta}=\tan\dfrac\theta2$.

**Step 2.** $u=\dfrac\theta2=\dfrac12\tan^{-1}x$.

**Step 3.** With respect to $v=\tan^{-1}x$: $u=\dfrac12v$: derivative $\dfrac12$.

**✅ Answer.** $\dfrac12$

**🔍 Does it make sense?** $x=1$: $22.5^\circ$ and $45^\circ$. ✓

**🩺 Where students slip.** Using the quotient rule on the monster.

</details>

---

<a id="m10"></a>
### M10 · Second derivative relation

![M10 Second derivative relation](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

$y=\left(x+\sqrt{x^2+1}\right)^m$. Show that $(x^2+1)y_2+xy_1-m^2y=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- claim with $y_1,y_2$ → remove the root first

**2. Which idea, and why?** Squaring gives an equation without roots.

**3. My strategy.** $y_1$, square, derive, divide.

📖 **Not clear yet? Read:** [Lesson 11: Again and again: higher derivatives](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $y_1$ contains $y$ again.

**Step 1.** $y_1=\dfrac{my}{\sqrt{x^2+1}}$: $(x^2+1)y_1^2=m^2y^2$.

**Step 2.** Differentiate: $2xy_1^2+2(x^2+1)y_1y_2=2m^2yy_1$. Divide by $2y_1$.

**✅ Answer.** As claimed

**🔍 Does it make sense?** $m=1$: $y_1=\dfrac y{\sqrt{x^2+1}}$. ✓

**🩺 Where students slip.** Differentiating with the root left in.

</details>

---

<a id="m11"></a>
### M11 · Smooth joint

![M11 Smooth joint](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$f(x)=ae^x+be^{-x}$ for $x\lt0$ and $f(x)=x^2+3x+2$ for $x\ge0$ is differentiable at $0$. Find $a$ and $b$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "differentiable at $0$" → two conditions

**2. Which idea, and why?** First no jump, then no corner.

**3. My strategy.** Value, slope, solve.

📖 **Not clear yet? Read:** [Lesson 12: Joining two pieces](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Value and slope at $0$.

**Step 1.** Value at $0$: left $a+b$, right $2$.

**Step 2.** Slope: left $ae^0-be^0=a-b$, right $2\cdot0+3=3$.

**Step 3.** Add: $2a=5$: $a=\dfrac52$, $b=-\dfrac12$.

**✅ Answer.** $a=\dfrac52$, $b=-\dfrac12$

**🔍 Does it make sense?** $\dfrac52-\dfrac12=2$; $\dfrac52+\dfrac12=3$. ✓

**🩺 Where students slip.** Using only the slope.

</details>

---

<a id="m12"></a>
### M12 · The larger one

![M12 The larger one](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\max(x,\ x^2)$ on $\mathbb R$. Where is $f$ not differentiable?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- max of two → crossing points

**2. Which idea, and why?** There the leader changes.

**3. My strategy.** Pieces, slopes on both sides.

📖 **Not clear yet? Read:** [Lesson 13: Bars, brackets, the larger one](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Where do the graphs cross?

**Step 1.** $x\lt0$: $x^2$. $0\le x\le1$: $x$. $x\gt1$: $x^2$.

**Step 2.** At $0$: $0$ and $1$. At $1$: $1$ and $2$.

**✅ Answer.** At $0$ and $1$

**🔍 Does it make sense?** $x=x^2$: $0$ and $1$. ✓

**🩺 Where students slip.** Testing only $x=1$.

</details>

---

<a id="m13"></a>
### M13 · Arcsine beyond one

![M13 Arcsine beyond one](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\sin^{-1}\dfrac{2x}{1+x^2}$. Find $f'\left(\dfrac12\right)$ and $f'(2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- one value below $1$, one above → two formulas

**2. Which idea, and why?** Beyond $1$ the fraction falls again.

**3. My strategy.** Right piece for each $x$, derive.

📖 **Not clear yet? Read:** [Lesson 7: Simplify before you differentiate](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** For $x\gt1$: $\pi-2\tan^{-1}x$.

**Step 1.** $\lvert x\rvert\lt1$: $f=2\tan^{-1}x$, $f'=\dfrac2{1+x^2}$: at $\dfrac12$: $\dfrac2{5/4}=\dfrac85$.

**Step 2.** $x\gt1$: $f=\pi-2\tan^{-1}x$, $f'=-\dfrac2{1+x^2}$: at $2$: $-\dfrac25$.

**✅ Answer.** $\dfrac85$; $-\dfrac25$

**🔍 Does it make sense?** The fraction is largest at $x=1$: rising before, falling after. ✓

**🩺 Where students slip.** The same formula on both sides of $1$.

</details>

---

<a id="m14"></a>
### M14 · Without the inverse

![M14 Without the inverse](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^3+2x-1$, $g=f^{-1}$. Find $g'(2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $g=f^{-1}$, $g'(2)$ → $2$ is an **output** of $f$

**2. Which idea, and why?** The slope is taken at the matching $x$.

**3. My strategy.** Find $x$, slope, turn over.

📖 **Not clear yet? Read:** [Lesson 7: Simplify before you differentiate](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Which $x$ gives $2$?

**Step 1.** $x^3+2x-1=2$: $x=1$.

**Step 2.** $f'(x)=3x^2+2$: $f'(1)=5$.

**Step 3.** $g'(2)=\dfrac1{f'(1)}=\dfrac15$.

**✅ Answer.** $\dfrac15$

**🔍 Does it make sense?** $1+2-1=2$. ✓

**🩺 Where students slip.** Calculating $\dfrac1{f'(2)}=\dfrac1{14}$.

</details>

---

<a id="m15"></a>
### M15 · Parallel to the chord

![M15 Parallel to the chord](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Find the $c$ of Lagrange's theorem for $f(x)=x^3-3x$ on $[0,3]$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- Lagrange → slope of the chord

**2. Which idea, and why?** Somewhere the tangent is parallel.

**3. My strategy.** Chord, $f'(c)$, choose inside the interval.

📖 **Not clear yet? Read:** [Lesson 14: Rolle and Lagrange](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $f'(c)$ = slope of the chord.

**Step 1.** Chord: $\dfrac{f(3)-f(0)}3=\dfrac{27-9}3=6$.

**Step 2.** $f'(c)=3c^2-3=6$: $c^2=3$.

**Step 3.** $0\lt c\lt3$: $c=\sqrt3$.

**✅ Answer.** $c=\sqrt3$

**🔍 Does it make sense?** $3\cdot3-3=6$. ✓

**🩺 Where students slip.** Taking $c=-\sqrt3$ as well. It is outside.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Two constants, three pieces

![A1 Two constants, three pieces](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=\dfrac{\sin(a+1)x+\sin x}x$ for $x\lt0$, $f(0)=c$, $f(x)=\dfrac{\sqrt{x+bx^2}-\sqrt x}{b\thinspace x^{3/2}}$ for $x\gt0$ ($b\ne0$) is continuous at $0$. Find $a$ and $c$. What about $b$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Three pieces must meet in one point.

**2. What do the words tell me?**

- "continuous", letters $a,b,c$ → two limits, one value

**3. What do I want, and what is my plan?**

- I want: Constants.
- **My strategy:** Each limit alone, then compare.

**4. Which idea, and why?** A letter may **cancel** in the limit.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Left limit, right limit, value.

**Step 1.** Left: $a+1+1$.

**Step 2.** Right: $\dfrac{\sqrt{1+bx}-1}{bx}\to\dfrac12$, for every $b$.

**Step 3.** $c=\frac12$, $a+2=\frac12$.

**✅ Answer.** $a=-\dfrac32$, $c=\dfrac12$, $b\ne0$ arbitrary

**🔍 Does it make sense?** $-\dfrac32+2=\dfrac12$. ✓

**🩺 Where students slip.** Looking for a value of $b$.

</details>

---

<a id="a2"></a>
### A2 · A rule for sums

![A2 A rule for sums](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x+y)=f(x)+f(y)+2xy$ for all real $x,y$ and $f'(0)=3$. Find $f(4)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A rule tells how $f$ grows.

**2. What do the words tell me?**

- $f(x+y)$ and $f'(0)$ → difference quotient

**3. What do I want, and what is my plan?**

- I want: $f(4)$.
- **My strategy:** $f(0)$, $f'(x)$, integrate, put in.

**4. Which idea, and why?** The rule moves every slope back to **zero**.

📖 **Not clear yet? Read:** [Lesson 15: Rules that contain f and its slope](./00-learn.md#l15)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Difference quotient with the rule.

**Step 1.** $f(0)=0$. $\dfrac{f(x+h)-f(x)}h=\dfrac{f(h)}h+2x\to3+2x$.

**Step 2.** $f(x)=x^2+3x$.

**✅ Answer.** $28$

**🔍 Does it make sense?** $16+12=28$. ✓

**🩺 Where students slip.** Forgetting that $f(0)=0$ fixes the constant.

</details>

---

<a id="a3"></a>
### A3 · Where is it smooth?

![A3 Where is it smooth?](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f(x)=(x^2-1)|x^2-3x+2|+\cos|x|$. $f$ is not differentiable at (A) $-1$ (B) $0$ (C) $1$ (D) $2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Some bars make a corner, some are harmless.

**2. What do the words tell me?**

- $g(x)\lvert x-a\rvert$ → look at $g(a)$

**3. What do I want, and what is my plan?**

- I want: Real corners.
- **My strategy:** Factor the bar, test each point.

**4. Which idea, and why?** A zero in front **flattens** the corner.

📖 **Not clear yet? Read:** [Lesson 13: Bars, brackets, the larger one](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $g(x)|x-a|$ is smooth only if $g(a)=0$.

**Step 1.** $|x^2-3x+2|=|x-1||x-2|$.

**Step 2.** $x=1$: factor $x^2-1=0$: smooth. $x=2$: factor $3$: corner.

**Step 3.** $\cos|x|=\cos x$.

**✅ Answer.** **D**

**🔍 Does it make sense?** $x=2$: $4-1=3\ne0$. ✓

**🩺 Where students slip.** Choosing C and B, too, because bars appear there.

</details>

---

<a id="a4"></a>
### A4 · Smooth exponential

![A4 Smooth exponential](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=\dfrac{e^{x}-1}x$ for $x\ne0$, $f(0)=1$. Find $f'(0)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A repaired hole: how steep is it there?

**2. What do the words tell me?**

- value given extra → definition

**3. What do I want, and what is my plan?**

- I want: $f'(0)$.
- **My strategy:** Difference quotient, series.

**4. Which idea, and why?** The rules do **not** reach the repaired point.

📖 **Not clear yet? Read:** [Lesson 5: Smooth or corner?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Definition, then the series or L'Hospital.

**Step 1.** $f'(0)=\lim\limits_{h\to0}\dfrac{\frac{e^h-1}h-1}h=\lim\limits_{h\to0}\dfrac{e^h-1-h}{h^2}$.

**Step 2.** $e^h=1+h+\dfrac{h^2}2+\ldots$: above stays $\dfrac{h^2}2$.

**Step 3.** Limit: $\dfrac12$.

**✅ Answer.** $\dfrac12$

**🔍 Does it make sense?** $\dfrac{e^{0.1}-1}{0.1}=1.052$: slope near $0.5$. ✓

**🩺 Where students slip.** Saying $f'(0)=0$, because $f(0)$ is a constant.

</details>

---

<a id="a5"></a>
### A5 · Match the derivative

![A5 Match the derivative](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* For $0\lt x\lt\frac12$ find the derivative of (P) $\sin^{-1}(3x-4x^3)$ (Q) $\cos^{-1}(2x^2-1)$ (R) $\sin^{-1}\sqrt{1-x^2}$ (S) $\tan^{-1}\dfrac{\sqrt{1-x^2}}x$, as $\dfrac k{\sqrt{1-x^2}}$ — with (1) $k=-1$ (2) $k=-2$ (3) $k=3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Four long terms are short angles.

**2. What do the words tell me?**

- $0\lt x\lt\dfrac12$ → no correction needed

**3. What do I want, and what is my plan?**

- I want: $k$.
- **My strategy:** Simplify each, then derive.

**4. Which idea, and why?** $\cos^{-1}$ brings a **minus**.

📖 **Not clear yet? Read:** [Lesson 7: Simplify before you differentiate](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $x=\sin\theta$ or $\cos\theta$.

**Step 1.** P: $3\sin^{-1}x$. Q: $2\cos^{-1}x$.

**Step 2.** R and S: $\cos^{-1}x$.

**✅ Answer.** **P→3, Q→2, R→1, S→1**

**🔍 Does it make sense?** Triple angle: $3$, double: $-2$. ✓

**🩺 Where students slip.** Taking $R$ as $+1$. $\sqrt{1-x^2}$ falls.

</details>

---

<a id="a6"></a>
### A6 · Floor of a square

![A6 Floor of a square](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* At how many points of $(0,2)$ is $f(x)=[x^2]$ discontinuous? And $g(x)=[x^2-2x+1]$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A floor jumps when the inside passes a whole number.

**2. What do the words tell me?**

- $[x^2]$ on $(0,2)$ → inside from $0$ to $4$

**3. What do I want, and what is my plan?**

- I want: Number of jumps.
- **My strategy:** Whole numbers inside; does it pass through?

**4. Which idea, and why?** Touching from above is **no** jump.

📖 **Not clear yet? Read:** [Lesson 13: Bars, brackets, the larger one](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Where is the inside a whole number, and does it pass through?

**Step 1.** $x^2=1,2,3$: three jumps.

**Step 2.** $g=[(x-1)^2]$: on $(0,2)$ the inside lies in $[0,1)$: always $0$.

**✅ Answer.** $3$; $0$

**🔍 Does it make sense?** $1,\sqrt2,\sqrt3$. ✓

**🩺 Where students slip.** Counting $x=1$ for $g$: there is the lowest point, no passage.

</details>

---

<a id="a7"></a>
### A7 · Which statements hold?

![A7 Which statements hold?](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f(x)=x^2\sin\dfrac1x$ for $x\ne0$, $f(0)=0$. (A) $f$ is continuous at $0$ (B) $f'(0)=0$ (C) $f'$ is continuous at $0$ (D) $f$ has infinitely many zeros in $(0,1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A wild wave squeezed between two parabolas.

**2. What do the words tell me?**

- $x^2\sin\dfrac1x$ → at $0$ only the definition

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** Squeeze, definition, then rules for $x\ne0$.

**4. Which idea, and why?** $f'(0)$ may exist although $f'$ has **no limit**.

📖 **Not clear yet? Read:** [Lesson 5: Smooth or corner?](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Definition at $0$, rules elsewhere.

**Step 1.** $|f|\le x^2$: A. $h\sin\frac1h\to0$: B.

**Step 2.** $f'(x)=2x\sin\frac1x-\cos\frac1x$: no limit. $x=\frac1{n\pi}$: D.

**✅ Answer.** **A, B, D**

**🔍 Does it make sense?** $\cos\dfrac1x$ keeps swinging. ✓

**🩺 Where students slip.** Concluding from C that $f'(0)$ does not exist.

</details>

---

<a id="a8"></a>
### A8 · Implicit, twice

![A8 Implicit, twice](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $e^y+xy=e$. Find $\dfrac{d^2y}{dx^2}$ at $x=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A hidden curve: slope and bend at one point.

**2. What do the words tell me?**

- $e^y+xy=e$ → implicit, twice

**3. What do I want, and what is my plan?**

- I want: $y''(0)$.
- **My strategy:** $y$, derive, derive again, then put in.

**4. Which idea, and why?** The point comes in only at the **end**.

📖 **Not clear yet? Read:** [Lesson 11: Again and again: higher derivatives](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** First $y(0)$, then $y'$, then $y''$.

**Step 1.** $y=1$. $e^yy'+y+xy'=0$: $y'=-\dfrac1e$.

**Step 2.** $e^yy'^2+e^yy''+2y'+xy''=0$: $\dfrac1e+ey''-\dfrac2e=0$.

**✅ Answer.** $\dfrac1{e^2}$

**🔍 Does it make sense?** $\dfrac1e-\dfrac2e+e\cdot\dfrac1{e^2}=0$. ✓

**🩺 Where students slip.** Putting $x=0$ in before differentiating the second time.

</details>

---

<a id="a9"></a>
### A9 · Sum of powers

![A9 Sum of powers](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $x^y+y^x=2$ ($x,y\gt0$). Find $\dfrac{dy}{dx}$ at $(1,1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Two strange powers are added.

**2. What do the words tell me?**

- a **sum** of powers → each with its own $\ln$

**3. What do I want, and what is my plan?**

- I want: $y'(1,1)$.
- **My strategy:** Derive each term, put in, solve.

**4. Which idea, and why?** At $(1,1)$ every logarithm is **zero**.

📖 **Not clear yet? Read:** [Lesson 9: Variable below and above: the logarithm](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Each term alone with its logarithm.

**Step 1.** $(x^y)'=x^y\left(y'\ln x+\dfrac yx\right)=1$ at $(1,1)$.

**Step 2.** $(y^x)'=y^x\left(\ln y+\dfrac xyy'\right)=y'$.

**✅ Answer.** $-1$

**🔍 Does it make sense?** $1+y'=0$. ✓

**🩺 Where students slip.** Taking the logarithm of the sum.

</details>

---

<a id="a10"></a>
### A10 · Circle with a parameter

![A10 Circle with a parameter](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $x=a\left(\cos t+\ln\tan\dfrac t2\right)$, $y=a\sin t$. Find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$ at $t=\dfrac\pi4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A curve drawn by a parameter.

**2. What do the words tell me?**

- $\ln\tan\dfrac t2$ → its derivative is short

**3. What do I want, and what is my plan?**

- I want: $y'$, $y''$.
- **My strategy:** $\dot x$, $\dot y$, quotient, derive, divide by $\dot x$.

**4. Which idea, and why?** $y''$ is the change of $y'$ **per $x$**.

📖 **Not clear yet? Read:** [Lesson 10: Two hands of a clock: parameter](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $\left(\ln\tan\frac t2\right)'=\dfrac1{\sin t}$.

**Step 1.** $\dot x=a\left(-\sin t+\dfrac1{\sin t}\right)=\dfrac{a\cos^2t}{\sin t}$.

**Step 2.** $y'=\tan t$. $y''=\sec^2t\cdot\dfrac{\sin t}{a\cos^2t}=\dfrac{\sin t}{a\cos^4t}$.

**✅ Answer.** $1$; $\dfrac{2\sqrt2}a$

**🔍 Does it make sense?** $\dfrac{1/\sqrt2}{1/4}=2\sqrt2$. ✓

**🩺 Where students slip.** $\ddot y/\ddot x$.

</details>

---

<a id="a11"></a>
### A11 · Derivative of the inverse

![A11 Derivative of the inverse](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=x+\tan x$ on $\left(-\frac\pi2,\frac\pi2\right)$, $g=f^{-1}$. Find $g'\left(1+\dfrac\pi4\right)$ and $g''\left(1+\dfrac\pi4\right)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Which $x$ has $x+\tan x=1+\dfrac\pi4$? How do the slopes of $f$ and $g$ belong together?

📖 **Not clear yet? Read:** [Lesson 7: Simplify before you differentiate](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Find $x$, $f'$, $f''$, then both formulas.

> **Key idea.** $g'=\dfrac1{f'}$, $g''=-\dfrac{f''}{f'^3}$ at $x=\frac\pi4$.

**Step 1.** $f'=1+\sec^2x=3$. $f''=2\sec^2x\tan x=4$.

**✅ Answer.** $\dfrac13$; $-\dfrac4{27}$

**🔍 Does it make sense?** $\sec^245^\circ=2$: $1+2=3$. ✓

**🩺 Where students slip.** $g''=\dfrac1{f''}$.

</details>

---

<a id="a12"></a>
### A12 · Derivative number 100

![A12 Derivative number 100](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* (a) Find $f^{(100)}(0)$ for $f(x)=\dfrac1{1-x^2}$, divided by $100!$. (b) Find the value of the fiftieth derivative of $x^2e^x$ at $0$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

(a) Two simple fractions. (b) How often can $x^2$ be derived?

📖 **Not clear yet? Read:** [Lesson 11: Again and again: higher derivatives](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Pattern of $\dfrac1{1-x}$; Leibniz with three terms.

> **Key idea.** (a) partial fractions (b) Leibniz.

**Step 1.** (a) $\dfrac12\left(\dfrac1{1-x}+\dfrac1{1+x}\right)$: hundredth derivative at $0$: $\frac12(100!+100!)$.

**Step 2.** (b) $\dbinom{50}2\cdot2\cdot1$.

**✅ Answer.** (a) $1$ (b) $2450$

**🔍 Does it make sense?** $\dfrac{50\cdot49}2\cdot2=2450$. ✓

**🩺 Where students slip.** (b) forgetting that $x^2$ has only two derivatives that are not zero.

</details>

---

<a id="a13"></a>
### A13 · At least one

![A13 At least one](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f$ is twice differentiable on $\mathbb R$ with $f(1)=1$, $f(2)=4$, $f(3)=9$. Then (A) $f'(x)=3$ somewhere in $(1,2)$ (B) $f'(x)=5$ somewhere in $(2,3)$ (C) $f''(x)=2$ somewhere in $(1,3)$ (D) $f''(x)=2$ for all $x$ in $(1,3)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Compare $f$ with $x^2$. At how many places do they agree?

📖 **Not clear yet? Read:** [Lesson 14: Rolle and Lagrange](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Chords, then a helper function with three zeros.

> **Key idea.** Helper function $g=f-x^2$ with three zeros.

**Step 1.** Lagrange: A, B.

**Step 2.** $g'$ has two zeros, so $g''=f''-2$ has one: C.

**✅ Answer.** **A, B, C**

**🔍 Does it make sense?** $4-1=3$, $9-4=5$. ✓

**🩺 Where students slip.** Choosing D. $f$ need not be $x^2$.

</details>

---

<a id="a14"></a>
### A14 · How far can it get?

![A14 How far can it get?](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Passage)* $f$ is differentiable on $[0,6]$, $f(0)=-3$ and $f'(x)\le5$. (1) Find the largest possible $f(2)$. (2) For which $c$ holds Lagrange, if $f(x)=x^2+x-3$ on $[0,6]$? (3) How many real solutions has $x^5+5x-3=0$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

How much can $f$ climb in $2$ steps if the slope is at most $5$?

📖 **Not clear yet? Read:** [Lesson 14: Rolle and Lagrange](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Lagrange twice, then sign of $f'$ for counting.

> **Key idea.** Lagrange, and Rolle for counting.

**Step 1.** (1) $f(2)-f(0)=2f'(c)\le10$.

**Step 2.** (2) $\frac{39+3}6=7=2c+1$.

**Step 3.** (3) $f'=5x^4+5\gt0$: at most one; odd degree: at least one.

**✅ Answer.** (1) $7$ (2) $3$ (3) one

**🔍 Does it make sense?** $-3+10=7$; $f(0)\lt0\lt f(1)$. ✓

**🩺 Where students slip.** (1) forgetting the starting value.

</details>

---

<a id="a15"></a>
### A15 · A comet near the Sun

![A15 A comet near the Sun](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Place and time on an orbit: $M=E-e\sin E$ with $e=0.9$, $M$ grows evenly. (a) Find $\dfrac{dE}{dM}$ for $E=0$ and $E=\pi$. (b) The distance is $r=a(1-e\cos E)$. Find $\dfrac{dr}{dM}$ at $E=\frac\pi2$. (c) Where is $\dfrac{dr}{dM}=0$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

$M$ is given by $E$. Derive $M$ by $E$ and turn over.

📖 **Not clear yet? Read:** [Lesson 15: Rules that contain f and its slope](./00-learn.md#l15)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $\dfrac{dE}{dM}$; chain rule for $r$; zeros of the sine.

> **Key idea.** Implicit differentiation, then the chain rule.

**Step 1.** (a) $\dfrac1{1-0.9}$, $\dfrac1{1+0.9}$.

**Step 2.** (b) $\dfrac{ae\sin E}{1-e\cos E}=0.9a$.

**✅ Answer.** (a) $10$; $0.53$ (b) $0.9a$ (c) at the nearest and the farthest point, $E=0,\pi$

**🔍 Does it make sense?** $\dfrac1{1.9}=0.526$. ✓

**🩺 Where students slip.** Treating $E$ as proportional to time.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
