# Statistics & Probability — Learn It Step by Step

> **Start here if the chapter is new for you.** From "what is typical?" to spread, dice, repeated trials and games without end.
> You need only: fractions, square roots, simple sums, and $\binom nr$ (chapter 4) for some probabilities.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The mean is the balance point](#l1) 🎬
2. [The one in the middle, and the most frequent](#l2)
3. [How far away on average?](#l3)
4. [Variance: squares instead of bars](#l4) 🎬
5. [Shift and stretch](#l5) 🎬
6. [Repair and combine](#l6)
7. [What is a chance?](#l7) 🎬
8. [Or: do not count twice](#l8)
9. [At least one: ask for the opposite](#l9)
10. [Probability by counting](#l10)
11. [Independent, and again and again](#l11) 🎬
12. [Games without end, and chance as area](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The mean is the balance point

![1. The mean is the balance point](./assets/learn/l1.webp)

🎬 **Moving picture.** Weights sit on a beam. One of them wanders. The balance point, the mean, follows it a little.

![Moving picture: balance](./assets/anim/balance.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Five friends have $2,3,3,5,7$ rupees. They throw all together and share equally: $4$ each. This is the **mean**. On a beam with a weight at each number it is the point where the beam balances.


**🤔 Think**

1. $\bar x=\frac{\text{sum}}{\text{number}}$. So sum = number × mean: this turn-around solves most problems.
2. Differences to the mean add up to $0$: what some have too much, others have too little.
3. Table with frequencies: each value counts $f$ times: $\frac{\sum fx}{\sum f}$.
4. Classes ($10$ to $20$): take the **middle** of the class.
5. Large numbers: subtract a handy $A$ first: $\bar x=A+$ mean of the differences.

**⭐ Result**

$$\boxed{\bar x=\frac{\sum f_ix_i}{\sum f_i}\qquad\sum(x_i-\bar x)=0}$$

**🔍 Test it**

$2,3,3,5,7$: differences to $4$: $-2,-1,-1,1,3$: sum $0$. Correct.

**⚠️ A common wrong idea**

Mean of two means: class A ($20$ pupils) $60$, class B ($30$) $70$: not $65$. $\frac{1200+2100}{50}=66$: the larger class weighs more.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** One value is increased by $10$. By how much does the mean of $n$ values rise?

*Answer:* By $\frac{10}n$: the ten is shared among all.

**Step 1 (easy).** The mean of $6$ numbers is $8$. A seventh number, $15$, comes in. Find the new mean.

*Answer:* $\frac{48+15}7=\mathbf9$.

**Step 2 (medium).** Values $5,10,15,20$ with frequencies $3,f,4,2$ have the mean $11$. Find $f$.

*Answer:* $\frac{15+10f+60+40}{9+f}=11$: $115+10f=99+11f$: $f=\mathbf{16}$. Test: $\frac{275}{25}=11$.

**Step 3 (hard).** The mean of $x_1,\ldots,x_n$ is $m$. Find the mean of $x_1+1,\ x_2+2,\ \ldots,\ x_n+n$.

*Answer:* $m+\frac{1+2+\dots+n}n=\mathbf{m+\frac{n+1}2}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--missing-number) · [B3](./02-solved-numericals.md#b3--mean-from-a-table) · [M1](./02-solved-numericals.md#m1--grouped-mean) · [P3](./03-practice.md#p3--new-mean) · [P16](./03-practice.md#p16--weighted-mean) · [P17](./03-practice.md#p17--missing-frequency)

---

<a id="l2"></a>
## 2. The one in the middle, and the most frequent

![2. The one in the middle, and the most frequent](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Nine people in a bus earn normally. A billionaire gets on. The mean jumps to a crazy value. But the person in the **middle** of the row has hardly changed. This is the **median**.


**🤔 Think**

1. **Order first!** $n$ odd: the middle one. $n$ even: mean of the two in the middle.
2. **Mode:** the most frequent value.
3. Classes: find where the running total passes $\frac N2$. Inside this class go forward in proportion: $L+\frac{\frac N2-c}f\cdot h$.
4. Mode of classes: the highest class, shifted to the higher neighbour: $L+\frac{f_1-f_0}{2f_1-f_0-f_2}h$.
5. For lopsided data roughly: mode $\approx3$ median $-2$ mean.

**⭐ Result**

$$\boxed{\text{median}=L+\frac{\frac N2-c}f\cdot h\qquad\text{mode}=L+\frac{f_1-f_0}{2f_1-f_0-f_2}\cdot h}$$

**🔍 Test it**

Mode with equal neighbours: $\frac{f_1-f_0}{2(f_1-f_0)}=\frac12$: the middle of the class. Correct.

**⚠️ A common wrong idea**

Taking the middle of the **unordered** list. $7,1,5$: the median is $5$, not $1$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The greatest value of $9$ numbers is doubled. What happens to median and mean?

*Answer:* The median stays. The mean rises.

**Step 1 (easy).** Find the median of $12,7,3,9,15,7$ and the mode.

*Answer:* Ordered: $3,7,7,9,12,15$: $\frac{7+9}2=\mathbf8$. Mode $\mathbf7$.

**Step 2 (medium).** Classes $0$ to $10$, $10$ to $20$, $20$ to $30$, $30$ to $40$ with frequencies $5,8,15,12$. Find the median.

*Answer:* $N=40$, $\frac N2=20$; before $20$: $13$. $20+\frac7{15}\cdot10=\mathbf{24.7}$.

**Step 3 (hard).** Find the mode of the same table. Test the rule mode $\approx3$ median $-2$ mean.

*Answer:* $20+\frac{15-8}{30-8-12}\cdot10=\mathbf{27}$. Mean: $\frac{25+120+375+420}{40}=23.5$. $3\cdot24.67-47=27.0$: fits very well here.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--mean-and-median) · [M2](./02-solved-numericals.md#m2--median-of-classes) · [P2](./03-practice.md#p2--median-even-number) · [P4](./03-practice.md#p4--mode) · [P9](./03-practice.md#p9--relation) · [P18](./03-practice.md#p18--mode-of-classes) · [P19](./03-practice.md#p19--median-class)

---

<a id="l3"></a>
## 3. How far away on average?

![3. How far away on average?](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two bowlers, both mean speed $130$. One always bowls $129$ to $131$, the other $100$ to $160$. The mean hides it. We need a number for **scattered** or **close together**.


**🤔 Think**

1. Simplest: range = greatest − least. It looks at two values only.
2. Differences to the mean add to $0$. So take their **size**: mean deviation $\frac{\sum f|x-a|}N$.
3. $a$ may be the mean or the median. Read the question.
4. $\sum|x-a|$ is **least** when $a$ is the median. $\sum(x-a)^2$ is least when $a$ is the mean.

**⭐ Result**

$$\boxed{\text{MD}(a)=\frac{\sum f_i|x_i-a|}N}$$

**🔍 Test it**

$4,6,8$: about $6$: $\frac{2+0+2}3=\frac43$. Correct.

**⚠️ A common wrong idea**

Leaving out the bars: then you always get $0$ about the mean.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Houses stand at $1,2,9$ on a road. Where should a shop be, so that the sum of all ways is least?

*Answer:* At the median $2$: $1+0+7=8$. At the mean $4$: $3+2+5=10$.

**Step 1 (easy).** Mean deviation of $6,7,10,12,13,4,8,12$ about the mean?

*Answer:* Mean $9$. $3+2+1+3+4+5+1+3=22$: $\frac{22}8=\mathbf{2.75}$.

**Step 2 (medium).** Values $2,5,6,8$ with frequencies $2,3,3,2$. Mean deviation about the median?

*Answer:* $N=10$: fifth value $5$, sixth value $6$: median $5.5$. $2\cdot3.5+3\cdot0.5+3\cdot0.5+2\cdot2.5=15$: $\mathbf{1.5}$.

**Step 3 (hard).** Find the mean deviation of $a,a+d,\ldots,a+2nd$ about the mean.

*Answer:* $2n+1$ values, mean $a+nd$. $\frac{2(d+2d+\dots+nd)}{2n+1}=\mathbf{\frac{n(n+1)d}{2n+1}}$ ($d\gt0$).

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--mean-deviation) · [M3](./02-solved-numericals.md#m3--mean-deviation-about-the-median) · [P1](./03-practice.md#p1--range) · [P6](./03-practice.md#p6--mean-deviation) · [P33](./03-practice.md#p33--least-sum-of-squares) · [P34](./03-practice.md#p34--least-sum-of-distances)

---

<a id="l4"></a>
## 4. Variance: squares instead of bars

![4. Variance: squares instead of bars](./assets/learn/l4.webp)

🎬 **Moving picture.** The points move apart, the mean stays. The squares on the distances grow quickly: the variance is their mean.

![Moving picture: spread](./assets/anim/spread.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Bars are clumsy to calculate with. So make the differences positive by **squaring**. The mean of the squares is the **variance**. Its root, the standard deviation $\sigma$, is again in metres or rupees.


**🤔 Think**

1. $\sigma^2=\frac{\sum(x-\bar x)^2}N$.
2. Multiply out: $\frac{\sum x^2}N-2\bar x\cdot\bar x+\bar x^2$: the **quick formula**: mean of the squares minus square of the mean.
3. Never negative. $0$ only if all are equal.
4. "Two values unknown, mean and variance given": sum gives $x+y$, the quick formula gives $x^2+y^2$. Then a quadratic.

**⭐ Result**

$$\boxed{\sigma^2=\frac{\sum f_i(x_i-\bar x)^2}N=\frac{\sum f_ix_i^2}N-\bar x^2}$$

**🔍 Test it**

$1,2,3$: $\frac{1+0+1}3=\frac23$. Quick: $\frac{14}3-4=\frac23$. Correct.

**⚠️ A common wrong idea**

Turning it round: square of the mean minus mean of the squares. It would be negative: an alarm sign.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can $\sum x^2=80$ and $\sum x=30$ belong to $10$ values?

*Answer:* No: $8-9=-1$: the variance would be negative.

**Step 1 (easy).** Variance and $\sigma$ of $2,4,4,4,5,5,7,9$?

*Answer:* Mean $5$. $9+1+1+1+0+0+4+16=32$: $\mathbf4$, $\sigma=\mathbf2$.

**Step 2 (medium).** $n=10$, $\sum x=60$, $\sum x^2=1000$. Find $\sigma$.

*Answer:* $100-36=64$: $\mathbf8$.

**Step 3 (hard).** Five values have the mean $6$ and the variance $4.4$. Three of them are $4$, $5$, $8$. Find the other two.

*Answer:* $x+y=30-17=13$. $\sum x^2=5(4.4+36)=202$: $x^2+y^2=202-105=97$.

$xy=\frac{169-97}2=36$: $t^2-13t+36=0$: $\mathbf4$ and $\mathbf9$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--variance) · [B6](./02-solved-numericals.md#b6--short-formula) · [M4](./02-solved-numericals.md#m4--variance-from-a-table) · [M6](./02-solved-numericals.md#m6--two-unknown-values) · [P5](./03-practice.md#p5--small-variance) · [P7](./03-practice.md#p7--from-sums) · [P32](./03-practice.md#p32--unknown-value) · [P36](./03-practice.md#p36--matching-measures)

---

<a id="l5"></a>
## 5. Shift and stretch

![5. Shift and stretch](./assets/learn/l5.webp)

🎬 **Moving picture.** First all values are pushed by 3: the spread stays. Then all are doubled: the spread doubles, too.

![Moving picture: shift](./assets/anim/shift.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Everybody gets $5$ marks as a present: the mean rises by $5$, but the distances between the pupils stay. Everybody's marks are doubled: the distances double, too.


**🤔 Think**

1. $x\to x+b$: mean $+b$, spread unchanged.
2. $x\to ax$: mean $\cdot a$, $\sigma\cdot|a|$, variance $\cdot a^2$.
3. So make ugly data nice: subtract $A$, divide by $h$, calculate, go back.
4. $1,2,\ldots,n$: variance $\frac{n^2-1}{12}$. Every AP is this row shifted and stretched: $\frac{n^2-1}{12}d^2$.
5. Compare **different** kinds of data (elephants and mice): $\sigma$ in per cent of the mean: CV $=\frac\sigma{\bar x}\cdot100\thinspace\%$.

**⭐ Result**

$$\boxed{y=ax+b:\ \bar y=a\bar x+b,\quad\sigma_y=|a|\sigma_x,\quad\sigma_y^2=a^2\sigma_x^2}$$

**🔍 Test it**

$1,2,3$: $\frac{9-1}{12}=\frac23$. As before. Correct.

**⚠️ A common wrong idea**

Variance of $2x+3$: $2\sigma^2+3$. No: $4\sigma^2$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Temperatures in °C have $\sigma=5$. And in °F ($F=1.8C+32$)?

*Answer:* $9$. The $32$ does not matter.

**Step 1 (easy).** Mean $20$, variance $9$. Every value is multiplied by $3$, then $5$ is subtracted. New mean and variance?

*Answer:* $\mathbf{55}$, $\mathbf{81}$.

**Step 2 (medium).** Variance of $5,8,11,\ldots$ ($10$ terms)?

*Answer:* $\frac{99}{12}\cdot9=\mathbf{74.25}$.

**Step 3 (hard).** $\sum_{i=1}^{10}(x_i-5)=20$ and $\sum_{i=1}^{10}(x_i-5)^2=90$. Find mean and variance of the $x_i$.

*Answer:* $y=x-5$: $\bar y=2$, variance $9-4=5$. $\bar x=\mathbf7$, variance $\mathbf5$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--adding-and-multiplying) · [M7](./02-solved-numericals.md#m7--first-n-numbers) · [M8](./02-solved-numericals.md#m8--which-group-varies-more) · [A2](./02-solved-numericals.md#a2--shifted-sums) · [A3](./02-solved-numericals.md#a3--mean-and-median-of-an-ap) · [P8](./03-practice.md#p8--factor) · [P21](./03-practice.md#p21--odd-numbers) · [P22](./03-practice.md#p22--coefficient-of-variation)

---

<a id="l6"></a>
## 6. Repair and combine

![6. Repair and combine](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

After hours of work you notice: a $6$ was typed as a $9$. All again? No. Keep two sums: $\sum x$ and $\sum x^2$. Take the wrong one out, put the right one in.


**🤔 Think**

1. From $\bar x$ and $\sigma$ back to the sums: $\sum x=N\bar x$, $\sum x^2=N(\sigma^2+\bar x^2)$.
2. Repair both sums (also $N$, if a value is dropped).
3. Then new mean, new variance.
4. Two groups together: add the three numbers $N$, $\sum x$, $\sum x^2$.
5. Short: $\sigma^2=$ mean of the variances + part from the distance of the two means.

**⭐ Result**

$$\boxed{\sum x=N\bar x\qquad\sum x^2=N(\sigma^2+\bar x^2)}$$

$$\boxed{\sigma^2=\frac{n_1\sigma_1^2+n_2\sigma_2^2}{n_1+n_2}+\frac{n_1n_2(\bar x_1-\bar x_2)^2}{(n_1+n_2)^2}}$$

**🔍 Test it**

Two groups with one value each, $0$ and $2$: $0+\frac{1\cdot4}4=1$. Directly: mean $1$, variance $1$. Correct.

**⚠️ A common wrong idea**

Taking the mean of the two $\sigma$. The distance of the groups makes the whole more scattered.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can the variance of the whole be smaller than both single variances?

*Answer:* No. It is at least the weighted mean of them.

**Step 1 (easy).** Mean of $20$ values is $10$. An $8$ was wrongly read as $12$. Find the right mean.

*Answer:* $200-12+8=196$: $\mathbf{9.8}$.

**Step 2 (medium).** And the variance, if $\sigma$ was calculated as $2$?

*Answer:* $\sum x^2=20(4+100)=2080$. $-144+64$: $2000$. $100-96.04=\mathbf{3.96}$.

**Step 3 (hard).** Group A: $n=10$, mean $5$, variance $4$. Group B: $n=10$, mean $9$, variance $6$. Variance of all?

*Answer:* $\frac{40+60}{20}+\frac{100\cdot16}{400}=5+4=\mathbf9$.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5--two-wrong-entries) · [A1](./02-solved-numericals.md#a1--two-groups-together) · [A4](./02-solved-numericals.md#a4--statements-about-spread) · [A5](./02-solved-numericals.md#a5--leaving-out-a-value) · [P20](./03-practice.md#p20--corrected-mean) · [P31](./03-practice.md#p31--both-groups) · [P45](./03-practice.md#p45--measuring-a-star)

---

<a id="l7"></a>
## 7. What is a chance?

![7. What is a chance?](./assets/learn/l7.webp)

🎬 **Moving picture.** A die is thrown again and again. The part of sixes jumps wildly at first, then calms down near 1/6.

![Moving picture: coin](./assets/anim/coin.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Throw a die: nobody knows the next number. But throw it $6000$ times: about $1000$ sixes, surely. In the single case blind, in the long run reliable: that is **probability**.


**🤔 Think**

1. Write **all** outcomes that are equally likely: the sample space $S$.
2. Event = those you like. $P=\frac{\text{liked}}{\text{all}}$.
3. Two dice: $36$ pairs, not $11$ sums. The sums are **not** equally likely: $7$ has six pairs, $2$ only one.
4. $0\le P\le1$. All outcomes together: $1$.
5. **Odds** $3:2$ in favour: $P=\frac35$.

**⭐ Result**

$$\boxed{P(A)=\frac{n(A)}{n(S)}\quad\text{(equally likely outcomes)}}$$

**🔍 Test it**

One die: $\frac16$ six times: $1$. Correct.

**⚠️ A common wrong idea**

Two coins: "$0$, $1$ or $2$ heads, so each $\frac13$." No: HT and TH are two outcomes: $\frac14,\frac12,\frac14$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** After five heads in a row: is tails more likely now?

*Answer:* No. The coin has no memory.

**Step 1 (easy).** Two dice: probability of the sum $9$? Of a sum of at least $10$?

*Answer:* $4$ pairs: $\mathbf{\frac19}$. $3+2+1=6$: $\mathbf{\frac16}$.

**Step 2 (medium).** One card of $52$: probability of a king or a heart?

*Answer:* $4+13-1=16$: $\mathbf{\frac4{13}}$.

**Step 3 (hard).** A number from $1$ to $200$: probability that it is divisible by $6$ or $8$?

*Answer:* $33+25-8$ (by $24$) $=50$: $\mathbf{\frac14}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--sample-space) · [B9](./02-solved-numericals.md#b9--one-die) · [B10](./02-solved-numericals.md#b10--two-dice) · [B11](./02-solved-numericals.md#b11--cards) · [M11](./02-solved-numericals.md#m11--numbers) · [M12](./02-solved-numericals.md#m12--odds) · [P10](./03-practice.md#p10--three-coins) · [P12](./03-practice.md#p12--face-card) · [P14](./03-practice.md#p14--leap-year) · [P15](./03-practice.md#p15--two-dice-doubles) · [P30](./03-practice.md#p30--square-number)

---

<a id="l8"></a>
## 8. Or: do not count twice

![8. Or: do not count twice](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The Venn picture again. The whole rectangle has the weight $1$. $P(A)$ is the weight of the circle. The overlap was counted twice: take it off once.


**🤔 Think**

1. $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
2. **Exclusive** (never both): the last part is $0$.
3. "Exactly one": $P(A)+P(B)-2P(A\cap B)$. "Only A": $P(A)-P(A\cap B)$. "None": $1-P(A\cup B)$.
4. Limits: the overlap is at least $P(A)+P(B)-1$, at most the smaller one.
5. Three events: singles − pairs + middle.

**⭐ Result**

$$\boxed{P(A\cup B)=P(A)+P(B)-P(A\cap B)\qquad P(A')=1-P(A)}$$

**🔍 Test it**

$B=A$: $P+P-P=P$. Correct.

**⚠️ A common wrong idea**

"Exclusive" and "independent" are the same? The opposite: if A excludes B, then A tells you very much about B.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $P(A)=0.7$, $P(B)=0.6$. Can they be exclusive?

*Answer:* No: together $1.3\gt1$. The overlap is at least $0.3$.

**Step 1 (easy).** $P(A)=0.5$, $P(B)=0.4$, $P(A\cap B)=0.2$. Find $P(A\cup B)$ and P(none).

*Answer:* $\mathbf{0.7}$, $\mathbf{0.3}$.

**Step 2 (medium).** The same: P(exactly one) and P(only A).

*Answer:* $0.9-0.4=\mathbf{0.5}$. $\mathbf{0.3}$.

**Step 3 (hard).** P(exactly one of A, B) = P(exactly one of B, C) = P(exactly one of C, A) $=\frac14$, P(all three) $=\frac1{16}$. Find P(at least one).

*Answer:* Add the three: $2\left(\sum P(A)-\sum P(A\cap B)\right)=\frac34$: bracket $\frac38$.

$\frac38+\frac1{16}=\mathbf{\frac7{16}}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--addition-rule) · [M13](./02-solved-numericals.md#m13--three-events) · [P13](./03-practice.md#p13--exclusive) · [P25](./03-practice.md#p25--between-limits) · [P35](./03-practice.md#p35--which-are-true) · [P42](./03-practice.md#p42--exactly-one-event)

---

<a id="l9"></a>
## 9. At least one: ask for the opposite

![9. At least one: ask for the opposite](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"At least one six in four throws": one, or two, or three, or four: tedious. The opposite is short: **no** six. $\left(\frac56\right)^4=0.48$. So $0.52$.


**🤔 Think**

1. P(at least one) $=1-$ P(none).
2. "None" is an **and**: the first not and the second not … : multiply.
3. How many tries for $90\thinspace\%$? $1-q^n\ge0.9$: $q^n\le0.1$: try or take logarithms.
4. The same trick: "at least two equal birthdays" $=1-$ all different.

**⭐ Result**

$$\boxed{P(\text{at least one})=1-P(\text{none})=1-(1-p)^n}$$

(Independent tries.)

**🔍 Test it**

$n=1$: $1-(1-p)=p$. Correct.

**⚠️ A common wrong idea**

"Chance $\frac16$ per throw, so in $6$ throws surely." $1-\left(\frac56\right)^6=0.67$ only.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the opposite of "all are red"?

*Answer:* "At least one is not red". Not "none is red".

**Step 1 (easy).** Three coins: probability of at least one head?

*Answer:* $1-\frac18=\mathbf{\frac78}$.

**Step 2 (medium).** A shooter hits with $\frac13$. How many shots for more than $90\thinspace\%$ to hit at least once?

*Answer:* $\left(\frac23\right)^n\lt0.1$: $n=5$: $0.132$; $n=6$: $0.088$: $\mathbf6$.

**Step 3 (hard).** From how many people on is it more likely than not that two have the same birthday ($365$ days)?

*Answer:* $1-\frac{365\cdot364\cdots}{365^n}$: $n=22$: $0.476$; $n=23$: $0.507$: $\mathbf{23}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--complement) · [B15](./02-solved-numericals.md#b15--at-least-one) · [A9](./02-solved-numericals.md#a9--birthday) · [P11](./03-practice.md#p11--not-a-six) · [P29](./03-practice.md#p29--three-independent) · [P40](./03-practice.md#p40--hit-at-least-once)

---

<a id="l10"></a>
## 10. Probability by counting

![10. Probability by counting](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three balls at once from a bag with $5$ red and $4$ blue. How likely are two red ones? Above: the ways you like. Below: all ways. Both with $\binom nr$. Everything from chapter 4 comes back.


**🤔 Think**

1. All ways: $\binom93$. Liked: $\binom52\binom41$. Divide.
2. Above and below in the **same** language: both with order, or both without.
3. One after the other **without** putting back: $\frac59\cdot\frac48$: the second fraction has changed. **With** putting back: the same again.
4. Both ways give the same answer: draw "at once" = "one by one without putting back".
5. Conditions like "AP", "sum divisible by $3$": sort the numbers by remainder.

**⭐ Result**

$$\boxed{P=\frac{\binom Ra\binom Bb}{\binom{R+B}{a+b}}\qquad\text{no putting back: the fractions change}}$$

**🔍 Test it**

Two aces: $\frac{\binom42}{\binom{52}2}=\frac6{1326}=\frac1{221}$. One by one: $\frac4{52}\cdot\frac3{51}=\frac1{221}$. Correct.

**⚠️ A common wrong idea**

One red and one blue, one by one: $\frac59\cdot\frac48$ is only "first red, then blue". The other order must be added: twice.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is the second drawn card less likely to be an ace than the first?

*Answer:* No: also $\frac4{52}$. As long as you know nothing about the first one, all places are equal.

**Step 1 (easy).** $5$ red, $4$ blue, three at once: exactly two red?

*Answer:* $\frac{10\cdot4}{84}=\mathbf{\frac{10}{21}}$.

**Step 2 (medium).** The letters of BANANA are mixed. How likely are the three A side by side?

*Answer:* All $60$. AAA as one parcel with B, N, N: $\frac{4!}{2!}=12$: $\mathbf{\frac15}$.

**Step 3 (hard).** Three different numbers from $1$ to $11$: how likely do they form an AP?

*Answer:* The outer two are both odd or both even: $\binom62+\binom52=25$. $\frac{25}{165}=\mathbf{\frac5{33}}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--balls) · [M9](./02-solved-numericals.md#m9--letters) · [M10](./02-solved-numericals.md#m10--committee) · [M14](./02-solved-numericals.md#m14--both-draw) · [A6](./02-solved-numericals.md#a6--dice-with-a-condition) · [A8](./02-solved-numericals.md#a8--letters-in-envelopes) · [A13](./02-solved-numericals.md#a13--quadratic-with-dice) · [A14](./02-solved-numericals.md#a14--three-corners) · [P23](./03-practice.md#p23--two-aces) · [P24](./03-practice.md#p24--different-colours) · [P26](./03-practice.md#p26--number-from-digits) · [P27](./03-practice.md#p27--in-a-row) · [P37](./03-practice.md#p37--sum-of-three-dice) · [P38](./03-practice.md#p38--chosen-numbers) · [P39](./03-practice.md#p39--arithmetic-progression) · [P43](./03-practice.md#p43--red-and-black)

---

<a id="l11"></a>
## 11. Independent, and again and again

![11. Independent, and again and again](./assets/learn/l11.webp)

🎬 **Moving picture.** Balls fall over pegs: left or right, each time half. At the bottom the binomial numbers build a hill.

![Moving picture: galton](./assets/anim/galton.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A coin and a die: the coin does not know what the die shows. Then chances simply multiply. Repeat the same trial $n$ times, and count the successes: again Pascal's numbers appear.


**🤔 Think**

1. **Independent:** $P(A\cap B)=P(A)\cdot P(B)$. This is the definition: calculate and compare.
2. Then also $A$ and $B'$ are independent.
3. $n$ tries, success $p$, failure $q=1-p$. A certain order with $k$ successes: $p^kq^{n-k}$.
4. How many such orders? $\binom nk$.
5. All together: $(p+q)^n=1$: the binomial theorem.

**⭐ Result**

$$\boxed{P(k\text{ of }n)=\binom nkp^k(1-p)^{n-k}}$$

**🔍 Test it**

Two coins, one head: $2\cdot\frac12\cdot\frac12=\frac12$. Correct.

**⚠️ A common wrong idea**

Forgetting $\binom nk$: "$2$ sixes in $4$ throws: $\left(\frac16\right)^2\left(\frac56\right)^2$". This is only **one** order, for example the first two.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $P(A)=\frac12$, $P(B)=\frac13$, $P(A\cup B)=\frac23$. Independent?

*Answer:* Overlap $\frac56-\frac23=\frac16=\frac12\cdot\frac13$: yes.

**Step 1 (easy).** Two archers hit with $\frac34$ and $\frac23$. Both hit? Exactly one?

*Answer:* $\mathbf{\frac12}$. $\frac34\cdot\frac13+\frac14\cdot\frac23=\mathbf{\frac5{12}}$.

**Step 2 (medium).** Four throws of a die: exactly two sixes?

*Answer:* $6\cdot\frac1{36}\cdot\frac{25}{36}=\mathbf{\frac{25}{216}}$.

**Step 3 (hard).** A fair coin is thrown $6$ times. At least $4$ heads?

*Answer:* $\frac{15+6+1}{64}=\mathbf{\frac{11}{32}}$.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15--independent-shots) · [A11](./02-solved-numericals.md#a11--exactly-k-times) · [P28](./03-practice.md#p28--independent)

---

<a id="l12"></a>
## 12. Games without end, and chance as area

![12. Games without end, and chance as area](./assets/learn/l12.webp)

🎬 **Moving picture.** Points rain on a square at random. The part inside the circle comes near to π/4.

![Moving picture: rain](./assets/anim/rain.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A and B throw a coin in turn. The first head wins. A begins. In principle this can go on for ever. But the chances form a geometric series, and that has a sum.


**🤔 Think**

1. A wins in round $1$, $3$, $5$, …: $p+q^2p+q^4p+\ldots=\frac p{1-q^2}$.
2. Shorter: after two misses everything is as at the start: $x=p+q^2x$.
3. Craps type: only the deciding cells count: $\frac{P(\text{win now})}{P(\text{win now})+P(\text{lose now})}$.
4. **Infinitely many** points equally likely: chance = area liked / whole area (or length).
5. Two people meet: draw the square of the two arrival times.

**⭐ Result**

$$\boxed{P(\text{first player})=\frac p{1-q^2}\qquad P=\frac{\text{area liked}}{\text{whole area}}}$$

**🔍 Test it**

Coin: $\frac{1/2}{1-1/4}=\frac23$. B: $\frac13$, half of it: B is in A's place after one miss. Correct.

**⚠️ A common wrong idea**

"Fair coin, so both have $\frac12$." The beginner has an advantage.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the probability to hit exactly the centre of a target?

*Answer:* $0$: a point has no area. Still it is not impossible.

**Step 1 (easy).** A dart hits a square of side $2$ at random. How likely is it inside the circle that just fits in?

*Answer:* $\frac{\pi}{4}=\mathbf{0.785}$.

**Step 2 (medium).** A and B throw a die in turn; the first six wins. A begins. Find P(A).

*Answer:* $\frac{1/6}{1-25/36}=\mathbf{\frac6{11}}$.

**Step 3 (hard).** Two friends come at random between $5$ and $6$ o'clock. Each waits $20$ minutes. How likely do they meet?

*Answer:* Square $60\times60$, liked $|x-y|\le20$. Not liked: two triangles, together $40^2$.

$1-\frac{1600}{3600}=\mathbf{\frac59}$.

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--matching-probabilities) · [A10](./02-solved-numericals.md#a10--until-the-first-success) · [A12](./02-solved-numericals.md#a12--geometric-probability) · [A15](./02-solved-numericals.md#a15--best-use-of-three-tries) · [P41](./03-practice.md#p41--point-in-a-square) · [P44](./03-practice.md#p44--dice-game)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
