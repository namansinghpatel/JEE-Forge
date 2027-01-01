# Work, Energy & Power — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $g = 10\ \mathrm{m/s^2}$ unless stated.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Work from vectors · [B2](#b2) Lifting with acceleration · [B3](#b3) Same KE, different mass · [B4](#b4) Percentage change · [B5](#b5) Spring, not from zero · [B6](#b6) Stopping distance · [B7](#b7) Area under F–x · [B8](#b8) Force from U(x) · [B9](#b9) Pump that also gives speed · [B10](#b10) Top speed · [B11](#b11) Pendulum from 60° · [B12](#b12) Two bounces · [B13](#b13) They stick · [B14](#b14) Light hits heavy · [B15](#b15) Heat by friction

**🟡 Medium** — [M1](#m1) Constant power against drag · [M2](#m2) Reading a potential energy curve · [M3](#m3) Constant power from rest · [M4](#m4) Power in circular motion · [M5](#m5) Chain on a table · [M6](#m6) Spring at the foot of an incline · [M7](#m7) Up and back on a rough incline · [M8](#m8) Bullet passes through · [M9](#m9) Partly elastic collision · [M10](#m10) Infinite bounces · [M11](#m11) Oblique impact on a floor · [M12](#m12) Spring between two moving blocks · [M13](#m13) Tension ratio in a vertical circle · [M14](#m14) Work depends on the frame · [M15](#m15) Friction that grows with distance

**🔴 Advanced** — [A1](#a1) Spring on a rough floor: total path · [A2](#a2) Two blocks, spring and a wall · [A3](#a3) Leaves the loop, lands at the lowest point · [A4](#a4) Block on a movable wedge · [A5](#a5) Pendulum and a peg · [A6](#a6) Slack string through the support · [A7](#a7) Best middle ball · [A8](#a8) Chain falling on a scale · [A9](#a9) Sand on a moving belt · [A10](#a10) Potential well with escape · [A11](#a11) Largest deflection · [A12](#a12) Block sliding on a free plank · [A13](#a13) Spring, pulley and hanging mass · [A14](#a14) Matching: string or rod · [A15](#a15) Is the force conservative?

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Work from vectors

![B1 Work from vectors](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A force $\vec F = 3\hat i + 4\hat j$ N moves a particle from $(1,2)$ m to $(5,3)$ m. Find the work done.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- $\vec F=3\hat i+4\hat j$ → force as a vector: use the dot product
- "from $(1,2)$ to $(5,3)$" → displacement = end − start

**2. Which idea, and why?** **Work is a dot product.** Each part of the force works only along its own direction.

📖 **Not clear yet? Read:** [Lesson 1: What is work?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $\vec d=(5-1)\hat i+(3-2)\hat j=4\hat i+1\hat j$ m.

**Step 2.** $W=\vec F\cdot\vec d=3(4)+4(1)=16$ J.

**✅ Answer.** $16\ \mathrm{J}$

**🔍 Does it make sense?** Largest possible: $|\vec F||\vec d|=5(4.12)=20.6$ J. Ours is less. ✓

**🩺 Where students slip.** Using the end point $(5,3)$ as the displacement.

</details>

---

<a id="b2"></a>
### B2 · Lifting with acceleration

![B2 Lifting with acceleration](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

A $5$ kg box is pulled straight up by a rope through $2$ m with acceleration $2\ \mathrm{m/s^2}$. Find the work done by (i) the rope, (ii) gravity, (iii) the net force.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "with acceleration $2\ \mathrm{m/s^2}$" → the rope pulls with more than the weight
- work by three different forces → one force at a time

**2. Which idea, and why?** **$W=Fd\cos\theta$ for each force.** First get the rope force from the second law.

📖 **Not clear yet? Read:** [Lesson 1: What is work?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** Rope: $T-50=5(2)$, so $T=60$ N. $W_T=60(2)=120$ J.

**Step 2.** Gravity points down, the way goes up: $W_g=-50(2)=-100$ J.

**Step 3.** Net: $120-100=20$ J.

**✅ Answer.** $120$ J, $-100$ J, $20$ J

**🔍 Does it make sense?** Net force $ma=10$ N over $2$ m: $20$ J. ✓

**🩺 Where students slip.** Giving gravity a positive work while the box goes up.

</details>

---

<a id="b3"></a>
### B3 · Same KE, different mass

![B3 Same KE, different mass](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Two bodies of mass $1$ kg and $4$ kg have equal kinetic energy. Find the ratio of their momenta.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "equal kinetic energy" → $K$ is the same, compare $p$
- "ratio" → only the dependence on $m$ matters

**2. Which idea, and why?** **$K=\dfrac{p^2}{2m}$** connects both quantities without $v$.

📖 **Not clear yet? Read:** [Lesson 2: Work makes speed](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** Solve for $p$: $p=\sqrt{2mK}$.

**Step 2.** Same $K$: $\dfrac{p_1}{p_2}=\sqrt{\dfrac{m_1}{m_2}}=\sqrt{\dfrac14}=\dfrac12$.

**✅ Answer.** $1:2$

**🔍 Does it make sense?** $K=8$ J: $1$ kg has $v=4$, $p=4$. $4$ kg has $v=2$, $p=8$. ✓

**🩺 Where students slip.** Answering $1:4$ and forgetting the root.

</details>

---

<a id="b4"></a>
### B4 · Percentage change

![B4 Percentage change](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

The momentum of a body increases by $20\%$. By what percentage does its kinetic energy increase?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "momentum increases by $20\%$" → $p'=1.2p$
- "percentage of kinetic energy" → $K\propto p^2$

**2. Which idea, and why?** **$K=\dfrac{p^2}{2m}$:** the mass stays, so $K$ goes with the square of $p$.

📖 **Not clear yet? Read:** [Lesson 2: Work makes speed](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\dfrac{K'}K=(1.2)^2=1.44$.

**Step 2.** Increase $=0.44=44\%$.

**✅ Answer.** $44\%$ (not $40\%$, because $20\%$ is not a small change)

**🔍 Does it make sense?** With $p=10$: $p^2$ goes from $100$ to $144$. ✓

</details>

---

<a id="b5"></a>
### B5 · Spring, not from zero

![B5 Spring, not from zero](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

A spring ($k = 200$ N/m) is already stretched by $5$ cm. Find the work needed to stretch it to $15$ cm.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "**already** stretched" → the spring does not start from zero
- cm → change to metres before squaring

**2. Which idea, and why?** **Spring energy** is $\tfrac12kx^2$ from the natural length. The work is the **difference** of two energies.

📖 **Not clear yet? Read:** [Lesson 3: When the force changes: the area](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Start: $\tfrac12(200)(0.05)^2=0.25$ J.

**Step 2.** End: $\tfrac12(200)(0.15)^2=2.25$ J.

**Step 3.** $W=2.25-0.25=2$ J.

**✅ Answer.** $2\ \mathrm{J}$ (using $\tfrac12k(0.10)^2 = 1$ J is wrong)

**🔍 Does it make sense?** Force goes from $10$ N to $30$ N, average $20$ N over $0.1$ m: $2$ J. ✓

</details>

---

<a id="b6"></a>
### B6 · Stopping distance

![B6 Stopping distance](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

A car at $36$ km/h stops in $10$ m. With the same braking force, in what distance does it stop from $108$ km/h?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "same braking force" → the same $F$ must take away more energy
- $36$ and $108$ km/h → the speed is $3$ times

**2. Which idea, and why?** **Work of the brakes = kinetic energy:** $Fd=\tfrac12mv^2$. So $d\propto v^2$.

📖 **Not clear yet? Read:** [Lesson 2: Work makes speed](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Speed ratio: $\dfrac{108}{36}=3$.

**Step 2.** Distance ratio: $3^2=9$.

**Step 3.** $d=9(10)=90$ m.

**✅ Answer.** $90\ \mathrm{m}$

**🔍 Does it make sense?** $10$ m/s in $10$ m: $a=5\ \mathrm{m/s^2}$. $30$ m/s: $\dfrac{900}{10}=90$ m. ✓

**🩺 Where students slip.** Answering $30$ m.

</details>

---

<a id="b7"></a>
### B7 · Area under F–x

![B7 Area under F–x](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

A $1.2$ kg body starts from rest. The force on it is $10$ N from $x=0$ to $4$ m, then falls uniformly to zero at $x=8$ m. Find its speed at $x=8$ m.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- force changes along $x$ → area under the $F$–$x$ graph
- "falls uniformly to zero" → a triangle
- "from rest" → $K$ starts from zero

**2. Which idea, and why?** **Area = work = change of $K$.** With a changing force $v^2=u^2+2as$ is not allowed.

📖 **Not clear yet? Read:** [Lesson 3: When the force changes: the area](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** Rectangle: $10(4)=40$ J. Triangle: $\tfrac12(4)(10)=20$ J. Together $60$ J.

**Step 2.** $\tfrac12(1.2)v^2=60$, so $v^2=100$ and $v=10$ m/s.

**✅ Answer.** $10\ \mathrm{m/s}$

**🔍 Does it make sense?** With $10$ N all the way it would be $80$ J and $11.5$ m/s. Ours is less. ✓

</details>

---

<a id="b8"></a>
### B8 · Force from U(x)

![B8 Force from U(x)](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

$U(x) = 5x^2-20x$ J. Find the force at $x=1$ m, the equilibrium position and its type.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- $U(x)$ given, force asked → differentiate, with a minus
- "equilibrium" → $F=0$
- "its type" → is $U$ lowest or highest there?

**2. Which idea, and why?** **$F=-\dfrac{dU}{dx}$:** the force pushes towards lower potential energy.

📖 **Not clear yet? Read:** [Lesson 8: The energy landscape](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\dfrac{dU}{dx}=10x-20$, so $F=20-10x$. At $x=1$: $F=+10$ N.

**Step 2.** $F=0$: $x=2$ m.

**Step 3.** $U''=10\gt 0$: a valley. Stable.

**✅ Answer.** $+10$ N; stable equilibrium at $x=2$ m

**🔍 Does it make sense?** At $x=1$ the force points to $+x$, towards $x=2$. So it brings the body back. ✓

**🩺 Where students slip.** Forgetting the minus: then the valley would look unstable.

</details>

---

<a id="b9"></a>
### B9 · Pump that also gives speed

![B9 Pump that also gives speed](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

A pump lifts $20$ kg of water per second through $10$ m and throws it out at $10$ m/s. Find its useful power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "per second" → energy in one second = power
- "lifts" **and** "throws it out at $10$ m/s" → two jobs: height and speed

**2. Which idea, and why?** **Power = energy per second.** Count everything the water gains.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** Height: $20(10)(10)=2000$ J each second.

**Step 2.** Speed: $\tfrac12(20)(10)^2=1000$ J each second.

**Step 3.** $P=3000$ W $=3$ kW.

**✅ Answer.** $3\ \mathrm{kW}$ (do not forget the kinetic part)

**🔍 Does it make sense?** With a very slow outflow only $2$ kW would be needed. ✓

</details>

---

<a id="b10"></a>
### B10 · Top speed

![B10 Top speed](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

A car engine delivers $60$ kW. The total resistance is $1500$ N. Find its top speed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "top speed" → no more acceleration, net force zero
- kW and N → $P=Fv$

**2. Which idea, and why?** **$P=Fv$** with the driving force equal to the resistance.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Driving force $=1500$ N.

**Step 2.** $v=\dfrac PF=\dfrac{60000}{1500}=40$ m/s.

**✅ Answer.** $40\ \mathrm{m/s}$

**🔍 Does it make sense?** $40$ m/s $=144$ km/h, sensible for $60$ kW. ✓

</details>

---

<a id="b11"></a>
### B11 · Pendulum from 60°

![B11 Pendulum from 60°](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

A bob on a $1.6$ m string is released from rest at $60°$ to the vertical. Find its speed at the lowest point and the tension there, in terms of its weight.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "released from rest at $60°$" → energy gives the speed below
- "tension" → circle equation at the lowest point

**2. Which idea, and why?** **Energy, then circle.** Two different tools for two questions.

📖 **Not clear yet? Read:** [Lesson 5: Energy only changes its clothes](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** Height lost: $\ell(1-\cos60°)=1.6(0.5)=0.8$ m.

**Step 2.** $v=\sqrt{2gh}=\sqrt{16}=4$ m/s.

**Step 3.** Lowest point: $T-mg=\dfrac{mv^2}\ell=\dfrac{16m}{1.6}=10m=mg$. So $T=2mg$.

**✅ Answer.** $4\ \mathrm{m/s}$, $T = 2mg$

**🔍 Does it make sense?** A hanging bob at rest has $T=mg$. Moving it must be more. ✓

**🩺 Where students slip.** Writing $T=mg$, as if the bob were at rest there.

</details>

---

<a id="b12"></a>
### B12 · Two bounces

![B12 Two bounces](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

A ball dropped from $20$ m hits a floor with $e=0.8$. Find the heights after the first and second bounce.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $e=0.8$ → after each bounce the speed is $0.8$ times
- heights asked → $h\propto v^2$, factor $e^2$

**2. Which idea, and why?** **Restitution** works on speeds. Since $v^2=2gh$, heights get the factor $e^2=0.64$.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $h_1=0.64(20)=12.8$ m.

**Step 2.** $h_2=0.64(12.8)=8.19$ m.

**✅ Answer.** $12.8$ m and $8.19$ m

**🔍 Does it make sense?** Speeds: $20\to16$ m/s, and $\dfrac{16^2}{20}=12.8$. ✓

**🩺 Where students slip.** Using the factor $0.8$ for heights: $16$ m.

</details>

---

<a id="b13"></a>
### B13 · They stick

![B13 They stick](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

A $2$ kg block at $6$ m/s hits a $4$ kg block at rest and sticks. Find the common speed and the energy lost.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "sticks" → one common speed
- "energy lost" → compare $K$ before and after

**2. Which idea, and why?** **Momentum is conserved** in every collision. Kinetic energy is not, when they stick.

📖 **Not clear yet? Read:** [Lesson 10: Crash and stick together](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $2(6)=(2+4)v$, so $v=2$ m/s.

**Step 2.** Before: $\tfrac12(2)(36)=36$ J. After: $\tfrac12(6)(4)=12$ J.

**Step 3.** Lost: $24$ J.

**✅ Answer.** $2\ \mathrm{m/s}$, $24$ J lost

**🔍 Does it make sense?** $K$ left $=\dfrac{m_1}{m_1+m_2}=\dfrac13$ of the start. ✓

**🩺 Where students slip.** Finding $v$ from energy. That would give $3.5$ m/s and break momentum.

</details>

---

<a id="b14"></a>
### B14 · Light hits heavy

![B14 Light hits heavy](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

A $1$ kg ball at $6$ m/s hits a $2$ kg ball at rest, head-on and elastically. Find both final velocities.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "elastically, head-on" → momentum **and** approach speed = separation speed
- light hits heavy → expect it to bounce back

**2. Which idea, and why?** **Two linear equations** are easier than the energy equation with squares.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** Momentum: $v_1+2v_2=6$.

**Step 2.** Separation = approach: $v_2-v_1=6$.

**Step 3.** Add: $3v_2=12$, $v_2=4$ m/s and $v_1=-2$ m/s.

**✅ Answer.** $-2$ m/s (bounces back) and $+4$ m/s

**🔍 Does it make sense?** Energy: $\tfrac12(4)+\tfrac12(2)(16)=18=\tfrac12(36)$. ✓

**🩺 Where students slip.** Losing the minus sign of $v_1$.

</details>

---

<a id="b15"></a>
### B15 · Heat by friction

![B15 Heat by friction](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

A $2$ kg block slides from rest $4$ m down a $30°$ incline and reaches the bottom at $4$ m/s. Find the heat produced and the friction force.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- final speed smaller than without friction → energy is missing: heat
- "$4$ m down a $30°$ incline" → height $4\sin30°=2$ m

**2. Which idea, and why?** **Energy balance:** start = end + heat, and heat = friction × sliding distance.

📖 **Not clear yet? Read:** [Lesson 6: Where does friction take it?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Start: $mgh=20(2)=40$ J.

**Step 2.** End: $\tfrac12(2)(4)^2=16$ J.

**Step 3.** Heat $=40-16=24$ J.

**Step 4.** $f(4)=24$, so $f=6$ N.

**✅ Answer.** $24$ J, $f = 6$ N

**🔍 Does it make sense?** $ma=10-6=4$, $a=2$, $v^2=2(2)(4)=16$. ✓

**🩺 Where students slip.** Using $h=4$ m. The height is only half of the way here.

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Constant power against drag

![M1 Constant power against drag](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

A car of mass $1200$ kg runs on a level road with its engine at constant power $64$ kW. The resistance is $kv^2$ and its top speed is $40$ m/s. Find the distance it covers while its speed rises from $10$ to $20$ m/s. $[\ln1.125 = 0.118]$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "constant power" → force $=\dfrac Pv$, not constant
- "top speed $40$ m/s" → there $\dfrac Pv=kv^2$: this gives $k$
- "find the **distance**" → $a=v\dfrac{dv}{dx}$

**2. Which idea, and why?** **Power and the calculus of motion.** The force depends on $v$, so the equations for constant acceleration are out.

**3. My strategy.** Top speed gives $k$. Write $ma=\dfrac Pv-kv^2$ with $a=v\dfrac{dv}{dx}$ and integrate from $10$ to $20$.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

**Step 1.** $\dfrac{64000}{40}=k(40)^2$, so $k=1$ kg/m.

**Step 2.** $mv\dfrac{dv}{dx}=\dfrac Pv-kv^2$, so $dx=\dfrac{mv^2\thinspace dv}{P-kv^3}$.

**Step 3.** The top is the derivative of $v^3$ up to a factor: $x=\dfrac m{3k}\ln\dfrac{P-kv_1^3}{P-kv_2^3}$.

**Step 4.** $x=400\ln\dfrac{64000-1000}{64000-8000}=400\ln1.125=47$ m.

**✅ Answer.** $x\approx 47$ m

**🔍 Does it make sense?** Without resistance: $x=\dfrac{m(v_2^3-v_1^3)}{3P}=44$ m. With it a little more. ✓

**🩺 Where students slip.** Using $v^2=u^2+2as$. The acceleration changes all the time.

</details>

---

<a id="m2"></a>
### M2 · Reading a potential energy curve

![M2 Reading a potential energy curve](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

A $2$ kg particle has $U(x) = x^3-12x$ J. It is released from rest at $x=0$. Find (i) its maximum speed, (ii) where it turns back, (iii) the least speed it needs at $x=0$, directed towards $-x$, to escape to $-\infty$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- $U(x)$ and "released from rest" → total energy $E=U(0)=0$
- "maximum speed" → lowest $U$ it can reach
- "turns back" → $U=E$
- "escape" → it must get over the hill

**2. Which idea, and why?** **Energy landscape.** $K=E-U$. The particle moves like a ball on the curve $U(x)$.

**3. My strategy.** Find valley and hill from $U'=0$. Draw a quick sketch. Then answer everything from the sketch.

📖 **Not clear yet? Read:** [Lesson 8: The energy landscape](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

**Step 1.** $U'=3x^2-12=0$: $x=\pm2$. $U(2)=-16$ J (valley), $U(-2)=+16$ J (hill).

**Step 2.** $F(0)=+12$ N: it starts to the right. Valley: $\tfrac12(2)v^2=0-(-16)$, so $v=4$ m/s.

**Step 3.** Turning point: $x^3-12x=0$, so $x=\sqrt{12}=2\sqrt3$ m.

**Step 4.** To the left it must reach $+16$ J: $\tfrac12(2)v^2=16$, so $v=4$ m/s.

**✅ Answer.** $4$ m/s; $x=2\sqrt3$ m; $4$ m/s

**🔍 Does it make sense?** $2\sqrt3=3.46\gt 2$: the turning point lies behind the valley. ✓

**🩺 Where students slip.** Assuming it falls to the left. The force at $x=0$ points right.

</details>

---

<a id="m3"></a>
### M3 · Constant power from rest

![M3 Constant power from rest](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

A $2$ kg body starts from rest under constant power $9$ W. Find its displacement in the first $4$ s, and the ratio of distances covered in the first second and in the next three seconds.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "constant power from rest" → after time $t$ it has the energy $Pt$
- "displacement" → get $v(t)$, integrate once

**2. Which idea, and why?** **Work = power × time = $K$.** This gives $v$ without knowing the force.

**3. My strategy.** $\tfrac12mv^2=Pt$, solve for $v$, integrate for $x$. Then take differences.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

**Step 1.** $v=\sqrt{\dfrac{2(9)t}2}=3\sqrt t$.

**Step 2.** $x=\displaystyle\int_0^t3\sqrt t\thinspace dt=2t^{3/2}$. At $4$ s: $2(8)=16$ m.

**Step 3.** At $1$ s: $2$ m. Next three seconds: $16-2=14$ m. Ratio $1:7$.

**✅ Answer.** $16$ m; ratio $1:7$

**🔍 Does it make sense?** With constant acceleration it would be $1:15$. Here the acceleration falls, so the ratio is smaller. ✓

**🩺 Where students slip.** Using $x=\tfrac12at^2$. At constant power the acceleration keeps falling.

</details>

---

<a id="m4"></a>
### M4 · Power in circular motion

![M4 Power in circular motion](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A particle of mass $m$ moves in a circle of radius $r$. Its centripetal acceleration varies as $a_c = k^2rt^2$. Find the power delivered to it by the net force at time $t$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- $a_c=k^2rt^2$ → grows with time: the speed changes too
- "power by the net force" → only the part along $\vec v$ counts

**2. Which idea, and why?** **$P=\vec F\cdot\vec v$.** The centripetal part is perpendicular to $\vec v$ and gives no power.

**3. My strategy.** From $a_c$ get $v$. From $v$ get $a_t$. Then $P=ma_tv$.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

**Step 1.** $\dfrac{v^2}r=k^2rt^2$, so $v=krt$.

**Step 2.** $a_t=\dfrac{dv}{dt}=kr$.

**Step 3.** $P=m(kr)(krt)=mk^2r^2t$.

**✅ Answer.** $P = mk^2r^2t$

**🔍 Does it make sense?** $K=\tfrac12mk^2r^2t^2$ and $\dfrac{dK}{dt}=mk^2r^2t$. The same. ✓

**🩺 Where students slip.** Writing $P=ma_cv$. That force does no work.

</details>

---

<a id="m5"></a>
### M5 · Chain on a table

![M5 Chain on a table](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

A uniform chain of mass $4$ kg and length $2$ m lies on a smooth table with $60$ cm hanging over the edge. Find (i) the work needed to pull the hanging part slowly onto the table, (ii) if released instead, its speed when the last link leaves the table.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "uniform chain" → hanging mass in proportion to its length
- "slowly" → work = change of $U$
- different links rise by different heights → use the centre of mass

**2. Which idea, and why?** **Energy with the centre of mass.** $U=Mgh_{cm}$ for each part.

**3. My strategy.** Table top is $U=0$. Write $U$ of the hanging part at the start and of the whole chain at the end.

📖 **Not clear yet? Read:** [Lesson 4: Energy that waits: potential energy](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

**Step 1.** Hanging: $4\cdot\dfrac{0.6}2=1.2$ kg, centre $0.3$ m below. $W=1.2(10)(0.3)=3.6$ J.

**Step 2.** Released: $U_i=-3.6$ J. End: all hangs, centre $1$ m below: $U_f=-4(10)(1)=-40$ J.

**Step 3.** $\tfrac12(4)v^2=40-3.6=36.4$, so $v=\sqrt{18.2}=4.27$ m/s.

**✅ Answer.** $3.6$ J; $v\approx4.27$ m/s

**🔍 Does it make sense?** If all of it fell $1$ m freely: $4.47$ m/s. Ours is a bit less. ✓

**🩺 Where students slip.** Lifting the hanging mass by $0.6$ m. On average it rises only $0.3$ m.

</details>

---

<a id="m6"></a>
### M6 · Spring at the foot of an incline

![M6 Spring at the foot of an incline](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

A $2$ kg block is released from rest on a smooth $30°$ incline, $0.75$ m (along the slope) above the free end of a spring, $k=100$ N/m. Find (i) the maximum compression, (ii) the maximum speed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "$0.75$ m above the free end" → slides $0.75$ m **and then** $x$ more
- "maximum compression" → speed zero
- "maximum speed" → net force zero

**2. Which idea, and why?** **Energy from start to end.** Gravity goes on working while the spring is compressed.

**3. My strategy.** (i) Energy with total way $0.75+x$. (ii) Find the place where $kx=mg\sin\theta$, then energy up to there.

📖 **Not clear yet? Read:** [Lesson 5: Energy only changes its clothes](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

**Step 1.** $mg\sin30°=10$ N. $10(0.75+x)=\tfrac12(100)x^2$.

**Step 2.** $50x^2-10x-7.5=0$, so $x=0.5$ m.

**Step 3.** Fastest where $100x=10$, $x=0.1$ m.

**Step 4.** $\tfrac12(2)v^2=10(0.85)-50(0.1)^2=8$, so $v=2.83$ m/s.

**✅ Answer.** $0.5$ m; $2.83$ m/s

**🔍 Does it make sense?** At first contact: $v=\sqrt{7.5}=2.74$ m/s, a little less than the maximum. ✓

**🩺 Where students slip.** Leaving out $mg\sin\theta\cdot x$, or taking the speed at first contact as the maximum.

</details>

---

<a id="m7"></a>
### M7 · Up and back on a rough incline

![M7 Up and back on a rough incline](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

A $1$ kg block is projected at $10$ m/s up a rough $37°$ incline ($\mu=0.5$, $\sin37°=0.6$). Find the distance it goes up, its speed on returning, and the total heat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "rough" and "up and back" → friction down the slope going up, up the slope coming back
- "speed on returning" → first check if it returns: $\tan\theta\gt \mu$?
- "total heat" → $K$ at the start − $K$ at the end

**2. Which idea, and why?** **Energy with friction.** Friction takes energy on both journeys.

**3. My strategy.** Way up gives $d$. The same $d$ for the way down gives the speed. The difference of $K$ is heat.

📖 **Not clear yet? Read:** [Lesson 6: Where does friction take it?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

**Step 1.** Up: $a=g(\sin\theta+\mu\cos\theta)=10(0.6+0.4)=10$. $d=\dfrac{100}{2(10)}=5$ m.

**Step 2.** $\tan37°=0.75\gt 0.5$: it comes back. Down: $a=10(0.6-0.4)=2$.

**Step 3.** $v^2=2(2)(5)=20$, $v=4.47$ m/s.

**Step 4.** Heat $=\tfrac12(1)(100-20)=40$ J.

**✅ Answer.** $5$ m; $4.47$ m/s; $40$ J

**🔍 Does it make sense?** Friction $=0.5(10)(0.8)=4$ N over $10$ m: $40$ J. ✓

**🩺 Where students slip.** Not checking whether it slides back at all.

</details>

---

<a id="m8"></a>
### M8 · Bullet passes through

![M8 Bullet passes through](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

A $10$ g bullet at $400$ m/s passes through a $2$ kg block hanging from a long string and comes out at $100$ m/s. Find how high the block rises and the heat produced.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "passes through" → a sudden hit: momentum
- "how high" → a slow swing afterwards: energy
- "heat produced" → energy missing in the hit

**2. Which idea, and why?** **Two stages, two laws.** During the hit much energy becomes heat. During the swing momentum is not conserved.

**3. My strategy.** Stage 1: momentum gives $V$. Stage 2: $V$ gives the height. Then the energy balance of stage 1.

📖 **Not clear yet? Read:** [Lesson 10: Crash and stick together](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

**Step 1.** $0.01(400)=0.01(100)+2V$, so $V=1.5$ m/s.

**Step 2.** $h=\dfrac{V^2}{2g}=\dfrac{2.25}{20}=0.1125$ m.

**Step 3.** Bullet loses $\tfrac12(0.01)(400^2-100^2)=750$ J. Block gets $\tfrac12(2)(2.25)=2.25$ J.

**Step 4.** Heat $=747.75$ J.

**✅ Answer.** $11.25$ cm; $747.75$ J

**🔍 Does it make sense?** Nearly all of the lost energy is heat. So an energy equation for both stages must fail. ✓

**🩺 Where students slip.** Equating the bullet's energy loss to $Mgh$.

</details>

---

<a id="m9"></a>
### M9 · Partly elastic collision

![M9 Partly elastic collision](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

A $4$ kg block at $5$ m/s hits a $1$ kg block at rest with $e=0.5$. Find both velocities and the energy lost. Check the loss with the reduced-mass formula.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $e=0.5$ → separation speed $=0.5(5)$
- "check with the reduced mass" → loss $=\tfrac12\mu(1-e^2)u_{rel}^2$

**2. Which idea, and why?** **Momentum + restitution:** two linear equations for two unknown speeds.

**3. My strategy.** Write both equations, subtract them. Then calculate the loss in two ways.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

**Step 1.** $4v_1+v_2=20$ and $v_2-v_1=2.5$. Subtract: $5v_1=17.5$.

**Step 2.** $v_1=3.5$, $v_2=6$ m/s.

**Step 3.** Before $50$ J, after $24.5+18=42.5$ J. Loss $7.5$ J.

**Step 4.** Check: $\mu=\dfrac{4(1)}5=0.8$: $\tfrac12(0.8)(1-0.25)(25)=7.5$ J.

**✅ Answer.** $3.5$ m/s, $6$ m/s, $7.5$ J

**🔍 Does it make sense?** The block in front must be faster: $6\gt 3.5$. ✓

**🩺 Where students slip.** Taking $1-e$ instead of $1-e^2$ in the loss formula.

</details>

---

<a id="m10"></a>
### M10 · Infinite bounces

![M10 Infinite bounces](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

A ball is dropped from $20$ m on a floor with $e=0.5$. Find the total distance travelled and the total time before it stops bouncing.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "total", "before it stops" → infinitely many bounces: a geometric series
- $e=0.5$ → heights × $0.25$, times × $0.5$

**2. Which idea, and why?** **Geometric series.** Each bounce is a smaller copy of the one before.

**3. My strategy.** First fall once. Then every bounce counts twice, up and down.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

**Step 1.** Distance: $h+2h(e^2+e^4+\dots)=h\dfrac{1+e^2}{1-e^2}=20\cdot\dfrac{1.25}{0.75}=33.3$ m.

**Step 2.** First fall: $t_0=\sqrt{\dfrac{2(20)}{10}}=2$ s.

**Step 3.** Time: $t_0+2t_0(e+e^2+\dots)=t_0\dfrac{1+e}{1-e}=2(3)=6$ s.

**✅ Answer.** $33.3$ m; $6$ s

**🔍 Does it make sense?** First steps: $20+10+2.5+0.6=33.1$ m. Close to $33.3$. ✓

**🩺 Where students slip.** Forgetting that the first fall is counted once, the others twice.

</details>

---

<a id="m11"></a>
### M11 · Oblique impact on a floor

![M11 Oblique impact on a floor](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

A ball hits a smooth floor at $10$ m/s, its path making $37°$ with the normal. If $e=0.75$, find its speed and direction after impact.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "smooth floor" → force only perpendicular to the floor
- angle "with the **normal**" → normal part $v\cos37°$
- $e$ → acts only on the normal part

**2. Which idea, and why?** **Split the velocity.** Along the floor nothing pushes, so this part stays.

**3. My strategy.** Two parts: along stays, normal × $e$. Put them together again.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

**Step 1.** Along: $10\sin37°=6$ m/s, unchanged.

**Step 2.** Normal: $10\cos37°=8$, after the hit $0.75(8)=6$ m/s.

**Step 3.** Speed $=\sqrt{6^2+6^2}=8.49$ m/s. Equal parts: $45°$.

**✅ Answer.** $6\sqrt2\approx8.49$ m/s at $45°$ to the normal

**🔍 Does it make sense?** The angle grew from $37°$ to $45°$: the ball leaves flatter. Right for $e\lt 1$. ✓

**🩺 Where students slip.** Multiplying the whole velocity by $e$.

</details>

---

<a id="m12"></a>
### M12 · Spring between two moving blocks

![M12 Spring between two moving blocks](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

Block A ($2$ kg) moves at $6$ m/s towards block B ($4$ kg) at rest on a smooth floor. B carries a light spring, $k=1200$ N/m, facing A. Find the maximum compression and the greatest speed B ever gets.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "maximum compression" → the distance is smallest: both have the **same** speed
- "smooth floor" → momentum conserved all the time
- "greatest speed of B" → the spring has pushed until it is relaxed again

**2. Which idea, and why?** **Momentum and energy together.** The spring stores energy for a while and gives it back: in total an elastic collision.

**3. My strategy.** Common speed → energy left for the spring → $x$. Then the elastic formula for B.

📖 **Not clear yet? Read:** [Lesson 12: Two bodies, one spring: split the energy](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

**Step 1.** $2(6)=6v$, $v=2$ m/s.

**Step 2.** Spring: $\tfrac12(1200)x^2=36-\tfrac12(6)(4)=24$ J, so $x=0.2$ m.

**Step 3.** Spring relaxed: $v_B=\dfrac{2m_A}{m_A+m_B}u=\dfrac46(6)=4$ m/s.

**✅ Answer.** $20$ cm; $4$ m/s

**🔍 Does it make sense?** Then $v_A=-2$ m/s, $K=4+32=36$ J. ✓

**🩺 Where students slip.** Setting both speeds to zero at maximum compression.

</details>

---

<a id="m13"></a>
### M13 · Tension ratio in a vertical circle

![M13 Tension ratio in a vertical circle](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

A stone on a string of length $\tfrac{10}{3}$ m moves in a vertical circle. The ratio of maximum to minimum tension is $4$. Find its speed at the top.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "ratio of maximum to minimum tension is $4$" → bottom ÷ top $=4$
- vertical circle → $T_{bot}-T_{top}=6mg$, always

**2. Which idea, and why?** **Energy and circle together.** The two speeds differ because of the height $2\ell$.

**3. My strategy.** Two equations for two tensions. Then the circle equation at the top gives $v$.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

**Step 1.** $T_{bot}=4T_{top}$ and $T_{bot}=T_{top}+6mg$. So $3T_{top}=6mg$, $T_{top}=2mg$.

**Step 2.** At the top: $T+mg=\dfrac{mv^2}\ell=3mg$.

**Step 3.** $v^2=3g\ell=3(10)\cdot\dfrac{10}3=100$, $v=10$ m/s.

**✅ Answer.** $10\ \mathrm{m/s}$

**🔍 Does it make sense?** Needed at the top: $v^2\ge g\ell=33$. It is $100$. ✓

**🩺 Where students slip.** Using $T_{bot}-T_{top}=2mg$. The change in speed adds $4mg$ more.

</details>

---

<a id="m14"></a>
### M14 · Work depends on the frame

![M14 Work depends on the frame](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A $10$ kg box rests on a truck that starts from rest with $a=2\ \mathrm{m/s^2}$. The box does not slip. Find the work done by friction on the box in $5$ s as seen (i) from the ground, (ii) from the truck.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "does not slip" → the box has the acceleration of the truck, by static friction
- "as seen from" → displacement depends on the observer

**2. Which idea, and why?** **Work = force × displacement**, and the displacement is measured in the chosen frame.

**3. My strategy.** Friction from $F=ma$. Then the way of the box, once for each observer.

📖 **Not clear yet? Read:** [Lesson 12: Two bodies, one spring: split the energy](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

**Step 1.** $f=10(2)=20$ N, forward.

**Step 2.** Ground: $s=\tfrac12(2)(5)^2=25$ m, $W=20(25)=500$ J.

**Step 3.** Truck: the box stays where it is, $s=0$, $W=0$.

**✅ Answer.** $+500$ J; $0$

**🔍 Does it make sense?** Ground: $v=10$ m/s, $K=\tfrac12(10)(100)=500$ J. ✓

**🩺 Where students slip.** Believing static friction can never do work. It can, if the surface itself moves.

</details>

---

<a id="m15"></a>
### M15 · Friction that grows with distance

![M15 Friction that grows with distance](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

A block enters a rough strip at $6$ m/s. The coefficient of friction grows as $\mu = 0.4x$ ($x$ in metre from the start of the strip). How far does it go?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- $\mu=0.4x$ → friction grows on the way: integrate
- no mass given → it will cancel

**2. Which idea, and why?** **Work of a changing force** $=\displaystyle\int f\thinspace dx$. It takes all the kinetic energy.

**3. My strategy.** $\tfrac12mv^2$ = integral of the friction from $0$ to $d$.

📖 **Not clear yet? Read:** [Lesson 3: When the force changes: the area](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

**Step 1.** $\tfrac12mv^2=\displaystyle\int_0^d0.4x\thinspace mg\thinspace dx=0.2mgd^2$.

**Step 2.** $18=2d^2$, so $d=3$ m.

**✅ Answer.** $3\ \mathrm{m}$

**🔍 Does it make sense?** Average $\mu=\tfrac12(1.2)=0.6$: $0.6(10)(3)=18$. ✓

**🩺 Where students slip.** Using the final value of $\mu$ for the whole path. That gives a shorter, wrong distance.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Spring on a rough floor: total path

![A1 Spring on a rough floor: total path](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A $2$ kg block on a rough floor ($\mu_s=\mu_k=0.2$) is attached to a wall by a spring, $k=100$ N/m. The spring is compressed $50$ cm and the block is released from rest. Find the total path length before it stops for good, and its final position.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** The block swings on the spring. Friction eats energy on every way, so each swing is shorter. At last the spring is too weak to move it.

**2. What do the words tell me?**

- "total path", "for good" → it turns several times
- $\mu_s$ given → it can rest at any place where $k|x|\le f$
- friction changes direction at each turn → one energy equation per half-swing

**3. What do I want, and what is my plan?**

- I want: The sum of all half-swings and the last position.
- **My strategy:** Find how much shorter each half-swing gets. Write the list of turning points until one lies inside the rest zone.

**4. Which idea, and why?** **Energy with friction:** spring energy lost in a half-swing = friction × its length.

📖 **Not clear yet? Read:** [Lesson 6: Where does friction take it?](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

**Step 1.** $f=0.2(20)=4$ N. Rest zone: $|x|\le\dfrac4{100}=4$ cm.

**Step 2.** $\tfrac12k(a^2-a'^2)=f(a+a')$, so $a-a'=\dfrac{2f}k=8$ cm.

**Step 3.** Turning points: $50,42,34,26,18,10,2$ cm. Since $2\lt 4$ it stays there.

**Step 4.** Path: $92+76+60+44+28+12=312$ cm $=3.12$ m.

**Step 5.** Six half-swings: it is back on the starting side, spring compressed by $2$ cm.

**✅ Answer.** $3.12$ m; at rest with the spring compressed $2$ cm

**🔍 Does it make sense?** $\tfrac12(100)(0.5^2-0.02^2)=12.48$ J and $4(3.12)=12.48$ J. ✓

**🩺 Where students slip.** $\tfrac12kx^2=fd$ gives $3.125$ m. It assumes the block stops at the natural length.

</details>

---

<a id="a2"></a>
### A2 · Two blocks, spring and a wall

![A2 Two blocks, spring and a wall](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* Blocks P ($2$ kg) and Q ($6$ kg) are joined by a light spring, $k=800$ N/m, on a smooth floor. Q touches a wall. P is pushed towards Q, compressing the spring $10$ cm, and released from rest.

![Q touches the wall; P is joined to Q by a spring](./assets/two-blocks-wall.svg)

(A) P has speed $2$ m/s when Q leaves the wall.<br>(B) The wall gives a total impulse of $4$ N s.<br>(C) The maximum extension afterwards is $10$ cm.<br>(D) When Q is fastest, P is moving towards the wall.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** The spring pushes P away from the wall. Q is pressed to the wall until the spring is relaxed. Then P pulls Q along, and both move on and swing.

**2. What do the words tell me?**

- "Q touches a wall" → stage 1: only P moves, the wall pushes
- "Q leaves the wall" → the spring is at its natural length
- afterwards no outside force → momentum **and** energy conserved

**3. What do I want, and what is my plan?**

- I want: True or false for four statements.
- **My strategy:** Stage 1: energy gives the speed of P. Stage 2: take relative motion and centre of mass.

**4. Which idea, and why?** **Momentum needs "no outside force".** That is true only after Q has left the wall.

📖 **Not clear yet? Read:** [Lesson 12: Two bodies, one spring: split the energy](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

**Step 1.** $\tfrac12(800)(0.1)^2=4=\tfrac12(2)v^2$, $v=2$ m/s. **(A) true.**

**Step 2.** Impulse of the wall = momentum gained: $2(2)=4$ N s. **(B) true.**

**Step 3.** $\mu=\dfrac{2(6)}8=1.5$ kg: $\tfrac12(800)x^2=\tfrac12(1.5)(2)^2=3$, $x=8.66$ cm. **(C) false.**

**Step 4.** Q is fastest when the spring is relaxed again: $v_P=\dfrac{2-6}8(2)=-1$ m/s, towards the wall. **(D) true.**

**✅ Answer.** A, B, D

**🔍 Does it make sense?** Centre of mass: $\dfrac48=0.5$ m/s, energy $1$ J. $4-1=3$ J for the spring. ✓

**🩺 Where students slip.** "Energy is conserved, so extension = compression." The system now also moves as a whole.

</details>

---

<a id="a3"></a>
### A3 · Leaves the loop, lands at the lowest point

![A3 Leaves the loop, lands at the lowest point](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A small block slides from rest at height $H$ down a smooth track into a smooth vertical loop of radius $R$. It loses contact above the level of the centre, and its flight takes it exactly to the lowest point of the loop. Find $H/R$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** The block climbs inside the loop but is too slow. It leaves the track, flies like a projectile and comes down exactly at the lowest point.

**2. What do the words tell me?**

- "loses contact" → $N=0$: only gravity turns it
- "flight" → projectile from the leaving point
- "from rest at height $H$", smooth → energy

**3. What do I want, and what is my plan?**

- I want: $\dfrac HR$.
- **My strategy:** Let $\theta$ be the angle above the horizontal where it leaves, $s=\sin\theta$. Circle gives $v^2$, projectile gives $s$, energy gives $H$.

**4. Which idea, and why?** **Three tools in a row:** circle, projectile, energy. Each one covers one part of the motion.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

**Step 1.** Leaving, $N=0$: $mgs=\dfrac{mv^2}R$, so $v^2=gRs$.

**Step 2.** From the centre: position $(R\cos\theta,Rs)$, velocity $(-vs,v\cos\theta)$. To reach $x=0$: $t=\dfrac{R\cos\theta}{vs}$.

**Step 3.** Vertical: $-R-Rs=v\cos\theta\thinspace t-\tfrac12gt^2$. Put in $t$ and $v^2$, use $\cos^2\theta=(1-s)(1+s)$, cancel $R(1+s)$: $-1=\dfrac{1-s}s-\dfrac{1-s}{2s^3}$.

**Step 4.** This gives $2s^2+s-1=0$, so $s=\tfrac12$.

**Step 5.** Energy: $gH=\tfrac12v^2+gR(1+s)=\tfrac14gR+\tfrac32gR$. So $\dfrac HR=1.75$.

**✅ Answer.** $H/R = 1.75$

**🔍 Does it make sense?** It must lie between $1$ (centre height) and $2.5$ (full loop). ✓

**🩺 Where students slip.** Using $H=2.5R$, which is the condition to complete the loop.

</details>

---

<a id="a4"></a>
### A4 · Block on a movable wedge

![A4 Block on a movable wedge](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A $1$ kg block slides from rest, $0.6$ m high, down a smooth curved wedge of mass $3$ kg that is free to move on a smooth floor. The block leaves the wedge horizontally. Find both speeds and the work done by the normal force on the block.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** The block slides down and pushes the wedge backwards. Both end up moving in opposite directions.

**2. What do the words tell me?**

- "free to move on a smooth floor" → horizontal momentum is conserved
- "smooth" → total energy is conserved
- "work done by the normal force" → not zero, because the wedge moves

**3. What do I want, and what is my plan?**

- I want: $v$, $V$ and $W_N$.
- **My strategy:** Momentum and energy for both together. Then the energy balance of the block alone gives $W_N$.

**4. Which idea, and why?** **Momentum and energy together.** The normal force is internal: what the block loses, the wedge gets.

📖 **Not clear yet? Read:** [Lesson 13: Which tool? Force, energy or momentum](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

**Step 1.** Momentum: $1\cdot v=3V$.

**Step 2.** Energy: $1(10)(0.6)=6=\tfrac12v^2+\tfrac12(3)V^2=\tfrac23v^2$. So $v=3$, $V=1$ m/s.

**Step 3.** Block alone: $6+W_N=\tfrac12(1)(9)=4.5$, so $W_N=-1.5$ J.

**✅ Answer.** $3$ m/s, $1$ m/s, $W_N=-1.5$ J

**🔍 Does it make sense?** Wedge: $\tfrac12(3)(1)^2=1.5$ J. Exactly what the block lost. ✓

**🩺 Where students slip.** Writing $v=\sqrt{2gh}$. That needs a fixed wedge.

</details>

---

<a id="a5"></a>
### A5 · Pendulum and a peg

![A5 Pendulum and a peg](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A bob on a string of length $L$ is released from rest at $60°$ to the vertical. A peg is fixed a distance $d$ vertically below the support. Find the least $d$ for which the bob makes a full circle round the peg, and the tension just before and just after the string touches the peg in that case.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** The pendulum swings down. At the bottom the string catches a peg, and the bob goes on round the peg in a small circle.

**2. What do the words tell me?**

- string touches a peg → radius changes suddenly, speed does **not**
- "full circle round the peg" → $v^2\ge5gr$ with the small radius $r=L-d$
- "before and after" → same speed, two radii

**3. What do I want, and what is my plan?**

- I want: The least $d$ and two tensions.
- **My strategy:** Energy down to the bottom. Condition for the small circle. Then the circle equation twice.

**4. Which idea, and why?** **Energy and circle.** At the peg the string pulls perpendicular to the velocity, so no work is done.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

**Step 1.** $v^2=2gL(1-\cos60°)=gL$.

**Step 2.** $gL\ge5g(L-d)$, so $L-d\le\dfrac L5$ and $d\ge0.8L$.

**Step 3.** Before: $T=mg+\dfrac{mgL}L=2mg$.

**Step 4.** After: $T=mg+\dfrac{mgL}{L/5}=6mg$.

**✅ Answer.** $d=0.8L$; $2mg$ and $6mg$

**🔍 Does it make sense?** $6mg$ is the bottom tension of every circle that is **just** completed. ✓

**🩺 Where students slip.** Using the standard $d=0.6L$. That is for release from the horizontal.

</details>

---

<a id="a6"></a>
### A6 · Slack string through the support

![A6 Slack string through the support](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Advanced classic)* A bob hangs from a string of length $\ell$ and is given a horizontal speed $u$. The string goes slack and the bob then passes exactly through the point of support. Find $u$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** The bob swings up, the string becomes loose, the bob flies freely and passes through the nail that holds the string.

**2. What do the words tell me?**

- "goes slack" → $T=0$, only gravity turns it
- "passes through the point of support" → projectile hits the centre
- horizontal speed $u$ at the bottom → energy

**3. What do I want, and what is my plan?**

- I want: $u$ in terms of $g\ell$.
- **My strategy:** The same plan as in A3. Only the target is different: the centre, not the lowest point.

**4. Which idea, and why?** **Circle, projectile, energy**, in this order.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

**Step 1.** Slack: $v^2=g\ell s$ with $s=\sin\theta$.

**Step 2.** To the centre: $t=\dfrac{\ell\cos\theta}{vs}$ and $-\ell s=v\cos\theta\thinspace t-\tfrac12gt^2$.

**Step 3.** Put in: $-s=\dfrac{\cos^2\theta}s-\dfrac{\cos^2\theta}{2s^3}$. Multiply by $2s^3$: $2s^2(s^2+\cos^2\theta)=\cos^2\theta$.

**Step 4.** So $2s^2=1-s^2$ and $s=\dfrac1{\sqrt3}$.

**Step 5.** Energy: $u^2=v^2+2g\ell(1+s)=g\ell(2+3s)=(2+\sqrt3)g\ell$.

**✅ Answer.** $u=\sqrt{(2+\sqrt3)\thinspace g\ell}$

**🔍 Does it make sense?** $3.73\thinspace g\ell$ lies between $2g\ell$ and $5g\ell$, the range in which a string goes slack. ✓

**🩺 Where students slip.** Assuming the string goes slack at the top. There it would need $u=\sqrt{5g\ell}$ and would never go slack.

</details>

---

<a id="a7"></a>
### A7 · Best middle ball

![A7 Best middle ball](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Balls of mass $1$ kg, $M$ and $16$ kg are in a line at rest except the first, which moves towards the others. All collisions are head-on and elastic. Find $M$ so that the last ball gets the greatest speed, and the percentage of energy it then gets. Compare with no middle ball.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Ball 1 hits the middle ball, the middle ball hits the heavy one. The middle ball passes energy on.

**2. What do the words tell me?**

- "greatest speed of the last ball" → $v_3$ as a function of $M$, then the maximum
- elastic, target at rest → $v=\dfrac{2m_1}{m_1+m_2}u$, twice

**3. What do I want, and what is my plan?**

- I want: $M$, and two energy fractions.
- **My strategy:** Multiply both factors. Divide top and bottom by $M$, so that $M$ stands only below the line. Make this smallest.

**4. Which idea, and why?** **Elastic formula twice** and **AM–GM:** $M+\dfrac{16}M$ is smallest when both parts are equal.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

**Step 1.** $v_3=\dfrac2{1+M}\cdot\dfrac{2M}{M+16}u=\dfrac{4u}{M+\frac{16}M+17}$.

**Step 2.** $M=\dfrac{16}M$, so $M=4$ kg. Then $v_3=\dfrac{4u}{25}=0.16u$.

**Step 3.** Energy fraction: $\dfrac{16(0.16)^2}1=0.41$.

**Step 4.** Direct: $v=\dfrac{2u}{17}$, fraction $16\cdot\dfrac4{289}=0.22$.

**✅ Answer.** $M=4$ kg; $41\%$ (against $22\%$ directly)

**🔍 Does it make sense?** $4$ is the geometric mean of $1$ and $16$. ✓

**🩺 Where students slip.** Guessing the average mass. The best value is the geometric mean $\sqrt{m_1m_3}$.

</details>

---

<a id="a8"></a>
### A8 · Chain falling on a scale

![A8 Chain falling on a scale](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A uniform chain ($0.6$ kg, $1.2$ m) is held vertically with its lower end just touching a weighing scale, then released. Find the force on the scale when half the chain has landed, and the total heat produced.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** The chain falls link by link on the scale. The scale carries what lies there and also stops what arrives.

**2. What do the words tell me?**

- "force on the scale" while falling → weight of the landed part **plus** the stopping force
- "when half has landed" → $y=0.6$ m
- "total heat" → at the end everything is at rest

**3. What do I want, and what is my plan?**

- I want: The force at that moment, and the heat.
- **My strategy:** Speed of the arriving links → momentum per second → add the weight.

**4. Which idea, and why?** **Force = momentum per second** for the arriving links. Then energy for the heat.

📖 **Not clear yet? Read:** [Lesson 13: Which tool? Force, energy or momentum](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

**Step 1.** $\lambda=\dfrac{0.6}{1.2}=0.5$ kg/m. Arriving links have fallen $y$: $v^2=2gy$.

**Step 2.** Mass per second $=\lambda v$. Stopping force $=\lambda v\cdot v=2\lambda gy$.

**Step 3.** Weight on the scale: $\lambda gy$. Total: $3\lambda gy=3(0.5)(10)(0.6)=9$ N.

**Step 4.** Heat: the centre of mass falls $0.6$ m: $0.6(10)(0.6)=3.6$ J.

**✅ Answer.** $9$ N; $3.6$ J

**🔍 Does it make sense?** Three times the weight of the landed $0.3$ kg. ✓

**🩺 Where students slip.** Reading only the weight of the landed part ($3$ N).

</details>

---

<a id="a9"></a>
### A9 · Sand on a moving belt

![A9 Sand on a moving belt](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Sand falls vertically with negligible speed at $2$ kg/s on a belt moving at $3$ m/s. The belt also lifts the sand through a height of $5$ m. Find the motor power needed and the rate of heating.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Sand drops on a moving belt. It slides a little until it moves with the belt. The belt also carries it up.

**2. What do the words tell me?**

- "falls vertically" → no horizontal speed at the start
- "moving at $3$ m/s" → every second $2$ kg must be brought to $3$ m/s
- "rate of heating" → the sand slips at first

**3. What do I want, and what is my plan?**

- I want: Motor power and heat per second.
- **My strategy:** Force from momentum, then $P=Fv$. Compare with the kinetic energy gained. Add the lifting.

**4. Which idea, and why?** **Momentum first.** An energy equation alone would hide the heat.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

**Step 1.** $F=v\dfrac{dm}{dt}=3(2)=6$ N. Power $=6(3)=18$ W.

**Step 2.** Kinetic energy gained: $\tfrac12(2)(9)=9$ W. The other $9$ W are heat.

**Step 3.** Lifting: $2(10)(5)=100$ W.

**Step 4.** Motor: $100+18=118$ W.

**✅ Answer.** $118$ W; $9$ W of heat

**🔍 Does it make sense?** $100+9+9=118$. ✓

**🩺 Where students slip.** Using $\tfrac12v^2\thinspace dm/dt$ for the motor. Exactly half of the push is always lost.

</details>

---

<a id="a10"></a>
### A10 · Potential well with escape

![A10 Potential well with escape](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* A $1$ kg particle moves on $x>0$ with $U(x)=\dfrac{8}{x^2}-\dfrac{8}{x}$ J. It is released from rest at $x=\tfrac43$ m.<br>(A) $x=2$ m is a stable equilibrium.<br>(B) It oscillates between $\tfrac43$ m and $4$ m.<br>(C) Its maximum speed is $1$ m/s.<br>(D) It needs $2$ J more to escape to infinity.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A particle sits in a potential well. It is released from rest and swings to and fro.

**2. What do the words tell me?**

- "released from rest at $x=\tfrac43$" → $E=U(\tfrac43)$
- "oscillates between" → points with $U=E$
- "escape to infinity" → there $U=0$, so it needs $E\ge0$

**3. What do I want, and what is my plan?**

- I want: True or false for four statements.
- **My strategy:** Calculate $E$ and the lowest $U$. All four answers are comparisons of energies.

**4. Which idea, and why?** **Energy landscape:** $K=E-U$.

📖 **Not clear yet? Read:** [Lesson 8: The energy landscape](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

**Step 1.** $U'=-\dfrac{16}{x^3}+\dfrac8{x^2}=0$ at $x=2$. $U(2)=2-4=-2$ J, a valley. **(A) true.**

**Step 2.** $E=8\cdot\dfrac9{16}-8\cdot\dfrac34=4.5-6=-1.5$ J. $U=-1.5$: $3x^2-16x+16=0$, $x=\tfrac43$ and $4$. **(B) true.**

**Step 3.** $K_{max}=-1.5+2=0.5$ J, $v=1$ m/s. **(C) true.**

**Step 4.** To reach $E=0$ it needs $1.5$ J more. **(D) false.**

**✅ Answer.** A, B, C

**🔍 Does it make sense?** $U(4)=0.5-2=-1.5$ J. ✓

**🩺 Where students slip.** Measuring the escape energy from the bottom of the well instead of from the particle's own energy.

</details>

---

<a id="a11"></a>
### A11 · Largest deflection

![A11 Largest deflection](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A ball of mass $2m$ hits a ball of mass $m$ at rest. The collision is elastic but not head-on. Find the greatest angle through which the heavier ball can be deflected.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Ride with the centre of mass. There the heavy ball keeps its speed and may leave in **any** direction. Draw: lab velocity = $\vec v_{cm}$ + this vector.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Draw $\vec v_{cm}$ and a circle round its tip with radius $\tfrac13u$. The largest angle belongs to the tangent.

**Step 1.** $v_{cm}=\dfrac{2m\thinspace u}{3m}=\tfrac23u$.

**Step 2.** Heavy ball in the CM frame: $u-\tfrac23u=\tfrac13u$, before and after.

**Step 3.** Tangent to the circle: $\sin\theta_{max}=\dfrac{u/3}{2u/3}=\tfrac12$.

**Step 4.** $\theta_{max}=30°$.

**✅ Answer.** $30°$ (in general $\sin\theta_{max}=m_2/m_1$)

**🔍 Does it make sense?** A very light target would hardly turn it: $\sin\theta=\dfrac{m_2}{m_1}\to0$. ✓

**🩺 Where students slip.** Using the $90°$ rule. It is only for equal masses.

</details>

---

<a id="a12"></a>
### A12 · Block sliding on a free plank

![A12 Block sliding on a free plank](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Paragraph)* A $1$ kg block is given $6$ m/s on top of a $2$ kg plank at rest on a smooth floor. $\mu=0.4$ between them. Find (i) the final common speed, (ii) the least plank length so that the block does not fall off, (iii) the work done by friction on the block and on the plank.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Friction is internal. Which quantity is then conserved? And which distance belongs to the heat?

📖 **Not clear yet? Read:** [Lesson 12: Two bodies, one spring: split the energy](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Momentum → common speed. Lost energy $=\mu mg\times$ sliding distance. Work = change of $K$ for each.

**Step 1.** $1(6)=3v$, $v=2$ m/s.

**Step 2.** Lost: $\tfrac12(1)(36)-\tfrac12(3)(4)=12$ J.

**Step 3.** $0.4(1)(10)L=12$, so $L=3$ m.

**Step 4.** Block: $\tfrac12(4-36)=-16$ J. Plank: $\tfrac12(2)(4)=+4$ J.

**✅ Answer.** $2$ m/s; $3$ m; $-16$ J and $+4$ J

**🔍 Does it make sense?** $-16+4=-12$ J, the heat. ✓

**🩺 Where students slip.** Using the block's ground distance ($4$ m) in the heat equation.

</details>

---

<a id="a13"></a>
### A13 · Spring, pulley and hanging mass

![A13 Spring, pulley and hanging mass](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A $3$ kg block on a smooth table is tied to a wall by a spring ($k=100$ N/m) and, by a string over a light pulley, to a hanging $1$ kg block. The system is released with the spring unstretched. Find the maximum extension, the maximum speed and the string tension at maximum extension.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

At maximum extension two things are different: speed and acceleration. Which one is zero? Choose the tool for each question from this.

📖 **Not clear yet? Read:** [Lesson 5: Energy only changes its clothes](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Energy for the extension. Net force zero for the fastest point. Second law for the tension.

**Step 1.** $10x=50x^2$, so $x=0.2$ m.

**Step 2.** Fastest where $100x=10$, $x=0.1$: $\tfrac12(4)v^2=10(0.1)-50(0.01)=0.5$, $v=0.5$ m/s.

**Step 3.** At $x=0.2$: spring pulls with $20$ N, weight $10$ N. $a=\dfrac{20-10}4=2.5\ \mathrm{m/s^2}$, hanging block upward.

**Step 4.** $T-10=1(2.5)$, $T=12.5$ N.

**✅ Answer.** $20$ cm; $0.5$ m/s; $12.5$ N

**🔍 Does it make sense?** Spring and table block: $20-12.5=7.5=3(2.5)$. ✓

**🩺 Where students slip.** Putting $kx=mg$ for the maximum extension. That gives only the equilibrium point.

</details>

---

<a id="a14"></a>
### A14 · Matching: string or rod

![A14 Matching: string or rod](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* A $1$ kg bob at the lowest point is given speed $u$. Length $=1$ m, $g=10$. Match each case with what happens.

| Case | Outcome |
|---|---|
| (P) string, $u=4$ m/s | (1) At the top the force on the bob is $14$ N towards the centre |
| (Q) string, $u=6$ m/s | (2) It rises $0.8$ m |
| (R) string, $u=8$ m/s | (3) At the top the force on the bob is $7.75$ N away from the centre |
| (S) light rod, $u=6.5$ m/s | (4) It leaves the circle $\tfrac{23}{15}$ m above the lowest point |

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Before any calculation compare $u^2$ with $20$, $40$ and $50$. Which kind of motion does each case have?

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Sort the four cases with $2g\ell,4g\ell,5g\ell$. Then one short calculation for each.

**Step 1.** P: $16\lt 20$: swings to $h=\dfrac{16}{20}=0.8$ m → 2.

**Step 2.** Q: $20\lt 36\lt 50$: slack at $\sin\theta=\dfrac{36-20}{30}=\dfrac8{15}$. Height $1+\dfrac8{15}=\dfrac{23}{15}$ m → 4.

**Step 3.** R: $64\gt 50$: $v_{top}^2=64-40=24$. $T=24-10=14$ N → 1.

**Step 4.** S: $42.25\gt 40$: $v_{top}^2=2.25$. Needed inward $2.25$ N, gravity gives $10$. The rod pushes outward $7.75$ N → 3.

**✅ Answer.** P→2, Q→4, R→1, S→3

**🔍 Does it make sense?** Each number is used once. ✓

**🩺 Where students slip.** Using $5g\ell$ for a rod. A rod can push, so $4g\ell$ is enough.

</details>

---

<a id="a15"></a>
### A15 · Is the force conservative?

![A15 Is the force conservative?](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $\vec F_1 = y\thinspace \hat i+2x\thinspace \hat j$ and $\vec F_2 = 2xy\thinspace \hat i+x^2\thinspace \hat j$ (SI). A particle goes from $(0,0)$ to $(1,1)$.<br>(A) Work by $\vec F_1$ along $y=x$ is $1.5$ J.<br>(B) Work by $\vec F_1$ is the same along every path.<br>(C) Work by $\vec F_2$ is $1$ J along every path.<br>(D) For $\vec F_2$, $U=-x^2y$ + constant.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

There is a quick test for two dimensions: compare $\dfrac{\partial F_x}{\partial y}$ with $\dfrac{\partial F_y}{\partial x}$.

📖 **Not clear yet? Read:** [Lesson 4: Energy that waits: potential energy](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Test both forces first. Conservative: use $U$. Not conservative: integrate along the given path.

**Step 1.** $\vec F_1$ on $y=x$: $W=\displaystyle\int_0^1(x+2x)\thinspace dx=1.5$ J. **(A) true.**

**Step 2.** $\vec F_1$: derivatives $1$ and $2$, not equal. Along $x$ first, then up: $0+2=2$ J. **(B) false.**

**Step 3.** $\vec F_2$: both $2x$: conservative. $-\dfrac{\partial U}{\partial x}=2xy$ and $-\dfrac{\partial U}{\partial y}=x^2$ fit $U=-x^2y$. **(D) true.**

**Step 4.** $W=U(0,0)-U(1,1)=0+1=1$ J. **(C) true.**

**✅ Answer.** A, C, D

**🔍 Does it make sense?** $\vec F_2$ along $y=x$: $\int_0^1(2x^2+x^2)dx=1$ J. ✓

**🩺 Where students slip.** Testing one path and concluding the force is conservative.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Recap →](./05-formula-recap.md)
