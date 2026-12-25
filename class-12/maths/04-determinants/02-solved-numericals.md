# Determinants — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\lvert A\rvert$, $\det A$, $\Delta$: determinant. $M_{ij}$ minor, $A_{ij}$ cofactor. $R_i$ row, $C_j$ column. $n$: order.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Two by two · [B2](#b2) Three by three · [B3](#b3) Equal values · [B4](#b4) One cofactor · [B5](#b5) By the second row · [B6](#b6) From four · [B7](#b7) Triangle · [B8](#b8) Given area · [B9](#b9) Line · [B10](#b10) Adjoint · [B11](#b11) Inverse · [B12](#b12) Cramer · [B13](#b13) Three equations · [B14](#b14) Without expanding · [B15](#b15) Look first

**🟡 Medium** — [M1](#m1) Common sum · [M2](#m2) Three differences · [M3](#m3) Hidden twin · [M4](#m4) Adjoint numbers · [M5](#m5) All cases · [M6](#m6) More than zero · [M7](#m7) One root is known · [M8](#m8) Between · [M9](#m9) Given product · [M10](#m10) Sign · [M11](#m11) Ones and more · [M12](#m12) Geometric · [M13](#m13) Back to A · [M14](#m14) At the market · [M15](#m15) Sum of determinants

**🔴 Advanced** — [A1](#a1) Limit · [A2](#a2) Powers of roots · [A3](#a3) Long chain · [A4](#a4) Largest · [A5](#a5) Omega · [A6](#a6) Angles · [A7](#a7) Third derivative · [A8](#a8) Perfect cube · [A9](#a9) Skew · [A10](#a10) Two matrices · [A11](#a11) Meet in one point · [A12](#a12) Cosines · [A13](#a13) Infinitely many · [A14](#a14) One letter · [A15](#a15) True?

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Two by two

![B1 Two by two](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Values: (a) $\begin{vmatrix}2&4\cr -1&2\end{vmatrix}$, (b) $\begin{vmatrix}\cos\theta&-\sin\theta\cr \sin\theta&\cos\theta\end{vmatrix}$.

**Step 1.** $ad-bc$.

**✅ Answer.** (a) $8$; (b) $1$

</details>

---

<a id="b2"></a>
### B2 · Three by three

![B2 Three by three](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}3&-1&-2\cr 0&0&-1\cr 3&-5&0\end{vmatrix}$?

**Step 1.** Second row: only $-1$ at place $(2,3)$, sign minus.

**✅ Answer.** $-12$

</details>

---

<a id="b3"></a>
### B3 · Equal values

![B3 Equal values](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}2&4\cr 5&1\end{vmatrix}=\begin{vmatrix}2x&4\cr 6&x\end{vmatrix}$. $x$?

**Step 1.** $-18=2x^2-24$.

**✅ Answer.** $\pm\sqrt3$

</details>

---

<a id="b4"></a>
### B4 · One cofactor

![B4 One cofactor](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\Delta=\begin{vmatrix}5&3&8\cr 2&0&1\cr 1&2&3\end{vmatrix}$. Minor and cofactor of $a_{23}$?

**Step 1.** $\begin{vmatrix}5&3\cr 1&2\end{vmatrix}=7$, sign minus.

**✅ Answer.** $7$; $-7$

</details>

---

<a id="b5"></a>
### B5 · By the second row

![B5 By the second row](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\Delta=\begin{vmatrix}5&3&8\cr 2&0&1\cr 1&2&3\end{vmatrix}$ with the cofactors of the second row.

**Step 1.** $A_{21}=7$, $A_{22}=7$, $A_{23}=-7$.

**✅ Answer.** $7$

</details>

---

<a id="b6"></a>
### B6 · From four

![B6 From four](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A$ of order $3$, $\lvert A\rvert=4$. $\lvert2A\rvert$, $\lvert A^T\rvert$, $\lvert A^{-1}\rvert$, $\lvert A^2\rvert$?

**Step 1.** $2^3$.

**✅ Answer.** $32$, $4$, $\frac14$, $16$

</details>

---

<a id="b7"></a>
### B7 · Triangle

![B7 Triangle](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Area of the triangle $(3,8)$, $(-4,2)$, $(5,1)$?

**Step 1.** $\frac12\lvert3(2-1)-8(-4-5)+1(-4-10)\rvert$.

**✅ Answer.** $\frac{61}2$

</details>

---

<a id="b8"></a>
### B8 · Given area

![B8 Given area](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The triangle $(k,0)$, $(4,0)$, $(0,2)$ has the area $4$. $k$?

**Step 1.** $\lvert8-2k\rvert=8$.

**✅ Answer.** $0$ or $8$

</details>

---

<a id="b9"></a>
### B9 · Line

![B9 Line](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Line through $(1,2)$ and $(3,6)$ with a determinant?

**Step 1.** $\begin{vmatrix}x&y&1\cr 1&2&1\cr 3&6&1\end{vmatrix}=-4x+2y$.

**✅ Answer.** $y=2x$

</details>

---

<a id="b10"></a>
### B10 · Adjoint

![B10 Adjoint](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\mathrm{adj}\begin{pmatrix}1&2\cr 3&4\end{pmatrix}$?

**Step 1.** Swap, change signs.

**✅ Answer.** $\begin{pmatrix}4&-2\cr -3&1\end{pmatrix}$

</details>

---

<a id="b11"></a>
### B11 · Inverse

![B11 Inverse](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Inverse of $\begin{pmatrix}1&3&3\cr 1&4&3\cr 1&3&4\end{pmatrix}$?

**Step 1.** $\Delta=1$: cofactors, turned over.

**✅ Answer.** $\begin{pmatrix}7&-3&-3\cr -1&1&0\cr -1&0&1\end{pmatrix}$

</details>

---

<a id="b12"></a>
### B12 · Cramer

![B12 Cramer](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2x-y=-2$, $3x+4y=3$.

**Step 1.** $\Delta=11$, $\Delta_1=-5$, $\Delta_2=12$.

**✅ Answer.** $x=-\frac5{11}$, $y=\frac{12}{11}$

</details>

---

<a id="b13"></a>
### B13 · Three equations

![B13 Three equations](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $3x-2y+3z=8$, $2x+y-z=1$, $4x-3y+2z=4$.

**Step 1.** $\Delta=-17$, $\Delta_1=-17$, $\Delta_2=-34$, $\Delta_3=-51$.

**✅ Answer.** $(1,2,3)$

</details>

---

<a id="b14"></a>
### B14 · Without expanding

![B14 Without expanding](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}a-b&b-c&c-a\cr b-c&c-a&a-b\cr c-a&a-b&b-c\end{vmatrix}$?

**Step 1.** Add all columns: zero column.

**✅ Answer.** $0$

</details>

---

<a id="b15"></a>
### B15 · Look first

![B15 Look first](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}102&18&36\cr 1&3&4\cr 17&3&6\end{vmatrix}$?

**Step 1.** $R_1=6R_3$.

**✅ Answer.** $0$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Common sum

![M1 Common sum](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show $\begin{vmatrix}x+4&2x&2x\cr 2x&x+4&2x\cr 2x&2x&x+4\end{vmatrix}=(5x+4)(4-x)^2$.

> [!TIP]
> 🧭 **Think first.** Add the columns.

**Step 1.** $5x+4$ out of $C_1$; $R_2-R_1$, $R_3-R_1$: triangular.

**✅ Answer.** $(5x+4)(4-x)^2$

> [!WARNING]
> **Trap.** $5x+4$ taken out of every column.

</details>

---

<a id="m2"></a>
### M2 · Three differences

![M2 Three differences](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}1&a&a^2\cr 1&b&b^2\cr 1&c&c^2\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** $R_1-R_2$, $R_2-R_3$.

**Step 1.** $(a-b)(b-c)\begin{vmatrix}0&1&a+b\cr 0&1&b+c\cr 1&c&c^2\end{vmatrix}$.

**✅ Answer.** $(a-b)(b-c)(c-a)$

> [!WARNING]
> **Trap.** $(a-b)(b-c)(a-c)$.

</details>

---

<a id="m3"></a>
### M3 · Hidden twin

![M3 Hidden twin](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}1&a&bc\cr 1&b&ca\cr 1&c&ab\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** Rows times $a,b,c$; take $abc$ out of the last column.

**Step 1.** $\frac{abc}{abc}\begin{vmatrix}a&a^2&1\cr b&b^2&1\cr c&c^2&1\end{vmatrix}$, two swaps.

**✅ Answer.** $(a-b)(b-c)(c-a)$

> [!WARNING]
> **Trap.** Forgetting to divide by $abc$.

</details>

---

<a id="m4"></a>
### M4 · Adjoint numbers

![M4 Adjoint numbers](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Order $3$, $\lvert A\rvert=5$. $\lvert\mathrm{adj}A\rvert$, $\lvert A\thinspace \mathrm{adj}A\rvert$, $\lvert2A^{-1}\rvert$, $\lvert\mathrm{adj}(\mathrm{adj}A)\rvert$?

> [!TIP]
> 🧭 **Think first.** $n-1=2$.

**Step 1.** $5^2$, $5^3$, $\frac85$, $(5^2)^2$.

**✅ Answer.** $25$, $125$, $\frac85$, $625$

> [!WARNING]
> **Trap.** $\lvert2A^{-1}\rvert=\frac25$.

</details>

---

<a id="m5"></a>
### M5 · All cases

![M5 All cases](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+y+z=6$, $x+2y+3z=10$, $x+2y+\lambda z=\mu$. For which $\lambda,\mu$: one, none, infinitely many solutions?

> [!TIP]
> 🧭 **Think first.** Third minus second.

**Step 1.** $(\lambda-3)z=\mu-10$.

**✅ Answer.** one: $\lambda\ne3$; none: $\lambda=3$, $\mu\ne10$; infinitely many: $\lambda=3$, $\mu=10$

> [!WARNING]
> **Trap.** $\lambda=3$ always none.

</details>

---

<a id="m6"></a>
### M6 · More than zero

![M6 More than zero](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+ky+3z=0$, $3x+ky-2z=0$, $2x+4y-3z=0$ has a solution not zero. $k$? $\frac{xz}{y^2}$?

> [!TIP]
> 🧭 **Think first.** $\Delta=44-4k$.

**Step 1.** $(x,y,z)\sim(5,-1,2)$.

**✅ Answer.** $11$; $10$

> [!WARNING]
> **Trap.** Trying to find $x,y,z$ themselves.

</details>

---

<a id="m7"></a>
### M7 · One root is known

![M7 One root is known](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}x&3&7\cr 2&x&2\cr 7&6&x\end{vmatrix}=0$ has the root $-9$. The others?

> [!TIP]
> 🧭 **Think first.** Add the rows: $x+9$ comes out.

**Step 1.** $(x+9)(x^2-9x+14)$.

**✅ Answer.** $2$ and $7$

> [!WARNING]
> **Trap.** Expanding with cubic guessing.

</details>

---

<a id="m8"></a>
### M8 · Between

![M8 Between](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Values of $\Delta(\theta)=\begin{vmatrix}1&\sin\theta&1\cr -\sin\theta&1&\sin\theta\cr -1&-\sin\theta&1\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** Expand.

**Step 1.** $2+2\sin^2\theta$.

**✅ Answer.** from $2$ to $4$

> [!WARNING]
> **Trap.** From $0$ to $4$.

</details>

---

<a id="m9"></a>
### M9 · Given product

![M9 Given product](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}1&-1&2\cr 0&2&-3\cr 3&-2&4\end{pmatrix}$, $B=\begin{pmatrix}-2&0&1\cr 9&2&-3\cr 6&1&-2\end{pmatrix}$. Find $AB$ and solve $x-y+2z=1$, $2y-3z=1$, $3x-2y+4z=2$.

> [!TIP]
> 🧭 **Think first.** $AB=I$: $A^{-1}=B$.

**Step 1.** $X=B\begin{pmatrix}1\cr 1\cr 2\end{pmatrix}$.

**✅ Answer.** $I$; $(0,5,3)$

> [!WARNING]
> **Trap.** New calculation of $A^{-1}$.

</details>

---

<a id="m10"></a>
### M10 · Sign

![M10 Sign](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $a,b,c$ positive, not all equal. Sign of $\begin{vmatrix}a&b&c\cr b&c&a\cr c&a&b\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** $-(a+b+c)\cdot\frac12\sum(a-b)^2$.

**Step 1.** $a^3+b^3+c^3-3abc\gt0$.

**✅ Answer.** negative

> [!WARNING]
> **Trap.** Positive, because all numbers are.

</details>

---

<a id="m11"></a>
### M11 · Ones and more

![M11 Ones and more](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}1+a&1&1\cr 1&1+b&1\cr 1&1&1+c\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** Take $a,b,c$ out of the rows.

**Step 1.** Add rows: $1+\frac1a+\frac1b+\frac1c$ comes out.

**✅ Answer.** $abc+ab+bc+ca$

> [!WARNING]
> **Trap.** $abc$ only.

</details>

---

<a id="m12"></a>
### M12 · Geometric

![M12 Geometric](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $a,b,c$ are the $p$-th, $q$-th, $r$-th term of a geometric sequence (all positive). $\begin{vmatrix}\ln{a}&p&1\cr \ln{b}&q&1\cr \ln{c}&r&1\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** $\ln a=\ln A+(p-1)\ln R$.

**Step 1.** First column is a mixture of the other two.

**✅ Answer.** $0$

> [!WARNING]
> **Trap.** Expanding with logarithms.

</details>

---

<a id="m13"></a>
### M13 · Back to A

![M13 Back to A](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Order $3$: $\lvert\mathrm{adj}A\rvert=64$. $\lvert A\rvert$? $\lvert(3A)^{-1}\rvert$?

> [!TIP]
> 🧭 **Think first.** $\lvert A\rvert^2=64$.

**Step 1.** $\frac1{27\cdot(\pm8)}$.

**✅ Answer.** $\pm8$; $\pm\frac1{216}$

> [!WARNING]
> **Trap.** Only $+8$.

</details>

---

<a id="m14"></a>
### M14 · At the market

![M14 At the market](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $4$ kg onions, $3$ kg wheat, $2$ kg rice cost $60$; $2,4,6$ kg cost $90$; $6,2,3$ kg cost $70$ rupees. Prices?

> [!TIP]
> 🧭 **Think first.** $AX=B$, $\Delta=50$.

**Step 1.** $X=A^{-1}B$.

**✅ Answer.** $5$, $8$, $8$ rupees per kg

> [!WARNING]
> **Trap.** Rows and columns mixed.

</details>

---

<a id="m15"></a>
### M15 · Sum of determinants

![M15 Sum of determinants](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\Delta_r=\begin{vmatrix}r&x&\frac{n(n+1)}2\cr 2r-1&y&n^2\cr 3r-2&z&\frac{n(3n-1)}2\end{vmatrix}$. $\sum_{r=1}^n\Delta_r$?

> [!TIP]
> 🧭 **Think first.** Only the first column contains $r$.

**Step 1.** Its sums are exactly the third column.

**✅ Answer.** $0$

> [!WARNING]
> **Trap.** Adding the determinants one by one.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Limit

![A1 Limit](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\begin{vmatrix}\cos{x}&x&1\cr 2\sin{x}&x^2&2x\cr \tan{x}&x&1\end{vmatrix}$. $\lim_{x\to0}\frac{f(x)}{x^2}$?

> [!TIP]
> 🧭 **Think first.** $R_1-R_3$.

**Step 1.** $f=(\cos x-\tan x)(x^2-2x^2)$.

**✅ Answer.** $-1$

> [!WARNING]
> **Trap.** $0$: only the values at $0$.

</details>

---

<a id="a2"></a>
### A2 · Powers of roots

![A2 Powers of roots](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\alpha,\beta$: roots of a quadratic, $f(n)=\alpha^n+\beta^n$. $\begin{vmatrix}3&1+f(1)&1+f(2)\cr 1+f(1)&1+f(2)&1+f(3)\cr 1+f(2)&1+f(3)&1+f(4)\end{vmatrix}=K(1-\alpha)^2(1-\beta)^2(\alpha-\beta)^2$. $K$?

> [!TIP]
> 🧭 **Think first.** $1+\alpha^k+\beta^k$: row times column of $\begin{vmatrix}1&1&1\cr 1&\alpha&\beta\cr 1&\alpha^2&\beta^2\end{vmatrix}$.

**Step 1.** $\Delta=\lvert M\rvert\lvert M^T\rvert=\lvert M\rvert^2$.

**✅ Answer.** $1$

> [!WARNING]
> **Trap.** Expanding.

</details>

---

<a id="a3"></a>
### A3 · Long chain

![A3 Long chain](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Order $3$, $\lvert A\rvert\ne0$: $\lvert\mathrm{adj}(24A)\rvert=\lvert\mathrm{adj}(3\thinspace \mathrm{adj}(2A))\rvert$. $\lvert A\rvert^2$?

> [!TIP]
> 🧭 **Think first.** $\lvert\mathrm{adj}X\rvert=\lvert X\rvert^2$.

**Step 1.** $24^3\lvert A\rvert=\pm27\cdot(8\lvert A\rvert)^2$.

**✅ Answer.** $64$

> [!WARNING]
> **Trap.** Numbers taken out without the power.

</details>

---

<a id="a4"></a>
### A4 · Largest

![A4 Largest](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Largest determinant of order $3$ with elements (a) $0,1$, (b) $-1,0,1$? How many $2\times2$ matrices with elements $0,1$ have $\Delta\ne0$?

> [!TIP]
> 🧭 **Think first.** Six products with signs.

**Step 1.** (b) not all six can be $+1$: their product would be wrong.

**✅ Answer.** (a) $2$; (b) $4$; $6$

> [!WARNING]
> **Trap.** $6$.

</details>

---

<a id="a5"></a>
### A5 · Omega

![A5 Omega](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\omega=\frac{-1+i\sqrt3}2$. $\begin{vmatrix}1&1&1\cr 1&-1-\omega^2&\omega^2\cr 1&\omega^2&\omega^7\end{vmatrix}=3k$. $k$?

> [!TIP]
> 🧭 **Think first.** $-1-\omega^2=\omega$, $\omega^7=\omega$.

**Step 1.** $C_1$: add all columns: $(3,0,0)$; $3(\omega^2-\omega^4)$.

**✅ Answer.** $\omega^2-\omega=-i\sqrt3$

> [!WARNING]
> **Trap.** $i\sqrt3$.

</details>

---

<a id="a6"></a>
### A6 · Angles

![A6 Angles](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x\sin3\theta-y+z=0$, $x\cos2\theta+4y+3z=0$, $2x+7y+7z=0$ has more than the zero solution. $\theta$?

> [!TIP]
> 🧭 **Think first.** $\Delta=0$.

**Step 1.** $7\sin3\theta+14\cos2\theta-14=0$.

**Step 2.** $3s-4s^3-4s^2=0$: $s=0$, $\frac12$ ($-\frac32$ no).

**✅ Answer.** $n\pi$ or $n\pi+(-1)^n\frac\pi6$

> [!WARNING]
> **Trap.** $s=-\frac32$ taken along.

</details>

---

<a id="a7"></a>
### A7 · Third derivative

![A7 Third derivative](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=\begin{vmatrix}x^3&\sin{x}&\cos{x}\cr 6&-1&0\cr p&p^2&p^3\end{vmatrix}$, $p$ constant. $f'''(0)$?

> [!TIP]
> 🧭 **Think first.** Only the first row moves.

**Step 1.** First row: $6,\ -\cos0,\ \sin0$.

**✅ Answer.** $0$

> [!WARNING]
> **Trap.** Three determinants with the constant rows.

</details>

---

<a id="a8"></a>
### A8 · Perfect cube

![A8 Perfect cube](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}1+a^2-b^2&2ab&-2b\cr 2ab&1-a^2+b^2&2a\cr 2b&-2a&1-a^2-b^2\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** $C_1-bC_3$, $C_2+aC_3$.

**Step 1.** $1+a^2+b^2$ comes out twice.

**✅ Answer.** $(1+a^2+b^2)^3$

> [!WARNING]
> **Trap.** $(1+a^2+b^2)^2$.

</details>

---

<a id="a9"></a>
### A9 · Skew

![A9 Skew](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=\begin{pmatrix}0&a&b\cr -a&0&c\cr -b&-c&0\end{pmatrix}$, real. $\lvert A\rvert$? $\lvert I+A\rvert$? Can $I+A$ be singular?

> [!TIP]
> 🧭 **Think first.** $\lvert A\rvert=\lvert A^T\rvert=(-1)^3\lvert A\rvert$.

**Step 1.** Expand.

**✅ Answer.** $0$; $1+a^2+b^2+c^2$; no

> [!WARNING]
> **Trap.** $1$.

</details>

---

<a id="a10"></a>
### A10 · Two matrices

![A10 Two matrices](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $P\ne Q$, order $3$, $P^3=Q^3$, $P^2Q=Q^2P$. $\lvert P^2+Q^2\rvert$?

> [!TIP]
> 🧭 **Think first.** Factor out $P-Q$.

**Step 1.** $(P^2+Q^2)(P-Q)=P^3-P^2Q+Q^2P-Q^3=O$.

**✅ Answer.** $0$

> [!WARNING]
> **Trap.** $P^2+Q^2=O$.

</details>

---

<a id="a11"></a>
### A11 · Meet in one point

![A11 Meet in one point](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** When do $ax+by+c=0$, $bx+cy+a=0$, $cx+ay+b=0$ (three different lines) meet in one point?

> [!TIP]
> 🧭 **Think first.** $\Delta=0$.

**Step 1.** $(a+b+c)(a^2+b^2+c^2-ab-bc-ca)=0$.

**✅ Answer.** $a+b+c=0$ (the other factor means $a=b=c$: one line)

> [!WARNING]
> **Trap.** $a=b=c$.

</details>

---

<a id="a12"></a>
### A12 · Cosines

![A12 Cosines](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\begin{vmatrix}\cos(A-P)&\cos(A-Q)&\cos(A-R)\cr \cos(B-P)&\cos(B-Q)&\cos(B-R)\cr \cos(C-P)&\cos(C-Q)&\cos(C-R)\end{vmatrix}$?

> [!TIP]
> 🧭 **Think first.** $\cos A\cos P+\sin A\sin P+0$.

**Step 1.** Two factors with a zero column each.

**✅ Answer.** $0$

> [!WARNING]
> **Trap.** Expanding.

</details>

---

<a id="a13"></a>
### A13 · Infinitely many

![A13 Infinitely many](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+y+z=2$, $2x+4y-z=6$, $3x+2y+\lambda z=\mu$ has infinitely many solutions. $\lambda,\mu$?

> [!TIP]
> 🧭 **Think first.** Third row = mixture of the first two.

**Step 1.** $p+2q=3$, $p+4q=2$: $q=-\frac12$, $p=4$.

**✅ Answer.** $\lambda=\frac92$, $\mu=5$

> [!WARNING]
> **Trap.** Only $\Delta=0$ used.

</details>

---

<a id="a14"></a>
### A14 · One letter

![A14 One letter](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $kx+y+z=1$, $x+ky+z=k$, $x+y+kz=k^2$. For which $k$: no solution, infinitely many?

> [!TIP]
> 🧭 **Think first.** $\Delta=(k+2)(k-1)^2$.

**Step 1.** $k=-2$: sum of all: $0=1-2+4=3$.

**✅ Answer.** none: $-2$; infinitely many: $1$

> [!WARNING]
> **Trap.** Both values the same case.

</details>

---

<a id="a15"></a>
### A15 · True?

![A15 True?](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(More than one correct)* Order $n$: (A) $\lvert A\thinspace \mathrm{adj}A\rvert=\lvert A\rvert^n$. (B) $\lvert A\rvert=0$ means $AX=B$ has no solution. (C) $A$ with whole numbers and $\lvert A\rvert=\pm1$: $A^{-1}$ has whole numbers. (D) $\lvert A\rvert=0$ and $(\mathrm{adj}A)B\ne O$: $AX=B$ has no solution.

> [!TIP]
> 🧭 **Think first.** $(\mathrm{adj}A)AX=\lvert A\rvert X$.

**Step 1.** (D): $O=(\mathrm{adj}A)B$ would be needed.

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
