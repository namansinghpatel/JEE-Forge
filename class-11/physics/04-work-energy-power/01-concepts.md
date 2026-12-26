# Work, Energy & Power — Concepts

> **Class 11 · Physics · Chapter 4** — Work, Energy & Power (work–energy theorem, potential energy, conservation of energy, collisions)
> **Prerequisites:** [Kinematics](../02-kinematics/01-concepts.md), [Laws of Motion](../03-laws-of-motion/01-concepts.md), vectors (dot product), basic integration (for variable force)
> **JEE weightage:** Very High — the work–energy theorem and energy conservation shortcut huge numbers of problems; collisions and the spring/vertical-circle setups are Advanced staples.

<!-- RENDERING: inside math use \cdot (not ·), \perp spelled as plain words, \to for arrows, vectors with \vec{}. Diagrams are SVGs. -->

---

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

---

<a id="5-conservation"></a>
## 5. Conservation of mechanical energy

![5. Conservation of mechanical energy](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

When **only conservative forces** do work, total mechanical energy $E = K + U$ is constant:
$$\boxed{K_1 + U_1 = K_2 + U_2}$$

If non-conservative forces (friction) also act, they account for the change:
$$\Delta(K + U) = W_{\text{non-conservative}} \ (= -\,\text{energy lost to friction})$$

> [!TIP]
> Energy conservation turns many two-step force problems into a one-line equation: **"initial KE + initial
> PE = final KE + final PE."** A ball falling, a block on a spring, a pendulum swing, a loop-the-loop —
> all collapse to this, provided you include every form of energy and any friction loss.

</details>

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
$$v_1 = \frac{(m_1-em_2)u_1+(1+e)m_2u_2}{m_1+m_2}, \qquad \text{KE lost} = \tfrac12\,\frac{m_1m_2}{m_1+m_2}\,(1-e^2)\,(u_1-u_2)^2$$

For equal masses with one at rest: $v_1 = \dfrac{(1-e)u}{2}$ and $v_2 = \dfrac{(1+e)u}{2}$.

> [!IMPORTANT]
> Equal masses in an elastic collision **exchange velocities** (why Newton's cradle works). A light body
> hitting a very heavy one bounces back with nearly its own speed; a heavy body hitting a light one
> barely slows. Always start a collision problem with **momentum conservation**, then add the energy
> condition ($e$ or KE) as the second equation.

</details>

---

<!-- ===== ADVANCED CLUSTER (required on every chapter) ===== -->

<a id="8-variable-force"></a>
## 8. Variable force, and force from a potential

![8. Variable force, and force from a potential](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For a force that varies with position, work is the **area under the force–displacement graph**:
$$W = \int_{x_1}^{x_2} F(x)\,dx$$

This is how spring PE comes out: $W = \int_0^x (-kx')\,dx' = -\tfrac12 kx^2$ (work by the spring), so the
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
