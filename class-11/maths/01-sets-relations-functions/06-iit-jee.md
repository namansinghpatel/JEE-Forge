# Sets, Relations and Functions — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) An even product · [JM2](#jm2) Fractions in lowest terms · [JM3](#jm3) Neither three nor four · [JM4](#jm4) Medals and men · [JM5](#jm5) Fifty-six subsets more · [JM6](#jm6) Bars become intervals · [JM7](#jm7) Lattice points in an ellipse · [JM8](#jm8) A root below, a box inside · [JM9](#jm9) Find the machine inside · [JM10](#jm10) A rule between three values

**🟥 JEE Advanced** — [JA1](#ja1) Pairs that always give one · [JA2](#ja2) Four sets to count · [JA3](#ja3) Nine hundred persons · [JA4](#ja4) Three islands, four values · [JA5](#ja5) Powers of a small and a large number · [JA6](#ja6) Relations are chosen pairs · [JA7](#ja7) One set is empty · [JA8](#ja8) Loops and double arrows · [JA9](#ja9) Forty-two elements in drawers · [JA10](#ja10) When can the machine be corrected?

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
| at least one | all minus none |
| neither … nor | all minus the union |
| exactly two | $x_1,x_2,x_3$: one equation for persons, one for counts |
| reflexive and symmetric | loops fixed, choose double arrows |
| equivalence relation | drawers; number of pairs = sum of squares |
| $[x]$ in the rule | call it $n$, solve for integers, go back |
| sum over $\frac kn$ | test $f(x)+f(1-x)$ |
| there exists $g$ with $g(f(x))$ all different | $f$ is one-one |

Nearly every question here is **counting**. Ask first: what is fixed, what is free?

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · An even product

`JEE Main 2026 · 22 January, Shift 2` · numerical value · ★★☆

![JM1 An even product](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$S=\{1,2,\ldots,11\}$. How many subsets $B$ of $S$ have at least $2$ elements and an **even** product of all elements?

**What it tests:** Count the opposite.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** A product is even as soon as one single factor is even. Direct counting is long. The opposite is short: only odd numbers.

**2. What do the words tell me?**

- product even → at least one even number
- at least two elements → take away the sets with one element

**3. What do I want, and what is equal to what?**

- I want: Number of subsets.
- **My strategy:** **All subsets, minus the ones with only odd numbers, minus the single even numbers.**

**4. Which concept, and why?**

- $2^n$: Each element says yes or no.
- the opposite: Wanted $=$ everything $-$ unwanted. Often the unwanted is small.

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#1-a-bag-of-things) · [Lesson 3: Counting without counting twice](./00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **All subsets, minus the ones with only odd numbers, minus the single even numbers.**

**Step 1.** Count:

$$\underbrace{2^{11}}_{\text{all subsets}}-\underbrace{2^{6}}_{\text{only odd: 1, 3, 5, 7, 9, 11}}-\underbrace{5}_{\text{{2}, {4}, {6}, {8}, {10}}}=2048-64-5=1979$$

**✅ Answer.** $1979$

**🔍 Does it make sense?** The empty set and the sets with one odd number are already inside the $64$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking away all $11$ sets with one element: six of them are already gone.
- **Remember:** At least one: count the opposite.

</details>

---

<a id="jm2"></a>
### JM2 · Fractions in lowest terms

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★★☆

![JM2 Fractions in lowest terms](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$A=\{1,2,\ldots,10\}$ and $B=\{\frac mn: m,n\in A,\ m\lt n,\ \gcd(m,n)=1\}$. Then $n(B)$ is

- **(A)** $29$
- **(B)** $31$
- **(C)** $37$
- **(D)** $36$

**What it tests:** Go through the denominators.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Every fraction in lowest terms appears once. So take $n=2,3,\ldots,10$ and count the partners $m$ below it that share no factor.

**2. What do the words tell me?**

- $\gcd=1$ → no common factor
- a set → no element twice, and here nothing repeats

**3. What do I want, and what is equal to what?**

- I want: Number of fractions.
- **My strategy:** **One line per denominator.**

**4. Which concept, and why?**

- lowest terms: Two different fractions in lowest terms are never equal.

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#1-a-bag-of-things) · [Lesson 3: Counting without counting twice](./00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **One line per denominator.**

**Step 1.** Partners of $n=2,\ldots,10$:

$$\underbrace{1+2+2+4}_{\text{2 to 5}}+\underbrace{2+6+4+6+4}_{\text{6 to 10}}=31$$

**✅ Answer.** (B) $31$

**🔍 Does it make sense?** For $n=6$: only $1$ and $5$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $\frac24$ and $\frac12$ both.
- **Remember:** Prime $n$: $n-1$ partners.

</details>

---

<a id="jm3"></a>
### JM3 · Neither three nor four

`JEE Main 2024 · 6 April, Shift 1` · single correct · ★☆☆

![JM3 Neither three nor four](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

How many integers from $100$ to $700$ are neither a multiple of $3$ nor a multiple of $4$?

- **(A)** $300$
- **(B)** $310$
- **(C)** $290$
- **(D)** $280$

**What it tests:** Two circles that overlap.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Multiples of $3$ and of $4$: the multiples of $12$ are in both circles and would be counted twice.

**2. What do the words tell me?**

- neither … nor → everything minus the union
- from $100$ to $700$ → $601$ numbers, both ends count

**3. What do I want, and what is equal to what?**

- I want: Size of the set outside the circles.
- **My strategy:** **Total minus (threes + fours − twelves).**

**4. Which concept, and why?**

- multiples up to $N$: $[N/k]$. From $100$: subtract those up to $99$.

📖 **Not clear yet? Read:** [Lesson 3: Counting without counting twice](./00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Total minus (threes + fours − twelves).**

**Step 1.** Union:

$$\underbrace{233-33}_{\text{of 3}}+\underbrace{175-24}_{\text{of 4}}-\underbrace{58-8}_{\text{of 12}}=200+151-50=301$$

**Step 2.** Outside:

$$601-301=300$$

**✅ Answer.** (A) $300$

**🔍 Does it make sense?** About half of the numbers: $\frac23\cdot\frac34=\frac12$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $600$ numbers. From $100$ to $700$ there are $601$.
- **Remember:** Last minus first **plus one**.

</details>

---

<a id="jm4"></a>
### JM4 · Medals and men

`JEE Main 2023 · 11 April, Shift 1` · single correct · ★★☆

![JM4 Medals and men](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$48$ medals were given in event A, $25$ in B, $18$ in C. They went to $60$ men, and only five men got medals in all three events. How many got medals in **exactly two** events?

- **(A)** $10$
- **(B)** $15$
- **(C)** $21$
- **(D)** $9$

**What it tests:** Count medals, not men.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** A man with two medals is counted twice in $48+25+18$, a man with three medals three times. So the medals tell more than the men.

**2. What do the words tell me?**

- total $60$ men → each man once
- five in all three → $x_3=5$
- exactly two → $x_2$

**3. What do I want, and what is equal to what?**

- I want: $x_2$.
- **My strategy:** **One equation for men, one for medals. Subtract.**

**4. Which concept, and why?**

- exactly: $x_1,x_2,x_3$: groups that do not overlap.

📖 **Not clear yet? Read:** [Lesson 3: Counting without counting twice](./00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **One equation for men, one for medals. Subtract.**

**Step 1.** Men:

$$x_1+x_2+\underbrace{5}_{\text{all three}}=60$$

**Step 2.** Medals:

$$x_1+2x_2+\underbrace{3\cdot5}_{\text{three each}}=48+25+18=91$$

**Step 3.** Subtract:

$$x_2+10=31\ \Rightarrow\ x_2=21$$

**✅ Answer.** (C) $21$

**🔍 Does it make sense?** $x_1=34$: $34+42+15=91$ ✓.

**🩺 Postmortem**

- **Where students slip:** Reading $|A\cap B|$ as exactly two. It also contains the five men.
- **Remember:** Exactly one, two, three: use groups that do not overlap.

</details>

---

<a id="jm5"></a>
### JM5 · Fifty-six subsets more

`JEE Main 2024 · 27 January, Shift 2` · single correct · ★☆☆

![JM5 Fifty-six subsets more](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$A$ has $m$ and $B$ has $n$ elements. $A$ has $56$ subsets more than $B$. The distance of $P(m,n)$ from $Q(-2,-3)$ is

- **(A)** $8$
- **(B)** $10$
- **(C)** $4$
- **(D)** $6$

**What it tests:** Two powers of 2.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Numbers of subsets are $1,2,4,8,16,32,64,\ldots$. Which two differ by $56$?

**2. What do the words tell me?**

- number of subsets → $2^m$, $2^n$
- $56$ more → $2^m-2^n=56$

**3. What do I want, and what is equal to what?**

- I want: Distance.
- **My strategy:** **Find the two powers, then Pythagoras.**

**4. Which concept, and why?**

- factor out: $2^n(2^{m-n}-1)=8\cdot7$ gives only one way.

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#1-a-bag-of-things)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Find the two powers, then Pythagoras.**

**Step 1.** Powers:

$$\underbrace{64}_{\text{m = 6}}-\underbrace{8}_{\text{n = 3}}=56$$

**Step 2.** Distance:

$$\sqrt{(6+2)^2+(3+3)^2}=\sqrt{64+36}=10$$

**✅ Answer.** (B) $10$

**🔍 Does it make sense?** $56=2^3\cdot7$: exactly one odd factor, so only one solution ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that $Q$ has negative coordinates.
- **Remember:** Write $56$ as (power of 2) $\times$ (odd number).

</details>

---

<a id="jm6"></a>
### JM6 · Bars become intervals

`JEE Main 2026 · 21 January, Shift 2` · single correct · ★★☆

![JM6 Bars become intervals](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$A=\{x:|x^2-10|\le6\}$ and $B=\{x:|x-2|\gt1\}$. Which is right?

- **(A)** $A\cup B=(-\infty,1]\cup(2,\infty)$
- **(B)** $B-A=(-\infty,-4)\cup(-2,1)\cup(4,\infty)$
- **(C)** $A-B=[2,3)$
- **(D)** $A\cap B=[-4,-2]\cup[3,4]$

**What it tests:** Draw two number lines.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Bars are distances. $x^2$ is at most $6$ away from $10$. $x$ is more than $1$ away from $2$. After that it is only drawing.

**2. What do the words tell me?**

- $|x^2-10|\le6$ → $4\le x^2\le16$
- $|x-2|\gt1$ → $x\lt1$ or $x\gt3$

**3. What do I want, and what is equal to what?**

- I want: The right line.
- **My strategy:** **Two pictures on top of each other. Watch the ends.**

**4. Which concept, and why?**

- $B-A$: In $B$, but not in $A$.

📖 **Not clear yet? Read:** [Lesson 2: Together, common, without](./00-learn.md#2-together-common-without) · [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#8-domain-which-inputs-are-allowed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Two pictures on top of each other. Watch the ends.**

**Step 1.** Sets:

$$A=\underbrace{[-4,-2]\cup[2,4]}_{\text{x squared from 4 to 16}}\qquad B=\underbrace{(-\infty,1)\cup(3,\infty)}_{\text{away from 2}}$$

**Step 2.** (B) $B-A$: the ends $-4,-2,4$ belong to $A$, so they are left out: **true**.

**Step 3.** (A) $x=1$ is not in $B$. (C) $3$ belongs to $A-B$: $[2,3]$. (D) $3$ is not in $B$.

**✅ Answer.** (B)

**🔍 Does it make sense?** (A), (C) and (D) fail only at their **end points** ✓.

**🩺 Postmortem**

- **Where students slip:** Ignoring round and square brackets: then three options look right.
- **Remember:** Test the end points one by one.

</details>

---

<a id="jm7"></a>
### JM7 · Lattice points in an ellipse

`JEE Main 2026 · 22 January, Shift 2` · single correct · ★★☆

![JM7 Lattice points in an ellipse](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The number of elements in the relation $R=\{(x,y):4x^2+y^2\lt52,\ x,y\in\mathbb Z\}$ is

- **(A)** $86$
- **(B)** $67$
- **(C)** $89$
- **(D)** $77$

**What it tests:** One column for each x.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The pairs are points with integer coordinates inside an oval. For each $x$ ask: how far may $y$ go?

**2. What do the words tell me?**

- $\lt52$ → the edge does not count
- $x,y\in\mathbb Z$ → also zero and negative

**3. What do I want, and what is equal to what?**

- I want: Number of points.
- **My strategy:** **Take $x=0,\pm1,\pm2,\pm3$ and count $y$.**

**4. Which concept, and why?**

- $|y|\le k$: These are $2k+1$ integers.

📖 **Not clear yet? Read:** [Lesson 4: Pairs and relations](./00-learn.md#4-pairs-and-relations)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Take $x=0,\pm1,\pm2,\pm3$ and count $y$.**

**Step 1.** Limits: $y^2\lt52,\ 48,\ 36,\ 16$ for $|x|=0,1,2,3$. So $|y|\le7,\ 6,\ 5,\ 3$.

**Step 2.** Count:

$$\underbrace{15}_{\text{x = 0}}+2\thinspace (\underbrace{13}_{\text{1}}+\underbrace{11}_{\text{2}}+\underbrace{7}_{\text{3}})=15+62=77$$

**✅ Answer.** (D) $77$

**🔍 Does it make sense?** For $|x|=2$: $y=\pm6$ gives exactly $52$, not allowed ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $y=\pm6$ and $\pm4$ at the edge.
- **Remember:** Strict sign: the edge is out.

</details>

---

<a id="jm8"></a>
### JM8 · A root below, a box inside

`JEE Main 2023 · 11 April, Shift 2` · single correct · ★★☆

![JM8 A root below, a box inside](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

The domain of $f(x)=\dfrac1{\sqrt{[x]^2-3[x]-10}}$ is ($[x]$ is the greatest integer $\le x$)

- **(A)** $(-\infty,-2)\cup[6,\infty)$
- **(B)** $(-\infty,-3]\cup[6,\infty)$
- **(C)** $(-\infty,-2)\cup(5,\infty)$
- **(D)** $(-\infty,-3]\cup(5,\infty)$

**What it tests:** First the box, then x.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Call $n=[x]$. Then it is an ordinary quadratic in $n$. But $n$ is an integer, and this shifts one end.

**2. What do the words tell me?**

- root in the denominator → inside must be $\gt0$
- $[x]$ → solve for $n$ first

**3. What do I want, and what is equal to what?**

- I want: All allowed $x$.
- **My strategy:** **Solve $n^2-3n-10\gt0$ for integers $n$, then translate back to $x$.**

**4. Which concept, and why?**

- $[x]$: The greatest integer that is not above $x$. $[x]\ge6$ means $x\ge6$; $[x]\lt-2$ means $x\lt-2$.

📖 **Not clear yet? Read:** [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#8-domain-which-inputs-are-allowed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Solve $n^2-3n-10\gt0$ for integers $n$, then translate back to $x$.**

**Step 1.** Quadratic:

$$(n-5)(n+2)\gt0\ \Rightarrow\ \underbrace{n\lt-2}_{\text{that is n at most -3}}\ \text{or}\ \underbrace{n\gt5}_{\text{that is n at least 6}}$$

**Step 2.** Back: $n\le-3$ means $x\lt-2$. $n\ge6$ means $x\ge6$.

**✅ Answer.** (A) $(-\infty,-2)\cup[6,\infty)$

**🔍 Does it make sense?** $x=5.5$: $n=5$ gives $0$ below: not allowed ✓. $x=-2.5$: $n=-3$ gives $8$: allowed ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $x\gt5$ from $n\gt5$, or $x\le-3$ from $n\le-3$.
- **Remember:** Try one number in each gap.

</details>

---

<a id="jm9"></a>
### JM9 · Find the machine inside

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★★★

![JM9 Find the machine inside](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$g(x)=3x^2+2x-3$, $f(0)=-3$ and $4g(f(x))=3x^2-32x+72$. Then $f(g(2))$ equals

- **(A)** $\frac72$
- **(B)** $-\frac{25}6$
- **(C)** $\frac{25}6$
- **(D)** $-\frac72$

**What it tests:** Undo the outer machine.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** $f$ sits inside a quadratic. Complete the square on both sides: then $f$ can be read off. The value $f(0)$ chooses the sign.

**2. What do the words tell me?**

- $4g(f(x))$ → put $f$ in place of $x$, times $4$
- $f(0)=-3$ → decides plus or minus

**3. What do I want, and what is equal to what?**

- I want: $f(13)$.
- **My strategy:** **Make both sides perfect squares.**

**4. Which concept, and why?**

- complete the square: Multiply by $3$: $36f^2+24f=(6f+2)^2-4$.

📖 **Not clear yet? Read:** [Lesson 11: One after the other, and back again](./00-learn.md#11-one-after-the-other-and-back-again) · [Lesson 6: A function is a machine](./00-learn.md#6-a-function-is-a-machine)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Make both sides perfect squares.**

**Step 1.** Times $3$:

$$\underbrace{(6f+2)^2}_{\text{left, plus 40}}=\underbrace{9x^2-96x+256}_{\text{right, plus 40}}=(3x-16)^2$$

**Step 2.** Sign: at $x=0$ is $6f+2=-16$, so $6f+2=3x-16$ and $f(x)=\dfrac{x-6}2$.

**Step 3.** Value:

$$f(g(2))=f(\underbrace{13}_{\text{12+4-3}})=\tfrac72$$

**✅ Answer.** (A) $\frac72$

**🔍 Does it make sense?** $4g(-3)=4\cdot18=72$: fits at $x=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the other sign: $f(0)$ would be $\frac73$.
- **Remember:** A given value like $f(0)$ is there to choose a sign.

</details>

---

<a id="jm10"></a>
### JM10 · A rule between three values

`JEE Main 2023 · 11 April, Shift 2` · numerical value · ★★☆

![JM10 A rule between three values](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$A=\{1,2,3,4,5\}$, $B=\{1,2,3,4,5,6\}$. How many functions $f:A\to B$ satisfy $f(1)+f(2)=f(4)-1$?

**What it tests:** Who is bound, who is free?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Three values hang together, two values can do what they want.

**2. What do the words tell me?**

- $f(4)\le6$ → so $f(1)+f(2)\le5$
- $f(3)$, $f(5)$ → free: $6$ ways each

**3. What do I want, and what is equal to what?**

- I want: Number of functions.
- **My strategy:** **Count the pairs $(f(1),f(2))$. Then $f(4)$ is fixed.**

**4. Which concept, and why?**

- and means times: Independent choices are multiplied.

📖 **Not clear yet? Read:** [Lesson 10: One-one, onto, and how many functions](./00-learn.md#10-one-one-onto-and-how-many-functions) · [Lesson 6: A function is a machine](./00-learn.md#6-a-function-is-a-machine)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Count the pairs $(f(1),f(2))$. Then $f(4)$ is fixed.**

**Step 1.** Pairs with sum $2,3,4,5$:

$$1+2+3+4=10$$

**Step 2.** All:

$$\underbrace{10}_{\text{f(1), f(2), f(4)}}\cdot\underbrace{6\cdot6}_{\text{f(3), f(5)}}=360$$

**✅ Answer.** $360$

**🔍 Does it make sense?** Sum $5$: $(1,4),(2,3),(3,2),(4,1)$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the free values $f(3)$ and $f(5)$.
- **Remember:** Separate bound and free first.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Pairs that always give one

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA1 Pairs that always give one](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\dfrac{4^x}{4^x+2}$ on $[0,1]$. Find $f(\frac1{40})+f(\frac2{40})+\cdots+f(\frac{39}{40})-f(\frac12)$.

**What it tests:** Look for a partner.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Nobody adds $39$ fractions by hand. So there must be a pattern. The first and the last belong together: $\frac1{40}$ and $\frac{39}{40}$ add to $1$.

**2. What do the words tell me?**

- $x$ and $1-x$ → try $f(x)+f(1-x)$
- $-f(\frac12)$ → the middle has no partner

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **Test $f(x)+f(1-x)$.**

**4. Which concept, and why?**

- mirror rule: If $f(x)+f(1-x)$ is constant, a long sum becomes a count of pairs.

📖 **Not clear yet? Read:** [Lesson 12: Mirrors, waves and rules with f](./00-learn.md#12-mirrors-waves-and-rules-with-f)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Test $f(x)+f(1-x)$.**

**Step 1.** Partner:

$$f(1-x)=\frac{4}{4+2\cdot4^x}=\underbrace{\frac{2}{2+4^x}}_{\text{4 to the 1-x, times 4 to the x}}\ \Rightarrow\ f(x)+f(1-x)=1$$

**Step 2.** Sum:

$$\underbrace{19}_{\text{pairs}}\cdot1+\underbrace{f(\tfrac12)-f(\tfrac12)}_{\text{the middle cancels}}=19$$

**✅ Answer.** $19$

**🔍 Does it make sense?** $39=19\cdot2+1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $20$ pairs.
- **Remember:** Long sum over $\frac kn$: test $x$ and $1-x$.

</details>

---

<a id="ja2"></a>
### JA2 · Four sets to count

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★☆

![JA2 Four sets to count](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

All numbers are from $\{1,\ldots,10\}$. $S_1$: all $(i,j,k)$. $S_2$: all $(i,j)$ with $1\le i\lt j+2\le10$. $S_3$: all $(i,j,k,l)$ with $i\lt j\lt k\lt l$. $S_4$: all $(i,j,k,l)$ with four different numbers. $n_r$ is the number of elements of $S_r$. Which are true?

- **(A)** $n_1=1000$
- **(B)** $n_2=44$
- **(C)** $n_3=220$
- **(D)** $\frac{n_4}{12}=420$

**What it tests:** Translate each condition.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Four small counting questions. In the third the order is fixed, so only the choice counts. The second needs a careful look at the limits.

**2. What do the words tell me?**

- $i\lt j\lt k\lt l$ → choose four: only one order
- different → order counts
- $j+2\le10$ → $j\le8$, and $i\le j+1$

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **Product, sum over $j$, choose, arrange.**

**4. Which concept, and why?**

- choose: $\binom nk$: pick $k$ out of $n$, the order does not matter.

📖 **Not clear yet? Read:** [Lesson 4: Pairs and relations](./00-learn.md#4-pairs-and-relations) · [Lesson 1: A bag of things](./00-learn.md#1-a-bag-of-things) · [Permutations Combinations, Lesson 3: Choosing: the order falls away](../04-permutations-combinations/00-learn.md#3-choosing-the-order-falls-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Product, sum over $j$, choose, arrange.**

**Step 1.** $n_1=10^3=1000$: (A) **true**.

**Step 2.** $n_2$:

$$\sum_{j=1}^{8}\underbrace{(j+1)}_{\text{i = 1 to j+1}}=2+3+\cdots+9=44$$

(B) **true**.

**Step 3.** $n_3$ and $n_4$:

$$\underbrace{\binom{10}4=210}_{\text{order fixed}}\qquad\frac{n_4}{12}=\frac{\underbrace{10\cdot9\cdot8\cdot7}_{\text{order counts}}}{12}=420$$

(C) **false**, (D) **true**.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** $n_4=24\thinspace n_3$: each choice has $4!$ orders ✓.

**🩺 Postmortem**

- **Where students slip:** In $S_2$: letting $j$ run up to $10$.
- **Remember:** Fixed order: choose. Free order: arrange.

</details>

---

<a id="ja3"></a>
### JA3 · Nine hundred persons

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA3 Nine hundred persons](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Of $900$ persons, $190$ had fever, $220$ cough, $220$ a breathing problem; $330$ fever or cough or both, $350$ cough or breathing problem or both, $340$ fever or breathing problem or both; $30$ had all three. One person is chosen at random. The probability that the person has **at most one** symptom is

**What it tests:** From "or" back to "and".

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The data give unions. We need intersections. Two circles: what is counted twice?

**2. What do the words tell me?**

- or, or both → union
- at most one → none or exactly one
- all three $30$ → sits in each pair

**3. What do I want, and what is equal to what?**

- I want: Share with at most one symptom.
- **My strategy:** **Pairs from the unions. Then count the persons with two or more and take the opposite.**

**4. Which concept, and why?**

- three circles: $|A\cup B\cup C|=\sum|A|-\sum|A\cap B|+|A\cap B\cap C|$
- the opposite: Wanted $=$ everything $-$ unwanted. Often the unwanted is small.

📖 **Not clear yet? Read:** [Lesson 3: Counting without counting twice](./00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Pairs from the unions. Then count the persons with two or more and take the opposite.**

**Step 1.** Pairs:

$$\underbrace{190+220-330=80}_{\text{F and C}}\quad\underbrace{220+220-350=90}_{\text{C and B}}\quad\underbrace{190+220-340=70}_{\text{F and B}}$$

**Step 2.** Two or more:

$$\underbrace{80+90+70}_{\text{the 30 counted three times}}-2\cdot30=180$$

**Step 3.** At most one:

$$\frac{900-180}{900}=0.8$$

**✅ Answer.** $0.80$

**🔍 Does it make sense?** Exactly two: $50+60+40=150$, all three: $30$. Together $180$ ✓.

**🩺 Postmortem**

- **Where students slip:** Subtracting $30$ only once.
- **Remember:** Two or more $=$ sum of pairs $-\thinspace 2\cdot$ triple.

</details>

---

<a id="ja4"></a>
### JA4 · Three islands, four values

`JEE Advanced 2023 · Paper 1` · one or more correct · ★★★

![JA4 Three islands, four values](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$S=(0,1)\cup(1,2)\cup(3,4)$ and $T=\{0,1,2,3\}$. Which are true?

- **(A)** There are infinitely many functions from $S$ to $T$.
- **(B)** There are infinitely many strictly increasing functions from $S$ to $T$.
- **(C)** The number of continuous functions from $S$ to $T$ is at most $120$.
- **(D)** Every continuous function from $S$ to $T$ is differentiable.

**What it tests:** A continuous function cannot jump.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** $S$ is three pieces with gaps between them. On one piece a continuous function into $T$ cannot jump from $0$ to $1$. So it must stand still.

**2. What do the words tell me?**

- $S$ infinite → infinitely many inputs
- strictly increasing → needs infinitely many different outputs
- continuous → constant on each piece

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **What can happen on one island? Then three islands.**

**4. Which concept, and why?**

- counting functions: (outputs) to the power (free places).

📖 **Not clear yet? Read:** [Lesson 10: One-one, onto, and how many functions](./00-learn.md#10-one-one-onto-and-how-many-functions) · [Lesson 6: A function is a machine](./00-learn.md#6-a-function-is-a-machine) · [Continuity Differentiability, Lesson 5: Smooth or corner?](../../../class-12/maths/05-continuity-differentiability/00-learn.md#5-smooth-or-corner)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **What can happen on one island? Then three islands.**

**Step 1.** (A) Infinitely many inputs, each with $4$ choices: **true**. (B) Strictly increasing needs endless new values, $T$ has only four: **false**.

**Step 2.** (C)

$$\underbrace{4}_{\text{values}}^{\underbrace{3}_{\text{islands}}}=64\le120:\ \text{true}$$

**Step 3.** (D) Constant on each piece: slope $0$ everywhere, **true**.

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** The points $1$, $2$, $3$ do not belong to $S$, so nothing breaks there ✓.

**🩺 Postmortem**

- **Where students slip:** (D): looking for trouble at $x=1$. This point is not in the domain.
- **Remember:** Few values and continuous: constant on each piece.

</details>

---

<a id="ja5"></a>
### JA5 · Powers of a small and a large number

`JEE Advanced 2024 · Paper 1` · one or more correct · ★★★

![JA5 Powers of a small and a large number](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$S=\{a+b\sqrt2:a,b\in\mathbb Z\}$, $T_1=\{(-1+\sqrt2)^n:n\in\mathbb N\}$, $T_2=\{(1+\sqrt2)^n:n\in\mathbb N\}$. Which are true?

- **(A)** $\mathbb Z\cup T_1\cup T_2\subset S$
- **(B)** $T_1\cap(0,\frac1{2024})=\phi$
- **(C)** $T_2\cap(2024,\infty)\ne\phi$
- **(D)** For $a,b\in\mathbb Z$: $\cos(\pi(a+b\sqrt2))+i\sin(\pi(a+b\sqrt2))\in\mathbb Z$ if and only if $b=0$.

**What it tests:** Small or large base?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** $-1+\sqrt2=0.414$: its powers shrink to $0$. $1+\sqrt2=2.414$: its powers grow without end. And multiplying numbers of the form $a+b\sqrt2$ never leaves this form.

**2. What do the words tell me?**

- $0.414^n$ → comes as near to $0$ as you like
- $2.414^n$ → passes every number
- $\cos+i\sin\in\mathbb Z$ → the $\sin$ part must be $0$

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **Check: closed under multiplication, small powers, large powers.**

**4. Which concept, and why?**

- $\sin(\pi t)=0$: Only for integers $t$.

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#1-a-bag-of-things) · [Lesson 9: Range: which outputs really come?](./00-learn.md#9-range-which-outputs-really-come)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Check: closed under multiplication, small powers, large powers.**

**Step 1.** (A) An integer is $a+0\sqrt2$. Products: $(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2$. **True**.

**Step 2.** (B)

$$\underbrace{0.414^{9}\approx0.00036}_{\text{below 1/2024}}\lt\tfrac1{2024}\approx0.00049$$

The set is not empty: **false**.

**Step 3.** (C) $2.414^9\approx2786\gt2024$: **true**.

**Step 4.** (D) $\sin(\pi(a+b\sqrt2))=0$ only if $a+b\sqrt2$ is an integer, so $b=0$. Then $\cos=\pm1$: **true**.

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** $0.414\cdot2.414=1$: the two are reciprocals ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that $\frac1{2024}$ is too small to be reached.
- **Remember:** Base below $1$: powers reach every small interval above $0$.

</details>

---

<a id="ja6"></a>
### JA6 · Relations are chosen pairs

`JEE Advanced 2024 · Paper 2` · numerical value · ★★☆

![JA6 Relations are chosen pairs](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$S=\{1,2,3,4,5,6\}$. $X$ is the set of all relations $R$ from $S$ to $S$ with exactly $6$ elements, where $|a-b|\ge2$ for every $(a,b)\in R$. If $n(X)=\binom m6$, find $m$.

**What it tests:** How many pairs are allowed?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** A relation is a bag of pairs. If $m$ pairs are allowed and we take six of them, there are $\binom m6$ bags.

**2. What do the words tell me?**

- $|a-b|\ge2$ → not equal and not neighbours
- $\binom m6$ → $m$ = number of allowed pairs

**3. What do I want, and what is equal to what?**

- I want: $m$.
- **My strategy:** **$36$ fields, minus the forbidden ones.**

**4. Which concept, and why?**

- relation: Any set of pairs $(a,b)$. Counting relations = choosing pairs.
- choose: $\binom nk$: pick $k$ out of $n$, the order does not matter.

📖 **Not clear yet? Read:** [Lesson 4: Pairs and relations](./00-learn.md#4-pairs-and-relations) · [Lesson 3: Counting without counting twice](./00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **$36$ fields, minus the forbidden ones.**

**Step 1.** Fields:

$$m=\underbrace{36}_{\text{all}}-\underbrace{6}_{\text{a = b}}-\underbrace{2\cdot5}_{\text{neighbours}}=20$$

**✅ Answer.** $20$

**🔍 Does it make sense?** Row by row: $4+3+3+3+3+4=20$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting neighbours only in one direction.
- **Remember:** Draw the $6\times6$ table and cross out.

</details>

---

<a id="ja7"></a>
### JA7 · One set is empty

`JEE Advanced 2024 · Paper 2` · numerical value · ★★★

![JA7 One set is empty](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

With $X$ from JA6: $Y$ are the relations in $X$ whose range has exactly one element, $Z$ are the relations in $X$ that are functions from $S$ to $S$. If $n(Y)+n(Z)=k^2$, find $|k|$.

**What it tests:** Read the table by columns and by rows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Range with one element: all six pairs stand in one column. A function: exactly one pair in each row.

**2. What do the words tell me?**

- range has one element → one $b$ for all six pairs
- function → one field in each row

**3. What do I want, and what is equal to what?**

- I want: $|k|$.
- **My strategy:** **Column: are there six allowed fields? Rows: multiply.**

**4. Which concept, and why?**

- function: Each input has exactly one output.

📖 **Not clear yet? Read:** [Lesson 6: A function is a machine](./00-learn.md#6-a-function-is-a-machine) · [Lesson 10: One-one, onto, and how many functions](./00-learn.md#10-one-one-onto-and-how-many-functions) · [Lesson 4: Pairs and relations](./00-learn.md#4-pairs-and-relations)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Column: are there six allowed fields? Rows: multiply.**

**Step 1.** Column: at most $4$ allowed fields, but $6$ are needed: $n(Y)=0$.

**Step 2.** Rows:

$$n(Z)=\underbrace{4}_{\text{a=1}}\cdot\underbrace{3^4}_{\text{a=2 to 5}}\cdot\underbrace{4}_{\text{a=6}}=1296=36^2$$

**✅ Answer.** $36$

**🔍 Does it make sense?** $6$ elements and $6$ rows: this fits a function exactly ✓.

**🩺 Postmortem**

- **Where students slip:** Searching long for $Y$. An empty set is a good answer.
- **Remember:** Function: one per row. One-element range: one column.

</details>

---

<a id="ja8"></a>
### JA8 · Loops and double arrows

`JEE Advanced 2025 · Paper 1` · numerical value · ★★☆

![JA8 Loops and double arrows](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

How many relations on $\{a,b,c,d,e,f\}$ are reflexive and symmetric and have exactly $10$ elements?

**What it tests:** What is forced, what is free?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Reflexive: all six loops must be there. Four elements are left. Symmetric: they come in pairs $(x,y),(y,x)$, so two pairs.

**2. What do the words tell me?**

- reflexive → six loops
- symmetric → both directions
- ten elements → $10-6=4$

**3. What do I want, and what is equal to what?**

- I want: Number of relations.
- **My strategy:** **Loops fixed. Choose two of the possible double arrows.**

**4. Which concept, and why?**

- choose: $\binom nk$: pick $k$ out of $n$, the order does not matter.

📖 **Not clear yet? Read:** [Lesson 5: Sorting into drawers](./00-learn.md#5-sorting-into-drawers) · [Lesson 4: Pairs and relations](./00-learn.md#4-pairs-and-relations)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Loops fixed. Choose two of the possible double arrows.**

**Step 1.** Double arrows possible: $\binom62=15$. Choose:

$$\binom{\underbrace{15}_{\text{places}}}{\underbrace{2}_{\text{needed}}}=\frac{15\cdot14}2=105$$

**✅ Answer.** $105$

**🔍 Does it make sense?** With $9$ elements there would be none: $3$ is odd ✓.

**🩺 Postmortem**

- **Where students slip:** Choosing $4$ of the $30$ single arrows.
- **Remember:** Symmetric: count double arrows.

</details>

---

<a id="ja9"></a>
### JA9 · Forty-two elements in drawers

`JEE Advanced 2026 · Paper 1` · numerical value · ★★★

![JA9 Forty-two elements in drawers](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$S=\{1,2,\ldots,10\}$. How many equivalence relations on $S$ have exactly $42$ elements?

**What it tests:** Equivalence = sorting into drawers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** A drawer with $k$ things gives $k\cdot k$ pairs. So we need drawers with sizes that add to $10$ and squares that add to $42$.

**2. What do the words tell me?**

- equivalence relation → sorting into drawers
- $42$ elements → sum of the squares of the sizes

**3. What do I want, and what is equal to what?**

- I want: Number of sortings.
- **My strategy:** **Sizes: sum $10$, squares $42$. Then count the ways for each.**

**4. Which concept, and why?**

- drawers: Size $k$ gives $k^2$ pairs.

📖 **Not clear yet? Read:** [Lesson 5: Sorting into drawers](./00-learn.md#5-sorting-into-drawers) · [Permutations Combinations, Lesson 10: Different things into groups](../04-permutations-combinations/00-learn.md#10-different-things-into-groups)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Sizes: sum $10$, squares $42$. Then count the ways for each.**

**Step 1.** Largest drawer $6$: rest $4$ things, squares $6$. Largest $5$: rest $5$, squares $17$.

$$\underbrace{36+4+1+1}_{\text{6, 2, 1, 1}}\qquad\underbrace{25+16+1}_{\text{5, 4, 1}}$$

With $4$ or less the squares stay below $42$ (at most $16+16+4=36$).

**Step 2.** Ways:

$$\underbrace{\binom{10}6\binom42=1260}_{\text{6, 2, 1, 1}}+\underbrace{\binom{10}5\binom54=1260}_{\text{5, 4, 1}}=2520$$

**✅ Answer.** $2520$

**🔍 Does it make sense?** The two single drawers are not named, so there is no extra factor $2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Missing one of the two size lists.
- **Remember:** Pairs in an equivalence relation: sum of squares.

</details>

---

<a id="ja10"></a>
### JA10 · When can the machine be corrected?

`JEE Advanced 2026 · Paper 2` · numerical value · ★★★

![JA10 When can the machine be corrected?](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$A=\{1,2,3,4,5\}$, $B=\{1,\ldots,7\}$. $S$ is the set of all $f:A\to B$ with $f(2)\ne2$ and $f(4)\ne4$. $T$ is the set of all $f\in S$ for which there is a function $g:B\to\mathbb N$ with $g(f(x))=2^x$ for all $x\in A$. Find the number of elements of $T$.

**What it tests:** What does the existence of g demand?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $2,4,8,16,32$ are five different values. $g$ only sees $f(x)$. If $f(1)=f(2)$, then $g$ would have to give $2$ and $4$ at the same time. So $f$ must be one-one.

**2. What do the words tell me?**

- there is a $g$ → $f$ is one-one
- $f(2)\ne2$, $f(4)\ne4$ → two forbidden events

**3. What do I want, and what is equal to what?**

- I want: Number of one-one $f$ with two prohibitions.
- **My strategy:** **All one-one, minus forbidden, plus both.**

**4. Which concept, and why?**

- one-one: Different inputs give different outputs.
- inclusion–exclusion: Take away each, give back what was taken twice.

📖 **Not clear yet? Read:** [Lesson 10: One-one, onto, and how many functions](./00-learn.md#10-one-one-onto-and-how-many-functions) · [Lesson 11: One after the other, and back again](./00-learn.md#11-one-after-the-other-and-back-again) · [Permutations Combinations, Lesson 11: Everything in the wrong place](../04-permutations-combinations/00-learn.md#11-everything-in-the-wrong-place)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **All one-one, minus forbidden, plus both.**

**Step 1.** Count:

$$\underbrace{7\cdot6\cdot5\cdot4\cdot3}_{\text{all one-one}}-2\cdot\underbrace{6\cdot5\cdot4\cdot3}_{\text{one fixed}}+\underbrace{5\cdot4\cdot3}_{\text{both fixed}}=2520-720+60=1860$$

**✅ Answer.** $1860$

**🔍 Does it make sense?** The two unused elements of $B$ may go anywhere: $g$ exists ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to count the $g$. Only its existence matters.
- **Remember:** $g\circ f$ one-one means: $f$ is one-one.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2023 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers up to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (sets / relations / functions / domain-range / counting).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
