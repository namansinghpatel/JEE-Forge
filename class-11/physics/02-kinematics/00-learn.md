# Kinematics — Learn It Step by Step

> **Start here if the chapter is new for you.** From "how far did you walk?" to rivers, slopes and chases.
> You need only: plus, minus, the Pythagoras theorem and sin, cos, tan. We take $g=10\ \mathrm{m/s^2}$ in all problems here.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [How far did you go, and where are you now?](#l1) 🎬
2. [How fast, right now?](#l2) 🎬
3. [Changing the velocity: acceleration](#l3) 🎬
4. [Reading motion from a graph](#l4) 🎬
5. [The three equations, made from one picture](#l5)
6. [Up and down again: free fall](#l6) 🎬
7. [Two motions at the same time](#l7) 🎬
8. [Throwing far: the projectile](#l8) 🎬
9. [Sit on the other one: relative velocity](#l9) 🎬
10. [River and rain](#l10) 🎬
11. [When the acceleration changes](#l11)
12. [Tied together: ropes, ladders and meeting ships](#l12) 🎬
13. [Turn your paper: choose good axes](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. How far did you go, and where are you now?

![1. How far did you go, and where are you now?](./assets/learn/l1.webp)

🎬 **Moving picture.** The walker's path gets longer and longer. The arrow from the start to him grows, shrinks and vanishes.

![Moving picture: walk](./assets/anim/walk.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You walk $3$ km east, then $4$ km north. Your legs say $7$ km. But a bird flying home from you needs only $5$ km. Both are right!


**🤔 Think**

1. Two different questions: how long is the **path**, and how far is it from **start to end**?
2. The path only gets longer. It has no direction: **distance**.
3. The straight arrow from start to end has a length **and** a direction: **displacement**.
4. East and north are independent. So split an arrow into an east part and a north part, add the parts, and join them again with Pythagoras.

**⭐ Result**

$$\boxed{\text{distance}\ge|\text{displacement}|}$$

An arrow of length $A$ at angle $\theta$ to the $x$ direction: $A_x=A\cos\theta$, $A_y=A\sin\theta$. Add $x$ parts with $x$ parts, $y$ parts with $y$ parts.

**🔍 Test it**

Walk one full round of a park: distance = one round, displacement = $0$. You are where you started. Correct.

**⚠️ A common wrong idea**

"$3$ and $4$ always give $7$." For arrows the **angle** counts: same direction $7$, opposite $1$, right angle $5$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When are distance and displacement equal?

*Answer:* Only if you go along a straight line and never turn back.

**Step 1 (easy).** A lift goes $8$ floors up and then $3$ floors down. Distance and displacement?

*Answer:* Distance $8+3=\mathbf{11}$ floors. Displacement $+8-3=\mathbf{+5}$ floors (up).

**Step 2 (medium).** You walk a quarter of a circle of radius $14$ m. Find both.

*Answer:* Distance: $\frac14\cdot2\pi\cdot14=\mathbf{22}$ **m**. Displacement: start and end are two radii at a right angle: $14\sqrt2=\mathbf{19.8}$ **m**.

**Step 3 (hard).** You go $5$ m east, then $5\sqrt2$ m north-east, then $5$ m north. How far are you from the start, and in which direction?

*Answer:* East parts: $5+5\sqrt2\cos45^\circ+0=10$. North parts: $0+5+5=10$.

$\sqrt{10^2+10^2}=\mathbf{14.1}$ **m**, exactly **north-east**. The path was $17.1$ m.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--half-a-circle) · [P2](./03-practice.md#p2--sum-and-difference) · [P3](./03-practice.md#p3--two-and-a-half-laps) · [M2](./02-solved-numericals.md#m2--distance-is-not-displacement)

---

<a id="l2"></a>
## 2. How fast, right now?

![2. How fast, right now?](./assets/learn/l2.webp)

🎬 **Moving picture.** The second point moves toward the first one. The line through both becomes the tangent: the speed at one moment.

![Moving picture: zoom](./assets/anim/zoom.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A bus needs one hour for $30$ km. But the speed meter never stood at $30$ all the time: it showed $0$ at the stops and $60$ on the open road. What does "speed at this moment" mean?


**🤔 Think**

1. **Average** velocity: total change of place divided by total time. It says nothing about the moments in between.
2. For "right now" take a **very short** time and divide the short distance by it.
3. Example $x=t^2$, at $t=2$ s:

| time step | $1$ s | $0.1$ s | $0.01$ s |
|---|---|---|---|
| $\Delta x/\Delta t$ | $5$ | $4.1$ | $4.01$ |

4. The numbers settle at $4$. This is the velocity at $t=2$ s. Mathematics calls it the derivative.

**⭐ Result**

$$\boxed{v=\frac{dx}{dt}=\text{slope of the }x\text{–}t\text{ graph}}$$

For powers: $x=t^n$ gives $v=n\thinspace t^{n-1}$.

**🔍 Test it**

$x=t^2$: $v=2t$, at $t=2$: $4$ m/s. The same as in the table. Correct.

**⚠️ A common wrong idea**

"Average speed is the average of the speeds." Go at $40$ km/h and come back at $60$ km/h: you spend **more time** at $40$. The average is $48$, not $50$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the average closer to the slower speed?

*Answer:* The same road takes longer at the slow speed. So the slow speed counts for more time.

**Step 1 (easy).** A runner needs $10$ s for $100$ m. Give his average speed in m/s and km/h.

*Answer:* $\frac{100}{10}=\mathbf{10}$ **m/s**. Times $3.6$: $\mathbf{36}$ **km/h**.

**Step 2 (medium).** You want an average of $60$ km/h on a $60$ km trip. The first $30$ km you drive at $40$ km/h. How fast must the rest be?

*Answer:* Allowed: $1$ h. Used: $\frac{30}{40}=0.75$ h. Left: $30$ km in $0.25$ h: $\mathbf{120}$ **km/h**.

(With $30$ km/h on the first half the whole hour is gone. Then it is impossible.)

**Step 3 (hard).** $x=6t-t^2$ (m, s). For the first $4$ s find the average velocity, the average speed, and the velocity at the end.

*Answer:* $v=6-2t$: it turns back at $t=3$ s. $x(0)=0$, $x(3)=9$, $x(4)=8$.

Average velocity: $\frac{8-0}4=\mathbf2$ m/s. Path: $9+1=10$ m, average speed $\mathbf{2.5}$ m/s. At the end $v=6-8=\mathbf{-2}$ m/s.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--average-speed) · [B4](./02-solved-numericals.md#b4--velocity-from-position) · [P16](./03-practice.md#p16--half-the-distance-half-the-time)

---

<a id="l3"></a>
## 3. Changing the velocity: acceleration

![3. Changing the velocity: acceleration](./assets/learn/l3.webp)

🎬 **Moving picture.** Four cars. Speeding up when both arrows point the same way, slowing down when they are opposite.

![Moving picture: signs](./assets/anim/signs.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In a bus you feel nothing at a steady $80$ km/h. You feel it when the driver starts, brakes or turns. Your body does not feel velocity. It feels the **change** of velocity.


**🤔 Think**

1. Acceleration: how much the velocity changes in one second. $a=2\ \mathrm{m/s^2}$: every second $2$ m/s more.
2. Velocity is an arrow. So the change is an arrow, too. It can point anywhere.
3. $a$ **along** $v$: faster. $a$ **against** $v$: slower.
4. $a$ **across** $v$: neither faster nor slower, but the direction turns. This is what you feel in a curve.

**⭐ Result**

$$\boxed{a=\frac{dv}{dt}}$$

The part **along** $v$ changes the speed, the part **across** $v$ changes the direction.

**🔍 Test it**

A ball thrown up: $v$ up, $a$ down: slower. Coming down: both down: faster. Correct.

**⚠️ A common wrong idea**

"Negative acceleration means slowing down." Minus only means the **other direction**. A car that drives backwards ($v=-5$) with $a=-2$ gets **faster**.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a body have zero velocity and still accelerate?

*Answer:* Yes. A ball at its highest point: $v=0$, but $a=g$ downward. If $a$ were zero, too, it would stay up there.

**Step 1 (easy).** A car goes from $0$ to $108$ km/h in $10$ s. Find $a$.

*Answer:* $108$ km/h $=30$ m/s. $\frac{30}{10}=\mathbf3\ \mathrm{m/s^2}$.

**Step 2 (medium).** A ball hits a wall with $10$ m/s and comes back with $8$ m/s. The touch lasts $0.05$ s. Find the average acceleration.

*Answer:* Direction to the wall $+$: from $+10$ to $-8$: change $-18$ m/s.

$\frac{-18}{0.05}=\mathbf{-360}\ \mathrm{m/s^2}$: away from the wall. The trap is to take $10-8=2$.

**Step 3 (hard).** At one moment $\vec v=(3,4)$ m/s and $\vec a=(2,-1)\ \mathrm{m/s^2}$. Is it getting faster? How quickly? How large is the part of $a$ that turns it?

*Answer:* Dot product: $3\cdot2+4\cdot(-1)=2\gt0$: **faster**. Part along $v$: $\frac25=\mathbf{0.4}\ \mathrm{m/s^2}$.

$|\vec a|^2=5$, so the part across is $\sqrt{5-0.16}=\mathbf{2.2}\ \mathrm{m/s^2}$.

</details>

🎯 **More of this kind:** [P15](./03-practice.md#p15--faster-or-slower) · [P43](./03-practice.md#p43--true-statements) · [P30](./03-practice.md#p30--average-acceleration-on-a-circle)

---

<a id="l4"></a>
## 4. Reading motion from a graph

![4. Reading motion from a graph](./assets/learn/l4.webp)

🎬 **Moving picture.** The car moves and draws its own graphs. The height of the v graph is the slope of the x graph, the area under v is the distance.

![Moving picture: graphs](./assets/anim/graphs.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A lift starts, runs, brakes. Draw its velocity against time and you see the whole trip in one picture. Even the distance is hidden in it. Where?


**🤔 Think**

1. **Slope:** in a $v$–$t$ graph it says how much $v$ changes per second: $a$.
2. **Area:** cut the time into thin strips. In a strip $v$ is nearly constant, so $v\cdot\Delta t$ is a small distance. It is also the **area** of the strip.
3. Add all strips: area = displacement.
4. Below the axis $v$ is negative: the body goes back. This area counts **minus**.

**⭐ Result**

$$\boxed{x\xrightarrow{\ \text{slope}\ }v\xrightarrow{\ \text{slope}\ }a\qquad a\xrightarrow{\ \text{area}\ }\Delta v,\quad v\xrightarrow{\ \text{area}\ }\Delta x}$$

**🔍 Test it**

Constant $10$ m/s for $6$ s: the area is a rectangle, $60$. Distance $=60$ m. Correct.

**⚠️ A common wrong idea**

"The $x$–$t$ graph shows the path, so the car went over a hill." No. The road is **straight**. The curve shows only **when** it was where.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A $v$–$t$ line goes from $+6$ straight down to $-6$. What happens when it crosses the axis?

*Answer:* $v=0$ for a moment: the body **turns back**. The slope, and so $a$, does not change there.

**Step 1 (easy).** The lift: $0$ to $10$ m/s in $4$ s, then $6$ s constant, then to $0$ in $2$ s. Find the distance.

*Answer:* Triangle $20$ + rectangle $60$ + triangle $10=\mathbf{90}$ **m**.

**Step 2 (medium).** $v$ falls evenly from $+6$ m/s at $t=0$ to $-6$ m/s at $t=6$ s. Displacement and distance?

*Answer:* Two triangles: $+\frac12\cdot3\cdot6=+9$ and $-9$. Displacement $\mathbf0$, distance $\mathbf{18}$ **m**.

**Step 3 (hard).** A car can speed up with $2$ and brake with $3\ \mathrm{m/s^2}$. What is the shortest time for $60$ m from rest to rest?

*Answer:* Best graph: a triangle without a flat part, top speed $V$. Times: $\frac V2$ and $\frac V3$.

Area: $\frac12V\left(\frac V2+\frac V3\right)=\frac{5V^2}{12}=60$, so $V=12$ m/s.

Time: $6+4=\mathbf{10}$ **s**.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--area-under-vt) · [M1](./02-solved-numericals.md#m1--start-and-stop) · [P4](./03-practice.md#p4--turning-back) · [A13](./02-solved-numericals.md#a13--reading-xt)

---

<a id="l5"></a>
## 5. The three equations, made from one picture

![5. The three equations, made from one picture](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You press the brake at double speed. Does the car need double the distance to stop? No: **four** times. One picture shows it.


**🤔 Think**

1. If $a$ is constant, the $v$–$t$ graph is a **straight line**: it starts at $u$ and rises by $a$ every second. So $v=u+at$.
2. The area below is the distance. Cut it into a rectangle $u\cdot t$ and a triangle $\frac12\cdot t\cdot at$. So $s=ut+\frac12at^2$.
3. No time given? Throw $t$ out: put $t=\frac{v-u}a$ into $s=\frac{u+v}2\cdot t$. You get $v^2-u^2=2as$.

**⭐ Result**

$$\boxed{v=u+at\qquad s=ut+\tfrac12at^2\qquad v^2=u^2+2as}$$

Choose the one that contains what you **know** and what you **want**. Only for constant $a$.

**🔍 Test it**

Braking to $0$: $s=\frac{u^2}{2a}$. Double $u$, four times $s$. In the picture: a triangle twice as high **and** twice as long. Correct.

**⚠️ A common wrong idea**

"$s=vt$ always works." Only if $v$ never changes. Otherwise use the **average**: $\frac{u+v}2$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Starting from rest, a car covers $1$ m in the first second. Why is it $3$ m in the second one?

*Answer:* Total distance grows like $t^2$: $1$, $4$, $9$ m. The differences are $1$, $3$, $5$. In the picture: one triangle, then three equal ones.

**Step 1 (easy).** From rest with $3\ \mathrm{m/s^2}$ for $4$ s. Speed and distance?

*Answer:* $v=3\cdot4=\mathbf{12}$ **m/s**. $s=\frac12\cdot3\cdot16=\mathbf{24}$ **m**.

**Step 2 (medium).** A car at $20$ m/s. The driver sees a child, reacts after $0.5$ s and brakes with $5\ \mathrm{m/s^2}$. Where does the car stop?

*Answer:* While reacting: $20\cdot0.5=10$ m. Braking: $\frac{400}{10}=40$ m. Together $\mathbf{50}$ **m**.

**Step 3 (hard).** A body with constant $a$ covers $12$ m in the 2nd second and $20$ m in the 4th. Find $a$ and $u$.

*Answer:* The distance in one second is the speed at the **middle** of this second. So $v(1.5)=12$ and $v(3.5)=20$.

$a=\frac{20-12}2=\mathbf4\ \mathrm{m/s^2}$. $u=12-4\cdot1.5=\mathbf6$ **m/s**.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--stopping-a-car) · [B7](./02-solved-numericals.md#b7--distance-in-the-5th-second) · [M3](./02-solved-numericals.md#m3--slowing-in-water) · [P5](./03-practice.md#p5--braking) · [P6](./03-practice.md#p6--three-stages) · [P7](./03-practice.md#p7--galileos-odd-numbers) · [P17](./03-practice.md#p17--speed-at-the-middle)

---

<a id="l6"></a>
## 6. Up and down again: free fall

![6. Up and down again: free fall](./assets/learn/l6.webp)

🎬 **Moving picture.** The ball goes up and comes back. The green velocity arrow shrinks, turns and grows. The red arrow, g, never changes.

![Moving picture: fall](./assets/anim/fall.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On the Moon an astronaut dropped a hammer and a feather. They hit the ground together. On Earth only the **air** holds the feather back.


**🤔 Think**

1. Near the Earth everything falls with the same $a=g$ downward. The mass does not matter.
2. It is the **same** acceleration on the way up, at the top, and down.
3. Take up as $+$. Then $a=-g$ for the **whole** trip. One equation is enough.
4. Upward: each second $10$ m/s less, until $0$. Then the same backwards: the trip down is the mirror image.

**⭐ Result**

Thrown up with $u$:
$$\boxed{t_{up}=\frac ug\qquad H=\frac{u^2}{2g}}$$

Back at the same height after $\frac{2u}g$ with the same speed. Dropped from $h$: $t=\sqrt{\frac{2h}g}$, $v=\sqrt{2gh}$.

**🔍 Test it**

$u=20$ m/s: velocities $20,10,0,-10,-20$ after $0,1,2,3,4$ s. Top after $2$ s, height $\frac{400}{20}=20$ m. Correct.

**⚠️ A common wrong idea**

"Heavy bodies fall faster." A heavy stone is pulled more, but it is also harder to move. Both cancel.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You drop a stone from a balloon that is rising with $5$ m/s. What does the stone do first?

*Answer:* It goes **up**. At the start it has the velocity of the balloon, $+5$ m/s. Only then does gravity turn it.

**Step 1 (easy).** A stone falls from $45$ m. Time and speed at the ground?

*Answer:* $t=\sqrt{\frac{90}{10}}=\mathbf3$ **s**, $v=\mathbf{30}$ **m/s**.

**Step 2 (medium).** From a $40$ m high tower a ball is thrown up with $10$ m/s. When does it reach the ground?

*Answer:* Up $+$, the ground is at $-40$: $-40=10t-5t^2$, so $t^2-2t-8=0$: $t=\mathbf4$ **s** (the other value, $-2$, is before the throw).

One equation for up **and** down.

**Step 3 (hard).** A ball is dropped from $80$ m. At the same moment another is thrown up from the ground with $40$ m/s. When and where do they meet?

*Answer:* Both have the same $g$. Seen from one, the other comes with constant $40$ m/s: $t=\frac{80}{40}=\mathbf2$ **s**.

The first has fallen $5\cdot4=20$ m: they meet at $\mathbf{60}$ **m**. Without the trick two equations are needed, and $g$ cancels.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--ball-thrown-up) · [B9](./02-solved-numericals.md#b9--the-last-second) · [M5](./02-solved-numericals.md#m5--drops-from-a-tap) · [M6](./02-solved-numericals.md#m6--stone-from-a-rising-balloon) · [M7](./02-solved-numericals.md#m7--two-balls-2-s-apart) · [M8](./02-solved-numericals.md#m8--same-height-twice) · [P8](./03-practice.md#p8--back-in-8-seconds) · [P20](./03-practice.md#p20--second-stone-catches-up) · [P22](./03-practice.md#p22--two-flight-times) · [P29](./03-practice.md#p29--one-up-one-down)

---

<a id="l7"></a>
## 7. Two motions at the same time

![7. Two motions at the same time](./assets/learn/l7.webp)

🎬 **Moving picture.** One ball is dropped, one is thrown to the side. At every moment they are at the same height.

![Moving picture: both](./assets/anim/both.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

One bullet falls out of your hand, another is fired horizontally at the same height, at the same moment. Which one hits the ground first? **Both together** (on flat ground, without air).


**🤔 Think**

1. Gravity pulls **down**. It has no part to the side.
2. So the sideways velocity never changes: equal steps every second.
3. Downward the ball does exactly what a dropped ball does: $5$, $20$, $45$ m after $1$, $2$, $3$ s.
4. The two motions do not know of each other. They share only the **time**.

**⭐ Result**

$$\boxed{x=u_xt\qquad y=u_yt-\tfrac12gt^2}$$

Make **two** columns, one for $x$ and one for $y$. Find the time in one, use it in the other.

**🔍 Test it**

Thrown horizontally with $15$ m/s from $20$ m: $t=2$ s, $x=30$ m. At the ground $v_x=15$, $v_y=20$: together $25$ m/s. Correct with $\sqrt{u^2+2gh}=\sqrt{225+400}=25$.

**⚠️ A common wrong idea**

"A faster ball stays in the air longer." Thrown **horizontally** it does not. It only gets farther in the same time.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A boy runs at constant speed and throws a ball straight up (as he sees it). Where does it come down?

*Answer:* In his **hand**. The ball has his sideways velocity from the start and keeps it.

**Step 1 (easy).** A ball rolls off a $1.25$ m high table with $2$ m/s. Where does it land?

*Answer:* $t=\sqrt{\frac{2.5}{10}}=0.5$ s. $x=2\cdot0.5=\mathbf1$ **m**.

**Step 2 (medium).** From a $45$ m high cliff a stone is thrown horizontally and lands $60$ m away. Find the speed at the start and at the end.

*Answer:* $t=3$ s. $u=\frac{60}3=\mathbf{20}$ **m/s**. End: $v_y=30$: $\sqrt{400+900}=\mathbf{36}$ **m/s**.

**Step 3 (hard).** A plane flies at $80$ m/s, $500$ m high, and drops a packet for a car that drives in the same direction with $20$ m/s. How far before the car must it be released? Where is the plane when the packet lands?

*Answer:* $t=\sqrt{\frac{1000}{10}}=10$ s. Seen from the car the packet comes with $80-20=60$ m/s: $\mathbf{600}$ **m**.

The plane is **exactly above** the packet the whole time: both have $80$ m/s sideways.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--adding-two-vectors) · [B11](./02-solved-numericals.md#b11--thrown-horizontally) · [P1](./03-practice.md#p1--size-of-a-sum) · [P9](./03-practice.md#p9--fired-and-dropped)

---

<a id="l8"></a>
## 8. Throwing far: the projectile

![8. Throwing far: the projectile](./assets/learn/l8.webp)

🎬 **Moving picture.** The same speed at 30°, 45° and 60°. 45° goes farthest, 30° and 60° land at the same place.

![Moving picture: angles](./assets/anim/angles.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You water the garden with a hose. Too flat: the water lands near. Too steep: near again. Somewhere in between it reaches farthest. Where, and why?


**🤔 Think**

1. Split the start velocity: sideways $u\cos\theta$, upward $u\sin\theta$.
2. The upward part alone decides the **time**: $T=\frac{2u\sin\theta}g$ (lesson 6).
3. The sideways part alone decides how far it goes in this time: $R=u\cos\theta\cdot T$.
4. Steep: much time, little speed to the side. Flat: the opposite. The product $\sin\theta\cos\theta$ is best in the middle: $45^\circ$.

**⭐ Result**

$$\boxed{R=\frac{u^2\sin2\theta}g\qquad H=\frac{u^2\sin^2\theta}{2g}\qquad\tan\theta=\frac{4H}R}$$

$\theta$ and $90^\circ-\theta$ give the same range. Only if it lands at the **same height**.

**🔍 Test it**

$u=20$ m/s: $30^\circ$: $34.6$ m, $45^\circ$: $40$ m, $60^\circ$: $34.6$ m. Correct.

**⚠️ A common wrong idea**

"At the top the velocity is zero." Only the **upward** part. The sideways part $u\cos\theta$ is still there. And $a=g$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A football player wants to gain time for his team. Does he choose $30^\circ$ or $60^\circ$ for the same range?

*Answer:* $60^\circ$. The upward part is larger, so the ball stays longer in the air.

**Step 1 (easy).** $u=30$ m/s at $30^\circ$. Find $T$, $H$ and $R$.

*Answer:* Up: $15$, sideways: $26$ m/s. $T=\mathbf3$ **s**, $H=\frac{225}{20}=\mathbf{11.25}$ **m**, $R=26\cdot3=\mathbf{78}$ **m**.

**Step 2 (medium).** A ball thrown at $15^\circ$ has the range $50$ m. What is the greatest range with this speed?

*Answer:* $\sin30^\circ=\frac12$, so $\frac{u^2}g=100$. At $45^\circ$: $\mathbf{100}$ **m**.

**Step 3 (hard).** The range is three times the height, and the flight lasts $4$ s. Find the angle and the speed.

*Answer:* $\tan\theta=\frac{4H}R=\frac43$: $\theta=\mathbf{53^\circ}$, $\sin\theta=0.8$.

$u\sin\theta=\frac{gT}2=20$, so $u=\mathbf{25}$ **m/s**. Check: $H=20$, $R=15\cdot4=60$. Correct.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--basic-projectile) · [B12](./02-solved-numericals.md#b12--same-range-two-angles) · [M9](./02-solved-numericals.md#m9--over-the-wall) · [M10](./02-solved-numericals.md#m10--thrown-up-from-a-tower) · [P10](./03-practice.md#p10--range-and-height) · [P11](./03-practice.md#p11--longest-throw) · [P12](./03-practice.md#p12--half-speed-at-the-top) · [P24](./03-practice.md#p24--ball-against-a-wall) · [A4](./02-solved-numericals.md#a4--everything-about-one-projectile)

---

<a id="l9"></a>
## 9. Sit on the other one: relative velocity

![9. Sit on the other one: relative velocity](./assets/learn/l9.webp)

🎬 **Moving picture.** Above: seen from the road. Below: seen from the slow car. It stands still, and only the difference is left.

![Moving picture: train](./assets/anim/train.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Your train stands. The train beside you starts, and for a moment you think **you** are moving. Velocity is always seen **from** somewhere.


**🤔 Think**

1. You sit in B. You feel at rest. So you take away your own velocity from everything you see.
2. A as seen from B: $v_A-v_B$, with signs.
3. Now one body **stands**, and only the other moves. Two-body problems become one-body problems.
4. The same works for distances and accelerations.

**⭐ Result**

$$\boxed{v_{AB}=v_A-v_B\qquad a_{AB}=a_A-a_B}$$

"$AB$" means: A, seen from B.

**🔍 Test it**

$20$ and $30$ m/s towards each other: $20-(-30)=50$ m/s. In the same direction: $10$ m/s. That is why a lorry you overtake seems slow. Correct.

**⚠️ A common wrong idea**

"I have to add the speeds when they meet and subtract when they follow." No extra rule: **always subtract**, but with signs.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two stones fall one after the other from a tower. How does one move, seen from the other?

*Answer:* Both have the same $g$. The relative acceleration is zero: it moves away with **constant** velocity.

**Step 1 (easy).** Two trains, $100$ m and $150$ m long, have $20$ and $30$ m/s. How long do they need to pass each other when they meet, and when one overtakes the other?

*Answer:* Distance: $250$ m. Meeting: $\frac{250}{50}=\mathbf5$ **s**. Overtaking: $\frac{250}{10}=\mathbf{25}$ **s**.

**Step 2 (medium).** A thief drives $20$ m/s, the police $200$ m behind him $30$ m/s. When and where do they catch him?

*Answer:* Seen from the thief: $10$ m/s for $200$ m: $\mathbf{20}$ **s**. The police have driven $\mathbf{600}$ **m**.

**Step 3 (hard).** A train with $30$ m/s sees another train $100$ m ahead that goes in the same direction with $10$ m/s. How strongly must it brake at least?

*Answer:* Sit on the train ahead: the other one comes with $20$ m/s and must come to rest within $100$ m.

$a=\frac{20^2}{2\cdot100}=\mathbf2\ \mathrm{m/s^2}$. The trap: it need not stop, it must only reach $10$ m/s.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--two-trains) · [M15](./02-solved-numericals.md#m15--on-the-escalator) · [P13](./03-practice.md#p13--head-on-cars) · [P14](./03-practice.md#p14--drifting-log) · [P21](./03-practice.md#p21--bolt-in-a-lift) · [A1](./02-solved-numericals.md#a1--catching-a-bus) · [A5](./02-solved-numericals.md#a5--two-balls-meet-in-the-air)

---

<a id="l10"></a>
## 10. River and rain

![10. River and rain](./assets/learn/l10.webp)

🎬 **Moving picture.** Three boats start together. One heads straight across and drifts. One heads upstream and arrives opposite. One heads downstream.

![Moving picture: river](./assets/anim/river.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You run through the rain and your chest gets wet, although the rain falls straight down. And a boat that points straight across lands farther down. The same rule explains both.


**🤔 Think**

**River:** boat over ground = boat through water **+** water.

1. The stream pushes only **along** the bank. It cannot help or hinder the crossing.
2. The crossing time depends only on the part of the boat's velocity that points **across**.
3. Quickest: point all of it across. No drift: point a bit **upstream** so that the stream is just cancelled.

**Rain:** seen from you = rain **−** you.

4. You run forward, so the rain seems to come from the **front**. Hold the umbrella there.

**⭐ Result**

Boat $v_b$, stream $v_r$, width $d$:
$$\boxed{\text{quickest: }t=\frac d{v_b}\qquad\text{no drift: }\sin\theta=\frac{v_r}{v_b},\ \ t=\frac d{\sqrt{v_b^2-v_r^2}}}$$

Rain falling straight down: $\tan\alpha=\dfrac{v_{you}}{v_{rain}}$ from the vertical, forward.

**🔍 Test it**

$v_b=5$, $v_r=3$ m/s, $d=100$ m. Straight: $20$ s, drift $60$ m. No drift: $\frac{100}4=25$ s. The second takes longer. Correct.

**⚠️ A common wrong idea**

"A strong stream makes the crossing slower." If the boat points straight across, the time is the **same**. It only lands farther down.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When can a swimmer not reach the point opposite?

*Answer:* When the stream is faster than he is. Even all of his velocity upstream does not cancel it: $\sin\theta$ would be larger than $1$.

**Step 1 (easy).** Rain falls straight down with $8$ m/s. You cycle with $6$ m/s. How do you hold the umbrella, and how fast is the rain for you?

*Answer:* $\tan\alpha=\frac68$: $\mathbf{37^\circ}$ **forward** from the vertical. $\sqrt{64+36}=\mathbf{10}$ **m/s**.

**Step 2 (medium).** River $60$ m wide, stream $2$ m/s, swimmer $1.5$ m/s. Find the shortest time and the drift.

*Answer:* $t=\frac{60}{1.5}=\mathbf{40}$ **s**, drift $2\cdot40=\mathbf{80}$ **m**.

**Step 3 (hard).** The same swimmer wants to drift as **little** as possible. In which direction must he swim?

*Answer:* Draw the stream arrow ($2$). At its tip his own arrow ($1.5$) can point anywhere: the tips form a circle. The path over ground is the steepest line that still touches this circle: a **tangent**.

At the touching point his arrow is at a right angle to the path. So $\sin\theta=\frac{1.5}2$: $\mathbf{49^\circ}$ upstream from straight across.

Across: $1.5\cos49^\circ=0.99$ m/s: $60.5$ s. Along the bank: $2-1.5\cdot0.75=0.875$ m/s. Drift $\mathbf{53}$ **m** instead of $80$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--umbrella) · [B15](./02-solved-numericals.md#b15--straight-across-the-river) · [M12](./02-solved-numericals.md#m12--two-ways-to-cross) · [M13](./02-solved-numericals.md#m13--rain-that-changes-direction) · [P26](./03-practice.md#p26--finding-the-river-speed) · [P27](./03-practice.md#p27--rain-with-wind) · [P45](./03-practice.md#p45--quickest-trip) · [A7](./02-solved-numericals.md#a7--river-faster-than-the-swimmer) · [P37](./03-practice.md#p37--least-drift) · [A15](./02-solved-numericals.md#a15--aeroplane-in-a-wind)

---

<a id="l11"></a>
## 11. When the acceleration changes

![11. When the acceleration changes](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Switch off the motor of a boat. At first it slows down quickly, then more and more gently, because the water holds it less when it is slow. Here $v=u+at$ is **wrong**. What now?


**🤔 Think**

1. In a very short time $a$ hardly changes. There $dv=a\cdot dt$ and $dx=v\cdot dt$ are true.
2. Add all small pieces: that is the **integral**.
3. Which form? Look at what $a$ **depends on** and what you **want**.
4. If time does not appear, use a trick: $a=\frac{dv}{dt}=\frac{dv}{dx}\cdot\frac{dx}{dt}=v\frac{dv}{dx}$.

**⭐ Result**


| $a$ depends on | write |
|---|---|
| $t$ | $dv=a(t)\thinspace dt$ |
| $x$ | $v\thinspace dv=a(x)\thinspace dx$ |
| $v$, time wanted | $\dfrac{dv}{a(v)}=dt$ |
| $v$, distance wanted | $\dfrac{v\thinspace dv}{a(v)}=dx$ |

$$\boxed{a=\frac{dv}{dt}=v\frac{dv}{dx}}$$

**🔍 Test it**

Constant $a$: $\int v\thinspace dv=\int a\thinspace dx$ gives $\frac{v^2-u^2}2=as$. The old equation comes out. Correct.

**⚠️ A common wrong idea**

"I put the changing $a$ into $s=ut+\frac12at^2$." This equation was made from a **straight** $v$–$t$ line. With a curved line it has no meaning.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The boat slows with $a=-kv$. Why does it never stop completely, and yet not go infinitely far?

*Answer:* The slower it is, the weaker the braking: $v$ halves again and again, but never reaches zero. The distance is $\frac uk$: per metre it loses the same amount of speed, $k$.

**Step 1 (easy).** From rest, $a=6t$. Find $v$ and $x$ after $2$ s.

*Answer:* $v=3t^2=\mathbf{12}$ **m/s**, $x=t^3=\mathbf8$ **m**.

**Step 2 (medium).** A body moves so that $v=4\sqrt x$. Find its acceleration.

*Answer:* $\frac{dv}{dx}=\frac2{\sqrt x}$. $a=v\frac{dv}{dx}=4\sqrt x\cdot\frac2{\sqrt x}=\mathbf8\ \mathrm{m/s^2}$: constant!

(Quicker: $v^2=16x=2ax$.)

**Step 3 (hard).** A boat has $10$ m/s when the motor stops. Then $a=-0.2v$. Find $v$ after $20$ m, $v$ after $10$ s, and the whole distance.

*Answer:* Distance form: $v\frac{dv}{dx}=-0.2v$, so $\frac{dv}{dx}=-0.2$: $v=10-0.2x$. After $20$ m: $\mathbf6$ **m/s**. $v=0$ at $x=\mathbf{50}$ **m**.

Time form: $\frac{dv}v=-0.2\thinspace dt$: $v=10e^{-0.2t}$. After $10$ s: $10e^{-2}=\mathbf{1.35}$ **m/s**.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4--acceleration-depends-on-position) · [A2](./02-solved-numericals.md#a2--thrown-up-against-air-drag) · [A9](./02-solved-numericals.md#a9--when-do-the-two-accelerations-become-equal) · [P19](./03-practice.md#p19--approaching-a-limit) · [P32](./03-practice.md#p32--drag-that-depends-on-v)

---

<a id="l12"></a>
## 12. Tied together: ropes, ladders and meeting ships

![12. Tied together: ropes, ladders and meeting ships](./assets/learn/l12.webp)

🎬 **Moving picture.** The rope is pulled in at constant speed. The boat is faster than the rope, and the nearer it comes, the faster it gets.

![Moving picture: rope](./assets/anim/rope.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A man on a pier pulls a boat with a rope, $3$ m of rope every second. Does the boat move with $3$ m/s? No, **faster**. Surprising?


**🤔 Think**

1. The rope does not stretch. So along the rope both ends have the **same** speed.
2. The boat can move only along the water. Its velocity $v$ has a part along the rope: $v\cos\theta$.
3. This part must be equal to the rope speed: $v\cos\theta=3$. So $v$ is larger than $3$.
4. A ladder or a rod is the same: its length is fixed, so the parts **along** it are equal at both ends.
5. Two ships: sit on one of them (lesson 9). The other passes on a **straight line**. The nearest point is where the perpendicular meets it.

**⭐ Result**

$$\boxed{\text{fixed length}\Rightarrow\text{equal velocity parts along it}}$$

Nearest distance: $d=\dfrac{|\vec r\times\vec v_{AB}|}{|\vec v_{AB}|}$, with $\vec r$ from one to the other at the start.

**🔍 Test it**

Far away the rope is nearly flat, $\cos\theta\approx1$: boat and rope are equally fast. Correct.

**⚠️ A common wrong idea**

"The boat has the part $3\cos\theta$ of the rope." The other way round. The **real** motion is that of the boat. The rope speed is only a part of it.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Three children stand at the corners of a triangle. Each always runs toward the next one. Why do they meet in the middle?

*Answer:* All three do the same, so the triangle stays equal-sided. It only turns and gets smaller, until it is a point.

**Step 1 (easy).** A $5$ m ladder leans on a wall. Its foot is $3$ m away and slides with $2$ m/s. How fast does the top come down?

*Answer:* Height: $4$ m. $x\cdot v_x=y\cdot v_y$: $v_y=\frac{3\cdot2}4=\mathbf{1.5}$ **m/s**.

**Step 2 (medium).** The pier is $6$ m high, the rope is pulled with $3$ m/s. How fast is the boat when it is $8$ m from the pier?

*Answer:* Rope: $\sqrt{64+36}=10$ m, $\cos\theta=0.8$. $v=\frac3{0.8}=\mathbf{3.75}$ **m/s**.

**Step 3 (hard).** Car A is $300$ m west of a crossing and drives east with $20$ m/s. Car B is $400$ m south of it and drives north with $15$ m/s. How close do they come, and when?

*Answer:* Seen from B: A starts at $\vec r=(-300,400)$ and moves with $\vec v=(20,-15)$, $|\vec v|=25$.

$d=\frac{|(-300)(-15)-400\cdot20|}{25}=\frac{3500}{25}=\mathbf{140}$ **m**.

$t=-\frac{\vec r\cdot\vec v}{v^2}=\frac{12000}{625}=\mathbf{19.2}$ **s**.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14--closest-approach-of-two-ships) · [P28](./03-practice.md#p28--will-they-collide) · [P34](./03-practice.md#p34--perpendicular-velocities) · [P36](./03-practice.md#p36--six-in-a-chase) · [P38](./03-practice.md#p38--sliding-ladder) · [A6](./02-solved-numericals.md#a6--chasing-each-other) · [A8](./02-solved-numericals.md#a8--boat-pulled-by-a-rope)

---

<a id="l13"></a>
## 13. Turn your paper: choose good axes

![13. Turn your paper: choose good axes](./assets/learn/l13.webp)

🎬 **Moving picture.** A ball is thrown at a right angle to a slope. Along the slope it speeds up, away from the slope it goes up and falls back.

![Moving picture: slope](./assets/anim/slope.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ball is thrown on a hill. With flat and upright axes you must also find where the hill is. Turn the paper so that the hill is flat. What changes?


**🤔 Think**

1. Axes are our free choice. Take $x$ **along** the slope and $y$ **away** from it.
2. Now gravity is slanted. Split it: $g\sin\alpha$ down along the slope, $g\cos\alpha$ into the slope.
3. "It lands" now simply means $y=0$.
4. In both directions the acceleration is constant. So the old equations work, twice.

**⭐ Result**

$$\boxed{T=\frac{2u_\perp}{g\cos\alpha}\qquad x=u_\parallel T\pm\tfrac12g\sin\alpha\thinspace T^2}$$

$+$ if $u_\parallel$ points down the slope, $-$ if up. $u_\perp$ and $u_\parallel$ are the parts of $u$ away from the slope and along it.

**Before every problem ask:** Which axes? Which clock starts when? From whom do I look?

**🔍 Test it**

$\alpha=0$: $T=\frac{2u_y}g$, $x=u_xT$. The normal projectile. Correct.

**⚠️ A common wrong idea**

"Landing at the same height formula $R=\frac{u^2\sin2\theta}g$ works on a hill." No. It is made for flat ground.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A ball hits the slope at a **right angle**. What does this say about its velocity at that moment?

*Answer:* The part **along** the slope is zero. This one sentence is usually the key to the problem.

**Step 1 (easy).** On a $37^\circ$ slope ($\sin=0.6$, $\cos=0.8$): how large are the two parts of $g$?

*Answer:* Along: $\mathbf6$, into the slope: $\mathbf8\ \mathrm{m/s^2}$.

**Step 2 (medium).** On this slope a ball is thrown at a right angle to the slope with $12$ m/s. Where does it land?

*Answer:* $T=\frac{2\cdot12}8=3$ s. Along the slope: $\frac12\cdot6\cdot9=\mathbf{27}$ **m** down.

**Step 3 (hard).** From the foot of a $30^\circ$ slope a ball is thrown up the hill and hits the slope at a right angle. At which angle above the horizontal was it thrown?

*Answer:* Let $\beta$ be the angle to the slope. Along the slope the velocity ends at $0$: $u\cos\beta=g\sin30^\circ\cdot T$.

$T=\frac{2u\sin\beta}{g\cos30^\circ}$. Together: $\cos\beta=2\sin\beta\tan30^\circ$, so $\tan\beta=\frac{\sqrt3}2$, $\beta=40.9^\circ$.

Above the horizontal: $30^\circ+40.9^\circ=\mathbf{70.9^\circ}$.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--throwing-down-a-slope) · [P25](./03-practice.md#p25--up-a-37-slope) · [P33](./03-practice.md#p33--hitting-a-slope-at-right-angles) · [P35](./03-practice.md#p35--falling-target) · [P39](./03-practice.md#p39--radius-of-curvature) · [P40](./03-practice.md#p40--least-speed-again) · [P41](./03-practice.md#p41--bounce-on-a-45-slope) · [P42](./03-practice.md#p42--blown-back) · [A3](./02-solved-numericals.md#a3--longest-throw-on-a-slope) · [A10](./02-solved-numericals.md#a10--projectile-in-a-wind) · [A11](./02-solved-numericals.md#a11--bouncing-down-a-slope) · [A12](./02-solved-numericals.md#a12--least-speed-to-hit-a-target)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
