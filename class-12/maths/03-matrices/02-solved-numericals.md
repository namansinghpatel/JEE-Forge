# Matrices — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $A=[a_{ij}]$: $i$ row, $j$ column. $A^T$ (also $A'$) transpose, $I$ unit matrix, $O$ zero matrix, $\mathrm{tr}$ trace. $\lvert A\rvert=ad-bc$ for $2\times2$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Orders · [B2](#b2) From a rule · [B3](#b3) Equal · [B4](#b4) Combine · [B5](#b5) Two unknown matrices · [B6](#b6) Product · [B7](#b7) Does it go? · [B8](#b8) Put it in · [B9](#b9) Turned · [B10](#b10) Make it symmetric · [B11](#b11) Split · [B12](#b12) Inverse · [B13](#b13) Solve · [B14](#b14) By rows · [B15](#b15) Trace

**🟡 Medium** — [M1](#m1) Turn twelve times · [M2](#m2) Hundred · [M3](#m3) Year power · [M4](#m4) Zero product · [M5](#m5) Like numbers · [M6](#m6) How many? · [M7](#m7) Which kind? · [M8](#m8) Idempotent · [M9](#m9) Own equation · [M10](#m10) Inverse of a product · [M11](#m11) Orthogonal · [M12](#m12) Row, table, column · [M13](#m13) Square is I · [M14](#m14) Two bonds · [M15](#m15) Sum of squares

**🔴 Advanced** — [A1](#a1) Fifty times · [A2](#a2) Find K · [A3](#a3) Signs · [A4](#a4) Skew or not · [A5](#a5) Square zero, square one · [A6](#a6) Sum five · [A7](#a7) Nilpotent · [A8](#a8) Sandwich · [A9](#a9) Friends · [A10](#a10) Sum of powers · [A11](#a11) Round trip · [A12](#a12) Rabbits · [A13](#a13) Three by three · [A14](#a14) Two that copy · [A15](#a15) True?

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Orders

![B1 Orders](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A matrix has $12$ elements. Which orders are possible? How many $2\times2$ matrices can be made with the elements $0$ and $1$?

**Step 1.** Pairs with the product $12$; $2^4$.

**✅ Answer.** $1\times12,2\times6,3\times4$ and the three turned ones; $16$

</details>

---

<a id="b2"></a>
### B2 · From a rule

![B2 From a rule](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write the $2\times2$ matrix with $a_{ij}=\frac{(i+2j)^2}2$.

**Step 1.** $i$ row, $j$ column.

**✅ Answer.** $\begin{pmatrix}\frac92&\frac{25}2\cr 8&18\end{pmatrix}$

</details>

---

<a id="b3"></a>
### B3 · Equal

![B3 Equal](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{pmatrix}x+y&2\cr 5&xy\end{pmatrix}=\begin{pmatrix}6&2\cr 5&8\end{pmatrix}$. Find $x,y$.

**Step 1.** $t^2-6t+8=0$.

**✅ Answer.** $2$ and $4$ (or $4$ and $2$)

</details>

---

<a id="b4"></a>
### B4 · Combine

![B4 Combine](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}2&-1\cr 4&2\end{pmatrix}$, $B=\begin{pmatrix}1&3\cr -2&5\end{pmatrix}$. Find $3A-2B$.

**Step 1.** Element by element.

**✅ Answer.** $\begin{pmatrix}4&-9\cr 16&-4\end{pmatrix}$

</details>

---

<a id="b5"></a>
### B5 · Two unknown matrices

![B5 Two unknown matrices](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $X+Y=\begin{pmatrix}7&0\cr 2&5\end{pmatrix}$, $X-Y=\begin{pmatrix}3&0\cr 0&3\end{pmatrix}$. Find $X$ and $Y$.

**Step 1.** Add, halve.

**✅ Answer.** $X=\begin{pmatrix}5&0\cr 1&4\end{pmatrix}$, $Y=\begin{pmatrix}2&0\cr 1&1\end{pmatrix}$

</details>

---

<a id="b6"></a>
### B6 · Product

![B6 Product](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}1&-2&3\cr -4&2&5\end{pmatrix}$, $B=\begin{pmatrix}2&3\cr 4&5\cr 2&1\end{pmatrix}$. Find $AB$ and $BA$.

**Step 1.** $2\times3$ times $3\times2$, then the other way.

**✅ Answer.** $AB=\begin{pmatrix}0&-4\cr 10&3\end{pmatrix}$; $BA=\begin{pmatrix}-10&2&21\cr -16&2&37\cr -2&-2&11\end{pmatrix}$

</details>

---

<a id="b7"></a>
### B7 · Does it go?

![B7 Does it go?](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$ is $2\times3$, $B$ is $3\times4$. Orders of $AB$, $BA$, $A^TA$, $BB^T$?

**Step 1.** Inner numbers must agree.

**✅ Answer.** $2\times4$; not defined; $3\times3$; $3\times3$

</details>

---

<a id="b8"></a>
### B8 · Put it in

![B8 Put it in](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}3&1\cr -1&2\end{pmatrix}$, $f(x)=x^2-5x+7$. Find $f(A)$.

**Step 1.** $A^2=\begin{pmatrix}8&5\cr -5&3\end{pmatrix}$; $7$ becomes $7I$.

**✅ Answer.** $O$

</details>

---

<a id="b9"></a>
### B9 · Turned

![B9 Turned](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}-1\cr 2\cr 3\end{pmatrix}$, $B=(-2\ \ -1\ \ -4)$. Find $(AB)^T$.

**Step 1.** $AB$ is $3\times3$; or $B^TA^T$.

**✅ Answer.** $\begin{pmatrix}2&-4&-6\cr 1&-2&-3\cr 4&-8&-12\end{pmatrix}$

</details>

---

<a id="b10"></a>
### B10 · Make it symmetric

![B10 Make it symmetric](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{pmatrix}4&x+2\cr 2x-3&x+1\end{pmatrix}$ is symmetric. $x$?

**Step 1.** $x+2=2x-3$.

**✅ Answer.** $5$

</details>

---

<a id="b11"></a>
### B11 · Split

![B11 Split](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $\begin{pmatrix}3&5\cr 1&-1\end{pmatrix}$ as symmetric plus skew.

**Step 1.** $\frac12(A\pm A^T)$.

**✅ Answer.** $\begin{pmatrix}3&3\cr 3&-1\end{pmatrix}+\begin{pmatrix}0&2\cr -2&0\end{pmatrix}$

</details>

---

<a id="b12"></a>
### B12 · Inverse

![B12 Inverse](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Inverse of $\begin{pmatrix}2&5\cr 1&3\end{pmatrix}$?

**Step 1.** $ad-bc=1$.

**✅ Answer.** $\begin{pmatrix}3&-5\cr -1&2\end{pmatrix}$

</details>

---

<a id="b13"></a>
### B13 · Solve

![B13 Solve](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve with a matrix: $5x+2y=4$, $7x+3y=5$.

**Step 1.** $\lvert A\rvert=1$, $A^{-1}=\begin{pmatrix}3&-2\cr -7&5\end{pmatrix}$.

**✅ Answer.** $x=2$, $y=-3$

</details>

---

<a id="b14"></a>
### B14 · By rows

![B14 By rows](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the inverse of $\begin{pmatrix}1&2\cr 2&-1\end{pmatrix}$ with row operations.

**Step 1.** $R_2-2R_1$, $R_2/(-5)$, $R_1-2R_2$.

**✅ Answer.** $\frac15\begin{pmatrix}1&2\cr 2&-1\end{pmatrix}$

</details>

---

<a id="b15"></a>
### B15 · Trace

![B15 Trace](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\mathrm{tr}A=5$, $\mathrm{tr}B=3$. Find $\mathrm{tr}(2A-3B)$.

**Step 1.** Trace of a sum: sum of the traces.

**✅ Answer.** $1$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Turn twelve times

![M1 Turn twelve times](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}\cos\theta&-\sin\theta\cr \sin\theta&\cos\theta\end{pmatrix}$ with $\theta=30^\circ$. Find $A^3$ and $A^{12}$.

> [!TIP]
> 🧭 **Think first.** Angles add.

**Step 1.** $90^\circ$, $360^\circ$.

**✅ Answer.** $\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}$; $I$

> [!WARNING]
> **Trap.** Powers of the single elements.

</details>

---

<a id="m2"></a>
### M2 · Hundred

![M2 Hundred](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$. Find $A^{100}$ and $A+A^2+\ldots+A^{100}$.

> [!TIP]
> 🧭 **Think first.** Pattern.

**Step 1.** $\begin{pmatrix}1&n\cr 0&1\end{pmatrix}$; $\sum n=5050$.

**✅ Answer.** $\begin{pmatrix}1&100\cr 0&1\end{pmatrix}$; $\begin{pmatrix}100&5050\cr 0&100\end{pmatrix}$

> [!WARNING]
> **Trap.** $1^{100}$ everywhere.

</details>

---

<a id="m3"></a>
### M3 · Year power

![M3 Year power](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}0&1\cr -1&0\end{pmatrix}$. Find $A^{2026}$.

> [!TIP]
> 🧭 **Think first.** $A^2=-I$.

**Step 1.** $2026=4\cdot506+2$.

**✅ Answer.** $-I$

> [!WARNING]
> **Trap.** $A$.

</details>

---

<a id="m4"></a>
### M4 · Zero product

![M4 Zero product](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}1&2\cr 2&4\end{pmatrix}$, $B=\begin{pmatrix}2&x\cr -1&3\end{pmatrix}$. For which $x$ is $AB=O$? Is then $BA=O$?

> [!TIP]
> 🧭 **Think first.** Row times column.

**Step 1.** $x+6=0$. $BA=\begin{pmatrix}-10&-20\cr 5&10\end{pmatrix}$.

**✅ Answer.** $-6$; no

> [!WARNING]
> **Trap.** $AB=O$, so $BA=O$.

</details>

---

<a id="m5"></a>
### M5 · Like numbers

![M5 Like numbers](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}1&-1\cr 2&-1\end{pmatrix}$, $B=\begin{pmatrix}a&1\cr b&-1\end{pmatrix}$ and $(A+B)^2=A^2+B^2$. Find $a,b$.

> [!TIP]
> 🧭 **Think first.** $AB+BA=O$.

**Step 1.** $AB=\begin{pmatrix}a-b&2\cr 2a-b&3\end{pmatrix}$, $BA=\begin{pmatrix}a+2&-a-1\cr b-2&-b+1\end{pmatrix}$.

**✅ Answer.** $a=1$, $b=4$

> [!WARNING]
> **Trap.** $2AB=O$.

</details>

---

<a id="m6"></a>
### M6 · How many?

![M6 How many?](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many $3\times3$ matrices (a) symmetric with elements $0$ or $1$, (b) skew with elements $-1,0,1$?

> [!TIP]
> 🧭 **Think first.** Free places.

**Step 1.** $6$ and $3$.

**✅ Answer.** (a) $64$; (b) $27$

> [!WARNING]
> **Trap.** $2^9$.

</details>

---

<a id="m7"></a>
### M7 · Which kind?

![M7 Which kind?](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$, $B$ symmetric, of the same order. Symmetric, skew or neither: $AB+BA$, $AB-BA$, $ABA$, $AB$?

> [!TIP]
> 🧭 **Think first.** Transpose each.

**Step 1.** $(AB)^T=BA$.

**✅ Answer.** symmetric; skew; symmetric; in general neither

> [!WARNING]
> **Trap.** $AB$ symmetric.

</details>

---

<a id="m8"></a>
### M8 · Idempotent

![M8 Idempotent](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A^2=A$. Simplify $(I+A)^3-7A$.

> [!TIP]
> 🧭 **Think first.** $I$ commutes with $A$.

**Step 1.** $I+3A+3A+A$.

**✅ Answer.** $I$

> [!WARNING]
> **Trap.** $(I+A)^3=I+A^3$.

</details>

---

<a id="m9"></a>
### M9 · Own equation

![M9 Own equation](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}1&2&2\cr 2&1&2\cr 2&2&1\end{pmatrix}$. Show $A^2-4A-5I=O$ and find $A^{-1}$.

> [!TIP]
> 🧭 **Think first.** Multiply by $A^{-1}$.

**Step 1.** $A-4I=5A^{-1}$.

**✅ Answer.** $\frac15\begin{pmatrix}-3&2&2\cr 2&-3&2\cr 2&2&-3\end{pmatrix}$

> [!WARNING]
> **Trap.** Nine cofactors.

</details>

---

<a id="m10"></a>
### M10 · Inverse of a product

![M10 Inverse of a product](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}3&2\cr 7&5\end{pmatrix}$, $B=\begin{pmatrix}6&7\cr 8&9\end{pmatrix}$. Find $(AB)^{-1}$.

> [!TIP]
> 🧭 **Think first.** $B^{-1}A^{-1}$.

**Step 1.** $B^{-1}=\frac1{-2}\begin{pmatrix}9&-7\cr -8&6\end{pmatrix}$, $A^{-1}=\begin{pmatrix}5&-2\cr -7&3\end{pmatrix}$.

**✅ Answer.** $\begin{pmatrix}-47&\frac{39}2\cr 41&-17\end{pmatrix}$

> [!WARNING]
> **Trap.** $A^{-1}B^{-1}$.

</details>

---

<a id="m11"></a>
### M11 · Orthogonal

![M11 Orthogonal](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\frac13\begin{pmatrix}1&2&2\cr 2&1&-2\cr x&2&y\end{pmatrix}$ with $AA^T=I$. Find $x,y$.

> [!TIP]
> 🧭 **Think first.** Rows at right angles.

**Step 1.** $x+4+2y=0$, $2x+2-2y=0$.

**✅ Answer.** $x=-2$, $y=-1$

> [!WARNING]
> **Trap.** Only the lengths are used: signs open.

</details>

---

<a id="m12"></a>
### M12 · Row, table, column

![M12 Row, table, column](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $(1\ \ x\ \ 1)\begin{pmatrix}1&3&2\cr 2&5&1\cr 15&3&2\end{pmatrix}\begin{pmatrix}1\cr 2\cr x\end{pmatrix}=0$. Find $x$.

> [!TIP]
> 🧭 **Think first.** From the left.

**Step 1.** $(2x+16,\ 5x+6,\ x+4)$.

**Step 2.** $x^2+16x+28=0$.

**✅ Answer.** $-2$ or $-14$

> [!WARNING]
> **Trap.** Order of the factors changed.

</details>

---

<a id="m13"></a>
### M13 · Square is I

![M13 Square is I](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}\alpha&\beta\cr \gamma&-\alpha\end{pmatrix}$ and $A^2=I$. Condition? How many such matrices with integers?

> [!TIP]
> 🧭 **Think first.** $A^2=(\alpha^2+\beta\gamma)I$.

**Step 1.** One equation, three unknowns.

**✅ Answer.** $\alpha^2+\beta\gamma=1$; infinitely many

> [!WARNING]
> **Trap.** Only $\pm I$.

</details>

---

<a id="m14"></a>
### M14 · Two bonds

![M14 Two bonds](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $30\thinspace 000$ rupees are put into two bonds with $5\%$ and $7\%$ interest. How to divide for a yearly interest of (a) $1800$, (b) $2000$ rupees?

> [!TIP]
> 🧭 **Think first.** $(x\ \ 30\thinspace 000-x)\begin{pmatrix}0.05\cr 0.07\end{pmatrix}$.

**Step 1.** $2100-0.02x$.

**✅ Answer.** (a) $15\thinspace 000$ each; (b) $5\thinspace 000$ and $25\thinspace 000$

> [!WARNING]
> **Trap.** Percent as whole numbers.

</details>

---

<a id="m15"></a>
### M15 · Sum of squares

![M15 Sum of squares](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many $3\times3$ matrices with elements from $\lbrace -1,0,1\rbrace$ have $\mathrm{tr}(AA^T)=3$?

> [!TIP]
> 🧭 **Think first.** Sum of all squares.

**Step 1.** Three elements $\pm1$: $\binom93\cdot2^3$.

**✅ Answer.** $672$

> [!WARNING]
> **Trap.** $84$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Fifty times

![A1 Fifty times](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $P=\begin{pmatrix}1&0&0\cr 4&1&0\cr 16&4&1\end{pmatrix}$, $Q=[q_{ij}]=P^{50}$. Find $\frac{q_{31}+q_{32}}{q_{21}}$.

> [!TIP]
> 🧭 **Think first.** $P=I+N$, $N^3=O$.

**Step 1.** $P^{50}=I+50N+1225N^2$, $N^2$ has only $16$ at $(3,1)$.

**Step 2.** $q_{21}=q_{32}=200$, $q_{31}=800+19\thinspace 600$.

**✅ Answer.** $103$

> [!WARNING]
> **Trap.** $N^2$ forgotten: $5$.

</details>

---

<a id="a2"></a>
### A2 · Find K

![A2 Find K](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}0&2\cr K&-1\end{pmatrix}$ and $A(A^3+3I)=2I$. $K$?

> [!TIP]
> 🧭 **Think first.** $A^2=-A+2KI$.

**Step 1.** $A^4=-(1+4K)A+(2K+4K^2)I$.

**Step 2.** $(2-4K)A+(2K+4K^2-2)I=O$.

**✅ Answer.** $\frac12$

> [!WARNING]
> **Trap.** Only one of the two conditions.

</details>

---

<a id="a3"></a>
### A3 · Signs

![A3 Signs](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$ symmetric, $B$ skew, $(A+B)(A-B)=(A-B)(A+B)$. $(AB)^T=(-1)^kAB$: which $k$?

> [!TIP]
> 🧭 **Think first.** First: $AB=BA$.

**Step 1.** $(AB)^T=B^TA^T=-BA=-AB$.

**✅ Answer.** all odd $k$

> [!WARNING]
> **Trap.** Even.

</details>

---

<a id="a4"></a>
### A4 · Skew or not

![A4 Skew or not](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(More than one correct)* $X,Y$ skew, $Z$ symmetric ($3\times3$). Which are skew: (A) $Y^3Z^4-Z^4Y^3$, (B) $X^{44}+Y^{44}$, (C) $X^4Z^3-Z^3X^4$, (D) $X^{23}+Y^{23}$?

> [!TIP]
> 🧭 **Think first.** Transpose.

**Step 1.** Odd powers of skew: skew. Even: symmetric.

**✅ Answer.** (C), (D)

> [!WARNING]
> **Trap.** (A): it is symmetric.

</details>

---

<a id="a5"></a>
### A5 · Square zero, square one

![A5 Square zero, square one](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Describe all real $2\times2$ matrices with (a) $A^2=O$, (b) $A^2=I$.

> [!TIP]
> 🧭 **Think first.** $A^2=tA-DI$.

**Step 1.** (a) $tA=DI$: $t=0$, $D=0$. (b) $tA=(1+D)I$: $A=kI$ or $t=0$, $D=-1$.

**✅ Answer.** (a) $\begin{pmatrix}a&b\cr c&-a\end{pmatrix}$ with $a^2+bc=0$; (b) $\pm I$ and $\begin{pmatrix}a&b\cr c&-a\end{pmatrix}$ with $a^2+bc=1$

> [!WARNING]
> **Trap.** Only $O$, only $\pm I$.

</details>

---

<a id="a6"></a>
### A6 · Sum five

![A6 Sum five](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many $3\times3$ matrices $M$ with elements from $\lbrace 0,1,2\rbrace$ have the diagonal sum of $M^TM$ equal to $5$?

> [!TIP]
> 🧭 **Think first.** $5=1+1+1+1+1=4+1$.

**Step 1.** $\binom95+9\cdot8$.

**✅ Answer.** $198$

> [!WARNING]
> **Trap.** $126$.

</details>

---

<a id="a7"></a>
### A7 · Nilpotent

![A7 Nilpotent](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $N=\begin{pmatrix}0&2&1\cr 0&0&3\cr 0&0&0\end{pmatrix}$. Find $(I-N)^{-1}$.

> [!TIP]
> 🧭 **Think first.** $N^3=O$.

**Step 1.** $I+N+N^2$; $N^2$ has $6$ at $(1,3)$.

**✅ Answer.** $\begin{pmatrix}1&2&7\cr 0&1&3\cr 0&0&1\end{pmatrix}$

> [!WARNING]
> **Trap.** $I+N$.

</details>

---

<a id="a8"></a>
### A8 · Sandwich

![A8 Sandwich](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $P=\begin{pmatrix}\frac{\sqrt3}2&\frac12\cr -\frac12&\frac{\sqrt3}2\end{pmatrix}$, $A=\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$, $Q=PAP^T$. Find $P^TQ^{2005}P$.

> [!TIP]
> 🧭 **Think first.** $P^TP=I$.

**Step 1.** $Q^{2005}=PA^{2005}P^T$.

**✅ Answer.** $\begin{pmatrix}1&2005\cr 0&1\end{pmatrix}$

> [!WARNING]
> **Trap.** Calculating $Q$.

</details>

---

<a id="a9"></a>
### A9 · Friends

![A9 Friends](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find all $2\times2$ matrices that commute with $\begin{pmatrix}1&1\cr 0&1\end{pmatrix}$.

> [!TIP]
> 🧭 **Think first.** Only $N=\begin{pmatrix}0&1\cr 0&0\end{pmatrix}$ matters.

**Step 1.** $\begin{pmatrix}c&d\cr 0&0\end{pmatrix}=\begin{pmatrix}0&a\cr 0&c\end{pmatrix}$.

**✅ Answer.** $\begin{pmatrix}a&b\cr 0&a\end{pmatrix}$

> [!WARNING]
> **Trap.** Only $kI$.

</details>

---

<a id="a10"></a>
### A10 · Sum of powers

![A10 Sum of powers](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}1&2\cr 0&1\end{pmatrix}$, $S=A+A^2+\ldots+A^{20}$. Find $S$ and the sum of its elements.

> [!TIP]
> 🧭 **Think first.** $A^n=\begin{pmatrix}1&2n\cr 0&1\end{pmatrix}$.

**Step 1.** $2\cdot210$.

**✅ Answer.** $\begin{pmatrix}20&420\cr 0&20\end{pmatrix}$; $460$

> [!WARNING]
> **Trap.** $A\cdot20$.

</details>

---

<a id="a11"></a>
### A11 · Round trip

![A11 Round trip](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $R$ turns by $30^\circ$. Find $I+R+R^2+\ldots+R^{11}$.

> [!TIP]
> 🧭 **Think first.** Multiply by $R-I$.

**Step 1.** $(R-I)S=R^{12}-I=O$ and $\lvert R-I\rvert\ne0$.

**✅ Answer.** $O$

> [!WARNING]
> **Trap.** $12R$.

</details>

---

<a id="a12"></a>
### A12 · Rabbits

![A12 Rabbits](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $F=\begin{pmatrix}1&1\cr 1&0\end{pmatrix}$. Use $F^2=F+I$ to find $F^{10}$.

> [!TIP]
> 🧭 **Think first.** $F^n=f_nF+f_{n-1}I$.

**Step 1.** $f$: $1,1,2,3,5,8,13,21,34,55$.

**✅ Answer.** $\begin{pmatrix}89&55\cr 55&34\end{pmatrix}$

> [!WARNING]
> **Trap.** $F^{10}=10F$.

</details>

---

<a id="a13"></a>
### A13 · Three by three

![A13 Three by three](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the inverse of $\begin{pmatrix}0&1&2\cr 1&2&3\cr 3&1&1\end{pmatrix}$ by row operations.

> [!TIP]
> 🧭 **Think first.** First swap $R_1$, $R_2$.

**Step 1.** $R_3-3R_1$; $R_1-2R_2$, $R_3+5R_2$; $\frac12R_3$; $R_1+R_3$, $R_2-2R_3$.

**✅ Answer.** $\frac12\begin{pmatrix}1&-1&1\cr -8&6&-2\cr 5&-3&1\end{pmatrix}$

> [!WARNING]
> **Trap.** Zero stays in the corner.

</details>

---

<a id="a14"></a>
### A14 · Two that copy

![A14 Two that copy](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $AB=A$ and $BA=B$. Show $A^2=A$, $B^2=B$ and find $(A+B)^7$.

> [!TIP]
> 🧭 **Think first.** $A^2=(AB)A=A(BA)=AB$.

**Step 1.** $(A+B)^2=A+A+B+B=2(A+B)$.

**✅ Answer.** $64(A+B)$

> [!WARNING]
> **Trap.** $A^7+B^7$.

</details>

---

<a id="a15"></a>
### A15 · True?

![A15 True?](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(More than one correct)* (A) $A^TA$ is symmetric for every $A$. (B) $A^2=O$ gives $A=O$. (C) $A,B$ symmetric: $AB$ is symmetric only if $AB=BA$. (D) For real $A$: $A^TA=O$ gives $A=O$.

> [!TIP]
> 🧭 **Think first.** Trace of $A^TA$.

**Step 1.** (D): sum of squares is $0$.

**✅ Answer.** (A), (C), (D)

> [!WARNING]
> **Trap.** (B).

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
