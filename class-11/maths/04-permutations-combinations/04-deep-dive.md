# Permutations and Combinations — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Six questions before you calculate](#1-six-questions-before-you-cal)
2. [Double counting: two ways, one number](#2-double-counting-two-ways-one)
3. [Why "choose first, then the rest" goes wrong](#3-why-choose-first-then-the-re)
4. [Rank of a word, step by step](#4-rank-of-a-word-step-by-step)
5. [Upper limits with stars and bars](#5-upper-limits-with-stars-and)
6. [Necklaces with equal beads](#6-necklaces-with-equal-beads)
7. [Paths and forbidden points](#7-paths-and-forbidden-points)
8. [Dividing equally often](#8-dividing-equally-often)
9. [How astronomers use counting](#9-how-astronomers-use-counting)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-six-questions-before-you-cal"></a>
## 1. Six questions before you calculate

![1. Six questions before you calculate](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Are the things different or identical?
2. Does the order count?
3. May things repeat?
4. Are the places or groups named?
5. Row or circle?
6. Is there a condition? Then start there, or count the opposite.

> [!TIP]
> Try the same question with small numbers ($3$ instead of $8$) and write the list. If your formula gives the right number there, trust it.

</details>

---

<a id="2-double-counting-two-ways-one"></a>
## 2. Double counting: two ways, one number

![2. Double counting: two ways, one number](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If two ways of counting are both right, the results are equal. This proves identities without calculation.

| Identity | Story |
|---|---|
| $\sum_k\binom mk\binom n{r-k}=\binom{m+n}r$ | choose $r$ people from $m$ men and $n$ women |
| $\sum_k\binom nk^2=\binom{2n}n$ | the same with $r=m=n$ |
| $\sum_kk\binom nk=n2^{n-1}$ | any team with a captain: first the captain |
| $\binom rr+\binom{r+1}r+\dots+\binom nr=\binom{n+1}{r+1}$ | look at the largest chosen number |

</details>

---

<a id="3-why-choose-first-then-the-re"></a>
## 3. Why "choose first, then the rest" goes wrong

![3. Why "choose first, then the rest" goes wrong](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Team of $5$ from $6$ men and $4$ women, at least $2$ women. The wrong way: $\binom42\cdot\binom83=336$. The right number is $186$.

**What happened?** The team with the women $A,B,C$ appears three times: $A,B$ first and $C$ later, or $A,C$ first, or $B,C$ first.

> [!IMPORTANT]
> After choosing, ask: can the **same** result come out of different choices? Then you count too much.

The same mistake with prizes: $5$ prizes, $3$ students, each at least one. Giving one to each and the other two freely ($60\cdot9=540$) is wrong. Right: $150$.

</details>

---

<a id="4-rank-of-a-word-step-by-step"></a>
## 4. Rank of a word, step by step

![4. Rank of a word, step by step](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

MOTHER, alphabetical: E H M O R T.

| Place | Letter | Smaller letters left | Words before |
|---|---|---|---|
| 1 | M | E, H | $2\cdot5!=240$ |
| 2 | O | E, H | $2\cdot4!=48$ |
| 3 | T | E, H, R | $3\cdot3!=18$ |
| 4 | H | E | $1\cdot2!=2$ |
| 5 | E | – | $0$ |

Sum $308$, so the rank is $309$.

> [!WARNING]
> With equal letters divide in each step by the factorials of the equal letters that are **left**.

</details>

---

<a id="5-upper-limits-with-stars-and"></a>
## 5. Upper limits with stars and bars

![5. Upper limits with stars and bars](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$x+y+z=15$, each from $1$ to $6$ (three dice with the sum $15$).

1. Take $1$ away from each: $x'+y'+z'=12$, $0\le x'\le5$.
2. Without the upper limit: $\binom{14}2=91$.
3. $x'\ge6$: take $6$ away, $\binom82=28$, three times: $84$.
4. Two of them $\ge6$: $\binom22=1$, three times: $3$.
5. $91-84+3=10$.

> [!TIP]
> Shortcut by symmetry: replace each die by $7-x$. Sum $15$ becomes sum $6$: $\binom52=10$. Here no upper limit matters.

</details>

---

<a id="6-necklaces-with-equal-beads"></a>
## 6. Necklaces with equal beads

![6. Necklaces with equal beads](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$3$ red and $3$ blue beads on a ring that may be turned and flipped. No simple formula: the symmetric patterns are counted differently often.

Look at the blue beads **between** the red ones: three gaps with the sum $3$.

Three patterns: $(3,0,0)$, $(2,1,0)$, $(1,1,1)$.

> [!NOTE]
> Without flipping $(2,1,0)$ and $(2,0,1)$ are different: four patterns.

</details>

---

<a id="7-paths-and-forbidden-points"></a>
## 7. Paths and forbidden points

![7. Paths and forbidden points](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Grid from $(0,0)$ to $(m,n)$:

- through a point: multiply the two parts
- **not** through a point: all minus through
- never above the diagonal, from $(0,0)$ to $(n,n)$: $\dfrac1{n+1}\binom{2n}n$ (Catalan numbers $1,2,5,14,42$)

The Catalan numbers also count the ways to set $n$ pairs of brackets correctly, and to cut an $(n+2)$-gon into triangles by diagonals.

</details>

---

<a id="8-dividing-equally-often"></a>
## 8. Dividing equally often

![8. Dividing equally often](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An idea that replaces many cases: in how many arrangements of $6$ people does A stand **before** B? In exactly half: $\dfrac{6!}2=360$. Exchange A and B: every good arrangement belongs to one bad one.

Three people A, B, C in this order (not necessarily next to each other): $\dfrac{6!}{3!}$.

> [!TIP]
> "The vowels in alphabetical order": divide by the factorial of the number of vowels.

</details>

---

<a id="9-how-astronomers-use-counting"></a>
## 9. How astronomers use counting

![9. How astronomers use counting](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Baselines.** A radio telescope array measures with **pairs** of dishes. $n$ dishes give $\binom n2$ pairs. The Very Large Array has $27$ dishes: $351$ pairs at the same time. The Giant Metrewave Radio Telescope near Pune has $30$ dishes: $435$ pairs. One dish more brings $n$ new pairs.

**Recognising stars.** A photo shows some bright points. Which stars are they? A computer takes groups of three or four stars and compares the shape of the triangle with a list. From $20$ stars there are $\binom{20}3=1140$ triangles: many, but no problem for a computer. Satellites find out in this way where they are looking.

**Lining up planets.** Seven planets besides the Earth in a row across the sky: $7!=5040$ possible orders.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] First digit not $0$.
- [ ] $0!=1$.
- [ ] Together: also arrange inside.
- [ ] "Not all together" is not "no two together".
- [ ] Circle: $(n-1)!$, never times $2$.
- [ ] Ring that can be flipped: half.
- [ ] Groups of equal size without names: divide.
- [ ] Identical or different things?
- [ ] At least: the opposite may be shorter.
- [ ] Rank: $+1$ at the end.

</details>

---

