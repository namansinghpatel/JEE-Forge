# Sequences and Series — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> AP: equal steps, GP: equal factors, HP: the reciprocals form an AP. AM, GM, HM are the three means.

> 🎮 **Play the chapter:** [The stepwell](https://namansinghpatel.github.io/JEE-Forge/play/sequences-series.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Pair the ends](#1-the-story-of-1-to-100)
2. [The sum is a parabola](#4-the-sum-of-an-ap-is-a-parabo)
3. [Equal factors](#gp)
4. [Shift and subtract](#5-shift-and-subtract-twice)
5. [The toolbox of sums](#2-which-method-for-which-sum)
6. [The telescope](#6-telescoping-with-a-hidden-fa)
7. [Height and radius](#7-am-gm-the-three-ways-to-go-w)
8. [Money and medicine](#8-money-medicine-and-growth)
9. [Equal factors in the sky](#9-how-astronomers-use-series)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-the-story-of-1-to-100"></a>
## 🤿 1. Pair the ends

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** adding.<br>
**The next question:** how do you add a hundred numbers in ten seconds?

🎬 The red staircase, upside down, fits exactly on the blue one.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Two staircases make a rectangle">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Arithmetic progression">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A teacher asked the class to add all numbers from $1$ to $100$. The young Gauss, so the story goes, had the answer almost at once.

**Step 2.** His idea: $1+100=101$, $2+99=101$, … There are $50$ such pairs: $50\cdot101=5050$.

**Step 3.** It works for every **AP** (equal steps $d$), because each step up on the left is a step down on the right.

**Step 4.** $n$-th term: from $a$ you go $n-1$ steps: $a_n=a+(n-1)d$.

**Step 5.** Sum: number of terms times the **average of first and last**.

**⭐ Result.** $a_n=a+(n-1)d,\quad S_n=\dfrac n2(\text{first}+\text{last})$

**📎 Also useful.**

- We do not know if the story happened exactly like this. The idea is correct in any case.
- Odd number of terms: sum $=$ **middle term** $\times$ number. The quickest formula of the chapter.
- Three in AP: $x-d,\ x,\ x+d$. Four: $x-3d,\ x-d,\ x+d,\ x+3d$.
- $a,b,c$ in AP: $2b=a+c$.
- $n$ means between $a$ and $b$: $n+1$ steps, $d=\dfrac{b-a}{n+1}$.
- **Product of a GP** by the same pairing: $P=(\text{first}\cdot\text{last})^{n/2}$ for positive terms.

</details>

> 🟡 **Key idea:** Pair the ends: first $+$ last, second $+$ second last, …

> 🟢 **Tip:** How many terms? $\dfrac{\text{last}-\text{first}}d+1$. The $+1$ is the first post of the fence.

> 🔴 **Careful:** The $20^{\text{th}}$ term has $19$ steps, not $20$.



### ✋ Your turn

Add the first $20$ terms of $7,10,13,\dots$

<details><summary>💡 Hint</summary>

Last term first.

</details>

<details><summary>✅ Answer</summary>

Last: $7+57=64$. $10\cdot71=\mathbf{710}$.

</details>

### 🎓 Exam level

Add all three-digit numbers that leave the remainder $3$ when divided by $7$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First, last, number.

</details>

<details><summary>✅ <b>Solution</b></summary>

**First:** $101$. **Last:** $997$. **Number:** $\dfrac{896}7+1=129$.

$129\cdot\dfrac{101+997}2=129\cdot549=\mathbf{70\thinspace821}$.

**🔍 Test.** About every seventh of $900$ numbers ($\approx129$) with the average $\approx550$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B7](./02-solved-numericals.md#b7) · [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [M15](./02-solved-numericals.md#m15) · [A5](./02-solved-numericals.md#a5) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P10](./03-practice.md#p10) · [P16](./03-practice.md#p16) · [P19](./03-practice.md#p19) · [P21](./03-practice.md#p21) · [P27](./03-practice.md#p27) · [P40](./03-practice.md#p40) · [P43](./03-practice.md#p43) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JA1](./06-iit-jee.md#ja1) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** The sum formula contains $n^2$. So its graph must be a parabola!

---

<a id="4-the-sum-of-an-ap-is-a-parabo"></a>
## 🤿 2. The sum is a parabola

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** parabola: vertex in the middle of two equal heights.<br>
**The next question:** when is the sum of a falling AP largest?

🎬 Terms 9, 7, 5, 3, 1, −1, … The red point climbs as long as the terms are positive.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The sum climbs and falls">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Largest sum of an AP">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $S_n=\dfrac d2n^2+\left(a-\dfrac d2\right)n$: points on a parabola through the origin.

**Step 2.** $a\gt0$, $d\lt0$: it climbs, then falls. The sum is largest just **before the terms become negative**.

**Step 3.** $S_p=S_q$ ($p\ne q$): the axis lies at $\dfrac{p+q}2$, and $S_{p+q}=0$.

**Step 4.** From sum to term: $a_n=S_n-S_{n-1}$ for $n\ge2$, and $a_1=S_1$.

**Step 5.** $S_n=An^2+Bn$: an AP with $d=2A$, $a=A+B$.

**⭐ Result.** $S_n=An^2+Bn\quad\Rightarrow\quad d=2A,\ a=A+B$

**📎 Also useful.**

**Ratio of sums, ratio of terms.** If the sums of two APs are in the ratio $f(n):g(n)$ (both linear), the ratio of the $m^{\text{th}}$ terms is $f(2m-1):g(2m-1)$.

**Why?** The $m^{\text{th}}$ term is the middle one of the first $2m-1$ terms, so $S_{2m-1}=(2m-1)a_m$. The factor cancels.

- If the axis lies exactly between two integers, two different $n$ give the largest sum. Then one term is exactly $0$.
- $S_n=An^2+Bn+C$ with $C\ne0$: no AP from the first term on.

</details>

> 🟡 **Key idea:** Largest sum: count the positive terms.

> 🟢 **Tip:** "$S_p=S_q$": think of two equal heights of a parabola.

> 🔴 **Careful:** $a_n=S_n-S_{n-1}$ does not hold for $n=1$.



### ✋ Your turn

$S_n=3n^2+2n$. Find $a_{10}$.

<details><summary>💡 Hint</summary>

$d=6$, $a=5$.

</details>

<details><summary>✅ Answer</summary>

$5+54=\mathbf{59}$.

</details>

### 🎓 Exam level

An AP begins with $25$, and $S_9=S_{17}$. What is the largest sum?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Axis.

</details>

<details><summary>✅ <b>Solution</b></summary>

Axis at $13$, and $S_{26}=0$: $2\cdot25+25d=0$, $d=-2$.

$S_{13}=\dfrac{13}2(50-24)=\mathbf{169}$.

**🔍 Test.** $a_{13}=1$, $a_{14}=-1$: the sign changes right there. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M5](./02-solved-numericals.md#m5) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [P12](./03-practice.md#p12) · [P17](./03-practice.md#p17) · [P26](./03-practice.md#p26)

⬇️ **Why go deeper?** Equal steps are done. What about equal **factors**?

---

<a id="gp"></a>
## 🤿 3. Equal factors

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** powers.<br>
**The next question:** can endlessly many numbers have a finite sum?

🎬 Each time half of the free space is filled. It never gets full, but it gets as near as you like.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Endless, but not infinite">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Geometric progression">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **GP:** each term is the one before times $r$. $a_n=ar^{n-1}$.

**Step 2.** Write $S$ and $rS$ under each other. Nearly everything is the same: $S-rS=a-ar^n$.

**Step 3.** So $S_n=\dfrac{a(1-r^n)}{1-r}$ for $r\ne1$.

**Step 4.** If $\lvert r\rvert\lt1$, then $r^n$ dies out. What remains: $S_\infty=\dfrac a{1-r}$.

**Step 5.** If $\lvert r\rvert\ge1$, there is no finite sum (except all zeros).

**⭐ Result.** $S_n=\dfrac{a(1-r^n)}{1-r},\qquad S_\infty=\dfrac a{1-r}\ (\lvert r\rvert\lt1)$

**📎 Also useful.**

- Three in GP: $\dfrac xr,\ x,\ xr$: the product is $x^3$.
- $a,b,c$ in GP: $b^2=ac$. Their logarithms form an AP.
- **Repeating decimals:** $0.2727\ldots=\dfrac{27}{99}$. With a part in front: split it off.
- **Nines:** $9+99+999+\dots$: write $10^k-1$. Sevens: take out $\dfrac79$.
- Squares of a GP: again a GP, with $a^2$ and $r^2$.

</details>

> 🟡 **Key idea:** Shift by one place and subtract. This trick comes back in the next depth.

> 🟢 **Tip:** Two equations in $a$ and $r$: **divide** them.

> 🔴 **Careful:** First check $\lvert r\rvert\lt1$. And $r$ may be negative.



### ✋ Your turn

Write $0.272727\ldots$ as a fraction.

<details><summary>💡 Hint</summary>

Two places repeat.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{27}{99}=\mathbf{\dfrac3{11}}$.

</details>

### 🎓 Exam level

An endless GP has the sum $6$. The sum of the squares of its terms is $18$. Find $a$ and $r$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Divide the two equations.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{a^2}{1-r^2}\div\dfrac a{1-r}=\dfrac a{1+r}=3$.

With $\dfrac a{1-r}=6$: $\dfrac{1+r}{1-r}=2$, $r=\mathbf{\dfrac13}$, $a=\mathbf4$.

**🔍 Test.** $4+\dfrac43+\dfrac49+\dots=6$, and $16\div\dfrac89=18$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B8](./02-solved-numericals.md#b8) · [M4](./02-solved-numericals.md#m4) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A14](./02-solved-numericals.md#a14) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P11](./03-practice.md#p11) · [P15](./03-practice.md#p15) · [P18](./03-practice.md#p18) · [P20](./03-practice.md#p20) · [P25](./03-practice.md#p25) · [P38](./03-practice.md#p38) · [P41](./03-practice.md#p41) · [JM5](./06-iit-jee.md#jm5) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** What if an AP and a GP are multiplied?

---

<a id="5-shift-and-subtract-twice"></a>
## 🤿 4. Shift and subtract

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $S-rS$.<br>
**The next question:** how do I add $1+\dfrac22+\dfrac34+\dfrac48+\dots$?

🎬 The second row moves one place to the right. Now the columns fit.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Shift and subtract">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Arithmetic-geometric series">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** On top an AP, below a GP: **AGP**. Write $S$.

**Step 2.** Multiply by $r$ and write it **one place to the right**.

**Step 3.** Subtract. In each column only the step $d$ is left.

**Step 4.** What remains is a simple GP.

**Step 5.** Divide by $1-r$.

**⭐ Result.** $a+(a+d)r+(a+2d)r^2+\dots=\dfrac a{1-r}+\dfrac{dr}{(1-r)^2}$

**📎 Also useful.**

**Twice.** The numerators are squares: $S=1+\dfrac42+\dfrac94+\dfrac{16}8+\cdots$, that is $\sum\dfrac{k^2}{2^{k-1}}$.

First: $S-\dfrac S2=1+\dfrac32+\dfrac54+\dfrac78+\cdots$: now an AGP.

Second time: $\dfrac S4=1+\dfrac22+\dfrac24+\dfrac28+\cdots=1+2$. So $S=12$.

Each shift lowers the power of $k$ by one.

- $1+2x+3x^2+\dots=\dfrac1{(1-x)^2}$ for $\lvert x\rvert\lt1$.
- With an end: do not forget the last term, it stands alone after shifting.

</details>

> 🟡 **Key idea:** Do the shifting each time. It is safer than the formula.

> 🟢 **Tip:** Quick check: add the first five terms with the calculator in your head.

> 🔴 **Careful:** The endless sum needs $\lvert r\rvert\lt1$.



### ✋ Your turn

$1+\dfrac23+\dfrac39+\dfrac4{27}+\dots$?

<details><summary>💡 Hint</summary>

$\dfrac1{(1-x)^2}$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac1{(2/3)^2}=\mathbf{\dfrac94}$.

</details>

### 🎓 Exam level

Find $1+\dfrac32+\dfrac54+\dfrac78+\dfrac9{16}+\dots$

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Shift.

</details>

<details><summary>✅ <b>Solution</b></summary>

$S-\dfrac S2=1+2\left(\dfrac12+\dfrac14+\dfrac18+\dots\right)=1+2=3$.

$S=\mathbf6$.

**🔍 Test.** The first six terms give $1+1.5+1.25+0.875+0.5625+0.34=5.5$. It grows towards $6$. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [A3](./02-solved-numericals.md#a3) · [P32](./03-practice.md#p32) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** And sums of squares, or numbers without any visible rule?

---

<a id="2-which-method-for-which-sum"></a>
## 🤿 5. The toolbox of sums

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** AP, GP.<br>
**The next question:** how do I find the right method for an unknown sum?

🎬 1, then 3, then 5: each corner piece makes the square one larger.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Odd numbers build squares">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Powers and differences">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **First write down the $k$-th term.** Then decide.

**Step 2.** Polynomial in $k$: split it and use $\sum k$, $\sum k^2$, $\sum k^3$.

**Step 3.** No rule visible: look at the **differences** of neighbours.

**Step 4.** First differences form an AP: the term is quadratic in $n$. They form a GP: the term is $A\thinspace r^n+B$.

**Step 5.** Odd numbers add up to squares: $1+3+\dots+(2n-1)=n^2$.

**⭐ Result.** $\sum k=\dfrac{n(n+1)}2,\ \sum k^2=\dfrac{n(n+1)(2n+1)}6,\ \sum k^3=\left(\sum k\right)^2$

**📎 Also useful.**

| The terms look like | Method |
|---|---|
| equal differences | AP formula |
| equal ratios | GP formula |
| polynomial in $k$ | $\sum k,\sum k^2,\sum k^3$ |
| (linear in $k$) $\cdot r^k$ | AGP: shift and subtract |
| fraction with factors | telescoping |
| unknown pattern | differences of neighbours |
| $9+99+999$ | $10^k-1$ |

- $\sum c=nc$: a constant is added $n$ times.
- Sum of all products of two different numbers: $\dfrac{(\text{sum})^2-(\text{sum of squares})}2$.
- Alternating squares: pair neighbours, $a^2-b^2=(a-b)(a+b)$.

</details>

> 🟡 **Key idea:** $k$-th term first. Half of the work is done then.

> 🟢 **Tip:** Test your term with $k=1$ and $k=2$.

> 🔴 **Careful:** The sum of products is not the product of the sums.



### ✋ Your turn

$1^2+2^2+\dots+10^2$?

<details><summary>💡 Hint</summary>

Formula.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{10\cdot11\cdot21}6=\mathbf{385}$.

</details>

### 🎓 Exam level

Add the first $10$ numbers of $3,7,13,21,31,\dots$

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Differences $4,6,8,10$.

</details>

<details><summary>✅ <b>Solution</b></summary>

The term is $k^2+k+1$ (test: $3$, $7$, $13$).

$385+55+10=\mathbf{450}$.

**🔍 Test.** First three: $3+7+13=23$, formula $14+6+3=23$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M10](./02-solved-numericals.md#m10) · [A6](./02-solved-numericals.md#a6) · [A8](./02-solved-numericals.md#a8) · [A13](./02-solved-numericals.md#a13) · [P13](./03-practice.md#p13) · [P22](./03-practice.md#p22) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Fractions have a special trick: they eat each other.

---

<a id="6-telescoping-with-a-hidden-fa"></a>
## 🤿 6. The telescope

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** partial fractions: $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$.<br>
**The next question:** how can a hundred fractions shrink to two?

🎬 The pieces lie side by side without a gap. Together they reach from the last mark to the first.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Everything in the middle cancels">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Telescoping sums">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write each term as a **difference**: something minus the same thing for $k+1$.

**Step 2.** Write three terms under each other: the middle parts cancel.

**Step 3.** Only the very first and the very last part survive.

**Step 4.** $\dfrac1{(\text{first})(\text{last})}$ with a gap $m$: $\dfrac1m\left(\dfrac1{\text{first}}-\dfrac1{\text{last}}\right)$.

**Step 5.** Gap $m$ between the parts: $m$ parts remain at **each** end.

**⭐ Result.** $\sum_{k=1}^n\big(f(k)-f(k+1)\big)=f(1)-f(n+1)$

**📎 Also useful.**

**A hidden factor.** Sometimes the split must be found by factorising:

$$k^4+k^2+1=(k^2+1)^2-k^2$$

$$=(k^2-k+1)(k^2+k+1)$$

The second factor for $k$ is the first factor for $k+1$. So the term $\dfrac k{k^4+k^2+1}$ is

$$\frac12\left(\frac1{k^2-k+1}-\frac1{k^2+k+1}\right)$$

and the sum up to $n$ is $\dfrac12\left(1-\dfrac1{n^2+n+1}\right)$.

- **Roots:** $\dfrac1{\sqrt k+\sqrt{k+1}}=\sqrt{k+1}-\sqrt k$.
- **Factorials:** $k\cdot k!=(k+1)!-k!$.
- $\dfrac1{k(k+1)(k+2)}=\dfrac12\left(\dfrac1{k(k+1)}-\dfrac1{(k+1)(k+2)}\right)$.

</details>

> 🟡 **Key idea:** The sign that it works: one part is the other part with $k+1$ instead of $k$.

> 🟢 **Tip:** Always write the first two and the last two terms. Then nothing is forgotten.

> 🔴 **Careful:** Do not lose the factor $\dfrac1m$ in front.



### ✋ Your turn

$\dfrac1{1\cdot2}+\dfrac1{2\cdot3}+\dots+\dfrac1{99\cdot100}$?

<details><summary>💡 Hint</summary>

First minus last.

</details>

<details><summary>✅ Answer</summary>

$1-\dfrac1{100}=\mathbf{0.99}$.

</details>

### 🎓 Exam level

Find $\dfrac1{1\cdot2\cdot3}+\dfrac1{2\cdot3\cdot4}+\dots$ without end.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference of two products.

</details>

<details><summary>✅ <b>Solution</b></summary>

Up to $n$: $\dfrac12\left(\dfrac12-\dfrac1{(n+1)(n+2)}\right)$.

Without end: $\mathbf{\dfrac14}$.

**🔍 Test.** Three terms: $\dfrac16+\dfrac1{24}+\dfrac1{60}=0.225$. Formula: $\dfrac12\left(\dfrac12-\dfrac1{20}\right)=0.225$. Right.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9) · [A7](./02-solved-numericals.md#a7) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** So far equations. Means lead to an **inequality**, and that finds least values without calculus.

---

<a id="7-am-gm-the-three-ways-to-go-w"></a>
## 🤿 7. Height and radius

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** AM $=\dfrac{a+b}2$, GM $=\sqrt{ab}$.<br>
**The next question:** why is the GM never larger than the AM?

🎬 The red height wanders. It never becomes longer than the green radius.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: AM and GM in a half circle">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Means and AM-GM">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In a half circle over $a+b$ the height is $\sqrt{ab}$, the radius $\dfrac{a+b}2$. A height cannot be longer.

**Step 2.** By calculation: $(\sqrt a-\sqrt b)^2\ge0$.

**Step 3.** Equal only for $a=b$.

**Step 4.** **Least sum:** if the product is fixed, the sum is smallest when all parts are equal.

**Step 5.** **Greatest product:** if the sum is fixed, the product is largest when all parts are equal.

**⭐ Result.** AM $\ge$ GM $\ge$ HM for positive numbers, equal only if all are equal

**📎 Also useful.**

- **HM** of two numbers: $\dfrac{2ab}{a+b}$. And $\mathrm{GM}^2=\mathrm{AM}\cdot\mathrm{HM}$ (two numbers).
- **HP:** turn all terms over, work with the AP, turn back.

**The three ways to go wrong:**

**1. The product is not constant.** For $x+\dfrac4{x^2}$ ($x\gt0$) take $\dfrac x2+\dfrac x2+\dfrac4{x^2}$: product $1$. Least value $3$, at $x=2$.

**2. Equality is impossible.** $\sin^2x+2+\dfrac1{\sin^2x+2}\ge2$ is true, but equality would need $\sin^2x+2=1$. The real least value is $2+\frac12=2.5$ (at $\sin x=0$), because $t+\dfrac1t$ grows for $t\ge1$.

**3. Negative numbers.** Then turn the sign first.

</details>

> 🟡 **Key idea:** Always write down where equality happens. If you cannot find such an $x$, the bound is not the answer.

> 🟢 **Tip:** Split a term into equal parts until the product is constant.

> 🔴 **Careful:** Only for **positive** numbers.



### ✋ Your turn

Least value of $x+\dfrac9x$ for $x\gt0$?

<details><summary>💡 Hint</summary>

Product $9$.

</details>

<details><summary>✅ Answer</summary>

$2\sqrt9=\mathbf6$, at $x=3$.

</details>

### 🎓 Exam level

$x$, $y\gt0$ and $x+y=12$. Find the greatest value of $x^2y$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Split $x$ into two halves.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac x2+\dfrac x2+y=12$: the AM of three numbers is $4$.

$\dfrac{x^2y}4\le4^3=64$, so $x^2y\le\mathbf{256}$, at $x=8$, $y=4$.

**🔍 Test.** $8^2\cdot4=256$. Neighbours: $7^2\cdot5=245$, $9^2\cdot3=243$. Smaller. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [M8](./02-solved-numericals.md#m8) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [A4](./02-solved-numericals.md#a4) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [A15](./02-solved-numericals.md#a15) · [P9](./03-practice.md#p9) · [P14](./03-practice.md#p14) · [P31](./03-practice.md#p31) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P39](./03-practice.md#p39) · [JM4](./06-iit-jee.md#jm4) · [JM7](./06-iit-jee.md#jm7) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Where do series live in daily life?

---

<a id="8-money-medicine-and-growth"></a>
## 🤿 8. Money and medicine

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** AP and GP.<br>
**The next question:** why does the medicine in the body not grow without limit?

🎬 Each day a jump up, then a slow fall. The jumps approach the green line.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: A tablet every day">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Series in daily life">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The same amount more each time: **AP**. The same **percentage** each time: **GP**.

**Step 2.** Interest $r\thinspace\%$: each year times $1+\dfrac r{100}$.

**Step 3.** **Tablet:** each day a dose $D$, and the part $q$ of the old amount is left.

**Step 4.** After many doses: $D+Dq+Dq^2+\dots=\dfrac D{1-q}$.

**Step 5.** So it does not grow without limit. It comes to rest where the loss of a day is exactly one dose.

**⭐ Result.** right after a dose: at most $\dfrac D{1-q}$

**📎 Also useful.**

| Situation | Sequence |
|---|---|
| the same amount every month without interest | AP |
| compound interest: $P\left(1+\frac{r}{100}\right)^n$ | GP |
| a tablet every day; a fixed part stays in the body | sum of a GP |
| radioactive decay in equal times | GP |

- **Bouncing ball:** height $h$, factor $e$: whole way $h+2he+2he^2+\dots=h\thinspace\dfrac{1+e}{1-e}$. Every height twice, except the first.
- Saving each month **with** interest: sum of a GP.

</details>

> 🟡 **Key idea:** "By $5$" is AP, "by $5\thinspace\%$" is GP.

> 🔵 **Note:** This is a model. How a real medicine is taken, only the doctor decides.

> 🔴 **Careful:** After $n$ years there are $n$ factors, but the $n$-th term of a GP has $n-1$.



### ✋ Your turn

A ball falls from $10$ m and jumps back to half the height each time. Whole way?

<details><summary>💡 Hint</summary>

Each height twice, except the first.

</details>

<details><summary>✅ Answer</summary>

$10+2(5+2.5+\dots)=\mathbf{30}$ **m**.

</details>

### 🎓 Exam level

Each day $100$ mg, and $20\thinspace\%$ of the old amount is left after a day. Limit right after and right before a dose? After how many doses is $99\thinspace\%$ of the limit reached?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$q=0.2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**After:** $\dfrac{100}{0.8}=\mathbf{125}$ mg. **Before:** $\mathbf{25}$ mg.

After $n$ doses $125(1-0.2^n)$: $0.2^n\le0.01$: $\mathbf{n=3}$ (then $99.2\thinspace\%$).

**🔍 Test.** $100$, $120$, $124$: and $99\thinspace\%$ of $125$ is $123.75$. Right.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28)

⬇️ **Why go deeper?** The sky likes equal factors, too.

---

<a id="9-how-astronomers-use-series"></a>
## 🤿 9. Equal factors in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** GP.<br>
**The next question:** why do astronomers measure brightness in steps?

🎬 While Ganymede goes round once, Europa does it twice and Io four times.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Moons in step">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Series in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Magnitudes:** $5$ magnitudes are a factor of $100$ in brightness. One magnitude is $100^{1/5}\approx2.512$.

**Step 2.** Equal **steps** in magnitude (AP) are equal **factors** in brightness (GP). The eye feels factors, not differences.

**Step 3.** **Titius–Bode rule:** $0.4+0.3\cdot2^n$ gives roughly the distances of many planets from the Sun.

**Step 4.** **Moons in step:** the periods of Io, Europa and Ganymede are very nearly in the ratio $1:2:4$.

**Step 5.** Such a simple ratio makes them pull at each other again and again at the same place.

**⭐ Result.** brightness ratio $=100^{\Delta m/5}$

**📎 Also useful.**

- Titius–Bode in units of the Earth's distance: Venus $0.7$, Earth $1.0$, Mars $1.6$, Jupiter $5.2$, Saturn $10.0$, Uranus $19.6$. At $2.8$ the dwarf planet Ceres was found in $1801$.
- It is only a rule of thumb, not a law. For Neptune it gives $38.8$, but the real value is about $30$.
- Because of the pull in step Io is kneaded all the time. That is why it has more active volcanoes than any other body in the solar system.

</details>

> 🟡 **Key idea:** A scale with equal steps for equal factors is a logarithm: magnitudes, pH, decibels.

> 🔴 **Careful:** Brighter means a **smaller** magnitude.



### ✋ Your turn

How many stars of magnitude $6$ are together as bright as one of magnitude $1$?

<details><summary>💡 Hint</summary>

Five steps.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{100}$.

</details>

### 🎓 Exam level

Star A has magnitude $2.0$, star B $4.5$. Which one is brighter, and by which factor?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\Delta m=2.5$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**A** is brighter, by $100^{2.5/5}=100^{1/2}=\mathbf{10}$.

**🔍 Test.** Twice $2.5$ steps are $5$ steps, and $10\cdot10=100$. Right.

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
| Put things side by side | 1, 2, 5 | Pair the ends, turn the staircase over, build squares. |
| Let things cancel | 3, 4, 6 | Shift and subtract, or split into differences: only the ends remain. |
| Equal is best | 7, 8, 9 | Equal parts give the least sum; equal factors rule money, medicine and light. |

### 🏁 The last dive

The AP $3,7,11,15,\dots$ (a) $20$-th term and sum of the first $20$? (b) For which $n$ is the sum larger than $1000$ for the first time? (c) Which term of it, together with $3$ and $27$, makes a GP $3,27,\dots$? (d) $\dfrac1{3\cdot7}+\dfrac1{7\cdot11}+\dots$, $20$ terms? (e) $3+\dfrac72+\dfrac{11}4+\dfrac{15}8+\dots$ without end?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Pair the ends (depth 1).
2. $S_n=2n^2+n$ (depth 2).
3. Factor $9$ (depth 3).
4. Gap $4$ (depth 6).
5. Shift and subtract (depth 4).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $3+19\cdot4=\mathbf{79}$, $\ 10\cdot82=\mathbf{820}$.

**(b)** $2n^2+n\gt1000$: $n=22$ gives $990$, $n=23$ gives $1081$: $\mathbf{23}$.

**(c)** $243=3+60\cdot4$: the $\mathbf{61}$st term.

**(d)** $\dfrac14\left(\dfrac13-\dfrac1{83}\right)=\mathbf{\dfrac{20}{249}}$.

**(e)** $\dfrac S2=3+4\left(\dfrac12+\dfrac14+\dots\right)=7$: $S=\mathbf{14}$.

**🔍 Does it make sense?** (d): first term $\dfrac1{21}=0.048$, all together $0.080$, and never more than $\dfrac1{12}=0.083$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The stepwell](https://namansinghpatel.github.io/JEE-Forge/play/sequences-series.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **First two.** Put $n=1$ and $n=2$ into your formula. Does it give the first term and the sum of two?
- **Number.** Count the terms: $+1$?
- **Size.** Number of terms times a middle term: is the sum about right?
- **Endless.** Is $\lvert r\rvert\lt1$?
- **Equality.** At which $x$ does the least value happen?

</details>

> 🟢 **Tip:** Every formula of this chapter can be tested with $n=1$ and $n=2$ in ten seconds. Nobody needs to get a sum wrong.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $a_n$ has $n-1$ steps.
> - [ ] $a_n=S_n-S_{n-1}$ only for $n\ge2$.
> - [ ] $\lvert r\rvert\lt1$ before using $\frac a{1-r}$.
> - [ ] A GP may have a **negative** ratio.
> - [ ] $n$ **means**: $n+1$ steps.
> - [ ] **HP:** turn over first.
> - [ ] $\sum c=nc$.
> - [ ] **Bouncing ball:** every height twice except the first.
> - [ ] **Gap $m$:** $m$ parts remain at each end.
> - [ ] **AM–GM:** positive numbers, constant product, equality possible.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
