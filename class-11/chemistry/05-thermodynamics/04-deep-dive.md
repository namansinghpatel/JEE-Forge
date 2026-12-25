# Thermodynamics — Deep Dive

> The habits that keep the signs right, and the ideas behind the formulas. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Which quantity is zero?](#1-which-is-zero)
2. [Why reversible work is the greatest](#2-reversible)
3. [Chemistry signs and physics signs](#3-signs)
4. [Hess's law as a map](#4-hess-map)
5. [Combustion or formation: which way round?](#5-which-way)
6. [Isothermal, adiabatic, free: side by side](#6-side-by-side)
7. [Why ΔG hides the whole universe](#7-delta-g)
8. [ΔG against T: read the graph](#8-ellingham)
9. [Stars, planets and thermodynamics](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-which-is-zero"></a>
## 1. Which quantity is zero?

![1. Which quantity is zero?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Find the zero first. The rest follows from $\Delta U = q+w$.

| Words in the question | Zero |
|---|---|
| rigid vessel, bomb, constant volume | $w$ |
| insulated, thermos, sudden, adiabatic | $q$ |
| ideal gas at constant temperature | $\Delta U$ and $\Delta H$ |
| cycle, returns to the start | $\Delta U$, $\Delta H$, $\Delta S$, $\Delta G$ |
| into a vacuum | $w$ |
| equilibrium at constant $T$, $P$ | $\Delta G$ |
| reversible | $\Delta S_{total}$ |

> [!TIP]
> "Ideal gas, insulated, into a vacuum": three zeros at once ($q$, $w$, $\Delta U$). So $\Delta T = 0$ too.

> [!WARNING]
> At constant temperature $q$ is **not** zero. Heat must flow to keep the temperature constant.

</details>

---

<a id="2-reversible"></a>
## 2. Why reversible work is the greatest

![2. Why reversible work is the greatest](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A piston carries a pile of sand. The gas lifts the sand.

- **One step:** remove all sand at once. The gas lifts only the empty piston: little work.
- **Two steps:** remove half, wait, remove the rest. More work.
- **Grain by grain:** at each moment the gas lifts the heaviest load it can. This is the reversible way, with the most work.

On a $P$–$V$ diagram the work is the area. Steps lie **below** the smooth curve in expansion. In compression they lie **above** it, so more work is needed.

$$\boxed{\lvert w_{rev}\rvert>\lvert w_{irr}\rvert\ \text{(expansion)} \qquad w_{rev}<w_{irr}\ \text{(compression)}}$$

> [!NOTE]
> For the same change of state $\Delta U$ is the same. So the reversible way also takes in the **most** heat: $q_{rev}>q_{irr}$.

</details>

---

<a id="3-signs"></a>
## 3. Chemistry signs and physics signs

![3. Chemistry signs and physics signs](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Chemistry (IUPAC) | Physics |
|---|---|---|
| First law | $\Delta U = q+w$ | $\Delta U = Q-W$ |
| Work means | done **on** the gas | done **by** the gas |
| Expansion | $w<0$ | $W>0$ |
| Formula | $w = -\int P\thinspace dV$ | $W = \int P\thinspace dV$ |

Heat has the same sign in both.

> [!TIP]
> Write at the top of the page which one you use. In a chemistry paper use the left column, unless the question says "work done **by** the gas". Then give that number: it is $-w$.

</details>

---

<a id="4-hess-map"></a>
## 4. Hess's law as a map

![4. Hess's law as a map](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Think of enthalpy as height. Every substance (with its state) is a place on the map.

1. Put the **reactants** at one place and the **products** at another.
2. Draw a third place that both can reach: elements, combustion products, or free atoms.
3. Walk from reactants to products over the third place.

| Third place | You need |
|---|---|
| elements | enthalpies of formation |
| $\mathrm{CO_2}$ and $\mathrm{H_2O}$ | enthalpies of combustion |
| gas atoms | bond enthalpies |
| gas ions | lattice enthalpy |

**All formulas of this chapter with** $\Sigma$ **signs come from this one picture.**

> [!TIP]
> When equations are given, look for a substance that appears in only **one** of them. It tells you at once how to use that equation.

</details>

---

<a id="5-which-way"></a>
## 5. Combustion or formation: which way round?

![5. Combustion or formation: which way round?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For **formation** the arrows start at the elements and go **to** the substances. You walk the reactant arrow backward, the product arrow forward: products − reactants.

For **combustion** the arrows start at the substances and go to $\mathrm{CO_2}$ and $\mathrm{H_2O}$. Now the reactant arrow is forward and the product arrow backward: reactants − products.

For **bonds** you first break the reactants into atoms (forward), then build the products (backward): broken − formed.

> [!IMPORTANT]
> One question decides everything: **do the arrows of my data start or end at my substances?**

**Quick test:** combustion of graphite is the same reaction as formation of $\mathrm{CO_2}$: both $-393.5$. Combustion of $\mathrm{H_2}$ is the same as formation of liquid water: both $-285.8$.

</details>

---

<a id="6-side-by-side"></a>
## 6. Isothermal, adiabatic, free: side by side

![6. Isothermal, adiabatic, free: side by side](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$1$ mol of a monatomic gas starts at $300$ K, $10$ atm and expands to $1$ atm:

| Way | Final $T$ | $w$ | $q$ |
|---|---|---|---|
| Isothermal, reversible | $300$ K | $-5.74$ kJ | $+5.74$ kJ |
| Isothermal, against $1$ atm | $300$ K | $-2.24$ kJ | $+2.24$ kJ |
| Adiabatic, reversible | $119$ K | $-2.25$ kJ | $0$ |
| Adiabatic, against $1$ atm | $192$ K | $-1.35$ kJ | $0$ |
| Free, insulated | $300$ K | $0$ | $0$ |

**What to notice:**

- Heat from outside helps: the isothermal gas does more work.
- The two adiabatic ways end at **different** temperatures. A reversible and an irreversible adiabatic change can never connect the same two states.
- On the diagram the adiabatic curve is **steeper** than the isothermal one.

> [!WARNING]
> Between the same starting point and the same final **pressure** the irreversible adiabatic gas ends hotter and larger.

</details>

---

<a id="7-delta-g"></a>
## 7. Why ΔG hides the whole universe

![7. Why ΔG hides the whole universe](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Start with the second law at constant $T$ and $P$:
$$\Delta S_{total} = \Delta S_{sys}-\frac{\Delta H_{sys}}T$$

Multiply by $-T$:
$$-T\Delta S_{total} = \Delta H-T\Delta S = \Delta G$$

So $\Delta G<0$ **means exactly** $\Delta S_{total}>0$. The surroundings are hidden inside $\Delta H$.

- An exothermic reaction helps itself by heating the surroundings.
- At high temperature the surroundings are already restless. The same heat adds less entropy there. So $\Delta H$ matters less and $\Delta S$ matters more.

> [!IMPORTANT]
> Low temperature: $\Delta H$ decides. High temperature: $\Delta S$ decides.

</details>

---

<a id="8-ellingham"></a>
## 8. ΔG against T: read the graph

![8. ΔG against T: read the graph](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\Delta G = \Delta H-T\Delta S$ is a straight line (if $\Delta H$ and $\Delta S$ hardly change):

- It meets the axis $T = 0$ at $\Delta H$.
- Its slope is $-\Delta S$.
- It crosses zero at $T = \dfrac{\Delta H}{\Delta S}$.

| Line | $\Delta S$ | Example |
|---|---|---|
| falls | positive | $\mathrm{CaCO_3}$ breaking up |
| rises | negative | $\mathrm{NH_3}$ formation |
| nearly flat | about zero | $\mathrm{C+O_2\to CO_2}$ |

> [!NOTE]
> You will meet these lines again in metallurgy (Ellingham diagram). The line of $\mathrm{2C+O_2\to2CO}$ falls, because gas moles increase. This is why hot carbon can win metals from their oxides.

</details>

---

<a id="9-astronomy"></a>
## 9. Stars, planets and thermodynamics

![9. Stars, planets and thermodynamics](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Why are there no molecules in hot stars?** For $\mathrm{H_2\to2H}$ both $\Delta H$ and $\Delta S$ are positive. Heat favours atoms. At $1$ bar the change-over is near $4400$ K. The Sun's surface ($5800$ K) holds nearly only atoms, while cool red stars show bands of molecules such as TiO.

**Between the stars** it is as cold as $10$ K. There $T\Delta S$ is tiny, so even weakly bound molecules survive.

**A planet's rain.** Water condenses when $\Delta G$ of the vapour → liquid change becomes negative. On Titan, at $94$ K, water is a rock and **methane** rains.

**The Sun pays the bill.** Plants build ordered sugar from $\mathrm{CO_2}$ and water. The entropy of the plant falls. Sunlight makes this possible, and the total entropy still grows.

> [!NOTE]
> The second law gives time its direction. Films of falling and breaking glass look strange backwards, because the total entropy would fall. Try [P40](./03-practice.md#p40--hydrogen-on-the-sun).

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $\Delta H$ in kJ, $\Delta S$ in J: change one of them.
- [ ] $\Delta n_g$ counts **gases** only.
- [ ] $P_{ext}$ in the work formula, not the gas pressure.
- [ ] $PV^\gamma$ only for **reversible** adiabatic changes.
- [ ] Constant $T$ does not mean $q = 0$.
- [ ] Per mole of what? "$\Delta H$ for $\mathrm{2CO}$" is twice the value for one CO.
- [ ] $\Delta_fH^\circ$ of an element: zero only in its **most stable** form.
- [ ] $S^\circ$ of an element is **not** zero.
- [ ] Bonds: broken − formed. Formation: products − reactants.
- [ ] $\Delta G = 0$ at equilibrium, not $\Delta G^\circ$.
- [ ] $\Delta S = \dfrac{\Delta H}T$ only at the equilibrium temperature.
- [ ] Spontaneous is not the same as fast.

</details>

