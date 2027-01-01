# Sets, Relations and Functions — Concepts

> **Class 11 · Maths · Chapter 1** — sets, Venn diagrams, relations, equivalence, functions, domain, range, inverse
> **Prerequisites:** inequalities and factorising from Class 10
> **JEE weightage:** Medium by itself: domain, range, counting of functions and relations come nearly every year. All of calculus speaks this language.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Sets](#1-sets)
2. [Subsets and intervals](#2-subsets)
3. [Operations and Venn diagrams](#3-operations)
4. [Counting with sets](#4-counting)
5. [Pairs and relations](#5-relations)
6. [Equivalence relations](#6-equivalence)
7. [Functions](#7-functions)
8. [Graphs to know by heart](#8-graphs)
9. [Finding the domain](#9-domain)
10. [Finding the range](#10-range)

**Advanced (JEE Main & Advanced depth):**

11. [One-one, onto and counting functions](#11-types)
12. [Composition and inverse](#12-inverse)
13. [Even, odd, periodic, and equations with f](#13-symmetry)
14. [🔭 Go deeper: which problem trains which idea](#14-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Sets, relations and functions concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "write as a list", element or subset | read the rule, watch the braces | [1](#1-sets) |
| brackets $[$ or $($, number line | look at each end by itself | [2](#2-subsets) |
| $\cup$, $\cap$, $-$, complement | Venn diagram | [3](#3-operations) |
| "how many like both", "none" | inclusion–exclusion, fill from the middle | [4](#4-counting) |
| pairs, "relation from $A$ to $B$" | $mn$ pairs, $2^{mn}$ relations | [5](#5-relations) |
| "reflexive, symmetric, transitive" | check one by one; counterexample | [6](#6-equivalence) |
| "is it a function", $f(a+1)$ | each input exactly once; replace $x$ | [7](#7-functions) |
| $\lvert x\rvert$, $[x]$, $\lbrace x\rbrace$ | know the graph, write in pieces | [8](#8-graphs) |
| "domain" | denominator $\ne0$, root $\ge0$, log $\gt 0$ | [9](#9-domain) |
| "range" | set $y=f(x)$, ask for real $x$; or go step by step | [10](#10-range) |
| "one-one", "onto", "how many functions" | $f(p)=f(q)$; count choices | [11](#11-types) |
| $f(g(x))$, $f^{-1}$, apply many times | inside first; solve for $x$; look for a cycle | [12](#12-inverse) |
| "even", "odd", "period", equation with $f(\frac1x)$ | put $-x$, $x+T$ or $\frac1x$ | [13](#13-symmetry) |

</details>

---

<a id="1-sets"></a>
## 1. Sets

![1. Sets](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **set** is a collection for which it is always clear whether something belongs to it. "All tall boys" is not a set, "all boys above $170$ cm" is.

| Way to write | Example |
|---|---|
| list (roster) | $\lbrace2,3,5,7\rbrace$ |
| rule (set-builder) | $\lbrace x: x\text{ is a prime below }10\rbrace$ |

- Order and repetition do not matter: $\lbrace1,2,2\rbrace = \lbrace2,1\rbrace$.
- $\varnothing$ or $\lbrace\thinspace \rbrace$: the **empty** set. $n(A)$: the number of elements.
- **Equal:** the same elements. **Equivalent:** the same number of elements.

$$\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$$

> [!WARNING]
> $\varnothing$, $\lbrace0\rbrace$ and $\lbrace\varnothing\rbrace$ are three different sets. They have $0$, $1$ and $1$ elements.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- "Write as a list", "how many subsets".

**When does it fail?** A set inside a set is **one** element.

**Do not mix it up with.** $\in$: element and set. $\subset$: set and set.

**Small example.** Subsets of a set with $5$ elements?

$2^5=32$.

**30-second question.** Is $\varnothing\subset A$ always true?

<details><summary>Answer</summary>

Yes.

</details>

</details>

📖 [Lesson 1: A bag of things](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [M3](./02-solved-numericals.md#m3) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5)

---

<a id="2-subsets"></a>
## 2. Subsets and intervals

![2. Subsets and intervals](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A\subseteq B$: every element of $A$ is in $B$. The empty set is a subset of every set.
$$\boxed{n\text{ elements}\Rightarrow 2^n\text{ subsets}}$$

Why? Each element is either in or out: two choices for each. **Proper** subsets (all except the set itself): $2^n-1$.

The set of all subsets is the **power set** $P(A)$.

| Interval | Meaning |
|---|---|
| $(a,b)$ | $a<x<b$, ends not included |
| $[a,b]$ | $a\le x\le b$, ends included |
| $[a,b)$ | $a\le x<b$ |
| $(a,\infty)$ | $x>a$; infinity never gets a square bracket |

> [!IMPORTANT]
> $\in$ connects an **element** with a set, $\subset$ connects a **set** with a set. For $A=\lbrace1,\lbrace2\rbrace\rbrace$: $\lbrace2\rbrace\in A$, but $\lbrace2\rbrace\not\subset A$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Solutions are parts of the number line.

**When does it fail?** $\infty$ never gets a square bracket.

**Do not mix it up with.** $[$: the end belongs. $($: it does not.

**Small example.** $[0,3]\cap(1,5)$?

$(1,3]$.

**30-second question.** $[0,2]-\lbrace2\rbrace$?

<details><summary>Answer</summary>

$[0,2)$.

</details>

</details>

📖 [Lesson 1: A bag of things](./00-learn.md#l1), [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#l8) · ✏️ [B5](./02-solved-numericals.md#b5) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5)

---

<a id="3-operations"></a>
## 3. Operations and Venn diagrams

![3. Operations and Venn diagrams](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Symbol | Name | In words |
|---|---|---|
| $A\cup B$ | union | in $A$ **or** $B$ (or both) |
| $A\cap B$ | intersection | in $A$ **and** $B$ |
| $A-B$ | difference | in $A$, **not** in $B$ |
| $A'$ | complement | not in $A$ (inside $U$) |
| $A\triangle B$ | symmetric difference | in **exactly one** |

**Laws:**

- $A\cap(B\cup C) = (A\cap B)\cup(A\cap C)$ and the same with $\cap$ and $\cup$ exchanged
- $A-B = A\cap B'$
- **De Morgan:** the bar turns the sign round:

$$\boxed{(A\cup B)' = A'\cap B' \qquad (A\cap B)' = A'\cup B'}$$

> [!TIP]
> De Morgan in words: "not (tea or coffee)" is the same as "no tea **and** no coffee".

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Words "and", "or", "not", "only".

**When does it fail?** "Or" in mathematics includes both.

**Do not mix it up with.** $(A\cup B)'=A'\cap B'$: the sign turns.

**Small example.** $A=\lbrace1,2\rbrace$, $B=\lbrace2,3\rbrace$: $A-B$?

$\lbrace1\rbrace$.

**30-second question.** $A\cap A'$?

<details><summary>Answer</summary>

$\varnothing$.

</details>

</details>

📖 [Lesson 2: Together, common, without](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B5](./02-solved-numericals.md#b5) [A12](./02-solved-numericals.md#a12) · 🎓 [JM6](./06-iit-jee.md#jm6)

---

<a id="4-counting"></a>
## 4. Counting with sets

![4. Counting with sets](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If you add $n(A)$ and $n(B)$, the common part is counted twice. Take it away once:
$$\boxed{n(A\cup B) = n(A)+n(B)-n(A\cap B)}$$
$$n(A\cup B\cup C) = \sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)$$

| Words | Formula |
|---|---|
| at least one | $n(A\cup B)$ |
| neither | $n(U)-n(A\cup B)$ |
| only $A$ | $n(A)-n(A\cap B)$ |
| exactly one of two | $n(A)+n(B)-2n(A\cap B)$ |
| exactly two of three | $\sum n(A\cap B)-3n(A\cap B\cap C)$ |

**Limits:** $n(A\cap B)$ is at most the smaller of $n(A)$, $n(B)$, and at least $n(A)+n(B)-n(U)$ (if this is positive).

> [!TIP]
> Fill the Venn diagram from the **middle** to the outside. First all three, then exactly two, then only one.

> [!WARNING]
> "$30$ like M and P" includes those who like all three. "Only M and P" does not.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "How many like", "at least one", "none".

**When does it fail?** "$30$ like M and P" includes those who like all three.

**Do not mix it up with.** **At least one:** union. **Exactly one:** union − the rest.

**Small example.** $20$, $15$, both $5$. Union?

$30$.

**30-second question.** Smallest overlap of $60$ and $50$ out of $100$?

<details><summary>Answer</summary>

$10$.

</details>

</details>

📖 [Lesson 3: Counting without counting twice](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [A1](./02-solved-numericals.md#a1) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3)

---

<a id="5-relations"></a>
## 5. Pairs and relations

![5. Pairs and relations](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In an **ordered pair** the order counts: $(1,2)\ne(2,1)$.
$$A\times B = \lbrace(a,b): a\in A,\ b\in B\rbrace, \qquad n(A\times B) = n(A)\cdot n(B)$$

A **relation** from $A$ to $B$ is any subset of $A\times B$. We write $(a,b)\in R$ or $a\thinspace R\thinspace b$.

- **Domain:** all first elements. **Range:** all second elements.
- **Inverse** $R^{-1}$: turn every pair round.

For $n(A)=m$ and $n(B)=n$:
$$\boxed{\text{number of relations} = 2^{mn}}$$

> [!NOTE]
> A relation needs no formula. $\lbrace(1,5),(2,5)\rbrace$ is a relation, simply because these pairs were chosen.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Ordered pairs, "number of relations".

**When does it fail?** $(1,2)$ and $(2,1)$ are different.

**Do not mix it up with.** **Pairs:** $mn$. **Relations:** $2^{mn}$.

**Small example.** $n(A)=2$, $n(B)=2$: relations?

$2^4=16$.

**30-second question.** $A\times B=B\times A$ when?

<details><summary>Answer</summary>

If $A=B$ (or one is empty).

</details>

</details>

📖 [Lesson 4: Pairs and relations](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [A13](./02-solved-numericals.md#a13) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA2](./06-iit-jee.md#ja2) [JA6](./06-iit-jee.md#ja6)

---

<a id="6-equivalence"></a>
## 6. Equivalence relations

![6. Equivalence relations](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A relation **on** $A$ (from $A$ to $A$) can be:

| Property | Condition |
|---|---|
| reflexive | $(a,a)\in R$ for **every** $a\in A$ |
| symmetric | $(a,b)\in R\Rightarrow(b,a)\in R$ |
| transitive | $(a,b),(b,c)\in R\Rightarrow(a,c)\in R$ |

All three together: **equivalence relation**. It cuts the set into separate groups, the **classes**. Everything in one class is related, nothing between two classes.

**Example:** "same remainder on division by $5$" cuts $\mathbb Z$ into $5$ classes.

| Relation | R | S | T |
|---|---|---|---|
| $a\le b$ | yes | no | yes |
| $a\perp b$ (lines in a plane) | no | yes | no |
| same birthday | yes | yes | yes |
| $a\ne b$ | no | yes | no |

> [!WARNING]
> Transitive is also true if there is **nothing to check**. $\lbrace(1,2)\rbrace$ is transitive, because no pair starts with $2$.

> [!IMPORTANT]
> One counterexample disproves a property. To prove it you need general letters.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- The three words in a question, "classes".

**When does it fail?** One good example proves nothing.

**Do not mix it up with.** To prove: letters. To disprove: **one** counterexample.

**Small example.** "Is the brother of": symmetric?

No: the other may be a sister.

**30-second question.** Same remainder by $7$: classes?

<details><summary>Answer</summary>

$7$.

</details>

</details>

📖 [Lesson 5: Sorting into drawers](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A2](./02-solved-numericals.md#a2) [A13](./02-solved-numericals.md#a13) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA8](./06-iit-jee.md#ja8) [JA9](./06-iit-jee.md#ja9)

---

<a id="7-functions"></a>
## 7. Functions

![7. Functions](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **function** $f:A\to B$ is a relation in which **every** element of $A$ has **exactly one** partner in $B$.

- **Domain** $A$: all inputs. **Codomain** $B$: where the outputs may be. **Range:** the outputs that really occur.
- Range $\subseteq$ codomain.

**Vertical line test:** a graph belongs to a function if every vertical line meets it at most once.

> [!TIP]
> A drinks machine: each button gives exactly one drink. Two buttons may give the same drink (allowed). One button with two different drinks: not a function.

> [!IMPORTANT]
> A function is given by its rule **and** its domain **and** its codomain. $x^2$ on $\mathbb R$ and $x^2$ on $[0,\infty)$ are two different functions: only the second one is one-one.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- "Is this a function", $f(a)$, $f(a+1)$.

**When does it fail?** Two inputs may share an output. One input may not have two.

**Do not mix it up with.** **Codomain:** allowed outputs. **Range:** real outputs.

**Small example.** $f(x)=x^2$: $f(a-1)$?

$a^2-2a+1$.

**30-second question.** How do you see a function in a graph?

<details><summary>Answer</summary>

Every vertical line hits it at most once.

</details>

</details>

📖 [Lesson 6: A function is a machine](./00-learn.md#l6) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) · 🎓 [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="8-graphs"></a>
## 8. Graphs to know by heart

![8. Graphs to know by heart](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Function | Domain | Range |
|---|---|---|
| $\lvert x\rvert$ | $\mathbb R$ | $[0,\infty)$ |
| $[x]$, greatest integer $\le x$ | $\mathbb R$ | $\mathbb Z$ |
| $\lbrace x\rbrace = x-[x]$ | $\mathbb R$ | $[0,1)$ |
| $\mathrm{sgn}\thinspace x$ | $\mathbb R$ | $\lbrace-1,0,1\rbrace$ |
| $\frac1x$ | $x\ne0$ | $y\ne0$ |
| $\sqrt x$ | $[0,\infty)$ | $[0,\infty)$ |
| $a^x$ ($a>0$, $a\ne1$) | $\mathbb R$ | $(0,\infty)$ |
| $\log_ax$ | $(0,\infty)$ | $\mathbb R$ |

**Useful facts:** $x-1<[x]\le x$. For an integer $n$: $[x+n]=[x]+n$. $[x]+[-x]=0$ for integers, otherwise $-1$.

$a>1$: $a^x$ and $\log_ax$ grow. $0<a<1$: they fall, so inequalities **turn round**.

> [!WARNING]
> $[-1.3] = -2$, not $-1$. And $\sqrt{x^2} = \lvert x\rvert$, not $x$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Bars, greatest integer, fractional part.

**When does it fail?** $[-1.3]$ is $-2$, not $-1$.

**Do not mix it up with.** $x=[x]+\lbrace x\rbrace$, with $0\le\lbrace x\rbrace\lt1$.

**Small example.** $[x]=-2$?

$-2\le x\lt-1$.

**30-second question.** $x|x|$ for $x\lt0$?

<details><summary>Answer</summary>

$-x^2$.

</details>

</details>

📖 [Lesson 7: Four faces to know](./00-learn.md#l7) · ✏️ [B13](./02-solved-numericals.md#b13) [M14](./02-solved-numericals.md#m14) [A5](./02-solved-numericals.md#a5) [A7](./02-solved-numericals.md#a7) [A10](./02-solved-numericals.md#a10) [A15](./02-solved-numericals.md#a15)

---

<a id="9-domain"></a>
## 9. Finding the domain

![9. Finding the domain](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Go through the formula with this checklist. **All** conditions must hold: take the intersection.

| You see | Condition |
|---|---|
| $\frac1{g}$ | $g\ne0$ |
| $\sqrt g$ | $g\ge0$ |
| $\frac1{\sqrt g}$ | $g>0$ |
| $\log_a g$ | $g>0$; base $a>0$, $a\ne1$ |

**Inequalities with a quotient:** bring everything to one side, factorise, mark the zeros on a number line, and find the sign in each part (wavy curve method).

> [!TIP]
> $\sqrt{\log_{0.3}g}$: base below $1$, so $\log\ge0$ means $0<g\le1$. The lower limit $0<g$ is easily forgotten.

> [!WARNING]
> Never multiply an inequality by an expression with $x$. You do not know its sign.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "For which $x$ is $f$ defined".

**When does it fail?** All conditions must hold **together**: intersection.

**Do not mix it up with.** Root: $\ge0$. Logarithm: $\gt0$. Denominator: $\ne0$.

**Small example.** $\dfrac1{\sqrt{x-3}}$?

$x\gt3$.

**30-second question.** $\sqrt{x}+\sqrt{-x}$?

<details><summary>Answer</summary>

Only $x=0$.

</details>

</details>

📖 [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#l8) · ✏️ [B11](./02-solved-numericals.md#b11) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [A4](./02-solved-numericals.md#a4) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8)

---

<a id="10-range"></a>
## 10. Finding the range

![10. Finding the range](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Kind of function | Method |
|---|---|
| $\dfrac{\text{linear}}{\text{linear}}$ | solve for $x$; one value is missing: $\frac ac$ |
| $\dfrac{\text{quadratic}}{\text{quadratic}}$ | set $=y$, discriminant $\ge0$ |
| quadratic | complete the square |
| $\frac1{g}$, $\sqrt g$, $a^g$ | find the range of $g$ first, then go outward |
| $x+\frac1x$ | at least $2$ for $x>0$, at most $-2$ for $x<0$ |
| $a\sin x+b\cos x$ | $\left[-\sqrt{a^2+b^2},\ \sqrt{a^2+b^2}\right]$ |

$$\boxed{y=f(x):\ \text{for which } y \text{ is there a real } x \text{ in the domain?}}$$

> [!IMPORTANT]
> In the discriminant method check two things at the end: the value of $y$ that makes the equation **linear**, and common factors of numerator and denominator.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- "Which values does $f$ take".

**When does it fail?** Check the case that makes the quadratic linear by itself.

**Do not mix it up with.** Quadratic in $x$: $D\ge0$. Sine or cosine: from $-1$ to $1$, step by step.

**Small example.** $3-2\sin x$?

$[1,5]$.

**30-second question.** $\dfrac1{x^2+2}$?

<details><summary>Answer</summary>

$\left(0,\tfrac12\right]$.

</details>

</details>

📖 [Lesson 9: Range: which outputs really come?](./00-learn.md#l9) · ✏️ [B12](./02-solved-numericals.md#b12) [M6](./02-solved-numericals.md#m6) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [A5](./02-solved-numericals.md#a5) [A8](./02-solved-numericals.md#a8) [A14](./02-solved-numericals.md#a14) · 🎓 [JA5](./06-iit-jee.md#ja5)

---

<a id="11-types"></a>
## 11. One-one, onto and counting functions

![11. One-one, onto and counting functions](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **One-one (injective):** different inputs → different outputs. Test: $f(p)=f(q)\Rightarrow p=q$. Graph: each **horizontal** line meets it at most once.
- **Onto (surjective):** range = codomain.
- **Bijective:** both. Then every element has exactly one partner.

**Counting** for $n(A)=m$, $n(B)=n$:

| What | Number |
|---|---|
| all functions | $n^m$ |
| one-one ($m\le n$) | $n(n-1)\cdots(n-m+1)$ |
| onto ($m\ge n$) | $n^m-\binom n1(n-1)^m+\binom n2(n-2)^m-\cdots$ |
| bijective ($m=n$) | $n!$ |
| reflexive relations on $m$ elements | $2^{m^2-m}$ |
| symmetric relations | $2^{m(m+1)/2}$ |
| equivalence relations for $m=1,2,3,4,5$ | $1,2,5,15,52$ |

> [!TIP]
> $n^m$: the **inputs** choose, so their number is the exponent. "Output to the power of input."

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- "One-one", "onto", "how many functions".

**When does it fail?** "Onto" depends on the given codomain.

**Do not mix it up with.** $n(A)=m$, $n(B)=n$: all $n^m$, one-one $n(n-1)\cdots$.

**Small example.** $2$ elements to $3$: one-one?

$3(2)=6$.

**30-second question.** $3$ elements onto $4$?

<details><summary>Answer</summary>

Impossible.

</details>

</details>

📖 [Lesson 10: One-one, onto, and how many functions](./00-learn.md#l10) · ✏️ [M11](./02-solved-numericals.md#m11) [M13](./02-solved-numericals.md#m13) [A3](./02-solved-numericals.md#a3) [A7](./02-solved-numericals.md#a7) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7)

---

<a id="12-inverse"></a>
## 12. Composition and inverse

![12. Composition and inverse](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$(g\circ f)(x) = g(f(x))$: first $f$, then $g$. In general $g\circ f\ne f\circ g$.

**Inverse** $f^{-1}$ exists only if $f$ is **bijective**.

1. Write $y=f(x)$.
2. Solve for $x$.
3. Exchange the letters.
4. Domain of $f^{-1}$ = range of $f$.

$$\boxed{(g\circ f)^{-1} = f^{-1}\circ g^{-1}}$$

First socks, then shoes. Undo: first the shoes, then the socks.

- The graphs of $f$ and $f^{-1}$ are mirror images in the line $y=x$.
- If $g\circ f$ is one-one, then $f$ is one-one. If $g\circ f$ is onto, then $g$ is onto.

> [!WARNING]
> $f^{-1}(x)$ is not $\dfrac1{f(x)}$.

> [!NOTE]
> Points where $f$ and $f^{-1}$ meet need not lie on $y=x$. For $f(x)=1-x$ the two graphs are the same line. If $f$ is **growing**, all of them lie on $y=x$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- $f\circ g$, $f^{-1}$, "apply $n$ times".

**When does it fail?** $f^{-1}(x)$ is not $\dfrac1{f(x)}$.

**Do not mix it up with.** In $f(g(x))$ the **inner** one works first.

**Small example.** $f(x)=3x-2$: $f^{-1}$?

$\dfrac{x+2}3$.

**30-second question.** When does $f^{-1}$ exist?

<details><summary>Answer</summary>

If $f$ is one-one and onto.

</details>

</details>

📖 [Lesson 11: One after the other, and back again](./00-learn.md#l11) · ✏️ [B14](./02-solved-numericals.md#b14) [M12](./02-solved-numericals.md#m12) [A9](./02-solved-numericals.md#a9) [A15](./02-solved-numericals.md#a15) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA10](./06-iit-jee.md#ja10)

---

<a id="13-symmetry"></a>
## 13. Even, odd, periodic, and equations with f

![13. Even, odd, periodic, and equations with f](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Test | Graph | Examples |
|---|---|---|---|
| even | $f(-x)=f(x)$ | mirror in the $y$-axis | $x^2$, $\cos x$ |
| odd | $f(-x)=-f(x)$ | half turn about the origin | $x^3$, $\sin x$ |

Every function on a symmetric domain is the sum of an even and an odd one: $f(x)=\dfrac{f(x)+f(-x)}2+\dfrac{f(x)-f(-x)}2$.

**Period:** the smallest $T>0$ with $f(x+T)=f(x)$. If $f(x)$ has period $T$, then $f(kx)$ has period $\dfrac T{\lvert k\rvert}$. For a sum: the LCM is **a** period; check for a smaller one.

**Equations with an unknown** $f$: put in clever values: $x=0$, $x=1$, $\frac1x$, $1-x$, $-x$.

| Equation (for "nice" functions) | Solution |
|---|---|
| $f(x+y)=f(x)+f(y)$ | $f(x)=kx$ |
| $f(x+y)=f(x)f(y)$ | $f(x)=a^x$ (or $0$) |
| $f(xy)=f(x)+f(y)$, $x,y>0$ | $f(x)=k\log x$ |

> [!TIP]
> $f(x)=\dfrac{a^x}{a^x+\sqrt a}$ always gives $f(x)+f(1-x)=1$. Long sums become pairs.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- "Even", "odd", "period", $f(x)+f(1-x)$.

**When does it fail?** A function can be neither even nor odd.

**Do not mix it up with.** **Even:** mirror at the $y$-axis. **Odd:** turned about the origin.

**Small example.** Period of $\cos4x$?

$\dfrac{2\pi}4=\dfrac\pi2$.

**30-second question.** Odd and defined at $0$: $f(0)$?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 12: Mirrors, waves and rules with f](./00-learn.md#l12) · ✏️ [B15](./02-solved-numericals.md#b15) [M15](./02-solved-numericals.md#m15) [A6](./02-solved-numericals.md#a6) [A11](./02-solved-numericals.md#a11) · 🎓 [JA1](./06-iit-jee.md#ja1)

---

<a id="14-go-deeper"></a>
## 14. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Sets and subsets | [B1](./02-solved-numericals.md#b1--writing-a-set), [B2](./02-solved-numericals.md#b2--element-or-subset) | [M3](./02-solved-numericals.md#m3--two-power-sets) | [A12](./02-solved-numericals.md#a12--two-disjoint-subsets), [P37](./03-practice.md#p37--subset-pairs) |
| Venn and counting | [B4](./02-solved-numericals.md#b4--two-sports) | [M1](./02-solved-numericals.md#m1--three-subjects), [M2](./02-solved-numericals.md#m2--smallest-and-largest-overlap) | [A1](./02-solved-numericals.md#a1--numbers-that-escape), [P44](./03-practice.md#p44--galaxies) |
| Relations | [B8](./02-solved-numericals.md#b8--checking-a-relation) | [M9](./02-solved-numericals.md#m9--remainders), [M10](./02-solved-numericals.md#m10--a-relation-with-no-luck) | [A2](./02-solved-numericals.md#a2--how-many-equivalence-relations), [A13](./02-solved-numericals.md#a13--counting-special-relations) |
| Domain | [B11](./02-solved-numericals.md#b11--two-domains) | [M4](./02-solved-numericals.md#m4--root-and-fraction-together), [M5](./02-solved-numericals.md#m5--logarithm-and-root) | [A4](./02-solved-numericals.md#a4--base-below-one), [P33](./03-practice.md#p33--a-base-with-x) |
| Range | [B12](./02-solved-numericals.md#b12--two-ranges) | [M6](./02-solved-numericals.md#m6--range-by-the-discriminant), [M7](./02-solved-numericals.md#m7--quadratic-over-quadratic) | [A14](./02-solved-numericals.md#a14--every-real-value), [P45](./03-practice.md#p45--integers-in-a-range) |
| One-one and onto | [B9](./02-solved-numericals.md#b9--function-or-not) | [M11](./02-solved-numericals.md#m11--one-one-and-onto), [M13](./02-solved-numericals.md#m13--counting-functions) | [A3](./02-solved-numericals.md#a3--onto-functions), [A7](./02-solved-numericals.md#a7--statements-about-one-function) |
| Composition and inverse | [B14](./02-solved-numericals.md#b14--which-comes-first) | [M12](./02-solved-numericals.md#m12--a-function-that-undoes-itself), [P27](./03-practice.md#p27--squeezed-line) | [A9](./02-solved-numericals.md#a9--a-hundred-times), [A15](./02-solved-numericals.md#a15--folding-twice) |
| $[x]$ and $\lbrace x\rbrace$ | [B13](./02-solved-numericals.md#b13--greatest-integer) | [M14](./02-solved-numericals.md#m14--brackets-that-are-not-brackets) | [A10](./02-solved-numericals.md#a10--integer-and-fraction-in-one-equation), [P41](./03-practice.md#p41--square-of-the-floor) |
| Period, even, odd | [B15](./02-solved-numericals.md#b15--even-or-odd) | [M15](./02-solved-numericals.md#m15--periods) | [P39](./03-practice.md#p39--matching-periods) |
| Equations with $f$ | [P28](./03-practice.md#p28--find-the-outer-function) | [P36](./03-practice.md#p36--a-new-variable) | [A6](./02-solved-numericals.md#a6--a-function-hidden-in-an-equation), [A11](./02-solved-numericals.md#a11--pairs-that-add-to-one) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c15.webp)

> A set is a clear collection, a relation is a set of pairs, and a function is a relation with exactly one output for every input. Count with inclusion–exclusion. Equivalence relations cut a set into classes. For the domain ask what is allowed, for the range ask which values are reached. Only a one-one and onto function can be undone.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
