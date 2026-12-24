# Permutations and Combinations — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** people, books and letters in different envelopes are always different; balls called "identical" are not. "Row" has two ends, "round table" has none.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Two steps · [B2](#b2) Or · [B3](#b3) Factorials · [B4](#b4) Three-digit numbers · [B5](#b5) Repetition allowed · [B6](#b6) Arranging in a row · [B7](#b7) Arranging some of them · [B8](#b8) Choosing · [B9](#b9) Word with equal letters · [B10](#b10) Round table · [B11](#b11) Handshakes · [B12](#b12) Diagonals · [B13](#b13) Subsets · [B14](#b14) Symmetry · [B15](#b15) Committee

**🟡 Medium** — [M1](#m1) Even numbers with zero · [M2](#m2) Never together · [M3](#m3) Always together · [M4](#m4) At least two women · [M5](#m5) Rank of a word · [M6](#m6) Committee with conditions · [M7](#m7) Points and lines · [M8](#m8) Identical balls · [M9](#m9) Different prizes · [M10](#m10) Groups · [M11](#m11) Alternating · [M12](#m12) Divisors · [M13](#m13) Zeros at the end · [M14](#m14) Sum of all numbers · [M15](#m15) Choosing from equal letters

**🔴 Advanced** — [A1](#a1) Nobody gets the right one · [A2](#a2) Paths on a grid · [A3](#a3) Equation with limits · [A4](#a4) Statements about binomial coefficients · [A5](#a5) Numbers divisible by three · [A6](#a6) Couples at a round table · [A7](#a7) Necklace · [A8](#a8) Matching: distributions · [A9](#a9) Grid rectangles · [A10](#a10) Greatest number of crossings · [A11](#a11) Mind the borders · [A12](#a12) Selecting without neighbours · [A13](#a13) Highest power · [A14](#a14) Onto functions · [A15](#a15) Sum of products

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Two steps

![B1 Two steps](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A shop has $4$ kinds of soup and $5$ main courses. How many menus of one soup and one main course are there?

**Step 1.** First step $4$ ways, then $5$ ways each time: multiply.

**✅ Answer.** $20$

</details>

---

<a id="b2"></a>
### B2 · Or

![B2 Or](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $6$ trains and $3$ flights go from Delhi to Mumbai. In how many ways can you travel (one way)?

**Step 1.** Train **or** flight: add.

**✅ Answer.** $9$

</details>

---

<a id="b3"></a>
### B3 · Factorials

![B3 Factorials](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\dfrac{8!}{6!}$ and $\dfrac{7!}{3!\thinspace 4!}$.

**Step 1.** $8\cdot7$.

**Step 2.** $\dfrac{7\cdot6\cdot5}{6}$.

**✅ Answer.** $56$ and $35$

</details>

---

<a id="b4"></a>
### B4 · Three-digit numbers

![B4 Three-digit numbers](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many three-digit numbers with different digits can be made from $1,2,3,4,5$?

**Step 1.** $5$ choices, then $4$, then $3$.

**✅ Answer.** $60$

</details>

---

<a id="b5"></a>
### B5 · Repetition allowed

![B5 Repetition allowed](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many three-digit numbers can be made from $1,2,3,4,5$ if digits may repeat?

**Step 1.** $5$ choices at each place.

**✅ Answer.** $125$

</details>

---

<a id="b6"></a>
### B6 · Arranging in a row

![B6 Arranging in a row](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can $6$ people stand in a row?

**Step 1.** $6!$

**✅ Answer.** $720$

</details>

---

<a id="b7"></a>
### B7 · Arranging some of them

![B7 Arranging some of them](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can president, secretary and treasurer be chosen from $8$ people?

**Step 1.** The posts are different: order counts. ${}^8P_3=8\cdot7\cdot6$.

**✅ Answer.** $336$

</details>

---

<a id="b8"></a>
### B8 · Choosing

![B8 Choosing](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can $3$ students be chosen from $8$?

**Step 1.** No order: $\binom83=\dfrac{336}{3!}$.

**✅ Answer.** $56$

</details>

---

<a id="b9"></a>
### B9 · Word with equal letters

![B9 Word with equal letters](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many different arrangements has the word BALLOON?

**Step 1.** $7$ letters, L twice, O twice: $\dfrac{7!}{2!\thinspace 2!}$.

**✅ Answer.** $1260$

</details>

---

<a id="b10"></a>
### B10 · Round table

![B10 Round table](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can $6$ people sit around a round table?

**Step 1.** Turning the table changes nothing. Fix one person: $5!$.

**✅ Answer.** $120$

</details>

---

<a id="b11"></a>
### B11 · Handshakes

![B11 Handshakes](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $12$ people all shake hands with each other once. How many handshakes?

**Step 1.** Each pair once: $\binom{12}2$.

**✅ Answer.** $66$

</details>

---

<a id="b12"></a>
### B12 · Diagonals

![B12 Diagonals](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many diagonals has a decagon ($10$ corners)?

**Step 1.** All connecting lines minus the sides: $\binom{10}2-10$.

**✅ Answer.** $35$

</details>

---

<a id="b13"></a>
### B13 · Subsets

![B13 Subsets](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many subsets has a set of $7$ elements? How many of them have exactly $2$ elements?

**Step 1.** Each element in or out: $2^7$.

**Step 2.** $\binom72$.

**✅ Answer.** $128$; $21$

</details>

---

<a id="b14"></a>
### B14 · Symmetry

![B14 Symmetry](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\binom n8=\binom n6$. Find $n$ and $\binom n2$.

**Step 1.** $\binom nr=\binom n{n-r}$: $8+6=n$.

**✅ Answer.** $14$; $91$

</details>

---

<a id="b15"></a>
### B15 · Committee

![B15 Committee](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A committee of $2$ men and $3$ women is chosen from $5$ men and $6$ women. In how many ways?

**Step 1.** $\binom52\cdot\binom63=10\cdot20$.

**✅ Answer.** $200$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Even numbers with zero

![M1 Even numbers with zero](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many even four-digit numbers with different digits can be made from $0,1,2,3,4,5$?

> [!TIP]
> 🧭 **Think first.** Two places have conditions: the first is not $0$, the last is even. Treat last digit $0$ separately.

**Step 1.** Last digit $0$: $5\cdot4\cdot3=60$.

**Step 2.** Last digit $2$ or $4$: first digit $4$ ways (no $0$), then $4\cdot3$: $2\cdot4\cdot12=96$.

**✅ Answer.** $156$

> [!WARNING]
> **Trap.** Counting numbers that begin with $0$.

</details>

---

<a id="m2"></a>
### M2 · Never together

![M2 Never together](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can $5$ boys and $3$ girls stand in a row so that no two girls are next to each other?

> [!TIP]
> 🧭 **Think first.** First the boys. Then put the girls into the gaps.

**Step 1.** Boys: $5!=120$. This makes $6$ gaps (ends too).

**Step 2.** Girls: $6\cdot5\cdot4=120$.

**✅ Answer.** $14400$

> [!WARNING]
> **Trap.** Calculating 'all minus all three together'. That still allows two girls together.

</details>

---

<a id="m3"></a>
### M3 · Always together

![M3 Always together](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many arrangements of the letters of DAUGHTER are the vowels together?

> [!TIP]
> 🧭 **Think first.** Tie the vowels A, U, E into one parcel.

**Step 1.** Parcel and $5$ other letters: $6!$.

**Step 2.** Inside the parcel: $3!$.

**✅ Answer.** $4320$

> [!WARNING]
> **Trap.** Forgetting to arrange inside the parcel.

</details>

---

<a id="m4"></a>
### M4 · At least two women

![M4 At least two women](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A team of $5$ is chosen from $6$ men and $4$ women with at least $2$ women. In how many ways?

> [!TIP]
> 🧭 **Think first.** Add the cases, or subtract the unwanted ones.

**Step 1.** All: $\binom{10}5=252$. No woman: $\binom65=6$. One woman: $4\binom64=60$.

**Step 2.** $252-66$.

**✅ Answer.** $186$

> [!WARNING]
> **Trap.** Choosing $2$ women first and then any $3$: $\binom42\binom83$ counts teams several times.

</details>

---

<a id="m5"></a>
### M5 · Rank of a word

![M5 Rank of a word](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The letters of the word MOTHER are arranged like in a dictionary. What is the rank of MOTHER?

> [!TIP]
> 🧭 **Think first.** Alphabetical order: E, H, M, O, R, T. Count all words that come before.

**Step 1.** First letter E or H: $2\cdot5!=240$. Then M; second letter E or H: $2\cdot4!=48$. Then O.

**Step 2.** Third letter before T: E, H, R: $3\cdot3!=18$. Then T; fourth letter E before H: $2!=2$. Then H, E, R: nothing before.

**✅ Answer.** $240+48+18+2+1=309$

> [!WARNING]
> **Trap.** Forgetting to add $1$ for the word itself.

</details>

---

<a id="m6"></a>
### M6 · Committee with conditions

![M6 Committee with conditions](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** From $8$ people a committee of $4$ is formed. A and B refuse to serve together. In how many ways?

> [!TIP]
> 🧭 **Think first.** All minus those with both.

**Step 1.** $\binom84=70$. With A and B: $\binom62=15$.

**✅ Answer.** $55$

> [!WARNING]
> **Trap.** Subtracting only $1$.

</details>

---

<a id="m7"></a>
### M7 · Points and lines

![M7 Points and lines](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $12$ points lie in a plane, $5$ of them on one line, otherwise no three on a line. How many lines and how many triangles do they give?

> [!TIP]
> 🧭 **Think first.** Count as if nothing were special, then repair.

**Step 1.** Lines: $\binom{12}2-\binom52+1=66-10+1$.

**Step 2.** Triangles: $\binom{12}3-\binom53=220-10$.

**✅ Answer.** $57$ lines, $210$ triangles

> [!WARNING]
> **Trap.** Forgetting to add the one common line again.

</details>

---

<a id="m8"></a>
### M8 · Identical balls

![M8 Identical balls](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can $10$ identical balls be put into $4$ different boxes (a) without condition (b) with no box empty?

> [!TIP]
> 🧭 **Think first.** Stars and bars: $10$ balls and $3$ walls.

**Step 1.** (a) $\binom{10+3}3$.

**Step 2.** (b) First one ball into each box, $6$ remain: $\binom{6+3}3$.

**✅ Answer.** $286$; $84$

> [!WARNING]
> **Trap.** Using $4^{10}$. That is for **different** balls.

</details>

---

<a id="m9"></a>
### M9 · Different prizes

![M9 Different prizes](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can $5$ different prizes be given to $3$ students so that each student gets at least one?

> [!TIP]
> 🧭 **Think first.** Every prize chooses a student: $3^5$. Then inclusion–exclusion for students without a prize.

**Step 1.** $3^5-3\cdot2^5+3\cdot1^5=243-96+3$.

**✅ Answer.** $150$

> [!WARNING]
> **Trap.** Giving one prize to each first ($60$) and the rest freely ($9$): $540$ counts the same result several times. A poster has this mistake.

</details>

---

<a id="m10"></a>
### M10 · Groups

![M10 Groups](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In how many ways can $12$ different books be divided (a) into three parcels of $4$ for A, B, C (b) into three equal heaps?

> [!TIP]
> 🧭 **Think first.** Do the parcels have names?

**Step 1.** (a) $\dfrac{12!}{(4!)^3}$.

**Step 2.** (b) The heaps have no names: divide by $3!$.

**✅ Answer.** (a) $34650$ (b) $5775$

> [!WARNING]
> **Trap.** Not dividing by $3!$ in (b).

</details>

---

<a id="m11"></a>
### M11 · Alternating

![M11 Alternating](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $4$ boys and $4$ girls stand in a row, boys and girls alternating. In how many ways? And around a round table?

> [!TIP]
> 🧭 **Think first.** In a row there are two patterns. At a round table first fix one boy.

**Step 1.** Row: $2\cdot4!\cdot4!$.

**Step 2.** Table: boys $3!$, girls into the $4$ gaps: $4!$.

**✅ Answer.** $1152$; $144$

> [!WARNING]
> **Trap.** Forgetting the factor $2$ in the row.

</details>

---

<a id="m12"></a>
### M12 · Divisors

![M12 Divisors](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many divisors has $720$? How many of them are even?

> [!TIP]
> 🧭 **Think first.** $720=2^4\cdot3^2\cdot5$. A divisor chooses its exponents.

**Step 1.** $5\cdot3\cdot2=30$.

**Step 2.** Even: exponent of $2$ is $1$ to $4$: $4\cdot3\cdot2$.

**✅ Answer.** $30$; $24$

> [!WARNING]
> **Trap.** Multiplying the exponents themselves: $4\cdot2\cdot1$.

</details>

---

<a id="m13"></a>
### M13 · Zeros at the end

![M13 Zeros at the end](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** With how many zeros does $100!$ end?

> [!TIP]
> 🧭 **Think first.** A zero needs a $2$ and a $5$. There are fewer fives.

**Step 1.** $\left[\dfrac{100}5\right]+\left[\dfrac{100}{25}\right]=20+4$.

**✅ Answer.** $24$

> [!WARNING]
> **Trap.** Forgetting that $25,50,75,100$ give two fives each.

</details>

---

<a id="m14"></a>
### M14 · Sum of all numbers

![M14 Sum of all numbers](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the sum of all four-digit numbers made from $1,2,3,4$ without repetition.

> [!TIP]
> 🧭 **Think first.** In how many numbers does each digit stand at a fixed place?

**Step 1.** $3!=6$ times each: each place contributes $6(1+2+3+4)=60$.

**Step 2.** $60\cdot1111$.

**✅ Answer.** $66660$

> [!WARNING]
> **Trap.** Adding only the units place.

</details>

---

<a id="m15"></a>
### M15 · Choosing from equal letters

![M15 Choosing from equal letters](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many four-letter words (with or without meaning) can be made from the letters of EXAMINATION?

> [!TIP]
> 🧭 **Think first.** A, I, N occur twice; E, X, M, T, O once. Split by the pattern of the four letters.

**Step 1.** All different: $8\cdot7\cdot6\cdot5=1680$.

**Step 2.** One pair: $3\cdot\binom72\cdot\dfrac{4!}{2!}=756$.

**Step 3.** Two pairs: $\binom32\cdot\dfrac{4!}{2!\thinspace 2!}=18$.

**✅ Answer.** $2454$

> [!WARNING]
> **Trap.** Using $\dfrac{11!}{\dots}$. That arranges **all** letters.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Nobody gets the right one

![A1 Nobody gets the right one](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Five letters are put at random into five addressed envelopes. In how many ways is **no** letter in the right envelope? In how many ways is exactly one right?

> [!TIP]
> 🧭 **Think first.** Derangements by inclusion–exclusion.

**Step 1.** $D_5=5!\left(1-1+\dfrac12-\dfrac16+\dfrac1{24}-\dfrac1{120}\right)=44$.

**Step 2.** Exactly one: choose it ($5$), the other four all wrong: $D_4=9$.

**✅ Answer.** $44$; $45$

> [!WARNING]
> **Trap.** Taking $4^5$ or $5!-1$.

</details>

---

<a id="a2"></a>
### A2 · Paths on a grid

![A2 Paths on a grid](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* You walk from $(0,0)$ to $(6,4)$ on a grid, only right or up. How many ways are there? How many go through $(3,2)$? The figure shows one path. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** A path is a word with $6$ R and $4$ U.

**Step 1.** $\binom{10}4=210$.

**Step 2.** $\binom52\cdot\binom52$.

**✅ Answer.** $210$; $100$

> [!WARNING]
> **Trap.** Adding the two parts instead of multiplying.

</details>

---

<a id="a3"></a>
### A3 · Equation with limits

![A3 Equation with limits](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the number of integer solutions of $x+y+z=15$ with $1\le x,y,z\le6$.

> [!TIP]
> 🧭 **Think first.** First subtract the lower limits. Then remove solutions that are too large.

**Step 1.** $x'+y'+z'=12$ with $0\le x',y',z'\le5$: $\binom{14}2=91$ without the upper limit.

**Step 2.** One variable $\ge6$: $3\binom82=84$. Two variables $\ge6$: $3\binom22=3$.

**Step 3.** $91-84+3$.

**✅ Answer.** $10$

> [!WARNING]
> **Trap.** Forgetting to add the case of two large variables.

</details>

---

<a id="a4"></a>
### A4 · Statements about binomial coefficients

![A4 Statements about binomial coefficients](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* Which are true for $1\le r\le n$?<br>(A) $\binom nr+\binom n{r-1}=\binom{n+1}r$<br>(B) $r\binom nr=n\binom{n-1}{r-1}$<br>(C) ${}^nP_r=r\cdot{}^nC_r$<br>(D) $\binom n0+\binom n1+\dots+\binom nn=2^n$

> [!TIP]
> 🧭 **Think first.** Test with $n=3$, $r=2$ or count in two ways.

**Step 1.** **(A) true.** Pascal: the new element is in or not.

**Step 2.** **(B) true.** Team with a captain.

**Step 3.** **(C) false.** It is $r!\cdot{}^nC_r$.

**Step 4.** **(D) true.** All subsets.

**✅ Answer.** (A), (B), (D)

> [!WARNING]
> **Trap.** Reading $r$ and $r!$ as the same.

</details>

---

<a id="a5"></a>
### A5 · Numbers divisible by three

![A5 Numbers divisible by three](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many five-digit numbers divisible by $3$ can be made from $0,1,2,3,4,5$ without repetition?

> [!TIP]
> 🧭 **Think first.** Sum of the digits divisible by $3$. All six digits add up to $15$: leave out $0$ or $3$.

**Step 1.** Without $0$: $1,2,3,4,5$: $5!=120$.

**Step 2.** Without $3$: $0,1,2,4,5$: $4\cdot4!=96$.

**✅ Answer.** $216$

> [!WARNING]
> **Trap.** Counting $5!$ in the second case too.

</details>

---

<a id="a6"></a>
### A6 · Couples at a round table

![A6 Couples at a round table](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Four married couples sit around a round table. In how many ways (a) if every couple sits together (b) if no restriction holds for couples but men and women alternate?

> [!TIP]
> 🧭 **Think first.** (a) Four parcels in a circle. (b) Fix one man.

**Step 1.** (a) $3!\cdot2^4$.

**Step 2.** (b) $3!\cdot4!$.

**✅ Answer.** (a) $96$ (b) $144$

> [!WARNING]
> **Trap.** Using $4!$ for the parcels in a circle.

</details>

---

<a id="a7"></a>
### A7 · Necklace

![A7 Necklace](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* In how many ways can $6$ different beads be strung on a ring (it can be turned over)? How many different rings are there with $3$ red and $3$ blue beads?

> [!TIP]
> 🧭 **Think first.** Different beads: circle, then halve. Equal beads: draw them, no formula works.

**Step 1.** $\dfrac{5!}2=60$.

**Step 2.** Gaps between the red beads add up to $3$ blue ones: $3+0+0$, $2+1+0$, $1+1+1$: up to turning and flipping three patterns.

**✅ Answer.** $60$; $3$

> [!WARNING]
> **Trap.** Using $\dfrac{5!}{3!\thinspace 3!}$. It is not even an integer: $\dfrac{10}3$. A poster gives $20$.

</details>

---

<a id="a8"></a>
### A8 · Matching: distributions

![A8 Matching: distributions](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* $5$ objects are put into $3$ boxes. Match.
>
> | Objects and boxes | Number |
> |---|---|
> | (P) different objects, different boxes | (1) $21$ |
> | (Q) equal objects, different boxes | (2) $5$ |
> | (R) equal objects, equal boxes | (3) $6$ |
> | (S) equal objects, different boxes, none empty | (4) $243$ |

> [!TIP]
> 🧭 **Think first.** Boxes may be empty except in S.

**Step 1.** P: $3^5$. Q: $\binom72$. S: $\binom42$.

**Step 2.** R: $5$, $4+1$, $3+2$, $3+1+1$, $2+2+1$.

**✅ Answer.** P→4, Q→1, R→2, S→3

> [!WARNING]
> **Trap.** Using stars and bars for equal boxes.

</details>

---

<a id="a9"></a>
### A9 · Grid rectangles

![A9 Grid rectangles](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many rectangles are on a chessboard ($8\times8$)? How many of them are squares?

> [!TIP]
> 🧭 **Think first.** A rectangle is given by two of $9$ vertical and two of $9$ horizontal lines.

**Step 1.** $\binom92^2=36^2$.

**Step 2.** Squares: $8^2+7^2+\dots+1^2$.

**✅ Answer.** $1296$; $204$

> [!WARNING]
> **Trap.** Counting only the $64$ small squares.

</details>

---

<a id="a10"></a>
### A10 · Greatest number of crossings

![A10 Greatest number of crossings](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $10$ points lie on a circle, all are joined. In how many points inside do the chords cross at most? How many triangles have their corners in these $10$ points but share no side with the decagon?

> [!TIP]
> 🧭 **Think first.** Each crossing belongs to exactly four points.

**Step 1.** $\binom{10}4=210$.

**Step 2.** Triangles: all $120$; with exactly one side $10\cdot6=60$; with two sides $10$.

**✅ Answer.** $210$; $50$

> [!WARNING]
> **Trap.** Counting pairs of chords. Most pairs do not cross inside.

</details>

---

<a id="a11"></a>
### A11 · Mind the borders

![A11 Mind the borders](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many numbers greater than $1000$ but at most $4000$ can be made from $0,1,2,3,4$ with repetition?

> [!TIP]
> 🧭 **Think first.** Four digits, first digit $1,2,3$, plus the border case.

**Step 1.** First digit $1,2,3$: $3\cdot5^3=375$. This contains $1000$ itself: $374$.

**Step 2.** $4000$ is allowed: $+1$.

**✅ Answer.** $375$

> [!WARNING]
> **Trap.** Overlooking the borders $1000$ and $4000$.

</details>

---

<a id="a12"></a>
### A12 · Selecting without neighbours

![A12 Selecting without neighbours](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* In how many ways can $4$ of $12$ books on a shelf be chosen so that no two of them stand side by side?

> [!TIP]
> 🧭 **Think first.** Look at the $8$ books that stay. They make gaps.

**Step 1.** $8$ books: $9$ gaps, choose $4$: $\binom94$.

**✅ Answer.** $126$

> [!WARNING]
> **Trap.** Subtracting from $\binom{12}4$ case by case.

</details>

---

<a id="a13"></a>
### A13 · Highest power

![A13 Highest power](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the greatest $n$ with $12^n\mid50!$.

> [!TIP]
> 🧭 **Think first.** $12=2^2\cdot3$. Count twos and threes.

**Step 1.** Twos: $25+12+6+3+1=47$, gives $23$ pairs.

**Step 2.** Threes: $16+5+1=22$.

**✅ Answer.** $22$

> [!WARNING]
> **Trap.** Dividing by $12$ again and again. That works only for primes.

</details>

---

<a id="a14"></a>
### A14 · Onto functions

![A14 Onto functions](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $A=\lbrace 1,\dots,6\rbrace$. How many functions $f:A\to A$ satisfy $f(x)\ge x$ for all $x$? How many of these are one-one?

> [!TIP]
> 🧭 **Think first.** $f(6)$ has one choice, $f(5)$ two, …

**Step 1.** $1\cdot2\cdot3\cdot4\cdot5\cdot6$.

**Step 2.** One-one: $f(6)=6$, then $f(5)=5$, and so on.

**✅ Answer.** $720$; $1$

> [!WARNING]
> **Trap.** Multiplying in the one-one case as well.

</details>

---

<a id="a15"></a>
### A15 · Sum of products

![A15 Sum of products](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\displaystyle\sum_{k=0}^{5}\binom5k\binom7{5-k}$.

> [!TIP]
> 🧭 **Think first.** Read it as choosing people from two groups.

**Step 1.** $5$ men, $7$ women, choose $5$ people: $k$ men and $5-k$ women.

**✅ Answer.** $\binom{12}5=792$

> [!WARNING]
> **Trap.** Calculating all six products. Correct, but slow.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
