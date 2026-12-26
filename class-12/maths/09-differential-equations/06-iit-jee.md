# Differential Equations — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Quotient with x · [JM2](#jm2) Root of x squared plus y squared · [JM3](#jm3) Read the product backwards · [JM4](#jm4) Quotient, then a maximum · [JM5](#jm5) Sine as the new variable · [JM6](#jm6) Second derivative equals the function · [JM7](#jm7) An integral hides the equation · [JM8](#jm8) Quotient with x squared · [JM9](#jm9) Turn it round · [JM10](#jm10) The magic factor is a root

**🟥 JEE Advanced** — [JA1](#ja1) Does the sign of b matter? · [JA2](#ja2) Which functions are solutions? · [JA3](#ja3) Between zero and four · [JA4](#ja4) What stays after a long time · [JA5](#ja5) From an integral to a logarithm · [JA6](#ja6) Maximum in the middle · [JA7](#ja7) A limit is a derivative · [JA8](#ja8) Squares with x and y · [JA9](#ja9) Sort the exponentials · [JA10](#ja10) Solve, then study the curve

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
| $xy^\prime-y$ | $x^2\big(\frac yx\big)^\prime$ |
| $uy^\prime+u^\prime y$ | $(uy)^\prime$ |
| all terms of the same degree | $y=vx$ |
| $y^\prime+Py=Q$ | factor $e^{\int P}$ |
| $x$ simple, $y$ complicated | equation for $x(y)$ |
| integral with a moving limit | differentiate; start value at the lower limit |
| $f^{\prime\prime}=f$ | $Ae^x+Be^{-x}$ |
| limit $t\to x$ | slopes with respect to $t$ |

Look at the **left side first**. Very often it is already a product rule or a quotient rule, and you need no method at all.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Quotient with x

`JEE Main 2026 · 28 January, Shift 2` · single correct · ★★☆

![JM1 Quotient with x](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$y$ is the solution of $x\frac{dy}{dx}-y=x^2\cot x$, $x\in(0,\pi)$, with $y(\frac\pi2)=\frac\pi2$. Then $6y(\frac\pi6)-8y(\frac\pi4)$ is

- **(A)** $-3\pi$
- **(B)** $3\pi$
- **(C)** $-\pi$
- **(D)** $\pi$

**What it tests:** $xy^\prime-y$ is the top of a quotient rule.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Divide by $x^2$. The left side becomes $\big(\frac yx\big)^\prime$, the right side only $\cot x$.

**2. What do the words tell me?**

- $xy^\prime-y$ → $x^2\big(\frac yx\big)^\prime$

**3. What do I want, and what is equal to what?**

- I want: A number.
- **My strategy:** **Divide by $x^2$, integrate, use the start value.**

**4. Which concept, and why?**

- quotient: $\Big(\frac y{u}\Big)^\prime=\frac{u\thinspace y^\prime-u^\prime y}{u^2}$

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Divide by $x^2$, integrate, use the start value.**

**Step 1.** 

$$\underbrace{\Big(\frac yx\Big)^\prime}_{\text{left side over x squared}}=\cot x\ \Rightarrow\ \frac yx=\ln\sin x+c$$

**Step 2.** Start: $1=0+c$. So $y=x(1+\ln\sin x)$.

**Step 3.** Values:

$$\underbrace{\pi(1-\ln2)}_{\text{6 y(pi/6)}}-\underbrace{2\pi(1-\tfrac12\ln2)}_{\text{8 y(pi/4)}}=-\pi$$

**✅ Answer.** (C) $-\pi$

**🔍 Does it make sense?** The logarithms cancel: a good sign ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to multiply $c$ with $x$.
- **Remember:** $xy^\prime-y$: divide by $x^2$.

</details>

---

<a id="jm2"></a>
### JM2 · Root of x squared plus y squared

`JEE Main 2026 · 22 January, Shift 1` · single correct · ★★☆

![JM2 Root of x squared plus y squared](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The solution curve of $x\thinspace dy-y\thinspace dx=\sqrt{x^2+y^2}\thinspace dx$, $x\gt0$, satisfies $y(1)=0$. Then $y(3)$ is

- **(A)** $6$
- **(B)** $4$
- **(C)** $1$
- **(D)** $2$

**What it tests:** All terms have degree one.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Put $y=vx$. The $x$ comes out of the root, and the variables separate.

**2. What do the words tell me?**

- same degree everywhere → $y=vx$

**3. What do I want, and what is equal to what?**

- I want: $y(3)$.
- **My strategy:** **$y=vx$, separate, use $y(1)=0$.**

**4. Which concept, and why?**

- equal degrees: $y=vx$, $y^\prime=v+xv^\prime$
- integral: $\int\frac{dv}{\sqrt{1+v^2}}=\ln(v+\sqrt{1+v^2})$

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#5-equal-degrees-and-sums-inside)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$y=vx$, separate, use $y(1)=0$.**

**Step 1.** New:

$$x\thinspace v^\prime=\underbrace{\sqrt{1+v^2}}_{\text{x is out}}\ \Rightarrow\ v+\sqrt{1+v^2}=\underbrace{x}_{\text{constant is 1}}$$

**Step 2.** $x=3$: $\sqrt{1+v^2}=3-v$ gives $1=9-6v$, $v=\frac43$.

**Step 3.** $y=3\cdot\frac43=4$

**✅ Answer.** (B) $4$

**🔍 Does it make sense?** $\frac43+\frac53=3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $v$ instead of $y=vx$.
- **Remember:** Triangle $3,4,5$ appears: expected for such roots.

</details>

---

<a id="jm3"></a>
### JM3 · Read the product backwards

`JEE Main 2026 · 23 January, Shift 1` · single correct · ★☆☆

![JM3 Read the product backwards](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$y$ is the solution of $x^4dy+(4x^3y+2\sin x)dx=0$, $x\gt0$, $y(\frac\pi2)=0$. Then $\pi^4y(\frac\pi3)$ is

- **(A)** $92$
- **(B)** $72$
- **(C)** $64$
- **(D)** $81$

**What it tests:** $x^4$ and its slope $4x^3$ stand there.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** $x^4y^\prime+4x^3y$ is exactly $(x^4y)^\prime$. No magic factor is needed.

**2. What do the words tell me?**

- $u\thinspace y^\prime+u^\prime y$ → $(uy)^\prime$

**3. What do I want, and what is equal to what?**

- I want: A number.
- **My strategy:** **$(x^4y)^\prime=-2\sin x$.**

**4. Which concept, and why?**

- product rule backwards: $(uy)^\prime=uy^\prime+u^\prime y$

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor) · [Lesson 4: Separate](./00-learn.md#4-separate)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **$(x^4y)^\prime=-2\sin x$.**

**Step 1.** Integrate:

$$x^4y=2\cos x+\underbrace{c}_{\text{0, from the start value}}$$

**Step 2.** $x=\frac\pi3$:

$$y=\frac{\underbrace{1}_{\text{2 cos 60}}}{(\pi/3)^4}=\frac{81}{\pi^4}\ \Rightarrow\ 81$$

**✅ Answer.** (D) $81$

**🔍 Does it make sense?** $2\cos\frac\pi2=0$: $c=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $x^4$ and then searching the factor: a detour.
- **Remember:** First look whether the left side is already a derivative.

</details>

---

<a id="jm4"></a>
### JM4 · Quotient, then a maximum

`JEE Main 2026 · 23 January, Shift 2` · numerical value · ★★☆

![JM4 Quotient, then a maximum](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The curve $y=f(x)$ satisfies $(x^2-4)y^\prime-2xy+2x(4-x^2)^2=0$ for $x\gt2$ and passes through $(3,15)$. Find the local maximum value of $f$.

**What it tests:** $2x$ is the slope of $x^2-4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The first two terms are the top of a quotient rule with $u=x^2-4$. After division by $u^2$ the last term is only $2x$. Then $f$ is a parabola in $x^2$.

**2. What do the words tell me?**

- $uy^\prime-u^\prime y$ → $u^2\big(\frac yu\big)^\prime$

**3. What do I want, and what is equal to what?**

- I want: The maximum.
- **My strategy:** **Divide by $(x^2-4)^2$. Then a parabola in $s=x^2$.**

**4. Which concept, and why?**

- quotient: $\Big(\frac y{u}\Big)^\prime=\frac{u\thinspace y^\prime-u^\prime y}{u^2}$

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Divide by $(x^2-4)^2$. Then a parabola in $s=x^2$.**

**Step 1.** 

$$\Big(\frac y{x^2-4}\Big)^\prime=-2x\ \Rightarrow\ y=(x^2-4)(c-x^2)$$

**Step 2.** Start: $15=5(c-9)$, $c=12$.

**Step 3.** With $s=x^2$: $(s-4)(12-s)$ is largest in the middle $s=\underbrace{8}_{\text{between 4 and 12}}$: $4\cdot4=16$.

**✅ Answer.** $16$

**🔍 Does it make sense?** $x=\sqrt8=2.83\gt2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Differentiating again instead of using the parabola.
- **Remember:** Product $(s-a)(b-s)$: maximum in the middle.

</details>

---

<a id="jm5"></a>
### JM5 · Sine as the new variable

`JEE Main 2026 · 21 January, Shift 2` · single correct · ★★☆

![JM5 Sine as the new variable](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$y$ is the solution of $\sec x\frac{dy}{dx}-2y=2+3\sin x$, $x\in(-\frac\pi2,\frac\pi2)$, $y(0)=-\frac74$. Then $y(\frac\pi6)$ is

- **(A)** $-\frac52$
- **(B)** $-3\sqrt2-7$
- **(C)** $-\frac54$
- **(D)** $-3\sqrt3-7$

**What it tests:** $\sec x\frac{dy}{dx}$ is $\frac{dy}{ds}$ with $s=\sin x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The equation becomes $\frac{dy}{ds}-2y=2+3s$. Try a straight line $y=as+b$: it fits, and it even has the right start value. So the exponential part is zero.

**2. What do the words tell me?**

- $\frac1{\cos x}\frac{dy}{dx}$ → derivative with respect to $\sin x$

**3. What do I want, and what is equal to what?**

- I want: A value.
- **My strategy:** **$s=\sin x$. Try a line.**

**4. Which concept, and why?**

- linear equation: $y^\prime+Py=Q$: multiply by $e^{\int P\thinspace dx}$. Then the left side is one derivative.
- special solution: Right side a line: try a line.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor) · [Lesson 10: Hidden linear equations](./00-learn.md#10-hidden-linear-equations)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$s=\sin x$. Try a line.**

**Step 1.** Line $as+b$:

$$a-2(as+b)=2+3s\ \Rightarrow\ \underbrace{a=-\tfrac32}_{\text{from s}},\ \underbrace{b=-\tfrac74}_{\text{from the constants}}$$

**Step 2.** Start: $y(0)=b=-\frac74$: exactly the line, no $Ce^{2s}$.

**Step 3.** $s=\frac12$: $-\frac34-\frac74=-\frac52$

**✅ Answer.** (A) $-\frac52$

**🔍 Does it make sense?** $a-2b=-\frac32+\frac72=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the integral of $e^{-2s}(2+3s)$: right, but longer.
- **Remember:** A strange start value is a hint: the constant is $0$.

</details>

---

<a id="jm6"></a>
### JM6 · Second derivative equals the function

`JEE Main 2025 · 2 April, Shift 1` · numerical value · ★★☆

![JM6 Second derivative equals the function](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$ is odd and thrice differentiable, $f^\prime(x)\ge0$, $f^{\prime\prime}(x)=f(x)$, $f(0)=0$, $f^\prime(0)=3$. Find $9f(\log_e3)$.

**What it tests:** Which functions are their own second derivative?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** $e^x$ and $e^{-x}$. So $f=Ae^x+Be^{-x}$. Two start values give $A$ and $B$.

**2. What do the words tell me?**

- $f^{\prime\prime}=f$ → $f=Ae^x+Be^{-x}$

**3. What do I want, and what is equal to what?**

- I want: $9f(\log_e3)$.
- **My strategy:** **Mix of $e^x$ and $e^{-x}$.**

**4. Which concept, and why?**

- two start values: $f(0)=A+B$, $f^\prime(0)=A-B$

📖 **Not clear yet? Read:** [Lesson 13: Integrals and second derivatives](./00-learn.md#13-integrals-and-second-derivatives)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Mix of $e^x$ and $e^{-x}$.**

**Step 1.** $A+B=0$, $A-B=3$: $f=\frac32(e^x-e^{-x})$.

**Step 2.** $x=\ln3$:

$$9\cdot\tfrac32\Big(\underbrace{3}_{\text{e to ln 3}}-\underbrace{\tfrac13}_{\text{e to minus ln 3}}\Big)=36$$

**✅ Answer.** $36$

**🔍 Does it make sense?** $f$ is odd and rises ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\sin x$: there $f^{\prime\prime}=-f$.
- **Remember:** $f^{\prime\prime}=f$: $e^x,e^{-x}$. $f^{\prime\prime}=-f$: sine, cosine.

</details>

---

<a id="jm7"></a>
### JM7 · An integral hides the equation

`JEE Main 2025 · 24 January, Shift 1` · numerical value · ★★★

![JM7 An integral hides the equation](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$f$ is differentiable with $2(x+2)^2f(x)-3(x+2)^2=10\int_0^x(t+2)f(t)\thinspace dt$ for $x\ge0$. Find $f(2)$.

**What it tests:** Differentiate. Start value from $x=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** After differentiating, a factor $(x+2)$ goes out everywhere. The rest separates.

**2. What do the words tell me?**

- integral with a moving limit → differentiate once
- start value → put $x=0$

**3. What do I want, and what is equal to what?**

- I want: $f(2)$.
- **My strategy:** **Differentiate, cancel, separate.**

**4. Which concept, and why?**

- separate: all $y$ to one side, all $x$ to the other, integrate both.
- start value: at the lower limit the integral is $0$.

📖 **Not clear yet? Read:** [Lesson 13: Integrals and second derivatives](./00-learn.md#13-integrals-and-second-derivatives) · [Lesson 4: Separate](./00-learn.md#4-separate)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Differentiate, cancel, separate.**

**Step 1.** $x=0$: $8f(0)-12=0$, $f(0)=\frac32$.

**Step 2.** Differentiate and divide by $(x+2)$:

$$\underbrace{4f+2(x+2)f^\prime}_{\text{product rule}}-6=10f\ \Rightarrow\ \frac{f^\prime}{f+1}=\frac3{x+2}$$

**Step 3.** So $f+1=C(x+2)^3$, $C=\frac{5/2}8=\frac5{16}$.

$$f(2)=\tfrac5{16}\cdot64-1=19$$

**✅ Answer.** $19$

**🔍 Does it make sense?** $f+1$ grows with the factor $2^3=8$: from $\frac52$ to $20$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $-1$ at the end.
- **Remember:** Integral equation: slope and one start value.

</details>

---

<a id="jm8"></a>
### JM8 · Quotient with x squared

`JEE Main 2025 · 24 January, Shift 2` · single correct · ★☆☆

![JM8 Quotient with x squared](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$f:(0,\infty)\to\mathbb R$ satisfies $x^2f^\prime(x)=2xf(x)+3$ and $f(1)=4$. Then $2f(2)$ is

- **(A)** $19$
- **(B)** $23$
- **(C)** $29$
- **(D)** $39$

**What it tests:** $2x$ is the slope of $x^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Bring $2xf$ to the left: the top of a quotient rule with $x^2$ below. Divide by $x^4$.

**2. What do the words tell me?**

- $x^2f^\prime-2xf$ → $x^4\big(\frac f{x^2}\big)^\prime$

**3. What do I want, and what is equal to what?**

- I want: $2f(2)$.
- **My strategy:** **Divide by $x^4$ and integrate.**

**4. Which concept, and why?**

- quotient: $\Big(\frac y{u}\Big)^\prime=\frac{u\thinspace y^\prime-u^\prime y}{u^2}$

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Divide by $x^4$ and integrate.**

**Step 1.** 

$$\Big(\frac f{x^2}\Big)^\prime=\frac3{x^4}\ \Rightarrow\ \frac f{x^2}=-\frac1{x^3}+c$$

**Step 2.** Start: $4=-1+c$, $c=5$. So $f=5x^2-\frac1x$.

**Step 3.** $2f(2)=2(20-\frac12)=39$

**✅ Answer.** (D) $39$

**🔍 Does it make sense?** Test at $1$: $f^\prime=11$ and $2\cdot4+3=11$ ✓.

**🩺 Postmortem**

- **Where students slip:** Integrating $\frac3{x^4}$ to $-\frac3{x^3}$.
- **Remember:** Test the solution once in the equation.

</details>

---

<a id="jm9"></a>
### JM9 · Turn it round

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM9 Turn it round](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$x=f(y)$ is the solution of $(1+y^2)+\big(x-2e^{\tan^{-1}y}\big)\frac{dy}{dx}=0$, $y\in(-\frac\pi2,\frac\pi2)$, with $f(0)=1$. Then $f(\frac1{\sqrt3})$ is

- **(A)** $e^{\pi/4}$
- **(B)** $e^{\pi/12}$
- **(C)** $e^{\pi/6}$
- **(D)** $e^{\pi/3}$

**What it tests:** $x$ appears only simply: make $x$ the function.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Turn over: $\frac{dx}{dy}$. The equation is linear in $x$. The angle $t=\tan^{-1}y$ makes it even shorter, because $dt=\frac{dy}{1+y^2}$.

**2. What do the words tell me?**

- $x$ only to the first power → linear equation for $x(y)$

**3. What do I want, and what is equal to what?**

- I want: A value.
- **My strategy:** **Linear in $x$. Factor $e^{\tan^{-1}y}$.**

**4. Which concept, and why?**

- linear equation: $y^\prime+Py=Q$: multiply by $e^{\int P\thinspace dx}$. Then the left side is one derivative.

📖 **Not clear yet? Read:** [Lesson 7: Turn it round](./00-learn.md#7-turn-it-round) · [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Linear in $x$. Factor $e^{\tan^{-1}y}$.**

**Step 1.** With $t=\tan^{-1}y$:

$$\frac{dx}{dt}+x=2e^t$$

**Step 2.** Times $e^t$:

$$\underbrace{(xe^t)^\prime}_{\text{product rule}}=2e^{2t}\ \Rightarrow\ xe^t=e^{2t}+\underbrace{c}_{\text{0, as f(0) = 1}}$$

**Step 3.** $x=e^t$, and $y=\frac1{\sqrt3}$ gives $t=\frac\pi6$: $e^{\pi/6}$.

**✅ Answer.** (C) $e^{\pi/6}$

**🔍 Does it make sense?** $x=e^t$: $e^t+e^t=2e^t$ ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to solve for $y(x)$.
- **Remember:** $y$ complicated, $x$ simple: exchange the roles.

</details>

---

<a id="jm10"></a>
### JM10 · The magic factor is a root

`JEE Main 2025 · 24 January, Shift 1` · single correct · ★★☆

![JM10 The magic factor is a root](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$y$ is the solution of $(xy-5x^2\sqrt{1+x^2})dx+(1+x^2)dy=0$, $y(0)=0$. Then $y(\sqrt3)$ is

- **(A)** $\frac{5\sqrt3}2$
- **(B)** $\sqrt{\frac{15}2}$
- **(C)** $\sqrt{\frac{14}3}$
- **(D)** $2\sqrt2$

**What it tests:** Bring it to $y^\prime+Py=Q$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** $P=\frac x{1+x^2}$. Its integral is $\frac12\ln(1+x^2)$, so the factor is $\sqrt{1+x^2}$. It cancels the root on the right side.

**2. What do the words tell me?**

- linear → divide by the factor of $dy$

**3. What do I want, and what is equal to what?**

- I want: $y(\sqrt3)$.
- **My strategy:** **Standard form, factor, integrate.**

**4. Which concept, and why?**

- linear equation: $y^\prime+Py=Q$: multiply by $e^{\int P\thinspace dx}$. Then the left side is one derivative.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Standard form, factor, integrate.**

**Step 1.** Form:

$$y^\prime+\frac x{1+x^2}y=\frac{5x^2}{\sqrt{1+x^2}},\quad\text{factor }\underbrace{\sqrt{1+x^2}}_{\text{e to half the logarithm}}$$

**Step 2.** 

$$\big(y\sqrt{1+x^2}\big)^\prime=5x^2\ \Rightarrow\ y\sqrt{1+x^2}=\tfrac53x^3$$

**Step 3.** $x=\sqrt3$: $2y=5\sqrt3$, $y=\frac{5\sqrt3}2$.

**✅ Answer.** (A) $\frac{5\sqrt3}2$

**🔍 Does it make sense?** $\frac53\cdot3\sqrt3=5\sqrt3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $1+x^2$ as the factor: the half is lost.
- **Remember:** $\int\frac{u^\prime}{2u}$ gives a root.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Does the sign of b matter?

`JEE Advanced 2020 · Paper 2` · one or more correct · ★★☆

![JA1 Does the sign of b matter?](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$b\ne0$ is real, $f:\mathbb R\to\mathbb R$ is differentiable, $f(0)=1$ and $f^\prime(x)=\frac{f(x)}{b^2+x^2}$ for all $x$. Which are true?

- **(A)** If $b\gt0$, then $f$ is increasing
- **(B)** If $b\lt0$, then $f$ is decreasing
- **(C)** $f(x)f(-x)=1$ for all $x$
- **(D)** $f(x)-f(-x)=0$ for all $x$

**What it tests:** Solve it, or only read it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Separate: $f$ is $e$ to an odd function. So $f$ is always positive, and $f^\prime$ too. The number $b$ appears only as $b^2$: its sign cannot change anything.

**2. What do the words tell me?**

- increasing → $f^\prime\gt0$
- $f(-x)$ → the exponent changes its sign

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Separate. Then read signs and symmetry.**

**4. Which concept, and why?**

- separate: all $y$ to one side, all $x$ to the other, integrate both.
- integral: $\int\frac{dx}{b^2+x^2}=\frac1b\tan^{-1}\frac xb$

📖 **Not clear yet? Read:** [Lesson 4: Separate](./00-learn.md#4-separate)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Separate. Then read signs and symmetry.**

**Step 1.** 

$$f=e^{\frac1b\tan^{-1}\frac xb},\quad\underbrace{f\gt0}_{\text{e to something}}\ \Rightarrow\ f^\prime\gt0$$

(A) yes. (B) no: also for $b\lt0$ it increases.

**Step 2.** (C) $f(x)f(-x)=e^0=1$: yes. (D) $f$ increases, so $f(x)\ne f(-x)$: no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $\frac1b\tan^{-1}\frac xb$ does not change for $b\to-b$ ✓.

**🩺 Postmortem**

- **Where students slip:** (B): looking at the $\frac1b$ in front only.
- **Remember:** Odd exponent: $f(x)f(-x)=1$.

</details>

---

<a id="ja2"></a>
### JA2 · Which functions are solutions?

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★★

![JA2 Which functions are solutions?](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

For real $\alpha,\beta$ let $y_{\alpha,\beta}$ be the solution of $\frac{dy}{dx}+\alpha y=xe^{\beta x}$, $y(1)=1$. $S$ is the set of all these functions. Which functions belong to $S$?

- **(A)** $\frac{x^2}2e^{-x}+\big(e-\frac12\big)e^{-x}$
- **(B)** $-\frac{x^2}2e^{-x}+\big(e+\frac12\big)e^{-x}$
- **(C)** $\frac{e^x}2\big(x-\frac12\big)+\big(e-\frac{e^2}4\big)e^{-x}$
- **(D)** $\frac{e^x}2\big(\frac12-x\big)+\big(e+\frac{e^2}4\big)e^{-x}$

**What it tests:** Test the answers, do not solve for all $\alpha,\beta$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** All four contain $Ce^{-x}$. This is the free part, so $\alpha=1$. Multiply by $e^x$ and differentiate: the result must be $xe^{(\beta+1)x}$, with the factor $+1$.

**2. What do the words tell me?**

- belongs to $S$ → equation true for some $\alpha,\beta$, and $y(1)=1$

**3. What do I want, and what is equal to what?**

- I want: Check four functions.
- **My strategy:** **$(e^xf)^\prime=e^x\cdot xe^{\beta x}$. Compare.**

**4. Which concept, and why?**

- linear equation: $y^\prime+Py=Q$: multiply by $e^{\int P\thinspace dx}$. Then the left side is one derivative.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **$(e^xf)^\prime=e^x\cdot xe^{\beta x}$. Compare.**

**Step 1.** (A) $e^xf=\frac{x^2}2+c$: slope $x$. So $\beta=-1$, and $f(1)=1$: yes.

**Step 2.** (B) slope $-x$: wrong sign: no.

**Step 3.** (C)

$$e^xf=\tfrac12e^{2x}\big(x-\tfrac12\big)+c:\ \underbrace{e^{2x}(x-\tfrac12)+\tfrac12e^{2x}}_{\text{product rule}}=xe^{2x}$$

$\beta=1$: yes.

**Step 4.** (D) the same with minus: no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** (C) at $1$: $\frac e4+\big(e-\frac{e^2}4\big)e^{-1}=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Testing only $y(1)=1$: all four fulfil it.
- **Remember:** Solution given: put it into the equation.

</details>

---

<a id="ja3"></a>
### JA3 · Between zero and four

`JEE Advanced 2022 · Paper 2` · numerical value · ★★☆

![JA3 Between zero and four](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$y(x)$ solves $x\thinspace dy-(y^2-4y)\thinspace dx=0$ for $x\gt0$, $y(1)=2$, and the slope of the curve is never zero. Find $10\thinspace y(\sqrt2)$.

**What it tests:** The slope is zero only for $y=0$ and $y=4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** So the curve starts at $2$ and always stays between $0$ and $4$. This gives the sign inside the logarithm. Then separate with partial fractions.

**2. What do the words tell me?**

- slope never zero → $y\ne0,4$: we may divide

**3. What do I want, and what is equal to what?**

- I want: $10y(\sqrt2)$.
- **My strategy:** **Separate, partial fractions, sign from $0\lt y\lt4$.**

**4. Which concept, and why?**

- separate: all $y$ to one side, all $x$ to the other, integrate both.
- partial fractions: $\frac1{y(y-4)}=\frac14\Big(\frac1{y-4}-\frac1y\Big)$

📖 **Not clear yet? Read:** [Lesson 4: Separate](./00-learn.md#4-separate)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Separate, partial fractions, sign from $0\lt y\lt4$.**

**Step 1.** 

$$\tfrac14\ln\Big\lvert\frac{y-4}y\Big\rvert=\ln x+c,\quad y(1)=2:\ c=\underbrace{0}_{\text{ln 1}}$$

**Step 2.** 

$$\underbrace{\frac{4-y}y}_{\text{positive}}=x^4\ \Rightarrow\ y=\frac4{1+x^4}$$

**Step 3.** $y(\sqrt2)=\frac45$: the answer is $8$.

**✅ Answer.** $8$

**🔍 Does it make sense?** $y$ falls from $2$ to $0.8$: $y^2-4y\lt0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $\frac{y-4}y=x^4$: then $y$ would be negative or above $4$.
- **Remember:** Constant solutions are walls: the curve does not cross them.

</details>

---

<a id="ja4"></a>
### JA4 · What stays after a long time

`JEE Advanced 2022 · Paper 2` · one or more correct · ★★★

![JA4 What stays after a long time](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$y(x)$, $x\in\mathbb R$, solves $\frac{dy}{dx}+12y=\cos\big(\frac\pi{12}x\big)$, $y(0)=0$. Which are true?

- **(A)** $y(x)$ is an increasing function
- **(B)** $y(x)$ is a decreasing function
- **(C)** There is a real $\beta$ such that the line $y=\beta$ meets the curve infinitely often
- **(D)** $y(x)$ is a periodic function

**What it tests:** Linear: a wave plus a dying part.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The solution is a wave with the same period as the right side, plus $Ce^{-12x}$. For large $x$ only the wave is left: it goes up and down for ever. For very negative $x$ the exponential part explodes.

**2. What do the words tell me?**

- increasing, decreasing → waves are neither
- periodic → the exponential part must be absent

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Structure of the solution: wave $+\thinspace Ce^{-12x}$ with $C\ne0$.**

**4. Which concept, and why?**

- linear equation: $y^\prime+Py=Q$: multiply by $e^{\int P\thinspace dx}$. Then the left side is one derivative.
- wave part: right side $\cos\omega x$: try $a\cos\omega x+b\sin\omega x$.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor) · [Lesson 12: Tanks and limits](./00-learn.md#12-tanks-and-limits)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Structure of the solution: wave $+\thinspace Ce^{-12x}$ with $C\ne0$.**

**Step 1.** 

$$y=\underbrace{\frac{12\cos\omega x+\omega\sin\omega x}{144+\omega^2}}_{\text{wave}}-\underbrace{\frac{12}{144+\omega^2}e^{-12x}}_{\text{from y(0) = 0}},\quad\omega=\tfrac\pi{12}$$

**Step 2.** (A), (B) for large $x$ it waves: no, no. (D) $C\ne0$: no.

**Step 3.** (C) take $\beta=0$: for large $x$ the wave passes $0$ again and again: yes.

**✅ Answer.** (C)

**🔍 Does it make sense?** At $0$ the slope is $\cos0=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** (D): forgetting the exponential part.
- **Remember:** You need only the structure, not the numbers.

</details>

---

<a id="ja5"></a>
### JA5 · From an integral to a logarithm

`JEE Advanced 2023 · Paper 2` · single correct · ★★☆

![JA5 From an integral to a logarithm](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$f:[1,\infty)\to\mathbb R$ is differentiable, $f(1)=\frac13$ and $3\int_1^xf(t)\thinspace dt=x\thinspace f(x)-\frac{x^3}3$ for $x\ge1$. Then $f(e)$ is

- **(A)** $\frac{e^2+4}3$
- **(B)** $\frac{\log_e4+e}3$
- **(C)** $\frac{4e^2}3$
- **(D)** $\frac{e^2-4}3$

**What it tests:** Differentiate once.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** You get $xf^\prime-2f=x^2$: a quotient rule with $x^2$. After dividing only $\frac1x$ is left: a logarithm. That is why $e$ is in the question.

**2. What do the words tell me?**

- $xf^\prime-2f$ → $x^3\big(\frac f{x^2}\big)^\prime$

**3. What do I want, and what is equal to what?**

- I want: $f(e)$.
- **My strategy:** **Differentiate, divide by $x^3$, integrate.**

**4. Which concept, and why?**

- quotient: $\Big(\frac y{u}\Big)^\prime=\frac{u\thinspace y^\prime-u^\prime y}{u^2}$

📖 **Not clear yet? Read:** [Lesson 13: Integrals and second derivatives](./00-learn.md#13-integrals-and-second-derivatives) · [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Differentiate, divide by $x^3$, integrate.**

**Step 1.** Differentiate:

$$3f=\underbrace{f+xf^\prime}_{\text{product rule}}-x^2\ \Rightarrow\ xf^\prime-2f=x^2$$

**Step 2.** 

$$\Big(\frac f{x^2}\Big)^\prime=\frac1x\ \Rightarrow\ f=x^2\Big(\ln x+\underbrace{\tfrac13}_{\text{f(1)}}\Big)$$

**Step 3.** $f(e)=e^2\cdot\frac43$

**✅ Answer.** (C) $\frac{4e^2}3$

**🔍 Does it make sense?** $x=1$ in the first equation: $0=\frac13-\frac13$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the product rule for $xf(x)$.
- **Remember:** The place $e$ in the question: expect a logarithm.

</details>

---

<a id="ja6"></a>
### JA6 · Maximum in the middle

`JEE Advanced 2023 · Paper 2` · numerical value · ★★☆

![JA6 Maximum in the middle](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$y(x)$, $x\in\mathbb R$, solves $(x^2-5)\frac{dy}{dx}-2xy=-2x(x^2-5)^2$ with $y(2)=7$. Find the maximum value of $y$.

**What it tests:** The same idea as in JEE Main 2026.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Quotient rule with $u=x^2-5$. Then $y$ is a product of two linear factors in $x^2$: a parabola.

**2. What do the words tell me?**

- $uy^\prime-u^\prime y$ → $u^2\big(\frac yu\big)^\prime$

**3. What do I want, and what is equal to what?**

- I want: The maximum.
- **My strategy:** **Divide by $u^2$. Parabola in $s=x^2$.**

**4. Which concept, and why?**

- quotient: $\Big(\frac y{u}\Big)^\prime=\frac{u\thinspace y^\prime-u^\prime y}{u^2}$

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Divide by $u^2$. Parabola in $s=x^2$.**

**Step 1.** 

$$\Big(\frac y{x^2-5}\Big)^\prime=-2x\ \Rightarrow\ y=(x^2-5)(c-x^2)$$

**Step 2.** $y(2)=-1\cdot(c-4)=7$: $c=-3$.

**Step 3.** 

$$y=(5-s)(s+3),\ s=x^2\ge0:\quad\text{middle }\underbrace{s=1}_{\text{between -3 and 5}}:\ 4\cdot4=16$$

**✅ Answer.** $16$

**🔍 Does it make sense?** $s=1$ is allowed, as $x=\pm1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Not testing that $s=x^2$ cannot be negative. Here it is fine.
- **Remember:** Old Advanced questions come back in Main: this one after three years.

</details>

---

<a id="ja7"></a>
### JA7 · A limit is a derivative

`JEE Advanced 2024 · Paper 1` · single correct · ★★★

![JA7 A limit is a derivative](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$f$ is continuously differentiable on $(0,\infty)$, $f(1)=2$ and $\lim_{t\to x}\frac{t^{10}f(x)-x^{10}f(t)}{t^9-x^9}=1$ for each $x\gt0$. Then for all $x\gt0$, $f(x)$ is

- **(A)** $\frac{31}{11x}-\frac9{11}x^{10}$
- **(B)** $\frac9{11x}+\frac{13}{11}x^{10}$
- **(C)** $-\frac9{11x}+\frac{31}{11}x^{10}$
- **(D)** $\frac{13}{11x}+\frac9{11}x^{10}$

**What it tests:** $t$ moves, $x$ stands still.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Top and bottom go to $0$ for $t\to x$. So take slopes with respect to $t$. The letter $x$ and $f(x)$ are constants. A linear differential equation comes out.

**2. What do the words tell me?**

- $\lim_{t\to x}$ of $\frac00$ → slopes with respect to $t$

**3. What do I want, and what is equal to what?**

- I want: $f(x)$.
- **My strategy:** **Slopes in $t$, then a quotient rule with $x^{10}$.**

**4. Which concept, and why?**

- slope quotient: $\frac00$: slope above over slope below.
- quotient: $\Big(\frac y{u}\Big)^\prime=\frac{u\thinspace y^\prime-u^\prime y}{u^2}$

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor) · [Lesson 13: Integrals and second derivatives](./00-learn.md#13-integrals-and-second-derivatives)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Slopes in $t$, then a quotient rule with $x^{10}$.**

**Step 1.** Slopes at $t=x$:

$$\frac{\underbrace{10x^9f(x)}_{\text{t moves in the power}}-\underbrace{x^{10}f^\prime(x)}_{\text{t moves in f}}}{9x^8}=1$$

**Step 2.** Divide: $xf^\prime\cdot x-10xf=-9$, that is

$$\Big(\frac f{x^{10}}\Big)^\prime=-\frac9{x^{12}}\ \Rightarrow\ f=\frac9{11x}+c\thinspace x^{10}$$

**Step 3.** $f(1)=2$: $c=\frac{13}{11}$.

**✅ Answer.** (B) $\frac9{11x}+\frac{13}{11}x^{10}$

**🔍 Does it make sense?** $\frac9{11}+\frac{13}{11}=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Differentiating with respect to $x$.
- **Remember:** Fast way: test $f(1)=2$ and one slope in the options.

</details>

---

<a id="ja8"></a>
### JA8 · Squares with x and y

`JEE Advanced 2025 · Paper 2` · numerical value · ★★☆

![JA8 Squares with x and y](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$y(x)$ solves $x^2\frac{dy}{dx}+xy=x^2+y^2$ for $x\gt\frac1e$ with $y(1)=0$. Find $2\thinspace \frac{(y(e))^2}{y(e^2)}$.

**What it tests:** All terms have degree two.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** $y=vx$. On the right side a perfect square $(v-1)^2$ appears. Then separate.

**2. What do the words tell me?**

- same degree everywhere → $y=vx$

**3. What do I want, and what is equal to what?**

- I want: The number.
- **My strategy:** **$y=vx$, square, separate.**

**4. Which concept, and why?**

- equal degrees: $y=vx$, $y^\prime=v+xv^\prime$
- separate: all $y$ to one side, all $x$ to the other, integrate both.

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#5-equal-degrees-and-sums-inside)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **$y=vx$, square, separate.**

**Step 1.** 

$$v+xv^\prime+v=1+v^2\ \Rightarrow\ xv^\prime=\underbrace{(v-1)^2}_{\text{perfect square}}$$

**Step 2.** 

$$\frac1{1-v}=\ln x+\underbrace{1}_{\text{y(1) = 0}}\ \Rightarrow\ v=\frac{\ln x}{1+\ln x}$$

**Step 3.** $y(e)=\frac e2$, $y(e^2)=\frac{2e^2}3$:

$$2\cdot\frac{e^2/4}{2e^2/3}=\frac34$$

**✅ Answer.** $0.75$

**🔍 Does it make sense?** $x\gt\frac1e$ keeps $1+\ln x$ positive ✓. The paper prints $0.7$ to $0.8$.

**🩺 Postmortem**

- **Where students slip:** Forgetting $y=vx$ at the end.
- **Remember:** The given interval fits the solution: a good check.

</details>

---

<a id="ja9"></a>
### JA9 · Sort the exponentials

`JEE Advanced 2026 · Paper 2` · single correct · ★★☆

![JA9 Sort the exponentials](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$y:\mathbb R\to(0,\infty)$ solves $\frac{dy}{dx}=\frac{e^{5x}y^3+y^3}{e^x+e^xy^4}$ with $y(0)=\frac1{\sqrt2}$. Then $y(\log_e2)$ is

- **(A)** $\sqrt{\frac{5+\sqrt{35}}2}$
- **(B)** $\sqrt{\frac{7+\sqrt{53}}2}$
- **(C)** $\frac{7+\sqrt{53}}2$
- **(D)** $\frac{5+\sqrt{35}}2$

**What it tests:** Factor top and bottom.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Top: $y^3(e^{5x}+1)$, bottom: $e^x(1+y^4)$. So it separates. The start value is chosen so that the constant is zero.

**2. What do the words tell me?**

- factors with only $x$ and only $y$ → separate

**3. What do I want, and what is equal to what?**

- I want: $y(\log_e2)$.
- **My strategy:** **Separate, integrate, quadratic in $y^2$.**

**4. Which concept, and why?**

- separate: all $y$ to one side, all $x$ to the other, integrate both.

📖 **Not clear yet? Read:** [Lesson 4: Separate](./00-learn.md#4-separate)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Separate, integrate, quadratic in $y^2$.**

**Step 1.** 

$$\underbrace{(y^{-3}+y)}_{\text{y side}}dy=\underbrace{(e^{4x}+e^{-x})}_{\text{x side}}dx\ \Rightarrow\ \frac{y^2}2-\frac1{2y^2}=\frac{e^{4x}}4-e^{-x}+c$$

**Step 2.** $x=0$: $\frac14-1=\frac14-1+c$, so $c=0$.

**Step 3.** $x=\ln2$: right side $4-\frac12=\frac72$.

$$y^2-\frac1{y^2}=7\ \Rightarrow\ y^2=\frac{7+\sqrt{53}}2$$

**✅ Answer.** (B) $\sqrt{\frac{7+\sqrt{53}}2}$

**🔍 Does it make sense?** $y^2=7.14$, $7.14-0.14=7$ ✓. The paper prints B.

**🩺 Postmortem**

- **Where students slip:** Giving $y^2$: option (C).
- **Remember:** Options with and without a root: the question asks for $y$.

</details>

---

<a id="ja10"></a>
### JA10 · Solve, then study the curve

`JEE Advanced 2026 · Paper 2` · one or more correct · ★★☆

![JA10 Solve, then study the curve](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$y=f(x)$ on $(0,\infty)$ satisfies $y(1)=0$ and $x\frac{dy}{dx}=y-x^3$. Which are true?

- **(A)** $f$ has a local minimum at $x=\frac1{\sqrt3}$
- **(B)** $f$ has a local maximum at $x=\frac1{\sqrt3}$
- **(C)** $f$ is increasing in $(1,2)$
- **(D)** For $g(x)=4x^3-5x^2+\frac32x$ the equation $f(x)=g(x)$ has exactly $2$ solutions in $(0,\infty)$

**What it tests:** Again $xy^\prime-y$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Divide by $x^2$: $\big(\frac yx\big)^\prime=-x$. Then $f$ is a simple cubic, and the statements are ordinary curve questions.

**2. What do the words tell me?**

- $xy^\prime-y$ → $x^2\big(\frac yx\big)^\prime$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Solve first. Then slope and zeros.**

**4. Which concept, and why?**

- quotient: $\Big(\frac y{u}\Big)^\prime=\frac{u\thinspace y^\prime-u^\prime y}{u^2}$

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#6-linear-the-magic-factor)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Solve first. Then slope and zeros.**

**Step 1.** 

$$\frac yx=-\frac{x^2}2+\underbrace{\tfrac12}_{\text{y(1) = 0}}\ \Rightarrow\ f=\tfrac12(x-x^3)$$

**Step 2.** $f^\prime=\frac12(1-3x^2)$: plus before $\frac1{\sqrt3}$, minus after: maximum. (B) yes, (A) no, (C) no.

**Step 3.** (D)

$$4x^3-5x^2+\tfrac32x=\tfrac12x-\tfrac12x^3\ \Rightarrow\ x\thinspace \underbrace{\big(\tfrac92x^2-5x+1\big)}_{\text{two positive zeros}}=0$$

$D=7$: yes.

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** The paper prints B, D ✓. $x=0$ does not belong to $(0,\infty)$.

**🩺 Postmortem**

- **Where students slip:** (D): counting $x=0$ as a third solution.
- **Remember:** Domain $(0,\infty)$: zeros must be positive.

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
