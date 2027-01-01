# Structure of Atom — Concepts

> **Class 11 · Chemistry · Chapter 2** — atomic models, photons, Bohr's atom, matter waves, orbitals, electronic configuration
> **Prerequisites:** [Mole Concept](../01-mole-concept/01-concepts.md), powers of ten
> **JEE weightage:** Very high. Bohr's model, photoelectric effect, quantum numbers and configurations are asked every year.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Inside the atom: the discoveries](#1-discoveries)
2. [Light and photons](#2-light)
3. [Bohr's atom](#3-bohr)
4. [The hydrogen spectrum](#4-spectrum)
5. [Matter waves and uncertainty](#5-waves)
6. [The four quantum numbers](#6-quantum-numbers)
7. [Shapes of orbitals and nodes](#7-shapes)
8. [Filling the orbitals](#8-filling)

**Advanced (JEE Main & Advanced depth):**

9. [Photoelectric effect: graphs and numbers](#9-photoelectric)
10. [Bohr's atom in depth](#10-bohr-advanced)
11. [Reading the graphs of orbitals](#11-graphs)
12. [Exchange energy, exceptions and magnetism](#12-exchange)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Structure of Atom concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "how many protons, neutrons, electrons", ions | $Z$, $A-Z$, charge | [1](#1-discoveries) |
| wavelength or frequency of light, energy of a photon | $E=\frac{1240}{\lambda}$ eV ($\lambda$ in nm) | [2](#2-light) |
| one electron, "orbit", "energy of the level" | Bohr: $-13.6\frac{Z^2}{n^2}$ | [3](#3-bohr) |
| "series", "line", "jump" | difference of two levels | [4](#4-spectrum) |
| "wavelength of an electron", "uncertainty" | $\lambda=\frac hp$; $\Delta x\thinspace \Delta p\ge\frac h{4\pi}$ | [5](#5-waves) |
| $(n,l,m_l,m_s)$, "how many electrons can have" | rules, then count orbitals | [6](#6-quantum-numbers) |
| "nodes", shape of an orbital | angular $l$, radial $n-l-1$ | [7](#7-shapes) |
| configuration of an atom or ion | $(n+l)$ rule; ions lose $4s$ first | [8](#8-filling) |
| "work function", "stopping potential", "threshold" | $h\nu=W_0+K$ | [9](#9-photoelectric) |
| $K$ and $U$ in an orbit, another mass, unknown ion | scaling with $Z$, $n$, $m$ | [10](#10-bohr-advanced) |
| $\psi$ or $r^2\psi^2$ is given | node: $\psi=0$; most likely: derivative zero | [11](#11-graphs) |
| "unpaired electrons", "magnetic moment", Cr, Cu | $\sqrt{n(n+2)}$, exchange | [12](#12-exchange) |

</details>

---

<a id="1-discoveries"></a>
## 1. Inside the atom: the discoveries

![1. Inside the atom: the discoveries](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Particle | Charge | Mass | Found by |
|---|---|---|---|
| Electron | $-1.6\times10^{-19}$ C | $9.1\times10^{-31}$ kg | Thomson, $1897$ (cathode rays) |
| Proton | $+1.6\times10^{-19}$ C | $1.673\times10^{-27}$ kg | Rutherford, $1919$ |
| Neutron | $0$ | $1.675\times10^{-27}$ kg | Chadwick, $1932$ |

Thomson measured $\dfrac em$ of the electron. Millikan's oil drops gave its charge $e$. Together they give its mass.

**Rutherford's gold foil:** most $\alpha$ particles went straight through, a few were bent, about $1$ in $20000$ came back. So the atom is mostly **empty**, with a tiny, heavy, positive **nucleus** ($10^{-15}$ m in an atom of $10^{-10}$ m).

**What his model could not explain:** a circling electron should radiate energy and fall into the nucleus. It also could not explain line spectra.

| Word | Same | Different | Example |
|---|---|---|---|
| Isotopes | $Z$ | $A$ | $\mathrm{^{12}C}$, $\mathrm{^{14}C}$ |
| Isobars | $A$ | $Z$ | $\mathrm{^{14}C}$, $\mathrm{^{14}N}$ |
| Isotones | neutrons | $Z$ | $\mathrm{^{14}C}$, $\mathrm{^{16}O}$ |
| Isoelectronic | electrons | $Z$ | $\mathrm{O^{2-}}$, Ne, $\mathrm{Mg^{2+}}$ |

> [!NOTE]
> Goldstein saw positive "canal rays" in $1886$, long before the proton was named. Those rays were positive ions of the **gas** in the tube. Cathode rays are the same for every gas.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Particles of an atom or an ion are counted.

**When does it fail?** The mass number is not the atomic mass from the periodic table.

**Do not mix it up with.** Positive ion: electrons are **missing**. Negative ion: **extra** electrons.

**Small example.** $\mathrm{^{19}_{9}F^-}$: count.

$9$ protons, $10$ neutrons, $10$ electrons.

**30-second question.** Two atoms, same $Z$, different $A$. What are they?

<details><summary>Answer</summary>

Isotopes.

</details>

</details>

📖 [Lesson 1: The atom is nearly empty](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [M14](./02-solved-numericals.md#m14)

---

<a id="2-light"></a>
## 2. Light and photons

![2. Light and photons](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Light is a wave: $c = \nu\lambda$, with $c = 3\times10^8$ m/s. The wavenumber is $\bar\nu = \dfrac1\lambda$.

Radio → micro → infrared → **visible ($400$–$750$ nm)** → ultraviolet → X → $\gamma$: the wavelength falls, the energy rises.

**Light also comes in packets, called photons (Planck, Einstein):**
$$\boxed{E = h\nu = \frac{hc}{\lambda} \qquad E(\text{eV}) = \frac{1240}{\lambda(\text{nm})}}$$

**Photoelectric effect:** light ejects electrons from a metal only above a **threshold frequency** $\nu_0$:
$$h\nu = W_0+K_{max} \qquad W_0 = h\nu_0$$

| Change | Effect |
|---|---|
| more intensity (above $\nu_0$) | **more** electrons, same energy |
| higher frequency | electrons with **more energy** |
| below $\nu_0$ | none, however bright the light |

> [!IMPORTANT]
> One photon gives its whole energy to **one** electron. This is why colour matters and brightness does not.

> [!TIP]
> Learn $hc = 1240$ eV nm. It turns most problems into one division.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Light is given by wavelength, frequency or energy.

**When does it fail?** $1240$ works only with nm and eV.

**Do not mix it up with.** Long wavelength means **small** energy.

**Small example.** $310$ nm. Energy of a photon?

$\dfrac{1240}{310}=4$ eV.

**30-second question.** Red or blue: whose photons have more energy?

<details><summary>Answer</summary>

Blue.

</details>

</details>

📖 [Lesson 2: Light comes in portions](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M12](./02-solved-numericals.md#m12) [A12](./02-solved-numericals.md#a12)

---

<a id="3-bohr"></a>
## 3. Bohr's atom

![3. Bohr's atom](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Bohr's ideas ($1913$):** the electron moves only in certain orbits, without radiating. In them
$$mvr = \frac{nh}{2\pi} \qquad n = 1, 2, 3, \ldots$$

Light is sent out or absorbed only in a jump between two orbits: $h\nu = \lvert E_2-E_1\rvert$.

**For one electron and nuclear charge** $Z$ **(H,** $\mathrm{He^+}$**,** $\mathrm{Li^{2+}}$**):**
$$\boxed{E_n = -13.6\frac{Z^2}{n^2}\ \text{eV} \qquad r_n = 0.529\frac{n^2}{Z}\ \text{Å} \qquad v_n = 2.18\times10^6\frac Zn\ \text{m/s}}$$

- $E = 0$ is a free electron at rest. Negative means **bound**.
- The levels crowd together as $n$ grows: $-13.6,\ -3.4,\ -1.51,\ -0.85$ eV for hydrogen.
- **Ionisation energy** from the ground state: $13.6Z^2$ eV.

> [!WARNING]
> These formulas are for **one-electron** species only. They fail for He, Li and all others.

> [!NOTE]
> Bohr's model also cannot explain the fine splitting of lines, the effect of a magnetic field (Zeeman) or of an electric field (Stark), nor why atoms form bonds.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Exactly **one** electron: H, $\mathrm{He^+}$, $\mathrm{Li^{2+}}$.

**When does it fail?** Not for He or other atoms with several electrons.

**Do not mix it up with.** Energy $\propto\dfrac{Z^2}{n^2}$, radius $\propto\dfrac{n^2}Z$, speed $\propto\dfrac Zn$.

**Small example.** $\mathrm{He^+}$, $n=2$. Energy?

$-13.6\cdot\dfrac44=-13.6$ eV.

**30-second question.** Why is the energy negative?

<details><summary>Answer</summary>

The electron is bound. You must pay to set it free.

</details>

</details>

📖 [Lesson 4: A ladder of energies](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M11](./02-solved-numericals.md#m11) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5)

---

<a id="4-spectrum"></a>
## 4. The hydrogen spectrum

![4. The hydrogen spectrum](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A hot gas gives **separate lines**, not a rainbow. Each line is one jump:
$$\boxed{\frac1\lambda = RZ^2\left(\frac1{n_1^2}-\frac1{n_2^2}\right) \qquad R = 1.097\times10^7\ \mathrm{m^{-1}}}$$

| Series | Ends at $n_1$ | Region |
|---|---|---|
| Lyman | $1$ | ultraviolet |
| Balmer | $2$ | visible (its limit is in the near ultraviolet) |
| Paschen | $3$ | infrared |
| Brackett | $4$ | infrared |
| Pfund | $5$ | infrared |

- **First line** of a series ($n_2 = n_1+1$): longest wavelength.
- **Series limit** ($n_2 = \infty$): shortest wavelength, $\lambda = \dfrac{n_1^2}{RZ^2}$.
- **Number of lines** from level $n$ down to $1$, for many atoms: $\dfrac{n(n-1)}2$. Down to $n_1$: use $\dfrac{(n-n_1)(n-n_1+1)}2$.

> [!TIP]
> The visible hydrogen lines are $656$ (red), $486$ (blue-green), $434$ and $410$ nm (violet).

> [!WARNING]
> **Emission** is a jump down, **absorption** a jump up. Cold hydrogen is in $n = 1$, so it absorbs only Lyman lines.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Clue words: "line", "Lyman", "Balmer", "emits".

**When does it fail?** $\dfrac{n(n-1)}2$ counts the lines of **many** atoms.

**Do not mix it up with.** Shortest wavelength: from $\infty$. Longest: from the next level.

**Small example.** Energy of $2\to1$ in hydrogen?

$13.6-3.4=10.2$ eV.

**30-second question.** Which series is visible?

<details><summary>Answer</summary>

Balmer (to $n=2$).

</details>

</details>

📖 [Lesson 5: Reading the lines](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M5](./02-solved-numericals.md#m5) · 🎓 [JA2](./06-iit-jee.md#ja2)

---

<a id="5-waves"></a>
## 5. Matter waves and uncertainty

![5. Matter waves and uncertainty](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**de Broglie:** every moving particle has a wavelength:
$$\boxed{\lambda = \frac hp = \frac h{mv} = \frac h{\sqrt{2mK}}}$$

For an electron accelerated from rest through $V$ volts:
$$\lambda = \frac{12.27}{\sqrt V}\ \text{Å}$$

| Particles with the same… | $\lambda$ is proportional to |
|---|---|
| speed | $\dfrac1m$ |
| kinetic energy | $\dfrac1{\sqrt m}$ |
| momentum | all equal |

**Heisenberg:** position and momentum cannot both be sharp:
$$\boxed{\Delta x\cdot\Delta p\ge\frac h{4\pi}}$$

For an electron in an atom $\Delta v$ is about $10^6$ m/s, as large as its speed. So a sharp **orbit** has no meaning. We can only speak of the **chance** of finding it.

> [!NOTE]
> The uncertainty is not a fault of our instruments. It is a property of nature. For a cricket ball it is far too small to matter.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A particle is treated as a wave, or position and speed are limited.

**When does it fail?** $E=\dfrac{hc}\lambda$ is for light only, not for electrons.

**Do not mix it up with.** Same voltage: $\lambda\propto\dfrac1{\sqrt m}$. Same speed: $\lambda\propto\dfrac1m$.

**Small example.** Electron through $25$ V. Wavelength?

$\dfrac{12.27}5=2.45$ Å.

**30-second question.** Why do we not see the wave of a ball?

<details><summary>Answer</summary>

Its wavelength is far too small.

</details>

</details>

📖 [Lesson 6: Why steps? The electron is a wave](./00-learn.md#l6), [Lesson 7: No path, only a cloud](./00-learn.md#l7) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M4](./02-solved-numericals.md#m4) [M7](./02-solved-numericals.md#m7) [M15](./02-solved-numericals.md#m15) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA3](./06-iit-jee.md#ja3)

---

<a id="6-quantum-numbers"></a>
## 6. The four quantum numbers

![6. The four quantum numbers](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Schrödinger's equation gives wave functions $\psi$, called **orbitals**. $\psi^2$ is the chance of finding the electron per unit volume. Three numbers name an orbital. A fourth is needed for the electron in it.

| Number | Values | Tells |
|---|---|---|
| $n$ principal | $1,2,3,\ldots$ | size and (mainly) energy |
| $l$ azimuthal | $0$ to $n-1$ | shape: $0$ s, $1$ p, $2$ d, $3$ f |
| $m_l$ magnetic | $-l$ to $+l$ | direction in space |
| $m_s$ spin | $+\tfrac12$ or $-\tfrac12$ | spin of the electron |

| | Orbitals | Electrons |
|---|---|---|
| in a subshell | $2l+1$ | $2(2l+1)$ |
| in a shell | $n^2$ | $2n^2$ |

**Orbital angular momentum:** $\sqrt{l(l+1)}\thinspace \dfrac h{2\pi}$. It is **zero** for every s electron.

> [!WARNING]
> An **orbital** needs three numbers $(n, l, m_l)$. An **electron** needs all four.

> [!TIP]
> To test a set: is $l<n$? Is $\lvert m_l\rvert\le l$? Is $m_s = \pm\tfrac12$? The first "no" ends it.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Sets of quantum numbers or "the greatest number of electrons with".

**When does it fail?** $l$ can never be equal to $n$.

**Do not mix it up with.** $n$ shell, $l$ shape, $m_l$ direction, $m_s$ spin.

**Small example.** Orbitals with $n=3$?

$1+3+5=9$.

**30-second question.** Electrons with $n=3$ and $m_s=+\tfrac12$?

<details><summary>Answer</summary>

At most $9$.

</details>

</details>

📖 [Lesson 8: The address of an electron](./00-learn.md#l8) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M8](./02-solved-numericals.md#m8) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="7-shapes"></a>
## 7. Shapes of orbitals and nodes

![7. Shapes of orbitals and nodes](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **s:** a sphere.
- **p:** two lobes, along $x$, $y$ or $z$.
- **d:** four lobes for $d_{xy}$, $d_{yz}$, $d_{zx}$ (**between** the axes) and $d_{x^2-y^2}$ (**on** the axes). $d_{z^2}$ has two lobes and a ring.

A **node** is a place where $\psi = 0$: the electron is never found there.
$$\boxed{\text{angular nodes} = l \qquad \text{radial nodes} = n-l-1 \qquad \text{total} = n-1}$$

Radial nodes are spheres. Angular nodes are planes through the nucleus (two cones for $d_{z^2}$).

| Orbital | Radial | Angular |
|---|---|---|
| $1s$ | $0$ | $0$ |
| $2s$, $3s$ | $1$, $2$ | $0$ |
| $2p$, $3p$ | $0$, $1$ | $1$ |
| $3d$, $4d$ | $0$, $1$ | $2$ |

> [!NOTE]
> $\psi$ has a sign, $+$ or $-$, in different lobes. The sign is not a charge. It matters when orbitals overlap to form bonds.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- "Nodes", "shape", "probability zero".

**When does it fail?** $r=0$ and $r=\infty$ are not counted as nodes.

**Do not mix it up with.** **Angular** nodes are planes or cones, **radial** ones are spheres.

**Small example.** $5d$: nodes?

Angular $2$, radial $5-2-1=2$.

**30-second question.** Which orbitals have no radial node?

<details><summary>Answer</summary>

$1s$, $2p$, $3d$, $4f$.

</details>

</details>

📖 [Lesson 9: Shapes with holes: nodes](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [A6](./02-solved-numericals.md#a6) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM9](./06-iit-jee.md#jm9) [JA8](./06-iit-jee.md#ja8)

---

<a id="8-filling"></a>
## 8. Filling the orbitals

![8. Filling the orbitals](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. **Aufbau:** the lowest energy first. The smaller $n+l$ comes first. If equal, the smaller $n$.
2. **Pauli:** no two electrons of an atom have the same four quantum numbers. So one orbital holds at most $2$ electrons, with opposite spins.
3. **Hund:** in orbitals of equal energy, electrons first sit **alone**, with parallel spins.

$$1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ 4d\ 5p\ 6s\ 4f\ 5d\ 6p\ 7s$$

**Two exceptions to learn now:**
$$\mathrm{Cr:\ [Ar]\thinspace 3d^5\thinspace 4s^1 \qquad Cu:\ [Ar]\thinspace 3d^{10}\thinspace 4s^1}$$

**Positive ions:** remove electrons from the **highest** $n$ first, so $4s$ goes before $3d$.
$$\mathrm{Fe:\ [Ar]\thinspace 3d^6\thinspace 4s^2 \qquad Fe^{2+}:\ [Ar]\thinspace 3d^6 \qquad Fe^{3+}:\ [Ar]\thinspace 3d^5}$$

> [!WARNING]
> $4s$ is **filled** before $3d$, and also **emptied** before $3d$. Both are true. See the [Deep Dive](./04-deep-dive.md#8-the-4s-and-3d-puzzle).

> [!NOTE]
> In hydrogen and other one-electron species the energy depends on $n$ only: $2s = 2p$ and $3s = 3p = 3d$. The $n+l$ rule is for atoms with many electrons.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- A configuration must be written.

**When does it fail?** Filling order is not the order of leaving: $4s$ goes in first **and** leaves first.

**Do not mix it up with.** Equal $n+l$: smaller $n$ first.

**Small example.** $\mathrm{Fe^{2+}}$?

$\mathrm{[Ar]\thinspace 3d^6}$.

**30-second question.** Which is filled first, $5s$ or $4d$?

<details><summary>Answer</summary>

$5s$: $5\lt 6$.

</details>

</details>

📖 [Lesson 10: Why 4s comes before 3d](./00-learn.md#l10), [Lesson 11: Filling the boxes](./00-learn.md#l11) · ✏️ [B14](./02-solved-numericals.md#b14) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [M13](./02-solved-numericals.md#m13) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA4](./06-iit-jee.md#ja4) [JA7](./06-iit-jee.md#ja7)

---

<a id="9-photoelectric"></a>
## 9. Photoelectric effect: graphs and numbers

![9. Photoelectric effect: graphs and numbers](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Stopping potential** $V_0$: the reverse voltage that stops even the fastest electrons.
$$\boxed{eV_0 = K_{max} = h\nu-h\nu_0}$$

| Graph | Shape | Reads out |
|---|---|---|
| $K_{max}$ against $\nu$ | straight line | slope $h$, meets the axis at $\nu_0$ |
| $V_0$ against $\nu$ | straight line | slope $\dfrac he$ |
| current against intensity | line through the origin | number of electrons ∝ number of photons |

- Different metals give **parallel** lines. The slope is the same for all.
- In eV the numbers are easy: $K_{max}$ in eV has the same number as $V_0$ in volt.

**Number of photons per second** from a source of power $P$:
$$\frac{P}{h\nu} = \frac{P\lambda}{hc}$$

> [!WARNING]
> $K_{max}$ is **not** proportional to $\nu$. Doubling $\nu$ **more than** doubles $K_{max}$, because $W_0$ is subtracted only once.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Light ejects electrons from a metal.

**When does it fail?** Brighter light gives **more** electrons, not faster ones.

**Do not mix it up with.** Frequency → energy of each electron. Intensity → number.

**Small example.** $W_0=2$ eV, photons $5$ eV. Stopping potential?

$3$ V.

**30-second question.** Photons of $1.9$ eV on this metal, very bright. Electrons?

<details><summary>Answer</summary>

None.

</details>

</details>

📖 [Lesson 3: One photon, one electron](./00-learn.md#l3) · ✏️ [B15](./02-solved-numericals.md#b15) [M1](./02-solved-numericals.md#m1) [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2)

---

<a id="10-bohr-advanced"></a>
## 10. Bohr's atom in depth

![10. Bohr's atom in depth](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Energies in an orbit:**
$$\boxed{K = -E \qquad U = 2E}$$

So a higher orbit has less kinetic energy, but more potential and more total energy.

**How things depend on** $n$ **and** $Z$**:**

| Quantity | Proportional to |
|---|---|
| radius | $\dfrac{n^2}Z$ |
| speed | $\dfrac Zn$ |
| time for one turn | $\dfrac{n^3}{Z^2}$ |
| energy | $\dfrac{Z^2}{n^2}$ |
| angular momentum | $n$ |

**Standing waves.** Bohr's rule means that whole waves fit into the orbit:
$$2\pi r_n = n\lambda$$

**Same line, different ion.** If every $n$ is multiplied by $Z$, the wavelength stays the same. H: $2\to1$ equals $\mathrm{He^+}$: $4\to2$ equals $\mathrm{Li^{2+}}$: $6\to3$.

> [!NOTE]
> **Excitation by an electron beam:** a passing electron can give **part** of its energy. A photon must have **exactly** the energy of the jump, or enough to ionise the atom.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Total energy is given, or the electron is replaced, or $Z$ and $n$ are unknown.

**When does it fail?** Only Bohr-like systems.

**Do not mix it up with.** $K=-E$, $U=2E$: $K$ is positive, $U$ negative.

**Small example.** $E=-1.51$ eV. $K$ and $U$?

$+1.51$ and $-3.02$ eV.

**30-second question.** The particle is twice as heavy. Radius?

<details><summary>Answer</summary>

Half.

</details>

</details>

📖 [Lesson 4: A ladder of energies](./00-learn.md#l4), [Lesson 13: Putting it together: follow the energy](./00-learn.md#l13) · ✏️ [M6](./02-solved-numericals.md#m6) [A3](./02-solved-numericals.md#a3) [A5](./02-solved-numericals.md#a5) [A11](./02-solved-numericals.md#a11) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5)

---

<a id="11-graphs"></a>
## 11. Reading the graphs of orbitals

![11. Reading the graphs of orbitals](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Graph | At the nucleus, s orbital | Meaning |
|---|---|---|
| $\psi$ against $r$ | largest | can be negative |
| $\psi^2$ against $r$ | largest | chance per unit **volume** |
| $4\pi r^2\psi^2$ against $r$ | zero | chance in a thin **shell** at distance $r$ |

**The shell graph (radial probability) is the most asked one:**

- It touches the axis at every **radial node**.
- Number of peaks $= n-l$. For $1s$ one, $2s$ two, $2p$ one, $3s$ three.
- For $1s$ the peak is at $\dfrac{a_0}Z$, exactly Bohr's radius.
- The outer peak of $2s$ is a little farther out than that of $2p$. But $2s$ also has a small **inner** peak close to the nucleus.

> [!IMPORTANT]
> That inner peak is called **penetration**. It is why $2s$ lies lower than $2p$ in atoms with many electrons. For one shell the order is $s<p<d<f$.

> [!TIP]
> For $l = 1, 2, 3$ the function $\psi$ is **zero** at the nucleus. Only s electrons touch it.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A wave function or a probability curve is given.

**When does it fail?** The most likely **distance** is not where $\psi^2$ is greatest.

**Do not mix it up with.** $\psi^2$: chance at a point. $4\pi r^2\psi^2$: chance in a whole shell.

**Small example.** $\psi\propto(6-r)e^{-r}$. Node?

$r=6$.

**30-second question.** Where is $4\pi r^2\psi^2$ for $1s$ of H greatest?

<details><summary>Answer</summary>

At $a_0=0.529$ Å.

</details>

</details>

📖 [Lesson 9: Shapes with holes: nodes](./00-learn.md#l9) · ✏️ [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM9](./06-iit-jee.md#jm9) [JA8](./06-iit-jee.md#ja8)

---

<a id="12-exchange"></a>
## 12. Exchange energy, exceptions and magnetism

![12. Exchange energy, exceptions and magnetism](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Exchange energy.** Electrons with parallel spins in orbitals of equal energy can change places. Each such pair lowers the energy.
$$\boxed{k\ \text{parallel electrons give}\ \frac{k(k-1)}2\ \text{exchange pairs}}$$

| | Spin up | Spin down | Pairs |
|---|---|---|---|
| $\mathrm{3d^4}$ | $4$ | $0$ | $6$ |
| $\mathrm{3d^5}$ | $5$ | $0$ | $10$ |
| $\mathrm{3d^9}$ | $5$ | $4$ | $16$ |
| $\mathrm{3d^{10}}$ | $5$ | $5$ | $20$ |

This makes half-filled and filled subshells extra stable. It also explains Hund's rule.

**Magnetism.** Unpaired electrons make a substance **paramagnetic** (pulled into a magnet). Without them it is **diamagnetic** (weakly pushed out). For $n$ unpaired electrons:
$$\boxed{\mu = \sqrt{n(n+2)}\ \text{BM}}$$

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $\mu$ | $1.73$ | $2.83$ | $3.87$ | $4.90$ | $5.92$ |

> [!TIP]
> Quick check: $\mu$ is a little less than $n+1$.

> [!NOTE]
> More exceptions: Mo, Ag and Au follow Cr and Cu. Pd is $\mathrm{[Kr]\thinspace 4d^{10}}$ with an empty $5s$. But W is $\mathrm{5d^4\thinspace 6s^2}$: the rule is not perfect.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- "Magnetic moment", "paramagnetic", chromium, copper.

**When does it fail?** Spin-only formula: unpaired electrons, not all electrons.

**Do not mix it up with.** Half-filled ($d^5$) and filled ($d^{10}$) gain exchange energy.

**Small example.** $n=2$ unpaired. Moment?

$\sqrt8=2.83$ BM.

**30-second question.** $\mathrm{Zn^{2+}}$: paramagnetic?

<details><summary>Answer</summary>

No, $3d^{10}$ has no unpaired electron.

</details>

</details>

📖 [Lesson 12: Half full is a good place](./00-learn.md#l12) · ✏️ [M9](./02-solved-numericals.md#m9) [M13](./02-solved-numericals.md#m13) [A9](./02-solved-numericals.md#a9) · 🎓 [JM6](./06-iit-jee.md#jm6)

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Counting particles | [B1](./02-solved-numericals.md#b1--counting-particles) | [M14](./02-solved-numericals.md#m14--a-mystery-ion) | [P26](./03-practice.md#p26--unknown-ion) |
| Photons | [B2](./02-solved-numericals.md#b2--energy-of-a-photon), [P2](./03-practice.md#p2--a-mole-of-photons) | [M12](./02-solved-numericals.md#m12--ionising-sodium), [P43](./03-practice.md#p43--faint-light) | [A12](./02-solved-numericals.md#a12--breaking-iodine) |
| Photoelectric effect | [B15](./02-solved-numericals.md#b15--photoelectric-effect) | [M1](./02-solved-numericals.md#m1--from-threshold-to-speed) | [A1](./02-solved-numericals.md#a1--two-colours-on-one-metal), [A2](./02-solved-numericals.md#a2--plancks-constant-from-a-graph) |
| Bohr energies and radii | [B4](./02-solved-numericals.md#b4--energy-levels-of-hydrogen), [B5](./02-solved-numericals.md#b5--bohr-radii) | [M6](./02-solved-numericals.md#m6--kinetic-and-potential-energy), [M11](./02-solved-numericals.md#m11--tearing-off-the-last-electron) | [A3](./02-solved-numericals.md#a3--which-ion-and-which-level), [A5](./02-solved-numericals.md#a5--a-heavy-electron) |
| Spectral lines | [B7](./02-solved-numericals.md#b7--the-red-line-of-hydrogen), [B8](./02-solved-numericals.md#b8--how-many-lines) | [M2](./02-solved-numericals.md#m2--absorbing-and-emitting), [M3](./02-solved-numericals.md#m3--same-line-from-another-ion) | [A4](./02-solved-numericals.md#a4--lines-from-level-four), [A15](./02-solved-numericals.md#a15--the-lines-that-fooled-astronomers) |
| Matter waves | [B9](./02-solved-numericals.md#b9--wavelength-of-an-electron) | [M4](./02-solved-numericals.md#m4--electron-and-proton), [M7](./02-solved-numericals.md#m7--waves-in-an-orbit) | [A13](./02-solved-numericals.md#a13--photon-and-electron-of-equal-wavelength), [P44](./03-practice.md#p44--x-ray-tube) |
| Uncertainty | [B10](./02-solved-numericals.md#b10--uncertainty-in-speed) | [M15](./02-solved-numericals.md#m15--how-well-is-the-position-known) | [P22](./03-practice.md#p22--uncertainty-for-a-dust-grain) |
| Quantum numbers | [B11](./02-solved-numericals.md#b11--which-sets-are-allowed), [B12](./02-solved-numericals.md#b12--orbitals-in-a-shell) | [M8](./02-solved-numericals.md#m8--counting-electrons-by-quantum-numbers) | [A10](./02-solved-numericals.md#a10--statements-on-orbitals), [P24](./03-practice.md#p24--zero-magnetic-quantum-number) |
| Nodes and graphs | [B13](./02-solved-numericals.md#b13--nodes) | [A6](./02-solved-numericals.md#a6--matching-orbitals-and-nodes), [A7](./02-solved-numericals.md#a7--where-is-the-node) | [A8](./02-solved-numericals.md#a8--most-likely-distance), [P35](./03-practice.md#p35--nodes-of-3s) |
| Configurations | [B14](./02-solved-numericals.md#b14--iron-and-its-ion) | [M10](./02-solved-numericals.md#m10--order-of-energies), [M13](./02-solved-numericals.md#m13--electrons-of-each-type) | [A9](./02-solved-numericals.md#a9--exchange-pairs-in-chromium), [P40](./03-practice.md#p40--exchange-pairs-in-copper) |
| Magnetic moment | [P23](./03-practice.md#p23--cobalt-ion) | [M9](./02-solved-numericals.md#m9--an-ion-of-manganese) | [P41](./03-practice.md#p41--two-magnetic-moments) |
| Light from the stars | [P34](./03-practice.md#p34--visible-lines) | [P42](./03-practice.md#p42--the-balmer-jump-of-a-star) | [A14](./02-solved-numericals.md#a14--a-galaxy-moving-away) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> Light comes in photons: $E = \dfrac{1240}{\lambda}$ eV. One-electron atoms have $E_n = -13.6\dfrac{Z^2}{n^2}$ eV and $r_n = 0.529\dfrac{n^2}Z$ Å, and every spectral line is a jump. Electrons are also waves, $\lambda = \dfrac h{mv}$, so they live in orbitals, named by $n$, $l$, $m_l$. Fill by Aufbau, Pauli and Hund. Remove $4s$ before $3d$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
