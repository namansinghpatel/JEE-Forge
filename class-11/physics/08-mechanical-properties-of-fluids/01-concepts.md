# Mechanical Properties of Fluids — Concepts

> **Class 11 · Physics · Chapter 8** — pressure, floating, flow and Bernoulli, viscosity, surface tension, drops, bubbles and thin tubes
> **Prerequisites:** forces and energy (Chapters 3 and 4), stress (Chapter 7)
> **JEE weightage:** High: one or two questions in JEE Main (Bernoulli, terminal speed, surface tension), and a regular topic in Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Pressure and depth](#1-pressure-and-depth)
2. [Pascal's law and hydraulic lifts](#2-pascal-s-law-and-hydraulic-l)
3. [U-tube and barometer](#3-u-tube-and-barometer)
4. [Upthrust](#4-upthrust)
5. [Floating](#5-floating)
6. [Flow and continuity](#6-flow-and-continuity)
7. [Bernoulli](#7-bernoulli)
8. [Water from a hole](#8-water-from-a-hole)
9. [Viscosity](#9-viscosity)
10. [Stokes and terminal speed](#10-stokes-and-terminal-speed)
11. [Surface tension](#11-surface-tension)
12. [Pressure in drops and bubbles](#12-pressure-in-drops-and-bubble)
13. [Thin tubes](#13-thin-tubes)

**Advanced (JEE Main & Advanced depth):**

14. [Accelerated and spinning vessels](#14-accelerated-and-spinning-ves)
15. [Forces on walls and from jets](#15-forces-on-walls-and-from-jet)
16. [Emptying a tank](#16-emptying-a-tank)
17. [Joining drops and bubbles](#17-joining-drops-and-bubbles)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Mechanical Properties of Fluids concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "at the depth", "pressure at the bottom" | $p=p_0+\rho gh$ | [1](#1-pressure-and-depth) |
| two pistons | same pressure, forces as the areas | [2](#2-pascal-s-law-and-hydraulic-l) |
| two liquids in a tube | equal pressure at one level in the **same** liquid | [3](#3-u-tube-and-barometer) |
| "apparent weight", "loses weight" | upthrust = weight of the liquid pushed away | [4](#4-upthrust) |
| "floats", "which part is above" | weight = upthrust | [5](#5-floating) |
| pipe gets narrower | $A_1v_1=A_2v_2$ | [6](#6-flow-and-continuity) |
| speed **and** pressure or height of a flow | Bernoulli | [7](#7-bernoulli) |
| "hole in a tank", "range of the jet" | $v=\sqrt{2gh}$ | [8](#8-water-from-a-hole) |
| oil film, "viscosity", blood vessel | $F=\eta A\frac vd$, $Q\propto r^4$ | [9](#9-viscosity) |
| small ball in honey or oil, "terminal speed" | weight = upthrust + drag | [10](#10-stokes-and-terminal-speed) |
| film, ring, "surface energy" | count the surfaces | [11](#11-surface-tension) |
| drop, bubble | $\frac{2T}r$ or $\frac{4T}r$ | [12](#12-pressure-in-drops-and-bubble) |
| thin tube | $h=\frac{2T\cos\theta}{\rho gr}$ | [13](#13-thin-tubes) |
| vessel accelerates or spins | effective gravity, $\frac{\omega^2r^2}{2g}$ | [14](#14-accelerated-and-spinning-ves) |
| "force of the jet", dam | momentum per second; mean pressure | [15](#15-forces-on-walls-and-from-jet) |
| "how long until empty" | speed falls: integrate | [16](#16-emptying-a-tank) |
| drops or bubbles join | drops: volume stays; bubbles: amount of gas stays | [17](#17-joining-drops-and-bubbles) |

</details>

---

<a id="1-pressure-and-depth"></a>
## 1. Pressure and depth

![1. Pressure and depth](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{p=\frac FA\qquad p=p_0+\rho gh}$$

- acts equally in all directions, always at right angles to the wall
- same liquid at rest, same level: **same pressure**
- the shape of the vessel does not matter

**Gauge pressure** $=p-p_0$, what most meters show.

> [!TIP]
> $10$ m of water $\approx1$ atm.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Clue words: "depth", "pressure at", "force on the bottom".

**When does it fail?** Only for a liquid at **rest**.

**Do not mix it up with.** $h$ is measured **down from the surface**, not up from the ground.

**Small example.** Pressure $20$ m under water?

$10^5+1000(10)(20)=3\times10^5$ Pa.

**30-second question.** Two vessels of different shape, same height of water. Where is the pressure at the bottom larger?

<details><summary>Answer</summary>

Equal. Only the depth counts.

</details>

</details>

📖 [Lesson 1: Pressure grows with depth](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [M3](./02-solved-numericals.md#m3) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM9](./06-iit-jee.md#jm9) [JA3](./06-iit-jee.md#ja3)

---

<a id="2-pascal-s-law-and-hydraulic-l"></a>
## 2. Pascal's law and hydraulic lifts

![2. Pascal's law and hydraulic lifts](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Extra pressure on an enclosed liquid arrives everywhere unchanged.

$$\boxed{\frac{F_1}{A_1}=\frac{F_2}{A_2}}$$

**No free energy:** the small piston moves a long way, the large one only a little. $F_1s_1=F_2s_2$.

> [!WARNING]
> Diameters $1:10$ means areas $1:100$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- A closed liquid joins two pistons.

**When does it fail?** You do not win energy: the big piston moves a shorter way.

**Do not mix it up with.** Radii ten times: areas a **hundred** times.

**Small example.** Areas $2$ and $50\ \mathrm{cm^2}$, $40$ N on the small one. Force on the large one?

$40\cdot25=1000$ N.

**30-second question.** The small piston goes down $25$ cm. And the large one?

<details><summary>Answer</summary>

Up by $1$ cm.

</details>

</details>

📖 [Lesson 2: Pressure travels everywhere](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) · 🎓 [JA6](./06-iit-jee.md#ja6)

---

<a id="3-u-tube-and-barometer"></a>
## 3. U-tube and barometer

![3. U-tube and barometer](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Rule:** choose two points at the same level in the **same** liquid at rest. Their pressures are equal.

**Barometer:** $p_0=\rho_{Hg}gh$, about $76$ cm of mercury.

A little air above the mercury makes the reading too small. Use Boyle's law for this air.

> [!TIP]
> Go through the tube: down $+\rho gh$, up $-\rho gh$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Two arms or two liquids are compared.

**When does it fail?** Equal level means equal pressure only inside **one connected** liquid.

**Do not mix it up with.** The lighter liquid stands higher.

**Small example.** $10$ cm of a liquid balance $8$ cm of water. Density?

$\dfrac8{10}(1000)=800\ \mathrm{kg/m^3}$.

**30-second question.** Why is a water barometer not practical?

<details><summary>Answer</summary>

The column would be $10$ m high.

</details>

</details>

📖 [Lesson 2: Pressure travels everywhere](./00-learn.md#l2) · ✏️ [B5](./02-solved-numericals.md#b5) [A12](./02-solved-numericals.md#a12) · 🎓 [JA6](./06-iit-jee.md#ja6)

---

<a id="4-upthrust"></a>
## 4. Upthrust

![4. Upthrust](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The pressure below a body is larger than above it.

$$\boxed{F_B=\rho_{\text{liquid}}\thinspace V_{\text{in}}\thinspace g}$$

It equals the weight of the liquid that is pushed away (Archimedes).

- apparent weight $=mg-F_B$
- density of a body: $\dfrac{\rho}{\rho_{water}}=\dfrac{\text{weight in air}}{\text{loss of weight in water}}$

> [!WARNING]
> Use the density of the **liquid** and only the part of the volume that is **in** the liquid.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- A body is fully or partly in a liquid.

**When does it fail?** The **depth** does not matter for the upthrust, only the volume in the liquid.

**Do not mix it up with.** Density of the **liquid**, volume of the **body part** inside.

**Small example.** $2\times10^{-3}\ \mathrm{m^3}$ of iron in water. Upthrust?

$1000(2\times10^{-3})(10)=20$ N.

**30-second question.** Same volume of wood held under water. Upthrust?

<details><summary>Answer</summary>

Also $20$ N.

</details>

</details>

📖 [Lesson 3: Upthrust: why things get lighter](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) · 🎓 [JM5](./06-iit-jee.md#jm5) [JA6](./06-iit-jee.md#ja6)

---

<a id="5-floating"></a>
## 5. Floating

![5. Floating](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Floating means weight = upthrust:
$$\boxed{\frac{V_{\text{in}}}V=\frac{\rho_{\text{body}}}{\rho_{\text{liquid}}}}$$

| Question | Level |
|---|---|
| ice in water melts | stays |
| ice with a stone inside melts | falls |
| stones from a boat into the water | falls |

**Why?** While floating, a stone displaces water of its own **weight**. On the ground it displaces only its **volume**.

> [!NOTE]
> The upthrust acts at the centre of the displaced liquid. Important for torques.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A body floats freely.

**When does it fail?** Not for a body that is held, tied or lies on the ground.

**Do not mix it up with.** Ratio of the **densities** gives the part **below**, not above.

**Small example.** Wood of $600\ \mathrm{kg/m^3}$ in water. Part above?

$1-0.6=40\%$.

**30-second question.** The same block in a denser liquid. Does it float higher or lower?

<details><summary>Answer</summary>

Higher.

</details>

</details>

📖 [Lesson 4: Floating: finding the balance](./00-learn.md#l4) · ✏️ [B3](./02-solved-numericals.md#b3) [A2](./02-solved-numericals.md#a2) [A4](./02-solved-numericals.md#a4) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="6-flow-and-continuity"></a>
## 6. Flow and continuity

![6. Flow and continuity](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

What goes in must come out:
$$\boxed{A_1v_1=A_2v_2=Q}$$

$Q$ = volume per second.

- narrow: fast, wide: slow
- streamlines never cross
- a falling water jet gets thinner

**Smooth or turbulent?** Reynolds number $Re=\dfrac{\rho vd}\eta$.

NCERT: below about $1000$ smooth, above about $2000$ turbulent, between them unsteady. Other books give other limits (for example $2000$ and $4000$).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- The same flow passes two cross-sections.

**When does it fail?** For gases at high speed the density changes.

**Do not mix it up with.** Radius half: speed **four** times.

**Small example.** $3$ m/s in $6\ \mathrm{cm^2}$, then $2\ \mathrm{cm^2}$. Speed?

$9$ m/s.

**30-second question.** Why does a falling water jet get thinner?

<details><summary>Answer</summary>

It gets faster, and $Av$ stays the same.

</details>

</details>

📖 [Lesson 6: Narrow means fast](./00-learn.md#l6) · ✏️ [B6](./02-solved-numericals.md#b6) [M7](./02-solved-numericals.md#m7) [A15](./02-solved-numericals.md#a15) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA7](./06-iit-jee.md#ja7)

---

<a id="7-bernoulli"></a>
## 7. Bernoulli

![7. Bernoulli](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Energy per volume along a streamline:
$$\boxed{p+\frac12\rho v^2+\rho gh=\text{constant}}$$

**Needs:** steady flow, no compression, no viscosity.

**Venturi meter** (horizontal): $p_1-p_2=\dfrac12\rho(v_2^2-v_1^2)$, together with $A_1v_1=A_2v_2$.

> [!IMPORTANT]
> Choose two points where you know much: a free surface ($p_0$, $v\approx0$) or an open end ($p_0$).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Two points of a steady flow: speed, height and pressure are linked.
- Choose one point where you know most, for example the open surface.

**When does it fail?** Not with strong viscosity, and not across a pump.

**Do not mix it up with.** Fast flow means **low** pressure, not high.

**Small example.** Speed rises from $1$ to $3$ m/s, horizontal. Drop of pressure?

$500(9-1)=4000$ Pa.

**30-second question.** Which equation do you need beside Bernoulli in most pipe problems?

<details><summary>Answer</summary>

Continuity, $A_1v_1=A_2v_2$.

</details>

</details>

📖 [Lesson 7: Bernoulli: energy of flowing water](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [M7](./02-solved-numericals.md#m7) [A5](./02-solved-numericals.md#a5) [A14](./02-solved-numericals.md#a14) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA7](./06-iit-jee.md#ja7)

---

<a id="8-water-from-a-hole"></a>
## 8. Water from a hole

![8. Water from a hole](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{v=\sqrt{2gh}}$$

$h$ = depth of the hole below the surface. The same speed as after a free fall.

Tank on the ground, filled to $H$:
$$x=2\sqrt{h(H-h)}$$

- greatest range $H$ for $h=\dfrac H2$
- $h$ and $H-h$ give the same range

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- A small hole in an open vessel.

**When does it fail?** With another liquid or a piston on top, go back to Bernoulli.

**Do not mix it up with.** $h$ is from the **surface** to the hole. The fall is from the hole to the **ground**.

**Small example.** Hole $20$ cm below the surface. Speed?

$\sqrt{2(10)(0.2)}=2$ m/s.

**30-second question.** Tank $4$ m high: which hole shoots farthest?

<details><summary>Answer</summary>

The one at $2$ m.

</details>

</details>

📖 [Lesson 8: Water from a hole](./00-learn.md#l8) · ✏️ [B7](./02-solved-numericals.md#b7) [M6](./02-solved-numericals.md#m6) [A1](./02-solved-numericals.md#a1) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA9](./06-iit-jee.md#ja9) [JA10](./06-iit-jee.md#ja10)

---

<a id="9-viscosity"></a>
## 9. Viscosity

![9. Viscosity](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Layers of a fluid rub against each other.

$$\boxed{F=\eta A\frac{dv}{dy}}$$

Unit Pa s ($1$ poise $=0.1$ Pa s).

- **liquids:** $\eta$ falls when heated
- **gases:** $\eta$ grows when heated

**Flow through a tube** (Poiseuille), $l$ = length:
$$\boxed{Q=\frac{\pi r^4\Delta p}{8\eta l}}$$

> [!TIP]
> Like an electric resistance: $\Delta p=Q\cdot\dfrac{8\eta l}{\pi r^4}$. In a row: resistances add.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Layers slide on each other: oil film, thin pipes, blood.

**When does it fail?** Poiseuille only for smooth, slow flow.

**Do not mix it up with.** Flow goes with $r^4$, not with the area $r^2$.

**Small example.** Radius twice as large, same pressure. Flow?

$2^4=16$ times.

**30-second question.** Does honey get thicker or thinner when heated?

<details><summary>Answer</summary>

Thinner. For gases it is the other way round.

</details>

</details>

📖 [Lesson 10: Sticky liquids](./00-learn.md#l10) · ✏️ [B10](./02-solved-numericals.md#b10) [B15](./02-solved-numericals.md#b15) [M14](./02-solved-numericals.md#m14) · 🎓 [JA6](./06-iit-jee.md#ja6)

---

<a id="10-stokes-and-terminal-speed"></a>
## 10. Stokes and terminal speed

![10. Stokes and terminal speed](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Small ball, slow motion:
$$F=6\pi\eta rv$$

Weight = upthrust + friction:
$$\boxed{v_t=\frac{2r^2(\rho_s-\rho_f)g}{9\eta}}$$

- $v_t\propto r^2$
- $\rho_s\lt\rho_f$ (bubble): it rises
- $n$ drops join: $R=n^{1/3}r$, speed $n^{2/3}$ times as large

> [!WARNING]
> Stokes' law is wrong for large or fast bodies, for example real raindrops.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- A small ball moves slowly through a liquid until its speed stays constant.

**When does it fail?** Not for large, fast balls (turbulent flow).

**Do not mix it up with.** Use the **difference** of the densities.

**Small example.** Radius three times. Terminal speed?

$3^2=9$ times.

**30-second question.** $8$ equal drops join and fall on. Terminal speed?

<details><summary>Answer</summary>

$R=2r$, so $4$ times.

</details>

</details>

📖 [Lesson 11: Falling through a liquid](./00-learn.md#l11) · ✏️ [B9](./02-solved-numericals.md#b9) [M9](./02-solved-numericals.md#m9) [A13](./02-solved-numericals.md#a13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA1](./06-iit-jee.md#ja1)

---

<a id="11-surface-tension"></a>
## 11. Surface tension

![11. Surface tension](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The surface pulls like a stretched skin:
$$\boxed{T=\frac Fl=\frac{\text{energy}}{\text{area}}}$$

- $1$ N/m $=1000$ dyn/cm
- hot water, soap: smaller $T$

| Body | Surfaces that count |
|---|---|
| drop, bubble in water | $1$ |
| soap bubble, soap film | $2$ |
| wire or ring pulled out | $2$ sides |

**Work** to make new surface: $W=T\thinspace\Delta A$. Soap bubble: $8\pi r^2T$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Clue words: "film", "pull off", "energy of the surface".

**When does it fail?** $T$ is force per **length**, not per area.

**Do not mix it up with.** A soap film has **two** surfaces.

**Small example.** Energy to make $0.1\ \mathrm{m^2}$ soap film, $T=0.03$?

$2(0.1)(0.03)=6\times10^{-3}$ J.

**30-second question.** Why are drops round?

<details><summary>Answer</summary>

The ball has the smallest surface for its volume.

</details>

</details>

📖 [Lesson 12: The skin of water](./00-learn.md#l12) · ✏️ [B14](./02-solved-numericals.md#b14) [M10](./02-solved-numericals.md#m10) [M15](./02-solved-numericals.md#m15) [A11](./02-solved-numericals.md#a11) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2)

---

<a id="12-pressure-in-drops-and-bubble"></a>
## 12. Pressure in drops and bubbles

![12. Pressure in drops and bubbles](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The side where the surface is hollow has the **higher** pressure.

$$\boxed{\text{drop: }\Delta p=\frac{2T}r\qquad\text{soap bubble: }\Delta p=\frac{4T}r}$$

- air bubble in water: $\dfrac{2T}r$, plus $\rho gh$ and $p_0$
- water jet (cylinder): $\dfrac Tr$

**Two connected soap bubbles:** the smaller one has the higher pressure. It gets smaller, the larger one grows.

> [!WARNING]
> Count the surfaces first.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Pressure inside a drop or a bubble.

**When does it fail?** The formulas are for balls. A cylinder has $\dfrac Tr$.

**Do not mix it up with.** Soap bubble in air: $\dfrac{4T}r$. Air bubble in water: $\dfrac{2T}r$.

**Small example.** Soap bubble, $r=2$ cm, $T=0.03$. Excess pressure?

$\dfrac{0.12}{0.02}=6$ Pa.

**30-second question.** A small and a large soap bubble are joined by a tube. Which one shrinks?

<details><summary>Answer</summary>

The small one: its pressure is higher.

</details>

</details>

📖 [Lesson 13: The pressure in a bubble](./00-learn.md#l13) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M13](./02-solved-numericals.md#m13) [A7](./02-solved-numericals.md#a7) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA5](./06-iit-jee.md#ja5)

---

<a id="13-thin-tubes"></a>
## 13. Thin tubes

![13. Thin tubes](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{h=\frac{2T\cos\theta}{\rho gr}}$$

$\theta$ = contact angle, measured **inside** the liquid.

- water in clean glass: $\theta\approx0$, rises
- mercury in glass: $\theta\approx140^\circ$, sinks
- tilted tube: same vertical height
- tube too short: the water does **not** flow over, the surface gets flatter

> [!TIP]
> Just below the curved surface the pressure is $p_0-\dfrac{2T}R$ with $R=\dfrac r{\cos\theta}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A tube is so thin that the surface is curved all across.

**When does it fail?** If the tube is too short, the formula gives too much: the surface gets flatter.

**Do not mix it up with.** Tilted tube: same **vertical** height, longer column.

**Small example.** $r=0.2$ mm, $T=0.07$, water. Height?

$\dfrac{0.14}{10^4(2\times10^{-4})}=7$ cm.

**30-second question.** Half the radius. Height?

<details><summary>Answer</summary>

Twice as high.

</details>

</details>

📖 [Lesson 14: Water climbs in thin tubes](./00-learn.md#l14) · ✏️ [B13](./02-solved-numericals.md#b13) [M12](./02-solved-numericals.md#m12) [A9](./02-solved-numericals.md#a9)

---

<a id="14-accelerated-and-spinning-ves"></a>
## 14. Accelerated and spinning vessels

![14. Accelerated and spinning vessels](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Motion | Result |
|---|---|
| upwards with $a$ | $g\to g+a$ |
| free fall | no pressure from weight, no upthrust |
| sideways with $a$ | slope of the surface $\tan\theta=\dfrac ag$ |
| spinning with $\omega$ | $y=\dfrac{\omega^2r^2}{2g}$ |

The surface of spinning water is a paraboloid. In a cylinder the middle sinks as much as the rim rises (as long as the bottom is covered).

> [!TIP]
> Upthrust points against the effective gravity. A balloon in an accelerating car leans **forwards**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- The vessel moves with an acceleration or spins.

**When does it fail?** At constant velocity nothing changes.

**Do not mix it up with.** Sideways: straight slope. Spinning: a parabola, $\propto r^2$.

**Small example.** A tank brakes with $5\ \mathrm{m/s^2}$. Slope of the surface?

$\tan\theta=\dfrac5{10}$, $27°$, higher in front.

**30-second question.** In free fall, is there an upthrust?

<details><summary>Answer</summary>

No. Without weight no pressure differences.

</details>

</details>

📖 [Lesson 5: Water in a moving vessel](./00-learn.md#l5) · ✏️ [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [A6](./02-solved-numericals.md#a6) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA8](./06-iit-jee.md#ja8)

---

<a id="15-forces-on-walls-and-from-jet"></a>
## 15. Forces on walls and from jets

![15. Forces on walls and from jets](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Upright wall** with height $h$ and width $b$:
$$F=\frac12\rho gh^2b,\qquad\text{acting }\frac h3\text{ above the bottom}$$

**Jet** with area $a$ and speed $v$:
$$\boxed{F=\rho av^2}$$

- push back on a tank with a hole: $2\rho gha$
- against a wall, water runs down along it: $\rho av^2$
- two holes on opposite sides: $2\rho ga\thinspace\Delta h$

> [!NOTE]
> Moving wall: use the relative speed, $\rho a(v-u)^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Force on a wall with changing pressure, or force from a flowing jet.

**When does it fail?** $\rho gha$ is not the push of a jet. It is **twice** as large.

**Do not mix it up with.** Mean pressure for the size of the force, one third of the height for its place.

**Small example.** Jet: $2$ kg/s at $10$ m/s hits a wall and runs down. Force?

$2(10)=20$ N.

**30-second question.** And if the water bounced back with $10$ m/s?

<details><summary>Answer</summary>

$40$ N.

</details>

</details>

📖 [Lesson 9: The push of a jet](./00-learn.md#l9) · ✏️ [M3](./02-solved-numericals.md#m3) [A1](./02-solved-numericals.md#a1)

---

<a id="16-emptying-a-tank"></a>
## 16. Emptying a tank

![16. Emptying a tank](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Tank area $A$, hole $a\ll A$. The level falls:
$$-A\frac{dh}{dt}=a\sqrt{2gh}$$

$$\boxed{t=\frac Aa\sqrt{\frac{2h}g}}$$

- twice as long as with the speed of the start
- from $h_1$ to $h_2$: $\dfrac Aa\sqrt{\dfrac2g}\left(\sqrt{h_1}-\sqrt{h_2}\right)$

**Different shape:** write $A(y)$ and integrate.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- "After which time is it empty".

**When does it fail?** $\dfrac{\text{volume}}{\text{flow at the start}}$ gives only half the time.

**Do not mix it up with.** $A$ is the tank, $a$ the hole.

**Small example.** A tank empties in $60$ s. And if it is filled four times as high?

$t\propto\sqrt h$: $120$ s.

**30-second question.** When is half of the water gone: before or after half of the time?

<details><summary>Answer</summary>

Before. At the start it flows faster.

</details>

</details>

📖 [Lesson 8: Water from a hole](./00-learn.md#l8) · ✏️ [M8](./02-solved-numericals.md#m8) [A15](./02-solved-numericals.md#a15) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA9](./06-iit-jee.md#ja9) [JA10](./06-iit-jee.md#ja10)

---

<a id="17-joining-drops-and-bubbles"></a>
## 17. Joining drops and bubbles

![17. Joining drops and bubbles](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Drops:** the volume stays. $n$ drops with $r$: $R=n^{1/3}r$.
$$\text{set free: }4\pi T(nr^2-R^2)$$

**Soap bubbles** at constant temperature: the amount of gas stays, $\sum pV$.

- in a vacuum: $R^2=r_1^2+r_2^2$
- in air of pressure $p$: $\sum\left(p+\dfrac{4T}r\right)r^3$ is constant

**Shared wall** of two touching bubbles: $\dfrac1R=\dfrac1{r_1}-\dfrac1{r_2}$ ($r_1$ the smaller one).

> [!WARNING]
> Drops: add $r^3$. Bubbles in a vacuum: add $r^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- Several drops or bubbles become one.

**When does it fail?** For bubbles the volumes do **not** add, because the pressure changes.

**Do not mix it up with.** Drops: $\sum r^3$. Soap bubbles in a vacuum: $\sum r^2$.

**Small example.** $8$ drops join. Surface before and after?

$R=2r$: $8r^2\to4r^2$, half.

**30-second question.** Does the large drop get warmer or colder?

<details><summary>Answer</summary>

A little warmer: surface energy becomes heat.

</details>

</details>

📖 [Lesson 12: The skin of water](./00-learn.md#l12), [Lesson 13: The pressure in a bubble](./00-learn.md#l13) · ✏️ [M10](./02-solved-numericals.md#m10) [M11](./02-solved-numericals.md#m11) [A11](./02-solved-numericals.md#a11) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2)

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Pressure, Pascal | [B1](./02-solved-numericals.md#b1--under-water), [B2](./02-solved-numericals.md#b2--hydraulic-lift), [P1](./03-practice.md#p1--swimming-pool), [P2](./03-practice.md#p2--mercury-column), [P4](./03-practice.md#p4--two-pistons) | [M3](./02-solved-numericals.md#m3--force-on-a-dam), [P29](./03-practice.md#p29--water-in-a-lift) | [P44](./03-practice.md#p44--height-of-the-air), [P45](./03-practice.md#p45--lakes-on-titan) |
| U-tube, barometer | [B5](./02-solved-numericals.md#b5--u-tube) | [P42](./03-practice.md#p42--bad-barometer) | [A6](./02-solved-numericals.md#a6--u-tube-in-motion), [A12](./02-solved-numericals.md#a12--tube-out-of-mercury) |
| Upthrust, floating | [B3](./02-solved-numericals.md#b3--iceberg), [B4](./02-solved-numericals.md#b4--weight-under-water), [P3](./03-practice.md#p3--wood), [P5](./03-practice.md#p5--upthrust), [P6](./03-practice.md#p6--lighter-in-water) | [M1](./02-solved-numericals.md#m1--weighed-three-times), [M2](./02-solved-numericals.md#m2--between-two-liquids), [P16](./03-practice.md#p16--melting-ice), [P17](./03-practice.md#p17--ice-with-a-stone), [P19](./03-practice.md#p19--hollow-iron-ball), [P30](./03-practice.md#p30--stone-on-a-string) | [A2](./02-solved-numericals.md#a2--bobbing-cylinder), [A3](./02-solved-numericals.md#a3--ball-falls-into-a-lake), [A4](./02-solved-numericals.md#a4--leaning-plank) |
| Flow, Bernoulli | [B6](./02-solved-numericals.md#b6--narrow-pipe), [B8](./02-solved-numericals.md#b8--bernoulli), [P7](./03-practice.md#p7--flow) | [M7](./02-solved-numericals.md#m7--venturi-meter), [P20](./03-practice.md#p20--wing), [P21](./03-practice.md#p21--speed-of-an-aircraft), [P23](./03-practice.md#p23--pump) | [A8](./02-solved-numericals.md#a8--statements-about-flow), [A14](./02-solved-numericals.md#a14--siphon), [P41](./03-practice.md#p41--spray-bottle) |
| Water from a hole | [B7](./02-solved-numericals.md#b7--hole-in-a-tank), [P8](./03-practice.md#p8--filling-a-bucket), [P9](./03-practice.md#p9--efflux) | [M6](./02-solved-numericals.md#m6--where-does-the-jet-land), [P31](./03-practice.md#p31--range) | [A5](./02-solved-numericals.md#a5--oil-on-water) |
| Viscosity | [B10](./02-solved-numericals.md#b10--sliding-plate), [B15](./02-solved-numericals.md#b15--smooth-or-not), [P15](./03-practice.md#p15--critical-speed) | [M14](./02-solved-numericals.md#m14--narrower-artery), [P25](./03-practice.md#p25--two-tubes-in-a-row) | [P35](./03-practice.md#p35--what-is-true) |
| Terminal speed | [B9](./02-solved-numericals.md#b9--larger-ball), [P14](./03-practice.md#p14--rain) | [M9](./02-solved-numericals.md#m9--steel-ball-in-oil), [P24](./03-practice.md#p24--rising-bubble) | [A13](./02-solved-numericals.md#a13--how-fast-is-terminal-speed-reached), [P43](./03-practice.md#p43--real-raindrop) |
| Surface tension | [B14](./02-solved-numericals.md#b14--blowing-a-bubble), [P11](./03-practice.md#p11--needle-on-water) | [M10](./02-solved-numericals.md#m10--many-drops-become-one), [M15](./02-solved-numericals.md#m15--lifting-a-ring), [P26](./03-practice.md#p26--larger-bubble) | [A10](./02-solved-numericals.md#a10--plates-stick-together), [A11](./02-solved-numericals.md#a11--spraying-water), [P40](./03-practice.md#p40--drop-between-plates) |
| Drops, bubbles | [B11](./02-solved-numericals.md#b11--soap-bubble), [B12](./02-solved-numericals.md#b12--water-drop), [P12](./03-practice.md#p12--half-the-radius) | [M11](./02-solved-numericals.md#m11--two-soap-bubbles), [M13](./02-solved-numericals.md#m13--small-bubble-in-water) | [A7](./02-solved-numericals.md#a7--matching-excess-pressure), [P39](./03-practice.md#p39--measuring-surface-tension) |
| Thin tubes | [B13](./02-solved-numericals.md#b13--thin-tube), [P13](./03-practice.md#p13--mercury-in-glass) | [M12](./02-solved-numericals.md#m12--slanted-and-short-tube), [P27](./03-practice.md#p27--thin-tube-on-the-moon), [P28](./03-practice.md#p28--two-thin-tubes) | [A9](./02-solved-numericals.md#a9--heat-in-a-thin-tube) |
| Moving vessels | [P29](./03-practice.md#p29--water-in-a-lift) | [M4](./02-solved-numericals.md#m4--water-in-a-truck), [M5](./02-solved-numericals.md#m5--spinning-glass) | [A6](./02-solved-numericals.md#a6--u-tube-in-motion), [P38](./03-practice.md#p38--dry-spot-in-the-middle) |
| Jets, emptying | [P22](./03-practice.md#p22--jet-against-a-wall) | [M8](./02-solved-numericals.md#m8--emptying-a-tank), [P22](./03-practice.md#p22--jet-against-a-wall) | [A1](./02-solved-numericals.md#a1--push-from-a-jet), [A15](./02-solved-numericals.md#a15--water-clock), [P32](./03-practice.md#p32--two-holes), [P37](./03-practice.md#p37--half-empty) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> At rest: $p=p_0+\rho gh$, upthrust = weight of the displaced liquid. In flow: $Av$ is constant and $p+\frac12\rho v^2+\rho gh$ is constant, so water leaves a hole with $\sqrt{2gh}$. With friction: $F=\eta A\frac{dv}{dy}$, tube $\propto r^4$, falling ball $v_t\propto r^2$. Surface: drop $\frac{2T}r$, soap bubble $\frac{4T}r$, thin tube $h=\frac{2T\cos\theta}{\rho gr}$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
