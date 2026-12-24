# Rotational Motion — Deep Dive

> The habits that make rotation problems fast and safe. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Choosing the point is half the battle](#1-choose-point)
2. [Where is τ = Iα allowed?](#2-where-allowed)
3. [Friction in rolling: which way?](#3-friction)
4. [What is conserved?](#4-conserved)
5. [The instant axis: rolling as pure rotation](#5-instant-axis)
6. [The falling rod that beats gravity](#6-falling-rod)
7. [Three unknowns, three equations](#7-method)
8. [Moments of inertia without integration](#8-inertia-tricks)
9. [From a skater to a pulsar](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-choose-point"></a>
## 1. Choosing the point is half the battle

![1. Choosing the point is half the battle](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A force has no torque about any point on its own line. So choose the point where the forces you do **not** want act.

| Problem | Take torque or $L$ about | What drops out |
|---|---|---|
| Hinged rod, door | the hinge | hinge force |
| Ladder | its foot | normal force and friction of the floor |
| Beam on two supports | one support | that support's force |
| Rolling body | the contact point | friction and normal force |
| Sliding that becomes rolling | a point on the floor | kinetic friction (weight and normal cancel) |

> [!TIP]
> Before writing any equation, mark all unknown forces. The best point is where most of their lines cross.

</details>

---

<a id="2-where-allowed"></a>
## 2. Where is τ = Iα allowed?

![2. Where is τ = Iα allowed?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\tau = I\alpha$ is safe about:

- a **fixed axis**,
- the **centre of mass**, even when it accelerates,
- the **contact point** of a uniform round body in pure rolling on fixed ground.

About any other accelerating point extra terms appear. Do not use it there.

> [!WARNING]
> The $I$ must belong to the **same point** as the torque. About the contact point use $I_{cm}+MR^2$, not $I_{cm}$.

> [!NOTE]
> For a rod that slides along a wall and a floor, no point is fixed. Use energy, or $\vec F = M\vec a_{cm}$ together with torque about the COM.

</details>

---

<a id="3-friction"></a>
## 3. Friction in rolling: which way?

![3. Friction in rolling: which way?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Ask: which way would the contact point slip if there were no friction?** Friction opposes that.

| Situation | Without friction the contact point slips | Friction |
|---|---|---|
| Rolling down a slope | down | up the slope |
| Rolling up a slope | down (the centre slows, the spin does not) | up the slope |
| Pulled at the centre | forward | backward |
| Driven wheel of a car (engine turns it) | backward | **forward** |
| Free (undriven) wheel of a car speeding up | forward | backward |
| Rolling at constant speed on level ground | nowhere | **zero** |

If you are not sure, choose a direction, solve, and look at the sign.

> [!IMPORTANT]
> Friction in pure rolling is **whatever is needed**, up to $\mu_sN$. If more is needed, the body slips. Then use $f = \mu_kN$, and $v\ne R\omega$: two separate equations.

</details>

---

<a id="4-conserved"></a>
## 4. What is conserved?

![4. What is conserved?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Event or process | Linear momentum | Angular momentum | Mechanical energy |
|---|---|---|---|
| Skater pulls arms in | — | yes, about the axis | no, it **increases** |
| Ring dropped on a spinning disc | — | yes, about the axle | no, heat |
| Two discs on **one** axle joined | — | yes, about the axle | no, heat |
| Two discs on **different** axles rub | no | **no** (the axles push) | no, heat |
| Particle sticks to a hinged rod | no | yes, about the hinge | no |
| Particle sticks to a free rod | yes | yes | no |
| Pure rolling on a slope | no | no (gravity has a torque) | **yes** |
| Sliding that becomes rolling | no | yes, about a floor point | no, heat |

> [!IMPORTANT]
> Sudden joining, dropping or sticking always costs energy. Never equate kinetic energies across it.

</details>

---

<a id="5-instant-axis"></a>
## 5. The instant axis: rolling as pure rotation

![5. The instant axis: rolling as pure rotation](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At each instant a body in pure rolling turns about its **contact point** with angular velocity $\omega$. So the speed of any point is $\omega\times$ (its distance from the contact point), at right angles to that distance.

- top: distance $2R$, speed $2v$,
- level with the centre: distance $\sqrt2R$, speed $\sqrt2v$,
- contact point: $0$.

**Energy in one step:** $K = \tfrac12I_{contact}\omega^2$. For a disc $I_{contact} = \tfrac32MR^2$, so $K = \tfrac34Mv^2$.

**Any body.** If you know the directions of the velocities of two points, draw the perpendiculars. They meet at the instant axis. For a ladder sliding between wall and floor it is the fourth corner of the rectangle.

> [!WARNING]
> The instant axis is at rest only **for that instant**. Its acceleration is not zero, and it is a different point a moment later.

</details>

---

<a id="6-falling-rod"></a>
## 6. The falling rod that beats gravity

![6. The falling rod that beats gravity](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A horizontal rod hinged at one end is released. At that instant a point at distance $r$ from the hinge has the acceleration
$$a = r\alpha = \frac{3g}{2}\cdot\frac rL$$

It is greater than $g$ for $r>\tfrac23L$. **A coin lying beyond that point is left behind**, because gravity alone can give it only $g$.

- The free end has $\tfrac32g$.
- At $r = \tfrac23L$ the acceleration is exactly $g$.
- Nearer the hinge the coin is pressed on the rod with a force less than its weight.

> [!NOTE]
> The same distance $\tfrac23L$ is the sweet spot of a hinged rod. A point mass on a light rod of length $\tfrac23L$ would swing exactly like the uniform rod.

</details>

---

<a id="7-method"></a>
## 7. Three unknowns, three equations

![7. Three unknowns, three equations](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Most dynamics problems have $a$, $\alpha$ and one force $f$ or $T$. Write:

1. $\vec F = M\vec a_{cm}$
2. $\tau = I\alpha$ about the COM (or the best point)
3. The **link**: $a = R\alpha$ for rolling, or $a_{block} = R\alpha$ for a string on a drum

**The link needs care:**

| Situation | Link |
|---|---|
| Rolls on fixed ground | $a = R\alpha$ |
| Thread leaves from the top of a rolling body | $a_{thread} = a+R\alpha = 2a$ |
| Rolls on a plank with acceleration $A$ | $a+R\alpha = A$ (contact point moves with the plank) |
| Slips | no link. Use $f = \mu_kN$ instead |

> [!TIP]
> Check the answer with special cases: put $I = 0$ and you must get the result without rotation.

</details>

---

<a id="8-inertia-tricks"></a>
## 8. Moments of inertia without integration

![8. Moments of inertia without integration](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **Slide the mass along the axis:** $I$ does not change. So a disc and a long solid cylinder both have $\tfrac12MR^2$, and a door about its hinge is a rod: $\tfrac13Mb^2$.
- **Symmetry:** all diameters of a disc are alike, so $I_x = I_y = \tfrac12I_z$. The same is true for a square plate, for **any** axis in its plane through the centre: $\tfrac1{12}Ma^2$.
- **Cut away a symmetric part:** a half disc about the full disc's axis is $\tfrac12MR^2$ with **its own** mass $M$, because the mass is at the same distances.
- **Holes:** whole minus hole, about the **same axis**.
- **Scale:** a similar body of the same material twice as large has $2^3$ times the mass and $2^2$ times $k^2$: $32$ times $I$. A flat plate of the same thickness: $16$ times.

> [!WARNING]
> $\tfrac12MR^2$ for the half disc is about the centre of the straight edge, not about its COM. To get $I_{cm}$, **subtract** $Md^2$ with $d = \tfrac{4R}{3\pi}$.

</details>

---

<a id="9-astronomy"></a>
## 9. From a skater to a pulsar

![9. From a skater to a pulsar](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The same law, $I_1\omega_1 = I_2\omega_2$, works in the sky.

- **Kepler's second law.** The Sun's pull has no torque about the Sun, so $L$ of a planet is constant. The area swept per second is $\dfrac{L}{2m}$. Equal areas in equal times is conservation of angular momentum.
- **Birth of stars.** A slowly turning gas cloud shrinks, and turns faster and faster. The part that turns too fast to fall in forms a disc. Planets grow there.
- **Pulsars.** The core of a dying star shrinks from thousands of kilometres to about $10$ km. $I\propto R^2$, so if the radius becomes $1000$ times smaller, it spins about a million times faster.
- **The Moon** raises tides on the Earth. They slow the Earth's spin a little: the day grows by about $2$ milliseconds in a century. The angular momentum goes to the Moon's orbit, and the Moon moves away by about $3.8$ cm a year.

> [!TIP]
> Quick estimate: a core turning once in $20$ minutes, shrinking to $\tfrac1{1000}$ of its radius, would turn about $800$ times a second.

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

> [!WARNING]
> - **Torque about which point?** And is $I$ about the same point?
> - **Perpendicular axes:** flat bodies only. **Parallel axes:** start from the COM.
> - **$v = R\omega$** only when there is no slipping.
> - **Rolling energy** has two parts. Do not write $v = \sqrt{2gh}$.
> - **Friction in rolling** is not $\mu N$ unless it is about to slip.
> - **Race down a slope:** mass and radius do not matter, only the shape.
> - **Two tensions** on a pulley with mass.
> - **Hinge:** linear momentum is not conserved in a hit.
> - **Straight-line motion** can have angular momentum.
> - **COM fixed** only if it was at rest and there is no outside force.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md)
