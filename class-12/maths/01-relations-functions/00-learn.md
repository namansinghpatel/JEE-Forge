# Relations and Functions — Learn It Step by Step

> **Start here if the chapter is new for you.** From "who is related to whom?" to functions that undo themselves and equations with an unknown $f$.
> You need only: sets, simple equations, $n!$ and $\binom nk$. The Class 11 chapter Sets, Relations and Functions helps, but everything needed is said again.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [A relation is a table of ticks](#l1)
2. [Three questions: loops, two-way streets, short cuts](#l2)
3. [Equivalence: sorting into boxes](#l3) 🎬
4. [How many relations of each kind?](#l4) 🎬
5. [One-one: no collision](#l5) 🎬
6. [Onto: is everything reached?](#l6) 🎬
7. [Counting functions: pupils and lockers](#l7)
8. [Two machines in a row](#l8) 🎬
9. [Pieces and repetition](#l9) 🎬
10. [The way back: inverse function](#l10) 🎬
11. [Equations with an unknown f](#l11)
12. [Even, odd, periodic: symmetry works for you](#l12) 🎬
13. [Greatest integer and range](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. A relation is a table of ticks

![1. A relation is a table of ticks](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Four friends. Who likes whom? Draw a table: rows and columns are the names. A tick means "likes". That table **is** the relation. Nothing more, no formula needed.


**🤔 Think**

1. A pair $(a,b)$ is one cell of the table. A relation is **any** choice of cells.
2. $A$ with $m$ and $B$ with $n$ elements: $mn$ cells. Each is ticked or not: $2\cdot2\cdot2\cdots=2^{mn}$ relations.
3. On **one** set with $n$ elements: $n^2$ cells, $2^{n^2}$ relations.
4. $aRb$ is short for "$(a,b)$ is ticked". The order counts: $aRb$ is another cell than $bRa$.
5. No tick at all: empty relation. All ticked: universal. Only the diagonal: identity.

**⭐ Result**

$$\boxed{\text{relations from }A\text{ to }B:\ 2^{mn}\qquad\text{on one set}:\ 2^{n^2}}$$

**🔍 Test it**

One element: one cell, two relations: with and without tick. $2^1=2$. Correct.

**⚠️ A common wrong idea**

"$aRb$ is a number like $a\cdot b$." No, it is a statement. It is true or false.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** On $\{1,2,3\}$ let $aRb$ mean $a\lt b$. Which cells are ticked?

*Answer:* $(1,2)$, $(1,3)$, $(2,3)$: the triangle above the diagonal.

**Step 1 (easy).** How many relations are there on a set with $2$ elements?

*Answer:* $2^4=\mathbf{16}$.

**Step 2 (medium).** $A$ has $3$ elements. There are $4096$ relations from $A$ to $B$. How many elements has $B$?

*Answer:* $4096=2^{12}$, $3n=12$: $\mathbf4$.

**Step 3 (hard).** How many relations on $\{1,2,3\}$ contain $(1,2)$ but not $(2,1)$?

*Answer:* Two cells are fixed, $7$ are free: $2^7=\mathbf{128}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--how-many-relations) · [P1](./03-practice.md#p1--smaller-than)

---

<a id="l2"></a>
## 2. Three questions: loops, two-way streets, short cuts

![2. Three questions: loops, two-way streets, short cuts](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Draw each element as a dot and each pair as an arrow. Now ask: has **every** dot a loop? Is every street **two-way**? If I can walk $a\to b\to c$, is there a **direct** arrow $a\to c$?


**🤔 Think**

1. **Reflexive:** $aRa$ for all. A single missing loop spoils it.
2. **Symmetric:** each arrow has its partner back.
3. **Transitive:** each walk of two steps has a short cut.
4. Symmetric and transitive are **promises**: "if … then". If the "if" never happens, the promise is not broken. So $\{(1,2)\}$ is transitive.
5. Going there and back is also a walk: with $(1,2)$ and $(2,1)$, transitive demands $(1,1)$ and $(2,2)$.

**⭐ Result**

$$\boxed{aRa\qquad aRb\Rightarrow bRa\qquad aRb,\ bRc\Rightarrow aRc}$$

**🔍 Test it**

$a\le b$ on numbers: $2\le2$ yes. $2\le3$ but not $3\le2$: not symmetric. $2\le3\le5$, so $2\le5$ yes. Correct.

**⚠️ A common wrong idea**

"It worked for three examples, so it is transitive." Examples never prove **yes**. But one example proves **no**.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $aRb$ means "$a$ and $b$ differ by at most $1$". Why is it not transitive?

*Answer:* $1R2$ and $2R3$, but $1$ and $3$ differ by $2$. Small steps add up.

**Step 1 (easy).** $R=\{(1,1),(2,2),(1,2),(2,1)\}$ on $\{1,2\}$. Check the three questions.

*Answer:* Both loops, two-way, all short cuts: **all three**.

**Step 2 (medium).** The same $R$, but on $\{1,2,3\}$.

*Answer:* $(3,3)$ is missing: **not reflexive**, but symmetric and transitive.

**Step 3 (hard).** On $\mathbb R$: $aRb$ if $a-b+\sqrt3$ is irrational. Check the three questions.

*Answer:* $a=b$: $\sqrt3$ is irrational: **reflexive**.

$a=\sqrt3$, $b=0$: $2\sqrt3$ yes. Back: $-\sqrt3+\sqrt3=0$ no: **not symmetric**.

$a=\sqrt3$, $b=1$, $c=2\sqrt3$: $2\sqrt3-1$ yes; $1-\sqrt3$ yes; $\sqrt3-2\sqrt3+\sqrt3=0$ no: **not transitive**.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--three-tests) · [B4](./02-solved-numericals.md#b4--perpendicular-lines) · [P1](./03-practice.md#p1--smaller-than) · [P2](./03-practice.md#p2--one-pair) · [P3](./03-practice.md#p3--brothers) · [P16](./03-practice.md#p16--difference-at-most-2) · [M1](./02-solved-numericals.md#m1--nearly-an-equivalence) · [A6](./02-solved-numericals.md#a6--matching-relations)

---

<a id="l3"></a>
## 3. Equivalence: sorting into boxes

![3. Equivalence: sorting into boxes](./assets/learn/l3.webp)

🎬 **Moving picture.** Numbers fall into four boxes by their remainder. Two numbers are related exactly when they lie in the same box.

![Moving picture: classes](./assets/anim/classes.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Sort socks by colour. "Has the same colour as": loop yes, two-way yes, short cut yes. The other way round: whenever all three answers are yes, **there are boxes**.


**🤔 Think**

1. Take an element $a$ and collect all related to it: the **class** $[a]$.
2. Take $b$ in this class. Then $[b]=[a]$: with two-way streets and short cuts everything in the box is joined to everything.
3. So two classes are either the same box or have nothing in common.
4. Nobody is left out: each has its loop, so each is in its own class.
5. Count pairs by boxes: a box with $k$ elements holds $k^2$ pairs.

**⭐ Result**

$$\boxed{\text{equivalence relation}\iff\text{sorting into boxes}\qquad\text{pairs}=\sum k^2}$$

**🔍 Test it**

$\{1,2\}$ and $\{3\}$: pairs $(1,1),(1,2),(2,1),(2,2),(3,3)$: $5=2^2+1^2$. Correct.

**⚠️ A common wrong idea**

"$[2]$ and $[7]$ look different, so they are different classes." With remainder $5$ they are the same box. A box has many names.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which boxes belong to the identity relation, and which to the universal relation?

*Answer:* Identity: everybody alone. Universal: one big box.

**Step 1 (easy).** $a-b$ divisible by $4$. In which box is $-3$?

*Answer:* $-3=4\cdot(-1)+1$: with $1$, $5$, $9$: **remainder** $\mathbf1$.

**Step 2 (medium).** Smallest equivalence relation on $\{1,2,3,4,5\}$ with $(1,2)$, $(2,4)$, $(3,5)$: how many pairs?

*Answer:* Boxes $\{1,2,4\}$, $\{3,5\}$: $9+4=\mathbf{13}$.

**Step 3 (hard).** On pairs of natural numbers: $(a,b)R(c,d)$ if $ad=bc$. Show that it is an equivalence relation. What is a class?

*Answer:* $ad=bc$ means $\frac ab=\frac cd$: "has the same value as". So all three hold.

A class is **one fraction** with all its ways of writing: $\frac12,\frac24,\frac36,\ldots$

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--remainders) · [P4](./03-practice.md#p4--class-of-4) · [P17](./03-practice.md#p17--size-of-the-relation) · [M2](./02-solved-numericals.md#m2--smallest-equivalence) · [P31](./03-practice.md#p31--true-statements)

---

<a id="l4"></a>
## 4. How many relations of each kind?

![4. How many relations of each kind?](./assets/learn/l4.webp)

🎬 **Moving picture.** Diagonal cells are ticked one by one. Mirror cells are always ticked in pairs.

![Moving picture: cells](./assets/anim/cells.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Go back to the table of ticks. Each property says which cells you may still choose **freely**. Count the free choices, multiply twos.


**🤔 Think**

1. $n$ cells lie on the diagonal, $n^2-n$ outside. They form $\frac{n(n-1)}2$ mirror pairs.
2. **Reflexive:** the diagonal is fixed. The rest is free: $2^{n^2-n}$.
3. **Symmetric:** mirror cells are equal: one choice for each pair, plus the diagonal: $2^{n+\frac{n(n-1)}2}$.
4. **Antisymmetric** (never both of a mirror pair): $3$ choices for each pair: none, one, the other.
5. **Equivalence:** count the ways to sort into boxes: $1,2,5,15,52$.

**⭐ Result**

$$\boxed{\text{reflexive }2^{n^2-n}\qquad\text{symmetric }2^{\frac{n(n+1)}2}\qquad\text{both }2^{\frac{n(n-1)}2}}$$

**🔍 Test it**

$n=2$, symmetric: $2^3=8$. List: diagonal $4$ ways, pair $2$ ways. $8$. Correct.

**⚠️ A common wrong idea**

"Not symmetric means antisymmetric." The identity is **both**. And a relation with $(1,2),(2,1),(1,3)$ is neither.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is there no box formula like $2^{\ldots}$ for equivalence relations?

*Answer:* The choices depend on each other: ticking $(1,2)$ and $(2,3)$ forces $(1,3)$.

**Step 1 (easy).** How many reflexive relations are there on $4$ elements?

*Answer:* $2^{16-4}=\mathbf{4096}$.

**Step 2 (medium).** In how many ways can $4$ elements be sorted into exactly $2$ boxes?

*Answer:* $3+1$: $4$ ways. $2+2$: $3$ ways. Together $\mathbf7$.

**Step 3 (hard).** How many relations on $\{1,2,3\}$ are symmetric, contain $(1,2)$, and are not reflexive?

*Answer:* Free: $3$ diagonal cells and $2$ mirror pairs: $2^5=32$.

Reflexive ones among them: $2^2=4$. $32-4=\mathbf{28}$.

</details>

🎯 **More of this kind:** [P5](./03-practice.md#p5--reflexive-ones) · [P18](./03-practice.md#p18--symmetric-ones) · [M3](./02-solved-numericals.md#m3--counting-boxes) · [A13](./02-solved-numericals.md#a13--not-quite) · [P32](./03-practice.md#p32--neither-the-one-nor-the-other)

---

<a id="l5"></a>
## 5. One-one: no collision

![5. One-one: no collision](./assets/learn/l5.webp)

🎬 **Moving picture.** A horizontal line moves. Left it meets the graph once, right twice.

![Moving picture: hline](./assets/anim/hline.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Each pupil gets one locker: that is a function. **One-one:** no locker is shared. If I know the locker, I know the pupil.


**🤔 Think**

1. Function: every input has exactly one output. (Vertical line: at most one point.)
2. One-one: every output comes from at most one input. (**Horizontal** line: at most one point.)
3. To prove **yes**: write $f(x_1)=f(x_2)$ and calculate until $x_1=x_2$. Or show: always rising, or always falling.
4. To prove **no**: name two inputs with one output.
5. Derivative: $f'(x)\ge0$ everywhere, zero only at single points: rising. For $x^3$ the single zero at $0$ does no harm.
6. Do not use $f'$ across a gap: $\tan x$ rises on every piece, but repeats.

**⭐ Result**

$$\boxed{f(x_1)=f(x_2)\ \Rightarrow\ x_1=x_2}$$

**🔍 Test it**

$x|x|$: right $x^2$, left $-x^2$: rises everywhere: one-one, although $x^2$ is not. Values: $f(-2)=-4$, $f(2)=4$. Correct.

**⚠️ A common wrong idea**

"$f(x)=x^3-x$ is one-one, because odd powers are." $f(0)=f(1)=0$. Two inputs, one output.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is an even function never one-one (if the domain has more than $0$)?

*Answer:* $f(-x)=f(x)$: $x$ and $-x$ collide.

**Step 1 (easy).** Is $f(x)=\frac{2x}{x-1}$ one-one?

*Answer:* $2x_1(x_2-1)=2x_2(x_1-1)$ gives $x_1=x_2$: **yes**.

**Step 2 (medium).** For which $k$ is $x^3+kx$ one-one on $\mathbb R$?

*Answer:* $3x^2+k\ge0$ for all $x$: $\mathbf{k\ge0}$.

**Step 3 (hard).** For which $a$ is $f(x)=x^3+ax^2+(a+6)x$ one-one on $\mathbb R$?

*Answer:* $3x^2+2ax+a+6\ge0$: $4a^2-12(a+6)\le0$: $a^2-3a-18\le0$: $\mathbf{-3\le a\le6}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--next-number) · [P6](./03-practice.md#p6--square-function) · [P7](./03-practice.md#p7--third-power) · [P19](./03-practice.md#p19--fraction) · [M5](./02-solved-numericals.md#m5--cubic-without-a-turn) · [A5](./02-solved-numericals.md#a5--bent-line) · [A14](./02-solved-numericals.md#a14--line-with-waves) · [P33](./03-practice.md#p33--rising-cubic)

---

<a id="l6"></a>
## 6. Onto: is everything reached?

![6. Onto: is everything reached?](./assets/learn/l6.webp)

🎬 **Moving picture.** The same curve, three codomains. Onto means that no height of the marked strip stays empty.

![Moving picture: onto](./assets/anim/onto.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Same lockers. **Onto:** no locker stays empty. This depends on how many lockers stand in the room, not on the pupils. So always read what stands to the right of the arrow $\to$.


**🤔 Think**

1. $f:A\to B$. $B$ is the **codomain**: what is allowed. The **range**: what is really reached.
2. Onto: range = $B$.
3. Test: take any $y\in B$. Solve $y=f(x)$. Is there a solution, and does it lie in $A$?
4. Make any function onto: write the range as codomain.
5. Both one-one and onto: **bijective**. Then every $y$ has exactly one $x$, and there is a way back.

**⭐ Result**

$$\boxed{\text{onto}\iff\text{range}=\text{codomain}}$$

**🔍 Test it**

$f:\mathbb N\to\mathbb N$, $f(n)=2n$: is $3$ reached? No. Not onto. As $f:\mathbb N\to\{2,4,6,\ldots\}$: onto. Correct.

**⚠️ A common wrong idea**

"$x^2$ from $\mathbb R$ to $\mathbb R$ is onto." Nobody has the square $-1$. (This mistake stands in the coaching notes.)

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a function from $3$ elements onto $5$ elements exist?

*Answer:* No. Three inputs give at most three outputs.

**Step 1 (easy).** Is $f:\mathbb R\to\mathbb R$, $f(x)=5-2x$ onto?

*Answer:* $x=\frac{5-y}2$ exists for every $y$: **yes**.

**Step 2 (medium).** $f:\mathbb R\setminus\{3\}\to\mathbb R\setminus\{k\}$, $f(x)=\frac{x-2}{x-3}$ shall be onto. Find $k$.

*Answer:* $x=\frac{3y-2}{y-1}$: only $y=1$ is missing: $\mathbf{k=1}$.

**Step 3 (hard).** $f:\mathbb R\to[a,b]$, $f(x)=\sin x-\sqrt3\cos x+1$ is onto. Find $a$ and $b$.

*Answer:* $2\sin(x-60^\circ)+1$: from $-1$ to $3$: $\mathbf{a=-1}$, $\mathbf{b=3}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--straight-line) · [P8](./03-practice.md#p8--make-it-onto) · [P20](./03-practice.md#p20--even-and-odd-numbers) · [M4](./02-solved-numericals.md#m4--squeezed-line) · [P38](./03-practice.md#p38--which-must-hold)

---

<a id="l7"></a>
## 7. Counting functions: pupils and lockers

![7. Counting functions: pupils and lockers](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$m$ pupils, $n$ lockers. All functions: each pupil chooses freely. One-one: each must take one that is still free. Onto: no locker may stay empty.


**🤔 Think**

1. All: $n\cdot n\cdot n\cdots=n^m$. (Lockers to the power of pupils.)
2. One-one: $n(n-1)(n-2)\cdots$ with $m$ factors.
3. Onto: count all, take away those with an empty locker. Whoever has **two** empty lockers was taken away twice: add back.
4. Rising, $f(1)\lt f(2)\lt\ldots$: only **choose** the outputs, the order is then fixed: $\binom nm$.
5. $m=n$ and finite: one-one and onto are the same thing, $n!$.

**⭐ Result**

$$\boxed{n^m\qquad\frac{n!}{(n-m)!}\qquad n^m-\binom n1(n-1)^m+\binom n2(n-2)^m-\cdots}$$

**🔍 Test it**

$m=3$, $n=2$, onto: $8-2=6$. By hand: one locker gets two of three pupils ($3$ ways), which locker ($2$ ways): $6$. Correct.

**⚠️ A common wrong idea**

"Onto: first give one pupil to each locker, then the rest freely." Then the same function is counted several times.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the number of functions $n^m$ and not $m^n$?

*Answer:* The inputs choose. $m$ choices, each from $n$ possibilities.

**Step 1 (easy).** Functions from $4$ to $3$ elements: how many in all, how many one-one?

*Answer:* $3^4=\mathbf{81}$; $\mathbf0$ (too few lockers).

**Step 2 (medium).** Onto functions from $4$ to $3$ elements?

*Answer:* $81-3\cdot16+3=\mathbf{36}$.

**Step 3 (hard).** How many functions $f:\{1,2,3,4\}\to\{1,\ldots,6\}$ satisfy $f(1)\le f(2)\le f(3)\le f(4)$?

*Answer:* Choose $4$ of $6$ with repetition: $\binom{6+4-1}4=\binom94=\mathbf{126}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--counting-functions) · [B10](./02-solved-numericals.md#b10--onto-two) · [P9](./03-practice.md#p9--two-to-four) · [P10](./03-practice.md#p10--same-size) · [P21](./03-practice.md#p21--onto-from-six) · [P34](./03-practice.md#p34--rising-values) · [P35](./03-practice.md#p35--sum-of-values) · [M6](./02-solved-numericals.md#m6--onto-three) · [M15](./02-solved-numericals.md#m15--nobody-at-home) · [A4](./02-solved-numericals.md#a4--twice-gives-back)

---

<a id="l8"></a>
## 8. Two machines in a row

![8. Two machines in a row](./assets/learn/l8.webp)

🎬 **Moving picture.** The same two machines in different order. 2 becomes 7 or 25.

![Moving picture: chain](./assets/anim/chain.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$g(f(x))$: $x$ goes **first** into $f$, because $f$ stands nearest to $x$. What comes out goes into $g$. Read from right to left.


**🤔 Think**

1. $(g\circ f)(x)=g(f(x))$.
2. The order counts: square then add $3$ is not add $3$ then square.
3. **Domain:** $x$ must pass the first door (domain of $f$), and $f(x)$ the second (domain of $g$).
4. Which of the two is responsible? What $f$ throws together, $g$ cannot separate. So $g\circ f$ one-one forces $f$ one-one.
5. The last output comes from $g$. So $g\circ f$ onto forces $g$ onto.
6. To find an unknown outer function: write everything with $t=f(x)$.

**⭐ Result**

$$\boxed{(g\circ f)(x)=g(f(x)):\ \text{first }f,\text{ then }g}$$

**🔍 Test it**

$f(x)=\sqrt x$, $g(x)=x^2$: $g(f(x))=x$, but only for $x\ge0$. The first door is still there. Correct.

**⚠️ A common wrong idea**

"Simplify first, then find the domain." The simplified formula has forgotten the first door.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $g\circ f$ is one-one. Must $g$ be one-one?

*Answer:* No. $g$ may collide at values that $f$ never delivers.

**Step 1 (easy).** $f(x)=2x-1$, $g(x)=x^2+1$. Find $g(f(3))$ and $f(g(3))$.

*Answer:* $g(5)=\mathbf{26}$; $f(10)=\mathbf{19}$.

**Step 2 (medium).** $f(x)=\sqrt{x+2}$, $g(x)=\frac1{x-3}$. Find the domain of $g\circ f$.

*Answer:* $x\ge-2$ and $\sqrt{x+2}\ne3$, so $x\ne7$: $\mathbf{[-2,7)\cup(7,\infty)}$.

**Step 3 (hard).** $f(x+\frac1x)=x^3+\frac1{x^3}$. Find $f(x)$ and $f(4)$.

*Answer:* $t=x+\frac1x$: $t^3=x^3+\frac1{x^3}+3t$. So $f(t)=\mathbf{t^3-3t}$ (for $|t|\ge2$), $f(4)=\mathbf{52}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--order-matters) · [B13](./02-solved-numericals.md#b13--domain) · [P11](./03-practice.md#p11--inside-out) · [P12](./03-practice.md#p12--with-itself) · [P22](./03-practice.md#p22--domain-of-a-chain) · [M7](./02-solved-numericals.md#m7--domain-of-a-double-root) · [M13](./02-solved-numericals.md#m13--find-the-outer-function) · [P36](./03-practice.md#p36--absolute-twice)

---

<a id="l9"></a>
## 9. Pieces and repetition

![9. Pieces and repetition](./assets/learn/l9.webp)

🎬 **Moving picture.** The value 3 goes round and round: after three steps it is back.

![Moving picture: cycle](./assets/anim/cycle.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Some machines, used again and again, come back to the start. $3\to-\frac12\to\frac23\to3$. If you know the length of the round, $2026$ steps are as easy as one.


**🤔 Think**

1. $f$ given in pieces: for $f(f(x))$ split the $x$-axis twice. First by the piece of the **inner** function, then ask: in which piece lies the **result**?
2. Write a small table: interval of $x$, value $f(x)$, interval of $f(x)$, value $f(f(x))$.
3. Repetition: calculate $f_2$, $f_3$ until $x$ appears.
4. Length of the round $k$: divide the number of steps by $k$, only the remainder counts.
5. Some repeated machines do not come back but run to a fixed value: $x=f(x)$. So computers solve equations.

**⭐ Result**

$$\boxed{f_k(x)=x\ \Rightarrow\ f_N=f_{\text{remainder of }N:k}}$$

**🔍 Test it**

$f(x)=5-x$: $f(f(x))=5-(5-x)=x$: round of length $2$. $f_{101}=f_1$. Correct.

**⚠️ A common wrong idea**

Taking the case limits of $x$ also for $f(x)$. For $x=0.5$ the value $f(x)=1+x$ lies already in another piece.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f(x)=x+1$. Does it have a round?

*Answer:* No, it runs away: $f_n(x)=x+n$.

**Step 1 (easy).** $f(x)=\frac1x$. Find $f_{2027}(4)$.

*Answer:* Round of length $2$, remainder $1$: $\mathbf{\frac14}$.

**Step 2 (medium).** $f(x)=\frac{x-1}{x+1}$. Find the length of the round.

*Answer:* $f_2(x)=\frac{(x-1)-(x+1)}{(x-1)+(x+1)}=-\frac1x$. Twice this: $f_4(x)=x$: $\mathbf4$.

**Step 3 (hard).** $f(x)=2x$ for $0\le x\le\frac12$, $f(x)=2-2x$ for $\frac12\lt x\le1$. How many solutions has $f(f(x))=\frac12$?

*Answer:* $f(y)=\frac12$: $y=\frac14$ or $\frac34$. Each height below $1$ is reached twice: $\frac18,\frac78$ and $\frac38,\frac58$.

$\mathbf4$ solutions.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--three-times) · [A7](./02-solved-numericals.md#a7--pieces-inside-pieces) · [A9](./02-solved-numericals.md#a9--two-thousand-times) · [P39](./03-practice.md#p39--growing-steps) · [P45](./03-practice.md#p45--keplers-equation)

---

<a id="l10"></a>
## 10. The way back: inverse function

![10. The way back: inverse function](./assets/learn/l10.webp)

🎬 **Moving picture.** Each point (a, b) of f has a partner (b, a). Together they draw the inverse.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put on socks, then shoes. Back: shoes first. An inverse undoes a function, step by step and in **reverse order**. It exists only if each output knows its input: one-one and onto.


**🤔 Think**

1. $f^{-1}(b)=a$ means the same as $f(a)=b$. To find a single value, only ask: which $x$ gives $b$?
2. Formula: write $y=f(x)$, solve for $x$, rename.
3. The pair $(a,b)$ becomes $(b,a)$: mirror in the line $y=x$. Domain and range change places.
4. Not one-one? **Cut the domain**: $x^2-4x+7$ on $[2,\infty)$. The cut decides the sign of the root: $x=2+\sqrt{y-3}$.
5. $f(x)=f^{-1}(x)$ with **rising** $f$: the graphs can meet only on the mirror. So solve $f(x)=x$.

**⭐ Result**

$$\boxed{f^{-1}(f(x))=x\qquad(g\circ f)^{-1}=f^{-1}\circ g^{-1}}$$

**🔍 Test it**

$f(x)=\frac{2x+1}{x-3}$, $f^{-1}(x)=\frac{3x+1}{x-2}$. $f(4)=9$. Back: $\frac{28}7=4$. Correct.

**⚠️ A common wrong idea**

"$f^{-1}(x)=\frac1{f(x)}$." The inverse of $2x$ is $\frac x2$, not $\frac1{2x}$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can the graphs of a rising $f$ and its inverse not meet beside the mirror?

*Answer:* Suppose $(a,b)$ with $a\lt b$ lies on both. Then $f(a)=b$ and $f(b)=a$. So the larger input has the smaller output: not rising.

**Step 1 (easy).** $f(x)=x^5+x$. Find $f^{-1}(2)$.

*Answer:* $1^5+1=2$: $\mathbf1$.

**Step 2 (medium).** $f:(-\infty,1]\to[2,\infty)$, $f(x)=x^2-2x+3$. Find $f^{-1}(x)$.

*Answer:* $(x-1)^2=y-2$, left of $1$: $x=1-\sqrt{y-2}$: $\mathbf{f^{-1}(x)=1-\sqrt{x-2}}$.

**Step 3 (hard).** $f(x)=x^3$. Solve $f(x)=f^{-1}(x)$.

*Answer:* Rising: $x^3=x$: $\mathbf{x=-1,0,1}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--inverse-of-a-fraction) · [P13](./03-practice.md#p13--root-and-square) · [P23](./03-practice.md#p23--its-own-partner) · [P24](./03-practice.md#p24--exponential) · [P25](./03-practice.md#p25--value-of-the-inverse) · [M8](./02-solved-numericals.md#m8--inverse-with-a-logarithm) · [A1](./02-solved-numericals.md#a1--meeting-its-inverse) · [A15](./02-solved-numericals.md#a15--how-bright-is-the-sun) · [P37](./03-practice.md#p37--falling-and-its-inverse)

---

<a id="l11"></a>
## 11. Equations with an unknown f

![11. Equations with an unknown f](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Here $f$ itself is wanted. The rule holds for **all** $x$. So you may put in what you like: $0$, $1$, $-x$, $\frac1x$. Each choice gives a new clue.


**🤔 Think**

1. Put in $x=y=0$: often gives $f(0)$. Then $y=-x$: even or odd?
2. Whole numbers: $f(x+y)=f(x)+f(y)$ gives $f(2)=2f(1)$, $f(3)=3f(1)$: a straight line $kx$. $f(x+y)=f(x)f(y)$ gives $f(1)^n$: a power $a^x$.
3. $f(x)$ and $f\left(\frac1x\right)$ in one equation: replace $x$ by $\frac1x$. Now two equations, two unknowns. The same with $-x$ or $a-x$.
4. Long sums: look for a partner. For $f(x)=\frac{4^x}{4^x+2}$: $f(x)+f(1-x)=1$. Then add first and last.
5. Polynomial with $f(x)f\left(\frac1x\right)=f(x)+f\left(\frac1x\right)$: write $(f(x)-1)\left(f\left(\frac1x\right)-1\right)=1$. Only $f(x)-1=\pm x^n$ does it.

**⭐ Result**

$$\boxed{f(x+y)=f(x)+f(y):\ kx\qquad f(x+y)=f(x)f(y):\ a^x\qquad f(xy)=f(x)+f(y):\ k\ln x}$$

**🔍 Test it**

$2^{x+y}=2^x\cdot2^y$. $\ln(xy)=\ln x+\ln y$. $5(x+y)=5x+5y$. Correct. (For all real $x$ one needs $f$ to be continuous.)

**⚠️ A common wrong idea**

Putting in $x=0$ when $\frac1x$ stands there. Check first which values are allowed.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f(x+y)=f(x)f(y)$ and $f(3)=0$. What is $f(x)$?

*Answer:* $f(x)=f(x-3)\cdot f(3)=0$ everywhere.

**Step 1 (easy).** $f(x+y)=f(x)+f(y)$, $f(2)=10$. Find $f(7)$.

*Answer:* $f(1)=5$: $\mathbf{35}$.

**Step 2 (medium).** $3f(x)+f(2-x)=x$. Find $f(x)$.

*Answer:* $x\to2-x$: $3f(2-x)+f(x)=2-x$. Three times the first minus this: $8f(x)=4x-2$.

$f(x)=\mathbf{\frac{2x-1}4}$.

**Step 3 (hard).** $f(x)+f\left(\frac{x-1}x\right)=1+x$ for $x\ne0,1$. Find $f(2)$.

*Answer:* $x\to\frac{x-1}x$ has a round of length $3$: $2\to\frac12\to-1\to2$.

$f(2)+f(\frac12)=3$, $f(\frac12)+f(-1)=\frac32$, $f(-1)+f(2)=0$.

$2f(2)=3-\frac32+0$: $f(2)=\mathbf{\frac34}$.

</details>

🎯 **More of this kind:** [P14](./03-practice.md#p14--one-value) · [P26](./03-practice.md#p26--minus-x) · [P27](./03-practice.md#p27--product-rule) · [M9](./02-solved-numericals.md#m9--swap-x-and-1x) · [M10](./02-solved-numericals.md#m10--adding-up) · [A2](./02-solved-numericals.md#a2--pairs-that-add-to-one) · [A3](./02-solved-numericals.md#a3--polynomial-with-a-mirror) · [A8](./02-solved-numericals.md#a8--two-shifted-arguments) · [P40](./03-practice.md#p40--two-variables)

---

<a id="l12"></a>
## 12. Even, odd, periodic: symmetry works for you

![12. Even, odd, periodic: symmetry works for you](./assets/learn/l12.webp)

🎬 **Moving picture.** Two mirrors throw the pattern to and fro. After 2(b − a) it repeats.

![Moving picture: period](./assets/anim/period.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Stand between two mirrors: you see yourself again and again, at equal distances. In the same way two mirror lines of a graph force it to **repeat**.


**🤔 Think**

1. Even: $f(-x)=f(x)$, mirror line $x=0$. Odd: $f(-x)=-f(x)$, half turn about the origin.
2. Mirror line at $a$: $f(a+x)=f(a-x)$, or $f(2a-x)=f(x)$.
3. Two mirrors $a$ and $b$: $x\to2a-x\to2b-(2a-x)=x+2(b-a)$. So the period is $2(b-a)$.
4. A mirror **line** and a turning **centre**: the first round brings a minus sign, the second removes it: $4|a-b|$.
5. $f(x+2)=-f(x)$: twice gives $f(x+4)=f(x)$.
6. Squeezing: $f(3x)$ repeats three times as fast.

**⭐ Result**

$$\boxed{\text{two lines: }2|a-b|\qquad\text{line and centre: }4|a-b|\qquad f(ax+b):\ \frac T{|a|}}$$

**🔍 Test it**

$\cos x$: mirror lines $0$ and $\pi$: period $2\pi$. Centre $\frac\pi2$ and line $0$: $4\cdot\frac\pi2=2\pi$. Correct.

**⚠️ A common wrong idea**

"$\sin x+\sin\pi x$ is periodic, because both parts are." $2\pi$ and $2$ have no common multiple.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which functions are even **and** odd?

*Answer:* $f(x)=-f(x)$: only $f=0$.

**Step 1 (easy).** Even, odd or neither: $x^2\sin x$, $2^x+2^{-x}$, $x^2+x$?

*Answer:* **Odd, even, neither**.

**Step 2 (medium).** Find the period of $\sin\frac{\pi x}2+\cos\frac{\pi x}3$.

*Answer:* $4$ and $6$: $\mathbf{12}$.

**Step 3 (hard).** $f$ is odd and $f(1+x)=f(1-x)$, $f(1)=5$. Find $f(1)+f(2)+\dots+f(50)$.

*Answer:* Centre $0$, line $1$: period $4$. $f(1)=5$, $f(2)=f(0)=0$, $f(3)=f(-1)=-5$, $f(4)=0$. Four terms add to $0$.

$50=48+2$: $f(49)+f(50)=\mathbf5$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--even-or-odd) · [B12](./02-solved-numericals.md#b12--common-period) · [P15](./03-practice.md#p15--odd-at-zero) · [P28](./03-practice.md#p28--period-of-a-cosine-square) · [P41](./03-practice.md#p41--quotient-rule) · [P42](./03-practice.md#p42--line-and-centre) · [M12](./02-solved-numericals.md#m12--hidden-periods) · [A12](./02-solved-numericals.md#a12--between-two-mirrors)

---

<a id="l13"></a>
## 13. Greatest integer and range

![13. Greatest integer and range](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$[x]$ is the floor of the storey you stand on. $\{x\}$ is how high you stand above this floor, always less than one storey. $-2.3$: storey $-3$, height $0.7$.


**🤔 Think**

1. $x=[x]+\{x\}$ with a whole number and a rest $0\le\{x\}\lt1$.
2. Equations: put $x=I+f$. Solve for $f$. The limits $0\le f\lt1$ leave only a few whole $I$.
3. $[\ldots]=3$ means $3\le\ldots\lt4$: an interval, not a point.
4. **Range** by solving for $x$: which $y$ allow a real $x$? For a quadratic: $D\ge0$. Look at the $y$ where $x^2$ disappears separately.
5. **Range** with a root $\sqrt{a^2-x^2}$: put $x=a\sin\theta$, and remember that the root is not negative.

**⭐ Result**

$$\boxed{x=I+f,\ 0\le f\lt1\qquad\text{range}:\ y\text{ for which }y=f(x)\text{ can be solved}}$$

**🔍 Test it**

$4\{x\}=x+[x]$, solution $\frac53$: left $4\cdot\frac23=\frac83$. Right $\frac53+1=\frac83$. Correct.

**⚠️ A common wrong idea**

"$[-2.3]=-2$." The floor lies **below**: $-3$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $[2x]=2[x]$?

*Answer:* Only if $\{x\}\lt\frac12$. For $x=1.7$: $[3.4]=3$, but $2\cdot1=2$.

**Step 1 (easy).** Solve $[x-1]=4$.

*Answer:* $4\le x-1\lt5$: $\mathbf{[5,6)}$.

**Step 2 (medium).** Find the range of $\frac{2x}{1+x^2}$ and of $\frac{x^2}{1+x^2}$.

*Answer:* $yx^2-2x+y=0$: $4-4y^2\ge0$: $\mathbf{[-1,1]}$. $1-\frac1{1+x^2}$: $\mathbf{[0,1)}$.

**Step 3 (hard).** Solve $x^2-3[x]+2=0$.

*Answer:* $x^2=3I-2$ with $I=[x]$, so $I^2\le3I-2\lt(I+1)^2$ (for $I\ge1$). Left: $(I-1)(I-2)\le0$: $I=1$ or $2$.

$I=1$: $x^2=1$: $x=1$. $I=2$: $x^2=4$: $x=2$. **Solutions** $\mathbf{1}$ **and** $\mathbf2$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--range-of-a-parabola) · [P29](./03-practice.md#p29--range-of-a-fraction) · [P30](./03-practice.md#p30--whole-part) · [P43](./03-practice.md#p43--three-roots) · [P44](./03-practice.md#p44--three-quantities) · [M11](./02-solved-numericals.md#m11--range-with-d) · [M14](./02-solved-numericals.md#m14--quadratic-with-x) · [A10](./02-solved-numericals.md#a10--line-plus-half-circle) · [A11](./02-solved-numericals.md#a11--whole-and-rest)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
