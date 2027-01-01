# Application of Integrals — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $A$ = area, always positive. "Upper" = larger $y$, "right" = larger $x$. Vertical strip: width $dx$. Horizontal strip: width $dy$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Under a parabola · [B2](#b2) Quarter circle · [B3](#b3) Root curve · [B4](#b4) Ellipse · [B5](#b5) Cosine · [B6](#b6) Parabola and line · [B7](#b7) Two branches · [B8](#b8) Arch · [B9](#b9) Along the y-axis · [B10](#b10) Bars · [B11](#b11) Both sides · [B12](#b12) Cut off by the axis · [B13](#b13) Triangle · [B14](#b14) Two exponentials · [B15](#b15) Latus rectum

**🟡 Medium** — [M1](#m1) Two parabolas · [M2](#m2) Parabola and chord · [M3](#m3) Small part of a circle · [M4](#m4) Sector · [M5](#m5) Two circles · [M6](#m6) Parabola in a circle · [M7](#m7) Two bars · [M8](#m8) Sine and cosine · [M9](#m9) Between parabola and V · [M10](#m10) Chord above the axis · [M11](#m11) Lying parabola · [M12](#m12) Ellipse and line · [M13](#m13) Sign inside · [M14](#m14) Root, line, axis · [M15](#m15) Equal halves

**🔴 Advanced** — [A1](#a1) Tangent of a lying parabola · [A2](#a2) Below both · [A3](#a3) Logarithm and its square · [A4](#a4) Slope wanted · [A5](#a5) Smallest chord area · [A6](#a6) Function from an area · [A7](#a7) Area of the inverse · [A8](#a8) Astroid · [A9](#a9) Bars of sine and cosine · [A10](#a10) Best parameter · [A11](#a11) Bell and parabola · [A12](#a12) Estimate the area · [A13](#a13) Areas of tangent powers · [A14](#a14) Normal of a parabola · [A15](#a15) Two loops

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Under a parabola

![B1 Under a parabola](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find the area under $y=x^2$ between $x=1$ and $x=3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "under $y=x^2$" → integral with the given limits

**2. Which idea, and why?** The curve lies over the axis.

📖 **Not clear yet? Read:** [Lesson 1: A region of thin strips](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $\left[\dfrac{x^3}3\right]_1^3$.

**✅ Answer.** $\dfrac{26}3$

**🔍 Does it make sense?** $\dfrac{27-1}3$. ✓

</details>

---

<a id="b2"></a>
### B2 · Quarter circle

![B2 Quarter circle](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Find the area of $x^2+y^2\le16$ in the first quadrant.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- $x^2+y^2\le16$ → $r=4$

**2. Which idea, and why?** First quadrant: a quarter.

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $\int_0^4\sqrt{16-x^2}dx=8\sin^{-1}1$.

**✅ Answer.** $4\pi$

**🔍 Does it make sense?** $\dfrac{16\pi}4=4\pi$. ✓

</details>

---

<a id="b3"></a>
### B3 · Root curve

![B3 Root curve](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y^2=x$, the $x$-axis, $x=1$ and $x=4$ in the first quadrant.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- $y^2=x$, first quadrant → $y=+\sqrt x$

**2. Which idea, and why?** Only the upper branch counts.

📖 **Not clear yet? Read:** [Lesson 1: A region of thin strips](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\int_1^4\sqrt x\thinspace dx=\dfrac23(8-1)$.

**✅ Answer.** $\dfrac{14}3$

**🔍 Does it make sense?** $\dfrac23\cdot7=\dfrac{14}3$. ✓

</details>

---

<a id="b4"></a>
### B4 · Ellipse

![B4 Ellipse](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find the area of $\dfrac{x^2}{16}+\dfrac{y^2}9=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- ellipse → $\pi ab$

**2. Which idea, and why?** A circle stretched by $\dfrac ba$.

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $a=4$, $b=3$.

**✅ Answer.** $12\pi$

**🔍 Does it make sense?** $\sqrt{16}\cdot\sqrt9=12$. ✓

**🩺 Where students slip.** $16\cdot9\pi$.

</details>

---

<a id="b5"></a>
### B5 · Cosine

![B5 Cosine](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=\cos x$ and the $x$-axis from $0$ to $2\pi$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- cosine over a whole turn → cut at the zeros

**2. Which idea, and why?** The middle part is under the axis.

📖 **Not clear yet? Read:** [Lesson 2: Below the axis](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Zeros $\dfrac\pi2,\dfrac{3\pi}2$: $1+2+1$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $1+2+1=4$. ✓

</details>

---

<a id="b6"></a>
### B6 · Parabola and line

![B6 Parabola and line](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=x^2$ and $y=x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- two curves, no limits → set equal

**2. Which idea, and why?** $x^2=x$ gives $0$ and $1$.

📖 **Not clear yet? Read:** [Lesson 3: Between two curves](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $\int_0^1(x-x^2)dx=\dfrac12-\dfrac13$.

**✅ Answer.** $\dfrac16$

**🔍 Does it make sense?** $\dfrac{1^3}6$. ✓

</details>

---

<a id="b7"></a>
### B7 · Two branches

![B7 Two branches](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y^2=4x$ and $x=3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- $y^2=4x$ → two branches

**2. Which idea, and why?** Mirror at the $x$-axis: twice.

📖 **Not clear yet? Read:** [Lesson 5: Sketch, corners, symmetry](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $2\int_0^32\sqrt x\thinspace dx=\dfrac83\cdot3\sqrt3$.

**✅ Answer.** $8\sqrt3$

**🔍 Does it make sense?** $3^{3/2}=3\sqrt3$. ✓

</details>

---

<a id="b8"></a>
### B8 · Arch

![B8 Arch](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=4-x^2$ and the $x$-axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- arch over the axis → zeros $\pm2$

**2. Which idea, and why?** Mirror: twice the right half.

📖 **Not clear yet? Read:** [Lesson 5: Sketch, corners, symmetry](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $2\int_0^2(4-x^2)dx=2\left(8-\dfrac83\right)$.

**✅ Answer.** $\dfrac{32}3$

**🔍 Does it make sense?** $\dfrac{4^3}6=\dfrac{32}3$. ✓

</details>

---

<a id="b9"></a>
### B9 · Along the y-axis

![B9 Along the y-axis](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Find the area between $x^2=4y$, the $y$-axis, $y=2$ and $y=4$ in the first quadrant.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $y$-axis and $y$ limits → $\int x\thinspace dy$

**2. Which idea, and why?** $x=2\sqrt y$.

📖 **Not clear yet? Read:** [Lesson 4: Lay the strips flat](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $\int_2^42\sqrt y\thinspace dy=\dfrac43(8-2\sqrt2)$.

**✅ Answer.** $\dfrac{32-8\sqrt2}3$

**🔍 Does it make sense?** $4^{3/2}=8$, $2^{3/2}=2\sqrt2$. ✓

</details>

---

<a id="b10"></a>
### B10 · Bars

![B10 Bars](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find the area under $y=|x+3|$ from $x=-6$ to $x=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- bar → two triangles

**2. Which idea, and why?** The corner is at $x=-3$.

📖 **Not clear yet? Read:** [Lesson 8: Bars: triangles and squares](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Two triangles with base $3$ and height $3$.

**✅ Answer.** $9$

**🔍 Does it make sense?** $2\cdot\dfrac{3\cdot3}2=9$. ✓

</details>

---

<a id="b11"></a>
### B11 · Both sides

![B11 Both sides](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=x^3$, the $x$-axis, $x=-2$ and $x=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $x^3$ changes its sign → cut at $0$

**2. Which idea, and why?** Left part is under the axis.

📖 **Not clear yet? Read:** [Lesson 2: Below the axis](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\left|\int_{-2}^0\right|+\int_0^1=4+\dfrac14$.

**✅ Answer.** $\dfrac{17}4$

**🔍 Does it make sense?** $\dfrac{16}4+\dfrac14$. ✓

**🩺 Where students slip.** $-4+\dfrac14$.

</details>

---

<a id="b12"></a>
### B12 · Cut off by the axis

![B12 Cut off by the axis](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=2x-x^2$ and the $x$-axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- parabola and axis → short formula

**2. Which idea, and why?** Zeros $0$ and $2$, $\lvert a\rvert=1$.

📖 **Not clear yet? Read:** [Lesson 7: Parabolas: learn three results](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** Zeros $0$ and $2$: $\dfrac16\cdot2^3$.

**✅ Answer.** $\dfrac43$

**🔍 Does it make sense?** $4-\dfrac83=\dfrac43$. ✓

</details>

---

<a id="b13"></a>
### B13 · Triangle

![B13 Triangle](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Find the area of the triangle $(1,0),(2,2),(3,1)$ with integrals.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "with integrals" → three sides as lines

**2. Which idea, and why?** Two upper sides, one lower.

📖 **Not clear yet? Read:** [Lesson 5: Sketch, corners, symmetry](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** Sides: $y=2x-2$, $y=4-x$, $y=\dfrac{x-1}2$.

**Step 2.** $\int_1^2(2x-2)dx+\int_2^3(4-x)dx-\int_1^3\dfrac{x-1}2dx=1+\dfrac32-1$.

**✅ Answer.** $\dfrac32$

**🔍 Does it make sense?** Determinant: $\dfrac12\lvert1\cdot1+2\cdot1+3\cdot(-2)\rvert=\dfrac32$. ✓

</details>

---

<a id="b14"></a>
### B14 · Two exponentials

![B14 Two exponentials](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=e^x$, $y=e^{-x}$ and $x=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- two exponentials → meet at $0$

**2. Which idea, and why?** $e^x$ is the upper one.

📖 **Not clear yet? Read:** [Lesson 1: A region of thin strips](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\int_0^1(e^x-e^{-x})dx=e+\dfrac1e-2$.

**✅ Answer.** $e+\dfrac1e-2$

**🔍 Does it make sense?** $(e-1)+\left(\dfrac1e-1\right)$. ✓

</details>

---

<a id="b15"></a>
### B15 · Latus rectum

![B15 Latus rectum](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y^2=4x$ and its latus rectum.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- latus rectum → $x=a=1$

**2. Which idea, and why?** Twice the upper half.

📖 **Not clear yet? Read:** [Lesson 7: Parabolas: learn three results](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $\dfrac{8a^2}3$ with $a=1$.

**✅ Answer.** $\dfrac83$

**🔍 Does it make sense?** $2\cdot2\cdot\dfrac23=\dfrac83$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two parabolas

![M1 Two parabolas](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y^2=4ax$ and $x^2=4ay$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- one parabola upright, one lying → common points

**2. Which idea, and why?** The lying one is on top between them.

**3. My strategy.** Points, upper minus lower.

📖 **Not clear yet? Read:** [Lesson 7: Parabolas: learn three results](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Common points $(0,0)$, $(4a,4a)$.

**Step 1.** $\int_0^{4a}\left(2\sqrt{ax}-\dfrac{x^2}{4a}\right)dx=\dfrac{32a^2}3-\dfrac{16a^2}3$.

**✅ Answer.** $\dfrac{16a^2}3$

**🔍 Does it make sense?** Formula $\dfrac{16ab}3$ with $b=a$. ✓

**🩺 Where students slip.** Taking the lower branch of $y^2=4ax$.

</details>

---

<a id="m2"></a>
### M2 · Parabola and chord

![M2 Parabola and chord](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find the area between $4y=3x^2$ and $2y=3x+12$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- parabola and line → chord formula

**2. Which idea, and why?** The difference is a quadratic with these zeros.

**3. My strategy.** Solve for $y$, common $x$, formula.

📖 **Not clear yet? Read:** [Lesson 3: Between two curves](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $x=-2$ and $4$.

**Step 1.** $y=\dfrac34x^2$ and $y=\dfrac32x+6$.

**Step 2.** Equal: $3x^2=6x+24$: $x^2-2x-8=0$: $x=-2$, $4$.

**Step 3.** $\dfrac{3/4}6\cdot(4+2)^3=\dfrac18\cdot216=27$.

**✅ Answer.** $27$

**🔍 Does it make sense?** $x=4$: $12$ and $12$. ✓

**🩺 Where students slip.** Forgetting the factor $\frac34$ of $x^2$.

</details>

---

<a id="m3"></a>
### M3 · Small part of a circle

![M3 Small part of a circle](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find the smaller area cut off from $x^2+y^2=4$ by $x+y=2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "smaller area cut off" → segment

**2. Which idea, and why?** Quarter minus triangle.

**3. My strategy.** Cutting points, two known areas.

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Quarter circle minus triangle.

**Step 1.** The line cuts the circle at $(2,0)$ and $(0,2)$.

**Step 2.** Quarter circle: $\dfrac{\pi\cdot4}4=\pi$.

**Step 3.** Triangle under the line: $\dfrac{2\cdot2}2=2$.

**Step 4.** Smaller part: $\pi-2$.

**✅ Answer.** $\pi-2$

**🔍 Does it make sense?** $\pi-2=1.14\lt2$. ✓

**🩺 Where students slip.** Giving the triangle.

</details>

---

<a id="m4"></a>
### M4 · Sector

![M4 Sector](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Find the area in the first quadrant between the $x$-axis, $y=x$ and $x^2+y^2=32$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- line through the centre and circle → sector

**2. Which idea, and why?** No integral is needed.

**3. My strategy.** Angle, radius, formula.

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Angle $45°$.

**Step 1.** $y=x$ makes $45^\circ$ with the axis; $r^2=32$.

**Step 2.** The region is a sector: $\dfrac12r^2\theta=\dfrac12\cdot32\cdot\dfrac\pi4=4\pi$.

**✅ Answer.** $4\pi$

**🔍 Does it make sense?** One eighth of $32\pi$. ✓

**🩺 Where students slip.** One integral up to $4\sqrt2$ with $y=x$ only.

</details>

---

<a id="m5"></a>
### M5 · Two circles

![M5 Two circles](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Find the common area of $x^2+y^2=4$ and $(x-2)^2+y^2=4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- two equal circles → lens

**2. Which idea, and why?** Mirror lines cut it into four equal parts.

**3. My strategy.** Common $x$, one part, times four.

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** They meet at $x=1$. Symmetry: $4$ equal parts.

**Step 1.** $4\int_1^2\sqrt{4-x^2}dx=4\left[\dfrac x2\sqrt{4-x^2}+2\sin^{-1}\dfrac x2\right]_1^2$

**Step 2.** $=4\left(\pi-\dfrac{\sqrt3}2-\dfrac\pi3\right)$.

**✅ Answer.** $\dfrac{8\pi}3-2\sqrt3$

**🔍 Does it make sense?** $8.38-3.46=4.91\lt4\pi$. ✓

**🩺 Where students slip.** Only two of the four parts.

</details>

---

<a id="m6"></a>
### M6 · Parabola in a circle

![M6 Parabola in a circle](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find the area of $\lbrace (x,y):y^2\le4x,\ 4x^2+4y^2\le9\rbrace$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- two conditions → sketch, change of the border

**2. Which idea, and why?** First the parabola limits, then the circle.

**3. My strategy.** Common $x$, two integrals, twice.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Common $x$: $4x^2+16x-9=0$.

**Step 1.** $x=\dfrac12$. $A=2\left[\int_0^{1/2}2\sqrt x\thinspace dx+\int_{1/2}^{3/2}\sqrt{\tfrac94-x^2}\thinspace dx\right]$.

**Step 2.** First: $\dfrac{\sqrt2}3$. Second: $\dfrac{9\pi}{16}-\dfrac{\sqrt2}4-\dfrac98\sin^{-1}\dfrac13$.

**✅ Answer.** $\dfrac{9\pi}8-\dfrac94\sin^{-1}\dfrac13+\dfrac{\sqrt2}6$

**🔍 Does it make sense?** $x=\dfrac12$: $y^2=2$ and $\dfrac94-\dfrac14=2$. ✓

**🩺 Where students slip.** Taking the circle from $0$.

</details>

---

<a id="m7"></a>
### M7 · Two bars

![M7 Two bars](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=|x-1|$ and $y=3-|x|$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- two bars → four lines with slopes $\pm1$

**2. Which idea, and why?** Sides at right angles.

**3. My strategy.** Corners, lengths, product.

📖 **Not clear yet? Read:** [Lesson 8: Bars: triangles and squares](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Four straight sides at right angles: a rectangle.

**Step 1.** Corners $(-1,2),(0,3),(2,1),(1,0)$.

**Step 2.** Sides $\sqrt2$ and $2\sqrt2$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $\sqrt2\cdot2\sqrt2=4$. ✓

**🩺 Where students slip.** Integrating without cutting at $0$ and $1$.

</details>

---

<a id="m8"></a>
### M8 · Sine and cosine

![M8 Sine and cosine](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=\sin x$ and $y=\cos x$ from $\dfrac\pi4$ to $\dfrac{5\pi}4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- limits are the crossing points → no cut needed

**2. Which idea, and why?** Between them sine is on top.

**3. My strategy.** Upper minus lower, put in.

📖 **Not clear yet? Read:** [Lesson 10: Curves that change places](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Sine is above.

**Step 1.** $\Big[-\cos x-\sin x\Big]_{\pi/4}^{5\pi/4}=\sqrt2+\sqrt2$.

**✅ Answer.** $2\sqrt2$

**🔍 Does it make sense?** $2\cdot1.414=2.83$. ✓

**🩺 Where students slip.** $0$: from adding instead of subtracting at the limits.

</details>

---

<a id="m9"></a>
### M9 · Between parabola and V

![M9 Between parabola and V](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find the area of $\lbrace (x,y):x^2\le y\le|x|\rbrace$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $x^2\le y\le\lvert x\rvert$ → lower and upper are given

**2. Which idea, and why?** Both are even: twice the right half.

**3. My strategy.** Common points, half, double.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Symmetry.

**Step 1.** The region lies between $y=x^2$ (below) and $y=\lvert x\rvert$ (above).

**Step 2.** They meet at $0$ and $\pm1$.

**Step 3.** Mirror: $2\int_0^1(x-x^2)dx=2\left(\dfrac12-\dfrac13\right)=\dfrac13$.

**✅ Answer.** $\dfrac13$

**🔍 Does it make sense?** $2\cdot\dfrac16$. ✓

**🩺 Where students slip.** Only the right half.

</details>

---

<a id="m10"></a>
### M10 · Chord above the axis

![M10 Chord above the axis](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=x^2$ and $y=x+2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- parabola, line → chord formula with $a=1$

**2. Which idea, and why?** The line is above between the points.

**3. My strategy.** Common $x$, cube of the difference.

📖 **Not clear yet? Read:** [Lesson 3: Between two curves](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $x=-1,2$.

**Step 1.** $x^2=x+2$: $x=-1$, $2$.

**Step 2.** $\int_{-1}^2(x+2-x^2)dx$ or the chord formula: $\dfrac{(2+1)^3}6$.

**Step 3.** $\dfrac{27}6=\dfrac92$.

**✅ Answer.** $\dfrac92$

**🔍 Does it make sense?** $\dfrac32+6-3=\dfrac92$. ✓

**🩺 Where students slip.** Adding the area under the line alone.

</details>

---

<a id="m11"></a>
### M11 · Lying parabola

![M11 Lying parabola](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y^2=2x+1$ and $x-y-1=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $y^2$ and a line → flat strips

**2. Which idea, and why?** The line is always right, the parabola left.

**3. My strategy.** Both as $x(y)$, common $y$, chord formula.

📖 **Not clear yet? Read:** [Lesson 4: Lay the strips flat](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Horizontal strips: $y=-1,3$.

**Step 1.** $\int_{-1}^3\left(y+1-\dfrac{y^2-1}2\right)dy=\dfrac12\cdot\dfrac{4^3}6$.

**✅ Answer.** $\dfrac{16}3$

**🔍 Does it make sense?** $y=3$: $x=4$ and $4$. ✓

**🩺 Where students slip.** One vertical integral: the lower border changes at $x=0$.

</details>

---

<a id="m12"></a>
### M12 · Ellipse and line

![M12 Ellipse and line](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

Find the smaller area between $\dfrac{x^2}9+\dfrac{y^2}4=1$ and $\dfrac x3+\dfrac y2=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- same numbers in ellipse and line → line joins the corners

**2. Which idea, and why?** Quarter minus triangle.

**3. My strategy.** Two known areas.

📖 **Not clear yet? Read:** [Lesson 6: Circle and ellipse](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Quarter ellipse minus triangle.

**Step 1.** The line goes through $(3,0)$ and $(0,2)$: the ends of the axes.

**Step 2.** Quarter ellipse: $\dfrac{\pi\cdot3\cdot2}4=\dfrac{3\pi}2$.

**Step 3.** Triangle: $\dfrac{3\cdot2}2=3$.

**Step 4.** Difference: $\dfrac{3\pi}2-3=\dfrac32(\pi-2)$.

**✅ Answer.** $\dfrac32(\pi-2)$

**🔍 Does it make sense?** $1.5\cdot1.14=1.71\lt3$. ✓

**🩺 Where students slip.** Using $\pi ab$ for the quarter.

</details>

---

<a id="m13"></a>
### M13 · Sign inside

![M13 Sign inside](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Find the area between $y=x|x|$, the $x$-axis, $x=-1$ and $x=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- $x\lvert x\rvert$ → two pieces, one under the axis

**2. Which idea, and why?** Turned by $180^\circ$: equal areas.

**3. My strategy.** One half, double.

📖 **Not clear yet? Read:** [Lesson 2: Below the axis](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Odd function.

**Step 1.** $x\ge0$: $y=x^2$. $x\lt0$: $y=-x^2$.

**Step 2.** Both halves have the same area: $2\int_0^1x^2dx=\dfrac23$.

**✅ Answer.** $\dfrac23$

**🔍 Does it make sense?** $\dfrac13+\dfrac13$. ✓

**🩺 Where students slip.** Integral $0$ taken for the area.

</details>

---

<a id="m14"></a>
### M14 · Root, line, axis

![M14 Root, line, axis](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Find the area in the first quadrant between $y=\sqrt x$, $2y-x+3=0$ and the $x$-axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- curve, line, **axis** → flat strips from $y=0$

**2. Which idea, and why?** Right border always the line.

**3. My strategy.** $x(y)$ for both, common $y$, integrate.

📖 **Not clear yet? Read:** [Lesson 4: Lay the strips flat](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $dy$ from $0$ to $3$.

**Step 1.** Line: $x=2y+3$; curve: $x=y^2$.

**Step 2.** Equal: $y^2-2y-3=0$: $y=3$ ($-1$ is outside).

**Step 3.** $\int_0^3(2y+3-y^2)dy=9+9-9=9$.

**✅ Answer.** $9$

**🔍 Does it make sense?** $y=3$: $x=9$: $2\cdot3-9+3=0$. ✓

**🩺 Where students slip.** Vertical strips without cutting at $x=3$.

</details>

---

<a id="m15"></a>
### M15 · Equal halves

![M15 Equal halves](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

The line $x=a$ divides the area between $x=y^2$ and $x=4$ into two equal parts. Find $a$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "two equal parts" → half of the whole

**2. Which idea, and why?** The area grows with $a^{3/2}$.

**3. My strategy.** Area formula, half, solve.

📖 **Not clear yet? Read:** [Lesson 11: Areas with an unknown number](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Area up to $a$: $\frac43a^{3/2}$.

**Step 1.** Area up to $a$: $2\int_0^a\sqrt x\thinspace dx=\dfrac43a^{3/2}$.

**Step 2.** Whole area ($a=4$): $\dfrac43\cdot8$.

**Step 3.** Half: $a^{3/2}=4$: $a=4^{2/3}=2.52$.

**✅ Answer.** $4^{2/3}$

**🔍 Does it make sense?** $2.52\gt2$: the region is wider on the right. ✓

**🩺 Where students slip.** $a=2$: the middle of the length, not of the area.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Tangent of a lying parabola

![A1 Tangent of a lying parabola](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the area between $(y-2)^2=x-1$, its tangent at the point with height $3$, and the $x$-axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A curve, its tangent and the axis enclose a region on its side.

**2. What do the words tell me?**

- $(y-2)^2=x-1$ → $x$ as a function of $y$

**3. What do I want, and what is my plan?**

- I want: Area.
- **My strategy:** Point, tangent, flat strips from $0$ to $3$.

**4. Which idea, and why?** With $dy$ it is **one** integral.

📖 **Not clear yet? Read:** [Lesson 12: Tangents, normals and turned pictures](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Point $(2,3)$, integrate by $dy$.

**Step 1.** Slope $\dfrac1{2(y-2)}=\dfrac12$: tangent $x=2y-4$.

**Step 2.** $\int_0^3\left[(y-2)^2+1-(2y-4)\right]dy=\int_0^3(y-3)^2dy$.

**✅ Answer.** $9$

**🔍 Does it make sense?** $(y-2)^2+5-2y=(y-3)^2$. ✓

**🩺 Where students slip.** Integrating by $dx$: three pieces.

</details>

---

<a id="a2"></a>
### A2 · Below both

![A2 Below both](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the area of $\lbrace (x,y):0\le y\le x^2+1,\ 0\le y\le x+1,\ 0\le x\le2\rbrace$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A region under two roofs.

**2. What do the words tell me?**

- $y\le$ both → the lower roof counts

**3. What do I want, and what is my plan?**

- I want: Area.
- **My strategy:** Crossing point, lower one on each side, add.

**4. Which idea, and why?** A point must satisfy **all** conditions.

📖 **Not clear yet? Read:** [Lesson 9: Regions given by conditions](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** The lower one of both curves counts.

**Step 1.** They meet at $x=1$: $\int_0^1(x^2+1)dx+\int_1^2(x+1)dx=\dfrac43+\dfrac52$.

**✅ Answer.** $\dfrac{23}6$

**🔍 Does it make sense?** $\dfrac86+\dfrac{15}6=\dfrac{23}6$. ✓

**🩺 Where students slip.** Taking the upper curve.

</details>

---

<a id="a3"></a>
### A3 · Logarithm and its square

![A3 Logarithm and its square](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the area between $y=\ln x$ and $y=(\ln x)^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A curve and its square meet twice.

**2. What do the words tell me?**

- $u$ and $u^2$ → $u=0$, $1$

**3. What do I want, and what is my plan?**

- I want: Area.
- **My strategy:** $x$ values, who is upper, two integrals.

**4. Which idea, and why?** For $0\lt u\lt1$ the square is **smaller**.

📖 **Not clear yet? Read:** [Lesson 12: Tangents, normals and turned pictures](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $\ln x=0$ or $1$.

**Step 1.** $\int_1^e\ln x\thinspace dx=1$, $\int_1^e(\ln x)^2dx=e-2$.

**✅ Answer.** $3-e$

**🔍 Does it make sense?** $1-(e-2)=3-e=0.28$. ✓

**🩺 Where students slip.** Limits $0$ and $1$.

</details>

---

<a id="a4"></a>
### A4 · Slope wanted

![A4 Slope wanted](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $m$ is the area between $y=x-x^2$ and $y=mx$ equal to $\dfrac92$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A turning line cuts a given area.

**2. What do the words tell me?**

- "for which $m$" → area as a formula

**3. What do I want, and what is my plan?**

- I want: All $m$.
- **My strategy:** Common $x$, chord formula, solve with $\pm$.

**4. Which idea, and why?** The line may cut **left or right** of zero.

📖 **Not clear yet? Read:** [Lesson 11: Areas with an unknown number](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $x=0$ and $1-m$.

**Step 1.** $x-x^2=mx$: $x=0$ or $x=1-m$.

**Step 2.** Area: $\dfrac{\lvert1-m\rvert^3}6=\dfrac92$: $\lvert1-m\rvert^3=27$.

**Step 3.** $1-m=\pm3$: $m=-2$ or $m=4$.

**✅ Answer.** $m=-2$ or $m=4$

**🔍 Does it make sense?** $\dfrac{27}6=\dfrac92$. ✓

**🩺 Where students slip.** Finding only one of the two values.

</details>

---

<a id="a5"></a>
### A5 · Smallest chord area

![A5 Smallest chord area](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A line through $(1,2)$ cuts off an area from $y=x^2$. Find the smallest possible area.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A line swings about a point inside the parabola.

**2. What do the words tell me?**

- "smallest possible" → area by $m$

**3. What do I want, and what is my plan?**

- I want: Smallest area.
- **My strategy:** Quadratic, discriminant, complete the square.

**4. Which idea, and why?** The area grows with the **distance of the roots**.

📖 **Not clear yet? Read:** [Lesson 11: Areas with an unknown number](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $x^2-mx+m-2=0$, $A=\frac{D^{3/2}}6$.

**Step 1.** Line: $y=m(x-1)+2$. With $y=x^2$: $x^2-mx+m-2=0$.

**Step 2.** Difference of the roots: $\sqrt D$ with $D=m^2-4m+8$.

**Step 3.** $A=\dfrac{(\sqrt D)^3}6$; $D=(m-2)^2+4\ge4$.

**Step 4.** Smallest: $\dfrac{2^3}6=\dfrac43$ for $m=2$.

**✅ Answer.** $\dfrac43$ (for $m=2$)

**🔍 Does it make sense?** $m=2$: $x=0$ and $2$. ✓

**🩺 Where students slip.** Taking the tangent direction at $x=2$.

</details>

---

<a id="a6"></a>
### A6 · Function from an area

![A6 Function from an area](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

The area under $f$ from $1$ to $b$ is $(b-1)\sin(3b+4)$ for every $b\gt1$. Find $f(x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** The area is known, the curve is not.

**2. What do the words tell me?**

- "for every $b$" → derive by $b$

**3. What do I want, and what is my plan?**

- I want: $f(x)$.
- **My strategy:** Main theorem, product and chain rule.

**4. Which idea, and why?** The area grows by **$f(b)\thinspace db$**.

📖 **Not clear yet? Read:** [Lesson 13: Curves with a parameter, and the way back](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Differentiate by $b$.

**Step 1.** $\int_1^bf(x)dx=(b-1)\sin(3b+4)$.

**Step 2.** Derive by $b$: left $f(b)$.

**Step 3.** Right: $\sin(3b+4)+(b-1)\cdot3\cos(3b+4)$. Write $x$ for $b$.

**✅ Answer.** $\sin(3x+4)+3(x-1)\cos(3x+4)$

**🔍 Does it make sense?** $b=1$: area $0$. ✓

**🩺 Where students slip.** Dividing the area by $b-1$: that is the mean value.

</details>

---

<a id="a7"></a>
### A7 · Area of the inverse

![A7 Area of the inverse](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=x^3+3x+2$ has the inverse $g$. Find the area between $y=g(x)$, the $x$-axis, $x=-2$ and $x=6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** The inverse cannot be written down, its area can.

**2. What do the words tell me?**

- inverse → mirror at $y=x$

**3. What do I want, and what is my plan?**

- I want: Area.
- **My strategy:** Borders as values of $f$, area between $f$ and the $y$-axis.

**4. Which idea, and why?** A mirror does **not change** areas.

📖 **Not clear yet? Read:** [Lesson 12: Tangents, normals and turned pictures](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Mirror at $y=x$: area between $f$ and the $y$-axis.

**Step 1.** $f(-1)=-2$, $f(0)=2$, $f(1)=6$.

**Step 2.** $\int_0^1(6-f)dx+\int_{-1}^0(f+2)dx=\dfrac94+\dfrac94$.

**✅ Answer.** $\dfrac92$

**🔍 Does it make sense?** $4-\dfrac14-\dfrac32=\dfrac94$. ✓

**🩺 Where students slip.** Trying to solve the cubic for $x$.

</details>

---

<a id="a8"></a>
### A8 · Astroid

![A8 Astroid](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the area inside $x^{2/3}+y^{2/3}=a^{2/3}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A star-shaped curve with a parameter.

**2. What do the words tell me?**

- powers $\dfrac23$ → $\cos^3$, $\sin^3$

**3. What do I want, and what is my plan?**

- I want: Area.
- **My strategy:** One quarter, $y\dot x$, Wallis.

**4. Which idea, and why?** $\cos^2+\sin^2=1$ **fits** the equation.

📖 **Not clear yet? Read:** [Lesson 13: Curves with a parameter, and the way back](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** $x=a\cos^3t$, $y=a\sin^3t$.

**Step 1.** $4\int_0^{\pi/2}a\sin^3t\cdot3a\cos^2t\sin t\thinspace dt=12a^2\cdot\dfrac{3\cdot1\cdot1}{6\cdot4\cdot2}\cdot\dfrac\pi2$.

**✅ Answer.** $\dfrac38\pi a^2$

**🔍 Does it make sense?** $12\cdot\dfrac3{48}\cdot\dfrac\pi2=\dfrac{3\pi}8$. ✓

**🩺 Where students slip.** Forgetting $\dot x$.

</details>

---

<a id="a9"></a>
### A9 · Bars of sine and cosine

![A9 Bars of sine and cosine](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the area between $y=\sin x+\cos x$ and $y=|\cos x-\sin x|$ for $0\le x\le\dfrac\pi2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A fold in the lower border.

**2. What do the words tell me?**

- bar → cut at $\dfrac\pi4$

**3. What do I want, and what is my plan?**

- I want: Area.
- **My strategy:** Differences on both sides, mirror.

**4. Which idea, and why?** In each half one term **doubles**.

📖 **Not clear yet? Read:** [Lesson 10: Curves that change places](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Cut at $\frac\pi4$. The difference is $2\sin x$, then $2\cos x$.

**Step 1.** $\int_0^{\pi/4}2\sin x\thinspace dx+\int_{\pi/4}^{\pi/2}2\cos x\thinspace dx=2\cdot2\left(1-\dfrac1{\sqrt2}\right)$.

**✅ Answer.** $4-2\sqrt2$

**🔍 Does it make sense?** $4-2.83=1.17$. ✓

**🩺 Where students slip.** Leaving out the bars.

</details>

---

<a id="a10"></a>
### A10 · Best parameter

![A10 Best parameter](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $b\gt0$ for which the area between $y=x-bx^2$ and $y=\dfrac{x^2}b$ is largest.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Two parabolas change with one number.

**2. What do the words tell me?**

- "largest" → area by $b$

**3. What do I want, and what is my plan?**

- I want: $b$.
- **My strategy:** Common $x$, area, simplify, then maximum.

**4. Which idea, and why?** $b+\dfrac1b\ge2$.

📖 **Not clear yet? Read:** [Lesson 11: Areas with an unknown number](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $x=0$ and $\frac b{1+b^2}$.

**Step 1.** $A=\dfrac16\left(b+\dfrac1b\right)\left(\dfrac b{1+b^2}\right)^3=\dfrac16\cdot\dfrac{b^2}{(1+b^2)^2}$.

**Step 2.** $\dfrac b{1+b^2}\le\dfrac12$, equality at $b=1$.

**✅ Answer.** $b=1$ (area $\dfrac1{24}$)

**🔍 Does it make sense?** $\dfrac16\cdot\dfrac14=\dfrac1{24}$. ✓

**🩺 Where students slip.** Differentiating without simplifying.

</details>

---

<a id="a11"></a>
### A11 · Bell and parabola

![A11 Bell and parabola](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the area between $y=x^2$ and $y=\dfrac2{1+x^2}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Write $u=x^2$ to find the common points. Who is on top at $x=0$?

📖 **Not clear yet? Read:** [Lesson 3: Between two curves](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Common points, upper minus lower, twice the half.

> **Key idea.** $x^4+x^2-2=0$.

**Step 1.** $x^2(1+x^2)=2$: $u^2+u-2=0$: $u=1$ ($u=-2$ impossible): $x=\pm1$.

**Step 2.** At $0$: $2\gt0$: the bell is above.

**Step 3.** $2\int_0^1\left(\dfrac2{1+x^2}-x^2\right)dx=2\left(\dfrac\pi2-\dfrac13\right)=\pi-\dfrac23$.

**✅ Answer.** $\pi-\dfrac23$

**🔍 Does it make sense?** $x=1$: $1$ and $\dfrac22$. ✓

**🩺 Where students slip.** Keeping $x^2=-2$.

</details>

---

<a id="a12"></a>
### A12 · Estimate the area

![A12 Estimate the area](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $S$ is the area under $y=e^{-x^2}$ from $0$ to $1$. (A) $S\ge\dfrac1e$ (B) $S\ge1-\dfrac1e$ (C) $S\le\dfrac14\left(1+\dfrac1{\sqrt e}\right)$ (D) $S\le\dfrac1{\sqrt2}+\dfrac1{\sqrt e}\left(1-\dfrac1{\sqrt2}\right)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Compare $x^2$ with $x$ on $[0,1]$. And cover the area with two boxes.

📖 **Not clear yet? Read:** [Lesson 10: Curves that change places](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** One lower bound, one upper bound, then the numbers.

> **Key idea.** Compare with $e^{-x}$ and with two rectangles, cut at $\frac1{\sqrt2}$.

**Step 1.** $x^2\le x$: $e^{-x^2}\ge e^{-x}$: B, and so A.

**Step 2.** C: right side $0.40\lt1-\frac1e$: false. D: rectangles with heights $1$ and $e^{-1/2}$.

**✅ Answer.** **A, B, D**

**🔍 Does it make sense?** $0.707+0.607\cdot0.293=0.885$. ✓

**🩺 Where students slip.** Looking for an antiderivative.

</details>

---

<a id="a13"></a>
### A13 · Areas of tangent powers

![A13 Areas of tangent powers](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

$A_n$ is the area under $y=\tan^nx$ from $0$ to $\dfrac\pi4$. Show for $n\gt2$: $\dfrac1{2n+2}\lt A_n\lt\dfrac1{2n-2}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

What is $\tan^nx+\tan^{n-2}x$? Which of $A_{n-2},A_n,A_{n+2}$ is largest?

📖 **Not clear yet? Read:** [Lesson 13: Curves with a parameter, and the way back](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Sum rule twice, falling order.

> **Key idea.** $A_n+A_{n-2}=\frac1{n-1}$, and $A_n$ falls.

**Step 1.** $2A_n\lt A_n+A_{n-2}=\dfrac1{n-1}$.

**Step 2.** $2A_n\gt A_n+A_{n+2}=\dfrac1{n+1}$.

**✅ Answer.** both sides follow

**🔍 Does it make sense?** $n=3$: $0.125\lt0.153\lt0.25$. ✓

**🩺 Where students slip.** Working with one value of $n$ only.

</details>

---

<a id="a14"></a>
### A14 · Normal of a parabola

![A14 Normal of a parabola](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the area between $y^2=4x$ and its normal at $(1,2)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Find the normal first. Which strips avoid cutting?

📖 **Not clear yet? Read:** [Lesson 12: Tangents, normals and turned pictures](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Line, common $y$, right minus left.

> **Key idea.** $x=3-y$, common $y$: $2$ and $-6$.

**Step 1.** $\int_{-6}^2\left(3-y-\dfrac{y^2}4\right)dy=\dfrac{1/4}6\cdot8^3$.

**✅ Answer.** $\dfrac{64}3$

**🔍 Does it make sense?** $y=-6$: $x=9=\dfrac{36}4$. ✓

**🩺 Where students slip.** Using only the upper branch.

</details>

---

<a id="a15"></a>
### A15 · Two loops

![A15 Two loops](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the whole area inside $y^2=x^2(1-x^2)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Which mirrors does the curve have?

📖 **Not clear yet? Read:** [Lesson 5: Sketch, corners, symmetry](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** One quarter, substitution, times four.

> **Key idea.** Four equal parts.

**Step 1.** Only $x^2$ and $y^2$: mirror at both axes: four equal parts.

**Step 2.** First quadrant: $y=x\sqrt{1-x^2}$, from $0$ to $1$.

**Step 3.** $u=1-x^2$: $\int_0^1x\sqrt{1-x^2}dx=\dfrac13$.

**Step 4.** $4\cdot\dfrac13=\dfrac43$.

**✅ Answer.** $\dfrac43$

**🔍 Does it make sense?** $\dfrac12\int_0^1\sqrt u\thinspace du=\dfrac13$. ✓

**🩺 Where students slip.** Integrating from $-1$ to $1$ without bars: $0$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
