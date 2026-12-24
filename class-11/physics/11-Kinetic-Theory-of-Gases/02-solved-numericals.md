# Kinetic Theory of Gases — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $R = 8.3\ \mathrm{J/(mol\ K)}$, $k_B = 1.38\times10^{-23}$ J/K, $N_A = 6.02\times10^{23}$. Gases are ideal. Diatomic gases do not vibrate unless stated.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Moles and molecules · [B2](#b2) Molecules in one cubic centimetre · [B3](#b3) Pressure after a change · [B4](#b4) Density of a gas · [B5](#b5) Energy of one molecule · [B6](#b6) rms speed of oxygen · [B7](#b7) Doubling the speed · [B8](#b8) Speed from pressure and density · [B9](#b9) Mean and rms of a few speeds · [B10](#b10) Light and heavy gas · [B11](#b11) Counting degrees of freedom · [B12](#b12) Internal energy · [B13](#b13) Specific heats of a diatomic gas · [B14](#b14) Heating at constant pressure · [B15](#b15) Partial pressures

**🟡 Medium** — [M1](#m1) Hydrogen as slow as oxygen · [M2](#m2) Air escapes from an open bottle · [M3](#m3) Two vessels are joined · [M4](#m4) One bulb is heated · [M5](#m5) Mixture of two gases · [M6](#m6) Mixing at different temperatures · [M7](#m7) Stopping a moving vessel · [M8](#m8) Bubble rising in a lake · [M9](#m9) Mean free path in air · [M10](#m10) What changes the mean free path? · [M11](#m11) Oxygen taken from a cylinder · [M12](#m12) An unusual expansion · [M13](#m13) Molecules break into atoms · [M14](#m14) Where does the heat go? · [M15](#m15) Molecules hitting a wall

**🔴 Advanced** — [A1](#a1) Piston between hot and cold · [A2](#a2) Heating against a spring · [A3](#a3) A made-up speed distribution · [A4](#a4) Air rushes into a vacuum · [A5](#a5) Leaking through a pinhole · [A6](#a6) Same temperature, different gases · [A7](#a7) Matching: gases and their numbers · [A8](#a8) How high for half the pressure? · [A9](#a9) How good must a vacuum be? · [A10](#a10) Partly broken molecules · [A11](#a11) Small hole or wide tube? · [A12](#a12) Mean free path statements · [A13](#a13) Heat along a straight line · [A14](#a14) Why is there no hydrogen in our air? · [A15](#a15) Hits on a wall

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Moles and molecules

![B1 Moles and molecules](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How many moles and how many molecules are there in $8$ g of helium ($M=4$ g/mol)?

**Step 1.** $n=\dfrac{8}{4}=2$ mol.

**Step 2.** $N=nN_A=2\times6.02\times10^{23}$.

**✅ Answer.** $2$ mol; $1.2\times10^{24}$ molecules

</details>

---

<a id="b2"></a>
### B2 · Molecules in one cubic centimetre

![B2 Molecules in one cubic centimetre](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** One mole of any ideal gas fills $22.4$ litres at STP. How many molecules are there in $1\ \mathrm{cm^3}$ at STP?

**Step 1.** $22.4$ L $=22400\ \mathrm{cm^3}$.

**Step 2.** $\dfrac{6.02\times10^{23}}{22400}$.

**✅ Answer.** $2.7\times10^{19}$, the same for every ideal gas

</details>

---

<a id="b3"></a>
### B3 · Pressure after a change

![B3 Pressure after a change](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas fills $2$ L at $1$ atm and $300$ K. It is compressed to $1$ L and heated to $450$ K. Find the new pressure.

**Step 1.** $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$.

**Step 2.** $P_2=1\times\dfrac21\times\dfrac{450}{300}$.

**✅ Answer.** $3$ atm

</details>

---

<a id="b4"></a>
### B4 · Density of a gas

![B4 Density of a gas](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the density of nitrogen ($M=28$ g/mol) at $10^5$ Pa and $300$ K.

**Step 1.** $PV=\dfrac mMRT\Rightarrow\rho=\dfrac{PM}{RT}$.

**Step 2.** $\dfrac{10^5(0.028)}{8.3(300)}$.

**✅ Answer.** $1.12\ \mathrm{kg/m^3}$

</details>

---

<a id="b5"></a>
### B5 · Energy of one molecule

![B5 Energy of one molecule](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the average translational kinetic energy of a gas molecule at $300$ K, in joule and in electron volt.

**Step 1.** $\tfrac32k_BT=1.5(1.38\times10^{-23})(300)$.

**Step 2.** Divide by $1.6\times10^{-19}$.

**✅ Answer.** $6.21\times10^{-21}$ J $=0.039$ eV, for **any** gas

</details>

---

<a id="b6"></a>
### B6 · rms speed of oxygen

![B6 rms speed of oxygen](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the rms speed of oxygen molecules ($M=32$ g/mol) at $300$ K.

**Step 1.** $v_{rms}=\sqrt{\dfrac{3RT}{M}}$ with $M=0.032$ kg/mol.

**Step 2.** $\sqrt{\dfrac{3(8.3)(300)}{0.032}}$.

**✅ Answer.** $483$ m/s

</details>

---

<a id="b7"></a>
### B7 · Doubling the speed

![B7 Doubling the speed](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** At what temperature is the rms speed of a gas twice its value at $27$ °C?

**Step 1.** $v_{rms}\propto\sqrt T$, so $T$ must be $4$ times larger.

**Step 2.** $4\times300$ K.

**✅ Answer.** $1200$ K $=927$ °C (not $108$ °C)

</details>

---

<a id="b8"></a>
### B8 · Speed from pressure and density

![B8 Speed from pressure and density](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas has pressure $10^5$ Pa and density $1.2\ \mathrm{kg/m^3}$. Find its rms speed.

**Step 1.** $P=\tfrac13\rho v_{rms}^2\Rightarrow v_{rms}=\sqrt{\dfrac{3P}{\rho}}$.

**✅ Answer.** $500$ m/s

</details>

---

<a id="b9"></a>
### B9 · Mean and rms of a few speeds

![B9 Mean and rms of a few speeds](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Five molecules have speeds $2,3,4,5,6$ (in units of $100$ m/s). Find their mean speed and rms speed.

**Step 1.** Mean $=\dfrac{20}{5}=4$.

**Step 2.** Mean square $=\dfrac{4+9+16+25+36}{5}=18$.

**✅ Answer.** $400$ m/s; $424$ m/s

</details>

---

<a id="b10"></a>
### B10 · Light and heavy gas

![B10 Light and heavy gas](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the ratio of the rms speeds of helium ($M=4$) and oxygen ($M=32$) at the same temperature.

**Step 1.** $v_{rms}\propto\dfrac1{\sqrt M}$: $\sqrt{\dfrac{32}{4}}$.

**✅ Answer.** $2.83:1$

</details>

---

<a id="b11"></a>
### B11 · Counting degrees of freedom

![B11 Counting degrees of freedom](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Give the degrees of freedom, without vibration, of He, $\mathrm{N_2}$, $\mathrm{CO_2}$ and $\mathrm{H_2O}$.

**Step 1.** All have $3$ translational.

**Step 2.** Straight molecules ($\mathrm{N_2}$, $\mathrm{CO_2}$) have $2$ rotational. Bent ones ($\mathrm{H_2O}$) have $3$.

**✅ Answer.** $3,\ 5,\ 5,\ 6$

</details>

---

<a id="b12"></a>
### B12 · Internal energy

![B12 Internal energy](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the internal energy of $2$ mol of a monatomic gas at $300$ K.

**Step 1.** $U=\tfrac f2nRT=\tfrac32(2)(8.3)(300)$.

**✅ Answer.** $7470$ J

</details>

---

<a id="b13"></a>
### B13 · Specific heats of a diatomic gas

![B13 Specific heats of a diatomic gas](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $C_V$, $C_P$ and $\gamma$ of a diatomic gas (no vibration).

**Step 1.** $C_V=\tfrac52R$, $\thickspace C_P=\tfrac52R+R$.

**Step 2.** $\gamma=\dfrac{7}{5}$.

**✅ Answer.** $20.75$ and $29.05$ J/(mol K); $1.4$

</details>

---

<a id="b14"></a>
### B14 · Heating at constant pressure

![B14 Heating at constant pressure](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2$ mol of a diatomic gas are heated by $10$ K at constant pressure. Find the heat given, the rise in internal energy and the work done by the gas.

**Step 1.** $Q=nC_P\Delta T=2(29.05)(10)=581$ J.

**Step 2.** $\Delta U=nC_V\Delta T=415$ J. $\thickspace W=nR\Delta T=166$ J.

**✅ Answer.** $581$ J $=415$ J $+\ 166$ J

</details>

---

<a id="b15"></a>
### B15 · Partial pressures

![B15 Partial pressures](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A vessel holds $32$ g of oxygen and $84$ g of nitrogen at a total pressure of $4$ atm. Find the partial pressure of each.

**Step 1.** Moles: $\dfrac{32}{32}=1$ and $\dfrac{84}{28}=3$.

**Step 2.** Pressure is shared in the ratio of **moles**: $1:3$.

**✅ Answer.** $1$ atm and $3$ atm

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Hydrogen as slow as oxygen

![M1 Hydrogen as slow as oxygen](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** At what temperature is the rms speed of hydrogen ($M=2$) equal to that of oxygen ($M=32$) at $300$ K?

> [!TIP]
> 🧭 **Think first.** $v_{rms}$ depends only on $\dfrac TM$.

**Step 1.** $\dfrac{T}{2}=\dfrac{300}{32}$.

**Step 2.** $T=\dfrac{600}{32}$.

**✅ Answer.** $18.75$ K

> [!WARNING]
> **Trap.** Turning the ratio over, which gives $4800$ K.

</details>

---

<a id="m2"></a>
### M2 · Air escapes from an open bottle

![M2 Air escapes from an open bottle](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** An open bottle of air at $27$ °C is heated to $127$ °C. What fraction of the air escapes?

> [!TIP]
> 🧭 **Think first.** Open means that pressure and volume stay the same. So $nT$ is constant.

**Step 1.** $n_1(300)=n_2(400)\Rightarrow n_2=\tfrac34n_1$.

**Step 2.** Escaped: $1-\tfrac34$.

**✅ Answer.** $25\%$

> [!WARNING]
> **Trap.** Using $\dfrac{27}{127}$. Always use kelvin.

</details>

---

<a id="m3"></a>
### M3 · Two vessels are joined

![M3 Two vessels are joined](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A $2$ L vessel at $3$ atm and a $3$ L vessel at $1$ atm hold gases at the same temperature. They are joined by a thin tube. Find the final pressure.

> [!TIP]
> 🧭 **Think first.** The total number of moles does not change. At one temperature, moles $\propto PV$.

**Step 1.** $P(2+3)=3(2)+1(3)$.

**Step 2.** $P=\dfrac95$.

**✅ Answer.** $1.8$ atm

> [!WARNING]
> **Trap.** Taking the average of the pressures, $2$ atm. The volumes are different.

</details>

---

<a id="m4"></a>
### M4 · One bulb is heated

![M4 One bulb is heated](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two equal bulbs joined by a thin tube hold gas at $1$ atm and $300$ K. One bulb is kept at $300$ K and the other is heated to $600$ K. Find the new pressure.

> [!TIP]
> 🧭 **Think first.** Gas moves until the **pressures** are equal. The number of moles in the two bulbs is then different.

**Step 1.** Moles before: $\dfrac{2(1)V}{300R}$. After: $\dfrac{PV}{300R}+\dfrac{PV}{600R}$.

**Step 2.** $\dfrac{2}{300}=P\cdot\dfrac{3}{600}$.

**✅ Answer.** $\tfrac43=1.33$ atm

> [!WARNING]
> **Trap.** Using the average temperature $450$ K, which gives $1.5$ atm.

</details>

---

<a id="m5"></a>
### M5 · Mixture of two gases

![M5 Mixture of two gases](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2$ mol of a monatomic gas are mixed with $3$ mol of a diatomic gas. Find $\gamma$ of the mixture.

> [!TIP]
> 🧭 **Think first.** Average $C_V$ over the moles. **Never** average $\gamma$.

**Step 1.** $C_V=\dfrac{2(1.5R)+3(2.5R)}{5}=2.1R$.

**Step 2.** $C_P=3.1R$. $\thickspace \gamma=\dfrac{3.1}{2.1}$.

**✅ Answer.** $1.48$

> [!WARNING]
> **Trap.** Averaging $\gamma$ values: $\dfrac{2(1.67)+3(1.4)}{5}=1.51$.

</details>

---

<a id="m6"></a>
### M6 · Mixing at different temperatures

![M6 Mixing at different temperatures](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In an insulated vessel, $2$ mol of helium at $300$ K are mixed with $1$ mol of oxygen at $600$ K. Find the final temperature.

> [!TIP]
> 🧭 **Think first.** No heat, no work: the total internal energy stays the same.

**Step 1.** $2(1.5R)(300)+1(2.5R)(600)=\left[2(1.5R)+2.5R\right]T$.

**Step 2.** $T=\dfrac{900+1500}{5.5}$.

**✅ Answer.** $436$ K

> [!WARNING]
> **Trap.** Averaging over moles only, which gives $400$ K. Oxygen stores more energy per mole.

</details>

---

<a id="m7"></a>
### M7 · Stopping a moving vessel

![M7 Stopping a moving vessel](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** An insulated vessel of helium ($M=4$ g/mol) moves at $100$ m/s and is suddenly stopped. By how much does the temperature of the gas rise?

> [!TIP]
> 🧭 **Think first.** The ordered kinetic energy of the gas becomes random energy.

**Step 1.** Per mole: $\tfrac12Mv^2=C_V\Delta T=\tfrac32R\Delta T$.

**Step 2.** $\Delta T=\dfrac{Mv^2}{3R}=\dfrac{0.004(10^4)}{24.9}$.

**✅ Answer.** $1.6$ K

> [!WARNING]
> **Trap.** Using the mass in grams.

</details>

---

<a id="m8"></a>
### M8 · Bubble rising in a lake

![M8 Bubble rising in a lake](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A bubble rises from a depth of $40$ m, where the water is at $7$ °C, to the surface at $27$ °C. By what factor does its volume grow? (Atmospheric pressure $10^5$ Pa, $g=10\ \mathrm{m/s^2}$)

> [!TIP]
> 🧭 **Think first.** Pressure below $=P_0+\rho gh$. The amount of gas is fixed.

**Step 1.** $P=10^5+1000(10)(40)=5\times10^5$ Pa.

**Step 2.** $\dfrac{V_2}{V_1}=\dfrac{P_1T_2}{P_2T_1}=5\times\dfrac{300}{280}$.

**✅ Answer.** $5.4$ times

> [!WARNING]
> **Trap.** Forgetting the atmospheric pressure, which gives $4$.

</details>

---

<a id="m9"></a>
### M9 · Mean free path in air

![M9 Mean free path in air](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the mean free path of air molecules at $273$ K and $1.01\times10^5$ Pa. Take $d=3\times10^{-10}$ m. How many diameters is this?

> [!TIP]
> 🧭 **Think first.** $\lambda=\dfrac{k_BT}{\sqrt2\pi d^2P}$.

**Step 1.** $\lambda=\dfrac{1.38\times10^{-23}(273)}{1.414\pi(9\times10^{-20})(1.01\times10^5)}$.

**Step 2.** $\dfrac{9.3\times10^{-8}}{3\times10^{-10}}$.

**✅ Answer.** $9.3\times10^{-8}$ m, about $310$ diameters

> [!WARNING]
> **Trap.** Using the radius for $d$, which makes $\lambda$ four times too big.

</details>

---

<a id="m10"></a>
### M10 · What changes the mean free path?

![M10 What changes the mean free path?](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas has mean free path $\lambda$ and collision frequency $f$. Find the new values if (i) the pressure is made $3$ times at constant temperature, (ii) the temperature is made $4$ times at constant volume.

> [!TIP]
> 🧭 **Think first.** $\lambda$ depends only on **how crowded** the gas is, $\dfrac NV$. $\thickspace f=\dfrac{v_{avg}}{\lambda}$.

**Step 1.** (i) $3$ times as crowded, same speed.

**Step 2.** (ii) Same crowding, speeds doubled.

**✅ Answer.** (i) $\dfrac\lambda3$, $3f$; (ii) $\lambda$, $2f$

> [!WARNING]
> **Trap.** Saying $\lambda\propto T$ always. That is true only at constant pressure.

</details>

---

<a id="m11"></a>
### M11 · Oxygen taken from a cylinder

![M11 Oxygen taken from a cylinder](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A $40$ L cylinder holds oxygen at $12\times10^5$ Pa and $300$ K. After some is used, the pressure is $8\times10^5$ Pa and the temperature $290$ K. What mass was used?

> [!TIP]
> 🧭 **Think first.** Find the moles before and after.

**Step 1.** $n_1=\dfrac{12\times10^5(0.04)}{8.3(300)}=19.3$ mol.

**Step 2.** $n_2=\dfrac{8\times10^5(0.04)}{8.3(290)}=13.3$ mol.

**Step 3.** $5.98\times32$ g.

**✅ Answer.** $191$ g

> [!WARNING]
> **Trap.** Leaving the volume in litres.

</details>

---

<a id="m12"></a>
### M12 · An unusual expansion

![M12 An unusual expansion](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas at $400$ K expands so that $PV^2$ stays constant. Its volume doubles. Find the final temperature.

> [!TIP]
> 🧭 **Think first.** Combine with $PV=nRT$ to get a relation between $T$ and $V$.

**Step 1.** $PV^2=(PV)V=nRT\cdot V$, so $TV=$ constant.

**Step 2.** $T=\dfrac{400}{2}$.

**✅ Answer.** $200$ K: it cools while expanding

> [!WARNING]
> **Trap.** Assuming that an expanding gas keeps its temperature.

</details>

---

<a id="m13"></a>
### M13 · Molecules break into atoms

![M13 Molecules break into atoms](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A diatomic gas is heated until its absolute temperature is doubled. All molecules break into atoms. By what factor does the rms speed change?

> [!TIP]
> 🧭 **Think first.** Two things change: $T$ and the mass of a particle.

**Step 1.** $v_{rms}\propto\sqrt{\dfrac TM}$.

**Step 2.** $T\to2T$, $\thickspace M\to\dfrac M2$: $\sqrt{4}$.

**✅ Answer.** $2$ times

> [!WARNING]
> **Trap.** Using only the temperature: $\sqrt2$.

</details>

---

<a id="m14"></a>
### M14 · Where does the heat go?

![M14 Where does the heat go?](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas is heated at constant pressure. What fraction of the heat is used for work, if the gas is (i) monatomic, (ii) diatomic?

> [!TIP]
> 🧭 **Think first.** $W=nR\Delta T$ and $Q=nC_P\Delta T$.

**Step 1.** Fraction $=\dfrac{R}{C_P}=1-\dfrac1\gamma$.

**Step 2.** (i) $\dfrac{1}{5/2}$. (ii) $\dfrac1{7/2}$.

**✅ Answer.** $\tfrac25$; $\tfrac27$

> [!WARNING]
> **Trap.** Writing $\dfrac{R}{C_V}$, which compares work with $\Delta U$.

</details>

---

<a id="m15"></a>
### M15 · Molecules hitting a wall

![M15 Molecules hitting a wall](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $10^{23}$ hydrogen molecules per second hit $2\ \mathrm{cm^2}$ of a wall at $45°$ to the normal with speed $1000$ m/s and bounce back elastically. Find the pressure. Mass of a molecule: $3.32\times10^{-27}$ kg.

> [!TIP]
> 🧭 **Think first.** Only the momentum perpendicular to the wall changes.

**Step 1.** Change per molecule: $2mv\cos45°$.

**Step 2.** $F=10^{23}\times2(3.32\times10^{-27})(1000)(0.707)=0.47$ N.

**Step 3.** $P=\dfrac{0.47}{2\times10^{-4}}$.

**✅ Answer.** $2.35\times10^3$ Pa

> [!WARNING]
> **Trap.** Leaving out the factor $2$ of an elastic bounce.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Piston between hot and cold

![A1 Piston between hot and cold](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A closed cylinder is divided into two equal parts by a smooth, heat-insulating piston. Both parts hold gas at $300$ K. The left part is slowly heated, the right part is kept at $300$ K, until the left volume has become $1.5$ times. Find the temperature on the left.

> [!TIP]
> 🧭 **Think first.** The piston moves freely, so the **pressures are equal** at every moment.

**Step 1.** Right: $V\to0.5V$ at constant $T$, so the pressure doubles: $2P_0$.

**Step 2.** Left: $\dfrac{P_0V}{300}=\dfrac{(2P_0)(1.5V)}{T}$.

**✅ Answer.** $900$ K

> [!WARNING]
> **Trap.** Assuming constant pressure on the left, which gives $450$ K.

</details>

---

<a id="a2"></a>
### A2 · Heating against a spring

![A2 Heating against a spring](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Monatomic gas in a cylinder (area $0.01\ \mathrm{m^2}$) holds a light piston at $10^5$ Pa (outside pressure also $10^5$ Pa), $V=2.4\times10^{-3}\ \mathrm{m^3}$, $T=300$ K. A spring ($k=8000$ N/m) just touches the piston from outside. The gas is heated until the piston has moved $0.1$ m. Find the final temperature and the heat given. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** The final pressure balances the atmosphere **and** the spring. The gas works on both.

**Step 1.** $P_2=10^5+\dfrac{8000(0.1)}{0.01}=1.8\times10^5$ Pa. $\thickspace V_2=3.4\times10^{-3}\ \mathrm{m^3}$.

**Step 2.** $T_2=300\times\dfrac{1.8(3.4)}{1(2.4)}=765$ K.

**Step 3.** $W=P_0\Delta V+\tfrac12kx^2=100+40=140$ J.

**Step 4.** $\Delta U=\tfrac32(P_2V_2-P_1V_1)=\tfrac32(612-240)=558$ J.

**✅ Answer.** $765$ K; $698$ J

> [!WARNING]
> **Trap.** Using $W=P_2\Delta V$. The pressure grows during the motion.

</details>

---

<a id="a3"></a>
### A3 · A made-up speed distribution

![A3 A made-up speed distribution](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Paragraph)* For $N$ particles the number per unit speed rises in a straight line from $0$ at $v=0$ to $a$ at $v_0$, stays at $a$ up to $2v_0$, and is zero beyond. Find (i) $a$, (ii) the number with speeds between $1.2v_0$ and $1.8v_0$, (iii) the average speed, (iv) the rms speed. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** The area under the graph is a **number of particles**. Averages are integrals: $\bar v=\dfrac1N\int v\thinspace dN$.

**Step 1.** (i) $\tfrac12av_0+av_0=N$.

**Step 2.** (ii) $a(0.6v_0)$.

**Step 3.** (iii) $\int v\thinspace dN=\tfrac13av_0^2+\tfrac32av_0^2=\tfrac{11}6av_0^2$. Divide by $N=\tfrac32av_0$.

**Step 4.** (iv) $\int v^2dN=\tfrac14av_0^3+\tfrac73av_0^3=\tfrac{31}{12}av_0^3$. Divide by $N$ and take the root.

**✅ Answer.** $\dfrac{2N}{3v_0}$; $0.4N$; $\tfrac{11}9v_0$; $1.31v_0$

> [!WARNING]
> **Trap.** Taking the middle of the graph as the average.

</details>

---

<a id="a4"></a>
### A4 · Air rushes into a vacuum

![A4 Air rushes into a vacuum](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* An evacuated, heat-insulated bottle is opened in air at $300$ K. Air ($\gamma=1.4$) rushes in until the pressures are equal. Find the temperature of the air inside just then.

> [!TIP]
> 🧭 **Think first.** The outside air **pushes** the gas in. This work becomes internal energy.

**Step 1.** For the $n$ moles that enter, the atmosphere does work $P_0V_0=nRT_0$.

**Step 2.** $nC_VT_0+nRT_0=nC_VT$.

**Step 3.** $T=\dfrac{C_P}{C_V}T_0=\gamma T_0$.

**✅ Answer.** $420$ K

> [!WARNING]
> **Trap.** Treating it as free expansion, with $T=300$ K. There the gas is not pushed from behind.

</details>

---

<a id="a5"></a>
### A5 · Leaking through a pinhole

![A5 Leaking through a pinhole](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A vessel holds equal numbers of hydrogen ($M=2$) and oxygen ($M=32$) molecules. They leak into vacuum through a very small hole. In the gas that comes out first, find the ratio of hydrogen to oxygen (i) by number, (ii) by mass.

> [!TIP]
> 🧭 **Think first.** Leak rate $\propto$ number per volume × average speed $\propto\dfrac{1}{\sqrt M}$.

**Step 1.** (i) $\sqrt{\dfrac{32}{2}}=4$.

**Step 2.** (ii) $\dfrac{4\times2}{1\times32}$.

**✅ Answer.** $4:1$; $1:4$

> [!WARNING]
> **Trap.** Saying hydrogen comes out more by mass too.

</details>

---

<a id="a6"></a>
### A6 · Same temperature, different gases

![A6 Same temperature, different gases](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* Helium and nitrogen are kept at the same temperature.<br>(A) Their molecules have the same average translational kinetic energy.<br>(B) Helium molecules have the larger rms speed.<br>(C) One mole of each has the same internal energy.<br>(D) If the number of molecules per unit volume is the same, the pressures are the same.

> [!TIP]
> 🧭 **Think first.** Separate what depends on $T$ alone from what depends on mass and on $f$.

**Step 1.** $\tfrac32k_BT$ for both. **(A) true.**

**Step 2.** $v_{rms}\propto\dfrac{1}{\sqrt M}$. **(B) true.**

**Step 3.** $\tfrac32RT$ and $\tfrac52RT$. **(C) false.**

**Step 4.** $P=\dfrac NVk_BT$. **(D) true.**

**✅ Answer.** A, B, D

> [!WARNING]
> **Trap.** Taking $\tfrac32k_BT$ as the total energy of a nitrogen molecule.

</details>

---

<a id="a7"></a>
### A7 · Matching: gases and their numbers

![A7 Matching: gases and their numbers](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match each gas with its property.
>
> | Gas | Property |
> |---|---|
> | (P) Argon | (1) $C_V=\dfrac72R$ |
> | (Q) Oxygen, no vibration | (2) $\gamma=\dfrac43$ |
> | (R) Oxygen, with vibration | (3) $C_P=\dfrac52R$ |
> | (S) Water vapour, no vibration | (4) $\gamma=1.4$ |

> [!TIP]
> 🧭 **Think first.** Find $f$ first. Then $C_V=\tfrac f2R$, $C_P=C_V+R$, $\gamma=1+\tfrac2f$.

**Step 1.** P: $f=3$, $C_P=\tfrac52R$ → 3. Q: $f=5$, $\gamma=1.4$ → 4.

**Step 2.** R: $f=7$, $C_V=\tfrac72R$ → 1. S: bent molecule, $f=6$, $\gamma=\tfrac43$ → 2.

**✅ Answer.** P→3, Q→4, R→1, S→2

> [!WARNING]
> **Trap.** Counting vibration as one degree of freedom. It has two: kinetic and potential.

</details>

---

<a id="a8"></a>
### A8 · How high for half the pressure?

![A8 How high for half the pressure?](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Take the atmosphere at a constant $300$ K with $M=29$ g/mol. At what height is the pressure half of that at sea level? $(g=10\ \mathrm{m/s^2},\ \ln2=0.693)$

> [!TIP]
> 🧭 **Think first.** A thin layer: $dP=-\rho g\thinspace dh$, and $\rho=\dfrac{PM}{RT}$.

**Step 1.** $\dfrac{dP}{P}=-\dfrac{Mg}{RT}dh\Rightarrow P=P_0e^{-Mgh/RT}$.

**Step 2.** $h=\dfrac{RT}{Mg}\ln2=\dfrac{8.3(300)(0.693)}{0.029(10)}$.

**✅ Answer.** $5.95$ km

> [!WARNING]
> **Trap.** Using $P=P_0-\rho gh$ with constant density, which gives about $4.3$ km.

</details>

---

<a id="a9"></a>
### A9 · How good must a vacuum be?

![A9 How good must a vacuum be?](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Molecules of diameter $3\times10^{-10}$ m are at $300$ K in a box $1$ m wide. Below what pressure is their mean free path larger than the box?

> [!TIP]
> 🧭 **Think first.** Solve $\lambda=\dfrac{k_BT}{\sqrt2\pi d^2P}$ for $P$.

**Step 1.** $P=\dfrac{1.38\times10^{-23}(300)}{1.414\pi(9\times10^{-20})(1)}$.

**Step 2.** $=\dfrac{4.14\times10^{-21}}{4.0\times10^{-19}}$.

**✅ Answer.** about $0.010$ Pa, a ten-millionth of an atmosphere

> [!WARNING]
> **Trap.** Thinking that the molecules then stop hitting anything. They still hit the walls, so there is still pressure.

</details>

---

<a id="a10"></a>
### A10 · Partly broken molecules

![A10 Partly broken molecules](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $1$ mol of $\mathrm{N_2O_4}$ is at $300$ K and $1$ atm in a closed vessel. At $600$ K, $20\%$ of it has split: $\mathrm{N_2O_4}\to2\mathrm{NO_2}$. Find the pressure.

> [!TIP]
> 🧭 **Think first.** The volume is fixed, so $P\propto nT$. Count the moles again.

**Step 1.** $0.8$ mol are left and $0.4$ mol of $\mathrm{NO_2}$ are formed: $1.2$ mol.

**Step 2.** $P=1\times\dfrac{1.2}{1}\times\dfrac{600}{300}$.

**✅ Answer.** $2.4$ atm

> [!WARNING]
> **Trap.** Using only the temperature: $2$ atm.

</details>

---

<a id="a11"></a>
### A11 · Small hole or wide tube?

![A11 Small hole or wide tube?](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Two large vessels at $300$ K and $1200$ K hold the same gas. They are joined (i) by a wide tube, (ii) by a hole much smaller than the mean free path. In the steady state find $\dfrac{P_1}{P_2}$ in each case.

> [!TIP]
> 🧭 **Think first.** Wide tube: the gas flows until pressures are equal. Tiny hole: molecules cross one by one, so the **leak rates** must be equal.

**Step 1.** (i) $P_1=P_2$.

**Step 2.** (ii) Rate $\propto\dfrac NV\bar v\propto\dfrac PT\sqrt T=\dfrac{P}{\sqrt T}$.

**Step 3.** $\dfrac{P_1}{P_2}=\sqrt{\dfrac{300}{1200}}$.

**✅ Answer.** $1$; $\tfrac12$

> [!WARNING]
> **Trap.** Assuming that equal pressure is always the rule.

</details>

---

<a id="a12"></a>
### A12 · Mean free path statements

![A12 Mean free path statements](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* For a fixed amount of an ideal gas:<br>(A) If the volume doubles at constant temperature, $\lambda$ doubles.<br>(B) If the temperature doubles at constant volume, $\lambda$ stays the same.<br>(C) If the temperature doubles at constant pressure, $\lambda$ doubles.<br>(D) If the temperature is made four times at constant pressure, the collision frequency doubles.

> [!TIP]
> 🧭 **Think first.** $\lambda\propto\dfrac VN$. Collision frequency $=\dfrac{\bar v}{\lambda}$.

**Step 1.** $\lambda\propto V$. **(A) true.** $V$ constant. **(B) true.**

**Step 2.** $V\propto T$ at constant $P$. **(C) true.**

**Step 3.** $\bar v$ becomes $2$ times and $\lambda$ $4$ times, so the frequency becomes **half**. **(D) false.**

**✅ Answer.** A, B, C

> [!WARNING]
> **Trap.** Forgetting that at constant pressure the gas also spreads out.

</details>

---

<a id="a13"></a>
### A13 · Heat along a straight line

![A13 Heat along a straight line](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $1$ mol of a monatomic gas is taken from $300$ K to $600$ K along a path on which $P$ is proportional to $V$. Find the work done and the heat given.

> [!TIP]
> 🧭 **Think first.** The path is a straight line through the origin. The work is the area below it.

**Step 1.** $P=cV$: $W=\tfrac12c(V_2^2-V_1^2)=\tfrac12(P_2V_2-P_1V_1)=\tfrac12R\Delta T$.

**Step 2.** $W=\tfrac12(8.3)(300)=1245$ J.

**Step 3.** $\Delta U=\tfrac32R\Delta T=3735$ J.

**✅ Answer.** $1245$ J; $4980$ J (molar heat capacity $2R$)

> [!WARNING]
> **Trap.** Using $C_P$ or $C_V$. The path is neither.

</details>

---

<a id="a14"></a>
### A14 · Why is there no hydrogen in our air?

![A14 Why is there no hydrogen in our air?](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The escape speed from the Earth is $11.2$ km/s. At what temperature would the rms speed of (i) hydrogen, (ii) oxygen be equal to it? Why is there almost no hydrogen in the air, although the air is far colder?

> [!TIP]
> 🧭 **Think first.** $T=\dfrac{Mv^2}{3R}$. Then think of the fast tail of the distribution.

**Step 1.** (i) $\dfrac{0.002(1.12\times10^4)^2}{3(8.3)}$. (ii) $16$ times as much.

**Step 2.** In the high, thin and hot air a small fraction of hydrogen molecules is always fast enough. Over billions of years nearly all of it has escaped.

**✅ Answer.** $1.0\times10^4$ K; $1.6\times10^5$ K

> [!WARNING]
> **Trap.** Thinking that all molecules move with the rms speed.

</details>

---

<a id="a15"></a>
### A15 · Hits on a wall

![A15 Hits on a wall](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The number of molecules hitting $1\ \mathrm{m^2}$ of a wall per second is $\tfrac14\cdot\dfrac NV\bar v$. Find it for nitrogen ($m=4.65\times10^{-26}$ kg) at $10^5$ Pa and $300$ K.

> [!TIP]
> 🧭 **Think first.** $\dfrac NV=\dfrac{P}{k_BT}$ and $\bar v=\sqrt{\dfrac{8k_BT}{\pi m}}$.

**Step 1.** $\dfrac NV=\dfrac{10^5}{4.14\times10^{-21}}=2.42\times10^{25}\ \mathrm{m^{-3}}$.

**Step 2.** $\bar v=\sqrt{\dfrac{8(4.14\times10^{-21})}{\pi(4.65\times10^{-26})}}=476$ m/s.

**Step 3.** $\tfrac14(2.42\times10^{25})(476)$.

**✅ Answer.** $2.9\times10^{27}$ per second

> [!WARNING]
> **Trap.** Using $\tfrac12$ or $\tfrac16$. The $\tfrac14$ comes from averaging over all directions.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (coaching sheets, PYQs, test series). I'll add a
> full **🧭 Strategy + step-by-step solution** in this style and tag each with its difficulty and sub-topic
> (ideal-gas / speeds / equipartition / specific-heats / mean-free-path / maxwell).

<a id="jee-q1"></a>
### Q1 · Mean free path at a higher temperature · 🟡 · mean-free-path
> ❓ **Question.** _(added 2026-12-21)_ The mean free path of molecules of a certain gas at STP is $1500\,d$, where $d$ is the diameter of a gas molecule. While the **standard pressure is maintained**, find (approximately) the mean free path of the molecules at $373\ \mathrm{K}$.

> [!TIP]
> 🧭 **Strategy.** Write the mean free path as $\lambda=\dfrac{k_BT}{\sqrt2\,\pi d^2 P}$. The molecule size $d$ and the pressure $P$ are both held fixed, so **everything except $T$ is constant** — hence $\lambda\propto T$. Just scale the given value by the temperature ratio (temperatures in kelvin).

**Steps.**
1. **Identify the two states.** STP means $T_1=273\ \mathrm{K}$ at standard pressure, with $\lambda_1=1500\,d$. The new state is $T_2=373\ \mathrm{K}$ at the *same* pressure.
2. **Use the proportionality.** Since $\lambda\propto T$ at constant $P$ (and fixed $d$):
$$\frac{\lambda_2}{\lambda_1}=\frac{T_2}{T_1}=\frac{373}{273}\approx 1.366.$$
3. **Scale the given value.**
$$\lambda_2=1500\,d\times\frac{373}{273}=1500\,d\times1.366\approx 2049\,d.$$

**✅ Answer.** $\lambda_2\approx \boxed{2049\,d}$ (about $2050\,d$). *Hotter gas at the same pressure is more spread out, so molecules travel farther between collisions.*

---

<a id="jee-q2"></a>
### Q2 · Two-compartment container with a spring-loaded piston · 🔴 · ideal-gas + equilibrium · _(JEE Advanced 2025)_
> ❓ **Question.** _(added 2026-12-21)_ The left and right compartments of a thermally isolated container of length $L$ are separated by a **thermally conducting, movable** piston of area $A$. The left and right compartments are filled with $\tfrac32$ and $1$ moles of an ideal gas respectively. In the left compartment the piston is attached by a spring of spring constant $k$ and natural length $\tfrac{2L}{5}$. In thermodynamic equilibrium the piston sits at a distance $\tfrac{L}{2}$ from both the left and right edges. If the pressure in the right compartment is $P=\dfrac{kL}{A}\,\alpha$, find $\alpha$.

> [!TIP]
> 🧭 **Strategy.** Two ideas combine: (i) a **thermally conducting** piston forces both gases to the *same temperature* $T$, and with *equal volumes* this makes pressure proportional to moles, $P\propto n$; (ii) the piston is a mechanical body in equilibrium, so the **net force on it is zero** — balance the two gas pressures against the spring force.

**Steps.**
1. **Geometry → equal volumes.** The piston is $\tfrac{L}{2}$ from each wall, so each compartment has length $\tfrac{L}{2}$ and volume $V=A\cdot\tfrac{L}{2}$ — the *same* on both sides.
2. **Thermal + gas law → pressure ratio.** The conducting piston gives one common temperature $T$. With equal $V$ and $T$, $PV=nRT$ gives $P\propto n$:
$$\frac{P_L}{P_R}=\frac{n_L}{n_R}=\frac{3/2}{1}=\frac32\;\Rightarrow\; P_L=\tfrac32\,P_R.$$
3. **Spring state.** The spring (in the left compartment, from the left wall to the piston) has length $=\tfrac{L}{2}$ but natural length $\tfrac{2L}{5}$. Its extension is
$$e=\frac{L}{2}-\frac{2L}{5}=\frac{5L-4L}{10}=\frac{L}{10}\;(>0,\text{ so it is stretched}).$$
A **stretched** spring pulls its ends together, so it pulls the piston **toward the left wall** with force $F_{\text{sp}}=k\,e=\dfrac{kL}{10}$.
4. **Free-body balance on the piston** (take rightward as positive):
   - left gas pushes the piston **right**: $+P_L A$
   - right gas pushes the piston **left**: $-P_R A$
   - stretched spring pulls **left**: $-\dfrac{kL}{10}$

$$P_L A-P_R A-\frac{kL}{10}=0\;\Rightarrow\;(P_L-P_R)A=\frac{kL}{10}.$$
5. **Substitute the pressure ratio** $P_L=\tfrac32 P_R$:
$$\left(\tfrac32P_R-P_R\right)A=\frac{kL}{10}\;\Rightarrow\;\frac12 P_R A=\frac{kL}{10}\;\Rightarrow\;P_R=\frac{kL}{5A}.$$
6. **Match the required form** $P_R=\dfrac{kL}{A}\,\alpha$: compare $\dfrac{kL}{5A}=\dfrac{kL}{A}\cdot\dfrac15$.

**✅ Answer.** $\boxed{\alpha=\dfrac15=0.2}$. *Check: the left gas has more moles, so it needs higher pressure — consistent with $P_L=1.5P_R$ and the spring also pulling left.*

---

<a id="jee-q3"></a>
### Q3 · Isothermal expansion of two different gas masses · 🟡 · ideal-gas
> ❓ **Question.** _(added 2026-12-21)_ Two identical containers $A$ and $B$ with frictionless pistons contain the **same ideal gas** at the **same temperature** and the **same volume** $V$. The mass of gas in $A$ is $m_A$ and in $B$ is $m_B$. Each gas is allowed to expand **isothermally** to the same final volume $2V$. The changes in pressure in $A$ and $B$ are found to be $\Delta p$ and $1.5\,\Delta p$ respectively. Find the relation between $m_A$ and $m_B$.

> [!TIP]
> 🧭 **Strategy.** For an isothermal change, $PV=\text{const}$, so doubling the volume halves the pressure. The **drop** in pressure is therefore $\tfrac12$ of the *initial* pressure, and the initial pressure is itself $\propto n$ (moles) at fixed $V,T$. Comparing the two drops gives the ratio of moles, and $n\propto m$ for the same gas.

**Steps.**
1. **Isothermal law for each container.** At constant $T$, $P_iV=P_f(2V)\Rightarrow P_f=\tfrac12 P_i$.
2. **Pressure drop = half the initial pressure.**
$$\text{(drop)}=P_i-P_f=P_i-\tfrac12P_i=\tfrac12 P_i=\frac{nRT}{2V}.$$
3. **Write the drop for each container** (same $R,T,V$):
$$\Delta p=\frac{n_A RT}{2V},\qquad 1.5\,\Delta p=\frac{n_B RT}{2V}.$$
4. **Divide the two equations** (everything except $n$ cancels):
$$\frac{1.5\,\Delta p}{\Delta p}=\frac{n_B}{n_A}\;\Rightarrow\;\frac{n_B}{n_A}=\frac32.$$
5. **Convert moles to mass.** Same gas ⇒ same molar mass $M$, and $n=\dfrac{m}{M}$, so $\dfrac{n_B}{n_A}=\dfrac{m_B}{m_A}=\dfrac32$.

**✅ Answer.** $\dfrac{m_A}{m_B}=\dfrac23$, i.e. $\boxed{3\,m_A=2\,m_B}$. *Container $B$ holds more gas (higher starting pressure), so it shows the larger pressure change $1.5\,\Delta p$.*

---

<!--
TEMPLATE for each entry:

### Q1 · <short title> · <🟢/🟡/🔴> · <ideal-gas/speeds/equipartition/specific-heats/mean-free-path/maxwell>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
