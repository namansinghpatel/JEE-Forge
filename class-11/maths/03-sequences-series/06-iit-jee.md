# Sequences and Series — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Odd places and even places · [JM2](#jm2) Two rows of numbers meet · [JM3](#jm3) A polygon with growing angles · [JM4](#jm4) Product given, sum free · [JM5](#jm5) The same product from both ends · [JM6](#jm6) Endless, with growing numbers · [JM7](#jm7) A quartic below · [JM8](#jm8) A sum of sums · [JM9](#jm9) A sum that melts into one power · [JM10](#jm10) Two thousand fractions, two stay

**🟥 JEE Advanced** — [JA1](#ja1) Three rows meet · [JA2](#ja2) Least and greatest with logs · [JA3](#ja3) For which start does it work? · [JA4](#ja4) Circles that shrink · [JA5](#ja5) The same circles on the diagonal · [JA6](#ja6) Rectangles with two growing sides · [JA7](#ja7) Differences first · [JA8](#ja8) Harmonic numbers in equations · [JA9](#ja9) Two exponentials in balance · [JA10](#ja10) Numbers full of fives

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
| $n$ terms | $n-1$ steps |
| common terms of two APs | step $=$ lcm, end of the shorter row |
| three terms of a GP with known product | $\frac ar,a,ar$ |
| neighbour factors below | telescope |
| numbers growing, factor constant | $S-rS$ |
| sum fixed, product fixed | AM and GM: all equal |
| product of two APs | quadratic, constant second difference |
| harmonic | reciprocals in AP |

Write down **three terms** and compare neighbours: difference, factor, or something that cancels.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Odd places and even places

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM1 Odd places and even places](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

An A.P. has $2k$ terms. The terms at odd places add to $40$, those at even places to $55$. The last term is $27$ more than the first. Then $k$ is

- **(A)** $8$
- **(B)** $6$
- **(C)** $4$
- **(D)** $5$

**What it tests:** Compare neighbours.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Pair each odd place with the next even place. In each of the $k$ pairs the second is larger by $d$.

**2. What do the words tell me?**

- $55-40$ → $k$ times $d$
- last minus first → $(2k-1)$ steps

**3. What do I want, and what is equal to what?**

- I want: $k$.
- **My strategy:** **Two equations: $kd$ and $(2k-1)d$.**

**4. Which concept, and why?**

- equal steps: $a_n=a+(n-1)d$, $S_n=\frac n2(\text{first}+\text{last})$.

📖 **Not clear yet? Read:** [Lesson 1: Stairs with equal steps](./00-learn.md#1-stairs-with-equal-steps) · [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#2-adding-stairs-gausss-trick)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Two equations: $kd$ and $(2k-1)d$.**

**Step 1.** Pairs:

$$kd=\underbrace{55-40}_{\text{k pairs}}=15$$

**Step 2.** Ends:

$$(2k-1)d=\underbrace{30}_{\text{2kd}}-d=27\ \Rightarrow\ d=3,\ k=5$$

**✅ Answer.** (D) $5$

**🔍 Does it make sense?** $10$ terms with step $3$: last minus first $=27$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $2k$ steps between first and last.
- **Remember:** $n$ terms have $n-1$ steps.

</details>

---

<a id="jm2"></a>
### JM2 · Two rows of numbers meet

`JEE Main 2025 · 4 April, Shift 1` · single correct · ★★☆

![JM2 Two rows of numbers meet](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$A=\{1,6,11,16,\ldots\}$ and $B=\{9,16,23,30,\ldots\}$, each with the first $2025$ terms. Then $n(A\cup B)$ is

- **(A)** $3814$
- **(B)** $4003$
- **(C)** $4027$
- **(D)** $3761$

**What it tests:** Common terms are an AP again.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Steps $5$ and $7$: common numbers come every $35$. The first one is $16$. But watch which row ends first.

**2. What do the words tell me?**

- $A\cup B$ → $2025+2025-$ common
- $2025$ terms → last of $A$: $10121$, last of $B$: $14177$

**3. What do I want, and what is equal to what?**

- I want: Number of elements.
- **My strategy:** **First common term, step lcm, end of the shorter row.**

**4. Which concept, and why?**

- common terms: Start at the first common one, step $=$ lcm of the steps.

📖 **Not clear yet? Read:** [Lesson 1: Stairs with equal steps](./00-learn.md#1-stairs-with-equal-steps) · [Sets Relations Functions, Lesson 3: Counting without counting twice](../01-sets-relations-functions/00-learn.md#3-counting-without-counting-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **First common term, step lcm, end of the shorter row.**

**Step 1.** Common:

$$16+35(m-1)\le\underbrace{10121}_{\text{end of A}}\ \Rightarrow\ m\le289.7\ \Rightarrow\ m=289$$

**Step 2.** Union:

$$4050-\underbrace{289}_{\text{counted twice}}=3761$$

**✅ Answer.** (D) $3761$

**🔍 Does it make sense?** About every seventh element of $A$: $2025/7\approx289$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using the end of $B$.
- **Remember:** Two APs: lcm of the steps, and the smaller end.

</details>

---

<a id="jm3"></a>
### JM3 · A polygon with growing angles

`JEE Main 2025 · 28 January, Shift 2` · numerical value · ★★☆

![JM3 A polygon with growing angles](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The interior angles of a polygon with $n$ sides are in A.P. with common difference $6^\circ$. The largest is $219^\circ$. Find $n$.

**What it tests:** Two ways to add.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The sum of the angles is known from geometry: $(n-2)\cdot180^\circ$. It is also the sum of an AP, written from the largest down.

**2. What do the words tell me?**

- largest angle $219^\circ$ → last term: count downwards
- $n$ sides → sum $(n-2)180^\circ$

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **AP sum = polygon sum.**

**4. Which concept, and why?**

- equal steps: $a_n=a+(n-1)d$, $S_n=\frac n2(\text{first}+\text{last})$.

📖 **Not clear yet? Read:** [Lesson 4: Choose the unknowns cleverly](./00-learn.md#4-choose-the-unknowns-cleverly) · [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#2-adding-stairs-gausss-trick)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **AP sum = polygon sum.**

**Step 1.** Equation:

$$\frac n2\big(\underbrace{438}_{\text{2 times 219}}-6(n-1)\big)=\underbrace{180(n-2)}_{\text{polygon}}$$

**Step 2.** $n^2-14n-120=0$, so $(n-20)(n+6)=0$.

**✅ Answer.** $20$

**🔍 Does it make sense?** Smallest angle: $219-114=105^\circ$, positive ✓.

**🩺 Postmortem**

- **Where students slip:** Using the sum of the outer angles.
- **Remember:** Same sum in two ways: an equation.

</details>

---

<a id="jm4"></a>
### JM4 · Product given, sum free

`JEE Main 2026 · 28 January, Shift 1` · numerical value · ★★☆

![JM4 Product given, sum free](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The product of the first three terms of a G.P. is $27$. The set of all possible values of their sum is $\mathbb R-(a,b)$. Find $a^2+b^2$.

**What it tests:** Put the unknown in the middle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Write the terms as $\frac3r,3,3r$. The sum then depends only on $r+\frac1r$.

**2. What do the words tell me?**

- product $27$ → middle term $3$
- $\mathbb R-(a,b)$ → there is a gap

**3. What do I want, and what is equal to what?**

- I want: The gap.
- **My strategy:** **$r+\frac1r$ is $\ge2$ or $\le-2$.**

**4. Which concept, and why?**

- choose cleverly: $\frac ar,a,ar$: the product is $a^3$.
- $r+\frac1r$: Never between $-2$ and $2$.

📖 **Not clear yet? Read:** [Lesson 4: Choose the unknowns cleverly](./00-learn.md#4-choose-the-unknowns-cleverly) · [Lesson 12: Greatest and least with AM and GM](./00-learn.md#12-greatest-and-least-with-am-and-gm) · [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#5-equal-factors-slow-then-explosive)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$r+\frac1r$ is $\ge2$ or $\le-2$.**

**Step 1.** Sum:

$$S=3\Big(1+\underbrace{r+\tfrac1r}_{\text{at least 2 or at most -2}}\Big)\ \Rightarrow\ S\ge9\ \text{or}\ S\le-3$$

**Step 2.** 

$$a^2+b^2=9+81=90$$

**✅ Answer.** $90$

**🔍 Does it make sense?** $r=1$: $9$. $r=-1$: $-3+3-3=-3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting negative $r$.
- **Remember:** $r+\frac1r$: gap from $-2$ to $2$.

</details>

---

<a id="jm5"></a>
### JM5 · The same product from both ends

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★☆☆

![JM5 The same product from both ends](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$a_1,a_2,\ldots$ is an increasing G.P. of positive terms with $a_1a_5=28$ and $a_2+a_4=29$. Then $a_6$ is

- **(A)** $812$
- **(B)** $784$
- **(C)** $628$
- **(D)** $526$

**What it tests:** Sum and product of the same two.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** In a GP $a_1a_5=a_2a_4$. So of $a_2$ and $a_4$ you know the sum and the product: a quadratic you can guess.

**2. What do the words tell me?**

- increasing → $a_2\lt a_4$
- $a_6$ → two steps after $a_4$

**3. What do I want, and what is equal to what?**

- I want: $a_6$.
- **My strategy:** **$a_2$ and $a_4$ from sum $29$ and product $28$.**

**4. Which concept, and why?**

- mirror in a GP: $a_1a_5=a_2a_4=a_3^2$.

📖 **Not clear yet? Read:** [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#5-equal-factors-slow-then-explosive)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$a_2$ and $a_4$ from sum $29$ and product $28$.**

**Step 1.** Pair:

$$\underbrace{a_2=1}_{\text{smaller}},\quad\underbrace{a_4=28}_{\text{larger}}\ \Rightarrow\ r^2=28$$

**Step 2.** 

$$a_6=a_4r^2=28\cdot28=784$$

**✅ Answer.** (B) $784$

**🔍 Does it make sense?** $a_1=\frac1{\sqrt{28}}$, $a_5=28\sqrt{28}$: product $28$ ✓.

**🩺 Postmortem**

- **Where students slip:** Searching $r=\sqrt{28}$ and all other terms.
- **Remember:** Same sum of places, same product.

</details>

---

<a id="jm6"></a>
### JM6 · Endless, with growing numbers

`JEE Main 2025 · 24 January, Shift 2` · single correct · ★★☆

![JM6 Endless, with growing numbers](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$7=5+\frac17(5+\alpha)+\frac1{7^2}(5+2\alpha)+\frac1{7^3}(5+3\alpha)+\cdots$. The value of $\alpha$ is

- **(A)** $\frac17$
- **(B)** $1$
- **(C)** $\frac67$
- **(D)** $6$

**What it tests:** Split into two rows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Each term has a part with $5$ and a part with $\alpha$. The first row is a GP, the second is AP times GP.

**2. What do the words tell me?**

- endless sum, factor $\frac17$ → subtract $\frac17$ of the whole

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **Whole sum minus one seventh of it: the AP disappears.**

**4. Which concept, and why?**

- AP times GP: $S-rS$ leaves a pure GP.
- equal factors: $a_n=ar^{n-1}$, $S_n=a\frac{r^n-1}{r-1}$, endless: $\frac a{1-r}$ for $|r|\lt1$.

📖 **Not clear yet? Read:** [Lesson 11: AP times GP](./00-learn.md#11-ap-times-gp) · [Lesson 6: Infinitely many, and still finite](./00-learn.md#6-infinitely-many-and-still-finite)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Whole sum minus one seventh of it: the AP disappears.**

**Step 1.** Subtract:

$$\underbrace{7-1}_{\text{S minus S/7}}=5+\underbrace{\alpha\Big(\tfrac17+\tfrac1{7^2}+\cdots\Big)}_{\text{a GP: 1/6}}\ \Rightarrow\ 6=5+\tfrac\alpha6$$

**Step 2.** $\alpha=6$

**✅ Answer.** (D) $6$

**🔍 Does it make sense?** $\frac{1/7}{1-1/7}=\frac16$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $S-\frac S7=7-7$: the left side is $7$, so one seventh is $1$.
- **Remember:** AP times GP: $S-rS$.

</details>

---

<a id="jm7"></a>
### JM7 · A quartic below

`JEE Main 2026 · 28 January, Shift 2` · numerical value · ★★★

![JM7 A quartic below](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$\sum_{r=1}^{25}\dfrac r{r^4+r^2+1}=\dfrac pq$ with $\gcd(p,q)=1$. Find $p+q$.

**What it tests:** Factor, then split.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** $r^4+r^2+1$ can be factored: add and subtract $r^2$. The two factors differ by $2r$, and above stands $r$. This smells like a telescope.

**2. What do the words tell me?**

- $r^4+r^2+1$ → $(r^2+1)^2-r^2$
- sum of fractions → write as a difference

**3. What do I want, and what is equal to what?**

- I want: $p+q$.
- **My strategy:** **$\frac12\big(\frac1{r^2-r+1}-\frac1{r^2+r+1}\big)$.**

**4. Which concept, and why?**

- telescope: Write each term as a difference. Then nearly everything cancels.

📖 **Not clear yet? Read:** [Lesson 9: The telescope](./00-learn.md#9-the-telescope)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **$\frac12\big(\frac1{r^2-r+1}-\frac1{r^2+r+1}\big)$.**

**Step 1.** Difference:

$$\underbrace{(r^2+r+1)-(r^2-r+1)}_{\text{= 2r}}\ \Rightarrow\ \text{each term}=\tfrac12\Big(\tfrac1{r^2-r+1}-\tfrac1{r^2+r+1}\Big)$$

**Step 2.** Ends:

$$\tfrac12\Big(\underbrace{1}_{\text{r = 1}}-\underbrace{\tfrac1{651}}_{\text{r = 25}}\Big)=\tfrac{325}{651}\ \Rightarrow\ p+q=976$$

**✅ Answer.** $976$

**🔍 Does it make sense?** $r^2+r+1$ for $r$ is $r^2-r+1$ for $r+1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the $\frac12$.
- **Remember:** $r^4+r^2+1=(r^2-r+1)(r^2+r+1)$.

</details>

---

<a id="jm8"></a>
### JM8 · A sum of sums

`JEE Main 2026 · 24 January, Shift 2` · single correct · ★★★

![JM8 A sum of sums](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$\big(\frac13+\frac47\big)+\big(\frac1{3^2}+\frac13\cdot\frac47+\frac{4^2}{7^2}\big)+\big(\frac1{3^3}+\frac1{3^2}\cdot\frac47+\frac13\cdot\frac{4^2}{7^2}+\frac{4^3}{7^3}\big)+\cdots$ equals

- **(A)** $\frac74$
- **(B)** $\frac43$
- **(C)** $\frac65$
- **(D)** $\frac52$

**What it tests:** All products of powers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** With $a=\frac13$, $b=\frac47$: the brackets contain every product $a^ib^j$ once, sorted by $i+j$. All together this is one product of two endless sums.

**2. What do the words tell me?**

- bracket $n$ → all $a^ib^j$ with $i+j=n$
- starts with $a+b$ → the term $1$ is missing

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **$(1+a+a^2+\cdots)(1+b+b^2+\cdots)-1$.**

**4. Which concept, and why?**

- equal factors: $a_n=ar^{n-1}$, $S_n=a\frac{r^n-1}{r-1}$, endless: $\frac a{1-r}$ for $|r|\lt1$.

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#6-infinitely-many-and-still-finite)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$(1+a+a^2+\cdots)(1+b+b^2+\cdots)-1$.**

**Step 1.** Product:

$$\underbrace{\frac1{1-\frac13}}_{\text{= 3/2}}\cdot\underbrace{\frac1{1-\frac47}}_{\text{= 7/3}}-\underbrace{1}_{\text{missing first term}}=\frac72-1=\frac52$$

**✅ Answer.** (D) $\frac52$

**🔍 Does it make sense?** First brackets: $0.905+0.628+0.396+\cdots$, plausible ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to subtract the $1$: $\frac72$.
- **Remember:** All $a^ib^j$: product of two GPs.

</details>

---

<a id="jm9"></a>
### JM9 · A sum that melts into one power

`JEE Main 2026 · 28 January, Shift 2` · single correct · ★★★

![JM9 A sum that melts into one power](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$\dfrac6{3^{26}}+\dfrac{10\cdot1}{3^{25}}+\dfrac{10\cdot2}{3^{24}}+\dfrac{10\cdot2^2}{3^{23}}+\cdots+\dfrac{10\cdot2^{24}}3$ is equal to

- **(A)** $2^{26}$
- **(B)** $3^{25}$
- **(C)** $3^{26}$
- **(D)** $2^{25}$

**What it tests:** Find the factor between neighbours.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** From the second term on: above times $2$, below divided by $3$. So the factor is $6$. The first term stands apart and will repair the end.

**2. What do the words tell me?**

- factor $2$ above, $3$ below → GP with $r=6$
- from $2^0$ to $2^{24}$ → $25$ terms

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **GP with $25$ terms, then add the first term.**

**4. Which concept, and why?**

- equal factors: $a_n=ar^{n-1}$, $S_n=a\frac{r^n-1}{r-1}$, endless: $\frac a{1-r}$ for $|r|\lt1$.

📖 **Not clear yet? Read:** [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#5-equal-factors-slow-then-explosive)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **GP with $25$ terms, then add the first term.**

**Step 1.** GP:

$$\frac{10}{3^{25}}\cdot\underbrace{\frac{6^{25}-1}5}_{\text{25 terms, factor 6}}=2\cdot2^{25}-\frac2{3^{25}}$$

**Step 2.** First term:

$$\frac6{3^{26}}=\underbrace{\frac2{3^{25}}}_{\text{cancels}}\ \Rightarrow\ 2^{26}$$

**✅ Answer.** (A) $2^{26}$

**🔍 Does it make sense?** The last term alone is $\frac{10}3\cdot2^{24}\approx3.3\cdot2^{24}$, the sum is $4\cdot2^{24}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $24$ terms.
- **Remember:** Strange extra term: it repairs the formula at the end.

</details>

---

<a id="jm10"></a>
### JM10 · Two thousand fractions, two stay

`JEE Main 2025 · 28 January, Shift 2` · single correct · ★★☆

![JM10 Two thousand fractions, two stay](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$4a_n=n^2+5n+6$ and $S_n=\sum_{k=1}^n\frac1{a_k}$. Then $507\thinspace S_{2025}$ is

- **(A)** $540$
- **(B)** $675$
- **(C)** $1350$
- **(D)** $135$

**What it tests:** Factor and split.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** $n^2+5n+6=(n+2)(n+3)$: neighbours. Then the fraction is a difference.

**2. What do the words tell me?**

- neighbour factors → $\frac1{(k+2)(k+3)}=\frac1{k+2}-\frac1{k+3}$
- $507$ → $2028=4\cdot507$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Telescope: first and last stay.**

**4. Which concept, and why?**

- telescope: Write each term as a difference. Then nearly everything cancels.

📖 **Not clear yet? Read:** [Lesson 9: The telescope](./00-learn.md#9-the-telescope)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Telescope: first and last stay.**

**Step 1.** Sum:

$$S_{2025}=4\Big(\underbrace{\tfrac13}_{\text{first}}-\underbrace{\tfrac1{2028}}_{\text{last}}\Big)$$

**Step 2.** Times $507$:

$$2028\Big(\tfrac13-\tfrac1{2028}\Big)=676-1=675$$

**✅ Answer.** (B) $675$

**🔍 Does it make sense?** For an endless sum: $676$ ✓.

**🩺 Postmortem**

- **Where students slip:** Last term with $2027$ or $2026$: put $k=2025$ into $k+3$.
- **Remember:** Neighbour factors below: telescope.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Three rows meet

`JEE Advanced 2019 · Paper 1` · numerical value · ★★☆

![JA1 Three rows meet](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$AP(a;d)$ is the set of all terms of an endless A.P. with first term $a$ and difference $d\gt0$. If $AP(1;3)\cap AP(2;5)\cap AP(3;7)=AP(a;d)$, find $a+d$.

**What it tests:** Remainders.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** A common number leaves the rest $1$ after dividing by $3$, rest $2$ after $5$, rest $3$ after $7$. Walk in the largest steps.

**2. What do the words tell me?**

- intersection → all three conditions
- new step → lcm of $3,5,7$

**3. What do I want, and what is equal to what?**

- I want: $a+d$.
- **My strategy:** **Step $105$. Find the first common number by trying.**

**4. Which concept, and why?**

- try in steps of the largest: $3,10,17,24,\ldots$: check rest $2$ for $5$, then rest $1$ for $3$.

📖 **Not clear yet? Read:** [Lesson 1: Stairs with equal steps](./00-learn.md#1-stairs-with-equal-steps)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Step $105$. Find the first common number by trying.**

**Step 1.** Rest $2$ for $5$: $17$, then every $35$:

$$17,\ \underbrace{52}_{\text{52 = 17 times 3 + 1}}\ \Rightarrow\ a=52$$

**Step 2.** 

$$a+d=\underbrace{52}_{\text{first}}+\underbrace{105}_{\text{3 times 5 times 7}}=157$$

**✅ Answer.** $157$

**🔍 Does it make sense?** $52=1+17\cdot3=2+10\cdot5=3+7\cdot7$ ✓.

**🩺 Postmortem**

- **Where students slip:** Trying one by one from $1$.
- **Remember:** Several remainders: walk with the largest step.

</details>

---

<a id="ja2"></a>
### JA2 · Least and greatest with logs

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA2 Least and greatest with logs](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$m$ is the minimum of $\log_3(3^{y_1}+3^{y_2}+3^{y_3})$ for real $y_i$ with $y_1+y_2+y_3=9$. $M$ is the maximum of $\log_3x_1+\log_3x_2+\log_3x_3$ for positive $x_i$ with $x_1+x_2+x_3=9$. Find $\log_2(m^3)+\log_3(M^2)$.

**What it tests:** Sum fixed or product fixed?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** In the first part the product $3^{y_1}3^{y_2}3^{y_3}=3^9$ is fixed, so the sum has a minimum. In the second the sum is fixed, so the product has a maximum.

**2. What do the words tell me?**

- minimum of a sum → product fixed
- maximum of a product → sum fixed

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **AM and GM, twice. All equal in both cases.**

**4. Which concept, and why?**

- AM and GM: For positive numbers: mean $\ge$ root of the product. Equal only if all are equal.

📖 **Not clear yet? Read:** [Lesson 12: Greatest and least with AM and GM](./00-learn.md#12-greatest-and-least-with-am-and-gm)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **AM and GM, twice. All equal in both cases.**

**Step 1.** Least:

$$3\cdot\underbrace{\sqrt[3]{3^9}}_{\text{= 27}}=81\ \Rightarrow\ m=4$$

**Step 2.** Greatest:

$$x_1x_2x_3\le\underbrace{3^3}_{\text{mean 3, cubed}}\ \Rightarrow\ M=3$$

**Step 3.** Value:

$$\log_264+\log_39=6+2=8$$

**✅ Answer.** $8$

**🔍 Does it make sense?** Both times all three are equal: $y=3$ and $x=3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $m=81$: the $\log_3$ is still outside.
- **Remember:** Product fixed: least sum. Sum fixed: greatest product.

</details>

---

<a id="ja3"></a>
### JA3 · For which start does it work?

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA3 For which start does it work?](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$a_1,a_2,\ldots$ are positive integers in A.P. with difference $2$, $b_1,b_2,\ldots$ positive integers in G.P. with ratio $2$, and $a_1=b_1=c$. For how many $c$ is $2(a_1+\cdots+a_n)=b_1+\cdots+b_n$ for some positive integer $n$?

**What it tests:** Solve for c, then test few n.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Write both sums and solve for $c$. The powers of $2$ grow fast. So only small $n$ can give a value of at least $1$.

**2. What do the words tell me?**

- positive integer $c$ → the fraction must be an integer $\ge1$
- for some $n$ → test $n=1,2,3,\ldots$

**3. What do I want, and what is equal to what?**

- I want: Number of values of $c$.
- **My strategy:** **$c$ as a fraction in $n$. Exponential beats square.**

**4. Which concept, and why?**

- equal steps: $a_n=a+(n-1)d$, $S_n=\frac n2(\text{first}+\text{last})$.
- equal factors: $a_n=ar^{n-1}$, $S_n=a\frac{r^n-1}{r-1}$, endless: $\frac a{1-r}$ for $|r|\lt1$.

📖 **Not clear yet? Read:** [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#2-adding-stairs-gausss-trick) · [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#5-equal-factors-slow-then-explosive)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **$c$ as a fraction in $n$. Exponential beats square.**

**Step 1.** Sums:

$$\underbrace{2n(c+n-1)}_{\text{twice the AP}}=\underbrace{c(2^n-1)}_{\text{GP}}\ \Rightarrow\ c=\frac{2n(n-1)}{2^n-1-2n}$$

**Step 2.** Test:

$$\underbrace{0}_{\text{n=1}}\quad\underbrace{-4}_{\text{n=2}}\quad\underbrace{12}_{\text{n=3}}\quad\underbrace{\tfrac{24}7}_{\text{n=4}}\quad\underbrace{\tfrac{40}{21}}_{\text{n=5}}\quad\underbrace{\tfrac{60}{51}}_{\text{n=6}}$$

**Step 3.** From $n=7$ on the fraction is below $1$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $c=12$, $n=3$: $2(12+14+16)=84=12+24+48$ ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping the test without a reason: show that it falls below $1$.
- **Remember:** $2^n$ against $n^2$: only few $n$ to test.

</details>

---

<a id="ja4"></a>
### JA4 · Circles that shrink

`JEE Advanced 2021 · Paper 2` · single correct · ★★★

![JA4 Circles that shrink](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$a_n=\frac1{2^{n-1}}$, $S_0=0$ and $S_n$ is the sum of the first $n$ terms. $C_n$ is the circle with centre $(S_{n-1},0)$ and radius $a_n$. $M$ is the region $x^2+y^2\le r^2$ with $r=\frac{1025}{513}$. $k$ is the number of circles $C_n$ inside $M$, $l$ the greatest number of circles among these $k$ of which no two intersect. Then

- **(A)** $k+2l=22$
- **(B)** $2k+l=26$
- **(C)** $2k+3l=34$
- **(D)** $3k+2l=40$

**What it tests:** Where is the right end of each circle?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Centre $S_{n-1}$ plus radius $a_n$ gives $S_n$: the right end. It comes closer and closer to $2$. And $r$ is a little less than $2$.

**2. What do the words tell me?**

- inside $M$ → right end $S_n\lt r$
- do not intersect → neighbours overlap: take every second

**3. What do I want, and what is equal to what?**

- I want: $k$ and $l$.
- **My strategy:** **$S_n=2-\frac1{2^{n-1}}$ against $r=2-\frac1{513}$.**

**4. Which concept, and why?**

- equal factors: $a_n=ar^{n-1}$, $S_n=a\frac{r^n-1}{r-1}$, endless: $\frac a{1-r}$ for $|r|\lt1$.

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#6-infinitely-many-and-still-finite) · [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#5-equal-factors-slow-then-explosive) · [Conic Sections, Lesson 4: Two circles](../07-conic-sections/00-learn.md#4-two-circles)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **$S_n=2-\frac1{2^{n-1}}$ against $r=2-\frac1{513}$.**

**Step 1.** Inside:

$$\frac1{2^{n-1}}\gt\underbrace{\frac1{513}}_{\text{2 minus r}}\ \Rightarrow\ 2^{n-1}\lt513\ \Rightarrow\ n-1\le9\ \Rightarrow\ k=10$$

**Step 2.** $C_n$ reaches from $S_{n-1}-a_n$ to $S_n$. $C_{n+1}$ starts inside $C_n$, $C_{n+2}$ starts at $S_{n+1}-a_{n+2}=S_n+a_{n+2}$, outside. So $l=5$.

**Step 3.** 

$$3k+2l=30+10=40$$

**✅ Answer.** (D) $3k+2l=40$

**🔍 Does it make sense?** $2^9=512\lt513$: just inside, on purpose ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $n-1=10$.
- **Remember:** Endless GP: the missing piece to the limit is the last term.

</details>

---

<a id="ja5"></a>
### JA5 · The same circles on the diagonal

`JEE Advanced 2021 · Paper 2` · single correct · ★★★

![JA5 The same circles on the diagonal](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

With $a_n$ and $S_n$ from JA4, $D_n$ is the circle with centre $(S_{n-1},S_{n-1})$ and radius $a_n$. $M$ is the region $x^2+y^2\le r^2$ with $r=\dfrac{(2^{199}-1)\sqrt2}{2^{198}}$. How many of the circles $D_n$ are inside $M$?

- **(A)** $198$
- **(B)** $199$
- **(C)** $200$
- **(D)** $201$

**What it tests:** Farthest point of the circle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The centre has the distance $\sqrt2\thinspace S_{n-1}$ from the origin. The farthest point is one radius more.

**2. What do the words tell me?**

- inside $M$ → centre distance + radius $\le r$
- $r$ → $=\sqrt2\thinspace (2-\frac1{2^{198}})$

**3. What do I want, and what is equal to what?**

- I want: Number of circles.
- **My strategy:** **Compare both sides after subtracting $2\sqrt2$.**

**4. Which concept, and why?**

- equal factors: $a_n=ar^{n-1}$, $S_n=a\frac{r^n-1}{r-1}$, endless: $\frac a{1-r}$ for $|r|\lt1$.

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#6-infinitely-many-and-still-finite)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Compare both sides after subtracting $2\sqrt2$.**

**Step 1.** Condition:

$$\underbrace{\sqrt2\Big(2-\frac2{2^{n-1}}\Big)}_{\text{centre}}+\underbrace{\frac1{2^{n-1}}}_{\text{radius}}\le\sqrt2\Big(2-\frac1{2^{198}}\Big)$$

**Step 2.** Sort:

$$\frac{2\sqrt2-1}{2^{n-1}}\ge\frac{\sqrt2}{2^{198}}\ \Rightarrow\ 2^{n-1}\le\Big(2-\frac1{\sqrt2}\Big)2^{198}=1.29\cdot2^{198}$$

**Step 3.** $n-1\le198$, so $n\le199$.

**✅ Answer.** (B) $199$

**🔍 Does it make sense?** $1.29$ lies between $1$ and $2$: no further power of $2$ fits ✓.

**🩺 Postmortem**

- **Where students slip:** Treating it like JA4: here centre and radius are not on one axis.
- **Remember:** Large exponents: collect everything as (number) $\cdot2^{198}$.

</details>

---

<a id="ja6"></a>
### JA6 · Rectangles with two growing sides

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA6 Rectangles with two growing sides](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$l_1,\ldots,l_{100}$ are in A.P. with difference $d_1$, $w_1,\ldots,w_{100}$ in A.P. with difference $d_2$, and $d_1d_2=10$. $A_i=l_iw_i$. If $A_{51}-A_{50}=1000$, find $A_{100}-A_{90}$.

**What it tests:** The product of two APs is a quadratic.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** $A_i$ is a quadratic in $i$. Its steps $A_{i+1}-A_i$ are again in AP, with the constant step $2d_1d_2$.

**2. What do the words tell me?**

- product of two APs → quadratic: second differences constant
- $A_{100}-A_{90}$ → ten steps

**3. What do I want, and what is equal to what?**

- I want: $A_{100}-A_{90}$.
- **My strategy:** **Steps $s_i=A_{i+1}-A_i$: AP with difference $20$. Add ten of them.**

**4. Which concept, and why?**

- second difference: $A_i=pi^2+\cdots$: the steps grow by $2p$. Here $p=d_1d_2=10$.

📖 **Not clear yet? Read:** [Lesson 10: Look at the differences](./00-learn.md#10-look-at-the-differences) · [Lesson 2: Adding stairs: Gauss's trick](./00-learn.md#2-adding-stairs-gausss-trick)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Steps $s_i=A_{i+1}-A_i$: AP with difference $20$. Add ten of them.**

**Step 1.** Steps:

$$s_i=\underbrace{1000}_{\text{step 50}}+20(i-50)$$

**Step 2.** Ten steps, $i=90$ to $99$:

$$\underbrace{\tfrac{10}2}_{\text{ten terms}}(\underbrace{1800}_{\text{i = 90}}+\underbrace{1980}_{\text{i = 99}})=18900$$

**✅ Answer.** $18900$

**🔍 Does it make sense?** $l_1$, $w_1$, $d_1$, $d_2$ stay unknown and are not needed ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to find $l_1$ and $w_1$.
- **Remember:** Look at the differences of the differences.

</details>

---

<a id="ja7"></a>
### JA7 · Differences first

`JEE Advanced 2022 · Paper 1` · one or more correct · ★★☆

![JA7 Differences first](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$a_1,a_2,\ldots$ is an A.P. with $a_1=7$ and difference $8$. $T_1=3$ and $T_{n+1}-T_n=a_n$. Which are true?

- **(A)** $T_{20}=1604$
- **(B)** $\sum_{k=1}^{20}T_k=10510$
- **(C)** $T_{30}=3454$
- **(D)** $\sum_{k=1}^{30}T_k=35610$

**What it tests:** From steps to the term.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** $T$ grows by the terms of an AP. So $T_n$ is the start plus $n-1$ steps: a quadratic.

**2. What do the words tell me?**

- $T_{n+1}-T_n$ → add up the steps
- $\sum T_k$ → sums of squares and numbers

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **$T_n=3+\sum_{k=1}^{n-1}(8k-1)$.**

**4. Which concept, and why?**

- sum of squares: $\sum k^2=\frac{n(n+1)(2n+1)}6$: $2870$ for $20$, $9455$ for $30$.

📖 **Not clear yet? Read:** [Lesson 10: Look at the differences](./00-learn.md#10-look-at-the-differences) · [Lesson 8: Sums of squares and cubes](./00-learn.md#8-sums-of-squares-and-cubes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **$T_n=3+\sum_{k=1}^{n-1}(8k-1)$.**

**Step 1.** Term:

$$T_n=3+\underbrace{4n(n-1)}_{\text{8 times the numbers}}-\underbrace{(n-1)}_{\text{the ones}}=4n^2-5n+4$$

**Step 2.** Terms: $T_{20}=1504$, $T_{30}=3454$. (A) **false**, (C) **true**.

**Step 3.** Sums:

$$\underbrace{4\cdot2870-5\cdot210+80=10510}_{\text{20 terms: (B) true}}\quad\underbrace{4\cdot9455-5\cdot465+120=35615}_{\text{30 terms: (D) false}}$$

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** $T_1=3$, $T_2=10$: difference $7$ ✓.

**🩺 Postmortem**

- **Where students slip:** (D) says $35610$: only $5$ away. Calculate to the end.
- **Remember:** Steps in AP: the term is a quadratic.

</details>

---

<a id="ja8"></a>
### JA8 · Harmonic numbers in equations

`JEE Advanced 2022 · Paper 1` · matching list · ★★★

![JA8 Harmonic numbers in equations](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$p,q,r$ are the terms number $10$, $100$ and $1000$ of a harmonic progression. System: $x+y+z=1$, $10x+100y+1000z=0$, $qrx+pry+pqz=0$. I $\frac qr=10$; II $\frac pr\ne100$; III $\frac pq\ne10$; IV $\frac pq=10$. The system has: P $x=0,y=\frac{10}9,z=-\frac19$ as a solution; Q $x=\frac{10}9,y=-\frac19,z=0$ as a solution; R infinitely many solutions; S no solution; T at least one solution.

- **(A)** I-T, II-R, III-S, IV-T
- **(B)** I-Q, II-S, III-S, IV-R
- **(C)** I-Q, II-R, III-P, IV-R
- **(D)** I-T, II-S, III-P, IV-T

**What it tests:** Turn everything upside down.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Harmonic means: the reciprocals are in AP. Divide the third equation by $pqr$: then reciprocals appear, and the third equation is a mix of the first two.

**2. What do the words tell me?**

- harmonic progression → $\frac1p=A+9D$, $\frac1q=A+99D$, $\frac1r=A+999D$
- $\div\thinspace pqr$ → $\frac xp+\frac yq+\frac zr=0$

**3. What do I want, and what is equal to what?**

- I want: When is the third equation consistent?
- **My strategy:** **Insert the AP. Use equations one and two.**

**4. Which concept, and why?**

- three equations: If the third follows from the others: infinitely many. If it contradicts: none.

📖 **Not clear yet? Read:** [Lesson 7: Three kinds of "middle"](./00-learn.md#7-three-kinds-of-middle) · [Lesson 1: Stairs with equal steps](./00-learn.md#1-stairs-with-equal-steps) · [Determinants, Lesson 8: Adjoint of the adjoint](../../../class-12/maths/04-determinants/00-learn.md#8-adjoint-of-the-adjoint)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Insert the AP. Use equations one and two.**

**Step 1.** Third equation:

$$A\underbrace{(x+y+z)}_{\text{= 1}}+D\underbrace{(9x+99y+999z)}_{\text{0 - 1}}=A-D=0$$

**Step 2.** If $A=D$: $\frac1p,\frac1q,\frac1r=10D,100D,1000D$. Then $\frac pq=10$, $\frac qr=10$, $\frac pr=100$: infinitely many solutions.

**Step 3.** If $A\ne D$: no solution. So II and III: S. I and IV: R, and also P, Q, T are true.

**✅ Answer.** (B) I-Q, II-S, III-S, IV-R

**🔍 Does it make sense?** Q: $\frac{10}9-\frac19=1$ and $\frac{100}9-\frac{100}9=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Looking for one right letter in I: several are true. Take the option without a wrong pair.
- **Remember:** Harmonic: work with reciprocals.

</details>

---

<a id="ja9"></a>
### JA9 · Two exponentials in balance

`JEE Advanced 2022 · Paper 2` · one or more correct · ★★★

![JA9 Two exponentials in balance](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$\alpha=\sum_{k=1}^\infty\sin^{2k}\big(\frac\pi6\big)$ and $g(x)=2^{\alpha x}+2^{\alpha(1-x)}$ on $[0,1]$. Which are true?

- **(A)** The minimum of $g$ is $2^{7/6}$.
- **(B)** The maximum of $g$ is $1+2^{1/3}$.
- **(C)** $g$ has its maximum at more than one point.
- **(D)** $g$ has its minimum at more than one point.

**What it tests:** First the number, then the symmetry.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** $\sin^2\frac\pi6=\frac14$: a simple endless GP. In $g$ the two terms have a constant product. So the sum is least when they are equal, and greatest at the ends.

**2. What do the words tell me?**

- $\sum(\frac14)^k$ → $\alpha=\frac13$
- constant product → AM and GM

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **$\alpha$, then minimum in the middle, maximum at the ends.**

**4. Which concept, and why?**

- equal factors: $a_n=ar^{n-1}$, $S_n=a\frac{r^n-1}{r-1}$, endless: $\frac a{1-r}$ for $|r|\lt1$.
- AM and GM: For positive numbers: mean $\ge$ root of the product. Equal only if all are equal.

📖 **Not clear yet? Read:** [Lesson 6: Infinitely many, and still finite](./00-learn.md#6-infinitely-many-and-still-finite) · [Lesson 12: Greatest and least with AM and GM](./00-learn.md#12-greatest-and-least-with-am-and-gm)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **$\alpha$, then minimum in the middle, maximum at the ends.**

**Step 1.** Number:

$$\alpha=\frac{1/4}{1-1/4}=\frac13$$

**Step 2.** Least:

$$g\ge2\sqrt{\underbrace{2^{x/3}\cdot2^{(1-x)/3}}_{\text{= 2 to the 1/3}}}=2\cdot2^{1/6}=2^{7/6}$$

only at $x=\frac12$. (A) **true**, (D) **false**.

**Step 3.** Greatest:

$$g(0)=g(1)=\underbrace{1+2^{1/3}}_{\text{at both ends}}$$

(B) and (C) **true**.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $2^{7/6}=2.245$, $1+2^{1/3}=2.260$ ✓.

**🩺 Postmortem**

- **Where students slip:** (C): the maximum at $x=0$ **and** $x=1$ are two points.
- **Remember:** Constant product: least when equal, greatest at the ends.

</details>

---

<a id="ja10"></a>
### JA10 · Numbers full of fives

`JEE Advanced 2023 · Paper 1` · numerical value · ★★★

![JA10 Numbers full of fives](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$7\overbrace{5\cdots5}^{r}7$ is the number with first and last digit $7$ and $r$ digits $5$ between. $S=77+757+7557+\cdots+7\overbrace{5\cdots5}^{98}7$. If $S=\dfrac{7\overbrace{5\cdots5}^{99}7+m}n$ with natural $m,n\lt3000$, find $m+n$.

**What it tests:** How does one come from the one before?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Ten times one number is nearly the next: $10\cdot77=770$, next $757$. $10\cdot757=7570$, next $7557$. The difference is always $13$.

**2. What do the words tell me?**

- sum of such numbers → use the rule from one to the next
- $X_{99}$ → the number with $99$ fives appears in the answer

**3. What do I want, and what is equal to what?**

- I want: $m+n$.
- **My strategy:** **$10X_r=X_{r+1}+13$. Add for $r=0$ to $98$.**

**4. Which concept, and why?**

- multiply and shift: $10S$ and $S$ have nearly the same terms.

📖 **Not clear yet? Read:** [Lesson 5: Equal factors: slow, then explosive](./00-learn.md#5-equal-factors-slow-then-explosive) · [Lesson 10: Look at the differences](./00-learn.md#10-look-at-the-differences)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$10X_r=X_{r+1}+13$. Add for $r=0$ to $98$.**

**Step 1.** Add:

$$10S=\underbrace{S-77+X_{99}}_{\text{the sum shifted by one}}+\underbrace{99\cdot13}_{\text{99 terms}}$$

**Step 2.** Solve:

$$9S=X_{99}+1287-77=X_{99}+1210\ \Rightarrow\ m=1210,\ n=9$$

**✅ Answer.** $1219$

**🔍 Does it make sense?** Small test with $77+757=834$: $9\cdot834=7506$ and $7557+26-77=7506$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $98$ terms: $r=0$ to $98$ are $99$.
- **Remember:** Long digits: find the rule to the next number.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2019 to 2023. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The question of 2019 is not in our paper folder and is retold from a well-known version. The Advanced papers used here were printed without answers, so these answers are our own work.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (AP / GP / means / special-sums / AGP / telescoping).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
