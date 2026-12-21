# Kinetic Theory of Gases — Solved Numericals

> **35 worked problems**, split **Basic (10) · Medium (15) · Advanced (10)**, spanning the ideal-gas equation,
> pressure & temperature from kinetic theory, molecular speeds, equipartition, specific heats, mean free path and
> the Maxwell distribution. Every problem marks the **❓ Question** and **✅ Answer**; Medium and Advanced carry a
> **🧭 Strategy** block.

<!-- RENDERING: inside math use \cdot, \to, \sqrt, \frac, \overline{v^2}, \gamma, subscripts. -->

> **Constants:** $R = 8.314\ \mathrm{J\,mol^{-1}K^{-1}}$, $k_B = 1.38\times10^{-23}\ \mathrm{J\,K^{-1}}$, $N_A = 6.022\times10^{23}\ \mathrm{mol^{-1}}$.
> **Key formulas:** $PV=nRT=Nk_BT$; $P=\tfrac13\rho\overline{v^2}$; $\tfrac12 m\overline{v^2}=\tfrac32 k_BT$; $v_{rms}=\sqrt{3RT/M}$; $U=\tfrac f2 nRT$; $\gamma=1+\tfrac2f$; $\lambda=\tfrac{1}{\sqrt2\pi d^2 n}$.

---

## 📑 Index

