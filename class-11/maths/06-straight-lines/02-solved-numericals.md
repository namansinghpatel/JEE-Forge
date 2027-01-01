# Straight Lines — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** areas and lengths in units of the coordinate system. $\theta$ is the angle of the line with the positive $x$-axis, $0\le\theta\lt180^\circ$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Distance and midpoint · [B2](#b2) Dividing a segment · [B3](#b3) Area of a triangle · [B4](#b4) Slope · [B5](#b5) Point and slope · [B6](#b6) Two points · [B7](#b7) Intercepts · [B8](#b8) Parallel line · [B9](#b9) Perpendicular line · [B10](#b10) Distance from a point · [B11](#b11) Parallel lines · [B12](#b12) On one line? · [B13](#b13) Intersection · [B14](#b14) Centroid · [B15](#b15) Lines parallel to the axes

**🟡 Medium** — [M1](#m1) Angle between lines · [M2](#m2) Foot of the perpendicular · [M3](#m3) Equal intercepts · [M4](#m4) Triangle with the axes · [M5](#m5) Family of lines · [M6](#m6) Concurrent lines · [M7](#m7) Median, altitude · [M8](#m8) Orthocentre · [M9](#m9) Circumcentre · [M10](#m10) Bisectors · [M11](#m11) Same side? · [M12](#m12) Locus · [M13](#m13) Points on a line at a distance · [M14](#m14) Parallelogram · [M15](#m15) Shifted origin

**🔴 Advanced** — [A1](#a1) Shortest way with a mirror · [A2](#a2) Least area · [A3](#a3) Always through one point · [A4](#a4) Statements about four lines · [A5](#a5) Pair of lines · [A6](#a6) Which bisector? · [A7](#a7) Matching: centres · [A8](#a8) Triangle from two altitudes · [A9](#a9) Joint equation · [A10](#a10) Greatest difference · [A11](#a11) Fixed distance · [A12](#a12) Sum of the squares of distances · [A13](#a13) Rotated line · [A14](#a14) Integer coordinates · [A15](#a15) Square from the origin

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Distance and midpoint

![B1 Distance and midpoint](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

$A(2,-1)$, $B(5,3)$. Find $AB$ and the midpoint.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- two points → differences of the coordinates

**2. Which idea, and why?** **Pythagoras** for the distance, the mean for the middle.

📖 **Not clear yet? Read:** [Lesson 1: Every point has an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $AB=\sqrt{3^2+4^2}$.

**Step 2.** Midpoint: mean of the coordinates.

**✅ Answer.** $5$; $\left(\dfrac72,1\right)$

**🔍 Does it make sense?** Steps $3$ and $4$: $5$. Middle of $2$ and $5$: $3.5$. ✓

**🩺 Where students slip.** $3-(-1)=2$.

</details>

---

<a id="b2"></a>
### B2 · Dividing a segment

![B2 Dividing a segment](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Which point divides $A(1,2)$, $B(7,8)$ internally in the ratio $AP:PB=1:2$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "internally in the ratio $1:2$" → weighted mean

**2. Which idea, and why?** $P$ is nearer to $A$, so $A$ weighs more.

📖 **Not clear yet? Read:** [Lesson 1: Every point has an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $P=\left(\dfrac{1\cdot7+2\cdot1}3,\ \dfrac{1\cdot8+2\cdot2}3\right)$.

**✅ Answer.** $(3,4)$

**🔍 Does it make sense?** One third of the way: $1+2=3$, $2+2=4$. ✓

**🩺 Where students slip.** Giving the weight $1$ to $A$: $(5,6)$.

</details>

---

<a id="b3"></a>
### B3 · Area of a triangle

![B3 Area of a triangle](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find the area of the triangle $(1,1),(5,1),(3,6)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- three corners → area formula

**2. Which idea, and why?** It works for every position of the triangle.

📖 **Not clear yet? Read:** [Lesson 2: Area from the coordinates](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\frac12|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|=\frac12|1(-5)+5(5)+3(0)|$.

**✅ Answer.** $10$

**🔍 Does it make sense?** Base $4$, height $5$: $10$. ✓

</details>

---

<a id="b4"></a>
### B4 · Slope

![B4 Slope](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find the slope of the line through $(1,2)$ and $(4,8)$, and its angle if the slope were $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "slope" → up ÷ right

**2. Which idea, and why?** $m=\tan\theta$.

📖 **Not clear yet? Read:** [Lesson 3: Slope: how steep?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $m=\dfrac{8-2}{4-1}$.

**Step 2.** $\tan\theta=1$.

**✅ Answer.** $2$; $45^\circ$

**🔍 Does it make sense?** From $1$ to $4$: $3$ right, $6$ up. ✓

**🩺 Where students slip.** Right ÷ up.

</details>

---

<a id="b5"></a>
### B5 · Point and slope

![B5 Point and slope](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the line through $(2,-3)$ with slope $4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- point and slope → $y-y_1=m(x-x_1)$

**2. Which idea, and why?** Every point of the line has the same slope to $(2,-3)$.

📖 **Not clear yet? Read:** [Lesson 4: The equation is a test](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $y+3=4(x-2)$.

**✅ Answer.** $4x-y-11=0$

**🔍 Does it make sense?** $8+3-11=0$. ✓

</details>

---

<a id="b6"></a>
### B6 · Two points

![B6 Two points](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find the line through $(1,3)$ and $(3,-1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- two points → slope first

**2. Which idea, and why?** Then it is point and slope.

📖 **Not clear yet? Read:** [Lesson 4: The equation is a test](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $m=\dfrac{-4}2=-2$.

**Step 2.** $y-3=-2(x-1)$.

**✅ Answer.** $2x+y-5=0$

**🔍 Does it make sense?** $(3,-1)$: $6-1-5=0$. ✓

</details>

---

<a id="b7"></a>
### B7 · Intercepts

![B7 Intercepts](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Which intercepts has $3x-4y=12$ on the axes?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "intercepts" → put $0$ for the other letter

**2. Which idea, and why?** On the $x$-axis $y=0$.

📖 **Not clear yet? Read:** [Lesson 4: The equation is a test](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $y=0$: $x=4$. $x=0$: $y=-3$.

**✅ Answer.** $4$ on the $x$-axis, $-3$ on the $y$-axis

**🔍 Does it make sense?** $\dfrac x4+\dfrac y{-3}=1$. ✓

</details>

---

<a id="b8"></a>
### B8 · Parallel line

![B8 Parallel line](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find the line through $(1,-2)$ parallel to $3x+4y=5$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "parallel" → same left side

**2. Which idea, and why?** Same $a$ and $b$: same direction.

📖 **Not clear yet? Read:** [Lesson 7: The arrow (a, b)](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Same left side: $3x+4y=k$.

**Step 2.** $k=3-8$.

**✅ Answer.** $3x+4y+5=0$

**🔍 Does it make sense?** $3-8+5=0$. ✓

</details>

---

<a id="b9"></a>
### B9 · Perpendicular line

![B9 Perpendicular line](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Find the line through $(2,1)$ perpendicular to $2x-3y=6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "perpendicular" → exchange, one sign

**2. Which idea, and why?** $(3,2)\cdot(2,-3)=0$.

📖 **Not clear yet? Read:** [Lesson 7: The arrow (a, b)](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** Exchange the coefficients and change one sign: $3x+2y=k$.

**Step 2.** $k=6+2$.

**✅ Answer.** $3x+2y=8$

**🔍 Does it make sense?** Slopes $\dfrac23$ and $-\dfrac32$: product $-1$. ✓

</details>

---

<a id="b10"></a>
### B10 · Distance from a point

![B10 Distance from a point](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find the distance of $(3,-2)$ from $4x-3y+7=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- point and line → distance formula

**2. Which idea, and why?** Put the point in, divide by the length of $(a,b)$.

📖 **Not clear yet? Read:** [Lesson 7: The arrow (a, b)](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\dfrac{|12+6+7|}{\sqrt{16+9}}$.

**✅ Answer.** $5$

**🔍 Does it make sense?** $\dfrac{25}5=5$. ✓

**🩺 Where students slip.** Leaving out the root below.

</details>

---

<a id="b11"></a>
### B11 · Parallel lines

![B11 Parallel lines](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find the distance between $3x+4y=5$ and $6x+8y=30$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- parallel, different factors → make them equal

**2. Which idea, and why?** $\dfrac{|c_1-c_2|}{\sqrt{a^2+b^2}}$ only for equal $a,b$.

📖 **Not clear yet? Read:** [Lesson 7: The arrow (a, b)](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** Make the left sides equal: $3x+4y=15$.

**Step 2.** $\dfrac{|15-5|}5$.

**✅ Answer.** $2$

**🔍 Does it make sense?** From the origin: $1$ and $3$: difference $2$. ✓

**🩺 Where students slip.** $\dfrac{25}5=5$.

</details>

---

<a id="b12"></a>
### B12 · On one line?

![B12 On one line?](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Are $(1,4)$, $(3,-2)$ and $(4,-5)$ collinear?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "collinear" → equal slopes

**2. Which idea, and why?** One common point and the same slope: one line.

📖 **Not clear yet? Read:** [Lesson 2: Area from the coordinates](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** Slopes: $\dfrac{-6}2=-3$ and $\dfrac{-3}1=-3$.

**✅ Answer.** Yes

**🔍 Does it make sense?** $y=-3x+7$ fits all three. ✓

</details>

---

<a id="b13"></a>
### B13 · Intersection

![B13 Intersection](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Where do $x+y=5$ and $2x-y=1$ meet?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "where do they meet" → two equations

**2. Which idea, and why?** The point fulfils both.

📖 **Not clear yet? Read:** [Lesson 9: All lines through one point](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** Add: $3x=6$.

**✅ Answer.** $(2,3)$

**🔍 Does it make sense?** $2+3=5$, $4-3=1$. ✓

</details>

---

<a id="b14"></a>
### B14 · Centroid

![B14 Centroid](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find the centroid of $(0,0),(6,0),(3,9)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "centroid" → mean of the corners

**2. Which idea, and why?** It is the centre of gravity.

📖 **Not clear yet? Read:** [Lesson 1: Every point has an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** Mean of the three points.

**✅ Answer.** $(3,3)$

**🔍 Does it make sense?** $\dfrac93=3$ twice. ✓

</details>

---

<a id="b15"></a>
### B15 · Lines parallel to the axes

![B15 Lines parallel to the axes](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Write the equations of the lines through $(4,-7)$ parallel to the axes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- parallel to an axis → one coordinate stays

**2. Which idea, and why?** On a vertical line only $y$ changes.

📖 **Not clear yet? Read:** [Lesson 4: The equation is a test](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Parallel to the $y$-axis: $x$ is constant. Parallel to the $x$-axis: $y$ is constant.

**✅ Answer.** $x=4$ and $y=-7$

**🔍 Does it make sense?** They meet in $(4,-7)$. ✓

**🩺 Where students slip.** Writing $y=4$.

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Angle between lines

![M1 Angle between lines](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find the acute angle between $2x-y+3=0$ and $x-3y+2=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "acute angle between" → slopes and formula with bars

**2. Which idea, and why?** The difference of two angles has the tangent $\dfrac{m_1-m_2}{1+m_1m_2}$.

**3. My strategy.** Slopes, put in, angle.

📖 **Not clear yet? Read:** [Lesson 5: The angle between two lines](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Slopes $m_1=2$, $m_2=\dfrac13$. $\tan\theta=\left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$.

**Step 1.** $\tan\theta=\dfrac{5/3}{5/3}=1$.

**✅ Answer.** $45^\circ$

**🔍 Does it make sense?** $63.4°-18.4°=45°$. ✓

**🩺 Where students slip.** Forgetting the modulus and getting an obtuse angle.

</details>

---

<a id="m2"></a>
### M2 · Foot of the perpendicular

![M2 Foot of the perpendicular](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find the foot of the perpendicular from $(3,8)$ to $x+3y=7$ and the mirror image of the point.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "foot", "image" → walk along the normal

**2. Which idea, and why?** The shortest way to the line has the direction $(a,b)$.

**3. My strategy.** Find the walking number, once for the foot, twice for the image.

📖 **Not clear yet? Read:** [Lesson 8: Foot and mirror image](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Move from the point in the direction of the normal $(1,3)$.

**Step 1.** $\dfrac{x-3}1=\dfrac{y-8}3=-\dfrac{3+24-7}{10}=-2$: foot $(1,2)$.

**Step 2.** Image: twice as far, $-4$ instead of $-2$.

**✅ Answer.** Foot $(1,2)$, image $(-1,-4)$

**🔍 Does it make sense?** Foot: $1+6=7$. Middle of $(3,8)$ and $(-1,-4)$: $(1,2)$. ✓

**🩺 Where students slip.** Forgetting the factor $2$ for the image.

</details>

---

<a id="m3"></a>
### M3 · Equal intercepts

![M3 Equal intercepts](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find the lines through $(3,4)$ whose intercepts are equal in size and sign.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "equal intercepts" → $x+y=a$; and the special case $0$

**2. Which idea, and why?** The form $\dfrac xa+\dfrac ya=1$ needs $a\ne0$.

**3. My strategy.** Put the point in, then think of the origin.

📖 **Not clear yet? Read:** [Lesson 4: The equation is a test](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $\dfrac xa+\dfrac ya=1$. But one more line has equal intercepts.

**Step 1.** $x+y=a=7$.

**Step 2.** Through the origin both intercepts are $0$: $y=\dfrac43x$.

**✅ Answer.** $x+y=7$ and $4x-3y=0$

**🔍 Does it make sense?** $3+4=7$; $12-12=0$. ✓

**🩺 Where students slip.** Losing the line through the origin: the intercept form cannot show it.

</details>

---

<a id="m4"></a>
### M4 · Triangle with the axes

![M4 Triangle with the axes](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A line through $(2,3)$ forms a triangle of area $12$ with the positive axes. Find it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "area $12$" with the axes → $\tfrac12ab=12$
- "through $(2,3)$" → $\dfrac2a+\dfrac3b=1$

**2. Which idea, and why?** Two conditions for two unknowns.

**3. My strategy.** Express $b$, one quadratic in $a$.

📖 **Not clear yet? Read:** [Lesson 14: Which tool? Least and greatest](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Intercepts $a,b$: $ab=24$ and $\dfrac2a+\dfrac3b=1$.

**Step 1.** $2b+3a=ab=24$, $b=\dfrac{24-3a}2$.

**Step 2.** $a(24-3a)=48\Rightarrow(a-4)^2=0$.

**✅ Answer.** $\dfrac x4+\dfrac y6=1$, that is $3x+2y=12$

**🔍 Does it make sense?** $\dfrac24+\dfrac36=1$, $\dfrac{4\cdot6}2=12$. ✓

**🩺 Where students slip.** Taking area $=ab$ instead of $\frac{ab}2$.

</details>

---

<a id="m5"></a>
### M5 · Family of lines

![M5 Family of lines](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Find the line through the intersection of $x+2y=3$ and $2x-y=1$ that is parallel to $3x+y=8$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "through the intersection" → family
- "parallel" → ratio of the coefficients

**2. Which idea, and why?** $L_1+\lambda L_2$ is zero where both are zero.

**3. My strategy.** Collect $x$ and $y$, fix $\lambda$.

📖 **Not clear yet? Read:** [Lesson 9: All lines through one point](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** All lines through the intersection: $L_1+\lambda L_2=0$.

**Step 1.** $(1+2\lambda)x+(2-\lambda)y-(3+\lambda)=0$.

**Step 2.** $\dfrac{1+2\lambda}{2-\lambda}=3\Rightarrow\lambda=1$.

**✅ Answer.** $3x+y=4$

**🔍 Does it make sense?** $(1,1)$: $3+1=4$. ✓

**🩺 Where students slip.** Finding the intersection $(1,1)$ is just as good. Do not do both.

</details>

---

<a id="m6"></a>
### M6 · Concurrent lines

![M6 Concurrent lines](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

For which $k$ do $x+y=3$, $2x-y=0$ and $kx+3y=7$ meet in one point?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "meet in one point" → the point of two lies on the third

**2. Which idea, and why?** The two lines without $k$ give the point.

**3. My strategy.** Intersect, put in.

📖 **Not clear yet? Read:** [Lesson 9: All lines through one point](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Two of the lines have no $k$. Intersect them.

**Step 1.** $x=1$, $y=2$.

**Step 2.** $k+6=7$.

**✅ Answer.** $k=1$

**🔍 Does it make sense?** $1+6=7$. ✓

**🩺 Where students slip.** Starting with the determinant. It works but takes longer.

</details>

---

<a id="m7"></a>
### M7 · Median, altitude

![M7 Median, altitude](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$A(1,2)$, $B(5,4)$, $C(3,8)$. Find the median from $A$ and the altitude from $A$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "median" → midpoint
- "altitude" → perpendicular slope

**2. Which idea, and why?** Both start in $A$; only the second condition differs.

**3. My strategy.** One fact about $BC$ for each line.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Median: through the midpoint of $BC$. Altitude: perpendicular to $BC$.

**Step 1.** Midpoint $(4,6)$: slope $\dfrac43$.

**Step 2.** $BC$ has slope $-2$: altitude has slope $\dfrac12$.

**✅ Answer.** $4x-3y+2=0$; $x-2y+3=0$

**🔍 Does it make sense?** $A$: $4-6+2=0$ and $1-4+3=0$. ✓

**🩺 Where students slip.** Exchanging the two. A median need not be perpendicular.

</details>

---

<a id="m8"></a>
### M8 · Orthocentre

![M8 Orthocentre](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find the orthocentre of $(0,0),(4,0),(1,3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "orthocentre" → altitudes meet

**2. Which idea, and why?** Two lines fix the point.

**3. My strategy.** Choose the two easiest: one side lies on the $x$-axis.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Two altitudes are enough.

**Step 1.** Altitude from $(1,3)$: $x=1$.

**Step 2.** Side from $(4,0)$ to $(1,3)$ has slope $-1$: altitude from $(0,0)$ is $y=x$.

**✅ Answer.** $(1,1)$

**🔍 Does it make sense?** $(1,1)$ to $(4,0)$: slope $-\dfrac13$; side $(0,0)(1,3)$: slope $3$. ✓

**🩺 Where students slip.** Calculating the third altitude too. It gives nothing new.

</details>

---

<a id="m9"></a>
### M9 · Circumcentre

![M9 Circumcentre](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find the circumcentre and the circumradius of $(0,0),(6,0),(0,8)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- corners on both axes → right angle

**2. Which idea, and why?** **Thales:** the hypotenuse is a diameter.

**3. My strategy.** See the right angle first, then the midpoint.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Right angle at the origin.

**Step 1.** The circumcentre is the midpoint of the hypotenuse.

**Step 2.** $R=\dfrac{10}2$.

**✅ Answer.** $(3,4)$, $R=5$

**🔍 Does it make sense?** Distances from $(3,4)$: $5,5,5$. ✓

**🩺 Where students slip.** Setting up perpendicular bisectors without looking at the triangle.

</details>

---

<a id="m10"></a>
### M10 · Bisectors

![M10 Bisectors](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Find the bisectors of the angles between $3x-4y+7=0$ and $12x+5y-2=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "bisectors" → two equal distances

**2. Which idea, and why?** The sign $\pm$ gives both angles.

**3. My strategy.** Divide by $5$ and $13$, clear the fractions, both signs.

📖 **Not clear yet? Read:** [Lesson 11: Exactly in the middle: bisectors](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** Points on a bisector have equal distances from both lines.

**Step 1.** $\dfrac{3x-4y+7}5=\pm\dfrac{12x+5y-2}{13}$.

**Step 2.** $+$: $39x-52y+91=60x+25y-10$. $-$: $39x-52y+91=-60x-25y+10$.

**✅ Answer.** $21x+77y-101=0$ and $11x-3y+9=0$

**🔍 Does it make sense?** $21\cdot11-77\cdot3=0$: perpendicular. ✓

**🩺 Where students slip.** Leaving out one of the two signs.

</details>

---

<a id="m11"></a>
### M11 · Same side?

![M11 Same side?](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Are $(1,1)$ and $(2,-3)$ on the same side of $3x-2y-5=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "same side" → compare signs

**2. Which idea, and why?** The left side is positive on one side, negative on the other.

**3. My strategy.** Put in both points.

📖 **Not clear yet? Read:** [Lesson 7: The arrow (a, b)](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Put both points into the left side and compare the signs.

**Step 1.** $3-2-5=-4$ and $6+6-5=7$.

**✅ Answer.** No, on different sides

**🔍 Does it make sense?** $-4$ and $7$: different. ✓

**🩺 Where students slip.** Judging from a bad sketch.

</details>

---

<a id="m12"></a>
### M12 · Locus

![M12 Locus](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

A point $P$ is always twice as far from the $x$-axis as from the line $x=3$. Find its path.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "twice as far from ... as from" → equation with distances

**2. Which idea, and why?** The distance to the $x$-axis is $|k|$, to $x=3$ it is $|h-3|$.

**3. My strategy.** Write with $(h,k)$, open the bars, two cases.

📖 **Not clear yet? Read:** [Lesson 13: The path of a moving point](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Call $P(h,k)$ and write the condition as an equation.

**Step 1.** $|k|=2|h-3|$.

**Step 2.** Two cases.

**✅ Answer.** The two lines $y=2x-6$ and $y=-2x+6$

**🔍 Does it make sense?** $(4,2)$: $2=2\cdot1$. ✓

**🩺 Where students slip.** Dropping the modulus and losing one line.

</details>

---

<a id="m13"></a>
### M13 · Points on a line at a distance

![M13 Points on a line at a distance](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Which points of the line $x-y=1$ are $2\sqrt2$ away from $(3,2)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- point on the line, distance $r$ → walk

**2. Which idea, and why?** $\cos\theta$ and $\sin\theta$ split the way into right and up.

**3. My strategy.** Direction, then $\pm r$.

📖 **Not clear yet? Read:** [Lesson 6: Walking along the line](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $(3,2)$ lies on the line. Walk along the line with $x=3+r\cos\theta$, $y=2+r\sin\theta$.

**Step 1.** Slope $1$: $\cos\theta=\sin\theta=\dfrac1{\sqrt2}$.

**Step 2.** $r=\pm2\sqrt2$: steps $\pm2$.

**✅ Answer.** $(5,4)$ and $(1,0)$

**🔍 Does it make sense?** $(5,4)$: $\sqrt{4+4}=2\sqrt2$, $5-4=1$. ✓

**🩺 Where students slip.** Taking only one direction.

</details>

---

<a id="m14"></a>
### M14 · Parallelogram

![M14 Parallelogram](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Three corners of a parallelogram $ABCD$ are $A(1,2)$, $B(4,3)$, $C(6,6)$. Find $D$ and the area.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "parallelogram $ABCD$" → $A+C=B+D$

**2. Which idea, and why?** The diagonals halve each other.

**3. My strategy.** $D$, then two sides, area as a cross product.

📖 **Not clear yet? Read:** [Lesson 1: Every point has an address](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** The diagonals have the same midpoint: $A+C=B+D$.

**Step 1.** $D=(1+6-4,\ 2+6-3)$.

**Step 2.** Area $=|\overrightarrow{AB}\times\overrightarrow{AD}|=|3\cdot3-1\cdot2|$.

**✅ Answer.** $D(3,5)$, area $7$

**🔍 Does it make sense?** $\overrightarrow{AD}=(2,3)=\overrightarrow{BC}$. ✓

**🩺 Where students slip.** Giving a different fourth corner by mixing up the order of the letters.

</details>

---

<a id="m15"></a>
### M15 · Shifted origin

![M15 Shifted origin](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

The origin is moved to $(1,-2)$ (axes stay parallel). What does $x^2+y^2-2x+4y=4$ become?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "origin is moved" → $x=X+1$, $y=Y-2$

**2. Which idea, and why?** Old coordinate = new one + shift.

**3. My strategy.** Put in, multiply out, collect.

📖 **Not clear yet? Read:** [Lesson 13: The path of a moving point](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $x=X+1$, $y=Y-2$.

**Step 1.** $(X+1)^2+(Y-2)^2-2(X+1)+4(Y-2)=4$.

**Step 2.** All linear terms cancel: $X^2+Y^2-5=4$.

**✅ Answer.** $X^2+Y^2=9$

**🔍 Does it make sense?** The circle has the centre $(1,-2)$ and radius $3$. ✓

**🩺 Where students slip.** Putting $x=X-1$. The new origin has $X=0$ and $x=1$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Shortest way with a mirror

![A1 Shortest way with a mirror](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A light ray goes from $A(1,2)$, is reflected at the $x$-axis and passes through $B(5,3)$. Where does it hit the axis? The figure shows the idea. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Light bounces off a mirror. Seen from behind the mirror its way is straight.

**2. What do the words tell me?**

- "reflected at the $x$-axis" → image of $A$

**3. What do I want, and what is my plan?**

- I want: The point on the axis.
- **My strategy:** $A'$, line $A'B$, cut with $y=0$.

**4. Which idea, and why?** **Angle in = angle out** is the same as a straight line from the image.

📖 **Not clear yet? Read:** [Lesson 8: Foot and mirror image](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Reflect $A$ in the mirror. From the image the way is a straight line.

**Step 1.** $A'(1,-2)$. Line $A'B$: slope $\dfrac54$.

**Step 2.** $y=0$: $x=1+\dfrac85$.

**✅ Answer.** $\left(\dfrac{13}5,0\right)$

**🔍 Does it make sense?** Ratio of the heights $2:3$: $1+\dfrac25\cdot4=\dfrac{13}5$. ✓

**🩺 Where students slip.** Taking the midpoint of $x=1$ and $x=5$. That is right only for equal heights.

</details>

---

<a id="a2"></a>
### A2 · Least area

![A2 Least area](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A line through $(2,3)$ meets the positive axes at $A$ and $B$. Find the least area of triangle $OAB$ and the line.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A line turns about a fixed point and cuts off a triangle. When is it smallest?

**2. What do the words tell me?**

- "least", $\dfrac2a+\dfrac3b=1$ → fixed sum, AM–GM

**3. What do I want, and what is my plan?**

- I want: Least area and the line.
- **My strategy:** Bound $ab$ from below, then equality.

**4. Which idea, and why?** **A fixed sum** of two positive numbers limits their product.

📖 **Not clear yet? Read:** [Lesson 14: Which tool? Least and greatest](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** $\dfrac2a+\dfrac3b=1$ is a fixed sum. Make the product greatest.

**Step 1.** AM–GM: $1\ge2\sqrt{\dfrac6{ab}}\Rightarrow ab\ge24$.

**Step 2.** Equality: $\dfrac2a=\dfrac3b=\dfrac12$: $a=4$, $b=6$.

**✅ Answer.** Area $12$; $3x+2y=12$

**🔍 Does it make sense?** $(2,3)$ is the midpoint of $(4,0)$ and $(0,6)$: typical for the least area. ✓

**🩺 Where students slip.** Taking $a=b$.

</details>

---

<a id="a3"></a>
### A3 · Always through one point

![A3 Always through one point](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $a,b,c$ are in AP, not all zero. Show that $ax+by+c=0$ always passes through one fixed point. Which one?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Many lines, all through one point.

**2. What do the words tell me?**

- "in AP" → $a-2b+c=0$

**3. What do I want, and what is my plan?**

- I want: The point, with a proof.
- **My strategy:** Bring the condition into the form of the line.

**4. Which idea, and why?** **Compare** $a\cdot1+b\cdot(-2)+c=0$ with $ax+by+c=0$.

📖 **Not clear yet? Read:** [Lesson 9: All lines through one point](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Write the condition as $a-2b+c=0$ and compare.

**Step 1.** $a\cdot1+b\cdot(-2)+c=0$.

**✅ Answer.** $(1,-2)$

**🔍 Does it make sense?** $x+2y+3=0$: $1-4+3=0$. ✓

**🩺 Where students slip.** Putting in special numbers only. That finds the point but proves nothing.

</details>

---

<a id="a4"></a>
### A4 · Statements about four lines

![A4 Statements about four lines](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* The lines $|x|+|y|=4$ form a figure. Which are true?<br>(A) It is a square.<br>(B) Its area is $32$.<br>(C) Its sides have length $4$.<br>(D) $(2,2)$ lies on it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Bars make four lines, one in each quadrant.

**2. What do the words tell me?**

- $|x|+|y|=4$ → corners on the axes

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Draw the corners, then test.

**4. Which idea, and why?** **Diagonals** of length $8$.

📖 **Not clear yet? Read:** [Lesson 14: Which tool? Least and greatest](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Corners on the axes: $(\pm4,0)$, $(0,\pm4)$.

**Step 1.** **(A) true.** Equal diagonals that are perpendicular and halve each other.

**Step 2.** **(B) true.** $\frac12\cdot8\cdot8$.

**Step 3.** **(C) false.** $\sqrt{16+16}=4\sqrt2$.

**Step 4.** **(D) true.** $2+2=4$.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** $(4\sqrt2)^2=32$. ✓

**🩺 Where students slip.** Taking $4$ as the side. It is half the diagonal.

</details>

---

<a id="a5"></a>
### A5 · Pair of lines

![A5 Pair of lines](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the lines $6x^2-5xy+y^2=0$ and the tangent of the angle between them.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** One equation hides two lines through the origin.

**2. What do the words tell me?**

- all terms of degree $2$ → factorise

**3. What do I want, and what is my plan?**

- I want: Both lines and the angle.
- **My strategy:** Factors, slopes, formula.

**4. Which idea, and why?** A product is zero if one factor is.

📖 **Not clear yet? Read:** [Lesson 12: Two lines in one equation](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Homogeneous of degree $2$: two lines through the origin. Factorise.

**Step 1.** $(3x-y)(2x-y)=0$: slopes $3$ and $2$.

**Step 2.** $\tan\theta=\dfrac1{1+6}$.

**✅ Answer.** $y=3x$, $y=2x$; $\tan\theta=\dfrac17$

**🔍 Does it make sense?** $(3x-y)(2x-y)=6x^2-5xy+y^2$. ✓

**🩺 Where students slip.** Using $2\sqrt{h^2-ab}$ with $h=-5$. Here $2h=-5$.

</details>

---

<a id="a6"></a>
### A6 · Which bisector?

![A6 Which bisector?](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the bisector of the angle between $4x+3y-6=0$ and $5x+12y+9=0$ in which the origin lies.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Two lines make four angles. We want the one that holds the origin.

**2. What do the words tell me?**

- "in which the origin lies" → constants with the same sign

**3. What do I want, and what is my plan?**

- I want: One bisector.
- **My strategy:** Turn the signs, take $+$, simplify.

**4. Which idea, and why?** Then both left sides are positive at the origin.

📖 **Not clear yet? Read:** [Lesson 11: Exactly in the middle: bisectors](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Make both constant terms positive. Then the $+$ sign gives the angle with the origin.

**Step 1.** $-4x-3y+6=0$ and $5x+12y+9=0$.

**Step 2.** $\dfrac{-4x-3y+6}5=\dfrac{5x+12y+9}{13}\Rightarrow-52x-39y+78=25x+60y+45$.

**✅ Answer.** $7x+9y-3=0$

**🔍 Does it make sense?** Point $\left(0,\tfrac13\right)$: $\dfrac{|1-6|}5=1$, $\dfrac{4+9}{13}=1$. ✓

**🩺 Where students slip.** Using $+$ without first making the constants equal in sign.

</details>

---

<a id="a7"></a>
### A7 · Matching: centres

![A7 Matching: centres](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Triangle $(0,0),(3,0),(0,4)$. Match each centre with its point.

| Centre | Point |
|---|---|
| (P) centroid | (1) $(0,0)$ |
| (Q) orthocentre | (2) $(1,1)$ |
| (R) circumcentre | (3) $\left(1,\frac43\right)$ |
| (S) incentre | (4) $\left(\frac32,2\right)$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** One simple right triangle and all its centres.

**2. What do the words tell me?**

- sides $3,4,5$ → right angle at $(0,0)$

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Use the right angle, no long formulas.

**4. Which idea, and why?** **Special triangle,** special places.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Right triangle with sides $3,4,5$.

**Step 1.** Orthocentre: the corner with the right angle. Circumcentre: midpoint of the hypotenuse.

**Step 2.** Inradius $r=\dfrac{3+4-5}2=1$: incentre $(1,1)$.

**✅ Answer.** P→3, Q→1, R→4, S→2

**🔍 Does it make sense?** G divides the way from $(0,0)$ to $\left(\tfrac32,2\right)$ in $2:1$: $\left(1,\tfrac43\right)$. ✓

**🩺 Where students slip.** Mixing up incentre and circumcentre.

</details>

---

<a id="a8"></a>
### A8 · Triangle from two altitudes

![A8 Triangle from two altitudes](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $A(1,2)$. The altitudes from $B$ and $C$ are $x-y=0$ and $x+2y=0$. Find $B$ and $C$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** One corner and two altitudes are known. The other corners must be found.

**2. What do the words tell me?**

- "altitude from $B$" → perpendicular to $AC$

**3. What do I want, and what is my plan?**

- I want: $B$ and $C$.
- **My strategy:** Line $AC$, cut with the altitude from $C$. The same for $B$.

**4. Which idea, and why?** $C$ lies on its own altitude and on $AC$.

📖 **Not clear yet? Read:** [Lesson 10: The centres of a triangle](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** The altitude from $B$ is perpendicular to $AC$, the altitude from $C$ to $AB$.

**Step 1.** $AC\perp(x-y=0)$: slope $-1$: $x+y=3$. $C$ lies on it and on $x+2y=0$: $C(6,-3)$.

**Step 2.** $AB\perp(x+2y=0)$: slope $2$: $y=2x$. $B$ lies on it and on $x=y$: $B(0,0)$.

**✅ Answer.** $B(0,0)$, $C(6,-3)$

**🔍 Does it make sense?** $AC=(5,-5)\perp(1,1)$; $AB=(-1,-2)\perp(2,-1)$. ✓

**🩺 Where students slip.** Taking the altitude from $B$ as perpendicular to $AB$.

</details>

---

<a id="a9"></a>
### A9 · Joint equation

![A9 Joint equation](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The line $x+y=1$ meets the curve $x^2+y^2-2x-4y+c=0$ in $A$ and $B$. For which $c$ is $\angle AOB=90^\circ$ ($O$ = origin)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A line cuts a circle. Seen from the origin the two points stand at a right angle.

**2. What do the words tell me?**

- "$\angle AOB$", origin → joint equation of $OA$ and $OB$

**3. What do I want, and what is my plan?**

- I want: $c$.
- **My strategy:** Make all terms of degree $2$, then the condition for $90°$.

**4. Which idea, and why?** On the line $x+y$ is $1$, so one may multiply with it.

📖 **Not clear yet? Read:** [Lesson 12: Two lines in one equation](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Make the curve homogeneous with the line: replace $1$ by $x+y$.

**Step 1.** $x^2+y^2-(2x+4y)(x+y)+c(x+y)^2=0$.

**Step 2.** Perpendicular lines: coefficient of $x^2$ $+$ coefficient of $y^2$ $=0$: $(1-2+c)+(1-4+c)=0$.

**✅ Answer.** $c=2$

**🔍 Does it make sense?** $c=2$: coefficients $1$ and $-1$: sum $0$. ✓

**🩺 Where students slip.** Forgetting to multiply the constant by $(x+y)^2$.

</details>

---

<a id="a10"></a>
### A10 · Greatest difference

![A10 Greatest difference](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $P$ moves on $x+y=0$. $A(1,3)$, $B(4,1)$. Find the least value of $PA+PB$ and the greatest value of $|PA-PB|$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A point runs on a line and looks at two fixed points.

**2. What do the words tell me?**

- "least sum" → reflect
- "greatest difference" → straight line $AB$

**3. What do I want, and what is my plan?**

- I want: Two values.
- **My strategy:** Check the sides first. Then one method for each.

**4. Which idea, and why?** **Triangle inequality** in both cases.

📖 **Not clear yet? Read:** [Lesson 8: Foot and mirror image](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Are $A$ and $B$ on the same side? For the sum reflect one point, for the difference use the line $AB$.

**Step 1.** Same side ($4>0$, $5>0$). $A'(-3,-1)$: $A'B=\sqrt{49+4}$.

**Step 2.** $|PA-PB|\le AB=\sqrt{13}$, reached where line $AB$ meets $x+y=0$.

**✅ Answer.** $\sqrt{53}$ and $\sqrt{13}$

**🔍 Does it make sense?** $A'$: image of $(1,3)$ in $y=-x$ is $(-3,-1)$. ✓

**🩺 Where students slip.** Reflecting for the difference as well.

</details>

---

<a id="a11"></a>
### A11 · Fixed distance

![A11 Fixed distance](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the lines through $(4,1)$ with distance $4$ from the origin.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Write the line with $m$. If you get only one $m$, which line has been lost?

📖 **Not clear yet? Read:** [Lesson 6: Walking along the line](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Distance $=4$ → $m$; then the vertical line.

> **Key idea.** $y-1=m(x-4)$ misses one kind of line. Which one?

**Step 1.** $\dfrac{|1-4m|}{\sqrt{1+m^2}}=4\Rightarrow1-8m=16$, $m=-\dfrac{15}8$.

**Step 2.** Only one $m$: the other line is vertical, $x=4$.

**✅ Answer.** $15x+8y=68$ and $x=4$

**🔍 Does it make sense?** $\dfrac{68}{\sqrt{225+64}}=\dfrac{68}{17}=4$; $x=4$ has distance $4$. ✓

**🩺 Where students slip.** Forgetting the vertical line. A linear equation for $m$ is the warning sign.

</details>

---

<a id="a12"></a>
### A12 · Sum of the squares of distances

![A12 Sum of the squares of distances](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the path of $P$ with $PA^2+PB^2=20$ for $A(1,0)$, $B(-1,4)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Write both squares of distances with $(h,k)$. Which terms cancel?

📖 **Not clear yet? Read:** [Lesson 13: The path of a moving point](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Add, divide by $2$, complete the square.

> **Key idea.** Write $P(h,k)$ and simplify.

**Step 1.** $(h-1)^2+k^2+(h+1)^2+(k-4)^2=20$.

**Step 2.** $2h^2+2k^2-8k+18=20\Rightarrow h^2+(k-2)^2=5$.

**✅ Answer.** Circle, centre $(0,2)$, radius $\sqrt5$

**🔍 Does it make sense?** $(0,2)$ is the midpoint of $AB$. ✓

**🩺 Where students slip.** Expecting a line. For the **difference** of the squares it would be one.

</details>

---

<a id="a13"></a>
### A13 · Rotated line

![A13 Rotated line](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The line $x-y-2=0$ is turned about the point where it meets the $x$-axis by $15^\circ$ anticlockwise. Find the new line.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

What is the angle of the line now, and what will it be after turning?

📖 **Not clear yet? Read:** [Lesson 13: The path of a moving point](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Fixed point, new angle, new slope.

> **Key idea.** The slope is a tangent of an angle. Add the angles, not the slopes.

**Step 1.** Point $(2,0)$, angle $45^\circ+15^\circ=60^\circ$.

**Step 2.** $y=\sqrt3(x-2)$.

**✅ Answer.** $\sqrt3x-y-2\sqrt3=0$

**🔍 Does it make sense?** $\tan60°=\sqrt3$. ✓

**🩺 Where students slip.** Adding $\tan15^\circ$ to the slope.

</details>

---

<a id="a14"></a>
### A14 · Integer coordinates

![A14 Integer coordinates](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many points with integer coordinates lie strictly inside the triangle $(0,0),(0,41),(41,0)$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

How large may $y$ be if $x=1$? If $x=2$?

📖 **Not clear yet? Read:** [Lesson 2: Area from the coordinates](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Count the values of $y$ for each $x$, add.

> **Key idea.** $x\ge1$, $y\ge1$, $x+y\le40$.

**Step 1.** For $x=1$: $y=1,\dots,39$. For $x=2$: $38$ values. …

**Step 2.** $39+38+\dots+1=\dfrac{39\cdot40}2$.

**✅ Answer.** $780$

**🔍 Does it make sense?** Small case $(0,4),(4,0)$: $2+1=3$: $(1,1),(1,2),(2,1)$. ✓

**🩺 Where students slip.** Counting points on the sides too.

</details>

---

<a id="a15"></a>
### A15 · Square from the origin

![A15 Square from the origin](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A square has one side on $3x-4y+5=0$ and the opposite side on $3x-4y-15=0$. Find its area. Where is the centre if it lies on the $x$-axis?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

How are the two lines related to the sides of the square? And where must the centre lie?

📖 **Not clear yet? Read:** [Lesson 7: The arrow (a, b)](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Side → area; mean of the constants → centre.

> **Key idea.** The side of the square is the distance of the parallel lines.

**Step 1.** $\dfrac{|5+15|}5=4$.

**Step 2.** The centre lies on the middle line $3x-4y-5=0$. $y=0$: $x=\dfrac53$.

**✅ Answer.** $16$; $\left(\dfrac53,0\right)$

**🔍 Does it make sense?** $3\cdot\dfrac53=5$: distances $\dfrac{10}5=2$ on both sides. ✓

**🩺 Where students slip.** Taking the mean of the constants with the wrong sign: $\dfrac{5-15}2=-5$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
