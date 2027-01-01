# Relations and Functions — Concepts

> **Class 12 · Maths · Chapter 1** — equivalence relations, one-one and onto, counting, composition, inverse and equations with f
> **Prerequisites:** sets, domain and range, the basic graphs (Class 11, Ch 1), permutations (Class 11, Ch 4)
> **JEE weightage:** High: one or two questions in every JEE Main paper (relations, inverse, functional equations). In Advanced: counting, composition, equations with $f$.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Relation](#1-relation)
2. [Three questions to a relation](#2-three-questions-to-a-relatio)
3. [Equivalence relation](#3-equivalence-relation)
4. [Function](#4-function)
5. [One-one](#5-one-one)
6. [Onto](#6-onto)
7. [Counting functions](#7-counting-functions)
8. [Composition](#8-composition)
9. [Inverse function](#9-inverse-function)
10. [Even, odd, periodic](#10-even-odd-periodic)

**Advanced (JEE Main & Advanced depth):**

11. [Counting relations](#11-counting-relations)
12. [Composition of pieces](#12-composition-of-pieces)
13. [More about the inverse](#13-more-about-the-inverse)
14. [Equations with f](#14-equations-with-f)
15. [Symmetry gives period](#15-symmetry-gives-period)
16. [Greatest integer and range](#16-greatest-integer-and-range)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Relations and Functions concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "how many relations" | each pair in or out: $2^{mn}$ | [1](#1-relation) |
| reflexive, symmetric, transitive | loops, two-way, short cuts; search for a counterexample | [2](#2-three-questions-to-a-relatio) |
| "equivalence", "classes" | sort into boxes | [3](#3-equivalence-relation) |
| "is it a function", domain | exactly one value; root and denominator | [4](#4-function) |
| one-one | $f(x_1)=f(x_2)$, or $f'$ keeps its sign | [5](#5-one-one) |
| onto | solve $y=f(x)$; range = target? | [6](#6-onto) |
| "how many functions, one-one, onto" | $n^m$; $n(n-1)\ldots$; all minus missed ones | [7](#7-counting-functions) |
| $f(g(x))$ | inner first; domain from inside to outside | [8](#8-composition) |
| inverse | solve for $x$, then swap the letters | [9](#9-inverse-function) |
| even, odd, period | put in $-x$; smallest common multiple | [10](#10-even-odd-periodic) |
| number of reflexive or symmetric relations | which pairs are still free? | [11](#11-counting-relations) |
| pieces inside pieces | where does the **inner** value lie? | [12](#12-composition-of-pieces) |
| $f(x)=f^{-1}(x)$ | rising: meet on $y=x$ | [13](#13-more-about-the-inverse) |
| an equation with unknown $f$ | put in clever values: $0$, $1$, $\frac1x$, $1-x$ | [14](#14-equations-with-f) |
| two mirror lines, $f(x+a)=-f(x)$ | use the rule twice: period | [15](#15-symmetry-gives-period) |
| $[x]$, $\lbrace x\rbrace$, range of a fraction | $x=I+f$; $D\ge0$ | [16](#16-greatest-integer-and-range) |

</details>

---

<a id="1-relation"></a>
## 1. Relation

![1. Relation](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **relation** from $A$ to $B$ is any set of pairs $R\subseteq A\times B$. We write $aRb$ for $(a,b)\in R$.

- number of relations: $2^{n(A)\cdot n(B)}$
- **on** a set $A$: $R\subseteq A\times A$, so $2^{n^2}$

| Name | Contains |
|---|---|
| empty | nothing |
| universal | all pairs $A\times A$ |
| identity | only $(a,a)$, all of them |
| inverse $R^{-1}$ | every pair turned round |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Pairs are counted or listed.

**When does it fail?** $A\times B$ is not $B\times A$.

**Do not mix it up with.** Number of pairs: $mn$. Number of relations: $2^{mn}$.

**Small example.** $2$ and $2$ elements?

$16$ relations.

**30-second question.** The empty set: a relation?

<details><summary>Answer</summary>

Yes.

</details>

</details>

📖 [Lesson 1: A relation is a table of ticks](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3)

---

<a id="2-three-questions-to-a-relatio"></a>
## 2. Three questions to a relation

![2. Three questions to a relation](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{reflexive: }aRa\qquad\text{symmetric: }aRb\Rightarrow bRa\qquad\text{transitive: }aRb,\ bRc\Rightarrow aRc}$$

- reflexive: $aRa$ for **every** $a\in A$. One missing loop: not reflexive
- symmetric, transitive: "**if** … then". No pair that breaks it: true

> [!TIP]
> To show **no**: one counterexample is enough. To show **yes**: general letters.

> [!WARNING]
> $R=\lbrace (1,2)\rbrace$ is transitive. There is no chain that could break it.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Properties are tested.

**When does it fail?** One counterexample kills, one example proves nothing.

**Do not mix it up with.** Transitive needs a chain $a\to b\to c$. No chain: true.

**Small example.** $\lbrace(1,2)\rbrace$ transitive?

Yes: no chain.

**30-second question.** Critical elements?

<details><summary>Answer</summary>

$0$, negative numbers, neighbours.

</details>

</details>

📖 [Lesson 2: Three questions: loops, two-way streets, short cuts](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [B4](./02-solved-numericals.md#b4) [M1](./02-solved-numericals.md#m1) [A6](./02-solved-numericals.md#a6) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3)

---

<a id="3-equivalence-relation"></a>
## 3. Equivalence relation

![3. Equivalence relation](./assets/cards/c3.webp)

🎬 **Moving picture.** The numbers fall into boxes by their remainder. Two numbers are related exactly if they are in the same box.

![Moving picture: classes](./assets/anim/classes.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Reflexive **and** symmetric **and** transitive. It sorts the set into **classes**: boxes without overlap that together give everything.
$$[a]=\lbrace x:xRa\rbrace$$

| Relation | Classes |
|---|---|
| $a-b$ divisible by $n$ (on $\mathbb Z$) | $n$ classes, one for each remainder |
| parallel or equal lines | directions |
| similar triangles | shapes |

Two classes are equal or have nothing in common.

> [!TIP]
> Equivalence relations and ways to sort into boxes are the **same thing**. Count the boxes instead of the pairs.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- "Same remainder", "parallel".

**When does it fail?** Two classes are equal or have nothing in common.

**Do not mix it up with.** Pairs $=$ sum of (class size)$^2$.

**Small example.** Classes of size $2$ and $1$?

$5$ pairs.

**30-second question.** Remainders by $n$?

<details><summary>Answer</summary>

$n$ classes.

</details>

</details>

📖 [Lesson 3: Equivalence: sorting into boxes](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3)

---

<a id="4-function"></a>
## 4. Function

![4. Function](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A relation in which **every** $a\in A$ has **exactly one** partner $f(a)\in B$.

- $A$ domain, $B$ codomain, $\lbrace f(a)\rbrace$ range $\subseteq B$
- equal functions: same domain **and** same values. $\dfrac{x^2}x$ and $x$ are different
- in a graph: every vertical line meets it at most once

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Function or not; domain.

**When does it fail?** Two $x$ may share one $y$, but one $x$ not two $y$.

**Do not mix it up with.** Root: $\ge0$. Denominator: $\ne0$. Log: $\gt0$.

**Small example.** $\dfrac1{\sqrt{x-1}}$?

$x\gt1$.

**30-second question.** Vertical line test?

<details><summary>Answer</summary>

Hits the graph at most once.

</details>

</details>

📖 [Lesson 5: One-one: no collision](./00-learn.md#l5) · ✏️ [B13](./02-solved-numericals.md#b13) · 🎓 [JM5](./06-iit-jee.md#jm5) [JA3](./06-iit-jee.md#ja3) [JA9](./06-iit-jee.md#ja9)

---

<a id="5-one-one"></a>
## 5. One-one

![5. One-one](./assets/cards/c5.webp)

🎬 **Moving picture.** A horizontal line moves up and down. Left it meets the graph once at most: one-one. Right it meets it twice: many-one.

![Moving picture: hline](./assets/anim/hline.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Different inputs give different outputs:
$$\boxed{f(x_1)=f(x_2)\ \Rightarrow\ x_1=x_2}$$

**Tests:**

1. put $f(x_1)=f(x_2)$, solve
2. graph: every **horizontal** line meets it at most once
3. always rising or always falling: $f'(x)\ge0$ (or $\le0$), zero only at single points

**Many-one:** find two inputs with one output. Even and periodic functions are always many-one.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- "One-one", "injective".

**When does it fail?** A single zero of $f'$ does no harm.

**Do not mix it up with.** Horizontal line hits at most once.

**Small example.** $x^2$ on $[0,\infty)$?

One-one.

**30-second question.** And on $\mathbb R$?

<details><summary>Answer</summary>

No: $\pm1$.

</details>

</details>

📖 [Lesson 5: One-one: no collision](./00-learn.md#l5) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [A5](./02-solved-numericals.md#a5) [A14](./02-solved-numericals.md#a14) · 🎓 [JM5](./06-iit-jee.md#jm5) [JA3](./06-iit-jee.md#ja3) [JA9](./06-iit-jee.md#ja9)

---

<a id="6-onto"></a>
## 6. Onto

![6. Onto](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Every element of the codomain is reached: range = codomain.

**Test:** solve $y=f(x)$ for $x$. Is there a solution in the domain for **every** $y\in B$?

| $f(x)=x^2$ | One-one | Onto |
|---|---|---|
| $\mathbb R\to\mathbb R$ | no | no |
| $\mathbb R\to[0,\infty)$ | no | yes |
| $[0,\infty)\to[0,\infty)$ | yes | yes |

**Bijective** = one-one and onto.

> [!WARNING]
> Onto depends on the **codomain** that is written down, not on the formula.

> [!TIP]
> A polynomial of odd degree is onto $\mathbb R$, one of even degree never.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- "Onto", "surjective".

**When does it fail?** It depends on the **target set**, not only on the formula.

**Do not mix it up with.** Bijective: both.

**Small example.** $x^2:\mathbb R\to[0,\infty)$?

Onto.

**30-second question.** How to show it?

<details><summary>Answer</summary>

Solve $y=f(x)$ for every $y$.

</details>

</details>

📖 [Lesson 6: Onto: is everything reached?](./00-learn.md#l6) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M4](./02-solved-numericals.md#m4) [A5](./02-solved-numericals.md#a5) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA2](./06-iit-jee.md#ja2) [JA3](./06-iit-jee.md#ja3)

---

<a id="7-counting-functions"></a>
## 7. Counting functions

![7. Counting functions](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n(A)=m$, $n(B)=n$:

| Kind | Number |
|---|---|
| all | $n^m$ |
| one-one ($m\le n$) | $n(n-1)\cdots(n-m+1)$ |
| bijective ($m=n$) | $n!$ |
| onto ($m\ge n$) | $n^m-\dbinom n1(n-1)^m+\dbinom n2(n-2)^m-\ldots$ |
| onto, $n=2$ | $2^m-2$ |

For **finite** sets with $m=n$: one-one $\iff$ onto.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Functions are counted.

**When does it fail?** $n^m$: target to the power of start.

**Do not mix it up with.** One-one needs $n\ge m$, onto $m\ge n$.

**Small example.** $2$ to $3$ elements: one-one?

$6$.

**30-second question.** Onto from $n$ to $2$?

<details><summary>Answer</summary>

$2^n-2$.

</details>

</details>

📖 [Lesson 7: Counting functions: pupils and lockers](./00-learn.md#l7) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M6](./02-solved-numericals.md#m6) [M15](./02-solved-numericals.md#m15) [A4](./02-solved-numericals.md#a4) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6) [JA2](./06-iit-jee.md#ja2)

---

<a id="8-composition"></a>
## 8. Composition

![8. Composition](./assets/cards/c8.webp)

🎬 **Moving picture.** A number runs through two machines, and then through the same machines in the other order.

![Moving picture: chain](./assets/anim/chain.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{(g\circ f)(x)=g(f(x))}$$

First $f$, then $g$. Needed: range of $f$ inside the domain of $g$.

- in general $g\circ f\ne f\circ g$, but always $h\circ(g\circ f)=(h\circ g)\circ f$
- $f,g$ both one-one: $g\circ f$ one-one. Both onto: $g\circ f$ onto
- backwards: $g\circ f$ one-one $\Rightarrow$ $f$ one-one. $g\circ f$ onto $\Rightarrow$ $g$ onto

**Domain of $g\circ f$:** all $x$ in the domain of $f$ for which $f(x)$ is in the domain of $g$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- $f\circ g$.

**When does it fail?** $f\circ g\ne g\circ f$ in general.

**Do not mix it up with.** Right one works first.

**Small example.** $f=2x$, $g=x+3$: $f(g(1))$?

$8$.

**30-second question.** Given $g(f(x))$, find $g$?

<details><summary>Answer</summary>

Put $t=f(x)$.

</details>

</details>

📖 [Lesson 8: Two machines in a row](./00-learn.md#l8) · ✏️ [B7](./02-solved-numericals.md#b7) [B14](./02-solved-numericals.md#b14) [M7](./02-solved-numericals.md#m7) [M13](./02-solved-numericals.md#m13) [A9](./02-solved-numericals.md#a9) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA1](./06-iit-jee.md#ja1) [JA7](./06-iit-jee.md#ja7)

---

<a id="9-inverse-function"></a>
## 9. Inverse function

![9. Inverse function](./assets/cards/c9.webp)

🎬 **Moving picture.** Every point (a, b) of the graph has a partner (b, a). Together they draw the inverse function.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Exists exactly for **bijective** $f$. It undoes $f$:
$$\boxed{f^{-1}(f(x))=x,\qquad f(f^{-1}(y))=y}$$

**Finding it:** $y=f(x)$, solve for $x$, then rename.

- graph: mirror image in the line $y=x$
- $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$ (socks and shoes)
- $f$ rises $\Rightarrow$ $f^{-1}$ rises

> [!WARNING]
> $f^{-1}(x)$ is not $\dfrac1{f(x)}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- $f^{-1}$.

**When does it fail?** $f^{-1}$ is not $\dfrac1f$.

**Do not mix it up with.** Domain and range change places.

**Small example.** $f(3)=7$?

$f^{-1}(7)=3$.

**30-second question.** Needed?

<details><summary>Answer</summary>

Bijective.

</details>

</details>

📖 [Lesson 10: The way back: inverse function](./00-learn.md#l10) · ✏️ [B5](./02-solved-numericals.md#b5) [B8](./02-solved-numericals.md#b8) [M8](./02-solved-numericals.md#m8) [A15](./02-solved-numericals.md#a15) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="10-even-odd-periodic"></a>
## 10. Even, odd, periodic

![10. Even, odd, periodic](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Rule | Graph |
|---|---|---|
| even | $f(-x)=f(x)$ | mirror in the $y$-axis |
| odd | $f(-x)=-f(x)$ | half turn about the origin, $f(0)=0$ |
| period $T$ | $f(x+T)=f(x)$ | pattern repeats |

- any $f=\dfrac{f(x)+f(-x)}2+\dfrac{f(x)-f(-x)}2$ (even + odd)
- $f(ax+b)$ has the period $\dfrac T{|a|}$
- sum: common multiple of the periods (sometimes smaller: $|\sin x|+|\cos x|$ has $\dfrac\pi2$)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Symmetry or period.

**When does it fail?** The period of a sum can be smaller than that of its parts.

**Do not mix it up with.** Even: mirror at the $y$-axis. Odd: turned by $180^\circ$.

**Small example.** $\sin4x$?

$\dfrac\pi2$.

**30-second question.** Odd function at $0$?

<details><summary>Answer</summary>

$f(0)=0$.

</details>

</details>

📖 [Lesson 12: Even, odd, periodic: symmetry works for you](./00-learn.md#l12) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M12](./02-solved-numericals.md#m12) · 🎓 [JA3](./06-iit-jee.md#ja3)

---

<a id="11-counting-relations"></a>
## 11. Counting relations

![11. Counting relations](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

On a set with $n$ elements:

| Kind | Number | $n=3$ |
|---|---|---|
| all | $2^{n^2}$ | $512$ |
| reflexive | $2^{n^2-n}$ | $64$ |
| symmetric | $2^{n(n+1)/2}$ | $64$ |
| reflexive and symmetric | $2^{n(n-1)/2}$ | $8$ |
| antisymmetric ($aRb,bRa\Rightarrow a=b$) | $2^n\cdot3^{n(n-1)/2}$ | $216$ |
| equivalence | number of ways to sort into boxes | $5$ |

Ways to sort into boxes: $1,2,5,15,52,\ldots$ for $n=1,2,3,4,5$.

**Idea:** think of an $n\times n$ table with $0$ and $1$. Which cells are free?

> [!NOTE]
> Smallest equivalence relation that contains given pairs: join the boxes, then count $\sum(\text{size})^2$ pairs.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- "How many symmetric relations".

**When does it fail?** Do not count both pairs $(a,b)$, $(b,a)$ as free.

**Do not mix it up with.** Reflexive: loops fixed. Symmetric: pairs together.

**Small example.** Reflexive on $2$ elements?

$2^2=4$.

**30-second question.** Equivalence relations on $3$?

<details><summary>Answer</summary>

$5$.

</details>

</details>

📖 [Lesson 4: How many relations of each kind?](./00-learn.md#l4) · ✏️ [M3](./02-solved-numericals.md#m3) [A13](./02-solved-numericals.md#a13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4)

---

<a id="12-composition-of-pieces"></a>
## 12. Composition of pieces

![12. Composition of pieces](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f$ and $g$ given in pieces: for $f(g(x))$

1. work in every piece of $g$ alone
2. ask there: for which $x$ lies $g(x)$ in which piece of $f$?
3. put in

**Repeated:** $f_1=f$, $f_{n+1}=f\circ f_n$. Calculate two or three steps and look for a cycle.

| $f(x)$ | Cycle |
|---|---|
| $\dfrac1x$, $a-x$, $\dfrac{ax+b}{cx-a}$ | $2$ |
| $\dfrac1{1-x}$ | $3$ |
| $\dfrac{1+x}{1-x}$ | $4$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- $f(f(x))$ with cases.

**When does it fail?** The case limits of the outer function belong to the inner value.

**Do not mix it up with.** First the inner value, then its size.

**Small example.** $f=x+1$ on $[0,1]$: inner values?

$[1,2]$.

**30-second question.** Result has how many pieces?

<details><summary>Answer</summary>

Often more than $f$.

</details>

</details>

📖 [Lesson 9: Pieces and repetition](./00-learn.md#l9) · ✏️ [A7](./02-solved-numericals.md#a7) · 🎓 [JA7](./06-iit-jee.md#ja7)

---

<a id="13-more-about-the-inverse"></a>
## 13. More about the inverse

![13. More about the inverse](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Not one-one?** Cut the domain. $x^2-4x+7$ on $[2,\infty)$: complete the square, $f^{-1}(x)=2+\sqrt{x-3}$. The sign of the root follows from the piece.

**Solving $f(x)=f^{-1}(x)$:** the graphs are mirror images in $y=x$. If $f$ is **rising**, all solutions lie on $y=x$: solve $f(x)=x$.

> [!WARNING]
> Falling $f$: there can be further pairs off the line. $f(x)=1-x$ is its own inverse everywhere.

$f^{-1}=f$ is called self-inverse: $f(f(x))=x$. The graph is its own mirror image in $y=x$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Inverse and its graph.

**When does it fail?** A falling $f$ can meet $f^{-1}$ also off $y=x$.

**Do not mix it up with.** $(f\circ g)^{-1}=g^{-1}\circ f^{-1}$.

**Small example.** $f$ rises: $f=f^{-1}$?

Solve $f(x)=x$.

**30-second question.** Graph of $f^{-1}$?

<details><summary>Answer</summary>

Mirror in $y=x$.

</details>

</details>

📖 [Lesson 10: The way back: inverse function](./00-learn.md#l10) · ✏️ [A1](./02-solved-numericals.md#a1) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="14-equations-with-f"></a>
## 14. Equations with f

![14. Equations with f](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Rule (continuous $f$) | Solution |
|---|---|
| $f(x+y)=f(x)+f(y)$ | $kx$ |
| $f(x+y)=f(x)f(y)$ | $a^x$ or $0$ |
| $f(xy)=f(x)+f(y)$ | $k\ln x$ |
| $f(xy)=f(x)f(y)$ | $x^k$ or $0$ |
| $f(x)f\left(\frac1x\right)=f(x)+f\left(\frac1x\right)$, polynomial | $1\pm x^n$ |

**Two equations trick:** in $af(x)+bf\left(\frac1x\right)=g(x)$ replace $x$ by $\frac1x$. Now two equations for two unknowns. The same with $x\to-x$ or $x\to a-x$.

**Good values to put in:** $x=y=0$, $x=y$, $y=-x$, $y=1$.

> [!TIP]
> $f(x)=\dfrac{a^x}{a^x+\sqrt a}$: $f(x)+f(1-x)=1$. Sums collapse in pairs.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- $f$ is unknown, a rule is given.

**When does it fail?** Do not guess one $f$ and stop.

**Do not mix it up with.** $+\to+$: $ax$. $+\to\cdot$: $a^x$. $\cdot\to+$: $\log$.

**Small example.** $f(x+y)=f(x)f(y)$, $f(1)=2$: $f(3)$?

$8$.

**30-second question.** $x$ and $\dfrac1x$ in one rule?

<details><summary>Answer</summary>

Swap them: second equation.

</details>

</details>

📖 [Lesson 11: Equations with an unknown f](./00-learn.md#l11) · ✏️ [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A2](./02-solved-numericals.md#a2) [A3](./02-solved-numericals.md#a3) [A8](./02-solved-numericals.md#a8) · 🎓 [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="15-symmetry-gives-period"></a>
## 15. Symmetry gives period

![15. Symmetry gives period](./assets/cards/c15.webp)

🎬 **Moving picture.** Two mirrors throw the pattern to and fro. That is why it repeats.

![Moving picture: period](./assets/anim/period.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $f(a+x)=f(a-x)$: mirror line $x=a$
- $f(a+x)=-f(a-x)$: centre $(a,0)$

| Given | Period |
|---|---|
| two mirror lines $a$, $b$ | $2\lvert a-b\rvert$ |
| two centres $a$, $b$ | $2\lvert a-b\rvert$ |
| a line and a centre | $4\lvert a-b\rvert$ |
| $f(x+a)=-f(x)$ or $f(x+a)=\dfrac1{f(x)}$ | $2a$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- $f(a+x)=f(a-x)$ and so on.

**When does it fail?** One mirror gives no period, two do.

**Do not mix it up with.** Mirrors at $a$, $b$: period $2\lvert a-b\rvert$.

**Small example.** $f(x+3)=-f(x)$?

Period $6$.

**30-second question.** Zeros?

<details><summary>Answer</summary>

Mirror each known zero.

</details>

</details>

📖 [Lesson 12: Even, odd, periodic: symmetry works for you](./00-learn.md#l12) · ✏️ [M12](./02-solved-numericals.md#m12) [A12](./02-solved-numericals.md#a12) · 🎓 [JA3](./06-iit-jee.md#ja3)

---

<a id="16-greatest-integer-and-range"></a>
## 16. Greatest integer and range

![16. Greatest integer and range](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$[x]\le x\lt[x]+1,\qquad0\le\lbrace x\rbrace \lt1,\qquad[x+n]=[x]+n$$

$[x]+[-x]=0$ for whole $x$, otherwise $-1$.

**Equations with $x$, $[x]$, $\lbrace x\rbrace$:** put $x=I+f$, $0\le f\lt1$. Solve for $f$, the limits for $f$ give the few possible $I$.

**Range, methods:**

1. solve for $x$, demand real solutions ($D\ge0$)
2. complete the square, or derivative
3. put $x=a\sin\theta$ for $\sqrt{a^2-x^2}$
4. inside to outside for nested functions

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- $[x]$, or "find the range".

**When does it fail?** $[-1.2]=-2$.

**Do not mix it up with.** $[x]=n$ means $n\le x\lt n+1$.

**Small example.** Range of $x^2+1$?

$[1,\infty)$.

**30-second question.** Fraction of quadratics?

<details><summary>Answer</summary>

Equation in $x$, $D\ge0$.

</details>

</details>

📖 [Lesson 13: Greatest integer and range](./00-learn.md#l13) · ✏️ [B15](./02-solved-numericals.md#b15) [M11](./02-solved-numericals.md#m11) [M14](./02-solved-numericals.md#m14) [A10](./02-solved-numericals.md#a10) [A11](./02-solved-numericals.md#a11) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JA1](./06-iit-jee.md#ja1)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Relations: tests | [B2](./02-solved-numericals.md#b2--three-tests), [B4](./02-solved-numericals.md#b4--perpendicular-lines), [P1](./03-practice.md#p1--smaller-than), [P2](./03-practice.md#p2--one-pair), [P3](./03-practice.md#p3--brothers) | [M1](./02-solved-numericals.md#m1--nearly-an-equivalence), [P16](./03-practice.md#p16--difference-at-most-2) | [A6](./02-solved-numericals.md#a6--matching-relations) |
| Equivalence, classes | [B3](./02-solved-numericals.md#b3--remainders), [P4](./03-practice.md#p4--class-of-4) | [M2](./02-solved-numericals.md#m2--smallest-equivalence), [M3](./02-solved-numericals.md#m3--counting-boxes), [P17](./03-practice.md#p17--size-of-the-relation) | [A13](./02-solved-numericals.md#a13--not-quite), [P31](./03-practice.md#p31--true-statements) |
| Counting relations | [B1](./02-solved-numericals.md#b1--how-many-relations), [P5](./03-practice.md#p5--reflexive-ones) | [M3](./02-solved-numericals.md#m3--counting-boxes), [P18](./03-practice.md#p18--symmetric-ones) | [A13](./02-solved-numericals.md#a13--not-quite), [P32](./03-practice.md#p32--neither-the-one-nor-the-other) |
| One-one | [B5](./02-solved-numericals.md#b5--straight-line), [B6](./02-solved-numericals.md#b6--next-number), [P6](./03-practice.md#p6--square-function), [P7](./03-practice.md#p7--third-power) | [M4](./02-solved-numericals.md#m4--squeezed-line), [M5](./02-solved-numericals.md#m5--cubic-without-a-turn), [P19](./03-practice.md#p19--fraction) | [A5](./02-solved-numericals.md#a5--bent-line), [A14](./02-solved-numericals.md#a14--line-with-waves), [P33](./03-practice.md#p33--rising-cubic) |
| Onto, bijective | [B5](./02-solved-numericals.md#b5--straight-line), [B6](./02-solved-numericals.md#b6--next-number), [P8](./03-practice.md#p8--make-it-onto) | [M4](./02-solved-numericals.md#m4--squeezed-line), [P20](./03-practice.md#p20--even-and-odd-numbers) | [A5](./02-solved-numericals.md#a5--bent-line), [P38](./03-practice.md#p38--which-must-hold) |
| Counting functions | [B9](./02-solved-numericals.md#b9--counting-functions), [B10](./02-solved-numericals.md#b10--onto-two), [P9](./03-practice.md#p9--two-to-four), [P10](./03-practice.md#p10--same-size) | [M6](./02-solved-numericals.md#m6--onto-three), [M15](./02-solved-numericals.md#m15--nobody-at-home), [P21](./03-practice.md#p21--onto-from-six) | [A4](./02-solved-numericals.md#a4--twice-gives-back), [P34](./03-practice.md#p34--rising-values), [P35](./03-practice.md#p35--sum-of-values) |
| Composition | [B7](./02-solved-numericals.md#b7--order-matters), [B14](./02-solved-numericals.md#b14--three-times), [P11](./03-practice.md#p11--inside-out), [P12](./03-practice.md#p12--with-itself) | [M7](./02-solved-numericals.md#m7--domain-of-a-double-root), [M13](./02-solved-numericals.md#m13--find-the-outer-function), [P22](./03-practice.md#p22--domain-of-a-chain), [P23](./03-practice.md#p23--its-own-partner) | [A7](./02-solved-numericals.md#a7--pieces-inside-pieces), [A9](./02-solved-numericals.md#a9--two-thousand-times), [P36](./03-practice.md#p36--absolute-twice) |
| Inverse | [B5](./02-solved-numericals.md#b5--straight-line), [B8](./02-solved-numericals.md#b8--inverse-of-a-fraction), [P13](./03-practice.md#p13--root-and-square) | [M8](./02-solved-numericals.md#m8--inverse-with-a-logarithm), [P24](./03-practice.md#p24--exponential), [P25](./03-practice.md#p25--value-of-the-inverse) | [A1](./02-solved-numericals.md#a1--meeting-its-inverse), [A15](./02-solved-numericals.md#a15--how-bright-is-the-sun), [P37](./03-practice.md#p37--falling-and-its-inverse), [P45](./03-practice.md#p45--keplers-equation) |
| Equations with f | [P14](./03-practice.md#p14--one-value) | [M9](./02-solved-numericals.md#m9--swap-x-and-1x), [M10](./02-solved-numericals.md#m10--adding-up), [P26](./03-practice.md#p26--minus-x), [P27](./03-practice.md#p27--product-rule) | [A2](./02-solved-numericals.md#a2--pairs-that-add-to-one), [A3](./02-solved-numericals.md#a3--polynomial-with-a-mirror), [A8](./02-solved-numericals.md#a8--two-shifted-arguments), [P39](./03-practice.md#p39--growing-steps), [P40](./03-practice.md#p40--two-variables) |
| Even, odd, period | [B11](./02-solved-numericals.md#b11--even-or-odd), [B12](./02-solved-numericals.md#b12--common-period), [P15](./03-practice.md#p15--odd-at-zero) | [M12](./02-solved-numericals.md#m12--hidden-periods), [P28](./03-practice.md#p28--period-of-a-cosine-square) | [A12](./02-solved-numericals.md#a12--between-two-mirrors), [P41](./03-practice.md#p41--quotient-rule), [P42](./03-practice.md#p42--line-and-centre) |
| Range | [B13](./02-solved-numericals.md#b13--domain), [B15](./02-solved-numericals.md#b15--range-of-a-parabola) | [M11](./02-solved-numericals.md#m11--range-with-d), [P29](./03-practice.md#p29--range-of-a-fraction) | [A10](./02-solved-numericals.md#a10--line-plus-half-circle), [P43](./03-practice.md#p43--three-roots) |
| Greatest integer | [P30](./03-practice.md#p30--whole-part) | [M14](./02-solved-numericals.md#m14--quadratic-with-x), [P30](./03-practice.md#p30--whole-part) | [A11](./02-solved-numericals.md#a11--whole-and-rest), [P44](./03-practice.md#p44--three-quantities) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> Equivalence = reflexive + symmetric + transitive = sorting into boxes. One-one: $f(x_1)=f(x_2)\Rightarrow x_1=x_2$. Onto: range = codomain. Functions $n^m$, one-one $\frac{n!}{(n-m)!}$. $(g\circ f)(x)=g(f(x))$. Inverse only for bijective $f$, mirror in $y=x$. Even: $f(-x)=f(x)$, odd: $f(-x)=-f(x)$. Two mirror lines $a,b$: period $2|a-b|$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
