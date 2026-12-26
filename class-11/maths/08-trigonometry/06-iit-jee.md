# Trigonometry — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Two tangents from a quadratic · [JM2](#jm2) Least value of a mixture · [JM3](#jm3) Ten, fifty, seventy · [JM4](#jm4) One over sine minus root three over cosine · [JM5](#jm5) Powers up to twelve · [JM6](#jm6) Two cotangents and a one · [JM7](#jm7) Do not divide by zero · [JM8](#jm8) For which p is there a solution? · [JM9](#jm9) Line meets tangent · [JM10](#jm10) When is it a whole number?

**🟥 JEE Advanced** — [JA1](#ja1) Two half angles betray a right angle · [JA2](#ja2) Hidden in one angle · [JA3](#ja3) Cotangents of a triangle · [JA4](#ja4) Four inequalities · [JA5](#ja5) Count in the right window · [JA6](#ja6) Four fractions become one · [JA7](#ja7) Sides in equal steps, one obtuse angle · [JA8](#ja8) Eleven halves · [JA9](#ja9) Every second gap · [JA10](#ja10) Five factors, one stays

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
| $a\sin x+b\cos x$ | one wave, $\pm\sqrt{a^2+b^2}$ |
| squares and products | double angle |
| has a solution, integer values | find the range first |
| number of solutions | list, then cut with the window |
| $1\pm\cos\theta$ | half angle |
| $\cot$ in a triangle | $\frac{b^2+c^2-a^2}{4\Delta}$ |
| angles in equal steps | telescope with cotangents |
| angles times three | triple angle, product collapses |

Look at the **angles first**: sums, differences, doubles. The right formula follows from them.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Two tangents from a quadratic

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★★☆

![JM1 Two tangents from a quadratic](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$\tan A$ and $\tan B$, $A,B\in(-\frac\pi2,\frac\pi2)$, are the roots of $x^2-2x-5=0$. Then $20\sin^2\big(\frac{A+B}2\big)$ is

- **(A)** $10+\sqrt{10}$
- **(B)** $10-2\sqrt{10}$
- **(C)** $10-3\sqrt{10}$
- **(D)** $10-\sqrt{10}$

**What it tests:** Sum and product give the sum of the angles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** You never need $A$ and $B$. $\tan(A+B)$ needs only sum and product. The half angle comes from $\cos(A+B)$.

**2. What do the words tell me?**

- roots of a quadratic → sum $2$, product $-5$
- $\sin^2$ of the half → $2\sin^2\frac u2=1-\cos u$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **$\tan(A+B)$, then the sign of the cosine.**

**4. Which concept, and why?**

- adding angles: $\sin(a\pm b)$, $\cos(a\pm b)$: read them backwards.
- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.

📖 **Not clear yet? Read:** [Lesson 6: Adding angles](./00-learn.md#6-adding-angles) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **$\tan(A+B)$, then the sign of the cosine.**

**Step 1.** Tangent:

$$\tan(A+B)=\frac{\underbrace{2}_{\text{sum}}}{\underbrace{1+5}_{\text{1 - product}}}=\frac13$$

**Step 2.** $A$ is positive, $B$ negative, so $A+B$ lies between $-90^\circ$ and $90^\circ$: $\cos(A+B)=\frac3{\sqrt{10}}$.

$$10\thinspace (\underbrace{1-\tfrac3{\sqrt{10}}}_{\text{2 sin squared of the half}})=10-3\sqrt{10}$$

**✅ Answer.** (C) $10-3\sqrt{10}$

**🔍 Does it make sense?** $0.51$: small, as $A+B\approx18^\circ$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the negative cosine: $10+3\sqrt{10}$.
- **Remember:** Product negative: one angle on each side of zero.

</details>

---

<a id="jm2"></a>
### JM2 · Least value of a mixture

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★★☆

![JM2 Least value of a mixture](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The least value of $\cos^2\theta-6\sin\theta\cos\theta+3\sin^2\theta+2$ is

- **(A)** $4-\sqrt{10}$
- **(B)** $-1$
- **(C)** $4+\sqrt{10}$
- **(D)** $1$

**What it tests:** Go to the double angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Squares and the product all become functions of $2\theta$. Then it is a constant plus one wave.

**2. What do the words tell me?**

- least value → constant minus $\sqrt{a^2+b^2}$

**3. What do I want, and what is equal to what?**

- I want: Minimum.
- **My strategy:** **Everything in $2\theta$.**

**4. Which concept, and why?**

- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.
- one wave: $a\sin x+b\cos x$ runs between $\pm\sqrt{a^2+b^2}$.

📖 **Not clear yet? Read:** [Lesson 10: Two waves make one](./00-learn.md#10-two-waves-make-one) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Everything in $2\theta$.**

**Step 1.** Rewrite:

$$\underbrace{\tfrac{1+\cos2\theta}2}_{\text{cos squared}}-\underbrace{3\sin2\theta}_{\text{product}}+\underbrace{\tfrac{3-3\cos2\theta}2}_{\text{3 sin squared}}+2=4-(\cos2\theta+3\sin2\theta)$$

**Step 2.** Least: $4-\sqrt{1+9}=4-\sqrt{10}$

**✅ Answer.** (A) $4-\sqrt{10}$

**🔍 Does it make sense?** $\theta=0$ gives $3$, $\theta=45^\circ$ gives $1$; the least is $0.84$ ✓.

**🩺 Postmortem**

- **Where students slip:** Treating $\sin$ and $\cos$ as independent.
- **Remember:** Squares and products: first $2\theta$.

</details>

---

<a id="jm3"></a>
### JM3 · Ten, fifty, seventy

`JEE Main 2026 · 2 April, Shift 1` · single correct · ★☆☆

![JM3 Ten, fifty, seventy](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$\sin\frac\pi{18}\sin\frac{5\pi}{18}\sin\frac{7\pi}{18}=K$. The value of $\sin\frac{10K\pi}3$ is

- **(A)** $\frac{\sqrt3+1}{2\sqrt2}$
- **(B)** $\frac{\sqrt3-1}{\sqrt2}$
- **(C)** $\frac{\sqrt3}2$
- **(D)** $\frac12$

**What it tests:** A famous product.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** $10^\circ,50^\circ,70^\circ$ are $x$, $60^\circ-x$, $60^\circ+x$ with $x=10^\circ$. Their product is $\frac14\sin3x$.

**2. What do the words tell me?**

- $\frac\pi{18}$ → $10^\circ$

**3. What do I want, and what is equal to what?**

- I want: Last sine.
- **My strategy:** **$K=\frac14\sin30^\circ$. Then the angle.**

**4. Which concept, and why?**

- sixty rule: $\sin x\sin(60^\circ-x)\sin(60^\circ+x)=\frac14\sin3x$

📖 **Not clear yet? Read:** [Lesson 8: Sum into product, product into sum](./00-learn.md#8-sum-into-product-product-into-sum) · [Lesson 14: Long rows that collapse](./00-learn.md#14-long-rows-that-collapse) · [Lesson 6: Adding angles](./00-learn.md#6-adding-angles)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **$K=\frac14\sin30^\circ$. Then the angle.**

**Step 1.** Product:

$$K=\tfrac14\cdot\underbrace{\tfrac12}_{\text{sin 30}}=\tfrac18$$

**Step 2.** Angle:

$$\tfrac{10\pi}{24}=\underbrace{75^\circ}_{\text{45 + 30}}\ \Rightarrow\ \sin75^\circ=\frac{\sqrt3+1}{2\sqrt2}$$

**✅ Answer.** (A) $\frac{\sqrt3+1}{2\sqrt2}$

**🔍 Does it make sense?** $0.966$: close to $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Multiplying out with sum formulas: works, but slower.
- **Remember:** $x$, $60^\circ-x$, $60^\circ+x$: triple angle.

</details>

---

<a id="jm4"></a>
### JM4 · One over sine minus root three over cosine

`JEE Main 2026 · 21 January, Shift 1` · single correct · ★☆☆

![JM4 One over sine minus root three over cosine](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The value of $\mathrm{cosec}\thinspace 10^\circ-\sqrt3\sec10^\circ$ is

- **(A)** $2$
- **(B)** $6$
- **(C)** $8$
- **(D)** $4$

**What it tests:** Common denominator, one wave.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Above appears $\cos10^\circ-\sqrt3\sin10^\circ$: this is one wave with height $2$. Below is half a double angle.

**2. What do the words tell me?**

- $1$ and $\sqrt3$ → angles $30^\circ$ and $60^\circ$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Put together, factor $2$.**

**4. Which concept, and why?**

- adding angles: $\sin(a\pm b)$, $\cos(a\pm b)$: read them backwards.
- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.

📖 **Not clear yet? Read:** [Lesson 10: Two waves make one](./00-learn.md#10-two-waves-make-one) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Put together, factor $2$.**

**Step 1.** Fraction:

$$\frac{\underbrace{\cos10^\circ-\sqrt3\sin10^\circ}_{\text{2 sin(30 - 10)}}}{\underbrace{\sin10^\circ\cos10^\circ}_{\text{half of sin 20}}}=\frac{2\sin20^\circ}{\frac12\sin20^\circ}=4$$

**✅ Answer.** (D) $4$

**🔍 Does it make sense?** $5.76-1.76=4.00$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $2\sin(30^\circ+10^\circ)$.
- **Remember:** $1,\sqrt3$: factor $2$ and use $30^\circ$.

</details>

---

<a id="jm5"></a>
### JM5 · Powers up to twelve

`JEE Main 2025 · 29 January, Shift 2` · single correct · ★★☆

![JM5 Powers up to twelve](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$\sin x+\sin^2x=1$, $x\in(0,\frac\pi2)$. The value of $(\cos^{12}x+\tan^{12}x)+3(\cos^{10}x+\tan^{10}x+\cos^8x+\tan^8x)+(\cos^6x+\tan^6x)$ is

- **(A)** $3$
- **(B)** $4$
- **(C)** $2$
- **(D)** $1$

**What it tests:** One small fact changes everything.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $\sin x=1-\sin^2x=\cos^2x$. Then also $\tan^2x=\frac{\sin^2x}{\cos^2x}=\sin x$. So all are powers of $s=\sin x$.

**2. What do the words tell me?**

- $\sin x+\sin^2x=1$ → $\cos^2x=s$, $\tan^2x=s$
- $1,3,3,1$ → a cube

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Replace, then recognise $(s^2+s)^3$.**

**4. Which concept, and why?**

- cube: $(u+v)^3=u^3+3u^2v+3uv^2+v^3$

📖 **Not clear yet? Read:** [Lesson 4: Pythagoras in the circle](./00-learn.md#4-pythagoras-in-the-circle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Replace, then recognise $(s^2+s)^3$.**

**Step 1.** Replace:

$$2(s^6+3s^5+3s^4+s^3)=2(\underbrace{s^2+s}_{\text{= 1}})^3=2$$

**✅ Answer.** (C) $2$

**🔍 Does it make sense?** $\cos$ and $\tan$ bring the same: factor $2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Solving for $\sin x=\frac{\sqrt5-1}2$ and calculating.
- **Remember:** Factors $1,3,3,1$: third power.

</details>

---

<a id="jm6"></a>
### JM6 · Two cotangents and a one

`JEE Main 2025 · 23 January, Shift 1` · single correct · ★☆☆

![JM6 Two cotangents and a one](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The value of $(\sin70^\circ)(\cot10^\circ\cot70^\circ-1)$ is

- **(A)** $0$
- **(B)** $\frac23$
- **(C)** $1$
- **(D)** $\frac32$

**What it tests:** Common denominator.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** With sines below, $\cos\cos-\sin\sin$ appears above: the cosine of a sum.

**2. What do the words tell me?**

- $\cot\cot-1$ → $\frac{\cos(a+b)}{\sin a\sin b}$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **One fraction.**

**4. Which concept, and why?**

- adding angles: $\sin(a\pm b)$, $\cos(a\pm b)$: read them backwards.

📖 **Not clear yet? Read:** [Lesson 6: Adding angles](./00-learn.md#6-adding-angles) · [Lesson 5: Mirrors and quarter turns](./00-learn.md#5-mirrors-and-quarter-turns)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **One fraction.**

**Step 1.** Fraction:

$$\sin70^\circ\cdot\frac{\underbrace{\cos80^\circ}_{\text{10 + 70}}}{\sin10^\circ\sin70^\circ}=\frac{\cos80^\circ}{\sin10^\circ}=1$$

**✅ Answer.** (C) $1$

**🔍 Does it make sense?** $\cos80^\circ=\sin10^\circ$ ✓.

**🩺 Postmortem**

- **Where students slip:** Decimal numbers: possible for checking.
- **Remember:** Products of $\cot$ or $\tan$ with $\pm1$: angle sum.

</details>

---

<a id="jm7"></a>
### JM7 · Do not divide by zero

`JEE Main 2026 · 6 April, Shift 1` · single correct · ★★☆

![JM7 Do not divide by zero](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$S=\{\theta\in(-2\pi,2\pi):\cos\theta+1=\sqrt3\sin\theta\}$. The sum of all $\theta$ in $S$ is

- **(A)** $-\frac{2\pi}3$
- **(B)** $-\frac{4\pi}3$
- **(C)** $\frac{2\pi}3$
- **(D)** $\frac{4\pi}3$

**What it tests:** Half angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** $1+\cos\theta=2\cos^2\frac\theta2$ and $\sin\theta=2\sin\frac\theta2\cos\frac\theta2$. The common factor may be zero: this gives solutions too.

**2. What do the words tell me?**

- $1+\cos\theta$ → half angle
- $(-2\pi,2\pi)$ → $\frac\theta2$ in $(-\pi,\pi)$

**3. What do I want, and what is equal to what?**

- I want: Sum of the solutions.
- **My strategy:** **Factor out $\cos\frac\theta2$. Two cases.**

**4. Which concept, and why?**

- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.

📖 **Not clear yet? Read:** [Lesson 9: Equations: at which moments?](./00-learn.md#9-equations-at-which-moments) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Factor out $\cos\frac\theta2$. Two cases.**

**Step 1.** Factor:

$$2\cos\tfrac\theta2\Big(\underbrace{\cos\tfrac\theta2-\sqrt3\sin\tfrac\theta2}_{\text{second case}}\Big)=0$$

**Step 2.** Solutions:

$$\underbrace{\theta=\pm\pi}_{\text{cos = 0}}\qquad\underbrace{\tan\tfrac\theta2=\tfrac1{\sqrt3}:\ \theta=\tfrac\pi3,\ -\tfrac{5\pi}3}_{\text{second case}}$$

Sum: $-\frac{4\pi}3$

**✅ Answer.** (B) $-\frac{4\pi}3$

**🔍 Does it make sense?** $\theta=\pi$: $0=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $\cos\frac\theta2$: here $\pm\pi$ cancel in the sum, but in a counting question two solutions are lost.
- **Remember:** Factor, never divide.

</details>

---

<a id="jm8"></a>
### JM8 · For which p is there a solution?

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★★☆

![JM8 For which p is there a solution?](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

The sum of all integers $p$ for which $3\sin^2x+12\cos x-3=p$, $x\in\mathbb R$, has at least one solution is

- **(A)** $-54$
- **(B)** $-60$
- **(C)** $-75$
- **(D)** $-84$

**What it tests:** Range of the left side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Write all with $c=\cos x$: a parabola. But $c$ lives only between $-1$ and $1$, and the vertex is far outside.

**2. What do the words tell me?**

- has a solution → $p$ lies in the range
- $c=\cos x$ → $-1\le c\le1$

**3. What do I want, and what is equal to what?**

- I want: Sum of the integers.
- **My strategy:** **$p=12c-3c^2$ on $[-1,1]$.**

**4. Which concept, and why?**

- parabola on an interval: Vertex outside: only the ends count.

📖 **Not clear yet? Read:** [Lesson 9: Equations: at which moments?](./00-learn.md#9-equations-at-which-moments) · [Quadratic Equations, Lesson 6: Greatest and least](../02-quadratic-equations/00-learn.md#6-greatest-and-least)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$p=12c-3c^2$ on $[-1,1]$.**

**Step 1.** Range: vertex at $c=2$, so increasing.

$$\underbrace{-15}_{\text{c = -1}}\le p\le\underbrace{9}_{\text{c = 1}}$$

**Step 2.** Sum: $-9$ to $9$ cancel.

$$-(10+11+12+13+14+15)=-75$$

**✅ Answer.** (C) $-75$

**🔍 Does it make sense?** $6\cdot12.5=75$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the value at the vertex: $12$.
- **Remember:** After a substitution: write the limits at once.

</details>

---

<a id="jm9"></a>
### JM9 · Line meets tangent

`JEE Main 2025 · 3 April, Shift 1` · single correct · ★★☆

![JM9 Line meets tangent](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The number of solutions of $2x+3\tan x=\pi$ in $[-2\pi,2\pi]$ without $\pm\frac\pi2,\pm\frac{3\pi}2$ is

- **(A)** $4$
- **(B)** $5$
- **(C)** $3$
- **(D)** $6$

**What it tests:** Draw, do not solve.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** $\tan x=\frac{\pi-2x}3$: branches that rise from $-\infty$ to $\infty$, and a falling line. Each full branch is met exactly once.

**2. What do the words tell me?**

- number of solutions → count the meeting points

**3. What do I want, and what is equal to what?**

- I want: Number.
- **My strategy:** **Full branches and the two half branches at the ends.**

**4. Which concept, and why?**

- rising and falling: One rises, one falls: at most one meeting point per branch.

📖 **Not clear yet? Read:** [Lesson 9: Equations: at which moments?](./00-learn.md#9-equations-at-which-moments) · [Lesson 3: Unroll the circle: waves](./00-learn.md#3-unroll-the-circle-waves)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Full branches and the two half branches at the ends.**

**Step 1.** Branches:

$$\underbrace{1}_{\text{from -2 pi to -3 pi/2}}+\underbrace{3}_{\text{three full branches}}+\underbrace{1}_{\text{from 3 pi/2 to 2 pi}}=5$$

**Step 2.** Ends: at $-2\pi$ the line has $\frac{5\pi}3\gt0$, at $2\pi$ it has $-\pi\lt0$: both half branches are met.

**✅ Answer.** (B) $5$

**🔍 Does it make sense?** The line crosses zero at $x=\frac\pi2$, exactly between two branches ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the half branches.
- **Remember:** Mixed equation ($x$ and $\tan x$): picture.

</details>

---

<a id="jm10"></a>
### JM10 · When is it a whole number?

`JEE Main 2026 · 2 April, Shift 1` · single correct · ★★★

![JM10 When is it a whole number?](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$S=\{x\in[-\pi,\pi]:\sin x(\sin x+\cos x)=a,\ a\in\mathbb Z\}$. Then $n(S)$ is

- **(A)** $3$
- **(B)** $6$
- **(C)** $7$
- **(D)** $9$

**What it tests:** Range first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The left side is a constant plus a small wave. Its range is short, so only few integers are possible.

**2. What do the words tell me?**

- $a$ integer → integers in the range
- $[-\pi,\pi]$ → both ends count

**3. What do I want, and what is equal to what?**

- I want: Number of $x$.
- **My strategy:** **Which $a$? Then solve for each.**

**4. Which concept, and why?**

- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.
- one wave: $a\sin x+b\cos x$ runs between $\pm\sqrt{a^2+b^2}$.

📖 **Not clear yet? Read:** [Lesson 10: Two waves make one](./00-learn.md#10-two-waves-make-one) · [Lesson 9: Equations: at which moments?](./00-learn.md#9-equations-at-which-moments)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Which $a$? Then solve for each.**

**Step 1.** Range:

$$\underbrace{\tfrac12+\tfrac12(\sin2x-\cos2x)}_{\text{between -0.21 and 1.21}}\ \Rightarrow\ a=0\text{ or }1$$

**Step 2.** $a=0$: $\sin x=0$ or $\tan x=-1$:

$$\underbrace{-\pi,0,\pi}_{\text{three}}\quad\underbrace{-\tfrac\pi4,\tfrac{3\pi}4}_{\text{two}}$$

**Step 3.** $a=1$: $\sin x\cos x=\cos^2x$:

$$\underbrace{\pm\tfrac\pi2}_{\text{cos = 0}}\quad\underbrace{\tfrac\pi4,-\tfrac{3\pi}4}_{\text{tan = 1}}\ \Rightarrow\ 5+4=9$$

**✅ Answer.** (D) $9$

**🔍 Does it make sense?** All nine are different ✓.

**🩺 Postmortem**

- **Where students slip:** Losing $\pm\frac\pi2$ by dividing by $\cos x$, or one end of the interval.
- **Remember:** Integer values: range first.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Two half angles betray a right angle

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★★

![JA1 Two half angles betray a right angle](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$x,y,z$ are the sides of a triangle opposite to the angles $X,Y,Z$, and $\tan\frac X2+\tan\frac Z2=\frac{2y}{x+y+z}$. Which are true?

- **(A)** $2Y=X+Z$
- **(B)** $Y=X+Z$
- **(C)** $\tan\frac X2=\frac x{y+z}$
- **(D)** $x^2+z^2-y^2=xz$

**What it tests:** Half angles with s.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** $\tan\frac X2=\frac\Delta{s(s-x)}$. Add the two: above appears $(s-z)+(s-x)=y$. The rest is one simple condition.

**2. What do the words tell me?**

- $x+y+z$ → $2s$
- $\tan\frac X2$ → formula with $\Delta$ and $s$

**3. What do I want, and what is equal to what?**

- I want: What kind of triangle?
- **My strategy:** **$\Delta=(s-x)(s-z)$ means $\tan\frac Y2=1$.**

**4. Which concept, and why?**

- half angles: $\tan\frac X2=\frac\Delta{s(s-x)}=\frac{(s-y)(s-z)}\Delta$
- triangle: $\frac a{\sin A}=2R$, $\cos A=\frac{b^2+c^2-a^2}{2bc}$, area $\Delta=\frac12bc\sin A=rs$.

📖 **Not clear yet? Read:** [Lesson 11: Triangles without a right angle](./00-learn.md#11-triangles-without-a-right-angle) · [Lesson 13: When three angles make 180°](./00-learn.md#13-when-three-angles-make-180)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **$\Delta=(s-x)(s-z)$ means $\tan\frac Y2=1$.**

**Step 1.** Add:

$$\frac\Delta s\cdot\frac{\underbrace{y}_{\text{(s-z) + (s-x)}}}{(s-x)(s-z)}=\frac ys\ \Rightarrow\ \Delta=(s-x)(s-z)$$

**Step 2.** So

$$\tan\tfrac Y2=\underbrace{\frac{(s-x)(s-z)}\Delta}_{\text{= 1}}\ \Rightarrow\ Y=90^\circ$$

**Step 3.** (B) $Y=X+Z$: **true**. (A) false. (D) would mean $Y=60^\circ$: **false**.

**Step 4.** (C) $\tan\frac X2=\frac{\sin X}{1+\cos X}=\frac{x/y}{1+z/y}=\frac x{y+z}$: **true**.

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** Test $3,4,5$ with $y=5$: $\frac13+\frac12=\frac56=\frac{10}{12}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Not testing with $3,4,5$: this shows the answer in ten seconds.
- **Remember:** Suspicion of a right angle: test $3,4,5$.

</details>

---

<a id="ja2"></a>
### JA2 · Hidden in one angle

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA2 Hidden in one angle](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$f(x)=(3-\sin2\pi x)\sin\big(\pi x-\frac\pi4\big)-\sin\big(3\pi x+\frac\pi4\big)$ on $[0,2]$. $\{x:f(x)\ge0\}=[\alpha,\beta]$. Find $\beta-\alpha$.

**What it tests:** Give the shifted angle a name.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Put $y=\pi x-\frac\pi4$. Then $2\pi x=2y+\frac\pi2$ and $3\pi x+\frac\pi4=3y+\pi$. All becomes a function of $\sin y$.

**2. What do the words tell me?**

- three different angles → write all with $y$
- $f\ge0$ → sign of one factor

**3. What do I want, and what is equal to what?**

- I want: Length of the interval.
- **My strategy:** **$f=\sin y\thinspace (5-2\sin^2y)$.**

**4. Which concept, and why?**

- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.
- triple angle: $\sin3y=3\sin y-4\sin^3y$

📖 **Not clear yet? Read:** [Lesson 5: Mirrors and quarter turns](./00-learn.md#5-mirrors-and-quarter-turns) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle) · [Lesson 9: Equations: at which moments?](./00-learn.md#9-equations-at-which-moments)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **$f=\sin y\thinspace (5-2\sin^2y)$.**

**Step 1.** With $y$:

$$(\underbrace{3-\cos2y}_{\text{2 + 2 sin squared}})\sin y+\underbrace{\sin3y}_{\text{minus sin(3y + pi)}}=5\sin y-2\sin^3y$$

**Step 2.** Sign: $5-2\sin^2y$ is always positive. So

$$\sin y\ge0\ \Rightarrow\ \underbrace{0\le\pi x-\tfrac\pi4\le\pi}_{\text{half a round}}\ \Rightarrow\ \tfrac14\le x\le\tfrac54$$

**✅ Answer.** $1$

**🔍 Does it make sense?** Half a period of $\sin\pi x$ has the length $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Expanding with $\frac1{\sqrt2}$ everywhere.
- **Remember:** Several shifted angles: name the simplest one.

</details>

---

<a id="ja3"></a>
### JA3 · Cotangents of a triangle

`JEE Advanced 2021 · Paper 1` · numerical value · ★★☆

![JA3 Cotangents of a triangle](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

In the triangle $ABC$ is $AB=\sqrt{23}$, $BC=3$, $CA=4$. Find $\dfrac{\cot A+\cot C}{\cot B}$.

**What it tests:** Each cotangent has the same denominator.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** $\cot A=\frac{\cos A}{\sin A}=\frac{b^2+c^2-a^2}{4\Delta}$. In the ratio the area cancels.

**2. What do the words tell me?**

- sides given → $a=3$, $b=4$, $c^2=23$

**3. What do I want, and what is equal to what?**

- I want: The ratio.
- **My strategy:** **Write all three with $4\Delta$ below.**

**4. Which concept, and why?**

- triangle: $\frac a{\sin A}=2R$, $\cos A=\frac{b^2+c^2-a^2}{2bc}$, area $\Delta=\frac12bc\sin A=rs$.

📖 **Not clear yet? Read:** [Lesson 11: Triangles without a right angle](./00-learn.md#11-triangles-without-a-right-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Write all three with $4\Delta$ below.**

**Step 1.** Above:

$$\underbrace{(b^2+c^2-a^2)}_{\text{A}}+\underbrace{(a^2+b^2-c^2)}_{\text{C}}=2b^2=32$$

**Step 2.** Below:

$$a^2+c^2-b^2=9+23-16=16\ \Rightarrow\ \frac{32}{16}=2$$

**✅ Answer.** $2$

**🔍 Does it make sense?** Only squares are needed: therefore $\sqrt{23}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the area.
- **Remember:** $\cot A=\frac{b^2+c^2-a^2}{4\Delta}$

</details>

---

<a id="ja4"></a>
### JA4 · Four inequalities

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★★

![JA4 Four inequalities](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A triangle $PQR$ has the sides $p,q,r$ opposite to $P,Q,R$. Which are true?

- **(A)** $\cos P\ge1-\frac{p^2}{2qr}$
- **(B)** $\cos R\ge\big(\frac{q-r}{p+q}\big)\cos P+\big(\frac{p-r}{p+q}\big)\cos Q$
- **(C)** $\frac{q+r}p\lt2\frac{\sqrt{\sin Q\sin R}}{\sin P}$
- **(D)** If $p\lt q$ and $p\lt r$, then $\cos Q\gt\frac pr$ and $\cos R\gt\frac pq$.

**What it tests:** Cosine rule and projections.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Each option hides one well-known step: $q^2+r^2\ge2qr$, the projection rule, the mean inequality.

**2. What do the words tell me?**

- $\cos P\ge\ldots$ → cosine rule
- many cosines → $q=p\cos R+r\cos P$

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **Rewrite each until a known fact appears.**

**4. Which concept, and why?**

- triangle: $\frac a{\sin A}=2R$, $\cos A=\frac{b^2+c^2-a^2}{2bc}$, area $\Delta=\frac12bc\sin A=rs$.
- projection rule: $q=p\cos R+r\cos P$

📖 **Not clear yet? Read:** [Lesson 11: Triangles without a right angle](./00-learn.md#11-triangles-without-a-right-angle) · [Sequences Series, Lesson 12: Greatest and least with AM and GM](../03-sequences-series/00-learn.md#12-greatest-and-least-with-am-and-gm)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Rewrite each until a known fact appears.**

**Step 1.** (A)

$$\cos P=\frac{\underbrace{q^2+r^2}_{\text{at least 2qr}}-p^2}{2qr}\ge1-\frac{p^2}{2qr}:\ \text{true}$$

**Step 2.** (B) Multiply by $p+q$ and collect:

$$\underbrace{(p\cos R+r\cos P)}_{\text{= q}}+\underbrace{(q\cos R+r\cos Q)}_{\text{= p}}\ge\underbrace{q\cos P+p\cos Q}_{\text{= r}}:\ \text{true}$$

**Step 3.** (C) $\frac{q+r}p\ge\frac{2\sqrt{qr}}p=\frac{2\sqrt{\sin Q\sin R}}{\sin P}$: the other direction, **false**.

**Step 4.** (D) If $Q$ is obtuse, $\cos Q\lt0$: **false**.

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** (B) is the triangle inequality in disguise ✓.

**🩺 Postmortem**

- **Where students slip:** (D): assuming that all angles are acute. $p$ smallest does not say this.
- **Remember:** Inequality in a triangle: projection rule or AM and GM.

</details>

---

<a id="ja5"></a>
### JA5 · Count in the right window

`JEE Advanced 2022 · Paper 1` · matching list · ★★★

![JA5 Count in the right window](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

I $\{x\in[-\frac{2\pi}3,\frac{2\pi}3]:\cos x+\sin x=1\}$; II $\{x\in[-\frac{5\pi}{18},\frac{5\pi}{18}]:\sqrt3\tan3x=1\}$; III $\{x\in[-\frac{6\pi}5,\frac{6\pi}5]:2\cos2x=\sqrt3\}$; IV $\{x\in[-\frac{7\pi}4,\frac{7\pi}4]:\sin x-\cos x=1\}$. Number of elements: P two, Q three, R four, S five, T six.

- **(A)** I-P, II-S, III-P, IV-S
- **(B)** I-P, II-P, III-T, IV-R
- **(C)** I-Q, II-P, III-T, IV-S
- **(D)** I-Q, II-S, III-P, IV-R

**What it tests:** Solve, then cut.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The equations are easy. The work is in the windows: list the solutions and compare with the ends.

**2. What do the words tell me?**

- window → test the borders exactly

**3. What do I want, and what is equal to what?**

- I want: Four pairs.
- **My strategy:** **General solution, list, cut.**

**4. Which concept, and why?**

- one wave: $a\sin x+b\cos x$ runs between $\pm\sqrt{a^2+b^2}$.

📖 **Not clear yet? Read:** [Lesson 9: Equations: at which moments?](./00-learn.md#9-equations-at-which-moments)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **General solution, list, cut.**

**Step 1.** I:

$$\underbrace{0,\ \tfrac\pi2}_{\text{next: -3 pi/2, outside}}:\ 2\qquad\text{II: }\underbrace{\tfrac\pi{18},\ -\tfrac{5\pi}{18}}_{\text{step pi/3; the end counts}}:\ 2$$

**Step 2.** III: $x=\pm\frac\pi{12}+n\pi$:

$$\underbrace{\pm\tfrac\pi{12},\ \pm\tfrac{11\pi}{12},\ \pm\tfrac{13\pi}{12}}_{\text{13/12 is below 6/5}}:\ 6$$

**Step 3.** IV:

$$\underbrace{\tfrac\pi2,\ \pi,\ -\pi,\ -\tfrac{3\pi}2}_{\text{all inside 7 pi/4}}:\ 4$$

**✅ Answer.** (B) I-P, II-P, III-T, IV-R

**🔍 Does it make sense?** III decides: only (B) and (C) have T, and I has two ✓.

**🩺 Postmortem**

- **Where students slip:** II: missing the solution exactly at the border $-\frac{5\pi}{18}$.
- **Remember:** Closed interval: the ends belong to it.

</details>

---

<a id="ja6"></a>
### JA6 · Four fractions become one

`JEE Advanced 2022 · Paper 2` · numerical value · ★★★

![JA6 Four fractions become one](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$-\frac\pi4\lt\beta\lt0\lt\alpha\lt\frac\pi4$, $\sin(\alpha+\beta)=\frac13$, $\cos(\alpha-\beta)=\frac23$. Find the greatest integer $\le\Big(\frac{\sin\alpha}{\cos\beta}+\frac{\cos\beta}{\sin\alpha}+\frac{\cos\alpha}{\sin\beta}+\frac{\sin\beta}{\cos\alpha}\Big)^2$.

**What it tests:** Pair by denominators.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** First and third fraction have $\cos\beta$ and $\sin\beta$ below. Together they give $\cos(\alpha-\beta)$ above. The same with the other two.

**2. What do the words tell me?**

- four fractions → which two fit?
- $\sin(\alpha+\beta)$, $\cos(\alpha-\beta)$ → all shall end in these

**3. What do I want, and what is equal to what?**

- I want: The bracket.
- **My strategy:** **Two pairs, then double angles.**

**4. Which concept, and why?**

- adding angles: $\sin(a\pm b)$, $\cos(a\pm b)$: read them backwards.
- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.
- sums: $\sin2\alpha+\sin2\beta=2\sin(\alpha+\beta)\cos(\alpha-\beta)$

📖 **Not clear yet? Read:** [Lesson 8: Sum into product, product into sum](./00-learn.md#8-sum-into-product-product-into-sum) · [Lesson 6: Adding angles](./00-learn.md#6-adding-angles)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Two pairs, then double angles.**

**Step 1.** Pairs:

$$\cos(\alpha-\beta)\Big(\underbrace{\frac1{\sin\beta\cos\beta}}_{\text{2 over sin 2 beta}}+\underbrace{\frac1{\sin\alpha\cos\alpha}}_{\text{2 over sin 2 alpha}}\Big)=\frac43\cdot\frac{\sin2\alpha+\sin2\beta}{\sin2\alpha\sin2\beta}$$

**Step 2.** Above: $2\cdot\frac13\cdot\frac23=\frac49$. Below:

$$\tfrac12\big(\underbrace{\cos2(\alpha-\beta)}_{\text{2 times 4/9 - 1 = -1/9}}-\underbrace{\cos2(\alpha+\beta)}_{\text{1 - 2/9 = 7/9}}\big)=-\tfrac49$$

**Step 3.** Bracket $=-\frac43$, square $=\frac{16}9=1.78$

**✅ Answer.** $1$

**🔍 Does it make sense?** The signs of $\alpha$ and $\beta$ do not matter after squaring ✓.

**🩺 Postmortem**

- **Where students slip:** Finding $\alpha$ and $\beta$ themselves.
- **Remember:** Fractions with $\sin$ and $\cos$ of one angle below: join them.

</details>

---

<a id="ja7"></a>
### JA7 · Sides in equal steps, one obtuse angle

`JEE Advanced 2023 · Paper 2` · numerical value · ★★★

![JA7 Sides in equal steps, one obtuse angle](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

In an obtuse triangle $ABC$ the largest angle is $\frac\pi2$ more than the smallest, the sides are in A.P., and the corners lie on a circle of radius $1$. $a$ is the area. Find $(64a)^2$.

**What it tests:** One unknown angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Call the smallest angle $C$. Then the others are $90^\circ+C$ and $90^\circ-2C$. With $R=1$ the sides are twice the sines.

**2. What do the words tell me?**

- A.P. → smallest + largest $=2\cdot$ middle
- radius $1$ → side $=2\sin$

**3. What do I want, and what is equal to what?**

- I want: Area.
- **My strategy:** **Equation for $C$, then the area with sines.**

**4. Which concept, and why?**

- triangle: $\frac a{\sin A}=2R$, $\cos A=\frac{b^2+c^2-a^2}{2bc}$, area $\Delta=\frac12bc\sin A=rs$.
- area: $\Delta=2R^2\sin A\sin B\sin C$

📖 **Not clear yet? Read:** [Lesson 11: Triangles without a right angle](./00-learn.md#11-triangles-without-a-right-angle) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Equation for $C$, then the area with sines.**

**Step 1.** Sides:

$$\underbrace{\cos C+\sin C}_{\text{largest + smallest}}=2\cos2C=2(\cos C-\sin C)(\cos C+\sin C)\ \Rightarrow\ \cos C-\sin C=\tfrac12$$

**Step 2.** Square: $\sin2C=\frac34$, $\cos2C=\frac{\sqrt7}4$.

$$a=2\thinspace \underbrace{\cos C\sin C}_{\text{half of sin 2C}}\cos2C=\tfrac34\cdot\tfrac{\sqrt7}4=\tfrac{3\sqrt7}{16}$$

**Step 3.** $(64a)^2=(12\sqrt7)^2=1008$

**✅ Answer.** $1008$

**🔍 Does it make sense?** The $64$ removes all fractions ✓.

**🩺 Postmortem**

- **Where students slip:** Finding $C$ in degrees.
- **Remember:** $\cos C\pm\sin C$ known: square it.

</details>

---

<a id="ja8"></a>
### JA8 · Eleven halves

`JEE Advanced 2024 · Paper 1` · single correct · ★★★

![JA8 Eleven halves](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$\frac\pi2\lt x\lt\pi$ and $\cot x=\frac{-5}{\sqrt{11}}$. Then $\sin\frac{11x}2(\sin6x-\cos6x)+\cos\frac{11x}2(\sin6x+\cos6x)$ is

- **(A)** $\frac{\sqrt{11}-1}{2\sqrt3}$
- **(B)** $\frac{\sqrt{11}+1}{2\sqrt3}$
- **(C)** $\frac{\sqrt{11}+1}{3\sqrt2}$
- **(D)** $\frac{\sqrt{11}-1}{3\sqrt2}$

**What it tests:** Multiply out and sort.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Four products. Two of them are a cosine of a difference, two a sine of a difference. And $6x-\frac{11x}2=\frac x2$.

**2. What do the words tell me?**

- $6x$ and $\frac{11x}2$ → difference $\frac x2$
- second quadrant → $\frac x2$ between $45^\circ$ and $90^\circ$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **$\cos\frac x2+\sin\frac x2$, then half angles from $\cos x$.**

**4. Which concept, and why?**

- adding angles: $\sin(a\pm b)$, $\cos(a\pm b)$: read them backwards.
- double angle: $\sin2x=2\sin x\cos x$, $\cos2x=2\cos^2x-1=1-2\sin^2x$.

📖 **Not clear yet? Read:** [Lesson 6: Adding angles](./00-learn.md#6-adding-angles) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **$\cos\frac x2+\sin\frac x2$, then half angles from $\cos x$.**

**Step 1.** Sort:

$$\underbrace{\cos6x\cos\tfrac{11x}2+\sin6x\sin\tfrac{11x}2}_{\text{cos(x/2)}}+\underbrace{\sin6x\cos\tfrac{11x}2-\cos6x\sin\tfrac{11x}2}_{\text{sin(x/2)}}$$

**Step 2.** $\cos x=-\frac56$:

$$\cos\tfrac x2=\underbrace{\sqrt{\tfrac{1-5/6}2}}_{\text{= 1 over root 12}},\quad\sin\tfrac x2=\underbrace{\sqrt{\tfrac{1+5/6}2}}_{\text{= root 11 over root 12}}$$

Sum: $\frac{\sqrt{11}+1}{2\sqrt3}$

**✅ Answer.** (B) $\frac{\sqrt{11}+1}{2\sqrt3}$

**🔍 Does it make sense?** Triangle $5,\sqrt{11},6$: $25+11=36$ ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of $\cos\frac x2$: $\frac x2$ is still in the first quadrant.
- **Remember:** Large multiples: look for differences.

</details>

---

<a id="ja9"></a>
### JA9 · Every second gap

`JEE Advanced 2025 · Paper 2` · numerical value · ★★★

![JA9 Every second gap](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$\alpha=\dfrac1{\sin60^\circ\sin61^\circ}+\dfrac1{\sin62^\circ\sin63^\circ}+\cdots+\dfrac1{\sin118^\circ\sin119^\circ}$. Find $\Big(\dfrac{\mathrm{cosec}\thinspace 1^\circ}\alpha\Big)^2$.

**What it tests:** A telescope with holes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Each term is a difference of cotangents. But only every second one is there, so neighbours do not cancel. Look at the mirror at $90^\circ$ instead.

**2. What do the words tell me?**

- step $1^\circ$ → times $\sin1^\circ$
- from $60^\circ$ to $119^\circ$ → symmetric to $90^\circ$ up to one term

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **Cotangents, then pair $k$ with $180^\circ-k$.**

**4. Which concept, and why?**

- cot difference: $\frac{\sin1^\circ}{\sin k^\circ\sin(k+1)^\circ}=\cot k^\circ-\cot(k+1)^\circ$
- mirror: $\cot(180^\circ-k)=-\cot k$

📖 **Not clear yet? Read:** [Lesson 14: Long rows that collapse](./00-learn.md#14-long-rows-that-collapse) · [Lesson 5: Mirrors and quarter turns](./00-learn.md#5-mirrors-and-quarter-turns)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Cotangents, then pair $k$ with $180^\circ-k$.**

**Step 1.** Cotangents:

$$\alpha\sin1^\circ=\cot60^\circ-\cot61^\circ+\cot62^\circ-\cdots+\cot118^\circ-\cot119^\circ$$

**Step 2.** Pairs:

$$\underbrace{\cot62^\circ+\cot118^\circ=0}_{\text{even}}\quad\underbrace{\cot61^\circ+\cot119^\circ=0}_{\text{odd}}\quad\underbrace{\cot90^\circ=0}_{\text{middle}}$$

Only $\cot60^\circ=\frac1{\sqrt3}$ stays: its partner $120^\circ$ is missing.

**Step 3.** $\frac{\mathrm{cosec}\thinspace 1^\circ}\alpha=\frac1{\cot60^\circ}=\sqrt3$, square $3$

**✅ Answer.** $3$

**🔍 Does it make sense?** $\alpha\approx57.3\cdot0.577=33$; $30$ terms of about $1.1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to cancel neighbours as in a full telescope.
- **Remember:** No neighbours? Look for a mirror.

</details>

---

<a id="ja10"></a>
### JA10 · Five factors, one stays

`JEE Advanced 2026 · Paper 1` · numerical value · ★★★

![JA10 Five factors, one stays](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$\alpha=\big(1-2\cos\frac\pi{11}\big)\big(1-2\cos\frac{3\pi}{11}\big)\big(1-2\cos\frac{9\pi}{11}\big)\big(1-2\cos\frac{27\pi}{11}\big)\big(1-2\cos\frac{81\pi}{11}\big)$. Find $5-\alpha^2$.

**What it tests:** Angles grow by the factor three.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** A product that collapses needs factors of the form $\frac{g(3\theta)}{g(\theta)}$. The triple angle gives it.

**2. What do the words tell me?**

- $\times3$ each time → triple angle
- $\alpha^2$ → the sign does not matter

**3. What do I want, and what is equal to what?**

- I want: $\alpha^2$.
- **My strategy:** **$1-2\cos\theta=-\dfrac{\cos\frac{3\theta}2}{\cos\frac\theta2}$.**

**4. Which concept, and why?**

- triple angle: $\cos3u=\cos u\thinspace (4\cos^2u-3)=\cos u\thinspace (2\cos2u-1)$

📖 **Not clear yet? Read:** [Lesson 14: Long rows that collapse](./00-learn.md#14-long-rows-that-collapse) · [Lesson 7: Twice the angle, half the angle](./00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$1-2\cos\theta=-\dfrac{\cos\frac{3\theta}2}{\cos\frac\theta2}$.**

**Step 1.** Collapse:

$$\alpha=(-1)^5\cdot\frac{\underbrace{\cos\frac{243\pi}{22}}_{\text{last}}}{\underbrace{\cos\frac\pi{22}}_{\text{first}}}$$

**Step 2.** $\frac{243\pi}{22}=11\pi+\frac\pi{22}$:

$$\cos=\underbrace{-\cos\tfrac\pi{22}}_{\text{odd multiple of pi}}\ \Rightarrow\ \alpha=1$$

**Step 3.** $5-1=4$

**✅ Answer.** $4$

**🔍 Does it make sense?** $243=11\cdot22+1$: the numbers were chosen for this ✓.

**🩺 Postmortem**

- **Where students slip:** Looking for a polynomial with these roots: possible, long.
- **Remember:** Angles times $2$ or $3$ in a product: telescope.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers up to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (coaching sheets, PYQs, test series). I'll add a
> full **🧭 Strategy + step-by-step solution** in this style and tag each with its difficulty and sub-topic
> (identities / compound / multiple / sum-product / general-solution / R-form).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will be solved
> and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
