# Sets, Relations & Functions — Learn It Step by Step

> **Start here if the chapter is new for you.** From "what belongs together?" to domains, ranges and functions that undo themselves.
> You need only: number line, inequalities, simple equations, and $\sin$, $\cos$ for a few examples.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [A bag of things](#l1)
2. [Together, common, without](#l2) 🎬
3. [Counting without counting twice](#l3)
4. [Pairs and relations](#l4)
5. [Sorting into drawers](#l5) 🎬
6. [A function is a machine](#l6) 🎬
7. [Four faces to know](#l7) 🎬
8. [Domain: which inputs are allowed?](#l8)
9. [Range: which outputs really come?](#l9)
10. [One-one, onto, and how many functions](#l10) 🎬
11. [One after the other, and back again](#l11) 🎬
12. [Mirrors, waves and rules with f](#l12)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. A bag of things

![1. A bag of things](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put $1$, $2$, $3$ into a bag. That is a **set**. Shake it: the order does not matter. Put a second $2$ in: nothing changes, $2$ is already there. A set answers only one question: is it **in** or not?


**🤔 Think**

1. $2\in A$: the thing $2$ is in the bag. $\{2\}\subset A$: a smaller bag, all of whose things are also in $A$.
2. The **empty** bag $\varnothing$ is a subset of every set: it holds nothing that could be missing.
3. How many subsets? For each thing decide: take it or leave it. $2\cdot2\cdot2\cdots=2^n$.
4. **Intervals** are sets on the number line. $[1,4)$: from $1$ (with it) to $4$ (without it). At $\infty$ always a round bracket.
5. Two subsets without a common element: each thing has **three** places: only in the first, only in the second, in neither: $3^n$ (ordered pairs).

**⭐ Result**

$$\boxed{n\text{ elements: }2^n\text{ subsets, }2^n-1\text{ proper ones}}$$

**🔍 Test it**

$\{1,2\}$: $\varnothing$, $\{1\}$, $\{2\}$, $\{1,2\}$: $4=2^2$. Correct.

**⚠️ A common wrong idea**

"$\{\varnothing\}$ is empty." No: it is a bag that holds an empty bag. One element.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $A=\{1,\{2,3\}\}$. Is $2\in A$? Is $\{2,3\}\in A$?

*Answer:* $2$ is not: $A$ has only two elements, $1$ and the bag $\{2,3\}$. The bag $\{2,3\}$ is an element.

**Step 1 (easy).** Write $\{x\in\mathbb Z:-2\lt x\le3\}$ as a list. How many subsets?

*Answer:* $\{-1,0,1,2,3\}$: $5$ elements: $\mathbf{32}$ subsets.

**Step 2 (medium).** Two sets have $m$ and $n$ elements. The first has $56$ subsets more than the second. Find $m$ and $n$.

*Answer:* $2^m-2^n=2^n(2^{m-n}-1)=56=8\cdot7$. $2^n=8$, $2^{m-n}=8$: $n=\mathbf3$, $m=\mathbf6$.

**Step 3 (hard).** How many subsets of $\{1,\dots,10\}$ hold at least one odd number?

*Answer:* All minus those with only even numbers: $2^{10}-2^5=\mathbf{992}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--writing-a-set) · [B2](./02-solved-numericals.md#b2--element-or-subset) · [B5](./02-solved-numericals.md#b5--intervals) · [P1](./03-practice.md#p1--natural-numbers) · [P2](./03-practice.md#p2--all-subsets) · [P30](./03-practice.md#p30--inside-the-bars) · [P37](./03-practice.md#p37--subset-pairs) · [M3](./02-solved-numericals.md#m3--two-power-sets) · [A12](./02-solved-numericals.md#a12--two-disjoint-subsets)

---

<a id="l2"></a>
## 2. Together, common, without

![2. Together, common, without](./assets/learn/l2.webp)

🎬 **Moving picture.** Two circles. The coloured part shows in turn: union, common part, difference, and everything outside.

![Moving picture: venn](./assets/anim/venn.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two circles overlap. One holds all who play cricket, the other all who play football. Four regions: only cricket, only football, both, none. Each word like "or", "and", "not" colours certain regions.


**🤔 Think**

1. $A\cup B$: in A **or** B (or both). $A\cap B$: in A **and** B. $A-B$: in A but **not** in B. $A'$: not in A.
2. "Neither A nor B" = outside of the union = outside of A **and** outside of B.
3. "Not both" = outside of the common part = missing in A **or** missing in B.
4. These two sentences are De Morgan's laws: the dash goes to each, and the sign turns round.
5. $A-B=A\cap B'$: with this every difference becomes a common part.

**⭐ Result**

$$\boxed{(A\cup B)'=A'\cap B'\qquad(A\cap B)'=A'\cup B'\qquad A-B=A\cap B'}$$

**🔍 Test it**

$U=\{1,\dots,6\}$, $A=\{1,2\}$, $B=\{2,3\}$: $(A\cup B)'=\{4,5,6\}$. $A'\cap B'=\{3,4,5,6\}\cap\{1,4,5,6\}=\{4,5,6\}$. Correct.

**⚠️ A common wrong idea**

"$(A\cup B)'=A'\cup B'$". Then a cricket player who plays no football would count as playing neither.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is $A-B=A$? When is $A-B=\varnothing$?

*Answer:* When they have nothing in common. When $A$ lies completely inside $B$.

**Step 1 (easy).** $A=\{1,2,3,4\}$, $B=\{3,4,5\}$. Find $A\cup B$, $A\cap B$, $A-B$, $B-A$.

*Answer:* $\{1,2,3,4,5\}$, $\{3,4\}$, $\{1,2\}$, $\{5\}$.

**Step 2 (medium).** Simplify $A\cap(A\cup B)$ and $A\cup(A'\cap B)$.

*Answer:* $\mathbf A$ ($A$ lies in the union). $\mathbf{A\cup B}$ (all of A, and what B has outside of A).

**Step 3 (hard).** $A\cup B=A\cup C$ and $A\cap B=A\cap C$. Must $B=C$? What if only the first is given?

*Answer:* Take $x\in B$. If $x\in A$: it is in $A\cap B=A\cap C$, so in C. If $x\notin A$: it is in $A\cup C$, so in C. The same the other way round: **yes**.

Only the first: **no** ($B=\varnothing$, $C=A$).

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--four-operations) · [P3](./03-practice.md#p3--in-exactly-one) · [P5](./03-practice.md#p5--de-morgan)

---

<a id="l3"></a>
## 3. Counting without counting twice

![3. Counting without counting twice](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$25$ children play cricket, $20$ football. Together $45$? Only if nobody plays both. Whoever plays both was counted **twice**. Take them away once.


**🤔 Think**

1. Two sets: add, subtract the common part once.
2. Three sets: add all; the pairs were counted twice: subtract them; now the middle has been counted $3-3=0$ times: add it once.
3. **Safest:** fill the regions of the picture, from the **middle outwards**.
4. "Only A" is not the same as "A".
5. Limits: the common part is at most the smaller set, and at least $n(A)+n(B)-n(U)$.

**⭐ Result**

$$\boxed{n(A\cup B)=n(A)+n(B)-n(A\cap B)}$$

$$\boxed{n(A\cup B\cup C)=\sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)}$$

**🔍 Test it**

Three equal sets: $3n-3n+n=n$. Correct.

**⚠️ A common wrong idea**

"$12$ like both tea and coffee" read as "only tea and coffee". If there is a third drink, these $12$ may include some who like all three.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do you begin with the middle region?

*Answer:* All other data contain it. Once you know it, you can subtract it from the pairs, then the pairs from the single ones.

**Step 1 (easy).** $40$ pupils: $25$ cricket, $20$ football, $5$ neither. How many play both?

*Answer:* Union $35$: $25+20-35=\mathbf{10}$.

**Step 2 (medium).** How many numbers from $1$ to $100$ are divisible by $2$ or $5$?

*Answer:* $50+20-10=\mathbf{60}$.

**Step 3 (hard).** $100$ people: tea $60$, coffee $50$, milk $40$; tea and coffee $25$, coffee and milk $20$, tea and milk $15$; all three $10$. How many like exactly one, and how many none?

*Answer:* Union $150-60+10=100$: none: $\mathbf0$.

Only pairs: $15$, $10$, $5$. Exactly one: $100-10-30=\mathbf{60}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--two-sports) · [M1](./02-solved-numericals.md#m1--three-subjects) · [M2](./02-solved-numericals.md#m2--smallest-and-largest-overlap) · [P4](./03-practice.md#p4--find-the-overlap) · [P16](./03-practice.md#p16--two-languages) · [P17](./03-practice.md#p17--at-least) · [P31](./03-practice.md#p31--three-or-seven-not-both) · [P44](./03-practice.md#p44--galaxies) · [A1](./02-solved-numericals.md#a1--numbers-that-escape)

---

<a id="l4"></a>
## 4. Pairs and relations

![4. Pairs and relations](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A seat in a cinema is (row, number). $(3,7)$ is not $(7,3)$. Pairs have an **order**. A **relation** is a list of allowed pairs, such as "is the brother of".


**🤔 Think**

1. $A\times B$: all pairs, first from A, second from B. $m\cdot n$ of them.
2. A relation is **any** subset of $A\times B$. So there are $2^{mn}$ relations.
3. Domain: all first partners that occur. Range: all second ones.
4. Inverse relation: turn every pair round.
5. On one set ask three questions. **Reflexive:** is each one related to itself? **Symmetric:** does it work backwards? **Transitive:** can you jump over the middle one?

**⭐ Result**

$$\boxed{n(A\times B)=mn\qquad\text{relations: }2^{mn}}$$

**🔍 Test it**

A with $2$, B with $1$ element: $2$ pairs, $4$ relations: none, first, second, both. Correct.

**⚠️ A common wrong idea**

"Symmetric and transitive, so also reflexive: from $(a,b)$ and $(b,a)$ follows $(a,a)$." Only if $a$ has a partner at all. A lonely element spoils it.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** "Is the brother of": reflexive, symmetric, transitive?

*Answer:* Not reflexive. Not symmetric (the other may be a girl). Not strictly transitive: Ram's brother's brother may be Ram himself.

**Step 1 (easy).** $A=\{1,2,3\}$, $B=\{a,b\}$. How many pairs, how many relations?

*Answer:* $\mathbf6$, $2^6=\mathbf{64}$.

**Step 2 (medium).** $(2x+y,\ x-y)=(8,1)$. Find $x$ and $y$.

*Answer:* Add: $3x=9$: $x=\mathbf3$, $y=\mathbf2$.

**Step 3 (hard).** On $\{1,2,3,4\}$: $R=\{(1,1),(2,2),(3,3),(4,4),(1,2),(2,3)\}$. What must be added at least to make it transitive? And to make it symmetric and transitive?

*Answer:* Transitive: $(1,2),(2,3)$ need $\mathbf{(1,3)}$.

Symmetric as well: $1$, $2$, $3$ all related: add $\mathbf{(1,3),(2,1),(3,2),(3,1)}$: four pairs.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--counting-relations) · [B7](./02-solved-numericals.md#b7--equal-pairs) · [P6](./03-practice.md#p6--order-matters) · [P7](./03-practice.md#p7--how-many-relations) · [P8](./03-practice.md#p8--turn-it-round) · [P15](./03-practice.md#p15--brothers) · [M10](./02-solved-numericals.md#m10--a-relation-with-no-luck)

---

<a id="l5"></a>
## 5. Sorting into drawers

![5. Sorting into drawers](./assets/learn/l5.webp)

🎬 **Moving picture.** The numbers fall into three drawers, by their remainder after division by 3. Each number has just one drawer.

![Moving picture: drawers](./assets/anim/drawers.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Sort socks by colour. Two socks are "alike" if they lie in the same drawer. Every relation with all three properties is such a sorting. And every sorting gives such a relation.


**🤔 Think**

1. **Equivalence relation:** reflexive + symmetric + transitive.
2. Then the set falls into **classes** (drawers): nobody is in two, nobody is left out.
3. So counting equivalence relations = counting the ways to form drawers.
4. Pairs in it: a drawer with $k$ elements gives $k^2$ pairs.
5. Counting others: on $n$ elements there are $n$ pairs $(a,a)$ and $n^2-n$ others. Reflexive: the $n$ are fixed: $2^{n^2-n}$. Symmetric: the others go in twos: $2^{n+(n^2-n)/2}$.

**⭐ Result**

$$\boxed{\text{equivalence relation}=\text{sorting into classes}\qquad n=1,2,3,4:\ 1,2,5,15}$$

**🔍 Test it**

Three elements: all together $1$, two and one $3$, all alone $1$: $5$. Correct.

**⚠️ A common wrong idea**

"$a$ is near to $b$" (difference at most $1$) looks like an equivalence. $1\sim2$, $2\sim3$, but not $1\sim3$: no drawers.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $a\sim b$ if $a-b$ is divisible by $5$. How many drawers, and in which is $-3$?

*Answer:* Five. $-3=-5+2$: in the drawer of $2$.

**Step 1 (easy).** Is $aRb\iff ab\gt0$ on the non-zero real numbers an equivalence? Which classes?

*Answer:* **Yes**: "same sign". Two classes: positive and negative.

**Step 2 (medium).** Is "$a$ divides $b$" on the natural numbers reflexive, symmetric, transitive?

*Answer:* **Reflexive** and **transitive**, **not** symmetric ($2$ divides $4$, but not the reverse).

**Step 3 (hard).** How many equivalence relations on $\{1,2,3,4\}$ contain the pair $(1,2)$?

*Answer:* $1$ and $2$ stick together: sort three things ($12$, $3$, $4$): $\mathbf5$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--checking-a-relation) · [M9](./02-solved-numericals.md#m9--remainders) · [P25](./03-practice.md#p25--divides) · [P26](./03-practice.md#p26--same-sign) · [P32](./03-practice.md#p32--one-pair-is-given) · [A2](./02-solved-numericals.md#a2--how-many-equivalence-relations) · [A13](./02-solved-numericals.md#a13--counting-special-relations)

---

<a id="l6"></a>
## 6. A function is a machine

![6. A function is a machine](./assets/learn/l6.webp)

🎬 **Moving picture.** A number goes in, exactly one comes out. The rule here: square it and add 1.

![Moving picture: machine](./assets/anim/machine.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Press a button of a drinks machine: one drink comes, always the same one for this button. Two buttons may give the same drink. But one button that gives sometimes tea, sometimes coffee, is **broken**.


**🤔 Think**

1. Each input has **exactly one** output. No input without output, none with two.
2. In the graph: every vertical line meets it at most once.
3. $f(3)$: put $3$ in everywhere where $x$ stands. $f(x+1)$: put the whole bracket in.
4. **Domain:** allowed inputs. **Codomain:** where the outputs may lie. **Range:** those that really come.
5. A rule may be hidden: $f(x)+2f\left(\frac1x\right)=3x$. Put $\frac1x$ for $x$: a second equation. Then solve for $f(x)$.

**⭐ Result**

$$\boxed{\text{function: each }x\in A\text{ has exactly one }f(x)\in B}$$

**🔍 Test it**

$x^2+y^2=25$: for $x=3$ both $y=4$ and $y=-4$: no function of $x$. The circle fails the vertical line. Correct.

**⚠️ A common wrong idea**

"$f(a+b)=f(a)+f(b)$". True only for very special functions like $f(x)=3x$. For $x^2$: $(1+1)^2=4$, not $2$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** May two inputs have the same output?

*Answer:* Yes. $f(x)=x^2$: $2$ and $-2$ give $4$. Only the reverse is forbidden.

**Step 1 (easy).** $f(x)=x^2-3x$. Find $f(-2)$ and $f(x+1)$.

*Answer:* $4+6=\mathbf{10}$. $(x+1)^2-3(x+1)=\mathbf{x^2-x-2}$.

**Step 2 (medium).** $f(x+y)=f(x)+f(y)$ and $f(1)=7$. Find $f(1)+f(2)+\dots+f(10)$.

*Answer:* $f(n)=7n$: $7\cdot55=\mathbf{385}$.

**Step 3 (hard).** $f(x)+2f\left(\frac1x\right)=3x$ for $x\ne0$. Find $f(2)$.

*Answer:* $x=2$: $f(2)+2f(\frac12)=6$. $x=\frac12$: $f(\frac12)+2f(2)=\frac32$.

First minus twice the second: $-3f(2)=3$: $f(2)=\mathbf{-1}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--function-or-not) · [B10](./02-solved-numericals.md#b10--using-a-formula) · [P42](./03-practice.md#p42--additive-function) · [A6](./02-solved-numericals.md#a6--a-function-hidden-in-an-equation)

---

<a id="l7"></a>
## 7. Four faces to know

![7. Four faces to know](./assets/learn/l7.webp)

🎬 **Moving picture.** x walks to the right. The floor stays on a step and then jumps. The rest x − [x] climbs and falls to zero again.

![Moving picture: floor](./assets/anim/floor.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You are $15.8$ years old and say "$15$". This is the **floor** $[x]$: the last whole number you have passed. The missing $0.8$ is the **fractional part** $\{x\}$.


**🤔 Think**

1. $|x|$: distance from $0$. $|x-3|$: distance from $3$. Never negative.
2. $[x]$: the greatest whole number not above $x$. For negative numbers go **left**: $[-1.3]=-2$.
3. $\{x\}=x-[x]$, always in $[0,1)$.
4. In equations with both: set $x=I+t$ with whole $I$ and $0\le t\lt1$. The limits for $t$ choose the $I$.
5. $[x]=n$ means $n\le x\lt n+1$. $[x+n]=[x]+n$ for whole $n$.

**⭐ Result**

$$\boxed{x-1\lt[x]\le x\qquad x=[x]+\{x\}\qquad0\le\{x\}\lt1}$$

**🔍 Test it**

$-1.3=-2+0.7$. Correct.

**⚠️ A common wrong idea**

"$[-1.3]=-1$, simply cut off the decimals." Cutting is right only for positive numbers.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is $[x]+[-x]=0$, and what else can it be?

*Answer:* $0$ for whole $x$. Otherwise $-1$: for $1.3$: $1+(-2)$.

**Step 1 (easy).** Find $[3.99]$, $[-3.01]$, $\{-3.25\}$, $|-7+4|$.

*Answer:* $\mathbf3$, $\mathbf{-4}$, $\mathbf{0.75}$, $\mathbf3$.

**Step 2 (medium).** Solve $[x]^2-5[x]+6=0$.

*Answer:* $[x]=2$ or $3$: $x\in\mathbf{[2,4)}$.

**Step 3 (hard).** Solve $4\{x\}=x+[x]$.

*Answer:* $4t=2I+t$: $t=\frac{2I}3$. $0\le t\lt1$: $I=0$ or $1$.

$x=\mathbf0$ or $x=1+\frac23=\mathbf{\frac53}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--greatest-integer) · [P14](./03-practice.md#p14--floor-values) · [P27](./03-practice.md#p27--squeezed-line) · [P41](./03-practice.md#p41--square-of-the-floor) · [A5](./02-solved-numericals.md#a5--fractional-parts) · [A10](./02-solved-numericals.md#a10--integer-and-fraction-in-one-equation)

---

<a id="l8"></a>
## 8. Domain: which inputs are allowed?

![8. Domain: which inputs are allowed?](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A machine has forbidden inputs. A calculator shows "error" for $\frac10$, $\sqrt{-4}$ and $\log0$. Only three guards stand at the door. Ask all of them.


**🤔 Think**

1. **Fraction:** below not $0$.
2. **Even root:** inside $\ge0$. If it stands below the line: $\gt0$.
3. **Logarithm** $\log_ag$: $g\gt0$, and base $a\gt0$, $a\ne1$.
4. Several guards: **all** must say yes: take the common part of the intervals.
5. Do not simplify first: $\frac{x^2-4}{x-2}$ still forbids $2$.

**⭐ Result**

$$\boxed{\frac1g:\ g\ne0\qquad\sqrt g:\ g\ge0\qquad\log_ag:\ g\gt0,\ a\gt0,\ a\ne1}$$

**🔍 Test it**

$\sqrt{x-1}+\sqrt{4-x}$: $x=2$ works, $x=5$ gives $\sqrt{-1}$. The rule: $[1,4]$. Correct.

**⚠️ A common wrong idea**

$x^2\ge9$ gives "$x\ge3$". The left arm is missing: also $x\le-3$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\frac1{\sqrt{|x|-x}}$: where is it defined?

*Answer:* $|x|\gt x$: only for negative $x$: $(-\infty,0)$.

**Step 1 (easy).** Find the domain of $\sqrt{2x-6}$ and of $\frac{x+1}{x^2-4}$.

*Answer:* $\mathbf{[3,\infty)}$. All real numbers except $\mathbf{\pm2}$.

**Step 2 (medium).** Find the domain of $\frac{\sqrt{9-x^2}}{x-1}$ and of $\log_{10}(x^2-3x+2)$.

*Answer:* $\mathbf{[-3,1)\cup(1,3]}$. $(x-1)(x-2)\gt0$: $\mathbf{(-\infty,1)\cup(2,\infty)}$.

**Step 3 (hard).** Find the domain of $\sqrt{\log_{1/2}(x-1)}$.

*Answer:* $x\gt1$. $\log_{1/2}(x-1)\ge0$: base below $1$ turns the sign: $x-1\le1$.

$\mathbf{(1,2]}$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--two-domains) · [M4](./02-solved-numericals.md#m4--root-and-fraction-together) · [M5](./02-solved-numericals.md#m5--logarithm-and-root) · [P9](./03-practice.md#p9--two-roots) · [P18](./03-practice.md#p18--bars-under-the-root) · [P19](./03-practice.md#p19--half-circle-with-a-gap) · [P33](./03-practice.md#p33--a-base-with-x) · [A4](./02-solved-numericals.md#a4--base-below-one)

---

<a id="l9"></a>
## 9. Range: which outputs really come?

![9. Range: which outputs really come?](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Domain asks the $x$-axis, range the $y$-axis: look from the side at the graph. Which heights are reached? The trick: take a height $y$ and ask if some $x$ gets there.


**🤔 Think**

1. **Simple blocks:** $x^2\ge0$, $|x|\ge0$, $-1\le\sin x\le1$. Build up step by step.
2. Quadratic: complete the square: $(x+1)^2+4\ge4$.
3. **Solve for** $x$: $y=\frac{x+1}{x-2}$ gives $x=\frac{2y+1}{y-1}$: only $y=1$ is impossible.
4. Quadratic over quadratic: multiply out, get a quadratic in $x$, demand $D\ge0$.
5. $a\sin x+b\cos x$ lies between $-\sqrt{a^2+b^2}$ and $\sqrt{a^2+b^2}$.
6. Careful with $\frac1{\ldots}$: $\frac1y$ of $[1,3]$ is $[\frac13,1]$. If $0$ lies inside, two pieces.

**⭐ Result**

$$\boxed{y\text{ is in the range}\iff f(x)=y\text{ has a solution in the domain}}$$

**🔍 Test it**

$\frac1{1+x^2}$: $1+x^2\ge1$: range $(0,1]$. $1$ at $x=0$, $0$ never. Correct.

**⚠️ A common wrong idea**

Forgetting the domain when squaring: $\sqrt{9-x^2}$ gives $y^2=9-x^2$, but $y\ge0$: only $[0,3]$, not $[-3,3]$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must one look separately at the $y$ for which the quadratic loses its $x^2$?

*Answer:* There it is a linear equation and $D$ says nothing. Put this $y$ in and see if an $x$ exists.

**Step 1 (easy).** Find the range of $x^2-4x+7$ and of $3-2\sin x$.

*Answer:* $(x-2)^2+3$: $\mathbf{[3,\infty)}$. $\mathbf{[1,5]}$.

**Step 2 (medium).** Find the range of $\frac{x}{x^2+1}$.

*Answer:* $yx^2-x+y=0$: $1-4y^2\ge0$: $\mathbf{\left[-\frac12,\frac12\right]}$ ($y=0$ comes from $x=0$).

**Step 3 (hard).** Find the range of $\frac{x^2-3x+4}{x^2+3x+4}$.

*Answer:* $(1-y)x^2-3(1+y)x+4(1-y)=0$. $D=9(1+y)^2-16(1-y)^2\ge0$: $(7y-1)(7-y)\ge0$.

$\mathbf{\left[\frac17,7\right]}$ ($y=1$ comes from $x=0$).

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--two-ranges) · [M6](./02-solved-numericals.md#m6--range-by-the-discriminant) · [M7](./02-solved-numericals.md#m7--quadratic-over-quadratic) · [M8](./02-solved-numericals.md#m8--cosine-in-the-denominator) · [P10](./03-practice.md#p10--upside-down) · [P20](./03-practice.md#p20--complete-the-square) · [P21](./03-practice.md#p21--two-distances) · [P22](./03-practice.md#p22--one-value-is-missing) · [P34](./03-practice.md#p34--fourth-power) · [P45](./03-practice.md#p45--integers-in-a-range) · [A8](./02-solved-numericals.md#a8--matching-ranges) · [A14](./02-solved-numericals.md#a14--every-real-value)

---

<a id="l10"></a>
## 10. One-one, onto, and how many functions

![10. One-one, onto, and how many functions](./assets/learn/l10.webp)

🎬 **Moving picture.** Arrows from three inputs. First two hit the same target, then all different, then every target is hit.

![Moving picture: arrows](./assets/anim/arrows.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Children choose chairs. **One-one:** no chair is taken twice. **Onto:** no chair stays empty. Both: each child has a chair and each chair a child. Only then can you go back without doubt.


**🤔 Think**

1. **One-one** (injective): different inputs, different outputs. Test: $f(a)=f(b)$ must force $a=b$. Graph: every horizontal line meets it at most once.
2. **Onto** (surjective): range = codomain.
3. Counting, $m$ inputs, $n$ outputs. Each input has $n$ choices: $n^m$.
4. One-one: $n(n-1)(n-2)\cdots$, $m$ factors. Impossible if $m\gt n$.
5. Onto: all minus those that miss a target, plus those that miss two …: $n^m-\binom n1(n-1)^m+\binom n2(n-2)^m-\cdots$

**⭐ Result**

$$\boxed{\text{all: }n^m\qquad\text{one-one: }\frac{n!}{(n-m)!}\qquad\text{onto (2 outputs): }2^m-2}$$

**🔍 Test it**

$m=n=3$, onto: $27-3\cdot8+3=6=3!$: here onto and one-one are the same. Correct.

**⚠️ A common wrong idea**

"$x^2$ is not one-one", without saying where. On $[0,\infty)$ it is. The domain belongs to the question.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is a function that always grows certainly one-one?

*Answer:* Of two inputs the larger has the larger output. So they cannot be equal.

**Step 1 (easy).** How many functions from $3$ to $4$ elements? How many are one-one?

*Answer:* $4^3=\mathbf{64}$. $4\cdot3\cdot2=\mathbf{24}$.

**Step 2 (medium).** Is $f(x)=\frac{x-1}{x+2}$ (on all $x\ne-2$, into $\mathbb R$) one-one? Onto?

*Answer:* $f=1-\frac3{x+2}$: equal values force equal $x$: **one-one**. $1$ is never reached: **not onto**.

**Step 3 (hard).** How many onto functions are there from $5$ elements to $3$?

*Answer:* $3^5-3\cdot2^5+3=243-96+3=\mathbf{150}$.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--one-one-and-onto) · [M13](./02-solved-numericals.md#m13--counting-functions) · [P23](./03-practice.md#p23--onto-two) · [P24](./03-practice.md#p24--no-two-alike) · [P38](./03-practice.md#p38--which-are-one-one) · [A3](./02-solved-numericals.md#a3--onto-functions) · [A7](./02-solved-numericals.md#a7--statements-about-one-function)

---

<a id="l11"></a>
## 11. One after the other, and back again

![11. One after the other, and back again](./assets/learn/l11.webp)

🎬 **Moving picture.** A point runs on the graph of f. Its mirror image in the line y = x runs on the graph of the inverse.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

First socks, then shoes. To undo it: first shoes off, then socks off. The **order turns round**. With functions it is just the same.


**🤔 Think**

1. $(g\circ f)(x)=g(f(x))$: the inner one works **first**.
2. The order matters: $(x+1)^2$ is not $x^2+1$.
3. **Inverse:** goes back. Exists only for one-one and onto.
4. To find it: write $y=f(x)$, solve for $x$.
5. Graph: $(a,b)$ becomes $(b,a)$: mirror in $y=x$.
6. Undoing two: $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$: shoes first.

**⭐ Result**

$$\boxed{(g\circ f)(x)=g(f(x))\qquad f^{-1}(f(x))=x\qquad(g\circ f)^{-1}=f^{-1}\circ g^{-1}}$$

**🔍 Test it**

$f=2x+3$, $f^{-1}=\frac{x-3}2$: $f(5)=13$, back: $5$. Correct.

**⚠️ A common wrong idea**

"$f^{-1}(x)=\frac1{f(x)}$". The $-1$ means "back", not "one over".

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where can $f$ and $f^{-1}$ meet, if $f$ always grows?

*Answer:* Only on the mirror $y=x$. So solve $f(x)=x$: much easier.

**Step 1 (easy).** $f=x^2$, $g=x+3$. Find $g(f(2))$ and $f(g(2))$.

*Answer:* $4+3=\mathbf7$. $5^2=\mathbf{25}$.

**Step 2 (medium).** Find the inverse of $f(x)=\frac{2x+1}{x-3}$.

*Answer:* $y(x-3)=2x+1$: $x(y-2)=3y+1$: $f^{-1}(x)=\mathbf{\frac{3x+1}{x-2}}$.

**Step 3 (hard).** $f(x)=\frac1{1-x}$. Find $f(f(x))$, $f(f(f(x)))$ and the value after $100$ times for $x=3$.

*Answer:* $f(f(x))=\frac{x-1}x$, $f(f(f(x)))=\mathbf x$: back after three steps.

$100=99+1$: $f(3)=\mathbf{-\frac12}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--which-comes-first) · [M12](./02-solved-numericals.md#m12--a-function-that-undoes-itself) · [P11](./03-practice.md#p11--undo-it) · [P12](./03-practice.md#p12--one-after-the-other) · [P28](./03-practice.md#p28--find-the-outer-function) · [P36](./03-practice.md#p36--a-new-variable) · [P40](./03-practice.md#p40--four-steps-and-back) · [P43](./03-practice.md#p43--neighbours-change-places) · [A9](./02-solved-numericals.md#a9--a-hundred-times)

---

<a id="l12"></a>
## 12. Mirrors, waves and rules with f

![12. Mirrors, waves and rules with f](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A butterfly is the same left and right: **even**. A propeller looks the same after half a turn: **odd**. A wave repeats: **periodic**. Whoever sees such a symmetry saves half of the work, or more.


**🤔 Think**

1. **Even:** $f(-x)=f(x)$: $x^2$, $\cos x$, $|x|$. **Odd:** $f(-x)=-f(x)$: $x^3$, $\sin x$.
2. Odd · odd = even, odd · even = odd. An odd function has $f(0)=0$ (if $0$ is allowed).
3. **Period** $T$: $f(x+T)=f(x)$, smallest positive $T$. $\sin x$: $2\pi$. $\tan x$, $\sin^2x$: $\pi$. $\{x\}$: $1$.
4. $f(kx)$ is squeezed: period $\frac T{|k|}$. A sum: LCM of the periods (sometimes it is even shorter: test it).
5. Sums with many terms: look for a pair rule like $f(x)+f(1-x)=1$. Then add first and last.

**⭐ Result**

$$\boxed{f(kx):\ \frac T{|k|}\qquad\text{sum: LCM}\qquad f(x)+f(1-x)=1\Rightarrow\text{pairs}}$$

**🔍 Test it**

$\sin2x+\sin3x$: periods $\pi$ and $\frac{2\pi}3$: LCM $2\pi$. Correct.

**⚠️ A common wrong idea**

"Every function is even or odd." Most are neither: $x^2+x$. (But each is a sum of an even and an odd one.)

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does $\sin x+\sin(\sqrt2x)$ have no period?

*Answer:* $2\pi$ and $\frac{2\pi}{\sqrt2}$ have no common multiple: the ratio is not a fraction.

**Step 1 (easy).** Even, odd or neither: $x\sin x$, $x^3+1$, $\frac{x}{x^2+1}$?

*Answer:* **Even**, **neither**, **odd**.

**Step 2 (medium).** Find the periods of $\cos4x$, $|\sin x|$ and $\{3x\}$.

*Answer:* $\mathbf{\frac\pi2}$, $\mathbf\pi$, $\mathbf{\frac13}$.

**Step 3 (hard).** $f(x)=\frac{4^x}{4^x+2}$. Find $f\left(\frac1{10}\right)+f\left(\frac2{10}\right)+\dots+f\left(\frac9{10}\right)$.

*Answer:* $f(1-x)=\frac{4}{4+2\cdot4^x}=\frac2{4^x+2}$. So $f(x)+f(1-x)=1$.

Four pairs and the middle $f(\frac12)=\frac12$: $\mathbf{4.5}$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--even-or-odd) · [M14](./02-solved-numericals.md#m14--brackets-that-are-not-brackets) · [M15](./02-solved-numericals.md#m15--periods) · [P13](./03-practice.md#p13--symmetry-check) · [P29](./03-practice.md#p29--three-periods) · [P35](./03-practice.md#p35--many-pairs) · [P39](./03-practice.md#p39--matching-periods) · [A11](./02-solved-numericals.md#a11--pairs-that-add-to-one) · [A15](./02-solved-numericals.md#a15--folding-twice)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
