# Binomial Theorem — Learn It Step by Step

> **Start here if the chapter is new for you.** From Pascal's triangle to remainders of giant powers and sums of coefficients.
> You need only: multiplying brackets, powers, and $\binom nr$ = number of ways to choose $r$ of $n$ (chapter 4).
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Pascal's triangle](#l1) 🎬
2. [Why "choose" stands there](#l2) 🎬
3. [Catch a certain power](#l3)
4. [Neighbours and the middle](#l4)
5. [Sums without adding](#l5)
6. [Two brackets, three terms](#l6)
7. [The partner with the minus](#l7)
8. [Remainders of giants](#l8) 🎬
9. [Which terms are whole or rational?](#l9)
10. [The greatest term](#l10) 🎬
11. [Sums with weights](#l11)
12. [Any exponent at all](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Pascal's triangle

![1. Pascal's triangle](./assets/learn/l1.webp)

🎬 **Moving picture.** Each number is the sum of the two above it. Row number n holds the coefficients of (a + b)^n.

![Moving picture: pascal](./assets/anim/pascal.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(a+b)^2=a^2+2ab+b^2$. $(a+b)^3=a^3+3a^2b+3ab^2+b^3$. Write only the numbers: $1\ 2\ 1$ and $1\ 3\ 3\ 1$. Each one is the sum of the two above it. Why?


**🤔 Think**

1. $(a+b)^3=(a+b)\cdot(a+b)^2$. The term $a^2b$ comes twice: from $a\cdot2ab$ and from $b\cdot a^2$: $2+1=3$.
2. So two neighbours above always add up to the one below.
3. Powers: $a$ goes down, $b$ goes up, together always $n$.
4. $(a-b)^n$: every odd power of $b$ gets a minus: signs swing.
5. There are $n+1$ terms.

**⭐ Result**

$$\boxed{1\quad4\quad6\quad4\quad1:\quad(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4}$$

**🔍 Test it**

$a=b=1$: $2^4=16=1+4+6+4+1$. Correct.

**⚠️ A common wrong idea**

"$(a+b)^2=a^2+b^2$." A square with side $a+b$ has two more rectangles $ab$. Test with $1+1$: $4$, not $2$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you see from the powers that a term was forgotten?

*Answer:* In each term the two exponents add to $n$, and they change by one from term to term.

**Step 1 (easy).** Expand $(x+2)^4$.

*Answer:* $\mathbf{x^4+8x^3+24x^2+32x+16}$.

**Step 2 (medium).** Expand $(2x-3)^3$.

*Answer:* $8x^3-3\cdot4x^2\cdot3+3\cdot2x\cdot9-27=\mathbf{8x^3-36x^2+54x-27}$.

**Step 3 (hard).** Find $1.02^5$ exactly to four decimals with Pascal.

*Answer:* $1+5\cdot0.02+10\cdot0.0004+10\cdot0.000008+\ldots=1+0.1+0.004+0.00008=\mathbf{1.1041}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--expand) · [B2](./02-solved-numericals.md#b2--with-a-minus) · [P1](./03-practice.md#p1--short-expansion) · [P2](./03-practice.md#p2--pascal)

---

<a id="l2"></a>
## 2. Why "choose" stands there

![2. Why "choose" stands there](./assets/learn/l2.webp)

🎬 **Moving picture.** Five brackets. From each one you take a or b. For a³b² choose the two brackets that give b.

![Moving picture: pick](./assets/anim/pick.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(a+b)^5$: five brackets. To multiply out means: take from **each** bracket either $a$ or $b$. How often do you get $a^3b^2$? As often as you can choose the two brackets that give $b$: $\binom52=10$.


**🤔 Think**

1. $b^r$: choose $r$ of $n$ brackets: $\binom nr$ times.
2. So $(a+b)^n=\sum\binom nra^{n-r}b^r$.
3. **General term:** $T_{r+1}=\binom nra^{n-r}b^r$. The term with $r$ is number $r+1$, because $r$ starts with $0$.
4. The k-th term from the end has the number $n-k+2$ from the front.
5. The sign and the number belong to $b$: in $(2x-3)^n$ is $b=-3$.

**⭐ Result**

$$\boxed{(a+b)^n=\sum_{r=0}^n\binom nra^{n-r}b^r\qquad T_{r+1}=\binom nra^{n-r}b^r}$$

**🔍 Test it**

$n=2$: $\binom20,\binom21,\binom22=1,2,1$. Correct.

**⚠️ A common wrong idea**

"The 4th term has $r=4$." It has $r=3$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $\binom nr+\binom n{r-1}=\binom{n+1}r$ the same as the rule of the triangle?

*Answer:* From the last bracket you take $a$ (then $r$ times $b$ from the others) or $b$ (then $r-1$ times).

**Step 1 (easy).** Find the 4th term of $(x+2)^7$.

*Answer:* $r=3$: $\binom73x^4\cdot8=\mathbf{280x^4}$.

**Step 2 (medium).** Find the 5th term from the end of $(x-1)^{10}$.

*Answer:* $11$ terms: the 7th: $r=6$: $\binom{10}6x^4=\mathbf{210x^4}$.

**Step 3 (hard).** The first three terms of $(1+ax)^n$ are $1+12x+60x^2$. Find $a$ and $n$.

*Answer:* $na=12$, $\frac{n(n-1)}2a^2=60$: $\frac{144-12a}2=60$: $a=\mathbf2$, $n=\mathbf6$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--number-of-terms) · [B4](./02-solved-numericals.md#b4--a-general-term) · [P3](./03-practice.md#p3--third-term) · [P6](./03-practice.md#p6--term-from-the-end) · [M5](./02-solved-numericals.md#m5--three-terms-known)

---

<a id="l3"></a>
## 3. Catch a certain power

![3. Catch a certain power](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Find the $x^3$ in $\left(x^2+\frac1x\right)^9$. Not by writing ten terms. Write the general term, collect the power of $x$, and set it equal to $3$.


**🤔 Think**

1. $T_{r+1}=\binom9r(x^2)^{9-r}\left(\frac1x\right)^r=\binom9rx^{18-3r}$.
2. $18-3r=3$: $r=5$.
3. Constant term: exponent $0$.
4. $r$ must be whole and from $0$ to $n$. Otherwise this power does not exist: coefficient $0$.
5. All numbers of $a$ and $b$ go along with their powers.

**⭐ Result**

$$\boxed{T_{r+1}\ \to\ \text{collect the power of }x\ \to\ \text{set equal}\ \to\ r}$$

**🔍 Test it**

$\left(x+\frac1x\right)^2=x^2+2+\frac1{x^2}$: $2-2r=0$: $r=1$: $\binom21=2$. Correct.

**⚠️ A common wrong idea**

Only giving $\binom nr$ and forgetting the numbers inside: in $(1+2x)^7$ the coefficient of $x^3$ is $\binom73\cdot2^3$, not $35$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which powers appear in $\left(x+\frac1x\right)^7$? Is there a constant term?

*Answer:* $7,5,3,1,-1,\ldots$: only odd ones. No.

**Step 1 (easy).** Find the coefficient of $x^3$ in $(1+2x)^7$.

*Answer:* $35\cdot8=\mathbf{280}$.

**Step 2 (medium).** Find the constant term of $\left(x^2-\frac2x\right)^6$.

*Answer:* $12-3r=0$: $r=4$: $\binom64\cdot16=\mathbf{240}$.

**Step 3 (hard).** In $\left(ax^2+\frac1{bx}\right)^{11}$ the coefficient of $x^7$ equals that of $x^{-7}$ in $\left(ax-\frac1{bx^2}\right)^{11}$. Find $ab$.

*Answer:* First: $22-3r=7$: $r=5$: $\binom{11}5\frac{a^6}{b^5}$. Second: $11-3r=-7$: $r=6$: $\binom{11}6\frac{a^5}{b^6}$. Equal: $ab=\mathbf1$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--coefficient) · [B8](./02-solved-numericals.md#b8--constant-term) · [P4](./03-practice.md#p4--coefficient) · [P5](./03-practice.md#p5--negative-sign) · [P7](./03-practice.md#p7--constant) · [P8](./03-practice.md#p8--no-constant) · [P16](./03-practice.md#p16--with-x-squared) · [P17](./03-practice.md#p17--term-without-x) · [M1](./02-solved-numericals.md#m1--coefficient-with-a-negative-power)

---

<a id="l4"></a>
## 4. Neighbours and the middle

![4. Neighbours and the middle](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The triangle is a mountain: it rises to the middle, then falls symmetrically. To compare two neighbours do not calculate both. Their quotient is a simple fraction.


**🤔 Think**

1. $n$ even: one middle term, $r=\frac n2$. $n$ odd: two, $r=\frac{n-1}2$ and $\frac{n+1}2$.
2. $\frac{\binom nr}{\binom n{r-1}}=\frac{n-r+1}r$. In the factorials almost all cancels.
3. "Three neighbours $1:7:42$" gives two such quotients: two equations for $n$ and $r$.
4. Equal coefficients $\binom nr=\binom ns$: $r+s=n$.

**⭐ Result**

$$\boxed{\frac{\binom nr}{\binom n{r-1}}=\frac{n-r+1}r\qquad\text{middle: }r=\frac n2}$$

**🔍 Test it**

$\frac{\binom52}{\binom51}=\frac{10}5=2$. $\frac{5-2+1}2=2$. Correct.

**⚠️ A common wrong idea**

Mixing "coefficient" and "binomial coefficient". In $(1+2x)^n$ they are different: $\binom nr2^r$ and $\binom nr$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the greatest binomial coefficient in the middle?

*Answer:* $\frac{n-r+1}r\gt1$ as long as $r\lt\frac{n+1}2$: until there it grows.

**Step 1 (easy).** Find the middle term of $\left(x+\frac1x\right)^8$.

*Answer:* $r=4$: $\mathbf{70}$.

**Step 2 (medium).** In $(1+x)^n$ the coefficients of the 5th and 9th term are equal. Find $n$.

*Answer:* $4+8=\mathbf{12}$.

**Step 3 (hard).** Three neighbouring coefficients of $(1+x)^n$ are in the ratio $1:7:42$. Find $n$.

*Answer:* $\frac{n-r+1}r=7$ and $\frac{n-r}{r+1}=6$: $n+1=8r$, $n=7r+6$: $r=7$, $n=\mathbf{55}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--middle-term) · [B7](./02-solved-numericals.md#b7--two-middle-terms) · [B13](./02-solved-numericals.md#b13--unknown-exponent) · [M4](./02-solved-numericals.md#m4--three-coefficients-in-ap) · [M12](./02-solved-numericals.md#m12--two-unknowns) · [P12](./03-practice.md#p12--equal-coefficients) · [P15](./03-practice.md#p15--middle-coefficient) · [P18](./03-practice.md#p18--unknown-number) · [P20](./03-practice.md#p20--ratio) · [A13](./02-solved-numericals.md#a13--condition-on-the-exponent)

---

<a id="l5"></a>
## 5. Sums without adding

![5. Sums without adding](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\binom{10}0+\binom{10}1+\dots+\binom{10}{10}$: eleven numbers to add? Look at $(1+x)^{10}$ and put $x=1$. On the left $2^{10}$, on the right just this sum. Finished.


**🤔 Think**

1. Any polynomial: sum of its coefficients = value at $x=1$.
2. $x=-1$: the same with swinging signs. So for $(1+x)^n$: $C_0-C_1+C_2-\ldots=0$.
3. Even places: $\frac{f(1)+f(-1)}2$. Odd places: $\frac{f(1)-f(-1)}2$.
4. $C_0+C_2+\ldots=C_1+C_3+\ldots=2^{n-1}$.
5. A factor $2^r$ in the sum? Then $x=2$: $\sum\binom nr2^r=3^n$.
6. Only **half** of the coefficients: use the symmetry.

**⭐ Result**

$$\boxed{\sum\binom nr=2^n\qquad\sum(-1)^r\binom nr=0\qquad\text{even places}=\frac{f(1)+f(-1)}2}$$

**🔍 Test it**

$1+3+3+1=8$. $1-3+3-1=0$. Correct.

**⚠️ A common wrong idea**

Sum of the coefficients of $(3x-2y)^5$ is not $2^5$. Put $x=y=1$: $1$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does $\sum\binom nr=2^n$ say about sets?

*Answer:* All subsets, sorted by size.

**Step 1 (easy).** Sum of the coefficients of $(1+x-3x^2)^{10}$?

*Answer:* $(-1)^{10}=\mathbf1$.

**Step 2 (medium).** $(1+x+x^2)^n=a_0+a_1x+\dots+a_{2n}x^{2n}$. Find $a_0+a_2+a_4+\ldots$

*Answer:* $f(1)=3^n$, $f(-1)=1$: $\mathbf{\frac{3^n+1}2}$. ($n=1$: $1+1=2$. Correct.)

**Step 3 (hard).** Find $\binom{15}0+\binom{15}1+\dots+\binom{15}7$, and $\binom{10}0+\binom{10}1+\dots+\binom{10}4$.

*Answer:* Half of $2^{15}$: $\mathbf{2^{14}}$. $\frac{2^{10}-\binom{10}5}2=\frac{1024-252}2=\mathbf{386}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--sum-of-the-coefficients) · [B10](./02-solved-numericals.md#b10--sum-of-binomial-numbers) · [P9](./03-practice.md#p9--put-one) · [P11](./03-practice.md#p11--halves) · [P30](./03-practice.md#p30--alternate-sum) · [P35](./03-practice.md#p35--which-are-true) · [P36](./03-practice.md#p36--matching-coefficients) · [P38](./03-practice.md#p38--sum-with-sign) · [M11](./02-solved-numericals.md#m11--coefficients-with-alternating-signs) · [A4](./02-solved-numericals.md#a4--statements-about-coefficients) · [A7](./02-solved-numericals.md#a7--matching-values)

---

<a id="l6"></a>
## 6. Two brackets, three terms

![6. Two brackets, three terms](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$x^3$ in $(1+x)^5(1-2x)^4$: it can come as $1\cdot x^3$, $x\cdot x^2$, $x^2\cdot x$, $x^3\cdot1$. A small table with four rows, nothing more.


**🤔 Think**

1. List all pairs of powers that add up to the wanted one. Multiply, add.
2. First look: can you simplify? $(1+x)^5(1-x)^5=(1-x^2)^5$.
3. **Three terms** $(a+b+c)^n$: choose from which brackets $a$, $b$, $c$ come: $\frac{n!}{p!\thinspace q!\thinspace s!}$ with $p+q+s=n$.
4. Number of terms: solutions of $p+q+s=n$: $\binom{n+2}2$.
5. Condition like $x^4$ in $(1+x+x^2)^n$: $q+2s=4$: list all solutions.

**⭐ Result**

$$\boxed{(a+b+c)^n:\ \frac{n!}{p!\thinspace q!\thinspace s!}\thinspace a^pb^qc^s,\quad p+q+s=n\qquad\binom{n+2}2\text{ terms}}$$

**🔍 Test it**

$(a+b+c)^2$: $ab$: $\frac{2!}{1!1!0!}=2$. $6$ terms $=\binom42$. Correct.

**⚠️ A common wrong idea**

Counting terms of $(1+x+x^2)^n$ with $\binom{n+2}2$. Here many fall together: only $2n+1$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is there only one row for each solution $(p,q,s)$, but the factor $\frac{n!}{p!q!s!}$?

*Answer:* The factor already counts all orders in which the brackets can give this product.

**Step 1 (easy).** Coefficient of $x^2$ in $(1+x)^4(1-x)^3$?

*Answer:* $6\cdot1+4\cdot(-3)+1\cdot3=\mathbf{-3}$.

**Step 2 (medium).** Coefficient of $a^2b^3c$ in $(a+b+c)^6$?

*Answer:* $\frac{6!}{2!\thinspace3!\thinspace1!}=\mathbf{60}$.

**Step 3 (hard).** Coefficient of $x^4$ in $(1+x+x^2)^5$?

*Answer:* $q+2s=4$, $p=5-q-s$: $(q,s)=(4,0)$: $5$; $(2,1)$: $\frac{5!}{2!2!1!}=30$; $(0,2)$: $10$. $\mathbf{45}$.

</details>

🎯 **More of this kind:** [M3](./02-solved-numericals.md#m3--product-of-two-brackets) · [M15](./02-solved-numericals.md#m15--constant-in-a-product) · [P19](./03-practice.md#p19--two-brackets) · [P31](./03-practice.md#p31--fraction-bracket) · [P29](./03-practice.md#p29--number-of-terms) · [P39](./03-practice.md#p39--three-factors) · [P40](./03-practice.md#p40--with-numbers-in-it) · [A3](./02-solved-numericals.md#a3--trinomial)

---

<a id="l7"></a>
## 7. The partner with the minus

![7. The partner with the minus](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(\sqrt2+1)^6$ is not a whole number: $197.995\ldots$ But add its partner $(\sqrt2-1)^6$, a tiny number: exactly $198$. The roots cancel. So the giant sits just below a whole number.


**🤔 Think**

1. $(a+b)^n+(a-b)^n$: the odd powers of $b$ cancel, the others double.
2. $(a+b)^n-(a-b)^n$: only the odd ones remain, doubled.
3. With roots: $a=\sqrt2$, $b=1$, $n$ even: sum is whole.
4. The partner lies between $0$ and $1$: call it $g$. Then $R=(\sqrt2+1)^6=N-g$. Whole part $N-1$, fractional part $1-g$.
5. And $R\cdot g=(2-1)^6=1$: often this is the question.

**⭐ Result**

$$\boxed{(a+b)^n+(a-b)^n=2\left[\tbinom n0a^n+\tbinom n2a^{n-2}b^2+\cdots\right]}$$

**🔍 Test it**

$n=2$: $2(a^2+b^2)$. Correct.

**⚠️ A common wrong idea**

Taking the sum in every case. If the partner's power is negative ($a\lt b$, $n$ odd), look at the sign: sometimes the **difference** is whole.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many terms has $(1+x)^{11}+(1-x)^{11}$?

*Answer:* Only even powers $0,2,\ldots,10$: six.

**Step 1 (easy).** Find $(\sqrt3+1)^4+(\sqrt3-1)^4$.

*Answer:* $2(9+6\cdot3+1)=\mathbf{56}$.

**Step 2 (medium).** Find the whole part of $(2+\sqrt3)^4$.

*Answer:* Sum with the partner: $2(16+6\cdot4\cdot3+9)=194$. Partner between $0$ and $1$: $\mathbf{193}$.

**Step 3 (hard).** $R=(5\sqrt5+11)^{2n+1}$, $f$ its fractional part. Find $Rf$.

*Answer:* $g=(5\sqrt5-11)^{2n+1}$, $0\lt g\lt1$ ($5\sqrt5=11.18$). $R-g$ is whole (odd powers of $11$ remain), so $f=g$.

$Rf=(125-121)^{2n+1}=\mathbf{4^{2n+1}}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--sum-and-difference) · [P13](./03-practice.md#p13--roots-cancel) · [P37](./03-practice.md#p37--integer-part) · [A1](./02-solved-numericals.md#a1--integer-and-fractional-part)

---

<a id="l8"></a>
## 8. Remainders of giants

![8. Remainders of giants](./assets/learn/l8.webp)

🎬 **Moving picture.** Powers of 7 on a clock with 10 hours. The last digits run round: 7, 9, 3, 1, and again.

![Moving picture: clock](./assets/anim/clock.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$7^{100}$ divided by $5$: the number has $85$ digits. But $7^2=49=50-1$. So $7^{100}=(50-1)^{50}$: all terms contain $50$, except the last: $(-1)^{50}=1$. Remainder $1$.


**🤔 Think**

1. Write the base as (multiple of the divisor) $\pm1$. If necessary, square or cube it first.
2. All terms with the multiple disappear. The last one remains.
3. Remainder negative? Add the divisor: $-1$ by $9$: remainder $8$.
4. A factor remains in front: $2^{100}=2\cdot(2^3)^{33}=2\cdot(7+1)^{33}$.
5. **Last two digits:** divisor $100$: keep the last two terms: $(10k\pm1)^n=\ldots\pm n\cdot10k\pm1$.
6. **Divisible by** $x^2$: $(1+x)^n-1-nx$: everything from $x^2$ on.

**⭐ Result**

$$\boxed{(km\pm1)^n=\text{multiple of }m\ +\ (\pm1)^n}$$

**🔍 Test it**

$7^2=49$, by $5$: $4$. $7^4=2401$: $1$. $7^{100}=(7^4)^{25}$: $1$. Correct.

**⚠️ A common wrong idea**

Writing $7^{100}=(5+2)^{100}$ and stopping. The last term $2^{100}$ is still larger than $5$. You need $\pm1$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $101^{50}$ or $100^{50}+99^{50}$ greater?

*Answer:* $101^{50}-99^{50}=2\left(50\cdot100^{49}+\ldots\right)=100^{50}+\text{positive}$: $101^{50}$ is greater.

**Step 1 (easy).** Find the remainder of $2^{100}$ by $7$.

*Answer:* $2\cdot8^{33}$: $\mathbf2$.

**Step 2 (medium).** Find the last two digits of $3^{100}$.

*Answer:* $9^{50}=(10-1)^{50}=\ldots-50\cdot10+1$: $-500$ gives $00$: $\mathbf{01}$.

**Step 3 (hard).** Show that $3^{2n+2}-8n-9$ is always divisible by $64$.

*Answer:* $9^{n+1}=(1+8)^{n+1}=1+8(n+1)+\text{multiples of }64$.

Minus $8n+9$: only the multiples of $64$ remain.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--a-power-by-hand) · [B14](./02-solved-numericals.md#b14--remainder) · [B15](./02-solved-numericals.md#b15--which-is-larger) · [M7](./02-solved-numericals.md#m7--divisibility) · [M8](./02-solved-numericals.md#m8--last-digits) · [M9](./02-solved-numericals.md#m9--remainder-with-small-numbers) · [P10](./03-practice.md#p10--almost-a-hundred) · [P14](./03-practice.md#p14--small-remainder) · [P22](./03-practice.md#p22--divisible) · [P23](./03-practice.md#p23--remainder-seven) · [P24](./03-practice.md#p24--remainder-seventeen) · [P25](./03-practice.md#p25--last-digit) · [P43](./03-practice.md#p43--remainder-nine) · [P44](./03-practice.md#p44--two-digits) · [A10](./02-solved-numericals.md#a10--remainder-of-a-large-power) · [A15](./02-solved-numericals.md#a15--digits-at-the-end)

---

<a id="l9"></a>
## 9. Which terms are whole or rational?

![9. Which terms are whole or rational?](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(\sqrt2+\sqrt[3]3)^{12}$ has $13$ terms, most of them ugly. Only where both roots disappear do rational numbers stand. The exponents decide, not the size.


**🤔 Think**

1. General term: $\binom{12}r2^{(12-r)/2}3^{r/3}$.
2. Both exponents must be **whole**: $12-r$ even and $r$ divisible by $3$: $r=0,6,12$.
3. How many such $r$? They form an AP.
4. Irrational terms: all minus these.
5. Prime bases like $2$ and $3$: no help from each other. With $2$ and $4$ first write both as powers of $2$.

**⭐ Result**

$$\boxed{\text{all exponents whole}\ \to\ r\text{ in steps of an LCM}\ \to\ \text{count}}$$

**🔍 Test it**

$(1+\sqrt2)^2=1+2\sqrt2+2$: $r=0,2$ rational: two terms. Correct.

**⚠️ A common wrong idea**

Forgetting $r=0$. Zero is divisible by everything.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is the sum of all rational terms also the "rational part" of the number?

*Answer:* Yes: the irrational terms cannot cancel into rationals here, all signs are plus.

**Step 1 (easy).** How many rational terms has $(\sqrt3+\sqrt[4]5)^{20}$?

*Answer:* $20-r$ even, $r$ divisible by $4$: $0,4,\ldots,20$: $\mathbf6$.

**Step 2 (medium).** Find the sum of the rational terms of $(\sqrt2+\sqrt[3]3)^6$.

*Answer:* $r=0$: $2^3=8$. $r=6$: $3^2=9$. ($r=3$: $2^{3/2}$, no.) $\mathbf{17}$.

**Step 3 (hard).** How many irrational terms has $(\sqrt[8]5+\sqrt[6]2)^{100}$?

*Answer:* $r$ divisible by $6$, $100-r$ by $8$: $r=12,36,60,84$: $4$ rational. $101-4=\mathbf{97}$.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2--terms-with-integers) · [P21](./03-practice.md#p21--rational-terms) · [A11](./02-solved-numericals.md#a11--irrational-terms)

---

<a id="l10"></a>
## 10. The greatest term

![10. The greatest term](./assets/learn/l10.webp)

🎬 **Moving picture.** The bars are the terms of (1 + 2)^9 one after another. They climb as long as the quotient is above 1.

![Moving picture: peak](./assets/anim/peak.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In $(1+x)^n$ with $x=2$ not the middle term is the greatest: the powers of $2$ push the summit to the right. Climb as long as the next step goes up. Where it goes down, you are at the top.


**🤔 Think**

1. Compare a term with the one before: $\frac{T_{r+1}}{T_r}=\frac{n-r+1}r\left|\frac ba\right|$.
2. $\ge1$: it still climbs (or stays level). Solve for $r$: $r\le\frac{(n+1)|b|}{|a|+|b|}$.
3. The largest whole $r$ below this gives the greatest term $T_{r+1}$.
4. Is the bound itself a whole number, then **two** terms are equally great.
5. "Greatest **coefficient**": the same with $x=1$.

**⭐ Result**

$$\boxed{r\le\frac{(n+1)|b|}{|a|+|b|}\ \Rightarrow\ T_{r+1}\text{ is the greatest}}$$

**🔍 Test it**

$(1+1)^4$: $\frac52$: $r=2$: $6$. Correct.

**⚠️ A common wrong idea**

Confusing the greatest binomial coefficient (always the middle) with the greatest term (depends on $a$, $b$).

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why the lines $|a|$, $|b|$?

*Answer:* "Greatest" means here greatest in size. Signs would only disturb.

**Step 1 (easy).** Find the greatest term of $(1+x)^{10}$ for $x=\frac12$.

*Answer:* $\frac{11\cdot0.5}{1.5}=3.67$: $r=3$: $\frac{120}8=\mathbf{15}$.

**Step 2 (medium).** Which terms of $(1+2)^8$ are greatest?

*Answer:* $\frac{9\cdot2}3=6$: whole: $T_6$ and $T_7$: $56\cdot32=\mathbf{1792}=28\cdot64$.

**Step 3 (hard).** Find the greatest coefficient of $(1+2x)^{10}$.

*Answer:* $\frac{11\cdot2}3=7.33$: $r=7$: $120\cdot128=\mathbf{15\thinspace360}$.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--greatest-term) · [P41](./03-practice.md#p41--largest-term) · [A6](./02-solved-numericals.md#a6--greatest-coefficient)

---

<a id="l11"></a>
## 11. Sums with weights

![11. Sums with weights](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$1\cdot C_1+2\cdot C_2+3\cdot C_3+\ldots$ Think of it as people: choose a team of any size, then a captain from it. Or: first the captain ($n$ ways), then the others come or stay ($2^{n-1}$). The same number!


**🤔 Think**

1. $r\binom nr=n\binom{n-1}{r-1}$. The weight $r$ vanishes: $\sum rC_r=n2^{n-1}$.
2. Dividing by $r+1$: $\frac1{r+1}\binom nr=\frac1{n+1}\binom{n+1}{r+1}$.
3. Weight $2r+3$: split: $2\sum rC_r+3\sum C_r$.
4. **Products** $\sum C_r\cdot C_r$: choose from two groups: $\binom{2n}n$. $\sum C_rC_{r+1}=\binom{2n}{n-1}$: turn one factor round, so that the lower numbers have a constant sum.
5. Column of the triangle: $\binom rr+\binom{r+1}r+\dots+\binom nr=\binom{n+1}{r+1}$.

**⭐ Result**

$$\boxed{\sum rC_r=n2^{n-1}\qquad\sum\frac{C_r}{r+1}=\frac{2^{n+1}-1}{n+1}\qquad\sum C_r^2=\binom{2n}n}$$

**🔍 Test it**

$n=3$: $0+3+6+3=12=3\cdot4$. $1+9+9+1=20=\binom63$. Correct.

**⚠️ A common wrong idea**

"$\sum C_r^2=(\sum C_r)^2$." $20$ is not $64$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Find $\sum r(r-1)C_r$ with the captain idea.

*Answer:* Captain and vice-captain: $n(n-1)$, the others free: $2^{n-2}$.

**Step 1 (easy).** Find $C_0+3C_1+5C_2+\dots+(2n+1)C_n$.

*Answer:* $2n2^{n-1}+2^n=\mathbf{(n+1)2^n}$.

**Step 2 (medium).** Find $\sum_{r=0}^nr^2\binom nr$.

*Answer:* $r^2=r(r-1)+r$: $n(n-1)2^{n-2}+n2^{n-1}=\mathbf{n(n+1)2^{n-2}}$.

**Step 3 (hard).** Find $\frac{C_1}{C_0}+2\frac{C_2}{C_1}+3\frac{C_3}{C_2}+\dots+n\frac{C_n}{C_{n-1}}$.

*Answer:* $r\frac{C_r}{C_{r-1}}=n-r+1$: $n+(n-1)+\dots+1=\mathbf{\frac{n(n+1)}2}$.

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10--weighted-sum) · [P32](./03-practice.md#p32--squares) · [P33](./03-practice.md#p33--weighted) · [P34](./03-practice.md#p34--odd-weights) · [P42](./03-practice.md#p42--hockey-stick) · [A2](./02-solved-numericals.md#a2--sum-of-products) · [A5](./02-solved-numericals.md#a5--fractions-of-coefficients) · [A8](./02-solved-numericals.md#a8--a-telescoping-of-powers) · [A12](./02-solved-numericals.md#a12--differentiated-sum) · [A14](./02-solved-numericals.md#a14--sum-with-powers-of-two)

---

<a id="l12"></a>
## 12. Any exponent at all

![12. Any exponent at all](./assets/learn/l12.webp)

🎬 **Moving picture.** The root of 1 + x and its short sums. The more terms, the closer, but only between −1 and 1.

![Moving picture: near](./assets/anim/near.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\sqrt{1+x}=(1+x)^{1/2}$. Newton dared: use the same formula, with $n=\frac12$. It never ends, because $n-r$ never becomes $0$. But for small $x$ it works wonderfully.


**🤔 Think**

1. $(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\ldots$
2. If $n$ is no natural number: infinitely many terms, valid only for $|x|\lt1$.
3. The first number must be **1**: $\sqrt{25+1}=5\left(1+\frac1{25}\right)^{1/2}$.
4. Very small $x$: only $1+nx$.
5. Good to know: $\frac1{1-x}=1+x+x^2+\ldots$, $\frac1{(1-x)^2}=1+2x+3x^2+\ldots$

**⭐ Result**

$$\boxed{(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\cdots\quad(|x|\lt1)\qquad(1+x)^n\approx1+nx}$$

**🔍 Test it**

$\sqrt{1.02}\approx1.01$. Really $1.00995$. Correct.

**⚠️ A common wrong idea**

Using $\binom nr$ with factorials for $n=\frac12$. $\left(\frac12\right)!$ is not meant. Write the falling product instead.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must $|x|\lt1$ hold? Test $\frac1{1-x}$ with $x=2$.

*Answer:* Left $-1$, right $1+2+4+\ldots$ without end. Nonsense.

**Step 1 (easy).** Find approximately $\sqrt{26}$ and $\frac1{1.03}$.

*Answer:* $5\left(1+\frac1{50}\right)=\mathbf{5.1}$. $1-0.03=\mathbf{0.97}$.

**Step 2 (medium).** Coefficient of $x^3$ in $(1-2x)^{-2}$?

*Answer:* $1+2y+3y^2+4y^3$ with $y=2x$: $4\cdot8=\mathbf{32}$.

**Step 3 (hard).** For small $x$: $\frac{\sqrt{1+2x}+(16+3x)^{1/4}}{(1-x)^2}\approx a+bx$. Find $a$, $b$.

*Answer:* $1+x+2\left(1+\frac{3x}{64}\right)=3+\frac{35}{32}x$. Times $1+2x$: $3+\left(6+\frac{35}{32}\right)x$: $a=\mathbf3$, $b=\mathbf{\frac{227}{32}}$.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13--any-power) · [M14](./02-solved-numericals.md#m14--approximation) · [P26](./03-practice.md#p26--approximate) · [P27](./03-practice.md#p27--negative-power) · [P28](./03-practice.md#p28--root) · [P45](./03-practice.md#p45--small-redshift) · [A9](./02-solved-numericals.md#a9--series-of-geometric-type)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
