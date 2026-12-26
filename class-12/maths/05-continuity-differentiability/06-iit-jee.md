# Continuity and Differentiability — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Count the steps · [JM2](#jm2) Bars and a fraction · [JM3](#jm3) Six points, one smaller function · [JM4](#jm4) A corner that is not there · [JM5](#jm5) Bars inside and outside · [JM6](#jm6) Join two pieces smoothly · [JM7](#jm7) Tangent of tangent · [JM8](#jm8) Three pieces, three letters · [JM9](#jm9) Sine on the left, logarithm on the right · [JM10](#jm10) Smaller of two staircases

**🟥 JEE Advanced** — [JA1](#ja1) A factor that is zero · [JA2](#ja2) The same picture twice · [JA3](#ja3) Which jumps are repaired? · [JA4](#ja4) One formula with four switches · [JA5](#ja5) Zeros that crowd together · [JA6](#ja6) A top without a slope to it · [JA7](#ja7) Hills and valleys of sin x over x · [JA8](#ja8) x times anything · [JA9](#ja9) Bars and a bracket together · [JA10](#ja10) Fifty-three cube roots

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
| continuous at the joint | left limit $=$ right limit $=$ value |
| differentiable at the joint | values **and** slopes agree |
| $[u]$ | jump where $u$ is an integer, if nothing is zero there |
| $\lvert u\rvert$ | corner where $u$ passes $0$, if nothing is zero there |
| $f(\lvert x\rvert)$, $\lvert f(x)\rvert$ | mirror the right side; turn up the lower part |
| $x\cdot f(x)$ at $0$ | slope is $\lim f$, the value $f(0)$ is not used |
| $x^2\sin\frac1x$ | slope $0$ at $0$, beside it wild |
| arbitrary function | look for a strange example |

Make a **list of suspicious points** first: joints, integers in brackets, zeros in bars. Then test each point only once.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Count the steps

`JEE Main 2026 · 2 April, Shift 2` · numerical value · ★☆☆

![JM1 Count the steps](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

Find the number of points in $[2,4]$ at which $f(x)=[x^2-x-\frac12]$ is discontinuous ($[\cdot]$: greatest integer).

**What it tests:** Where does the inside pass an integer?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The inside only rises between $2$ and $4$. So it passes each integer between the two end values exactly once.

**2. What do the words tell me?**

- discontinuous → inside is an integer

**3. What do I want, and what is equal to what?**

- I want: Number of points.
- **My strategy:** **End values of the inside. Count the integers between.**

**4. Which concept, and why?**

- greatest integer: $[u]$ jumps where $u$ passes an integer. A factor that is zero there can repair the jump.

📖 **Not clear yet? Read:** [Lesson 2: Four kinds of breaks](./00-learn.md#2-four-kinds-of-breaks) · [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **End values of the inside. Count the integers between.**

**Step 1.** Ends:

$$\underbrace{4-2-\tfrac12=1.5}_{\text{x = 2}},\qquad\underbrace{16-4-\tfrac12=11.5}_{\text{x = 4}}$$

**Step 2.** Integers $2,3,\ldots,11$: $10$ points.

**✅ Answer.** $10$

**🔍 Does it make sense?** Slope $2x-1\gt0$ in the interval ✓.

**🩺 Postmortem**

- **Where students slip:** Counting the ends too. Here the ends are no integers.
- **Remember:** Inside monotonic: only count integers.

</details>

---

<a id="jm2"></a>
### JM2 · Bars and a fraction

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★☆☆

![JM2 Bars and a fraction](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac{a\lvert x\rvert+x^2-2\sin\lvert x\rvert\cos\lvert x\rvert}x$ for $x\ne0$ and $f(0)=b$. If $f$ is continuous at $0$, then $a+b$ is

- **(A)** $1$
- **(B)** $2$
- **(C)** $0$
- **(D)** $4$

**What it tests:** Two sides, two signs.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** From the right the fraction goes to $a-2$. From the left $\lvert x\rvert=-x$: the sign turns, $-(a-2)$. Both must be equal.

**2. What do the words tell me?**

- continuous with $\lvert x\rvert$ → right limit $=$ left limit $=b$

**3. What do I want, and what is equal to what?**

- I want: $a+b$.
- **My strategy:** **Right limit and left limit. Set them equal.**

**4. Which concept, and why?**

- continuous: Left limit $=$ right limit $=$ value.
- small $x$: $\sin x\approx x-\frac{x^3}6$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x$, $\ln(1+x)\approx x$.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#3-find-k-limits-in-disguise) · [Lesson 1: Three numbers that must agree](./00-learn.md#1-three-numbers-that-must-agree)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Right limit and left limit. Set them equal.**

**Step 1.** Right:

$$\underbrace{a}_{\text{a x over x}}+\underbrace{0}_{\text{x squared over x}}-\underbrace{2}_{\text{2 sin x cos x over x}}=a-2$$

**Step 2.** Left: $-(a-2)$. Equal only for $a=2$. Then $b=0$ and $a+b=2$.

**✅ Answer.** (B) $2$

**🔍 Does it make sense?** A number equal to its negative is $0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Only the right side: then $a$ stays open.
- **Remember:** Top even, bottom odd: the limit can only be $0$.

</details>

---

<a id="jm3"></a>
### JM3 · Six points, one smaller function

`JEE Main 2026 · 22 January, Shift 2` · single correct · ★★★

![JM3 Six points, one smaller function](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\min\{\sqrt2\thinspace x,x^2\}$. $S$ is the set of $x\in(-2,2)$ where $g(x)=\lvert x\rvert\thinspace [x^2]$ is discontinuous. Then $\sum_{x\in S}f(x)$ is

- **(A)** $2-\sqrt2$
- **(B)** $2\sqrt6-3\sqrt2$
- **(C)** $1-\sqrt2$
- **(D)** $\sqrt6-2\sqrt2$

**What it tests:** First the points, then the values.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** $[x^2]$ jumps where $x^2=1,2,3$. The factor $\lvert x\rvert$ is not zero there, so the jumps stay. Then put the six points into $f$. For negative $x$ the smaller one is always $\sqrt2x$.

**2. What do the words tell me?**

- $\min$ → compare the two values at each point

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **List $S$. Small table for $f$.**

**4. Which concept, and why?**

- greatest integer: $[u]$ jumps where $u$ passes an integer. A factor that is zero there can repair the jump.

📖 **Not clear yet? Read:** [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one) · [Lesson 2: Four kinds of breaks](./00-learn.md#2-four-kinds-of-breaks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **List $S$. Small table for $f$.**

**Step 1.** $S=\{\pm1,\pm\sqrt2,\pm\sqrt3\}$. At $0$: $[x^2]=0$ on both sides, no jump.

**Step 2.** Positive:

$$\underbrace{1}_{\text{at 1}}+\underbrace{2}_{\text{at root 2: both equal}}+\underbrace{\sqrt6}_{\text{at root 3}}$$

**Step 3.** Negative: $-\sqrt2-2-\sqrt6$. Sum: $1-\sqrt2$

**✅ Answer.** (C) $1-\sqrt2$

**🔍 Does it make sense?** $\sqrt6=2.45\lt3$, so $\sqrt2x$ is the smaller one at $\sqrt3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $x^2$ at $\sqrt3$.
- **Remember:** Minimum of two: change at the crossing $x=\sqrt2$.

</details>

---

<a id="jm4"></a>
### JM4 · A corner that is not there

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★★☆

![JM4 A corner that is not there](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$f(x)=e^{\sin\lvert x\rvert}-\lvert x\rvert$. Statement I: $f$ is differentiable for all real $x$. Statement II: $f$ is increasing in $(-\pi,-\frac\pi2)$.

- **(A)** Both are true
- **(B)** Both are false
- **(C)** I is true, II is false
- **(D)** I is false, II is true

**What it tests:** The two corners at $0$ can cancel.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** For $x\gt0$ find the slope at $0$. If it is $0$, the mirror image fits without a corner. For II: $f$ is even, so look at the right side and turn the direction.

**2. What do the words tell me?**

- even function → rises on the left where it falls on the right

**3. What do I want, and what is equal to what?**

- I want: Which statements are true?
- **My strategy:** **Slope at $0^+$. Then the sign of the slope in $(\frac\pi2,\pi)$.**

**4. Which concept, and why?**

- differentiable: Left slope $=$ right slope. It must be continuous first.
- mirror picture: An even function is smooth at $0$ only if the slope there is $0$.

📖 **Not clear yet? Read:** [Lesson 5: Smooth or corner?](./00-learn.md#5-smooth-or-corner) · [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Slope at $0^+$. Then the sign of the slope in $(\frac\pi2,\pi)$.**

**Step 1.** For $x\gt0$:

$$f^\prime=e^{\sin x}\cos x-1,\quad f^\prime(0^+)=\underbrace{1\cdot1}_{\text{e to 0, cos 0}}-1=0$$

I is true.

**Step 2.** In $(\frac\pi2,\pi)$: $\cos x\lt0$, so $f^\prime\lt0$: falls on the right, rises on the left. II is true.

**✅ Answer.** (A) Both true

**🔍 Does it make sense?** $f(-2)=0.48$, $f(-3)=-1.85$: rising from left to right ✓.

**🩺 Postmortem**

- **Where students slip:** Seeing $\lvert x\rvert$ and saying at once "not differentiable".
- **Remember:** Even function: test the slope at $0^+$.

</details>

---

<a id="jm5"></a>
### JM5 · Bars inside and outside

`JEE Main 2026 · 4 April, Shift 2` · numerical value · ★★★

![JM5 Bars inside and outside](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$f(x)=e^{x-1}$ for $x\lt0$ and $f(x)=x^2-5x+6$ for $x\ge0$. $g(x)=f(\lvert x\rvert)+\lvert f(x)\rvert$. $\alpha$ is the number of points where $g$ is not continuous, $\beta$ where $g$ is not differentiable. Find $\alpha+\beta$.

**What it tests:** Two bars, two different jobs.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $f(\lvert x\rvert)$: only the right part of $f$, mirrored. $\lvert f(x)\rvert$: negative parts turned up. Write $g$ for $x\lt0$ and for $x\gt0$.

**2. What do the words tell me?**

- bars around $x$ → mirror the right side
- bars around $f$ → turn up the part below the axis

**3. What do I want, and what is equal to what?**

- I want: $\alpha+\beta$.
- **My strategy:** **Suspicious points: $0$, and the zeros $2$, $3$.**

**4. Which concept, and why?**

- continuous: Left limit $=$ right limit $=$ value.
- bars: $\lvert u\rvert$ has a corner where $u$ passes zero. A factor that is zero there makes it smooth.

📖 **Not clear yet? Read:** [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one) · [Lesson 2: Four kinds of breaks](./00-learn.md#2-four-kinds-of-breaks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Suspicious points: $0$, and the zeros $2$, $3$.**

**Step 1.** At $0$:

$$\underbrace{6+e^{-1}}_{\text{left}}\ne\underbrace{6+6}_{\text{right}}$$

A jump: not continuous, so also not differentiable.

**Step 2.** At $2$ and $3$: $\lvert(x-2)(x-3)\rvert$ passes zero: corners.

**Step 3.** $\alpha=1$, $\beta=3$, sum $4$

**✅ Answer.** $4$

**🔍 Does it make sense?** $f(\lvert x\rvert)=x^2+5x+6$ for $x\lt0$ is smooth ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that a jump also counts for "not differentiable".
- **Remember:** Not continuous means also not differentiable.

</details>

---

<a id="jm6"></a>
### JM6 · Join two pieces smoothly

`JEE Main 2026 · 24 January, Shift 1` · single correct · ★☆☆

![JM6 Join two pieces smoothly](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$f(x)=2\alpha(x^2-2)+2\beta x$ for $x\lt1$ and $f(x)=(\alpha+3)x+(\alpha-\beta)$ for $x\ge1$ is differentiable for all real $x$. Then $34(\alpha+\beta)$ is

- **(A)** $48$
- **(B)** $84$
- **(C)** $36$
- **(D)** $24$

**What it tests:** Two conditions, two unknowns.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** At $x=1$ the values must agree and the slopes must agree.

**2. What do the words tell me?**

- differentiable at the joint → same value **and** same slope

**3. What do I want, and what is equal to what?**

- I want: $34(\alpha+\beta)$.
- **My strategy:** **Value and slope at $x=1$.**

**4. Which concept, and why?**

- continuous: Left limit $=$ right limit $=$ value.
- differentiable: Left slope $=$ right slope. It must be continuous first.

📖 **Not clear yet? Read:** [Lesson 12: Joining two pieces](./00-learn.md#12-joining-two-pieces) · [Lesson 5: Smooth or corner?](./00-learn.md#5-smooth-or-corner)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Value and slope at $x=1$.**

**Step 1.** Value:

$$\underbrace{-2\alpha+2\beta}_{\text{left}}=\underbrace{2\alpha+3-\beta}_{\text{right}}\ \Rightarrow\ 3\beta-4\alpha=3$$

**Step 2.** Slope:

$$\underbrace{4\alpha+2\beta}_{\text{left}}=\underbrace{\alpha+3}_{\text{right}}\ \Rightarrow\ 3\alpha+2\beta=3$$

**Step 3.** $\alpha=\frac3{17}$, $\beta=\frac{21}{17}$: $34\cdot\frac{24}{17}=48$

**✅ Answer.** (A) $48$

**🔍 Does it make sense?** $3\cdot\frac{21}{17}-4\cdot\frac3{17}=\frac{51}{17}=3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using only the slope: one equation for two unknowns.
- **Remember:** The $17$ in the solution explains the $34$ in the question.

</details>

---

<a id="jm7"></a>
### JM7 · Tangent of tangent

`JEE Main 2025 · 7 April, Shift 2` · numerical value · ★★☆

![JM7 Tangent of tangent](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac{\tan(\tan x)-\sin(\sin x)}{\tan x-\sin x}$ is continuous at $x=0$. Find $f(0)$.

**What it tests:** All first terms cancel. Go to $x^3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Top and bottom both begin with $x-x=0$. So you need the next term of each. Every tangent adds $\frac{x^3}3$, every sine takes $\frac{x^3}6$.

**2. What do the words tell me?**

- $f(0)$ for a continuous $f$ → the limit at $0$

**3. What do I want, and what is equal to what?**

- I want: The limit.
- **My strategy:** **Each function up to $x^3$.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x$, $\ln(1+x)\approx x$.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#3-find-k-limits-in-disguise)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Each function up to $x^3$.**

**Step 1.** Top:

$$\underbrace{\big(x+\tfrac{2x^3}3\big)}_{\text{two tangents}}-\underbrace{\big(x-\tfrac{2x^3}6\big)}_{\text{two sines}}=x^3$$

**Step 2.** Bottom:

$$\tfrac{x^3}3+\tfrac{x^3}6=\tfrac{x^3}2$$

**Step 3.** Limit $2$

**✅ Answer.** $2$

**🔍 Does it make sense?** $x=0.1$: about $2.005$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using L'Hôpital three times with these functions.
- **Remember:** Difference of two similar functions: next term.

</details>

---

<a id="jm8"></a>
### JM8 · Three pieces, three letters

`JEE Main 2025 · 3 April, Shift 1` · single correct · ★★☆

![JM8 Three pieces, three letters](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$f(x)=(1+ax)^{1/x}$ for $x\lt0$, $f(0)=1+b$, $f(x)=\frac{(x+4)^{1/2}-2}{(x+c)^{1/3}-2}$ for $x\gt0$. If $f$ is continuous at $0$, then $e^a\thinspace b\thinspace c$ is

- **(A)** $64$
- **(B)** $48$
- **(C)** $36$
- **(D)** $72$

**What it tests:** The last piece decides $c$ first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The top of the fraction goes to $0$. The limit $1+b=e^a$ is not $0$. So the bottom must go to $0$ too: this gives $c$. Then slopes give the limit.

**2. What do the words tell me?**

- $(1+ax)^{1/x}$ → goes to $e^a$
- $\frac00$ → compare the slopes of top and bottom

**3. What do I want, and what is equal to what?**

- I want: The product.
- **My strategy:** **$c$ from the bottom, the limit from slopes, then $a$ and $b$.**

**4. Which concept, and why?**

- continuous: Left limit $=$ right limit $=$ value.
- slope quotient: $\frac00$: limit $=\frac{\text{slope above}}{\text{slope below}}$.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#3-find-k-limits-in-disguise) · [Lesson 1: Three numbers that must agree](./00-learn.md#1-three-numbers-that-must-agree)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$c$ from the bottom, the limit from slopes, then $a$ and $b$.**

**Step 1.** Bottom $0$: $c^{1/3}=2$, so $c=8$.

**Step 2.** Limit:

$$\frac{\underbrace{\tfrac1{2\cdot2}}_{\text{slope of the square root}}}{\underbrace{\tfrac1{3\cdot4}}_{\text{slope of the cube root}}}=\frac{12}4=3$$

**Step 3.** $e^a=3$, $1+b=3$: $b=2$. Product $3\cdot2\cdot8=48$

**✅ Answer.** (B) $48$

**🔍 Does it make sense?** $x=0.1$: $\frac{0.02485}{0.00830}=2.99$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $a=\ln3$: the question wants $e^a$.
- **Remember:** Read what is asked: often a letter is not needed alone.

</details>

---

<a id="jm9"></a>
### JM9 · Sine on the left, logarithm on the right

`JEE Main 2025 · 23 January, Shift 1` · single correct · ★★☆

![JM9 Sine on the left, logarithm on the right](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac2x\{\sin(k_1+1)x+\sin(k_2-1)x\}$ for $x\lt0$, $f(0)=4$, $f(x)=\frac2x\log_e\big(\frac{2+k_1x}{2+k_2x}\big)$ for $x\gt0$. If $f$ is continuous at $0$, then $k_1^2+k_2^2$ is

- **(A)** $5$
- **(B)** $10$
- **(C)** $20$
- **(D)** $8$

**What it tests:** Sum on one side, difference on the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Small angles: sine becomes its angle. Small numbers: logarithm of $1+u$ becomes $u$. Both limits must be $4$.

**2. What do the words tell me?**

- value $4$ → left limit $=4$ and right limit $=4$

**3. What do I want, and what is equal to what?**

- I want: Sum of squares.
- **My strategy:** **Two limits, two equations.**

**4. Which concept, and why?**

- small $x$: $\sin x\approx x-\frac{x^3}6$, $\tan x\approx x+\frac{x^3}3$, $e^x\approx1+x$, $\ln(1+x)\approx x$.
- continuous: Left limit $=$ right limit $=$ value.

📖 **Not clear yet? Read:** [Lesson 3: Find k: limits in disguise](./00-learn.md#3-find-k-limits-in-disguise) · [Lesson 1: Three numbers that must agree](./00-learn.md#1-three-numbers-that-must-agree)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Two limits, two equations.**

**Step 1.** Left:

$$2\thinspace (\underbrace{k_1+1}_{\text{first sine}}+\underbrace{k_2-1}_{\text{second sine}})=4\ \Rightarrow\ k_1+k_2=2$$

**Step 2.** Right:

$$\tfrac2x\Big(\underbrace{\tfrac{k_1x}2-\tfrac{k_2x}2}_{\text{two logarithms}}\Big)=k_1-k_2=4$$

**Step 3.** $k_1=3$, $k_2=-1$: $9+1=10$

**✅ Answer.** (B) $10$

**🔍 Does it make sense?** $\frac{2^2+4^2}2=10$: sum and difference give it directly ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the $2$ inside the logarithm: $\ln(1+\frac{k_1x}2)$.
- **Remember:** $\ln\frac{2+ax}{2+bx}$: divide by $2$ first.

</details>

---

<a id="jm10"></a>
### JM10 · Smaller of two staircases

`JEE Main 2025 · 28 January, Shift 1` · numerical value · ★★★

![JM10 Smaller of two staircases](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$f(x)=3x$ for $x\lt0$, $f(x)=\min\{1+x+[x],\thinspace x+2[x]\}$ for $0\le x\le2$, $f(x)=5$ for $x\gt2$. $\alpha$ is the number of points where $f$ is not continuous, $\beta$ where it is not differentiable. Find $\alpha+\beta$.

**What it tests:** Replace the brackets piece by piece.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** In $[0,1)$ the bracket is $0$, in $[1,2)$ it is $1$, at $2$ it is $2$. Then the minimum is a simple straight line in each part. Draw it.

**2. What do the words tell me?**

- $\min$ with $[x]$ → put in the number for $[x]$, then compare

**3. What do I want, and what is equal to what?**

- I want: $\alpha+\beta$.
- **My strategy:** **Write the four pieces, then look at $0$, $1$, $2$.**

**4. Which concept, and why?**

- greatest integer: $[u]$ jumps where $u$ passes an integer. A factor that is zero there can repair the jump.
- differentiable: Left slope $=$ right slope. It must be continuous first.

📖 **Not clear yet? Read:** [Lesson 12: Joining two pieces](./00-learn.md#12-joining-two-pieces) · [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Write the four pieces, then look at $0$, $1$, $2$.**

**Step 1.** Pieces:

$$\underbrace{x}_{\text{from 0 to 1}},\quad\underbrace{x+2}_{\text{from 1 to 2}},\quad\underbrace{\min(5,6)=5}_{\text{at 2}}$$

**Step 2.** At $0$: $0=0$ continuous, slopes $3$ and $1$: corner.

**Step 3.** At $1$: $1$ to $3$, a jump. At $2$: $4$ to $5$, a jump.

**Step 4.** $\alpha=2$, $\beta=3$, sum $5$

**✅ Answer.** $5$

**🔍 Does it make sense?** In $[1,2)$ both expressions are $x+2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the point $x=2$, where $[x]$ is already $2$.
- **Remember:** Pieces first, drawing second, counting third.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A factor that is zero

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★★

![JA1 A factor that is zero](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^3-x^2+(x-1)\sin x$ and $g:\mathbb R\to\mathbb R$ is an arbitrary function. Which are true for the product $fg$ at $x=1$?

- **(A)** If $g$ is continuous at $1$, then $fg$ is differentiable at $1$
- **(B)** If $fg$ is differentiable at $1$, then $g$ is continuous at $1$
- **(C)** If $g$ is differentiable at $1$, then $fg$ is differentiable at $1$
- **(D)** If $fg$ is differentiable at $1$, then $g$ is differentiable at $1$

**What it tests:** $f$ has the factor $(x-1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** $f(x)=(x-1)(x^2+\sin x)$, so $f(1)=0$. The slope of $fg$ at $1$ is the limit of $\frac{f(x)}{x-1}\thinspace g(x)$: a harmless function times $g$. So all depends on whether $g$ has a **limit**. The value $g(1)$ never appears.

**2. What do the words tell me?**

- arbitrary → $g$ may jump, may be strange

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Write the slope quotient of $fg$ at $1$.**

**4. Which concept, and why?**

- slope at a point: $(fg)^\prime(1)=\lim_{x\to1}\frac{f(x)g(x)-f(1)g(1)}{x-1}$
- differentiable: Left slope $=$ right slope. It must be continuous first.

📖 **Not clear yet? Read:** [Lesson 4: Derivative: the slope at one point](./00-learn.md#4-derivative-the-slope-at-one-point) · [Lesson 6: Rules: product, quotient, chain](./00-learn.md#6-rules-product-quotient-chain)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Write the slope quotient of $fg$ at $1$.**

**Step 1.** Quotient:

$$\frac{f(x)g(x)-\underbrace{0}_{\text{f(1) = 0}}}{x-1}=\underbrace{(x^2+\sin x)}_{\text{goes to 1 + sin 1}}\thinspace g(x)$$

**Step 2.** (A) $g$ continuous: the limit exists: yes. (C) differentiable functions are continuous: yes.

**Step 3.** (B), (D): take $g(x)=0$ for $x\ne1$ and $g(1)=1$. Then $fg=0$ everywhere: smooth. But $g$ is not even continuous: no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $1+\sin1=1.84\ne0$: this factor cannot hide anything ✓.

**🩺 Postmortem**

- **Where students slip:** Using the product rule: it needs $g^\prime$, which may not exist.
- **Remember:** Factor zero at the point: go back to the definition.

</details>

---

<a id="ja2"></a>
### JA2 · The same picture twice

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA2 The same picture twice](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\lvert2x-1\rvert+\lvert2x+1\rvert$ and $g(x)=x-[x]$ on $(-1,1)$. $c$ is the number of points in $(-1,1)$ where $f\circ g$ is not continuous, $d$ where it is not differentiable. Find $c+d$.

**What it tests:** $g$ gives only numbers from $0$ to $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** $g$ repeats after $1$. So draw $f$ on $[0,1)$ and put the picture down twice. Then look at the joint and the corners.

**2. What do the words tell me?**

- $x-[x]$ → the part behind the point: sawtooth from $0$ to $1$

**3. What do I want, and what is equal to what?**

- I want: $c+d$.
- **My strategy:** **One period, then the joint at $0$.**

**4. Which concept, and why?**

- bars: $\lvert u\rvert$ has a corner where $u$ passes zero. A factor that is zero there makes it smooth.
- greatest integer: $[u]$ jumps where $u$ passes an integer. A factor that is zero there can repair the jump.

📖 **Not clear yet? Read:** [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one) · [Lesson 2: Four kinds of breaks](./00-learn.md#2-four-kinds-of-breaks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **One period, then the joint at $0$.**

**Step 1.** For $u=g(x)\in[0,1)$:

$$f(u)=\lvert2u-1\rvert+2u+1=\underbrace{2}_{\text{u below 1/2}}\ \text{or}\ \underbrace{4u}_{\text{u above 1/2}}$$

**Step 2.** Corners at $u=\frac12$: $x=-\frac12$ and $x=\frac12$.

**Step 3.** Joint at $0$: from the left $u\to1$: $4$. From the right $u=0$: $2$. A jump.

**Step 4.** $c=1$, $d=3$, sum $4$

**✅ Answer.** $4$

**🔍 Does it make sense?** $f(\frac12)=2=4\cdot\frac12$: continuous at the corner ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that the jump counts in $d$ too.
- **Remember:** Composition with $x-[x]$: repeat one period.

</details>

---

<a id="ja3"></a>
### JA3 · Which jumps are repaired?

`JEE Advanced 2023 · Paper 2` · one or more correct · ★★★

![JA3 Which jumps are repaired?](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$f:(0,1)\to\mathbb R$, $f(x)=[4x]\big(x-\frac14\big)^2\big(x-\frac12\big)$. Which are true?

- **(A)** $f$ is discontinuous at exactly one point
- **(B)** There is exactly one point where $f$ is continuous but not differentiable
- **(C)** $f$ is not differentiable at more than three points
- **(D)** The minimum of $f$ is $-\frac1{512}$

**What it tests:** $[4x]$ jumps at three points. Look at the factors there.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** At $\frac14$ stands a square: value and slope are zero, all smooth. At $\frac12$ a single factor: the value is zero, but the slope changes. At $\frac34$ nothing helps.

**2. What do the words tell me?**

- single zero factor → continuous, corner stays
- double zero factor → continuous and smooth

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Three points: $\frac14$, $\frac12$, $\frac34$. Then the minimum.**

**4. Which concept, and why?**

- greatest integer: $[u]$ jumps where $u$ passes an integer. A factor that is zero there can repair the jump.
- differentiable: Left slope $=$ right slope. It must be continuous first.

📖 **Not clear yet? Read:** [Lesson 2: Four kinds of breaks](./00-learn.md#2-four-kinds-of-breaks) · [Lesson 5: Smooth or corner?](./00-learn.md#5-smooth-or-corner) · [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Three points: $\frac14$, $\frac12$, $\frac34$. Then the minimum.**

**Step 1.** $\frac14$: double zero: smooth. $\frac12$: slopes

$$\underbrace{1\cdot\tfrac1{16}}_{\text{left, bracket 1}}\ne\underbrace{2\cdot\tfrac1{16}}_{\text{right, bracket 2}}$$

corner. $\frac34$: jump.

**Step 2.** (A) only $\frac34$: yes. (B) only $\frac12$: yes. (C) two points: no.

**Step 3.** (D) negative values only in $(\frac14,\frac12)$. With $u=x-\frac14$:

$$u^2(u-\tfrac14),\quad3u^2-\tfrac u2=0\ \Rightarrow\ u=\tfrac16:\ -\tfrac1{432}$$

no.

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** $\frac1{36}\cdot(-\frac1{12})=-\frac1{432}$ ✓.

**🩺 Postmortem**

- **Where students slip:** (D): $-\frac1{512}$ comes from the middle $u=\frac18$. The minimum is not in the middle.
- **Remember:** Jump times zero: count how often the zero appears.

</details>

---

<a id="ja4"></a>
### JA4 · One formula with four switches

`JEE Advanced 2024 · Paper 1` · matching list · ★★★

![JA4 One formula with four switches](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x\lvert x\rvert\sin\frac1x$, $f(0)=0$; $g(x)=1-2x$ for $0\le x\le\frac12$, else $0$. $h(x)=a f(x)+b\big(g(x)+g(\frac12-x)\big)+c\thinspace (x-g(x))+d\thinspace g(x)$. P: only $b=1$. Q: only $a=1$. R: only $c=1$. S: only $d=1$ (the others $0$). Match with 1: one-one, 2: onto, 3: differentiable on $\mathbb R$, 4: range $[0,1]$, 5: range $\{0,1\}$.

- **(A)** P-4, Q-3, R-1, S-2
- **(B)** P-5, Q-2, R-4, S-3
- **(C)** P-5, Q-3, R-2, S-4
- **(D)** P-4, Q-2, R-1, S-3

**What it tests:** Four easy questions in one coat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Each letter switches on one part. Write $h$ for each case and describe its picture.

**2. What do the words tell me?**

- $g(\frac12-x)$ → the picture of $g$ mirrored at $x=\frac14$

**3. What do I want, and what is equal to what?**

- I want: The right matching.
- **My strategy:** **One case after the other.**

**4. Which concept, and why?**

- x squared times a wave: $x^2\sin\frac1x$ has slope $0$ at $0$: $\big\lvert\frac{f(x)}x\big\rvert\le\lvert x\rvert$.

📖 **Not clear yet? Read:** [Lesson 5: Smooth or corner?](./00-learn.md#5-smooth-or-corner) · [Lesson 12: Joining two pieces](./00-learn.md#12-joining-two-pieces)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **One case after the other.**

**Step 1.** P: in $[0,\frac12]$

$$\underbrace{(1-2x)}_{\text{g(x)}}+\underbrace{2x}_{\text{mirror}}=1,\quad\text{outside }0$$

range $\{0,1\}$: 5.

**Step 2.** Q: $h=f$: smooth, also at $0$: 3.

**Step 3.** R: $h=x$ outside, $3x-1$ in $[0,\frac12]$. All values appear, some twice: onto, not one-one: 2.

**Step 4.** S: $h=g$: range $[0,1]$: 4.

**✅ Answer.** (C)

**🔍 Does it make sense?** R: $h(0)=-1=h(-1)$: not one-one ✓.

**🩺 Postmortem**

- **Where students slip:** R: forgetting $g(0)=1$, so $h(0)=-1$.
- **Remember:** Letters $0$ and $1$ are switches: go case by case.

</details>

---

<a id="ja5"></a>
### JA5 · Zeros that crowd together

`JEE Advanced 2024 · Paper 2` · single correct · ★★☆

![JA5 Zeros that crowd together](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^2\sin\frac\pi{x^2}$ for $x\ne0$, $f(0)=0$. Which statement is true?

- **(A)** $f(x)=0$ has infinitely many solutions in $[\frac1{10^{10}},\infty)$
- **(B)** $f(x)=0$ has no solution in $[\frac1\pi,\infty)$
- **(C)** The solutions of $f(x)=0$ in $(0,\frac1{10^{10}})$ are finitely many
- **(D)** $f(x)=0$ has more than $25$ solutions in $(\frac1{\pi^2},\frac1\pi)$

**What it tests:** Where is the sine zero?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** $\frac\pi{x^2}=n\pi$ means $x=\frac1{\sqrt n}$. Every whole number $n$ gives one positive zero. An interval for $x$ becomes an interval for $n$. Small $x$ means large $n$.

**2. What do the words tell me?**

- number of solutions in an interval → number of whole $n$ in an interval

**3. What do I want, and what is equal to what?**

- I want: Which one?
- **My strategy:** **Turn each interval for $x$ into one for $n=\frac1{x^2}$.**

**4. Which concept, and why?**

- zeros: $x=\frac1{\sqrt n}$, $n=1,2,3,\ldots$

📖 **Not clear yet? Read:** [Lesson 4: Derivative: the slope at one point](./00-learn.md#4-derivative-the-slope-at-one-point)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Turn each interval for $x$ into one for $n=\frac1{x^2}$.**

**Step 1.** (A) $n\le10^{20}$: many, but finite: no. (B) $n\le\pi^2=9.87$: nine solutions: no. (C) all $n\gt10^{20}$: infinitely many: no.

**Step 2.** (D)

$$\pi^2\lt n\lt\pi^4:\quad\underbrace{10,\ldots,97}_{\text{from 9.87 to 97.4}}:\ 88\text{ solutions}$$

yes.

**✅ Answer.** (D)

**🔍 Does it make sense?** $\pi^4=97.41$ ✓.

**🩺 Postmortem**

- **Where students slip:** Mixing up which end of $x$ gives the large $n$.
- **Remember:** Wild zeros: count with $n$.

</details>

---

<a id="ja6"></a>
### JA6 · A top without a slope to it

`JEE Advanced 2025 · Paper 1` · single correct · ★★★

![JA6 A top without a slope to it](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$f(x)=2-2x^2-x^2\sin\frac1x$ for $x\ne0$, $f(0)=2$. Which statement is true?

- **(A)** $f$ is not differentiable at $0$
- **(B)** There is $\delta\gt0$ such that $f$ is decreasing on $(0,\delta)$
- **(C)** For every $\delta\gt0$, $f$ is not increasing on $(-\delta,0)$
- **(D)** $x=0$ is a point of local minimum

**What it tests:** A maximum with shivering sides.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** $f=2-x^2(2+\sin\frac1x)$. The bracket is at least $1$. So $f$ is below $2$ everywhere else: $0$ is a maximum. But near $0$ the slope contains $\cos\frac1x$ and swings between plus and minus.

**2. What do the words tell me?**

- decreasing on $(0,\delta)$ → slope never positive there
- $\cos\frac1x$ → takes all values from $-1$ to $1$ near $0$

**3. What do I want, and what is equal to what?**

- I want: Which one?
- **My strategy:** **Slope at $0$ by definition, slope beside $0$ by rules.**

**4. Which concept, and why?**

- differentiable: Left slope $=$ right slope. It must be continuous first.
- maximum: A maximum does not need rising before and falling after.

📖 **Not clear yet? Read:** [Lesson 4: Derivative: the slope at one point](./00-learn.md#4-derivative-the-slope-at-one-point) · [Lesson 11: Again and again: higher derivatives](./00-learn.md#11-again-and-again-higher-derivatives)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Slope at $0$ by definition, slope beside $0$ by rules.**

**Step 1.** At $0$:

$$\frac{f(x)-2}x=-x\thinspace (2+\sin\tfrac1x)\to0$$

(A) no.

**Step 2.** Beside:

$$f^\prime=\underbrace{-4x-2x\sin\tfrac1x}_{\text{small}}+\underbrace{\cos\tfrac1x}_{\text{swings}}$$

takes both signs in every $(0,\delta)$ and $(-\delta,0)$. (B) no, (C) yes.

**Step 3.** (D) maximum, not minimum: no.

**✅ Answer.** (C)

**🔍 Does it make sense?** The paper prints C ✓.

**🩺 Postmortem**

- **Where students slip:** (B): thinking that a function must fall after its maximum.
- **Remember:** $x^2\sin\frac1x$: differentiable, but the slope is not continuous.

</details>

---

<a id="ja7"></a>
### JA7 · Hills and valleys of sin x over x

`JEE Advanced 2025 · Paper 2` · one or more correct · ★★★

![JA7 Hills and valleys of sin x over x](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac{6x+\sin x}{2x+\sin x}$ for $x\ne0$, $f(0)=\frac73$. Which are true?

- **(A)** $x=0$ is a point of local maximum
- **(B)** $x=0$ is a point of local minimum
- **(C)** $f$ has $3$ local maxima in $[\pi,6\pi]$
- **(D)** $f$ has $1$ local minimum in $[2\pi,4\pi]$

**What it tests:** Divide by $x$: only $s=\frac{\sin x}x$ remains.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** $f=\frac{6+s}{2+s}=1+\frac4{2+s}$. Large $s$ makes $f$ small. So hills of $\frac{\sin x}x$ are valleys of $f$. This famous curve is easy to draw.

**2. What do the words tell me?**

- local maxima of $f$ → local minima of $\frac{\sin x}x$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Draw $\frac{\sin x}x$: one hill or valley between neighbouring multiples of $\pi$.**

**4. Which concept, and why?**

- sin x over x: highest at $0$ with $1$. Its turning points satisfy $\tan x=x$: near $4.5$, $7.7$, $10.9$, $14.1$, $17.2$.

📖 **Not clear yet? Read:** [Lesson 11: Again and again: higher derivatives](./00-learn.md#11-again-and-again-higher-derivatives) · [Lesson 14: Rolle and Lagrange](./00-learn.md#14-rolle-and-lagrange)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Draw $\frac{\sin x}x$: one hill or valley between neighbouring multiples of $\pi$.**

**Step 1.** Rewrite:

$$f=1+\frac4{2+s},\quad s=\frac{\sin x}x$$

**Step 2.** At $0$: $s$ is largest, so $f$ smallest: (B) yes, (A) no.

**Step 3.** (C) $[\pi,6\pi]$: valleys of $s$ at

$$\underbrace{4.5}_{\text{(pi, 2 pi)}},\ \underbrace{10.9}_{\text{(3 pi, 4 pi)}},\ \underbrace{17.2}_{\text{(5 pi, 6 pi)}}$$

three maxima of $f$: yes.

**Step 4.** (D) $[2\pi,4\pi]$: one hill of $s$, at $7.7$: one minimum of $f$: yes.

**✅ Answer.** (B), (C), (D)

**🔍 Does it make sense?** $f(0)=1+\frac43=\frac73$ ✓. The paper prints B, C, D.

**🩺 Postmortem**

- **Where students slip:** Differentiating the original fraction: long, and the counting stays difficult.
- **Remember:** Reduce to one well known function.

</details>

---

<a id="ja8"></a>
### JA8 · x times anything

`JEE Advanced 2026 · Paper 1` · one or more correct · ★★☆

![JA8 x times anything](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$ is an arbitrary function and $g(x)=x\thinspace f(x)$. Which are true at $x=0$?

- **(A)** $g$ is always continuous at $0$
- **(B)** If $f$ is continuous at $0$, then $g$ is differentiable at $0$
- **(C)** If $g$ is differentiable at $0$, then $f$ is continuous at $0$
- **(D)** If $g$ is differentiable at $0$, then $\lim_{x\to0}f(x)$ exists

**What it tests:** The idea of 2020 came back.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The slope quotient of $g$ at $0$ is $\frac{xf(x)}x=f(x)$. So "$g$ is differentiable at $0$" says exactly: $\lim_{x\to0}f(x)$ exists. It says nothing about the value $f(0)$.

**2. What do the words tell me?**

- always, arbitrary → search a strange example

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Slope quotient, then examples.**

**4. Which concept, and why?**

- differentiable: Left slope $=$ right slope. It must be continuous first.
- continuous: Left limit $=$ right limit $=$ value.

📖 **Not clear yet? Read:** [Lesson 4: Derivative: the slope at one point](./00-learn.md#4-derivative-the-slope-at-one-point) · [Lesson 1: Three numbers that must agree](./00-learn.md#1-three-numbers-that-must-agree)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Slope quotient, then examples.**

**Step 1.** Quotient:

$$\frac{g(x)-g(0)}{x-0}=f(x)\quad\Rightarrow\quad g^\prime(0)=\lim_{x\to0}f(x)$$

(D) yes. (B) $f$ continuous: the limit exists: yes.

**Step 2.** (A) $f(x)=\frac1{x^2}$ for $x\ne0$: $g=\frac1x$: no.

**Step 3.** (C) $f=0$ but $f(0)=1$: $g=0$ is smooth, $f$ jumps: no.

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** The paper prints B, D ✓.

**🩺 Postmortem**

- **Where students slip:** (C): limit exists is not yet continuous. The value must fit too.
- **Remember:** Compare (C) and (D): the whole question is this difference.

</details>

---

<a id="ja9"></a>
### JA9 · Bars and a bracket together

`JEE Advanced 2026 · Paper 1` · numerical value · ★★★

![JA9 Bars and a bracket together](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$f(x)=(\lvert x\rvert+\lvert x-1\rvert)\sin x+[x\sin x]$ on $(-\frac\pi2,\frac\pi2)$. $\alpha$ is the number of points where $f$ is not continuous, $\beta$ where it is not differentiable. Find $\alpha+\beta$.

**What it tests:** Go through the suspicious points.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Bars: $x=0$ and $x=1$. Bracket: where $x\sin x$ is an integer. Look at each one: does a factor repair it?

**2. What do the words tell me?**

- $x\sin x$ on this interval → even, from $0$ up to $\frac\pi2=1.57$: passes only $1$

**3. What do I want, and what is equal to what?**

- I want: $\alpha+\beta$.
- **My strategy:** **Points $0$, $1$, and $x\sin x=1$.**

**4. Which concept, and why?**

- bars: $\lvert u\rvert$ has a corner where $u$ passes zero. A factor that is zero there makes it smooth.
- greatest integer: $[u]$ jumps where $u$ passes an integer. A factor that is zero there can repair the jump.

📖 **Not clear yet? Read:** [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one) · [Lesson 5: Smooth or corner?](./00-learn.md#5-smooth-or-corner)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Points $0$, $1$, and $x\sin x=1$.**

**Step 1.** Bracket: $x\sin x=1$ at $x=\pm1.11$: two jumps. At $0$: $x\sin x\ge0$ touches $0$, the bracket is $0$ on both sides.

**Step 2.** $x=0$:

$$\underbrace{\lvert x\rvert\sin x}_{\text{corner times zero}}:\ \text{smooth}$$

**Step 3.** $x=1$:

$$\underbrace{\lvert x-1\rvert\sin1}_{\text{nothing repairs}}:\ \text{corner}$$

**Step 4.** $\alpha=2$, $\beta=3$, sum $5$

**✅ Answer.** $5$

**🔍 Does it make sense?** The paper prints $5$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $0$ as a corner.
- **Remember:** Corner times a zero: smooth.

</details>

---

<a id="ja10"></a>
### JA10 · Fifty-three cube roots

`JEE Advanced 2026 · Paper 2` · numerical value · ★★★

![JA10 Fifty-three cube roots](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

On $(-3,3)$ let $f(x)=[x^3]\log_e\big(1+\sin^2(\pi(x-[x]))\big)$ and $g(x)=x^3\sin^2\big(\pi\log_e(1+x-[x])\big)$. $A$ and $B$ are the sets of points where $f$ and $g$ are discontinuous. Find $\lvert A\rvert+2\lvert B\rvert-\lvert A\cap B\rvert$.

**What it tests:** Two brackets, two kinds of points.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $[x^3]$ jumps at cube roots of integers. $x-[x]$ jumps at integers. At each point ask: is the other factor zero? Then the jump is repaired.

**2. What do the words tell me?**

- discontinuous → jump and the other factor not zero

**3. What do I want, and what is equal to what?**

- I want: The number.
- **My strategy:** **List the jumps, take away the repaired ones.**

**4. Which concept, and why?**

- greatest integer: $[u]$ jumps where $u$ passes an integer. A factor that is zero there can repair the jump.

📖 **Not clear yet? Read:** [Lesson 2: Four kinds of breaks](./00-learn.md#2-four-kinds-of-breaks) · [Lesson 13: Bars, brackets, the larger one](./00-learn.md#13-bars-brackets-the-larger-one)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **List the jumps, take away the repaired ones.**

**Step 1.** $f$: $\sin^2(\pi(x-[x]))=\sin^2\pi x$ is smooth. $[x^3]$ jumps at

$$\underbrace{-26,\ldots,26}_{\text{values of x cubed}}:\ 53\text{ points}$$

**Step 2.** Repaired where $\sin\pi x=0$: integers $x=-2,-1,0,1,2$. So $\lvert A\rvert=48$.

**Step 3.** $g$ at an integer: from the left $\sin^2(\pi\ln2)=0.67$, from the right $0$. The factor $x^3$ repairs only $x=0$: $\lvert B\rvert=4$.

**Step 4.** $B$ has only integers, $A$ none: $48+2\cdot4-0=56$

**✅ Answer.** $56$

**🔍 Does it make sense?** The paper prints $56$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $27$ or $-27$: the ends do not belong to the interval.
- **Remember:** Jump times zero is no jump.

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
