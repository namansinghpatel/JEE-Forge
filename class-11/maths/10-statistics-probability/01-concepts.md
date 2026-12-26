# Statistics and Probability — Concepts

> **Class 11 · Maths · Chapter 10** — mean, median, mode, mean deviation, variance; sample space, addition rule, counting, independent events
> **Prerequisites:** sums ($\sum$), sets and Venn diagrams (Chapter 1), counting (Chapter 4)
> **JEE weightage:** Very high: nearly every JEE Main paper has one question on variance and one on probability.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Mean](#1-mean)
2. [Median and mode](#2-median-and-mode)
3. [Measures of spread](#3-measures-of-spread)
4. [Variance: the quick formula](#4-variance-the-quick-formula)
5. [What happens if all values change](#5-what-happens-if-all-values-c)
6. [Sample space and events](#6-sample-space-and-events)
7. [Probability](#7-probability)
8. [Addition rule](#8-addition-rule)
9. [At least one](#9-at-least-one)
10. [Probability with counting](#10-probability-with-counting)

**Advanced (JEE Main & Advanced depth):**

11. [Combined and corrected data](#11-combined-and-corrected-data)
12. [Data in a pattern](#12-data-in-a-pattern)
13. [Independent events and repeated trials](#13-independent-events-and-repea)
14. [Geometric probability and endless games](#14-geometric-probability-and-en)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Statistics and Probability concept map](./assets/cards/c0.webp)

---

<a id="1-mean"></a>
## 1. Mean

![1. Mean](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\bar x=\frac{\sum x_i}n\qquad\text{with frequencies: }\bar x=\frac{\sum f_ix_i}{\sum f_i}}$$

**Classes:** take the middle of each class as $x_i$.

**Easier numbers:** $u=\dfrac{x-A}h$, then $\bar x=A+h\bar u$. ($A$ a middle value, $h$ the class width.)

- $\sum(x_i-\bar x)=0$: the mean is the balance point.
- $\sum x_i=n\bar x$: use this whenever a value is added, removed or corrected.

> [!WARNING]
> Mean of two groups together: not the mean of the means, but $\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$.

</details>

---

<a id="2-median-and-mode"></a>
## 2. Median and mode

![2. Median and mode](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Median:** the middle value of the **ordered** data. For even $n$: the mean of the two middle ones.

**Mode:** the most frequent value.

For classes ($c$ = cumulative frequency **before** the class, $h$ = width, $L$ = lower limit):
$$\boxed{\text{Median}=L+\frac{\frac N2-c}f\thinspace h\qquad\text{Mode}=L+\frac{f_1-f_0}{2f_1-f_0-f_2}\thinspace h}$$

Rule of thumb for slightly skewed data: mode $\approx3$ median $-2$ mean.

> [!TIP]
> One extreme value moves the mean a lot, the median hardly at all.

</details>

---

<a id="3-measures-of-spread"></a>
## 3. Measures of spread

![3. Measures of spread](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Measure | Formula |
|---|---|
| range | greatest $-$ least |
| mean deviation about $a$ | $\dfrac{\sum f_i\lvert x_i-a\rvert}N$ |
| variance | $\sigma^2=\dfrac{\sum f_i(x_i-\bar x)^2}N$ |
| standard deviation | $\sigma=\sqrt{\text{variance}}$ |

- $\sum|x_i-a|$ is least for $a$ = **median**.
- $\sum(x_i-a)^2$ is least for $a$ = **mean**.

> [!WARNING]
> $\sigma$ has the unit of the data, $\sigma^2$ its square.

</details>

---

<a id="4-variance-the-quick-formula"></a>
## 4. Variance: the quick formula

![4. Variance: the quick formula](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sigma^2=\frac{\sum x_i^2}n-\bar x^2}$$

"Mean of the squares minus square of the mean."

**Why?** $\sum(x-\bar x)^2=\sum x^2-2\bar x\sum x+n\bar x^2=\sum x^2-n\bar x^2$.

**From the back:** $\sum x^2=n(\sigma^2+\bar x^2)$. This is the key to corrected and combined data.

> [!TIP]
> The result can never be negative. If it is, look for a mistake.

</details>

---

<a id="5-what-happens-if-all-values-c"></a>
## 5. What happens if all values change

![5. What happens if all values change](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| New values | Mean | $\sigma$ | $\sigma^2$ |
|---|---|---|---|
| $x+b$ | $\bar x+b$ | the same | the same |
| $ax$ | $a\bar x$ | $\lvert a\rvert\sigma$ | $a^2\sigma^2$ |
| $ax+b$ | $a\bar x+b$ | $\lvert a\rvert\sigma$ | $a^2\sigma^2$ |

A shift moves the whole picture. Only stretching changes the spread.

**Use:** the variance of $1001,1003,1005$ is the variance of $1,3,5$.

**Comparing groups:** coefficient of variation
$$\text{CV}=\frac\sigma{\bar x}\cdot100\thinspace \%$$

Smaller CV means more even.

</details>

---

<a id="6-sample-space-and-events"></a>
## 6. Sample space and events

![6. Sample space and events](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **random experiment** has several possible results. All results together: the **sample space** $S$. An **event** is a subset of $S$.

| Words | Sets |
|---|---|
| $A$ or $B$ (or both) | $A\cup B$ |
| $A$ and $B$ | $A\cap B$ |
| not $A$ | $A'$ |
| only $A$ | $A\cap B'$ |
| cannot happen together (**exclusive**) | $A\cap B=\varnothing$ |
| at least one must happen (**exhaustive**) | $A\cup B=S$ |

Sizes: $n$ coins $2^n$, $n$ dice $6^n$, two cards together $\binom{52}2$.

> [!WARNING]
> Two dice: $(2,5)$ and $(5,2)$ are **two** results, also if the dice look the same.

</details>

---

<a id="7-probability"></a>
## 7. Probability

![7. Probability](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If all results are **equally likely**:
$$\boxed{P(A)=\frac{n(A)}{n(S)}}$$

- $0\le P(A)\le1$, $P(S)=1$, $P(\varnothing)=0$
- **Odds** in favour $a:b$: $P=\dfrac a{a+b}$

Sum of two dice: $7$ is the most frequent ($6$ of $36$ cells).

> [!WARNING]
> "It happens or it does not, so $\frac12$" is wrong. The results must be equally likely.

</details>

---

<a id="8-addition-rule"></a>
## 8. Addition rule

![8. Addition rule](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(A\cup B)=P(A)+P(B)-P(A\cap B)}$$

- exclusive events: $P(A\cup B)=P(A)+P(B)$
- three events: singles $-$ pairs $+$ triple
- exactly one of two: $P(A)+P(B)-2P(A\cap B)$
- neither: $1-P(A\cup B)$

**Example:** king or heart: $\dfrac4{52}+\dfrac{13}{52}-\dfrac1{52}=\dfrac4{13}$.

> [!TIP]
> Limits: $P(A\cap B)\le$ the smaller one, and $\ge P(A)+P(B)-1$.

</details>

---

<a id="9-at-least-one"></a>
## 9. At least one

![9. At least one](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(\text{at least one})=1-P(\text{none})}$$

- three coins, at least one head: $1-\dfrac18$
- two dice, at least one six: $1-\dfrac{25}{36}=\dfrac{11}{36}$
- five people, at least two with the same number: $1-P(\text{all different})$

> [!IMPORTANT]
> The words "at least one" and "at least two the same" nearly always mean: calculate the opposite.

</details>

---

<a id="10-probability-with-counting"></a>
## 10. Probability with counting

![10. Probability with counting](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Good cases over all cases, **both counted in the same way** (both with order or both without).

| Question | Solution |
|---|---|
| $2$ red from $4$ red, $6$ blue | $\dfrac{\binom42}{\binom{10}2}$ |
| A and B neighbours, $n$ in a row | $\dfrac{2(n-1)!}{n!}=\dfrac2n$ |
| nobody gets the right letter | $\dfrac{D_n}{n!}$ |
| a word with vowels together | parcel over $n!$ |

> [!WARNING]
> With order above and without order below gives nonsense. Decide first.

</details>

---

<a id="11-combined-and-corrected-data"></a>
## 11. Combined and corrected data

![11. Combined and corrected data](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Never average variances. Go back to the sums:

1. $\sum x=n\bar x$ and $\sum x^2=n(\sigma^2+\bar x^2)$
2. Add the groups, or take the wrong value out and the right one in.
3. New $n$, new $\bar x$, new $\sigma^2$.

Two groups in one formula:
$$\sigma^2=\frac{n_1\sigma_1^2+n_2\sigma_2^2}{n_1+n_2}+\frac{n_1n_2}{(n_1+n_2)^2}(\bar x_1-\bar x_2)^2$$

> [!TIP]
> Two unknown values: $x+y$ from the mean, $x^2+y^2$ from the variance, then $2xy=(x+y)^2-(x^2+y^2)$.

</details>

---

<a id="12-data-in-a-pattern"></a>
## 12. Data in a pattern

![12. Data in a pattern](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Data | Mean | Variance |
|---|---|---|
| $1,2,\dots,n$ | $\dfrac{n+1}2$ | $\dfrac{n^2-1}{12}$ |
| first $n$ odd (or even) numbers | $n$ (or $n+1$) | $\dfrac{n^2-1}3$ |
| AP with $n$ terms, difference $d$ | middle | $\dfrac{d^2(n^2-1)}{12}$ |

Mean deviation of an AP with $n=2k+1$ terms: $\dfrac{k(k+1)}{2k+1}|d|$.

> [!TIP]
> $\sum(x-5)$ and $\sum(x-5)^2$ given: put $y=x-5$. The variance of $y$ is the variance of $x$.

</details>

---

<a id="13-independent-events-and-repea"></a>
## 13. Independent events and repeated trials

![13. Independent events and repeated trials](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$A$ and $B$ are **independent** if one does not influence the other:
$$\boxed{P(A\cap B)=P(A)\cdot P(B)}$$

**Tree:** multiply along a path, add the paths. Without putting back the numbers on the second branch change.

**$n$ equal trials,** success $p$, failure $q=1-p$:
$$\boxed{P(\text{exactly }k)=\binom nkp^kq^{n-k}}$$

> [!WARNING]
> **Exclusive is not independent.** If $A$ and $B$ exclude each other and $A$ happens, $B$ cannot: a very strong influence.

</details>

---

<a id="14-geometric-probability-and-en"></a>
## 14. Geometric probability and endless games

![14. Geometric probability and endless games](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Length, area, volume** instead of counting:
$$P=\frac{\text{good area}}{\text{whole area}}$$

Meeting problem: two times $x,y$ in a square, condition $|x-y|\le20$.

**Endless games:** write the probability with itself. A and B throw in turn, A starts, success $p$:
$$P(A)=p+q^2P(A)\quad\Rightarrow\quad P(A)=\frac p{1-q^2}=\frac1{1+q}$$

With a die: $\dfrac1{1+\frac56}=\dfrac6{11}$.

> [!TIP]
> "Which comes first, $5$ or $7$?" Forget all other results: $\dfrac{P(5)}{P(5)+P(7)}$.

</details>

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Mean | [B1](./02-solved-numericals.md#b1--mean-and-median), [B3](./02-solved-numericals.md#b3--mean-from-a-table), [P3](./03-practice.md#p3--new-mean) | [M1](./02-solved-numericals.md#m1--grouped-mean), [P16](./03-practice.md#p16--weighted-mean) | [P17](./03-practice.md#p17--missing-frequency) |
| Median and mode | [P2](./03-practice.md#p2--median-even-number), [P4](./03-practice.md#p4--mode) | [M2](./02-solved-numericals.md#m2--median-of-classes), [P18](./03-practice.md#p18--mode-of-classes), [P19](./03-practice.md#p19--median-class) | [P34](./03-practice.md#p34--least-sum-of-distances) |
| Mean deviation | [B4](./02-solved-numericals.md#b4--mean-deviation), [P6](./03-practice.md#p6--mean-deviation) | [M3](./02-solved-numericals.md#m3--mean-deviation-about-the-median) | [A3](./02-solved-numericals.md#a3--mean-and-median-of-an-ap) |
| Variance | [B5](./02-solved-numericals.md#b5--variance), [B6](./02-solved-numericals.md#b6--short-formula) | [M4](./02-solved-numericals.md#m4--variance-from-a-table), [M7](./02-solved-numericals.md#m7--first-n-numbers) | [A2](./02-solved-numericals.md#a2--shifted-sums), [P32](./03-practice.md#p32--unknown-value) |
| Change of all values | [B7](./02-solved-numericals.md#b7--adding-and-multiplying), [P8](./03-practice.md#p8--factor) | [M8](./02-solved-numericals.md#m8--which-group-varies-more), [P21](./03-practice.md#p21--odd-numbers) | [A4](./02-solved-numericals.md#a4--statements-about-spread) |
| Corrected, combined | [P20](./03-practice.md#p20--corrected-mean) | [M5](./02-solved-numericals.md#m5--two-wrong-entries), [M6](./02-solved-numericals.md#m6--two-unknown-values) | [A1](./02-solved-numericals.md#a1--two-groups-together), [A5](./02-solved-numericals.md#a5--leaving-out-a-value), [P31](./03-practice.md#p31--both-groups) |
| Events, simple probability | [B8](./02-solved-numericals.md#b8--sample-space), [B9](./02-solved-numericals.md#b9--one-die), [B10](./02-solved-numericals.md#b10--two-dice) | [M11](./02-solved-numericals.md#m11--numbers), [M12](./02-solved-numericals.md#m12--odds) | [A6](./02-solved-numericals.md#a6--dice-with-a-condition), [A7](./02-solved-numericals.md#a7--matching-probabilities) |
| Addition rule | [B11](./02-solved-numericals.md#b11--cards), [B13](./02-solved-numericals.md#b13--addition-rule) | [M13](./02-solved-numericals.md#m13--three-events), [P25](./03-practice.md#p25--between-limits) | [P42](./03-practice.md#p42--exactly-one-event) |
| At least one | [B15](./02-solved-numericals.md#b15--at-least-one) | [P29](./03-practice.md#p29--three-independent) | [A9](./02-solved-numericals.md#a9--birthday), [A15](./02-solved-numericals.md#a15--best-use-of-three-tries) |
| With counting | [B14](./02-solved-numericals.md#b14--balls), [P24](./03-practice.md#p24--different-colours) | [M9](./02-solved-numericals.md#m9--letters), [M10](./02-solved-numericals.md#m10--committee), [P27](./03-practice.md#p27--in-a-row) | [A8](./02-solved-numericals.md#a8--letters-in-envelopes), [A14](./02-solved-numericals.md#a14--three-corners), [P39](./03-practice.md#p39--arithmetic-progression) |
| Independent, trials | [P23](./03-practice.md#p23--two-aces) | [M14](./02-solved-numericals.md#m14--both-draw), [M15](./02-solved-numericals.md#m15--independent-shots), [P28](./03-practice.md#p28--independent) | [A10](./02-solved-numericals.md#a10--until-the-first-success), [A11](./02-solved-numericals.md#a11--exactly-k-times) |
| Area, games | [P41](./03-practice.md#p41--point-in-a-square) | [P44](./03-practice.md#p44--dice-game) | [A12](./02-solved-numericals.md#a12--geometric-probability), [A13](./02-solved-numericals.md#a13--quadratic-with-dice) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> Mean $=\frac{\sum x}n$, variance = mean of the squares minus square of the mean. A shift does not change the spread, a factor $a$ gives $a^2$. For corrected or combined data go back to $\sum x$ and $\sum x^2$. Probability = good cases over all equally likely cases. $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. At least one: $1$ minus none.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
