# Electrostatic Potential and Capacitance — Concepts

> **Class 12 · Physics · Chapter 2** — potential, energy of charges, equipotential surfaces, conductors, capacitors and dielectrics
> **Prerequisites:** Chapter 1 (field, dipole, Gauss), work and energy (Class 11, Ch 4), simple derivatives and integrals
> **JEE weightage:** Very high: one or two questions in every JEE Main paper, mostly capacitors. In Advanced: shells, slabs, energy balance and networks.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Potential](#1-potential)
2. [Potential of charges](#2-potential-of-charges)
3. [Potential and field](#3-potential-and-field)
4. [Equipotential surfaces](#4-equipotential-surfaces)
5. [Potential of a dipole](#5-potential-of-a-dipole)
6. [Energy of several charges](#6-energy-of-several-charges)
7. [Rings, shells and balls](#7-rings-shells-and-balls)
8. [Conductors](#8-conductors)
9. [Capacitance](#9-capacitance)
10. [Series and parallel](#10-series-and-parallel)
11. [Energy](#11-energy)
12. [Dielectrics](#12-dielectrics)
13. [Sharing charge](#13-sharing-charge)

**Advanced (JEE Main & Advanced depth):**

14. [Slabs and other forms](#14-slabs-and-other-forms)
15. [Networks](#15-networks)
16. [Plates and shells with any charge](#16-plates-and-shells-with-any-c)
17. [Energy balance](#17-energy-balance)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Electrostatic Potential and Capacitance concept map](./assets/cards/c0.webp)

---

<a id="1-potential"></a>
## 1. Potential

![1. Potential](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Moving a charge in an electric field needs (or gives) work. The work does **not** depend on the way.

**Potential** = potential energy per charge:
$$\boxed{V=\frac Uq\qquad W_{outer}=q(V_B-V_A)}$$

- unit volt: $1$ V $=1$ J/C
- a number with a sign, no direction
- $W_{outer}$: moved slowly by an outer force. The field itself does $q(V_A-V_B)$

**Free charge:** $\dfrac12mv^2=qV$. An electron through $1$ V gets $1$ eV $=1.6\times10^{-19}$ J.

> [!TIP]
> $+$ rolls down to the lower potential, $-$ climbs up to the higher one. Both lose potential **energy**.

</details>

---

<a id="2-potential-of-charges"></a>
## 2. Potential of charges

![2. Potential of charges](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{V=\frac{kq}r}$$

Several charges: add the numbers **with their signs**. No vectors.
$$V=k\left(\frac{q_1}{r_1}+\frac{q_2}{r_2}+\ldots\right)$$

All charge at the same distance (ring, arc, on the axis of a ring): $V=\dfrac{kQ}{\sqrt{R^2+x^2}}$.

**Where is $V=0$** for $+q_1$ and $-q_2$? $\dfrac{q_1}{r_1}=\dfrac{q_2}{r_2}$: two points on the line, one between and one outside.

> [!WARNING]
> $V=0$ does not mean $E=0$, and $E=0$ does not mean $V=0$. In the middle of a dipole $V=0$, $E\ne0$. In the middle of two equal charges $E=0$, $V\ne0$.

</details>

---

<a id="3-potential-and-field"></a>
## 3. Potential and field

![3. Potential and field](./assets/cards/c3.webp)

🎬 **Moving picture.** A positive charge rolls down the potential hill. Potential energy becomes kinetic energy. The steeper the hill, the stronger the push.

![Moving picture: hill](./assets/anim/hill.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{E=-\frac{dV}{dr}\qquad V_A-V_B=\int_A^B\vec E\cdot d\vec r}$$

The field is the **slope** of the potential. It points downhill.

- in space: $E_x=-\dfrac{\partial V}{\partial x}$, the same for $y$ and $z$
- even field: $E=\dfrac Vd$
- $V$ constant in a region: $E=0$ there

> [!TIP]
> Graph $V(x)$: the field is minus the slope. Graph $E(x)$: the area is the drop of $V$.

</details>

---

<a id="4-equipotential-surfaces"></a>
## 4. Equipotential surfaces

![4. Equipotential surfaces](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

All points with the same $V$.

- moving along them needs no work
- the field stands at $90^\circ$ on them
- dense surfaces = strong field
- they never cross

| Source | Surfaces |
|---|---|
| point charge, ball | balls |
| long wire | cylinders |
| even field | planes |
| dipole | the middle plane has $V=0$ |

</details>

---

<a id="5-potential-of-a-dipole"></a>
## 5. Potential of a dipole

![5. Potential of a dipole](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{V=\frac{kp\cos\theta}{r^2}}$$

- axis: $\pm\dfrac{kp}{r^2}$, middle plane: $0$
- falls faster than for one charge ($\dfrac1r$)

**In an outer even field:**
$$\boxed{U=-\vec p\cdot\vec E=-pE\cos\theta}$$

| $\theta$ | $U$ | |
|---|---|---|
| $0^\circ$ | $-pE$ | least, stable |
| $90^\circ$ | $0$ | |
| $180^\circ$ | $+pE$ | greatest, unstable |

</details>

---

<a id="6-energy-of-several-charges"></a>
## 6. Energy of several charges

![6. Energy of several charges](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

One pair: $U=\dfrac{kq_1q_2}r$ (with signs). More charges: **every pair once**.
$$U=k\left(\frac{q_1q_2}{r_{12}}+\frac{q_1q_3}{r_{13}}+\frac{q_2q_3}{r_{23}}+\ldots\right)$$

$n$ charges have $\dfrac{n(n-1)}2$ pairs.

- $U\gt0$: they fly apart when released. $U\lt0$: bound
- bring a charge $q$ to a place with potential $V$: work $qV$
- **closest approach:** $\dfrac12mv^2=\dfrac{kq_1q_2}{r_{\min}}$

> [!WARNING]
> Both bodies free: use momentum, too. At the closest point they have the **same** speed, not zero.

</details>

---

<a id="7-rings-shells-and-balls"></a>
## 7. Rings, shells and balls

![7. Rings, shells and balls](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Body | $V$ outside | $V$ inside |
|---|---|---|
| hollow ball, metal ball | $\dfrac{kQ}r$ | $\dfrac{kQ}R$, constant |
| solid insulating ball | $\dfrac{kQ}r$ | $\dfrac{kQ}{2R^3}(3R^2-r^2)$, centre $\dfrac32\dfrac{kQ}R$ |
| ring, on the axis | $\dfrac{kQ}{\sqrt{R^2+x^2}}$ | centre $\dfrac{kQ}R$ |

**Several shells with one centre:** each shell gives $\dfrac{kq}r$ outside and $\dfrac{kq}R$ inside. Add.

Between an inner shell ($q$, $a$) and an outer one ($b$): $V_a-V_b=kq\left(\dfrac1a-\dfrac1b\right)$. The outer charge drops out.

</details>

---

<a id="8-conductors"></a>
## 8. Conductors

![8. Conductors](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A conductor at rest has the **same potential** everywhere, inside and on the surface.

- $E=0$ inside, $\dfrac\sigma{\varepsilon_0}$ directly outside
- small radius of curvature: large $\sigma$, large $E$ (sharp points spray charge)
- earthed: $V=0$. This does **not** mean charge zero

**Two balls joined by a long wire:** same $V$.
$$\frac{q_1}{q_2}=\frac{R_1}{R_2},\qquad\frac{\sigma_1}{\sigma_2}=\frac{E_1}{E_2}=\frac{R_2}{R_1}$$

> [!TIP]
> Inner and outer shell joined by a wire: all charge goes to the **outer** surface.

</details>

---

<a id="9-capacitance"></a>
## 9. Capacitance

![9. Capacitance](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two conductors with $+Q$ and $-Q$:
$$\boxed{C=\frac QV}$$

Unit farad. $C$ depends only on form, distance and material, never on $Q$ or $V$.

$$\text{plates: }C=\frac{\varepsilon_0A}d\qquad\text{single ball: }C=\frac Rk=4\pi\varepsilon_0R$$

Field between the plates: $E=\dfrac\sigma{\varepsilon_0}=\dfrac Q{\varepsilon_0A}$, outside $0$.

> [!NOTE]
> $1$ F is huge: a ball of $1$ F would have a radius of $9\times10^9$ m, more than ten times the Sun.

</details>

---

<a id="10-series-and-parallel"></a>
## 10. Series and parallel

![10. Series and parallel](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Parallel | Series |
|---|---|---|
| same | $V$ | $Q$ |
| adds | $Q$ | $V$ |
| total | $C_1+C_2$ | $\dfrac{C_1C_2}{C_1+C_2}$ |
| $n$ equal | $nC$ | $\dfrac Cn$ |

**Series:** the **smaller** capacitor gets the larger voltage: $V_1=V\dfrac{C_2}{C_1+C_2}$.

> [!WARNING]
> It is just the other way round as with resistors.

</details>

---

<a id="11-energy"></a>
## 11. Energy

![11. Energy](./assets/cards/c11.webp)

🎬 **Moving picture.** Electrons are carried from one plate to the other. Every new one has to climb a higher voltage, so the energy grows with the square.

![Moving picture: charging](./assets/anim/charging.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{U=\frac12CV^2=\frac{Q^2}{2C}=\frac12QV}$$

The energy sits in the field: per volume
$$u=\frac12\varepsilon_0E^2$$

**Charging with a battery:** it delivers $QV=CV^2$. Half is stored, half becomes heat, whatever the resistance.

**Pull between the plates:** each plate feels only the field of the other one:
$$F=\frac{Q^2}{2\varepsilon_0A}=\frac12\frac{\varepsilon_0AV^2}{d^2}$$

</details>

---

<a id="12-dielectrics"></a>
## 12. Dielectrics

![12. Dielectrics](./assets/cards/c12.webp)

🎬 **Moving picture.** The molecules turn into the field. At the surfaces of the slab charges remain. They weaken the field inside.

![Moving picture: polar](./assets/anim/polar.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An insulator between the plates: its molecules turn or stretch. Their surface charges weaken the field.

$$\boxed{E=\frac{E_0}K\qquad C=KC_0}$$

Induced charge: $Q_i=Q\left(1-\dfrac1K\right)$.

**Slab with $K$ is pushed in completely:**

| | Battery stays | Battery removed first |
|---|---|---|
| $V$ | same | $\dfrac1K$ |
| $Q$ | $K$ | same |
| $E$ | same | $\dfrac1K$ |
| $U$ | $K$ | $\dfrac1K$ |

> [!TIP]
> First question: what stays constant? Battery on: $V$, use $\dfrac12CV^2$. Battery off: $Q$, use $\dfrac{Q^2}{2C}$.

</details>

---

<a id="13-sharing-charge"></a>
## 13. Sharing charge

![13. Sharing charge](./assets/cards/c13.webp)

🎬 **Moving picture.** Two capacitors as two vessels. The charge flows until both levels, the voltages, are equal.

![Moving picture: share](./assets/anim/share.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two charged capacitors are joined, $+$ to $+$:
$$\boxed{V=\frac{C_1V_1+C_2V_2}{C_1+C_2}}$$

$$\text{lost energy}=\frac12\frac{C_1C_2}{C_1+C_2}(V_1-V_2)^2$$

Joined $+$ to $-$: put $-V_2$ for $V_2$ in both formulas.

- total charge stays, energy does **not** (heat, spark)
- only for $V_1=V_2$ nothing is lost

**Drops:** $n$ equal drops ($V$, $C$, $U$) become one: $V'=n^{2/3}V$, $C'=n^{1/3}C$, $U'=n^{5/3}U$.

</details>

---

<a id="14-slabs-and-other-forms"></a>
## 14. Slabs and other forms

![14. Slabs and other forms](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Slab of thickness $t$** in the gap $d$ (place does not matter):
$$\boxed{C=\frac{\varepsilon_0A}{d-t+\dfrac tK}}$$

Metal: $K\to\infty$, $C=\dfrac{\varepsilon_0A}{d-t}$. A thin foil changes nothing.

- **one behind the other:** series
- **side by side:** parallel
- half the gap with $K$: $\dfrac{2K}{K+1}C_0$. Half the area with $K$: $\dfrac{K+1}2C_0$
- $K$ changes with the place: cut into layers, $\dfrac1C=\displaystyle\int\frac{dx}{K(x)\varepsilon_0A}$

| Form | $C$ |
|---|---|
| ball in a ball ($a\lt b$) | $\dfrac{ab}{k(b-a)}$ |
| the same, inner ball earthed | $\dfrac{b^2}{k(b-a)}$ |
| cylinder in a cylinder, length $L$ | $\dfrac{2\pi\varepsilon_0L}{\ln(b/a)}$ |
| $n$ plates, joined in turn | $(n-1)C_0$ |

</details>

---

<a id="15-networks"></a>
## 15. Networks

![15. Networks](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Mark points with the **same potential** by the same letter. Redraw.
2. **Bridge:** if $\dfrac{C_1}{C_2}=\dfrac{C_3}{C_4}$, the middle one carries nothing. Leave it out.
3. **Symmetry:** points that look the same have the same potential. Join them.
4. **Endless ladder:** cutting off one step changes nothing: $C=\dfrac{C_1(C_2+C)}{C_1+C_2+C}$.
5. **General:** choose one point as $0$, call the others $x$, $y$. For every isolated island the sum of the plate charges is what it was before (often $0$).

| Cube of 12 equal $C$ between | Total |
|---|---|
| ends of the space diagonal | $\dfrac65C$ |
| ends of an edge | $\dfrac{12}7C$ |

> [!TIP]
> For equal elements: take the known resistor result $xR$, the capacitors give $\dfrac Cx$.

</details>

---

<a id="16-plates-and-shells-with-any-c"></a>
## 16. Plates and shells with any charge

![16. Plates and shells with any charge](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Large plates:** no field inside the metal. So

- the two outermost faces carry **equal** charge: half of the sum of all
- two faces that look at each other carry **opposite** charge

Two plates with $Q_1$, $Q_2$: outer faces $\dfrac{Q_1+Q_2}2$, inner faces $\pm\dfrac{Q_1-Q_2}2$.

**Shells:** write $V$ of each shell as a sum. Earthed: $V=0$. Joined: equal $V$.

Inner shell ($a$) earthed inside a shell ($b$) with $Q$: it takes $q=-Q\dfrac ab$ from the earth.

</details>

---

<a id="17-energy-balance"></a>
## 17. Energy balance

![17. Energy balance](./assets/cards/c17.webp)

🎬 **Moving picture.** The battery is on. The slab is pulled in by the field, and charge flows from the battery.

![Moving picture: slab](./assets/anim/slab.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$W_{battery}+W_{outer}=\Delta U+\text{heat}$$

$W_{battery}=V\cdot\Delta Q$ (negative if charge flows back).

**Slab partly inside** (width $b$, gap $d$, battery on): it is pulled in with the constant force
$$F=\frac{\varepsilon_0b(K-1)V^2}{2d}$$

General: $F=\dfrac12V^2\dfrac{dC}{dx}$ (battery on), $F=-\dfrac{dU}{dx}$ (battery off). Both are the same at one instant.

**Own energy of a charged ball:**

| Body | $U$ |
|---|---|
| hollow or metal ball | $\dfrac{kQ^2}{2R}$ |
| solid insulating ball | $\dfrac35\dfrac{kQ^2}R$ |

> [!WARNING]
> Battery on: the stored energy **grows** when the slab goes in, although the field pulls it in. The battery pays for both.

</details>

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Potential, work | [B1](./02-solved-numericals.md#b1--potential-of-a-charge), [B2](./02-solved-numericals.md#b2--moving-a-charge), [B3](./02-solved-numericals.md#b3--electron-gun), [P1](./03-practice.md#p1--at-one-metre), [P2](./03-practice.md#p2--electron-volts), [P3](./03-practice.md#p3--where-is-it-100-v) | [M5](./02-solved-numericals.md#m5--through-the-ring), [P15](./03-practice.md#p15--which-way), [P29](./03-practice.md#p29--stopping-voltage) | [P43](./03-practice.md#p43--two-different-balls) |
| Potential of several charges | [B4](./02-solved-numericals.md#b4--in-the-middle), [P4](./03-practice.md#p4--centre-of-a-square), [P5](./03-practice.md#p5--from-v-and-e) | [M1](./02-solved-numericals.md#m1--two-places-with-zero), [P18](./03-practice.md#p18--to-the-centre) | [A9](./02-solved-numericals.md#a9--surface-with-zero-potential), [P32](./03-practice.md#p32--half-ring), [P33](./03-practice.md#p33--disc), [P34](./03-practice.md#p34--ball-with-a-hole) |
| Potential and field | [B6](./02-solved-numericals.md#b6--between-plates), [P12](./03-practice.md#p12--constant-potential) | [M3](./02-solved-numericals.md#m3--field-from-the-potential), [P19](./03-practice.md#p19--falling-potential) | [P39](./03-practice.md#p39--true-or-not) |
| Equipotential surfaces | [B14](./02-solved-numericals.md#b14--once-around) | [P19](./03-practice.md#p19--falling-potential) | [A9](./02-solved-numericals.md#a9--surface-with-zero-potential), [A12](./02-solved-numericals.md#a12--what-is-true-for-metals) |
| Dipole | [B12](./02-solved-numericals.md#b12--potential-of-a-dipole), [B13](./02-solved-numericals.md#b13--turning-a-dipole), [P11](./03-practice.md#p11--sixty-degrees) | [M1](./02-solved-numericals.md#m1--two-places-with-zero) | [P38](./03-practice.md#p38--matching-potential), [P44](./03-practice.md#p44--ion-and-water) |
| Energy of charges | [B5](./02-solved-numericals.md#b5--energy-of-a-pair) | [M2](./02-solved-numericals.md#m2--head-on-to-the-nucleus), [M4](./02-solved-numericals.md#m4--building-a-square), [P17](./03-practice.md#p17--triangle) | [A6](./02-solved-numericals.md#a6--three-balls-let-loose), [P31](./03-practice.md#p31--two-protons), [P43](./03-practice.md#p43--two-different-balls) |
| Balls and shells | [B11](./02-solved-numericals.md#b11--metal-ball), [P10](./03-practice.md#p10--inside-a-hollow-ball) | [M6](./02-solved-numericals.md#m6--many-drops), [M7](./02-solved-numericals.md#m7--two-balls-and-a-wire), [P16](./03-practice.md#p16--between-two-shells), [P22](./03-practice.md#p22--sixty-four-drops), [P25](./03-practice.md#p25--joined-balls) | [A1](./02-solved-numericals.md#a1--tunnel-through-a-charged-ball), [A2](./02-solved-numericals.md#a2--earthing-the-inner-shell), [A7](./02-solved-numericals.md#a7--where-is-the-energy), [P36](./03-practice.md#p36--joining-the-shells) |
| Conductors | [B11](./02-solved-numericals.md#b11--metal-ball) | [M7](./02-solved-numericals.md#m7--two-balls-and-a-wire), [M14](./02-solved-numericals.md#m14--spark-in-air) | [A3](./02-solved-numericals.md#a3--two-thick-plates), [A12](./02-solved-numericals.md#a12--what-is-true-for-metals), [P45](./03-practice.md#p45--the-charged-sun) |
| Capacitance | [B7](./02-solved-numericals.md#b7--plate-capacitor), [B8](./02-solved-numericals.md#b8--charge-and-energy), [B15](./02-solved-numericals.md#b15--the-earth-as-a-capacitor), [P6](./03-practice.md#p6--larger-and-nearer), [P8](./03-practice.md#p8--voltage), [P13](./03-practice.md#p13--small-ball) | [P28](./03-practice.md#p28--thin-foil), [P35](./03-practice.md#p35--five-plates) | [A11](./02-solved-numericals.md#a11--ball-in-a-ball), [P41](./03-practice.md#p41--cable) |
| Series, parallel | [B9](./02-solved-numericals.md#b9--two-capacitors), [P7](./03-practice.md#p7--three-equal-ones), [P14](./03-practice.md#p14--building-five) | [M13](./02-solved-numericals.md#m13--bridge), [P20](./03-practice.md#p20--dividing-100-v), [P21](./03-practice.md#p21--bank-of-capacitors) | [A5](./02-solved-numericals.md#a5--endless-ladder), [A14](./02-solved-numericals.md#a14--cube), [P42](./03-practice.md#p42--square-of-capacitors) |
| Energy, force | [B8](./02-solved-numericals.md#b8--charge-and-energy), [P9](./03-practice.md#p9--three-times-the-voltage) | [M14](./02-solved-numericals.md#m14--spark-in-air), [M15](./02-solved-numericals.md#m15--battery-account), [P23](./03-practice.md#p23--pull-of-the-plates), [P24](./03-practice.md#p24--energy-in-the-air) | [A10](./02-solved-numericals.md#a10--pulling-the-plates-apart), [P37](./03-practice.md#p37--battery-turned-round) |
| Dielectric | [B10](./02-solved-numericals.md#b10--filled-with-plastic) | [M10](./02-solved-numericals.md#m10--half-filled), [M11](./02-solved-numericals.md#m11--with-and-without-battery), [M12](./02-solved-numericals.md#m12--metal-plate-in-the-gap), [P27](./03-practice.md#p27--half-the-area), [P30](./03-practice.md#p30--millikan) | [A4](./02-solved-numericals.md#a4--slab-in-the-pull), [A13](./02-solved-numericals.md#a13--matching-slab-goes-in), [P40](./03-practice.md#p40--slab-that-changes) |
| Sharing | [P9](./03-practice.md#p9--three-times-the-voltage) | [M8](./02-solved-numericals.md#m8--one-gives-one-takes), [M9](./02-solved-numericals.md#m9--joined-the-wrong-way), [P26](./03-practice.md#p26--with-an-equal-one) | [A8](./02-solved-numericals.md#a8--from-series-to-parallel), [A15](./02-solved-numericals.md#a15--thundercloud) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Potential $V=\frac Uq$, point charge $\frac{kq}r$, add with signs. $E=-\frac{dV}{dr}$. Pair energy $\frac{kq_1q_2}r$, every pair once. Dipole $V=\frac{kp\cos\theta}{r^2}$, $U=-pE\cos\theta$. A conductor has one potential. $C=\frac QV=\frac{K\varepsilon_0A}d$. Parallel: add. Series: same $Q$. $U=\frac12CV^2=\frac{Q^2}{2C}$. Battery on: $V$ stays. Battery off: $Q$ stays.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
