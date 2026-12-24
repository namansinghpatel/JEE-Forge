# Statistics and Probability — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Mean, median, mode: which one?](#1-mean-median-mode-which-one)
2. [Why squares and not simple distances?](#2-why-squares-and-not-simple-d)
3. [Shift first, then calculate](#3-shift-first-then-calculate)
4. [Adding or removing one value](#4-adding-or-removing-one-value)
5. [With order or without order](#5-with-order-or-without-order)
6. [Famous surprises](#6-famous-surprises)
7. [A first look at conditional probability](#7-a-first-look-at-conditional)
8. [The meeting problem with a picture](#8-the-meeting-problem-with-a-p)
9. [How astronomers use statistics](#9-how-astronomers-use-statisti)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-mean-median-mode-which-one"></a>
## 1. Mean, median, mode: which one?

![1. Mean, median, mode: which one?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Situation | Best |
|---|---|
| marks, heights, no wild values | mean |
| incomes, house prices (a few huge ones) | median |
| shoe sizes in a shop | mode |

**Example:** incomes $20,22,25,28,30$ and one $500$ (thousand). Mean about $104$, median $26.5$. The mean describes nobody.

> [!NOTE]
> Skewed to the right (a long tail of large values): usually mode $<$ median $<$ mean.

</details>

---

<a id="2-why-squares-and-not-simple-d"></a>
## 2. Why squares and not simple distances?

![2. Why squares and not simple distances?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Mean deviation is easy to understand. But $|x|$ is bad for calculating: it has a corner.

Squares are smooth, and variances **add**: for independent quantities $\sigma^2_{x+y}=\sigma_x^2+\sigma_y^2$. That is why physics combines independent errors with $\sqrt{\Delta_1^2+\Delta_2^2}$.

Large deviations count more in the variance: a distance of $4$ counts like $16$ distances of $1$.

> [!TIP]
> Always: mean deviation about the mean $\le\sigma$. A quick check of your result.

</details>

---

<a id="3-shift-first-then-calculate"></a>
## 3. Shift first, then calculate

![3. Shift first, then calculate](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Variance of $4,8,11,17,20,24,32$ with frequencies $3,5,9,5,4,3,1$:

Mean $14$. Deviations $-10,-6,-3,3,6,10,18$.
$$\sigma^2=\frac{3\cdot100+5\cdot36+9\cdot9+5\cdot9+4\cdot36+3\cdot100+1\cdot324}{30}=\frac{1374}{30}=45.8$$

With an ugly mean use $u=x-A$ and $\sigma^2=\overline{u^2}-\bar u^2$.

> [!WARNING]
> With $u=\dfrac{x-A}h$ multiply at the end by $h^2$ (variance) or $h$ (standard deviation).

</details>

---

<a id="4-adding-or-removing-one-value"></a>
## 4. Adding or removing one value

![4. Adding or removing one value](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n$ values with mean $\bar x$ and variance $\sigma^2$.

- A new value **equal** to the mean: mean stays, variance falls to $\dfrac n{n+1}\sigma^2$.
- A new value far away: both change. Use the sums.

**Two values** that lie symmetrically around the mean at distance $\sigma$ change neither mean nor variance.

> [!TIP]
> Before you calculate, guess the direction: does the change bring the data together or apart?

</details>

---

<a id="5-with-order-or-without-order"></a>
## 5. With order or without order

![5. With order or without order](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two balls from $4$ red, $6$ blue, "both red":

- without order: $\dfrac{\binom42}{\binom{10}2}=\dfrac6{45}$
- with order: $\dfrac{4\cdot3}{10\cdot9}=\dfrac{12}{90}$
- as a path: $\dfrac4{10}\cdot\dfrac39$

All three give $\dfrac2{15}$. "Together" and "one after the other without putting back" are the same.

> [!IMPORTANT]
> For "one red, one blue" the path way needs **two** paths: $2\cdot\dfrac4{10}\cdot\dfrac69=\dfrac8{15}$.

</details>

---

<a id="6-famous-surprises"></a>
## 6. Famous surprises

![6. Famous surprises](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Birthday:** in a group of $23$ people the probability of two equal birthdays is more than $\dfrac12$. There are $\binom{23}2=253$ pairs!

**Three doors:** behind one of three doors is a car. You choose, the quizmaster (who knows) opens another door without the car. Changing your choice wins with $\dfrac23$: your first choice was wrong in two of three cases.

**The coin has no memory:** after five heads the next toss is still $\dfrac12$.

> [!NOTE]
> Our feeling for chance is bad. That is a reason to calculate.

</details>

---

<a id="7-a-first-look-at-conditional"></a>
## 7. A first look at conditional probability

![7. A first look at conditional probability](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If you already know that $B$ has happened, only $B$ is your new sample space:
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$

**Example:** one die, $B$ = greater than $3$, $A$ = even: in $\lbrace 4,5,6\rbrace$ two are even: $\dfrac23$.

Independent means $P(A\mid B)=P(A)$. The full chapter with Bayes' theorem comes in Class 12.

> [!WARNING]
> $P(A\mid B)$ and $P(B\mid A)$ are different things.

</details>

---

<a id="8-the-meeting-problem-with-a-p"></a>
## 8. The meeting problem with a picture

![8. The meeting problem with a picture](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two friends come at random times $x,y$ in one hour and wait $w$ (part of the hour) each. They meet if $|x-y|\le w$.

The bad region is two right triangles with the legs $1-w$, together a square $(1-w)^2$:
$$P=1-(1-w)^2$$

$w=\dfrac13$: $1-\dfrac49=\dfrac59$.

> [!TIP]
> Two random quantities → draw a square. The condition becomes a region.

</details>

---

<a id="9-how-astronomers-use-statisti"></a>
## 9. How astronomers use statistics

![9. How astronomers use statistics](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Better by repeating.** One measurement of a star's brightness has the error $\sigma$. The mean of $n$ independent measurements has only $\dfrac\sigma{\sqrt n}$. Four times as many pictures: half the error. That is why telescopes look at faint galaxies for many hours.

**Is it real?** A small dip in the light of a star may be a planet or just chance. Astronomers ask how many $\sigma$ the dip is away from the normal scatter. Pure chance (for a bell curve) goes beyond $3\sigma$ in about $0.3\thinspace \%$ of the cases, beyond $5\sigma$ in less than one in a million.

**Chance of a transit.** We see a planet cross its star only if its orbit is seen nearly edge-on. The probability is about $\dfrac{\text{radius of the star}}{\text{radius of the orbit}}$. For a planet like the Earth around a star like the Sun: about $0.5\thinspace \%$. So the Kepler telescope watched more than $150\thinspace 000$ stars at the same time.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Order the data before taking the median.
- [ ] $c$ is the cumulative frequency **before** the class.
- [ ] Divide by $\sum f$, not by the number of rows.
- [ ] Subtract $\bar x^2$, not $\bar x$.
- [ ] Shift: variance unchanged. Factor $a$: $a^2$.
- [ ] Combined: never average variances.
- [ ] Odds $3:5$ is $\dfrac38$.
- [ ] Subtract the overlap.
- [ ] Exclusive is not independent.
- [ ] Two dice: $36$ cases, not $21$.

</details>

---

