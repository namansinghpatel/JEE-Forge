# Integrals — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\ln$ = natural logarithm. $C$ is any constant. $[x]$ = greatest integer, $\lbrace x\rbrace =x-[x]$. $\Big[F\Big]_a^b=F(b)-F(a)$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Powers · [B2](#b2) From the table · [B3](#b3) Divide first · [B4](#b4) Split a fraction · [B5](#b5) Derivative above · [B6](#b6) Logarithm inside · [B7](#b7) Sine squared · [B8](#b8) Difference of squares · [B9](#b9) Inverse sine · [B10](#b10) Split · [B11](#b11) By parts · [B12](#b12) Function and derivative · [B13](#b13) With limits · [B14](#b14) New limits · [B15](#b15) Odd and even

**🟡 Medium** — [M1](#m1) Fourth power · [M2](#m2) Only squares · [M3](#m3) Linear over a root · [M4](#m4) Hidden derivative · [M5](#m5) Inverse first · [M6](#m6) Twice by parts · [M7](#m7) A clever factor · [M8](#m8) Two roots · [M9](#m9) Add to itself · [M10](#m10) Get rid of x · [M11](#m11) Absolute value · [M12](#m12) Greatest integer · [M13](#m13) Two moving limits · [M14](#m14) Sum as an integral · [M15](#m15) Wallis

**🔴 Advanced** — [A1](#a1) Root of the tangent · [A2](#a2) Fourth power below · [A3](#a3) Take the power out · [A4](#a4) Two shifted sines · [A5](#a5) Logarithm of the sine · [A6](#a6) Tangent substitution · [A7](#a7) A hundred arches · [A8](#a8) Exponential below · [A9](#a9) Unknown function · [A10](#a10) Limit with an integral · [A11](#a11) Limit of a product · [A12](#a12) Without a formula · [A13](#a13) Inverse function · [A14](#a14) Powers of the tangent · [A15](#a15) Pi and a fraction

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Powers

![B1 Powers](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find $\int\left(x^2+\dfrac1{x^2}\right)dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- powers → exponent $+1$

**2. Which idea, and why?** $\dfrac1{x^2}=x^{-2}$.

📖 **Not clear yet? Read:** [Lesson 1: The way back](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $\dfrac{x^3}3+\dfrac{x^{-1}}{-1}$.

**✅ Answer.** $\dfrac{x^3}3-\dfrac1x+C$

**🔍 Does it make sense?** $\left(-\dfrac1x\right)'=\dfrac1{x^2}$. ✓

</details>

---

<a id="b2"></a>
### B2 · From the table

![B2 From the table](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Find $\int(2x-3\cos x+e^x)dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- a sum → each term

**2. Which idea, and why?** All three are in the table.

📖 **Not clear yet? Read:** [Lesson 1: The way back](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** Term by term.

**✅ Answer.** $x^2-3\sin x+e^x+C$

**🔍 Does it make sense?** $(-3\sin x)'=-3\cos x$. ✓

</details>

---

<a id="b3"></a>
### B3 · Divide first

![B3 Divide first](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{x^3+5x^2-4}{x^2}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- one term below → divide

**2. Which idea, and why?** Then only powers are left.

📖 **Not clear yet? Read:** [Lesson 1: The way back](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $x+5-4x^{-2}$.

**✅ Answer.** $\dfrac{x^2}2+5x+\dfrac4x+C$

**🔍 Does it make sense?** $\left(\dfrac4x\right)'=-\dfrac4{x^2}$. ✓

</details>

---

<a id="b4"></a>
### B4 · Split a fraction

![B4 Split a fraction](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{1-\sin x}{\cos^2x}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- $\cos^2x$ below → split

**2. Which idea, and why?** Both parts are in the table.

📖 **Not clear yet? Read:** [Lesson 1: The way back](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\sec^2x-\sec x\tan x$.

**✅ Answer.** $\tan x-\sec x+C$

**🔍 Does it make sense?** $\dfrac{\sin x}{\cos^2x}=\sec x\tan x$. ✓

</details>

---

<a id="b5"></a>
### B5 · Derivative above

![B5 Derivative above](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{2x}{1+x^2}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- $2x$ is the derivative of the bottom → $\ln$

**2. Which idea, and why?** $\dfrac{f'}f$.

📖 **Not clear yet? Read:** [Lesson 2: Substitution: the chain rule backwards](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $t=1+x^2$, $dt=2x\thinspace dx$.

**✅ Answer.** $\ln(1+x^2)+C$

**🔍 Does it make sense?** Derive: $\dfrac{2x}{1+x^2}$. ✓

</details>

---

<a id="b6"></a>
### B6 · Logarithm inside

![B6 Logarithm inside](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{\sin(\ln x)}xdx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $\ln x$ inside, $\dfrac1x$ outside → $t=\ln x$

**2. Which idea, and why?** $dt=\dfrac{dx}x$.

📖 **Not clear yet? Read:** [Lesson 2: Substitution: the chain rule backwards](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $t=\ln x$.

**✅ Answer.** $-\cos(\ln x)+C$

**🔍 Does it make sense?** Derive: $\sin(\ln x)\cdot\dfrac1x$. ✓

</details>

---

<a id="b7"></a>
### B7 · Sine squared

![B7 Sine squared](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Find $\int\sin^2(2x+5)dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- sine squared → half-angle formula

**2. Which idea, and why?** No direct rule for the square.

📖 **Not clear yet? Read:** [Lesson 3: Powers of sine and cosine](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\dfrac{1-\cos(4x+10)}2$.

**✅ Answer.** $\dfrac x2-\dfrac{\sin(4x+10)}8+C$

**🔍 Does it make sense?** $\dfrac12\cdot\dfrac14=\dfrac18$. ✓

</details>

---

<a id="b8"></a>
### B8 · Difference of squares

![B8 Difference of squares](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{dx}{x^2-16}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- $x^2-16$ → $\ln$ form

**2. Which idea, and why?** $\dfrac1{2a}=\dfrac18$.

📖 **Not clear yet? Read:** [Lesson 4: Quadratics: complete the square](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $a=4$.

**✅ Answer.** $\dfrac18\ln\left\lvert\dfrac{x-4}{x+4}\right\rvert+C$

**🔍 Does it make sense?** $\dfrac18\left(\dfrac1{x-4}-\dfrac1{x+4}\right)=\dfrac1{x^2-16}$. ✓

</details>

---

<a id="b9"></a>
### B9 · Inverse sine

![B9 Inverse sine](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{dx}{\sqrt{9-25x^2}}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- root of $9-25x^2$ → $\sin^{-1}$

**2. Which idea, and why?** $5x$ plays the part of $x$.

📖 **Not clear yet? Read:** [Lesson 4: Quadratics: complete the square](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $t=5x$: $\dfrac15\int\dfrac{dt}{\sqrt{9-t^2}}$.

**✅ Answer.** $\dfrac15\sin^{-1}\dfrac{5x}3+C$

**🔍 Does it make sense?** $\dfrac15\cdot\dfrac{5/3}{\sqrt{1-25x^2/9}}$. ✓

</details>

---

<a id="b10"></a>
### B10 · Split

![B10 Split](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{dx}{(x+1)(x+2)}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- two factors below → partial fractions

**2. Which idea, and why?** Difference of two simple ones.

📖 **Not clear yet? Read:** [Lesson 5: Partial fractions](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\dfrac1{x+1}-\dfrac1{x+2}$.

**✅ Answer.** $\ln\left\lvert\dfrac{x+1}{x+2}\right\rvert+C$

**🔍 Does it make sense?** $\dfrac{(x+2)-(x+1)}{\ldots}=\dfrac1{\ldots}$. ✓

</details>

---

<a id="b11"></a>
### B11 · By parts

![B11 By parts](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find $\int x\sin x\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $x$ times sine → by parts

**2. Which idea, and why?** $x$ becomes $1$.

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $u=x$, $v'=\sin x$: $-x\cos x+\int\cos x\thinspace dx$.

**✅ Answer.** $-x\cos x+\sin x+C$

**🔍 Does it make sense?** Derive: $-\cos x+x\sin x+\cos x$. ✓

</details>

---

<a id="b12"></a>
### B12 · Function and derivative

![B12 Function and derivative](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find $\int e^x(\sin x+\cos x)dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $e^x$ with $f+f'$ → $e^xf$

**2. Which idea, and why?** Product rule backwards.

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $f=\sin x$, $f'=\cos x$.

**✅ Answer.** $e^x\sin x+C$

**🔍 Does it make sense?** $(e^x\sin x)'=e^x(\sin x+\cos x)$. ✓

</details>

---

<a id="b13"></a>
### B13 · With limits

![B13 With limits](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Find $\int_0^{\pi/4}\tan x\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- tangent → $-\ln\cos x$

**2. Which idea, and why?** $\dfrac{\sin x}{\cos x}$: derivative above.

📖 **Not clear yet? Read:** [Lesson 7: With limits: the area](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\Big[-\ln\cos x\Big]_0^{\pi/4}=-\ln\dfrac1{\sqrt2}$.

**✅ Answer.** $\dfrac12\ln2$

**🔍 Does it make sense?** $\ln\sqrt2=\dfrac12\ln2$. ✓

</details>

---

<a id="b14"></a>
### B14 · New limits

![B14 New limits](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find $\int_0^1xe^{x^2}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- $x$ and $x^2$ → $t=x^2$

**2. Which idea, and why?** Limits $0$ and $1$ stay.

📖 **Not clear yet? Read:** [Lesson 7: With limits: the area](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $t=x^2$: $\dfrac12\int_0^1e^tdt$.

**✅ Answer.** $\dfrac{e-1}2$

**🔍 Does it make sense?** $\dfrac{2.718-1}2=0.86$. ✓

</details>

---

<a id="b15"></a>
### B15 · Odd and even

![B15 Odd and even](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Find $\int_{-1}^1(x^3+x^2\sin x+2)dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- $-1$ to $1$ → odd or even

**2. Which idea, and why?** Odd parts cancel.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** The first two terms are odd: $0$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $2\cdot2=4$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Fourth power

![M1 Fourth power](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find $\int\sin^4x\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- fourth power → halve twice

**2. Which idea, and why?** A square of a cosine appears again.

**3. My strategy.** Square the first formula, halve $\cos^22x$, integrate.

📖 **Not clear yet? Read:** [Lesson 3: Powers of sine and cosine](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Halve the angle twice.

**Step 1.** $\sin^4x=\dfrac{(1-\cos2x)^2}4=\dfrac{3-4\cos2x+\cos4x}8$.

**✅ Answer.** $\dfrac{3x}8-\dfrac{\sin2x}4+\dfrac{\sin4x}{32}+C$

**🔍 Does it make sense?** $x=0$: $3-4+1=0$. ✓

**🩺 Where students slip.** $\cos^22x$ left without $\frac{1+\cos4x}2$.

</details>

---

<a id="m2"></a>
### M2 · Only squares

![M2 Only squares](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{x^2}{(x^2+1)(x^2+4)}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- only $x^2$ → split with $y$

**2. Which idea, and why?** $y$ is only a helper for the algebra.

**3. My strategy.** Split, go back to $x$, table.

📖 **Not clear yet? Read:** [Lesson 5: Partial fractions](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $y=x^2$ for splitting.

**Step 1.** With $y=x^2$: $\dfrac y{(y+1)(y+4)}=\dfrac A{y+1}+\dfrac B{y+4}$.

**Step 2.** $y=-1$: $A=-\dfrac13$. $y=-4$: $B=\dfrac{-4}{-3}=\dfrac43$.

**Step 3.** Back to $x$: $-\dfrac13\int\dfrac{dx}{x^2+1}+\dfrac43\int\dfrac{dx}{x^2+4}$.

**Step 4.** $=-\dfrac13\tan^{-1}x+\dfrac43\cdot\dfrac12\tan^{-1}\dfrac x2+C$.

**✅ Answer.** $-\dfrac13\tan^{-1}x+\dfrac23\tan^{-1}\dfrac x2+C$

**🔍 Does it make sense?** $x=0$: $-\dfrac13+\dfrac43\cdot\dfrac14=0$. ✓

**🩺 Where students slip.** Integrating by $y$ as if $dy=dx$.

</details>

---

<a id="m3"></a>
### M3 · Linear over a root

![M3 Linear over a root](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{x+2}{\sqrt{x^2+5x+6}}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- linear over root of a quadratic → derivative and rest

**2. Which idea, and why?** The derivative part gives the root itself.

**3. My strategy.** Split the top, second part: complete the square.

📖 **Not clear yet? Read:** [Lesson 4: Quadratics: complete the square](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $x+2=\frac12(2x+5)-\frac12$.

**Step 1.** First part: $\sqrt{x^2+5x+6}$.

**Step 2.** Second: $\left(x+\frac52\right)^2-\frac14$.

**✅ Answer.** $\sqrt{x^2+5x+6}-\dfrac12\ln\left\lvert x+\dfrac52+\sqrt{x^2+5x+6}\right\rvert+C$

**🔍 Does it make sense?** $\dfrac12(2x+5)-\dfrac12=x+2$. ✓

**🩺 Where students slip.** Forgetting the rest $-\frac12$.

</details>

---

<a id="m4"></a>
### M4 · Hidden derivative

![M4 Hidden derivative](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Find $\int e^x\thinspace \dfrac{1+\sin x}{1+\cos x}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- $e^x$ times a fraction → search $f+f'$

**2. Which idea, and why?** Half angles split it.

**3. My strategy.** $1+\cos x=2\cos^2\dfrac x2$, then the pattern.

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Half angles.

**Step 1.** $\dfrac{1}{2\cos^2\frac x2}+\tan\dfrac x2$: that is $f'+f$ with $f=\tan\dfrac x2$.

**✅ Answer.** $e^x\tan\dfrac x2+C$

**🔍 Does it make sense?** $\left(\tan\dfrac x2\right)'=\dfrac1{2\cos^2\frac x2}$. ✓

**🩺 Where students slip.** By parts without seeing the pattern: endless.

</details>

---

<a id="m5"></a>
### M5 · Inverse first

![M5 Inverse first](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Find $\int x\tan^{-1}x\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $\tan^{-1}$ in a product → derive it

**2. Which idea, and why?** Its derivative is a simple fraction.

**3. My strategy.** By parts, divide, collect.

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $u=\tan^{-1}x$.

**Step 1.** $\dfrac{x^2}2\tan^{-1}x-\dfrac12\int\dfrac{x^2}{1+x^2}dx$.

**Step 2.** $\dfrac{x^2}{1+x^2}=1-\dfrac1{1+x^2}$.

**✅ Answer.** $\dfrac{x^2+1}2\tan^{-1}x-\dfrac x2+C$

**🔍 Does it make sense?** Derive: $x\tan^{-1}x+\dfrac12-\dfrac12$. ✓

**🩺 Where students slip.** Choosing $u=x$.

</details>

---

<a id="m6"></a>
### M6 · Twice by parts

![M6 Twice by parts](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find $\int e^{2x}\sin x\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- $e$ and sine → twice, the integral returns

**2. Which idea, and why?** Both never end, but they repeat.

**3. My strategy.** Same choice twice, solve for $I$.

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** The integral comes back.

**Step 1.** $I=\dfrac{e^{2x}\sin x}2-\dfrac12\int e^{2x}\cos x\thinspace dx$

**Step 2.** $=\dfrac{e^{2x}\sin x}2-\dfrac{e^{2x}\cos x}4-\dfrac I4$.

**✅ Answer.** $\dfrac{e^{2x}}5(2\sin x-\cos x)+C$

**🔍 Does it make sense?** $\dfrac15(4\sin x-2\cos x+2\cos x+\sin x)=\sin x$. ✓

**🩺 Where students slip.** Changing the choice of $u$ in the second step: gives $I=I$.

</details>

---

<a id="m7"></a>
### M7 · A clever factor

![M7 A clever factor](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{dx}{x(x^5+1)}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- $x$ and $x^5$ below → make $x^4$ above

**2. Which idea, and why?** Then the derivative of $x^5$ is there.

**3. My strategy.** Clever factor, substitution, split.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Multiply above and below by $x^4$.

**Step 1.** Multiply by $\dfrac{x^4}{x^4}$: $\int\dfrac{x^4dx}{x^5(x^5+1)}$.

**Step 2.** $t=x^5$, $dt=5x^4dx$: $\dfrac15\int\dfrac{dt}{t(t+1)}$.

**Step 3.** $\dfrac1{t(t+1)}=\dfrac1t-\dfrac1{t+1}$.

**Step 4.** $\dfrac15\ln\left\lvert\dfrac t{t+1}\right\rvert+C$ with $t=x^5$.

**✅ Answer.** $\dfrac15\ln\left\lvert\dfrac{x^5}{x^5+1}\right\rvert+C$

**🔍 Does it make sense?** Derive: $\dfrac15\left(\dfrac5x-\dfrac{5x^4}{x^5+1}\right)=\dfrac1{x(x^5+1)}$. ✓

**🩺 Where students slip.** Partial fractions with $x^5+1$ directly.

</details>

---

<a id="m8"></a>
### M8 · Two roots

![M8 Two roots](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{dx}{\sqrt x+\sqrt[3]x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- square and cube root → $x=t^6$

**2. Which idea, and why?** $6$ is the smallest common multiple.

**3. My strategy.** Replace all, divide, integrate, go back.

📖 **Not clear yet? Read:** [Lesson 2: Substitution: the chain rule backwards](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** $x=t^6$.

**Step 1.** $\int\dfrac{6t^5}{t^3+t^2}dt=6\int\dfrac{t^3}{t+1}dt$.

**Step 2.** $\dfrac{t^3}{t+1}=t^2-t+1-\dfrac1{t+1}$.

**✅ Answer.** $2\sqrt x-3\sqrt[3]x+6\sqrt[6]x-6\ln(1+\sqrt[6]x)+C$

**🔍 Does it make sense?** $6\cdot\dfrac{t^3}3=2t^3=2\sqrt x$. ✓

**🩺 Where students slip.** Forgetting $dx=6t^5dt$.

</details>

---

<a id="m9"></a>
### M9 · Add to itself

![M9 Add to itself](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find $\int_0^{\pi/2}\dfrac{\sqrt{\sin x}}{\sqrt{\sin x}+\sqrt{\cos x}}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- sine and cosine in the same roles → exchange and add

**2. Which idea, and why?** The sum of both fractions is $1$.

**3. My strategy.** $x\to\dfrac\pi2-x$, add, halve.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $x\to\frac\pi2-x$.

**Step 1.** $I$ with $\sin$ and $\cos$ exchanged; sum $2I=\int_0^{\pi/2}1\thinspace dx$.

**✅ Answer.** $\dfrac\pi4$

**🔍 Does it make sense?** Half of the interval. ✓

**🩺 Where students slip.** Looking for an antiderivative.

</details>

---

<a id="m10"></a>
### M10 · Get rid of x

![M10 Get rid of x](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Find $\int_0^\pi\dfrac{x\sin x}{1+\cos^2x}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- factor $x$, limits $0$ and $\pi$ → $\pi-x$

**2. Which idea, and why?** The $x$ disappears when adding.

**3. My strategy.** Exchange, add, substitution with cosine.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $x\to\pi-x$ and add.

**Step 1.** $2I=\pi\int_0^\pi\dfrac{\sin x}{1+\cos^2x}dx=\pi\Big[-\tan^{-1}\cos x\Big]_0^\pi=\pi\cdot\dfrac\pi2$.

**✅ Answer.** $\dfrac{\pi^2}4$

**🔍 Does it make sense?** $\tan^{-1}1+\tan^{-1}1=\dfrac\pi2$. ✓

**🩺 Where students slip.** Forgetting the $2$ in $2I$.

</details>

---

<a id="m11"></a>
### M11 · Absolute value

![M11 Absolute value](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Find $\int_{-5}^5|x+2|dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- bar → cut at the zero

**2. Which idea, and why?** There the line is folded up.

**3. My strategy.** Cut, two triangles.

📖 **Not clear yet? Read:** [Lesson 9: Bars, brackets and periods](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Cut at $-2$.

**Step 1.** $x+2=0$ at $x=-2$.

**Step 2.** From $-5$ to $-2$: triangle with sides $3$ and $3$: $\dfrac92$.

**Step 3.** From $-2$ to $5$: triangle $7$ and $7$: $\dfrac{49}2$.

**Step 4.** Sum: $\dfrac{58}2=29$.

**✅ Answer.** $29$

**🔍 Does it make sense?** $4.5+24.5=29$. ✓

**🩺 Where students slip.** Integrating $x+2$ over the whole interval: $20$.

</details>

---

<a id="m12"></a>
### M12 · Greatest integer

![M12 Greatest integer](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

Find $\int_0^{1.5}[x^2]dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- $[x^2]$ → where is $x^2$ whole?

**2. Which idea, and why?** There the floor jumps.

**3. My strategy.** Cuts, value × length, add.

📖 **Not clear yet? Read:** [Lesson 9: Bars, brackets and periods](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $x^2$ is a whole number at $1$ and $\sqrt2$.

**Step 1.** $0$ on $[0,1)$, $1$ on $[1,\sqrt2)$, $2$ on $[\sqrt2,1.5]$.

**Step 2.** $(\sqrt2-1)+2(1.5-\sqrt2)$.

**✅ Answer.** $2-\sqrt2$

**🔍 Does it make sense?** $2-1.414=0.586$. ✓

**🩺 Where students slip.** Cutting only at whole $x$.

</details>

---

<a id="m13"></a>
### M13 · Two moving limits

![M13 Two moving limits](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Find $\dfrac d{dx}\int_{x^2}^{x^3}\ln t\thinspace dt$ for $x\gt0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- both limits move → twice the rule

**2. Which idea, and why?** Upper plus, lower minus.

**3. My strategy.** Put in, times the derivative, simplify the logarithms.

📖 **Not clear yet? Read:** [Lesson 10: An integral with a moving limit](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Upper minus lower, each times its derivative.

**Step 1.** $3x^2\ln x^3-2x\ln x^2=9x^2\ln x-4x\ln x$.

**✅ Answer.** $(9x^2-4x)\ln x$

**🔍 Does it make sense?** $3\cdot3=9$, $2\cdot2=4$. ✓

**🩺 Where students slip.** Forgetting $3x^2$ and $2x$.

</details>

---

<a id="m14"></a>
### M14 · Sum as an integral

![M14 Sum as an integral](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Find $\lim\limits_{n\to\infty}\sum\limits_{r=1}^n\dfrac n{n^2+r^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- limit of a sum with $\dfrac rn$ → integral

**2. Which idea, and why?** $\dfrac1n$ is the width of a strip.

**3. My strategy.** Form, limits, $\tan^{-1}$.

📖 **Not clear yet? Read:** [Lesson 11: From a sum to an integral](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Divide by $n^2$.

**Step 1.** $\dfrac1n\sum\dfrac1{1+(r/n)^2}\to\int_0^1\dfrac{dx}{1+x^2}$.

**✅ Answer.** $\dfrac\pi4$

**🔍 Does it make sense?** $n=1$: $\dfrac12$; grows to $0.785$. ✓

**🩺 Where students slip.** Saying each term goes to $0$, so the sum, too.

</details>

---

<a id="m15"></a>
### M15 · Wallis

![M15 Wallis](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Find $\int_0^{\pi/2}\sin^6x\thinspace dx$ and $\int_0^{\pi/2}\cos^5x\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- $0$ to $\dfrac\pi2$, powers → Wallis

**2. Which idea, and why?** Each step takes two from the power.

**3. My strategy.** Factors down, at the end $\dfrac\pi2$ or $1$.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Even: $\frac\pi2$ at the end.

**Step 1.** $\dfrac56\cdot\dfrac34\cdot\dfrac12\cdot\dfrac\pi2$; $\dfrac45\cdot\dfrac23$.

**✅ Answer.** $\dfrac{5\pi}{32}$; $\dfrac8{15}$

**🔍 Does it make sense?** $\dfrac{15}{48}\cdot\dfrac\pi2=\dfrac{5\pi}{32}$. ✓

**🩺 Where students slip.** $\frac\pi2$ also for odd powers.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Root of the tangent

![A1 Root of the tangent](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

Find $\int\left(\sqrt{\tan x}+\sqrt{\cot x}\right)dx$ for $0\lt x\lt\frac\pi2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two roots that belong together.

**2. What do the words tell me?**

- tan and cot roots → common denominator

**3. What do I want, and what is my plan?**

- I want: Antiderivative.
- **My strategy:** Add, $t=\sin x-\cos x$, arcsine.

**4. Which idea, and why?** The top is exactly **$dt$**.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $t=\sin x-\cos x$.

**Step 1.** $\dfrac{\sin x+\cos x}{\sqrt{\sin x\cos x}}$, $\ \sin x\cos x=\dfrac{1-t^2}2$.

**Step 2.** $\int\dfrac{\sqrt2\thinspace dt}{\sqrt{1-t^2}}$.

**✅ Answer.** $\sqrt2\sin^{-1}(\sin x-\cos x)+C$

**🔍 Does it make sense?** $1-(\sin x-\cos x)^2=2\sin x\cos x$. ✓

**🩺 Where students slip.** Integrating the two roots separately: much longer.

</details>

---

<a id="a2"></a>
### A2 · Fourth power below

![A2 Fourth power below](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{x^2+1}{x^4+1}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A fourth power below is a hidden square.

**2. What do the words tell me?**

- $x^2+1$ above → divide by $x^2$

**3. What do I want, and what is my plan?**

- I want: Antiderivative.
- **My strategy:** Divide, choose $t$ so that the top fits, $\tan^{-1}$.

**4. Which idea, and why?** $x^2+\dfrac1{x^2}=t^2+2$.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Divide by $x^2$, $t=x-\frac1x$.

**Step 1.** $\int\dfrac{1+\frac1{x^2}}{\left(x-\frac1x\right)^2+2}dx=\int\dfrac{dt}{t^2+2}$.

**✅ Answer.** $\dfrac1{\sqrt2}\tan^{-1}\dfrac{x^2-1}{\sqrt2\thinspace x}+C$

**🔍 Does it make sense?** $\left(x-\dfrac1x\right)'=1+\dfrac1{x^2}$. ✓

**🩺 Where students slip.** $t=x+\frac1x$: its derivative is $1-\frac1{x^2}$.

</details>

---

<a id="a3"></a>
### A3 · Take the power out

![A3 Take the power out](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{dx}{x^2(x^4+1)^{3/4}}$, $x\gt0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A strange power becomes friendly from outside.

**2. What do the words tell me?**

- $(x^4+1)^{3/4}$ and $x^2$ → take $x^4$ out

**3. What do I want, and what is my plan?**

- I want: Antiderivative.
- **My strategy:** Out, new inside $1+x^{-4}$, power rule.

**4. Which idea, and why?** $x^2\cdot x^3=x^5$: just what $dt$ needs.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Take $x^4$ out of the bracket.

**Step 1.** $\int\dfrac{dx}{x^5(1+x^{-4})^{3/4}}$, $t=1+x^{-4}$, $dt=-4x^{-5}dx$.

**Step 2.** $-\dfrac14\int t^{-3/4}dt$.

**✅ Answer.** $-\left(1+\dfrac1{x^4}\right)^{1/4}+C$

**🔍 Does it make sense?** $-\dfrac14\cdot4=-1$. ✓

**🩺 Where students slip.** $t=x^4+1$: no $x^3$ stands there.

</details>

---

<a id="a4"></a>
### A4 · Two shifted sines

![A4 Two shifted sines](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

Find $\int\dfrac{dx}{\sin(x-a)\sin(x-b)}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** The difference of two shifts is constant.

**2. What do the words tell me?**

- $x-a$ and $x-b$ → use $a-b$

**3. What do I want, and what is my plan?**

- I want: Antiderivative.
- **My strategy:** Insert the constant, addition formula, two cotangents.

**4. Which idea, and why?** $x$ **drops out** of the difference.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Multiply by $\frac{\sin(a-b)}{\sin(a-b)}$ and write $a-b=(x-b)-(x-a)$.

**Step 1.** $\dfrac1{\sin(a-b)}\int\left[\cot(x-a)-\cot(x-b)\right]dx$.

**✅ Answer.** $\dfrac1{\sin(a-b)}\ln\left\lvert\dfrac{\sin(x-a)}{\sin(x-b)}\right\rvert+C$

**🔍 Does it make sense?** $\sin(A-B)=\sin A\cos B-\cos A\sin B$. ✓

**🩺 Where students slip.** Product into a sum: leads to a long way.

</details>

---

<a id="a5"></a>
### A5 · Logarithm of the sine

![A5 Logarithm of the sine](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\int_0^{\pi/2}\ln\sin x\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A logarithm runs to minus infinity, but the area is finite.

**2. What do the words tell me?**

- $0$ to $\dfrac\pi2$ → exchange sine and cosine

**3. What do I want, and what is my plan?**

- I want: Value.
- **My strategy:** Add, double angle, find $I$ again.

**4. Which idea, and why?** $\sin2x$ runs over **two** equal halves.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $x\to\frac\pi2-x$, add, use $\sin2x$.

**Step 1.** $2I=\int_0^{\pi/2}\ln\dfrac{\sin2x}2dx$.

**Step 2.** $\int_0^{\pi/2}\ln\sin2x\thinspace dx=I$ (put $u=2x$, symmetry at $\frac\pi2$).

**✅ Answer.** $-\dfrac\pi2\ln2$

**🔍 Does it make sense?** $2I=I-\dfrac\pi2\ln2$. ✓

**🩺 Where students slip.** Being afraid of $\ln0$: the area is finite.

</details>

---

<a id="a6"></a>
### A6 · Tangent substitution

![A6 Tangent substitution](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\int_0^1\dfrac{\ln(1+x)}{1+x^2}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A substitution makes a mirror.

**2. What do the words tell me?**

- $1+x^2$ below → $x=\tan\theta$

**3. What do I want, and what is my plan?**

- I want: Value.
- **My strategy:** Angle, mirror, add the logarithms.

**4. Which idea, and why?** The product of both insides is **$2$**.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $x=\tan\theta$, then $\theta\to\frac\pi4-\theta$.

**Step 1.** $1+\tan\left(\frac\pi4-\theta\right)=\dfrac2{1+\tan\theta}$.

**Step 2.** $2I=\int_0^{\pi/4}\ln2\thinspace d\theta$.

**✅ Answer.** $\dfrac\pi8\ln2$

**🔍 Does it make sense?** $\dfrac12\cdot\dfrac\pi4=\dfrac\pi8$. ✓

**🩺 Where students slip.** By parts: it never ends.

</details>

---

<a id="a7"></a>
### A7 · A hundred arches

![A7 A hundred arches](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\int_0^{100\pi}\sqrt{1-\cos2x}\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** One hundred equal hills in a row.

**2. What do the words tell me?**

- root of a square → bar

**3. What do I want, and what is my plan?**

- I want: Value.
- **My strategy:** Simplify, period, one arch × $100$.

**4. Which idea, and why?** A root is **never negative**.

📖 **Not clear yet? Read:** [Lesson 9: Bars, brackets and periods](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $\sqrt2\thinspace |\sin x|$ has the period $\pi$.

**Step 1.** $1-\cos2x=2\sin^2x$: root: $\sqrt2\thinspace \lvert\sin x\rvert$.

**Step 2.** Period $\pi$: $100$ equal arches.

**Step 3.** One arch: $\int_0^\pi\sin x\thinspace dx=2$.

**Step 4.** $100\cdot\sqrt2\cdot2=200\sqrt2$.

**✅ Answer.** $200\sqrt2$

**🔍 Does it make sense?** $200\cdot1.414=283$. ✓

**🩺 Where students slip.** Leaving out the bars: $0$.

</details>

---

<a id="a8"></a>
### A8 · Exponential below

![A8 Exponential below](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\int_{-\pi/2}^{\pi/2}\dfrac{\sin^2x}{1+2^x}dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A lopsided factor is balanced by its mirror.

**2. What do the words tell me?**

- $1+2^x$ below, $-a$ to $a$ → $x\to-x$

**3. What do I want, and what is my plan?**

- I want: Value.
- **My strategy:** Mirror, add: the fraction becomes $1$.

**4. Which idea, and why?** $\dfrac1{1+u}+\dfrac u{1+u}=1$.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** $x\to-x$: $\frac1{1+2^{-x}}=\frac{2^x}{1+2^x}$.

**Step 1.** $2I=\int_{-\pi/2}^{\pi/2}\sin^2x\thinspace dx=\dfrac\pi2$.

**✅ Answer.** $\dfrac\pi4$

**🔍 Does it make sense?** $\int\sin^2$ over $\pi$: $\dfrac\pi2$. ✓

**🩺 Where students slip.** Calling the function odd or even: it is neither.

</details>

---

<a id="a9"></a>
### A9 · Unknown function

![A9 Unknown function](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f$ is continuous and $\int_0^xf(t)dt=x+\int_x^1t\thinspace f(t)dt$. Find $f(1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** An unknown function is hidden in two integrals.

**2. What do the words tell me?**

- $x$ in the limits → derive

**3. What do I want, and what is my plan?**

- I want: $f(1)$.
- **My strategy:** Derive, solve for $f$, put in.

**4. Which idea, and why?** Deriving **removes** both integrals.

📖 **Not clear yet? Read:** [Lesson 10: An integral with a moving limit](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Differentiate.

**Step 1.** Derive both sides: left $f(x)$; right $1-xf(x)$ (lower limit: minus).

**Step 2.** $f(x)(1+x)=1$: $f(x)=\dfrac1{1+x}$.

**Step 3.** $f(1)=\dfrac12$.

**✅ Answer.** $\dfrac12$

**🔍 Does it make sense?** $\dfrac12+1\cdot\dfrac12=1$. ✓

**🩺 Where students slip.** Forgetting the minus sign of the lower limit.

</details>

---

<a id="a10"></a>
### A10 · Limit with an integral

![A10 Limit with an integral](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\lim\limits_{x\to0^+}\dfrac1{x^3}\int_0^{x^2}\sin\sqrt t\thinspace dt$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** An area shrinks as fast as a power.

**2. What do the words tell me?**

- integral over $x^3$ → $\dfrac00$

**3. What do I want, and what is my plan?**

- I want: Limit.
- **My strategy:** Derive above (with the inner factor) and below.

**4. Which idea, and why?** The limit $x^2$ brings its own **derivative**.

📖 **Not clear yet? Read:** [Lesson 10: An integral with a moving limit](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $\frac00$: L'Hôpital.

**Step 1.** For $x\to0$ both are $0$: L'Hôpital.

**Step 2.** Above: $\sin\sqrt{x^2}\cdot2x=2x\sin x$ ($x\gt0$). Below: $3x^2$.

**Step 3.** $\dfrac{2x\sin x}{3x^2}=\dfrac23\cdot\dfrac{\sin x}x\to\dfrac23$.

**✅ Answer.** $\dfrac23$

**🔍 Does it make sense?** Small $t$: $\sin\sqrt t\approx\sqrt t$: $\dfrac23(x^2)^{3/2}=\dfrac23x^3$. ✓

**🩺 Where students slip.** Forgetting the factor $2x$.

</details>

---

<a id="a11"></a>
### A11 · Limit of a product

![A11 Limit of a product](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\lim\limits_{n\to\infty}\dfrac1n\left[(n+1)(n+2)\cdots(2n)\right]^{1/n}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

A product with an $n$-th root: what does a logarithm make of it?

📖 **Not clear yet? Read:** [Lesson 11: From a sum to an integral](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** $\ln$, sum, integral, back with $e$.

> **Key idea.** Take $\ln$.

**Step 1.** $\ln L=\lim\dfrac1n\sum\ln\left(1+\dfrac rn\right)=\int_0^1\ln(1+x)dx=2\ln2-1$.

**✅ Answer.** $\dfrac4e$

**🔍 Does it make sense?** $e^{2\ln2-1}=\dfrac4e=1.47$. ✓

**🩺 Where students slip.** Giving $2\ln2-1$ as the answer.

</details>

---

<a id="a12"></a>
### A12 · Without a formula

![A12 Without a formula](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $I=\int_0^1e^{-x^2}dx$. (A) $I\lt1$ (B) $I\gt\dfrac1e$ (C) $I\gt\dfrac23$ (D) $I\gt\dfrac\pi4$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Which easy functions lie above and below $e^{-x^2}$ on $[0,1]$?

📖 **Not clear yet? Read:** [Lesson 13: Without a formula: estimate, turn, go to infinity](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Test each statement with one estimate.

> **Key idea.** Compare $e^{-x^2}$ with simple functions.

**Step 1.** $e^{-1}\le e^{-x^2}\le1$: A, B. $e^{-x^2}\ge1-x^2$: C.

**Step 2.** $e^{x^2}\ge1+x^2$ gives $e^{-x^2}\le\dfrac1{1+x^2}$: $I\lt\dfrac\pi4$.

**✅ Answer.** **A, B, C**

**🔍 Does it make sense?** True value $0.747$; $\dfrac\pi4=0.785$. ✓

**🩺 Where students slip.** Trying to integrate $e^{-x^2}$.

</details>

---

<a id="a13"></a>
### A13 · Inverse function

![A13 Inverse function](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=x^3+x$ has the inverse $g$. Find $\int_0^2g(y)dy$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Draw the curve in a rectangle. Where is the area of the inverse function?

📖 **Not clear yet? Read:** [Lesson 13: Without a formula: estimate, turn, go to infinity](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Rectangle minus the area under $f$.

> **Key idea.** $f(1)=2$.

**Step 1.** $f(0)=0$, $f(1)=2$: the rectangle $1\times2$ is cut by the curve into two areas.

**Step 2.** Under $f$: $\int_0^1(x^3+x)dx=\dfrac14+\dfrac12=\dfrac34$.

**Step 3.** The other part is the integral of $g$: $2-\dfrac34=\dfrac54$.

**✅ Answer.** $\dfrac54$

**🔍 Does it make sense?** $\dfrac34+\dfrac54=2$. ✓

**🩺 Where students slip.** Solving $x^3+x=y$ for $x$.

</details>

---

<a id="a14"></a>
### A14 · Powers of the tangent

![A14 Powers of the tangent](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $I_n=\int_0^{\pi/4}\tan^nx\thinspace dx$. (A) $I_3+I_5=\dfrac14$ (B) $I_4=\dfrac\pi4-\dfrac23$ (C) $I_n$ falls with $n$ (D) $I_{10}\gt\dfrac1{18}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Add $I_n$ and $I_{n+2}$ and take out the common factor.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Rule, then each statement; for (D) use that $I_n$ falls.

> **Key idea.** $I_n+I_{n+2}=\frac1{n+1}$.

**Step 1.** B: $I_2=1-\dfrac\pi4$, $I_4=\dfrac13-I_2$.

**Step 2.** D: $2I_{10}\lt I_{10}+I_8=\dfrac19$, so $I_{10}\lt\dfrac1{18}$.

**✅ Answer.** **A, B, C**

**🔍 Does it make sense?** $I_0=\dfrac\pi4$, $I_0+I_2=1$. ✓

**🩺 Where students slip.** In D taking the wrong direction of the estimate.

</details>

---

<a id="a15"></a>
### A15 · Pi and a fraction

![A15 Pi and a fraction](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\int_0^1\dfrac{x^4(1-x)^4}{1+x^2}dx$. What does it say about $\pi$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

The top has a higher degree. What is the first step?

📖 **Not clear yet? Read:** [Lesson 13: Without a formula: estimate, turn, go to infinity](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Multiply out, divide, integrate; then think of the sign.

> **Key idea.** Divide.

**Step 1.** $x^6-4x^5+5x^4-4x^2+4-\dfrac4{1+x^2}$.

**Step 2.** $\dfrac17-\dfrac23+1-\dfrac43+4-\pi$.

**✅ Answer.** $\dfrac{22}7-\pi$; since the function is positive, $\pi\lt\dfrac{22}7$

**🔍 Does it make sense?** $\dfrac17-\dfrac23+1-\dfrac43+4=\dfrac{22}7$. ✓

**🩺 Where students slip.** Thinking $\pi=\frac{22}7$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
