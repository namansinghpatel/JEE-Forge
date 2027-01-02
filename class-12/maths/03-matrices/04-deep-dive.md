# Matrices — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $a_{ij}$: row $i$, column $j$. $I$ is the unit matrix, $O$ the zero matrix, $A^T$ the transpose, $\mathrm{tr}$ the trace.

> 🎮 **Play the chapter:** [The cartoon studio](https://namansinghpatel.github.io/JEE-Forge/play/matrices.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [A table with addresses](#table-and-order)
2. [Row times column](#1-why-row-times-column)
3. [The strange laws](#3-but-neither-is-zero)
4. [The mirror: transpose](#2-why-does-turn-the-order)
5. [Matrices move pictures](#matrices-move-the-plane)
6. [Undo it: the inverse](#inverse)
7. [Every matrix solves its own equation](#4-the-equation-of-a-matrix-che)
8. [Large powers and special matrices](#powers)
9. [Matrices in the sky and on the screen](#matrices-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="table-and-order"></a>
## 🤿 1. A table with addresses

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** tables from daily life.<br>
**The next question:** what is a matrix, and how does one speak about it?

🎬 Row and column meet in exactly one number: its address.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Every number has an address">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Matrix, rows, columns">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $A=[a_{ij}]_{m\times n}$: $m$ rows, $n$ columns. First the **row**, then the column.

**Step 2.** **Equal:** same order, every number equal.

**Step 3.** $A+B$: only for the same order, place by place. $kA$: **every** number times $k$.

**Step 4.** Square, diagonal ($a_{ij}=0$ for $i\ne j$), scalar $kI$, unit $I$, triangular, zero $O$.

**Step 5.** Counting: $k$ choices each: $k^{mn}$ matrices.

**⭐ Result.** $a_{23}$: row $2$, column $3$

**📎 Also useful.**

| Type | Sign |
|---|---|
| row, column | $1\times n$, $m\times1$ |
| scalar | diagonal, all equal: $kI$ |
| upper triangular | $a_{ij}=0$ for $i\gt j$ |
| zero $O$ | all $0$, **any** order |

- "From a rule": $a_{ij}=i^2-j$: put in $i$ and $j$.
- Two unknown matrices: treat them like $x$ and $y$: add and subtract the equations.
- Number plus matrix does not exist: $A+3$ means nothing, $A+3I$ does.

</details>

> 🟡 **Key idea:** Row first, then column. Always.

> 🟢 **Tip:** Order $m\times n$ with $24$ numbers: count the divisors of $24$: $8$ orders.

> 🔴 **Careful:** $k|A|$ and $kA$ are different things. In a matrix **all** numbers get the factor.



### ✋ Your turn

$a_{ij}=i-2j$, order $3\times2$: $a_{32}$?

<details><summary>💡 Hint</summary>

$i=3$, $j=2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-1}$.

</details>

### 🎓 Exam level

$3\times3$ matrices with numbers $0$ and $1$: (a) how many? (b) how many symmetric? (c) how many symmetric with exactly five $1$s?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Diagonal and pairs.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2^9=\mathbf{512}$. **(b)** $6$ free places: $\mathbf{64}$.

**(c)** $d$ ones on the diagonal, $p$ pairs: $d+2p=5$: $d=1,p=2$: $3\cdot3=9$; $d=3,p=1$: $3$. Together $\mathbf{12}$.

**🔍 Test.** By exchange $0\leftrightarrow1$ there are also $12$ with four $1$s. Count: $d=0,p=2$: $3$; $d=2,p=1$: $9$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P14](./03-practice.md#p14) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P41](./03-practice.md#p41)

⬇️ **Why go deeper?** Adding is simple. But what should "times" mean?

---

<a id="1-why-row-times-column"></a>
## 🤿 2. Row times column

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** rows and columns.<br>
**The next question:** why is the product so strange?

🎬 Red row meets blue column: one number of the result.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Row times column">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Matrix product">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $(AB)_{ij}$ = row $i$ of $A$ times column $j$ of $B$.

**Step 2.** $(m\times n)(n\times p)=m\times p$: the inner numbers must agree.

**Step 3.** **Why?** Two steps one after the other: $x=a_1u+a_2v$ and $u=b_1p+b_2q$, $v=b_3p+b_4q$.

**Step 4.** Put in: the coefficient of $p$ is $a_1b_1+a_2b_3$: row times column.

**Step 5.** So $AB$ means: **first** $B$, **then** $A$.

**⭐ Result.** $(AB)_{ij}=\displaystyle\sum_ka_{ik}b_{kj}$

**📎 Also useful.**

- Columns of $AB$: $A$ times the columns of $B$. Rows of $AB$: rows of $A$ times $B$.
- $A$ times the column $(1,0,0)^T$ picks the first column of $A$.
- Row times column gives a number; column times row gives a whole table.
- $(AB)C=A(BC)$: choose the order that is less work.
- $\mathrm{tr}(AB)=\mathrm{tr}(BA)$, even if the orders are different.

</details>

> 🟡 **Key idea:** One row, one column, one number.

> 🟢 **Tip:** Only one element wanted? Calculate only its row and its column.

> 🔴 **Careful:** $AB$ may exist while $BA$ does not.



### ✋ Your turn

$\begin{pmatrix}1&2\cr3&4\end{pmatrix}\begin{pmatrix}0&1\cr1&0\end{pmatrix}$?

<details><summary>💡 Hint</summary>

It swaps the columns.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\begin{pmatrix}2&1\cr4&3\end{pmatrix}}$.

</details>

### 🎓 Exam level

$A=\begin{pmatrix}1&0&2\cr0&1&1\end{pmatrix}$, $B=\begin{pmatrix}1&1\cr0&2\cr3&0\end{pmatrix}$: $AB$, and the traces of $AB$ and $BA$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Orders $2\times2$ and $3\times3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$AB=\mathbf{\begin{pmatrix}7&1\cr3&2\end{pmatrix}}$, trace $\mathbf9$.

$BA$: diagonal $1,\ 2,\ 6$: trace $\mathbf9$.

**🔍 Test.** $\mathrm{tr}(AB)=\mathrm{tr}(BA)$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M12](./02-solved-numericals.md#m12) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P19](./03-practice.md#p19) · [P25](./03-practice.md#p25) · [P29](./03-practice.md#p29) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** This "times" does not keep all the old rules. Which ones break?

---

<a id="3-but-neither-is-zero"></a>
## 🤿 3. The strange laws

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** the product.<br>
**The next question:** which rules of numbers are false for matrices?

🎬 $B$ presses all points onto one line. $A$ presses just this line into the point $0$.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Everything falls on one line, then to zero">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Product zero">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Still true:** $(AB)C=A(BC)$, $A(B+C)=AB+AC$, $AI=IA=A$.

**Step 2.** **False:** $AB=BA$.

**Step 3.** **False:** $AB=O\Rightarrow A=O$ or $B=O$.

**Step 4.** **False:** $AB=AC\Rightarrow B=C$.

**Step 5.** So keep the order: $(A+B)^2=A^2+AB+BA+B^2$.

**⭐ Result.** $\begin{pmatrix}1&2\cr2&4\end{pmatrix}\begin{pmatrix}2&-6\cr-1&3\end{pmatrix}=O$

**📎 Also useful.**

- Such matrices have no inverse. If $\lvert A\rvert\ne0$: $AB=O\Rightarrow B=O$, and one may cancel $A$ (from the **same side**).
- $I$ and $kI$ commute with everything; a matrix commutes with its own powers.
- If $AB=BA$: all old formulas are allowed, even the binomial theorem.
- $(A+B)(A-B)=A^2-AB+BA-B^2$.
- If $AB=A$ and $BA=B$: $A^2=(AB)A=A(BA)=AB=A$, and in the same way $B^2=B$.

</details>

> 🟡 **Key idea:** Never change the order of a product.

> 🟢 **Tip:** "$(A+B)^2=A^2+B^2$" means $AB+BA=O$.

> 🔴 **Careful:** Multiply an equation from the left **or** from the right, on both sides the same.



### ✋ Your turn

$(A+B)(A-B)=A^2-B^2$: when?

<details><summary>💡 Hint</summary>

Multiply out.

</details>

<details><summary>✅ Answer</summary>

Only if $\mathbf{AB=BA}$.

</details>

### 🎓 Exam level

(a) All $2\times2$ matrices $B$ with $\begin{pmatrix}1&2\cr2&4\end{pmatrix}B=O$? (b) $A=\begin{pmatrix}1&-1\cr2&-1\end{pmatrix}$, $B=\begin{pmatrix}a&1\cr b&-1\end{pmatrix}$, $(A+B)^2=A^2+B^2$: $a$, $b$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Column by column. (b) $AB+BA=O$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Each column $(x,y)$ has $x+2y=0$: $B=\mathbf{\begin{pmatrix}2s&2t\cr-s&-t\end{pmatrix}}$.

**(b)** Top right: $2-a-1=0$: $a=\mathbf1$. Bottom right: $3-b+1=0$: $b=\mathbf4$.

**🔍 Test.** Top left: $(a-b)+(a+2)=-3+3=0$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A9](./02-solved-numericals.md#a9) · [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [P7](./03-practice.md#p7) · [P20](./03-practice.md#p20) · [P39](./03-practice.md#p39) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** One more operation that numbers do not have: tip the table over.

---

<a id="2-why-does-turn-the-order"></a>
## 🤿 4. The mirror: transpose

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** rows and columns.<br>
**The next question:** what happens if rows become columns?

🎬 The blue and the red letters change sides. The orange ones on the diagonal stay.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Mirror in the diagonal">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Transpose, symmetric, skew">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $(A^T)_{ij}=a_{ji}$. $(A^T)^T=A$, $(A+B)^T=A^T+B^T$.

**Step 2.** $(AB)^T=B^TA^T$: the order turns round.

**Step 3.** **Symmetric:** $A^T=A$. **Skew:** $A^T=-A$, so the diagonal is $0$.

**Step 4.** Every square matrix is symmetric part $+$ skew part.

**Step 5.** $\mathrm{tr}(AA^T)$ = sum of the squares of all numbers.

**⭐ Result.** $A=\dfrac12(A+A^T)+\dfrac12(A-A^T)$

**📎 Also useful.**

**Why the order turns:** element $(j,i)$ of $AB$ is row $j$ of $A$ times column $i$ of $B$. That is row $i$ of $B^T$ times column $j$ of $A^T$. The same with the inverse: socks on, shoes on; back: shoes off, socks off.

| | Symmetric | Skew |
|---|---|---|
| diagonal | free | all $0$ |
| free numbers | $\frac{n(n+1)}2$ | $\frac{n(n-1)}2$ |

- $AA^T$ and $A^TA$ are always symmetric.
- $A,B$ symmetric: $AB$ symmetric $\iff AB=BA$; $AB+BA$ symmetric, $AB-BA$ **skew**, $ABA$ symmetric.
- $A$ skew: $A^{odd}$ skew, $A^{even}$ symmetric.
- $AA^T=O\Rightarrow A=O$ (real numbers): a sum of squares.

</details>

> 🟡 **Key idea:** To find the kind: take the transpose and compare.

> 🟢 **Tip:** Count with $\mathrm{tr}(AA^T)=s$: write $s$ as a sum of squares.

> 🔴 **Careful:** $(ABC)^T=C^TB^TA^T$.



### ✋ Your turn

Symmetric and skew part of $\begin{pmatrix}1&4\cr2&3\end{pmatrix}$?

<details><summary>💡 Hint</summary>

Mean of $4$ and $2$.

</details>

<details><summary>✅ Answer</summary>

$\begin{pmatrix}1&3\cr3&3\end{pmatrix}+\begin{pmatrix}0&1\cr-1&0\end{pmatrix}$.

</details>

### 🎓 Exam level

(a) $A$ skew, $B$ symmetric: what is $ABA$? (b) How many $3\times3$ matrices with numbers from $\lbrace-1,0,1\rbrace$ have $\mathrm{tr}(AA^T)=3$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Transpose. Squares.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(ABA)^T=(-A)B(-A)=ABA$: **symmetric**.

**(b)** Exactly three places are $\pm1$: $\dbinom93\cdot2^3=\mathbf{672}$.

**🔍 Test.** All together: $\sum\binom9k2^k=3^9$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B15](./02-solved-numericals.md#b15) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [M15](./02-solved-numericals.md#m15) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P34](./03-practice.md#p34) · [P40](./03-practice.md#p40) · [P42](./03-practice.md#p42) · [JM5](./06-iit-jee.md#jm5) · [JM9](./06-iit-jee.md#jm9) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** So far only numbers. Can one **see** a matrix?

---

<a id="matrices-move-the-plane"></a>
## 🤿 5. Matrices move pictures

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** row times column.<br>
**The next question:** what does a $2\times2$ matrix do to a picture?

🎬 The matrix turns the grid into a slanted grid. The letter F goes along.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The columns tell where the arrows go">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Linear map of the plane">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Each point $(x,y)$ goes to $A\begin{pmatrix}x\cr y\end{pmatrix}$.

**Step 2.** Column $1$ is the new place of $(1,0)$, column $2$ that of $(0,1)$.

**Step 3.** Everything else: $x\cdot$ column $1$ $+\ y\cdot$ column $2$.

**Step 4.** $AB$: first $B$, then $A$. That is why $AB\ne BA$.

**Step 5.** Turn by $\theta$: $\begin{pmatrix}\cos\theta&-\sin\theta\cr\sin\theta&\cos\theta\end{pmatrix}$.

**⭐ Result.** the columns are the pictures of the two unit arrows

**📎 Also useful.**

| Matrix | What it does |
|---|---|
| $\begin{pmatrix}1&0\cr0&-1\end{pmatrix}$ | mirror in the $x$-axis |
| $\begin{pmatrix}0&1\cr1&0\end{pmatrix}$ | mirror in $y=x$ |
| $\begin{pmatrix}0&-1\cr1&0\end{pmatrix}$ | turn by $90^\circ$ |
| $\begin{pmatrix}k&0\cr0&k\end{pmatrix}$ | enlarge $k$ times |
| $\begin{pmatrix}1&a\cr0&1\end{pmatrix}$ | push sideways (shear) |

- Mirror in the line with angle $\alpha$: $\begin{pmatrix}\cos2\alpha&\sin2\alpha\cr\sin2\alpha&-\cos2\alpha\end{pmatrix}$. Twice the same mirror: $I$.
- **Orthogonal** ($AA^T=I$): lengths and angles stay.

</details>

> 🟡 **Key idea:** Want the matrix of a movement? Ask where $(1,0)$ and $(0,1)$ go.

> 🟢 **Tip:** Test laws with pictures: turn and mirror, mirror and turn.

> 🔴 **Careful:** The origin always stays. A shift is not a $2\times2$ matrix.



### ✋ Your turn

Where does a turn by $90^\circ$ send $(3,1)$?

<details><summary>💡 Hint</summary>

$\begin{pmatrix}0&-1\cr1&0\end{pmatrix}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(-1,3)}$.

</details>

### 🎓 Exam level

$R$: turn by $90^\circ$, $M$: mirror in the $x$-axis. What are $MR$ and $RM$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Multiply, then read the columns.

</details>

<details><summary>✅ <b>Solution</b></summary>

$MR=\mathbf{\begin{pmatrix}0&-1\cr-1&0\end{pmatrix}}$: mirror in $y=-x$.

$RM=\mathbf{\begin{pmatrix}0&1\cr1&0\end{pmatrix}}$: mirror in $y=x$.

**🔍 Test.** $(1,0)$: first turn: $(0,1)$, then mirror: $(0,-1)$: column $1$ of $MR$. Right.

</details>

🎯 **More of this kind:** [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JM6](./06-iit-jee.md#jm6) · [JA8](./06-iit-jee.md#ja8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** You have moved a picture. Can you bring it back?

---

<a id="inverse"></a>
## 🤿 6. Undo it: the inverse

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $AB=I$.<br>
**The next question:** which matrix takes everything back?

🎬 The same steps on both sides. When the left becomes $I$, the right is $A^{-1}$.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Undo it: rows only">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Inverse by row operations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $AB=BA=I$: $B=A^{-1}$. Only for square matrices, and there is only **one**.

**Step 2.** $2\times2$: swap $a$ and $d$, minus at $b$ and $c$, divide by $ad-bc$.

**Step 3.** $ad-bc=0$: **no** inverse.

**Step 4.** Larger: $(A\mid I)\to(I\mid A^{-1})$ with row steps only.

**Step 5.** $(AB)^{-1}=B^{-1}A^{-1}$, $(A^T)^{-1}=(A^{-1})^T$, $(kA)^{-1}=\dfrac1kA^{-1}$.

**⭐ Result.** $\begin{pmatrix}a&b\cr c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\cr-c&a\end{pmatrix}$

**📎 Also useful.**

- Allowed steps: swap two rows; multiply a row by $k\ne0$; add $k$ times a row to another one.
- $AX=B$: $X=A^{-1}B$ (from the left). $XA=B$: $X=BA^{-1}$ (from the right).
- **Orthogonal:** $A^{-1}=A^T$: no work at all.
- If $A^2-3A+5I=O$: $A(3I-A)=5I$, so $A^{-1}=\dfrac15(3I-A)$.
- Only one inverse: $B=B(AC)=(BA)C=C$.

</details>

> 🟡 **Key idea:** The inverse undoes the last step first.

> 🟢 **Tip:** Always check with one multiplication.

> 🔴 **Careful:** Never mix row and column steps when you look for the inverse. $(A+B)^{-1}\ne A^{-1}+B^{-1}$.



### ✋ Your turn

$\begin{pmatrix}2&1\cr5&3\end{pmatrix}^{-1}$?

<details><summary>💡 Hint</summary>

$ad-bc=1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\begin{pmatrix}3&-1\cr-5&2\end{pmatrix}}$.

</details>

### 🎓 Exam level

(a) $X\begin{pmatrix}2&1\cr5&3\end{pmatrix}=\begin{pmatrix}1&0\cr1&1\end{pmatrix}$: $X$? (b) $\begin{pmatrix}1&2&0\cr0&1&3\cr0&0&1\end{pmatrix}^{-1}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Inverse from the right. (b) Rows from below.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\begin{pmatrix}1&0\cr1&1\end{pmatrix}\begin{pmatrix}3&-1\cr-5&2\end{pmatrix}=\mathbf{\begin{pmatrix}3&-1\cr-2&1\end{pmatrix}}$.

**(b)** $\mathbf{\begin{pmatrix}1&-2&6\cr0&1&-3\cr0&0&1\end{pmatrix}}$.

**🔍 Test.** (a) Row $2$: $-2\cdot2+5=1$, $-2+3=1$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M14](./02-solved-numericals.md#m14) · [A11](./02-solved-numericals.md#a11) · [P13](./03-practice.md#p13) · [P15](./03-practice.md#p15) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P36](./03-practice.md#p36) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** There is an equation that every $2\times2$ matrix obeys.

---

<a id="4-the-equation-of-a-matrix-che"></a>
## 🤿 7. Every matrix solves its own equation

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** trace $t=a+d$, $D=ad-bc$.<br>
**The next question:** how do you get $A^{10}$ without ten multiplications?

🎬 Row after row: every power is some $A$ plus some $I$.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Powers come down to A and I">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Cayley Hamilton">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $A^2-tA+D\cdot I=O$ for every $2\times2$ matrix.

**Step 2.** So $A^2=tA-D\cdot I$: every square can be replaced.

**Step 3.** $A^3=tA^2-DA$, replace again, and so on.

**Step 4.** Inverse: $A^{-1}=\dfrac1D(tI-A)$.

**Step 5.** Large $n$: $x^n=\alpha x+\beta$ at the two solutions of $x^2=tx-D$; then $A^n=\alpha A+\beta I$.

**⭐ Result.** $A^2=(a+d)A-(ad-bc)I$

**📎 Also useful.**

**Checked:**

$$\begin{pmatrix}a&b\cr c&d\end{pmatrix}^2=\begin{pmatrix}a^2+bc&b(a+d)\cr c(a+d)&d^2+bc\end{pmatrix}$$

Take away $(a+d)A$: only $(bc-ad)I$ is left. So $A^2-(a+d)A+(ad-bc)I=O$.

- Trace $0$: $A^2=-D\cdot I$: the square is a scalar matrix.
- $\mathrm{tr}(A^2)=t^2-2D$; $\ \mathrm{tr}(A^3)=t^3-3tD$.
- Two equal solutions $r$: take the derivative, too: $nr^{n-1}=\alpha$.
- $3\times3$: there is such an equation with $A^3$ (next chapter).

</details>

> 🟡 **Key idea:** Trace and $ad-bc$ know everything about the powers.

> 🟢 **Tip:** Given $A^2=5A-6I$ and $A\ne kI$: trace $5$, $D=6$.

> 🔴 **Careful:** $f(A)=A^2+3$ has to be written $A^2+3I$.



### ✋ Your turn

$A=\begin{pmatrix}2&3\cr1&4\end{pmatrix}$: $A^2=pA+qI$?

<details><summary>💡 Hint</summary>

$t=6$, $D=5$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{p=6,\ q=-5}$.

</details>

### 🎓 Exam level

$A=\begin{pmatrix}2&1\cr1&2\end{pmatrix}$: (a) $A^3$, (b) $A^{-1}$, (c) top right number of $A^{10}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$t=4$, $D=3$: $x=1,3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $13A-12I=\mathbf{\begin{pmatrix}14&13\cr13&14\end{pmatrix}}$.

**(b)** $\dfrac13(4I-A)=\mathbf{\dfrac13\begin{pmatrix}2&-1\cr-1&2\end{pmatrix}}$.

**(c)** $\alpha+\beta=1$, $3\alpha+\beta=3^{10}$: $\alpha=\dfrac{59049-1}2=\mathbf{29524}$.

**🔍 Test.** For $n=3$: $\dfrac{27-1}2=13$. Right.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9) · [A2](./02-solved-numericals.md#a2) · [A13](./02-solved-numericals.md#a13) · [P26](./03-practice.md#p26) · [P28](./03-practice.md#p28) · [P33](./03-practice.md#p33) · [JM2](./06-iit-jee.md#jm2) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Some matrices make powers even easier.

---

<a id="powers"></a>
## 🤿 8. Large powers and special matrices

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $A^2$, $A^3$, patterns.<br>
**The next question:** how do you find $A^{2027}$?

🎬 Pushing adds up, turning adds angles, flattening works only once.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Three kinds of powers">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Shear, rotation, projection">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Push:** $\begin{pmatrix}1&a\cr0&1\end{pmatrix}^n=\begin{pmatrix}1&na\cr0&1\end{pmatrix}$. **Turn:** angle $n\theta$.

**Step 2.** **Diagonal:** each number to the power $n$.

**Step 3.** **Idempotent** $A^2=A$: $A^n=A$. **Involutory** $A^2=I$: $A^{-1}=A$.

**Step 4.** **Nilpotent** $N^k=O$: $(I+N)^n$ stops after a few terms.

**Step 5.** $Q=PAP^T$ with $PP^T=I$: $Q^n=PA^nP^T$: the middle parts cancel.

**⭐ Result.** $(I+N)^n=I+nN+\dfrac{n(n-1)}2N^2+\ldots$

**📎 Also useful.**

| Name | Rule | Then |
|---|---|---|
| idempotent | $A^2=A$ | $(I+A)^n=I+(2^n-1)A$ |
| involutory | $A^2=I$ | even powers $I$, odd powers $A$ |
| nilpotent | $A^k=O$ | $(I-A)^{-1}=I+A+\ldots+A^{k-1}$ |
| orthogonal | $AA^T=I$ | $A^{-1}=A^T$ |

- Method: find $A^2$ and $A^3$, guess the pattern, prove it with one more step.
- All numbers $1$, order $n$: $J^2=nJ$, so $J^k=n^{k-1}J$.
- The binomial theorem works because $I$ commutes with everything.

</details>

> 🟡 **Key idea:** Look for $I$, $O$, $A$ or $kA$ among the first powers.

> 🟢 **Tip:** Number on the diagonal all $k$? Write $A=kI+N$.

> 🔴 **Careful:** $A^2=O$ does not mean $A=O$. $A^2=I$ does not mean $A=\pm I$.



### ✋ Your turn

$\begin{pmatrix}1&3\cr0&1\end{pmatrix}^{20}$?

<details><summary>💡 Hint</summary>

$20\cdot3$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\begin{pmatrix}1&60\cr0&1\end{pmatrix}}$.

</details>

### 🎓 Exam level

(a) $\begin{pmatrix}2&1\cr0&2\end{pmatrix}^{10}$? (b) $A^2=A$: $(I+A)^7-7A$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $2I+N$. (b) Binomial.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2^{10}I+10\cdot2^9N=\mathbf{\begin{pmatrix}1024&5120\cr0&1024\end{pmatrix}}$.

**(b)** $I+127A-7A=\mathbf{I+120A}$.

**🔍 Test.** (a) $n=2$: $4I+4N=\begin{pmatrix}4&4\cr0&4\end{pmatrix}$. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M8](./02-solved-numericals.md#m8) · [M13](./02-solved-numericals.md#m13) · [A1](./02-solved-numericals.md#a1) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [A10](./02-solved-numericals.md#a10) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P32](./03-practice.md#p32) · [P35](./03-practice.md#p35) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [JM1](./06-iit-jee.md#jm1) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA3](./06-iit-jee.md#ja3) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Where do matrices work every night?

---

<a id="matrices-in-the-sky"></a>
## 🤿 9. Matrices in the sky and on the screen

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** turn matrix, powers.<br>
**The next question:** what are matrices good for outside the exam?

🎬 Between two photos the camera has turned a little. One matrix puts all stars back.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A turned camera">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Turned star photo">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A **photo** is a matrix: each pixel one number (colour: three matrices).

**Step 2.** A turned camera: multiply each star position by $R^T$: turned back.

**Step 3.** **Games and films:** every movement on the screen is a matrix, many millions of points each second.

**Step 4.** **Step by step:** state tomorrow $=P\cdot$ state today; after $n$ days: $P^n$.

**Step 5.** Rabbits: $\begin{pmatrix}1&1\cr1&0\end{pmatrix}^n$ contains the Fibonacci numbers.

**⭐ Result.** $\begin{pmatrix}1&1\cr1&0\end{pmatrix}^n=\begin{pmatrix}F_{n+1}&F_n\cr F_n&F_{n-1}\end{pmatrix}$

**📎 Also useful.**

- Hundreds of turned and stacked photos show galaxies that no single photo shows.
- Neural networks are, for the most part, long chains of matrix products.
- Space probes store their position as a turn matrix (or a shorter form of it).
- **Weather toy:** after Sun: $0.9$ Sun; after rain: $0.5$ Sun: $P=\begin{pmatrix}0.9&0.5\cr0.1&0.5\end{pmatrix}$. For large $n$ both columns of $P^n$ approach $\left(\frac56,\frac16\right)$: the beginning is forgotten.

</details>

> 🟡 **Key idea:** A matrix is a movement, a photo or a step in time.

> 🟢 **Tip:** Turn matrices: test with the length: $x^2+y^2$ must stay.

> 🔴 **Careful:** In $P$ each **column** adds up to $1$.



### ✋ Your turn

A grey photo has $4000$ rows and $6000$ columns. How many numbers?

<details><summary>💡 Hint</summary>

$mn$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{24}$ **million**.

</details>

### 🎓 Exam level

(a) $R=\begin{pmatrix}0.8&-0.6\cr0.6&0.8\end{pmatrix}$. A star stands at $(10,5)$ in the turned photo. Where was it before? (b) Weather toy: today rain. Chance of Sun the day after tomorrow?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $R^{-1}=R^T$. (b) $P^2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(0.8\cdot10+0.6\cdot5,\ -0.6\cdot10+0.8\cdot5)=\mathbf{(11,-2)}$.

**(b)** Tomorrow $(0.5,0.5)$; then $0.9\cdot0.5+0.5\cdot0.5=\mathbf{0.7}$.

**🔍 Test.** (a) $100+25=121+4$. Right.

</details>

🎯 **More of this kind:** [A12](./02-solved-numericals.md#a12)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Row times column | 1, 2, 3, 4 | The order matters; the mirror and the inverse turn it round. |
| A matrix is a movement | 5, 6, 9 | The columns show where the arrows go; the inverse takes them back. |
| Powers | 7, 8 | Own equation, or a pattern among $A^2$ and $A^3$. |

### 🏁 The last dive

Let $A=\begin{pmatrix}3&1\cr-1&1\end{pmatrix}$. (a) Trace, $ad-bc$ and the own equation? (b) $A^{-1}$? (c) Write $A=2I+N$. What is $N^2$? (d) $A^n$, and $A^{10}$? (e) Symmetric and skew part of $A$? (f) $\mathrm{tr}(AA^T)$? (g) Find $X$ with $XA=\begin{pmatrix}4&0\cr0&4\end{pmatrix}$.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Depth 7.
2. Depth 6, or from the own equation.
3. Multiply $N$ with itself.
4. Binomial theorem stops (depth 8).
5. Mean with the mirror (depth 4).
6. Sum of the squares.
7. Inverse from the right (depth 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $t=4$, $D=4$: $A^2-4A+4I=O$.

**(b)** $\mathbf{\dfrac14\begin{pmatrix}1&-1\cr1&3\end{pmatrix}}$.

**(c)** $N=\begin{pmatrix}1&1\cr-1&-1\end{pmatrix}$, $N^2=\mathbf O$: that is $(A-2I)^2=O$.

**(d)** $A^n=2^nI+n2^{n-1}N$. $A^{10}=1024I+5120N=\mathbf{\begin{pmatrix}6144&5120\cr-5120&-4096\end{pmatrix}}$.

**(e)** $\mathbf{\begin{pmatrix}3&0\cr0&1\end{pmatrix}+\begin{pmatrix}0&1\cr-1&0\end{pmatrix}}$.

**(f)** $9+1+1+1=\mathbf{12}$.

**(g)** $X=4A^{-1}=\mathbf{\begin{pmatrix}1&-1\cr1&3\end{pmatrix}}$.

**🔍 Does it make sense?** (d) $n=2$: $4I+4N=\begin{pmatrix}8&4\cr-4&0\end{pmatrix}$, and $A^2=\begin{pmatrix}9-1&3+1\cr-3-1&-1+1\end{pmatrix}$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The cartoon studio](https://namansinghpatel.github.io/JEE-Forge/play/matrices.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Order** of the result: $m\times p$?
- Order of the **factors** kept?
- Inverse: **multiplied back**?
- $3$ or $3I$?
- Power: tested with $n=2$?

</details>

> 🟢 **Tip:** Product: check one element in a second way, or compare $\mathrm{tr}(AB)$ and $\mathrm{tr}(BA)$.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $(A+B)^2=A^2+2AB+B^2$ only if $AB=BA$.
> - [ ] $A^2=O$ does not mean $A=O$. $A^2=I$ does not mean $A=\pm I$.
> - [ ] $X$ in $AX=B$: $A^{-1}B$; in $XA=B$: $BA^{-1}$.
> - [ ] $(AB)^2=ABAB$, not $A^2B^2$.
> - [ ] $f(A)=A^2+3$: write $3I$.
> - [ ] Skew: diagonal zero.
> - [ ] Never mix row and column steps when you look for the inverse.
> - [ ] $(A+B)^{-1}\ne A^{-1}+B^{-1}$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
