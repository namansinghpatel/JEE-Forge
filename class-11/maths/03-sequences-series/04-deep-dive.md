# Sequences and Series — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [The story of 1 to 100](#1-the-story-of-1-to-100)
2. [Which method for which sum?](#2-which-method-for-which-sum)
3. [Ratio of sums, ratio of terms](#3-ratio-of-sums-ratio-of-terms)
4. [The sum of an AP is a parabola](#4-the-sum-of-an-ap-is-a-parabo)
5. [Shift and subtract, twice](#5-shift-and-subtract-twice)
6. [Telescoping with a hidden factor](#6-telescoping-with-a-hidden-fa)
7. [AM–GM: the three ways to go wrong](#7-am-gm-the-three-ways-to-go-w)
8. [Money, medicine and growth](#8-money-medicine-and-growth)
9. [How astronomers use series](#9-how-astronomers-use-series)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-the-story-of-1-to-100"></a>
## 1. The story of 1 to 100

![1. The story of 1 to 100](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A teacher asked the class to add all numbers from $1$ to $100$. The young Gauss, so the story goes, gave the answer almost at once.

His idea: $1+100=101$, $2+99=101$, $3+98=101$, … There are $50$ such pairs: $50\cdot101=5050$.

**The same idea** gives the sum of every AP, and the product of a GP: pair the ends. For $n$ terms: $P=(\text{first}\cdot\text{last})^{n/2}$ for positive terms.

> [!NOTE]
> We do not know if the story happened exactly like this. The idea is correct in any case.

</details>

---

<a id="2-which-method-for-which-sum"></a>
## 2. Which method for which sum?

![2. Which method for which sum?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The terms look like | Method |
|---|---|
| equal differences | AP formula |
| equal ratios | GP formula |
| polynomial in $k$ | $\sum k,\sum k^2,\sum k^3$ |
| (linear in $k$) $\cdot r^k$ | AGP: shift and subtract |
| fraction with factors | telescoping |
| unknown pattern | differences of neighbours |
| $9+99+999$ | $10^k-1$ |

> [!TIP]
> First write down the $k^{\text{th}}$ term. Then decide.

</details>

---

<a id="3-ratio-of-sums-ratio-of-terms"></a>
## 3. Ratio of sums, ratio of terms

![3. Ratio of sums, ratio of terms](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If the sums of two APs are in the ratio $f(n):g(n)$ (both linear), the ratio of the $m^{\text{th}}$ terms is $f(2m-1):g(2m-1)$.

**Why?** The $m^{\text{th}}$ term is the middle one of the first $2m-1$ terms, so $S_{2m-1}=(2m-1)a_m$. The factor cancels.

**Back again:** if the ratio of the $m^{\text{th}}$ terms is known, replace $m$ by $\dfrac{n+1}2$ to get the ratio of the sums.

> [!TIP]
> "Middle term times number of terms = sum" is the quickest formula for an AP with an odd number of terms.

</details>

---

<a id="4-the-sum-of-an-ap-is-a-parabo"></a>
## 4. The sum of an AP is a parabola

![4. The sum of an AP is a parabola](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$S_n=\dfrac d2n^2+\left(a-\dfrac d2\right)n$. As a graph: points on a parabola through the origin.

- $S_p=S_q$ with $p\ne q$ → axis at $\dfrac{p+q}2$, and $S_{p+q}=0$
- $a>0$, $d<0$: the largest sum is reached at the integer nearest to the axis
- $S_n=An^2+Bn$ → $d=2A$, $a=A+B$

> [!IMPORTANT]
> If the axis lies exactly between two integers, two different $n$ give the largest sum. Then one term is exactly $0$.

</details>

---

<a id="5-shift-and-subtract-twice"></a>
## 5. Shift and subtract, twice

![5. Shift and subtract, twice](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The numerators are squares: $S=1+\dfrac42+\dfrac94+\dfrac{16}8+\cdots$, that is $\sum\dfrac{k^2}{2^{k-1}}$.

First: $S-\dfrac S2=1+\dfrac32+\dfrac54+\dfrac78+\cdots$: now an AGP.

Second time: $\dfrac S4=1+\dfrac22+\dfrac24+\dfrac28+\cdots=1+2$. So $S=12$.

> [!TIP]
> Each shift lowers the power of $k$ by one.

</details>

---

<a id="6-telescoping-with-a-hidden-fa"></a>
## 6. Telescoping with a hidden factor

![6. Telescoping with a hidden factor](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Sometimes the split must be found by factorising:
$$k^4+k^2+1=(k^2+1)^2-k^2=(k^2-k+1)(k^2+k+1)$$

The second factor for $k$ is the first factor for $k+1$. So
$$\frac k{k^4+k^2+1}=\frac12\left(\frac1{k^2-k+1}-\frac1{k^2+k+1}\right)$$

and the sum up to $n$ is $\dfrac12\left(1-\dfrac1{n^2+n+1}\right)$.

> [!IMPORTANT]
> The sign that telescoping works: one part is the other part with $k+1$ instead of $k$.

</details>

---

<a id="7-am-gm-the-three-ways-to-go-w"></a>
## 7. AM–GM: the three ways to go wrong

![7. AM–GM: the three ways to go wrong](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**1. The product is not constant.** For $x+\dfrac4{x^2}$ ($x>0$) take $\dfrac x2+\dfrac x2+\dfrac4{x^2}$: product $1$. Least value $3$, at $x=2$.

**2. Equality is impossible.** $\sin^2x+2+\dfrac1{\sin^2x+2}\ge2$ is true, but equality would need $\sin^2x+2=1$. The real least value is $2+\frac12=2.5$ (at $\sin x=0$), because $t+\dfrac1t$ grows for $t\ge1$.

**3. Negative numbers.** Then turn the sign first.

> [!TIP]
> Always write down where equality happens. If you cannot find such an $x$, the bound is not the answer.

</details>

---

<a id="8-money-medicine-and-growth"></a>
## 8. Money, medicine and growth

![8. Money, medicine and growth](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Situation | Sequence |
|---|---|
| the same amount every month without interest | AP |
| compound interest: $P\left(1+\frac{r}{100}\right)^n$ | GP |
| a tablet every day; a fixed part stays in the body | sum of a GP |
| radioactive decay in equal times | GP |

**Tablet:** each dose $D$, the part $q$ is left after a day. Right after many doses: $\dfrac D{1-q}$. It does not grow without limit.

</details>

---

<a id="9-how-astronomers-use-series"></a>
## 9. How astronomers use series

![9. How astronomers use series](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Magnitudes.** The brightness steps form a GP: $5$ magnitudes are a factor of $100$, so one magnitude is $100^{1/5}\approx2.512$. Equal steps in magnitude (AP) are equal **factors** in brightness (GP).

**Titius–Bode rule.** $0.4+0.3\cdot2^n$ gives roughly the distances of many planets from the Sun, in units of the Earth's distance: Venus $0.7$, Earth $1.0$, Mars $1.6$, Jupiter $5.2$, Saturn $10.0$, Uranus $19.6$. At $2.8$ the dwarf planet Ceres was found in 1801.

> [!NOTE]
> It is only a rule of thumb, not a law. For Neptune it gives $38.8$, but the real value is about $30$.

**Moons in step.** The periods of Jupiter's moons Io, Europa and Ganymede are very nearly in the ratio $1:2:4$: a GP in the sky.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $a_n$ has $n-1$ steps.
- [ ] $a_n=S_n-S_{n-1}$ only for $n\ge2$.
- [ ] $|r|<1$ before using $\frac a{1-r}$.
- [ ] A GP may have a negative ratio.
- [ ] $n$ means: $n+1$ steps.
- [ ] HP: turn over first.
- [ ] $\sum c=nc$.
- [ ] Bouncing ball: every height twice except the first.
- [ ] Gap $m$: $m$ parts remain at each end.
- [ ] AM–GM: positive numbers, constant product, equality possible.

</details>

---

