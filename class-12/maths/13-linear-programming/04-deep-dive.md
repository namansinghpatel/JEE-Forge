# Linear Programming — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Unknowns $x,y\ge0$. Goal $Z=ax+by$. Feasible: obeys **all** conditions.

> 🎮 **Play the chapter:** [The caravan to the blue oasis](https://namansinghpatel.github.io/JEE-Forge/play/linear-programming.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [From words to signs](#from-words-to-signs)
2. [One line, two sides](#half-planes)
3. [Region and real corners](#2-the-most-frequent-mistake-a)
4. [Why always a corner?](#1-why-always-a-corner)
5. [Open and empty regions](#3-open-region-when-is-it-harml)
6. [Which corner wins?](#which-corner-wins)
7. [Proof by adding](#proof-by-adding)
8. [Other goals over a region](#other-goals)
9. [Many unknowns, and the sky](#many-unknowns-and-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="from-words-to-signs"></a>
## 🤿 1. From words to signs

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** equations with two unknowns.<br>
**The next question:** how does a story become mathematics?

🎬 Too many tables and chairs: a bar goes over its limit and turns red.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Words become signs">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Limits of a workshop as bars">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Name the unknowns: $x$ = how many of the one, $y$ = of the other.

**Step 2.** Table: things in rows, limits in columns.

**Step 3.** "At most": $\le$. "At least": $\ge$. One line for each limit.

**Step 4.** Never forget $x\ge0$, $y\ge0$.

**Step 5.** Goal: $Z=ax+by$, as large or as small as possible.

**⭐ Result.** everything **linear**: no $xy$, no $x^2$

**📎 Also useful.**

Our example for the whole chapter: table $2$ h sawing, $1$ h painting; chair $1$ h and $2$ h; at most $100$ h and $80$ h; gain $50$ and $40$:

$$2x+y\le100,\quad x+2y\le80$$

$$x,y\ge0,\quad Z=50x+40y$$

- "At least twice as many $y$ as $x$": $y\ge2x$.
- Same units: hours or minutes, kg or g, not both.

</details>

> 🟡 **Key idea:** Each limit of the story becomes exactly one inequality.

> 🟢 **Tip:** Test the signs with numbers: $x=1$, $y=2$ is "twice as many".

> 🔴 **Careful:** "At least twice as many $y$": $y\ge2x$, not $x\ge2y$.



### ✋ Your turn

A farmer wants at least $3$ times as many trees ($y$) as bushes ($x$), together at most $60$.

<details><summary>💡 Hint</summary>

Test with $x=10$, $y=30$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{y\ge3x,\ x+y\le60}$.

</details>

### 🎓 Exam level

A shop has $5760$ rupees and place for $20$ things. A fan costs $360$, a sewing machine $240$; the gains are $22$ and $18$ rupees. Write down the problem and solve it.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Divide the first condition by $120$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$3x+2y\le48$, $x+y\le20$, $x,y\ge0$, $Z=22x+18y$.

Corners $(0,0),(16,0),(8,12),(0,20)$: $0,\ 352,\ \mathbf{392},\ 360$: **$8$ fans and $12$ machines**.

**🔍 Test.** $8\cdot360+12\cdot240=5760$ and $20$ things: both limits just reached. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B3](./02-solved-numericals.md#b3) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P30](./03-practice.md#p30)

⬇️ **Why go deeper?** Now each inequality becomes a picture.

---

<a id="half-planes"></a>
## 🤿 2. One line, two sides

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** line from two axis cuts.<br>
**The next question:** which side of the line is meant?

🎬 The number is $2x+3y$ at the point. Green: allowed. Red: too large.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: One point decides the side">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Half plane">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Draw $ax+by=c$ from its axis cuts $\frac ca$ and $\frac cb$.

**Step 2.** Put in one point, best $(0,0)$.

**Step 3.** True: this side. False: the other side.

**Step 4.** With $\le$, $\ge$ the line itself belongs to it.

**Step 5.** Line through the origin: test another point, like $(1,0)$.

**⭐ Result.** one point decides

**📎 Also useful.**

- $ax+by$ has the same value all along a parallel line; it grows in the direction $(a,b)$.
- $x\ge0$, $y\ge0$: first quadrant.
- $y\ge2x$: above the line $y=2x$; test $(0,1)$.
- From picture to sign: take a point of the shaded side and compare.

</details>

> 🟡 **Key idea:** Never guess the side from the sign. Test it.

> 🟢 **Tip:** Axis cuts are the quickest way to draw.

> 🔴 **Careful:** $x-y\le2$: the origin is allowed, although the line goes up.



### ✋ Your turn

Does $(0,0)$ belong to $3x-2y\le6$? And $(3,1)$?

<details><summary>💡 Hint</summary>

Put in.

</details>

<details><summary>✅ Answer</summary>

$0\le6$: **yes**. $9-2=7$: **no**.

</details>

### 🎓 Exam level

(a) Is $(3,4)$ allowed for $x+2y\le10$, $3x+y\le15$? (b) The region lies **above** the line through $(0,2)$ and $(4,0)$. Its inequality?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Both. (b) Axis form.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $3+8=11\gt10$: **no**.

**(b)** $\dfrac x4+\dfrac y2\ge1$: $\mathbf{x+2y\ge4}$.

**🔍 Test.** (b) $(4,2)$ lies above: $8\ge4$. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B15](./02-solved-numericals.md#b15) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P13](./03-practice.md#p13) · [P15](./03-practice.md#p15)

⬇️ **Why go deeper?** Several halves together make a region.

---

<a id="2-the-most-frequent-mistake-a"></a>
## 🤿 3. Region and real corners

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** half plane.<br>
**The next question:** which points are allowed, and which are corners?

🎬 One condition after the other cuts something away. The red cross is a crossing point, but no corner.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The region and the false corner">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Feasible region and a false corner">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Feasible region:** the points that obey all conditions together.

**Step 2.** It has straight borders and no dents (convex).

**Step 3.** Corner: crossing of two border lines **and** allowed by all the others.

**Step 4.** On the axis: for $\le$ the **smaller** cut, for $\ge$ the **larger** one.

**Step 5.** Write down **all** corners, also $(0,0)$.

**⭐ Result.** crossing point + every condition true = corner

**📎 Also useful.**

**The most frequent mistake: a false corner.** $2x+y\le100$, $x+2y\le80$: the line $2x+y=100$ meets the $y$-axis at $(0,100)$. But $0+200\gt80$: **not allowed**. Before you calculate $Z$, put each point into **every** condition.

- Area: cut it into triangles and trapezia, or use the corner formula.
- Whole points: count them for $x=0,1,2,\ldots$
- A condition that cuts nothing away is superfluous.

</details>

> 🟡 **Key idea:** Every point must pass every condition.

> 🟢 **Tip:** $n$ corners and $n$ edges: count if you have found all.

> 🔴 **Careful:** A crossing of two lines is not automatically a corner.



### ✋ Your turn

Corners of $2x+y\le100$, $x+2y\le80$, $x,y\ge0$?

<details><summary>💡 Hint</summary>

Smaller cuts, and the crossing.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(0,0),(50,0),(40,20),(0,40)}$.

</details>

### 🎓 Exam level

$x+y\le8$, $x+3y\le12$, $x\le7$, $x,y\ge0$: all corners and the area.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Start at $(0,0)$ and walk around.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\mathbf{(0,0),(7,0),(7,1),(6,2),(0,4)}$.

Area for $x$ from $0$ to $6$: $\dfrac{4+2}2\cdot6=18$; from $6$ to $7$: $1.5$. Together $\mathbf{19.5}$.

**🔍 Test.** $(7,1)$: $7+3=10\le12$: allowed. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [M2](./02-solved-numericals.md#m2) · [P4](./03-practice.md#p4) · [P7](./03-practice.md#p7) · [P34](./03-practice.md#p34) · [P38](./03-practice.md#p38) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9)

⬇️ **Why go deeper?** Why are the corners so important?

---

<a id="1-why-always-a-corner"></a>
## 🤿 4. Why always a corner?

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** parallel lines.<br>
**The next question:** endless many points are allowed. Why do a few corners suffice?

🎬 The red line slides outwards. The last point where it still touches the region is a corner.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Slide the line to the last contact">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Sliding the goal line">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $ax+by=Z$: for each $Z$ one line, all parallel.

**Step 2.** Slide as long as it touches the region.

**Step 3.** The last contact is a corner (or a whole edge).

**Step 4.** So: put **all** corners into $Z$ and compare.

**Step 5.** Bounded region: largest **and** smallest value exist.

**⭐ Result.** the best value is at a corner

**📎 Also useful.**

**Walk inside the region:** some direction makes $Z$ larger, so go on until a border stops you. Walk along the border: $Z$ grows in one of the two directions (or stays equal). You stop only at a corner.

- **Whole edge:** two neighbour corners with the same best $Z$: every point between them is best.
- $a,b\gt0$: away from the origin $Z$ grows. With a minus sign it grows in another direction; the corner rule stays.
- Answer in words with units.

</details>

> 🟡 **Key idea:** Linear goal: no hill inside, only a slope. The highest point is at the border.

> 🟢 **Tip:** Table: corner, $Z$. Mark the best.

> 🔴 **Careful:** Equal values at two corners: name the **whole edge**.



### ✋ Your turn

Largest $50x+40y$ with the corners $(0,0),(50,0),(40,20),(0,40)$?

<details><summary>💡 Hint</summary>

$0,2500,2800,1600$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2800}$ at $(40,20)$.

</details>

### 🎓 Exam level

Region of depth 3 with corners $(0,0),(7,0),(7,1),(6,2),(0,4)$: maximum of (a) $3x+4y$, (b) $x+3y$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Table.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $0,21,25,26,16$: $\mathbf{26}$ at $(6,2)$.

**(b)** $0,7,10,12,12$: $\mathbf{12}$ on the **whole edge** from $(6,2)$ to $(0,4)$.

**🔍 Test.** (b) The goal is parallel to $x+3y=12$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B10](./02-solved-numericals.md#b10) · [M4](./02-solved-numericals.md#m4) · [M8](./02-solved-numericals.md#m8) · [M15](./02-solved-numericals.md#m15) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P14](./03-practice.md#p14) · [P29](./03-practice.md#p29)

⬇️ **Why go deeper?** But what if the region has no end?

---

<a id="3-open-region-when-is-it-harml"></a>
## 🤿 5. Open and empty regions

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** corner rule.<br>
**The next question:** when is there no best value?

🎬 The line can come down only to $13$. Upwards nothing stops it.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The open region">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Open region with minimum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Open region: calculate the corners as always.

**Step 2.** **Minimum:** smallest corner value $m$. Is there an allowed point with $ax+by\lt m$?

**Step 3.** **No:** $m$ is the minimum. **Yes:** there is no minimum.

**Step 4.** Maximum $M$: the same with $\gt$.

**Step 5.** Conditions against each other: empty region, **no solution**.

**⭐ Result.** open region: one extra test

**📎 Also useful.**

**When is it harmless?** $a,b\gt0$ and the region in the first quadrant: the minimum always exists (if there is a feasible point). The maximum exists only if the region is closed in the direction of growth.

- Diet problems ("at least") are open upwards: minimum exists.
- Empty: for example $x+y\le2$ and $x+2y\ge8$.
- Superfluous condition: it does not touch the region.

</details>

> 🟡 **Key idea:** A corner value is the best only if nothing beyond it is allowed.

> 🟢 **Tip:** Go far along an open direction: does $Z$ improve?

> 🔴 **Careful:** "No maximum" is a complete answer. Do not write the largest corner value.



### ✋ Your turn

Minimum of $x+y$; $x+2y\ge6$, $2x+y\ge6$, $x,y\ge0$?

<details><summary>💡 Hint</summary>

Crossing $(2,2)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$.

</details>

### 🎓 Exam level

$5x+y\ge10$, $x+y\ge6$, $x+4y\ge12$, $x,y\ge0$. (a) Minimum of $Z=3x+2y$? (b) Maximum? (c) Minimum of $x-y$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Larger cuts on the axes.

</details>

<details><summary>✅ <b>Solution</b></summary>

Corners $(0,10),(1,5),(4,2),(12,0)$.

**(a)** $20,13,16,36$: $\mathbf{13}$ at $(1,5)$; $3x+2y\lt13$ has no allowed point. **(b)** **none**. **(c)** Up along the $y$-axis $x-y$ falls for ever: **none**.

**🔍 Test.** (a) $\frac14(5x+y)+\frac74(x+y)=3x+2y\ge2.5+10.5=13$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M1](./02-solved-numericals.md#m1) · [M3](./02-solved-numericals.md#m3) · [M5](./02-solved-numericals.md#m5) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A6](./02-solved-numericals.md#a6) · [P12](./03-practice.md#p12) · [P24](./03-practice.md#p24) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28)

⬇️ **Why go deeper?** Which corner wins if the prices change?

---

<a id="which-corner-wins"></a>
## 🤿 6. Which corner wins?

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** slope $-\frac ab$.<br>
**The next question:** how far may a price change before the plan changes?

🎬 The goal line turns. The best corner jumps at the moment when the line is parallel to an edge.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Turn the goal">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Turning goal line">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Slope of the goal line: $-\dfrac ab$.

**Step 2.** Corner between edges with slopes $-m_1$ and $-m_2$ ($m_1\lt m_2$).

**Step 3.** It is best ($b\gt0$, maximum) if $m_1\le\dfrac ab\le m_2$.

**Step 4.** Equality: the whole edge.

**Step 5.** **Whole numbers:** slide the line back from the corner until it meets a whole point.

**⭐ Result.** $m_1\le\dfrac ab\le m_2$

**📎 Also useful.**

- Steep goal ($\frac ab$ large): the corner far right wins. Flat goal: the corner far up.
- "Maximum at both corners": put both in and make them equal.
- The best whole point need **not** be the rounded corner.
- Bound: with whole $a,b$ the whole-number maximum is at most the whole part of $Z$ at the corner.

</details>

> 🟡 **Key idea:** Compare slopes instead of calculating all corners.

> 🟢 **Tip:** Same $Z$ at two corners gives one equation for the unknown price.

> 🔴 **Careful:** Rounding can leave the region or miss the best point.



### ✋ Your turn

For which $\frac ab$ is $(40,20)$ the best corner of our workshop?

<details><summary>💡 Hint</summary>

Edges $-2$ and $-\frac12$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac12\le\dfrac ab\le2}$.

</details>

### 🎓 Exam level

(a) Workshop: $Z=px+40y$. For which $p$ does the plan $(40,20)$ stay the best? (b) Maximum of $5x+6y$; $4x+5y\le22$, $x\le4$, $x,y\ge0$ with **whole** numbers?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Corner $(4,1.2)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac12\le\dfrac p{40}\le2$: $\mathbf{20\le p\le80}$.

**(b)** Corner: $27.2$, so at most $27$. Rounded $(4,1)$: only $26$. But $(3,2)$: $12+10=22$ allowed, $Z=\mathbf{27}$.

**🔍 Test.** (a) $p=80$: $(50,0)$ gives $4000$, $(40,20)$ also. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M14](./02-solved-numericals.md#m14) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [P16](./03-practice.md#p16) · [P25](./03-practice.md#p25) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33)

⬇️ **Why go deeper?** Can you prove the maximum without any drawing?

---

<a id="proof-by-adding"></a>
## 🤿 7. Proof by adding

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** adding inequalities.<br>
**The next question:** what is one more hour worth?

🎬 Every mixture of the two conditions is a line through the corner. One mixture is exactly the goal.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Mix the two conditions">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Mixture of two conditions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Multiply the conditions by numbers $\ge0$ and add.

**Step 2.** Choose them so that $Z$ comes out.

**Step 3.** This gives an upper bound for $Z$.

**Step 4.** If a point reaches the bound: it is the maximum. Finished.

**Step 5.** The multipliers are **prices**: what one more unit of each limit is worth.

**⭐ Result.** $20\cdot(\text{I})+10\cdot(\text{II}):\ 50x+40y\le2800$

**📎 Also useful.**

- $2\lambda+\mu=50$, $\lambda+2\mu=40$: $\lambda=20$, $\mu=10$.
- One more hour of sawing: $+20$; of painting: $+10$ (as long as the same corner stays the best).
- A limit that is not reached has the price $0$.
- Known sums: $4x+2y=3(x+y)+(x-y)$ gives its range at once.
- Minimum with $\ge$: the same idea gives a lower bound.

</details>

> 🟡 **Key idea:** A good mixture of the conditions proves the answer in one line.

> 🟢 **Tip:** Two unknown multipliers, two equations: for $x$ and for $y$.

> 🔴 **Careful:** Never multiply by a negative number: the sign turns round.



### ✋ Your turn

$x+3y\le15$, $3x+y\le21$: largest $x+y$?

<details><summary>💡 Hint</summary>

Add both.

</details>

<details><summary>✅ Answer</summary>

$4(x+y)\le36$: $\mathbf9$ at $(6,3)$.

</details>

### 🎓 Exam level

$x+y\le8$, $x+3y\le12$, $x,y\ge0$. (a) Prove $3x+4y\le26$. (b) What is one more unit in the first condition worth?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\lambda+\mu=3$, $\lambda+3\mu=4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mu=\frac12$, $\lambda=\frac52$: $\frac52\cdot8+\frac12\cdot12=\mathbf{26}$, reached at $(6,2)$. **(b)** $\mathbf{2.5}$.

**🔍 Test.** $x+y\le9$: corner $(7.5,1.5)$: $22.5+6=28.5=26+2.5$. Right.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4) · [A11](./02-solved-numericals.md#a11) · [A14](./02-solved-numericals.md#a14) · [P40](./03-practice.md#p40) · [P44](./03-practice.md#p44)

⬇️ **Why go deeper?** Not every goal is linear.

---

<a id="other-goals"></a>
## 🤿 8. Other goals over a region

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** circle, slope, logarithm.<br>
**The next question:** what if the goal is a distance, a slope or a product?

🎬 The circle grows until it touches the line. The dashed square shows all points with the same $|x|+|y|$.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Other goals over a region">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Circle and square growing">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $x^2+y^2$ smallest: foot of the perpendicular (if allowed) or a corner; **largest: a corner**.

**Step 2.** $\dfrac{y-q}{x-p}$: slope seen from $(p,q)$: corners.

**Step 3.** $a^xb^y$: take the logarithm: linear.

**Step 4.** $|x|+|y|\le c$: a square with corners $(\pm c,0),(0,\pm c)$, area $2c^2$.

**Step 5.** Smaller of two values as large as possible: usually where both are **equal**.

**⭐ Result.** ask first: which curves are $Z=$ constant?

**📎 Also useful.**

<a id="4-not-an-lpp"></a>

**Not an LPP.** "$200$ m of fence, largest area": $Z=xy$ is not linear. This belongs to maxima and minima (Ch 6): $50$ by $50$, and that is no corner.

- $|a|\ge a$ and $|a|\ge-a$ take the bars away.
- Three unknowns with $x+y+z=c$: put $z=c-x-y$: two unknowns; $z\ge0$ becomes $x+y\le c$.

</details>

> 🟡 **Key idea:** Draw the curves of equal goal and let them grow.

> 🟢 **Tip:** Distance from a line: $\dfrac{|c|}{\sqrt{a^2+b^2}}$.

> 🔴 **Careful:** The corner rule is proved only for **linear** goals.



### ✋ Your turn

Smallest $x^2+y^2$ with $x+y\ge6$?

<details><summary>💡 Hint</summary>

Distance $\frac6{\sqrt2}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{18}$ at $(3,3)$.

</details>

### 🎓 Exam level

Region $x+2y\le10$, $3x+y\le15$, $x,y\ge0$. Largest value of (a) $x^2+y^2$, (b) $\dfrac y{x+2}$, (c) $2^x\cdot8^y$, (d) the smaller of $x$ and $y$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Corners $(0,0),(5,0),(4,3),(0,5)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{25}$ at three corners. **(b)** $(0,5)$: $\mathbf{\dfrac52}$. **(c)** $x+3y$: $0,5,13,15$: $\mathbf{2^{15}}$. **(d)** $x=y$: $3x\le10$: $\mathbf{\dfrac{10}3}$.

**🔍 Test.** (d) $4\cdot\frac{10}3=13.3\le15$. Right.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3) · [A5](./02-solved-numericals.md#a5) · [A7](./02-solved-numericals.md#a7) · [A10](./02-solved-numericals.md#a10) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [P39](./03-practice.md#p39) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** And with hundreds of unknowns?

---

<a id="many-unknowns-and-the-sky"></a>
## 🤿 9. Many unknowns, and the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** corner rule.<br>
**The next question:** how do you plan a space flight with a thousand unknowns?

🎬 The red ball walks along the edges, always to a better neighbour corner, until no neighbour is better.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: From corner to corner in space">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Simplex path on a polyhedron">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Three unknowns: the region is a body with flat faces.

**Step 2.** Still: the best point is a corner.

**Step 3.** **Simplex method** (George Dantzig, 1947): walk from corner to better neighbour corner.

**Step 4.** No better neighbour? Then it is the best of all: no dents.

**Step 5.** A load for space: limits for mass, room, power and time.

**⭐ Result.** no better neighbour $\Rightarrow$ the best corner

**📎 Also useful.**

- Testing all corners is hopeless: with $10$ unknowns and $20$ limits there can be up to $\binom{20}{10}=184\thinspace756$ crossing points. Simplex usually needs only a few steps.
- One of the first big tests was a diet problem: $9$ conditions, $77$ foods. With desk calculators it took about $120$ working days.
- Transport problems: how much from each store to each town.
- Telescope time: many wishes, one night. Such plans need whole numbers, too.

</details>

> 🟡 **Key idea:** Because there are no dents, "better than all neighbours" means "best of all".

> 🟢 **Tip:** A sum is given? Then one unknown is superfluous.

> 🔴 **Careful:** With whole numbers the problem becomes much harder for the computer.



### ✋ Your turn

$x+y+z=6$, $x\le3$, $y\le2$, all $\ge0$: smallest $x+2y+3z$?

<details><summary>💡 Hint</summary>

Cheap ones first.

</details>

<details><summary>✅ Answer</summary>

$3+4+3=\mathbf{10}$.

</details>

### 🎓 Exam level

A rocket has $240$ kg and $16$ m³ left. Device A: $30$ kg, $1$ m³, value $50$. Device B: $20$ kg, $2$ m³, value $60$. (a) Best load? (b) What is one more m³ worth?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$3x+2y\le24$, $x+2y\le16$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Corners $(8,0),(4,6),(0,8)$: $400,\ \mathbf{560},\ 480$: **$4$ of A and $6$ of B**.

**(b)** $3\lambda+\mu=50$, $2\lambda+2\mu=60$: $\lambda=10$, $\mu=\mathbf{20}$.

**🔍 Test.** $10\cdot24+20\cdot16=560$. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [A15](./02-solved-numericals.md#a15) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Words become a region | 1, 2, 3 | One inequality for each limit, one test point for each side, all corners. |
| The best is at a corner | 4, 5, 6, 9 | Slide the line; open regions need one more test; slopes tell which corner. |
| Look behind the corner | 7, 8 | Prove by adding, prices of the limits, and goals that are not lines. |

### 🏁 The last dive

A workshop makes $x$ kites and $y$ lanterns. Kite: $2$ h cutting, $1$ h gluing, gain $40$. Lantern: $1$ h cutting, $2$ h gluing, gain $50$. At most $16$ h cutting and $14$ h gluing. (a) All corners. Is $(0,16)$ one? (b) Largest gain? (c) Prove it by adding. (d) What is one more hour of gluing worth? (e) The gain of a kite becomes $p$. For which $p$ does the plan stay? (f) With "at least $16$" and "at least $14$" instead: smallest value of $40x+50y$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Crossing and smaller cuts (depth 3).
2. Table (depth 4).
3. $2\lambda+\mu=40$, $\lambda+2\mu=50$ (depth 7).
4. Multiplier (depth 7).
5. Slopes (depth 6).
6. Open region, $a,b\gt0$ (depth 5).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{(0,0),(8,0),(6,4),(0,7)}$. $(0,16)$: $32\gt14$: **no**.

**(b)** $0,320,440,350$: $\mathbf{440}$ with $6$ kites and $4$ lanterns.

**(c)** $\lambda=10$, $\mu=20$: $160+280=440$.

**(d)** $\mathbf{20}$.

**(e)** $\dfrac12\le\dfrac p{50}\le2$: $\mathbf{25\le p\le100}$.

**(f)** Corners $(0,16),(6,4),(14,0)$: $800,440,560$: $\mathbf{440}$.

**🔍 Does it make sense?** (d) $15$ h of gluing: corner $(\frac{17}3,\frac{14}3)$: $Z=460=440+20$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The caravan to the blue oasis](https://namansinghpatel.github.io/JEE-Forge/play/linear-programming.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- $x\ge0$, $y\ge0$ written?
- Same units everywhere?
- Each corner tested in **all** conditions?
- Open region: extra test done?
- Answer in words, with units?

</details>

> 🟢 **Tip:** Put the best point into every condition once more. Two of them should be exactly reached.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $x\ge0$, $y\ge0$ written?
> - [ ] "At least twice as many $y$ as $x$": $y\ge2x$.
> - [ ] Same units (hours or minutes, kg or g)?
> - [ ] Each corner tested in **all** conditions?
> - [ ] Corner on the axis: the **smaller** cut for $\le$, the **larger** one for $\ge$.
> - [ ] Open region: extra test done?
> - [ ] Equal values: name the whole edge.
> - [ ] Answer in words with units.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md)
