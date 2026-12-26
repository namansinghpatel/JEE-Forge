# Structure of Atom — Concepts

> **Class 11 · Chemistry · Chapter 2** — atomic models, photons, Bohr's atom, matter waves, orbitals, electronic configuration
> **Prerequisites:** [Mole Concept](../01-mole-concept/01-concepts.md), powers of ten
> **JEE weightage:** Very high. Bohr's model, photoelectric effect, quantum numbers and configurations are asked every year.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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
