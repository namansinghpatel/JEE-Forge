# Magnetism and Matter — Concepts

> **Class 12 · Physics · Chapter 5** — bar magnet and dipole field, torque and swinging needle, magnetisation, dia-, para- and ferromagnets, Curie, hysteresis, and the field of the Earth
> **Prerequisites:** magnetic field and moment of a current loop (Chapter 4), torque, simple harmonic motion
> **JEE weightage:** Medium: about one question in every JEE Main paper (dipole field, torque and energy, the three kinds of materials, temperature). In Advanced it is mixed with Chapter 4 and with oscillations.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Bar magnet and field lines](#1-bar-magnet-and-field-lines)
2. [Magnetic moment](#2-magnetic-moment)
3. [Field of a short magnet](#3-field-of-a-short-magnet)
4. [Torque and energy](#4-torque-and-energy)
5. [The swinging needle](#5-the-swinging-needle)
6. [Matter in a field](#6-matter-in-a-field)
7. [Susceptibility and permeability](#7-susceptibility-and-permeabil)
8. [Three kinds of materials](#8-three-kinds-of-materials)
9. [Temperature](#9-temperature)
10. [Domains and hysteresis](#10-domains-and-hysteresis)
11. [The field of the Earth](#11-the-field-of-the-earth)

**Advanced (JEE Main & Advanced depth):**

12. [Cut and combined magnets](#12-cut-and-combined-magnets)
13. [Two fields at one place](#13-two-fields-at-one-place)
14. [Forces between magnets](#14-forces-between-magnets)
15. [Apparent dip](#15-apparent-dip)
16. [A magnet is a current](#16-a-magnet-is-a-current)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Magnetism and Matter concept map](./assets/cards/c0.webp)

---

<a id="1-bar-magnet-and-field-lines"></a>
## 1. Bar magnet and field lines

![1. Bar magnet and field lines](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- outside from N to S, inside from S to N: **closed** lines
- they never cross; close together means strong
- a magnet has always **two** poles. Broken: two complete magnets

**Gauss:** as many lines go out of a closed surface as come in:
$$\boxed{\oint\vec B\cdot d\vec S=0}$$

</details>

---

<a id="2-magnetic-moment"></a>
## 2. Magnetic moment

![2. Magnetic moment](./assets/cards/c2.webp)

🎬 **Moving picture.** Break a magnet again and again. Each piece has a new north and a new south pole.

![Moving picture: cut](./assets/anim/cut.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{m=q_m\cdot2l\qquad\text{loop: }m=NIA}$$

- direction: from **S to N** (inside the magnet)
- unit $\mathrm{A\thinspace m^2}=\mathrm{J/T}$
- a bar magnet acts like a **solenoid**: $m=NIA$

</details>

---

<a id="3-field-of-a-short-magnet"></a>
## 3. Field of a short magnet

![3. Field of a short magnet](./assets/cards/c3.webp)

🎬 **Moving picture.** A small needle is carried around a magnet. On the axis it points along m, on the side against m.

![Moving picture: walk](./assets/anim/walk.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Place, distance $r\gg l$ | $B$ | Direction |
|---|---|---|
| on the axis | $\dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3}$ | along $\vec m$ |
| on the side (equator) | $\dfrac{\mu_0}{4\pi}\dfrac m{r^3}$ | against $\vec m$ |
| angle $\theta$ to the axis | $\dfrac{\mu_0}{4\pi}\dfrac m{r^3}\sqrt{1+3\cos^2\theta}$ | $\tan\alpha=\frac12\tan\theta$ from $\hat r$ |

> [!TIP]
> Same formulas as for the electric dipole: $p\to m$, $\frac1{\varepsilon_0}\to\mu_0$.

</details>

---

<a id="4-torque-and-energy"></a>
## 4. Torque and energy

![4. Torque and energy](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec\tau=\vec m\times\vec B\qquad U=-mB\cos\theta}$$

| $\theta$ | $\tau$ | $U$ | |
|---|---|---|---|
| $0°$ | $0$ | $-mB$ | stable |
| $90°$ | $mB$ | $0$ | greatest torque |
| $180°$ | $0$ | $+mB$ | unstable |

Work from outside: $W=mB(\cos\theta_1-\cos\theta_2)$. In a **uniform** field the total force is $0$.

</details>

---

<a id="5-the-swinging-needle"></a>
## 5. The swinging needle

![5. The swinging needle](./assets/cards/c5.webp)

🎬 **Moving picture.** The same needle in a weak and in a four times stronger field. The period is half as long.

![Moving picture: swing](./assets/anim/swing.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Small angle: $\tau=-mB\thinspace \theta$: simple harmonic.
$$\boxed{T=2\pi\sqrt{\frac I{mB}}}$$

$I$: moment of inertia. So $B\propto\dfrac1{T^2}$: a needle and a watch measure a field.

</details>

---

<a id="6-matter-in-a-field"></a>
## 6. Matter in a field

![6. Matter in a field](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\vec M=\frac{\vec m_{total}}V\qquad\vec B=\mu_0(\vec H+\vec M)}$$

- $H=nI$ in a long solenoid: made by the current **outside** the material
- $M$: answer of the material
- both in A/m

</details>

---

<a id="7-susceptibility-and-permeabil"></a>
## 7. Susceptibility and permeability

![7. Susceptibility and permeability](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{M=\chi H\qquad B=\mu_0(1+\chi)H=\mu_0\mu_rH\qquad\mu_r=1+\chi}$$

$\chi$ and $\mu_r$ have no unit. $\mu=\mu_0\mu_r$ in T m/A.

> [!WARNING]
> $\mu=\mu_0\mu_r$, not $\mu\mu_r$. And in iron $\chi$ is not a constant.

</details>

---

<a id="8-three-kinds-of-materials"></a>
## 8. Three kinds of materials

![8. Three kinds of materials](./assets/cards/c8.webp)

🎬 **Moving picture.** Copper, aluminium and iron near a strong magnet. The first two effects are drawn much too large.

![Moving picture: pull](./assets/anim/pull.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Diamagnetic | Paramagnetic | Ferromagnetic |
|---|---|---|---|
| $\chi$ | small, $\lt0$ ($-10^{-5}$) | small, $\gt0$ ($10^{-5}$ to $10^{-3}$) | very large |
| $\mu_r$ | a bit below $1$ | a bit above $1$ | up to many thousand |
| atoms | no moment | own moments, in disorder | domains |
| near a magnet | weakly pushed away | weakly pulled | strongly pulled |
| rod in a uniform field | sets itself across | along | along |
| temperature | no change | $\chi\propto\frac1T$ | above $T_C$ paramagnetic |
| examples | Cu, Bi, Pb, Si, water, N₂ | Al, Na, Ca, Pt, O₂ | Fe, Co, Ni, Gd |

**Superconductor:** $\chi=-1$, $\mu_r=0$: $B=0$ inside (**Meissner effect**).

</details>

---

<a id="9-temperature"></a>
## 9. Temperature

![9. Temperature](./assets/cards/c9.webp)

🎬 **Moving picture.** Moments in a paramagnet. When it gets hotter, the disorder wins and M becomes smaller.

![Moving picture: heat](./assets/anim/heat.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Curie's law** (paramagnets):
$$\boxed{\chi=\frac CT\qquad M=C\thinspace \frac{B_0}{\mu_0T}}$$

Only for weak alignment; at last all moments point along the field: saturation.

**Ferromagnet:** above the **Curie temperature** the domains are gone. Fe $1043$ K, Co $1394$ K, Ni $631$ K. Then $\chi=\dfrac C{T-T_C}$.

</details>

---

<a id="10-domains-and-hysteresis"></a>
## 10. Domains and hysteresis

![10. Domains and hysteresis](./assets/cards/c10.webp)

🎬 **Moving picture.** Once around the loop. B always comes too late, and the area becomes heat.

![Moving picture: hyst](./assets/anim/hyst.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **domain:** region in which all moments point the same way
- field on: domains along the field grow, then turn, then saturation
- field off: a rest stays: **retentivity**. Reverse $H$ that makes $B=0$: **coercivity**
- area of the $B$–$H$ loop = heat for one cycle and $1\ \mathrm{m^3}$

| Use | Material | Loop |
|---|---|---|
| core of a transformer, electromagnet | soft iron | narrow, small coercivity |
| permanent magnet | steel, alnico | wide, large coercivity |

</details>

---

<a id="11-the-field-of-the-earth"></a>
## 11. The field of the Earth

![11. The field of the Earth](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{B_H=B\cos\delta\qquad B_V=B\sin\delta\qquad\tan\delta=\frac{B_V}{B_H}}$$

- **declination:** angle between the geographic and the magnetic meridian
- **dip** $\delta$: angle of $\vec B$ to the horizontal: $0°$ at the magnetic equator, $90°$ at the magnetic poles
- near the geographic **north** lies a magnetic **south** pole

> [!NOTE]
> The Earth part and hysteresis are at present not in the official list of JEE Main and CBSE. Check the list of your year. Advanced can still use the ideas.

</details>

---

<a id="12-cut-and-combined-magnets"></a>
## 12. Cut and combined magnets

![12. Cut and combined magnets](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Magnet ($m$, $q_m$, $T$) | $q_m$ | $m$ | $T$ of a piece |
|---|---|---|---|
| cut across in $n$ parts | same | $\frac mn$ | $\frac Tn$ |
| cut along in $n$ parts | $\frac{q_m}n$ | $\frac mn$ | $T$ |

- bent: new $m=q_m\thinspace \times$ straight distance of the ends. Half circle: $\dfrac{2m}\pi$
- two magnets: add $\vec m_1+\vec m_2$ as vectors
- on one support: $T_+$ (same direction) and $T_-$ (opposite):
$$\frac{m_1}{m_2}=\frac{T_-^2+T_+^2}{T_-^2-T_+^2}$$

</details>

---

<a id="13-two-fields-at-one-place"></a>
## 13. Two fields at one place

![13. Two fields at one place](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Neutral point:** field of the magnet cancels $B_H$.

- N pole to the north: neutral points on the **side** line: $\dfrac{\mu_0}{4\pi}\dfrac m{r^3}=B_H$
- N pole to the south: on the **axis**: $\dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3}=B_H$

**Tangent law:** a field $B\perp B_H$ turns the needle by $\theta$: $B=B_H\tan\theta$.

</details>

---

<a id="14-forces-between-magnets"></a>
## 14. Forces between magnets

![14. Forces between magnets](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A uniform field only turns. A field that changes pulls: $F=m\thinspace \dfrac{dB}{dx}$ ($\vec m$ along $\vec B$).

Two short magnets on one line:
$$F=\frac{\mu_0}{4\pi}\thinspace \frac{6m_1m_2}{r^4}\qquad U=-\frac{\mu_0}{4\pi}\thinspace \frac{2m_1m_2}{r^3}$$

Matter without own moment: $m=\dfrac{\chi VB}{\mu_0}$, so $F=\dfrac{\chi V}{\mu_0}B\dfrac{dB}{dx}$ (small $\chi$).

</details>

---

<a id="15-apparent-dip"></a>
## 15. Apparent dip

![15. Apparent dip](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In a vertical plane at the angle $\varphi$ to the magnetic meridian only $B_H\cos\varphi$ counts:
$$\tan\delta'=\frac{\tan\delta}{\cos\varphi}$$

Two planes at right angles: $\cot^2\delta=\cot^2\delta_1+\cot^2\delta_2$.

</details>

---

<a id="16-a-magnet-is-a-current"></a>
## 16. A magnet is a current

![16. A magnet is a current](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Uniform $\vec M$ acts like a current around the surface: $M$ ampere for each metre of length.

| Magnetised body, no outer current | $B$ in the middle | $H$ in the middle |
|---|---|---|
| long thin rod | $\mu_0M$ | $\approx0$ |
| flat thin disc, across | $\approx0$ | $-M$ |

</details>

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Field lines, Gauss | [B7](./02-solved-numericals.md#b7--around-one-pole), [P2](./03-practice.md#p2--crossing), [P8](./03-practice.md#p8--broken) |  |  |
| Magnetic moment | [B1](./02-solved-numericals.md#b1--pole-strength), [P1](./03-practice.md#p1--pole), [P3](./03-practice.md#p3--loop) | [P22](./03-practice.md#p22--coil-as-a-magnet) |  |
| Field of a short magnet | [B2](./02-solved-numericals.md#b2--on-the-axis), [B3](./02-solved-numericals.md#b3--on-the-side), [P4](./03-practice.md#p4--twice-as-far), [P5](./03-practice.md#p5--axis-to-side) | [M2](./02-solved-numericals.md#m2--between-axis-and-side), [M3](./02-solved-numericals.md#m3--equal-fields), [P16](./03-practice.md#p16--strong-magnet) | [A2](./02-solved-numericals.md#a2--axis-and-side-at-once), [A3](./02-solved-numericals.md#a3--field-across-the-magnet), [P31](./03-practice.md#p31--direction-of-the-field), [P32](./03-practice.md#p32--compare) |
| Torque and energy | [B4](./02-solved-numericals.md#b4--torque), [B5](./02-solved-numericals.md#b5--two-equilibria), [P6](./03-practice.md#p6--greatest-torque), [P7](./03-practice.md#p7--zero-energy) | [M1](./02-solved-numericals.md#m1--work-of-turning), [P17](./03-practice.md#p17--turn-over), [P23](./03-practice.md#p23--its-torque) | [A8](./02-solved-numericals.md#a8--fastest-moment), [P42](./03-practice.md#p42--released-at-right-angles) |
| Swinging needle | [B6](./02-solved-numericals.md#b6--swinging-needle) | [P18](./03-practice.md#p18--faster) | [A14](./02-solved-numericals.md#a14--two-cities), [P43](./03-practice.md#p43--old-magnet) |
| Matter in a field | [B8](./02-solved-numericals.md#b8--core-in-a-coil), [B10](./02-solved-numericals.md#b10--magnetisation), [P11](./03-practice.md#p11--intensity) | [M9](./02-solved-numericals.md#m9--one-domain), [P25](./03-practice.md#p25--its-magnetisation) | [A13](./02-solved-numericals.md#a13--how-many-point-along), [P39](./03-practice.md#p39--moment-of-an-atom) |
| Susceptibility | [B9](./02-solved-numericals.md#b9--which-kind), [P9](./03-practice.md#p9--from-chi), [P10](./03-practice.md#p10--units) | [M7](./02-solved-numericals.md#m7--ring-with-a-core), [P24](./03-practice.md#p24--iron-core) | [P40](./03-practice.md#p40--from-b-and-h) |
| Three kinds | [B12](./02-solved-numericals.md#b12--sort-them), [P12](./03-practice.md#p12--superconductor), [P15](./03-practice.md#p15--across-the-field) | [P26](./03-practice.md#p26--warm-bismuth) | [A10](./02-solved-numericals.md#a10--true-or-not), [P44](./03-practice.md#p44--no-pull) |
| Temperature | [B11](./02-solved-numericals.md#b11--cooling), [P13](./03-practice.md#p13--half-of-it) | [M8](./02-solved-numericals.md#m8--cold-salt), [P27](./03-practice.md#p27--field-and-temperature) | [P45](./03-practice.md#p45--very-cold) |
| Domains, hysteresis | [B13](./02-solved-numericals.md#b13--soft-or-hard) | [M10](./02-solved-numericals.md#m10--warm-core), [M11](./02-solved-numericals.md#m11--make-it-zero), [P28](./03-practice.md#p28--loss-in-a-core) |  |
| Earth | [B14](./02-solved-numericals.md#b14--earth), [P14](./03-practice.md#p14--dip-at-the-ends) | [M13](./02-solved-numericals.md#m13--dip), [P29](./03-practice.md#p29--dip) |  |
| Cut and combined | [B15](./02-solved-numericals.md#b15--cut-in-two) | [M4](./02-solved-numericals.md#m4--cut-across), [M5](./02-solved-numericals.md#m5--cut-along), [M6](./02-solved-numericals.md#m6--a-cross-of-two-magnets), [P19](./03-practice.md#p19--four-parts), [P20](./03-practice.md#p20--three-parts), [P21](./03-practice.md#p21--halves-together) | [A4](./02-solved-numericals.md#a4--sum-and-difference), [A6](./02-solved-numericals.md#a6--bent-magnet), [P33](./03-practice.md#p33--crossed-magnets), [P35](./03-practice.md#p35--bent-in-the-middle), [P37](./03-practice.md#p37--two-periods) |
| Two fields |  | [M12](./02-solved-numericals.md#m12--null-point), [M14](./02-solved-numericals.md#m14--tangent-galvanometer), [P30](./03-practice.md#p30--moment-from-a-null-point) | [A9](./02-solved-numericals.md#a9--balanced-needle), [P36](./03-practice.md#p36--turned-needle) |
| Forces between magnets |  |  | [A1](./02-solved-numericals.md#a1--two-magnets-on-a-line), [A11](./02-solved-numericals.md#a11--pulled-aluminium), [A12](./02-solved-numericals.md#a12--floating-water), [A15](./02-solved-numericals.md#a15--which-arrangement), [P34](./03-practice.md#p34--half-the-distance), [P41](./03-practice.md#p41--pulled-magnet) |
| Apparent dip |  |  | [A5](./02-solved-numericals.md#a5--two-wrong-planes), [P38](./03-practice.md#p38--wrong-plane) |
| Magnet as current |  | [M15](./02-solved-numericals.md#m15--magnet-as-a-coil) | [A7](./02-solved-numericals.md#a7--rod-and-disc) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $m=q_m2l$ from S to N. Axis $\frac{\mu_0}{4\pi}\frac{2m}{r^3}$, side half of it and opposite. $\tau=mB\sin\theta$, $U=-mB\cos\theta$, $T=2\pi\sqrt{\frac I{mB}}$. $\oint\vec B\cdot d\vec S=0$. $B=\mu_0(H+M)$, $M=\chi H$, $\mu_r=1+\chi$. Dia: $\chi\lt0$; para: small, $\chi\propto\frac1T$; ferro: domains, up to $T_C$. Area of the loop: heat. Earth: $\tan\delta=\frac{B_V}{B_H}$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
