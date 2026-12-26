# Permutations and Combinations — Concepts

> **Class 11 · Maths · Chapter 4** — counting without listing: and, or, order, choice, equal things, circles, boxes, inclusion–exclusion
> **Prerequisites:** multiplication, powers, subsets from Chapter 1
> **JEE weightage:** High: one or two questions a year in JEE Main, and the basis for the binomial theorem and probability.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [And means times, or means plus](#1-and-means-times-or-means-plu)
2. [Factorial](#2-factorial)
3. [Permutations: order counts](#3-permutations-order-counts)
4. [Combinations: only the choice counts](#4-combinations-only-the-choice)
5. [Equal things in a row](#5-equal-things-in-a-row)
6. [Together and not together](#6-together-and-not-together)
7. [Around a circle](#7-around-a-circle)
8. [Choosing with conditions](#8-choosing-with-conditions)
9. [Geometry by counting](#9-geometry-by-counting)

**Advanced (JEE Main & Advanced depth):**

10. [Equal balls, different boxes](#10-equal-balls-different-boxes)
11. [Different things into groups](#11-different-things-into-groups)
12. [Inclusion–exclusion and derangements](#12-inclusion-exclusion-and-dera)
13. [Counting inside numbers](#13-counting-inside-numbers)
14. [🔭 Go deeper: which problem trains which idea](#14-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Permutations and Combinations concept map](./assets/cards/c0.webp)

---

<a id="1-and-means-times-or-means-plu"></a>
## 1. And means times, or means plus

![1. And means times, or means plus](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{first AND then: multiply}\qquad\text{either OR: add}}$$

- $4$ soups **and** $5$ main courses: $4\cdot5=20$ menus.
- $6$ trains **or** $3$ flights: $6+3=9$ ways.

"Or" needs cases that **do not overlap**. If they overlap, use $n(A)+n(B)-n(A\cap B)$.

**Working with places:** draw a box for each place, write the number of choices into it, multiply. Start with the place that has a **condition**.

> [!TIP]
> Is "all minus the unwanted" shorter? For "at least one" it nearly always is.

> [!WARNING]
> A number does not begin with $0$. Fill the first place before the others.

</details>

---

<a id="2-factorial"></a>
## 2. Factorial

![2. Factorial](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{n!=n(n-1)(n-2)\cdots2\cdot1,\qquad0!=1}$$

| $n$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|
| $n!$ | $6$ | $24$ | $120$ | $720$ | $5040$ | $40320$ |

$n!$ is the number of ways to put $n$ different things in a row.

- $n!=n\cdot(n-1)!$. So $\dfrac{8!}{6!}=8\cdot7$.
- $0!=1$: there is exactly one way to arrange nothing.

> [!WARNING]
> $(2n)!$ is not $2\cdot n!$, and $m!+n!$ is not $(m+n)!$.

</details>

---

<a id="3-permutations-order-counts"></a>
## 3. Permutations: order counts

![3. Permutations: order counts](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Arrange $r$ of $n$ different things:
$$\boxed{{}^nP_r=n(n-1)\cdots(n-r+1)=\frac{n!}{(n-r)!}}$$

With repetition allowed: $n^r$.

| Question | Number |
|---|---|
| $6$ people in a row | $6!=720$ |
| president, secretary, treasurer from $8$ | $8\cdot7\cdot6=336$ |
| $3$-digit numbers from $1$ to $5$, digits may repeat | $5^3$ |
| $4$ letters into $3$ letterboxes | $3^4$: each **letter** chooses |

> [!TIP]
> $n^r$: ask "who chooses?" The one who chooses goes into the exponent.

</details>

---

<a id="4-combinations-only-the-choice"></a>
## 4. Combinations: only the choice counts

![4. Combinations: only the choice counts](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Every group of $r$ things can be arranged in $r!$ ways. So divide:
$$\boxed{\binom nr={}^nC_r=\frac{{}^nP_r}{r!}=\frac{n!}{r!\thinspace (n-r)!}}$$

| Property | Why |
|---|---|
| $\binom nr=\binom n{n-r}$ | choosing $r$ = leaving out $n-r$ |
| $\binom nr+\binom n{r-1}=\binom{n+1}r$ | the new element is out or in |
| $\binom n0+\binom n1+\dots+\binom nn=2^n$ | all subsets |
| $r\binom nr=n\binom{n-1}{r-1}$ | team with a captain |

$\binom nr$ is greatest in the middle: $r=\dfrac n2$, or $r=\dfrac{n\pm1}2$ for odd $n$.

> [!IMPORTANT]
> Test question: do I get something **new** if I exchange two of the chosen things? Yes: permutation. No: combination.

</details>

---

<a id="5-equal-things-in-a-row"></a>
## 5. Equal things in a row

![5. Equal things in a row](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n$ things, of which $p$ are equal, $q$ are equal, …:
$$\boxed{\frac{n!}{p!\thinspace q!\cdots}}$$

- BALLOON: $\dfrac{7!}{2!\thinspace 2!}=1260$
- MATHEMATICS: $\dfrac{11!}{2!\thinspace 2!\thinspace 2!}=4989600$

**Only some of the letters** (four letters from EXAMINATION): first split by pattern (all different, one pair, two pairs), then count each case.

> [!WARNING]
> The formula arranges **all** $n$ things. For a part of them you need cases.

</details>

---

<a id="6-together-and-not-together"></a>
## 6. Together and not together

![6. Together and not together](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Together:** tie them into one parcel. Arrange the parcels, then arrange **inside** the parcel.

**No two together:** first place the others. Then choose **gaps**.

$5$ boys, $3$ girls, no two girls together: $5!\cdot(6\cdot5\cdot4)=14400$.

| Wanted | Method |
|---|---|
| A and B together ($n$ people) | $2\cdot(n-1)!$ |
| A and B not together | $n!-2(n-1)!$ |
| no two of $k$ people together | gaps |
| boys and girls alternate ($n$ each) | $2\thinspace (n!)^2$ |

> [!WARNING]
> "**Not all** together" and "**no two** together" are different. Subtraction gives only the first.

</details>

---

<a id="7-around-a-circle"></a>
## 7. Around a circle

![7. Around a circle](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Turning the circle gives nothing new. Fix **one** person, arrange the rest:
$$\boxed{(n-1)!}$$

- Necklace or key ring: it can also be turned over: $\dfrac{(n-1)!}2$ (for $n\ge3$).
- Couples together: parcels in a circle, then $2$ for each couple.
- Alternating: seat the men in the circle, then the women in the gaps in a row: $(n-1)!\cdot n!$

> [!WARNING]
> $(n-1)!$ already counts clockwise and anticlockwise as different. For a table never multiply by $2$.

</details>

---

<a id="8-choosing-with-conditions"></a>
## 8. Choosing with conditions

![8. Choosing with conditions](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Condition | Number |
|---|---|
| $k$ people must be there | $\binom{n-k}{r-k}$ |
| $k$ people must not be there | $\binom{n-k}r$ |
| not both A and B | $\binom nr-\binom{n-2}{r-2}$ |
| at least one from $n$ | $2^n-1$ |
| at least $2$ women | add cases, or all minus "$0$" minus "$1$" |
| two groups | $\binom mr\cdot\binom ns$ |

> [!WARNING]
> "Choose $2$ women first and then any others" counts the same team several times.

</details>

---

<a id="9-geometry-by-counting"></a>
## 9. Geometry by counting

![9. Geometry by counting](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Figure | Number |
|---|---|
| lines through $n$ points | $\binom n2$ |
| triangles | $\binom n3$ |
| diagonals of an $n$-gon | $\binom n2-n=\dfrac{n(n-3)}2$ |
| parallelograms from $m$ and $n$ parallels | $\binom m2\binom n2$ |
| crossings of the diagonals inside | at most $\binom n4$ |

If $k$ points lie on one line: lines $\binom n2-\binom k2+1$, triangles $\binom n3-\binom k3$.

**Grid paths** right and up, $m$ and $n$ steps: $\binom{m+n}n$.

> [!TIP]
> Two chords cross $\to$ four end points. Four points $\to$ exactly one crossing. That is the whole proof.

</details>

---

<a id="10-equal-balls-different-boxes"></a>
## 10. Equal balls, different boxes

![10. Equal balls, different boxes](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$x_1+x_2+\dots+x_k=n$ is a row of $n$ stars and $k-1$ bars.

$$\boxed{x_i\ge0:\ \binom{n+k-1}{k-1}\qquad x_i\ge1:\ \binom{n-1}{k-1}}$$

- **Lower limits:** give them away first. $x\ge3$: put $x=x'+3$.
- **Upper limits:** inclusion–exclusion with "too large".
- **$\le n$ instead of $=n$:** one more variable for the rest.

> [!WARNING]
> Only for **identical** things. For different things every thing chooses its box: $k^n$.

</details>

---

<a id="11-different-things-into-groups"></a>
## 11. Different things into groups

![11. Different things into groups](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Things → boxes | Boxes may be empty | None empty |
|---|---|---|
| different → different | $k^n$ | $k^n-\binom k1(k-1)^n+\binom k2(k-2)^n-\cdots$ |
| identical → different | $\binom{n+k-1}{k-1}$ | $\binom{n-1}{k-1}$ |
| identical → identical | write a list | write a list |

**Groups of given size:** $12$ books into three parcels of $4$:

- parcels with names (A, B, C): $\dfrac{12!}{(4!)^3}$
- parcels without names: divide by $3!$ as well

> [!WARNING]
> Divide by $m!$ only for $m$ groups of the **same** size without names.

</details>

---

<a id="12-inclusion-exclusion-and-dera"></a>
## 12. Inclusion–exclusion and derangements

![12. Inclusion–exclusion and derangements](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Count all, take away the bad ones, add back what was taken away twice.

**Derangement:** nobody gets the right thing.
$$\boxed{D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\frac1{3!}+\dots\pm\frac1{n!}\right)}$$

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $D_n$ | $0$ | $1$ | $2$ | $9$ | $44$ | $265$ |

Exactly $k$ right: $\binom nk\cdot D_{n-k}$.

> [!TIP]
> $D_n$ is the integer nearest to $\dfrac{n!}e$. For $n=5$: $\dfrac{120}{2.718}=44.1$.

> [!NOTE]
> Exactly $n-1$ right is impossible. Then the last one is right too.

</details>

---

<a id="13-counting-inside-numbers"></a>
## 13. Counting inside numbers

![13. Counting inside numbers](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$N=p^aq^br^c$ (primes):

- divisors: $(a+1)(b+1)(c+1)$
- divisors that are perfect squares: choose only even exponents

**Power of a prime in $n!$:**
$$\boxed{\left[\frac np\right]+\left[\frac n{p^2}\right]+\left[\frac n{p^3}\right]+\cdots}$$

Zeros at the end of $n!$: the power of $5$. $100!$: $20+4=24$.

**Sum of all numbers** from given different digits: at each place every digit stands equally often. From $1,2,3,4$: $6\cdot(1+2+3+4)\cdot1111=66660$.

**Rank in a dictionary:** go letter by letter, count the smaller letters that are left, times the factorial of the rest. At the end $+1$.

</details>

---

<a id="14-go-deeper-which-problem-trai"></a>
## 14. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| And, or | [B1](./02-solved-numericals.md#b1--two-steps), [B2](./02-solved-numericals.md#b2--or) | [P1](./03-practice.md#p1--multiply) | [A11](./02-solved-numericals.md#a11--mind-the-borders) |
| Numbers from digits | [B4](./02-solved-numericals.md#b4--three-digit-numbers), [B5](./02-solved-numericals.md#b5--repetition-allowed), [P14](./03-practice.md#p14--odd-numbers) | [M1](./02-solved-numericals.md#m1--even-numbers-with-zero), [P19](./03-practice.md#p19--digits-with-zero), [P20](./03-practice.md#p20--zero-twice) | [A5](./02-solved-numericals.md#a5--numbers-divisible-by-three) |
| Choosing | [B8](./02-solved-numericals.md#b8--choosing), [B14](./02-solved-numericals.md#b14--symmetry), [B15](./02-solved-numericals.md#b15--committee) | [M4](./02-solved-numericals.md#m4--at-least-two-women), [M6](./02-solved-numericals.md#m6--committee-with-conditions) | [A4](./02-solved-numericals.md#a4--statements-about-binomial-coefficients), [A15](./02-solved-numericals.md#a15--sum-of-products) |
| Equal letters | [B9](./02-solved-numericals.md#b9--word-with-equal-letters), [P6](./03-practice.md#p6--word) | [P18](./03-practice.md#p18--mathematics) | [M15](./02-solved-numericals.md#m15--choosing-from-equal-letters), [P31](./03-practice.md#p31--no-two-together) |
| Together, apart | [P16](./03-practice.md#p16--two-people-apart), [P17](./03-practice.md#p17--books-on-a-shelf) | [M2](./02-solved-numericals.md#m2--never-together), [M3](./02-solved-numericals.md#m3--always-together) | [A12](./02-solved-numericals.md#a12--selecting-without-neighbours), [P41](./03-practice.md#p41--exactly-two-together) |
| Circles | [B10](./02-solved-numericals.md#b10--round-table), [P10](./03-practice.md#p10--circle) | [M11](./02-solved-numericals.md#m11--alternating) | [A6](./02-solved-numericals.md#a6--couples-at-a-round-table), [A7](./02-solved-numericals.md#a7--necklace) |
| Geometry | [B12](./02-solved-numericals.md#b12--diagonals), [P21](./03-practice.md#p21--quadrilaterals) | [M7](./02-solved-numericals.md#m7--points-and-lines), [P22](./03-practice.md#p22--parallelograms) | [A9](./02-solved-numericals.md#a9--grid-rectangles), [A10](./02-solved-numericals.md#a10--greatest-number-of-crossings) |
| Identical balls | [P23](./03-practice.md#p23--non-negative-solutions), [P24](./03-practice.md#p24--positive-solutions) | [M8](./02-solved-numericals.md#m8--identical-balls) | [A3](./02-solved-numericals.md#a3--equation-with-limits), [P32](./03-practice.md#p32--at-most) |
| Groups and prizes | [P25](./03-practice.md#p25--letters-into-boxes) | [M9](./02-solved-numericals.md#m9--different-prizes), [M10](./02-solved-numericals.md#m10--groups) | [A8](./02-solved-numericals.md#a8--matching-distributions), [P37](./03-practice.md#p37--teams-of-two) |
| Inclusion–exclusion | [P38](./03-practice.md#p38--different-prizes) | [M9](./02-solved-numericals.md#m9--different-prizes) | [A1](./02-solved-numericals.md#a1--nobody-gets-the-right-one), [A3](./02-solved-numericals.md#a3--equation-with-limits) |
| Divisors, zeros, rank | [P29](./03-practice.md#p29--perfect-squares) | [M5](./02-solved-numericals.md#m5--rank-of-a-word), [M12](./02-solved-numericals.md#m12--divisors), [M13](./02-solved-numericals.md#m13--zeros-at-the-end), [M14](./02-solved-numericals.md#m14--sum-of-all-numbers) | [A13](./02-solved-numericals.md#a13--highest-power), [P40](./03-practice.md#p40--number-of-zeros) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c15.webp)

> And: multiply. Or: add. If exchanging two chosen things gives something new, use $^nP_r$, otherwise $\binom nr$. Divide by the factorials of equal things. Together: parcel. Apart: gaps. Circle: fix one. Identical things into boxes: stars and bars. Different things into boxes: every thing chooses.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
