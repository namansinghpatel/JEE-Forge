# Matrices — Learn It Step by Step

> **Start here if the chapter is new for you.** A table of numbers becomes a machine: it turns, mirrors, stretches, and it can solve equations. One rule is new: row times column.
> You need only: adding, multiplying and a little patience.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [A table with an address](#l1)
2. [Row meets column](#l2) 🎬
3. [First socks, then shoes](#l3) 🎬
4. [Again and again](#l4) 🎬
5. [Turn over](#l5) 🎬
6. [Mirror part and turning part](#l6) 🎬
7. [Undo](#l7)
8. [Step by step to I](#l8) 🎬
9. [A matrix obeys its own equation](#l9)
10. [Matrices with character](#l10) 🎬
11. [To the power fifty](#l11)
12. [Matrices move pictures](#l12) 🎬
13. [Counting and proving](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. A table with an address

![1. A table with an address](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A cinema ticket says row $5$, seat $8$. Two numbers find your place. In a matrix it is the same: first the row, then the column.


**🤔 Think**

1. $m$ rows, $n$ columns: order $m\times n$. $mn$ places.
2. $a_{ij}$: row $i$, column $j$.
3. Equal: every place equal. So one matrix equation is $mn$ equations.
4. Add: place by place. Only equal orders.
5. $kA$: every place times $k$.
6. Special: diagonal, $kI$, triangular, $O$.

**⭐ Result**

$$\boxed{A+B=[a_{ij}+b_{ij}],\qquad kA=[ka_{ij}]}$$

**🔍 Test it**

$A+A=2A$. Correct.

**⚠️ A common wrong idea**

$k$ multiplies only one row. (That happens with determinants, not here.)

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many matrices $2\times3$ can you make from the numbers $0,1,2$?

*Answer:* $6$ places, $3$ choices each: $3^6=729$.

**Step 1 (easy).** $a_{ij}=2i-j$, $2\times2$: write it.

*Answer:* $\mathbf{\begin{pmatrix}1&0\cr 3&2\end{pmatrix}}$.

**Step 2 (medium).** $2\begin{pmatrix}x&5\cr 7&y-3\end{pmatrix}+\begin{pmatrix}3&-4\cr 1&2\end{pmatrix}=\begin{pmatrix}7&6\cr 15&14\end{pmatrix}$: $x,y$?

*Answer:* $\mathbf{2,9}$.

**Step 3 (hard).** $2X+3Y=\begin{pmatrix}2&3\cr 4&0\end{pmatrix}$, $3X+2Y=\begin{pmatrix}-2&2\cr 1&-5\end{pmatrix}$: $X$?

*Answer:* Three times the second minus two times the first, divided by $5$: $\mathbf{\begin{pmatrix}-2&0\cr -1&-3\end{pmatrix}}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--orders) · [B2](./02-solved-numericals.md#b2--from-a-rule) · [B3](./02-solved-numericals.md#b3--equal) · [B4](./02-solved-numericals.md#b4--combine) · [B5](./02-solved-numericals.md#b5--two-unknown-matrices) · [P1](./03-practice.md#p1--place) · [P2](./03-practice.md#p2--name) · [P3](./03-practice.md#p3--triangle) · [P4](./03-practice.md#p4--missing) · [M14](./02-solved-numericals.md#m14--two-bonds) · [P16](./03-practice.md#p16--two-orders) · [P17](./03-practice.md#p17--rule) · [P18](./03-practice.md#p18--two-equations)

---

<a id="l2"></a>
## 2. Row meets column

![2. Row meets column](./assets/learn/l2.webp)

🎬 **Moving picture.** The red row runs along the blue column.

![Moving picture: mult](./assets/anim/mult.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two families buy bread, milk and rice: a table of amounts. The prices in two shops: another table. What does each family pay in each shop? Amount times price, add up: row times column.


**🤔 Think**

1. Row $i$ of the first, column $j$ of the second: multiply in pairs, add: place $(i,j)$.
2. So a row must be as long as a column: inner numbers equal.
3. Outer numbers give the new order.
4. Column of $AB$ = $A$ times that column of $B$.
5. More factors: brackets may move, the order may not.

**⭐ Result**

$$\boxed{(m\times n)(n\times p)=m\times p}$$

**🔍 Test it**

$AI=A$: row $i$ meets a column with a single $1$: picks $a_{ij}$. Correct.

**⚠️ A common wrong idea**

Place times place. And: "same order, so $AB$ exists" (coaching notes): only for squares.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why not simply multiply place by place?

*Answer:* It would be useless for the shopping, for equations and for turning pictures. Doing one step after another leads to row times column.

**Step 1 (easy).** $\begin{pmatrix}1&2\cr 3&4\end{pmatrix}\begin{pmatrix}0\cr 1\end{pmatrix}$?

*Answer:* $\mathbf{\begin{pmatrix}2\cr 4\end{pmatrix}}$, the second column.

**Step 2 (medium).** $\begin{pmatrix}2&1\cr 0&3\end{pmatrix}\begin{pmatrix}1&4\cr -1&2\end{pmatrix}$?

*Answer:* $\mathbf{\begin{pmatrix}1&10\cr -3&6\end{pmatrix}}$.

**Step 3 (hard).** $A$ is $p\times q$ and both $AB$ and $BA$ exist. Order of $B$?

*Answer:* $\mathbf{q\times p}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--product) · [B7](./02-solved-numericals.md#b7--does-it-go) · [P5](./03-practice.md#p5--row-times-column) · [P6](./03-practice.md#p6--the-other-way) · [P19](./03-practice.md#p19--column-picks) · [M12](./02-solved-numericals.md#m12--row-table-column)

---

<a id="l3"></a>
## 3. First socks, then shoes

![3. First socks, then shoes](./assets/learn/l3.webp)

🎬 **Moving picture.** Same moves, other order, other picture.

![Moving picture: commute](./assets/anim/commute.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Socks, then shoes: fine. Shoes, then socks: strange. Many things in life depend on the order. Matrices too.


**🤔 Think**

1. $AB$ and $BA$ are mostly different (or one does not exist).
2. So never move a factor to the other side of another.
3. $(A+B)^2=A^2+AB+BA+B^2$: four terms.
4. $AB=O$ is possible with neither $=O$.
5. You may cancel only if the inverse exists, and only on the **same side**.
6. $I$, $kI$ and the powers of $A$ commute with $A$: there the school formulas hold.

**⭐ Result**

$$\boxed{AB\ne BA\ \text{(in general)}}$$

**🔍 Test it**

$\begin{pmatrix}0&1\cr 0&0\end{pmatrix}\begin{pmatrix}1&0\cr 0&0\end{pmatrix}=O$, the other way $\begin{pmatrix}0&1\cr 0&0\end{pmatrix}$. Correct.

**⚠️ A common wrong idea**

$(AB)^2=A^2B^2$. It is $ABAB$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is $(A+B)(A-B)=A^2-B^2$?

*Answer:* Only if $AB=BA$.

**Step 1 (easy).** Expand $(A-I)^2$.

*Answer:* $\mathbf{A^2-2A+I}$ ($I$ commutes).

**Step 2 (medium).** $A\begin{pmatrix}1&2\cr 2&4\end{pmatrix}=O$, $A=(1\ \ k)$: $k$?

*Answer:* $1+2k=0$: $\mathbf{-\frac12}$.

**Step 3 (hard).** $AB=BA$. Is $A^2B=BA^2$?

*Answer:* $AAB=ABA=BAA$: **yes**.

</details>

🎯 **More of this kind:** [P7](./03-practice.md#p7--expand) · [M4](./02-solved-numericals.md#m4--zero-product) · [M5](./02-solved-numericals.md#m5--like-numbers) · [P20](./03-practice.md#p20--cancel)

---

<a id="l4"></a>
## 4. Again and again

![4. Again and again](./assets/learn/l4.webp)

🎬 **Moving picture.** Each push adds a.

![Moving picture: power](./assets/anim/power.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Turn a picture by $30^\circ$, twelve times: it stands as before. So a matrix to the power $12$ can be $I$. No calculation was needed.


**🤔 Think**

1. Find $A^2$, $A^3$. Look for: a pattern, $\pm I$, $kA$.
2. $A^4=I$: only the remainder of the exponent by $4$ counts.
3. Turning: angles add. Shear: pushes add. Diagonal: each number for itself.
4. $J=\begin{pmatrix}1&1\cr 1&1\end{pmatrix}$: $J^2=2J$, so $J^n=2^{n-1}J$.
5. $f(A)$: the constant $c$ becomes $cI$.

**⭐ Result**

$$\boxed{\begin{pmatrix}1&a\cr 0&1\end{pmatrix}^n=\begin{pmatrix}1&na\cr 0&1\end{pmatrix}}$$

**🔍 Test it**

$n=2$: $a+a=2a$. Correct.

**⚠️ A common wrong idea**

Taking the power of each element: only for diagonal matrices.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Find a matrix, not $I$, with $A^3=I$.

*Answer:* Turn by $120^\circ$.

**Step 1 (easy).** $\begin{pmatrix}3&0\cr 0&2\end{pmatrix}^3$?

*Answer:* $\mathbf{\begin{pmatrix}27&0\cr 0&8\end{pmatrix}}$.

**Step 2 (medium).** $\begin{pmatrix}0&1\cr -1&0\end{pmatrix}^{47}$?

*Answer:* $47=44+3$: $A^3=-A$: $\mathbf{\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}}$.

**Step 3 (hard).** $\begin{pmatrix}2&2\cr 2&2\end{pmatrix}^n$?

*Answer:* $2^nJ^n=\mathbf{2^{2n-1}J}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--put-it-in) · [P8](./03-practice.md#p8--diagonal) · [P9](./03-practice.md#p9--own-square) · [M1](./02-solved-numericals.md#m1--turn-twelve-times) · [M2](./02-solved-numericals.md#m2--hundred) · [M3](./02-solved-numericals.md#m3--year-power) · [P21](./03-practice.md#p21--third-power) · [P22](./03-practice.md#p22--all-ones)

---

<a id="l5"></a>
## 5. Turn over

![5. Turn over](./assets/learn/l5.webp)

🎬 **Moving picture.** Every number jumps over the diagonal.

![Moving picture: flip](./assets/anim/flip.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Write names down the side and subjects along the top. Now turn the sheet: subjects down, names along. Same marks, other table.


**🤔 Think**

1. $(A^T)_{ij}=a_{ji}$. $m\times n$ becomes $n\times m$.
2. Twice: back again.
3. Sum: part by part.
4. Product: $(AB)^T=B^TA^T$. Why? Orders: $(p\times n)(n\times m)$ fits, $A^TB^T$ would not.
5. Column times its turned row gives a square: $AA^T$ exists **always**.

**⭐ Result**

$$\boxed{(AB)^T=B^TA^T}$$

**🔍 Test it**

$A=(1\ \ 2)$, $B=\begin{pmatrix}3\cr 4\end{pmatrix}$: $AB=(11)$, $B^TA^T=3+8$. Correct.

**⚠️ A common wrong idea**

$(AB)^T=A^TB^T$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is $(A^TA)^T$?

*Answer:* $A^TA$: symmetric, for every $A$.

**Step 1 (easy).** $A=\begin{pmatrix}1&2\cr 3&4\end{pmatrix}$: $A+A^T$?

*Answer:* $\mathbf{\begin{pmatrix}2&5\cr 5&8\end{pmatrix}}$.

**Step 2 (medium).** $(2A-3B)^T$ with $A^T=\begin{pmatrix}1&0\cr 2&1\end{pmatrix}$, $B^T=I$?

*Answer:* $\mathbf{\begin{pmatrix}-1&0\cr 4&-1\end{pmatrix}}$.

**Step 3 (hard).** $(A^TB)^T=C$. What is $B^TA$?

*Answer:* $\mathbf C$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--turned) · [P10](./03-practice.md#p10--three-factors) · [P23](./03-practice.md#p23--turned-product)

---

<a id="l6"></a>
## 6. Mirror part and turning part

![6. Mirror part and turning part](./assets/learn/l6.webp)

🎬 **Moving picture.** Half the sum, half the difference.

![Moving picture: split](./assets/anim/split.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Every number table can be split into one that is the same after turning over and one that changes all its signs. Like a face: a symmetric part and a small crooked part.


**🤔 Think**

1. Symmetric: $a_{ij}=a_{ji}$. Skew: $a_{ij}=-a_{ji}$: diagonal $a_{ii}=-a_{ii}$: $0$.
2. $P=\frac12(A+A^T)$ is symmetric, $Q=\frac12(A-A^T)$ skew, $P+Q=A$. Only **one** such split.
3. Test a product: transpose it and compare.
4. $AB-BA$ with $A,B$ symmetric: skew.
5. **Trace:** add the diagonal. $\mathrm{tr}(AB)=\mathrm{tr}(BA)$.
6. Diagonal of $AA^T$: each row times itself: so the trace is the sum of **all** squares.

**⭐ Result**

$$\boxed{A=\tfrac12(A+A^T)+\tfrac12(A-A^T)}$$

**🔍 Test it**

$A$ symmetric: second part $O$. Correct.

**⚠️ A common wrong idea**

Forgetting the $\frac12$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can $AB-BA=I$ hold?

*Answer:* No: the trace of the left side is $0$, of the right side $n$.

**Step 1 (easy).** Skew part of $\begin{pmatrix}1&6\cr 2&3\end{pmatrix}$?

*Answer:* $\mathbf{\begin{pmatrix}0&2\cr -2&0\end{pmatrix}}$.

**Step 2 (medium).** $\mathrm{tr}(AA^T)$ for $A=\begin{pmatrix}1&-2\cr 3&0\end{pmatrix}$?

*Answer:* $1+4+9=\mathbf{14}$.

**Step 3 (hard).** $A$ real symmetric with $A^2=O$. $A$?

*Answer:* $A^2=AA^T$: sum of squares $0$: $\mathbf O$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--make-it-symmetric) · [B11](./02-solved-numericals.md#b11--split) · [B15](./02-solved-numericals.md#b15--trace) · [P11](./03-practice.md#p11--both) · [P12](./03-practice.md#p12--same-trace) · [M7](./02-solved-numericals.md#m7--which-kind) · [M15](./02-solved-numericals.md#m15--sum-of-squares) · [P24](./03-practice.md#p24--skew) · [P25](./03-practice.md#p25--sum) · [P26](./03-practice.md#p26--trace-zero)

---

<a id="l7"></a>
## 7. Undo

![7. Undo](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A code: each pair of letters is multiplied by a secret matrix. To read it you need the matrix that brings everything back.


**🤔 Think**

1. $A^{-1}A=AA^{-1}=I$.
2. $2\times2$: swap $a$ and $d$, change the signs of $b$ and $c$, divide by $ad-bc$.
3. $ad-bc=0$: no inverse: the plane is pressed flat, nobody can undo that.
4. $(AB)^{-1}=B^{-1}A^{-1}$: shoes off first, then socks.
5. $AX=B$: multiply **from the left**: $X=A^{-1}B$. $XA=B$: from the right.

**⭐ Result**

$$\boxed{\begin{pmatrix}a&b\cr c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\cr -c&a\end{pmatrix}}$$

**🔍 Test it**

$\begin{pmatrix}2&0\cr 0&5\end{pmatrix}$: $\frac1{10}\begin{pmatrix}5&0\cr 0&2\end{pmatrix}=\begin{pmatrix}\frac12&0\cr 0&\frac15\end{pmatrix}$. Correct.

**⚠️ A common wrong idea**

$X=BA^{-1}$ for $AX=B$. And: $(A+B)^{-1}=A^{-1}+B^{-1}$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can a matrix have only one inverse?

*Answer:* $B=BI=B(AC)=(BA)C=C$.

**Step 1 (easy).** Inverse of $\begin{pmatrix}4&7\cr 1&2\end{pmatrix}$?

*Answer:* $\mathbf{\begin{pmatrix}2&-7\cr -1&4\end{pmatrix}}$.

**Step 2 (medium).** $\begin{pmatrix}2&1\cr 5&3\end{pmatrix}X=\begin{pmatrix}1\cr 2\end{pmatrix}$: $X$?

*Answer:* $\begin{pmatrix}3&-1\cr -5&2\end{pmatrix}\begin{pmatrix}1\cr 2\end{pmatrix}=\mathbf{\begin{pmatrix}1\cr -1\end{pmatrix}}$.

**Step 3 (hard).** $AXB=C$: $X$?

*Answer:* $\mathbf{A^{-1}CB^{-1}}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--inverse) · [B13](./02-solved-numericals.md#b13--solve) · [P13](./03-practice.md#p13--no-inverse) · [P14](./03-practice.md#p14--scale) · [M10](./02-solved-numericals.md#m10--inverse-of-a-product) · [M13](./02-solved-numericals.md#m13--square-is-i) · [P27](./03-practice.md#p27--undo) · [P28](./03-practice.md#p28--from-the-equation)

---

<a id="l8"></a>
## 8. Step by step to I

![8. Step by step to I](./assets/learn/l8.webp)

🎬 **Moving picture.** Whatever makes I on the left makes the inverse on the right.

![Moving picture: rowop](./assets/anim/rowop.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Solving two equations at school: multiply one, subtract it from the other. That is a row step. Written without $x$ and $y$ it is faster.


**🤔 Think**

1. Three steps: swap rows; row times $k\ne0$; add a multiple of another row.
2. Each step is a multiplication from the **left**. All together: $E\cdot A=I$. So $E=A^{-1}$.
3. The right side collects the steps: $E\cdot I=E$.
4. Way: make $1$ at the top left; zeros below it; then the next column; at the end zeros above.
5. A zero row on the left: no inverse.

**⭐ Result**

$$\boxed{(A\mid I)\to(I\mid A^{-1})}$$

**🔍 Test it**

Multiply back: $\begin{pmatrix}1&2\cr 3&7\end{pmatrix}\begin{pmatrix}7&-2\cr -3&1\end{pmatrix}=I$. Correct.

**⚠️ A common wrong idea**

"Elementary operations never change the solutions" (coaching notes): true for rows, wrong for columns.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why not add rows and columns in turn?

*Answer:* A column step multiplies from the right. Then the right side is no longer the inverse.

**Step 1 (easy).** Which step makes a zero under the $1$ in $\begin{pmatrix}1&4\cr 2&9\end{pmatrix}$?

*Answer:* $\mathbf{R_2-2R_1}$.

**Step 2 (medium).** Inverse of $\begin{pmatrix}1&3\cr 0&1\end{pmatrix}$ in one step?

*Answer:* $R_1-3R_2$: $\mathbf{\begin{pmatrix}1&-3\cr 0&1\end{pmatrix}}$.

**Step 3 (hard).** Inverse of $\begin{pmatrix}1&1&0\cr 0&1&1\cr 0&0&1\end{pmatrix}$?

*Answer:* From below: $\mathbf{\begin{pmatrix}1&-1&1\cr 0&1&-1\cr 0&0&1\end{pmatrix}}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--by-rows) · [P15](./03-practice.md#p15--step) · [P29](./03-practice.md#p29--multiply-from-the-left) · [P30](./03-practice.md#p30--dead-end) · [A13](./02-solved-numericals.md#a13--three-by-three)

---

<a id="l9"></a>
## 9. A matrix obeys its own equation

![9. A matrix obeys its own equation](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$A=\begin{pmatrix}1&1\cr 1&0\end{pmatrix}$. Its square is $\begin{pmatrix}2&1\cr 1&1\end{pmatrix}=A+I$. So each new power is the sum of the two before: the rabbits of Fibonacci live in this matrix.


**🤔 Think**

1. $2\times2$: $t=a+d$, $D=ad-bc$: $A^2=tA-DI$ (just multiply out).
2. So $A^3=tA^2-DA$ and so on: every power is $pA+qI$.
3. Multiply by $A^{-1}$: $A^{-1}=\frac1D(tI-A)$.
4. Given an equation like $A^2-4A-5I=O$ for larger matrices: do the same.
5. $pA+qI=O$ with $A\ne kI$: then $p=0$ **and** $q=0$.
6. $\mathrm{tr}(A^2)=t^2-2D$.

**⭐ Result**

$$\boxed{A^2-tA+DI=O}$$

**🔍 Test it**

$A=I$: $t=2$, $D=1$: $I-2I+I=O$. Correct.

**⚠️ A common wrong idea**

$A^2-5A+7=O$ without $I$: a number cannot be added to a table.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $t=0$: what is $A^2$?

*Answer:* $-DI$: a multiple of $I$.

**Step 1 (easy).** Equation of $\begin{pmatrix}2&1\cr 1&3\end{pmatrix}$?

*Answer:* $\mathbf{A^2-5A+5I=O}$.

**Step 2 (medium).** $A^2=3A-2I$: $A^3$?

*Answer:* $3(3A-2I)-2A=\mathbf{7A-6I}$.

**Step 3 (hard).** $A^2-A+I=O$. Find $A^{-1}$ and $A^3$.

*Answer:* $\mathbf{I-A}$; $A^3=A^2-A=\mathbf{-I}$.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--own-equation) · [A2](./02-solved-numericals.md#a2--find-k) · [A12](./02-solved-numericals.md#a12--rabbits) · [P31](./03-practice.md#p31--read-off) · [P32](./03-practice.md#p32--fourth-power) · [P33](./03-practice.md#p33--trace-and-square)

---

<a id="l10"></a>
## 10. Matrices with character

![10. Matrices with character](./assets/learn/l10.webp)

🎬 **Moving picture.** The ones climb out of the table. After three steps nothing is left.

![Moving picture: nil](./assets/anim/nil.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A stamp: press it twice on the same place, nothing new: $A^2=A$. A light switch: press twice, back again: $A^2=I$. A sieve for a sieve for a sieve: at the end nothing: $A^3=O$.


**🤔 Think**

1. **Idempotent** $A^2=A$: all powers $A$. $(I+A)^2=I+3A$, $(I+A)^n=I+(2^n-1)A$.
2. **Involutory** $A^2=I$: own inverse.
3. **Nilpotent** $A^k=O$: $(I-A)(I+A+\ldots+A^{k-1})=I$.
4. **Orthogonal** $AA^T=I$: rows are unit vectors at right angles. Inverse for free: $A^T$. Lengths stay.
5. In exams: use the rule, never the elements.

**⭐ Result**

$$\boxed{A^2=A,\quad A^2=I,\quad A^k=O,\quad AA^T=I}$$

**🔍 Test it**

Turning matrix: $\cos^2+\sin^2=1$, rows at right angles: orthogonal. Correct.

**⚠️ A common wrong idea**

$A^2=A$, so $A=O$ or $A=I$. Example: $\begin{pmatrix}1&0\cr 0&0\end{pmatrix}$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $A^2=A$ and $A$ has an inverse. $A$?

*Answer:* Multiply by $A^{-1}$: $A=I$.

**Step 1 (easy).** $A^2=I$: $(A+I)(A-I)$?

*Answer:* $\mathbf O$.

**Step 2 (medium).** $A^2=A$: $(I+A)^3$?

*Answer:* $\mathbf{I+7A}$.

**Step 3 (hard).** $\frac15\begin{pmatrix}3&4\cr -4&x\end{pmatrix}$ is orthogonal: $x$?

*Answer:* $-12+4x=0$: $\mathbf3$.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--idempotent) · [M11](./02-solved-numericals.md#m11--orthogonal) · [A7](./02-solved-numericals.md#a7--nilpotent) · [A14](./02-solved-numericals.md#a14--two-that-copy) · [P34](./03-practice.md#p34--mirror) · [P35](./03-practice.md#p35--length) · [P36](./03-practice.md#p36--half)

---

<a id="l11"></a>
## 11. To the power fifty

![11. To the power fifty](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\begin{pmatrix}1&0&0\cr 4&1&0\cr 16&4&1\end{pmatrix}^{50}$: nobody multiplies fifty times. But take off $I$: what is left dies after two steps.


**🤔 Think**

1. $A=I+N$. $I$ commutes with $N$: the binomial theorem holds.
2. $N^3=O$: only three terms: $I+nN+\binom n2N^2$.
3. $kI+N$: $(kI+N)^n=k^nI+nk^{n-1}N+\ldots$
4. $Q=PAP^{-1}$: $Q^2=PAP^{-1}PAP^{-1}=PA^2P^{-1}$: the inner pair vanishes.
5. $P$ orthogonal: $P^{-1}=P^T$.

**⭐ Result**

$$\boxed{(I+N)^n=I+nN+\tfrac{n(n-1)}2N^2+\ldots,\qquad(PAP^{-1})^n=PA^nP^{-1}}$$

**🔍 Test it**

$n=2$: $I+2N+N^2$. Correct.

**⚠️ A common wrong idea**

Binomial theorem for $(A+B)^n$ with $AB\ne BA$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a strictly triangular $3\times3$ matrix always have $N^3=O$?

*Answer:* Each multiplication moves everything one line farther from the diagonal.

**Step 1 (easy).** $\begin{pmatrix}1&5\cr 0&1\end{pmatrix}^{20}$?

*Answer:* $\mathbf{\begin{pmatrix}1&100\cr 0&1\end{pmatrix}}$.

**Step 2 (medium).** $\begin{pmatrix}3&1\cr 0&3\end{pmatrix}^4$?

*Answer:* $81I+4\cdot27N$: $\mathbf{\begin{pmatrix}81&108\cr 0&81\end{pmatrix}}$.

**Step 3 (hard).** $N$ with ones just above the diagonal ($3\times3$): place $(1,3)$ of $(I+N)^{12}$?

*Answer:* $\binom{12}2=\mathbf{66}$.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--fifty-times) · [A8](./02-solved-numericals.md#a8--sandwich) · [A10](./02-solved-numericals.md#a10--sum-of-powers) · [P37](./03-practice.md#p37--binomial) · [P38](./03-practice.md#p38--conjugate)

---

<a id="l12"></a>
## 12. Matrices move pictures

![12. Matrices move pictures](./assets/learn/l12.webp)

🎬 **Moving picture.** Watch the red and the green arrow: they are the columns.

![Moving picture: map](./assets/anim/map.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You turn a photo on your phone. The phone multiplies each point by a matrix, a million times, faster than you blink.


**🤔 Think**

1. $A\begin{pmatrix}1\cr 0\end{pmatrix}$ = first column, $A\begin{pmatrix}0\cr 1\end{pmatrix}$ = second.
2. All other points follow: $\begin{pmatrix}x\cr y\end{pmatrix}=x\begin{pmatrix}1\cr 0\end{pmatrix}+y\begin{pmatrix}0\cr 1\end{pmatrix}$.
3. So: to find a matrix, ask only where the two unit arrows go.
4. Turn by $\theta$: $(\cos\theta,\sin\theta)$ and $(-\sin\theta,\cos\theta)$.
5. One after the other: $AB$ means first $B$.
6. Turning by $\alpha$, then $\beta$ gives $\cos(\alpha+\beta)$ …: the addition formulas come for free.

**⭐ Result**

$$\boxed{R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\cr \sin\theta&\cos\theta\end{pmatrix}}$$

**🔍 Test it**

$\theta=90^\circ$: $(1,0)\to(0,1)$. Correct.

**⚠️ A common wrong idea**

Reading the rows as the new places.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What do matrices with $ad-bc=0$ do with the plane?

*Answer:* They press it onto a line (or a point). No way back.

**Step 1 (easy).** Matrix of the mirror at the y-axis?

*Answer:* $\mathbf{\begin{pmatrix}-1&0\cr 0&1\end{pmatrix}}$.

**Step 2 (medium).** First mirror at the x-axis, then turn by $90^\circ$: matrix?

*Answer:* $\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}\begin{pmatrix}1&0\cr 0&-1\end{pmatrix}=\mathbf{\begin{pmatrix}0&1\cr 1&0\end{pmatrix}}$: mirror at $y=x$.

**Step 3 (hard).** Which matrices commute with the turn by $90^\circ$?

*Answer:* $\mathbf{\begin{pmatrix}a&-b\cr b&a\end{pmatrix}}$: turning and stretching.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5--square-zero-square-one) · [A9](./02-solved-numericals.md#a9--friends) · [A11](./02-solved-numericals.md#a11--round-trip) · [P43](./03-practice.md#p43--where-does-it-go) · [P44](./03-practice.md#p44--mirror-matrix) · [P45](./03-practice.md#p45--two-turns)

---

<a id="l13"></a>
## 13. Counting and proving

![13. Counting and proving](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"How many matrices are there with …?" You do not write them. You count the free places and the choices.


**🤔 Think**

1. Free places: all $n^2$; symmetric $\frac{n(n+1)}2$; skew $\frac{n(n-1)}2$.
2. Trace condition: choose the diagonal first, then the rest freely.
3. $\mathrm{tr}(AA^T)=s$: write $s$ as a sum of squares; count the places for each kind.
4. Proofs: transpose, use $A^T=\pm A$, compare.
5. $A$ skew: $(A^k)^T=(-1)^kA^k$.

**⭐ Result**

$$\boxed{k^{mn},\qquad k^{n(n+1)/2}\ \text{(symmetric)}}$$

**🔍 Test it**

$1\times1$: symmetric: $k$. Correct.

**⚠️ A common wrong idea**

Counting both halves of a symmetric matrix.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $X^{even}$ of a skew matrix never skew (unless $O$)?

*Answer:* $(X^2)^T=(-X)(-X)=X^2$: symmetric.

**Step 1 (easy).** Diagonal $3\times3$ matrices with elements from $\{1,2\}$?

*Answer:* $\mathbf8$.

**Step 2 (medium).** $2\times2$ with elements from $\{0,1,2\}$ and $\mathrm{tr}(AA^T)=4$?

*Answer:* One $2$: $4$; four ones: $1$: $\mathbf5$.

**Step 3 (hard).** $3\times3$ symmetric, elements $0,1$, with exactly five ones?

*Answer:* One or three ones on the diagonal: $3\cdot3+1\cdot3=\mathbf{12}$.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--how-many) · [A3](./02-solved-numericals.md#a3--signs) · [A4](./02-solved-numericals.md#a4--skew-or-not) · [A6](./02-solved-numericals.md#a6--sum-five) · [A15](./02-solved-numericals.md#a15--true) · [P39](./03-practice.md#p39--commute) · [P40](./03-practice.md#p40--cube-of-skew) · [P41](./03-practice.md#p41--count) · [P42](./03-practice.md#p42--count-symmetric)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
