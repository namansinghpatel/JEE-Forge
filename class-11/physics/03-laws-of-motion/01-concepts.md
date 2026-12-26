# Laws of Motion — Concepts

> **Class 11 · Physics · Chapter 3** — Newton's laws, friction, connected bodies, circular motion
> **Prerequisites:** [Kinematics](../02-kinematics/01-concepts.md) (acceleration, vectors), resolving vectors
> **JEE weightage:** Very high. Almost every later mechanics chapter uses these ideas.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

<a id="1-first-law"></a>
## 1. Force, inertia and Newton's first law

![1. Force, inertia and Newton's first law](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Newton's first law:** a body stays at rest, or keeps moving in a straight line at constant speed, unless a **net external force** acts on it.
$$\boxed{\vec F_{net} = 0 \iff \vec v = \text{constant}}$$

- **Force** is a push or a pull. It is a vector, measured in newton ($1$ N $= 1\ \mathrm{kg\,m/s^2}$).
- **Inertia** is the tendency of a body to resist a change in its velocity. **Mass** measures it.
- A frame in which the first law holds is an **inertial frame**. The ground is treated as one in this chapter.

> [!IMPORTANT]
> "No net force" does not mean "no forces". It also does not mean "at rest". A car moving at a steady $60$ km/h on a straight road has zero net force on it.

</details>

---

<a id="2-second-law"></a>
## 2. Momentum, impulse and Newton's second law

![2. Momentum, impulse and Newton's second law](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Momentum:** $\vec p = m\vec v$. The net external force on a body equals the rate of change of its momentum:
$$\boxed{\vec F_{net} = \frac{d\vec p}{dt} = m\vec a \quad (\text{constant mass})}$$

**Impulse** is force × time, and it equals the change in momentum:
$$\vec J = \int\vec F\,dt = \Delta\vec p = \vec F_{avg}\,\Delta t$$

It is the **area under the F–t graph**. For the same change in momentum, a longer time means a smaller force. That is why you pull your hands back while catching a fast ball.

> [!WARNING]
> Momentum is a vector. If a ball hits a wall at $v$ and returns at $v$, the change is $2mv$, not zero.
> For bodies that gain or lose mass, do not write $F = m\dfrac{dv}{dt}+v\dfrac{dm}{dt}$ blindly. See Section 12.

</details>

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
| top block $m$ | $F = \mu_smg\,\dfrac{m+M}{M}$ |
| bottom block $M$ | $F = \mu_s(m+M)g$ |

> [!TIP]
> **Assume, check, correct.** Assume no slipping, find the friction needed, compare with $\mu_sN$. If it is too much, the surfaces slip: start again with $\mu_kN$.

</details>

---

<a id="10-circular-advanced"></a>
## 10. Circular motion, advanced

![10. Circular motion, advanced](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Banked road** at angle $\theta$:
$$v_0 = \sqrt{rg\tan\theta}, \qquad v_{max} = \sqrt{rg\,\frac{\tan\theta+\mu_s}{1-\mu_s\tan\theta}}, \qquad v_{min} = \sqrt{rg\,\frac{\tan\theta-\mu_s}{1+\mu_s\tan\theta}}$$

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
