# Electromagnetic Waves — Concepts

> **Class 12 · Physics · Chapter 8** — the missing current between the plates, Maxwell's laws, how E and B travel together, speed, energy, pressure of light, and the spectrum from radio to gamma
> **Prerequisites:** capacitor (Chapter 2), Ampère's law (Chapter 4), Faraday's law (Chapter 6), waves $y=A\sin(kx-\omega t)$ (Class 11, Ch 14)
> **JEE weightage:** Medium: one sure question in every JEE Main paper (direction and size of $\vec B$, intensity, spectrum). Easy marks. In Advanced: radiation pressure, energy flow.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [The missing current](#1-the-missing-current)
2. [Ampère–Maxwell](#2-amp-re-maxwell)
3. [Maxwell's four laws](#3-maxwell-s-four-laws)
4. [The wave](#4-the-wave)
5. [Speed](#5-speed)
6. [Reading the equation](#6-reading-the-equation)
7. [Energy and intensity](#7-energy-and-intensity)
8. [Momentum and pressure](#8-momentum-and-pressure)
9. [The spectrum](#9-the-spectrum)
10. [Sources and uses](#10-sources-and-uses)

**Advanced (JEE Main & Advanced depth):**

11. [Point source](#11-point-source)
12. [Force on a charge](#12-force-on-a-charge)
13. [Slanted and partly reflecting](#13-slanted-and-partly-reflectin)
14. [Waves in matter](#14-waves-in-matter)
15. [Energy flow](#15-energy-flow)
16. [🔭 Go deeper: which problem trains which idea](#16-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Electromagnetic Waves concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| a capacitor is being charged, "displacement current" | $i_d=\varepsilon_0A\frac{dE}{dt}$ = wire current | [1](#1-the-missing-current) |
| $B$ between round plates | Ampère with $i_d$: inside $\propto r$, outside $\frac1r$ | [2](#2-amp-re-maxwell) |
| "which law says" | Maxwell's four laws | [3](#3-maxwell-s-four-laws) |
| directions of $\vec E$, $\vec B$ and the way | $\hat E\times\hat B=\hat c$, $E_0=cB_0$ | [4](#4-the-wave) |
| wavelength, frequency, a medium | $v=f\lambda$, $v=\frac cn$, $n=\sqrt{\mu_r\varepsilon_r}$ | [5](#5-speed) |
| a formula with $\sin(kx\pm\omega t)$ | $\lambda=\frac{2\pi}k$; $+$ means backwards | [6](#6-reading-the-equation) |
| W/m², energy density | $I=\frac12\varepsilon_0cE_0^2$ | [7](#7-energy-and-intensity) |
| "push", "force of light" | $\frac Ic$ black, $\frac{2I}c$ mirror | [8](#8-momentum-and-pressure) |
| "order", "which kind of wave" | spectrum | [9](#9-the-spectrum) |
| use, source, photon energy | table; $E=\frac{1240}\lambda$ eV (nm) | [10](#10-sources-and-uses) |
| lamp, Sun, distance | $I=\frac P{4\pi r^2}$ | [11](#11-point-source) |
| a charge in the wave | $F_E=qE$, $\frac{F_B}{F_E}=\frac vc$ | [12](#12-force-on-a-charge) |
| slanted light, ball, "reflects ...%" | $(1+\rho)\frac Ic$, cosine squared | [13](#13-slanted-and-partly-reflectin) |
| $E_0$ and $I$ inside glass | $I=\frac12n\varepsilon_0cE_0^2$ | [14](#14-waves-in-matter) |
| "where does the energy flow" | $S=\frac{EB}{\mu_0}$ | [15](#15-energy-flow) |

</details>

---

<a id="1-the-missing-current"></a>
## 1. The missing current

![1. The missing current](./assets/cards/c1.webp)

🎬 **Moving picture.** The capacitor is charged: the field between the plates grows and makes a magnetic field around itself.

![Moving picture: disp](./assets/anim/disp.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Between the plates no charge moves, but $E$ grows. Maxwell: a changing electric flux makes $\vec B$ like a current.

$$\boxed{i_d=\varepsilon_0\frac{d\Phi_E}{dt}=\varepsilon_0A\frac{dE}{dt}=C\frac{dV}{dt}}$$

While the capacitor is charged: $i_d$ (between the plates) $=i$ (in the wire).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- $E$ between plates changes.

**When does it fail?** No charges cross the gap.

**Do not mix it up with.** $i_d$ in the gap = $i$ in the wire.

**Small example.** Charging current $2$ A?

$i_d=2$ A in all.

**30-second question.** After charging?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 1: The missing current](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [M13](./02-solved-numericals.md#m13) [A14](./02-solved-numericals.md#a14)

---

<a id="2-amp-re-maxwell"></a>
## 2. Ampère–Maxwell

![2. Ampère–Maxwell](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\oint\vec B\cdot d\vec l=\mu_0\left(i+\varepsilon_0\frac{d\Phi_E}{dt}\right)}$$

Round plates of radius $R$:

| Place | $B$ |
|---|---|
| inside, $r\lt R$ | $\frac{\mu_0i}{2\pi}\cdot\frac r{R^2}$ |
| outside, $r\gt R$ | $\frac{\mu_0i}{2\pi r}$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Magnetic field near a charging capacitor.

**When does it fail?** Inside, not the whole $i_d$ counts.

**Do not mix it up with.** Like a thick wire: $B\propto r$, then $\dfrac1r$.

**Small example.** $B$ on the axis?

$0$.

**30-second question.** Where is it greatest?

<details><summary>Answer</summary>

At the edge of the plates.

</details>

</details>

📖 [Lesson 2: The field inside the gap](./00-learn.md#l2) · ✏️ [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [A7](./02-solved-numericals.md#a7)

---

<a id="3-maxwell-s-four-laws"></a>
## 3. Maxwell's four laws

![3. Maxwell's four laws](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Law | Says |
|---|---|
| Gauss, $\vec E$ | charges make $\vec E$ |
| Gauss, $\vec B$ | no single poles: $\oint\vec B\cdot d\vec A=0$ |
| Faraday | changing $\vec B$ makes $\vec E$ |
| Ampère–Maxwell | current **and** changing $\vec E$ make $\vec B$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A question about the meaning of the laws.

**When does it fail?** There is no magnetic charge.

**Do not mix it up with.** Changing $B$ makes $E$. Changing $E$ makes $B$.

**Small example.** Flux of $\vec B$ through a ball?

$0$.

**30-second question.** What sends out waves?

<details><summary>Answer</summary>

Accelerated charges.

</details>

</details>

📖 [Lesson 3: Four laws and a swinging charge](./00-learn.md#l3) · ✏️ [A7](./02-solved-numericals.md#a7)

---

<a id="4-the-wave"></a>
## 4. The wave

![4. The wave](./assets/cards/c4.webp)

🎬 **Moving picture.** E (red) and B (blue) grow and shrink together and run with c.

![Moving picture: wave](./assets/anim/wave.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- source: **accelerated** charge (oscillating: same frequency)
- $\vec E\perp\vec B$, both $\perp$ to the direction: transverse
- **in phase**: largest and zero together
- direction: $\vec E\times\vec B$

$$\boxed{E_0=cB_0,\qquad\vec B=\frac1c\thinspace \hat c\times\vec E}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Two of the three directions are known.

**When does it fail?** $E$ and $B$ are in step, not $90°$ apart in time.

**Do not mix it up with.** $\vec E\times\vec B$ gives the way; $\hat c\times\hat E$ gives $\hat B$.

**Small example.** $\vec E$ along $y$, way along $z$?

$\vec B$ along $-x$.

**30-second question.** $E_0=300$ V/m: $B_0$?

<details><summary>Answer</summary>

$10^{-6}$ T.

</details>

</details>

📖 [Lesson 4: How the wave looks](./00-learn.md#l4) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [A8](./02-solved-numericals.md#a8) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="5-speed"></a>
## 5. Speed

![5. Speed](./assets/cards/c5.webp)

🎬 **Moving picture.** In glass the wave is slower and its wavelength shorter. The frequency stays.

![Moving picture: medium](./assets/anim/medium.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{c=\frac1{\sqrt{\mu_0\varepsilon_0}}=3\times10^8\text{ m/s},\qquad v=\frac cn,\quad n=\sqrt{\mu_r\varepsilon_r}}$$

In matter $f$ stays; $v$ and $\lambda$ become smaller by $n$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Wavelength or a medium.

**When does it fail?** The frequency does **not** change in glass.

**Do not mix it up with.** $v$ and $\lambda$ become smaller by $n$.

**Small example.** $100$ MHz in air?

$3$ m.

**30-second question.** $n=2$, $\lambda=600$ nm outside?

<details><summary>Answer</summary>

$300$ nm inside.

</details>

</details>

📖 [Lesson 5: Fast, and a little slower in glass](./00-learn.md#l5) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) [M6](./02-solved-numericals.md#m6) [M10](./02-solved-numericals.md#m10) [M12](./02-solved-numericals.md#m12) [A9](./02-solved-numericals.md#a9) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4) [JA3](./06-iit-jee.md#ja3)

---

<a id="6-reading-the-equation"></a>
## 6. Reading the equation

![6. Reading the equation](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$E_y=E_0\sin(kx-\omega t)$: $\ \lambda=\frac{2\pi}k$, $f=\frac\omega{2\pi}$, $v=\frac\omega k$.

Sign $-$: to $+x$. Sign $+$: to $-x$. In the bracket stands the direction, in front the field.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- The wave is given as a sine.

**When does it fail?** $kx+\omega t$ runs to **minus** $x$.

**Do not mix it up with.** $k$ stands at the place, $\omega$ at the time. $\dfrac\omega k=v$.

**Small example.** $\sin(2\pi x-\dots)$ (SI)?

$\lambda=1$ m.

**30-second question.** $\omega=3\times10^8$, $k=1$: vacuum?

<details><summary>Answer</summary>

Yes, $v=c$.

</details>

</details>

📖 [Lesson 6: Read the equation](./00-learn.md#l6) · ✏️ [B14](./02-solved-numericals.md#b14) [M5](./02-solved-numericals.md#m5) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA2](./06-iit-jee.md#ja2)

---

<a id="7-energy-and-intensity"></a>
## 7. Energy and intensity

![7. Energy and intensity](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\bar u=\frac12\varepsilon_0E_0^2=\frac{B_0^2}{2\mu_0},\qquad I=\bar u\thinspace c=\frac12\varepsilon_0cE_0^2}$$

Half of the energy is electric, half magnetic.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Intensity, energy, peak field.

**When does it fail?** The mean has a $\dfrac12$.

**Do not mix it up with.** $\bar u$ per volume, $I=\bar u\thinspace c$ per area and second.

**Small example.** $E_0$ doubled?

$I$ four times.

**30-second question.** $E$ and $B$: which carries more energy?

<details><summary>Answer</summary>

Both the same.

</details>

</details>

📖 [Lesson 7: The energy in the wave](./00-learn.md#l7) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M3](./02-solved-numericals.md#m3) [M7](./02-solved-numericals.md#m7) [M11](./02-solved-numericals.md#m11) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7)

---

<a id="8-momentum-and-pressure"></a>
## 8. Momentum and pressure

![8. Momentum and pressure](./assets/cards/c8.webp)

🎬 **Moving picture.** The black plate takes the momentum once, the mirror twice.

![Moving picture: press](./assets/anim/press.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Surface | Momentum for energy $U$ | Pressure |
|---|---|---|
| black | $\frac Uc$ | $\frac Ic$ |
| mirror | $\frac{2U}c$ | $\frac{2I}c$ |

Force $=$ pressure $\times$ area $=\frac Pc$ or $\frac{2P}c$ ($P$ power).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Force or momentum of light.

**When does it fail?** Black: factor $1$. Only a mirror has $2$.

**Do not mix it up with.** Momentum $\dfrac Uc$, force $\dfrac Pc$.

**Small example.** $3$ W on a black plate?

$10^{-8}$ N.

**30-second question.** Is the area needed if the power is given?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 8: Light pushes](./00-learn.md#l8) · ✏️ [B11](./02-solved-numericals.md#b11) [M4](./02-solved-numericals.md#m4) [M9](./02-solved-numericals.md#m9) [A6](./02-solved-numericals.md#a6) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10)

---

<a id="9-the-spectrum"></a>
## 9. The spectrum

![9. The spectrum](./assets/cards/c9.webp)

🎬 **Moving picture.** One slider through the whole spectrum: wavelength, frequency, photon energy.

![Moving picture: spectrum](./assets/anim/spectrum.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Order, long to short: **radio, micro, infrared, visible, ultraviolet, X, gamma**. $\lambda$ falls, $f$ and photon energy $hf$ rise.

$$E_{photon}\text{ in eV}=\frac{1240}{\lambda\text{ in nm}}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Names and order.

**When does it fail?** Long wavelength means **small** energy.

**Do not mix it up with.** Gamma: from nuclei. X: from electrons.

**Small example.** Which is longer: infrared or ultraviolet?

Infrared.

**30-second question.** Speed of all in vacuum?

<details><summary>Answer</summary>

Equal: $c$.

</details>

</details>

📖 [Lesson 9: One family, seven names](./00-learn.md#l9) · ✏️ [B12](./02-solved-numericals.md#b12) [A11](./02-solved-numericals.md#a11)

---

<a id="10-sources-and-uses"></a>
## 10. Sources and uses

![10. Sources and uses](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Wave | $\lambda$ about | Source | Use |
|---|---|---|---|
| radio | $\gt0.1$ m | LC circuit, antenna | radio, TV, phone |
| micro | $1$ mm to $0.1$ m | klystron, magnetron | radar, oven |
| infrared | $700$ nm to $1$ mm | hot bodies, molecules | remote control, heat |
| visible | $400$ to $700$ nm | outer electrons | seeing |
| UV | $1$ to $400$ nm | Sun, arcs, inner to outer electrons | kills germs, eye surgery |
| X | $10^{-3}$ to $1$ nm | fast electrons stopped, inner electrons | bones, crystals |
| gamma | $\lt10^{-3}$ nm | nuclei | cancer treatment |

The borders overlap.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Use, source or photon.

**When does it fail?** Infrared is no "heat ray" only: every band carries energy.

**Do not mix it up with.** Power = number of photons × energy of one.

**Small example.** $1240$ nm?

$1$ eV.

**30-second question.** Radio photons: single ones noticed?

<details><summary>Answer</summary>

No, far too small.

</details>

</details>

📖 [Lesson 9: One family, seven names](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [B15](./02-solved-numericals.md#b15) [M8](./02-solved-numericals.md#m8) [M14](./02-solved-numericals.md#m14) [A15](./02-solved-numericals.md#a15)

---

<a id="11-point-source"></a>
## 11. Point source

![11. Point source](./assets/cards/c11.webp)

🎬 **Moving picture.** The same power on a bigger and bigger sphere.

![Moving picture: ball](./assets/anim/ball.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The power $P$ spreads over a sphere: $I=\frac P{4\pi r^2}$, so $E_0\propto\frac1r$:
$$\boxed{E_0=\frac{\sqrt{60P}}r\quad\text{(SI)}}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A lamp shines to all sides.

**When does it fail?** $4\pi r^2$, not $\pi r^2$.

**Do not mix it up with.** $I\propto\dfrac1{r^2}$, but $E_0\propto\dfrac1r$.

**Small example.** Distance × $3$: $E_0$?

$\dfrac13$.

**30-second question.** And $I$?

<details><summary>Answer</summary>

$\dfrac19$.

</details>

</details>

📖 [Lesson 10: A lamp far away](./00-learn.md#l10) · ✏️ [M3](./02-solved-numericals.md#m3) [M15](./02-solved-numericals.md#m15) [A1](./02-solved-numericals.md#a1) · 🎓 [JM8](./06-iit-jee.md#jm8)

---

<a id="12-force-on-a-charge"></a>
## 12. Force on a charge

![12. Force on a charge](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$F_E=qE$, $F_B=qvB=qE\frac vc$: the magnetic part is smaller by $\frac vc$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A charge or an antenna in the wave.

**When does it fail?** The magnetic push is tiny at small speed.

**Do not mix it up with.** Rod along $\vec E$, coil **across** $\vec B$.

**Small example.** $v=0.1c$: ratio?

$F_B=0.1F_E$.

**30-second question.** Charge at rest?

<details><summary>Answer</summary>

Only $F_E$.

</details>

</details>

📖 [Lesson 12: In matter, and on charges](./00-learn.md#l12) · ✏️ [A2](./02-solved-numericals.md#a2) [A13](./02-solved-numericals.md#a13) · 🎓 [JA3](./06-iit-jee.md#ja3)

---

<a id="13-slanted-and-partly-reflectin"></a>
## 13. Slanted and partly reflecting

![13. Slanted and partly reflecting](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- reflects the part $\rho$: pressure $(1+\rho)\frac Ic$
- mirror, light at angle $\theta$ to the normal: $\frac{2I}c\cos^2\theta$
- black surface, slanted: normal pressure $\frac Ic\cos^2\theta$
- ball of radius $R$, black **or** mirror: force $\frac Ic\pi R^2$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Light falls at an angle or is partly reflected.

**When does it fail?** Also absorbed light pushes.

**Do not mix it up with.** One cosine: less light per area. Second cosine: only the normal part.

**Small example.** $\rho=0.5$?

$1.5\thinspace \dfrac Ic$.

**30-second question.** Mirror at $60°$: part of the straight pressure?

<details><summary>Answer</summary>

$\dfrac14$.

</details>

</details>

📖 [Lesson 11: Slanted light, balls and sails](./00-learn.md#l11) · ✏️ [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) [A5](./02-solved-numericals.md#a5) · 🎓 [JM10](./06-iit-jee.md#jm10)

---

<a id="14-waves-in-matter"></a>
## 14. Waves in matter

![14. Waves in matter](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

($\mu_r=1$) $\ E_0=\frac cnB_0$, $\ I=\frac12n\varepsilon_0cE_0^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Intensity inside a medium.

**When does it fail?** $E_0$ can fall although most light goes in.

**Do not mix it up with.** Same $I$: smaller $E_0$, larger $B_0$.

**Small example.** $n=4$, same $I$?

$E_0$ is half.

**30-second question.** $\dfrac{E_0}{B_0}$ in the medium?

<details><summary>Answer</summary>

$\dfrac cn$.

</details>

</details>

📖 [Lesson 12: In matter, and on charges](./00-learn.md#l12) · ✏️ [M6](./02-solved-numericals.md#m6) [A10](./02-solved-numericals.md#a10) · 🎓 [JA3](./06-iit-jee.md#ja3)

---

<a id="15-energy-flow"></a>
## 15. Energy flow

![15. Energy flow](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\vec S=\frac{\vec E\times\vec B}{\mu_0},\qquad I=\text{mean of }S=\frac{E_0B_0}{2\mu_0}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Direction of energy.

**When does it fail?** It does not run **inside** the wire.

**Do not mix it up with.** $S$ is the same as intensity at one moment.

**Small example.** Wire with resistance: direction of $S$?

Into the wire.

**30-second question.** In a light wave?

<details><summary>Answer</summary>

Along $\hat c$.

</details>

</details>

📖 [Lesson 13: Where the energy flows](./00-learn.md#l13) · ✏️ [A12](./02-solved-numericals.md#a12)

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Missing current | [B1](./02-solved-numericals.md#b1--between-the-plates), [B2](./02-solved-numericals.md#b2--from-the-field), [P1](./03-practice.md#p1--fully-charged), [P2](./03-practice.md#p2--unit) | [M13](./02-solved-numericals.md#m13--charging-over-a-resistor), [P16](./03-practice.md#p16--voltage-rate) | [A7](./02-solved-numericals.md#a7--while-it-is-charged), [A14](./02-solved-numericals.md#a14--a-part-of-it) |
| Ampère–Maxwell | [P3](./03-practice.md#p3--on-the-axis) | [M1](./02-solved-numericals.md#m1--field-between-the-plates), [M2](./02-solved-numericals.md#m2--on-ac), [P17](./03-practice.md#p17--outside) |  |
| Maxwell's laws | [P4](./03-practice.md#p4--no-single-poles) | [P18](./03-practice.md#p18--symmetry) |  |
| The wave | [B5](./02-solved-numericals.md#b5--e-from-b), [B6](./02-solved-numericals.md#b6--size-and-direction-of-b), [P5](./03-practice.md#p5--angle), [P6](./03-practice.md#p6--direction) | [M5](./02-solved-numericals.md#m5--everything-from-e), [P19](./03-practice.md#p19--who-radiates), [P20](./03-practice.md#p20--b-vector) | [A8](./02-solved-numericals.md#a8--slanted-e), [A9](./02-solved-numericals.md#a9--speed-of-light-in-the-kitchen) |
| Speed | [B3](./02-solved-numericals.md#b3--wavelength), [B4](./02-solved-numericals.md#b4--a-radio-band), [B7](./02-solved-numericals.md#b7--into-glass), [B8](./02-solved-numericals.md#b8--from-epsilon), [P7](./03-practice.md#p7--vacuum), [P8](./03-practice.md#p8--into-water) | [M6](./02-solved-numericals.md#m6--which-medium), [M10](./02-solved-numericals.md#m10--under-water), [M12](./02-solved-numericals.md#m12--over-the-satellite), [P21](./03-practice.md#p21--n-from-the-wave), [P22](./03-practice.md#p22--magnetic-too) |  |
| Reading the equation | [B14](./02-solved-numericals.md#b14--read-it), [P9](./03-practice.md#p9--speed-from-numbers) | [P23](./03-practice.md#p23--from-the-bracket), [P24](./03-practice.md#p24--frequency) |  |
| Energy, intensity | [B9](./02-solved-numericals.md#b9--intensity), [B10](./02-solved-numericals.md#b10--energy-density), [P10](./03-practice.md#p10--shares) | [M7](./02-solved-numericals.md#m7--laser), [M11](./02-solved-numericals.md#m11--energy-in-a-beam), [P25](./03-practice.md#p25--twice-e), [P26](./03-practice.md#p26--peak-and-rms) |  |
| Momentum, pressure | [B11](./02-solved-numericals.md#b11--light-pressure), [P11](./03-practice.md#p11--black-or-bright) | [M4](./02-solved-numericals.md#m4--half-an-hour-of-light), [M9](./02-solved-numericals.md#m9--spotlight), [P27](./03-practice.md#p27--force-of-a-lamp) |  |
| Spectrum | [B12](./02-solved-numericals.md#b12--in-order), [B13](./02-solved-numericals.md#b13--photon), [P12](./03-practice.md#p12--longest), [P13](./03-practice.md#p13--photon-energy) | [M8](./02-solved-numericals.md#m8--count-photons), [P28](./03-practice.md#p28--which-band) | [A15](./02-solved-numericals.md#a15--radio-photons) |
| Sources, uses | [B15](./02-solved-numericals.md#b15--who-does-what), [P14](./03-practice.md#p14--warm), [P15](./03-practice.md#p15--layer) | [M14](./02-solved-numericals.md#m14--you-shine), [P29](./03-practice.md#p29--smallest-wavelength), [P30](./03-practice.md#p30--greenhouse) | [A11](./02-solved-numericals.md#a11--match) |
| Point source |  | [M3](./02-solved-numericals.md#m3--a-lamp), [M15](./02-solved-numericals.md#m15--power-of-the-sun) | [A13](./02-solved-numericals.md#a13--two-antennas), [P31](./03-practice.md#p31--farther), [P32](./03-practice.md#p32--field-of-a-bulb), [P33](./03-practice.md#p33--power-of-a-star) |
| Force on a charge |  |  | [A2](./02-solved-numericals.md#a2--electric-and-magnetic-push), [P34](./03-practice.md#p34--small-force), [P35](./03-practice.md#p35--at-rest) |
| Slanted, partly |  |  | [A1](./02-solved-numericals.md#a1--floating-dust), [A3](./02-solved-numericals.md#a3--half-a-mirror), [A4](./02-solved-numericals.md#a4--slanted-mirror), [A5](./02-solved-numericals.md#a5--ball-in-the-light), [A6](./02-solved-numericals.md#a6--solar-sail), [P36](./03-practice.md#p36--third), [P37](./03-practice.md#p37--flat), [P38](./03-practice.md#p38--two-balls), [P39](./03-practice.md#p39--push-on-the-earth) |
| In matter |  |  | [A10](./02-solved-numericals.md#a10--weaker-or-stronger), [P40](./03-practice.md#p40--in-glass), [P41](./03-practice.md#p41--same-e) |
| Energy flow |  |  | [A12](./02-solved-numericals.md#a12--heat-of-a-wire), [P42](./03-practice.md#p42--flow), [P43](./03-practice.md#p43--numbers), [P44](./03-practice.md#p44--resistance-of-space), [P45](./03-practice.md#p45--around-a-battery-wire) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> $i_d=\varepsilon_0\frac{d\Phi_E}{dt}$, equal to the current in the wire. $\vec E\perp\vec B\perp$ direction, in phase, $E_0=cB_0$, direction $\vec E\times\vec B$. $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$, in matter $\frac cn$, $f$ stays. $I=\frac12\varepsilon_0cE_0^2$, half electric, half magnetic. Pressure $\frac Ic$ black, $\frac{2I}c$ mirror. Radio, micro, infrared, visible, UV, X, gamma: $\lambda$ falls. Point source: $E_0=\frac{\sqrt{60P}}r$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
