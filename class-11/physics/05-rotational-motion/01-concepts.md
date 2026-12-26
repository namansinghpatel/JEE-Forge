# Rotational Motion — Concepts

> **Class 11 · Physics · Chapter 5** — centre of mass, torque, moment of inertia, angular momentum, rolling
> **Prerequisites:** [Laws of Motion](../03-laws-of-motion/01-concepts.md), [Work, Energy & Power](../04-work-energy-power/01-concepts.md), vectors
> **JEE weightage:** Very high. One of the most important mechanics chapters in Main and Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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