- [Basic (B1–B10)](#basic) — ideal gas, rms speed, KE, specific heats
- [Medium (M1–M15)](#medium) — speed ratios, equipartition, $C_P/C_V$, mixtures
- [Advanced (A1–A10)](#advanced) — mean free path, Maxwell, Graham, van der Waals
- [⭐ JEE Questions by Me](#jee-questions-by-me)

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Formula Recap](./05-formula-recap.md)

---

<a id="basic"></a>
## 🟢 Basic (B1–B10)

<a id="b1"></a>
### B1
> ❓ **Question.** Find the number of moles in $8\ \mathrm{g}$ of helium ($M = 4\ \mathrm{g/mol}$).

**✅ Answer.** $n = 8/4 = 2\ \mathrm{mol}$.

---

<a id="b2"></a>
### B2
> ❓ **Question.** What is the average translational KE of one molecule at $300\ \mathrm{K}$?

**✅ Answer.** $\overline{\varepsilon} = \tfrac32 k_B T = \tfrac32(1.38\times10^{-23})(300) \approx 6.21\times10^{-21}\ \mathrm{J}$.

---

<a id="b3"></a>
### B3
> ❓ **Question.** Give $C_V$, $C_P$ and $\gamma$ for a monatomic ideal gas.

**✅ Answer.** $C_V = \tfrac32 R$, $C_P = \tfrac52 R$, $\gamma = \tfrac53$.

---

<a id="b4"></a>
### B4
> ❓ **Question.** How many degrees of freedom does a diatomic molecule have at ordinary temperature?

**✅ Answer.** $5$ (3 translational + 2 rotational).

---

<a id="b5"></a>
### B5
> ❓ **Question.** State the ratio $v_{rms} : v_{avg} : v_{mp}$.

**✅ Answer.** $\sqrt3 : \sqrt{8/\pi} : \sqrt2 \approx 1.73 : 1.60 : 1.41$.

---

<a id="b6"></a>
### B6
> ❓ **Question.** At constant temperature, if volume is halved, what happens to pressure? (Boyle's law)

**✅ Answer.** Pressure doubles ($P \propto 1/V$).

---

<a id="b7"></a>
### B7
> ❓ **Question.** Write the kinetic expression for the pressure of a gas in terms of density.

**✅ Answer.** $P = \tfrac13\rho\,\overline{v^2}$.

---

<a id="b8"></a>
### B8
> ❓ **Question.** What volume does $1\ \mathrm{mol}$ of an ideal gas occupy at STP?

**✅ Answer.** $22.4\ \mathrm{L}$.

---

<a id="b9"></a>
### B9
> ❓ **Question.** What is the internal energy of $2\ \mathrm{mol}$ of a monatomic gas at temperature $T$?

**✅ Answer.** $U = \tfrac32 nRT = \tfrac32(2)RT = 3RT$.

---

<a id="b10"></a>
### B10
> ❓ **Question.** By what factor does $v_{rms}$ change if absolute temperature is quadrupled?

**✅ Answer.** $v_{rms} \propto \sqrt T$, so it **doubles**.

---

<a id="medium"></a>
## 🟡 Medium (M1–M15)

<a id="m1"></a>
### M1
> ❓ **Question.** Find the rms speed of oxygen molecules at $300\ \mathrm{K}$ ($M = 32\ \mathrm{g/mol}$).

> [!TIP]
> 🧭 **Strategy.** $v_{rms} = \sqrt{3RT/M}$ with $M$ in kg/mol.

**Steps.** $v_{rms} = \sqrt{\dfrac{3(8.314)(300)}{0.032}} = \sqrt{2.34\times10^5} \approx 483\ \mathrm{m/s}$.

**✅ Answer.** $\approx 483\ \mathrm{m/s}$.

---

<a id="m2"></a>
### M2
> ❓ **Question.** At what temperature is the rms speed of hydrogen ($M = 2\ \mathrm{g/mol}$) equal to that of oxygen ($M = 32$) at $300\ \mathrm{K}$?

> [!TIP]
> 🧭 **Strategy.** Set $\sqrt{3RT_{H}/M_{H}} = \sqrt{3RT_{O}/M_{O}} \Rightarrow T_H/M_H = T_O/M_O$.

**Steps.** $T_H = T_O\cdot\dfrac{M_H}{M_O} = 300\cdot\dfrac{2}{32} = 18.75\ \mathrm{K}$.

**✅ Answer.** $\approx 18.75\ \mathrm{K}$.

---

<a id="m3"></a>
### M3
> ❓ **Question.** Find $C_P$ for a diatomic ideal gas, and the heat needed to raise $2\ \mathrm{mol}$ by $10\ \mathrm{K}$ at constant pressure.

> [!TIP]
> 🧭 **Strategy.** $C_P = \tfrac72 R$; $Q = nC_P\Delta T$.

**Steps.** $C_P = \tfrac72(8.314) = 29.1\ \mathrm{J\,mol^{-1}K^{-1}}$; $Q = 2(29.1)(10) = 582\ \mathrm{J}$.

**✅ Answer.** $C_P \approx 29.1\ \mathrm{J\,mol^{-1}K^{-1}}$; $Q \approx 582\ \mathrm{J}$.

---

<a id="m4"></a>
### M4
> ❓ **Question.** The rms speed of a gas at $27°\mathrm{C}$ is $v$. Find the temperature at which it becomes $2v$.

> [!TIP]
> 🧭 **Strategy.** $v \propto \sqrt T$, so $T_2/T_1 = (v_2/v_1)^2$. Use kelvin.

**Steps.** $T_1 = 300\ \mathrm{K}$; $T_2 = 300(2)^2 = 1200\ \mathrm{K}$ ($= 927°\mathrm{C}$).

**✅ Answer.** $1200\ \mathrm{K}$.

---

<a id="m5"></a>
### M5
> ❓ **Question.** Find the total translational KE of $1\ \mathrm{mol}$ of any ideal gas at $300\ \mathrm{K}$.

> [!TIP]
> 🧭 **Strategy.** $E_{trans} = \tfrac32 nRT$ (translational only, independent of atomicity).

**Steps.** $\tfrac32(1)(8.314)(300) = 3741\ \mathrm{J}$.

**✅ Answer.** $\approx 3741\ \mathrm{J}$.

---

<a id="m6"></a>
### M6
> ❓ **Question.** A gas has $\gamma = 1.4$. How many degrees of freedom does each molecule have?

> [!TIP]
> 🧭 **Strategy.** $\gamma = 1 + 2/f \Rightarrow f = 2/(\gamma - 1)$.

**Steps.** $f = 2/0.4 = 5$ (diatomic).

**✅ Answer.** $f = 5$.

---

<a id="m7"></a>
### M7
> ❓ **Question.** Find the ratio of rms speeds of helium ($M=4$) to oxygen ($M=32$) at the same temperature.

> [!TIP]
> 🧭 **Strategy.** $v_{rms} \propto 1/\sqrt M$.

**Steps.** $\dfrac{v_{He}}{v_{O}} = \sqrt{\dfrac{M_O}{M_{He}}} = \sqrt{\dfrac{32}{4}} = \sqrt8 = 2\sqrt2 \approx 2.83$.

**✅ Answer.** $2\sqrt2 \approx 2.83$.

---

<a id="m8"></a>
### M8
> ❓ **Question.** Calculate the average speed $v_{avg}$ of nitrogen ($M = 28\ \mathrm{g/mol}$) at $300\ \mathrm{K}$.

> [!TIP]
> 🧭 **Strategy.** $v_{avg} = \sqrt{8RT/\pi M}$.

**Steps.** $v_{avg} = \sqrt{\dfrac{8(8.314)(300)}{\pi(0.028)}} = \sqrt{2.27\times10^5} \approx 476\ \mathrm{m/s}$.

**✅ Answer.** $\approx 476\ \mathrm{m/s}$.

---

<a id="m9"></a>
### M9
> ❓ **Question.** A vessel contains $1\ \mathrm{mol}$ of $\mathrm{O_2}$ and $2\ \mathrm{mol}$ of $\mathrm{He}$ at temperature $T$. Find the total internal energy. (O₂ diatomic $f=5$, He monatomic $f=3$.)

> [!TIP]
> 🧭 **Strategy.** $U = \sum \tfrac{f_i}{2}n_i RT$.

**Steps.** $U = \tfrac52(1)RT + \tfrac32(2)RT = \tfrac52 RT + 3RT = \tfrac{11}{2}RT$.

**✅ Answer.** $U = \tfrac{11}{2}RT = 5.5\,RT$.

---

<a id="m10"></a>
### M10
> ❓ **Question.** The pressure of a gas is $10^5\ \mathrm{Pa}$ and its density is $1.2\ \mathrm{kg/m^3}$. Find $v_{rms}$.

> [!TIP]
> 🧭 **Strategy.** $P = \tfrac13\rho v_{rms}^2 \Rightarrow v_{rms} = \sqrt{3P/\rho}$.

**Steps.** $v_{rms} = \sqrt{\dfrac{3(10^5)}{1.2}} = \sqrt{2.5\times10^5} \approx 500\ \mathrm{m/s}$.

**✅ Answer.** $\approx 500\ \mathrm{m/s}$.

---

<a id="m11"></a>
### M11
> ❓ **Question.** How much heat raises the temperature of $1\ \mathrm{mol}$ of a monatomic gas by $100\ \mathrm{K}$ at constant volume?

> [!TIP]
> 🧭 **Strategy.** $Q = nC_V\Delta T$, $C_V = \tfrac32 R$.

**Steps.** $Q = 1\cdot\tfrac32(8.314)(100) = 1247\ \mathrm{J}$.

**✅ Answer.** $\approx 1247\ \mathrm{J}$.

---

<a id="m12"></a>
### M12
> ❓ **Question.** At what temperature will the average translational KE of a molecule equal that at $27°\mathrm{C}$ doubled?

> [!TIP]
> 🧭 **Strategy.** $\overline{\varepsilon} \propto T$, so double KE means double $T$ (in kelvin).

**Steps.** $T_1 = 300\ \mathrm{K} \Rightarrow T_2 = 600\ \mathrm{K} = 327°\mathrm{C}$.

**✅ Answer.** $600\ \mathrm{K}$ ($327°\mathrm{C}$).

---

<a id="m13"></a>
### M13
> ❓ **Question.** Find the kinetic energy of $1\ \mathrm{g}$ of helium at $300\ \mathrm{K}$ (monatomic, $M=4\ \mathrm{g/mol}$).

> [!TIP]
> 🧭 **Strategy.** $n = 1/4\ \mathrm{mol}$; $U = \tfrac32 nRT$.

**Steps.** $U = \tfrac32(0.25)(8.314)(300) = 935\ \mathrm{J}$.

**✅ Answer.** $\approx 935\ \mathrm{J}$.

---

<a id="m14"></a>
### M14
> ❓ **Question.** A gas mixture has $2\ \mathrm{mol}$ monatomic and $3\ \mathrm{mol}$ diatomic gas. Find the effective $\gamma$ of the mixture.

> [!TIP]
> 🧭 **Strategy.** $C_{V,\text{mix}} = \dfrac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}$, then $\gamma = (C_V + R)/C_V$.

**Steps.** $C_{V,\text{mix}} = \dfrac{2(\tfrac32 R) + 3(\tfrac52 R)}{5} = \dfrac{3R + 7.5R}{5} = 2.1R$. $\gamma = \dfrac{2.1R + R}{2.1R} = \dfrac{3.1}{2.1} \approx 1.48$.

**✅ Answer.** $\gamma \approx 1.48$.

---

<a id="m15"></a>
### M15
> ❓ **Question.** The rms speed of a gas is $400\ \mathrm{m/s}$. Find its most probable speed.

> [!TIP]
> 🧭 **Strategy.** $v_{mp}/v_{rms} = \sqrt2/\sqrt3 = \sqrt{2/3}$.

**Steps.** $v_{mp} = 400\sqrt{2/3} = 400(0.816) \approx 327\ \mathrm{m/s}$.

**✅ Answer.** $\approx 327\ \mathrm{m/s}$.

---

<a id="advanced"></a>
## 🔴 Advanced (A1–A10)

<a id="a1"></a>
### A1
> ❓ **Question.** Estimate the mean free path of an air molecule at STP: $d = 3\times10^{-10}\ \mathrm{m}$, $n = 2.7\times10^{25}\ \mathrm{m^{-3}}$.

> [!TIP]
> 🧭 **Strategy.** $\lambda = \dfrac{1}{\sqrt2\,\pi d^2 n}$.

**Steps.** $\pi d^2 = \pi(9\times10^{-20}) = 2.83\times10^{-19}$; $\sqrt2\,\pi d^2 n = 1.414(2.83\times10^{-19})(2.7\times10^{25}) = 1.08\times10^{7}$; $\lambda = 1/1.08\times10^7 \approx 9.3\times10^{-8}\ \mathrm{m}$.

**✅ Answer.** $\lambda \approx 9.3\times10^{-8}\ \mathrm{m}$ ($\sim 0.1\ \mathrm{\mu m}$).

---

<a id="a2"></a>
### A2
> ❓ **Question.** Compare the rates of effusion of $\mathrm{H_2}$ and $\mathrm{O_2}$ through a small hole (Graham's law).

> [!TIP]
> 🧭 **Strategy.** $\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}}$.

**Steps.** $\dfrac{r_{H_2}}{r_{O_2}} = \sqrt{\dfrac{32}{2}} = \sqrt{16} = 4$.

**✅ Answer.** Hydrogen effuses **4 times** faster than oxygen.

---

<a id="a3"></a>
### A3
> ❓ **Question.** A diatomic gas is heated so its vibrational mode switches on ($f: 5 \to 7$). Find the new $\gamma$.

> [!TIP]
> 🧭 **Strategy.** $\gamma = 1 + 2/f$ with $f = 7$.

**Steps.** $\gamma = 1 + 2/7 = 9/7 \approx 1.29$.

**✅ Answer.** $\gamma = 9/7 \approx 1.29$.

---

<a id="a4"></a>
### A4
> ❓ **Question.** Find the collision frequency $Z$ for the air molecule of A1, taking $v_{avg} = 460\ \mathrm{m/s}$.

> [!TIP]
> 🧭 **Strategy.** $Z = v_{avg}/\lambda$.

**Steps.** $Z = \dfrac{460}{9.3\times10^{-8}} \approx 4.9\times10^{9}\ \mathrm{s^{-1}}$.

**✅ Answer.** $\approx 4.9\times10^{9}$ collisions per second.

---

<a id="a5"></a>
### A5
> ❓ **Question.** Two moles of a gas at $300\ \mathrm{K}$ is a mixture such that its $C_V = 2R$. Is this gas effectively monatomic, diatomic, or in between? Give its $f$.

> [!TIP]
> 🧭 **Strategy.** $C_V = \tfrac f2 R \Rightarrow f = 2C_V/R$.

**Steps.** $f = 2(2R)/R = 4$ — between monatomic (3) and diatomic (5), as expected for a mixture.

**✅ Answer.** Effective $f = 4$ (an intermediate value from mixing).

---

<a id="a6"></a>
### A6
> ❓ **Question.** The mean free path at pressure $P$ is $\lambda$. Find it when the gas is compressed isothermally to pressure $3P$.

> [!TIP]
> 🧭 **Strategy.** $\lambda = \dfrac{k_B T}{\sqrt2\,\pi d^2 P}$, so at constant $T$, $\lambda \propto 1/P$.

**Steps.** $\lambda' = \lambda/3$.

**✅ Answer.** $\lambda/3$ (one-third the original).

---

<a id="a7"></a>
### A7
> ❓ **Question.** Using the Maxwell distribution, explain why heating a gas increases the number of very fast molecules even though all speeds spread out.

> [!TIP]
> 🧭 **Strategy.** Consider how the curve changes with $T$ and what the tail represents.

**Steps.** Raising $T$ shifts the peak to higher speed and broadens the curve; the **high-speed tail** extends and fattens, so a larger fraction of molecules exceed any given high speed, even though the peak height drops (total area fixed).

**✅ Answer.** The distribution's high-speed tail grows with temperature, increasing the fraction of fast molecules.

---

<a id="a8"></a>
### A8
> ❓ **Question.** For $\mathrm{CO_2}$ (non-linear-treatment polyatomic, $f = 6$), find $C_P$ and $\gamma$.

> [!TIP]
> 🧭 **Strategy.** $C_V = \tfrac f2 R = 3R$; $C_P = C_V + R$; $\gamma = C_P/C_V$.

**Steps.** $C_V = 3R$, $C_P = 4R$, $\gamma = 4/3 \approx 1.33$.

**✅ Answer.** $C_P = 4R$, $\gamma = 4/3$.

---

<a id="a9"></a>
### A9
> ❓ **Question.** A real gas obeys van der Waals. Explain physically what the constants $a$ and $b$ correct for, and which dominates at high pressure.

> [!TIP]
> 🧭 **Strategy.** Relate $a$ to attraction, $b$ to molecular volume.

**Steps.** $a$ corrects for **intermolecular attraction** (reduces wall pressure); $b$ corrects for the **finite volume** of molecules (reduces free volume). At **high pressure** molecules are packed close, so the volume correction $b$ dominates and $PV/nRT > 1$.

**✅ Answer.** $a$ = attraction, $b$ = molecular volume; at high pressure $b$ dominates (gas less compressible than ideal).

---

<a id="a10"></a>
### A10
> ❓ **Question.** At what common temperature would the rms speed of $\mathrm{SO_2}$ ($M = 64$) equal the rms speed of $\mathrm{He}$ ($M = 4$) at $300\ \mathrm{K}$?

> [!TIP]
> 🧭 **Strategy.** $\dfrac{T_{SO_2}}{M_{SO_2}} = \dfrac{T_{He}}{M_{He}}$ for equal $v_{rms}$.

**Steps.** $T_{SO_2} = 300\cdot\dfrac{64}{4} = 4800\ \mathrm{K}$.

**✅ Answer.** $4800\ \mathrm{K}$ (the heavier gas needs a much higher temperature).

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

**Next:** [Practice Range →](./03-practice.md) · [Formula Recap →](./05-formula-recap.md)
