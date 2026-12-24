# Gravitation — Concepts

> **Class 11 · Physics · Chapter 6** — Newton's law, field and potential, $g$ above and below the ground, escape speed, satellites, Kepler's laws
> **Prerequisites:** circular motion (Chapter 3), work and energy (Chapter 4), angular momentum (Chapter 5)
> **JEE weightage:** High: one or two questions in nearly every JEE Main paper, often mixed with energy and angular momentum in Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 🗺️ Concept map

![Gravitation concept map](./assets/cards/c0.webp)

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

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Newton's law | [B1](./02-solved-numericals.md#b1), [B2](./02-solved-numericals.md#b2), [P1](./03-practice.md#p1) | [M1](./02-solved-numericals.md#m1), [P21](./03-practice.md#p21) | [A7](./02-solved-numericals.md#a7) |
| Field, shell theorem | [B8](./02-solved-numericals.md#b8), [P11](./03-practice.md#p11), [P15](./03-practice.md#p15) | [M13](./02-solved-numericals.md#m13) | [A8](./02-solved-numericals.md#a8), [A12](./02-solved-numericals.md#a12), [P33](./03-practice.md#p33) |
| g above and below | [B3](./02-solved-numericals.md#b3), [B4](./02-solved-numericals.md#b4), [B5](./02-solved-numericals.md#b5), [B6](./02-solved-numericals.md#b6), [P2](./03-practice.md#p2), [P3](./03-practice.md#p3) | [M2](./02-solved-numericals.md#m2), [P16](./03-practice.md#p16) | [P40](./03-practice.md#p40) |
| Spin of the Earth | [P12](./03-practice.md#p12) | [M6](./02-solved-numericals.md#m6), [M7](./02-solved-numericals.md#m7), [P25](./03-practice.md#p25) | [P44](./03-practice.md#p44) |
| Potential, energy | [B9](./02-solved-numericals.md#b9), [P6](./03-practice.md#p6) | [M3](./02-solved-numericals.md#m3), [M5](./02-solved-numericals.md#m5), [P17](./03-practice.md#p17), [P20](./03-practice.md#p20) | [A9](./02-solved-numericals.md#a9), [P29](./03-practice.md#p29), [P32](./03-practice.md#p32) |
| Escape speed | [B10](./02-solved-numericals.md#b10), [B11](./02-solved-numericals.md#b11), [P7](./03-practice.md#p7) | [M4](./02-solved-numericals.md#m4), [M12](./02-solved-numericals.md#m12), [P18](./03-practice.md#p18), [P19](./03-practice.md#p19) | [A10](./02-solved-numericals.md#a10), [P30](./03-practice.md#p30) |
| Circular orbits | [B12](./02-solved-numericals.md#b12), [P8](./03-practice.md#p8) | [M8](./02-solved-numericals.md#m8), [M11](./02-solved-numericals.md#m11), [M14](./02-solved-numericals.md#m14), [P22](./03-practice.md#p22), [P23](./03-practice.md#p23) | [A6](./02-solved-numericals.md#a6), [A14](./02-solved-numericals.md#a14) |
| Energy of satellites | [B14](./02-solved-numericals.md#b14), [P9](./03-practice.md#p9) | [M9](./02-solved-numericals.md#m9), [M10](./02-solved-numericals.md#m10), [P26](./03-practice.md#p26) | [A5](./02-solved-numericals.md#a5), [P41](./03-practice.md#p41) |
| Kepler's laws | [B13](./02-solved-numericals.md#b13), [B15](./02-solved-numericals.md#b15), [P10](./03-practice.md#p10), [P13](./03-practice.md#p13) | [P27](./03-practice.md#p27), [P28](./03-practice.md#p28) | [A15](./02-solved-numericals.md#a15), [P42](./03-practice.md#p42) |
| Ellipses | [B15](./02-solved-numericals.md#b15) | [P27](./03-practice.md#p27) | [A1](./02-solved-numericals.md#a1), [A4](./02-solved-numericals.md#a4), [A11](./02-solved-numericals.md#a11), [P37](./03-practice.md#p37), [P38](./03-practice.md#p38) |
| Double stars | [P13](./03-practice.md#p13) | [M1](./02-solved-numericals.md#m1) | [A2](./02-solved-numericals.md#a2), [A13](./02-solved-numericals.md#a13), [P31](./03-practice.md#p31), [P43](./03-practice.md#p43) |
| Tunnels | [B6](./02-solved-numericals.md#b6) | [M15](./02-solved-numericals.md#m15) | [A3](./02-solved-numericals.md#a3), [P34](./03-practice.md#p34) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $F=\frac{Gm_1m_2}{r^2}$, outside a sphere as if all mass were at the centre, inside only the mass below you. $GM=gR^2$. Potential energy $-\frac{GMm}r$. Escape: total energy zero, $v_e=\sqrt{2gR}$. Circular orbit: $v=\sqrt{GM/r}$, $E=-K=-\frac{GMm}{2r}$. Every orbit: energy and angular momentum are constant, $T^2\propto a^3$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
