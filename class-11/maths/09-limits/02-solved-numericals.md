# Limits and Derivatives — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** angles are in radians. $[x]$ is the greatest integer $\le x$, $\lbrace x\rbrace$ the fractional part where the question says so. $\ln$ is the logarithm to the base $e$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Just put it in · [B2](#b2) Factorise · [B3](#b3) Conjugate · [B4](#b4) Left and right · [B5](#b5) Standard sine · [B6](#b6) Sine over sine · [B7](#b7) Power form · [B8](#b8) Infinity · [B9](#b9) Exponential · [B10](#b10) Logarithm · [B11](#b11) A limit without the value · [B12](#b12) First principle · [B13](#b13) Differentiate a polynomial · [B14](#b14) Tangent · [B15](#b15) Zero times bounded

**🟡 Medium** — [M1](#m1) One minus cosine · [M2](#m2) Tangent minus sine · [M3](#m3) Move to zero · [M4](#m4) Degrees · [M5](#m5) Difference of roots at infinity · [M6](#m6) One to the infinity · [M7](#m7) Fraction to the power · [M8](#m8) Find the constants · [M9](#m9) Piecewise function · [M10](#m10) Greatest integer · [M11](#m11) Exponentials with different bases · [M12](#m12) Product rule · [M13](#m13) Derivative of sine · [M14](#m14) Limit as a derivative · [M15](#m15) Sum in the numerator

**🔴 Advanced** — [A1](#a1) Cosine of a cosine · [A2](#a2) Series needed · [A3](#a3) Three constants · [A4](#a4) Statements about one-sided limits · [A5](#a5) Mean of powers · [A6](#a6) Factorial ratio · [A7](#a7) Matching: forms · [A8](#a8) Triangle in a circle · [A9](#a9) Hidden derivative · [A10](#a10) Fractional part · [A11](#a11) Product of cosines · [A12](#a12) Root at infinity with a sign · [A13](#a13) Function from its limit · [A14](#a14) Squeeze with the greatest integer · [A15](#a15) Speed at one moment

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Just put it in

![B1 Just put it in](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 2}(x^2+3x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- polynomial → put it in

**2. Which idea, and why?** The curve has no gaps or jumps.

📖 **Not clear yet? Read:** [Lesson 1: Coming close without arriving](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** A polynomial has no gaps: put $x=2$.

**✅ Answer.** $10$

**🔍 Does it make sense?** $x=2.01$: $10.07$. ✓

</details>

---

<a id="b2"></a>
### B2 · Factorise

![B2 Factorise](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 3}\dfrac{x^2-9}{x-3}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- $\dfrac00$ → a common factor $x-3$

**2. Which idea, and why?** Away from $3$ one may cancel.

📖 **Not clear yet? Read:** [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $\frac00$: take out $x-3$.

**Step 2.** $\displaystyle\lim_{x\to 3}(x+3)$.

**✅ Answer.** $6$

**🔍 Does it make sense?** $x=3.1$: $\dfrac{0.61}{0.1}=6.1$. ✓

**🩺 Where students slip.** $\dfrac00=0$ or $1$.

</details>

---

<a id="b3"></a>
### B3 · Conjugate

![B3 Conjugate](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{\sqrt{1+x}-1}x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- root minus number, $\dfrac00$ → conjugate

**2. Which idea, and why?** $(\sqrt{1+x}-1)(\sqrt{1+x}+1)=x$.

📖 **Not clear yet? Read:** [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** Multiply top and bottom by $\sqrt{1+x}+1$.

**Step 2.** $\dfrac x{x(\sqrt{1+x}+1)}=\dfrac1{\sqrt{1+x}+1}$.

**✅ Answer.** $\dfrac12$

**🔍 Does it make sense?** $x=0.1$: $\dfrac{0.0488}{0.1}=0.49$. ✓

</details>

---

<a id="b4"></a>
### B4 · Left and right

![B4 Left and right](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\dfrac{|x|}x$. Find the left and the right limit at $0$. Does the limit exist?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- $|x|$ → two cases

**2. Which idea, and why?** The rule changes at $0$.

📖 **Not clear yet? Read:** [Lesson 2: From the left, from the right](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $x>0$: $f=1$. $x<0$: $f=-1$.

**✅ Answer.** $-1$ and $1$: no limit

**🔍 Does it make sense?** $f(0.01)=1$, $f(-0.01)=-1$. ✓

</details>

---

<a id="b5"></a>
### B5 · Standard sine

![B5 Standard sine](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{\sin5x}x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- $\sin5x$, $x\to0$ → $\dfrac{\sin u}u$ with $u=5x$

**2. Which idea, and why?** Top and bottom must have the same $u$.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $5\cdot\dfrac{\sin5x}{5x}$.

**✅ Answer.** $5$

**🔍 Does it make sense?** $x=0.1$: $\dfrac{0.479}{0.1}=4.8$. ✓

**🩺 Where students slip.** Answering $1$.

</details>

---

<a id="b6"></a>
### B6 · Sine over sine

![B6 Sine over sine](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{\sin3x}{\sin7x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- sine over sine → both $\approx$ their angles

**2. Which idea, and why?** $\dfrac{3x}{7x}$.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Divide top and bottom by $x$: $\dfrac37$.

**✅ Answer.** $\dfrac37$

**🔍 Does it make sense?** $x=0.1$: $\dfrac{0.296}{0.644}=0.46$; smaller $x$: $0.43$. ✓

</details>

---

<a id="b7"></a>
### B7 · Power form

![B7 Power form](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 2}\dfrac{x^5-32}{x-2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- $x^5-2^5$ over $x-2$ → power form

**2. Which idea, and why?** It is the slope of $x^5$ at $2$.

📖 **Not clear yet? Read:** [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\displaystyle\lim_{x\to a}\dfrac{x^n-a^n}{x-a}=na^{n-1}$: $5\cdot2^4$.

**✅ Answer.** $80$

**🔍 Does it make sense?** $x=2.01$: $80.8$. ✓

</details>

---

<a id="b8"></a>
### B8 · Infinity

![B8 Infinity](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to \infty}\dfrac{3x^2+5x}{2x^2-7}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- $x\to\infty$, equal degrees → divide by $x^2$

**2. Which idea, and why?** All smaller terms vanish.

📖 **Not clear yet? Read:** [Lesson 6: Far, far away](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Divide by $x^2$: $\dfrac{3+\frac5x}{2-\frac7{x^2}}$.

**✅ Answer.** $\dfrac32$

**🔍 Does it make sense?** $x=100$: $\dfrac{30500}{19993}=1.53$. ✓

</details>

---

<a id="b9"></a>
### B9 · Exponential

![B9 Exponential](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{e^{4x}-1}x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $e^{4x}-1$ → standard limit with $u=4x$

**2. Which idea, and why?** $\dfrac{e^u-1}u\to1$.

📖 **Not clear yet? Read:** [Lesson 5: Growth and its number e](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $4\cdot\dfrac{e^{4x}-1}{4x}$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $x=0.01$: $4.08$. ✓

</details>

---

<a id="b10"></a>
### B10 · Logarithm

![B10 Logarithm](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{\ln(1+3x)}{2x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- $\ln(1+3x)$ → standard limit with $u=3x$

**2. Which idea, and why?** $\dfrac{\ln(1+u)}u\to1$.

📖 **Not clear yet? Read:** [Lesson 5: Growth and its number e](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\dfrac32\cdot\dfrac{\ln(1+3x)}{3x}$.

**✅ Answer.** $\dfrac32$

**🔍 Does it make sense?** $x=0.01$: $\dfrac{0.02956}{0.02}=1.48$. ✓

</details>

---

<a id="b11"></a>
### B11 · A limit without the value

![B11 A limit without the value](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x+1$ for $x\ne2$ and $f(2)=7$. Find $\displaystyle\lim_{x\to 2}f(x)$ and $f(2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "for $x\ne2$" → limit and value are two things

**2. Which idea, and why?** One never arrives at $2$.

📖 **Not clear yet? Read:** [Lesson 1: Coming close without arriving](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** The limit looks only at the neighbours of $2$.

**✅ Answer.** $3$ and $7$

**🔍 Does it make sense?** $f(1.99)=2.99$, $f(2.01)=3.01$. ✓

</details>

---

<a id="b12"></a>
### B12 · First principle

![B12 First principle](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find the derivative of $f(x)=x^2$ at $x=3$ from the definition.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "from the definition" → $\dfrac{f(3+h)-f(3)}h$

**2. Which idea, and why?** Slope of a shorter and shorter chord.

📖 **Not clear yet? Read:** [Lesson 8: The slope at one point](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\dfrac{(3+h)^2-9}h=6+h$.

**Step 2.** $h\to0$.

**✅ Answer.** $6$

**🔍 Does it make sense?** $2x=6$. ✓

**🩺 Where students slip.** Putting $h=0$ before cancelling.

</details>

---

<a id="b13"></a>
### B13 · Differentiate a polynomial

![B13 Differentiate a polynomial](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Differentiate $4x^3-5x^2+7x-2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "differentiate", powers → $nx^{n-1}$

**2. Which idea, and why?** Term by term.

📖 **Not clear yet? Read:** [Lesson 9: Rules, so that you need no limit](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $(x^n)'=nx^{n-1}$, constants vanish.

**✅ Answer.** $12x^2-10x+7$

**🔍 Does it make sense?** Degree $3$ becomes $2$. ✓

</details>

---

<a id="b14"></a>
### B14 · Tangent

![B14 Tangent](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find the slope of $y=x^3$ at $x=2$ and the tangent there.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "slope", "tangent" → derivative, then point and slope

**2. Which idea, and why?** The tangent has the slope of the curve.

📖 **Not clear yet? Read:** [Lesson 10: Reading the slope: tangent, speed, summit](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $y'=3x^2=12$, point $(2,8)$.

**Step 2.** $y-8=12(x-2)$.

**✅ Answer.** $12$; $y=12x-16$

**🔍 Does it make sense?** $12\cdot2-16=8$. ✓

</details>

---

<a id="b15"></a>
### B15 · Zero times bounded

![B15 Zero times bounded](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}x\sin\dfrac1x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- $\sin\dfrac1x$ has no limit, but $|\sin|\le1$ → squeeze

**2. Which idea, and why?** A bounded thing times $0$.

📖 **Not clear yet? Read:** [Lesson 7: Caught in the middle](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $-|x|\le x\sin\dfrac1x\le|x|$: squeezed between two things that go to $0$.

**✅ Answer.** $0$

**🔍 Does it make sense?** $x=0.01$: at most $0.01$. ✓

**🩺 Where students slip.** $\dfrac{\sin u}u\to1$: here $u=\dfrac1x\to\infty$.

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · One minus cosine

![M1 One minus cosine](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{1-\cos4x}{x^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- $1-\cos$ over $x^2$ → half angle

**2. Which idea, and why?** $1-\cos u\approx\dfrac{u^2}2$.

**3. My strategy.** Turn it into $\sin^2$, match the angles.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** $1-\cos\theta=2\sin^2\dfrac\theta2$.

**Step 1.** $\dfrac{2\sin^22x}{x^2}=2\cdot4\cdot\left(\dfrac{\sin2x}{2x}\right)^2$.

**✅ Answer.** $8$

**🔍 Does it make sense?** $\dfrac{(4x)^2}2=8x^2$. ✓

**🩺 Where students slip.** Taking $1-\cos4x\approx4x$. It goes like $x^2$.

</details>

---

<a id="m2"></a>
### M2 · Tangent minus sine

![M2 Tangent minus sine](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{\tan x-\sin x}{x^3}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- difference over $x^3$ → factor first

**2. Which idea, and why?** Each alone is $\approx x$, the difference is much smaller.

**3. My strategy.** Take out $\tan x$, two known limits.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Do not replace $\tan x$ and $\sin x$ by $x$: the difference would be $0$. Take out a factor.

**Step 1.** $\tan x-\sin x=\tan x(1-\cos x)$.

**Step 2.** $\dfrac{\tan x}x\cdot\dfrac{1-\cos x}{x^2}\to1\cdot\dfrac12$.

**✅ Answer.** $\dfrac12$

**🔍 Does it make sense?** $x=0.1$: $\dfrac{0.100335-0.099833}{0.001}=0.50$. ✓

**🩺 Where students slip.** Writing $\dfrac{x-x}{x^3}=0$.

</details>

---

<a id="m3"></a>
### M3 · Move to zero

![M3 Move to zero](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to \frac\pi2}\dfrac{\cos x}{\frac\pi2-x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- $x\to\dfrac\pi2$ → new variable that goes to $0$

**2. Which idea, and why?** Standard limits live at $0$.

**3. My strategy.** $h=\dfrac\pi2-x$, allied angle.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Put $h=\dfrac\pi2-x$, then $h\to0$.

**Step 1.** $\cos\left(\dfrac\pi2-h\right)=\sin h$.

**Step 2.** $\dfrac{\sin h}h$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $x=1.47$: $\dfrac{0.1006}{0.1008}=1.0$. ✓

**🩺 Where students slip.** Using $\frac{\sin x}x\to1$ for $x\to\frac\pi2$.

</details>

---

<a id="m4"></a>
### M4 · Degrees

![M4 Degrees](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{\sin x^\circ}x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- $x^\circ$ → into radians

**2. Which idea, and why?** $\dfrac{\sin u}u\to1$ holds only there.

**3. My strategy.** Replace, match.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** The standard limit needs radians.

**Step 1.** $x^\circ=\dfrac{\pi x}{180}$.

**✅ Answer.** $\dfrac\pi{180}$

**🔍 Does it make sense?** $\sin1°=0.01745=\dfrac\pi{180}$. ✓

**🩺 Where students slip.** Answering $1$.

</details>

---

<a id="m5"></a>
### M5 · Difference of roots at infinity

![M5 Difference of roots at infinity](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to \infty}\left(\sqrt{x^2+6x}-x\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $\infty-\infty$ with a root → conjugate

**2. Which idea, and why?** Both grow, only the difference matters.

**3. My strategy.** Conjugate, divide by $x$.

📖 **Not clear yet? Read:** [Lesson 6: Far, far away](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $\infty-\infty$: use the conjugate.

**Step 1.** $\dfrac{6x}{\sqrt{x^2+6x}+x}=\dfrac6{\sqrt{1+\frac6x}+1}$.

**✅ Answer.** $3$

**🔍 Does it make sense?** $x=100$: $\sqrt{10600}-100=2.96$. ✓

**🩺 Where students slip.** Saying $\infty-\infty=0$.

</details>

---

<a id="m6"></a>
### M6 · One to the infinity

![M6 One to the infinity](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}(1+3x)^{2/x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- base $\to1$, exponent $\to\infty$ → $e^{\lim(f-1)g}$

**2. Which idea, and why?** $(1+u)^{1/u}\to e$.

**3. My strategy.** $(f-1)$ times exponent.

📖 **Not clear yet? Read:** [Lesson 11: One to the infinity](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Form $1^\infty$: the limit is $e^{\lim(f-1)g}$.

**Step 1.** $(f-1)g=3x\cdot\dfrac2x=6$.

**✅ Answer.** $e^6$

**🔍 Does it make sense?** $x=0.001$: $1.003^{2000}=399$; $e^6=403$. ✓

**🩺 Where students slip.** Answering $1$, because $1$ to any power is $1$.

</details>

---

<a id="m7"></a>
### M7 · Fraction to the power

![M7 Fraction to the power](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to \infty}\left(\dfrac{x+3}{x-1}\right)^{x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- fraction $\to1$, exponent $x$ → $1^\infty$

**2. Which idea, and why?** The small surplus $\dfrac4{x-1}$ is multiplied $x$ times.

**3. My strategy.** $f-1$, times $x$, limit.

📖 **Not clear yet? Read:** [Lesson 11: One to the infinity](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $1^\infty$ again.

**Step 1.** $f-1=\dfrac4{x-1}$, times $x$: $\to4$.

**✅ Answer.** $e^4$

**🔍 Does it make sense?** $x=1000$: $\approx54.6$; $e^4=54.6$. ✓

**🩺 Where students slip.** Taking $e^3$.

</details>

---

<a id="m8"></a>
### M8 · Find the constants

![M8 Find the constants](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

$\displaystyle\lim_{x\to 2}\dfrac{x^2+ax+b}{x-2}=7$. Find $a$ and $b$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- finite limit, denominator $\to0$ → numerator $\to0$

**2. Which idea, and why?** Otherwise it would grow without bound.

**3. My strategy.** Factor $x-2$, the rest must be $7$ at $2$.

📖 **Not clear yet? Read:** [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** The denominator goes to $0$. If the limit is finite, the numerator must go to $0$ too.

**Step 1.** $x^2+ax+b=(x-2)(x+k)$ with $2+k=7$.

**Step 2.** $k=5$: $x^2+3x-10$.

**✅ Answer.** $a=3$, $b=-10$

**🔍 Does it make sense?** $4+6-10=0$; $x+5\to7$. ✓

**🩺 Where students slip.** Forgetting the first condition $4+2a+b=0$.

</details>

---

<a id="m9"></a>
### M9 · Piecewise function

![M9 Piecewise function](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

$f(x)=2x+3$ for $x\le0$ and $f(x)=3(x+1)$ for $x>0$. Find the limits at $0$ and at $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- two rules, border at $0$ → two sides there

**2. Which idea, and why?** Near $1$ only one rule is valid.

**3. My strategy.** Border: left and right. Elsewhere: put in.

📖 **Not clear yet? Read:** [Lesson 2: From the left, from the right](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** At $0$ use both rules, at $1$ only the second one.

**Step 1.** At $0$: left $3$, right $3$.

**Step 2.** At $1$: $3\cdot2$.

**✅ Answer.** $3$ and $6$

**🔍 Does it make sense?** $2\cdot0+3=3$, $3\cdot1=3$. ✓

**🩺 Where students slip.** Using both rules at $x=1$.

</details>

---

<a id="m10"></a>
### M10 · Greatest integer

![M10 Greatest integer](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 2^-}[x]$, $\displaystyle\lim_{x\to 2^+}[x]$ and $\displaystyle\lim_{x\to 2}\left([x]+[-x]\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- $[x]$ at a whole number → jump

**2. Which idea, and why?** Near $2$ the numbers are not whole.

**3. My strategy.** Test $1.99$ and $2.01$.

📖 **Not clear yet? Read:** [Lesson 2: From the left, from the right](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** For a non-integer $x$: $[x]+[-x]=-1$.

**Step 1.** Left of $2$: $1$. Right: $2$.

**Step 2.** Near $2$ (not at $2$) $x$ is no integer: $-1$ on both sides.

**✅ Answer.** $1$, $2$, $-1$

**🔍 Does it make sense?** $[1.99]+[-1.99]=1-2=-1$; $2-3=-1$. ✓

**🩺 Where students slip.** Saying that the last limit does not exist, because the single ones do not.

</details>

---

<a id="m11"></a>
### M11 · Exponentials with different bases

![M11 Exponentials with different bases](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to 0}\dfrac{3^x-2^x}{x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- two bases → make two standard forms

**2. Which idea, and why?** $3^x-2^x=(3^x-1)-(2^x-1)$.

**3. My strategy.** Split, $\ln a$ twice.

📖 **Not clear yet? Read:** [Lesson 5: Growth and its number e](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Subtract and add $1$.

**Step 1.** $\dfrac{3^x-1}x-\dfrac{2^x-1}x\to\ln3-\ln2$.

**✅ Answer.** $\ln\dfrac32$

**🔍 Does it make sense?** $x=0.01$: $0.408$; $\ln1.5=0.405$. ✓

**🩺 Where students slip.** Writing $\ln(3-2)=0$.

</details>

---

<a id="m12"></a>
### M12 · Product rule

![M12 Product rule](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

Differentiate $x^2\sin x$ and $\dfrac{x}{1+x^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- product; quotient → the two rules

**2. Which idea, and why?** Both factors change.

**3. My strategy.** Name $u$ and $v$, put in, simplify.

📖 **Not clear yet? Read:** [Lesson 9: Rules, so that you need no limit](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $(uv)'=u'v+uv'$, $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.

**Step 1.** $2x\sin x+x^2\cos x$.

**Step 2.** $\dfrac{(1+x^2)-x\cdot2x}{(1+x^2)^2}$.

**✅ Answer.** $2x\sin x+x^2\cos x$; $\dfrac{1-x^2}{(1+x^2)^2}$

**🔍 Does it make sense?** Second at $x=0$: $1$: near $0$ it is like $x$. ✓

**🩺 Where students slip.** Differentiating numerator and denominator separately.

</details>

---

<a id="m13"></a>
### M13 · Derivative of sine

![M13 Derivative of sine](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Find the derivative of $\sin x$ from the definition.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "from the definition" → difference of two sines

**2. Which idea, and why?** Difference into product makes $\dfrac{\sin u}u$ appear.

**3. My strategy.** Product form, split, limit.

📖 **Not clear yet? Read:** [Lesson 8: The slope at one point](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $\sin(x+h)-\sin x=2\cos\left(x+\dfrac h2\right)\sin\dfrac h2$.

**Step 1.** Divide by $h$: $\cos\left(x+\dfrac h2\right)\cdot\dfrac{\sin\frac h2}{\frac h2}$.

**Step 2.** $h\to0$.

**✅ Answer.** $\cos x$

**🔍 Does it make sense?** At $x=0$: $\cos0=1$. ✓

**🩺 Where students slip.** Using the result ($\sin'=\cos$) inside the proof.

</details>

---

<a id="m14"></a>
### M14 · Limit as a derivative

![M14 Limit as a derivative](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

$f(2)=5$, $f'(2)=3$. Find $\displaystyle\lim_{x\to 2}\dfrac{xf(2)-2f(x)}{x-2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $f'(2)$ given → build a difference quotient

**2. Which idea, and why?** $\dfrac{f(x)-f(2)}{x-2}\to f'(2)$.

**3. My strategy.** Add and subtract $2f(2)$.

📖 **Not clear yet? Read:** [Lesson 8: The slope at one point](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Add and subtract $2f(2)$ in the numerator.

**Step 1.** $\dfrac{(x-2)f(2)-2(f(x)-f(2))}{x-2}=f(2)-2\cdot\dfrac{f(x)-f(2)}{x-2}$.

**✅ Answer.** $5-6=-1$

**🔍 Does it make sense?** $f=3x-1$: $\dfrac{5x-6x+2}{x-2}=-1$. ✓

**🩺 Where students slip.** Putting $x=2$ and writing $\frac00=0$.

</details>

---

<a id="m15"></a>
### M15 · Sum in the numerator

![M15 Sum in the numerator](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{n\to\infty}\dfrac{1^2+2^2+\dots+n^2}{n^3}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- sum of $n$ terms → formula first

**2. Which idea, and why?** Many small terms can add up.

**3. My strategy.** $\sum k^2$, divide by $n^3$.

📖 **Not clear yet? Read:** [Lesson 14: Endless sums, and which tool?](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** The number of terms grows. First write the sum as one formula.

**Step 1.** $\dfrac{n(n+1)(2n+1)}{6n^3}=\dfrac{\left(1+\frac1n\right)\left(2+\frac1n\right)}6$.

**✅ Answer.** $\dfrac13$

**🔍 Does it make sense?** $n=10$: $0.385$; $n=100$: $0.338$. ✓

**🩺 Where students slip.** Taking the limit of each term ($0$) and adding zeros.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Cosine of a cosine

![A1 Cosine of a cosine](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{x\to 0}\dfrac{1-\cos(1-\cos2x)}{x^4}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A cosine sits inside a cosine. Both are close to $1$.

**2. What do the words tell me?**

- $1-\cos(\dots)$ → $\dfrac{u^2}2$, twice

**3. What do I want, and what is my plan?**

- I want: The limit.
- **My strategy:** Inner part first, then the outer one.

**4. Which idea, and why?** **Small angles:** $1-\cos u\approx\dfrac{u^2}2$.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $1-\cos u\approx\dfrac{u^2}2$ for small $u$. Use it twice.

**Step 1.** $u=1-\cos2x\approx\dfrac{(2x)^2}2=2x^2$.

**Step 2.** $\dfrac{u^2}2=2x^4$.

**✅ Answer.** $2$

**🔍 Does it make sense?** Power: $(x^2)^2=x^4$: fits below. ✓

**🩺 Where students slip.** Losing the square of the inner factor.

</details>

---

<a id="a2"></a>
### A2 · Series needed

![A2 Series needed](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{x\to 0}\dfrac{e^x-e^{-x}-2x}{x-\sin x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Above and below everything simple cancels.

**2. What do the words tell me?**

- $-2x$ and $x-\sin x$ → order $x^3$

**3. What do I want, and what is my plan?**

- I want: The limit.
- **My strategy:** Series up to $x^3$ for both, ratio.

**4. Which idea, and why?** **The first term that remains** decides.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** All terms of order $x$ cancel. Go to $x^3$.

**Step 1.** $e^x-e^{-x}=2\left(x+\dfrac{x^3}6+\cdots\right)$: numerator $\dfrac{x^3}3$.

**Step 2.** $x-\sin x=\dfrac{x^3}6-\cdots$.

**✅ Answer.** $2$

**🔍 Does it make sense?** $\dfrac{1/3}{1/6}=2$. ✓

**🩺 Where students slip.** Stopping the series too early: $\frac00$ remains.

</details>

---

<a id="a3"></a>
### A3 · Three constants

![A3 Three constants](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\displaystyle\lim_{x\to 0}\dfrac{ae^x-b\cos x+ce^{-x}}{x\sin x}=2$. Find $a,b,c$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Three letters must be chosen so that the limit is finite and equal to $2$.

**2. What do the words tell me?**

- denominator $\approx x^2$ → no constant, no $x$ above

**3. What do I want, and what is my plan?**

- I want: $a,b,c$.
- **My strategy:** Series of the numerator, three equations.

**4. Which idea, and why?** **A finite limit** forces the low powers to vanish.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Denominator $\approx x^2$. The numerator may have no constant and no linear part.

**Step 1.** Constant: $a-b+c=0$. Linear: $a-c=0$.

**Step 2.** Quadratic: $\dfrac{a+b+c}2=2$.

**✅ Answer.** $a=1$, $b=2$, $c=1$

**🔍 Does it make sense?** $e^x+e^{-x}-2\cos x\approx2x^2$. ✓

**🩺 Where students slip.** Using only the condition for the constant part.

</details>

---

<a id="a4"></a>
### A4 · Statements about one-sided limits

![A4 Statements about one-sided limits](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f(x)=\dfrac1{1+2^{1/x}}$ for $x\ne0$. Which are true?<br>(A) The right limit at $0$ is $0$.<br>(B) The left limit at $0$ is $1$.<br>(C) The limit at $0$ exists.<br>(D) The limit for $x\to\infty$ is $\dfrac12$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** $\dfrac1x$ flies to plus infinity on one side and to minus infinity on the other.

**2. What do the words tell me?**

- $2^{1/x}$ → two sides

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** First $\dfrac1x$, then the power, then the fraction.

**4. Which idea, and why?** **Each side** has its own way.

📖 **Not clear yet? Read:** [Lesson 2: From the left, from the right](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Where does $\dfrac1x$ go from the right and from the left?

**Step 1.** **(A) true.** $\dfrac1x\to+\infty$, $2^{1/x}\to\infty$.

**Step 2.** **(B) true.** $\dfrac1x\to-\infty$, $2^{1/x}\to0$.

**Step 3.** **(C) false.** $0\ne1$.

**Step 4.** **(D) true.** $2^0=1$.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** $f(0.1)=\dfrac1{1025}$, $f(-0.1)=0.999$. ✓

**🩺 Where students slip.** Putting $2^{1/x}\to\infty$ on both sides.

</details>

---

<a id="a5"></a>
### A5 · Mean of powers

![A5 Mean of powers](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{x\to 0}\left(\dfrac{1^x+2^x+4^x}3\right)^{3/x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A mean goes to $1$ while its exponent grows.

**2. What do the words tell me?**

- $1^\infty$ → $e^{\lim(f-1)g}$

**3. What do I want, and what is my plan?**

- I want: The limit.
- **My strategy:** $f-1$ as sum of $a^x-1$, then $\ln$.

**4. Which idea, and why?** **Standard limit** $\dfrac{a^x-1}x\to\ln a$.

📖 **Not clear yet? Read:** [Lesson 11: One to the infinity](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Form $1^\infty$.

**Step 1.** Exponent: $\dfrac3x\cdot\dfrac{(2^x-1)+(4^x-1)}3\to\ln2+\ln4$.

**Step 2.** $e^{\ln8}$.

**✅ Answer.** $8$

**🔍 Does it make sense?** $1\cdot2\cdot4=8$: the product of the bases. ✓

**🩺 Where students slip.** Forgetting that $1^x-1=0$.

</details>

---

<a id="a6"></a>
### A6 · Factorial ratio

![A6 Factorial ratio](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{n\to\infty}\dfrac{(n+2)!+(n+1)!}{(n+2)!-(n+1)!}$ and $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n+1}-\left[\sqrt{n^2+n+1}\right]\right)$ (greatest integer).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Two limits with $n$: factorials, and the part behind the comma.

**2. What do the words tell me?**

- $(n+2)!$ → take out $(n+1)!$
- $[\sqrt{\ \ }]$ → between which squares?

**3. What do I want, and what is my plan?**

- I want: Two limits.
- **My strategy:** Cancel; find the whole part; conjugate.

**4. Which idea, and why?** The whole part must be known before subtracting.

📖 **Not clear yet? Read:** [Lesson 11: One to the infinity](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** First: take out $(n+1)!$. Second: between which integers does the root lie?

**Step 1.** $\dfrac{(n+2)+1}{(n+2)-1}=\dfrac{n+3}{n+1}\to1$.

**Step 2.** $n^2<n^2+n+1<(n+1)^2$ for $n\ge1$: integer part $n$.

**Step 3.** $\sqrt{n^2+n+1}-n=\dfrac{n+1}{\sqrt{n^2+n+1}+n}$.

**✅ Answer.** $1$; $\dfrac12$

**🔍 Does it make sense?** $n=100$: $\sqrt{10101}=100.504$. ✓

**🩺 Where students slip.** Taking $n+1$ as the integer part.

</details>

---

<a id="a7"></a>
### A7 · Matching: forms

![A7 Matching: forms](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match each limit with its value.

| Limit | Value |
|---|---|
| (P) $\lim_{x\to0}\frac{\tan2x}{x}$ | (1) $0$ |
| (Q) $\lim_{x\to\infty}\frac{\sin x}{x}$ | (2) $2$ |
| (R) $\lim_{x\to1}\frac{x^4-1}{x^2-1}\cdot\frac12$ | (3) $e$ |
| (S) $\lim_{x\to\infty}\left(1+\frac1x\right)^x$ | (4) $1$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Four limits that look alike but are not.

**2. What do the words tell me?**

- where does $x$ go? → decide the form

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Form first, then the tool.

**4. Which idea, and why?** **The same function** has other limits at other places.

📖 **Not clear yet? Read:** [Lesson 13: L'Hôpital: compare the speeds](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Q is not $\frac00$.

**Step 1.** P: $2$. Q: bounded over infinity.

**Step 2.** R: $\dfrac12(x^2+1)\to1$. S: definition of $e$.

**✅ Answer.** P→2, Q→1, R→4, S→3

**🔍 Does it make sense?** R: $\dfrac{x^4-1}{x^2-1}=x^2+1\to2$. ✓

**🩺 Where students slip.** Giving Q the value $1$. That is for $x\to0$.

</details>

---

<a id="a8"></a>
### A8 · Triangle in a circle

![A8 Triangle in a circle](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A regular $n$-gon is drawn in a circle with radius $1$ (figure). Write its area with $n$ and find the limit for $n\to\infty$. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** More and more corners: the polygon becomes the circle.

**2. What do the words tell me?**

- "area with $n$" → $n$ triangles

**3. What do I want, and what is my plan?**

- I want: Formula and limit.
- **My strategy:** One triangle $\dfrac12\sin\dfrac{2\pi}n$, times $n$, sine limit.

**4. Which idea, and why?** $\infty\cdot0$ must be rewritten.

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Cut it into $n$ equal triangles with the angle $\dfrac{2\pi}n$.

**Step 1.** $A_n=\dfrac n2\sin\dfrac{2\pi}n$.

**Step 2.** $=\pi\cdot\dfrac{\sin\frac{2\pi}n}{\frac{2\pi}n}$.

**✅ Answer.** $A_n=\dfrac n2\sin\dfrac{2\pi}n\to\pi$

**🔍 Does it make sense?** $n=12$: $6\sin30°=3$; $n=100$: $3.140$. ✓

**🩺 Where students slip.** Writing $\sin0=0$ and $\infty\cdot0=0$.

</details>

---

<a id="a9"></a>
### A9 · Hidden derivative

![A9 Hidden derivative](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{x\to 1}\dfrac{x+x^2+x^3+\dots+x^{10}-10}{x-1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Ten powers are near $1$, and ten ones are taken away.

**2. What do the words tell me?**

- $-10$ → one $-1$ for each power

**3. What do I want, and what is my plan?**

- I want: The limit.
- **My strategy:** Split into ten simple limits.

**4. Which idea, and why?** $\dfrac{x^k-1}{x-1}\to k$.

📖 **Not clear yet? Read:** [Lesson 8: The slope at one point](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Give each power its own $-1$.

**Step 1.** $\sum\dfrac{x^k-1}{x-1}\to\sum k$.

**✅ Answer.** $55$

**🔍 Does it make sense?** It is the slope of the sum at $1$: $1+2+\dots+10$. ✓

**🩺 Where students slip.** Summing the geometric series first. It works, but is long.

</details>

---

<a id="a10"></a>
### A10 · Fractional part

![A10 Fractional part](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the left and the right limit of $\dfrac{\sin\lbrace x\rbrace }{\lbrace x\rbrace }$ at $x=0$, $\lbrace x\rbrace$ is the fractional part.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** The fractional part jumps at $0$.

**2. What do the words tell me?**

- $\lbrace x\rbrace$ → different on both sides

**3. What do I want, and what is my plan?**

- I want: Two limits.
- **My strategy:** Where does $\lbrace x\rbrace$ go on each side?

**4. Which idea, and why?** $\dfrac{\sin u}u\to1$ needs $u\to0$.

📖 **Not clear yet? Read:** [Lesson 2: From the left, from the right](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Left of $0$ the fractional part is not near $0$.

**Step 1.** Right: $\lbrace x\rbrace =x\to0$.

**Step 2.** Left: $\lbrace x\rbrace =x+1\to1$.

**✅ Answer.** Left $\sin1$, right $1$

**🔍 Does it make sense?** $x=-0.01$: $\lbrace x\rbrace=0.99$: $\dfrac{0.836}{0.99}=0.84$. ✓

**🩺 Where students slip.** Using $\dfrac{\sin u}u\to1$ on both sides.

</details>

---

<a id="a11"></a>
### A11 · Product of cosines

![A11 Product of cosines](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{n\to\infty}\cos\dfrac x2\cos\dfrac x4\cos\dfrac x8\cdots\cos\dfrac x{2^n}$ for $x\ne0$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

The angles are halved each time. Which formula doubles an angle and eats a cosine?

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Times $2^n\sin\dfrac x{2^n}$, collapse, sine limit.

> **Key idea.** Multiply by $2^n\sin\dfrac x{2^n}$ (doubling formula).

**Step 1.** Product $=\dfrac{\sin x}{2^n\sin\frac x{2^n}}$.

**Step 2.** $2^n\sin\dfrac x{2^n}\to x$.

**✅ Answer.** $\dfrac{\sin x}x$

**🔍 Does it make sense?** $x=\pi$: $\cos\dfrac\pi2=0$ and $\dfrac{\sin\pi}\pi=0$. ✓

**🩺 Where students slip.** Saying: each factor goes to $1$, so the product too. The number of factors grows.

</details>

---

<a id="a12"></a>
### A12 · Root at infinity with a sign

![A12 Root at infinity with a sign](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{x\to -\infty}\dfrac{\sqrt{4x^2+x}}{3x-1}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

What is $\sqrt{x^2}$ for $x=-5$?

📖 **Not clear yet? Read:** [Lesson 6: Far, far away](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Take out $|x|=-x$, divide.

> **Key idea.** $\sqrt{x^2}=|x|=-x$ for negative $x$.

**Step 1.** $\dfrac{-x\sqrt{4+\frac1x}}{x\left(3-\frac1x\right)}$.

**✅ Answer.** $-\dfrac23$

**🔍 Does it make sense?** $x=-100$: $\dfrac{\sqrt{39900}}{-301}=-0.664$. ✓

**🩺 Where students slip.** Writing $\sqrt{x^2}=x$ and getting $+\frac23$.

</details>

---

<a id="a13"></a>
### A13 · Function from its limit

![A13 Function from its limit](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f$ is a polynomial of degree $4$ with $\displaystyle\lim_{x\to 0}\dfrac{f(x)}{x^2}=3$, and $f$ has extreme values at $x=1$ and $x=2$, so $f'(1)=f'(2)=0$. Find $f(x)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

What does the finite limit tell about the constant and the linear part of $f$?

📖 **Not clear yet? Read:** [Lesson 14: Endless sums, and which tool?](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $f=3x^2+px^3+qx^4$, then two equations from $f'$.

> **Key idea.** A finite limit forces $f(x)$ to start with $3x^2$.

**Step 1.** $f=3x^2+px^3+qx^4$, $f'=6x+3px^2+4qx^3$.

**Step 2.** $f'(1)$: $6+3p+4q=0$. $f'(2)$: $12+12p+32q=0$.

**Step 3.** $q=\dfrac34$, $p=-3$.

**✅ Answer.** $3x^2-3x^3+\dfrac34x^4$

**🔍 Does it make sense?** $f'=6x-9x^2+3x^3=3x(x-1)(x-2)$. ✓

**🩺 Where students slip.** Leaving a constant or a linear part in $f$.

</details>

---

<a id="a14"></a>
### A14 · Squeeze with the greatest integer

![A14 Squeeze with the greatest integer](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\lim_{x\to 0}\thickspace x\left[\dfrac1x\right]$ and $\displaystyle\lim_{n\to\infty}\dfrac{[x]+[2x]+\dots+[nx]}{n^2}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Between which two simple numbers does $[u]$ lie?

📖 **Not clear yet? Read:** [Lesson 7: Caught in the middle](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Write the bounds, multiply or add, take both limits.

> **Key idea.** $u-1<[u]\le u$.

**Step 1.** $x>0$: $1-x<x\left[\dfrac1x\right]\le1$; for $x<0$ the signs turn round, the limit is the same.

**Step 2.** Sum between $\sum(kx-1)$ and $\sum kx$: $\dfrac{x\frac{n(n+1)}2}{n^2}\to\dfrac x2$, and $\dfrac n{n^2}\to0$.

**✅ Answer.** $1$; $\dfrac x2$

**🔍 Does it make sense?** $x=0.3$: $0.3\cdot3=0.9$. $x=1$: $\dfrac{n(n+1)}{2n^2}\to\dfrac12$. ✓

**🩺 Where students slip.** Replacing $[u]$ by $u$ without a reason.

</details>

---

<a id="a15"></a>
### A15 · Speed at one moment

![A15 Speed at one moment](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A stone falls $s=4.9t^2$ metres. Find the mean speed between $t=2$ and $t=2+h$, and the speed at $t=2$. At which $t$ is the speed equal to the mean speed of the first $4$ seconds?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

What is the difference between the mean speed of a time span and the speed at one moment?

📖 **Not clear yet? Read:** [Lesson 10: Reading the slope: tangent, speed, summit](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Difference quotient, $h\to0$; then compare with $\dfrac{s(4)}4$.

> **Key idea.** Mean speed = difference quotient, speed at a moment = its limit.

**Step 1.** $\dfrac{4.9((2+h)^2-4)}h=19.6+4.9h$.

**Step 2.** Limit $19.6$. Mean speed $0$ to $4$ s: $\dfrac{78.4}4=19.6$; $9.8t=19.6$.

**✅ Answer.** $19.6+4.9h$; $19.6$ m/s; $t=2$ s

**🔍 Does it make sense?** $9.8\cdot2=19.6$. ✓

**🩺 Where students slip.** Taking $\dfrac st$ as the speed at the moment $t$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
