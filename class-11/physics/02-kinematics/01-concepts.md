# Kinematics — Concepts

> **Class 11 · Physics · Chapter 2** — motion in a straight line, motion in a plane, relative velocity
> **Prerequisites:** basic algebra and trigonometry, simple differentiation and integration for the Advanced sections
> **JEE weightage:** High. Every later mechanics chapter uses these ideas.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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
