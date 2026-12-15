# Kinetic Theory of Gases — Concepts

> **Class 11 · Physics · Chapter 11** — Kinetic Theory of Gases (molecular model, pressure, temperature, speeds, equipartition, specific heats, mean free path)
> **Prerequisites:** ideal-gas equation, Newtonian mechanics (momentum, energy), basic statistics (averages), thermodynamics basics (internal energy, $C_V$, $C_P$)
> **JEE weightage:** High — rms/average/most-probable speeds, the equipartition law, $C_P/C_V$ and $\gamma$, and mean free path appear every year in Main, and the subject links thermodynamics, the ideal-gas laws and the Maxwell distribution.

<!-- RENDERING: inside math use \cdot (not ·), \to (not →), \sqrt, \frac, \overline{v^2}, \gamma, subscripts. Concept map is an SVG. -->

---

## 📑 Index

1. [The molecular model of a gas and the ideal gas](#1-model)
2. [The ideal-gas equation and the gas laws](#2-ideal-gas)
3. [Kinetic theory: pressure of an ideal gas](#3-pressure)
4. [Kinetic interpretation of temperature](#4-temperature)
5. [Molecular speeds: rms, average and most probable](#5-speeds)
6. [Degrees of freedom and the law of equipartition of energy](#6-equipartition)
7. [Specific heat capacities of gases](#7-specific-heats)

**Advanced (JEE Main & Advanced depth):**

8. [Mean free path and collision frequency](#8-mean-free-path)
9. [The Maxwell–Boltzmann speed distribution](#9-maxwell)
10. [Real gases, Dalton's & Graham's laws, Brownian motion](#10-real-gases)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Recap](./05-formula-recap.md)

---

## 🗺️ Concept map

![Kinetic Theory of Gases concept map](./assets/concept-map.svg)

---

<a id="1-model"></a>
## 1. The molecular model of a gas and the ideal gas

Kinetic theory explains the **macroscopic** behaviour of a gas (pressure, temperature) from the **microscopic**
motion of its molecules. An **ideal gas** is a model with these assumptions:

- A gas has a **large number** of identical molecules in **constant, random motion**.
- Molecules are **point masses** — their total volume is negligible compared to the container.
- There are **no intermolecular forces** except during collisions.
- Collisions (with each other and the walls) are **perfectly elastic** and of negligible duration.
- Between collisions molecules move in **straight lines** at constant velocity (Newton's first law).

> [!IMPORTANT]
> Real gases behave almost ideally at **low pressure and high temperature**, where molecules are far apart and
> intermolecular forces and molecular volume are negligible. The whole chapter is built on these five
> assumptions — deviations from them are exactly what makes a *real* gas (Section 10).

---

<a id="2-ideal-gas"></a>
## 2. The ideal-gas equation and the gas laws

The equation of state of an ideal gas ties together pressure $P$, volume $V$ and temperature $T$ (in kelvin):

$$\boxed{PV = nRT = Nk_B T}$$

where $n$ = number of **moles**, $R = 8.314\ \mathrm{J\,mol^{-1}K^{-1}}$ (universal gas constant), $N$ = number of
**molecules**, and $k_B = R/N_A = 1.38\times10^{-23}\ \mathrm{J\,K^{-1}}$ (Boltzmann constant).

The experimental gas laws are special cases:

| Law | Condition | Statement |
|---|---|---|
| Boyle's | $T$ constant | $P \propto 1/V$ |
| Charles's | $P$ constant | $V \propto T$ |
| Gay-Lussac's | $V$ constant | $P \propto T$ |
| Avogadro's | same $P, T, V$ | same number of molecules |

> [!TIP]
> Use $PV = nRT$ with **moles** when you know mass/molar mass, and $PV = Nk_B T$ with **molecules** when working
> at the molecular level. Temperature must always be in **kelvin**. One mole at STP ($0°\mathrm{C}$, $1\ \mathrm{atm}$)
> occupies $22.4\ \mathrm{L}$.

---

<a id="3-pressure"></a>
## 3. Kinetic theory: pressure of an ideal gas

Pressure arises from molecules **colliding with the container walls** and transferring momentum. Averaging over
all molecules and directions gives the central result:

$$\boxed{P = \frac{1}{3}\,\frac{Nm\,\overline{v^2}}{V} = \frac{1}{3}\rho\,\overline{v^2} = \frac{1}{3}nm\,\overline{v^2}}$$

where $m$ = mass of one molecule, $\rho = Nm/V$ = mass density, $n = N/V$ = **number density**, and
$\overline{v^2}$ = **mean square speed**.

A useful rearrangement links pressure to kinetic energy: $PV = \dfrac{1}{3}Nm\,\overline{v^2} = \dfrac{2}{3}N\!\left(\dfrac{1}{2}m\overline{v^2}\right)$,
i.e. $PV = \dfrac{2}{3}E_{\text{trans}}$ where $E_{\text{trans}}$ is the total translational KE.

> [!IMPORTANT]
> The factor $\tfrac13$ comes from averaging over the **three** directions: $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2} = \tfrac13\overline{v^2}$.
> Memorise all three forms of $P$ — which one you use depends on whether you're given density ($\rho$), number
> density ($n$), or $N$ and $V$. Pressure $\propto$ mean **square** speed, not mean speed.

---

<a id="4-temperature"></a>
## 4. Kinetic interpretation of temperature

Combine the pressure result $PV = \tfrac13 Nm\overline{v^2}$ with $PV = Nk_B T$:

$$\frac{1}{3}Nm\,\overline{v^2} = Nk_B T \;\Rightarrow\; \frac{1}{2}m\,\overline{v^2} = \frac{3}{2}k_B T.$$

So the **average translational kinetic energy per molecule** depends only on temperature:

$$\boxed{\overline{\varepsilon} = \frac{1}{2}m\,\overline{v^2} = \frac{3}{2}k_B T}$$

and for $N$ molecules (or $n$ moles), $E_{\text{trans}} = \dfrac{3}{2}Nk_B T = \dfrac{3}{2}nRT$.

> [!IMPORTANT]
> **Temperature is a measure of the average translational kinetic energy of molecules** — nothing else. Two
> consequences, both heavily tested: (i) at the same temperature, *all* gases have the same average
> translational KE per molecule, regardless of mass; (ii) a heavier molecule therefore moves *slower* (smaller
> $\overline{v^2}$) to keep the same KE. At $T = 0\ \mathrm{K}$ molecular motion (translational) ceases.

---

<a id="5-speeds"></a>
## 5. Molecular speeds: rms, average and most probable

Because molecules have a *distribution* of speeds (Section 9), three different "average" speeds are used:

| Speed | Formula | Meaning |
|---|---|---|
| **Root-mean-square** $v_{rms}$ | $\sqrt{\overline{v^2}} = \sqrt{\dfrac{3k_BT}{m}} = \sqrt{\dfrac{3RT}{M}}$ | square root of the mean square speed |
| **Average** $v_{avg}$ | $\sqrt{\dfrac{8k_BT}{\pi m}} = \sqrt{\dfrac{8RT}{\pi M}}$ | arithmetic mean of the speeds |
| **Most probable** $v_{mp}$ | $\sqrt{\dfrac{2k_BT}{m}} = \sqrt{\dfrac{2RT}{M}}$ | the peak of the distribution |

($M$ = molar mass in kg/mol.) Their ratio is fixed:

$$v_{rms} : v_{avg} : v_{mp} = \sqrt{3} : \sqrt{\tfrac{8}{\pi}} : \sqrt{2} \approx 1.73 : 1.60 : 1.41.$$

> [!TIP]
> All three speeds scale as $\sqrt{T/M}$: **rise with $\sqrt{T}$, fall with $\sqrt{M}$**. So quadrupling the
> temperature doubles every speed, and a gas four times heavier moves at half the speed. Always
> $v_{rms} > v_{avg} > v_{mp}$ — remember the order by "**r**oot-mean-square is the biggest."

---

<a id="6-equipartition"></a>
## 6. Degrees of freedom and the law of equipartition of energy

The **degrees of freedom** $f$ of a molecule is the number of independent ways it can store energy
(translation, rotation, vibration).

| Molecule type | Translational | Rotational | $f$ (ordinary $T$) |
|---|---|---|---|
| Monatomic (He, Ar) | 3 | 0 | **3** |
| Diatomic (O₂, N₂) | 3 | 2 | **5** |
| Polyatomic (non-linear) | 3 | 3 | **6** |

**Law of equipartition of energy:** in thermal equilibrium, each degree of freedom carries an average energy of
$\tfrac12 k_B T$ **per molecule** (or $\tfrac12 RT$ per mole). So the total internal energy is

$$\boxed{U = \frac{f}{2}Nk_B T = \frac{f}{2}nRT}.$$

> [!IMPORTANT]
> Equipartition is the bridge from "how a molecule can move" ($f$) to its energy and specific heats
> (Section 7). At ordinary temperatures, **vibrational** modes are usually "frozen out" (not excited), so use
> $f = 3, 5, 6$; vibration (each mode worth $k_B T$ — two halves, kinetic + potential) switches on only at high
> temperature.

---

<a id="7-specific-heats"></a>
## 7. Specific heat capacities of gases

From $U = \tfrac{f}{2}nRT$, the molar specific heats follow directly:

$$C_V = \frac{f}{2}R, \qquad C_P = C_V + R = \frac{f+2}{2}R, \qquad \gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}.$$

($C_P - C_V = R$ is **Mayer's relation**.) For the three molecule types:

| Type | $f$ | $C_V$ | $C_P$ | $\gamma$ |
|---|---|---|---|---|
| Monatomic | 3 | $\tfrac32 R$ | $\tfrac52 R$ | $\tfrac53 \approx 1.67$ |
| Diatomic | 5 | $\tfrac52 R$ | $\tfrac72 R$ | $\tfrac75 = 1.40$ |
| Polyatomic | 6 | $3R$ | $4R$ | $\tfrac43 \approx 1.33$ |

> [!IMPORTANT]
> $\gamma$ **decreases** as degrees of freedom increase ($\tfrac53 \to \tfrac75 \to \tfrac43$), so measuring
> $\gamma$ reveals a gas's atomicity. $C_P > C_V$ always (by exactly $R$) because at constant pressure the gas
> also does expansion work. These values feed straight into the thermodynamics of adiabatic processes
> ($PV^\gamma = $ const).

---

<!-- ===== ADVANCED CLUSTER (required on every chapter) ===== -->

<a id="8-mean-free-path"></a>
## 8. Mean free path and collision frequency

Molecules don't travel freely forever — they collide. The **mean free path** $\lambda$ is the average distance a
molecule travels between successive collisions:

$$\boxed{\lambda = \frac{1}{\sqrt{2}\,\pi d^2 n}} = \frac{k_B T}{\sqrt{2}\,\pi d^2 P}$$

where $d$ = molecular diameter and $n = N/V$ = number density. The **collision frequency** (collisions per
second) is $Z = \dfrac{v_{avg}}{\lambda} = \sqrt{2}\,\pi d^2 n\, v_{avg}$, and the mean time between collisions is
$\tau = 1/Z$.

> [!IMPORTANT]
> The $\sqrt{2}$ comes from accounting for the motion of *all* molecules (relative speed), not just one.
> Mean free path is **inversely proportional to number density** (and to pressure at fixed $T$): compress a gas
> and molecules collide sooner. It grows with $T$ at fixed pressure. Typical $\lambda$ for air at STP is
> $\sim 10^{-7}\ \mathrm{m}$ — hundreds of molecular diameters.

---

<a id="9-maxwell"></a>
## 9. The Maxwell–Boltzmann speed distribution

Molecular speeds are spread out according to the **Maxwell–Boltzmann distribution**:

$$f(v) = 4\pi N \left(\frac{m}{2\pi k_B T}\right)^{3/2} v^2\, e^{-\,mv^2/2k_BT}.$$

The curve **starts at zero**, rises to a peak at the **most probable speed** $v_{mp}$, then falls off
asymptotically (a long high-speed tail). The three speeds sit in the order $v_{mp} < v_{avg} < v_{rms}$ on it.

**Effect of temperature:** raising $T$ **flattens and broadens** the curve and shifts the peak to higher speed
(the area — total number of molecules — stays constant). **Effect of molar mass:** a heavier gas has a
**taller, narrower** curve peaked at lower speed.

> [!TIP]
> The distribution explains why a few molecules are always fast enough to escape (evaporation) or react: the
> **high-speed tail**. Remember the shape — zero at $v=0$ (the $v^2$ factor), peak at $v_{mp}$, exponential tail —
> and that heating **spreads** the speeds while cooling **concentrates** them.

---

<a id="10-real-gases"></a>
## 10. Real gases, Dalton's & Graham's laws, Brownian motion

**Real gases** deviate from ideal behaviour at **high pressure and low temperature**, where molecular volume and
intermolecular attraction matter. The **van der Waals equation** corrects for both:
$$\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT,$$
where $a$ accounts for intermolecular attraction and $b$ for the finite molecular volume.

- **Dalton's law of partial pressures:** the total pressure of a non-reacting gas mixture is the sum of the
  partial pressures, $P = P_1 + P_2 + \dots$
- **Graham's law of diffusion/effusion:** the rate $\propto 1/\sqrt{M}$, so $\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}}$
  (lighter gases diffuse/effuse faster).
- **Brownian motion:** the random zig-zag motion of suspended particles, caused by uneven molecular
  bombardment — direct visible evidence for the kinetic theory.

> [!IMPORTANT]
> The ideal-gas model is the **low-pressure, high-temperature limit** of a real gas. Graham's law
> ($r \propto 1/\sqrt{M}$) follows directly from $v_{rms} \propto 1/\sqrt{M}$, and Brownian motion is the
> everyday proof that molecules really are in ceaseless random motion. These are the common exam hooks from the
> "real gas" end of the chapter.

---

## ✅ One-line summary

> Kinetic theory derives gas behaviour from molecular motion: pressure $P = \tfrac13\rho\overline{v^2}$, and
> temperature *is* average translational KE, $\tfrac12 m\overline{v^2} = \tfrac32 k_BT$. Speeds scale as
> $\sqrt{T/M}$ with $v_{rms} : v_{avg} : v_{mp} = \sqrt3 : \sqrt{8/\pi} : \sqrt2$. **Equipartition** gives each
> degree of freedom $\tfrac12 k_BT$, so $U = \tfrac{f}{2}nRT$, $C_V = \tfrac{f}{2}R$, $C_P = C_V + R$ and
> $\gamma = 1 + \tfrac{2}{f}$. Advanced: **mean free path** $\lambda = 1/(\sqrt2\pi d^2 n)$, the **Maxwell
> distribution** of speeds, and **real-gas** corrections (van der Waals, Graham's & Dalton's laws, Brownian motion).

**Next:** [Solved Numericals →](./02-solved-numericals.md)
