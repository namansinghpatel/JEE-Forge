# Determinants — Practice Range

> **45 problems to solve yourself**: 🟢 Basic (P1–P15) · 🟡 Medium (P16–P30, JEE Main level) · 🔴 Advanced (P31–P45, JEE Advanced pattern).
> Use pen and paper. Open the hint only after an honest try.
> **Print it in colour:** [practice.pdf](./assets/practice.pdf) (questions first, then hints, then solutions)

> **Convention:** $\lvert A\rvert$, $\det A$, $\Delta$: determinant. $M_{ij}$ minor, $A_{ij}$ cofactor. $R_i$ row, $C_j$ column. $n$: order.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [P1](#p1) Quick · [P2](#p2) Triangular · [P3](#p3) Sign · [P4](#p4) Swap twice · [P5](#p5) Double · [P6](#p6) Same line · [P7](#p7) Product · [P8](#p8) On a line? · [P9](#p9) Area · [P10](#p10) Singular · [P11](#p11) Times adjoint · [P12](#p12) Order two · [P13](#p13) One solution? · [P14](#p14) How many? · [P15](#p15) Only zero

**🟡 Medium (JEE Main level)** — [P16](#p16) With x · [P17](#p17) Foreign cofactors · [P18](#p18) Three numbers · [P19](#p19) Split · [P20](#p20) Fast · [P21](#p21) Power · [P22](#p22) Vertex · [P23](#p23) Undo · [P24](#p24) Scale inside · [P25](#p25) From the adjoint · [P26](#p26) Which is z? · [P27](#p27) Curve · [P28](#p28) Condition · [P29](#p29) With cubes · [P30](#p30) Maximum

**🔴 Advanced (JEE Advanced pattern)** — [P31](#p31) Same letters · [P32](#p32) Reciprocals · [P33](#p33) Square · [P34](#p34) Sines · [P35](#p35) Order four · [P36](#p36) Cube roots · [P37](#p37) Slope of a determinant · [P38](#p38) Integral · [P39](#p39) Factor · [P40](#p40) Twice adjoint · [P41](#p41) Factor in the chain · [P42](#p42) Condition for one · [P43](#p43) Whole numbers · [P44](#p44) Never zero · [P45](#p45) Lambda

[How to log your attempts](#log)

---

<a id="basic"></a>
## 🟢 Basic

<a id="p1"></a>
### P1 · Quick

![P1 Quick](./assets/cards/p1.webp)

<details><summary>💡 Hint</summary>

$ad-bc$.
</details>

<details><summary>✅ Solution</summary>

![P1 solution](./assets/cards/p1-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}7&0\cr 5&-2\end{vmatrix}$?

**Solution.** $\mathbf{-14}$
</details>

---

<a id="p2"></a>
### P2 · Triangular

![P2 Triangular](./assets/cards/p2.webp)

<details><summary>💡 Hint</summary>

Diagonal.
</details>

<details><summary>✅ Solution</summary>

![P2 solution](./assets/cards/p2-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}2&5&9\cr 0&3&7\cr 0&0&4\end{vmatrix}$?

**Solution.** $\mathbf{24}$
</details>

---

<a id="p3"></a>
### P3 · Sign

![P3 Sign](./assets/cards/p3.webp)

<details><summary>💡 Hint</summary>

$(-1)^5$.
</details>

<details><summary>✅ Solution</summary>

![P3 solution](./assets/cards/p3-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Sign of the cofactor at place $(3,2)$?

**Solution.** **minus**
</details>

---

<a id="p4"></a>
### P4 · Swap twice

![P4 Swap twice](./assets/cards/p4.webp)

<details><summary>💡 Hint</summary>

$(-1)^2$.
</details>

<details><summary>✅ Solution</summary>

![P4 solution](./assets/cards/p4-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Two swaps of rows: what happens to $\Delta$?

**Solution.** **nothing**
</details>

---

<a id="p5"></a>
### P5 · Double

![P5 Double](./assets/cards/p5.webp)

<details><summary>💡 Hint</summary>

Only the second counts.
</details>

<details><summary>✅ Solution</summary>

![P5 solution](./assets/cards/p5-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\Delta=5$. $R_1\to R_1+3R_2$, then $R_3\to2R_3$. New value?

**Solution.** $\mathbf{10}$
</details>

---

<a id="p6"></a>
### P6 · Same line

![P6 Same line](./assets/cards/p6.webp)

<details><summary>💡 Hint</summary>

Proportional.
</details>

<details><summary>✅ Solution</summary>

![P6 solution](./assets/cards/p6-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}1&2&3\cr 2&4&6\cr 5&0&1\end{vmatrix}$?

**Solution.** $\mathbf0$
</details>

---

<a id="p7"></a>
### P7 · Product

![P7 Product](./assets/cards/p7.webp)

<details><summary>💡 Hint</summary>

$4\cdot(-6)$.
</details>

<details><summary>✅ Solution</summary>

![P7 solution](./assets/cards/p7-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\lvert A\rvert=3$, $\lvert B\rvert=-2$ (order $2$). $\lvert2AB\rvert$?

**Solution.** $\mathbf{-24}$
</details>

---

<a id="p8"></a>
### P8 · On a line?

![P8 On a line?](./assets/cards/p8.webp)

<details><summary>💡 Hint</summary>

Area.
</details>

<details><summary>✅ Solution</summary>

![P8 solution](./assets/cards/p8-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Are $(1,1)$, $(2,3)$, $(4,7)$ on one line?

**Solution.** **yes**
</details>

---

<a id="p9"></a>
### P9 · Area

![P9 Area](./assets/cards/p9.webp)

<details><summary>💡 Hint</summary>

$\frac{12}2$.
</details>

<details><summary>✅ Solution</summary>

![P9 solution](./assets/cards/p9-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Triangle $(0,0)$, $(4,0)$, $(0,3)$ by determinant?

**Solution.** $\mathbf6$
</details>

---

<a id="p10"></a>
### P10 · Singular

![P10 Singular](./assets/cards/p10.webp)

<details><summary>💡 Hint</summary>

$x^2=36$.
</details>

<details><summary>✅ Solution</summary>

![P10 solution](./assets/cards/p10-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** For which $x$ is $\begin{pmatrix}x&4\cr 9&x\end{pmatrix}$ singular?

**Solution.** $\mathbf{\pm6}$
</details>

---

<a id="p11"></a>
### P11 · Times adjoint

![P11 Times adjoint](./assets/cards/p11.webp)

<details><summary>💡 Hint</summary>

$\lvert A\rvert I$.
</details>

<details><summary>✅ Solution</summary>

![P11 solution](./assets/cards/p11-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A=\begin{pmatrix}2&1\cr 1&3\end{pmatrix}$: $A\thinspace \mathrm{adj}A$?

**Solution.** $\mathbf{5I}$
</details>

---

<a id="p12"></a>
### P12 · Order two

![P12 Order two](./assets/cards/p12.webp)

<details><summary>💡 Hint</summary>

$n-1=1$.
</details>

<details><summary>✅ Solution</summary>

![P12 solution](./assets/cards/p12-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Order $2$, $\lvert A\rvert=7$: $\lvert\mathrm{adj}A\rvert$?

**Solution.** $\mathbf7$
</details>

---

<a id="p13"></a>
### P13 · One solution?

![P13 One solution?](./assets/cards/p13.webp)

<details><summary>💡 Hint</summary>

Parallel.
</details>

<details><summary>✅ Solution</summary>

![P13 solution](./assets/cards/p13-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $2x+3y=5$, $4x+6y=9$: how many solutions?

**Solution.** **none**
</details>

---

<a id="p14"></a>
### P14 · How many?

![P14 How many?](./assets/cards/p14.webp)

<details><summary>💡 Hint</summary>

Same line.
</details>

<details><summary>✅ Solution</summary>

![P14 solution](./assets/cards/p14-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $x-2y=1$, $-3x+6y=-3$?

**Solution.** **infinitely many**
</details>

---

<a id="p15"></a>
### P15 · Only zero

![P15 Only zero](./assets/cards/p15.webp)

<details><summary>💡 Hint</summary>

$\Delta=-2$.
</details>

<details><summary>✅ Solution</summary>

![P15 solution](./assets/cards/p15-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $x+y=0$, $x-y=0$: solutions?

**Solution.** **only** $\mathbf{(0,0)}$
</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="p16"></a>
### P16 · With x

![P16 With x](./assets/cards/p16.webp)

<details><summary>💡 Hint</summary>

$x^2=36$.
</details>

<details><summary>✅ Solution</summary>

![P16 solution](./assets/cards/p16-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}x&2\cr 18&x\end{vmatrix}=\begin{vmatrix}6&2\cr 18&6\end{vmatrix}$: $x$?

**Solution.** $\mathbf{\pm6}$
</details>

---

<a id="p17"></a>
### P17 · Foreign cofactors

![P17 Foreign cofactors](./assets/cards/p17.webp)

<details><summary>💡 Hint</summary>

Other row.
</details>

<details><summary>✅ Solution</summary>

![P17 solution](./assets/cards/p17-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $a_{11}A_{31}+a_{12}A_{32}+a_{13}A_{33}$?

**Solution.** $\mathbf0$
</details>

---

<a id="p18"></a>
### P18 · Three numbers

![P18 Three numbers](./assets/cards/p18.webp)

<details><summary>💡 Hint</summary>

Last row.
</details>

<details><summary>✅ Solution</summary>

![P18 solution](./assets/cards/p18-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}x&y&z\cr x-y&y-z&z-x\cr x+y+z&x+y+z&x+y+z\end{vmatrix}$ has which visible factor?

**Solution.** $\mathbf{x+y+z}$
</details>

---

<a id="p19"></a>
### P19 · Split

![P19 Split](./assets/cards/p19.webp)

<details><summary>💡 Hint</summary>

First column.
</details>

<details><summary>✅ Solution</summary>

![P19 solution](./assets/cards/p19-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}a+x&b\cr c+y&d\end{vmatrix}$ as a sum?

**Solution.** $\mathbf{\begin{vmatrix}a&b\cr c&d\end{vmatrix}+\begin{vmatrix}x&b\cr y&d\end{vmatrix}}$
</details>

---

<a id="p20"></a>
### P20 · Fast

![P20 Fast](./assets/cards/p20.webp)

<details><summary>💡 Hint</summary>

$R_3+R_2$.
</details>

<details><summary>✅ Solution</summary>

![P20 solution](./assets/cards/p20-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}1&1&1\cr a&b&c\cr b+c&c+a&a+b\end{vmatrix}$?

**Solution.** $\mathbf0$
</details>

---

<a id="p21"></a>
### P21 · Power

![P21 Power](./assets/cards/p21.webp)

<details><summary>💡 Hint</summary>

$d^2=d$.
</details>

<details><summary>✅ Solution</summary>

![P21 solution](./assets/cards/p21-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Order $3$, $A^2=A$: possible values of $\lvert A\rvert$?

**Solution.** $\mathbf{0,1}$
</details>

---

<a id="p22"></a>
### P22 · Vertex

![P22 Vertex](./assets/cards/p22.webp)

<details><summary>💡 Hint</summary>

Through both points.
</details>

<details><summary>✅ Solution</summary>

![P22 solution](./assets/cards/p22-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}x&y&1\cr 2&3&1\cr -1&2&1\end{vmatrix}=0$: slope of the line?

**Solution.** $\mathbf{\frac13}$
</details>

---

<a id="p23"></a>
### P23 · Undo

![P23 Undo](./assets/cards/p23.webp)

<details><summary>💡 Hint</summary>

$\lvert A^{-1}\rvert=\frac14\cdot2$.
</details>

<details><summary>✅ Solution</summary>

![P23 solution](./assets/cards/p23-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A^{-1}=\frac12\begin{pmatrix}3&-1\cr -4&2\end{pmatrix}$: $\mathrm{adj}A$ and $\lvert A\rvert$?

**Solution.** $\mathbf{2}$; $\mathbf{\begin{pmatrix}3&-1\cr -4&2\end{pmatrix}}$
</details>

---

<a id="p24"></a>
### P24 · Scale inside

![P24 Scale inside](./assets/cards/p24.webp)

<details><summary>💡 Hint</summary>

$(27\cdot2)^2$.
</details>

<details><summary>✅ Solution</summary>

![P24 solution](./assets/cards/p24-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Order $3$, $\lvert A\rvert=2$: $\lvert\mathrm{adj}(3A)\rvert$?

**Solution.** $\mathbf{2916}$
</details>

---

<a id="p25"></a>
### P25 · From the adjoint

![P25 From the adjoint](./assets/cards/p25.webp)

<details><summary>💡 Hint</summary>

Square.
</details>

<details><summary>✅ Solution</summary>

![P25 solution](./assets/cards/p25-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Order $3$: $\mathrm{adj}A$ has $\lvert\cdot\rvert=0$. $\lvert A\rvert$?

**Solution.** $\mathbf0$
</details>

---

<a id="p26"></a>
### P26 · Which is z?

![P26 Which is z?](./assets/cards/p26.webp)

<details><summary>💡 Hint</summary>

Quotient.
</details>

<details><summary>✅ Solution</summary>

![P26 solution](./assets/cards/p26-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Cramer: $\Delta=4$, $\Delta_3=-12$: $z$?

**Solution.** $\mathbf{-3}$
</details>

---

<a id="p27"></a>
### P27 · Curve

![P27 Curve](./assets/cards/p27.webp)

<details><summary>💡 Hint</summary>

Three equations.
</details>

<details><summary>✅ Solution</summary>

![P27 solution](./assets/cards/p27-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** The parabola $y=ax^2+bx+c$ through $(1,0)$, $(2,3)$, $(0,-1)$?

**Solution.** $\mathbf{x^2-1}$
</details>

---

<a id="p28"></a>
### P28 · Condition

![P28 Condition](./assets/cards/p28.webp)

<details><summary>💡 Hint</summary>

$k-6$.
</details>

<details><summary>✅ Solution</summary>

![P28 solution](./assets/cards/p28-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $x+2y=0$, $3x+ky=0$ has more than zero: $k$?

**Solution.** $\mathbf6$
</details>

---

<a id="p29"></a>
### P29 · With cubes

![P29 With cubes](./assets/cards/p29.webp)

<details><summary>💡 Hint</summary>

$(1-2)(2-3)(3-1)(1+2+3)$.
</details>

<details><summary>✅ Solution</summary>

![P29 solution](./assets/cards/p29-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}1&1&1\cr 1&2&3\cr 1&8&27\end{vmatrix}$?

**Solution.** $\mathbf{12}$
</details>

---

<a id="p30"></a>
### P30 · Maximum

![P30 Maximum](./assets/cards/p30.webp)

<details><summary>💡 Hint</summary>

$\sin\theta\cos\theta$.
</details>

<details><summary>✅ Solution</summary>

![P30 solution](./assets/cards/p30-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Largest value of $\begin{vmatrix}1&1&1\cr 1&1+\sin\theta&1\cr 1&1&1+\cos\theta\end{vmatrix}$?

**Solution.** $\mathbf{\frac12}$
</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="p31"></a>
### P31 · Same letters

![P31 Same letters](./assets/cards/p31.webp)

<details><summary>💡 Hint</summary>

$(x+2a)(x-a)^2$.
</details>

<details><summary>✅ Solution</summary>

![P31 solution](./assets/cards/p31-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}5&2&2\cr 2&5&2\cr 2&2&5\end{vmatrix}$?

**Solution.** $\mathbf{81}$
</details>

---

<a id="p32"></a>
### P32 · Reciprocals

![P32 Reciprocals](./assets/cards/p32.webp)

<details><summary>💡 Hint</summary>

Standard.
</details>

<details><summary>✅ Solution</summary>

![P32 solution](./assets/cards/p32-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $1+\frac1a+\frac1b+\frac1c=0$: $\begin{vmatrix}1+a&1&1\cr 1&1+b&1\cr 1&1&1+c\end{vmatrix}$?

**Solution.** $\mathbf0$
</details>

---

<a id="p33"></a>
### P33 · Square

![P33 Square](./assets/cards/p33.webp)

<details><summary>💡 Hint</summary>

$AA^T$.
</details>

<details><summary>✅ Solution</summary>

![P33 solution](./assets/cards/p33-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}a^2+b^2&ac+bd\cr ac+bd&c^2+d^2\end{vmatrix}$?

**Solution.** $\mathbf{(ad-bc)^2}$
</details>

---

<a id="p34"></a>
### P34 · Sines

![P34 Sines](./assets/cards/p34.webp)

<details><summary>💡 Hint</summary>

Two terms.
</details>

<details><summary>✅ Solution</summary>

![P34 solution](./assets/cards/p34-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Determinant (order $3$) with elements $\sin(\alpha_i+\beta_j)$?

**Solution.** $\mathbf0$
</details>

---

<a id="p35"></a>
### P35 · Order four

![P35 Order four](./assets/cards/p35.webp)

<details><summary>💡 Hint</summary>

Odd order.
</details>

<details><summary>✅ Solution</summary>

![P35 solution](./assets/cards/p35-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A$ skew, order $5$. $\lvert A^{2026}\rvert$?

**Solution.** $\mathbf0$
</details>

---

<a id="p36"></a>
### P36 · Cube roots

![P36 Cube roots](./assets/cards/p36.webp)

<details><summary>💡 Hint</summary>

Add columns.
</details>

<details><summary>✅ Solution</summary>

![P36 solution](./assets/cards/p36-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}1&\omega&\omega^2\cr \omega&\omega^2&1\cr \omega^2&1&\omega\end{vmatrix}$?

**Solution.** $\mathbf0$
</details>

---

<a id="p37"></a>
### P37 · Slope of a determinant

![P37 Slope of a determinant](./assets/cards/p37.webp)

<details><summary>💡 Hint</summary>

$f=x^2$.
</details>

<details><summary>✅ Solution</summary>

![P37 solution](./assets/cards/p37-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $f(x)=\begin{vmatrix}x&x^2\cr 1&2x\end{vmatrix}$: $f'(x)$?

**Solution.** $\mathbf{2x}$
</details>

---

<a id="p38"></a>
### P38 · Integral

![P38 Integral](./assets/cards/p38.webp)

<details><summary>💡 Hint</summary>

First column: $\frac12,\frac13$.
</details>

<details><summary>✅ Solution</summary>

![P38 solution](./assets/cards/p38-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\int_0^1\begin{vmatrix}x&1\cr x^2&3\end{vmatrix}dx$?

**Solution.** $\mathbf{\frac76}$
</details>

---

<a id="p39"></a>
### P39 · Factor

![P39 Factor](./assets/cards/p39.webp)

<details><summary>💡 Hint</summary>

Two rows equal.
</details>

<details><summary>✅ Solution</summary>

![P39 solution](./assets/cards/p39-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{vmatrix}x&1&2\cr 3&1&2\cr x^2&1&5\end{vmatrix}$: for which $x$ is it surely zero?

**Solution.** $\mathbf{x=3}$
</details>

---

<a id="p40"></a>
### P40 · Twice adjoint

![P40 Twice adjoint](./assets/cards/p40.webp)

<details><summary>💡 Hint</summary>

$\lvert A\rvert^{n-2}A$.
</details>

<details><summary>✅ Solution</summary>

![P40 solution](./assets/cards/p40-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Order $3$, $\lvert A\rvert=2$: $\mathrm{adj}(\mathrm{adj}A)$?

**Solution.** $\mathbf{2A}$
</details>

---

<a id="p41"></a>
### P41 · Factor in the chain

![P41 Factor in the chain](./assets/cards/p41.webp)

<details><summary>💡 Hint</summary>

$8\cdot54^2$.
</details>

<details><summary>✅ Solution</summary>

![P41 solution](./assets/cards/p41-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Order $3$, $\lvert A\rvert=2$: $\lvert2\thinspace \mathrm{adj}(3A)\rvert$?

**Solution.** $\mathbf{23\thinspace 328}$
</details>

---

<a id="p42"></a>
### P42 · Condition for one

![P42 Condition for one](./assets/cards/p42.webp)

<details><summary>💡 Hint</summary>

$R_3-3R_2+2R_1$: left side zero.
</details>

<details><summary>✅ Solution</summary>

![P42 solution](./assets/cards/p42-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $x+y+z=1$, $x+2y+4z=k$, $x+4y+10z=k^2$ can be solved: $k$?

**Solution.** $\mathbf{1,2}$
</details>

---

<a id="p43"></a>
### P43 · Whole numbers

![P43 Whole numbers](./assets/cards/p43.webp)

<details><summary>💡 Hint</summary>

$ad=1$, $bc=0$.
</details>

<details><summary>✅ Solution</summary>

![P43 solution](./assets/cards/p43-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** How many $2\times2$ matrices with elements $0,1$ have $\Delta=1$?

**Solution.** $\mathbf3$
</details>

---

<a id="p44"></a>
### P44 · Never zero

![P44 Never zero](./assets/cards/p44.webp)

<details><summary>💡 Hint</summary>

$1+a^2$.
</details>

<details><summary>✅ Solution</summary>

![P44 solution](./assets/cards/p44-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Is $\begin{pmatrix}1&a\cr -a&1\end{pmatrix}$ singular for a real $a$?

**Solution.** **no**
</details>

---

<a id="p45"></a>
### P45 · Lambda

![P45 Lambda](./assets/cards/p45.webp)

<details><summary>💡 Hint</summary>

$\lvert A-\lambda I\rvert=0$.
</details>

<details><summary>✅ Solution</summary>

![P45 solution](./assets/cards/p45-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** For which $\lambda$ has $\begin{pmatrix}2&1\cr 1&2\end{pmatrix}X=\lambda X$ a solution $X\ne O$?

**Solution.** $\mathbf{1,3}$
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
