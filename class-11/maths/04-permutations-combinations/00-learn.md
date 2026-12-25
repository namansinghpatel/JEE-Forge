# Permutations & Combinations — Learn It Step by Step

> **Start here if the chapter is new for you.** From "3 shirts and 2 trousers" to seating couples, stars and bars, and wrong envelopes.
> You need only: multiplying, dividing and patience to write small cases by hand.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [And means times, or means plus](#l1) 🎬
2. [Standing in a row](#l2)
3. [Choosing: the order falls away](#l3) 🎬
4. [Twins in the row](#l4)
5. [Together or apart](#l5) 🎬
6. [Around a table](#l6) 🎬
7. [Teams with wishes](#l7)
8. [Points, lines, paths](#l8) 🎬
9. [Stars and bars](#l9) 🎬
10. [Different things into groups](#l10)
11. [Everything in the wrong place](#l11) 🎬
12. [What sits inside a number](#l12)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. And means times, or means plus

![1. And means times, or means plus](./assets/learn/l1.webp)

🎬 **Moving picture.** Three shirts, and for each of them two trousers. The branches of the tree count the outfits.

![Moving picture: tree](./assets/anim/tree.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$3$ shirts, $2$ trousers. How many outfits? For **each** shirt two trousers: $2+2+2=3\cdot2$. Draw the tree once, and you never forget why one multiplies.


**🤔 Think**

1. First this **and** then that: multiply.
2. Either this **or** that (never both): add.
3. With repetition: each of $r$ places has all $n$ choices: $n^r$.
4. "At least one": all minus none. Often much shorter.
5. Always ask: does the first choice change the **number** of the second? Then write the new number.

**⭐ Result**

$$\boxed{\text{and: }\times\qquad\text{or: }+\qquad\text{repetition: }n^r\qquad\text{at least one}=\text{all}-\text{none}}$$

**🔍 Test it**

Two coins: HH, HT, TH, TT: $2^2=4$. Correct.

**⚠️ A common wrong idea**

$5$ letters into $3$ boxes: $5^3$ or $3^5$? Each **letter** chooses a box: $3^5$. The one who chooses stands in the exponent.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many subsets has a set of $n$ things? Use "and".

*Answer:* Each thing: in or out: $2\cdot2\cdots=2^n$.

**Step 1 (easy).** How many three-digit numbers are there with the digits $1$ to $5$, (a) with, (b) without repetition?

*Answer:* $5^3=\mathbf{125}$. $5\cdot4\cdot3=\mathbf{60}$.

**Step 2 (medium).** A password has $4$ digits. How many have at least one $7$?

*Answer:* $10^4-9^4=\mathbf{3439}$.

**Step 3 (hard).** How many numbers from $1$ to $999$ have no digit twice?

*Answer:* $9+9\cdot9+9\cdot9\cdot8=\mathbf{738}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--two-steps) · [B2](./02-solved-numericals.md#b2--or) · [B5](./02-solved-numericals.md#b5--repetition-allowed) · [B13](./02-solved-numericals.md#b13--subsets) · [P1](./03-practice.md#p1--multiply) · [P5](./03-practice.md#p5--flags) · [P7](./03-practice.md#p7--coins) · [P11](./03-practice.md#p11--two-or-more) · [P25](./03-practice.md#p25--letters-into-boxes)

---

<a id="l2"></a>
## 2. Standing in a row

![2. Standing in a row](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Five friends for a photo. For the first place $5$, for the next $4$, then $3$, $2$, $1$. $5\cdot4\cdot3\cdot2\cdot1=120$ pictures. This falling product has a name: $5!$


**🤔 Think**

1. $n!=n(n-1)\cdots1$. And $0!=1$: nothing can be arranged in one way.
2. Only $r$ places: stop after $r$ factors: ${}^nP_r=\frac{n!}{(n-r)!}$.
3. **Place with a condition first.** Even number: last digit first. Zero must not stand in front.
4. Two conditions that disturb each other (even, and not zero in front): two cases, then add.

**⭐ Result**

$$\boxed{{}^nP_r=n(n-1)\cdots(n-r+1)=\frac{n!}{(n-r)!}\qquad0!=1}$$

**🔍 Test it**

$r=n$: $\frac{n!}{0!}=n!$. Correct.

**⚠️ A common wrong idea**

Starting with the free places. Then you do not know at the end how many digits are left for the difficult one.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Simplify $\frac{100!}{98!}$ without a calculator.

*Answer:* $100\cdot99=9900$: $98!$ sits in both.

**Step 1 (easy).** In how many ways can 1st, 2nd and 3rd prize go to $8$ runners?

*Answer:* $8\cdot7\cdot6=\mathbf{336}$.

**Step 2 (medium).** How many four-digit numbers with different digits from $0$ to $5$?

*Answer:* First $5$ (no $0$), then $5\cdot4\cdot3$: $\mathbf{300}$.

**Step 3 (hard).** How many of them are even?

*Answer:* Last digit $0$: $5\cdot4\cdot3=60$. Last digit $2$ or $4$: first $4$, middle $4\cdot3$: $2\cdot48=96$. $\mathbf{156}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--factorials) · [B4](./02-solved-numericals.md#b4--three-digit-numbers) · [B6](./02-solved-numericals.md#b6--arranging-in-a-row) · [B7](./02-solved-numericals.md#b7--arranging-some-of-them) · [M1](./02-solved-numericals.md#m1--even-numbers-with-zero) · [P2](./03-practice.md#p2--factorial-equation) · [P3](./03-practice.md#p3--permutations) · [P14](./03-practice.md#p14--odd-numbers) · [P15](./03-practice.md#p15--solve) · [P19](./03-practice.md#p19--digits-with-zero) · [P20](./03-practice.md#p20--zero-twice) · [P30](./03-practice.md#p30--two-rows)

---

<a id="l3"></a>
## 3. Choosing: the order falls away

![3. Choosing: the order falls away](./assets/learn/l3.webp)

🎬 **Moving picture.** Six ordered triples show the same three people. For a team they count only once: divide by 3!.

![Moving picture: collapse](./assets/anim/collapse.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Choose $3$ of $5$ for a team. As a row: $5\cdot4\cdot3=60$. But ABC, ACB, BAC, BCA, CAB, CBA are the **same** team. Each team was counted $6=3!$ times. So $10$.


**🤔 Think**

1. $\binom nr=\frac{{}^nP_r}{r!}$. Row or team? Ask: "if I swap two, is it something new?"
2. Choosing $r$ = leaving out $n-r$: $\binom nr=\binom n{n-r}$.
3. Look at one person, Ram. Teams with him: $\binom{n-1}{r-1}$, without: $\binom{n-1}r$. Together $\binom nr$: **Pascal**.
4. Must be there: choose the rest. Must not: take him out of the pool.

**⭐ Result**

$$\boxed{\binom nr=\frac{n!}{r!(n-r)!}\qquad\binom nr=\binom n{n-r}\qquad\binom{n-1}{r-1}+\binom{n-1}r=\binom nr}$$

**🔍 Test it**

$\binom42$: AB, AC, AD, BC, BD, CD: $6=\frac{4\cdot3}2$. Correct.

**⚠️ A common wrong idea**

$\binom nx=\binom ny$ gives "$x=y$". Or $x+y=n$! Both must be checked.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $12$ people all shake hands. Why $\binom{12}2$ and not $12\cdot11$?

*Answer:* A handshake is a pair without order. $12\cdot11$ counts each twice.

**Step 1 (easy).** Choose $4$ of $9$ books. In how many ways? And if one special book must be there?

*Answer:* $\binom94=\mathbf{126}$. $\binom83=\mathbf{56}$.

**Step 2 (medium).** $\binom n2=66$. Find $n$. And: $\binom{15}{x}=\binom{15}{2x}$, $x\gt0$?

*Answer:* $n(n-1)=132$: $\mathbf{12}$. $x+2x=15$: $\mathbf5$.

**Step 3 (hard).** Find $\binom33+\binom43+\binom53+\dots+\binom{10}3$.

*Answer:* $\binom33=\binom44$. Then Pascal again and again: $\binom44+\binom43=\binom54$, … : $\binom{11}4=\mathbf{330}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--choosing) · [B11](./02-solved-numericals.md#b11--handshakes) · [B14](./02-solved-numericals.md#b14--symmetry) · [B15](./02-solved-numericals.md#b15--committee) · [P4](./03-practice.md#p4--combinations) · [P8](./03-practice.md#p8--cards) · [P9](./03-practice.md#p9--teams) · [P12](./03-practice.md#p12--must-be-there) · [P13](./03-practice.md#p13--must-not-be-there) · [P35](./03-practice.md#p35--which-are-true) · [P44](./03-practice.md#p44--hockey-stick) · [A4](./02-solved-numericals.md#a4--statements-about-binomial-coefficients)

---

<a id="l4"></a>
## 4. Twins in the row

![4. Twins in the row](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

MOM: swap the two M: you see nothing. Paint them red and blue: $3!=6$ words. Without colours always two look the same: $3$.


**🤔 Think**

1. Arrange as if all were different: $n!$. Then divide by the swaps that nobody sees: $p!$ for $p$ equal ones.
2. Several kinds: divide by each.
3. **Rank in the dictionary:** go letter by letter. How many words begin with an earlier letter? Add. At the end $+1$.
4. Choosing $4$ letters from a word with twins: cases by pattern: all different; one pair; two pairs; three equal …

**⭐ Result**

$$\boxed{\frac{n!}{p!\thinspace q!\thinspace r!\cdots}}$$

**🔍 Test it**

AAB: AAB, ABA, BAA: $\frac{3!}{2!}=3$. Correct.

**⚠️ A common wrong idea**

Dividing also when only some letters are **chosen**. With $4$ out of MATHEMATICS the number of twins changes from case to case.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $\frac{(2n)!}{2^n}$ always a whole number?

*Answer:* It counts the words from $n$ pairs of twins.

**Step 1 (easy).** How many words from the letters of BANANA?

*Answer:* $\frac{6!}{3!\thinspace2!}=\mathbf{60}$.

**Step 2 (medium).** What is the rank of MAKE among the words from its letters?

*Answer:* Order A, E, K, M. With A, E, K in front: $3\cdot6=18$. Then M A E K (19th), then M A K E: the $\mathbf{20}$**th**.

**Step 3 (hard).** How many words of $4$ letters can be formed from the letters of MISSISSIPPI? (M $1$, I $4$, S $4$, P $2$)

*Answer:* All different: $4!=24$. One pair + two others: $3\cdot\binom32\cdot12=108$. Two pairs: $3\cdot6=18$. Three equal + one: $2\cdot3\cdot4=24$. Four equal: $2$.

$\mathbf{176}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--word-with-equal-letters) · [M5](./02-solved-numericals.md#m5--rank-of-a-word) · [M15](./02-solved-numericals.md#m15--choosing-from-equal-letters) · [P6](./03-practice.md#p6--word) · [P18](./03-practice.md#p18--mathematics) · [P26](./03-practice.md#p26--rank)

---

<a id="l5"></a>
## 5. Together or apart

![5. Together or apart](./assets/learn/l5.webp)

🎬 **Moving picture.** First the boys sit down. Between and beside them are gaps. Each girl gets a gap of her own: no two together.

![Moving picture: gaps](./assets/anim/gaps.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two friends must sit together: tie them with a string. Two enemies must sit apart: let the others sit down first, then push the enemies into different **gaps**.


**🤔 Think**

1. **Together:** one parcel. Arrange parcels, then inside the parcel.
2. Only **two** apart: all minus together.
3. **No two** of several: the others first; $n$ of them make $n+1$ gaps; choose gaps, arrange.
4. Alternating boys and girls: equal numbers: two patterns. One more boy: only one pattern.
5. Choosing $k$ of $n$ in a row without neighbours: $\binom{n-k+1}k$.

**⭐ Result**

$$\boxed{\text{together: parcel}\qquad\text{no two together: gaps}\qquad\binom{n-k+1}k}$$

**🔍 Test it**

Three people, A and B apart: ACB, BCA: $2$. $3!-2\cdot2!=2$. Correct.

**⚠️ A common wrong idea**

For **three** girls apart: "all minus all three together". This leaves pictures with two together. Use gaps.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Choose $2$ of $1,2,3,4$ without neighbours. Test the formula.

*Answer:* $13$, $14$, $24$: $3=\binom32$.

**Step 1 (easy).** $6$ people in a row, A and B side by side. In how many ways? And not side by side?

*Answer:* $5!\cdot2=\mathbf{240}$. $720-240=\mathbf{480}$.

**Step 2 (medium).** $5$ boys and $3$ girls in a row, no two girls together.

*Answer:* $5!\cdot(6\cdot5\cdot4)=120\cdot120=\mathbf{14\thinspace400}$.

**Step 3 (hard).** $4$ boys and $4$ girls in a row: exactly two girls sit side by side, the other two girls sit alone.

*Answer:* Boys $4!$, $5$ gaps. Pair: $\binom42\cdot2=12$. The three units go into three different gaps, in order: $5\cdot4\cdot3=60$.

$24\cdot12\cdot60=\mathbf{17\thinspace280}$.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2--never-together) · [M3](./02-solved-numericals.md#m3--always-together) · [M11](./02-solved-numericals.md#m11--alternating) · [P16](./03-practice.md#p16--two-people-apart) · [P17](./03-practice.md#p17--books-on-a-shelf) · [P27](./03-practice.md#p27--vowels-at-odd-places) · [P31](./03-practice.md#p31--no-two-together) · [P33](./03-practice.md#p33--tails-apart) · [P41](./03-practice.md#p41--exactly-two-together) · [A12](./02-solved-numericals.md#a12--selecting-without-neighbours)

---

<a id="l6"></a>
## 6. Around a table

![6. Around a table](./assets/learn/l6.webp)

🎬 **Moving picture.** Everyone moves one chair on. Nobody has a new neighbour. So all these pictures count as one.

![Moving picture: round](./assets/anim/round.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

At a round table there is no first place. If all move one chair on, everybody has the same neighbours: the same seating. $n$ turned pictures are only one.


**🤔 Think**

1. $\frac{n!}n=(n-1)!$. Or: fix one person, the others stand in a row.
2. A necklace can be turned over: again half: $\frac{(n-1)!}2$.
3. Parcels and gaps work as before. Only in a circle $n$ people make $n$ gaps, not $n+1$.
4. Are the chairs numbered? Then it is a row: $n!$.

**⭐ Result**

$$\boxed{\text{table: }(n-1)!\qquad\text{necklace: }\frac{(n-1)!}2}$$

**🔍 Test it**

Three people: ABC and ACB: $2=2!$. As a necklace: only one. Correct.

**⚠️ A common wrong idea**

Fixing the first person **and** dividing by $n$. Do one of both.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $4$ men sit at a round table. How many gaps for the women?

*Answer:* Four. The gap "at the end" and "at the beginning" are the same.

**Step 1 (easy).** $7$ people at a round table: how many ways? How many if A and B sit together?

*Answer:* $6!=\mathbf{720}$. $5!\cdot2=\mathbf{240}$.

**Step 2 (medium).** $5$ men and $5$ women at a round table, alternating.

*Answer:* Men $4!$, then women into $5$ gaps $5!$: $\mathbf{2880}$.

**Step 3 (hard).** $3$ couples at a round table: no husband beside his wife.

*Answer:* All $120$. One certain couple together: $4!\cdot2=48$. Two: $3!\cdot4=24$. Three: $2!\cdot8=16$.

$120-3\cdot48+3\cdot24-16=\mathbf{32}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--round-table) · [P10](./03-practice.md#p10--circle) · [A6](./02-solved-numericals.md#a6--couples-at-a-round-table) · [A7](./02-solved-numericals.md#a7--necklace)

---

<a id="l7"></a>
## 7. Teams with wishes

![7. Teams with wishes](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A team of $5$ from $6$ men and $4$ women, at least $3$ women. Do not start to choose at random. Write a small table: women, men. Each row: multiply. At the end add the rows.


**🤔 Think**

1. Each case fixes how many from each group: multiply the two choices, then add the cases.
2. "At least" with many cases: count the opposite.
3. First choose, then give offices: team $\binom nr$, then captain $r$.
4. Equal number of men and women: $\sum\binom mk\binom wk$. Trick: choosing $k$ women = leaving out $w-k$: then in all $w$ people are named: $\binom{m+w}w$.

**⭐ Result**

$$\boxed{\sum_{\text{cases}}\binom{m}{a}\binom{w}{b}\qquad\sum_k\binom mk\binom w{r-k}=\binom{m+w}r}$$

**🔍 Test it**

$2$ men, $2$ women, choose $2$: $1+4+1=6=\binom42$. Correct.

**⚠️ A common wrong idea**

"At least $2$ women: first choose $2$ women, then the rest freely." This counts a team with $3$ women three times.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does it count three times?

*Answer:* Each of the $\binom32$ pairs among the three women could have been "the first two".

**Step 1 (easy).** $6$ men, $4$ women: teams of $5$ with exactly $2$ women?

*Answer:* $\binom42\binom63=6\cdot20=\mathbf{120}$.

**Step 2 (medium).** With at least $3$ women?

*Answer:* $\binom43\binom62+\binom44\binom61=60+6=\mathbf{66}$.

**Step 3 (hard).** From $5$ men and $5$ women one chooses equally many of each (also none). In how many ways?

*Answer:* $\sum\binom5k^2=\binom{10}5=\mathbf{252}$.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4--at-least-two-women) · [M6](./02-solved-numericals.md#m6--committee-with-conditions) · [P28](./03-practice.md#p28--committee-with-a-chair) · [P43](./03-practice.md#p43--same-number-of-men) · [P45](./03-practice.md#p45--telescope-pairs)

---

<a id="l8"></a>
## 8. Points, lines, paths

![8. Points, lines, paths](./assets/learn/l8.webp)

🎬 **Moving picture.** Each shortest way from corner to corner is a word with 4 right and 3 up. Count the words, not the ways.

![Moving picture: grid](./assets/anim/grid.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Every line needs $2$ points, every triangle $3$. So counting figures is choosing points. And a walk through streets is a word: R R U R U.


**🤔 Think**

1. Lines through $n$ points: $\binom n2$. If $k$ lie on one line: they give only one: $-\binom k2+1$.
2. Triangles: $\binom n3-\binom k3$.
3. Diagonals: $\binom n2-n=\frac{n(n-3)}2$.
4. Rectangles in a grid: choose $2$ upright and $2$ flat lines.
5. Crossings of diagonals inside: each $4$ corners give one: $\binom n4$ (at most).
6. Shortest ways, $m$ right and $n$ up: $\binom{m+n}n$. Over a certain point: product of both parts.

**⭐ Result**

$$\boxed{\text{lines }\binom n2-\binom k2+1\qquad\text{triangles }\binom n3-\binom k3\qquad\text{ways }\binom{m+n}n}$$

**🔍 Test it**

Square: diagonals $\frac{4\cdot1}2=2$. Rectangles in $2\times2$: $3\cdot3=9$. Count: $4+4+1$. Correct.

**⚠️ A common wrong idea**

Forgetting the $+1$ for lines: the $k$ points on one line still give **one** line.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A polygon has as many diagonals as sides. Which one?

*Answer:* $\frac{n(n-3)}2=n$: $n=5$.

**Step 1 (easy).** $10$ points, $4$ on one line. How many lines, how many triangles?

*Answer:* $45-6+1=\mathbf{40}$. $120-4=\mathbf{116}$.

**Step 2 (medium).** How many rectangles are on a chessboard ($8\times8$)? How many squares?

*Answer:* $\binom92^2=\mathbf{1296}$. $8^2+7^2+\dots+1=\mathbf{204}$.

**Step 3 (hard).** Shortest ways from $(0,0)$ to $(5,4)$ that do **not** pass $(2,2)$?

*Answer:* All: $\binom94=126$. Over the point: $\binom42\cdot\binom52=60$. $\mathbf{66}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--diagonals) · [M7](./02-solved-numericals.md#m7--points-and-lines) · [P21](./03-practice.md#p21--quadrilaterals) · [P22](./03-practice.md#p22--parallelograms) · [P42](./03-practice.md#p42--regions-of-triangles) · [A2](./02-solved-numericals.md#a2--paths-on-a-grid) · [A9](./02-solved-numericals.md#a9--grid-rectangles) · [A10](./02-solved-numericals.md#a10--greatest-number-of-crossings)

---

<a id="l9"></a>
## 9. Stars and bars

![9. Stars and bars](./assets/learn/l9.webp)

🎬 **Moving picture.** Eight equal balls and two walls. Every position of the walls is one way to fill three boxes.

![Moving picture: stars](./assets/anim/stars.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$8$ equal sweets for $3$ children. Lay the sweets in a row and put $2$ walls between them. ★★|★★★★★|★ means $2,5,1$. Counting the ways = placing the walls.


**🤔 Think**

1. $n$ sweets and $k-1$ walls in a row: choose the places of the walls: $\binom{n+k-1}{k-1}$. (Zero allowed.)
2. Everyone at least one: give one to each first, $n-k$ remain: $\binom{n-1}{k-1}$.
3. It is the number of solutions of $x_1+x_2+\dots+x_k=n$.
4. At least $2$ for the first: give them before.
5. **At most:** count the forbidden ones and subtract. "$\le n$": one more child for the rest.

**⭐ Result**

$$\boxed{x_1+\dots+x_k=n:\quad\binom{n+k-1}{k-1}\ (x_i\ge0)\qquad\binom{n-1}{k-1}\ (x_i\ge1)}$$

**🔍 Test it**

$2$ sweets, $2$ children: $(2,0),(1,1),(0,2)$: $\binom31=3$. Correct.

**⚠️ A common wrong idea**

Using it for **different** things. $8$ different books for $3$ children: each book chooses: $3^8$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many terms has $(a+b+c)^{10}$ after sorting?

*Answer:* Exponents with sum $10$: $\binom{12}2=66$.

**Step 1 (easy).** $x+y+z=8$ with whole $x,y,z\ge0$. How many solutions?

*Answer:* $\binom{10}2=\mathbf{45}$.

**Step 2 (medium).** The same with $x\ge1$, $y\ge2$, $z\ge0$.

*Answer:* $8-3=5$: $\binom72=\mathbf{21}$.

**Step 3 (hard).** $x+y+z=12$ with $0\le x,y,z\le5$.

*Answer:* All: $\binom{14}2=91$. $x\ge6$: rest $6$: $\binom82=28$, three times: $84$. Two of them $\ge6$: rest $0$: $1$, three times.

$91-84+3=\mathbf{10}$.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--identical-balls) · [P23](./03-practice.md#p23--non-negative-solutions) · [P24](./03-practice.md#p24--positive-solutions) · [P32](./03-practice.md#p32--at-most) · [A3](./02-solved-numericals.md#a3--equation-with-limits)

---

<a id="l10"></a>
## 10. Different things into groups

![10. Different things into groups](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$6$ children, $3$ teams of two for a game. Team "Red", "Blue", "Green"? Then $90$ ways. Teams without names? Then six times fewer: $15$. Always ask: do the groups have **names**?


**🤔 Think**

1. Named groups of sizes $a,b,c$: $\frac{n!}{a!\thinspace b!\thinspace c!}$.
2. Without names, $m$ groups of **equal** size: divide by $m!$ as well.
3. Different sizes: the size is already a name: do not divide.
4. Each gift to any person: $k^n$. Nobody empty: subtract those with an empty one (inclusion–exclusion).

**⭐ Result**

$$\boxed{\frac{n!}{(a!)^m}\text{ (names)}\qquad\frac{n!}{(a!)^m\thinspace m!}\text{ (no names)}\qquad\text{nobody empty: }k^n-\binom k1(k-1)^n+\cdots}$$

**🔍 Test it**

$4$ people, two pairs without names: AB|CD, AC|BD, AD|BC: $\frac{4!}{4\cdot2}=3$. Correct.

**⚠️ A common wrong idea**

Dividing by $m!$ also for sizes $1,2,3$. Nothing can be swapped there.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Sizes $2,2,3$ without names: by what do you divide extra?

*Answer:* By $2!$: only the two pairs can be swapped.

**Step 1 (easy).** $9$ people into groups of $2$, $3$ and $4$. In how many ways?

*Answer:* $\frac{9!}{2!\thinspace3!\thinspace4!}=\mathbf{1260}$.

**Step 2 (medium).** $8$ players into two teams of $4$ for one match.

*Answer:* $\frac{8!}{4!\thinspace4!\thinspace2}=\mathbf{35}$.

**Step 3 (hard).** $5$ different gifts for $3$ children, each gets at least one.

*Answer:* $3^5-3\cdot2^5+3=\mathbf{150}$. Or: sizes $3,1,1$: $10\cdot3!=60$; $2,2,1$: $15\cdot3!=90$.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--different-prizes) · [M10](./02-solved-numericals.md#m10--groups) · [P37](./03-practice.md#p37--teams-of-two) · [P38](./03-practice.md#p38--different-prizes) · [A8](./02-solved-numericals.md#a8--matching-distributions) · [A14](./02-solved-numericals.md#a14--onto-functions)

---

<a id="l11"></a>
## 11. Everything in the wrong place

![11. Everything in the wrong place](./assets/learn/l11.webp)

🎬 **Moving picture.** Three letters, three envelopes, six arrangements. Only two of them put every letter into a wrong envelope.

![Moving picture: wrong](./assets/anim/wrong.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$4$ letters, $4$ envelopes, eyes closed. In how many ways is **every** letter wrong? You cannot place them one after the other; the choices disturb each other. So count what is forbidden, add and subtract.


**🤔 Think**

1. All: $n!$. Letter $1$ right: $(n-1)!$; there are $\binom n1$ such sentences: subtract.
2. Two right was subtracted twice: add $\binom n2(n-2)!$. And so on, swinging.
3. $D_n=n!\left(1-1+\frac1{2!}-\frac1{3!}+\ldots\right)$.
4. $D_1=0$, $D_2=1$, $D_3=2$, $D_4=9$, $D_5=44$. Learn these.
5. **Exactly** $k$ right: choose them, the others all wrong: $\binom nkD_{n-k}$.

**⭐ Result**

$$\boxed{D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\frac1{3!}+\dots\pm\frac1{n!}\right)\qquad D_n=(n-1)(D_{n-1}+D_{n-2})}$$

**🔍 Test it**

$D_3$: from ABC: BCA and CAB: $2$. Formula: $6(1-1+\frac12-\frac16)=2$. Correct.

**⚠️ A common wrong idea**

"Exactly $n-1$ letters right." Impossible: then the last one is right too: $D_1=0$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is "all wrong" the opposite of "all right"?

*Answer:* No. The opposite of "all right" is "at least one wrong".

**Step 1 (easy).** $5$ letters: in how many ways exactly two are right?

*Answer:* $\binom52D_3=10\cdot2=\mathbf{20}$.

**Step 2 (medium).** $5$ letters: at least one is right?

*Answer:* $120-44=\mathbf{76}$.

**Step 3 (hard).** How many numbers from $1$ to $1000$ are divisible by none of $2$, $3$, $5$?

*Answer:* $1000-(500+333+200)+(166+100+66)-33=\mathbf{266}$.

</details>

🎯 **More of this kind:** [P36](./03-practice.md#p36--matching-counting) · [A1](./02-solved-numericals.md#a1--nobody-gets-the-right-one)

---

<a id="l12"></a>
## 12. What sits inside a number

![12. What sits inside a number](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$360=2^3\cdot3^2\cdot5$. Every divisor is made of these bricks: how many twos ($0$ to $3$), how many threes ($0$ to $2$), how many fives ($0$ or $1$)? $4\cdot3\cdot2=24$ divisors, without finding one.


**🤔 Think**

1. $N=p^aq^b\cdots$: divisors $(a+1)(b+1)\cdots$. Perfect squares among them: only even exponents.
2. Sum of divisors: $(1+p+\dots+p^a)(1+q+\dots+q^b)\cdots$
3. Power of $p$ in $n!$: every multiple of $p$ gives one, every multiple of $p^2$ one more: $\left[\frac np\right]+\left[\frac n{p^2}\right]+\cdots$
4. Zeros at the end of $n!$: pairs $2\cdot5$; fives are rarer: count the fives.
5. Sum of all numbers from given digits: each digit stands at each place equally often.
6. Digits in rising order: choosing them is enough: $\binom9r$.

**⭐ Result**

$$\boxed{\text{divisors }(a+1)(b+1)\cdots\qquad\text{power of }p\text{ in }n!:\ \left[\frac np\right]+\left[\frac n{p^2}\right]+\cdots}$$

**🔍 Test it**

$12=2^2\cdot3$: $3\cdot2=6$: $1,2,3,4,6,12$. Correct.

**⚠️ A common wrong idea**

Zeros of $100!$: "$\frac{100}{10}=10$". Fives come also from $5,15,25,\ldots$, and $25$ gives two: $20+4=24$.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which numbers have an odd number of divisors?

*Answer:* Perfect squares: all exponents are even, so all factors $(a+1)$ are odd.

**Step 1 (easy).** How many divisors has $720$, and how many of them are odd?

*Answer:* $2^4\cdot3^2\cdot5$: $5\cdot3\cdot2=\mathbf{30}$. Odd (no $2$): $\mathbf6$.

**Step 2 (medium).** Sum of all four-digit numbers with the digits $1,2,3,4$ (each once)?

*Answer:* Each digit $6$ times at each place: $6\cdot10\cdot1111=\mathbf{66\thinspace660}$.

**Step 3 (hard).** With how many zeros does $\frac{200!}{100!}$ end?

*Answer:* Fives: $(40+8+1)-(20+4)=25$. Twos are many more. $\mathbf{25}$.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12--divisors) · [M13](./02-solved-numericals.md#m13--zeros-at-the-end) · [M14](./02-solved-numericals.md#m14--sum-of-all-numbers) · [P29](./03-practice.md#p29--perfect-squares) · [P34](./03-practice.md#p34--sum-of-numbers) · [P39](./03-practice.md#p39--digits-in-rising-order) · [P40](./03-practice.md#p40--number-of-zeros) · [A5](./02-solved-numericals.md#a5--numbers-divisible-by-three) · [A11](./02-solved-numericals.md#a11--mind-the-borders) · [A13](./02-solved-numericals.md#a13--highest-power) · [A15](./02-solved-numericals.md#a15--sum-of-products)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
