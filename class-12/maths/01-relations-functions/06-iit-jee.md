# Relations and Functions — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Loops and two-way streets · [JM2](#jm2) Repair a relation · [JM3](#jm3) Short cuts through one · [JM4](#jm4) Three relations with a one-way street · [JM5](#jm5) One-one with three wishes · [JM6](#jm6) Many-one, and one is hit · [JM7](#jm7) Machine after machine · [JM8](#jm8) Four signs · [JM9](#jm9) Partners add up to one · [JM10](#jm10) Use the equation twice

**🟥 JEE Advanced** — [JA1](#ja1) A sine in a sine in a sine · [JA2](#ja2) Five into seven, seven onto five · [JA3](#ja3) Bend it like x squared · [JA4](#ja4) A hidden exponential · [JA5](#ja5) Valley and hill of a fraction · [JA6](#ja6) Plus becomes plus, plus becomes times · [JA7](#ja7) Two rules glued together · [JA8](#ja8) Fifty terms, twenty-five terms · [JA9](#ja9) Two curves that never meet · [JA10](#ja10) Slope of the way back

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
| reflexive and symmetric | diagonal forced, partners together: $2^{\text{pairs}}$ |
| elements to add | list the relation, count what is missing |
| one-one, onto | no collision, no gap |
| many-one, at least one | count the opposite |
| $f(\frac kn)$ in a long sum | pair $x$ with $1-x$ |
| $f(x+y)=f(x)f(y)$ | power: equal steps become equal factors |
| $f(x+y)=f(x)+f(y)+f(x)f(y)$ | add $1$ |
| value of $g^{-1}$ | solve $g(x)=$ value |

Two habits help in nearly every question: **write the first values as a list**, and **send intervals through the machines one by one**.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Loops and two-way streets

`JEE Main 2026 · 21 January, Shift 1` · single correct · ★☆☆

![JM1 Loops and two-way streets](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The number of relations on the set $\{a,b,c,d\}$ which are both reflexive and symmetric is

- **(A)** $16$
- **(B)** $64$
- **(C)** $256$
- **(D)** $1024$

**What it tests:** What is forced, what is free?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Think of a table with $4\times4$ boxes. Reflexive fixes the diagonal. Symmetric ties the other boxes together two by two. So you only decide once per pair.

**2. What do the words tell me?**

- reflexive → the $4$ diagonal boxes are ticked: no choice
- symmetric → $(a,b)$ and $(b,a)$ together: one choice for both

**3. What do I want, and what is equal to what?**

- I want: Number of relations.
- **My strategy:** **Count the free decisions. Each one doubles the number.**

**4. Which concept, and why?**

- three questions: Reflexive: every loop $(a,a)$. Symmetric: every arrow has its way back. Transitive: every two-step way has its short cut.
- counting relations: On $n$ elements there are $n$ loops and $\frac{n(n-1)}2$ pairs of partners.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#2-three-questions-loops-two-way-streets-short-cuts) · [Lesson 4: How many relations of each kind?](./00-learn.md#4-how-many-relations-of-each-kind)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Count the free decisions. Each one doubles the number.**

**Step 1.** Free pairs:

$$\frac{\underbrace{16-4}_{\text{without the diagonal}}}{\underbrace{2}_{\text{partners go together}}}=6$$

**Step 2.** Each pair: in or out.

$$2^6=64$$

**✅ Answer.** (B) $64$

**🔍 Does it make sense?** For two elements the rule gives $2^1=2$: only loops, or everything ✓.

**🩺 Postmortem**

- **Where students slip:** Choosing also the diagonal: $2^{10}=1024$ is (D). This counts symmetric relations only.
- **Remember:** First cross out what is forced. Then $2^{\text{free}}$.

</details>

---

<a id="jm2"></a>
### JM2 · Repair a relation

`JEE Main 2026 · 23 January, Shift 1` · single correct · ★★☆

![JM2 Repair a relation](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$A=\{-2,-1,0,1,2,3,4\}$ and $xRy$ means $2x+y\le2$. $l$ is the number of elements of $R$. $m$ and $n$ are the least numbers of elements to add to make $R$ reflexive and symmetric. Then $l+m+n$ is

- **(A)** $34$
- **(B)** $32$
- **(C)** $33$
- **(D)** $35$

**What it tests:** Make the list, row by row.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** For each $x$ the condition says $y\le2-2x$. Write how many $y$ are allowed. Then look for missing loops and for arrows without a way back.

**2. What do the words tell me?**

- to make it reflexive → count the missing loops
- to make it symmetric → count the arrows without a partner

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **One row per $x$. Then two small counts.**

**4. Which concept, and why?**

- three questions: Reflexive: every loop $(a,a)$. Symmetric: every arrow has its way back. Transitive: every two-step way has its short cut.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#2-three-questions-loops-two-way-streets-short-cuts) · [Lesson 1: A relation is a table of ticks](./00-learn.md#1-a-relation-is-a-table-of-ticks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **One row per $x$. Then two small counts.**

**Step 1.** Rows: $x=-2,-1,0,1,2,3,4$ allow $7,7,5,3,1,0,0$ values.

$$l=7+7+5+3+1=23$$

**Step 2.** Loops: $3x\le2$ holds for $-2,-1,0$. Missing: $1,2,3,4$.

$$m=4$$

**Step 3.** No way back:

$$n=\underbrace{2}_{\text{from -2 to 3, 4}}+\underbrace{3}_{\text{from -1 to 2, 3, 4}}+\underbrace{1}_{\text{from 0 to 2}}=6$$

**Step 4.** $23+4+6=33$

**✅ Answer.** (C) $33$

**🔍 Does it make sense?** Two-way arrows: $23-3-6=14$, an even number, as it must be ✓.

**🩺 Postmortem**

- **Where students slip:** Adding the loops again in $n$. A loop is its own partner.
- **Remember:** Small set: list it. Do not search for a formula.

</details>

---

<a id="jm3"></a>
### JM3 · Short cuts through one

`JEE Main 2026 · 6 April, Shift 2` · numerical value · ★★★

![JM3 Short cuts through one](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$R=\{(x,y)\in\mathbb N\times\mathbb N:\log_e(x+y)\le2\}$. Find the least number of elements that must be added to make $R$ transitive.

**What it tests:** Which number is connected with everybody?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The condition is $x+y\le e^2$, about $7.4$. So $x+y\le7$. The number $1$ is a railway junction: from every $x$ you can go to $1$, and from $1$ to every $y$. So transitive forces every pair.

**2. What do the words tell me?**

- $\log_e(x+y)\le2$ → $x+y\le7$
- transitive → $x\to1\to y$ needs $x\to y$

**3. What do I want, and what is equal to what?**

- I want: Number of pairs to add.
- **My strategy:** **All pairs of the numbers $1$ to $6$ are needed. Take away what is there.**

**4. Which concept, and why?**

- three questions: Reflexive: every loop $(a,a)$. Symmetric: every arrow has its way back. Transitive: every two-step way has its short cut.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#2-three-questions-loops-two-way-streets-short-cuts) · [Lesson 1: A relation is a table of ticks](./00-learn.md#1-a-relation-is-a-table-of-ticks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **All pairs of the numbers $1$ to $6$ are needed. Take away what is there.**

**Step 1.** There:

$$\underbrace{6+5+4+3+2+1}_{\text{partners of 1, 2, ..., 6}}=21$$

**Step 2.** Needed:

$$\underbrace{6\cdot6}_{\text{all pairs, through 1}}-21=15$$

**✅ Answer.** $15$

**🔍 Does it make sense?** $(6,1)$ and $(1,6)$ are in $R$, so $(6,6)$ is needed ✓.

**🩺 Postmortem**

- **Where students slip:** Adding only the pairs that you see in one round. New arrows can ask for more arrows.
- **Remember:** Look for the junction that everyone can reach.

</details>

---

<a id="jm4"></a>
### JM4 · Three relations with a one-way street

`JEE Main 2025 · 22 January, Shift 2` · numerical value · ★★☆

![JM4 Three relations with a one-way street](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$A=\{1,2,3\}$. Find the number of relations on $A$ that contain $(1,2)$ and $(2,3)$ and are reflexive and transitive but not symmetric.

**What it tests:** Forced first, then try the rest.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Loops are forced. $1\to2\to3$ forces the short cut $(1,3)$. Only three arrows are open: the ways back.

**2. What do the words tell me?**

- contain → forced
- not symmetric → not all ways back

**3. What do I want, and what is equal to what?**

- I want: Number of relations.
- **My strategy:** **Try the three ways back: $(2,1)$, $(3,2)$, $(3,1)$.**

**4. Which concept, and why?**

- three questions: Reflexive: every loop $(a,a)$. Symmetric: every arrow has its way back. Transitive: every two-step way has its short cut.

📖 **Not clear yet? Read:** [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#2-three-questions-loops-two-way-streets-short-cuts) · [Lesson 4: How many relations of each kind?](./00-learn.md#4-how-many-relations-of-each-kind)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Try the three ways back: $(2,1)$, $(3,2)$, $(3,1)$.**

**Step 1.** Forced:

$$\underbrace{(1,1),(2,2),(3,3)}_{\text{loops}},\underbrace{(1,2),(2,3)}_{\text{given}},\underbrace{(1,3)}_{\text{short cut}}$$

**Step 2.** Add nothing: fine. Only $(2,1)$: fine. Only $(3,2)$: fine.

**Step 3.** With $(3,1)$: $3\to1\to2$ and $2\to3\to1$ bring all arrows, symmetric. The same for $(2,1)$ and $(3,2)$ together. So $3$.

**✅ Answer.** $3$

**🔍 Does it make sense?** $(2,1)$ alone: $2\to1\to3$ needs $(2,3)$, it is there ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $2^3=8$ without the test for short cuts.
- **Remember:** Forced, open, test: three steps.

</details>

---

<a id="jm5"></a>
### JM5 · One-one with three wishes

`JEE Main 2026 · 5 April, Shift 1` · numerical value · ★★☆

![JM5 One-one with three wishes](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$A=\{1,2,3,4,5,6\}$. Find the number of one-one functions $f:A\to A$ with $f(1)\ge3$, $f(3)\le4$ and $f(2)+f(3)=5$.

**What it tests:** Begin with the strictest wish.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The sum $5$ leaves only four possibilities. Then place $f(1)$. The other three are free.

**2. What do the words tell me?**

- one-one → no value twice
- $f(2)+f(3)=5$ → $(1,4),(2,3),(3,2),(4,1)$

**3. What do I want, and what is equal to what?**

- I want: Number of functions.
- **My strategy:** **Strict wish first, then $f(1)$, then the rest.**

**4. Which concept, and why?**

- counting functions: All: $n^m$. One-one: $n(n-1)\cdots$. Onto: take away, add back.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#7-counting-functions-pupils-and-lockers) · [Lesson 5: One-one: no collision](./00-learn.md#5-one-one-no-collision)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Strict wish first, then $f(1)$, then the rest.**

**Step 1.** $f(1)$ from $\{3,4,5,6\}$. In every case exactly one of $3,4$ is already used: $3$ choices.

**Step 2.** Together:

$$\underbrace{4}_{\text{pairs for 2, 3}}\cdot\underbrace{3}_{\text{for 1}}\cdot\underbrace{3!}_{\text{for 4, 5, 6}}=72$$

**✅ Answer.** $72$

**🔍 Does it make sense?** $f(3)\le4$ is always true here: it is only decoration ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $4$ choices for $f(1)$ and forgetting the used value.
- **Remember:** Count in the order: strictest condition first.

</details>

---

<a id="jm6"></a>
### JM6 · Many-one, and one is hit

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM6 Many-one, and one is hit](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$A=\{1,2,3,4\}$, $B=\{1,4,9,16\}$. The number of many-one functions $f:A\to B$ with $1\in f(A)$ is

- **(A)** $151$
- **(B)** $139$
- **(C)** $163$
- **(D)** $127$

**What it tests:** Two times "take away".

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** "At least one goes to $1$" is counted from the opposite. Then remove the one-one functions, because many-one means: not one-one.

**2. What do the words tell me?**

- $1\in f(A)$ → all minus those that avoid $1$
- many-one → not one-one

**3. What do I want, and what is equal to what?**

- I want: Number of functions.
- **My strategy:** **All, minus those without $1$, minus one-one.**

**4. Which concept, and why?**

- counting functions: All: $n^m$. One-one: $n(n-1)\cdots$. Onto: take away, add back.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#7-counting-functions-pupils-and-lockers) · [Lesson 6: Onto: is everything reached?](./00-learn.md#6-onto-is-everything-reached)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **All, minus those without $1$, minus one-one.**

**Step 1.** Count:

$$\underbrace{4^4}_{\text{all}}-\underbrace{3^4}_{\text{avoid 1}}-\underbrace{4!}_{\text{one-one}}=256-81-24=151$$

**✅ Answer.** (A) $151$

**🔍 Does it make sense?** A one-one function of four into four hits everything, so all $24$ were inside the $175$ ✓.

**🩺 Postmortem**

- **Where students slip:** Not checking that all $24$ one-one functions contain the $1$.
- **Remember:** "At least" and "many-one": count the opposite.

</details>

---

<a id="jm7"></a>
### JM7 · Machine after machine

`JEE Main 2025 · 4 April, Shift 1` · single correct · ★★☆

![JM7 Machine after machine](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$f,g:(1,\infty)\to\mathbb R$, $f(x)=\frac{2x+3}{5x+2}$, $g(x)=\frac{2-3x}{1-x}$. The range of $f\circ g$ on $[2,4]$ is $[\alpha,\beta]$. Then $\frac1{\beta-\alpha}$ is

- **(A)** $56$
- **(B)** $2$
- **(C)** $29$
- **(D)** $68$

**What it tests:** Do not build the long formula.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Send the interval through the first machine. Its output interval goes into the second. Both only rise or only fall, so the ends are enough.

**2. What do the words tell me?**

- range of $f\circ g$ → interval $\to g\to f$

**3. What do I want, and what is equal to what?**

- I want: One over the length.
- **My strategy:** **Ends into $g$, results into $f$.**

**4. Which concept, and why?**

- two machines: $f(g(x))$: first $g$, then $f$. The output of $g$ is the input of $f$.
- range: Turning points and the behaviour far away give the range.

📖 **Not clear yet? Read:** [Lesson 8: Two machines in a row](./00-learn.md#8-two-machines-in-a-row) · [Lesson 13: Greatest integer and range](./00-learn.md#13-greatest-integer-and-range)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Ends into $g$, results into $f$.**

**Step 1.** First machine:

$$g(x)=\frac{3x-2}{x-1}=\underbrace{3+\frac1{x-1}}_{\text{only falls}}:\quad g(2)=4,\ g(4)=\tfrac{10}3$$

**Step 2.** Second:

$$f(4)=\tfrac{11}{22}=\tfrac{28}{56},\quad f(\tfrac{10}3)=\tfrac{29/3}{56/3}=\tfrac{29}{56}$$

**Step 3.** Length $\frac1{56}$, so the answer is $56$.

**✅ Answer.** (A) $56$

**🔍 Does it make sense?** $f$ falls because $2\cdot2-3\cdot5=-11\lt0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using the ends without looking whether the function turns between them.
- **Remember:** Monotonic machine: only the ends count.

</details>

---

<a id="jm8"></a>
### JM8 · Four signs

`JEE Main 2026 · 28 January, Shift 2` · single correct · ★☆☆

![JM8 Four signs](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\mathrm{Sgn}(\sin x)+\mathrm{Sgn}(\cos x)+\mathrm{Sgn}(\tan x)+\mathrm{Sgn}(\cot x)$ with $x\ne\frac{n\pi}2$. $\mathrm{Sgn}(t)=1$ for $t\gt0$ and $-1$ for $t\lt0$. The sum of all elements of the range is

- **(A)** $4$
- **(B)** $0$
- **(C)** $2$
- **(D)** $-2$

**What it tests:** Four quadrants, four sums.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The sign does not change inside a quadrant. So the whole real line is only four cases.

**2. What do the words tell me?**

- range → the set of values, each one only once

**3. What do I want, and what is equal to what?**

- I want: Sum of the different values.
- **My strategy:** **A small table by quadrants.**

**4. Which concept, and why?**

- range: Turning points and the behaviour far away give the range.

📖 **Not clear yet? Read:** [Lesson 13: Greatest integer and range](./00-learn.md#13-greatest-integer-and-range)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **A small table by quadrants.**

| Quadrant | sin | cos | tan | cot | sum |
|---|---|---|---|---|---|
| I | $+$ | $+$ | $+$ | $+$ | $4$ |
| II | $+$ | $-$ | $-$ | $-$ | $-2$ |
| III | $-$ | $-$ | $+$ | $+$ | $0$ |
| IV | $-$ | $+$ | $-$ | $-$ | $-2$ |

**Step 1.** Read the table: the sums are $4,-2,0,-2$.

**Step 2.** Range:

$$\{4,-2,0\}\ \Rightarrow\ 4+\underbrace{(-2)}_{\text{only once}}+0=2$$

**✅ Answer.** (C) $2$

**🔍 Does it make sense?** $\tan$ and $\cot$ always have the same sign ✓.

**🩺 Postmortem**

- **Where students slip:** Adding $-2$ twice: $0$ is option (B).
- **Remember:** A set counts every value once.

</details>

---

<a id="jm9"></a>
### JM9 · Partners add up to one

`JEE Main 2025 · 28 January, Shift 1` · single correct · ★★☆

![JM9 Partners add up to one](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac{2^x}{2^x+\sqrt2}$. The value of $\sum_{k=1}^{81}f\big(\frac k{82}\big)$ is

- **(A)** $82$
- **(B)** $81\sqrt2$
- **(C)** $41$
- **(D)** $\frac{81}2$

**What it tests:** The first and the last belong together.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** $\frac1{82}$ and $\frac{81}{82}$ add up to $1$. So look at $f(x)+f(1-x)$. If this is a constant, the long sum is over.

**2. What do the words tell me?**

- long sum over fractions → pair $x$ with $1-x$

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **Show $f(x)+f(1-x)=1$. Then count the pairs.**

**4. Which concept, and why?**

- unknown function: Use the equation twice, or put in a clever value.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#11-equations-with-an-unknown-f)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Show $f(x)+f(1-x)=1$. Then count the pairs.**

**Step 1.** Partner:

$$f(1-x)=\frac{2}{2+\sqrt2\cdot2^x}=\underbrace{\frac{\sqrt2}{\sqrt2+2^x}}_{\text{divided by root 2}}\ \Rightarrow\ f(x)+f(1-x)=1$$

**Step 2.** Sum:

$$2\Sigma=\underbrace{81}_{\text{81 pairs, each 1}}\ \Rightarrow\ \Sigma=\tfrac{81}2$$

**✅ Answer.** (D) $\frac{81}2$

**🔍 Does it make sense?** The middle term is $f(\frac12)=\frac12$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $82$ pairs.
- **Remember:** Fractions with the same denominator: write the sum backwards.

</details>

---

<a id="jm10"></a>
### JM10 · Use the equation twice

`JEE Main 2025 · 3 April, Shift 2` · single correct · ★☆☆

![JM10 Use the equation twice](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$f(x)+3f\big(\frac{24}x\big)=4x$ for $x\ne0$. Then $f(3)+f(8)$ is

- **(A)** $13$
- **(B)** $11$
- **(C)** $10$
- **(D)** $12$

**What it tests:** $3$ and $8$ are partners: $3\cdot8=24$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Put $x=3$: the equation speaks about $f(3)$ and $f(8)$. Put $x=8$: again about the same two. Two equations, two unknowns.

**2. What do the words tell me?**

- $f(x)$ and $f(\frac{24}x)$ → change $x$ into $\frac{24}x$: a second equation

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **Put in both, add. You do not need $f$ itself.**

**4. Which concept, and why?**

- unknown function: Use the equation twice, or put in a clever value.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#11-equations-with-an-unknown-f)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Put in both, add. You do not need $f$ itself.**

**Step 1.** Two equations:

$$\underbrace{f(3)+3f(8)=12}_{\text{x = 3}}\qquad\underbrace{f(8)+3f(3)=32}_{\text{x = 8}}$$

**Step 2.** Add: $4\thinspace (f(3)+f(8))=44$, so the sum is $11$.

**✅ Answer.** (B) $11$

**🔍 Does it make sense?** $f(3)=\frac{21}2$, $f(8)=\frac12$; test: $\frac{21}2+\frac32=12$ ✓.

**🩺 Postmortem**

- **Where students slip:** First looking for the general formula: right, but longer.
- **Remember:** Read what is asked: a sum. So add.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A sine in a sine in a sine

`JEE Advanced 2015 · Paper 1` · one or more correct · ★★☆

![JA1 A sine in a sine in a sine](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\sin\big(\frac\pi6\sin(\frac\pi2\sin x)\big)$ and $g(x)=\frac\pi2\sin x$ for all real $x$. Which are true?

- **(A)** Range of $f$ is $[-\frac12,\frac12]$
- **(B)** Range of $f\circ g$ is $[-\frac12,\frac12]$
- **(C)** $\lim_{x\to0}\frac{f(x)}{g(x)}=\frac\pi6$
- **(D)** There is an $x$ with $(g\circ f)(x)=1$

**What it tests:** Go from the inside to the outside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Send the interval through one machine after the other. Every inner interval lies where the sine only rises, so the ends are enough.

**2. What do the words tell me?**

- range of a chain → interval after interval
- is there an $x$ with → does the value lie in the range?

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Three intervals in a row. Then compare.**

**4. Which concept, and why?**

- two machines: $f(g(x))$: first $g$, then $f$. The output of $g$ is the input of $f$.
- range: Turning points and the behaviour far away give the range.

📖 **Not clear yet? Read:** [Lesson 8: Two machines in a row](./00-learn.md#8-two-machines-in-a-row) · [Lesson 13: Greatest integer and range](./00-learn.md#13-greatest-integer-and-range)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Three intervals in a row. Then compare.**

**Step 1.** Range of $f$:

$$\underbrace{[-1,1]}_{\text{sin x}}\to\underbrace{[-\tfrac\pi2,\tfrac\pi2]}_{\text{times pi/2}}\to[-1,1]\to[-\tfrac\pi6,\tfrac\pi6]\to[-\tfrac12,\tfrac12]$$

**Step 2.** (A) yes. (B) $g$ gives $[-\frac\pi2,\frac\pi2]$: its sine is again $[-1,1]$, so $f\circ g$ has the same range: yes.

**Step 3.** (C) Small $x$:

$$\frac fg\approx\frac{\frac\pi6\cdot\underbrace{\frac\pi2x}_{\text{inner sine}}}{\frac\pi2x}=\frac\pi6$$

yes.

**Step 4.** (D) Largest $g(f(x))$ is $\frac\pi2\sin\frac12=0.75\lt1$: no.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $\sin\frac12=0.479$, and $1.571\cdot0.479=0.753$ ✓.

**🩺 Postmortem**

- **Where students slip:** (B): forgetting that $\sin(g(x))$ still reaches $\pm1$.
- **Remember:** Chain of functions: carry the interval along.

</details>

---

<a id="ja2"></a>
### JA2 · Five into seven, seven onto five

`JEE Advanced 2018 · Paper 2` · numerical value · ★★☆

![JA2 Five into seven, seven onto five](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$X$ has $5$ elements, $Y$ has $7$. $\alpha$ is the number of one-one functions from $X$ to $Y$, $\beta$ the number of onto functions from $Y$ to $X$. Find $\frac1{5!}(\beta-\alpha)$.

**What it tests:** The factor $\frac1{5!}$ is a present.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** One-one: choose which $5$ of the $7$ are hit, then order: $\binom75\cdot5!$. Onto: sort $7$ things into $5$ boxes without names, then name the boxes: again a factor $5!$. So work without it.

**2. What do the words tell me?**

- one-one → choose, then arrange
- onto → group, then name the groups

**3. What do I want, and what is equal to what?**

- I want: The number.
- **My strategy:** **Divide by $5!$ at once: selections and groups.**

**4. Which concept, and why?**

- counting functions: All: $n^m$. One-one: $n(n-1)\cdots$. Onto: take away, add back.

📖 **Not clear yet? Read:** [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#7-counting-functions-pupils-and-lockers) · [Lesson 6: Onto: is everything reached?](./00-learn.md#6-onto-is-everything-reached)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Divide by $5!$ at once: selections and groups.**

**Step 1.** One-one:

$$\frac\alpha{5!}=\tbinom75=21$$

**Step 2.** Groups of $7$ into $5$:

$$\frac\beta{5!}=\underbrace{\tbinom73}_{\text{sizes 3,1,1,1,1}}+\underbrace{\frac{\binom72\binom52}2}_{\text{sizes 2,2,1,1,1}}=35+105=140$$

**Step 3.** $140-21=119$

**✅ Answer.** $119$

**🔍 Does it make sense?** $\beta=16800$ also from $5^7-5\cdot4^7+10\cdot3^7-10\cdot2^7+5$ ✓.

**🩺 Postmortem**

- **Where students slip:** Not dividing by $2$ for the two equal groups of two.
- **Remember:** Onto = groups without names, times names.

</details>

---

<a id="ja3"></a>
### JA3 · Bend it like x squared

`JEE Advanced 2020 · Paper 1` · single correct · ★★☆

![JA3 Bend it like x squared](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$, $f(x)=\lvert x\rvert(x-\sin x)$. Which is true?

- **(A)** one-one, but not onto
- **(B)** onto, but not one-one
- **(C)** both one-one and onto
- **(D)** neither one-one nor onto

**What it tests:** Symmetry saves half the work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** $\lvert x\rvert$ is even, $x-\sin x$ is odd: so $f$ is odd. It is enough to look at $x\gt0$ and to mirror.

**2. What do the words tell me?**

- one-one → only rises
- onto → reaches $\pm\infty$ without a gap

**3. What do I want, and what is equal to what?**

- I want: One-one? Onto?
- **My strategy:** **Odd function: study $x\gt0$.**

**4. Which concept, and why?**

- even and odd: even times odd is odd: the picture turns by $180^\circ$ into itself.
- range: Turning points and the behaviour far away give the range.

📖 **Not clear yet? Read:** [Lesson 5: One-one: no collision](./00-learn.md#5-one-one-no-collision) · [Lesson 6: Onto: is everything reached?](./00-learn.md#6-onto-is-everything-reached) · [Lesson 12: Even, odd, periodic: symmetry works for you](./00-learn.md#12-even-odd-periodic-symmetry-works-for-you)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Odd function: study $x\gt0$.**

**Step 1.** For $x\gt0$:

$$f(x)=\underbrace{x}_{\text{rises, positive}}\cdot\underbrace{(x-\sin x)}_{\text{rises, positive}}$$

so $f$ rises.

**Step 2.** $f(0)=0$ and $f\to\infty$. By symmetry $f$ rises also for $x\lt0$ and goes to $-\infty$.

**Step 3.** One-one and onto.

**✅ Answer.** (C)

**🔍 Does it make sense?** $(x-\sin x)^\prime=1-\cos x\ge0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that $\lvert x\rvert$ makes everything positive: for $x\lt0$ the bracket is negative.
- **Remember:** Product with $\lvert x\rvert$: test even or odd first.

</details>

---

<a id="ja4"></a>
### JA4 · A hidden exponential

`JEE Advanced 2020 · Paper 2` · one or more correct · ★★★

![JA4 A hidden exponential](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$f,g:\mathbb R\to\mathbb R$ with $f(x+y)=f(x)+f(y)+f(x)f(y)$ and $f(x)=x\thinspace g(x)$ for all real $x,y$, and $\lim_{x\to0}g(x)=1$. Which are true?

- **(A)** $f$ is differentiable everywhere
- **(B)** If $g(0)=1$, then $g$ is differentiable everywhere
- **(C)** $f^\prime(1)=1$
- **(D)** $f^\prime(0)=1$

**What it tests:** Add $1$ on both sides.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** $1+f(x)+f(y)+f(x)f(y)$ is a product: $(1+f(x))(1+f(y))$. So $1+f$ turns sums into products. That is what $e^x$ does. The limit fixes the slope at $0$.

**2. What do the words tell me?**

- $f(x)+f(y)+f(x)f(y)$ → add $1$: a product
- $\lim g=1$ → $f^\prime(0)=1$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Show that $f(x)=e^x-1$. Then test.**

**4. Which concept, and why?**

- unknown function: Use the equation twice, or put in a clever value.
- slope at zero: $f^\prime(0)=\lim\frac{f(x)}x=\lim g(x)$, as $f(0)=0$.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#11-equations-with-an-unknown-f)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Show that $f(x)=e^x-1$. Then test.**

**Step 1.** Product:

$$\underbrace{1+f(x+y)}_{\text{F(x+y)}}=\underbrace{(1+f(x))}_{\text{F(x)}}\underbrace{(1+f(y))}_{\text{F(y)}}$$

**Step 2.** Slope:

$$\frac{f(x+h)-f(x)}h=\underbrace{(1+f(x))}_{\text{constant for h}}\cdot\underbrace{\frac{f(h)}h}_{\text{goes to 1}}\ \Rightarrow\ f^\prime=1+f\ \Rightarrow\ f=e^x-1$$

**Step 3.** (A) yes. (D) $f^\prime(0)=1$: yes. (C) $f^\prime(1)=e$: no.

**Step 4.** (B) $g=\frac{e^x-1}x=1+\frac x2+\ldots$ with $g(0)=1$: slope $\frac12$ at $0$: yes.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** $e^{x+y}-1=(e^x-1)+(e^y-1)+(e^x-1)(e^y-1)$ ✓.

**🩺 Postmortem**

- **Where students slip:** (C): taking $f(x)=x$. It fails in the first equation.
- **Remember:** Sum plus product: add $1$.

</details>

---

<a id="ja5"></a>
### JA5 · Valley and hill of a fraction

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★☆

![JA5 Valley and hill of a fraction](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\frac{x^2-3x-6}{x^2+2x+4}$ for all real $x$. Which are true?

- **(A)** $f$ falls in $(-2,-1)$
- **(B)** $f$ rises in $(1,2)$
- **(C)** $f$ is onto
- **(D)** Range of $f$ is $[-\frac32,2]$

**What it tests:** One derivative answers all four.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The denominator is $(x+1)^2+3$, never zero. So no gaps. The turning points give the range.

**2. What do the words tell me?**

- increasing, decreasing → sign of the derivative
- range → values at the turning points, and $1$ far away

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Quotient rule. Only the top matters.**

**4. Which concept, and why?**

- range: Turning points and the behaviour far away give the range.

📖 **Not clear yet? Read:** [Lesson 6: Onto: is everything reached?](./00-learn.md#6-onto-is-everything-reached) · [Lesson 13: Greatest integer and range](./00-learn.md#13-greatest-integer-and-range)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Quotient rule. Only the top matters.**

**Step 1.** Top of $f^\prime$:

$$\underbrace{(2x-3)(x^2+2x+4)}_{\text{top slope, bottom}}-\underbrace{(x^2-3x-6)(2x+2)}_{\text{top, bottom slope}}=5x(x+4)$$

**Step 2.** Rises, falls between $-4$ and $0$, rises. (A) $(-2,-1)$: falls, yes. (B) $(1,2)$: rises, yes.

**Step 3.** Range:

$$f(-4)=\tfrac{22}{12}=\tfrac{11}6,\quad f(0)=-\tfrac32\ \Rightarrow\ [-\tfrac32,\tfrac{11}6]$$

(C) no, (D) no.

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** Is $f(x)=2$ possible? $x^2+7x+14=0$ has $D=-7$: no ✓.

**🩺 Postmortem**

- **Where students slip:** (D): the left end is right, so students tick it. The right end is $\frac{11}6$.
- **Remember:** Check both ends of a range.

</details>

---

<a id="ja6"></a>
### JA6 · Plus becomes plus, plus becomes times

`JEE Advanced 2024 · Paper 2` · numerical value · ★★☆

![JA6 Plus becomes plus, plus becomes times](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$ with $f(x+y)=f(x)+f(y)$; $g:\mathbb R\to(0,\infty)$ with $g(x+y)=g(x)g(y)$. $f(-\frac35)=12$ and $g(-\frac13)=2$. Find $\big(f(\frac14)+g(-2)-8\big)g(0)$.

**What it tests:** Go in steps of the same size.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** For fractions the first rule means: $f(rx)=r\thinspace f(x)$. The second means: $g(rx)=g(x)^r$. You do not need more, and you may not say more.

**2. What do the words tell me?**

- sum to sum → $f(x)=ax$ for fractions $x$
- sum to product → $g(x)=c^x$ for fractions $x$

**3. What do I want, and what is equal to what?**

- I want: The number.
- **My strategy:** **How many steps from the known point to the wanted point?**

**4. Which concept, and why?**

- unknown function: Use the equation twice, or put in a clever value.

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#11-equations-with-an-unknown-f)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **How many steps from the known point to the wanted point?**

**Step 1.** First:

$$f(1)=12\cdot\underbrace{(-\tfrac53)}_{\text{from -3/5 to 1}}=-20\ \Rightarrow\ f(\tfrac14)=-5$$

**Step 2.** Second:

$$g(-2)=\big(g(-\tfrac13)\big)^{6}=2^6=64$$

**Step 3.** $g(0)=1$, so $(-5+64-8)\cdot1=51$.

**✅ Answer.** $51$

**🔍 Does it make sense?** $g(0)=g(0)^2$ and $g\gt0$ give $g(0)=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $g(-2)=6\cdot2$.
- **Remember:** Six steps: $f$ six times as large, $g$ to the power six.

</details>

---

<a id="ja7"></a>
### JA7 · Two rules glued together

`JEE Advanced 2025 · Paper 1` · one or more correct · ★★★

![JA7 Two rules glued together](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb N\to\mathbb Z$: $f(n)=\frac{n+1}2$ for odd $n$, $\frac{4-n}2$ for even $n$. $g:\mathbb Z\to\mathbb N$: $g(n)=3+2n$ for $n\ge0$, $-2n$ for $n\lt0$. Which are true?

- **(A)** $g\circ f$ is not one-one and not onto
- **(B)** $f\circ g$ is not one-one but onto
- **(C)** $g$ is one-one and onto
- **(D)** $f$ is not one-one but onto

**What it tests:** Write the first values.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Definitions in pieces look hard. A list of eight values shows every collision and every gap.

**2. What do the words tell me?**

- one-one → no value twice in the list
- onto → no gap in the list

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Two lists. Then read.**

**4. Which concept, and why?**

- two machines: $f(g(x))$: first $g$, then $f$. The output of $g$ is the input of $f$.
- collision and gap: one collision kills one-one, one gap kills onto.

📖 **Not clear yet? Read:** [Lesson 8: Two machines in a row](./00-learn.md#8-two-machines-in-a-row) · [Lesson 9: Pieces and repetition](./00-learn.md#9-pieces-and-repetition)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Two lists. Then read.**

**Step 1.** $f(1),f(2),f(3),\ldots=1,1,2,0,3,-1,4,-2,\ldots$ Collision at $1$, no gap: (D) yes.

**Step 2.** $g(0),g(1),\ldots=3,5,7,\ldots$ and $g(-1),g(-2),\ldots=2,4,6,\ldots$ No collision, but $1$ is missing: (C) no.

**Step 3.** $g\circ f$:

$$\underbrace{f(1)=f(2)}_{\text{collision stays}}\qquad\underbrace{1\notin g(\mathbb Z)}_{\text{gap stays}}$$

(A) yes.

**Step 4.** $f\circ g$: $n\ge0$ gives $f(3+2n)=n+2$; $n\lt0$ gives $f(-2n)=n+2$. So $f\circ g(n)=n+2$: one-one and onto. (B) no.

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** The paper prints A, D ✓.

**🩺 Postmortem**

- **Where students slip:** (B): thinking that a bad $f$ makes $f\circ g$ bad. $g$ never sends anything to $1$, so the collision is not used.
- **Remember:** First machine collides: all collides. Last machine has a gap: gap remains.

</details>

---

<a id="ja8"></a>
### JA8 · Fifty terms, twenty-five terms

`JEE Advanced 2025 · Paper 1` · numerical value · ★★★

![JA8 Fifty terms, twenty-five terms](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$f:\mathbb R\to\mathbb R$, $f\gt0$ and $f(x+y)=f(x)f(y)$. $a_1,\ldots,a_{50}$ are in arithmetic progression, $f(a_{31})=64f(a_{25})$ and $\sum_{i=1}^{50}f(a_i)=3(2^{25}+1)$. Find $\sum_{i=6}^{30}f(a_i)$.

**What it tests:** Equal steps inside, equal factors outside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** $a_{i+1}=a_i+d$ gives $f(a_{i+1})=f(a_i)\cdot f(d)$. So the values form a geometric progression. Six steps make the factor $64$.

**2. What do the words tell me?**

- sum to product → arithmetic inside becomes geometric outside
- $2^{25}+1$ → difference of squares: $2^{50}-1$

**3. What do I want, and what is equal to what?**

- I want: Sum from the 6th to the 30th term.
- **My strategy:** **Find the ratio, then the first term, then the shorter sum.**

**4. Which concept, and why?**

- unknown function: Use the equation twice, or put in a clever value.
- geometric sum: $t(1+r+\ldots+r^{n-1})=t\thinspace \frac{r^n-1}{r-1}$

📖 **Not clear yet? Read:** [Lesson 11: Equations with an unknown f](./00-learn.md#11-equations-with-an-unknown-f)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Find the ratio, then the first term, then the shorter sum.**

**Step 1.** Ratio:

$$r^6=64,\ r\gt0\ \Rightarrow\ r=2$$

**Step 2.** First term:

$$t\thinspace (\underbrace{2^{50}-1}_{\text{a square minus 1}})=3(2^{25}+1)\ \Rightarrow\ t\thinspace (2^{25}-1)=3$$

**Step 3.** Wanted:

$$\underbrace{t\cdot2^5}_{\text{6th term}}\cdot\underbrace{(2^{25}-1)}_{\text{25 terms}}=32\cdot3=96$$

**✅ Answer.** $96$

**🔍 Does it make sense?** The paper prints $96$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $t=\frac3{2^{25}-1}$ as a decimal.
- **Remember:** Keep $t(2^{25}-1)$ as one block.

</details>

---

<a id="ja9"></a>
### JA9 · Two curves that never meet

`JEE Advanced 2025 · Paper 1` · single correct · ★★☆

![JA9 Two curves that never meet](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$f(x)=a_1+10x+a_2x^2+a_3x^3+x^4$, $g(x)=b_1+3x+b_2x^2+b_3x^3+x^4$ and $h(x)=f(x+1)-g(x+2)$. If $f(x)\ne g(x)$ for every real $x$, then the coefficient of $x^3$ in $h(x)$ is

- **(A)** $8$
- **(B)** $2$
- **(C)** $-4$
- **(D)** $-6$

**What it tests:** A cubic always has a real zero.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** $f-g$ has no $x^4$. If an $x^3$ stood there, the difference would go from $-\infty$ to $\infty$ and cross zero. That is forbidden, so $a_3=b_3$.

**2. What do the words tell me?**

- $f(x)\ne g(x)$ always → $f-g$ has no real zero: no odd degree

**3. What do I want, and what is equal to what?**

- I want: One coefficient.
- **My strategy:** **First $a_3=b_3$. Then only the $x^3$ terms.**

**4. Which concept, and why?**

- odd degree: a polynomial of odd degree always has a real zero.
- shift: in $(x+c)^4$ the coefficient of $x^3$ is $4c$.

📖 **Not clear yet? Read:** [Lesson 5: One-one: no collision](./00-learn.md#5-one-one-no-collision) · [Lesson 6: Onto: is everything reached?](./00-learn.md#6-onto-is-everything-reached)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **First $a_3=b_3$. Then only the $x^3$ terms.**

**Step 1.** Terms with $x^3$:

$$\underbrace{a_3+4}_{\text{from f(x+1)}}-(\underbrace{b_3+8}_{\text{from g(x+2)}})=a_3-b_3-4=-4$$

**✅ Answer.** (C) $-4$

**🔍 Does it make sense?** The paper prints C ✓. $10x$ and $3x$ are not needed.

**🩺 Postmortem**

- **Where students slip:** Trying to find $a_1,a_2,b_1,b_2$. They are never needed.
- **Remember:** "Never equal": look at the degree of the difference.

</details>

---

<a id="ja10"></a>
### JA10 · Slope of the way back

`JEE Advanced 2025 · Paper 2` · numerical value · ★★☆

![JA10 Slope of the way back](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\log_e(x^2+2x+4)$ and $g:\mathbb R\to(0,4)$, $g(x)=\frac4{1+e^{-2x}}$. Find the derivative of $f\circ g^{-1}$ at $x=2$.

**What it tests:** You do not need the formula of $g^{-1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Ask: which $x$ has $g(x)=2$? At this point use the slope of $g$. The way back has the slope one over it.

**2. What do the words tell me?**

- $g^{-1}(2)$ → solve $g(x)=2$
- slope of $g^{-1}$ → $\frac1{g^\prime}$

**3. What do I want, and what is equal to what?**

- I want: The slope.
- **My strategy:** **Find the point, then two slopes.**

**4. Which concept, and why?**

- slope of the inverse: $(g^{-1})^\prime(y)=\frac1{g^\prime(x)}$ with $y=g(x)$: mirror on $y=x$.
- two machines: $f(g(x))$: first $g$, then $f$. The output of $g$ is the input of $f$.

📖 **Not clear yet? Read:** [Lesson 10: The way back: inverse function](./00-learn.md#10-the-way-back-inverse-function) · [Lesson 8: Two machines in a row](./00-learn.md#8-two-machines-in-a-row)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Find the point, then two slopes.**

**Step 1.** Point:

$$\frac4{1+e^{-2x}}=2\ \Rightarrow\ x=0$$

**Step 2.** Slopes at $0$:

$$f^\prime=\underbrace{\frac{2x+2}{x^2+2x+4}}_{\text{chain rule}}=\tfrac12,\qquad g^\prime=\underbrace{\frac{8e^{-2x}}{(1+e^{-2x})^2}}_{\text{chain rule}}=2$$

**Step 3.** 

$$\frac{f^\prime(0)}{g^\prime(0)}=\frac{1/2}2=\frac14$$

**✅ Answer.** $0.25$

**🔍 Does it make sense?** The paper accepts $0.2$ to $0.3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using $f^\prime(2)$: the $2$ is an output of $g$, not the place for $f$.
- **Remember:** Inverse at a value: first find the place.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2015 to 2025. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The questions of 2015 and 2018 are retold from their well-known versions. The papers of 2020 to 2024 were printed without answers, so these answers are our own work; for 2025 they were compared with the answers printed in the paper.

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
