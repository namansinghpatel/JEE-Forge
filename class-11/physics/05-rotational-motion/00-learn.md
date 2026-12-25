# Rotational Motion — Learn It Step by Step

> **Start here if the chapter is new for you.** From "why is the door handle far from the hinge?" to a JEE Advanced problem.
> You need only: $F=ma$, kinetic energy $\frac12mv^2$, momentum. Everything else is built here.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [One special point](#l1) 🎬
2. [Only outside forces can move it](#l2) 🎬
3. [Same angle, different speeds](#l3) 🎬
4. [What makes a body turn?](#l4) 🎬
5. [When nothing turns](#l5)
6. [What resists turning?](#l6) 🎬
7. [Rings, discs, rods: one idea instead of a table](#l7)
8. [The law of turning](#l8) 🎬
9. [Energy in a turning body](#l9)
10. [Rolling is moving plus turning](#l10) 🎬
11. [The race down the slope](#l11) 🎬
12. [The thing that stays: angular momentum](#l12) 🎬
13. [Putting it together: one rod, six questions](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. One special point

![1. One special point](./assets/learn/l1.webp)

🎬 **Moving picture.** A thrown stick with a heavy end tumbles. Only one point (red) flies a smooth curve like a small ball.

![Moving picture: throw](./assets/anim/throw.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Throw a hammer. It tumbles wildly, but **one point** flies a smooth curve, like a small ball.

Balance the hammer on one finger. It balances at the **same point**, near the heavy head.


**🤔 Think**

1. Two equal balls on a light stick balance in the **middle**.
2. Make one ball $3$ times as heavy. The balance point moves **towards it**.
3. How far? Like on a seesaw: mass × distance is equal on both sides.
4. $3$ kg and $1$ kg, $4$ m apart: $3\times1=1\times3$. So $1$ m from the heavy one.
5. It is an **average** of the places, in which every kilogram has one vote.

**⭐ Result**

This point is the **centre of mass**:
$$\boxed{x_{cm}=\frac{m_1x_1+m_2x_2}{m_1+m_2}}$$

**🔍 Test it**

- equal masses: the middle. Correct.
- one mass is tiny: the point sits on the big one. Correct.
- a ring: the average is the centre, where there is **no material**. That is allowed.

**⚠️ A common wrong idea**

"There is equal mass on both sides of it." No. Mass × **distance** is equal, not mass.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A cricket bat is cut into two pieces, exactly at its balance point. Do both pieces weigh the same?

*Answer:* No. The blade piece is heavier. Its mass is near the cut (short distance), the handle's mass is far away. Only mass × distance is equal.

**Step 1 (easy).** $2$ kg sit at $x=0$ and $3$ kg at $x=5$ m. Where is the centre of mass?

*Answer:* $x=\dfrac{2\cdot0+3\cdot5}{5}=\mathbf3$ **m**. Nearer to the $3$ kg, as it must be.

**Step 2 (medium).** Now add $5$ kg at $x=6$ m.

*Answer:* Trick: replace the first two by **one** mass of $5$ kg at $3$ m. Now two equal masses at $3$ m and $6$ m: the middle, $\mathbf{4.5}$ **m**.

**Step 3 (hard).** An L is made of three equal squares with side $a$ (one at the corner, one to the right, one above). Find its centre of mass, measured from the outer corner.

*Answer:* Replace each square by a point at its centre: $\left(\frac a2,\frac a2\right)$, $\left(\frac{3a}2,\frac a2\right)$, $\left(\frac a2,\frac{3a}2\right)$.

Average: $x=y=\dfrac{\frac12+\frac32+\frac12}3a=\mathbf{\dfrac{5a}6}$. The same trick solves every plate with a hole.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--two-masses-on-a-line) · [B2](./02-solved-numericals.md#b2--three-masses-on-a-triangle) · [M1](./02-solved-numericals.md#m1--disc-with-a-hole) · [P18](./03-practice.md#p18--uneven-rod)

---

<a id="l2"></a>
## 2. Only outside forces can move it

![2. Only outside forces can move it](./assets/learn/l2.webp)

🎬 **Moving picture.** The man walks to the right, the boat slides to the left. The red centre of mass of both stays where it is.

![Moving picture: boat](./assets/anim/boat.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Sit in a car and push the dashboard with all your strength. The car does not move. Stand outside and push: it moves. Why?

**🤔 Think**

1. You push the dashboard, the dashboard pushes **you** back (Newton's third law).
2. Both forces are **inside** the system "car + you". Together they are zero.
3. So inside forces can move the parts, but never the centre of mass.
4. Only a force from **outside** can do this.

**⭐ Result**

$$\boxed{F_{outside}=M\thinspace a_{cm}}$$

The whole body moves as if all mass sat in one point.

**A man walks on a boat** (no friction with the water): the centre of mass must stay. He goes right, so the boat goes left:
$$m\cdot\text{distance of man}=M\cdot\text{distance of boat}$$

**🔍 Test it**

A very heavy boat ($M$ huge) moves nearly zero. That is why a ship hardly moves when you walk on it.

**⚠️ A common wrong idea**

"No outside force, so the centre of mass is at rest." No. It **keeps its velocity**. It is at rest only if it was at rest before.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A firework shell bursts in the air. Where does the centre of mass of all pieces go?

*Answer:* It goes on along the old curve, as if nothing had happened (until the first piece hits the ground). The explosion is an inside force.

**Step 1 (easy).** A man ($50$ kg) walks $3$ m along a plank ($100$ kg) that lies on smooth ice. How far does the plank slide?

*Answer:* Man over the ice: $x$. Plank: $y$, the other way. $x+y=3$ and $50x=100y$.

So $x=2$ m, $y=\mathbf1$ **m**.

**Step 2 (medium).** Two skaters, $60$ kg and $40$ kg, stand $10$ m apart on smooth ice. They pull on a rope between them. Where do they meet?

*Answer:* They must meet at the centre of mass: $\dfrac{40\cdot10}{100}=\mathbf4$ **m** from the $60$ kg skater. It does not matter who pulls.

**Step 3 (hard).** A shell would land $100$ m away. At its highest point it bursts into two equal pieces. One falls straight down. Where does the other one land?

*Answer:* Highest point: above $50$ m. Piece 1 lands at $50$ m. Both pieces start without vertical speed, so they land at the same time, and then the centre of mass is at $100$ m.

$\dfrac{50+x}2=100$, so $x=\mathbf{150}$ **m**.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--velocity-of-the-centre-of-mass) · [M2](./02-solved-numericals.md#m2--walking-on-a-boat) · [M3](./02-solved-numericals.md#m3--shell-bursts-at-the-top) · [P37](./03-practice.md#p37--a-pole-falls-on-ice)

---

<a id="l3"></a>
## 3. Same angle, different speeds

![3. Same angle, different speeds](./assets/learn/l3.webp)

🎬 **Moving picture.** Both dots turn through the same angle in the same time. The outer one has the longer path, so it is faster.

![Moving picture: spin](./assets/anim/spin.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two children sit on a merry-go-round, one near the centre, one at the edge. Who is faster?


**🤔 Think**

1. Both need the **same time** for one round. They turn equally fast.
2. But the outer child has a **longer path**. He moves faster.
3. So for turning we do not count metres, we count the **angle**. It is the same for all points.
4. We measure it in **radian**: angle $=\dfrac{\text{arc}}{\text{radius}}$. A full round is $2\pi$.
5. So arc $=r\theta$. Divide by the time: speed $=r\times$ (angle per second).

**⭐ Result**

$$\boxed{v=r\omega}$$

| Moving | Turning | Link |
|---|---|---|
| distance $s$ | angle $\theta$ | $s=r\theta$ |
| speed $v$ | angular speed $\omega$ | $v=r\omega$ |
| acceleration $a$ | angular acceleration $\alpha$ | $a=r\alpha$ |

The old equations work again: $\omega=\omega_0+\alpha t$, $\theta=\omega_0t+\frac12\alpha t^2$, $\omega^2=\omega_0^2+2\alpha\theta$.

And every point also has the inward acceleration $\omega^2r$, because it goes in a circle.

**🔍 Test it**

At the centre $r=0$: speed zero. Correct, the middle of the merry-go-round stays in place.

**⚠️ A common wrong idea**

"The outer point turns faster." It **moves** faster. It **turns** just as fast.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two ants sit on a wheel at distance $r$ and $2r$. Compare their angular speeds, speeds and inward accelerations.

*Answer:* Angular speed $1:1$. Speed $1:2$. Inward acceleration $\omega^2r$: $1:2$. (With $\frac{v^2}r$ you get the same: $\frac11$ against $\frac42$.)

**Step 1 (easy).** A fan makes $300$ rounds per minute. Its blades are $0.5$ m long. How fast are the tips?

*Answer:* $300$ per minute $=5$ per second. $\omega=5\cdot2\pi=31.4$ rad/s. $v=0.5\cdot31.4=\mathbf{15.7}$ **m/s**.

**Step 2 (medium).** It is switched off and slows down evenly to rest in $10$ s. How many rounds does it still make?

*Answer:* Average speed: half of $5$ rounds per second. $2.5\cdot10=\mathbf{25}$ **rounds**. No formula needed.

**Step 3 (hard).** Another fan starts from rest with $\alpha=2$ rad/s². When is the inward acceleration of a tip ($r=0.5$ m) as large as the one along the circle? How large is the total then?

*Answer:* Along: $r\alpha$. Inward: $r\omega^2$. Equal when $\omega^2=\alpha=2$, so $\omega=1.41$ rad/s, $t=\dfrac\omega\alpha=\mathbf{0.71}$ **s**.

Each is $1$ m/s², at right angles: total $\mathbf{1.41}$ **m/s²**.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--stopping-a-wheel) · [B5](./02-solved-numericals.md#b5--point-on-the-rim) · [P2](./03-practice.md#p2--an-l-of-two-rods) · [A10](./02-solved-numericals.md#a10--points-on-a-rolling-disc)

---

<a id="l4"></a>
## 4. What makes a body turn?

![4. What makes a body turn?](./assets/learn/l4.webp)

🎬 **Moving picture.** The same force pushes a door at different places and in different directions. The bar shows its turning effect.

![Moving picture: door](./assets/anim/door.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Push a door at the handle: easy. Push it near the hinge: hard. Push it along the door, towards the hinge: nothing happens.


**🤔 Think**

1. Twice as far from the hinge: **half** the force is enough. So what counts is force × distance.
2. Why? For the same angle the far hand moves a longer distance. Less force × more distance = same work.
3. A slanted push: only the part **across** the door turns it, $F\sin\theta$. The part along the door only pulls at the hinge.
4. Another view: draw the line of the force. Measure how far it passes from the hinge. This is the **lever arm**.

**⭐ Result**

The turning effect is called **torque**:
$$\boxed{\tau=rF\sin\theta=F\times\text{lever arm}}$$

**🔍 Test it**

- push at the hinge, $r=0$: zero. Correct.
- push along the door, $\theta=0$: zero. Correct.

**⚠️ A common wrong idea**

"If the forces cancel, nothing happens." Turn a steering wheel: one hand up, the other down. The forces cancel, but the wheel **turns**. Force and torque are two different things.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a long spanner loosen a tight nut that a short one cannot?

*Answer:* Same force, longer lever arm, more torque. If it is not enough, put a pipe over the handle.

**Step 1 (easy).** A force of $20$ N acts at right angles on a door, $0.8$ m from the hinge. Find the torque. What if it acts at $30^\circ$ to the door?

*Answer:* $20\cdot0.8=\mathbf{16}$ **N m**. At $30^\circ$: half of it, $\mathbf8$ **N m**.

**Step 2 (medium).** Someone on the other side pushes back at right angles with $40$ N and the door stays at rest (against the $16$ N m). Where does he push?

*Answer:* $40\cdot r=16$, so $r=\mathbf{0.4}$ **m** from the hinge.

**Step 3 (hard).** Four equal forces $F$ act along the four sides of a square (side $a$), one after the other around it. Find the total force and the torque about the centre. And about a corner?

*Answer:* The forces cancel in pairs: total force **zero**. About the centre each has the lever arm $\frac a2$: $4\cdot F\frac a2=\mathbf{2Fa}$.

About a corner: two forces pass through it (zero), two have the arm $a$: again $\mathbf{2Fa}$. If the total force is zero, the torque is the same about **every** point.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--pushing-a-door) · [B7](./02-solved-numericals.md#b7--torque-as-a-cross-product) · [P3](./03-practice.md#p3--bomb-at-rest)

---

<a id="l5"></a>
## 5. When nothing turns

![5. When nothing turns](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A father ($60$ kg) and his child ($20$ kg) want to balance on a seesaw. Where must the father sit?


**🤔 Think**

1. The father wants to turn it to the left, the child to the right. Balance: both torques are equal.
2. $60\cdot1=20\cdot3$. The father sits $3$ times nearer.
3. The weight of a body itself? Put all of it at the **centre of mass**.
4. If a body does not turn, it does not turn about **any** point. So **you** may choose the point.
5. Clever choice: the point where an unknown force acts. Its arm is zero, and it drops out.

**⭐ Result**

$$\boxed{\sum F=0\quad\text{and}\quad\sum\tau=0}$$

**Example.** A plank ($20$ kg, $4$ m) lies on supports at both ends. A man ($60$ kg) stands $1$ m from the left end.

- about the left end: $N_R\cdot4=600\cdot1+200\cdot2$, so $N_R=250$ N
- up = down: $N_L=800-250=550$ N

**🔍 Test it**

The man stands nearer to the left, so the left support carries more. Correct.

**⚠️ A common wrong idea**

"The total force is zero, so the body is in balance." Only half of the truth. The torque must be zero, too.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You carry a heavy bucket in the right hand. Why do you lean to the left?

*Answer:* The centre of mass of you + bucket must stay above your feet. If not, the weight has a torque about your feet and you topple.

**Step 1 (easy).** A child of $30$ kg sits $2$ m from the middle of a seesaw. Where must a child of $40$ kg sit?

*Answer:* $30\cdot2=40\cdot x$: $x=\mathbf{1.5}$ **m** on the other side.

**Step 2 (medium).** A plank ($20$ kg, $4$ m long) lies on supports at $0$ and at $3$ m. How far beyond the second support can a $60$ kg man walk?

*Answer:* At the last moment the plank leaves the left support: $N_L=0$. Turn about the second support: plank ($1$ m to the left) against man.

$20\cdot1=60\cdot x$: $x=\mathbf{0.33}$ **m**.

**Step 3 (hard).** A ladder leans at $45^\circ$ against a **smooth** wall. How large must the friction coefficient of the floor be?

*Answer:* Point: the foot. Friction and normal force of the floor drop out.

Weight: $Mg\cdot\frac L2\cos45^\circ$. Wall: $N\cdot L\sin45^\circ$. So $N=\frac{Mg}2$.

Sideways: friction $=N=\frac{Mg}2$. Up: floor $=Mg$. So $\mu\ge\mathbf{0.5}$.

</details>

🎯 **More of this kind:** [P11](./03-practice.md#p11--see-saw) · [M13](./02-solved-numericals.md#m13--ladder-on-a-smooth-wall) · [M15](./02-solved-numericals.md#m15--beam-on-two-supports) · [A9](./02-solved-numericals.md#a9--slide-or-topple) · [A14](./02-solved-numericals.md#a14--ladder-that-loses-the-wall)

---

<a id="l6"></a>
## 6. What resists turning?

![6. What resists turning?](./assets/learn/l6.webp)

🎬 **Moving picture.** Same weights, same turning effect. With the weights near the middle the stick starts turning much faster.

![Moving picture: twist](./assets/anim/twist.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hold a stick with two weights near your hand and twist it to and fro. Now slide the weights to the ends. **Same mass**, but much harder. Why?


**🤔 Think**

1. A weight twice as far out must move **twice as fast** for the same turning ($v=r\omega$).
2. Energy goes with speed squared. So it needs **four times** the energy.
3. In symbols: $\frac12mv^2=\frac12m(r\omega)^2=\frac12(mr^2)\omega^2$.
4. Compare with $\frac12mv^2$. Where $m$ stood, there is now $mr^2$.

**⭐ Result**

The "mass for turning" is the **moment of inertia**:
$$\boxed{I=m_1r_1^2+m_2r_2^2+\dots}$$

$r$ is the distance from the **axis**.

**🔍 Test it**

- a weight on the axis, $r=0$: it costs nothing to turn. Correct.
- all weights twice as far: $I$ is $4$ times larger.

**⚠️ A common wrong idea**

"$I$ belongs to the body, like its mass." No. It belongs to body **and axis**. Another axis, another $I$. But it does not depend on how fast the body turns.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A tightrope walker carries a very long pole. How does it help?

*Answer:* Its mass is far away from the rope: a huge $I$. If he starts to tip, he turns very slowly and has time to correct it.

**Step 1 (easy).** Two balls of $1$ kg sit at the ends of a light stick of $1$ m. Axis: the middle. Find $I$. Then move both balls half way in.

*Answer:* $2\cdot1\cdot0.5^2=\mathbf{0.5}$ **kg m²**. Half way in: $2\cdot1\cdot0.25^2=\mathbf{0.125}$ **kg m²**, a quarter.

**Step 2 (medium).** Same stick, balls at the ends. Now the axis goes through one of the balls.

*Answer:* One ball has $r=0$, the other $r=1$ m: $I=\mathbf1$ **kg m²**. Twice as much as about the middle.

**Step 3 (hard).** Three equal masses $m$ sit at the corners of a triangle with equal sides $a$. Find $I$ (a) about the axis through the centre, at right angles to the triangle (b) about one side.

*Answer:* (a) Distance from the centre to a corner: $\frac a{\sqrt3}$. $I=3m\frac{a^2}3=\mathbf{ma^2}$.

(b) Two masses lie on the axis. The third is at the height $\frac{\sqrt3}2a$: $I=\mathbf{\frac34ma^2}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--four-masses-on-a-square) · [P4](./03-practice.md#p4--speed-at-the-equator) · [P16](./03-practice.md#p16--plate-with-a-missing-quarter)

---

<a id="l7"></a>
## 7. Rings, discs, rods: one idea instead of a table

![7. Rings, discs, rods: one idea instead of a table](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ring and a disc have the same mass and the same radius. Which one is harder to spin up?


**🤔 Think**

1. **Ring:** every bit sits at the distance $R$. So $I=MR^2$.
2. **Disc:** many bits sit nearer to the axis. So $I$ must be **less** than $MR^2$.
3. In general $I=M\times$ **average of** $r^2$. This one idea replaces the table.
4. Disc: more material lies outside than inside. The average of $r^2$ becomes $\frac{R^2}2$.
5. Rod, axis at its end: the average of $x^2$ from $0$ to $L$ is $\frac{L^2}3$.

**⭐ Result**


| Body, axis | Average of $r^2$ | $I$ |
|---|---|---|
| ring, centre | $R^2$ | $MR^2$ |
| disc, centre | $\frac12R^2$ | $\frac12MR^2$ |
| solid ball, centre | $\frac25R^2$ | $\frac25MR^2$ |
| hollow ball, centre | $\frac23R^2$ | $\frac23MR^2$ |
| rod, end | $\frac13L^2$ | $\frac13ML^2$ |
| rod, middle | $\frac1{12}L^2$ | $\frac1{12}ML^2$ |

**Another, parallel axis.** Turning about a far axis is two things at once: the centre of mass goes round ($Md^2$) and the body turns about it ($I_{cm}$):
$$\boxed{I=I_{cm}+Md^2}$$

**🔍 Test it**

Rod: from the middle to the end, $d=\frac L2$: $\frac1{12}+\frac14=\frac13$. Correct!

**⚠️ A common wrong idea**

Going from **any** axis to another with $+Md^2$. No. You must start at the axis through the **centre of mass**.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A solid ball and a hollow ball have the same mass and radius. Which has the larger $I$, and why?

*Answer:* The hollow one. All its mass sits far out, at the surface. The solid ball has much mass near the axis.

**Step 1 (easy).** A disc has $2$ kg and a radius of $0.3$ m. Find $I$ about its centre.

*Answer:* $\frac12\cdot2\cdot0.09=\mathbf{0.09}$ **kg m²**.

**Step 2 (medium).** The same disc is nailed to a wall at its rim and swings in its own plane. Find $I$ about the nail.

*Answer:* $d=R$: $\frac12MR^2+MR^2=\frac32MR^2=\mathbf{0.27}$ **kg m²**, three times as much.

**Step 3 (hard).** From a disc ($M$, $R$) a round hole of radius $\frac R2$ is cut, touching the rim. Find $I$ of the rest about the old centre.

*Answer:* The piece cut out: area $\frac14$, so mass $\frac M4$. Its $I$ about the old centre ($d=\frac R2$):

$\frac12\cdot\frac M4\cdot\frac{R^2}4+\frac M4\cdot\frac{R^2}4=\frac3{32}MR^2$.

Rest: $\frac12-\frac3{32}=\frac{13}{32}$. So $I=\mathbf{\frac{13}{32}MR^2}$. "Whole minus hole", always about the **same** axis.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--parallel-axis-for-a-rod) · [B10](./02-solved-numericals.md#b10--two-tangents-to-a-disc) · [P39](./03-practice.md#p39--wire-square) · [A13](./02-solved-numericals.md#a13--moment-of-inertia-with-a-hole)

---

<a id="l8"></a>
## 8. The law of turning

![8. The law of turning](./assets/learn/l8.webp)

🎬 **Moving picture.** Two buckets start together. One falls freely, the other must also turn a heavy roller.

![Moving picture: bucket](./assets/anim/bucket.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A bucket falls into a well. Its rope is wound around a heavy wooden roller. It falls **slower** than a free stone. How much slower?


**🤔 Think**

1. One small mass on a circle: $F=ma$. Put $a=r\alpha$ and multiply by $r$: $Fr=mr^2\alpha$.
2. Left: torque. Right: moment of inertia. So we get Newton's law for turning.
3. Bucket: $mg-T=ma$. The rope holds it back.
4. Roller: the rope turns it: $TR=I\alpha$.
5. Link: the rope does not slip: $a=R\alpha$. So $T=\frac I{R^2}a$.

**⭐ Result**

$$\boxed{\tau=I\alpha}$$

For the bucket: $a=\dfrac{mg}{m+\frac I{R^2}}$. The roller acts like an **extra mass** $\frac I{R^2}$ (for a disc: $\frac M2$).

**Recipe:** one equation for each body that moves, one for each body that turns, one for each rope ($a=R\alpha$).

**🔍 Test it**

- roller without mass: $a=g$, free fall. Correct.
- very heavy roller: $a$ nearly zero. Correct.

**⚠️ A common wrong idea**

"The rope pulls with $mg$." Then the bucket would not speed up at all. $T$ is **less** than $mg$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two weights hang on both sides of a **heavy** pulley. Is the rope force the same on both sides?

*Answer:* No. If both were equal, the pulley would feel no torque and could not speed up. The difference turns the pulley.

**Step 1 (easy).** Bucket $2$ kg, roller a solid cylinder of $4$ kg. Find $a$ and $T$ ($g=10$).

*Answer:* Extra mass $\frac42=2$ kg. $a=\dfrac{20}{2+2}=\mathbf5$ **m/s²**. $T=2(10-5)=\mathbf{10}$ **N**.

**Step 2 (medium).** Now nobody hangs a bucket. You pull the rope by hand with $20$ N, exactly the weight of the bucket. Find $a$ of the rope.

*Answer:* Now $T=20$ N. $a=\dfrac{20}2=\mathbf{10}$ **m/s²**, twice as much. A pull of $20$ N and a weight of $20$ N are **not** the same: the weight must also speed up itself.

**Step 3 (hard).** $3$ kg and $1$ kg hang on both sides of a solid pulley of $4$ kg. Find $a$ and both rope forces.

*Answer:* Driving force: $20$ N. Mass to speed up: $3+1+\frac42=6$ kg. $a=\mathbf{3.33}$ **m/s²**.

$T_1=3(10-3.33)=\mathbf{20}$ **N**, $T_2=1(10+3.33)=\mathbf{13.3}$ **N**.

Check: $T_1-T_2=6.7$ N $=\frac42\cdot3.33$. Correct.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--torque-on-a-flywheel) · [M4](./02-solved-numericals.md#m4--block-on-a-heavy-pulley) · [M5](./02-solved-numericals.md#m5--atwood-machine-real-pulley) · [M11](./02-solved-numericals.md#m11--unwinding-cylinder) · [A8](./02-solved-numericals.md#a8--cylinder-pulled-by-a-falling-block)

---

<a id="l9"></a>
## 9. Energy in a turning body

![9. Energy in a turning body](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A potter gives his heavy wheel a push. It keeps turning for a long time while he works. Where is the energy stored?

**🤔 Think**

1. Every bit of the wheel moves, so every bit has $\frac12mv^2$.
2. Put $v=r\omega$ and add all bits: $\frac12(m_1r_1^2+m_2r_2^2+\dots)\omega^2$.
3. The bracket is $I$.
4. Work: force × distance $=F\cdot r\theta=\tau\theta$. Power: $\tau\omega$.

**⭐ Result**

$$\boxed{K=\frac12I\omega^2,\qquad W=\tau\theta}$$

**Example: a rod falls.** Hinged at one end, let go from the horizontal.

- the centre of mass falls by $\frac L2$: energy $Mg\frac L2$
- $Mg\frac L2=\frac12\cdot\frac{ML^2}3\omega^2$, so $\omega=\sqrt{\frac{3g}L}$
- speed of the end: $v=L\omega=\sqrt{3gL}$

**🔍 Test it**

A stone that falls the same height $L$ has only $\sqrt{2gL}$. The end of the rod is **faster than a free stone**! The rest of the rod pulls it along.

**⚠️ A common wrong idea**

Using $\frac12Mv^2$ with the speed of the end. Different parts have different speeds. Use $\frac12I\omega^2$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A ring and a disc have equal mass and radius and turn equally fast. Which one stores more energy?

*Answer:* The ring, twice as much ($I=MR^2$ against $\frac12MR^2$). That is why flywheels have a heavy rim.

**Step 1 (easy).** A solid disc ($10$ kg, $R=0.2$ m) turns with $50$ rad/s. Find its energy.

*Answer:* $I=\frac12\cdot10\cdot0.04=0.2$. $K=\frac12\cdot0.2\cdot2500=\mathbf{250}$ **J**.

**Step 2 (medium).** A brake with a torque of $5$ N m stops it. How many rounds does it still make?

*Answer:* $\tau\theta=250$: $\theta=50$ rad $=\mathbf8$ **rounds** (about).

**Step 3 (hard).** The bucket from the last lesson ($2$ kg, roller $4$ kg) falls $5$ m. Find its speed with **energy**, and compare.

*Answer:* $mgh=\frac12mv^2+\frac12\cdot\frac M2v^2$: $100=\frac12\cdot4\cdot v^2$. $v=\mathbf{7.1}$ **m/s**.

With $a=5$: $v^2=2\cdot5\cdot5=50$. The same. Energy is shorter when nobody asks for the time or the rope force.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--power-of-a-motor) · [M7](./02-solved-numericals.md#m7--a-rod-swings-down) · [P5](./03-practice.md#p5--angle-as-a-function-of-time)

---

<a id="l10"></a>
## 10. Rolling is moving plus turning

![10. Rolling is moving plus turning](./assets/learn/l10.webp)

🎬 **Moving picture.** A rolling wheel. The red point draws a curve. Whenever it touches the ground, its speed is zero.

![Moving picture: roll](./assets/anim/roll.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Look at the track of a bicycle tyre on wet ground. The pattern is **clear**, not smeared. So the point that touches the ground does not slide. It stands still for a moment!


**🤔 Think**

1. **Moving:** all points go forward with $v$.
2. **Turning:** the rim goes round with $R\omega$. The top goes forward, the bottom backward.
3. **Add both.** Bottom: $v-R\omega$. This must be zero, because it does not slide.
4. So $v=R\omega$. Top: $v+v=2v$.

**⭐ Result**

$$\boxed{\text{rolling without sliding: }v=R\omega}$$

Energy = moving + turning:
$$K=\frac12Mv^2+\frac12I\omega^2$$

**Short cut:** at each moment the wheel turns about the **contact point**. Speed of any point $=\omega\times$ its distance from the contact point.

**🔍 Test it**

Top: distance $2R$, speed $2R\omega=2v$. Centre: distance $R$, speed $v$. Correct.

**⚠️ A common wrong idea**

"All points of the rim have the same speed." Seen from the axle: yes. Seen from the road: no, from $0$ at the bottom to $2v$ at the top.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a photo of a passing bicycle show the lower spokes sharp and the upper ones blurred?

*Answer:* Near the ground the speed is nearly zero, at the top it is twice the speed of the bicycle.

**Step 1 (easy).** A wheel ($R=0.3$ m) rolls with $6$ m/s. Find $\omega$ and the speed of the top point.

*Answer:* $\omega=\frac6{0.3}=\mathbf{20}$ **rad/s**. Top: $\mathbf{12}$ **m/s**.

**Step 2 (medium).** How fast is the foremost point of the rim (at the height of the axle)?

*Answer:* Forward $6$ (moving) and down $6$ (turning), at right angles: $6\sqrt2=\mathbf{8.5}$ **m/s**. Or: distance from the contact point $R\sqrt2$.

**Step 3 (hard).** Which points of the rim have exactly the speed of the axle, $6$ m/s?

*Answer:* Distance from the contact point must be $R$. Together with the centre this makes a triangle with equal sides. So $60^\circ$ from the lowest point, on **both** sides, at the height $\mathbf{\frac R2}$.

</details>

🎯 **More of this kind:** [P34](./03-practice.md#p34--pull-at-the-centre) · [A10](./02-solved-numericals.md#a10--points-on-a-rolling-disc) · [B15](./02-solved-numericals.md#b15--rolling-sphere)

---

<a id="l11"></a>
## 11. The race down the slope

![11. The race down the slope](./assets/learn/l11.webp)

🎬 **Moving picture.** A solid ball, a disc and a ring start together (computed motion). The ball wins, the ring is last.

![Moving picture: race](./assets/anim/race.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Let a solid ball, a disc and a ring roll down a slope together. Guess: who wins? Does the heavier one win? The larger one?


**🤔 Think**

1. All fall the same height. Each kilogram gets the same energy.
2. This energy is **shared**: a part for moving, a part for turning.
3. The ring has all its mass outside. Turning costs it **half** of the energy. Little is left for moving.
4. The ball needs least for turning, so it is fastest.
5. Mass and radius cancel. Only the **shape** counts, by $\beta=\frac I{MR^2}$.

**⭐ Result**

$Mgh=\frac12Mv^2(1+\beta)$ gives
$$\boxed{v=\sqrt{\frac{2gh}{1+\beta}},\qquad a=\frac{g\sin\theta}{1+\beta}}$$

| | block, slides without friction | ball | disc | ring |
|---|---|---|---|---|
| $\beta$ | $0$ | $\frac25$ | $\frac12$ | $1$ |

**What does friction do?** It pulls uphill at the rim and **makes the body turn**. The contact point does not slide, so friction does **no work** and makes no heat.

**🔍 Test it**

$\beta=0$: $v=\sqrt{2gh}$, like a sliding block. Correct.

**⚠️ A common wrong idea**

"Friction always slows and wastes energy." In rolling it only moves energy from moving to turning. Without friction a ball would not roll at all, it would **slide**.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The same race on a perfectly **smooth** slope: who wins?

*Answer:* Nobody. Without friction nothing turns. All slide with $a=g\sin\theta$ and arrive together, faster than before.

**Step 1 (easy).** A disc rolls down from a height of $3$ m. Find its speed ($g=10$).

*Answer:* $v=\sqrt{\dfrac{2\cdot10\cdot3}{1.5}}=\sqrt{40}=\mathbf{6.3}$ **m/s**.

**Step 2 (medium).** A ring rolls down a slope of $30^\circ$. Find $a$. Which friction coefficient is needed?

*Answer:* $a=\dfrac{10\cdot0.5}2=\mathbf{2.5}$ **m/s²**.

$Mg\sin\theta-f=Ma$: $f=2.5M$. $N=Mg\cos\theta=8.66M$. So $\mu\ge\dfrac{2.5}{8.66}=\mathbf{0.29}$.

**Step 3 (hard).** A solid ball rolls down from the height $h$ on a rough slope. Then it goes up a perfectly **smooth** slope. How high does it get?

*Answer:* At the bottom: moving part $\frac12Mv^2=\frac{Mgh}{1.4}=\frac57Mgh$, turning part $\frac27Mgh$.

On the smooth slope nothing can stop the turning. It goes on spinning and keeps its $\frac27$. Only the moving part becomes height: $\mathbf{\frac57h}$.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--rolling-down-a-slope) · [M8](./02-solved-numericals.md#m8--the-race-down-the-slope) · [A7](./02-solved-numericals.md#a7--sphere-on-a-loop) · [A12](./02-solved-numericals.md#a12--matching-the-race) · [P44](./03-practice.md#p44--rolling-off-a-globe)

---

<a id="l12"></a>
## 12. The thing that stays: angular momentum

![12. The thing that stays: angular momentum](./assets/learn/l12.webp)

🎬 **Moving picture.** Arms in: smaller moment of inertia, faster turning. The product stays the same, the energy grows.

![Moving picture: skater](./assets/anim/skater.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Sit on a turning chair with arms stretched out and a bottle in each hand. Pull your arms in. You turn **faster**, although nobody pushed. Why?


**🤔 Think**

1. A force changes the momentum $mv$. No outside force: it stays.
2. A torque changes something, too. For one mass on a circle: $mv\cdot r=mr^2\omega$.
3. For a whole body: $I\omega$. This is **angular momentum** $L$.
4. Your arms pull **inside** the system. Inside torques cancel. So $L$ stays.
5. $I$ becomes smaller, so $\omega$ must become larger.

**⭐ Result**

$$\boxed{L=I\omega,\qquad\tau_{outside}=\frac{dL}{dt}}$$

No outside torque: $I_1\omega_1=I_2\omega_2$.

**🔍 Test it**

$I$ becomes half: $\omega$ doubles. Energy $\frac12I\omega^2$: $\frac12\cdot4=2$ times. Correct? Yes: your muscles did work when they pulled the bottles in.

**⚠️ A common wrong idea**

"$L$ stays, so the energy stays." No. Check the energy separately. It grows (arms in) or shrinks (something lands on the disc and rubs).

Also: a body on a **straight** line has angular momentum about a point beside the line: $mv\times$ distance of the line.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A planet moves on a long ellipse. Where is it fastest, and why does it have to be so?

*Answer:* Nearest to the Sun. The Sun pulls exactly towards itself: no torque about the Sun. So $mvr$ stays (at the nearest and farthest point): small $r$, large $v$. This is Kepler's second law.

**Step 1 (easy).** A skater turns $2$ times per second with $I=4$ kg m². She pulls her arms in: $I=1.6$ kg m². How fast now?

*Answer:* $4\cdot2=1.6\cdot x$: $x=\mathbf5$ **rounds per second**.

**Step 2 (medium).** A disc ($2$ kg, $R=0.5$ m) turns with $12$ rad/s. A lump of clay ($0.5$ kg) falls straight down on its rim and sticks. Find the new $\omega$ and the lost energy.

*Answer:* $I=0.25$. Clay adds $0.5\cdot0.25=0.125$. $0.25\cdot12=0.375\omega$: $\omega=\mathbf8$ **rad/s**.

Energy: $18$ J before, $12$ J after: $\mathbf6$ **J** became heat.

**Step 3 (hard).** A rod ($3$ kg, $2$ m) hangs from a hinge at its top. Clay ($1$ kg) flies in horizontally with $6$ m/s, hits the lower end and sticks. Find $\omega$.

*Answer:* The hinge pushes during the hit, so momentum is **not** kept. But the hinge has no arm about itself: $L$ about the hinge **is** kept.

Before: $1\cdot6\cdot2=12$. After: $I=\frac13\cdot3\cdot4+1\cdot4=8$. $\omega=\mathbf{1.5}$ **rad/s**.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--skater) · [B14](./02-solved-numericals.md#b14--moving-in-a-straight-line) · [M9](./02-solved-numericals.md#m9--ring-dropped-on-a-disc) · [M10](./02-solved-numericals.md#m10--walking-to-the-centre) · [A11](./02-solved-numericals.md#a11--what-is-conserved) · [A15](./02-solved-numericals.md#a15--two-discs-rub-at-their-rims) · [P43](./03-practice.md#p43--skaters-on-a-rope)

---

<a id="l13"></a>
## 13. Putting it together: one rod, six questions

![13. Putting it together: one rod, six questions](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hard problems look new, but they are made of the same few tools. The art is to choose the right tool for each part.

| The question asks for | Tool |
|---|---|
| angular acceleration, rope force, at one moment | $\tau=I\alpha$ |
| speed after a height or an angle | energy |
| just after a hit, or when the shape changes | $L$ stays |
| force at a hinge | $F=Ma_{cm}$ |
| rolling | $v=R\omega$, energy |


**🤔 Think**

**The problem.** A rod ($M=3$ kg, $L=1$ m) is hinged at one end and let go from the horizontal. At the bottom its end hits a lump of clay ($m=1$ kg) at rest, which sticks. ($g=10$, $I=\frac13ML^2=1$ kg m²)

1. **Angular acceleration at the start?** Tool: torque. $Mg\frac L2=I\alpha$: $\alpha=15$ rad/s².
2. **Force of the hinge at the start?** Tool: $F=Ma_{cm}$. $a_{cm}=\alpha\frac L2=7.5$. $30-F=3\cdot7.5$: $F=7.5$ N, only a quarter of the weight.
3. **$\omega$ at the bottom?** Tool: energy. $15=\frac12\cdot1\cdot\omega^2$: $\omega=5.48$ rad/s.
4. **Force of the hinge at the bottom?** Tool: $F=Ma_{cm}$, now inward: $\omega^2\frac L2=15$. $F-30=3\cdot15$: $F=75$ N.
5. **$\omega$ just after the hit?** Tool: $L$ about the hinge. $1\cdot5.48=(1+1)\omega'$: $\omega'=2.74$ rad/s.
6. **How far does it swing up?** Tool: energy again. $\frac12\cdot2\cdot2.74^2=7.5$ J $=(30\cdot0.5+10\cdot1)(1-\cos\varphi)$: $\cos\varphi=0.7$, $\varphi=46^\circ$.

**⭐ Result**

Cut every long problem into **processes** (swing: energy) and **events** (hit: angular momentum). Never use energy through a hit where something sticks.

**🔍 Test it**

Energy before the hit $15$ J, after it $7.5$ J. Half is lost as heat. So energy from start to end would have given a wrong answer.

**⚠️ A common wrong idea**

"Momentum is always kept in a hit." Not if a hinge holds the body. Use $L$ about the hinge.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the hinge force missing in question 1, although it is a large unknown force?

*Answer:* We took the torque about the hinge. There its arm is zero. This is also the reason why the torque equation can never give you the hinge force.

**Step 1 (easy).** The clay does not stick but the hit is perfectly **elastic**. Find the speed of the clay just after it. (Same rod, same clay.)

*Answer:* $L$: $1\cdot5.48=1\cdot\omega'+1\cdot v\cdot1$. Elastic: separation = approach: $v-\omega'\cdot1=5.48$.

So $v=\mathbf{5.48}$ **m/s** and $\omega'=0$: the rod stops dead! Here $I=mL^2$, like two equal balls.

**Step 2 (medium).** The rod is not hinged. It lies at rest on smooth ice. Clay ($1$ kg, $8$ m/s) hits one end at right angles and sticks. Find the speed of the centre of mass.

*Answer:* No hinge, no outside force: momentum **is** kept. $1\cdot8=4\cdot v$: $v=\mathbf2$ **m/s**.

**Step 3 (hard).** And its angular speed?

*Answer:* New centre of mass: $\frac{1\cdot0.5}{4}=0.125$ m from the middle, towards the clay.

$I$ about it: rod $\frac1{12}\cdot3+3\cdot0.125^2=0.297$, clay $1\cdot0.375^2=0.141$. Sum $0.4375$.

$L$ about it: $1\cdot8\cdot0.375=3$. $\omega=\dfrac3{0.4375}=\mathbf{6.9}$ **rad/s**. This is a full JEE Advanced problem, and you used only three tools.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--hinged-rod-force-at-the-hinge) · [A5](./02-solved-numericals.md#a5--clay-on-a-hanging-rod) · [A2](./02-solved-numericals.md#a2--particle-sticks-to-a-free-rod) · [A6](./02-solved-numericals.md#a6--the-sweet-spot) · [A3](./02-solved-numericals.md#a3--pulling-a-spool) · [A4](./02-solved-numericals.md#a4--ball-with-backspin)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
