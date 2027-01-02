# Kinematics — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Rescue run](https://namansinghpatel.github.io/JEE-Forge/play/kinematics.html) joins all ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [One picture, read in two ways](#1-graphs-are-calculus)
2. [Three equations from one trapezium](#2-which-equation)
3. [When the acceleration itself changes](#3-drag)
4. [Two directions, one clock](#4-projectiles-as-vectors)
5. [Two answers, one quadratic](#5-symmetry)
6. [Every point you can hit, and the border](#6-reach)
7. [Change the observer](#6-frames)
8. [Steering in a moving river](#7-river)
9. [What bends a path](#9-bending)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-graphs-are-calculus"></a>
## 🤿 1. One picture, read in two ways

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** where a car is at each second.<br>
**The next question:** how do you read its **velocity** from the same picture? And can you go back?

🎬 The second point moves closer. The line through both points turns into the line that just touches the curve.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: A line through two points turns into the tangent">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Slope and area">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Take two points on the $x$–$t$ curve. In the time $\Delta t$ the car went $\Delta x$. The steepness $\dfrac{\Delta x}{\Delta t}$ is the **average** velocity between them.

**Step 2.** Now let the second point come closer, until both meet. The line becomes the **tangent**. So the velocity at one moment is the **slope** of the curve there: $v=\dfrac{dx}{dt}$. In the same way $a=\dfrac{dv}{dt}$.

**Step 3.** And backwards? Cut the time into very thin strips. In one strip $v$ hardly changes, so the car goes $v\cdot\Delta t$. That is the **area** of the strip in the $v$–$t$ picture.

**Step 4.** Put all strips together: the area under $v$–$t$ is the change of place. The area under $a$–$t$ is the change of velocity. An area gives only the **change**. You still need the value at the start.

**⭐ Result.** Down the stairs with the slope: $x\to v\to a$. Up with the area: $a\to v\to x$.

$$v=\frac{dx}{dt}\qquad a=\frac{dv}{dt}$$

$$\Delta x=\int v\ dt\qquad \Delta v=\int a\ dt$$

**📎 Also useful.**

- A sharp corner in $v$–$t$ is a sudden change of $a$. The $x$–$t$ curve stays smooth there.
- Area below the axis counts minus: the body goes back.

</details>

> [!IMPORTANT]
> **Key idea:** Slope goes down the stairs, area goes up. Every motion graph is read with these two moves.

> [!TIP]
> **Tip:** "Starts from rest, stops at rest"? Draw the $v$–$t$ triangle or trapezium first. Its area is the distance.

> [!WARNING]
> **Careful:** The $x$–$t$ curve is **not** the road. The road is straight, the curve only tells **when** the car is where.



### ✋ Your turn

A car speeds up evenly from rest to $12$ m/s in $4$ s, then brakes evenly to rest in $2$ s. Find both accelerations and the distance.

<details><summary>💡 Hint</summary>

Draw $v$ over $t$. What shape is it?

</details>

<details><summary>✅ Answer</summary>

Slopes: $\frac{12}4=\mathbf3$ and $-\frac{12}2=\mathbf{-6}\ \mathrm{m/s^2}$. Area of the triangle: $\frac12\cdot6\cdot12=\mathbf{36}$ **m**.

</details>

### 🎓 Exam level

A train starts from rest with the acceleration $\alpha$, then brakes with $\beta$ until it stands. The whole trip takes the time $T$. Find the greatest speed and the distance.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The graph is a triangle again, with the unknown height $V$. Each side of the triangle has a known slope. What do both pieces of time add up to?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Going up takes $\dfrac V\alpha$, coming down $\dfrac V\beta$.

**Step 2.** Together: $\dfrac V\alpha+\dfrac V\beta=T$, so $V=\dfrac{\alpha\beta T}{\alpha+\beta}$.

**Step 3.** Area: distance $=\dfrac12VT=\dfrac{\alpha\beta T^2}{2(\alpha+\beta)}$.

**🔍 Test.** $\alpha=\beta$ gives $V=\dfrac{\alpha T}2$: speeding up for half the time. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [M1](./02-solved-numericals.md#m1) · [A13](./02-solved-numericals.md#a13) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** Every trip needs a new area. For a **straight** $v$–$t$ line we can calculate it once and use it for ever.

---

<a id="2-which-equation"></a>
## 🤿 2. Three equations from one trapezium

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** the area under $v$–$t$ is the distance.<br>
**The next question:** if $a$ is constant, can we write down this area once and for all?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Three equations from one trapezium">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Constant $a$ means a **straight** line. It starts at $u$ and rises by $a$ every second: $v=u+at$.

**Step 2.** The area below is a rectangle and a triangle: $s=ut+\dfrac12\cdot t\cdot at=ut+\dfrac12at^2$.

**Step 3.** The same area in another way: middle height times width. $s=\dfrac{u+v}2\cdot t$.

**Step 4.** The time is not given? Throw it out. Put $t=\dfrac{v-u}a$ into step 3: $s=\dfrac{(v+u)(v-u)}{2a}$, so $v^2=u^2+2as$.

**Step 5.** **Which one do I take?** There are five letters: $u,v,a,s,t$. You know three and want a fourth. Take the equation **without the fifth**.

**⭐ Result.** | Missing letter | Take |
|---|---|
| $s$ | $v=u+at$ |
| $v$ | $s=ut+\frac12at^2$ |
| $t$ | $v^2=u^2+2as$ |
| $a$ | $s=\frac12(u+v)t$ |
| $u$ | $s=vt-\frac12at^2$ |

**📎 Also useful.**

- $\frac{u+v}2$ is the average velocity **and** the velocity at the middle of the **time**.

</details>

> [!IMPORTANT]
> **Key idea:** Five letters, three known, one wanted. The missing letter chooses the equation.

> [!TIP]
> **Tip:** Distance in one second (the "$n$-th second")? It is the speed at the **middle** of this second. No formula needed.

> [!WARNING]
> **Careful:** $s$ is the **displacement**, with sign. And all five equations are only for **constant** $a$.



### ✋ Your turn

A car brakes evenly from $20$ m/s and stands after $50$ m. Find the acceleration and the time. Which letter is missing each time?

<details><summary>💡 Hint</summary>

For $a$: you know $u,v,s$. For $t$: you need no $a$ if you use the middle height.

</details>

<details><summary>✅ Answer</summary>

No $t$: $0=400+2a\cdot50$, $a=\mathbf{-4}\ \mathrm{m/s^2}$. No $a$: $50=\frac{20+0}2\cdot t$, $t=\mathbf5$ **s**.

</details>

### 🎓 Exam level

A drop falls from a roof. It passes a $2$ m high window in $0.1$ s. How high above the **top edge** of the window is the roof?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

You know a distance and a time in the middle of the fall. What does distance ÷ time give you, and at which moment does the drop have exactly this speed?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Average speed at the window: $\dfrac2{0.1}=20$ m/s. With constant $a$ this is the speed at the middle of the time, $0.05$ s after the top edge.

**Step 2.** At the top edge it was slower: $20-10\cdot0.05=19.5$ m/s.

**Step 3.** From rest to $19.5$ m/s: $h=\dfrac{19.5^2}{20}=\mathbf{19.0}$ **m**.

**🔍 Test.** Bottom edge: $20.5$ m/s needs $\dfrac{20.5^2}{20}=21.0$ m. The difference is $2$ m. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M7](./02-solved-numericals.md#m7) · [JM3](./06-iit-jee.md#jm3) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** All this stands on one word: **straight**. A parachute, a boat without engine, a spring: there the line bends, and all five equations are wrong.

---

<a id="3-drag"></a>
## 🤿 3. When the acceleration itself changes

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** the equations come from a straight $v$–$t$ line.<br>
**The next question:** what is still true when the line bends?

🎬 A boat without engine. Over the distance its speed falls in a straight line. Over the time it falls in a curve that never quite reaches zero.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Boat without engine: straight over the distance, bent over the time">

<img src="./assets/deep/depth3.webp" width="600" alt="3. When the acceleration itself changes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Go back to depth 1. In a very short time $a$ hardly changes. So $dv=a\ dt$ and $dx=v\ dt$ are **always** true. Then add up all small pieces.

**Step 2.** Is the **time** asked? Use $a=\dfrac{dv}{dt}$.

**Step 3.** Is the **distance** asked? Then the time only disturbs. Ask how much the speed changes **per metre**: $a=\dfrac{dv}{dt}=\dfrac{dv}{dx}\cdot\dfrac{dx}{dt}=v\dfrac{dv}{dx}$.

**Step 4.** The boat: $a=-kv$. Per metre: $v\dfrac{dv}{dx}=-kv$, so $\dfrac{dv}{dx}=-k$. It loses the same speed in **every metre**: $v=u-kx$. At $x=\dfrac uk$ nothing is left.

**Step 5.** Per second: $\dfrac{dv}v=-k\ dt$, so $v=ue^{-kt}$. It gets slower and slower but never stands. **Endless time, but not endless distance.**

**⭐ Result.** $$a=\frac{dv}{dt}=v\frac{dv}{dx}$$

Time asked: first form. Distance asked: second form.

**📎 Also useful.**

- $a=-kv^2$: $v=ue^{-kx}$. Here the distance has **no** limit.
- Falling with drag: the speed grows until drag balances gravity: **terminal speed**.
- Thrown up with drag: it rises less than $\frac{u^2}{2g}$, comes back slower, and needs longer for the way down.

</details>

> [!IMPORTANT]
> **Key idea:** Given $x(t)$: **differentiate**. Given $a$: **integrate** and use the starting values. Given $v(x)$: $a=v\dfrac{dv}{dx}$ at once.

> [!TIP]
> **Tip:** "Longer on the way down" needs no calculation. At each height the ball is slower coming down than going up, because drag keeps taking energy away.

> [!WARNING]
> **Careful:** Never put a changing $a$ into $s=ut+\frac12at^2$.



### ✋ Your turn

Test the new tool on the old case. Let $a$ be constant. What does $v\ dv=a\ dx$ give when you add it up from $u$ to $v$?

<details><summary>💡 Hint</summary>

$\int v\ dv=\frac{v^2}2$.

</details>

<details><summary>✅ Answer</summary>

$\frac{v^2-u^2}2=ax$, so $v^2=u^2+2ax$. **The equation from depth 2 comes back.** The new tool contains the old one.

</details>

### 🎓 Exam level

A body has the speed $u=9$ m/s. Then it slows down with $a=-k\sqrt v$, $k=2$ (SI units). When does it stand, and how far has it gone?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two questions, two forms. Separate: all $v$ on one side.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Time.** $\dfrac{dv}{\sqrt v}=-k\ dt$. Add up from $u$ to $0$: $2\sqrt u=kt$, so $t=\dfrac{2\cdot3}2=\mathbf3$ **s**.

**Distance.** $v\dfrac{dv}{dx}=-k\sqrt v$, so $\sqrt v\ dv=-k\ dx$. Add up: $\dfrac23u^{3/2}=kx$, so $x=\dfrac{2\cdot27}{3\cdot2}=\mathbf9$ **m**.

**🔍 Test.** Average speed $\dfrac93=3$ m/s: less than half of $9$, because it slows down slowly at the end. Right.

</details>

🎯 **More of this kind:** [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [A2](./02-solved-numericals.md#a2) · [JM4](./06-iit-jee.md#jm4) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** So far everything happened on **one** line. A thrown ball uses two directions. Do we need new maths?

---

<a id="4-projectiles-as-vectors"></a>
## 🤿 4. Two directions, one clock

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** how to handle motion along one line.<br>
**The next question:** a ball goes sideways **and** up. Is that something new?

🎬 You aim straight at the target. At this moment the target falls. Both drop by the same green piece, so they meet.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Aim straight at the target: both fall by the same amount">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Two directions, one clock">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Gravity pulls **down**. It has no part to the side. So you have two separate line problems: sideways $a=0$, up and down $a=-g$.

**Step 2.** They do not disturb each other. Only one thing joins them: the **time**. Find $t$ in one direction and use it in the other.

**Step 3.** With arrows: $\vec r=\vec ut+\dfrac12\vec gt^2$. The first part is the straight line of the throw, as if there were no gravity. The second part is a simple fall, **straight down** from this line.

**Step 4.** So aim **at** the target. If it falls at the moment of the throw, both fall $\dfrac12gt^2$ below their places without gravity. You hit it with any speed, if the ground does not come first.

**Step 5.** The velocity arrow: $\vec v=\vec u+\vec gt$. Its tip only moves down, by $gt$. At the top only the upward part is gone. Sideways nothing has changed.

**⭐ Result.** $$x=u_xt\qquad y=u_yt-\frac12gt^2$$

**Two directions, one clock.**

**📎 Also useful.**

- Time in the air: only the upward part decides.
- $T=\frac{2u\sin\theta}g$, $R=\frac{u^2\sin2\theta}g$, $H=\frac{u^2\sin^2\theta}{2g}$: only for landing at the launch level.

</details>

> [!IMPORTANT]
> **Key idea:** Without gravity the ball would stay on the straight line of the throw. Gravity only drops it by $\frac12gt^2$ below this line.

> [!NOTE]
> **Note:** The change of velocity in the time $t$ is always $gt$, straight down. It does not depend on the angle.

> [!WARNING]
> **Careful:** At the top the speed is **not** zero. It is $u\cos\theta$, and $a=g$ is still there.



### ✋ Your turn

A ball leaves the ground with $15$ m/s sideways and $20$ m/s upward. Where is it after $1$ s? Where does it land?

<details><summary>💡 Hint</summary>

Two columns: sideways and up. The clock is the same.

</details>

<details><summary>✅ Answer</summary>

After $1$ s: $x=\mathbf{15}$ m, $y=20-5=\mathbf{15}$ **m**. Up and down takes $2+2=4$ s. Sideways $15\cdot4=\mathbf{60}$ **m**.

</details>

### 🎓 Exam level

A ball is thrown with $u$ at the angle $\theta$. After which time is its velocity at a **right angle** to the launch velocity? For which $\theta$ does this happen before it lands?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Right angle between two arrows: which product is zero? Use $\vec v=\vec u+\vec gt$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\vec u\cdot\vec v=0$: $\vec u\cdot\vec u+\vec u\cdot\vec g\ t=0$.

**Step 2.** $\vec u\cdot\vec g=-ug\sin\theta$, because $\vec g$ points down. So $u^2=ug\sin\theta\ t$ and $t=\dfrac u{g\sin\theta}$.

**Step 3.** Before landing: $\dfrac u{g\sin\theta}\lt\dfrac{2u\sin\theta}g$, so $\sin^2\theta\gt\dfrac12$: $\theta\gt\mathbf{45^\circ}$.

**🔍 Test.** Thrown straight up, $\theta=90^\circ$: $t=\frac ug$, the top. There $v=0$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M9](./02-solved-numericals.md#m9) · [A4](./02-solved-numericals.md#a4) · [JM8](./06-iit-jee.md#jm8) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** The ball passes the same height twice, and two angles reach the same point. This cannot be chance.

---

<a id="5-symmetry"></a>
## 🤿 5. Two answers, one quadratic

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** height over time: $y=u_yt-\frac12gt^2$.<br>
**The next question:** why do so many questions have **two** answers?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Two answers, one quadratic">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** At which times is the ball at the height $h$? $\dfrac12gt^2-u_yt+h=0$. This is a quadratic: **two** times, one going up, one coming down.

**Step 2.** Do not solve it. Use the sum and the product of its roots: $t_1+t_2=\dfrac{2u_y}g$ and $t_1t_2=\dfrac{2h}g$.

**Step 3.** So two times give you everything: $u_y=\dfrac12g(t_1+t_2)$ and $h=\dfrac12gt_1t_2$.

**Step 4.** The same with angles: $\theta$ and $90^\circ-\theta$ give one range $R$. Multiply the two times: $T_1T_2=\dfrac{2u\sin\theta}g\cdot\dfrac{2u\cos\theta}g=\dfrac{2R}g$.

**Step 5.** And a **negative** root? From a tower: $-h=ut-\dfrac12gt^2$. One root is the landing time $t_1$. The other is $-t_2$, and $t_2$ is the landing time when you throw **down** with the same speed. So $t_1t_2=\dfrac{2h}g=t_0^2$, where $t_0$ is the time when you simply drop it.

**⭐ Result.** Two times or two angles in the question? Look for the quadratic.

$$h=\frac12gt_1t_2\qquad T_1T_2=\frac{2R}g\qquad t_0=\sqrt{t_1t_2}$$

**📎 Also useful.**

- For the two angles also: $H_1H_2=\frac{R^2}{16}$ and $H_1+H_2=\frac{u^2}{2g}$.

</details>

> [!IMPORTANT]
> **Key idea:** Two times or two angles are the two roots of **one** quadratic.

> [!TIP]
> **Tip:** Use the sum and the product of the roots. They often give the answer without solving the quadratic.

> [!NOTE]
> **Note:** The top lies exactly in the middle between $t_1$ and $t_2$.



### ✋ Your turn

A ball thrown up passes a window after $1$ s and again after $3$ s. How high is the window, and how high does the ball go?

<details><summary>💡 Hint</summary>

Product for the window, sum for the speed.

</details>

<details><summary>✅ Answer</summary>

$h=\frac12\cdot10\cdot1\cdot3=\mathbf{15}$ **m**. $u=\frac12\cdot10\cdot4=20$ m/s, so the top is at $\frac{400}{20}=\mathbf{20}$ **m**.

</details>

### 🎓 Exam level

From a tower a stone is thrown straight up and lands after $9$ s. Thrown straight down with the same speed it lands after $4$ s. Find the time for a simple drop, the height and the speed.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Both throws belong to one quadratic. Which numbers are its two roots?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Roots $9$ and $-4$. Product: $t_0^2=9\cdot4=36$, so $t_0=\mathbf6$ **s**.

**Step 2.** $h=\frac12\cdot10\cdot36=\mathbf{180}$ **m**.

**Step 3.** Sum: $9-4=5=\dfrac{2u}g$, so $u=\mathbf{25}$ **m/s**.

**🔍 Test.** $25\cdot9-5\cdot81=225-405=-180$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [M8](./02-solved-numericals.md#m8) · [M10](./02-solved-numericals.md#m10) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** A quadratic can have two roots, one or **none**. What does "none" mean for a throw?

---

<a id="6-reach"></a>
## 🤿 6. Every point you can hit, and the border

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** one speed and every angle: each angle has its own path.<br>
**The next question:** which points can I **never** hit with this speed?

🎬 The angle changes, the speed stays. All paths stay under one border.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: All throws with one speed stay under one border curve">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Every point you can hit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Throw the time out of $x$ and $y$: $y=x\tan\theta-\dfrac{gx^2}{2u^2}(1+\tan^2\theta)$.

**Step 2.** Now turn the question round. The **point** $(x,y)$ is given, the **angle** is wanted. This is a quadratic in $\tan\theta$: depth 5 again!

**Step 3.** Two roots: a flat and a steep throw hit the point. No root: out of reach. **One** root: the point lies exactly on the border.

**Step 4.** Set the discriminant to zero: $x^2=4\cdot\dfrac{gx^2}{2u^2}\left(y+\dfrac{gx^2}{2u^2}\right)$. Solve for $y$: $y=\dfrac{u^2}{2g}-\dfrac{gx^2}{2u^2}$.

**Step 5.** Test it at the ends. Straight above you: $\dfrac{u^2}{2g}$, the height of a throw straight up. On the ground: $\dfrac{u^2}g$, the range at $45^\circ$. It fits.

**⭐ Result.** Border: $y=\dfrac{u^2}{2g}-\dfrac{gx^2}{2u^2}$

Least speed for a point: $u^2=g\left(y+\sqrt{x^2+y^2}\right)$, with $\tan\theta=\dfrac{u^2}{gx}$

**📎 Also useful.**

- The best direction halves the angle between the vertical and the line to the target.

</details>

> [!IMPORTANT]
> **Key idea:** Inside the border: two angles. On the border: one. Outside: none.

> [!NOTE]
> **Note:** The least-speed formula says exactly that the target lies **on** this border.

> [!WARNING]
> **Careful:** $45^\circ$ gives the longest throw only on **level** ground. For a higher target the best angle is steeper.



### ✋ Your turn

You throw with $20$ m/s. A bird sits $30$ m away and $10$ m high. Can you hit it at all?

<details><summary>💡 Hint</summary>

How high is the border at $x=30$ m?

</details>

<details><summary>✅ Answer</summary>

Border: $\frac{400}{20}-\frac{10\cdot900}{800}=20-11.25=8.75$ m. The bird sits higher: **no**, at no angle.

</details>

### 🎓 Exam level

With which least speed can a ball hit a point $40$ m away and $30$ m high? At which angle?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Least speed: the point is on the border. First the distance to the point.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Straight distance: $\sqrt{40^2+30^2}=50$ m.

**Step 2.** $u^2=10\cdot(30+50)=800$, $u=\mathbf{28.3}$ **m/s**.

**Step 3.** $\tan\theta=\dfrac{800}{10\cdot40}=2$, $\theta=\mathbf{63.4^\circ}$.

**🔍 Test.** The line to the target has $36.9^\circ$. The middle between $36.9^\circ$ and $90^\circ$ is $63.4^\circ$. Right.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3) · [A12](./02-solved-numericals.md#a12)

⬇️ **Why go deeper?** Until now the target stood still. What if thrower **and** target move?

---

<a id="6-frames"></a>
## 🤿 7. Change the observer

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** everything about **one** body in two directions.<br>
**The next question:** two bodies move at the same time. Do we need twice the work?

🎬 Left: two curved paths. Right: the same motion seen from ball B. Ball A comes on a straight line.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Two balls in the air, seen from the ground and from ball B">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Change the observer">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Sit on B.** You feel at rest. So take away from every body what B does: its place, its velocity, its acceleration.

**Step 2.** $\vec r_{AB}=\vec r_A-\vec r_B$. Take the slope (depth 1): $\vec v_{AB}=\vec v_A-\vec v_B$. Once more: $\vec a_{AB}=\vec a_A-\vec a_B$.

**Step 3.** Two balls in the air both have $\vec g$. So $\vec a_{AB}=\vec g-\vec g=0$. Seen from B, ball A flies on a **straight line** with constant velocity. The green pieces of depth 4 cancel.

**Step 4.** Now "how close do they come?" is simple geometry: drop a perpendicular from B on this line.

**Step 5.** Careful: times, distances between them and "do they meet?" are the same for every observer. Speeds and paths are **not**. For those go back to the ground.

**⭐ Result.** $$\vec v_{AB}=\vec v_A-\vec v_B\qquad\vec a_{AB}=\vec a_A-\vec a_B$$

Then B stands still, and one body is left.

**📎 Also useful.**

| Problem | Seen from B |
|---|---|
| bolt falls in a lift going up with $a$ | free fall with $g+a$, from rest |
| runner behind a starting bus | starts with $u$, slows down with $a$: catches it if $u^2\ge2ad$ |
| two ships | straight line, drop a perpendicular |

</details>

> [!IMPORTANT]
> **Key idea:** Two moving bodies are hard. One body and one fixed point are easy.

> [!TIP]
> **Tip:** Take away the velocity **and** the acceleration of B. Many students forget the acceleration.

> [!WARNING]
> **Careful:** Lengths, times and "do they meet?" are the same for both observers. Speeds and distances travelled are **not**. Go back to the ground for those.



### ✋ Your turn

A bus stands $16$ m in front of a runner and starts with $2\ \mathrm{m/s^2}$. He runs $10$ m/s. Does he catch it? When?

<details><summary>💡 Hint</summary>

Sit in the bus. With which speed does he come, and what slows him down?

</details>

<details><summary>✅ Answer</summary>

Seen from the bus: $u=10$, slowing with $2$. $10^2=100\ge2\cdot2\cdot16=64$: **yes**. $10t-t^2=16$: $t=\mathbf2$ **s** (the second root, $8$ s: the bus passes him again).

</details>

### 🎓 Exam level

Two towers of equal height stand $100$ m apart. From tower A a ball is thrown horizontally towards B with $30$ m/s. At the same moment a ball is thrown straight up from B with $40$ m/s. How close do the balls come, and when?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Both have the same $\vec g$. So sit on ball B: what does the path of A look like? Then only geometry.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Seen from B: $\vec v=(30,0)-(0,40)=(30,-40)$, size $50$ m/s. Start: A is at $(-100,0)$.

**Step 2.** Distance of B from this line: $\dfrac{|\vec r\times\vec v|}{|\vec v|}=\dfrac{100\cdot40}{50}=\mathbf{80}$ **m**.

**Step 3.** Time: $t=-\dfrac{\vec r\cdot\vec v}{v^2}=\dfrac{3000}{2500}=\mathbf{1.2}$ **s**.

**🔍 Test.** After $1.2$ s: A is $36$ m along, so $64$ m are left sideways. Up and down they are $40\cdot1.2=48$ m apart. $\sqrt{64^2+48^2}=80$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M14](./02-solved-numericals.md#m14) · [A1](./02-solved-numericals.md#a1) · [A5](./02-solved-numericals.md#a5) · [JM9](./06-iit-jee.md#jm9) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** In the air nobody steers. A boat does, while the ground under it, the water, moves too.

---

<a id="7-river"></a>
## 🤿 8. Steering in a moving river

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** two directions with one clock (depth 4), and how to change the observer (depth 7).<br>
**The next question:** where should the boat **point**? That depends on what you want.

🎬 The boat arrow swings round its circle. The red path reaches the other bank farther left or right. Watch where the drift is least.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The boat arrow swings: when does the path drift least?">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Steering in a moving river">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Seen from the bank: $\vec v=\vec v_{\text{boat}}+\vec v_{\text{stream}}$. That is depth 7, read backwards.

**Step 2.** Let the boat point $\theta$ upstream of straight across. **Across:** $v_b\cos\theta$. **Along:** $v_r-v_b\sin\theta$. The stream has no part across, so it can neither help nor slow the crossing.

**Step 3.** One clock: $t=\dfrac d{v_b\cos\theta}$ and drift $=(v_r-v_b\sin\theta)\ t$.

**Step 4.** **Quickest?** All of the boat across: $\theta=0$. **Exactly opposite?** Nothing along: $\sin\theta=\dfrac{v_r}{v_b}$. This needs $v_b\gt v_r$.

**Step 5.** **Stream faster than the boat?** Draw the stream first, then the boat arrow from its tip. Its end lies on a circle. The path with the least drift is the **steepest** red line that still touches the circle. So red and blue are at a **right angle**: $\sin\theta=\dfrac{v_b}{v_r}$.

**⭐ Result.** Quickest: $t=\dfrac d{v_b}$. Opposite: $\sin\theta=\dfrac{v_r}{v_b}$. Least drift with $v_b\lt v_r$: $\sin\theta=\dfrac{v_b}{v_r}$.

The smaller speed always stands on top.

**📎 Also useful.**

- Rain is the same with a minus: rain seen by you $=$ rain $-$ you.
- Want to steer yourself? 🎮 [River training](https://namansinghpatel.github.io/JEE-Forge/play/kinematics-river.html)

</details>

> [!IMPORTANT]
> **Key idea:** "Reach the opposite bank fastest" and "reach the point exactly opposite" are different questions with different headings.

> [!NOTE]
> **Note:** An aeroplane in a wind is the same problem. Replace the stream by the wind.

> [!WARNING]
> **Careful:** Measure $\theta$ from the right line. Many questions ask for the angle with the **stream**, not with straight across.



### ✋ Your turn

River $200$ m, boat $5$ m/s, stream $3$ m/s. Find the quickest crossing with its drift, and the time to land exactly opposite.

<details><summary>💡 Hint</summary>

For "opposite": the boat arrow is the longest side of the triangle.

</details>

<details><summary>✅ Answer</summary>

Quickest: $\frac{200}5=\mathbf{40}$ **s**, drift $3\cdot40=\mathbf{120}$ **m**. Opposite: across $\sqrt{25-9}=4$ m/s, $\mathbf{50}$ **s**.

</details>

### 🎓 Exam level

A man swims with **half** the speed of the stream. The river is $50$ m wide. Which angle with the **direction of the stream** gives the least drift, and how large is it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Slower than the stream: use the circle. And watch from where the question measures the angle.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\sin\theta=\dfrac{v_b}{v_r}=\dfrac12$: $\theta=30^\circ$ upstream of straight across.

**Step 2.** From the direction of the stream: $90^\circ+30^\circ=\mathbf{120^\circ}$.

**Step 3.** Take $v_b=1$, $v_r=2$. Across: $\cos30^\circ=\dfrac{\sqrt3}2$. Along: $2-\dfrac12=\dfrac32$. Drift $=50\cdot\dfrac{3/2}{\sqrt3/2}=50\sqrt3=\mathbf{86.6}$ **m**.

**🔍 Test.** Straight across: $50\cdot2=100$ m. The tilt makes it smaller. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [A7](./02-solved-numericals.md#a7) · [A15](./02-solved-numericals.md#a15)

⬇️ **Why go deeper?** We know **where** things are and who sees them. One question is left: what does the acceleration do on a **bent** path?

---

<a id="9-bending"></a>
## 🤿 9. What bends a path

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** acceleration is the change of the velocity **arrow**.<br>
**The next question:** does acceleration always make a body faster or slower?

🎬 Gravity never changes. But its part along the path and its part across the path change all the time.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The pull of gravity split: along the path and across it">

<img src="./assets/deep/depth9.webp" width="600" alt="9. What bends a path">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Split $\vec a$ into two parts: one **along** the velocity, one **across** it.

**Step 2.** The part along makes the arrow longer or shorter: it changes the **speed**. $a_t=\dfrac{d|\vec v|}{dt}$.

**Step 3.** The part across only **turns** the arrow. In the time $dt$ it adds $a_n\ dt$ sideways, so the arrow turns by the angle $d\alpha=\dfrac{a_n\ dt}v$.

**Step 4.** In this time the body goes $v\ dt$. Going $v\ dt$ while turning by $d\alpha$ is a piece of a circle with the radius $r=\dfrac{v\ dt}{d\alpha}=\dfrac{v^2}{a_n}$.

**Step 5.** Test: constant speed on a circle has $a_t=0$ and $a_n=\dfrac{v^2}r$. That is the famous formula of the next chapters, and you have just derived it.

**⭐ Result.** $$a_t=\frac{d|\vec v|}{dt}\qquad a_n=\frac{v^2}r\qquad a=\sqrt{a_t^2+a_n^2}$$

**📎 Also useful.**

- A thrown ball: at the top all of $g$ is across. There the path is bent most: $r=\frac{u^2\cos^2\theta}g$.
- Angle between $\vec v$ and $\vec a$: below $90^\circ$ faster, above $90^\circ$ slower, $90^\circ$ only turning.

</details>

> [!IMPORTANT]
> **Key idea:** Along the path: faster or slower. Across the path: only turning.

> [!TIP]
> **Tip:** Radius of a path: take the speed at this point, and only the part of $\vec a$ **across** the velocity.

> [!WARNING]
> **Careful:** $\left|\dfrac{d\vec v}{dt}\right|$ is the whole acceleration. $\dfrac{d|\vec v|}{dt}$ is only the part along the path.



### ✋ Your turn

A ball leaves with $15$ m/s sideways and $20$ m/s up. How large is the radius of its path at the top?

<details><summary>💡 Hint</summary>

What is its speed at the top? Which part of $g$ is across?

</details>

<details><summary>✅ Answer</summary>

Speed at the top $15$ m/s, all of $g$ across: $r=\frac{225}{10}=\mathbf{22.5}$ **m**.

</details>

### 🎓 Exam level

A particle moves so that $x=2t$ and $y=t^2$ (in metres and seconds). Find $a_t$, $a_n$ and the radius of the path at $t=1$ s.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First both arrows, $\vec v$ and $\vec a$. Then the part of $\vec a$ along $\vec v$ is a projection.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\vec v=(2,2t)=(2,2)$, speed $2\sqrt2$ m/s. $\vec a=(0,2)$.

**Step 2.** $a_t=\dfrac{\vec a\cdot\vec v}{|\vec v|}=\dfrac4{2\sqrt2}=\mathbf{\sqrt2}\ \mathrm{m/s^2}$.

**Step 3.** $a_n=\sqrt{a^2-a_t^2}=\sqrt{4-2}=\mathbf{\sqrt2}\ \mathrm{m/s^2}$.

**Step 4.** $r=\dfrac{v^2}{a_n}=\dfrac8{\sqrt2}=4\sqrt2=\mathbf{5.7}$ **m**.

**🔍 Test.** $\vec v$ points at $45^\circ$, $\vec a$ straight up: both parts must be equal. Right.

</details>

🎯 **More of this kind:** [A9](./02-solved-numericals.md#a9) · [P15](./03-practice.md#p15) · [P30](./03-practice.md#p30) · [P39](./03-practice.md#p39)

⬇️ **Why go deeper?** You are nearly at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Slope and area | 1, 2, 3 | Short pieces are always simple. Add them up. |
| Two directions, one clock | 4, 5, 6, 9 | Split, find the time in one direction, use it in the other. |
| Change the observer | 7, 8 | If two things move, sit on one of them. |

### 🏁 The last dive

A ball is thrown with $25$ m/s at $53^\circ$ ($\sin=0.8$, $\cos=0.6$). At the same moment a car, $12$ m in front of the thrower, starts from rest and drives away with a constant acceleration. The ball lands in the car (at the launch level). Find the acceleration of the car, and the speed of the ball **as the driver sees it**.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Who sets the clock? The ball, with its **upward** part (depth 4).
2. How far is the car then? Equation with $s$, $a$, $t$ from rest (depth 2).
3. "As the driver sees it": change the observer (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**The clock (depth 4).** Up $20$ m/s, so $T=4$ s. Sideways $15\cdot4=60$ m.

**The car (depth 2).** It must go $60-12=48$ m in $4$ s from rest: $48=\dfrac12a\cdot16$, so $a=\mathbf6\ \mathrm{m/s^2}$. Its speed then is $24$ m/s.

**The observer (depth 7).** Ball over ground $(15,-20)$, car $(24,0)$. Seen from the car: $(-9,-20)$, speed $\sqrt{81+400}=\mathbf{21.9}$ **m/s**.

**🔍 Does it make sense?** The ball comes **from the front** for the driver, because the car is already faster than the ball sideways. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Rescue run](https://namansinghpatel.github.io/JEE-Forge/play/kinematics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** A range must come out in metres: $\frac{u^2}g$ yes, $\frac ug$ no.
- **Special angle.** A slope formula must become the level formula at $\alpha=0$.
- **Extreme values.** No stream: no drift. No drag: $\frac{u^2}{2g}$.
- **Sign.** A negative time: before the start, or the other throw (depth 5). A negative velocity: the other way.
- **Size.** A ball thrown with $20$ m/s cannot go farther than $40$ m on level ground.

</details>

> [!TIP]
> **Tip:** Do the special-angle check on every formula you are not sure of. It catches most wrong memories, including wrong formulas printed in books and on posters.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> [!WARNING]
> **Careful:**
> - [ ] **Distance or displacement?** Look for a point where $v=0$.
> - [ ] **Negative acceleration** is not always slowing down. Compare the signs of $v$ and $a$.
> - [ ] **Average velocity $=\frac{u+v}2$** only for constant acceleration.
> - [ ] **Is the acceleration constant?** If it depends on $t$, $x$ or $v$: depth 3.
> - [ ] **At the top** of a path the speed is $u\cos\theta$, not zero, and $a=g$.
> - [ ] **$T$, $H$, $R$ formulas** only for landing at the launch level.
> - [ ] **Slope:** is $\theta$ measured from the horizontal or from the slope?
> - [ ] **Released from a moving body:** it keeps the velocity of that body.
> - [ ] **Rope pulling a boat:** $\frac u{\cos\theta}$, not $u\cos\theta$.
> - [ ] **Read the value of $g$** in the question.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
