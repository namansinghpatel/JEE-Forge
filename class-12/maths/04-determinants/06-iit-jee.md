# Determinants — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Powers of two everywhere · [JM2](#jm2) Only the adjoint is given · [JM3](#jm3) When is zero not alone? · [JM4](#jm4) A function hidden in a determinant · [JM5](#jm5) Four times the second row · [JM6](#jm6) A die decides · [JM7](#jm7) Adjoint twice, trace once · [JM8](#jm8) Three rows, nearly equal · [JM9](#jm9) Find the mix of three lines · [JM10](#jm10) Singular matrices from four numbers

**🟥 JEE Advanced** — [JA1](#ja1) The largest determinant · [JA2](#ja2) Read the adjoint backwards · [JA3](#ja3) Consistent means one plane · [JA4](#ja4) P only swaps · [JA5](#ja5) Algebra without numbers · [JA6](#ja6) A frightening determinant that is zero · [JA7](#ja7) A polynomial of a matrix · [JA8](#ja8) Three planes, four cases · [JA9](#ja9) Primes and one zero · [JA10](#ja10) Zeros and ones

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
| unique solution | $\lvert A\rvert\ne0$ |
| no solution or infinitely many | $\lvert A\rvert=0$, then test the right side with the same mix |
| non-trivial solution | $\lvert A\rvert=0$ |
| $\mathrm{adj}(\mathrm{adj}\thinspace A)$, size $3$ | $\lvert A\rvert A$, determinant $\lvert A\rvert^4$ |
| factor $2^{i+j}$ | pull out by rows and by columns |
| skew symmetric, size $3$ | $\lvert A\rvert=0$ |
| polynomial of $A$ singular | factor, one factor has determinant $0$ |
| number of invertible matrices | all minus those with $ad=bc$ |

Expand last. First look: **equal rows, zeros, a mix of rows that is zero, symmetry**.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Powers of two everywhere

`JEE Main 2026 · 24 January, Shift 2` · single correct · ★★☆

![JM1 Powers of two everywhere](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$P=[p_{ij}]$ and $Q=[q_{ij}]$ have order $3$ with $q_{ij}=2^{i+j-1}p_{ij}$, and $\det Q=2^{10}$. Then $\det(\mathrm{adj}(\mathrm{adj}\thinspace P))$ is

- **(A)** $81$
- **(B)** $16$
- **(C)** $124$
- **(D)** $32$

**What it tests:** Factors in rows and in columns.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** $2^{i+j-1}=2^i\cdot2^{j-1}$. The first part is common to a whole row, the second to a whole column. Pull them out one after the other.

**2. What do the words tell me?**

- $2^{i+j-1}$ → $2^i$ from row $i$, $2^{j-1}$ from column $j$

**3. What do I want, and what is equal to what?**

- I want: A determinant.
- **My strategy:** **Find $\det P$ by pulling out. Then the power four.**

**4. Which concept, and why?**

- pulling out: A common factor of one row or one column comes out once. $\lvert kA\rvert=k^3\lvert A\rvert$ for size $3$.
- adjoint rules, size $3$: $\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^2$, $\mathrm{adj}(\mathrm{adj}\thinspace A)=\lvert A\rvert A$, so $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert=\lvert A\rvert^4$.

📖 **Not clear yet? Read:** [Lesson 3: What may you do with the rows?](./00-learn.md#3-what-may-you-do-with-the-rows) · [Lesson 8: Adjoint of the adjoint](./00-learn.md#8-adjoint-of-the-adjoint)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Find $\det P$ by pulling out. Then the power four.**

**Step 1.** Pull out:

$$\det Q=\underbrace{2^1\cdot2^2\cdot2^3}_{\text{rows}}\cdot\underbrace{2^0\cdot2^1\cdot2^2}_{\text{columns}}\cdot\det P=2^9\det P$$

**Step 2.** So $\det P=2$ and

$$\det(\mathrm{adj}(\mathrm{adj}\thinspace P))=2^4=16$$

**✅ Answer.** (B) $16$

**🔍 Does it make sense?** $6+3=9$ factors of two, one is left ✓.

**🩺 Postmortem**

- **Where students slip:** Pulling out only the rows: $\det P=16$.
- **Remember:** Power with $i+j$: rows and columns separately.

</details>

---

<a id="jm2"></a>
### JM2 · Only the adjoint is given

`JEE Main 2026 · 22 January, Shift 2` · single correct · ★★☆

![JM2 Only the adjoint is given](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$X=\begin{pmatrix}x\cr y\cr z\end{pmatrix}$ solves $AX=B$ with $\mathrm{adj}\thinspace A=\begin{pmatrix}4&2&2\cr -5&0&5\cr 1&-2&3\end{pmatrix}$ and $B=\begin{pmatrix}4\cr 0\cr 2\end{pmatrix}$. Then $\lvert x+y+z\rvert$ is

- **(A)** $3$
- **(B)** $2$
- **(C)** $\frac32$
- **(D)** $1$

**What it tests:** You do not need $A$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** $X=A^{-1}B=\frac1{\lvert A\rvert}(\mathrm{adj}\thinspace A)B$. The product is quick. And $\lvert A\rvert^2$ is the determinant of the adjoint. Its sign stays open: that is why the question has bars.

**2. What do the words tell me?**

- $\lvert x+y+z\rvert$ → the sign of $\lvert A\rvert$ is not known

**3. What do I want, and what is equal to what?**

- I want: The size of the sum.
- **My strategy:** **$\lvert A\rvert$ from the adjoint, then one product.**

**4. Which concept, and why?**

- adjoint rules, size $3$: $\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^2$, $\mathrm{adj}(\mathrm{adj}\thinspace A)=\lvert A\rvert A$, so $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert=\lvert A\rvert^4$.
- inverse: $A^{-1}=\frac{\mathrm{adj}\thinspace A}{\lvert A\rvert}$

📖 **Not clear yet? Read:** [Lesson 7: The inverse from cofactors](./00-learn.md#7-the-inverse-from-cofactors) · [Lesson 8: Adjoint of the adjoint](./00-learn.md#8-adjoint-of-the-adjoint)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$\lvert A\rvert$ from the adjoint, then one product.**

**Step 1.** Size:

$$\lvert A\rvert^2=4\cdot10-2\cdot(-20)+2\cdot10=100\ \Rightarrow\ \lvert A\rvert=\pm10$$

**Step 2.** Product:

$$(\mathrm{adj}\thinspace A)B=\begin{pmatrix}\underbrace{16+4}_{\text{row 1}}\cr \underbrace{-20+10}_{\text{row 2}}\cr \underbrace{4+6}_{\text{row 3}}\end{pmatrix}=\begin{pmatrix}20\cr -10\cr 10\end{pmatrix}$$

**Step 3.** Sum $\frac{20}{\pm10}$: size $2$.

**✅ Answer.** (B) $2$

**🔍 Does it make sense?** $X=\pm\begin{pmatrix}2\cr -1\cr 1\end{pmatrix}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $100$ instead of $10$.
- **Remember:** $\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^2$ gives $\lvert A\rvert$ only up to the sign.

</details>

---

<a id="jm3"></a>
### JM3 · When is zero not alone?

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★★☆

![JM3 When is zero not alone?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The sum of all $\theta\in[0,2\pi]$ for which $x\cos3\theta-8y-12z=0$, $x\cos2\theta+3y+3z=0$, $x+y+3z=0$ has a non-trivial solution is

- **(A)** $\pi$
- **(B)** $2\pi$
- **(C)** $3\pi$
- **(D)** $4\pi$

**What it tests:** Determinant zero, then trigonometry.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The unknown functions stand only in the first column. Expand along this column. You get an equation with $\cos3\theta$ and $\cos2\theta$: write both with $c=\cos\theta$.

**2. What do the words tell me?**

- non-trivial solution → determinant $0$

**3. What do I want, and what is equal to what?**

- I want: Sum of the angles.
- **My strategy:** **Expand along column 1. Polynomial in $\cos\theta$.**

**4. Which concept, and why?**

- three equations: $\lvert A\rvert\ne0$: exactly one solution. $\lvert A\rvert=0$: none or infinitely many. All right sides $0$: other solutions than zero only for $\lvert A\rvert=0$.
- multiple angles: $\cos3\theta=4c^3-3c$, $\cos2\theta=2c^2-1$

📖 **Not clear yet? Read:** [Lesson 9: Equations: one, none, many](./00-learn.md#9-equations-one-none-many) · [Lesson 2: The finger that crosses out](./00-learn.md#2-the-finger-that-crosses-out)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Expand along column 1. Polynomial in $\cos\theta$.**

**Step 1.** Expand:

$$\cos3\theta\cdot\underbrace{6}_{\text{9 - 3}}-\cos2\theta\cdot\underbrace{(-12)}_{\text{-24 + 12}}+1\cdot\underbrace{12}_{\text{-24 + 36}}=0$$

**Step 2.** Divide by $6$:

$$\cos3\theta+2\cos2\theta+2=0\ \Rightarrow\ c\thinspace (4c^2+4c-3)=0$$

**Step 3.** $c=0$ or $c=\frac12$; $c=-\frac32$ is impossible.

$$\underbrace{\tfrac\pi2+\tfrac{3\pi}2}_{\text{c = 0}}+\underbrace{\tfrac\pi3+\tfrac{5\pi}3}_{\text{c = 1/2}}=4\pi$$

**✅ Answer.** (D) $4\pi$

**🔍 Does it make sense?** $\theta$ and $2\pi-\theta$ come in pairs, each pair gives $2\pi$ ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $c$ and losing $c=0$: answer $2\pi$ is option (B).
- **Remember:** Expand along the column with the letters.

</details>

---

<a id="jm4"></a>
### JM4 · A function hidden in a determinant

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★★☆

![JM4 A function hidden in a determinant](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The system $x+2y+tz=0$, $6x+y+5tz=0$, $3x+t^2y+f(t)z=0$ has infinitely many solutions for all $t\in\mathbb R$; $f$ is differentiable. Then $f$ is

- **(A)** a constant function
- **(B)** strictly increasing on $\mathbb R$
- **(C)** strictly decreasing on $\mathbb R$
- **(D)** a function with two critical points

**What it tests:** Determinant zero gives the formula of $f$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** "For all $t$" means: the determinant is zero for every $t$. Solve this equation for $f(t)$. Then its derivative.

**2. What do the words tell me?**

- infinitely many solutions, right sides $0$ → determinant $0$

**3. What do I want, and what is equal to what?**

- I want: How does $f$ behave?
- **My strategy:** **Expand, solve for $f(t)$, differentiate.**

**4. Which concept, and why?**

- three equations: $\lvert A\rvert\ne0$: exactly one solution. $\lvert A\rvert=0$: none or infinitely many. All right sides $0$: other solutions than zero only for $\lvert A\rvert=0$.

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#10-letters-in-the-equations) · [Lesson 13: Determinants in motion](./00-learn.md#13-determinants-in-motion)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Expand, solve for $f(t)$, differentiate.**

**Step 1.** Expand along row 1:

$$1\thinspace (f-5t^3)-2\thinspace (6f-15t)+t\thinspace (6t^2-3)=0$$

**Step 2.** Collect:

$$\underbrace{-11f}_{\text{f - 12f}}+t^3+27t=0\ \Rightarrow\ f=\frac{t^3+27t}{11}$$

**Step 3.** $f^\prime=\frac{3t^2+27}{11}\gt0$: strictly increasing.

**✅ Answer.** (B)

**🔍 Does it make sense?** $t=0$: $f(0)=0$, and then the third column is zero ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of the middle term in the expansion.
- **Remember:** "For all $t$": an identity gives a formula.

</details>

---

<a id="jm5"></a>
### JM5 · Four times the second row

`JEE Main 2026 · 2 April, Shift 1` · single correct · ★☆☆

![JM5 Four times the second row](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

The system $x+2y+z=5$, $2x+y+\alpha z=5$, $8x+4y+\beta z=18$ has no solution. Then $\frac\beta\alpha$ is

- **(A)** $-4$
- **(B)** $4$
- **(C)** $8$
- **(D)** $-8$

**What it tests:** Compare the last two lines.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $8x+4y$ is four times $2x+y$. So subtract four times the second line. Only $z$ stays.

**2. What do the words tell me?**

- no solution → $0\cdot z=$ a number that is not zero

**3. What do I want, and what is equal to what?**

- I want: The ratio.
- **My strategy:** **$R_3-4R_2$.**

**4. Which concept, and why?**

- mixing rows: If a mix of the left sides is zero, the same mix of the right sides must be zero.

📖 **Not clear yet? Read:** [Lesson 9: Equations: one, none, many](./00-learn.md#9-equations-one-none-many) · [Lesson 10: Letters in the equations](./00-learn.md#10-letters-in-the-equations)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$R_3-4R_2$.**

**Step 1.** Subtract:

$$\underbrace{(\beta-4\alpha)}_{\text{must be 0}}\thinspace z=18-20=-2$$

**Step 2.** No solution needs $\beta=4\alpha$, so $\frac\beta\alpha=4$.

**✅ Answer.** (B) $4$

**🔍 Does it make sense?** With $\beta\ne4\alpha$ you get a $z$, and then $x,y$ too: $2x+y$ and $x+2y$ can be solved ✓.

**🩺 Postmortem**

- **Where students slip:** Starting with the full determinant: longer.
- **Remember:** First look for rows that are nearly multiples.

</details>

---

<a id="jm6"></a>
### JM6 · A die decides

`JEE Main 2026 · 22 January, Shift 2` · single correct · ★★☆

![JM6 A die decides](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$n$ is the number on a fair die. The system $x-ny+z=6$, $x+(n-2)y+(n+1)z=8$, $(n-1)y+z=1$ has a unique solution with probability $\frac k6$. The sum of $k$ and all possible values of $n$ is

- **(A)** $22$
- **(B)** $20$
- **(C)** $24$
- **(D)** $21$

**What it tests:** For which $n$ is the determinant zero?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Unique means determinant not zero. The determinant is a quadratic in $n$. Its zeros are forbidden numbers on the die.

**2. What do the words tell me?**

- unique solution → determinant $\ne0$

**3. What do I want, and what is equal to what?**

- I want: $k$ plus the good values.
- **My strategy:** **Determinant as a product. Cross out its zeros.**

**4. Which concept, and why?**

- three equations: $\lvert A\rvert\ne0$: exactly one solution. $\lvert A\rvert=0$: none or infinitely many. All right sides $0$: other solutions than zero only for $\lvert A\rvert=0$.
- row steps: Adding a multiple of one row to another changes nothing.

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#10-letters-in-the-equations) · [Lesson 3: What may you do with the rows?](./00-learn.md#3-what-may-you-do-with-the-rows)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Determinant as a product. Cross out its zeros.**

**Step 1.** $R_2-R_1$:

$$\begin{vmatrix}1&-n&1\cr 0&2n-2&n\cr 0&n-1&1\end{vmatrix}=(n-1)\begin{vmatrix}2&n\cr 1&1\end{vmatrix}=\underbrace{(n-1)(2-n)}_{\text{zero for 1 and 2}}$$

**Step 2.** Good: $n=3,4,5,6$, so $k=4$.

$$4+\underbrace{18}_{\text{3 + 4 + 5 + 6}}=22$$

**✅ Answer.** (A) $22$

**🔍 Does it make sense?** $n=1$: third line $z=1$, no condition for $y$ ✓.

**🩺 Postmortem**

- **Where students slip:** Adding only the values: $18$.
- **Remember:** Pull out factors before you expand.

</details>

---

<a id="jm7"></a>
### JM7 · Adjoint twice, trace once

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM7 Adjoint twice, trace once](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$A$ is a $3\times3$ matrix with $\lvert A\rvert=\frac12$ and trace $3$. If $B=\mathrm{adj}(\mathrm{adj}(2A))$, then $\lvert B\rvert+\mathrm{trace}\thinspace B$ is

- **(A)** $56$
- **(B)** $132$
- **(C)** $174$
- **(D)** $280$

**What it tests:** $B$ is only a multiple of $A$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The rule for size $3$: $\mathrm{adj}(\mathrm{adj}\thinspace X)=\lvert X\rvert X$. With $X=2A$ everything is a number times $A$.

**2. What do the words tell me?**

- $\mathrm{adj}(\mathrm{adj}\thinspace X)$ → $\lvert X\rvert X$

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **First $B=8A$. Then determinant and trace.**

**4. Which concept, and why?**

- adjoint rules, size $3$: $\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^2$, $\mathrm{adj}(\mathrm{adj}\thinspace A)=\lvert A\rvert A$, so $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert=\lvert A\rvert^4$.
- pulling out: A common factor of one row or one column comes out once. $\lvert kA\rvert=k^3\lvert A\rvert$ for size $3$.

📖 **Not clear yet? Read:** [Lesson 8: Adjoint of the adjoint](./00-learn.md#8-adjoint-of-the-adjoint)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **First $B=8A$. Then determinant and trace.**

**Step 1.** Multiple:

$$B=\underbrace{\lvert2A\rvert}_{\text{8 times 1/2}}\cdot2A=8A$$

**Step 2.** Values:

$$\lvert B\rvert=8^3\cdot\tfrac12=256,\qquad\mathrm{trace}\thinspace B=8\cdot3=24$$

**Step 3.** $256+24=280$

**✅ Answer.** (D) $280$

**🔍 Does it make sense?** Other way: $\lvert B\rvert=\lvert2A\rvert^4=4^4=256$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $\lvert8A\rvert=8\lvert A\rvert$.
- **Remember:** Determinant: factor to the power $3$. Trace: factor once.

</details>

---

<a id="jm8"></a>
### JM8 · Three rows, nearly equal

`JEE Main 2025 · 29 January, Shift 1` · single correct · ★★☆

![JM8 Three rows, nearly equal](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$M$ and $m$ are the maximum and minimum of $f(x)=\begin{vmatrix}1+\sin^2x&\cos^2x&4\sin4x\cr \sin^2x&1+\cos^2x&4\sin4x\cr \sin^2x&\cos^2x&1+4\sin4x\end{vmatrix}$. Then $M^4-m^4$ is

- **(A)** $1280$
- **(B)** $1040$
- **(C)** $1215$
- **(D)** $1295$

**What it tests:** Subtract neighbours.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The rows differ only by the ones. Row differences leave $1,-1,0$. The rest is a quick expansion.

**2. What do the words tell me?**

- nearly equal rows → subtract rows

**3. What do I want, and what is equal to what?**

- I want: $M^4-m^4$.
- **My strategy:** **Row steps, then one wave.**

**4. Which concept, and why?**

- row steps: Adding a multiple of one row to another changes nothing.
- ones on the diagonal: If all rows are $(a,b,c)$ with $1$ added on the diagonal, the determinant is $1+a+b+c$.

📖 **Not clear yet? Read:** [Lesson 4: The number you can see](./00-learn.md#4-the-number-you-can-see) · [Lesson 12: Hidden products](./00-learn.md#12-hidden-products)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Row steps, then one wave.**

**Step 1.** $R_1-R_2$, $R_2-R_3$:

$$f=\begin{vmatrix}1&-1&0\cr 0&1&-1\cr \sin^2x&\cos^2x&1+4\sin4x\end{vmatrix}=1+\underbrace{\sin^2x+\cos^2x}_{\text{1}}+4\sin4x$$

**Step 2.** $f=2+4\sin4x$ runs from $-2$ to $6$.

$$6^4-(-2)^4=1296-16=1280$$

**✅ Answer.** (A) $1280$

**🔍 Does it make sense?** $x=0$: rows $(1,1,0),(0,2,0),(0,1,1)$ give $2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $m=2$.
- **Remember:** Equal rows plus $1$: $1+$ sum.

</details>

---

<a id="jm9"></a>
### JM9 · Find the mix of three lines

`JEE Main 2025 · 29 January, Shift 2` · single correct · ★★☆

![JM9 Find the mix of three lines](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$\alpha\ne\beta$ are the values of $m$ for which $x+y+z=1$, $x+2y+4z=m$, $x+4y+10z=m^2$ has infinitely many solutions. Then $\sum_{n=1}^{10}(n^\alpha+n^\beta)$ is

- **(A)** $3410$
- **(B)** $560$
- **(C)** $3080$
- **(D)** $440$

**What it tests:** Which mix of the left sides is zero?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The determinant has no letters, it must be zero already. So search numbers with $R_3+pR_2+qR_1=0$. The same mix on the right gives the condition for $m$.

**2. What do the words tell me?**

- infinitely many → left mix zero and right mix zero

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **Find the mix, then a quadratic for $m$.**

**4. Which concept, and why?**

- mixing rows: If a mix of the left sides is zero, the same mix of the right sides must be zero.
- sums: $\sum n=\frac{n(n+1)}2$, $\sum n^2=\frac{n(n+1)(2n+1)}6$

📖 **Not clear yet? Read:** [Lesson 9: Equations: one, none, many](./00-learn.md#9-equations-one-none-many) · [Lesson 10: Letters in the equations](./00-learn.md#10-letters-in-the-equations)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Find the mix, then a quadratic for $m$.**

**Step 1.** Mix:

$$R_3-3R_2+2R_1:\quad\underbrace{1-3+2}_{\text{x}}=\underbrace{4-6+2}_{\text{y}}=\underbrace{10-12+2}_{\text{z}}=0$$

**Step 2.** Right: $m^2-3m+2=0$, so $m=1,2$.

$$\underbrace{55}_{\text{1 + ... + 10}}+\underbrace{385}_{\text{1 + 4 + ... + 100}}=440$$

**✅ Answer.** (D) $440$

**🔍 Does it make sense?** $m=1$: $(1,0,0)$ is a solution of all three ✓.

**🩺 Postmortem**

- **Where students slip:** Testing only the determinant and forgetting the right side.
- **Remember:** $R_3+pR_2+qR_1=0$: solve with the first two columns.

</details>

---

<a id="jm10"></a>
### JM10 · Singular matrices from four numbers

`JEE Main 2025 · 7 April, Shift 1` · numerical value · ★★☆

![JM10 Singular matrices from four numbers](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

Find the number of singular matrices of order $2$ whose elements are from $\{2,3,6,9\}$.

**What it tests:** $ad=bc$: count equal products.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** Make a list of all products of two numbers and in how many ordered ways each one appears. If a product appears $k$ times, it gives $k\cdot k$ matrices: $k$ ways for $(a,d)$ and $k$ for $(b,c)$.

**2. What do the words tell me?**

- singular → $ad=bc$

**3. What do I want, and what is equal to what?**

- I want: Number of matrices.
- **My strategy:** **List of products. Then squares of the numbers of ways.**

**4. Which concept, and why?**

- determinant zero: $ad-bc=0$

📖 **Not clear yet? Read:** [Lesson 1: One number for a table](./00-learn.md#1-one-number-for-a-table)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **List of products. Then squares of the numbers of ways.**

**Step 1.** Once: $4,9,36,81$. Twice: $6,12,27,54$.

**Step 2.** Product $18$: $2\cdot9,\ 9\cdot2,\ 3\cdot6,\ 6\cdot3$, four times.

**Step 3.** Count:

$$\underbrace{4\cdot1^2}_{\text{once}}+\underbrace{4\cdot2^2}_{\text{twice}}+\underbrace{1\cdot4^2}_{\text{product 18}}=36$$

**✅ Answer.** $36$

**🔍 Does it make sense?** All ordered products: $4+8+4=16=4\cdot4$ ✓.

**🩺 Postmortem**

- **Where students slip:** Missing that $2\cdot9=3\cdot6$.
- **Remember:** Two equal products: count ways, square, add.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · The largest determinant

`JEE Advanced 2018 · Paper 2` · numerical value · ★★☆

![JA1 The largest determinant](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$P$ is a $3\times3$ matrix whose elements are all from $\{-1,0,1\}$. Find the largest possible value of $\det P$.

**What it tests:** Six products, but not all can be $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The determinant is a sum of six products, each at most $1$. Is $6$ possible? The three plus products and the three minus products use the same nine numbers. That causes a conflict. Then find an example for the best value.

**2. What do the words tell me?**

- largest value → an upper limit **and** an example

**3. What do I want, and what is equal to what?**

- I want: The maximum.
- **My strategy:** **Show that $6$ and $5$ fail. Give an example for $4$.**

**4. Which concept, and why?**

- six products: $\det P=(a_1b_2c_3+a_2b_3c_1+a_3b_1c_2)-(a_1b_3c_2+a_2b_1c_3+a_3b_2c_1)$

📖 **Not clear yet? Read:** [Lesson 2: The finger that crosses out](./00-learn.md#2-the-finger-that-crosses-out) · [Lesson 1: One number for a table](./00-learn.md#1-one-number-for-a-table)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Show that $6$ and $5$ fail. Give an example for $4$.**

**Step 1.** For $6$: the three plus products must be $1$, the three minus products $-1$. But

$$\underbrace{1}_{\text{product of the first three}}=\text{all nine numbers}=\underbrace{-1}_{\text{product of the last three}}:\ \text{conflict}$$

**Step 2.** For $5$: one product must be $0$. A zero element kills two products, so at most $4$.

**Step 3.** Example:

$$\begin{vmatrix}1&1&1\cr -1&1&1\cr -1&-1&1\end{vmatrix}=1\cdot2-1\cdot0+1\cdot2=4$$

**✅ Answer.** $4$

**🔍 Does it make sense?** With all elements $\pm1$ the determinant is always even: $5$ is impossible for this reason too ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $6$ without an example.
- **Remember:** Maximum: limit and example.

</details>

---

<a id="ja2"></a>
### JA2 · Read the adjoint backwards

`JEE Advanced 2019 · Paper 1` · one or more correct · ★★★

![JA2 Read the adjoint backwards](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$M=\begin{pmatrix}0&1&a\cr 1&2&3\cr 3&b&1\end{pmatrix}$ and $\mathrm{adj}\thinspace M=\begin{pmatrix}-1&1&-1\cr 8&-6&2\cr -5&3&-1\end{pmatrix}$ with real $a,b$. Which are true?

- **(A)** $a+b=3$
- **(B)** $\det(\mathrm{adj}\thinspace M^2)=81$
- **(C)** $(\mathrm{adj}\thinspace M)^{-1}+\mathrm{adj}\thinspace M^{-1}=-M$
- **(D)** If $M\begin{pmatrix}\alpha\cr \beta\cr \gamma\end{pmatrix}=\begin{pmatrix}1\cr 2\cr 3\end{pmatrix}$, then $\alpha-\beta+\gamma=3$

**What it tests:** Two cofactors give $a$ and $b$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Choose simple places of the adjoint. Then $\lvert M\rvert$. After that all statements follow from rules, without a new matrix.

**2. What do the words tell me?**

- an element of $\mathrm{adj}\thinspace M$ → a cofactor, with rows and columns exchanged

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **$a$, $b$, $\lvert M\rvert$. Then rules.**

**4. Which concept, and why?**

- adjoint rules, size $3$: $\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^2$, $\mathrm{adj}(\mathrm{adj}\thinspace A)=\lvert A\rvert A$, so $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert=\lvert A\rvert^4$.
- inverse and adjoint: $(\mathrm{adj}\thinspace M)^{-1}=\frac M{\lvert M\rvert}=\mathrm{adj}(M^{-1})$

📖 **Not clear yet? Read:** [Lesson 7: The inverse from cofactors](./00-learn.md#7-the-inverse-from-cofactors) · [Lesson 8: Adjoint of the adjoint](./00-learn.md#8-adjoint-of-the-adjoint)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **$a$, $b$, $\lvert M\rvert$. Then rules.**

**Step 1.** Cofactors:

$$\underbrace{2-3b}_{\text{place (1,1)}}=-1\ \Rightarrow\ b=1;\qquad\underbrace{ab-1}_{\text{place (1,2)}}=1\ \Rightarrow\ a=2$$

(A) yes.

**Step 2.** $\lvert M\rvert=0-1\cdot(1-9)+2\cdot(1-6)=-2$. (B) $\det(\mathrm{adj}\thinspace M^2)=\lvert M^2\rvert^2=16$: no.

**Step 3.** (C)

$$\underbrace{\tfrac M{-2}+\tfrac M{-2}}_{\text{both are the same}}=-M:\ \text{yes}$$

**Step 4.** (D)

$$\begin{pmatrix}\alpha\cr \beta\cr \gamma\end{pmatrix}=\tfrac1{-2}(\mathrm{adj}\thinspace M)\begin{pmatrix}1\cr 2\cr 3\end{pmatrix}=\tfrac1{-2}\begin{pmatrix}-2\cr 2\cr -2\end{pmatrix}=\begin{pmatrix}1\cr -1\cr 1\end{pmatrix}$$

$\alpha-\beta+\gamma=3$: yes.

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** First line: $0\cdot1+1\cdot(-1)+2\cdot1=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the transpose: place $(1,2)$ of the adjoint is the cofactor of $m_{21}$.
- **Remember:** Adjoint given: start with $\lvert M\rvert$.

</details>

---

<a id="ja3"></a>
### JA3 · Consistent means one plane

`JEE Advanced 2021 · Paper 1` · numerical value · ★★☆

![JA3 Consistent means one plane](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

The system $x+2y+3z=\alpha$, $4x+5y+6z=\beta$, $7x+8y+9z=\gamma-1$ is consistent. $M=\begin{pmatrix}\alpha&2&\gamma\cr \beta&1&0\cr -1&0&1\end{pmatrix}$. $P$ is the plane of all such $(\alpha,\beta,\gamma)$ and $D$ the square of the distance of $(0,1,0)$ from $P$. Find $\lvert M\rvert$ and $D$.

**What it tests:** $1,4,7$ and $2,5,8$: equal steps.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Rows with equal steps: first plus third is twice the second. The right sides must obey the same. This is the only condition, and it is the equation of the plane.

**2. What do the words tell me?**

- consistent → same mix on the right side

**3. What do I want, and what is equal to what?**

- I want: Two numbers.
- **My strategy:** **Mix of the rows. Then both answers follow.**

**4. Which concept, and why?**

- mixing rows: If a mix of the left sides is zero, the same mix of the right sides must be zero.
- distance from a plane: $\frac{\lvert ax_0+by_0+cz_0+d\rvert}{\sqrt{a^2+b^2+c^2}}$

📖 **Not clear yet? Read:** [Lesson 9: Equations: one, none, many](./00-learn.md#9-equations-one-none-many) · [Lesson 2: The finger that crosses out](./00-learn.md#2-the-finger-that-crosses-out)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Mix of the rows. Then both answers follow.**

**Step 1.** Mix:

$$R_1-2R_2+R_3=0\ \Rightarrow\ \underbrace{\alpha-2\beta+\gamma=1}_{\text{the plane P}}$$

**Step 2.** Determinant:

$$\lvert M\rvert=\alpha\cdot1-2\cdot\beta+\gamma\cdot1=1$$

**Step 3.** Distance:

$$D=\frac{(0-2+0-1)^2}{\underbrace{1+4+1}_{\text{normal squared}}}=\frac96=1.5$$

**✅ Answer.** $\lvert M\rvert=1$, $D=1.5$

**🔍 Does it make sense?** $(1,0,0)$ lies in $P$: then $x=-\frac53$, $y=\frac43$, $z=0$ solves all lines ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the $-1$ in $\gamma-1$.
- **Remember:** Numbers in equal steps: $R_1-2R_2+R_3=0$.

> In the paper these were two questions with one stem.

</details>

---

<a id="ja4"></a>
### JA4 · P only swaps

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★★

![JA4 P only swaps](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$E=\begin{pmatrix}1&2&3\cr 2&3&4\cr 8&13&18\end{pmatrix}$, $P=\begin{pmatrix}1&0&0\cr 0&0&1\cr 0&1&0\end{pmatrix}$, $F=\begin{pmatrix}1&3&2\cr 8&18&13\cr 2&4&3\end{pmatrix}$, and $Q$ is a nonsingular $3\times3$ matrix. Which are true?

- **(A)** $F=PEP$ and $P^2=I$
- **(B)** $\lvert EQ+PFQ^{-1}\rvert=\lvert EQ\rvert+\lvert PFQ^{-1}\rvert$
- **(C)** $\lvert(EF)^3\rvert\gt\lvert EF\rvert^2$
- **(D)** Diagonal sum of $P^{-1}EP+F$ equals diagonal sum of $E+P^{-1}FP$

**What it tests:** What does $P$ do?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** $P$ from the left swaps rows $2$ and $3$. From the right it swaps columns $2$ and $3$. Doing it twice changes nothing. So $F$ is $E$ with both swaps. And look at $\lvert E\rvert$ first.

**2. What do the words tell me?**

- nonsingular → determinant not $0$
- sum of the diagonal → trace: $\mathrm{tr}(P^{-1}EP)=\mathrm{tr}\thinspace E$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **$F=PEP$, $P^2=I$, $\lvert E\rvert=0$.**

**4. Which concept, and why?**

- swap matrix: $P^2=I$, so $P^{-1}=P$.
- zero stays zero: $\lvert EX\rvert=\lvert E\rvert\lvert X\rvert=0$ for every $X$.

📖 **Not clear yet? Read:** [Lesson 3: What may you do with the rows?](./00-learn.md#3-what-may-you-do-with-the-rows) · [Lesson 5: Fast hands](./00-learn.md#5-fast-hands)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **$F=PEP$, $P^2=I$, $\lvert E\rvert=0$.**

**Step 1.** (A) both swaps on $E$ give $F$, and $P^2=I$: yes.

**Step 2.** $\lvert E\rvert=1\cdot2-2\cdot4+3\cdot2=0$, so also $\lvert F\rvert=0$. (C) $0\gt0$: no.

**Step 3.** (B)

$$EQ+PFQ^{-1}=EQ+\underbrace{PP}_{\text{I}}EPQ^{-1}=E\thinspace (Q+PQ^{-1}):\ \text{determinant }0$$

Right side $0+0$: yes.

**Step 4.** (D) $P^{-1}EP+F=2F$ and $E+P^{-1}FP=2E$: same trace: yes.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** Trace of $E$ and of $F$: $22$ and $22$ ✓.

**🩺 Postmortem**

- **Where students slip:** (B): in general $\lvert X+Y\rvert\ne\lvert X\rvert+\lvert Y\rvert$. Here it is true only because everything is $0$.
- **Remember:** First calculate the determinant of given matrices: often $0$.

</details>

---

<a id="ja5"></a>
### JA5 · Algebra without numbers

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★★

![JA5 Algebra without numbers](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$E,F$ are $3\times3$ matrices, $I-EF$ is invertible and $G=(I-EF)^{-1}$. Which are true?

- **(A)** $\lvert FE\rvert=\lvert I-FE\rvert\thinspace \lvert FGE\rvert$
- **(B)** $(I-FE)(I+FGE)=I$
- **(C)** $EFG=GEF$
- **(D)** $(I-FE)(I-FGE)=I$

**What it tests:** Write the definition of $G$ in two ways.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** $G(I-EF)=I$ and $(I-EF)G=I$. Multiply out both. This gives the two facts $GEF=G-I$ and $EFG=G-I$. All statements are answered with them.

**2. What do the words tell me?**

- inverse → works from the left and from the right

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Two facts from the definition. Then multiply out.**

**4. Which concept, and why?**

- order matters: Matrices may not be exchanged. Factor out only from the correct side.

📖 **Not clear yet? Read:** [Lesson 5: Fast hands](./00-learn.md#5-fast-hands)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Two facts from the definition. Then multiply out.**

**Step 1.** Facts:

$$\underbrace{EFG=G-I}_{\text{from the right}},\qquad\underbrace{GEF=G-I}_{\text{from the left}}$$

(C) yes.

**Step 2.** (A)

$$(I-FE)FGE=F\underbrace{(I-EF)G}_{\text{I}}E=FE$$

Take determinants: yes.

**Step 3.** (B)

$$(I-FE)(I+FGE)=I-FE+\underbrace{FE}_{\text{from (A)}}=I:\ \text{yes}$$

**Step 4.** (D) gives $I-FE-FE=I-2FE$: not $I$ in general: no.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** Numbers instead of matrices: $e=2,f=3,g=-\frac15$: $(1-6)(1-\frac65)=1$ ✓ for (B).

**🩺 Postmortem**

- **Where students slip:** Exchanging $EF$ with $FE$.
- **Remember:** Test a matrix rule first with numbers: what fails there, is wrong.

</details>

---

<a id="ja6"></a>
### JA6 · A frightening determinant that is zero

`JEE Advanced 2022 · Paper 1` · one or more correct · ★★★

![JA6 A frightening determinant that is zero](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$f(\theta)=\frac12\begin{vmatrix}1&\sin\theta&1\cr -\sin\theta&1&\sin\theta\cr -1&-\sin\theta&1\end{vmatrix}+\begin{vmatrix}\sin\pi&\cos(\theta+\frac\pi4)&\tan(\theta-\frac\pi4)\cr \sin(\theta-\frac\pi4)&-\cos\frac\pi2&\log_e\frac4\pi\cr \cot(\theta+\frac\pi4)&\log_e\frac\pi4&\tan\pi\end{vmatrix}$ and $g(\theta)=\sqrt{f(\theta)-1}+\sqrt{f(\frac\pi2-\theta)-1}$ for $\theta\in[0,\frac\pi2]$. $p$ is a quadratic polynomial whose roots are the maximum and the minimum of $g$, and $p(2)=2-\sqrt2$. Which are true?

- **(A)** $p\big(\frac{3+\sqrt2}4\big)\lt0$
- **(B)** $p\big(\frac{1+3\sqrt2}4\big)\gt0$
- **(C)** $p\big(\frac{5\sqrt2-1}4\big)\gt0$
- **(D)** $p\big(\frac{5-\sqrt2}4\big)\lt0$

**What it tests:** The second determinant is only there to scare you.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Its diagonal is zero. Compare the places across the diagonal: each is minus the other. So it is skew symmetric of size $3$: determinant $0$. The first one is short.

**2. What do the words tell me?**

- diagonal $0$ and mirror places opposite → skew symmetric: determinant $0$
- roots known → $p(x)=k(x-r_1)(x-r_2)$

**3. What do I want, and what is equal to what?**

- I want: Check four signs.
- **My strategy:** **$f=1+\sin^2\theta$, then the range of $g$, then signs.**

**4. Which concept, and why?**

- odd skew symmetric: $\lvert A\rvert=\lvert A^T\rvert=\lvert-A\rvert=-\lvert A\rvert$, so $0$.
- mirror angles: $\cos(\theta+\frac\pi4)=-\sin(\theta-\frac\pi4)$, $\cot(\theta+\frac\pi4)=-\tan(\theta-\frac\pi4)$

📖 **Not clear yet? Read:** [Lesson 4: The number you can see](./00-learn.md#4-the-number-you-can-see) · [Lesson 13: Determinants in motion](./00-learn.md#13-determinants-in-motion)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **$f=1+\sin^2\theta$, then the range of $g$, then signs.**

**Step 1.** First: $C_1+C_3$ or direct: $2(1+\sin^2\theta)$, half of it: $f=1+\sin^2\theta$.

**Step 2.** $g$:

$$\sqrt{\sin^2\theta}+\sqrt{\cos^2\theta}=\sin\theta+\cos\theta\ \Rightarrow\ \underbrace{1\le g\le\sqrt2}_{\text{ends and 45 degrees}}$$

**Step 3.** $p(x)=k(x-1)(x-\sqrt2)$ and $p(2)=k(2-\sqrt2)$: $k=1$. So $p\lt0$ only between $1$ and $1.414$.

**Step 4.** (A) $1.10$: negative, yes. (B) $1.31$: negative, no. (C) $1.52$: positive, yes. (D) $0.90$: positive, no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $\theta=0$: first determinant $\begin{vmatrix}1&0&1\cr 0&1&0\cr -1&0&1\end{vmatrix}=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to expand the second determinant.
- **Remember:** Strange elements: look for symmetry before you calculate.

</details>

---

<a id="ja7"></a>
### JA7 · A polynomial of a matrix

`JEE Advanced 2022 · Paper 2` · numerical value · ★★☆

![JA7 A polynomial of a matrix](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$\beta$ is real and $A=\begin{pmatrix}\beta&0&1\cr 2&1&-2\cr 3&1&-2\end{pmatrix}$. If $A^7-(\beta-1)A^6-\beta A^5$ is singular, find $9\beta$.

**What it tests:** Factor it like numbers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** $t^2-(\beta-1)t-\beta=(t+1)(t-\beta)$. The same works for $A$, because $A$ and $I$ can be exchanged. A product is singular if one factor is.

**2. What do the words tell me?**

- singular → determinant $0$
- product singular → one factor has determinant $0$

**3. What do I want, and what is equal to what?**

- I want: $9\beta$.
- **My strategy:** **$A^5(A+I)(A-\beta I)$: three small determinants.**

**4. Which concept, and why?**

- product of determinants: $\lvert XY\rvert=\lvert X\rvert\lvert Y\rvert$

📖 **Not clear yet? Read:** [Lesson 5: Fast hands](./00-learn.md#5-fast-hands) · [Lesson 11: Zeros tell the factors](./00-learn.md#11-zeros-tell-the-factors)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **$A^5(A+I)(A-\beta I)$: three small determinants.**

**Step 1.** 

$$\lvert A\rvert=\beta\cdot0+1\cdot(2-3)=-1,\qquad\lvert A+I\rvert=\underbrace{(\beta+1)\cdot0}_{\text{first place}}+1\cdot(2-6)=-4$$

Both are never $0$.

**Step 2.** 

$$\lvert A-\beta I\rvert=\begin{vmatrix}0&0&1\cr 2&1-\beta&-2\cr 3&1&-2-\beta\end{vmatrix}=2-3(1-\beta)=3\beta-1$$

**Step 3.** $3\beta-1=0$: $\beta=\frac13$ and $9\beta=3$.

**✅ Answer.** $3$

**🔍 Does it make sense?** The zeros in the first row make every expansion one line ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $A^5$.
- **Remember:** Polynomial of one matrix: factor like numbers.

</details>

---

<a id="ja8"></a>
### JA8 · Three planes, four cases

`JEE Advanced 2023 · Paper 1` · matching list · ★★☆

![JA8 Three planes, four cases](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$x+2y+z=7$, $x+\alpha z=11$, $2x-3y+\beta z=\gamma$ with real $\alpha,\beta,\gamma$. P: $\beta=\frac12(7\alpha-3)$, $\gamma=28$. Q: $\beta=\frac12(7\alpha-3)$, $\gamma\ne28$. R: $\beta\ne\frac12(7\alpha-3)$, $\alpha=1$, $\gamma\ne28$. S: $\beta\ne\frac12(7\alpha-3)$, $\alpha=1$, $\gamma=28$. Match with 1: unique solution, 2: no solution, 3: infinitely many, 4: $x=11,y=-2,z=0$ is a solution, 5: $x=-15,y=4,z=0$ is a solution.

- **(A)** P-3, Q-2, R-1, S-4
- **(B)** P-3, Q-2, R-5, S-4
- **(C)** P-2, Q-1, R-4, S-5
- **(D)** P-2, Q-1, R-1, S-3

**What it tests:** Bring it to one equation for $z$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** $x$ comes from the second line, $y$ from the first. Put both into the third: something times $z$ equals $\gamma-28$. This one line answers all four cases.

**2. What do the words tell me?**

- $\beta=\frac12(7\alpha-3)$ → the factor of $z$ is zero

**3. What do I want, and what is equal to what?**

- I want: The right matching.
- **My strategy:** **Eliminate $x$ and $y$. Read four cases.**

**4. Which concept, and why?**

- one line decides: $kz=m$: $k\ne0$ one, $k=0=m$ infinitely many, $k=0\ne m$ none.

📖 **Not clear yet? Read:** [Lesson 10: Letters in the equations](./00-learn.md#10-letters-in-the-equations) · [Lesson 9: Equations: one, none, many](./00-learn.md#9-equations-one-none-many)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Eliminate $x$ and $y$. Read four cases.**

**Step 1.** $x=11-\alpha z$ and $y=\frac{-4+(\alpha-1)z}2$. Third line:

$$\Big(\beta-\underbrace{\tfrac{7\alpha-3}2}_{\text{the given number}}\Big)z=\gamma-28$$

**Step 2.** P: $0=0$, infinitely many: 3. Q: $0\ne0$, none: 2.

**Step 3.** R: exactly one, $z\ne0$: 1. S: $z=0$, $x=11$, $y=-2$: 4.

**✅ Answer.** (A)

**🔍 Does it make sense?** $2\cdot11-3\cdot(-2)=28$ ✓.

**🩺 Postmortem**

- **Where students slip:** R could look like 4 or 5: but there $z\ne0$.
- **Remember:** Parameters: eliminate until one line is left.

</details>

---

<a id="ja9"></a>
### JA9 · Primes and one zero

`JEE Advanced 2023 · Paper 2` · numerical value · ★★★

![JA9 Primes and one zero](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

Find the number of invertible matrices of the form $\begin{pmatrix}a&3&b\cr c&2&d\cr 0&5&0\end{pmatrix}$ with $a,b,c,d\in\{0,3,5,7,11,13,17,19\}$.

**What it tests:** Expand along the last row.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Only the $5$ stays: the determinant is $-5(ad-bc)$. Count the bad ones with $ad=bc$. For primes equal products need equal factors.

**2. What do the words tell me?**

- invertible → $ad\ne bc$
- primes → $ad=bc$ only with the same two numbers

**3. What do I want, and what is equal to what?**

- I want: Number of matrices.
- **My strategy:** **All minus those with $ad=bc$. Two cases: product zero, product not zero.**

**4. Which concept, and why?**

- count the opposite: all $8^4$, minus the singular ones.

📖 **Not clear yet? Read:** [Lesson 2: The finger that crosses out](./00-learn.md#2-the-finger-that-crosses-out) · [Lesson 1: One number for a table](./00-learn.md#1-one-number-for-a-table)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **All minus those with $ad=bc$. Two cases: product zero, product not zero.**

**Step 1.** Product $0$: pairs with a zero $64-49=15$.

$$\underbrace{15}_{\text{(a, d)}}\cdot\underbrace{15}_{\text{(b, c)}}=225$$

**Step 2.** Product not $0$:

$$\underbrace{7\cdot1}_{\text{a = d: then b = c = a}}+\underbrace{42\cdot2}_{\text{a and d different}}=91$$

**Step 3.** $4096-225-91=3780$

**✅ Answer.** $3780$

**🔍 Does it make sense?** $49$ pairs $(a,d)$ without zero: $7+42$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting that $(b,c)$ can be $(a,d)$ or $(d,a)$.
- **Remember:** Primes in a counting question: products are unique.

</details>

---

<a id="ja10"></a>
### JA10 · Zeros and ones

`JEE Advanced 2024 · Paper 1` · numerical value · ★★☆

![JA10 Zeros and ones](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

Find the number of matrices $A=\begin{pmatrix}0&1&c\cr 1&a&d\cr 1&b&e\end{pmatrix}$ with $a,b,c,d,e\in\{0,1\}$ and $\lvert A\rvert\in\{-1,1\}$.

**What it tests:** First a short formula.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Subtract the second row from the third. The determinant is a sum of simple differences. Then two cases for $c$.

**2. What do the words tell me?**

- $\lvert A\rvert=\pm1$ → a difference of zeros and ones

**3. What do I want, and what is equal to what?**

- I want: Number of matrices.
- **My strategy:** **$\lvert A\rvert=(d-e)+c(b-a)$. Cases $c=0$ and $c=1$.**

**4. Which concept, and why?**

- row steps: Adding a multiple of one row to another changes nothing.

📖 **Not clear yet? Read:** [Lesson 2: The finger that crosses out](./00-learn.md#2-the-finger-that-crosses-out) · [Lesson 3: What may you do with the rows?](./00-learn.md#3-what-may-you-do-with-the-rows)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$\lvert A\rvert=(d-e)+c(b-a)$. Cases $c=0$ and $c=1$.**

**Step 1.** $R_3-R_2$:

$$\begin{vmatrix}0&1&c\cr 1&a&d\cr 0&b-a&e-d\end{vmatrix}=-1\cdot\big((e-d)-c(b-a)\big)=(d-e)+c(b-a)$$

**Step 2.** $c=0$: $d\ne e$: $2$ ways, $a,b$ free: $2\cdot4=8$.

**Step 3.** $c=1$: $(b+d)-(a+e)=\pm1$:

$$2\cdot(\underbrace{1\cdot2}_{\text{2 against 1}}+\underbrace{2\cdot1}_{\text{1 against 0}})=8$$

**Step 4.** $8+8=16$

**✅ Answer.** $16$

**🔍 Does it make sense?** Half of all $32$ ✓.

**🩺 Postmortem**

- **Where students slip:** Sums: $0$ in one way, $1$ in two ways, $2$ in one way. Students take all as one.
- **Remember:** Differences of zeros and ones: count sums.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2018 to 2024. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The questions of 2018 and 2019 are retold from their well-known versions. The papers of 2021 to 2024 were printed without answers, so these answers are our own work.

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
