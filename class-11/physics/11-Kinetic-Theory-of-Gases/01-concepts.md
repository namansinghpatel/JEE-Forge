# Kinetic Theory of Gases — Concepts

> **Class 11 · Physics · Chapter 11** — gas laws, pressure, temperature, molecular speeds, equipartition, specific heats, mean free path
> **Prerequisites:** [Laws of Motion](../03-laws-of-motion/01-concepts.md) (momentum), [Work, Energy & Power](../04-work-energy-power/01-concepts.md)
> **JEE weightage:** Medium. One question almost every year in Main. In Advanced it usually comes mixed with Thermodynamics.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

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

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "how many molecules", grams | $n=\frac mM$, $N=nN_A$ | [1](#1-moles) |
| $p$, $V$, $T$ before and after | $\frac{PV}{nT}$ stays the same | [2](#2-gas-laws) |
| pressure and density given, speed asked | $P=\frac13\rho v_{rms}^2$ | [3](#3-pressure) |
| "kinetic energy of a molecule" | $\frac32k_BT$, the same for every gas | [4](#4-temperature) |
| "rms speed", "average speed" | $\sqrt{\frac{3RT}M}$; kelvin and kg | [5](#5-speeds) |
| "degrees of freedom" | atoms, straight or bent, vibration | [6](#6-equipartition) |
| "internal energy", "heat given" | $\frac f2nRT$; $C_V$, $C_P$ | [7](#7-specific-heats) |
| "mixture", $\gamma$ of a mixture | mean $C_V$ over the moles | [8](#8-mixtures) |
| a graph number–speed | area = number of molecules | [9](#9-maxwell) |
| "mean free path", "collision frequency" | how crowded? $\lambda=\frac{1}{\sqrt2\pi d^2n}$ | [10](#10-mean-free-path) |
| piston, joined vessels, open bottle | what is equal, what is constant? | [11](#11-vessels) |
| "tiny hole", "leaks" | rate $\propto\frac{P}{\sqrt{MT}}$ | [12](#12-real-gases) |

</details>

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Grams, moles and numbers of molecules are mixed.

**When does it fail?** $22.4$ litres per mole only at $0\ °$C and $1$ atm.

**Do not mix it up with.** $N$ counts molecules, $n$ counts moles.

**Small example.** $36$ g of water ($M=18$). Molecules?

$2$ mol, $1.2\times10^{24}$.

**30-second question.** Which has more molecules: $2$ g of hydrogen or $32$ g of oxygen?

<details><summary>Answer</summary>

Equal: $1$ mol each.

</details>

</details>

📖 [Lesson 1: Counting molecules](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA6](./06-iit-jee.md#ja6) [JA8](./06-iit-jee.md#ja8)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- The state of a gas changes.
- First ask: which of $P,V,n,T$ stays constant?

**When does it fail?** Celsius and gauge pressure give wrong answers.

**Do not mix it up with.** Closed vessel: $n$ constant. Open vessel: $P$ constant, $n$ changes.

**Small example.** $2$ atm at $300$ K, closed and rigid, heated to $450$ K. Pressure?

$2\cdot\dfrac{450}{300}=3$ atm.

**30-second question.** $20\ °$C is heated to $40\ °$C. Does the pressure double?

<details><summary>Answer</summary>

No: $\dfrac{313}{293}=1.07$.

</details>

</details>

📖 [Lesson 2: One law for all gases](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [M8](./02-solved-numericals.md#m8) [M11](./02-solved-numericals.md#m11) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Molecules hit a wall: pressure from momentum.

**When does it fail?** $P=\tfrac13\rho v^2$ needs $v_{rms}$, not the average speed.

**Do not mix it up with.** Elastic bounce: change $2mv$, not $mv$.

**Small example.** $\rho=1\ \mathrm{kg/m^3}$, $v_{rms}=300$ m/s. Pressure?

$\tfrac13(9\times10^4)=3\times10^4$ Pa.

**30-second question.** Twice as many molecules, same temperature. Pressure?

<details><summary>Answer</summary>

Twice: twice as many hits.

</details>

</details>

📖 [Lesson 3: Pressure is drumming](./00-learn.md#l3) · ✏️ [B8](./02-solved-numericals.md#b8) [M15](./02-solved-numericals.md#m15) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA4](./06-iit-jee.md#ja4) [JA9](./06-iit-jee.md#ja9)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "Kinetic energy per molecule", "same temperature".

**When does it fail?** $\tfrac32k_BT$ is only the energy of moving from place to place, not of turning.

**Do not mix it up with.** Same temperature: same **energy**, not same speed.

**Small example.** Helium and argon at $300$ K: ratio of kinetic energies per molecule?

$1:1$.

**30-second question.** The vessel is carried in a fast train. Is the gas hotter?

<details><summary>Answer</summary>

No. Ordered motion is not temperature.

</details>

</details>

📖 [Lesson 4: What temperature really is](./00-learn.md#l4) · ✏️ [B5](./02-solved-numericals.md#b5) [M7](./02-solved-numericals.md#m7) [A6](./02-solved-numericals.md#a6) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA2](./06-iit-jee.md#ja2) [JA3](./06-iit-jee.md#ja3)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A speed of molecules is asked.

**When does it fail?** $M$ in kg/mol, $T$ in kelvin, otherwise nonsense.

**Do not mix it up with.** $v_{mp}\lt v_{avg}\lt v_{rms}$ as $1.41:1.60:1.73$.

**Small example.** $T$ becomes $9$ times. $v_{rms}$?

$3$ times.

**30-second question.** Hydrogen and oxygen at the same $T$. Which is faster, how much?

<details><summary>Answer</summary>

Hydrogen, $\sqrt{16}=4$ times.

</details>

</details>

📖 [Lesson 5: How fast?](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [B10](./02-solved-numericals.md#b10) [M1](./02-solved-numericals.md#m1) [M13](./02-solved-numericals.md#m13) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA4](./06-iit-jee.md#ja4) [JA6](./06-iit-jee.md#ja6)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Before every question about $C_V$, $\gamma$ or internal energy.

**When does it fail?** At usual temperatures vibration does not count, unless the question says so.

**Do not mix it up with.** One vibration counts **two**: kinetic and potential.

**Small example.** $\mathrm{CO_2}$, no vibration. $f$?

Straight molecule: $3+2=5$.

**30-second question.** Why does a straight molecule have only two rotations?

<details><summary>Answer</summary>

Turning about its own axis carries practically no energy.

</details>

</details>

📖 [Lesson 7: Degrees of freedom: where energy can hide](./00-learn.md#l7) · ✏️ [B11](./02-solved-numericals.md#b11) [A7](./02-solved-numericals.md#a7) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Heat, internal energy or work of a gas.

**When does it fail?** $Q=nC_V\Delta T$ is only for constant volume.

**Do not mix it up with.** $C_P-C_V=R$ for every ideal gas.

**Small example.** $\gamma=\dfrac43$. Find $f$.

$\gamma=1+\dfrac2f$, $f=6$.

**30-second question.** Larger $f$: does $\gamma$ grow or fall?

<details><summary>Answer</summary>

It falls towards $1$.

</details>

</details>

📖 [Lesson 8: From freedom to specific heat](./00-learn.md#l8) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [M14](./02-solved-numericals.md#m14) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Two gases are in one vessel.

**When does it fail?** Never take the mean of the $\gamma$ values.

**Do not mix it up with.** Partial pressures go with **moles**, not with grams.

**Small example.** $1$ mol He and $1$ mol $\mathrm{N_2}$. $C_V$ of the mixture?

$\dfrac{1.5+2.5}2R=2R$.

**30-second question.** And $\gamma$?

<details><summary>Answer</summary>

$\dfrac{3}{2}=1.5$.

</details>

</details>

📖 [Lesson 9: Mixtures: weigh by moles](./00-learn.md#l9) · ✏️ [B15](./02-solved-numericals.md#b15) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- A distribution of speeds is given as a graph or a formula.

**When does it fail?** The top of the curve is not the average speed.

**Do not mix it up with.** Hotter: the hill moves right and gets **lower**, the area stays.

**Small example.** Speeds evenly spread from $0$ to $v_0$. Average?

$\dfrac{v_0}2$.

**30-second question.** And the rms speed there: larger or smaller than $\dfrac{v_0}2$?

<details><summary>Answer</summary>

Larger: $\dfrac{v_0}{\sqrt3}$.

</details>

</details>

📖 [Lesson 6: Not all are equal: the speed hill](./00-learn.md#l6) · ✏️ [B9](./02-solved-numericals.md#b9) [A3](./02-solved-numericals.md#a3) · 🎓 [JA9](./06-iit-jee.md#ja9)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- "How far between two hits", "how often".

**When does it fail?** $\lambda\propto T$ only at constant pressure.

**Do not mix it up with.** $d$ is the **diameter**.

**Small example.** Volume three times, same gas. $\lambda$?

Three times.

**30-second question.** Closed vessel is heated. Does $\lambda$ change?

<details><summary>Answer</summary>

No. The gas is as crowded as before.

</details>

</details>

📖 [Lesson 10: The mean free path](./00-learn.md#l10) · ✏️ [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A9](./02-solved-numericals.md#a9) [A12](./02-solved-numericals.md#a12) · 🎓 [JM1](./06-iit-jee.md#jm1)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Two parts of a gas are connected or separated by a piston.

**When does it fail?** Joined vessels do not get the mean pressure, unless volumes and temperatures are equal.

**Do not mix it up with.** Free piston: equal **pressure**. Fixed wall that lets heat through: equal **temperature**.

**Small example.** $1$ L at $5$ atm joined with $4$ L empty, same $T$. Pressure?

$5(1)=P(5)$, $P=1$ atm.

**30-second question.** Open bottle, $T$ doubled. How much gas is left?

<details><summary>Answer</summary>

Half.

</details>

</details>

📖 [Lesson 11: Pistons and joined vessels](./00-learn.md#l11) · ✏️ [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4) [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) · 🎓 [JA5](./06-iit-jee.md#ja5) [JA7](./06-iit-jee.md#ja7) [JA8](./06-iit-jee.md#ja8)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Gas leaks through a very small hole.

**When does it fail?** For a wide opening the pressures become equal instead.

**Do not mix it up with.** By **number** the light gas wins, by **mass** it may lose.

**Small example.** He and $\mathrm{CH_4}$ ($M=16$), equal pressure. Ratio of leak rates?

$\sqrt{\dfrac{16}4}=2:1$.

**30-second question.** What does a real gas need to behave like an ideal one?

<details><summary>Answer</summary>

Low pressure and high temperature.

</details>

</details>

📖 [Lesson 12: Leaks, heights, and hidden processes](./00-learn.md#l12) · ✏️ [A5](./02-solved-numericals.md#a5) [A11](./02-solved-numericals.md#a11) [A14](./02-solved-numericals.md#a14) [A15](./02-solved-numericals.md#a15) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8)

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
