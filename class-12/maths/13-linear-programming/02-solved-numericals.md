# Linear Programming — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $Z=ax+by$: objective function (what we want large or small). Constraints: the conditions. Feasible: allowed. LPP: linear programming problem.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Tables and chairs · [B2](#b2) Which side? · [B3](#b3) Linear? · [B4](#b4) First one · [B5](#b5) Two conditions · [B6](#b6) Both signs · [B7](#b7) Many points · [B8](#b8) No minimum · [B9](#b9) No region · [B10](#b10) Fractions · [B11](#b11) Find the corners · [B12](#b12) Diet · [B13](#b13) Cakes · [B14](#b14) Slope of the goal · [B15](#b15) Allowed or not

**🟡 Medium** — [M1](#m1) Minimum in an open region · [M2](#m2) Real corners · [M3](#m3) Two at least · [M4](#m4) Large numbers · [M5](#m5) One is not needed · [M6](#m6) Lamps · [M7](#m7) Screws · [M8](#m8) The same at two corners · [M9](#m9) Does it stop? · [M10](#m10) Against each other · [M11](#m11) Transport · [M12](#m12) Air tickets · [M13](#m13) Fertiliser · [M14](#m14) Both ends · [M15](#m15) Trips

**🔴 Advanced** — [A1](#a1) For which goal? · [A2](#a2) Whole plan · [A3](#a3) Nearest and farthest · [A4](#a4) Proof without a picture · [A5](#a5) Square on its corner · [A6](#a6) Find the limit · [A7](#a7) Slope as a goal · [A8](#a8) Count them · [A9](#a9) Area of the region · [A10](#a10) The weaker side · [A11](#a11) Price of an hour · [A12](#a12) Distances with corners · [A13](#a13) Powers · [A14](#a14) Known sums · [A15](#a15) Three unknowns

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Tables and chairs

![B1 Tables and chairs](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A dealer has $50\thinspace 000$ rupees and place for $60$ pieces. A table costs $2500$, a chair $500$. Profit: $250$ on a table, $75$ on a chair. How many of each?

**Step 1.** $5x+y\le100$, $x+y\le60$, $Z=250x+75y$.

**Step 2.** $(20,0)$: $5000$; $(10,50)$: $6250$; $(0,60)$: $4500$.

**✅ Answer.** $10$ tables, $50$ chairs: $6250$

</details>

---

<a id="b2"></a>
### B2 · Which side?

![B2 Which side?](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2x+3y\ge12$: are $(0,0)$ and $(3,3)$ in it?

**Step 1.** $0$; $15$.

**✅ Answer.** no; yes

</details>

---

<a id="b3"></a>
### B3 · Linear?

![B3 Linear?](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Which can stand in an LPP: (a) $Z=xy$, (b) $Z=3x-2y$, (c) $x^2+y\le4$, (d) $x\ge2y$?

**Step 1.** Only first powers, no products.

**✅ Answer.** (b) and (d)

</details>

---

<a id="b4"></a>
### B4 · First one

![B4 First one](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=3x+4y$; $x+y\le4$; $x,y\ge0$?

**Step 1.** $(0,0),(4,0),(0,4)$: $0,12,16$.

**✅ Answer.** $16$ at $(0,4)$

</details>

---

<a id="b5"></a>
### B5 · Two conditions

![B5 Two conditions](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=4x+y$; $x+y\le50$, $3x+y\le90$; $x,y\ge0$?

**Step 1.** $(30,0)$: $120$; $(20,30)$: $110$; $(0,50)$: $50$.

**✅ Answer.** $120$ at $(30,0)$

</details>

---

<a id="b6"></a>
### B6 · Both signs

![B6 Both signs](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum of $Z=200x+500y$; $x+2y\ge10$, $3x+4y\le24$; $x,y\ge0$?

**Step 1.** $(0,5)$: $2500$; $(4,3)$: $2300$; $(0,6)$: $3000$.

**✅ Answer.** $2300$ at $(4,3)$

</details>

---

<a id="b7"></a>
### B7 · Many points

![B7 Many points](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum and maximum of $Z=3x+9y$; $x+3y\le60$, $x+y\ge10$, $x\le y$; $x,y\ge0$?

**Step 1.** $(0,10)$: $90$; $(5,5)$: $60$; $(15,15)$ and $(0,20)$: $180$.

**✅ Answer.** min $60$ at $(5,5)$; max $180$ on the whole edge from $(15,15)$ to $(0,20)$

</details>

---

<a id="b8"></a>
### B8 · No minimum

![B8 No minimum](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum of $Z=-50x+20y$; $2x-y\ge-5$, $3x+y\ge3$, $2x-3y\le12$; $x,y\ge0$?

**Step 1.** Corners $(0,5),(0,3),(1,0),(6,0)$; smallest $-300$.

**Step 2.** $-50x+20y\lt-300$ has feasible points, e.g. $(9,2)$: $-410$.

**✅ Answer.** no minimum

</details>

---

<a id="b9"></a>
### B9 · No region

![B9 No region](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum of $Z=3x+2y$; $x+y\ge8$, $3x+5y\le15$; $x,y\ge0$?

**Step 1.** $3x+5y\ge3(x+y)\ge24$.

**✅ Answer.** no solution

</details>

---

<a id="b10"></a>
### B10 · Fractions

![B10 Fractions](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=5x+3y$; $3x+5y\le15$, $5x+2y\le10$; $x,y\ge0$?

**Step 1.** Crossing: $\left(\frac{20}{19},\frac{45}{19}\right)$.

**✅ Answer.** $\frac{235}{19}$

</details>

---

<a id="b11"></a>
### B11 · Find the corners

![B11 Find the corners](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** All corners of $x+y\le5$, $x\le3$, $y\le4$; $x,y\ge0$?

**Step 1.** $(3,4)$ is **not** one: $7\gt5$.

**✅ Answer.** $(0,0),(3,0),(3,2),(1,4),(0,4)$

</details>

---

<a id="b12"></a>
### B12 · Diet

![B12 Diet](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Food P: $60$ rupees per kg, $3$ units A, $5$ units B. Food Q: $80$ rupees, $4$ units A, $2$ units B. Needed: at least $8$ A, $11$ B. Cheapest mixture?

**Step 1.** $3x+4y\ge8$, $5x+2y\ge11$, $Z=60x+80y$.

**Step 2.** $\left(\frac83,0\right)$: $160$; $\left(2,\frac12\right)$: $160$; $\left(0,\frac{11}2\right)$: $440$.

**✅ Answer.** $160$; all points between $\left(\frac83,0\right)$ and $\left(2,\frac12\right)$

</details>

---

<a id="b13"></a>
### B13 · Cakes

![B13 Cakes](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Cake I needs $200$ g flour, $25$ g fat; cake II $100$ g flour, $50$ g fat. There are $5$ kg flour, $1$ kg fat. Largest number of cakes?

**Step 1.** $2x+y\le50$, $x+2y\le40$.

**✅ Answer.** $30$ ($20$ and $10$)

</details>

---

<a id="b14"></a>
### B14 · Slope of the goal

![B14 Slope of the goal](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $Z=3x+5y$: slope of the lines of equal $Z$? In which direction does $Z$ grow?

**Step 1.** $y=-\frac35x+\frac Z5$.

**✅ Answer.** $-\frac35$; away from the origin, to the upper right

</details>

---

<a id="b15"></a>
### B15 · Allowed or not

![B15 Allowed or not](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+2y\le8$, $3x+2y\le12$: which of $(2,3),(3,1),(4,0),(3,2)$ are feasible?

**Step 1.** $(3,2)$: $9+4=13$.

**✅ Answer.** all but $(3,2)$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Minimum in an open region

![M1 Minimum in an open region](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum of $Z=2x+3y$; $x+2y\ge6$, $x\ge1$, $y\ge1$?

> [!TIP]
> 🧭 **Think first.** Test the corners: is $(1,1)$ one?

**Step 1.** $\left(1,\frac52\right)$: $9.5$; $(4,1)$: $11$. $2x+3y\lt9.5$ has no feasible point.

**✅ Answer.** $9.5$ at $\left(1,\frac52\right)$

> [!WARNING]
> **Trap.** $(1,1)$: $1+2\lt6$.

</details>

---

<a id="m2"></a>
### M2 · Real corners

![M2 Real corners](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=50x+40y$; $2x+y\le100$, $x+2y\le80$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** On the axes: the smaller cuts.

**Step 1.** $(50,0)$: $2500$; $(40,20)$: $2800$; $(0,40)$: $1600$.

**✅ Answer.** $2800$ at $(40,20)$

> [!WARNING]
> **Trap.** $(0,80)$ or $(20,40)$.

</details>

---

<a id="m3"></a>
### M3 · Two at least

![M3 Two at least](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum of $Z=10x+12y$; $4x+2y\ge40$, $2x+5y\ge50$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** On the axes: the larger cuts.

**Step 1.** $(0,20)$: $240$; $(6.25,7.5)$: $152.5$; $(25,0)$: $250$.

**✅ Answer.** $152.5$ at $(6.25,7.5)$

> [!WARNING]
> **Trap.** $(10,0)$: $20\lt50$.

</details>

---

<a id="m4"></a>
### M4 · Large numbers

![M4 Large numbers](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=3000x+5000y$; $2x+y\le100$, $x+3y\le180$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** Solve both equations.

**Step 1.** $(50,0)$: $150\thinspace 000$; $(24,52)$: $332\thinspace 000$; $(0,60)$: $300\thinspace 000$.

**✅ Answer.** $332\thinspace 000$ at $(24,52)$

> [!WARNING]
> **Trap.** $(36,48)$: $72+48\gt100$.

</details>

---

<a id="m5"></a>
### M5 · One is not needed

![M5 One is not needed](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum of $Z=10x+12y$; $2x+y\ge4$, $3x+2y\ge5$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** Does the second line cut anything?

**Step 1.** $(0,4)$: $48$; $(2,0)$: $20$. Both obey $3x+2y\ge5$.

**✅ Answer.** $20$ at $(2,0)$

> [!WARNING]
> **Trap.** $(0,2.5)$.

</details>

---

<a id="m6"></a>
### M6 · Lamps

![M6 Lamps](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Lamp: $2$ h grinding, $3$ h spraying. Shade: $1$ h, $2$ h. Per day at most $12$ h grinding, $20$ h spraying. Profit $5$ and $3$. Best plan?

> [!TIP]
> 🧭 **Think first.** $2x+y\le12$, $3x+2y\le20$.

**Step 1.** $(6,0)$: $30$; $(4,4)$: $32$; $(0,10)$: $30$.

**✅ Answer.** $4$ and $4$: $32$

> [!WARNING]
> **Trap.** $(0,12)$: $24\gt20$.

</details>

---

<a id="m7"></a>
### M7 · Screws

![M7 Screws](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Packet A: $4$ min on the automatic, $6$ min on the hand machine; packet B: $6$ and $3$ min. Each machine runs $4$ h. Profit $0.70$ and $1.00$. Largest profit?

> [!TIP]
> 🧭 **Think first.** $4$ h $=240$ min.

**Step 1.** $(40,0)$: $28$; $(30,20)$: $41$; $(0,40)$: $40$.

**✅ Answer.** $30$ of A, $20$ of B: $41$

> [!WARNING]
> **Trap.** $4x+6y\le4$.

</details>

---

<a id="m8"></a>
### M8 · The same at two corners

![M8 The same at two corners](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Corners $(0,0),(5,0),(3,4),(0,5)$. $Z=px+qy$ with $p,q\gt0$ has its maximum at both $(3,4)$ and $(0,5)$. Relation of $p,q$?

> [!TIP]
> 🧭 **Think first.** Set equal.

**Step 1.** $3p+4q=5q$.

**✅ Answer.** $q=3p$

> [!WARNING]
> **Trap.** $p=3q$.

</details>

---

<a id="m9"></a>
### M9 · Does it stop?

![M9 Does it stop?](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=-x+2y$; $x\ge3$, $x+y\ge5$, $x+2y\ge6$; $y\ge0$?

> [!TIP]
> 🧭 **Think first.** Largest corner value is $1$ at $(3,2)$. More possible?

**Step 1.** $(3,10)$ is feasible: $17$.

**✅ Answer.** no maximum

> [!WARNING]
> **Trap.** $1$.

</details>

---

<a id="m10"></a>
### M10 · Against each other

![M10 Against each other](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=x+y$; $x-y\le-1$, $-x+y\le0$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** $y\ge x+1$ and $y\le x$.

**Step 1.** Both together: impossible.

**✅ Answer.** no solution

> [!WARNING]
> **Trap.** Drawing only one.

</details>

---

<a id="m11"></a>
### M11 · Transport

![M11 Transport](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $P$ has $8$ units, $Q$ has $6$. $A,B,C$ need $5,5,4$. Costs per unit from $P$: $160,100,150$; from $Q$: $100,120,100$. Cheapest plan?

> [!TIP]
> 🧭 **Think first.** $x$ from $P$ to $A$, $y$ from $P$ to $B$; all others follow.

**Step 1.** $x+y\le8$, $x+y\ge4$, $x\le5$, $y\le5$; $Z=10x-70y+1900$.

**Step 2.** Best at $(0,5)$.

**✅ Answer.** $P$: $0,5,3$; $Q$: $5,0,1$; cost $1550$

> [!WARNING]
> **Trap.** Forgetting $8-x-y\le4$.

</details>

---

<a id="m12"></a>
### M12 · Air tickets

![M12 Air tickets](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A plane has $200$ seats. Profit: executive $1000$, economy $600$. At least $20$ executive; economy at least $4$ times executive. Largest profit?

> [!TIP]
> 🧭 **Think first.** $x\ge20$, $y\ge4x$, $x+y\le200$.

**Step 1.** $(20,80)$: $68\thinspace 000$; $(20,180)$: $128\thinspace 000$; $(40,160)$: $136\thinspace 000$.

**✅ Answer.** $40$ and $160$: $136\thinspace 000$

> [!WARNING]
> **Trap.** $x\ge4y$.

</details>

---

<a id="m13"></a>
### M13 · Fertiliser

![M13 Fertiliser](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $F_1$: $10\%$ nitrogen, $6\%$ phosphoric acid, $6$ rupees per kg. $F_2$: $5\%$, $10\%$, $5$ rupees. At least $14$ kg of each are needed. Smallest cost?

> [!TIP]
> 🧭 **Think first.** $0.1x+0.05y\ge14$; $0.06x+0.1y\ge14$.

**Step 1.** $(0,280)$: $1400$; $(100,80)$: $1000$; $\left(\frac{700}3,0\right)$: $1400$.

**✅ Answer.** $100$ kg and $80$ kg: $1000$

> [!WARNING]
> **Trap.** $10x+5y\ge14$.

</details>

---

<a id="m14"></a>
### M14 · Both ends

![M14 Both ends](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Minimum and maximum of $Z=x+2y$; $x+2y\ge100$, $2x-y\le0$, $2x+y\le200$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** $Z$ is parallel to the first line.

**Step 1.** $(0,50)$: $100$; $(20,40)$: $100$; $(50,100)$: $250$; $(0,200)$: $400$.

**✅ Answer.** min $100$ on the edge from $(0,50)$ to $(20,40)$; max $400$ at $(0,200)$

> [!WARNING]
> **Trap.** Only one point for the minimum.

</details>

---

<a id="m15"></a>
### M15 · Trips

![M15 Trips](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Van I carries $3$ t for $6$ per trip, van II $5$ t for $8$. At least $15$ trips and at least $70$ t. Smallest cost? With whole trips?

> [!TIP]
> 🧭 **Think first.** $x+y\ge15$, $3x+5y\ge70$.

**Step 1.** $(0,15)$: $120$; $(2.5,12.5)$: $115$; $\left(\frac{70}3,0\right)$: $140$.

**Step 2.** Whole points near it: $(2,13)$: $116$.

**✅ Answer.** $115$; whole trips: $116$ at $(2,13)$

> [!WARNING]
> **Trap.** $(15,0)$: only $45$ t.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · For which goal?

![A1 For which goal?](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Region: $x+2y\le10$, $3x+y\le15$; $x,y\ge0$. For which $a$ has $Z=ax+y$ its maximum at $(4,3)$?

> [!TIP]
> 🧭 **Think first.** Slopes of the two edges.

**Step 1.** $-\frac12$ and $-3$.

**✅ Answer.** $\frac12\le a\le3$

> [!WARNING]
> **Trap.** Only one side.

</details>

---

<a id="a2"></a>
### A2 · Whole plan

![A2 Whole plan](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Maximum of $Z=5x+4y$; $6x+4y\le24$, $x+2y\le6$; $x,y\ge0$: (a) all numbers, (b) whole numbers?

> [!TIP]
> 🧭 **Think first.** Do not round.

**Step 1.** (a) $\left(3,\frac32\right)$. (b) $(3,1)$: $19$; $(2,2)$: $18$; $(4,0)$: $20$.

**✅ Answer.** (a) $21$; (b) $20$ at $(4,0)$

> [!WARNING]
> **Trap.** $(3,1)$: $19$.

</details>

---

<a id="a3"></a>
### A3 · Nearest and farthest

![A3 Nearest and farthest](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+2y\ge5$, $2x+y\ge4$, $x+y\le6$; $x,y\ge0$. Smallest and largest value of $x^2+y^2$?

> [!TIP]
> 🧭 **Think first.** Square of the distance from the origin.

**Step 1.** Foot on $x+2y=5$: $(1,2)$, feasible: $5$.

**Step 2.** Corners $(6,0)$ and $(0,6)$: $36$.

**✅ Answer.** $5$; $36$

> [!WARNING]
> **Trap.** Foot on $2x+y=4$: not feasible.

</details>

---

<a id="a4"></a>
### A4 · Proof without a picture

![A4 Proof without a picture](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show with the conditions only: $2x+y\le100$, $x+2y\le80$ give $50x+40y\le2800$.

> [!TIP]
> 🧭 **Think first.** Multipliers $u,v$: $2u+v=50$, $u+2v=40$.

**Step 1.** $u=20$, $v=10$: $2000+800$.

**✅ Answer.** $20\cdot$ I $+10\cdot$ II; equality at $(40,20)$

> [!WARNING]
> **Trap.** Negative multipliers.

</details>

---

<a id="a5"></a>
### A5 · Square on its corner

![A5 Square on its corner](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\lvert x\rvert+\lvert y\rvert\le4$. Largest value of $3x-5y$? Area of the region?

> [!TIP]
> 🧭 **Think first.** Corners on the axes.

**Step 1.** $(0,-4)$: $20$. Diagonals $8$ and $8$.

**✅ Answer.** $20$; $32$

> [!WARNING]
> **Trap.** $8\cdot4=32$ as $3\cdot4+5\cdot4$.

</details>

---

<a id="a6"></a>
### A6 · Find the limit

![A6 Find the limit](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+y\ge k$, $x+2y\ge8$; $x,y\ge0$. The minimum of $2x+3y$ is $14$. $k$?

> [!TIP]
> 🧭 **Think first.** For $4\le k\le8$ the corner is $(2k-8,8-k)$.

**Step 1.** $2(2k-8)+3(8-k)=k+8$. For $k\lt4$: $12$; for $k\gt8$: $2k\gt16$.

**✅ Answer.** $k=6$

> [!WARNING]
> **Trap.** $k=7$ from $2k=14$.

</details>

---

<a id="a7"></a>
### A7 · Slope as a goal

![A7 Slope as a goal](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+y\le4$, $x\ge1$, $y\ge0$. Range of $\frac{y+2}{x+1}$?

> [!TIP]
> 🧭 **Think first.** Slope from $(-1,-2)$ to the point.

**Step 1.** $(1,0)$: $1$; $(4,0)$: $\frac25$; $(1,3)$: $\frac52$.

**✅ Answer.** from $\frac25$ to $\frac52$

> [!WARNING]
> **Trap.** Not linear, so not at corners.

</details>

---

<a id="a8"></a>
### A8 · Count them

![A8 Count them](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many whole-number points has $3x+2y\le12$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** Column by column.

**Step 1.** $x=0,\ldots,4$: $7+5+4+2+1$.

**✅ Answer.** $19$

> [!WARNING]
> **Trap.** Area $12$.

</details>

---

<a id="a9"></a>
### A9 · Area of the region

![A9 Area of the region](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Area of $x+2y\le10$, $3x+y\le15$; $x,y\ge0$?

> [!TIP]
> 🧭 **Think first.** Corners $(0,0),(5,0),(4,3),(0,5)$.

**Step 1.** $\frac12(5\cdot3+4\cdot5)$.

**✅ Answer.** $17.5$

> [!WARNING]
> **Trap.** $5\cdot5$.

</details>

---

<a id="a10"></a>
### A10 · The weaker side

![A10 The weaker side](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+y\le10$; $x,y\ge0$. Make the **smaller** of $x+2y$ and $3x+y$ as large as possible.

> [!TIP]
> 🧭 **Think first.** On $x+y=10$ one grows, one falls.

**Step 1.** $20-x=10+2x$: $x=\frac{10}3$.

**✅ Answer.** $\frac{50}3$ at $\left(\frac{10}3,\frac{20}3\right)$

> [!WARNING]
> **Trap.** Best of only one.

</details>

---

<a id="a11"></a>
### A11 · Price of an hour

![A11 Price of an hour](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Lamps again: $2x+y\le12$, $3x+2y\le20$, $Z=5x+3y$ (maximum $32$). What is one more hour of grinding worth? Of spraying?

> [!TIP]
> 🧭 **Think first.** Multipliers: $2u+3v=5$, $u+2v=3$.

**Step 1.** $u=v=1$.

**Step 2.** Check: $13,20$: $(6,1)$: $33$; $12,21$: $(3,6)$: $33$.

**✅ Answer.** $1$ each

> [!WARNING]
> **Trap.** $5$ or $3$.

</details>

---

<a id="a12"></a>
### A12 · Distances with corners

![A12 Distances with corners](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Smallest value of $\lvert x-2\rvert+\lvert y-3\rvert$, if $x+y\ge9$?

> [!TIP]
> 🧭 **Think first.** $\lvert u\rvert\ge u$.

**Step 1.** $\ge(x-2)+(y-3)\ge4$.

**✅ Answer.** $4$, e.g. at $(4,5)$

> [!WARNING]
> **Trap.** $\frac4{\sqrt2}$ (straight distance).

</details>

---

<a id="a13"></a>
### A13 · Powers

![A13 Powers](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+2y\le8$, $3x+2y\le12$; $x,y\ge0$. Largest value of $4^x\cdot8^y$?

> [!TIP]
> 🧭 **Think first.** $2^{2x+3y}$.

**Step 1.** $(4,0)$: $8$; $(2,3)$: $13$; $(0,4)$: $12$.

**✅ Answer.** $2^{13}=8192$

> [!WARNING]
> **Trap.** $4^4$.

</details>

---

<a id="a14"></a>
### A14 · Known sums

![A14 Known sums](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $1\le x+y\le3$ and $-1\le x-y\le4$. Range of $4x+2y$?

> [!TIP]
> 🧭 **Think first.** Write it as $u(x+y)+v(x-y)$.

**Step 1.** $u=3$, $v=1$: from $3-1$ to $9+4$.

**✅ Answer.** from $2$ to $13$

> [!WARNING]
> **Trap.** First ranges of $x$ and of $y$: too wide.

</details>

---

<a id="a15"></a>
### A15 · Three unknowns

![A15 Three unknowns](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+y+z=10$, $x\le4$, $y\le5$; $x,y,z\ge0$. Smallest value of $2x+3y+4z$?

> [!TIP]
> 🧭 **Think first.** $z=10-x-y$.

**Step 1.** $40-2x-y$: $x=4$, $y=5$, $z=1$.

**✅ Answer.** $27$

> [!WARNING]
> **Trap.** $x=10$: not allowed.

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
