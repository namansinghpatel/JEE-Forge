# Conic Sections — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $S$ is the left side of the equation, $S_1$ its value at $(x_1,y_1)$, $T$ the expression after replacing $x^2\to xx_1$, $y^2\to yy_1$, $2x\to x+x_1$, $2y\to y+y_1$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Centre and radius · [B2](#b2) Circle from centre · [B3](#b3) Diameter given · [B4](#b4) Inside or outside? · [B5](#b5) Parabola parts · [B6](#b6) Parabola from the focus · [B7](#b7) Ellipse parts · [B8](#b8) Sum of distances · [B9](#b9) Hyperbola parts · [B10](#b10) Which conic? · [B11](#b11) Tangent at a point · [B12](#b12) Does the line touch? · [B13](#b13) Point on the parabola · [B14](#b14) Ellipse from data · [B15](#b15) Length of the tangent

**🟡 Medium** — [M1](#m1) Circle through three points · [M2](#m2) Chord length · [M3](#m3) Tangents from a point · [M4](#m4) Two circles · [M5](#m5) Moved parabola · [M6](#m6) Tangent with a given slope · [M7](#m7) Focal chord · [M8](#m8) Upright ellipse · [M9](#m9) Tangent to an ellipse · [M10](#m10) Hyperbola from data · [M11](#m11) Tangent to a hyperbola · [M12](#m12) Director circle · [M13](#m13) Circle touching the axes · [M14](#m14) Midpoint of a chord · [M15](#m15) Eccentricity from the latus rectum

**🔴 Advanced** — [A1](#a1) Circle and its tangents · [A2](#a2) Common chord · [A3](#a3) Least distance to a parabola · [A4](#a4) Statements about a focal chord · [A5](#a5) Normals from a point · [A6](#a6) Rectangle in an ellipse · [A7](#a7) Triangle with the foci · [A8](#a8) Rectangular hyperbola · [A9](#a9) Matching: equations · [A10](#a10) Right angle at the centre · [A11](#a11) Circle that cuts at right angles · [A12](#a12) Two points and a tangent line · [A13](#a13) Common tangent · [A14](#a14) Hyperbola and foci · [A15](#a15) Midpoints of parallel chords

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Centre and radius

![B1 Centre and radius](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find centre and radius of $x^2+y^2-6x+8y+9=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- $x^2+y^2$ with linear terms → $g,f,c$ or complete the square

**2. Which idea, and why?** $(x-3)^2+(y+4)^2=9+16-9$.

📖 **Not clear yet? Read:** [Lesson 2: The circle: Pythagoras, always](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $g=-3$, $f=4$, $c=9$.

**Step 2.** Centre $(-g,-f)$, $r=\sqrt{9+16-9}$.

**✅ Answer.** $(3,-4)$, $r=4$

**🔍 Does it make sense?** $16=4^2$. ✓

**🩺 Where students slip.** Centre $(-3,4)$: the signs turn.

</details>

---

<a id="b2"></a>
### B2 · Circle from centre

![B2 Circle from centre](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Find the circle with centre $(2,-3)$ through $(5,1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "centre", "through" → the radius is a distance

**2. Which idea, and why?** Pythagoras between both points.

📖 **Not clear yet? Read:** [Lesson 2: The circle: Pythagoras, always](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $r^2=3^2+4^2=25$.

**✅ Answer.** $(x-2)^2+(y+3)^2=25$

**🔍 Does it make sense?** $(5-2)^2+(1+3)^2=25$. ✓

</details>

---

<a id="b3"></a>
### B3 · Diameter given

![B3 Diameter given](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

$A(1,2)$, $B(5,-4)$ are the ends of a diameter. Find the circle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "ends of a diameter" → right angle at every point

**2. Which idea, and why?** **Thales:** $\overrightarrow{PA}\cdot\overrightarrow{PB}=0$.

📖 **Not clear yet? Read:** [Lesson 2: The circle: Pythagoras, always](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $(x-1)(x-5)+(y-2)(y+4)=0$.

**✅ Answer.** $x^2+y^2-6x+2y-3=0$

**🔍 Does it make sense?** Centre $(3,-1)$ is the midpoint. ✓

</details>

---

<a id="b4"></a>
### B4 · Inside or outside?

![B4 Inside or outside?](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Where is $(1,3)$ with respect to $x^2+y^2-4x-2y-4=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "inside or outside" → put the point in

**2. Which idea, and why?** The left side is $d^2-r^2$.

📖 **Not clear yet? Read:** [Lesson 2: The circle: Pythagoras, always](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** Put the point in: $1+9-4-6-4=-4<0$.

**✅ Answer.** Inside

**🔍 Does it make sense?** Centre $(2,1)$, $r=3$: distance $\sqrt5\lt3$. ✓

</details>

---

<a id="b5"></a>
### B5 · Parabola parts

![B5 Parabola parts](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find focus, directrix and latus rectum of $y^2=12x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- $y^2=12x$ → compare with $y^2=4ax$

**2. Which idea, and why?** $a$ gives everything.

📖 **Not clear yet? Read:** [Lesson 5: The parabola: equally far](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $4a=12$, $a=3$. Opens to the right.

**✅ Answer.** Focus $(3,0)$, directrix $x=-3$, latus rectum $12$

**🔍 Does it make sense?** $(3,6)$ on the curve: height $6$, twice: $12$. ✓

**🩺 Where students slip.** $a=12$.

</details>

---

<a id="b6"></a>
### B6 · Parabola from the focus

![B6 Parabola from the focus](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find the parabola with vertex $(0,0)$ and focus $(0,-2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- focus below the vertex → opens downward

**2. Which idea, and why?** The curve bends around its focus.

📖 **Not clear yet? Read:** [Lesson 5: The parabola: equally far](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Opens downward with $a=2$: $x^2=-4ay$.

**✅ Answer.** $x^2=-8y$

**🔍 Does it make sense?** $(4,-2)$: $16=16$; distance to focus $4=2a$. ✓

</details>

---

<a id="b7"></a>
### B7 · Ellipse parts

![B7 Ellipse parts](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Find eccentricity, foci and latus rectum of $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- sum of squares $=1$, $25\gt16$ → $a=5$ along $x$

**2. Which idea, and why?** $c^2=a^2-b^2$.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $a=5$, $b=4$, $c=\sqrt{25-16}=3$.

**Step 2.** $e=\dfrac ca$, latus rectum $\dfrac{2b^2}a$.

**✅ Answer.** $e=\dfrac35$, $(\pm3,0)$, $\dfrac{32}5$

**🔍 Does it make sense?** $3,4,5$. ✓

**🩺 Where students slip.** $c^2=25+16$.

</details>

---

<a id="b8"></a>
### B8 · Sum of distances

![B8 Sum of distances](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

$P$ lies on $\dfrac{x^2}{49}+\dfrac{y^2}{24}=1$. Find $PF_1+PF_2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "$PF_1+PF_2$" → the string

**2. Which idea, and why?** The sum is $2a$ for every point.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** It is always $2a$, with $a=7$.

**✅ Answer.** $14$

**🔍 Does it make sense?** End of the major axis: $(7+5)+(7-5)=14$. ✓

</details>

---

<a id="b9"></a>
### B9 · Hyperbola parts

![B9 Hyperbola parts](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Find eccentricity, foci and asymptotes of $\dfrac{x^2}{16}-\dfrac{y^2}9=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- minus sign → hyperbola: $c^2=a^2+b^2$

**2. Which idea, and why?** Here $c$ is the longest.

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $a=4$, $b=3$, $c=\sqrt{16+9}=5$.

**Step 2.** Asymptotes $y=\pm\dfrac bax$.

**✅ Answer.** $e=\dfrac54$, $(\pm5,0)$, $y=\pm\dfrac34x$

**🔍 Does it make sense?** $e=1.25\gt1$. ✓

</details>

---

<a id="b10"></a>
### B10 · Which conic?

![B10 Which conic?](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Name the curves: (i) $x^2+y^2=7$ (ii) $x^2=7y$ (iii) $x^2+2y^2=7$ (iv) $x^2-2y^2=7$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "name the curves" → look only at the squares

**2. Which idea, and why?** The family of the cone.

📖 **Not clear yet? Read:** [Lesson 1: One number makes all the curves](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Compare the squares: equal coefficients, only one square, equal signs, different signs.

**✅ Answer.** circle, parabola, ellipse, hyperbola

**🔍 Does it make sense?** (iii) is $\dfrac{x^2}7+\dfrac{y^2}{3.5}=1$. ✓

</details>

---

<a id="b11"></a>
### B11 · Tangent at a point

![B11 Tangent at a point](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find the tangent to $x^2+y^2=25$ at $(3,4)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- point on the circle → $T=0$

**2. Which idea, and why?** The tangent is perpendicular to the radius.

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** Replace $x^2\to xx_1$, $y^2\to yy_1$.

**✅ Answer.** $3x+4y=25$

**🔍 Does it make sense?** $9+16=25$. ✓

</details>

---

<a id="b12"></a>
### B12 · Does the line touch?

![B12 Does the line touch?](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Does $3x+4y=20$ touch the circle $x^2+y^2=16$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "touch" → $d=r$

**2. Which idea, and why?** Only the distance from the centre counts.

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** Distance from the centre: $\dfrac{20}5=4=r$.

**✅ Answer.** Yes

**🔍 Does it make sense?** $4=\sqrt{16}$. ✓

</details>

---

<a id="b13"></a>
### B13 · Point on the parabola

![B13 Point on the parabola](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

A point of $y^2=8x$ has the distance $6$ from the focus. Find its $x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "distance from the focus" → use the directrix

**2. Which idea, and why?** Both distances are equal: $x+2$.

📖 **Not clear yet? Read:** [Lesson 5: The parabola: equally far](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** Distance to the focus $=$ distance to the directrix $=x+a$, $a=2$.

**✅ Answer.** $x=4$

**🔍 Does it make sense?** $(4,\sqrt{32})$: $\sqrt{4+32}=6$. ✓

</details>

---

<a id="b14"></a>
### B14 · Ellipse from data

![B14 Ellipse from data](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find the ellipse with foci $(\pm4,0)$ and eccentricity $\dfrac23$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- foci and $e$ → $c=4$, $a=\dfrac ce$

**2. Which idea, and why?** Then $b^2=a^2-c^2$.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $c=ae$: $a=6$.

**Step 2.** $b^2=36-16$.

**✅ Answer.** $\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$

**🔍 Does it make sense?** $\dfrac46=\dfrac23$. ✓

</details>

---

<a id="b15"></a>
### B15 · Length of the tangent

![B15 Length of the tangent](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Find the length of the tangents from $(7,1)$ to $x^2+y^2=25$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "length of the tangents" → $\sqrt{S_1}$

**2. Which idea, and why?** Right triangle: $d^2-r^2$.

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $\sqrt{S_1}=\sqrt{49+1-25}$.

**✅ Answer.** $5$

**🔍 Does it make sense?** $50-25=25$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Circle through three points

![M1 Circle through three points](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find the circle through $(1,2)$, $(4,0)$ and $(0,3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "through three points" → three equations for $D,E,c$

**2. Which idea, and why?** Every point must fulfil the equation.

**3. My strategy.** Put in the easy points first, solve, test all three.

📖 **Not clear yet? Read:** [Lesson 2: The circle: Pythagoras, always](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Put each point into $x^2+y^2+2gx+2fy+c=0$: three linear equations.

**Step 1.** With $D=2g$, $E=2f$: $5+D+2E+c=0$, $16+4D+c=0$, $9+3E+c=0$.

**Step 2.** $D=-19$, $E=-23$, $c=60$.

**✅ Answer.** $x^2+y^2-19x-23y+60=0$

**🔍 Does it make sense?** $(1,2)$: $5-19-46+60=0$; $(4,0)$: $16-76+60=0$; $(0,3)$: $9-69+60=0$. ✓

**🩺 Where students slip.** Not checking the result with all three points. The old poster has a wrong result here.

</details>

---

<a id="m2"></a>
### M2 · Chord length

![M2 Chord length](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Which length does $x^2+y^2=25$ cut off from the line $4x+3y=15$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "cut off from the line" → chord

**2. Which idea, and why?** Right triangle with $d$, half chord, $r$.

**3. My strategy.** $d$, Pythagoras, times $2$.

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Half chord, distance and radius form a right triangle.

**Step 1.** $d=\dfrac{15}5=3$.

**Step 2.** $2\sqrt{25-9}$.

**✅ Answer.** $8$

**🔍 Does it make sense?** $3,4,5$: half chord $4$. ✓

**🩺 Where students slip.** Forgetting the factor $2$.

</details>

---

<a id="m3"></a>
### M3 · Tangents from a point

![M3 Tangents from a point](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find the tangents from $(0,5)$ to $x^2+y^2=9$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- point **outside** → slope unknown

**2. Which idea, and why?** Touching means $d=r$.

**3. My strategy.** Line with $m$, distance $=3$.

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $y=mx+5$. The distance from the centre must be $3$.

**Step 1.** $\dfrac5{\sqrt{1+m^2}}=3\Rightarrow m^2=\dfrac{16}9$.

**✅ Answer.** $y=\pm\dfrac43x+5$

**🔍 Does it make sense?** $d=\dfrac5{5/3}=3$. ✓

**🩺 Where students slip.** Using the formula for the tangent **at** a point. $(0,5)$ is outside.

</details>

---

<a id="m4"></a>
### M4 · Two circles

![M4 Two circles](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

How do $x^2+y^2=4$ and $x^2+y^2-6x-8y+16=0$ lie? How many common tangents do they have?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "how do they lie" → $d$, $r_1+r_2$, $|r_1-r_2|$

**2. Which idea, and why?** These three lengths decide everything.

**3. My strategy.** Centres, radii, compare.

📖 **Not clear yet? Read:** [Lesson 4: Two circles](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Compare the distance of the centres with $r_1+r_2$ and $|r_1-r_2|$.

**Step 1.** Centres $(0,0)$, $(3,4)$: distance $5$. Radii $2$ and $\sqrt{9+16-16}=3$.

**Step 2.** $5=2+3$: they touch from outside.

**✅ Answer.** External touching, $3$ common tangents

**🔍 Does it make sense?** One tangent at the contact point, two outer ones: $3$. ✓

**🩺 Where students slip.** Saying $2$ or $4$ without comparing.

</details>

---

<a id="m5"></a>
### M5 · Moved parabola

![M5 Moved parabola](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Find vertex, focus and directrix of $y^2-4y-8x+28=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $y^2$ with linear terms → complete the square

**2. Which idea, and why?** In the new axes it is $Y^2=8X$.

**3. My strategy.** Square, vertex, $a$, then move back.

📖 **Not clear yet? Read:** [Lesson 5: The parabola: equally far](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Complete the square in $y$.

**Step 1.** $(y-2)^2=8x-24=8(x-3)$.

**Step 2.** Vertex $(3,2)$, $a=2$.

**✅ Answer.** Vertex $(3,2)$, focus $(5,2)$, directrix $x=1$

**🔍 Does it make sense?** Vertex in the middle of focus $5$ and directrix $1$: $3$. ✓

**🩺 Where students slip.** Giving the focus $(2,0)$ of the unmoved parabola.

</details>

---

<a id="m6"></a>
### M6 · Tangent with a given slope

![M6 Tangent with a given slope](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find the tangent to $y^2=8x$ with slope $2$ and its point of contact.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "slope $2$" → $y=mx+\dfrac am$

**2. Which idea, and why?** This is the line that meets the parabola just once.

**3. My strategy.** $a$, line, contact point.

📖 **Not clear yet? Read:** [Lesson 6: Tangent and normal of the parabola](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $y=mx+\dfrac am$ with $a=2$.

**Step 1.** $y=2x+1$.

**Step 2.** Contact $\left(\dfrac a{m^2},\dfrac{2a}m\right)$.

**✅ Answer.** $y=2x+1$ at $\left(\dfrac12,2\right)$

**🔍 Does it make sense?** $2^2=8\cdot\dfrac12$; $2\cdot\dfrac12+1=2$. ✓

**🩺 Where students slip.** Taking $a=8$.

</details>

---

<a id="m7"></a>
### M7 · Focal chord

![M7 Focal chord](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

One end of a focal chord of $y^2=16x$ is $(1,4)$. Find the other end and the length.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "focal chord" → $t_1t_2=-1$

**2. Which idea, and why?** The chord passes through $(4,0)$.

**3. My strategy.** $t_1$ from the point, $t_2$, other end, length.

📖 **Not clear yet? Read:** [Lesson 13: Mirrors and chords through the focus](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Points $(at^2,2at)$ with $a=4$. For a focal chord $t_1t_2=-1$.

**Step 1.** $8t_1=4$: $t_1=\dfrac12$, $t_2=-2$.

**Step 2.** Other end $(16,-16)$. Length $=x_1+x_2+2a$.

**✅ Answer.** $(16,-16)$; $25$

**🔍 Does it make sense?** $\sqrt{15^2+20^2}=25$. ✓

**🩺 Where students slip.** Using $t_1t_2=1$.

</details>

---

<a id="m8"></a>
### M8 · Upright ellipse

![M8 Upright ellipse](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find foci, eccentricity and directrices of $9x^2+4y^2=36$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- right side $36$ → divide first

**2. Which idea, and why?** The larger denominator stands under $y^2$.

**3. My strategy.** Standard form, compare, then the formulas with $y$.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** First divide by $36$. Which axis is the longer one?

**Step 1.** $\dfrac{x^2}4+\dfrac{y^2}9=1$: major axis along $y$, $a=3$, $b=2$.

**Step 2.** $c=\sqrt5$, directrices $y=\pm\dfrac{a^2}c$.

**✅ Answer.** Foci $(0,\pm\sqrt5)$, $e=\dfrac{\sqrt5}3$, $y=\pm\dfrac9{\sqrt5}$

**🔍 Does it make sense?** $\dfrac{\sqrt5}3=0.75\lt1$. ✓

**🩺 Where students slip.** Putting the foci on the $x$-axis without comparing.

</details>

---

<a id="m9"></a>
### M9 · Tangent to an ellipse

![M9 Tangent to an ellipse](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

For which $c$ does $y=x+c$ touch $\dfrac{x^2}{16}+\dfrac{y^2}9=1$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "touch", slope $1$ → $c^2=a^2m^2+b^2$

**2. Which idea, and why?** The quadratic has one double solution.

**3. My strategy.** Put in $a^2,b^2,m$.

📖 **Not clear yet? Read:** [Lesson 8: The ellipse is a pressed circle](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $c^2=a^2m^2+b^2$.

**Step 1.** $c^2=16+9$.

**✅ Answer.** $c=\pm5$

**🔍 Does it make sense?** Two parallel tangents, one on each side. ✓

**🩺 Where students slip.** Using the condition of the hyperbola, $c^2=a^2m^2-b^2$.

</details>

---

<a id="m10"></a>
### M10 · Hyperbola from data

![M10 Hyperbola from data](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Find the hyperbola with foci $(\pm10,0)$ and asymptotes $y=\pm\dfrac43x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- asymptotes, foci → $\dfrac ba$ and $a^2+b^2$

**2. Which idea, and why?** Two conditions for two unknowns.

**3. My strategy.** $a=3k$, $b=4k$.

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $\dfrac ba=\dfrac43$ and $a^2+b^2=100$.

**Step 1.** $a=3k$, $b=4k$, $25k^2=100$, $k=2$.

**✅ Answer.** $\dfrac{x^2}{36}-\dfrac{y^2}{64}=1$

**🔍 Does it make sense?** $36+64=100$. ✓

**🩺 Where students slip.** Using $c^2=a^2-b^2$. That is the ellipse.

</details>

---

<a id="m11"></a>
### M11 · Tangent to a hyperbola

![M11 Tangent to a hyperbola](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Find the tangent and the normal to $\dfrac{x^2}{16}-\dfrac{y^2}9=1$ at $\left(5,\dfrac94\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "at a point" → is the point on the curve?

**2. Which idea, and why?** $T=0$; the normal is perpendicular to it.

**3. My strategy.** Test, replace, slope, normal.

📖 **Not clear yet? Read:** [Lesson 10: Tangents of the hyperbola, and xy = c²](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** First check that the point is on the curve: $\dfrac{25}{16}-\dfrac9{16}=1$. Then replace.

**Step 1.** Tangent: $\dfrac{5x}{16}-\dfrac{y}{4}=1$, slope $\dfrac54$.

**Step 2.** Normal: slope $-\dfrac45$ through the point.

**✅ Answer.** $5x-4y=16$; $16x+20y=125$

**🔍 Does it make sense?** $25-9=16$; $80+45=125$. ✓

**🩺 Where students slip.** Exchanging the signs of the two terms, as on the old poster.

</details>

---

<a id="m12"></a>
### M12 · Director circle

![M12 Director circle](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

From which points can one draw two perpendicular tangents to $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "two perpendicular tangents" → $m_1m_2=-1$

**2. Which idea, and why?** The tangents through $(h,k)$ give a quadratic in $m$.

**3. My strategy.** Condition for touching, product of the roots.

📖 **Not clear yet? Read:** [Lesson 8: The ellipse is a pressed circle](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $y=mx\pm\sqrt{25m^2+16}$ through $(h,k)$: a quadratic in $m$ with product $-1$.

**Step 1.** $(k-mh)^2=25m^2+16\Rightarrow m_1m_2=\dfrac{k^2-16}{h^2-25}=-1$.

**✅ Answer.** The circle $x^2+y^2=41$

**🔍 Does it make sense?** $(5,4)$: tangents $x=5$ and $y=4$: $25+16=41$. ✓

**🩺 Where students slip.** Giving a single point.

</details>

---

<a id="m13"></a>
### M13 · Circle touching the axes

![M13 Circle touching the axes](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Find the circles of radius $3$ that touch both axes. How many are there?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "touch both axes" → centre $3$ away from each

**2. Which idea, and why?** $|h|=|k|=r$.

**3. My strategy.** One circle per quadrant.

📖 **Not clear yet? Read:** [Lesson 2: The circle: Pythagoras, always](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** The centre has distance $3$ from each axis.

**Step 1.** Centres $(\pm3,\pm3)$.

**✅ Answer.** $4$ circles: $(x\mp3)^2+(y\mp3)^2=9$ with all sign choices

**🔍 Does it make sense?** There are four quadrants. ✓

**🩺 Where students slip.** Giving only the one in the first quadrant.

</details>

---

<a id="m14"></a>
### M14 · Midpoint of a chord

![M14 Midpoint of a chord](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Find the chord of $x^2+y^2=25$ with the midpoint $(2,1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "with the midpoint" → $T=S_1$

**2. Which idea, and why?** The chord is perpendicular to the radius $(2,1)$.

**3. My strategy.** Direction $(2,1)$ as normal, through the point.

📖 **Not clear yet? Read:** [Lesson 11: One recipe for all: T and S₁](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** The radius to the midpoint is perpendicular to the chord. Or: $T=S_1$.

**Step 1.** $2x+y-25=4+1-25$.

**✅ Answer.** $2x+y=5$

**🔍 Does it make sense?** $4+1=5$. ✓

**🩺 Where students slip.** Writing $T=0$. That is the chord of contact.

</details>

---

<a id="m15"></a>
### M15 · Eccentricity from the latus rectum

![M15 Eccentricity from the latus rectum](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

In an ellipse the latus rectum is half of the minor axis. Find $e$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- words about latus rectum and minor axis → translate

**2. Which idea, and why?** $e$ depends only on $\dfrac ba$.

**3. My strategy.** Equation, $\dfrac ba$, then $e$.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $\dfrac{2b^2}a=\dfrac12\cdot2b$.

**Step 1.** $b=\dfrac a2$.

**Step 2.** $e=\sqrt{1-\dfrac{b^2}{a^2}}$.

**✅ Answer.** $e=\dfrac{\sqrt3}2$

**🔍 Does it make sense?** $\sqrt{1-\dfrac14}=0.87$. ✓

**🩺 Where students slip.** Setting it equal to half of $b$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Circle and its tangents

![A1 Circle and its tangents](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* From $P(4,3)$ the tangents $PA$, $PB$ are drawn to $x^2+y^2=9$. Find the chord $AB$, its length and the area of triangle $PAB$. The figure shows them. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two tangents from one point. Their contact points make a chord.

**2. What do the words tell me?**

- "tangents from $P$", outside → chord of contact $T=0$

**3. What do I want, and what is my plan?**

- I want: Chord, length, area.
- **My strategy:** $d$ of the chord, its length, the height from $P$.

**4. Which idea, and why?** $OP$ is perpendicular to $AB$.

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Chord of contact: $T=0$. Then a right triangle.

**Step 1.** $AB$: $4x+3y=9$, distance from $O$: $\dfrac95$. $AB=2\sqrt{9-\dfrac{81}{25}}=\dfrac{24}5$.

**Step 2.** Height from $P$: $5-\dfrac95=\dfrac{16}5$.

**Step 3.** Area $\dfrac12\cdot\dfrac{24}5\cdot\dfrac{16}5$.

**✅ Answer.** $4x+3y=9$; $\dfrac{24}5$; $\dfrac{192}{25}$

**🔍 Does it make sense?** $PA=\sqrt{25-9}=4$: $4^2=\left(\dfrac{12}5\right)^2+\left(\dfrac{16}5\right)^2=\dfrac{400}{25}$. ✓

**🩺 Where students slip.** Using $PA=4$ as the height.

</details>

---

<a id="a2"></a>
### A2 · Common chord

![A2 Common chord](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the common chord of $x^2+y^2=25$ and $x^2+y^2-8x-6y+5=0$, its length, and the smallest circle through both intersection points.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Two circles cross in two points. Many circles pass through these, one is the smallest.

**2. What do the words tell me?**

- "common chord" → subtract
- "smallest circle" → chord as diameter

**3. What do I want, and what is my plan?**

- I want: Chord, length, circle.
- **My strategy:** Line, $d$, half chord, foot of the perpendicular.

**4. Which idea, and why?** **A diameter** is the longest chord, so the circle cannot be smaller.

📖 **Not clear yet? Read:** [Lesson 12: Families of circles](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Subtract the equations. The smallest circle has the common chord as diameter.

**Step 1.** $8x+6y=30$, that is $4x+3y=15$. Distance from $O$: $3$. Length $8$.

**Step 2.** Centre: foot from $O$: $3\cdot\left(\dfrac45,\dfrac35\right)=\left(\dfrac{12}5,\dfrac95\right)$, radius $4$.

**✅ Answer.** $4x+3y=15$; $8$; $\left(x-\dfrac{12}5\right)^2+\left(y-\dfrac95\right)^2=16$

**🔍 Does it make sense?** $\left(\dfrac{12}5\right)^2+\left(\dfrac95\right)^2=9=d^2$. ✓

**🩺 Where students slip.** Taking one of the two given circles as the smallest.

</details>

---

<a id="a3"></a>
### A3 · Least distance to a parabola

![A3 Least distance to a parabola](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the shortest distance between $y^2=4x$ and the line $x-y+3=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A line passes near a parabola. Where are they closest?

**2. What do the words tell me?**

- "shortest distance" → parallel tangent

**3. What do I want, and what is my plan?**

- I want: The distance.
- **My strategy:** Tangent with the slope of the line, contact point, distance.

**4. Which idea, and why?** If one moves the line toward the curve, it touches there first.

📖 **Not clear yet? Read:** [Lesson 6: Tangent and normal of the parabola](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** At the nearest point the tangent is parallel to the line.

**Step 1.** Slope $1$, $a=1$: tangent $y=x+1$, contact $(1,2)$.

**Step 2.** Distance of $(1,2)$: $\dfrac{|1-2+3|}{\sqrt2}$.

**✅ Answer.** $\sqrt2$

**🔍 Does it make sense?** Distance of the parallels $x-y+1$, $x-y+3$: $\dfrac2{\sqrt2}=\sqrt2$. ✓

**🩺 Where students slip.** Measuring from the vertex.

</details>

---

<a id="a4"></a>
### A4 · Statements about a focal chord

![A4 Statements about a focal chord](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $PQ$ is a focal chord of $y^2=4ax$ with focus $S$. Which are true?<br>(A) $\dfrac1{SP}+\dfrac1{SQ}=\dfrac1a$<br>(B) The tangents at $P$ and $Q$ are perpendicular.<br>(C) These tangents meet on the directrix.<br>(D) The circle with diameter $PQ$ touches the axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A chord through the focus has many properties.

**2. What do the words tell me?**

- "focal chord" → $t_1t_2=-1$

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Write all with $t$ and $-\dfrac1t$.

**4. Which idea, and why?** **One parameter** is enough for the whole figure.

📖 **Not clear yet? Read:** [Lesson 13: Mirrors and chords through the focus](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $t_1t_2=-1$. $SP=a(1+t^2)$.

**Step 1.** **(A) true.** $\dfrac1{a(1+t^2)}+\dfrac{t^2}{a(1+t^2)}=\dfrac1a$.

**Step 2.** **(B) true.** Slopes $\dfrac1{t_1}\cdot\dfrac1{t_2}=-1$.

**Step 3.** **(C) true.** They meet at $x=at_1t_2=-a$.

**Step 4.** **(D) false.** It touches the **directrix**.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** Chord $x=a$: tangents meet in $(-a,0)$, on the directrix. ✓

**🩺 Where students slip.** Mixing up axis and directrix in (D).

</details>

---

<a id="a5"></a>
### A5 · Normals from a point

![A5 Normals from a point](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Three different normals to $y^2=4x$ pass through $(h,0)$. For which $h$? For $h=3$ find their slopes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** From a point on the axis one can walk perpendicular to the curve, once or three times.

**2. What do the words tell me?**

- "normals through $(h,0)$" → cubic in $m$

**3. What do I want, and what is my plan?**

- I want: $h$, slopes.
- **My strategy:** Normal with slope $m$, put the point in, factor out $m$.

**4. Which idea, and why?** **Each real $m$** is one normal.

📖 **Not clear yet? Read:** [Lesson 6: Tangent and normal of the parabola](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Normal with slope $m$: $y=mx-2am-am^3$ with $a=1$.

**Step 1.** $0=mh-2m-m^3=m(h-2-m^2)$.

**Step 2.** Three real values if $h-2>0$. $h=3$: $m^2=1$.

**✅ Answer.** $h>2$; slopes $0,1,-1$

**🔍 Does it make sense?** $h=3$, $m=-1$: foot $(1,2)$: slope to $(3,0)$: $-1$. ✓

**🩺 Where students slip.** Forgetting $m=0$: the axis itself is a normal.

</details>

---

<a id="a6"></a>
### A6 · Rectangle in an ellipse

![A6 Rectangle in an ellipse](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the largest area of a rectangle inside $\dfrac{x^2}{16}+\dfrac{y^2}9=1$ with sides parallel to the axes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A rectangle sits in an ellipse. Its corner runs along the curve.

**2. What do the words tell me?**

- "largest area" → one angle as variable

**3. What do I want, and what is my plan?**

- I want: The greatest area.
- **My strategy:** Corner with $\theta$, area, greatest sine.

**4. Which idea, and why?** $\sin2\theta\le1$.

📖 **Not clear yet? Read:** [Lesson 8: The ellipse is a pressed circle](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Corner $(4\cos\theta,3\sin\theta)$.

**Step 1.** Area $=2\cdot4\cos\theta\cdot2\cdot3\sin\theta=24\sin2\theta$.

**✅ Answer.** $24$

**🔍 Does it make sense?** $2ab=2\cdot4\cdot3=24$. ✓

**🩺 Where students slip.** Taking a square.

</details>

---

<a id="a7"></a>
### A7 · Triangle with the foci

![A7 Triangle with the foci](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $P$ lies on $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$ and $\angle F_1PF_2=60^\circ$. Find the area of $F_1PF_2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Two strings from the foci meet at $60°$.

**2. What do the words tell me?**

- sum $10$, distance $6$, angle → cosine rule

**3. What do I want, and what is my plan?**

- I want: The area.
- **My strategy:** Find the product $pq$, not $p$ and $q$.

**4. Which idea, and why?** The area needs only the product.

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Cosine rule and $PF_1+PF_2=10$.

**Step 1.** $36=p^2+q^2-pq=(p+q)^2-3pq=100-3pq$.

**Step 2.** $pq=\dfrac{64}3$. Area $\dfrac12pq\sin60^\circ$.

**✅ Answer.** $\dfrac{16}{\sqrt3}$

**🔍 Does it make sense?** $b^2\tan\dfrac\theta2=16\tan30°=\dfrac{16}{\sqrt3}$. ✓

**🩺 Where students slip.** Assuming that $p=q$.

</details>

---

<a id="a8"></a>
### A8 · Rectangular hyperbola

![A8 Rectangular hyperbola](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A tangent to $xy=9$ meets the axes in $A$ and $B$. Find the area of triangle $OAB$. Does it depend on the tangent?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A tangent slides along $xy=9$ and cuts off triangles.

**2. What do the words tell me?**

- "does it depend" → take a general point

**3. What do I want, and what is my plan?**

- I want: The area.
- **My strategy:** Tangent, intercepts, area with $x_1y_1$.

**4. Which idea, and why?** $x_1y_1=9$ on the curve.

📖 **Not clear yet? Read:** [Lesson 10: Tangents of the hyperbola, and xy = c²](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Point $\left(3t,\dfrac3t\right)$, tangent: $\dfrac x{x_1}+\dfrac y{y_1}=2$.

**Step 1.** $A(2x_1,0)$, $B(0,2y_1)$.

**Step 2.** Area $=2|x_1y_1|$.

**✅ Answer.** $18$, always the same

**🔍 Does it make sense?** At $(3,3)$: $x+y=6$: $\dfrac{36}2=18$. ✓

**🩺 Where students slip.** Checking only one tangent.

</details>

---

<a id="a9"></a>
### A9 · Matching: equations

![A9 Matching: equations](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match each equation with its eccentricity.

| Equation | $e$ |
|---|---|
| (P) $x^2-y^2=5$ | (1) $1$ |
| (Q) $3x^2+4y^2=12$ | (2) $2$ |
| (R) $y^2=x+3$ | (3) $\sqrt2$ |
| (S) $3x^2-y^2=3$ | (4) $\frac12$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Four curves, four eccentricities.

**2. What do the words tell me?**

- not in standard form → divide first

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Kind of curve, then $a^2,b^2$.

**4. Which idea, and why?** $e^2=1\mp\dfrac{b^2}{a^2}$.

📖 **Not clear yet? Read:** [Lesson 1: One number makes all the curves](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Bring each to standard form.

**Step 1.** P: rectangular. Q: $a^2=4$, $b^2=3$. R: parabola.

**Step 2.** S: $x^2-\dfrac{y^2}3=1$: $e=\sqrt{1+3}$.

**✅ Answer.** P→3, Q→4, R→1, S→2

**🔍 Does it make sense?** Q: $\sqrt{1-\dfrac34}=\dfrac12$. ✓

**🩺 Where students slip.** In Q taking $a^2=3$.

</details>

---

<a id="a10"></a>
### A10 · Right angle at the centre

![A10 Right angle at the centre](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A chord $PQ$ of $\dfrac{x^2}9+\dfrac{y^2}4=1$ is seen from the centre $O$ under $90^\circ$. Show that $\dfrac1{OP^2}+\dfrac1{OQ^2}$ is constant and find the distance of $PQ$ from $O$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A right angle turns in the centre of an ellipse. The chord keeps its distance.

**2. What do the words tell me?**

- "constant", $90°$ → polar form, $\theta$ and $\theta+90°$

**3. What do I want, and what is my plan?**

- I want: The sum and the distance.
- **My strategy:** $\dfrac1{r^2}$ for both, add; then the height of a right triangle.

**4. Which idea, and why?** $\cos^2+\sin^2=1$.

📖 **Not clear yet? Read:** [Lesson 14: Which conic, which tool?](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Write $P=(r\cos\theta,r\sin\theta)$ and turn by $90^\circ$ for $Q$.

**Step 1.** $\dfrac1{OP^2}=\dfrac{\cos^2\theta}9+\dfrac{\sin^2\theta}4$; for $Q$ exchange $\sin$ and $\cos$. Sum $\dfrac19+\dfrac14=\dfrac{13}{36}$.

**Step 2.** In a right triangle $\dfrac1{d^2}=\dfrac1{OP^2}+\dfrac1{OQ^2}$.

**✅ Answer.** $\dfrac{13}{36}$; $d=\dfrac6{\sqrt{13}}$

**🔍 Does it make sense?** On the axes: $\dfrac19+\dfrac14$. ✓

**🩺 Where students slip.** Taking only $P$ and $Q$ on the axes. That gives the value, but proves nothing.

</details>

---

<a id="a11"></a>
### A11 · Circle that cuts at right angles

![A11 Circle that cuts at right angles](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A circle passes through $(1,2)$ and cuts $x^2+y^2=4$ at right angles. Find the path of its centre.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

What does "at right angles" mean for the two radii and the distance of the centres?

📖 **Not clear yet? Read:** [Lesson 12: Families of circles](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Condition with $c$, put the point in, rename the centre.

> **Key idea.** Condition for right angles: $2g_1g_2+2f_1f_2=c_1+c_2$.

**Step 1.** $x^2+y^2+2gx+2fy+c=0$ with $x^2+y^2-4=0$: $0=c-4$.

**Step 2.** $(1,2)$: $5+2g+4f+4=0$. Centre $(h,k)=(-g,-f)$.

**✅ Answer.** $2x+4y=9$

**🔍 Does it make sense?** Centre $\left(\dfrac12,2\right)$: $r^2=\dfrac14$, $d^2=\dfrac{17}4=4+\dfrac14$. ✓

**🩺 Where students slip.** Using 'touching' instead of 'cutting at right angles'.

</details>

---

<a id="a12"></a>
### A12 · Two points and a tangent line

![A12 Two points and a tangent line](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the circle that touches $x+y=3$ at $(1,2)$ and passes through $(4,5)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Can you write down **all** circles that touch the line at this point, with one letter $\lambda$?

📖 **Not clear yet? Read:** [Lesson 11: One recipe for all: T and S₁](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Point circle + $\lambda\cdot$ tangent, then the second point.

> **Key idea.** Family: point circle at $(1,2)$ plus $\lambda$ times the tangent.

**Step 1.** $(x-1)^2+(y-2)^2+\lambda(x+y-3)=0$.

**Step 2.** $(4,5)$: $18+6\lambda=0$, $\lambda=-3$.

**✅ Answer.** $x^2+y^2-5x-7y+14=0$

**🔍 Does it make sense?** $(1,2)$: $5-5-14+14=0$; $(4,5)$: $41-20-35+14=0$. ✓

**🩺 Where students slip.** Solving three equations with $g,f,c$. It works, but the family is one line.

</details>

---

<a id="a13"></a>
### A13 · Common tangent

![A13 Common tangent](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the common tangents of $y^2=8x$ and $x^2+y^2=2$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Write a line that surely touches the parabola. What must be true so that it also touches the circle?

📖 **Not clear yet? Read:** [Lesson 14: Which conic, which tool?](./00-learn.md#l14)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $y=mx+\dfrac2m$, distance from $O$ equals $\sqrt2$.

> **Key idea.** $y=mx+\dfrac2m$ touches the parabola. Now let it touch the circle.

**Step 1.** $\dfrac{4/m^2}{1+m^2}=2\Rightarrow m^4+m^2-2=0$.

**Step 2.** $m^2=1$.

**✅ Answer.** $y=x+2$ and $y=-x-2$

**🔍 Does it make sense?** $\dfrac2{\sqrt2}=\sqrt2$. ✓

**🩺 Where students slip.** Keeping $m^2=-2$.

</details>

---

<a id="a14"></a>
### A14 · Hyperbola and foci

![A14 Hyperbola and foci](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\dfrac{x^2}{25}+\dfrac{y^2}{b^2}=1$ and $\dfrac{x^2}{144}-\dfrac{y^2}{81}=\dfrac1{25}$ have the same foci. Find $b^2$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Look at the right side of the second equation. Is it in standard form?

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Divide, $c^2$ of the hyperbola, $a^2-b^2=c^2$.

> **Key idea.** First bring the hyperbola to the right side $1$.

**Step 1.** $\dfrac{x^2}{144/25}-\dfrac{y^2}{81/25}=1$: $c^2=\dfrac{225}{25}=9$.

**Step 2.** $25-b^2=9$.

**✅ Answer.** $16$

**🔍 Does it make sense?** $25-16=9$. ✓

**🩺 Where students slip.** Using $144+81=225$ without dividing by $25$.

</details>

---

<a id="a15"></a>
### A15 · Midpoints of parallel chords

![A15 Midpoints of parallel chords](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the path of the midpoints of all chords of $\dfrac{x^2}9+\dfrac{y^2}4=1$ with slope $\dfrac13$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

How do you write a chord if only its midpoint $(h,k)$ is known?

📖 **Not clear yet? Read:** [Lesson 11: One recipe for all: T and S₁](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $T=S_1$, read the slope, set it equal to $\dfrac13$.

> **Key idea.** Chord with midpoint $(h,k)$: $T=S_1$, slope $-\dfrac{b^2h}{a^2k}$.

**Step 1.** $-\dfrac{4h}{9k}=\dfrac13\Rightarrow4h+3k=0$.

**✅ Answer.** $4x+3y=0$ (inside the ellipse)

**🔍 Does it make sense?** $mm'=-\dfrac{b^2}{a^2}$: $\dfrac13\cdot\left(-\dfrac43\right)=-\dfrac49$. ✓

**🩺 Where students slip.** Expecting a perpendicular line, as in a circle.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
