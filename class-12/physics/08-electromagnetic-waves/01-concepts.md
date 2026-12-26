# Electromagnetic Waves — Concepts

> **Class 12 · Physics · Chapter 8** — the missing current between the plates, Maxwell's laws, how E and B travel together, speed, energy, pressure of light, and the spectrum from radio to gamma
> **Prerequisites:** capacitor (Chapter 2), Ampère's law (Chapter 4), Faraday's law (Chapter 6), waves $y=A\sin(kx-\omega t)$ (Class 11, Ch 14)
> **JEE weightage:** Medium: one sure question in every JEE Main paper (direction and size of $\vec B$, intensity, spectrum). Easy marks. In Advanced: radiation pressure, energy flow.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

---

<a id="6-reading-the-equation"></a>
## 6. Reading the equation

![6. Reading the equation](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$E_y=E_0\sin(kx-\omega t)$: $\ \lambda=\frac{2\pi}k$, $f=\frac\omega{2\pi}$, $v=\frac\omega k$.

Sign $-$: to $+x$. Sign $+$: to $-x$. In the bracket stands the direction, in front the field.

</details>

---

<a id="7-energy-and-intensity"></a>
## 7. Energy and intensity

![7. Energy and intensity](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\bar u=\frac12\varepsilon_0E_0^2=\frac{B_0^2}{2\mu_0},\qquad I=\bar u\thinspace c=\frac12\varepsilon_0cE_0^2}$$

Half of the energy is electric, half magnetic.

</details>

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

---

<a id="12-force-on-a-charge"></a>
## 12. Force on a charge

![12. Force on a charge](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$F_E=qE$, $F_B=qvB=qE\frac vc$: the magnetic part is smaller by $\frac vc$.

</details>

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

---

<a id="14-waves-in-matter"></a>
## 14. Waves in matter

![14. Waves in matter](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

($\mu_r=1$) $\ E_0=\frac cnB_0$, $\ I=\frac12n\varepsilon_0cE_0^2$.

</details>

---

<a id="15-energy-flow"></a>
## 15. Energy flow

![15. Energy flow](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\vec S=\frac{\vec E\times\vec B}{\mu_0},\qquad I=\text{mean of }S=\frac{E_0B_0}{2\mu_0}$$

</details>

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
