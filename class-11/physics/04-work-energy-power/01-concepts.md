# Work, Energy & Power — Concepts

> **Class 11 · Physics · Chapter 4** — Work, Energy & Power (work–energy theorem, potential energy, conservation of energy, collisions)
> **Prerequisites:** [Kinematics](../02-kinematics/01-concepts.md), [Laws of Motion](../03-laws-of-motion/01-concepts.md), vectors (dot product), basic integration (for variable force)
> **JEE weightage:** Very High — the work–energy theorem and energy conservation shortcut huge numbers of problems; collisions and the spring/vertical-circle setups are Advanced staples.

<!-- RENDERING: inside math use \cdot (not ·), \perp spelled as plain words, \to for arrows, vectors with \vec{}. Diagrams are SVGs. -->

---

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Work done by a force](#1-work)
2. [Kinetic energy and the work–energy theorem](#2-work-energy-theorem)
3. [Potential energy — gravitational and spring](#3-potential-energy)
4. [Conservative vs non-conservative forces](#4-conservative)
5. [Conservation of mechanical energy](#5-conservation)
6. [Power](#6-power)
7. [Collisions and coefficient of restitution](#7-collisions)

**Advanced (JEE Main & Advanced depth):**

8. [Variable force, and force from a potential](#8-variable-force)
9. [Energy method for springs and vertical circles](#9-energy-method)
10. [Collisions in two dimensions and the CM frame](#10-collisions-advanced)
11. [Frames, pseudo force and internal work](#11-frames)
12. [🔭 Go deeper: which problem trains which idea](#12-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Work, Energy & Power concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| force and displacement given as vectors | dot product | [1](#1-work) |
| "find the speed after ... metres" | net work = change of $K$ | [2](#2-work-energy-theorem) |
| "how high", "how far compressed", smooth | energy at the start = energy at the end | [5](#5-conservation) |
| a force that changes with $x$, or a graph $F$–$x$ | area, $\int F\thinspace dx$ | [8](#8-variable-force) |
| $U(x)$ is given | $F=-\frac{dU}{dx}$; valley or hill | [8](#8-variable-force) |
| "rough", "heat produced" | missing energy = friction × sliding distance | [4](#4-conservative) |
| "power", "per second", "top speed" | $P=Fv$; at top speed the net force is zero | [6](#6-power) |
| "collides", "sticks", "explodes" | momentum first, energy only if elastic | [7](#7-collisions) |
| $e$ is given | separation speed = $e$ × approach speed | [7](#7-collisions) |
| vertical circle, loop, "string goes slack" | energy **and** circle equation | [9](#9-energy-method) |
| "maximum compression" between two moving blocks | both have the same speed | [10](#10-collisions-advanced) |
| collision not along one line | split along and across the contact line | [10](#10-collisions-advanced) |
| "as seen from the truck", movable wedge | displacement depends on the frame | [11](#11-frames) |

</details>

---

<a id="1-work"></a>
## 1. Work done by a force

![1. Work done by a force](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Work is done when a force moves its point of application. For a **constant** force $\vec F$ over
displacement $\vec d$:

$$\boxed{W = \vec F \cdot \vec d = Fd\cos\theta}$$

where $\theta$ is the angle between force and displacement. Work is a **scalar** (joules, $\mathrm{J}$).

| $\theta$ | $\cos\theta$ | Work |
|---|---|---|
| $0°$ | $+1$ | positive (force aids motion) |
| $90°$ | $0$ | zero (force $\perp$ to motion) |
| $180°$ | $-1$ | negative (force opposes motion) |

> [!IMPORTANT]
> Three ways work is **zero**: no displacement ($d=0$), force perpendicular to motion ($\theta=90°$, e.g.
> centripetal force, or normal force on a flat path), or no force. Gravity does **negative**
> work on a rising body, and so does kinetic friction on a body sliding over a fixed surface. Friction can also do positive
> work (Section 11). For a **variable** force, $W = \int \vec F \cdot d\vec r$ (Section 8).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- A force and a displacement are given, or a force acts along a known way.
- Clue words: "work done by", "force $3\hat i+4\hat j$".

**When does it fail?** $W=Fd\cos\theta$ needs a **constant** force. If it changes, use the area (Section 8).

**Do not mix it up with.** "Work done by gravity" and "work done against gravity" have opposite signs.

**Small example.** You carry a $10$ kg bag $5$ m along a level floor at constant speed. Work of your upward force?

Force up, displacement level: $\cos90°=0$. So $W=0$.

**30-second question.** A box slides $3$ m against a friction of $4$ N. Work of friction?

<details><summary>Answer</summary>

$-12$ J. Force and displacement are opposite.

</details>

</details>

📖 [Lesson 1: What is work?](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA3](./06-iit-jee.md#ja3)

---

<a id="2-work-energy-theorem"></a>
## 2. Kinetic energy and the work–energy theorem

![2. Kinetic energy and the work–energy theorem](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Kinetic energy** is the energy of motion:
$$K = \tfrac12 m v^2 \qquad (\text{also } K = \tfrac{p^2}{2m})$$

The **work–energy theorem**: the net work done on a body equals its change in kinetic energy.
$$\boxed{W_{\text{net}} = \Delta K = \tfrac12 m v^2 - \tfrac12 m u^2}$$

> [!TIP]
> This is the single most useful shortcut in mechanics. It links force and distance to speed **without
> time** — ideal when you don't care about (or can't easily find) the time taken. "Net work" means the
> work of **all** forces added together (or the work of the net force).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- You know the forces and the way, and want a **speed** (or the other way round). Time does not appear.
- Clue words: "speed after", "stopping distance", "same kinetic energy".

**When does it fail?** It must be the **net** work, of all forces together. One force alone is not enough.

**Do not mix it up with.** $K=\dfrac{p^2}{2m}$. Equal $K$ does not mean equal momentum.

**Small example.** A $2$ kg body at rest is pulled $5$ m with a net force of $20$ N. Find $v$.

$20(5)=\tfrac12(2)v^2$, $v=10$ m/s.

**30-second question.** The speed is doubled. How do $p$ and $K$ change?

<details><summary>Answer</summary>

$p$ doubles, $K$ becomes four times as large.

</details>

</details>

📖 [Lesson 2: Work makes speed](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4) [JA2](./06-iit-jee.md#ja2)

---

<a id="3-potential-energy"></a>
## 3. Potential energy — gravitational and spring

![3. Potential energy — gravitational and spring](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Potential energy (PE)** is stored energy of configuration/position.

- **Gravitational PE** (near Earth): $U = mgh$ (relative to a chosen reference level).
- **Elastic (spring) PE**: for a spring of stiffness $k$ stretched/compressed by $x$,
  $$U_{\text{spring}} = \tfrac12 k x^2$$
  and the spring force is $F = -kx$ (Hooke's law; the minus sign means it restores).

![Spring force and potential energy; gravitational PE](./assets/energy-bars.svg)

> [!NOTE]
> Only **changes** in PE have physical meaning — you choose the zero level. Spring PE is **always
> positive** (depends on $x^2$), whether stretched or compressed. The spring force does negative work as
> you stretch it (storing energy) and positive work as it returns.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A height or a spring is involved.
- $mgh$ for a height, $\tfrac12kx^2$ for a spring measured from its **natural length**.

**When does it fail?** $\tfrac12k(x_2-x_1)^2$ is wrong for stretching further. Use $\tfrac12k(x_2^2-x_1^2)$.

**Do not mix it up with.** The zero of $U$ is your free choice. Only **differences** have a meaning.

**Small example.** A spring $k=400$ N/m is compressed by $10$ cm. Energy?

$\tfrac12(400)(0.1)^2=2$ J.

**30-second question.** The compression is doubled. How much energy now?

<details><summary>Answer</summary>

Four times as much: $8$ J.

</details>

</details>

📖 [Lesson 4: Energy that waits: potential energy](./00-learn.md#l4) · ✏️ [B5](./02-solved-numericals.md#b5) [M5](./02-solved-numericals.md#m5) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA3](./06-iit-jee.md#ja3)

---

<a id="4-conservative"></a>
## 4. Conservative vs non-conservative forces

![4. Conservative vs non-conservative forces](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **Conservative force:** work done is **path-independent** (depends only on endpoints); work around any
  closed loop is zero. Examples: gravity, spring force, electrostatic force. A potential energy can be
  defined for it.
- **Non-conservative force:** work depends on the **path**; mechanical energy is lost (usually to heat).
  Examples: friction, air drag, viscous force.

$$W_{\text{conservative}} = -\Delta U$$

> [!WARNING]
> You can define a potential energy **only** for a conservative force. Friction has no "potential energy"
> — the energy it removes becomes heat and can't be recovered. In energy accounting, friction appears as a
> loss term, not as a PE.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- The question asks whether the work depends on the path, or where the energy has gone.
- Clue words: "heat produced", "along every path".

**When does it fail?** Friction has no potential energy. What it takes does not come back.

**Do not mix it up with.** A zero total work on **one** closed path proves nothing. It must be zero on every closed path.

**Small example.** A block starts with $30$ J and slides $4$ m against $5$ N. What is left?

Heat $=5(4)=20$ J. Left: $10$ J.

**30-second question.** You lift a box by stairs or by ladder, same height. Is the work of gravity different?

<details><summary>Answer</summary>

No. Gravity is conservative: only the height counts.

</details>

</details>

📖 [Lesson 5: Energy only changes its clothes](./00-learn.md#l5), [Lesson 6: Where does friction take it?](./00-learn.md#l6) · ✏️ [B15](./02-solved-numericals.md#b15) [M7](./02-solved-numericals.md#m7) [A15](./02-solved-numericals.md#a15) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7)

---

<a id="5-conservation"></a>
## 5. Conservation of mechanical energy

![5. Conservation of mechanical energy](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

When **only conservative forces** do work, total mechanical energy $E = K + U$ is constant:
$$\boxed{K_1 + U_1 = K_2 + U_2}$$

If non-conservative forces (friction) also act, they account for the change:
$$\Delta(K + U) = W_{\text{non-conservative}} \ (= -\thinspace \text{energy lost to friction})$$

> [!TIP]
> Energy conservation turns many two-step force problems into a one-line equation: **"initial KE + initial
> PE = final KE + final PE."** A ball falling, a block on a spring, a pendulum swing, a loop-the-loop —
> all collapse to this, provided you include every form of energy and any friction loss.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Only gravity and springs do work.
- Choose two moments: one where you know everything, one where you want something.

**When does it fail?** With friction, an engine or a push, add their work: $K_1+U_1+W=K_2+U_2$.

**Do not mix it up with.** At the greatest height of a **projectile** the speed is not zero. At the turning point of a pendulum it is.

**Small example.** A ball is dropped from $20$ m. Speed at $15$ m height?

It has fallen $5$ m: $v^2=2(10)(5)$, $v=10$ m/s.

**30-second question.** Two smooth slides of different shape have the same height. On which one are you faster at the end?

<details><summary>Answer</summary>

Equally fast. Only the time is different.

</details>

</details>

📖 [Lesson 5: Energy only changes its clothes](./00-learn.md#l5) · ✏️ [B11](./02-solved-numericals.md#b11) [M6](./02-solved-numericals.md#m6) [A13](./02-solved-numericals.md#a13) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7)

---

<a id="6-power"></a>
## 6. Power

![6. Power](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Power** is the rate of doing work (watts, $\mathrm{W} = \mathrm{J/s}$):
$$P_{\text{avg}} = \frac{W}{t}, \qquad P_{\text{inst}} = \frac{dW}{dt} = \vec F \cdot \vec v = Fv\cos\theta$$

> [!NOTE]
> $1\ \mathrm{hp} = 746\ \mathrm{W}$. The relation $P = Fv$ is why a car's maximum speed is set by engine
> power and drag: at top speed the driving force (= power/speed) just balances resistance. The
> commercial "unit" of energy is $1\ \mathrm{kWh} = 3.6\times10^6\ \mathrm{J}$.

**Constant power from rest** (a JEE favourite). Since $K = Pt$:
$$v = \sqrt{\frac{2Pt}{m}}, \qquad x = \sqrt{\frac{8P}{9m}}\;t^{3/2}, \qquad v = \left(\frac{3Px}{m}\right)^{1/3}$$

**Efficiency:** $\eta = \dfrac{\text{useful output}}{\text{total input}}$, for energy or for power. If a motor is $75\%$ efficient, input $=$ useful power $/ 0.75$.

**Three graphs, three areas:**

| Graph | Area gives |
|---|---|
| $F$ against $x$ | work (J) |
| $F$ against $t$ | impulse, i.e. change in momentum (N s) |
| $P$ against $t$ | work (J) |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Clue words: "per second", "constant power", "pump", "top speed".
- $P=Fv$ for a moment, $P=\dfrac Wt$ for an average.

**When does it fail?** At **constant power** the acceleration is not constant. Do not use $v=u+at$.

**Do not mix it up with.** Top speed does not mean "no force". It means driving force = resistance.

**Small example.** A motor lifts $50$ kg at a steady $2$ m/s. Power?

$P=Fv=500(2)=1000$ W.

**30-second question.** A car has constant power. When is its acceleration larger, at low or at high speed?

<details><summary>Answer</summary>

At low speed, because $F=\dfrac Pv$.

</details>

</details>

📖 [Lesson 7: How quickly? Power](./00-learn.md#l7) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M1](./02-solved-numericals.md#m1) [M3](./02-solved-numericals.md#m3) [A9](./02-solved-numericals.md#a9) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-collisions"></a>
## 7. Collisions and coefficient of restitution

![7. Collisions and coefficient of restitution](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In **every** collision (no external force during impact), **momentum is conserved**. Kinetic energy may or
may not be.

![Elastic, inelastic and perfectly inelastic collisions](./assets/collision.svg)

| Type | Momentum | Kinetic energy |
|---|---|---|
| Elastic | conserved | conserved |
| Inelastic | conserved | partly lost |
| Perfectly inelastic (stick together) | conserved | maximum loss |

**Coefficient of restitution** $e = \dfrac{\text{relative speed of separation}}{\text{relative speed of approach}} = \dfrac{v_2 - v_1}{u_1 - u_2}$, with $0 \le e \le 1$ ($e=1$ elastic, $e=0$ perfectly inelastic).

**1D elastic collision** (masses $m_1, m_2$, initial $u_1, u_2$):
$$v_1 = \frac{(m_1-m_2)u_1 + 2m_2 u_2}{m_1+m_2}, \qquad v_2 = \frac{(m_2-m_1)u_2 + 2m_1 u_1}{m_1+m_2}$$

**Any head-on collision** with restitution $e$:
$$v_1 = \frac{(m_1-em_2)u_1+(1+e)m_2u_2}{m_1+m_2}, \qquad \text{KE lost} = \tfrac12\thinspace \frac{m_1m_2}{m_1+m_2}\thinspace (1-e^2)\thinspace (u_1-u_2)^2$$

For equal masses with one at rest: $v_1 = \dfrac{(1-e)u}{2}$ and $v_2 = \dfrac{(1+e)u}{2}$.

> [!IMPORTANT]
> Equal masses in an elastic collision **exchange velocities** (why Newton's cradle works). A light body
> hitting a very heavy one bounces back with nearly its own speed; a heavy body hitting a light one
> barely slows. Always start a collision problem with **momentum conservation**, then add the energy
> condition ($e$ or KE) as the second equation.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Two bodies meet for a very short time.
- Always write momentum. Second equation: elastic, $e$, or "stick together".

**When does it fail?** Energy of motion is conserved **only** in elastic collisions.

**Do not mix it up with.** $e$ multiplies the **speed**. The height is multiplied by $e^2$.

**Small example.** $1$ kg at $4$ m/s sticks to $3$ kg at rest. Common speed?

$4=4v$, $v=1$ m/s.

**30-second question.** Two equal balls collide head-on and elastically, one was at rest. What happens?

<details><summary>Answer</summary>

They exchange their velocities.

</details>

</details>

📖 [Lesson 10: Crash and stick together](./00-learn.md#l10), [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) · 🎓 [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<!-- ===== ADVANCED CLUSTER (required on every chapter) ===== -->

<a id="8-variable-force"></a>
## 8. Variable force, and force from a potential

![8. Variable force, and force from a potential](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For a force that varies with position, work is the **area under the force–displacement graph**:
$$W = \int_{x_1}^{x_2} F(x)\thinspace dx$$

This is how spring PE comes out: $W = \int_0^x (-kx')\thinspace dx' = -\tfrac12 kx^2$ (work by the spring), so the
PE **stored** is $+\tfrac12 kx^2$.

For an **inverse-square** force $F = k/x^2$ (gravity, electrostatics) the same integral gives
$W = k\left(\dfrac1{x_1}-\dfrac1{x_2}\right)$. You will meet this again in Gravitation.

The inverse relation — **force is the negative gradient of potential energy**:
$$\boxed{F_x = -\frac{dU}{dx}}$$

Equilibrium is where $F=0$, i.e. $dU/dx = 0$: a **minimum** of $U$ is stable, a **maximum** is unstable.

> [!IMPORTANT]
> $F = -dU/dx$ is a two-way street: integrate a conservative force to get its PE, or differentiate a PE to
> recover the force. The sign of $d^2U/dx^2$ tells you stability — this is the gateway to oscillations
> (SHM sits in the bottom of a potential well, where $U \approx \tfrac12 k x^2$).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- The force changes along the way, or $U(x)$ is given.
- From $F$ to work: integrate. From $U$ to force: differentiate, with a **minus**.

**When does it fail?** The slope of $U$ gives the force, not the value of $U$. $U=0$ does not mean $F=0$.

**Do not mix it up with.** Valley of $U$: stable. Top of a hill: unstable. In both the force is zero.

**Small example.** $F=6x$ N. Work from $x=0$ to $2$ m?

$\displaystyle\int_0^26x\thinspace dx=3(4)=12$ J.

**30-second question.** $U=4x$ J. What is the force?

<details><summary>Answer</summary>

$F=-4$ N, the same everywhere, towards smaller $x$.

</details>

</details>

📖 [Lesson 3: When the force changes: the area](./00-learn.md#l3), [Lesson 8: The energy landscape](./00-learn.md#l8) · ✏️ [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) [M2](./02-solved-numericals.md#m2) [M15](./02-solved-numericals.md#m15) [A10](./02-solved-numericals.md#a10) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM7](./06-iit-jee.md#jm7) [JA10](./06-iit-jee.md#ja10)

---

<a id="9-energy-method"></a>
## 9. Energy method for springs and vertical circles

![9. Energy method for springs and vertical circles](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Spring–mass:** a block of mass $m$ pushed against a spring (compression $x$) and released leaves with
$\tfrac12 kx^2 = \tfrac12 mv^2 \Rightarrow v = x\sqrt{k/m}$. On a rough surface, subtract the friction work
$\mu mg d$.

**Vertical circle by energy:** for a ball on a string/track of radius $r$, combine energy conservation
with the radial equation:
- Minimum speed at the top: $v_{\text{top}} = \sqrt{gr}$ (string just taut).
- Energy conservation bottom → top: $\tfrac12 m v_{\text{bot}}^2 = \tfrac12 m v_{\text{top}}^2 + mg(2r) \Rightarrow v_{\text{bot}} = \sqrt{5gr}$.
- Minimum height to complete a loop from rest (smooth track): $h_{\min} = \tfrac{5r}{2}$.

**What happens for other speeds?** Let the bob on a string of length $\ell$ have speed $u$ at the lowest point:

| Speed at the bottom | What happens |
|---|---|
| $u^2 \le 2g\ell$ | swings to and fro; rises to $u^2/2g$ |
| $2g\ell < u^2 < 5g\ell$ | string goes **slack** at angle $\theta$ above the horizontal, then a projectile |
| $u^2 \ge 5g\ell$ | full circle (a light **rod** needs only $u^2 \ge 4g\ell$, because it can push) |

At the slack point $T=0$, so $v^2 = g\ell\sin\theta$. With energy conservation:
$$\boxed{\sin\theta = \frac{u^2-2g\ell}{3g\ell}}$$

**Two blocks joined by a spring** (smooth floor, relative speed $v_{rel}$ when the spring is at natural length). Only the energy
of *relative* motion goes into the spring:
$$\tfrac12\mu v_{rel}^2 = \tfrac12kx_{max}^2 \;\Rightarrow\; x_{max} = v_{rel}\sqrt{\frac{\mu}{k}}, \qquad \mu = \frac{m_1m_2}{m_1+m_2}$$

At that moment both blocks have the **same velocity**, not zero velocity.

**Spring on a rough floor:** in each half-swing the amplitude falls by $\dfrac{2\mu_k mg}{k}$, as long as the block crosses the
natural length. It stops for good where $kx \le \mu_s mg$.

> [!TIP]
> Whenever speed changes around a curve or on a spring, reach for **energy conservation first** (it gives
> the speed), then apply the force equation ($mv^2/r$ for circles, Hooke's law for springs) only where you
> actually need a force or tension. Two tools, in that order, crack almost every setup.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- A body moves on a vertical circle, or a spring and a height act together.
- Energy connects two points. The circle equation gives the force at **one** point.

**When does it fail?** $5g\ell$ is for a string or a track. A rod can push, so it needs only $4g\ell$.

**Do not mix it up with.** Maximum speed is where the **net force** is zero, not where the spring is first touched.

**Small example.** A bob on a string just completes the circle, $\ell=2$ m. Speed at the bottom?

$u=\sqrt{5(10)(2)}=10$ m/s.

**30-second question.** How does the tension at the bottom compare with the top in a full circle?

<details><summary>Answer</summary>

It is larger by $6mg$.

</details>

</details>

📖 [Lesson 9: The loop: energy and circle together](./00-learn.md#l9) · ✏️ [M6](./02-solved-numericals.md#m6) [M13](./02-solved-numericals.md#m13) [A3](./02-solved-numericals.md#a3) [A5](./02-solved-numericals.md#a5) [A14](./02-solved-numericals.md#a14) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1) [JA5](./06-iit-jee.md#ja5)

---

<a id="10-collisions-advanced"></a>
## 10. Collisions in two dimensions and the CM frame

![10. Collisions in two dimensions and the CM frame](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Oblique (2D) collisions:** conserve momentum **along each axis separately** ($x$ and $y$). For an elastic
collision between equal masses where one is initially at rest, the two move off at **90° to each other**.

**Centre-of-mass (CM) frame:** the total momentum is zero in the CM frame, which simplifies collisions —
in an elastic collision each speed stays the same in that frame and only the direction changes (head-on, it reverses). The CM moves at
$\vec v_{\text{cm}} = \dfrac{m_1\vec u_1 + m_2\vec u_2}{m_1+m_2}$ throughout (no external force).

> [!IMPORTANT]
> In 2D, **resolve momentum into components** and conserve each independently; energy (if elastic) gives
> one more scalar equation. The CM frame is the elegant route: there, total momentum is zero, the collision
> is symmetric, and you transform back by adding $\vec v_{\text{cm}}$. Recognising when to switch to the CM
> frame turns messy oblique collisions into clean ones.

**Largest deflection.** When a heavier ball $m_1$ hits a lighter ball $m_2$ at rest elastically, it can turn by at most
$\sin\theta_{max} = \dfrac{m_2}{m_1}$ (see solved problem [A11](./02-solved-numericals.md#a11--largest-deflection)).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Two bodies move and only forces **between** them act. Ride with the centre of mass.
- Clue words: "not head-on", "maximum compression", "greatest deflection".

**When does it fail?** The $90°$ rule is only for equal masses, elastic, one at rest.

**Do not mix it up with.** At maximum compression the blocks are **not** at rest. They have equal velocities.

**Small example.** $1$ kg at $6$ m/s meets a spring on $2$ kg at rest. Speed at maximum compression?

$6=3v$, $v=2$ m/s for both.

**30-second question.** Which part of the energy can be stored in the spring?

<details><summary>Answer</summary>

Only the part of the relative motion, $\tfrac12\mu v_{rel}^2$. The motion of the centre of mass stays.

</details>

</details>

📖 [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#l11), [Lesson 12: Two bodies, one spring: split the energy](./00-learn.md#l12) · ✏️ [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12) [A2](./02-solved-numericals.md#a2) [A11](./02-solved-numericals.md#a11) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA6](./06-iit-jee.md#ja6) [JA10](./06-iit-jee.md#ja10)

---

<a id="11-frames"></a>
## 11. Frames, pseudo force and internal work

![11. Frames, pseudo force and internal work](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Work and kinetic energy depend on the observer.** A box standing on an accelerating truck gains kinetic energy for someone on
the ground (static friction does positive work), but for someone on the truck it never moves, so friction does no work.

In an **accelerating frame** the work–energy theorem still holds if you add the work of the **pseudo force** $-m\vec a_0$.

**Internal forces** can never change the total momentum of a system, but they **can** change its kinetic energy. Examples: an
explosion, a spring between two blocks, friction between a block and a plank.

For a pair of surfaces rubbing on each other:
$$\text{Heat} = f_k \times (\text{distance slid relative to each other})$$

> [!WARNING]
> "Normal force does no work" is true only if the surface is at rest. If a wedge is free to move, the normal force does
> **negative** work on the block and an equal **positive** work on the wedge. Only the total is zero.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- The surface that pushes or rubs is moving itself.
- Clue words: "on a truck", "free wedge", "on a plank".

**When does it fail?** "Normal force does no work" is true only if the surface is at **rest**.

**Do not mix it up with.** Heat = friction × **relative** sliding distance, not × the way over the ground.

**Small example.** A box rides on a truck that speeds up, no slipping. Does friction do work, seen from the ground?

Yes, positive work: force forward, displacement forward. Heat: zero, because nothing slides.

**30-second question.** Can kinetic energy differ for two observers?

<details><summary>Answer</summary>

Yes. Speed depends on the observer, so $K$ does too.

</details>

</details>

📖 [Lesson 1: What is work?](./00-learn.md#l1), [Lesson 13: Which tool? Force, energy or momentum](./00-learn.md#l13) · ✏️ [M14](./02-solved-numericals.md#m14) [A4](./02-solved-numericals.md#a4) [A12](./02-solved-numericals.md#a12) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA3](./06-iit-jee.md#ja3) [JM9](./06-iit-jee.md#jm9)

---

<a id="12-go-deeper"></a>
## 12. 🔭 Go deeper: which problem trains which idea

Finished the theory? Do these in order. If the last column feels easy, you are ready for full JEE papers.

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Variable force and power | [B7](./02-solved-numericals.md#b7--area-under-fx) | [M1](./02-solved-numericals.md#m1--constant-power-against-drag), [M3](./02-solved-numericals.md#m3--constant-power-from-rest) | [P45](./03-practice.md#p45--matching-how-k-grows) |
| Potential energy curves | [B8](./02-solved-numericals.md#b8--force-from-ux) | [M2](./02-solved-numericals.md#m2--reading-a-potential-energy-curve) | [A10](./02-solved-numericals.md#a10--potential-well-with-escape), [P40](./03-practice.md#p40--potential-energy-in-a-plane) |
| Springs with friction | [B5](./02-solved-numericals.md#b5--spring-not-from-zero) | [M6](./02-solved-numericals.md#m6--spring-at-the-foot-of-an-incline) | [A1](./02-solved-numericals.md#a1--spring-on-a-rough-floor-total-path), [P31](./03-practice.md#p31--the-last-movement-is-different) |
| Two bodies and a spring | [P14](./03-practice.md#p14--block-meets-spring) | [M12](./02-solved-numericals.md#m12--spring-between-two-moving-blocks) | [A2](./02-solved-numericals.md#a2--two-blocks-spring-and-a-wall), [P42](./03-practice.md#p42--make-the-lower-block-jump) |
| Vertical circle | [B11](./02-solved-numericals.md#b11--pendulum-from-60) | [M13](./02-solved-numericals.md#m13--tension-ratio-in-a-vertical-circle) | [A3](./02-solved-numericals.md#a3--leaves-the-loop-lands-at-the-lowest-point), [A6](./02-solved-numericals.md#a6--slack-string-through-the-support), [P33](./03-practice.md#p33--released-from-2r) |
| Collisions | [B14](./02-solved-numericals.md#b14--light-hits-heavy) | [M9](./02-solved-numericals.md#m9--partly-elastic-collision), [M11](./02-solved-numericals.md#m11--oblique-impact-on-a-floor) | [A7](./02-solved-numericals.md#a7--best-middle-ball), [A11](./02-solved-numericals.md#a11--largest-deflection), [P43](./03-practice.md#p43--two-balls-dropped-together) |
| Movable wedge and plank | [B15](./02-solved-numericals.md#b15--heat-by-friction) | [M14](./02-solved-numericals.md#m14--work-depends-on-the-frame) | [A4](./02-solved-numericals.md#a4--block-on-a-movable-wedge), [A12](./02-solved-numericals.md#a12--block-sliding-on-a-free-plank), [P35](./03-practice.md#p35--climbing-a-free-wedge) |
| Is the force conservative? | [B1](./02-solved-numericals.md#b1--work-from-vectors) | [M15](./02-solved-numericals.md#m15--friction-that-grows-with-distance) | [A15](./02-solved-numericals.md#a15--is-the-force-conservative), [P44](./03-practice.md#p44--two-paths-agree-yet) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c13.webp)

> Work $W = \vec F\cdot\vec d$ (area under $F$–$x$ for variable force); the **work–energy theorem**
> $W_{\text{net}} = \Delta K$ links force·distance to speed without time. For conservative forces define a
> PE ($mgh$, $\tfrac12 kx^2$) with $F=-dU/dx$, and **mechanical energy $K+U$ is conserved** (friction
> appears as a loss). Power $P = Fv$. In collisions **momentum is always conserved**; kinetic energy is
> conserved only if elastic ($e=1$).

**Next:** [Solved Numericals →](./02-solved-numericals.md)
