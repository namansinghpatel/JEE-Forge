# Relations and Functions — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $[x]$: greatest whole number $\le x$; $\lbrace x\rbrace=x-[x]$; $aRb$: $a$ is related to $b$.

> 🎮 **Play the chapter:** [The secret post office](https://namansinghpatel.github.io/JEE-Forge/play/relations-functions.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [A table of yes and no](#1-a-plan-for-every-question)
2. [Three questions make drawers](#2-why-reflexive-cannot-be-left)
3. [One input, one output: one-one](#5-one-one-and-derivative)
4. [Nobody is left out: onto](#4-counting-onto-functions)
5. [Machines in a row](#6-which-half-of-the-compositio)
6. [The way back](#inverse)
7. [Shift, press, fold](#8-graph-moves)
8. [The unknown is a function](#7-solving-an-equation-with-f-s)
9. [Functions in the sky](#9-functions-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. A table of yes and no

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** sets and pairs $(a,b)$.<br>
**The next question:** what is a relation, and how many are there?

🎬 Each cell is one question: is $a$ related to $b$? The blue and the green dot are mirror partners.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: A relation is a table of yes and no">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Relations as tables">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A **relation** from $A$ to $B$ is any set of pairs: $R\subseteq A\times B$.

**Step 2.** Write it as a table: $1$ in row $a$, column $b$ if $aRb$.

**Step 3.** Each cell is free: $2^{n(A)\cdot n(B)}$ relations; on one set $2^{n^2}$.

**Step 4.** **Reflexive:** the diagonal is full. **Symmetric:** mirror image in the diagonal.

**Step 5.** Count the cells that are still free: diagonal $n$, mirror pairs $\dfrac{n(n-1)}2$.

**⭐ Result.** reflexive $2^{n^2-n}$, $\quad$ symmetric $2^{n(n+1)/2}$

**📎 Also useful.**

**A plan for every question of this chapter**

| Question | First step |
|---|---|
| is $R$ an equivalence relation? | look for a counterexample to transitive |
| how many relations or functions? | table of free choices |
| one-one? | derivative, or two inputs with one output |
| onto? | range against the written codomain |
| $f^{-1}$? | bijective? then solve for $x$ |
| equation with $f$ | put in $0$, $1$, $-x$, $\frac1x$ |
| $f(f(\ldots))$ | two or three steps, look for a cycle |

Always write down domain and codomain first. Half of all mistakes are made there.

<a id="3-relations-as-tables"></a>

| Property | Table |
|---|---|
| reflexive | diagonal full of $1$ |
| symmetric | mirror image in the diagonal |
| antisymmetric | mirror cells never both $1$ |
| equivalence | after sorting: square blocks along the diagonal |

- Free choice: $2$ for a cell of the diagonal, $4$ for a pair (symmetric $2$, antisymmetric $3$).
- Antisymmetric: $2^n\cdot3^{n(n-1)/2}$. Reflexive and symmetric: $2^{n(n-1)/2}$.
- Only for transitive relations there is no simple formula. On $3$ elements there are $171$.
- Names: empty, universal ($A\times A$), identity (only $(a,a)$), inverse $R^{-1}$ (every pair turned round).

</details>

> 🟡 **Key idea:** Counting relations = counting free cells.

> 🟢 **Tip:** Draw the $3\times3$ table once; then you need no formula.

> 🔴 **Careful:** Reflexive needs **all** elements of the set.



### ✋ Your turn

$n(A)=3$, $n(B)=2$: relations from $A$ to $B$?

<details><summary>💡 Hint</summary>

$6$ cells.

</details>

<details><summary>✅ Answer</summary>

$2^6=\mathbf{64}$.

</details>

### 🎓 Exam level

On a set with $3$ elements: how many relations are (a) reflexive, (b) symmetric, (c) reflexive and symmetric, (d) symmetric but not reflexive?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Free cells.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2^6=\mathbf{64}$, **(b)** $2^{3+3}=\mathbf{64}$, **(c)** $2^3=\mathbf8$, **(d)** $64-8=\mathbf{56}$.

**🔍 Test.** With $1$ element: reflexive $1$, symmetric $2$, both $1$. The formulas give $2^0,2^1,2^0$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [M3](./02-solved-numericals.md#m3) · [A6](./02-solved-numericals.md#a6) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P5](./03-practice.md#p5) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** There is a third property, and only the three together make something beautiful.

---

<a id="2-why-reflexive-cannot-be-left"></a>
## 🤿 2. Three questions make drawers

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** reflexive, symmetric.<br>
**The next question:** when does a relation sort things into classes?

🎬 Each number falls into the drawer of its remainder. Nobody is in two drawers, nobody is left out.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Three questions sort into drawers">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Equivalence relations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Transitive:** $aRb$ and $bRc\Rightarrow aRc$: every chain has its short cut.

**Step 2.** All three: **equivalence relation**: it sorts the set into **classes**.

**Step 3.** Two classes are equal or have nothing in common.

**Step 4.** Number of pairs $=\sum(\text{size of the drawer})^2$.

**Step 5.** To show **no** one counterexample is enough. To show **yes** you need general letters.

**⭐ Result.** equivalence relation $=$ a way to sort into drawers

**📎 Also useful.**

**Why reflexive cannot be left out.** A false proof: "Symmetric: $aRb\Rightarrow bRa$. Transitive: $aRb,\ bRa\Rightarrow aRa$. So reflexive follows."

**Where is the gap?** It needs a $b$ with $aRb$. An element without any partner has none.

**Example:** $A=\lbrace 1,2,3\rbrace$, $R=\lbrace (1,1),(1,2),(2,1),(2,2)\rbrace$: symmetric and transitive, but $(3,3)$ is missing. A favourite assertion–reason question.

| Relation | Classes |
|---|---|
| $a-b$ divisible by $n$ (on $\mathbb Z$) | $n$ classes, one for each remainder |
| parallel or equal lines | directions |
| similar triangles | shapes |

- Ways to sort: $1,2,5,15,52$ for $n=1,\ldots,5$.

</details>

> 🟡 **Key idea:** Count the drawers, not the pairs.

> 🟢 **Tip:** Smallest equivalence relation that contains given pairs: join the drawers that are touched.

> 🔴 **Careful:** $R=\lbrace(1,2)\rbrace$ is transitive: there is no chain that could break it.



### ✋ Your turn

How many equivalence relations on $\lbrace1,2,3\rbrace$ contain $(1,2)$?

<details><summary>💡 Hint</summary>

$1$ and $2$ share a drawer. And $3$?

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$.

</details>

### 🎓 Exam level

(a) $a-b$ divisible by $3$ on $\lbrace1,\ldots,10\rbrace$: number of pairs? (b) Smallest equivalence relation on $\lbrace1,2,3,4,5\rbrace$ with $(1,2)$ and $(2,3)$: pairs? (c) Is $|a-b|\le2$ an equivalence relation?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Sizes of the drawers. Chain.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $4,3,3$: $16+9+9=\mathbf{34}$. **(b)** $\lbrace1,2,3\rbrace,\lbrace4\rbrace,\lbrace5\rbrace$: $9+1+1=\mathbf{11}$. **(c)** **No:** $1R3$, $3R5$, but not $1R5$.

**🔍 Test.** (b) without reflexive pairs of $4$ and $5$ only $9$: not reflexive. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P16](./03-practice.md#p16) · [P31](./03-practice.md#p31) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** A function is a relation with good manners: each input has exactly one partner.

---

<a id="5-one-one-and-derivative"></a>
## 🤿 3. One input, one output: one-one

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** function: each $x$ has exactly one $f(x)$.<br>
**The next question:** can two inputs have the same output?

🎬 The blue line meets the red curve up to three times, the green one always once.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The horizontal line test">

<img src="./assets/deep/depth3.webp" width="600" alt="3. One-one functions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **One-one:** $f(x_1)=f(x_2)\Rightarrow x_1=x_2$.

**Step 2.** Graph: every **horizontal** line meets it at most once.

**Step 3.** Always rising or always falling: one-one: $f'$ does not change its sign.

**Step 4.** A single zero of $f'$ does no harm: $x^3$.

**Step 5.** To show many-one: find two inputs with one output. Even and periodic functions are always many-one.

**⭐ Result.** one-one $\iff f'\ge0$ (or $\le0$), zero only at single points

**📎 Also useful.**

- $x^3+ax^2+bx+c$: one-one for $a^2\le3b$.
- $ax+\sin x$: one-one for $|a|\ge1$.

**Domain with gaps:** the test works only on each piece. $\dfrac1x$ falls on both pieces, and is one-one on the whole. $\tan x$ rises on every piece, but is many-one. Never use $f'$ across a gap.

- Equal functions: same domain **and** same values: $\dfrac{x^2}x$ and $x$ are different.

</details>

> 🟡 **Key idea:** Going one way only, you never meet the same height twice.

> 🟢 **Tip:** Fraction $\dfrac{ax+b}{cx+d}$: always one-one (if $ad\ne bc$).

> 🔴 **Careful:** $f'(x)=0$ at a single point is allowed.



### ✋ Your turn

Is $f(x)=x+\sin x$ one-one on $\mathbb R$?

<details><summary>💡 Hint</summary>

$1+\cos x$.

</details>

<details><summary>✅ Answer</summary>

**Yes**: $f'\ge0$, zero only at single points.

</details>

### 🎓 Exam level

For which $a$ is $f(x)=x^3+ax^2+12x+5$ one-one on $\mathbb R$? Is it then onto, too?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$f'$ without change of sign: $D\le0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$3x^2+2ax+12$: $4a^2-144\le0$: $\mathbf{-6\le a\le6}$.

Odd degree: goes from $-\infty$ to $\infty$: **onto**.

**🔍 Test.** $a^2\le3b=36$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M5](./02-solved-numericals.md#m5) · [P7](./03-practice.md#p7) · [P33](./03-practice.md#p33) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** No input shares its output. But is every output used?

---

<a id="4-counting-onto-functions"></a>
## 🤿 4. Nobody is left out: onto

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** range: all values that occur.<br>
**The next question:** is every element of the codomain reached, and how do you count such functions?

🎬 Five letters fly into three boxes. Onto means: at the end no box is empty.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Is anyone left empty?">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Onto functions and counting">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Onto:** range = codomain. Test: solve $y=f(x)$ for $x$; is there a solution for **every** $y\in B$?

**Step 2.** Onto depends on the **codomain** that is written down, not on the formula.

**Step 3.** **Bijective** = one-one and onto.

**Step 4.** $m$ elements into $n$: all $n^m$; one-one $n(n-1)\cdots$; bijective $n!$.

**Step 5.** Onto: take away those that miss a box, add back those that miss two.

**⭐ Result.** onto $=n^m-\dbinom n1(n-1)^m+\dbinom n2(n-2)^m-\ldots$

**📎 Also useful.**

| $m$ | $n=2$ | $n=3$ | $n=4$ |
|---|---|---|---|
| $3$ | $6$ | $6$ | |
| $4$ | $14$ | $36$ | $24$ |
| $5$ | $30$ | $150$ | $240$ |
| $6$ | $62$ | $540$ | $1560$ |

- $n=2$: $2^m-2$. $m=n+1$: one box gets two: $\dbinom{n+1}2n!$; check: $\dbinom42\cdot3!=36$.
- **Finite** sets of equal size: one-one $\iff$ onto.
- A polynomial of odd degree is onto $\mathbb R$, one of even degree never.

**Range, methods:** solve for $x$ and demand real solutions ($D\ge0$); complete the square or use the derivative; put $x=a\sin\theta$ for $\sqrt{a^2-x^2}$; nested: from inside to outside.

</details>

> 🟡 **Key idea:** One-one: no box with two. Onto: no empty box.

> 🟢 **Tip:** $m\lt n$: never onto. $m\gt n$: never one-one.

> 🔴 **Careful:** $x^2$: $\mathbb R\to\mathbb R$ is not onto, $\mathbb R\to[0,\infty)$ is.



### ✋ Your turn

Onto functions from $4$ elements to $2$?

<details><summary>💡 Hint</summary>

$2^m-2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{14}$.

</details>

### 🎓 Exam level

(a) Onto functions from $5$ elements to $3$? (b) $f:\mathbb R\to\mathbb R$, $f(x)=\dfrac x{1+x^2}$: range? One-one, onto?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formula. Then $D\ge0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $243-3\cdot32+3=\mathbf{150}$.

**(b)** $yx^2-x+y=0$: $1-4y^2\ge0$: $\mathbf{\left[-\frac12,\frac12\right]}$: not onto. $f(2)=f\left(\frac12\right)=\frac25$: not one-one.

**🔍 Test.** (a) $5$ into $3$: sizes $3,1,1$: $60$; $2,2,1$: $90$. Together $150$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B15](./02-solved-numericals.md#b15) · [M4](./02-solved-numericals.md#m4) · [M6](./02-solved-numericals.md#m6) · [M11](./02-solved-numericals.md#m11) · [P6](./03-practice.md#p6) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P29](./03-practice.md#p29) · [P32](./03-practice.md#p32) · [JM6](./06-iit-jee.md#jm6) · [JA2](./06-iit-jee.md#ja2) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** What happens if one function feeds the next?

---

<a id="6-which-half-of-the-compositio"></a>
## 🤿 5. Machines in a row

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $f(x)$: a machine.<br>
**The next question:** what does $g(f(x))$ inherit from $f$ and $g$?

🎬 The same two machines in the other order: $7$ or $25$.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Two machines in a row">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Composition">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $(g\circ f)(x)=g(f(x))$: **first** $f$, then $g$. Usually $g\circ f\ne f\circ g$.

**Step 2.** Domain: all $x$ of $f$ for which $f(x)$ may go into $g$.

**Step 3.** $g\circ f$ one-one: then $f$ is one-one. (What $f$ throws together, $g$ cannot separate.)

**Step 4.** $g\circ f$ onto: then $g$ is onto. ($g$ comes last.)

**Step 5.** Many times the same machine: calculate two or three steps and look for a **cycle**.

**⭐ Result.** $g\circ f$ one-one $\Rightarrow f$ one-one; $\quad$ onto $\Rightarrow g$ onto

**📎 Also useful.**

**Not needed:** $f:\lbrace 1\rbrace \to\lbrace 1,2\rbrace$, $f(1)=1$, and $g:\lbrace 1,2\rbrace \to\lbrace 1\rbrace$. $g\circ f$ is bijective, but $g$ is not one-one and $f$ is not onto.

| $f(x)$ | Cycle |
|---|---|
| $\dfrac1x$, $a-x$, $\dfrac{ax+b}{cx-a}$ | $2$ |
| $\dfrac1{1-x}$ | $3$ |
| $\dfrac{1+x}{1-x}$ | $4$ |

- Always $h\circ(g\circ f)=(h\circ g)\circ f$.
- **Pieces in pieces:** work in every piece of $g$ alone; ask there in which piece of $f$ the value $g(x)$ lies.
- $g(f(x))=x$ for all $x$ does not yet mean $g=f^{-1}$. Check $f(g(y))=y$, too.

</details>

> 🟡 **Key idea:** Read from right to left.

> 🟢 **Tip:** Cycle $3$ and $n$ steps: only the remainder of $n$ by $3$ counts.

> 🔴 **Careful:** Domain of $f\circ g$: also the domain of $g$.



### ✋ Your turn

$f(x)=x^2$, $g(x)=x+3$: $(f\circ g)(1)$?

<details><summary>💡 Hint</summary>

First $g$.

</details>

<details><summary>✅ Answer</summary>

$4^2=\mathbf{16}$.

</details>

### 🎓 Exam level

$f(x)=\dfrac1{1-x}$, $f_n=f\circ f\circ\ldots$ ($n$ times). Find $f_{2027}(3)$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Three steps.

</details>

<details><summary>✅ <b>Solution</b></summary>

$f(3)=-\dfrac12$, $f_2(3)=\dfrac1{1+\frac12}=\dfrac23$, $f_3(3)=\dfrac1{1-\frac23}=3$: cycle $3$.

$2027=3\cdot675+2$: $f_2(3)=\mathbf{\dfrac23}$.

**🔍 Test.** $f_3(x)=x$ in general. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B14](./02-solved-numericals.md#b14) · [M13](./02-solved-numericals.md#m13) · [A7](./02-solved-numericals.md#a7) · [A9](./02-solved-numericals.md#a9) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P22](./03-practice.md#p22) · [P36](./03-practice.md#p36) · [P38](./03-practice.md#p38) · [JM7](./06-iit-jee.md#jm7) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Can one run a machine backwards?

---

<a id="inverse"></a>
## 🤿 6. The way back

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** bijective.<br>
**The next question:** when can a function be undone, and how?

🎬 Each point jumps over the line $y=x$: $(a,b)$ becomes $(b,a)$.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Mirror in y = x">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Inverse functions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $f^{-1}$ exists exactly if $f$ is **bijective**.

**Step 2.** $y=f(x)$, solve for $x$, then swap the names.

**Step 3.** Graph: mirror image in $y=x$. Domain and range swap.

**Step 4.** $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$: shoes off first, then socks.

**Step 5.** Not one-one? **Cut the domain**: the sign of the root follows from the piece.

**⭐ Result.** $f^{-1}(f(x))=x,\qquad f(f^{-1}(y))=y$

**📎 Also useful.**

- $x^2-4x+7$ on $[2,\infty)$: $(x-2)^2+3$: $f^{-1}(x)=2+\sqrt{x-3}$.
- **Solving $f(x)=f^{-1}(x)$:** if $f$ is **rising**, all solutions lie on $y=x$: solve $f(x)=x$. Falling $f$: there can be further pairs off the line; $f(x)=1-x$ is its own inverse everywhere.
- $f^{-1}=f$: $f(f(x))=x$: the graph is its own mirror image.
- Slope of the way back: $(f^{-1})'(b)=\dfrac1{f'(a)}$ with $b=f(a)$.

</details>

> 🟡 **Key idea:** Inverse means: turn every arrow round.

> 🟢 **Tip:** Value only? $f^{-1}(5)$: solve $f(x)=5$, no formula needed.

> 🔴 **Careful:** $f^{-1}(x)\ne\dfrac1{f(x)}$.



### ✋ Your turn

$f(x)=\dfrac{2x+1}{x-3}$: $f^{-1}(x)$?

<details><summary>💡 Hint</summary>

Solve for $x$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac{3x+1}{x-2}}$.

</details>

### 🎓 Exam level

$f:[0,\infty)\to[-2,\infty)$, $f(x)=x^2-2$. (a) $f^{-1}$? (b) Solve $f(x)=f^{-1}(x)$. (c) Slope of $f^{-1}$ at $x=2$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Rising: $f(x)=x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sqrt{x+2}$. **(b)** $x^2-x-2=0$: $x=\mathbf2$ ($-1$ is not in the domain).

**(c)** $f(2)=2$, $f'(2)=4$: $\mathbf{\dfrac14}$.

**🔍 Test.** $\dfrac1{2\sqrt{x+2}}$ at $2$: $\dfrac14$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M8](./02-solved-numericals.md#m8) · [A1](./02-solved-numericals.md#a1) · [A4](./02-solved-numericals.md#a4) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P37](./03-practice.md#p37) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Mirroring was one way to move a graph. There are more.

---

<a id="8-graph-moves"></a>
## 🤿 7. Shift, press, fold

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** graphs of $x^2$, $|x|$, $\sin x$.<br>
**The next question:** how do you see the number of solutions without calculating?

🎬 The part under the axis is folded up. Now the green line meets the curve four times.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Fold it, then count">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Graph moves, symmetry, periods">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Draw the simple graph, then move it. Number of solutions = number of meetings.

**Step 2.** **Even:** $f(-x)=f(x)$, mirror. **Odd:** $f(-x)=-f(x)$, half turn, $f(0)=0$.

**Step 3.** **Period:** $f(x+T)=f(x)$; $f(ax+b)$ has $\dfrac T{|a|}$; sums: common multiple.

**Step 4.** Two mirror lines $a$, $b$: period $2|a-b|$. A line and a centre: $4|a-b|$.

**Step 5.** $[x]$: write $x=I+f$ with $0\le f\lt1$: only a few $I$ are possible.

**⭐ Result.** solutions of $f(x)=k$: lay a line at height $k$ and count

**📎 Also useful.**

| New function | What happens to the graph |
|---|---|
| $f(x-a)$ | $a$ to the right |
| $f(x)+b$ | $b$ up |
| $f(ax)$ | pressed together $a$ times in $x$ |
| $-f(x)$ | mirror in the $x$-axis |
| $f(-x)$ | mirror in the $y$-axis |
| $\lvert f(x)\rvert$ | lower part folded up |
| $f(\lvert x\rvert)$ | right half copied to the left |
| $f^{-1}(x)$ | mirror in $y=x$ |

**Order:** $f(ax+b)$: first shift by $b$, then press by $a$.

- $f(x+a)=-f(x)$ or $\dfrac1{f(x)}$: period $2a$.
- $[x]+[-x]=0$ for whole $x$, otherwise $-1$. $[-2.3]=-3$, $\lbrace-2.3\rbrace=0.7$.
- Every $f$ = even part $\dfrac{f(x)+f(-x)}2$ + odd part.

</details>

> 🟡 **Key idea:** Draw, fold, count.

> 🟢 **Tip:** $|\sin x|+|\cos x|$: period $\frac\pi2$, smaller than both: always test half of it.

> 🔴 **Careful:** Odd function with $0$ in the domain: $f(0)=0$.



### ✋ Your turn

Period of $\sin3x+\cos2x$?

<details><summary>💡 Hint</summary>

$\frac{2\pi}3$ and $\pi$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2\pi}$.

</details>

### 🎓 Exam level

(a) How many solutions has $|x^2-4|=k$ for $k=3,4,5$? (b) Solve $4\lbrace x\rbrace=x+[x]$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Fold. Then $x=I+f$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{4,\ 3,\ 2}$.

**(b)** $4f=2I+f$: $f=\dfrac{2I}3$: $I=0$: $x=\mathbf0$; $I=1$: $f=\dfrac23$: $x=\mathbf{\dfrac53}$.

**🔍 Test.** $4\cdot\frac23=\frac83=\frac53+1$. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M7](./02-solved-numericals.md#m7) · [M12](./02-solved-numericals.md#m12) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A5](./02-solved-numericals.md#a5) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [A14](./02-solved-numericals.md#a14) · [P15](./03-practice.md#p15) · [P26](./03-practice.md#p26) · [P28](./03-practice.md#p28) · [P30](./03-practice.md#p30) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [JM8](./06-iit-jee.md#jm8) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Sometimes the function itself is the unknown.

---

<a id="7-solving-an-equation-with-f-s"></a>
## 🤿 8. The unknown is a function

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $x$ may be anything.<br>
**The next question:** how do you find $f$ from a rule like $f(x+y)=\ldots$?

🎬 $x$ and $\frac1x$ change places. That gives a second equation for free.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Put in a clever value">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Functional equations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Put in good values: $0$, $1$, $y=x$, $y=-x$, $\dfrac1x$.

**Step 2.** **Two equations:** in $af(x)+bf\left(\frac1x\right)=g(x)$ replace $x$ by $\frac1x$ and solve.

**Step 3.** **With derivative:** $\dfrac{f(x+h)-f(x)}h$, use the rule, let $h\to0$.

**Step 4.** Known: $f(x+y)=f(x)+f(y)$: $kx$. $f(x+y)=f(x)f(y)$: $a^x$.

**Step 5.** **Pairs:** if $f(x)+f(1-x)=1$, long sums collapse.

**⭐ Result.** replace, compare, solve, and **test**

**📎 Also useful.**

**Example:** $f(x+y)=f(x)+f(y)+2xy$, $f(1)=4$, $f$ differentiable.

1. $x=y=0$: $f(0)=0$.
2. $\dfrac{f(x+h)-f(x)}h=\dfrac{f(h)}h+2x$.
3. $h\to0$: $f'(x)=f'(0)+2x$.
4. $f(x)=x^2+cx$. $f(1)=4$: $c=3$.

**Without derivative:** guess the disturbing part. $g(x)=f(x)-x^2$ satisfies $g(x+y)=g(x)+g(y)$. For whole numbers only: $f(n+1)=f(n)+f(1)+2n$, then add up.

| Rule (continuous $f$) | Solution |
|---|---|
| $f(x+y)=f(x)+f(y)$ | $kx$ |
| $f(x+y)=f(x)f(y)$ | $a^x$ or $0$ |
| $f(xy)=f(x)+f(y)$ | $k\ln x$ |
| $f(xy)=f(x)f(y)$ | $x^k$ or $0$ |
| $f(x)f\left(\frac1x\right)=f(x)+f\left(\frac1x\right)$, polynomial | $1\pm x^n$ |

- $f(x)=\dfrac{a^x}{a^x+\sqrt a}$: $f(x)+f(1-x)=1$.

</details>

> 🟡 **Key idea:** The rule holds for **all** $x$: you may choose the best one.

> 🟢 **Tip:** Plus to plus: line. Plus to times: power. Times to plus: logarithm.

> 🔴 **Careful:** Always put your solution back into the rule.



### ✋ Your turn

$2f(x)+f\left(\frac1x\right)=3x$: $f(x)$?

<details><summary>💡 Hint</summary>

Swap.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2x-\dfrac1x}$.

</details>

### 🎓 Exam level

(a) $f(x+y)=f(x)+f(y)+2xy$, $f(1)=4$: $f(10)$? (b) $f(x)=\dfrac{4^x}{4^x+2}$: $f\left(\frac1{100}\right)+\ldots+f\left(\frac{99}{100}\right)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) above. (b) Pairs.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $x^2+3x$: $\mathbf{130}$.

**(b)** $f(x)+f(1-x)=1$: $49$ pairs and $f\left(\frac12\right)=\frac12$: $\mathbf{49.5}$.

**🔍 Test.** (a) $f(2)=4+4+2=10=4+6$. Right.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [P27](./03-practice.md#p27) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Where does the sky use all this?

---

<a id="9-functions-in-the-sky"></a>
## 🤿 9. Functions in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** inverse, classes, periods, repeated machines.<br>
**The next question:** how do astronomers use relations and functions?

🎬 Equal times, unequal steps. Time to place: an inverse without a formula.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Kepler's equation">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Magnitudes, star classes, Kepler equation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Brightness:** $m=-2.5\lg\dfrac F{F_0}$: falling: bright stars have small numbers. Inverse: $\dfrac F{F_0}=10^{-0.4m}$.

**Step 2.** Five magnitudes are a factor of $100$.

**Step 3.** **Classes** O, B, A, F, G, K, M: "has the same class as" is an equivalence relation. The Sun is a G star.

**Step 4.** **Periods:** some stars repeat like $f(t+T)=f(t)$. From $T$ alone one finds their true brightness, and from that the distance.

**Step 5.** **Kepler:** $M=E-e\sin E$: one-one for $e\lt1$, so the inverse exists, but no formula: computers repeat $E\to M+e\sin E$.

**⭐ Result.** $\dfrac{F_1}{F_2}=10^{\thinspace0.4(m_2-m_1)}$

**📎 Also useful.**

- Derivative $1-e\cos E\gt0$: that is why it is one-one.
- Repeated composition works, because each step makes the error smaller by the factor $e$ or more.
- Dating with carbon-14, pH, loudness in decibel: all are logarithms and their inverses.

</details>

> 🟡 **Key idea:** An inverse can exist although nobody can write it down.

> 🟢 **Tip:** Difference of $1$ magnitude: factor $2.512$.

> 🔴 **Careful:** Larger magnitude means **fainter**.



### ✋ Your turn

A star has magnitude $6$, another $1$. Ratio of light?

<details><summary>💡 Hint</summary>

Five steps.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{100}$.

</details>

### 🎓 Exam level

(a) The Sun has $-26.7$, Sirius $-1.5$. How many times more light comes from the Sun? (b) $e=0.5$: which part of the year has passed when $E=90^\circ$ (top of the orbit, seen from the centre)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$10^{0.4\Delta m}$. Radians!

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $10^{0.4\cdot25.2}=10^{10.1}=\mathbf{1.2\times10^{10}}$.

**(b)** $M=\dfrac\pi2-0.5=1.07$; $\dfrac{1.07}{2\pi}=\mathbf{0.17}$, not $0.25$.

**🔍 Test.** Near the Sun the planet is fast: a quarter of the way takes less than a quarter of the time. Right.

</details>

🎯 **More of this kind:** [A13](./02-solved-numericals.md#a13) · [A15](./02-solved-numericals.md#a15) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Arrows and drawers | 1, 2, 3, 4 | Free cells count relations; three properties sort; one-one and onto look at the targets. |
| Machines | 5, 6, 8 | In a row, backwards, and sometimes unknown. |
| Look at the graph | 7, 9 | Shift, fold, mirror, count; the sky repeats, too. |

### 🏁 The last dive

Let $A=\lbrace1,2,\ldots,6\rbrace$ and $f(x)=x^2-6x+11$. (a) $aRb$ means $f(a)=f(b)$. Why is this an equivalence relation on $A$? Classes and number of pairs? (b) Is $f:\mathbb R\to\mathbb R$ one-one, onto? (c) Largest domain $[c,\infty)$ on which $f$ has an inverse, and $f^{-1}$? (d) Solve $f(x)=f^{-1}(x)$ there. (e) For how many $x$ is $|f(x)-6|=k$, with $k=3$ and $k=5$? (f) How many functions from $A$ onto $\lbrace1,2,3\rbrace$ are there?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. "Has the same value" always sorts (depth 2).
2. Complete the square (depths 3, 4).
3. Cut, solve (depth 6).
4. Rising: $f(x)=x$.
5. Shift and fold (depth 7).
6. Inclusion and exclusion (depth 4).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** "Same value as" is reflexive, symmetric, transitive. $f=(x-3)^2+2$: values $6,3,2,3,6,11$: $\lbrace1,5\rbrace,\lbrace2,4\rbrace,\lbrace3\rbrace,\lbrace6\rbrace$: $4+4+1+1=\mathbf{10}$ pairs.

**(b)** Neither: $f(1)=f(5)$; values only from $2$ on.

**(c)** $[3,\infty)$, $f^{-1}(x)=\mathbf{3+\sqrt{x-2}}$.

**(d)** $x^2-7x+11=0$: $x=\dfrac{7\pm\sqrt5}2$; in $[3,\infty)$ only $\mathbf{\dfrac{7+\sqrt5}2}$.

**(e)** $|(x-3)^2-4|=k$: $k=3$: $\mathbf4$, $k=5$: $\mathbf2$.

**(f)** $729-3\cdot64+3=\mathbf{540}$.

**🔍 Does it make sense?** (d) $x\approx4.62$: $f(x)=1.62^2+2=4.62$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The secret post office](https://namansinghpatel.github.io/JEE-Forge/play/relations-functions.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Domain and codomain** written down?
- **All elements** for reflexive?
- **Counterexample** to transitive searched?
- **Order** of $g\circ f$: first $f$?
- **Back into the rule** with your $f$?

</details>

> 🟢 **Tip:** Counting: test your formula with $1$ or $2$ elements, where you can write down everything.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Reflexive needs **all** elements of the set.
> - [ ] A single pair $(1,2)$ is transitive.
> - [ ] Onto: look at the codomain.
> - [ ] $f\circ g$: first $g$.
> - [ ] Domain of $f\circ g$: also the domain of $g$.
> - [ ] $f^{-1}(x)\ne\dfrac1{f(x)}$.
> - [ ] Domain of $f^{-1}$ = range of $f$.
> - [ ] $f'(x)=0$ at a single point is allowed for one-one.
> - [ ] Odd function with $0$ in the domain: $f(0)=0$.
> - [ ] $[-2.3]=-3$, $\lbrace -2.3\rbrace =0.7$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
