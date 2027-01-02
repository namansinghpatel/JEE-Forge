# Determinants — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\lvert A\rvert$ is a number, $A$ is a table. $A_{ij}$: cofactor. $\Delta$: determinant of a system.

> 🎮 **Play the chapter:** [The crystal cave](https://namansinghpatel.github.io/JEE-Forge/play/determinants.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The number is an area](#1-what-does-the-number-mean)
2. [Cross out and go on](#expansion)
3. [Moves that save work](#properties)
4. [Equal rows give factors](#standard)
5. [The adjoint and the inverse](#2-why-is-row-times-cofactors-o)
6. [Products and powers](#4-s)
7. [One, none or endless many](#3-all-still-no-solution)
8. [A determinant that moves](#moving)
9. [Determinants in the sky](#determinants-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-what-does-the-number-mean"></a>
## 🤿 1. The number is an area

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** a $2\times2$ matrix moves the plane.<br>
**The next question:** what does $ad-bc$ tell you?

🎬 The blue side slides parallel to the red one. Base and height stay, so the area stays $5$.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The number is an area">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Determinant as area">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\begin{vmatrix}a&b\cr c&d\end{vmatrix}=ad-bc$: area of the parallelogram of the two rows.

**Step 2.** Order $3$: volume of the box of the three rows.

**Step 3.** **Sign:** minus means the figure was mirrored.

**Step 4.** **Zero:** pressed flat.

**Step 5.** Triangle: half of it; three points on one line: $0$.

**⭐ Result.** area $=\dfrac12\left\lvert\begin{vmatrix}x_1&y_1&1\cr x_2&y_2&1\cr x_3&y_3&1\end{vmatrix}\right\rvert$

**📎 Also useful.**

- So all properties can be **seen**: a sheared box keeps its volume; a side doubled doubles it.
- **Line through two points:** put $(x,y)$ in the first row and set the determinant $=0$.
- Shorter for triangles: take two side vectors $(x_2-x_1,y_2-y_1)$ and $(x_3-x_1,y_3-y_1)$: half of their $2\times2$ determinant.
- Only square tables have a determinant.

</details>

> 🟡 **Key idea:** Determinant = how large, which way round, or flat.

> 🟢 **Tip:** "Given area" has **two** solutions: $+$ and $-$.

> 🔴 **Careful:** The area is never negative: take the bars.



### ✋ Your turn

Area of the parallelogram of $(3,1)$ and $(1,2)$?

<details><summary>💡 Hint</summary>

$ad-bc$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf5$.

</details>

### 🎓 Exam level

(a) Triangle $(1,2)$, $(4,3)$, $(2,7)$: area? (b) $(k,2)$, $(3,4)$, $(5,8)$ on one line: $k$? (c) Volume of the box of $(1,2,0)$, $(0,1,3)$, $(2,0,1)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Side vectors.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac12|3\cdot5-1\cdot1|=\mathbf7$.

**(b)** $(3-k)\cdot4-2\cdot2=0$: $k=\mathbf2$.

**(c)** $1(1-0)-2(0-6)=\mathbf{13}$.

**🔍 Test.** (b) slope $2$ everywhere. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [P6](./03-practice.md#p6) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P22](./03-practice.md#p22) · [P27](./03-practice.md#p27) · [A4](./02-solved-numericals.md#a4)

⬇️ **Why go deeper?** For order $2$ it is easy. How do you calculate order $3$?

---

<a id="expansion"></a>
## 🤿 2. Cross out and go on

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $2\times2$ determinants.<br>
**The next question:** how does one get from order $3$ to order $2$?

🎬 Each number of the first row is multiplied with the small determinant that remains.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Cross out and go on">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Expansion along a row">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Minor** $M_{ij}$: cross out row $i$ and column $j$.

**Step 2.** **Cofactor** $A_{ij}=(-1)^{i+j}M_{ij}$: sign pattern $+-+$, $-+-$, $+-+$.

**Step 3.** Row times its own cofactors: $\Delta$.

**Step 4.** Any row, any column: always the same value.

**Step 5.** So choose the line with the most zeros.

**⭐ Result.** $\Delta=a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}$

**📎 Also useful.**

- Along the first row: $a_1\begin{vmatrix}b_2&b_3\cr c_2&c_3\end{vmatrix}-a_2\begin{vmatrix}b_1&b_3\cr c_1&c_3\end{vmatrix}+a_3\begin{vmatrix}b_1&b_2\cr c_1&c_2\end{vmatrix}$.
- Triangular matrix: product of the diagonal.
- $\Delta$ is a sum of six products: in each one number from every row and every column.
- "All numbers $0$ or $1$" or "$\pm1$": largest value $2$ or $4$ for order $3$.

</details>

> 🟡 **Key idea:** Number $\cdot$ sign $\cdot$ what is left.

> 🟢 **Tip:** First make zeros (next depth), then expand.

> 🔴 **Careful:** Do not forget the minus in the middle.



### ✋ Your turn

$\begin{vmatrix}2&3\cr-1&4\end{vmatrix}$?

<details><summary>💡 Hint</summary>

$8-(-3)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{11}$.

</details>

### 🎓 Exam level

$\begin{vmatrix}2&0&1\cr3&-1&4\cr1&5&2\end{vmatrix}$: value along row $1$ and along column $2$; the cofactor $A_{23}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two ways.

</details>

<details><summary>✅ <b>Solution</b></summary>

Row $1$: $2(-22)-0+1(16)=\mathbf{-28}$.

Column $2$: $0+(-1)(4-1)-5(8-3)=-3-25=\mathbf{-28}$.

$A_{23}=-(2\cdot5-0\cdot1)=\mathbf{-10}$.

**🔍 Test.** Both ways agree. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P16](./03-practice.md#p16)

⬇️ **Why go deeper?** Six products are a lot of work. Can one simplify first?

---

<a id="properties"></a>
## 🤿 3. Moves that save work

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** expansion, area.<br>
**The next question:** what may you do with the rows?

🎬 Green: pushed, same area. Yellow: one side longer. Red: the two arrows change places, the sign turns.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Four moves and the area">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Row operations and area">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Add $k$ times one row to another: $\Delta$ **stays**.

**Step 2.** One row times $k$: $k\Delta$. So a common factor of **one** row can be pulled out.

**Step 3.** Swap two rows: $-\Delta$.

**Step 4.** Two rows equal or proportional, or a zero row: $0$.

**Step 5.** A row is a sum: sum of two determinants. All this is true for columns, too.

**⭐ Result.** make two zeros in one line, then expand there

**📎 Also useful.**

| Step | $\Delta$ becomes |
|---|---|
| turn over ($A^T$) | $\Delta$ |
| swap two rows | $-\Delta$ |
| one row times $k$ | $k\Delta$ |
| add $k$ times one row to another | $\Delta$ |
| two rows equal or in proportion, a zero row | $0$ |
| a row is a sum | sum of two determinants |

**Order of work:** 1. Look for equal or proportional rows and common factors. 2. Add all columns: often a common factor comes out. 3. Make two zeros in one line, expand there.

</details>

> 🟡 **Key idea:** Only "add a multiple of another row" is free of charge.

> 🟢 **Tip:** Numbers like $1990,1991,1992$: subtract neighbours first.

> 🔴 **Careful:** $R_1\to2R_1+R_2$ **doubles** $\Delta$. Two steps in one line: do not use an old row that has just changed.



### ✋ Your turn

$\lvert A\rvert=5$. Swap two rows, then double one row. Value?

<details><summary>💡 Hint</summary>

$-1$, then $2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-10}$.

</details>

### 🎓 Exam level

$\begin{vmatrix}a&b&c\cr d&e&f\cr g&h&i\end{vmatrix}=6$. (a) Rows $(2a,2b,2c)$, $(d+3a,\ldots)$, $(g,h,i)$? (b) First and last row swapped? (c) All nine numbers times $3$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Which move?

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2\cdot6=\mathbf{12}$. **(b)** $\mathbf{-6}$. **(c)** $3^3\cdot6=\mathbf{162}$.

**🔍 Test.** (a) with $I$ in place of the letters: $\begin{vmatrix}2&0&0\cr3&1&0\cr0&0&1\end{vmatrix}=2$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M3](./02-solved-numericals.md#m3) · [M15](./02-solved-numericals.md#m15) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P19](./03-practice.md#p19) · [P24](./03-practice.md#p24) · [P35](./03-practice.md#p35) · [JM5](./06-iit-jee.md#jm5) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** With letters the moves show something beautiful: factors.

---

<a id="standard"></a>
## 🤿 4. Equal rows give factors

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** two equal rows: $0$.<br>
**The next question:** how do you factor a determinant without expanding?

🎬 When $x$ becomes $1$ or $3$, two rows are equal, and the curve crosses zero.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Equal rows give the factors">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Vandermonde determinant">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Put $x=a$: two rows equal? Then $(x-a)$ is a factor.

**Step 2.** Count the degree: you know how many factors there must be.

**Step 3.** The last number factor: compare one term.

**Step 4.** All row sums equal: add the columns, pull the sum out.

**Step 5.** Know the four standard determinants by sight.

**⭐ Result.** $\begin{vmatrix}1&a&a^2\cr1&b&b^2\cr1&c&c^2\end{vmatrix}=(a-b)(b-c)(c-a)$

**📎 Also useful.**

| | Value |
|---|---|
| $\begin{vmatrix}1&a&a^3\cr 1&b&b^3\cr 1&c&c^3\end{vmatrix}$ | $(a-b)(b-c)(c-a)(a+b+c)$ |
| $\begin{vmatrix}a&b&c\cr b&c&a\cr c&a&b\end{vmatrix}$ | $-(a^3+b^3+c^3-3abc)$ |
| $\begin{vmatrix}1+a&1&1\cr 1&1+b&1\cr 1&1&1+c\end{vmatrix}$ | $abc\left(1+\frac1a+\frac1b+\frac1c\right)$ |
| $\begin{vmatrix}x&a&a\cr a&x&a\cr a&a&x\end{vmatrix}$ | $(x+2a)(x-a)^2$ |

**Reading a product:** numbers like $\cos(A-P)$ or $1+\alpha^i\beta^j$ are sums of products: write $\Delta=\lvert M\rvert\cdot\lvert N\rvert$. If the sums have only two terms, one column is $0$: $\Delta=0$.

</details>

> 🟡 **Key idea:** Zeros give factors, just as with polynomials.

> 🟢 **Tip:** Test a formula with small numbers, for example $a=0$, $b=1$, $c=2$.

> 🔴 **Careful:** $(a-b)(b-c)(c-a)$: mind the order, the sign depends on it.



### ✋ Your turn

Value of $\begin{vmatrix}1&1&1\cr1&2&4\cr1&4&16\end{vmatrix}$?

<details><summary>💡 Hint</summary>

$a,b,c=1,2,4$.

</details>

<details><summary>✅ Answer</summary>

$(-1)(-2)(3)=\mathbf6$.

</details>

### 🎓 Exam level

(a) Solve $\begin{vmatrix}x&2&2\cr2&x&2\cr2&2&x\end{vmatrix}=0$. (b) $\begin{vmatrix}2&1&1\cr1&3&1\cr1&1&4\end{vmatrix}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Table.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(x+4)(x-2)^2=0$: $x=\mathbf{-4}$ or $\mathbf2$.

**(b)** $a,b,c=1,2,3$: $6\left(1+1+\frac12+\frac13\right)=\mathbf{17}$.

**🔍 Test.** (b) directly: $2\cdot11-3-2=17$. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M7](./02-solved-numericals.md#m7) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A8](./02-solved-numericals.md#a8) · [P18](./03-practice.md#p18) · [P20](./03-practice.md#p20) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P39](./03-practice.md#p39) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** The cofactors can do more: they build the inverse.

---

<a id="2-why-is-row-times-cofactors-o"></a>
## 🤿 5. The adjoint and the inverse

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** cofactors.<br>
**The next question:** how do you get the inverse of a $3\times3$ matrix?

🎬 On the diagonal always $13$, everywhere else $0$.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Row times cofactors">

<img src="./assets/deep/depth5.webp" width="600" alt="5. A times adj A">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Calculate all nine cofactors with their signs.

**Step 2.** Write them in a matrix and **turn it over**: $\mathrm{adj}\thinspace A$.

**Step 3.** $A\thinspace(\mathrm{adj}\thinspace A)=\lvert A\rvert I$.

**Step 4.** So $A^{-1}=\dfrac{\mathrm{adj}\thinspace A}{\lvert A\rvert}$.

**Step 5.** $\lvert A\rvert=0$: **singular**, no inverse.

**⭐ Result.** $A^{-1}=\dfrac1{\lvert A\rvert}\thinspace\mathrm{adj}\thinspace A$

**📎 Also useful.**

**Why is "row times cofactors of another row" zero?** It is the expansion of a determinant in which that other row is replaced by the first one. Two equal rows: $0$. That is why $A\thinspace \mathrm{adj}A$ has zeros outside the diagonal.

- $2\times2$: $\mathrm{adj}\begin{pmatrix}a&b\cr c&d\end{pmatrix}=\begin{pmatrix}d&-b\cr -c&a\end{pmatrix}$.
- **Backwards:** given $\mathrm{adj}\thinspace A$: first $\lvert A\rvert=\pm\sqrt{\lvert\mathrm{adj}\thinspace A\rvert}$ (order $3$), then $A=\lvert A\rvert(\mathrm{adj}\thinspace A)^{-1}$.

</details>

> 🟡 **Key idea:** Cofactors, turn over, divide.

> 🟢 **Tip:** Check one row: row $1$ of $A$ times column $2$ of adj must be $0$.

> 🔴 **Careful:** adj: cofactors **with sign**, then **turned over**. Most mistakes are here.



### ✋ Your turn

$\mathrm{adj}\begin{pmatrix}2&1\cr5&3\end{pmatrix}$?

<details><summary>💡 Hint</summary>

Swap, minus.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\begin{pmatrix}3&-1\cr-5&2\end{pmatrix}}$.

</details>

### 🎓 Exam level

$A=\begin{pmatrix}1&2&0\cr0&1&3\cr2&0&1\end{pmatrix}$: $\mathrm{adj}\thinspace A$ and $A^{-1}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Nine small determinants.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\lvert A\rvert=13$. Cofactors by rows: $1,6,-2$; $-2,1,4$; $6,-3,1$. Turned over:

$\mathrm{adj}\thinspace A=\mathbf{\begin{pmatrix}1&-2&6\cr6&1&-3\cr-2&4&1\end{pmatrix}}$, $A^{-1}=\dfrac1{13}\mathrm{adj}\thinspace A$.

**🔍 Test.** Row $1$ $\cdot$ column $1$: $1+12=13$; row $1$ $\cdot$ column $2$: $-2+2=0$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M4](./02-solved-numericals.md#m4) · [M13](./02-solved-numericals.md#m13) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P17](./03-practice.md#p17) · [P23](./03-practice.md#p23) · [P25](./03-practice.md#p25) · [JM2](./06-iit-jee.md#jm2) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** What happens to the number when matrices are multiplied?

---

<a id="4-s"></a>
## 🤿 6. Products and powers

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** determinant = enlarging factor.<br>
**The next question:** what are $\lvert AB\rvert$, $\lvert kA\rvert$, $\lvert\mathrm{adj}\thinspace A\rvert$?

🎬 Every side twice as long: eight times the volume.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Each side twice as long">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Scaling a box">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\lvert AB\rvert=\lvert A\rvert\lvert B\rvert$: factors multiply.

**Step 2.** $\lvert kA\rvert=k^n\lvert A\rvert$: **every** row gives one $k$.

**Step 3.** $\lvert A^{-1}\rvert=\dfrac1{\lvert A\rvert}$, $\lvert A^m\rvert=\lvert A\rvert^m$, $\lvert A^T\rvert=\lvert A\rvert$.

**Step 4.** $\lvert\mathrm{adj}\thinspace A\rvert=\lvert A\rvert^{n-1}$.

**Step 5.** Long chains: from inside to outside, each number $k$ gives $k^n$.

**⭐ Result.** $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert=\lvert A\rvert^{(n-1)^2}$

**📎 Also useful.**

**Why** $\lvert\mathrm{adj}A\rvert=\lvert A\rvert^{n-1}$: $\lvert A\rvert\lvert\mathrm{adj}A\rvert=\lvert\thinspace\lvert A\rvert I\thinspace\rvert=\lvert A\rvert^n$. Divide.

- $\mathrm{adj}(kA)=k^{n-1}\mathrm{adj}\thinspace A$, $\ \mathrm{adj}(AB)=\mathrm{adj}B\thinspace\mathrm{adj}A$.
- $\mathrm{adj}(\mathrm{adj}\thinspace A)=\lvert A\rvert^{n-2}A$.
- Orthogonal matrix: $\lvert A\rvert=\pm1$.
- $\lvert A+B\rvert$: no rule. Try to write it as a product.

</details>

> 🟡 **Key idea:** A determinant is a number: inside another determinant it comes out with the power $n$.

> 🟢 **Tip:** Write down the order $n$ before you begin.

> 🔴 **Careful:** $\lvert kA\rvert=k^3\lvert A\rvert$ for order $3$, not $k\lvert A\rvert$.



### ✋ Your turn

Order $3$, $\lvert A\rvert=3$: $\lvert2A\rvert$ and $\lvert\mathrm{adj}\thinspace A\rvert$?

<details><summary>💡 Hint</summary>

$2^3$; square.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{24}$ and $\mathbf9$.

</details>

### 🎓 Exam level

Order $3$, $\lvert A\rvert=2$: (a) $\lvert\mathrm{adj}(3A)\rvert$, (b) $\lvert3A^{-1}\rvert$, (c) $\lvert\mathrm{adj}(\mathrm{adj}\thinspace A)\rvert$, (d) $\lvert2A^2A^T\rvert$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Inside to outside.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\lvert3A\rvert^2=54^2=\mathbf{2916}$. **(b)** $\dfrac{27}2$. **(c)** $2^4=\mathbf{16}$. **(d)** $8\cdot4\cdot2=\mathbf{64}$.

**🔍 Test.** (a) other way: $\mathrm{adj}(3A)=9\thinspace\mathrm{adj}\thinspace A$: $9^3\cdot4=2916$. Right.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A10](./02-solved-numericals.md#a10) · [P7](./03-practice.md#p7) · [P10](./03-practice.md#p10) · [P21](./03-practice.md#p21) · [P33](./03-practice.md#p33) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JM1](./06-iit-jee.md#jm1) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JA4](./06-iit-jee.md#ja4) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** The old question behind all this: solving equations.

---

<a id="3-all-still-no-solution"></a>
## 🤿 7. One, none or endless many

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $AX=B$, inverse.<br>
**The next question:** how many solutions has a system of three equations?

🎬 Each equation is a wall. Three walls meet in a point, in a line, or not at all.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Three walls">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Three planes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\Delta\ne0$: **exactly one** solution, $X=A^{-1}B$.

**Step 2.** **Cramer:** $x=\dfrac{\Delta_1}\Delta$; in $\Delta_1$ the first column is replaced by $B$.

**Step 3.** $\Delta=0$ and some $\Delta_i\ne0$: **none**.

**Step 4.** $\Delta=0$ and all $\Delta_i=0$: endless many **or none**: look at the equations.

**Step 5.** Right side zero: $(0,0,0)$ always; **another** solution $\iff\Delta=0$.

**⭐ Result.** first $\Delta=0$ gives $\lambda$, then comparing gives $\mu$

**📎 Also useful.**

**$\Delta=0$, all $\Delta_i=0$: still no solution?** $x+y+z=1$, $x+y+z=2$, $x+y+z=3$: all four determinants are $0$, but there is no solution (parallel planes).

| | Solutions |
|---|---|
| $\Delta\ne0$ | exactly one |
| $\Delta=0$, some $\Delta_i\ne0$ | none |
| $\Delta=0$, all $\Delta_i=0$ | infinitely many **or none**: check |

- **Two parameters:** $\Delta=0$ gives $\lambda$. Put it in. Is one left side a combination of the others? Then the right side must be the same combination: $\mu$.
- "Consistent" means: at least one solution.

</details>

> 🟡 **Key idea:** $\Delta$ decides: unique or not.

> 🟢 **Tip:** With numbers, elimination is often faster than Cramer.

> 🔴 **Careful:** $\Delta=0$ does not mean "no solution".



### ✋ Your turn

$2x+3y=8$, $x-y=-1$: Cramer?

<details><summary>💡 Hint</summary>

$\Delta=-5$.

</details>

<details><summary>✅ Answer</summary>

$x=\dfrac{-5}{-5}=\mathbf1$, $y=\dfrac{-10}{-5}=\mathbf2$.

</details>

### 🎓 Exam level

$x+y+z=6$, $x+2y+3z=10$, $x+2y+\lambda z=\mu$: when (a) one, (b) no, (c) endless many solutions? (d) Solve for $\lambda=5$, $\mu=14$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\Delta=\lambda-3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{\lambda\ne3}$. **(b)** $\mathbf{\lambda=3,\ \mu\ne10}$. **(c)** $\mathbf{\lambda=3,\ \mu=10}$: the last two equations are the same.

**(d)** Third minus second: $2z=4$: $z=2$; second minus first: $y+2z=4$: $y=0$; $x=4$: $\mathbf{(4,0,2)}$.

**🔍 Test.** $4+0+10=14$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M5](./02-solved-numericals.md#m5) · [M14](./02-solved-numericals.md#m14) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P42](./03-practice.md#p42) · [P45](./03-practice.md#p45) · [A13](./02-solved-numericals.md#a13) · [JM3](./06-iit-jee.md#jm3) · [JM9](./06-iit-jee.md#jm9) · [JA3](./06-iit-jee.md#ja3) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** What if the numbers themselves begin to move?

---

<a id="moving"></a>
## 🤿 8. A determinant that moves

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** derivative, sums.<br>
**The next question:** how do you differentiate or add determinants?

🎬 In each of the three determinants only one row is differentiated.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: One row at a time">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Derivative of a determinant">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Derivative:** one row at a time, add the three determinants.

**Step 2.** $\sum_r$ or $\int$: may go inside if only **one** row (column) contains $r$ or $x$.

**Step 3.** **Skew, odd order:** $\lvert A\rvert=0$. Even order: a perfect square.

**Step 4.** With $\omega$: add the columns, $1+\omega+\omega^2=0$.

**Step 5.** Polynomial in $x$: constant term at $x=0$, coefficient of $x$: $\Delta'(0)$.

**⭐ Result.** $\Delta'=\lvert R_1',R_2,R_3\rvert+\lvert R_1,R_2',R_3\rvert+\lvert R_1,R_2,R_3'\rvert$

**📎 Also useful.**

- **Skew, why:** $\lvert A\rvert=\lvert A^T\rvert=\lvert-A\rvert=(-1)^n\lvert A\rvert$.
- Trigonometric determinants: look for $\sin^2+\cos^2$ by adding columns. Then it is often a product or a single sine.
- Extreme values: first simplify to a function like $a+b\sin2x$.
- Counting matrices from $0$ and $1$ with $\lvert A\rvert=0$: go through the cases of equal or zero rows.

</details>

> 🟡 **Key idea:** A determinant is linear in each row. That is why one row at a time works.

> 🟢 **Tip:** After differentiating, two rows are often equal: that part is $0$.

> 🔴 **Careful:** Derivative: three determinants, not one.



### ✋ Your turn

$\Delta(x)=\begin{vmatrix}x&1\cr x^2&x^3\end{vmatrix}$: $\Delta'(x)$?

<details><summary>💡 Hint</summary>

$x^4-x^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{4x^3-2x}$.

</details>

### 🎓 Exam level

(a) $f(x)=\begin{vmatrix}x&x^2&x^3\cr1&2x&3x^2\cr0&2&6x\end{vmatrix}$: $f'(x)$? (b) $D_r=\begin{vmatrix}2r-1&3\cr n^2&3n\end{vmatrix}$: $\displaystyle\sum_{r=1}^nD_r$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Equal rows! (b) Only row $1$ contains $r$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Derivative of row $1$ = row $2$, of row $2$ = row $3$: both $0$. Left: row $3'=(0,0,6)$: $6(2x^2-x^2)=\mathbf{6x^2}$.

**(b)** Sum of row $1$: $(n^2,3n)$ = row $2$: $\mathbf0$.

**🔍 Test.** (a) $f(x)=2x^3$. Right.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8) · [M10](./02-solved-numericals.md#m10) · [A1](./02-solved-numericals.md#a1) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A9](./02-solved-numericals.md#a9) · [A12](./02-solved-numericals.md#a12) · [A14](./02-solved-numericals.md#a14) · [P30](./03-practice.md#p30) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [JM4](./06-iit-jee.md#jm4) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** And where does a flat box find a lost planet?

---

<a id="determinants-in-the-sky"></a>
## 🤿 9. Determinants in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** flat box: $\Delta=0$.<br>
**The next question:** how can a zero determinant help an astronomer?

🎬 Three sightings of a small planet. Sun and orbit lie in one plane.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Three positions in one plane">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Gauss and Ceres">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Seen from Earth you know only the **direction** of a planet, not its distance.

**Step 2.** Its orbit lies in a plane through the Sun.

**Step 3.** So three positions $\vec r_1,\vec r_2,\vec r_3$ (from the Sun) form a flat box: $\lvert r_1\ r_2\ r_3\rvert=0$.

**Step 4.** This is one more equation for the unknown distances.

**Step 5.** In $1801$ the small planet Ceres was lost behind the Sun. Gauss calculated where to look, and there it was.

**⭐ Result.** three vectors in one plane $\iff$ determinant $0$

**📎 Also useful.**

- **Eclipse:** Sun, Moon and Earth (nearly) on one line: in a plane picture the three points have area $0$.
- **Conic through five points:** a determinant of order $6$ set to zero gives the equation of the ellipse. So five sightings fix an orbit.
- **Maps of the sky:** if a map enlarges by a matrix $A$, areas grow by $\lvert A\rvert$; brightness per area is divided by it.

</details>

> 🟡 **Key idea:** "Lies in one plane" and "lies on one line" are zero determinants.

> 🟢 **Tip:** Triangle test for three points: it works for stars on a photo, too.

> 🔴 **Careful:** The vectors must start at the same point, here the Sun.



### ✋ Your turn

Sun $(0,0)$, planets at $(1,2)$ and $(3,6)$: on one line?

<details><summary>💡 Hint</summary>

$1\cdot6-2\cdot3$.

</details>

<details><summary>✅ Answer</summary>

$0$: **yes**.

</details>

### 🎓 Exam level

$\vec r_1=(1,2,1)$, $\vec r_2=(3,1,k)$, $\vec r_3=(-2,1,1)$ belong to one orbit around the Sun at $(0,0,0)$. $k$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Flat box.

</details>

<details><summary>✅ <b>Solution</b></summary>

$1(1-k)-2(3+2k)+1(3+2)=-5k=0$: $k=\mathbf0$.

**🔍 Test.** $\vec r_1-\vec r_3=(3,1,0)=\vec r_2$: really one plane. Right.

</details>

🎯 **More of this kind:** [A11](./02-solved-numericals.md#a11) · [M6](./02-solved-numericals.md#m6)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Area and volume | 1, 3, 6, 9 | Push, stretch, mirror, flatten: every rule can be seen. |
| Calculate cleverly | 2, 4, 8 | Make zeros, find equal rows, one row at a time. |
| Back and solve | 5, 7 | Adjoint over determinant; zero means no way back. |

### 🏁 The last dive

Let $A=\begin{pmatrix}1&1&1\cr1&2&3\cr1&4&\lambda\end{pmatrix}$. (a) $\lvert A\rvert$ as a function of $\lambda$? (b) For which $\lambda$ is $A$ singular? For $\lambda=9$: (c) $\lvert2A\rvert$, $\lvert\mathrm{adj}\thinspace A\rvert$, $\lvert3A^{-1}\rvert$? (d) $\mathrm{adj}\thinspace A$? (e) Solve $AX=(6,14,36)^T$. (f) For $\lambda=7$: for which $\mu$ has $AX=(1,2,\mu)^T$ solutions?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Subtract row $1$, expand (depths 2, 3).
2. Zero (depth 5).
3. Order $3$ (depth 6).
4. Nine cofactors, turn over (depth 5).
5. Elimination (depth 7).
6. Compare the equations (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Rows $(0,1,2)$, $(0,3,\lambda-1)$: $\lambda-1-6=\mathbf{\lambda-7}$.

**(b)** $\mathbf{\lambda=7}$.

**(c)** $\lvert A\rvert=2$: $\mathbf{16}$, $\mathbf4$, $\mathbf{\dfrac{27}2}$.

**(d)** $\mathbf{\begin{pmatrix}6&-5&1\cr-6&8&-2\cr2&-3&1\end{pmatrix}}$.

**(e)** $y+2z=8$, $3y+8z=30$: $z=3$, $y=2$, $x=1$: $\mathbf{(1,2,3)}$.

**(f)** $y+2z=1$ and $3y+6z=\mu-1$: $\mu=\mathbf4$, then endless many.

**🔍 Does it make sense?** (d) Row $1$ of $A$ times column $1$: $6-6+2=2$ ✓ (e) $1+8+27=36$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The crystal cave](https://namansinghpatel.github.io/JEE-Forge/play/determinants.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Order** $n$ noted?
- Sign pattern $+-+$?
- Value checked along a **second** line?
- Row steps: only "add a multiple" is free?
- $\Delta=0$: equations compared?

</details>

> 🟢 **Tip:** Put small numbers in place of the letters, for example $a=0$, $b=1$, $c=2$, and compare.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $\lvert kA\rvert=k^3\lvert A\rvert$ for order $3$, not $k\lvert A\rvert$.
> - [ ] Factor out of **one** row, not of all at once.
> - [ ] $R_1\to2R_1+R_2$ **doubles** $\Delta$.
> - [ ] Two steps in one line: do not use an old row that has just changed.
> - [ ] Area: $\pm$.
> - [ ] adj: cofactors, then **turn over**.
> - [ ] Sign pattern $+-+$, $-+-$, $+-+$.
> - [ ] Derivative: three determinants, not one.
> - [ ] A determinant is a number, a matrix is a table: $\lvert A\rvert=3I$ makes no sense.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
