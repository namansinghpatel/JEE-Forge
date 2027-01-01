# Dual Nature of Radiation & Matter — Concepts

> **Class 12 · Physics · Chapter 11** — light comes in packets, and matter is a wave: photons, work function, Einstein's equation, stopping voltage, the current graph, de Broglie waves and the Davisson-Germer test, then light pressure, charging by light, changing wavelengths and waves in a box
> **Prerequisites:** electromagnetic waves (Chapter 8), voltage and energy in eV (Chapter 2), charge in a magnetic field (Chapter 4), momentum (Class 11, Ch 6)
> **JEE weightage:** High: one or two questions in every JEE Main paper (Einstein's equation, de Broglie wavelength, photons per second). In Advanced: charged sphere, change of wavelengths, light pressure.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Photons](#1-photons)
2. [Work function](#2-work-function)
3. [Einstein's equation](#3-einstein-s-equation)
4. [Stopping voltage](#4-stopping-voltage)
5. [The current graph](#5-the-current-graph)
6. [The straight line](#6-the-straight-line)
7. [Why a wave cannot do it](#7-why-a-wave-cannot-do-it)
8. [Matter waves](#8-matter-waves)
9. [Wavelength from energy](#9-wavelength-from-energy)
10. [Davisson and Germer](#10-davisson-and-germer)

**Advanced (JEE Main & Advanced depth):**

11. [Light pushes](#11-light-pushes)
12. [Catching the electrons](#12-catching-the-electrons)
13. [When the wavelength changes](#13-when-the-wavelength-changes)
14. [Uncertainty and a wave in a box](#14-uncertainty-and-a-wave-in-a)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Dual Nature of Radiation & Matter concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| wavelength or frequency of light | $E=h\nu=\frac{1240}\lambda$ eV (nm), $p=\frac h\lambda$ | [1](#1-photons) |
| "threshold", "which metals" | $\phi=h\nu_0=\frac{1240}{\lambda_0}$ | [2](#2-work-function) |
| fastest electrons | $K_{max}=h\nu-\phi$ | [3](#3-einstein-s-equation) |
| "stopping voltage" | $eV_0=K_{max}$ | [4](#4-stopping-voltage) |
| current, brighter light, lamp further away | number of photons, not their energy | [5](#5-the-current-graph) |
| $V_0$ against $\nu$ | slope $\frac he$, crossing $\nu_0$ | [6](#6-the-straight-line) |
| "why not a wave" | threshold, no delay, $K$ independent of brightness | [7](#7-why-a-wave-cannot-do-it) |
| wavelength of a particle | $\lambda=\frac hp$ | [8](#8-matter-waves) |
| $K$ or accelerating voltage of a particle | $\lambda=\frac h{\sqrt{2mK}}$; electron $\frac{12.27}{\sqrt V}$ Å | [9](#9-wavelength-from-energy) |
| crystal, scattering angle | $2d\sin\theta=\lambda$, angle to the planes | [10](#10-davisson-and-germer) |
| "force", "pressure" of light | $\frac Pc$, mirror $\frac{2P}c$ | [11](#11-light-pushes) |
| magnetic field, collector voltage, lonely ball | $p=eBr$; $K\pm eV$; ball charges up to $V_0$ | [12](#12-catching-the-electrons) |
| speed or field changes the wave | first $p$, then $\lambda$ | [13](#13-when-the-wavelength-changes) |
| "known to be inside", box | $\Delta x\thinspace \Delta p\ge\frac h{4\pi}$; $\frac{n^2h^2}{8mL^2}$ | [14](#14-uncertainty-and-a-wave-in-a) |

</details>

---

<a id="1-photons"></a>
## 1. Photons

![1. Photons](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Light of frequency $\nu$ comes in packets:
$$\boxed{E=h\nu=\frac{hc}\lambda=\frac{1240}{\lambda\text{ in nm}}\ \text{eV}}$$

- momentum $p=\frac h\lambda=\frac Ec$; no charge, no rest mass, speed $c$
- per second from a lamp of power $P$: $N=\frac{P\lambda}{hc}$

Brighter light: **more** photons, not stronger ones.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Light is counted, or one photon is asked.

**When does it fail?** Brighter light: more photons, not stronger ones.

**Do not mix it up with.** $1240$ needs nm and gives eV.

**Small example.** $620$ nm?

$2$ eV.

**30-second question.** Photons per second?

<details><summary>Answer</summary>

Power ÷ energy of one (both in J).

</details>

</details>

📖 [Lesson 1: Light comes in packets](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B7](./02-solved-numericals.md#b7) [M4](./02-solved-numericals.md#m4) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6)

---

<a id="2-work-function"></a>
## 2. Work function

![2. Work function](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\phi$ = smallest energy that frees an electron from the metal.
$$\boxed{\phi=h\nu_0=\frac{hc}{\lambda_0}}$$

| Cs | K | Na | Mo | Cu | Ni | Pt |
|---|---|---|---|---|---|---|
| 2.14 | 2.30 | 2.75 | 4.17 | 4.65 | 5.15 | 5.65 |

(in eV). Ways out: light, heat (thermionic), strong field.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- "Threshold", "which metal".

**When does it fail?** Above $\lambda_0$ nothing happens, however bright.

**Do not mix it up with.** $\nu\gt\nu_0$ is the same as $\lambda\lt\lambda_0$.

**Small example.** $\phi=2.48$ eV?

$\lambda_0=500$ nm.

**30-second question.** Larger $\phi$: $\lambda_0$?

<details><summary>Answer</summary>

Shorter.

</details>

</details>

📖 [Lesson 2: The price of freedom](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B15](./02-solved-numericals.md#b15) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA7](./06-iit-jee.md#ja7)

---

<a id="3-einstein-s-equation"></a>
## 3. Einstein's equation

![3. Einstein's equation](./assets/cards/c3.webp)

🎬 **Moving picture.** Red, green, violet light on the same metal. Only the packet decides.

![Moving picture: photo](./assets/anim/photo.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{h\nu=\phi+K_{max}}$$

One photon, one electron. Light gives electrons only if $\nu\ge\nu_0$, that is $\lambda\le\lambda_0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Energy or speed of the freed electrons.

**When does it fail?** $K$ is not proportional to $\nu$, but to $\nu-\nu_0$.

**Do not mix it up with.** $K_{max}$: only the fastest. Others are slower.

**Small example.** $5$ eV photon, $\phi=3$ eV?

$2$ eV.

**30-second question.** Photon energy doubled: $K$?

<details><summary>Answer</summary>

More than doubled.

</details>

</details>

📖 [Lesson 3: One photon, one electron](./00-learn.md#l3) · ✏️ [B2](./02-solved-numericals.md#b2) [B5](./02-solved-numericals.md#b5) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M13](./02-solved-numericals.md#m13) [A5](./02-solved-numericals.md#a5) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM10](./06-iit-jee.md#jm10)

---

<a id="4-stopping-voltage"></a>
## 4. Stopping voltage

![4. Stopping voltage](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{eV_0=K_{max}=h\nu-\phi}$$

$V_0$ depends on the frequency and the metal, **not** on the brightness.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "Stopping voltage".

**When does it fail?** $V_0$ does not depend on the brightness.

**Do not mix it up with.** $K$ in eV has the same number as $V_0$ in V.

**Small example.** $V_0=0.8$ V?

$K_{max}=0.8$ eV.

**30-second question.** At $V_0$ the current is?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 4: Stop them](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2)

---

<a id="5-the-current-graph"></a>
## 5. The current graph

![5. The current graph](./assets/cards/c5.webp)

🎬 **Moving picture.** The voltage is turned against the electrons. Slow ones turn back first.

![Moving picture: cell](./assets/anim/cell.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- strong plus: all electrons are collected: saturation current $\propto$ photons per second
- $V=0$: already a current; $-V_0$: nothing

| Change | Saturation current | $V_0$ |
|---|---|---|
| more photons per second | larger | same |
| larger $\nu$, same number of photons | same | larger |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Current against voltage.

**When does it fail?** A higher voltage does not free more electrons.

**Do not mix it up with.** **Brightness** → current. **Colour** → $V_0$.

**Small example.** Same colour, half as bright?

Half the current, same $V_0$.

**30-second question.** Distance × $2$ from a small lamp?

<details><summary>Answer</summary>

$\dfrac14$ of the current.

</details>

</details>

📖 [Lesson 5: Read the graph](./00-learn.md#l5) · ✏️ [B13](./02-solved-numericals.md#b13) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) · 🎓 [JM8](./06-iit-jee.md#jm8)

---

<a id="6-the-straight-line"></a>
## 6. The straight line

![6. The straight line](./assets/cards/c6.webp)

🎬 **Moving picture.** The frequency grows. The stopping voltage climbs along a straight line.

![Moving picture: line](./assets/anim/line.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{V_0=\frac he\thinspace \nu-\frac\phi e}$$

Slope $\frac he$: the same for **all** metals. Cuts the axis at $\nu_0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- $V_0$ or $K$ drawn against $\nu$.

**When does it fail?** The slope is the same for **all** metals.

**Do not mix it up with.** Crossing on the $\nu$ axis: $\nu_0$. On the $V$ axis: $-\dfrac\phi e$.

**Small example.** $K$ against $\nu$: slope?

$h$.

**30-second question.** Two metals: how do the lines lie?

<details><summary>Answer</summary>

Parallel.

</details>

</details>

📖 [Lesson 6: The straight line](./00-learn.md#l6) · ✏️ [B14](./02-solved-numericals.md#b14) [M12](./02-solved-numericals.md#m12) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2) [JA3](./06-iit-jee.md#ja3)

---

<a id="7-why-a-wave-cannot-do-it"></a>
## 7. Why a wave cannot do it

![7. Why a wave cannot do it](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Observed | A wave would say |
|---|---|
| threshold $\nu_0$ | enough brightness always works |
| $K_{max}$ depends on $\nu$ | on the brightness |
| no waiting ($10^{-9}$ s) | minutes to hours of waiting |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A question about the meaning.

**When does it fail?** A wave would need time to bring the energy.

**Do not mix it up with.** Wave: brightness decides. Photon: frequency decides.

**Small example.** Weak blue light, strong red light: who frees electrons?

The blue one (if $\nu\gt\nu_0$).

**30-second question.** Delay?

<details><summary>Answer</summary>

Practically none.

</details>

</details>

📖 [Lesson 3: One photon, one electron](./00-learn.md#l3) · ✏️ [B13](./02-solved-numericals.md#b13) [B15](./02-solved-numericals.md#b15) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM10](./06-iit-jee.md#jm10)

---

<a id="8-matter-waves"></a>
## 8. Matter waves

![8. Matter waves](./assets/cards/c8.webp)

🎬 **Moving picture.** More volt, faster electron, shorter wave.

![Moving picture: matter](./assets/anim/matter.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lambda=\frac hp=\frac h{mv}}$$

Every moving thing. For a ball $10^{-34}$ m: never seen. For slow electrons: size of an atom.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- A moving body has a wavelength.

**When does it fail?** $\lambda=\dfrac h{mv}$, not $\dfrac c\nu$.

**Do not mix it up with.** Same $\lambda$ means same **momentum**, not same energy.

**Small example.** $p$ doubled?

$\lambda$ half.

**30-second question.** Why no wave of a ball?

<details><summary>Answer</summary>

$\lambda$ is far too small.

</details>

</details>

📖 [Lesson 7: Matter is a wave](./00-learn.md#l7) · ✏️ [B10](./02-solved-numericals.md#b10) [B12](./02-solved-numericals.md#b12) [M10](./02-solved-numericals.md#m10) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM9](./06-iit-jee.md#jm9) [JA6](./06-iit-jee.md#ja6)

---

<a id="9-wavelength-from-energy"></a>
## 9. Wavelength from energy

![9. Wavelength from energy](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\lambda=\frac h{\sqrt{2mK}}=\frac h{\sqrt{2mqV}}}$$

- electron: $\lambda=\frac{12.27}{\sqrt V}$ Å $=\frac{1.227}{\sqrt V}$ nm
- gas at $T$: $\lambda=\frac h{\sqrt{3mkT}}$
- same $K$: $\lambda\propto\frac1{\sqrt m}$; same speed: $\propto\frac1m$; same $p$: equal

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Energy or voltage is given.

**When does it fail?** Root: $K\times4$ gives $\dfrac\lambda2$.

**Do not mix it up with.** Same voltage: $\lambda\propto\dfrac1{\sqrt{mq}}$. Same $K$: $\dfrac1{\sqrt m}$.

**Small example.** Electron, $150$ V?

$1.0$ Å.

**30-second question.** Thermal: $K=$?

<details><summary>Answer</summary>

$\dfrac32kT$.

</details>

</details>

📖 [Lesson 8: From volt to wavelength](./00-learn.md#l8) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [B11](./02-solved-numericals.md#b11) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [M11](./02-solved-numericals.md#m11) [A14](./02-solved-numericals.md#a14) · 🎓 [JM5](./06-iit-jee.md#jm5) [JA5](./06-iit-jee.md#ja5) [JA9](./06-iit-jee.md#ja9)

---

<a id="10-davisson-and-germer"></a>
## 10. Davisson and Germer

![10. Davisson and Germer](./assets/cards/c10.webp)

🎬 **Moving picture.** The detector walks around the crystal and finds a peak at 50°.

![Moving picture: dg](./assets/anim/dg.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Electrons of $54$ V on nickel: strong peak at the scattering angle $50^\circ$. Bragg uses the angle to the **planes**: $\theta=\frac{180^\circ-50^\circ}2=65^\circ$:
$$\lambda=2d\sin65^\circ=0.165\text{ nm},\qquad\frac{1.227}{\sqrt{54}}=0.167\text{ nm}$$

Electrons are waves.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Electrons meet a crystal.

**When does it fail?** The scattering angle is not the Bragg angle.

**Do not mix it up with.** $\theta=\dfrac{180°-\varphi}2$.

**Small example.** $\varphi=60°$?

$\theta=60°$.

**30-second question.** What did it prove?

<details><summary>Answer</summary>

Electrons are waves.

</details>

</details>

📖 [Lesson 9: The proof](./00-learn.md#l9) · ✏️ [M15](./02-solved-numericals.md#m15)

---

<a id="11-light-pushes"></a>
## 11. Light pushes

![11. Light pushes](./assets/cards/c11.webp)

🎬 **Moving picture.** The same light on a black cart and on a mirror.

![Moving picture: push](./assets/anim/push.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{F=\frac Pc\ \text{(absorbed)},\qquad F=\frac{2P}c\ \text{(mirror)}}$$

Pressure $\frac Ic$ and $\frac{2I}c$. Mirror tilted by $\theta$: $\frac{2I}c\cos^2\theta$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Light gives momentum.

**When does it fail?** The mirror feels **twice** the push.

**Do not mix it up with.** Pressure: per area. Force: whole power.

**Small example.** $3\times10^8$ W on black?

$1$ N.

**30-second question.** Tilted mirror?

<details><summary>Answer</summary>

$\cos^2\theta$.

</details>

</details>

📖 [Lesson 10: Light pushes](./00-learn.md#l10) · ✏️ [A1](./02-solved-numericals.md#a1) [A11](./02-solved-numericals.md#a11) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA4](./06-iit-jee.md#ja4) [JA8](./06-iit-jee.md#ja8)

---

<a id="12-catching-the-electrons"></a>
## 12. Catching the electrons

![12. Catching the electrons](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- metal ball alone: it charges up until its potential is $V_0$: then no more leave
- field $E$ against them: they come as far as $\frac{V_0}E$
- magnetic field: $r_{max}=\frac{\sqrt{2mK_{max}}}{eB}$
- current: $i=\eta\thinspace \frac{P}{h\nu/e}$ ($\eta$ = electrons per photon)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- What happens **after** the electron left.

**When does it fail?** A lonely ball does not give electrons for ever.

**Do not mix it up with.** $+V$ adds energy, $-V$ takes it away.

**Small example.** $K_{max}=2$ eV: ball potential at the end?

$2$ V.

**30-second question.** Circle in $B$: $K$?

<details><summary>Answer</summary>

$\dfrac{(eBr)^2}{2m}$.

</details>

</details>

📖 [Lesson 11: Catch them, bend them](./00-learn.md#l11) · ✏️ [M14](./02-solved-numericals.md#m14) [A2](./02-solved-numericals.md#a2) [A4](./02-solved-numericals.md#a4) [A12](./02-solved-numericals.md#a12) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA7](./06-iit-jee.md#ja7) [JA8](./06-iit-jee.md#ja8)

---

<a id="13-when-the-wavelength-changes"></a>
## 13. When the wavelength changes

![13. When the wavelength changes](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\lambda=\frac hp$, so follow $p$ (as an arrow):

- along a field: $\lambda=\frac{\lambda_0}{1+\frac{eEt}{mv_0}}$; across: $\frac{\lambda_0}{\sqrt{1+\left(\frac{eEt}{mv_0}\right)^2}}$
- breaking apart at rest: equal $p$, equal $\lambda$
- close to $c$: $pc=\sqrt{K^2+2Kmc^2}$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Fields, collisions, decay with $\lambda$.

**When does it fail?** Do not add wavelengths. Add momenta.

**Do not mix it up with.** Along: $p$ adds. Across: Pythagoras.

**Small example.** $p$: $3$ and $4$ at right angles?

$5$.

**30-second question.** Decay at rest: $\lambda$ of two parts?

<details><summary>Answer</summary>

Equal.

</details>

</details>

📖 [Lesson 12: When the wave changes](./00-learn.md#l12) · ✏️ [A3](./02-solved-numericals.md#a3) [A6](./02-solved-numericals.md#a6) [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JM9](./06-iit-jee.md#jm9)

---

<a id="14-uncertainty-and-a-wave-in-a"></a>
## 14. Uncertainty and a wave in a box

![14. Uncertainty and a wave in a box](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta x\thinspace \Delta p\ge\frac h{4\pi}}$$

Between two walls only whole half waves fit, $L=\frac{n\lambda}2$:
$$E_n=\frac{n^2h^2}{8mL^2}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- A particle is shut in.

**When does it fail?** It cannot be at rest: lowest energy is not $0$.

**Do not mix it up with.** Small box: **large** energy.

**Small example.** $L$ doubled?

$E_1$ is a quarter.

**30-second question.** $n=2$: energy?

<details><summary>Answer</summary>

$4E_1$.

</details>

</details>

📖 [Lesson 13: A wave in a box](./00-learn.md#l13) · ✏️ [A10](./02-solved-numericals.md#a10) [A13](./02-solved-numericals.md#a13)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Photons | [B1](./02-solved-numericals.md#b1--one-photon), [B7](./02-solved-numericals.md#b7--laser), [P1](./03-practice.md#p1--orange), [P2](./03-practice.md#p2--backwards), [P3](./03-practice.md#p3--push-of-a-photon), [P12](./03-practice.md#p12--at-rest), [P15](./03-practice.md#p15--dimension) | [M4](./02-solved-numericals.md#m4--sodium-lamp), [P18](./03-practice.md#p18--photon-stream) |  |
| Work function | [B3](./02-solved-numericals.md#b3--threshold-wavelength), [B4](./02-solved-numericals.md#b4--threshold-frequency), [B15](./02-solved-numericals.md#b15--which-metals), [P4](./03-practice.md#p4--frequency), [P5](./03-practice.md#p5--enough) |  |  |
| Einstein | [B2](./02-solved-numericals.md#b2--first-einstein), [B5](./02-solved-numericals.md#b5--caesium), [P6](./03-practice.md#p6--rest) | [M3](./02-solved-numericals.md#m3--speeds), [M13](./02-solved-numericals.md#m13--mixed-light), [P17](./03-practice.md#p17--equal-parts), [P19](./03-practice.md#p19--double-frequency), [P25](./03-practice.md#p25--two-lights) |  |
| Stopping voltage | [B6](./02-solved-numericals.md#b6--from-volt-to-joule) | [M1](./02-solved-numericals.md#m1--two-colours), [M2](./02-solved-numericals.md#m2--twice-the-wavelength), [M14](./02-solved-numericals.md#m14--at-the-collector), [P16](./03-practice.md#p16--ultraviolet) | [A5](./02-solved-numericals.md#a5--double-speed) |
| Current graph | [B13](./02-solved-numericals.md#b13--twice-as-bright), [P7](./03-practice.md#p7--brighter) | [M5](./02-solved-numericals.md#m5--how-much-current), [M6](./02-solved-numericals.md#m6--lamp-further-away), [P26](./03-practice.md#p26--counting) |  |
| Straight line | [B14](./02-solved-numericals.md#b14--millikan), [P8](./03-practice.md#p8--slope) | [M12](./02-solved-numericals.md#m12--from-the-graph), [P27](./03-practice.md#p27--two-metals), [P30](./03-practice.md#p30--half-a-volt-more) |  |
| Matter waves | [B10](./02-solved-numericals.md#b10--bullet), [B12](./02-solved-numericals.md#b12--both-1-nm), [P11](./03-practice.md#p11--proton), [P13](./03-practice.md#p13--same-push), [P14](./03-practice.md#p14--speed) | [M10](./02-solved-numericals.md#m10--same-wavelength), [P24](./03-practice.md#p24--same-speed) |  |
| Wavelength from energy | [B8](./02-solved-numericals.md#b8--electron-100-v), [B9](./02-solved-numericals.md#b9--electron-54-v), [B11](./02-solved-numericals.md#b11--same-energy), [P9](./03-practice.md#p9--150-volt), [P10](./03-practice.md#p10--400-volt) | [M7](./02-solved-numericals.md#m7--proton-and-alpha), [M8](./02-solved-numericals.md#m8--thermal-neutron), [M9](./02-solved-numericals.md#m9--sixteen-times), [M11](./02-solved-numericals.md#m11--same-energy-light-and-matter), [P20](./03-practice.md#p20--four-times), [P21](./03-practice.md#p21--deuteron), [P22](./03-practice.md#p22--which-voltage), [P23](./03-practice.md#p23--hot-gas), [P28](./03-practice.md#p28--longer-wave) |  |
| Davisson, Germer |  | [M15](./02-solved-numericals.md#m15--crystal-test), [P29](./03-practice.md#p29--bragg-angle) |  |
| Light pushes |  |  | [A1](./02-solved-numericals.md#a1--pressure-of-sunlight), [A11](./02-solved-numericals.md#a11--floating-mirror), [A15](./02-solved-numericals.md#a15--tilted-mirror), [P31](./03-practice.md#p31--black-plate), [P32](./03-practice.md#p32--mirror), [P41](./03-practice.md#p41--recoil) |
| Catching |  |  | [A2](./02-solved-numericals.md#a2--silver-ball), [A4](./02-solved-numericals.md#a4--circle-in-a-field), [A12](./02-solved-numericals.md#a12--the-complete-ball), [P33](./03-practice.md#p33--lonely-ball), [P34](./03-practice.md#p34--radius), [P35](./03-practice.md#p35--how-far), [P36](./03-practice.md#p36--perfect-cell), [P45](./03-practice.md#p45--light-from-hydrogen) |
| Changing wavelength |  |  | [A3](./02-solved-numericals.md#a3--small-changes), [A6](./02-solved-numericals.md#a6--wave-in-a-field-along), [A7](./02-solved-numericals.md#a7--wave-in-a-field-across), [A8](./02-solved-numericals.md#a8--two-become-one), [A9](./02-solved-numericals.md#a9--one-becomes-two), [A14](./02-solved-numericals.md#a14--fast-electron), [P40](./03-practice.md#p40--more-speed), [P42](./03-practice.md#p42--broken), [P43](./03-practice.md#p43--three-and-four), [P44](./03-practice.md#p44--one-moment) |
| Uncertainty, box |  |  | [A10](./02-solved-numericals.md#a10--electron-in-a-box), [A13](./02-solved-numericals.md#a13--how-sharp), [P37](./03-practice.md#p37--third-state), [P38](./03-practice.md#p38--energy-ratio), [P39](./03-practice.md#p39--tighter) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $E=\frac{1240}{\lambda(\text{nm})}$ eV. $h\nu=\phi+K_{max}$, $K_{max}=eV_0$. Brightness: number of electrons; frequency: their energy. $\lambda=\frac hp=\frac h{\sqrt{2mqV}}$; electron $\frac{12.27}{\sqrt V}$ Å. Light pushes with $\frac Pc$ or $\frac{2P}c$. A lonely ball charges up to $V_0$. Box: $L=\frac{n\lambda}2$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
