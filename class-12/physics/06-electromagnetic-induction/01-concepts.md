# Electromagnetic Induction — Concepts

> **Class 12 · Physics · Chapter 6** — magnetic flux, Faraday, Lenz, moving rods, rotating coils, eddy currents, inductance, energy of a field and the L–R circuit
> **Prerequisites:** magnetic field and the force on a wire (Chapter 4), circuits with resistors (Chapter 3), derivative and simple integrals
> **JEE weightage:** High: one or two questions in every JEE Main paper (moving rod, flux as a function of time, inductance, L–R circuit). In Advanced: rods on rails with a load, induced electric field, switches with inductors.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Magnetic flux](#1-magnetic-flux)
2. [Faraday's law](#2-faraday-s-law)
3. [Lenz's law](#3-lenz-s-law)
4. [A moving rod](#4-a-moving-rod)
5. [Rod on rails](#5-rod-on-rails)
6. [Rotating rod and disc](#6-rotating-rod-and-disc)
7. [Rotating coil](#7-rotating-coil)
8. [Eddy currents](#8-eddy-currents)
9. [Self-inductance](#9-self-inductance)
10. [Energy of the field](#10-energy-of-the-field)
11. [Mutual inductance](#11-mutual-inductance)
12. [L–R circuit](#12-l-r-circuit)

**Advanced (JEE Main & Advanced depth):**

13. [The induced electric field](#13-the-induced-electric-field)
14. [Charge without time](#14-charge-without-time)
15. [Rods that are not held](#15-rods-that-are-not-held)
16. [Switches and inductors](#16-switches-and-inductors)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Electromagnetic Induction concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "flux through the loop" | $\Phi=BA\cos\theta$, $\theta$ with the normal | [1](#1-magnetic-flux) |
| flux changes with time | $\mathcal E=-N\frac{d\Phi}{dt}$ | [2](#2-faraday-s-law) |
| "which way does the current run" | against the **change** | [3](#3-lenz-s-law) |
| a rod or wing flies through $B$ | $Blv$, only the parts at right angles | [4](#4-a-moving-rod) |
| rod on rails, loop leaves the field | battery + force $\frac{B^2l^2v}R$ | [5](#5-rod-on-rails) |
| a rod or disc turns | $\frac12B\omega l^2$ | [6](#6-rotating-rod-and-disc) |
| "generator", turning coil | $NBA\omega\sin\omega t$ | [7](#7-rotating-coil) |
| thin sheets, brake, tube | eddy currents, closed ways | [8](#8-eddy-currents) |
| "the current in the coil changes" | $L\frac{dI}{dt}$ | [9](#9-self-inductance) |
| energy of a coil or a field | $\frac12LI^2$, $\frac{B^2}{2\mu_0}$ | [10](#10-energy-of-the-field) |
| one coil beside another | $M$; take the easier direction | [11](#11-mutual-inductance) |
| $L$ with $R$, "how long after" | $\tau=\frac LR$, $1-e^{-t/\tau}$ | [12](#12-l-r-circuit) |
| $B$ grows, no wire moves | $E\cdot2\pi r=\frac{d\Phi}{dt}$ | [13](#13-the-induced-electric-field) |
| "how much charge flows" | $\frac{N\Delta\Phi}R$, no time needed | [14](#14-charge-without-time) |
| a free rod, falling or pushed | motion equation with $BIl$ | [15](#15-rods-that-are-not-held) |
| "just after", "long after" closing | coil: first open, later a wire | [16](#16-switches-and-inductors) |

</details>

---

<a id="1-magnetic-flux"></a>
## 1. Magnetic flux

![1. Magnetic flux](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Phi=\vec B\cdot\vec A=BA\cos\theta}$$

$\theta$: between $\vec B$ and the **normal**. Unit: weber, $1\ \mathrm{Wb}=1\ \mathrm{T\thinspace m^2}=1\ \mathrm{V\thinspace s}$. A scalar, can be negative.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- The flux is asked, or a loop is turned.

**When does it fail?** The angle belongs to the **normal**, not to the plane.

**Do not mix it up with.** Flux is for one turn, $N\Phi$ for the whole coil.

**Small example.** $0.2$ T, $0.1$ m², normal along $B$?

$0.02$ Wb.

**30-second question.** Plane along the field?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 1: Counting lines](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA6](./06-iit-jee.md#ja6) [JA7](./06-iit-jee.md#ja7)

---

<a id="2-faraday-s-law"></a>
## 2. Faraday's law

![2. Faraday's law](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\mathcal E=-N\thinspace \frac{d\Phi}{dt}}$$

Flux changes when $B$, $A$ or $\theta$ changes. The emf is there also **without** a closed circuit; a current only in a closed one: $I=\dfrac{\mathcal E}R$.

| Graph of $\Phi$ | $\mathcal E$ |
|---|---|
| level | $0$ |
| straight, rising | constant |
| greatest value | $0$ |
| steepest | greatest |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- $B$, area or angle changes.

**When does it fail?** A large flux alone gives no voltage.

**Do not mix it up with.** Average: $\dfrac{\Delta\Phi}{\Delta t}$. At one moment: slope.

**Small example.** $10$ turns, $0.02$ Wb to $0$ in $0.1$ s?

$2$ V.

**30-second question.** Flux greatest: emf?

<details><summary>Answer</summary>

$0$ there (slope zero).

</details>

</details>

📖 [Lesson 2: A change makes a voltage](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M3](./02-solved-numericals.md#m3) [M12](./02-solved-numericals.md#m12) [A14](./02-solved-numericals.md#a14) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JA6](./06-iit-jee.md#ja6)

---

<a id="3-lenz-s-law"></a>
## 3. Lenz's law

![3. Lenz's law](./assets/cards/c3.webp)

🎬 **Moving picture.** The magnet comes: the loop pushes it back. The magnet goes: the loop holds it. At rest: no current.

![Moving picture: lenz](./assets/anim/lenz.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The induced current works **against the change** (not against the field). That is the minus sign, and it is the law of energy.

1. Which way goes the flux?
2. Does it grow or fall?
3. Own field of the loop: against it when it grows, along it when it falls.
4. The right hand gives the current.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Direction of the current.

**When does it fail?** The current works against the change, not always against the field.

**Do not mix it up with.** Field falls: the current **helps** it.

**Small example.** North pole goes away: near face of the loop?

South pole.

**30-second question.** Which law stands behind it?

<details><summary>Answer</summary>

Conservation of energy.

</details>

</details>

📖 [Lesson 3: Against the change](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [A15](./02-solved-numericals.md#a15) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA5](./06-iit-jee.md#ja5) [JA9](./06-iit-jee.md#ja9)

---

<a id="4-a-moving-rod"></a>
## 4. A moving rod

![4. A moving rod](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\mathcal E=\int(\vec v\times\vec B)\cdot d\vec l=Blv}$$

- last form: $\vec B$, $\vec l$, $\vec v$ at right angles in pairs
- any bent wire: straight line between the ends
- positive end: where $\vec v\times\vec B$ points
- $\vec v$ along the rod or along $\vec B$: $0$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- A conductor cuts field lines.

**When does it fail?** Motion along $\vec B$ or along the rod gives nothing.

**Do not mix it up with.** Only the three parts at right angles count.

**Small example.** $1$ m, $2$ m/s, $0.5$ T?

$1$ V.

**30-second question.** Curved wire: which length?

<details><summary>Answer</summary>

Straight line from end to end.

</details>

</details>

📖 [Lesson 4: A wire that flies](./00-learn.md#l4) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM8](./06-iit-jee.md#jm8) [JA3](./06-iit-jee.md#ja3)

---

<a id="5-rod-on-rails"></a>
## 5. Rod on rails

![5. Rod on rails](./assets/cards/c5.webp)

🎬 **Moving picture.** The rod is pulled evenly. The current runs round, and the force of the field brakes the rod.

![Moving picture: rail](./assets/anim/rail.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I=\frac{Blv}R\qquad F=\frac{B^2l^2v}R\qquad P=Fv=I^2R}$$

The hand does the work, the resistor gets it as heat.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- The rod closes a circuit.

**When does it fail?** Constant speed still needs a pulling force.

**Do not mix it up with.** $I=\dfrac{Blv}R$, brake $=\dfrac{B^2l^2v}R$.

**Small example.** Speed doubled: power?

Four times.

**30-second question.** Where does the work go?

<details><summary>Answer</summary>

Into heat in $R$.

</details>

</details>

📖 [Lesson 5: On rails](./00-learn.md#l5) · ✏️ [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [M11](./02-solved-numericals.md#m11) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA2](./06-iit-jee.md#ja2) [JA4](./06-iit-jee.md#ja4)

---

<a id="6-rotating-rod-and-disc"></a>
## 6. Rotating rod and disc

![6. Rotating rod and disc](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\mathcal E=\tfrac12B\omega l^2}$$

Between axis and end; for a disc between centre and rim (the same). Middle of the rod as axis: end to end $0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A rod turns about one end, a disc about its axis.

**When does it fail?** Not $B\omega l^2$: the speed is not the same everywhere.

**Do not mix it up with.** A disc is many rods **in parallel**: same emf as one.

**Small example.** $B=1$ T, $\omega=10$, $l=1$ m?

$5$ V.

**30-second question.** Length doubled?

<details><summary>Answer</summary>

Four times.

</details>

</details>

📖 [Lesson 6: Turning rods and discs](./00-learn.md#l6) · ✏️ [B7](./02-solved-numericals.md#b7) [M4](./02-solved-numericals.md#m4) [A10](./02-solved-numericals.md#a10) [A12](./02-solved-numericals.md#a12) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10)

---

<a id="7-rotating-coil"></a>
## 7. Rotating coil

![7. Rotating coil](./assets/cards/c7.webp)

🎬 **Moving picture.** A coil turns in a field. The emf is greatest when the flux is zero.

![Moving picture: gen](./assets/anim/gen.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Phi=BA\cos\omega t\qquad\mathcal E=NBA\omega\sin\omega t\qquad\mathcal E_0=NBA\omega}$$

Flux greatest: emf zero. Flux zero (plane along $\vec B$): emf greatest.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A coil turns evenly.

**When does it fail?** Greatest emf is **not** at the greatest flux.

**Do not mix it up with.** Flux: cosine. Emf: sine.

**Small example.** Turns twice as fast?

Emf twice, frequency twice.

**30-second question.** Angle in $\sin\omega t$ is in?

<details><summary>Answer</summary>

Radians.

</details>

</details>

📖 [Lesson 7: The generator](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [M14](./02-solved-numericals.md#m14) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA7](./06-iit-jee.md#ja7)

---

<a id="8-eddy-currents"></a>
## 8. Eddy currents

![8. Eddy currents](./assets/cards/c8.webp)

🎬 **Moving picture.** Two equal magnets fall. In the copper tube the eddy currents hold the magnet back, it falls slowly and evenly.

![Moving picture: tube](./assets/anim/tube.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Changing flux in a block of metal drives currents in circles.

- useful: brakes of trains, induction stove, damping of a pointer
- harmful: heat in cores. Remedy: **thin insulated sheets**, silicon steel

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- A whole piece of metal in a changing field.

**When does it fail?** No closed way: an emf, but no current.

**Do not mix it up with.** Wanted in brakes, unwanted in transformers.

**Small example.** Slits in a brake plate?

Weaker brake.

**30-second question.** Energy becomes?

<details><summary>Answer</summary>

Heat.

</details>

</details>

📖 [Lesson 8: Currents in a block of metal](./00-learn.md#l8) · ✏️ [B14](./02-solved-numericals.md#b14) [A15](./02-solved-numericals.md#a15)

---

<a id="9-self-inductance"></a>
## 9. Self-inductance

![9. Self-inductance](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{N\Phi=LI\qquad\mathcal E=-L\frac{dI}{dt}\qquad L_{solenoid}=\mu_0n^2Al=\frac{\mu_0N^2A}l}$$

Unit henry: $1\ \mathrm H=1\ \mathrm{V\thinspace s/A}$, dimension $[\mathrm{M\thinspace L^2T^{-2}A^{-2}}]$. With a core: times $\mu_r$. Toroid: $\dfrac{\mu_0N^2A}{2\pi r}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "Self-inductance", a changing current.

**When does it fail?** A constant current gives no emf in an ideal coil.

**Do not mix it up with.** $L\propto N^2$, not $N$.

**Small example.** $2$ H, $3$ A/s?

$6$ V.

**30-second question.** Turns doubled, same length?

<details><summary>Answer</summary>

$4L$.

</details>

</details>

📖 [Lesson 9: A coil does not like changes](./00-learn.md#l9) · ✏️ [B9](./02-solved-numericals.md#b9) [B12](./02-solved-numericals.md#b12) [M9](./02-solved-numericals.md#m9) [M15](./02-solved-numericals.md#m15) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="10-energy-of-the-field"></a>
## 10. Energy of the field

![10. Energy of the field](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{U=\tfrac12LI^2\qquad u=\frac{B^2}{2\mu_0}}$$

It is there as long as the current flows, also a **steady** current.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Energy stored by a current.

**When does it fail?** Nothing jumps: the energy must go somewhere.

**Do not mix it up with.** $\dfrac{B^2}{2\mu_0}$: energy **per volume**.

**Small example.** $2$ H, $3$ A?

$9$ J.

**30-second question.** $I$ doubled?

<details><summary>Answer</summary>

Four times.

</details>

</details>

📖 [Lesson 9: A coil does not like changes](./00-learn.md#l9) · ✏️ [B10](./02-solved-numericals.md#b10) [M8](./02-solved-numericals.md#m8) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) [A13](./02-solved-numericals.md#a13) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="11-mutual-inductance"></a>
## 11. Mutual inductance

![11. Mutual inductance](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{N_2\Phi_2=MI_1\qquad\mathcal E_2=-M\frac{dI_1}{dt}\qquad M=k\sqrt{L_1L_2}}$$

- $0\le k\le1$; $M_{12}=M_{21}$
- coil 2 around or in a long solenoid: $M=\mu_0n_1N_2A$ ($A$: the common area)

| Inductors | $L$ |
|---|---|
| in series, far apart | $L_1+L_2$ |
| in series, coupled | $L_1+L_2\pm2M$ |
| parallel, far apart | $\dfrac{L_1L_2}{L_1+L_2}$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Two coils near each other.

**When does it fail?** $M$ is the same in both directions.

**Do not mix it up with.** Series: $L_1+L_2\pm2M$.

**Small example.** $0.1$ H, $20$ A/s?

$2$ V.

**30-second question.** Which coil should carry the current in the calculation?

<details><summary>Answer</summary>

The one with the simple field.

</details>

</details>

📖 [Lesson 10: Two coils](./00-learn.md#l10) · ✏️ [B11](./02-solved-numericals.md#b11) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [M10](./02-solved-numericals.md#m10) [A11](./02-solved-numericals.md#a11) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1) [JA10](./06-iit-jee.md#ja10)

---

<a id="12-l-r-circuit"></a>
## 12. L–R circuit

![12. L–R circuit](./assets/cards/c12.webp)

🎬 **Moving picture.** The inductor delays the current. After one time constant it has 63 percent of the final value.

![Moving picture: grow](./assets/anim/grow.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I=\frac VR\left(1-e^{-t/\tau}\right)\qquad I=I_0e^{-t/\tau}\qquad\tau=\frac LR}$$

| Time | Inductor acts like |
|---|---|
| just switched on ($I$ was $0$) | open switch |
| long after | plain wire |
| just switched over | keeps its current |

After $\tau$: $63\%$. After $5\tau$: $99.3\%$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A coil with a resistor and a switch.

**When does it fail?** $\tau=\dfrac LR$, not $LR$.

**Do not mix it up with.** On: $1-e^{-t/\tau}$. Off: $e^{-t/\tau}$.

**Small example.** $1$ H, $5$ Ω?

$0.2$ s.

**30-second question.** After one $\tau$?

<details><summary>Answer</summary>

$63\%$.

</details>

</details>

📖 [Lesson 11: The current needs time](./00-learn.md#l11) · ✏️ [B13](./02-solved-numericals.md#b13) [M7](./02-solved-numericals.md#m7) [A8](./02-solved-numericals.md#a8) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM7](./06-iit-jee.md#jm7) [JA10](./06-iit-jee.md#ja10)

---

<a id="13-the-induced-electric-field"></a>
## 13. The induced electric field

![13. The induced electric field](./assets/cards/c13.webp)

🎬 **Moving picture.** B grows in the grey area. Around it stands an electric field in rings: strongest at the edge.

![Moving picture: ering](./assets/anim/ering.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A changing $B$ makes an electric field in closed rings, also in empty space:
$$\boxed{\oint\vec E\cdot d\vec l=-\frac{d\Phi}{dt}}$$

Field $B(t)$ in a cylinder of radius $R$:

| | $E$ |
|---|---|
| inside, $r\lt R$ | $\dfrac r2\dfrac{dB}{dt}$ |
| outside, $r\gt R$ | $\dfrac{R^2}{2r}\dfrac{dB}{dt}$ |

This $\vec E$ has no potential. A straight rod: draw lines to the centre, $\mathcal E$ = area of the triangle $\times\dfrac{dB}{dt}$ (radii give $0$).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- $B$ changes, charges are pushed without any wire.

**When does it fail?** $E$ can exist where $B=0$.

**Do not mix it up with.** Inside $E\propto r$, outside $\dfrac1r$.

**Small example.** $r=0.1$ m inside, $2$ T/s?

$0.1$ V/m.

**30-second question.** Work once around?

<details><summary>Answer</summary>

Not zero: $q\dfrac{d\Phi}{dt}$.

</details>

</details>

📖 [Lesson 12: Electric field without charges](./00-learn.md#l12) · ✏️ [A4](./02-solved-numericals.md#a4) [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6)

---

<a id="14-charge-without-time"></a>
## 14. Charge without time

![14. Charge without time](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{q=\frac{N\thinspace \lvert\Delta\Phi\rvert}R}$$

How fast you do it does not matter for $q$. The heat is larger if it is fast.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- "Total charge".

**When does it fail?** No time is needed.

**Do not mix it up with.** Fast change: large current, short. Same charge.

**Small example.** $1$ Ω, $\Delta\Phi=0.01$ Wb?

$0.01$ C.

**30-second question.** Turned over by $180°$?

<details><summary>Answer</summary>

$\Delta\Phi=2BA$.

</details>

</details>

📖 [Lesson 2: A change makes a voltage](./00-learn.md#l2) · ✏️ [B15](./02-solved-numericals.md#b15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JA6](./06-iit-jee.md#ja6)

---

<a id="15-rods-that-are-not-held"></a>
## 15. Rods that are not held

![15. Rods that are not held](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Rod ($m$, $l$) on rails | Result |
|---|---|
| falls, circuit with $R$ | greatest speed $v=\dfrac{mgR}{B^2l^2}$ |
| pushed once, $v_0$, with $R$ | $v=v_0e^{-t/T}$, $T=\dfrac{mR}{B^2l^2}$, way $v_0T$ |
| falls, with capacitor $C$ | constant $a=\dfrac{mg}{m+B^2l^2C}$ |
| two free rods, one gets $v_0$ | both end with $\dfrac{v_0}2$ (equal masses) |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- The rod may move as it likes.

**When does it fail?** The braking force is not constant.

**Do not mix it up with.** With $R$: greatest speed. With $C$: constant acceleration.

**Small example.** Greatest speed means?

$mg=\dfrac{B^2l^2v}R$.

**30-second question.** Two free rods: what stays?

<details><summary>Answer</summary>

The momentum.

</details>

</details>

📖 [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#l13) · ✏️ [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) [A3](./02-solved-numericals.md#a3) [A7](./02-solved-numericals.md#a7) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5)

---

<a id="16-switches-and-inductors"></a>
## 16. Switches and inductors

![16. Switches and inductors](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- the **flux** $LI$ of a loop without resistance cannot jump
- core pulled out quickly, $L\to\dfrac L2$: $I\to2I$
- parallel inductors without resistance: $L_1I_1=L_2I_2$
- opened switch: $\dfrac{dI}{dt}$ huge, spark

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Switch and coil in a network.

**When does it fail?** The **current** of a coil cannot jump, its voltage can.

**Do not mix it up with.** Coil: open, then wire. Capacitor: wire, then open.

**Small example.** $10$ V, $5$ Ω, coil in series, just after?

$0$ A.

**30-second question.** Long after?

<details><summary>Answer</summary>

$2$ A.

</details>

</details>

📖 [Lesson 13: Free rods, and currents that cannot jump](./00-learn.md#l13) · ✏️ [M13](./02-solved-numericals.md#m13) [A9](./02-solved-numericals.md#a9) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Flux | [B1](./02-solved-numericals.md#b1--flux), [P1](./03-practice.md#p1--flux-zero), [P2](./03-practice.md#p2--weber) |  |  |
| Faraday's law | [B2](./02-solved-numericals.md#b2--growing-field), [B3](./02-solved-numericals.md#b3--flux-as-a-function), [P3](./03-practice.md#p3--field-off), [P13](./03-practice.md#p13--at-rest) | [M3](./02-solved-numericals.md#m3--turned-over), [M12](./02-solved-numericals.md#m12--read-the-graph), [P16](./03-practice.md#p16--derivative), [P17](./03-practice.md#p17--quarter-turn) | [A14](./02-solved-numericals.md#a14--two-reasons-at-once) |
| Lenz's law | [B4](./02-solved-numericals.md#b4--north-pole-comes), [P5](./03-practice.md#p5--which-end), [P12](./03-practice.md#p12--south-pole-leaves) |  | [A15](./02-solved-numericals.md#a15--falling-magnets) |
| Moving rod | [B5](./02-solved-numericals.md#b5--moving-rod), [B6](./02-solved-numericals.md#b6--aeroplane), [P4](./03-practice.md#p4--small-rod) | [P18](./03-practice.md#p18--slanted-rod) | [P35](./03-practice.md#p35--half-ring) |
| Rod on rails |  | [M1](./02-solved-numericals.md#m1--pulled-rod), [M2](./02-solved-numericals.md#m2--loop-leaves-the-field), [M11](./02-solved-numericals.md#m11--pull-a-loop-out), [P20](./03-practice.md#p20--force) | [P42](./03-practice.md#p42--away-from-a-wire), [P43](./03-practice.md#p43--two-moving-rods) |
| Rotating rod | [B7](./02-solved-numericals.md#b7--turning-rod) | [M4](./02-solved-numericals.md#m4--copper-disc), [P19](./03-practice.md#p19--blade-of-a-fan) | [A10](./02-solved-numericals.md#a10--turning-rod-on-a-ring), [A12](./02-solved-numericals.md#a12--half-a-disc-of-wire), [P36](./03-practice.md#p36--turned-in-the-middle) |
| Rotating coil | [B8](./02-solved-numericals.md#b8--generator), [P14](./03-practice.md#p14--faster) | [M14](./02-solved-numericals.md#m14--what-the-generator-costs), [P28](./03-practice.md#p28--motor), [P29](./03-practice.md#p29--flux-at-the-top) | [P44](./03-practice.md#p44--half-of-the-greatest) |
| Eddy currents | [B14](./02-solved-numericals.md#b14--thin-sheets), [P15](./03-practice.md#p15--tubes) |  |  |
| Self-inductance | [B9](./02-solved-numericals.md#b9--self-induction), [B12](./02-solved-numericals.md#b12--solenoid), [P6](./03-practice.md#p6--find-l), [P10](./03-practice.md#p10--twice-the-turns), [P11](./03-practice.md#p11--steady) | [M9](./02-solved-numericals.md#m9--joined-inductors), [M15](./02-solved-numericals.md#m15--switched-off), [P23](./03-practice.md#p23--parallel), [P24](./03-practice.md#p24--toroid) |  |
| Energy | [B10](./02-solved-numericals.md#b10--energy-in-a-coil), [P7](./03-practice.md#p7--stored) | [M8](./02-solved-numericals.md#m8--energy-of-two-fields), [P25](./03-practice.md#p25--density) | [P45](./03-practice.md#p45--volume) |
| Mutual inductance | [B11](./02-solved-numericals.md#b11--two-coils), [P8](./03-practice.md#p8--neighbour) | [M5](./02-solved-numericals.md#m5--loop-in-a-solenoid), [M6](./02-solved-numericals.md#m6--frame-beside-a-wire), [M10](./02-solved-numericals.md#m10--find-m), [P26](./03-practice.md#p26--coil-on-a-solenoid), [P27](./03-practice.md#p27--coupling) | [A11](./02-solved-numericals.md#a11--small-loop-in-a-large-one) |
| L–R circuit | [B13](./02-solved-numericals.md#b13--time-constant), [P9](./03-practice.md#p9--tau) | [M7](./02-solved-numericals.md#m7--half-the-current), [P22](./03-practice.md#p22--after-two-tau), [P30](./03-practice.md#p30--half-the-energy) | [A8](./02-solved-numericals.md#a8--fastest-storing), [A13](./02-solved-numericals.md#a13--shared-heat), [P38](./03-practice.md#p38--how-fast), [P39](./03-practice.md#p39--a-quarter-of-the-energy) |
| Induced electric field |  |  | [A4](./02-solved-numericals.md#a4--field-in-rings), [A5](./02-solved-numericals.md#a5--rod-in-a-growing-field), [A6](./02-solved-numericals.md#a6--ring-that-starts-to-turn), [P33](./03-practice.md#p33--outside) |
| Charge without time | [B15](./02-solved-numericals.md#b15--charge) | [P21](./03-practice.md#p21--how-much-charge) | [P34](./03-practice.md#p34--dying-field) |
| Rods that are not held |  |  | [A1](./02-solved-numericals.md#a1--falling-rod), [A2](./02-solved-numericals.md#a2--one-push), [A3](./02-solved-numericals.md#a3--rod-with-a-capacitor), [A7](./02-solved-numericals.md#a7--two-rods), [P31](./03-practice.md#p31--stronger-field), [P32](./03-practice.md#p32--halfway), [P41](./03-practice.md#p41--pulled-with-a-capacitor) |
| Switches and inductors |  | [M13](./02-solved-numericals.md#m13--first-and-last-moment) | [A9](./02-solved-numericals.md#a9--core-pulled-out), [P37](./03-practice.md#p37--two-ideal-coils), [P40](./03-practice.md#p40--superconducting-ring) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $\Phi=BA\cos\theta$, $\mathcal E=-N\frac{d\Phi}{dt}$, against the **change**. Rod $Blv$, turning rod $\frac12B\omega l^2$, coil $NBA\omega\sin\omega t$. On rails $F=\frac{B^2l^2v}R$. $N\Phi=LI$, $\mathcal E=-L\frac{dI}{dt}$, $L=\frac{\mu_0N^2A}l$, $U=\frac12LI^2$, $u=\frac{B^2}{2\mu_0}$. $I=I_0(1-e^{-t/\tau})$, $\tau=\frac LR$. New: open; old: wire. $q=\frac{N\Delta\Phi}R$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
