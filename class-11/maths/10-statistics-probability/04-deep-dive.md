# Statistics and Probability — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\bar x$ is the mean, $\sigma^2$ the variance, $\sigma$ the standard deviation (always divided by $n$). $P(A)$ is the probability of $A$.

> 🎮 **Play the chapter:** [The cricket summer](https://namansinghpatel.github.io/JEE-Forge/play/chance.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The balance point](#1-mean-median-mode-which-one)
2. [How far apart?](#2-why-squares-and-not-simple-d)
3. [Shift and stretch](#3-shift-first-then-calculate)
4. [Repair the sums](#4-adding-or-removing-one-value)
5. [Good cases, all cases](#5-with-order-or-without-order)
6. [Or, and, at least one](#events)
7. [New knowledge, new numbers](#7-a-first-look-at-conditional)
8. [Exactly k times, and chance as an area](#8-the-meeting-problem-with-a-p)
9. [Better by repeating](#9-how-astronomers-use-statisti)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-mean-median-mode-which-one"></a>
## 🤿 1. The balance point

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** adding and ordering.<br>
**The next question:** which single number describes many numbers best?

🎬 Five blocks on a beam. One of them runs to the right, and the balance point must follow.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The mean is the balance point">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Mean, median, mode">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Mean:** sum divided by number. It is the balance point of the data.

**Step 2.** **Median:** order the data, take the middle one (or the mean of the two middle ones).

**Step 3.** **Mode:** the most frequent value.

**Step 4.** A wild value pulls the mean, but hardly moves the median.

**Step 5.** With frequencies: $\bar x=\dfrac{\sum fx}{\sum f}$.

**⭐ Result.** $\bar x=\dfrac{\sum f x}{\sum f},\qquad\sum(x-\bar x)=0$

**📎 Also useful.**

| Situation | Best |
|---|---|
| marks, heights, no wild values | mean |
| incomes, house prices (a few huge ones) | median |
| shoe sizes in a shop | mode |

**Example:** incomes $20,22,25,28,30$ and one $500$ (thousand). Mean about $104$, median $26.5$. The mean describes nobody.

- Skewed to the right (a long tail of large values): usually mode $\lt$ median $\lt$ mean.
- **Classes:** median $=l+\dfrac{N/2-c}f\cdot h$, mode $=l+\dfrac{f_1-f_0}{2f_1-f_0-f_2}\cdot h$.
- Rule of thumb: mode $\approx3\thinspace$median $-\thinspace2\thinspace$mean.
- The sum of squares $\sum(x-a)^2$ is smallest for the mean, the sum of distances $\sum\lvert x-a\rvert$ for the median.

</details>

> 🟡 **Key idea:** Mean times number $=$ sum. Nearly all questions about means go through the **sum**.

> 🟢 **Tip:** AP: mean $=$ median $=$ average of first and last.

> 🔴 **Careful:** **Order** the data before taking the median. And $c$ is the cumulative frequency **before** the class.



### ✋ Your turn

Median and mean of $7,100,3,5,7$?

<details><summary>💡 Hint</summary>

Order first.

</details>

<details><summary>✅ Answer</summary>

$3,5,7,7,100$: median $\mathbf7$, mean $\mathbf{24.4}$.

</details>

### 🎓 Exam level

Classes $0$–$10$, $10$–$20$, $20$–$30$, $30$–$40$, $40$–$50$ with the frequencies $5,8,20,15,2$. Find the median.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac N2=25$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Before $20$: $13$. So class $20$–$30$: $20+\dfrac{25-13}{20}\cdot10=\mathbf{26}$.

**🔍 Test.** The $12$th of $20$ in this class: a bit beyond its middle. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [A3](./02-solved-numericals.md#a3) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36)

⬇️ **Why go deeper?** Two classes can have the same mean, and still be very different. What is missing?

---

<a id="2-why-squares-and-not-simple-d"></a>
## 🤿 2. How far apart?

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** distance from the mean.<br>
**The next question:** how do I measure the spread?

🎬 The red points move away from the mean. Their squares grow much faster.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Squares on the distances">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Mean deviation and variance">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The simple distances from the mean, with sign, always add up to $0$. Useless.

**Step 2.** **Mean deviation:** take $\lvert x-\bar x\rvert$. Easy to understand, hard to calculate with: it has a corner.

**Step 3.** **Variance:** take the squares $(x-\bar x)^2$ and their mean.

**Step 4.** **Standard deviation** $\sigma$: the root, so that the unit is right again.

**Step 5.** Short formula: mean of the squares minus square of the mean.

**⭐ Result.** $\sigma^2=\dfrac{\sum(x-\bar x)^2}n=\dfrac{\sum x^2}n-\bar x^2$

**📎 Also useful.**

**Why squares?** Squares are smooth, and variances **add**: for independent quantities $\sigma^2_{x+y}=\sigma_x^2+\sigma_y^2$. That is why physics combines independent errors with $\sqrt{\Delta_1^2+\Delta_2^2}$.

Large deviations count more in the variance: a distance of $4$ counts like $16$ distances of $1$.

- Always: mean deviation about the mean $\le\sigma$. A quick check of your result.
- First $n$ natural numbers: $\dfrac{n^2-1}{12}$. AP with step $d$: $\dfrac{d^2(n^2-1)}{12}$.
- **Which varies more?** Coefficient of variation $\dfrac\sigma{\bar x}\cdot100$.
- Variance $0$: all values are equal. Negative: you made a mistake.

</details>

> 🟡 **Key idea:** Spread $=$ typical distance from the mean.

> 🟢 **Tip:** Nice mean: use the distances. Ugly mean: use the short formula.

> 🔴 **Careful:** Subtract $\bar x^2$, not $\bar x$.



### ✋ Your turn

Variance of $2,4,6$?

<details><summary>💡 Hint</summary>

Mean $4$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{4+0+4}3=\mathbf{\dfrac83}$.

</details>

### 🎓 Exam level

Find mean and variance of the ten numbers $3,7,11,\dots,39$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

AP with $d=4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Mean $\dfrac{3+39}2=\mathbf{21}$.

Variance $\dfrac{16\cdot99}{12}=\mathbf{132}$.

**🔍 Test.** $\sigma\approx11.5$; the numbers reach $18$ to both sides. Fits. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [A4](./02-solved-numericals.md#a4) · [P1](./03-practice.md#p1) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P22](./03-practice.md#p22) · [P39](./03-practice.md#p39) · [JM3](./06-iit-jee.md#jm3) · [JM6](./06-iit-jee.md#jm6) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Large ugly numbers? Make them small first.

---

<a id="3-shift-first-then-calculate"></a>
## 🤿 3. Shift and stretch

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** mean and variance.<br>
**The next question:** what happens if all values are changed in the same way?

🎬 Above: everything moves, the spread stays. Below: everything is stretched.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Shifting and stretching">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Change of origin and scale, combined groups">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Add** the same number to all: the mean moves with it, the spread stays.

**Step 2.** **Multiply** all by $a$: mean and $\sigma$ are multiplied by $a$ (for $\sigma$: by $\lvert a\rvert$), the variance by $a^2$.

**Step 3.** So you may shift ugly data near $0$, calculate, and go back.

**Step 4.** **Two groups together:** first the common mean from the sums.

**Step 5.** Then: variance inside the groups **plus** the distance of the group means.

**⭐ Result.** $\sigma^2_{ax+b}=a^2\sigma^2,\qquad\sigma^2=\dfrac{n_1(\sigma_1^2+d_1^2)+n_2(\sigma_2^2+d_2^2)}{n_1+n_2}$

**📎 Also useful.**

**Example.** Variance of $4,8,11,17,20,24,32$ with frequencies $3,5,9,5,4,3,1$: mean $14$, deviations $-10,-6,-3,3,6,10,18$.

Sum of $f\cdot d^2$: $300+180+81+45+144+300+324=1374$. So $\sigma^2=\dfrac{1374}{30}=45.8$.

With an ugly mean use $u=x-A$ and $\sigma^2=\overline{u^2}-\bar u^2$. With $u=\dfrac{x-A}h$ multiply at the end by $h^2$ (variance) or $h$ (standard deviation).

- $d_1=\bar x_1-\bar x$, $d_2=\bar x_2-\bar x$.
- Given $\sum(x-5)$ and $\sum(x-5)^2$: put $u=x-5$. The variance of $u$ is already the answer.

</details>

> 🟡 **Key idea:** Shifting never changes a spread.

> 🟢 **Tip:** Look for a number $A$ in the middle of the data. Work with $x-A$.

> 🔴 **Careful:** Never average variances. The means of the groups count, too.



### ✋ Your turn

$\sigma_x=4$ and $y=3x+5$. $\sigma_y$ and variance of $y$?

<details><summary>💡 Hint</summary>

Only the factor.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{12}$ and $\mathbf{144}$.

</details>

### 🎓 Exam level

Group 1: $20$ values, mean $10$, variance $4$. Group 2: $30$ values, mean $15$, variance $9$. Mean and variance of all $50$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Common mean first.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\bar x=\dfrac{200+450}{50}=\mathbf{13}$. $d_1=-3$, $d_2=2$.

$\sigma^2=\dfrac{20(4+9)+30(9+4)}{50}=\mathbf{13}$.

**🔍 Test.** Larger than both single variances, because the groups lie apart. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [P8](./03-practice.md#p8) · [P31](./03-practice.md#p31) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** What if one value was written down wrongly?

---

<a id="4-adding-or-removing-one-value"></a>
## 🤿 4. Repair the sums

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\bar x=\dfrac{\sum x}n$, $\sigma^2=\dfrac{\sum x^2}n-\bar x^2$.<br>
**The next question:** how do I correct mean and variance without having all the data?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Correcting data">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** From mean and variance you get back $\sum x=n\bar x$ and $\sum x^2=n(\sigma^2+\bar x^2)$.

**Step 2.** Take the wrong value out of both sums, put the right one in.

**Step 3.** Calculate mean and variance anew.

**Step 4.** Removed or added a value? Then $n$ changes, too.

**Step 5.** **Two unknown values:** sum and sum of squares give two equations.

**⭐ Result.** $\sum x=n\bar x,\qquad\sum x^2=n(\sigma^2+\bar x^2)$

**📎 Also useful.**

$n$ values with mean $\bar x$ and variance $\sigma^2$:

- A new value **equal** to the mean: mean stays, variance falls to $\dfrac n{n+1}\sigma^2$.
- A new value far away: both change. Use the sums.
- **Two values** that lie symmetrically around the mean at distance $\sigma$ change neither mean nor variance.
- Two unknowns with the sum $s$ and the sum of squares $q$: product $\dfrac{s^2-q}2$, then a quadratic.

Before you calculate, guess the direction: does the change bring the data together or apart?

</details>

> 🟡 **Key idea:** Never try to correct the mean directly. Always go through the sums.

> 🟢 **Tip:** Write three lines: $n$, $\sum x$, $\sum x^2$, old and new side by side.

> 🔴 **Careful:** In $\sum x^2$ the **squares** are exchanged: $-8^2+12^2$.



### ✋ Your turn

$10$ numbers have the mean $12$. The number $3$ is taken away. New mean?

<details><summary>💡 Hint</summary>

Sum $120$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{117}9=\mathbf{13}$.

</details>

### 🎓 Exam level

$20$ values: mean $10$, $\sigma=2$. One $8$ should have been a $12$. Correct mean and variance?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two sums.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\sum x=200-8+12=204$: $\bar x=\mathbf{10.2}$.

$\sum x^2=20(4+100)-64+144=2160$: $\sigma^2=108-104.04=\mathbf{3.96}$.

**🔍 Test.** $8$ and $12$ were equally far from $10$: the variance hardly changes. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [A5](./02-solved-numericals.md#a5) · [P20](./03-practice.md#p20) · [P32](./03-practice.md#p32) · [JM4](./06-iit-jee.md#jm4) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** So much for data that exist. Now data that are still to come: chance.

---

<a id="5-with-order-or-without-order"></a>
## 🤿 5. Good cases, all cases

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** counting (Chapter 4).<br>
**The next question:** how do I turn chance into a number?

🎬 The sum runs from 2 to 12. Watch how many yellow fields there are each time.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: 36 cases of two dice">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Classical probability">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** List all **equally likely** cases.

**Step 2.** Count the good ones. $P=\dfrac{\text{good}}{\text{all}}$, always between $0$ and $1$.

**Step 3.** Two dice: $36$ cases. $(1,6)$ and $(6,1)$ are different.

**Step 4.** Drawing together: with $\binom nr$. One after the other: with order, or as a path.

**Step 5.** Count top and bottom in the **same** way.

**⭐ Result.** $P(A)=\dfrac{\text{number of good cases}}{\text{number of all cases}}$

**📎 Also useful.**

**With order or without order.** Two balls from $4$ red, $6$ blue, "both red":

- without order: $\dfrac{\binom42}{\binom{10}2}=\dfrac6{45}$
- with order: $\dfrac{4\cdot3}{10\cdot9}=\dfrac{12}{90}$
- as a path: $\dfrac4{10}\cdot\dfrac39$

All three give $\dfrac2{15}$. "Together" and "one after the other without putting back" are the same.

For "one red, one blue" the path way needs **two** paths: $2\cdot\dfrac4{10}\cdot\dfrac69=\dfrac8{15}$.

- **Odds** $a:b$ in favour: $P=\dfrac a{a+b}$.
- Cards: $52$, four suits of $13$, $12$ picture cards.
- Leap year: $52$ weeks and $2$ days: $53$ Sundays with $\dfrac27$.
- All $4$ letters in wrong envelopes: $\dfrac9{24}=\dfrac38$.

</details>

> 🟡 **Key idea:** First describe one case. Are all cases equally likely?

> 🟢 **Tip:** Three dice, sum $10$ or $11$: symmetry, replace $x$ by $7-x$.

> 🔴 **Careful:** Two dice: $36$ cases, not $21$. And odds $3:5$ is $\dfrac38$.



### ✋ Your turn

Two dice. Probability of the sum $7$?

<details><summary>💡 Hint</summary>

Count the diagonal.

</details>

<details><summary>✅ Answer</summary>

$\dfrac6{36}=\mathbf{\dfrac16}$.

</details>

### 🎓 Exam level

From $4$ red and $6$ blue balls $3$ are drawn. Probability of exactly two red ones?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Choose.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{\binom42\binom61}{\binom{10}3}=\dfrac{36}{120}=\mathbf{\dfrac3{10}}$.

**🔍 Test.** Paths: $3\cdot\dfrac4{10}\cdot\dfrac39\cdot\dfrac68=\dfrac{216}{720}=\dfrac3{10}$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A6](./02-solved-numericals.md#a6) · [A8](./02-solved-numericals.md#a8) · [A13](./02-solved-numericals.md#a13) · [P10](./03-practice.md#p10) · [P12](./03-practice.md#p12) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P21](./03-practice.md#p21) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P38](./03-practice.md#p38) · [P43](./03-practice.md#p43) · [JM7](./06-iit-jee.md#jm7) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Events can overlap, exclude each other, or know nothing of each other.

---

<a id="events"></a>
## 🤿 6. Or, and, at least one

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** Venn diagram.<br>
**The next question:** how do I combine probabilities?

🎬 With each throw the chance of at least one six grows. After 4 throws it is above one half.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: At least one six">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Addition rule, complement, independence">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Or:** $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Subtract the overlap.

**Step 2.** **Not:** $P(\bar A)=1-P(A)$.

**Step 3.** **Independent** (one knows nothing of the other): $P(A\cap B)=P(A)\cdot P(B)$.

**Step 4.** **At least one:** $1-P(\text{none})$. Nearly always the shortest way.

**Step 5.** **Along a path** multiply, **different paths** add.

**⭐ Result.** $P(\text{at least one})=1-P(\text{none})$

**📎 Also useful.**

- Exclusive: $P(A\cap B)=0$. **Exclusive is not independent:** if $A$ happens, $B$ cannot.
- Exactly one of two: $P(A)+P(B)-2P(A\cap B)$.
- Three events: $P(A)+P(B)+P(C)-$ pairs $+$ triple.
- Limits: $P(A\cap B)\ge P(A)+P(B)-1$, and never larger than the smaller one.
- **Until the first success:** infinite GP. Who begins has the advantage: with a coin $\dfrac23$.

</details>

> 🟡 **Key idea:** Translate the words: or $\to$ add (minus overlap), and $\to$ multiply (if independent).

> 🟢 **Tip:** Independent events: their opposites are independent, too.

> 🔴 **Careful:** Without putting back the second draw is **not** independent.



### ✋ Your turn

$P(A)=0.6$, $P(B)=0.5$, $P(A\cap B)=0.3$. $P(A\cup B)$? Independent?

<details><summary>💡 Hint</summary>

Overlap. Product.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.8}$. Yes: $0.6\cdot0.5=0.3$.

</details>

### 🎓 Exam level

Three players hit with $0.5$, $0.6$, $0.7$, independently. Probability of at least one hit? Of exactly one?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

None. Three paths.

</details>

<details><summary>✅ <b>Solution</b></summary>

None: $0.5\cdot0.4\cdot0.3=0.06$: at least one $\mathbf{0.94}$.

Exactly one: $0.5\cdot0.4\cdot0.3+0.5\cdot0.6\cdot0.3+0.5\cdot0.4\cdot0.7=0.06+0.09+0.14=\mathbf{0.29}$.

**🔍 Test.** Smaller than $0.94$. All three: $0.21$. Exactly two: $0.94-0.29-0.21=0.44$. Plausible. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B15](./02-solved-numericals.md#b15) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A7](./02-solved-numericals.md#a7) · [A10](./02-solved-numericals.md#a10) · [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [P9](./03-practice.md#p9) · [P11](./03-practice.md#p11) · [P13](./03-practice.md#p13) · [P25](./03-practice.md#p25) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P35](./03-practice.md#p35) · [P37](./03-practice.md#p37) · [P40](./03-practice.md#p40) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [JM8](./06-iit-jee.md#jm8) · [JA1](./06-iit-jee.md#ja1) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** What happens to a probability when I learn something new?

---

<a id="7-a-first-look-at-conditional"></a>
## 🤿 7. New knowledge, new numbers

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** good cases over all cases.<br>
**The next question:** how does a hint change the probability?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Conditional probability and surprises">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** You learn that $B$ has happened. Then only the cases of $B$ are left: your **new whole**.

**Step 2.** Among them count those in $A$: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.

**Step 3.** Independent means: the hint changes nothing, $P(A\mid B)=P(A)$.

**Step 4.** Backwards: $P(A\cap B)=P(B)\cdot P(A\mid B)$: the path rule.

**Step 5.** **Three doors:** your first choice was wrong in two of three cases. So changing wins with $\dfrac23$.

**⭐ Result.** $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$

**📎 Also useful.**

**Example:** one die, $B$ = greater than $3$, $A$ = even: in $\lbrace 4,5,6\rbrace$ two are even: $\dfrac23$. The full chapter with Bayes' theorem comes in Class 12.

<a id="6-famous-surprises"></a>

**Famous surprises:**

- **Birthday:** in a group of $23$ people the probability of two equal birthdays is more than $\dfrac12$. There are $\binom{23}2=253$ pairs!
- **Three doors:** behind one of three doors is a car. You choose, the quizmaster (who knows) opens another door without the car. Changing your choice wins with $\dfrac23$.
- **The coin has no memory:** after five heads the next toss is still $\dfrac12$.

Our feeling for chance is bad. That is a reason to calculate.

</details>

> 🟡 **Key idea:** "It is known that …", "given that …": cross out all cases that are no longer possible.

> 🟢 **Tip:** With dice or cards: make the small list, count. No formula needed.

> 🔴 **Careful:** $P(A\mid B)$ and $P(B\mid A)$ are different things.



### ✋ Your turn

A die shows more than $3$. Probability that it is even?

<details><summary>💡 Hint</summary>

$\lbrace4,5,6\rbrace$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac23}$.

</details>

### 🎓 Exam level

Two dice. It is known that the sum is at least $10$. Probability of a double?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

List the cases.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)$: $6$ cases, doubles: $2$.

$\mathbf{\dfrac13}$.

**🔍 Test.** Without the hint it would be $\dfrac16$. Large sums like doubles of large numbers. Right.

</details>

🎯 **More of this kind:** [A9](./02-solved-numericals.md#a9)

⬇️ **Why go deeper?** Some questions have endlessly many cases. Then an area helps.

---

<a id="8-the-meeting-problem-with-a-p"></a>
## 🤿 8. Exactly k times, and chance as an area

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $\binom nk$, independent events.<br>
**The next question:** how do I count if something is repeated, or if the cases cannot be listed?

🎬 Each point is one pair of random times. Green: the friends meet.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Two random times make a square">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Repeated trials and geometric probability">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Exactly $k$ hits in $n$ tries:** one such path has $p^k(1-p)^{n-k}$.

**Step 2.** There are $\binom nk$ such paths: multiply.

**Step 3.** **Random point or time:** the cases are lengths or areas. $P=\dfrac{\text{good area}}{\text{whole area}}$.

**Step 4.** Two random quantities: draw a **square**. The condition becomes a region.

**Step 5.** Often the bad region is easier.

**⭐ Result.** $P(k\text{ hits})=\binom nkp^k(1-p)^{n-k}$

**📎 Also useful.**

**The meeting problem.** Two friends come at random times $x,y$ in one hour and wait $w$ (part of the hour) each. They meet if $|x-y|\le w$.

The bad region is two right triangles with the legs $1-w$, together a square $(1-w)^2$:

$$P=1-(1-w)^2$$

$w=\dfrac13$: $1-\dfrac49=\dfrac59$.

- Most likely number of hits: near $np$.
- Circle in a square: $\dfrac\pi4$. With many random points one can measure $\pi$!

</details>

> 🟡 **Key idea:** Exactly $k$: number of paths times probability of one path.

> 🟢 **Tip:** "At least $k$": add, or take the opposite, whichever is shorter.

> 🔴 **Careful:** A single point has the area $0$: probability $0$, and yet it can happen.



### ✋ Your turn

$5$ coin tosses. Probability of exactly $3$ heads?

<details><summary>💡 Hint</summary>

$\binom53$ paths.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{10}{32}=\mathbf{\dfrac5{16}}$.

</details>

### 🎓 Exam level

A batsman hits a boundary with the probability $\dfrac13$ per ball. Probability of exactly $2$, and of at least $1$, in $4$ balls?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Paths. None.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\binom42\cdot\dfrac19\cdot\dfrac49=\dfrac{24}{81}=\mathbf{\dfrac8{27}}$.

$1-\left(\dfrac23\right)^4=1-\dfrac{16}{81}=\mathbf{\dfrac{65}{81}}$.

**🔍 Test.** All numbers of hits: $\dfrac{16+32+24+8+1}{81}=1$. Right.

</details>

🎯 **More of this kind:** [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P41](./03-practice.md#p41) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** With chance and mean astronomers find planets that nobody can see.

---

<a id="9-how-astronomers-use-statisti"></a>
## 🤿 9. Better by repeating

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** standard deviation, independent events.<br>
**The next question:** how can one trust a tiny dip in the light of a star?

🎬 The more pictures, the smaller the error. But it goes slowly.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Many pictures, small error">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Statistics in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One measurement has the error $\sigma$. The mean of $n$ independent ones has only $\dfrac\sigma{\sqrt n}$.

**Step 2.** Four times as many pictures: half the error. That is why telescopes look at faint galaxies for many hours.

**Step 3.** **Is it real?** Astronomers ask how many $\sigma$ a dip is away from the normal scatter.

**Step 4.** Pure chance (for a bell curve) goes beyond $3\sigma$ in about $0.3\thinspace\%$ of the cases, beyond $5\sigma$ in less than one in a million.

**Step 5.** **Transit:** we see a planet cross its star only if its orbit is seen nearly edge-on.

**⭐ Result.** error of the mean $=\dfrac\sigma{\sqrt n}$

**📎 Also useful.**

- The probability of a transit is about $\dfrac{\text{radius of the star}}{\text{radius of the orbit}}$. For a planet like the Earth around a star like the Sun: about $0.5\thinspace \%$. So the Kepler telescope watched more than $150\thinspace 000$ stars at the same time.
- Why $\sqrt n$? The variance of the sum is $n\sigma^2$. Divided by $n$: $\dfrac{n\sigma^2}{n^2}=\dfrac{\sigma^2}n$.

</details>

> 🟡 **Key idea:** Repeat, take the mean, and say how large the error is. That is science.

> 🔵 **Note:** If you test a million stars, a "one in a million" chance will happen about once. So every discovery is measured again.



### ✋ Your turn

One picture has an error of $6\thinspace\%$. How many pictures are needed for $1\thinspace\%$?

<details><summary>💡 Hint</summary>

$\sqrt n=6$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{36}$.

</details>

### 🎓 Exam level

Each of $150\thinspace000$ stars is supposed to have one planet like the Earth, and $0.5\thinspace\%$ of the orbits lie right. How many transits do we expect? And the probability of seeing none at all among $200$ stars?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$np$. None.

</details>

<details><summary>✅ <b>Solution</b></summary>

$150\thinspace000\cdot0.005=\mathbf{750}$.

$0.995^{200}\approx\mathbf{0.37}$.

**🔍 Test.** With $200$ stars one expects $1$; none at all happens then with about $\dfrac1e=0.37$. Right.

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
| Middle and spread | 1, 2, 3 | A balance point and a typical distance describe many numbers. |
| Go through the sums | 4, 9 | Sum and sum of squares repair everything; repeating makes the error small. |
| Good cases over all cases | 5, 6, 7, 8 | Count equally, subtract the overlap, take the opposite, cross out the impossible. |

### 🏁 The last dive

Five cards carry the numbers $1,3,5,7,9$. (a) Mean and variance? (b) Each number is doubled and then $1$ is added. Mean and variance now? (c) A sixth card with $5$ joins the five old ones. Variance? (d) Two of the five cards are drawn. Probability of the sum $10$? (e) One card is drawn and put back, three times. Probability of at least one $9$? (f) Two cards are drawn, and one hears: "Both are greater than $2$." Probability of the sum $12$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Distances $4,2,0,2,4$ (depth 2).
2. Factor and shift (depth 3).
3. Value equal to the mean (depth 4).
4. Ten pairs (depth 5).
5. None (depth 6).
6. New whole (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Mean $\mathbf5$, variance $\dfrac{16+4+0+4+16}5=\mathbf8$.

**(b)** $\mathbf{11}$ and $4\cdot8=\mathbf{32}$.

**(c)** $\dfrac{40}6=\mathbf{\dfrac{20}3}$.

**(d)** $(1,9),(3,7)$ of $10$ pairs: $\mathbf{\dfrac15}$.

**(e)** $1-0.8^3=\mathbf{0.488}$.

**(f)** From $3,5,7,9$: $6$ pairs, $(3,9),(5,7)$: $\mathbf{\dfrac13}$.

**🔍 Does it make sense?** (c): a value in the middle brings the data together: the variance falls from $8$ to $6.7$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The cricket summer](https://namansinghpatel.github.io/JEE-Forge/play/chance.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Between.** Does the mean lie between the smallest and the largest value?
- **Zero and one.** Is your probability between $0$ and $1$?
- **All cases.** Do the probabilities of all possibilities add up to $1$?
- **Variance.** Not negative, and not larger than the largest distance squared?
- **Direction.** Does the change go the way you guessed?

</details>

> 🟢 **Tip:** For probability draw a tree, a table or a square. Who draws, counts right.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Order** the data before taking the median.
> - [ ] $c$ is the cumulative frequency **before** the class.
> - [ ] Divide by $\sum f$, not by the number of rows.
> - [ ] Subtract $\bar x^2$, not $\bar x$.
> - [ ] **Shift:** variance unchanged. **Factor** $a$: $a^2$.
> - [ ] **Combined:** never average variances.
> - [ ] **Odds** $3:5$ is $\dfrac38$.
> - [ ] Subtract the **overlap**.
> - [ ] **Exclusive** is not independent.
> - [ ] **Two dice:** $36$ cases, not $21$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
