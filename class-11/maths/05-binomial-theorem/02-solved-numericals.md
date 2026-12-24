# Binomial Theorem — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\binom nr$ and ${}^nC_r$ mean the same. In sums $C_r=\binom nr$. $n$ is a natural number unless the question says "any exponent".

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Expand · [B2](#b2) With a minus · [B3](#b3) Number of terms · [B4](#b4) A general term · [B5](#b5) Coefficient · [B6](#b6) Middle term · [B7](#b7) Two middle terms · [B8](#b8) Constant term · [B9](#b9) Sum of the coefficients · [B10](#b10) Sum of binomial numbers · [B11](#b11) A power by hand · [B12](#b12) Sum and difference · [B13](#b13) Unknown exponent · [B14](#b14) Remainder · [B15](#b15) Which is larger?

**🟡 Medium** — [M1](#m1) Coefficient with a negative power · [M2](#m2) Terms with integers · [M3](#m3) Product of two brackets · [M4](#m4) Three coefficients in AP · [M5](#m5) Three terms known · [M6](#m6) Greatest term · [M7](#m7) Divisibility · [M8](#m8) Last digits · [M9](#m9) Remainder with small numbers · [M10](#m10) Weighted sum · [M11](#m11) Coefficients with alternating signs · [M12](#m12) Two unknowns · [M13](#m13) Any power · [M14](#m14) Approximation · [M15](#m15) Constant in a product

**🔴 Advanced** — [A1](#a1) Integer and fractional part · [A2](#a2) Sum of products · [A3](#a3) Trinomial · [A4](#a4) Statements about coefficients · [A5](#a5) Fractions of coefficients · [A6](#a6) Greatest coefficient · [A7](#a7) Matching: values · [A8](#a8) A telescoping of powers · [A9](#a9) Series of geometric type · [A10](#a10) Remainder of a large power · [A11](#a11) Irrational terms · [A12](#a12) Differentiated sum · [A13](#a13) Condition on the exponent · [A14](#a14) Sum with powers of two · [A15](#a15) Digits at the end

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Expand

![B1 Expand](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Expand $(x+2)^4$.

**Step 1.** Coefficients $1,4,6,4,1$.

**Step 2.** $x^4+4x^3\cdot2+6x^2\cdot4+4x\cdot8+16$.

**✅ Answer.** $x^4+8x^3+24x^2+32x+16$

</details>

---

<a id="b2"></a>
### B2 · With a minus

![B2 With a minus](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Expand $(2x-3)^3$.

**Step 1.** $(2x)^3+3(2x)^2(-3)+3(2x)(-3)^2+(-3)^3$.

**✅ Answer.** $8x^3-36x^2+54x-27$

</details>

---

<a id="b3"></a>
### B3 · Number of terms

![B3 Number of terms](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many terms has $(x+y)^{20}$? And $(x+y)^{20}+(x-y)^{20}$ after simplifying?

**Step 1.** $n+1$ terms.

**Step 2.** In the sum all odd powers of $y$ cancel: $0,2,\dots,20$ remain.

**✅ Answer.** $21$; $11$

</details>

---

<a id="b4"></a>
### B4 · A general term

![B4 A general term](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the $4^{\text{th}}$ term of $(x-2y)^{12}$.

**Step 1.** $T_{r+1}=\binom{12}rx^{12-r}(-2y)^r$ with $r=3$.

**Step 2.** $220\cdot(-8)$.

**✅ Answer.** $-1760\thinspace x^9y^3$

</details>

---

<a id="b5"></a>
### B5 · Coefficient

![B5 Coefficient](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the coefficient of $x^5$ in $(x+3)^8$.

**Step 1.** $x^5$ needs $3^3$: $\binom83\cdot27$.

**✅ Answer.** $1512$

</details>

---

<a id="b6"></a>
### B6 · Middle term

![B6 Middle term](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the middle term of $\left(x+\dfrac1x\right)^{8}$.

**Step 1.** $9$ terms, the middle one is the $5^{\text{th}}$: $r=4$.

**Step 2.** $\binom84x^4\cdot\dfrac1{x^4}$.

**✅ Answer.** $70$

</details>

---

<a id="b7"></a>
### B7 · Two middle terms

![B7 Two middle terms](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the middle terms of $(1+x)^7$.

**Step 1.** $8$ terms: the $4^{\text{th}}$ and the $5^{\text{th}}$.

**✅ Answer.** $35x^3$ and $35x^4$

</details>

---

<a id="b8"></a>
### B8 · Constant term

![B8 Constant term](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the term without $x$ in $\left(x^2+\dfrac1x\right)^{9}$.

**Step 1.** $T_{r+1}=\binom9rx^{18-2r-r}$.

**Step 2.** $18-3r=0$, $r=6$.

**✅ Answer.** $\binom96=84$

</details>

---

<a id="b9"></a>
### B9 · Sum of the coefficients

![B9 Sum of the coefficients](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the sum of all coefficients of $(3x-2)^{10}$.

**Step 1.** Put $x=1$.

**✅ Answer.** $1$

</details>

---

<a id="b10"></a>
### B10 · Sum of binomial numbers

![B10 Sum of binomial numbers](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\binom{10}0+\binom{10}1+\dots+\binom{10}{10}$ and $\binom{10}0+\binom{10}2+\dots+\binom{10}{10}$.

**Step 1.** $x=1$ in $(1+x)^{10}$: $2^{10}$.

**Step 2.** Even and odd places have equal sums: half of it.

**✅ Answer.** $1024$; $512$

</details>

---

<a id="b11"></a>
### B11 · A power by hand

![B11 A power by hand](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $101^4$ with the binomial theorem.

**Step 1.** $(100+1)^4=100^4+4\cdot100^3+6\cdot100^2+4\cdot100+1$.

**✅ Answer.** $104060401$

</details>

---

<a id="b12"></a>
### B12 · Sum and difference

![B12 Sum and difference](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $(\sqrt2+1)^4+(\sqrt2-1)^4$.

**Step 1.** The odd powers of $1$ cancel: $2\left(\binom40\cdot4+\binom42\cdot2+\binom44\right)$.

**Step 2.** $2(4+12+1)$.

**✅ Answer.** $34$

</details>

---

<a id="b13"></a>
### B13 · Unknown exponent

![B13 Unknown exponent](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The coefficients of the $5^{\text{th}}$ and the $9^{\text{th}}$ term of $(1+x)^n$ are equal. Find $n$.

**Step 1.** $\binom n4=\binom n8$: $4+8=n$.

**✅ Answer.** $12$

</details>

---

<a id="b14"></a>
### B14 · Remainder

![B14 Remainder](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the remainder when $7^{10}$ is divided by $6$.

**Step 1.** $7^{10}=(6+1)^{10}$: every term except the last contains $6$.

**✅ Answer.** $1$

</details>

---

<a id="b15"></a>
### B15 · Which is larger?

![B15 Which is larger?](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Which is larger, $1.01^{1000}$ or $10$?

**Step 1.** $(1+0.01)^{1000}=1+1000\cdot0.01+\dots=1+10+\text{positive terms}$.

**✅ Answer.** $1.01^{1000}>11>10$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Coefficient with a negative power

![M1 Coefficient with a negative power](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the coefficient of $x^{-7}$ in $\left(2x-\dfrac1{3x^2}\right)^{11}$.

> [!TIP]
> 🧭 **Think first.** Write the general term and collect the power of $x$.

**Step 1.** $T_{r+1}=\binom{11}r2^{11-r}\left(-\dfrac13\right)^rx^{11-3r}$.

**Step 2.** $11-3r=-7$, $r=6$: $462\cdot2^5\cdot\dfrac1{3^6}$.

**✅ Answer.** $\dfrac{14784}{729}=\dfrac{4928}{243}$

> [!WARNING]
> **Trap.** Losing the sign or the power of $\frac13$.

</details>

---

<a id="m2"></a>
### M2 · Terms with integers

![M2 Terms with integers](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many terms of $\left(\sqrt3+\sqrt[4]5\right)^{124}$ are integers?

> [!TIP]
> 🧭 **Think first.** Both exponents must be integers.

**Step 1.** $T_{r+1}=\binom{124}r3^{(124-r)/2}5^{r/4}$.

**Step 2.** $r$ divisible by $4$; then $124-r$ is even: $r=0,4,\dots,124$.

**✅ Answer.** $32$

> [!WARNING]
> **Trap.** Counting $\dfrac{124}4=31$ and forgetting $r=0$.

</details>

---

<a id="m3"></a>
### M3 · Product of two brackets

![M3 Product of two brackets](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the coefficient of $x^4$ in $(1+x)^5(1-x)^4$.

> [!TIP]
> 🧭 **Think first.** Join what can be joined: $(1-x^2)^4(1+x)$.

**Step 1.** $x^4$ comes only from $(1-x^2)^4\cdot1$: $\binom42$.

**✅ Answer.** $6$

> [!WARNING]
> **Trap.** Expanding both brackets completely.

</details>

---

<a id="m4"></a>
### M4 · Three coefficients in AP

![M4 Three coefficients in AP](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The coefficients of the $2^{\text{nd}}$, $3^{\text{rd}}$ and $4^{\text{th}}$ term of $(1+x)^n$ are in AP. Find $n$.

> [!TIP]
> 🧭 **Think first.** $2\binom n2=\binom n1+\binom n3$.

**Step 1.** Divide by $n$: $n-1=1+\dfrac{(n-1)(n-2)}6$.

**Step 2.** $n^2-9n+14=0$: $n=7$ or $2$.

**✅ Answer.** $7$

> [!WARNING]
> **Trap.** Keeping $n=2$: there is no $4^{\text{th}}$ term.

</details>

---

<a id="m5"></a>
### M5 · Three terms known

![M5 Three terms known](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Three terms in a row of $(1+x)^n$ have the coefficients $165,330,462$. Find $n$.

> [!TIP]
> 🧭 **Think first.** Ratio of neighbours: $\dfrac{\binom n{r+1}}{\binom nr}=\dfrac{n-r}{r+1}$.

**Step 1.** $\dfrac{n-r}{r+1}=2$, $\dfrac{n-r-1}{r+2}=\dfrac75$.

**Step 2.** $n=3r+2$, $5(2r+1)=7(r+2)$, $r=3$.

**✅ Answer.** $11$

> [!WARNING]
> **Trap.** Guessing $n$ without using both ratios.

</details>

---

<a id="m6"></a>
### M6 · Greatest term

![M6 Greatest term](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the greatest term of $(1+2x)^{10}$ for $x=\dfrac12$, and the greatest term of $(2+3)^{10}$ (written as terms $\binom{10}r2^{10-r}3^r$).

> [!TIP]
> 🧭 **Think first.** $\dfrac{T_{r+1}}{T_r}=\dfrac{n-r+1}r\cdot\left|\dfrac ba\right|\ge1$.

**Step 1.** First: $2x=1$, all terms $\binom{10}r$: greatest $\binom{10}5=252$.

**Step 2.** Second: $\dfrac{11-r}r\cdot\dfrac32\ge1\Rightarrow r\le6.6$: $T_7=\binom{10}62^43^6$.

**✅ Answer.** $252$; $210\cdot16\cdot729=2449440$

> [!WARNING]
> **Trap.** Taking the middle term without comparing $a$ and $b$.

</details>

---

<a id="m7"></a>
### M7 · Divisibility

![M7 Divisibility](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $6^n-5n$ always leaves the remainder $1$ on division by $25$.

> [!TIP]
> 🧭 **Think first.** $6=1+5$.

**Step 1.** $(1+5)^n=1+5n+25\left(\binom n2+5\binom n3+\cdots\right)$.

**Step 2.** $6^n-5n=1+25k$.

**✅ Answer.** Remainder $1$

> [!WARNING]
> **Trap.** Testing only $n=1,2,3$.

</details>

---

<a id="m8"></a>
### M8 · Last digits

![M8 Last digits](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the last two digits of $3^{100}$.

> [!TIP]
> 🧭 **Think first.** $3^{100}=9^{50}=(10-1)^{50}$.

**Step 1.** All terms with $10^2$ and higher end with $00$.

**Step 2.** $-\binom{50}1\cdot10+1=-499$: $\bmod100$ this is $1$.

**✅ Answer.** $01$

> [!WARNING]
> **Trap.** Using only the last digit.

</details>

---

<a id="m9"></a>
### M9 · Remainder with small numbers

![M9 Remainder with small numbers](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the remainder when $2^{100}$ is divided by $7$.

> [!TIP]
> 🧭 **Think first.** Look for a power near a multiple of $7$: $2^3=8=7+1$.

**Step 1.** $2^{100}=2\cdot8^{33}=2(7+1)^{33}$.

**Step 2.** $=2(7k+1)$.

**✅ Answer.** $2$

> [!WARNING]
> **Trap.** Taking $2^{100}=(7-5)^{100}$: that does not help.

</details>

---

<a id="m10"></a>
### M10 · Weighted sum

![M10 Weighted sum](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\displaystyle\sum_{r=0}^{10}r\binom{10}r$.

> [!TIP]
> 🧭 **Think first.** $r\binom nr=n\binom{n-1}{r-1}$, or differentiate $(1+x)^{10}$.

**Step 1.** $10\sum\binom9{r-1}=10\cdot2^9$.

**✅ Answer.** $5120$

> [!WARNING]
> **Trap.** Taking $\frac{10\cdot11}2\cdot2^{10}$.

</details>

---

<a id="m11"></a>
### M11 · Coefficients with alternating signs

![M11 Coefficients with alternating signs](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $(1+x-2x^2)^6=a_0+a_1x+\dots+a_{12}x^{12}$. Find $a_0+a_2+a_4+\dots+a_{12}$.

> [!TIP]
> 🧭 **Think first.** Put $x=1$ and $x=-1$ and add.

**Step 1.** $x=1$: $0$. $x=-1$: $(-2)^6=64$.

**Step 2.** Half of the sum.

**✅ Answer.** $32$

> [!WARNING]
> **Trap.** Forgetting to halve.

</details>

---

<a id="m12"></a>
### M12 · Two unknowns

![M12 Two unknowns](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In $(1+ax)^n$ the first three terms are $1+12x+64x^2$. Find $a$ and $n$.

> [!TIP]
> 🧭 **Think first.** $na=12$ and $\dfrac{n(n-1)}2a^2=64$.

**Step 1.** $n^2a^2-na^2=128$: $144-12a=128$.

**Step 2.** $a=\dfrac43$, $n=9$.

**✅ Answer.** $a=\dfrac43$, $n=9$

> [!WARNING]
> **Trap.** Forgetting to square $a$.

</details>

---

<a id="m13"></a>
### M13 · Any power

![M13 Any power](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Expand $(1-2x)^{-1/2}$ up to $x^2$. For which $x$ is this allowed?

> [!TIP]
> 🧭 **Think first.** $(1+z)^n=1+nz+\dfrac{n(n-1)}2z^2+\cdots$ with $z=-2x$, $n=-\frac12$.

**Step 1.** $1+x+\dfrac{\frac34}2\cdot4x^2$.

**Step 2.** $|2x|<1$.

**✅ Answer.** $1+x+\dfrac32x^2+\cdots$, for $|x|<\dfrac12$

> [!WARNING]
> **Trap.** Forgetting the condition $|z|<1$.

</details>

---

<a id="m14"></a>
### M14 · Approximation

![M14 Approximation](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find an approximate value of $\sqrt[3]{1003}$ (four decimal places).

> [!TIP]
> 🧭 **Think first.** $\sqrt[3]{1003}=10(1+0.003)^{1/3}$.

**Step 1.** $\approx10\left(1+\dfrac{0.003}3\right)$, the next term is about $-10^{-5}$.

**✅ Answer.** $10.0100$

> [!WARNING]
> **Trap.** Writing $\sqrt[3]{1000}+\sqrt[3]3$.

</details>

---

<a id="m15"></a>
### M15 · Constant in a product

![M15 Constant in a product](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the constant term in $\left(1+x+2x^3\right)\left(\dfrac32x^2-\dfrac1{3x}\right)^9$.

> [!TIP]
> 🧭 **Think first.** The second bracket must deliver $x^0$, $x^{-1}$ and $x^{-3}$.

**Step 1.** $T_{r+1}=\binom9r\left(\dfrac32\right)^{9-r}\left(-\dfrac13\right)^rx^{18-3r}$. $x^0$: $r=6$: $84\cdot\dfrac{27}8\cdot\dfrac1{729}=\dfrac7{18}$. $x^{-1}$: impossible.

**Step 2.** $x^{-3}$: $r=7$: $-36\cdot\dfrac94\cdot\dfrac1{2187}=-\dfrac1{27}$.

**Step 3.** $\dfrac7{18}+2\cdot\left(-\dfrac1{27}\right)$.

**✅ Answer.** $\dfrac{17}{54}$

> [!WARNING]
> **Trap.** Taking only the first of the three contributions.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Integer and fractional part

![A1 Integer and fractional part](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $R=(5+2\sqrt6)^n$, $I=[R]$ and $f=R-I$. Find $R(1-f)$ and show that $I$ is odd.

> [!TIP]
> 🧭 **Think first.** Look at $G=(5-2\sqrt6)^n$, which lies between $0$ and $1$.

**Step 1.** $R+G$ is an even integer: the roots cancel, the rest is doubled.

**Step 2.** $I+f+G$ integer with $0<f+G<2$: $f+G=1$. So $G=1-f$ and $I=$ even $-1$.

**Step 3.** $R\thinspace G=(25-24)^n$.

**✅ Answer.** $R(1-f)=1$; $I$ is odd

> [!WARNING]
> **Trap.** Calculating $R$ for small $n$ only.

</details>

---

<a id="a2"></a>
### A2 · Sum of products

![A2 Sum of products](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\binom{10}0\binom{10}1+\binom{10}1\binom{10}2+\dots+\binom{10}9\binom{10}{10}$.

> [!TIP]
> 🧭 **Think first.** $\binom{10}{r}=\binom{10}{10-r}$. Then it is a coefficient in $(1+x)^{20}$.

**Step 1.** $\sum\binom{10}{10-r}\binom{10}{r+1}$: the lower numbers add up to $11$.

**✅ Answer.** $\binom{20}{11}=\binom{20}9=167960$

> [!WARNING]
> **Trap.** Writing $\binom{20}{10}$. That is the sum of the squares.

</details>

---

<a id="a3"></a>
### A3 · Trinomial

![A3 Trinomial](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the coefficient of $x^4$ in $(1+x+x^2)^{10}$.

> [!TIP]
> 🧭 **Think first.** General term $\dfrac{10!}{p!\thinspace q!\thinspace s!}x^{q+2s}$ with $p+q+s=10$.

**Step 1.** $q+2s=4$: $(q,s)=(4,0),(2,1),(0,2)$.

**Step 2.** $\binom{10}4+\dfrac{10!}{7!\thinspace 2!\thinspace 1!}+\binom{10}2=210+360+45$.

**✅ Answer.** $615$

> [!WARNING]
> **Trap.** Forgetting one of the three cases.

</details>

---

<a id="a4"></a>
### A4 · Statements about coefficients

![A4 Statements about coefficients](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $(1+x)^n=C_0+C_1x+\dots+C_nx^n$. Which are true?<br>(A) $C_0+C_1+\dots+C_n=2^n$<br>(B) $C_0-C_1+C_2-\dots=0$ for $n\ge1$<br>(C) $C_1+2C_2+\dots+nC_n=n2^{n-1}$<br>(D) $C_0^2+C_1^2+\dots+C_n^2=2^{2n}$

> [!TIP]
> 🧭 **Think first.** Test with $n=2$: $1,2,1$.

**Step 1.** **(A) true.** $x=1$.

**Step 2.** **(B) true.** $x=-1$.

**Step 3.** **(C) true.** $2+2=4=2\cdot2$.

**Step 4.** **(D) false.** $1+4+1=6=\binom42$, not $16$.

**✅ Answer.** (A), (B), (C)

> [!WARNING]
> **Trap.** Squaring the sum instead of the terms.

</details>

---

<a id="a5"></a>
### A5 · Fractions of coefficients

![A5 Fractions of coefficients](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\sum_{r=0}^{9}\dfrac1{r+1}\binom9r$.

> [!TIP]
> 🧭 **Think first.** $\dfrac1{r+1}\binom nr=\dfrac1{n+1}\binom{n+1}{r+1}$.

**Step 1.** $\dfrac1{10}\left(\binom{10}1+\dots+\binom{10}{10}\right)=\dfrac{2^{10}-1}{10}$.

**✅ Answer.** $\dfrac{1023}{10}$

> [!WARNING]
> **Trap.** Forgetting to subtract $\binom{10}0$.

</details>

---

<a id="a6"></a>
### A6 · Greatest coefficient

![A6 Greatest coefficient](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the greatest coefficient in $(3+2x)^{15}$. At which power of $x$ does it stand?

> [!TIP]
> 🧭 **Think first.** Ratio of the coefficients: $\dfrac{15-r+1}r\cdot\dfrac23\ge1$.

**Step 1.** $32-2r\ge3r$, $r\le6.4$.

**Step 2.** $r=6$: $\binom{15}6\cdot3^9\cdot2^6$.

**✅ Answer.** $5005\cdot3^9\cdot2^6$, at $x^6$

> [!WARNING]
> **Trap.** Taking the middle of the row, $r=7$ or $8$.

</details>

---

<a id="a7"></a>
### A7 · Matching: values

![A7 Matching: values](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match each expression with its value.
>
> | Expression | Value |
> |---|---|
> | (P) constant term of $\left(x+\frac1x\right)^6$ | (1) $32$ |
> | (Q) $\binom60+\binom62+\binom64+\binom66$ | (2) $20$ |
> | (R) number of terms of $(a+b+c)^5$ | (3) $4$ |
> | (S) remainder of $3^4$ divided by $7$ | (4) $21$ |

> [!TIP]
> 🧭 **Think first.** R: count the solutions of $p+q+s=5$.

**Step 1.** P: $\binom63$. Q: $2^5$.

**Step 2.** R: $\binom72$. S: $81=77+4$.

**✅ Answer.** P→2, Q→1, R→4, S→3

> [!WARNING]
> **Trap.** Writing $n+1=6$ terms for R.

</details>

---

<a id="a8"></a>
### A8 · A telescoping of powers

![A8 A telescoping of powers](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the coefficient of $x^{50}$ in $(1+x)^{100}+2x(1+x)^{99}$. Write it with $\binom{100}{50}$.

> [!TIP]
> 🧭 **Think first.** Second part: coefficient of $x^{49}$ in $(1+x)^{99}$, doubled.

**Step 1.** $\binom{99}{49}=\dfrac{50}{100}\binom{100}{50}$.

**Step 2.** $\binom{100}{50}+2\cdot\dfrac12\binom{100}{50}$.

**✅ Answer.** $2\binom{100}{50}$

> [!WARNING]
> **Trap.** Reading the coefficient of $x^{50}$ in both parts.

</details>

---

<a id="a9"></a>
### A9 · Series of geometric type

![A9 Series of geometric type](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the coefficient of $x^{5}$ in $(1+x)^{5}+(1+x)^6+\dots+(1+x)^{20}$.

> [!TIP]
> 🧭 **Think first.** Either the hockey stick, or first sum the geometric series.

**Step 1.** $\binom55+\binom65+\dots+\binom{20}5=\binom{21}6$.

**✅ Answer.** $54264$

> [!WARNING]
> **Trap.** Forgetting that the first bracket also contributes.

</details>

---

<a id="a10"></a>
### A10 · Remainder of a large power

![A10 Remainder of a large power](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the remainder when $5^{99}$ is divided by $13$.

> [!TIP]
> 🧭 **Think first.** $5^2=25=26-1$.

**Step 1.** $5^{99}=5\cdot25^{49}=5(26-1)^{49}$.

**Step 2.** Remainder of $5\cdot(-1)=-5$.

**✅ Answer.** $8$

> [!WARNING]
> **Trap.** Giving $-5$. A remainder lies between $0$ and $12$.

</details>

---

<a id="a11"></a>
### A11 · Irrational terms

![A11 Irrational terms](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many irrational terms are in $\left(\sqrt[8]5+\sqrt[6]2\right)^{100}$?

> [!TIP]
> 🧭 **Think first.** Count the rational ones first.

**Step 1.** $5^{(100-r)/8}2^{r/6}$: $r$ divisible by $6$ and $100-r$ by $8$, so $r\equiv4\pmod8$.

**Step 2.** $r=12,36,60,84$: $4$ terms of $101$.

**✅ Answer.** $97$

> [!WARNING]
> **Trap.** Taking $100$ terms instead of $101$.

</details>

---

<a id="a12"></a>
### A12 · Differentiated sum

![A12 Differentiated sum](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\sum_{r=0}^{8}(-1)^rr^2\binom8r$ and $\displaystyle\sum_{r=0}^8r^2\binom8r$.

> [!TIP]
> 🧭 **Think first.** $r^2=r(r-1)+r$ and $r(r-1)\binom nr=n(n-1)\binom{n-2}{r-2}$.

**Step 1.** Second: $56\cdot2^6+8\cdot2^7=3584+1024$.

**Step 2.** First: the same with alternating signs: $0+0$.

**✅ Answer.** $0$; $4608$

> [!WARNING]
> **Trap.** Squaring the sum $\sum r\binom8r$.

</details>

---

<a id="a13"></a>
### A13 · Condition on the exponent

![A13 Condition on the exponent](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The coefficient of $x^7$ in $\left(ax^2+\dfrac1{bx}\right)^{11}$ equals the coefficient of $x^{-7}$ in $\left(ax-\dfrac1{bx^2}\right)^{11}$. What follows for $a$ and $b$?

> [!TIP]
> 🧭 **Think first.** Find $r$ in both.

**Step 1.** $22-3r=7$: $r=5$: $\binom{11}5\dfrac{a^6}{b^5}$.

**Step 2.** $11-3r=-7$: $r=6$: $\binom{11}6\dfrac{a^5}{b^6}$.

**✅ Answer.** $ab=1$

> [!WARNING]
> **Trap.** Sign error: $(-1)^6=+1$.

</details>

---

<a id="a14"></a>
### A14 · Sum with powers of two

![A14 Sum with powers of two](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\binom{12}0+2\binom{12}1+2^2\binom{12}2+\dots+2^{12}\binom{12}{12}$, and with alternating signs.

> [!TIP]
> 🧭 **Think first.** Read it backwards: which bracket was expanded?

**Step 1.** $(1+2)^{12}$ and $(1-2)^{12}$.

**✅ Answer.** $3^{12}=531441$; $1$

> [!WARNING]
> **Trap.** Taking $2^{12}\cdot2^{12}$.

</details>

---

<a id="a15"></a>
### A15 · Digits at the end

![A15 Digits at the end](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the last three digits of $17^{256}$.

> [!TIP]
> 🧭 **Think first.** $17^2=289=290-1$. So $17^{256}=(290-1)^{128}$.

**Step 1.** Modulo $1000$: $1-128\cdot290+\binom{128}2\cdot290^2$ (higher terms contain $1000$).

**Step 2.** $128\cdot290=37120$; $8128\cdot84100=683564800$.

**Step 3.** $1-120+800$.

**✅ Answer.** $681$

> [!WARNING]
> **Trap.** Stopping after the linear term.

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
