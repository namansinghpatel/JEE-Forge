# Gravitation — Concepts

> **Class 11 · Physics · Chapter 6** — Newton's law, field and potential, $g$ above and below the ground, escape speed, satellites, Kepler's laws
> **Prerequisites:** circular motion (Chapter 3), work and energy (Chapter 4), angular momentum (Chapter 5)
> **JEE weightage:** High: one or two questions in nearly every JEE Main paper, often mixed with energy and angular momentum in Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Newton's law of gravitation](#1-newton-s-law-of-gravitation)
2. [Field and shell theorem](#2-field-and-shell-theorem)
3. [Changes of g with height and depth](#3-changes-of-g-with-height-and)
4. [Spin of the Earth](#4-spin-of-the-earth)
5. [Gravitational potential](#5-gravitational-potential)
6. [Potential energy](#6-potential-energy)
7. [Escape speed](#7-escape-speed)
8. [Satellites in circular orbits](#8-satellites-in-circular-orbit)
9. [Energy of a satellite](#9-energy-of-a-satellite)
10. [Kepler's laws](#10-kepler-s-laws)

**Advanced (JEE Main & Advanced depth):**

11. [Elliptical orbits](#11-elliptical-orbits)
12. [Double stars and two free bodies](#12-double-stars-and-two-free-bo)
13. [Rings, rods and holes](#13-rings-rods-and-holes)
14. [Tunnel through the Earth](#14-tunnel-through-the-earth)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Gravitation concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| force between two bodies | $F=\frac{Gm_1m_2}{r^2}$, $r$ between the **centres** | [1](#1-newton-s-law-of-gravitation) |
| several masses, "where is the field zero" | add vectors | [2](#2-field-and-shell-theorem) |
| "inside a shell", a hole in a sphere | only the mass below you; full − removed | [2](#2-field-and-shell-theorem) |
| "at the height", "at the depth" | is $h$ small? If not, exact formula | [3](#3-changes-of-g-with-height-and) |
| "at the equator", "if the day were shorter" | part of gravity is used for the circle | [4](#4-spin-of-the-earth) |
| "potential at" | numbers, just add | [5](#5-gravitational-potential) |
| thrown very high, falls from far away | energy with $-\frac{GMm}r$, not $mgh$ | [6](#6-potential-energy) |
| "never comes back", "escapes" | total energy zero | [7](#7-escape-speed) |
| satellite in a circle | gravity = centripetal force | [8](#8-satellites-in-circular-orbit) |
| "energy needed to move to another orbit" | $E=-\frac{GMm}{2r}$ | [9](#9-energy-of-a-satellite) |
| "period of a planet", "nearest and farthest" | $T^2\propto a^3$; $v_1r_1=v_2r_2$ | [10](#10-kepler-s-laws) |
| ellipse, "launched at an angle" | energy **and** angular momentum | [11](#11-elliptical-orbits) |
| two stars, two bodies fall together | common centre of mass, reduced mass | [12](#12-double-stars-and-two-free-bo) |
| ring, rod | all parts at the same distance? Then potential first | [13](#13-rings-rods-and-holes) |
| tunnel through the Earth | simple harmonic motion | [14](#14-tunnel-through-the-earth) |

</details>

---

<a id="1-newton-s-law-of-gravitation"></a>
## 1. Newton's law of gravitation

![1. Newton's law of gravitation](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{F=\frac{Gm_1m_2}{r^2}}$$

- always attractive, along the line between the two bodies
- the two forces are equal and opposite, also for the Earth and an apple
- not changed by matter in between

**Several masses:** add the forces as **vectors**.

**Valid for** points, and for spheres if $r$ is measured between the **centres**.

> [!WARNING]
> $G$ is the same everywhere. $g$ changes from place to place.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Two bodies attract each other and the distance matters.
- Clue words: "force between", "distance is doubled".

**When does it fail?** For bodies of other shapes $r$ is not simply the distance of the centres.

**Do not mix it up with.** $G$ is the same everywhere. $g$ belongs to one place.

**Small example.** The force between two balls is $8$ N. The distance is doubled. New force?

$\dfrac8{2^2}=2$ N.

**30-second question.** The Earth pulls an apple with $1$ N. With which force does the apple pull the Earth?

<details><summary>Answer</summary>

With $1$ N. Third law.

</details>

</details>

📖 [Lesson 1: The apple and the Moon](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA1](./06-iit-jee.md#ja1) [JA6](./06-iit-jee.md#ja6)

---

<a id="2-field-and-shell-theorem"></a>
## 2. Field and shell theorem

![2. Field and shell theorem](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Field:** force per kilogram, $\vec g=\dfrac{\vec F}m$. Point or sphere from outside: $g=\dfrac{GM}{r^2}$.

| Body | Outside | Inside |
|---|---|---|
| thin shell | $\dfrac{GM}{r^2}$ | $0$ |
| uniform solid sphere | $\dfrac{GM}{r^2}$ | $\dfrac{GMr}{R^3}$ |

**In words:** outside, everything acts as if it sat at the centre. Inside, only the mass **below you** counts.

> [!TIP]
> Body with a hole: full body minus the removed part.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- You want force per kilogram at a place, or there are several masses.
- Shells and spheres: outside like a point, inside a shell zero.

**When does it fail?** "Put all the mass in the centre" is wrong for a body with an off-centre hole.

**Do not mix it up with.** Inside a **shell** $g=0$. Inside a **solid** sphere $g$ grows with $r$.

**Small example.** A shell of mass $M$ and radius $R$. Field at $\dfrac R2$ and at $2R$?

Inside: $0$. Outside: $\dfrac{GM}{4R^2}$.

**30-second question.** Does zero field mean zero potential?

<details><summary>Answer</summary>

No. Inside the shell $V=-\dfrac{GM}R$ everywhere.

</details>

</details>

📖 [Lesson 1: The apple and the Moon](./00-learn.md#l1), [Lesson 3: Up the mountain, down the mine](./00-learn.md#l3) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M13](./02-solved-numericals.md#m13) [A8](./02-solved-numericals.md#a8) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA1](./06-iit-jee.md#ja1) [JA6](./06-iit-jee.md#ja6)

---

<a id="3-changes-of-g-with-height-and"></a>
## 3. Changes of g with height and depth

![3. Changes of g with height and depth](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{g=\frac{GM}{R^2}=\frac43\pi G\rho R}$$

| Place | Exact | For small distances |
|---|---|---|
| height $h$ | $g\left(\dfrac R{R+h}\right)^2$ | $g\left(1-\dfrac{2h}R\right)$ |
| depth $d$ | $g\left(1-\dfrac dR\right)$ | the same |

$g$ is greatest at the surface. At the centre it is $0$.

> [!WARNING]
> The short formula for the height only works for $h\ll R$. For $h=R$ it would give a negative $g$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Clue words: "at the height", "at the depth", "on another planet".
- Planet: compare with the Earth by factors, $g\propto\dfrac M{R^2}$.

**When does it fail?** $g\left(1-\dfrac{2h}R\right)$ only for $h\ll R$.

**Do not mix it up with.** Height: factor **squared**. Depth: simple straight line.

**Small example.** $g$ at the height $2R$?

Distance from the centre $3R$: $\dfrac g9$.

**30-second question.** Where is $g$ larger: $100$ km up or $100$ km down?

<details><summary>Answer</summary>

Down. It falls by $\dfrac dR$ there, but by $\dfrac{2h}R$ upward.

</details>

</details>

📖 [Lesson 2: Weighing the Earth with a stone](./00-learn.md#l2), [Lesson 3: Up the mountain, down the mine](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M2](./02-solved-numericals.md#m2) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA9](./06-iit-jee.md#ja9) [JA10](./06-iit-jee.md#ja10)

---

<a id="4-spin-of-the-earth"></a>
## 4. Spin of the Earth

![4. Spin of the Earth](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A body on the ground moves in a circle. A small part of gravity is used for that.

$$g'\approx g-\omega^2R\cos^2\lambda$$

- equator ($\lambda=0$): smaller by $0.034$ m/s²
- poles: no change

The Earth is also a little flat: the poles are nearer to the centre. Both effects make $g$ greatest at the poles.

**Weightless at the equator** for $\omega=\sqrt{\dfrac gR}$: a day of $1.4$ h.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- The turning of the Earth matters: equator, poles, latitude.
- Clue words: "apparent weight", "length of the day".

**When does it fail?** Gravity itself does not change. Only the force on the scale does.

**Do not mix it up with.** $\cos^2\lambda$, not $\cos\lambda$.

**Small example.** Where on the Earth does the spin have no effect?

At the poles: they lie on the axis, the circle has radius zero.

**30-second question.** The Earth stops spinning. Does a man at the equator weigh more or less on his scale?

<details><summary>Answer</summary>

A little more, by $0.3\%$.

</details>

</details>

📖 [Lesson 4: The turning Earth makes you lighter](./00-learn.md#l4) · ✏️ [M6](./02-solved-numericals.md#m6) [M7](./02-solved-numericals.md#m7)

---

<a id="5-gravitational-potential"></a>
## 5. Gravitational potential

![5. Gravitational potential](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Potential energy per kilogram, zero at infinity:
$$\boxed{V=-\frac{GM}r}$$

- a **number**: just add the parts, no vectors
- the field points to lower potential: $g=-\dfrac{dV}{dr}$

| Place | $V$ |
|---|---|
| surface of a sphere or shell | $-\dfrac{GM}R$ |
| anywhere inside a **shell** | $-\dfrac{GM}R$ |
| inside a **solid sphere** | $-\dfrac{GM(3R^2-r^2)}{2R^3}$ |
| centre of a solid sphere | $-\dfrac{3GM}{2R}$ |

> [!WARNING]
> Field zero does not mean potential zero.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- You want the energy per kilogram at a place.
- Several bodies: add numbers, no directions.

**When does it fail?** The formula $-\dfrac{GM}r$ is for outside. Inside a solid sphere it is different.

**Do not mix it up with.** **Field** is a vector and may cancel. **Potential** is always negative here and never cancels.

**Small example.** Potential in the middle between two masses $M$ at distance $2a$?

$-\dfrac{GM}a-\dfrac{GM}a=-\dfrac{2GM}a$.

**30-second question.** And the field there?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 6: A map with heights: the potential](./00-learn.md#l6) · ✏️ [B9](./02-solved-numericals.md#b9) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="6-potential-energy"></a>
## 6. Potential energy

![6. Potential energy](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{U=-\frac{Gm_1m_2}r}$$

**Why negative?** You must add energy to pull the bodies apart until $U=0$.

**Lifting from the surface to the height $h$:**
$$\Delta U=\frac{mgh}{1+\frac hR}$$

- $h\ll R$: the known $mgh$
- $h=R$: only $\dfrac{mgR}2$

**Several bodies:** one term for each **pair**.

> [!TIP]
> Useful: $GM=gR^2$. So $U$ at the surface is $-mgR$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A body moves up or down so far that $g$ changes.
- Energy: $\tfrac12mv^2-\dfrac{GMm}r$ stays the same.

**When does it fail?** $mgh$ is only for $h\ll R$.

**Do not mix it up with.** $r$ is measured from the **centre**. The height is $r-R$.

**Small example.** Energy to lift $m$ from the surface to the height $R$?

$-\dfrac{mgR}2-(-mgR)=\dfrac{mgR}2$.

**30-second question.** Why is this less than $mgR$?

<details><summary>Answer</summary>

Gravity gets weaker on the way up.

</details>

</details>

📖 [Lesson 5: The gravity well](./00-learn.md#l5) · ✏️ [M3](./02-solved-numericals.md#m3) [M5](./02-solved-numericals.md#m5) [A10](./02-solved-numericals.md#a10) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-escape-speed"></a>
## 7. Escape speed

![7. Escape speed](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Total energy zero is just enough:
$$\frac12mv_e^2-\frac{GMm}R=0$$

$$\boxed{v_e=\sqrt{\frac{2GM}R}=\sqrt{2gR}=11.2\text{ km/s}}$$

- independent of the mass of the body and of the direction (if it does not hit the ground)
- same density: $v_e\propto R$

**Thrown with $v=kv_e$:**

- $k\lt1$: farthest distance from the centre $r=\dfrac R{1-k^2}$ (straight up)
- $k\gt1$: speed far away $\sqrt{v^2-v_e^2}$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Clue words: "escapes", "never returns", "reaches infinity".
- Least case: speed zero at infinity, so $E=0$.

**When does it fail?** With a second body nearby, or from an orbit, calculate the energy again.

**Do not mix it up with.** $v_e=\sqrt2\thinspace v_o$ at the **same** distance. Do not exchange the two.

**Small example.** Planet with $2M$ and $2R$. Escape speed?

$\sqrt{\dfrac{2M}{2R}}$: the same factor, $11.2$ km/s.

**30-second question.** Does a heavy rocket need a higher escape speed than a light one?

<details><summary>Answer</summary>

No, the mass cancels. It needs more energy.

</details>

</details>

📖 [Lesson 7: Never to come back: escape speed](./00-learn.md#l7) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M4](./02-solved-numericals.md#m4) [M12](./02-solved-numericals.md#m12) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6) [JA2](./06-iit-jee.md#ja2)

---

<a id="8-satellites-in-circular-orbit"></a>
## 8. Satellites in circular orbits

![8. Satellites in circular orbits](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Gravity **is** the centripetal force: $\dfrac{GMm}{r^2}=\dfrac{mv^2}r$.

$$\boxed{v=\sqrt{\frac{GM}r}\qquad T=2\pi\sqrt{\frac{r^3}{GM}}}$$

- $r=R+h$, measured from the **centre**
- higher orbit: slower, longer period
- just above the ground: $7.9$ km/s, $85$ min
- at the same place $v_e=\sqrt2\thinspace v$

**Geostationary:** above the equator, west to east, $24$ h, height about $36000$ km.

> [!NOTE]
> Astronauts are weightless because they and the station fall together. Gravity at $400$ km is still nearly $90\thinspace \%$ of $g$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- A body circles a planet with no engine running.
- Clue words: "satellite", "orbit", "geostationary".

**When does it fail?** Only for **circles**. On an ellipse $v\ne\sqrt{\dfrac{GM}r}$.

**Do not mix it up with.** $r=R+h$. A question may give the height or ask for it.

**Small example.** Two satellites, $10$ kg and $1000$ kg, in the same orbit. Which one is faster?

Equal speed. $v=\sqrt{\dfrac{GM}r}$ does not contain the satellite's mass.

**30-second question.** A higher orbit: is $v$ larger or smaller?

<details><summary>Answer</summary>

Smaller, and the period is longer.

</details>

</details>

📖 [Lesson 8: A satellite is always falling](./00-learn.md#l8) · ✏️ [B12](./02-solved-numericals.md#b12) [M8](./02-solved-numericals.md#m8) [M11](./02-solved-numericals.md#m11) [M14](./02-solved-numericals.md#m14) [A6](./02-solved-numericals.md#a6) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="9-energy-of-a-satellite"></a>
## 9. Energy of a satellite

![9. Energy of a satellite](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{K=\frac{GMm}{2r}\qquad U=-2K\qquad E=-K=-\frac{GMm}{2r}}$$

- $E\lt0$: bound
- energy to set it free: $K$, so the speed must grow by $41.4\thinspace \%$
- between two orbits: $\Delta E=\dfrac{GMm}2\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$

> [!WARNING]
> To go **up** you add energy, but the satellite ends up **slower**. The potential energy takes twice as much as the kinetic energy loses.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Energy of an orbit, change of an orbit, launch into an orbit.
- Know one of $K$, $U$, $E$: you know all three.

**When does it fail?** $E=-K$ is for circular orbits only.

**Do not mix it up with.** Going up needs energy, although the satellite gets **slower**.

**Small example.** $E=-5$ GJ. Find $K$ and $U$.

$K=5$ GJ, $U=-10$ GJ.

**30-second question.** How much energy sets this satellite free?

<details><summary>Answer</summary>

$5$ GJ: it needs $E=0$.

</details>

</details>

📖 [Lesson 9: Brake, and you get faster](./00-learn.md#l9) · ✏️ [B14](./02-solved-numericals.md#b14) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A5](./02-solved-numericals.md#a5) · 🎓 [JM8](./06-iit-jee.md#jm8)

---

<a id="10-kepler-s-laws"></a>
## 10. Kepler's laws

![10. Kepler's laws](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Planets move on **ellipses**, the Sun is at one focus.
2. The line to the Sun sweeps **equal areas in equal times**.
3. $T^2\propto a^3$, with the semi-major axis $a$.

**Why law 2?** Gravity has no torque about the Sun, so $L$ is constant:
$$\frac{dA}{dt}=\frac L{2m}$$

**Law 3** for planets of the Sun: $T$ in years, $a$ in AU: $T^2=a^3$.

> [!TIP]
> Nearest and farthest point: $v_1r_1=v_2r_2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Two planets of the **same** sun are compared, or one planet at two points.
- Clue words: "period", "semi-major axis", "nearest and farthest".

**When does it fail?** $T^2=a^3$ in years and AU is only for our Sun.

**Do not mix it up with.** $v_1r_1=v_2r_2$ holds at the nearest and farthest point. Elsewhere use the perpendicular part.

**Small example.** A planet has $a=9$ AU. Period?

$9^{3/2}=27$ years.

**30-second question.** When is the Earth faster, near the Sun or far away?

<details><summary>Answer</summary>

Near the Sun. Equal areas in equal times.

</details>

</details>

📖 [Lesson 10: Kepler: equal areas](./00-learn.md#l10) · ✏️ [B13](./02-solved-numericals.md#b13) [B15](./02-solved-numericals.md#b15) [A14](./02-solved-numericals.md#a14) [A15](./02-solved-numericals.md#a15) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM7](./06-iit-jee.md#jm7) [JA7](./06-iit-jee.md#ja7)

---

<a id="11-elliptical-orbits"></a>
## 11. Elliptical orbits

![11. Elliptical orbits](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

With the least distance $r_1$ and the greatest $r_2$: $a=\dfrac{r_1+r_2}2$.

$$\boxed{E=-\frac{GMm}{2a}\qquad v^2=GM\left(\frac2r-\frac1a\right)}$$

$$v_1=\sqrt{\frac{2GM}{r_1}\cdot\frac{r_2}{r_1+r_2}}$$

- the energy depends only on $a$
- the period too: $T=2\pi\sqrt{\dfrac{a^3}{GM}}$

> [!TIP]
> Launched at an angle? At the highest point $\vec v\perp\vec r$. Use energy **and** angular momentum.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- The orbit is not a circle, or a body is launched at an angle.
- Two equations: energy and angular momentum.

**When does it fail?** The speed at the farthest point is **not** zero, unless it was thrown straight up.

**Do not mix it up with.** The energy contains $2a$, the whole long axis, not $r$.

**Small example.** $r_1=R$, $r_2=3R$. Find $a$ and $E$.

$a=2R$, $E=-\dfrac{GMm}{4R}$.

**30-second question.** Circle with radius $2R$: what is its energy compared with this ellipse?

<details><summary>Answer</summary>

The same, because $a$ is the same. The period too.

</details>

</details>

📖 [Lesson 11: On an ellipse: two laws are enough](./00-learn.md#l11) · ✏️ [A1](./02-solved-numericals.md#a1) [A4](./02-solved-numericals.md#a4) [A11](./02-solved-numericals.md#a11) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA7](./06-iit-jee.md#ja7)

---

<a id="12-double-stars-and-two-free-bo"></a>
## 12. Double stars and two free bodies

![12. Double stars and two free bodies](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Both move around the common centre of mass with the same $\omega$.

$$r_1=\frac{m_2}{m_1+m_2}d,\qquad\boxed{\omega^2=\frac{G(m_1+m_2)}{d^3}}$$

- equal momenta, so the **lighter** star is faster and has more kinetic energy
- total energy $-\dfrac{Gm_1m_2}{2d}$

**Two bodies that fall together:** $\dfrac12\mu v_{rel}^2$ with the reduced mass $\mu=\dfrac{m_1m_2}{m_1+m_2}$.

> [!WARNING]
> Force: distance $d$. Centripetal acceleration: own radius $r_1$ or $r_2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Both bodies are free to move.
- Clue words: "double star", "both at rest, attract each other".

**When does it fail?** If one body is much heavier, you may treat it as fixed.

**Do not mix it up with.** Force: full distance $d$. Circle: own radius.

**Small example.** Two equal stars $M$ at distance $d$. Speed?

$\dfrac{GM^2}{d^2}=\dfrac{Mv^2}{d/2}$, $v=\sqrt{\dfrac{GM}{2d}}$.

**30-second question.** Which of two unequal stars moves on the larger circle?

<details><summary>Answer</summary>

The lighter one.

</details>

</details>

📖 [Lesson 12: Two stars dance](./00-learn.md#l12) · ✏️ [A2](./02-solved-numericals.md#a2) [A7](./02-solved-numericals.md#a7) [M1](./02-solved-numericals.md#m1) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM10](./06-iit-jee.md#jm10) [JA3](./06-iit-jee.md#ja3)

---

<a id="13-rings-rods-and-holes"></a>
## 13. Rings, rods and holes

![13. Rings, rods and holes](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Body | Field | Potential |
|---|---|---|
| ring, on the axis | $\dfrac{GMx}{(R^2+x^2)^{3/2}}$ | $-\dfrac{GM}{\sqrt{R^2+x^2}}$ |
| ring, centre | $0$ | $-\dfrac{GM}R$ |
| half ring, centre | $\dfrac{2GM}{\pi R^2}$ | $-\dfrac{GM}R$ |
| rod, on its line, $a$ from the end | $\dfrac{GM}{a(a+L)}$ | $-\dfrac{GM}L\ln\dfrac{a+L}a$ |

The field on the axis of a ring is greatest at $x=\dfrac R{\sqrt2}$.

**Hole of any shape:** field and potential of the full body minus those of the removed part, both **before** any mass moved.

> [!TIP]
> In a hole inside a uniform sphere that is itself a sphere, the field is the same everywhere.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- The mass is spread over a ring, a rod or a body with a hole.
- Ring, on the axis: every part is equally far away.

**When does it fail?** You cannot put the mass of a ring at its centre, except for points far away.

**Do not mix it up with.** In the centre of a ring the field is zero, the potential is not.

**Small example.** Ring $M$, $R$. Potential on the axis at $x=R$?

All parts are $\sqrt2R$ away: $-\dfrac{GM}{\sqrt2R}$.

**30-second question.** How do you get the field from this potential?

<details><summary>Answer</summary>

$g=-\dfrac{dV}{dx}$.

</details>

</details>

📖 [Lesson 6: A map with heights: the potential](./00-learn.md#l6) · ✏️ [A9](./02-solved-numericals.md#a9) [M13](./02-solved-numericals.md#m13) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="14-tunnel-through-the-earth"></a>
## 14. Tunnel through the Earth

![14. Tunnel through the Earth](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Inside $g\propto r$, always towards the centre. Along any straight tunnel:
$$a=-\frac gRx$$

Simple harmonic motion with
$$\boxed{T=2\pi\sqrt{\frac Rg}=85\text{ min}}$$

- through the centre: greatest speed $\sqrt{gR}=7.9$ km/s
- **every** smooth straight tunnel takes $42$ min, long or short
- the same period as a satellite just above the ground

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- A body falls or slides **inside** a uniform Earth.
- There $g\propto r$: the force grows with the distance from the middle, as in a spring.

**When does it fail?** Outside the Earth it is not simple harmonic motion.

**Do not mix it up with.** The time does not depend on the tunnel. The greatest speed does.

**Small example.** A stone is dropped from half-way, $r=\dfrac R2$, in a tunnel through the centre. Greatest speed?

Amplitude $\dfrac R2$: $v=\omega\dfrac R2=\tfrac12\sqrt{gR}$.

**30-second question.** How long does it need to the other side of its swing?

<details><summary>Answer</summary>

Again $42$ minutes.

</details>

</details>

📖 [Lesson 13: Through the Earth: everything together](./00-learn.md#l13) · ✏️ [M15](./02-solved-numericals.md#m15) [A3](./02-solved-numericals.md#a3) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA9](./06-iit-jee.md#ja9)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Newton's law | [B1](./02-solved-numericals.md#b1--two-people), [B2](./02-solved-numericals.md#b2--three-times-the-distance), [P1](./03-practice.md#p1--distance-and-force) | [M1](./02-solved-numericals.md#m1--three-equal-masses), [P21](./03-practice.md#p21--square-force) | [A7](./02-solved-numericals.md#a7--two-bodies-fall-together) |
| Field, shell theorem | [B8](./02-solved-numericals.md#b8--no-force-here), [P11](./03-practice.md#p11--inside-a-shell), [P15](./03-practice.md#p15--zero-field) | [M13](./02-solved-numericals.md#m13--sphere-with-a-hole) | [A8](./02-solved-numericals.md#a8--sphere-inside-a-shell), [A12](./02-solved-numericals.md#a12--a-strange-planet), [P33](./03-practice.md#p33--half-ring) |
| g above and below | [B3](./02-solved-numericals.md#b3--another-planet), [B4](./02-solved-numericals.md#b4--a-quarter-of-g), [B5](./02-solved-numericals.md#b5--one-per-cent-less), [B6](./02-solved-numericals.md#b6--halfway-to-the-centre), [P2](./03-practice.md#p2--one-radius-up), [P3](./03-practice.md#p3--going-down) | [M2](./02-solved-numericals.md#m2--same-g-above-and-below), [P16](./03-practice.md#p16--up-and-down) | [P40](./03-practice.md#p40--pressure-at-the-centre) |
| Spin of the Earth | [P12](./03-practice.md#p12--on-the-moon) | [M6](./02-solved-numericals.md#m6--weightless-at-the-equator), [M7](./02-solved-numericals.md#m7--effect-of-the-spin), [P25](./03-practice.md#p25--faster-spin) | [P44](./03-practice.md#p44--polar-satellite) |
| Potential, energy | [B9](./02-solved-numericals.md#b9--field-and-potential-in-the-middle), [P6](./03-practice.md#p6--potential-at-the-surface) | [M3](./02-solved-numericals.md#m3--thrown-up-with-orbital-speed), [M5](./02-solved-numericals.md#m5--fall-from-a-great-height), [P17](./03-practice.md#p17--lifting-work), [P20](./03-practice.md#p20--square-energy) | [A9](./02-solved-numericals.md#a9--on-the-axis-of-a-ring), [P29](./03-practice.md#p29--potential-with-a-hole), [P32](./03-practice.md#p32--field-of-a-rod) |
| Escape speed | [B10](./02-solved-numericals.md#b10--escape-speed), [B11](./02-solved-numericals.md#b11--escape-from-a-heavy-planet), [P7](./03-practice.md#p7--escape-same-density) | [M4](./02-solved-numericals.md#m4--half-the-escape-speed), [M12](./02-solved-numericals.md#m12--a-push-for-freedom), [P18](./03-practice.md#p18--very-high-throw), [P19](./03-practice.md#p19--twice-the-escape-speed) | [A10](./02-solved-numericals.md#a10--from-planet-to-planet), [P30](./03-practice.md#p30--black-hole) |
| Circular orbits | [B12](./02-solved-numericals.md#b12--low-orbit), [P8](./03-practice.md#p8--higher-orbit) | [M8](./02-solved-numericals.md#m8--geostationary-orbit), [M11](./02-solved-numericals.md#m11--four-times-as-far), [M14](./02-solved-numericals.md#m14--weighing-the-sun), [P22](./03-practice.md#p22--period-and-density), [P23](./03-practice.md#p23--small-change) | [A6](./02-solved-numericals.md#a6--matching-powers-of-r), [A14](./02-solved-numericals.md#a14--two-satellites-meet) |
| Energy of satellites | [B14](./02-solved-numericals.md#b14--three-energies), [P9](./03-practice.md#p9--setting-free) | [M9](./02-solved-numericals.md#m9--into-orbit), [M10](./02-solved-numericals.md#m10--changing-the-orbit), [P26](./03-practice.md#p26--leaving-an-orbit) | [A5](./02-solved-numericals.md#a5--satellite-in-thin-air), [P41](./03-practice.md#p41--a-star-loses-mass) |
| Kepler's laws | [B13](./02-solved-numericals.md#b13--keplers-third-law), [B15](./02-solved-numericals.md#b15--fast-and-slow), [P10](./03-practice.md#p10--far-planet), [P13](./03-practice.md#p13--area-per-second) | [P27](./03-practice.md#p27--comet), [P28](./03-practice.md#p28--distance-of-the-moon) | [A15](./02-solved-numericals.md#a15--if-the-earth-stood-still), [P42](./03-practice.md#p42--moon-stands-still) |
| Ellipses | [B15](./02-solved-numericals.md#b15--fast-and-slow) | [P27](./03-practice.md#p27--comet) | [A1](./02-solved-numericals.md#a1--elliptical-orbit), [A4](./02-solved-numericals.md#a4--launched-at-an-angle), [A11](./02-solved-numericals.md#a11--change-between-two-orbits), [P37](./03-practice.md#p37--end-of-the-minor-axis), [P38](./03-practice.md#p38--horizontal-shot) |
| Double stars | [P13](./03-practice.md#p13--area-per-second) | [M1](./02-solved-numericals.md#m1--three-equal-masses) | [A2](./02-solved-numericals.md#a2--double-star), [A13](./02-solved-numericals.md#a13--stars-that-move-too-fast), [P31](./03-practice.md#p31--equal-double-star), [P43](./03-practice.md#p43--the-sun-moves-too) |
| Tunnels | [B6](./02-solved-numericals.md#b6--halfway-to-the-centre) | [M15](./02-solved-numericals.md#m15--hole-through-the-earth) | [A3](./02-solved-numericals.md#a3--tunnel-beside-the-centre), [P34](./03-practice.md#p34--dropped-from-above) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $F=\frac{Gm_1m_2}{r^2}$, outside a sphere as if all mass were at the centre, inside only the mass below you. $GM=gR^2$. Potential energy $-\frac{GMm}r$. Escape: total energy zero, $v_e=\sqrt{2gR}$. Circular orbit: $v=\sqrt{GM/r}$, $E=-K=-\frac{GMm}{2r}$. Every orbit: energy and angular momentum are constant, $T^2\propto a^3$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
