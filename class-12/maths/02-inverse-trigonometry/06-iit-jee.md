# Inverse Trigonometric Functions — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Outside, inside, outside · [JM2](#jm2) Two double angles · [JM3](#jm3) Two triangles, one equation · [JM4](#jm4) Product known, sum wanted · [JM5](#jm5) A sum that collapses with powers of two · [JM6](#jm6) Two squares, one bowl · [JM7](#jm7) Three terms go round · [JM8](#jm8) Largest and smallest · [JM9](#jm9) One wave inside · [JM10](#jm10) Seven, nineteen, thirty-nine

**🟥 JEE Advanced** — [JA1](#ja1) In which quadrant? · [JA2](#ja2) Four series in one equation · [JA3](#ja3) Eleven products · [JA4](#ja4) One sum, four statements · [JA5](#ja5) Pi is only a number · [JA6](#ja6) A zigzag meets a cosine · [JA7](#ja7) One formula, two worlds · [JA8](#ja8) Three over five · [JA9](#ja9) Theta on both sides · [JA10](#ja10) Minus eleven radians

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
| domain of $\sin^{-1}u$, $\cos^{-1}u$ | $-1\le u\le1$ |
| function of an inverse | draw the triangle |
| $\sin^{-1}$ and $\cos^{-1}$ of the same $x$ | partners, sum $\frac\pi2$ |
| $\frac{a-b}{1+ab}$ | $\tan^{-1}a-\tan^{-1}b$, the sum collapses |
| $\frac{2t}{1+t^2}$ | $\sin$ of a double angle |
| $\cot^{-1}$ of a negative number | angle above $\frac\pi2$, add $\pi$ |
| $\tan^{-1}(\tan x)$ | move $x$ by $\pi$ into the window |
| squares of partners | parabola, lowest at $\frac\pi4$ |

The formulas are few. The marks are lost at the **principal values**: ask after every step whether the angle is still in its window.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Outside, inside, outside

`JEE Main 2026 · 24 January, Shift 2` · single correct · ★☆☆

![JM1 Outside, inside, outside](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The domain of $f(x)=\sin^{-1}\big(\frac1{x^2-2x-2}\big)$ is $(-\infty,\alpha]\cup[\beta,\gamma]\cup[\delta,\infty)$. Then $\alpha+\beta+\gamma+\delta$ is

- **(A)** $4$
- **(B)** $2$
- **(C)** $5$
- **(D)** $3$

**What it tests:** When is one over something at most one?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** $\sin^{-1}$ accepts only numbers from $-1$ to $1$. The fraction $\frac1u$ is that small only if $u$ itself is at least $1$ in size. So two easy quadratic conditions.

**2. What do the words tell me?**

- domain of $\sin^{-1}$ → $-1\le\frac1u\le1$, so $u\ge1$ or $u\le-1$

**3. What do I want, and what is equal to what?**

- I want: Sum of four borders.
- **My strategy:** **Turn the fraction over: $u\ge1$ or $u\le-1$.**

**4. Which concept, and why?**

- principal values: $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$: from $-\frac\pi2$ to $\frac\pi2$. $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$: from $0$ to $\pi$.
- borders of a quadratic: their sum is $-\frac ba$: no need to solve.

📖 **Not clear yet? Read:** [Lesson 2: Six functions, two families](./00-learn.md#2-six-functions-two-families)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Turn the fraction over: $u\ge1$ or $u\le-1$.**

**Step 1.** Outside:

$$x^2-2x-2\ge1\ \Rightarrow\ \underbrace{x\le-1,\ x\ge3}_{\text{sum of borders 2}}$$

**Step 2.** Inside:

$$x^2-2x-2\le-1\ \Rightarrow\ \underbrace{1-\sqrt2\le x\le1+\sqrt2}_{\text{sum of borders 2}}$$

**Step 3.** $2+2=4$

**✅ Answer.** (A) $4$

**🔍 Does it make sense?** The place $u=0$ lies between $2.41$ and $3$: excluded, as it must be ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $u\le1$: turning over a fraction turns the sign.
- **Remember:** Only the sum is asked: use $-\frac ba$ twice.

</details>

---

<a id="jm2"></a>
### JM2 · Two double angles

`JEE Main 2026 · 28 January, Shift 2` · single correct · ★★☆

![JM2 Two double angles](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The value of $\tan\big(2\sin^{-1}\frac2{\sqrt{13}}-2\cos^{-1}\frac3{\sqrt{10}}\big)$ is

- **(A)** $\frac{33}{56}$
- **(B)** $-\frac{33}{56}$
- **(C)** $-\frac{16}{63}$
- **(D)** $\frac{16}{63}$

**What it tests:** Change both angles into tangents first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The question asks for a tangent, so work only with tangents. A small triangle turns sine and cosine into tangent. Then double, then subtract.

**2. What do the words tell me?**

- $\sin^{-1}\frac2{\sqrt{13}}$ → triangle $2,3,\sqrt{13}$: tangent $\frac23$
- $\cos^{-1}\frac3{\sqrt{10}}$ → triangle $3,1,\sqrt{10}$: tangent $\frac13$

**3. What do I want, and what is equal to what?**

- I want: The tangent.
- **My strategy:** **Triangles, double angles, one difference.**

**4. Which concept, and why?**

- one triangle: From one ratio draw the right triangle and read every other ratio.
- double angle: $\tan2t=\frac{2\tan t}{1-\tan^2t}$, $\sin2t=\frac{2\tan t}{1+\tan^2t}$.

📖 **Not clear yet? Read:** [Lesson 6: One triangle, all functions](./00-learn.md#6-one-triangle-all-functions) · [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#8-double-angles-and-what-happens-beyond-x--1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Triangles, double angles, one difference.**

**Step 1.** Doubles:

$$\tan2a=\frac{\underbrace{4/3}_{\text{2 times 2/3}}}{\underbrace{5/9}_{\text{1 - 4/9}}}=\frac{12}5,\qquad\tan2b=\frac{2/3}{8/9}=\frac34$$

**Step 2.** Difference:

$$\frac{\frac{12}5-\frac34}{1+\frac{12}5\cdot\frac34}=\frac{33/20}{14/5}=\frac{33}{56}$$

**✅ Answer.** (A) $\frac{33}{56}$

**🔍 Does it make sense?** Angles: $67.4^\circ-36.9^\circ=30.5^\circ$, tangent $0.589$ ✓.

**🩺 Postmortem**

- **Where students slip:** Doubling the ratio instead of the angle.
- **Remember:** Want a tangent: translate everything into tangents.

</details>

---

<a id="jm3"></a>
### JM3 · Two triangles, one equation

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★☆☆

![JM3 Two triangles, one equation](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

If $\sin\big(\tan^{-1}(x\sqrt2)\big)=\cot\big(\sin^{-1}\sqrt{1-x^2}\big)$ with $x\in(0,1)$, then $x$ is

- **(A)** $\frac12$
- **(B)** $\frac13$
- **(C)** $\frac23$
- **(D)** $\frac58$

**What it tests:** Remove the inverse functions with triangles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Each side is only a ratio in a right triangle. After that no angle is left, only roots.

**2. What do the words tell me?**

- $\tan^{-1}(x\sqrt2)$ → legs $x\sqrt2$ and $1$, long side $\sqrt{1+2x^2}$
- $\sin^{-1}\sqrt{1-x^2}$ → long side $1$, other leg $x$

**3. What do I want, and what is equal to what?**

- I want: $x$.
- **My strategy:** **Draw both triangles, read, square.**

**4. Which concept, and why?**

- one triangle: From one ratio draw the right triangle and read every other ratio.

📖 **Not clear yet? Read:** [Lesson 6: One triangle, all functions](./00-learn.md#6-one-triangle-all-functions) · [Lesson 10: Equations: solve, then test](./00-learn.md#10-equations-solve-then-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Draw both triangles, read, square.**

**Step 1.** Read:

$$\underbrace{\frac{x\sqrt2}{\sqrt{1+2x^2}}}_{\text{first triangle}}=\underbrace{\frac x{\sqrt{1-x^2}}}_{\text{second triangle}}$$

**Step 2.** Divide by $x$, square:

$$2(1-x^2)=1+2x^2\ \Rightarrow\ x^2=\tfrac14\ \Rightarrow\ x=\tfrac12$$

**✅ Answer.** (A) $\frac12$

**🔍 Does it make sense?** Both sides are $\frac1{\sqrt3}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Turning the cotangent over: opposite and adjacent exchanged.
- **Remember:** Function of an inverse function: draw a triangle.

</details>

---

<a id="jm4"></a>
### JM4 · Product known, sum wanted

`JEE Main 2026 · 6 April, Shift 1` · single correct · ★★☆

![JM4 Product known, sum wanted](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$0\lt\alpha\lt1$, $\beta=\frac1{3\alpha}$ and $\tan^{-1}(1-\alpha)+\tan^{-1}(1-\beta)=\frac\pi4$. Then $6(\alpha+\beta)$ is

- **(A)** $6$
- **(B)** $7$
- **(C)** $8$
- **(D)** $9$

**What it tests:** Take the tangent of both sides.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** After the addition formula only sum and product of $\alpha,\beta$ remain. The product is given: $\frac13$.

**2. What do the words tell me?**

- $\beta=\frac1{3\alpha}$ → $\alpha\beta=\frac13$
- sum of angles $\frac\pi4$ → tangent $1$

**3. What do I want, and what is equal to what?**

- I want: Six times the sum.
- **My strategy:** **Addition formula. Then call the sum $s$.**

**4. Which concept, and why?**

- sum of arctangents: $\tan(A+B)=\frac{\tan A+\tan B}{1-\tan A\tan B}$

📖 **Not clear yet? Read:** [Lesson 7: Adding two arctangents](./00-learn.md#7-adding-two-arctangents) · [Lesson 10: Equations: solve, then test](./00-learn.md#10-equations-solve-then-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Addition formula. Then call the sum $s$.**

**Step 1.** With $s=\alpha+\beta$:

$$\frac{\underbrace{2-s}_{\text{sum}}}{1-\underbrace{(1-s+\tfrac13)}_{\text{product}}}=1$$

**Step 2.** $2-s=s-\frac13$, so $s=\frac76$ and $6s=7$.

**✅ Answer.** (B) $7$

**🔍 Does it make sense?** $\alpha=\frac23$, $\beta=\frac12$: $\tan^{-1}\frac13+\tan^{-1}\frac12=\frac\pi4$, the famous pair ✓.

**🩺 Postmortem**

- **Where students slip:** Solving for $\alpha$ alone: a longer way.
- **Remember:** Symmetric in two letters: use sum and product.

</details>

---

<a id="jm5"></a>
### JM5 · A sum that collapses with powers of two

`JEE Main 2026 · 5 April, Shift 1` · numerical value · ★★☆

![JM5 A sum that collapses with powers of two](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

If $\frac\pi4+\sum_{p=1}^{11}\tan^{-1}\Big(\frac{2^{p-1}}{1+2^{2p-1}}\Big)=\alpha$, find $\tan\alpha$.

**What it tests:** Look for a difference on top and a product below.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $2^{2p-1}=2^p\cdot2^{p-1}$. And the top is $2^p-2^{p-1}=2^{p-1}$. So each term is a difference of two neighbours, and nearly all cancel.

**2. What do the words tell me?**

- $1+\ldots$ below → $1+ab$: try $\tan^{-1}a-\tan^{-1}b$

**3. What do I want, and what is equal to what?**

- I want: The tangent of the total.
- **My strategy:** **Write each term as a difference. Add. Two terms stay.**

**4. Which concept, and why?**

- difference of arctangents: $\tan^{-1}a-\tan^{-1}b=\tan^{-1}\frac{a-b}{1+ab}$ for $a,b\gt0$.

📖 **Not clear yet? Read:** [Lesson 12: Long sums that collapse](./00-learn.md#12-long-sums-that-collapse) · [Lesson 7: Adding two arctangents](./00-learn.md#7-adding-two-arctangents)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Write each term as a difference. Add. Two terms stay.**

**Step 1.** One term:

$$\frac{\underbrace{2^p-2^{p-1}}_{\text{a - b}}}{1+\underbrace{2^p\cdot2^{p-1}}_{\text{a times b}}}\ \Rightarrow\ \tan^{-1}2^p-\tan^{-1}2^{p-1}$$

**Step 2.** Sum:

$$\tan^{-1}2^{11}-\underbrace{\tan^{-1}1}_{\text{pi/4}}$$

**Step 3.** With $\frac\pi4$ in front: $\alpha=\tan^{-1}2^{11}$, so $\tan\alpha=2048$.

**✅ Answer.** $2048$

**🔍 Does it make sense?** First term: $\tan^{-1}\frac13=\tan^{-1}2-\tan^{-1}1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at $2^{10}$.
- **Remember:** Long sum of arctangents: search $a-b$ and $1+ab$.

</details>

---

<a id="jm6"></a>
### JM6 · Two squares, one bowl

`JEE Main 2026 · 21 January, Shift 2` · numerical value · ★★☆

![JM6 Two squares, one bowl](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The maximum of $(\sin^{-1}x)^2+(\cos^{-1}x)^2$ for $x\in[-\frac{\sqrt3}2,\frac1{\sqrt2}]$ is $\frac mn\pi^2$ with $\gcd(m,n)=1$. Find $m+n$.

**What it tests:** One angle is enough.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Name $a=\sin^{-1}x$. Then $\cos^{-1}x=\frac\pi2-a$. You get a parabola that opens upwards. Its largest value sits at an end of the interval, at the end that is farther from the lowest point $a=\frac\pi4$.

**2. What do the words tell me?**

- $x$ from $-\frac{\sqrt3}2$ to $\frac1{\sqrt2}$ → $a$ from $-\frac\pi3$ to $\frac\pi4$

**3. What do I want, and what is equal to what?**

- I want: $m+n$.
- **My strategy:** **Parabola in $a$. Test the far end.**

**4. Which concept, and why?**

- partners: $\sin^{-1}x+\cos^{-1}x=\frac\pi2$, also $\tan$ with $\cot$ and $\sec$ with $\mathrm{cosec}$.
- principal values: $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$: from $-\frac\pi2$ to $\frac\pi2$. $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$: from $0$ to $\pi$.

📖 **Not clear yet? Read:** [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#11-two-sines-three-angles-extreme-values) · [Lesson 5: Partners that make 90°](./00-learn.md#5-partners-that-make-90)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Parabola in $a$. Test the far end.**

**Step 1.** In $a$:

$$a^2+\big(\underbrace{\tfrac\pi2-a}_{\text{arc cosine}}\big)^2,\quad\text{lowest at }a=\tfrac\pi4$$

**Step 2.** Far end $a=-\frac\pi3$:

$$\frac{\pi^2}9+\underbrace{\Big(\frac{5\pi}6\Big)^2}_{\text{pi/2 + pi/3}}=\frac{29}{36}\pi^2$$

**Step 3.** $29+36=65$

**✅ Answer.** $65$

**🔍 Does it make sense?** At the other end: $\frac18\pi^2$, the minimum ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the end $x=\frac1{\sqrt2}$: this is the minimum.
- **Remember:** Sum of squares of partners: parabola around $\frac\pi4$.

</details>

---

<a id="jm7"></a>
### JM7 · Three terms go round

`JEE Main 2025 · 24 January, Shift 2` · single correct · ★★☆

![JM7 Three terms go round](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

If $\alpha\gt\beta\gt\gamma\gt0$, then $\cot^{-1}\Big\{\beta+\frac{1+\beta^2}{\alpha-\beta}\Big\}+\cot^{-1}\Big\{\gamma+\frac{1+\gamma^2}{\beta-\gamma}\Big\}+\cot^{-1}\Big\{\alpha+\frac{1+\alpha^2}{\gamma-\alpha}\Big\}$ is

- **(A)** $3\pi$
- **(B)** $\frac\pi2-(\alpha+\beta+\gamma)$
- **(C)** $\pi$
- **(D)** $0$

**What it tests:** One fraction, and a sign at the end.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Put each bracket over one denominator: $\frac{1+\alpha\beta}{\alpha-\beta}$. This is a difference of arctangents. The first two are positive. The third number is negative, and $\cot^{-1}$ of a negative number lies above $\frac\pi2$: here a $\pi$ comes in.

**2. What do the words tell me?**

- $\alpha\gt\beta\gt\gamma$ → two positive numbers, one negative

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Common denominator, then watch the sign of each number.**

**4. Which concept, and why?**

- difference of arctangents: $\tan^{-1}a-\tan^{-1}b=\tan^{-1}\frac{a-b}{1+ab}$ for $a,b\gt0$.
- cotangent of a negative number: for $t\lt0$: $\cot^{-1}t=\pi+\tan^{-1}\frac1t$.

📖 **Not clear yet? Read:** [Lesson 3: Negative inputs](./00-learn.md#3-negative-inputs) · [Lesson 7: Adding two arctangents](./00-learn.md#7-adding-two-arctangents)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Common denominator, then watch the sign of each number.**

**Step 1.** Bracket:

$$\beta+\frac{1+\beta^2}{\alpha-\beta}=\frac{\underbrace{\alpha\beta-\beta^2}_{\text{beta times the denominator}}+1+\beta^2}{\alpha-\beta}=\frac{1+\alpha\beta}{\alpha-\beta}$$

**Step 2.** Sum:

$$(\tan^{-1}\alpha-\tan^{-1}\beta)+(\tan^{-1}\beta-\tan^{-1}\gamma)+(\underbrace{\pi}_{\text{negative number}}+\tan^{-1}\gamma-\tan^{-1}\alpha)=\pi$$

**✅ Answer.** (C) $\pi$

**🔍 Does it make sense?** All three terms are positive, so $0$ is impossible ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $0$: forgetting the range of $\cot^{-1}$.
- **Remember:** $\cot^{-1}$ never gives a negative angle.

</details>

---

<a id="jm8"></a>
### JM8 · Largest and smallest

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★★☆

![JM8 Largest and smallest](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

The sum of the maximum and the minimum values of $16\big((\sec^{-1}x)^2+(\mathrm{cosec}^{-1}x)^2\big)$ is

- **(A)** $24\pi^2$
- **(B)** $18\pi^2$
- **(C)** $22\pi^2$
- **(D)** $31\pi^2$

**What it tests:** The same bowl with another window.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** $\sec^{-1}$ and $\mathrm{cosec}^{-1}$ are partners too: together $\frac\pi2$. Name $s=\sec^{-1}x$. It runs from $0$ to $\pi$ without $\frac\pi2$.

**2. What do the words tell me?**

- principal values → $s\in[0,\pi]$, $s\ne\frac\pi2$

**3. What do I want, and what is equal to what?**

- I want: Max plus min.
- **My strategy:** **Parabola in $s$: lowest at $\frac\pi4$, largest at the far end $\pi$.**

**4. Which concept, and why?**

- partners: $\sin^{-1}x+\cos^{-1}x=\frac\pi2$, also $\tan$ with $\cot$ and $\sec$ with $\mathrm{cosec}$.
- principal values: $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$: from $-\frac\pi2$ to $\frac\pi2$. $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$: from $0$ to $\pi$.

📖 **Not clear yet? Read:** [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#11-two-sines-three-angles-extreme-values) · [Lesson 2: Six functions, two families](./00-learn.md#2-six-functions-two-families) · [Lesson 5: Partners that make 90°](./00-learn.md#5-partners-that-make-90)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Parabola in $s$: lowest at $\frac\pi4$, largest at the far end $\pi$.**

**Step 1.** Minimum, $s=\frac\pi4$:

$$16\cdot2\cdot\tfrac{\pi^2}{16}=2\pi^2$$

**Step 2.** Maximum, $s=\pi$:

$$16\big(\pi^2+\underbrace{\tfrac{\pi^2}4}_{\text{cosec part is -pi/2}}\big)=20\pi^2$$

**Step 3.** Sum $22\pi^2$

**✅ Answer.** (C) $22\pi^2$

**🔍 Does it make sense?** $x=-1$: $\sec^{-1}(-1)=\pi$, $\mathrm{cosec}^{-1}(-1)=-\frac\pi2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $s=0$ for the maximum: only $4\pi^2$.
- **Remember:** Far end of the window gives the maximum.

</details>

---

<a id="jm9"></a>
### JM9 · One wave inside

`JEE Main 2025 · 23 January, Shift 1` · single correct · ★☆☆

![JM9 One wave inside](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

If $\frac\pi2\le x\le\frac{3\pi}4$, then $\cos^{-1}\big(\frac{12}{13}\cos x+\frac5{13}\sin x\big)$ is

- **(A)** $x+\tan^{-1}\frac5{12}$
- **(B)** $x-\tan^{-1}\frac43$
- **(C)** $x+\tan^{-1}\frac45$
- **(D)** $x-\tan^{-1}\frac5{12}$

**What it tests:** $5,12,13$ is one angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Call $\varphi$ the angle with $\cos\varphi=\frac{12}{13}$, $\sin\varphi=\frac5{13}$. Then the bracket is $\cos(x-\varphi)$. $\cos^{-1}$ takes the cosine away, if the angle lies between $0$ and $\pi$.

**2. What do the words tell me?**

- $\frac{12}{13},\frac5{13}$ → cosine and sine of the same angle

**3. What do I want, and what is equal to what?**

- I want: A simple form.
- **My strategy:** **Read it as $\cos(x-\varphi)$. Check the range.**

**4. Which concept, and why?**

- adding angles: $\cos x\cos\varphi+\sin x\sin\varphi=\cos(x-\varphi)$
- there and back: $\cos^{-1}(\cos t)=t$ only for $0\le t\le\pi$.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#4-there-and-back-the-zigzag) · [Lesson 9: Simplify with the right substitution](./00-learn.md#9-simplify-with-the-right-substitution)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Read it as $\cos(x-\varphi)$. Check the range.**

**Step 1.** Bracket:

$$\underbrace{\tfrac{12}{13}}_{\text{cos of phi}}\cos x+\underbrace{\tfrac5{13}}_{\text{sin of phi}}\sin x=\cos(x-\varphi)$$

**Step 2.** $x-\varphi$ lies between $67^\circ$ and $113^\circ$: allowed. So $x-\varphi=x-\tan^{-1}\frac5{12}$.

**✅ Answer.** (D) $x-\tan^{-1}\frac5{12}$

**🔍 Does it make sense?** $x=\frac\pi2$: $\cos^{-1}\frac5{13}=67.4^\circ=90^\circ-22.6^\circ$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $\tan\varphi=\frac{12}5$.
- **Remember:** $a\cos x+b\sin x$ with $a^2+b^2=1$: one angle.

</details>

---

<a id="jm10"></a>
### JM10 · Seven, nineteen, thirty-nine

`JEE Main 2025 · 4 April, Shift 2` · single correct · ★★★

![JM10 Seven, nineteen, thirty-nine](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

The sum of the infinite series $\cot^{-1}\frac74+\cot^{-1}\frac{19}4+\cot^{-1}\frac{39}4+\cot^{-1}\frac{67}4+\ldots$ is

- **(A)** $\frac\pi2+\cot^{-1}\frac12$
- **(B)** $\frac\pi2-\cot^{-1}\frac12$
- **(C)** $\frac\pi2-\tan^{-1}\frac12$
- **(D)** $\frac\pi2+\tan^{-1}\frac12$

**What it tests:** First find the rule for $7,19,39,67$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The steps are $12,20,28$: they grow by $8$. So the numbers are $4n^2+3$. Then write $n^2+\frac34$ as $1$ plus a product of neighbours.

**2. What do the words tell me?**

- infinite series of angles → find $1+ab$ with $a-b=1$

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **General term, then $1+(n-\frac12)(n+\frac12)$, then cancel.**

**4. Which concept, and why?**

- difference of arctangents: $\tan^{-1}a-\tan^{-1}b=\tan^{-1}\frac{a-b}{1+ab}$ for $a,b\gt0$.

📖 **Not clear yet? Read:** [Lesson 12: Long sums that collapse](./00-learn.md#12-long-sums-that-collapse)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **General term, then $1+(n-\frac12)(n+\frac12)$, then cancel.**

**Step 1.** Term:

$$\frac{4n^2+3}4=1+\underbrace{(n+\tfrac12)(n-\tfrac12)}_{\text{n squared - 1/4}}$$

**Step 2.** So the term is $\tan^{-1}(n+\frac12)-\tan^{-1}(n-\frac12)$.

**Step 3.** Sum:

$$\underbrace{\frac\pi2}_{\text{far away}}-\underbrace{\tan^{-1}\frac12}_{\text{start}}$$

**✅ Answer.** (C) $\frac\pi2-\tan^{-1}\frac12$

**🔍 Does it make sense?** First terms: $29.7^\circ+11.9^\circ+5.9^\circ+\ldots$; total $63.4^\circ$ ✓.

**🩺 Postmortem**

- **Where students slip:** Starting with $\tan^{-1}1$: the neighbours are half numbers.
- **Remember:** Differences grow evenly: the rule is quadratic.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · In which quadrant?

`JEE Advanced 2015 · Paper 2` · one or more correct · ★★☆

![JA1 In which quadrant?](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$\alpha=3\sin^{-1}\frac6{11}$ and $\beta=3\cos^{-1}\frac49$, with principal values. Which are true?

- **(A)** $\cos\beta\gt0$
- **(B)** $\sin\beta\lt0$
- **(C)** $\cos(\alpha+\beta)\gt0$
- **(D)** $\cos\alpha\lt0$

**What it tests:** $\frac6{11}$ is a bit more than $\frac12$. $\frac49$ is a bit less.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** You cannot calculate these angles by hand. You need not. Compare with $\frac12$, where the angle is known, and find the quadrant.

**2. What do the words tell me?**

- sign of a sine or cosine → only the quadrant is needed

**3. What do I want, and what is equal to what?**

- I want: Check four signs.
- **My strategy:** **Compare with $\frac12$, multiply by three.**

**4. Which concept, and why?**

- principal values: $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$: from $-\frac\pi2$ to $\frac\pi2$. $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$: from $0$ to $\pi$.
- rising and falling: $\sin^{-1}$ rises, $\cos^{-1}$ falls.

📖 **Not clear yet? Read:** [Lesson 1: Which angle has this sine?](./00-learn.md#1-which-angle-has-this-sine) · [Lesson 2: Six functions, two families](./00-learn.md#2-six-functions-two-families)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Compare with $\frac12$, multiply by three.**

**Step 1.** $\alpha$:

$$\tfrac12\lt\tfrac6{11}\lt\tfrac{\sqrt3}2\ \Rightarrow\ \underbrace{\tfrac\pi2\lt\alpha\lt\pi}_{\text{second quadrant}}$$

**Step 2.** $\beta$:

$$0\lt\tfrac49\lt\tfrac12\ \Rightarrow\ \underbrace{\pi\lt\beta\lt\tfrac{3\pi}2}_{\text{third quadrant}}$$

**Step 3.** Sum: $\frac{3\pi}2\lt\alpha+\beta\lt\frac{5\pi}2$: right side of the circle, cosine positive.

**Step 4.** (A) no. (B) yes. (C) yes. (D) yes.

**✅ Answer.** (B), (C), (D)

**🔍 Does it make sense?** $\alpha\approx99^\circ$, $\beta\approx191^\circ$, sum $290^\circ$ ✓.

**🩺 Postmortem**

- **Where students slip:** $\cos^{-1}$ falls: a smaller number gives a larger angle.
- **Remember:** Signs need only quadrants.

> JEE Main asked the same two angles again on 8 April 2026, Shift 2.

</details>

---

<a id="ja2"></a>
### JA2 · Four series in one equation

`JEE Advanced 2018 · Paper 1` · numerical value · ★★★

![JA2 Four series in one equation](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Find the number of real solutions in $(-\frac12,\frac12)$ of $\sin^{-1}\Big(\sum_{i=1}^\infty x^{i+1}-x\sum_{i=1}^\infty(\frac x2)^i\Big)=\frac\pi2-\cos^{-1}\Big(\sum_{i=1}^\infty(-\frac x2)^i-\sum_{i=1}^\infty(-x)^i\Big)$.

**What it tests:** It looks terrible. It is two easy steps.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** $\frac\pi2-\cos^{-1}$ is $\sin^{-1}$. So both brackets are equal. The four sums are geometric series, each one a simple fraction.

**2. What do the words tell me?**

- infinite series → first term over $(1-\text{ratio})$
- $\frac\pi2-\cos^{-1}u$ → $\sin^{-1}u$

**3. What do I want, and what is equal to what?**

- I want: How many solutions?
- **My strategy:** **Brackets equal. Four fractions. Then count zeros.**

**4. Which concept, and why?**

- partners: $\sin^{-1}x+\cos^{-1}x=\frac\pi2$, also $\tan$ with $\cot$ and $\sec$ with $\mathrm{cosec}$.
- geometric series: $\frac{\text{first}}{1-\text{ratio}}$ for a ratio smaller than $1$ in size.

📖 **Not clear yet? Read:** [Lesson 5: Partners that make 90°](./00-learn.md#5-partners-that-make-90) · [Lesson 10: Equations: solve, then test](./00-learn.md#10-equations-solve-then-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Brackets equal. Four fractions. Then count zeros.**

**Step 1.** Fractions:

$$\underbrace{\frac{x^2}{1-x}-\frac{x^2}{2-x}}_{\text{left bracket}}=\underbrace{\frac x{1+x}-\frac x{2+x}}_{\text{right bracket}}$$

**Step 2.** Together:

$$\frac{x^2}{(1-x)(2-x)}=\frac x{(1+x)(2+x)}$$

**Step 3.** $x=0$ is one solution. Else

$$\underbrace{x(1+x)(2+x)-(1-x)(2-x)}_{\text{call it p}}=x^3+2x^2+5x-2=0$$

**Step 4.** $p(0)=-2$, $p(\frac12)=\frac98$, and $p$ only rises: exactly one more. Total $2$.

**✅ Answer.** $2$

**🔍 Does it make sense?** The second solution is near $0.344$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $x$ and losing $x=0$.
- **Remember:** Long formula: remove one wrapping after the other.

</details>

---

<a id="ja3"></a>
### JA3 · Eleven products

`JEE Advanced 2019 · Paper 2` · numerical value · ★★★

![JA3 Eleven products](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Find the value of $\sec^{-1}\Big(\frac14\sum_{k=0}^{10}\sec\big(\frac{7\pi}{12}+\frac{k\pi}2\big)\sec\big(\frac{7\pi}{12}+\frac{(k+1)\pi}2\big)\Big)$ in $[-\frac\pi4,\frac{3\pi}4]$.

**What it tests:** Neighbours differ by a right angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** If two angles differ by $90^\circ$, the second cosine is minus the first sine. The product becomes a double angle. It only changes its sign from step to step.

**2. What do the words tell me?**

- step $\frac\pi2$ → $\cos(\theta+\frac\pi2)=-\sin\theta$

**3. What do I want, and what is equal to what?**

- I want: The angle.
- **My strategy:** **Work with cosines: product, then double angle.**

**4. Which concept, and why?**

- double angle: $\sin\theta\cos\theta=\frac12\sin2\theta$
- there and back: $\sec^{-1}1=0$

📖 **Not clear yet? Read:** [Lesson 12: Long sums that collapse](./00-learn.md#12-long-sums-that-collapse) · [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#8-double-angles-and-what-happens-beyond-x--1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Work with cosines: product, then double angle.**

**Step 1.** Below:

$$\cos\theta_k\cos(\theta_k+\tfrac\pi2)=-\tfrac12\sin2\theta_k=-\tfrac12\underbrace{\sin(\tfrac{7\pi}6+k\pi)}_{\text{half, sign changes}}=\tfrac14(-1)^k$$

**Step 2.** Sum:

$$\underbrace{4-4+4-\ldots+4}_{\text{eleven terms}}=4$$

**Step 3.** $\frac14\cdot4=1$ and $\sec^{-1}1=0$.

**✅ Answer.** $0$

**🔍 Does it make sense?** $k=0$: $\cos105^\circ\cos195^\circ=(-0.259)(-0.966)=0.25$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting ten terms: the sum would be $0$, and $\sec^{-1}0$ does not exist.
- **Remember:** From $k=0$ to $10$ are eleven terms.

</details>

---

<a id="ja4"></a>
### JA4 · One sum, four statements

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★★

![JA4 One sum, four statements](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

For $x\gt0$ let $S_n(x)=\sum_{k=1}^n\cot^{-1}\Big(\frac{1+k(k+1)x^2}x\Big)$. Which are true?

- **(A)** $S_{10}(x)=\frac\pi2-\tan^{-1}\big(\frac{1+11x^2}{10x}\big)$ for all $x$
- **(B)** $\lim_{n\to\infty}\cot S_n(x)=x$ for all $x$
- **(C)** $S_3(x)=\frac\pi4$ has a root
- **(D)** $\tan S_n(x)\le\frac12$ for all $n$ and $x$

**What it tests:** First find a short formula for $S_n$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Turn the cotangent over: $\frac x{1+k(k+1)x^2}$. The top is $(k+1)x-kx$, the bottom $1+$ their product. So it telescopes. With the short formula every statement is one line.

**2. What do the words tell me?**

- $k(k+1)x^2$ → product of the neighbours $kx$ and $(k+1)x$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Telescope, then one formula for all.**

**4. Which concept, and why?**

- difference of arctangents: $\tan^{-1}a-\tan^{-1}b=\tan^{-1}\frac{a-b}{1+ab}$ for $a,b\gt0$.
- partners: $\sin^{-1}x+\cos^{-1}x=\frac\pi2$, also $\tan$ with $\cot$ and $\sec$ with $\mathrm{cosec}$.

📖 **Not clear yet? Read:** [Lesson 12: Long sums that collapse](./00-learn.md#12-long-sums-that-collapse) · [Lesson 7: Adding two arctangents](./00-learn.md#7-adding-two-arctangents)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Telescope, then one formula for all.**

**Step 1.** Sum:

$$S_n=\tan^{-1}(n+1)x-\tan^{-1}x\ \Rightarrow\ \tan S_n=\frac{\underbrace{nx}_{\text{difference}}}{1+\underbrace{(n+1)x^2}_{\text{product}}}$$

**Step 2.** (A) $n=10$: $\tan S_{10}=\frac{10x}{1+11x^2}$, and turned over with $\frac\pi2$: yes.

**Step 3.** (B) $\cot S_n=\frac{1+(n+1)x^2}{nx}\to x$: yes.

**Step 4.** (C) $3x=1+4x^2$: $D=9-16\lt0$: no.

**Step 5.** (D) $n=3$, $x=\frac12$: $\frac{1.5}2=\frac34\gt\frac12$: no.

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** $n=1$: $\tan S_1=\frac x{1+2x^2}$, the first term itself ✓.

**🩺 Postmortem**

- **Where students slip:** (D): testing only $n=1$, where it is true.
- **Remember:** "For all $n$": try to break it with one example.

</details>

---

<a id="ja5"></a>
### JA5 · Pi is only a number

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA5 Pi is only a number](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

Find the value of $\frac32\cos^{-1}\sqrt{\frac2{2+\pi^2}}+\frac14\sin^{-1}\frac{2\sqrt2\thinspace \pi}{2+\pi^2}+\tan^{-1}\frac{\sqrt2}\pi$ (principal values).

**What it tests:** Three times the same triangle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The legs are $\sqrt2$ and $\pi$. Name one angle $t$ with $\tan t=\frac\pi{\sqrt2}$. Then the first angle is $t$, the last is $\frac\pi2-t$, and the middle one belongs to $\sin2t$. But careful: $2t$ is larger than $90^\circ$.

**2. What do the words tell me?**

- $2+\pi^2$ → square of the long side of the triangle with legs $\sqrt2,\pi$

**3. What do I want, and what is equal to what?**

- I want: The number.
- **My strategy:** **One angle $t$ for all three. Then the range of $\sin^{-1}$.**

**4. Which concept, and why?**

- one triangle: From one ratio draw the right triangle and read every other ratio.
- double angle: $\tan2t=\frac{2\tan t}{1-\tan^2t}$, $\sin2t=\frac{2\tan t}{1+\tan^2t}$.
- principal values: $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$: from $-\frac\pi2$ to $\frac\pi2$. $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$: from $0$ to $\pi$.

📖 **Not clear yet? Read:** [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#8-double-angles-and-what-happens-beyond-x--1) · [Lesson 4: There and back: the zigzag](./00-learn.md#4-there-and-back-the-zigzag) · [Lesson 6: One triangle, all functions](./00-learn.md#6-one-triangle-all-functions)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **One angle $t$ for all three. Then the range of $\sin^{-1}$.**

**Step 1.** First: $\cos t=\frac{\sqrt2}{\sqrt{2+\pi^2}}$. Last: $\tan^{-1}\frac{\sqrt2}\pi=\frac\pi2-t$.

**Step 2.** Middle:

$$\sin2t=\frac{2\sqrt2\thinspace \pi}{2+\pi^2},\quad2t\gt\tfrac\pi2\ \Rightarrow\ \sin^{-1}(\sin2t)=\underbrace{\pi-2t}_{\text{back into the range}}$$

**Step 3.** Sum:

$$\tfrac32t+\tfrac14(\pi-2t)+\tfrac\pi2-t=\underbrace{\tfrac32t-\tfrac12t-t}_{\text{zero}}+\tfrac{3\pi}4$$

**✅ Answer.** $\frac{3\pi}4\approx2.36$

**🔍 Does it make sense?** $t=1.148$: $1.722+0.211+0.423=2.356$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $2t$ for the middle term: then $t$ does not cancel. This is a warning sign.
- **Remember:** All $t$ must cancel. If not, look at the ranges.

</details>

---

<a id="ja6"></a>
### JA6 · A zigzag meets a cosine

`JEE Advanced 2023 · Paper 1` · numerical value · ★★☆

![JA6 A zigzag meets a cosine](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

Find the number of real solutions of $\sqrt{1+\cos2x}=\sqrt2\thinspace \tan^{-1}(\tan x)$ in $\big(-\frac{3\pi}2,-\frac\pi2\big)\cup\big(-\frac\pi2,\frac\pi2\big)\cup\big(\frac\pi2,\frac{3\pi}2\big)$.

**What it tests:** Draw it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Left: $\sqrt{2\cos^2x}=\sqrt2\thinspace \lvert\cos x\rvert$. Right: a zigzag that starts again after every $\pi$. Three windows, the same picture in each one.

**2. What do the words tell me?**

- $\sqrt{\cos^2x}$ → $\lvert\cos x\rvert$, never negative
- $\tan^{-1}(\tan x)$ → $x$ minus the right multiple of $\pi$

**3. What do I want, and what is equal to what?**

- I want: How many crossings?
- **My strategy:** **Both sides repeat after $\pi$: count in one window, times three.**

**4. Which concept, and why?**

- zigzag: $\tan^{-1}(\tan x)=x-n\pi$, always between $-\frac\pi2$ and $\frac\pi2$.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#4-there-and-back-the-zigzag) · [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#8-double-angles-and-what-happens-beyond-x--1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Both sides repeat after $\pi$: count in one window, times three.**

**Step 1.** Equation:

$$\underbrace{\lvert\cos x\rvert}_{\text{falls from 1 to 0}}=\underbrace{x-n\pi}_{\text{rises from 0 to pi/2}}$$

**Step 2.** Right half of each window: exactly one crossing. Left half: the line is negative, none.

**Step 3.** $3\cdot1=3$

**✅ Answer.** $3$

**🔍 Does it make sense?** In the middle: $x=0.739$, the solution of $\cos x=x$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $\cos x$ without the bars: outside the middle window the cosine is negative.
- **Remember:** Root of a square: bars.

</details>

---

<a id="ja7"></a>
### JA7 · One formula, two worlds

`JEE Advanced 2023 · Paper 2` · single correct · ★★★

![JA7 One formula, two worlds](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

With $\cot^{-1}y\in(0,\pi)$ and $\tan^{-1}y\in(-\frac\pi2,\frac\pi2)$, the sum of all solutions of $\tan^{-1}\frac{6y}{9-y^2}+\cot^{-1}\frac{9-y^2}{6y}=\frac{2\pi}3$ for $0\lt\lvert y\rvert\lt3$ is

- **(A)** $2\sqrt3-3$
- **(B)** $3-2\sqrt3$
- **(C)** $4\sqrt3-6$
- **(D)** $6-4\sqrt3$

**What it tests:** Positive $y$ and negative $y$ are two different questions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** For positive numbers $\cot^{-1}\frac1u=\tan^{-1}u$: both terms are equal. For negative numbers $\cot^{-1}$ adds $\pi$. So two cases.

**2. What do the words tell me?**

- $\cot^{-1}\frac1u$ → $\tan^{-1}u$ for $u\gt0$, $\pi+\tan^{-1}u$ for $u\lt0$
- $\lvert y\rvert\lt3$ → $9-y^2\gt0$: the sign is the sign of $y$

**3. What do I want, and what is equal to what?**

- I want: Sum of the solutions.
- **My strategy:** **Two cases. One quadratic each. Keep only $y$ with the right sign.**

**4. Which concept, and why?**

- cotangent of a negative number: its angle lies between $\frac\pi2$ and $\pi$.

📖 **Not clear yet? Read:** [Lesson 3: Negative inputs](./00-learn.md#3-negative-inputs) · [Lesson 10: Equations: solve, then test](./00-learn.md#10-equations-solve-then-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Two cases. One quadratic each. Keep only $y$ with the right sign.**

**Step 1.** $y\gt0$:

$$2\tan^{-1}u=\tfrac{2\pi}3\ \Rightarrow\ \frac{6y}{9-y^2}=\sqrt3\ \Rightarrow\ y^2+2\sqrt3y-9=0\ \Rightarrow\ y=\sqrt3$$

**Step 2.** $y\lt0$:

$$2\tan^{-1}u+\underbrace{\pi}_{\text{negative number}}=\tfrac{2\pi}3\ \Rightarrow\ \frac{6y}{9-y^2}=-\frac1{\sqrt3}\ \Rightarrow\ y^2-6\sqrt3y-9=0\ \Rightarrow\ y=3\sqrt3-6$$

**Step 3.** Sum: $4\sqrt3-6$

**✅ Answer.** (C) $4\sqrt3-6$

**🔍 Does it make sense?** $3\sqrt3-6=-0.80$, inside the window ✓.

**🩺 Postmortem**

- **Where students slip:** Only the positive case: answer $\sqrt3$, not among the options.
- **Remember:** $\cot^{-1}$ with letters: ask for the sign first.

</details>

---

<a id="ja8"></a>
### JA8 · Three over five

`JEE Advanced 2024 · Paper 2` · single correct · ★☆☆

![JA8 Three over five](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

The value of $\tan\big(\sin^{-1}\frac35-2\cos^{-1}\frac2{\sqrt5}\big)$ is

- **(A)** $\frac7{24}$
- **(B)** $-\frac7{24}$
- **(C)** $-\frac5{24}$
- **(D)** $\frac5{24}$

**What it tests:** Even Advanced has easy questions. Take them.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Two triangles: $3,4,5$ and $1,2,\sqrt5$. Everything into tangents.

**2. What do the words tell me?**

- $\cos^{-1}\frac2{\sqrt5}$ → tangent $\frac12$

**3. What do I want, and what is equal to what?**

- I want: The tangent.
- **My strategy:** **Tangents: $\frac34$ and the double of $\frac12$.**

**4. Which concept, and why?**

- one triangle: From one ratio draw the right triangle and read every other ratio.
- double angle: $\tan2t=\frac{2\tan t}{1-\tan^2t}$, $\sin2t=\frac{2\tan t}{1+\tan^2t}$.

📖 **Not clear yet? Read:** [Lesson 6: One triangle, all functions](./00-learn.md#6-one-triangle-all-functions) · [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#8-double-angles-and-what-happens-beyond-x--1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Tangents: $\frac34$ and the double of $\frac12$.**

**Step 1.** Double:

$$\tan2b=\frac{\underbrace{1}_{\text{2 times 1/2}}}{\underbrace{3/4}_{\text{1 - 1/4}}}=\frac43$$

**Step 2.** Difference:

$$\frac{\frac34-\frac43}{1+\frac34\cdot\frac43}=\frac{-7/12}2=-\frac7{24}$$

**✅ Answer.** (B) $-\frac7{24}$

**🔍 Does it make sense?** $36.9^\circ-53.1^\circ=-16.3^\circ$: negative and small ✓.

**🩺 Postmortem**

- **Where students slip:** Losing the minus sign.
- **Remember:** First look at the sizes of the angles: the sign is clear at once.

</details>

---

<a id="ja9"></a>
### JA9 · Theta on both sides

`JEE Advanced 2025 · Paper 2` · single correct · ★★★

![JA9 Theta on both sides](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

The number of real solutions of $\theta=\tan^{-1}(2\tan\theta)-\frac12\sin^{-1}\Big(\frac{6\tan\theta}{9+\tan^2\theta}\Big)$ is

- **(A)** $1$
- **(B)** $2$
- **(C)** $3$
- **(D)** $5$

**What it tests:** Find the double angle in the last fraction.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Divide top and bottom by $9$: $\frac{2\cdot t/3}{1+(t/3)^2}$. This is $\sin2\varphi$ with $\tan\varphi=\frac t3$. So half the $\sin^{-1}$ is $\varphi$, as long as $\lvert t\rvert\le3$. Beyond that $\sin^{-1}$ folds back: a second case.

**2. What do the words tell me?**

- $\frac{6t}{9+t^2}$ → $\sin2\varphi$ with $\tan\varphi=\frac t3$

**3. What do I want, and what is equal to what?**

- I want: How many $\theta$?
- **My strategy:** **$t=\tan\theta$. Case $\lvert t\rvert\le3$, then case $\lvert t\rvert\gt3$.**

**4. Which concept, and why?**

- double angle: $\tan2t=\frac{2\tan t}{1-\tan^2t}$, $\sin2t=\frac{2\tan t}{1+\tan^2t}$.
- difference of arctangents: $\tan^{-1}a-\tan^{-1}b=\tan^{-1}\frac{a-b}{1+ab}$ for $a,b\gt0$.
- principal values: $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$: from $-\frac\pi2$ to $\frac\pi2$. $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$: from $0$ to $\pi$.

📖 **Not clear yet? Read:** [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#8-double-angles-and-what-happens-beyond-x--1) · [Lesson 10: Equations: solve, then test](./00-learn.md#10-equations-solve-then-test)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **$t=\tan\theta$. Case $\lvert t\rvert\le3$, then case $\lvert t\rvert\gt3$.**

**Step 1.** Case $\lvert t\rvert\le3$, take the tangent:

$$t=\frac{\underbrace{2t-\frac t3}_{\text{difference}}}{1+\underbrace{2t\cdot\frac t3}_{\text{product}}}=\frac{5t}{3+2t^2}\ \Rightarrow\ t=0,\ t=\pm1$$

**Step 2.** Case $t\gt3$: $\frac12\sin^{-1}(\ldots)=\frac\pi2-\varphi$. Then

$$t=\frac{2t^2-3}{7t}\ \Rightarrow\ 5t^2=-3:\ \text{impossible}$$

For $t\lt-3$ the same.

**Step 3.** The right side always lies between $-\frac\pi2$ and $\frac\pi2$. So each $t$ gives one $\theta$: $3$ solutions.

**✅ Answer.** (C) $3$

**🔍 Does it make sense?** $\theta=45^\circ$: $63.4^\circ-\frac12\cdot36.9^\circ=45^\circ$ ✓. The paper prints C.

**🩺 Postmortem**

- **Where students slip:** Forgetting the second case. Here it adds nothing, but you must look.
- **Remember:** $\sin^{-1}(\sin2\varphi)$: always ask how large $2\varphi$ is.

</details>

---

<a id="ja10"></a>
### JA10 · Minus eleven radians

`JEE Advanced 2026 · Paper 1` · single correct · ★★☆

![JA10 Minus eleven radians](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

The value of $\cot^{-1}(\cot(-11))+10\sin\big(2\cos^{-1}\frac1{\sqrt2}\big)+10\sin(2\tan^{-1}2)$ (principal values) is

- **(A)** $3\pi+7$
- **(B)** $7$
- **(C)** $4\pi+7$
- **(D)** $3\pi-5$

**What it tests:** Bring $-11$ home.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $\cot$ repeats after $\pi$. So add multiples of $\pi$ to $-11$ until the angle lies between $0$ and $\pi$. The other two terms are double angles.

**2. What do the words tell me?**

- $\cot^{-1}(\cot t)$ → $t+n\pi$ in $(0,\pi)$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Three small tasks. Add.**

**4. Which concept, and why?**

- there and back: $\cot^{-1}(\cot t)$ is $t$ moved into $(0,\pi)$.
- double angle: $\tan2t=\frac{2\tan t}{1-\tan^2t}$, $\sin2t=\frac{2\tan t}{1+\tan^2t}$.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#4-there-and-back-the-zigzag) · [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#8-double-angles-and-what-happens-beyond-x--1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Three small tasks. Add.**

**Step 1.** First: $4\pi=12.57$, so

$$-11+4\pi=1.57\ \Rightarrow\ \underbrace{4\pi-11}_{\text{lies in (0, pi)}}$$

**Step 2.** Second: $2\cdot45^\circ=90^\circ$: $10$. Third:

$$10\cdot\frac{\underbrace{2\cdot2}_{\text{2 tan}}}{\underbrace{1+4}_{\text{1 + tan squared}}}=8$$

**Step 3.** $4\pi-11+10+8=4\pi+7$

**✅ Answer.** (C) $4\pi+7$

**🔍 Does it make sense?** The paper prints C ✓.

**🩺 Postmortem**

- **Where students slip:** Adding only $3\pi$: $-11+9.42$ is still negative.
- **Remember:** Radians: use $\pi\approx3.14$ and look for the window.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2015 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The questions of 2015, 2018 and 2019 are retold from their well-known versions. The papers of 2021 to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
