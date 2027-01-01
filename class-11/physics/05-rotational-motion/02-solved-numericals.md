# Rotational Motion — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $g = 10\ \mathrm{m/s^2}$. Strings are light and do not slip. Bodies are uniform unless stated.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Two masses on a line · [B2](#b2) Three masses on a triangle · [B3](#b3) Velocity of the centre of mass · [B4](#b4) Stopping a wheel · [B5](#b5) Point on the rim · [B6](#b6) Pushing a door · [B7](#b7) Torque as a cross product · [B8](#b8) Four masses on a square · [B9](#b9) Parallel axis for a rod · [B10](#b10) Two tangents to a disc · [B11](#b11) Torque on a flywheel · [B12](#b12) Power of a motor · [B13](#b13) Skater · [B14](#b14) Moving in a straight line · [B15](#b15) Rolling sphere

**🟡 Medium** — [M1](#m1) Disc with a hole · [M2](#m2) Walking on a boat · [M3](#m3) Shell bursts at the top · [M4](#m4) Block on a heavy pulley · [M5](#m5) Atwood machine, real pulley · [M6](#m6) Rolling down a slope · [M7](#m7) A rod swings down · [M8](#m8) The race down the slope · [M9](#m9) Ring dropped on a disc · [M10](#m10) Walking to the centre · [M11](#m11) Unwinding cylinder · [M12](#m12) From sliding to rolling · [M13](#m13) Ladder on a smooth wall · [M14](#m14) Rolling up a slope · [M15](#m15) Beam on two supports

**🔴 Advanced** — [A1](#a1) Hinged rod: force at the hinge · [A2](#a2) Particle sticks to a free rod · [A3](#a3) Pulling a spool · [A4](#a4) Ball with backspin · [A5](#a5) Clay on a hanging rod · [A6](#a6) The sweet spot · [A7](#a7) Sphere on a loop · [A8](#a8) Cylinder pulled by a falling block · [A9](#a9) Slide or topple? · [A10](#a10) Points on a rolling disc · [A11](#a11) What is conserved? · [A12](#a12) Matching: the race · [A13](#a13) Moment of inertia with a hole · [A14](#a14) Ladder that loses the wall · [A15](#a15) Two discs rub at their rims

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Two masses on a line

![B1 Two masses on a line](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Masses of $2$ kg and $3$ kg are $5$ m apart. How far is their centre of mass from the $2$ kg mass?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "how far from the $2$ kg mass" → put the origin there
- two different masses → the point lies nearer to the heavier one

**2. Which idea, and why?** **Centre of mass** = weighted mean of the positions.

📖 **Not clear yet? Read:** [Lesson 1: One special point](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $2$ kg at $x=0$, $3$ kg at $x=5$ m.

**Step 2.** $x_{cm}=\dfrac{2(0)+3(5)}{2+3}=\dfrac{15}5=3$ m.

**✅ Answer.** $3$ m (closer to the heavier mass)

**🔍 Does it make sense?** Distances $3$ m and $2$ m: $2(3)=3(2)$. ✓

**🩺 Where students slip.** Giving $2$ m, the distance from the other mass.

</details>

---

<a id="b2"></a>
### B2 · Three masses on a triangle

![B2 Three masses on a triangle](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Masses $1$, $2$ and $3$ kg are at the corners $(0,0)$, $(1,0)$ and $\left(\tfrac12,\tfrac{\sqrt3}{2}\right)$ of a triangle (metres). Find the centre of mass.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- corners given as coordinates → calculate $x$ and $y$ separately

**2. Which idea, and why?** **Centre of mass** in two dimensions: the same weighted mean, twice.

📖 **Not clear yet? Read:** [Lesson 1: One special point](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $x=\dfrac{1(0)+2(1)+3(0.5)}6=\dfrac{3.5}6=0.583$ m.

**Step 2.** $y=\dfrac{1(0)+2(0)+3(0.866)}6=\dfrac{2.60}6=0.433$ m.

**✅ Answer.** $(0.583,\ 0.433)$ m

**🔍 Does it make sense?** The point is inside the triangle and near the $3$ kg corner. ✓

</details>

---

<a id="b3"></a>
### B3 · Velocity of the centre of mass

![B3 Velocity of the centre of mass](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

A $2$ kg body moves east at $8$ m/s and a $3$ kg body moves north at $3$ m/s. Find the velocity of their centre of mass.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "east" and "north" → perpendicular: use components
- "velocity of the centre of mass" → total momentum ÷ total mass

**2. Which idea, and why?** $\vec v_{cm}=\dfrac{m_1\vec v_1+m_2\vec v_2}{m_1+m_2}$. Momenta are vectors.

📖 **Not clear yet? Read:** [Lesson 2: Only outside forces can move it](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\vec v_{cm}=\dfrac{2(8)\hat i+3(3)\hat j}5=3.2\hat i+1.8\hat j$ m/s.

**Step 2.** Size $\sqrt{3.2^2+1.8^2}=3.67$ m/s.

**Step 3.** Direction: $\tan\phi=\dfrac{1.8}{3.2}$, $\phi=29.4°$ north of east.

**✅ Answer.** $3.67$ m/s, $29.4°$ north of east

**🔍 Does it make sense?** Its size lies between $0$ and the larger speed. ✓

</details>

---

<a id="b4"></a>
### B4 · Stopping a wheel

![B4 Stopping a wheel](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

A wheel turning at $300$ rpm is stopped uniformly in $10$ s. Find its angular acceleration and the number of turns it makes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "$300$ rpm" → first change to rad/s
- "uniformly" → constant $\alpha$: the three equations
- "number of turns" → $\theta\div2\pi$

**2. Which idea, and why?** **Angular motion** has the same equations as motion on a line, with $\theta,\omega,\alpha$.

📖 **Not clear yet? Read:** [Lesson 3: Same angle, different speeds](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\omega_0=300\cdot\dfrac{2\pi}{60}=10\pi$ rad/s.

**Step 2.** $\alpha=\dfrac{0-10\pi}{10}=-\pi\ \mathrm{rad/s^2}$.

**Step 3.** $\theta=\dfrac{10\pi+0}2(10)=50\pi$ rad $=25$ turns.

**✅ Answer.** $-\pi\ \mathrm{rad/s^2}$; $25$ turns

**🔍 Does it make sense?** $300$ rpm are $5$ turns per second. On average $2.5$ for $10$ s: $25$. ✓

</details>

---

<a id="b5"></a>
### B5 · Point on the rim

![B5 Point on the rim](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

A disc of radius $0.5$ m has $\omega=2$ rad/s and $\alpha=4\ \mathrm{rad/s^2}$ at some instant. Find the acceleration of a point on its rim.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- $\omega$ **and** $\alpha$ are given → two parts of the acceleration
- "on its rim" → $r=R$

**2. Which idea, and why?** **Two perpendicular parts:** $a_t=R\alpha$ along the rim, $a_c=\omega^2R$ to the centre.

📖 **Not clear yet? Read:** [Lesson 3: Same angle, different speeds](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $a_t=0.5(4)=2\ \mathrm{m/s^2}$.

**Step 2.** $a_c=(2)^2(0.5)=2\ \mathrm{m/s^2}$.

**Step 3.** $a=\sqrt{2^2+2^2}=2.83\ \mathrm{m/s^2}$, at $45°$ because both are equal.

**✅ Answer.** $2.83\ \mathrm{m/s^2}$, at $45°$ to the radius

**🔍 Does it make sense?** Larger than each part, smaller than their sum. ✓

**🩺 Where students slip.** Adding $2+2=4$.

</details>

---

<a id="b6"></a>
### B6 · Pushing a door

![B6 Pushing a door](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

A door is $0.8$ m wide. You push at its edge with $20$ N, at $30°$ to the plane of the door. Find the torque about the hinges.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "at its edge" → $r$ = full width
- "$30°$ to the plane of the door" → angle between $\vec r$ and $\vec F$

**2. Which idea, and why?** **Torque** $=rF\sin\theta$. Only the part of the force perpendicular to the door turns it.

📖 **Not clear yet? Read:** [Lesson 4: What makes a body turn?](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Perpendicular part: $20\sin30°=10$ N.

**Step 2.** $\tau=0.8(10)=8$ N m.

**✅ Answer.** $8$ N m

**🔍 Does it make sense?** A push along the door ($0°$) would turn nothing. ✓

**🩺 Where students slip.** Using $\cos30°$.

</details>

---

<a id="b7"></a>
### B7 · Torque as a cross product

![B7 Torque as a cross product](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

A force $\vec F=(4\hat i-\hat j)$ N acts at $\vec r=(2\hat i+3\hat j)$ m. Find its torque about the origin.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- $\vec F$ and $\vec r$ in components → cross product
- both in the $xy$-plane → the torque points along $z$

**2. Which idea, and why?** **$\vec\tau=\vec r\times\vec F$.** The order matters: first $\vec r$.

📖 **Not clear yet? Read:** [Lesson 4: What makes a body turn?](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\vec\tau=(xF_y-yF_x)\hat k$.

**Step 2.** $=[2(-1)-3(4)]\hat k=-14\hat k$ N m.

**Step 3.** Minus means clockwise.

**✅ Answer.** $-14\hat k$ N m (clockwise)

**🔍 Does it make sense?** $|\vec r||\vec F|=3.61(4.12)=14.9$. Ours is a little less. ✓

**🩺 Where students slip.** Calculating $\vec F\times\vec r$. That changes the sign.

</details>

---

<a id="b8"></a>
### B8 · Four masses on a square

![B8 Four masses on a square](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Four $1$ kg masses are at the corners of a light square frame of side $2$ m. Find the moment of inertia about (i) the axis through the centre perpendicular to the frame, (ii) a diagonal.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "light frame" → only the four masses count
- two different axes → measure the distance from **each** axis

**2. Which idea, and why?** **$I=\sum mr^2$**, $r$ = perpendicular distance to the axis.

📖 **Not clear yet? Read:** [Lesson 6: What resists turning?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** (i) Half the diagonal: $\tfrac12(2\sqrt2)=\sqrt2$ m. $I=4(1)(\sqrt2)^2=8\ \mathrm{kg\thinspace m^2}$.

**Step 2.** (ii) Two masses lie **on** the diagonal: $r=0$.

**Step 3.** The other two are $\sqrt2$ m away: $I=2(1)(2)=4\ \mathrm{kg\thinspace m^2}$.

**✅ Answer.** $8\ \mathrm{kg\thinspace m^2}$; $4\ \mathrm{kg\thinspace m^2}$

**🔍 Does it make sense?** Flat body, two diagonals: $4+4=8$. ✓

</details>

---

<a id="b9"></a>
### B9 · Parallel axis for a rod

![B9 Parallel axis for a rod](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Find the moment of inertia of a uniform rod ($3$ kg, $1$ m) about an axis through one end, perpendicular to the rod, starting from $\tfrac1{12}ML^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "through one end", start from the centre → shift the axis
- distance centre to end → $d=\tfrac L2=0.5$ m

**2. Which idea, and why?** **Parallel axis theorem:** $I=I_{cm}+Md^2$.

📖 **Not clear yet? Read:** [Lesson 7: Rings, discs, rods: one idea instead of a table](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $I_{cm}=\dfrac{3(1)^2}{12}=0.25\ \mathrm{kg\thinspace m^2}$.

**Step 2.** $I=0.25+3(0.5)^2=0.25+0.75=1\ \mathrm{kg\thinspace m^2}$.

**✅ Answer.** $1\ \mathrm{kg\thinspace m^2}$, the same as $\tfrac13ML^2$

**🔍 Does it make sense?** $\tfrac13ML^2=\tfrac13(3)(1)=1$. ✓

**🩺 Where students slip.** Using $d=L$.

</details>

---

<a id="b10"></a>
### B10 · Two tangents to a disc

![B10 Two tangents to a disc](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

A disc has mass $2$ kg and radius $0.4$ m. Find its moment of inertia about a tangent (i) in its plane, (ii) perpendicular to its plane.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "tangent in its plane" → parallel to a **diameter**
- "tangent perpendicular to its plane" → parallel to the **centre axis**

**2. Which idea, and why?** **Parallel axis theorem.** First find the parallel axis through the centre, then add $MR^2$.

📖 **Not clear yet? Read:** [Lesson 7: Rings, discs, rods: one idea instead of a table](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $MR^2=2(0.16)=0.32$.

**Step 2.** (i) Diameter: $\tfrac14MR^2$. Tangent: $\tfrac14MR^2+MR^2=\tfrac54(0.32)=0.40\ \mathrm{kg\thinspace m^2}$.

**Step 3.** (ii) Centre axis: $\tfrac12MR^2$. Tangent: $\tfrac32(0.32)=0.48\ \mathrm{kg\thinspace m^2}$.

**✅ Answer.** $0.40$ and $0.48\ \mathrm{kg\thinspace m^2}$

**🔍 Does it make sense?** Both are larger than $MR^2=0.32$. They must be. ✓

</details>

---

<a id="b11"></a>
### B11 · Torque on a flywheel

![B11 Torque on a flywheel](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

A torque of $20$ N m acts on a flywheel of $I=4\ \mathrm{kg\thinspace m^2}$, starting from rest. Find its angular velocity and kinetic energy after $6$ s.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- torque and $I$ given → $\alpha=\dfrac\tau I$
- "from rest", "after $6$ s" → $\omega=\alpha t$

**2. Which idea, and why?** **$\tau=I\alpha$** is $F=ma$ for rotation.

📖 **Not clear yet? Read:** [Lesson 8: The law of turning](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\alpha=\dfrac{20}4=5\ \mathrm{rad/s^2}$.

**Step 2.** $\omega=5(6)=30$ rad/s.

**Step 3.** $K=\tfrac12I\omega^2=\tfrac12(4)(900)=1800$ J.

**✅ Answer.** $30$ rad/s; $1800$ J

**🔍 Does it make sense?** Work: $\tau\theta=20\cdot\tfrac12(5)(36)=1800$ J. ✓

</details>

---

<a id="b12"></a>
### B12 · Power of a motor

![B12 Power of a motor](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

A motor delivers a torque of $50$ N m at $120$ rad/s. Find its power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- torque and $\omega$ given, power wanted → $P=\tau\omega$

**2. Which idea, and why?** **$P=\tau\omega$** is $P=Fv$ for rotation.

📖 **Not clear yet? Read:** [Lesson 9: Energy in a turning body](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $P=50(120)=6000$ W $=6$ kW.

**✅ Answer.** $6000$ W $=6$ kW

**🔍 Does it make sense?** Units: N m × $\mathrm{s^{-1}}$ = J/s = W. ✓

**🩺 Where students slip.** Putting in rpm instead of rad/s in other problems.

</details>

---

<a id="b13"></a>
### B13 · Skater

![B13 Skater](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

A skater spins at $2$ rad/s with $I=6\ \mathrm{kg\thinspace m^2}$. She pulls her arms in and $I$ becomes $2\ \mathrm{kg\thinspace m^2}$. Find the new angular velocity and both kinetic energies.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "pulls her arms in" → only inner forces: no outside torque
- $I$ gets smaller → $\omega$ must get larger

**2. Which idea, and why?** **$L=I\omega$ stays the same.** Kinetic energy does not.

📖 **Not clear yet? Read:** [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $6(2)=2\omega$, so $\omega=6$ rad/s.

**Step 2.** Before: $\tfrac12(6)(2)^2=12$ J.

**Step 3.** After: $\tfrac12(2)(6)^2=36$ J.

**✅ Answer.** $6$ rad/s; $12$ J becomes $36$ J (her muscles do the work)

**🔍 Does it make sense?** $K=\dfrac{L^2}{2I}$: $I$ is a third, so $K$ is three times. ✓

**🩺 Where students slip.** Finding $\omega$ from equal kinetic energies.

</details>

---

<a id="b14"></a>
### B14 · Moving in a straight line

![B14 Moving in a straight line](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

A $0.5$ kg particle moves at $4$ m/s along a straight line that passes $2$ m from a point O. Find its angular momentum about O. Does it change?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "straight line" → it still has angular momentum about a point beside the line
- "passes $2$ m from O" → the perpendicular distance

**2. Which idea, and why?** **$L=mv\times$ perpendicular distance.** No circle is needed.

📖 **Not clear yet? Read:** [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $L=0.5(4)(2)=4\ \mathrm{kg\thinspace m^2/s}$.

**Step 2.** $m$, $v$ and the perpendicular distance do not change. So $L$ stays constant.

**✅ Answer.** $4\ \mathrm{kg\thinspace m^2/s}$; it stays constant

**🔍 Does it make sense?** No force acts, so no torque about O. ✓

</details>

---

<a id="b15"></a>
### B15 · Rolling sphere

![B15 Rolling sphere](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

A solid sphere of mass $2$ kg rolls without slipping at $5$ m/s. Find its total kinetic energy and the fraction that is rotational.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "rolls without slipping" → moving **plus** turning, $v=R\omega$
- "solid sphere" → $\dfrac{k^2}{R^2}=\dfrac25$

**2. Which idea, and why?** **Energy of rolling:** $K=\tfrac12Mv^2\left(1+\dfrac{k^2}{R^2}\right)$.

📖 **Not clear yet? Read:** [Lesson 10: Rolling is moving plus turning](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $\tfrac12Mv^2=\tfrac12(2)(25)=25$ J.

**Step 2.** Total: $25(1+0.4)=35$ J.

**Step 3.** Rotational share: $\dfrac{0.4}{1.4}=\dfrac27$.

**✅ Answer.** $35$ J; $\tfrac27$

**🔍 Does it make sense?** Rotation: $\tfrac27(35)=10$ J, and $25+10=35$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Disc with a hole

![M1 Disc with a hole](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

A disc of radius $\tfrac R2$ is cut from a uniform disc of radius $R$, so that the hole touches the edge. Where is the centre of mass of what is left?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "cut from" → full disc **plus** a negative disc
- "uniform" → mass in proportion to area: $\left(\tfrac12\right)^2=\tfrac14$
- "touches the edge" → hole centre at $\tfrac R2$

**2. Which idea, and why?** **Centre of mass with negative mass.** The full disc and the hole are both simple.

**3. My strategy.** Origin in the big centre. Mean of two "masses", $1$ and $-\tfrac14$. Divide by what is left.

📖 **Not clear yet? Read:** [Lesson 1: One special point](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

**Step 1.** Full disc: $1$ at $x=0$. Hole: $-\tfrac14$ at $x=+\tfrac R2$.

**Step 2.** $x=\dfrac{0-\frac14\cdot\frac R2}{1-\frac14}=\dfrac{-R/8}{3/4}=-\dfrac R6$.

**Step 3.** So $\tfrac R6$ from the centre, away from the hole.

**✅ Answer.** $\tfrac R6$ from the centre, on the side away from the hole

**🔍 Does it make sense?** The side without the hole is heavier. ✓

**🩺 Where students slip.** Dividing by the full mass. Divide by the mass that is left.

</details>

---

<a id="m2"></a>
### M2 · Walking on a boat

![M2 Walking on a boat](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

A $60$ kg man walks $4$ m along a $140$ kg boat that floats at rest. How far does the boat move, and how far does he move relative to the shore? (No water resistance)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "floats at rest", no resistance → the centre of mass stays where it is
- "$4$ m along the boat" → measured on the boat, which moves too

**2. Which idea, and why?** **No outside force:** mass × way forward = mass × way backward.

**3. My strategy.** Call the way of the boat $x$. Then the man moves $4-x$ over the ground. One equation.

📖 **Not clear yet? Read:** [Lesson 2: Only outside forces can move it](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

**Step 1.** $60(4-x)=140x$.

**Step 2.** $240=200x$, $x=1.2$ m.

**Step 3.** Man relative to the shore: $4-1.2=2.8$ m.

**✅ Answer.** $1.2$ m; $2.8$ m

**🔍 Does it make sense?** $60(2.8)=168=140(1.2)$. ✓

**🩺 Where students slip.** Writing $60(4)=140x$. The $4$ m is measured on the boat, not from the shore.

</details>

---

<a id="m3"></a>
### M3 · Shell bursts at the top

![M3 Shell bursts at the top](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

A shell would have a range of $80$ m. At its highest point it bursts into two equal parts. One part falls straight down. Where does the other one land?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "bursts" → only inner forces: the centre of mass goes on as before
- "falls straight down" from the top → lands at half the range
- "two equal parts" → the centre of mass is exactly in the middle

**2. Which idea, and why?** **Centre of mass** follows the old path, as long as both parts are in the air.

**3. My strategy.** Both parts start falling from the same height with no vertical speed, so they land together. Use the mean of the landing points.

📖 **Not clear yet? Read:** [Lesson 2: Only outside forces can move it](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

**Step 1.** The centre of mass lands at $80$ m.

**Step 2.** Part 1 lands at $40$ m, below the highest point.

**Step 3.** $\dfrac{40+x}2=80$, so $x=120$ m.

**✅ Answer.** $120$ m from the gun

**🔍 Does it make sense?** After the burst part 2 is twice as fast: $40+2(40)=120$ m. ✓

**🩺 Where students slip.** Forgetting that the centre of mass follows the old path only while no part has hit the ground.

</details>

---

<a id="m4"></a>
### M4 · Block on a heavy pulley

![M4 Block on a heavy pulley](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A $2$ kg block hangs from a string wound on a disc of mass $4$ kg that can turn freely about its axle. Find the acceleration, the tension, and the speed after falling $2$ m.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "disc of mass $4$ kg" → the pulley needs a torque to speed up
- string wound on it → $a=R\alpha$

**2. Which idea, and why?** **Two bodies, two laws:** $F=ma$ for the block, $\tau=I\alpha$ for the disc. The tension joins them.

**3. My strategy.** One equation for each, then $a=R\alpha$. The radius cancels.

📖 **Not clear yet? Read:** [Lesson 8: The law of turning](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

**Step 1.** Block: $20-T=2a$.

**Step 2.** Disc: $TR=\tfrac12(4)R^2\cdot\dfrac aR$, so $T=2a$.

**Step 3.** $20=4a$, $a=5\ \mathrm{m/s^2}$, $T=10$ N.

**Step 4.** $v=\sqrt{2(5)(2)}=4.47$ m/s.

**✅ Answer.** $5\ \mathrm{m/s^2}$; $10$ N; $4.47$ m/s

**🔍 Does it make sense?** $T=10$ N is less than the weight $20$ N, so the block speeds up. ✓

**🩺 Where students slip.** Using $mg$ as the force that turns the disc.

</details>

---

<a id="m5"></a>
### M5 · Atwood machine, real pulley

![M5 Atwood machine, real pulley](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Masses of $3$ kg and $5$ kg hang over a disc pulley of mass $4$ kg. The string does not slip. Find the acceleration and the two tensions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "disc pulley of mass $4$ kg" → the tensions are different
- "does not slip" → $a=R\alpha$

**2. Which idea, and why?** **The difference of the tensions turns the pulley.**

**3. My strategy.** Three equations: two blocks, one pulley. Add them so that both tensions drop out.

📖 **Not clear yet? Read:** [Lesson 8: The law of turning](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

**Step 1.** $3$ kg up: $T_1-30=3a$. $5$ kg down: $50-T_2=5a$.

**Step 2.** Pulley: $(T_2-T_1)R=\tfrac12(4)R^2\dfrac aR$, so $T_2-T_1=2a$.

**Step 3.** Add all: $20=10a$, $a=2\ \mathrm{m/s^2}$.

**Step 4.** $T_1=36$ N, $T_2=40$ N.

**✅ Answer.** $2\ \mathrm{m/s^2}$; $36$ N and $40$ N

**🔍 Does it make sense?** $(40-36)=4=2(2)$. ✓

**🩺 Where students slip.** Taking the same tension on both sides. That needs a light or frictionless pulley.

</details>

---

<a id="m6"></a>
### M6 · Rolling down a slope

![M6 Rolling down a slope](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

A solid cylinder rolls without slipping down a $30°$ slope. Find its acceleration and the least coefficient of friction needed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "rolls without slipping" → $a=R\alpha$, static friction
- "solid cylinder" → $\dfrac{k^2}{R^2}=\tfrac12$
- "least coefficient" → the needed friction equals $\mu N$

**2. Which idea, and why?** **Friction turns the body**, and at the same time it slows the centre.

**3. My strategy.** Acceleration from $\dfrac{g\sin\theta}{1+k^2/R^2}$. Friction from $F=Ma$. Then compare with $\mu N$.

📖 **Not clear yet? Read:** [Lesson 11: The race down the slope](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

**Step 1.** $a=\dfrac{10\sin30°}{1+\frac12}=3.33\ \mathrm{m/s^2}$.

**Step 2.** $Mg\sin\theta-f=Ma=\tfrac23Mg\sin\theta$, so $f=\tfrac13Mg\sin\theta$.

**Step 3.** $\mu\ge\dfrac fN=\tfrac13\tan30°=0.19$.

**✅ Answer.** $3.33\ \mathrm{m/s^2}$; $0.19$

**🔍 Does it make sense?** Without friction it would slide with $5\ \mathrm{m/s^2}$. Rolling is slower. ✓

**🩺 Where students slip.** Writing $f=\mu N$ at once. Static friction is only as large as needed.

</details>

---

<a id="m7"></a>
### M7 · A rod swings down

![M7 A rod swings down](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

A uniform rod $1.2$ m long is hinged at one end. It is held horizontal and released. Find its angular velocity and the speed of its free end when it is vertical.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "released", "when it is vertical" → two positions: energy
- "uniform rod" → the centre of mass falls $\tfrac L2$
- "hinged at one end" → $I=\tfrac13ML^2$

**2. Which idea, and why?** **Energy.** The torque changes on the way, so $\omega=\alpha t$ is not possible.

**3. My strategy.** Lost height energy = rotational energy about the hinge. Then $v=\omega L$.

📖 **Not clear yet? Read:** [Lesson 9: Energy in a turning body](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

**Step 1.** $Mg\dfrac L2=\tfrac12\cdot\tfrac13ML^2\omega^2$, so $\omega=\sqrt{\dfrac{3g}L}$.

**Step 2.** $\omega=\sqrt{\dfrac{30}{1.2}}=5$ rad/s.

**Step 3.** $v=5(1.2)=6$ m/s.

**✅ Answer.** $5$ rad/s; $6$ m/s

**🔍 Does it make sense?** A stone falling $1.2$ m has $4.9$ m/s. The rod end is faster, because the rest of the rod pulls it along. ✓

**🩺 Where students slip.** Using a fall of $L$. Gravity acts at the centre of mass.

</details>

---

<a id="m8"></a>
### M8 · The race down the slope

![M8 The race down the slope](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

A solid sphere and a ring start together from rest and roll down the same slope. Find the ratio of their times. Does the size matter?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "ratio of their times", same slope → only the accelerations matter
- "does the size matter" → look if $M$ and $R$ cancel

**2. Which idea, and why?** **$a=\dfrac{g\sin\theta}{1+k^2/R^2}$** contains only the shape.

**3. My strategy.** Same distance from rest: $t\propto\dfrac1{\sqrt a}$. Form the ratio.

📖 **Not clear yet? Read:** [Lesson 11: The race down the slope](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

**Step 1.** Sphere: $1+\tfrac25=1.4$. Ring: $1+1=2$.

**Step 2.** $\dfrac{t_s}{t_r}=\sqrt{\dfrac{a_r}{a_s}}=\sqrt{\dfrac{1.4}2}=0.84$.

**Step 3.** $M$ and $R$ do not appear.

**✅ Answer.** $0.84:1$; mass and radius do not matter

**🔍 Does it make sense?** The sphere needs less time: it wins. ✓

**🩺 Where students slip.** Thinking that a heavier body wins.

</details>

---

<a id="m9"></a>
### M9 · Ring dropped on a disc

![M9 Ring dropped on a disc](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

A disc ($I=0.2\ \mathrm{kg\thinspace m^2}$) spins at $50$ rad/s. A ring ($I=0.3\ \mathrm{kg\thinspace m^2}$) at rest is dropped gently on it, on the same axis. Find the common angular velocity and the heat produced.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "dropped gently on it", same axis → no outside torque
- "common angular velocity" → like a collision in which they stick
- "heat" → lost kinetic energy

**2. Which idea, and why?** **$L$ is conserved.** The rubbing between both is internal.

**3. My strategy.** $L$ before = $L$ after. Then compare kinetic energies.

📖 **Not clear yet? Read:** [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

**Step 1.** $0.2(50)=(0.2+0.3)\omega$, so $\omega=20$ rad/s.

**Step 2.** Before: $\tfrac12(0.2)(2500)=250$ J. After: $\tfrac12(0.5)(400)=100$ J.

**Step 3.** Heat: $150$ J.

**✅ Answer.** $20$ rad/s; $150$ J

**🔍 Does it make sense?** Left is $\dfrac{0.2}{0.5}=40\%$ of the energy. ✓

**🩺 Where students slip.** Equating kinetic energies before and after.

</details>

---

<a id="m10"></a>
### M10 · Walking to the centre

![M10 Walking to the centre](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

A platform ($I=100\ \mathrm{kg\thinspace m^2}$, radius $2$ m) turns freely at $2$ rad/s with a $50$ kg man at its rim. He walks to the centre. Find the new angular velocity and the work he does.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "turns freely" → no outside torque: $L$ constant
- "at its rim" → "to the centre" → his $I$ goes from $mR^2$ to $0$
- "work he does" → change of kinetic energy

**2. Which idea, and why?** **$L$ is conserved**, and his muscles add energy.

**3. My strategy.** $I$ before and after, then $\omega$, then the energies.

📖 **Not clear yet? Read:** [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

**Step 1.** $I_1=100+50(2)^2=300$, $I_2=100\ \mathrm{kg\thinspace m^2}$.

**Step 2.** $300(2)=100\omega$, $\omega=6$ rad/s.

**Step 3.** $W=\tfrac12(100)(36)-\tfrac12(300)(4)=1800-600=1200$ J.

**✅ Answer.** $6$ rad/s; $1200$ J

**🔍 Does it make sense?** $I$ is a third, so $\omega$ is three times. ✓

**🩺 Where students slip.** Leaving the man out of the first moment of inertia.

</details>

---

<a id="m11"></a>
### M11 · Unwinding cylinder

![M11 Unwinding cylinder](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

A string is wound on a $3$ kg solid cylinder and its free end is fixed to the ceiling. The cylinder falls as the string unwinds. Find its acceleration and the tension.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "string unwinds", other end fixed → like rolling down a vertical wall: $a=R\alpha$
- only weight and tension → the tension turns the cylinder

**2. Which idea, and why?** **$F=Ma$ for the centre, $\tau=I\alpha$ about the centre.**

**3. My strategy.** Two equations with $T$ and $a$. The radius cancels.

📖 **Not clear yet? Read:** [Lesson 8: The law of turning](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

**Step 1.** $Mg-T=Ma$.

**Step 2.** $TR=\tfrac12MR^2\cdot\dfrac aR$, so $T=\tfrac12Ma$.

**Step 3.** $Mg=\tfrac32Ma$, $a=\tfrac23g=6.67\ \mathrm{m/s^2}$.

**Step 4.** $T=\tfrac13Mg=10$ N.

**✅ Answer.** $6.67\ \mathrm{m/s^2}$; $10$ N

**🔍 Does it make sense?** $30-10=20=3(6.67)$. ✓

**🩺 Where students slip.** Taking $T=Mg$. It is accelerating downward.

</details>

---

<a id="m12"></a>
### M12 · From sliding to rolling

![M12 From sliding to rolling](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

A solid sphere is thrown along a rough floor at $7$ m/s without spin. $\mu=0.2$. Find its speed when it starts pure rolling, the time this takes, and the distance slid.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "without spin" on a rough floor → it slides first
- "starts pure rolling" → $v=R\omega$ from then on
- friction acts along the floor line → no torque about a point on this line

**2. Which idea, and why?** **$L$ about a point on the floor** is conserved, whatever $\mu$ is.

**3. My strategy.** $L$ gives the final speed. Then $a=-\mu g$ gives time and distance.

📖 **Not clear yet? Read:** [Lesson 10: Rolling is moving plus turning](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

**Step 1.** $Mv_0R=MvR+\tfrac25MR^2\cdot\dfrac vR=\tfrac75MvR$. So $v=\tfrac57(7)=5$ m/s.

**Step 2.** $t=\dfrac{7-5}{0.2(10)}=1$ s.

**Step 3.** $s=\dfrac{7+5}2(1)=6$ m.

**✅ Answer.** $5$ m/s; $1$ s; $6$ m

**🔍 Does it make sense?** Spin: $\alpha R=\tfrac52\mu g=5$, after $1$ s $R\omega=5$ m/s. ✓

**🩺 Where students slip.** Conserving kinetic energy. Kinetic friction produces heat until rolling starts.

</details>

---

<a id="m13"></a>
### M13 · Ladder on a smooth wall

![M13 Ladder on a smooth wall](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

A uniform ladder leans on a smooth wall at $53°$ to a rough floor. Find the least coefficient of friction for which it stays. $(\tan53°=\tfrac43)$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "smooth wall" → the wall pushes only horizontally
- "least coefficient" → friction at the floor at its limit
- it stays → forces **and** torques balance

**2. Which idea, and why?** **Torque about the foot:** two of the forces act there and drop out.

**3. My strategy.** Torque about the foot gives the wall force. Horizontal balance makes this the friction. Divide by $N$.

📖 **Not clear yet? Read:** [Lesson 5: When nothing turns](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

**Step 1.** Vertical: $N=Mg$. Horizontal: $f=N_w$.

**Step 2.** Foot: $N_wL\sin\theta=Mg\dfrac L2\cos\theta$, so $N_w=\dfrac{Mg}{2\tan\theta}$.

**Step 3.** $\mu\ge\dfrac fN=\dfrac1{2\tan53°}=\dfrac3 8=0.375$.

**✅ Answer.** $0.375$

**🔍 Does it make sense?** A steeper ladder needs less friction. ✓

**🩺 Where students slip.** Giving the smooth wall a friction force.

</details>

---

<a id="m14"></a>
### M14 · Rolling up a slope

![M14 Rolling up a slope](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A solid cylinder rolls without slipping up a $30°$ slope with initial speed $6$ m/s. How far along the slope does it go?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "rolls without slipping **up**" → no heat: energy is conserved
- "solid cylinder" → $K=\tfrac34Mv^2$
- "how far along the slope" → height first, then ÷ $\sin30°$

**2. Which idea, and why?** **Energy of rolling.** The turning part also changes into height.

**3. My strategy.** $\tfrac34Mv^2=Mgh$, then $s=\dfrac h{\sin\theta}$.

📖 **Not clear yet? Read:** [Lesson 11: The race down the slope](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

**Step 1.** $h=\dfrac{0.75(36)}{10}=2.7$ m.

**Step 2.** $s=\dfrac{2.7}{0.5}=5.4$ m.

**✅ Answer.** $5.4$ m

**🔍 Does it make sense?** $a=\dfrac{g\sin\theta}{1.5}=3.33$, $s=\dfrac{36}{2(3.33)}=5.4$ m. ✓

**🩺 Where students slip.** Using $\tfrac12Mv^2=Mgh$, which gives $3.6$ m.

</details>

---

<a id="m15"></a>
### M15 · Beam on two supports

![M15 Beam on two supports](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

A uniform $20$ kg beam, $6$ m long, rests on supports A and B at its ends. A $40$ kg boy stands $1.5$ m from A. Find the force from each support.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "rests on supports" → balance of forces and torques
- "uniform beam" → its weight acts in the middle, $3$ m from A

**2. Which idea, and why?** **Torque about A:** the unknown force at A drops out.

**3. My strategy.** Torque about A gives $F_B$. The sum of forces gives $F_A$.

📖 **Not clear yet? Read:** [Lesson 5: When nothing turns](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

**Step 1.** About A: $F_B(6)=200(3)+400(1.5)=1200$.

**Step 2.** $F_B=200$ N.

**Step 3.** $F_A=600-200=400$ N.

**✅ Answer.** $F_A=400$ N, $F_B=200$ N

**🔍 Does it make sense?** The boy is nearer to A, so A carries more. ✓

**🩺 Where students slip.** Sharing the boy's weight equally between the supports.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Hinged rod: force at the hinge

![A1 Hinged rod: force at the hinge](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A uniform rod ($2$ kg, $1.5$ m) hinged at one end is released from the horizontal. Find (i) the acceleration of its free end just after release, (ii) the hinge force at that instant, (iii) the hinge force when it is vertical.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A level rod is let go and swings down about its hinge. The hinge holds it and must supply a changing force.

**2. What do the words tell me?**

- "just after release" → $\omega=0$, but $\alpha\ne0$
- "when it is vertical" → $\omega$ from energy, $\alpha=0$
- "hinge force" → unknown outside force: $F=Ma$ for the centre of mass

**3. What do I want, and what is my plan?**

- I want: $a$ of the end, and $H$ at two moments.
- **My strategy:** Torque about the hinge → $\alpha$ → acceleration of the centre → hinge force. For (iii) $\omega$ from energy.

**4. Which idea, and why?** **Two laws:** $\tau=I\alpha$ about the hinge does not contain $H$. $F=Ma$ does.

📖 **Not clear yet? Read:** [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

**Step 1.** $Mg\dfrac L2=\tfrac13ML^2\alpha$, so $\alpha=\dfrac{3g}{2L}=10\ \mathrm{rad/s^2}$. End: $\alpha L=15\ \mathrm{m/s^2}$.

**Step 2.** Centre: $a=10(0.75)=7.5$. $20-H=2(7.5)$, $H=5$ N upward.

**Step 3.** Vertical: $\omega^2=\dfrac{3g}L=20$. The centre moves on a circle of $0.75$ m.

**Step 4.** $H-20=2(20)(0.75)=30$, $H=50$ N.

**✅ Answer.** $15\ \mathrm{m/s^2}$; $5$ N; $50$ N

**🔍 Does it make sense?** In general $\tfrac14Mg=5$ N and $\tfrac52Mg=50$ N. ✓

**🩺 Where students slip.** Saying the end cannot fall faster than $g$. The rod is rigid, so the rest of the rod pushes its end down.

</details>

---

<a id="a2"></a>
### A2 · Particle sticks to a free rod

![A2 Particle sticks to a free rod](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A uniform rod ($3$ kg, $1$ m) lies at rest on a smooth table. A $1$ kg particle moving at $10$ m/s at right angles to the rod hits one end and sticks. Find the velocity of the centre of mass, the angular velocity and the energy lost.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A rod lies free on ice. A particle hits one end and stays there. The whole thing moves on and turns.

**2. What do the words tell me?**

- "free", "smooth table" → $\vec p$ and $L$ are both conserved
- "sticks" → a new body with a **new** centre of mass
- "energy lost" → compare $K$, with moving and turning

**3. What do I want, and what is my plan?**

- I want: $v_{cm}$, $\omega$ and the loss.
- **My strategy:** $p$ gives $v_{cm}$. Find the new centre, then $I$ about it. $L$ about it gives $\omega$.

**4. Which idea, and why?** **Free body:** it turns about its centre of mass. That point has moved towards the particle.

📖 **Not clear yet? Read:** [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

**Step 1.** $v_{cm}=\dfrac{1(10)}4=2.5$ m/s.

**Step 2.** New centre: $\dfrac{1(0.5)}4=0.125$ m from the middle, $0.375$ m from the particle.

**Step 3.** $I=\dfrac{3(1)}{12}+3(0.125)^2+1(0.375)^2=0.4375\ \mathrm{kg\thinspace m^2}$.

**Step 4.** $L$: $1(10)(0.375)=0.4375\omega$, $\omega=8.57$ rad/s.

**Step 5.** Loss: $50-\tfrac12(4)(2.5)^2-\tfrac12(0.4375)(8.57)^2=50-12.5-16.1=21.4$ J.

**✅ Answer.** $2.5$ m/s; $8.57$ rad/s; $21.4$ J

**🔍 Does it make sense?** The loss is positive and less than $50$ J. ✓

**🩺 Where students slip.** Taking $I$ about the middle of the rod. After sticking, the body turns about its new centre of mass.

</details>

---

<a id="a3"></a>
### A3 · Pulling a spool

![A3 Pulling a spool](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A spool of mass $2$ kg has outer radius $0.10$ m, inner radius $0.05$ m and $I_{cm}=0.02\ \mathrm{kg\thinspace m^2}$. A thread comes off the **bottom** of the inner part and is pulled horizontally with $6$ N. It rolls without slipping. Find its acceleration and the friction. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A thread leaves the spool at the bottom of the thin part. You pull it horizontally. Which way does the spool roll?

**2. What do the words tell me?**

- "bottom of the inner part" → the thread acts $R-r$ above the floor
- "rolls without slipping" → it turns about the contact point

**3. What do I want, and what is my plan?**

- I want: $a$ and $f$, with their directions.
- **My strategy:** Torque about the contact point gives $\alpha$ and the direction. Then $F=Ma$ gives the friction.

**4. Which idea, and why?** **Contact point:** friction and normal force have no torque there. Only the pull is left.

📖 **Not clear yet? Read:** [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

**Step 1.** $I$ about the contact point: $0.02+2(0.1)^2=0.04\ \mathrm{kg\thinspace m^2}$.

**Step 2.** $6(0.10-0.05)=0.04\alpha$, $\alpha=7.5\ \mathrm{rad/s^2}$.

**Step 3.** $a=R\alpha=0.75\ \mathrm{m/s^2}$, towards the pull.

**Step 4.** $6-f=2(0.75)$, $f=4.5$ N, backward.

**✅ Answer.** $0.75\ \mathrm{m/s^2}$ towards the pull; $4.5$ N backward

**🔍 Does it make sense?** Torque about the centre: $4.5(0.1)-6(0.05)=0.15=0.02(7.5)$. ✓

**🩺 Where students slip.** Thinking that the thread unwinds and the spool runs away. It rolls towards you and **winds up** the thread.

</details>

---

<a id="a4"></a>
### A4 · Ball with backspin

![A4 Ball with backspin](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A solid ball is thrown forward at $7$ m/s with a backspin such that $R\omega_0=14$ m/s. Find its final velocity when it rolls. How large must $R\omega_0$ be for the ball to come back?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** The ball flies forward but spins backward. Friction slows both motions until the ball rolls.

**2. What do the words tell me?**

- "backspin" → $\omega_0$ counts with a minus
- "when it rolls" → $v=R\omega$
- "come back" → final $v\lt 0$

**3. What do I want, and what is my plan?**

- I want: The final $v$, then the condition on $R\omega_0$.
- **My strategy:** $L$ about a point on the floor: moving part minus spin part = rolling part.

**4. Which idea, and why?** **$L$ about the floor line** is conserved, because friction acts along this line.

📖 **Not clear yet? Read:** [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

**Step 1.** $Mv_0R-\tfrac25MR^2\omega_0=\tfrac75MvR$.

**Step 2.** Divide by $MR$: $7-0.4(14)=1.4v$, so $v=1$ m/s forward.

**Step 3.** Comes back if $0.4R\omega_0\gt 7$: $R\omega_0\gt 17.5$ m/s.

**✅ Answer.** $1$ m/s forward; more than $17.5$ m/s

**🔍 Does it make sense?** Without spin it would be $5$ m/s. Backspin takes some away. ✓

**🩺 Where students slip.** Adding the spin part instead of subtracting it.

</details>

---

<a id="a5"></a>
### A5 · Clay on a hanging rod

![A5 Clay on a hanging rod](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A uniform rod ($0.9$ kg, $1$ m) hangs from a hinge at its top. A $0.1$ kg lump of clay hits its lower end horizontally and sticks. The rod swings up to $60°$. Find the speed of the clay.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Clay hits the lower end of a hanging rod and sticks. Then the rod swings up.

**2. What do the words tell me?**

- "hits and sticks" → very short: angular momentum about the hinge
- "swings up to $60°$" → after the hit: energy
- hinge → it gives a jerk, linear momentum is **not** conserved

**3. What do I want, and what is my plan?**

- I want: The speed of the clay before the hit.
- **My strategy:** Work backward: swing height → $\omega$ after the hit → $L$ → $v$.

**4. Which idea, and why?** **Two stages, two laws,** as with the bullet and the block. Here with $I$ and $L$.

📖 **Not clear yet? Read:** [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

**Step 1.** $I=\tfrac13(0.9)(1)^2+0.1(1)^2=0.4\ \mathrm{kg\thinspace m^2}$.

**Step 2.** Swing: $\tfrac12(0.4)\omega^2=[0.9(0.5)+0.1(1)](10)(1-\cos60°)=2.75$.

**Step 3.** $\omega^2=13.75$, $\omega=3.71$ rad/s.

**Step 4.** Hit: $0.1v(1)=0.4(3.71)$, $v=14.8$ m/s.

**✅ Answer.** $14.8$ m/s

**🔍 Does it make sense?** Energy before: $\tfrac12(0.1)(14.8)^2=11$ J, after $2.75$ J. Energy was lost, as it must be. ✓

**🩺 Where students slip.** Conserving linear momentum in the hit. The hinge also pushes on the rod.

</details>

---

<a id="a6"></a>
### A6 · The sweet spot

![A6 The sweet spot](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A uniform rod is $1.2$ m long. (i) It hangs from a hinge at its top. Where must it be hit so that the hinge feels no jerk? (ii) It lies free on smooth ice and is hit at one end. Which point is at rest just after the hit?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A rod is hit. Once it hangs on a hinge, once it lies free on ice. Different points stay calm.

**2. What do the words tell me?**

- "no jerk" → the hinge impulse is zero
- "lies free" → it moves **and** turns about its centre
- "at rest just after" → moving and turning cancel there

**3. What do I want, and what is my plan?**

- I want: Two distances.
- **My strategy:** (i) Write $L$ about the hinge and $p$, with $J$ as the only impulse. (ii) Find $v_{cm}$ and $\omega$, then the point with $v_{cm}=\omega x$.

**4. Which idea, and why?** **Impulse** changes $p$ and $L$ at the same time. Dividing both equations removes $J$.

📖 **Not clear yet? Read:** [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

**Step 1.** (i) $Jx=\tfrac13ML^2\omega$ and $J=M\omega\dfrac L2$. Divide: $x=\tfrac23L=0.8$ m.

**Step 2.** (ii) $J=Mv_{cm}$ and $J\dfrac L2=\tfrac1{12}ML^2\omega$. So $\omega=\dfrac{6v_{cm}}L$.

**Step 3.** At rest: $x=\dfrac{v_{cm}}\omega=\dfrac L6=0.2$ m beyond the centre, on the far side.

**✅ Answer.** $0.8$ m below the hinge; $0.2$ m beyond the centre, that is $0.8$ m from the end that was hit

**🔍 Does it make sense?** Both answers are $0.8$ m from the other special point. Hit point and calm point belong together. ✓

**🩺 Where students slip.** Thinking that a free rod hit at one end turns about its other end.

</details>

---

<a id="a7"></a>
### A7 · Sphere on a loop

![A7 Sphere on a loop](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A small solid sphere rolls without slipping down a track and round a vertical loop of radius $R$. Find the least starting height. From that height, find the force of the track on it when it is level with the centre of the loop.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A ball rolls down and runs round the loop. At the top it must still press on the track a little, or just not.

**2. What do the words tell me?**

- "rolls without slipping" → $K=\tfrac7{10}mv^2$
- "least starting height" → at the top $N=0$
- "small sphere" → its own radius does not matter

**3. What do I want, and what is my plan?**

- I want: $h$, then $N$ at the side.
- **My strategy:** Circle condition at the top gives $v^2$. Energy gives $h$. Energy again down to the centre level, then the circle.

**4. Which idea, and why?** **Energy of rolling and circle equation.**

📖 **Not clear yet? Read:** [Lesson 11: The race down the slope](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

**Step 1.** Top: $mg=\dfrac{mv^2}R$, $v^2=gR$.

**Step 2.** $mgh=mg(2R)+\tfrac7{10}m(gR)$, so $h=2.7R$.

**Step 3.** Level with the centre: $\tfrac7{10}v^2=g(2.7R-R)$, $v^2=\tfrac{17}7gR$.

**Step 4.** $N=\dfrac{mv^2}R=\tfrac{17}7mg=2.43mg$.

**✅ Answer.** $2.7R$; $\tfrac{17}{7}mg=2.43mg$

**🔍 Does it make sense?** A sliding body needs $2.5R$. Rolling needs more, as energy also goes into turning. ✓

**🩺 Where students slip.** Using $2.5R$, which is for a body sliding without friction.

</details>

---

<a id="a8"></a>
### A8 · Cylinder pulled by a falling block

![A8 Cylinder pulled by a falling block](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A $2$ kg solid cylinder on a rough table has a thread wound on it. The thread leaves from the **top**, runs horizontally over a light pulley and holds a $1$ kg block. The cylinder rolls without slipping. Find the acceleration of the block, the tension and the friction. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A falling block pulls a thread that leaves the cylinder at the top. The cylinder rolls along the table.

**2. What do the words tell me?**

- thread at the **top** of a rolling body → this point moves with $2v$
- block hangs on this thread → block acceleration $=2a$
- "friction" direction not given → let the equation decide

**3. What do I want, and what is my plan?**

- I want: Block acceleration, $T$ and $f$.
- **My strategy:** Cylinder: torque about the contact point. Block: $F=ma$ with $2a$. Then friction from $F=Ma$.

**4. Which idea, and why?** **Contact point** again: friction drops out of the torque equation.

📖 **Not clear yet? Read:** [Lesson 8: The law of turning](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

**Step 1.** $T(2R)=\tfrac32MR^2\alpha$, so $T=\tfrac34Ma=1.5a$.

**Step 2.** Block: $10-T=1(2a)$. So $10=3.5a$, $a=2.86\ \mathrm{m/s^2}$.

**Step 3.** Block: $2a=5.71\ \mathrm{m/s^2}$. $T=4.29$ N.

**Step 4.** Cylinder: $T+f=2(2.86)=5.71$, so $f=+1.43$ N, forward.

**✅ Answer.** Block $5.71\ \mathrm{m/s^2}$; $4.29$ N; $1.43$ N forward

**🔍 Does it make sense?** Block: $10-4.29=5.71=1(5.71)$. ✓

**🩺 Where students slip.** Assuming that friction always acts backward. Here it helps.

</details>

---

<a id="a9"></a>
### A9 · Slide or topple?

![A9 Slide or topple?](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A uniform block is $0.2$ m wide, $0.4$ m high and has mass $10$ kg. $\mu=0.6$. (i) The board under it is slowly tilted. What happens first, and at what angle? (ii) On a level floor it is pushed horizontally at height $h$. For which $h$ does it slide instead of toppling?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A tall block may slide or fall over. What happens depends on friction, shape and the place of the push.

**2. What do the words tell me?**

- "what happens first" → calculate both limits and compare
- "topples" → the normal force has moved to the edge
- "pushed at height $h$" → torque about the front edge

**3. What do I want, and what is my plan?**

- I want: The smaller angle, then the limit for $h$.
- **My strategy:** (i) Sliding: $\tan\theta=\mu$. Toppling: $\tan\theta=\dfrac{\text{width}}{\text{height}}$. (ii) Sliding force $\mu Mg$, then its torque against that of the weight.

**4. Which idea, and why?** **Torque about the edge.** At the moment of toppling only this edge still touches.

📖 **Not clear yet? Read:** [Lesson 5: When nothing turns](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

**Step 1.** (i) Topple: $\tan\theta=\dfrac{0.2}{0.4}=0.5$. Slide: $\tan\theta=0.6$.

**Step 2.** $0.5$ comes first: it topples at $26.6°$.

**Step 3.** (ii) Sliding needs $F=0.6(100)=60$ N.

**Step 4.** No toppling: $60h\lt 100(0.1)=10$, so $h\lt 0.167$ m.

**✅ Answer.** Topples at $26.6°$; $h<0.167$ m

**🔍 Does it make sense?** A low push slides, a high push topples. That is everyday experience. ✓

**🩺 Where students slip.** Taking the normal force through the middle of the base at all times.

</details>

---

<a id="a10"></a>
### A10 · Points on a rolling disc

![A10 Points on a rolling disc](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* A disc of mass $M$ rolls without slipping at constant speed $v$.<br>(A) The top point moves at $2v$.<br>(B) A rim point level with the centre moves at $\sqrt2\thinspace v$.<br>(C) The lowest point has zero acceleration.<br>(D) The kinetic energy is $\tfrac34Mv^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A wheel rolls steadily. Each point of it moves differently.

**2. What do the words tell me?**

- "constant speed $v$" → the centre has no acceleration
- velocity of a point → $\vec v$ of the centre + turning part $R\omega=v$

**3. What do I want, and what is my plan?**

- I want: True or false for four points.
- **My strategy:** Draw two arrows at each point: $v$ forward, $v$ along the rim. Add them.

**4. Which idea, and why?** **Rolling = moving + turning.** The same addition works for accelerations.

📖 **Not clear yet? Read:** [Lesson 3: Same angle, different speeds](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

**Step 1.** Top: both forward: $2v$. **(A) true.**

**Step 2.** Level with the centre: $v$ forward and $v$ vertical: $\sqrt2v$. **(B) true.**

**Step 3.** Lowest point: $v-v=0$, but $a=\dfrac{v^2}R$ towards the centre. **(C) false.**

**Step 4.** $K=\tfrac12Mv^2+\tfrac12\left(\tfrac12MR^2\right)\omega^2=\tfrac34Mv^2$. **(D) true.**

**✅ Answer.** A, B, D

**🔍 Does it make sense?** The lowest point must move up in the next moment, so it has an acceleration. ✓

**🩺 Where students slip.** Concluding that zero velocity means zero acceleration.

</details>

---

<a id="a11"></a>
### A11 · What is conserved?

![A11 What is conserved?](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* A bullet hits a rod at right angles, away from its centre, and stays in it.<br>(A) If the rod is hinged, angular momentum about the hinge is conserved.<br>(B) If the rod is hinged, linear momentum is always conserved.<br>(C) Kinetic energy is conserved if the rod is free on a smooth table.<br>(D) If the rod is free on a smooth table, linear and angular momentum are both conserved.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

For each case ask two questions: Is there a force from **outside**? Does it have a **torque** about my point?

📖 **Not clear yet? Read:** [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Hinged: only $L$ about the hinge. Free: $\vec p$ and $L$. Energy: never, because it sticks.

**Step 1.** The hinge force goes through the hinge: no torque about it. **(A) true.**

**Step 2.** The hinge gives an impulse in general. **(B) false.**

**Step 3.** Sticking makes heat. **(C) false.**

**Step 4.** Free: nothing from outside. Both are conserved. **(D) true.**

**✅ Answer.** A, D

**🔍 Does it make sense?** Exception for (B): a hit at $\tfrac23L$ gives no jerk. So "always" is wrong. ✓

**🩺 Where students slip.** Conserving linear momentum for a hinged body.

</details>

---

<a id="a12"></a>
### A12 · Matching: the race

![A12 Matching: the race](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Each body rolls from rest down the same slope without slipping. Match it with its acceleration divided by $g\sin\theta$.

| Body | $a/(g\sin\theta)$ |
|---|---|
| (P) Solid sphere | (1) $\dfrac12$ |
| (Q) Solid cylinder | (2) $\dfrac35$ |
| (R) Hollow sphere | (3) $\dfrac57$ |
| (S) Ring | (4) $\dfrac23$ |

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Write down $\dfrac{k^2}{R^2}$ for each body first. Everything else is one formula.

📖 **Not clear yet? Read:** [Lesson 11: The race down the slope](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $\dfrac{1}{1+k^2/R^2}$ with $\tfrac25,\tfrac12,\tfrac23,1$.

**Step 1.** P, solid sphere: $\dfrac1{1+2/5}=\dfrac57$ → 3.

**Step 2.** Q, solid cylinder: $\dfrac1{1+1/2}=\dfrac23$ → 4.

**Step 3.** R, hollow sphere: $\dfrac1{1+2/3}=\dfrac35$ → 2.

**Step 4.** S, ring: $\dfrac1{1+1}=\dfrac12$ → 1.

**✅ Answer.** P→3, Q→4, R→2, S→1

**🔍 Does it make sense?** Order of arrival: solid sphere, cylinder, hollow sphere, ring. ✓

**🩺 Where students slip.** Mixing up the solid sphere ($\tfrac25$) and the hollow sphere ($\tfrac23$).

</details>

---

<a id="a13"></a>
### A13 · Moment of inertia with a hole

![A13 Moment of inertia with a hole](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A uniform disc had mass $M$ and radius $R$. A disc of radius $\tfrac R2$ is cut out so that the hole touches the edge. Find the moment of inertia of what is left about the axis through the centre of the big disc, perpendicular to it.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

You may subtract moments of inertia only if both belong to the **same axis**.

📖 **Not clear yet? Read:** [Lesson 7: Rings, discs, rods: one idea instead of a table](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $I$ of the small disc about its own centre, parallel axis theorem to the big centre, subtract.

**Step 1.** Cut mass: $\left(\tfrac12\right)^2M=\tfrac M4$.

**Step 2.** Own centre: $\tfrac12\cdot\tfrac M4\cdot\tfrac{R^2}4=\tfrac1{32}MR^2$. Shift by $\tfrac R2$: $+\tfrac M4\cdot\tfrac{R^2}4=\tfrac2{32}MR^2$.

**Step 3.** Left: $\tfrac{16}{32}MR^2-\tfrac3{32}MR^2=\tfrac{13}{32}MR^2$.

**✅ Answer.** $\tfrac{13}{32}MR^2$

**🔍 Does it make sense?** A bit less than $\tfrac12MR^2$, as some mass is missing. ✓

**🩺 Where students slip.** Subtracting $\tfrac12\cdot\tfrac M4\cdot\tfrac{R^2}{4}$ only. That is about the centre of the hole.

</details>

---

<a id="a14"></a>
### A14 · Ladder that loses the wall

![A14 Ladder that loses the wall](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Paragraph)* A uniform ladder of length $3$ m stands almost vertical against a smooth wall on a smooth floor. It slips from rest. The top slides down the wall until it loses contact. Find the height of the top at that moment, and the angular velocity then. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Which force pushes the centre of the ladder away from the wall? What does the **horizontal** speed of the centre do when this force disappears?

📖 **Not clear yet? Read:** [Lesson 5: When nothing turns](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** $\omega(\theta)$ from energy. Horizontal speed of the centre as a function of $\theta$. Contact ends at its maximum.

**Step 1.** The centre moves on a circle of $\tfrac L2$ about the corner. Energy: $Mg\dfrac L2(1-\sin\theta)=\tfrac12\cdot\tfrac13ML^2\omega^2$.

**Step 2.** $\omega^2=\dfrac{3g}L(1-\sin\theta)$.

**Step 3.** Horizontal speed: $\dfrac L2\omega\sin\theta$. Its square $\propto(1-s)s^2$ with $s=\sin\theta$.

**Step 4.** Derivative: $2s-3s^2=0$, $s=\tfrac23$. Height $=3\cdot\tfrac23=2$ m.

**Step 5.** $\omega^2=10\cdot\tfrac13$, $\omega=1.83$ rad/s.

**✅ Answer.** $2$ m; $1.83$ rad/s

**🔍 Does it make sense?** The top has fallen one third of its height. This holds for every length. ✓

**🩺 Where students slip.** Assuming that the ladder touches the wall all the way down.

</details>

---

<a id="a15"></a>
### A15 · Two discs rub at their rims

![A15 Two discs rub at their rims](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Disc 1 ($R_1=0.2$ m, $I_1=0.08\ \mathrm{kg\thinspace m^2}$) spins at $30$ rad/s. Disc 2 ($R_2=0.1$ m, $I_2=0.01\ \mathrm{kg\thinspace m^2}$) is at rest. Their axles are parallel and fixed. The rims are pressed together until slipping stops. Find the final angular velocities.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

The same friction force acts on both rims for the same time. Call its impulse $J$ and write one equation for **each** disc.

📖 **Not clear yet? Read:** [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $I_1(\omega_0-\omega_1)=R_1J$, $I_2\omega_2=R_2J$, and equal rim speeds. Three equations.

**Step 1.** Rims: $0.2\omega_1=0.1\omega_2$, so $\omega_2=2\omega_1$.

**Step 2.** Disc 2: $0.01(2\omega_1)=0.1J$, so $J=0.2\omega_1$.

**Step 3.** Disc 1: $0.08(30-\omega_1)=0.2(0.2\omega_1)$.

**Step 4.** $2.4=0.12\omega_1$, $\omega_1=20$ and $\omega_2=40$ rad/s, in opposite senses.

**✅ Answer.** $20$ rad/s and $40$ rad/s, in opposite senses

**🔍 Does it make sense?** Rim speeds: $0.2(20)=4=0.1(40)$. ✓

**🩺 Where students slip.** Using $I_1\omega_1+I_2\omega_2=$ constant. That is for discs on the **same** axle.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md)
