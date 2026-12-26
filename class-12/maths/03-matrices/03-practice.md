# Matrices — Practice Range

> **45 problems to solve yourself**: 🟢 Basic (P1–P15) · 🟡 Medium (P16–P30, JEE Main level) · 🔴 Advanced (P31–P45, JEE Advanced pattern).
> Use pen and paper. Open the hint only after an honest try.
> **Print it in colour:** [practice.pdf](./assets/practice.pdf) (questions first, then hints, then solutions)

> **Convention:** $A=[a_{ij}]$: $i$ row, $j$ column. $A^T$ (also $A'$) transpose, $I$ unit matrix, $O$ zero matrix, $\mathrm{tr}$ trace. $\lvert A\rvert=ad-bc$ for $2\times2$.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [P1](#p1) Place · [P2](#p2) Name · [P3](#p3) Triangle · [P4](#p4) Missing · [P5](#p5) Row times column · [P6](#p6) The other way · [P7](#p7) Expand · [P8](#p8) Diagonal · [P9](#p9) Own square · [P10](#p10) Three factors · [P11](#p11) Both · [P12](#p12) Same trace · [P13](#p13) No inverse · [P14](#p14) Scale · [P15](#p15) Step

**🟡 Medium (JEE Main level)** — [P16](#p16) Two orders · [P17](#p17) Rule · [P18](#p18) Two equations · [P19](#p19) Column picks · [P20](#p20) Cancel? · [P21](#p21) Third power · [P22](#p22) All ones · [P23](#p23) Turned product · [P24](#p24) Skew · [P25](#p25) Sum · [P26](#p26) Trace zero · [P27](#p27) Undo · [P28](#p28) From the equation · [P29](#p29) Multiply from the left · [P30](#p30) Dead end

**🔴 Advanced (JEE Advanced pattern)** — [P31](#p31) Read off · [P32](#p32) Fourth power · [P33](#p33) Trace and square · [P34](#p34) Mirror · [P35](#p35) Length · [P36](#p36) Half · [P37](#p37) Binomial · [P38](#p38) Conjugate · [P39](#p39) Commute · [P40](#p40) Cube of skew · [P41](#p41) Count · [P42](#p42) Count symmetric · [P43](#p43) Where does it go? · [P44](#p44) Mirror matrix · [P45](#p45) Two turns

[How to log your attempts](#log)

---

<a id="basic"></a>
## 🟢 Basic

<a id="p1"></a>
### P1 · Place

![P1 Place](./assets/cards/p1.webp)

<details><summary>💡 Hint</summary>

Row first.
</details>

<details><summary>✅ Solution</summary>

![P1 solution](./assets/cards/p1-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A=\begin{pmatrix}5&8\cr -2&0\end{pmatrix}$: $a_{21}$?

**Solution.** $\mathbf{-2}$
</details>

---

<a id="p2"></a>
### P2 · Name

![P2 Name](./assets/cards/p2.webp)

<details><summary>💡 Hint</summary>

$3I$.
</details>

<details><summary>✅ Solution</summary>

![P2 solution](./assets/cards/p2-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Type of $\begin{pmatrix}3&0\cr 0&3\end{pmatrix}$?

**Solution.** **scalar (and diagonal)**
</details>

---

<a id="p3"></a>
### P3 · Triangle

![P3 Triangle](./assets/cards/p3.webp)

<details><summary>💡 Hint</summary>

Below the diagonal.
</details>

<details><summary>✅ Solution</summary>

![P3 solution](./assets/cards/p3-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** How many zeros at least has an upper triangular $4\times4$ matrix?

**Solution.** $\mathbf6$
</details>

---

<a id="p4"></a>
### P4 · Missing

![P4 Missing](./assets/cards/p4.webp)

<details><summary>💡 Hint</summary>

Minus.
</details>

<details><summary>✅ Solution</summary>

![P4 solution](./assets/cards/p4-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $X+\begin{pmatrix}1&2\cr 3&4\end{pmatrix}=O$. $X$?

**Solution.** $\mathbf{\begin{pmatrix}-1&-2\cr -3&-4\end{pmatrix}}$
</details>

---

<a id="p5"></a>
### P5 · Row times column

![P5 Row times column](./assets/cards/p5.webp)

<details><summary>💡 Hint</summary>

One number.
</details>

<details><summary>✅ Solution</summary>

![P5 solution](./assets/cards/p5-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $(1\ \ 2\ \ 3)\begin{pmatrix}4\cr 5\cr 6\end{pmatrix}$?

**Solution.** $\mathbf{(32)}$
</details>

---

<a id="p6"></a>
### P6 · The other way

![P6 The other way](./assets/cards/p6.webp)

<details><summary>💡 Hint</summary>

$(3\times1)(1\times3)$.
</details>

<details><summary>✅ Solution</summary>

![P6 solution](./assets/cards/p6-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Order of $\begin{pmatrix}4\cr 5\cr 6\end{pmatrix}(1\ \ 2\ \ 3)$?

**Solution.** $\mathbf{3\times3}$
</details>

---

<a id="p7"></a>
### P7 · Expand

![P7 Expand](./assets/cards/p7.webp)

<details><summary>💡 Hint</summary>

Keep the order.
</details>

<details><summary>✅ Solution</summary>

![P7 solution](./assets/cards/p7-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $(A+B)(A-B)$?

**Solution.** $\mathbf{A^2-AB+BA-B^2}$
</details>

---

<a id="p8"></a>
### P8 · Diagonal

![P8 Diagonal](./assets/cards/p8.webp)

<details><summary>💡 Hint</summary>

Each one.
</details>

<details><summary>✅ Solution</summary>

![P8 solution](./assets/cards/p8-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{pmatrix}2&0\cr 0&-1\end{pmatrix}^5$?

**Solution.** $\mathbf{\begin{pmatrix}32&0\cr 0&-1\end{pmatrix}}$
</details>

---

<a id="p9"></a>
### P9 · Own square

![P9 Own square](./assets/cards/p9.webp)

<details><summary>💡 Hint</summary>

Multiply.
</details>

<details><summary>✅ Solution</summary>

![P9 solution](./assets/cards/p9-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{pmatrix}2&-1\cr 3&-2\end{pmatrix}^2$?

**Solution.** $\mathbf I$
</details>

---

<a id="p10"></a>
### P10 · Three factors

![P10 Three factors](./assets/cards/p10.webp)

<details><summary>💡 Hint</summary>

Turn the order.
</details>

<details><summary>✅ Solution</summary>

![P10 solution](./assets/cards/p10-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $(ABC)^T$?

**Solution.** $\mathbf{C^TB^TA^T}$
</details>

---

<a id="p11"></a>
### P11 · Both

![P11 Both](./assets/cards/p11.webp)

<details><summary>💡 Hint</summary>

$A=-A$.
</details>

<details><summary>✅ Solution</summary>

![P11 solution](./assets/cards/p11-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Which matrices are symmetric **and** skew?

**Solution.** **only** $\mathbf O$
</details>

---

<a id="p12"></a>
### P12 · Same trace

![P12 Same trace](./assets/cards/p12.webp)

<details><summary>💡 Hint</summary>

Rule.
</details>

<details><summary>✅ Solution</summary>

![P12 solution](./assets/cards/p12-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\mathrm{tr}(AB)=7$. $\mathrm{tr}(BA)$?

**Solution.** $\mathbf7$
</details>

---

<a id="p13"></a>
### P13 · No inverse

![P13 No inverse](./assets/cards/p13.webp)

<details><summary>💡 Hint</summary>

$3k-12$.
</details>

<details><summary>✅ Solution</summary>

![P13 solution](./assets/cards/p13-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** For which $k$ has $\begin{pmatrix}k&6\cr 2&3\end{pmatrix}$ no inverse?

**Solution.** $\mathbf4$
</details>

---

<a id="p14"></a>
### P14 · Scale

![P14 Scale](./assets/cards/p14.webp)

<details><summary>💡 Hint</summary>

Half.
</details>

<details><summary>✅ Solution</summary>

![P14 solution](./assets/cards/p14-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A^{-1}=\begin{pmatrix}2&0\cr 1&4\end{pmatrix}$. $(2A)^{-1}$?

**Solution.** $\mathbf{\begin{pmatrix}1&0\cr \frac12&2\end{pmatrix}}$
</details>

---

<a id="p15"></a>
### P15 · Step

![P15 Step](./assets/cards/p15.webp)

<details><summary>💡 Hint</summary>

$7-6$.
</details>

<details><summary>✅ Solution</summary>

![P15 solution](./assets/cards/p15-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $R_2\to R_2-3R_1$ in $\begin{pmatrix}1&2\cr 3&7\end{pmatrix}$?

**Solution.** $\mathbf{\begin{pmatrix}1&2\cr 0&1\end{pmatrix}}$
</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="p16"></a>
### P16 · Two orders

![P16 Two orders](./assets/cards/p16.webp)

<details><summary>💡 Hint</summary>

Prime.
</details>

<details><summary>✅ Solution</summary>

![P16 solution](./assets/cards/p16-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** A matrix has $13$ elements: orders?

**Solution.** $\mathbf{1\times13}$, $\mathbf{13\times1}$
</details>

---

<a id="p17"></a>
### P17 · Rule

![P17 Rule](./assets/cards/p17.webp)

<details><summary>💡 Hint</summary>

$\lvert i-j\rvert=\lvert j-i\rvert$.
</details>

<details><summary>✅ Solution</summary>

![P17 solution](./assets/cards/p17-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $a_{ij}=\lvert i-j\rvert$, $3\times3$: is it symmetric? Trace?

**Solution.** **yes;** $\mathbf0$
</details>

---

<a id="p18"></a>
### P18 · Two equations

![P18 Two equations](./assets/cards/p18.webp)

<details><summary>💡 Hint</summary>

Add.
</details>

<details><summary>✅ Solution</summary>

![P18 solution](./assets/cards/p18-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $2A+B=\begin{pmatrix}5&0\cr 0&5\end{pmatrix}$, $A-B=\begin{pmatrix}1&0\cr 0&-2\end{pmatrix}$. $A$?

**Solution.** $\mathbf{\begin{pmatrix}2&0\cr 0&1\end{pmatrix}}$
</details>

---

<a id="p19"></a>
### P19 · Column picks

![P19 Column picks](./assets/cards/p19.webp)

<details><summary>💡 Hint</summary>

Row times column.
</details>

<details><summary>✅ Solution</summary>

![P19 solution](./assets/cards/p19-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A\begin{pmatrix}0\cr 1\cr 0\end{pmatrix}$ gives which part of $A$?

**Solution.** **the second column**
</details>

---

<a id="p20"></a>
### P20 · Cancel?

![P20 Cancel?](./assets/cards/p20.webp)

<details><summary>💡 Hint</summary>

Multiply by $A^{-1}$.
</details>

<details><summary>✅ Solution</summary>

![P20 solution](./assets/cards/p20-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $AB=AC$ and $\lvert A\rvert\ne0$: $B=C$?

**Solution.** **yes**
</details>

---

<a id="p21"></a>
### P21 · Third power

![P21 Third power](./assets/cards/p21.webp)

<details><summary>💡 Hint</summary>

$2I+N$: $8I+12N$.
</details>

<details><summary>✅ Solution</summary>

![P21 solution](./assets/cards/p21-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A=\begin{pmatrix}2&1\cr 0&2\end{pmatrix}$: $A^3$?

**Solution.** $\mathbf{\begin{pmatrix}8&12\cr 0&8\end{pmatrix}}$
</details>

---

<a id="p22"></a>
### P22 · All ones

![P22 All ones](./assets/cards/p22.webp)

<details><summary>💡 Hint</summary>

$J^2=2J$.
</details>

<details><summary>✅ Solution</summary>

![P22 solution](./assets/cards/p22-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $J=\begin{pmatrix}1&1\cr 1&1\end{pmatrix}$: $J^n$?

**Solution.** $\mathbf{2^{n-1}J}$
</details>

---

<a id="p23"></a>
### P23 · Turned product

![P23 Turned product](./assets/cards/p23.webp)

<details><summary>💡 Hint</summary>

$(AB)^T$.
</details>

<details><summary>✅ Solution</summary>

![P23 solution](./assets/cards/p23-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A$ is $2\times3$, $B$ is $3\times2$. Order of $B^TA^T$?

**Solution.** $\mathbf{2\times2}$
</details>

---

<a id="p24"></a>
### P24 · Skew

![P24 Skew](./assets/cards/p24.webp)

<details><summary>💡 Hint</summary>

Mirror with minus.
</details>

<details><summary>✅ Solution</summary>

![P24 solution](./assets/cards/p24-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{pmatrix}0&a&3\cr 2&b&-1\cr c&1&0\end{pmatrix}$ is skew: $a,b,c$?

**Solution.** $\mathbf{-2,0,-3}$
</details>

---

<a id="p25"></a>
### P25 · Sum

![P25 Sum](./assets/cards/p25.webp)

<details><summary>💡 Hint</summary>

Transpose.
</details>

<details><summary>✅ Solution</summary>

![P25 solution](./assets/cards/p25-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A$ any square matrix: which kind is $A-A^T$?

**Solution.** **skew**
</details>

---

<a id="p26"></a>
### P26 · Trace zero

![P26 Trace zero](./assets/cards/p26.webp)

<details><summary>💡 Hint</summary>

Equal traces.
</details>

<details><summary>✅ Solution</summary>

![P26 solution](./assets/cards/p26-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Trace of $AB-BA$?

**Solution.** $\mathbf0$
</details>

---

<a id="p27"></a>
### P27 · Undo

![P27 Undo](./assets/cards/p27.webp)

<details><summary>💡 Hint</summary>

$B=A^{-1}C^{-1}$.
</details>

<details><summary>✅ Solution</summary>

![P27 solution](./assets/cards/p27-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $ABC=I$. $B^{-1}$?

**Solution.** $\mathbf{CA}$
</details>

---

<a id="p28"></a>
### P28 · From the equation

![P28 From the equation](./assets/cards/p28.webp)

<details><summary>💡 Hint</summary>

Times $A^{-1}$.
</details>

<details><summary>✅ Solution</summary>

![P28 solution](./assets/cards/p28-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A^2-3A+I=O$: $A^{-1}$?

**Solution.** $\mathbf{3I-A}$
</details>

---

<a id="p29"></a>
### P29 · Multiply from the left

![P29 Multiply from the left](./assets/cards/p29.webp)

<details><summary>💡 Hint</summary>

Do it to $I$.
</details>

<details><summary>✅ Solution</summary>

![P29 solution](./assets/cards/p29-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Which matrix does $R_1\leftrightarrow R_2$ ($2\times2$)?

**Solution.** $\mathbf{\begin{pmatrix}0&1\cr 1&0\end{pmatrix}}$
</details>

---

<a id="p30"></a>
### P30 · Dead end

![P30 Dead end](./assets/cards/p30.webp)

<details><summary>💡 Hint</summary>

No way to $I$.
</details>

<details><summary>✅ Solution</summary>

![P30 solution](./assets/cards/p30-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** In $(A\mid I)$ a row on the left becomes zero. What does it mean?

**Solution.** **no inverse**
</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="p31"></a>
### P31 · Read off

![P31 Read off](./assets/cards/p31.webp)

<details><summary>💡 Hint</summary>

$t=5$, $D=-2$.
</details>

<details><summary>✅ Solution</summary>

![P31 solution](./assets/cards/p31-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A=\begin{pmatrix}1&2\cr 3&4\end{pmatrix}$: $A^2-5A$?

**Solution.** $\mathbf{2I}$
</details>

---

<a id="p32"></a>
### P32 · Fourth power

![P32 Fourth power](./assets/cards/p32.webp)

<details><summary>💡 Hint</summary>

$A^n=nA-(n-1)I$.
</details>

<details><summary>✅ Solution</summary>

![P32 solution](./assets/cards/p32-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A^2=2A-I$. $A^4$?

**Solution.** $\mathbf{4A-3I}$
</details>

---

<a id="p33"></a>
### P33 · Trace and square

![P33 Trace and square](./assets/cards/p33.webp)

<details><summary>💡 Hint</summary>

$t^2-2D$.
</details>

<details><summary>✅ Solution</summary>

![P33 solution](./assets/cards/p33-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $t=3$, $D=2$ ($2\times2$). $\mathrm{tr}(A^2)$?

**Solution.** $\mathbf5$
</details>

---

<a id="p34"></a>
### P34 · Mirror

![P34 Mirror](./assets/cards/p34.webp)

<details><summary>💡 Hint</summary>

Odd.
</details>

<details><summary>✅ Solution</summary>

![P34 solution](./assets/cards/p34-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A^2=I$: $A^{99}$?

**Solution.** $\mathbf A$
</details>

---

<a id="p35"></a>
### P35 · Length

![P35 Length](./assets/cards/p35.webp)

<details><summary>💡 Hint</summary>

$\vec v^TA^TA\vec v$.
</details>

<details><summary>✅ Solution</summary>

![P35 solution](./assets/cards/p35-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A$ orthogonal, $\vec v$ a column: $\lvert A\vec v\rvert$?

**Solution.** $\mathbf{\lvert\vec v\rvert}$
</details>

---

<a id="p36"></a>
### P36 · Half

![P36 Half](./assets/cards/p36.webp)

<details><summary>💡 Hint</summary>

Expand.
</details>

<details><summary>✅ Solution</summary>

![P36 solution](./assets/cards/p36-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A^2=A$: which matrix is $(I-A)^2$?

**Solution.** $\mathbf{I-A}$
</details>

---

<a id="p37"></a>
### P37 · Binomial

![P37 Binomial](./assets/cards/p37.webp)

<details><summary>💡 Hint</summary>

Two terms.
</details>

<details><summary>✅ Solution</summary>

![P37 solution](./assets/cards/p37-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $N^2=O$: $(I+N)^{10}$?

**Solution.** $\mathbf{I+10N}$
</details>

---

<a id="p38"></a>
### P38 · Conjugate

![P38 Conjugate](./assets/cards/p38.webp)

<details><summary>💡 Hint</summary>

Middle cancels.
</details>

<details><summary>✅ Solution</summary>

![P38 solution](./assets/cards/p38-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $B=P^{-1}AP$: $B^3$?

**Solution.** $\mathbf{P^{-1}A^3P}$
</details>

---

<a id="p39"></a>
### P39 · Commute

![P39 Commute](./assets/cards/p39.webp)

<details><summary>💡 Hint</summary>

$(AB)^T=BA$.
</details>

<details><summary>✅ Solution</summary>

![P39 solution](./assets/cards/p39-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A,B$ symmetric with $AB=BA$: is $AB$ symmetric?

**Solution.** **yes**
</details>

---

<a id="p40"></a>
### P40 · Cube of skew

![P40 Cube of skew](./assets/cards/p40.webp)

<details><summary>💡 Hint</summary>

$(-1)^3$.
</details>

<details><summary>✅ Solution</summary>

![P40 solution](./assets/cards/p40-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $A$ skew: $(A^3)^T$?

**Solution.** $\mathbf{-A^3}$
</details>

---

<a id="p41"></a>
### P41 · Count

![P41 Count](./assets/cards/p41.webp)

<details><summary>💡 Hint</summary>

$2$ diagonals, $4$ others.
</details>

<details><summary>✅ Solution</summary>

![P41 solution](./assets/cards/p41-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $2\times2$ matrices with elements $0,1$ and trace $1$?

**Solution.** $\mathbf8$
</details>

---

<a id="p42"></a>
### P42 · Count symmetric

![P42 Count symmetric](./assets/cards/p42.webp)

<details><summary>💡 Hint</summary>

$3$ free.
</details>

<details><summary>✅ Solution</summary>

![P42 solution](./assets/cards/p42-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Symmetric $2\times2$ matrices with elements from $\lbrace 1,2,3\rbrace$?

**Solution.** $\mathbf{27}$
</details>

---

<a id="p43"></a>
### P43 · Where does it go?

![P43 Where does it go?](./assets/cards/p43.webp)

<details><summary>💡 Hint</summary>

Second column.
</details>

<details><summary>✅ Solution</summary>

![P43 solution](./assets/cards/p43-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** $\begin{pmatrix}2&1\cr 0&3\end{pmatrix}$ sends $(0,1)$ to?

**Solution.** $\mathbf{(1,3)}$
</details>

---

<a id="p44"></a>
### P44 · Mirror matrix

![P44 Mirror matrix](./assets/cards/p44.webp)

<details><summary>💡 Hint</summary>

Swap.
</details>

<details><summary>✅ Solution</summary>

![P44 solution](./assets/cards/p44-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Matrix of the mirror line $y=x$?

**Solution.** $\mathbf{\begin{pmatrix}0&1\cr 1&0\end{pmatrix}}$
</details>

---

<a id="p45"></a>
### P45 · Two turns

![P45 Two turns](./assets/cards/p45.webp)

<details><summary>💡 Hint</summary>

Angles add.
</details>

<details><summary>✅ Solution</summary>

![P45 solution](./assets/cards/p45-solution.webp)
</details>

<details><summary>📝 Text version (question and solution)</summary>

**Question.** Turn by $20^\circ$, then by $40^\circ$: one matrix?

**Solution.** **turn by** $\mathbf{60^\circ}$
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
