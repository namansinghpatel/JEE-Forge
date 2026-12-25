# Linear Programming — Concepts

> **Class 12 · Maths · Chapter 13** — how to get the most out of limited things: inequalities, the feasible region, the corner theorem, edges with many solutions, open regions, real problems, then whole-number solutions, other goals and proofs without a picture
> **Prerequisites:** straight lines (Class 11, Ch 10), linear inequalities (Class 11, Ch 6)
> **JEE weightage:** Board exam: one long question every year. JEE Main: not in the present syllabus as its own chapter (check the syllabus of your exam year), but regions and corners help with area, maxima and inequalities. Short chapter: easy marks.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

---

<a id="2-a-line-cuts-the-plane"></a>
## 2. A line cuts the plane

![2. A line cuts the plane](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Draw $ax+by=c$. Test one point, best $(0,0)$: true: this side; false: the other side. With $\le,\ge$ the line belongs to it.

</details>

---

<a id="3-the-feasible-region"></a>
## 3. The feasible region

![3. The feasible region](./assets/cards/c3.webp)

🎬 **Moving picture.** Each condition cuts off a piece. What is left is allowed.

![Moving picture: half](./assets/anim/half.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

All conditions **together**. Points in it: feasible. It has straight borders and no dents (convex).

</details>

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

---

<a id="5-why-slide-the-line"></a>
## 5. Why? Slide the line

![5. Why? Slide the line](./assets/cards/c5.webp)

🎬 **Moving picture.** Slide the line Z outwards. Where does it leave the region?

![Moving picture: slide](./assets/anim/slide.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$ax+by=Z$: parallel lines, slope $-\frac ab$. With $a,b\gt0$: away from the origin $Z$ grows. The last contact is a corner.

</details>

---

<a id="6-a-whole-edge"></a>
## 6. A whole edge

![6. A whole edge](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two neighbour corners with the same best $Z$: **every point** between them is best. The line $Z$ is parallel to this edge.

</details>

---

<a id="7-open-unbounded-region"></a>
## 7. Open (unbounded) region

![7. Open (unbounded) region](./assets/cards/c7.webp)

🎬 **Moving picture.** Downwards the line stops at a corner. Upwards it never stops.

![Moving picture: open](./assets/anim/open.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Smallest corner value $m$: is there a feasible point with $ax+by\lt m$? **No:** $m$ is the minimum. **Yes:** there is no minimum. The same for the maximum $M$ with $\gt$.

</details>

---

<a id="8-empty-region"></a>
## 8. Empty region

![8. Empty region](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Conditions against each other: no feasible point, no solution.

</details>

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

---

<a id="11-whole-numbers"></a>
## 11. Whole numbers

![11. Whole numbers](./assets/cards/c11.webp)

🎬 **Moving picture.** Slide back from the corner to the first whole point.

![Moving picture: grid](./assets/anim/grid.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The best whole point need **not** be the rounded corner. Slide the line back from the corner until it meets a whole point.

</details>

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

---

<a id="13-proof-by-adding"></a>
## 13. Proof by adding

![13. Proof by adding](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Add multiples ($\ge0$) of the conditions so that $Z$ comes out: an upper bound. If a point reaches it: finished.
$$2x+y\le100,\ x+2y\le80:\quad20\cdot(\text{I})+10\cdot(\text{II}):\ 50x+40y\le2800$$

The multipliers tell what one more unit of each limit is worth.

</details>

---

<a id="14-two-goals-three-unknowns"></a>
## 14. Two goals, three unknowns

![14. Two goals, three unknowns](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- smaller of two values as large as possible: usually where both are **equal**
- $x+y+z=c$: put $z=c-x-y$: two unknowns

</details>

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
