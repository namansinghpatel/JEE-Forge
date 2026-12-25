# Relations and Functions — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\mathbb R$ real numbers, $\mathbb N=\lbrace 1,2,3,\ldots\rbrace$, $\mathbb Z$ whole numbers. $[x]$ greatest whole number $\le x$, $\lbrace x\rbrace =x-[x]$. $f\circ g$ means: first $g$, then $f$. $n(A)$ number of elements.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) How many relations? · [B2](#b2) Three tests · [B3](#b3) Remainders · [B4](#b4) Perpendicular lines · [B5](#b5) Straight line · [B6](#b6) Next number · [B7](#b7) Order matters · [B8](#b8) Inverse of a fraction · [B9](#b9) Counting functions · [B10](#b10) Onto two · [B11](#b11) Even or odd? · [B12](#b12) Common period · [B13](#b13) Domain · [B14](#b14) Three times · [B15](#b15) Range of a parabola

**🟡 Medium** — [M1](#m1) Nearly an equivalence · [M2](#m2) Smallest equivalence · [M3](#m3) Counting boxes · [M4](#m4) Squeezed line · [M5](#m5) Cubic without a turn · [M6](#m6) Onto three · [M7](#m7) Domain of a double root · [M8](#m8) Inverse with a logarithm · [M9](#m9) Swap x and 1/x · [M10](#m10) Adding up · [M11](#m11) Range with D · [M12](#m12) Hidden periods · [M13](#m13) Find the outer function · [M14](#m14) Quadratic with [x] · [M15](#m15) Nobody at home

**🔴 Advanced** — [A1](#a1) Meeting its inverse · [A2](#a2) Pairs that add to one · [A3](#a3) Polynomial with a mirror · [A4](#a4) Twice gives back · [A5](#a5) Bent line · [A6](#a6) Matching: relations · [A7](#a7) Pieces inside pieces · [A8](#a8) Two shifted arguments · [A9](#a9) Two thousand times · [A10](#a10) Line plus half circle · [A11](#a11) Whole and rest · [A12](#a12) Between two mirrors · [A13](#a13) Not quite · [A14](#a14) Line with waves · [A15](#a15) How bright is the Sun?

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · How many relations?

![B1 How many relations?](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$ has $3$ and $B$ has $2$ elements. How many relations from $A$ to $B$ are there?

**Step 1.** $A\times B$ has $6$ pairs. Each one is in or out.

**✅ Answer.** $2^6=64$

</details>

---

<a id="b2"></a>
### B2 · Three tests

![B2 Three tests](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $R=\lbrace (1,1),(2,2),(3,3),(1,2),(2,3)\rbrace$ on $\lbrace 1,2,3\rbrace$. Is it reflexive, symmetric, transitive?

**Step 1.** All loops are there. $(2,1)$ is missing.

**Step 2.** $(1,2)$ and $(2,3)$ need $(1,3)$: missing.

**✅ Answer.** Only reflexive

</details>

---

<a id="b3"></a>
### B3 · Remainders

![B3 Remainders](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** On $\mathbb Z$: $aRb$ if $a-b$ is divisible by $5$. How many classes are there? Write the class of $7$.

**Step 1.** Same remainder, same class: remainders $0$ to $4$.

**✅ Answer.** $5$ classes; $\lbrace \ldots,-3,2,7,12,\ldots\rbrace$

</details>

---

<a id="b4"></a>
### B4 · Perpendicular lines

![B4 Perpendicular lines](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** On the lines of a plane: $aRb$ if $a\perp b$. Which properties has $R$?

**Step 1.** No line is perpendicular to itself.

**Step 2.** $a\perp b$, $b\perp c$: then $a\parallel c$.

**✅ Answer.** Only symmetric

</details>

---

<a id="b5"></a>
### B5 · Straight line

![B5 Straight line](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $f:\mathbb R\to\mathbb R$, $f(x)=2x+3$ is bijective and find $f^{-1}$.

**Step 1.** $2x_1+3=2x_2+3\Rightarrow x_1=x_2$.

**Step 2.** $y=2x+3$ has the solution $x=\dfrac{y-3}2$ for every $y$.

**✅ Answer.** $f^{-1}(x)=\dfrac{x-3}2$

</details>

---

<a id="b6"></a>
### B6 · Next number

![B6 Next number](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f:\mathbb N\to\mathbb N$, $f(n)=n+1$. One-one? Onto?

**Step 1.** Different numbers have different successors.

**Step 2.** $1$ is not the successor of any number.

**✅ Answer.** One-one, not onto

</details>

---

<a id="b7"></a>
### B7 · Order matters

![B7 Order matters](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=x^2$, $g(x)=x+1$. Find $(f\circ g)(x)$ and $(g\circ f)(x)$.

**Step 1.** $f(g(x))$: first $+1$, then square.

**✅ Answer.** $(x+1)^2$; $x^2+1$

</details>

---

<a id="b8"></a>
### B8 · Inverse of a fraction

![B8 Inverse of a fraction](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the inverse of $f(x)=\dfrac{2x+1}{x-3}$.

**Step 1.** $y(x-3)=2x+1$.

**Step 2.** $x(y-2)=3y+1$.

**✅ Answer.** $f^{-1}(x)=\dfrac{3x+1}{x-2}$

</details>

---

<a id="b9"></a>
### B9 · Counting functions

![B9 Counting functions](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many functions go from a set with $3$ elements to one with $5$? How many of them are one-one?

**Step 1.** Each of the $3$ has $5$ choices: $5^3$.

**Step 2.** One-one: $5\cdot4\cdot3$.

**✅ Answer.** $125$; $60$

</details>

---

<a id="b10"></a>
### B10 · Onto two

![B10 Onto two](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many onto functions go from $4$ elements to $2$?

**Step 1.** All: $2^4$. Not onto: all to one of the two.

**✅ Answer.** $14$

</details>

---

<a id="b11"></a>
### B11 · Even or odd?

![B11 Even or odd?](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Even, odd or neither: (a) $x^3+\sin x$ (b) $x^2+\cos x$ (c) $x+1$.

**Step 1.** Put in $-x$.

**✅ Answer.** (a) odd (b) even (c) neither

</details>

---

<a id="b12"></a>
### B12 · Common period

![B12 Common period](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the period of $\sin3x+\cos2x$.

**Step 1.** $\dfrac{2\pi}3$ and $\pi$: smallest common multiple.

**✅ Answer.** $2\pi$

</details>

---

<a id="b13"></a>
### B13 · Domain

![B13 Domain](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the domain of $\sqrt{x-2}+\dfrac1{x-5}$.

**Step 1.** $x\ge2$ and $x\ne5$.

**✅ Answer.** $[2,5)\cup(5,\infty)$

</details>

---

<a id="b14"></a>
### B14 · Three times

![B14 Three times](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\dfrac1{1-x}$. Find $f(f(x))$ and $f(f(f(x)))$.

**Step 1.** $f(f(x))=\dfrac1{1-\frac1{1-x}}=\dfrac{1-x}{-x}$.

**Step 2.** Put this into $f$ again.

**✅ Answer.** $\dfrac{x-1}x$; $x$

</details>

---

<a id="b15"></a>
### B15 · Range of a parabola

![B15 Range of a parabola](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of $x^2-4x+7$.

**Step 1.** $(x-2)^2+3$.

**✅ Answer.** $[3,\infty)$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Nearly an equivalence

![M1 Nearly an equivalence](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** On $\mathbb R$: $aRb$ if $1+ab\gt0$. Reflexive, symmetric, transitive?

> [!TIP]
> 🧭 **Think first.** Look for a chain that jumps from positive to negative.

**Step 1.** $1+a^2\gt0$: reflexive. $ab=ba$: symmetric.

**Step 2.** $1,\ -\frac12,\ -\frac32$: $1-\frac12\gt0$, $1+\frac34\gt0$, but $1-\frac32\lt0$.

**✅ Answer.** Reflexive and symmetric, **not** transitive

> [!WARNING]
> **Trap.** Testing only positive numbers.

</details>

---

<a id="m2"></a>
### M2 · Smallest equivalence

![M2 Smallest equivalence](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the smallest equivalence relation on $\lbrace 1,2,3,4\rbrace$ that contains $(1,2)$ and $(2,3)$. How many pairs has it?

> [!TIP]
> 🧭 **Think first.** Join boxes: $1,2,3$ belong together.

**Step 1.** Classes $\lbrace 1,2,3\rbrace$ and $\lbrace 4\rbrace$.

**Step 2.** $3^2+1^2$ pairs.

**✅ Answer.** $10$ pairs

> [!WARNING]
> **Trap.** Adding only $(1,3)$ and the reversed pairs, and forgetting $(4,4)$.

</details>

---

<a id="m3"></a>
### M3 · Counting boxes

![M3 Counting boxes](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many equivalence relations are there on $\lbrace 1,2,3,4\rbrace$? How many of them contain $(1,2)$?

> [!TIP]
> 🧭 **Think first.** Count the ways to sort into boxes.

**Step 1.** Sizes $4$: $1$; $3+1$: $4$; $2+2$: $3$; $2+1+1$: $6$; $1+1+1+1$: $1$.

**Step 2.** With $1,2$ glued together: $3$ objects, $5$ ways.

**✅ Answer.** $15$; $5$

> [!WARNING]
> **Trap.** Counting $2+2$ six times. The two boxes have no names.

</details>

---

<a id="m4"></a>
### M4 · Squeezed line

![M4 Squeezed line](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f:\mathbb R\to\mathbb R$, $f(x)=\dfrac x{1+|x|}$. One-one? Onto? Find the range.

> [!TIP]
> 🧭 **Think first.** Two cases, $x\ge0$ and $x\lt0$.

**Step 1.** $x\ge0$: $1-\dfrac1{1+x}$ rises from $0$ towards $1$.

**Step 2.** Odd function: the other half from $0$ down towards $-1$.

**✅ Answer.** One-one; range $(-1,1)$, so not onto $\mathbb R$

> [!WARNING]
> **Trap.** Saying many-one because $|x|$ appears.

</details>

---

<a id="m5"></a>
### M5 · Cubic without a turn

![M5 Cubic without a turn](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** For which $a$ is $f(x)=x^3+ax^2+3x+5$ one-one on $\mathbb R$?

> [!TIP]
> 🧭 **Think first.** $f'(x)\ge0$ everywhere.

**Step 1.** $3x^2+2ax+3\ge0$: $4a^2-36\le0$.

**✅ Answer.** $-3\le a\le3$

> [!WARNING]
> **Trap.** Excluding $a=\pm3$. A single zero of $f'$ does no harm.

</details>

---

<a id="m6"></a>
### M6 · Onto three

![M6 Onto three](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many onto functions go from $5$ elements to $3$?

> [!TIP]
> 🧭 **Think first.** All, minus those that miss one, plus those that miss two.

**Step 1.** $3^5-3\cdot2^5+3\cdot1=243-96+3$.

**✅ Answer.** $150$

> [!WARNING]
> **Trap.** Choosing three elements first ($5\cdot4\cdot3$) and then the rest: counts many functions several times.

</details>

---

<a id="m7"></a>
### M7 · Domain of a double root

![M7 Domain of a double root](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\sqrt{x-1}$. Find the domain of $f(f(x))$.

> [!TIP]
> 🧭 **Think first.** First the inner function, then the outer one.

**Step 1.** $x\ge1$.

**Step 2.** $\sqrt{x-1}\ge1$: $x\ge2$.

**✅ Answer.** $[2,\infty)$

> [!WARNING]
> **Trap.** Stopping at $x\ge1$.

</details>

---

<a id="m8"></a>
### M8 · Inverse with a logarithm

![M8 Inverse with a logarithm](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the inverse of $f(x)=\dfrac{e^x-e^{-x}}2$.

> [!TIP]
> 🧭 **Think first.** Put $t=e^x$: a quadratic equation.

**Step 1.** $t^2-2yt-1=0$: $t=y\pm\sqrt{y^2+1}$.

**Step 2.** $t\gt0$: only $+$.

**✅ Answer.** $f^{-1}(x)=\ln\left(x+\sqrt{x^2+1}\right)$

> [!WARNING]
> **Trap.** Keeping both signs.

</details>

---

<a id="m9"></a>
### M9 · Swap x and 1/x

![M9 Swap x and 1/x](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)+2f\left(\dfrac1x\right)=3x$ for $x\ne0$. Find $f(x)$.

> [!TIP]
> 🧭 **Think first.** Replace $x$ by $\dfrac1x$: a second equation.

**Step 1.** $f\left(\frac1x\right)+2f(x)=\dfrac3x$.

**Step 2.** Twice the second minus the first: $3f(x)=\dfrac6x-3x$.

**✅ Answer.** $f(x)=\dfrac2x-x$

> [!WARNING]
> **Trap.** Trying $f(x)=ax$ only.

</details>

---

<a id="m10"></a>
### M10 · Adding up

![M10 Adding up](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x+y)=f(x)+f(y)$ for all real $x,y$ and $f(1)=3$. Find $\displaystyle\sum_{n=1}^{10}f(n)$.

> [!TIP]
> 🧭 **Think first.** $f(2)=f(1)+f(1)$, and so on.

**Step 1.** $f(n)=3n$.

**Step 2.** $3\cdot55$.

**✅ Answer.** $165$

> [!WARNING]
> **Trap.** Taking $f(n)=3^n$. That belongs to $f(x+y)=f(x)f(y)$.

</details>

---

<a id="m11"></a>
### M11 · Range with D

![M11 Range with D](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of $y=\dfrac{x^2+x+1}{x^2-x+1}$.

> [!TIP]
> 🧭 **Think first.** Write it as a quadratic equation for $x$. Real solutions are needed.

**Step 1.** $(y-1)x^2-(y+1)x+(y-1)=0$.

**Step 2.** $(y+1)^2-4(y-1)^2\ge0$: $(3-y)(3y-1)\ge0$.

**✅ Answer.** $\left[\dfrac13,3\right]$

> [!WARNING]
> **Trap.** Forgetting to check $y=1$ (it is reached at $x=0$).

</details>

---

<a id="m12"></a>
### M12 · Hidden periods

![M12 Hidden periods](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the period of (a) $|\sin x|+|\cos x|$ (b) a function with $f(x+2)=-f(x)$.

> [!TIP]
> 🧭 **Think first.** (a) test a shift by $\dfrac\pi2$ (b) apply the rule twice.

**Step 1.** (a) sine and cosine change places.

**Step 2.** (b) $f(x+4)=-f(x+2)=f(x)$.

**✅ Answer.** (a) $\dfrac\pi2$ (b) $4$

> [!WARNING]
> **Trap.** (a) taking $\pi$, the period of each part.

</details>

---

<a id="m13"></a>
### M13 · Find the outer function

![M13 Find the outer function](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=2x+1$ and $g(f(x))=4x^2+4x+5$. Find $g(x)$.

> [!TIP]
> 🧭 **Think first.** Write the right side with $t=2x+1$.

**Step 1.** $4x^2+4x+1+4=t^2+4$.

**✅ Answer.** $g(x)=x^2+4$

> [!WARNING]
> **Trap.** Putting $f$ into the wrong place: $f(g(x))$.

</details>

---

<a id="m14"></a>
### M14 · Quadratic with [x]

![M14 Quadratic with [x]](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $[x]^2-5[x]+6=0$.

> [!TIP]
> 🧭 **Think first.** First solve for $[x]$, then translate back.

**Step 1.** $[x]=2$ or $[x]=3$.

**Step 2.** $2\le x\lt3$ or $3\le x\lt4$.

**✅ Answer.** $[2,4)$

> [!WARNING]
> **Trap.** Answering $x=2$ and $x=3$.

</details>

---

<a id="m15"></a>
### M15 · Nobody at home

![M15 Nobody at home](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many bijections $f$ of $\lbrace 1,2,3,4\rbrace$ to itself have $f(i)\ne i$ for all $i$?

> [!TIP]
> 🧭 **Think first.** Inclusion and exclusion for the fixed points.

**Step 1.** $4!\left(1-1+\dfrac12-\dfrac16+\dfrac1{24}\right)$.

**✅ Answer.** $9$

> [!WARNING]
> **Trap.** Calculating $3\cdot3\cdot2\cdot1$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Meeting its inverse

![A1 Meeting its inverse](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f:[1,\infty)\to[1,\infty)$, $f(x)=x^2-2x+2$. Solve $f(x)=f^{-1}(x)$.

> [!TIP]
> 🧭 **Think first.** $f$ rises: the graphs meet only on $y=x$.

**Step 1.** $f(x)=(x-1)^2+1$ rises on $[1,\infty)$.

**Step 2.** $x^2-3x+2=0$.

**✅ Answer.** $x=1$ and $x=2$

> [!WARNING]
> **Trap.** Calculating $f^{-1}$ and solving an equation of degree four.

</details>

---

<a id="a2"></a>
### A2 · Pairs that add to one

![A2 Pairs that add to one](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=\dfrac{4^x}{4^x+2}$. Find $\displaystyle\sum_{k=1}^{2026}f\left(\frac k{2027}\right)$.

> [!TIP]
> 🧭 **Think first.** Calculate $f(x)+f(1-x)$.

**Step 1.** $f(1-x)=\dfrac{4/4^x}{4/4^x+2}=\dfrac2{2+4^x}$. Sum: $1$.

**Step 2.** $2026$ terms are $1013$ pairs.

**✅ Answer.** $1013$

> [!WARNING]
> **Trap.** Forgetting a middle term. Here the number of terms is even, so there is none.

</details>

---

<a id="a3"></a>
### A3 · Polynomial with a mirror

![A3 Polynomial with a mirror](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A polynomial satisfies $f(x)f\left(\dfrac1x\right)=f(x)+f\left(\dfrac1x\right)$ and $f(3)=28$. Find $f(4)$.

> [!TIP]
> 🧭 **Think first.** $(f(x)-1)\left(f\left(\frac1x\right)-1\right)=1$, so $f(x)=1\pm x^n$.

**Step 1.** $1+3^n=28$: $n=3$.

**Step 2.** $f(4)=1+64$.

**✅ Answer.** $65$

> [!WARNING]
> **Trap.** Forgetting the version $1-x^n$. It would give $f(3)\lt1$.

</details>

---

<a id="a4"></a>
### A4 · Twice gives back

![A4 Twice gives back](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many functions $f$ of $\lbrace 1,2,3,4,5\rbrace$ to itself satisfy $f(f(x))=x$ for all $x$?

> [!TIP]
> 🧭 **Think first.** Every element stays or changes places with a partner.

**Step 1.** No pair: $1$. One pair: $\dbinom52=10$. Two pairs: $\dfrac{1}{2}\dbinom52\dbinom32=15$.

**✅ Answer.** $26$

> [!WARNING]
> **Trap.** Counting two pairs twice.

</details>

---

<a id="a5"></a>
### A5 · Bent line

![A5 Bent line](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f:\mathbb R\to\mathbb R$, $f(x)=x|x|$. (A) one-one (B) onto (C) even (D) $f^{-1}(-9)=-3$.

> [!TIP]
> 🧭 **Think first.** $x\ge0$: $x^2$. $x\lt0$: $-x^2$.

**Step 1.** Rises everywhere, from $-\infty$ to $\infty$: A, B.

**Step 2.** $f(-x)=-f(x)$: odd.

**Step 3.** $f(-3)=-9$: D.

**✅ Answer.** **A, B, D**

> [!WARNING]
> **Trap.** Thinking of $x^2$ and saying many-one.

</details>

---

<a id="a6"></a>
### A6 · Matching: relations

![A6 Matching: relations](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* On $\mathbb Z$: (P) $a\le b$ (Q) $|a-b|\le1$ (R) $a+b$ even (S) $ab\gt0$ — with (1) equivalence relation (2) reflexive and transitive, not symmetric (3) reflexive and symmetric, not transitive (4) symmetric and transitive, not reflexive.

> [!TIP]
> 🧭 **Think first.** Test the critical elements: $0$, neighbours, signs.

**Step 1.** Q: $1,2,3$ breaks transitive.

**Step 2.** S: $0$ is not related to itself.

**✅ Answer.** **P→2, Q→3, R→1, S→4**

> [!WARNING]
> **Trap.** Overlooking the $0$ in S.

</details>

---

<a id="a7"></a>
### A7 · Pieces inside pieces

![A7 Pieces inside pieces](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=1+x$ for $0\le x\le2$ and $f(x)=3-x$ for $2\lt x\le3$. Find $f(f(x))$ on $[0,3]$.

> [!TIP]
> 🧭 **Think first.** Where is $f(x)\le2$, where is it larger?

**Step 1.** $0\le x\le1$: $f=1+x\in[1,2]$: $1+(1+x)$.

**Step 2.** $1\lt x\le2$: $f\in(2,3]$: $3-(1+x)$.

**Step 3.** $2\lt x\le3$: $f=3-x\in[0,1)$: $1+(3-x)$.

**✅ Answer.** $2+x$ on $[0,1]$; $2-x$ on $(1,2]$; $4-x$ on $(2,3]$

> [!WARNING]
> **Trap.** Using the same case limits for the inner and the outer function.

</details>

---

<a id="a8"></a>
### A8 · Two shifted arguments

![A8 Two shifted arguments](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f$ is defined on $\mathbb R$, not everywhere zero, and $f(x+y)+f(x-y)=2f(x)f(y)$. Then (A) $f(0)=1$ (B) $f$ is even (C) $f$ is odd (D) $f(2x)=2f(x)^2-1$.

> [!TIP]
> 🧭 **Think first.** Put in $y=0$, then $x=0$, then $y=x$.

**Step 1.** $y=0$: $2f(x)=2f(x)f(0)$, so $f(0)=1$.

**Step 2.** $x=0$: $f(y)+f(-y)=2f(y)$: even.

**Step 3.** $y=x$: $f(2x)+1=2f(x)^2$.

**✅ Answer.** **A, B, D** (like cosine)

> [!WARNING]
> **Trap.** Taking $f(0)=0$ from the equation at one point only.

</details>

---

<a id="a9"></a>
### A9 · Two thousand times

![A9 Two thousand times](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Passage)* $f_1(x)=\dfrac1{1-x}$, $f_{n+1}(x)=f_1(f_n(x))$. (1) Find $f_3(x)$. (2) Find $f_{2027}(x)$. (3) Find the product $f_1f_2f_3$ at $x=5$.

> [!TIP]
> 🧭 **Think first.** The cycle has the length $3$.

**Step 1.** $f_2=\dfrac{x-1}x$, $f_3=x$.

**Step 2.** $2027=3\cdot675+2$: $f_{2027}=f_2$.

**Step 3.** $\dfrac1{1-x}\cdot\dfrac{x-1}x\cdot x=-1$.

**✅ Answer.** (1) $x$ (2) $\dfrac{x-1}x$ (3) $-1$

> [!WARNING]
> **Trap.** Reading $f_2$ as $f(x)^2$.

</details>

---

<a id="a10"></a>
### A10 · Line plus half circle

![A10 Line plus half circle](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the range of $f(x)=x+\sqrt{4-x^2}$.

> [!TIP]
> 🧭 **Think first.** $x=2\sin\theta$ with $-90^\circ\le\theta\le90^\circ$, so the root is $2\cos\theta\ge0$.

**Step 1.** $f=2\sqrt2\sin(\theta+45^\circ)$.

**Step 2.** The angle runs from $-45^\circ$ to $135^\circ$: sine from $-\dfrac1{\sqrt2}$ to $1$.

**✅ Answer.** $\left[-2,\ 2\sqrt2\right]$

> [!WARNING]
> **Trap.** Answering $\left[-2\sqrt2,2\sqrt2\right]$. The root cannot be negative.

</details>

---

<a id="a11"></a>
### A11 · Whole and rest

![A11 Whole and rest](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Solve $4\lbrace x\rbrace =x+[x]$.

> [!TIP]
> 🧭 **Think first.** $x=I+f$ with $0\le f\lt1$.

**Step 1.** $4f=2I+f$: $f=\dfrac{2I}3$.

**Step 2.** $0\le\dfrac{2I}3\lt1$: $I=0$ or $1$.

**✅ Answer.** $x=0$ and $x=\dfrac53$

> [!WARNING]
> **Trap.** Forgetting the limits for $f$.

</details>

---

<a id="a12"></a>
### A12 · Between two mirrors

![A12 Between two mirrors](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f$ is defined on $\mathbb R$ with $f(2+x)=f(2-x)$ and $f(7+x)=f(7-x)$, and $f(0)=0$. How many zeros has $f$ at least in $[-30,30]$?

> [!TIP]
> 🧭 **Think first.** Two mirror lines, $2$ and $7$: period $10$.

**Step 1.** Mirror of $0$ in $x=2$: $f(4)=0$.

**Step 2.** Zeros at $10k$ and $10k+4$.

**Step 3.** $-30,\ldots,30$: $7$. $-26,\ldots,24$: $6$.

**✅ Answer.** $13$

> [!WARNING]
> **Trap.** Counting only $0,\pm10,\ldots$

</details>

---

<a id="a13"></a>
### A13 · Not quite

![A13 Not quite](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many relations on $\lbrace 1,2,3\rbrace$ are reflexive and symmetric, but not transitive?

> [!TIP]
> 🧭 **Think first.** Reflexive and symmetric: only the three mirror pairs are free.

**Step 1.** $2^3=8$. Of these $5$ are equivalence relations.

**✅ Answer.** $3$ (exactly two of the three pairs)

> [!WARNING]
> **Trap.** Counting all pairs as free: $2^6$.

</details>

---

<a id="a14"></a>
### A14 · Line with waves

![A14 Line with waves](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* For which $a$ is $f(x)=ax+\sin x$ one-one on $\mathbb R$?

> [!TIP]
> 🧭 **Think first.** $f'(x)=a+\cos x$ must not change its sign.

**Step 1.** $a+\cos x\ge0$ for all $x$: $a\ge1$.

**Step 2.** $\le0$ for all $x$: $a\le-1$.

**✅ Answer.** $a\le-1$ or $a\ge1$

> [!WARNING]
> **Trap.** Excluding $a=\pm1$. There $f'$ is zero only at single points.

</details>

---

<a id="a15"></a>
### A15 · How bright is the Sun?

![A15 How bright is the Sun?](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Astronomers use $m=-2.5\lg\dfrac F{F_0}$. (a) Find the inverse function. (b) Two stars differ by $5$ magnitudes: ratio of the light? (c) The Sun has $m=-26.7$, Sirius $-1.5$. How many times more light comes from the Sun?

> [!TIP]
> 🧭 **Think first.** Solve for $\dfrac F{F_0}$, then differences become ratios.

**Step 1.** (a) $\dfrac F{F_0}=10^{-0.4m}$.

**Step 2.** (b) $10^{0.4\cdot5}$.

**Step 3.** (c) $10^{0.4\cdot25.2}=10^{10.08}$.

**✅ Answer.** (a) $10^{-0.4m}$ (b) $100$ (c) $1.2\times10^{10}$

> [!WARNING]
> **Trap.** Thinking that a larger magnitude means brighter.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
