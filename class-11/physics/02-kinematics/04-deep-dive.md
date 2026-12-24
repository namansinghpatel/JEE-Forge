# Kinematics — Deep Dive

> The habits that make kinematics fast and safe. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Graphs are calculus in disguise](#1-graphs-are-calculus)
2. [Which equation should I use?](#2-which-equation)
3. [Drag: finite distance, endless time](#3-drag)
4. [Projectiles as vectors](#4-projectiles-as-vectors)
5. [Two times, two angles: hidden symmetry](#5-symmetry)
6. [Sit on one body](#6-frames)
7. [River: what exactly is being asked?](#7-river)
8. [Check your answer in ten seconds](#8-checks)
9. [Exam traps checklist](#9-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-graphs-are-calculus"></a>
## 1. Graphs are calculus in disguise

![1. Graphs are calculus in disguise](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Going **down** the list $x \to v \to a$, take the slope. Going **up**, take the area.
$$v = \frac{dx}{dt},\quad a = \frac{dv}{dt} \qquad\qquad \Delta x = \int v\ dt,\quad \Delta v = \int a\ dt$$

- The area of $a$–$t$ gives only the **change** in velocity. You still need the starting velocity.
- A $v$–$t$ graph with a sharp corner has a sudden change in $a$. The $x$–$t$ graph stays smooth there.
- For "start from rest, stop at rest" problems, draw the $v$–$t$ triangle or trapezium. The area is the distance.

> [!TIP]
> Start and stop with acceleration $\alpha$ and retardation $\beta$ in total time $T$, never at constant speed: $\thickspace v_{max} = \dfrac{\alpha\beta T}{\alpha+\beta}$, distance $= \tfrac12v_{max}T$. The triangle gives this in two lines.

</details>

---

<a id="2-which-equation"></a>
## 2. Which equation should I use?

![2. Which equation should I use?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Constant acceleration.** List $u, v, a, s, t$. You know three of them, you want a fourth. Use the equation that leaves out the fifth.

| Missing | Equation |
|---|---|
| $s$ | $v = u+at$ |
| $v$ | $s = ut+\tfrac12at^2$ |
| $t$ | $v^2 = u^2+2as$ |
| $a$ | $s = \tfrac12(u+v)t$ |
| $u$ | $s = vt-\tfrac12at^2$ |

**Varying acceleration.** Look at what $a$ depends on and what is asked:

- time asked → $a = \dfrac{dv}{dt}$
- distance asked → $a = v\dfrac{dv}{dx}$

> [!IMPORTANT]
> If you are given $x$ as a function of $t$, **differentiate**. If you are given $a$, **integrate** and use the starting values. If $v$ is given as a function of $x$, then $a = v\dfrac{dv}{dx}$ at once.

</details>

---

<a id="3-drag"></a>
## 3. Drag: finite distance, endless time

![3. Drag: finite distance, endless time](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A boat with its engine off has $a = -kv$.
$$\frac{dv}{dt} = -kv \ \Rightarrow\ v = ue^{-kt} \qquad\qquad v\frac{dv}{dx} = -kv \ \Rightarrow\ v = u-kx$$

It never quite stops, but it never goes beyond $\dfrac uk$ either.

With $a = -kv^2$ it is the other way round: $v = ue^{-kx}$, so without other forces it has **no** limit on distance.

**Falling with drag.** The body speeds up until drag balances gravity. Then $a = 0$ and it falls at its **terminal speed**. A ball thrown up and falling back with drag:

- goes less high than $\dfrac{u^2}{2g}$,
- returns **slower** than it was thrown,
- takes **longer to come down** than to go up.

> [!TIP]
> The last point needs no calculation. At each height it is slower coming down than going up, because drag keeps taking energy away.

</details>

---

<a id="4-projectiles-as-vectors"></a>
## 4. Projectiles as vectors

![4. Projectiles as vectors](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\vec v = \vec u+\vec gt \qquad \vec r = \vec ut+\tfrac12\vec gt^2$$

Without gravity the ball would be at $\vec ut$ on the straight line of throw. Gravity just drops it by $\tfrac12gt^2$ below that point.

- **Change in velocity** in any time $t$ is $gt$, straight down. It does not depend on the angle.
- **Velocity perpendicular to the launch velocity:** $\vec u\cdot\vec v = 0$ gives $t = \dfrac{u}{g\sin\theta}$. This happens before landing only if $\theta > 45°$.
- **Aim at a target that is dropped at the same moment:** both fall $\tfrac12gt^2$ below their gravity-free positions, so you hit it whatever the speed, if it has not reached the ground.
- **All points you can hit** with speed $u$ lie under the curve $y = \dfrac{u^2}{2g}-\dfrac{gx^2}{2u^2}$.

> [!NOTE]
> The least-speed formula $u^2 = g\left(y+\sqrt{x^2+y^2}\right)$ says exactly that the target lies on this curve.

</details>

---

<a id="5-symmetry"></a>
## 5. Two times, two angles: hidden symmetry

![5. Two times, two angles: hidden symmetry](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Same height at $t_1$ and $t_2$** (same launch). The top is midway in time:
$$u\sin\theta = \tfrac12g(t_1+t_2) \qquad h = \tfrac12gt_1t_2$$

**Same range at $\theta$ and $90°-\theta$** (same speed):
$$T_1T_2 = \frac{2R}{g} \qquad H_1H_2 = \frac{R^2}{16} \qquad H_1+H_2 = \frac{u^2}{2g}$$

**Tower.** Thrown up with $u$ it lands after $t_1$. Thrown down with $u$ it lands after $t_2$. Dropped, it takes $\sqrt{t_1t_2}$.

> [!TIP]
> When a problem gives **two times** or **two angles**, look for the quadratic behind them. Its sum and product of roots give the answer without solving it.

</details>

---

<a id="6-frames"></a>
## 6. Sit on one body

![6. Sit on one body](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two moving bodies are hard. One body and one fixed point are easy.

1. Choose the body to sit on, say B.
2. Subtract B's velocity **and** acceleration from the other body.
3. Solve the simple problem that is left.

| Problem | What you see from B |
|---|---|
| Two projectiles in the air | a straight line at constant velocity |
| Bolt falling in a rising lift ($a$ up) | free fall with $g+a$, starting from rest |
| Runner chasing a bus that starts from rest | starts at $u$, retardation $a$. Catches it if $u^2 \ge 2ad$ |
| Two ships | a straight line. Drop a perpendicular on it |

> [!WARNING]
> Lengths, times and "do they meet" are the same in both frames. Speeds and distances travelled are **not**. Go back to the ground for those.

</details>

---

<a id="7-river"></a>
## 7. River: what exactly is being asked?

![7. River: what exactly is being asked?](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Only the part of the boat's velocity **across** the stream decides the time. The stream never helps or delays the crossing.

Let the heading be $\theta$ upstream of straight across:
$$t = \frac{d}{v_b\cos\theta} \qquad \text{drift} = (v_r-v_b\sin\theta)\ t$$

- **Least time:** $\cos\theta = 1$. Accept the drift.
- **Zero drift:** $v_b\sin\theta = v_r$. Possible only if $v_b > v_r$.
- **Least drift when $v_b < v_r$:** the ground velocity must be **perpendicular to the heading**, so $\sin\theta = \dfrac{v_b}{v_r}$.

> [!IMPORTANT]
> "Reach the opposite bank fastest" and "reach the point exactly opposite" are different questions with different headings.

> [!NOTE]
> An aeroplane in a wind is the same problem. Replace the stream by the wind.

</details>

---

<a id="8-checks"></a>
## 8. Check your answer in ten seconds

![8. Check your answer in ten seconds](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **Units.** A range must come out in metres: $\dfrac{u^2}{g}$ ✓, $\dfrac ug$ ✗.
- **Special angle.** A slope formula must become the level-ground formula at $\alpha = 0$.
- **Extreme values.** No stream ($v_r = 0$) must give no drift. No drag ($k \to 0$) must give $\dfrac{u^2}{2g}$.
- **Sign.** A negative time means "before you started the clock". A negative velocity means "the other way".
- **Size.** A thrown ball at $20$ m/s cannot go farther than $40$ m on level ground.

> [!TIP]
> Do the special-angle check on every formula you are not sure of. It catches most wrong memories, including wrong formulas printed in books and on posters.

</details>

---

<a id="9-exam-traps"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

> [!WARNING]
> - **Distance or displacement?** Look for a point where $v = 0$.
> - **Negative acceleration** is not always slowing down. Compare the signs of $v$ and $a$.
> - **Average velocity $= \dfrac{u+v}{2}$** only for constant acceleration.
> - **Is the acceleration constant?** If it depends on $t$, $x$ or $v$, use calculus.
> - **At the top** of a projectile's path the speed is $u\cos\theta$, not zero, and $a = g$.
> - **$T$, $H$, $R$ formulas** only for landing at the launch level.
> - **Slope angle:** is $\theta$ measured from the horizontal or from the slope?
> - **Released from a moving body:** it keeps the velocity of that body.
> - **Rope pulling a boat:** $\dfrac{u}{\cos\theta}$, not $u\cos\theta$.
> - **Read the value of $g$** given in the question.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md)
