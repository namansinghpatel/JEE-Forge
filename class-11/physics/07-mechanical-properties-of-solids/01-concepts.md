# Mechanical Properties of Solids — Concepts

> **Class 11 · Physics · Chapter 7** — stress, strain, the elastic constants, stress–strain curve, energy, heat stress, wires together
> **Prerequisites:** forces and torque (Chapters 3 and 5), energy of a spring (Chapter 4)
> **JEE weightage:** Medium: about one question in JEE Main, mostly on $\Delta L=\frac{FL}{AY}$, energy or thermal stress.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Stress](#1-stress)
2. [Strain](#2-strain)
3. [Hooke's law and Young's modulus](#3-hooke-s-law-and-young-s-modu)
4. [A wire is a stiff spring](#4-a-wire-is-a-stiff-spring)
5. [Stress–strain curve](#5-stress-strain-curve)
6. [Pressure from all sides](#6-pressure-from-all-sides)
7. [Shear](#7-shear)
8. [Poisson's ratio](#8-poisson-s-ratio)
9. [Energy in a stretched wire](#9-energy-in-a-stretched-wire)
10. [Breaking](#10-breaking)

**Advanced (JEE Main & Advanced depth):**

11. [When the tension is not the same everywhere](#11-when-the-tension-is-not-the)
12. [Heat stress](#12-heat-stress)
13. [Wires that share a load](#13-wires-that-share-a-load)
14. [Sudden loads and sagging wires](#14-sudden-loads-and-sagging-wir)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Mechanical Properties of Solids concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "stress", "breaking force", "cross-section" | force ÷ area; breaking stress belongs to the material | [1](#1-stress) |
| "how much longer", wire and load | $\Delta L=\frac{FL}{AY}$ | [3](#3-hooke-s-law-and-young-s-modu) |
| two wires, one after the other | same force, add the extensions | [4](#4-a-wire-is-a-stiff-spring) |
| two wires side by side | same extension, add the forces | [4](#4-a-wire-is-a-stiff-spring) |
| a curve stress–strain | slope = $Y$, highest point = strength | [5](#5-stress-strain-curve) |
| "extra pressure", "volume shrinks" | bulk modulus | [6](#6-pressure-from-all-sides) |
| force **along** a face, "punched" | shear | [7](#7-shear) |
| "thinner", "diameter changes" | Poisson's ratio | [8](#8-poisson-s-ratio) |
| "work", "stored energy" | $\frac12F\Delta L$ | [9](#9-energy-in-a-stretched-wire) |
| own weight, rotating rod, pulled at one end | tension changes: add small pieces | [11](#11-when-the-tension-is-not-the) |
| "heated", "rigid walls" | heat stress | [12](#12-heat-stress) |
| a bar on several wires | forces **and** geometry | [13](#13-wires-that-share-a-load) |
| "suddenly", "falls on", "sags" | energy, or second-order extension | [14](#14-sudden-loads-and-sagging-wir) |

</details>

---

<a id="1-stress"></a>
## 1. Stress

![1. Stress](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A body is pulled, pressed or sheared. Inside, forces arise that resist.

$$\boxed{\text{stress}=\frac{\text{force}}{\text{area}}=\frac FA}$$

Unit: N/m² = Pa.

| Kind | Force | Changes |
|---|---|---|
| tensile or compressive | at right angles to the area | the length |
| shear | **along** the area | the shape |
| from all sides (pressure) | at right angles everywhere | the volume |

> [!NOTE]
> Stress is not a vector. It depends on the force **and** on the direction of the cut. (Books call this a tensor.)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- A force acts on a cross-section. First ask: at right angles, or along the area?

**When does it fail?** Stress is not the same as pressure: a wire can be **pulled**.

**Do not mix it up with.** Double thickness of a wire means four times the area.

**Small example.** $200$ N on $4\ \mathrm{mm^2}$. Stress?

$\dfrac{200}{4\times10^{-6}}=5\times10^7$ Pa.

**30-second question.** How many $\mathrm{m^2}$ are $1\ \mathrm{mm^2}$?

<details><summary>Answer</summary>

$10^{-6}$.

</details>

</details>

📖 [Lesson 1: Inside a solid: millions of springs](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B11](./02-solved-numericals.md#b11)

---

<a id="2-strain"></a>
## 2. Strain

![2. Strain](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

How much the body changes, compared with its size. No unit.

| Strain | Formula |
|---|---|
| in length | $\dfrac{\Delta L}L$ |
| in volume | $\dfrac{\Delta V}V$ |
| shear | $\theta\approx\dfrac xh$ |

The shear angle $\theta$ is the angle by which the **upright** edge tilts.

> [!WARNING]
> $\theta$ is measured from the old upright edge, not from the ground.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- You compare the change with the original size.

**When does it fail?** Strain is not a length. It has no unit.

**Do not mix it up with.** $0.1\%$ means a strain of $10^{-3}$.

**Small example.** $5$ m become $5.01$ m. Strain?

$\dfrac{0.01}5=2\times10^{-3}$.

**30-second question.** Two wires get the same strain, $1$ m and $3$ m long. Which one gets longer by more?

<details><summary>Answer</summary>

The $3$ m one, three times as much.

</details>

</details>

📖 [Lesson 2: Strain, and Young's modulus](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4)

---

<a id="3-hooke-s-law-and-young-s-modu"></a>
## 3. Hooke's law and Young's modulus

![3. Hooke's law and Young's modulus](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For small strains: stress $\propto$ strain. The factor is the **modulus of elasticity**.

$$\boxed{Y=\frac{F/A}{\Delta L/L}\qquad\Delta L=\frac{FL}{AY}}$$

| Material | $Y$ in Pa |
|---|---|
| steel | $2\times10^{11}$ |
| copper | about $1.2\times10^{11}$ |
| aluminium | $0.7\times10^{11}$ |
| rubber | about $10^6$ to $10^7$ |

$Y$ belongs to the **material**. It does not depend on length or thickness.

> [!TIP]
> Same volume of material: $\Delta L\propto L^2$, because $A=\dfrac VL$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Load, length, thickness and material of a wire appear together.
- Comparison of two wires: use only the factors, $\Delta L\propto\dfrac{FL}{r^2Y}$.

**When does it fail?** Only in the straight part of the curve.

**Do not mix it up with.** $Y$ belongs to the material. A thicker wire has the same $Y$.

**Small example.** Same wire, double the load and half the length. $\Delta L$?

$2\cdot\tfrac12=1$: the same.

**30-second question.** A large $Y$: is the material stiff or soft?

<details><summary>Answer</summary>

Stiff. It needs much stress for a small strain.

</details>

</details>

📖 [Lesson 2: Strain, and Young's modulus](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [M13](./02-solved-numericals.md#m13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4)

---

<a id="4-a-wire-is-a-stiff-spring"></a>
## 4. A wire is a stiff spring

![4. A wire is a stiff spring](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{k=\frac{YA}L}$$

- half the length: $k$ is doubled
- in a row: same **force**, extensions add
- side by side: same **extension**, forces add

Everything you know about springs now works for wires.

> [!TIP]
> $1$ mm² $=10^{-6}$ m². For steel with $1$ m and $1$ mm²: $k=2\times10^5$ N/m.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Several wires are joined, or a wire acts like a spring.

**When does it fail?** In a row the force is **not** shared. Each wire carries all of it.

**Do not mix it up with.** In a row: same force. Side by side: same extension.

**Small example.** $k=10^5$ N/m. The wire is cut into four equal parts. $k$ of one part?

$4\times10^5$ N/m.

**30-second question.** Two equal wires side by side. How large is $k$ together?

<details><summary>Answer</summary>

Twice as large.

</details>

</details>

📖 [Lesson 3: A wire is a stiff spring](./00-learn.md#l3) · ✏️ [B12](./02-solved-numericals.md#b12) [B15](./02-solved-numericals.md#b15) [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM7](./06-iit-jee.md#jm7) [JA2](./06-iit-jee.md#ja2)

---

<a id="5-stress-strain-curve"></a>
## 5. Stress–strain curve

![5. Stress–strain curve](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **O to A:** straight, Hooke's law. A = proportional limit.
- **up to B:** still elastic, the body goes back. B = elastic limit (yield point).
- **after B:** a permanent change remains.
- **D:** greatest stress (ultimate strength).
- **E:** it breaks.

**Ductile** (copper, mild steel): D and E far apart, can be drawn. **Brittle** (glass, cast iron): breaks soon after the straight part.

> [!WARNING]
> Hooke's law holds up to A, not up to B. Many notes mix up these two points.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A graph or the words "elastic limit", "ductile", "brittle" appear.

**When does it fail?** Hooke's law ends at the proportional limit, a little before the elastic limit.

**Do not mix it up with.** **Stiff** = steep slope. **Strong** = high top. **Ductile** = long curved part.

**Small example.** Glass breaks right after the straight part. Ductile or brittle?

Brittle.

**30-second question.** A wire was pulled beyond the elastic limit and released. What is different now?

<details><summary>Answer</summary>

It stays a little longer.

</details>

</details>

📖 [Lesson 4: Pull until it breaks](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [B14](./02-solved-numericals.md#b14) [M14](./02-solved-numericals.md#m14) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA8](./06-iit-jee.md#ja8)

---

<a id="6-pressure-from-all-sides"></a>
## 6. Pressure from all sides

![6. Pressure from all sides](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{K=-\frac{p}{\Delta V/V}}$$

$p$ is the **extra** pressure. The minus makes $K$ positive.

- compressibility $\beta=\dfrac1K$
- density: $\dfrac{\Delta\rho}\rho\approx\dfrac pK$

| | $K$ in Pa |
|---|---|
| steel | $1.6\times10^{11}$ |
| water | $2.2\times10^9$ |
| air at $1$ atm | $10^5$ |

> [!NOTE]
> Rubber is easy to stretch but hard to compress: its $K$ is about as large as that of water.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Pressure acts from **all** sides: deep water, a gas, a sphere in a liquid.

**When does it fail?** For a pulled wire use $Y$, not $K$.

**Do not mix it up with.** $p$ is the **extra** pressure, not the total one.

**Small example.** $K=10^9$ Pa, extra pressure $10^6$ Pa. Change of volume?

$\dfrac{10^6}{10^9}=0.1\%$ smaller.

**30-second question.** Large compressibility: is the body easy or hard to press together?

<details><summary>Answer</summary>

Easy. $\beta=\dfrac1K$.

</details>

</details>

📖 [Lesson 5: Pressed from all sides](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [B13](./02-solved-numericals.md#b13) [M9](./02-solved-numericals.md#m9) [A11](./02-solved-numericals.md#a11) [A15](./02-solved-numericals.md#a15) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JA3](./06-iit-jee.md#ja3)

---

<a id="7-shear"></a>
## 7. Shear

![7. Shear](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{G=\frac{F/A}\theta}$$

$A$ is the area **along** which the force acts.

- for metals $G\approx0.4\thinspace Y$
- liquids and gases at rest: $G=0$. They have no shape of their own.

**Punching a hole:** the sheared area is the side $\pi d\cdot t$, not the circle.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- The force acts **along** a surface: glue, scissors, a punch.

**When does it fail?** Liquids at rest have no shear modulus.

**Do not mix it up with.** Punched hole: the area is the **side** of the small cylinder.

**Small example.** A square hole with side $a$ in a sheet of thickness $t$. Sheared area?

Four sides: $4at$.

**30-second question.** Shear angle $10^{-3}$, height $20$ cm. Shift of the top?

<details><summary>Answer</summary>

$0.2$ mm.

</details>

</details>

📖 [Lesson 6: Pushed sideways: shear](./00-learn.md#l6) · ✏️ [B7](./02-solved-numericals.md#b7) [M15](./02-solved-numericals.md#m15) · 🎓 [JM9](./06-iit-jee.md#jm9)

---

<a id="8-poisson-s-ratio"></a>
## 8. Poisson's ratio

![8. Poisson's ratio](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A stretched wire gets thinner:
$$\boxed{\nu=-\frac{\Delta d/d}{\Delta L/L}}$$

- metals about $0.3$, rubber nearly $0.5$, cork nearly $0$
- change of volume: $\dfrac{\Delta V}V=(1-2\nu)\thinspace\varepsilon$

**All constants are linked** (same properties in all directions):
$$\boxed{Y=2G(1+\nu)=3K(1-2\nu)}$$

$$\frac9Y=\frac3G+\frac1K$$

> [!TIP]
> In theory $-1\le\nu\le0.5$. $\nu=0.5$: the volume does not change.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Length **and** diameter change, or two moduli are given and a third is wanted.

**When does it fail?** The links between $Y$, $G$, $K$ need a material that is equal in all directions.

**Do not mix it up with.** $2G(1+\nu)$ and $3K(1-2\nu)$: do not exchange the brackets.

**Small example.** $\nu=0.5$. Change of volume?

$(1-2\nu)\varepsilon=0$.

**30-second question.** Length $+1\%$, $\nu=0.3$. Diameter?

<details><summary>Answer</summary>

$-0.3\%$.

</details>

</details>

📖 [Lesson 7: Longer means thinner](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [M10](./02-solved-numericals.md#m10) [M11](./02-solved-numericals.md#m11) · 🎓 [JM8](./06-iit-jee.md#jm8)

---

<a id="9-energy-in-a-stretched-wire"></a>
## 9. Energy in a stretched wire

![9. Energy in a stretched wire](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{U=\frac12F\thinspace\Delta L=\frac{F^2L}{2AY}}$$

Per volume:
$$\boxed{u=\frac12\cdot\text{stress}\cdot\text{strain}=\frac{\text{stress}^2}{2Y}}$$

It is the area under the stress–strain curve.

> [!WARNING]
> A load that sinks slowly by $\Delta L$ loses $F\Delta L$. Only **half** is stored. The other half goes into the hand that lets it down, or into heat.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Clue words: "work done", "stored energy", "energy per volume".

**When does it fail?** $F\Delta L$ is wrong: the force grows from zero.

**Do not mix it up with.** Work for the second millimetre is not the work for the first one.

**Small example.** $200$ N stretch a wire by $2$ mm. Energy?

$\tfrac12(200)(0.002)=0.2$ J.

**30-second question.** The load is doubled. How does the energy change?

<details><summary>Answer</summary>

Four times as much.

</details>

</details>

📖 [Lesson 8: Energy in a stretched wire](./00-learn.md#l8) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M12](./02-solved-numericals.md#m12) [A12](./02-solved-numericals.md#a12) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JA10](./06-iit-jee.md#ja10)

---

<a id="10-breaking"></a>
## 10. Breaking

![10. Breaking](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Breaking **stress** belongs to the material. Breaking **force** $=\sigma A$.

- does not depend on the length
- twice the radius: four times the force
- own weight only: longest rope $L=\dfrac\sigma{\rho g}$, for every thickness

Engineers stay far below: safety factor $=\dfrac{\text{breaking stress}}{\text{allowed stress}}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- "Which load breaks it", "how long can it be".

**When does it fail?** The length does not matter, unless the wire's own weight does.

**Do not mix it up with.** Breaking **stress**: material. Breaking **force**: also the thickness.

**Small example.** A wire breaks at $100$ N. One with double radius?

$4(100)=400$ N.

**30-second question.** Why does a thicker rope not allow a greater length?

<details><summary>Answer</summary>

Its weight grows with the area, just like its strength.

</details>

</details>

📖 [Lesson 4: Pull until it breaks](./00-learn.md#l4), [Lesson 9: The rope carries itself](./00-learn.md#l9) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M2](./02-solved-numericals.md#m2) [M6](./02-solved-numericals.md#m6) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA8](./06-iit-jee.md#ja8) [JA9](./06-iit-jee.md#ja9)

---

<a id="11-when-the-tension-is-not-the"></a>
## 11. When the tension is not the same everywhere

![11. When the tension is not the same everywhere](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Cut at the point $x$, find $T(x)$, then add: $\Delta L=\displaystyle\int\frac{T(x)}{A(x)Y}dx$.

| Rod | $\Delta L$ |
|---|---|
| hangs, own weight | $\dfrac{\rho gL^2}{2Y}$ |
| pulled at one end on a smooth table | $\dfrac{FL}{2AY}$ |
| rotates about one end | $\dfrac{\rho\omega^2L^3}{3Y}$ |
| tapered, radii $r_1$, $r_2$ | $\dfrac{FL}{\pi r_1r_2Y}$ |
| thin ring, rim speed $v$ | stress $\rho v^2$ |

> [!TIP]
> If $T$ changes evenly, use its mean value.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Each point of the body carries a different tension.
- Cut at $x$: which part must this cut hold or move?

**When does it fail?** $\dfrac{FL}{AY}$ with the greatest tension is too large.

**Do not mix it up with.** Pulled at one end: half the extension of a rod pulled at **both** ends.

**Small example.** A rod on a smooth table is pulled with $F$ at one end. Tension in the middle?

It moves half of the rod: $\dfrac F2$.

**30-second question.** A rope hangs by its own weight. Where is the tension zero?

<details><summary>Answer</summary>

At the lower end.

</details>

</details>

📖 [Lesson 9: The rope carries itself](./00-learn.md#l9), [Lesson 10: Moving bodies pull themselves apart](./00-learn.md#l10) · ✏️ [M1](./02-solved-numericals.md#m1) [A2](./02-solved-numericals.md#a2) [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) · 🎓 [JA9](./06-iit-jee.md#ja9)

---

<a id="12-heat-stress"></a>
## 12. Heat stress

![12. Heat stress](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A rod that cannot become longer:
$$\boxed{\sigma=Y\alpha\thinspace\Delta T}$$

It does not depend on the length.

**Two rods end to end between walls:** the total length stays the same, both have the same force.
$$(\alpha_1L_1+\alpha_2L_2)\Delta T=F\left(\frac{L_1}{A_1Y_1}+\frac{L_2}{A_2Y_2}\right)$$

**Side by side, joined:** same final length. The one that wants to grow more is **pressed**.

> [!WARNING]
> End to end: sum of the $\alpha$. Side by side: difference.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A body is heated or cooled but cannot change its length freely.

**When does it fail?** A free body gets longer without any stress.

**Do not mix it up with.** End to end: **sum** of the $\alpha$. Joined side by side: **difference**.

**Small example.** Steel, $\Delta T=10$ K, rigid walls. Stress?

$2\times10^{11}(1.2\times10^{-5})(10)=2.4\times10^7$ Pa.

**30-second question.** The rod is twice as long. Stress?

<details><summary>Answer</summary>

The same.

</details>

</details>

📖 [Lesson 11: Heated, but not allowed to grow](./00-learn.md#l11) · ✏️ [M7](./02-solved-numericals.md#m7) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JA5](./06-iit-jee.md#ja5) [JA7](./06-iit-jee.md#ja7) [JA10](./06-iit-jee.md#ja10)

---

<a id="13-wires-that-share-a-load"></a>
## 13. Wires that share a load

![13. Wires that share a load](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Three steps:

1. **Forces:** sum of the forces, torques.
2. **Geometry:** which extensions go together? (bar horizontal: equal, hinged beam: proportional to the distance)
3. **Hooke:** $F=k\thinspace\Delta L$ for every wire.

**Example:** hinge, wires at $a$ and $2a$, load $W$ at $3a$. Extensions $1:2$, so forces $1:2$. Torque: $F_1+2\cdot2F_1=3W$.

> [!TIP]
> Forces alone are not enough. The missing equation comes from the geometry.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- More wires than equations: the forces alone do not decide.

**When does it fail?** Equal wires do not always carry equal loads.

**Do not mix it up with.** **Geometry** links the extensions, **Hooke** turns them into forces.

**Small example.** A level bar on two wires with $k$ and $3k$. How do they share $400$ N?

Same extension: $1:3$, so $100$ N and $300$ N.

**30-second question.** Which wire carries more, the stiff one or the soft one?

<details><summary>Answer</summary>

The stiff one.

</details>

</details>

📖 [Lesson 12: Sharing a load, and the sagging wire](./00-learn.md#l12) · ✏️ [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [A13](./02-solved-numericals.md#a13) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM10](./06-iit-jee.md#jm10) [JA6](./06-iit-jee.md#ja6)

---

<a id="14-sudden-loads-and-sagging-wir"></a>
## 14. Sudden loads and sagging wires

![14. Sudden loads and sagging wires](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Sudden:** energy, not balance.
$$mg(h+x)=\frac12kx^2$$

- $h=0$: twice the slow extension
- a small fall can already mean several times the load

**Sag** of a wire (half length $\ell$, not loose at the start):

$$\text{strain}\approx\frac{x^2}{2\ell^2},\qquad W=YA\frac{x^3}{\ell^3}$$

> [!WARNING]
> Here the sag is not proportional to the load: $x\propto W^{1/3}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- A load falls or is put on at once, or a level wire carries a load in its middle.

**When does it fail?** At the lowest point the forces are **not** in balance, so $mg=kx$ is wrong.

**Do not mix it up with.** Slow load: $x$. Sudden load: $2x$.

**Small example.** A load stretches a wire slowly by $0.5$ mm. And suddenly?

$1$ mm.

**30-second question.** Sagging wire, eight times the load. Sag?

<details><summary>Answer</summary>

Only twice as large, $x\propto W^{1/3}$.

</details>

</details>

📖 [Lesson 8: Energy in a stretched wire](./00-learn.md#l8), [Lesson 12: Sharing a load, and the sagging wire](./00-learn.md#l12) · ✏️ [A1](./02-solved-numericals.md#a1) [A5](./02-solved-numericals.md#a5) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8) [JA10](./06-iit-jee.md#ja10)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Stress, strain | [B1](./02-solved-numericals.md#b1--stress), [B2](./02-solved-numericals.md#b2--strain), [P1](./03-practice.md#p1--stress), [P2](./03-practice.md#p2--strain) | [M6](./02-solved-numericals.md#m6--rope-of-a-lift) | [A6](./02-solved-numericals.md#a6--statements-about-elasticity) |
| Young's modulus | [B3](./02-solved-numericals.md#b3--how-much-longer), [B4](./02-solved-numericals.md#b4--from-the-graph), [B5](./02-solved-numericals.md#b5--longer-and-thicker), [P3](./03-practice.md#p3--copper-wire), [P4](./03-practice.md#p4--twice-the-radius) | [M13](./02-solved-numericals.md#m13--same-steel-new-wire), [M14](./02-solved-numericals.md#m14--reading-a-graph), [P17](./03-practice.md#p17--equal-extension) | [A2](./02-solved-numericals.md#a2--tapered-rod), [P35](./03-practice.md#p35--what-is-true) |
| Wire as a spring | [B12](./02-solved-numericals.md#b12--half-a-wire), [B15](./02-solved-numericals.md#b15--a-wire-is-a-spring), [P6](./03-practice.md#p6--a-third) | [M3](./02-solved-numericals.md#m3--two-wires-in-a-row), [M4](./02-solved-numericals.md#m4--two-wires-side-by-side), [P18](./03-practice.md#p18--side-by-side), [P19](./03-practice.md#p19--end-to-end), [P20](./03-practice.md#p20--natural-length) | [A5](./02-solved-numericals.md#a5--falling-only-a-little), [P37](./03-practice.md#p37--suddenly) |
| Bulk modulus | [B6](./02-solved-numericals.md#b6--pressing-water), [B13](./02-solved-numericals.md#b13--compressibility), [P5](./03-practice.md#p5--pressed-steel) | [M9](./02-solved-numericals.md#m9--at-the-bottom-of-the-ocean), [P27](./03-practice.md#p27--diving-ball), [P28](./03-practice.md#p28--denser) | [A11](./02-solved-numericals.md#a11--bulk-modulus-of-a-gas), [A15](./02-solved-numericals.md#a15--sphere-in-a-press), [P41](./03-practice.md#p41--air-pump) |
| Shear | [B7](./02-solved-numericals.md#b7--shear), [P9](./03-practice.md#p9--rubber-block) | [M15](./02-solved-numericals.md#m15--punching-a-hole), [P29](./03-practice.md#p29--shearing-a-bolt) | [P36](./03-practice.md#p36--matching-which-modulus) |
| Poisson, four constants | [B8](./02-solved-numericals.md#b8--thinner-while-longer), [P11](./03-practice.md#p11--diameter) | [M10](./02-solved-numericals.md#m10--volume-of-a-stretched-wire), [M11](./02-solved-numericals.md#m11--from-two-constants-to-four), [P22](./03-practice.md#p22--third-constant), [P24](./03-practice.md#p24--per-cent-of-volume) | [A6](./02-solved-numericals.md#a6--statements-about-elasticity) |
| Energy | [B9](./02-solved-numericals.md#b9--energy-in-a-wire), [B10](./02-solved-numericals.md#b10--energy-per-volume), [P7](./03-practice.md#p7--energy) | [M12](./02-solved-numericals.md#m12--the-next-millimetre), [P25](./03-practice.md#p25--energy-ratio), [P26](./03-practice.md#p26--same-stress), [P30](./03-practice.md#p30--catapult) | [A5](./02-solved-numericals.md#a5--falling-only-a-little), [A12](./02-solved-numericals.md#a12--energy-of-a-hanging-rope) |
| Breaking | [B11](./02-solved-numericals.md#b11--breaking-force), [P10](./03-practice.md#p10--thicker-rope), [P15](./03-practice.md#p15--safe-load) | [M2](./02-solved-numericals.md#m2--longest-rope) | [A14](./02-solved-numericals.md#a14--how-fast-may-a-ring-turn), [P44](./03-practice.md#p44--highest-mountain), [P45](./03-practice.md#p45--mountains-on-mars) |
| Own weight, rotation | [P16](./03-practice.md#p16--own-weight) | [M1](./02-solved-numericals.md#m1--stretched-by-its-own-weight), [M8](./02-solved-numericals.md#m8--whirled-in-a-circle) | [A3](./02-solved-numericals.md#a3--rotating-rod), [A4](./02-solved-numericals.md#a4--pulled-over-a-smooth-table), [P32](./03-practice.md#p32--fastest-rod), [P33](./03-practice.md#p33--pulled-on-both-sides), [P34](./03-practice.md#p34--hanging-cone) |
| Heat stress | [P21](./03-practice.md#p21--cooling) | [M7](./02-solved-numericals.md#m7--heated-between-walls) | [A8](./02-solved-numericals.md#a8--two-rods-between-walls), [A9](./02-solved-numericals.md#a9--core-and-tube), [P38](./03-practice.md#p38--bimetal-strip), [P42](./03-practice.md#p42--heat-and-pressure) |
| Shared loads | [P18](./03-practice.md#p18--side-by-side) | [M4](./02-solved-numericals.md#m4--two-wires-side-by-side), [M5](./02-solved-numericals.md#m5--where-to-hang-the-load) | [A13](./02-solved-numericals.md#a13--beam-on-two-wires), [P40](./03-practice.md#p40--horizontal-bar) |
| Sag and swing | [B3](./02-solved-numericals.md#b3--how-much-longer) | [M8](./02-solved-numericals.md#m8--whirled-in-a-circle) | [A1](./02-solved-numericals.md#a1--a-sagging-wire), [A10](./02-solved-numericals.md#a10--pendulum-on-a-wire), [P31](./03-practice.md#p31--sag) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> Stress is force over area, strain is relative change. Hooke: stress = modulus times strain, so $\Delta L=\frac{FL}{AY}$ and a wire is a spring with $k=\frac{YA}L$. Energy per volume is half of stress times strain. In a row: same force. Side by side: same extension. Heated and held: $\sigma=Y\alpha\Delta T$. The breaking stress belongs to the material, the breaking force to the wire.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
