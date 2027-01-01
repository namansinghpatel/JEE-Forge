# Permutations and Combinations — Concepts

> **Class 11 · Maths · Chapter 4** — counting without listing: and, or, order, choice, equal things, circles, boxes, inclusion–exclusion
> **Prerequisites:** multiplication, powers, subsets from Chapter 1
> **JEE weightage:** High: one or two questions a year in JEE Main, and the basis for the binomial theorem and probability.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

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

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| step after step, "and" / "or" | multiply / add | [1](#1-and-means-times-or-means-plu) |
| $n!$ in a fraction | cancel, do not multiply out | [2](#2-factorial) |
| different posts, digits, "stand in a row" | order counts: ${}^nP_r$ | [3](#3-permutations-order-counts) |
| "choose", "team", "handshakes" | order falls away: $\binom nr$ | [4](#4-combinations-only-the-choice) |
| a word with equal letters | divide by the factorial of each group | [5](#5-equal-things-in-a-row) |
| "always together" / "never together" | parcel / gaps | [6](#6-together-and-not-together) |
| "round table", necklace | fix one person; a ring can be turned over | [7](#7-around-a-circle) |
| "at least", "refuse" | all − unwanted | [8](#8-choosing-with-conditions) |
| points, lines, triangles, paths, diagonals | choose points; repair special ones | [9](#9-geometry-by-counting) |
| **identical** balls, $x+y+z=15$ | stars and bars | [10](#10-equal-balls-different-boxes) |
| different things into groups | do the groups have names? | [11](#11-different-things-into-groups) |
| "no letter in the right envelope", "each at least one" | inclusion–exclusion | [12](#12-inclusion-exclusion-and-dera) |
| divisors, zeros at the end, sum of all numbers, rank | look at exponents or at one place | [13](#13-counting-inside-numbers) |

</details>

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Any counting question: first find the steps.

**When does it fail?** "Or" adds only if the cases do not overlap.

**Do not mix it up with.** **And then:** times. **Or:** plus.

**Small example.** $3$ shirts, $4$ trousers, $2$ caps?

$3\cdot4\cdot2=24$.

**30-second question.** Where do you begin?

<details><summary>Answer</summary>

With the place that has the strictest condition.

</details>

</details>

📖 [Lesson 1: And means times, or means plus](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [B5](./02-solved-numericals.md#b5) [M1](./02-solved-numericals.md#m1) [A14](./02-solved-numericals.md#a14) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2) [JA5](./06-iit-jee.md#ja5)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Factorials in fractions.

**When does it fail?** $\dfrac{8!}{4!}$ is not $2!$.

**Do not mix it up with.** $0!=1$.

**Small example.** $\dfrac{9!}{7!}$?

$9\cdot8=72$.

**30-second question.** $n!$ in terms of $(n-1)!$?

<details><summary>Answer</summary>

$n\cdot(n-1)!$.

</details>

</details>

📖 [Lesson 2: Standing in a row](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [A4](./02-solved-numericals.md#a4) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA5](./06-iit-jee.md#ja5)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Different places, posts, ranks.

**When does it fail?** With repetition it is $n^r$, not ${}^nP_r$.

**Do not mix it up with.** Exchange two people: is it a new result? Then order counts.

**Small example.** Gold, silver, bronze among $10$?

$10\cdot9\cdot8=720$.

**30-second question.** All $n$ in a row?

<details><summary>Answer</summary>

$n!$.

</details>

</details>

📖 [Lesson 2: Standing in a row](./00-learn.md#l2) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [A5](./02-solved-numericals.md#a5) [A11](./02-solved-numericals.md#a11) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA5](./06-iit-jee.md#ja5)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "Choose", "committee", "pairs".

**When does it fail?** As soon as the chosen ones get different posts, order counts.

**Do not mix it up with.** $\binom nr=\dfrac{{}^nP_r}{r!}$.

**Small example.** $2$ of $10$?

$45$.

**30-second question.** $\binom{20}{18}$?

<details><summary>Answer</summary>

$\binom{20}2=190$.

</details>

</details>

📖 [Lesson 3: Choosing: the order falls away](./00-learn.md#l3) · ✏️ [B8](./02-solved-numericals.md#b8) [B11](./02-solved-numericals.md#b11) [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [A4](./02-solved-numericals.md#a4) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JA1](./06-iit-jee.md#ja1)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Letters or beads that look alike.

**When does it fail?** If only **some** letters are used, split into cases.

**Do not mix it up with.** $\dfrac{n!}{p!\thinspace q!}$: divide once per group.

**Small example.** Arrangements of NOON?

$\dfrac{4!}{2!\thinspace 2!}=6$.

**30-second question.** Word with $6$ R and $4$ U?

<details><summary>Answer</summary>

$\binom{10}4$.

</details>

</details>

📖 [Lesson 4: Twins in the row](./00-learn.md#l4) · ✏️ [B9](./02-solved-numericals.md#b9) [M15](./02-solved-numericals.md#m15) [A2](./02-solved-numericals.md#a2) · 🎓 [JA7](./06-iit-jee.md#ja7) [JA9](./06-iit-jee.md#ja9)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- "Together", "no two next to each other".

**When does it fail?** "No two together" is not "all minus all together".

**Do not mix it up with.** **Together:** parcel, times the inside. **Apart:** place the others, use gaps.

**Small example.** $4$ people, A and B together?

$3!\cdot2!=12$.

**30-second question.** $5$ things in a row: gaps?

<details><summary>Answer</summary>

$6$.

</details>

</details>

📖 [Lesson 5: Together or apart](./00-learn.md#l5) · ✏️ [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M11](./02-solved-numericals.md#m11) [A12](./02-solved-numericals.md#a12) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM9](./06-iit-jee.md#jm9) [JA3](./06-iit-jee.md#ja3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- "Round", "ring", "necklace".

**When does it fail?** If the seats are numbered, it is a row again.

**Do not mix it up with.** Table: $(n-1)!$. Ring of beads: $\dfrac{(n-1)!}2$.

**Small example.** $5$ people at a round table?

$24$.

**30-second question.** $n$ people at a table: gaps?

<details><summary>Answer</summary>

$n$, not $n+1$.

</details>

</details>

📖 [Lesson 6: Around a table](./00-learn.md#l6) · ✏️ [B10](./02-solved-numericals.md#b10) [M11](./02-solved-numericals.md#m11) [A6](./02-solved-numericals.md#a6) [A7](./02-solved-numericals.md#a7) · 🎓 [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "At least", "at most", "not both".

**When does it fail?** Choosing the minimum first and then "any" counts several times.

**Do not mix it up with.** Few unwanted cases: subtract. Few wanted: add.

**Small example.** $3$ of $5$ boys and $4$ girls, at least one girl?

$\binom93-\binom53=74$.

**30-second question.** A must be in it?

<details><summary>Answer</summary>

Choose the others only.

</details>

</details>

📖 [Lesson 7: Teams with wishes](./00-learn.md#l7) · ✏️ [B15](./02-solved-numericals.md#b15) [M4](./02-solved-numericals.md#m4) [M6](./02-solved-numericals.md#m6) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA7](./06-iit-jee.md#ja7) [JA8](./06-iit-jee.md#ja8)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Figures made from points or lines.

**When does it fail?** Points on one line give no triangle and only one line.

**Do not mix it up with.** Line: $2$ points. Triangle: $3$. Crossing of chords: $4$.

**Small example.** Diagonals of a hexagon?

$\binom62-6=9$.

**30-second question.** Paths from $(0,0)$ to $(2,3)$?

<details><summary>Answer</summary>

$\binom52=10$.

</details>

</details>

📖 [Lesson 8: Points, lines, paths](./00-learn.md#l8) · ✏️ [B12](./02-solved-numericals.md#b12) [M7](./02-solved-numericals.md#m7) [A2](./02-solved-numericals.md#a2) [A9](./02-solved-numericals.md#a9) [A10](./02-solved-numericals.md#a10) · 🎓 [JM3](./06-iit-jee.md#jm3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Equal things, different boxes; sums of whole numbers.

**When does it fail?** For **different** things it is (boxes)$^{\text{things}}$.

**Do not mix it up with.** Empty allowed: $\binom{n+k-1}{k-1}$. None empty: $\binom{n-1}{k-1}$.

**Small example.** $x+y+z=5$, all $\ge0$?

$\binom72=21$.

**30-second question.** How do you treat $x\ge2$?

<details><summary>Answer</summary>

Put $x=x'+2$.

</details>

</details>

📖 [Lesson 9: Stars and bars](./00-learn.md#l9) · ✏️ [M8](./02-solved-numericals.md#m8) [A3](./02-solved-numericals.md#a3) [A8](./02-solved-numericals.md#a8) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA10](./06-iit-jee.md#ja10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- "Divided into", "parcels", "heaps".

**When does it fail?** Divide by $k!$ only for groups of **equal** size without names.

**Do not mix it up with.** Names: no extra division.

**Small example.** $4$ people into two pairs?

$\dfrac{4!}{2!\thinspace 2!\thinspace 2!}=3$.

**30-second question.** $5$ into $2+3$: divide by $2!$?

<details><summary>Answer</summary>

No, the sizes differ.

</details>

</details>

📖 [Lesson 10: Different things into groups](./00-learn.md#l10) · ✏️ [M10](./02-solved-numericals.md#m10) [A8](./02-solved-numericals.md#a8) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8) [JA4](./06-iit-jee.md#ja4)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- "None right", "nobody without", "onto".

**When does it fail?** After subtracting, some cases were taken away twice.

**Do not mix it up with.** Signs go $+,-,+,-$.

**Small example.** $D_4$?

$9$.

**30-second question.** $4$ letters, exactly three right?

<details><summary>Answer</summary>

$0$: the fourth is right too.

</details>

</details>

📖 [Lesson 11: Everything in the wrong place](./00-learn.md#l11) · ✏️ [M9](./02-solved-numericals.md#m9) [A1](./02-solved-numericals.md#a1) [A3](./02-solved-numericals.md#a3) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA8](./06-iit-jee.md#ja8)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Questions about one number or all numbers.

**When does it fail?** Use only **prime** factors for powers in $n!$.

**Do not mix it up with.** Divisors: (exponent $+1$) multiplied.

**Small example.** Divisors of $72=2^3\cdot3^2$?

$4\cdot3=12$.

**30-second question.** Zeros at the end of $30!$?

<details><summary>Answer</summary>

$6+1=7$.

</details>

</details>

📖 [Lesson 12: What sits inside a number](./00-learn.md#l12) · ✏️ [M5](./02-solved-numericals.md#m5) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13) [M14](./02-solved-numericals.md#m14) [A13](./02-solved-numericals.md#a13) · 🎓 [JM7](./06-iit-jee.md#jm7)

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
