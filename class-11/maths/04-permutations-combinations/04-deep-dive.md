# Permutations and Combinations — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $n!=1\cdot2\cdots n$ with $0!=1$, and $\binom nr=\dfrac{n!}{r!\thinspace(n-r)!}$ is also written $^nC_r$.

> 🎮 **Play the chapter:** [The circus of orders](https://namansinghpatel.github.io/JEE-Forge/play/counting.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [And means times](#1-six-questions-before-you-cal)
2. [Everybody in a row](#8-dividing-equally-often)
3. [The line in the dictionary](#4-rank-of-a-word-step-by-step)
4. [Choose, but count once](#3-why-choose-first-then-the-re)
5. [Two stories, one number](#2-double-counting-two-ways-one)
6. [Stars and walls](#5-upper-limits-with-stars-and)
7. [Round and round](#6-necklaces-with-equal-beads)
8. [Walks are words](#7-paths-and-forbidden-points)
9. [Pairs under the stars](#9-how-astronomers-use-counting)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-six-questions-before-you-cal"></a>
## 🤿 1. And means times

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** counting on your fingers.<br>
**The next question:** how do I count things that I cannot write down one by one?

🎬 The red ball walks through the tree. It reaches six ends.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Three ways, then two">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Multiplication and addition">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Build the thing step by step, as if you were really doing it.

**Step 2.** Step 1 **and then** step 2: multiply the numbers of ways.

**Step 3.** **Either** this case **or** that case (never both): add.

**Step 4.** Begin with the step that has the strictest rule.

**Step 5.** "At least one": often the **opposite** is much shorter: all minus none.

**⭐ Result.** and: $\times\qquad$ or: $+\qquad$ at least one: all $-$ none

**📎 Also useful.**

**Six questions before you calculate:**

1. Are the things different or identical?
2. Does the order count?
3. May things repeat?
4. Are the places or groups named?
5. Row or circle?
6. Is there a condition? Then start there, or count the opposite.

- $n$ steps with $k$ ways each: $k^n$.
- **Divisors** of $2^a3^b5^c$: $(a+1)(b+1)(c+1)$, because each power is chosen from $0$ to $a$, …
- **Zeros at the end** of $n!$: count the fives: $\left[\frac n5\right]+\left[\frac n{25}\right]+\dots$
- Sum of all numbers from given digits: each digit stands equally often at each place.

</details>

> 🟡 **Key idea:** Describe in words how you build one result. The numbers come by themselves.

> 🟢 **Tip:** Try the same question with small numbers ($3$ instead of $8$) and write the list. If your formula gives the right number there, trust it.

> 🔴 **Careful:** The first digit is not $0$.



### ✋ Your turn

How many even three-digit numbers have three different digits?

<details><summary>💡 Hint</summary>

Two cases: last digit $0$ or not.

</details>

<details><summary>✅ Answer</summary>

$9\cdot8+4\cdot8\cdot8=72+256=\mathbf{328}$.

</details>

### 🎓 Exam level

How many four-digit numbers contain the digit $7$ at least once?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The opposite.

</details>

<details><summary>✅ <b>Solution</b></summary>

**All:** $9000$. **Without $7$:** $8\cdot9\cdot9\cdot9=5832$.

$9000-5832=\mathbf{3168}$.

**🔍 Test.** Two digits: $90-8\cdot9=18$: the ten from $70$ to $79$ and $17,27,\dots,97$ without $77$: $10+8=18$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B13](./02-solved-numericals.md#b13) · [M1](./02-solved-numericals.md#m1) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A5](./02-solved-numericals.md#a5) · [A13](./02-solved-numericals.md#a13) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P5](./03-practice.md#p5) · [P7](./03-practice.md#p7) · [P11](./03-practice.md#p11) · [P14](./03-practice.md#p14) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P25](./03-practice.md#p25) · [P29](./03-practice.md#p29) · [P34](./03-practice.md#p34) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Most steps are of one kind: put different things in order.

---

<a id="8-dividing-equally-often"></a>
## 🤿 2. Everybody in a row

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** multiply step by step.<br>
**The next question:** how many orders are there, and what if some letters are equal?

🎬 Three balls go through all six orders.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Three letters change places">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Permutations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** First place: $n$ ways. Second: $n-1$. … So $n!$ orders.

**Step 2.** Only $r$ places: stop earlier: $^nP_r=\dfrac{n!}{(n-r)!}$.

**Step 3.** **Equal letters:** exchanging them gives nothing new. Divide by $r!$ for each group.

**Step 4.** **Together:** tie them to one parcel, arrange, then arrange **inside** the parcel.

**Step 5.** **No two together:** first place the others, then choose gaps ($n$ things have $n+1$ gaps).

**⭐ Result.** $\dfrac{n!}{p!\thinspace q!}\qquad$ together: tie $\qquad$ apart: gaps

**📎 Also useful.**

**Dividing equally often.** An idea that replaces many cases: in how many arrangements of $6$ people does A stand **before** B? In exactly half: $\dfrac{6!}2=360$. Exchange A and B: every good arrangement belongs to one bad one.

Three people A, B, C in this order (not necessarily next to each other): $\dfrac{6!}{3!}$.

"The vowels in alphabetical order": divide by the factorial of the number of vowels.

- **Nobody gets his own** (derangement): $D_n=n!\left(1-\dfrac1{1!}+\dfrac1{2!}-\dfrac1{3!}+\dots\pm\dfrac1{n!}\right)$: $D_2=1$, $D_3=2$, $D_4=9$, $D_5=44$.
- Alternating boys and girls ($n$ and $n$): $2\cdot n!\cdot n!$. With $n$ and $n+1$: $n!\thinspace(n+1)!$.

</details>

> 🟡 **Key idea:** Parcel for "together", gaps for "apart".

> 🟢 **Tip:** Two things apart: all minus together.

> 🔴 **Careful:** "Not all together" is not the same as "no two together".



### ✋ Your turn

$4$ boys and $3$ girls stand in a row, no two girls next to each other. How many ways?

<details><summary>💡 Hint</summary>

Five gaps.

</details>

<details><summary>✅ Answer</summary>

$4!\cdot5\cdot4\cdot3=\mathbf{1440}$.

</details>

### 🎓 Exam level

In how many orders of the letters of SERIES do the two S not stand side by side?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

All minus together.

</details>

<details><summary>✅ <b>Solution</b></summary>

**All:** $\dfrac{6!}{2!\thinspace2!}=180$.

**SS as a parcel:** $5$ things with two E: $\dfrac{5!}{2!}=60$.

$180-60=\mathbf{120}$.

**🔍 Test.** With gaps: the other four letters $\dfrac{4!}{2!}=12$ ways, two of five gaps: $10$. $12\cdot10=120$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B9](./02-solved-numericals.md#b9) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M11](./02-solved-numericals.md#m11) · [A1](./02-solved-numericals.md#a1) · [P3](./03-practice.md#p3) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P33](./03-practice.md#p33) · [P41](./03-practice.md#p41) · [JM9](./06-iit-jee.md#jm9) · [JA3](./06-iit-jee.md#ja3) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** All words in a list, like in a dictionary. On which line stands ours?

---

<a id="4-rank-of-a-word-step-by-step"></a>
## 🤿 3. The line in the dictionary

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** orders of letters.<br>
**The next question:** at which place does a word stand if all its orders are sorted alphabetically?

<img src="./assets/deep/depth3.webp" width="600" alt="3. Rank of a word">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write the letters in alphabetical order.

**Step 2.** Go through the word from left to right. Ask: which **smaller** letters are still left?

**Step 3.** Each of them opens a whole block of words **before** ours: number of smaller letters $\times$ orders of the rest.

**Step 4.** Cross out the letter you used and go on.

**Step 5.** Add all blocks. Our word is the next one: $+1$.

**⭐ Result.** rank $=$ (words before) $+1$

**📎 Also useful.**

MOTHER, alphabetical: E H M O R T.

| Place | Letter | Smaller letters left | Words before |
|---|---|---|---|
| 1 | M | E, H | $2\cdot5!=240$ |
| 2 | O | E, H | $2\cdot4!=48$ |
| 3 | T | E, H, R | $3\cdot3!=18$ |
| 4 | H | E | $1\cdot2!=2$ |
| 5 | E | – | $0$ |

Sum $308$, so the rank is $309$.

- **Backwards** ("which word is number $n$?"): subtract whole blocks until the number fits into one.

</details>

> 🟡 **Key idea:** Before our word stand all words that begin with a smaller letter.

> 🟢 **Tip:** The rank can never be larger than the number of all orders. Quick check.

> 🔴 **Careful:** With equal letters count different smaller letters once each, and divide by the factorials of the equal letters that are **left** each time.



### ✋ Your turn

Rank of BAD among all orders of its letters?

<details><summary>💡 Hint</summary>

ABD, ADB, …

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$.

</details>

### 🎓 Exam level

Find the rank of INDIA.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

A, D, I, I, N. Equal letters!

</details>

<details><summary>✅ <b>Solution</b></summary>

**I first:** before come A… and D…: rest with two I: $\dfrac{4!}{2!}=12$ each: $24$.

**N:** smaller A, D, I: rest all different: $3\cdot3!=18$.

**D:** smaller A: $2!=2$. **I:** smaller A: $1$.

$24+18+2+1+1=\mathbf{46}$.

**🔍 Test.** All orders: $\dfrac{5!}{2!}=60$. INDIA starts with I and then N: in the second half. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [P26](./03-practice.md#p26) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Often the order does not matter at all. A team is a team.

---

<a id="3-why-choose-first-then-the-re"></a>
## 🤿 4. Choose, but count once

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $^nP_r$.<br>
**The next question:** what changes when the order is not important?

🎬 Six orders run together into one and the same team.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Six orders, one team">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Combinations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Each team of $r$ people appears $r!$ times in the list of orders.

**Step 2.** So divide: $\binom nr=\dfrac{^nP_r}{r!}$.

**Step 3.** Choosing those who go is the same as choosing those who stay: $\binom nr=\binom n{n-r}$.

**Step 4.** "At least two women": add the cases $2$, $3$, $4$ women.

**Step 5.** **Never** choose two first and then the rest from all others: the same team would come out several times.

**⭐ Result.** $\binom nr=\dfrac{n!}{r!\thinspace(n-r)!}$

**📎 Also useful.**

**Why "choose first, then the rest" goes wrong.** Team of $5$ from $6$ men and $4$ women, at least $2$ women. The wrong way: $\binom42\cdot\binom83=336$. The right number is $186$.

The team with the women $A,B,C$ appears three times: $A,B$ first and $C$ later, or $A,C$ first, or $B,C$ first.

The same mistake with prizes: $5$ prizes, $3$ students, each at least one. Giving one to each and the other two freely ($60\cdot9=540$) is wrong. Right: $150$.

- **Handshakes** $\binom n2$, **diagonals** $\binom n2-n$.
- Points, $k$ of them on one line: triangles $\binom n3-\binom k3$, lines $\binom n2-\binom k2+1$.
- **Groups** of equal size without names: divide by the factorial of their number.
- Rectangles in a grid: two upright lines times two level lines.

</details>

> 🟡 **Key idea:** After choosing, ask: can the **same** result come out of different choices? Then you count too much.

> 🟢 **Tip:** $\binom nx=\binom ny$ means $x=y$ **or** $x+y=n$.

> 🔴 **Careful:** Different prizes, different jobs: then the order counts again.



### ✋ Your turn

Team of $5$ from $6$ men and $4$ women with exactly $2$ women?

<details><summary>💡 Hint</summary>

Two choices.

</details>

<details><summary>✅ Answer</summary>

$\binom42\binom63=6\cdot20=\mathbf{120}$.

</details>

### 🎓 Exam level

$12$ points, $5$ of them on one line, otherwise no three on a line. How many lines and how many triangles?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

All minus what does not count.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Lines:** $66-10+1=\mathbf{57}$.

**Triangles:** $220-10=\mathbf{210}$.

**🔍 Test.** Small case: $4$ points, $3$ on a line: lines $6-3+1=4$, triangles $4-1=3$. Draw it. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M4](./02-solved-numericals.md#m4) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M15](./02-solved-numericals.md#m15) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [A12](./02-solved-numericals.md#a12) · [A14](./02-solved-numericals.md#a14) · [P4](./03-practice.md#p4) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P15](./03-practice.md#p15) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P32](./03-practice.md#p32) · [P35](./03-practice.md#p35) · [P37](./03-practice.md#p37) · [P39](./03-practice.md#p39) · [P42](./03-practice.md#p42) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** The numbers $\binom nr$ have wonderful patterns. They can be proved with stories.

---

<a id="2-double-counting-two-ways-one"></a>
## 🤿 5. Two stories, one number

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $\binom nr$ as a number of teams.<br>
**The next question:** how do I prove identities without calculating?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Double counting">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Count the same things in two different ways. Both results must be equal.

**Step 2.** **Pascal:** the teams without person $X$ and the teams with $X$: $\binom nr=\binom{n-1}r+\binom{n-1}{r-1}$.

**Step 3.** **All subsets:** by size $\sum\binom nk$, or each element in or out: $2^n$.

**Step 4.** **Men and women:** choose $r$ people, sorted by the number of men.

**Step 5.** **Hockey stick:** sort the subsets by their largest number.

**⭐ Result.** count twice $\Rightarrow$ an identity for free

**📎 Also useful.**

| Identity | Story |
|---|---|
| $\sum_k\binom mk\binom n{r-k}=\binom{m+n}r$ | choose $r$ people from $m$ men and $n$ women |
| $\sum_k\binom nk^2=\binom{2n}n$ | the same with $r=m=n$ |
| $\sum_kk\binom nk=n2^{n-1}$ | any team with a captain: first the captain |
| $\binom rr+\binom{r+1}r+\dots+\binom nr=\binom{n+1}{r+1}$ | look at the largest chosen number |

</details>

> 🟡 **Key idea:** An exam sum with binomials: first look for a story, then calculate.

> 🟢 **Tip:** $\binom nk^2=\binom nk\binom n{n-k}$ opens the door to the men-and-women story.

> 🔴 **Careful:** The story must count **the same** things in both ways.



### ✋ Your turn

$\binom50^2+\binom51^2+\dots+\binom55^2$?

<details><summary>💡 Hint</summary>

$\binom{2n}n$.

</details>

<details><summary>✅ Answer</summary>

$\binom{10}5=\mathbf{252}$.

</details>

### 🎓 Exam level

Find $\binom33+\binom43+\binom53+\dots+\binom{10}3$ and $\sum_{k=1}^{10}k\binom{10}k$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Hockey stick. Captain.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\binom{11}4=\mathbf{330}$.

$10\cdot2^9=\mathbf{5120}$.

**🔍 Test.** Small case: $\binom33+\binom43=5=\binom54$. And $n=2$: $1\cdot2+2\cdot1=4=2\cdot2$. Right.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4) · [A15](./02-solved-numericals.md#a15) · [P28](./03-practice.md#p28) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Now identical things: balloons, coins, oranges.

---

<a id="5-upper-limits-with-stars-and"></a>
## 🤿 6. Stars and walls

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** choosing places.<br>
**The next question:** in how many ways can I share identical things?

🎬 Each position of the two walls is one way to share seven stars among three.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Seven stars and two walls">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Identical things">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $n$ identical things for $r$ people: put the things in a row and $r-1$ walls between them.

**Step 2.** A row of $n+r-1$ places. Choose the places of the walls.

**Step 3.** **Each at least one:** give one to everybody first, then share the rest.

**Step 4.** **Upper limit:** subtract the cases that break it (inclusion and exclusion).

**Step 5.** **Different** things for named people: each thing chooses: $r^n$.

**⭐ Result.** $x_1+\dots+x_r=n$ with $x_i\ge0$: $\binom{n+r-1}{r-1}$, with $x_i\ge1$: $\binom{n-1}{r-1}$

**📎 Also useful.**

**With an upper limit:** $x+y+z=15$, each from $1$ to $6$ (three dice with the sum $15$).

1. Take $1$ away from each: $x'+y'+z'=12$, $0\le x'\le5$.
2. Without the upper limit: $\binom{14}2=91$.
3. $x'\ge6$: take $6$ away, $\binom82=28$, three times: $84$.
4. Two of them $\ge6$: $\binom22=1$, three times: $3$.
5. $91-84+3=10$.

Shortcut by symmetry: replace each die by $7-x$. Sum $15$ becomes sum $6$: $\binom52=10$. Here no upper limit matters.

- $\le n$ instead of $=n$: add one more person who takes the rest.

</details>

> 🟡 **Key idea:** Identical things: stars and walls. Different things: each thing chooses.

> 🟢 **Tip:** A lower limit: subtract it at the beginning. An upper limit: inclusion and exclusion, or turn the numbers round.

> 🔴 **Careful:** Ask first: are the **things** identical? Are the **boxes** named?



### ✋ Your turn

$x+y+z=10$ with whole numbers $\ge0$. How many solutions?

<details><summary>💡 Hint</summary>

$\binom{12}2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{66}$.

</details>

### 🎓 Exam level

$x+y+z=10$, each from $0$ to $5$. How many solutions?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Subtract $x\ge6$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$66-3\cdot\binom62=66-45=\mathbf{21}$. (Two of them $\ge6$ is impossible.)

**🔍 Test.** Turn round: $5-x$ and so on have the sum $5$: $\binom72=21$. Right.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [A11](./02-solved-numericals.md#a11) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P36](./03-practice.md#p36) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** From the row to the circle.

---

<a id="6-necklaces-with-equal-beads"></a>
## 🤿 7. Round and round

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $n!$ in a row.<br>
**The next question:** what changes if the row has no beginning?

🎬 The table turns. Everybody keeps the same neighbours.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Turning changes nothing">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Circular arrangements">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In a circle only the neighbours count. Turning changes nothing.

**Step 2.** Each circle order belongs to $n$ rows (cut it at $n$ places). So $\dfrac{n!}n=(n-1)!$.

**Step 3.** Simplest way: **one person sits down**, then the others form a row.

**Step 4.** Conditions as before: parcel and gaps. A circle of $n$ has $n$ gaps.

**Step 5.** A necklace may be **flipped**, too: half as many.

**⭐ Result.** round table: $(n-1)!\qquad$ necklace: $\dfrac{(n-1)!}2$ for $n\ge3$

**📎 Also useful.**

**Necklaces with equal beads.** $3$ red and $3$ blue beads on a ring that may be turned and flipped. No simple formula: the symmetric patterns are counted differently often.

Look at the blue beads **between** the red ones: three gaps with the sum $3$. Three patterns: $(3,0,0)$, $(2,1,0)$, $(1,1,1)$.

Without flipping $(2,1,0)$ and $(2,0,1)$ are different: four patterns.

- $n$ couples, each couple together: $(n-1)!\cdot2^n$.
- Numbered chairs: then it is a row: $n!$.

</details>

> 🟡 **Key idea:** Let one person sit down. The circle is broken.

> 🟢 **Tip:** A and B opposite, next to each other, …: put A down and ask for the chairs of B.

> 🔴 **Careful:** People at a table are never divided by $2$: nobody can turn the table upside down.



### ✋ Your turn

In how many ways can $6$ people sit round a table?

<details><summary>💡 Hint</summary>

$5!$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{120}$.

</details>

### 🎓 Exam level

$6$ people sit round a table, A and B not next to each other. How many ways?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Put A down.

</details>

<details><summary>✅ <b>Solution</b></summary>

B has $3$ of the other $5$ chairs, the rest $4!$: $3\cdot24=\mathbf{72}$.

**🔍 Test.** All minus together: $120-2\cdot4!=72$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [P10](./03-practice.md#p10) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** One more surprise: walks on squared paper are words.

---

<a id="7-paths-and-forbidden-points"></a>
## 🤿 8. Walks are words

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** words with equal letters.<br>
**The next question:** how many shortest ways lead through a town with square blocks?

🎬 Three of the 210 walks. Each one is a word of six R and four U.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Paths on a grid">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Lattice paths">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A shortest way goes only to the right (R) and up (U).

**Step 2.** Each way is a **word** with $m$ letters R and $n$ letters U.

**Step 3.** So there are $\binom{m+n}n$ ways.

**Step 4.** **Through** a point: ways to it times ways from it.

**Step 5.** **Not through** a point: all minus through.

**⭐ Result.** $\binom{m+n}n\qquad$ through a point: multiply

**📎 Also useful.**

- Never above the diagonal, from $(0,0)$ to $(n,n)$: $\dfrac1{n+1}\binom{2n}n$ (Catalan numbers $1,2,5,14,42$).
- The Catalan numbers also count the ways to set $n$ pairs of brackets correctly, and to cut an $(n+2)$-gon into triangles by diagonals.
- **First to win five games:** the last game is won by the winner, so only the games before it are free. Also a walk!

</details>

> 🟡 **Key idea:** Translate: way $\to$ word $\to$ binomial.

> 🟢 **Tip:** Small grids: write on each corner the sum of the two corners before it. That is Pascal's triangle.

> 🔴 **Careful:** Two forbidden points: add back the ways that go through both.



### ✋ Your turn

From $(0,0)$ to $(4,3)$: how many shortest ways?

<details><summary>💡 Hint</summary>

$7$ letters.

</details>

<details><summary>✅ Answer</summary>

$\binom73=\mathbf{35}$.

</details>

### 🎓 Exam level

From $(0,0)$ to $(4,3)$, but not through $(2,2)$. How many?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

All minus through.

</details>

<details><summary>✅ <b>Solution</b></summary>

Through: $\binom42\cdot\binom31=18$.

$35-18=\mathbf{17}$.

**🔍 Test.** Write the sums on the corners with a $0$ at $(2,2)$: at the end stands $17$. Right.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** How many pairs of telescopes? Counting also pays off in the sky.

---

<a id="9-how-astronomers-use-counting"></a>
## 🤿 9. Pairs under the stars

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $\binom n2$, $\binom n3$.<br>
**The next question:** why are many small telescopes better than a few large ones?

🎬 Dish after dish is added. Each new one is connected with all the old ones.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Each pair of dishes is a measurement">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Counting in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Baselines:** a radio telescope array measures with **pairs** of dishes. $n$ dishes give $\binom n2$ pairs.

**Step 2.** The Very Large Array has $27$ dishes: $351$ pairs at the same time.

**Step 3.** The Giant Metrewave Radio Telescope near Pune has $30$ dishes: $435$ pairs.

**Step 4.** One more dish brings $n$ new pairs.

**Step 5.** **Recognising stars:** a computer compares triangles of stars with a list. Satellites find out in this way where they are looking.

**⭐ Result.** pairs grow like $\dfrac{n^2}2$

**📎 Also useful.**

- From $20$ stars there are $\binom{20}3=1140$ triangles: many, but no problem for a computer.
- **Lining up planets:** seven planets besides the Earth in a row across the sky: $7!=5040$ possible orders.

</details>

> 🟡 **Key idea:** Twice as many dishes: about four times as many pairs.

> 🔵 **Note:** $n!$ grows faster than every power: the orders of a pack of $52$ cards are a number with $68$ digits. Nobody has ever shuffled all of them.



### ✋ Your turn

How many pairs do $30$ dishes have?

<details><summary>💡 Hint</summary>

$\binom{30}2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{435}$.

</details>

### 🎓 Exam level

How many dishes are needed at least for $1000$ pairs?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac{n(n-1)}2\ge1000$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$45\cdot22=990$: too few. $46$: $\dfrac{46\cdot45}2=1035$: $\mathbf{46}$.

**🔍 Test.** $\sqrt{2000}\approx44.7$, a little more. Right.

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
| Build it step by step | 1, 2, 3 | And means times, or means plus; begin with the strictest step. |
| Divide what is counted too often | 4, 5, 7 | Orders of a team, turns of a table, equal letters. |
| Translate into a word | 6, 8, 9 | Stars and walls, walks on a grid, pairs of dishes: all are choices of places. |

### 🏁 The last dive

The word PLANET. (a) How many orders of its letters? (b) In how many are A and E side by side? (c) In how many does A come before E? (d) Rank of PLANET? (e) Choose three letters, at least one of them a vowel: how many ways? (f) The six letters round a circle? (g) Six **identical** stars go to three named planets, each gets at least one: how many ways?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Row (depth 2).
2. Parcel (depth 2).
3. Half (depth 2).
4. Blocks before (depth 3).
5. All minus none (depths 1, 4).
6. One sits down (depth 7).
7. Walls (depth 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $6!=\mathbf{720}$.

**(b)** $5!\cdot2=\mathbf{240}$.

**(c)** Half: $\mathbf{360}$.

**(d)** A E L N P T. P: $4\cdot120=480$. L: $2\cdot24=48$. A: $0$. N: smaller E: $1\cdot2=2$. E: $0$. So $530+1=\mathbf{531}$.

**(e)** $20-4=\mathbf{16}$.

**(f)** $5!=\mathbf{120}$.

**(g)** $\binom52=\mathbf{10}$.

**🔍 Does it make sense?** (d): P is the fifth of six letters, so the rank lies between $481$ and $600$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The circus of orders](https://namansinghpatel.github.io/JEE-Forge/play/counting.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Small case.** Try $3$ instead of $8$ and write the list.
- **Twice?** Can the same result come out in two ways?
- **Too many?** A part can never be more than the whole.
- **Second way.** Count the opposite, too: do both add up to all?
- **Whole.** The result is a whole number. A fraction means: divided wrongly.

</details>

> 🟢 **Tip:** Write in words what you choose first, second, third. If a friend could build the thing from your words, the counting is right.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **First digit** not $0$.
> - [ ] $0!=1$.
> - [ ] **Together:** also arrange inside.
> - [ ] "Not all together" is not "no two together".
> - [ ] **Circle:** $(n-1)!$, never times $2$.
> - [ ] **Ring** that can be flipped: half.
> - [ ] **Groups** of equal size without names: divide.
> - [ ] **Identical** or different things?
> - [ ] **At least:** the opposite may be shorter.
> - [ ] **Rank:** $+1$ at the end.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
