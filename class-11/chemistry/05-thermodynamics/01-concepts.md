# Thermodynamics — Concepts

> **Class 11 · Chemistry · Chapter 5** — heat, work, enthalpy, Hess's law, entropy, Gibbs energy
> **Prerequisites:** [Mole Concept](../01-mole-concept/01-concepts.md); gas laws and $C_V$, $C_P$ from [Kinetic Theory](../../physics/11-Kinetic-Theory-of-Gases/01-concepts.md)
> **JEE weightage:** Very high. Work, enthalpy cycles and $\Delta G$ are asked every year. Equilibrium and Electrochemistry build on this chapter.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [System and state functions](#1-system)
2. [The first law and its signs](#2-first-law)
3. [Work of expansion](#3-work)
4. [Enthalpy and heat capacity](#4-enthalpy)
5. [Hess's law and enthalpies of formation](#5-hess)
6. [Bond enthalpy and other enthalpies](#6-bond)
7. [Entropy](#7-entropy)
8. [Gibbs energy: will it happen?](#8-gibbs)

**Advanced (JEE Main & Advanced depth):**

9. [Adiabatic changes and cycles](#9-adiabatic)
10. [Gibbs energy and the equilibrium constant](#10-dg-k)
11. [Born–Haber, solution and resonance](#11-cycles)
12. [Calculating entropy changes](#12-entropy-calc)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Thermodynamics concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "state function", "intensive" | does it depend on the way? on the size? | [1](#1-system) |
| "absorbs", "does work" | $\Delta U=q+w$, signs from the system | [2](#2-first-law) |
| "expands from ... to ..." | $-P_{ext}\Delta V$, or $-nRT\ln\frac{V_2}{V_1}$ if slow | [3](#3-work) |
| $\Delta H$ and $\Delta U$, warming, mixing | $\Delta n_gRT$; $nC\Delta T$ | [4](#4-enthalpy) |
| enthalpies of other reactions are given | Hess: add, turn, multiply | [5](#5-hess) |
| bond enthalpies | broken − formed | [6](#6-bond) |
| "more disorder", sign of $\Delta S$ | count moles of gas | [7](#7-entropy) |
| "spontaneous", "above which temperature" | $\Delta G=\Delta H-T\Delta S$ | [8](#8-gibbs) |
| "insulated", "adiabatic", closed loop | $q=0$; or $\Delta U=0$ | [9](#9-adiabatic) |
| $\Delta G^\circ$ and $K$ | $\Delta G^\circ=-RT\ln K$ | [10](#10-dg-k) |
| lattice, solution, benzene | round trip with one unknown | [11](#11-cycles) |
| "find $\Delta S$", entropy of the universe | reversible detour; surroundings separately | [12](#12-entropy-calc) |

</details>

---

<a id="1-system"></a>
## 1. System and state functions

![1. System and state functions](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The **system** is what we study. Everything else is the **surroundings**.

| System | Matter crosses | Energy crosses | Example |
|---|---|---|---|
| Open | yes | yes | tea in an open cup |
| Closed | no | yes | tea in a closed bottle |
| Isolated | no | no | perfect thermos flask |

**State functions** depend only on the state, not on the way to it: $U$, $H$, $S$, $G$, $T$, $P$, $V$. **Path functions** depend on the way: heat $q$ and work $w$.

- Around a closed cycle every state function returns to its value: $\Delta U = 0$, $\Delta H = 0$, $\Delta S = 0$.
- **Extensive** (grow with the amount): $U$, $H$, $S$, $G$, $V$, mass.
- **Intensive** (do not): $T$, $P$, density, all **molar** quantities.

> [!TIP]
> Climbing a hill: the height gained is a state function. The distance walked is a path function.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- "Which is a state function", "intensive or extensive".

**When does it fail?** $q$ and $w$ alone are not state functions, but their sum is.

**Do not mix it up with.** **State:** how it is. **Path:** how it came there.

**Small example.** Up a hill by two roads: what is equal?

The height, not the length of the way.

**30-second question.** $\Delta H$ for a full cycle?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 1: The account, seen from the system](./00-learn.md#l1) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [A2](./02-solved-numericals.md#a2) · 🎓 [JM2](./06-iit-jee.md#jm2)

---

<a id="2-first-law"></a>
## 2. The first law and its signs

![2. The first law and its signs](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Internal energy** $U$ is all the energy inside the system. Only changes of $U$ can be measured.
$$\boxed{\Delta U = q+w}$$

| | Positive | Negative |
|---|---|---|
| $q$ | heat goes **into** the system | heat goes out |
| $w$ | work done **on** the system (compression) | work done **by** it (expansion) |

- Isolated system: $\Delta U = 0$.
- No heat (adiabatic): $\Delta U = w$.
- Constant volume, only $P$–$V$ work: $\Delta U = q_V$.

> [!WARNING]
> **Physics books write** $\Delta U = Q-W$, where $W$ is the work done **by** the gas. Chemistry (IUPAC) uses $w$ done **on** the gas, so $w = -W$. Both are right. Never mix them in one problem.

> [!IMPORTANT]
> Everything is seen from the **system**. What it receives is $+$, what it gives away is $-$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Heat and work are given in words.

**When does it fail?** Physics often writes $w$ with the other sign. Here work done **by** the gas is negative.

**Do not mix it up with.** Into the system: $+$. Out of it: $-$.

**Small example.** Gives $50$ J of heat, $80$ J of work is done on it. $\Delta U$?

$-50+80=+30$ J.

**30-second question.** Cycle: $\Delta U=0$. $q$?

<details><summary>Answer</summary>

$-w$.

</details>

</details>

📖 [Lesson 1: The account, seen from the system](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B3](./02-solved-numericals.md#b3) · 🎓 [JM2](./06-iit-jee.md#jm2)

---

<a id="3-work"></a>
## 3. Work of expansion

![3. Work of expansion](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The gas works against the **outside** pressure:
$$\boxed{w = -P_{ext}\thinspace \Delta V}$$

| Way (ideal gas) | Work |
|---|---|
| Into a vacuum (free expansion) | $0$ |
| Against constant $P_{ext}$ | $-P_{ext}(V_2-V_1)$ |
| Reversible, constant $T$ | $-nRT\ln\dfrac{V_2}{V_1} = -nRT\ln\dfrac{P_1}{P_2}$ |
| Constant volume | $0$ |

**Reversible** means: so slowly that the outside pressure is always only a tiny bit different from the gas pressure. The change can be turned back at any moment.

$$\text{Units:}\quad 1\ \text{L atm} = 101.3\ \text{J} \qquad 1\ \text{L bar} = 100\ \text{J}$$

> [!IMPORTANT]
> Between the same two states at constant $T$, the reversible way gives the **most** work in expansion, and needs the **least** work in compression.

> [!WARNING]
> Use the outside pressure, not the pressure of the gas. They are equal only in a reversible change.

> [!TIP]
> Ideal gas at constant $T$: $\Delta U = 0$ and $\Delta H = 0$, so $q = -w$. True for reversible **and** irreversible changes.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A gas changes its volume.

**When does it fail?** $nRT\ln\dfrac{V_2}{V_1}$ only if **slow** (reversible) **and** $T$ constant.

**Do not mix it up with.** $P_{ext}$ is the pressure outside, not that of the gas.

**Small example.** $1$ L → $3$ L against $2$ atm?

$w=-4$ L atm.

**30-second question.** Into vacuum?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 2: Work: pushing the air away](./00-learn.md#l2), [Lesson 3: In one step or in many](./00-learn.md#l3) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [A1](./02-solved-numericals.md#a1) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA1](./06-iit-jee.md#ja1) [JA5](./06-iit-jee.md#ja5)

---

<a id="4-enthalpy"></a>
## 4. Enthalpy and heat capacity

![4. Enthalpy and heat capacity](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Most reactions happen in open vessels, at constant pressure. There the heat is the change of **enthalpy**, $H = U+PV$:
$$\boxed{\Delta H = q_P \qquad \Delta U = q_V \qquad \Delta H = \Delta U+\Delta n_g RT}$$

$\Delta n_g$ = moles of **gas** in products − moles of gas in reactants.

- $\Delta H<0$: **exothermic**, heat comes out. $\Delta H>0$: **endothermic**.

**Heat capacity:** $q = nC\Delta T = mc\Delta T$. For an ideal gas $C_P-C_V = R$ per mole, and always
$$\Delta U = nC_V\Delta T \qquad \Delta H = nC_P\Delta T$$

**Measuring heat:**

| Calorimeter | Constant | Gives |
|---|---|---|
| Bomb (closed steel vessel) | volume | $\Delta U$ |
| Open cup | pressure | $\Delta H$ |

$$q_{reaction} = -C_{cal}\thinspace \Delta T$$

> [!WARNING]
> In $\Delta n_gRT$ use $R = 8.314$ J and change to kJ. At $298$ K, $RT = 2.48$ kJ/mol.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- "Constant pressure", "calorimeter", "warms from ... to".

**When does it fail?** In a closed steel vessel the heat is $\Delta U$, not $\Delta H$.

**Do not mix it up with.** $\Delta H=\Delta U+\Delta n_gRT$: count only **gases**.

**Small example.** $\mathrm{2SO_2+O_2\to2SO_3}$ (gases). $\Delta n_g$?

$2-3=-1$.

**30-second question.** $\Delta n_g=0$. Then?

<details><summary>Answer</summary>

$\Delta H=\Delta U$.

</details>

</details>

📖 [Lesson 4: Enthalpy: heat at open air](./00-learn.md#l4), [Lesson 5: Measuring heat](./00-learn.md#l5) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4) [M8](./02-solved-numericals.md#m8) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13) [A10](./02-solved-numericals.md#a10) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA2](./06-iit-jee.md#ja2) [JM4](./06-iit-jee.md#jm4)

---

<a id="5-hess"></a>
## 5. Hess's law and enthalpies of formation

![5. Hess's law and enthalpies of formation](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Hess's law:** the enthalpy change is the same in one step or in many, because $H$ is a state function.

- Turn an equation round: change the sign of $\Delta H$.
- Multiply an equation: multiply $\Delta H$.
- Add equations: add their $\Delta H$.

**Standard enthalpy of formation** $\Delta_fH^\circ$: **one** mole of a compound from its elements in their most stable form at $1$ bar. For those elements it is **zero**: $\mathrm{O_2(g)}$, graphite, $\mathrm{Br_2(l)}$, but not $\mathrm{O_3}$ or diamond.

$$\boxed{\Delta_rH^\circ = \sum\Delta_fH^\circ(\text{products})-\sum\Delta_fH^\circ(\text{reactants})}$$

With enthalpies of **combustion** (one mole burnt completely) it is the other way round:
$$\Delta_rH^\circ = \sum\Delta_cH^\circ(\text{reactants})-\sum\Delta_cH^\circ(\text{products})$$

> [!TIP]
> Do not learn the second rule by heart. Draw the cycle: elements at the bottom for formation, $\mathrm{CO_2}$ and $\mathrm{H_2O}$ at the bottom for combustion.

> [!WARNING]
> Look at the state: $\mathrm{H_2O(l)}$ $-285.8$, $\mathrm{H_2O(g)}$ $-241.8$ kJ/mol. The difference, $44$ kJ, is the vaporisation at $298$ K.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Several reactions with $\Delta H$, or a table of $\Delta_fH^\circ$.

**When does it fail?** $\Delta_fH^\circ=0$ only for elements in their normal form.

**Do not mix it up with.** **Formation:** products − reactants. **Combustion:** reactants − products.

**Small example.** $\mathrm{A\to B}$: $+10$, $\mathrm{C\to B}$: $+4$. $\mathrm{A\to C}$?

$10-4=+6$ kJ.

**30-second question.** You reverse an equation. What happens to $\Delta H$?

<details><summary>Answer</summary>

The sign changes.

</details>

</details>

📖 [Lesson 6: Hess: the way does not matter](./00-learn.md#l6) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [M15](./02-solved-numericals.md#m15) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM8](./06-iit-jee.md#jm8) [JA4](./06-iit-jee.md#ja4)

---

<a id="6-bond"></a>
## 6. Bond enthalpy and other enthalpies

![6. Bond enthalpy and other enthalpies](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Bond enthalpy:** energy to break one mole of a bond in the **gas**. Breaking costs, forming pays.
$$\boxed{\Delta_rH = \sum(\text{bonds broken})-\sum(\text{bonds formed})}$$

This gives only an estimate, because average values are used. All substances must be gases.

| Enthalpy of | Process (one mole) | Sign |
|---|---|---|
| Fusion, vaporisation, sublimation | solid → liquid, liquid → gas, solid → gas | $+$ |
| Atomisation | one mole of substance → free gas atoms | $+$ |
| Combustion | burning in excess $\mathrm{O_2}$ | $-$ for fuels |
| Neutralisation (strong acid + strong base) | one mole of water formed | $-57.1$ kJ |
| Solution | dissolving in much water | $+$ or $-$ |
| Lattice | ionic solid → free gas ions | $+$ |

$$\Delta_{sub}H = \Delta_{fus}H+\Delta_{vap}H$$

> [!NOTE]
> With a **weak** acid or base less heat comes out, because some is needed to ionise it. (HF is an exception: its small ions bind water very strongly.)

> [!WARNING]
> Formation: products − reactants. Bonds: broken − formed. The order is opposite. Mixing them up is the most common mistake here.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- "Bond enthalpy", "neutralisation", "atomisation".

**When does it fail?** Bond enthalpies are for **gases** and are mean values.

**Do not mix it up with.** Breaking costs $(+)$, forming pays $(-)$.

**Small example.** Broken $700$, formed $900$?

$\Delta H=-200$ kJ.

**30-second question.** Is energy stored in bonds set free by breaking them?

<details><summary>Answer</summary>

No, breaking always costs.

</details>

</details>

📖 [Lesson 7: Bonds: breaking costs, forming pays](./00-learn.md#l7) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M7](./02-solved-numericals.md#m7) [M14](./02-solved-numericals.md#m14) · 🎓 [JM9](./06-iit-jee.md#jm9)

---

<a id="7-entropy"></a>
## 7. Entropy

![7. Entropy](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Entropy** $S$ measures in how many ways energy and particles can be spread. More freedom of movement means more entropy.
$$\boxed{\Delta S = \frac{q_{rev}}{T}}$$

**It grows when:** solid → liquid → gas; more moles of gas are formed; the gas gets more space; temperature rises; substances mix.

**The second law:** in every spontaneous change the **total** entropy grows:
$$\Delta S_{total} = \Delta S_{sys}+\Delta S_{surr}>0 \qquad \Delta S_{surr} = -\frac{\Delta H}{T}$$

(The last formula holds at constant $T$ and $P$.) At equilibrium $\Delta S_{total} = 0$.

**Third law:** a perfect crystal at $0$ K has $S = 0$. So entropies are **absolute**: even elements have $S^\circ>0$.

> [!WARNING]
> The entropy of the **system** may fall in a spontaneous change. Water freezes at $-10$ °C because the heat it gives raises the entropy of the surroundings even more.

> [!TIP]
> For a change of state at its equilibrium temperature: $\Delta S = \dfrac{\Delta H}T$. Many liquids have $\Delta_{vap}S$ near $88$ J/(K mol). Water has $109$, because of its hydrogen bonds.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- The sign of $\Delta S$, or melting and boiling at the right temperature.

**When does it fail?** $\dfrac{\Delta H}T$ only in equilibrium.

**Do not mix it up with.** Entropy of the **system** may fall. That of the universe never falls.

**Small example.** $\mathrm{NH_4Cl(s)\to NH_3(g)+HCl(g)}$: sign?

$+$: two moles of gas.

**30-second question.** Freezing: sign for the water?

<details><summary>Answer</summary>

$-$.

</details>

</details>

📖 [Lesson 9: Entropy: how many ways](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [B15](./02-solved-numericals.md#b15) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA7](./06-iit-jee.md#ja7)

---

<a id="8-gibbs"></a>
## 8. Gibbs energy: will it happen?

![8. Gibbs energy: will it happen?](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At constant $T$ and $P$ one number of the **system** decides:
$$\boxed{\Delta G = \Delta H-T\Delta S}$$

$\Delta G<0$: spontaneous. $\Delta G = 0$: equilibrium. $\Delta G>0$: the reverse is spontaneous.

| $\Delta H$ | $\Delta S$ | Spontaneous | Example |
|---|---|---|---|
| $-$ | $+$ | always | burning of petrol |
| $+$ | $-$ | never | $\mathrm{3O_2\to2O_3}$ |
| $-$ | $-$ | at **low** $T$ | freezing, $\mathrm{NH_3}$ formation |
| $+$ | $+$ | at **high** $T$ | melting, breaking of $\mathrm{CaCO_3}$ |

**Change-over temperature:** $T = \dfrac{\Delta H}{\Delta S}$.

From tables: $\Delta_rG^\circ = \sum\Delta_fG^\circ(\text{products})-\sum\Delta_fG^\circ(\text{reactants})$.

> [!IMPORTANT]
> **Spontaneous does not mean fast.** Diamond should turn into graphite, but we never see it. Speed is another chapter.

> [!NOTE]
> $-\Delta G$ is also the greatest useful work (other than $P$–$V$ work) that the change can give, for example in a battery.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "By itself", "spontaneous", "above which temperature".

**When does it fail?** Spontaneous does not mean fast.

**Do not mix it up with.** $\Delta H$ in kJ, $\Delta S$ in J: change one of them.

**Small example.** $\Delta H=+30$ kJ, $\Delta S=+100$ J/K. Turning point?

$300$ K.

**30-second question.** $\Delta H\lt 0$, $\Delta S\gt 0$: when spontaneous?

<details><summary>Answer</summary>

Always.

</details>

</details>

📖 [Lesson 10: Gibbs: one number decides](./00-learn.md#l10) · ✏️ [B14](./02-solved-numericals.md#b14) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6) [JA3](./06-iit-jee.md#ja3)

---

<a id="9-adiabatic"></a>
## 9. Adiabatic changes and cycles

![9. Adiabatic changes and cycles](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Adiabatic:** $q = 0$. For an ideal gas in **any** adiabatic change:
$$\boxed{w = \Delta U = nC_V(T_2-T_1) = \frac{P_2V_2-P_1V_1}{\gamma-1}}$$

| | How to find $T_2$ |
|---|---|
| Reversible | $TV^{\gamma-1}$, $PV^\gamma$ and $T^\gamma P^{1-\gamma}$ are constant |
| Irreversible against constant $P_{ext}$ | $nC_V(T_2-T_1) = -P_{ext}(V_2-V_1)$ |

- An expanding gas cools, because it pays for the work from its own energy.
- The reversible expansion does more work, so it cools **more**.

**Cycles on a** $P$–$V$ **diagram.** $\Delta U = 0$, so $q = -w$. The size of the net work is the **area inside**.

- Clockwise: the gas does net work, $w<0$ (an engine).
- Anticlockwise: $w>0$ (a refrigerator).

> [!WARNING]
> Never use $PV^\gamma$ = constant for a sudden expansion. This is the favourite trap of JEE Advanced.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "Insulated", "adiabatic", "rectangle on a $P$–$V$ diagram".

**When does it fail?** $PV^\gamma$ is constant only in a **slow** adiabatic change.

**Do not mix it up with.** Fast: use only $nC_V\Delta T=-P_{ext}\Delta V$.

**Small example.** Monatomic gas, slow, volume $\times8$: $T$?

A quarter.

**30-second question.** Gas does work without heat. Temperature?

<details><summary>Answer</summary>

It falls.

</details>

</details>

📖 [Lesson 12: Without heat: slow and sudden](./00-learn.md#l12) · ✏️ [A2](./02-solved-numericals.md#a2) [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) [A9](./02-solved-numericals.md#a9) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA5](./06-iit-jee.md#ja5) [JA6](./06-iit-jee.md#ja6)

---

<a id="10-dg-k"></a>
## 10. Gibbs energy and the equilibrium constant

![10. Gibbs energy and the equilibrium constant](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta G = \Delta G^\circ+RT\ln Q \qquad \Delta G^\circ = -RT\ln K = -2.303\thinspace RT\log K}$$

| $\Delta G^\circ$ | $K$ | At equilibrium |
|---|---|---|
| negative | above $1$ | more products |
| zero | $1$ | neither side wins |
| positive | below $1$ | more reactants |

At $298$ K: $\Delta G^\circ = -5.71\log K$ kJ/mol. So every $5.71$ kJ changes $K$ by a factor of $10$.

**Temperature and** $K$ (van 't Hoff):
$$\ln\frac{K_2}{K_1} = \frac{\Delta H^\circ}{R}\left(\frac1{T_1}-\frac1{T_2}\right)$$

> [!WARNING]
> At equilibrium $\Delta G = 0$, **not** $\Delta G^\circ = 0$. $\Delta G^\circ$ is a fixed number for a reaction at one temperature.

> [!NOTE]
> $\Delta G^\circ>0$ does not mean that nothing happens. Some product always forms, until $Q = K$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- $K$ and $\Delta G^\circ$ in one question.

**When does it fail?** $\Delta G^\circ\gt 0$ does not mean "no reaction". It means $K\lt 1$.

**Do not mix it up with.** $\Delta G=0$: equilibrium. $\Delta G^\circ=0$: $K=1$.

**Small example.** $\Delta G^\circ=-11.42$ kJ at $298$ K?

$\log K=2$, $K=100$.

**30-second question.** At equilibrium: $\Delta G$?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 11: The valley: how far does it go?](./00-learn.md#l11) · ✏️ [M11](./02-solved-numericals.md#m11) [A11](./02-solved-numericals.md#a11) · 🎓 [JA8](./06-iit-jee.md#ja8) [JA9](./06-iit-jee.md#ja9)

---

<a id="11-cycles"></a>
## 11. Born–Haber, solution and resonance

![11. Born–Haber, solution and resonance](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

All three are Hess's law with other names.

**Born–Haber cycle** for NaCl:
$$\Delta_fH = \Delta_{sub}H+IE+\tfrac12\Delta_{bond}H+\Delta_{eg}H-\Delta_{lattice}H$$

Here the lattice enthalpy is for $\mathrm{NaCl(s)\to Na^+(g)+Cl^-(g)}$, so it is positive.

**Dissolving a salt:** break the crystal, then surround the ions with water:
$$\Delta_{sol}H = \Delta_{lattice}H+\Delta_{hyd}H$$

**Hydration of a salt:** $\Delta H$(anhydrous salt dissolves) − $\Delta H$(hydrated crystal dissolves).

**Resonance energy** = how much lower the real molecule lies than its best single structure. For benzene about $150$ kJ/mol.

**Reaction enthalpy at another temperature** (Kirchhoff):
$$\Delta H_2 = \Delta H_1+\Delta C_P(T_2-T_1)$$

> [!TIP]
> Draw the cycle as a map with arrows. Going along an arrow: $+\Delta H$. Against it: $-\Delta H$. Around the whole loop the sum is zero.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A value cannot be measured directly.

**When does it fail?** Take half of the bond enthalpy for **one** Cl atom.

**Do not mix it up with.** Write both ways, set them equal.

**Small example.** Lattice $+780$, hydration $-776$. Solution?

$+4$ kJ/mol.

**30-second question.** Benzene gives less heat than expected. Is it more stable?

<details><summary>Answer</summary>

Yes, it lies lower.

</details>

</details>

📖 [Lesson 8: Round trips: crystals, solutions, resonance](./00-learn.md#l8) · ✏️ [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6) [A14](./02-solved-numericals.md#a14)

---

<a id="12-entropy-calc"></a>
## 12. Calculating entropy changes

![12. Calculating entropy changes](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Change | $\Delta S$ of the system |
|---|---|
| Ideal gas, any change | $nC_V\ln\dfrac{T_2}{T_1}+nR\ln\dfrac{V_2}{V_1}$ |
| Ideal gas, constant $T$ | $nR\ln\dfrac{V_2}{V_1}$ |
| Heating at constant $P$ | $nC_P\ln\dfrac{T_2}{T_1}$ |
| Change of state at equilibrium | $\dfrac{\Delta H}T$ |
| Reversible adiabatic | $0$ |
| Reaction | $\sum S^\circ(\text{products})-\sum S^\circ(\text{reactants})$ |

**For an irreversible change** find a reversible detour between the **same** two states. $S$ is a state function, so the detour gives the right $\Delta S$.

**Surroundings:** they are large and stay at $T$. Use the **real** heat: $\Delta S_{surr} = -\dfrac{q_{real}}T$.

| Isothermal expansion | Gas | Surroundings | Total |
|---|---|---|---|
| reversible | $nR\ln\frac{V_2}{V_1}$ | $-nR\ln\frac{V_2}{V_1}$ | $0$ |
| into a vacuum | $nR\ln\frac{V_2}{V_1}$ | $0$ | positive |

> [!IMPORTANT]
> Isentropic ($\Delta S = 0$) is only the **reversible** adiabatic change. A fast adiabatic expansion has $q = 0$, but $\Delta S>0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- $\Delta S$ has to be calculated, or "of the universe".

**When does it fail?** $q$ in $\dfrac qT$ must be the **reversible** heat for the system.

**Do not mix it up with.** Surroundings: always the **real** heat, with opposite sign.

**Small example.** $1$ mol gas, volume $\times2$, $T$ constant?

$R\ln2=5.76$ J/K.

**30-second question.** Reversible: $\Delta S$ of the universe?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 13: Calculating entropy: find a slow detour](./00-learn.md#l13) · ✏️ [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8) [A13](./02-solved-numericals.md#a13) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Signs of heat and work | [B1](./02-solved-numericals.md#b1--first-law), [B2](./02-solved-numericals.md#b2--work-of-expansion) | [P1](./03-practice.md#p1--squeezing-a-gas) | [A2](./02-solved-numericals.md#a2--round-trip-on-a-pv-diagram), [P33](./03-practice.md#p33--triangle-on-the-diagram) |
| Reversible and irreversible | [M1](./02-solved-numericals.md#m1--slow-expansion-at-constant-temperature) | [M2](./02-solved-numericals.md#m2--fast-or-slow) | [A1](./02-solved-numericals.md#a1--one-step-two-steps-many-steps), [P42](./03-practice.md#p42--pushing-hard) |
| $\Delta H$ and $\Delta U$ | [B7](./02-solved-numericals.md#b7--enthalpy-and-internal-energy) | [M3](./02-solved-numericals.md#m3--bomb-calorimeter), [M4](./02-solved-numericals.md#m4--from-internal-energy-to-enthalpy) | [M13](./02-solved-numericals.md#m13--energy-of-evaporation) |
| Hess's law | [B8](./02-solved-numericals.md#b8--burning-methane), [B10](./02-solved-numericals.md#b10--hesss-law) | [M5](./02-solved-numericals.md#m5--formation-from-combustion), [M6](./02-solved-numericals.md#m6--adding-hydrogen-to-ethene) | [A14](./02-solved-numericals.md#a14--water-in-a-crystal) |
| Bond enthalpy | [B11](./02-solved-numericals.md#b11--bond-enthalpies) | [M7](./02-solved-numericals.md#m7--average-ch-bond), [P23](./03-practice.md#p23--the-oh-bond) | [P45](./03-practice.md#p45--the-cc-bond-in-ethane) |
| Heat and calorimetry | [B6](./02-solved-numericals.md#b6--warming-a-metal) | [M8](./02-solved-numericals.md#m8--from-ice-to-steam), [M12](./02-solved-numericals.md#m12--mixing-hot-and-cold-water) | [P26](./03-practice.md#p26--warm-neutralisation), [A12](./02-solved-numericals.md#a12--fuel-for-a-climber) |
| Born–Haber and resonance | [P35](./03-practice.md#p35--dissolving-common-salt) | [A5](./02-solved-numericals.md#a5--bornhaber-cycle) | [A6](./02-solved-numericals.md#a6--resonance-energy-of-benzene), [P31](./03-practice.md#p31--two-electrons-for-oxygen) |
| Adiabatic changes | [P32](./03-practice.md#p32--fire-by-pressure) | [A3](./02-solved-numericals.md#a3--slow-expansion-without-heat) | [A4](./02-solved-numericals.md#a4--fast-expansion-without-heat) |
| Entropy | [B13](./02-solved-numericals.md#b13--entropy-of-melting), [B15](./02-solved-numericals.md#b15--sign-of-the-entropy-change) | [P38](./03-practice.md#p38--warming-and-entropy), [P39](./03-practice.md#p39--hotter-and-larger) | [A7](./02-solved-numericals.md#a7--freezing-below-zero), [A13](./02-solved-numericals.md#a13--same-change-different-surroundings) |
| Gibbs energy | [B14](./02-solved-numericals.md#b14--gibbs-energy-of-ammonia) | [M9](./02-solved-numericals.md#m9--when-does-limestone-break-up), [M10](./02-solved-numericals.md#m10--boiling-water) | [P40](./03-practice.md#p40--hydrogen-on-the-sun), [P41](./03-practice.md#p41--coupled-reactions-in-the-body) |
| $\Delta G^\circ$ and $K$ | [M11](./02-solved-numericals.md#m11--from-gibbs-energy-to-k) | [P22](./03-practice.md#p22--from-k-to-gibbs-energy) | [A11](./02-solved-numericals.md#a11--brown-gas), [P43](./03-practice.md#p43--equilibrium-at-another-temperature) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> $\Delta U = q+w$, seen from the system, with $w = -P_{ext}\Delta V$. At constant pressure the heat is $\Delta H$, and $\Delta H = \Delta U+\Delta n_gRT$. $H$ is a state function, so equations can be added like algebra. A change happens by itself if the total entropy grows, which means $\Delta G = \Delta H-T\Delta S<0$. And $\Delta G^\circ = -RT\ln K$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
