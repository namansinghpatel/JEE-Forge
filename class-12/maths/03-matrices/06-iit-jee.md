# Matrices — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Ninety-nine times · [JM2](#jm2) Trace four, determinant three · [JM3](#jm3) Pull out the power · [JM4](#jm4) Hundred, then again hundred · [JM5](#jm5) Five as a sum of squares · [JM6](#jm6) What does A do to the axes? · [JM7](#jm7) A matrix that is its own square · [JM8](#jm8) Turn, power, turn back · [JM9](#jm9) Three kinds of matrices · [JM10](#jm10) Down with the powers

**🟥 JEE Advanced** — [JA1](#ja1) Adjoint of the adjoint · [JA2](#ja2) Trace of the cube · [JA3](#ja3) Two thousand and twenty-two · [JA4](#ja4) Built by a rule · [JA5](#ja5) Sums that are zero · [JA6](#ja6) Integers at right angles · [JA7](#ja7) Q becomes diagonal · [JA8](#ja8) Which one comes from I? · [JA9](#ja9) Power and sum of powers · [JA10](#ja10) Matrices move the upper half plane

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
| power $50$, $99$, $2022$ | $A=I+N$ with $N^2=O$: $I+nN$ |
| trace $t$, determinant $d$ | $A^2-tA+dI=O$ |
| $A^2=A$ | $(I+A)^n=I+(2^n-1)A$ |
| trace of $A^TA$ | sum of all squares |
| $PAP^T$ with $P^TP=I$ | powers go to the middle |
| nonzero $X$ with $MX=kX$ | $\det(M-kI)=0$ |
| row sums all zero | determinant $0$ |
| from $I$ by row steps | determinant not $0$ |

Before you multiply: **trace, determinant, $A-I$**. These three tell you nearly always which short way is open.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Ninety-nine times

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★★★

![JM1 Ninety-nine times](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}1&0&0\cr 3&1&0\cr 9&3&1\end{pmatrix}$ and $B=A^{99}-I$ with elements $b_{ij}$. The value of $\frac{b_{31}-b_{21}}{b_{32}}$ is

- **(A)** $99$
- **(B)** $199$
- **(C)** $149$
- **(D)** $159$

**What it tests:** Ones on the diagonal, zeros above.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Take $I$ off. What is left, $N$, is thin: $N^2$ has a single number, and $N^3=O$. So the binomial formula stops after three terms.

**2. What do the words tell me?**

- high power → write $A=I+N$ and see how fast $N$ dies

**3. What do I want, and what is equal to what?**

- I want: One fraction of three elements.
- **My strategy:** **$A^{99}=I+99N+\binom{99}2N^2$. Read three places.**

**4. Which concept, and why?**

- binomial formula: It works for matrices when they commute. $I$ commutes with everything.
- nilpotent part: If $A=I+N$ and $N^2=O$, then $A^n=I+nN$. All other terms of the binomial formula vanish.

📖 **Not clear yet? Read:** [Lesson 11: To the power fifty](./00-learn.md#11-to-the-power-fifty)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **$A^{99}=I+99N+\binom{99}2N^2$. Read three places.**

**Step 1.** $N$ has $3,3$ below the diagonal and $9$ in the corner. $N^2$ has only $3\cdot3=9$ in the corner.

**Step 2.** Read:

$$b_{21}=b_{32}=99\cdot3=297,\qquad b_{31}=\underbrace{99\cdot9}_{\text{from N}}+\underbrace{4851\cdot9}_{\text{from N squared}}$$

**Step 3.** Fraction:

$$\frac{9\cdot4950}{297}-1=150-1=149$$

**✅ Answer.** (C) $149$

**🔍 Does it make sense?** For $A^2$: $b_{31}=18+9=27$, and direct multiplication gives $9+9+9=27$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $\binom{99}2N^2$: the answer would be $2$.
- **Remember:** Triangular with ones: $I+N$.

</details>

---

<a id="jm2"></a>
### JM2 · Trace four, determinant three

`JEE Main 2026 · 4 April, Shift 1` · single correct · ★★☆

![JM2 Trace four, determinant three](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of matrices $A=\begin{pmatrix}a&b\cr c&d\end{pmatrix}$ with $a,b,c,d\in\{0,1,2,3,4\}$ and $A^2-4A+3I=O$. The number of matrices in $S$ whose diagonal sum is $4$ is

- **(A)** $20$
- **(B)** $17$
- **(C)** $21$
- **(D)** $19$

**What it tests:** Compare with the equation that every matrix obeys.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Every $2\times2$ matrix satisfies its own equation with trace and determinant. With trace $4$ the given equation says simply: determinant $3$. Now count.

**2. What do the words tell me?**

- $A^2-4A+3I=O$ and trace $4$ → $ad-bc=3$

**3. What do I want, and what is equal to what?**

- I want: Number of matrices.
- **My strategy:** **$a+d=4$ and $ad-bc=3$. Go through the pairs $(a,d)$.**

**4. Which concept, and why?**

- own equation: A $2\times2$ matrix obeys $A^2-(\text{trace})A+(\det)I=O$.

📖 **Not clear yet? Read:** [Lesson 9: A matrix obeys its own equation](./00-learn.md#9-a-matrix-obeys-its-own-equation) · [Lesson 13: Counting and proving](./00-learn.md#13-counting-and-proving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$a+d=4$ and $ad-bc=3$. Go through the pairs $(a,d)$.**

**Step 1.** $(1,3)$ and $(3,1)$: $ad=3$, so

$$bc=0:\ \underbrace{5+5-1}_{\text{b = 0 or c = 0}}=9\ \text{each}$$

**Step 2.** $(2,2)$: $bc=1$: only $b=c=1$. $(0,4)$: $bc=-3$, impossible.

**Step 3.** $9+9+1=19$

**✅ Answer.** (D) $19$

**🔍 Does it make sense?** $\begin{pmatrix}2&1\cr 1&2\end{pmatrix}$: square $\begin{pmatrix}5&4\cr 4&5\end{pmatrix}=4A-3I$ ✓.

**🩺 Postmortem**

- **Where students slip:** Counting $b=c=0$ twice: $20$ is option (A).
- **Remember:** Quadratic equation of a $2\times2$ matrix: think trace and determinant.

</details>

---

<a id="jm3"></a>
### JM3 · Pull out the power

`JEE Main 2026 · 22 January, Shift 1` · single correct · ★☆☆

![JM3 Pull out the power](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}2&3\cr 3&5\end{pmatrix}$. The determinant of $A^{2025}-3A^{2024}+A^{2023}$ is

- **(A)** $12$
- **(B)** $24$
- **(C)** $28$
- **(D)** $16$

**What it tests:** Nobody calculates $A^{2025}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Pull out $A^{2023}$. A small bracket remains. Its own equation makes the bracket a simple multiple of $A$.

**2. What do the words tell me?**

- three neighbouring powers → pull out the lowest one

**3. What do I want, and what is equal to what?**

- I want: The determinant.
- **My strategy:** **Factor, then use $A^2=7A-I$.**

**4. Which concept, and why?**

- own equation: A $2\times2$ matrix obeys $A^2-(\text{trace})A+(\det)I=O$.
- determinant rules: $\lvert AB\rvert=\lvert A\rvert\lvert B\rvert$ and $\lvert kA\rvert=k^n\lvert A\rvert$ for size $n$.

📖 **Not clear yet? Read:** [Lesson 9: A matrix obeys its own equation](./00-learn.md#9-a-matrix-obeys-its-own-equation)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Factor, then use $A^2=7A-I$.**

**Step 1.** Trace $7$, determinant $1$:

$$A^2-3A+I=\underbrace{(7A-I)}_{\text{A squared}}-3A+I=4A$$

**Step 2.** Determinant:

$$\underbrace{1^{2023}}_{\text{det of the power}}\cdot\underbrace{4^2\cdot1}_{\text{det of 4A}}=16$$

**✅ Answer.** (D) $16$

**🔍 Does it make sense?** $4A=\begin{pmatrix}8&12\cr 12&20\end{pmatrix}$: $160-144=16$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $\lvert4A\rvert=4\lvert A\rvert$: the $4$ comes out once per row.
- **Remember:** $\lvert kA\rvert=k^n\lvert A\rvert$.

</details>

---

<a id="jm4"></a>
### JM4 · Hundred, then again hundred

`JEE Main 2026 · 28 January, Shift 2` · numerical value · ★★☆

![JM4 Hundred, then again hundred](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}3&-4\cr 1&-1\end{pmatrix}$ and $B$ is a matrix with $A^{100}=100B+I$. Find the sum of all elements of $B^{100}$.

**What it tests:** Take off $I$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** $A-I$ has trace $0$ and determinant $0$, so its square is zero. Then $A^{100}$ is easy, and $B$ is exactly this part.

**2. What do the words tell me?**

- $100B+I$ → looks like $I+100N$

**3. What do I want, and what is equal to what?**

- I want: Sum of the elements.
- **My strategy:** **$A=I+N$, $N^2=O$. So $B=N$.**

**4. Which concept, and why?**

- nilpotent part: If $A=I+N$ and $N^2=O$, then $A^n=I+nN$. All other terms of the binomial formula vanish.

📖 **Not clear yet? Read:** [Lesson 10: Matrices with character](./00-learn.md#10-matrices-with-character) · [Lesson 11: To the power fifty](./00-learn.md#11-to-the-power-fifty)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$A=I+N$, $N^2=O$. So $B=N$.**

**Step 1.** Part:

$$N=\begin{pmatrix}2&-4\cr 1&-2\end{pmatrix},\quad N^2=\begin{pmatrix}\underbrace{4-4}_{\text{row 1, col 1}}&-8+8\cr 2-2&-4+4\end{pmatrix}=O$$

**Step 2.** $A^{100}=I+100N$, so $B=N$ and $B^{100}=O$. The sum is $0$.

**✅ Answer.** $0$

**🔍 Does it make sense?** $B^2$ is already zero, so $B^{100}$ is too ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $A^2,A^3,\ldots$ and guessing.
- **Remember:** Trace $0$ and determinant $0$: the square is zero.

</details>

---

<a id="jm5"></a>
### JM5 · Five as a sum of squares

`JEE Main 2026 · 24 January, Shift 1` · numerical value · ★★☆

![JM5 Five as a sum of squares](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

Find the number of $3\times2$ matrices $A$ with elements from $\{-2,-1,0,1,2\}$ such that the diagonal sum of $A^TA$ is $5$.

**What it tests:** What does the trace of $A^TA$ mean?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Every diagonal element of $A^TA$ is a column times itself. So the trace is the sum of the squares of all six elements. Now it is a counting question.

**2. What do the words tell me?**

- trace of $A^TA$ → sum of the squares of all elements

**3. What do I want, and what is equal to what?**

- I want: Number of matrices.
- **My strategy:** **Write $5$ with six squares from $0,1,4$.**

**4. Which concept, and why?**

- transpose times itself: $(A^TA)_{jj}=$ sum of squares of column $j$.

📖 **Not clear yet? Read:** [Lesson 5: Turn over](./00-learn.md#5-turn-over) · [Lesson 13: Counting and proving](./00-learn.md#13-counting-and-proving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Write $5$ with six squares from $0,1,4$.**

**Step 1.** $5=4+1$:

$$\underbrace{6\cdot5}_{\text{places}}\cdot\underbrace{2\cdot2}_{\text{signs}}=120$$

**Step 2.** $5=1+1+1+1+1$:

$$\underbrace{6}_{\text{place of the zero}}\cdot\underbrace{2^5}_{\text{signs}}=192$$

**Step 3.** $120+192=312$

**✅ Answer.** $312$

**🔍 Does it make sense?** Other ways to write $5$ with $0,1,4$ do not exist ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the signs.
- **Remember:** Trace of $A^TA$: all squares added.

</details>

---

<a id="jm6"></a>
### JM6 · What does A do to the axes?

`JEE Main 2025 · 23 January, Shift 2` · single correct · ★★☆

![JM6 What does A do to the axes?](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$A=[a_{ij}]$ is a $3\times3$ matrix with $A\begin{pmatrix}0\cr 1\cr 0\end{pmatrix}=\begin{pmatrix}0\cr 0\cr 1\end{pmatrix}$, $A\begin{pmatrix}4\cr 1\cr 3\end{pmatrix}=\begin{pmatrix}0\cr 1\cr 0\end{pmatrix}$, $A\begin{pmatrix}2\cr 1\cr 2\end{pmatrix}=\begin{pmatrix}1\cr 0\cr 0\end{pmatrix}$. Then $a_{23}$ is

- **(A)** $2$
- **(B)** $-1$
- **(C)** $1$
- **(D)** $0$

**What it tests:** You need only the second row.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The product with $\begin{pmatrix}0\cr 1\cr 0\end{pmatrix}$ shows the second column. The number $a_{23}$ stands in row $2$, so read only the second line of each equation.

**2. What do the words tell me?**

- $A\begin{pmatrix}0\cr 1\cr 0\end{pmatrix}$ → second column of $A$

**3. What do I want, and what is equal to what?**

- I want: One element.
- **My strategy:** **Three equations for the second row.**

**4. Which concept, and why?**

- columns: $A$ times a column mixes the columns of $A$: $A\begin{pmatrix}x\cr y\cr z\end{pmatrix}=x\thinspace C_1+y\thinspace C_2+z\thinspace C_3$.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#1-a-table-with-an-address) · [Lesson 2: Row meets column](./00-learn.md#2-row-meets-column)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Three equations for the second row.**

**Step 1.** Second lines:

$$a_{22}=0,\qquad \underbrace{4a_{21}+3a_{23}=1}_{\text{second equation}},\qquad \underbrace{2a_{21}+2a_{23}=0}_{\text{third equation}}$$

**Step 2.** $a_{21}=-a_{23}$, so $-4a_{23}+3a_{23}=1$ and $a_{23}=-1$.

**✅ Answer.** (B) $-1$

**🔍 Does it make sense?** $a_{21}=1$: $4-3=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating all nine elements: three times the work.
- **Remember:** One element asked: use only its row.

</details>

---

<a id="jm7"></a>
### JM7 · A matrix that is its own square

`JEE Main 2025 · 2 April, Shift 1` · single correct · ★★☆

![JM7 A matrix that is its own square](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}\alpha&-1\cr 6&\beta\end{pmatrix}$, $\alpha\gt0$, with $\det A=0$ and $\alpha+\beta=1$. Then $(I+A)^8$ is

- **(A)** $\begin{pmatrix}257&-64\cr 514&-127\end{pmatrix}$
- **(B)** $\begin{pmatrix}766&-255\cr 1530&-509\end{pmatrix}$
- **(C)** $\begin{pmatrix}1025&-511\cr 2024&-1024\end{pmatrix}$
- **(D)** $\begin{pmatrix}4&-1\cr 6&-1\end{pmatrix}$

**What it tests:** Trace $1$, determinant $0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The own equation says $A^2-A=O$, so $A^2=A$. Then all powers of $A$ are $A$. The binomial formula becomes a sum of binomial coefficients.

**2. What do the words tell me?**

- trace $1$, determinant $0$ → $A^2=A$

**3. What do I want, and what is equal to what?**

- I want: The matrix.
- **My strategy:** **$(I+A)^8=I+(2^8-1)A$.**

**4. Which concept, and why?**

- own equation: A $2\times2$ matrix obeys $A^2-(\text{trace})A+(\det)I=O$.
- sum of binomial coefficients: $\binom81+\ldots+\binom88=2^8-1$

📖 **Not clear yet? Read:** [Lesson 10: Matrices with character](./00-learn.md#10-matrices-with-character) · [Lesson 11: To the power fifty](./00-learn.md#11-to-the-power-fifty)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **$(I+A)^8=I+(2^8-1)A$.**

**Step 1.** Numbers: $\alpha\beta=-6$, sum $1$: $\alpha=3$, $\beta=-2$.

**Step 2.** Power:

$$I+\underbrace{\Big(\tbinom81+\ldots+\tbinom88\Big)}_{\text{255}}A=I+255\begin{pmatrix}3&-1\cr 6&-2\end{pmatrix}=\begin{pmatrix}766&-255\cr 1530&-509\end{pmatrix}$$

**✅ Answer.** (B) $\begin{pmatrix}766&-255\cr 1530&-509\end{pmatrix}$

**🔍 Does it make sense?** Trace $766-509=257=1+2^8$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $256A$ and forgetting that $\binom80$ belongs to $I$.
- **Remember:** $A^2=A$: $(I+A)^n=I+(2^n-1)A$.

</details>

---

<a id="jm8"></a>
### JM8 · Turn, power, turn back

`JEE Main 2025 · 28 January, Shift 2` · single correct · ★★☆

![JM8 Turn, power, turn back](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$A=\begin{pmatrix}\frac1{\sqrt2}&-2\cr 0&1\end{pmatrix}$, $P=\begin{pmatrix}\cos\theta&-\sin\theta\cr \sin\theta&\cos\theta\end{pmatrix}$, $\theta\gt0$. $B=PAP^T$ and $C=P^TB^{10}P$. The diagonal sum of $C$ is $\frac mn$ with $\gcd(m,n)=1$. Then $m+n$ is

- **(A)** $127$
- **(B)** $2049$
- **(C)** $258$
- **(D)** $65$

**What it tests:** $P^TP=I$ stands ten times inside.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Write $B\cdot B=PAP^TPAP^T$. In the middle $P^TP$ is $I$. So $B^{10}=PA^{10}P^T$, and $C$ is $A^{10}$. The angle never matters.

**2. What do the words tell me?**

- $PAP^T$ with a rotation $P$ → powers go to the middle

**3. What do I want, and what is equal to what?**

- I want: $m+n$.
- **My strategy:** **$C=A^{10}$. Triangular: powers on the diagonal.**

**4. Which concept, and why?**

- orthogonal: $QQ^T=I$: rows of length one, at right angles to each other. The same for the columns.
- triangular: The diagonal of a power is the power of the diagonal.

📖 **Not clear yet? Read:** [Lesson 5: Turn over](./00-learn.md#5-turn-over) · [Lesson 11: To the power fifty](./00-learn.md#11-to-the-power-fifty) · [Lesson 12: Matrices move pictures](./00-learn.md#12-matrices-move-pictures)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$C=A^{10}$. Triangular: powers on the diagonal.**

**Step 1.** Middle:

$$B^{10}=PA\underbrace{P^TP}_{\text{I}}A\cdots AP^T=PA^{10}P^T\ \Rightarrow\ C=A^{10}$$

**Step 2.** Diagonal:

$$\underbrace{\Big(\tfrac1{\sqrt2}\Big)^{10}}_{\text{1/32}}+1^{10}=\frac{33}{32}\ \Rightarrow\ 65$$

**✅ Answer.** (D) $65$

**🔍 Does it make sense?** The element $-2$ changes only the corner, not the diagonal ✓.

**🩺 Postmortem**

- **Where students slip:** Trying to find $\theta$.
- **Remember:** $P\ldots P^T$: look for $P^TP$ inside.

</details>

---

<a id="jm9"></a>
### JM9 · Three kinds of matrices

`JEE Main 2025 · 28 January, Shift 1` · numerical value · ★★★

![JM9 Three kinds of matrices](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$S=\{-3,-2,-1,1,2\}$. Consider $3\times3$ matrices with all elements in $S$. $S_1$: symmetric. $S_2$: skew symmetric. $S_3$: diagonal sum $0$. If $n(S_1\cup S_2\cup S_3)=125\alpha$, find $\alpha$.

**What it tests:** One of the three sets is empty.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Look at $S$: the zero is missing. A skew symmetric matrix needs zeros on the diagonal. So $S_2$ is empty. The rest is "or": plus, plus, minus both.

**2. What do the words tell me?**

- symmetric → $6$ free places
- union → add, subtract what is counted twice

**3. What do I want, and what is equal to what?**

- I want: $\alpha$.
- **My strategy:** **Count $S_1$, $S_3$ and both together.**

**4. Which concept, and why?**

- free places: symmetric $3\times3$: three on the diagonal, three beside it.

📖 **Not clear yet? Read:** [Lesson 6: Mirror part and turning part](./00-learn.md#6-mirror-part-and-turning-part) · [Lesson 13: Counting and proving](./00-learn.md#13-counting-and-proving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Count $S_1$, $S_3$ and both together.**

**Step 1.** Diagonal with sum $0$: $(1,1,-2)$: $3$ orders, $(-1,-1,2)$: $3$, $(1,2,-3)$: $6$. Together $12$.

**Step 2.** Union:

$$\underbrace{5^6}_{\text{symmetric}}+\underbrace{12\cdot5^6}_{\text{sum 0}}-\underbrace{12\cdot5^3}_{\text{both}}$$

**Step 3.** Divide by $125$: $125+1500-12=1613$

**✅ Answer.** $1613$

**🔍 Does it make sense?** Both: the diagonal is fixed in $12$ ways and three places are free ✓.

**🩺 Postmortem**

- **Where students slip:** Not seeing that $0\notin S$.
- **Remember:** Read the set first. A missing $0$ is a hint.

</details>

---

<a id="jm10"></a>
### JM10 · Down with the powers

`JEE Main 2025 · 2 April, Shift 2` · single correct · ★★☆

![JM10 Down with the powers](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$A$ is a $3\times3$ real matrix with $A^2(A-2I)-4(A-I)=O$. If $A^5=\alpha A^2+\beta A+\gamma I$, then $\alpha+\beta+\gamma$ is

- **(A)** $76$
- **(B)** $12$
- **(C)** $4$
- **(D)** $20$

**What it tests:** Every $A^3$ can be replaced.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The equation gives $A^3$ with lower powers. Multiply by $A$ and replace again. Two rounds and you are at $A^5$.

**2. What do the words tell me?**

- $A^5$ with $A^2,A,I$ → replace $A^3$ again and again

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **$A^3=2A^2+4A-4I$, multiply twice.**

**4. Which concept, and why?**

- lower the power: an equation for $A^3$ makes every higher power a mix of $A^2,A,I$.

📖 **Not clear yet? Read:** [Lesson 9: A matrix obeys its own equation](./00-learn.md#9-a-matrix-obeys-its-own-equation)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **$A^3=2A^2+4A-4I$, multiply twice.**

**Step 1.** Next:

$$A^4=2\underbrace{(2A^2+4A-4I)}_{\text{A cubed}}+4A^2-4A=8A^2+4A-8I$$

**Step 2.** Next:

$$A^5=8(2A^2+4A-4I)+4A^2-8A=20A^2+24A-32I$$

**Step 3.** $20+24-32=12$

**✅ Answer.** (B) $12$

**🔍 Does it make sense?** The sum has a short way: put the number $1$ for $A$ and $I$ in every line: $2,4,12$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to replace the new $A^3$.
- **Remember:** Known equation: high powers fall down.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Adjoint of the adjoint

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★☆

![JA1 Adjoint of the adjoint](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$M$ is an invertible $3\times3$ real matrix with $M^{-1}=\mathrm{adj}(\mathrm{adj}\thinspace M)$. Which are always true?

- **(A)** $M=I$
- **(B)** $\det M=1$
- **(C)** $M^2=I$
- **(D)** $(\mathrm{adj}\thinspace M)^2=I$

**What it tests:** Translate $\mathrm{adj}(\mathrm{adj}\thinspace M)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** For size $3$ it is $\lvert M\rvert M$. Then the equation contains only $M$ and one number. The determinant of both sides gives this number.

**2. What do the words tell me?**

- $\mathrm{adj}(\mathrm{adj}\thinspace M)$ → $\lvert M\rvert^{n-2}M$ for size $n$
- always true → must hold for every such $M$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **First the determinant, then $M^2$.**

**4. Which concept, and why?**

- adjoint: $\mathrm{adj}\thinspace M=\lvert M\rvert M^{-1}$, and twice: $\lvert M\rvert M$ for size $3$.
- determinant rules: $\lvert AB\rvert=\lvert A\rvert\lvert B\rvert$ and $\lvert kA\rvert=k^n\lvert A\rvert$ for size $n$.

📖 **Not clear yet? Read:** [Lesson 7: Undo](./00-learn.md#7-undo) · [Lesson 10: Matrices with character](./00-learn.md#10-matrices-with-character)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **First the determinant, then $M^2$.**

**Step 1.** Multiply by $M$:

$$I=\underbrace{\lvert M\rvert}_{\text{a number}}\thinspace M^2$$

**Step 2.** Determinants:

$$1=\underbrace{\lvert M\rvert^3}_{\text{3 rows}}\cdot\lvert M\rvert^2\ \Rightarrow\ \lvert M\rvert^5=1\ \Rightarrow\ \lvert M\rvert=1$$

(B) yes.

**Step 3.** So $M^2=I$: (C) yes. $\mathrm{adj}\thinspace M=M^{-1}=M$, its square is $I$: (D) yes.

**Step 4.** (A) no: the diagonal matrix with $1,-1,-1$ also fits.

**✅ Answer.** (B), (C), (D)

**🔍 Does it make sense?** $1,-1,-1$: determinant $1$, square $I$ ✓.

**🩺 Postmortem**

- **Where students slip:** (A): from $M^2=I$ does not follow $M=I$.
- **Remember:** "Always" can be broken with one diagonal matrix.

</details>

---

<a id="ja2"></a>
### JA2 · Trace of the cube

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA2 Trace of the cube](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$A$ is a $2\times2$ matrix with trace $3$, and $A^3$ has trace $-18$. Find $\det A$.

**What it tests:** Use its own equation twice.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** $A^2=3A-dI$ with $d=\det A$. So $A^3$ is a mix of $A$ and $I$. The trace of $I$ is $2$.

**2. What do the words tell me?**

- trace → sum of the diagonal; the trace of a sum is the sum of the traces

**3. What do I want, and what is equal to what?**

- I want: The determinant $d$.
- **My strategy:** **Write $A^3$ with $A$ and $I$. Take the trace.**

**4. Which concept, and why?**

- own equation: A $2\times2$ matrix obeys $A^2-(\text{trace})A+(\det)I=O$.

📖 **Not clear yet? Read:** [Lesson 9: A matrix obeys its own equation](./00-learn.md#9-a-matrix-obeys-its-own-equation)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Write $A^3$ with $A$ and $I$. Take the trace.**

**Step 1.** Cube:

$$A^3=3\underbrace{(3A-dI)}_{\text{A squared}}-dA=(9-d)A-3dI$$

**Step 2.** Trace:

$$(9-d)\cdot3-3d\cdot\underbrace{2}_{\text{trace of I}}=27-9d=-18\ \Rightarrow\ d=5$$

**✅ Answer.** $5$

**🔍 Does it make sense?** With own values $p,q$: $p^3+q^3=(p+q)^3-3pq(p+q)=27-9d$, the same ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $1$ as the trace of $I$.
- **Remember:** Trace and determinant play the roles of sum and product.

</details>

---

<a id="ja3"></a>
### JA3 · Two thousand and twenty-two

`JEE Advanced 2022 · Paper 2` · single correct · ★★☆

![JA3 Two thousand and twenty-two](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$M=\begin{pmatrix}\frac52&\frac32\cr -\frac32&-\frac12\end{pmatrix}$. Which matrix is equal to $M^{2022}$?

- **(A)** $\begin{pmatrix}3034&3033\cr -3033&-3032\end{pmatrix}$
- **(B)** $\begin{pmatrix}3034&-3033\cr 3033&-3032\end{pmatrix}$
- **(C)** $\begin{pmatrix}3033&3032\cr -3032&-3031\end{pmatrix}$
- **(D)** $\begin{pmatrix}3032&3031\cr -3031&-3030\end{pmatrix}$

**What it tests:** Trace $2$, determinant $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The own equation is $M^2-2M+I=O$, that is $(M-I)^2=O$. So $M=I+N$ with $N^2=O$.

**2. What do the words tell me?**

- trace $2$, determinant $1$ → $(M-I)^2=O$

**3. What do I want, and what is equal to what?**

- I want: The matrix.
- **My strategy:** **$I+2022N$.**

**4. Which concept, and why?**

- nilpotent part: If $A=I+N$ and $N^2=O$, then $A^n=I+nN$. All other terms of the binomial formula vanish.
- own equation: A $2\times2$ matrix obeys $A^2-(\text{trace})A+(\det)I=O$.

📖 **Not clear yet? Read:** [Lesson 11: To the power fifty](./00-learn.md#11-to-the-power-fifty)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **$I+2022N$.**

**Step 1.** Part:

$$N=M-I=\tfrac32\begin{pmatrix}1&1\cr -1&-1\end{pmatrix},\quad N^2=O$$

**Step 2.** Power:

$$I+2022\cdot\tfrac32\begin{pmatrix}1&1\cr -1&-1\end{pmatrix}=I+\underbrace{3033}_{\text{2022 times 3/2}}\begin{pmatrix}1&1\cr -1&-1\end{pmatrix}=\begin{pmatrix}3034&3033\cr -3033&-3032\end{pmatrix}$$

**✅ Answer.** (A)

**🔍 Does it make sense?** Trace $3034-3032=2$, as for $M$ ✓.

**🩺 Postmortem**

- **Where students slip:** Adding $1$ in all places. $I$ has ones only on the diagonal.
- **Remember:** Check a power with trace or determinant.

</details>

---

<a id="ja4"></a>
### JA4 · Built by a rule

`JEE Advanced 2023 · Paper 2` · one or more correct · ★★☆

![JA4 Built by a rule](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$M=(a_{ij})$ is a $3\times3$ matrix with $a_{ij}=1$ if $j+1$ is divisible by $i$, otherwise $0$. Which are true?

- **(A)** $M$ is invertible
- **(B)** There is a nonzero column $X$ with $MX=-X$
- **(C)** $MX=0$ has nonzero solutions $X$
- **(D)** $M-2I$ is invertible

**What it tests:** Write it down. Then all four are determinants.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** "There is a nonzero column with $MX=kX$" means: $M-kI$ has determinant $0$. So test $k=0,-1,2$.

**2. What do the words tell me?**

- $MX=-X$ for a nonzero $X$ → $\det(M+I)=0$
- $MX=0$ for a nonzero $X$ → $\det M=0$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Three determinants: $M$, $M+I$, $M-2I$.**

**4. Which concept, and why?**

- zero determinant: exactly then a nonzero column is sent to zero.

📖 **Not clear yet? Read:** [Lesson 1: A table with an address](./00-learn.md#1-a-table-with-an-address) · [Lesson 7: Undo](./00-learn.md#7-undo)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Three determinants: $M$, $M+I$, $M-2I$.**

**Step 1.** Matrix:

$$M=\begin{pmatrix}1&1&1\cr 1&0&1\cr 0&1&0\end{pmatrix},\quad\underbrace{\text{columns }1\text{ and }3\text{ equal}}_{\text{det 0}}$$

**Step 2.** (A) no. (C) yes.

**Step 3.** (B)

$$\det\begin{pmatrix}2&1&1\cr 1&1&1\cr 0&1&1\end{pmatrix}=2\cdot0-1\cdot1+1\cdot1=0:\ \text{yes}$$

**Step 4.** (D)

$$\det\begin{pmatrix}-1&1&1\cr 1&-2&1\cr 0&1&-2\end{pmatrix}=-3+2+1=0:\ \text{not invertible, no}$$

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** For $k=-1$: the column $\begin{pmatrix}0\cr 1\cr -1\end{pmatrix}$ gives $\begin{pmatrix}0\cr -1\cr 1\end{pmatrix}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Reading "$i$ divisible by $j+1$": then the matrix is another one.
- **Remember:** Words about columns $X$: translate into a determinant.

</details>

---

<a id="ja5"></a>
### JA5 · Sums that are zero

`JEE Advanced 2024 · Paper 1` · matching list · ★★★

![JA5 Sums that are zero](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are the roots of $x^2+x-1=0$ and $T=\{1,\alpha,\beta\}$. $R_i$ and $C_j$ are the row and column sums of a $3\times3$ matrix. P: number of matrices with elements in $T$ and all $R_i=C_j=0$. Q: number of symmetric matrices with elements in $T$ and all $C_j=0$. R: $M$ skew symmetric, elements below the diagonal in $T$: number of solutions of $M\begin{pmatrix}x\cr y\cr z\end{pmatrix}=\begin{pmatrix}a_{12}\cr 0\cr -a_{23}\end{pmatrix}$. S: elements in $T$, all $R_i=0$: $\lvert\det M\rvert$. Match with 1: $1$, 2: $12$, 3: infinite, 4: $6$, 5: $0$.

- **(A)** P-4, Q-2, R-5, S-1
- **(B)** P-2, Q-4, R-1, S-5
- **(C)** P-2, Q-4, R-3, S-5
- **(D)** P-1, Q-5, R-3, S-4

**What it tests:** $1+\alpha+\beta=0$ is the key.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The sum of the roots is $-1$. A row has sum zero only if it holds $1,\alpha,\beta$ once each. So the matrices are small number puzzles: every symbol once in each row and column.

**2. What do the words tell me?**

- row sum $0$ → the row is an arrangement of $1,\alpha,\beta$
- skew symmetric, size $3$ → determinant $0$

**3. What do I want, and what is equal to what?**

- I want: The right matching.
- **My strategy:** **Puzzle for P and Q, one look at a column for R, column sums for S.**

**4. Which concept, and why?**

- sum of the roots: $\alpha+\beta=-1$
- odd skew symmetric: its determinant is $0$: a solution is never alone.

📖 **Not clear yet? Read:** [Lesson 6: Mirror part and turning part](./00-learn.md#6-mirror-part-and-turning-part) · [Lesson 13: Counting and proving](./00-learn.md#13-counting-and-proving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Puzzle for P and Q, one look at a column for R, column sums for S.**

**Step 1.** P:

$$\underbrace{3!}_{\text{first row}}\cdot\underbrace{2}_{\text{second row shifted}}\cdot\underbrace{1}_{\text{third row}}=12$$

Match 2.

**Step 2.** Q: the first row fixes the first column. Then one way only: $6$. Match 4.

**Step 3.** R: the right side is the second column of $M$, as $a_{32}=-a_{23}$. So $\begin{pmatrix}0\cr 1\cr 0\end{pmatrix}$ is a solution. $\det M=0$: infinitely many. Match 3.

**Step 4.** S: the three columns add up to zero: determinant $0$. Match 5.

**✅ Answer.** (C)

**🔍 Does it make sense?** R: there is one solution, and adding a null column gives more ✓.

**🩺 Postmortem**

- **Where students slip:** R: from $\det M=0$ alone "no solution" is also possible. You must show one solution.
- **Remember:** Row sums zero: the columns depend on each other.

</details>

---

<a id="ja6"></a>
### JA6 · Integers at right angles

`JEE Advanced 2025 · Paper 1` · single correct · ★★☆

![JA6 Integers at right angles](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$P=\begin{pmatrix}2&0&0\cr 0&2&0\cr 0&0&3\end{pmatrix}$. The number of invertible $3\times3$ matrices $Q$ with integer elements, $Q^{-1}=Q^T$ and $PQ=QP$ is

- **(A)** $32$
- **(B)** $8$
- **(C)** $16$
- **(D)** $24$

**What it tests:** Two conditions, two simple pictures.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Integer and rows of length one: each row has a single $\pm1$. Commuting with $P$: nothing may connect the $2$-block with the $3$.

**2. What do the words tell me?**

- $Q^{-1}=Q^T$, integers → one $\pm1$ in each row and column
- $PQ=QP$ → $q_{ij}(p_i-p_j)=0$

**3. What do I want, and what is equal to what?**

- I want: Number of $Q$.
- **My strategy:** **First the zeros from $PQ=QP$. Then place the $\pm1$.**

**4. Which concept, and why?**

- orthogonal: $QQ^T=I$: rows of length one, at right angles to each other. The same for the columns.

📖 **Not clear yet? Read:** [Lesson 5: Turn over](./00-learn.md#5-turn-over) · [Lesson 10: Matrices with character](./00-learn.md#10-matrices-with-character) · [Lesson 13: Counting and proving](./00-learn.md#13-counting-and-proving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **First the zeros from $PQ=QP$. Then place the $\pm1$.**

**Step 1.** Commute:

$$\underbrace{(2-3)}_{\text{different numbers}}q_{13}=0\ \Rightarrow\ q_{13}=q_{23}=q_{31}=q_{32}=0$$

**Step 2.** Count:

$$\underbrace{2\cdot2^2}_{\text{upper block: order, signs}}\cdot\underbrace{2}_{\text{corner: 1 or -1}}=16$$

**✅ Answer.** (C) $16$

**🔍 Does it make sense?** Without the second condition: $3!\cdot2^3=48$; one third stays ✓. The paper prints C.

**🩺 Postmortem**

- **Where students slip:** Forgetting $q_{33}=-1$: only $8$, option (B).
- **Remember:** Commuting with a diagonal matrix: blocks.

</details>

---

<a id="ja7"></a>
### JA7 · Q becomes diagonal

`JEE Advanced 2025 · Paper 2` · one or more correct · ★★☆

![JA7 Q becomes diagonal](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$P=\begin{pmatrix}2&0\cr 0&3\end{pmatrix}$ and $Q=\begin{pmatrix}x&y\cr z&4\end{pmatrix}$ with nonzero real $x,y,z$. There is a $2\times2$ matrix $R$ with all elements nonzero and $QR=RP$. Which are true?

- **(A)** $\det(Q-2I)=0$
- **(B)** $\det(Q-6I)=12$
- **(C)** $\det(Q-3I)=15$
- **(D)** $yz=2$

**What it tests:** Read $QR=RP$ column by column.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The first column says $Q\thinspace c_1=2c_1$, the second $Q\thinspace c_2=3c_2$. So $Q$ behaves like the numbers $2$ and $3$: trace $5$, determinant $6$, and $\det(Q-kI)=(2-k)(3-k)$.

**2. What do the words tell me?**

- $QR=RP$ with diagonal $P$ → columns of $R$ are stretched by $2$ and $3$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Use trace $5$, determinant $6$.**

**4. Which concept, and why?**

- stretch numbers: If $Qc=kc$ for a nonzero $c$, then $\det(Q-kI)=0$. Their sum is the trace, their product the determinant.

📖 **Not clear yet? Read:** [Lesson 2: Row meets column](./00-learn.md#2-row-meets-column) · [Lesson 9: A matrix obeys its own equation](./00-learn.md#9-a-matrix-obeys-its-own-equation)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Use trace $5$, determinant $6$.**

**Step 1.** $x+4=5$: $x=1$.

$$\underbrace{1\cdot4-yz}_{\text{det}}=6\ \Rightarrow\ yz=-2$$

(D) no.

**Step 2.** (A) $\det(Q-2I)=0$: yes. (C) $\det(Q-3I)=0$, not $15$: no.

**Step 3.** (B)

$$\det(Q-6I)=\underbrace{(2-6)}_{\text{stretch 2}}\underbrace{(3-6)}_{\text{stretch 3}}=12:\ \text{yes}$$

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** $Q-6I=\begin{pmatrix}-5&y\cr z&-2\end{pmatrix}$: $10+2=12$ ✓. The paper prints A, B.

**🩺 Postmortem**

- **Where students slip:** (D): the sign of $yz$.
- **Remember:** A diagonal partner: use only its numbers.

</details>

---

<a id="ja8"></a>
### JA8 · Which one comes from I?

`JEE Advanced 2026 · Paper 1` · single correct · ★☆☆

![JA8 Which one comes from I?](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

Which of these matrices can be obtained from the $3\times3$ identity matrix by elementary row transformations?

- **(A)** $\begin{pmatrix}1&1&1\cr 1&1&1\cr 1&1&1\end{pmatrix}$
- **(B)** $\begin{pmatrix}1&1&1\cr 2&3&4\cr 1&2&1\end{pmatrix}$
- **(C)** $\begin{pmatrix}1&1&1\cr 2&3&4\cr 2&5&8\end{pmatrix}$
- **(D)** $\begin{pmatrix}1&1&1\cr -1&1&2\cr 0&2&3\end{pmatrix}$

**What it tests:** What can never change?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** A row step multiplies the determinant by a nonzero number, or changes its sign, or leaves it. So from $\det I=1$ you never reach $0$. And every invertible matrix can be reached.

**2. What do the words tell me?**

- obtained by row transformations from $I$ → determinant not zero

**3. What do I want, and what is equal to what?**

- I want: The matrix.
- **My strategy:** **Look for the one with a nonzero determinant.**

**4. Which concept, and why?**

- row steps: swap: sign changes. Multiply a row by $k\ne0$: times $k$. Add a row: no change.

📖 **Not clear yet? Read:** [Lesson 8: Step by step to I](./00-learn.md#8-step-by-step-to-i) · [Lesson 7: Undo](./00-learn.md#7-undo)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Look for the one with a nonzero determinant.**

**Step 1.** (A) equal rows: $0$. (C) third row $=3\cdot$ second $-4\cdot$ first: $0$. (D)

$$\underbrace{R_1+R_2}_{\text{(0, 2, 3)}}=R_3:\ 0$$

**Step 2.** (B)

$$1(3-8)-1(2-4)+1(4-3)=-5+2+1=-2\ne0$$

**✅ Answer.** (B)

**🔍 Does it make sense?** (C): $3\cdot(2,3,4)-4\cdot(1,1,1)=(2,5,8)$ ✓. The paper prints B.

**🩺 Postmortem**

- **Where students slip:** Trying to do the row steps for all four.
- **Remember:** Row steps never make a determinant zero.

</details>

---

<a id="ja9"></a>
### JA9 · Power and sum of powers

`JEE Advanced 2026 · Paper 1` · one or more correct · ★★★

![JA9 Power and sum of powers](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$M=\begin{pmatrix}2&-1\cr 1&0\end{pmatrix}$, $M^{26}=\begin{pmatrix}p&q\cr r&s\end{pmatrix}$ and $\sum_{k=1}^{26}M^k=\begin{pmatrix}a&b\cr c&d\end{pmatrix}$. Which are true?

- **(A)** There is an invertible real $N_1$ with $MN_1=N_1\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$
- **(B)** $a=378$
- **(C)** For all integers $m,n$ there are unique integers $x,y$ with $px+qy=m$, $rx+sy=n$
- **(D)** For each $t\gt0$: $(a+t)x+by=1$, $cx+(d+t)y=-1$ has a unique solution

**What it tests:** Again $I+N$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Trace $2$, determinant $1$: $M=I+N$ with $N^2=O$. Then $M^k=I+kN$, and the sum is an arithmetic sum.

**2. What do the words tell me?**

- unique integers $x,y$ for all $m,n$ → determinant $\pm1$
- unique solution → determinant not zero

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Formulas for power and sum. Then determinants.**

**4. Which concept, and why?**

- nilpotent part: If $A=I+N$ and $N^2=O$, then $A^n=I+nN$. All other terms of the binomial formula vanish.
- integer inverse: an integer matrix with determinant $1$ has an integer inverse.

📖 **Not clear yet? Read:** [Lesson 11: To the power fifty](./00-learn.md#11-to-the-power-fifty) · [Lesson 7: Undo](./00-learn.md#7-undo)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Formulas for power and sum. Then determinants.**

**Step 1.** 

$$N=\begin{pmatrix}1&-1\cr 1&-1\end{pmatrix},\quad M^{26}=\begin{pmatrix}27&-26\cr 26&-25\end{pmatrix}$$

**Step 2.** Sum:

$$26I+\underbrace{351}_{\text{1 + 2 + ... + 26}}N=\begin{pmatrix}377&-351\cr 351&-325\end{pmatrix}$$

(B) $a=377$: no.

**Step 3.** (C) $\det M^{26}=1$: yes. (A) $N$ and $\begin{pmatrix}0&1\cr 0&0\end{pmatrix}$ are both nonzero with square zero: they are the same step in other axes: yes.

**Step 4.** (D)

$$(377+t)(t-325)+351^2=\underbrace{(t+26)^2}_{\text{always positive}}\ne0:\ \text{yes}$$

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** The paper prints A, C, D ✓. (A): $N\begin{pmatrix}1\cr 0\end{pmatrix}=\begin{pmatrix}1\cr 1\end{pmatrix}$ and $N\begin{pmatrix}1\cr 1\end{pmatrix}=0$: take these as columns in reverse order.

**🩺 Postmortem**

- **Where students slip:** (B): $378=27\cdot14$ is close. The sum gives $26+351=377$.
- **Remember:** $I+N$ again: power and sum are both easy.

</details>

---

<a id="ja10"></a>
### JA10 · Matrices move the upper half plane

`JEE Advanced 2026 · Paper 2` · one or more correct · ★★★

![JA10 Matrices move the upper half plane](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$S=\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}$, $T=\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$, $ST=\begin{pmatrix}a&b\cr c&d\end{pmatrix}$ and $H=\{x+iy:y\gt0\}$. Which are true?

- **(A)** $\frac{b+ia}{d+ic}=i$
- **(B)** For $\omega=\frac{-1+i\sqrt3}2$: $\frac{a\omega+b}{c\omega+d}=\omega$
- **(C)** If $(ST)^2=(ST)^m$ with integer $m\gt2$, then $m$ is a multiple of $8$
- **(D)** If $z\in H$, then $\frac{az+b}{cz+d}\in H$

**What it tests:** First multiply. Then only complex numbers remain.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $ST=\begin{pmatrix}0&-1\cr 1&1\end{pmatrix}$. The expression $\frac{az+b}{cz+d}$ becomes $\frac{-1}{z+1}$. The powers of $ST$ repeat after some steps: use the own equation.

**2. What do the words tell me?**

- $\frac{az+b}{cz+d}$ → $-\frac1{z+1}$
- $(ST)^2=(ST)^m$ → $m-2$ is a multiple of the period

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Product, then the simple formula.**

**4. Which concept, and why?**

- own equation: A $2\times2$ matrix obeys $A^2-(\text{trace})A+(\det)I=O$.
- cube root of one: $1+\omega+\omega^2=0$, $\omega^3=1$

📖 **Not clear yet? Read:** [Lesson 2: Row meets column](./00-learn.md#2-row-meets-column) · [Lesson 9: A matrix obeys its own equation](./00-learn.md#9-a-matrix-obeys-its-own-equation) · [Lesson 12: Matrices move pictures](./00-learn.md#12-matrices-move-pictures)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Product, then the simple formula.**

**Step 1.** (A) $\frac{b+ia}{d+ic}=\frac{-1}{1+i}\ne i$: no.

**Step 2.** (B)

$$\frac{-1}{\omega+1}=\frac{-1}{\underbrace{-\omega^2}_{\text{from 1 + w + w squared = 0}}}=\frac1{\omega^2}=\omega:\ \text{yes}$$

**Step 3.** (C) $K=ST$ has $K^2=K-I$, so $K^3=-I$ and $K^6=I$: period $6$. $m=14$ works, but is no multiple of $8$: no.

**Step 4.** (D) $z\in H$: $z+1\in H$, one over it goes below, the minus sign goes up again: yes.

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** The paper prints B, D ✓.

**🩺 Postmortem**

- **Where students slip:** (C): testing only $m=8$. The next one is $14$.
- **Remember:** Trace $1$, determinant $1$: period $6$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers of 2020 to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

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
