# Sets, Relations and Functions — Practice Range

> **45 problems to solve yourself**: 🟢 Basic (P1–P15) · 🟡 Medium (P16–P30, JEE Main level) · 🔴 Advanced (P31–P45, JEE Advanced pattern).
> Use pen and paper. Open the hint only after an honest try.
> **Print it in colour:** [practice.pdf](./assets/practice.pdf) (questions first, then hints, then solutions)

> **Convention:** $[x]$ is the greatest integer $\le x$, and $\lbrace x\rbrace=x-[x]$ its fractional part where the question says so. $\mathbb N=1,2,3,\dots$

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [P1](#p1) Natural numbers · [P2](#p2) All subsets · [P3](#p3) In exactly one · [P4](#p4) Find the overlap · [P5](#p5) De Morgan · [P6](#p6) Order matters · [P7](#p7) How many relations? · [P8](#p8) Turn it round · [P9](#p9) Two roots · [P10](#p10) Upside down · [P11](#p11) Undo it · [P12](#p12) One after the other · [P13](#p13) Symmetry check · [P14](#p14) Floor values · [P15](#p15) Brothers

**🟡 Medium (JEE Main level)** — [P16](#p16) Two languages · [P17](#p17) At least · [P18](#p18) Bars under the root · [P19](#p19) Half circle with a gap · [P20](#p20) Complete the square · [P21](#p21) Two distances · [P22](#p22) One value is missing · [P23](#p23) Onto two · [P24](#p24) No two alike · [P25](#p25) Divides · [P26](#p26) Same sign · [P27](#p27) Squeezed line · [P28](#p28) Find the outer function · [P29](#p29) Three periods · [P30](#p30) Inside the bars

**🔴 Advanced (JEE Advanced pattern)** — [P31](#p31) Three or seven, not both · [P32](#p32) One pair is given · [P33](#p33) A base with $x$ · [P34](#p34) Fourth power · [P35](#p35) Many pairs · [P36](#p36) A new variable · [P37](#p37) Subset pairs · [P38](#p38) Which are one-one? · [P39](#p39) Matching: periods · [P40](#p40) Four steps and back · [P41](#p41) Square of the floor · [P42](#p42) Additive function · [P43](#p43) Neighbours change places · [P44](#p44) Galaxies · [P45](#p45) Integers in a range

[How to log your attempts](#log)

---

<a id="basic"></a>
## 🟢 Basic

<a id="p1"></a>
### P1 · Natural numbers

![P1 Natural numbers](./assets/cards/p1.webp)

<details><summary>💡 Hint</summary>

Start with $1$.
</details>

<details><summary>✅ Solution</summary>

![P1 solution](./assets/cards/p1-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** List $\lbrace x\in\mathbb N: x^2<20\rbrace $.

**Solution.** $\mathbf{\lbrace 1,2,3,4\rbrace }$
</details>

---

<a id="p2"></a>
### P2 · All subsets

![P2 All subsets](./assets/cards/p2.webp)

<details><summary>💡 Hint</summary>

$2^n$; the set itself is not proper.
</details>

<details><summary>✅ Solution</summary>

![P2 solution](./assets/cards/p2-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** How many subsets and how many proper subsets has $\lbrace a,b,c\rbrace $?

**Solution.** $\mathbf8$ and $\mathbf7$
</details>

---

<a id="p3"></a>
### P3 · In exactly one

![P3 In exactly one](./assets/cards/p3.webp)

<details><summary>💡 Hint</summary>

$(A-B)\cup(B-A)$.
</details>

<details><summary>✅ Solution</summary>

![P3 solution](./assets/cards/p3-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A=\lbrace 2,4,6,8\rbrace $, $B=\lbrace 4,8,12\rbrace $. Find $A\thinspace \triangle\thinspace B$.

**Solution.** $\mathbf{\lbrace 2,6,12\rbrace }$
</details>

---

<a id="p4"></a>
### P4 · Find the overlap

![P4 Find the overlap](./assets/cards/p4.webp)

<details><summary>💡 Hint</summary>

$15+12-20$.
</details>

<details><summary>✅ Solution</summary>

![P4 solution](./assets/cards/p4-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $n(A)=15$, $n(B)=12$, $n(A\cup B)=20$. Find $n(A\cap B)$.

**Solution.** $\mathbf7$
</details>

---

<a id="p5"></a>
### P5 · De Morgan

![P5 De Morgan](./assets/cards/p5.webp)

<details><summary>💡 Hint</summary>

Find both sides.
</details>

<details><summary>✅ Solution</summary>

![P5 solution](./assets/cards/p5-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $U=\lbrace 1,\dots,8\rbrace $, $A=\lbrace 1,2,3\rbrace $, $B=\lbrace 3,4\rbrace $. Check $(A\cup B)'=A'\cap B'$.

**Solution.** Both are $\mathbf{\lbrace 5,6,7,8\rbrace }$
</details>

---

<a id="p6"></a>
### P6 · Order matters

![P6 Order matters](./assets/cards/p6.webp)

<details><summary>💡 Hint</summary>

Pairs (first from $A$, second from $B$).
</details>

<details><summary>✅ Solution</summary>

![P6 solution](./assets/cards/p6-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A=\lbrace 1,2\rbrace $, $B=\lbrace a,b\rbrace $. Write $A\times B$. Is it equal to $B\times A$?

**Solution.** $\mathbf{\lbrace (1,a),(1,b),(2,a),(2,b)\rbrace }$; **no**
</details>

---

<a id="p7"></a>
### P7 · How many relations?

![P7 How many relations?](./assets/cards/p7.webp)

<details><summary>💡 Hint</summary>

$2^{mn}$.
</details>

<details><summary>✅ Solution</summary>

![P7 solution](./assets/cards/p7-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** How many relations are there from a set of $2$ to a set of $3$ elements?

**Solution.** $\mathbf{64}$
</details>

---

<a id="p8"></a>
### P8 · Turn it round

![P8 Turn it round](./assets/cards/p8.webp)

<details><summary>💡 Hint</summary>

Exchange the numbers in each pair.
</details>

<details><summary>✅ Solution</summary>

![P8 solution](./assets/cards/p8-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $R=\lbrace (1,2),(2,4),(3,6)\rbrace $. Find its domain, range and $R^{-1}$.

**Solution.** $\lbrace 1,2,3\rbrace $; $\lbrace 2,4,6\rbrace $; $\mathbf{\lbrace (2,1),(4,2),(6,3)\rbrace }$
</details>

---

<a id="p9"></a>
### P9 · Two roots

![P9 Two roots](./assets/cards/p9.webp)

<details><summary>💡 Hint</summary>

Both must exist.
</details>

<details><summary>✅ Solution</summary>

![P9 solution](./assets/cards/p9-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the domain of $\sqrt{x-3}+\sqrt{7-x}$.

**Solution.** $\mathbf{[3,7]}$
</details>

---

<a id="p10"></a>
### P10 · Upside down

![P10 Upside down](./assets/cards/p10.webp)

<details><summary>💡 Hint</summary>

$x^2\ge0$.
</details>

<details><summary>✅ Solution</summary>

![P10 solution](./assets/cards/p10-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the range of $5-x^2$.

**Solution.** $\mathbf{(-\infty,5]}$
</details>

---

<a id="p11"></a>
### P11 · Undo it

![P11 Undo it](./assets/cards/p11.webp)

<details><summary>💡 Hint</summary>

Solve for $x$.
</details>

<details><summary>✅ Solution</summary>

![P11 solution](./assets/cards/p11-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the inverse of $f(x)=2x+3$.

**Solution.** $\mathbf{f^{-1}(x)=\dfrac{x-3}2}$
</details>

---

<a id="p12"></a>
### P12 · One after the other

![P12 One after the other](./assets/cards/p12.webp)

<details><summary>💡 Hint</summary>

First $f$.
</details>

<details><summary>✅ Solution</summary>

![P12 solution](./assets/cards/p12-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $f(x)=x^2+1$, $g(x)=\sqrt{x-1}$. Find $(g\circ f)(2)$.

**Solution.** $g(5)=\mathbf2$
</details>

---

<a id="p13"></a>
### P13 · Symmetry check

![P13 Symmetry check](./assets/cards/p13.webp)

<details><summary>💡 Hint</summary>

Odd × odd = even.
</details>

<details><summary>✅ Solution</summary>

![P13 solution](./assets/cards/p13-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Even, odd or neither: (i) $x\sin x$ (ii) $x+\sin x$ (iii) $x+\cos x$?

**Solution.** **even, odd, neither**
</details>

---

<a id="p14"></a>
### P14 · Floor values

![P14 Floor values](./assets/cards/p14.webp)

<details><summary>💡 Hint</summary>

Go left on the number line.
</details>

<details><summary>✅ Solution</summary>

![P14 solution](./assets/cards/p14-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find $[\pi]$, $[-\pi]$ and $\lbrace 2.6\rbrace $ (fractional part).

**Solution.** $\mathbf{3,-4,0.6}$
</details>

---

<a id="p15"></a>
### P15 · Brothers

![P15 Brothers](./assets/cards/p15.webp)

<details><summary>💡 Hint</summary>

What if $b$ is a girl?
</details>

<details><summary>✅ Solution</summary>

![P15 solution](./assets/cards/p15-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** On the set of all people let $a\thinspace R\thinspace b$ mean '$a$ is a brother of $b$'. Is $R$ symmetric?

**Solution.** **No.** $b$ may be a sister of $a$
</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="p16"></a>
### P16 · Two languages

![P16 Two languages](./assets/cards/p16.webp)

<details><summary>💡 Hint</summary>

$80+50$.
</details>

<details><summary>✅ Solution</summary>

![P16 solution](./assets/cards/p16-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Of $200$ people $120$ speak Hindi, $90$ English and $40$ both. How many speak exactly one? Neither?

**Solution.** $\mathbf{130}$; $\mathbf{30}$
</details>

---

<a id="p17"></a>
### P17 · At least

![P17 At least](./assets/cards/p17.webp)

<details><summary>💡 Hint</summary>

The union is at most $100\%$.
</details>

<details><summary>✅ Solution</summary>

![P17 solution](./assets/cards/p17-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** In a town $80\%$ have a phone and $75\%$ a bicycle. At least what percentage have both?

**Solution.** $\mathbf{55\%}$
</details>

---

<a id="p18"></a>
### P18 · Bars under the root

![P18 Bars under the root](./assets/cards/p18.webp)

<details><summary>💡 Hint</summary>

When is $|x|>x$?
</details>

<details><summary>✅ Solution</summary>

![P18 solution](./assets/cards/p18-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the domain of $\dfrac1{\sqrt{|x|-x}}$.

**Solution.** $\mathbf{(-\infty,0)}$
</details>

---

<a id="p19"></a>
### P19 · Half circle with a gap

![P19 Half circle with a gap](./assets/cards/p19.webp)

<details><summary>💡 Hint</summary>

$x^2\le9$ and $x\ne1$.
</details>

<details><summary>✅ Solution</summary>

![P19 solution](./assets/cards/p19-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the domain of $\dfrac{\sqrt{9-x^2}}{x-1}$.

**Solution.** $\mathbf{[-3,1)\cup(1,3]}$
</details>

---

<a id="p20"></a>
### P20 · Complete the square

![P20 Complete the square](./assets/cards/p20.webp)

<details><summary>💡 Hint</summary>

$(x+1)^2+4$.
</details>

<details><summary>✅ Solution</summary>

![P20 solution](./assets/cards/p20-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the range of $\dfrac1{x^2+2x+5}$.

**Solution.** $\mathbf{\left(0,\tfrac14\right]}$
</details>

---

<a id="p21"></a>
### P21 · Two distances

![P21 Two distances](./assets/cards/p21.webp)

<details><summary>💡 Hint</summary>

Sum of the distances to $1$ and to $4$.
</details>

<details><summary>✅ Solution</summary>

![P21 solution](./assets/cards/p21-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the range of $|x-1|+|x-4|$.

**Solution.** $\mathbf{[3,\infty)}$
</details>

---

<a id="p22"></a>
### P22 · One value is missing

![P22 One value is missing](./assets/cards/p22.webp)

<details><summary>💡 Hint</summary>

Solve $y=\dfrac{x+1}{x-2}$ for $x$.
</details>

<details><summary>✅ Solution</summary>

![P22 solution](./assets/cards/p22-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the range of $\dfrac{x+1}{x-2}$.

**Solution.** $\mathbf{\mathbb R-\lbrace 1\rbrace }$
</details>

---

<a id="p23"></a>
### P23 · Onto two

![P23 Onto two](./assets/cards/p23.webp)

<details><summary>💡 Hint</summary>

All minus the constant ones.
</details>

<details><summary>✅ Solution</summary>

![P23 solution](./assets/cards/p23-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** How many onto functions are there from a set of $4$ to a set of $2$ elements?

**Solution.** $2^4-2=\mathbf{14}$
</details>

---

<a id="p24"></a>
### P24 · No two alike

![P24 No two alike](./assets/cards/p24.webp)

<details><summary>💡 Hint</summary>

$6\times5\times4\times3$.
</details>

<details><summary>✅ Solution</summary>

![P24 solution](./assets/cards/p24-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** How many one-one functions are there from a set of $4$ to a set of $6$ elements?

**Solution.** $\mathbf{360}$
</details>

---

<a id="p25"></a>
### P25 · Divides

![P25 Divides](./assets/cards/p25.webp)

<details><summary>💡 Hint</summary>

Try $2$ and $4$.
</details>

<details><summary>✅ Solution</summary>

![P25 solution](./assets/cards/p25-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** On $\mathbb N$ let $a\thinspace R\thinspace b$ mean '$a$ divides $b$'. Which of the three properties hold?

**Solution.** **Reflexive and transitive**, not symmetric
</details>

---

<a id="p26"></a>
### P26 · Same sign

![P26 Same sign](./assets/cards/p26.webp)

<details><summary>💡 Hint</summary>

$ab>0$ means the same sign.
</details>

<details><summary>✅ Solution</summary>

![P26 solution](./assets/cards/p26-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** On $\mathbb R-\lbrace 0\rbrace $ let $a\thinspace R\thinspace b$ mean $ab>0$. Is it an equivalence relation? How many classes?

**Solution.** **Yes**; $\mathbf2$ (positive, negative)
</details>

---

<a id="p27"></a>
### P27 · Squeezed line

![P27 Squeezed line](./assets/cards/p27.webp)

<details><summary>💡 Hint</summary>

$x$ and $f(x)$ have the same sign. Treat $x\ge0$ and $x<0$ separately.
</details>

<details><summary>✅ Solution</summary>

![P27 solution](./assets/cards/p27-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Show that $f(x)=\dfrac x{1+|x|}$ is one-one from $\mathbb R$ onto $(-1,1)$. Find $f^{-1}$.

**Solution.** $\mathbf{f^{-1}(y)=\dfrac y{1-|y|}}$
</details>

---

<a id="p28"></a>
### P28 · Find the outer function

![P28 Find the outer function](./assets/cards/p28.webp)

<details><summary>💡 Hint</summary>

$(3x+2)^2=9x^2+12x+4$.
</details>

<details><summary>✅ Solution</summary>

![P28 solution](./assets/cards/p28-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $f(x)=3x+2$ and $(g\circ f)(x)=9x^2+12x+7$. Find $g(x)$.

**Solution.** $\mathbf{g(x)=x^2+3}$
</details>

---

<a id="p29"></a>
### P29 · Three periods

![P29 Three periods](./assets/cards/p29.webp)

<details><summary>💡 Hint</summary>

$\cos^2x=\dfrac{1+\cos2x}2$.
</details>

<details><summary>✅ Solution</summary>

![P29 solution](./assets/cards/p29-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Find the periods of $\cos^2x$, $\tan3x$ and $\lbrace 2x\rbrace $ (fractional part).

**Solution.** $\mathbf{\pi,\ \dfrac\pi3,\ \dfrac12}$
</details>

---

<a id="p30"></a>
### P30 · Inside the bars

![P30 Inside the bars](./assets/cards/p30.webp)

<details><summary>💡 Hint</summary>

Distance from $2$ less than $3$.
</details>

<details><summary>✅ Solution</summary>

![P30 solution](./assets/cards/p30-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** How many integers satisfy $|x-2|<3$?

**Solution.** $-1<x<5$: $\mathbf5$
</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="p31"></a>
### P31 · Three or seven, not both

![P31 Three or seven, not both](./assets/cards/p31.webp)

<details><summary>💡 Hint</summary>

Subtract the common ones **twice**.
</details>

<details><summary>✅ Solution</summary>

![P31 solution](./assets/cards/p31-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* How many of the numbers $1$ to $500$ are divisible by $3$ or by $7$, but not by both?

**Solution.** $166+71-2(23)=\mathbf{191}$
</details>

---

<a id="p32"></a>
### P32 · One pair is given

![P32 One pair is given](./assets/cards/p32.webp)

<details><summary>💡 Hint</summary>

Count the ways to form groups.
</details>

<details><summary>✅ Solution</summary>

![P32 solution](./assets/cards/p32-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* How many equivalence relations on $\lbrace 1,2,3\rbrace $ are there? How many of them contain $(1,2)$?

**Solution.** $\mathbf5$; $\mathbf2$
</details>

---

<a id="p33"></a>
### P33 · A base with x

![P33 A base with $x$](./assets/cards/p33.webp)

<details><summary>💡 Hint</summary>

Base positive and not $1$; number positive.
</details>

<details><summary>✅ Solution</summary>

![P33 solution](./assets/cards/p33-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* Find the domain of $\log_{x-1}(3-x)$.

**Solution.** $\mathbf{(1,2)\cup(2,3)}$
</details>

---

<a id="p34"></a>
### P34 · Fourth power

![P34 Fourth power](./assets/cards/p34.webp)

<details><summary>💡 Hint</summary>

For $x\ne0$ divide by $x^2$.
</details>

<details><summary>✅ Solution</summary>

![P34 solution](./assets/cards/p34-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* Find the range of $\dfrac{x^2}{1+x^4}$.

**Solution.** $x^2+\dfrac1{x^2}\ge2$: $\mathbf{\left[0,\tfrac12\right]}$
</details>

---

<a id="p35"></a>
### P35 · Many pairs

![P35 Many pairs](./assets/cards/p35.webp)

<details><summary>💡 Hint</summary>

$f(x)+f(1-x)=1$.
</details>

<details><summary>✅ Solution</summary>

![P35 solution](./assets/cards/p35-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* $f(x)=\dfrac{9^x}{9^x+3}$. Find $\displaystyle\sum_{r=1}^{2026}f\!\left(\frac r{2027}\right)$.

**Solution.** $1013$ pairs: $\mathbf{1013}$
</details>

---

<a id="p36"></a>
### P36 · A new variable

![P36 A new variable](./assets/cards/p36.webp)

<details><summary>💡 Hint</summary>

Square $x+\dfrac1x$.
</details>

<details><summary>✅ Solution</summary>

![P36 solution](./assets/cards/p36-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* $f\!\left(x+\dfrac1x\right)=x^2+\dfrac1{x^2}$ for $x\ne0$ real. Find $f(3)$. For which numbers is $f$ defined?

**Solution.** $f(t)=t^2-2$, $f(3)=\mathbf7$; for $\mathbf{|t|\ge2}$
</details>

---

<a id="p37"></a>
### P37 · Subset pairs

![P37 Subset pairs](./assets/cards/p37.webp)

<details><summary>💡 Hint</summary>

Three choices for each element.
</details>

<details><summary>✅ Solution</summary>

![P37 solution](./assets/cards/p37-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* $X$ has $4$ elements. How many pairs $(A,B)$ of subsets have $A\subseteq B$? How many have $A\subset B$ with $A\ne B$?

**Solution.** $3^4=\mathbf{81}$; $81-16=\mathbf{65}$
</details>

---

<a id="p38"></a>
### P38 · Which are one-one?

![P38 Which are one-one?](./assets/cards/p38.webp)

<details><summary>💡 Hint</summary>

Always growing? Or two equal values?
</details>

<details><summary>✅ Solution</summary>

![P38 solution](./assets/cards/p38-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(One or more correct)* Which are one-one on $\mathbb R$? (A) $x^3$ (B) $e^x$ (C) $x^2-x$ (D) $2x+|x|$

**Solution.** **A, B, D**. For (C): $f(0)=f(1)$.
</details>

---

<a id="p39"></a>
### P39 · Matching: periods

![P39 Matching: periods](./assets/cards/p39.webp)

<details><summary>💡 Hint</summary>

LCM for the sum.
</details>

<details><summary>✅ Solution</summary>

![P39 solution](./assets/cards/p39-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Matching)* Match (P) $\sin^2x$ (Q) $|\cos2x|$ (R) $\sin x+\cos\frac x2$ (S) $\lbrace x\rbrace $ — with the period (1) $1$ (2) $4\pi$ (3) $\pi$ (4) $\frac\pi2$.

**Solution.** **P→3, Q→4, R→2, S→1**
</details>

---

<a id="p40"></a>
### P40 · Four steps and back

![P40 Four steps and back](./assets/cards/p40.webp)

<details><summary>💡 Hint</summary>

$f(f(x))=-\dfrac1x$.
</details>

<details><summary>✅ Solution</summary>

![P40 solution](./assets/cards/p40-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* $f(x)=\dfrac{x-1}{x+1}$. Apply $f$ $2026$ times to the number $2$.

**Solution.** Cycle of $4$, remainder $2$: $\mathbf{-\dfrac12}$
</details>

---

<a id="p41"></a>
### P41 · Square of the floor

![P41 Square of the floor](./assets/cards/p41.webp)

<details><summary>💡 Hint</summary>

$x=I+t$: $3t=I^2-I$ with $0\le t<1$.
</details>

<details><summary>✅ Solution</summary>

![P41 solution](./assets/cards/p41-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* Solve $[x]^2=x+2\lbrace x\rbrace $.

**Solution.** $I=-1,0,1,2$: $\mathbf{x=-\tfrac13,\ 0,\ 1,\ \tfrac83}$
</details>

---

<a id="p42"></a>
### P42 · Additive function

![P42 Additive function](./assets/cards/p42.webp)

<details><summary>💡 Hint</summary>

$f(n)=nf(1)$.
</details>

<details><summary>✅ Solution</summary>

![P42 solution](./assets/cards/p42-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* $f(x+y)=f(x)+f(y)$ for all real $x,y$ and $f(1)=3$. Find $f(1)+f(2)+\dots+f(10)$.

**Solution.** $3\times55=\mathbf{165}$
</details>

---

<a id="p43"></a>
### P43 · Neighbours change places

![P43 Neighbours change places](./assets/cards/p43.webp)

<details><summary>💡 Hint</summary>

Write $1,2,3,4,\dots$ and the images.
</details>

<details><summary>✅ Solution</summary>

![P43 solution](./assets/cards/p43-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* $f:\mathbb N\to\mathbb N$, $f(n)=n+1$ for odd $n$ and $f(n)=n-1$ for even $n$. Is $f$ one-one and onto? Find $f^{-1}$.

**Solution.** $1\leftrightarrow2$, $3\leftrightarrow4,\dots$: **yes**, and $\mathbf{f^{-1}=f}$
</details>

---

<a id="p44"></a>
### P44 · Galaxies

![P44 Galaxies](./assets/cards/p44.webp)

<details><summary>💡 Hint</summary>

Inclusion–exclusion.
</details>

<details><summary>✅ Solution</summary>

![P44 solution](./assets/cards/p44-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* In a survey of $400$ galaxies $250$ are seen in radio light, $180$ in X-rays, $140$ in infrared; $90$ in radio and X-rays, $70$ in X-rays and infrared, $80$ in radio and infrared; $50$ in all three. How many are seen in none? In exactly two?

**Solution.** Union $570-240+50=380$: $\mathbf{20}$; exactly two: $40+20+30=\mathbf{90}$
</details>

---

<a id="p45"></a>
### P45 · Integers in a range

![P45 Integers in a range](./assets/cards/p45.webp)

<details><summary>💡 Hint</summary>

Discriminant: $y^2+y-20\le0$.
</details>

<details><summary>✅ Solution</summary>

![P45 solution](./assets/cards/p45-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** *(Numerical)* How many integers are in the range of $\dfrac{x^2+14x+9}{x^2+2x+3}$?

**Solution.** Range $[-5,4]$: $\mathbf{10}$
</details>

---

<a id="log"></a>
## 🗒️ How to log your attempts

| Date | Problems attempted | First-try correct | Needed hint | Revisit |
|---|---|---|---|---|
| | | | | |

> [!TIP]
> Any problem you got wrong, copy into **[⭐ JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)**
> and I'll write out the full strategy + solution so you master that exact type.

---

**Next:** [Deep Dive →](./04-deep-dive.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
