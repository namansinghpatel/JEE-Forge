# Sets, Relations and Functions — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $[x]$ is the greatest integer $\le x$, and $\lbrace x\rbrace=x-[x]$ its fractional part where the question says so. $\mathbb N=1,2,3,\dots$

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Writing a set · [B2](#b2) Element or subset? · [B3](#b3) Four operations · [B4](#b4) Two sports · [B5](#b5) Intervals · [B6](#b6) Counting relations · [B7](#b7) Equal pairs · [B8](#b8) Checking a relation · [B9](#b9) Function or not? · [B10](#b10) Using a formula · [B11](#b11) Two domains · [B12](#b12) Two ranges · [B13](#b13) Greatest integer · [B14](#b14) Which comes first? · [B15](#b15) Even or odd

**🟡 Medium** — [M1](#m1) Three subjects · [M2](#m2) Smallest and largest overlap · [M3](#m3) Two power sets · [M4](#m4) Root and fraction together · [M5](#m5) Logarithm and root · [M6](#m6) Range by the discriminant · [M7](#m7) Quadratic over quadratic · [M8](#m8) Cosine in the denominator · [M9](#m9) Remainders · [M10](#m10) A relation with no luck · [M11](#m11) One-one and onto · [M12](#m12) A function that undoes itself · [M13](#m13) Counting functions · [M14](#m14) Brackets that are not brackets · [M15](#m15) Periods

**🔴 Advanced** — [A1](#a1) Numbers that escape · [A2](#a2) How many equivalence relations? · [A3](#a3) Onto functions · [A4](#a4) Base below one · [A5](#a5) Fractional parts · [A6](#a6) A function hidden in an equation · [A7](#a7) Statements about one function · [A8](#a8) Matching: ranges · [A9](#a9) A hundred times · [A10](#a10) Integer and fraction in one equation · [A11](#a11) Pairs that add to one · [A12](#a12) Two disjoint subsets · [A13](#a13) Counting special relations · [A14](#a14) Every real value · [A15](#a15) Folding twice

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Writing a set

![B1 Writing a set](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $\lbrace x\in\mathbb Z: x^2-x-6<0\rbrace $ as a list.

**Step 1.** $(x-3)(x+2)<0$, so $-2<x<3$.

**Step 2.** Take only the integers. $-2$ and $3$ do not belong.

**✅ Answer.** $\lbrace -1,0,1,2\rbrace $

</details>

---

<a id="b2"></a>
### B2 · Element or subset?

![B2 Element or subset?](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Let $A=\lbrace 1,2,\lbrace 3,4\rbrace \rbrace $. How many subsets has $A$? Is $\lbrace 3,4\rbrace \in A$? Is $\lbrace 3,4\rbrace \subset A$?

**Step 1.** $A$ has $3$ elements: $1$, $2$ and the **set** $\lbrace 3,4\rbrace $.

**Step 2.** For $\lbrace 3,4\rbrace \subset A$ the numbers $3$ and $4$ would have to be elements. They are not.

**✅ Answer.** $2^3=8$; yes; no

</details>

---

<a id="b3"></a>
### B3 · Four operations

![B3 Four operations](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $U=\lbrace 1,\dots,6\rbrace $, $A=\lbrace 1,2,3,4\rbrace $, $B=\lbrace 3,4,5\rbrace $. Find $A\cup B$, $A\cap B$, $A-B$ and $(A\cup B)'$.

**Step 1.** $\cup$: in at least one. $\cap$: in both. $-$: in $A$, not in $B$. $'$: in $U$, not in the set.

**✅ Answer.** $\lbrace 1,2,3,4,5\rbrace $, $\lbrace 3,4\rbrace $, $\lbrace 1,2\rbrace $, $\lbrace 6\rbrace $

</details>

---

<a id="b4"></a>
### B4 · Two sports

![B4 Two sports](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a class of $40$, $25$ play cricket, $20$ play football and $10$ play both. How many play neither?

**Step 1.** $n(C\cup F)=25+20-10=35$.

**Step 2.** $40-35$.

**✅ Answer.** $5$

</details>

---

<a id="b5"></a>
### B5 · Intervals

![B5 Intervals](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=[-1,4)$ and $B=(2,6]$. Find $A\cap B$, $A\cup B$ and $A-B$.

**Step 1.** Draw both on a number line. Look at each end: open or closed?

**Step 2.** $2$ is not in $B$, so $2$ stays in $A-B$.

**✅ Answer.** $(2,4)$, $[-1,6]$, $[-1,2]$

</details>

---

<a id="b6"></a>
### B6 · Counting relations

![B6 Counting relations](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $n(A)=3$ and $n(B)=4$. Find $n(A\times B)$ and the number of relations from $A$ to $B$.

**Step 1.** $3\times4=12$ pairs. A relation is any subset of these pairs.

**✅ Answer.** $12$; $2^{12}=4096$

</details>

---

<a id="b7"></a>
### B7 · Equal pairs

![B7 Equal pairs](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $(x+2,\thinspace y-1)=(5,3)$. Find $x$ and $y$.

**Step 1.** First $=$ first, second $=$ second.

**✅ Answer.** $x=3$, $y=4$

</details>

---

<a id="b8"></a>
### B8 · Checking a relation

![B8 Checking a relation](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** On $\lbrace 1,2,3\rbrace $ let $R=\lbrace (1,1),(2,2),(3,3),(1,2)\rbrace $. Is $R$ reflexive, symmetric, transitive?

**Step 1.** All $(a,a)$ are there: reflexive.

**Step 2.** $(1,2)$ is there, $(2,1)$ is not: not symmetric.

**Step 3.** $(1,1),(1,2)\to(1,2)$ and $(1,2),(2,2)\to(1,2)$: both are there.

**✅ Answer.** Reflexive and transitive, not symmetric

</details>

---

<a id="b9"></a>
### B9 · Function or not?

![B9 Function or not?](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Which are functions from $\lbrace 1,2,3\rbrace $ to $\lbrace a,b\rbrace $? (i) $\lbrace (1,a),(2,b)\rbrace $ (ii) $\lbrace (1,a),(2,a),(3,a)\rbrace $ (iii) $\lbrace (1,a),(1,b),(2,a),(3,b)\rbrace $

**Step 1.** Every input must appear **exactly once**.

**Step 2.** (i) $3$ has no output. (iii) $1$ has two.

**✅ Answer.** Only (ii)

</details>

---

<a id="b10"></a>
### B10 · Using a formula

![B10 Using a formula](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=x^2-3x+2$. Find $f(0)$, $f(-1)$ and $f(a+1)$.

**Step 1.** $f(-1)=1+3+2$.

**Step 2.** $f(a+1)=(a+1)^2-3(a+1)+2$.

**✅ Answer.** $2$, $6$, $a^2-a$

</details>

---

<a id="b11"></a>
### B11 · Two domains

![B11 Two domains](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the domain of (i) $\dfrac1{x^2-4}$ (ii) $\sqrt{5-x}$.

**Step 1.** (i) The denominator must not be zero.

**Step 2.** (ii) $5-x\ge0$.

**✅ Answer.** $\mathbb R-\lbrace -2,2\rbrace $; $(-\infty,5]$

</details>

---

<a id="b12"></a>
### B12 · Two ranges

![B12 Two ranges](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of (i) $x^2+3$ (ii) $|x|-2$.

**Step 1.** $x^2\ge0$ and $|x|\ge0$, and every larger value is reached.

**✅ Answer.** $[3,\infty)$; $[-2,\infty)$

</details>

---

<a id="b13"></a>
### B13 · Greatest integer

![B13 Greatest integer](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $[2.7]$, $[-1.3]$, $[-4]$ and the fractional part $\lbrace -1.3\rbrace $.

**Step 1.** $[x]$ is the greatest integer **not above** $x$. On the number line go left.

**Step 2.** $\lbrace x\rbrace =x-[x]=-1.3+2$.

**✅ Answer.** $2$, $-2$, $-4$, $0.7$

</details>

---

<a id="b14"></a>
### B14 · Which comes first?

![B14 Which comes first?](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=2x+1$, $g(x)=x^2$. Find $(g\circ f)(x)$ and $(f\circ g)(x)$.

**Step 1.** $g(f(x))$: first $f$, then square.

**Step 2.** $f(g(x))$: first square, then $f$.

**✅ Answer.** $(2x+1)^2$; $2x^2+1$

</details>

---

<a id="b15"></a>
### B15 · Even or odd

![B15 Even or odd](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Even, odd or neither? (i) $x^3-x$ (ii) $x^2+|x|$ (iii) $x+1$

**Step 1.** Replace $x$ by $-x$ and compare with $f(x)$ and $-f(x)$.

**✅ Answer.** odd; even; neither

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Three subjects

![M1 Three subjects](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Of $100$ students $60$ like Maths, $50$ Physics, $40$ Chemistry; $30$ like M and P, $20$ P and C, $25$ M and C; $15$ like all three. How many like none? How many like exactly one?

> [!TIP]
> 🧭 **Think first.** Fill the Venn diagram from the **middle** outward. '$30$ like M and P' includes those who like all three.

**Step 1.** $n(M\cup P\cup C)=150-75+15=90$.

**Step 2.** Exactly two: $(30-15)+(20-15)+(25-15)=30$.

**Step 3.** Exactly one: $90-30-15$.

**✅ Answer.** $10$; $45$

> [!WARNING]
> **Trap.** Taking $30$ as 'only M and P'.

</details>

---

<a id="m2"></a>
### M2 · Smallest and largest overlap

![M2 Smallest and largest overlap](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Of $100$ people $70$ drink tea and $60$ drink coffee. What are the smallest and the largest possible numbers of people who drink both?

> [!TIP]
> 🧭 **Think first.** $n(T\cap C)=130-n(T\cup C)$. How large and how small can the union be?

**Step 1.** Union at most $100$: overlap at least $30$.

**Step 2.** Union at least $70$: overlap at most $60$.

**✅ Answer.** $30$ and $60$

> [!WARNING]
> **Trap.** Saying that the smallest overlap is $0$.

</details>

---

<a id="m3"></a>
### M3 · Two power sets

![M3 Two power sets](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two sets have $m$ and $n$ elements. The first has $56$ more subsets than the second. Find $m$ and $n$.

> [!TIP]
> 🧭 **Think first.** $2^m-2^n=56$. Take out $2^n$.

**Step 1.** $2^n(2^{m-n}-1)=56=8\times7$.

**Step 2.** $2^n=8$ and $2^{m-n}=8$.

**✅ Answer.** $m=6$, $n=3$

> [!WARNING]
> **Trap.** Splitting $56$ in a way that the second factor is even.

</details>

---

<a id="m4"></a>
### M4 · Root and fraction together

![M4 Root and fraction together](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the domain of $f(x)=\dfrac{\sqrt{x^2-5x+6}}{x-4}$.

> [!TIP]
> 🧭 **Think first.** Two conditions. Both must hold.

**Step 1.** $(x-2)(x-3)\ge0$: $x\le2$ or $x\ge3$.

**Step 2.** $x\ne4$.

**✅ Answer.** $(-\infty,2]\cup[3,4)\cup(4,\infty)$

> [!WARNING]
> **Trap.** Forgetting to take $4$ out.

</details>

---

<a id="m5"></a>
### M5 · Logarithm and root

![M5 Logarithm and root](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the domain of $\log_{10}(1-x)+\sqrt{x+2}$.

> [!TIP]
> 🧭 **Think first.** The logarithm needs a **positive** number, the root a number that is not negative.

**Step 1.** $1-x>0$: $x<1$.

**Step 2.** $x+2\ge0$: $x\ge-2$.

**✅ Answer.** $[-2,1)$

> [!WARNING]
> **Trap.** Closing the interval at $1$: $\log0$ does not exist.

</details>

---

<a id="m6"></a>
### M6 · Range by the discriminant

![M6 Range by the discriminant](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of $f(x)=\dfrac x{1+x^2}$.

> [!TIP]
> 🧭 **Think first.** Set $y=f(x)$ and ask: for which $y$ is there a real $x$?

**Step 1.** $yx^2-x+y=0$.

**Step 2.** $y=0$ works ($x=0$). For $y\ne0$: $1-4y^2\ge0$.

**✅ Answer.** $\left[-\tfrac12,\tfrac12\right]$

> [!WARNING]
> **Trap.** Forgetting to check $y=0$ on its own.

</details>

---

<a id="m7"></a>
### M7 · Quadratic over quadratic

![M7 Quadratic over quadratic](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of $\dfrac{x^2-x+1}{x^2+x+1}$.

> [!TIP]
> 🧭 **Think first.** The denominator is never zero. Use the discriminant.

**Step 1.** $(y-1)x^2+(y+1)x+(y-1)=0$.

**Step 2.** $y\ne1$: $(y+1)^2-4(y-1)^2\ge0\Rightarrow(3y-1)(3-y)\ge0$.

**Step 3.** $y=1$ is reached at $x=0$.

**✅ Answer.** $\left[\tfrac13,3\right]$

> [!WARNING]
> **Trap.** Leaving out $y=1$ because the equation is no longer quadratic there.

</details>

---

<a id="m8"></a>
### M8 · Cosine in the denominator

![M8 Cosine in the denominator](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of $\dfrac1{2-\cos3x}$.

> [!TIP]
> 🧭 **Think first.** $-1\le\cos3x\le1$. What does the denominator do?

**Step 1.** $1\le2-\cos3x\le3$.

**Step 2.** Turn round: the order changes.

**✅ Answer.** $\left[\tfrac13,1\right]$

> [!WARNING]
> **Trap.** Letting the $3$ in $3x$ change the range. It only changes the period.

</details>

---

<a id="m9"></a>
### M9 · Remainders

![M9 Remainders](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** On $\mathbb Z$ let $a\thinspace R\thinspace b$ mean '$a-b$ is divisible by $5$'. Show that it is an equivalence relation. How many classes are there? Write the class of $3$.

> [!TIP]
> 🧭 **Think first.** Check reflexive, symmetric, transitive one by one.

**Step 1.** $a-a=0$. If $5\mid a-b$ then $5\mid b-a$.

**Step 2.** $a-c=(a-b)+(b-c)$: both parts divisible.

**Step 3.** A class contains all integers with the same remainder: $0,1,2,3,4$.

**✅ Answer.** $5$ classes; $\lbrace \dots,-7,-2,3,8,13,\dots\rbrace $

> [!WARNING]
> **Trap.** Writing only positive numbers in the class.

</details>

---

<a id="m10"></a>
### M10 · A relation with no luck

![M10 A relation with no luck](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** On $\mathbb R$ let $R=\lbrace (a,b): a\le b^2\rbrace $. Is it reflexive, symmetric, transitive?

> [!TIP]
> 🧭 **Think first.** To disprove a property **one** counterexample is enough. Try fractions.

**Step 1.** Reflexive? $\frac12\le\frac14$ is false.

**Step 2.** Symmetric? $1\le4^2$ is true, $4\le1^2$ is false.

**Step 3.** Transitive? $3\le(-2)^2$ and $-2\le1^2$, but $3\le1^2$ is false.

**✅ Answer.** None of the three

> [!WARNING]
> **Trap.** Testing only with whole numbers. Then it looks reflexive.

</details>

---

<a id="m11"></a>
### M11 · One-one and onto

![M11 One-one and onto](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Test $f,g:\mathbb R\to\mathbb R$: (i) $f(x)=3-4x$ (ii) $g(x)=1+x^2$.

> [!TIP]
> 🧭 **Think first.** One-one: does $f(p)=f(q)$ force $p=q$? Onto: can every $y$ be reached?

**Step 1.** (i) $3-4p=3-4q\Rightarrow p=q$. For any $y$ take $x=\dfrac{3-y}4$.

**Step 2.** (ii) $g(1)=g(-1)$. And $0$ is never reached.

**✅ Answer.** (i) one-one and onto (ii) neither

> [!WARNING]
> **Trap.** Judging 'onto' without looking at the given codomain.

</details>

---

<a id="m12"></a>
### M12 · A function that undoes itself

![M12 A function that undoes itself](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\dfrac{4x+3}{6x-4}$, $x\ne\frac23$. Find $f^{-1}$. What do you notice?

> [!TIP]
> 🧭 **Think first.** Write $y=f(x)$ and solve for $x$.

**Step 1.** $6xy-4y=4x+3$.

**Step 2.** $x(6y-4)=4y+3$, so $x=\dfrac{4y+3}{6y-4}$.

**✅ Answer.** $f^{-1}=f$, so $f(f(x))=x$

> [!WARNING]
> **Trap.** Writing $f^{-1}$ as $\dfrac1f$.

</details>

---

<a id="m13"></a>
### M13 · Counting functions

![M13 Counting functions](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $n(A)=3$, $n(B)=4$. How many functions $A\to B$ are there? How many are one-one, many-one, onto?

> [!TIP]
> 🧭 **Think first.** Each element of $A$ chooses one of $4$ images.

**Step 1.** All: $4^3$. One-one: $4\times3\times2$.

**Step 2.** Many-one: the rest. Onto: three inputs cannot cover four outputs.

**✅ Answer.** $64$, $24$, $40$, $0$

> [!WARNING]
> **Trap.** Writing $3^4$ in place of $4^3$.

</details>

---

<a id="m14"></a>
### M14 · Brackets that are not brackets

![M14 Brackets that are not brackets](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $[x]^2-5[x]+6=0$, where $[x]$ is the greatest integer function.

> [!TIP]
> 🧭 **Think first.** Put $t=[x]$. Then go back to $x$: each integer value of $[x]$ stands for a whole interval.

**Step 1.** $(t-2)(t-3)=0$.

**Step 2.** $[x]=2$: $2\le x<3$. $[x]=3$: $3\le x<4$.

**✅ Answer.** $[2,4)$

> [!WARNING]
> **Trap.** Answering $x=2,3$.

</details>

---

<a id="m15"></a>
### M15 · Periods

![M15 Periods](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the period of (i) $\sin3x$ (ii) $|\sin x|$ (iii) $\sin2x+\cos3x$.

> [!TIP]
> 🧭 **Think first.** $\sin(kx)$ has the period $\dfrac{2\pi}k$. For a sum take the least common multiple.

**Step 1.** (ii) The lower half is folded up: it repeats after $\pi$.

**Step 2.** (iii) $\pi$ and $\dfrac{2\pi}3$: LCM $2\pi$.

**✅ Answer.** $\dfrac{2\pi}3$, $\pi$, $2\pi$

> [!WARNING]
> **Trap.** Taking the product of the periods.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Numbers that escape

![A1 Numbers that escape](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many of the numbers $1$ to $1000$ are divisible by none of $2$, $3$, $5$?

> [!TIP]
> 🧭 **Think first.** Count those divisible by at least one, with inclusion–exclusion.

**Step 1.** $500+333+200=1033$.

**Step 2.** Pairs: $166+100+66=332$. All three: $33$.

**Step 3.** Union: $1033-332+33=734$.

**✅ Answer.** $266$

> [!WARNING]
> **Trap.** Rounding the quotients up.

</details>

---

<a id="a2"></a>
### A2 · How many equivalence relations?

![A2 How many equivalence relations?](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many equivalence relations are there on a set with $4$ elements?

> [!TIP]
> 🧭 **Think first.** An equivalence relation is the same thing as a way to cut the set into groups.

**Step 1.** Group sizes $4$: $1$ way. $3+1$: $4$. $2+2$: $3$. $2+1+1$: $6$. $1+1+1+1$: $1$.

**✅ Answer.** $15$

> [!WARNING]
> **Trap.** Trying to count sets of ordered pairs.

</details>

---

<a id="a3"></a>
### A3 · Onto functions

![A3 Onto functions](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many onto functions are there from a set of $5$ elements to a set of $3$?

> [!TIP]
> 🧭 **Think first.** All functions, minus those that miss at least one element (inclusion–exclusion).

**Step 1.** All: $3^5=243$. Missing a given one: $2^5=32$, three choices.

**Step 2.** Missing two given ones: $1$, three choices.

**Step 3.** $243-3(32)+3(1)$.

**✅ Answer.** $150$

> [!WARNING]
> **Trap.** Stopping at $243-96=147$. Functions that miss two were subtracted twice.

</details>

---

<a id="a4"></a>
### A4 · Base below one

![A4 Base below one](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the domain of $\sqrt{\log_{0.3}\dfrac{x-1}{x+5}}$.

> [!TIP]
> 🧭 **Think first.** For a base below $1$ the logarithm is **not negative** when the number lies between $0$ and $1$.

**Step 1.** Need $0<\dfrac{x-1}{x+5}\le1$.

**Step 2.** $>0$: $x<-5$ or $x>1$.

**Step 3.** $\le1$: $\dfrac{-6}{x+5}\le0$, so $x>-5$.

**✅ Answer.** $(1,\infty)$

> [!WARNING]
> **Trap.** Using $\dfrac{x-1}{x+5}\ge1$ as for a base above $1$.

</details>

---

<a id="a5"></a>
### A5 · Fractional parts

![A5 Fractional parts](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the range of $f(x)=\dfrac{x-[x]}{1+x-[x]}$.

> [!TIP]
> 🧭 **Think first.** Only $t=\lbrace x\rbrace $ appears, and $0\le t<1$.

**Step 1.** $f=\dfrac t{1+t}=1-\dfrac1{1+t}$: grows with $t$.

**Step 2.** $t=0$ gives $0$; $t\to1$ gives $\frac12$, not reached.

**✅ Answer.** $\left[0,\tfrac12\right)$

> [!WARNING]
> **Trap.** Closing the interval at $\frac12$.

</details>

---

<a id="a6"></a>
### A6 · A function hidden in an equation

![A6 A function hidden in an equation](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)+2f\!\left(\dfrac1x\right)=3x$ for all $x\ne0$. Find $f(x)$ and solve $f(x)=f(-x)$.

> [!TIP]
> 🧭 **Think first.** Replace $x$ by $\dfrac1x$. You get a second equation with the same two unknowns.

**Step 1.** $f\!\left(\frac1x\right)+2f(x)=\dfrac3x$.

**Step 2.** Eliminate $f\!\left(\frac1x\right)$: $3f(x)=\dfrac6x-3x$.

**Step 3.** $f$ is odd, so $f(x)=f(-x)$ means $f(x)=0$: $x^2=2$.

**✅ Answer.** $f(x)=\dfrac2x-x$; $x=\pm\sqrt2$

> [!WARNING]
> **Trap.** Guessing a linear function.

</details>

---

<a id="a7"></a>
### A7 · Statements about one function

![A7 Statements about one function](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f:\mathbb R\to\mathbb R$, $f(x)=x|x|$.<br>(A) $f$ is one-one.<br>(B) $f$ is onto.<br>(C) $f$ is odd.<br>(D) $f(x)\ge0$ for all $x$.

> [!TIP]
> 🧭 **Think first.** Write it in two pieces: $x^2$ for $x\ge0$ and $-x^2$ for $x<0$.

**Step 1.** Both pieces grow: **(A) true.**

**Step 2.** They cover $[0,\infty)$ and $(-\infty,0)$: **(B) true.**

**Step 3.** $f(-x)=-x|x|$: **(C) true.**

**Step 4.** $f(-1)=-1$: **(D) false.**

**✅ Answer.** A, B, C

> [!WARNING]
> **Trap.** Treating $x|x|$ as $x^2$.

</details>

---

<a id="a8"></a>
### A8 · Matching: ranges

![A8 Matching: ranges](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match each function with its range ($\lbrace x\rbrace $ is the fractional part).
>
> | Function | Range |
> |---|---|
> | (P) $\dfrac1{1+x^2}$ | (1) $[0,1)$ |
> | (Q) $\dfrac{\lvert x\rvert}x$ | (2) $[0,2]$ |
> | (R) $\lbrace x\rbrace $ | (3) $(0,1]$ |
> | (S) $\sqrt{4-x^2}$ | (4) $\lbrace -1,1\rbrace $ |

> [!TIP]
> 🧭 **Think first.** Which end values are reached?

**Step 1.** P: greatest $1$ at $x=0$, never $0$ → 3. Q: only two values → 4.

**Step 2.** R: $0$ is reached, $1$ is not → 1. S: upper half circle → 2.

**✅ Answer.** P→3, Q→4, R→1, S→2

> [!WARNING]
> **Trap.** Mixing up $[0,1)$ and $(0,1]$.

</details>

---

<a id="a9"></a>
### A9 · A hundred times

![A9 A hundred times](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=\dfrac1{1-x}$. Apply $f$ one hundred times to the number $3$. What do you get?

> [!TIP]
> 🧭 **Think first.** Do not calculate a hundred times. Look for a cycle.

**Step 1.** $f(3)=-\frac12$, $f\!\left(-\frac12\right)=\frac23$, $f\!\left(\frac23\right)=3$: a cycle of $3$.

**Step 2.** $100=3\times33+1$.

**✅ Answer.** $-\dfrac12$

> [!WARNING]
> **Trap.** Taking the remainder $1$ as 'back at the start'.

</details>

---

<a id="a10"></a>
### A10 · Integer and fraction in one equation

![A10 Integer and fraction in one equation](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Solve $2[x]=x+\lbrace x\rbrace $.

> [!TIP]
> 🧭 **Think first.** Write $x=I+t$ with an integer $I$ and $0\le t<1$.

**Step 1.** $2I=I+2t$, so $t=\dfrac I2$.

**Step 2.** $0\le\dfrac I2<1$: $I=0$ or $1$.

**✅ Answer.** $x=0$ and $x=\dfrac32$

> [!WARNING]
> **Trap.** Forgetting the condition $0\le t<1$.

</details>

---

<a id="a11"></a>
### A11 · Pairs that add to one

![A11 Pairs that add to one](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=\dfrac{4^x}{4^x+2}$. Find $f\!\left(\frac1{97}\right)+f\!\left(\frac2{97}\right)+\dots+f\!\left(\frac{96}{97}\right)$.

> [!TIP]
> 🧭 **Think first.** The numbers $\frac1{97}$ and $\frac{96}{97}$ add to $1$. What is $f(x)+f(1-x)$?

**Step 1.** $f(1-x)=\dfrac{4}{4+2\cdot4^x}=\dfrac2{2+4^x}$.

**Step 2.** $f(x)+f(1-x)=1$. There are $48$ pairs.

**✅ Answer.** $48$

> [!WARNING]
> **Trap.** Trying to add the fractions one by one.

</details>

---

<a id="a12"></a>
### A12 · Two disjoint subsets

![A12 Two disjoint subsets](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $X$ has $5$ elements. How many ordered pairs $(A,B)$ of subsets of $X$ have $A\cap B=\varnothing$?

> [!TIP]
> 🧭 **Think first.** Ask each **element** where it can go.

**Step 1.** Three choices for each element: in $A$, in $B$, in neither.

**Step 2.** $3^5$.

**✅ Answer.** $243$

> [!WARNING]
> **Trap.** Counting $2^5\times2^5$ pairs and trying to remove the bad ones.

</details>

---

<a id="a13"></a>
### A13 · Counting special relations

![A13 Counting special relations](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* On a set of $4$ elements, how many relations are (i) reflexive (ii) symmetric (iii) both?

> [!TIP]
> 🧭 **Think first.** There are $16$ pairs: $4$ on the diagonal and $12$ others, which form $6$ mirror pairs.

**Step 1.** (i) The diagonal is fixed: $2^{12}$ choices.

**Step 2.** (ii) $4$ diagonal pairs free, $6$ mirror pairs free: $2^{10}$.

**Step 3.** (iii) only the $6$ mirror pairs: $2^6$.

**✅ Answer.** $4096$, $1024$, $64$

> [!WARNING]
> **Trap.** Counting $(a,b)$ and $(b,a)$ as two free choices in (ii).

</details>

---

<a id="a14"></a>
### A14 · Every real value

![A14 Every real value](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* For which $a$ does $\dfrac{ax^2+3x-4}{a+3x-4x^2}$ take **every** real value?

> [!TIP]
> 🧭 **Think first.** Set it equal to $y$. The discriminant must be $\ge0$ for all $y$. Then check the end values of $a$ separately.

**Step 1.** $(a+4y)x^2+3(1-y)x-(4+ay)=0$.

**Step 2.** $D=(9+16a)y^2+(4a^2+46)y+(9+16a)\ge0$ for all $y$.

**Step 3.** So $(4a^2+46)^2\le4(9+16a)^2$ with $9+16a>0$: $1\le a\le7$.

**Step 4.** $a=1$: $x-1$ cancels, one value is lost. $a=7$: $x+1$ cancels.

**✅ Answer.** $1<a<7$

> [!WARNING]
> **Trap.** Answering $[1,7]$, as many books do. At both ends numerator and denominator share a factor.

</details>

---

<a id="a15"></a>
### A15 · Folding twice

![A15 Folding twice](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=|x-1|$. How many solutions has $f(f(x))=\frac12$? The figure shows $y=f(f(x))$. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** $f(f(x))=\bigl||x-1|-1\bigr|$. Open the outer bars first.

**Step 1.** $|x-1|-1=\pm\frac12$, so $|x-1|=\frac32$ or $\frac12$.

**Step 2.** $x=\frac52,-\frac12,\frac32,\frac12$.

**✅ Answer.** $4$

> [!WARNING]
> **Trap.** Opening only one pair of bars: $2$ solutions.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (sets / relations / functions / domain-range / counting).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sets/relations/functions/domain/counting>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
