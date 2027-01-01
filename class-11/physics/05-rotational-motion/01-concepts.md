# Rotational Motion — Concepts

> **Class 11 · Physics · Chapter 5** — centre of mass, torque, moment of inertia, angular momentum, rolling
> **Prerequisites:** [Laws of Motion](../03-laws-of-motion/01-concepts.md), [Work, Energy & Power](../04-work-energy-power/01-concepts.md), vectors
> **JEE weightage:** Very high. One of the most important mechanics chapters in Main and Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Centre of mass](#1-centre-of-mass)
2. [Motion of the centre of mass](#2-motion-of-com)
3. [Angular motion](#3-angular-kinematics)
4. [Torque and equilibrium](#4-torque)
5. [Moment of inertia](#5-moment-of-inertia)
6. [Torque, energy and power](#6-second-law)
7. [Angular momentum](#7-angular-momentum)
8. [Rolling](#8-rolling)

**Advanced (JEE Main & Advanced depth):**

9. [Rolling with a push, a pull or a spin](#9-rolling-advanced)
10. [Hinged rods and the hinge force](#10-hinged)
11. [Hits and jerks: collisions with rods](#11-collisions)
12. [Toppling and ladders](#12-toppling)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Rotational Motion concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "where is the centre of mass", a hole is cut out | weighted mean; a hole is a negative mass | [1](#1-centre-of-mass) |
| "walks on a boat", "bursts in the air" | follow the centre of mass | [2](#2-motion-of-com) |
| "rpm", "number of turns" | the three equations with $\theta,\omega,\alpha$ | [3](#3-angular-kinematics) |
| "does not turn", beam, ladder at rest | torque about the point with most unknown forces | [4](#4-torque) |
| "moment of inertia about ..." | known axis + parallel or perpendicular axis theorem | [5](#5-moment-of-inertia) |
| heavy pulley, flywheel, "angular acceleration" | $\tau=I\alpha$, tensions are different | [6](#6-second-law) |
| a rod swings, "angular velocity when vertical" | energy, centre of mass falls | [6](#6-second-law) |
| "pulls in", "drops on", "sticks" and turns | $L$ stays the same | [7](#7-angular-momentum) |
| "rolls without slipping" | $v=R\omega$; energy factor $1+\frac{k^2}{R^2}$ | [8](#8-rolling) |
| thread, spool, "starts to roll" | torque about the contact point | [9](#9-rolling-advanced) |
| "force at the hinge" | $\alpha$ first, then $F=Ma$ for the centre | [10](#10-hinged) |
| a hit on a rod | free or hinged? | [11](#11-collisions) |
| "topples", "slides or topples" | normal force at the edge | [12](#12-toppling) |

</details>

---

<a id="1-centre-of-mass"></a>
## 1. Centre of mass

![1. Centre of mass](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The centre of mass (COM) is the average position of the mass, each part weighted by its mass:
$$\boxed{\vec r_{cm} = \frac{m_1\vec r_1+m_2\vec r_2+\cdots}{m_1+m_2+\cdots} = \frac1M\int\vec r\ dm}$$

- Two masses: it lies on the line joining them, **closer to the heavier one**. $m_1d_1 = m_2d_2$.
- A uniform symmetric body: it lies on every axis of symmetry.
- It may lie **outside** the material, as in a ring.

| Uniform body | Position of COM |
|---|---|
| Triangle (plate) | $\tfrac h3$ above the base |
| Half ring | $\tfrac{2R}{\pi}$ from the centre |
| Half disc | $\tfrac{4R}{3\pi}$ from the centre |
| Hollow hemisphere | $\tfrac R2$ from the centre |
| Solid hemisphere | $\tfrac{3R}{8}$ from the centre |
| Solid cone | $\tfrac h4$ above the base |
| Hollow cone (no base) | $\tfrac h3$ above the base |

**Body with a hole:** treat the hole as a **negative mass** at its own centre:
$$x_{cm} = \frac{M_{whole}x_1-m_{hole}x_2}{M_{whole}-m_{hole}}$$

> [!TIP]
> Break any shape into simple parts. Replace each part by a point mass at its own COM.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Several masses, or a body made of parts, must be replaced by one point.
- Clue words: "centre of mass", "a disc is cut out".

**When does it fail?** It is not the middle, unless the masses are equal and the body is symmetric.

**Do not mix it up with.** With a hole, divide by the mass that is **left**, not by the full mass.

**Small example.** $1$ kg at $x=0$ and $4$ kg at $x=5$ m. Centre of mass?

$\dfrac{1(0)+4(5)}5=4$ m.

**30-second question.** Can the centre of mass lie outside the body?

<details><summary>Answer</summary>

Yes. For a ring it lies in the empty middle.

</details>

</details>

📖 [Lesson 1: One special point](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1)

---

<a id="2-motion-of-com"></a>
## 2. Motion of the centre of mass

![2. Motion of the centre of mass](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\vec v_{cm} = \frac{m_1\vec v_1+m_2\vec v_2+\cdots}{M} \qquad \vec P = M\vec v_{cm}$$

Internal forces cancel in pairs, so only **outside** forces matter:
$$\boxed{\vec F_{ext} = M\vec a_{cm}}$$

- No outside force: $\vec v_{cm}$ is constant. If it was at rest, the COM **stays at the same point**.
- This works separately along each direction. A man walking on a boat: no outside **horizontal** force, so the COM does not move sideways.
- A shell that bursts in the air: the COM goes on along the old parabola, until a piece hits the ground.

> [!WARNING]
> "No outside force" does not mean "COM at rest". It means "COM keeps its velocity".

> [!NOTE]
> The kinetic energy of a system splits into two parts: $K = \tfrac12Mv_{cm}^2+K_{\text{relative to COM}}$. Internal forces can change only the second part.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Parts of a system move against each other, but nothing from **outside** pushes along that direction.
- Clue words: "smooth floor", "boat at rest", "explodes".

**When does it fail?** If there is an outside force (friction, a hinge), the centre of mass is accelerated.

**Do not mix it up with.** Distances "on the boat" and distances "from the shore" are different.

**Small example.** $2$ kg moves at $3$ m/s, $1$ kg is at rest. Velocity of the centre of mass?

$\dfrac{2(3)+0}3=2$ m/s.

**30-second question.** The two bodies now stick together. What is the velocity of the centre of mass after that?

<details><summary>Answer</summary>

Still $2$ m/s. Forces inside the system do not change it.

</details>

</details>

📖 [Lesson 2: Only outside forces can move it](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3)

---

<a id="3-angular-kinematics"></a>
## 3. Angular motion

![3. Angular motion](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In a **rigid body** the distances between particles never change. When it turns about a fixed axis, every particle moves in a circle. All have the **same** $\theta$, $\omega$ and $\alpha$.

| Linear | Angular | Link at distance $r$ |
|---|---|---|
| $s$ | $\theta$ (radian) | $s = r\theta$ |
| $v$ | $\omega = \dfrac{d\theta}{dt}$ | $v = r\omega$ |
| $a_t$ | $\alpha = \dfrac{d\omega}{dt}$ | $a_t = r\alpha$ |

A particle also has the inward acceleration $a_c = \omega^2r$. The total is $\sqrt{a_t^2+a_c^2}$.

**For constant $\alpha$:**
$$\omega = \omega_0+\alpha t \qquad \theta = \omega_0t+\tfrac12\alpha t^2 \qquad \omega^2 = \omega_0^2+2\alpha\theta$$

Direction of $\vec\omega$: curl the fingers of the right hand along the rotation. The thumb gives $\vec\omega$, **along the axis**.

> [!TIP]
> $1$ turn $= 2\pi$ rad. $N$ rpm $= \dfrac{2\pi N}{60}$ rad/s. Always use radians in these formulas.

> [!WARNING]
> $\alpha<0$ means slowing down only if $\omega>0$. If both are negative, the body is speeding up in the other sense.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A body turns about a fixed axis and the angular acceleration is constant.
- Clue words: "revolutions", "rpm", "comes to rest in ... turns".

**When does it fail?** $v=\omega r$ needs $\omega$ in rad/s, never in rpm.

**Do not mix it up with.** $a_t=r\alpha$ changes the speed. $a_c=\omega^2r$ is there even at constant speed.

**Small example.** A wheel starts from rest with $\alpha=2\ \mathrm{rad/s^2}$. Angle after $5$ s?

$\theta=\tfrac12(2)(25)=25$ rad, about $4$ turns.

**30-second question.** Two points on a turning disc, one at $r$, one at $2r$. Compare $\omega$ and $v$.

<details><summary>Answer</summary>

Same $\omega$. The outer one has twice the $v$.

</details>

</details>

📖 [Lesson 3: Same angle, different speeds](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) · 🎓 [JA6](./06-iit-jee.md#ja6)

---

<a id="4-torque"></a>
## 4. Torque and equilibrium

![4. Torque and equilibrium](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Torque is the turning effect of a force about a point:
$$\boxed{\vec\tau = \vec r\times\vec F \qquad \tau = rF\sin\theta = F\times(\text{perpendicular distance})}$$

The perpendicular distance from the point to the line of the force is the **lever arm**. If the line passes through the point, the torque is zero.

> [!IMPORTANT]
> Always say **about which point**. The same force has different torques about different points.

**Equilibrium of a rigid body** needs both:
$$\sum\vec F = 0 \qquad \sum\vec\tau = 0$$

- If the forces add to zero, the total torque is the same about every point. So choose any point you like.
- Choose the point where the **most unknown forces** act. They disappear from the equation.
- Weight acts at the centre of gravity. In uniform gravity this is the COM.
- A **couple** is a pair of equal and opposite forces a distance $d$ apart. It gives a torque $Fd$ and no net force.

> [!NOTE]
> Torque and work both have the unit N m, but only work is written in joules.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Something turns, or something must **not** turn.
- Torque = force × perpendicular distance from the axis to the line of the force.

**When does it fail?** A force whose line goes through the axis has no torque about it.

**Do not mix it up with.** For balance you need **both**: forces add to zero and torques add to zero.

**Small example.** A $30$ kg child sits $2$ m from the middle of a seesaw. Where must a $40$ kg child sit?

$300(2)=400x$, $x=1.5$ m.

**30-second question.** Why do you take the torque about the hinge or the foot?

<details><summary>Answer</summary>

Unknown forces at that point drop out of the equation.

</details>

</details>

📖 [Lesson 4: What makes a body turn?](./00-learn.md#l4), [Lesson 5: When nothing turns](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M13](./02-solved-numericals.md#m13) [M15](./02-solved-numericals.md#m15) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10) [JA3](./06-iit-jee.md#ja3)

---

<a id="5-moment-of-inertia"></a>
## 5. Moment of inertia

![5. Moment of inertia](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Moment of inertia $I$ plays the part of mass in rotation:
$$\boxed{I = \sum mr^2 = \int r^2\ dm = Mk^2}$$

$r$ is the distance **from the axis**. $k$ is the **radius of gyration**. $I$ depends on the axis and on how far out the mass lies.

| Body | Axis | $I$ |
|---|---|---|
| Rod, length $L$ | centre, perpendicular | $\tfrac1{12}ML^2$ |
| Rod, length $L$ | end, perpendicular | $\tfrac13ML^2$ |
| Ring, hollow cylinder | own axis | $MR^2$ |
| Disc, solid cylinder | own axis | $\tfrac12MR^2$ |
| Solid sphere | diameter | $\tfrac25MR^2$ |
| Hollow sphere | diameter | $\tfrac23MR^2$ |
| Ring | diameter | $\tfrac12MR^2$ |
| Disc | diameter | $\tfrac14MR^2$ |
| Rectangle $a\times b$ | centre, perpendicular | $\tfrac1{12}M(a^2+b^2)$ |

**Parallel axes** (any body), distance $d$ from the axis through the COM:
$$\boxed{I = I_{cm}+Md^2}$$

**Perpendicular axes** (**flat bodies only**), $z$ perpendicular to the plane:
$$\boxed{I_z = I_x+I_y}$$

> [!WARNING]
> - The parallel axis theorem must **start from the COM axis**. To go from one end axis to another, go through the COM.
> - The perpendicular axis theorem fails for spheres and cylinders.

> [!TIP]
> Moments of inertia about the **same axis** add and subtract. That handles holes and joined bodies.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A rotating body appears. First ask: which body, and which **axis**?
- Known formula for the centre, then move the axis.

**When does it fail?** $I=I_{cm}+Md^2$ works only **from the centre of mass**. You cannot jump from one end to another point directly.

**Do not mix it up with.** $I_z=I_x+I_y$ is only for **flat** bodies.

**Small example.** A ring has $MR^2$ about its centre axis. And about a tangent parallel to it?

$MR^2+MR^2=2MR^2$.

**30-second question.** Same mass and radius: ring or disc, which is harder to turn?

<details><summary>Answer</summary>

The ring. All its mass is far from the axis.

</details>

</details>

📖 [Lesson 6: What resists turning?](./00-learn.md#l6), [Lesson 7: Rings, discs, rods: one idea instead of a table](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [A13](./02-solved-numericals.md#a13) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA4](./06-iit-jee.md#ja4)

---

<a id="6-second-law"></a>
## 6. Torque, energy and power

![6. Torque, energy and power](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For a fixed axis, or about the COM:
$$\boxed{\tau_{net} = I\alpha}$$

$$K = \tfrac12I\omega^2 \qquad W = \int\tau\ d\theta \qquad P = \tau\omega$$

**A real pulley** has mass, so the tensions on its two sides are **different**:

- each block: $F = ma$,
- pulley: $(T_2-T_1)R = I\alpha$,
- string does not slip: $a = R\alpha$.

For masses $m_1<m_2$ over a disc of mass $M$: $\thickspace a = \dfrac{(m_2-m_1)g}{m_1+m_2+\frac M2}$.

> [!TIP]
> In the denominator, a pulley or drum counts as an extra mass $\dfrac{I}{R^2}$: $\tfrac M2$ for a disc, $M$ for a ring.

> [!WARNING]
> A block hanging from a drum does **not** pull it with $mg$. It pulls with $T$, and $T<mg$ while the block speeds up downward.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A torque changes the rotation about a fixed axis.
- Time or force wanted: $\tau=I\alpha$. Speed after an angle or a height wanted: energy.

**When does it fail?** A pulley **with mass** has different tensions on its two sides.

**Do not mix it up with.** The string turns the pulley with the **tension**, not with the weight of the block.

**Small example.** $10$ N pulls on a string round a disc, $M=4$ kg, $R=0.5$ m. Find $\alpha$.

$I=\tfrac12(4)(0.25)=0.5$. $\tau=5$ N m. $\alpha=10\ \mathrm{rad/s^2}$.

**30-second question.** A $1$ kg block now hangs there instead of the $10$ N pull. Is $\alpha$ the same?

<details><summary>Answer</summary>

No, smaller. The block accelerates, so the tension is less than $10$ N.

</details>

</details>

📖 [Lesson 8: The law of turning](./00-learn.md#l8), [Lesson 9: Energy in a turning body](./00-learn.md#l9) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [M7](./02-solved-numericals.md#m7) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-angular-momentum"></a>
## 7. Angular momentum

![7. Angular momentum](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- Particle: $\vec L = \vec r\times\vec p$, size $mv\times$ (perpendicular distance of its line from the point).
- Rigid body about a fixed symmetry axis: $L = I\omega$.
- Body that moves **and** spins: $L = Mv_{cm}d+I_{cm}\omega$, with signs. $d$ is the perpendicular distance of the COM's path from the point.

$$\boxed{\vec\tau_{ext} = \frac{d\vec L}{dt}}$$

**No outside torque about a point or axis: $L$ about it is conserved.**
$$I_1\omega_1 = I_2\omega_2$$

- A skater pulls her arms in: $I$ falls, $\omega$ rises.
- Planets: the Sun's pull has no torque about the Sun, so $mvr_\perp$ is constant. They move fastest when nearest.

> [!IMPORTANT]
> $L$ conserved does **not** mean energy conserved. $K = \dfrac{L^2}{2I}$. When $I$ decreases, $K$ increases: the skater's muscles do work. When a ring is dropped on a spinning disc, $K$ decreases: friction makes heat.

> [!WARNING]
> A particle moving in a **straight line** has angular momentum about any point not on that line.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- The shape or the mass changes while nothing outside turns the system.
- Clue words: "pulls in her arms", "dropped on a disc", "walks to the centre".

**When does it fail?** Two discs on **different** axles: the axles push, so $I_1\omega_1+I_2\omega_2$ is not conserved.

**Do not mix it up with.** $L$ stays the same, kinetic energy usually does not.

**Small example.** $I$ falls from $4$ to $1\ \mathrm{kg\thinspace m^2}$, $\omega$ was $3$ rad/s. New $\omega$?

$4(3)=1\cdot\omega$, $\omega=12$ rad/s.

**30-second question.** What happened to the kinetic energy?

<details><summary>Answer</summary>

From $18$ J to $72$ J. The muscles did $54$ J of work.

</details>

</details>

📖 [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12) · ✏️ [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A15](./02-solved-numericals.md#a15) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9) [JA3](./06-iit-jee.md#ja3)

---

<a id="8-rolling"></a>
## 8. Rolling

![8. Rolling](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Rolling = the COM moves with $v$ **and** the body spins with $\omega$ about it. **Pure rolling** means that the contact point does not slip:
$$\boxed{v = R\omega \qquad a = R\alpha}$$

On fixed ground the contact point is at rest for an instant, and the top moves at $2v$.

**Energy:**
$$K = \tfrac12Mv^2+\tfrac12I\omega^2 = \tfrac12Mv^2\left(1+\frac{k^2}{R^2}\right)$$

**Down a slope** of angle $\theta$, from rest, height $h$:
$$\boxed{a = \frac{g\sin\theta}{1+\frac{k^2}{R^2}} \qquad v = \sqrt{\frac{2gh}{1+\frac{k^2}{R^2}}}}$$

| Body | $\dfrac{k^2}{R^2}$ | $\dfrac{a}{g\sin\theta}$ | Energy | Place in a race |
|---|---|---|---|---|
| Solid sphere | $\tfrac25$ | $\tfrac57$ | $\tfrac7{10}Mv^2$ | 1 |
| Disc, solid cylinder | $\tfrac12$ | $\tfrac23$ | $\tfrac34Mv^2$ | 2 |
| Hollow sphere | $\tfrac23$ | $\tfrac35$ | $\tfrac56Mv^2$ | 3 |
| Ring, hollow cylinder | $1$ | $\tfrac12$ | $Mv^2$ | 4 |

**Friction needed:** $\thickspace f = \dfrac{Mg\sin\theta}{1+R^2/k^2}$ up the slope, so $\thickspace \mu\ge\dfrac{\tan\theta}{1+R^2/k^2}$.

> [!IMPORTANT]
> In pure rolling on fixed ground friction is **static** and does **no work**. Energy is conserved.

> [!WARNING]
> On a perfectly smooth slope a body released from rest does not roll. It slides with $a = g\sin\theta$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- A round body moves and turns without slipping.
- Energy is conserved, static friction does no work. $K=\tfrac12Mv^2\left(1+\dfrac{k^2}{R^2}\right)$.

**When does it fail?** While it slips, $v\ne R\omega$ and energy is lost.

**Do not mix it up with.** Friction is $f\le\mu N$, as large as needed. It is not automatically $\mu N$.

**Small example.** A ring rolls at $2$ m/s, $M=1$ kg. Kinetic energy?

$\tfrac12(1)(4)(1+1)=4$ J.

**30-second question.** Full can or empty can of the same shape: which one rolls down faster?

<details><summary>Answer</summary>

The full (solid) one. A smaller share of its energy goes into turning.

</details>

</details>

📖 [Lesson 10: Rolling is moving plus turning](./00-learn.md#l10), [Lesson 11: The race down the slope](./00-learn.md#l11) · ✏️ [B15](./02-solved-numericals.md#b15) [M6](./02-solved-numericals.md#m6) [M8](./02-solved-numericals.md#m8) [M14](./02-solved-numericals.md#m14) [A12](./02-solved-numericals.md#a12) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5)

---

<a id="9-rolling-advanced"></a>
## 9. Rolling with a push, a pull or a spin

![9. Rolling with a push, a pull or a spin](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Force $F$ at height $h$ above the centre** (below the centre: $h$ negative). Take torque about the contact point:
$$\boxed{a = \frac{F}{M}\cdot\frac{1+\frac hR}{1+\frac{k^2}{R^2}}}$$

Then find friction from $F\pm f = Ma$. It can point **either way**:

- pulled at the centre ($h = 0$): friction **backward**,
- pulled at the top ($h = R$): friction **forward** (for a ring, zero),
- $h = \dfrac{k^2}{R}$: no friction needed. For a solid sphere this is $\tfrac25R$ above the centre.

**Spool.** Extend the line of the thread. If it passes above the contact point, the spool rolls towards the pull. If it passes below, away. If it passes **through** the contact point ($\cos\phi = \tfrac rR$), it cannot roll: it stays, or slides if you pull hard.

**Sliding first, rolling later.** Kinetic friction acts at the floor. About a point on the floor line it has no torque, so
$$Mv_0R+I\omega_0 = Mv_fR+I\frac{v_f}{R}$$

Thrown without spin: $v_f = \dfrac{v_0}{1+k^2/R^2}$. A solid sphere keeps $\tfrac57$ of its speed. Backspin counts as negative $\omega_0$.

> [!NOTE]
> $v_f$ does not depend on $\mu$. A rougher floor only makes rolling start sooner.

> [!WARNING]
> On a **moving** plank, pure rolling means that the contact point has the velocity of the plank, not zero.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- A rolling or slipping body is pulled by a thread, or starts with the wrong spin.
- Take the torque about the **contact point**: friction drops out.

**When does it fail?** Friction does not always point backward. Let the equation tell its sign.

**Do not mix it up with.** The point where the thread leaves the top moves at $2v$, not at $v$.

**Small example.** A solid cylinder ($M$) is pulled at its **centre** with $F$, no slipping. Find $a$.

About the contact point: $FR=\tfrac32MR^2\alpha$, so $a=\dfrac{2F}{3M}$.

**30-second question.** A ball is thrown without spin at $v_0$. Which part of $v_0$ is left when it rolls?

<details><summary>Answer</summary>

$\tfrac57v_0$, for every $\mu$.

</details>

</details>

📖 [Lesson 10: Rolling is moving plus turning](./00-learn.md#l10) · ✏️ [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) [A8](./02-solved-numericals.md#a8) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5)

---

<a id="10-hinged"></a>
## 10. Hinged rods and the hinge force

![10. Hinged rods and the hinge force](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Rod of length $L$ hinged at one end, released from the horizontal. After it has turned through $\theta$:

$$\text{Torque: }\ Mg\frac L2\cos\theta = \frac{ML^2}{3}\alpha \qquad \text{Energy: }\ Mg\frac L2\sin\theta = \frac12\cdot\frac{ML^2}{3}\omega^2$$

$$\alpha = \frac{3g\cos\theta}{2L} \qquad \omega^2 = \frac{3g\sin\theta}{L}$$

**Hinge force:** apply $\vec F = M\vec a_{cm}$. The COM is at $\tfrac L2$ and has two accelerations: $\alpha\tfrac L2$ along its path and $\omega^2\tfrac L2$ towards the hinge.

| | At release | When vertical |
|---|---|---|
| $\alpha$ | $\dfrac{3g}{2L}$ | $0$ |
| $\omega$ | $0$ | $\sqrt{\dfrac{3g}{L}}$ |
| Hinge force | $\tfrac14Mg$ up | $\tfrac52Mg$ up |

At release the free end accelerates at $\tfrac32g$, **more than $g$**.

> [!TIP]
> Order of work: energy for $\omega$, torque about the hinge for $\alpha$, then $F = Ma$ of the COM for the hinge force.

> [!WARNING]
> The torque equation about the hinge does not contain the hinge force. That is why it is easy. But it can never give you the hinge force either.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- A rod turns about a hinge and the **force at the hinge** is wanted.
- Torque about the hinge → $\alpha$. Energy → $\omega$. Then $F=Ma$ for the centre of mass.

**When does it fail?** The torque equation about the hinge can never give the hinge force. It has no arm there.

**Do not mix it up with.** The hinge force is not simply $Mg$: the centre of mass accelerates.

**Small example.** A rod of $1$ kg is held level by a hinge at one end and a thread at the other. Hinge force?

At rest: thread and hinge share the weight, $5$ N each.

**30-second question.** The thread is cut. Does the hinge force stay at $5$ N at once?

<details><summary>Answer</summary>

No. It falls to $\dfrac{Mg}4=2.5$ N.

</details>

</details>

📖 [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13) · ✏️ [M7](./02-solved-numericals.md#m7) [A1](./02-solved-numericals.md#a1) [A5](./02-solved-numericals.md#a5) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM9](./06-iit-jee.md#jm9)

---

<a id="11-collisions"></a>
## 11. Hits and jerks: collisions with rods

![11. Hits and jerks: collisions with rods](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Rod **hinged** | Rod **free** on a smooth table |
|---|---|---|
| Linear momentum | not conserved (hinge pushes) | conserved |
| Angular momentum | conserved about the hinge | conserved about any fixed point |
| Kinetic energy | only if elastic | only if elastic |

**Impulse $J$ at distance $x$ from the COM of a free body:**
$$J = Mv_{cm} \qquad Jx = I_{cm}\omega$$

**Elastic hit:** speed of separation = speed of approach, for the two **points** that touch.

**Sweet spot.** A rod hinged at its top and hit at $\tfrac23L$ below the hinge: the hinge feels no jerk. For any body: $x = \dfrac{I_{hinge}}{Md}$, where $d$ is the distance from the hinge to the COM.

> [!IMPORTANT]
> Split every problem into **event** and **process**. The hit is an event: use momentum. The swing after it is a process: use energy.

> [!WARNING]
> If a particle sticks to a **free** rod, the COM shifts. Take $L$ and $I$ about the **new** COM.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A body is hit for a very short time.
- Hinged: $L$ about the hinge. Free: $\vec p$ **and** $L$ about the centre of mass.

**When does it fail?** Linear momentum is not conserved for a hinged rod. The hinge gives a jerk.

**Do not mix it up with.** After "sticks", the free body turns about the **new** centre of mass.

**Small example.** A bullet with $L=2\ \mathrm{kg\thinspace m^2/s}$ about the hinge stays in a rod, total $I=0.5$. Find $\omega$.

$2=0.5\omega$, $\omega=4$ rad/s.

**30-second question.** Is the swing after the hit also solved with $L$?

<details><summary>Answer</summary>

No. Gravity gives a torque then. Use energy.

</details>

</details>

📖 [Lesson 12: The thing that stays: angular momentum](./00-learn.md#l12), [Lesson 13: Putting it together: one rod, six questions](./00-learn.md#l13) · ✏️ [A2](./02-solved-numericals.md#a2) [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6) [A11](./02-solved-numericals.md#a11) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9) [JA3](./06-iit-jee.md#ja3)

---

<a id="12-toppling"></a>
## 12. Toppling and ladders

![12. Toppling and ladders](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

As you push harder, the normal force moves towards the front edge. At the edge it can move no further, and the body **topples**.

**Block** (base $b$, height $H$) on a slope:

- topples when $\tan\theta>\dfrac bH$ (the line of the weight leaves the base),
- slides when $\tan\theta>\mu$.

Whichever angle is **smaller** happens first.

**Pushed horizontally at height $h$ on a level floor:** toppling needs $Fh>Mg\tfrac b2$, sliding needs $F>\mu Mg$. It slides first if $h<\dfrac{b}{2\mu}$.

**Ladder, smooth wall, rough floor, angle $\theta$ with the floor:** torque about the foot gives
$$N_{wall} = \frac{Mg}{2\tan\theta} \qquad \boxed{\mu\ge\frac{1}{2\tan\theta}}$$

A person climbing higher makes $N_{wall}$ grow, so the ladder is most likely to slip when the person is near the top.

> [!TIP]
> A lower centre of mass and a wider base make a body harder to topple. That is why racing cars are low and wide.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A tall body is tilted or pushed, or a ladder may slip.
- Clue words: "topple", "tip over", "just about to".

**When does it fail?** The normal force does not always act in the middle of the base. It moves towards the lower edge.

**Do not mix it up with.** Sliding needs force $\gt \mu N$. Toppling needs torque beyond the edge. Check both, the smaller one wins.

**Small example.** A box $0.3$ m wide and $0.6$ m high on a slope. At which angle does it topple?

$\tan\theta=\dfrac{0.3}{0.6}=0.5$, $\theta=26.6°$.

**30-second question.** $\mu=0.4$ for this box. What happens first?

<details><summary>Answer</summary>

It slides, at $\tan\theta=0.4$.

</details>

</details>

📖 [Lesson 5: When nothing turns](./00-learn.md#l5) · ✏️ [M13](./02-solved-numericals.md#m13) [A9](./02-solved-numericals.md#a9) [A14](./02-solved-numericals.md#a14) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1) [JA5](./06-iit-jee.md#ja5)

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Finding the centre of mass | [B1](./02-solved-numericals.md#b1--two-masses-on-a-line), [B2](./02-solved-numericals.md#b2--three-masses-on-a-triangle) | [M1](./02-solved-numericals.md#m1--disc-with-a-hole) | [P18](./03-practice.md#p18--uneven-rod) |
| Motion of the centre of mass | [B3](./02-solved-numericals.md#b3--velocity-of-the-centre-of-mass) | [M2](./02-solved-numericals.md#m2--walking-on-a-boat), [M3](./02-solved-numericals.md#m3--shell-bursts-at-the-top) | [P37](./03-practice.md#p37--a-pole-falls-on-ice) |
| Moment of inertia | [B8](./02-solved-numericals.md#b8--four-masses-on-a-square), [B10](./02-solved-numericals.md#b10--two-tangents-to-a-disc) | [P39](./03-practice.md#p39--wire-square) | [A13](./02-solved-numericals.md#a13--moment-of-inertia-with-a-hole) |
| Pulleys with mass | [B11](./02-solved-numericals.md#b11--torque-on-a-flywheel) | [M4](./02-solved-numericals.md#m4--block-on-a-heavy-pulley), [M5](./02-solved-numericals.md#m5--atwood-machine-real-pulley) | [A8](./02-solved-numericals.md#a8--cylinder-pulled-by-a-falling-block) |
| Equilibrium, toppling | [P11](./03-practice.md#p11--see-saw) | [M13](./02-solved-numericals.md#m13--ladder-on-a-smooth-wall), [M15](./02-solved-numericals.md#m15--beam-on-two-supports) | [A9](./02-solved-numericals.md#a9--slide-or-topple), [A14](./02-solved-numericals.md#a14--ladder-that-loses-the-wall) |
| Conserving $L$ | [B13](./02-solved-numericals.md#b13--skater) | [M9](./02-solved-numericals.md#m9--ring-dropped-on-a-disc), [M10](./02-solved-numericals.md#m10--walking-to-the-centre) | [A15](./02-solved-numericals.md#a15--two-discs-rub-at-their-rims), [P43](./03-practice.md#p43--skaters-on-a-rope) |
| Rolling on a slope | [B15](./02-solved-numericals.md#b15--rolling-sphere) | [M6](./02-solved-numericals.md#m6--rolling-down-a-slope), [M8](./02-solved-numericals.md#m8--the-race-down-the-slope) | [A7](./02-solved-numericals.md#a7--sphere-on-a-loop), [P44](./03-practice.md#p44--rolling-off-a-globe) |
| Rolling with forces | [P34](./03-practice.md#p34--pull-at-the-centre) | [A3](./02-solved-numericals.md#a3--pulling-a-spool) | [P33](./03-practice.md#p33--cylinder-on-a-moving-plank), [P45](./03-practice.md#p45--plank-on-rollers) |
| Sliding to rolling | [M12](./02-solved-numericals.md#m12--from-sliding-to-rolling) | [P36](./03-practice.md#p36--spinning-disc-put-down) | [A4](./02-solved-numericals.md#a4--ball-with-backspin), [P35](./03-practice.md#p35--where-to-hit-a-billiard-ball) |
| Hinged rods | [M7](./02-solved-numericals.md#m7--a-rod-swings-down) | [A1](./02-solved-numericals.md#a1--hinged-rod-force-at-the-hinge) | [P38](./03-practice.md#p38--falling-mast) |
| Collisions with rods | [P31](./03-practice.md#p31--elastic-hit-on-a-hinged-rod) | [A5](./02-solved-numericals.md#a5--clay-on-a-hanging-rod) | [A2](./02-solved-numericals.md#a2--particle-sticks-to-a-free-rod), [A6](./02-solved-numericals.md#a6--the-sweet-spot) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> Outside forces move the **centre of mass**: $\vec F = M\vec a_{cm}$. Outside torques change the **spin**: $\tau = I\alpha$. No outside torque: $L = I\omega$ is conserved. Pure rolling: $v = R\omega$, and energy is $\tfrac12Mv^2\left(1+\dfrac{k^2}{R^2}\right)$. Choose the point for torque so that the unknown forces drop out.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
