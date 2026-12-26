# Integrals — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) A logarithm over infinity · [JM2](#jm2) First find the function · [JM3](#jm3) Half the length · [JM4](#jm4) Odd part thrown away · [JM5](#jm5) Fourth roots · [JM6](#jm6) e to the x and a function with its slope · [JM7](#jm7) Two integrals of an unknown function · [JM8](#jm8) Steps that end early · [JM9](#jm9) By parts twice · [JM10](#jm10) Differentiate the equation

**🟥 JEE Advanced** — [JA1](#ja1) Estimate or calculate · [JA2](#ja2) Two unknown integrals cancel · [JA3](#ja3) A symmetric partner for sine squared · [JA4](#ja4) Mean values without the function · [JA5](#ja5) Staircase of a root · [JA6](#ja6) A function and its way back · [JA7](#ja7) A zigzag line · [JA8](#ja8) Sine squared under a half circle · [JA9](#ja9) Turn x over · [JA10](#ja10) Three to the x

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
| limits $a$ and $b$, two similar terms | mirror $x\to a+b-x$ |
| limits $-a$ and $a$ | odd part $0$, even part double |
| limits $\frac1a$ and $a$, or $0$ and $\infty$ | $x\to\frac1x$ |
| $[\ldots]$ | cut at the integers |
| moving limit | differentiate; put in the lower limit for a start value |
| $e^x(\ldots)$ | $F+F^\prime$ |
| function and inverse | big rectangle minus small one |
| $\sqrt{bx-x^2}$ | half circle |

Before you integrate: **look at the limits**. In most questions they tell you the trick.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · A logarithm over infinity

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★★☆

![JM1 A logarithm over infinity](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The value of $\int_0^\infty\frac{\log_ex}{x^2+4}\thinspace dx$ is

- **(A)** $\frac{\pi\log_e2}2$
- **(B)** $\frac{\pi\log_e2}4$
- **(C)** $1+\pi\log_e2$
- **(D)** $2+\pi\log_e2$

**What it tests:** First make $4$ into $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** With $x=2t$ the logarithm splits into $\ln2+\ln t$. The part with $\ln t$ is $0$: the piece from $0$ to $1$ and the piece from $1$ to $\infty$ cancel ($t\to\frac1t$).

**2. What do the words tell me?**

- $\int_0^\infty\frac{\ln t}{1+t^2}dt$ → $0$ by $t\to\frac1t$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **$x=2t$, split, one part is zero.**

**4. Which concept, and why?**

- substitution: New letter, new $dx$, new limits.
- turn over: $t\to\frac1t$ exchanges $(0,1)$ and $(1,\infty)$ and turns the sign of $\ln t$.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#12-clever-substitutions-and-powers) · [Lesson 13: Without a formula: estimate, turn, go to infinity](./00-learn.md#13-without-a-formula-estimate-turn-go-to-infinity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **$x=2t$, split, one part is zero.**

**Step 1.** New letter:

$$\int_0^\infty\frac{\ln2+\ln t}{4(1+t^2)}\thinspace 2\thinspace dt=\tfrac12\underbrace{\ln2\cdot\tfrac\pi2}_{\text{constant part}}+\tfrac12\cdot\underbrace{0}_{\text{log part}}$$

**Step 2.** Value $\frac{\pi\ln2}4$

**✅ Answer.** (B) $\frac{\pi\log_e2}4$

**🔍 Does it make sense?** With $1$ instead of $4$ the answer is $0$: then $\ln1=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Trying by parts: it goes round in circles.
- **Remember:** $\int_0^\infty$ with $x^2$ and a logarithm: $t\to\frac1t$.

</details>

---

<a id="jm2"></a>
### JM2 · First find the function

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★☆☆

![JM2 First find the function](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$f$ is a polynomial with $f(x^2+1)=x^4+5x^2+2$ for all real $x$. Then $\int_0^3f(x)\thinspace dx$ is

- **(A)** $\frac{33}2$
- **(B)** $\frac53$
- **(C)** $\frac{27}2$
- **(D)** $\frac{41}3$

**What it tests:** Rename the inside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Put $u=x^2+1$, so $x^2=u-1$. Then $f(u)$ is a simple quadratic. As it is a polynomial, the formula holds for all numbers, also below $1$.

**2. What do the words tell me?**

- $f(x^2+1)$ → $u=x^2+1$

**3. What do I want, and what is equal to what?**

- I want: The integral.
- **My strategy:** **$x^2=u-1$. Then integrate.**

**4. Which concept, and why?**

- substitution: New letter, new $dx$, new limits.

📖 **Not clear yet? Read:** [Lesson 7: With limits: the area](./00-learn.md#7-with-limits-the-area) · [Lesson 2: Substitution: the chain rule backwards](./00-learn.md#2-substitution-the-chain-rule-backwards)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$x^2=u-1$. Then integrate.**

**Step 1.** Function:

$$f(u)=\underbrace{(u-1)^2}_{\text{x to the fourth}}+\underbrace{5(u-1)}_{\text{5 x squared}}+2=u^2+3u-2$$

**Step 2.** Integral:

$$\underbrace{9}_{\text{27/3}}+\underbrace{\tfrac{27}2}_{\text{3 times 9/2}}-\underbrace{6}_{\text{2 times 3}}=\tfrac{33}2$$

**✅ Answer.** (A) $\frac{33}2$

**🔍 Does it make sense?** $f(1)=2$ and with $x=0$ the right side is $2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating $x^4+5x^2+2$ directly.
- **Remember:** Function of an expression: rename first.

</details>

---

<a id="jm3"></a>
### JM3 · Half the length

`JEE Main 2026 · 23 January, Shift 1` · single correct · ★☆☆

![JM3 Half the length](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The value of $\int_{\pi/24}^{5\pi/24}\frac{dx}{1+\sqrt[3]{\tan2x}}$ is

- **(A)** $\frac\pi3$
- **(B)** $\frac\pi{18}$
- **(C)** $\frac\pi6$
- **(D)** $\frac\pi{12}$

**What it tests:** Add the limits: $\frac\pi4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Mirror $x\to\frac\pi4-x$: $2x$ becomes $\frac\pi2-2x$, tangent becomes cotangent. The two fractions together are exactly $1$. So twice the integral is the length.

**2. What do the words tell me?**

- $\frac1{1+t}$ and $\frac1{1+\frac1t}$ → sum $1$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Mirror and add: half the length of the interval.**

**4. Which concept, and why?**

- mirror: $\int_a^bf(x)\thinspace dx=\int_a^bf(a+b-x)\thinspace dx$. Add both and hope for something simple.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#8-mirrors-that-solve-integrals)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Mirror and add: half the length of the interval.**

**Step 1.** Sum:

$$2I=\int\underbrace{\Big(\frac1{1+t}+\frac t{t+1}\Big)}_{\text{1}}dx=\underbrace{\frac{4\pi}{24}}_{\text{length}}$$

**Step 2.** $I=\frac\pi{12}$

**✅ Answer.** (D) $\frac\pi{12}$

**🔍 Does it make sense?** In the middle $\tan2x=1$: the function is $\frac12$ there ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\frac\pi2-x$: the limits do not fit.
- **Remember:** Mirror sum is $a+b$ of the limits.

</details>

---

<a id="jm4"></a>
### JM4 · Odd part thrown away

`JEE Main 2026 · 21 January, Shift 1` · single correct · ★★☆

![JM4 Odd part thrown away](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The value of $\int_{-\pi/6}^{\pi/6}\frac{\pi+4x^{11}}{1-\sin(\lvert x\rvert+\frac\pi6)}\thinspace dx$ is

- **(A)** $8\pi$
- **(B)** $4\pi$
- **(C)** $2\pi$
- **(D)** $6\pi$

**What it tests:** Limits $-a$ and $a$: look for odd and even.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The denominator is even. $4x^{11}$ is odd, so this part gives $0$. The rest is twice the right half, without bars.

**2. What do the words tell me?**

- $x^{11}$ over an even function → odd: $0$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Drop the odd part. Double the right half. Rationalise.**

**4. Which concept, and why?**

- odd and even: From $-a$ to $a$: odd part gives $0$, even part twice the right half.
- one minus sine: $\frac1{1-\sin u}=\frac{1+\sin u}{\cos^2u}=\sec^2u+\sec u\tan u$

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#8-mirrors-that-solve-integrals) · [Lesson 3: Powers of sine and cosine](./00-learn.md#3-powers-of-sine-and-cosine)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Drop the odd part. Double the right half. Rationalise.**

**Step 1.** Half:

$$I=2\pi\int_{\pi/6}^{\pi/3}\frac{du}{1-\sin u}=2\pi\big[\tan u+\sec u\big]_{\pi/6}^{\pi/3}$$

**Step 2.** Values:

$$2\pi\Big(\underbrace{\sqrt3+2}_{\text{60 degrees}}-\underbrace{\tfrac3{\sqrt3}}_{\text{30 degrees}}\Big)=4\pi$$

**✅ Answer.** (B) $4\pi$

**🔍 Does it make sense?** $\frac1{\sqrt3}+\frac2{\sqrt3}=\sqrt3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to shift the limits: $u=x+\frac\pi6$.
- **Remember:** Symmetric limits: odd part first.

</details>

---

<a id="jm5"></a>
### JM5 · Fourth roots

`JEE Main 2025 · 28 January, Shift 2` · single correct · ★★☆

![JM5 Fourth roots](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

If $f(x)=\int\frac{dx}{x^{1/4}(1+x^{1/4})}$ and $f(0)=-6$, then $f(1)$ is

- **(A)** $4(\log_e2-2)$
- **(B)** $\log_{e^2}2+2$
- **(C)** $2-\log e^2$
- **(D)** $4(\log_e2+2)$

**What it tests:** Make all roots disappear.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $x=t^4$ turns fourth roots into $t$. A simple fraction remains: divide first, then integrate.

**2. What do the words tell me?**

- roots of $x$ → $x=t^4$, $dx=4t^3dt$

**3. What do I want, and what is equal to what?**

- I want: $f(1)$.
- **My strategy:** **$x=t^4$, divide, use $f(0)$.**

**4. Which concept, and why?**

- substitution: New letter, new $dx$, new limits.

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#12-clever-substitutions-and-powers) · [Lesson 2: Substitution: the chain rule backwards](./00-learn.md#2-substitution-the-chain-rule-backwards)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$x=t^4$, divide, use $f(0)$.**

**Step 1.** New letter:

$$\int\frac{4t^3}{t(1+t)}dt=4\int\frac{t^2}{1+t}dt=4\int\Big(\underbrace{t-1+\frac1{1+t}}_{\text{divide}}\Big)dt$$

**Step 2.** So $f=2t^2-4t+4\ln(1+t)-6$. At $t=1$:

$$2-4+4\ln2-6=4(\ln2-2)$$

**✅ Answer.** (A) $4(\log_e2-2)$

**🔍 Does it make sense?** $t^2=(t-1)(t+1)+1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the constant $-6$.
- **Remember:** Top degree not smaller: divide first.

</details>

---

<a id="jm6"></a>
### JM6 · e to the x and a function with its slope

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM6 e to the x and a function with its slope](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

If $\int e^x\Big(\frac{x\sin^{-1}x}{\sqrt{1-x^2}}+\frac{\sin^{-1}x}{(1-x^2)^{3/2}}+\frac x{1-x^2}\Big)dx=g(x)+C$, then $g(\frac12)$ is

- **(A)** $\frac\pi6\sqrt{\frac e3}$
- **(B)** $\frac\pi6\sqrt{\frac e2}$
- **(C)** $\frac\pi4\sqrt{\frac e3}$
- **(D)** $\frac\pi4\sqrt{\frac e2}$

**What it tests:** Look for $F+F^\prime$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** With $e^x$ in front the bracket is nearly always a function plus its slope. Take the first term as $F$. Differentiate it: the other two terms appear.

**2. What do the words tell me?**

- $\int e^x(F+F^\prime)dx$ → $e^xF$

**3. What do I want, and what is equal to what?**

- I want: A value.
- **My strategy:** **Test $F=\frac{x\sin^{-1}x}{\sqrt{1-x^2}}$.**

**4. Which concept, and why?**

- e to the x rule: $(e^xF)^\prime=e^x(F+F^\prime)$
- slope of the fraction: $\Big(\frac x{\sqrt{1-x^2}}\Big)^\prime=\frac1{(1-x^2)^{3/2}}$

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#6-by-parts-two-areas-in-a-rectangle) · [Lesson 1: The way back](./00-learn.md#1-the-way-back)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Test $F=\frac{x\sin^{-1}x}{\sqrt{1-x^2}}$.**

**Step 1.** Slope:

$$F^\prime=\underbrace{\frac{\sin^{-1}x}{(1-x^2)^{3/2}}}_{\text{fraction moves}}+\underbrace{\frac x{\sqrt{1-x^2}}\cdot\frac1{\sqrt{1-x^2}}}_{\text{arc sine moves}}$$

It fits.

**Step 2.** $g=e^xF$:

$$g(\tfrac12)=\sqrt e\cdot\underbrace{\frac1{\sqrt3}}_{\text{x over root}}\cdot\frac\pi6=\frac\pi6\sqrt{\frac e3}$$

**✅ Answer.** (A) $\frac\pi6\sqrt{\frac e3}$

**🔍 Does it make sense?** $\frac{1/2}{\sqrt{3/4}}=\frac1{\sqrt3}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating three terms one by one.
- **Remember:** $e^x$ times a long bracket: $F+F^\prime$.

</details>

---

<a id="jm7"></a>
### JM7 · Two integrals of an unknown function

`JEE Main 2025 · 8 April, Shift 2` · single correct · ★★☆

![JM7 Two integrals of an unknown function](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$f$ is a positive function, $I_1=\int_{-1/2}^12x\thinspace f\big(2x(1-2x)\big)dx$ and $I_2=\int_{-1}^2f\big(x(1-x)\big)dx$. Then $\frac{I_2}{I_1}$ is

- **(A)** $12$
- **(B)** $9$
- **(C)** $6$
- **(D)** $4$

**What it tests:** Make the insides equal. Then a mirror.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** $u=2x$ gives the same inside and the same limits as $I_2$. The expression $u(1-u)$ does not change for $u\to1-u$. So the factor $u$ can be replaced by its mean $\frac12$.

**2. What do the words tell me?**

- unknown $f$ → only substitution and mirror can help

**3. What do I want, and what is equal to what?**

- I want: The ratio.
- **My strategy:** **$u=2x$, then $u\to1-u$, add.**

**4. Which concept, and why?**

- substitution: New letter, new $dx$, new limits.
- mirror: $\int_a^bf(x)\thinspace dx=\int_a^bf(a+b-x)\thinspace dx$. Add both and hope for something simple.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#8-mirrors-that-solve-integrals) · [Lesson 2: Substitution: the chain rule backwards](./00-learn.md#2-substitution-the-chain-rule-backwards)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **$u=2x$, then $u\to1-u$, add.**

**Step 1.** New letter:

$$I_1=\underbrace{\tfrac12}_{\text{dx}}\int_{-1}^2u\thinspace f(u(1-u))\thinspace du$$

**Step 2.** Mirror and add:

$$2J=\int_{-1}^2\underbrace{(u+1-u)}_{\text{1}}f\thinspace du=I_2\ \Rightarrow\ I_1=\tfrac12\cdot\tfrac12I_2$$

**Step 3.** Ratio $4$

**✅ Answer.** (D) $4$

**🔍 Does it make sense?** Test $f=1$: $I_1=1-\frac14=\frac34$, $I_2=3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the factor $\frac12$ from $dx$.
- **Remember:** Unknown function: test the result with $f=1$.

</details>

---

<a id="jm8"></a>
### JM8 · Steps that end early

`JEE Main 2025 · 2 April, Shift 1` · numerical value · ★★☆

![JM8 Steps that end early](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

If $\int_0^{e^3}\Big[\frac1{e^{x-1}}\Big]dx=\alpha-\log_e2$ ($[\cdot]$: greatest integer), find $\alpha^3$.

**What it tests:** Where is $e^{1-x}$ equal to $2$ and $1$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The function falls from $e=2.7$ to $0$. So the bracket is $2$, then $1$, then $0$ for the whole long rest. The limit $e^3$ is only decoration.

**2. What do the words tell me?**

- greatest integer of a falling function → cut where it equals an integer

**3. What do I want, and what is equal to what?**

- I want: $\alpha^3$.
- **My strategy:** **Cut at $e^{1-x}=2$ and $e^{1-x}=1$.**

**4. Which concept, and why?**

- steps: Greatest integer: cut the interval where the inside is an integer.

📖 **Not clear yet? Read:** [Lesson 9: Bars, brackets and periods](./00-learn.md#9-bars-brackets-and-periods)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Cut at $e^{1-x}=2$ and $e^{1-x}=1$.**

**Step 1.** Cuts: $x=1-\ln2$ and $x=1$.

**Step 2.** Area:

$$\underbrace{2(1-\ln2)}_{\text{height 2}}+\underbrace{1\cdot\ln2}_{\text{height 1}}+0=2-\ln2$$

**Step 3.** $\alpha=2$, $\alpha^3=8$

**✅ Answer.** $8$

**🔍 Does it make sense?** $2(0.307)+0.693=1.307=2-0.693$ ✓.

**🩺 Postmortem**

- **Where students slip:** Being afraid of the limit $e^3$.
- **Remember:** After $x=1$ the bracket is $0$.

</details>

---

<a id="jm9"></a>
### JM9 · By parts twice

`JEE Main 2025 · 28 January, Shift 2` · single correct · ★★☆

![JM9 By parts twice](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$f$ is twice differentiable, $f(2)=1$, $F(x)=x\thinspace f(x)$, $\int_0^2xF^\prime(x)\thinspace dx=6$ and $\int_0^2x^2F^{\prime\prime}(x)\thinspace dx=40$. Then $F^\prime(2)+\int_0^2F(x)\thinspace dx$ is

- **(A)** $13$
- **(B)** $11$
- **(C)** $9$
- **(D)** $15$

**What it tests:** You never need $f$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** By parts moves the slope away from $F$. The first integral gives $\int F$. The second gives $F^\prime(2)$, using the first again.

**2. What do the words tell me?**

- $\int xF^\prime$ → by parts: $\int F$ appears

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **By parts in both integrals.**

**4. Which concept, and why?**

- by parts: $\int u\thinspace v^\prime=uv-\int u^\prime v$

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#6-by-parts-two-areas-in-a-rectangle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **By parts in both integrals.**

**Step 1.** First:

$$\underbrace{2F(2)}_{\text{= 4}}-\int_0^2F=6\ \Rightarrow\ \int_0^2F=-2$$

**Step 2.** Second:

$$\underbrace{4F^\prime(2)}_{\text{border}}-2\underbrace{\int_0^2xF^\prime}_{\text{6}}=40\ \Rightarrow\ F^\prime(2)=13$$

**Step 3.** $13-2=11$

**✅ Answer.** (B) $11$

**🔍 Does it make sense?** $F(2)=2\cdot f(2)=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using $F(2)=1$ instead of $2$.
- **Remember:** $x^nF^{(n)}$ under the integral: by parts, step by step.

</details>

---

<a id="jm10"></a>
### JM10 · Differentiate the equation

`JEE Main 2025 · 2 April, Shift 2` · single correct · ★★☆

![JM10 Differentiate the equation](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$f:[1,\infty)\to[2,\infty)$ is differentiable and $10\int_1^xf(t)\thinspace dt=5xf(x)-x^5-9$ for all $x\ge1$. Then $f(3)$ is

- **(A)** $22$
- **(B)** $26$
- **(C)** $32$
- **(D)** $18$

**What it tests:** Remove the integral.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Differentiate both sides: the integral becomes $f(x)$. A simple differential equation is left. The start value comes from $x=1$, where the integral is zero.

**2. What do the words tell me?**

- integral with a moving limit → differentiate
- start value → put in the lower limit

**3. What do I want, and what is equal to what?**

- I want: $f(3)$.
- **My strategy:** **Differentiate. Divide by $x^2$. Start with $x=1$.**

**4. Which concept, and why?**

- moving limit: $\frac d{dx}\int_a^xf(t)\thinspace dt=f(x)$
- quotient: $\frac{xf^\prime-f}{x^2}=\big(\frac fx\big)^\prime$

📖 **Not clear yet? Read:** [Lesson 10: An integral with a moving limit](./00-learn.md#10-an-integral-with-a-moving-limit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Differentiate. Divide by $x^2$. Start with $x=1$.**

**Step 1.** Differentiate:

$$10f=\underbrace{5f+5xf^\prime}_{\text{product rule}}-5x^4\ \Rightarrow\ xf^\prime-f=x^4$$

**Step 2.** So $\big(\frac fx\big)^\prime=x^2$ and $f=\frac{x^4}3+cx$.

**Step 3.** $x=1$: $0=5f(1)-10$, $f(1)=2$, $c=\frac53$.

$$f(3)=27+5=32$$

**✅ Answer.** (C) $32$

**🔍 Does it make sense?** $f(1)=\frac13+\frac53=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the start value that is hidden in the equation.
- **Remember:** Put the lower limit in for $x$: the integral vanishes.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Estimate or calculate

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★☆

![JA1 Estimate or calculate](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Which inequalities are true?

- **(A)** $\int_0^1x\cos x\thinspace dx\ge\frac38$
- **(B)** $\int_0^1x\sin x\thinspace dx\ge\frac3{10}$
- **(C)** $\int_0^1x^2\cos x\thinspace dx\ge\frac12$
- **(D)** $\int_0^1x^2\sin x\thinspace dx\ge\frac29$

**What it tests:** The numbers $\frac38,\frac3{10},\frac29$ are hints.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** You can calculate all four by parts. Or use the first terms of the series: $\cos x\ge1-\frac{x^2}2$ and $\sin x\ge x-\frac{x^3}6$. Then only powers remain, and exactly the given numbers appear.

**2. What do the words tell me?**

- $\ge$ with a simple fraction → replace the function by a smaller polynomial

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Smaller polynomials, integrate powers.**

**4. Which concept, and why?**

- lower polynomials: For $x\ge0$: $\cos x\ge1-\frac{x^2}2$, $\sin x\ge x-\frac{x^3}6$.

📖 **Not clear yet? Read:** [Lesson 13: Without a formula: estimate, turn, go to infinity](./00-learn.md#13-without-a-formula-estimate-turn-go-to-infinity) · [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#6-by-parts-two-areas-in-a-rectangle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Smaller polynomials, integrate powers.**

**Step 1.** (A)

$$\int_0^1\Big(x-\frac{x^3}2\Big)dx=\tfrac12-\tfrac18=\tfrac38:\ \text{yes}$$

**Step 2.** (B)

$$\int_0^1\Big(x^2-\frac{x^4}6\Big)dx=\tfrac13-\tfrac1{30}=\tfrac3{10}:\ \text{yes}$$

**Step 3.** (D)

$$\int_0^1\Big(x^3-\frac{x^5}6\Big)dx=\tfrac14-\tfrac1{36}=\tfrac29:\ \text{yes}$$

**Step 4.** (C) $x^2\cos x\le x^2$, so at most $\frac13$: no.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** Exact values: $0.382,\ 0.301,\ 0.239,\ 0.223$ ✓.

**🩺 Postmortem**

- **Where students slip:** (C): not seeing that $\frac13$ is already too small.
- **Remember:** Inequality with an integral: compare the functions.

</details>

---

<a id="ja2"></a>
### JA2 · Two unknown integrals cancel

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA2 Two unknown integrals cancel](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$ has a continuous derivative, $f(\pi)=-6$, $F(x)=\int_0^xf(t)\thinspace dt$ and $\int_0^\pi\big(f^\prime(x)+F(x)\big)\cos x\thinspace dx=2$. Find $f(0)$.

**What it tests:** Bring both parts to $\int f\sin x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** By parts: in the first part take the slope away from $f$, in the second put a slope on $F$. Both times $\int f\sin x\thinspace dx$ appears, with opposite signs.

**2. What do the words tell me?**

- $f^\prime$ and $F$ together → by parts from both sides

**3. What do I want, and what is equal to what?**

- I want: $f(0)$.
- **My strategy:** **By parts twice. The unknown integrals cancel.**

**4. Which concept, and why?**

- by parts: $\int u\thinspace v^\prime=uv-\int u^\prime v$
- moving limit: $\frac d{dx}\int_a^xf(t)\thinspace dt=f(x)$

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#6-by-parts-two-areas-in-a-rectangle) · [Lesson 10: An integral with a moving limit](./00-learn.md#10-an-integral-with-a-moving-limit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **By parts twice. The unknown integrals cancel.**

**Step 1.** First:

$$\int_0^\pi f^\prime\cos x\thinspace dx=\underbrace{-f(\pi)-f(0)}_{\text{border}}+\int_0^\pi f\sin x\thinspace dx$$

**Step 2.** Second:

$$\int_0^\pi F\cos x\thinspace dx=\underbrace{0}_{\text{sin is 0 at both ends}}-\int_0^\pi f\sin x\thinspace dx$$

**Step 3.** Sum: $6-f(0)=2$, so $f(0)=4$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $\cos\pi=-1$ and $\cos0=1$ give the signs ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of the border: $f(\pi)\cos\pi=+6$.
- **Remember:** Unknown integral twice with opposite signs: do not calculate it.

</details>

---

<a id="ja3"></a>
### JA3 · A symmetric partner for sine squared

`JEE Advanced 2021 · Paper 2` · numerical value · ★★☆

![JA3 A symmetric partner for sine squared](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

On $[\frac\pi8,\frac{3\pi}8]$ let $g_1(x)=1$, $g_2(x)=\lvert4x-\pi\rvert$, $f(x)=\sin^2x$ and $S_i=\int_{\pi/8}^{3\pi/8}f(x)g_i(x)\thinspace dx$. Find $\frac{16S_1}\pi$ and $\frac{48S_2}{\pi^2}$.

**What it tests:** Everything is symmetric to $\frac\pi4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Mirror $x\to\frac\pi2-x$: $\sin^2$ becomes $\cos^2$, and $g_1,g_2$ do not change. So $\sin^2x$ can be replaced by its mean $\frac12$.

**2. What do the words tell me?**

- $\sin^2$ with a symmetric partner → replace by $\frac12$

**3. What do I want, and what is equal to what?**

- I want: Two numbers.
- **My strategy:** **$S_i=\frac12\int g_i$. The second is two triangles.**

**4. Which concept, and why?**

- mirror: $\int_a^bf(x)\thinspace dx=\int_a^bf(a+b-x)\thinspace dx$. Add both and hope for something simple.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#8-mirrors-that-solve-integrals) · [Lesson 9: Bars, brackets and periods](./00-learn.md#9-bars-brackets-and-periods)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **$S_i=\frac12\int g_i$. The second is two triangles.**

**Step 1.** First:

$$S_1=\tfrac12\cdot\underbrace{\tfrac\pi4}_{\text{length}}=\tfrac\pi8\ \Rightarrow\ \tfrac{16S_1}\pi=2$$

**Step 2.** Second: $g_2$ is $0$ at $\frac\pi4$ and $\frac\pi2$ at both ends.

$$S_2=\tfrac12\cdot2\cdot\underbrace{\tfrac12\cdot\tfrac\pi8\cdot\tfrac\pi2}_{\text{one triangle}}=\tfrac{\pi^2}{32}\ \Rightarrow\ \tfrac{48S_2}{\pi^2}=1.5$$

**✅ Answer.** $2$ and $1.5$

**🔍 Does it make sense?** $\frac\pi8+\frac{3\pi}8=\frac\pi2$: the mirror fits ✓.

**🩺 Postmortem**

- **Where students slip:** Splitting the bars and integrating by parts.
- **Remember:** $\sin^2$ on limits with sum $\frac\pi2$: $\frac12$.

> In the paper these were two questions with one stem.

</details>

---

<a id="ja4"></a>
### JA4 · Mean values without the function

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★★

![JA4 Mean values without the function](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$f:[-\frac\pi2,\frac\pi2]\to\mathbb R$ is continuous, $f(0)=1$ and $\int_0^{\pi/3}f(t)\thinspace dt=0$. Which are true?

- **(A)** $f(x)-3\cos3x=0$ has a solution in $(0,\frac\pi3)$
- **(B)** $f(x)-3\sin3x=-\frac6\pi$ has a solution in $(0,\frac\pi3)$
- **(C)** $\lim_{x\to0}\frac{x\int_0^xf(t)\thinspace dt}{1-e^{x^2}}=-1$
- **(D)** $\lim_{x\to0}\frac{\sin x\int_0^xf(t)\thinspace dt}{x^2}=-1$

**What it tests:** If the integral of $g$ is zero, $g$ has a zero.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** A continuous function takes its mean value somewhere. So integrate the left side of each equation and compare. For the limits use: near $0$ the integral is about $x\cdot f(0)=x$.

**2. What do the words tell me?**

- has at least one solution → mean value of the left side
- $\int_0^xf$ for small $x$ → $x\thinspace f(0)=x$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Integrals over $(0,\frac\pi3)$ for (A), (B). Small $x$ for (C), (D).**

**4. Which concept, and why?**

- mean value: There is $c$ with $g(c)=\frac1{b-a}\int_a^bg$.
- moving limit: $\frac d{dx}\int_a^xf(t)\thinspace dt=f(x)$

📖 **Not clear yet? Read:** [Lesson 13: Without a formula: estimate, turn, go to infinity](./00-learn.md#13-without-a-formula-estimate-turn-go-to-infinity) · [Lesson 10: An integral with a moving limit](./00-learn.md#10-an-integral-with-a-moving-limit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Integrals over $(0,\frac\pi3)$ for (A), (B). Small $x$ for (C), (D).**

**Step 1.** (A)

$$\int_0^{\pi/3}(f-3\cos3x)dx=0-\underbrace{[\sin3x]}_{\text{0}}=0:\ \text{yes}$$

**Step 2.** (B)

$$\int_0^{\pi/3}(f-3\sin3x)dx=\underbrace{[\cos3x]}_{\text{-1 - 1}}=-2,\quad\text{mean }\frac{-2}{\pi/3}=-\frac6\pi:\ \text{yes}$$

**Step 3.** (C) $\frac{x\cdot x}{-x^2}=-1$: yes. (D) $\frac{x\cdot x}{x^2}=1$: no.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $1-e^{x^2}\approx-x^2$ ✓.

**🩺 Postmortem**

- **Where students slip:** (D): copying the sign from (C).
- **Remember:** Unknown function: mean value and small $x$ are your tools.

</details>

---

<a id="ja5"></a>
### JA5 · Staircase of a root

`JEE Advanced 2021 · Paper 2` · numerical value · ★★☆

![JA5 Staircase of a root](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

If $I=\int_0^{10}\Big[\sqrt{\frac{10x}{x+1}}\Big]dx$ ($[\cdot]$: greatest integer), find $9I$.

**What it tests:** Where does the root reach $1$, $2$, $3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The root only rises and stays below $\sqrt{10}=3.16$. For each step count the length on which it is at least $1$, at least $2$, at least $3$. Add these lengths.

**2. What do the words tell me?**

- integral of a rising staircase → sum of the lengths "at least $k$"

**3. What do I want, and what is equal to what?**

- I want: $9I$.
- **My strategy:** **Solve $\frac{10x}{x+1}=1,4,9$. Add three lengths.**

**4. Which concept, and why?**

- steps: Greatest integer: cut the interval where the inside is an integer.

📖 **Not clear yet? Read:** [Lesson 9: Bars, brackets and periods](./00-learn.md#9-bars-brackets-and-periods)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Solve $\frac{10x}{x+1}=1,4,9$. Add three lengths.**

**Step 1.** Steps: $10x=k^2(x+1)$ gives $x=\frac{k^2}{10-k^2}$: $\frac19,\ \frac23,\ 9$.

**Step 2.** Lengths:

$$I=\underbrace{(10-\tfrac19)}_{\text{at least 1}}+\underbrace{(10-\tfrac23)}_{\text{at least 2}}+\underbrace{(10-9)}_{\text{at least 3}}=\tfrac{182}9$$

**Step 3.** $9I=182$

**✅ Answer.** $182$

**🔍 Does it make sense?** At $x=10$: $\sqrt{9.09}=3.01$: just above $3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using the values $1,2,3$ with wrong pieces.
- **Remember:** "At least" lengths: no subtraction of neighbours needed.

</details>

---

<a id="ja6"></a>
### JA6 · A function and its way back

`JEE Advanced 2022 · Paper 2` · numerical value · ★★★

![JA6 A function and its way back](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

Find the greatest integer less than or equal to $\int_1^2\log_2(x^3+1)\thinspace dx+\int_1^{\log_29}(2^x-1)^{1/3}dx$.

**What it tests:** The second function is the inverse of the first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** $y=\log_2(x^3+1)$ gives $x=(2^y-1)^{1/3}$. The two areas together fill a big rectangle without a small one. No integration.

**2. What do the words tell me?**

- limits $1,2$ and $1,\log_29$ → $f(1)=1$, $f(2)=\log_29$

**3. What do I want, and what is equal to what?**

- I want: The integer part.
- **My strategy:** **Big rectangle minus small rectangle.**

**4. Which concept, and why?**

- function and inverse: $\int_a^bf+\int_{f(a)}^{f(b)}f^{-1}=b\thinspace f(b)-a\thinspace f(a)$

📖 **Not clear yet? Read:** [Lesson 6: By parts: two areas in a rectangle](./00-learn.md#6-by-parts-two-areas-in-a-rectangle) · [Lesson 13: Without a formula: estimate, turn, go to infinity](./00-learn.md#13-without-a-formula-estimate-turn-go-to-infinity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Big rectangle minus small rectangle.**

**Step 1.** Check: $\log_2(1+1)=1$, $\log_2(8+1)=\log_29$.

**Step 2.** Sum:

$$\underbrace{2\log_29}_{\text{big rectangle}}-\underbrace{1\cdot1}_{\text{small rectangle}}=6.34-1=5.34\ \Rightarrow\ 5$$

**✅ Answer.** $5$

**🔍 Does it make sense?** $\log_29=3.17$ ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to integrate $\log_2(x^3+1)$.
- **Remember:** Two strange integrals with fitting limits: inverse functions.

</details>

---

<a id="ja7"></a>
### JA7 · A zigzag line

`JEE Advanced 2024 · Paper 2` · numerical value · ★★★

![JA7 A zigzag line](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$f:[1,\infty)\to\mathbb R$ has $f(2n-1)=(-1)^{n+1}2$ for $n=1,2,3,\ldots$ and is a straight line between neighbouring odd numbers. $g(x)=\int_1^xf(t)\thinspace dt$ for $x\gt1$. $\alpha$ is the number of solutions of $g(x)=0$ in $(1,8]$ and $\beta=\lim_{x\to1^+}\frac{g(x)}{x-1}$. Find $\alpha+\beta$.

**What it tests:** Translate the formula into a picture.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The values at $1,3,5,7$ are $2,-2,2,-2$. The long formula in the paper is only the line between two points. Then count triangles.

**2. What do the words tell me?**

- $g(x)=0$ → areas above and below are equal
- $\beta$ → slope of $g$ at $1$: $f(1)$

**3. What do I want, and what is equal to what?**

- I want: $\alpha+\beta$.
- **My strategy:** **Draw the zigzag. Add areas of triangles.**

**4. Which concept, and why?**

- moving limit: $\frac d{dx}\int_a^xf(t)\thinspace dt=f(x)$
- area with sign: above the axis plus, below minus.

📖 **Not clear yet? Read:** [Lesson 7: With limits: the area](./00-learn.md#7-with-limits-the-area) · [Lesson 10: An integral with a moving limit](./00-learn.md#10-an-integral-with-a-moving-limit)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Draw the zigzag. Add areas of triangles.**

**Step 1.** From $1$ to $3$:

$$\underbrace{+1}_{\text{triangle to 2}}\underbrace{-1}_{\text{triangle to 3}}=0\ \Rightarrow\ g(3)=0$$

**Step 2.** Then $-1+1=0$ at $5$, $+1-1=0$ at $7$. Between these places $g$ is not zero, after $7$ it goes down to $-1$ at $8$.

**Step 3.** $\alpha=3$, $\beta=f(1)=2$: $5$

**✅ Answer.** $5$

**🔍 Does it make sense?** $g(2)=1$, $g(4)=-1$, $g(6)=1$, $g(8)=-1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $x=1$: it does not belong to $(1,8]$.
- **Remember:** Heavy formula: calculate three values and draw.

</details>

---

<a id="ja8"></a>
### JA8 · Sine squared under a half circle

`JEE Advanced 2024 · Paper 2` · numerical value · ★★☆

![JA8 Sine squared under a half circle](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

On $[0,\frac\pi2]$ let $f(x)=\sin^2x$ and $g(x)=\sqrt{\frac{\pi x}2-x^2}$. Find $2\int_0^{\pi/2}f(x)g(x)\thinspace dx-\int_0^{\pi/2}g(x)\thinspace dx$ and $\frac{16}{\pi^3}\int_0^{\pi/2}f(x)g(x)\thinspace dx$.

**What it tests:** $g$ is symmetric. It is even a half circle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** $x(\frac\pi2-x)$ does not change for $x\to\frac\pi2-x$. So $\sin^2x$ may be replaced by $\frac12$, as in the question of 2021. And $y^2=\frac{\pi x}2-x^2$ is a circle with radius $\frac\pi4$.

**2. What do the words tell me?**

- $\sqrt{bx-x^2}$ → half circle with diameter $b$

**3. What do I want, and what is equal to what?**

- I want: Two numbers.
- **My strategy:** **Mean $\frac12$. Then the area of a half circle.**

**4. Which concept, and why?**

- mirror: $\int_a^bf(x)\thinspace dx=\int_a^bf(a+b-x)\thinspace dx$. Add both and hope for something simple.
- half circle: area $\frac{\pi r^2}2$

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#8-mirrors-that-solve-integrals) · [Lesson 4: Quadratics: complete the square](./00-learn.md#4-quadratics-complete-the-square)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Mean $\frac12$. Then the area of a half circle.**

**Step 1.** Mirror:

$$\int fg=\tfrac12\int g\ \Rightarrow\ \text{first answer }0$$

**Step 2.** Area:

$$\int g=\frac\pi2\cdot\underbrace{\Big(\frac\pi4\Big)^2}_{\text{radius squared}}=\frac{\pi^3}{32}$$

**Step 3.** Second:

$$\frac{16}{\pi^3}\cdot\frac12\cdot\frac{\pi^3}{32}=\frac14$$

**✅ Answer.** $0$ and $0.25$

**🔍 Does it make sense?** $(x-\frac\pi4)^2+y^2=\frac{\pi^2}{16}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Substituting $x=\frac\pi4+\frac\pi4\sin t$: right, but not needed.
- **Remember:** Root of a quadratic: think of a circle.

> In the paper these were two questions with one paragraph.

</details>

---

<a id="ja9"></a>
### JA9 · Turn x over

`JEE Advanced 2025 · Paper 2` · numerical value · ★★★

![JA9 Turn x over](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

If $\alpha=\int_{1/2}^2\frac{\tan^{-1}x}{2x^2-3x+2}\thinspace dx$, find the value of $\sqrt7\tan\Big(\frac{2\alpha\sqrt7}\pi\Big)$.

**What it tests:** Limits $\frac12$ and $2$: use $x\to\frac1x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The quadratic $2,-3,2$ reads the same from both sides, so it survives $x\to\frac1x$. And $\tan^{-1}x+\tan^{-1}\frac1x=\frac\pi2$. Add: the arctangent disappears.

**2. What do the words tell me?**

- limits $\frac1a$ and $a$ → $x\to\frac1x$
- the strange final expression → made so that the $\pi$ cancels

**3. What do I want, and what is equal to what?**

- I want: The number.
- **My strategy:** **Turn over, add, then complete the square.**

**4. Which concept, and why?**

- substitution: New letter, new $dx$, new limits.
- complete the square: $2x^2-3x+2=\frac{(4x-3)^2+7}8$

📖 **Not clear yet? Read:** [Lesson 12: Clever substitutions and powers](./00-learn.md#12-clever-substitutions-and-powers) · [Lesson 4: Quadratics: complete the square](./00-learn.md#4-quadratics-complete-the-square)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Turn over, add, then complete the square.**

**Step 1.** Add:

$$2\alpha=\underbrace{\frac\pi2}_{\text{sum of the arctangents}}\int_{1/2}^2\frac{dx}{2x^2-3x+2}$$

**Step 2.** Integral:

$$\int_{1/2}^2\frac{8\thinspace dx}{(4x-3)^2+7}=\frac2{\sqrt7}\Big[\tan^{-1}\frac{4x-3}{\sqrt7}\Big]_{1/2}^2$$

**Step 3.** So

$$\frac{2\alpha\sqrt7}\pi=\underbrace{\tan^{-1}\tfrac5{\sqrt7}}_{\text{x = 2}}+\underbrace{\tan^{-1}\tfrac1{\sqrt7}}_{\text{x = 1/2}}$$

**Step 4.** Tangent:

$$\frac{6/\sqrt7}{1-\frac57}=\frac{21}{\sqrt7}\ \Rightarrow\ 21$$

**✅ Answer.** $21$

**🔍 Does it make sense?** The paper prints $21$ ✓.

**🩺 Postmortem**

- **Where students slip:** By parts: the arctangent stays.
- **Remember:** Coefficients symmetric and limits $\frac1a,a$: turn over.

</details>

---

<a id="ja10"></a>
### JA10 · Three to the x

`JEE Advanced 2026 · Paper 2` · single correct · ★☆☆

![JA10 Three to the x](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

The value of $\int_0^2\frac1{3^x+3}\thinspace dx$ is

- **(A)** $\frac12$
- **(B)** $\frac13$
- **(C)** $\frac{\log_e3}3$
- **(D)** $\frac{\log_e3}2$

**What it tests:** The limits add up to $2$, and $3=3^1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Mirror $x\to2-x$. The new fraction has the same denominator after you multiply by $3^x$. The sum is a constant.

**2. What do the words tell me?**

- $\frac1{a^x+\sqrt{a^c}}$ → mirror $x\to c-x$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Mirror and add.**

**4. Which concept, and why?**

- mirror: $\int_a^bf(x)\thinspace dx=\int_a^bf(a+b-x)\thinspace dx$. Add both and hope for something simple.

📖 **Not clear yet? Read:** [Lesson 8: Mirrors that solve integrals](./00-learn.md#8-mirrors-that-solve-integrals)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Mirror and add.**

**Step 1.** Mirror:

$$\frac1{3^{2-x}+3}=\frac{3^x}{\underbrace{9+3\cdot3^x}_{\text{times 3 to the x}}}=\frac{3^x}{3\thinspace (3+3^x)}$$

**Step 2.** Sum:

$$\frac{3+3^x}{3\thinspace (3^x+3)}=\frac13\ \Rightarrow\ 2I=2\cdot\tfrac13,\ I=\tfrac13$$

**✅ Answer.** (B) $\frac13$

**🔍 Does it make sense?** Middle value at $x=1$: $\frac16$, times length $2$ ✓. The paper prints B.

**🩺 Postmortem**

- **Where students slip:** Substituting $t=3^x$: right, but long.
- **Remember:** Quick value: middle times length for such pairs.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers of 2020 to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
