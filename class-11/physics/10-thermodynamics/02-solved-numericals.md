# Thermodynamics — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\Delta U=Q-W$. $Q$ is the heat **taken in**, $W$ the work done **by** the gas. $R=8.3$ J/(mol K). Gases are ideal, changes are slow (reversible) unless stated. (Chemistry writes $\Delta U=q+w$ with the work done **on** the gas: $w=-W$.)

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) First law · [B2](#b2) Signs · [B3](#b3) Constant pressure · [B4](#b4) Constant temperature · [B5](#b5) Heating in a closed vessel · [B6](#b6) Heating with a free piston · [B7](#b7) Adiabatic expansion · [B8](#b8) Work from inside · [B9](#b9) Engine · [B10](#b10) Best possible engine · [B11](#b11) Refrigerator · [B12](#b12) Best possible refrigerator · [B13](#b13) Into empty space · [B14](#b14) Rectangle · [B15](#b15) Steeper

**🟡 Medium** — [M1](#m1) Two ways · [M2](#m2) Strong compression · [M3](#m3) Which way gives most work? · [M4](#m4) Triangle · [M5](#m5) Line through the origin · [M6](#m6) pV squared · [M7](#m7) Two steps · [M8](#m8) Colder sink · [M9](#m9) Engines in a row · [M10](#m10) Boiling one gram · [M11](#m11) Making ice · [M12](#m12) Where does the heat go? · [M13](#m13) Burst tyre · [M14](#m14) Volume like T squared · [M15](#m15) Entropy of melting

**🔴 Advanced** — [A1](#a1) Cycle with a hidden turn · [A2](#a2) Petrol engine · [A3](#a3) Piston between two gases · [A4](#a4) Statements about cycles · [A5](#a5) Matching: molar heat · [A6](#a6) Work from two bodies · [A7](#a7) Engine in space · [A8](#a8) Air gets colder with height · [A9](#a9) Suddenly doubled pressure · [A10](#a10) Two isotherms, two volumes · [A11](#a11) Heating a house cleverly · [A12](#a12) Measuring gamma · [A13](#a13) From heat capacity to process · [A14](#a14) Entropy grows · [A15](#a15) Three steps

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · First law

![B1 First law](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas takes in $500$ J of heat and does $200$ J of work. Find $\Delta U$.

**Step 1.** $\Delta U=Q-W=500-200$.

**✅ Answer.** $+300$ J

</details>

---

<a id="b2"></a>
### B2 · Signs

![B2 Signs](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $300$ J of work are done **on** a gas. It gives off $100$ J of heat. Find $\Delta U$.

**Step 1.** $W=-300$ J (done by the gas), $Q=-100$ J.

**Step 2.** $-100+300$.

**✅ Answer.** $+200$ J

</details>

---

<a id="b3"></a>
### B3 · Constant pressure

![B3 Constant pressure](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas expands at $10^5$ Pa from $2$ litres to $5$ litres. Find the work it does.

**Step 1.** $W=p\Delta V=10^5\cdot3\times10^{-3}$.

**✅ Answer.** $300$ J

</details>

---

<a id="b4"></a>
### B4 · Constant temperature

![B4 Constant temperature](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $1$ mol of an ideal gas at $300$ K doubles its volume slowly at constant temperature. Find work and heat.

**Step 1.** $W=nRT\ln2=8.3\cdot300\cdot0.693$.

**Step 2.** $\Delta U=0$, so $Q=W$.

**✅ Answer.** $1.73\times10^3$ J each

</details>

---

<a id="b5"></a>
### B5 · Heating in a closed vessel

![B5 Heating in a closed vessel](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2$ mol of a diatomic gas are heated by $50$ K at constant volume. Find the heat.

**Step 1.** $Q=nC_V\Delta T=2\cdot\dfrac52\cdot8.3\cdot50$.

**✅ Answer.** $2075$ J

</details>

---

<a id="b6"></a>
### B6 · Heating with a free piston

![B6 Heating with a free piston](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The same gas is heated by $50$ K at constant pressure. Find heat and work.

**Step 1.** $Q=nC_p\Delta T=2\cdot\dfrac72\cdot8.3\cdot50$.

**Step 2.** $W=nR\Delta T$.

**✅ Answer.** $2905$ J; $830$ J

</details>

---

<a id="b7"></a>
### B7 · Adiabatic expansion

![B7 Adiabatic expansion](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A monatomic gas at $1200$ K expands without heat exchange to $8$ times its volume. Find the temperature.

**Step 1.** $TV^{\gamma-1}$ is constant, $\gamma-1=\dfrac23$.

**Step 2.** $8^{2/3}=4$.

**✅ Answer.** $300$ K

</details>

---

<a id="b8"></a>
### B8 · Work from inside

![B8 Work from inside](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $1$ mol of a monatomic gas cools by $100$ K in an adiabatic expansion. Find the work it does.

**Step 1.** $W=-\Delta U=\dfrac32R\cdot100$.

**✅ Answer.** $1245$ J

</details>

---

<a id="b9"></a>
### B9 · Engine

![B9 Engine](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** An engine takes $1000$ J from the hot side and gives $700$ J to the cold side. Find work and efficiency.

**Step 1.** $W=300$ J, $\eta=\dfrac W{Q_1}$.

**✅ Answer.** $300$ J; $30\thinspace \%$

</details>

---

<a id="b10"></a>
### B10 · Best possible engine

![B10 Best possible engine](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the greatest efficiency between $500$ K and $300$ K.

**Step 1.** $\eta=1-\dfrac{T_2}{T_1}$.

**✅ Answer.** $40\thinspace \%$

</details>

---

<a id="b11"></a>
### B11 · Refrigerator

![B11 Refrigerator](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A refrigerator takes $600$ J from the inside and needs $200$ J of work. Find its coefficient of performance and the heat given to the room.

**Step 1.** $\beta=\dfrac{Q_2}W$, $Q_1=Q_2+W$.

**✅ Answer.** $3$; $800$ J

</details>

---

<a id="b12"></a>
### B12 · Best possible refrigerator

![B12 Best possible refrigerator](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the greatest coefficient of performance between $260$ K (inside) and $300$ K.

**Step 1.** $\dfrac{T_2}{T_1-T_2}=\dfrac{260}{40}$.

**✅ Answer.** $6.5$

</details>

---

<a id="b13"></a>
### B13 · Into empty space

![B13 Into empty space](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** An ideal gas in an insulated vessel expands into a vacuum. What happens to its temperature?

**Step 1.** $Q=0$, and there is nothing to push: $W=0$.

**Step 2.** So $\Delta U=0$.

**✅ Answer.** It stays the same

</details>

---

<a id="b14"></a>
### B14 · Rectangle

![B14 Rectangle](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas goes clockwise around a rectangle in the $p$–$V$ diagram: $p$ between $10^5$ and $3\times10^5$ Pa, $V$ between $1$ and $3$ litres. Find the work per cycle.

**Step 1.** Area: $2\times10^5\cdot2\times10^{-3}$. Clockwise is positive.

**✅ Answer.** $+400$ J

</details>

---

<a id="b15"></a>
### B15 · Steeper

![B15 Steeper](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** At one point of the $p$–$V$ diagram an isotherm and an adiabat of a diatomic gas cross. Compare their slopes.

**Step 1.** Isotherm $-\dfrac pV$, adiabat $-\gamma\dfrac pV$.

**✅ Answer.** The adiabat is $1.4$ times as steep

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two ways

![M1 Two ways](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas goes from $i$ to $f$. On way 1 it takes in $50$ J and does $20$ J of work. On way 2 it takes in $36$ J. Find the work on way 2. On the way back from $f$ to $i$, $13$ J of work are done on the gas. Find the heat.

> [!TIP]
> 🧭 **Think first.** $\Delta U$ is the same for every way.

**Step 1.** $\Delta U=30$ J, so $W_2=36-30$.

**Step 2.** Back: $\Delta U=-30$, $W=-13$: $Q=-43$.

**✅ Answer.** $6$ J; $43$ J are given off

> [!WARNING]
> **Trap.** Taking $W$ to be the same on both ways.

</details>

---

<a id="m2"></a>
### M2 · Strong compression

![M2 Strong compression](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A diatomic gas is compressed adiabatically to $\dfrac1{32}$ of its volume. By which factors do temperature and pressure grow?

> [!TIP]
> 🧭 **Think first.** $TV^{\gamma-1}$ and $pV^\gamma$ are constant, $32=2^5$.

**Step 1.** $T$: $32^{0.4}=2^2$.

**Step 2.** $p$: $32^{1.4}=2^7$.

**✅ Answer.** $4$; $128$

> [!WARNING]
> **Trap.** Using $pV=$ constant: $32$.

</details>

---

<a id="m3"></a>
### M3 · Which way gives most work?

![M3 Which way gives most work?](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A monatomic gas goes from $(p_0,V_0)$ to the volume $2V_0$ (a) at constant pressure (b) at constant temperature (c) adiabatically. Find the work in units of $p_0V_0$.

> [!TIP]
> 🧭 **Think first.** Compare the areas under the curves.

**Step 1.** (b) $\ln2$.

**Step 2.** (c) $\dfrac{p_0V_0-p_2V_2}{\gamma-1}=\dfrac32\left(1-2^{-2/3}\right)$.

**✅ Answer.** (a) $1$ (b) $0.69$ (c) $0.56$

> [!WARNING]
> **Trap.** Some notes say the adiabatic work is the largest. The curve lies lowest, so it is the smallest.

</details>

---

<a id="m4"></a>
### M4 · Triangle

![M4 Triangle](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A gas goes from $A(p_0,V_0)$ to $B(2p_0,V_0)$, then in a straight line to $C(p_0,2V_0)$ and back to $A$. Find the work of each part and of the cycle.

> [!TIP]
> 🧭 **Think first.** Area under each line. To the left is negative.

**Step 1.** $AB$: $0$. $BC$: mean pressure $1.5p_0$.

**Step 2.** $CA$: $-p_0V_0$.

**✅ Answer.** $0$, $1.5p_0V_0$, $-p_0V_0$; together $0.5p_0V_0$

> [!WARNING]
> **Trap.** Forgetting the sign on the way back.

</details>

---

<a id="m5"></a>
### M5 · Line through the origin

![M5 Line through the origin](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A monatomic gas expands so that $p=kV$. Find its molar heat capacity.

> [!TIP]
> 🧭 **Think first.** $C=C_V+\dfrac{p\thinspace dV}{n\thinspace dT}$. From $kV^2=nRT$: $2kV\thinspace dV=nR\thinspace dT$.

**Step 1.** $p\thinspace dV=kV\thinspace dV=\dfrac{nR}2dT$.

**Step 2.** $C=\dfrac32R+\dfrac R2$.

**✅ Answer.** $2R$

> [!WARNING]
> **Trap.** Using $C_p$ or $C_V$. They belong to constant $p$ or $V$ only.

</details>

---

<a id="m6"></a>
### M6 · pV squared

![M6 pV squared](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A monatomic gas follows $pV^2=$ constant. Find its molar heat capacity. Does it cool when it expands?

> [!TIP]
> 🧭 **Think first.** General: $C=C_V+\dfrac R{1-n}$ for $pV^n=$ constant.

**Step 1.** $n=2$: $C=\dfrac32R-R$.

**Step 2.** $TV=$ constant.

**✅ Answer.** $\dfrac R2$; yes. It cools, so it gives off heat although it expands

> [!WARNING]
> **Trap.** Thinking that expansion always needs heat.

</details>

---

<a id="m7"></a>
### M7 · Two steps

![M7 Two steps](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $1$ mol of a monatomic gas at $300$ K first doubles its volume at constant temperature, then it is heated at constant volume until the old pressure is reached. Find the total heat.

> [!TIP]
> 🧭 **Think first.** Find $T$ at the end first.

**Step 1.** Old pressure at double volume: $600$ K.

**Step 2.** $Q=RT\ln2+\dfrac32R\cdot300=1726+3735$.

**✅ Answer.** $5.46\times10^3$ J

> [!WARNING]
> **Trap.** Using $C_p$ for the whole way.

</details>

---

<a id="m8"></a>
### M8 · Colder sink

![M8 Colder sink](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A Carnot engine has the efficiency $\dfrac16$. If the sink is made $62$ K colder, it becomes $\dfrac13$. Find both temperatures.

> [!TIP]
> 🧭 **Think first.** Two equations for $T_1$, $T_2$.

**Step 1.** $T_2=\dfrac56T_1$, $T_2-62=\dfrac23T_1$.

**Step 2.** $\dfrac16T_1=62$.

**✅ Answer.** $372$ K and $310$ K

> [!WARNING]
> **Trap.** Changing the source instead of the sink.

</details>

---

<a id="m9"></a>
### M9 · Engines in a row

![M9 Engines in a row](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A Carnot engine works between $900$ K and $T$, a second one uses its waste heat between $T$ and $400$ K. Find $T$ for (a) equal efficiencies (b) equal work.

> [!TIP]
> 🧭 **Think first.** $Q\propto T$ for Carnot engines, so $W\propto$ difference of temperatures.

**Step 1.** (a) $\dfrac T{900}=\dfrac{400}T$.

**Step 2.** (b) $900-T=T-400$.

**✅ Answer.** (a) $600$ K (b) $650$ K

> [!WARNING]
> **Trap.** Exchanging the two conditions.

</details>

---

<a id="m10"></a>
### M10 · Boiling one gram

![M10 Boiling one gram](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $1$ g of water ($1$ cm³) boils at $1.013\times10^5$ Pa to $1671$ cm³ of steam. Find work and change of internal energy. ($L_v=2260$ J/g)

> [!TIP]
> 🧭 **Think first.** $W=p\Delta V$, constant pressure.

**Step 1.** $1.013\times10^5\cdot1.67\times10^{-3}=169$ J.

**Step 2.** $\Delta U=2260-169$.

**✅ Answer.** $169$ J; $2091$ J

> [!WARNING]
> **Trap.** Setting $\Delta U=0$ because the temperature is constant. That holds for ideal gases only.

</details>

---

<a id="m11"></a>
### M11 · Making ice

![M11 Making ice](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A perfect refrigerator turns $1$ kg of water at $0\ ^\circ\text{C}$ into ice. The room has $27\ ^\circ\text{C}$. Find the least work.

> [!TIP]
> 🧭 **Think first.** $\dfrac{Q_2}W=\dfrac{T_2}{T_1-T_2}$.

**Step 1.** $W=3.36\times10^5\cdot\dfrac{27}{273}$.

**✅ Answer.** $3.3\times10^4$ J

> [!WARNING]
> **Trap.** Using degrees Celsius: $T_2=0$.

</details>

---

<a id="m12"></a>
### M12 · Where does the heat go?

![M12 Where does the heat go?](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A diatomic gas is heated at constant pressure. Which part of the heat becomes work, which part internal energy?

> [!TIP]
> 🧭 **Think first.** $Q:\Delta U:W=C_p:C_V:R$.

**Step 1.** $\dfrac72:\dfrac52:1$.

**✅ Answer.** $\dfrac27$ and $\dfrac57$

> [!WARNING]
> **Trap.** Using the numbers of a monatomic gas ($\dfrac25$, $\dfrac35$).

</details>

---

<a id="m13"></a>
### M13 · Burst tyre

![M13 Burst tyre](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Air in a tyre has $4$ atm and $300$ K. The tyre bursts. Estimate the temperature of the air after the expansion to $1$ atm (treat it as a reversible adiabatic change).

> [!TIP]
> 🧭 **Think first.** $T\propto p^{(\gamma-1)/\gamma}$.

**Step 1.** $T=300\left(\dfrac14\right)^{2/7}$.

**✅ Answer.** $202$ K ($-71\ ^\circ\text{C}$)

> [!WARNING]
> **Trap.** Using $\dfrac pT=$ constant. The volume is not constant.

</details>

---

<a id="m14"></a>
### M14 · Volume like T squared

![M14 Volume like T squared](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $1$ mol of an ideal gas is heated by $\Delta T$ so that $V\propto T^2$. Find the work.

> [!TIP]
> 🧭 **Think first.** Write $p$ with $T$, then $W=\displaystyle\int p\thinspace dV$.

**Step 1.** $V=aT^2$, $p=\dfrac{RT}V$, $dV=2aT\thinspace dT$.

**Step 2.** $p\thinspace dV=2R\thinspace dT$.

**✅ Answer.** $2R\Delta T$

> [!WARNING]
> **Trap.** Using $W=R\Delta T$. That holds for constant pressure.

</details>

---

<a id="m15"></a>
### M15 · Entropy of melting

![M15 Entropy of melting](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the change of entropy when $1$ kg of ice melts at $0\ ^\circ\text{C}$.

> [!TIP]
> 🧭 **Think first.** Constant temperature: $\Delta S=\dfrac QT$.

**Step 1.** $\dfrac{3.36\times10^5}{273}$.

**✅ Answer.** $1.23\times10^3$ J/K

> [!WARNING]
> **Trap.** Dividing by $0\ ^\circ\text{C}$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Cycle with a hidden turn

![A1 Cycle with a hidden turn](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A monatomic gas goes from $(p_0,V_0)$ at constant volume to $(3p_0,V_0)$, in a straight line to $(p_0,3V_0)$ and at constant pressure back. Find the efficiency.

> [!TIP]
> 🧭 **Think first.** On the straight line the gas first takes in heat and later gives it off. Find the turning point with $dQ=0$.

**Step 1.** With $v=\dfrac V{V_0}$: $p=(4-v)p_0$. $dQ=\dfrac32d(pV)+p\thinspace dV=(10-4v)p_0V_0\thinspace dv$: zero at $v=2.5$.

**Step 2.** Heat in: $3p_0V_0$ (constant volume) $+\displaystyle\int_1^{2.5}(10-4v)dv=4.5p_0V_0$.

**Step 3.** Work: triangle $2p_0V_0$.

**✅ Answer.** $\eta=\dfrac2{7.5}=26.7\thinspace \%$

> [!WARNING]
> **Trap.** Taking the total heat of the line, $4p_0V_0$. This hides heat that is given off.

</details>

---

<a id="a2"></a>
### A2 · Petrol engine

![A2 Petrol engine](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A cycle consists of two adiabats and two lines of constant volume. The volumes have the ratio $8:1$, $\gamma=1.4$. Find the efficiency.

> [!TIP]
> 🧭 **Think first.** Heat flows only at constant volume.

**Step 1.** $\eta=1-\dfrac{T_D-T_A}{T_C-T_B}$, with $T_B=T_A8^{0.4}$ and $T_C=T_D8^{0.4}$.

**Step 2.** $\eta=1-8^{-0.4}$.

**✅ Answer.** $56\thinspace \%$

> [!WARNING]
> **Trap.** Comparing with a Carnot engine between $T_A$ and $T_B$ only. The highest temperature is $T_C$.

</details>

---

<a id="a3"></a>
### A3 · Piston between two gases

![A3 Piston between two gases](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* An insulated cylinder is divided by an insulating, smooth piston. Both sides contain the same amount of monatomic gas at $p_0,V_0,T_0$. The left side is heated slowly until the right side has only $\dfrac{V_0}8$. Find both temperatures and the heat.

> [!TIP]
> 🧭 **Think first.** Right: adiabatic. The pressures are always equal.

**Step 1.** Right: $p=8^{5/3}p_0=32p_0$, $T=4T_0$.

**Step 2.** Left: $V=\dfrac{15}8V_0$: $T=32\cdot\dfrac{15}8T_0=60T_0$.

**Step 3.** The outside does no work: $Q=\dfrac32p_0V_0(59+3)$.

**✅ Answer.** $60T_0$, $4T_0$; $Q=93p_0V_0$

> [!WARNING]
> **Trap.** Leaving out the right side in the energy balance.

</details>

---

<a id="a4"></a>
### A4 · Statements about cycles

![A4 Statements about cycles](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* Which are true?<br>(A) In a cycle $\Delta U=0$.<br>(B) An engine can turn heat completely into work in a cycle if there is no friction.<br>(C) Work can be turned completely into heat.<br>(D) No engine between two temperatures is better than a Carnot engine.

> [!TIP]
> 🧭 **Think first.** Second law: the direction matters.

**Step 1.** **(A) true.** Same state, same $U$.

**Step 2.** **(B) false.** Some heat must go to a colder body, also without friction.

**Step 3.** **(C) true.** Every brake does it.

**Step 4.** **(D) true.** Otherwise heat could flow from cold to hot by itself.

**✅ Answer.** (A), (C), (D)

> [!WARNING]
> **Trap.** Reading the second law backwards in (C).

</details>

---

<a id="a5"></a>
### A5 · Matching: molar heat

![A5 Matching: molar heat](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match the process of a monatomic gas with its molar heat capacity.
>
> | Process | $C$ |
> |---|---|
> | (P) adiabatic | (1) $2R$ |
> | (Q) constant pressure | (2) no finite value |
> | (R) constant temperature | (3) $0$ |
> | (S) $p$ proportional to $V$ | (4) $\frac52R$ |

> [!TIP]
> 🧭 **Think first.** $C=\dfrac Q{n\Delta T}$.

**Step 1.** Adiabatic: $Q=0$. Isothermal: $\Delta T=0$ but $Q\ne0$.

**Step 2.** S: see M5.

**✅ Answer.** P→3, Q→4, R→2, S→1

> [!WARNING]
> **Trap.** Writing $C=0$ for the isothermal process.

</details>

---

<a id="a6"></a>
### A6 · Work from two bodies

![A6 Work from two bodies](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Two equal bodies (heat capacity $1000$ J/K each) have $400$ K and $100$ K. An ideal engine works between them until both have the same temperature. Find this temperature and the work.

> [!TIP]
> 🧭 **Think first.** Reversible: the total entropy does not change.

**Step 1.** $C\ln\dfrac T{400}+C\ln\dfrac T{100}=0$: $T=\sqrt{400\cdot100}$.

**Step 2.** $W=C(400+100-2T)$.

**✅ Answer.** $200$ K; $10^5$ J

> [!WARNING]
> **Trap.** Taking the mean $250$ K. This happens without an engine, with $W=0$.

</details>

---

<a id="a7"></a>
### A7 · Engine in space

![A7 Engine in space](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A power plant in space works as a Carnot engine with a hot side at $T_1$. The waste heat can only be radiated by a black plate at $T_2$. For which $T_2$ is the plate smallest for a given power?

> [!TIP]
> 🧭 **Think first.** $Q_2=W\dfrac{T_2}{T_1-T_2}=\sigma AT_2^4$.

**Step 1.** $A\propto\dfrac1{T_2^3(T_1-T_2)}$.

**Step 2.** Greatest value of $T_1T_2^3-T_2^4$: $3T_1T_2^2=4T_2^3$.

**✅ Answer.** $T_2=\dfrac34T_1$, efficiency $25\thinspace \%$

> [!WARNING]
> **Trap.** Making $T_2$ as low as possible. Then the plate becomes huge.

</details>

---

<a id="a8"></a>
### A8 · Air gets colder with height

![A8 Air gets colder with height](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Dry air rises without heat exchange. Show that its temperature falls evenly and find how much per kilometre. ($M=0.029$ kg/mol, $C_p=\frac72R$, $g=9.8$ m/s²)

> [!TIP]
> 🧭 **Think first.** $dp=-\rho g\thinspace dh$ and for the adiabat $C_pdT=V\thinspace dp$ (per mole).

**Step 1.** $V\thinspace dp=-V\rho g\thinspace dh=-Mg\thinspace dh$.

**Step 2.** $\dfrac{dT}{dh}=-\dfrac{Mg}{C_p}=-\dfrac{0.029\cdot9.8}{29}$.

**✅ Answer.** $9.8$ K per km

> [!WARNING]
> **Trap.** Thinking that the air cools because it is farther from the warm ground.

</details>

---

<a id="a9"></a>
### A9 · Suddenly doubled pressure

![A9 Suddenly doubled pressure](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A monatomic gas ($T_0$) is in an insulated cylinder with a light piston. The outer pressure suddenly jumps from $p_0$ to $2p_0$. Find volume and temperature at the end. Compare with a slow change.

> [!TIP]
> 🧭 **Think first.** Fast: the outer pressure $2p_0$ does the work. $pV^\gamma$ is not allowed.

**Step 1.** $\dfrac32(2p_0V-p_0V_0)=2p_0(V_0-V)$: $5V=3.5V_0$.

**Step 2.** $T=\dfrac{2p_0V}{p_0V_0}T_0$.

**Step 3.** Slow: $T=2^{0.4}T_0$.

**✅ Answer.** $V=0.7V_0$, $T=1.4T_0$; slowly $1.32T_0$

> [!WARNING]
> **Trap.** Using the adiabatic equation for a fast, irreversible change.

</details>

---

<a id="a10"></a>
### A10 · Two isotherms, two volumes

![A10 Two isotherms, two volumes](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A cycle for a monatomic gas consists of isotherms at $600$ K and $300$ K and two lines of constant volume (ratio $2$). Find the efficiency (a) as it is (b) if the heat given off at constant volume is stored and used again.

> [!TIP]
> 🧭 **Think first.** Work: difference of the two isotherms. Heat in: hot isotherm and heating at constant volume.

**Step 1.** $W=R(600-300)\ln2=208R$.

**Step 2.** $Q=600R\ln2+\dfrac32R\cdot300=416R+450R$.

**Step 3.** (b) Only $416R$ comes from outside.

**✅ Answer.** (a) $24\thinspace \%$ (b) $50\thinspace \%$, like Carnot

> [!WARNING]
> **Trap.** Forgetting the heating at constant volume in (a).

</details>

---

<a id="a11"></a>
### A11 · Heating a house cleverly

![A11 Heating a house cleverly](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Fuel gives the heat $Q$ at $600$ K. The house has $300$ K, the outside $270$ K. An ideal engine works between fuel and house, and its work drives an ideal heat pump from outside into the house. How much heat does the house get?

> [!TIP]
> 🧭 **Think first.** Engine: waste heat also goes into the house.

**Step 1.** Engine: $W=\dfrac Q2$, waste heat $\dfrac Q2$.

**Step 2.** Pump: $\dfrac{Q_1}W=\dfrac{300}{30}=10$, so $5Q$.

**✅ Answer.** $5.5Q$

> [!WARNING]
> **Trap.** Thinking that more than $Q$ breaks the first law. The rest comes from the cold air outside.

</details>

---

<a id="a12"></a>
### A12 · Measuring gamma

![A12 Measuring gamma](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Gas in a large flask has a small excess pressure of $h_1=20$ cm (liquid column). The tap is opened for a moment (adiabatic) until the outer pressure is reached. After the gas has warmed up to the old temperature, the excess is $h_2=5.7$ cm. Find $\gamma$.

> [!TIP]
> 🧭 **Think first.** Small changes: along the adiabat $\Delta p=\gamma\times$ (along the isotherm).

**Step 1.** From the first to the last state: same temperature, change $h_1-h_2$.

**Step 2.** Adiabatic change with the same change of volume: $h_1$.

**Step 3.** $\gamma=\dfrac{h_1}{h_1-h_2}$.

**✅ Answer.** $\gamma=1.4$

> [!WARNING]
> **Trap.** Writing $\gamma=\dfrac{h_1}{h_2}$.

</details>

---

<a id="a13"></a>
### A13 · From heat capacity to process

![A13 From heat capacity to process](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* An ideal gas ($1$ mol) has the heat capacity $C=C_V+\dfrac aT$ in a process ($a$ constant). Find the relation between $V$ and $T$.

> [!TIP]
> 🧭 **Think first.** $C\thinspace dT=C_VdT+p\thinspace dV$, so $p\thinspace dV=\dfrac aTdT$.

**Step 1.** $\dfrac{RT}VdV=\dfrac aTdT\Rightarrow\dfrac{dV}V=\dfrac a{RT^2}dT$.

**Step 2.** $\ln V=-\dfrac a{RT}+$ constant.

**✅ Answer.** $Ve^{a/RT}=$ constant

> [!WARNING]
> **Trap.** Treating $C$ as a constant.

</details>

---

<a id="a14"></a>
### A14 · Entropy grows

![A14 Entropy grows](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the change of entropy of the whole system (a) when $1$ mol of an ideal gas doubles its volume into a vacuum (b) when $1$ kg of water at $300$ K is mixed with $1$ kg at $400$ K (under pressure, $c=4200$ J/(kg K)).

> [!TIP]
> 🧭 **Think first.** Entropy depends only on the states. Think of a slow, reversible way.

**Step 1.** (a) isothermal: $R\ln2$.

**Step 2.** (b) $T=350$ K: $mc\ln\dfrac{350}{300}+mc\ln\dfrac{350}{400}$.

**✅ Answer.** (a) $5.8$ J/K (b) $87$ J/K

> [!WARNING]
> **Trap.** (a) $\dfrac QT=0$, because $Q=0$. This holds only for reversible changes.

</details>

---

<a id="a15"></a>
### A15 · Three steps

![A15 Three steps](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $1$ mol of a monatomic gas doubles its volume at constant pressure, is cooled at constant volume to the first temperature and is compressed isothermally to the start. Find the efficiency.

> [!TIP]
> 🧭 **Think first.** Heat goes in only in the first step.

**Step 1.** Work: $RT_0-RT_0\ln2=0.307RT_0$.

**Step 2.** Heat in: $\dfrac52RT_0$.

**✅ Answer.** $12.3\thinspace \%$

> [!WARNING]
> **Trap.** Forgetting that the isothermal compression costs work.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
