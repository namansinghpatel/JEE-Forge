# Kinetic Theory of Gases — Concepts

> **Class 11 · Physics · Chapter 11** — gas laws, pressure, temperature, molecular speeds, equipartition, specific heats, mean free path
> **Prerequisites:** [Laws of Motion](../03-laws-of-motion/01-concepts.md) (momentum), [Work, Energy & Power](../04-work-energy-power/01-concepts.md)
> **JEE weightage:** Medium. One question almost every year in Main. In Advanced it usually comes mixed with Thermodynamics.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Molecules and moles](#1-moles)
2. [The gas laws](#2-gas-laws)
3. [Where pressure comes from](#3-pressure)
4. [What temperature means](#4-temperature)
5. [Three speeds](#5-speeds)
6. [Degrees of freedom and equipartition](#6-equipartition)
7. [Internal energy and specific heats](#7-specific-heats)
8. [Mixtures of gases](#8-mixtures)

**Advanced (JEE Main & Advanced depth):**

9. [Maxwell's speed distribution](#9-maxwell)
10. [Mean free path](#10-mean-free-path)
11. [Pistons, joined vessels and open vessels](#11-vessels)
12. [Leaks, diffusion and real gases](#12-real-gases)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Kinetic Theory of Gases concept map](./assets/cards/c0.webp)

---

<a id="1-moles"></a>
## 1. Molecules and moles

![1. Molecules and moles](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A gas is a huge number of tiny molecules in random motion. We count them in **moles**:
$$\boxed{n = \frac{N}{N_A} = \frac{\text{mass}}{M} \qquad N_A = 6.02\times10^{23}\ \mathrm{mol^{-1}}}$$

| Symbol | Meaning | Take care |
|---|---|---|
| $N$ | number of molecules | huge, about $10^{23}$ |
| $n$ | number of moles | in some books $n$ is molecules per volume |
| $m$ | mass of **one** molecule | $m = \dfrac{M}{N_A}$, in kg |
| $M$ | molar mass | in **kg/mol**: oxygen is $0.032$ |

$$R = N_Ak_B = 8.31\ \mathrm{J/(mol\thinspace K)} \qquad k_B = 1.38\times10^{-23}\ \mathrm{J/K}$$

> [!IMPORTANT]
> $R$ is for one **mole**, $k_B$ is for one **molecule**. Every formula of this chapter has two versions: $m$ goes with $k_B$, and $M$ goes with $R$.

> [!TIP]
> **Avogadro's law:** equal volumes of gases at the same pressure and temperature hold equal numbers of molecules. One mole fills $22.4$ L at $273$ K and $1$ atm.

</details>

---

<a id="2-gas-laws"></a>
## 2. The gas laws

![2. The gas laws](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{PV = nRT = Nk_BT}$$

For a fixed amount of gas:
$$\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$$

| Law | Kept constant | Result | Graph |
|---|---|---|---|
| Boyle | $T$ | $PV$ = constant | $P$–$V$ is a hyperbola |
| Charles | $P$ | $V\propto T$ | $V$–$T$ line through $0$ K |
| Gay-Lussac | $V$ | $P\propto T$ | $P$–$T$ line through $0$ K |

Other useful forms:
$$P = \frac{\rho RT}{M} \qquad \frac NV = \frac{P}{k_BT}$$

**Reading graphs.** A higher isotherm means a higher temperature. On a $V$–$T$ graph the slope is $\dfrac{nR}{P}$, so a **steeper** line means a **lower** pressure.

> [!WARNING]
> Always use **kelvin** and **absolute** pressure. A tyre gauge shows only the extra pressure above the atmosphere.

> [!NOTE]
> An **ideal gas** obeys $PV = nRT$ exactly. Real gases come close at **low pressure** and **high temperature**.

</details>

---

<a id="3-pressure"></a>
## 3. Where pressure comes from

![3. Where pressure comes from](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**The model:** very many identical molecules move at random. Their own size is negligible. They exert no forces on each other except during collisions. All collisions are elastic and very short.

A molecule that hits a wall with velocity $v_x$ along the normal bounces back with $-v_x$. The wall receives momentum $2mv_x$. Adding up all the hits gives:
$$\boxed{P = \frac13\frac{Nm}{V}\overline{v^2} = \frac13\rho v_{rms}^2}$$

- $\overline{v^2}$ is the average of the **squares** of the speeds.
- The $\tfrac13$ comes from the three equal directions: $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2} = \tfrac13\overline{v^2}$.
- Pressure comes from hits on the **wall**. Collisions between molecules do not change this result.

In terms of the translational kinetic energy $E$ of all molecules:
$$PV = \frac23E \qquad P = \frac23\times(\text{translational energy per unit volume})$$

> [!NOTE]
> **Brownian motion:** tiny grains in a fluid jitter because molecules hit them unevenly from all sides. It made molecules believable. It is stronger for smaller grains, thinner fluids and higher temperatures.

</details>

---

<a id="4-temperature"></a>
## 4. What temperature means

![4. What temperature means](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Compare $PV = \tfrac13Nm\overline{v^2}$ with $PV = Nk_BT$:
$$\boxed{\overline{K}_{trans} = \tfrac12m\overline{v^2} = \tfrac32k_BT}$$

**Temperature measures the average translational kinetic energy of a molecule.** Nothing else enters: not the gas, not the pressure, not the volume.

| Quantity | Value |
|---|---|
| Per molecule | $\tfrac32k_BT$, about $0.04$ eV at room temperature |
| Per mole | $\tfrac32RT$ |
| For the whole gas | $\tfrac32nRT = \tfrac32PV$ |

- Two gases at one temperature have the **same** average $K_{trans}$. The heavier molecules are slower.
- Temperature belongs to a crowd. One single molecule has no temperature.

> [!WARNING]
> Moving the whole container faster does **not** heat the gas. Only the **random** motion counts, measured relative to the centre of mass of the gas. If the container is suddenly stopped, the ordered motion becomes random and the gas warms up.

> [!NOTE]
> In this classical model all motion stops at $0$ K. In reality $0$ K can only be approached, and quantum theory leaves a little motion even there.

</details>

---

<a id="5-speeds"></a>
## 5. Three speeds

![5. Three speeds](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{v_{rms} = \sqrt{\frac{3RT}{M}} \qquad v_{avg} = \sqrt{\frac{8RT}{\pi M}} \qquad v_{mp} = \sqrt{\frac{2RT}{M}}}$$

| Speed | Meaning | Use it for |
|---|---|---|
| $v_{rms}$ | root of the mean **square** | energy, pressure |
| $v_{avg}$ | plain average | mean free path, collisions, leaks |
| $v_{mp}$ | the most common speed | peak of the speed graph |

$$v_{mp} : v_{avg} : v_{rms} = 1.41 : 1.60 : 1.73$$

- All three grow as $\sqrt T$ and fall as $\dfrac{1}{\sqrt M}$.
- Also $v_{rms} = \sqrt{\dfrac{3P}{\rho}}$. At constant $T$ a higher pressure raises the density too, so the speed stays the same.
- The average **velocity** is zero. As many molecules go left as right.

> [!TIP]
> Remember one value: nitrogen at $300$ K has $v_{rms}\approx517$ m/s. Get any other by $\sqrt{\dfrac TM}$.

> [!NOTE]
> The speed of sound is $\sqrt{\dfrac{\gamma RT}{M}}$, a little less than $v_{rms}$. Sound is carried by the molecules, so it cannot outrun them.

</details>

---

<a id="6-equipartition"></a>
## 6. Degrees of freedom and equipartition

![6. Degrees of freedom and equipartition](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **degree of freedom** is one independent way for a molecule to store energy, one square term such as $\tfrac12mv_x^2$ or $\tfrac12I\omega^2$.
$$\boxed{\text{Each one holds } \tfrac12k_BT \text{ on average, so a molecule holds } \tfrac f2k_BT}$$

| Molecule | Translation | Rotation | $f$ without vibration |
|---|---|---|---|
| Single atom: He, Ar | $3$ | $0$ | $3$ |
| Straight: $\mathrm{N_2}$, $\mathrm{O_2}$, $\mathrm{CO_2}$ | $3$ | $2$ | $5$ |
| Bent or 3-D: $\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{CH_4}$ | $3$ | $3$ | $6$ |

**Vibration** counts **twice**, because it has kinetic and potential energy. A diatomic molecule with vibration has $f = 5+2 = 7$.

> [!IMPORTANT]
> Use $f = 5$ for a diatomic gas unless the question says "with vibration", "non-rigid" or "very high temperature".

> [!WARNING]
> $\mathrm{CO_2}$ has three atoms, but it is **straight**: $f = 5$, not $6$. Look at the shape, not at the number of atoms.

</details>

---

<a id="7-specific-heats"></a>
## 7. Internal energy and specific heats

![7. Internal energy and specific heats](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An ideal gas has no energy stored between its molecules. So its internal energy depends **only on temperature**:
$$\boxed{U = \tfrac f2nRT = \tfrac f2PV \qquad C_V = \tfrac f2R \qquad C_P = C_V+R \qquad \gamma = \frac{C_P}{C_V} = 1+\frac2f}$$

| Gas | $f$ | $C_V$ | $C_P$ | $\gamma$ |
|---|---|---|---|---|
| Monatomic | $3$ | $\tfrac32R$ | $\tfrac52R$ | $1.67$ |
| Diatomic, straight | $5$ | $\tfrac52R$ | $\tfrac72R$ | $1.40$ |
| Diatomic with vibration | $7$ | $\tfrac72R$ | $\tfrac92R$ | $1.29$ |
| Bent, no vibration | $6$ | $3R$ | $4R$ | $1.33$ |

**Why is $C_P$ larger?** At constant pressure the gas also expands. The extra heat $R$ per mole per kelvin pays for the work $P\Delta V = nR\Delta T$.

- $\Delta U = nC_V\Delta T$ is true in **every** process of an ideal gas, not only at constant volume.
- $C_V = \dfrac{R}{\gamma-1}$ and $U = \dfrac{PV}{\gamma-1}$ save much time.
- $C_P$ and $C_V$ here are per **mole**. Per kilogram divide by $M$: $c_P-c_V = \dfrac RM$.

> [!NOTE]
> **Solids:** each atom vibrates in $3$ directions, with $6$ square terms. So $C = 3R\approx25$ J/(mol K). This works for most solids at room temperature and fails at low temperature.

</details>

---

<a id="8-mixtures"></a>
## 8. Mixtures of gases

![8. Mixtures of gases](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Dalton's law.** Each gas presses as if it were alone:
$$P = P_1+P_2+\cdots \qquad \frac{P_1}{P} = \frac{n_1}{n_1+n_2+\cdots}$$

**Properties of a mixture** are averages over the **moles**:
$$\boxed{C_V = \frac{n_1C_{V1}+n_2C_{V2}}{n_1+n_2} \qquad M = \frac{n_1M_1+n_2M_2}{n_1+n_2}}$$

Then $C_P = C_V+R$ and $\gamma = \dfrac{C_P}{C_V}$. A short way to the same answer:
$$\frac{n_1+n_2}{\gamma-1} = \frac{n_1}{\gamma_1-1}+\frac{n_2}{\gamma_2-1}$$

**Mixing at different temperatures** in an insulated rigid vessel: the total $U$ does not change.
$$T = \frac{n_1C_{V1}T_1+n_2C_{V2}T_2}{n_1C_{V1}+n_2C_{V2}}$$

> [!WARNING]
> Never average $\gamma$ itself. Average $C_V$, then find $\gamma$.

> [!TIP]
> In a mixture all gases have the same $T$. So their molecules have the same $\overline K_{trans}$, but **different** speeds.

</details>

---

<a id="9-maxwell"></a>
## 9. Maxwell's speed distribution

![9. Maxwell's speed distribution](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Molecules do not all have one speed. The curve $f(v)$ shows how the speeds are spread:
$$f(v) = 4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2}v^2e^{-mv^2/2k_BT}$$

- The number of molecules with speeds between $v$ and $v+dv$ is $dN = Nf(v)\thinspace dv$. So the **area** counts molecules.
- The total area is fixed. When $T$ rises, the curve becomes **lower and wider** and the peak moves right.
- A heavier gas at the same $T$ looks like a colder gas: a tall, narrow curve at low speeds.
- The curve is not symmetric. It has a long tail of fast molecules, so $v_{mp}<v_{avg}<v_{rms}$.

**Averages from any distribution:**
$$\boxed{\bar v = \frac1N\int v\ dN \qquad \overline{v^2} = \frac1N\int v^2\ dN}$$

> [!IMPORTANT]
> The fast tail decides many things in nature: evaporation, chemical reactions, and which gases a planet can keep.

> [!TIP]
> In JEE Advanced the graph is often made of straight lines. Use area $= N$ first to find the unknown height. Then integrate.

</details>

---

<a id="10-mean-free-path"></a>
## 10. Mean free path

![10. Mean free path](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The **mean free path** $\lambda$ is the average distance between two collisions of a molecule. For molecules of diameter $d$:
$$\boxed{\lambda = \frac{1}{\sqrt2\thinspace \pi d^2(N/V)} = \frac{k_BT}{\sqrt2\thinspace \pi d^2P}}$$

- **Collision frequency** $= \dfrac{v_{avg}}{\lambda}$
- Mean time between collisions: $\tau = \dfrac{\lambda}{v_{avg}}$

| Change (fixed amount of gas) | $\lambda$ | Collision frequency |
|---|---|---|
| $T$ up, constant $V$ | same | $\propto\sqrt T$ |
| $T$ up, constant $P$ | $\propto T$ | $\propto\dfrac{1}{\sqrt T}$ |
| $P$ up, constant $T$ | $\propto\dfrac1P$ | $\propto P$ |

In ordinary air $\lambda\approx10^{-7}$ m. This is a few hundred diameters, and a molecule has several billion collisions per second.

> [!WARNING]
> Look at the **first** formula: $\lambda$ depends only on crowding and size. The $T$ in the second formula matters only if $P$ is held constant.

> [!NOTE]
> This is why a smell crosses a room slowly although molecules move at $500$ m/s. Each molecule makes a zig-zag path.

</details>

---

<a id="11-vessels"></a>
## 11. Pistons, joined vessels and open vessels

![11. Pistons, joined vessels and open vessels](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Most JEE problems of this chapter are one of these. First ask: **what is equal, and what is conserved?**

| Situation | Equal or constant |
|---|---|
| Free piston between two gases | $P_1 = P_2$ |
| Piston that also conducts heat | $P_1 = P_2$ and $T_1 = T_2$, so $\dfrac{V_1}{V_2} = \dfrac{n_1}{n_2}$ |
| Vessels joined by a tube | $P_1 = P_2$ and total $n$ |
| Open vessel being heated | $P$ and $V$, so $nT$ is constant |
| Rigid insulated vessel | total $U$ |
| Piston with a weight or a spring | $PA = P_0A+mg+kx$ |

**Joined vessels at different temperatures:**
$$\boxed{\frac{P_1V_1}{T_1}+\frac{P_2V_2}{T_2} = P\left(\frac{V_1}{T_1'}+\frac{V_2}{T_2'}\right)}$$

The left side is before, the right side is after. It says only that moles are conserved.

**Heating against a spring:** the pressure rises in a straight line with the volume. The work is the area of a trapezium: $W = \tfrac12(P_1+P_2)\Delta V$.

> [!TIP]
> A rubber balloon, a bubble in water and a mercury drop in a tube are all "free pistons". Write the pressure balance first.

</details>

---

<a id="12-real-gases"></a>
## 12. Leaks, diffusion and real gases

![12. Leaks, diffusion and real gases](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Leaking through a tiny hole (effusion).** Molecules that hit the hole get out:
$$\text{rate} = \frac14\cdot\frac NV\thinspace v_{avg}\thinspace A$$

At the same $P$ and $T$ this gives **Graham's law**:
$$\boxed{\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}}}$$
 Light gases leak faster. The gas that stays behind becomes richer in heavy molecules, and a little **cooler**, because fast molecules leave more often.

**Real gases** differ from the ideal gas for two reasons:

| Ideal model says | In reality | Correction |
|---|---|---|
| molecules have no size | they need room | use $V-nb$ |
| no forces between them | they attract each other a little | use $P+\dfrac{an^2}{V^2}$ |

$$\left(P+\frac{an^2}{V^2}\right)(V-nb) = nRT \quad\text{(van der Waals)}$$

- $b$ is $4$ times the real volume of the molecules in one mole.
- Because of attraction, a real gas can be made liquid. An ideal gas never can.

> [!NOTE]
> A gas of large $a$ (such as $\mathrm{NH_3}$) is easy to make liquid. Helium has a tiny $a$ and is the hardest.

</details>

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Moles and $PV = nRT$ | [B1](./02-solved-numericals.md#b1--moles-and-molecules), [B3](./02-solved-numericals.md#b3--pressure-after-a-change) | [M8](./02-solved-numericals.md#m8--bubble-rising-in-a-lake), [M11](./02-solved-numericals.md#m11--oxygen-taken-from-a-cylinder) | [A10](./02-solved-numericals.md#a10--partly-broken-molecules), [P38](./03-practice.md#p38--hot-air-balloon) |
| Open and joined vessels | [P19](./03-practice.md#p19--air-left-in-a-flask) | [M2](./02-solved-numericals.md#m2--air-escapes-from-an-open-bottle), [M3](./02-solved-numericals.md#m3--two-vessels-are-joined), [M4](./02-solved-numericals.md#m4--one-bulb-is-heated) | [A11](./02-solved-numericals.md#a11--small-hole-or-wide-tube) |
| Pistons and springs | [P31](./03-practice.md#p31--piston-and-moles) | [P32](./03-practice.md#p32--piston-and-temperatures) | [A1](./02-solved-numericals.md#a1--piston-between-hot-and-cold), [A2](./02-solved-numericals.md#a2--heating-against-a-spring) |
| Pressure from molecules | [B8](./02-solved-numericals.md#b8--speed-from-pressure-and-density) | [M15](./02-solved-numericals.md#m15--molecules-hitting-a-wall) | [A15](./02-solved-numericals.md#a15--hits-on-a-wall) |
| Speeds and temperature | [B6](./02-solved-numericals.md#b6--rms-speed-of-oxygen), [B7](./02-solved-numericals.md#b7--doubling-the-speed) | [M1](./02-solved-numericals.md#m1--hydrogen-as-slow-as-oxygen), [M13](./02-solved-numericals.md#m13--molecules-break-into-atoms) | [A14](./02-solved-numericals.md#a14--why-is-there-no-hydrogen-in-our-air) |
| Degrees of freedom, $C_V$, $\gamma$ | [B11](./02-solved-numericals.md#b11--counting-degrees-of-freedom), [B13](./02-solved-numericals.md#b13--specific-heats-of-a-diatomic-gas) | [M14](./02-solved-numericals.md#m14--where-does-the-heat-go) | [A7](./02-solved-numericals.md#a7--matching-gases-and-their-numbers), [P43](./03-practice.md#p43--spinning-molecules) |
| Mixtures | [B15](./02-solved-numericals.md#b15--partial-pressures) | [M5](./02-solved-numericals.md#m5--mixture-of-two-gases), [M6](./02-solved-numericals.md#m6--mixing-at-different-temperatures) | [P33](./03-practice.md#p33--half-of-it-splits) |
| Ordered to random energy | [P27](./03-practice.md#p27--stopping-nitrogen) | [M7](./02-solved-numericals.md#m7--stopping-a-moving-vessel) | [A4](./02-solved-numericals.md#a4--air-rushes-into-a-vacuum), [P42](./03-practice.md#p42--into-a-vacuum) |
| Speed distributions | [B9](./02-solved-numericals.md#b9--mean-and-rms-of-a-few-speeds) | [P34](./03-practice.md#p34--evenly-spread-speeds), [P40](./03-practice.md#p40--speed-distribution) | [A3](./02-solved-numericals.md#a3--a-made-up-speed-distribution) |
| Mean free path | [P15](./03-practice.md#p15--bigger-molecules) | [M9](./02-solved-numericals.md#m9--mean-free-path-in-air), [M10](./02-solved-numericals.md#m10--what-changes-the-mean-free-path) | [A9](./02-solved-numericals.md#a9--how-good-must-a-vacuum-be), [A12](./02-solved-numericals.md#a12--mean-free-path-statements) |
| Unusual processes | [M12](./02-solved-numericals.md#m12--an-unusual-expansion) | [P36](./03-practice.md#p36--hottest-point-of-a-line) | [A13](./02-solved-numericals.md#a13--heat-along-a-straight-line), [P35](./03-practice.md#p35--heat-capacity-of-a-path) |
| Leaks and atmospheres | [P13](./03-practice.md#p13--two-gases-through-a-pinhole) | [A5](./02-solved-numericals.md#a5--leaking-through-a-pinhole) | [A8](./02-solved-numericals.md#a8--how-high-for-half-the-pressure), [P37](./03-practice.md#p37--scale-height) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> Molecules hitting the walls make the pressure: $P = \tfrac13\rho v_{rms}^2$. Temperature is their average translational energy: $\tfrac32k_BT$. Each degree of freedom holds $\tfrac12k_BT$, so $U = \tfrac f2nRT$, $C_V = \tfrac f2R$ and $\gamma = 1+\tfrac2f$. Crowding fixes the mean free path. In every vessel problem ask first what is equal and what is conserved.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
