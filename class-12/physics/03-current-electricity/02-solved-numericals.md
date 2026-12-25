# Current Electricity — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** wires without a given resistance have none. $\varepsilon$ or $E$ is the emf, $r$ the inner resistance of a cell. $e=1.6\times10^{-19}$ C, $\rho_{Cu}=1.7\times10^{-8}$ Ω m. Meters are ideal unless stated.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Counting electrons · [B2](#b2) Slow electrons · [B3](#b3) Copper wire · [B4](#b4) Stretched · [B5](#b5) Mixed circuit · [B6](#b6) Light bulb · [B7](#b7) Electricity bill · [B8](#b8) Real cell · [B9](#b9) Warm wire · [B10](#b10) At a branch point · [B11](#b11) Bridge · [B12](#b12) Metre bridge · [B13](#b13) Series or parallel? · [B14](#b14) Voltage divider · [B15](#b15) Current density

**🟡 Medium** — [M1](#m1) Ten per cent longer · [M2](#m2) Two bulbs · [M3](#m3) Two measurements · [M4](#m4) Who feeds whom? · [M5](#m5) Endless ladder · [M6](#m6) Best grouping · [M7](#m7) Greatest power · [M8](#m8) New meters from an old one · [M9](#m9) Shifted balance · [M10](#m10) Kettle with two coils · [M11](#m11) More at the edge · [M12](#m12) Independent of temperature · [M13](#m13) Capacitor at rest · [M14](#m14) The meter disturbs · [M15](#m15) Three branches

**🔴 Advanced** — [A1](#a1) Filling up · [A2](#a2) Bridge out of balance · [A3](#a3) Cone · [A4](#a4) From inside to outside · [A5](#a5) Wire circle · [A6](#a6) Matching: cube · [A7](#a7) Fuse wire · [A8](#a8) After the switch · [A9](#a9) RC with two resistors · [A10](#a10) Not Ohm · [A11](#a11) Small voltages · [A12](#a12) Replacement source · [A13](#a13) Thick and thin · [A14](#a14) Temperature of a wire · [A15](#a15) Cables of the space station

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Counting electrons

![B1 Counting electrons](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A current of $2$ A flows in a wire. How many electrons pass a cross-section per second?

**Step 1.** $n=\dfrac{It}e=\dfrac2{1.6\times10^{-19}}$.

**✅ Answer.** $1.25\times10^{19}$

</details>

---

<a id="b2"></a>
### B2 · Slow electrons

![B2 Slow electrons](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $1.36$ A flow in a copper wire of $1$ mm². Copper has $8.5\times10^{28}$ free electrons per m³. Find the drift speed.

**Step 1.** $v_d=\dfrac I{neA}=\dfrac{1.36}{8.5\times10^{28}\cdot1.6\times10^{-19}\cdot10^{-6}}$.

**✅ Answer.** $10^{-4}$ m/s $=0.1$ mm/s

</details>

---

<a id="b3"></a>
### B3 · Copper wire

![B3 Copper wire](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the resistance of $100$ m of copper wire with $1$ mm².

**Step 1.** $R=\dfrac{\rho L}A=\dfrac{1.7\times10^{-8}\cdot100}{10^{-6}}$.

**✅ Answer.** $1.7$ Ω

</details>

---

<a id="b4"></a>
### B4 · Stretched

![B4 Stretched](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A wire of $R$ is pulled to double length. Find the new resistance.

**Step 1.** The volume stays: length $2L$, area $\dfrac A2$.

**✅ Answer.** $4R$

</details>

---

<a id="b5"></a>
### B5 · Mixed circuit

![B5 Mixed circuit](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2$ Ω in series with a pair ($6$ Ω parallel to $3$ Ω) at $12$ V. Find the total resistance and the current.

**Step 1.** Pair: $\dfrac{6\cdot3}9=2$ Ω.

**Step 2.** $R=4$ Ω, $I=\dfrac{12}4$.

**✅ Answer.** $4$ Ω; $3$ A

</details>

---

<a id="b6"></a>
### B6 · Light bulb

![B6 Light bulb](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A bulb is marked $100$ W, $220$ V. Find its resistance and current in operation.

**Step 1.** $R=\dfrac{V^2}P$, $I=\dfrac PV$.

**✅ Answer.** $484$ Ω; $0.45$ A

</details>

---

<a id="b7"></a>
### B7 · Electricity bill

![B7 Electricity bill](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A heater of $2$ kW runs $3$ hours a day for $30$ days. One kWh costs $8$ rupees. Find the price.

**Step 1.** $2\cdot3\cdot30=180$ kWh.

**✅ Answer.** $1440$ rupees

</details>

---

<a id="b8"></a>
### B8 · Real cell

![B8 Real cell](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A cell ($1.5$ V, $0.5$ Ω) feeds $2.5$ Ω. Find the current and the voltage at the poles.

**Step 1.** $I=\dfrac\varepsilon{R+r}=\dfrac{1.5}3$.

**Step 2.** $V=\varepsilon-Ir$.

**✅ Answer.** $0.5$ A; $1.25$ V

</details>

---

<a id="b9"></a>
### B9 · Warm wire

![B9 Warm wire](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A coil has $50$ Ω at $20$ °C and $60$ Ω after some time. Find its temperature. ($\alpha=4\times10^{-3}$ per K at $20$ °C)

**Step 1.** $60=50(1+\alpha\Delta T)$, $\Delta T=\dfrac{0.2}{0.004}$.

**✅ Answer.** $70$ °C

</details>

---

<a id="b10"></a>
### B10 · At a branch point

![B10 At a branch point](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $5$ A flow into a point, $2$ A and $4$ A flow out through two wires. What about the fourth wire?

**Step 1.** In = out: $5+x=6$.

**✅ Answer.** $1$ A flows **in**

</details>

---

<a id="b11"></a>
### B11 · Bridge

![B11 Bridge](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a balanced bridge $P=10$, $Q=20$, $R=15$ Ω. Find $S$.

**Step 1.** $\dfrac PQ=\dfrac RS$.

**✅ Answer.** $30$ Ω

</details>

---

<a id="b12"></a>
### B12 · Metre bridge

![B12 Metre bridge](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** With $6$ Ω in the left gap the balance is at $40$ cm. Find the resistance in the right gap.

**Step 1.** $\dfrac6S=\dfrac{40}{60}$.

**✅ Answer.** $9$ Ω

</details>

---

<a id="b13"></a>
### B13 · Series or parallel?

![B13 Series or parallel?](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two cells ($2$ V, $1$ Ω each) feed $1$ Ω. Find the current for cells in series and in parallel.

**Step 1.** Series: $\dfrac4{1+2}$. Parallel: $\dfrac2{1+0.5}$.

**✅ Answer.** $1.33$ A in both cases (because $R=r$)

</details>

---

<a id="b14"></a>
### B14 · Voltage divider

![B14 Voltage divider](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $4$ kΩ and $2$ kΩ in series at $12$ V. Find the voltage of the $2$ kΩ.

**Step 1.** $12\cdot\dfrac26$.

**✅ Answer.** $4$ V

</details>

---

<a id="b15"></a>
### B15 · Current density

![B15 Current density](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $5$ A flow in a copper wire of $2$ mm². Find $J$ and the field in the wire.

**Step 1.** $J=\dfrac IA=\dfrac5{2\times10^{-6}}$.

**Step 2.** $E=\rho J$.

**✅ Answer.** $2.5\times10^6$ A/m²; $0.043$ V/m

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Ten per cent longer

![M1 Ten per cent longer](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A wire is stretched by $10\thinspace \%$. By how much does its resistance grow?

> [!TIP]
> 🧭 **Think first.** $R\propto L^2$ at constant volume.

**Step 1.** $1.1^2=1.21$.

**✅ Answer.** $21\thinspace \%$

> [!WARNING]
> **Trap.** Taking $10\thinspace \%$, or $20\thinspace \%$ from the rule for small changes.

</details>

---

<a id="m2"></a>
### M2 · Two bulbs

![M2 Two bulbs](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Bulbs of $60$ W and $100$ W (both $220$ V) are joined in series to $220$ V. Which one is brighter? Find the total power.

> [!TIP]
> 🧭 **Think first.** Same current: power $\propto R$. $R=\dfrac{V^2}P$.

**Step 1.** The $60$ W bulb has the larger resistance.

**Step 2.** $P=\dfrac{60\cdot100}{160}$.

**✅ Answer.** The $60$ W bulb; $37.5$ W

> [!WARNING]
> **Trap.** Believing the printed power. It holds only at $220$ V.

</details>

---

<a id="m3"></a>
### M3 · Two measurements

![M3 Two measurements](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A cell gives $0.5$ A through $2$ Ω and $0.25$ A through $5$ Ω. Find emf and inner resistance.

> [!TIP]
> 🧭 **Think first.** $\varepsilon=I(R+r)$ twice.

**Step 1.** $0.5(2+r)=0.25(5+r)$: $r=1$ Ω.

**✅ Answer.** $1.5$ V; $1$ Ω

> [!WARNING]
> **Trap.** Forgetting $r$ in one of the equations.

</details>

---

<a id="m4"></a>
### M4 · Who feeds whom?

![M4 Who feeds whom?](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A cell of $12$ V ($2$ Ω) and a cell of $6$ V ($3$ Ω) are parallel (plus to plus) and feed $6$ Ω. Find the voltage and all currents.

> [!TIP]
> 🧭 **Think first.** Potential method: minus side $0$, plus side $x$.

**Step 1.** $\dfrac{12-x}2+\dfrac{6-x}3=\dfrac x6$.

**Step 2.** $8=x$.

**✅ Answer.** $8$ V; $2$ A from the first cell, $\dfrac43$ A in $6$ Ω; the second cell is **charged** with $\dfrac23$ A

> [!WARNING]
> **Trap.** Assuming that both cells give current.

</details>

---

<a id="m5"></a>
### M5 · Endless ladder

![M5 Endless ladder](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** An endless ladder has $1$ Ω in series and $2$ Ω across in every step. Find its resistance.

> [!TIP]
> 🧭 **Think first.** Cut off the first step: the rest is the same $R$.

**Step 1.** $R=1+\dfrac{2R}{2+R}$, so $R^2-R-2=0$.

**✅ Answer.** $2$ Ω

> [!WARNING]
> **Trap.** Adding a few steps and guessing the limit.

</details>

---

<a id="m6"></a>
### M6 · Best grouping

![M6 Best grouping](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $12$ cells ($1.5$ V, $0.5$ Ω) shall give the greatest current through $1.5$ Ω. How must they be grouped? Find the current.

> [!TIP]
> 🧭 **Think first.** Inner resistance of the group = outer resistance: $\dfrac{nr}m=R$, $nm=12$.

**Step 1.** $\dfrac nm=3$: $n=6$, $m=2$.

**Step 2.** $I=\dfrac{9}{1.5+1.5}$.

**✅ Answer.** $2$ rows of $6$; $3$ A

> [!WARNING]
> **Trap.** Putting all in series without checking.

</details>

---

<a id="m7"></a>
### M7 · Greatest power

![M7 Greatest power](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A battery has $12$ V and $2$ Ω. For which outer resistance is the outer power greatest? Find this power and the useful part.

> [!TIP]
> 🧭 **Think first.** $R=r$.

**Step 1.** $I=3$ A, $P=I^2R$.

**Step 2.** Total power $36$ W.

**✅ Answer.** $2$ Ω; $18$ W; $50\thinspace \%$

> [!WARNING]
> **Trap.** Choosing $R=0$ because the current is greatest then.

</details>

---

<a id="m8"></a>
### M8 · New meters from an old one

![M8 New meters from an old one](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A galvanometer has $99$ Ω and full scale at $1$ mA. Make (a) an ammeter up to $100$ mA (b) a voltmeter up to $10$ V.

> [!TIP]
> 🧭 **Think first.** (a) lead the rest past it (b) limit the current.

**Step 1.** (a) $S=\dfrac{1\cdot99}{100-1}$.

**Step 2.** (b) $R=\dfrac{10}{0.001}-99$.

**✅ Answer.** (a) $1$ Ω parallel (b) $9901$ Ω in series

> [!WARNING]
> **Trap.** Forgetting to subtract $G$ in (b).

</details>

---

<a id="m9"></a>
### M9 · Shifted balance

![M9 Shifted balance](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a metre bridge $2$ Ω (left) and $3$ Ω (right) are balanced. Then $6$ Ω is joined parallel to the $3$ Ω. By how much does the balance point move?

> [!TIP]
> 🧭 **Think first.** Calculate both lengths.

**Step 1.** First: $\dfrac l{100-l}=\dfrac23$: $40$ cm.

**Step 2.** $3\parallel6=2$ Ω: $50$ cm.

**✅ Answer.** $10$ cm to the right

> [!WARNING]
> **Trap.** Moving it in the wrong direction. A smaller right side needs a shorter right wire.

</details>

---

<a id="m10"></a>
### M10 · Kettle with two coils

![M10 Kettle with two coils](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** One coil boils the water in $6$ minutes, the other one in $12$ minutes. How long do both need (a) in parallel (b) in series?

> [!TIP]
> 🧭 **Think first.** Same heat, same voltage: $t\propto R$.

**Step 1.** (a) $\dfrac1t=\dfrac16+\dfrac1{12}$ (b) $t=6+12$.

**✅ Answer.** (a) $4$ min (b) $18$ min

> [!WARNING]
> **Trap.** Thinking that series is faster because two coils heat.

</details>

---

<a id="m11"></a>
### M11 · More at the edge

![M11 More at the edge](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a wire of radius $R$ the current density grows from the middle to the edge: $J=J_0\dfrac rR$. Find the current.

> [!TIP]
> 🧭 **Think first.** Cut into rings of area $2\pi r\thinspace dr$.

**Step 1.** $I=\displaystyle\int_0^RJ_0\frac rR2\pi r\thinspace dr$.

**✅ Answer.** $\dfrac23\pi R^2J_0$

> [!WARNING]
> **Trap.** Taking the mean value $\dfrac{J_0}2$ times the area. The outer rings are larger.

</details>

---

<a id="m12"></a>
### M12 · Independent of temperature

![M12 Independent of temperature](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A standard resistor of $110$ Ω shall not depend on temperature. It is made of carbon ($\alpha=-0.0005$) and iron ($\alpha=+0.005$) in series. Find both resistances.

> [!TIP]
> 🧭 **Think first.** The changes must cancel: $R_1\alpha_1+R_2\alpha_2=0$.

**Step 1.** $R_C=10R_{Fe}$, together $110$.

**✅ Answer.** Carbon $100$ Ω, iron $10$ Ω

> [!WARNING]
> **Trap.** Making the resistances equal.

</details>

---

<a id="m13"></a>
### M13 · Capacitor at rest

![M13 Capacitor at rest](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2$ Ω and $4$ Ω are in series at $12$ V. A capacitor of $3$ μF lies parallel to the $4$ Ω. Find its charge after a long time.

> [!TIP]
> 🧭 **Think first.** No current through the capacitor. It only shows the voltage of the $4$ Ω.

**Step 1.** $I=2$ A, $V=8$ V.

**Step 2.** $Q=CV$.

**✅ Answer.** $24$ μC

> [!WARNING]
> **Trap.** Taking $12$ V for the capacitor.

</details>

---

<a id="m14"></a>
### M14 · The meter disturbs

![M14 The meter disturbs](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two resistors of $100$ Ω are in series at $12$ V. A voltmeter with $100$ Ω measures one of them. What does it show?

> [!TIP]
> 🧭 **Think first.** The voltmeter is a resistor, too.

**Step 1.** $100\parallel100=50$ Ω.

**Step 2.** $12\cdot\dfrac{50}{150}$.

**✅ Answer.** $4$ V instead of $6$ V

> [!WARNING]
> **Trap.** Treating every voltmeter as ideal.

</details>

---

<a id="m15"></a>
### M15 · Three branches

![M15 Three branches](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A point P is joined by $2$ Ω to $10$ V, by $4$ Ω to $4$ V and by $4$ Ω to $0$ V. Find its potential.

> [!TIP]
> 🧭 **Think first.** Sum of the currents out of P is zero.

**Step 1.** $\dfrac{x-10}2+\dfrac{x-4}4+\dfrac x4=0$.

**✅ Answer.** $6$ V

> [!WARNING]
> **Trap.** Taking the mean value of the three potentials.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Filling up

![A1 Filling up](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A capacitor of $2$ μF is charged by $12$ V through $1$ MΩ. After which time has it $6$ V? How large is the current then? How much heat arises in all?

> [!TIP]
> 🧭 **Think first.** $V=\varepsilon(1-e^{-t/\tau})$, $\tau=RC=2$ s.

**Step 1.** $e^{-t/\tau}=\dfrac12$: $t=\tau\ln2$.

**Step 2.** $I=\dfrac{12-6}{10^6}$.

**Step 3.** Heat $=\dfrac12CV^2$.

**✅ Answer.** $1.39$ s; $6$ μA; $144$ μJ

> [!WARNING]
> **Trap.** Taking $1$ s because it is half of $\tau$.

</details>

---

<a id="a2"></a>
### A2 · Bridge out of balance

![A2 Bridge out of balance](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A–P: $2$, P–B: $6$, A–Q: $2$, Q–B: $1$, P–Q: $2$ (Ω), $10$ V between A and B. Find the current from P to Q and the total resistance.

> [!TIP]
> 🧭 **Think first.** Two unknown potentials $x$ (P), $y$ (Q). $V_B=0$.

**Step 1.** $\dfrac{x-10}2+\dfrac x6+\dfrac{x-y}2=0$ and $\dfrac{y-10}2+y+\dfrac{y-x}2=0$.

**Step 2.** $x=6$ V, $y=4$ V.

**Step 3.** Total current $\dfrac{4}2+\dfrac62=5$ A.

**✅ Answer.** $1$ A; $2$ Ω

> [!WARNING]
> **Trap.** Testing for balance and then leaving the middle out anyway.

</details>

---

<a id="a3"></a>
### A3 · Cone

![A3 Cone](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A piece of a cone has the length $L$ and the end radii $a$ and $b$. Find its resistance along the axis.

> [!TIP]
> 🧭 **Think first.** Slices: $dR=\dfrac{\rho\thinspace dx}{\pi r^2}$, $r=a+(b-a)\dfrac xL$.

**Step 1.** $dx=\dfrac L{b-a}dr$.

**Step 2.** $R=\dfrac{\rho L}{\pi(b-a)}\left(\dfrac1a-\dfrac1b\right)$.

**✅ Answer.** $\dfrac{\rho L}{\pi ab}$

> [!WARNING]
> **Trap.** Taking the mean radius $\dfrac{a+b}2$. The result is the **geometric** mean.

</details>

---

<a id="a4"></a>
### A4 · From inside to outside

![A4 From inside to outside](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The space between two metal balls with the radii $a$ and $b$ is filled with a material $\rho$. Find the resistance between them. What remains for $b\to\infty$?

> [!TIP]
> 🧭 **Think first.** Shells with the area $4\pi r^2$.

**Step 1.** $R=\displaystyle\int_a^b\frac{\rho\thinspace dr}{4\pi r^2}$.

**✅ Answer.** $\dfrac\rho{4\pi}\left(\dfrac1a-\dfrac1b\right)$; $\dfrac\rho{4\pi a}$

> [!WARNING]
> **Trap.** Expecting an infinite value for $b\to\infty$. The area grows so fast that the far parts hardly count.

</details>

---

<a id="a5"></a>
### A5 · Wire circle

![A5 Wire circle](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A wire of $16$ Ω is bent to a circle. Find the resistance between (a) opposite points (b) points a quarter of the circle apart (c) points at the angle $\theta$ (radian).

> [!TIP]
> 🧭 **Think first.** Two arcs in parallel.

**Step 1.** (a) $8\parallel8$ (b) $4\parallel12$.

**Step 2.** (c) $R_1=\dfrac{16\theta}{2\pi}$, $R_2=16-R_1$.

**✅ Answer.** (a) $4$ Ω (b) $3$ Ω (c) $\dfrac{4\theta(2\pi-\theta)}{\pi^2}$ Ω

> [!WARNING]
> **Trap.** Using only the shorter arc.

</details>

---

<a id="a6"></a>
### A6 · Matching: cube

![A6 Matching: cube](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Twelve wires $R$ form a cube. Match the pairs of corners (P) ends of an edge (Q) ends of a face diagonal (R) ends of the space diagonal with (1) $\dfrac34R$ (2) $\dfrac56R$ (3) $\dfrac7{12}R$.

> [!TIP]
> 🧭 **Think first.** The farther apart, the larger. For the space diagonal: $3$, $6$, $3$ wires.

**Step 1.** Space diagonal: $\dfrac R3+\dfrac R6+\dfrac R3$.

**Step 2.** Face diagonal: the four corners on the mirror plane have $\dfrac V2$.

**✅ Answer.** **P→3, Q→1, R→2**

> [!WARNING]
> **Trap.** Forgetting that current also uses the far edges.

</details>

---

<a id="a7"></a>
### A7 · Fuse wire

![A7 Fuse wire](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A fuse wire melts at $5$ A. Which current melts a wire of the same metal with the double radius and the double length? (heat leaves through the surface)

> [!TIP]
> 🧭 **Think first.** Heat made: $\dfrac{I^2\rho L}{\pi r^2}$. Heat lost: $\propto2\pi rL$.

**Step 1.** $I^2\propto r^3$, $L$ drops out.

**Step 2.** $I=5\cdot2^{3/2}$.

**✅ Answer.** $14$ A

> [!WARNING]
> **Trap.** Taking $I\propto r^2$ (equal current density).

</details>

---

<a id="a8"></a>
### A8 · After the switch

![A8 After the switch](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* At $18$ V lie in parallel: a chain $6$ Ω, $3$ Ω and a chain $6$ μF, $3$ μF (both from plus to minus). How much charge flows through a switch that joins the two middle points?

> [!TIP]
> 🧭 **Think first.** Look at the island between the capacitors before and after.

**Step 1.** Before: $C=2$ μF, $36$ μC on each. Island: $-36+36=0$.

**Step 2.** After: middle at $18\cdot\dfrac39=6$ V. $6$ μF has $12$ V: $72$ μC. $3$ μF has $6$ V: $18$ μC.

**Step 3.** Island: $-72+18=-54$ μC.

**✅ Answer.** $54$ μC, from the capacitors to the resistors

> [!WARNING]
> **Trap.** Subtracting $36$ from $72$ only.

</details>

---

<a id="a9"></a>
### A9 · RC with two resistors

![A9 RC with two resistors](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Passage)* $12$ V, $3$ kΩ in series, then $6$ kΩ parallel to $5$ μF (empty). (1) Find the battery current directly after switching on. (2) Find the final voltage of the capacitor. (3) Find the time constant.

> [!TIP]
> 🧭 **Think first.** First a wire, at the end a cut. $\tau=r'C$ with the battery replaced by a wire.

**Step 1.** (1) The capacitor bridges the $6$ kΩ: $\dfrac{12}{3000}$.

**Step 2.** (2) $12\cdot\dfrac69$.

**Step 3.** (3) $3\parallel6=2$ kΩ.

**✅ Answer.** (1) $4$ mA (2) $8$ V (3) $10$ ms

> [!WARNING]
> **Trap.** Using $3$ kΩ or $9$ kΩ for $\tau$.

</details>

---

<a id="a10"></a>
### A10 · Not Ohm

![A10 Not Ohm](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A part has the voltage $V=I^2$ (V, A). It is joined in series with $3$ Ω to $10$ V. Find the current and the power of the part.

> [!TIP]
> 🧭 **Think first.** Kirchhoff's rule holds for every part, Ohm's law not.

**Step 1.** $I^2+3I=10$.

**Step 2.** $I=2$, $V=4$.

**✅ Answer.** $2$ A; $8$ W

> [!WARNING]
> **Trap.** Giving the part a fixed resistance.

</details>

---

<a id="a11"></a>
### A11 · Small voltages

![A11 Small voltages](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A wire of $10$ m and $20$ Ω is joined with $480$ Ω to $5$ V. At which length is a thermocouple with $10$ mV balanced? Why is the $480$ Ω needed?

> [!TIP]
> 🧭 **Think first.** First the current, then the voltage per metre.

**Step 1.** $I=\dfrac5{500}=10$ mA, wire: $0.2$ V, $0.02$ V/m.

**Step 2.** $l=\dfrac{0.01}{0.02}$.

**✅ Answer.** $0.5$ m. Without it: $0.5$ V/m, balance at $2$ cm, not exact

> [!WARNING]
> **Trap.** Taking $5$ V for the wire.

</details>

---

<a id="a12"></a>
### A12 · Replacement source

![A12 Replacement source](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $20$ V, $4$ Ω in series, then $6$ Ω across. A resistor $R$ is joined to the ends of the $6$ Ω. For which $R$ does it get the greatest power, and how much?

> [!TIP]
> 🧭 **Think first.** Everything except $R$ acts like one cell.

**Step 1.** Open voltage: $20\cdot\dfrac6{10}=12$ V.

**Step 2.** Inner resistance: $4\parallel6=2.4$ Ω.

**Step 3.** $P=\dfrac{12^2}{4\cdot2.4}$.

**✅ Answer.** $2.4$ Ω; $15$ W

> [!WARNING]
> **Trap.** Answering $4$ Ω or $6$ Ω.

</details>

---

<a id="a13"></a>
### A13 · Thick and thin

![A13 Thick and thin](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* A steady current flows through a wire that becomes thinner and thinner. Which are larger in the thin part? (A) current (B) drift speed (C) electric field (D) heat per second and metre.

> [!TIP]
> 🧭 **Think first.** $I$ is the same everywhere. $A$ is smaller.

**Step 1.** $v_d=\dfrac I{neA}$, $E=\dfrac{\rho I}A$, heat per metre $\dfrac{I^2\rho}A$.

**✅ Answer.** **B, C, D**

> [!WARNING]
> **Trap.** Thinking that the current gets squeezed out.

</details>

---

<a id="a14"></a>
### A14 · Temperature of a wire

![A14 Temperature of a wire](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A wire has $20$ Ω in the cold and $\alpha=4\times10^{-3}$ per K. It is joined to $100$ V and loses $1$ W per kelvin above the surroundings. Which excess temperature does it reach?

> [!TIP]
> 🧭 **Think first.** Heat made = heat lost, with the **hot** resistance.

**Step 1.** $\dfrac{100^2}{20(1+0.004\theta)}=\theta$.

**Step 2.** $0.004\theta^2+\theta-500=0$.

**✅ Answer.** $250$ K (then $40$ Ω and $250$ W)

> [!WARNING]
> **Trap.** Calculating with the cold resistance: $500$ K.

</details>

---

<a id="a15"></a>
### A15 · Cables of the space station

![A15 Cables of the space station](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Solar panels give $120$ kW at $160$ V. The copper cable is $20$ m long (both ways together) and may lose $1\thinspace \%$. Find the needed cross-section. How would it change at $28$ V?

> [!TIP]
> 🧭 **Think first.** Loss of voltage $1\thinspace \%$: $R=\dfrac{0.01V}I$.

**Step 1.** $I=750$ A, $R=\dfrac{1.6}{750}=2.1$ mΩ.

**Step 2.** $A=\dfrac{\rho L}R$. For fixed power $A\propto\dfrac1{V^2}$.

**✅ Answer.** $1.6\times10^{-4}$ m² $=160$ mm²; $33$ times as much

> [!WARNING]
> **Trap.** Expecting a factor $\dfrac{160}{28}$ only.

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
