# Moving Charges and Magnetism — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Protons, deuterons, alphas](#2-protons-deuterons-alphas)
3. [Why does the magnetic force do no work, but a motor lifts loads?](#3-why-does-the-magnetic-force)
4. [A wire and a circle from the same wire](#4-a-wire-and-a-circle-from-the)
5. [The field on the axis](#5-the-field-on-the-axis)
6. [Finite solenoid](#6-finite-solenoid)
7. [Forces between two moving charges](#7-forces-between-two-moving-ch)
8. [Magnetic fields in space](#8-magnetic-fields-in-space)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | Do |
|---|---|
| "moves in a circle" | $r=\frac{mv}{qB}$; compare with proportions |
| time asked | $T$, or share of the angle |
| "undeflected" | $v=\frac EB$, or $\vec v\parallel\vec B$ |
| bent wire, field at a point | cut into straight pieces and arcs |
| thick wire, solenoid, sheet | Ampère |
| bent wire, force, uniform field | straight line from end to end |
| loop in equilibrium | torques |

</details>

---

<a id="2-protons-deuterons-alphas"></a>
## 2. Protons, deuterons, alphas

![2. Protons, deuterons, alphas](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | $p$ | $d$ | $\alpha$ |
|---|---|---|---|
| $m$ | $1$ | $2$ | $4$ |
| $q$ | $1$ | $1$ | $2$ |
| $r$, same $v$ | $1$ | $2$ | $2$ |
| $r$, same $K$ | $1$ | $\sqrt2$ | $1$ |
| $r$, same voltage | $1$ | $\sqrt2$ | $\sqrt2$ |
| $T$ | $1$ | $2$ | $2$ |

Learn how to get the table, not the table.

</details>

---

<a id="3-why-does-the-magnetic-force"></a>
## 3. Why does the magnetic force do no work, but a motor lifts loads?

![3. Why does the magnetic force do no work, but a motor lifts loads?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

On each electron the magnetic force has two parts: one along the wire's motion (it lifts), one against the drift of the electrons (it brakes). Together they do zero work. The **battery** must push the electrons against the brake. So the battery pays, the field only passes the energy on.

</details>

---

<a id="4-a-wire-and-a-circle-from-the"></a>
## 4. A wire and a circle from the same wire

![4. A wire and a circle from the same wire](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Length $L$, current $I$: one turn gives $B=\dfrac{\mu_0I\pi}L$ and $m=\dfrac{IL^2}{4\pi}$. With $n$ turns the radius is $n$ times smaller:

- $B$ grows with $n^2$
- $m$ falls with $\frac1n$

</details>

---

<a id="5-the-field-on-the-axis"></a>
## 5. The field on the axis

![5. The field on the axis](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\frac{B(x)}{B(0)}=\left(1+\frac{x^2}{R^2}\right)^{-3/2}$$

| $x$ | $\frac R2$ | $R$ | $\sqrt3R$ | $3R$ |
|---|---|---|---|---|
| share | $0.72$ | $0.35$ | $\frac18$ | $0.032$ |

Two coils at the distance $R$ (Helmholtz) give a nearly uniform field between them.

</details>

---

<a id="6-finite-solenoid"></a>
## 6. Finite solenoid

![6. Finite solenoid](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$B=\frac{\mu_0nI}2(\cos\theta_1+\cos\theta_2)$$

$\theta_1,\theta_2$: angles between the axis and the lines to the edges. Very long: both $0°$: $\mu_0nI$. At one end: $\cos90°=0$: half.

</details>

---

<a id="7-forces-between-two-moving-ch"></a>
## 7. Forces between two moving charges

![7. Forces between two moving charges](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two equal charges fly side by side with $v$. Magnetic to electric force:
$$\frac{F_m}{F_e}=\mu_0\varepsilon_0v^2=\frac{v^2}{c^2}$$

For wires the electric forces cancel (the wire is neutral), and the tiny magnetic part is left, but from $10^{23}$ electrons.

</details>

---

<a id="8-magnetic-fields-in-space"></a>
## 8. Magnetic fields in space

![8. Magnetic fields in space](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Aurora:** particles from the Sun run in helices along the field of the Earth and hit the air near the poles.

**Magnetic mirror:** where field lines come together, the pitch shrinks to zero and the particle turns round. So charged particles are trapped in the Van Allen belts.

**Cosmic rays:** a proton with $10^{12}$ eV in the field of the galaxy ($10^{-10}$ T) has a radius of about $3\times10^{13}$ m, $200$ times the distance to the Sun. So we cannot see where it came from.

**Hall thrusters** of satellites hold their electrons with a magnetic field, while the ions fly out and push.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Electron: turn the direction round.
- [ ] $T$ does not depend on $v$.
- [ ] Energy: only $\vec E$ changes it.
- [ ] Wire pointing at the point: no field.
- [ ] $\theta$ in the torque: from the **normal**.
- [ ] Arc: share $\frac\theta{2\pi}$, $\theta$ in radians.
- [ ] End of a solenoid: half.
- [ ] Fields are vectors: add with directions.
- [ ] $n$ is turns **per metre**.

</details>

---

