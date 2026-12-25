# Linear Programming — Learn It Step by Step

> **Start here if the chapter is new for you.** A factory, a farmer, a school kitchen: little money, little time, and still the best result.
> You need only: draw a straight line, and solve two equations.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [From words to signs](#l1)
2. [One line cuts the world](#l2)
3. [All laws together](#l3) 🎬
4. [Slide to the last corner](#l4) 🎬
5. [A whole edge is best](#l5) 🎬
6. [The open field](#l6) 🎬
7. [A real plan](#l7)
8. [Which corner wins?](#l8) 🎬
9. [Whole numbers only](#l9) 🎬
10. [Other goals](#l10) 🎬
11. [Proof without a picture](#l11)
12. [Two goals, three unknowns](#l12)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. From words to signs

![1. From words to signs](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You bake for the school fair. Cakes need much flour, biscuits much butter. How many of each? Before you calculate, translate the story.


**🤔 Think**

1. What may you choose? Call it $x$ and $y$.
2. "At most, only, there are": $\le$. "At least, needed": $\ge$.
3. Each limit is one line: use of $x$ + use of $y$, compared with the limit.
4. Same units in one line.
5. Nobody bakes $-3$ cakes: $x\ge0$, $y\ge0$.
6. The goal: $Z=ax+by$.

**⭐ Result**

$$\boxed{Z=ax+by\ \to\ \text{best},\quad\text{conditions},\quad x,y\ge0}$$

**🔍 Test it**

Put in one simple plan, for example $x=y=1$: is each line what you would say in words? Good.

**⚠️ A common wrong idea**

"Twice as many $y$ as $x$" is $2y=x$. Test: $x=1$, $y=2$: it is $y=2x$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must the goal be linear?

*Answer:* Only then the lines of equal $Z$ are straight and parallel. $Z=xy$ needs other tools.

**Step 1 (easy).** At most $60$ pieces, $x$ and $y$.

*Answer:* $\mathbf{x+y\le60}$.

**Step 2 (medium).** $x$ kg with $10\%$ and $y$ kg with $5\%$ nitrogen; at least $14$ kg.

*Answer:* $\mathbf{0.1x+0.05y\ge14}$.

**Step 3 (hard).** Not more than half as many B ($y$) as A ($x$); A at most $600$ more than three times B.

*Answer:* $\mathbf{y\le\frac x2,\ x\le3y+600}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--tables-and-chairs) · [B3](./02-solved-numericals.md#b3--linear) · [P3](./03-practice.md#p3--quadrant) · [P15](./03-practice.md#p15--twice-as-many) · [M12](./02-solved-numericals.md#m12--air-tickets)

---

<a id="l2"></a>
## 2. One line cuts the world

![2. One line cuts the world](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A river divides a land. On one side the law $x+2y\le10$ is obeyed, on the other not. To know which side is which, ask **one** person.


**🤔 Think**

1. Draw the line with its cuts on the axes: $x=0$: $y=5$; $y=0$: $x=10$.
2. On the line: equal. On one side always smaller, on the other always larger.
3. Ask $(0,0)$: $0\le10$: true. His whole side is good.
4. Line through the origin? Ask another point, e.g. $(1,0)$.

**⭐ Result**

$$\boxed{\text{one test point decides the whole side}}$$

**🔍 Test it**

$(1,1)$: $3\le10$ true, the same side as $(0,0)$. Correct.

**⚠️ A common wrong idea**

"$\le$ is always below the line." $x-2y\le4$: test $(0,0)$: true, and it is **above**.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can the value not jump back on the same side?

*Answer:* On the way it would have to be equal to $c$, and that happens only on the line.

**Step 1 (easy).** $(2,3)$ in $x+y\le4$?

*Answer:* $5$: **no**.

**Step 2 (medium).** $y\ge2x$: which side?

*Answer:* Test $(1,0)$: $0\ge2$ false: **the side of the $y$-axis**.

**Step 3 (hard).** $x+y\le5$ and $2x+3y\le24$ in the first quadrant: is the second needed?

*Answer:* $2x+3y\le3(x+y)\le15$: **no**.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--which-side) · [B15](./02-solved-numericals.md#b15--allowed-or-not) · [P1](./03-practice.md#p1--inside) · [P2](./03-practice.md#p2--origin) · [P27](./03-practice.md#p27--useless)

---

<a id="l3"></a>
## 3. All laws together

![3. All laws together](./assets/learn/l3.webp)

🎬 **Moving picture.** Red pieces fall away. What is left?

![Moving picture: half](./assets/anim/half.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Cut a sheet of paper with a straight cut, throw one part away. Cut again. What stays in your hand is the region.


**🤔 Think**

1. Allowed = every condition true.
2. Straight cuts: straight edges, no dents.
3. Corners: two border lines cross **and** all other conditions are true.
4. On the axes with $\le$: the cut nearest to $O$; with $\ge$: the farthest.
5. Nothing left? No solution.

**⭐ Result**

$$\boxed{\text{corner}=\text{crossing point that obeys all}}$$

**🔍 Test it**

$x+2y=10$ and $3x+y=15$: $(4,3)$; $4+6=10$, $12+3=15$. Correct.

**⚠️ A common wrong idea**

Taking every crossing point. This mistake comes again and again in the coaching notes.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Region with $5$ conditions (with $x,y\ge0$): how many corners at most?

*Answer:* $5$: one edge for each condition.

**Step 1 (easy).** Is $(0,8)$ a corner of $x+y\le8$, $2x+3y\le18$?

*Answer:* $24\gt18$: **no**; $(0,6)$ is.

**Step 2 (medium).** Corners of $x+y\le6$, $x\le4$; $x,y\ge0$?

*Answer:* $\mathbf{(0,0),(4,0),(4,2),(0,6)}$.

**Step 3 (hard).** $x+y\le3$, $x+3y\ge12$; $x,y\ge0$: a point?

*Answer:* $x+3y\le3(x+y)\le9$: **none**.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--find-the-corners) · [P4](./03-practice.md#p4--crossing) · [B9](./02-solved-numericals.md#b9--no-region) · [M10](./02-solved-numericals.md#m10--against-each-other) · [P26](./03-practice.md#p26--any-point)

---

<a id="l4"></a>
## 4. Slide to the last corner

![4. Slide to the last corner](./assets/learn/l4.webp)

🎬 **Moving picture.** Where does the line leave the region?

![Moving picture: slide](./assets/anim/slide.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Push a long ruler over a table, always parallel. Which part of the table does it touch last? A corner. This is the whole theorem.


**🤔 Think**

1. All points with the same $Z$: a line with slope $-\frac ab$.
2. Another $Z$: a parallel line. Direction of growth: $(a,b)$.
3. Slide as far as the region allows: last contact at a corner.
4. So you need no ruler: put all corners into $Z$ and compare.
5. The minimum: slide the other way.

**⭐ Result**

$$\boxed{\text{bounded region: largest and smallest }Z\text{ at corners}}$$

**🔍 Test it**

$Z=3x+2y$ at $(4,3)$: $18$. Near it, allowed: $(3.8,3.1)$: $17.6$. Correct.

**⚠️ A common wrong idea**

"The corner farthest from the origin is best." It depends on $Z$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why never only inside?

*Answer:* Inside you can still take a small step in the direction $(a,b)$, and $Z$ grows.

**Step 1 (easy).** Corners $(0,0),(6,0),(4,4),(0,5)$, $Z=2x+3y$: maximum?

*Answer:* $12,20,15$: $\mathbf{20}$.

**Step 2 (medium).** Maximum of $5x+4y$; $x+y\le7$, $2x+y\le10$; $x,y\ge0$?

*Answer:* $(5,0)$: $25$; $(3,4)$: $31$; $(0,7)$: $28$: $\mathbf{31}$.

**Step 3 (hard).** The same region, $Z=x-y$: both ends?

*Answer:* $\mathbf5$ at $(5,0)$, $\mathbf{-7}$ at $(0,7)$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--first-one) · [B5](./02-solved-numericals.md#b5--two-conditions) · [B6](./02-solved-numericals.md#b6--both-signs) · [B10](./02-solved-numericals.md#b10--fractions) · [B14](./02-solved-numericals.md#b14--slope-of-the-goal) · [M2](./02-solved-numericals.md#m2--real-corners) · [M4](./02-solved-numericals.md#m4--large-numbers) · [P5](./03-practice.md#p5--easy-one) · [P6](./03-practice.md#p6--easy-two) · [P7](./03-practice.md#p7--rectangle) · [P8](./03-practice.md#p8--value) · [P9](./03-practice.md#p9--five-corners) · [P10](./03-practice.md#p10--standard) · [P11](./03-practice.md#p11--minus-sign) · [P29](./03-practice.md#p29--difference)

---

<a id="l5"></a>
## 5. A whole edge is best

![5. A whole edge is best](./assets/learn/l5.webp)

🎬 **Moving picture.** Now the line lies on the edge.

![Moving picture: edge](./assets/anim/edge.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The ruler is parallel to the edge of the table. At the end it does not touch a corner but the whole edge.


**🤔 Think**

1. Two neighbour corners with equal best $Z$.
2. Between them: a mixture of both, so the same $Z$.
3. Happens if $\frac ab$ of the goal and of the border line are equal.
4. Two unknown numbers in $Z$? Set the values of the two corners equal.

**⭐ Result**

$$\boxed{Z(P)=Z(Q)=\text{best}\ \Rightarrow\ \text{all points of }PQ}$$

**🔍 Test it**

$Z=x+2y$, point $(2,4)$: $10$, as at $(0,5)$ and $(4,3)$. Correct.

**⚠️ A common wrong idea**

"Two best values, so two solutions." There are infinitely many.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can two corners that are **not** neighbours be best together, and the ones between not?

*Answer:* No. The segment between them would be best and lie inside: impossible, unless $Z$ is constant.

**Step 1 (easy).** $Z=6x+4y$, border $3x+2y=12$: parallel?

*Answer:* **Yes**: $Z=24$ on it.

**Step 2 (medium).** $Z=ax+3y$ equal at $(0,4)$ and $(2,3)$: $a$?

*Answer:* $12=2a+9$: $\mathbf{\frac32}$.

**Step 3 (hard).** Minimum of $x+y$; $x+y\ge4$, $x\le3$, $y\le3$?

*Answer:* $\mathbf4$ on the edge from $\mathbf{(3,1)}$ to $\mathbf{(1,3)}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--many-points) · [P13](./03-practice.md#p13--which-points) · [P14](./03-practice.md#p14--equal-neighbours) · [M8](./02-solved-numericals.md#m8--the-same-at-two-corners) · [M14](./02-solved-numericals.md#m14--both-ends) · [P16](./03-practice.md#p16--two-ends) · [P25](./03-practice.md#p25--parallel)

---

<a id="l6"></a>
## 6. The open field

![6. The open field](./assets/learn/l6.webp)

🎬 **Moving picture.** Down it stops. Up it never stops.

![Moving picture: open](./assets/anim/open.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A field with a fence on two sides only. Walk towards the fence: you must stop. Walk away: you can go on for ever.


**🤔 Think**

1. Region goes to infinity: is there a best value at all?
2. Take the smallest corner value $m$.
3. Draw $ax+by\lt m$. No common point with the region: $m$ is the minimum.
4. A common point: $Z$ can be smaller, and there is no minimum.
5. $a,b\gt0$ in the first quadrant: the minimum always exists.

**⭐ Result**

$$\boxed{\text{test }ax+by\lt m\ \ (\text{or}\gt M)}$$

**🔍 Test it**

$2x+3y\lt9.5$ with $x\ge1$, $x+2y\ge6$: $2x+3y=\frac32(x+2y)+\frac x2\ge9.5$. Impossible. Correct.

**⚠️ A common wrong idea**

"Open region: never a solution."

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can an open region have a maximum?

*Answer:* Yes, if it is closed in the direction of growth: largest $-x-y$ in the first quadrant is $0$.

**Step 1 (easy).** Minimum of $x+4y$; $x+y\ge3$; $x,y\ge0$?

*Answer:* $\mathbf3$ at $(3,0)$.

**Step 2 (medium).** Maximum of $y-x$; $y\le x+2$; $x,y\ge0$?

*Answer:* $\mathbf2$, on the whole ray $y=x+2$.

**Step 3 (hard).** Minimum of $x-2y$; $x\ge2$, $x+y\ge5$?

*Answer:* $(2,y)$ with large $y$: **no minimum**.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--no-minimum) · [P12](./03-practice.md#p12--open-one) · [M1](./02-solved-numericals.md#m1--minimum-in-an-open-region) · [M3](./02-solved-numericals.md#m3--two-at-least) · [M5](./02-solved-numericals.md#m5--one-is-not-needed) · [M9](./02-solved-numericals.md#m9--does-it-stop) · [P24](./03-practice.md#p24--growing) · [P28](./03-practice.md#p28--two-at-least)

---

<a id="l7"></a>
## 7. A real plan

![7. A real plan](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The table does half of the work. Fill it slowly, then the rest is routine.


**🤔 Think**

1. Rows: things. Columns: limits. Last column: profit or cost.
2. Each column gives one condition.
3. Transport: two unknowns are enough, the rest follows. **All** of them must be $\ge0$.
4. Corners, each one tested in all conditions.
5. Table of $Z$. Answer in words, with units.
6. Is the answer possible in reality (whole pieces)?

**⭐ Result**

$$\boxed{\text{table}\to\text{conditions}\to\text{corners}\to\text{words}}$$

**🔍 Test it**

Put your answer back into the story: time used, money used. Nothing over the limit? Good.

**⚠️ A common wrong idea**

$4$ hours and $6$ minutes in one line without changing the units.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At the best corner two conditions are "full". What does it mean?

*Answer:* These two things are used up completely. The others have something left.

**Step 1 (easy).** Chair: $2$ h, profit $3$; table: $4$ h, profit $5$; $40$ h, at most $15$ pieces. Best?

*Answer:* $(10,5)$: $\mathbf{55}$.

**Step 2 (medium).** Two feeds at $4$ and $3$ rupees; protein $2x+y\ge8$, iron $x+3y\ge9$. Cheapest?

*Answer:* $(3,2)$: $\mathbf{18}$.

**Step 3 (hard).** $P$ has $9$, $Q$ has $7$; $A,B$ need $8,8$. Costs $P$: $5,3$; $Q$: $4,6$. Cheapest?

*Answer:* $x$ from $P$ to $A$: $5x+3(9-x)+4(8-x)+6(x-1)=4x+53$, $x\ge1$: $\mathbf{57}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--diet) · [B13](./02-solved-numericals.md#b13--cakes) · [M6](./02-solved-numericals.md#m6--lamps) · [M7](./02-solved-numericals.md#m7--screws) · [M11](./02-solved-numericals.md#m11--transport) · [M13](./02-solved-numericals.md#m13--fertiliser) · [M15](./02-solved-numericals.md#m15--trips) · [P17](./03-practice.md#p17--rackets) · [P18](./03-practice.md#p18--nuts-and-bolts) · [P19](./03-practice.md#p19--computers) · [P20](./03-practice.md#p20--vitamins) · [P21](./03-practice.md#p21--three-machines) · [P22](./03-practice.md#p22--souvenirs) · [P23](./03-practice.md#p23--dolls) · [P30](./03-practice.md#p30--food-mixture)

---

<a id="l8"></a>
## 8. Which corner wins?

![8. Which corner wins?](./assets/learn/l8.webp)

🎬 **Moving picture.** The red arrow is the goal. Watch the jump.

![Moving picture: turn](./assets/anim/turn.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Turn a square table slowly under a fixed ruler. For a long time the same corner is last. Then suddenly the next one.


**🤔 Think**

1. $Z=ax+y$: only the direction counts.
2. $a$ small: height is important: the highest corner.
3. $a$ large: width is important: the corner far to the right.
4. The change comes when the goal line is parallel to an edge.
5. So corner $(4,3)$ between slopes $-\frac12$ and $-3$: $\frac12\le a\le3$.

**⭐ Result**

$$\boxed{m_1\le\frac ab\le m_2}$$

**🔍 Test it**

$a=3$: $(5,0)$: $15$, $(4,3)$: $15$. Equal. Correct.

**⚠️ A common wrong idea**

A little more profit always changes the plan. Mostly the corner stays.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The profit of a thing rises, but the best plan stays the same. Does $Z$ change?

*Answer:* Yes, $Z$ grows, only the point stays.

**Step 1 (easy).** Region above, $Z=2x+y$: corner?

*Answer:* $\mathbf{(4,3)}$.

**Step 2 (medium).** Region above, $Z=5x+2y$: corner?

*Answer:* $\frac52$: between: $\mathbf{(4,3)}$: $26$.

**Step 3 (hard).** $x+y\le6$, $x+3y\le12$: for which $a$ is $(3,3)$ best for $ax+y$?

*Answer:* $\mathbf{\frac13\le a\le1}$.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--for-which-goal) · [A6](./02-solved-numericals.md#a6--find-the-limit) · [P31](./03-practice.md#p31--steep-goal) · [P32](./03-practice.md#p32--flat-goal)

---

<a id="l9"></a>
## 9. Whole numbers only

![9. Whole numbers only](./assets/learn/l9.webp)

🎬 **Moving picture.** The first green point on the way back.

![Moving picture: grid](./assets/anim/grid.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Half a bus does not drive. The corner says $3$ and $1\frac12$. Cut off the half? You lose.


**🤔 Think**

1. The corner gives an upper limit: $21$.
2. With whole numbers and whole $a,b$ also $Z$ is whole: try $20$, $19$, …
3. For each value: is there an allowed whole point on the line?
4. First yes: finished.
5. Count points: column by column.

**⭐ Result**

$$\boxed{Z_{\text{whole}}\le Z_{\text{corner}}}$$

**🔍 Test it**

$5x+4y=20$: $(4,0)$ allowed ($24\le24$, $4\le6$). $21$: $(1,4)$: $9\gt6$: not allowed. Correct.

**⚠️ A common wrong idea**

Rounding the corner.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Rounding down with $\le$ and positive numbers: always allowed?

*Answer:* Allowed yes, best no.

**Step 1 (easy).** $2x+3y\le7$, whole, $\ge0$: largest $x+y$?

*Answer:* $\mathbf3$ at $(3,0)$ (or $(2,1)$).

**Step 2 (medium).** Whole points with $x+2y\le4$; $x,y\ge0$?

*Answer:* $5+3+1=\mathbf9$.

**Step 3 (hard).** Largest $3x+4y$ with $2x+3y\le11$, $x\le4$, whole?

*Answer:* Corner $(4,1)$: $12+4=\mathbf{16}$: already whole.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--whole-plan) · [A8](./02-solved-numericals.md#a8--count-them) · [P33](./03-practice.md#p33--whole-numbers) · [P34](./03-practice.md#p34--grid)

---

<a id="l10"></a>
## 10. Other goals

![10. Other goals](./assets/learn/l10.webp)

🎬 **Moving picture.** The circle grows until it touches.

![Moving picture: circ](./assets/anim/circ.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You stand at $O$, the allowed land lies over there. What is the shortest way? Draw circles, larger and larger.


**🤔 Think**

1. $x^2+y^2$: circles. Smallest: foot on a border (if allowed), or a corner. Largest: a corner.
2. $\frac{y-q}{x-p}$: a line turning around $(p,q)$: first and last contact: corners.
3. $2^x\cdot4^y=2^{x+2y}$: compare the exponents: linear again.
4. $\lvert x\rvert+\lvert y\rvert\le c$: a square on its corner.
5. Always ask: which curves have equal value? Move them.

**⭐ Result**

$$\boxed{\text{draw the curves of equal value, move them}}$$

**🔍 Test it**

Distance of $x+2y=5$ from $O$: $\frac5{\sqrt5}=\sqrt5$, square $5$. Point $(1,2)$: $1+4=5$. Correct.

**⚠️ A common wrong idea**

The smallest $x^2+y^2$ is at a corner. Not always: it can be in the middle of an edge.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the largest distance always at a corner?

*Answer:* Moving along an edge, the distance to $O$ cannot have a top in the middle: a circle bends away from its chord.

**Step 1 (easy).** Smallest $x^2+y^2$ with $x+y\ge4$?

*Answer:* $(2,2)$: $\mathbf8$.

**Step 2 (medium).** Corners $(1,1),(3,1),(2,4)$: range of $\frac yx$?

*Answer:* $\mathbf{\frac13}$ to $\mathbf2$.

**Step 3 (hard).** Largest $\lvert x-y\rvert$ with $\lvert x\rvert+\lvert y\rvert\le3$?

*Answer:* $\mathbf3$.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3--nearest-and-farthest) · [A5](./02-solved-numericals.md#a5--square-on-its-corner) · [A7](./02-solved-numericals.md#a7--slope-as-a-goal) · [A9](./02-solved-numericals.md#a9--area-of-the-region) · [A12](./02-solved-numericals.md#a12--distances-with-corners) · [A13](./02-solved-numericals.md#a13--powers) · [P35](./03-practice.md#p35--near) · [P36](./03-practice.md#p36--far) · [P38](./03-practice.md#p38--area) · [P39](./03-practice.md#p39--largest-value) · [P42](./03-practice.md#p42--steepest) · [P43](./03-practice.md#p43--product-of-powers)

---

<a id="l11"></a>
## 11. Proof without a picture

![11. Proof without a picture](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Your friend says: "I found a plan with $2801$." You do not look for his mistake. You prove in one line that no plan has more than $2800$.


**🤔 Think**

1. Multiply conditions by positive numbers, add them.
2. Choose the numbers so that $Z$ comes out on the left.
3. The right side is an upper limit for **all** plans.
4. One plan reaches it: it is the maximum.
5. The numbers are prices: one more unit of the limit is worth so much.
6. Known ranges of $x+y$ and $x-y$: write the goal with them, do not take $x$ and $y$ apart.

**⭐ Result**

$$\boxed{Z=u\cdot\text{I}+v\cdot\text{II}\le uc_1+vc_2\quad(u,v\ge0)}$$

**🔍 Test it**

$2\cdot20+10=50$, $20+2\cdot10=40$. Correct.

**⚠️ A common wrong idea**

Subtracting inequalities.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The best plan does not use up a limit. What is one more unit of it worth?

*Answer:* Nothing: $0$.

**Step 1 (easy).** $x+y\le5$, $x\le3$: largest $3x+2y$ by adding?

*Answer:* $2\cdot5+3=\mathbf{13}$ at $(3,2)$.

**Step 2 (medium).** $1\le x+y\le2$, $0\le x-y\le1$: range of $3x-y$?

*Answer:* $(x+y)+2(x-y)$: $\mathbf1$ to $\mathbf4$.

**Step 3 (hard).** $x+2y\le10$, $3x+y\le15$: largest $2x+y$ by adding?

*Answer:* $u=\frac15,v=\frac35$: $2+9=\mathbf{11}$ at $(4,3)$.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--proof-without-a-picture) · [A11](./02-solved-numericals.md#a11--price-of-an-hour) · [A14](./02-solved-numericals.md#a14--known-sums) · [P37](./03-practice.md#p37--sum-and-difference) · [P40](./03-practice.md#p40--add-them) · [P44](./03-practice.md#p44--one-unit-more)

---

<a id="l12"></a>
## 12. Two goals, three unknowns

![12. Two goals, three unknowns](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two children divide the time of their father. You want the **unhappier** one to be as happy as possible. Give to the poorer one until both are equal.


**🤔 Think**

1. Smaller of two values: raise the smaller one, until they are equal or a limit stops you.
2. On the border one grows, the other falls: set them equal.
3. Three unknowns with $x+y+z=c$: $z=c-x-y$, then two unknowns.
4. Do not forget $z\ge0$: $x+y\le c$.
5. Cheapest first: fill up the cheapest one to its limit, then the next.

**⭐ Result**

$$\boxed{\max\min(U,V):\ \text{try }U=V}$$

**🔍 Test it**

$x+y=10$: $20-x=10+2x$: $x=\frac{10}3$: both $\frac{50}3$. For $x=3$: $17$ and $16$: smaller. Correct.

**⚠️ A common wrong idea**

Making the sum as large as possible.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is "equal" **not** the best?

*Answer:* If both values can grow at the same time, or a corner stops you before.

**Step 1 (easy).** $x+y=12$: largest value of the smaller of $x$ and $3y$?

*Answer:* $x=3y$: $\mathbf9$.

**Step 2 (medium).** $x+y+z=8$, $x\le5$, $y\le2$, all $\ge0$: smallest $x+3y+5z$?

*Answer:* $5+6+5=\mathbf{16}$.

**Step 3 (hard).** Largest value of the smaller of $2x+y$ and $x+2y$ with $x+y\le6$; $x,y\ge0$?

*Answer:* $x=y=3$: $\mathbf9$.

</details>

🎯 **More of this kind:** [A10](./02-solved-numericals.md#a10--the-weaker-side) · [A15](./02-solved-numericals.md#a15--three-unknowns) · [P41](./03-practice.md#p41--smaller-one) · [P45](./03-practice.md#p45--three-again)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
