# Three-Dimensional Geometry — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** dr = direction ratios $(a,b,c)$, dc = direction cosines $(l,m,n)$. $\vec d$ = direction of a line, $\vec n$ = normal of a plane. SD = shortest distance.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Distance · [B2](#b2) Direction cosines · [B3](#b3) Angle · [B4](#b4) Write it · [B5](#b5) Read it · [B6](#b6) Find p · [B7](#b7) Foot · [B8](#b8) Shortest distance · [B9](#b9) Parallel lines · [B10](#b10) Plane · [B11](#b11) Intercepts · [B12](#b12) Two planes · [B13](#b13) Line and plane · [B14](#b14) Point and plane · [B15](#b15) Parallel planes

**🟡 Medium** — [M1](#m1) Two hidden lines · [M2](#m2) Points at a distance · [M3](#m3) Mirror in a line · [M4](#m4) Do they meet? · [M5](#m5) Make them meet · [M6](#m6) Three points · [M7](#m7) Through the plane · [M8](#m8) Then the distance · [M9](#m9) Mirror in a plane · [M10](#m10) Line in a plane · [M11](#m11) Right angles to two planes · [M12](#m12) In one plane · [M13](#m13) Slanted distance · [M14](#m14) Centroid given · [M15](#m15) Halving plane

**🔴 Advanced** — [A1](#a1) Line from two planes · [A2](#a2) Family · [A3](#a3) Feet of the common perpendicular · [A4](#a4) Mirrored line · [A5](#a5) Acute or obtuse · [A6](#a6) Smallest volume · [A7](#a7) JEE classic · [A8](#a8) Four diagonals · [A9](#a9) In space · [A10](#a10) Three planes · [A11](#a11) Diagonal and edge · [A12](#a12) Farthest plane · [A13](#a13) Shadow · [A14](#a14) Cut triangle · [A15](#a15) Through the origin

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Distance

![B1 Distance](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

$A(1,-2,3)$, $B(4,2,15)$. Find $AB$ and the midpoint.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- two points → differences

**2. Which idea, and why?** Pythagoras with three sides.

📖 **Not clear yet? Read:** [Lesson 1: A direction in space](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $(3,4,12)$.

**✅ Answer.** $13$; $\left(\frac52,0,9\right)$

**🔍 Does it make sense?** $9+16+144=169$. ✓

</details>

---

<a id="b2"></a>
### B2 · Direction cosines

![B2 Direction cosines](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Direction cosines of the line through $(-2,4,-5)$ and $(1,2,3)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- dc of a line through two points → difference, length

**2. Which idea, and why?** dc are the parts of the unit vector.

📖 **Not clear yet? Read:** [Lesson 1: A direction in space](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** dr $(3,-2,8)$, length $\sqrt{77}$.

**✅ Answer.** $\frac3{\sqrt{77}},-\frac2{\sqrt{77}},\frac8{\sqrt{77}}$

**🔍 Does it make sense?** $9+4+64=77$. ✓

</details>

---

<a id="b3"></a>
### B3 · Angle

![B3 Angle](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Angle between lines with dr $(2,2,1)$ and $(4,1,8)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- angle of lines → dot by lengths

**2. Which idea, and why?** Only the directions matter.

📖 **Not clear yet? Read:** [Lesson 3: Angles between lines](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\frac{8+2+8}{3\cdot9}$.

**✅ Answer.** $\cos^{-1}\frac23$

**🔍 Does it make sense?** $\dfrac{18}{27}=\dfrac23$. ✓

</details>

---

<a id="b4"></a>
### B4 · Write it

![B4 Write it](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Line through $(5,2,-4)$ parallel to $(3,2,-8)$: vector and Cartesian form?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- point and parallel direction → both forms

**2. Which idea, and why?** $z-(-4)=z+4$.

📖 **Not clear yet? Read:** [Lesson 2: A line is a walk](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** Point and direction.

**✅ Answer.** $\vec r=(5,2,-4)+\lambda(3,2,-8)$; $\frac{x-5}3=\frac{y-2}2=\frac{z+4}{-8}$

**🔍 Does it make sense?** $\lambda=0$: $(5,2,-4)$. ✓

</details>

---

<a id="b5"></a>
### B5 · Read it

![B5 Read it](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Point and direction of $\frac{x-5}3=\frac{y+4}7=\frac{6-z}2$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- $6-z$ → turn the sign round

**2. Which idea, and why?** $z$ must stand with $+1$.

📖 **Not clear yet? Read:** [Lesson 2: A line is a walk](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $\frac{6-z}2=\frac{z-6}{-2}$.

**✅ Answer.** $(5,-4,6)$; $(3,7,-2)$

**🔍 Does it make sense?** $z=6$ makes it zero. ✓

**🩺 Where students slip.** Direction $(3,7,2)$.

</details>

---

<a id="b6"></a>
### B6 · Find p

![B6 Find p](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$\frac{1-x}3=\frac{7y-14}{2p}=\frac{z-3}2$ and $\frac{7-7x}{3p}=\frac{y-5}1=\frac{6-z}5$ are at right angles. $p$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "right angles" and hidden signs → standard form, dot $0$

**2. Which idea, and why?** Each fraction must start with $x-$, $y-$, $z-$.

📖 **Not clear yet? Read:** [Lesson 3: Angles between lines](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** dr $\left(-3,\frac{2p}7,2\right)$, $\left(-\frac{3p}7,1,-5\right)$.

**Step 2.** $\frac{9p}7+\frac{2p}7=10$.

**✅ Answer.** $\frac{70}{11}$

**🔍 Does it make sense?** $\dfrac{11p}7=10$. ✓

</details>

---

<a id="b7"></a>
### B7 · Foot

![B7 Foot](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Foot of the perpendicular from $(0,2,3)$ on $\frac{x+3}5=\frac{y-1}2=\frac{z+4}3$, and the distance?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- foot → general point, right angle

**2. Which idea, and why?** $\overrightarrow{PF}\cdot\vec d=0$.

📖 **Not clear yet? Read:** [Lesson 4: The way to a line](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $F=(5\lambda-3,2\lambda+1,3\lambda-4)$, $38\lambda=38$.

**✅ Answer.** $(2,3,-1)$; $\sqrt{21}$

**🔍 Does it make sense?** $(2,1,-4)$: $10+2-12=0$; $4+1+16=21$. ✓

</details>

---

<a id="b8"></a>
### B8 · Shortest distance

![B8 Shortest distance](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

$\vec r=(1,1,0)+\lambda(2,-1,1)$, $\vec r=(2,1,-1)+\mu(3,-5,2)$. SD?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- two skew lines → formula with the cross product

**2. Which idea, and why?** The cross gives the common right angle.

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\vec d_1\times\vec d_2=(3,-1,-7)$; $(1,0,-1)\cdot(\ldots)=10$.

**✅ Answer.** $\frac{10}{\sqrt{59}}$

**🔍 Does it make sense?** $9+1+49=59$; $3+7=10$. ✓

</details>

---

<a id="b9"></a>
### B9 · Parallel lines

![B9 Parallel lines](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

$\vec r=(1,2,-4)+\lambda(2,3,6)$, $\vec r=(3,3,-5)+\mu(2,3,6)$. Distance?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- equal directions → parallel formula

**2. Which idea, and why?** $\vec d_1\times\vec d_2=\vec0$: the other one fails.

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $(2,1,-1)\times(2,3,6)=(9,-14,4)$.

**✅ Answer.** $\frac{\sqrt{293}}7$

**🔍 Does it make sense?** $81+196+16=293$. ✓

</details>

---

<a id="b10"></a>
### B10 · Plane

![B10 Plane](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Plane through $(1,4,6)$ with normal $(1,-2,1)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- point and normal → $\vec n\cdot(\vec r-\vec a)=0$

**2. Which idea, and why?** Every arrow in the plane is at right angles to $\vec n$.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $(x-1)-2(y-4)+(z-6)=0$.

**✅ Answer.** $x-2y+z+1=0$

**🔍 Does it make sense?** $1-8+6+1=0$. ✓

</details>

---

<a id="b11"></a>
### B11 · Intercepts

![B11 Intercepts](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Plane that cuts the axes at $2,3,6$, and its distance from the origin?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- intercepts → $\dfrac xa+\ldots=1$

**2. Which idea, and why?** Times $6$ gives whole numbers.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\frac x2+\frac y3+\frac z6=1$.

**✅ Answer.** $3x+2y+z=6$; $\frac6{\sqrt{14}}$

**🔍 Does it make sense?** $9+4+1=14$. ✓

</details>

---

<a id="b12"></a>
### B12 · Two planes

![B12 Two planes](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Angle between $2x+y-2z=5$ and $3x-6y-2z=7$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- angle of planes → angle of the normals

**2. Which idea, and why?** Both turn together.

📖 **Not clear yet? Read:** [Lesson 7: Leaning](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\frac{6-6+4}{3\cdot7}$.

**✅ Answer.** $\cos^{-1}\frac4{21}$

**🔍 Does it make sense?** $6-6+4=4$; $3\cdot7=21$. ✓

</details>

---

<a id="b13"></a>
### B13 · Line and plane

![B13 Line and plane](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Angle between $\frac{x+1}2=\frac y3=\frac{z-3}6$ and $10x+2y-11z=3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- line and plane → sine

**2. Which idea, and why?** The normal is $90^\circ$ away from the plane.

📖 **Not clear yet? Read:** [Lesson 7: Leaning](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\frac{\lvert20+6-66\rvert}{7\cdot15}$.

**✅ Answer.** $\sin^{-1}\frac8{21}$

**🔍 Does it make sense?** $\dfrac{40}{105}=\dfrac8{21}$. ✓

**🩺 Where students slip.** $\cos^{-1}$.

</details>

---

<a id="b14"></a>
### B14 · Point and plane

![B14 Point and plane](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Distance of $(2,5,-3)$ from $6x-3y+2z=4$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- point and plane → put in, divide by $n$

**2. Which idea, and why?** $n=7$.

📖 **Not clear yet? Read:** [Lesson 8: Distance and mirror](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\frac{\lvert12-15-6-4\rvert}7$.

**✅ Answer.** $\frac{13}7$

**🔍 Does it make sense?** $36+9+4=49$. ✓

</details>

---

<a id="b15"></a>
### B15 · Parallel planes

![B15 Parallel planes](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Distance between $2x-y+2z+3=0$ and $4x-2y+4z+5=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- parallel planes → same normal first

**2. Which idea, and why?** Only then the constants can be compared.

📖 **Not clear yet? Read:** [Lesson 8: Distance and mirror](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Second: $2x-y+2z+\frac52=0$.

**✅ Answer.** $\frac16$

**🔍 Does it make sense?** $\dfrac{3-2.5}3=\dfrac16$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two hidden lines

![M1 Two hidden lines](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

The dc of two lines satisfy $l+m+n=0$ and $l^2+m^2-n^2=0$. Angle between them?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- two equations for dc → two directions

**2. Which idea, and why?** The quadratic one splits into two cases.

**3. My strategy.** Replace $n$, two cases, angle.

📖 **Not clear yet? Read:** [Lesson 1: A direction in space](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Put $n=-(l+m)$ into the second.

**Step 1.** $n=-(l+m)$: $l^2+m^2-(l+m)^2=-2lm=0$.

**Step 2.** $l=0$: $n=-m$: $(0,1,-1)$. $m=0$: $(1,0,-1)$.

**Step 3.** $\cos\theta=\dfrac{1}{\sqrt2\cdot\sqrt2}=\dfrac12$: $60^\circ$.

**✅ Answer.** $60^\circ$

**🔍 Does it make sense?** $0+1-1=0$; $0+1-1=0$. ✓

**🩺 Where students slip.** Taking only one of the two cases.

</details>

---

<a id="m2"></a>
### M2 · Points at a distance

![M2 Points at a distance](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Which points of $\frac{x+2}3=\frac{y+1}2=\frac{z-3}2$ have the distance $5$ from $(1,3,3)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- points with a distance → general point

**2. Which idea, and why?** The square gives a quadratic for $\lambda$.

**3. My strategy.** Point with $\lambda$, distance, two values.

📖 **Not clear yet? Read:** [Lesson 2: A line is a walk](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** General point.

**Step 1.** $(3\lambda-3)^2+(2\lambda-4)^2+(2\lambda)^2=25$: $17\lambda^2-34\lambda=0$.

**✅ Answer.** $(-2,-1,3)$ and $(4,3,7)$

**🔍 Does it make sense?** $\lambda=2$: $(4,3,7)$: $9+0+16=25$. ✓

**🩺 Where students slip.** Only one point.

</details>

---

<a id="m3"></a>
### M3 · Mirror in a line

![M3 Mirror in a line](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Image of $(1,6,3)$ in $\frac x1=\frac{y-1}2=\frac{z-2}3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "image in a line" → foot first

**2. Which idea, and why?** The foot is the middle.

**3. My strategy.** General point, right angle, $2F-P$.

📖 **Not clear yet? Read:** [Lesson 4: The way to a line](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Foot, then $2F-P$.

**Step 1.** $F=(\lambda,2\lambda+1,3\lambda+2)$: $14\lambda=14$: $F=(1,3,5)$.

**✅ Answer.** $(1,0,7)$

**🔍 Does it make sense?** $(0,-3,2)\cdot(1,2,3)=0$. ✓

**🩺 Where students slip.** Giving the foot.

</details>

---

<a id="m4"></a>
### M4 · Do they meet?

![M4 Do they meet?](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Show that $\frac{x-1}2=\frac{y-2}3=\frac{z-3}4$ and $\frac{x-4}5=\frac{y-1}2=z$ meet. Where?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "show that they meet" → two letters, three equations

**2. Which idea, and why?** Two equations fix them, the third is the test.

**3. My strategy.** Solve two, test the third, point.

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Two letters.

**Step 1.** $2\lambda+1=5\mu+4$, $3\lambda+2=2\mu+1$: $\lambda=\mu=-1$. Third: $-1=-1$.

**✅ Answer.** $(-1,-1,-1)$

**🔍 Does it make sense?** $3-4=-1$ and $4-5=-1$. ✓

**🩺 Where students slip.** The same $\lambda$ for both lines.

</details>

---

<a id="m5"></a>
### M5 · Make them meet

![M5 Make them meet](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$\frac{x-1}2=\frac{y+1}3=\frac{z-1}4$ and $\frac{x-3}1=\frac{y-k}2=\frac z1$ meet. $k$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "meet", one unknown → box product zero

**2. Which idea, and why?** Then both lie in one plane and are not parallel.

**3. My strategy.** Connect two points, determinant, $k$.

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Box product $=0$.

**Step 1.** $\begin{vmatrix}2&k+1&-1\\2&3&4\\1&2&1\end{vmatrix}=0$: $2k-9=0$.

**✅ Answer.** $\frac92$

**🔍 Does it make sense?** $2(3-8)-\dfrac{11}2(2-4)-1(4-3)=0$. ✓

**🩺 Where students slip.** $\vec d_1\cdot\vec d_2=0$.

</details>

---

<a id="m6"></a>
### M6 · Three points

![M6 Three points](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Plane through $(1,1,0)$, $(1,2,1)$, $(-2,2,-1)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- three points → two arrows, cross

**2. Which idea, and why?** The normal is at right angles to both.

**3. My strategy.** Cross product, one point, test another.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Normal = cross product.

**Step 1.** $(0,1,1)\times(-3,1,-1)=(-2,-3,3)$.

**✅ Answer.** $2x+3y-3z=5$

**🔍 Does it make sense?** $(1,2,1)$: $2+6-3=5$; $(-2,2,-1)$: $-4+6+3=5$. ✓

**🩺 Where students slip.** Not testing with the third point.

</details>

---

<a id="m7"></a>
### M7 · Through the plane

![M7 Through the plane](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Where does the line through $(3,-4,-5)$ and $(2,-3,1)$ cross $2x+y+z=7$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "where does it cross" → general point into the plane

**2. Which idea, and why?** One equation for $\lambda$.

**3. My strategy.** Direction, point with $\lambda$, put in.

📖 **Not clear yet? Read:** [Lesson 9: Through the plane](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** General point into the plane.

**Step 1.** $(3-\lambda,-4+\lambda,-5+6\lambda)$: $5\lambda-3=7$.

**✅ Answer.** $(1,-2,7)$

**🔍 Does it make sense?** $2-2+7=7$. ✓

**🩺 Where students slip.** $\lambda$ as the answer.

</details>

---

<a id="m8"></a>
### M8 · Then the distance

![M8 Then the distance](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Distance of $(-1,-5,-10)$ from the point where $\vec r=(2,-1,2)+\lambda(3,4,2)$ meets $x-y+z=5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- distance from the **crossing point** → first find it

**2. Which idea, and why?** Two tasks after each other.

**3. My strategy.** $\lambda$, point, distance.

📖 **Not clear yet? Read:** [Lesson 9: Through the plane](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** First the point.

**Step 1.** $5+\lambda=5$: $(2,-1,2)$: difference $(3,4,12)$.

**✅ Answer.** $13$

**🔍 Does it make sense?** $2+1+2=5$; $9+16+144=169$. ✓

**🩺 Where students slip.** Distance of the point from the plane.

</details>

---

<a id="m9"></a>
### M9 · Mirror in a plane

![M9 Mirror in a plane](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Image of $(1,3,4)$ in $2x-y+z+3=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "image in a plane" → walk along the normal, twice

**2. Which idea, and why?** The plane lies in the middle.

**3. My strategy.** Value, step, double it.

📖 **Not clear yet? Read:** [Lesson 8: Distance and mirror](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $-2\frac{\ldots}{a^2+b^2+c^2}$.

**Step 1.** Put in: $2\cdot1-3+4+3=6$; $n^2=4+1+1=6$.

**Step 2.** Foot: $P-\dfrac66(2,-1,1)=(-1,4,3)$.

**Step 3.** Image: the same step once more: $(-3,5,2)$.

**✅ Answer.** $(-3,5,2)$

**🔍 Does it make sense?** $-2-4+3+3=0$: the foot lies in it. ✓

**🩺 Where students slip.** Half the way: that is the foot $(-1,4,3)$.

</details>

---

<a id="m10"></a>
### M10 · Line in a plane

![M10 Line in a plane](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

$\frac{x-3}2=\frac{y+2}{-1}=\frac{z+4}3$ lies in $lx+my-z=9$. $l^2+m^2$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "lies in" → point and direction

**2. Which idea, and why?** One condition alone allows other lines.

**3. My strategy.** Two equations, solve.

📖 **Not clear yet? Read:** [Lesson 9: Through the plane](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** Point in it and $\vec d\cdot\vec n=0$.

**Step 1.** Point $(3,-2,-4)$ in the plane: $3l-2m+4=9$.

**Step 2.** Direction: $2l-m-3=0$.

**Step 3.** $m=2l-3$: $3l-4l+6=5$: $l=1$, $m=-1$.

**Step 4.** $l^2+m^2=2$.

**✅ Answer.** $2$

**🔍 Does it make sense?** $3+2+4=9$. ✓

**🩺 Where students slip.** Using only one of the conditions.

</details>

---

<a id="m11"></a>
### M11 · Right angles to two planes

![M11 Right angles to two planes](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Plane through $(-1,3,2)$ at right angles to $x+2y+3z=5$ and $3x+3y+z=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- right angles to two planes → normal from the cross product

**2. Which idea, and why?** Our normal is at right angles to both normals.

**3. My strategy.** Cross, point, tidy up.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Normal $\vec n_1\times\vec n_2$.

**Step 1.** $(1,2,3)\times(3,3,1)=(-7,8,-3)$.

**✅ Answer.** $7x-8y+3z+25=0$

**🔍 Does it make sense?** $-7-24+6+25=0$. ✓

**🩺 Where students slip.** $\vec n_1+\vec n_2$.

</details>

---

<a id="m12"></a>
### M12 · In one plane

![M12 In one plane](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

For which $k$ do $\frac{x-2}1=\frac{y-3}1=\frac{z-4}{-k}$ and $\frac{x-1}k=\frac{y-4}2=\frac{z-5}1$ lie in one plane?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "in one plane" → box product zero

**2. Which idea, and why?** Meeting or parallel: both are allowed.

**3. My strategy.** Connecting arrow, determinant, zeros.

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Box product $=0$.

**Step 1.** $\begin{vmatrix}1&-1&-1\\1&1&-k\\k&2&1\end{vmatrix}=k^2+3k$.

**✅ Answer.** $0$ or $-3$

**🔍 Does it make sense?** $0+0=0$; $9-9=0$. ✓

**🩺 Where students slip.** Only $0$.

</details>

---

<a id="m13"></a>
### M13 · Slanted distance

![M13 Slanted distance](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Distance of $(1,-2,3)$ from $x-y+z=5$, measured parallel to $\frac x2=\frac y3=\frac z{-6}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "measured parallel to" → walk in this direction

**2. Which idea, and why?** Not the shortest way.

**3. My strategy.** Point with $\lambda$, into the plane, length.

📖 **Not clear yet? Read:** [Lesson 9: Through the plane](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Walk along the direction.

**Step 1.** $(1+2\lambda,-2+3\lambda,3-6\lambda)$: $6-7\lambda=5$, $\lambda=\frac17$.

**Step 2.** Length $\frac17\cdot7$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $4+9+36=49$. ✓

**🩺 Where students slip.** $\frac1{\sqrt3}$: the perpendicular.

</details>

---

<a id="m14"></a>
### M14 · Centroid given

![M14 Centroid given](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A plane cuts the axes at $A,B,C$. The centroid of $ABC$ is $(1,2,3)$. Plane?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- centroid → a third of the sum

**2. Which idea, and why?** Each corner lies on one axis.

**3. My strategy.** Cuts, intercept form.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $A(3,0,0)$ and so on.

**Step 1.** Cuts: $(a,0,0)$, $(0,b,0)$, $(0,0,c)$; centroid $\left(\dfrac a3,\dfrac b3,\dfrac c3\right)$.

**Step 2.** $=(1,2,3)$: $a=3$, $b=6$, $c=9$.

**Step 3.** $\dfrac x3+\dfrac y6+\dfrac z9=1$: times $18$: $6x+3y+2z=18$.

**✅ Answer.** $6x+3y+2z=18$

**🔍 Does it make sense?** $(1,2,3)$: $6+6+6=18$: the centroid lies in it. ✓

**🩺 Where students slip.** $x+\frac y2+\frac z3=1$.

</details>

---

<a id="m15"></a>
### M15 · Halving plane

![M15 Halving plane](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Plane of all points with equal distance from $(1,2,3)$ and $(3,4,-1)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- equal distance from two points → middle plane

**2. Which idea, and why?** It stands at right angles on the segment.

**3. My strategy.** Midpoint, difference as normal.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Through the midpoint, normal along the segment.

**Step 1.** Midpoint $(2,3,1)$, normal $(1,1,-2)$.

**✅ Answer.** $x+y-2z=3$

**🔍 Does it make sense?** $(2,2,-4)\parallel(1,1,-2)$; $2+3-2=3$. ✓

**🩺 Where students slip.** The plane through the origin.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Line from two planes

![A1 Line from two planes](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

Write the line $x+y+z=6$, $2x-y+z=3$ in symmetric form.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Two walls meet in an edge.

**2. What do the words tell me?**

- two planes → their common line

**3. What do I want, and what is my plan?**

- I want: Symmetric form.
- **My strategy:** Cross of the normals, one easy point.

**4. Which idea, and why?** The edge lies in **both** planes, so across both normals.

📖 **Not clear yet? Read:** [Lesson 10: Two planes, one line, many planes](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $\vec n_1\times\vec n_2$ and one point.

**Step 1.** Direction: $(1,1,1)\times(2,-1,1)=(2,1,-3)$.

**Step 2.** Point: $z=0$: $x+y=6$, $2x-y=3$: $x=3$, $y=3$.

**Step 3.** $\dfrac{x-3}2=\dfrac{y-3}1=\dfrac z{-3}$.

**✅ Answer.** $\frac{x-3}2=\frac{y-3}1=\frac z{-3}$

**🔍 Does it make sense?** $2+1-3=0$; $4-1-3=0$. ✓

**🩺 Where students slip.** Direction $\vec n_1-\vec n_2$.

</details>

---

<a id="a2"></a>
### A2 · Family

![A2 Family](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

Plane through the line of $x+y+z=1$ and $2x+3y+4z=5$, at right angles to $x-y+z=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Planes turn about one edge like pages.

**2. What do the words tell me?**

- "through the line of" → one family

**3. What do I want, and what is my plan?**

- I want: The plane.
- **My strategy:** Family, its normal, right angle gives $\lambda$.

**4. Which idea, and why?** The edge itself is **not needed**.

📖 **Not clear yet? Read:** [Lesson 10: Two planes, one line, many planes](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** $P_1+\lambda P_2=0$.

**Step 1.** Normal $(1+2\lambda,1+3\lambda,1+4\lambda)$; dot: $1+3\lambda=0$.

**✅ Answer.** $x-z+2=0$

**🔍 Does it make sense?** $\lambda=-\dfrac13$: normal $\left(\dfrac13,0,-\dfrac13\right)$. ✓

**🩺 Where students slip.** Looking for the line first: long.

</details>

---

<a id="a3"></a>
### A3 · Feet of the common perpendicular

![A3 Feet of the common perpendicular](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

$\frac{x-3}3=\frac{y-8}{-1}=\frac{z-3}1$ and $\frac{x+3}{-3}=\frac{y+7}2=\frac{z-6}4$. Find the feet and the shortest distance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** The shortest bridge between two skew lines.

**2. What do the words tell me?**

- "feet" → two general points

**3. What do I want, and what is my plan?**

- I want: Points and length.
- **My strategy:** $\overrightarrow{PQ}$, two right angles, solve.

**4. Which idea, and why?** The shortest way is across **both** lines.

📖 **Not clear yet? Read:** [Lesson 11: The feet and the halves](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** $\overrightarrow{PQ}\cdot\vec d_1=0=\overrightarrow{PQ}\cdot\vec d_2$.

**Step 1.** $P=(3+3\lambda,8-\lambda,3+\lambda)$, $Q=(-3-3\mu,-7+2\mu,6+4\mu)$.

**Step 2.** $\overrightarrow{PQ}=(-6-3\mu-3\lambda,\ -15+2\mu+\lambda,\ 3+4\mu-\lambda)$.

**Step 3.** $\cdot\thinspace (3,-1,1)=0$: $-7\mu-11\lambda=0$. $\cdot\thinspace (-3,2,4)=0$: $29\mu+7\lambda=0$.

**Step 4.** Only $\lambda=\mu=0$: $P(3,8,3)$, $Q(-3,-7,6)$.

**Step 5.** $\lvert(-6,-15,3)\rvert=\sqrt{270}=3\sqrt{30}$.

**✅ Answer.** $(3,8,3)$, $(-3,-7,6)$; $3\sqrt{30}$

**🔍 Does it make sense?** $-18+15+3=0$; $18-30+12=0$. ✓

**🩺 Where students slip.** Stopping at the formula: it gives no feet.

</details>

---

<a id="a4"></a>
### A4 · Mirrored line

![A4 Mirrored line](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

Mirror $\frac{x-1}3=\frac{y-3}1=\frac{z-4}{-5}$ in $2x-y+z+3=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A line in front of a mirror.

**2. What do the words tell me?**

- line and plane → parallel or not?

**3. What do I want, and what is my plan?**

- I want: Image line.
- **My strategy:** Dot first; then mirror one point.

**4. Which idea, and why?** Parallel lines keep their **direction**.

📖 **Not clear yet? Read:** [Lesson 13: Mirrors and shadows of lines](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** First $\vec d\cdot\vec n$.

**Step 1.** $6-1-5=0$: parallel: the direction stays.

**Step 2.** Image of $(1,3,4)$: $(-3,5,2)$.

**✅ Answer.** $\frac{x+3}3=\frac{y-5}1=\frac{z-2}{-5}$

**🔍 Does it make sense?** $(-3,5,2)$ is the image of M9. ✓

**🩺 Where students slip.** Looking for a meeting point.

</details>

---

<a id="a5"></a>
### A5 · Acute or obtuse

![A5 Acute or obtuse](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

Planes $2x-y+2z+3=0$ and $3x-2y+6z+8=0$. Which plane halves the **acute** angle?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Two planes, two halving planes.

**2. What do the words tell me?**

- "acute" → the sign rule

**3. What do I want, and what is my plan?**

- I want: The right one.
- **My strategy:** Constants positive, dot of the normals, choose the sign.

**4. Which idea, and why?** The origin shows **which angle** belongs to $+$.

📖 **Not clear yet? Read:** [Lesson 11: The feet and the halves](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Both constants positive; sign of $\vec n_1\cdot\vec n_2$.

**Step 1.** $6+2+12\gt0$: origin in the obtuse angle, so $-$.

**Step 2.** $7(2x-y+2z+3)=-3(3x-2y+6z+8)$.

**✅ Answer.** $23x-13y+32z+45=0$

**🔍 Does it make sense?** $14+9=23$, $-7-6=-13$, $14+18=32$. ✓

**🩺 Where students slip.** $5x-y-4z-3=0$: the obtuse one.

</details>

---

<a id="a6"></a>
### A6 · Smallest volume

![A6 Smallest volume](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

A plane through $(1,2,3)$ cuts the positive axes. Smallest volume of the tetrahedron with the origin?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A plane turns about a point and cuts off a corner.

**2. What do the words tell me?**

- sum fixed, product asked → means

**3. What do I want, and what is my plan?**

- I want: Smallest volume.
- **My strategy:** Condition, means, volume.

**4. Which idea, and why?** The product is smallest when the three parts are **equal**.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $\frac1a+\frac2b+\frac3c=1$: AM and GM.

**Step 1.** Intercepts $a,b,c$: $\dfrac1a+\dfrac2b+\dfrac3c=1$.

**Step 2.** AM $\ge$ GM: $\dfrac13\ge\sqrt[3]{\dfrac6{abc}}$: $abc\ge27\cdot6=162$.

**Step 3.** $V=\dfrac{abc}6\ge27$; equal for $a=3$, $b=6$, $c=9$.

**✅ Answer.** $27$

**🔍 Does it make sense?** $\dfrac13+\dfrac26+\dfrac39=1$. ✓

**🩺 Where students slip.** $V=\frac{abc}3$.

</details>

---

<a id="a7"></a>
### A7 · JEE classic

![A7 JEE classic](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

The plane $Ax-2y+z=d$ has the distance $\sqrt6$ from the plane with the lines $\frac{x-1}2=\frac{y-2}3=\frac{z-3}4$ and $\frac{x-2}3=\frac{y-3}4=\frac{z-4}5$. $\lvert d\rvert$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Two lines hide a plane.

**2. What do the words tell me?**

- distance between planes → they are parallel

**3. What do I want, and what is my plan?**

- I want: $\lvert d\rvert$.
- **My strategy:** Normal by cross product, compare, distance.

**4. Which idea, and why?** $A$ must make the normals **equal**.

📖 **Not clear yet? Read:** [Lesson 10: Two planes, one line, many planes](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Find the plane of the lines.

**Step 1.** $(2,3,4)\times(3,4,5)=(-1,2,-1)$: $x-2y+z=0$, $A=1$.

**✅ Answer.** $6$

**🔍 Does it make sense?** $(1,2,3)$: $1-4+3=0$; $\dfrac{\lvert d\rvert}{\sqrt6}=\sqrt6$. ✓

**🩺 Where students slip.** $\sqrt6$.

</details>

---

<a id="a8"></a>
### A8 · Four diagonals

![A8 Four diagonals](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

A line makes the angles $\alpha,\beta,\gamma,\delta$ with the four space diagonals of a cube. $\cos^2\alpha+\cos^2\beta+\cos^2\gamma+\cos^2\delta$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** One line looks at four diagonals.

**2. What do the words tell me?**

- cube → simple directions

**3. What do I want, and what is my plan?**

- I want: Sum of squares.
- **My strategy:** Four cosines, square, add.

**4. Which idea, and why?** All mixed terms **cancel**.

📖 **Not clear yet? Read:** [Lesson 1: A direction in space](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Diagonals $(\pm1,\pm1,1)$ and $(1,1,1)$.

**Step 1.** $\frac13\sum(\pm l\pm m\pm n)^2=\frac43(l^2+m^2+n^2)$.

**✅ Answer.** $\frac43$

**🔍 Does it make sense?** Each square appears four times: $\dfrac43$. ✓

**🩺 Where students slip.** $1$.

</details>

---

<a id="a9"></a>
### A9 · In space

![A9 In space](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* (A) Two lines at right angles to a third are parallel. (B) Two planes at right angles to a line are parallel. (C) Two lines at right angles to a plane are parallel. (D) Two planes at right angles to a third are parallel.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Sentences from flat geometry are tested in space.

**2. What do the words tell me?**

- "parallel", "right angles" → look at a room

**3. What do I want, and what is my plan?**

- I want: True ones.
- **My strategy:** Counterexample or normals.

**4. Which idea, and why?** In space there is **one more** direction.

📖 **Not clear yet? Read:** [Lesson 3: Angles between lines](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Look at the corner of a room.

**Step 1.** (A) Two edges at right angles to the third edge of a corner are not parallel: false.

**Step 2.** (B) Both normals lie along the line: parallel: true.

**Step 3.** (C) Both lines lie along the normal: parallel: true.

**Step 4.** (D) Two walls stand on the floor, but are not parallel: false.

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** Walls and floor show (A) and (D). ✓

**🩺 Where students slip.** (A): true only in a plane.

</details>

---

<a id="a10"></a>
### A10 · Three planes

![A10 Three planes](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

$x+y+z=6$, $x+2y+3z=10$, $x+2y+\lambda z=\mu$. When one point, no point, infinitely many?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Three planes: corner, tent or book.

**2. What do the words tell me?**

- two letters → three cases

**3. What do I want, and what is my plan?**

- I want: Cases.
- **My strategy:** Subtract, one equation, decide.

**4. Which idea, and why?** For $\lambda=3$ two planes are **parallel or equal**.

📖 **Not clear yet? Read:** [Lesson 12: Three planes](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Third minus second.

**Step 1.** Third minus second: $(\lambda-3)z=\mu-10$.

**Step 2.** $\lambda\ne3$: one $z$, one point.

**Step 3.** $\lambda=3$: $0=\mu-10$: $\mu\ne10$: none; $\mu=10$: a whole line.

**✅ Answer.** $\lambda\ne3$; $\lambda=3$, $\mu\ne10$; $\lambda=3$, $\mu=10$

**🔍 Does it make sense?** $\lambda=3$, $\mu=10$: second = third. ✓

**🩺 Where students slip.** $\Delta=0$ always means no solution.

</details>

---

<a id="a11"></a>
### A11 · Diagonal and edge

![A11 Diagonal and edge](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

Cube with side $a$. Shortest distance between a space diagonal and an edge that does not meet it?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Put the cube into a corner of the axes. Which edge misses the diagonal?

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Two lines with points and directions, formula.

> **Key idea.** Diagonal from $O$ along $(1,1,1)$; edge through $(a,0,0)$ along $(0,1,0)$.

**Step 1.** $\vec d_1\times\vec d_2=(-1,0,1)$; $\frac{a}{\sqrt2}$.

**✅ Answer.** $\frac a{\sqrt2}$

**🔍 Does it make sense?** $(a,0,0)\cdot(-1,0,1)=-a$; length $\sqrt2$. ✓

**🩺 Where students slip.** $\frac{a\sqrt3}2$.

</details>

---

<a id="a12"></a>
### A12 · Farthest plane

![A12 Farthest plane](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

Which plane through $(1,2,2)$ is farthest from the origin?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

How far can a plane through $P$ be from $O$ at most?

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Compare the distance with $OP$; when are they equal?

> **Key idea.** The distance is never larger than $OP$.

**Step 1.** Equal when $\vec n=\overrightarrow{OP}$.

**✅ Answer.** $x+2y+2z=9$ (distance $3$)

**🔍 Does it make sense?** $1+4+4=9$; $\dfrac93=3=OP$. ✓

**🩺 Where students slip.** $x+y+z=5$.

</details>

---

<a id="a13"></a>
### A13 · Shadow

![A13 Shadow](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

Direction of the shadow of a line with $\vec d=(1,1,1)$ on the plane $x-2y+2z=0$ (light at right angles)?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Take away from $\vec d$ the part along the normal.

📖 **Not clear yet? Read:** [Lesson 13: Mirrors and shadows of lines](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Part along $\vec n$, subtract, scale.

> **Key idea.** $\vec d-\frac{\vec d\cdot\vec n}{n^2}\vec n$.

**Step 1.** $\vec d\cdot\vec n=1-2+2=1$, $n^2=9$.

**Step 2.** $\vec d-\dfrac19(1,-2,2)=\dfrac19(8,11,7)$.

**Step 3.** Direction $(8,11,7)$.

**✅ Answer.** $(8,11,7)$

**🔍 Does it make sense?** $8-22+14=0$: in the plane. ✓

**🩺 Where students slip.** $\vec d\times\vec n$: at right angles to the shadow.

</details>

---

<a id="a14"></a>
### A14 · Cut triangle

![A14 Cut triangle](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Area of the triangle that the axes cut out of the plane $6x+3y+2z=18$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

The shadows of the triangle on the three coordinate planes are right triangles.

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Three shadows, squares, root.

> **Key idea.** Corners $(3,0,0)$, $(0,6,0)$, $(0,0,9)$.

**Step 1.** $\frac12\sqrt{(6\cdot9)^2+(3\cdot9)^2+(3\cdot6)^2}=\frac{63}2$.

**✅ Answer.** $31.5$

**🔍 Does it make sense?** $\dfrac12\sqrt{2916+729+324}=\dfrac{63}2$. ✓

**🩺 Where students slip.** $\frac12\cdot3\cdot6$.

</details>

---

<a id="a15"></a>
### A15 · Through the origin

![A15 Through the origin](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

A line through the origin meets $\frac{x-2}1=\frac{y-1}{-2}=\frac{z+1}1$ in $P$ and $\frac{x-\frac83}2=\frac{y+3}{-1}=\frac{z-1}1$ in $Q$. $PQ^2$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

$P$ and $Q$ lie on one line through the origin. What does this say about their coordinates?

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Ratios equal, two equations, distance.

> **Key idea.** $P(\lambda)$ and $Q(\mu)$ proportional.

**Step 1.** $P=(2+\lambda,1-2\lambda,-1+\lambda)$, $Q=\left(\dfrac83+2\mu,-3-\mu,1+\mu\right)$.

**Step 2.** Plane through $O$ and the first line: normal $(2,1,-1)\times(1,-2,1)=(-1,-3,-5)$: $x+3y+5z=0$.

**Step 3.** $Q$ lies in it: $\dfrac83+2\mu-9-3\mu+5+5\mu=0$: $4\mu=\dfrac43$, $\mu=\dfrac13$: $Q\left(\dfrac{10}3,-\dfrac{10}3,\dfrac43\right)$.

**Step 4.** $P$ has $y=-x$ like $Q$: $1-2\lambda=-2-\lambda$: $\lambda=3$.

**Step 5.** $P(5,-5,2)$, $Q\left(\dfrac{10}3,-\dfrac{10}3,\dfrac43\right)$.

**Step 6.** $\overrightarrow{PQ}=\left(-\dfrac53,\dfrac53,-\dfrac23\right)$: $\dfrac{25+25+4}9=6$.

**✅ Answer.** $6$

**🔍 Does it make sense?** $Q=\dfrac23P$. ✓

**🩺 Where students slip.** The shortest distance of the two lines.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
