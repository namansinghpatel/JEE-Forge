# Magnetism and Matter — Concepts

> **Class 12 · Physics · Chapter 5** — bar magnet and dipole field, torque and swinging needle, magnetisation, dia-, para- and ferromagnets, Curie, hysteresis, and the field of the Earth
> **Prerequisites:** magnetic field and moment of a current loop (Chapter 4), torque, simple harmonic motion
> **JEE weightage:** Medium: about one question in every JEE Main paper (dipole field, torque and energy, the three kinds of materials, temperature). In Advanced it is mixed with Chapter 4 and with oscillations.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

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

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| poles, field lines, flux through a closed surface | no single poles, flux $0$ | [1](#1-bar-magnet-and-field-lines) |
| pole strength, current loop | $m=q_m\cdot2l$, $m=NIA$ | [2](#2-magnetic-moment) |
| "short magnet", field at a distance | axis: $\frac{\mu_0}{4\pi}\frac{2m}{r^3}$; side: half | [3](#3-field-of-a-short-magnet) |
| torque, work to turn | $\tau=mB\sin\theta$, $U=-mB\cos\theta$ | [4](#4-torque-and-energy) |
| "swings", "period" | $T=2\pi\sqrt{\frac I{mB}}$ | [5](#5-the-swinging-needle) |
| a core in a coil | first $H=nI$, then $B=\mu_0(H+M)$ | [6](#6-matter-in-a-field) |
| $\chi$ or $\mu_r$ | $\mu_r=1+\chi$ | [7](#7-susceptibility-and-permeabil) |
| "which kind of material" | sign and size of $\chi$ | [8](#8-three-kinds-of-materials) |
| temperature of a magnet material | Curie: $\chi\propto\frac1T$ | [9](#9-temperature) |
| $B$–$H$ loop, coercivity | area = heat per volume and cycle | [10](#10-domains-and-hysteresis) |
| dip, $B_H$, $B_V$ | right triangle: $B_H=B\cos\delta$ | [11](#11-the-field-of-the-earth) |
| a magnet is cut, bent, joined | pole strength and distance of the poles | [12](#12-cut-and-combined-magnets) |
| null point, tangent galvanometer | add two fields as vectors | [13](#13-two-fields-at-one-place) |
| two magnets pull each other | $F=m\frac{dB}{dx}$ | [14](#14-forces-between-magnets) |
| dip in a wrong plane | $\cot^2\delta=\cot^2\delta_1+\cot^2\delta_2$ | [15](#15-apparent-dip) |
| "fixed magnetisation", rod or disc | $M$ = surface current per metre | [16](#16-a-magnet-is-a-current) |

</details>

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Lines and flux of a magnet.

**When does it fail?** The lines do not end at the poles, they go on inside.

**Do not mix it up with.** Electric lines begin and end on charges, magnetic lines are closed.

**Small example.** Broken magnet: what are the parts?

Two complete magnets.

**30-second question.** Flux through any closed surface?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 1: Break a magnet](./00-learn.md#l1) · ✏️ [B7](./02-solved-numericals.md#b7) · 🎓 [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- "Magnetic moment".

**When does it fail?** The direction is from S to N.

**Do not mix it up with.** $q_m\cdot2l$ for a bar, $NIA$ for a coil.

**Small example.** $20$ A m, $5$ cm?

$1$ A m².

**30-second question.** Moment per volume is called?

<details><summary>Answer</summary>

Magnetisation.

</details>

</details>

📖 [Lesson 1: Break a magnet](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B10](./02-solved-numericals.md#b10) [B15](./02-solved-numericals.md#b15) · 🎓 [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A short magnet, seen from far away.

**When does it fail?** $\dfrac1{r^3}$, not $\dfrac1{r^2}$.

**Do not mix it up with.** Axis: **along** $\vec m$, twice. Side: **against** $\vec m$, once.

**Small example.** Twice the distance?

$\dfrac18$.

**30-second question.** At an angle $\theta$?

<details><summary>Answer</summary>

Factor $\sqrt{1+3\cos^2\theta}$.

</details>

</details>

📖 [Lesson 2: The field around a magnet](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A3](./02-solved-numericals.md#a3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- A magnet is turned in a field.

**When does it fail?** Work is not torque × angle.

**Do not mix it up with.** $\theta=0$: lowest energy. $\theta=180°$: highest.

**Small example.** $m=1$, $B=0.1$: from $0°$ to $180°$?

$0.2$ J.

**30-second question.** Torque at $0°$ and at $180°$?

<details><summary>Answer</summary>

Both zero.

</details>

</details>

📖 [Lesson 4: Turning a magnet](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [M1](./02-solved-numericals.md#m1) [A8](./02-solved-numericals.md#a8) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A needle swings with small angles.

**When does it fail?** Only the part of $B$ counts in which it can turn.

**Do not mix it up with.** Strong field: short period.

**Small example.** $B$ four times as large?

$T$ halves.

**30-second question.** How does $m$ depend on $T$ (same $I$, $B$)?

<details><summary>Answer</summary>

$m\propto\dfrac1{T^2}$.

</details>

</details>

📖 [Lesson 5: The swinging needle](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [A4](./02-solved-numericals.md#a4) [A14](./02-solved-numericals.md#a14)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Material inside a coil.

**When does it fail?** $H$ knows only the wire current.

**Do not mix it up with.** $H$ and $M$ in A/m, $B$ in T.

**Small example.** $n=500$ per m, $2$ A?

$H=1000$ A/m.

**30-second question.** And $B$ for $\mu_r=1000$?

<details><summary>Answer</summary>

$1.26$ T.

</details>

</details>

📖 [Lesson 6: What happens inside: H, M, B](./00-learn.md#l6) · ✏️ [B8](./02-solved-numericals.md#b8) [M7](./02-solved-numericals.md#m7) · 🎓 [JA3](./06-iit-jee.md#ja3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- One of $\chi$, $\mu_r$, $\mu$ is given.

**When does it fail?** $\chi$ may be negative, $\mu_r$ not.

**Do not mix it up with.** $M=\chi H$, $B=\mu_0\mu_rH$.

**Small example.** $\chi=499$?

$\mu_r=500$.

**30-second question.** Vacuum?

<details><summary>Answer</summary>

$\chi=0$, $\mu_r=1$.

</details>

</details>

📖 [Lesson 7: One number for a material](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM10](./06-iit-jee.md#jm10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "Dia, para, ferro".

**When does it fail?** Diamagnetism is in **every** material, mostly hidden.

**Do not mix it up with.** Dia: pushed out. Para: weakly pulled in. Ferro: strongly.

**Small example.** All electrons in pairs?

Diamagnetic.

**30-second question.** Superconductor?

<details><summary>Answer</summary>

$\chi=-1$.

</details>

</details>

📖 [Lesson 8: Three families](./00-learn.md#l8) · ✏️ [B9](./02-solved-numericals.md#b9) [B12](./02-solved-numericals.md#b12) [A10](./02-solved-numericals.md#a10) · 🎓 [JA3](./06-iit-jee.md#ja3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Cooling or heating.

**When does it fail?** Diamagnetism hardly changes with temperature.

**Do not mix it up with.** Above the Curie point iron is **para**, not dia.

**Small example.** $T$ doubled, paramagnet?

$\chi$ halves.

**30-second question.** $M$ of a paramagnet depends on?

<details><summary>Answer</summary>

$\dfrac BT$.

</details>

</details>

📖 [Lesson 9: Heat against order](./00-learn.md#l9) · ✏️ [B11](./02-solved-numericals.md#b11) [M8](./02-solved-numericals.md#m8) [A13](./02-solved-numericals.md#a13) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA1](./06-iit-jee.md#ja1)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- The loop of iron.

**When does it fail?** Coercivity is a value of $H$, not of $B$.

**Do not mix it up with.** Narrow loop: transformer. Wide loop: permanent magnet.

**Small example.** Area $100$ J/m³, $50$ Hz, per m³?

$5000$ W.

**30-second question.** What stays at $H=0$?

<details><summary>Answer</summary>

The remanence.

</details>

</details>

📖 [Lesson 10: Iron remembers](./00-learn.md#l10) · ✏️ [B13](./02-solved-numericals.md#b13) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [M11](./02-solved-numericals.md#m11) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Angle of dip, field of the Earth.

**When does it fail?** The dip is measured from the **horizontal**.

**Do not mix it up with.** $\tan\delta=\dfrac{B_V}{B_H}$.

**Small example.** $B_H=B_V$?

$45°$.

**30-second question.** At the magnetic equator?

<details><summary>Answer</summary>

$0°$.

</details>

</details>

📖 [Lesson 11: The Earth is a magnet](./00-learn.md#l11) · ✏️ [B14](./02-solved-numericals.md#b14) [M13](./02-solved-numericals.md#m13) [A9](./02-solved-numericals.md#a9) · 🎓 [JM3](./06-iit-jee.md#jm3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Cut, bent or joined magnets.

**When does it fail?** Cut across: $q_m$ stays. Cut along: $q_m$ halves.

**Do not mix it up with.** Moment of inertia: across $\dfrac18$, along $\dfrac12$.

**Small example.** Two equal magnets at $90°$?

$\sqrt2\thinspace m$.

**30-second question.** Bent to a closed ring?

<details><summary>Answer</summary>

$m=0$.

</details>

</details>

📖 [Lesson 12: Cut, bend, combine](./00-learn.md#l12) · ✏️ [B15](./02-solved-numericals.md#b15) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [A6](./02-solved-numericals.md#a6) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA3](./06-iit-jee.md#ja3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Earth and magnet, or coil and Earth.

**When does it fail?** Null point: equal size is not enough, the directions must be opposite.

**Do not mix it up with.** $\tan\theta=\dfrac B{B_H}$ only if they stand at right angles.

**Small example.** $3$ and $4$ units at $90°$?

$5$ units.

**30-second question.** Needle at $45°$?

<details><summary>Answer</summary>

Both fields are equal.

</details>

</details>

📖 [Lesson 3: Two fields at one place](./00-learn.md#l3) · ✏️ [M12](./02-solved-numericals.md#m12) [M14](./02-solved-numericals.md#m14) [A2](./02-solved-numericals.md#a2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Magnets pull iron or each other.

**When does it fail?** In an even field: torque, but **no** force.

**Do not mix it up with.** $B\propto\dfrac1{r^3}$, force $\propto\dfrac1{r^4}$.

**Small example.** Distance doubled?

Force $\dfrac1{16}$.

**30-second question.** Force on dia material?

<details><summary>Answer</summary>

Towards the weaker field.

</details>

</details>

📖 [Lesson 13: Why magnets pull](./00-learn.md#l13) · ✏️ [A1](./02-solved-numericals.md#a1) [A11](./02-solved-numericals.md#a11) [A12](./02-solved-numericals.md#a12) [A15](./02-solved-numericals.md#a15) · 🎓 [JA2](./06-iit-jee.md#ja2)

---

<a id="15-apparent-dip"></a>
## 15. Apparent dip

![15. Apparent dip](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In a vertical plane at the angle $\varphi$ to the magnetic meridian only $B_H\cos\varphi$ counts:
$$\tan\delta'=\frac{\tan\delta}{\cos\varphi}$$

Two planes at right angles: $\cot^2\delta=\cot^2\delta_1+\cot^2\delta_2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- A dip needle not in the meridian.

**When does it fail?** $B_V$ stays whole, only $B_H$ shrinks.

**Do not mix it up with.** Apparent dip is never smaller than the true dip.

**Small example.** Needle stands vertical: which plane?

At right angles to the meridian.

**30-second question.** Plane at angle $\varphi$?

<details><summary>Answer</summary>

$\tan\delta'=\dfrac{\tan\delta}{\cos\varphi}$.

</details>

</details>

📖 [Lesson 11: The Earth is a magnet](./00-learn.md#l11) · ✏️ [A5](./02-solved-numericals.md#a5) · 🎓 [JM3](./06-iit-jee.md#jm3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- A body with fixed $M$.

**When does it fail?** $H$ inside can point against $M$.

**Do not mix it up with.** Long rod = long coil. Thin disc = one wide turn.

**Small example.** $M=10^5$ A/m, $20$ cm?

$2\times10^4$ A around the surface.

**30-second question.** $B$ in the middle of a long rod?

<details><summary>Answer</summary>

$\mu_0M$.

</details>

</details>

📖 [Lesson 6: What happens inside: H, M, B](./00-learn.md#l6) · ✏️ [M15](./02-solved-numericals.md#m15) [A7](./02-solved-numericals.md#a7) · 🎓 [JA3](./06-iit-jee.md#ja3)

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
