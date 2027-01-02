# Chemical Thermodynamics — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Chemistry signs: $\Delta U=q+w$, work **on** the gas is positive. $R=8.314\ \mathrm{J/(mol\ K)}$, $RT=2.48$ kJ/mol at $298$ K.

> 🎮 **Play the chapter:** [Camp on the glacier](https://namansinghpatel.github.io/JEE-Forge/play/chem-thermodynamics.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The account](#3-chemistry-signs-and-physics-signs)
2. [The free lid](#1-which-is-zero)
3. [Grain by grain](#2-reversible)
4. [A map of heights](#4-hess-map)
5. [Break and build](#5-which-way)
6. [Many ways to be messy](#entropy)
7. [One number decides](#7-delta-g)
8. [From yes-or-no to how much](#8-ellingham)
9. [Stars, planets and rain](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="3-chemistry-signs-and-physics-signs"></a>
## 🤿 1. The account

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** energy is never lost.<br>
**The next question:** how does a chemist keep the books?

🎬 Heat comes in, work goes out. The green bar is the account of the gas.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The account of a system">

<img src="./assets/deep/depth1.webp" width="600" alt="1. First law and signs">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **System:** the part we look at, for example the gas. All else are surroundings.

**Step 2.** Two doors only: **heat** $q$ and **work** $w$.

**Step 3.** What comes **in** counts plus, what goes out minus.

**Step 4.** $\Delta U=q+w$. $U$ depends only on the state, not on the way.

**Step 5.** Gas that pushes against an outer pressure: $w=-P_{ext}\Delta V$. It grows, so the work is negative.

**⭐ Result.** $$\Delta U=q+w\qquad w=-P_{ext}\ \Delta V$$

**📎 Also useful.**

| | Chemistry (IUPAC) | Physics |
|---|---|---|
| First law | $\Delta U=q+w$ | $\Delta U=Q-W$ |
| Work means | done **on** the gas | done **by** the gas |
| Expansion | $w\lt0$ | $W\gt 0$ |
| Formula | $w=-\int P\ dV$ | $W=\int P\ dV$ |

Heat has the same sign in both. Write at the top of the page which one you use. In a chemistry paper use the left column, unless the question says "work done **by** the gas". Then give that number: it is $-w$.

- $1$ L atm $=101.3$ J, $1$ L bar $=100$ J.
- **State functions:** $U,H,S,G,T,P,V$. **Path:** $q$ and $w$.
- **Extensive** (double with the amount): $U,H,S,V$, heat capacity. **Intensive:** $T,P$, density, molar values.

</details>

> 🟡 **Key idea:** Stand in the gas and ask: did I get something or give something?

> 🟢 **Tip:** Cycle: back at the start, so $\Delta U=0$ and $q=-w$.

> 🔴 **Careful:** In $w=-P\Delta V$ take the **outer** pressure, not the pressure of the gas.



### ✋ Your turn

A gas takes up $500$ J of heat and does $200$ J of work. $\Delta U$?

<details><summary>💡 Hint</summary>

$q=+500$, $w=-200$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{+300}$ **J**.

</details>

### 🎓 Exam level

A gas takes up $6.0$ kJ and grows from $10$ L to $30$ L against $2$ atm. Find $w$ and $\Delta U$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

L atm into J.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $w=-2\cdot20=-40$ L atm $=\mathbf{-4.05}$ **kJ**.

**Step 2.** $\Delta U=6.0-4.05=\mathbf{+1.95}$ **kJ**.

**🔍 Test.** More comes in than goes out: the gas gets warmer. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M12](./02-solved-numericals.md#m12) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P14](./03-practice.md#p14) · [P20](./03-practice.md#p20) · [JM2](./06-iit-jee.md#jm2) · [JM6](./06-iit-jee.md#jm6) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** In the laboratory nearly everything happens in open vessels. The air wants its part of the energy.

---

<a id="1-which-is-zero"></a>
## 🤿 2. The free lid

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\Delta U=q+w$.<br>
**The next question:** what does a thermometer in an open beaker really measure?

🎬 Left the lid is fixed, all heat stays inside. Right a part is used to lift the air.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Heating with a fixed lid and with a free lid">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Enthalpy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Fixed volume** (bomb): no work, $q_V=\Delta U$.

**Step 2.** **Fixed pressure** (open): the system pushes the air away: $q_P=\Delta U+P\Delta V$.

**Step 3.** This sum is so common that it has its own name: **enthalpy** $H=U+PV$. So $q_P=\Delta H$.

**Step 4.** Gases: $PV=nRT$, so $\Delta H=\Delta U+\Delta n_gRT$.

**Step 5.** $\Delta H$ negative: heat comes out, **exothermic**.

**⭐ Result.** $$\Delta H=\Delta U+\Delta n_g\ RT$$

**📎 Also useful.**

**Which quantity is zero? Find the zero first:**

| Words in the question | Zero |
|---|---|
| rigid vessel, bomb, constant volume | $w$ |
| insulated, thermos, sudden, adiabatic | $q$ |
| ideal gas at constant temperature | $\Delta U$ and $\Delta H$ |
| cycle, returns to the start | $\Delta U,\Delta H,\Delta S,\Delta G$ |
| into a vacuum | $w$ |
| equilibrium at constant $T$, $P$ | $\Delta G$ |
| reversible | $\Delta S_{total}$ |

- "Ideal gas, insulated, into a vacuum": three zeros at once ($q$, $w$, $\Delta U$). So $\Delta T=0$ too.
- **Calorimeter:** $q=C\Delta T$. Warm water is heat that the reaction lost: $\Delta H$ negative.
- $C_P-C_V=R$ per mole of gas.

</details>

> 🟡 **Key idea:** $\Delta U$: heat in a closed bomb. $\Delta H$: heat in an open beaker.

> 🟢 **Tip:** $\Delta n_g=0$ or no gases at all: $\Delta H=\Delta U$.

> 🔴 **Careful:** Constant temperature does **not** mean $q=0$. Heat must flow to keep it constant.



### ✋ Your turn

$\mathrm{N_2+3H_2\to2NH_3}$ at $298$ K. Find $\Delta H-\Delta U$.

<details><summary>💡 Hint</summary>

$2-4$.

</details>

<details><summary>✅ Answer</summary>

$-2\cdot2.48=\mathbf{-4.96}$ **kJ**.

</details>

### 🎓 Exam level

$0.78$ g of liquid benzene ($78$ g/mol) burn in a bomb with the heat capacity $10.0$ kJ/K. It gets $3.264$ K warmer. Find $\Delta U$ and $\Delta H$ per mole at $298$ K.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\mathrm{C_6H_6(l)+7.5O_2\to6CO_2+3H_2O(l)}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $32.64$ kJ from $0.01$ mol: $\Delta U=\mathbf{-3264}$ **kJ/mol**.

**Step 2.** $\Delta n_g=6-7.5=-1.5$.

**Step 3.** $\Delta H=-3264-1.5\cdot2.48=\mathbf{-3268}$ **kJ/mol**.

**🔍 Test.** The air pushes in, as gas disappears. So a bit more heat in the open. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M8](./02-solved-numericals.md#m8) · [M13](./02-solved-numericals.md#m13) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P15](./03-practice.md#p15) · [P17](./03-practice.md#p17) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [JM1](./06-iit-jee.md#jm1) · [JM3](./06-iit-jee.md#jm3) · [JM7](./06-iit-jee.md#jm7) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** How much work can a gas do at best?

---

<a id="2-reversible"></a>
## 🤿 3. Grain by grain

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $w=-P_{ext}\Delta V$.<br>
**The next question:** why do you get more work if you go slowly?

🎬 The blue area under the curve is the most that is possible. The steps lie below it.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Steps waste work">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Reversible work">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A piston carries a pile of sand. The gas lifts it when you take sand away.

**Step 2.** **One step:** all sand away at once. The gas lifts only the empty piston: little work.

**Step 3.** **Grain by grain:** at each moment it lifts the heaviest load it can. Most work: **reversible**.

**Step 4.** Sum of all tiny steps: $w=-\displaystyle\int P\ dV=-nRT\ln\dfrac{V_2}{V_1}$ (constant $T$).

**Step 5.** Insulated: the work comes from the gas itself, it cools: $PV^\gamma=$ const, $w=nC_V\Delta T$.

**⭐ Result.** $$w_{rev}=-nRT\ln\frac{V_2}{V_1}=-nRT\ln\frac{P_1}{P_2}$$

**📎 Also useful.**

**Side by side:** $1$ mol of a monatomic gas starts at $300$ K, $10$ atm and expands to $1$ atm:

| Way | Final $T$ | $w$ | $q$ |
|---|---|---|---|
| isothermal, reversible | $300$ K | $-5.74$ kJ | $+5.74$ kJ |
| isothermal, against $1$ atm | $300$ K | $-2.24$ kJ | $+2.24$ kJ |
| adiabatic, reversible | $119$ K | $-2.25$ kJ | $0$ |
| adiabatic, against $1$ atm | $192$ K | $-1.35$ kJ | $0$ |
| free, insulated | $300$ K | $0$ | $0$ |

- Heat from outside helps: the isothermal gas does more work.
- The two adiabatic ways end at **different** temperatures. They can never connect the same two states.
- The adiabatic curve is **steeper** than the isothermal one.
- In **compression** the steps lie above the curve: more work is needed.
- For the same change of state $\Delta U$ is the same. So $q_{rev}\gt q_{irr}$.

</details>

> 🟡 **Key idea:** Expansion: reversible gives the most. Compression: reversible costs the least.

> 🟢 **Tip:** $RT\ln2=1.72$ kJ and $RT\ln10=5.7$ kJ at room temperature.

> 🔴 **Careful:** $PV^\gamma=$ const only for **reversible** adiabatic changes. Irreversible: $nC_V\Delta T=-P_{ext}\Delta V$.



### ✋ Your turn

$1$ mol of gas doubles its volume reversibly at $300$ K. Work and heat?

<details><summary>💡 Hint</summary>

$\ln2=0.693$.

</details>

<details><summary>✅ Answer</summary>

$w=\mathbf{-1.73}$ **kJ**, $q=\mathbf{+1.73}$ **kJ**.

</details>

### 🎓 Exam level

$1$ mol of a monatomic gas ($300$ K, $10$ atm) expands insulated against a constant $1$ atm until it has $1$ atm. Find the final temperature and the work.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$C_V\Delta T=-P_{ext}(V_2-V_1)$, and $V=\frac{RT}P$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\frac32R(T-300)=-1\cdot R\left(\dfrac T1-\dfrac{300}{10}\right)$.

**Step 2.** $1.5T-450=-T+30$: $T=\mathbf{192}$ **K**.

**Step 3.** $w=1.5\cdot8.314\cdot(-108)=\mathbf{-1.35}$ **kJ**.

**🔍 Test.** Reversible it would reach $119$ K. Less work, less cooling. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [A15](./02-solved-numericals.md#a15) · [P16](./03-practice.md#p16) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P36](./03-practice.md#p36) · [P39](./03-practice.md#p39) · [P42](./03-practice.md#p42) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Gas work is small. The large heats come from reactions. Must we measure each of them?

---

<a id="4-hess-map"></a>
## 🤿 4. A map of heights

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $H$ depends only on the state.<br>
**The next question:** how do you find a reaction heat that nobody can measure?

🎬 The ball goes down directly, then over the middle step. It always arrives at the same depth.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Two ways down, the same height">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Hess's law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Think of enthalpy as **height**. Every substance is a place on the map.

**Step 2.** Two ways from start to goal have the same difference of height (**Hess**).

**Step 3.** So look for a third place that both can reach.

**Step 4.** Equation turned round: sign changes. Equation doubled: heat doubled.

**Step 5.** Add the equations like numbers. What stands on both sides falls out.

**⭐ Result.** the sum over any way from start to goal is the same

**📎 Also useful.**

| Third place | You need |
|---|---|
| elements | enthalpies of formation |
| $\mathrm{CO_2}$ and $\mathrm{H_2O}$ | enthalpies of combustion |
| gas atoms | bond enthalpies |
| gas ions | lattice enthalpy |

**All formulas of this chapter with $\Sigma$ signs come from this one picture.**

- **Formation enthalpy** $\Delta_fH^\circ$: $1$ mol from the elements in their most stable form. So it is zero for $\mathrm{O_2}$ and graphite, but not for $\mathrm{O_3}$ and diamond.
- **Another temperature** (Kirchhoff): $\Delta H_2=\Delta H_1+\Delta C_P(T_2-T_1)$.
- **Neutralising** strong acid with strong base: always $-57.1$ kJ/mol, because only $\mathrm{H^++OH^-\to H_2O}$ happens. Weak acid: less heat comes out.

</details>

> 🟡 **Key idea:** Draw the heights. Then no sign can go wrong.

> 🟢 **Tip:** Equations given? Look for a substance that appears in only **one** of them. It tells you at once how to use that equation.

> 🔴 **Careful:** Per mole of what? $\Delta H$ for $\mathrm{2CO}$ is twice the value for one CO.



### ✋ Your turn

$\mathrm{C+O_2\to CO_2}$: $-393.5$. $\mathrm{CO+\frac12O_2\to CO_2}$: $-283.0$. Heat of $\mathrm{C+\frac12O_2\to CO}$?

<details><summary>💡 Hint</summary>

Direct way minus second step.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-110.5}$ **kJ**.

</details>

### 🎓 Exam level

Find the formation enthalpy of methane from the combustion enthalpies: graphite $-393.5$, hydrogen $-285.8$, methane $-890.3$ kJ/mol.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Goal: $\mathrm{C+2H_2\to CH_4}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Burn C and $\mathrm{2H_2}$: $-393.5-571.6=-965.1$.

Then go from the burnt products back up to methane: $+890.3$.

$\Delta_fH=\mathbf{-74.8}$ **kJ/mol**.

**🔍 Test.** Methane lies a bit lower than the elements, so burning it gives a bit less than burning them. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B12](./02-solved-numericals.md#b12) · [M14](./02-solved-numericals.md#m14) · [A5](./02-solved-numericals.md#a5) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A14](./02-solved-numericals.md#a14) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P18](./03-practice.md#p18) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P35](./03-practice.md#p35) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** Products minus reactants, or the other way round? That costs most points in exams.

---

<a id="5-which-way"></a>
## 🤿 5. Break and build

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** the map of heights.<br>
**The next question:** which of the three formulas do I take, and with which order?

🎬 First up to single atoms, then down to the product.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Break, then build">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Formation, combustion, bonds">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One question decides all: **do the arrows of my data start or end at my substances?**

**Step 2.** **Formation:** they end there. Products $-$ reactants.

**Step 3.** **Combustion:** they start there. Reactants $-$ products.

**Step 4.** **Bonds:** first break the reactants (costs), then build the products (gives): broken $-$ formed.

**Step 5.** Only bonds that really change need to be counted.

**⭐ Result.** formation: P $-$ R $\qquad$ combustion: R $-$ P $\qquad$ bonds: broken $-$ formed

**📎 Also useful.**

- **Quick test:** combustion of graphite is the same reaction as formation of $\mathrm{CO_2}$: both $-393.5$. Combustion of $\mathrm{H_2}$ is the same as formation of liquid water: both $-285.8$.
- Bond enthalpies are **averages** and hold for **gases** only. Liquid? First evaporate it.
- **Resonance energy:** how much lower the real molecule lies than the one with fixed double bonds. Benzene: three times cyclohexene would give $-360$, measured $-208$: $152$ kJ/mol.
- Best fuel per gram: $\mathrm{H_2}$, $143$ kJ/g. Petrol about $47$.

</details>

> 🟡 **Key idea:** Start or end? One look at the arrow, then write the formula.

> 🟢 **Tip:** Average C–H bond: atomising $\mathrm{CH_4}$ ($1664$) $\div4=416$.

> 🔴 **Careful:** Breaking costs, building gives. "Energy is stored in bonds and comes out when they break" is **wrong**.



### ✋ Your turn

$\mathrm{H_2+Cl_2\to2HCl}$ with $436$, $242$, $431$ kJ/mol. $\Delta H$?

<details><summary>💡 Hint</summary>

$678-862$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-184}$ **kJ**.

</details>

### 🎓 Exam level

Hydrogen is added to ethene, $\mathrm{C_2H_4+H_2\to C_2H_6}$. Find $\Delta H$ (a) from bonds: C=C $612$, C–C $348$, H–H $436$, C–H $412$; (b) from combustion: $-1411$, $-286$, $-1560$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two formulas, two orders.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Broken $612+436=1048$, formed $348+2\cdot412=1172$: $\mathbf{-124}$ **kJ**.

**(b)** Reactants $-$ products: $-1411-286+1560=\mathbf{-137}$ **kJ**.

**🔍 Test.** (b) is measured and exact. (a) is $10\thinspace\%$ off, because bond values are averages. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [M15](./02-solved-numericals.md#m15) · [A6](./02-solved-numericals.md#a6) · [A12](./02-solved-numericals.md#a12) · [P9](./03-practice.md#p9) · [P13](./03-practice.md#p13) · [P19](./03-practice.md#p19) · [P23](./03-practice.md#p23) · [P34](./03-practice.md#p34) · [P45](./03-practice.md#p45) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Ice melts though it costs heat. So falling down is not the only wish of nature.

---

<a id="entropy"></a>
## 🤿 6. Many ways to be messy

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** heat alone does not decide.<br>
**The next question:** why does a gas fill a room, and never comes back into its corner?

🎬 The wall goes up, the gas spreads. No law forbids it to come back. It is just too unlikely.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Why the gas never comes back">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Entropy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Ten balls in two halves: all on the left happens once in $2^{10}=1024$ cases.

**Step 2.** With $6\cdot10^{23}$ molecules: never. Nature goes where there are the **most ways**.

**Step 3.** **Entropy** $S$ counts the ways: $S=k\ln W$. Gas $\gg$ liquid $\gt $ solid.

**Step 4.** Heat brings disorder too, and more so in a cold place: $\Delta S=\dfrac{q_{rev}}T$.

**Step 5.** **Second law:** in everything that happens by itself $\Delta S_{system}+\Delta S_{surroundings}\gt 0$.

**⭐ Result.** $$\Delta S=\frac{q_{rev}}T\qquad\Delta S_{total}\gt 0$$

**📎 Also useful.**

| Change | $\Delta S$ of the system |
|---|---|
| melting, boiling | $\frac{\Delta H}T$ (at that temperature) |
| gas grows at constant $T$ | $nR\ln\frac{V_2}{V_1}$ |
| warming at constant $P$ | $nC_P\ln\frac{T_2}{T_1}$ |
| reaction | $\sum S^\circ$(products) $-\sum S^\circ$(reactants) |

- Surroundings at constant $P$: $\Delta S_{surr}=-\frac{\Delta H}T$.
- More moles of gas: $S$ grows. Fewer: falls.
- **Third law:** a perfect crystal at $0$ K has $S=0$. So $S^\circ$ of an element is **not** zero.
- Water freezes at $-10$ °C: its entropy falls, but the heat makes the surroundings messier by more.

</details>

> 🟡 **Key idea:** Not "disorder is a law", but "there are more messy ways than tidy ones".

> 🟢 **Tip:** Count gas moles first. They nearly always decide the sign.

> 🔴 **Careful:** $\Delta S=\frac{\Delta H}T$ only **at the equilibrium temperature** of a phase change.



### ✋ Your turn

Ice melts at $273$ K with $6.01$ kJ/mol. $\Delta S$?

<details><summary>💡 Hint</summary>

$\frac{6010}{273}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{22}$ **J/(mol K)**.

</details>

### 🎓 Exam level

$1$ mol of gas doubles its volume at constant temperature: (a) reversibly, (b) into a vacuum. Find $\Delta S$ of system, surroundings and total.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$S$ of the gas depends only on the state.

</details>

<details><summary>✅ <b>Solution</b></summary>

**System:** both times $R\ln2=\mathbf{+5.76}$ **J/K**.

**Surroundings:** (a) gives the heat $RT\ln2$: $\mathbf{-5.76}$. (b) $q=0$: $\mathbf0$.

**Total:** (a) $\mathbf0$, (b) $\mathbf{+5.76}$ **J/K**.

**🔍 Test.** Only (b) runs by itself and cannot be turned back. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B15](./02-solved-numericals.md#b15) · [M10](./02-solved-numericals.md#m10) · [A7](./02-solved-numericals.md#a7) · [A13](./02-solved-numericals.md#a13) · [P4](./03-practice.md#p4) · [P10](./03-practice.md#p10) · [P12](./03-practice.md#p12) · [P24](./03-practice.md#p24) · [P38](./03-practice.md#p38) · [P44](./03-practice.md#p44)

⬇️ **Why go deeper?** Always adding up system and surroundings is tiring. Can the system decide alone?

---

<a id="7-delta-g"></a>
## 🤿 7. One number decides

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $\Delta S_{total}\gt 0$.<br>
**The next question:** can I judge a reaction without looking at the whole universe?

🎬 The hotter it gets, the larger TΔS. At 1111 K it overtakes ΔH, and limestone breaks up by itself.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Heat against order">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Gibbs energy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\Delta S_{total}=\Delta S-\dfrac{\Delta H}T$. Multiply by $-T$.

**Step 2.** $-T\Delta S_{total}=\Delta H-T\Delta S$. Call it $\Delta G$.

**Step 3.** So $\Delta G\lt0$ **means exactly** $\Delta S_{total}\gt 0$. The surroundings are hidden in $\Delta H$.

**Step 4.** Low temperature: $\Delta H$ decides. High temperature: $\Delta S$ decides.

**Step 5.** Change-over at $T=\dfrac{\Delta H}{\Delta S}$, where $\Delta G=0$.

**⭐ Result.** $$\Delta G=\Delta H-T\Delta S\qquad\Delta G\lt0:\ \text{runs by itself}$$

**📎 Also useful.**

| $\Delta H$ | $\Delta S$ | Runs by itself |
|---|---|---|
| $-$ | $+$ | always |
| $+$ | $-$ | never |
| $-$ | $-$ | when cold |
| $+$ | $+$ | when hot |

- An exothermic reaction helps itself by heating the surroundings. In hot surroundings the same heat adds less entropy.
- $-\Delta G$ is also the greatest **useful work** (battery: $\Delta G=-nFE$).
- **Coupling:** a reaction with $\Delta G\gt 0$ can be driven by another with more negative $\Delta G$. So our body works, with ATP.

</details>

> 🟡 **Key idea:** $\Delta G$ is the entropy of the whole world, written for one beaker.

> 🟢 **Tip:** Both signs equal: temperature decides. Signs different: always the same answer.

> 🔴 **Careful:** $\Delta H$ in kJ, $\Delta S$ in J: change one of them. And "by itself" does not mean fast: diamond does not turn to graphite in your life.



### ✋ Your turn

$\mathrm{N_2+3H_2\to2NH_3}$: $\Delta H=-92.4$ kJ, $\Delta S=-198.7$ J/K. $\Delta G$ at $298$ K?

<details><summary>💡 Hint</summary>

$0.1987\cdot298=59.2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-33.2}$ **kJ**.

</details>

### 🎓 Exam level

$\mathrm{CaCO_3\to CaO+CO_2}$: $\Delta H=178.3$ kJ, $\Delta S=160.5$ J/K. Does it run at $298$ K? From which temperature on (at $1$ bar $\mathrm{CO_2}$)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\Delta G=0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$298$ K:** $178.3-47.8=\mathbf{+130.5}$ **kJ**: no.

**Change-over:** $\dfrac{178\thinspace300}{160.5}=\mathbf{1111}$ **K**, about $840$ °C.

**🔍 Test.** Lime kilns work at about $900$ °C. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [P11](./03-practice.md#p11) · [P21](./03-practice.md#p21) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P41](./03-practice.md#p41) · [JM5](./06-iit-jee.md#jm5) · [JA3](./06-iit-jee.md#ja3) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** $\Delta G$ says yes or no. But most reactions stop somewhere in between.

---

<a id="8-ellingham"></a>
## 🤿 8. From yes-or-no to how much

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $\Delta G=\Delta H-T\Delta S$.<br>
**The next question:** how far does a reaction go?

<img src="./assets/deep/depth8.webp" width="600" alt="8. Gibbs energy, equilibrium and temperature">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\Delta G$ depends on the mixture: $\Delta G=\Delta G^\circ+RT\ln Q$.

**Step 2.** The reaction runs until $\Delta G=0$. Then $Q=K$.

**Step 3.** So $\Delta G^\circ=-RT\ln K$. Negative: $K\gt 1$, mostly products.

**Step 4.** $\Delta G^\circ$ against $T$ is a line: start $\Delta H^\circ$, steepness $-\Delta S^\circ$.

**Step 5.** Where it crosses zero, $K=1$.

**⭐ Result.** $$\Delta G^\circ=-RT\ln K$$

**📎 Also useful.**

| Line | $\Delta S$ | Example |
|---|---|---|
| falls | positive | $\mathrm{CaCO_3}$ breaking up |
| rises | negative | $\mathrm{NH_3}$ formation |
| nearly flat | about zero | $\mathrm{C+O_2\to CO_2}$ |

- You meet these lines again in metallurgy (**Ellingham**). The line of $\mathrm{2C+O_2\to2CO}$ falls, because gas moles increase. This is why hot carbon can win metals from their oxides.
- **Two temperatures:** $\ln\frac{K_2}{K_1}=\frac{\Delta H^\circ}R\left(\frac1{T_1}-\frac1{T_2}\right)$.

</details>

> 🟡 **Key idea:** Each $5.7$ kJ of $\Delta G^\circ$ is a factor $10$ in $K$ (at $298$ K).

> 🟢 **Tip:** Exothermic: $K$ falls when it gets hotter. Endothermic: $K$ grows.

> 🔴 **Careful:** At equilibrium $\Delta G=0$, **not** $\Delta G^\circ$.



### ✋ Your turn

$\Delta G^\circ=-11.4$ kJ/mol at $298$ K. $K$?

<details><summary>💡 Hint</summary>

Two times $5.7$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{100}$.

</details>

### 🎓 Exam level

Ammonia again: $\Delta H^\circ=-92.4$ kJ, $\Delta S^\circ=-198.7$ J/K. Find $K$ at $298$ K and the temperature with $K=1$. Why does the industry work at $700$ K all the same?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\Delta G^\circ=-33.2$ kJ.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$298$ K:** $\ln K=\dfrac{33.2}{2.48}=13.4$: $K\approx\mathbf{7\cdot10^5}$.

**$K=1$:** $T=\dfrac{92\thinspace400}{198.7}=\mathbf{465}$ **K**.

At room temperature it would be good, but so **slow** that nothing happens. So: hot for the speed, high pressure for the yield.

**🔍 Test.** Exothermic, so hotter means smaller $K$. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [P22](./03-practice.md#p22) · [P37](./03-practice.md#p37) · [P43](./03-practice.md#p43) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** The same four letters, $H,T,S,G$, also rule the stars.

---

<a id="9-astronomy"></a>
## 🤿 9. Stars, planets and rain

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** cold: $\Delta H$ decides. Hot: $\Delta S$.<br>
**The next question:** where in the universe are there molecules?

🎬 In the red star the atoms still hold hands. In hotter stars they fly alone.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Molecules need cold stars">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Molecules in stars">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\mathrm{H_2\to2H}$: $\Delta H=+436$ kJ, $\Delta S=+99$ J/K. Heat favours atoms.

**Step 2.** Change-over at $1$ bar near $4400$ K. So the Sun ($5800$ K) holds nearly only atoms, while cool red stars show bands of molecules such as TiO.

**Step 3.** **Between the stars:** $10$ K. There $T\Delta S$ is tiny, so even weakly bound molecules survive.

**Step 4.** **Rain:** vapour condenses when $\Delta G$ gets negative. On Titan, at $94$ K, water is a rock and **methane** rains.

**⭐ Result.** hot: atoms $\qquad$ cool: molecules $\qquad$ colder: rain, ice

**📎 Also useful.**

- **The Sun pays the bill.** Plants build ordered sugar from $\mathrm{CO_2}$ and water. The entropy of the plant falls. Sunlight makes this possible, and the total entropy still grows.
- **The arrow of time:** films of falling and breaking glass look strange backwards, because the total entropy would fall.
- The universe began in a very orderly state. Everything that happens lives on that.

</details>

> 🟡 **Key idea:** The same formula decides about limestone, rain and stars.

> 🔵 **Note:** Low pressure also favours atoms: in thin gas the change-over lies lower than $4400$ K.



### ✋ Your turn

Change-over temperature of $\mathrm{H_2\to2H}$ with the numbers above?

<details><summary>💡 Hint</summary>

$\frac{436\thinspace000}{99}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{4400}$ **K**.

</details>

### 🎓 Exam level

Methane: $\Delta_{vap}H=8.19$ kJ/mol, $\Delta_{vap}S=73.2$ J/K. Find the boiling point at $1$ bar and $\Delta G$ of evaporation on Titan ($94$ K). Is it liquid there?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\Delta G=0$ at the boiling point.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Boiling point:** $\dfrac{8190}{73.2}=\mathbf{112}$ **K**.

**At $94$ K:** $8.19-94\cdot0.0732=\mathbf{+1.3}$ **kJ**: it does not evaporate by itself. **Liquid**: lakes and rain.

**🔍 Test.** The probe Huygens saw river beds there in $2005$. Right.

</details>

🎯 **More of this kind:** [P40](./03-practice.md#p40)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The account | 1, 2, 3 | Heat and work are the only doors, slow ways give the most work. |
| Heights | 4, 5 | Enthalpy is a height, the way does not matter. |
| Chance | 6, 7, 8, 9 | Nature goes where there are the most ways, and $\Delta G$ counts them. |

### 🏁 The last dive

A climber burns ethanol, $\mathrm{C_2H_5OH(l)+3O_2\to2CO_2+3H_2O(l)}$. Formation enthalpies: ethanol $-277.7$, $\mathrm{CO_2}$ $-393.5$, water $-285.8$ kJ/mol. (a) Find $\Delta H$ and $\Delta U$ at $298$ K. (b) She melts $1$ kg of ice at $0$ °C ($6.01$ kJ/mol) and heats the water to $50$ °C ($4.18$ kJ per kg and K). $60\thinspace\%$ of the heat reaches the pot. How many grams of ethanol ($46$ g/mol)? (c) Which sign has $\Delta S_{total}$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Formation: products − reactants (depth 5).
2. $\Delta n_g$ (depth 2).
3. Heat for melting and warming (depths 1, 2), divided by $0.6$.
4. Second law (depth 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2(-393.5)+3(-285.8)+277.7=\mathbf{-1366.7}$ **kJ/mol**. $\Delta n_g=2-3=-1$: $\Delta U=-1366.7+2.5=\mathbf{-1364.2}$ **kJ/mol**.

**(b)** Melting: $\dfrac{1000}{18}\cdot6.01=334$ kJ. Warming: $4.18\cdot50=209$ kJ. Together $543$ kJ, divided by $0.6$: $905$ kJ. That is $\dfrac{905}{1367}=0.66$ mol $=\mathbf{30}$ **g**.

**(c)** **Positive.** It runs by itself.

**🔍 Does it make sense?** Melting costs more than warming by $50$ degrees. That is why melting snow takes so much fuel. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Camp on the glacier](https://namansinghpatel.github.io/JEE-Forge/play/chem-thermodynamics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Sign of $\Delta H$.** Does the beaker get warm? Then minus.
- **Burning:** always minus, for organic fuels $40$ to $55$ kJ per gram of hydrocarbon.
- **Sign of $\Delta S$.** Count gas moles.
- **Units.** J and kJ in one formula? Change one.
- **$\Delta H$ and $\Delta U$** differ only by some kJ. If more, look for a mistake.

</details>

> 🟢 **Tip:** Draw levels for Hess, and a small box with two arrows for $q$ and $w$. Ten seconds, no sign error.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **$\Delta H$ in kJ, $\Delta S$ in J:** change one of them.
> - [ ] **$\Delta n_g$** counts **gases** only.
> - [ ] **$P_{ext}$** in the work formula, not the gas pressure.
> - [ ] **$PV^\gamma$** only for **reversible** adiabatic changes.
> - [ ] **Constant $T$** does not mean $q=0$.
> - [ ] **Per mole of what?** $\Delta H$ for $\mathrm{2CO}$ is twice the value for one CO.
> - [ ] **$\Delta_fH^\circ$ of an element:** zero only in its **most stable** form.
> - [ ] **$S^\circ$ of an element** is **not** zero.
> - [ ] **Bonds:** broken − formed. **Formation:** products − reactants.
> - [ ] **$\Delta G=0$** at equilibrium, not $\Delta G^\circ$.
> - [ ] **$\Delta S=\frac{\Delta H}T$** only at the equilibrium temperature.
> - [ ] **Spontaneous** is not the same as fast.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
