# Determinants — Learn It Step by Step

> **Start here if the chapter is new for you.** One number tells whether a table is healthy or pressed flat: whether it can be undone, whether equations have one answer, whether three points lie on a line.
> You need only: matrices (Chapter 3) and multiplying with signs.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [One number for a table](#l1) 🎬
2. [The finger that crosses out](#l2) 🎬
3. [What may you do with the rows?](#l3) 🎬
4. [The number you can see](#l4) 🎬
5. [Fast hands](#l5)
6. [Three points](#l6) 🎬
7. [The inverse from cofactors](#l7)
8. [Adjoint of the adjoint](#l8)
9. [Equations: one, none, many](#l9) 🎬
10. [Letters in the equations](#l10)
11. [Zeros tell the factors](#l11) 🎬
12. [Hidden products](#l12)
13. [Determinants in motion](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. One number for a table

![1. One number for a table](./assets/learn/l1.webp)

🎬 **Moving picture.** Red products plus, blue products minus.

![Moving picture: sarrus](./assets/anim/sarrus.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two equations with two unknowns: $ax+by=\ldots$, $cx+dy=\ldots$ Solve them, and below every fraction stands the same thing: $ad-bc$. It decides everything. So it got a name.


**🤔 Think**

1. $2\times2$: down minus up: $ad-bc$.
2. $3\times3$: write the first two columns once more; three products down (plus), three up (minus).
3. Or: along a row: element times small determinant, signs $+-+$.
4. Choose the row or column with most zeros.
5. Only squares have a determinant. It is a number, no table.

**⭐ Result**

$$\boxed{\begin{vmatrix}a&b\cr c&d\end{vmatrix}=ad-bc}$$

**🔍 Test it**

$\begin{vmatrix}1&0\cr 0&1\end{vmatrix}=1$. Correct.

**⚠️ A common wrong idea**

Sarrus for $4\times4$. There are $24$ products, not $8$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many products has a determinant of order $3$? What does each contain?

*Answer:* Six. Each has exactly one element from every row and every column.

**Step 1 (easy).** $\begin{vmatrix}5&-2\cr 3&4\end{vmatrix}$?

*Answer:* $\mathbf{26}$.

**Step 2 (medium).** $\begin{vmatrix}1&2&0\cr 0&3&1\cr 2&0&1\end{vmatrix}$?

*Answer:* $3+4+0-0-0-0=\mathbf7$.

**Step 3 (hard).** $\begin{vmatrix}x&3\cr 3&x\end{vmatrix}=0$?

*Answer:* $\mathbf{\pm3}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--two-by-two) · [B2](./02-solved-numericals.md#b2--three-by-three) · [B3](./02-solved-numericals.md#b3--equal-values) · [P1](./03-practice.md#p1--quick) · [P2](./03-practice.md#p2--triangular) · [P16](./03-practice.md#p16--with-x)

---

<a id="l2"></a>
## 2. The finger that crosses out

![2. The finger that crosses out](./assets/learn/l2.webp)

🎬 **Moving picture.** What the finger does not cover is the minor.

![Moving picture: cof](./assets/anim/cof.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put one finger along a row, another along a column. Four numbers are still free: the minor of the place where the fingers meet.


**🤔 Think**

1. Minor $M_{ij}$: determinant of what is left.
2. Cofactor: $A_{ij}=(-1)^{i+j}M_{ij}$: chessboard of signs.
3. Row times own cofactors: $\Delta$: this **is** the expansion.
4. Row times foreign cofactors: like a determinant with two equal rows: $0$.

**⭐ Result**

$$\boxed{a_{i1}A_{i1}+a_{i2}A_{i2}+a_{i3}A_{i3}=\Delta}$$

**🔍 Test it**

$2\times2$: $a\cdot d+b\cdot(-c)$. Correct.

**⚠️ A common wrong idea**

Forgetting the sign of the **place**; the element has its own sign besides.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the order of the minors one less?

*Answer:* One row and one column are gone.

**Step 1 (easy).** $A_{12}$ in $\begin{vmatrix}1&2\cr 3&4\end{vmatrix}$?

*Answer:* $\mathbf{-3}$.

**Step 2 (medium).** $\begin{vmatrix}2&0&0\cr 7&3&1\cr 8&5&2\end{vmatrix}$ in one line?

*Answer:* $2(6-5)=\mathbf2$.

**Step 3 (hard).** $\Delta=6$. $a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}+a_{11}A_{31}+a_{12}A_{32}+a_{13}A_{33}$?

*Answer:* $6+0=\mathbf6$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--one-cofactor) · [B5](./02-solved-numericals.md#b5--by-the-second-row) · [P3](./03-practice.md#p3--sign) · [P17](./03-practice.md#p17--foreign-cofactors)

---

<a id="l3"></a>
## 3. What may you do with the rows?

![3. What may you do with the rows?](./assets/learn/l3.webp)

🎬 **Moving picture.** The blue side slides along. The area stays.

![Moving picture: shear](./assets/anim/shear.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A pile of cards, pushed crooked: the front looks different, but its area is the same. That is "add a multiple of one row to another".


**🤔 Think**

1. Add $k$ times another row: nothing happens. **Your best tool.**
2. Swap: sign changes.
3. A number may be taken out of **one** row.
4. Equal or proportional rows, zero row: $0$.
5. Turn over: same value. So all this holds for columns.
6. A row that is a sum: two determinants.
7. $R_1\to2R_1+3R_2$ is two steps: first times $2$: $\Delta$ is doubled.

**⭐ Result**

$$\boxed{R_i\to R_i+kR_j:\ \Delta\text{ unchanged}}$$

**🔍 Test it**

$\begin{vmatrix}1&2\cr 3&4\end{vmatrix}=-2$; $R_2-3R_1$: $\begin{vmatrix}1&2\cr 0&-2\end{vmatrix}=-2$. Correct.

**⚠️ A common wrong idea**

$\lvert kA\rvert=k\lvert A\rvert$: every row has the factor: $k^n$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a determinant with two equal rows vanish?

*Answer:* Swap them: nothing changes, but the sign should. Only $0$ is its own opposite.

**Step 1 (easy).** $\begin{vmatrix}3&6\cr 5&7\end{vmatrix}$: take $3$ out.

*Answer:* $3\begin{vmatrix}1&2\cr 5&7\end{vmatrix}=\mathbf{-9}$.

**Step 2 (medium).** $\Delta=4$. All three rows are multiplied by $-1$.

*Answer:* $\mathbf{-4}$.

**Step 3 (hard).** $\begin{vmatrix}43&1&6\cr 35&7&4\cr 17&3&2\end{vmatrix}$ without large numbers?

*Answer:* $C_1-7C_3$: $(1,7,3)=C_2$: $\mathbf0$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--without-expanding) · [B15](./02-solved-numericals.md#b15--look-first) · [P4](./03-practice.md#p4--swap-twice) · [P5](./03-practice.md#p5--double) · [P18](./03-practice.md#p18--three-numbers) · [P19](./03-practice.md#p19--split) · [M1](./02-solved-numericals.md#m1--common-sum)

---

<a id="l4"></a>
## 4. The number you can see

![4. The number you can see](./assets/learn/l4.webp)

🎬 **Moving picture.** Red and blue are the rows. The area between them is the determinant.

![Moving picture: area](./assets/anim/area.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Draw the rows as two arrows. They span a parallelogram. Its area is exactly $\lvert ad-bc\rvert$. If the arrows lie on one line, the area is $0$.


**🤔 Think**

1. Order $2$: area. Order $3$: volume of a box.
2. Sign: blue left of red: plus; else minus.
3. A matrix makes all areas $\lvert\det\rvert$ times as large.
4. First $B$, then $A$: factors multiply: $\lvert AB\rvert=\lvert A\rvert\lvert B\rvert$.
5. Undo: $\frac1{\lvert A\rvert}$. Stretch by $k$ in $n$ directions: $k^n$.

**⭐ Result**

$$\boxed{\lvert AB\rvert=\lvert A\rvert\lvert B\rvert,\qquad\lvert kA\rvert=k^n\lvert A\rvert}$$

**🔍 Test it**

Turning: area stays: $\cos^2\theta+\sin^2\theta=1$. Correct.

**⚠️ A common wrong idea**

$\lvert A+B\rvert=\lvert A\rvert+\lvert B\rvert$: with $A=B=I$: $4$ and $2$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\lvert A\rvert=0$. Can $AB=I$ hold?

*Answer:* No: $0\cdot\lvert B\rvert\ne1$. So no inverse.

**Step 1 (easy).** Order $3$, $\lvert A\rvert=-2$: $\lvert3A\rvert$?

*Answer:* $\mathbf{-54}$.

**Step 2 (medium).** $A$ orthogonal ($AA^T=I$): $\lvert A\rvert$?

*Answer:* $d^2=1$: $\mathbf{\pm1}$.

**Step 3 (hard).** Order $3$, $\lvert A\rvert=2$, $\lvert B\rvert=3$: $\lvert2A^{-1}B^2\rvert$?

*Answer:* $8\cdot\frac12\cdot9=\mathbf{36}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--from-four) · [P7](./03-practice.md#p7--product) · [P21](./03-practice.md#p21--power)

---

<a id="l5"></a>
## 5. Fast hands

![5. Fast hands](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A good player looks at the board before he moves. Three seconds of looking save three minutes of multiplying.


**🤔 Think**

1. Look: equal rows? proportional? all rows with the same sum?
2. Same sum: add the columns: common factor out, a column of ones is left.
3. Subtract rows: two zeros in this column. Expand there.
4. Letters: $a-b$ often comes out.
5. A bad column like $bc,ca,ab$: multiply the rows by $a,b,c$ and divide by $abc$.

**⭐ Result**

$$\boxed{\begin{vmatrix}1&a&a^2\cr 1&b&b^2\cr 1&c&c^2\end{vmatrix}=(a-b)(b-c)(c-a)}$$

**🔍 Test it**

$a=0,b=1,c=2$: $(-1)(-1)(2)=2$; directly $4-2=2$. Correct.

**⚠️ A common wrong idea**

Expanding at once.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you see without calculating that $(a-b)$ is a factor?

*Answer:* For $a=b$ two rows are equal: the value is $0$.

**Step 1 (easy).** $\begin{vmatrix}1&1&1\cr 1&3&1\cr 1&1&5\end{vmatrix}$?

*Answer:* $R_2-R_1$, $R_3-R_1$: $2\cdot4=\mathbf8$.

**Step 2 (medium).** $\begin{vmatrix}1&x&x^2\cr 1&2&4\cr 1&5&25\end{vmatrix}=0$: $x$?

*Answer:* $\mathbf{2,5}$.

**Step 3 (hard).** $\begin{vmatrix}a&b&c\cr b&c&a\cr c&a&b\end{vmatrix}$ with $a+b+c=0$?

*Answer:* Add the columns: $\mathbf0$.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2--three-differences) · [M3](./02-solved-numericals.md#m3--hidden-twin) · [P6](./03-practice.md#p6--same-line) · [P20](./03-practice.md#p20--fast)

---

<a id="l6"></a>
## 6. Three points

![6. Three points](./assets/learn/l6.webp)

🎬 **Moving picture.** On the orange line the number is zero.

![Moving picture: tri](./assets/anim/tri.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three trees. Do they stand in one line? You need no ruler if you know their coordinates: one determinant is enough.


**🤔 Think**

1. Two sides as arrows: half their determinant is the area. Written with three points: a column of ones.
2. Zero: no triangle: one line.
3. Line through two points: a moving point $(x,y)$ in the first row, value $0$.
4. Area given: $\Delta=\pm2F$: two answers.
5. Three lines through one point: determinant of their coefficients $0$ (if no two are parallel).

**⭐ Result**

$$\boxed{F=\frac12\left\lvert\begin{vmatrix}x_1&y_1&1\cr x_2&y_2&1\cr x_3&y_3&1\end{vmatrix}\right\rvert}$$

**🔍 Test it**

$(0,0),(1,0),(0,1)$: $\frac12$. Correct.

**⚠️ A common wrong idea**

A negative area. Take the absolute value.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The determinant of three points is negative. What does it tell?

*Answer:* You walk round them clockwise.

**Step 1 (easy).** Area of $(1,0),(6,0),(4,3)$?

*Answer:* $\mathbf{7.5}$.

**Step 2 (medium).** $(a,2),(3,4),(5,6)$ on one line: $a$?

*Answer:* Slope $1$: $\mathbf1$.

**Step 3 (hard).** Line through $(3,1)$ and $(9,3)$?

*Answer:* $\mathbf{x-3y=0}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--triangle) · [B8](./02-solved-numericals.md#b8--given-area) · [B9](./02-solved-numericals.md#b9--line) · [P8](./03-practice.md#p8--on-a-line) · [P9](./03-practice.md#p9--area) · [P22](./03-practice.md#p22--vertex) · [A11](./02-solved-numericals.md#a11--meet-in-one-point)

---

<a id="l7"></a>
## 7. The inverse from cofactors

![7. The inverse from cofactors](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You know now two facts: own cofactors give $\Delta$, foreign ones $0$. Put all cofactors in a table, turn it over, multiply: $\Delta$ on the diagonal, $0$ elsewhere. This is almost the inverse.


**🤔 Think**

1. All nine cofactors with signs.
2. Turn over: $\mathrm{adj}\thinspace A$.
3. $A\thinspace \mathrm{adj}A=\Delta I$.
4. Divide by $\Delta$: $A^{-1}$. For $\Delta=0$: impossible.
5. Given a product $AB=kI$: $A^{-1}=\frac1kB$ for free.
6. Check one line: $A\cdot A^{-1}$.

**⭐ Result**

$$\boxed{A^{-1}=\frac{\mathrm{adj}\thinspace A}{\lvert A\rvert}}$$

**🔍 Test it**

$2\times2$: cofactors $d,-c,-b,a$, turned over: $\begin{pmatrix}d&-b\cr -c&a\end{pmatrix}$. Correct.

**⚠️ A common wrong idea**

Forgetting to turn over.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $\mathrm{adj}A$ symmetric if $A$ is?

*Answer:* Yes: mirrored places have equal minors and equal signs.

**Step 1 (easy).** Inverse of $\begin{pmatrix}3&1\cr 5&2\end{pmatrix}$?

*Answer:* $\mathbf{\begin{pmatrix}2&-1\cr -5&3\end{pmatrix}}$.

**Step 2 (medium).** $A(\mathrm{adj}A)=\begin{pmatrix}7&0\cr 0&7\end{pmatrix}$: $\lvert A\rvert$?

*Answer:* $\mathbf7$.

**Step 3 (hard).** Inverse of $\begin{pmatrix}1&0&0\cr 2&1&0\cr 3&0&1\end{pmatrix}$?

*Answer:* $\mathbf{\begin{pmatrix}1&0&0\cr -2&1&0\cr -3&0&1\end{pmatrix}}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--adjoint) · [B11](./02-solved-numericals.md#b11--inverse) · [P10](./03-practice.md#p10--singular) · [P11](./03-practice.md#p11--times-adjoint) · [M9](./02-solved-numericals.md#m9--given-product) · [P23](./03-practice.md#p23--undo)

---

<a id="l8"></a>
## 8. Adjoint of the adjoint

![8. Adjoint of the adjoint](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A favourite question in every paper: $\lvert2\thinspace \mathrm{adj}(3\thinspace \mathrm{adj}A)\rvert$. It looks terrible. It is only counting powers, from inside to outside.


**🤔 Think**

1. From $A\thinspace \mathrm{adj}A=\lvert A\rvert I$: determinants: $\lvert A\rvert\cdot\lvert\mathrm{adj}A\rvert=\lvert A\rvert^n$.
2. So $\lvert\mathrm{adj}A\rvert=\lvert A\rvert^{n-1}$. Order $3$: the square.
3. A number $k$ in front of a table: $k^n$ outside the bars.
4. $\mathrm{adj}(kA)=k^{n-1}\mathrm{adj}A$ (each cofactor has $n-1$ factors).
5. $\mathrm{adj}(\mathrm{adj}A)=\lvert A\rvert^{n-2}A$. Order $3$: $\lvert A\rvert A$.
6. Always write $n$ first!

**⭐ Result**

$$\boxed{\lvert\mathrm{adj}A\rvert=\lvert A\rvert^{n-1},\qquad\mathrm{adj}(\mathrm{adj}A)=\lvert A\rvert^{n-2}A}$$

**🔍 Test it**

Order $2$: $\mathrm{adj}(\mathrm{adj}A)=A$: swap twice. Correct.

**⚠️ A common wrong idea**

Using the square also for order $2$ or $4$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\lvert\mathrm{adj}A\rvert=-4$ for a real matrix of order $3$. Possible?

*Answer:* No: it is a square.

**Step 1 (easy).** Order $3$, $\lvert A\rvert=3$: $\lvert\mathrm{adj}A\rvert$?

*Answer:* $\mathbf9$.

**Step 2 (medium).** Order $3$, $\lvert A\rvert=2$: $\lvert2\thinspace \mathrm{adj}(3\thinspace \mathrm{adj}A)\rvert$?

*Answer:* $3\thinspace \mathrm{adj}A$: $27\cdot4=108$; $8\cdot108^2=\mathbf{93\thinspace 312}$.

**Step 3 (hard).** Order $4$, $\lvert A\rvert=2$: $\lvert\mathrm{adj}(\mathrm{adj}A)\rvert$?

*Answer:* $2^{9}=\mathbf{512}$.

</details>

🎯 **More of this kind:** [P12](./03-practice.md#p12--order-two) · [M4](./02-solved-numericals.md#m4--adjoint-numbers) · [M13](./02-solved-numericals.md#m13--back-to-a) · [P24](./03-practice.md#p24--scale-inside) · [P25](./03-practice.md#p25--from-the-adjoint) · [A3](./02-solved-numericals.md#a3--long-chain) · [A10](./02-solved-numericals.md#a10--two-matrices) · [P40](./03-practice.md#p40--twice-adjoint) · [P41](./03-practice.md#p41--factor-in-the-chain)

---

<a id="l9"></a>
## 9. Equations: one, none, many

![9. Equations: one, none, many](./assets/learn/l9.webp)

🎬 **Moving picture.** Watch Δ and the green point.

![Moving picture: lines](./assets/anim/lines.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two straight roads: they cross once, or never, or they are the same road. Nothing else can happen. For equations it is the same.


**🤔 Think**

1. $AX=B$. If $\lvert A\rvert\ne0$: $X=A^{-1}B$: one answer.
2. **Cramer:** put the right side in the place of the column of $x$: $x=\frac{\Delta_1}\Delta$.
3. $\Delta=0$, but some $\Delta_i\ne0$: $0\cdot x=$ something: none.
4. All $0$: many, or (with parallel planes) none: compare the equations.
5. Word problems: name the unknowns, one row for each sentence.

**⭐ Result**

$$\boxed{x=\frac{\Delta_1}\Delta,\ y=\frac{\Delta_2}\Delta,\ z=\frac{\Delta_3}\Delta\qquad(\Delta\ne0)}$$

**🔍 Test it**

$x+y=3$, $x-y=1$: $\Delta=-2$, $\Delta_1=-4$, $\Delta_2=-2$: $(2,1)$. Correct.

**⚠️ A common wrong idea**

"$\Delta=0$: no solution." Perhaps infinitely many.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a linear system have exactly two solutions?

*Answer:* No. With two solutions all points of the line between them are solutions.

**Step 1 (easy).** $3x+2y=7$, $x+y=3$?

*Answer:* $\mathbf{(1,2)}$.

**Step 2 (medium).** $x+2y=4$, $2x+ky=8$: for which $k$ infinitely many?

*Answer:* $\mathbf4$.

**Step 3 (hard).** $x+y+z=6$, $x-y+z=2$, $2x+y-z=1$?

*Answer:* $y=2$, $x+z=4$, $2x-z=-1$: $\mathbf{(1,2,3)}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--cramer) · [B13](./02-solved-numericals.md#b13--three-equations) · [P13](./03-practice.md#p13--one-solution) · [P14](./03-practice.md#p14--how-many) · [M14](./02-solved-numericals.md#m14--at-the-market) · [P26](./03-practice.md#p26--which-is-z) · [P27](./03-practice.md#p27--curve)

---

<a id="l10"></a>
## 10. Letters in the equations

![10. Letters in the equations](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"For which $\lambda$ and $\mu$ …": this question comes nearly every year. It is always the same three steps.


**🤔 Think**

1. $AX=O$: $(0,0,0)$ is always there. More only if $\Delta=0$.
2. $\lambda$, $\mu$: calculate $\Delta$; $\Delta\ne0$: one solution.
3. $\Delta=0$: gives $\lambda$. Put it in, subtract equations until a left side is $0$.
4. Right side then also $0$: many. Not $0$: none.
5. Ratio $x:y:z$: cofactors of one row.

**⭐ Result**

$$\boxed{\Delta=0\ \Rightarrow\ \lambda;\quad\text{left side }0:\ \text{right side }0?\ \Rightarrow\ \mu}$$

**🔍 Test it**

$x+y=1$, $2x+2y=\mu$: $\mu=2$: many, else none. Correct.

**⚠️ A common wrong idea**

Using $\Delta=0$ alone for "infinitely many".

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $AX=O$ has only $(0,0,0)$. What about $AX=B$?

*Answer:* $\Delta\ne0$: exactly one solution for every $B$.

**Step 1 (easy).** $kx+2y=0$, $8x+ky=0$ has more than zero: $k$?

*Answer:* $\mathbf{\pm4}$.

**Step 2 (medium).** $x+y+z=1$, $x+2y+3z=2$, $x+3y+\lambda z=\mu$: infinitely many?

*Answer:* $2R_2-R_1=R_3$: $\mathbf{\lambda=5,\mu=3}$.

**Step 3 (hard).** $x:y:z$ from $x+2y-z=0$, $3x-y+2z=0$?

*Answer:* $(4-1):(-3-2):(-1-6)=\mathbf{3:-5:-7}$.

</details>

🎯 **More of this kind:** [P15](./03-practice.md#p15--only-zero) · [P28](./03-practice.md#p28--condition) · [M5](./02-solved-numericals.md#m5--all-cases) · [M6](./02-solved-numericals.md#m6--more-than-zero) · [A6](./02-solved-numericals.md#a6--angles) · [A13](./02-solved-numericals.md#a13--infinitely-many) · [A14](./02-solved-numericals.md#a14--one-letter) · [P42](./03-practice.md#p42--condition-for-one) · [P44](./03-practice.md#p44--never-zero) · [P45](./03-practice.md#p45--lambda)

---

<a id="l11"></a>
## 11. Zeros tell the factors

![11. Zeros tell the factors](./assets/learn/l11.webp)

🎬 **Moving picture.** When two rows are equal, the curve crosses the axis.

![Moving picture: root](./assets/anim/root.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A lock with a letter $x$ in it. For $x=1$ two rows are twins: value $0$. For $x=3$ also. So the value must be a number times $(x-1)(x-3)$. The number comes from one simple test.


**🤔 Think**

1. $x=a$ makes two rows equal: factor $(x-a)$.
2. Three rows equal at $x=a$: $(x-a)^2$.
3. Count the degree: how many factors are there in all?
4. The last number: put in an easy $x$ or compare the highest power.
5. Learn four standard ones by heart (formula sheet).

**⭐ Result**

$$\boxed{\begin{vmatrix}x&a&a\cr a&x&a\cr a&a&x\end{vmatrix}=(x+2a)(x-a)^2}$$

**🔍 Test it**

$a=0$: $x^3$. Correct.

**⚠️ A common wrong idea**

Forgetting the number in front.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $\begin{vmatrix}a&b&c\cr b&c&a\cr c&a&b\end{vmatrix}$ never positive for positive $a,b,c$?

*Answer:* $a^3+b^3+c^3\ge3abc$.

**Step 1 (easy).** $\begin{vmatrix}4&1&1\cr 1&4&1\cr 1&1&4\end{vmatrix}$?

*Answer:* $6\cdot9=\mathbf{54}$.

**Step 2 (medium).** $\begin{vmatrix}1&1&1\cr a&b&c\cr a^3&b^3&c^3\end{vmatrix}$ for $a+b+c=0$?

*Answer:* $\mathbf0$.

**Step 3 (hard).** $\begin{vmatrix}x&1&1\cr 1&x&1\cr 1&1&x\end{vmatrix}=0$?

*Answer:* $\mathbf{1,-2}$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--one-root-is-known) · [M10](./02-solved-numericals.md#m10--sign) · [M11](./02-solved-numericals.md#m11--ones-and-more) · [P29](./03-practice.md#p29--with-cubes) · [P31](./03-practice.md#p31--same-letters) · [P32](./03-practice.md#p32--reciprocals) · [A8](./02-solved-numericals.md#a8--perfect-cube)

---

<a id="l12"></a>
## 12. Hidden products

![12. Hidden products](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A strange table full of cosines. But each element is "something from its row times something from its column". Then the table is a product, and determinants of products are easy.


**🤔 Think**

1. $\cos(A-P)=\cos A\cos P+\sin A\sin P+0$: row of $M$ times column of $N$.
2. $\Delta=\lvert M\rvert\lvert N\rvert$. Two terms, order $3$: a zero column: $0$.
3. $1+\alpha^i\alpha^j+\beta^i\beta^j$: $M\cdot M^T$: a square.
4. **Skew:** $\lvert A\rvert=\lvert A^T\rvert=\lvert-A\rvert=(-1)^n\lvert A\rvert$: odd $n$: $0$.
5. **$\omega$:** $1+\omega+\omega^2=0$, $\omega^3=1$: make the powers small, add the columns.

**⭐ Result**

$$\boxed{\Delta=\lvert M\rvert\lvert N\rvert,\qquad\text{skew, odd order}:0}$$

**🔍 Test it**

$\begin{vmatrix}0&a\cr -a&0\end{vmatrix}=a^2$: even order: a square. Correct.

**⚠️ A common wrong idea**

Expanding twelve cosines.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Order $3$, elements $a_ib_j$: value?

*Answer:* All rows are proportional: $0$.

**Step 1 (easy).** $\begin{vmatrix}0&2&-3\cr -2&0&4\cr 3&-4&0\end{vmatrix}$?

*Answer:* $\mathbf0$.

**Step 2 (medium).** $\begin{vmatrix}1&\omega\cr \omega^2&1\end{vmatrix}$?

*Answer:* $1-\omega^3=\mathbf0$.

**Step 3 (hard).** Order $3$, elements $(a_i+b_j)^2$: value as a product?

*Answer:* $a_i^2+2a_ib_j+b_j^2$: $\mathbf{-2(a_1-a_2)(a_2-a_3)(a_3-a_1)(b_1-b_2)(b_2-b_3)(b_3-b_1)}$.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--powers-of-roots) · [A12](./02-solved-numericals.md#a12--cosines) · [P33](./03-practice.md#p33--square) · [P34](./03-practice.md#p34--sines) · [A5](./02-solved-numericals.md#a5--omega) · [A9](./02-solved-numericals.md#a9--skew) · [P35](./03-practice.md#p35--order-four) · [P36](./03-practice.md#p36--cube-roots)

---

<a id="l13"></a>
## 13. Determinants in motion

![13. Determinants in motion](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A film: the numbers in the table change with $x$. How fast does the value change? And if you add up a hundred such tables?


**🤔 Think**

1. **Derivative:** product rule: one row at a time, the others stay: three determinants.
2. Constant rows give zeros when differentiated: drop them.
3. **Sum, integral:** if only one column moves: put $\sum$ or $\int$ into that column.
4. **Limit:** first simplify with rows, then divide.
5. **Largest value:** expand to a simple function; or count the six products.
6. True or false: test with $O$, $I$ and small matrices.

**⭐ Result**

$$\boxed{\Delta'=\Delta(R_1',R_2,R_3)+\Delta(R_1,R_2',R_3)+\Delta(R_1,R_2,R_3')}$$

**🔍 Test it**

$\begin{vmatrix}x&0\cr 0&x\end{vmatrix}=x^2$: $\begin{vmatrix}1&0\cr 0&x\end{vmatrix}+\begin{vmatrix}x&0\cr 0&1\end{vmatrix}=2x$. Correct.

**⚠️ A common wrong idea**

Differentiating all elements at once: gives $1$, not $2x$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why may $\sum$ go into one column only?

*Answer:* The value is linear in **one** column while the others stand still.

**Step 1 (easy).** $\sum_{r=1}^{4}\begin{vmatrix}r&1\cr 2&3\end{vmatrix}$? (only the first element moves)

*Answer:* $3\cdot10-2\cdot4=\mathbf{22}$.

**Step 2 (medium).** $f(x)=\begin{vmatrix}x&1\cr 1&x\end{vmatrix}$: $f'(3)$?

*Answer:* $\mathbf6$.

**Step 3 (hard).** $f(x)=\begin{vmatrix}1&1&1\cr x&2&3\cr x^2&4&9\end{vmatrix}$: $f'(2)$?

*Answer:* $f=x^2-5x+6$: $\mathbf{-1}$.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--between) · [M12](./02-solved-numericals.md#m12--geometric) · [M15](./02-solved-numericals.md#m15--sum-of-determinants) · [P30](./03-practice.md#p30--maximum) · [A1](./02-solved-numericals.md#a1--limit) · [A4](./02-solved-numericals.md#a4--largest) · [A7](./02-solved-numericals.md#a7--third-derivative) · [A15](./02-solved-numericals.md#a15--true) · [P37](./03-practice.md#p37--slope-of-a-determinant) · [P38](./03-practice.md#p38--integral) · [P39](./03-practice.md#p39--factor) · [P43](./03-practice.md#p43--whole-numbers)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
