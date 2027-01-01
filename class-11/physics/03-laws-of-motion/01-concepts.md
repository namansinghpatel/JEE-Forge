# Laws of Motion — Concepts

> **Class 11 · Physics · Chapter 3** — Newton's laws, friction, connected bodies, circular motion
> **Prerequisites:** [Kinematics](../02-kinematics/01-concepts.md) (acceleration, vectors), resolving vectors
> **JEE weightage:** Very high. Almost every later mechanics chapter uses these ideas.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Force, inertia and Newton's first law](#1-first-law)
2. [Momentum, impulse and Newton's second law](#2-second-law)
3. [Newton's third law](#3-third-law)
4. [Free-body diagrams and equilibrium](#4-free-body-diagrams)
5. [Friction — static and kinetic](#5-friction)
6. [Connected bodies — strings, pulleys and contact](#6-connected-bodies)
7. [Circular motion](#7-circular-motion)

**Advanced (JEE Main & Advanced depth):**

8. [Pseudo force and accelerating frames](#8-pseudo-forces)
9. [Friction, advanced](#9-friction-advanced)
10. [Circular motion, advanced](#10-circular-advanced)
11. [Constraints — when accelerations are linked](#11-constraints)
12. [Variable mass — rockets, carts and belts](#12-variable-mass)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Laws of Motion concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "constant velocity", "at rest" | net force is zero | [1](#1-first-law) |
| "hits", "rebounds", "contact lasts" | impulse = change of momentum | [2](#2-second-law) |
| "recoil", "explodes" | total momentum stays the same | [3](#3-third-law) |
| "find the reaction", "partner force" | same type, two different bodies | [3](#3-third-law) |
| one block, several forces | draw it alone, choose axes | [4](#4-free-body-diagrams) |
| "rough", "just about to move" | needed friction against $\mu_sN$ | [5](#5-friction) |
| strings, pulleys, blocks in contact | first all together for $a$, then one alone | [6](#6-connected-bodies) |
| "turns", "curve", "circle" | which real force points inward? | [7](#7-circular-motion) |
| lift, car or wedge that **accelerates** | pseudo force, or look from the ground | [8](#8-pseudo-forces) |
| block on block, "least force", "range of $F$" | two limits: friction either way | [9](#9-friction-advanced) |
| banked road, conical pendulum, bridge, dip | forces towards the centre $=\frac{mv^2}r$ | [10](#10-circular-advanced) |
| movable pulley, free wedge, rod | length is fixed: link the accelerations | [11](#11-constraints) |
| rocket, rain into a cart, leaking sand | velocity of the mass **relative to the body** | [12](#12-variable-mass) |

</details>

---

<a id="1-first-law"></a>
## 1. Force, inertia and Newton's first law

![1. Force, inertia and Newton's first law](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Newton's first law:** a body stays at rest, or keeps moving in a straight line at constant speed, unless a **net external force** acts on it.
$$\boxed{\vec F_{net} = 0 \iff \vec v = \text{constant}}$$

- **Force** is a push or a pull. It is a vector, measured in newton ($1$ N $= 1\ \mathrm{kg\thinspace m/s^2}$).
- **Inertia** is the tendency of a body to resist a change in its velocity. **Mass** measures it.
- A frame in which the first law holds is an **inertial frame**. The ground is treated as one in this chapter.

> [!IMPORTANT]
> "No net force" does not mean "no forces". It also does not mean "at rest". A car moving at a steady $60$ km/h on a straight road has zero net force on it.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- The body is at rest or moves with constant velocity.
- Clue words: "steady", "uniform velocity", "does not move".

**When does it fail?** Constant **speed** on a curve is not constant velocity. There the net force is not zero.

**Do not mix it up with.** "Net force zero" does not mean "no forces". They only cancel.

**Small example.** A box is pulled at a steady $2$ m/s with $30$ N. How large is the friction?

Steady velocity: net force zero. Friction $=30$ N backward.

**30-second question.** The engine of a spaceship far from all stars is switched off. What does the ship do?

<details><summary>Answer</summary>

It goes on with the same velocity in a straight line.

</details>

</details>

📖 [Lesson 1: Why does a rolling ball stop?](./00-learn.md#l1) · ✏️ [B2](./02-solved-numericals.md#b2)

---

<a id="2-second-law"></a>
## 2. Momentum, impulse and Newton's second law

![2. Momentum, impulse and Newton's second law](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Momentum:** $\vec p = m\vec v$. The net external force on a body equals the rate of change of its momentum:
$$\boxed{\vec F_{net} = \frac{d\vec p}{dt} = m\vec a \quad (\text{constant mass})}$$

**Impulse** is force × time, and it equals the change in momentum:
$$\vec J = \int\vec F\thinspace dt = \Delta\vec p = \vec F_{avg}\thinspace \Delta t$$

It is the **area under the F–t graph**. For the same change in momentum, a longer time means a smaller force. That is why you pull your hands back while catching a fast ball.

> [!WARNING]
> Momentum is a vector. If a ball hits a wall at $v$ and returns at $v$, the change is $2mv$, not zero.
> For bodies that gain or lose mass, do not write $F = m\dfrac{dv}{dt}+v\dfrac{dm}{dt}$ blindly. See Section 12.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- A force acts for a short time, or momentum changes.
- Clue words: "impulse", "average force", "rebounds", "force–time graph".

**When does it fail?** $F=ma$ with one constant $m$ is not valid for rockets and carts that fill up. See Section 12.

**Do not mix it up with.** **Impulse** is force × time. **Work** is force × distance. Do not exchange them.

**Small example.** A $0.1$ kg ball at $10$ m/s is caught in $0.05$ s. Find the average force.

$\Delta p=0.1(10)=1$ kg m/s. $F=\dfrac1{0.05}=20$ N.

**30-second question.** The ball is not caught but bounces back with $10$ m/s in the same time. What is the force now?

<details><summary>Answer</summary>

$\Delta p=0.1[10-(-10)]=2$, so $40$ N. Twice as much.

</details>

</details>

📖 [Lesson 2: How much does it change? Force and mass](./00-learn.md#l2), [Lesson 3: A long soft push or a short hard one](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [M7](./02-solved-numericals.md#m7) [M14](./02-solved-numericals.md#m14) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA5](./06-iit-jee.md#ja5) [JA8](./06-iit-jee.md#ja8)

---

<a id="3-third-law"></a>
## 3. Newton's third law

![3. Newton's third law](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If A pushes B, then B pushes A equally hard in the opposite direction:
$$\boxed{\vec F_{AB} = -\vec F_{BA}}$$

The two forces of a pair:

- act on **two different bodies**, so they never cancel each other,
- are of the **same type** (both gravitational, both contact, and so on),
- act at the **same time**. Neither one comes first.

If no net external force acts on a system, internal pairs add to zero and the **total momentum stays constant**. Recoil of a gun and explosions follow from this.

> [!WARNING]
> The weight of a book and the normal force on it are **not** a third-law pair. Both act on the book. They are equal only because the book does not accelerate.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Two bodies push or pull each other, or a system breaks apart.
- Clue words: "recoil", "reaction", "partner".

**When does it fail?** Momentum stays constant only without a net **outside** force.

**Do not mix it up with.** Weight and normal force on a book are equal but **not** a pair. Both act on the same body.

**Small example.** A $60$ kg boy on ice pushes a $40$ kg girl. She moves at $3$ m/s. And he?

Total momentum zero: $60v=40(3)$, $v=2$ m/s the other way.

**30-second question.** A truck hits a small car. Which one feels the bigger force?

<details><summary>Answer</summary>

Both feel the same force. The car only gets the bigger acceleration.

</details>

</details>

📖 [Lesson 4: Forces come in pairs](./00-learn.md#l4) · ✏️ [B12](./02-solved-numericals.md#b12) [B14](./02-solved-numericals.md#b14)

---

<a id="4-free-body-diagrams"></a>
## 4. Free-body diagrams and equilibrium

![4. Free-body diagrams and equilibrium](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **free-body diagram (FBD)** shows one body alone, with every force acting **on** it.

![Free-body diagram: block on a surface, on an incline, hanging](./assets/free-body.svg)

- **Weight** $mg$: always vertically down.
- **Normal force** $N$: perpendicular to the contact surface, pushing the body away from it.
- **Tension** $T$: along the string, pulling away from the body. A string can only pull.
- **Friction** $f$: along the surface.

For a particle in equilibrium (at rest or moving with constant velocity):
$$\sum F_x = 0, \qquad \sum F_y = 0$$

> [!TIP]
> If the body slides along an incline, take axes **along and perpendicular to the slope**. If it accelerates **horizontally** (wedge, banked road), take axes horizontal and vertical. Choose one axis along the acceleration.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Always. It is the first step of every problem with forces.
- Ask for the chosen body: who touches me? Each contact gives a force. Then add gravity.

**When does it fail?** Do not draw "$ma$", "centripetal force" or the force the body itself exerts on others.

**Do not mix it up with.** $N=mg$ only on a level floor without other vertical forces. $N=mg\cos\theta$ only if nothing accelerates perpendicular to the slope.

**Small example.** A $2$ kg lamp hangs from two strings, each $60°$ from the vertical. Find the tension.

Vertical: $2T\cos60°=20$, so $T=20$ N.

**30-second question.** Which axes do you take for a car on a banked road?

<details><summary>Answer</summary>

Horizontal and vertical, because the acceleration is horizontal.

</details>

</details>

📖 [Lesson 5: Draw the body alone](./00-learn.md#l5), [Lesson 7: The slope: gravity in two parts](./00-learn.md#l7) · ✏️ [B1](./02-solved-numericals.md#b1) [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) · 🎓 [JA5](./06-iit-jee.md#ja5) [JA7](./06-iit-jee.md#ja7) [JA9](./06-iit-jee.md#ja9)

---

<a id="5-friction"></a>
## 5. Friction — static and kinetic

![5. Friction — static and kinetic](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Friction acts along the contact surface and opposes **relative** sliding of the two surfaces, or the tendency to slide.

![Static vs kinetic friction, and the friction–applied-force graph](./assets/friction.svg)

| | Static | Kinetic |
|---|---|---|
| When | no sliding between the surfaces | surfaces slide on each other |
| Size | adjusts itself: $0 \le f_s \le \mu_sN$ | $f_k = \mu_kN$ |
| Direction | against the **tendency** to slide | against the **relative velocity** |

Usually $\mu_k < \mu_s$. To a good approximation friction does not depend on the area of contact, and kinetic friction does not depend on speed.

> [!IMPORTANT]
> Friction opposes relative motion of the surfaces, **not** always the motion of the body. When you walk, or when a truck carries a box along, friction acts **in** the direction of motion.

> [!WARNING]
> Do not write $f = \mu_sN$ unless the body is just about to slip. First find how much friction is needed, then compare it with $\mu_sN$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- The surface is rough. First question: does it slide or not?
- At rest: find the friction that is **needed**, compare with $\mu_sN$. Sliding: $\mu_kN$.

**When does it fail?** $f=\mu_sN$ is wrong for a body that rests quietly. It is only the **largest** possible value.

**Do not mix it up with.** Friction opposes **sliding between the surfaces**, not always the motion of the body.

**Small example.** A $4$ kg block, $\mu_s=0.5$, is pushed with $8$ N. Find the friction.

Limit $0.5(40)=20$ N. Needed: $8$ N. It rests, friction $=8$ N.

**30-second question.** A box lies on a truck that speeds up. In which direction does friction act on the box?

<details><summary>Answer</summary>

Forward. Friction takes the box along.

</details>

</details>

📖 [Lesson 8: Friction adjusts itself](./00-learn.md#l8) · ✏️ [B6](./02-solved-numericals.md#b6) [B9](./02-solved-numericals.md#b9) [M3](./02-solved-numericals.md#m3) [A14](./02-solved-numericals.md#a14) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="6-connected-bodies"></a>
## 6. Connected bodies — strings, pulleys and contact

![6. Connected bodies — strings, pulleys and contact](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Ideal string** (light, does not stretch) over an **ideal pulley** (light, smooth): the tension is the same on both sides.

1. Draw an FBD for each body.
2. Write $F_{net} = ma$ for each, along its acceleration.
3. Link the accelerations (Section 11 if there is a movable pulley).

**Block $m_1$ on a smooth table, tied to a hanging $m_2$:**
$$a = \frac{m_2g}{m_1+m_2}, \qquad T = \frac{m_1m_2g}{m_1+m_2}$$

**Atwood machine** ($m_2 > m_1$):
$$a = \frac{(m_2-m_1)g}{m_1+m_2}, \qquad T = \frac{2m_1m_2g}{m_1+m_2}$$

> [!TIP]
> If all parts have the same acceleration, take them as one body to find $a$. Then cut the system at a string or contact and use $F = ma$ on **one side** to find the internal force.

> [!NOTE]
> A rope **with mass** has a different tension at each point: $T$ must accelerate (and hold up) everything beyond that point.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Several bodies move together with the same size of acceleration.
- Whole system for $a$. Then cut: one part alone gives the tension or the contact force.

**When does it fail?** Equal tension on both sides needs a **light** string and a **light, smooth** pulley.

**Do not mix it up with.** The tension is not the weight of the hanging mass, unless the system is at rest.

**Small example.** $1$ kg on a smooth table is tied to a hanging $1$ kg. Find $a$ and $T$.

Together: $a=\dfrac{10}2=5\ \mathrm{m/s^2}$. Table block alone: $T=1(5)=5$ N.

**30-second question.** In this example $T=5$ N, but the hanging weight is $10$ N. Why?

<details><summary>Answer</summary>

The hanging block accelerates down, so its weight must be larger than $T$.

</details>

</details>

📖 [Lesson 9: Tied together: strings and pulleys](./00-learn.md#l9) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M8](./02-solved-numericals.md#m8) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7) [JA9](./06-iit-jee.md#ja9)

---

<a id="7-circular-motion"></a>
## 7. Circular motion

![7. Circular motion](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A body moving in a circle is accelerating even at constant speed, because its direction changes. The part of acceleration towards the centre is
$$\boxed{a_c = \frac{v^2}{r} = \omega^2r}$$

So the forces must have a net **inward** part $\dfrac{mv^2}{r}$. If the speed also changes, there is a tangential part $a_t = \dfrac{dv}{dt}$, and
$$a = \sqrt{a_c^2+a_t^2}$$

| Situation | What pulls inward |
|---|---|
| Stone on a string (smooth table) | tension |
| Car on a flat curve | static friction, so $v_{max} = \sqrt{\mu_sgr}$ |
| Satellite | gravity |
| Person in a rotor ride | normal force of the wall |

> [!WARNING]
> "Centripetal force" is not an extra force. It is the **name** for the net inward force made by real forces. Never draw it on an FBD next to tension, friction or normal force.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- The path is a circle or a part of it.
- Ask: which **real** forces have a part towards the centre? Their sum is $\dfrac{mv^2}r$.

**When does it fail?** If the speed also changes, there is a second part $ma_t$ along the path.

**Do not mix it up with.** Centripetal force is a **name for the sum**, not one more force in the drawing.

**Small example.** A $0.2$ kg stone on a $0.5$ m string moves at $5$ m/s on a smooth table. Find $T$.

$T=\dfrac{0.2(25)}{0.5}=10$ N.

**30-second question.** The speed is doubled. What happens to the needed inward force?

<details><summary>Answer</summary>

It becomes four times as large.

</details>

</details>

📖 [Lesson 11: Round a curve: who pulls inward?](./00-learn.md#l11) · ✏️ [B13](./02-solved-numericals.md#b13) [B15](./02-solved-numericals.md#b15) [A15](./02-solved-numericals.md#a15) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA10](./06-iit-jee.md#ja10)

---

<a id="8-pseudo-forces"></a>
## 8. Pseudo force and accelerating frames

![8. Pseudo force and accelerating frames](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Newton's laws hold in inertial frames. To use them in a frame that has acceleration $\vec a_0$, add a **pseudo force** $-m\vec a_0$ on every body:
$$\boxed{\vec F_{real} - m\vec a_0 = m\vec a_{rel}}$$

- **Lift:** scale reading $N = m(g+a)$ if the acceleration is up, $m(g-a)$ if it is down, $0$ in free fall. Only the direction of **acceleration** matters.
- **Bob in a car:** hangs at $\tan\theta = \dfrac{a_0}{g}$, tilted backward, with $T = m\sqrt{g^2+a_0^2}$.
- **Block at rest on a smooth accelerating wedge:** $a_0 = g\tan\theta$ and $N = \dfrac{mg}{\cos\theta}$.
- **Rotating frame:** add the **centrifugal force** $m\omega^2r$ outward. This is enough only for a body at rest in that frame. If it moves in the frame, one more pseudo force (Coriolis) appears.

> [!IMPORTANT]
> Pseudo forces have no third-law partner. Use them only inside the accelerating frame. In the ground frame they must not appear.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- The observer, the lift, the car or the wedge itself accelerates.
- Clue words: "reading of the scale", "relative to the wedge", "apparent weight".

**When does it fail?** Never use a pseudo force in the ground frame.

**Do not mix it up with.** The direction of **motion** does not matter, only the direction of **acceleration**.

**Small example.** A $50$ kg girl stands on a scale in a lift that goes up and slows down at $2\ \mathrm{m/s^2}$. Reading?

Slowing while going up: acceleration is down. $N=50(10-2)=400$ N.

**30-second question.** The cable breaks. What does the scale show?

<details><summary>Answer</summary>

Zero. Girl and scale fall together.

</details>

</details>

📖 [Lesson 6: Heavier in a lift?](./00-learn.md#l6), [Lesson 12: Seen from a moving seat: pseudo force](./00-learn.md#l12) · ✏️ [B5](./02-solved-numericals.md#b5) [M9](./02-solved-numericals.md#m9) [A1](./02-solved-numericals.md#a1) [A10](./02-solved-numericals.md#a10) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA5](./06-iit-jee.md#ja5) [JM4](./06-iit-jee.md#jm4)

---

<a id="9-friction-advanced"></a>
## 9. Friction, advanced

![9. Friction, advanced](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Angle of friction** $\lambda$ (between the normal and the resultant of $N$ and limiting friction) and **angle of repose** $\alpha$ (steepest slope on which a block stays) are equal: $\tan\lambda = \tan\alpha = \mu_s$.

**Incline of angle $\theta$:**

| Case | Result |
|---|---|
| Stays at rest | $\tan\theta \le \mu_s$, friction $= mg\sin\theta$ |
| Slides down | $a = g(\sin\theta-\mu_k\cos\theta)$ |
| Moving up, no push | slows at $g(\sin\theta+\mu_k\cos\theta)$ |

**Least force to start a block on a level floor:**
$$F_{min} = \frac{\mu_smg}{\sqrt{1+\mu_s^2}} \quad\text{pulling at}\quad \tan\theta = \mu_s \text{ above the horizontal}$$

**Block $m$ on block $M$, smooth floor.** The block that is not pulled is moved only by friction. This decides the limit:

| Force on | Move together up to |
|---|---|
| top block $m$ | $F = \mu_smg\thinspace \dfrac{m+M}{M}$ |
| bottom block $M$ | $F = \mu_s(m+M)g$ |

> [!TIP]
> **Assume, check, correct.** Assume no slipping, find the friction needed, compare with $\mu_sN$. If it is too much, the surfaces slip: start again with $\mu_kN$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Block on block, a slanted force on a rough floor, or a "range" for rest.
- Clue words: "least", "greatest", "between which values", "move together".

**When does it fail?** $F=\mu_s(m+M)g$ holds only on a **smooth** floor with the force on the bottom block.

**Do not mix it up with.** "Range" always means **two** limits: about to slip down and about to slip up.

**Small example.** $1$ kg lies on $3$ kg, smooth floor, $\mu=0.2$ between them. The lower one is pulled. Greatest $F$ for moving together?

The top block is moved by friction only: $a\le0.2(10)=2$. $F=4(2)=8$ N.

**30-second question.** Why does a pull slightly upward need less force than a level pull?

<details><summary>Answer</summary>

It lifts the block a little. $N$ gets smaller, and so does the friction.

</details>

</details>

📖 [Lesson 8: Friction adjusts itself](./00-learn.md#l8), [Lesson 10: Block on block: together or not?](./00-learn.md#l10) · ✏️ [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M4](./02-solved-numericals.md#m4) [M6](./02-solved-numericals.md#m6) [A2](./02-solved-numericals.md#a2) [A12](./02-solved-numericals.md#a12) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="10-circular-advanced"></a>
## 10. Circular motion, advanced

![10. Circular motion, advanced](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Banked road** at angle $\theta$:
$$v_0 = \sqrt{rg\tan\theta}, \qquad v_{max} = \sqrt{rg\thinspace \frac{\tan\theta+\mu_s}{1-\mu_s\tan\theta}}, \qquad v_{min} = \sqrt{rg\thinspace \frac{\tan\theta-\mu_s}{1+\mu_s\tan\theta}}$$

At $v_0$ no friction is needed. $v_{max}$ exists only if $\mu_s\tan\theta < 1$, and $v_{min}$ only if $\tan\theta > \mu_s$.

**Conical pendulum** (string $L$, angle $\theta$ with the vertical): $T\cos\theta = mg$ and
$$\omega = \sqrt{\frac{g}{L\cos\theta}}, \qquad \text{time period} = 2\pi\sqrt{\frac{L\cos\theta}{g}}$$

**Vertical circle** (string of length $\ell$, only gravity and tension):

- Lowest point: $T-mg = \dfrac{mv^2}{\ell}$. Highest point: $T+mg = \dfrac{mv^2}{\ell}$.
- To just complete the circle: $v_{top} = \sqrt{g\ell}$, $v_{bottom} = \sqrt{5g\ell}$.
- For every complete circle: $T_{bottom}-T_{top} = 6mg$.

**Car over a bridge:** $N = mg-\dfrac{mv^2}{r}$ at the top. It loses contact at $v = \sqrt{gr}$.

> [!IMPORTANT]
> One method for all: net force **towards the centre** $= \dfrac{mv^2}{r}$, net force **along the tangent** $= ma_t$. If the speed changes with height, get $v$ from [energy conservation](../04-work-energy-power/01-concepts.md).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Banked road, conical pendulum, bridge, dip, rotor, vertical circle.
- Find the centre first. Is it beside, above or below the body?

**When does it fail?** $v_{min}$ on a bank exists only if $\tan\theta\gt \mu_s$. Otherwise the car can even stand still.

**Do not mix it up with.** Conical pendulum: $T\cos\theta=mg$. Simple pendulum at its extreme point: $T=mg\cos\theta$.

**Small example.** At what speed does a car feel weightless on top of a bridge with $r=10$ m?

$N=0$: $mg=\dfrac{mv^2}r$, $v=\sqrt{10(10)}=10$ m/s.

**30-second question.** In a dip, is the road force larger or smaller than the weight?

<details><summary>Answer</summary>

Larger. The centre is above, so the net force must point up.

</details>

</details>

📖 [Lesson 11: Round a curve: who pulls inward?](./00-learn.md#l11) · ✏️ [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13) [M15](./02-solved-numericals.md#m15) [A4](./02-solved-numericals.md#a4) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA10](./06-iit-jee.md#ja10)

---

<a id="11-constraints"></a>
## 11. Constraints — when accelerations are linked

![11. Constraints — when accelerations are linked](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A string does not stretch and a rod does not bend. This fixes how the accelerations are related.

**Movable pulley.** If the load goes down by $x$, two rope segments each need $x$ more, so the free end supplies $2x$:
$$a_{free} = 2a_{load}, \qquad \text{pull on the load} = 2T$$

**General rule for strings:** write the total string length using distances from fixed points, then differentiate twice.

**Rod between two bodies:** both ends have the **same velocity component along the rod**. The same is true for accelerations only at an instant when the rod is not rotating (for example, just after release from rest).

**Block on a free wedge:** relative to the wedge, the block moves only along the slope.

> [!TIP]
> Quick check using power: ideal strings do no net work. If the tensions on two bodies are $T$ and $2T$, their speeds must be in the ratio $2:1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Bodies are connected but move with **different** accelerations.
- Clue words: "movable pulley", "free to move", "light rigid rod".

**When does it fail?** The rule "equal acceleration along the rod" is only right at the moment of release.

**Do not mix it up with.** The side with **double** the way has **half** the force.

**Small example.** A load hangs on a movable pulley. You pull the rope $4$ m. How far does the load rise?

Two rope parts must get shorter: each by $2$ m. The load rises $2$ m.

**30-second question.** The load moves at $3$ m/s. How fast is the free end?

<details><summary>Answer</summary>

$6$ m/s.

</details>

</details>

📖 [Lesson 9: Tied together: strings and pulleys](./00-learn.md#l9), [Lesson 13: Putting it together: will it move, and where to?](./00-learn.md#l13) · ✏️ [M5](./02-solved-numericals.md#m5) [A3](./02-solved-numericals.md#a3) [A11](./02-solved-numericals.md#a11) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7) [JA9](./06-iit-jee.md#ja9)

---

<a id="12-variable-mass"></a>
## 12. Variable mass — rockets, carts and belts

![12. Variable mass — rockets, carts and belts](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For a body whose mass changes at the rate $\dfrac{dm}{dt}$, with the added or lost mass having velocity $\vec v_{rel}$ **relative to the body**:
$$\boxed{m\frac{d\vec v}{dt} = \vec F_{ext}+\vec v_{rel}\frac{dm}{dt}}$$

| Case | What happens |
|---|---|
| Rocket, gas speed $u$ relative to it | thrust $= u\left|\dfrac{dm}{dt}\right|$ forward |
| Rain falling vertically into a cart | $v_{rel} = -v$ along the track, so the cart is slowed |
| Sand leaking out through a hole | $v_{rel} = 0$, **no** thrust: $m\dfrac{dv}{dt} = F_{ext}$ |
| Sand dropped on a belt at constant $v$ | extra force needed $= v\dfrac{dm}{dt}$ |

Rocket rising vertically from rest with constant $g$: $\;v = u\ln\dfrac{m_0}{m}-gt$.

> [!WARNING]
> $F = \dfrac{d(mv)}{dt} = m\dfrac{dv}{dt}+v\dfrac{dm}{dt}$ for the body alone is correct only when the added (or lost) mass has **zero velocity in your frame**, like rain falling straight down. It is wrong for a rocket and for a leaking cart.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Mass joins or leaves the body during the motion.
- Ask: with which velocity, **relative to the body**, does the mass come or go?

**When does it fail?** Do not use $F=\dfrac{d(mv)}{dt}$ for a rocket or a leaking cart.

**Do not mix it up with.** Rain falling in slows the cart. Sand leaking out does **not** push it.

**Small example.** Sand falls at $5$ kg/s on a belt moving at $2$ m/s. Which extra force is needed?

$v\dfrac{dm}{dt}=2(5)=10$ N.

**30-second question.** A rocket burns $10$ kg/s, gas speed $3000$ m/s. What is the thrust?

<details><summary>Answer</summary>

$3000(10)=30000$ N.

</details>

</details>

📖 [Lesson 3: A long soft push or a short hard one](./00-learn.md#l3) · ✏️ [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JA8](./06-iit-jee.md#ja8)

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Impulse and F–t graphs | [B4](./02-solved-numericals.md#b4--area-under-ft) | [M7](./02-solved-numericals.md#m7--force-that-grows-with-time) | [P45](./03-practice.md#p45--lifted-off-the-floor) |
| Friction limits | [B6](./02-solved-numericals.md#b6--friction-adjusts-itself) | [M1](./02-solved-numericals.md#m1--the-best-angle-to-pull), [M2](./02-solved-numericals.md#m2--range-of-the-hanging-mass) | [A12](./02-solved-numericals.md#a12--pushing-sideways-on-a-slope), [A14](./02-solved-numericals.md#a14--matching-friction-on-one-block) |
| Block on block | [B10](./02-solved-numericals.md#b10--contact-force-depends-on-the-side) | [M4](./02-solved-numericals.md#m4--block-on-block) | [A2](./02-solved-numericals.md#a2--two-rough-surfaces), [P32](./03-practice.md#p32--pulling-the-lower-of-two-blocks) |
| Pulleys and constraints | [B11](./02-solved-numericals.md#b11--atwood-machine) | [M5](./02-solved-numericals.md#m5--movable-pulley) | [A3](./02-solved-numericals.md#a3--double-atwood-machine), [A11](./02-solved-numericals.md#a11--rod-joining-two-rings), [P33](./03-practice.md#p33--double-atwood-moving) |
| Wedges and pseudo force | [B5](./02-solved-numericals.md#b5--weighing-in-a-lift) | [M9](./02-solved-numericals.md#m9--wedge-that-holds-the-block), [M10](./02-solved-numericals.md#m10--stuck-to-a-moving-cart) | [A1](./02-solved-numericals.md#a1--block-on-a-free-wedge), [A10](./02-solved-numericals.md#a10--accelerating-wedge-with-friction) |
| Banking, cones, rotors | [B13](./02-solved-numericals.md#b13--flat-curve) | [M11](./02-solved-numericals.md#m11--banked-road-with-friction), [M13](./02-solved-numericals.md#m13--conical-pendulum) | [A4](./02-solved-numericals.md#a4--bead-on-a-spinning-hoop), [A15](./02-solved-numericals.md#a15--speeding-up-on-a-curve) |
| Turntables and strings | [B15](./02-solved-numericals.md#b15--will-the-string-break) | [P26](./03-practice.md#p26--coin-on-a-record) | [A5](./02-solved-numericals.md#a5--two-blocks-on-a-turntable), [P35](./03-practice.md#p35--blocks-on-opposite-sides) |
| Variable mass | [P12](./03-practice.md#p12--water-on-a-wall) | [M14](./02-solved-numericals.md#m14--machine-gun) | [A8](./02-solved-numericals.md#a8--rocket), [A9](./02-solved-numericals.md#a9--filling-cart-and-leaking-cart) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> Draw the **free-body diagram**, choose one axis along the acceleration, and write $\vec F_{net} = m\vec a$ for each body. Friction adjusts itself up to $\mu_sN$. Strings and rods link the accelerations. On a circle the net **inward** force is $mv^2/r$. Add a pseudo force only if you stand in an accelerating frame.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
