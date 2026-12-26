# Moving Charges and Magnetism — Concepts

> **Class 12 · Physics · Chapter 4** — force on charges and wires, circle and helix, Biot–Savart, Ampère, coils, solenoid, torque and the galvanometer
> **Prerequisites:** electric field and potential difference (Chapters 1, 2), uniform circular motion, cross product, simple integrals
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (radius of the path, field of wires and loops, galvanometer). In Advanced: crossed fields, wires of odd shape, rotating charges, equilibrium of loops.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

---

<a id="6-force-on-a-wire"></a>
## 6. Force on a wire

![6. Force on a wire](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec F=I\thinspace \vec L\times\vec B,\qquad F=BIL\sin\theta}$$

$\vec L$ along the current. Bent wire in a **uniform** field: take $\vec L$ straight from the beginning to the end. Closed loop: total force $0$.

</details>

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
