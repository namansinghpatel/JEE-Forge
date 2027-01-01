# Kinematics — Concepts

> **Class 11 · Physics · Chapter 2** — motion in a straight line, motion in a plane, relative velocity
> **Prerequisites:** basic algebra and trigonometry, simple differentiation and integration for the Advanced sections
> **JEE weightage:** High. Every later mechanics chapter uses these ideas.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [The basic quantities, and vectors](#1-basic-quantities)
2. [Speed, velocity and acceleration](#2-speed-velocity-acceleration)
3. [Motion graphs: slopes and areas](#3-motion-graphs)
4. [Equations for constant acceleration](#4-equations-of-motion)
5. [Motion under gravity](#5-motion-under-gravity)
6. [Projectile motion](#6-projectile-motion)
7. [Relative velocity](#7-relative-velocity)

**Advanced (JEE Main & Advanced depth):**

8. [Non-uniform acceleration — the calculus of motion](#8-non-uniform-acceleration)
9. [Projectile, advanced — height, slope, targets](#9-projectile-advanced)
10. [Relative motion, advanced — closest approach, river, rain](#10-relative-motion-advanced)
11. [Linked motions — ropes, ladders and chases](#11-linked-motions)
12. [Motion on a curve — turning and speeding up](#12-curved-motion)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Kinematics concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "distance" **and** "displacement" | does it turn back? Find where $v=0$ | [1](#1-basic-quantities) |
| "average speed" | total distance ÷ total time, nothing else | [2](#2-speed-velocity-acceleration) |
| "speeding up or slowing down" | compare the signs of $v$ and $a$ | [2](#2-speed-velocity-acceleration) |
| a graph, or "speeds up, then slows down" | slope and area of $v$–$t$ | [3](#3-motion-graphs) |
| "uniform acceleration", "brakes" | three equations; choose by the letter that is **missing** | [4](#4-equations-of-motion) |
| "dropped", "thrown up", "released from a balloon" | one equation with signs, $a=-g$ | [5](#5-motion-under-gravity) |
| "thrown at an angle", "thrown horizontally" | two motions, one clock | [6](#6-projectile-motion) |
| two moving bodies: "meet", "cross", "catch" | sit on one of them | [7](#7-relative-velocity) |
| $a$ given with $t$, $x$ or $v$ in it | $a=\frac{dv}{dt}=v\frac{dv}{dx}$ | [8](#8-non-uniform-acceleration) |
| "on a slope", "hits a target" | new axes, or the path equation | [9](#9-projectile-advanced) |
| river, rain, "least distance between" | velocity triangle, perpendicular | [10](#10-relative-motion-advanced) |
| rope, ladder, "always moves towards" | write the length, differentiate | [11](#11-linked-motions) |
| a circle with changing speed, "radius of curvature" | $a_t$ and $a_n$ | [12](#12-curved-motion) |

</details>

---

<a id="1-basic-quantities"></a>
## 1. The basic quantities, and vectors

![1. The basic quantities, and vectors](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Kinematics describes **how** things move. It does not ask **why**. That is the next chapter.

- **Position** — where the body is, measured from an origin. On a line: $x$. In a plane: $\vec r = x\hat i+y\hat j$.
- **Distance** — length of the path. A scalar, never negative, never decreases.
- **Displacement** — change in position, $\Delta\vec r = \vec r_f-\vec r_i$. A vector. On a line it can be $+$, $-$ or $0$.

$$\boxed{\text{distance} \ge |\text{displacement}|}$$

They are equal only for motion along a straight line **without turning back**.

**Vectors you need:**

- Components: $A_x = A\cos\theta$, $A_y = A\sin\theta$, with $\theta$ measured anticlockwise from $+x$. The signs come out by themselves.
- Sum of two vectors with angle $\theta$ between them: $R = \sqrt{A^2+B^2+2AB\cos\theta}$. So $|A-B| \le R \le A+B$.
- Dot product: $\vec A\cdot\vec B = AB\cos\theta = A_xB_x+A_yB_y$. It is zero when they are perpendicular.

> [!WARNING]
> If you measure $\theta$ from another axis, or use the small angle in another quadrant, decide the signs by **looking at the picture**. Do not put an extra minus on $\cos120°$. It is already negative.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- The path is bent, or the body turns back.
- Clue words: "distance and displacement", "angle between two vectors", "components".

**When does it fail?** $R=\sqrt{A^2+B^2+2AB\cos\theta}$ needs the angle between the two arrows when they start at the **same point**.

**Do not mix it up with.** **Distance** never gets smaller. **Displacement** can go back to zero.

**Small example.** You walk $3$ m east, then $4$ m north. Find distance and displacement.

Distance $3+4=7$ m. Displacement $\sqrt{3^2+4^2}=5$ m.

**30-second question.** Two forces of $5$ N and $3$ N act on a body. Can their sum be $1$ N?

<details><summary>Answer</summary>

No. The smallest possible sum is $5-3=2$ N.

</details>

</details>

📖 [Lesson 1: How far did you go, and where are you now?](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [M2](./02-solved-numericals.md#m2) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA9](./06-iit-jee.md#ja9)

---

<a id="2-speed-velocity-acceleration"></a>
## 2. Speed, velocity and acceleration

![2. Speed, velocity and acceleration](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Quantity | Definition | Type |
|---|---|---|
| Average speed | total distance ÷ total time | scalar |
| Average velocity | $\dfrac{\Delta\vec r}{\Delta t}$ | vector |
| Velocity (at an instant) | $\vec v = \dfrac{d\vec r}{dt}$ | vector |
| Average acceleration | $\dfrac{\Delta\vec v}{\Delta t}$ | vector |
| Acceleration (at an instant) | $\vec a = \dfrac{d\vec v}{dt}$ | vector |

**Speed** at an instant is the magnitude of velocity. Average speed is **not** always the magnitude of average velocity: average speed $\ge$ |average velocity|.

- Equal **distances** at $v_1$, $v_2$: average speed $= \dfrac{2v_1v_2}{v_1+v_2}$.
- Equal **times** at $v_1$, $v_2$: average speed $= \dfrac{v_1+v_2}{2}$.

### The angle between $\vec v$ and $\vec a$: speeding up or slowing down?

Acceleration alone does not decide it. What matters is how $\vec a$ points **relative to** $\vec v$. The dot product captures this, with $\phi$ the angle between them:
$$\vec v\cdot\vec a = va\cos\phi$$

The rate of change of **speed** is the part of $\vec a$ along $\vec v$:
$$\boxed{\frac{d|\vec v|}{dt} = \frac{\vec v\cdot\vec a}{|\vec v|} = a\cos\phi}$$

| Angle $\phi$ | $\vec v\cdot\vec a$ | What happens |
|---|---|---|
| less than $90°$ | positive | **speeding up** |
| exactly $90°$ | zero | speed not changing at that instant, only the **direction** turns |
| more than $90°$ | negative | **slowing down** (retardation) |

> [!IMPORTANT]
> "Acceleration" does not mean "speeding up", and "negative acceleration" does not mean "slowing down". On a line, check the **signs**: $v$ and $a$ with the same sign → speeding up. Opposite signs → slowing down. A body moving in the $-x$ direction with $a<0$ is speeding up.

**Examples:**

- **Ball thrown straight up.** Going up: $\phi = 180°$, slowing. Coming down: $\phi = 0°$, speeding up.
- **Car braking.** Velocity forward, acceleration backward: slowing, whichever way the car points.
- **Uniform circular motion.** Velocity along the tangent, acceleration to the centre: always $\phi = 90°$, so the speed stays constant.
- **Projectile.** $\phi$ is obtuse on the way up (slowing), $90°$ at the top (least speed), acute on the way down (speeding up).

> [!TIP]
> So acceleration does two jobs. The part **along** the velocity, $a_t = a\cos\phi$, changes the **speed**. The part **perpendicular** to it, $a_n = a\sin\phi$, changes the **direction**. Section 12 uses this.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- The question asks "how fast" over a whole trip, or whether a body speeds up.
- Clue words: "average speed", "retardation", "at rest".

**When does it fail?** $\dfrac{v_1+v_2}2$ is the average speed only for equal **times**, or for constant acceleration.

**Do not mix it up with.** Negative acceleration is not the same as slowing down. Slowing down means $v$ and $a$ have **opposite signs**.

**Small example.** $v=-6$ m/s and $a=-2\ \mathrm{m/s^2}$. Speeding up or slowing down?

Same sign: speeding up. One second later $v=-8$ m/s, so the speed is $8$ m/s.

**30-second question.** Half the way at $30$ km/h, half the way at $60$ km/h. Average speed?

<details><summary>Answer</summary>

$\dfrac{2(30)(60)}{90}=40$ km/h, not $45$.

</details>

</details>

📖 [Lesson 2: How fast, right now?](./00-learn.md#l2), [Lesson 3: Changing the velocity: acceleration](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [A13](./02-solved-numericals.md#a13) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA7](./06-iit-jee.md#ja7) [JA4](./06-iit-jee.md#ja4)

---

<a id="3-motion-graphs"></a>
## 3. Motion graphs: slopes and areas

![3. Motion graphs: slopes and areas](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Graph | Slope gives | Area gives |
|---|---|---|
| $x$–$t$ | velocity | nothing useful |
| $v$–$t$ | acceleration | displacement |
| $a$–$t$ | rate of change of acceleration | change in velocity |

- **Area below the time axis is negative.** Keep the signs for displacement. Add all areas as positive for distance.
- Where the $v$–$t$ graph **crosses** the axis, the body turns back.
- An $x$–$t$ graph that bends **upward** (like a cup) has $a>0$. Bending downward means $a<0$.

> [!WARNING]
> An $x$–$t$ graph is **not** a picture of the path. A curved $x$–$t$ graph can belong to a body moving on a perfectly straight road. It can also never be vertical, because that would need infinite speed.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- The motion has several parts, or a graph is given.
- Clue words: "then", "at once slows down", "stays constant till".

**When does it fail?** The area under an $x$–$t$ graph means nothing useful.

**Do not mix it up with.** **Slope** of $v$–$t$ is acceleration. **Area** of $v$–$t$ is displacement.

**Small example.** $v$ rises from $0$ to $8$ m/s in $4$ s. Find $a$ and the distance.

Slope: $\dfrac84=2\ \mathrm{m/s^2}$. Area: $\tfrac12(4)(8)=16$ m.

**30-second question.** The $v$–$t$ graph crosses the time axis. What does the body do there?

<details><summary>Answer</summary>

It stops for a moment and turns back.

</details>

</details>

📖 [Lesson 4: Reading motion from a graph](./00-learn.md#l4) · ✏️ [B5](./02-solved-numericals.md#b5) [M1](./02-solved-numericals.md#m1) · 🎓 [JM5](./06-iit-jee.md#jm5)

---

<a id="4-equations-of-motion"></a>
## 4. Equations for constant acceleration

![4. Equations for constant acceleration](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Initial velocity $u$, final velocity $v$, displacement $s$, time $t$:
$$\boxed{v = u+at \qquad s = ut+\tfrac12at^2 \qquad v^2 = u^2+2as}$$

Two more that save time:

- $s = \dfrac{u+v}{2}\cdot t$ — average velocity is $\dfrac{u+v}{2}$ **only** for constant $a$.
- Displacement in the nth second: $s_n = u+\dfrac a2(2n-1)$.

In a plane they become vector equations: $\vec v = \vec u+\vec at$ and $\vec s = \vec ut+\tfrac12\vec at^2$. Use them separately along $x$ and $y$.

**Useful results**

- Stopping distance $= \dfrac{u^2}{2a}$. Double the speed, **four** times the distance. Add $u\cdot t_{reaction}$ for a real driver.
- Starting from rest: distances in the 1st, 2nd, 3rd seconds are as $1:3:5$.
- Speed at the middle **point** $= \sqrt{\dfrac{u^2+v^2}{2}}$. Speed at the middle **time** $= \dfrac{u+v}{2}$.

> [!WARNING]
> Use these only when $a$ is **constant**. And $s$, $s_n$ are **displacements**. If the body turns back in between, find where $v = 0$ and split the motion to get the distance.

> [!TIP]
> Choose a positive direction first. Give $u$, $v$, $a$, $s$ their signs. Then let the algebra work, and do not change signs midway.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- The acceleration is **constant**. Say this aloud before you use the equations.
- List $u,v,a,s,t$. You know three, you want one. Take the equation **without** the fifth letter.

**When does it fail?** Not valid if $a$ depends on time, position or velocity. Then use Section 8.

**Do not mix it up with.** $s$ is displacement, not distance. $s_n$ is the way **in** the $n$th second, not **until** then.

**Small example.** A car goes from $10$ m/s to $20$ m/s in $50$ m. Find $a$.

$t$ is missing, so $v^2=u^2+2as$: $a=\dfrac{400-100}{100}=3\ \mathrm{m/s^2}$.

**30-second question.** The speed is doubled. What happens to the stopping distance?

<details><summary>Answer</summary>

It becomes four times as long, because $s=\dfrac{u^2}{2a}$.

</details>

</details>

📖 [Lesson 5: The three equations, made from one picture](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [A1](./02-solved-numericals.md#a1) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="5-motion-under-gravity"></a>
## 5. Motion under gravity

![5. Motion under gravity](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Near the Earth, without air drag, every body has the same acceleration $g \approx 9.8\ \mathrm{m/s^2}$ **downward**, going up or coming down.

Thrown up at speed $u$ from the ground:

| Quantity | Value |
|---|---|
| Time to the top | $\dfrac ug$ |
| Total time in air | $\dfrac{2u}{g}$ |
| Greatest height | $\dfrac{u^2}{2g}$ |
| Speed on return to the same level | $u$ |

Dropped from height $h$: $\thickspace t = \sqrt{\dfrac{2h}{g}}$, $\thickspace v = \sqrt{2gh}$.

From the top of a tower of height $h$, thrown **up** or **down** at the same speed, it lands with the same speed $\sqrt{u^2+2gh}$. Only the time is different.

> [!IMPORTANT]
> At the highest point the velocity is zero, but the acceleration is still $g$. If it were zero too, the ball would stay there.

> [!TIP]
> Do not split "up" and "down". With up positive, one equation handles the whole trip: $\thickspace -h = ut-\tfrac12gt^2$.

> [!WARNING]
> A body dropped from a balloon or a lift starts with the **velocity** of the balloon or lift, but not with its acceleration.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Only gravity acts and the motion is up or down.
- Clue words: "dropped" ($u=0$), "released from a rising balloon" ($u$ is up), "last second".

**When does it fail?** Not with air drag. The result $T=\dfrac{2u}g$ is only for landing at the starting **level**.

**Do not mix it up with.** At the top $v=0$, but $a$ is still $g$ downward.

**Small example.** A stone is thrown up at $10$ m/s from a $15$ m tower. When does it land?

Up positive: $-15=10t-5t^2$, so $t^2-2t-3=0$ and $t=3$ s. One equation for the whole trip.

**30-second question.** One ball is thrown up, one is thrown down, same speed, same tower. Which lands faster?

<details><summary>Answer</summary>

Both land with the same speed. The one thrown up lands later.

</details>

</details>

📖 [Lesson 6: Up and down again: free fall](./00-learn.md#l6) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M6](./02-solved-numericals.md#m6) [M7](./02-solved-numericals.md#m7) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7)

---

<a id="6-projectile-motion"></a>
## 6. Projectile motion

![6. Projectile motion](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

After launch only gravity acts. The horizontal and vertical motions are **independent**, and share the same time.

- **Horizontal:** constant velocity, $x = u\cos\theta\cdot t$.
- **Vertical:** free fall, $v_y = u\sin\theta-gt$ and $y = u\sin\theta\cdot t-\tfrac12gt^2$.

Launch and landing at the **same level**:

| Quantity | Formula |
|---|---|
| Time of flight | $T = \dfrac{2u\sin\theta}{g}$ |
| Greatest height | $H = \dfrac{u^2\sin^2\theta}{2g}$ |
| Range | $R = \dfrac{u^2\sin2\theta}{g}$ |
| Path | $y = x\tan\theta-\dfrac{gx^2}{2u^2\cos^2\theta} = x\tan\theta\left(1-\dfrac xR\right)$ |

> [!IMPORTANT]
> - Range is greatest at $45°$: $R_{max} = \dfrac{u^2}{g}$.
> - $\theta$ and $90°-\theta$ give the **same range**. For this pair $T_1T_2 = \dfrac{2R}{g}$.
> - $\dfrac HR = \dfrac{\tan\theta}{4}$.
> - The least speed is $u\cos\theta$, at the top.

**Thrown horizontally from height $h$:** $\thickspace t = \sqrt{\dfrac{2h}{g}}$, $\thickspace x = ut$, landing speed $\sqrt{u^2+2gh}$.

> [!WARNING]
> $T$, $H$ and $R$ above are for landing at the **launch level**. From a tower, or on a slope, go back to $x$ and $y$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A body flies freely **and** has a horizontal velocity.
- Clue words: "projectile", "range", "thrown horizontally".

**When does it fail?** $T$, $H$ and $R$ formulas fail if it lands higher or lower than it started.

**Do not mix it up with.** At the top only the **vertical** velocity is zero. The speed there is $u\cos\theta$.

**Small example.** A ball is thrown horizontally at $5$ m/s from $20$ m. Where does it land?

Vertical: $20=5t^2$, $t=2$ s. Horizontal: $x=5(2)=10$ m.

**30-second question.** A bullet is fired horizontally, another is dropped from the same height at the same moment. Which lands first?

<details><summary>Answer</summary>

Both together. The vertical motion does not know about the horizontal one.

</details>

</details>

📖 [Lesson 7: Two motions at the same time](./00-learn.md#l7), [Lesson 8: Throwing far: the projectile](./00-learn.md#l8) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-relative-velocity"></a>
## 7. Relative velocity

![7. Relative velocity](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The velocity of A as seen from B:
$$\boxed{\vec v_{AB} = \vec v_A-\vec v_B}$$

**On a line** give the velocities signs and subtract. Cars at $20$ and $30$ m/s: same direction, relative speed $10$ m/s. Opposite directions, $50$ m/s.

> [!WARNING]
> The sign of $v_{AB}$ does **not** tell you whether they are coming closer. That also depends on **who is ahead**. The gap closes when the one behind is faster.

**River and boat.** Ground velocity of the boat = its velocity in still water + velocity of the water.

**Rain and man.** Rain relative to the man $= \vec v_{rain}-\vec v_{man}$. He tilts the umbrella **towards** the side this rain comes from. For vertical rain that is forward, at $\tan\alpha = \dfrac{v_{man}}{v_{rain}}$ from the vertical.

> [!TIP]
> Two bodies falling or flying freely have **zero relative acceleration**. Seen from one, the other moves in a straight line at constant velocity.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- **Two** things move and the question is about the gap between them.
- Clue words: "relative to", "seems to", "cross", "overtake".

**When does it fail?** Do not use the relative velocity for a distance measured on the **ground**.

**Do not mix it up with.** $\vec v_{AB}=\vec v_A-\vec v_B$: the **observer** is subtracted.

**Small example.** A car at $25$ m/s is $100$ m behind a truck at $20$ m/s. When does it catch up?

Sit on the truck: the gap of $100$ m closes at $5$ m/s. $t=20$ s.

**30-second question.** Two stones are in free fall. What is their relative acceleration?

<details><summary>Answer</summary>

Zero. Seen from one, the other moves at constant velocity.

</details>

</details>

📖 [Lesson 9: Sit on the other one: relative velocity](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [M15](./02-solved-numericals.md#m15) [A5](./02-solved-numericals.md#a5) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6)

---

<a id="8-non-uniform-acceleration"></a>
## 8. Non-uniform acceleration — the calculus of motion

![8. Non-uniform acceleration — the calculus of motion](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

When $a$ is not constant, go back to the definitions:
$$\boxed{v = \frac{dx}{dt} \qquad a = \frac{dv}{dt} = v\frac{dv}{dx}}$$

| Acceleration given as | Write | You get |
|---|---|---|
| $a = f(t)$ | $dv = f(t)\ dt$ | $v(t)$, then $x(t)$ |
| $a = f(x)$ | $v\ dv = f(x)\ dx$ | $v(x)$ |
| $a = f(v)$, time asked | $\dfrac{dv}{f(v)} = dt$ | $v(t)$ |
| $a = f(v)$, distance asked | $\dfrac{v\ dv}{f(v)} = dx$ | $v(x)$ |

Put the starting and final values as **limits** of the integral.

**Two standard cases** (only this retardation acts, starting speed $u$):

- $a = -kv$: $\thickspace v = ue^{-kt}$ and $v = u-kx$. It never quite stops, yet travels only a finite distance $\dfrac uk$.
- $a = -kv^2$: $\thickspace v = ue^{-kx}$ and $\dfrac1v = \dfrac1u+kt$.

> [!TIP]
> From a $v^2$–$x$ graph, $a = \dfrac12\times$ slope. From a $v$–$x$ graph, $a = v\times$ slope.

> [!WARNING]
> With air drag, the journeys up and down need **different** equations. Drag always opposes the velocity, so it points down on the way up and up on the way down.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- The acceleration is a **formula** with $t$, $x$ or $v$.
- Time wanted: $a=\dfrac{dv}{dt}$. Distance wanted: $a=v\dfrac{dv}{dx}$.

**When does it fail?** Never put such an $a$ into $v^2=u^2+2as$.

**Do not mix it up with.** $\dfrac{dv}{dx}$ alone is **not** the acceleration. You must multiply by $v$.

**Small example.** $a=6t$, start from rest. Find $v$ at $t=2$ s.

$v=\displaystyle\int_0^26t\thinspace dt=3(2)^2=12$ m/s.

**30-second question.** $v=3x$. What is $a$ at $x=2$ m?

<details><summary>Answer</summary>

$v\dfrac{dv}{dx}=3x\cdot3=9x=18\ \mathrm{m/s^2}$.

</details>

</details>

📖 [Lesson 11: When the acceleration changes](./00-learn.md#l11) · ✏️ [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4) [A2](./02-solved-numericals.md#a2) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA1](./06-iit-jee.md#ja1) [JA8](./06-iit-jee.md#ja8)

---

<a id="9-projectile-advanced"></a>
## 9. Projectile, advanced — height, slope, targets

![9. Projectile, advanced — height, slope, targets](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Thrown at angle $\theta$ from a height $h$:** solve $-h = u\sin\theta\cdot t-\tfrac12gt^2$:
$$t = \frac{u\sin\theta+\sqrt{u^2\sin^2\theta+2gh}}{g}$$

**Up a slope of angle $\alpha$**, thrown at $\theta$ **from the horizontal**. Take axes along and perpendicular to the slope. Gravity splits into $g\sin\alpha$ and $g\cos\alpha$:
$$T = \frac{2u\sin(\theta-\alpha)}{g\cos\alpha} \qquad R = \frac{2u^2\cos\theta\sin(\theta-\alpha)}{g\cos^2\alpha}$$

- Greatest range up the slope: $\dfrac{u^2}{g(1+\sin\alpha)}$ at $\theta = 45°+\dfrac\alpha2$.
- Greatest range down the slope: $\dfrac{u^2}{g(1-\sin\alpha)}$ at $\theta = 45°-\dfrac\alpha2$.
- Hits the slope **at right angles**: the velocity along the slope is zero at impact.

**Reaching a target $(x, y)$:** put it in the path equation with $\dfrac1{\cos^2\theta} = 1+\tan^2\theta$. This is a quadratic in $\tan\theta$: two angles, one, or none. The least speed that works:
$$\boxed{u_{min}^2 = g\left(y+\sqrt{x^2+y^2}\right)}$$

> [!IMPORTANT]
> Choose axes that make the condition simple. From a height: horizontal and vertical. On a slope: along and perpendicular to the slope.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- A projectile lands on a slope, lands at another height, or must pass a point.
- Clue words: "up the slope", "clears a wall", "least speed to hit".

**When does it fail?** $45°$ is the best angle only for landing at the same level.

**Do not mix it up with.** On landing, $\tan\alpha=\dfrac{\text{drop}}{\text{distance}}$ is the direction of the **displacement**, not of the velocity.

**Small example.** What is the best angle for the longest throw **up** a $20°$ slope?

$45°+\dfrac{20°}2=55°$. It bisects the angle between slope and vertical.

**30-second question.** How do you put "hits the slope at right angles" into an equation?

<details><summary>Answer</summary>

The velocity **along** the slope is zero at that moment.

</details>

</details>

📖 [Lesson 8: Throwing far: the projectile](./00-learn.md#l8), [Lesson 13: Turn your paper: choose good axes](./00-learn.md#l13) · ✏️ [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [M11](./02-solved-numericals.md#m11) [A3](./02-solved-numericals.md#a3) [A12](./02-solved-numericals.md#a12) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10)

---

<a id="10-relative-motion-advanced"></a>
## 10. Relative motion, advanced — closest approach, river, rain

![10. Relative motion, advanced — closest approach, river, rain](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Closest approach.** Sit on B. A then moves along a straight line with $\vec v_{AB}$. Draw that line and drop a perpendicular on it from B. With $\vec r_0$ the starting position of A relative to B:
$$d_{min} = \frac{|\vec r_0\times\vec v_{AB}|}{|\vec v_{AB}|} \qquad t = -\frac{\vec r_0\cdot\vec v_{AB}}{|\vec v_{AB}|^2}$$

They collide only if $\vec v_{AB}$ points straight at B. If $t$ comes out negative, they are already moving apart. This needs both velocities constant, or equal accelerations.

**River of width $d$**, boat $v_b$ in still water, stream $v_r$:

| Goal | Heading | Time | Drift |
|---|---|---|---|
| Least time | straight across | $\dfrac{d}{v_b}$ | $\dfrac{v_rd}{v_b}$ |
| No drift (needs $v_b>v_r$) | upstream, $\sin\theta = \dfrac{v_r}{v_b}$ | $\dfrac{d}{\sqrt{v_b^2-v_r^2}}$ | $0$ |
| Least drift when $v_b<v_r$ | upstream, $\sin\theta = \dfrac{v_b}{v_r}$ | $\dfrac{d}{v_b\cos\theta}$ | $\dfrac{d\sqrt{v_r^2-v_b^2}}{v_b}$ |

Here $\theta$ is measured from the line **straight across**.

> [!WARNING]
> Look at which speed is on top. $\sin\theta$ can never be more than $1$, so the smaller speed is always on top.

**Rain seen by two different walkers.** Let the rain have components $(a, b)$. Subtract the man's velocity for each case. Two observations give two equations.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Three velocities form a triangle: swimmer, water, ground (or rain, man, rain seen by the man).
- Clue words: "directly opposite", "least time", "closest".

**When does it fail?** No drift is possible only if the boat is **faster** than the river.

**Do not mix it up with.** **Shortest path** and **shortest time** are two different crossings.

**Small example.** River $100$ m, flow $3$ m/s, boat $5$ m/s. Time to cross without drift?

Speed across $=\sqrt{5^2-3^2}=4$ m/s. $t=\dfrac{100}4=25$ s.

**30-second question.** Does a faster river change the time of the quickest crossing?

<details><summary>Answer</summary>

No. Only the velocity across the river counts. The drift becomes larger.

</details>

</details>

📖 [Lesson 10: River and rain](./00-learn.md#l10), [Lesson 12: Tied together: ropes, ladders and meeting ships](./00-learn.md#l12) · ✏️ [B15](./02-solved-numericals.md#b15) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13) [M14](./02-solved-numericals.md#m14) [A7](./02-solved-numericals.md#a7) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5) [JA10](./06-iit-jee.md#ja10)

---

<a id="11-linked-motions"></a>
## 11. Linked motions — ropes, ladders and chases

![11. Linked motions — ropes, ladders and chases](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Method:** write the fixed length, then differentiate it.

- **Boat pulled by a rope** at speed $u$ from height $h$: $\ell^2 = x^2+h^2$ gives $\ell\dot\ell = x\dot x$, so
$$\boxed{v_{boat} = \frac{u}{\cos\theta}}$$
where $\theta$ is the angle of the rope with the water. The boat moves **faster** than the rope.
- **Sliding ladder:** $x^2+y^2 = L^2$ gives $x\dot x+y\dot y = 0$.

> [!IMPORTANT]
> The ends of a tight rope, or of a rod, have **equal velocity components along its length**. That is the whole idea, and it needs no calculus.

**Chases.** Particles at the corners of a regular polygon of side $s$, each moving at $v$ towards the next one. The shape stays regular and shrinks. The side closes at $v-v\cos\dfrac{2\pi}{n}$:

| Shape | Closing speed | Time to meet |
|---|---|---|
| Triangle | $\dfrac{3v}{2}$ | $\dfrac{2s}{3v}$ |
| Square | $v$ | $\dfrac sv$ |
| Hexagon | $\dfrac v2$ | $\dfrac{2s}{v}$ |

Each particle travels $v\times$ time.

> [!TIP]
> For any "when do they meet" question, write how fast the **separation** shrinks: the part of the relative velocity along the line joining them.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Two bodies are tied by a rope or a rod, or one always runs towards the other.
- Clue words: "pulls in the rope", "ladder slides", "always towards the next one".

**When does it fail?** The component rule needs a rope that is **tight** and does not stretch.

**Do not mix it up with.** The rope speed is the **component** of the boat's velocity, not the other way round. So the boat is faster.

**Small example.** A rope is pulled in at $1$ m/s and makes $60°$ with the water. How fast is the boat?

$v\cos60°=1$, so $v=2$ m/s.

**30-second question.** The boat comes closer to the wall. Does it get faster or slower?

<details><summary>Answer</summary>

Faster: the angle grows, $\cos\theta$ gets smaller, $v=\dfrac u{\cos\theta}$ grows.

</details>

</details>

📖 [Lesson 12: Tied together: ropes, ladders and meeting ships](./00-learn.md#l12) · ✏️ [A6](./02-solved-numericals.md#a6) [A8](./02-solved-numericals.md#a8) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5) [JA10](./06-iit-jee.md#ja10)

---

<a id="12-curved-motion"></a>
## 12. Motion on a curve — turning and speeding up

![12. Motion on a curve — turning and speeding up](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Split the acceleration along and perpendicular to the velocity:
$$\boxed{a_t = \frac{dv}{dt} \qquad a_n = \frac{v^2}{r} \qquad a = \sqrt{a_t^2+a_n^2}}$$

Here $v$ is the **speed**, and $r$ is the radius of curvature of the path at that point.

- Uniform circular motion: $a_t = 0$, $a_n = \dfrac{v^2}{r} = \omega^2r$, with $v = \omega r$ and period $\dfrac{2\pi r}{v}$.
- Straight line: $a_n = 0$.

**Radius of curvature of a projectile.** Only $g$ acts. Its part perpendicular to the velocity is $g\cos\phi$, where $\phi$ is the angle of the velocity with the horizontal:
$$r = \frac{v^2}{g\cos\phi}$$

- At launch: $\dfrac{u^2}{g\cos\theta}$. At the top: $\dfrac{u^2\cos^2\theta}{g}$, the smallest value.

> [!WARNING]
> $\left|\dfrac{d\vec v}{dt}\right|$ is the full acceleration. $\dfrac{d|\vec v|}{dt}$ is only the tangential part. In uniform circular motion the first is $\dfrac{v^2}{r}$ and the second is zero.

> [!NOTE]
> Average acceleration over part of a circle uses the **vector** change $\Delta\vec v$. When the velocity turns through $\beta$ at constant speed, $|\Delta\vec v| = 2v\sin\dfrac\beta2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- The path is curved **and** you need the full acceleration.
- Clue words: "speed changes on a circle", "radius of curvature".

**When does it fail?** $\dfrac{dv}{dt}$ alone is the full acceleration only on a straight line.

**Do not mix it up with.** $a_t$ changes the **speed**. $a_n$ changes the **direction**.

**Small example.** A car at $10$ m/s on a circle of $50$ m gains $1.5$ m/s each second. Find its acceleration.

$a_t=1.5$, $a_n=\dfrac{100}{50}=2$. $a=\sqrt{1.5^2+2^2}=2.5\ \mathrm{m/s^2}$.

**30-second question.** Constant speed on a circle. Is the acceleration zero?

<details><summary>Answer</summary>

No. $a_t=0$, but $a_n=\dfrac{v^2}r$ points to the centre.

</details>

</details>

📖 [Lesson 3: Changing the velocity: acceleration](./00-learn.md#l3), [Lesson 13: Turn your paper: choose good axes](./00-learn.md#l13) · ✏️ [A4](./02-solved-numericals.md#a4) [A9](./02-solved-numericals.md#a9) · 🎓 [JA4](./06-iit-jee.md#ja4)

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Distance, displacement, turning back | [B4](./02-solved-numericals.md#b4--velocity-from-position) | [M2](./02-solved-numericals.md#m2--distance-is-not-displacement) | [A13](./02-solved-numericals.md#a13--reading-xt) |
| Graphs | [B5](./02-solved-numericals.md#b5--area-under-vt) | [M1](./02-solved-numericals.md#m1--start-and-stop) | [A14](./02-solved-numericals.md#a14--matching-find-the-acceleration), [P45](./03-practice.md#p45--quickest-trip) |
| Gravity, two bodies | [B8](./02-solved-numericals.md#b8--ball-thrown-up) | [M6](./02-solved-numericals.md#m6--stone-from-a-rising-balloon), [M7](./02-solved-numericals.md#m7--two-balls-2-s-apart) | [P21](./03-practice.md#p21--bolt-in-a-lift), [P29](./03-practice.md#p29--one-up-one-down) |
| Varying acceleration, drag | [P19](./03-practice.md#p19--approaching-a-limit) | [M3](./02-solved-numericals.md#m3--slowing-in-water), [M4](./02-solved-numericals.md#m4--acceleration-depends-on-position) | [A2](./02-solved-numericals.md#a2--thrown-up-against-air-drag), [P32](./03-practice.md#p32--drag-that-depends-on-v) |
| Projectile basics | [B10](./02-solved-numericals.md#b10--basic-projectile) | [M8](./02-solved-numericals.md#m8--same-height-twice), [M9](./02-solved-numericals.md#m9--over-the-wall) | [A4](./02-solved-numericals.md#a4--everything-about-one-projectile), [A12](./02-solved-numericals.md#a12--least-speed-to-hit-a-target) |
| Slopes and bounces | [M11](./02-solved-numericals.md#m11--throwing-down-a-slope) | [P25](./03-practice.md#p25--up-a-37-slope) | [A3](./02-solved-numericals.md#a3--longest-throw-on-a-slope), [A11](./02-solved-numericals.md#a11--bouncing-down-a-slope) |
| River, rain, wind | [B14](./02-solved-numericals.md#b14--umbrella), [B15](./02-solved-numericals.md#b15--straight-across-the-river) | [M12](./02-solved-numericals.md#m12--two-ways-to-cross), [M13](./02-solved-numericals.md#m13--rain-that-changes-direction) | [A7](./02-solved-numericals.md#a7--river-faster-than-the-swimmer), [A15](./02-solved-numericals.md#a15--aeroplane-in-a-wind) |
| Closest approach, collisions | [B13](./02-solved-numericals.md#b13--two-trains) | [M14](./02-solved-numericals.md#m14--closest-approach-of-two-ships) | [A5](./02-solved-numericals.md#a5--two-balls-meet-in-the-air), [P28](./03-practice.md#p28--will-they-collide) |
| Chases and linked motion | [P31](./03-practice.md#p31--just-catch-it) | [A6](./02-solved-numericals.md#a6--chasing-each-other) | [A8](./02-solved-numericals.md#a8--boat-pulled-by-a-rope), [P38](./03-practice.md#p38--sliding-ladder) |
| Curved paths | [P15](./03-practice.md#p15--faster-or-slower) | [P30](./03-practice.md#p30--average-acceleration-on-a-circle) | [A9](./02-solved-numericals.md#a9--when-do-the-two-accelerations-become-equal), [P39](./03-practice.md#p39--radius-of-curvature) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> Slope and area turn one graph into the next. Constant $a$: use $v = u+at$, $s = ut+\tfrac12at^2$, $v^2 = u^2+2as$ with signs. Varying $a$: use $a = \dfrac{dv}{dt} = v\dfrac{dv}{dx}$. A projectile is steady motion sideways and free fall vertically. For two moving bodies, sit on one of them: $\vec v_{AB} = \vec v_A-\vec v_B$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
