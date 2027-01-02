# Binomial Theorem — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\binom nr$ counts the ways to choose $r$ of $n$ things; $C_r$ is short for $\binom nr$; the $(r+1)$-th term is $T_{r+1}=\binom nr a^{n-r}b^r$.

> 🎮 **Play the chapter:** [Pingala's drum temple](https://namansinghpatel.github.io/JEE-Forge/play/binomial.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [One letter from each bracket](#1-three-faces-of-one-number)
2. [The one term you want](#general-term)
3. [The top of the mountain](#greatest-term)
4. [A machine for identities](#2-comparing-coefficients-a-mac)
5. [Put in a number](#6-picking-every-third-coeffici)
6. [The secret partner](#3-integer-part-of-a-sum-with-r)
7. [Only the tail counts](#4-finding-the-last-digits)
8. [Any power, small x](#8-small-x-in-physics)
9. [Tides and fleeing galaxies](#9-how-astronomers-use-the-bino)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-three-faces-of-one-number"></a>
## 🤿 1. One letter from each bracket

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** $(a+b)^2=a^2+2ab+b^2$.<br>
**The next question:** where do the numbers $1,3,3,1$ come from?

🎬 In each bracket the green frame chooses a or b. All eight choices appear one after another.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: One letter from each bracket">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Why binomial numbers appear">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $(a+b)^n$ means $n$ brackets, multiplied. From **each** bracket you take one letter.

**Step 2.** Taking $b$ from exactly $r$ brackets gives $a^{n-r}b^r$.

**Step 3.** How often? As often as you can choose $r$ of $n$ brackets: $\binom nr$.

**Step 4.** Add over all $r$ from $0$ to $n$: that is the whole theorem.

**Step 5.** The same thinking works for **every** product of brackets: collect all ways to get the wanted power.

**⭐ Result.** $(a+b)^n=\sum_{r=0}^n\binom nra^{n-r}b^r$

**📎 Also useful.**

**Three faces of one number.** $\binom nr$ is

1. the number of ways to choose $r$ of $n$ things,
2. the number in row $n$ of Pascal's triangle,
3. the coefficient of $x^r$ in $(1+x)^n$.

Each identity can be proved in three ways: with a story, with the triangle, with polynomials. If one way is hard, try another.

In India the triangle is known as *Meru Prastara*. Pingala's work on verse metres led to it, and Halayudha described it clearly in the $10^{\text{th}}$ century, about $700$ years before Pascal.

- $n+1$ terms. The powers add up to $n$ in each.
- **Three letters:** $(a+b+c)^n$ has the coefficient $\dfrac{n!}{p!\thinspace q!\thinspace r!}$ and $\binom{n+2}2$ terms.
- $(a+b)^n+(a-b)^n$: twice the even places. Minus: twice the odd ones.

</details>

> 🟡 **Key idea:** A coefficient answers the question: in how many ways can this power arise?

> 🟢 **Tip:** Put brackets around $2x$ and $-3$. Then no sign and no factor gets lost.

> 🔴 **Careful:** **Coefficient** of a term includes the numbers $2^r$ and so on, **binomial** coefficient is only $\binom nr$.



### ✋ Your turn

Coefficient of $x^2$ in $(x+2)^4$?

<details><summary>💡 Hint</summary>

Two $x$, two $2$.

</details>

<details><summary>✅ Answer</summary>

$6\cdot4=\mathbf{24}$.

</details>

### 🎓 Exam level

Coefficient of $x^3$ in $(1+2x)^5(1-x)^4$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$3=3+0=2+1=1+2=0+3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

First bracket: $1,10,40,80$. Second: $1,-4,6,-4$.

$80\cdot1+40\cdot(-4)+10\cdot6+1\cdot(-4)=\mathbf{-24}$.

**🔍 Test.** Coefficient of $x$ the same way: $10-4=6$, and $5\cdot2+4\cdot(-1)=6$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M3](./02-solved-numericals.md#m3) · [M15](./02-solved-numericals.md#m15) · [A3](./02-solved-numericals.md#a3) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P10](./03-practice.md#p10) · [P13](./03-practice.md#p13) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P29](./03-practice.md#p29) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JM1](./06-iit-jee.md#jm1) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Nobody wants all terms. How do I get exactly **one**?

---

<a id="general-term"></a>
## 🤿 2. The one term you want

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $T_{r+1}=\binom nra^{n-r}b^r$.<br>
**The next question:** how do I find the term with $x^5$, or the one without $x$?

🎬 Each step to the right loses three powers. At r = 6 the ball stands at zero.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The power of x falls in steps">

<img src="./assets/deep/depth2.webp" width="600" alt="2. General term">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write $T_{r+1}$ and collect **all** powers of $x$ in one place.

**Step 2.** Set the exponent equal to the wanted number.

**Step 3.** Solve for $r$. It must be a whole number from $0$ to $n$, otherwise the term does not exist.

**Step 4.** Only now put $r$ in and calculate the number.

**Step 5.** **No $x$:** exponent $0$. **Rational:** all roots must disappear.

**⭐ Result.** exponent of $x$ in $T_{r+1}$ $=$ wanted power $\Rightarrow r$

**📎 Also useful.**

- **Middle term:** $n$ even: one, $r=\dfrac n2$. $n$ odd: two.
- Term from the end: exchange $a$ and $b$.
- **Unknown $n$:** ratios of neighbours help: $\dfrac{C_{r+1}}{C_r}=\dfrac{n-r}{r+1}$.
- Three neighbours in AP: $(n-2r)^2=n+2$ for $C_{r-1},C_r,C_{r+1}$.
- **Rational terms** of $(\sqrt3+\sqrt[3]2)^{12}$: $r$ divisible by $3$ **and** $12-r$ even: $r=0,6,12$.

</details>

> 🟡 **Key idea:** One equation for $r$. That is all.

> 🟢 **Tip:** $5^{\text{th}}$ term: $r=4$.

> 🔴 **Careful:** $r=0$ counts, too.



### ✋ Your turn

The term without $x$ in $\left(x+\dfrac1x\right)^8$?

<details><summary>💡 Hint</summary>

$8-2r=0$.

</details>

<details><summary>✅ Answer</summary>

$r=4$: $\mathbf{70}$.

</details>

### 🎓 Exam level

Find the term without $x$ in $\left(2x^2-\dfrac1x\right)^9$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$2(9-r)-r=0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$18-3r=0$, $r=6$.

$\binom96\cdot2^3\cdot(-1)^6=84\cdot8=\mathbf{672}$.

**🔍 Test.** Powers: $x^{2\cdot3}\cdot x^{-6}=x^0$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B13](./02-solved-numericals.md#b13) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M12](./02-solved-numericals.md#m12) · [A11](./02-solved-numericals.md#a11) · [A13](./02-solved-numericals.md#a13) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P12](./03-practice.md#p12) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P21](./03-practice.md#p21) · [P31](./03-practice.md#p31) · [P36](./03-practice.md#p36) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Which term is the largest of all?

---

<a id="greatest-term"></a>
## 🤿 3. The top of the mountain

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** neighbouring terms.<br>
**The next question:** do I have to calculate all terms to find the largest?

🎬 The ball climbs as long as the next term is larger.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The terms rise and fall">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Greatest term">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Compare neighbours by **dividing**, not by subtracting.

**Step 2.** $\dfrac{T_{r+1}}{T_r}=\dfrac{n-r+1}r\cdot\left\lvert\dfrac ba\right\rvert$.

**Step 3.** As long as this is $\ge1$, the terms still grow.

**Step 4.** Solve for $r$ and take the largest whole number.

**Step 5.** If the ratio is exactly $1$, two neighbours are equally large.

**⭐ Result.** grows while $\dfrac{n-r+1}r\left\lvert\dfrac ba\right\rvert\ge1$

**📎 Also useful.**

- **Greatest binomial coefficient:** the middle one. $n$ odd: two equal ones.
- **Greatest coefficient** of $(1+2x)^n$: the same with $x=1$.
- The same idea finds the largest term in many other lists: divide neighbours.

</details>

> 🟡 **Key idea:** Largest: the last $r$ with a ratio not below $1$.

> 🟢 **Tip:** Put in the value of $x$ first. Then the sizes are numbers.

> 🔴 **Careful:** Ask: greatest **term** (with $x$) or greatest **coefficient** (without)?



### ✋ Your turn

What is the largest binomial coefficient in $(1+x)^9$?

<details><summary>💡 Hint</summary>

Two in the middle.

</details>

<details><summary>✅ Answer</summary>

$\binom94=\binom95=\mathbf{126}$.

</details>

### 🎓 Exam level

Find the greatest term of $(2+3x)^9$ for $x=\dfrac32$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac ba=\dfrac{9/2}2=\dfrac94$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{10-r}r\cdot\dfrac94\ge1$: $90\ge13r$: $r=6$.

$T_7=\binom96\cdot2^3\cdot\left(\dfrac92\right)^6=\mathbf{\dfrac{7\cdot3^{13}}2}$.

**🔍 Test.** $r=7$: ratio $\dfrac37\cdot\dfrac94=0.96\lt1$: the next one is smaller. Right.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6) · [A6](./02-solved-numericals.md#a6) · [P41](./03-practice.md#p41) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Now whole sums of binomial numbers. There is a machine for them.

---

<a id="2-comparing-coefficients-a-mac"></a>
## 🤿 4. A machine for identities

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\binom nr$ is the coefficient of $x^r$ in $(1+x)^n$.<br>
**The next question:** how do I find $\sum\binom nk^2$ and its relatives?

🎬 The red row comes, stops under the blue one, and goes on. In the middle position equal numbers meet.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Two rows slide past each other">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Comparing coefficients">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write the **same** polynomial in two ways.

**Step 2.** Compare the coefficient of one power on both sides.

**Step 3.** $(1+x)^m(1+x)^n=(1+x)^{m+n}$, power $x^r$: an identity for free.

**Step 4.** Lower numbers with a constant **sum**: product of two brackets.

**Step 5.** Constant **difference**: first turn one row round with $\binom nr=\binom n{n-r}$.

**⭐ Result.** $\sum_k\binom mk\binom n{r-k}=\binom{m+n}r,\qquad\sum_k\binom nk^2=\binom{2n}n$

**📎 Also useful.**

- $(1+x)^n(1-x)^n=(1-x^2)^n$ gives $C_0^2-C_1^2+C_2^2-\dots$: it is $0$ for odd $n$ and $(-1)^{n/2}\binom n{n/2}$ for even $n$.
- $\binom nr+\binom n{r+1}=\binom{n+1}{r+1}$ (Pascal). Used again and again: **hockey stick** $\binom rr+\dots+\binom nr=\binom{n+1}{r+1}$.
- **Sum of powers** $(1+x)^m+\dots+(1+x)^n$: first add the GP, then take the coefficient.

**Half sums with alternating signs.** If the alternating sum stops early:

$$\binom n0-\binom n1+\dots+(-1)^k\binom nk=(-1)^k\binom{n-1}k$$

**Why?** Replace each $\binom nr$ by $\binom{n-1}r+\binom{n-1}{r-1}$: everything telescopes. **Without signs** there is no such formula. Only the half: for odd $n$ the first half of all $\binom nr$ adds up to $2^{n-1}$.

</details>

> 🟡 **Key idea:** Product of two binomials in a sum: think of two brackets.

> 🟢 **Tip:** Test every identity with $n=2$: $1,2,1$.

> 🔴 **Careful:** Turning a row round is allowed only with $\binom nr=\binom n{n-r}$.



### ✋ Your turn

$C_0^2+C_1^2+C_2^2+C_3^2+C_4^2$ for $n=4$?

<details><summary>💡 Hint</summary>

$\binom84$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{70}$.

</details>

### 🎓 Exam level

$n=6$. Find $C_0C_2+C_1C_3+C_2C_4+C_3C_5+C_4C_6$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference $2$: turn the second row.

</details>

<details><summary>✅ <b>Solution</b></summary>

$C_{k+2}=C_{4-k}$: the lower numbers now add up to $4$.

$\binom{12}4=\mathbf{495}$.

**🔍 Test.** $15+120+225+120+15=495$. Right.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2) · [A4](./02-solved-numericals.md#a4) · [P32](./03-practice.md#p32) · [P38](./03-practice.md#p38) · [P42](./03-practice.md#p42) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** The second great trick: put a clever number for $x$.

---

<a id="6-picking-every-third-coeffici"></a>
## 🤿 5. Put in a number

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** an identity is true for **every** $x$.<br>
**The next question:** which $x$ gives which sum?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Sums of coefficients">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $x=1$: the sum of all coefficients. For $(1+x)^n$: $2^n$.

**Step 2.** $x=-1$: even places minus odd places. So both halves are $2^{n-1}$.

**Step 3.** $x=1,\omega,\omega^2$ and add: a sieve that lets through every third one.

**Step 4.** Factor $k$ in front of $C_k$: **differentiate**, then put in.

**Step 5.** Factor $\dfrac1{k+1}$: **integrate** from $0$.

**⭐ Result.** $\sum C_k=2^n,\quad\sum kC_k=n2^{n-1},\quad\sum\dfrac{C_k}{k+1}=\dfrac{2^{n+1}-1}{n+1}$

**📎 Also useful.**

**Every third coefficient:** put $x=1,\omega,\omega^2$ into $(1+x)^n$ and add. Only multiples of $3$ survive:

$$\binom n0+\binom n3+\binom n6+\dots=\frac{2^n+2\cos\frac{n\pi}3}3$$

$n=6$: $\dfrac{64+2}3=22=1+20+1$. Correct. The same idea with $i$ picks every fourth.

- $\sum kC_k$ without calculus: $k\binom nk=n\binom{n-1}{k-1}$.
- $\dfrac1{k+1}\binom nk=\dfrac1{n+1}\binom{n+1}{k+1}$.
- $\sum k^2C_k=n(n+1)2^{n-2}$.
- $\sum C_k2^k=3^n$: that is $x=2$.

</details>

> 🟡 **Key idea:** Look at what stands with $C_k$: a power is $x$, a factor $k$ is a derivative, $\dfrac1{k+1}$ an integral.

> 🟢 **Tip:** Sum of coefficients of **any** polynomial: $x=1$. Of two letters: both $1$.

> 🔴 **Careful:** Constant term: $x=0$, not $x=1$.



### ✋ Your turn

Sum of the coefficients of $(3x-1)^5$?

<details><summary>💡 Hint</summary>

$x=1$.

</details>

<details><summary>✅ Answer</summary>

$2^5=\mathbf{32}$.

</details>

### 🎓 Exam level

Find $C_0+\dfrac{C_1}2+\dfrac{C_2}3+\dots+\dfrac{C_5}6$ for $n=5$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Integrate, or the identity with $\dfrac1{n+1}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{2^6-1}6=\dfrac{63}6=\mathbf{10.5}$.

**🔍 Test.** $1+2.5+3.33+2.5+1+0.17=10.5$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [A5](./02-solved-numericals.md#a5) · [A7](./02-solved-numericals.md#a7) · [A9](./02-solved-numericals.md#a9) · [A12](./02-solved-numericals.md#a12) · [A14](./02-solved-numericals.md#a14) · [P9](./03-practice.md#p9) · [P11](./03-practice.md#p11) · [P30](./03-practice.md#p30) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Roots in the bracket: then the partner helps.

---

<a id="3-integer-part-of-a-sum-with-r"></a>
## 🤿 6. The secret partner

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $(a+b)^n+(a-b)^n$: only even places stay.<br>
**The next question:** what is the integer part of $(\sqrt2+1)^6$, without a calculator?

<img src="./assets/deep/depth6.webp" width="600" alt="6. Integer part">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $R=(a+\sqrt b)^n$ with $0\lt\lvert a-\sqrt b\rvert\lt1$. Take the partner $G=(a-\sqrt b)^n$.

**Step 2.** $R+G$ (or $R-G$) is a whole number, because the roots cancel.

**Step 3.** $G$ is tiny: between $0$ and $1$ in size.

**Step 4.** So $R$ is a whole number, minus or plus a tiny bit.

**Step 5.** For $a\gt\sqrt b$: $[R]=R+G-1$, and for the fractional part $f$: $1-f=G$.

**⭐ Result.** $R+G$ whole, $0\lt G\lt1\ \Rightarrow\ [R]=R+G-1$

**📎 Also useful.**

**Example:** $(\sqrt2+1)^6+(\sqrt2-1)^6=198$, so $\left[(\sqrt2+1)^6\right]=197$.

- $R\cdot G=(a^2-b)^n$ is often $1$. That is why "find $R(1-f)$" has a nice answer.
- For $a\lt\sqrt b$ use $(\sqrt b-a)^n$: with even $n$ the **sum** is whole, with odd $n$ the **difference**.

</details>

> 🟡 **Key idea:** Root in a bracket with a power: write down the partner at once.

> 🟢 **Tip:** Is $a^2-b=\pm1$? Then $R\cdot G=1$.

> 🔴 **Careful:** Plus or minus the partner? Write two terms and see where the roots cancel.



### ✋ Your turn

Integer part of $(\sqrt2+1)^4$?

<details><summary>💡 Hint</summary>

$17+12\sqrt2$ and its partner.

</details>

<details><summary>✅ Answer</summary>

$34-1=\mathbf{33}$.

</details>

### 🎓 Exam level

$R=(5+2\sqrt6)^n$, $f$ its fractional part. Find $R(1-f)$. Is $[R]$ odd or even?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$25-24=1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$1-f=G=(5-2\sqrt6)^n$: $R(1-f)=R\thinspace G=\mathbf1$.

$R+G=2(\dots)$ is even, so $[R]=R+G-1$ is **odd**.

**🔍 Test.** $n=2$: $49+20\sqrt6=97.99$: $[R]=97$, odd; $97.99\cdot0.0102=1$. Right.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1) · [A15](./02-solved-numericals.md#a15) · [P37](./03-practice.md#p37)

⬇️ **Why go deeper?** The theorem also knows the last digits of monsters.

---

<a id="4-finding-the-last-digits"></a>
## 🤿 7. Only the tail counts

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** multiples of $10$ end with $0$.<br>
**The next question:** what are the last digits of $17^{256}$?

🎬 Each multiplication by 3 moves the last digit one station on.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The last digit runs in a circle">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Remainders and last digits">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Remainder of a power: write the base as (multiple of the divisor) $\pm$ small number.

**Step 2.** Expand: nearly all terms contain the divisor. They vanish.

**Step 3.** Only the last one or two terms count.

**Step 4.** Last $k$ digits $=$ remainder of division by $10^k$. Write (multiple of $10$) $\pm1$.

**Step 5.** A remainder is never negative: if you get $-2$ with divisor $7$, it is $5$.

**⭐ Result.** $(mk\pm1)^n$: the remainder comes from the last terms

**📎 Also useful.**

**$17^{256}$, three digits:** $17^2=290-1$, so $(290-1)^{128}$: three terms are enough, because $290^3$ ends with $000$.

$1-128\cdot290=-37119$ ends like $-119$, and $8128\cdot84100$ ends with $800$: together $681$.

- Useful starts: $3^2=10-1$, $7^2=50-1$, $17^2=290-1$, $11=10+1$, $19=20-1$.
- **Divisible?** $(1+x)^n-1-nx$ is divisible by $x^2$. So $9^n-8n-1$ is divisible by $64$.
- Last digits run in a circle: $2,4,8,6$ and $3,9,7,1$ and $7,9,3,1$.

</details>

> 🟡 **Key idea:** First search a power of the base that lies next to a multiple of the divisor: $2^3=7+1$, $3^3=27-0$, $2^5=33-1$.

> 🟢 **Tip:** Only the remainder of the exponent counts then.

> 🔴 **Careful:** Two digits: two terms are needed. $(50-1)^n$: the term $50n$ matters for odd $n$.



### ✋ Your turn

Last digit of $3^{2027}$?

<details><summary>💡 Hint</summary>

Period $4$, remainder $3$.

</details>

<details><summary>✅ Answer</summary>

$3,9,7$: $\mathbf7$.

</details>

### 🎓 Exam level

Find the last two digits of $7^{2026}$, and the remainder of $2^{100}$ divided by $7$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$7^4=2401$. $2^3=7+1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$2026=4\cdot506+2$: $2401^{506}$ ends with $01$, times $49$: $\mathbf{49}$.

$2^{100}=2\cdot8^{33}$: $8^{33}$ leaves $1$: remainder $\mathbf2$.

**🔍 Test.** $7^2=49$, $7^6=117649$: again $49$, and $6=4+2$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A10](./02-solved-numericals.md#a10) · [P14](./03-practice.md#p14) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** What if the exponent is not a natural number at all?

---

<a id="8-small-x-in-physics"></a>
## 🤿 8. Any power, small x

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** the theorem for $n=1,2,3,\dots$<br>
**The next question:** does it work for $\sqrt{1+x}$ and $\dfrac1{(1+x)^2}$?

🎬 Near zero the blue and the red point are almost the same.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: A curve and its straight friend">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Binomial series and approximation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write $\binom nr$ as $\dfrac{n(n-1)\cdots(n-r+1)}{r!}$. This makes sense for **every** $n$.

**Step 2.** For $n$ not natural it never stops: a series. It holds for $\lvert x\rvert\lt1$.

**Step 3.** Small $x$: $x^2$ is tiny. So $(1+x)^n\approx1+nx$.

**Step 4.** To use it, take the large part out: $\sqrt{100+2}=10\sqrt{1+0.02}$.

**Step 5.** And for large $n$: $(1+x)^n\ge1+nx$ for $x\ge-1$ and natural $n$ (Bernoulli).

**⭐ Result.** $(1+x)^n\approx1+nx$ for small $x$

**📎 Also useful.**

| Formula | For small $x$ |
|---|---|
| $g$ at the height $h$ | $g\left(1+\frac hR\right)^{-2}\approx g\left(1-\frac{2h}R\right)$ |
| period of a pendulum, length grows by the part $x$ | $T\sqrt{1+x}\approx T\left(1+\frac x2\right)$ |
| kinetic energy at low speed | $mc^2\left(\left(1-\frac{v^2}{c^2}\right)^{-1/2}-1\right)\approx\frac12mv^2$ |
| error of a power | $\frac{\Delta(x^n)}{x^n}\approx n\thinspace \frac{\Delta x}x$ |

"$h\ll R$" or "small" in a question is an invitation: take out the large part and use $1+nx$.

**Why $1.01^{1000}$ is large.** Bernoulli says at least $11$. In truth it is about $20959$. Compound growth is much faster than it feels.

As $n$ grows, $\left(1+\dfrac1n\right)^n$ comes closer and closer to $e=2.718\dots$ The theorem shows why:

$$1+1+\frac1{2!}\left(1-\frac1n\right)+\dots$$

- $\dfrac1{1-x}=1+x+x^2+\dots$, $\quad\dfrac1{(1-x)^2}=1+2x+3x^2+\dots$
- Coefficient of $x^r$ in $(1-x)^{-n}$: $\binom{n+r-1}r$.

</details>

> 🟡 **Key idea:** Take out the large part, so that $1+$ small stands in the bracket.

> 🟢 **Tip:** Percent rule: $1\thinspace\%$ more side gives $2\thinspace\%$ more area and $3\thinspace\%$ more volume.

> 🔴 **Careful:** $\lvert x\rvert\lt1$ is a must for exponents that are not natural.



### ✋ Your turn

$\sqrt{1.04}\approx$?

<details><summary>💡 Hint</summary>

$n=\dfrac12$.

</details>

<details><summary>✅ Answer</summary>

$1+0.02=\mathbf{1.02}$ (exactly $1.0198$).

</details>

### 🎓 Exam level

By how many per cent is $g$ smaller at a height of $32$ km ($R=6400$ km)? And what is $\sqrt[3]{1006}$, to two decimals?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$1+nx$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{2h}R=\dfrac{64}{6400}=\mathbf{1\thinspace\%}$.

$10\cdot(1+0.006)^{1/3}\approx10(1+0.002)=\mathbf{10.02}$.

**🔍 Test.** $10.02^3=1006.01$. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A8](./02-solved-numericals.md#a8) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28)

⬇️ **Why go deeper?** Newton used this series for the sky.

---

<a id="9-how-astronomers-use-the-bino"></a>
## 🤿 9. Tides and fleeing galaxies

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $1+nx$.<br>
**The next question:** why are there tides on **both** sides of the Earth?

<img src="./assets/deep/depth9.webp" width="600" alt="9. Binomial series in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The Moon pulls the near side of the Earth more strongly than the centre, and the centre more strongly than the far side.

**Step 2.** The difference near side minus centre: $\dfrac{GM}{d^2}\left(\left(1-\dfrac Rd\right)^{-2}-1\right)$.

**Step 3.** $\dfrac Rd$ is small: this is about $\dfrac{2GMR}{d^3}$.

**Step 4.** On the far side the difference has the same size, but points away. So there are **two** mountains of water.

**Step 5.** Tides fall with $d^3$, not with $d^2$. That is why the small near Moon does more than the huge far Sun.

**⭐ Result.** tide $\propto\dfrac M{d^3}$

**📎 Also useful.**

- **Redshift.** Light of a galaxy that moves away with $\beta=\dfrac vc$ is stretched by $\sqrt{\dfrac{1+\beta}{1-\beta}}\approx1+\beta$. So for near galaxies the stretching $z$ gives the speed directly: $v\approx cz$.
- Newton found the series for any exponent around $1665$, as a student of about $22$.

</details>

> 🟡 **Key idea:** A difference of two nearly equal things: take out the large part, then $1+nx$.

> 🔵 **Note:** When Sun, Moon and Earth stand in a line, both tides add up: spring tide.



### ✋ Your turn

The light of a galaxy is stretched by $z=0.01$. Its speed?

<details><summary>💡 Hint</summary>

$v\approx cz$.

</details>

<details><summary>✅ Answer</summary>

About $\mathbf{3000}$ **km/s**.

</details>

### 🎓 Exam level

The Sun has $2.7\cdot10^7$ times the mass of the Moon and is $390$ times as far away. Compare the tides.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac M{d^3}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{2.7\cdot10^7}{390^3}=\dfrac{2.7\cdot10^7}{5.9\cdot10^7}\approx\mathbf{0.46}$.

The Sun makes a bit less than half of what the Moon does.

**🔍 Test.** The pull itself: $\dfrac{2.7\cdot10^7}{390^2}\approx180$ times stronger for the Sun. And still smaller tides! That is the work of the third power. Right.

</details>

🎯 **More of this kind:** [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Choose from each bracket | 1, 2, 3 | A coefficient counts ways; the general term finds the one you want; neighbours find the largest. |
| True for every x | 4, 5 | Compare coefficients, or put in a clever number. |
| Split into large and small | 6, 7, 8, 9 | Partner, remainder, small x: only a few terms count. |

### 🏁 The last dive

$\left(x+\dfrac2x\right)^6$. (a) Number of terms? (b) Term without $x$? (c) Coefficient of $x^4$? (d) Sum of all coefficients? (e) Largest term for $x=1$? (f) Remainder of that sum after dividing by $8$? (g) About how much does the value at $x=10$ differ from $10^6$, in per cent?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. $n+1$ (depth 1).
2. Exponent $6-2r$ (depth 2).
3. The same (depth 2).
4. $x=1$ (depth 5).
5. Neighbours (depth 3).
6. $3^2=8+1$ (depth 7).
7. $(1+0.02)^6$ (depth 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf7$.

**(b)** $r=3$: $20\cdot8=\mathbf{160}$.

**(c)** $r=1$: $6\cdot2=\mathbf{12}$.

**(d)** $3^6=\mathbf{729}$.

**(e)** $1,12,60,160,240,192,64$: $\mathbf{240}$.

**(f)** $(8+1)^3$: $\mathbf1$.

**(g)** $10^6(1+0.02)^6\approx10^6(1+0.12)$: about $\mathbf{12\thinspace\%}$ more.

**🔍 Does it make sense?** (e) added: $1+12+60+160+240+192+64=729$, as in (d). ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Pingala's drum temple](https://namansinghpatel.github.io/JEE-Forge/play/binomial.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Powers.** Do the exponents in your term add up as they must?
- **Whole $r$.** Is $r$ a whole number between $0$ and $n$?
- **$n=2$.** Test every sum with $1,2,1$.
- **Sign.** Is $r$ even or odd?
- **Remainder.** Not negative, and smaller than the divisor?

</details>

> 🟢 **Tip:** Small $n$ is your best friend. A formula that is right for $n=1$, $2$ and $3$ is nearly always right.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $T_{r+1}$ has $b^r$, $T_r$ has $b^{r-1}$.
> - [ ] **Bracket** around $2x$ and $-3$.
> - [ ] **Coefficient** or binomial coefficient?
> - [ ] $r$ must be an integer from $0$ to $n$.
> - [ ] **Two middle terms** for odd $n$.
> - [ ] $r=0$ counts too.
> - [ ] **Remainder** not negative.
> - [ ] **Sum of coefficients:** $x=1$, not $x=0$.
> - [ ] $\lvert x\rvert\lt1$ for other exponents.
> - [ ] **Product of brackets:** collect all ways to get the power.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
