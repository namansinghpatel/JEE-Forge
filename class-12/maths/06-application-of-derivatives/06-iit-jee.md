# Application of Derivatives — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) A function you do not know · [JM2](#jm2) One sine, three cosines · [JM3](#jm3) Critical is more than zero slope · [JM4](#jm4) Two bars that cancel · [JM5](#jm5) Equal roots hide a function · [JM6](#jm6) Four coefficients from two sentences · [JM7](#jm7) Bars in bars · [JM8](#jm8) Rectangle between a line and a parabola · [JM9](#jm9) A horizontal line meets a cubic · [JM10](#jm10) Hills and valleys of an integral

**🟥 JEE Advanced** — [JA1](#ja1) A wave that gets flatter · [JA2](#ja2) Largest perimeter, then its area · [JA3](#ja3) Zeros that must exist · [JA4](#ja4) One letter instead of an angle · [JA5](#ja5) Twenty-one factors · [JA6](#ja6) A bent curve and a straight line · [JA7](#ja7) An integral that cannot be calculated · [JA8](#ja8) Four short questions · [JA9](#ja9) A slope that is never positive · [JA10](#ja10) Ten derivatives at once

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
| increasing, decreasing | sign of $f^\prime$ |
| critical point | $f^\prime=0$ or no slope |
| local extremum | $f^\prime$ **changes** its sign |
| three distinct roots | line between hill and valley |
| largest rectangle | one letter, slope zero |
| $f^{\prime\prime}\gt0$ | bowl: a line meets it at most twice |
| integral with a moving limit | differentiate, do not integrate |
| minimum number of zeros | Rolle, and an example |

Make a **sign line** of $f^\prime$: write the zeros, begin on the far right, change the sign only at odd powers.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · A function you do not know

`JEE Main 2026 · 21 January, Shift 2` · single correct · ★★☆

![JM1 A function you do not know](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$ with $f^{\prime\prime}(x)\gt0$ for all $x$ and $f^\prime(a-1)=0$. $g(x)=f(\tan^2x-2\tan x+a)$, $0\lt x\lt\frac\pi2$. (I) $g$ is increasing in $(0,\frac\pi4)$. (II) $g$ is decreasing in $(\frac\pi4,\frac\pi2)$. Then

- **(A)** Both are true
- **(B)** Neither is true
- **(C)** Only (I) is true
- **(D)** Only (II) is true

**What it tests:** Complete the square inside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The inside is $(\tan x-1)^2+a-1$: never below $a-1$. And $f$ rises to the right of $a-1$. So $g$ does the same as the square: down first, then up.

**2. What do the words tell me?**

- $f^{\prime\prime}\gt0$, $f^\prime(a-1)=0$ → $f$ falls before $a-1$ and rises after

**3. What do I want, and what is equal to what?**

- I want: Which statements are true?
- **My strategy:** **Inside $\ge a-1$. Then the sign of $\tan x-1$.**

**4. Which concept, and why?**

- chain: $\big(f(u)\big)^\prime=f^\prime(u)\thinspace u^\prime$
- sign of the slope: $f^\prime\gt0$: rises. $f^\prime\lt0$: falls. An extremum is where the sign changes.

📖 **Not clear yet? Read:** [Lesson 5: Rising and falling](./00-learn.md#5-rising-and-falling) · [Lesson 7: Bending: the second derivative](./00-learn.md#7-bending-the-second-derivative)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Inside $\ge a-1$. Then the sign of $\tan x-1$.**

**Step 1.** Slope:

$$g^\prime=\underbrace{f^\prime\big((\tan x-1)^2+a-1\big)}_{\text{not negative}}\cdot2\thinspace \underbrace{(\tan x-1)}_{\text{changes at pi/4}}\sec^2x$$

**Step 2.** Before $\frac\pi4$: negative, $g$ falls. After: rises. Both statements are wrong.

**✅ Answer.** (B) Neither

**🔍 Does it make sense?** Example $f(u)=u^2$, $a=1$: $g=(\tan x-1)^4$, smallest at $\frac\pi4$ ✓.

**🩺 Postmortem**

- **Where students slip:** Reading only $f^{\prime\prime}\gt0$ and saying "increasing".
- **Remember:** Unknown function: use one simple example as a test.

</details>

---

<a id="jm2"></a>
### JM2 · One sine, three cosines

`JEE Main 2026 · 4 April, Shift 2` · single correct · ★★☆

![JM2 One sine, three cosines](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$\max_{0\le x\le\pi}\Big(16\sin\frac x2\cos^3\frac x2\Big)$ is

- **(A)** $\frac{3\sqrt3}2$
- **(B)** $3\sqrt3$
- **(C)** $4\sqrt3$
- **(D)** $6\sqrt3$

**What it tests:** Name the half angle $u$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Then only one short derivative. Or use the rule: for $\sin^mu\cos^nu$ the best angle has $\tan^2u=\frac mn$.

**2. What do the words tell me?**

- maximum on an interval → zero slope inside, ends are $0$ here

**3. What do I want, and what is equal to what?**

- I want: The maximum.
- **My strategy:** **Differentiate $\sin u\cos^3u$, solve for $\tan u$.**

**4. Which concept, and why?**

- sine times cosine powers: $\sin^mu\cos^nu$ is largest for $\tan^2u=\frac mn$.

📖 **Not clear yet? Read:** [Lesson 8: The largest value on an interval](./00-learn.md#8-the-largest-value-on-an-interval)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Differentiate $\sin u\cos^3u$, solve for $\tan u$.**

**Step 1.** Slope:

$$\underbrace{\cos^4u}_{\text{sine moves}}-\underbrace{3\sin^2u\cos^2u}_{\text{cosine moves}}=0\ \Rightarrow\ \tan^2u=\tfrac13,\ u=30^\circ$$

**Step 2.** Value:

$$16\cdot\tfrac12\cdot\underbrace{\tfrac{3\sqrt3}8}_{\text{cos cubed}}=3\sqrt3$$

**✅ Answer.** (B) $3\sqrt3$

**🔍 Does it make sense?** $u=45^\circ$ gives $4$, less than $5.2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $u=45^\circ$ because of symmetry. The powers differ.
- **Remember:** $\tan^2u=\frac mn$.

</details>

---

<a id="jm3"></a>
### JM3 · Critical is more than zero slope

`JEE Main 2026 · 2 April, Shift 1` · single correct · ★★☆

![JM3 Critical is more than zero slope](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\big\lvert\frac{\sin x}x\big\rvert$ for $x\ne0$, $f(0)=1$. The number of critical points in $(-2\pi,2\pi)$ is

- **(A)** $1$
- **(B)** $3$
- **(C)** $5$
- **(D)** $7$

**What it tests:** Zero slope, or no slope.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** A critical point is where the slope is $0$ **or** does not exist. The bars make corners where the sine is zero. Draw one side, mirror it.

**2. What do the words tell me?**

- critical point → $f^\prime=0$ or $f^\prime$ does not exist

**3. What do I want, and what is equal to what?**

- I want: How many?
- **My strategy:** **Right side: hill, corner, hill. Then mirror.**

**4. Which concept, and why?**

- sin x over x: Turning points where $\tan x=x$: the first one is near $4.49$.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Right side: hill, corner, hill. Then mirror.**

**Step 1.** At $0$: top, slope $0$. Right side:

$$\underbrace{\pi}_{\text{corner}},\quad\underbrace{4.49}_{\text{top}}$$

**Step 2.** Mirror: $1+2+2=5$

**✅ Answer.** (C) $5$

**🔍 Does it make sense?** $2\pi$ does not belong to the interval ✓.

**🩺 Postmortem**

- **Where students slip:** Counting only zero slopes: $3$ is option (B).
- **Remember:** Bars: look for corners.

</details>

---

<a id="jm4"></a>
### JM4 · Two bars that cancel

`JEE Main 2026 · 24 January, Shift 2` · single correct · ★☆☆

![JM4 Two bars that cancel](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\lvert\log_ex\rvert-\lvert x-1\rvert$ for $x\gt0$. (I) $f$ is differentiable at all $x\gt0$. (II) $f$ is increasing in $(0,1)$. (III) $f$ is decreasing in $(1,\infty)$. Then

- **(A)** Only (I) is true
- **(B)** Only (I) and (III) are true
- **(C)** Only (II) and (III) are true
- **(D)** All are true

**What it tests:** Both bars change at $x=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Write $f$ without bars on the left and on the right. Then the slopes. At $1$ the two corners cancel, because both functions have slope $1$ there.

**2. What do the words tell me?**

- bars → left: $-\ln x-(1-x)$, right: $\ln x-(x-1)$

**3. What do I want, and what is equal to what?**

- I want: Which statements are true?
- **My strategy:** **Two pieces, two slopes.**

**4. Which concept, and why?**

- sign of the slope: $f^\prime\gt0$: rises. $f^\prime\lt0$: falls. An extremum is where the sign changes.

📖 **Not clear yet? Read:** [Lesson 5: Rising and falling](./00-learn.md#5-rising-and-falling)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Two pieces, two slopes.**

**Step 1.** Slopes:

$$\underbrace{1-\tfrac1x\lt0}_{\text{in (0,1)}}\qquad\underbrace{\tfrac1x-1\lt0}_{\text{in (1, infinity)}}$$

**Step 2.** (II) no, (III) yes. At $1$ both slopes are $0$: (I) yes.

**✅ Answer.** (B) Only (I) and (III)

**🔍 Does it make sense?** $f(1)=0$ and $f(0.5)=0.69-0.5=0.19$: falling ✓.

**🩺 Postmortem**

- **Where students slip:** (I): thinking that bars always make a corner.
- **Remember:** Slopes from both sides decide, not the bars.

</details>

---

<a id="jm5"></a>
### JM5 · Equal roots hide a function

`JEE Main 2026 · 21 January, Shift 1` · numerical value · ★★★

![JM5 Equal roots hide a function](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$f$ is twice differentiable and $f(x)m^2-2f^\prime(x)m+f^{\prime\prime}(x)=0$ has two equal roots $m$ for every real $x$. $f(0)=1$, $f^\prime(0)=2$. $(\alpha,\beta)$ is the largest interval in which $f(\log_ex-x)$ is increasing. Find $\alpha+\beta$.

**What it tests:** Discriminant zero gives $f$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $(f^\prime)^2=f\thinspace f^{\prime\prime}$ means that $\frac{f^\prime}f$ never changes. So $f$ is an exponential function. It rises, therefore the question is only: where does the inside rise?

**2. What do the words tell me?**

- two equal roots → discriminant $0$

**3. What do I want, and what is equal to what?**

- I want: $\alpha+\beta$.
- **My strategy:** **$\frac{f^\prime}f$ constant. Then the slope of the inside.**

**4. Which concept, and why?**

- chain: $\big(f(u)\big)^\prime=f^\prime(u)\thinspace u^\prime$
- constant ratio: $\frac{f^\prime}f=k$ gives $f=Ce^{kx}$.

📖 **Not clear yet? Read:** [Lesson 5: Rising and falling](./00-learn.md#5-rising-and-falling) · [Lesson 7: Bending: the second derivative](./00-learn.md#7-bending-the-second-derivative)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$\frac{f^\prime}f$ constant. Then the slope of the inside.**

**Step 1.** Ratio:

$$\Big(\frac{f^\prime}f\Big)^\prime=\frac{\underbrace{f\thinspace f^{\prime\prime}-(f^\prime)^2}_{\text{0}}}{f^2}=0\ \Rightarrow\ \frac{f^\prime}f=2,\ f=e^{2x}$$

**Step 2.** Inside: $\frac1x-1\gt0$ for $0\lt x\lt1$. So $\alpha+\beta=0+1=1$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $e^{2\ln x-2x}=x^2e^{-2x}$ is largest at $x=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that $\ln x$ needs $x\gt0$.
- **Remember:** Outer function rises: study only the inside.

</details>

---

<a id="jm6"></a>
### JM6 · Four coefficients from two sentences

`JEE Main 2025 · 7 April, Shift 2` · single correct · ★★☆

![JM6 Four coefficients from two sentences](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$f$ is a polynomial of degree four with extreme values at $x=4$ and $x=5$, and $\lim_{x\to0}\frac{f(x)}{x^2}=5$. Then $f(2)$ is

- **(A)** $8$
- **(B)** $10$
- **(C)** $12$
- **(D)** $14$

**What it tests:** The limit gives three coefficients at once.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The limit is finite, so there is no constant and no $x$ term. And the coefficient of $x^2$ is $5$. Then $f^\prime$ has the zeros $0,4,5$.

**2. What do the words tell me?**

- $\lim\frac f{x^2}=5$ → $f=5x^2+bx^3+cx^4$

**3. What do I want, and what is equal to what?**

- I want: $f(2)$.
- **My strategy:** **Compare $f^\prime$ with $4cx(x-4)(x-5)$.**

**4. Which concept, and why?**

- sign of the slope: $f^\prime\gt0$: rises. $f^\prime\lt0$: falls. An extremum is where the sign changes.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Compare $f^\prime$ with $4cx(x-4)(x-5)$.**

**Step 1.** Slope:

$$10x+3bx^2+4cx^3=4cx\thinspace (x^2-9x+20)$$

**Step 2.** Compare:

$$\underbrace{80c=10}_{\text{x term}}\ \Rightarrow\ c=\tfrac18,\qquad\underbrace{3b=-36c}_{\text{x squared term}}\ \Rightarrow\ b=-\tfrac32$$

**Step 3.** $f(2)=20-12+2=10$

**✅ Answer.** (B) $10$

**🔍 Does it make sense?** $f^\prime(4)=40-72+32=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Beginning with five unknown letters.
- **Remember:** Finite limit over $x^2$: the lower terms vanish.

</details>

---

<a id="jm7"></a>
### JM7 · Bars in bars

`JEE Main 2025 · 3 April, Shift 2` · single correct · ★★☆

![JM7 Bars in bars](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\big\lvert\lvert x+2\rvert-2\lvert x\rvert\big\rvert$. $m$ and $n$ are the numbers of points of local minima and maxima. Then $m+n$ is

- **(A)** $3$
- **(B)** $4$
- **(C)** $2$
- **(D)** $5$

**What it tests:** First the inside, then turn up the lower part.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The inside is a broken line with corners at $-2$ and $0$. It has a top at $0$ with height $2$. The outer bars turn up everything below the axis. So every zero becomes a minimum.

**2. What do the words tell me?**

- outer bars → zeros become minima, a top above the axis stays

**3. What do I want, and what is equal to what?**

- I want: $m+n$.
- **My strategy:** **Slopes of the inside: $1$, $3$, $-1$. Find the zeros.**

**4. Which concept, and why?**

- bars: $\lvert u\rvert$ turns the part below the axis up.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Slopes of the inside: $1$, $3$, $-1$. Find the zeros.**

**Step 1.** Zeros: $x+2=2x$ gives $2$; $x+2=-2x$ gives $-\frac23$. Two minima.

**Step 2.** Top at $0$: value $2$. At $-2$ the inside is $-4$, slopes $1$ and $3$: only a bend.

**Step 3.** $m+n=\underbrace{2}_{\text{minima}}+\underbrace{1}_{\text{maximum}}=3$

**✅ Answer.** (A) $3$

**🔍 Does it make sense?** $f$: $4$ at $-2$, $0$ at $-\frac23$, $2$ at $0$, $0$ at $2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $-2$ as an extremum.
- **Remember:** A bend is an extremum only if the slope changes its sign.

</details>

---

<a id="jm8"></a>
### JM8 · Rectangle between a line and a parabola

`JEE Main 2025 · 24 January, Shift 1` · single correct · ★★☆

![JM8 Rectangle between a line and a parabola](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$R=\{(x,y):x\le y\le9-\frac{11}3x^2,\ x\ge0\}$. The area of the largest rectangle in $R$ with sides parallel to the axes is

- **(A)** $\frac{821}{123}$
- **(B)** $\frac{567}{121}$
- **(C)** $\frac{730}{119}$
- **(D)** $\frac{625}{111}$

**What it tests:** Which corners touch the borders?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The left side lies on the $y$ axis. The upper right corner touches the parabola. The lower right corner touches the line. So one letter $x$ describes the rectangle.

**2. What do the words tell me?**

- largest rectangle → area as a function of one letter

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Width $x$, height parabola minus line.**

**4. Which concept, and why?**

- best shape: Write the quantity with one letter, slope zero.

📖 **Not clear yet? Read:** [Lesson 9: The best shape](./00-learn.md#9-the-best-shape)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Width $x$, height parabola minus line.**

**Step 1.** Area:

$$A=\underbrace{x}_{\text{width}}\cdot\Big(\underbrace{9-\tfrac{11}3x^2}_{\text{top}}-\underbrace{x}_{\text{bottom}}\Big)$$

**Step 2.** Slope: $9-11x^2-2x=0$, so $x=\frac9{11}$.

**Step 3.** 

$$A=\tfrac9{11}\Big(9-\tfrac{27}{11}-\tfrac9{11}\Big)=\tfrac9{11}\cdot\tfrac{63}{11}=\tfrac{567}{121}$$

**✅ Answer.** (B) $\frac{567}{121}$

**🔍 Does it make sense?** $11\cdot\frac{81}{121}+\frac{18}{11}=9$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the $x$ axis as the bottom.
- **Remember:** Sketch, touching corners, one letter.

</details>

---

<a id="jm9"></a>
### JM9 · A horizontal line meets a cubic

`JEE Main 2025 · 23 January, Shift 1` · numerical value · ★☆☆

![JM9 A horizontal line meets a cubic](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The set of all $a$ for which $5x^3-15x-a=0$ has three distinct real roots is $(\alpha,\beta)$. Find $\beta-2\alpha$.

**What it tests:** Bring $a$ to the other side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** $5x^3-15x=a$: a fixed curve and a horizontal line that you move up and down. Three crossings happen only between valley and hill.

**2. What do the words tell me?**

- three distinct roots → line strictly between the two extreme values

**3. What do I want, and what is equal to what?**

- I want: $\beta-2\alpha$.
- **My strategy:** **Extreme values of $5x^3-15x$.**

**4. Which concept, and why?**

- sign of the slope: $f^\prime\gt0$: rises. $f^\prime\lt0$: falls. An extremum is where the sign changes.

📖 **Not clear yet? Read:** [Lesson 10: How many solutions?](./00-learn.md#10-how-many-solutions)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Extreme values of $5x^3-15x$.**

**Step 1.** Slope: $15x^2-15=0$ at $x=\pm1$.

**Step 2.** Values:

$$\underbrace{5-15=-10}_{\text{valley at 1}},\qquad\underbrace{-5+15=10}_{\text{hill at -1}}$$

**Step 3.** $(\alpha,\beta)=(-10,10)$: $10+20=30$

**✅ Answer.** $30$

**🔍 Does it make sense?** $a=0$: roots $0,\pm\sqrt3$ ✓.

**🩺 Postmortem**

- **Where students slip:** $\beta-2\alpha=10-20$: sign of $\alpha$ lost.
- **Remember:** Parameter alone on one side: move a line.

</details>

---

<a id="jm10"></a>
### JM10 · Hills and valleys of an integral

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM10 Hills and valleys of an integral](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\int_0^{x^2}\frac{t^2-8t+15}{e^t}\thinspace dt$. The numbers of points of local maxima and local minima of $f$ are, in this order,

- **(A)** $3$ and $2$
- **(B)** $2$ and $2$
- **(C)** $2$ and $3$
- **(D)** $1$ and $3$

**What it tests:** Do not integrate.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** You need only the slope and its sign. The moving limit $x^2$ brings its own factor $2x$.

**2. What do the words tell me?**

- local maxima, minima → sign changes of $f^\prime$

**3. What do I want, and what is equal to what?**

- I want: Two numbers.
- **My strategy:** **Differentiate, factor, make a sign line.**

**4. Which concept, and why?**

- moving limit: $\frac d{dx}\int_0^{u(x)}g(t)\thinspace dt=g(u)\thinspace u^\prime$
- odd and even powers: $(x-a)^n$ changes its sign at $a$ only for odd $n$.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys) · [Lesson 1: How fast does it grow?](./00-learn.md#1-how-fast-does-it-grow)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Differentiate, factor, make a sign line.**

**Step 1.** Slope:

$$f^\prime=\underbrace{\frac{(x^2-3)(x^2-5)}{e^{x^2}}}_{\text{integrand at x squared}}\cdot\underbrace{2x}_{\text{inner slope}}$$

**Step 2.** Zeros: $-\sqrt5,-\sqrt3,0,\sqrt3,\sqrt5$, all simple. Far right positive. From the right: valley, hill, valley, hill, valley.

**Step 3.** $2$ maxima, $3$ minima

**✅ Answer.** (C) $2$ and $3$

**🔍 Does it make sense?** $f$ is even: the middle point $0$ is alone, the others come in pairs ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $2x$: then $0$ is missing.
- **Remember:** Integral with a moving limit: slope without integration.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A wave that gets flatter

`JEE Advanced 2019 · Paper 2` · one or more correct · ★★★

![JA1 A wave that gets flatter](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac{\sin\pi x}{x^2}$ for $x\gt0$. $x_1\lt x_2\lt\ldots$ are all points of local maximum, $y_1\lt y_2\lt\ldots$ all points of local minimum. Which are true?

- **(A)** $x_1\lt y_1$
- **(B)** $x_{n+1}-x_n\gt2$ for every $n$
- **(C)** $x_n\in(2n,2n+\frac12)$ for every $n$
- **(D)** $\lvert x_n-y_n\rvert\gt1$ for every $n$

**What it tests:** You cannot solve for $x_n$. But you can place it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The slope is zero where $\tan\pi x=\frac{\pi x}2$. Draw both: a line and the branches of the tangent. Each branch is met once, and further right the crossing lies higher, so closer to the end of its branch.

**2. What do the words tell me?**

- positions of $x_n$, $y_n$ → crossings of $\tan u$ and $\frac u2$ with $u=\pi x$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Equation for the turning points. Then a sketch.**

**4. Which concept, and why?**

- sign of the slope: $f^\prime\gt0$: rises. $f^\prime\lt0$: falls. An extremum is where the sign changes.
- later crossings lie higher: the distance from the start of the branch grows from step to step.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys) · [Lesson 10: How many solutions?](./00-learn.md#10-how-many-solutions)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Equation for the turning points. Then a sketch.**

**Step 1.** Slope:

$$f^\prime=\frac{\pi x\cos\pi x-2\sin\pi x}{x^3}=0\ \Rightarrow\ \tan\pi x=\frac{\pi x}2$$

**Step 2.** No crossing in $(0,\frac12)$. Then $y_1\in(1,\frac32)$ where the sine is negative: a minimum. $x_1\in(2,\frac52)$: a maximum. (A) no.

**Step 3.** (C) $x_n\in(2n,2n+\frac12)$: yes.

**Step 4.** (B), (D) neighbours are more than one branch apart:

$$x_n-y_n\gt1,\qquad x_{n+1}-x_n\gt2:\ \text{both yes}$$

**✅ Answer.** (B), (C), (D)

**🔍 Does it make sense?** $y_1=1.36$, $x_1=2.42$, $y_2=3.44$, $x_2=4.45$ ✓.

**🩺 Postmortem**

- **Where students slip:** (A): expecting the first hill in $(0,1)$. There $f$ comes down from infinity.
- **Remember:** Equation without solution formula: sketch both sides.

</details>

---

<a id="ja2"></a>
### JA2 · Largest perimeter, then its area

`JEE Advanced 2020 · Paper 1` · single correct · ★★☆

![JA2 Largest perimeter, then its area](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Rectangles lie in the region $0\le x\le\frac\pi2$, $0\le y\le2\sin2x$ with one side on the $x$ axis. The area of the rectangle with the maximum perimeter is

- **(A)** $\frac{3\pi}2$
- **(B)** $\pi$
- **(C)** $\frac\pi{2\sqrt3}$
- **(D)** $\frac{\pi\sqrt3}2$

**What it tests:** Perimeter is maximised, area is asked.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The curve is symmetric to $x=\frac\pi4$. So the rectangle goes from $x$ to $\frac\pi2-x$. Height is $2\sin2x$. One letter.

**2. What do the words tell me?**

- maximum perimeter → perimeter as a function of $x$, slope $0$

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Perimeter with one letter, best $x$, then area.**

**4. Which concept, and why?**

- best shape: Write the quantity with one letter, slope zero.

📖 **Not clear yet? Read:** [Lesson 9: The best shape](./00-learn.md#9-the-best-shape) · [Lesson 8: The largest value on an interval](./00-learn.md#8-the-largest-value-on-an-interval)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Perimeter with one letter, best $x$, then area.**

**Step 1.** Perimeter:

$$2\Big(\underbrace{\tfrac\pi2-2x}_{\text{width}}+\underbrace{2\sin2x}_{\text{height}}\Big),\quad\text{slope }\ -2+4\cos2x=0$$

**Step 2.** $\cos2x=\frac12$: $x=\frac\pi6$. Width $\frac\pi6$, height $\sqrt3$.

**Step 3.** Area $\frac{\pi\sqrt3}6=\frac\pi{2\sqrt3}$

**✅ Answer.** (C) $\frac\pi{2\sqrt3}$

**🔍 Does it make sense?** Perimeter there: $4.51$; at $x=\frac\pi4$: $4$, at $x=0$: $3.14$ ✓.

**🩺 Postmortem**

- **Where students slip:** Maximising the area instead.
- **Remember:** Read twice: what is largest, what is asked?

</details>

---

<a id="ja3"></a>
### JA3 · Zeros that must exist

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA3 Zeros that must exist](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of polynomials $(x^2-1)^2(a_0+a_1x+a_2x^2+a_3x^3)$ with real $a_i$. $m_g$ is the number of distinct real roots of $g$. Find the minimum of $m_{f^\prime}+m_{f^{\prime\prime}}$ for $f\in S$.

**What it tests:** Double zeros give zeros of the slope.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** $f$ touches the axis at $\pm1$. So $f^\prime(1)=f^\prime(-1)=0$. Between them Rolle gives a third zero. Rolle again for $f^{\prime\prime}$. Then find an example that has no more.

**2. What do the words tell me?**

- minimum possible value → lower limit **and** an example

**3. What do I want, and what is equal to what?**

- I want: The minimum.
- **My strategy:** **Rolle twice. Then test $a_0=1$, others $0$.**

**4. Which concept, and why?**

- Rolle: Between two zeros of $f$ there is a zero of $f^\prime$.
- double zero: a double zero of $f$ is a zero of $f^\prime$.

📖 **Not clear yet? Read:** [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#13-clever-tools-means-rolle-lagrange-sketch) · [Lesson 10: How many solutions?](./00-learn.md#10-how-many-solutions)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Rolle twice. Then test $a_0=1$, others $0$.**

**Step 1.** $f^\prime$: zeros at

$$\underbrace{-1,\ 1}_{\text{double zeros of f}},\ \underbrace{c}_{\text{Rolle between}}\ \Rightarrow\ \text{at least }3$$

**Step 2.** $f^{\prime\prime}$: between three zeros of $f^\prime$: at least $2$.

**Step 3.** Example $(x^2-1)^2$: $f^\prime=4x(x^2-1)$ has $3$, $f^{\prime\prime}=12x^2-4$ has $2$. Minimum $5$.

**✅ Answer.** $5$

**🔍 Does it make sense?** $x=0,\pm1$ and $x=\pm\frac1{\sqrt3}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting the zeros for the largest degree $7$.
- **Remember:** "Minimum possible": prove the limit, show the example.

</details>

---

<a id="ja4"></a>
### JA4 · One letter instead of an angle

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA4 One letter instead of an angle](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$f(\theta)=(\sin\theta+\cos\theta)^2+(\sin\theta-\cos\theta)^4$ on $(0,\pi)$ has local minima exactly at $\theta=\lambda_1\pi,\ldots,\lambda_r\pi$ with $0\lt\lambda_1\lt\ldots\lt\lambda_r\lt1$. Find $\lambda_1+\ldots+\lambda_r$.

**What it tests:** Everything is a function of $s=\sin2\theta$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** $(\sin\theta\pm\cos\theta)^2=1\pm s$. So $f$ is a parabola in $s$. It is lowest at $s=\frac12$. But also look where $s$ itself turns.

**2. What do the words tell me?**

- local minimum → parabola lowest, or $s$ turning

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **Parabola in $s$. Then solve $\sin2\theta=\frac12$. Test the turning points of $s$.**

**4. Which concept, and why?**

- chain: $\big(f(u)\big)^\prime=f^\prime(u)\thinspace u^\prime$
- double angle: $2\sin\theta\cos\theta=\sin2\theta$

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys) · [Lesson 7: Bending: the second derivative](./00-learn.md#7-bending-the-second-derivative)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Parabola in $s$. Then solve $\sin2\theta=\frac12$. Test the turning points of $s$.**

**Step 1.** In $s$:

$$f=\underbrace{1+s}_{\text{first square}}+\underbrace{(1-s)^2}_{\text{second to the fourth}}=s^2-s+2$$

**Step 2.** Slope: $(2s-1)\cdot2\cos2\theta=0$. $s=\frac12$: $\theta=\frac\pi{12},\frac{5\pi}{12}$, value $\frac74$: minima.

**Step 3.** $\cos2\theta=0$: $\theta=\frac\pi4$ value $2$, $\theta=\frac{3\pi}4$ value $4$: maxima.

**Step 4.** $\frac1{12}+\frac5{12}=\frac12$

**✅ Answer.** $0.5$

**🔍 Does it make sense?** Between $\frac\pi{12}$ and $\frac{5\pi}{12}$ must be a hill: $\frac\pi4$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\frac\pi4$ as a minimum because $s$ is largest there.
- **Remember:** Composition: zeros of both slopes are candidates.

</details>

---

<a id="ja5"></a>
### JA5 · Twenty-one factors

`JEE Advanced 2021 · Paper 2` · numerical value · ★★★

![JA5 Twenty-one factors](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$f_1(x)=\int_0^x\prod_{j=1}^{21}(t-j)^j\thinspace dt$ and $f_2(x)=98(x-1)^{50}-600(x-1)^{49}+2450$ for $x\gt0$. $m_i$, $n_i$ are the numbers of points of local minima and maxima of $f_i$ in $(0,\infty)$. Find $2m_1+3n_1+m_1n_1$ and $6m_2+4n_2+8m_2n_2$.

**What it tests:** Only odd powers change the sign.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** $f_1^\prime$ is the product itself. The sign changes only at $j=1,3,5,\ldots,21$. Beyond $21$ everything is positive. Go back from the right: valley, hill, valley and so on.

**2. What do the words tell me?**

- local extremum → sign change of the slope

**3. What do I want, and what is equal to what?**

- I want: Two numbers.
- **My strategy:** **Odd exponents, sign line from the right.**

**4. Which concept, and why?**

- moving limit: $\frac d{dx}\int_0^{u(x)}g(t)\thinspace dt=g(u)\thinspace u^\prime$
- odd and even powers: $(x-a)^n$ changes its sign at $a$ only for odd $n$.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Odd exponents, sign line from the right.**

**Step 1.** Odd $j$: $11$ points. From the right: $21$ valley, $19$ hill, $\ldots$, $1$ valley: $m_1=6$, $n_1=5$.

$$2\cdot6+3\cdot5+30=57$$

**Step 2.** Second:

$$f_2^\prime=4900\thinspace \underbrace{(x-1)^{48}}_{\text{no sign change}}\thinspace \underbrace{(x-7)}_{\text{one change}}$$

**Step 3.** $m_2=1$ at $7$, $n_2=0$: $6$.

**✅ Answer.** $57$ and $6$

**🔍 Does it make sense?** $98\cdot50=4900$ and $600\cdot49=6\cdot4900$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting all $21$ zeros.
- **Remember:** Even power: the curve passes flat, no extremum.

> In the paper these were two questions with one stem.

</details>

---

<a id="ja6"></a>
### JA6 · A bent curve and a straight line

`JEE Advanced 2023 · Paper 2` · one or more correct · ★★☆

![JA6 A bent curve and a straight line](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of twice differentiable $f:\mathbb R\to\mathbb R$ with $f^{\prime\prime}(x)\gt0$ for all $x\in(-1,1)$. $X_f$ is the number of $x\in(-1,1)$ with $f(x)=x$. Which are true?

- **(A)** There is $f\in S$ with $X_f=0$
- **(B)** For every $f\in S$: $X_f\le2$
- **(C)** There is $f\in S$ with $X_f=2$
- **(D)** There is no $f\in S$ with $X_f=1$

**What it tests:** How often can a line meet a bowl?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** $g(x)=f(x)-x$ also bends upwards. If it had three zeros, Rolle would give two zeros of $g^\prime$ and one of $g^{\prime\prime}$. That is impossible. So at most two. Then find examples for $0,1,2$.

**2. What do the words tell me?**

- $f^{\prime\prime}\gt0$ → bowl: a line meets it at most twice

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Limit with Rolle, examples with parabolas.**

**4. Which concept, and why?**

- Rolle: Between two zeros of $f$ there is a zero of $f^\prime$.
- bending: Adding a straight line does not change $f^{\prime\prime}$.

📖 **Not clear yet? Read:** [Lesson 7: Bending: the second derivative](./00-learn.md#7-bending-the-second-derivative) · [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#13-clever-tools-means-rolle-lagrange-sketch)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Limit with Rolle, examples with parabolas.**

**Step 1.** (B)

$$g:\underbrace{3}_{\text{zeros}}\to g^\prime:2\to g^{\prime\prime}:1\quad\text{impossible: yes}$$

**Step 2.** (A) $f=x^2+5$: $x^2-x+5=0$ has no zero: yes.

**Step 3.** (C) $f=x+x^2-\frac14$: zeros $\pm\frac12$: yes.

**Step 4.** (D) $f=x+x^2$: exactly one zero: so the statement is wrong.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** All three examples have $f^{\prime\prime}=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** (D): "there does **not** exist": one example destroys it.
- **Remember:** Existence questions: build a parabola.

</details>

---

<a id="ja7"></a>
### JA7 · An integral that cannot be calculated

`JEE Advanced 2023 · Paper 2` · numerical value · ★★☆

![JA7 An integral that cannot be calculated](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

Find the minimum value of $f(x)=\int_0^{x\tan^{-1}x}\frac{e^{t-\cos t}}{1+t^{2023}}\thinspace dt$, $x\in\mathbb R$.

**What it tests:** Look at the upper limit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** $x$ and $\tan^{-1}x$ always have the same sign. So the upper limit is never negative. The function inside is positive. The area can only be zero or more.

**2. What do the words tell me?**

- minimum value → limit below, and a point that reaches it

**3. What do I want, and what is equal to what?**

- I want: The minimum.
- **My strategy:** **Signs only: upper limit $\ge0$, function $\gt0$.**

**4. Which concept, and why?**

- area: positive function, going to the right: the integral grows.

📖 **Not clear yet? Read:** [Lesson 8: The largest value on an interval](./00-learn.md#8-the-largest-value-on-an-interval) · [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#11-inequalities-and-conditions-for-a-parameter)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Signs only: upper limit $\ge0$, function $\gt0$.**

**Step 1.** Limit:

$$\underbrace{x\tan^{-1}x}_{\text{same signs}}\ge0,\quad\text{zero only for }x=0$$

**Step 2.** So $f(x)\ge0$ and $f(0)=0$.

**✅ Answer.** $0$

**🔍 Does it make sense?** For $t\ge0$ also $1+t^{2023}\gt0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to integrate, or to solve $f^\prime=0$ with a long formula.
- **Remember:** Horrible integral: only its sign is needed.

</details>

---

<a id="ja8"></a>
### JA8 · Four short questions

`JEE Advanced 2025 · Paper 1` · matching list · ★★★

![JA8 Four short questions](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

P: the minimum $n$ for which $\big[\frac{10x^3-45x^2+60x+35}n\big]$ is continuous on $[1,2]$ ($[\cdot]$: greatest integer). Q: the minimum $n$ for which $(2n^2-13n-15)(x^3+3x)$ is increasing on $\mathbb R$. R: the smallest $n\gt5$ such that $x=3$ is a point of local minimum of $(x^2-9)^n(x^2+2x+3)$. S: the number of points where $\sum_{k=0}^4\big(\sin\lvert x-k\rvert+\cos\lvert x-k+\frac12\rvert\big)$ is not differentiable. ($n$ natural.) Match with 1: $8$, 2: $9$, 3: $5$, 4: $6$, 5: $10$.

- **(A)** P-1, Q-3, R-2, S-5
- **(B)** P-2, Q-1, R-4, S-3
- **(C)** P-5, Q-1, R-4, S-3
- **(D)** P-2, Q-3, R-1, S-5

**What it tests:** Four small tasks. Do the easy ones first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** In a matching question two sure answers are often enough to choose the option. S and R are the fastest here.

**2. What do the words tell me?**

- greatest integer is continuous → the inside meets no integer, or stays between two
- $\cos\lvert u\rvert$ → $=\cos u$, smooth

**3. What do I want, and what is equal to what?**

- I want: The right matching.
- **My strategy:** **R and S first, then Q, then P.**

**4. Which concept, and why?**

- sign of the slope: $f^\prime\gt0$: rises. $f^\prime\lt0$: falls. An extremum is where the sign changes.
- odd and even powers: $(x-a)^n$ changes its sign at $a$ only for odd $n$.

📖 **Not clear yet? Read:** [Lesson 5: Rising and falling](./00-learn.md#5-rising-and-falling) · [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **R and S first, then Q, then P.**

**Step 1.** R: valley at $3$ needs an even power: $n=6$: 4. S: $\sin\lvert x-k\rvert$ has a corner at $k$: five points: 3.

**Step 2.** Q:

$$(2n-15)(n+1)\gt0\ \Rightarrow\ n=8:\ 1$$

**Step 3.** P: slope $30(x-1)(x-2)\le0$: the inside falls from $60$ to $55$.

$$\underbrace{\tfrac{55}9=6.1,\ \tfrac{60}9=6.7}_{\text{no integer}}$$

and $n=8$ fails ($6.9$ to $7.5$), smaller $n$ too: $9$: 2.

**✅ Answer.** (B)

**🔍 Does it make sense?** The paper prints B ✓.

**🩺 Postmortem**

- **Where students slip:** P: trying $n\gt60$ only. The value must stay between two integers, not below $1$.
- **Remember:** Matching: begin with the shortest entry.

</details>

---

<a id="ja9"></a>
### JA9 · A slope that is never positive

`JEE Advanced 2026 · Paper 1` · single correct · ★★☆

![JA9 A slope that is never positive](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\sqrt x\thinspace \log_ex-x+1$ for $x\gt0$. Which statement is true?

- **(A)** $f^\prime$ is decreasing in $(0,1)$
- **(B)** $f$ has a local maximum at some point
- **(C)** $f$ has a local minimum at some point
- **(D)** $f$ has neither a local maximum nor a local minimum

**What it tests:** $f^\prime(1)=0$. But does the sign change?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Put $t=\sqrt x$. The slope becomes $\frac{\ln t+1-t}t$. The famous inequality $\ln t\le t-1$ says that this is never positive.

**2. What do the words tell me?**

- extremum → the slope must change its sign

**3. What do I want, and what is equal to what?**

- I want: Which one?
- **My strategy:** **Slope with $t=\sqrt x$, then $\ln t\le t-1$.**

**4. Which concept, and why?**

- logarithm below its tangent: $\ln t\le t-1$, equal only at $t=1$.
- sign of the slope: $f^\prime\gt0$: rises. $f^\prime\lt0$: falls. An extremum is where the sign changes.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#6-tops-and-valleys) · [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#11-inequalities-and-conditions-for-a-parameter)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Slope with $t=\sqrt x$, then $\ln t\le t-1$.**

**Step 1.** Slope:

$$f^\prime=\frac{\ln x}{2\sqrt x}+\frac1{\sqrt x}-1=\frac{\underbrace{\ln t+1-t}_{\text{never positive}}}t$$

**Step 2.** So $f$ falls everywhere, with a flat place at $1$. No maximum, no minimum: (D).

**Step 3.** (A) $f^\prime$ comes from $-\infty$ and reaches $0$ at $1$: it is not falling there.

**✅ Answer.** (D)

**🔍 Does it make sense?** $f(\frac14)=0.06$, $f(1)=0$, $f(4)=-0.23$: falling ✓. The paper prints D.

**🩺 Postmortem**

- **Where students slip:** Finding $f^\prime(1)=0$ and ticking (B) or (C).
- **Remember:** Zero slope is not yet an extremum.

</details>

---

<a id="ja10"></a>
### JA10 · Ten derivatives at once

`JEE Advanced 2026 · Paper 2` · one or more correct · ★★★

![JA10 Ten derivatives at once](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac{d^{10}}{dx^{10}}\big((x^2-1)^{10}\big)$. Which are true?

- **(A)** The coefficient of $x^8$ is $-10\cdot\frac{18!}{8!}$
- **(B)** $f(1)+f(-1)=10!\thinspace 2^{11}$
- **(C)** The degree of $f$ is $10$
- **(D)** The constant term is $-\frac{10!}{5!}$

**What it tests:** Expand for coefficients, factor for values.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** For one coefficient you need only one term of the expansion. For $f(1)$ use $(x-1)^{10}(x+1)^{10}$: at $1$ only the term survives where all ten derivatives hit $(x-1)^{10}$.

**2. What do the words tell me?**

- $\frac{d^{10}}{dx^{10}}x^k$ → $\frac{k!}{(k-10)!}x^{k-10}$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Choose the right term for each statement.**

**4. Which concept, and why?**

- binomial formula: $(x^2-1)^{10}=x^{20}-10x^{18}+\ldots-252x^{10}+\ldots$

📖 **Not clear yet? Read:** [Continuity Differentiability, Lesson 11: Again and again: higher derivatives](../05-continuity-differentiability/00-learn.md#11-again-and-again-higher-derivatives)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Choose the right term for each statement.**

**Step 1.** (A) from $-10x^{18}$:

$$-10\cdot\underbrace{\frac{18!}{8!}}_{\text{18 times ... times 11}}x^8:\ \text{yes}$$

(C) $20-10=10$: yes.

**Step 2.** (B)

$$f(1)=\underbrace{10!}_{\text{from the zero factor}}\cdot\underbrace{2^{10}}_{\text{other factor at 1}}$$

The same at $-1$. Sum $10!\thinspace 2^{11}$: yes.

**Step 3.** (D) from $-252x^{10}$: $-252\cdot10!$, not $-\frac{10!}{5!}$: no.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** Small case $\frac{d^2}{dx^2}(x^2-1)^2=12x^2-4$: at $\pm1$ it is $8=2!\cdot2^2$ ✓. The paper prints A, B, C.

**🩺 Postmortem**

- **Where students slip:** (D): forgetting the binomial coefficient.
- **Remember:** Test a general rule with a small case.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2019 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The question of 2019 is retold from its well-known version. The papers of 2020 to 2023 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
