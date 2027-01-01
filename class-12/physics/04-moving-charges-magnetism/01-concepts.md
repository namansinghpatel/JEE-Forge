# Moving Charges and Magnetism — Concepts

> **Class 12 · Physics · Chapter 4** — force on charges and wires, circle and helix, Biot–Savart, Ampère, coils, solenoid, torque and the galvanometer
> **Prerequisites:** electric field and potential difference (Chapters 1, 2), uniform circular motion, cross product, simple integrals
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (radius of the path, field of wires and loops, galvanometer). In Advanced: crossed fields, wires of odd shape, rotating charges, equilibrium of loops.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Force on a moving charge](#1-force-on-a-moving-charge)
2. [Which direction?](#2-which-direction)
3. [Circle](#3-circle)
4. [Helix](#4-helix)
5. [Selector and cyclotron](#5-selector-and-cyclotron)
6. [Force on a wire](#6-force-on-a-wire)
7. [Biot–Savart](#7-biot-savart)
8. [Straight wire](#8-straight-wire)
9. [Loop and arc](#9-loop-and-arc)
10. [Ampère's law](#10-amp-re-s-law)
11. [Parallel wires](#11-parallel-wires)
12. [Torque on a loop](#12-torque-on-a-loop)
13. [Galvanometer](#13-galvanometer)

**Advanced (JEE Main & Advanced depth):**

14. [A field with an edge](#14-a-field-with-an-edge)
15. [Electric and magnetic field together](#15-electric-and-magnetic-field)
16. [Rotating charges](#16-rotating-charges)
17. [Superposition](#17-superposition)
18. [Loops in a field that is not uniform](#18-loops-in-a-field-that-is-not)
19. [🔭 Go deeper: which problem trains which idea](#19-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Moving Charges and Magnetism concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| a charge flies through $B$ | $\vec F=q\thinspace \vec v\times\vec B$, no work | [1](#1-force-on-a-moving-charge) |
| "find the direction" | right hand for plus, turn round for minus | [2](#2-which-direction) |
| $\vec v\perp\vec B$, "radius", "period" | $r=\frac{mv}{qB}$, $T=\frac{2\pi m}{qB}$ | [3](#3-circle) |
| $\vec v$ at an angle to $\vec B$ | split: circle and straight motion | [4](#4-helix) |
| "goes straight through", cyclotron | $v=\frac EB$; $f=\frac{qB}{2\pi m}$ | [5](#5-selector-and-cyclotron) |
| force on a wire, curved wire | $BIL\sin\theta$; straight line from end to end | [6](#6-force-on-a-wire) |
| short wire, square, triangle | $\frac{\mu_0I}{4\pi d}(\sin\theta_1+\sin\theta_2)$ | [7](#7-biot-savart) |
| "long wire" | $\frac{\mu_0I}{2\pi r}$, circles around it | [8](#8-straight-wire) |
| loop, arc, point on the axis | $\frac{\mu_0I}{2R}$, arc: its part of it | [9](#9-loop-and-arc) |
| thick wire, solenoid, toroid, sheet | Ampère: enclosed current | [10](#10-amp-re-s-law) |
| two parallel wires | $\frac{\mu_0I_1I_2}{2\pi d}$; same direction: attract | [11](#11-parallel-wires) |
| coil in a field, "magnetic moment" | $m=NIA$, $\tau=mB\sin\theta$ | [12](#12-torque-on-a-loop) |
| "make a voltmeter / an ammeter" | resistor in series / shunt in parallel | [13](#13-galvanometer) |
| region of width $d$, plate at a distance | compare $d$ with $r$ | [14](#14-a-field-with-an-edge) |
| $\vec E$ and $\vec B$ together | constant speed? energy only from $\vec E$ | [15](#15-electric-and-magnetic-field) |
| spinning ring, disc, ball with charge | $I=\frac{\text{charge}}T$, rings | [16](#16-rotating-charges) |
| several wires or arcs, a cavity | add vectors; full minus missing | [17](#17-superposition) |
| loop beside a wire, $B$ changes with $x$ | force on each side, then the sum | [18](#18-loops-in-a-field-that-is-not) |

</details>

---

<a id="1-force-on-a-moving-charge"></a>
## 1. Force on a moving charge

![1. Force on a moving charge](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec F=q\thinspace \vec v\times\vec B,\qquad F=qvB\sin\theta}$$

- no motion: no force. $\vec v$ along $\vec B$: no force
- $\vec F$ stands at right angles to $\vec v$ **and** $\vec B$
- so the force does **no work**: speed and $K$ stay

With electric field: $\vec F=q(\vec E+\vec v\times\vec B)$ (**Lorentz force**).

Unit: $1\ \mathrm T=1\ \mathrm{N\thinspace A^{-1}m^{-1}}=10^4$ gauss. Dimension $[\mathrm{M\thinspace T^{-2}A^{-1}}]$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- A charge moves in a magnetic field.

**When does it fail?** No force on a charge at rest, or moving **along** $\vec B$.

**Do not mix it up with.** $B$ turns the velocity, it never changes the speed.

**Small example.** $1$ μC, $10^5$ m/s, $0.2$ T, $90°$?

$0.02$ N.

**30-second question.** Work of the magnetic force?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 1: The sideways push](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [A9](./02-solved-numericals.md#a9) · 🎓 [JM5](./06-iit-jee.md#jm5)

---

<a id="2-which-direction"></a>
## 2. Which direction?

![2. Which direction?](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Right hand:** fingers along $\vec v$, bend them to $\vec B$, thumb: $\vec v\times\vec B$. For a **negative** charge turn the result round.

**Fleming's left hand** (force): forefinger field, middle finger current, thumb force.

| $\vec v$ (positive charge) | $\vec B$ | $\vec F$ |
|---|---|---|
| right | $\otimes$ | up |
| right | $\odot$ | down |
| east | north | up, away from the ground |

> [!WARNING]
> Fleming's **right** hand belongs to induction, not to the force.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- "Which way", "along which axis".

**When does it fail?** The rule is for **positive** charges and for currents.

**Do not mix it up with.** Electron moving right = current to the left.

**Small example.** $\vec v$ along $x$, $\vec B$ along $y$, proton?

Force along $z$.

**30-second question.** And an electron?

<details><summary>Answer</summary>

Along $-z$.

</details>

</details>

📖 [Lesson 1: The sideways push](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B5](./02-solved-numericals.md#b5) · 🎓 [JM5](./06-iit-jee.md#jm5)

---

<a id="3-circle"></a>
## 3. Circle

![3. Circle](./assets/cards/c3.webp)

🎬 **Moving picture.** Two equal particles, one twice as fast. The circle is twice as large, but both need the same time.

![Moving picture: spin](./assets/anim/spin.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\vec v\perp\vec B$: the magnetic force is the centripetal force.
$$\boxed{r=\frac{mv}{qB}=\frac{\sqrt{2mK}}{qB}\qquad T=\frac{2\pi m}{qB}}$$

- $T$ and $f$ do **not** depend on speed or radius
- after a voltage $V$: $K=qV$, $r=\dfrac1B\sqrt{\dfrac{2mV}q}$

| Same | $r\propto$ |
|---|---|
| speed | $m/q$ |
| momentum | $1/q$ |
| kinetic energy | $\sqrt m/q$ |
| voltage | $\sqrt{m/q}$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- The velocity is at right angles to an even field.

**When does it fail?** $T$ does **not** depend on the speed.

**Do not mix it up with.** Equal speed: $r\propto\dfrac mq$. Equal energy: $r\propto\dfrac{\sqrt m}q$.

**Small example.** Speed doubled: $r$ and $T$?

$r$ doubles, $T$ stays.

**30-second question.** $B$ doubled?

<details><summary>Answer</summary>

$r$ and $T$ halve.

</details>

</details>

📖 [Lesson 2: Round and round](./00-learn.md#l2) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M1](./02-solved-numericals.md#m1) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9)

---

<a id="4-helix"></a>
## 4. Helix

![4. Helix](./assets/cards/c4.webp)

🎬 **Moving picture.** Around the field lines it runs in circles, along them it moves evenly. Together: a helix.

![Moving picture: helix](./assets/anim/helix.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\vec v$ at the angle $\theta$ to $\vec B$: $v\sin\theta$ makes the circle, $v\cos\theta$ goes on along $\vec B$.
$$\boxed{r=\frac{mv\sin\theta}{qB}\qquad\text{pitch }p=v\cos\theta\cdot\frac{2\pi m}{qB}}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- The angle is neither $0°$ nor $90°$.

**When does it fail?** Do not use the whole $v$ for the radius.

**Do not mix it up with.** $v\sin\theta$: circle. $v\cos\theta$: way along the field.

**Small example.** $60°$ instead of $30°$: pitch?

Smaller: $\cos60°\lt\cos30°$.

**30-second question.** Pitch is?

<details><summary>Answer</summary>

$v\cos\theta\cdot T$.

</details>

</details>

📖 [Lesson 3: A screw through space](./00-learn.md#l3) · ✏️ [M2](./02-solved-numericals.md#m2) · 🎓 [JA8](./06-iit-jee.md#ja8) [JA10](./06-iit-jee.md#ja10)

---

<a id="5-selector-and-cyclotron"></a>
## 5. Selector and cyclotron

![5. Selector and cyclotron](./assets/cards/c5.webp)

🎬 **Moving picture.** The field bends the way, the gap makes the particle faster. Each half circle is larger, but takes the same time.

![Moving picture: cyclo](./assets/anim/cyclo.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Velocity selector:** $\vec E\perp\vec B$, forces opposite: only
$$\boxed{v=\frac EB}$$
goes straight, whatever $q$ and $m$. Then a field $B'$ separates the masses: $r=\dfrac{mE}{qBB'}$ (mass spectrometer).

**Cyclotron:** the field bends, the voltage in the gap speeds up. The alternating voltage must have the frequency $f=\dfrac{qB}{2\pi m}$.
$$K_{max}=\frac{q^2B^2R^2}{2m}$$

> [!NOTE]
> Not for electrons (they soon get relativistic) and not for neutrons (no charge).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Crossed fields, or a particle that is speeded up again and again.

**When does it fail?** The selector does not ask for charge or mass.

**Do not mix it up with.** Cyclotron: $B$ and the size decide the final energy, not the voltage.

**Small example.** $E=10^5$ V/m, $B=0.5$ T?

$v=2\times10^5$ m/s.

**30-second question.** Too slow a proton in the selector: which force wins?

<details><summary>Answer</summary>

The electric one.

</details>

</details>

📖 [Lesson 4: Sorting and speeding up](./00-learn.md#l4) · ✏️ [B12](./02-solved-numericals.md#b12) [M3](./02-solved-numericals.md#m3) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA1](./06-iit-jee.md#ja1) [JA4](./06-iit-jee.md#ja4)

---

<a id="6-force-on-a-wire"></a>
## 6. Force on a wire

![6. Force on a wire](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec F=I\thinspace \vec L\times\vec B,\qquad F=BIL\sin\theta}$$

$\vec L$ along the current. Bent wire in a **uniform** field: take $\vec L$ straight from the beginning to the end. Closed loop: total force $0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A wire with current lies in a field.

**When does it fail?** $L$ and $\vec B$ parallel: no force.

**Do not mix it up with.** Closed loop in an **even** field: total force zero.

**Small example.** $2$ A, $0.5$ m, $0.3$ T, $90°$?

$0.3$ N.

**30-second question.** Curved wire between two points $0.4$ m apart: which length counts?

<details><summary>Answer</summary>

$0.4$ m.

</details>

</details>

📖 [Lesson 5: A wire full of flying charges](./00-learn.md#l5) · ✏️ [B2](./02-solved-numericals.md#b2) [M4](./02-solved-numericals.md#m4) [M13](./02-solved-numericals.md#m13) [A8](./02-solved-numericals.md#a8) · 🎓 [JA7](./06-iit-jee.md#ja7)

---

<a id="7-biot-savart"></a>
## 7. Biot–Savart

![7. Biot–Savart](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A short piece $d\vec l$ of a wire makes at the distance $r$
$$\boxed{d\vec B=\frac{\mu_0}{4\pi}\thinspace \frac{I\thinspace d\vec l\times\hat r}{r^2}}$$

- on the line of the piece itself: $0$
- $\hat r$ points from the wire **to** the point

| | Coulomb | Biot–Savart |
|---|---|---|
| source | charge | piece of current |
| falls with | $1/r^2$ | $1/r^2$ |
| direction | along $\hat r$ | across $\hat r$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Wires of finite length.

**When does it fail?** The formula of the endless wire gives too much.

**Do not mix it up with.** Angles are measured from the **perpendicular** to the ends.

**Small example.** Endless wire: both angles?

$90°$: $\dfrac{\mu_0I}{2\pi d}$.

**30-second question.** Point on the line of the wire itself?

<details><summary>Answer</summary>

$B=0$.

</details>

</details>

📖 [Lesson 6: A current makes a field](./00-learn.md#l6), [Lesson 7: Loops and arcs](./00-learn.md#l7) · ✏️ [M6](./02-solved-numericals.md#m6) [A7](./02-solved-numericals.md#a7) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM7](./06-iit-jee.md#jm7) [JA2](./06-iit-jee.md#ja2)

---

<a id="8-straight-wire"></a>
## 8. Straight wire

![8. Straight wire](./assets/cards/c8.webp)

🎬 **Moving picture.** Compass needles around a wire. When the current turns round, all needles turn round.

![Moving picture: rings](./assets/anim/rings.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{B=\frac{\mu_0I}{4\pi d}(\sin\alpha+\sin\beta)\qquad\text{very long: }B=\frac{\mu_0I}{2\pi d}}$$

$\alpha,\beta$: angles from the perpendicular to the two ends. From one end to infinity: $\dfrac{\mu_0I}{4\pi d}$.

**Direction:** right thumb along the current, the fingers show the circles of $\vec B$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- One long straight wire.

**When does it fail?** $\dfrac1r$, not $\dfrac1{r^2}$.

**Do not mix it up with.** Field lines are circles, not rays.

**Small example.** $10$ A, $10$ cm?

$2\times10^{-5}$ T.

**30-second question.** Twice the distance?

<details><summary>Answer</summary>

Half the field.

</details>

</details>

📖 [Lesson 6: A current makes a field](./00-learn.md#l6) · ✏️ [B3](./02-solved-numericals.md#b3) [B5](./02-solved-numericals.md#b5) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM7](./06-iit-jee.md#jm7) [JA2](./06-iit-jee.md#ja2)

---

<a id="9-loop-and-arc"></a>
## 9. Loop and arc

![9. Loop and arc](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Place | $B$ |
|---|---|
| centre, $N$ turns | $\dfrac{\mu_0NI}{2R}$ |
| centre of an arc, angle $\theta$ | $\dfrac{\mu_0I}{2R}\cdot\dfrac\theta{2\pi}$ |
| on the axis | $\dfrac{\mu_0NIR^2}{2(R^2+x^2)^{3/2}}$ |
| axis, far away | $\dfrac{\mu_0}{4\pi}\cdot\dfrac{2m}{x^3}$ |

**Direction:** fingers of the right hand with the current, thumb: $\vec B$ and $\vec m$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Circles and parts of circles.

**When does it fail?** No $\pi$ in the centre of a loop: $\dfrac{\mu_0I}{2R}$.

**Do not mix it up with.** Loop: $2R$ below. Long wire: $2\pi r$ below.

**Small example.** Arc of $90°$?

$\dfrac14\cdot\dfrac{\mu_0I}{2R}$.

**30-second question.** $N$ turns?

<details><summary>Answer</summary>

Times $N$.

</details>

</details>

📖 [Lesson 7: Loops and arcs](./00-learn.md#l7) · ✏️ [B4](./02-solved-numericals.md#b4) [M5](./02-solved-numericals.md#m5) [M7](./02-solved-numericals.md#m7) [M14](./02-solved-numericals.md#m14) [A10](./02-solved-numericals.md#a10) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA3](./06-iit-jee.md#ja3) [JA8](./06-iit-jee.md#ja8)

---

<a id="10-amp-re-s-law"></a>
## 10. Ampère's law

![10. Ampère's law](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\oint\vec B\cdot d\vec l=\mu_0I_{enclosed}}$$

| Source | $B$ |
|---|---|
| thick wire, inside | $\dfrac{\mu_0Ir}{2\pi R^2}$ |
| thick wire, outside | $\dfrac{\mu_0I}{2\pi r}$ |
| pipe, inside | $0$ |
| long solenoid | $\mu_0nI$, at the end half |
| toroid | $\dfrac{\mu_0NI}{2\pi r}$, outside $0$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- High symmetry: thick wire, solenoid, toroid.

**When does it fail?** Currents outside the path do not count in $\oint B\thinspace dl$, but they still make a field.

**Do not mix it up with.** Inside an even thick wire $B\propto r$, outside $\dfrac1r$.

**Small example.** Solenoid $1000$ turns per m, $1$ A?

$4\pi\times10^{-4}$ T.

**30-second question.** In a pipe, in the hollow part?

<details><summary>Answer</summary>

$B=0$.

</details>

</details>

📖 [Lesson 8: Ampère: walk around the current](./00-learn.md#l8) · ✏️ [B7](./02-solved-numericals.md#b7) [B11](./02-solved-numericals.md#b11) [M8](./02-solved-numericals.md#m8) [A5](./02-solved-numericals.md#a5) [A12](./02-solved-numericals.md#a12) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA2](./06-iit-jee.md#ja2)

---

<a id="11-parallel-wires"></a>
## 11. Parallel wires

![11. Parallel wires](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac FL=\frac{\mu_0I_1I_2}{2\pi d}}$$

**Same** direction: attract. **Opposite:** repel.

> [!TIP]
> $2\times10^{-7}$ N per metre for $1$ A, $1$ A and $1$ m.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Two parallel currents.

**When does it fail?** Like charges repel, but like **currents attract**.

**Do not mix it up with.** Force per metre is the same on both wires, even if the currents differ.

**Small example.** $1$ A and $1$ A, $1$ m apart?

$2\times10^{-7}$ N/m.

**30-second question.** Opposite currents?

<details><summary>Answer</summary>

Repel.

</details>

</details>

📖 [Lesson 9: Two wires talk to each other](./00-learn.md#l9) · ✏️ [B6](./02-solved-numericals.md#b6) [M15](./02-solved-numericals.md#m15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA10](./06-iit-jee.md#ja10)

---

<a id="12-torque-on-a-loop"></a>
## 12. Torque on a loop

![12. Torque on a loop](./assets/cards/c12.webp)

🎬 **Moving picture.** Two sides are pushed in opposite directions. The torque is large when the coil lies along the field, and zero when it stands across.

![Moving picture: coil](./assets/anim/coil.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec m=NI\vec A\qquad\vec\tau=\vec m\times\vec B\qquad U=-\vec m\cdot\vec B}$$

- $\theta$ is the angle between $\vec m$ (the **normal**) and $\vec B$
- plane parallel to $\vec B$: greatest torque $NIAB$
- $\vec m$ along $\vec B$: stable. Against $\vec B$: unstable
- work from outside for turning: $W=mB(\cos\theta_1-\cos\theta_2)$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A coil can turn.

**When does it fail?** $\theta$ is the angle of the **normal**, not of the plane.

**Do not mix it up with.** Plane along $\vec B$: greatest torque. Normal along $\vec B$: none.

**Small example.** $m=2$ A m², $0.1$ T, $90°$?

$0.2$ N m.

**30-second question.** Greatest $m$ for a given wire length?

<details><summary>Answer</summary>

One circular turn.

</details>

</details>

📖 [Lesson 10: A loop wants to turn](./00-learn.md#l10) · ✏️ [B10](./02-solved-numericals.md#b10) [B15](./02-solved-numericals.md#b15) [M10](./02-solved-numericals.md#m10) [A8](./02-solved-numericals.md#a8) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA7](./06-iit-jee.md#ja7)

---

<a id="13-galvanometer"></a>
## 13. Galvanometer

![13. Galvanometer](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Radial field, spring constant $k$: $NIAB=k\varphi$.
$$\frac\varphi I=\frac{NAB}k,\qquad\frac\varphi V=\frac{NAB}{kG}$$

| Make it a(n) | Add |
|---|---|
| ammeter up to $I$ | small shunt in **parallel**: $S=\dfrac{I_gG}{I-I_g}$ |
| voltmeter up to $V$ | large $R$ in **series**: $R=\dfrac V{I_g}-G$ |

> [!WARNING]
> Double the turns: current sensitivity doubles, voltage sensitivity stays (the resistance doubles, too).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A galvanometer gets a new range.

**When does it fail?** Do not forget its own resistance $G$.

**Do not mix it up with.** **Voltmeter:** $R=\dfrac V{I_g}-G$. **Ammeter:** $S=\dfrac{I_gG}{I-I_g}$.

**Small example.** $G=100$ Ω, $1$ mA, up to $1$ V?

$900$ Ω.

**30-second question.** Deflection is proportional to?

<details><summary>Answer</summary>

The current.

</details>

</details>

📖 [Lesson 11: Measuring with a coil](./00-learn.md#l11) · ✏️ [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [M11](./02-solved-numericals.md#m11) · 🎓 [JM6](./06-iit-jee.md#jm6)

---

<a id="14-a-field-with-an-edge"></a>
## 14. A field with an edge

![14. A field with an edge](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A field of width $d$, particle comes in at right angles:

- $d\lt r$: leaves with the angle $\sin\theta=\dfrac dr$
- $d\ge r$: turns round, half a circle, $t=\dfrac{\pi m}{qB}$
- time inside = $\dfrac{\theta\thinspace m}{qB}$, $\theta$ in radians
- in and out through the **same** straight edge: equal angles with the edge

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- The field ends somewhere.

**When does it fail?** The path is an arc: $\sin\theta=\dfrac dr$, not $\tan$.

**Do not mix it up with.** $d\ge r$: the particle turns back.

**Small example.** $d=r$?

It just does not pass.

**30-second question.** Time inside?

<details><summary>Answer</summary>

$\dfrac\theta{2\pi}T$.

</details>

</details>

📖 [Lesson 12: Edges and crossed fields](./00-learn.md#l12) · ✏️ [A1](./02-solved-numericals.md#a1) [A13](./02-solved-numericals.md#a13) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA4](./06-iit-jee.md#ja4) [JA6](./06-iit-jee.md#ja6)

---

<a id="15-electric-and-magnetic-field"></a>
## 15. Electric and magnetic field together

![15. Electric and magnetic field together](./assets/cards/c15.webp)

🎬 **Moving picture.** Start at rest in crossed fields. The electric force speeds it up, the magnetic force bends it back: a cycloid.

![Moving picture: drift](./assets/anim/drift.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $\vec E\parallel\vec B$: helix whose pitch grows. Speed only through $\vec E$: $\frac12mv^2=\frac12mv_0^2+qE\thinspace y$
- $\vec E\perp\vec B$, start at rest: **cycloid**. Height $\dfrac{2mE}{qB^2}$, greatest speed $\dfrac{2E}B$, drift $\dfrac EB$

> [!TIP]
> Look from a frame that moves with $\frac EB$: there it is a simple circle.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Both fields act.

**When does it fail?** $E\ne0$ and $B\ne0$ can still give zero force.

**Do not mix it up with.** $\vec E\parallel\vec B$: stretched helix. $\vec E\perp\vec B$, from rest: bows.

**Small example.** Energy gained along $y$ in $\vec E$?

$qEy$, only from $\vec E$.

**30-second question.** Does $\vec B$ change the energy?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 12: Edges and crossed fields](./00-learn.md#l12) · ✏️ [B12](./02-solved-numericals.md#b12) [A2](./02-solved-numericals.md#a2) [A6](./02-solved-numericals.md#a6) [A9](./02-solved-numericals.md#a9) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA4](./06-iit-jee.md#ja4) [JA6](./06-iit-jee.md#ja6)

---

<a id="16-rotating-charges"></a>
## 16. Rotating charges

![16. Rotating charges](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A charge $q$ with $f$ turns per second: $I=qf=\dfrac{q\omega}{2\pi}$.

| Body, charge $q$ | $m$ |
|---|---|
| ring | $\frac12q\omega R^2$ |
| disc | $\frac14q\omega R^2$ |
| solid ball | $\frac15q\omega R^2$ |

$$\boxed{\frac{m}{L}=\frac q{2M}}$$
if charge and mass are spread in the same way. Disc: $B$ at the centre $=\frac12\mu_0\sigma\omega R$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Charge turns with a body.

**When does it fail?** A disc is not one ring: $r$ differs.

**Do not mix it up with.** $\dfrac mL=\dfrac q{2M}$ only if charge and mass are spread alike.

**Small example.** Ring, $Q$, $\omega$: current?

$\dfrac{Q\omega}{2\pi}$.

**30-second question.** $m$ of this ring?

<details><summary>Answer</summary>

$\dfrac12Q\omega R^2$.

</details>

</details>

📖 [Lesson 13: Adding up: spinning charges, holes, sheets](./00-learn.md#l13) · ✏️ [M14](./02-solved-numericals.md#m14) [A3](./02-solved-numericals.md#a3) [A11](./02-solved-numericals.md#a11) · 🎓 [JA9](./06-iit-jee.md#ja9)

---

<a id="17-superposition"></a>
## 17. Superposition

![17. Superposition](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- bent wire: add straight pieces and arcs. Pieces pointing **at** the point give $0$
- polygon: number of sides $\times\ \dfrac{\mu_0I}{4\pi d}\cdot2\sin\dfrac\pi n$
- **cavity** in a thick wire: field inside is uniform: $B=\frac12\mu_0J\thinspace a$ ($a$: distance of the axes)
- large sheet with current $K$ per width: $B=\frac12\mu_0K$ on both sides

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- More than one current, or a missing piece.

**When does it fail?** Fields are vectors: check the direction first.

**Do not mix it up with.** Same currents: zero **between**. Opposite: zero outside.

**Small example.** Two equal currents, same direction: middle?

$0$.

**30-second question.** A cavity is what in calculation?

<details><summary>Answer</summary>

A current $-J$ added.

</details>

</details>

📖 [Lesson 7: Loops and arcs](./00-learn.md#l7), [Lesson 13: Adding up: spinning charges, holes, sheets](./00-learn.md#l13) · ✏️ [M9](./02-solved-numericals.md#m9) [M12](./02-solved-numericals.md#m12) [A4](./02-solved-numericals.md#a4) [A10](./02-solved-numericals.md#a10) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA3](./06-iit-jee.md#ja3) [JA8](./06-iit-jee.md#ja8)

---

<a id="18-loops-in-a-field-that-is-not"></a>
## 18. Loops in a field that is not uniform

![18. Loops in a field that is not uniform](./assets/cards/c18.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- near a long wire: the two parallel sides feel different forces: $F=\dfrac{\mu_0I_1I_2l}{2\pi}\left(\dfrac1a-\dfrac1b\right)$
- wire across the field of a wire: integrate, $\ln$ appears
- $\vec m$ along $\vec B$: pulled to the **stronger** field
- hanging frame: torque of the field = torque of the weight

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![18. How to use it](./assets/cards/c18-use.webp)

**When do I use it?**

- $B$ is not the same on all sides of a loop.

**When does it fail?** "No force on a loop" holds only in even fields.

**Do not mix it up with.** The near side wins.

**Small example.** $B$ is $3$ T left and $1$ T right, $I=1$ A, $a=0.1$ m?

$0.2$ N.

**30-second question.** Sides along the change?

<details><summary>Answer</summary>

They cancel.

</details>

</details>

📖 [Lesson 9: Two wires talk to each other](./00-learn.md#l9), [Lesson 13: Adding up: spinning charges, holes, sheets](./00-learn.md#l13) · ✏️ [M15](./02-solved-numericals.md#m15) [A14](./02-solved-numericals.md#a14) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA10](./06-iit-jee.md#ja10) [JA9](./06-iit-jee.md#ja9)

---

<a id="19-go-deeper-which-problem-trai"></a>
## 19. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Force on a charge | [B1](./02-solved-numericals.md#b1--cross-product), [P1](./03-practice.md#p1--along-the-field), [P2](./03-practice.md#p2--unit), [P3](./03-practice.md#p3--alpha), [P4](./03-practice.md#p4--work) |  | [A9](./02-solved-numericals.md#a9--constant-velocity) |
| Direction | [P14](./03-practice.md#p14--direction) |  |  |
| Circle | [B8](./02-solved-numericals.md#b8--electron-in-a-circle), [B9](./02-solved-numericals.md#b9--how-often), [P5](./03-practice.md#p5--twice-the-speed), [P12](./03-practice.md#p12--true-or-false) | [M1](./02-solved-numericals.md#m1--three-nuclei), [P16](./03-practice.md#p16--same-speed), [P17](./03-practice.md#p17--same-momentum), [P18](./03-practice.md#p18--same-voltage) | [P45](./03-practice.md#p45--weigh-the-electron) |
| Helix |  | [M2](./02-solved-numericals.md#m2--helix) | [P34](./03-practice.md#p34--shape-of-a-helix) |
| Selector, cyclotron | [B12](./02-solved-numericals.md#b12--straight-through), [P15](./03-practice.md#p15--not-in-the-cyclotron) | [M3](./02-solved-numericals.md#m3--cyclotron), [P30](./03-practice.md#p30--selector-and-circle) |  |
| Force on a wire | [B2](./02-solved-numericals.md#b2--wire-at-an-angle), [P8](./03-practice.md#p8--wire-along-the-field) | [M4](./02-solved-numericals.md#m4--floating-wire), [M13](./02-solved-numericals.md#m13--curved-wire), [P24](./03-practice.md#p24--rod-on-a-slope) | [P38](./03-practice.md#p38--wave-of-wire) |
| Biot–Savart, straight wire | [B3](./02-solved-numericals.md#b3--long-wire), [B5](./02-solved-numericals.md#b5--power-line), [P6](./03-practice.md#p6--near-a-cable) | [M6](./02-solved-numericals.md#m6--square-loop), [P19](./03-practice.md#p19--half-way), [P20](./03-practice.md#p20--half-way-opposite) | [A7](./02-solved-numericals.md#a7--triangle), [P31](./03-practice.md#p31--hexagon) |
| Loop and arc | [B4](./02-solved-numericals.md#b4--coil), [P7](./03-practice.md#p7--small-loop) | [M5](./02-solved-numericals.md#m5--half-a-circle), [M7](./02-solved-numericals.md#m7--on-the-axis), [M12](./02-solved-numericals.md#m12--hairpin), [P21](./03-practice.md#p21--quarter-circle), [P22](./03-practice.md#p22--two-turns), [P23](./03-practice.md#p23--far-on-the-axis) | [A10](./02-solved-numericals.md#a10--two-arcs), [P35](./03-practice.md#p35--crossed-loops) |
| Ampère, solenoid | [B7](./02-solved-numericals.md#b7--solenoid), [B11](./02-solved-numericals.md#b11--toroid), [P10](./03-practice.md#p10--turns-and-current) | [M8](./02-solved-numericals.md#m8--inside-a-thick-wire) | [A12](./02-solved-numericals.md#a12--short-solenoid), [P32](./03-practice.md#p32--thick-pipe), [P40](./03-practice.md#p40--at-the-end), [P41](./03-practice.md#p41--coaxial-cable) |
| Parallel wires | [B6](./02-solved-numericals.md#b6--two-wires), [P9](./03-practice.md#p9--there-and-back) | [M9](./02-solved-numericals.md#m9--where-is-it-zero), [P27](./03-practice.md#p27--floating-above) | [P44](./03-practice.md#p44--three-wires) |
| Torque | [B10](./02-solved-numericals.md#b10--torque), [B15](./02-solved-numericals.md#b15--magnetic-moment), [P11](./03-practice.md#p11--largest-torque) | [M10](./02-solved-numericals.md#m10--same-wire-two-shapes), [P28](./03-practice.md#p28--turn-it-over) | [A8](./02-solved-numericals.md#a8--swinging-frame), [P42](./03-practice.md#p42--folded-loop), [P43](./03-practice.md#p43--swinging-coil) |
| Galvanometer | [B13](./02-solved-numericals.md#b13--make-a-voltmeter), [B14](./02-solved-numericals.md#b14--make-an-ammeter), [P13](./03-practice.md#p13--ten-times-the-range) | [M11](./02-solved-numericals.md#m11--less-deflection), [P25](./03-practice.md#p25--voltmeter), [P26](./03-practice.md#p26--ammeter), [P29](./03-practice.md#p29--more-turns) |  |
| Field with an edge |  |  | [A1](./02-solved-numericals.md#a1--edge-of-a-field), [A13](./02-solved-numericals.md#a13--electrons-kept-away), [P37](./03-practice.md#p37--turned-back) |
| Electric and magnetic |  |  | [A2](./02-solved-numericals.md#a2--from-rest-in-crossed-fields), [A6](./02-solved-numericals.md#a6--twice-as-fast), [P36](./03-practice.md#p36--next-cusp) |
| Rotating charges |  | [M14](./02-solved-numericals.md#m14--electron-in-the-atom) | [A3](./02-solved-numericals.md#a3--spinning-disc), [A11](./02-solved-numericals.md#a11--spinning-ball), [P33](./03-practice.md#p33--spinning-ring) |
| Superposition |  |  | [A4](./02-solved-numericals.md#a4--cavity), [A5](./02-solved-numericals.md#a5--two-sheets) |
| Loops, not uniform |  | [M15](./02-solved-numericals.md#m15--loop-beside-a-wire) | [A14](./02-solved-numericals.md#a14--rod-across-the-field), [A15](./02-solved-numericals.md#a15--field-that-grows), [P39](./03-practice.md#p39--square-near-a-wire) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c20.webp)

> $\vec F=q\vec v\times\vec B$: bends, never speeds up. $r=\frac{mv}{qB}$, $T=\frac{2\pi m}{qB}$. Selector $v=\frac EB$. Wire $\vec F=I\vec L\times\vec B$. Long wire $\frac{\mu_0I}{2\pi d}$, loop $\frac{\mu_0I}{2R}$, arc by its share, solenoid $\mu_0nI$. Ampère: $\oint B\thinspace dl=\mu_0I$. Same currents attract: $\frac{\mu_0I_1I_2}{2\pi d}$. $\vec m=NI\vec A$, $\vec\tau=\vec m\times\vec B$. Shunt parallel, large resistance in series.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
