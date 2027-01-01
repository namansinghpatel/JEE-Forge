# Linear Programming — Concepts

> **Class 12 · Maths · Chapter 13** — how to get the most out of limited things: inequalities, the feasible region, the corner theorem, edges with many solutions, open regions, real problems, then whole-number solutions, other goals and proofs without a picture
> **Prerequisites:** straight lines (Class 11, Ch 10), linear inequalities (Class 11, Ch 6)
> **JEE weightage:** Board exam: one long question every year. JEE Main: not in the present syllabus as its own chapter (check the syllabus of your exam year), but regions and corners help with area, maxima and inequalities. Short chapter: easy marks.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [From words to signs](#1-from-words-to-signs)
2. [A line cuts the plane](#2-a-line-cuts-the-plane)
3. [The feasible region](#3-the-feasible-region)
4. [Corner theorem](#4-corner-theorem)
5. [Why? Slide the line](#5-why-slide-the-line)
6. [A whole edge](#6-a-whole-edge)
7. [Open (unbounded) region](#7-open-unbounded-region)
8. [Empty region](#8-empty-region)
9. [Real problems](#9-real-problems)

**Advanced (JEE Main & Advanced depth):**

10. [Which corner wins?](#10-which-corner-wins)
11. [Whole numbers](#11-whole-numbers)
12. [Other goals over a region](#12-other-goals-over-a-region)
13. [Proof by adding](#13-proof-by-adding)
14. [Two goals, three unknowns](#14-two-goals-three-unknowns)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 🗺️ Concept map

![Linear Programming concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "at most", "at least", "how many of each" | letters and signs $\le$, $\ge$ | [1](#1-from-words-to-signs) |
| which side of the line | put in $(0,0)$ | [2](#2-a-line-cuts-the-plane) |
| several conditions together | draw all, mark the common part | [3](#3-the-feasible-region) |
| largest or smallest value | compare the corners | [4](#4-corner-theorem) |
| slope of $Z$ | slide the line $Z=$ const. | [5](#5-why-slide-the-line) |
| the same value at two corners | the whole edge is best | [6](#6-a-whole-edge) |
| "$\ge$" conditions, open region | test if better points exist | [7](#7-open-unbounded-region) |
| conditions against each other | no common point, no solution | [8](#8-empty-region) |
| diet, machines, transport | table first, same units | [9](#9-real-problems) |
| "for which $a$", "best at this corner" | compare slopes | [10](#10-which-corner-wins) |
| lamps, trips, whole numbers | do not round, test whole points | [11](#11-whole-numbers) |
| $x^2+y^2$, slope, area over a region | look at the shape of the goal | [12](#12-other-goals-over-a-region) |
| "show without a picture" | multiply the conditions and add | [13](#13-proof-by-adding) |
| two goals, three unknowns | both equal; remove one unknown | [14](#14-two-goals-three-unknowns) |

</details>

---

<a id="1-from-words-to-signs"></a>
## 1. From words to signs

![1. From words to signs](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- unknowns: $x,y$ = how many of each
- goal: $Z=ax+by$, as large or as small as possible
- "at most": $\le$. "At least": $\ge$
- never forget $x\ge0$, $y\ge0$

All must be **linear**: no $xy$, no $x^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Words become conditions.

**When does it fail?** "At least" is $\ge$, not $\le$.

**Do not mix it up with.** $x,y\ge0$ is nearly always needed.

**Small example.** At least $3$ times as many $y$ as $x$?

$y\ge3x$.

**30-second question.** $xy$ in the goal?

<details><summary>Answer</summary>

Not linear.

</details>

</details>

📖 [Lesson 1: From words to signs](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B3](./02-solved-numericals.md#b3) [M7](./02-solved-numericals.md#m7) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13)

---

<a id="2-a-line-cuts-the-plane"></a>
## 2. A line cuts the plane

![2. A line cuts the plane](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Draw $ax+by=c$. Test one point, best $(0,0)$: true: this side; false: the other side. With $\le,\ge$ the line belongs to it.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- One condition is drawn.

**When does it fail?** $\ge$ does not always mean "above".

**Do not mix it up with.** Test with $(0,0)$; if the line goes through it, take another point.

**Small example.** $x-y\le2$: $(0,0)$?

Yes: $0\le2$.

**30-second question.** Is the line itself allowed?

<details><summary>Answer</summary>

Yes, for $\le$ and $\ge$.

</details>

</details>

📖 [Lesson 2: One line cuts the world](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [B15](./02-solved-numericals.md#b15)

---

<a id="3-the-feasible-region"></a>
## 3. The feasible region

![3. The feasible region](./assets/cards/c3.webp)

🎬 **Moving picture.** Each condition cuts off a piece. What is left is allowed.

![Moving picture: half](./assets/anim/half.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

All conditions **together**. Points in it: feasible. It has straight borders and no dents (convex).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- All conditions together.

**When does it fail?** A crossing point is not always a corner.

**Do not mix it up with.** Each corner must obey **all** conditions.

**Small example.** $x\le3$, $y\le4$, $x+y\le5$: is $(3,4)$ a corner?

No: $7\gt5$.

**30-second question.** Region bulges in?

<details><summary>Answer</summary>

Never: it is convex.

</details>

</details>

📖 [Lesson 3: All laws together](./00-learn.md#l3) · ✏️ [B11](./02-solved-numericals.md#b11) [M2](./02-solved-numericals.md#m2) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5)

---

<a id="4-corner-theorem"></a>
## 4. Corner theorem

![4. Corner theorem](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{the best value is at a corner}}$$

- bounded region: largest and smallest value both exist, both at corners
- list **all** corners, put them into $Z$, compare
- a crossing point is a corner only if it obeys **all** conditions

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Largest or smallest linear value.

**When does it fail?** In an open region a corner need not be the answer.

**Do not mix it up with.** Table: corner, $Z$.

**Small example.** $Z$ at the corners $3,7,5$ (closed): max?

$7$.

**30-second question.** Inside better?

<details><summary>Answer</summary>

Never, for a linear $Z$.

</details>

</details>

📖 [Lesson 4: Slide to the last corner](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [B10](./02-solved-numericals.md#b10) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4)

---

<a id="5-why-slide-the-line"></a>
## 5. Why? Slide the line

![5. Why? Slide the line](./assets/cards/c5.webp)

🎬 **Moving picture.** Slide the line Z outwards. Where does it leave the region?

![Moving picture: slide](./assets/anim/slide.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$ax+by=Z$: parallel lines, slope $-\frac ab$. With $a,b\gt0$: away from the origin $Z$ grows. The last contact is a corner.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Why is it a corner?

**When does it fail?** $Z$ grows towards $(a,b)$, not always upwards.

**Do not mix it up with.** Slope of $ax+by=Z$: $-\dfrac ab$.

**Small example.** $Z=2x+y$: slope?

$-2$.

**30-second question.** Last contact?

<details><summary>Answer</summary>

A corner or an edge.

</details>

</details>

📖 [Lesson 4: Slide to the last corner](./00-learn.md#l4) · ✏️ [B14](./02-solved-numericals.md#b14)

---

<a id="6-a-whole-edge"></a>
## 6. A whole edge

![6. A whole edge](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two neighbour corners with the same best $Z$: **every point** between them is best. The line $Z$ is parallel to this edge.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Two corners have the same best value.

**When does it fail?** Not only these two points: all between, too.

**Do not mix it up with.** $Z$ is parallel to this edge.

**Small example.** $Z=x+y$ on $x+y\le4$?

Every point of the edge.

**30-second question.** Corners opposite each other equal?

<details><summary>Answer</summary>

Only if $Z$ is constant everywhere.

</details>

</details>

📖 [Lesson 5: A whole edge is best](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [B12](./02-solved-numericals.md#b12) [M8](./02-solved-numericals.md#m8) [M14](./02-solved-numericals.md#m14)

---

<a id="7-open-unbounded-region"></a>
## 7. Open (unbounded) region

![7. Open (unbounded) region](./assets/cards/c7.webp)

🎬 **Moving picture.** Downwards the line stops at a corner. Upwards it never stops.

![Moving picture: open](./assets/anim/open.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Smallest corner value $m$: is there a feasible point with $ax+by\lt m$? **No:** $m$ is the minimum. **Yes:** there is no minimum. The same for the maximum $M$ with $\gt$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- The region goes on for ever.

**When does it fail?** The best corner value alone is no proof.

**Do not mix it up with.** Test: does $Z\lt m$ have a feasible point?

**Small example.** $x+y\ge2$, max of $x+y$?

None.

**30-second question.** Goal and limits all positive, minimum?

<details><summary>Answer</summary>

It exists.

</details>

</details>

📖 [Lesson 6: The open field](./00-learn.md#l6) · ✏️ [B8](./02-solved-numericals.md#b8) [M1](./02-solved-numericals.md#m1) [M3](./02-solved-numericals.md#m3) [M9](./02-solved-numericals.md#m9)

---

<a id="8-empty-region"></a>
## 8. Empty region

![8. Empty region](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Conditions against each other: no feasible point, no solution.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Conditions fight each other.

**When does it fail?** Do not calculate corners of nothing.

**Do not mix it up with.** Empty is not the same as unbounded.

**Small example.** $x+y\le2$, $x\ge3$, $y\ge0$?

Empty.

**30-second question.** Answer then?

<details><summary>Answer</summary>

No solution.

</details>

</details>

📖 [Lesson 3: All laws together](./00-learn.md#l3) · ✏️ [B9](./02-solved-numericals.md#b9) [M10](./02-solved-numericals.md#m10)

---

<a id="9-real-problems"></a>
## 9. Real problems

![9. Real problems](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Table: things in rows, limits in columns.
2. $x,y$; conditions; $Z$.
3. Region, **all** corners, check each one.
4. Table of $Z$, answer in words.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Story with numbers.

**When does it fail?** Hours with minutes, percent with kilos.

**Do not mix it up with.** Table: rows things, columns limits.

**Small example.** $4$ h machine, $6$ min per piece?

$6x\le240$.

**30-second question.** Last step?

<details><summary>Answer</summary>

Answer in words with units.

</details>

</details>

📖 [Lesson 7: A real plan](./00-learn.md#l7) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [M6](./02-solved-numericals.md#m6) [M7](./02-solved-numericals.md#m7) [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13)

---

<a id="10-which-corner-wins"></a>
## 10. Which corner wins?

![10. Which corner wins?](./assets/cards/c10.webp)

🎬 **Moving picture.** The goal turns. The best corner jumps from one to the next.

![Moving picture: turn](./assets/anim/turn.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Corner between two edges with slopes $-m_1$ and $-m_2$, $m_1\lt m_2$: it is best for $Z=ax+by$ ($b\gt0$) if
$$\boxed{m_1\le\frac ab\le m_2}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- The goal has an unknown number.

**When does it fail?** Both neighbour edges give a limit.

**Do not mix it up with.** Best at a corner: value there $\ge$ both neighbours.

**Small example.** Corners $(4,0)$, $(0,4)$, $Z=ax+y$: first one best?

$4a\ge4$: $a\ge1$.

**30-second question.** Equal?

<details><summary>Answer</summary>

The whole edge.

</details>

</details>

📖 [Lesson 8: Which corner wins?](./00-learn.md#l8) · ✏️ [M8](./02-solved-numericals.md#m8) [A1](./02-solved-numericals.md#a1) [A6](./02-solved-numericals.md#a6)

---

<a id="11-whole-numbers"></a>
## 11. Whole numbers

![11. Whole numbers](./assets/cards/c11.webp)

🎬 **Moving picture.** Slide back from the corner to the first whole point.

![Moving picture: grid](./assets/anim/grid.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The best whole point need **not** be the rounded corner. Slide the line back from the corner until it meets a whole point.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Only whole things.

**When does it fail?** Rounding can leave the region or miss the best.

**Do not mix it up with.** Best without this rule is an upper limit for the maximum.

**Small example.** Max is $21.6$, $Z$ whole: limit?

$21$.

**30-second question.** Where to look?

<details><summary>Answer</summary>

Whole points near the best corner, and other corners.

</details>

</details>

📖 [Lesson 9: Whole numbers only](./00-learn.md#l9) · ✏️ [M15](./02-solved-numericals.md#m15) [A2](./02-solved-numericals.md#a2) [A8](./02-solved-numericals.md#a8)

---

<a id="12-other-goals-over-a-region"></a>
## 12. Other goals over a region

![12. Other goals over a region](./assets/cards/c12.webp)

🎬 **Moving picture.** A circle grows until it touches the region.

![Moving picture: circ](./assets/anim/circ.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $x^2+y^2$ smallest: foot on a border line or a corner; largest: a corner
- $\frac{y-q}{x-p}$: slope from $(p,q)$: corners
- $a^xb^y$: take the logarithm: linear
- $\lvert x\rvert+\lvert y\rvert\le c$: a square with corners $(\pm c,0),(0,\pm c)$, area $2c^2$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- The goal is not linear.

**When does it fail?** Corners are not enough.

**Do not mix it up with.** $x^2+y^2$: circle; $\dfrac{y-b}{x-a}$: slope.

**Small example.** Nearest point of $x+y=2$ to $O$?

$(1,1)$.

**30-second question.** Farthest point of a closed region with straight edges?

<details><summary>Answer</summary>

A corner.

</details>

</details>

📖 [Lesson 10: Other goals](./00-learn.md#l10) · ✏️ [A3](./02-solved-numericals.md#a3) [A5](./02-solved-numericals.md#a5) [A7](./02-solved-numericals.md#a7) [A9](./02-solved-numericals.md#a9) [A12](./02-solved-numericals.md#a12) [A13](./02-solved-numericals.md#a13)

---

<a id="13-proof-by-adding"></a>
## 13. Proof by adding

![13. Proof by adding](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Add multiples ($\ge0$) of the conditions so that $Z$ comes out: an upper bound. If a point reaches it: finished.
$$2x+y\le100,\ x+2y\le80:\quad20\cdot(\text{I})+10\cdot(\text{II}):\ 50x+40y\le2800$$

The multipliers tell what one more unit of each limit is worth.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A limit must be proved.

**When does it fail?** Only multipliers $\ge0$ for $\le$.

**Do not mix it up with.** Sum of conditions = goal.

**Small example.** $x\le2$, $y\le3$: $x+2y$?

$\le2+6=8$.

**30-second question.** Multiplier means?

<details><summary>Answer</summary>

Worth of one more unit.

</details>

</details>

📖 [Lesson 11: Proof without a picture](./00-learn.md#l11) · ✏️ [A4](./02-solved-numericals.md#a4) [A11](./02-solved-numericals.md#a11) [A14](./02-solved-numericals.md#a14)

---

<a id="14-two-goals-three-unknowns"></a>
## 14. Two goals, three unknowns

![14. Two goals, three unknowns](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- smaller of two values as large as possible: usually where both are **equal**
- $x+y+z=c$: put $z=c-x-y$: two unknowns

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- The worse of two goals counts.

**When does it fail?** The best point of only one goal.

**Do not mix it up with.** Three unknowns with one equation: remove one.

**Small example.** Make the smaller of $x$ and $6-x$ large?

$x=3$.

**30-second question.** $z\ge0$ after removing $z$?

<details><summary>Answer</summary>

Becomes a new condition.

</details>

</details>

📖 [Lesson 12: Two goals, three unknowns](./00-learn.md#l12) · ✏️ [A10](./02-solved-numericals.md#a10) [A15](./02-solved-numericals.md#a15)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Words | [B1](./02-solved-numericals.md#b1--tables-and-chairs), [B3](./02-solved-numericals.md#b3--linear), [P3](./03-practice.md#p3--quadrant), [P15](./03-practice.md#p15--twice-as-many) | [M12](./02-solved-numericals.md#m12--air-tickets) |  |
| A line cuts | [B2](./02-solved-numericals.md#b2--which-side), [B15](./02-solved-numericals.md#b15--allowed-or-not), [P1](./03-practice.md#p1--inside), [P2](./03-practice.md#p2--origin) | [P27](./03-practice.md#p27--useless) |  |
| Region | [B11](./02-solved-numericals.md#b11--find-the-corners), [P4](./03-practice.md#p4--crossing) |  |  |
| Corners | [B4](./02-solved-numericals.md#b4--first-one), [B5](./02-solved-numericals.md#b5--two-conditions), [B6](./02-solved-numericals.md#b6--both-signs), [B10](./02-solved-numericals.md#b10--fractions), [P5](./03-practice.md#p5--easy-one), [P6](./03-practice.md#p6--easy-two), [P7](./03-practice.md#p7--rectangle), [P8](./03-practice.md#p8--value), [P9](./03-practice.md#p9--five-corners), [P10](./03-practice.md#p10--standard), [P11](./03-practice.md#p11--minus-sign) | [M2](./02-solved-numericals.md#m2--real-corners), [M4](./02-solved-numericals.md#m4--large-numbers), [P29](./03-practice.md#p29--difference) |  |
| Sliding line | [B14](./02-solved-numericals.md#b14--slope-of-the-goal) |  |  |
| A whole edge | [B7](./02-solved-numericals.md#b7--many-points), [P13](./03-practice.md#p13--which-points), [P14](./03-practice.md#p14--equal-neighbours) | [M8](./02-solved-numericals.md#m8--the-same-at-two-corners), [M14](./02-solved-numericals.md#m14--both-ends), [P16](./03-practice.md#p16--two-ends), [P25](./03-practice.md#p25--parallel) |  |
| Open region | [B8](./02-solved-numericals.md#b8--no-minimum), [P12](./03-practice.md#p12--open-one) | [M1](./02-solved-numericals.md#m1--minimum-in-an-open-region), [M3](./02-solved-numericals.md#m3--two-at-least), [M5](./02-solved-numericals.md#m5--one-is-not-needed), [M9](./02-solved-numericals.md#m9--does-it-stop), [P24](./03-practice.md#p24--growing), [P28](./03-practice.md#p28--two-at-least) |  |
| Empty | [B9](./02-solved-numericals.md#b9--no-region) | [M10](./02-solved-numericals.md#m10--against-each-other), [P26](./03-practice.md#p26--any-point) |  |
| Real problems | [B12](./02-solved-numericals.md#b12--diet), [B13](./02-solved-numericals.md#b13--cakes) | [M6](./02-solved-numericals.md#m6--lamps), [M7](./02-solved-numericals.md#m7--screws), [M11](./02-solved-numericals.md#m11--transport), [M13](./02-solved-numericals.md#m13--fertiliser), [M15](./02-solved-numericals.md#m15--trips), [P17](./03-practice.md#p17--rackets), [P18](./03-practice.md#p18--nuts-and-bolts), [P19](./03-practice.md#p19--computers), [P20](./03-practice.md#p20--vitamins), [P21](./03-practice.md#p21--three-machines), [P22](./03-practice.md#p22--souvenirs), [P23](./03-practice.md#p23--dolls), [P30](./03-practice.md#p30--food-mixture) |  |
| Which corner |  |  | [A1](./02-solved-numericals.md#a1--for-which-goal), [A6](./02-solved-numericals.md#a6--find-the-limit), [P31](./03-practice.md#p31--steep-goal), [P32](./03-practice.md#p32--flat-goal) |
| Whole numbers |  |  | [A2](./02-solved-numericals.md#a2--whole-plan), [A8](./02-solved-numericals.md#a8--count-them), [P33](./03-practice.md#p33--whole-numbers), [P34](./03-practice.md#p34--grid) |
| Other goals |  |  | [A3](./02-solved-numericals.md#a3--nearest-and-farthest), [A5](./02-solved-numericals.md#a5--square-on-its-corner), [A7](./02-solved-numericals.md#a7--slope-as-a-goal), [A9](./02-solved-numericals.md#a9--area-of-the-region), [A12](./02-solved-numericals.md#a12--distances-with-corners), [A13](./02-solved-numericals.md#a13--powers), [P35](./03-practice.md#p35--near), [P36](./03-practice.md#p36--far), [P38](./03-practice.md#p38--area), [P39](./03-practice.md#p39--largest-value), [P42](./03-practice.md#p42--steepest), [P43](./03-practice.md#p43--product-of-powers) |
| Adding |  |  | [A4](./02-solved-numericals.md#a4--proof-without-a-picture), [A11](./02-solved-numericals.md#a11--price-of-an-hour), [A14](./02-solved-numericals.md#a14--known-sums), [P37](./03-practice.md#p37--sum-and-difference), [P40](./03-practice.md#p40--add-them), [P44](./03-practice.md#p44--one-unit-more) |
| Two goals |  |  | [A10](./02-solved-numericals.md#a10--the-weaker-side), [A15](./02-solved-numericals.md#a15--three-unknowns), [P41](./03-practice.md#p41--smaller-one), [P45](./03-practice.md#p45--three-again) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> Unknowns, conditions, $Z=ax+by$. Region: all conditions together. Best value: at a corner; two equal neighbours: the whole edge. Open region: test $ax+by\lt m$ (or $\gt M$). A corner must obey **all** conditions. Whole numbers: do not simply round.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
