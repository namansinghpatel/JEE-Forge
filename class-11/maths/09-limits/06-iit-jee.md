# Limits and Derivatives — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Both ends squeezed · [JM2](#jm2) Find a, b and the limit · [JM3](#jm3) Four orders must fit · [JM4](#jm4) Coefficients that go to zero together · [JM5](#jm5) Tangent over x, squared exponent · [JM6](#jm6) A large exponent at infinity · [JM7](#jm7) Four functions, four powers · [JM8](#jm8) Two roots, one difference · [JM9](#jm9) Third order at one · [JM10](#jm10) From a limit to a curve

**🟥 JEE Advanced** — [JA1](#ja1) Six times a sum · [JA2](#ja2) Which power survives? · [JA3](#ja3) Trigonometry before the limit · [JA4](#ja4) Logs race against each other · [JA5](#ja5) Cube roots and square roots · [JA6](#ja6) A sum turns into an area · [JA7](#ja7) A sine inside a sine · [JA8](#ja8) Power against logarithm · [JA9](#ja9) An integral below a limit · [JA10](#ja10) A number nobody can write down

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

## 🔎 Main or Advanced?

![How the two exams ask](./assets/iit-jee/jguide.webp)

![Read the words, write the equations](./assets/iit-jee/jwalls.webp)

<details><summary>📝 Text version (copy / search)</summary>

| | JEE Main | JEE Advanced |
|---|---|---|
| Ideas in one question | one, at most two | two to four, one after the other |
| Typical start | "The ratio is ...", "The value is ..." | a situation: read it like a short story |
| Answer | one of four, or a number | one **or more** correct, a number, a paragraph, matching lists |
| Wrong options | made from one typical slip | every statement is a small question of its own |
| What decides | speed and formulas by heart | reading: what is constant, what is conserved, what is equal to what |
| Your time | 1 to 2 minutes | 3 to 6 minutes |

| The question says | You write |
|---|---|
| finite, nonzero limit | same order above and below |
| unknown $a,b$ | one equation for each power that must vanish |
| base $\to1$, exponent $\to\infty$ | $e^{\lim g(f-1)}$ |
| only products | replace by first terms |
| sums that cancel | one more term |
| $x\to\infty$ with $\ln x$ | power of $x$ first, log only at $0$ |
| $n$ terms, $n\to\infty$ | Riemann sum |
| limit at $a$ | $u=x-a$ |

First ask: **which power of $x$ is below?** Expand everything exactly that far, not further.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Both ends squeezed

`JEE Main 2026 · 6 April, Shift 1` · single correct · ★★☆

![JM1 Both ends squeezed](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The value of $\lim_{x\to0}\dfrac{x^2\sin^2x}{x^2-\sin^2x}$ is

- **(A)** $2$
- **(B)** $3$
- **(C)** $4$
- **(D)** $6$

**What it tests:** How small is the denominator?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Above: about $x^4$. Below the first terms cancel. So look one term further.

**2. What do the words tell me?**

- $x^2-\sin^2x$ → $(x-\sin x)(x+\sin x)$

**3. What do I want, and what is equal to what?**

- I want: The limit.
- **My strategy:** **First terms above, first surviving term below.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial) · [Lesson 4: The sine limit](./00-learn.md#4-the-sine-limit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **First terms above, first surviving term below.**

**Step 1.** Below:

$$\underbrace{\tfrac{x^3}6}_{\text{x - sin x}}\cdot\underbrace{2x}_{\text{x + sin x}}=\frac{x^4}3$$

**Step 2.** Limit:

$$\frac{x^4}{x^4/3}=3$$

**✅ Answer.** (B) $3$

**🔍 Does it make sense?** Same order above and below: a finite number ✓.

**🩺 Postmortem**

- **Where students slip:** Setting $\sin x=x$ everywhere: $0$ below.
- **Remember:** First terms cancel: take the next.

</details>

---

<a id="jm2"></a>
### JM2 · Find a, b and the limit

`JEE Main 2026 · 2 April, Shift 1` · single correct · ★★☆

![JM2 Find a, b and the limit](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$\lim_{x\to2}\dfrac{\sin(x^3-5x^2+ax+b)}{(\sqrt{x-1}-1)\log_e(x-1)}=m$ is finite. Then $a+b+m$ is

- **(A)** $5$
- **(B)** $6$
- **(C)** $8$
- **(D)** $10$

**What it tests:** The denominator is a square.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** With $u=x-2$ the two factors below are $\frac u2$ and $u$. So the polynomial must also begin with $u^2$.

**2. What do the words tell me?**

- finite limit → polynomial has a double zero at $2$
- double zero → value and slope are $0$

**3. What do I want, and what is equal to what?**

- I want: $a+b+m$.
- **My strategy:** **$P(2)=0$, $P^\prime(2)=0$, then compare the $u^2$.**

**4. Which concept, and why?**

- finite limit: Denominator goes to $0$: then the numerator must go to $0$, order by order.
- binomial: $(1+x)^n\approx1+nx$, for every exponent $n$.

📖 **Not clear yet? Read:** [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#3-zero-over-zero-find-the-guilty-factor) · [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$P(2)=0$, $P^\prime(2)=0$, then compare the $u^2$.**

**Step 1.** Slope:

$$\underbrace{12-20}_{\text{3x squared - 10x at 2}}+a=0\ \Rightarrow\ a=8,\qquad P(2)=8-20+16+b=0\ \Rightarrow\ b=-4$$

**Step 2.** $x^3-5x^2+8x-4=(x-2)^2(x-1)\approx u^2$:

$$m=\frac{u^2}{\underbrace{\tfrac u2\cdot u}_{\text{below}}}=2$$

**Step 3.** $8-4+2=6$

**✅ Answer.** (B) $6$

**🔍 Does it make sense?** The third zero is $1$: product of the zeros $4$ ✓.

**🩺 Postmortem**

- **Where students slip:** Demanding only $P(2)=0$.
- **Remember:** Denominator like $u^2$: numerator needs a double zero.

</details>

---

<a id="jm3"></a>
### JM3 · Four orders must fit

`JEE Main 2025 · 2 April, Shift 2` · single correct · ★★☆

![JM3 Four orders must fit](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$\lim_{x\to0}\dfrac{\cos2x+a\cos4x-b}{x^4}$ is finite. Then $a+b$ is

- **(A)** $0$
- **(B)** $\frac34$
- **(C)** $-1$
- **(D)** $\frac12$

**What it tests:** Constant and square must disappear.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Write the cosines with $1-\frac{u^2}2$. Below stands $x^4$. So the constant and the $x^2$ must vanish.

**2. What do the words tell me?**

- finite → two conditions

**3. What do I want, and what is equal to what?**

- I want: $a+b$.
- **My strategy:** **Coefficient of $1$ and of $x^2$ equal zero.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$
- finite limit: Denominator goes to $0$: then the numerator must go to $0$, order by order.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial) · [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#3-zero-over-zero-find-the-guilty-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Coefficient of $1$ and of $x^2$ equal zero.**

**Step 1.** Conditions:

$$\underbrace{1+a-b=0}_{\text{constant}}\qquad\underbrace{-2-8a=0}_{\text{x squared}}\ \Rightarrow\ a=-\tfrac14,\ b=\tfrac34$$

**Step 2.** $a+b=\frac12$

**✅ Answer.** (D) $\frac12$

**🔍 Does it make sense?** The $x^4$ part stays: the limit is $\frac{16}{24}-\frac14\cdot\frac{256}{24}=-2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $(4x)^2=16x^2$.
- **Remember:** Write one equation per power of $x$.

</details>

---

<a id="jm4"></a>
### JM4 · Coefficients that go to zero together

`JEE Main 2025 · 7 April, Shift 2` · numerical value · ★★★

![JM4 Coefficients that go to zero together](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$\alpha_t,\beta_t$ are the roots of $((t+2)^{1/7}-1)x^2+((t+2)^{1/6}-1)x+((t+2)^{1/21}-1)=0$ for $t\gt-1$. For $t\to-1^+$ they go to $a$ and $b$. Find $72(a+b)^2$.

**What it tests:** Divide by the small thing.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** With $h=t+1$ all three coefficients go to $0$, but like $\frac h7$, $\frac h6$, $\frac h{21}$. Divide by $h$: a normal equation is left.

**2. What do the words tell me?**

- $t\to-1$ → $t+2=1+h$
- sum of the roots → $-\frac{\text{middle}}{\text{first}}$

**3. What do I want, and what is equal to what?**

- I want: $72(a+b)^2$.
- **My strategy:** **$(1+h)^n-1\approx nh$.**

**4. Which concept, and why?**

- binomial: $(1+x)^n\approx1+nx$, for every exponent $n$.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial) · [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#3-zero-over-zero-find-the-guilty-factor) · [Quadratic Equations, Lesson 3: Sum and product: roots without solving](../02-quadratic-equations/00-learn.md#3-sum-and-product-roots-without-solving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$(1+h)^n-1\approx nh$.**

**Step 1.** Limit equation:

$$\underbrace{\tfrac17}_{\text{h cancels}}x^2+\tfrac16x+\tfrac1{21}=0$$

**Step 2.** Sum:

$$a+b=-\frac{1/6}{1/7}=-\frac76\ \Rightarrow\ 72\cdot\frac{49}{36}=98$$

**✅ Answer.** $98$

**🔍 Does it make sense?** $D=\frac1{36}-\frac4{147}=0.0006\gt0$: real roots ✓.

**🩺 Postmortem**

- **Where students slip:** Saying: $0x^2+0x+0=0$, everything is a solution.
- **Remember:** $0:0$ in coefficients: only the ratio counts.

</details>

---

<a id="jm5"></a>
### JM5 · Tangent over x, squared exponent

`JEE Main 2025 · 3 April, Shift 2` · numerical value · ★★☆

![JM5 Tangent over x, squared exponent](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$\lim_{x\to0}\Big(\dfrac{\tan x}x\Big)^{1/x^2}=p$. Find $96\log_ep$.

**What it tests:** One to the infinity.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The base goes to $1$, the exponent to $\infty$. Then only (base $-1$) times exponent counts.

**2. What do the words tell me?**

- $1^\infty$ → $e^{\lim g(f-1)}$

**3. What do I want, and what is equal to what?**

- I want: $96\ln p$.
- **My strategy:** **$\frac{\tan x}x-1\approx\frac{x^2}3$.**

**4. Which concept, and why?**

- one to the infinity: $\lim f^g$ with $f\to1$: $e^{\lim g(f-1)}$.
- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$

📖 **Not clear yet? Read:** [Lesson 11: One to the infinity](./00-learn.md#11-one-to-the-infinity) · [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$\frac{\tan x}x-1\approx\frac{x^2}3$.**

**Step 1.** Exponent:

$$\ln p=\lim\frac1{x^2}\cdot\underbrace{\frac{x^2}3}_{\text{base minus 1}}=\frac13\ \Rightarrow\ 96\cdot\frac13=32$$

**✅ Answer.** $32$

**🔍 Does it make sense?** With $\frac{\sin x}x$ it would be $-\frac16$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $1$ because the base goes to $1$.
- **Remember:** $1^\infty$ is not $1$.

</details>

---

<a id="jm6"></a>
### JM6 · A large exponent at infinity

`JEE Main 2025 · 23 January, Shift 2` · single correct · ★★☆

![JM6 A large exponent at infinity](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$\lim_{x\to\infty}\dfrac{(2x^2-3x+5)(3x-1)^{x/2}}{(3x^2+5x+4)\sqrt{(3x+2)^x}}$ is

- **(A)** $\frac{2e}3$
- **(B)** $\frac2{3\sqrt e}$
- **(C)** $\frac{2e}{\sqrt3}$
- **(D)** $\frac2{\sqrt{3e}}$

**What it tests:** Two separate limits.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The polynomials give the ratio of the leading numbers. The powers have the same exponent $\frac x2$: one to the infinity.

**2. What do the words tell me?**

- $\sqrt{(3x+2)^x}$ → $(3x+2)^{x/2}$

**3. What do I want, and what is equal to what?**

- I want: The limit.
- **My strategy:** **$\frac23$ times $e^{\ldots}$.**

**4. Which concept, and why?**

- one to the infinity: $\lim f^g$ with $f\to1$: $e^{\lim g(f-1)}$.

📖 **Not clear yet? Read:** [Lesson 6: Far, far away](./00-learn.md#6-far-far-away) · [Lesson 11: One to the infinity](./00-learn.md#11-one-to-the-infinity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$\frac23$ times $e^{\ldots}$.**

**Step 1.** Exponent:

$$\lim_{x\to\infty}\underbrace{\frac x2}_{\text{exponent}}\cdot\underbrace{\frac{-3}{3x+2}}_{\text{base minus 1}}=-\frac12\ \Rightarrow\ \Big(\frac{3x-1}{3x+2}\Big)^{x/2}\to e^{-1/2}$$

**Step 2.** All:

$$\frac23\cdot\frac1{\sqrt e}=\frac2{3\sqrt e}$$

**✅ Answer.** (B) $\frac2{3\sqrt e}$

**🔍 Does it make sense?** Smaller than $\frac23$, since the base is below $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the half in the exponent: $\frac2{3e}$.
- **Remember:** Same exponent above and below: one fraction.

</details>

---

<a id="jm7"></a>
### JM7 · Four functions, four powers

`JEE Main 2025 · 7 April, Shift 1` · single correct · ★☆☆

![JM7 Four functions, four powers](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$\lim_{x\to0^+}\dfrac{\tan(5x^{1/3})\thinspace \log_e(1+3x^2)}{(\tan^{-1}3\sqrt x)^2\thinspace (e^{5x^{4/3}}-1)}$ is

- **(A)** $\frac53$
- **(B)** $1$
- **(C)** $\frac13$
- **(D)** $\frac1{15}$

**What it tests:** Replace each by its small partner.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** All four are products, nothing cancels. So each may be replaced by its first term.

**2. What do the words tell me?**

- only products → first terms are enough

**3. What do I want, and what is equal to what?**

- I want: The limit.
- **My strategy:** **Numbers and powers separately.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$

📖 **Not clear yet? Read:** [Lesson 4: The sine limit](./00-learn.md#4-the-sine-limit) · [Lesson 5: Growth and its number e](./00-learn.md#5-growth-and-its-number-e)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Numbers and powers separately.**

**Step 1.** Replace:

$$\frac{\underbrace{5x^{1/3}}_{\text{tan}}\cdot\underbrace{3x^2}_{\text{log}}}{\underbrace{9x}_{\text{arctan squared}}\cdot\underbrace{5x^{4/3}}_{\text{e}}}=\frac{15x^{7/3}}{45x^{7/3}}=\frac13$$

**✅ Answer.** (C) $\frac13$

**🔍 Does it make sense?** Powers: $\frac13+2=1+\frac43$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to square the $3$ below.
- **Remember:** Products: replace. Sums: be careful, terms may cancel.

</details>

---

<a id="jm8"></a>
### JM8 · Two roots, one difference

`JEE Main 2025 · 24 January, Shift 1` · single correct · ★★☆

![JM8 Two roots, one difference](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$\lim_{x\to0}\mathrm{cosec}\thinspace x\Big(\sqrt{2\cos^2x+3\cos x}-\sqrt{\cos^2x+\sin x+4}\Big)$ is

- **(A)** $\frac1{\sqrt{15}}$
- **(B)** $\frac1{2\sqrt5}$
- **(C)** $0$
- **(D)** $-\frac1{2\sqrt5}$

**What it tests:** Remove the roots.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Both roots go to $\sqrt5$. Multiply by the sum: above stands the difference of the insides.

**2. What do the words tell me?**

- difference of roots → multiply by the sum
- $\mathrm{cosec}\thinspace x$ → divide by $\sin x$

**3. What do I want, and what is equal to what?**

- I want: The limit.
- **My strategy:** **Difference of the insides over $2\sqrt5\thinspace \sin x$.**

**4. Which concept, and why?**

- conjugate: $\sqrt A-\sqrt B=\frac{A-B}{\sqrt A+\sqrt B}$

📖 **Not clear yet? Read:** [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#3-zero-over-zero-find-the-guilty-factor) · [Lesson 4: The sine limit](./00-learn.md#4-the-sine-limit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Difference of the insides over $2\sqrt5\thinspace \sin x$.**

**Step 1.** Insides:

$$\underbrace{\cos^2x+3\cos x-4}_{\text{order x squared: too small}}-\sin x$$

**Step 2.** Limit:

$$\frac{-\sin x}{\sin x\cdot\underbrace{2\sqrt5}_{\text{sum of the roots}}}=-\frac1{2\sqrt5}$$

**✅ Answer.** (D) $-\frac1{2\sqrt5}$

**🔍 Does it make sense?** $(\cos x-1)(\cos x+4)$ is of order $x^2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Losing the sign.
- **Remember:** Only the lowest order survives.

</details>

---

<a id="jm9"></a>
### JM9 · Third order at one

`JEE Main 2025 · 4 April, Shift 1` · single correct · ★★☆

![JM9 Third order at one](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$\lim_{x\to1^+}\dfrac{(x-1)(6+\lambda\cos(x-1))+\mu\sin(1-x)}{(x-1)^3}=-1$ with $\lambda,\mu\in\mathbb R$. Then $\lambda+\mu$ is

- **(A)** $20$
- **(B)** $19$
- **(C)** $18$
- **(D)** $17$

**What it tests:** Put u = x − 1.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Below stands $u^3$. So the terms with $u$ must cancel, and the terms with $u^3$ give $-1$: two equations.

**2. What do the words tell me?**

- $\sin(1-x)$ → $-\sin u$

**3. What do I want, and what is equal to what?**

- I want: $\lambda+\mu$.
- **My strategy:** **Compare $u$ and $u^3$.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$
- finite limit: Denominator goes to $0$: then the numerator must go to $0$, order by order.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Compare $u$ and $u^3$.**

**Step 1.** Orders:

$$\underbrace{6+\lambda-\mu=0}_{\text{order u}}\qquad\underbrace{-\tfrac\lambda2+\tfrac\mu6=-1}_{\text{order u cubed}}$$

**Step 2.** $\mu=6+\lambda$ gives $-3\lambda+6+\lambda=-6$: $\lambda=6$, $\mu=12$, sum $18$

**✅ Answer.** (C) $18$

**🔍 Does it make sense?** $-3+2=-1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of $\sin(1-x)$.
- **Remember:** Limit at $a$: first $u=x-a$.

</details>

---

<a id="jm10"></a>
### JM10 · From a limit to a curve

`JEE Main 2025 · 4 April, Shift 2` · single correct · ★★★

![JM10 From a limit to a curve](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$f$ is differentiable, $f(2)=1$, $f^\prime(2)=4$, and $\lim_{x\to0}(f(2+x))^{3/x}=e^\alpha$. The number of times $y=4x^3-4x^2-4(\alpha-7)x-\alpha$ meets the $x$-axis is

- **(A)** $3$
- **(B)** $1$
- **(C)** $2$
- **(D)** $0$

**What it tests:** First alpha, then a cubic.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The base goes to $1$: the exponent is three times the slope. The cubic then has a simple zero.

**2. What do the words tell me?**

- $f(2)=1$ → $1^\infty$
- meets the $x$-axis → count different zeros

**3. What do I want, and what is equal to what?**

- I want: Number of different zeros.
- **My strategy:** **$\alpha=3f^\prime(2)$. Then factor.**

**4. Which concept, and why?**

- one to the infinity: $\lim f^g$ with $f\to1$: $e^{\lim g(f-1)}$.
- slope: $\frac{f(2+x)-f(2)}x\to f^\prime(2)$

📖 **Not clear yet? Read:** [Lesson 11: One to the infinity](./00-learn.md#11-one-to-the-infinity) · [Lesson 8: The slope at one point](./00-learn.md#8-the-slope-at-one-point)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **$\alpha=3f^\prime(2)$. Then factor.**

**Step 1.** Exponent:

$$\alpha=3\cdot\underbrace{\lim\frac{f(2+x)-1}x}_{\text{slope at 2}}=12$$

**Step 2.** Cubic:

$$4x^3-4x^2-20x-12=4\underbrace{(x+1)^2}_{\text{double zero}}(x-3)$$

**✅ Answer.** (C) $2$

**🔍 Does it make sense?** $x=-1$: $-4-4+20-12=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting the double zero twice.
- **Remember:** Meets the axis: different zeros.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Six times a sum

`JEE Advanced 2016 · Paper 1` · numerical value · ★★☆

![JA1 Six times a sum](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta\in\mathbb R$ are such that $\lim_{x\to0}\dfrac{x^2\sin(\beta x)}{\alpha x-\sin x}=1$. Find $6(\alpha+\beta)$.

**What it tests:** The top is of order three.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Above: $\beta x^3$. So below the term with $x$ must vanish.

**2. What do the words tell me?**

- limit $1$ → same order, same number

**3. What do I want, and what is equal to what?**

- I want: $6(\alpha+\beta)$.
- **My strategy:** **$\alpha=1$, then compare $x^3$.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$
- finite limit: Denominator goes to $0$: then the numerator must go to $0$, order by order.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **$\alpha=1$, then compare $x^3$.**

**Step 1.** Below:

$$\underbrace{(\alpha-1)x}_{\text{must vanish}}+\frac{x^3}6\ \Rightarrow\ \alpha=1$$

**Step 2.** Numbers:

$$\frac{\beta}{1/6}=1\ \Rightarrow\ \beta=\tfrac16,\qquad6\Big(1+\tfrac16\Big)=7$$

**✅ Answer.** $7$

**🔍 Does it make sense?** If $\alpha\ne1$, the limit would be $0$ ✓.

**🩺 Postmortem**

- **Where students slip:** L’Hôpital three times: possible, slower.
- **Remember:** Know the order of the top, then force the bottom.

</details>

---

<a id="ja2"></a>
### JA2 · Which power survives?

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA2 Which power survives?](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

For which real $a$ is the right hand limit $\lim_{x\to0^+}\dfrac{(1-x)^{1/x}-e^{-1}}{x^a}$ a nonzero real number?

**What it tests:** How fast does it go to 1/e?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** $(1-x)^{1/x}$ goes to $e^{-1}$. The difference starts with some power of $x$. This power is $a$.

**2. What do the words tell me?**

- nonzero real number → same order above and below

**3. What do I want, and what is equal to what?**

- I want: $a$.
- **My strategy:** **Logarithm, then the first correction.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial) · [Lesson 5: Growth and its number e](./00-learn.md#5-growth-and-its-number-e)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Logarithm, then the first correction.**

**Step 1.** Logarithm:

$$\frac{\ln(1-x)}x=\underbrace{-1}_{\text{gives 1/e}}\underbrace{-\frac x2-\cdots}_{\text{correction}}$$

**Step 2.** Difference:

$$e^{-1}\big(e^{-x/2}-1\big)\approx-\frac{x}{2e}\ \Rightarrow\ a=1$$

**✅ Answer.** $1$

**🔍 Does it make sense?** $x=0.1$: $0.3487-0.3679=-0.0192$, and $-\frac{0.1}{2e}=-0.0184$ ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that the difference is $0$.
- **Remember:** $f^g$ minus its limit: logarithm and one more term.

</details>

---

<a id="ja3"></a>
### JA3 · Trigonometry before the limit

`JEE Advanced 2020 · Paper 2` · numerical value · ★★★

![JA3 Trigonometry before the limit](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\lim_{x\to\frac\pi2}\frac{4\sqrt2(\sin3x+\sin x)}{\big(2\sin2x\sin\frac{3x}2+\cos\frac{5x}2\big)-\big(\sqrt2+\sqrt2\cos2x+\cos\frac{3x}2\big)}$.

**What it tests:** Find the zero factor.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Everything goes to $0$. Do not differentiate: with sum formulas the factor $\cos^2x$ appears above and below.

**2. What do the words tell me?**

- $\sin3x+\sin x$ → $4\sin x\cos^2x$
- $1+\cos2x$ → $2\cos^2x$

**3. What do I want, and what is equal to what?**

- I want: The limit.
- **My strategy:** **Take $\cos^2x$ out of both.**

**4. Which concept, and why?**

- sums and products: $2\sin A\sin B=\cos(A-B)-\cos(A+B)$

📖 **Not clear yet? Read:** [Lesson 3: Zero over zero: find the guilty factor](./00-learn.md#3-zero-over-zero-find-the-guilty-factor) · [Trigonometry, Lesson 8: Sum into product, product into sum](../08-trigonometry/00-learn.md#8-sum-into-product-product-into-sum)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Take $\cos^2x$ out of both.**

**Step 1.** Above: $16\sqrt2\thinspace \sin x\cos^2x$. Below:

$$\underbrace{\cos\tfrac x2-\cos\tfrac{3x}2+\cos\tfrac{5x}2-\cos\tfrac{7x}2}_{\text{= 2 sin(x/2) (sin x + sin 3x)}}-2\sqrt2\cos^2x$$

**Step 2.** So

$$\frac{16\sqrt2\sin x}{\underbrace{8\sin x\sin\tfrac x2}_{\text{goes to 4 root 2}}-2\sqrt2}\to\frac{16\sqrt2}{2\sqrt2}=8$$

**✅ Answer.** $8$

**🔍 Does it make sense?** $\sin\frac\pi4=\frac1{\sqrt2}$, $\frac8{\sqrt2}=4\sqrt2$ ✓.

**🩺 Postmortem**

- **Where students slip:** L’Hôpital at once: two rounds with half angles.
- **Remember:** Trigonometric limit: first look for the common factor.

</details>

---

<a id="ja4"></a>
### JA4 · Logs race against each other

`JEE Advanced 2022 · Paper 1` · numerical value · ★★☆

![JA4 Logs race against each other](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$\alpha\gt0$, $f(x)=\sin\frac{\pi x}{12}$ and $g(x)=\dfrac{2\log_e(\sqrt x-\sqrt\alpha)}{\log_e(e^{\sqrt x}-e^{\sqrt\alpha})}$ for $x\gt\alpha$. Find $\lim_{x\to\alpha^+}f(g(x))$.

**What it tests:** Both logs go to minus infinity.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Name $u=\sqrt x-\sqrt\alpha\to0$. Below is $e^{\sqrt\alpha}(e^u-1)$, that is about $e^{\sqrt\alpha}\cdot u$. Inside a log a factor is only a constant to add.

**2. What do the words tell me?**

- factor in a log → constant, too small to matter

**3. What do I want, and what is equal to what?**

- I want: $f$ of the inner limit.
- **My strategy:** **Inner limit first, then the sine.**

**4. Which concept, and why?**

- log of a product: $\ln(cu)=\ln c+\ln u$

📖 **Not clear yet? Read:** [Lesson 5: Growth and its number e](./00-learn.md#5-growth-and-its-number-e) · [Lesson 6: Far, far away](./00-learn.md#6-far-far-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Inner limit first, then the sine.**

**Step 1.** Inner:

$$g\to\frac{2\ln u}{\ln u+\underbrace{\sqrt\alpha}_{\text{constant}}}\to2$$

**Step 2.** Outer:

$$f(2)=\sin\frac\pi6=\frac12$$

**✅ Answer.** $0.50$

**🔍 Does it make sense?** The answer does not depend on $\alpha$, as it must ✓.

**🩺 Postmortem**

- **Where students slip:** L’Hôpital with $\sqrt x$ and $e^{\sqrt x}$: long.
- **Remember:** Name the small quantity $u$.

</details>

---

<a id="ja5"></a>
### JA5 · Cube roots and square roots

`JEE Advanced 2022 · Paper 2` · numerical value · ★★☆

![JA5 Cube roots and square roots](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$\beta=\displaystyle\lim_{x\to0}\frac{e^{x^3}-(1-x^3)^{1/3}+\big((1-x^2)^{1/2}-1\big)\sin x}{x\sin^2x}$. Find $6\beta$.

**What it tests:** All of order three.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** Below: $x^3$. Above, write each part up to $x^3$. No part needs more than one term.

**2. What do the words tell me?**

- $x\sin^2x$ → $x^3$

**3. What do I want, and what is equal to what?**

- I want: $6\beta$.
- **My strategy:** **Three small parts.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$
- binomial: $(1+x)^n\approx1+nx$, for every exponent $n$.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Three small parts.**

**Step 1.** Parts:

$$\underbrace{x^3}_{\text{e to x cubed}}+\underbrace{\tfrac{x^3}3}_{\text{cube root}}-\underbrace{\tfrac{x^2}2\cdot x}_{\text{square root times sine}}=\frac56x^3$$

**Step 2.** $\beta=\frac56$, $6\beta=5$

**✅ Answer.** $5$

**🔍 Does it make sense?** The two ones cancel ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of the cube root: $-(1-\frac{x^3}3)$.
- **Remember:** Look at the lowest power below. Expand only that far.

</details>

---

<a id="ja6"></a>
### JA6 · A sum turns into an area

`JEE Advanced 2022 · Paper 2` · single correct · ★★★

![JA6 A sum turns into an area](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$f(n)=n+\dfrac{16+5n-3n^2}{4n+3n^2}+\dfrac{32+n-3n^2}{8n+3n^2}+\dfrac{48-3n-3n^2}{12n+3n^2}+\cdots+\dfrac{25n-7n^2}{7n^2}$. Then $\lim_{n\to\infty}f(n)$ is

- **(A)** $3+\frac43\log_e7$
- **(B)** $4-\frac34\log_e\frac73$
- **(C)** $4-\frac43\log_e\frac73$
- **(D)** $3+\frac34\log_e7$

**What it tests:** Share out the n.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** There are $n$ fractions, and $n$ alone in front. Give each fraction a $1$: then the large $-3n^2$ disappears. What is left is a Riemann sum.

**2. What do the words tell me?**

- $n$ in front, $n$ terms → add $1$ to each
- $\frac kn$ → becomes $t$ from $0$ to $1$

**3. What do I want, and what is equal to what?**

- I want: The limit.
- **My strategy:** **General term $+1$, divide by $n^2$, integrate.**

**4. Which concept, and why?**

- Riemann sum: $\frac1n\sum f(\frac kn)\to\int_0^1f(t)\thinspace dt$

📖 **Not clear yet? Read:** [Lesson 14: Endless sums, and which tool?](./00-learn.md#14-endless-sums-and-which-tool) · [Integrals, Lesson 13: Without a formula: estimate, turn, go to infinity](../../../class-12/maths/07-integrals/00-learn.md#13-without-a-formula-estimate-turn-go-to-infinity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **General term $+1$, divide by $n^2$, integrate.**

**Step 1.** Term number $k$, plus $1$:

$$\frac{16k+(9-4k)n-3n^2}{4kn+3n^2}+1=\frac{\underbrace{16k+9n}_{\text{3n squared is gone}}}{4kn+3n^2}=\frac1n\cdot\frac{16t+9}{4t+3}$$

**Step 2.** Integral:

$$\int_0^1\Big(\underbrace{4}_{\text{from 16t + 12}}-\frac3{4t+3}\Big)dt=4-\tfrac34\ln\tfrac73$$

**✅ Answer.** (B) $4-\frac34\log_e\frac73$

**🔍 Does it make sense?** Last term: $k=n$: $\frac{25n-7n^2}{7n^2}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Letting each fraction go to $-1$ and saying $n-n=0$.
- **Remember:** Growing number of terms: Riemann sum.

</details>

---

<a id="ja7"></a>
### JA7 · A sine inside a sine

`JEE Advanced 2024 · Paper 2` · single correct · ★★☆

![JA7 A sine inside a sine](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$k\in\mathbb R$ and $\lim_{x\to0^+}\big(\sin(\sin kx)+\cos x+x\big)^{2/x}=e^6$. Then $k$ is

- **(A)** $1$
- **(B)** $2$
- **(C)** $3$
- **(D)** $4$

**What it tests:** Again one to the infinity.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The base goes to $1$. Only its terms of first order matter, because the exponent is $\frac2x$.

**2. What do the words tell me?**

- $\frac2x$ → only order $x$ survives

**3. What do I want, and what is equal to what?**

- I want: $k$.
- **My strategy:** **(base $-1)\cdot\frac2x$.**

**4. Which concept, and why?**

- one to the infinity: $\lim f^g$ with $f\to1$: $e^{\lim g(f-1)}$.
- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$

📖 **Not clear yet? Read:** [Lesson 11: One to the infinity](./00-learn.md#11-one-to-the-infinity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **(base $-1)\cdot\frac2x$.**

**Step 1.** First order:

$$\underbrace{kx}_{\text{sine in sine}}+\underbrace{0}_{\text{cos x - 1 is order two}}+\underbrace{x}_{\text{given}}=(k+1)x\ \Rightarrow\ 2(k+1)=6$$

**Step 2.** $k=2$

**✅ Answer.** (B) $2$

**🔍 Does it make sense?** $e^6$: exponent $2\cdot3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\cos x\approx1+x$.
- **Remember:** Exponent $\frac cx$: only first order counts.

</details>

---

<a id="ja8"></a>
### JA8 · Power against logarithm

`JEE Advanced 2024 · Paper 2` · one or more correct · ★★★

![JA8 Power against logarithm](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of all $(\alpha,\beta)$ with $\displaystyle\lim_{x\to\infty}\frac{\sin(x^2)\thinspace (\log_ex)^\alpha\thinspace \sin\big(\frac1{x^2}\big)}{x^{\alpha\beta}\thinspace (\log_e(1+x))^\beta}=0$. Which are true?

- **(A)** $(-1,3)\in S$
- **(B)** $(-1,1)\in S$
- **(C)** $(1,-1)\in S$
- **(D)** $(1,-2)\in S$

**What it tests:** Who wins the race?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** $\sin\frac1{x^2}$ is about $\frac1{x^2}$, $\sin(x^2)$ stays between $-1$ and $1$. What is left is a power of $x$ and a power of $\ln x$.

**2. What do the words tell me?**

- $x\to\infty$ → the power of $x$ decides; only if it is $0$, the log decides

**3. What do I want, and what is equal to what?**

- I want: Test four pairs.
- **My strategy:** **$\dfrac{(\ln x)^{\alpha-\beta}}{x^{\alpha\beta+2}}\to0$?**

**4. Which concept, and why?**

- race to infinity: Every power of $x$ beats every power of $\ln x$.

📖 **Not clear yet? Read:** [Lesson 6: Far, far away](./00-learn.md#6-far-far-away) · [Lesson 7: Caught in the middle](./00-learn.md#7-caught-in-the-middle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **$\dfrac{(\ln x)^{\alpha-\beta}}{x^{\alpha\beta+2}}\to0$?**

**Step 1.** Rule:

$$\underbrace{\alpha\beta+2\gt0}_{\text{x wins: in S}}\qquad\underbrace{\alpha\beta+2=0}_{\text{only if alpha is below beta}}\qquad\underbrace{\alpha\beta+2\lt0}_{\text{not in S}}$$

**Step 2.** (A) $-3+2\lt0$: **no**. (B) $-1+2\gt0$: **yes**. (C) $-1+2\gt0$: **yes**.

**Step 3.** (D) $-2+2=0$ and $\alpha-\beta=3\gt0$: $(\ln x)^3$ grows, **no**.

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** (D) is the border case on purpose ✓.

**🩺 Postmortem**

- **Where students slip:** (D): forgetting the logarithm when the power is $0$.
- **Remember:** Border case: the second strongest decides.

</details>

---

<a id="ja9"></a>
### JA9 · An integral below a limit

`JEE Advanced 2025 · Paper 1` · numerical value · ★★★

![JA9 An integral below a limit](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are real with $\displaystyle\lim_{x\to0}\frac1{x^3}\Big(\frac\alpha2\int_0^x\frac{dt}{1-t^2}+\beta x\cos x\Big)=2$. Find $\alpha+\beta$.

**What it tests:** Small t: expand under the integral.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** $\frac1{1-t^2}\approx1+t^2$. The integral is $x+\frac{x^3}3$. Then two orders, two equations.

**2. What do the words tell me?**

- divided by $x^3$ → order $x$ must vanish, order $x^3$ gives $2$

**3. What do I want, and what is equal to what?**

- I want: $\alpha+\beta$.
- **My strategy:** **Compare $x$ and $x^3$.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\cos x\approx1-\frac{x^2}2$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x+\frac{x^2}2$, $\ln(1+x)\approx x-\frac{x^2}2$
- finite limit: Denominator goes to $0$: then the numerator must go to $0$, order by order.

📖 **Not clear yet? Read:** [Lesson 12: Replace the function by a polynomial](./00-learn.md#12-replace-the-function-by-a-polynomial) · [Lesson 13: L'Hôpital: compare the speeds](./00-learn.md#13-lhôpital-compare-the-speeds)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Compare $x$ and $x^3$.**

**Step 1.** Orders:

$$\underbrace{\tfrac\alpha2+\beta=0}_{\text{order x}}\qquad\underbrace{\tfrac\alpha6-\tfrac\beta2=2}_{\text{order x cubed}}$$

**Step 2.** $\beta=-\frac\alpha2$:

$$\tfrac\alpha6+\tfrac\alpha4=\tfrac{5\alpha}{12}=2\ \Rightarrow\ \alpha=\tfrac{24}5,\ \beta=-\tfrac{12}5$$

**Step 3.** $\alpha+\beta=2.4$

**✅ Answer.** $2.40$

**🔍 Does it make sense?** The paper accepts $2.35$ to $2.45$ ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating to a logarithm first: right, but longer.
- **Remember:** Integral from $0$ to small $x$: expand inside.

</details>

---

<a id="ja10"></a>
### JA10 · A number nobody can write down

`JEE Advanced 2025 · Paper 2` · single correct · ★★★

![JA10 A number nobody can write down](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$x_0$ is the real number with $e^{x_0}+x_0=0$. For real $\alpha$ let $g(x)=\dfrac{3xe^x+3x-\alpha e^x-\alpha x}{3(e^x+1)}$. Which is true?

- **(A)** For $\alpha=2$, $\lim_{x\to x_0}\left|\frac{g(x)+e^{x_0}}{x-x_0}\right|=0$
- **(B)** For $\alpha=2$, the same limit is $1$
- **(C)** For $\alpha=3$, $\lim_{x\to x_0}\left|\frac{g(x)+e^{x_0}}{x-x_0}\right|=0$
- **(D)** For $\alpha=3$, the same limit is $\frac23$

**What it tests:** Split the fraction.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $3xe^x+3x=3x(e^x+1)$ cancels. The rest contains $e^x+x$, which is zero at $x_0$.

**2. What do the words tell me?**

- $e^{x_0}+x_0=0$ → $e^{x_0}=-x_0$
- limit over $x-x_0$ → a slope

**3. What do I want, and what is equal to what?**

- I want: The limits for $\alpha=2$ and $\alpha=3$.
- **My strategy:** **$g(x)=x-\frac\alpha3\cdot\frac{e^x+x}{e^x+1}$.**

**4. Which concept, and why?**

- slope at a zero: $\frac{h(x)}{x-x_0}\to h^\prime(x_0)$ if $h(x_0)=0$

📖 **Not clear yet? Read:** [Lesson 8: The slope at one point](./00-learn.md#8-the-slope-at-one-point) · [Lesson 13: L'Hôpital: compare the speeds](./00-learn.md#13-lhôpital-compare-the-speeds)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$g(x)=x-\frac\alpha3\cdot\frac{e^x+x}{e^x+1}$.**

**Step 1.** Top:

$$g(x)+e^{x_0}=\underbrace{x-x_0}_{\text{since e to x0 = -x0}}-\frac\alpha3\cdot\frac{e^x+x}{e^x+1}$$

**Step 2.** Divide:

$$1-\frac\alpha3\cdot\underbrace{\frac{(e^x+x)-0}{x-x_0}}_{\text{slope: e to x0 + 1}}\cdot\frac1{e^{x_0}+1}=1-\frac\alpha3$$

**Step 3.** $\alpha=3$: $0$. $\alpha=2$: $\frac13$.

**✅ Answer.** (C)

**🔍 Does it make sense?** $x_0$ itself ($-0.567$) is never needed ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $x_0$ numerically.
- **Remember:** Unknown number with an equation: use the equation.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2016 to 2025. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The question of 2016 is not in our paper folder and is retold from a well-known version. The papers up to 2024 were printed without answers, so these answers are our own work; for 2025 they were compared with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
