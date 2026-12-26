# Quadratic Equations — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) One root you can see · [JM2](#jm2) Both roots on the left · [JM3](#jm3) A number between the roots · [JM4](#jm4) A quartic in disguise · [JM5](#jm5) Two bars, three regions · [JM6](#jm6) High powers obey a simple rule · [JM7](#jm7) Fourth powers with an angle · [JM8](#jm8) A product over all roots · [JM9](#jm9) The same bracket twice · [JM10](#jm10) Cubics that can be divided

**🟥 JEE Advanced** — [JA1](#ja1) Roots that lie close together · [JA2](#ja2) Which root is the larger one? · [JA3](#ja3) Four terms, one factor form · [JA4](#ja4) Four roots with one bar · [JA5](#ja5) The unknown in the exponent · [JA6](#ja6) Positive for all pairs · [JA7](#ja7) A root of the derivative · [JA8](#ja8) A frightening fraction · [JA9](#ja9) Four small lists with omega · [JA10](#ja10) Coefficients in equal steps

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
| sum of the coefficients is $0$ | $x=1$ is a root |
| a number lies between the roots | $a\cdot f(k)\lt0$, nothing else |
| both roots positive (negative) | $D$, sum, product |
| $|x_1-x_2|$ | $\sqrt D/|a|$ |
| $\alpha^n+\beta^n$ | $P_{n+2}=sP_{n+1}-pP_n$ |
| always positive | $a\gt0$ and $D\lt0$ |
| bars | regions, then check the place |
| product over all roots | put a number into $f$ |

Do not solve before you have looked: **sum, product, sign of $D$** answer most questions.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · One root you can see

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★★☆

![JM1 One root you can see](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$\alpha\lt\beta$ are the roots of $\lambda x^2-(\lambda+3)x+3=0$ and $\frac1\alpha-\frac1\beta=\frac13$. The sum of all possible $\lambda$ is

- **(A)** $2$
- **(B)** $6$
- **(C)** $8$
- **(D)** $4$

**What it tests:** Try x = 1 first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Add the coefficients: $\lambda-(\lambda+3)+3=0$. So $1$ is always a root. The other one is $\frac3\lambda$.

**2. What do the words tell me?**

- sum of coefficients $0$ → $x=1$ is a root
- $\alpha\lt\beta$ → two cases: which one is $1$?

**3. What do I want, and what is equal to what?**

- I want: All $\lambda$.
- **My strategy:** **Roots $1$ and $\frac3\lambda$. Do both cases.**

**4. Which concept, and why?**

- sum and product: $\alpha+\beta=-\frac ba$, $\alpha\beta=\frac ca$.

📖 **Not clear yet? Read:** [Lesson 1: Complete the square](./00-learn.md#1-complete-the-square) · [Lesson 3: Sum and product: roots without solving](./00-learn.md#3-sum-and-product-roots-without-solving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Roots $1$ and $\frac3\lambda$. Do both cases.**

**Step 1.** Cases:

$$\underbrace{1-\tfrac\lambda3=\tfrac13\Rightarrow\lambda=2}_{\text{1 is the smaller root}}\qquad\underbrace{\tfrac\lambda3-1=\tfrac13\Rightarrow\lambda=4}_{\text{1 is the larger root}}$$

**Step 2.** Test: $\lambda=2$ gives $1,\frac32$. $\lambda=4$ gives $\frac34,1$. Both fit.

**✅ Answer.** (B) $6$

**🔍 Does it make sense?** $\frac43-1=\frac13$ ✓.

**🩺 Postmortem**

- **Where students slip:** Finding only $\lambda=2$.
- **Remember:** Look at the sum of the coefficients before you use a formula.

</details>

---

<a id="jm2"></a>
### JM2 · Both roots on the left

`JEE Main 2025 · 7 April, Shift 1` · single correct · ★★☆

![JM2 Both roots on the left](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

Both roots of $x^2-(p+2)x+(2p+9)=0$ are negative real numbers exactly for $p\in(\alpha,\beta]$. Then $\beta-2\alpha$ is

- **(A)** $5$
- **(B)** $0$
- **(C)** $20$
- **(D)** $9$

**What it tests:** Three conditions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Both negative means: they exist, their sum is negative, their product is positive.

**2. What do the words tell me?**

- real → $D\ge0$
- both negative → sum $\lt0$ and product $\gt0$

**3. What do I want, and what is equal to what?**

- I want: Interval for $p$.
- **My strategy:** **$D$, sum, product. Then cut the three sets.**

**4. Which concept, and why?**

- discriminant: $D=b^2-4ac$. Real roots: $D\ge0$. Different: $D\gt0$.
- sum and product: $\alpha+\beta=-\frac ba$, $\alpha\beta=\frac ca$.

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#10-where-do-the-roots-lie) · [Lesson 2: The judge under the root](./00-learn.md#2-the-judge-under-the-root) · [Lesson 3: Sum and product: roots without solving](./00-learn.md#3-sum-and-product-roots-without-solving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$D$, sum, product. Then cut the three sets.**

**Step 1.** Conditions:

$$\underbrace{(p-8)(p+4)\ge0}_{\text{D}}\qquad\underbrace{p+2\lt0}_{\text{sum}}\qquad\underbrace{2p+9\gt0}_{\text{product}}$$

**Step 2.** Together: $-\frac92\lt p\le-4$.

$$\beta-2\alpha=-4+9=5$$

**✅ Answer.** (A) $5$

**🔍 Does it make sense?** $p=-4$: $x^2+2x+1=0$, double root $-1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Leaving out $D$: then the interval would end at $-2$.
- **Remember:** Both negative: $D\ge0$, sum $\lt0$, product $\gt0$.

</details>

---

<a id="jm3"></a>
### JM3 · A number between the roots

`JEE Main 2026 · 21 January, Shift 2` · single correct · ★☆☆

![JM3 A number between the roots](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$\alpha\lt1\lt\beta$, where $\alpha,\beta$ are the roots of $x^2+2ax+(3a+10)=0$. The set of all possible $a$ is

- **(A)** $(-\infty,-\frac{11}5)\cup(5,\infty)$
- **(B)** $(-\infty,-\frac{11}5)$
- **(C)** $(-\infty,-3)$
- **(D)** $(-\infty,-2)\cup(5,\infty)$

**What it tests:** One condition is enough.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** An upward parabola is below the axis exactly between its roots. So $1$ lies between the roots exactly when $f(1)\lt0$.

**2. What do the words tell me?**

- $\alpha\lt1\lt\beta$ → $f(1)\lt0$

**3. What do I want, and what is equal to what?**

- I want: All $a$.
- **My strategy:** **Put $x=1$. Nothing else.**

**4. Which concept, and why?**

- where the roots lie: Check three things: $D$, the vertex, the sign of $f$ at the border.

📖 **Not clear yet? Read:** [Lesson 10: Where do the roots lie?](./00-learn.md#10-where-do-the-roots-lie) · [Lesson 5: The parabola and its three numbers](./00-learn.md#5-the-parabola-and-its-three-numbers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Put $x=1$. Nothing else.**

**Step 1.** Value:

$$f(1)=1+2a+3a+10\lt0\ \Rightarrow\ \underbrace{5a\lt-11}_{\text{from 11 + 5a below 0}}\ \Rightarrow\ a\lt-\tfrac{11}5$$

**✅ Answer.** (B) $(-\infty,-\frac{11}5)$

**🔍 Does it make sense?** If $f(1)\lt0$, then $D\gt0$ comes for free: the parabola must cross the axis ✓.

**🩺 Postmortem**

- **Where students slip:** Adding $D\gt0$ and the vertex: extra work, wrong options (A) and (D).
- **Remember:** Number between the roots: only $a\cdot f(k)\lt0$.

</details>

---

<a id="jm4"></a>
### JM4 · A quartic in disguise

`JEE Main 2026 · 24 January, Shift 2` · single correct · ★☆☆

![JM4 A quartic in disguise](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The smallest positive integer $a$ for which all roots of $x^4-ax^2+9=0$ are real and distinct is

- **(A)** $7$
- **(B)** $3$
- **(C)** $4$
- **(D)** $9$

**What it tests:** Name the square.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** With $t=x^2$ it is a quadratic. Each positive $t$ gives two values of $x$. So we need two different positive $t$.

**2. What do the words tell me?**

- four real distinct $x$ → two different positive $t$

**3. What do I want, and what is equal to what?**

- I want: Smallest $a$.
- **My strategy:** **$t^2-at+9=0$: $D\gt0$, sum $\gt0$, product $\gt0$.**

**4. Which concept, and why?**

- substitution: The same block twice: give it a name.
- discriminant: $D=b^2-4ac$. Real roots: $D\ge0$. Different: $D\gt0$.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#9-quadratics-in-disguise) · [Lesson 10: Where do the roots lie?](./00-learn.md#10-where-do-the-roots-lie)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$t^2-at+9=0$: $D\gt0$, sum $\gt0$, product $\gt0$.**

**Step 1.** Conditions:

$$\underbrace{a^2-36\gt0}_{\text{D}}\qquad\underbrace{a\gt0}_{\text{sum}}\qquad\underbrace{9\gt0}_{\text{product}}\ \Rightarrow\ a\gt6$$

**✅ Answer.** (A) $7$

**🔍 Does it make sense?** $a=6$ gives $t=3$ twice: only two different $x$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $6$: distinct needs a strict sign.
- **Remember:** $x^4$ and $x^2$ only: put $t=x^2$, then demand $t\gt0$.

</details>

---

<a id="jm5"></a>
### JM5 · Two bars, three regions

`JEE Main 2026 · 24 January, Shift 1` · single correct · ★★☆

![JM5 Two bars, three regions](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

The number of real solutions of $x|x+3|+|x-1|-2=0$ is

- **(A)** $3$
- **(B)** $2$
- **(C)** $5$
- **(D)** $4$

**What it tests:** Cut the number line.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The bars change at $-3$ and at $1$. So there are three regions, each with its own simple quadratic.

**2. What do the words tell me?**

- $|x+3|$, $|x-1|$ → borders $-3$ and $1$
- number of solutions → keep only those in the region

**3. What do I want, and what is equal to what?**

- I want: How many.
- **My strategy:** **One quadratic per region, then check the region.**

**4. Which concept, and why?**

- bars: Split at the zeros inside. In each region the bar becomes $+$ or $-$. Keep only roots that lie in the region.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#9-quadratics-in-disguise)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **One quadratic per region, then check the region.**

**Step 1.** Regions:

$$\underbrace{x^2+4x+1=0\Rightarrow x=-3.73}_{\text{below -3}}\quad\underbrace{x^2+2x-1=0\Rightarrow x=-2.41,\ 0.41}_{\text{from -3 to 1}}$$



$$\underbrace{x^2+4x-3=0\Rightarrow\text{none}}_{\text{from 1: 0.65 is too small}}$$

**✅ Answer.** (A) $3$

**🔍 Does it make sense?** $x=0.41$: $0.41\cdot3.41+0.59-2=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $-0.27$, $0.65$ and $-4.65$ too: they lie outside their regions.
- **Remember:** Bars: solve, then ask if the root lives there.

</details>

---

<a id="jm6"></a>
### JM6 · High powers obey a simple rule

`JEE Main 2025 · 2 April, Shift 1` · single correct · ★★☆

![JM6 High powers obey a simple rule](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$P_n=\alpha^n+\beta^n$ with $P_{10}=123$, $P_9=76$, $P_8=47$, $P_1=1$. The quadratic equation with the roots $\frac1\alpha$ and $\frac1\beta$ is

- **(A)** $x^2+x-1=0$
- **(B)** $x^2-x+1=0$
- **(C)** $x^2+x+1=0$
- **(D)** $x^2-x-1=0$

**What it tests:** From power sums to coefficients.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** $\alpha$ and $\beta$ satisfy $x^2-sx+p=0$. Multiply by $x^8$ and add: the power sums obey the same rule.

**2. What do the words tell me?**

- $P_1=1$ → sum $s=1$
- $P_{10},P_9,P_8$ → give the product
- reciprocals → turn the coefficients around

**3. What do I want, and what is equal to what?**

- I want: The new equation.
- **My strategy:** **$P_{10}=sP_9-pP_8$ gives $p$.**

**4. Which concept, and why?**

- Newton rule: $P_{n+2}=s\thinspace P_{n+1}-p\thinspace P_n$.

📖 **Not clear yet? Read:** [Lesson 13: Cubics, and sums of high powers](./00-learn.md#13-cubics-and-sums-of-high-powers) · [Lesson 4: New equations from old ones](./00-learn.md#4-new-equations-from-old-ones)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **$P_{10}=sP_9-pP_8$ gives $p$.**

**Step 1.** Product:

$$123=\underbrace{1}_{\text{s}}\cdot76-p\cdot47\ \Rightarrow\ p=-1$$

**Step 2.** Old: $x^2-x-1=0$. Reversed for $\frac1x$:

$$\underbrace{1-x-x^2=0}_{\text{replace x by 1/x, times x squared}}\ \Rightarrow\ x^2+x-1=0$$

**✅ Answer.** (A) $x^2+x-1=0$

**🔍 Does it make sense?** $47+76=123$: each power sum is the sum of the two before ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at the equation for $\alpha,\beta$: option (D).
- **Remember:** Reciprocal roots: write the coefficients backwards.

</details>

---

<a id="jm7"></a>
### JM7 · Fourth powers with an angle

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM7 Fourth powers with an angle](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are the roots of $2x^2+(\cos\theta)x-1=0$, $\theta\in(0,2\pi)$. $m$ and $M$ are the least and the greatest value of $\alpha^4+\beta^4$. Then $16(M+m)$ is

- **(A)** $27$
- **(B)** $17$
- **(C)** $25$
- **(D)** $24$

**What it tests:** Sum and product, twice.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Fourth powers come from squares of squares. The angle enters only through $\cos^2\theta$, which runs from $0$ to $1$.

**2. What do the words tell me?**

- $\alpha^4+\beta^4$ → $(\alpha^2+\beta^2)^2-2(\alpha\beta)^2$
- $\cos^2\theta$ → between $0$ and $1$

**3. What do I want, and what is equal to what?**

- I want: Least and greatest.
- **My strategy:** **Write everything with $c=\cos^2\theta$.**

**4. Which concept, and why?**

- sum and product: $\alpha+\beta=-\frac ba$, $\alpha\beta=\frac ca$.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#3-sum-and-product-roots-without-solving) · [Lesson 6: Greatest and least](./00-learn.md#6-greatest-and-least)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Write everything with $c=\cos^2\theta$.**

**Step 1.** Squares:

$$\alpha^2+\beta^2=\underbrace{\tfrac c4}_{\text{sum squared}}+\underbrace{1}_{\text{minus 2 times product}}$$

**Step 2.** Fourth powers:

$$\Big(\frac c4+1\Big)^2-\underbrace{\tfrac12}_{\text{2 times 1/4}}:\quad m=\tfrac12,\ M=\tfrac{17}{16}$$

**Step 3.** $16(M+m)=17+8=25$

**✅ Answer.** (C) $25$

**🔍 Does it make sense?** $c=1$ is reached at $\theta=\pi$, $c=0$ at $\theta=\frac\pi2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Letting $\cos\theta$ itself run from $-1$: only its square appears.
- **Remember:** Power sums: always over sum and product.

</details>

---

<a id="jm8"></a>
### JM8 · A product over all roots

`JEE Main 2024 · 6 April, Shift 1` · numerical value · ★★★

![JM8 A product over all roots](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$x_1,\ldots,x_4$ are the solutions of $4x^4+8x^3-17x^2-12x+9=0$ and $(4+x_1^2)(4+x_2^2)(4+x_3^2)(4+x_4^2)=\frac{125}{16}m$. Find $m$.

**What it tests:** Put a number into the polynomial.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Do not search the roots. A product over all roots is a value of the polynomial. And $4+x^2=(2i-x)(-2i-x)$.

**2. What do the words tell me?**

- product over all roots → $f(k)=4(k-x_1)\cdots(k-x_4)$
- $4+x^2$ → $k=2i$ and $k=-2i$

**3. What do I want, and what is equal to what?**

- I want: $m$.
- **My strategy:** **$f(2i)\cdot f(-2i)=16\cdot$ product.**

**4. Which concept, and why?**

- factor form: $f(x)=a(x-x_1)(x-x_2)\cdots$
- $f(-2i)$: Conjugate of $f(2i)$, so the product is $|f(2i)|^2$.

📖 **Not clear yet? Read:** [Lesson 13: Cubics, and sums of high powers](./00-learn.md#13-cubics-and-sums-of-high-powers) · [Complex Numbers, Lesson 9: Every quadratic has roots now](../02-complex-numbers/00-learn.md#9-every-quadratic-has-roots-now)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$f(2i)\cdot f(-2i)=16\cdot$ product.**

**Step 1.** Value:

$$f(2i)=\underbrace{64}_{\text{4 times 16}}-64i+\underbrace{68}_{\text{minus 17 times -4}}-24i+9=141-88i$$

**Step 2.** Product:

$$\frac{141^2+88^2}{16}=\frac{27625}{16}=\frac{125\cdot221}{16}$$

**✅ Answer.** $221$

**🔍 Does it make sense?** $125\cdot221=27625$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $4$ only: $f(2i)$ and $f(-2i)$ each bring a $4$.
- **Remember:** Product over the roots: put a clever number into $f$.

</details>

---

<a id="jm9"></a>
### JM9 · The same bracket twice

`JEE Main 2025 · 24 January, Shift 1` · single correct · ★★☆

![JM9 The same bracket twice](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The product of all **rational** roots of $(x^2-9x+11)^2-(x-4)(x-5)=3$ is

- **(A)** $7$
- **(B)** $21$
- **(C)** $28$
- **(D)** $14$

**What it tests:** Find the hidden block.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** $(x-4)(x-5)=x^2-9x+20$. This is the first bracket plus $9$.

**2. What do the words tell me?**

- $x^2-9x$ twice → give it a name
- rational → $D$ must be a square

**3. What do I want, and what is equal to what?**

- I want: Product of the rational roots.
- **My strategy:** **$t=x^2-9x+11$.**

**4. Which concept, and why?**

- substitution: The same block twice: give it a name.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#9-quadratics-in-disguise) · [Lesson 2: The judge under the root](./00-learn.md#2-the-judge-under-the-root)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$t=x^2-9x+11$.**

**Step 1.** In $t$:

$$t^2-\underbrace{(t+9)}_{\text{(x-4)(x-5)}}=3\ \Rightarrow\ (t-4)(t+3)=0$$

**Step 2.** Back:

$$\underbrace{x^2-9x+7=0}_{\text{t = 4, D = 53: not rational}}\qquad\underbrace{x^2-9x+14=0}_{\text{t = -3, roots 2 and 7}}$$

**✅ Answer.** (D) $14$

**🔍 Does it make sense?** $x=2$: $(-3)^2-(-2)(-3)=3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the product of all four roots: $98$.
- **Remember:** Multiply out only until you see the block.

</details>

---

<a id="jm10"></a>
### JM10 · Cubics that can be divided

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★☆☆

![JM10 Cubics that can be divided](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

How many of the polynomials $x^3+ax^2+bx+c$ with natural $a,b,c\le20$ are divisible by $x^2+2$?

- **(A)** $6$
- **(B)** $120$
- **(C)** $20$
- **(D)** $10$

**What it tests:** Write the quotient.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** If $x^2+2$ divides it, the other factor is $x+k$. Multiply and compare.

**2. What do the words tell me?**

- divisible → $=(x^2+2)(x+k)$
- $\le20$ → limits $k$

**3. What do I want, and what is equal to what?**

- I want: Number of polynomials.
- **My strategy:** **Compare coefficients.**

**4. Which concept, and why?**

- compare: Equal polynomials have equal coefficients.

📖 **Not clear yet? Read:** [Lesson 13: Cubics, and sums of high powers](./00-learn.md#13-cubics-and-sums-of-high-powers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Compare coefficients.**

**Step 1.** Product:

$$(x^2+2)(x+k)=x^3+\underbrace{k}_{\text{a}}x^2+\underbrace{2}_{\text{b}}x+\underbrace{2k}_{\text{c}}$$

**Step 2.** $2k\le20$, so $k=1,\ldots,10$.

**✅ Answer.** (D) $10$

**🔍 Does it make sense?** $a\le20$ is then automatic ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $20$ from $a\le20$ alone.
- **Remember:** The narrowest condition decides.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Roots that lie close together

`JEE Advanced 2015 · Paper 2` · one or more correct · ★★★

![JA1 Roots that lie close together](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of all non-zero real $\alpha$ for which $\alpha x^2-x+\alpha=0$ has two distinct real roots $x_1,x_2$ with $|x_1-x_2|\lt1$. Which intervals are subsets of $S$?

- **(A)** $(-\frac12,-\frac1{\sqrt5})$
- **(B)** $(-\frac1{\sqrt5},0)$
- **(C)** $(0,\frac1{\sqrt5})$
- **(D)** $(\frac1{\sqrt5},\frac12)$

**What it tests:** Distance of the roots.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Two demands: the roots exist, and they are close. The distance is $\frac{\sqrt D}{|a|}$, no roots needed.

**2. What do the words tell me?**

- two distinct real roots → $D\gt0$
- $|x_1-x_2|\lt1$ → $D\lt a^2$

**3. What do I want, and what is equal to what?**

- I want: All allowed $\alpha$.
- **My strategy:** **$0\lt D\lt\alpha^2$.**

**4. Which concept, and why?**

- distance of the roots: $|x_1-x_2|=\frac{\sqrt D}{|a|}$.

📖 **Not clear yet? Read:** [Lesson 2: The judge under the root](./00-learn.md#2-the-judge-under-the-root) · [Lesson 3: Sum and product: roots without solving](./00-learn.md#3-sum-and-product-roots-without-solving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **$0\lt D\lt\alpha^2$.**

**Step 1.** Conditions:

$$\underbrace{1-4\alpha^2\gt0}_{\text{roots exist}}\qquad\underbrace{1-4\alpha^2\lt\alpha^2}_{\text{close together}}$$

**Step 2.** So $\frac15\lt\alpha^2\lt\frac14$:

$$\frac1{\sqrt5}\lt|\alpha|\lt\frac12$$

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** $\alpha=0.48$: $D=0.0784$, distance $0.28/0.48=0.58$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the negative side.
- **Remember:** Close roots: small $D$, but not negative.

</details>

---

<a id="ja2"></a>
### JA2 · Which root is the larger one?

`JEE Advanced 2016 · Paper 1` · single correct · ★★☆

![JA2 Which root is the larger one?](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$-\frac\pi6\lt\theta\lt-\frac\pi{12}$. $\alpha_1\gt\beta_1$ are the roots of $x^2-2x\sec\theta+1=0$, $\alpha_2\gt\beta_2$ the roots of $x^2+2x\tan\theta-1=0$. Then $\alpha_1+\beta_2$ equals

- **(A)** $2(\sec\theta-\tan\theta)$
- **(B)** $2\sec\theta$
- **(C)** $-2\tan\theta$
- **(D)** $0$

**What it tests:** Sign of the tangent.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The roots are easy: $D$ is a perfect square. The trap is the word larger, because $\tan\theta$ is negative here.

**2. What do the words tell me?**

- $\theta$ negative → $\tan\theta\lt0$, $\sec\theta\gt0$
- $\alpha\gt\beta$ → decide the sign before you name

**3. What do I want, and what is equal to what?**

- I want: $\alpha_1+\beta_2$.
- **My strategy:** **Solve both, then sort by size with $\tan\theta\lt0$.**

**4. Which concept, and why?**

- $\sec^2\theta-1=\tan^2\theta$: The root becomes $|\tan\theta|$.

📖 **Not clear yet? Read:** [Lesson 1: Complete the square](./00-learn.md#1-complete-the-square) · [Lesson 2: The judge under the root](./00-learn.md#2-the-judge-under-the-root) · [Trigonometry, Lesson 5: Mirrors and quarter turns](../08-trigonometry/00-learn.md#5-mirrors-and-quarter-turns)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Solve both, then sort by size with $\tan\theta\lt0$.**

**Step 1.** First:

$$x=\sec\theta\pm\tan\theta\ \Rightarrow\ \alpha_1=\underbrace{\sec\theta-\tan\theta}_{\text{larger, since tan is negative}}$$

**Step 2.** Second:

$$x=-\tan\theta\pm\sec\theta\ \Rightarrow\ \beta_2=\underbrace{-\tan\theta-\sec\theta}_{\text{smaller}}$$

**Step 3.** Sum: $-2\tan\theta$

**✅ Answer.** (C) $-2\tan\theta$

**🔍 Does it make sense?** The answer is positive, as $\tan\theta\lt0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\sec\theta+\tan\theta$ as the larger one: answer $0$, option (D).
- **Remember:** $\sqrt{\tan^2\theta}=|\tan\theta|$.

</details>

---

<a id="ja3"></a>
### JA3 · Four terms, one factor form

`JEE Advanced 2020 · Paper 1` · single correct · ★★★

![JA3 Four terms, one factor form](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$a,b$ are the distinct real roots of $x^2+20x-2020$ and $c,d$ the distinct complex roots of $x^2-20x+2020$. Then $ac(a-c)+ad(a-d)+bc(b-c)+bd(b-d)$ is

- **(A)** $0$
- **(B)** $8000$
- **(C)** $8080$
- **(D)** $16000$

**What it tests:** Sort by squares.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Nobody wants these roots. Multiply out and collect: everything can be written with sums and products.

**2. What do the words tell me?**

- $a+b=-20$, $ab=-2020$ → first equation
- $c+d=20$, $cd=2020$ → second equation

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Collect $a^2,b^2$ and $c^2,d^2$.**

**4. Which concept, and why?**

- sum and product: $\alpha+\beta=-\frac ba$, $\alpha\beta=\frac ca$.
- $a^2+b^2$: $=(a+b)^2-2ab$.

📖 **Not clear yet? Read:** [Lesson 3: Sum and product: roots without solving](./00-learn.md#3-sum-and-product-roots-without-solving) · [Lesson 4: New equations from old ones](./00-learn.md#4-new-equations-from-old-ones)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Collect $a^2,b^2$ and $c^2,d^2$.**

**Step 1.** Collect:

$$\underbrace{(a^2+b^2)}_{\text{400 + 4040}}(c+d)-\underbrace{(c^2+d^2)}_{\text{400 - 4040}}(a+b)$$

**Step 2.** Value:

$$4440\cdot20-(-3640)(-20)=88800-72800=16000$$

**✅ Answer.** (D) $16000$

**🔍 Does it make sense?** Each term appears once: $a^2c+a^2d+b^2c+b^2d$ ✓.

**🩺 Postmortem**

- **Where students slip:** A sign slip in $-(-3640)(-20)$.
- **Remember:** Symmetric expression: only sums and products.

</details>

---

<a id="ja4"></a>
### JA4 · Four roots with one bar

`JEE Advanced 2021 · Paper 1` · numerical value · ★★☆

![JA4 Four roots with one bar](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

How many real roots has $3x^2-4|x^2-1|+x-1=0$?

**What it tests:** Inside or outside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The bar changes at $x=\pm1$. Outside, $x^2-1$ is positive, inside negative. Two quadratics, up to four roots.

**2. What do the words tell me?**

- $|x^2-1|$ → borders $-1$ and $1$

**3. What do I want, and what is equal to what?**

- I want: Number of real roots.
- **My strategy:** **Solve both, check the place of every root.**

**4. Which concept, and why?**

- bars: Split at the zeros inside. In each region the bar becomes $+$ or $-$. Keep only roots that lie in the region.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#9-quadratics-in-disguise)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Solve both, check the place of every root.**

**Step 1.** Outside:

$$x^2-x-3=0\ \Rightarrow\ x=\underbrace{2.30,\ -1.30}_{\text{both outside: fit}}$$

**Step 2.** Inside:

$$7x^2+x-5=0\ \Rightarrow\ x=\underbrace{0.78,\ -0.92}_{\text{both inside: fit}}$$

**✅ Answer.** $4$

**🔍 Does it make sense?** At $x=\pm1$ the left side is $3$ and $1$: not zero ✓.

**🩺 Postmortem**

- **Where students slip:** Not checking, although here all four fit. In JM5 they did not.
- **Remember:** A bar gives two equations and one test.

</details>

---

<a id="ja5"></a>
### JA5 · The unknown in the exponent

`JEE Advanced 2022 · Paper 2` · numerical value · ★★★

![JA5 The unknown in the exponent](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

Find the product of all positive real $x$ with $x^{16(\log_5x)^3-68\log_5x}=5^{-16}$.

**What it tests:** Take the logarithm of both sides.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** $\log_5x$ appears everywhere. Give it the name $t$. The product of the $x$ is $5$ to the sum of the $t$.

**2. What do the words tell me?**

- $\log_5$ in the exponent → take $\log_5$ on both sides
- product of all $x$ → sum of all $t$

**3. What do I want, and what is equal to what?**

- I want: Product of the $x$.
- **My strategy:** **$t=\log_5x$: a quartic with only even powers.**

**4. Which concept, and why?**

- substitution: The same block twice: give it a name.
- $x_1x_2\cdots$: $=5^{t_1+t_2+\cdots}$

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#9-quadratics-in-disguise)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **$t=\log_5x$: a quartic with only even powers.**

**Step 1.** Logarithm:

$$t\thinspace (16t^3-68t)=-16\ \Rightarrow\ 4t^4-17t^2+4=0$$

**Step 2.** Squares:

$$t^2=\underbrace{4}_{\text{t = 2, -2}}\ \text{or}\ \underbrace{\tfrac14}_{\text{t = 1/2, -1/2}}$$

**Step 3.** Product:

$$5^{2-2+\frac12-\frac12}=5^0=1$$

**✅ Answer.** $1$

**🔍 Does it make sense?** Only even powers: with $t$ also $-t$ is a root, so $x$ and $\frac1x$ come in pairs ✓.

**🩺 Postmortem**

- **Where students slip:** Multiplying the $t$ instead of adding.
- **Remember:** Product of the $x$ = sum of the logs.

</details>

---

<a id="ja6"></a>
### JA6 · Positive for all pairs

`JEE Advanced 2024 · Paper 1` · one or more correct · ★★★

![JA6 Positive for all pairs](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of all $(a,b,c)$ with $ax^2+2bxy+cy^2\gt0$ for all $(x,y)\ne(0,0)$. Which are true?

- **(A)** $(2,\frac72,6)\in S$
- **(B)** If $(3,b,\frac1{12})\in S$, then $|2b|\lt1$.
- **(C)** For $(a,b,c)\in S$ the system $ax+by=1$, $bx+cy=-1$ has a unique solution.
- **(D)** For $(a,b,c)\in S$ the system $(a+1)x+by=0$, $bx+(c+1)y=0$ has a unique solution.

**What it tests:** Quadratic in disguise.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Divide by $y^2$: with $t=\frac xy$ it is $at^2+2bt+c\gt0$ for all $t$. So: $a\gt0$ and no real root.

**2. What do the words tell me?**

- for all $(x,y)$ → always positive: $a\gt0$, $D\lt0$
- unique solution → determinant not zero

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **$S$ means $a\gt0$, $c\gt0$, $b^2\lt ac$. Test everything with this.**

**4. Which concept, and why?**

- discriminant: $D=b^2-4ac$. Real roots: $D\ge0$. Different: $D\gt0$.
- two linear equations: Exactly one solution if $a_1b_2-a_2b_1\ne0$.

📖 **Not clear yet? Read:** [Lesson 7: Where is it positive?](./00-learn.md#7-where-is-it-positive) · [Lesson 2: The judge under the root](./00-learn.md#2-the-judge-under-the-root) · [Determinants, Lesson 8: Adjoint of the adjoint](../../../class-12/maths/04-determinants/00-learn.md#8-adjoint-of-the-adjoint)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **$S$ means $a\gt0$, $c\gt0$, $b^2\lt ac$. Test everything with this.**

**Step 1.** (A)

$$\underbrace{b^2=12.25}_{\text{7/2 squared}}\lt\underbrace{12}_{\text{2 times 6}}\ ?$$

No: **false**.

**Step 2.** (B) $b^2\lt3\cdot\frac1{12}=\frac14$, so $|2b|\lt1$: **true**.

**Step 3.** (C) Determinant $ac-b^2\gt0$: **true**. (D) $(a+1)(c+1)-b^2\gt ac-b^2\gt0$: **true**.

**✅ Answer.** (B), (C), (D)

**🔍 Does it make sense?** The $2$ in $2bxy$ removes the $4$ of the discriminant: $D=4(b^2-ac)$ ✓.

**🩺 Postmortem**

- **Where students slip:** (A): $12.25$ and $12$ are close on purpose.
- **Remember:** Always positive: opens upward and never touches.

</details>

---

<a id="ja7"></a>
### JA7 · A root of the derivative

`JEE Advanced 2024 · Paper 1` · numerical value · ★★★

![JA7 A root of the derivative](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^4+ax^3+bx^2+c$ has real coefficients and $f(1)=-9$. $i\sqrt3$ is a root of $4x^3+3ax^2+2bx=0$. $\alpha_1,\ldots,\alpha_4$ are all roots of $f$. Find $|\alpha_1|^2+|\alpha_2|^2+|\alpha_3|^2+|\alpha_4|^2$.

**What it tests:** Complex roots come in pairs.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** With $i\sqrt3$ also $-i\sqrt3$ is a root. So the cubic is $4x(x^2+3)$, and $a$, $b$ can be read off.

**2. What do the words tell me?**

- real coefficients → conjugate pairs
- $|\alpha|^2$ → for $\pm ik$: $k^2$

**3. What do I want, and what is equal to what?**

- I want: Sum of the squared lengths.
- **My strategy:** **Compare coefficients, use $f(1)$, factor $f$.**

**4. Which concept, and why?**

- substitution: The same block twice: give it a name.
- conjugate root: Real coefficients: with $z$ also $\bar z$.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#9-quadratics-in-disguise) · [Lesson 13: Cubics, and sums of high powers](./00-learn.md#13-cubics-and-sums-of-high-powers) · [Complex Numbers, Lesson 9: Every quadratic has roots now](../02-complex-numbers/00-learn.md#9-every-quadratic-has-roots-now)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Compare coefficients, use $f(1)$, factor $f$.**

**Step 1.** Compare:

$$4x(x^2+3)\ \Rightarrow\ \underbrace{a=0}_{\text{no square term}},\ \underbrace{b=6}_{\text{2b = 12}}$$

**Step 2.** $f(1)=1+6+c=-9$, so $c=-16$:

$$x^4+6x^2-16=\underbrace{(x^2+8)}_{\text{lengths squared 8, 8}}\underbrace{(x^2-2)}_{\text{2, 2}}$$

**Step 3.** Sum: $8+8+2+2=20$

**✅ Answer.** $20$

**🔍 Does it make sense?** Product of the squares: $8\cdot8\cdot2\cdot2=256=16^2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Adding $\alpha^2$ instead of $|\alpha|^2$: $-8-8+2+2$.
- **Remember:** $|\alpha|^2$ is never negative.

</details>

---

<a id="ja8"></a>
### JA8 · A frightening fraction

`JEE Advanced 2024 · Paper 2` · numerical value · ★★☆

![JA8 A frightening fraction](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

How many real solutions has $f(x)=0$, where $f(x)=\dfrac{(\sin x+2)\thinspace (x^{2023}+2024x+2025)}{e^{\pi x}\thinspace (x^2-x+3)}$?

**What it tests:** Throw away what is never zero.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** A product is zero only if a factor is zero. Look at each factor alone. Most of them are never zero.

**2. What do the words tell me?**

- $\sin x+2$ → at least $1$
- $e^{\pi x}$ → always positive
- $x^2-x+3$ → $D=-11\lt0$

**3. What do I want, and what is equal to what?**

- I want: Number of zeros.
- **My strategy:** **Only one factor is left. Is it increasing?**

**4. Which concept, and why?**

- increasing function: Takes every value at most once.

📖 **Not clear yet? Read:** [Lesson 9: Quadratics in disguise](./00-learn.md#9-quadratics-in-disguise) · [Lesson 7: Where is it positive?](./00-learn.md#7-where-is-it-positive)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Only one factor is left. Is it increasing?**

**Step 1.** Left:

$$x^{2023}+2024x+2025=0$$

**Step 2.** Odd powers with plus signs always increase: at most one zero.

**Step 3.** Try $x=-1$:

$$\underbrace{-1}_{\text{odd power}}-2024+2025=0$$

**✅ Answer.** $1$

**🔍 Does it make sense?** $x^{2023}$ and $2024x$ both increase ✓.

**🩺 Postmortem**

- **Where students slip:** Being afraid of the exponent.
- **Remember:** Strip the factors that never vanish.

> In the paper the function is written as a sum of two fractions. They have the common factor shown here.

</details>

---

<a id="ja9"></a>
### JA9 · Four small lists with omega

`JEE Advanced 2026 · Paper 1` · matching list · ★★★

![JA9 Four small lists with omega](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

P: $\alpha,\beta$ roots of $x^2+x+1=0$, equation with the roots $(\alpha+1)^{-2026}$, $(\beta+1)^{-2026}$. Q: the same with $2027$. R: $\gamma,\delta$ roots of $x^2-x+1=0$, value of $(\gamma-1)^{-2026}+(\delta-1)^{-2026}$. S: $p,r$ roots of $x^2+x-1=0$, value of $(p+1)^{-3}+(r+1)^{-3}$. Lists: 1 $x^2+x+1=0$, 2 $x^2-x+1=0$, 3 $x^2+x-1=0$, 4 $-1$, 5 $-4$.

- **(A)** P-1, Q-2, R-5, S-4
- **(B)** P-3, Q-1, R-4, S-5
- **(C)** P-1, Q-2, R-4, S-5
- **(D)** P-2, Q-3, R-5, S-4

**What it tests:** Use each equation to simplify the bracket.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The bracket is always one step from the equation: $\alpha+1=-\alpha^2$, $\gamma-1=\gamma^2$, $p+1=\frac1p$. After that only the rest of the exponent counts.

**2. What do the words tell me?**

- exponents $2026$, $2027$ → rest after dividing by $3$, and even or odd
- $\alpha$ → $\omega$

**3. What do I want, and what is equal to what?**

- I want: Four pairs.
- **My strategy:** **Simplify the bracket, then the power.**

**4. Which concept, and why?**

- $\omega$: $\omega^3=1$, $1+\omega+\omega^2=0$.
- sum and product: $\alpha+\beta=-\frac ba$, $\alpha\beta=\frac ca$.

📖 **Not clear yet? Read:** [Lesson 4: New equations from old ones](./00-learn.md#4-new-equations-from-old-ones) · [Lesson 13: Cubics, and sums of high powers](./00-learn.md#13-cubics-and-sums-of-high-powers) · [Complex Numbers, Lesson 10: Omega: a third of a turn](../02-complex-numbers/00-learn.md#10-omega-a-third-of-a-turn)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Simplify the bracket, then the power.**

**Step 1.** P and Q:

$$(-\omega^2)^{-2026}=\underbrace{\omega}_{\text{even: no sign}}\qquad(-\omega^2)^{-2027}=\underbrace{-\omega^2}_{\text{odd: minus}}$$

**Step 2.** P: roots $\omega,\omega^2$: list 1. Q: roots $-\omega,-\omega^2$: list 2.

**Step 3.** R: $\gamma=-\omega$, so the sum is $\omega+\omega^2=-1$. S:

$$p^3+r^3=\underbrace{(-1)^3}_{\text{sum cubed}}-3\underbrace{(-1)(-1)}_{\text{product times sum}}=-4$$

**✅ Answer.** (C) P-1, Q-2, R-4, S-5

**🔍 Does it make sense?** $4052=3\cdot1350+2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Losing the minus sign for the odd exponent.
- **Remember:** First use the equation, then the exponent.

</details>

---

<a id="ja10"></a>
### JA10 · Coefficients in equal steps

`JEE Advanced 2026 · Paper 2` · one or more correct · ★★★

![JA10 Coefficients in equal steps](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$a,b,c$ are positive integers in arithmetic progression, and $ax^2+bx+c=0$ has only integer solutions. Which are true?

- **(A)** $c-b$ is an integer multiple of $a$.
- **(B)** Both roots are odd integers.
- **(C)** If $c=15$, then $ab=8$.
- **(D)** If $b=8$, then $x=3$ is a root.

**What it tests:** Integers force everything.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The sum $-\frac ba$ and the product $\frac ca$ must be integers. So divide by $a$. The condition for equal steps gives $c=2b-a$.

**2. What do the words tell me?**

- only integer solutions → $a$ divides $b$ and $c$, and $D$ is a square
- arithmetic progression → $c=2b-a$

**3. What do I want, and what is equal to what?**

- I want: All possible triples.
- **My strategy:** **$b=ka$, $c=(2k-1)a$. $D$ must be a square.**

**4. Which concept, and why?**

- sum and product: $\alpha+\beta=-\frac ba$, $\alpha\beta=\frac ca$.
- difference of squares: $u^2-v^2=(u-v)(u+v)$: only few integer factors.

📖 **Not clear yet? Read:** [Lesson 2: The judge under the root](./00-learn.md#2-the-judge-under-the-root) · [Lesson 1: Complete the square](./00-learn.md#1-complete-the-square) · [Lesson 3: Sum and product: roots without solving](./00-learn.md#3-sum-and-product-roots-without-solving) · [Sequences Series, Lesson 1: Stairs with equal steps](../03-sequences-series/00-learn.md#1-stairs-with-equal-steps)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$b=ka$, $c=(2k-1)a$. $D$ must be a square.**

**Step 1.** Equation:

$$x^2+kx+(2k-1)=0,\qquad D=k^2-8k+4=\underbrace{(k-4)^2-12}_{\text{complete the square}}=m^2$$

**Step 2.** Factors of $12$ with equal parity: $2\cdot6$.

$$\underbrace{k-4=4}_{\text{half of 2 + 6}}\Rightarrow k=8:\quad x^2+8x+15=0,\ x=-3,-5$$

**Step 3.** So $b=8a$, $c=15a$. (A) $c-b=7a$: **true**. (B) **true**. (C) $a=1$, $b=8$: **true**. (D) The root is $-3$, not $3$: **false**.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** All coefficients are positive, so a positive root is impossible: (D) falls at once ✓.

**🩺 Postmortem**

- **Where students slip:** (D): overlooking the sign.
- **Remember:** $D$ a square: write $(\ldots)^2-m^2=$ number and factor the number.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2024 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2015 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The two questions of 2015 and 2016 are not in our paper folder and are retold from well-known versions. The papers up to 2024 were printed without answers, so these answers are our own work; for 2026 they were compared with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **Your personal log.** Paste a tough/interesting quadratics question from practice and say
> *"add this to JEE Questions by Me in Quadratic Equations."* I'll number them **MY-1, MY-2, …**
> with a full plain-English 🧭 Strategy → Steps → ✅ Answer solution, and tag the source/year if you tell me.

<!-- New solved questions will be appended below this line. Keep this comment. -->

*(No entries yet — add your first one!)*

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
